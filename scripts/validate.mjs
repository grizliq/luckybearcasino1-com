import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const files = ['index.html', 'igry/index.html', 'bonus/index.html', 'lucky-bear/index.html'];
const failures = [];

for (const file of files) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  for (const match of html.matchAll(/<(?:a|link|script|img)[^>]+(?:href|src)=["']([^"']+)["']/g)) {
    const url = match[1];
    if (/^(?:https?:|#|data:|mailto:)/.test(url)) continue;
    const base = url.startsWith('/') ? path.join(root, url) : path.join(root, path.dirname(file), url);
    let target = base.split(/[?#]/)[0];
    if (url.endsWith('/')) target = path.join(target, 'index.html');
    if (!fs.existsSync(target)) failures.push(`${file} -> ${url}`);
  }
  for (const match of html.matchAll(/<script type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/g)) {
    JSON.parse(match[1]);
  }
  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[^;]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  console.log(`${file}: ${text.split(' ').length} visible words`);
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log('links, assets and JSON-LD: OK');

