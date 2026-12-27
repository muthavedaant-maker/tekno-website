// Runs after the static build. Writes each picture at the widths listed in next.config.ts.
import { mkdir, readdir } from "node:fs/promises";
import sharp from "sharp";

const widths = [384, 640, 960, 1440, 2048, 2560];
const from = new URL("../public/img/", import.meta.url).pathname;
const to = new URL("../out/img/sized/", import.meta.url).pathname;

await mkdir(to, { recursive: true });
const pictures = (await readdir(from)).filter((f) => f.endsWith(".webp"));
for (const file of pictures) {
  for (const width of widths) {
    await sharp(from + file).resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`${to}${file.slice(0, -5)}-${width}.webp`);
  }
}
console.log(`Resized ${pictures.length} pictures to ${widths.length} widths`);
