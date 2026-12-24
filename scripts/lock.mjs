// Versleutelt een project uit private/ naar public/locked/, of haalt het weer terug.
// Gebruik: npm run lock -- <project>   of   npm run unlock -- <project>
import { webcrypto as crypto } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';

const [mode, id] = process.argv.slice(2);
if (!['lock', 'unlock'].includes(mode) || !/^[\w-]+$/.test(id ?? '')) {
  console.error('Gebruik: npm run lock -- <project>  of  npm run unlock -- <project>');
  process.exit(1);
}
const source = `private/${id}.md`;
const target = `public/locked/${id}.json`;
const password = fs.readFileSync('private/password.txt', 'utf8').trim();
if (password.length < 12) throw new Error('Kies een wachtwoord van minstens 12 tekens: het versleutelde bestand is openbaar.');

const b64 = (buf) => Buffer.from(buf).toString('base64');
const deriveKey = async (salt, iterations) => {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
};

if (mode === 'lock') {
  const md = fs.readFileSync(source, 'utf8');
  const [, front, body] = md.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const cover = front.match(/^cover:\s*(\S+)/m)?.[1];
  const impact = [...front.matchAll(/value: "([^"]*)", label: "([^"]*)"/g)];
  const cards = impact.map(([, value, label], i) => `<div data-reveal="up" style="--d:${i * 120}ms"><strong>${value}</strong><span>${label}</span></div>`).join('');
  const processor = await createMarkdownProcessor();
  const html = (await processor.render(body)).code.replace('<!-- impact -->', `<div class="impact">${cards}</div>`);

  // Alle afbeeldingen uit private/images gaan mee in het versleutelde bestand.
  const files = {};
  for (const [url] of md.matchAll(/\/images\/[\w./-]+/g)) {
    const file = path.join('private', url);
    if (files[url] || !fs.existsSync(file)) continue;
    const type = { '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp' }[path.extname(file)];
    if (!type) throw new Error(`Onbekend bestandstype: ${file}`);
    files[url] = `data:${type};base64,${b64(fs.readFileSync(file))}`;
  }
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const iterations = 600000;
  const plain = new TextEncoder().encode(JSON.stringify({ md, html, cover, files }));
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await deriveKey(salt, iterations), plain);
  fs.mkdirSync('public/locked', { recursive: true });
  fs.writeFileSync(target, JSON.stringify({ iterations, salt: b64(salt), iv: b64(iv), data: b64(data) }));
  console.log(`${target} gemaakt met ${Object.keys(files).length} afbeeldingen.`);
} else {
  if (fs.existsSync(source)) throw new Error(`${source} bestaat al. Verplaats die eerst, anders wordt hij overschreven.`);
  const box = JSON.parse(fs.readFileSync(target, 'utf8'));
  const from = (s) => Buffer.from(s, 'base64');
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: from(box.iv) }, await deriveKey(from(box.salt), box.iterations), from(box.data));
  const { md, files } = JSON.parse(new TextDecoder().decode(plain));
  for (const [url, uri] of Object.entries(files)) {
    const file = path.join('private', url);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, from(uri.split(',')[1]));
  }
  fs.writeFileSync(source, md);
  console.log(`${source} teruggezet.`);
}
