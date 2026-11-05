# 배포와 권한 설정

서버 없이 동작합니다. Cloudflare Pages가 정적 파일을 배포하고, Cloudflare Access가 구글 로그인과 스토어별 접근을 막습니다.

```
GitHub (이 저장소) ──merge──▶ Cloudflare Pages (npm run build) ──▶ guide.andar.co.kr
                                                                    ▲
                                       Cloudflare Access (구글 로그인 + 경로별 그룹 체크)
```

## 1. 사이트 구조와 권한 경로

| 경로 | 내용 | 들어올 수 있는 그룹 |
|---|---|---|
| `/` | 스토어 선택 | 로그인한 사내 계정 전체 |
| `/us/*` | US 가이드, US 슬라이드 이미지, US 검색 인덱스 | guide-us, guide-dev |
| `/jp/*` | JP | guide-jp, guide-dev |
| `/sg/*` | SG | guide-sg, guide-dev |
| `/au/*` | AU | guide-au, guide-dev |
| `/dev/*` | 4개 스토어 비교, 기능 매트릭스, 개발 메모 | guide-dev |

빌드할 때 스토어별 페이지에는 그 스토어 내용만 들어갑니다(다른 스토어의 본문, 이미지, 검색 인덱스, 개발 메모가 HTML에 없음).
그래서 경로만 막으면 권한이 완성됩니다. 화면의 스토어 스위처 숨김은 편의 기능일 뿐 보안 장치가 아닙니다.

## 2. 구글 그룹 만들기 (Google Workspace 관리자)

`guide-dev@andar.co.kr`, `guide-us@…`, `guide-jp@…`, `guide-sg@…`, `guide-au@…` 다섯 개를 만듭니다.
마케터에게 권한을 줄 때는 해당 그룹에 추가만 하면 됩니다. 코드 수정이나 재배포는 필요 없습니다.

예) A는 SG·AU → guide-sg, guide-au 에 추가 / B는 JP → guide-jp 에 추가

그룹 이름을 바꾸면 `src/config.ts`의 `ACCESS_GROUPS`도 같이 바꿔 주세요(스위처 표시용).

## 3. Cloudflare Pages

1. Cloudflare 대시보드 → Workers & Pages → Create → Pages → GitHub 저장소 연결
2. Build command `npm run build`, Output directory `dist`, 환경 변수 `NODE_VERSION=22`
3. 커스텀 도메인 연결 (예: `guide.andar.co.kr`)

## 4. Cloudflare Access (Zero Trust)

1. Zero Trust → Settings → Authentication → Login methods → **Google Workspace** 추가
   - 그룹 정보를 쓰려면 Google Workspace 연동이어야 합니다(일반 Google 로그인은 그룹을 못 읽음).
2. Access → Applications → Self-hosted 를 경로마다 하나씩 만듭니다.

| Application | Domain / Path | Allow 정책 |
|---|---|---|
| guide-root | `guide.andar.co.kr` | Emails ending in `@andar.co.kr` (+ 외부 협력사 도메인 필요 시) |
| guide-us | `guide.andar.co.kr/us` | Google Workspace group: guide-us, guide-dev |
| guide-jp | `guide.andar.co.kr/jp` | guide-jp, guide-dev |
| guide-sg | `guide.andar.co.kr/sg` | guide-sg, guide-dev |
| guide-au | `guide.andar.co.kr/au` | guide-au, guide-dev |
| guide-dev | `guide.andar.co.kr/dev` | guide-dev |

경로가 더 구체적인 Application이 우선 적용됩니다.

3. `*.pages.dev` 기본 주소로는 Access를 우회할 수 있으니, Pages 프로젝트 설정에서 미리보기/기본 도메인에도 Access를 걸거나 비활성화합니다.

참고: Access 무료 플랜은 50명까지입니다. 마케터 인원을 합쳐 확인하세요.

## 5. 수정 요청

각 문서의 "Gmail로 수정 요청" 버튼은 Gmail 작성 창을 엽니다(받는 사람: `src/config.ts`의 `REQUEST_TO`). 서버가 필요 없습니다.
