// dist/ 를 임시 서버로 띄운 뒤 Chrome headless 로 메인 페이지를 PDF 로 저장한다.
// 사용: npm run pdf  (Chrome 경로가 다르면 CHROME_PATH 환경 변수로 지정)
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile);
import { extname, join, normalize } from 'node:path';

// PDF 안의 링크가 임시 서버 주소가 되지 않도록 <a> 의 상대 경로를 배포 주소로 바꾼다.
const site = 'https://bradreelee.github.io';
const absolutizeLinks = (html) =>
  html.replace(/<a\b[^>]*>/g, (tag) => tag.replace(/\bhref="\/(?!\/)/, `href="${site}/`));

const root = new URL('../dist/', import.meta.url).pathname;
const outDir = new URL('../pdf/', import.meta.url).pathname;
const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p));
if (!chrome) throw new Error('Chrome 을 찾지 못했습니다. CHROME_PATH 를 지정해 주세요.');

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.ico': 'image/x-icon' };
const server = createServer(async (req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (path.endsWith('/')) path += 'index.html';
  try {
    let body = await readFile(join(root, path));
    if (extname(path) === '.html') body = absolutizeLinks(body.toString('utf8'));
    res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const { port } = server.address();
await mkdir(outDir, { recursive: true });

try {
  for (const [lang, path] of [['ko', '/'], ['en', '/en/']]) {
    const out = join(outDir, `portfolio-${lang}.pdf`);
    // 동기 실행을 쓰면 같은 프로세스의 정적 서버가 멈추므로 비동기로 실행한다.
    await run(chrome, [
      '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
      '--virtual-time-budget=8000', `--print-to-pdf=${out}`,
      `http://127.0.0.1:${port}${path}`,
    ], { timeout: 60_000 });
    console.log(`저장: ${out}`);
  }
} finally {
  server.close();
}
