"use client"

import { useState, useMemo } from "react"
import {
  MapPin,
  Calendar,
  Clock,
  Package,
  CreditCard,
  ChevronDown,
  AlertCircle,
  Check,
  Minus,
  Plus,
  Receipt,
  Sparkles,
  Users,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { deliveryHubs } from "@/lib/mock-data"
import { t } from "@/lib/i18n"
import type { Language } from "@/lib/i18n"
import { useLanguage } from "@/app/page"

type LuggageSize = "small" | "medium" | "large"

const HOURS = Array.from({ length: 10 }, (_, i) => i + 9)

function getAvailableDates() {
  const dates = []
  const today = new Date(2026, 1, 9)
  for (let i = 0; i < 7; i++) {
    const d = new Date(today)
    d.setDate(d.getDate() + i)
    dates.push(d)
  }
  return dates
}

function formatDateShort(d: Date, lang: Language) {
  const month = d.getMonth() + 1
  const day = d.getDate()
  const weekdays = {
    ko: ["일", "월", "화", "수", "목", "금", "토"],
    ja: ["日", "月", "火", "水", "木", "金", "土"],
    en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  }
  return {
    monthDay: `${month}/${day}`,
    weekday: weekdays[lang][d.getDay()],
  }
}

interface DeliveryScreenProps {
  onViewReceipt: () => void
}

export function DeliveryScreen({ onViewReceipt }: DeliveryScreenProps) {
  const { lang } = useLanguage()
  const [originHub, setOriginHub] = useState("")
  const [destHub, setDestHub] = useState("")
  const [selectedDateIdx, setSelectedDateIdx] = useState(0)
  const [selectedHour, setSelectedHour] = useState<number | null>(null)
  const [luggageCount, setLuggageCount] = useState(1)
  const [luggageSizes, setLuggageSizes] = useState<LuggageSize[]>(["medium"])
  const [specialNote, setSpecialNote] = useState("")
  const [storyDiscount, setStoryDiscount] = useState(false)
  const [receiptDiscount, setReceiptDiscount] = useState(false)
  const [isBooked, setIsBooked] = useState(false)

  const availableDates = getAvailableDates()
  const selectedOriginHub = deliveryHubs.find((h) => h.id === originHub)

  const getCapacityForHour = (hour: number) => {
    if (!selectedOriginHub) return null
    const avail = selectedOriginHub.hourlyAvailability.find(
      (a) => a.hour === hour,
    )
    return avail || null
  }

  const sizeLabelMap: Record<LuggageSize, string> = {
    small: t("small", lang),
    medium: t("medium", lang),
    large: t("large", lang),
  }

  const pricing = useMemo(() => {
    const basePrice = 1500
    const distanceFee = originHub && destHub ? 300 : 0
    const weightFee = luggageSizes.reduce((acc, size) => {
      if (size === "large") return acc + 200
      if (size === "medium") return acc + 100
      return acc
    }, 0)
    const subtotal = basePrice + distanceFee + weightFee

    let discountRate = 0
    if (storyDiscount) discountRate += 30
    if (receiptDiscount) discountRate += 20
    discountRate = Math.min(discountRate, 70)

    const discountAmount = Math.round(subtotal * (discountRate / 100))
    const finalPrice = subtotal - discountAmount

    return {
      basePrice,
      distanceFee,
      weightFee,
      subtotal,
      discountRate,
      discountAmount,
      finalPrice,
    }
  }, [originHub, destHub, luggageSizes, storyDiscount, receiptDiscount])

  const handleLuggageCountChange = (delta: number) => {
    const newCount = Math.max(1, Math.min(5, luggageCount + delta))
    setLuggageCount(newCount)
    if (newCount > luggageSizes.length) {
      setLuggageSizes([...luggageSizes, "medium"])
    } else if (newCount < luggageSizes.length) {
      setLuggageSizes(luggageSizes.slice(0, newCount))
    }
  }

  const handleSizeChange = (index: number, size: LuggageSize) => {
    const newSizes = [...luggageSizes]
    newSizes[index] = size
    setLuggageSizes(newSizes)
  }

  if (isBooked) {
    return (
      <div className="flex flex-col items-center gap-6 px-4 pb-24 pt-12">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary/10">
          <Check className="h-10 w-10 text-secondary" />
        </div>
        <div className="text-center">
          <h2 className="text-xl font-bold text-foreground">
            {t("bookingComplete", lang)}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {t("bookingNumber", lang)}: STB-20260209-0043
          </p>
        </div>
        <Card className="w-full border-none shadow-sm">
          <CardContent className="flex flex-col gap-3 p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {t("departure", lang)}
              </span>
              <span className="font-medium text-foreground">
                {deliveryHubs.find((h) => h.id === originHub)?.name[lang]}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {t("arrival", lang)}
              </span>
              <span className="font-medium text-foreground">
                {deliveryHubs.find((h) => h.id === destHub)?.name[lang]}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{t("date", lang)}</span>
              <span className="font-medium text-foreground">
                {availableDates[selectedDateIdx]?.toLocaleDateString()}{" "}
                {selectedHour}:00
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {t("luggageCount", lang)}
              </span>
              <span className="font-medium text-foreground">
                {luggageCount}
                {t("items", lang)}
              </span>
            </div>
            <Separator />
            <div className="flex items-center justify-between text-sm font-semibold">
              <span className="text-foreground">
                {t("paymentAmount", lang)}
              </span>
              <span className="text-primary">
                {pricing.finalPrice.toLocaleString()}
                {t("yen", lang)}
              </span>
            </div>
          </CardContent>
        </Card>
        <div className="flex w-full flex-col gap-3">
          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
            {t("checkQR", lang)}
          </Button>
          <Button
            variant="outline"
            className="w-full bg-transparent text-foreground"
            onClick={() => setIsBooked(false)}
          >
            {t("newBooking", lang)}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-5 px-4 pb-24 pt-4">
      <header>
        <h1 className="text-lg font-bold text-foreground">
          {t("deliveryBooking", lang)}
        </h1>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {t("deliveryDesc", lang)}
        </p>
      </header>

      {/* Hub Selection */}
      <Card className="border-none shadow-sm">
        <CardContent className="flex flex-col gap-4 p-4">
          <div className="flex flex-col gap-2">
            <Label className="flex items-center gap-1.5 text-sm font-medium text-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {t("originHub", lang)}
            </Label>
            <Select value={originHub} onValueChange={setOriginHub}>
              <SelectTrigger className="text-foreground">
                <SelectValue placeholder={t("selectHub", lang)} />
              </SelectTrigger>
              <SelectContent>
                {deliveryHubs.map((hub) => (
                  <SelectItem
                    key={hub.id}
                    value={hub.id}
                    disabled={hub.id === destHub}
                  >
                    {hub.name[lang]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-muted">
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label className="flex items-center gap-1.5 text-sm font-medium text-foreground">
              <MapPin className="h-3.5 w-3.5 text-secondary" />
              {t("destHub", lang)}
            </Label>
            <Select value={destHub} onValueChange={setDestHub}>
              <SelectTrigger className="text-foreground">
                <SelectValue placeholder={t("selectHub", lang)} />
              </SelectTrigger>
              <SelectContent>
                {deliveryHubs.map((hub) => (
                  <SelectItem
                    key={hub.id}
                    value={hub.id}
                    disabled={hub.id === originHub}
                  >
                    {hub.name[lang]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Date Selection */}
      <Card className="border-none shadow-sm">
        <CardContent className="flex flex-col gap-4 p-4">
          <Label className="flex items-center gap-1.5 text-sm font-medium text-foreground">
            <Calendar className="h-3.5 w-3.5 text-primary" />
            {t("date", lang)}
          </Label>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {availableDates.map((date, idx) => {
              const info = formatDateShort(date, lang)
              const isSelected = selectedDateIdx === idx
              return (
                <button
                  key={date.toISOString()}
                  type="button"
                  onClick={() => setSelectedDateIdx(idx)}
                  className={`flex shrink-0 flex-col items-center rounded-xl border px-3 py-2 transition-all ${
                    isSelected
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-foreground hover:bg-muted"
                  }`}
                >
                  <span className="text-[10px] font-medium text-muted-foreground">
                    {info.weekday}
                  </span>
                  <span
                    className={`text-sm font-bold ${isSelected ? "text-primary" : "text-foreground"}`}
                  >
                    {info.monthDay}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Hourly Time Slots */}
          <Label className="flex items-center gap-1.5 text-sm font-medium text-foreground">
            <Clock className="h-3.5 w-3.5 text-primary" />
            {t("timeSlot", lang)}
          </Label>
          <div className="grid grid-cols-5 gap-2">
            {HOURS.map((hour) => {
              const cap = getCapacityForHour(hour)
              const isSelected = selectedHour === hour
              const isFull = cap?.status === "full"
              return (
                <button
                  key={hour}
                  type="button"
                  onClick={() => !isFull && setSelectedHour(hour)}
                  disabled={isFull}
                  className={`flex flex-col items-center rounded-lg border px-1 py-2 text-center transition-all ${
                    isSelected
                      ? "border-primary bg-primary/10"
                      : isFull
                        ? "border-border bg-muted/50 opacity-50"
                        : "border-border bg-card hover:bg-muted"
                  }`}
                >
                  <span
                    className={`text-xs font-semibold ${
                      isSelected
                        ? "text-primary"
                        : isFull
                          ? "text-muted-foreground"
                          : "text-foreground"
                    }`}
                  >
                    {hour}:00
                  </span>
                  {cap && (
                    <span
                      className={`mt-0.5 text-[9px] font-medium ${
                        cap.status === "available"
                          ? "text-secondary"
                          : cap.status === "limited"
                            ? "text-accent"
                            : "text-destructive"
                      }`}
                    >
                      {cap.status === "available"
                        ? t("available", lang)
                        : cap.status === "limited"
                          ? t("limited", lang)
                          : t("full", lang)}
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          {/* Live Capacity */}
          {selectedHour !== null && selectedOriginHub && (
            <div className="flex items-center gap-3 rounded-lg bg-primary/5 px-3 py-2.5">
              <Users className="h-4 w-4 text-primary" />
              <div className="flex-1">
                <span className="text-xs text-muted-foreground">
                  {t("realTimeCapacity", lang)}
                </span>
                <div className="mt-1 flex items-center gap-2">
                  <Progress
                    value={(() => {
                      const cap = getCapacityForHour(selectedHour)
                      if (!cap) return 0
                      return ((cap.total - cap.available) / cap.total) * 100
                    })()}
                    className="h-1.5 flex-1"
                  />
                  <span className="text-xs font-semibold text-foreground">
                    {getCapacityForHour(selectedHour)?.available}/
                    {getCapacityForHour(selectedHour)?.total}
                  </span>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Luggage */}
      <Card className="border-none shadow-sm">
        <CardContent className="flex flex-col gap-4 p-4">
          <Label className="flex items-center gap-1.5 text-sm font-medium text-foreground">
            <Package className="h-3.5 w-3.5 text-primary" />
            {t("luggageInfo", lang)}
          </Label>

          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground">
              {t("luggageCount", lang)}
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleLuggageCountChange(-1)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-foreground hover:bg-muted"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-8 text-center text-sm font-semibold text-foreground">
                {luggageCount}
              </span>
              <button
                type="button"
                onClick={() => handleLuggageCountChange(1)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-foreground hover:bg-muted"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {luggageSizes.map((size, index) => (
            <div
              key={`luggage-${index}`}
              className="flex items-center justify-between"
            >
              <span className="text-sm text-muted-foreground">
                {lang === "en"
                  ? `Luggage ${index + 1}`
                  : lang === "ja"
                    ? `荷物 ${index + 1}`
                    : `짐 ${index + 1}`}
              </span>
              <Select
                value={size}
                onValueChange={(val) =>
                  handleSizeChange(index, val as LuggageSize)
                }
              >
                <SelectTrigger className="w-40 text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(["small", "medium", "large"] as LuggageSize[]).map((s) => (
                    <SelectItem key={s} value={s}>
                      {sizeLabelMap[s]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}

          <div className="flex flex-col gap-2">
            <Label className="text-sm text-muted-foreground">
              {t("specialNotes", lang)}
            </Label>
            <Textarea
              placeholder={t("specialNotesPlaceholder", lang)}
              className="min-h-[60px] resize-none text-foreground"
              value={specialNote}
              onChange={(e) => setSpecialNote(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Pricing */}
      <Card className="border-none shadow-sm">
        <CardContent className="flex flex-col gap-3 p-4">
          <Label className="flex items-center gap-1.5 text-sm font-medium text-foreground">
            <CreditCard className="h-3.5 w-3.5 text-primary" />
            {t("pricing", lang)}
          </Label>

          <div className="flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">
                {t("basePrice", lang)}
              </span>
              <span className="text-foreground">
                {pricing.basePrice.toLocaleString()}
                {t("yen", lang)}
              </span>
            </div>
            {pricing.distanceFee > 0 && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {t("distanceFee", lang)}
                </span>
                <span className="text-foreground">
                  +{pricing.distanceFee.toLocaleString()}
                  {t("yen", lang)}
                </span>
              </div>
            )}
            {pricing.weightFee > 0 && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {t("weightFee", lang)}
                </span>
                <span className="text-foreground">
                  +{pricing.weightFee.toLocaleString()}
                  {t("yen", lang)}
                </span>
              </div>
            )}
            <Separator />
            <div className="flex justify-between font-medium">
              <span className="text-foreground">{t("subtotal", lang)}</span>
              <span className="text-foreground">
                {pricing.subtotal.toLocaleString()}
                {t("yen", lang)}
              </span>
            </div>
          </div>

          {/* Discount Options */}
          <div className="mt-2 flex flex-col gap-2">
            <span className="flex items-center gap-1.5 text-xs font-medium text-primary">
              <Sparkles className="h-3 w-3" />
              {t("applyDiscount", lang)}
            </span>
            <button
              type="button"
              onClick={() => setStoryDiscount(!storyDiscount)}
              className={`flex items-center justify-between rounded-lg border p-3 text-left transition-colors ${
                storyDiscount
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card"
              }`}
            >
              <div>
                <div className="text-sm font-medium text-foreground">
                  {t("storyDiscount", lang)}
                </div>
                <div className="text-xs text-muted-foreground">
                  {t("storyDiscountDesc", lang)}
                </div>
              </div>
              {storyDiscount && <Check className="h-4 w-4 text-primary" />}
            </button>

            <button
              type="button"
              onClick={() => {
                setReceiptDiscount(!receiptDiscount)
                if (!receiptDiscount) onViewReceipt()
              }}
              className={`flex items-center justify-between rounded-lg border p-3 text-left transition-colors ${
                receiptDiscount
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card"
              }`}
            >
              <div className="flex items-center gap-2">
                <Receipt className="h-4 w-4 text-accent" />
                <div>
                  <div className="text-sm font-medium text-foreground">
                    {t("receiptDiscount", lang)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {t("receiptDiscountDesc", lang)}
                  </div>
                </div>
              </div>
              {receiptDiscount && <Check className="h-4 w-4 text-primary" />}
            </button>
          </div>

          {pricing.discountAmount > 0 && (
            <>
              <Separator />
              <div className="flex justify-between text-sm text-primary">
                <span>
                  {t("discount", lang)} ({pricing.discountRate}%)
                </span>
                <span>
                  -{pricing.discountAmount.toLocaleString()}
                  {t("yen", lang)}
                </span>
              </div>
            </>
          )}

          <Separator />
          <div className="flex justify-between text-base font-bold">
            <span className="text-foreground">{t("finalPrice", lang)}</span>
            <span className="text-primary">
              {pricing.finalPrice.toLocaleString()}
              {t("yen", lang)}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Submit */}
      <Button
        className="w-full bg-primary py-6 text-base font-semibold text-primary-foreground hover:bg-primary/90"
        disabled={!originHub || !destHub || selectedHour === null}
        onClick={() => setIsBooked(true)}
      >
        <CreditCard className="mr-2 h-4 w-4" />
        {t("payAndBook", lang)}
      </Button>
    </div>
  )
}
