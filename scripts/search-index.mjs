/**
 * 빌드 후 스토어별 검색 인덱스를 따로 만듭니다.
 * /sg/pagefind/ 에는 SG 페이지만 들어가기 때문에, 검색 결과로 다른 스토어 내용이 새지 않습니다.
 */
import * as pagefind from 'pagefind';

const scopes = ['us', 'jp', 'sg', 'au', 'dev'];
for (const s of scopes) {
  const { index } = await pagefind.createIndex({ forceLanguage: 'ko' });
  const { errors, page_count } = await index.addDirectory({ path: 'dist', glob: `${s}/**/*.html` });
  if (errors.length) console.error(s, errors);
  await index.writeFiles({ outputPath: `dist/${s}/pagefind` });
  console.log(`search index: /${s}/ ${page_count} pages`);
}
await pagefind.close();
