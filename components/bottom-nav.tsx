"use client"

import { Home, Compass, Package, User } from "lucide-react"
import { t } from "@/lib/i18n"
import type { TabType } from "@/lib/types"
import { useLanguage } from "@/app/page"

interface BottomNavProps {
  activeTab: TabType
  onTabChange: (tab: TabType) => void
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const { lang } = useLanguage()

  const tabs: { id: TabType; labelKey: "home" | "exploreTab" | "deliveryTab" | "myTab"; icon: typeof Home }[] = [
    { id: "home", labelKey: "home", icon: Home },
    { id: "explore", labelKey: "exploreTab", icon: Compass },
    { id: "delivery", labelKey: "deliveryTab", icon: Package },
    { id: "mypage", labelKey: "myTab", icon: User },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card safe-bottom">
      <div className="mx-auto flex max-w-md items-center justify-around py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center gap-0.5 px-4 py-1.5 transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className={`h-5 w-5 ${isActive ? "stroke-[2.5]" : ""}`} />
              <span
                className={`text-xs ${isActive ? "font-semibold" : "font-medium"}`}
              >
                {t(tab.labelKey, lang)}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
