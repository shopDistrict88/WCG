import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import TabbedPage from '../components/TabbedPage'
import CompanyMap from './CompanyMap'
import UniverseMap from './UniverseMap'

const TABS = [
  { id: 'company', label: 'Org View', icon: '◈', content: <CompanyMap /> },
  { id: 'universe', label: 'Graph View', icon: '◉', content: <UniverseMap /> },
]
const VALID_TABS = TABS.map((t) => t.id)

export default function MapsHub() {
  const [searchParams, setSearchParams] = useSearchParams()
  const tabFromUrl = searchParams.get('tab')
  const initialTab = tabFromUrl && VALID_TABS.includes(tabFromUrl) ? tabFromUrl : 'company'
  const [activeTab, setActiveTab] = useState(initialTab)

  useEffect(() => {
    if (tabFromUrl && VALID_TABS.includes(tabFromUrl) && tabFromUrl !== activeTab) {
      setActiveTab(tabFromUrl)
    }
  }, [tabFromUrl])

  const handleTabChange = (id: string) => {
    setActiveTab(id)
    setSearchParams(id === 'company' ? {} : { tab: id }, { replace: true })
  }

  return (
    <TabbedPage
      title="Ecosystem Maps"
      subtitle="Visualize brands, projects, and teams — hierarchical or graph view."
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={handleTabChange}
    />
  )
}
