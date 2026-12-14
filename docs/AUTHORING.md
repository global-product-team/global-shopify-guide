# 문서 작성 규칙

가이드 문서는 `src/content/guides/{영역}/{기능-slug}.mdx` 파일 하나가 기능 하나입니다.
스토어마다 따로 파일을 만들지 않고, **한 파일 안에서 스토어별 차이를 `<Store>` 블록으로 나눕니다.**
빌드하면 스토어별 페이지(`/sg/pdp/color-chip/`)에는 그 스토어 블록만 들어가고, 다른 스토어 내용은 HTML에 아예 포함되지 않습니다.

## 영역 (area)

| 값 | 화면 이름 | 들어가는 것 |
|---|---|---|
| `nav` | 헤더 · 푸터 · 네비게이션 | GNB/메가메뉴/햄버거 메뉴, LNB, 푸터, 어나운스먼트바, 검색 노출 |
| `main` | 메인페이지 | 키비주얼 배너, 베스트셀러, 큐레이션 |
| `collection` | 컬렉션 | 컬렉션 배너, 띠배너, 프로모션 타일, 뱃지, 브레드크럼 |
| `pdp` | 상세페이지 | 아코디언, 사이즈 가이드, 컬러칩, 혜택 문구, 추천 상품, 알럿 |
| `cart` | 카트 | 쿠폰 에러 메시지, 장바구니 |
| `checkout` | 체크아웃 | 체크아웃 안내 배너, 체크아웃 블록 |
| `promo` | 프로모션 · GWP · 할인 | GWP 세팅 전 단계, 할인 중복 적용 |
| `store-only` | 스토어 전용 페이지 | Build Your Set, advocate, 멤버십, 블로그, 로그인, 스토어 페이지 등 |

## frontmatter

```yaml
---
title: 컬러칩 분리                 # 공통 기능 이름
area: pdp                          # 위 표의 값, 폴더 이름과 같아야 함
group: 옵션 · 컬러칩               # 같은 영역 안 소분류 (목록에서 묶임). 없으면 생략
order: 10                          # 그룹 안 순서 (작을수록 위)
summary: 한 문장 설명. 목록과 검색 결과에 나옵니다.
tools: [Shopify Admin]             # PageFly, Shopify Admin, Theme Customize, Metaobjects, Search & Discovery, Fast Simon, Checkout Blocks ...
keywords: [Core Check, New Color Chip]   # 검색에 걸렸으면 하는 태그·메타필드·클래스명
related: [swatch]                  # 관련 문서 slug
stores:
  US: { label: 스페셜 컬러 세팅 }  # 그 스토어에서 부르는 이름이 다르면 label
  JP: { label: NEW 컬러칩 분리, updated: "2026-03" }
  SG: { version: v2026.01, updated: "2026-01" }
  AU: {}                           # 정보 없으면 빈 객체
---
```

- `stores`에 있는 스토어에만 페이지가 생깁니다.
- `updated`는 보통 비워 둡니다. 빌드할 때 Git 커밋 날짜로 스토어별 수정일이 자동 계산됩니다(`src/lib/gitdates.ts`). 직접 적으면(`"YYYY-MM-DD"`, 따옴표 필수) 자동 값과 비교해 더 최근 날짜를 씁니다.
- `version`은 템플릿 이름에 버전이 있을 때(예: `PDP Template [v26/03/30]` → `v26/03/30`).
- 지원 종료된 기능은 `status: deprecated`.

## 본문 컴포넌트 (import 없이 사용)

| 컴포넌트 | 용도 |
|---|---|
| `<Store only="SG">…</Store>` | 해당 스토어 페이지에만 나옴. 여러 스토어 공통이면 `only="SG,AU"` |
| `<Path>Shopify &gt; Products &gt; 상품</Path>` | 관리자 화면 경로. `>`는 `&gt;`로 |
| `<Steps>` + 번호 목록 | 단계 카드. 안에 `1.` `2.` 목록을 씀 |
| `<Callout type="warn" title="…">본문</Callout>` | 금지·주의 (`warn`) / 참고 (`info`) |
| `<Shot src="/sg/img/파일.png" />` | 이미지. 파일은 `public/sg/...`에 저장 (스토어 폴더 아래여야 권한 적용) |
| `<OldVersion version="v250522" title="초기 세팅">…</OldVersion>` | 지원 종료된 이전 버전 (접힘) |
| `<DevNote>…</DevNote>` | 개발자 화면에만 보이는 메모 (통일 제안, 원본 오류 등) |

코드 템플릿은 ```` ```html ```` 같은 코드 블록으로 쓰면 복사 버튼이 자동으로 붙습니다.

### 예시

````mdx
## 세팅 순서

<Store only="US">
<Path>Shopify &gt; Products &gt; 상품 &gt; Metafields</Path>

<Steps>
1. 스페셜 컬러 SKU 중 **맨 위 variant**로 이동합니다.
   <Shot src="/us/img/color-chip/1.jpg" />
2. 메타필드 `Core Check`를 `true`로 바꾸고 저장합니다.
</Steps>

<Callout type="info" title="원복할 때는 false로 변경" />
</Store>

<Store only="SG,AU">
```html
<div class="color-title-custom color-title-01">첫번째 타이틀</div>
```
</Store>
````

## 문장 규칙

- 원본 PPT의 절차, 값, 경고를 빠짐없이 옮깁니다. 없는 내용을 지어내지 않습니다.
- "~해 주세요!" 같은 말투는 "~합니다." 로 정리합니다. 느낌표, 이모티콘은 뺍니다.
- 화면 버튼·메뉴 이름은 원문 그대로 (`Unsync section`, `Select from library`).
- 금지 사항("SKU 삭제 금지", "원본 수정 금지")은 반드시 `<Callout type="warn">`.
- 원본에 있던 오류(번호 중복, 다른 슬라이드에서 복사된 경로 등)는 고쳐서 옮기고 `<DevNote>`에 남깁니다.

## 태그 · 메타필드 사전

`src/data/tags/{영역}.json` 에 추가하면 레퍼런스 페이지에 나옵니다.

```json
[
  { "name": "Core Check", "kind": "메타필드", "stores": ["US"], "where": "상품 variant 메타필드", "desc": "true면 스페셜 컬러로 분리", "guide": "color-chip" }
]
```

`kind`: `상품 태그` · `메타필드` · `HTML 클래스` · `할인 태그` · `메뉴 라벨` · `쿠폰 코드` · `기타`

## 검사와 미리보기

```bash
node scripts/validate.mjs            # 문법, frontmatter 검사
npm run dev                          # http://localhost:4321
npm run build && npm run preview     # 검색까지 확인
```

## 이미지 교체

US는 장표 속 캡처를 고화질로 잘라 `public/us/img/{문서 slug}/N.jpg` 에 둡니다(번호는 문서에 나오는 순서). JP·SG·AU는 아직 장표 통이미지 `public/{스토어}/slides/NNN.jpg` 를 씁니다. 개발자 화면(`/dev/...`)에서는 이미지 아래에 파일 경로가 표시됩니다.

- 같은 자리에 새 캡처를 넣을 때: 같은 파일 이름으로 덮어쓰기 → 문서 수정 필요 없음
- 알아보기 쉬운 이름으로 관리할 때: `public/{스토어}/img/accordion-1.png` 처럼 넣고 `src`만 변경
- `node scripts/validate.mjs`가 없는 이미지 경로를 알려 줍니다.
- 다 교체한 뒤 `slides/` 폴더에서 더 이상 쓰지 않는 파일은 지워도 됩니다.
