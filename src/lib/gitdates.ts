/**
 * 수정일 자동 계산 (Git 기록 기반, 빌드할 때 실행)
 *
 * 문서 파일의 줄마다 마지막으로 바뀐 커밋 날짜(git blame)를 읽고,
 * 스토어마다 "그 스토어 페이지에 보이는 줄" 중 가장 최근 날짜를 수정일로 씁니다.
 *   - 공통 본문(Store 블록 밖)      → 모든 스토어
 *   - <Store only="JP"> 안          → JP만
 *   - <DevNote> 안                  → 어느 스토어에도 안 보이므로 제외
 *   - 머리말 stores 의 "  JP: …" 줄 → JP만 / 그 외 머리말(title, summary …) → 모든 스토어
 *   - 문서에 연결된 이미지(<Shot src>) 파일을 교체한 날짜도 포함
 *
 * 제외되는 것
 *   - 첫 커밋(PPT에서 옮겨 온 초기 업로드)은 "수정"이 아니므로 날짜에 반영하지 않습니다.
 *   - .git-blame-ignore-revs 에 적은 커밋 (줄바꿈·Prettier 정리처럼 내용이 그대로인 커밋)
 *
 * 머리말에 updated 를 직접 적었다면 Git 날짜와 비교해 더 최근 값을 씁니다.
 * Git이 없거나(로컬 폴더가 저장소가 아님) 아직 커밋 전이면 머리말 값만 씁니다.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { STORES, type StoreCode } from '../config';

const ROOT = process.cwd();
const IGNORE_FILE = path.join(ROOT, '.git-blame-ignore-revs');
const TZ = 'Asia/Seoul';

let gitOk: boolean | null = null;
function hasGit() {
  if (gitOk === null) {
    try {
      execFileSync('git', ['rev-parse', '--is-inside-work-tree'], { cwd: ROOT, stdio: 'pipe' });
      gitOk = true;
    } catch {
      gitOk = false;
    }
  }
  return gitOk;
}

/** 줄 번호(1부터) → 커밋 시각(초). 첫 커밋·무시 커밋·아직 커밋 안 된 줄은 0 */
function blameTimes(file: string): number[] {
  const args = ['blame', '--line-porcelain', '-w'];
  if (fs.existsSync(IGNORE_FILE)) args.push('--ignore-revs-file', IGNORE_FILE);
  args.push('--', file);
  let out = '';
  try {
    out = execFileSync('git', args, { cwd: ROOT, stdio: 'pipe', maxBuffer: 32 * 1024 * 1024 }).toString('utf8');
  } catch {
    return [];
  }
  const times: number[] = [];
  let cur = 0, boundary = false, uncommitted = false, line = 0;
  for (const l of out.split('\n')) {
    const head = l.match(/^([0-9a-f]{40}) \d+ (\d+)/);
    if (head) { line = Number(head[2]); cur = 0; boundary = false; uncommitted = /^0{40}$/.test(head[1]); continue; }
    if (l.startsWith('committer-time ')) cur = Number(l.slice(15));
    else if (l === 'boundary') boundary = true; // 첫 커밋(루트)은 boundary 로 표시됨
    else if (l.startsWith('\t')) times[line] = boundary || uncommitted ? 0 : cur;
  }
  return times;
}

const fileTimeCache = new Map<string, number>();
/** 이미지 등 파일의 마지막 커밋 시각 (첫 커밋은 0) */
function fileTime(rel: string): number {
  if (fileTimeCache.has(rel)) return fileTimeCache.get(rel)!;
  let t = 0;
  try {
    const out = execFileSync('git', ['log', '--format=%ct %P', '--', rel], { cwd: ROOT, stdio: 'pipe' }).toString().trim().split('\n');
    // 부모가 있는(=첫 커밋이 아닌) 가장 최근 커밋
    const hit = out.find((l) => l.split(' ').length > 1 && l.split(' ')[1]);
    t = hit ? Number(hit.split(' ')[0]) : 0;
  } catch {}
  fileTimeCache.set(rel, t);
  return t;
}

const fmt = (sec: number) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(sec * 1000));

/** 문서 파일 하나의 스토어별 Git 수정일 ("YYYY-MM-DD") */
const docCache = new Map<string, Partial<Record<StoreCode, string>>>();
export function gitDatesFor(filePath: string): Partial<Record<StoreCode, string>> {
  if (!docCache.has(filePath)) docCache.set(filePath, compute(filePath));
  return docCache.get(filePath)!;
}
function compute(filePath: string): Partial<Record<StoreCode, string>> {
  if (!hasGit()) return {};
  const rel = path.relative(ROOT, path.resolve(ROOT, filePath));
  const times = blameTimes(rel);
  if (!times.length) return {};
  const src = fs.readFileSync(path.join(ROOT, rel), 'utf8').split('\n');

  const best: Record<string, number> = {};
  const bump = (stores: readonly string[], t: number) => { for (const s of stores) if (t > (best[s] ?? 0)) best[s] = t; };

  let inFront = false, frontDone = false, inStores = false;
  let only: string[] | null = null; // 현재 <Store only> 블록의 스토어
  let inDev = false;

  src.forEach((text, i) => {
    const t = times[i + 1] ?? 0;
    const trimmed = text.trim();

    // 머리말
    if (!frontDone && trimmed === '---') { if (inFront) { frontDone = true; inFront = false; } else inFront = true; return; }
    if (inFront) {
      if (/^stores:\s*$/.test(text)) { inStores = true; return; }
      if (inStores && /^\s+\S/.test(text)) {
        const m = text.match(/^\s+([A-Z]{2}):/);
        if (m && t) bump([m[1]], t);
        return;
      }
      inStores = false;
      if (trimmed && t) bump(STORES, t);
      return;
    }

    // 본문
    const open = text.match(/<Store\s+only="([^"]+)"/);
    if (open) only = open[1].split(',').map((s) => s.trim().toUpperCase());
    if (/<DevNote\b/.test(text)) inDev = true;
    const visible = !inDev && trimmed !== '';
    const who = only ?? STORES;
    if (visible && t) bump(who, t);
    // 이 스토어들에 보이는 이미지
    if (!inDev) for (const m of text.matchAll(/<Shot[^>]*src="([^"]+)"/g)) { const ft = fileTime(path.join('public', m[1])); if (ft) bump(who, ft); }
    if (/<\/DevNote>|<DevNote[^>]*\/>/.test(text)) inDev = false;
    if (/<\/Store>/.test(text)) only = null;
  });

  const res: Partial<Record<StoreCode, string>> = {};
  for (const s of STORES) if (best[s]) res[s] = fmt(best[s]);
  return res;
}

/** 머리말 값과 Git 값 중 더 최근 것 */
export function newer(a?: string, b?: string) {
  if (!a) return b;
  if (!b) return a;
  const k = (u: string) => (u.length === 7 ? `${u}-00` : u);
  return k(a) >= k(b) ? a : b;
}
