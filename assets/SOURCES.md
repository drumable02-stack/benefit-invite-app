# 돈버는 초대모아 — 15종 공식 로고·앱스토어 스크린샷 수집 출처

작성일: 2026-12-15 (KST) · 수집 경로: Apple iTunes Search/Lookup API (`country=kr`, `entity=software`)

산출물

| 구분 | 경로 | 수량 | 규격 |
|------|------|------|------|
| 로고 | `work/benefit-invite-assets/logos/{id}.png` | 15 | 256×256 PNG RGBA(모서리 56px 라운드 마스크, 투명) |
| 예시 스크린샷 | `work/benefit-invite-assets/examples/{id}_1.png`, `{id}_2.png` | 30 | 640×880 PNG(세로형 원본 contain, 배경 #F6F7F8, 모서리 24px 라운드 + 그림자) |
| 미리보기 | `preview-logos.png` / `preview-examples.png` | 2 | 15종 로고 그리드 / 30장 스크린샷 그리드 |
| 원본·검수 | `src/icons/{id}_1024.png`(1024 원본), `src/screens/{id}_sN.png`(원본 해상도), `provenance.json`, `qa/` | — | 재생성·검수용 보관 |

## 1. 수집 결과 (15/15종, 스크린샷 30/30장)

| # | id | 서비스 | 스토어 표기 앱 이름 | App Store ID | 번들 ID | 개발사 | 버전 | 화면 배치 |
|---|----|--------|--------------------|--------------|---------|--------|------|-----------|
| 1 | `ktmmobile` | kt M모바일 | kt M모바일 | 1094611503 | `kt.co.ktmmobile` | kt M mobile Corporation | 2.0.14 | portrait/portrait |
| 2 | `umobile` | U+유모바일 | U+유모바일 | 1094148310 | `kr.co.medialog.umobi.customer` | medialog corp. | 5.2.5 | portrait/portrait |
| 3 | `sktair` | 에어(air) — SK텔레콤 알뜰폰 브랜드 | 에어(air) | 6478105167 | `com.sktelecom.nn` | SK Telecom | 1.2.3 | portrait/portrait |
| 4 | `moyo` | 모요(모두의 요금제) | 모두의 요금제 (모요) - 알뜰폰 요금제 비교 플랫폼 | 1584644505 | `company.moyo.app` | MOYO Incorporated | 2.4.4 | portrait/portrait |
| 5 | `kurly` | 컬리(마켓컬리) | 컬리 - 마켓컬리, 뷰티컬리 | 1080244833 | `com.kurly.MarketKurly1` | Kurly Corp. | v3.88.1 | portrait/portrait |
| 6 | `ohouse` | 오늘의집 | 오늘의집 - 라이프스타일 슈퍼앱 | 1008236892 | `net.bucketplacet.ohouse` | Bucketplace Inc. | 26.46.0 | portrait/portrait |
| 7 | `coupangeats` | 쿠팡이츠 | 쿠팡이츠 - 와우회원 배달비 0원 | 1445504255 | `com.coupang.coupang-eats` | Coupang Corp. | 1.26.0 | portrait/portrait |
| 8 | `cjthemarket` | CJ더마켓 | CJ더마켓 | 386265322 | `net.cjonmart.cjonmart` | CJ CHEILJEDANG | 4.8.6 | portrait/portrait |
| 9 | `shopback` | 샵백(ShopBack) | 샵백 ShopBack - 쇼핑하고 돌려받는 현금 캐시백 | 1086505626 | `com.shopback.ShopBack` | eCommerce Enablers Pte Ltd | 6.41.0 | portrait/portrait |
| 10 | `kbank` | 케이뱅크 | 케이뱅크 | 1178872627 | `com.kbankwith.smartbank` | kbank | 2.1.3 | portrait/portrait |
| 11 | `monimo` | 모니모 | 모니모(삼성금융통합앱) 생명 화재 카드 증권 | 379577046 | `com.samsungCard.samsungCard` | Samsungcard Co., Ltd. | 11.5.3 | portrait/portrait |
| 12 | `hanamoney` | 하나머니(트래블로그) | 하나머니(트래블로그) | 1038288833 | `com.hana.hanamembers` | Hana Card Co., Ltd. | 4.0.45 | portrait/portrait |
| 13 | `cashwalk` | 캐시워크 | 캐시워크 - 돈 버는 만보기 | 1220307907 | `com.cashwalk.cashwalk` | CashWalk, Inc. | 26.12.2 | portrait/portrait |
| 14 | `lime` | 라임(L.POINT 설문 앱) | 라임 | 1076506268 | `com.lpoint.lime` | Lotte Members Co., Ltd. | 2.2.8 | portrait/portrait |
| 15 | `tiktoklite` | 틱톡 라이트 | TikTok Lite | 6447160980 | `com.ss.iphone.ugc.tiktok.lite` | TIKTOK PTE. LTD. | 48.2.0 | portrait/portrait |

모든 항목이 한국 App Store에 **공식 앱으로 존재**해 대체 없이 15종 전부 원래 지정 서비스로 채웠습니다.
`sktair`는 SK텔레콤의 알뜰폰 브랜드 **에어(air)** 앱(id6478105167, `com.sktelecom.nn`)으로 확인되어 그대로 사용했습니다(대체 서비스 불필요).

## 2. 항목별 원본 URL·선택 화면

로고 원본은 API가 준 `artworkUrl512`(…/512x512bb.jpg)에서 크기를 `/1024x1024bb.png`로 바꾼 같은 자산의 최대 해상도 PNG이고,
스크린샷 원본은 `screenshotUrls`의 크기 부분을 `/4000x4000bb.{ext}`로 바꿔 받은 **원본 해상도**(mzstatic은 요청 크기가 원본보다 크면 원본을 그대로 반환)입니다.

### 1) ktmmobile — kt M모바일
- 스토어: https://apps.apple.com/kr/app/kt-m%EB%AA%A8%EB%B0%94%EC%9D%BC/id1094611503
- 로고 원본: https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/51/ef/a5/51efa583-43ce-d5e1-ffa9-4b03069577d4/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/1024x1024bb.png (1024×1024 → 256×256)
- 스크린샷 1: `examples/ktmmobile_1.png` ← `screenshotUrls[0]` 1242×2208 (portrait)
- 스크린샷 2: `examples/ktmmobile_2.png` ← `screenshotUrls[3]` 1242×2208 (portrait)

### 2) umobile — U+유모바일
- 스토어: https://apps.apple.com/kr/app/u-%EC%9C%A0%EB%AA%A8%EB%B0%94%EC%9D%BC/id1094148310
- 로고 원본: https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/12/af/ee/12afee62-e1f9-e049-28a3-b4497e90a4df/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.png (1024×1024 → 256×256)
- 스크린샷 1: `examples/umobile_1.png` ← `screenshotUrls[0]` 1242×2208 (portrait)
- 스크린샷 2: `examples/umobile_2.png` ← `screenshotUrls[2]` 1242×2208 (portrait)

### 3) sktair — 에어(air) — SK텔레콤 알뜰폰 브랜드
- 스토어: https://apps.apple.com/kr/app/%EC%97%90%EC%96%B4-air/id6478105167
- 로고 원본: https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/28/e7/4e/28e74eca-281f-8a68-08df-4204951161a0/AppIcon-0-0-1x_U007epad-0-1-85-220.png/1024x1024bb.png (1024×1024 → 256×256)
- 스크린샷 1: `examples/sktair_1.png` ← `screenshotUrls[0]` 1320×2868 (portrait)
- 스크린샷 2: `examples/sktair_2.png` ← `screenshotUrls[5]` 1320×2868 (portrait)

### 4) moyo — 모요(모두의 요금제)
- 스토어: https://apps.apple.com/kr/app/%EB%AA%A8%EB%91%90%EC%9D%98-%EC%9A%94%EA%B8%88%EC%A0%9C-%EB%AA%A8%EC%9A%94-%EC%95%8C%EB%9C%B0%ED%8F%B0-%EC%9A%94%EA%B8%88%EC%A0%9C-%EB%B9%84%EA%B5%90-%ED%94%8C%EB%9E%AB%ED%8F%BC/id1584644505
- 로고 원본: https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a0/36/b1/a036b1a1-af1a-8981-fa01-2fcb81d24d93/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/1024x1024bb.png (1024×1024 → 256×256)
- 스크린샷 1: `examples/moyo_1.png` ← `screenshotUrls[0]` 1242×2208 (portrait)
- 스크린샷 2: `examples/moyo_2.png` ← `screenshotUrls[2]` 1242×2208 (portrait)

### 5) kurly — 컬리(마켓컬리)
- 스토어: https://apps.apple.com/kr/app/%EC%BB%AC%EB%A6%AC-%EB%A7%88%EC%BC%93%EC%BB%AC%EB%A6%AC-%EB%B7%B0%ED%8B%B0%EC%BB%AC%EB%A6%AC/id1080244833
- 로고 원본: https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b8/e4/76/b8e47628-73a4-530d-fdd6-f38d11ad2330/AppIcon-0-0-1x_U007epad-0-1-0-0-85-220.png/1024x1024bb.png (1024×1024 → 256×256)
- 스크린샷 1: `examples/kurly_1.png` ← `screenshotUrls[0]` 1242×2208 (portrait)
- 스크린샷 2: `examples/kurly_2.png` ← `screenshotUrls[4]` 1242×2208 (portrait)

### 6) ohouse — 오늘의집
- 스토어: https://apps.apple.com/kr/app/%EC%98%A4%EB%8A%98%EC%9D%98%EC%A7%91-%EB%9D%BC%EC%9D%B4%ED%94%84%EC%8A%A4%ED%83%80%EC%9D%BC-%EC%8A%88%ED%8D%BC%EC%95%B1/id1008236892
- 로고 원본: https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/13/1e/3f/131e3fbd-e5a9-32f6-b8da-8a207ad121ba/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/1024x1024bb.png (1024×1024 → 256×256)
- 스크린샷 1: `examples/ohouse_1.png` ← `screenshotUrls[2]` 1320×2868 (portrait)
- 스크린샷 2: `examples/ohouse_2.png` ← `screenshotUrls[5]` 1320×2868 (portrait)

### 7) coupangeats — 쿠팡이츠
- 스토어: https://apps.apple.com/kr/app/%EC%BF%A0%ED%8C%A1%EC%9D%B4%EC%B8%A0-%EC%99%80%EC%9A%B0%ED%9A%8C%EC%9B%90-%EB%B0%B0%EB%8B%AC%EB%B9%84-0%EC%9B%90/id1445504255
- 로고 원본: https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fd/45/ad/fd45ad47-be93-2f05-5ad6-a22312b0dcad/AppIcon-0-0-1x_U007ephone-0-11-0-85-220.png/1024x1024bb.png (1024×1024 → 256×256)
- 스크린샷 1: `examples/coupangeats_1.png` ← `screenshotUrls[2]` 1242×2208 (portrait)
- 스크린샷 2: `examples/coupangeats_2.png` ← `screenshotUrls[5]` 1242×2208 (portrait)

### 8) cjthemarket — CJ더마켓
- 스토어: https://apps.apple.com/kr/app/cj%EB%8D%94%EB%A7%88%EC%BC%93/id386265322
- 로고 원본: https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b5/0d/93/b50d9374-db9c-4316-a6c8-b6216649c6be/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/1024x1024bb.png (1024×1024 → 256×256)
- 스크린샷 1: `examples/cjthemarket_1.png` ← `screenshotUrls[0]` 1242×2208 (portrait)
- 스크린샷 2: `examples/cjthemarket_2.png` ← `screenshotUrls[2]` 1242×2208 (portrait)

### 9) shopback — 샵백(ShopBack)
- 스토어: https://apps.apple.com/kr/app/%EC%83%B5%EB%B0%B1-shopback-%EC%87%BC%ED%95%91%ED%95%98%EA%B3%A0-%EB%8F%8C%EB%A0%A4%EB%B0%9B%EB%8A%94-%ED%98%84%EA%B8%88-%EC%BA%90%EC%8B%9C%EB%B0%B1/id1086505626
- 로고 원본: https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d7/48/5b/d7485b63-2593-5d68-53e8-5a55616fb727/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/1024x1024bb.png (1024×1024 → 256×256)
- 스크린샷 1: `examples/shopback_1.png` ← `screenshotUrls[0]` 1290×2796 (portrait)
- 스크린샷 2: `examples/shopback_2.png` ← `screenshotUrls[1]` 1290×2796 (portrait)

### 10) kbank — 케이뱅크
- 스토어: https://apps.apple.com/kr/app/%EC%BC%80%EC%9D%B4%EB%B1%85%ED%81%AC/id1178872627
- 로고 원본: https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/54/60/58/546058b0-7611-05ca-791b-04bfff2b6597/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/1024x1024bb.png (1024×1024 → 256×256)
- 스크린샷 1: `examples/kbank_1.png` ← `screenshotUrls[0]` 1242×2208 (portrait)
- 스크린샷 2: `examples/kbank_2.png` ← `screenshotUrls[2]` 1242×2208 (portrait)

### 11) monimo — 모니모
- 스토어: https://apps.apple.com/kr/app/%EB%AA%A8%EB%8B%88%EB%AA%A8-%EC%82%BC%EC%84%B1%EA%B8%88%EC%9C%B5%ED%86%B5%ED%95%A9%EC%95%B1-%EC%83%9D%EB%AA%85-%ED%99%94%EC%9E%AC-%EC%B9%B4%EB%93%9C-%EC%A6%9D%EA%B6%8C/id379577046
- 로고 원본: https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/5f/69/11/5f691199-5f9e-b001-7089-41ab4bcd3c7d/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.png (1024×1024 → 256×256)
- 스크린샷 1: `examples/monimo_1.png` ← `screenshotUrls[0]` 1242×2208 (portrait)
- 스크린샷 2: `examples/monimo_2.png` ← `screenshotUrls[2]` 1242×2208 (portrait)

### 12) hanamoney — 하나머니(트래블로그)
- 스토어: https://apps.apple.com/kr/app/%ED%95%98%EB%82%98%EB%A8%B8%EB%8B%88-%ED%8A%B8%EB%9E%98%EB%B8%94%EB%A1%9C%EA%B7%B8/id1038288833
- 로고 원본: https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d7/95/a0/d795a09b-c220-0afa-13a1-f973cb9c669c/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/1024x1024bb.png (1024×1024 → 256×256)
- 스크린샷 1: `examples/hanamoney_1.png` ← `screenshotUrls[0]` 1260×2736 (portrait)
- 스크린샷 2: `examples/hanamoney_2.png` ← `screenshotUrls[3]` 1260×2736 (portrait)

### 13) cashwalk — 캐시워크
- 스토어: https://apps.apple.com/kr/app/%EC%BA%90%EC%8B%9C%EC%9B%8C%ED%81%AC-%EB%8F%88-%EB%B2%84%EB%8A%94-%EB%A7%8C%EB%B3%B4%EA%B8%B0/id1220307907
- 로고 원본: https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/2d/d1/34/2dd1347c-2591-e00e-93a1-2ac458eb39d4/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/1024x1024bb.png (1024×1024 → 256×256)
- 스크린샷 1: `examples/cashwalk_1.png` ← `screenshotUrls[0]` 1242×2208 (portrait)
- 스크린샷 2: `examples/cashwalk_2.png` ← `screenshotUrls[4]` 1242×2208 (portrait)

### 14) lime — 라임(L.POINT 설문 앱)
- 스토어: https://apps.apple.com/kr/app/%EB%9D%BC%EC%9E%84/id1076506268
- 로고 원본: https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/9d/53/4a/9d534a6e-6294-c35f-6415-552529966d31/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/1024x1024bb.png (1024×1024 → 256×256)
- 스크린샷 1: `examples/lime_1.png` ← `screenshotUrls[0]` 1242×2208 (portrait)
- 스크린샷 2: `examples/lime_2.png` ← `screenshotUrls[2]` 1242×2208 (portrait)

### 15) tiktoklite — 틱톡 라이트
- 스토어: https://apps.apple.com/kr/app/tiktok-lite/id6447160980
- 로고 원본: https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c3/eb/85/c3eb85f2-48d4-e18c-e084-928e553536f5/AppIcon_TikTok-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024bb.png (1024×1024 → 256×256)
- 스크린샷 1: `examples/tiktoklite_1.png` ← `screenshotUrls[0]` 1242×2208 (portrait)
- 스크린샷 2: `examples/tiktoklite_2.png` ← `screenshotUrls[2]` 1242×2208 (portrait)

## 3. 규격·처리 규칙

- 로고: 원본 정사각 1024px PNG를 LANCZOS로 256×256 축소 후 iOS 아이콘과 같은 56px(256 기준, 지름 21.875%) 라운드 마스크를 알파에 적용. 크롭·색보정·재구성 없음.
- 스크린샷: 원본 비율 유지(contain). 세로형은 640×880 카드 안에 최대 584×800, 배경 #F6F7F8, 모서리 24px 라운드 + 옅은 그림자. 가로형이 나올 경우 640×420(최대 608×392, 모서리 20px) 규칙을 쓰도록 스크립트에 넣어 두었으나, 15종 모두 세로형 원본이어서 전부 640×880으로 산출됨.
- 스토어가 넣은 마케팅 문구·프레임은 원본 그대로 유지(생성·보정·문구 삽입 없음). 확대·찌그러짐 없음.
- 재현 스크립트: `lookup.py`(앱 조회) → `fetch.py`(아이콘·스크린샷 원본 다운로드) → `build.py`(로고·카드 생성) → `preview.py`(그리드) → `verify.py`(전수 검사).

## 4. 전수 검수 (2026-12-15)

- 15개 로고: 256×256·PNG·RGBA, 네 모서리 알파 0 / 중앙 255, 단색(빈 이미지) 아님 — 전부 통과.
- 30장 스크린샷: 640×880·PNG, 단색(빈 화면) 아님 — 전부 통과.
- `preview-logos.png`·`preview-examples.png`를 직접 열어 15종 로고가 각 서비스 공식 아이콘과 일치하는지, 30장이 해당 서비스의 실제 앱 화면인지(오매칭 없음), 잘림·깨짐·빈 화면이 없는지 눈으로 확인.
- 서비스별 화면 선택: 대표성이 있는 두 장(브랜드/홈 + 기능 화면)으로 골라 같은 앱의 비슷한 컷이 겹치지 않게 배치.

## 5. 참고

- GitHub 저장소는 사용자가 생성 중이라 푸시하지 않았습니다. 저장소가 준비되면 `logos/`와 `examples/`를 그대로 `assets/` 아래로 옮겨 쓰면 됩니다.
- 로고·스크린샷은 각 서비스의 공식 App Store 자산이며, 앱 안에서는 서비스 식별 목적으로만 사용합니다.
