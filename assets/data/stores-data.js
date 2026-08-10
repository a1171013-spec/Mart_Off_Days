// 2026년 8월 공식 점포·휴무일 자료 스냅샷
// 출처: 이마트 점포찾기, 롯데마트 매장찾기
const storeData = [
  {
    "id": "emart-1118",
    "brand": "emart",
    "name": "이마트 가든5점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1012",
    "brand": "emart",
    "name": "이마트 구로점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1123",
    "brand": "emart",
    "name": "이마트 마포점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1041",
    "brand": "emart",
    "name": "이마트 명일점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1104",
    "brand": "emart",
    "name": "이마트 목동점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1117",
    "brand": "emart",
    "name": "이마트 묵동점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1093",
    "brand": "emart",
    "name": "이마트 미아점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1108",
    "brand": "emart",
    "name": "이마트 수색점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1029",
    "brand": "emart",
    "name": "이마트 수서점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1083",
    "brand": "emart",
    "name": "이마트 신도림점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1013",
    "brand": "emart",
    "name": "이마트 신월점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1139",
    "brand": "emart",
    "name": "이마트 신촌점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1062",
    "brand": "emart",
    "name": "이마트 양재점",
    "location": "서울",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1087",
    "brand": "emart",
    "name": "이마트 여의도점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1095",
    "brand": "emart",
    "name": "이마트 역삼점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1106",
    "brand": "emart",
    "name": "이마트 영등포점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1090",
    "brand": "emart",
    "name": "이마트 왕십리점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1060",
    "brand": "emart",
    "name": "이마트 용산점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1059",
    "brand": "emart",
    "name": "이마트 월계점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1033",
    "brand": "emart",
    "name": "이마트 은평점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1080",
    "brand": "emart",
    "name": "이마트 자양점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1001",
    "brand": "emart",
    "name": "이마트 창동점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1016",
    "brand": "emart",
    "name": "이마트 천호점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1089",
    "brand": "emart",
    "name": "이마트 청계천점",
    "location": "서울",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1142",
    "brand": "emart",
    "name": "이마트 푸드마켓 고덕점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1125",
    "brand": "emart",
    "name": "이마트 하월곡점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1077",
    "brand": "emart",
    "name": "이마트 검단점",
    "location": "인천",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1098",
    "brand": "emart",
    "name": "이마트 계양점",
    "location": "인천",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1023",
    "brand": "emart",
    "name": "이마트 동인천점",
    "location": "인천",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1042",
    "brand": "emart",
    "name": "이마트 연수점",
    "location": "인천",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1107",
    "brand": "emart",
    "name": "이마트 경기광주점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1135",
    "brand": "emart",
    "name": "이마트 과천점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1134",
    "brand": "emart",
    "name": "이마트 광교점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1112",
    "brand": "emart",
    "name": "이마트 광명소하점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1131",
    "brand": "emart",
    "name": "이마트 김포한강점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1069",
    "brand": "emart",
    "name": "이마트 남양주점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1086",
    "brand": "emart",
    "name": "이마트 다산점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1075",
    "brand": "emart",
    "name": "이마트 동백점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1129",
    "brand": "emart",
    "name": "이마트 별내점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1094",
    "brand": "emart",
    "name": "이마트 보라점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1998",
    "brand": "emart",
    "name": "이마트 부천점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1003",
    "brand": "emart",
    "name": "이마트 분당점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1015",
    "brand": "emart",
    "name": "이마트 산본점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1067",
    "brand": "emart",
    "name": "이마트 서수원점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1110",
    "brand": "emart",
    "name": "이마트 성남점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1030",
    "brand": "emart",
    "name": "이마트 수원점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1047",
    "brand": "emart",
    "name": "이마트 수지점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1044",
    "brand": "emart",
    "name": "이마트 안산고잔점",
    "location": "경기",
    "holidays": [
      10,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1092",
    "brand": "emart",
    "name": "이마트 안성점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1999",
    "brand": "emart",
    "name": "이마트 안양점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1055",
    "brand": "emart",
    "name": "이마트 양주점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1084",
    "brand": "emart",
    "name": "이마트 여주점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1070",
    "brand": "emart",
    "name": "이마트 오산점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1071",
    "brand": "emart",
    "name": "이마트 용인점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1137",
    "brand": "emart",
    "name": "이마트 의왕점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1128",
    "brand": "emart",
    "name": "이마트 의정부점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1020",
    "brand": "emart",
    "name": "이마트 이천점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1002",
    "brand": "emart",
    "name": "이마트 일산점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1097",
    "brand": "emart",
    "name": "이마트 중동점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1115",
    "brand": "emart",
    "name": "이마트 진접점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1119",
    "brand": "emart",
    "name": "이마트 파주운정점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1057",
    "brand": "emart",
    "name": "이마트 파주점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1099",
    "brand": "emart",
    "name": "이마트 평촌점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1032",
    "brand": "emart",
    "name": "이마트 평택점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1111",
    "brand": "emart",
    "name": "이마트 포천점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1130",
    "brand": "emart",
    "name": "이마트 풍산점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1088",
    "brand": "emart",
    "name": "이마트 하남점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1126",
    "brand": "emart",
    "name": "이마트 화성봉담점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1096",
    "brand": "emart",
    "name": "이마트 화정점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1105",
    "brand": "emart",
    "name": "이마트 흥덕점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1121",
    "brand": "emart",
    "name": "이마트 대전터미널점",
    "location": "대전",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1038",
    "brand": "emart",
    "name": "이마트 둔산점",
    "location": "대전",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1132",
    "brand": "emart",
    "name": "이마트 세종점",
    "location": "세종",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1091",
    "brand": "emart",
    "name": "이마트 보령점",
    "location": "충남",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1124",
    "brand": "emart",
    "name": "이마트 서산점",
    "location": "충남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1078",
    "brand": "emart",
    "name": "이마트 아산점",
    "location": "충남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1127",
    "brand": "emart",
    "name": "이마트 천안서북점",
    "location": "충남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1028",
    "brand": "emart",
    "name": "이마트 천안점",
    "location": "충남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1114",
    "brand": "emart",
    "name": "이마트 천안터미널점",
    "location": "충남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1109",
    "brand": "emart",
    "name": "이마트 제천점",
    "location": "충북",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1009",
    "brand": "emart",
    "name": "이마트 청주점",
    "location": "충북",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1031",
    "brand": "emart",
    "name": "이마트 충주점",
    "location": "충북",
    "holidays": [
      10,
      25
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1024",
    "brand": "emart",
    "name": "이마트 만촌점",
    "location": "대구",
    "holidays": [
      10,
      24
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1058",
    "brand": "emart",
    "name": "이마트 반야월점",
    "location": "대구",
    "holidays": [
      10,
      24
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1014",
    "brand": "emart",
    "name": "이마트 성서점",
    "location": "대구",
    "holidays": [
      10,
      24
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1027",
    "brand": "emart",
    "name": "이마트 월배점",
    "location": "대구",
    "holidays": [
      10,
      24
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1037",
    "brand": "emart",
    "name": "이마트 칠성점",
    "location": "대구",
    "holidays": [
      10,
      24
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1141",
    "brand": "emart",
    "name": "이마트 푸드마켓 수성점",
    "location": "대구",
    "holidays": [
      10,
      24
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1136",
    "brand": "emart",
    "name": "이마트 김해점",
    "location": "경남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1101",
    "brand": "emart",
    "name": "이마트 마산점",
    "location": "경남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1116",
    "brand": "emart",
    "name": "이마트 사천점",
    "location": "경남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1056",
    "brand": "emart",
    "name": "이마트 양산점",
    "location": "경남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1021",
    "brand": "emart",
    "name": "이마트 진주점",
    "location": "경남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1040",
    "brand": "emart",
    "name": "이마트 창원점",
    "location": "경남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1064",
    "brand": "emart",
    "name": "이마트 통영점",
    "location": "경남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1039",
    "brand": "emart",
    "name": "이마트 구미점",
    "location": "경북",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1007",
    "brand": "emart",
    "name": "이마트 김천점",
    "location": "경북",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1122",
    "brand": "emart",
    "name": "이마트 동구미점",
    "location": "경북",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1081",
    "brand": "emart",
    "name": "이마트 상주점",
    "location": "경북",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1061",
    "brand": "emart",
    "name": "이마트 안동점",
    "location": "경북",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1053",
    "brand": "emart",
    "name": "이마트 영천점",
    "location": "경북",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1102",
    "brand": "emart",
    "name": "이마트 포항이동점",
    "location": "경북",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1035",
    "brand": "emart",
    "name": "이마트 포항점",
    "location": "경북",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1051",
    "brand": "emart",
    "name": "이마트 울산점",
    "location": "울산",
    "holidays": [
      12,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1046",
    "brand": "emart",
    "name": "이마트 금정점",
    "location": "부산",
    "holidays": [
      10,
      24
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1045",
    "brand": "emart",
    "name": "이마트 문현점",
    "location": "부산",
    "holidays": [
      10,
      24
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1050",
    "brand": "emart",
    "name": "이마트 사상점",
    "location": "부산",
    "holidays": [
      10,
      24
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1036",
    "brand": "emart",
    "name": "이마트 연제점",
    "location": "부산",
    "holidays": [
      10,
      24
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1018",
    "brand": "emart",
    "name": "이마트 해운대점",
    "location": "부산",
    "holidays": [
      10,
      24
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1054",
    "brand": "emart",
    "name": "이마트 광산점",
    "location": "광주",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1138",
    "brand": "emart",
    "name": "이마트 광주점",
    "location": "광주",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1082",
    "brand": "emart",
    "name": "이마트 봉선점",
    "location": "광주",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1022",
    "brand": "emart",
    "name": "이마트 목포점",
    "location": "전남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1065",
    "brand": "emart",
    "name": "이마트 순천점",
    "location": "전남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1034",
    "brand": "emart",
    "name": "이마트 여수점",
    "location": "전남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1025",
    "brand": "emart",
    "name": "이마트 군산점",
    "location": "전북",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1005",
    "brand": "emart",
    "name": "이마트 남원점",
    "location": "전북",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1076",
    "brand": "emart",
    "name": "이마트 익산점",
    "location": "전북",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1010",
    "brand": "emart",
    "name": "이마트 전주점",
    "location": "전북",
    "holidays": [
      9,
      22
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1043",
    "brand": "emart",
    "name": "이마트 강릉점",
    "location": "강원",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1052",
    "brand": "emart",
    "name": "이마트 동해점",
    "location": "강원",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1049",
    "brand": "emart",
    "name": "이마트 속초점",
    "location": "강원",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1011",
    "brand": "emart",
    "name": "이마트 원주점",
    "location": "강원",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1066",
    "brand": "emart",
    "name": "이마트 춘천점",
    "location": "강원",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1079",
    "brand": "emart",
    "name": "이마트 태백점",
    "location": "강원",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1073",
    "brand": "emart",
    "name": "이마트 서귀포점",
    "location": "제주",
    "holidays": [
      14,
      22
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1048",
    "brand": "emart",
    "name": "이마트 신제주점",
    "location": "제주",
    "holidays": [
      14,
      22
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "emart-1004",
    "brand": "emart",
    "name": "이마트 제주점",
    "location": "제주",
    "holidays": [
      14,
      22
    ],
    "sourceUrl": "https://store.emart.com/branch/list.do"
  },
  {
    "id": "lotte-001",
    "brand": "lotte",
    "name": "롯데마트 그랑그로서리 구리점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-002",
    "brand": "lotte",
    "name": "롯데마트 천호점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-003",
    "brand": "lotte",
    "name": "롯데마트 제주점",
    "location": "제주특별자치도",
    "holidays": [
      14,
      22
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-004",
    "brand": "lotte",
    "name": "롯데마트 석사점",
    "location": "강원도",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-005",
    "brand": "lotte",
    "name": "롯데마트 춘천점",
    "location": "강원도",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-006",
    "brand": "lotte",
    "name": "롯데마트 원주점",
    "location": "강원도",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-007",
    "brand": "lotte",
    "name": "롯데마트 남악점",
    "location": "전남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-008",
    "brand": "lotte",
    "name": "롯데마트 나주점",
    "location": "전남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-009",
    "brand": "lotte",
    "name": "롯데마트 수완점",
    "location": "광주광역시",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-010",
    "brand": "lotte",
    "name": "롯데마트 남원점",
    "location": "전북",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-011",
    "brand": "lotte",
    "name": "롯데마트 여천점",
    "location": "전남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-012",
    "brand": "lotte",
    "name": "롯데마트 정읍점",
    "location": "전북",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-013",
    "brand": "lotte",
    "name": "롯데마트 전주점",
    "location": "전북",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-014",
    "brand": "lotte",
    "name": "롯데마트 군산점",
    "location": "전북",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-015",
    "brand": "lotte",
    "name": "롯데마트 월드컵점",
    "location": "광주광역시",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-016",
    "brand": "lotte",
    "name": "롯데마트 여수점",
    "location": "전남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-017",
    "brand": "lotte",
    "name": "롯데마트 첨단점",
    "location": "광주광역시",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-018",
    "brand": "lotte",
    "name": "롯데마트 익산점",
    "location": "전북",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-019",
    "brand": "lotte",
    "name": "롯데마트 동부산점",
    "location": "부산시",
    "holidays": [
      10,
      24
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-020",
    "brand": "lotte",
    "name": "롯데마트 광복점",
    "location": "부산시",
    "holidays": [
      10,
      24
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-021",
    "brand": "lotte",
    "name": "롯데마트 진주점",
    "location": "경남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-022",
    "brand": "lotte",
    "name": "롯데마트 김천점",
    "location": "경북",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-023",
    "brand": "lotte",
    "name": "롯데마트 거제점",
    "location": "경남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-024",
    "brand": "lotte",
    "name": "롯데마트 양덕점",
    "location": "경남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-025",
    "brand": "lotte",
    "name": "롯데마트 김해점",
    "location": "경남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-026",
    "brand": "lotte",
    "name": "롯데마트 삼계점",
    "location": "경남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-027",
    "brand": "lotte",
    "name": "롯데마트 대구율하점",
    "location": "대구광역시",
    "holidays": [
      10,
      24
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-028",
    "brand": "lotte",
    "name": "롯데마트 부산점",
    "location": "부산",
    "holidays": [
      10,
      24
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-029",
    "brand": "lotte",
    "name": "롯데마트 포항점",
    "location": "경북",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-030",
    "brand": "lotte",
    "name": "롯데마트 시티세븐점",
    "location": "경남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-031",
    "brand": "lotte",
    "name": "롯데마트 동래점",
    "location": "부산광역시",
    "holidays": [
      10,
      24
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-032",
    "brand": "lotte",
    "name": "롯데마트 진장점",
    "location": "울산광역시",
    "holidays": [
      12,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-033",
    "brand": "lotte",
    "name": "롯데마트 구미점",
    "location": "경북",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-034",
    "brand": "lotte",
    "name": "롯데마트 사상점",
    "location": "부산광역시",
    "holidays": [
      10,
      24
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-035",
    "brand": "lotte",
    "name": "롯데마트 진해점",
    "location": "경남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-036",
    "brand": "lotte",
    "name": "롯데마트 웅상점",
    "location": "경남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-037",
    "brand": "lotte",
    "name": "롯데마트 장유점",
    "location": "경상남도",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-038",
    "brand": "lotte",
    "name": "롯데마트 통영점",
    "location": "경남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-039",
    "brand": "lotte",
    "name": "롯데마트 마산점",
    "location": "경남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-040",
    "brand": "lotte",
    "name": "롯데마트 화명점",
    "location": "부산광역시",
    "holidays": [
      10,
      24
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-041",
    "brand": "lotte",
    "name": "롯데마트 사하점",
    "location": "부산시",
    "holidays": [
      10,
      24
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-042",
    "brand": "lotte",
    "name": "롯데마트 울산점",
    "location": "울산광역시",
    "holidays": [
      12,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-043",
    "brand": "lotte",
    "name": "롯데마트 상당점",
    "location": "충북",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-044",
    "brand": "lotte",
    "name": "롯데마트 홍성점",
    "location": "충남",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-045",
    "brand": "lotte",
    "name": "롯데마트 노은점",
    "location": "대전광역시",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-046",
    "brand": "lotte",
    "name": "롯데마트 당진점",
    "location": "충남",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-047",
    "brand": "lotte",
    "name": "롯데마트 서청주점",
    "location": "충북",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-048",
    "brand": "lotte",
    "name": "롯데마트 아산터미널점",
    "location": "충남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-049",
    "brand": "lotte",
    "name": "롯데마트 제천점",
    "location": "충북",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-050",
    "brand": "lotte",
    "name": "롯데마트 대덕점",
    "location": "대전광역시",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-051",
    "brand": "lotte",
    "name": "롯데마트 성정점",
    "location": "충남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-052",
    "brand": "lotte",
    "name": "롯데마트 서산점",
    "location": "충남",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-053",
    "brand": "lotte",
    "name": "롯데마트 충주점",
    "location": "충북",
    "holidays": [
      10,
      25
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-054",
    "brand": "lotte",
    "name": "롯데마트 서대전점",
    "location": "대전광역시",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-055",
    "brand": "lotte",
    "name": "롯데마트 청주점",
    "location": "충북",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-056",
    "brand": "lotte",
    "name": "롯데마트 김포한강점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-057",
    "brand": "lotte",
    "name": "롯데마트 시흥배곧점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-058",
    "brand": "lotte",
    "name": "롯데마트 선부점",
    "location": "경기",
    "holidays": [
      10,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-059",
    "brand": "lotte",
    "name": "롯데마트 경기양평점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-060",
    "brand": "lotte",
    "name": "롯데마트 판교점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-061",
    "brand": "lotte",
    "name": "롯데마트 계양점",
    "location": "인천",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-062",
    "brand": "lotte",
    "name": "롯데마트 신갈점",
    "location": "경기도",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-063",
    "brand": "lotte",
    "name": "롯데마트 송도점",
    "location": "인천",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-064",
    "brand": "lotte",
    "name": "롯데마트 상록점",
    "location": "경기",
    "holidays": [
      10,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-065",
    "brand": "lotte",
    "name": "롯데마트 광교점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-066",
    "brand": "lotte",
    "name": "롯데마트 수원점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-067",
    "brand": "lotte",
    "name": "롯데마트 청라점",
    "location": "인천",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-068",
    "brand": "lotte",
    "name": "롯데마트 시흥점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-069",
    "brand": "lotte",
    "name": "롯데마트 권선점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-070",
    "brand": "lotte",
    "name": "롯데마트 덕소점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-071",
    "brand": "lotte",
    "name": "롯데마트 시화점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-072",
    "brand": "lotte",
    "name": "롯데마트 고양점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-073",
    "brand": "lotte",
    "name": "롯데마트 마석점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-074",
    "brand": "lotte",
    "name": "롯데마트 롯데몰수지점",
    "location": "경기도",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-075",
    "brand": "lotte",
    "name": "롯데마트 김포공항점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-076",
    "brand": "lotte",
    "name": "롯데마트 평택점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-077",
    "brand": "lotte",
    "name": "롯데마트 동두천점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-078",
    "brand": "lotte",
    "name": "롯데마트 검단점",
    "location": "인천",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-079",
    "brand": "lotte",
    "name": "롯데마트 장암점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-080",
    "brand": "lotte",
    "name": "롯데마트 부평점",
    "location": "인천",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-081",
    "brand": "lotte",
    "name": "롯데마트 영종도점",
    "location": "인천",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-082",
    "brand": "lotte",
    "name": "롯데마트 이천점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-083",
    "brand": "lotte",
    "name": "롯데마트 삼산점",
    "location": "인천",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-084",
    "brand": "lotte",
    "name": "롯데마트 안성점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-085",
    "brand": "lotte",
    "name": "롯데마트 안산점",
    "location": "경기",
    "holidays": [
      10,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-086",
    "brand": "lotte",
    "name": "롯데마트 천천점",
    "location": "경기",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-087",
    "brand": "lotte",
    "name": "롯데마트 오산점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-088",
    "brand": "lotte",
    "name": "롯데마트 의왕점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-089",
    "brand": "lotte",
    "name": "롯데마트 화정점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-090",
    "brand": "lotte",
    "name": "롯데마트 연수점",
    "location": "인천",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-091",
    "brand": "lotte",
    "name": "롯데마트 부평역점",
    "location": "인천",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-092",
    "brand": "lotte",
    "name": "롯데마트 주엽점",
    "location": "경기",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-093",
    "brand": "lotte",
    "name": "롯데마트 그랑그로서리 은평점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-094",
    "brand": "lotte",
    "name": "롯데마트 서초점",
    "location": "서울",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-095",
    "brand": "lotte",
    "name": "롯데마트 금천점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-096",
    "brand": "lotte",
    "name": "롯데마트 월드타워점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-097",
    "brand": "lotte",
    "name": "롯데마트 양평점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-098",
    "brand": "lotte",
    "name": "롯데마트 행당역점",
    "location": "서울",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-099",
    "brand": "lotte",
    "name": "롯데마트 송파점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-100",
    "brand": "lotte",
    "name": "롯데마트 삼양점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-101",
    "brand": "lotte",
    "name": "롯데마트 청량리점",
    "location": "서울",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-102",
    "brand": "lotte",
    "name": "롯데마트 중계점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-103",
    "brand": "lotte",
    "name": "롯데마트 제타플렉스 잠실점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-104",
    "brand": "lotte",
    "name": "롯데마트 강변점",
    "location": "서울",
    "holidays": [
      9,
      23
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  },
  {
    "id": "lotte-105",
    "brand": "lotte",
    "name": "롯데마트 제타플렉스 서울역점",
    "location": "서울",
    "holidays": [
      12,
      26
    ],
    "sourceUrl": "https://company.lottemart.com/shop/shop_search_type.asp"
  }
];

