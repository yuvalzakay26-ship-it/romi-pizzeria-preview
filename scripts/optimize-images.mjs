import { readdir, stat } from 'node:fs/promises';
import { join, parse } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const IMAGES_DIR = join(__dirname, '..', 'public', 'images');

const SOURCE_EXT = new Set(['.jpg', '.jpeg', '.png']);

const FULL = { max: 1600, quality: 82, suffix: '' };
const THUMB = { max: 480, quality: 80, suffix: '-thumb' };

const fmt = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
};

const pad = (s, n) => String(s).padEnd(n);

async function processOne(file) {
  const fullPath = join(IMAGES_DIR, file);
  const { dir, name, ext } = parse(file);
  if (!SOURCE_EXT.has(ext.toLowerCase())) return null;
  if (name.endsWith('-thumb')) return null;

  const originalSize = (await stat(fullPath)).size;

  const variants = [];
  for (const variant of [FULL, THUMB]) {
    const outBase = `${name}${variant.suffix}.webp`;
    const outPath = join(IMAGES_DIR, dir, outBase);

    await sharp(fullPath)
      .rotate()
      .resize({
        width: variant.max,
        height: variant.max,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({ quality: variant.quality, effort: 6 })
      .toFile(outPath);

    const newSize = (await stat(outPath)).size;
    variants.push({ name: join(dir, outBase), size: newSize });
  }

  return {
    original: { name: file, size: originalSize },
    full: variants[0],
    thumb: variants[1],
  };
}

async function main() {
  const entries = await readdir(IMAGES_DIR, { recursive: true });
  const sources = entries.filter((f) => {
    const { name, ext } = parse(f);
    return SOURCE_EXT.has(ext.toLowerCase()) && !name.endsWith('-thumb');
  });

  if (sources.length === 0) {
    console.log('No source images found in public/images/');
    return;
  }

  console.log(`Optimizing ${sources.length} images from public/images/\n`);
  console.log(
    `${pad('FILE', 26)} ${pad('ORIG', 12)} ${pad('FULL .webp', 14)} ${pad('THUMB .webp', 14)} REDUCTION`
  );
  console.log('-'.repeat(86));

  let totalOriginal = 0;
  let totalOptimized = 0;

  for (const file of sources) {
    const result = await processOne(file);
    if (!result) continue;

    const { original, full, thumb } = result;
    const combined = full.size + thumb.size;
    const reduction = ((1 - combined / original.size) * 100).toFixed(1);

    totalOriginal += original.size;
    totalOptimized += combined;

    console.log(
      `${pad(original.name, 26)} ${pad(fmt(original.size), 12)} ${pad(fmt(full.size), 14)} ${pad(fmt(thumb.size), 14)} -${reduction}%`
    );
  }

  console.log('-'.repeat(86));
  const totalReduction = ((1 - totalOptimized / totalOriginal) * 100).toFixed(1);
  console.log(
    `${pad('TOTAL', 26)} ${pad(fmt(totalOriginal), 12)} ${pad(fmt(totalOptimized), 30)} -${totalReduction}%`
  );
  console.log(`\nOriginals preserved. WebP variants written to public/images/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
