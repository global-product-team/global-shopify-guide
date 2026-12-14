# 안다르 가이드 센터

US · JP · SG · AU Shopify 스토어 세팅 가이드. 기존 PPT 4개를 기능 단위 문서로 합쳤습니다.

- 문서 하나 = 기능 하나. 스토어별 차이는 문서 안 `<Store>` 블록으로 나눕니다.
- 빌드하면 스토어마다 페이지가 따로 생기고(`/sg/...`), 다른 스토어 내용은 HTML에 들어가지 않습니다.
- `/dev/` 는 개발자용: 기능 매트릭스, 4개 스토어 비교, 개발 메모.
- 서버·DB 없음. Git이 문서 이력, Cloudflare Access가 권한을 맡습니다.

## 시작하기

Node 22 이상.

```bash
npm install
npm run dev        # http://localhost:4321  (로컬에서는 모든 스토어가 보임)
npm run build      # dist/ 생성 + 스토어별 검색 인덱스
npm run preview    # 빌드 결과 확인 (검색 포함)
```

## 폴더

```
src/content/guides/{영역}/{기능}.mdx   ← 가이드 문서 (90개)
src/data/tags/*.json                    ← 태그 · 메타필드 사전
public/us/img/{문서}/N.jpg               ← US: 장표 속 캡처를 고화질로 잘라 단계별로 배치
public/{jp|sg|au}/slides/*.jpg          ← JP·SG·AU: 원본 PPT 장표 통이미지 (점차 교체)
src/config.ts                           ← 스토어, 영역, 권한 그룹, 요청 메일 수신자
docs/AUTHORING.md                       ← 문서 작성 규칙
docs/ACCESS.md                          ← 배포 · 권한 설정
docs/MIGRATION.md                       ← PPT 이전 시 발견한 원본 오류 · 확인 필요 항목
```

## 문서 수정 흐름

1. `src/content/guides/` 의 MDX 수정 (규칙: 사이트의 `/dev/authoring/` 작성 가이드 화면, 또는 `docs/AUTHORING.md`)
2. `node scripts/validate.mjs` 로 검사
3. PR → merge → Cloudflare Pages 자동 배포
4. 수정일은 자동: 빌드할 때 Git 기록으로 스토어별 수정일을 계산합니다 (`src/lib/gitdates.ts`). 6개월 지나면 '확인 필요' 배지
   - 내용 변화 없는 정리 커밋(Prettier 등)은 `.git-blame-ignore-revs`에 해시를 적으면 날짜 계산에서 빠집니다

## 이미지 바꾸기

문서의 `<Shot src="/jp/slides/037.jpg" />` 가 가리키는 파일을 같은 이름으로 덮어쓰거나,
새 파일을 `public/jp/img/` 등에 넣고 `src`를 바꿉니다. 자세한 내용은 `docs/AUTHORING.md`.
