import { readFile, writeFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

for (const name of ['index.js', 'ui.js']) {
  const packed = await readFile(resolve(root, 'src', `${name}.gz.b64`));
  // The local ZIP stores ASCII Base64; GitHub's binary blob stores the raw GZIP bytes.
  const isGzipBytes = packed.length >= 2 && packed[0] === 0x1f && packed[1] === 0x8b;
  const compressed = isGzipBytes ? packed : Buffer.from(packed.toString('utf8').trim(), 'base64');
  const source = gunzipSync(compressed);
  await writeFile(resolve(root, 'src', name), source);
  process.stdout.write(`Restored src/${name} (${source.byteLength} bytes)\n`);
}
