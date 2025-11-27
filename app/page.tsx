"use client"

import { useState } from "react"
import { Timer } from "@/components/timer"
import { TextProcessor } from "@/components/text-processor"
import { CostCalculator } from "@/components/cost-calculator"
import { Clock, Type, Calculator, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"

type Tab = "timer" | "text" | "calculator"

export default function Page() {
  const [activeTab, setActiveTab] = useState<Tab>("timer")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const tabs = [
    { id: "timer" as Tab, label: "タイマー", icon: Clock },
    { id: "text" as Tab, label: "テキスト処理", icon: Type },
    { id: "calculator" as Tab, label: "原価計算", icon: Calculator },
  ]

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform bg-sidebar border-r border-sidebar-border transition-transform duration-300 lg:relative lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center border-b border-sidebar-border px-6">
          <h1 className="text-xl font-semibold text-sidebar-foreground">ユーティリティツール</h1>
        </div>
        <nav className="space-y-1 p-4">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id)
                  setSidebarOpen(false)
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }`}
              >
                <Icon className="size-5" />
                {tab.label}
              </button>
            )
          })}
        </nav>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="flex h-16 items-center border-b border-border bg-card px-4 lg:px-6">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
            <Menu className="size-6" />
          </Button>
          <div className="ml-4 lg:ml-0">
            <h2 className="text-lg font-semibold text-card-foreground">
              {tabs.find((tab) => tab.id === activeTab)?.label}
            </h2>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="mx-auto max-w-4xl">
            {activeTab === "timer" && <Timer />}
            {activeTab === "text" && <TextProcessor />}
            {activeTab === "calculator" && <CostCalculator />}
          </div>
        </main>
      </div>
    </div>
  )
}
