export type Language = "ko" | "ja" | "en"

export const translations = {
  // App
  appName: { ko: "STRAVERLY", ja: "STRAVERLY", en: "STRAVERLY" },
  appTagline: {
    ko: "하코다테 스토리 여행",
    ja: "函館ストーリー旅",
    en: "Hakodate Story Travel",
  },

  // Home
  greeting: {
    ko: (name: string) => `${name}님, 좋은 여행 되세요!`,
    ja: (name: string) => `${name}さん、良い旅を！`,
    en: (name: string) => `Have a great trip, ${name}!`,
  },
  stories: { ko: "스토리", ja: "ストーリー", en: "Stories" },
  totalDistance: { ko: "총 거리", ja: "総距離", en: "Distance" },
  puzzles: { ko: "퍼즐", ja: "パズル", en: "Puzzles" },
  activeDelivery: { ko: "진행 중인 배송", ja: "配送中", en: "Active Delivery" },
  inTransit: { ko: "이동 중", ja: "移動中", en: "In Transit" },
  estimatedArrival: {
    ko: "예상 도착: 14:25 (약 12분)",
    ja: "到着予定: 14:25 (約12分)",
    en: "ETA: 14:25 (~12 min)",
  },
  track: { ko: "추적하기", ja: "追跡する", en: "Track" },
  quickActions: { ko: "빠른 액션", ja: "クイックアクション", en: "Quick Actions" },
  luggageDelivery: { ko: "짐 배송", ja: "荷物配送", en: "Luggage" },
  explore: { ko: "탐험하기", ja: "探検する", en: "Explore" },
  todayRecommended: {
    ko: "오늘의 추천 경로",
    ja: "今日のおすすめルート",
    en: "Today's Recommended",
  },
  popularRoutes: { ko: "인기 경로", ja: "人気ルート", en: "Popular Routes" },
  more: { ko: "더보기", ja: "もっと見る", en: "More" },
  selectDate: { ko: "날짜 선택", ja: "日付選択", en: "Select Date" },
  selectTime: { ko: "시간대 선택", ja: "時間帯選択", en: "Select Time" },
  capacity: { ko: "수용량", ja: "収容量", en: "Capacity" },
  available: { ko: "여유", ja: "余裕", en: "Available" },
  limited: { ko: "제한", ja: "残りわずか", en: "Limited" },
  full: { ko: "만석", ja: "満席", en: "Full" },

  // Explore
  storyExplore: { ko: "스토리 탐색", ja: "ストーリー探索", en: "Story Explore" },
  collectStories: {
    ko: "하코다테의 이야기를 수집하세요",
    ja: "函館の物語を集めましょう",
    en: "Collect stories of Hakodate",
  },
  all: { ko: "전체", ja: "全部", en: "All" },
  mystery: { ko: "미스테리", ja: "ミステリー", en: "Mystery" },
  history: { ko: "역사", ja: "歴史", en: "History" },
  food: { ko: "음식", ja: "グルメ", en: "Food" },
  nature: { ko: "자연", ja: "自然", en: "Nature" },
  culture: { ko: "文化", ja: "文化", en: "Culture" },
  puzzle: { ko: "퍼즐", ja: "パズル", en: "Puzzle" },
  progress: { ko: "진행도", ja: "進行度", en: "Progress" },
  storyPoints: { ko: "스토리 포인트", ja: "ストーリーポイント", en: "Story Points" },
  unlocked: { ko: "해금됨", ja: "解放済み", en: "Unlocked" },
  unlockNear: {
    ko: (m: number) => `${m}m 이내 도착시 해금`,
    ja: (m: number) => `${m}m以内で解放`,
    en: (m: number) => `Unlock within ${m}m`,
  },
  startRoute: { ko: "경로 시작하기", ja: "ルート開始", en: "Start Route" },
  nextPoint: { ko: "다음 포인트로", ja: "次のポイントへ", en: "Next Point" },
  audioGuide: { ko: "오디오 가이드", ja: "音声ガイド", en: "Audio Guide" },
  story: { ko: "스토리", ja: "ストーリー", en: "Story" },
  puzzlePieceObtained: {
    ko: "퍼즐 조각 획득!",
    ja: "パズルピース獲得！",
    en: "Puzzle Piece Obtained!",
  },
  puzzleProgress: {
    ko: (a: number, b: number) => `진행: ${a}/${b} 완성`,
    ja: (a: number, b: number) => `進行: ${a}/${b} 完成`,
    en: (a: number, b: number) => `Progress: ${a}/${b} Complete`,
  },
  puzzleStatus: { ko: "퍼즐 현황", ja: "パズル状況", en: "Puzzle Status" },
  hiddenPoints: {
    ko: (n: number) => `+${n}개의 숨겨진 포인트`,
    ja: (n: number) => `+${n}個の隠しポイント`,
    en: (n: number) => `+${n} hidden points`,
  },
  spots: { ko: "곳", ja: "箇所", en: "spots" },
  minutes: { ko: "분", ja: "分", en: "min" },
  storyDetail: { ko: "스토리 상세", ja: "ストーリー詳細", en: "Story Detail" },
  close: { ko: "닫기", ja: "閉じる", en: "Close" },
  liveCapacity: {
    ko: "실시간 수용량",
    ja: "リアルタイム収容量",
    en: "Live Capacity",
  },
  realTimeCapacity: {
    ko: "실시간 수용 현황",
    ja: "リアルタイム収容状況",
    en: "Real-time Capacity",
  },
  remainingSpace: {
    ko: "잔여 공간",
    ja: "残りスペース",
    en: "Remaining",
  },

  // Difficulty
  easy: { ko: "쉬움", ja: "簡単", en: "Easy" },
  moderate: { ko: "보통", ja: "普通", en: "Moderate" },
  hard: { ko: "어려움", ja: "難しい", en: "Hard" },

  // Delivery
  deliveryBooking: {
    ko: "짐 배송 예약",
    ja: "荷物配送予約",
    en: "Luggage Booking",
  },
  deliveryDesc: {
    ko: "노면전차로 거점 간 짐을 보내세요",
    ja: "路面電車で拠点間に荷物を送りましょう",
    en: "Send luggage between hubs via tram",
  },
  originHub: { ko: "출발 거점", ja: "出発拠点", en: "Origin Hub" },
  destHub: { ko: "도착 거점", ja: "到着拠点", en: "Destination Hub" },
  selectHub: { ko: "거점을 선택하세요", ja: "拠点を選択", en: "Select a hub" },
  date: { ko: "날짜", ja: "日付", en: "Date" },
  timeSlot: { ko: "시간대", ja: "時間帯", en: "Time Slot" },
  luggageInfo: { ko: "짐 정보", ja: "荷物情報", en: "Luggage Info" },
  luggageCount: { ko: "짐 개수", ja: "荷物数", en: "Luggage Count" },
  specialNotes: { ko: "특이사항", ja: "備考", en: "Special Notes" },
  specialNotesPlaceholder: {
    ko: "깨지기 쉬움, 냉장 필요 등",
    ja: "壊れやすい、冷蔵必要など",
    en: "Fragile, needs refrigeration, etc.",
  },
  pricing: { ko: "요금 계산", ja: "料金計算", en: "Price Calculation" },
  basePrice: { ko: "기본 요금", ja: "基本料金", en: "Base Price" },
  distanceFee: { ko: "거리 추가", ja: "距離追加", en: "Distance Fee" },
  weightFee: { ko: "무게 추가", ja: "重量追加", en: "Weight Fee" },
  subtotal: { ko: "소계", ja: "小計", en: "Subtotal" },
  applyDiscount: { ko: "할인 적용하기", ja: "割引を適用", en: "Apply Discount" },
  storyDiscount: {
    ko: "스토리 할인 (-30%)",
    ja: "ストーリー割引 (-30%)",
    en: "Story Discount (-30%)",
  },
  storyDiscountDesc: {
    ko: "와카마츠 스토리 3개 클리어",
    ja: "若松ストーリー3個クリア",
    en: "Clear 3 Wakamatsu stories",
  },
  receiptDiscount: {
    ko: "영수증 할인 (-20%)",
    ja: "レシート割引 (-20%)",
    en: "Receipt Discount (-20%)",
  },
  receiptDiscountDesc: {
    ko: "럭키 피에로 25,000엔",
    ja: "ラッキーピエロ 25,000円",
    en: "Lucky Pierrot 25,000 yen",
  },
  finalPrice: { ko: "최종 금액", ja: "最終金額", en: "Final Price" },
  payAndBook: {
    ko: "결제하고 예약하기",
    ja: "支払い＆予約",
    en: "Pay & Book",
  },
  bookingComplete: { ko: "예약 완료!", ja: "予約完了！", en: "Booking Complete!" },
  bookingNumber: { ko: "예약번호", ja: "予約番号", en: "Booking Number" },
  departure: { ko: "출발", ja: "出発", en: "Departure" },
  arrival: { ko: "도착", ja: "到着", en: "Arrival" },
  paymentAmount: { ko: "결제 금액", ja: "支払い金額", en: "Payment Amount" },
  checkQR: { ko: "QR 코드 확인", ja: "QRコード確認", en: "Check QR Code" },
  newBooking: { ko: "새 예약하기", ja: "新規予約", en: "New Booking" },
  small: { ko: "소형 (~10kg)", ja: "小型 (~10kg)", en: "Small (~10kg)" },
  medium: { ko: "중형 (10~20kg)", ja: "中型 (10~20kg)", en: "Medium (10~20kg)" },
  large: { ko: "대형 (20kg~)", ja: "大型 (20kg~)", en: "Large (20kg~)" },
  yen: { ko: "엔", ja: "円", en: "yen" },
  discount: { ko: "할인", ja: "割引", en: "Discount" },
  items: { ko: "개", ja: "個", en: "items" },

  // Bottom Nav
  home: { ko: "홈", ja: "ホーム", en: "Home" },
  exploreTab: { ko: "탐색", ja: "探索", en: "Explore" },
  deliveryTab: { ko: "짐 배송", ja: "配送", en: "Delivery" },
  myTab: { ko: "마이", ja: "マイ", en: "My" },

  // MyPage
  myPage: { ko: "마이페이지", ja: "マイページ", en: "My Page" },
  editProfile: { ko: "프로필 수정", ja: "プロフィール編集", en: "Edit Profile" },
  completedRoutes: { ko: "완료 경로", ja: "完了ルート", en: "Routes" },
  collectedStories: { ko: "수집 스토리", ja: "収集ストーリー", en: "Stories" },
  totalWalked: { ko: "총 걸은 거리", ja: "総歩行距離", en: "Total Walked" },
  recentDelivery: { ko: "최근 배송", ja: "最近の配送", en: "Recent Delivery" },
  earnedBadges: { ko: "획득한 배지", ja: "獲得バッジ", en: "Earned Badges" },
  discountStatus: { ko: "할인 현황", ja: "割引状況", en: "Discount Status" },
  receiptManage: { ko: "영수증 관리", ja: "レシート管理", en: "Receipt Manage" },
  travelHistory: { ko: "여행 기록", ja: "旅行記録", en: "Travel History" },
  settings: { ko: "설정", ja: "設定", en: "Settings" },
  help: { ko: "도움말", ja: "ヘルプ", en: "Help" },

  // Tracking
  luggageTracking: { ko: "짐 추적", ja: "荷物追跡", en: "Luggage Tracking" },
  liveTracking: { ko: "실시간 추적", ja: "リアルタイム追跡", en: "Live Tracking" },
  qrBarcode: { ko: "QR / 바코드", ja: "QR / バーコード", en: "QR / Barcode" },
  deliveryTimeline: {
    ko: "배송 타임라인",
    ja: "配送タイムライン",
    en: "Delivery Timeline",
  },
  contact: { ko: "문의하기", ja: "お問い合わせ", en: "Contact" },
  showToStaff: {
    ko: "거점 직원에게 보여주세요",
    ja: "拠点スタッフに見せてください",
    en: "Show to hub staff",
  },
  whenDropOff: {
    ko: "짐 맡길 때",
    ja: "荷物を預ける時",
    en: "When dropping off",
  },
  whenPickUp: {
    ko: "짐 찾을 때",
    ja: "荷物を受け取る時",
    en: "When picking up",
  },
  barcodeForLuggage: {
    ko: "바코드 (짐 부착용)",
    ja: "バーコード (荷物貼付用)",
    en: "Barcode (for luggage)",
  },
  scanAtLocker: {
    ko: "보관함 스캔기에 인식시키세요",
    ja: "ロッカーのスキャナーにかざしてください",
    en: "Scan at the locker scanner",
  },
  pickupQR: {
    ko: "수령용 QR",
    ja: "受取用QR",
    en: "Pickup QR",
  },

  // Travel History
  travelHistoryTitle: {
    ko: "여행 기록",
    ja: "旅行記録",
    en: "Travel History",
  },
  travelHistoryEmpty: {
    ko: "아직 여행 기록이 없습니다",
    ja: "旅行記録はまだありません",
    en: "No travel history yet",
  },
  completedOn: {
    ko: "완료일",
    ja: "完了日",
    en: "Completed",
  },
  duration2: {
    ko: "소요 시간",
    ja: "所要時間",
    en: "Duration",
  },
  walkedDistance: {
    ko: "걸은 거리",
    ja: "歩いた距離",
    en: "Distance Walked",
  },
  collectedPieces: {
    ko: "수집한 조각",
    ja: "収集したピース",
    en: "Collected Pieces",
  },
  totalTrips: {
    ko: "총 여행",
    ja: "総旅行",
    en: "Total Trips",
  },
  totalTime: {
    ko: "총 시간",
    ja: "合計時間",
    en: "Total Time",
  },
  hours: {
    ko: "시간",
    ja: "時間",
    en: "h",
  },
  placesVisited: {
    ko: "방문 장소",
    ja: "訪問場所",
    en: "Places Visited",
  },
  viewDetails: {
    ko: "상세 보기",
    ja: "詳細を見る",
    en: "View Details",
  },

  // Language names
  languageKo: { ko: "한국어", ja: "韓国語", en: "Korean" },
  languageJa: { ko: "日本語", ja: "日本語", en: "Japanese" },
  languageEn: { ko: "English", ja: "English", en: "English" },
} as const

export function t(
  key: keyof typeof translations,
  lang: Language
): string {
  const val = translations[key]
  if (val && typeof val === "object" && lang in val) {
    const result = val[lang as keyof typeof val]
    if (typeof result === "string") return result
  }
  return key
}
