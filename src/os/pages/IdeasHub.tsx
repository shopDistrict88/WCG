import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import TabbedPage from '../components/TabbedPage'
import Ideas from './Ideas'
import IdeaMarket from './IdeaMarket'
import IdeaManagement from './systems/IdeaManagement'

const TABS = [
  { id: 'lab', label: 'Idea Lab', icon: '◇', content: <Ideas /> },
  { id: 'market', label: 'Idea Market', icon: '◈', content: <IdeaMarket /> },
  { id: 'pipeline', label: 'Pipeline', icon: '▣', content: <IdeaManagement /> },
]
const VALID_TABS = TABS.map((t) => t.id)

export default function IdeasHub() {
  const [searchParams, setSearchParams] = useSearchParams()
  const tabFromUrl = searchParams.get('tab')
  const initialTab = tabFromUrl && VALID_TABS.includes(tabFromUrl) ? tabFromUrl : 'lab'
  const [activeTab, setActiveTab] = useState(initialTab)

  useEffect(() => {
    if (tabFromUrl && VALID_TABS.includes(tabFromUrl) && tabFromUrl !== activeTab) {
      setActiveTab(tabFromUrl)
    }
  }, [tabFromUrl])

  const handleTabChange = (id: string) => {
    setActiveTab(id)
    setSearchParams(id === 'lab' ? {} : { tab: id }, { replace: true })
  }

  return (
    <TabbedPage
      title="Ideas & Innovation"
      subtitle="Submit, vote, trade, and manage ideas across the organization."
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={handleTabChange}
    />
  )
}
