import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "5783ef63805cadb9f3c289c89a994de6",

  worker: defineWorker({
    name: "who-is-sheltanpx-cmd",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-04",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      VINEXT_KV_CACHE: bindings.kv(),
    },
  }),
});