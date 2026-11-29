// Entry point for the make.fun news-image submission.
// Reads entry.png from this repository, validates it, and copies it to
// the output directory the platform expects.
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_DIMENSION = 1024;
const MAX_BYTES = 1024 * 1024; // 1 MiB

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

async function main(): Promise<void> {
  // The image lives next to this script (the repository root).
  const repoDir = dirname(fileURLToPath(import.meta.url));
  const inputPath = join(repoDir, 'entry.png');

  let bytes: Buffer;
  try {
    bytes = await readFile(inputPath);
  } catch {
    fail(`cannot read ${inputPath}`);
  }

  // PNG signature: 8 bytes.
  if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    fail('entry.png is not a PNG file (bad signature)');
  }

  // IHDR chunk: length (4 bytes) + type 'IHDR' + width (4 bytes, BE) +
  // height (4 bytes, BE). It must be the first chunk after the signature.
  if (bytes.length < 33) {
    fail('entry.png is too short to hold an IHDR chunk');
  }
  const ihdrLength = bytes.readUInt32BE(8);
  const ihdrType = bytes.subarray(12, 16).toString('ascii');
  if (ihdrLength !== 13 || ihdrType !== 'IHDR') {
    fail('entry.png has no IHDR chunk first');
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    fail(`entry.png is ${width}x${height}, larger than ${MAX_DIMENSION}x${MAX_DIMENSION}`);
  }

  const size = bytes.length;
  if (size > MAX_BYTES) {
    fail(`entry.png is ${size} bytes, larger than the 1 MiB limit`);
  }

  const sha256 = createHash('sha256').update(bytes).digest('hex');

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, 'entry.png'), bytes);

  console.log(`wrote entry.png (${width}x${height}, ${size} bytes, sha256 ${sha256})`);
}

await main();
