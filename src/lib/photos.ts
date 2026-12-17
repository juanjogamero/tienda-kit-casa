import fs from "node:fs";
import path from "node:path";

/**
 * Fotos de producto en public/productos/ (se leen al compilar).
 * Nombre = orden + descripción: "01-kit-casa-completo.jpg" → alt "kit casa completo".
 */
export interface Photo {
  file: string;
  src: string;
  alt: string;
}

const DIR = path.join(process.cwd(), "public", "productos");

export const photos: Photo[] = (fs.existsSync(DIR) ? fs.readdirSync(DIR) : [])
  .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
  .sort()
  .map((f, i) => {
    const words = f.replace(/\.[a-z]+$/i, "").replace(/^\d+[-_ ]?/, "").replace(/[-_]+/g, " ").trim();
    return { file: f, src: `/productos/${encodeURI(f)}`, alt: words || `Foto ${i + 1} del producto` };
  });

/** Primera foto cuyo nombre contiene la palabra clave (p. ej. "punta", "medidas"). */
export const findPhoto = (keyword: string) => photos.find((p) => p.file.toLowerCase().includes(keyword.toLowerCase()));
