// Configuración de OpenNext para desplegar el sitio en un Worker de Cloudflare.
// https://opennext.js.org/cloudflare
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  // Sin servicios extra (nada que activar en Cloudflare): la caché incremental
  // se sirve desde los assets estáticos que ya incluye el despliegue (binding ASSETS).
  // Es de solo lectura: sirve las páginas pre-renderizadas al compilar y no revalida en runtime.
  // Limitación aceptada: el fetch del observatorio (revalidate: 600) queda congelado
  // con los datos del momento del build hasta el próximo despliegue.
  incrementalCache: staticAssetsIncrementalCache,
});
