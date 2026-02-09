"use client"

import { useState } from "react"
import {
  ArrowLeft,
  MapPin,
  Clock,
  ChevronRight,
  CheckCircle2,
  TrainFront,
  Timer,
  MessageCircle,
  QrCode,
  Barcode,
  Sun,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { activeDelivery, trackingEvents } from "@/lib/mock-data"
import { t } from "@/lib/i18n"
import { useLanguage } from "@/app/page"

interface TrackingScreenProps {
  onBack: () => void
}

export function TrackingScreen({ onBack }: TrackingScreenProps) {
  const { lang } = useLanguage()
  const [activeTab, setActiveTab] = useState("tracking")
  const delivery = activeDelivery

  return (
    <div className="flex flex-col pb-24">
      <div className="flex items-center gap-3 px-4 py-4">
        <button type="button" onClick={onBack} className="text-foreground">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-base font-bold text-foreground">
            {t("luggageTracking", lang)}
          </h1>
          <p className="text-xs text-muted-foreground">{delivery.id}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 px-4 pb-4 text-sm">
        <MapPin className="h-3.5 w-3.5 text-primary" />
        <span className="font-medium text-foreground">
          {delivery.originHubName}
        </span>
        <ChevronRight className="h-3 w-3 text-muted-foreground" />
        <span className="font-medium text-foreground">
          {delivery.destinationHubName}
        </span>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mx-4 w-[calc(100%-2rem)] bg-muted">
          <TabsTrigger value="tracking" className="flex-1 text-xs">
            {t("liveTracking", lang)}
          </TabsTrigger>
          <TabsTrigger value="qr" className="flex-1 text-xs">
            {t("qrBarcode", lang)}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="tracking" className="flex flex-col gap-5 px-4 pt-4">
          <Card className="overflow-hidden border-none shadow-sm">
            <div className="relative h-56 bg-gradient-to-br from-muted to-muted/50">
              <div className="absolute inset-4 flex flex-col items-center justify-between py-6">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-medium text-foreground">
                    {delivery.originHubName}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="h-4 w-0.5 bg-primary" />
                  <div className="h-4 w-0.5 bg-primary" />
                  <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary shadow-lg">
                    <TrainFront className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div className="h-4 w-0.5 bg-muted-foreground/20" />
                  <div className="h-4 w-0.5 bg-muted-foreground/20" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-medium text-foreground">
                    {delivery.destinationHubName}
                  </span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-card/90 p-3 backdrop-blur">
                <Progress value={65} className="h-1.5" />
              </div>
            </div>
          </Card>

          <Card className="border-none bg-primary/5 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <TrainFront className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-foreground">
                    {t("inTransit", lang)}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {lang === "ko"
                      ? "5계통 노면전차"
                      : lang === "ja"
                        ? "5系統路面電車"
                        : "Tram Line 5"}
                  </p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-sm font-semibold text-primary">
                    <Timer className="h-3.5 w-3.5" />
                    <span>
                      12{t("minutes", lang)}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">
              {t("deliveryTimeline", lang)}
            </h3>
            <div className="flex flex-col">
              {trackingEvents.map((event, index) => (
                <div key={`event-${index}`} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                        event.isCompleted
                          ? event.icon === "tram"
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {event.icon === "check" ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : event.icon === "tram" ? (
                        <TrainFront className="h-3.5 w-3.5" />
                      ) : (
                        <Clock className="h-3.5 w-3.5" />
                      )}
                    </div>
                    {index < trackingEvents.length - 1 && (
                      <div
                        className={`h-8 w-0.5 ${
                          event.isCompleted ? "bg-primary/30" : "bg-border"
                        }`}
                      />
                    )}
                  </div>
                  <div className="pb-6">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {event.time}
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        {event.status[lang]}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {event.description[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full bg-transparent text-foreground"
          >
            <MessageCircle className="mr-2 h-4 w-4" />
            {t("contact", lang)}
          </Button>
        </TabsContent>

        <TabsContent value="qr" className="flex flex-col gap-5 px-4 pt-4">
          <Card className="border-none shadow-sm">
            <CardContent className="flex flex-col items-center gap-4 p-6">
              <h3 className="text-sm font-semibold text-foreground">
                {t("whenDropOff", lang)}
              </h3>
              <p className="text-center text-xs text-muted-foreground">
                {t("showToStaff", lang)}
              </p>
              <div className="flex h-48 w-48 items-center justify-center rounded-2xl border border-border bg-card shadow-inner">
                <div className="flex flex-col items-center gap-2">
                  <QrCode className="h-24 w-24 text-foreground" />
                  <span className="text-[10px] text-muted-foreground">
                    {delivery.masterQrCode}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardContent className="flex flex-col gap-4 p-6">
              <h3 className="text-sm font-semibold text-foreground">
                {t("barcodeForLuggage", lang)}
              </h3>
              {delivery.barcodes.map((barcode, index) => (
                <div
                  key={barcode}
                  className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-4"
                >
                  <Barcode className="h-12 w-28 text-foreground" />
                  <span className="text-xs font-medium text-foreground">
                    {barcode}
                  </span>
                  <Badge
                    variant="outline"
                    className="text-[10px] text-muted-foreground"
                  >
                    {lang === "ko"
                      ? `짐 ${index + 1}`
                      : lang === "ja"
                        ? `荷物 ${index + 1}`
                        : `Luggage ${index + 1}`}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardContent className="flex flex-col items-center gap-4 p-6">
              <h3 className="text-sm font-semibold text-foreground">
                {t("whenPickUp", lang)}
              </h3>
              <p className="text-center text-xs text-muted-foreground">
                {t("scanAtLocker", lang)}
              </p>
              <div className="flex h-48 w-48 items-center justify-center rounded-2xl border border-border bg-card shadow-inner">
                <div className="flex flex-col items-center gap-2">
                  <QrCode className="h-24 w-24 text-foreground" />
                  <span className="text-[10px] text-muted-foreground">
                    {t("pickupQR", lang)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
