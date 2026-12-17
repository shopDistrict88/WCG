import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import TabbedPage from '../components/TabbedPage'
import Wiki from './Wiki'
import Notes from './systems/Notes'

const TABS = [
  { id: 'wiki', label: 'Knowledge Base', icon: '▤', content: <Wiki /> },
  { id: 'notes', label: 'Notes', icon: '◎', content: <Notes /> },
]
const VALID_TABS = TABS.map((t) => t.id)

export default function KnowledgeHub() {
  const [searchParams, setSearchParams] = useSearchParams()
  const tabFromUrl = searchParams.get('tab')
  const initialTab = tabFromUrl && VALID_TABS.includes(tabFromUrl) ? tabFromUrl : 'wiki'
  const [activeTab, setActiveTab] = useState(initialTab)

  useEffect(() => {
    if (tabFromUrl && VALID_TABS.includes(tabFromUrl) && tabFromUrl !== activeTab) {
      setActiveTab(tabFromUrl)
    }
  }, [tabFromUrl])

  const handleTabChange = (id: string) => {
    setActiveTab(id)
    setSearchParams(id === 'wiki' ? {} : { tab: id }, { replace: true })
  }

  return (
    <TabbedPage
      title="Knowledge"
      subtitle="Wiki, notes, and shared documentation."
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={handleTabChange}
    />
  )
}
