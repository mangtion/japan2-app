"use client"

import { useState, useCallback, createContext, useContext } from "react"
import { BottomNav } from "@/components/bottom-nav"
import { HomeScreen } from "@/components/screens/home-screen"
import { ExploreScreen } from "@/components/screens/explore-screen"
import { DeliveryScreen } from "@/components/screens/delivery-screen"
import { MypageScreen } from "@/components/screens/mypage-screen"
import { TrackingScreen } from "@/components/screens/tracking-screen"
import type { TabType } from "@/lib/types"
import type { Language } from "@/lib/i18n"

interface LanguageContextType {
  lang: Language
  setLang: (l: Language) => void
}

export const LanguageContext = createContext<LanguageContextType>({
  lang: "ko",
  setLang: () => {},
})

export function useLanguage() {
  return useContext(LanguageContext)
}

export default function Page() {
  const [activeTab, setActiveTab] = useState<TabType>("home")
  const [showTracking, setShowTracking] = useState(false)
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null)
  const [lang, setLang] = useState<Language>("ko")

  const handleTabChange = useCallback((tab: TabType) => {
    setActiveTab(tab)
    setShowTracking(false)
    setSelectedRouteId(null)
  }, [])

  const handleViewTracking = useCallback(() => {
    setShowTracking(true)
  }, [])

  const handleViewRoute = useCallback((routeId: string) => {
    setSelectedRouteId(routeId)
    setActiveTab("explore")
  }, [])

  const handleBackFromTracking = useCallback(() => {
    setShowTracking(false)
  }, [])

  const handleViewReceipt = useCallback(() => {}, [])

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      <div className="mx-auto min-h-screen max-w-md bg-background">
        {showTracking ? (
          <>
            <TrackingScreen onBack={handleBackFromTracking} />
            <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
          </>
        ) : (
          <>
            {activeTab === "home" && (
              <HomeScreen
                onTabChange={handleTabChange}
                onViewTracking={handleViewTracking}
                onViewRoute={handleViewRoute}
              />
            )}
            {activeTab === "explore" && (
              <ExploreScreen initialRouteId={selectedRouteId} />
            )}
            {activeTab === "delivery" && (
              <DeliveryScreen onViewReceipt={handleViewReceipt} />
            )}
            {activeTab === "mypage" && <MypageScreen />}
            <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
          </>
        )}
      </div>
    </LanguageContext.Provider>
  )
}
