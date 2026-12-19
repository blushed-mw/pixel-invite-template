// 로컬 확인용 서버 (캐시 없음). 실행: node tools/serve.js [포트]   →  http://localhost:8765/  ·  /builder/
// python -m http.server 는 파일을 브라우저가 캐시하게 둬서, 고친 파일이 안 보이거나 빌더가 예전 파일로 zip 을 만들 수 있다.
const http = require('http');
const fs = require('fs');
const path = require('path');

// 두 번째 인자로 폴더를 주면 그 폴더를 연다 (빌더가 만든 pixel-invite 폴더를 올리기 전에 확인할 때)
const root = process.argv[3] ? path.resolve(process.argv[3]) : path.join(__dirname, '..');
const port = Number(process.argv[2]) || 8765;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.csv': 'text/csv; charset=utf-8' };

http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const file = path.normalize(path.join(root, p));
  if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { 'Cache-Control': 'no-store' }).end('not found'); return; }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(data);
  });
}).listen(port, () => console.log(`http://localhost:${port}/   (빌더: /builder/)`));
