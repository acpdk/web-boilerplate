import tailwindcss from "@tailwindcss/vite";
import { defineConfig, envField } from "astro/config";

export default defineConfig({
  site: process.env.SITE_ORIGIN ?? "http://localhost:4321",
  output: "static",
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "never" },
  compressHTML: true,
  devToolbar: { enabled: false },
  prefetch: false,
  image: { responsiveStyles: false },
  env: {
    schema: {
      APP_ORIGIN: envField.string({ context: "server", access: "public", url: true, default: "http://localhost:5173" }),
      SITE_INDEXABLE: envField.boolean({ context: "server", access: "public", default: false }),
    },
    validateSecrets: true,
  },
  vite: {
    plugins: [tailwindcss()],
    build: { assetsInlineLimit: 0 },
  },
});
