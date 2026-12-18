import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

// R2 incremental cache: ISR pages persist across deploys.
// Requires R2 bucket "paklistings-cache" bound as NEXT_INC_CACHE_R2_BUCKET
// in wrangler.jsonc.
export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
});
