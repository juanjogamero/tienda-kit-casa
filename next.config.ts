import type { NextConfig } from "next";

// Exportación estática: genera la carpeta `out/` lista para subir a
// GitHub Pages, un VPS con Nginx o cualquier hosting de ficheros.
// cacheComponents y partialPrefetching no son compatibles con `output: "export"`.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
