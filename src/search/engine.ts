import { searchDocuments } from './documents'
import { stopwords, synonymGroups } from './synonyms'
import type { SearchDocument, SearchHit, SearchResponse, SearchType } from './types'

const MAX_QUERY = 180
const genericTokens = new Set(['wcg', 'wilson', 'collective', 'group', 'llc'])

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function tokensOf(value: string): string[] {
  return normalize(value).split(' ').filter((token) => token && !stopwords.has(token))
}

function editDistance(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 9
  const row = Array.from({ length: b.length + 1 }, (_, index) => index)
  for (let i = 1; i <= a.length; i++) {
    let previous = row[0]
    row[0] = i
    for (let j = 1; j <= b.length; j++) {
      const current = row[j]
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + cost)
      previous = current
    }
  }
  return row[b.length]
}

const dictionary = new Set<string>()
for (const item of searchDocuments) {
  for (const token of tokensOf([item.title, ...item.aliases, ...item.keywords].join(' '))) {
    if (token.length >= 4) dictionary.add(token)
  }
}

function correct(token: string): string | undefined {
  if (token.length < 5 || dictionary.has(token)) return undefined
  const limit = token.length >= 8 ? 2 : 1
  let best: string | undefined
  let bestDistance = limit + 1
  let ties = 0
  for (const candidate of dictionary) {
    if (candidate[0] !== token[0]) continue
    const distance = editDistance(token, candidate)
    if (distance < bestDistance) {
      best = candidate
      bestDistance = distance
      ties = 1
    } else if (distance === bestDistance) {
      ties += 1
    }
  }
  if (!best || ties > 2) return undefined
  return best
}

function relatedTerms(token: string): string[] {
  const group = synonymGroups.find((terms) => terms.includes(token))
  return group ? group.filter((term) => term !== token) : []
}

const intentBoosts: { phrase: string; ids: string[] }[] = [
  { phrase: 'clothing brand', ids: ['page:/services/clothing-brand-development'] },
  { phrase: 'tech pack', ids: ['page:/services/clothing-brand-development'] },
  { phrase: 'website', ids: ['page:/services/web-design'] },
  { phrase: 'web design', ids: ['page:/services/web-design'] },
  { phrase: 'web development', ids: ['page:/services/web-design'] },
  { phrase: 'build a website', ids: ['page:/services/web-design', 'page:/start-a-project'] },
  { phrase: 'online store', ids: ['page:/services/ecommerce-development'] },
  { phrase: 'how much', ids: ['page:/pricing'] },
  { phrase: 'pricing', ids: ['page:/pricing'] },
  { phrase: 'quote', ids: ['page:/pricing', 'page:/start-a-project'] },
  { phrase: 'start a business', ids: ['page:/services/venture-studio'] },
  { phrase: 'start a company', ids: ['page:/services/venture-studio'] },
  { phrase: 'logo', ids: ['page:/services/branding'] },
  { phrase: 'music', ids: ['page:/services/artist-development', 'venture:offstage-office'] },
  { phrase: 'artist', ids: ['page:/services/artist-development', 'venture:offstage-office'] },
  { phrase: 'raleigh', ids: ['page:/locations/raleigh'] },
  { phrase: 'cary', ids: ['page:/locations/raleigh'] },
  { phrase: 'durham', ids: ['page:/locations/research-triangle'] },
  { phrase: 'app', ids: ['page:/services/software-development'] },
  { phrase: 'artificial intelligence', ids: ['venture:willa', 'page:/services/software-development'] },
  { phrase: 'ai assistant', ids: ['venture:willa'] },
  { phrase: 'dashboard', ids: ['venture:wcg-hq-os'] },
  { phrase: 'hq os', ids: ['venture:wcg-hq-os'] },
  { phrase: 'operation bloom', ids: ['venture:velvair-studios'] },
  { phrase: 'district88', ids: ['venture:district88'] },
  { phrase: 'district 88', ids: ['venture:district88'] },
]

function fieldScore(field: string, token: string, weight: number): number {
  const haystack = normalize(field)
  if (!haystack || !token) return 0
  if (haystack === token) return weight * 4
  const words = haystack.split(' ')
  if (words.includes(token)) return weight * 2.5
  if (words.some((word) => word.startsWith(token) && token.length >= 3)) return weight * 1.6
  if (haystack.includes(token) && token.length >= 4) return weight
  return 0
}

function scoreDocument(item: SearchDocument, query: string, tokens: string[]): number {
  let score = 0
  const phrase = normalize(query)
  const title = normalize(item.title)
  if (phrase.length > 2 && title === phrase) score += 140
  else if (phrase.length > 2 && title.includes(phrase)) score += 80
  for (const token of tokens) {
    score += fieldScore(item.title, token, 24)
    score += fieldScore(item.aliases.join(' '), token, 20)
    score += fieldScore(item.keywords.join(' '), token, 16)
    score += fieldScore(item.headings.join(' '), token, 8)
    score += fieldScore(item.description, token, 7)
    score += fieldScore(item.content, token, 3)
    for (const term of relatedTerms(token)) {
      score += fieldScore(item.title, term, 12)
      score += fieldScore(item.keywords.join(' '), term, 10)
      score += fieldScore(item.aliases.join(' '), term, 10)
    }
  }
  for (const intent of intentBoosts) {
    if (phrase.includes(intent.phrase) && intent.ids.includes(item.id)) score += 70
  }
  return score
}

function excerpt(item: SearchDocument, tokens: string[]): string {
  const source = item.description || item.content
  const lower = source.toLowerCase()
  const found = tokens
    .map((token) => lower.indexOf(token))
    .filter((index) => index >= 0)
    .sort((a, b) => a - b)[0]
  if (found === undefined) return item.description
  let start = Math.max(0, found - 48)
  if (start > 0) {
    const boundary = source.lastIndexOf(' ', Math.min(source.length, start + 16))
    if (boundary > 0 && boundary < found) start = boundary + 1
  }
  let end = Math.min(source.length, start + 180)
  if (end < source.length) {
    const boundary = source.lastIndexOf(' ', end)
    if (boundary > start + 80) end = boundary
  }
  const slice = source.slice(start, end).trim()
  return `${start > 0 ? '…' : ''}${slice}${end < source.length ? '…' : ''}`
}

export function searchSite(raw: string, options?: { type?: SearchType | 'all'; limit?: number }): SearchResponse {
  const query = raw.slice(0, MAX_QUERY).trim()
  if (!query) return { query, hits: [], suggestions: [] }

  const original = tokensOf(query)
  const corrected = original.map((token) => correct(token) ?? token)
  const usedCorrection = corrected.some((token, index) => token !== original[index])
  const specific = corrected.filter((token) => !genericTokens.has(token) && token !== 'not')
  const meaningful = specific.filter((token) => token.length >= 4)
  const tokens = meaningful.length > 0 ? meaningful : specific.length > 0 ? specific : corrected
  const scored = searchDocuments
    .map((item) => ({ item, score: scoreDocument(item, usedCorrection ? corrected.join(' ') : query, tokens) }))
    .filter((entry) => entry.score >= 32)
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))

  const type = options?.type && options.type !== 'all' ? options.type : undefined
  const filtered = type ? scored.filter((entry) => entry.item.type === type) : scored
  const limit = options?.limit ?? filtered.length
  const hits: SearchHit[] = filtered.slice(0, limit).map((entry) => ({
    ...entry.item,
    score: entry.score,
    excerpt: excerpt(entry.item, tokens),
  }))

  return {
    query,
    hits,
    correction: usedCorrection ? corrected.join(' ') : undefined,
    suggestions: suggest(query, tokens),
  }
}

function suggest(query: string, tokens: string[]): string[] {
  const last = tokens[tokens.length - 1] ?? normalize(query)
  if (last.length < 2) return []
  const titles = searchDocuments
    .filter((item) => item.type !== 'faq' && item.type !== 'resource')
    .map((item) => item.title)
    .filter((title) => normalize(title).includes(last))
  return [...new Set(titles)].slice(0, 6)
}

export function relatedSearches(query: string): string[] {
  const normalized = normalize(query)
  const group = synonymGroups.find((terms) => terms.some((term) => normalized.includes(term)))
  if (!group) return []
  return group.filter((term) => term !== normalized).slice(0, 5)
}

export function inquiryFor(query: string): { href: string; label: string } | undefined {
  const phrase = normalize(query)
  if (!phrase) return undefined
  if (/(website|web design|web development|landing page)/.test(phrase)) {
    return { href: '/start-a-project?service=Websites', label: 'Tell us about the website.' }
  }
  if (/(clothing|fashion brand|streetwear|tech pack)/.test(phrase)) {
    return { href: '/start-a-project?service=Fashion', label: 'Tell us about the clothing idea.' }
  }
  if (/(music|artist|musician|epk)/.test(phrase)) {
    return { href: '/start-a-project?service=Artists', label: 'Tell us about the artist project.' }
  }
  if (/(brand|logo)/.test(phrase)) {
    return { href: '/start-a-project?service=Branding', label: 'Tell us about the brand.' }
  }
  if (/(software|app|dashboard|automation|artificial intelligence)/.test(phrase)) {
    return { href: '/start-a-project?service=Software', label: 'Tell us about the software.' }
  }
  if (/(marketing|seo|social media)/.test(phrase)) {
    return { href: '/start-a-project?service=Marketing', label: 'Tell us about the marketing work.' }
  }
  if (/(startup|start a business|venture studio)/.test(phrase)) {
    return { href: '/start-a-project?service=Venture%20studio', label: 'Tell us what you are starting.' }
  }
  return undefined
}

export const searchTypeLabels: Record<SearchType, string> = {
  service: 'Services',
  venture: 'Ventures',
  journal: 'Journal',
  project: 'Projects',
  collection: 'Collections',
  pricing: 'Pricing',
  company: 'Company',
  resource: 'Archive',
  faq: 'FAQs',
  location: 'Locations',
}
