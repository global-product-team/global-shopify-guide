# PPT 이전 메모

PPT를 옮기면서 발견한 원본 오류, 추정해서 정리한 부분, 통일을 검토할 만한 부분입니다.
각 항목은 해당 문서의 `<DevNote>`에도 있고, `/dev/` 화면에서 볼 수 있습니다. 확인되면 DevNote를 지우거나 고쳐 주세요.

## 낮은 할인율 쿠폰 등록 (쿠폰 에러 메시지)  
`cart/coupon-error.mdx`

- JP 에러 문구 분기는 테마의 `showError` 함수 기준입니다(2026-10-29 확인). `THANK500`, `LINE300`, `AFFILIATECODE`는 하드코딩되어 있어 `coupon-list`로 옮기면 운영에서 관리할 수 있습니다. 2026-10-29 확인 시 `coupon-list`에는 `test77`만 등록되어 있습니다(지금은 미사용, 필요할 때 사용).

## 체크아웃 안내 배너  
`checkout/checkout-banner.mdx`

- 원본 슬라이드에 단계 번호 3이 두 번 있어(타이틀·내용 작성, save) 4로 고쳤습니다.

## 상품 뱃지  
`collection/badge.mdx`

- - 원본 슬라이드는 라벨이 "상품페이지", 경로가 "pagefly &gt; pages &gt; collection"으로 다른 슬라이드에서 복사되어 있습니다. 실제 절차는 상품 태그 추가라서 경로를 Products &gt; Tags로 고쳤습니다. - `pfs:` 접두어는 이전 필터 앱 규칙으로 보입니다. Fast Simon 이관 후에도 같은 태그로 뱃지가 나오는지 확인이 필요합니다.

## 베스트 컬렉션 카테고리별 배너  
`collection/best-category-banner.mdx`

- 원본 경로가 "collection &gt; best collection"으로만 되어 있어 어떤 도구(PageFly 또는 테마 편집기)인지 명시되어 있지 않습니다.

## 컬렉션 가이드 배너  
`collection/guide-banner.mdx`

- US(`Leggings Guide Banner`), JP(`underwear guide banner` 섹션), SG(`new-guide-template` 페이지) 모두 PageFly에서 관리하지만 이름과 구조가 다릅니다.
- SG 원본에 구분 슬라이드가 "2) 컬렉션 가이드배너", "4) 컬렉션 가이드배너"로 두 번 들어가 있습니다.

## 컬렉션 LNB · 브레드크럼  
`collection/lnb-breadcrumb.mdx`

- US는 컬렉션 URL 핸들과 GNB 문자열을 비교해 LNB를 자동 생성하고, JP는 컬렉션마다 `breadCrumbs` 스크립트로 대·중·소분류를 직접 지정합니다. AU의 LNB 세팅(검색엔진 목록 URL 핸들 기반)은 원본에서 네비게이션 섹션에 있어 이 문서에 넣지 않았습니다.

## 타입별 프로모션 타일  
`collection/promo-tile-types.mdx`

- - 원본 슬라이드 라벨이 "상세페이지", 경로가 "제품 상세페이지"로 남아 있어 Fast Simon 경로로 정리했습니다. - 비디오·비주얼 배치 슬라이드에 "다음 장표는 슬라이드 컨텐츠 수정하는 방법"이라는 문구가 슬라이드 타일에서 그대로 복사되어 있습니다. - 비주얼 타일 수정 항목은 원본 그대로 옮겼습니다. 항목 4(이미지 상품명)와 비디오 항목이 섞여 있어 실제 HTML 구조 확인이 필요합니다. - 공통 단계(Add → 컬렉션 지정 → Promo Tiles & Banners)는 원본에서 타입마다 반복되어 한 번으로 합쳤습니다.

## 프로모션 타일  
`collection/promo-tile.mdx`

- SG는 `Add Promo Tile` 폼(Title, Link, Image/Video, Size)으로 만들고, US는 미리 만들어 둔 타일 블록의 `Promo Tile HTML`을 고쳐 씁니다. US 원본 슬라이드는 라벨이 "상세페이지", 경로가 "제품 상세페이지"로 다른 슬라이드에서 복사된 채 남아 있어 Fast Simon &gt; Merchandising으로 고쳤습니다. SG 원본의 "Prdouct Filters & Search"는 오타입니다.

## 컬렉션 롤링 배너  
`collection/rolling-banner.mdx`

- JP는 Saved sections에서 `Rolling Banner` 섹션을 불러와 Unsync하는 방식, AU는 PageFly의 `Rolling banner` 페이지를 복제하는 방식입니다. 같은 이름의 기능이지만 구조가 달라 절차를 따로 적었습니다.
- 원본 제목은 "롤링 배너 (타이머 설정 & 쿠폰 배너 설정)"이지만 쿠폰 배너만 따로 설명한 슬라이드는 없습니다. 원본 슬라이드 라벨이 "상세페이지"로 붙어 있고, "집인"(진입), "연경 링크"(연결 링크) 오타를 고쳤습니다.
- AU 원본의 롤링 띠배너 슬라이드 라벨이 "메인페이지"로 붙어 있습니다.

## 컬렉션 띠배너  
`collection/strip-banner.mdx`

- - 원본 '개별수정' 3단계는 "띠배너 설정 장표 참조"라고만 되어 있어 어느 장표인지 불명확합니다. 개별 띠배너가 하드코딩 방식으로 바뀌었으므로 '하드코딩 띠배너 수정'으로 연결했습니다. - 하드코딩 띠배너의 코드 전문은 원본 텍스트에 없고 스크린샷에만 있습니다. 기존 `img` 개별 띠배너 방식도 설명이 없어 OldVersion으로 남기지 않았습니다. - 공통 띠배너는 여전히 이미지(`pcBannerSrc`/`moBannerSrc`) 방식이라, 공통과 개별이 서로 다른 방식입니다. - 원본 목차 번호가 "2) 개별수정 → 3) 하드코딩 new → 2) 컬렉션 배너 개별수정"으로 중복됩니다.

## 컬렉션 서브 문구  
`collection/sub-copy.mdx`

- - 원본 제목은 "컬렉션 서브 문구 및 상품 번들 할인 안내"지만 슬라이드에는 `subtext` 메타필드 입력 한 단계만 있습니다. 번들 할인 안내를 어떻게 넣는지는 원본에 없습니다. - 원본 슬라이드 라벨은 "상세페이지"입니다. - JP에도 같은 `subtext` 메타필드(설명 문구)가 있으며, 다른 문서에서 다룹니다.

## 컬렉션 텍스트 배너  
`collection/text-banner.mdx`

- US와 AU 모두 PC/MO 블록을 나눠 쓰는 같은 구조이지만 클래스 이름이 다릅니다 (US `collection-banner` + `mo_hidden`/`pc_hidden`, AU `collection__text-box pc`/`mo`).

## 상품 텍스트 박스  
`collection/text-box.mdx`

- 같은 기능인데 SG는 `textBox:`, AU는 `hash:` 키워드를 씁니다. SG 2개 템플릿은 끝에 `?`가 붙고 AU `hash:`에는 없습니다. 컬러 지정(`tagBlockColor`, `tagFontColor`)은 AU 원본에만 있습니다.
- SG 원본에 "텍스트 박스는 1개 생성"이라는 메모와 2개 템플릿이 함께 있습니다. 현재 1개만 쓰라는 뜻인지 확인이 필요합니다.

## 컬렉션 글자수 · 이미지 가이드  
`collection/text-limits.mdx`

- SG 가이드배너 슬라이드에서 본문 글자수가 설명 문구에는 "공백포함 66자 (최대 80자)", 이미지 위 요약에는 "공백포함 64자"로 서로 다르게 적혀 있습니다. 설명 문구 기준(66자)으로 옮겼습니다.
- SG와 AU의 컬렉션페이지 글자수 가이드 슬라이드는 내용이 같습니다.

## 타임세일 영역  
`collection/time-sale.mdx`

- 원본의 "prduct details"는 "product details" 오타입니다.

## 컬렉션 상단 배너  
`collection/top-banner.mdx`

- 같은 위치의 배너를 JP · AU · SG는 PageFly 템플릿 복제 방식, US는 컬렉션 설명 HTML 하드코딩 방식으로 세팅합니다. SG 원본 업데이트 메모(26.01.27)에 "5 슬라이드 코딩 세팅 방법"과 "페이지플라이 컬렉션 배너 템플릿" 두 가지가 공존하며 Pagefly 세팅으로 통일한다고 적혀 있습니다. 코딩 방식 슬라이드는 원본에 없어 PageFly 방식만 옮겼습니다.
- AU 원본 목차 번호가 "2) 컬렉션 띠배너 개별수정"과 "2) 컬렉션 배너 개별수정"으로 중복되어 있습니다.
- SG 원본에서 첫 슬라이드는 템플릿 이름이 `Ver.2026/01/29`, 이후 슬라이드는 `Ver.2026/01/28`로 표기되어 있습니다. 최신 표기(01/29)로 통일했습니다. 슬라이드 라벨도 "메인페이지"로 잘못 붙어 있습니다. 템플릿 안 Rolling Banner 블록의 수정 방법은 원본에 없습니다.

## 베스트 셀러 컬렉션 연결  
`main/best-sellers.mdx`

- 원본 슬라이드 상단 제목이 "메인 배너 세팅 - 텍스트 컬러 변경"으로 되어 있는데, 메인 배너 슬라이드에서 복사된 것으로 보입니다. 실제 내용은 베스트 셀러 컬렉션 연결입니다.

## 컬렉션 상품 링크 연결  
`main/curated-collections.mdx`

- 원본 슬라이드 상단 제목이 "메인 배너 세팅 - 텍스트 컬러 변경"으로 되어 있는데, 메인 배너 슬라이드에서 복사된 것으로 보입니다. 3번 단계의 "S오른쪽 영역"은 오타로 보고 "오른쪽 영역"으로 옮겼습니다.

## 메인 배너 수정  
`main/key-visual.mdx`

- US 원본 슬라이드 120~122는 라벨이 MO로 되어 있지만 내용은 PC 비디오 변경, PC/MO 텍스트 공통 변경입니다.

## 어나운스먼트바  
`nav/announcement-bar.mdx`

- 원본 슬라이드의 경로가 `Customize > Theme settings > Product Information > Variant swatches rules`로 되어 있는데, 다른 슬라이드에서 복사된 것으로 보입니다. 단계 설명(Customize &gt; Announcement bar)에 맞춰 경로를 고쳤습니다. 클래스명 `anounceContainer`는 원본 철자 그대로입니다.

## GNB 메가메뉴 배너 설정  
`nav/gnb-banner.mdx`

- SG 원본의 PC 이미지 사이즈가 "▶ px*px"로 비어 있습니다. AU 기준은 324px × 368px입니다.

## GNB 메뉴명 색상 설정  
`nav/gnb-color.mdx`

- 이 슬라이드는 메뉴 이름이 `Main menu`로 되어 있어, 같은 덱의 다른 네비게이션 슬라이드(`2026 Renewal_Main_Menu`)와 다릅니다. 리뉴얼 이전 안내일 수 있으니 현재 메뉴 기준 확인이 필요합니다. 주황색 강조는 [일반 세팅](../gnb-general/)의 `<p class='orange'>` 템플릿과 같습니다.

## GNB Featured 메뉴 설정  
`nav/gnb-featured.mdx`

- SG 원본은 "앞은 모바일용 이미지 링크, 뒤에는 표시할 텍스트"라고 설명하지만 슬라이드 텍스트에 보이는 템플릿은 `Office Look`뿐입니다. 이미지 URL이 포함된 형식(`이미지 URL | 메뉴명`)인지 확인이 필요합니다. NEW 표시가 SG는 `^ NEW`, AU·프로모션은 `^ new`로 대소문자가 다릅니다.

## GNB 1depth 메뉴 일반 세팅  
`nav/gnb-general.mdx`

- 같은 주황색 강조인데 JP는 `<span class='orange'>`, SG/AU는 `<p class='orange'>`를 씁니다. 하늘색(`ice`)은 JP 원본에만 있습니다. JP 원본에는 "연결 링크 설정" 단계와 MO 이미지 사이즈 안내가 없습니다.

## GNB 프로모션 메뉴 설정  
`nav/gnb-promotion.mdx`

- SG 원본은 일반세팅 슬라이드 설명(이모지/모바일 이미지, Featured 메뉴명 공유)을 그대로 가져와 프로모션에도 적었고, AU 원본은 "표시할 글"만 안내합니다. 실제 차이인지 복사 흔적인지 확인이 필요합니다.

## MO GNB 썸네일 메뉴 버튼  
`nav/mo-gnb-thumbnail.mdx`

- 원본 표기는 "add add shop product"로 add가 중복되어 있어 `add shop product`로 옮겼습니다. 화면 버튼 이름 확인이 필요합니다.

## 상세페이지 아코디언  
`pdp/accordion.mdx`

- SG 원본 목차는 "4) 아코디언 영역 추가 (구버전 - 250522)" 아래에 PRODUCT SIZE 장표만 "250930"으로 표기되어 있어 별도 OldVersion으로 분리했습니다. SIZE GUID(원문 표기) 장표와 MATERIAL & CARE 장표는 문구가 같아 한 단계로 합쳤습니다.
- AU 원본 "Add section" 장표의 번호가 1) → 3)으로 건너뛰어 있어 하나의 단계로 정리했습니다. AU 사이즈 표 수정 단계는 SG 구버전(250930) PRODUCT SIZE 장표와 문구가 같습니다.
- 스토어별로 아코디언 템플릿이 모두 다릅니다(US `pagefly > product`, JP `PDP Template [v26/03/30]`, SG `New Accordion [ Ver.Latest ]`, AU 저장 섹션 `accordion`). 템플릿 이름·버전 표기를 통일하면 관리가 쉬워집니다.

## 번들 배너 · 혜택 문구  
`pdp/bundle-banner.mdx`

- SG 원본에 "15) 상세페이지 혜택 문구"와 "15) 단품 상세페이지 혜택 문구"가 같은 번호로 두 번 있습니다. 두 방식 모두 이 문서에 정리했습니다. SG 예시 코드의 금액이 AU 통화(`A$58.50`)로 되어 있어 AU 장표에서 복사된 것으로 보입니다. 혜택 문구 장표의 "4번에 붙여넣어"는 3단계의 오기입니다.
- SG·AU 모두 "번들 배너 삽입할 단품 상품" 장표의 4번 설명(빨간색 네모: 부제목 / 밑줄: 상황별 유형별 문구)과 `recommendation-message__box` 코드는 [상황별 · 유형별 문구](../situation-message/) 장표에서 복사된 내용으로 보여 이 문서에서는 뺐습니다. 실제 번들 배너 코드는 다음 장의 `bundle-banner__container`입니다.

## 번들 할인 안내 · 별점 리뷰  
`pdp/bundle-notice.mdx`

- US 원본 번들 할인 안내 장표 안에 "현재 기능 OFF - 사용할 때 프로덕트팀에 문의"와 "문구 노출 필요한 상품 프로덕트팀에 문의 + 2026.10.15 기준 적용 상품 목록"이 함께 있어 상태가 모호합니다(OFF인데 적용 상품 목록이 있음). 확인이 필요합니다.

## 장바구니 팝업 번들 문구  
`pdp/cart-popup-message.mdx`

- US 목차의 "15) 장바구니 팝업 내 번들 세트 노출"은 제목 장표만 있고 내용 장표가 없습니다. 바로 다음 "16) 장바구니 팝업 내 문구" 장표의 `bundle-eligible` 설명이 두 항목을 함께 다루는 것으로 보고 하나로 합쳤습니다.

## 추천 상품 지정 (custom_recommend)  
`pdp/cart-recommend.mdx`

- SG 원본 장표 경로가 "customize &gt; 상세페이지 배너"로 되어 있는데, 앞의 배너 장표에서 복사된 것으로 보입니다. 실제 작업 위치는 상품 태그와 Search & Discovery 앱입니다. 원본 "earch & Discovery"도 오타입니다.
- US 원본은 "13. 추천 상품 지정"으로만 되어 있고 어느 영역(장바구니 팝업인지 상세 하단 추천인지)인지 명시되어 있지 않지만, JP·SG의 장바구니 팝업 추천과 같은 `custom_recommend` + Search & Discovery 방식이라 한 문서로 묶었습니다. JP의 상세 하단 추천상품(complementary)은 별도 문서입니다.
- 2026-10-29 JP 스토어 확인: `custom_recommend` 태그가 붙은 상품 0개. 지금은 쓰지 않고 필요할 때 다시 사용하는 기능입니다.

## 컬러칩 분리  
`pdp/color-chip.mdx`

- 같은 기능이 variant 메타필드 방식(US `Core Check`, JP `New Color Chip`)과 상품 디스크립션 HTML 방식(SG, AU `color-title-custom`)으로 나뉘어 있습니다. US와 JP는 메타필드 이름만 다르고 절차가 같습니다.
- SG와 AU는 문구·코드가 같습니다. 원본 두 스토어 모두 이 장표의 슬라이드 라벨이 "메인페이지"로 잘못 붙어 있습니다.

## 단품 · 번들 쿠폰 노출  
`pdp/coupon-box.mdx`

- 원본 목차는 "15% 쿠폰"이라고 되어 있지만 코드 내용은 S$15 off 정액 쿠폰입니다.

## 상세페이지 디스크립션  
`pdp/description.mdx`

- 같은 "강조 디스크립션" 영역이 US는 PageFly 텍스트, JP는 Shopify 설명 HTML(`prd__desc-wrap`)로 관리됩니다.

## 상페 핏 문구 (Size Fit)  
`pdp/fit-info.mdx`

- 원본 코드에서 `fit-info__title`의 `p` 태그가 닫히지 않았습니다(`</p>` 누락). 원본 그대로 옮겼으니 프로덕트팀 확인 후 수정을 권장합니다.

## 기프트카드 동시 구매 제한  
`pdp/gift-card.mdx`

- SG 원본 장표 경로가 "customize &gt; 상세페이지 배너"로 되어 있으나 배너 장표에서 복사된 것으로 보여 상품 태그 경로로 고쳤습니다.

## How They Are Different  
`pdp/how-different.mdx`

- SG(v2026.01)는 Tab content 단위·상품 선택 아이콘 방식, AU는 prdBox 블록 복제·`prd_outline` 클래스 방식으로 같은 기능의 구조가 다릅니다. SG 슬라이드 경로가 "new-accordion"과 "New Accordion [ Ver.Latest ]"로 섞여 있습니다. US의 Compare 섹션과 목적이 비슷합니다.

## 멤버 프라이스  
`pdp/member-price.mdx`

- SG 원본 장표에 `SINGE4`로 오타가 있어 예시 설명(SINGLE4)에 맞춰 `SINGLE4`로 고쳤습니다. MEMBER_DC 장표의 예시도 본문은 `MEMBER_DC_5`, 설명은 `MEMBER_DC_10`으로 서로 다릅니다.

## 썸네일 · 컬러칩별 이미지  
`pdp/product-images.mdx`

- US는 Alt text `#color_` 규칙으로 컬러별 이미지를 묶고, JP는 variant 이미지와 미디어 순서로만 관리합니다. 두 스토어 모두 variant 이미지를 미디어에서 골라야 하는 점은 같습니다.

## 설명 · 세트 · 할인 문구 (메타필드)  
`pdp/product-texts.mdx`

- JP 원본에서는 이 세 항목이 "2. 컬렉션 페이지" 목차 아래(4. 설명 문구, 5. 세트 상품 문구, 6. 할인 문구)에 있지만, 장표 라벨과 경로가 "제품 상세페이지"이고 상품 메타필드로 세팅하므로 상세페이지 영역으로 옮겼습니다. 문구가 실제로 노출되는 화면(컬렉션 카드인지 상세페이지인지)은 원본에 명시되어 있지 않아 확인이 필요합니다. US도 컬렉션 영역 "6. 컬렉션 서브 문구"에서 같은 `subtext` 메타필드를 씁니다.

## 상품 정보 롤링 배너  
`pdp/rolling-banner.mdx`

- SG 원본 롤링 배너 장표는 제목·본문·링크 텍스트 입력만 안내하는데, 바로 뒤에 이미지 권장 사이즈 장표가 붙어 있습니다. 이미지 사이즈 장표가 롤링 배너용인지 상단 배너용인지 원본에 명시되어 있지 않아 확인이 필요합니다.

## 상품 SEO 세팅 (SEOAnt)  
`pdp/seo.mdx`

- US 원본 SEO 장표의 "위치"가 "Shopify &gt; Product &gt; 스페셜 컬러 세팅할 상품 클릭"으로 되어 있는데, 스페셜 컬러 장표에서 복사된 것으로 보여 빼고 실제 경로(SEOAnt 앱)만 남겼습니다.

## Shop The Look  
`pdp/shop-the-look.mdx`

- SG 원본에서 "9) Shop The Look" 장표는 `custom product`로 상품을 직접 지정하는 방법을 안내하지만, "5) 리뉴얼 상세페이지(2026.01)" 장표는 Shop The Look에서 특정 상품을 지정할 수 없다고 안내해 서로 맞지 않습니다. 구 템플릿(new-accordion 복제)과 최신 템플릿의 차이로 보이며 확인이 필요합니다. 첫 번째 "태그(ice/best/new color)" 장표가 Shop The Look과 어떤 관계인지도 원본에 설명이 없습니다.
- US의 "good & more matches"도 PageFly `Product details`에서 `Select product`로 상품을 지정하는 같은 구조입니다.

## 상황별 · 유형별 문구  
`pdp/situation-message.mdx`

- 원본 템플릿의 `class=”discount-text”`가 곧은 따옴표가 아닌 둥근 따옴표(”)로 되어 있어, 그대로 붙여넣으면 클래스가 적용되지 않을 수 있습니다. 원본 그대로 옮겨 두었으니 확인 후 `class="discount-text"`로 고치는 것을 권장합니다.

## 사이즈 가이드  
`pdp/size-guide.mdx`

- US는 상품 태그(`guide-*`)로 사이즈 가이드 종류를 고르고, JP는 상세 템플릿 안에서 블록을 숨기는 방식입니다. SG·AU의 사이즈 표는 아코디언 PRODUCT SIZE 영역에서 관리합니다([상세페이지 아코디언](../accordion/)).

## 품절 컬러칩 숨기기  
`pdp/soldout-color-hide.mdx`

- JP 원본 경로가 "추천 상품 지정이 필요한 상품 접속"으로 되어 있는데, 앞 장표(장바구니 팝업 추천)에서 복사된 것으로 보여 "해당 상품"으로 고쳤습니다. 목차 번호도 "6)"이 두 번 쓰였습니다.

## 상세페이지 상단 배너  
`pdp/top-banner.mdx`

- AU 원본 장표 라벨이 "메인페이지"로 잘못 붙어 있습니다.
- 링크가 없을 때 SG는 "빈칸", AU는 "`#` 필수"로 안내가 다릅니다. 테마 구현이 다른지 확인이 필요합니다.

## 제품할인 중복 적용 (bundle-combine)  
`promo/discount-combine.mdx`

- 원본 설명에는 "세트상품에도 주문할인이 중복으로 적용됨"이라고 되어 있지만, 제목과 절차(제품할인 설정페이지, `productDiscounts`, `productDiscountsWithTagsOnSameCartLine`)는 모두 제품할인 기준입니다. 본문은 제품할인으로 적었습니다. 확인이 필요합니다.

## GWP UI 기능 활성화 (체크아웃 블록)  
`promo/gwp-checkout-ui.mdx`

- 원본 표기는 "checkut behavior"(오타)입니다. 화면 이름은 checkout behavior로 보고 고쳤습니다.

## GWP 조건 설정 (GWP · GWP Condition)  
`promo/gwp-conditions.mdx`

- US 원본 슬라이드에 GWP entry 이름이 `JP GWP CHECKOUT`으로 적혀 있습니다. JP 가이드에서 복사된 것으로 보이며, US 스토어의 실제 entry 이름 확인이 필요합니다. 우선순위 예시도 JP와 같은 엔화 금액입니다(GWP 주의사항 문서).
- SG 원본의 amount + product, amount + collection 슬라이드에는 [GWP] 설명이 "상품과 관련된 조건 뿐이므로 product만 지정"으로 적혀 있습니다(product 슬라이드에서 복사된 것으로 보임). 표와 다른 슬라이드에 맞춰 각각 `amount + product`, `amount + collection`으로 고쳤습니다.
- 원본은 "나머지 3개 조건도 GWP Condition 새로 생성"이라고만 되어 있습니다. 통화가 GWP Condition의 필드이므로 금액·통화 조합(SGD 150, MYR 465, MYR 620)별로 조건을 따로 만든다고 보고 괄호를 보충했습니다.

## GWP 사은품 태그 세팅  
`promo/gwp-gift-product.mdx`

- 태그 표기가 스토어마다 다릅니다. US는 `Hide`, `gwp`, JP는 `gwp`, `hide`, SG는 `GWP`만 적혀 있고 `hide`가 없습니다. SG에서 `hide` 태그를 쓰지 않는 것인지 원본 누락인지 확인이 필요합니다. SG의 이전 방식(11. 특정 프로모션 세팅)은 `gwp-gift` 태그를 씁니다(gwp-option-sg 문서).

## GWP 옵션 세팅 (gwp-gift 태그 · 전용 컬렉션)  
`promo/gwp-option-sg.mdx`

- SG 원본에는 GWP 세팅이 두 곳에 있습니다. "11. 특정 프로모션 세팅"(이 문서: `gwp-gift` 태그 + 전용 컬렉션 + 조건 전달 + Flow로 사은품 제외)과 "13. GWP 세팅"(메타오브젝트 방식: `GWP` 태그, GWP/GWP Condition, Checkout rules)입니다. 11이 13으로 대체된 이전 방식으로 보이지만 원본에 그렇다는 표시가 없어, `OldVersion`으로 접지 않고 별도 문서로 두었습니다. 지금도 쓰는 방식인지 확인이 필요합니다.

## GWP 세팅 개요 · 세팅 전 확인 사항  
`promo/gwp-overview.mdx`

- US(8. 체크아웃 페이지), JP(5. 체크아웃 페이지), SG(13. GWP 세팅)의 GWP는 같은 메타오브젝트 기반 시스템입니다. 스토어별 차이는 각 문서의 `<Store>` 블록에 나눠 두었습니다. SG의 "11. 특정 프로모션 세팅 - GWP 옵션 세팅"(`gwp-gift` 태그 + 전용 컬렉션)은 별도 문서(gwp-option-sg)로 옮겼습니다.
- US 원본 슬라이드에는 일부 영역에 "해당 영역은 사용안함" 표시가 있습니다. US는 현재 amount 조건만 쓰고 "추후 조건 더 늘어날 예정"이라고 되어 있습니다(GWP 조건 설정 문서 참고).

## GWP 주의사항  
`promo/gwp-rules.mdx`

- 주의사항 번호가 스토어마다 다릅니다. 아래 제목에 각 스토어 원본 번호를 적었습니다. US: 1 우선순위, 2 가격 0 + 재고, 3 할인쿠폰 적용 후 가격 기준. JP: 1 우선순위, 2 재고 + 0엔, 3 컬렉션 50개, 4 세트 1개 인식, 5 단품/세트 별도, 6 컬렉션 한정 금액 배너. SG: 1 Condition Type 교체, 2 우선순위, 3 컬렉션 50개, 4 재고, 5 Collection only 제한사항.
- US 원본의 우선순위 예시는 JP와 같은 엔화 금액(1만엔, 2만엔)입니다. US는 현재 amount 조건만 쓰므로 실제로는 1(금액)과 3(등록 순서)만 해당됩니다.
- SG 원본의 Collection Only 설명 슬라이드와 주의사항 5 슬라이드에 "수정 예정" 표시가 있습니다. 내용이 바뀔 수 있습니다.

## GWP 누락 방지 (결제 차단) ON/OFF  
`promo/gwp-validation.mdx`

- US 원본에는 Condition Type별 rule 매핑(validation amount/product/collection)이 없습니다. US는 amount 조건만 쓰므로 rule이 하나뿐인지 확인이 필요합니다.

## GWP 이벤트 종료 후 필수 작업  
`promo/gwp-wrap-up.mdx`

- US 원본에는 이벤트 종료 후 작업 섹션이 없습니다. US의 결제 차단 슬라이드에 "타이머로 자동 ON/OFF 했더라도 한번 더 수동 DeActivate" 안내만 있습니다. 같은 시스템이므로 US에도 이 체크리스트를 적용할지 확인이 필요합니다. JP 원본은 1·2단계와 3·4단계가 각각 한 슬라이드에 묶여 있어, 스크린샷은 1단계와 3단계에만 붙였습니다.

## 내용 수정  
`store-only/advocate-content.mdx`

- - 원본 표기 "instragram"은 코드의 키 이름에 맞춰 `instagram`으로 고쳤습니다. - 줄바꿈 입력값이 원본 텍스트에서 `n`으로만 보입니다. 슬라이드 추출 과정에서 백슬래시가 빠진 `\n`일 가능성이 있어 원본 슬라이드 확인이 필요합니다. - 이 슬라이드의 예시 코드는 `galleryImages` 마지막 줄 끝에 쉼표가 있어, "마지막 줄만 쉼표 없음" 규칙([이미지·영상 수정](../advocate-media/))과 맞지 않습니다. 코드는 원본 그대로 두었습니다.

## 디테일 페이지 이미지·영상 수정  
`store-only/advocate-media.mdx`

- 원본은 "파란 색 글씨에 해당되는 내용만 수정"이라고 안내합니다. 코드 블록에는 색이 없어 "링크(값) 부분만"으로 옮겼습니다. 코드는 첫 번째 모델 블록까지만 원본에 실려 있습니다.
- 원본 경로 표기 "Medeia files"는 "Media files"로 고쳤습니다. 삭제·순서이동 슬라이드의 경로가 "pageFly &gt; Extra functions &gt; Medeia files"로 되어 있었지만 작업 대상이 collective 페이지 코드이므로 이전 슬라이드에서 복사된 경로로 보고 collective 페이지로 고쳤습니다.

## 블로그 컨텐츠 카드 세팅  
`store-only/blog-content.mdx`

- 원본은 "83번 슬라이드", "79번 슬라이드"처럼 슬라이드 번호로 다른 단계를 가리켰습니다. 현재 덱에서는 번호가 맞지 않아(라이브 반영은 185, 템플릿 이름 변경은 181번 슬라이드) 해당 문서 링크로 바꿨습니다.

## 블로그 이미지·글자수 가이드  
`store-only/blog-guide.mdx`

- - 상단 카드 본문 1)~3)을 서브타이틀·대타이틀·본문으로 짝지은 것은 슬라이드 이미지 라벨 순서(서브타이틀, 대타이틀, 본문)를 따른 추정입니다. 원본 슬라이드로 확인이 필요합니다. - 블로그 템플릿 글자수 슬라이드의 제목이 "권장 글자수 가이드 - 블로그 컨텐츠"로 되어 있으나, 본문 라벨은 "블로그 템플릿"이므로 템플릿으로 옮겼습니다. - 블로그 템플릿 이미지 사이즈는 슬라이드 본문에는 "상/하단 배너(이미지)", 이미지 라벨에는 "상단 배너 / 중간 배너"로 다르게 적혀 있습니다. 세 위치 모두 1080px로 같습니다.

## CTA 모달 설정  
`store-only/cta-modal.mdx`

- - 원본은 "노란색 형광펜 부분"을 수정하라고 안내합니다. 형광펜 표시가 없어 해당 속성 이름으로 옮겼습니다. - 원본 번호 오류를 고쳤습니다: 모달 세팅의 "5."가 두 번(이미지 링크, Done 버튼), 섹션 추가의 "2."가 두 번 나옵니다. - 예시 코드의 `href` 값 끝에 줄바꿈이 들어가 있습니다. 원본 그대로 두었지만 실제 코드에서는 줄바꿈 없이 넣는 편이 안전합니다.

## 약도 팝업 이미지 세팅  
`store-only/store-map-popup.mdx`

- 원본 경로는 Takashimaya Shopping Center 매장 페이지 하나만 예로 듭니다. 다른 매장 상세 페이지도 같은 구조인지는 원본에 없습니다.
