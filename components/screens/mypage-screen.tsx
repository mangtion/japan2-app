"use client"

import { useState } from "react"
import {
  Settings,
  ChevronRight,
  Footprints,
  BookOpen,
  Shield,
  Utensils,
  Package,
  Receipt,
  HelpCircle,
  Compass,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Camera,
  Upload,
  Lock,
  Puzzle,
  Calendar,
  Clock,
  MapPin,
  ImageIcon,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  currentUser,
  userStats,
  userBadges,
  activeDelivery,
  userReceipts,
  storyPoints,
  storyRoutes,
  travelHistory,
} from "@/lib/mock-data"
import type { TravelRecord } from "@/lib/mock-data"
import { t } from "@/lib/i18n"
import { useLanguage } from "@/app/page"

const badgeIcons: Record<string, typeof Footprints> = {
  footprints: Footprints,
  "book-open": BookOpen,
  shield: Shield,
  puzzle: Puzzle,
  utensils: Utensils,
}

const THEME_ICONS: Record<string, string> = {
  mystery: "\ud83d\udd0d",
  history: "\ud83c\udfdb\ufe0f",
  food: "\ud83c\udf5c",
  nature: "\ud83c\udf3f",
  culture: "\ud83c\udfad",
  puzzle: "\ud83e\udde9",
}

type SubScreen = "main" | "discounts" | "receipt" | "travelHistory" | "tripDetail"

export function MypageScreen() {
  const { lang } = useLanguage()
  const [subScreen, setSubScreen] = useState<SubScreen>("main")
  const [selectedTrip, setSelectedTrip] = useState<TravelRecord | null>(null)

  // Trip Detail Screen
  if (subScreen === "tripDetail" && selectedTrip) {
    const pct = (selectedTrip.puzzlesCollected / Math.max(selectedTrip.puzzlesTotal, 1)) * 100
    const puzzleGrid = Array.from({ length: selectedTrip.puzzlesTotal }, (_, i) => i < selectedTrip.puzzlesCollected)

    return (
      <div className="flex flex-col gap-5 px-4 pb-24 pt-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => { setSubScreen("travelHistory"); setSelectedTrip(null) }}
            className="text-foreground"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-base font-bold text-foreground">
            {selectedTrip.routeTitle[lang]}
          </h1>
        </div>

        {/* Trip Summary Card */}
        <Card className="overflow-hidden border-none shadow-sm">
          <div className="relative h-28 bg-gradient-to-br from-primary/15 via-primary/8 to-secondary/10">
            <div className="absolute inset-0 flex items-center justify-center text-5xl opacity-20">
              {THEME_ICONS[selectedTrip.theme]}
            </div>
            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
              <Badge className="bg-card/90 text-foreground shadow-sm backdrop-blur">
                <span className="mr-1">{THEME_ICONS[selectedTrip.theme]}</span>
                {t(selectedTrip.theme as Parameters<typeof t>[0], lang)}
              </Badge>
              <span className="text-xs font-medium text-foreground/80">{selectedTrip.completedDate}</span>
            </div>
          </div>
          <CardContent className="p-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="flex flex-col items-center">
                <Clock className="mb-1 h-4 w-4 text-primary" />
                <span className="text-sm font-bold text-foreground">{selectedTrip.duration}{t("minutes", lang)}</span>
                <span className="text-[10px] text-muted-foreground">{t("duration2", lang)}</span>
              </div>
              <div className="flex flex-col items-center">
                <MapPin className="mb-1 h-4 w-4 text-secondary" />
                <span className="text-sm font-bold text-foreground">{selectedTrip.distance}km</span>
                <span className="text-[10px] text-muted-foreground">{t("walkedDistance", lang)}</span>
              </div>
              <div className="flex flex-col items-center">
                <ImageIcon className="mb-1 h-4 w-4 text-accent" />
                <span className="text-sm font-bold text-foreground">{selectedTrip.photos}</span>
                <span className="text-[10px] text-muted-foreground">
                  {lang === "ko" ? "\uc0ac\uc9c4" : lang === "ja" ? "\u5199\u771f" : "Photos"}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Puzzle Progress */}
        <Card className="border-none shadow-sm">
          <CardContent className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Puzzle className="h-4 w-4 text-primary" />
                {t("puzzleStatus", lang)}
              </h3>
              <span className="text-xs font-semibold text-primary">
                {selectedTrip.puzzlesCollected}/{selectedTrip.puzzlesTotal}
              </span>
            </div>
            <Progress value={pct} className="mb-3 h-2" />
            <div className="grid grid-cols-4 gap-2">
              {puzzleGrid.map((collected, idx) => (
                <div
                  key={`pz-${idx}`}
                  className={`flex h-16 items-center justify-center rounded-xl border-2 transition-all ${
                    collected
                      ? "border-primary/30 bg-primary/10"
                      : "border-dashed border-border bg-muted/30"
                  }`}
                >
                  {collected ? (
                    <Puzzle className="h-6 w-6 text-primary" />
                  ) : (
                    <Lock className="h-4 w-4 text-muted-foreground/40" />
                  )}
                </div>
              ))}
            </div>
            {selectedTrip.puzzlesCollected === selectedTrip.puzzlesTotal && (
              <div className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-secondary/10 py-2">
                <CheckCircle2 className="h-4 w-4 text-secondary" />
                <span className="text-xs font-semibold text-secondary">
                  {lang === "ko" ? "\ud37c\uc990 \uc644\uc131!" : lang === "ja" ? "\u30d1\u30ba\u30eb\u5b8c\u6210\uff01" : "Puzzle Complete!"}
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Story Timeline */}
        <Card className="border-none shadow-sm">
          <CardContent className="p-4">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
              <Compass className="h-4 w-4 text-secondary" />
              {t("storyPoints", lang)}
            </h3>
            <div className="flex flex-col">
              {selectedTrip.pointsVisited.map((point, index) => (
                <div key={`visit-${index}`} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    {index < selectedTrip.pointsVisited.length - 1 && (
                      <div className="h-8 w-0.5 bg-primary/20" />
                    )}
                  </div>
                  <div className="pb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-medium text-muted-foreground">{point.visitedAt}</span>
                    </div>
                    <span className="text-sm font-medium text-foreground">{point.title[lang]}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Travel History Screen
  if (subScreen === "travelHistory") {
    const totalTime = travelHistory.reduce((acc, trip) => acc + trip.duration, 0)
    const totalDist = travelHistory.reduce((acc, trip) => acc + trip.distance, 0)
    const totalPlaces = travelHistory.reduce((acc, trip) => acc + trip.pointsVisited.length, 0)

    return (
      <div className="flex flex-col gap-5 px-4 pb-24 pt-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSubScreen("main")}
            className="text-foreground"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-base font-bold text-foreground">
            {t("travelHistoryTitle", lang)}
          </h1>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="border-none shadow-sm">
            <CardContent className="flex flex-col items-center p-3">
              <span className="text-lg font-bold text-primary">{travelHistory.length}</span>
              <span className="text-[10px] text-muted-foreground">{t("totalTrips", lang)}</span>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardContent className="flex flex-col items-center p-3">
              <span className="text-lg font-bold text-secondary">{Math.round(totalTime / 60)}{t("hours", lang)}</span>
              <span className="text-[10px] text-muted-foreground">{t("totalTime", lang)}</span>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardContent className="flex flex-col items-center p-3">
              <span className="text-lg font-bold text-accent">{totalPlaces}</span>
              <span className="text-[10px] text-muted-foreground">{t("placesVisited", lang)}</span>
            </CardContent>
          </Card>
        </div>

        {/* Overall Distance */}
        <Card className="border-none bg-primary/5 shadow-sm">
          <CardContent className="flex items-center gap-3 p-4">
            <Footprints className="h-5 w-5 text-primary" />
            <div className="flex-1">
              <span className="text-xs text-muted-foreground">{t("totalWalked", lang)}</span>
              <p className="text-lg font-bold text-foreground">{totalDist.toFixed(1)} km</p>
            </div>
          </CardContent>
        </Card>

        {/* Trip Cards */}
        {travelHistory.length === 0 ? (
          <Card className="border-none shadow-sm">
            <CardContent className="flex flex-col items-center gap-3 p-8">
              <Compass className="h-10 w-10 text-muted-foreground/30" />
              <p className="text-sm text-muted-foreground">{t("travelHistoryEmpty", lang)}</p>
            </CardContent>
          </Card>
        ) : (
          <div className="flex flex-col gap-3">
            {travelHistory.map((trip) => {
              const pct = (trip.puzzlesCollected / Math.max(trip.puzzlesTotal, 1)) * 100
              return (
                <Card
                  key={trip.id}
                  className="cursor-pointer border-none shadow-sm transition-shadow hover:shadow-md"
                  onClick={() => { setSelectedTrip(trip); setSubScreen("tripDetail") }}
                >
                  <CardContent className="p-4">
                    <div className="mb-2 flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted text-lg">
                        {THEME_ICONS[trip.theme]}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-foreground">{trip.routeTitle[lang]}</h3>
                        <div className="mt-0.5 flex items-center gap-2 text-[10px] text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          <span>{trip.completedDate}</span>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </div>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{trip.duration}{t("minutes", lang)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span>{trip.distance}km</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Puzzle className="h-3 w-3" />
                        <span>{trip.puzzlesCollected}/{trip.puzzlesTotal}</span>
                      </div>
                    </div>

                    {/* Mini puzzle progress bar */}
                    <div className="mt-2.5">
                      <Progress value={pct} className="h-1.5" />
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  // Receipt Upload Screen
  if (subScreen === "receipt") {
    return (
      <div className="flex flex-col gap-5 px-4 pb-24 pt-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSubScreen("discounts")}
            className="text-foreground"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-base font-bold text-foreground">
            {t("receiptManage", lang)}
          </h1>
        </div>

        <Card className="border-none shadow-sm">
          <CardContent className="p-6">
            <div className="flex flex-col items-center gap-4 rounded-2xl border-2 border-dashed border-border p-8">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <Camera className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">
                {lang === "ko"
                  ? "\uc601\uc218\uc99d \uc0ac\uc9c4\uc744 \uc5c5\ub85c\ub4dc\ud558\uc138\uc694"
                  : lang === "ja"
                    ? "\u30ec\u30b7\u30fc\u30c8\u306e\u5199\u771f\u3092\u30a2\u30c3\u30d7\u30ed\u30fc\u30c9"
                    : "Upload receipt photo"}
              </p>
              <div className="flex gap-3">
                <Button
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Camera className="mr-1.5 h-3.5 w-3.5" />
                  {lang === "ko"
                    ? "\uc0ac\uc9c4 \ucd2c\uc601"
                    : lang === "ja"
                      ? "\u5199\u771f\u64ae\u5f71"
                      : "Take Photo"}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="bg-transparent text-foreground"
                >
                  <Upload className="mr-1.5 h-3.5 w-3.5" />
                  {lang === "ko"
                    ? "\uac24\ub7ec\ub9ac"
                    : lang === "ja"
                      ? "\u30ae\u30e3\u30e9\u30ea\u30fc"
                      : "Gallery"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardContent className="flex flex-col gap-2 p-4">
            <h3 className="text-sm font-semibold text-foreground">
              {lang === "ko"
                ? "\uc8fc\uc758\uc0ac\ud56d"
                : lang === "ja"
                  ? "\u6ce8\u610f\u4e8b\u9805"
                  : "Notes"}
            </h3>
            {[
              {
                ko: "\ub2f9\uc77c \uc601\uc218\uc99d\ub9cc \uac00\ub2a5\ud569\ub2c8\ub2e4",
                ja: "\u5f53\u65e5\u306e\u30ec\u30b7\u30fc\u30c8\u306e\u307f\u6709\u52b9\u3067\u3059",
                en: "Only same-day receipts accepted",
              },
              {
                ko: "\uac00\uac8c \uc774\ub984\uacfc \uae08\uc561\uc774 \uba85\ud655\ud788 \ubcf4\uc5ec\uc57c \ud569\ub2c8\ub2e4",
                ja: "\u5e97\u540d\u3068\u91d1\u984d\u304c\u660e\u78ba\u306b\u898b\u3048\u308b\u5fc5\u8981\u304c\u3042\u308a\u307e\u3059",
                en: "Store name and amount must be visible",
              },
              {
                ko: "\uc640\uce74\ub9c8\uce20 \uc9c0\uc5ed \ud55c\uc815\uc785\ub2c8\ub2e4",
                ja: "\u82e5\u677e\u30a8\u30ea\u30a2\u9650\u5b9a\u3067\u3059",
                en: "Wakamatsu area only",
              },
            ].map((note, idx) => (
              <div
                key={`note-${idx}`}
                className="flex items-start gap-2 text-xs text-muted-foreground"
              >
                <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" />
                <span>{note[lang]}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {userReceipts.length > 0 && (
          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">
              {lang === "ko"
                ? "\uc5c5\ub85c\ub4dc\ub41c \uc601\uc218\uc99d"
                : lang === "ja"
                  ? "\u30a2\u30c3\u30d7\u30ed\u30fc\u30c9\u6e08\u307f\u30ec\u30b7\u30fc\u30c8"
                  : "Uploaded Receipts"}
            </h3>
            {userReceipts.map((receipt) => (
              <Card key={receipt.id} className="border-none shadow-sm">
                <CardContent className="flex items-center justify-between p-4">
                  <div>
                    <h4 className="text-sm font-medium text-foreground">
                      {receipt.storeName}
                    </h4>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {receipt.amount.toLocaleString()}
                      {t("yen", lang)} | {receipt.date}
                    </p>
                  </div>
                  <Badge className="bg-secondary text-secondary-foreground">
                    {receipt.discountRate}% {t("discount", lang)}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    )
  }

  // Discounts Screen
  if (subScreen === "discounts") {
    const wakamatsuPoints = storyPoints.filter((p) => p.region === "\uc640\uce74\ub9c8\uce20")
    const unlockedWakamatsu = wakamatsuPoints.filter((p) => p.isUnlocked)

    return (
      <div className="flex flex-col gap-5 px-4 pb-24 pt-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSubScreen("main")}
            className="text-foreground"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-base font-bold text-foreground">
            {t("discountStatus", lang)}
          </h1>
        </div>

        <Card className="border-none shadow-sm">
          <CardContent className="flex flex-col gap-4 p-4">
            <h3 className="text-sm font-semibold text-foreground">
              {t("storyDiscount", lang)}
            </h3>

            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-foreground">
                  {lang === "ko"
                    ? "\uc640\uce74\ub9c8\uce20 \uc9c0\uc5ed"
                    : lang === "ja"
                      ? "\u82e5\u677e\u30a8\u30ea\u30a2"
                      : "Wakamatsu Area"}
                </span>
                <span className="font-medium text-primary">
                  {unlockedWakamatsu.length}/{wakamatsuPoints.length}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                {wakamatsuPoints.map((point) => (
                  <div
                    key={point.id}
                    className="flex items-center gap-2 text-sm"
                  >
                    {point.isUnlocked ? (
                      <CheckCircle2 className="h-4 w-4 text-secondary" />
                    ) : (
                      <Lock className="h-4 w-4 text-muted-foreground" />
                    )}
                    <span
                      className={
                        point.isUnlocked
                          ? "text-foreground"
                          : "text-muted-foreground"
                      }
                    >
                      {point.title[lang]}
                    </span>
                    {point.isUnlocked && (
                      <Badge variant="outline" className="ml-auto text-[10px]">
                        10%
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardContent className="flex flex-col gap-4 p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-foreground">
                {t("receiptDiscount", lang)}
              </h3>
              <Button
                size="sm"
                variant="outline"
                className="bg-transparent text-xs text-foreground"
                onClick={() => setSubScreen("receipt")}
              >
                {lang === "ko"
                  ? "\uc0c8 \uc601\uc218\uc99d \ucd94\uac00"
                  : lang === "ja"
                    ? "\u65b0\u3057\u3044\u30ec\u30b7\u30fc\u30c8\u8ffd\u52a0"
                    : "Add New Receipt"}
              </Button>
            </div>

            {userReceipts.map((receipt) => (
              <Card key={receipt.id} className="border-none bg-muted/50">
                <CardContent className="flex items-center justify-between p-3">
                  <div>
                    <h4 className="text-sm font-medium text-foreground">
                      {receipt.storeName}
                    </h4>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {receipt.amount.toLocaleString()}
                      {t("yen", lang)}
                    </p>
                  </div>
                  <Badge className="bg-secondary text-secondary-foreground">
                    {receipt.discountRate}%
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </CardContent>
        </Card>
      </div>
    )
  }

  // Main MyPage
  return (
    <div className="flex flex-col gap-5 px-4 pb-24 pt-4">
      <header className="flex items-center justify-between">
        <h1 className="text-lg font-bold text-foreground">
          {t("myPage", lang)}
        </h1>
        <button type="button" className="text-muted-foreground">
          <Settings className="h-5 w-5" />
        </button>
      </header>

      {/* Profile */}
      <Card className="border-none shadow-sm">
        <CardContent className="flex items-center gap-4 p-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
            <span className="text-xl font-bold text-primary">
              {currentUser.name.charAt(0)}
            </span>
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-foreground">
              {currentUser.name}
            </h2>
            <p className="text-xs text-muted-foreground">
              {currentUser.email}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="bg-transparent text-xs text-foreground"
          >
            {t("editProfile", lang)}
          </Button>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="border-none shadow-sm">
          <CardContent className="flex flex-col items-center p-4">
            <span className="text-2xl font-bold text-primary">
              {userStats.totalRoutes}
            </span>
            <span className="mt-0.5 text-xs text-muted-foreground">
              {t("completedRoutes", lang)}
            </span>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="flex flex-col items-center p-4">
            <span className="text-2xl font-bold text-secondary">
              {userStats.totalStories}
            </span>
            <span className="mt-0.5 text-xs text-muted-foreground">
              {t("collectedStories", lang)}
            </span>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="flex flex-col items-center p-4">
            <span className="text-2xl font-bold text-accent">
              {userStats.totalPuzzles}
            </span>
            <span className="mt-0.5 text-xs text-muted-foreground">
              {t("puzzles", lang)}
            </span>
          </CardContent>
        </Card>
      </div>

      {/* Story Progress Overview */}
      <section>
        <h3 className="mb-3 text-sm font-semibold text-foreground">
          {t("progress", lang)}
        </h3>
        <div className="flex flex-col gap-2">
          {storyRoutes.slice(0, 3).map((route) => {
            const pts = storyPoints.filter((p) => p.routeId === route.id)
            const unlocked = pts.filter((p) => p.isUnlocked).length
            return (
              <Card key={route.id} className="border-none shadow-sm">
                <CardContent className="p-3">
                  <div className="mb-1.5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{THEME_ICONS[route.theme]}</span>
                      <span className="text-xs font-medium text-foreground">
                        {route.title[lang]}
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold text-primary">
                      {unlocked}/{route.spotCount}
                    </span>
                  </div>
                  <Progress
                    value={
                      (unlocked / Math.max(route.spotCount, 1)) * 100
                    }
                    className="h-1.5"
                  />
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Recent Delivery */}
      <section>
        <h3 className="mb-3 text-sm font-semibold text-foreground">
          {t("recentDelivery", lang)}
        </h3>
        <Card className="border-none shadow-sm">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Package className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-medium text-foreground">
                {activeDelivery.originHubName} {"->"}
                {activeDelivery.destinationHubName}
              </h4>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {activeDelivery.pricing.finalPrice.toLocaleString()}
                {t("yen", lang)}
              </p>
            </div>
            <Badge
              variant="secondary"
              className="bg-primary/10 text-[10px] text-primary"
            >
              {t("inTransit", lang)}
            </Badge>
          </CardContent>
        </Card>
      </section>

      {/* Badges */}
      <section>
        <h3 className="mb-3 text-sm font-semibold text-foreground">
          {t("earnedBadges", lang)}
        </h3>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {userBadges.map((badge) => {
            const BadgeIcon = badgeIcons[badge.icon] || Compass
            return (
              <div
                key={badge.id}
                className={`flex shrink-0 flex-col items-center gap-1.5 rounded-xl p-3 ${
                  badge.isEarned ? "bg-primary/5" : "bg-muted/50 opacity-50"
                }`}
                style={{ minWidth: "80px" }}
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${
                    badge.isEarned
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  <BadgeIcon className="h-5 w-5" />
                </div>
                <span className="text-center text-[10px] font-medium text-foreground">
                  {badge.name[lang]}
                </span>
              </div>
            )
          })}
        </div>
      </section>

      {/* Menu Items */}
      <section className="flex flex-col gap-1">
        <button
          type="button"
          className="flex items-center justify-between rounded-xl px-4 py-3.5 transition-colors hover:bg-muted"
          onClick={() => setSubScreen("travelHistory")}
        >
          <div className="flex items-center gap-3">
            <Compass className="h-4 w-4 text-secondary" />
            <span className="text-sm font-medium text-foreground">
              {t("travelHistory", lang)}
            </span>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </button>

        <button
          type="button"
          className="flex items-center justify-between rounded-xl px-4 py-3.5 transition-colors hover:bg-muted"
          onClick={() => setSubScreen("discounts")}
        >
          <div className="flex items-center gap-3">
            <Receipt className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">
              {t("discountStatus", lang)}
            </span>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </button>

        <button
          type="button"
          className="flex items-center justify-between rounded-xl px-4 py-3.5 transition-colors hover:bg-muted"
          onClick={() => setSubScreen("receipt")}
        >
          <div className="flex items-center gap-3">
            <Camera className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-foreground">
              {t("receiptManage", lang)}
            </span>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </button>

        <button
          type="button"
          className="flex items-center justify-between rounded-xl px-4 py-3.5 transition-colors hover:bg-muted"
        >
          <div className="flex items-center gap-3">
            <Settings className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">
              {t("settings", lang)}
            </span>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </button>

        <button
          type="button"
          className="flex items-center justify-between rounded-xl px-4 py-3.5 transition-colors hover:bg-muted"
        >
          <div className="flex items-center gap-3">
            <HelpCircle className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">
              {t("help", lang)}
            </span>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </button>
      </section>
    </div>
  )
}
