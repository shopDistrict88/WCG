export interface PortfolioPoint {
  title: string
  text: string
}

export interface PortfolioSection {
  id: string
  kicker: string
  heading: string
  paragraphs: string[]
  points?: PortfolioPoint[]
}

export interface PortfolioPhase {
  id: string
  title: string
  state: 'Underway' | 'Ahead' | 'Open'
  note: string
  items: string[]
}

export interface PortfolioEditorial {
  slug: string
  theme: string
  positioning: string
  purpose: string
  hero: [string, string]
  close: string
  seriesName: string
  sections: PortfolioSection[]
  phases: PortfolioPhase[]
  links: { label: string; href: string }[]
}
