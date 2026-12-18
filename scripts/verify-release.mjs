import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const dir = process.argv[2] || 'verify';
const manifestPath = path.join(dir, 'modpack.json');
const filesRoot = path.join(dir, 'files');

if (!fs.existsSync(manifestPath)) throw new Error(`missing ${manifestPath}`);
if (!fs.existsSync(filesRoot)) throw new Error(`missing ${filesRoot}`);

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const sha256 = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');

let failed = 0;
for (const entry of manifest.files || []) {
  const abs = path.join(filesRoot, entry.path);
  if (!fs.existsSync(abs)) {
    console.log(`FAIL missing ${entry.path}`);
    failed += 1;
    continue;
  }
  const size = fs.statSync(abs).size;
  if (size !== entry.size || sha256(abs) !== entry.sha256) {
    console.log(`FAIL mismatch ${entry.path}`);
    failed += 1;
  }
}

if (failed) process.exit(1);
console.log(`[verify] modpack ${manifest.pack_version} verified (${manifest.files.length} files)`);
