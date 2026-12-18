export type SearchType =
  | 'service'
  | 'venture'
  | 'journal'
  | 'project'
  | 'collection'
  | 'pricing'
  | 'company'
  | 'resource'
  | 'faq'
  | 'location'

export type SearchDocument = {
  id: string
  title: string
  url: string
  type: SearchType
  description: string
  content: string
  headings: string[]
  keywords: string[]
  aliases: string[]
  status?: string
  publishedAt?: string
}

export type SearchHit = SearchDocument & {
  score: number
  excerpt: string
}

export type SearchResponse = {
  query: string
  hits: SearchHit[]
  correction?: string
  suggestions: string[]
}
