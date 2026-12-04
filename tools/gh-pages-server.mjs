// Локальная имитация GitHub Pages: статика + 404.html со статусом 404.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const port = 4399;
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};

const exists = (p) => {
  try {
    return fs.statSync(p).isFile();
  } catch {
    return false;
  }
};

http
  .createServer((req, res) => {
    const url = decodeURIComponent((req.url || '/').split('?')[0]);
    const candidates = [path.join(root, url), path.join(root, url, 'index.html')];
    const hit = candidates.find(exists);
    if (hit) {
      res.writeHead(200, { 'content-type': types[path.extname(hit)] ?? 'application/octet-stream' });
      fs.createReadStream(hit).pipe(res);
      return;
    }
    const nf = path.join(root, '404.html');
    res.writeHead(404, { 'content-type': types['.html'] });
    fs.createReadStream(nf).pipe(res);
  })
  .listen(port, '127.0.0.1', () => console.log(`gh-pages-like server on http://127.0.0.1:${port}`));
