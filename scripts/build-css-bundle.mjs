#!/usr/bin/env node
/*
 * 117 번들: 원본(index.html · ui545/**.css)은 개발용 그대로 두고, 배포용 산출물만 따로 만든다.
 *
 *   npm ci --prefix tools/css-bundle            # esbuild 고정 버전 설치(lockfile)
 *   node scripts/build-css-bundle.mjs [--mode positional|single] [--out build/bundle-site] [--no-minify] [--report report.json]
 *   --out 은 저장소 안 build/ 아래만 허용(원본 · 상위 경로 삭제 방지)
 *
 * mode
 *   positional (기본) : 링크 자리를 그대로 지킨다. 사이에 다른 태그 없이 붙어 있는 로컬 CSS 링크만 하나로 묶는다.
 *                        → 스크립트가 실행되는 시점에 적용돼 있는 CSS 집합이 원본과 같다.
 *   single             : 로컬 CSS 24종을 원본 순서대로 하나로 묶어 첫 로컬 CSS 링크 자리에 둔다(요청 1회).
 *                        뒤쪽 CSS가 앞당겨 적용되므로 화면 · 구조 검사로 같은 결과를 확인한 뒤에만 쓴다.
 *
 * 지키는 것(#9 7668442163 ③④)
 *   - CSS 순서 그대로 이어 붙임, @import(typography-styles.css)는 그 자리에 펼침
 *   - url() 상대 경로를 산출물 위치 기준으로 다시 씀(data: · http(s): · / · # 은 그대로)
 *   - media 속성이 있으면 @media 로 감쌈
 *   - 외부(구글 폰트 등) 링크 · JS · editor.js 가 shadow root 에 따로 붙이는 CSS 원본 파일은 건드리지 않음(산출물에 원본 파일도 그대로 둠)
 *   - 파일 이름 = 내용 해시(캐시 무효화). HTML 은 이름이 같으므로 지금처럼 재검증 정책 그대로(운영 캐시 정책은 바꾸지 않음)
 *   - esbuild minify(문법 낮춤 없음: target esnext)
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d; };
const MODE = opt('--mode', 'positional');
const OUT = path.resolve(ROOT, opt('--out', 'build/bundle-site'));
const BUILD = path.join(ROOT, 'build') + path.sep;
if (!OUT.startsWith(BUILD) || OUT === BUILD.slice(0, -1)) throw new Error('--out 은 저장소의 build/ 아래 하위 폴더만 허용: ' + OUT);
const MINIFY = !argv.includes('--no-minify');
const REPORT = opt('--report', null);
if (!['positional', 'single'].includes(MODE)) throw new Error('--mode positional|single');

function loadEsbuild() {
  /* 도구 전용 package.json(tools/css-bundle)의 고정 버전만 쓴다 — 개발 머신 경로에 기대지 않는다 */
  const req = createRequire(path.join(ROOT, 'tools/css-bundle/package.json'));
  const want = JSON.parse(read('tools/css-bundle/package.json')).devDependencies.esbuild;
  let eb; try { eb = req('esbuild'); } catch (e) { throw new Error('esbuild 가 없다 — npm ci --prefix tools/css-bundle 먼저 실행'); }
  if (eb.version !== want) throw new Error(`esbuild ${eb.version} ≠ 고정 버전 ${want} — npm ci --prefix tools/css-bundle`);
  return eb;
}

const isLocal = href => href && !/^(https?:|\/\/|data:)/.test(href);
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');

/* url() 다시 쓰기: fromDir(원본 CSS 폴더) → toDir(산출물 CSS 폴더) */
function rewriteUrls(css, fromDir, toDir) {
  /* 따옴표 문자열은 통째로 읽는다 — data: URI 안의 url(%23id) 같은 안쪽 url() 을 따로 고치지 않게 */
  return css.replace(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)'"\s]*))\s*\)/g, (m, d1, s1, u0) => {
    const q = d1 !== undefined ? '"' : s1 !== undefined ? "'" : '', u = d1 ?? s1 ?? u0;
    if (!u || /^(data:|https?:|\/\/|\/|#|%23)/i.test(u)) return m;
    const abs = path.posix.normalize(path.posix.join(fromDir, u));
    let rel = path.posix.relative(toDir, abs); if (!rel.startsWith('.')) rel = './' + rel;
    return `url(${q}${rel}${q})`;
  });
}
/* @import 펼치기(맨 앞 @import 만 — CSS 규칙상 @import 는 맨 앞에만 올 수 있다) */
function inlineImports(css, fileRel, seen = new Set()) {
  const dir = path.posix.dirname(fileRel);
  return css.replace(/@import\s+(?:url\()?\s*['"]([^'"]+)['"]\s*\)?\s*([^;]*);/g, (m, u, media) => {
    if (!isLocal(u)) return m;
    const rel = path.posix.normalize(path.posix.join(dir, u));
    if (seen.has(rel)) return '';
    seen.add(rel);
    let inner = rewriteUrls(inlineImports(read(rel), rel, seen), path.posix.dirname(rel), dir);
    inner = `/* ── @import ${rel} ── */\n${inner}\n`;
    return media.trim() ? `@media ${media.trim()}{${inner}}` : inner;
  });
}

const html = read('index.html');
/* 로컬 CSS 링크와 그 사이 문자열 */
const linkRe = /<link\b[^>]*\brel=["']stylesheet["'][^>]*>/g;
const links = [];
for (const m of html.matchAll(linkRe)) {
  const tag = m[0], href = (tag.match(/\bhref=["']([^"']+)["']/) || [])[1];
  const media = (tag.match(/\bmedia=["']([^"']+)["']/) || [])[1] || null;
  links.push({ tag, href, media, start: m.index, end: m.index + tag.length, local: isLocal(href) });
}
const local = links.filter(l => l.local);

/* 묶음 나누기 */
const groups = [];
if (MODE === 'single') groups.push(local);
else for (const l of local) {
  const g = groups.at(-1), prev = g && g.at(-1);
  if (prev && html.slice(prev.end, l.start).replace(/<!--[\s\S]*?-->/g, '').trim() === '') g.push(l); else groups.push([l]); /* 사이에 공백 · HTML 주석만 있으면 붙은 것으로 본다 */
}

const esbuild = loadEsbuild();
const CSS_DIR = 'assets/css';
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, CSS_DIR), { recursive: true });

const bundles = [];
for (const [gi, g] of groups.entries()) {
  let css = '';
  for (const l of g) {
    const rel = path.posix.normalize(l.href.split(/[?#]/)[0]);
    let c = inlineImports(read(rel), rel);
    c = rewriteUrls(c, path.posix.dirname(rel), CSS_DIR);
    if (l.media) c = `@media ${l.media}{${c}}`;
    css += `/* ── ${rel} ── */\n${c}\n`;
  }
  const out = MINIFY ? (await esbuild.transform(css, { loader: 'css', minify: true, target: 'esnext', legalComments: 'none' })).code : css;
  const hash = crypto.createHash('sha256').update(out).digest('hex').slice(0, 10);
  const name = `${CSS_DIR}/b${String(gi + 1).padStart(2, '0')}.${hash}.css`;
  fs.writeFileSync(path.join(OUT, name), out);
  bundles.push({ name, files: g.map(l => l.href), raw: Buffer.byteLength(out) });
}

/* HTML: 각 묶음의 첫 링크 자리에 묶음 링크, 나머지 링크는 지움(뒤에서부터 바꿔 위치가 밀리지 않게) */
const edits = [];
groups.forEach((g, gi) => g.forEach((l, k) => edits.push({ start: l.start, end: l.end, text: k === 0 ? `<link rel="stylesheet" href="${bundles[gi].name}">` : '' })));
let outHtml = html;
for (const e of edits.sort((a, b) => b.start - a.start)) outHtml = outHtml.slice(0, e.start) + e.text + outHtml.slice(e.end);
outHtml = outHtml.replace(/<meta name="cinema-build"[^>]*>/, m => m + `<meta name="cinema-css-bundle" content="${MODE}">`);

/* 산출물 사이트: 정적 자산 허용 목록만 실제 파일로 복사(심볼릭 링크 없음 · 복사 오류는 중단).
   functions/ 는 Pages 가 프로젝트 루트에서 따로 빌드하므로 산출물에 넣지 않는다(서버 코드가 정적 경로로 노출되지 않게).
   qa · scripts · tools · docs · .github · *.md · 설정 파일도 넣지 않는다. */
const STATIC_DIRS = /^(ui545|editor|media|vendor|qa95_assets|qa14_assets|ticket_figma_assets|chat_assets|design-system)\//;
const STATIC_ROOT = /^[^/]+\.(js|html|json|webp|png|jpg|svg|ico|txt)$|^(_headers|_redirects|\.nojekyll)$/;
const DENY = /^(functions|qa|scripts|tools|docs|build|\.github)\/|\.md$|^\.gitignore$|^(package|package-lock)\.json$/;
const tracked = execSync('git ls-files -z', { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 26 }).split('\0').filter(Boolean);
const copied = [], skipped = [];
for (const f of tracked) {
  if (f === 'index.html') continue;
  if (DENY.test(f) || !(STATIC_DIRS.test(f) || STATIC_ROOT.test(f))) { skipped.push(f); continue; }
  const dst = path.join(OUT, f); fs.mkdirSync(path.dirname(dst), { recursive: true }); fs.copyFileSync(path.join(ROOT, f), dst); copied.push(f);
}
fs.writeFileSync(path.join(OUT, 'index.html'), outHtml);
/* 산출물이 참조하는 로컬 CSS · 묶음이 모두 있는지 확인 */
for (const m of outHtml.matchAll(/<link\b[^>]*\bhref=["']([^"']+\.css)["']/g)) if (isLocal(m[1]) && !fs.existsSync(path.join(OUT, m[1].split(/[?#]/)[0]))) throw new Error('산출물에 없는 CSS: ' + m[1]);
for (const b of bundles) for (const m of fs.readFileSync(path.join(OUT, b.name), 'utf8').matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)'"\s]*))\s*\)/g)) {
  const u = m[1] ?? m[2] ?? m[3]; if (!u || /^(data:|https?:|\/\/|#|%23)/i.test(u)) continue;
  const p = u.startsWith('/') ? path.join(OUT, u) : path.join(OUT, path.posix.dirname(b.name), u.split(/[?#]/)[0]);
  if (!fs.existsSync(p)) throw new Error(`${b.name} 의 url() 대상이 산출물에 없다: ${u}`);
}

/* 크기 보고: 원본 24종 vs 묶음 */
const size = b => ({ raw: b.length, gzip: zlib.gzipSync(b, { level: 9 }).length, br: zlib.brotliCompressSync(b, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 } }).length });
const sum = arr => arr.reduce((a, s) => ({ raw: a.raw + s.raw, gzip: a.gzip + s.gzip, br: a.br + s.br }), { raw: 0, gzip: 0, br: 0 });
/* 원본은 실제 요청 단위로(@import 된 파일은 별도 요청) 압축해 더한다 */
const reqFiles = [];
for (const l of local) { const rel = path.posix.normalize(l.href.split(/[?#]/)[0]); reqFiles.push(rel); for (const m of read(rel).matchAll(/@import\s+(?:url\()?\s*['"]([^'"]+)['"]/g)) if (isLocal(m[1])) reqFiles.push(path.posix.normalize(path.posix.join(path.posix.dirname(rel), m[1]))); }
const before = sum([...new Set(reqFiles)].map(rel => size(fs.readFileSync(path.join(ROOT, rel)))));
const after = sum(bundles.map(b => size(fs.readFileSync(path.join(OUT, b.name)))));
const report = { mode: MODE, minify: MINIFY, esbuild: esbuild.version, requests: { before: new Set(reqFiles).size, after: bundles.length }, before, after, bundles, copied: copied.length, skipped: skipped.length };
console.log(`CSS 번들(${MODE}${MINIFY ? ' · minify' : ''}): 요청 ${report.requests.before} → ${report.requests.after}`);
console.log(`  원본  raw ${before.raw} · gzip ${before.gzip} · br ${before.br}`);
console.log(`  묶음  raw ${after.raw} · gzip ${after.gzip} · br ${after.br}`);
for (const b of bundles) console.log(`  ${b.name}  ${b.files.length}개  ${b.raw}B`);
console.log(`산출물: ${path.relative(ROOT, OUT)}/ — 정적 파일 ${copied.length}개 복사 · 제외 ${skipped.length}개(functions · qa · scripts · tools · docs · 문서 · 설정)`);
if (REPORT) fs.writeFileSync(REPORT, JSON.stringify(report, null, 1) + '\n');
