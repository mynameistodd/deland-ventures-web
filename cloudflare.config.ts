import { defineConfig } from "cf/config";

export default defineConfig({
  accountId: "5fdb51f6fe2c2eedabcfd946915edd3f",
  worker: {
    name: "deland-ventures-web",
    compatibilityDate: "2026-12-01",
    domains: [
      "delandventures.com",
      "www.delandventures.com"
    ],
    observability: {
      enabled: true
    }
  }
});
