import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://kibbleware.com",
  trailingSlash: "never",
  // The default, "jsx", drops the space where a line break sits between text and a link.
  compressHTML: true,
  // Builds about.html rather than about/index.html, so GitHub Pages serves /about without a redirect.
  build: { format: "file" },
});
