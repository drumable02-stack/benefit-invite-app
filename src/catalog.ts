export const categories = [
  "전체",
  "📱 알뜰폰·통신",
  "🛒 쇼핑·배달",
  "💰 앱테크·생활",
];
export const services = [
  {
    ...{
      id: "ktmmobile",
      name: "kt M모바일",
      kind: "코드·링크",
      mine: "3만 포인트",
      friend: "3만 포인트·유심 지원 등",
      guide: "가입 신청 시 추천인을 입력하세요",
      group: 1,
    },
    logo: require("../assets/logos/ktmmobile.png"),
    shots: [
      require("../assets/examples/ktmmobile_1.png"),
      require("../assets/examples/ktmmobile_2.png"),
    ],
  },
  {
    ...{
      id: "umobile",
      name: "U+유모바일",
      kind: "코드·링크",
      mine: "포인트·사은품",
      friend: "포인트·사은품",
      guide: "가입 시 추천인을 입력하세요",
      group: 1,
    },
    logo: require("../assets/logos/umobile.png"),
    shots: [
      require("../assets/examples/umobile_1.png"),
      require("../assets/examples/umobile_2.png"),
    ],
  },
  {
    ...{
      id: "sktair",
      name: "에어(air) SKT",
      kind: "코드·링크",
      mine: "포인트",
      friend: "포인트",
      guide: "추천인 등록 후 개통을 완료하세요",
      group: 1,
    },
    logo: require("../assets/logos/sktair.png"),
    shots: [
      require("../assets/examples/sktair_1.png"),
      require("../assets/examples/sktair_2.png"),
    ],
  },
  {
    ...{
      id: "moyo",
      name: "모두의 요금제 (모요)",
      kind: "코드·링크",
      mine: "개통 혜택",
      friend: "개통 혜택",
      guide: "초대 경로로 요금제를 신청하고 개통하세요",
      group: 1,
    },
    logo: require("../assets/logos/moyo.png"),
    shots: [
      require("../assets/examples/moyo_1.png"),
      require("../assets/examples/moyo_2.png"),
    ],
  },
  {
    ...{
      id: "kurly",
      name: "컬리",
      kind: "ID·링크",
      mine: "적립금",
      friend: "적립금",
      guide: "가입 시 추천 ID를 입력하고 첫 구매를 완료하세요",
      group: 2,
    },
    logo: require("../assets/logos/kurly.png"),
    shots: [
      require("../assets/examples/kurly_1.png"),
      require("../assets/examples/kurly_2.png"),
    ],
  },
  {
    ...{
      id: "ohouse",
      name: "오늘의집",
      kind: "코드·링크",
      mine: "포인트",
      friend: "포인트",
      guide: "초대로 가입하고 첫 구매를 완료하세요",
      group: 2,
    },
    logo: require("../assets/logos/ohouse.png"),
    shots: [
      require("../assets/examples/ohouse_1.png"),
      require("../assets/examples/ohouse_2.png"),
    ],
  },
  {
    ...{
      id: "coupangeats",
      name: "쿠팡이츠",
      kind: "링크",
      mine: "할인 쿠폰",
      friend: "할인 쿠폰",
      guide: "초대 링크에서 첫 주문을 완료하세요",
      group: 2,
    },
    logo: require("../assets/logos/coupangeats.png"),
    shots: [
      require("../assets/examples/coupangeats_1.png"),
      require("../assets/examples/coupangeats_2.png"),
    ],
  },
  {
    ...{
      id: "cjthemarket",
      name: "CJ더마켓",
      kind: "코드·링크",
      mine: "적립금",
      friend: "적립금",
      guide: "초대로 가입하고 첫 구매를 완료하세요",
      group: 2,
    },
    logo: require("../assets/logos/cjthemarket.png"),
    shots: [
      require("../assets/examples/cjthemarket_1.png"),
      require("../assets/examples/cjthemarket_2.png"),
    ],
  },
  {
    ...{
      id: "shopback",
      name: "샵백",
      kind: "링크",
      mine: "캐시백",
      friend: "캐시백",
      guide: "링크로 가입 후 샵백을 경유한 첫 구매가 확정돼야 해요",
      group: 2,
    },
    logo: require("../assets/logos/shopback.png"),
    shots: [
      require("../assets/examples/shopback_1.png"),
      require("../assets/examples/shopback_2.png"),
    ],
  },
  {
    ...{
      id: "kbank",
      name: "케이뱅크",
      kind: "링크",
      mine: "현금 리워드",
      friend: "현금 리워드",
      guide: "링크에서 계좌 개설 또는 이벤트에 참여하세요",
      group: 3,
    },
    logo: require("../assets/logos/kbank.png"),
    shots: [
      require("../assets/examples/kbank_1.png"),
      require("../assets/examples/kbank_2.png"),
    ],
  },
  {
    ...{
      id: "monimo",
      name: "모니모",
      kind: "코드·링크",
      mine: "모니머니·젤리",
      friend: "모니머니·젤리",
      guide: "가입할 때 초대를 적용하세요",
      group: 3,
    },
    logo: require("../assets/logos/monimo.png"),
    shots: [
      require("../assets/examples/monimo_1.png"),
      require("../assets/examples/monimo_2.png"),
    ],
  },
  {
    ...{
      id: "hanamoney",
      name: "하나머니(트래블로그)",
      kind: "코드·링크",
      mine: "하나머니",
      friend: "하나머니",
      guide: "초대로 가입하고 미션을 완료하세요",
      group: 3,
    },
    logo: require("../assets/logos/hanamoney.png"),
    shots: [
      require("../assets/examples/hanamoney_1.png"),
      require("../assets/examples/hanamoney_2.png"),
    ],
  },
  {
    ...{
      id: "cashwalk",
      name: "캐시워크",
      kind: "코드",
      mine: "캐시",
      friend: "캐시",
      guide: "가입할 때 추천 코드를 입력하세요",
      group: 3,
    },
    logo: require("../assets/logos/cashwalk.png"),
    shots: [
      require("../assets/examples/cashwalk_1.png"),
      require("../assets/examples/cashwalk_2.png"),
    ],
  },
  {
    ...{
      id: "lime",
      name: "라임(L.POINT)",
      kind: "코드",
      mine: "L.POINT",
      friend: "L.POINT",
      guide: "가입할 때 추천 코드를 입력하세요",
      group: 3,
    },
    logo: require("../assets/logos/lime.png"),
    shots: [
      require("../assets/examples/lime_1.png"),
      require("../assets/examples/lime_2.png"),
    ],
  },
  {
    ...{
      id: "tiktoklite",
      name: "TikTok Lite",
      kind: "링크·코드",
      mine: "포인트",
      friend: "포인트",
      guide: "초대를 적용하고 출석과 미션을 완료하세요",
      group: 3,
    },
    logo: require("../assets/logos/tiktoklite.png"),
    shots: [
      require("../assets/examples/tiktoklite_1.png"),
      require("../assets/examples/tiktoklite_2.png"),
    ],
  },
];
