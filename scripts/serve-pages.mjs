// GitHub Pages와 같은 규칙으로 dist/를 /mentor-app/ 아래에 서빙한다. (배포 환경 재현용)
// - SPA 폴백이 없다: 파일이 없으면 404 (dist/404.html이 있으면 그것을 404 본문으로 쓴다)
// - 디렉터리는 index.html, 확장자 없는 경로는 .html 파일로 응답한다
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';

const PORT = Number(process.env.PORT ?? 4173);
const BASE = '/mentor-app/';
const ROOT = resolve('dist');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
};

async function isFile(path) {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

async function isDir(path) {
  try {
    return (await stat(path)).isDirectory();
  } catch {
    return false;
  }
}

async function send(res, status, file) {
  const body = await readFile(file);
  res.writeHead(status, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
  res.end(body);
}

async function notFound(res) {
  const page = join(ROOT, '404.html');
  if (await isFile(page)) return send(res, 404, page);
  res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
  res.end('Not Found');
}

createServer(async (req, res) => {
  const { pathname } = new URL(req.url ?? '/', 'http://localhost');
  if (pathname === BASE.slice(0, -1)) {
    res.writeHead(301, { location: BASE });
    return res.end();
  }
  if (!pathname.startsWith(BASE)) return notFound(res);

  const target = resolve(ROOT, normalize(decodeURIComponent(pathname.slice(BASE.length))));
  if (target !== ROOT && !target.startsWith(ROOT + '/')) return notFound(res);

  if (await isDir(target)) {
    if (!pathname.endsWith('/')) {
      res.writeHead(301, { location: pathname + '/' });
      return res.end();
    }
    const index = join(target, 'index.html');
    return (await isFile(index)) ? send(res, 200, index) : notFound(res);
  }
  if (await isFile(target)) return send(res, 200, target);
  if (await isFile(target + '.html')) return send(res, 200, target + '.html');
  return notFound(res);
}).listen(PORT, () => console.log(`pages-like server: http://localhost:${PORT}${BASE}`));
