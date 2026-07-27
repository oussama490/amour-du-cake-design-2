/**
 * Optimise les 4 photos hero : JPEG de secours + WebP + AVIF.
 * Corrections légères uniquement (luminosité, contraste, netteté).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const HERO_DIR = path.join(__dirname, "..", "public", "images", "hero");

const FILES = [
  "hero-fashion-cake.jpg",
  "hero-mom-cake.jpg",
  "hero-lamborghini-cake.jpg",
  "hero-baby-boy-cake.jpg",
];

async function optimizeOne(filename) {
  const inputPath = path.join(HERO_DIR, filename);
  const base = filename.replace(/\.jpg$/i, "");
  const raw = fs.readFileSync(inputPath);
  const meta = await sharp(raw).metadata();
  const needsResize =
    (meta.width && meta.width > 1600) || (meta.height && meta.height > 1600);

  let img = sharp(raw)
    .rotate()
    .modulate({ brightness: 1.03, saturation: 1.0 })
    .linear(1.04, -(128 * 0.04))
    .sharpen({ sigma: 0.6, m1: 0.5, m2: 0.3 });

  if (needsResize) {
    img = img.resize({
      width: 1600,
      height: 1600,
      fit: "inside",
      withoutEnlargement: true,
    });
  }

  const buffer = await img.toBuffer();

  const jpgPath = path.join(HERO_DIR, `${base}.jpg`);
  const webpPath = path.join(HERO_DIR, `${base}.webp`);
  const avifPath = path.join(HERO_DIR, `${base}.avif`);
  const tmpJpg = path.join(HERO_DIR, `${base}.opt.jpg`);

  await sharp(buffer).jpeg({ quality: 82, mozjpeg: true }).toFile(tmpJpg);
  await sharp(buffer).webp({ quality: 78 }).toFile(webpPath);
  await sharp(buffer).avif({ quality: 55 }).toFile(avifPath);
  fs.renameSync(tmpJpg, jpgPath);

  console.log(
    `${base}: jpg=${(fs.statSync(jpgPath).size / 1024).toFixed(0)}KB webp=${(fs.statSync(webpPath).size / 1024).toFixed(0)}KB avif=${(fs.statSync(avifPath).size / 1024).toFixed(0)}KB`,
  );
}

for (const file of FILES) {
  if (!fs.existsSync(path.join(HERO_DIR, file))) {
    throw new Error(`Missing ${file}`);
  }
  await optimizeOne(file);
}
