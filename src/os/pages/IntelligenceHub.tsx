import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import TabbedPage from '../components/TabbedPage'
import IntelligenceCenter from './IntelligenceCenter'
import Analytics from './Analytics'

const TABS = [
  { id: 'intelligence', label: 'Intelligence Center', icon: '▥', content: <IntelligenceCenter /> },
  { id: 'analytics', label: 'Analytics', icon: '◇', content: <Analytics /> },
]
const VALID_TABS = TABS.map((t) => t.id)

export default function IntelligenceHub() {
  const [searchParams, setSearchParams] = useSearchParams()
  const tabFromUrl = searchParams.get('tab')
  const initialTab = tabFromUrl && VALID_TABS.includes(tabFromUrl) ? tabFromUrl : 'intelligence'
  const [activeTab, setActiveTab] = useState(initialTab)

  useEffect(() => {
    if (tabFromUrl && VALID_TABS.includes(tabFromUrl) && tabFromUrl !== activeTab) {
      setActiveTab(tabFromUrl)
    }
  }, [tabFromUrl])

  const handleTabChange = (id: string) => {
    setActiveTab(id)
    setSearchParams(id === 'intelligence' ? {} : { tab: id }, { replace: true })
  }

  return (
    <TabbedPage
      title="Intelligence & Analytics"
      subtitle="Traffic, campaigns, products, and performance across all brands."
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={handleTabChange}
    />
  )
}
