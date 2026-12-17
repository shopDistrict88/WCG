import { type ReactNode } from 'react'

export interface Tab {
  id: string
  label: string
  icon?: string
  content: ReactNode
}

interface Props {
  title: string
  subtitle?: string
  tabs: Tab[]
  activeTab: string
  onTabChange: (id: string) => void
}

export default function TabbedPage({ title, subtitle, tabs, activeTab, onTabChange }: Props) {
  return (
    <div className="space-y-6 max-w-7xl">
      <div>
        <h1 className="text-2xl font-bold text-white font-sans">{title}</h1>
        {subtitle && <p className="text-sm text-white/40 mt-1">{subtitle}</p>}
      </div>
      <div className="flex gap-2 overflow-x-auto pb-2 border-b border-white/[0.06]">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => onTabChange(t.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-sm whitespace-nowrap transition-all ${
              activeTab === t.id
                ? 'bg-white/[0.08] text-white border-b-2 border-blue-500 -mb-px'
                : 'bg-white/[0.02] text-white/50 hover:text-white/80 hover:bg-white/[0.04]'
            }`}
          >
            {t.icon && <span className="opacity-70">{t.icon}</span>}
            {t.label}
          </button>
        ))}
      </div>
      <div>{tabs.find((t) => t.id === activeTab)?.content}</div>
    </div>
  )
}
