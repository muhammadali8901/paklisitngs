// CPU saver (2026-12-25): edge-cache wrapper around the OpenNext worker.
//
// Every public page here is the same HTML for every visitor (listings
// refresh via ISR at most weekly), but without a Cloudflare Cache Rule
// each bot/visitor hit invoked the Worker and re-served/re-rendered
// 140-580KB of HTML, exceeding the free-tier 10ms CPU limit 1,000+
// times a day (intermittent 503s). This wrapper serves repeat GETs
// straight from the Cloudflare Cache API in this colo, so only the
// first hit per URL per colo reaches Next.js. Private/dynamic routes
// (admin, dashboard, auth, add-*, non-v1 APIs) always bypass.
import openNextWorker from "./.open-next/worker.js";

export { DOQueueHandler } from "./.open-next/worker.js";
export { DOShardedTagCache } from "./.open-next/worker.js";
export { BucketCachePurge } from "./.open-next/worker.js";

const PRIVATE_PREFIXES = [
  "/admin",
  "/dashboard",
  "/login",
  "/register",
  "/add-business",
  "/add-company",
  "/add-job",
  "/add-professional",
  "/_next/",
  "/cdn-cgi/",
];

function isCacheable(request, url) {
  if (request.method !== "GET" && request.method !== "HEAD") return false;
  if (request.headers.has("authorization")) return false;
  const p = url.pathname;
  if (PRIVATE_PREFIXES.some((prefix) => p === prefix || p.startsWith(prefix.endsWith("/") ? prefix : prefix + "/"))) return false;
  if (p.startsWith("/api/") && !p.startsWith("/api/v1/")) return false;
  return true;
}

function cacheKey(request, url) {
  const key = new URL(url.toString());
  // Tracking params must not fragment the cache.
  for (const name of [...key.searchParams.keys()]) {
    if (name.startsWith("utm_") || name === "fbclid" || name === "gclid" || name === "msclkid" || name === "_rsc") {
      key.searchParams.delete(name);
    }
  }
  // RSC / prefetch payloads differ from full HTML for the same URL.
  const variant = [
    request.headers.get("rsc") ? "rsc" : "",
    request.headers.get("next-router-prefetch") ? "prefetch" : "",
    request.headers.get("next-router-state-tree") ? "tree" : "",
  ]
    .filter(Boolean)
    .join("-");
  if (variant) key.searchParams.set("__edge_variant", variant);
  key.searchParams.sort();
  return new Request(key.toString(), { method: "GET" });
}

function ttlFor(url, status) {
  if (status === 404) return 600;
  if (url.pathname.startsWith("/api/v1/")) return 300;
  return 604800;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Canonical www host without invoking Next middleware.
    if (url.hostname === "paklistings.com" || url.hostname === "pakbizbranches.com") {
      url.hostname = "www." + url.hostname;
      return Response.redirect(url.toString(), 301);
    }

    if (!isCacheable(request, url) || typeof caches === "undefined") {
      return openNextWorker.fetch(request, env, ctx);
    }

    const cache = caches.default;
    const key = cacheKey(request, url);
    const hit = await cache.match(key);
    if (hit) {
      const res = new Response(request.method === "HEAD" ? null : hit.body, hit);
      res.headers.set("x-edge-cache", "HIT");
      return res;
    }

    const response = await openNextWorker.fetch(request, env, ctx);
    const contentType = response.headers.get("content-type") || "";
    const cacheableType =
      contentType.includes("text/html") ||
      contentType.includes("application/json") ||
      contentType.includes("application/xml") ||
      contentType.includes("text/plain") ||
      contentType.includes("text/x-component");
    if (
      request.method === "GET" &&
      (response.status === 200 || response.status === 404) &&
      cacheableType &&
      !response.headers.has("set-cookie")
    ) {
      const stored = new Response(response.clone().body, response);
      stored.headers.set(
        "Cache-Control",
        `public, max-age=0, s-maxage=${ttlFor(url, response.status)}, stale-while-revalidate=604800`
      );
      stored.headers.delete("set-cookie");
      stored.headers.delete("vary");
      ctx.waitUntil(cache.put(key, stored));
    }
    const res = new Response(response.body, response);
    res.headers.set("x-edge-cache", "MISS");
    return res;
  },
};
