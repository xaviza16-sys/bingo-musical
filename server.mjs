import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';

const port = 4173;
const host = '127.0.0.1';
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
};

function getFile(pathname) {
  if (pathname === '/') return './docs/index.html';
  if (pathname === '/host/') return './docs/host/index.html';
  if (pathname === '/host/app.mjs') return './docs/host/app.mjs';
  if (/^\/assets\/[a-z][a-z0-9-]*\.(css|mjs|webp|png)$/.test(pathname)) return './docs' + pathname;
  return null;
}

const server = createServer(async (request, response) => {
  const pathname = new URL(request.url, 'http://127.0.0.1').pathname;
  const file = getFile(pathname);
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  if (pathname === '/host') {
    response.writeHead(308, { Location: '/host/' }).end();
    return;
  }
  if (!file) {
    response.writeHead(404).end();
    return;
  }

  try {
    const body = await readFile(new URL(file, import.meta.url));
    response.writeHead(200, {
      'Content-Type': types[extname(file)],
      'Content-Length': body.length,
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    }).end(request.method === 'HEAD' ? undefined : body);
  } catch (error) {
    response.writeHead(error.code === 'ENOENT' ? 404 : 500).end();
  }
});

server.listen(port, host, () => {
  console.log('Panel del anfitrión: http://' + host + ':' + port + '/host/');
});
