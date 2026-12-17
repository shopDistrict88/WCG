import type { ReactNode } from 'react'
import Breadcrumbs from '../Breadcrumbs'
import { sportsLegalNote } from '../../../content/sports'
import { FormatStrip, SportsFooterBar, SportsSubNav } from './SportsNav'

interface SportsShellProps {
  current: string
  crumbs: { label: string; href?: string }[]
  children: ReactNode
  /** Hide the format shelf on pages where it would compete with the page's own format index. */
  showFormats?: boolean
}

export function SportsShell({
  current,
  crumbs,
  children,
  showFormats = false,
}: SportsShellProps) {
  return (
    <div className="wcg-container wcg-section">
      <Breadcrumbs items={crumbs} />
      <SportsSubNav current={current} />
      {showFormats && <FormatStrip />}
      {children}
      <p className="mt-16 wcg-caption text-muted max-w-3xl">{sportsLegalNote}</p>
      <SportsFooterBar />
    </div>
  )
}
