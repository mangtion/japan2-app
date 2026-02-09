"use client"

import { useState } from "react"
import {
  Clock,
  MapPin,
  ChevronRight,
  Compass,
  Utensils,
  TreePine,
  Landmark,
  Lock,
  CheckCircle2,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Puzzle,
  ArrowLeft,
  Search,
  X,
  Users,
  Eye,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { storyRoutes, storyPoints, deliveryHubs } from "@/lib/mock-data"
import { t, translations } from "@/lib/i18n"
import type { StoryRoute, StoryPoint } from "@/lib/types"
import { useLanguage } from "@/app/page"

const themeIcons: Record<string, typeof Compass> = {
  mystery: Search,
  history: Landmark,
  food: Utensils,
  nature: TreePine,
  culture: Compass,
  puzzle: Puzzle,
}

const themeColors: Record<string, string> = {
  mystery: "bg-primary/10 text-primary",
  history: "bg-chart-5/10 text-chart-5",
  food: "bg-accent/10 text-accent",
  nature: "bg-secondary/10 text-secondary",
  culture: "bg-chart-4/10 text-chart-4",
  puzzle: "bg-primary/10 text-primary",
}

const themeBgGradients: Record<string, string> = {
  mystery: "from-primary/25 via-primary/10 to-muted",
  history: "from-chart-5/25 via-chart-5/10 to-muted",
  food: "from-accent/25 via-accent/10 to-muted",
  nature: "from-secondary/25 via-secondary/10 to-muted",
  culture: "from-chart-4/25 via-chart-4/10 to-muted",
  puzzle: "from-primary/25 via-primary/10 to-muted",
}

// Simulated live capacity for routes
function getRouteCapacity(routeId: string) {
  const capacities: Record<string, { current: number; max: number }> = {
    "route-001": { current: 24, max: 40 },
    "route-002": { current: 15, max: 30 },
    "route-003": { current: 28, max: 35 },
    "route-004": { current: 8, max: 25 },
    "route-005": { current: 12, max: 20 },
    "route-006": { current: 18, max: 30 },
  }
  return capacities[routeId] || { current: 10, max: 30 }
}

interface ExploreScreenProps {
  initialRouteId?: string | null
}

export function ExploreScreen({ initialRouteId }: ExploreScreenProps) {
  const { lang } = useLanguage()
  const [selectedRoute, setSelectedRoute] = useState<StoryRoute | null>(
    initialRouteId
      ? storyRoutes.find((r) => r.id === initialRouteId) || null
      : null,
  )
  const [selectedPoint, setSelectedPoint] = useState<StoryPoint | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [playbackProgress, setPlaybackProgress] = useState(0)
  const [playbackSpeed, setPlaybackSpeed] = useState(1)
  const [activeTheme, setActiveTheme] = useState("all")
  const [storyModalRoute, setStoryModalRoute] = useState<StoryRoute | null>(
    null,
  )

  const themeKeys = ["all", "mystery", "history", "food", "nature", "culture", "puzzle"] as const

  const filteredRoutes =
    activeTheme === "all"
      ? storyRoutes
      : storyRoutes.filter((r) => r.theme === activeTheme)

  const routePoints = selectedRoute
    ? storyPoints.filter((p) => p.routeId === selectedRoute.id)
    : []

  const unlockedCount = routePoints.filter((p) => p.isUnlocked).length
  const totalCount = selectedRoute?.spotCount || routePoints.length

  const difficultyLabels: Record<string, string> = {
    easy: t("easy", lang),
    moderate: t("moderate", lang),
    hard: t("hard", lang),
  }

  // Story click modal
  if (storyModalRoute) {
    const cap = getRouteCapacity(storyModalRoute.id)
    const modalPoints = storyPoints.filter(
      (p) => p.routeId === storyModalRoute.id,
    )
    const modalUnlocked = modalPoints.filter((p) => p.isUnlocked).length
    const modalTotal = storyModalRoute.spotCount

    return (
      <div className="flex flex-col pb-24">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-4 py-4">
          <button
            type="button"
            onClick={() => setStoryModalRoute(null)}
            className="text-foreground"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-base font-bold text-foreground">
            {t("storyDetail", lang)}
          </h1>
          <div className="w-5" />
        </div>

        {/* Cover */}
        <div
          className={`relative h-48 bg-gradient-to-br ${themeBgGradients[storyModalRoute.theme]}`}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            {(() => {
              const Icon = themeIcons[storyModalRoute.theme]
              return <Icon className="h-20 w-20 text-primary/15" />
            })()}
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/60 to-transparent p-4">
            <Badge className={themeColors[storyModalRoute.theme]}>
              {t(storyModalRoute.theme as keyof typeof translations, lang)}
            </Badge>
            <h2 className="mt-1 text-lg font-bold text-card">
              {storyModalRoute.title[lang]}
            </h2>
          </div>
        </div>

        <div className="flex flex-col gap-5 px-4 pt-5">
          {/* Description */}
          <p className="text-sm leading-relaxed text-muted-foreground">
            {storyModalRoute.description[lang]}
          </p>

          {/* Route Info */}
          <div className="grid grid-cols-3 gap-3">
            <Card className="border-none shadow-sm">
              <CardContent className="flex flex-col items-center p-3">
                <Clock className="mb-1 h-4 w-4 text-primary" />
                <span className="text-sm font-bold text-foreground">
                  {storyModalRoute.duration}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {t("minutes", lang)}
                </span>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm">
              <CardContent className="flex flex-col items-center p-3">
                <MapPin className="mb-1 h-4 w-4 text-secondary" />
                <span className="text-sm font-bold text-foreground">
                  {storyModalRoute.distance}km
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {t("totalDistance", lang)}
                </span>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm">
              <CardContent className="flex flex-col items-center p-3">
                <Puzzle className="mb-1 h-4 w-4 text-accent" />
                <span className="text-sm font-bold text-foreground">
                  {storyModalRoute.spotCount}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {t("puzzles", lang)}
                </span>
              </CardContent>
            </Card>
          </div>

          {/* Live Capacity */}
          <Card className="border-none bg-primary/5 shadow-sm">
            <CardContent className="p-4">
              <div className="mb-2 flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-foreground">
                  {t("liveCapacity", lang)}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Progress
                  value={(cap.current / cap.max) * 100}
                  className="h-2 flex-1"
                />
                <span className="text-xs font-semibold text-foreground">
                  {cap.current}/{cap.max}
                </span>
              </div>
              <span className="mt-1 text-[10px] text-muted-foreground">
                {cap.current < cap.max * 0.8
                  ? t("available", lang)
                  : t("limited", lang)}
              </span>
            </CardContent>
          </Card>

          {/* Story Progress Visual */}
          <Card className="border-none shadow-sm">
            <CardContent className="p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-semibold text-foreground">
                  {t("progress", lang)}
                </span>
                <span className="text-sm font-bold text-primary">
                  {modalUnlocked}/{modalTotal}
                </span>
              </div>
              <Progress
                value={(modalUnlocked / Math.max(modalTotal, 1)) * 100}
                className="mb-4 h-2.5"
              />

              {/* Puzzle Grid Visual */}
              <div className="mb-3 text-xs font-semibold text-foreground">
                {t("puzzleStatus", lang)}
              </div>
              <div className="grid grid-cols-4 gap-2">
                {Array.from({ length: modalTotal }).map((_, i) => {
                  const isCollected = i < modalUnlocked
                  return (
                    <div
                      key={`modal-puzzle-${storyModalRoute.id}-${i}`}
                      className={`flex aspect-square items-center justify-center rounded-xl transition-all ${
                        isCollected
                          ? "bg-primary/15 text-primary shadow-sm"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {isCollected ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : (
                        <Lock className="h-4 w-4" />
                      )}
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Story Points Preview */}
          {modalPoints.length > 0 && (
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold text-foreground">
                {t("storyPoints", lang)}
              </h3>
              {modalPoints.map((point) => (
                <div
                  key={point.id}
                  className={`flex items-center gap-3 rounded-xl p-3 ${
                    point.isUnlocked ? "bg-primary/5" : "bg-muted/50"
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      point.isUnlocked
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {point.isUnlocked ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Lock className="h-3 w-3" />
                    )}
                  </div>
                  <div className="flex-1">
                    <span className="text-sm font-medium text-foreground">
                      {point.title[lang]}
                    </span>
                    <p className="text-[10px] text-muted-foreground">
                      {point.isUnlocked
                        ? t("unlocked", lang)
                        : (translations.unlockNear[lang] as (m: number) => string)(point.unlockRadius)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <Button
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() => {
              setSelectedRoute(storyModalRoute)
              setStoryModalRoute(null)
            }}
          >
            {t("startRoute", lang)}
          </Button>
        </div>
      </div>
    )
  }

  // Story Point Detail View
  if (selectedPoint) {
    return (
      <div className="flex flex-col pb-24">
        <div className="flex items-center gap-3 px-4 py-4">
          <button
            type="button"
            onClick={() => setSelectedPoint(null)}
            className="text-foreground"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-base font-bold text-foreground">
            {selectedPoint.title[lang]}
          </h1>
        </div>

        <div
          className={`relative h-48 bg-gradient-to-br ${
            selectedRoute
              ? themeBgGradients[selectedRoute.theme]
              : "from-primary/20 via-primary/10 to-muted"
          }`}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <Landmark className="h-20 w-20 text-primary/15" />
          </div>
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <Badge className="bg-card/90 text-foreground backdrop-blur">
              {selectedPoint.sequenceNumber}/{totalCount}
            </Badge>
          </div>
        </div>

        {selectedPoint.content.audioDuration && (
          <Card className="relative z-10 mx-4 -mt-4 border-none shadow-md">
            <CardContent className="p-4">
              <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                <span>{t("audioGuide", lang)}</span>
                <span>
                  {Math.floor(selectedPoint.content.audioDuration / 60)}:
                  {String(selectedPoint.content.audioDuration % 60).padStart(
                    2,
                    "0",
                  )}
                </span>
              </div>
              <Slider
                value={[playbackProgress]}
                max={100}
                step={1}
                onValueChange={(v) => setPlaybackProgress(v[0])}
                className="mb-3"
              />
              <div className="flex items-center justify-center gap-6">
                <button
                  type="button"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <SkipBack className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground"
                >
                  {isPlaying ? (
                    <Pause className="h-5 w-5" />
                  ) : (
                    <Play className="ml-0.5 h-5 w-5" />
                  )}
                </button>
                <button
                  type="button"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <SkipForward className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-3 flex items-center justify-center gap-2">
                {[0.5, 1, 1.5, 2].map((speed) => (
                  <button
                    key={speed}
                    type="button"
                    onClick={() => setPlaybackSpeed(speed)}
                    className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                      playbackSpeed === speed
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {speed}x
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="px-4 pt-5">
          <h3 className="mb-3 text-sm font-semibold text-foreground">
            {t("story", lang)}
          </h3>
          <p className="text-sm leading-relaxed text-foreground/80">
            {selectedPoint.content.text[lang]}
          </p>
        </div>

        {/* Puzzle Piece */}
        <div className="px-4 pt-5">
          <Card className="border-none bg-primary/5 shadow-sm">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                <Puzzle className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground">
                  {t("puzzlePieceObtained", lang)}
                </h4>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {(translations.puzzleProgress[lang] as (a: number, b: number) => string)(
                    unlockedCount,
                    totalCount,
                  )}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Puzzle Grid */}
        <div className="px-4 pt-5">
          <h3 className="mb-3 text-sm font-semibold text-foreground">
            {t("puzzleStatus", lang)}
          </h3>
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: totalCount || 8 }).map((_, i) => {
              const isCollected = i < unlockedCount
              return (
                <div
                  key={`puzzle-detail-${i}`}
                  className={`flex aspect-square items-center justify-center rounded-xl transition-all ${
                    isCollected
                      ? "bg-primary/15 text-primary shadow-sm"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {isCollected ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <Lock className="h-4 w-4" />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <div className="flex gap-3 px-4 pt-6">
          <Button
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() => {
              const nextPoint = routePoints.find(
                (p) => p.sequenceNumber === selectedPoint.sequenceNumber + 1,
              )
              if (nextPoint) setSelectedPoint(nextPoint)
              else setSelectedPoint(null)
            }}
          >
            {t("nextPoint", lang)}
          </Button>
        </div>
      </div>
    )
  }

  // Route Detail View
  if (selectedRoute) {
    const cap = getRouteCapacity(selectedRoute.id)
    return (
      <div className="flex flex-col gap-5 px-4 pb-24 pt-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSelectedRoute(null)}
            className="text-foreground"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-base font-bold text-foreground">
            {selectedRoute.title[lang]}
          </h1>
        </div>

        {/* Cover */}
        <div
          className={`relative h-44 overflow-hidden rounded-2xl bg-gradient-to-br ${themeBgGradients[selectedRoute.theme]}`}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            {(() => {
              const Icon = themeIcons[selectedRoute.theme]
              return <Icon className="h-20 w-20 text-primary/15" />
            })()}
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/60 to-transparent p-4">
            <h2 className="text-lg font-bold text-card">
              {selectedRoute.title[lang]}
            </h2>
            <div className="mt-1 flex items-center gap-3 text-xs text-card/80">
              <span>
                {selectedRoute.duration}
                {t("minutes", lang)}
              </span>
              <span>{selectedRoute.distance}km</span>
              <span>
                {selectedRoute.spotCount}
                {t("spots", lang)}
              </span>
            </div>
          </div>
        </div>

        {/* Live Capacity */}
        <Card className="border-none bg-primary/5 shadow-sm">
          <CardContent className="p-4">
            <div className="mb-2 flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">
                {t("liveCapacity", lang)}
              </span>
              <Badge
                variant="outline"
                className={`ml-auto text-[10px] ${cap.current < cap.max * 0.8 ? "text-secondary border-secondary" : "text-accent border-accent"}`}
              >
                {cap.current < cap.max * 0.8
                  ? t("available", lang)
                  : t("limited", lang)}
              </Badge>
            </div>
            <div className="flex items-center gap-3">
              <Progress
                value={(cap.current / cap.max) * 100}
                className="h-2 flex-1"
              />
              <span className="text-xs font-semibold text-foreground">
                {cap.current}/{cap.max}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Progress with visual puzzle */}
        <Card className="border-none shadow-sm">
          <CardContent className="p-4">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">
                {t("progress", lang)}
              </span>
              <span className="font-semibold text-primary">
                {unlockedCount}/{totalCount}
              </span>
            </div>
            <Progress
              value={(unlockedCount / Math.max(totalCount, 1)) * 100}
              className="mb-4 h-2.5"
            />

            {/* Visual Puzzle Grid */}
            <div className="grid grid-cols-4 gap-2">
              {Array.from({ length: totalCount || 8 }).map((_, i) => {
                const isCollected = i < unlockedCount
                return (
                  <div
                    key={`route-puzzle-${i}`}
                    className={`flex aspect-square items-center justify-center rounded-xl transition-all ${
                      isCollected
                        ? "bg-primary/15 text-primary shadow-sm"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {isCollected ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <span className="text-xs font-medium">{i + 1}</span>
                    )}
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Description */}
        <p className="text-sm leading-relaxed text-muted-foreground">
          {selectedRoute.description[lang]}
        </p>

        {/* Story Points List */}
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold text-foreground">
            {t("storyPoints", lang)}
          </h3>
          {routePoints.map((point, idx) => (
            <Card
              key={point.id}
              className={`cursor-pointer border-none shadow-sm transition-shadow hover:shadow-md ${
                !point.isUnlocked ? "opacity-70" : ""
              }`}
              onClick={() => point.isUnlocked && setSelectedPoint(point)}
            >
              <CardContent className="flex items-center gap-4 p-4">
                {/* Step indicator with connecting line */}
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                      point.isUnlocked
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {point.isUnlocked ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <Lock className="h-4 w-4" />
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-foreground">
                    {point.title[lang]}
                  </h4>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {point.isUnlocked
                      ? t("unlocked", lang)
                      : (translations.unlockNear[lang] as (m: number) => string)(point.unlockRadius)}
                  </p>
                </div>
                {point.isUnlocked && (
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                )}
              </CardContent>
            </Card>
          ))}

          {selectedRoute.spotCount > routePoints.length && (
            <div className="flex items-center justify-center py-4 text-xs text-muted-foreground">
              {(translations.hiddenPoints[lang] as (n: number) => string)(
                selectedRoute.spotCount - routePoints.length,
              )}
            </div>
          )}
        </div>

        <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
          {t("startRoute", lang)}
        </Button>
      </div>
    )
  }

  // Route List View
  return (
    <div className="flex flex-col gap-5 px-4 pb-24 pt-4">
      <header>
        <h1 className="text-lg font-bold text-foreground">
          {t("storyExplore", lang)}
        </h1>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {t("collectStories", lang)}
        </p>
      </header>

      {/* Theme Filter */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {themeKeys.map((theme) => {
          const isActive = activeTheme === theme
          const label = theme === "all" ? t("all", lang) : t(theme as keyof typeof translations, lang)
          return (
            <button
              key={theme}
              type="button"
              onClick={() => setActiveTheme(theme)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {label}
            </button>
          )
        })}
      </div>

      {/* Route Cards */}
      <div className="flex flex-col gap-4">
        {filteredRoutes.map((route) => {
          const ThemeIcon = themeIcons[route.theme]
          const cap = getRouteCapacity(route.id)
          const routePts = storyPoints.filter((p) => p.routeId === route.id)
          const routeUnlocked = routePts.filter((p) => p.isUnlocked).length
          return (
            <Card
              key={route.id}
              className="cursor-pointer overflow-hidden border-none shadow-sm transition-shadow hover:shadow-md"
              onClick={() => setStoryModalRoute(route)}
            >
              <div
                className={`relative h-32 bg-gradient-to-br ${themeBgGradients[route.theme]}`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <ThemeIcon className="h-14 w-14 text-primary/10" />
                </div>
                <div className="absolute left-3 top-3">
                  <Badge className={themeColors[route.theme]}>
                    {t(route.theme as keyof typeof translations, lang)}
                  </Badge>
                </div>
                <div className="absolute right-3 top-3 flex items-center gap-1.5">
                  <Badge
                    variant="outline"
                    className="bg-card/80 text-foreground backdrop-blur"
                  >
                    {difficultyLabels[route.difficulty]}
                  </Badge>
                </div>
                {/* Live capacity indicator */}
                <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-card/80 px-2 py-1 backdrop-blur">
                  <Users className="h-3 w-3 text-primary" />
                  <span className="text-[10px] font-medium text-foreground">
                    {cap.current}/{cap.max}
                  </span>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="mb-1 font-semibold text-foreground">
                  {route.title[lang]}
                </h3>
                <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
                  {route.description[lang]}
                </p>

                {/* Story progress bar */}
                {routePts.length > 0 && (
                  <div className="mb-3">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-[10px] text-muted-foreground">
                        {t("progress", lang)}
                      </span>
                      <span className="text-[10px] font-semibold text-primary">
                        {routeUnlocked}/{route.spotCount}
                      </span>
                    </div>
                    <Progress
                      value={
                        (routeUnlocked / Math.max(route.spotCount, 1)) * 100
                      }
                      className="h-1.5"
                    />
                  </div>
                )}

                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>
                      {route.duration}
                      {t("minutes", lang)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span>{route.distance}km</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Puzzle className="h-3 w-3" />
                    <span>
                      {route.spotCount}
                      {t("spots", lang)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
