import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import TabbedPage from '../components/TabbedPage'
import Vault from './Vault'
import Creative from './Creative'
import CreativeDecisions from './systems/CreativeDecisions'
import Inspiration from './systems/Inspiration'
import MediaVault from './systems/MediaVault'

const TABS = [
  { id: 'vault', label: 'Asset Vault', icon: '◧', content: <Vault /> },
  { id: 'studio', label: 'Creative Studio', icon: '✦', content: <Creative /> },
  { id: 'decisions', label: 'Briefs & Decisions', icon: '◉', content: <CreativeDecisions /> },
  { id: 'inspiration', label: 'Inspiration', icon: '◐', content: <Inspiration /> },
  { id: 'media', label: 'Media Library', icon: '▤', content: <MediaVault /> },
]
const VALID_TABS = TABS.map((t) => t.id)

export default function CreativeHub() {
  const [searchParams, setSearchParams] = useSearchParams()
  const tabFromUrl = searchParams.get('tab')
  const initialTab = tabFromUrl && VALID_TABS.includes(tabFromUrl) ? tabFromUrl : 'vault'
  const [activeTab, setActiveTab] = useState(initialTab)

  useEffect(() => {
    if (tabFromUrl && VALID_TABS.includes(tabFromUrl) && tabFromUrl !== activeTab) {
      setActiveTab(tabFromUrl)
    }
  }, [tabFromUrl])

  const handleTabChange = (id: string) => {
    setActiveTab(id)
    setSearchParams(id === 'vault' ? {} : { tab: id }, { replace: true })
  }

  return (
    <TabbedPage
      title="Creative Studio"
      subtitle="Assets, design files, briefs, and inspiration in one place."
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={handleTabChange}
    />
  )
}
