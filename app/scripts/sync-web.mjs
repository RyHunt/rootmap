// Copies the web game from the repo root into www/, which Capacitor packages into the app.
// The repo root stays the single source of truth for the game (it is also the GitHub Pages site).
import { mkdirSync, copyFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const www = join(here, '..', 'www');
const files = ['index.html', 'config.js', 'logo.jpg', 'taproot.jpg', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
rmSync(www, { recursive: true, force: true });
mkdirSync(www, { recursive: true });
for (const f of files) copyFileSync(join(root, f), join(www, f));
console.log(`Copied ${files.length} files into www/`);
