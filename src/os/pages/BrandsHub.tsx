import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import TabbedPage from '../components/TabbedPage'
import Brands from './Brands'
import BrandExpansion from './BrandExpansion'
import BrandEvolution from './BrandEvolution'
import BrandIdentity from './systems/BrandIdentity'

const TABS = [
  { id: 'overview', label: 'Brands', icon: '◈', content: <Brands /> },
  { id: 'expansion', label: 'Expansion', icon: '◇', content: <BrandExpansion /> },
  { id: 'evolution', label: 'Evolution', icon: '◉', content: <BrandEvolution /> },
  { id: 'identity', label: 'Identity', icon: '✦', content: <BrandIdentity /> },
]
const VALID_TABS = TABS.map((t) => t.id)

export default function BrandsHub() {
  const [searchParams, setSearchParams] = useSearchParams()
  const tabFromUrl = searchParams.get('tab')
  const initialTab = tabFromUrl && VALID_TABS.includes(tabFromUrl) ? tabFromUrl : 'overview'
  const [activeTab, setActiveTab] = useState(initialTab)

  useEffect(() => {
    if (tabFromUrl && VALID_TABS.includes(tabFromUrl) && tabFromUrl !== activeTab) {
      setActiveTab(tabFromUrl)
    }
  }, [tabFromUrl])

  const handleTabChange = (id: string) => {
    setActiveTab(id)
    setSearchParams(id === 'overview' ? {} : { tab: id }, { replace: true })
  }

  return (
    <TabbedPage
      title="Brand Hub"
      subtitle="Manage brands, roadmap, evolution, and identity."
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={handleTabChange}
    />
  )
}
