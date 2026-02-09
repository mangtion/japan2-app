import type {
  User,
  DeliveryHub,
  DeliveryBooking,
  StoryRoute,
  StoryPoint,
  Receipt,
  TrackingEvent,
  Badge,
} from "./types"

export const currentUser: User = {
  id: "user-001",
  email: "yumi@email.com",
  name: "유미",
  language: "ko",
  phone: "+81-90-1234-5678",
}

function generateHourlyAvailability(
  date: string,
  total: number,
  startHour: number,
  endHour: number,
) {
  const hours = []
  for (let h = startHour; h < endHour; h++) {
    const avail = Math.floor(Math.random() * total)
    hours.push({
      hour: h,
      date,
      available: avail,
      total,
      status:
        avail === 0
          ? ("full" as const)
          : avail <= 3
            ? ("limited" as const)
            : ("available" as const),
    })
  }
  return hours
}

export const deliveryHubs: DeliveryHub[] = [
  {
    id: "hub-001",
    name: { ko: "와카마츠역", ja: "若松駅", en: "Wakamatsu Station" },
    location: {
      latitude: 41.7687,
      longitude: 140.7288,
      address: "하코다테시 와카마츠초",
    },
    operatingHours: { open: "09:00", close: "18:00" },
    capacity: { total: 20, small: 8, medium: 8, large: 4 },
    hourlyAvailability: generateHourlyAvailability("2026-02-09", 20, 9, 18),
    storyRegion: "와카마츠",
  },
  {
    id: "hub-002",
    name: { ko: "고료카쿠 타워", ja: "五稜郭タワー", en: "Goryokaku Tower" },
    location: {
      latitude: 41.7964,
      longitude: 140.7547,
      address: "하코다테시 고료카쿠초 43-9",
    },
    operatingHours: { open: "09:00", close: "18:00" },
    capacity: { total: 15, small: 6, medium: 6, large: 3 },
    hourlyAvailability: generateHourlyAvailability("2026-02-09", 15, 9, 18),
    storyRegion: "고료카쿠",
  },
  {
    id: "hub-003",
    name: { ko: "하코다테역", ja: "函館駅", en: "Hakodate Station" },
    location: {
      latitude: 41.7738,
      longitude: 140.7266,
      address: "하코다테시 와카마츠초 12-13",
    },
    operatingHours: { open: "08:00", close: "20:00" },
    capacity: { total: 30, small: 12, medium: 12, large: 6 },
    hourlyAvailability: generateHourlyAvailability("2026-02-09", 30, 8, 20),
    storyRegion: "하코다테역 주변",
  },
  {
    id: "hub-004",
    name: { ko: "모토마치 공원", ja: "元町公園", en: "Motomachi Park" },
    location: {
      latitude: 41.7652,
      longitude: 140.7105,
      address: "하코다테시 모토마치 12",
    },
    operatingHours: { open: "09:00", close: "17:00" },
    capacity: { total: 10, small: 4, medium: 4, large: 2 },
    hourlyAvailability: generateHourlyAvailability("2026-02-09", 10, 9, 17),
    storyRegion: "모토마치",
  },
]

export const activeDelivery: DeliveryBooking = {
  id: "STB-20260209-0042",
  userId: "user-001",
  originHubId: "hub-001",
  originHubName: "와카마츠역",
  destinationHubId: "hub-002",
  destinationHubName: "고료카쿠 타워",
  reservedDate: "2026-02-09",
  reservedHour: 15,
  scheduledDeliveryTime: "2026-02-09T16:30:00",
  luggage: [
    {
      number: 1,
      size: "medium",
      weight: 15,
      barcode: "STB-001",
      specialNote: "",
    },
    { number: 2, size: "small", weight: 5, barcode: "STB-002" },
  ],
  totalItems: 2,
  status: "in_transit",
  currentLocation: {
    latitude: 41.7825,
    longitude: 140.7418,
    timestamp: "2026-02-09T14:13:00",
  },
  tramLine: "5계통",
  masterQrCode: "STB-20260209-0042-MASTER",
  barcodes: ["STB-001", "STB-002"],
  pricing: {
    basePrice: 1500,
    distanceFee: 300,
    weightFee: 200,
    subtotal: 2000,
    discounts: { story: 400, receipt: 200, total: 600 },
    finalPrice: 1400,
  },
  paymentStatus: "completed",
  createdAt: "2026-02-09T10:30:00",
}

export const trackingEvents: TrackingEvent[] = [
  {
    time: "13:50",
    status: {
      ko: "접수 완료",
      ja: "受付完了",
      en: "Checked In",
    },
    description: {
      ko: "짐 접수가 완료되었습니다",
      ja: "荷物の受付が完了しました",
      en: "Luggage check-in completed",
    },
    icon: "check",
    isCompleted: true,
  },
  {
    time: "14:00",
    status: {
      ko: "픽업 완료",
      ja: "ピックアップ完了",
      en: "Picked Up",
    },
    description: {
      ko: "직원이 짐을 확인했습니다",
      ja: "スタッフが荷物を確認しました",
      en: "Staff confirmed your luggage",
    },
    icon: "check",
    isCompleted: true,
  },
  {
    time: "14:05",
    status: {
      ko: "이동 시작",
      ja: "移動開始",
      en: "In Transit",
    },
    description: {
      ko: "5계통 노면전차에 실렸습니다",
      ja: "5系統の路面電車に積まれました",
      en: "Loaded onto tram line 5",
    },
    icon: "tram",
    isCompleted: true,
  },
  {
    time: "14:13",
    status: {
      ko: "이동 중",
      ja: "移動中",
      en: "Moving",
    },
    description: {
      ko: "주지가이 통과 중",
      ja: "十字街を通過中",
      en: "Passing through Jujigai",
    },
    icon: "tram",
    isCompleted: true,
  },
  {
    time: "14:25",
    status: {
      ko: "도착 예정",
      ja: "到着予定",
      en: "Arriving Soon",
    },
    description: {
      ko: "고료카쿠 타워에 곧 도착합니다",
      ja: "五稜郭タワーにまもなく到着します",
      en: "Arriving at Goryokaku Tower soon",
    },
    icon: "clock",
    isCompleted: false,
  },
]

export const storyRoutes: StoryRoute[] = [
  {
    id: "route-001",
    title: {
      ko: "와카마츠의 미스테리",
      ja: "若松のミステリー",
      en: "Mystery of Wakamatsu",
    },
    description: {
      ko: "와카마츠에 숨겨진 비밀의 흔적을 따라가며 미스테리를 풀어보세요. 붉은 벽돌 창고에서 시작되는 수수께끼의 여정!",
      ja: "若松に隠された秘密の痕跡をたどり、ミステリーを解き明かしましょう。赤レンガ倉庫から始まる謎の旅！",
      en: "Follow the hidden clues in Wakamatsu to solve the mystery. A puzzling journey starting from the Red Brick Warehouse!",
    },
    theme: "mystery",
    difficulty: "moderate",
    duration: 150,
    distance: 3.2,
    spotCount: 8,
    coverImage: "/images/wakamatsu.jpg",
    region: "와카마츠",
  },
  {
    id: "route-002",
    title: {
      ko: "하코다테 역사 퍼즐",
      ja: "函館歴史パズル",
      en: "Hakodate History Puzzle",
    },
    description: {
      ko: "하코다테의 역사적인 건축물을 찾아 역사 퍼즐을 완성하세요. 100년의 시간을 거슬러 올라가는 탐험!",
      ja: "函館の歴史的建造物を探して歴史パズルを完成させましょう。100年の時を遡る探検！",
      en: "Find historic buildings in Hakodate to complete the history puzzle. An exploration going back 100 years!",
    },
    theme: "history",
    difficulty: "easy",
    duration: 120,
    distance: 2.8,
    spotCount: 6,
    coverImage: "/images/history.jpg",
    region: "모토마치",
  },
  {
    id: "route-003",
    title: {
      ko: "베이 에리어 미식 탐험",
      ja: "ベイエリアグルメ探検",
      en: "Bay Area Gourmet Quest",
    },
    description: {
      ko: "하코다테 항구 주변의 숨겨진 맛집을 찾아 떠나는 미식 탐험. 현지인만 아는 맛의 비밀을 발견하세요!",
      ja: "函館港周辺の隠れた名店を探すグルメ探検。地元民だけが知る味の秘密を発見しましょう！",
      en: "A gourmet quest around Hakodate Port. Discover hidden culinary secrets known only to locals!",
    },
    theme: "food",
    difficulty: "easy",
    duration: 120,
    distance: 2.5,
    spotCount: 6,
    coverImage: "/images/bayarea.jpg",
    region: "베이 에리어",
  },
  {
    id: "route-004",
    title: {
      ko: "모토마치 문화 퍼즐",
      ja: "元町文化パズル",
      en: "Motomachi Culture Puzzle",
    },
    description: {
      ko: "이국적인 분위기의 모토마치 언덕길을 따라 문화 퍼즐을 수집하세요. 동서양이 만나는 특별한 이야기!",
      ja: "異国情緒あふれる元町の坂道で文化パズルを集めましょう。東西が出会う特別な物語！",
      en: "Collect culture puzzles along the exotic Motomachi hills. A special story where East meets West!",
    },
    theme: "culture",
    difficulty: "moderate",
    duration: 180,
    distance: 4.1,
    spotCount: 10,
    coverImage: "/images/motomachi.jpg",
    region: "모토마치",
  },
  {
    id: "route-005",
    title: {
      ko: "하코다테산 자연 퍼즐",
      ja: "函館山自然パズル",
      en: "Mt. Hakodate Nature Puzzle",
    },
    description: {
      ko: "하코다테산의 자연과 야경 포인트를 탐험하며 자연 퍼즐을 모으세요. 정상에서 바라보는 절경!",
      ja: "函館山の自然と夜景ポイントを探検して自然パズルを集めましょう。山頂からの絶景！",
      en: "Explore Mt. Hakodate's nature and collect nature puzzles. Breathtaking views from the summit!",
    },
    theme: "nature",
    difficulty: "hard",
    duration: 240,
    distance: 5.8,
    spotCount: 12,
    coverImage: "/images/hakodateyama.jpg",
    region: "하코다테산",
  },
  {
    id: "route-006",
    title: {
      ko: "고료카쿠의 수수께끼",
      ja: "五稜郭の謎",
      en: "Riddle of Goryokaku",
    },
    description: {
      ko: "별 모양의 요새 고료카쿠에 숨겨진 수수께끼를 풀어보세요. 막부 말기의 비밀이 깨어납니다!",
      ja: "星形の要塞・五稜郭に隠された謎を解きましょう。幕末の秘密が目覚めま��！",
      en: "Solve the riddles hidden in the star-shaped fortress Goryokaku. Secrets of the Bakumatsu era awaken!",
    },
    theme: "puzzle",
    difficulty: "hard",
    duration: 200,
    distance: 3.5,
    spotCount: 9,
    coverImage: "/images/goryokaku.jpg",
    region: "고료카쿠",
  },
]

export const storyPoints: StoryPoint[] = [
  {
    id: "point-001",
    routeId: "route-001",
    sequenceNumber: 1,
    title: {
      ko: "카네모리 붉은 벽돌 창고",
      ja: "金森赤レンガ倉庫",
      en: "Kanemori Red Brick Warehouse",
    },
    location: { latitude: 41.7681, longitude: 140.717 },
    unlockRadius: 30,
    content: {
      text: {
        ko: "1909년에 지어진 이 창고에서 수상한 흔적이 발견되었습니다. 붉은 벽돌 사이에 숨겨진 암호를 찾아보세요. 100년 전 무역상들의 비밀 거래 기록이 여기에...",
        ja: "1909年に建てられたこの倉庫で不審な痕跡が発見されました。赤レンガの間に隠された暗号を探してみましょう。100年前の貿易商の秘密取引記録がここに...",
        en: "Suspicious traces were discovered in this warehouse built in 1909. Find the cipher hidden between the red bricks. Secret trading records of merchants from 100 years ago lie here...",
      },
      audioDuration: 225,
      images: [],
    },
    puzzlePiece: { imageUrl: "", position: { row: 0, col: 0 } },
    region: "와카마츠",
    isUnlocked: true,
  },
  {
    id: "point-002",
    routeId: "route-001",
    sequenceNumber: 2,
    title: {
      ko: "구 영국 영사관",
      ja: "旧イギリス領事館",
      en: "Old British Consulate",
    },
    location: { latitude: 41.7649, longitude: 140.7103 },
    unlockRadius: 30,
    content: {
      text: {
        ko: "1913년에 지어진 구 영국 영사관에서 발견된 편지 한 통. 미스테리의 열쇠가 이 우아한 건물 안에 숨겨져 있습니다. 당시 외교관들의 비밀 통신을 해독하세요!",
        ja: "1913年に建てられた旧イギリス領事館で見つかった手紙。ミステリーの鍵がこの優雅な建物に隠されています。当時の外交官の秘密通信を解読しましょう！",
        en: "A letter found at the Old British Consulate built in 1913. The key to the mystery is hidden in this elegant building. Decode the secret communications of diplomats!",
      },
      audioDuration: 180,
      images: [],
    },
    puzzlePiece: { imageUrl: "", position: { row: 0, col: 1 } },
    region: "와카마츠",
    isUnlocked: true,
  },
  {
    id: "point-003",
    routeId: "route-001",
    sequenceNumber: 3,
    title: {
      ko: "하리스토스 정교회",
      ja: "ハリストス正教会",
      en: "Haristos Orthodox Church",
    },
    location: { latitude: 41.7637, longitude: 140.7089 },
    unlockRadius: 30,
    content: {
      text: {
        ko: "1916년에 재건된 하리스토스 정교회의 종소리에는 비밀이 담겨있다고 합니다. 비잔틴 양식의 이 건물에서 러시아와의 숨겨진 연결고리를 발견하세요!",
        ja: "1916年に再建されたハリストス正教会の鐘の音には秘密が込められていると言われています。ビザンチン様式のこの建物でロシアとの隠された繋がりを発見しましょう！",
        en: "The bells of the Haristos Orthodox Church, rebuilt in 1916, are said to hold secrets. Discover the hidden connection with Russia in this Byzantine-style building!",
      },
      audioDuration: 200,
      images: [],
    },
    puzzlePiece: { imageUrl: "", position: { row: 0, col: 2 } },
    region: "와카마츠",
    isUnlocked: true,
  },
  {
    id: "point-004",
    routeId: "route-001",
    sequenceNumber: 4,
    title: {
      ko: "모토이자카",
      ja: "基坂",
      en: "Motoizaka Slope",
    },
    location: { latitude: 41.7645, longitude: 140.7095 },
    unlockRadius: 30,
    content: {
      text: {
        ko: "모토이자카의 가파른 비탈길에는 비밀의 표시가 새겨져 있습니다. 바다를 향해 뻗은 이 길에서 다음 단서를 찾으세요!",
        ja: "基坂の急な坂道には秘密の印が刻まれています。海に向かって伸びるこの道で次の手がかりを見つけましょう！",
        en: "Secret marks are carved on the steep Motoizaka slope. Find the next clue on this path stretching toward the sea!",
      },
      audioDuration: 150,
      images: [],
    },
    puzzlePiece: { imageUrl: "", position: { row: 0, col: 3 } },
    region: "와카마츠",
    isUnlocked: false,
  },
  {
    id: "point-005",
    routeId: "route-001",
    sequenceNumber: 5,
    title: {
      ko: "하치만자카",
      ja: "八幡坂",
      en: "Hachimanzaka Slope",
    },
    location: { latitude: 41.765, longitude: 140.712 },
    unlockRadius: 30,
    content: {
      text: {
        ko: "하치만자카는 하코다테에서 가장 아름다운 비탈길입니다. 이 길의 끝에서 마지막 퍼즐 조각을 발견할 수 있을까요?",
        ja: "八幡坂は函館で最も美しい坂道です。この道の終わりで最後のパズルピースを見つけられるでしょうか？",
        en: "Hachimanzaka is the most beautiful slope in Hakodate. Can you find the final puzzle piece at the end of this path?",
      },
      audioDuration: 170,
      images: [],
    },
    puzzlePiece: { imageUrl: "", position: { row: 1, col: 0 } },
    region: "와카마츠",
    isUnlocked: false,
  },
]

export const userReceipts: Receipt[] = [
  {
    id: "receipt-001",
    storeName: "럭키 피에로",
    amount: 25000,
    date: "2026-02-09",
    isVerified: true,
    verificationStatus: "approved",
    isUsed: false,
    discountRate: 20,
  },
]

export const userBadges: Badge[] = [
  {
    id: "badge-001",
    name: {
      ko: "첫 발자국",
      ja: "最初の一歩",
      en: "First Step",
    },
    description: {
      ko: "첫 스토리 해금",
      ja: "最初のストーリー解放",
      en: "First story unlocked",
    },
    icon: "footprints",
    isEarned: true,
  },
  {
    id: "badge-002",
    name: {
      ko: "이야기 수집가",
      ja: "物語コレクター",
      en: "Story Collector",
    },
    description: {
      ko: "10개 스토리 수집",
      ja: "10個のストーリー収集",
      en: "Collect 10 stories",
    },
    icon: "book-open",
    isEarned: false,
  },
  {
    id: "badge-003",
    name: {
      ko: "미스테리 해결사",
      ja: "ミステリー解決者",
      en: "Mystery Solver",
    },
    description: {
      ko: "미스테리 경로 완주",
      ja: "ミステリールート完走",
      en: "Complete mystery route",
    },
    icon: "shield",
    isEarned: false,
  },
  {
    id: "badge-004",
    name: {
      ko: "퍼즐 마스터",
      ja: "パズルマスター",
      en: "Puzzle Master",
    },
    description: {
      ko: "퍼즐 10개 수집",
      ja: "パズル10個収集",
      en: "Collect 10 puzzles",
    },
    icon: "puzzle",
    isEarned: true,
  },
  {
    id: "badge-005",
    name: {
      ko: "미식 탐험가",
      ja: "グルメ探検家",
      en: "Gourmet Explorer",
    },
    description: {
      ko: "음식 테마 경로 완주",
      ja: "グルメテーマルート完走",
      en: "Complete food route",
    },
    icon: "utensils",
    isEarned: false,
  },
]

export const userStats = {
  totalRoutes: 3,
  totalStories: 25,
  totalDistance: 15.2,
  totalPuzzles: 12,
  totalDeliveries: 5,
  totalDuration: 480,
}

export interface TravelRecord {
  id: string
  routeId: string
  routeTitle: { ko: string; ja: string; en: string }
  theme: string
  completedDate: string
  duration: number // minutes
  distance: number // km
  puzzlesCollected: number
  puzzlesTotal: number
  pointsVisited: { title: { ko: string; ja: string; en: string }; visitedAt: string }[]
  photos: number
}

export const travelHistory: TravelRecord[] = [
  {
    id: "trip-001",
    routeId: "route-001",
    routeTitle: {
      ko: "\uc640\uce74\ub9c8\uce20\uc758 \ubbf8\uc2a4\ud14c\ub9ac",
      ja: "\u82e5\u677e\u306e\u30df\u30b9\u30c6\u30ea\u30fc",
      en: "Mystery of Wakamatsu",
    },
    theme: "mystery",
    completedDate: "2026-02-08",
    duration: 145,
    distance: 3.1,
    puzzlesCollected: 3,
    puzzlesTotal: 8,
    pointsVisited: [
      {
        title: {
          ko: "\uce74\ub124\ubaa8\ub9ac \ubd89\uc740 \ubcbd\ub3cc \ucc3d\uace0",
          ja: "\u91d1\u68ee\u8d64\u30ec\u30f3\u30ac\u5009\u5eab",
          en: "Kanemori Red Brick Warehouse",
        },
        visitedAt: "10:15",
      },
      {
        title: {
          ko: "\uad6c \uc601\uad6d \uc601\uc0ac\uad00",
          ja: "\u65e7\u30a4\u30ae\u30ea\u30b9\u9818\u4e8b\u9928",
          en: "Old British Consulate",
        },
        visitedAt: "11:02",
      },
      {
        title: {
          ko: "\ud558\ub9ac\uc2a4\ud1a0\uc2a4 \uc815\uad50\ud68c",
          ja: "\u30cf\u30ea\u30b9\u30c8\u30b9\u6b63\u6559\u4f1a",
          en: "Haristos Orthodox Church",
        },
        visitedAt: "11:45",
      },
    ],
    photos: 12,
  },
  {
    id: "trip-002",
    routeId: "route-003",
    routeTitle: {
      ko: "\ubca0\uc774 \uc5d0\ub9ac\uc5b4 \ubbf8\uc2dd \ud0d0\ud5d8",
      ja: "\u30d9\u30a4\u30a8\u30ea\u30a2\u30b0\u30eb\u30e1\u63a2\u691c",
      en: "Bay Area Gourmet Quest",
    },
    theme: "food",
    completedDate: "2026-02-07",
    duration: 110,
    distance: 2.3,
    puzzlesCollected: 4,
    puzzlesTotal: 6,
    pointsVisited: [
      {
        title: {
          ko: "\ud558\ucf54\ub2e4\ud14c \uc544\uce68 \uc2dc\uc7a5",
          ja: "\u51fd\u9928\u671d\u5e02",
          en: "Hakodate Morning Market",
        },
        visitedAt: "08:30",
      },
      {
        title: {
          ko: "\ub7ed\ud0a4 \ud53c\uc5d0\ub85c",
          ja: "\u30e9\u30c3\u30ad\u30fc\u30d4\u30a8\u30ed",
          en: "Lucky Pierrot",
        },
        visitedAt: "10:00",
      },
      {
        title: {
          ko: "\ud558\uc138\uac00\uc640 \ub77c\uba58",
          ja: "\u306f\u305b\u304c\u308f\u30e9\u30fc\u30e1\u30f3",
          en: "Hasegawa Ramen",
        },
        visitedAt: "12:15",
      },
    ],
    photos: 8,
  },
  {
    id: "trip-003",
    routeId: "route-002",
    routeTitle: {
      ko: "\ud558\ucf54\ub2e4\ud14c \uc5ed\uc0ac \ud37c\uc990",
      ja: "\u51fd\u9928\u6b74\u53f2\u30d1\u30ba\u30eb",
      en: "Hakodate History Puzzle",
    },
    theme: "history",
    completedDate: "2026-02-05",
    duration: 135,
    distance: 2.9,
    puzzlesCollected: 6,
    puzzlesTotal: 6,
    pointsVisited: [
      {
        title: {
          ko: "\uad6c \ud558\ucf54\ub2e4\ud14c \uad6c\uccad",
          ja: "\u65e7\u51fd\u9928\u533a\u5f79\u6240",
          en: "Old Hakodate Ward Office",
        },
        visitedAt: "13:00",
      },
      {
        title: {
          ko: "\ubaa8\ud1a0\ub9c8\uce58 \uacf5\uc6d0",
          ja: "\u5143\u753a\u516c\u5712",
          en: "Motomachi Park",
        },
        visitedAt: "14:20",
      },
    ],
    photos: 15,
  },
]
