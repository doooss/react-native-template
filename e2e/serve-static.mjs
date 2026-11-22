// spec:shots 전용 정적 서버 — `expo export --platform web` (web.output: static) 결과를 서빙한다. 의존성 없음.
//   /                         → index.html
//   /spec/components/button   → spec/components/button.html (또는 …/index.html)
//   /users/1                  → users/[id].html (동적 세그먼트 · [...rest] 는 export 된 템플릿 파일로)
//   없는 경로 · 잘못된 인코딩   → 404 / 400 (spec-shots 가 실패로 처리)
// usage: node e2e/serve-static.mjs <dir> <port>
import { createReadStream, existsSync, readdirSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, relative, resolve, sep } from 'node:path';

const [dirArg = 'dist-spec', portArg = '3124'] = process.argv.slice(2);
const root = resolve(dirArg);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
  '.woff2': 'font/woff2',
};

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
}

// 동적 라우트 HTML ([id].html · [...rest].html) → 정규식. 고정 세그먼트가 많은 라우트 먼저
const dynamicRoutes = walk(root)
  .filter((f) => f.endsWith('.html') && f.includes('['))
  .map((file) => {
    const segs = relative(root, file)
      .replace(/\.html$/, '')
      .replace(/(^|\/)index$/, '')
      .split(sep)
      .filter(Boolean);
    const pattern = segs
      .map((s) =>
        /^\[\.\.\..+\]$/.test(s)
          ? '.+'
          : /^\[.+\]$/.test(s)
            ? '[^/]+'
            : s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
      )
      .join('/');
    return {
      file,
      re: new RegExp(`^/${pattern}/?$`),
      fixed: segs.filter((s) => !s.startsWith('[')).length,
    };
  })
  .sort((a, b) => b.fixed - a.fixed);

function resolveFile(urlPath) {
  const base = join(root, normalize(urlPath));
  if (!base.startsWith(root)) return null;
  for (const candidate of [base, `${base}.html`, join(base, 'index.html')])
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  return dynamicRoutes.find((r) => r.re.test(urlPath))?.file ?? null;
}

createServer((req, res) => {
  let path;
  try {
    path = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname);
  } catch {
    res.writeHead(400).end('bad request');
    return;
  }
  const file = resolveFile(path);
  if (!file) {
    res.writeHead(404).end('not found');
    return;
  }
  res.writeHead(200, {
    'content-type': TYPES[extname(file)] ?? 'application/octet-stream',
  });
  createReadStream(file).pipe(res);
}).listen(Number(portArg), '127.0.0.1');
