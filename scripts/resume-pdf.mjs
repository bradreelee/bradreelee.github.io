// resume/resume-en.html 을 Chrome headless 로 PDF 로 저장한다.
// 전화번호는 공개 저장소에 올리지 않도록 git 에서 제외된 resume/.phone 에서 읽어 {{PHONE}} 자리에 넣는다.
// resume/.phone 이 없으면 전화번호 항목을 빼고 만든다.
// 사용: npm run resume  (Chrome 경로가 다르면 CHROME_PATH 환경 변수로 지정)
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { join } from 'node:path';

const run = promisify(execFile);
const dir = new URL('../resume/', import.meta.url).pathname;
const outDir = new URL('../pdf/', import.meta.url).pathname;
const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p));
if (!chrome) throw new Error('Chrome 을 찾지 못했습니다. CHROME_PATH 를 지정해 주세요.');

const phoneFile = join(dir, '.phone');
const phone = existsSync(phoneFile) ? (await readFile(phoneFile, 'utf8')).trim() : '';
const html = (await readFile(join(dir, 'resume-en.html'), 'utf8')).replace(
  /<span>\{\{PHONE\}\}<\/span>/,
  phone ? `<span>${phone}</span>` : '',
);

// 전화번호가 들어간 HTML 은 git 에서 제외되는 pdf/ 에 잠시 두었다가 지운다.
await mkdir(outDir, { recursive: true });
const tmp = join(outDir, '.resume-en.html');
const out = join(outDir, 'ChanYongLee_Resume.pdf');
await writeFile(tmp, html);
try {
  await run(chrome, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${out}`, `file://${tmp}`], { timeout: 60_000 });
} finally {
  await rm(tmp, { force: true });
}
console.log(`저장: ${out}${phone ? '' : ' (resume/.phone 이 없어 전화번호 없이 만들었습니다)'}`);
