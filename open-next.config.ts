import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Default config: static assets + worker, no R2 incremental cache.
// ISR pages revalidate in the worker; add the R2 incremental cache
// later if cache persistence across deploys is needed:
//   import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
//   export default defineCloudflareConfig({ incrementalCache: r2IncrementalCache });
// (also requires an R2 bucket binding NEXT_INC_CACHE_R2_BUCKET in wrangler.jsonc)
export default defineCloudflareConfig();
