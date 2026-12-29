// Configuración de OpenNext para desplegar el sitio en un Worker de Cloudflare.
// https://opennext.js.org/cloudflare
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

export default defineCloudflareConfig({
  // Caché de ISR en R2: permite que la sección del observatorio se regenere cada 10 minutos
  // sin volver a desplegar. Requiere el bucket NEXT_INC_CACHE_R2_BUCKET de wrangler.jsonc.
  incrementalCache: r2IncrementalCache,
});
