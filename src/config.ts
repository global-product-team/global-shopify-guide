/**
 * 사이트 전역 설정.
 * 스토어 추가, 영역(카테고리) 추가, 권한 그룹, 수정 요청 메일 수신자는 모두 여기서 바꿉니다.
 */

export const STORES = ["US", "JP", "SG", "AU"] as const;
export type StoreCode = (typeof STORES)[number];

export const STORE_INFO: Record<StoreCode, { name: string; domain: string }> = {
  US: { name: "Stretch Your Story", domain: "stretchyourstory.com" },
  JP: { name: "andar Japan", domain: "andar-jp.com" },
  SG: { name: "andar Singapore", domain: "andar-sg.com" },
  AU: { name: "andar Australia", domain: "andar-global.com" },
};

/** 고객 동선 순서. 목록·카드가 이 순서대로 나옵니다. */
export const AREAS = [
  "nav",
  "main",
  "collection",
  "pdp",
  "cart",
  "checkout",
  "promo",
  "store-only",
] as const;
export type AreaCode = (typeof AREAS)[number];

export const AREA_INFO: Record<
  AreaCode,
  { title: string; desc: string; icon: string }
> = {
  nav: {
    title: "헤더 · 푸터 · 네비게이션",
    desc: "GNB 라벨, 메가메뉴, LNB, 푸터, 어나운스먼트바",
    icon: "nav",
  },
  main: {
    title: "메인페이지",
    desc: "키비주얼 배너, 베스트셀러, 큐레이션 영역",
    icon: "home",
  },
  collection: {
    title: "컬렉션",
    desc: "컬렉션 배너, 띠배너, 프로모션 타일, 뱃지",
    icon: "layers",
  },
  pdp: {
    title: "상세페이지",
    desc: "아코디언, 컬러칩, 혜택 문구, 추천 상품",
    icon: "tag",
  },
  cart: {
    title: "카트",
    desc: "쿠폰 에러 메시지, 장바구니 팝업",
    icon: "cart",
  },
  checkout: {
    title: "체크아웃",
    desc: "안내 배너, 체크아웃 블록",
    icon: "card",
  },
  promo: {
    title: "프로모션 · GWP · 할인",
    desc: "GWP 세팅, 할인 중복 적용, 이벤트 운영",
    icon: "gift",
  },
  "store-only": {
    title: "스토어 전용 페이지",
    desc: "멤버십, 블로그, Build Your Set 등",
    icon: "pin",
  },
};

/**
 * Cloudflare Access(구글 로그인)에서 넘어오는 그룹 이메일 → 볼 수 있는 스토어.
 * 실제 접근 차단은 Cloudflare Access 경로 정책이 하고, 이 값은 화면 표시(스토어 스위처)에만 씁니다.
 * docs/ACCESS.md 참고.
 */
export const ACCESS_GROUPS: Record<string, StoreCode[] | "dev"> = {
  "guide-dev@andar.co.kr": "dev",
  "guide-us@andar.co.kr": ["US"],
  "guide-jp@andar.co.kr": ["JP"],
  "guide-sg@andar.co.kr": ["SG"],
  "guide-au@andar.co.kr": ["AU"],
};

/** 수정 요청 버튼을 누르면 열리는 Gmail 작성 창의 받는 사람 */
export const REQUEST_TO = [
  "lhj1102@andar.co.kr",
  "ssb0817@andar.co.kr",
  "ldy0107@andar.co.kr",
];

/** 이 기간(개월)보다 오래 수정되지 않은 문서에 '확인 필요' 배지를 붙입니다. */
export const STALE_MONTHS = 6;

/** 영역 안 소분류(group) 표시 순서. 여기 없는 그룹은 뒤쪽에 가나다순. */
export const GROUP_ORDER: Partial<Record<AreaCode, string[]>> = {
  nav: ["GNB · 메가메뉴", "LNB", "어나운스먼트바", "푸터", "검색"],
  collection: [
    "배너",
    "텍스트 · 뱃지",
    "프로모션",
    "내비게이션 · LNB",
    "글자수 · 사이즈",
  ],
  pdp: [
    "콘텐츠 · 아코디언",
    "옵션 · 컬러칩",
    "가격 · 혜택 · 알림",
    "배너",
    "추천",
    "기타",
  ],
  promo: ["GWP", "할인"],
  "store-only": [
    "Build Your Set",
    "advocate",
    "멤버십 페이지",
    "블로그 포스트",
    "로그인 페이지",
    "CTA 모달",
    "스토어 페이지",
  ],
};
