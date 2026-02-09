import type { Language } from "./i18n"

export interface User {
  id: string
  email: string
  name: string
  profileImage?: string
  language: Language
  phone?: string
}

export interface DeliveryHub {
  id: string
  name: { ko: string; ja: string; en: string }
  location: { latitude: number; longitude: number; address: string }
  operatingHours: { open: string; close: string }
  capacity: { total: number; small: number; medium: number; large: number }
  hourlyAvailability: HourlyAvailability[]
  storyRegion: string
}

export interface HourlyAvailability {
  hour: number // 9, 10, 11, ...
  date: string
  available: number
  total: number
  status: "available" | "limited" | "full"
}

export interface LuggageItem {
  number: number
  size: "small" | "medium" | "large"
  weight: number
  barcode: string
  specialNote?: string
}

export interface DeliveryBooking {
  id: string
  userId: string
  originHubId: string
  originHubName: string
  destinationHubId: string
  destinationHubName: string
  reservedDate: string
  reservedHour: number
  scheduledDeliveryTime: string
  actualDeliveryTime?: string
  luggage: LuggageItem[]
  totalItems: number
  status:
    | "reserved"
    | "checked_in"
    | "in_transit"
    | "arrived"
    | "received"
    | "cancelled"
  currentLocation?: { latitude: number; longitude: number; timestamp: string }
  tramLine?: string
  lockerNumber?: string
  masterQrCode: string
  barcodes: string[]
  pricing: {
    basePrice: number
    distanceFee: number
    weightFee: number
    subtotal: number
    discounts: { story: number; receipt: number; total: number }
    finalPrice: number
  }
  paymentStatus: "pending" | "completed" | "refunded"
  createdAt: string
}

export interface StoryRoute {
  id: string
  title: { ko: string; ja: string; en: string }
  description: { ko: string; ja: string; en: string }
  theme: "mystery" | "history" | "food" | "nature" | "culture" | "puzzle"
  difficulty: "easy" | "moderate" | "hard"
  duration: number
  distance: number
  spotCount: number
  coverImage: string
  region: string
}

export interface StoryPoint {
  id: string
  routeId: string
  sequenceNumber: number
  title: { ko: string; ja: string; en: string }
  location: { latitude: number; longitude: number }
  unlockRadius: number
  content: {
    text: { ko: string; ja: string; en: string }
    audioDuration?: number
    images: string[]
  }
  puzzlePiece: { imageUrl: string; position: { row: number; col: number } }
  region: string
  isUnlocked: boolean
}

export interface Receipt {
  id: string
  storeName: string
  amount: number
  date: string
  isVerified: boolean
  verificationStatus: "pending" | "approved" | "rejected"
  isUsed: boolean
  discountRate: number
}

export interface TrackingEvent {
  time: string
  status: { ko: string; ja: string; en: string }
  description: { ko: string; ja: string; en: string }
  icon: "check" | "tram" | "clock" | "smile"
  isCompleted: boolean
}

export interface Badge {
  id: string
  name: { ko: string; ja: string; en: string }
  description: { ko: string; ja: string; en: string }
  icon: string
  isEarned: boolean
}

export type TabType = "home" | "explore" | "delivery" | "mypage"
