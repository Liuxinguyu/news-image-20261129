// The World in One Day — 29 November 2026.
//
// The entry is the front-page image bundled beside this file. This program
// checks that it is a PNG of at most 1024x1024 pixels and at most 1 MiB,
// then writes it to the output directory.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

async function main(): Promise<void> {
  const source = new URL('entry.png', import.meta.url);
  const bytes = await readFile(source);

  if (bytes.length > MAX_BYTES) {
    throw new Error(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES} byte cap`);
  }
  if (bytes.length < 24 || !bytes.subarray(0, 8).equals(PNG_MAGIC)) {
    throw new Error('entry.png is not a PNG file');
  }
  if (bytes.toString('ascii', 12, 16) !== 'IHDR') {
    throw new Error('entry.png has no IHDR chunk');
  }
  if (bytes.toString('ascii', bytes.length - 8, bytes.length - 4) !== 'IEND') {
    throw new Error('entry.png has no IEND chunk');
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width === 0 || height === 0 || width > MAX_SIDE || height > MAX_SIDE) {
    throw new Error(`entry.png is ${width}x${height}, outside the 1..${MAX_SIDE} range`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, 'entry.png'), bytes);

  const digest = createHash('sha256').update(bytes).digest('hex');
  console.log(`wrote entry.png (${width}x${height}, ${bytes.length} bytes, sha256 ${digest}) to ${outDir}`);
}

main().catch((error) => {
  console.error(`failed: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
