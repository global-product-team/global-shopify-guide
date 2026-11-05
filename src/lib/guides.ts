import { getCollection, type CollectionEntry } from 'astro:content';
import { gitDatesFor, newer } from './gitdates';
import { AREAS, STORES, STALE_MONTHS, REQUEST_TO, GROUP_ORDER, type StoreCode, type AreaCode } from '../config';

export type Guide = CollectionEntry<'guides'>;

export const slugOf = (g: Guide) => g.id.split('/').pop()!;
export const storesOf = (g: Guide) => STORES.filter((s) => g.data.stores[s]);
export const storeLower = (s: StoreCode) => s.toLowerCase();

function groupRank(g: Guide) {
  const i = (GROUP_ORDER[g.data.area] ?? []).indexOf(g.data.group);
  return i < 0 ? 99 : i;
}

/** 수정일을 Git 기록으로 채웁니다 (자세한 규칙: lib/gitdates.ts). 문서마다 한 번만 */
const dated = new WeakSet<object>();
function applyGitDates(g: Guide) {
  if (dated.has(g.data)) return;
  dated.add(g.data);
  if (!g.filePath) return;
  const git = gitDatesFor(g.filePath);
  for (const s of STORES) {
    const m = g.data.stores[s];
    if (m) m.updated = newer(m.updated, git[s]);
  }
}

export async function allGuides() {
  const list = await getCollection('guides');
  list.forEach(applyGitDates);
  return list.sort(
    (a, b) =>
      AREAS.indexOf(a.data.area) - AREAS.indexOf(b.data.area) ||
      groupRank(a) - groupRank(b) ||
      a.data.group.localeCompare(b.data.group, 'ko') ||
      a.data.order - b.data.order ||
      a.data.title.localeCompare(b.data.title, 'ko'),
  );
}

export async function guidesFor(store: StoreCode, area?: AreaCode) {
  return (await allGuides()).filter((g) => g.data.stores[store] && (!area || g.data.area === area));
}

export function groupBy<T>(items: T[], key: (t: T) => string) {
  const map = new Map<string, T[]>();
  for (const it of items) {
    const k = key(it);
    if (!map.has(k)) map.set(k, []);
    map.get(k)!.push(it);
  }
  return [...map.entries()];
}

export function href(store: StoreCode | 'dev', g: Guide) {
  return `/${store === 'dev' ? 'dev' : storeLower(store)}/${g.data.area}/${slugOf(g)}/`;
}

export function staleInfo(updated?: string) {
  if (!updated) return { stale: true, label: '수정일 기록 없음 · 확인 필요' };
  const d = new Date(updated.length === 7 ? `${updated}-01` : updated);
  const months = (Date.now() - d.getTime()) / (1000 * 60 * 60 * 24 * 30.4);
  if (months > STALE_MONTHS) return { stale: true, label: `${Math.floor(months)}개월 전 수정 · 확인 필요` };
  return { stale: false, label: '최근 수정' };
}

export function gmailHref(docTitle: string, store: string, pagePath: string) {
  const su = `[가이드 수정 요청] ${docTitle} (${store})`;
  const body = `문서: ${docTitle}\n스토어: ${store}\n페이지: ${pagePath}\n\n요청 내용:\n`;
  return (
    'https://mail.google.com/mail/?view=cm&fs=1' +
    `&to=${encodeURIComponent(REQUEST_TO.join(','))}` +
    `&su=${encodeURIComponent(su)}` +
    `&body=${encodeURIComponent(body)}`
  );
}

