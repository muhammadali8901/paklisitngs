import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

// R2 incremental cache: ISR pages persist across deploys.
// Requires R2 bucket "paklistings-cache" bound as NEXT_INC_CACHE_R2_BUCKET
// in wrangler.jsonc.
export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
  // CPU saver (2026-12-20): cache interception serves cached ISR/static
  // responses straight from the Cloudflare Cache API at the edge, so
  // repeat bot/visitor hits skip the Next.js render and the R2 read.
  // No PPR in this app, so interception is safe. Bots stay allowed.
  enableCacheInterception: true,
});
