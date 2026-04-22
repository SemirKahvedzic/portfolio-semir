// Run: node scripts/compress-images.mjs
import sharp from 'sharp';
import { readdir, stat } from 'fs/promises';
import { join, extname } from 'path';

const TARGETS = [
  // Only re-run the ones that failed (write-to-same-file issue, now fixed via tmp)
  { src: 'src/assets/project-code-eleven.webp',  width: 800, quality: 82 },
  { src: 'src/assets/project-basel-museum.webp', width: 800, quality: 82 },
  { src: 'src/assets/project-portfolio.webp',    width: 800, quality: 82 },
  { src: 'public/og-image.png',                  width: 1200, quality: 85, format: 'png' },
];

async function compress({ src, width, quality, format }) {
  const sizeBefore = (await stat(src)).size;
  const img = sharp(src);
  const meta = await img.metadata();

  // Only downscale, never upscale
  const resizeWidth = meta.width > width ? width : undefined;

  const pipeline = img.resize({ width: resizeWidth, withoutEnlargement: true });

  const tmp = src + '.tmp';
  if (format === 'png') {
    await pipeline.png({ quality, compressionLevel: 9 }).toFile(tmp);
  } else {
    await pipeline.webp({ quality, effort: 6 }).toFile(tmp);
  }
  const { rename } = await import('fs/promises');
  await rename(tmp, src);

  const sizeAfter = (await stat(src)).size;
  const saved = ((sizeBefore - sizeAfter) / sizeBefore * 100).toFixed(1);
  const kb = (n) => (n / 1024).toFixed(0) + 'KB';
  console.log(`✓ ${src.padEnd(50)} ${kb(sizeBefore).padStart(8)} → ${kb(sizeAfter).padStart(8)}  (saved ${saved}%)`);
}

console.log('Compressing images...\n');
for (const target of TARGETS) {
  try {
    await compress(target);
  } catch (e) {
    console.warn(`⚠  Skipped ${target.src}: ${e.message}`);
  }
}
console.log('\nDone.');
