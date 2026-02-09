"use client"

import { useState } from "react"
import Image from "next/image"
import {
  Package,
  Compass,
  ChevronRight,
  MapPin,
  Clock,
  Sparkles,
  Globe,
  Puzzle,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  activeDelivery,
  storyRoutes,
  currentUser,
  userStats,
  storyPoints,
} from "@/lib/mock-data"
import { t, translations } from "@/lib/i18n"
import type { Language } from "@/lib/i18n"
import type { TabType } from "@/lib/types"
import { useLanguage } from "@/app/page"

import { createPortal } from "react-dom"

import { useRef} from "react"


interface HomeScreenProps {
  onTabChange: (tab: TabType) => void
  onViewTracking: () => void
  onViewRoute: (routeId: string) => void
}

const LANG_OPTIONS: { code: Language; flag: string; label: string }[] = [
  { code: "ko", flag: "KO", label: "\ud55c\uad6d\uc5b4" },
  { code: "ja", flag: "JP", label: "\u65e5\u672c\u8a9e" },
  { code: "en", flag: "EN", label: "English" },
]

const THEME_ICONS: Record<string, string> = {
  mystery: "\ud83d\udd0d",
  history: "\ud83c\udfdb\ufe0f",
  food: "\ud83c\udf5c",
  nature: "\ud83c\udf3f",
  culture: "\ud83c\udfad",
  puzzle: "\ud83e\udde9",
}

export function HomeScreen({
  onTabChange,
  onViewTracking,
  onViewRoute,
}: HomeScreenProps) {
  const { lang, setLang } = useLanguage()
  const delivery = activeDelivery
  const [showLangPicker, setShowLangPicker] = useState(false)

const buttonRef = useRef<HTMLButtonElement | null>(null)
const [buttonPosition, setButtonPosition] = useState({
  top: 0,
  left: 0,
  bottom: 0,
})

  const greetFn = translations.greeting[lang]
  const greetingText =
    typeof greetFn === "function"
      ? (greetFn as (name: string) => string)(currentUser.name)
      : ""

  // Get top recommended routes
  const topRoutes = storyRoutes.slice(0, 3)

  return (
    <div className="flex flex-col pb-24">
      {/* Hero Header with Strawberry theme */}
      <div className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-primary/5 to-background px-4 pb-6 pt-4">
        {/* Decorative strawberry dots */}
        <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/5" />
        <div className="pointer-events-none absolute -left-3 top-12 h-16 w-16 rounded-full bg-primary/5" />
        <div className="pointer-events-none absolute right-10 top-24 h-8 w-8 rounded-full bg-primary/8" />

        {/* Top bar */}
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="relative h-10 w-10 overflow-hidden rounded-2xl border-2 border-primary/20 shadow-sm">
              <Image
                src="/images/straverly-logo.jpg"
                alt="STRAVERLY"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-foreground">
                {t("appName", lang)}
              </h1>
              <p className="text-[10px] text-muted-foreground">
                {t("appTagline", lang)}
              </p>
            </div>
          </div>

          {/* Language Switcher */}
<div className="relative inline-block">
  <button
    ref={buttonRef}
    type="button"
    onClick={() => {
      if (buttonRef.current) {
        const rect = buttonRef.current.getBoundingClientRect()
        setButtonPosition({
          top: rect.top,
          left: rect.left,
          bottom: rect.bottom,
        })
      }
      setShowLangPicker(!showLangPicker)
    }}
    className="flex items-center gap-1.5 rounded-full border border-primary/20 bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-sm hover:bg-primary/5"
  >
    <Globe className="h-3.5 w-3.5 text-primary" />
    {LANG_OPTIONS.find((l) => l.code === lang)?.flag}
  </button>

  {showLangPicker &&
    createPortal(
      <>
        {/* 외부 클릭 영역 */}
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowLangPicker(false)}
        />
        {/* 드롭다운 */}
        <div
          className="absolute z-50 flex flex-col overflow-hidden rounded-xl border border-primary/15 bg-card shadow-lg"
          style={{
            top: buttonPosition.bottom + 4, // 버튼 바로 아래 + 약간 여유
            left: buttonPosition.left,
            minWidth: buttonRef.current?.offsetWidth, // 버튼 너비와 맞춤
          }}
        >
          {LANG_OPTIONS.map((option) => (
            <button
              key={option.code}
              type="button"
              onClick={() => {
                setLang(option.code)
                setShowLangPicker(false)
              }}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-medium transition-colors hover:bg-primary/5 ${
                lang === option.code
                  ? "bg-primary/5 text-primary"
                  : "text-foreground"
              }`}
            >
              <span className="font-semibold">{option.flag}</span>
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      </>,
      document.body
    )}
</div>

        </div>


      </div>

      <div className="flex flex-col gap-5 px-4 pt-4">
        {/* Quick Actions - prettier cards */}
        <section>
          <h2 className="mb-3 text-sm font-semibold text-foreground">
            {t("quickActions", lang)}
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="relative flex h-auto flex-col items-center gap-2 overflow-hidden rounded-2xl border-primary/15 bg-card p-5 text-foreground shadow-sm transition-all hover:border-primary/30 hover:shadow-md"
              onClick={() => onTabChange("delivery")}
            >
              <div className="absolute -right-2 -top-2 h-12 w-12 rounded-full bg-primary/5" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
                <Package className="h-5 w-5 text-primary" />
              </div>
              <span className="relative text-sm font-medium">
                {t("luggageDelivery", lang)}
              </span>
            </Button>
            <Button
              variant="outline"
              className="relative flex h-auto flex-col items-center gap-2 overflow-hidden rounded-2xl border-secondary/15 bg-card p-5 text-foreground shadow-sm transition-all hover:border-secondary/30 hover:shadow-md"
              onClick={() => onTabChange("explore")}
            >
              <div className="absolute -right-2 -top-2 h-12 w-12 rounded-full bg-secondary/5" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/10">
                <Compass className="h-5 w-5 text-secondary" />
              </div>
              <span className="relative text-sm font-medium">
                {t("explore", lang)}
              </span>
            </Button>
          </div>
        </section>

        {/* Active Delivery */}
        {delivery.status !== "received" && (
          <section>
            <div className="mb-3 flex items-center gap-2">
              <Package className="h-4 w-4 text-primary" />
              <h2 className="text-sm font-semibold text-foreground">
                {t("activeDelivery", lang)}
              </h2>
            </div>
            <Card
              className="cursor-pointer overflow-hidden border-none shadow-sm transition-shadow hover:shadow-md"
              onClick={onViewTracking}
            >
              <div className="h-1 bg-gradient-to-r from-primary via-primary/60 to-transparent" />
              <CardContent className="p-4">
                <div className="mb-3 flex items-center justify-between">
                  <Badge
                    variant="secondary"
                    className="bg-primary/10 text-primary"
                  >
                    {t("inTransit", lang)}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {delivery.id}
                  </span>
                </div>
                <div className="mb-3 flex items-center gap-2 text-sm text-foreground">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  <span>{delivery.originHubName}</span>
                  <ChevronRight className="h-3 w-3 text-muted-foreground" />
                  <span>{delivery.destinationHubName}</span>
                </div>
                <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>{t("estimatedArrival", lang)}</span>
                </div>
                <Progress value={65} className="h-1.5" />
                <div className="mt-3 flex items-center justify-end gap-1 text-xs font-medium text-primary">
                  <span>{t("track", lang)}</span>
                  <ChevronRight className="h-3 w-3" />
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        {/* Today's Recommended */}
        {topRoutes[0] && (
          <section>
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent" />
              <h2 className="text-sm font-semibold text-foreground">
                {t("todayRecommended", lang)}
              </h2>
            </div>
            <Card
              className="cursor-pointer overflow-hidden border-none shadow-sm transition-shadow hover:shadow-md"
              onClick={() => onViewRoute(topRoutes[0].id)}
            >
              <div className="relative h-40 bg-gradient-to-br from-primary/15 via-primary/8 to-secondary/10">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative h-24 w-24 overflow-hidden rounded-3xl border-2 border-primary/10 shadow-lg">
                    <Image
                      src="/images/straverly-logo.jpg"
                      alt="Route"
                      fill
                      className="object-cover opacity-50"
                    />
                  </div>
                </div>
                <div className="absolute left-3 top-3">
                  <Badge className="bg-card/90 text-foreground shadow-sm backdrop-blur">
                    <span className="mr-1">{THEME_ICONS[topRoutes[0].theme]}</span>
                    {t(topRoutes[0].theme as keyof typeof translations, lang)}
                  </Badge>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-card to-transparent p-4 pt-8">
                  <h3 className="font-semibold text-foreground">
                    {topRoutes[0].title[lang]}
                  </h3>
                </div>
              </div>
              <CardContent className="p-4 pt-2">
                <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
                  {topRoutes[0].description[lang]}
                </p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>
                      {topRoutes[0].duration}
                      {t("minutes", lang)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span>{topRoutes[0].distance}km</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Puzzle className="h-3 w-3" />
                    <span>
                      {topRoutes[0].spotCount}
                      {t("spots", lang)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        {/* Story Progress Overview */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Puzzle className="h-4 w-4 text-primary" />
              <h2 className="text-sm font-semibold text-foreground">
                {t("progress", lang)}
              </h2>
            </div>
            <button
              type="button"
              className="text-xs font-medium text-primary"
              onClick={() => onTabChange("explore")}
            >
              {t("more", lang)}
            </button>
          </div>
          <div className="flex flex-col gap-2.5">
            {storyRoutes.slice(0, 4).map((route) => {
              const pts = storyPoints.filter((p) => p.routeId === route.id)
              const unlocked = pts.filter((p) => p.isUnlocked).length
              const pct = (unlocked / Math.max(route.spotCount, 1)) * 100
              return (
                <Card
                  key={route.id}
                  className="cursor-pointer border-none shadow-sm transition-shadow hover:shadow-md"
                  onClick={() => onViewRoute(route.id)}
                >
                  <CardContent className="flex items-center gap-3 p-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted text-base">
                      {THEME_ICONS[route.theme]}
                    </div>
                    <div className="flex-1">
                      <div className="mb-1 flex items-center justify-between">
                        <span className="text-xs font-medium text-foreground">
                          {route.title[lang]}
                        </span>
                        <span className="text-[10px] font-semibold text-primary">
                          {unlocked}/{route.spotCount}
                        </span>
                      </div>
                      <Progress value={pct} className="h-1.5" />
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Popular Routes */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">
              {t("popularRoutes", lang)}
            </h2>
            <button
              type="button"
              className="text-xs font-medium text-primary"
              onClick={() => onTabChange("explore")}
            >
              {t("more", lang)}
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {storyRoutes.slice(1, 5).map((route) => (
              <Card
                key={route.id}
                className="w-44 shrink-0 cursor-pointer border-none shadow-sm transition-shadow hover:shadow-md"
                onClick={() => onViewRoute(route.id)}
              >
                <div className="relative h-24 bg-gradient-to-br from-muted to-muted/50">
                  <div className="absolute inset-0 flex items-center justify-center text-3xl opacity-30">
                    {THEME_ICONS[route.theme]}
                  </div>
                  <div className="absolute left-2 top-2">
                    <Badge
                      variant="outline"
                      className="border-none bg-card/80 text-[9px] text-foreground backdrop-blur"
                    >
                      {t(route.theme as keyof typeof translations, lang)}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-3">
                  <h3 className="mb-1 text-xs font-semibold text-foreground">
                    {route.title[lang]}
                  </h3>
                  <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                    <span>
                      {route.duration}
                      {t("minutes", lang)}
                    </span>
                    <span>{route.distance}km</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
