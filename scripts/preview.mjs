import { createServer } from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import { join, extname, relative } from 'node:path';
import config from '../vercel.json' with { type: 'json' };

// Local preview only. Serve known build files and mirror Vercel's global headers.
const headers = Object.fromEntries(config.headers[0].headers.map(({ key, value }) => [key, value]));
const mime = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.png': 'image/png', '.pdf': 'application/pdf',
};
const files = new Map();
for (const entry of await readdir('out', { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const file = join(entry.parentPath, entry.name);
  const path = '/' + relative('out', file).replaceAll('\\', '/');
  files.set(path, file);
  if (path.endsWith('/index.html')) files.set(path.slice(0, -10), file);
}
const port = Number(process.env.PORT || 5187);
createServer(async (req, res) => {
  const [path, query] = req.url.split(/\?(.*)/);
  if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405, headers).end();
  if (!files.has(path) && files.has(path + '/')) {
    return res.writeHead(308, { ...headers, Location: path + '/' + (query ? '?' + query : '') }).end();
  }
  const file = files.get(path) || files.get('/404.html');
  try {
    const data = await readFile(file);
    res.writeHead(files.has(path) ? 200 : 404, {
      ...headers, 'Content-Type': mime[extname(file)] || 'application/octet-stream',
    });
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch {
    res.writeHead(500, headers).end();
  }
}).listen(port, '127.0.0.1', () => console.log(`Preview http://127.0.0.1:${port}/`));
