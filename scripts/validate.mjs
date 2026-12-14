/**
 * 문서 검사: frontmatter 형식, MDX 문법, 허용된 컴포넌트만 사용했는지.
 *   node scripts/validate.mjs [폴더 또는 파일 ...]
 */
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { compile } from '@mdx-js/mdx';

const STORES = ['US', 'JP', 'SG', 'AU'];
const AREAS = ['nav', 'main', 'collection', 'pdp', 'cart', 'checkout', 'promo', 'store-only'];
const COMPONENTS = ['Store', 'DevNote', 'Callout', 'Path', 'Steps', 'Shot', 'OldVersion'];
const args = process.argv.slice(2);
const targets = args.length ? args : ['src/content/guides'];
const files = targets.flatMap((t) => fs.statSync(t).isDirectory()
  ? fs.readdirSync(t, { recursive: true }).filter((f) => f.endsWith('.mdx')).map((f) => path.join(t, f))
  : [t]);
let bad = 0;
for (const f of files) {
  const src = fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
  const errs = [];
  const m = src.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) errs.push('frontmatter 없음');
  else {
    try {
      const d = yaml.load(m[1]);
      for (const k of ['title', 'area', 'summary', 'stores']) if (!d[k]) errs.push(`${k} 없음`);
      if (d.area && !AREAS.includes(d.area)) errs.push(`area 값 오류: ${d.area}`);
      if (d.area && !f.replaceAll("\\", "/").includes(`/${d.area}/`)) errs.push(`폴더와 area 불일치 (${d.area})`);
      for (const s of Object.keys(d.stores || {})) if (!STORES.includes(s)) errs.push(`stores 키 오류: ${s}`);
      for (const [s, v] of Object.entries(d.stores || {})) {
        if (v && v.updated && !/^\d{4}-\d{2}(-\d{2})?$/.test(String(v.updated))) errs.push(`${s}.updated 형식 오류: ${v.updated}`);
      }
      for (const m2 of src.matchAll(/<Store only="([^"]+)"/g)) for (const s of m2[1].split(',')) if (!(d.stores || {})[s.trim()]) errs.push(`<Store only="${m2[1]}"> 의 ${s}가 frontmatter stores에 없음`);
    } catch (e) { errs.push('YAML 오류: ' + e.message.split('\n')[0]); }
  }
  for (const m3 of src.matchAll(/<([A-Z][A-Za-z]*)/g)) if (!COMPONENTS.includes(m3[1])) errs.push(`허용되지 않은 컴포넌트 <${m3[1]}>`);
  if (/^import /m.test(src)) errs.push('import 문 금지 (컴포넌트는 자동 제공)');
  for (const m4 of src.matchAll(/<Shot\b([^>]*)\/>/g)) {
    const s4 = m4[1].match(/src="([^"]+)"/);
    if (!s4) errs.push('<Shot>에 src 없음');
    else if (!fs.existsSync(path.join('public', s4[1]))) errs.push(`이미지 파일 없음: public${s4[1]}`);
  }
  try { await compile(src.replace(/^---\n[\s\S]*?\n---\n/, '')); } catch (e) { errs.push('MDX 오류: ' + String(e.message).split('\n')[0]); }
  if (errs.length) { bad++; console.log(`✗ ${f}\n  - ${[...new Set(errs)].join('\n  - ')}`); }
}
console.log(`${files.length}개 검사, 오류 ${bad}개`);
process.exit(bad ? 1 : 0);
