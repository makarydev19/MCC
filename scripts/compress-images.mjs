#!/usr/bin/env node
/**
 * Compress oversized photos in public/ IN PLACE (same path, same format), so every
 * URL that points at them (the site, Sanity documents, external links) keeps working.
 *
 * - JPEG: auto-rotate from EXIF, cap the long edge at 2560px, mozjpeg q82, strip metadata.
 * - PNG:  cap the long edge at 2560px, max zlib compression (lossless re-encode).
 * - A file is only rewritten when the result is at least 10% smaller.
 *
 * Usage: npm run images:compress   (add --dry to only report)
 */
import { readdir, stat, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(process.cwd(), 'public');
const MAX_EDGE = 2560;
const MIN_BYTES = 350 * 1024; // leave small files alone
const DRY = process.argv.includes('--dry');

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else yield p;
  }
}

let before = 0;
let after = 0;
let changed = 0;

for await (const file of walk(ROOT)) {
  const ext = path.extname(file).toLowerCase();
  if (!['.jpg', '.jpeg', '.png'].includes(ext)) continue;
  const { size } = await stat(file);
  if (size < MIN_BYTES) continue;
  const input = await readFile(file);
  let pipeline = sharp(input, { failOn: 'none' }).rotate();
  const meta = await sharp(input).metadata();
  const long = Math.max(meta.width ?? 0, meta.height ?? 0);
  if (long > MAX_EDGE) {
    pipeline = pipeline.resize({ width: MAX_EDGE, height: MAX_EDGE, fit: 'inside', withoutEnlargement: true });
  }
  const out =
    ext === '.png'
      ? await pipeline.png({ compressionLevel: 9, adaptiveFiltering: true, effort: 10 }).toBuffer()
      : await pipeline.jpeg({ quality: 82, mozjpeg: true, chromaSubsampling: '4:2:0' }).toBuffer();
  before += size;
  if (out.length < size * 0.9) {
    after += out.length;
    changed++;
    console.log(`${(size / 1e6).toFixed(2)}MB -> ${(out.length / 1e6).toFixed(2)}MB  ${path.relative(ROOT, file)}`);
    if (!DRY) await writeFile(file, out);
  } else {
    after += size;
  }
}

console.log(`\n${changed} files rewritten. ${(before / 1e6).toFixed(1)}MB -> ${(after / 1e6).toFixed(1)}MB${DRY ? ' (dry run)' : ''}`);
