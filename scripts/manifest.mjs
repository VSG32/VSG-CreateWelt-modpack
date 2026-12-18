import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = process.cwd();
const dirs = ['mods', 'config', 'defaultconfigs'];
const files = ['options.txt', 'modlist.json'];

let existing = null;
try {
  existing = JSON.parse(fs.readFileSync(path.join(root, 'modpack.json'), 'utf8'));
} catch {
  existing = null;
}

const tag = process.env.GITHUB_REF_NAME || 'pack-v1.0.0';
const version = tag.replace(/^pack-v/, '') || existing?.pack_version || '1.0.0';

function sha256(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

const entries = [];
function addFile(abs) {
  const rel = path.relative(root, abs).split(path.sep).join('/');
  entries.push({ path: rel, sha256: sha256(abs), size: fs.statSync(abs).size });
}
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(abs);
    else addFile(abs);
  }
}

for (const dir of dirs) {
  const abs = path.join(root, dir);
  if (fs.existsSync(abs)) walk(abs);
}
for (const file of files) {
  const abs = path.join(root, file);
  if (fs.existsSync(abs)) addFile(abs);
}

entries.sort((a, b) => a.path.localeCompare(b.path));

const manifest = {
  pack_version: version,
  mc_version: '1.21.1',
  loader: 'neoforge',
  generated_at: new Date().toISOString(),
  files: entries
};
fs.writeFileSync(path.join(root, 'modpack.json'), JSON.stringify(manifest, null, 2), 'utf8');

const modlistPath = path.join(root, 'modlist.json');
if (fs.existsSync(modlistPath)) {
  const modlist = JSON.parse(fs.readFileSync(modlistPath, 'utf8'));
  modlist.pack_version = version;
  fs.writeFileSync(modlistPath, JSON.stringify(modlist, null, 2), 'utf8');
}

console.log(`[manifest] pack ${version}: ${entries.length} files`);
