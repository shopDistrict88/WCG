/**
 * Search regression checks. Run: npx tsx scripts/search-check.ts
 */
import { searchIndexHealth } from '../src/search/documents'
import { searchSite } from '../src/search/engine'

const errors: string[] = []

function top(query: string, limit = 5) {
  return searchSite(query, { limit }).hits
}

function expectTop(query: string, urlPart: string, label: string) {
  const hits = top(query)
  if (!hits.some((hit) => hit.url.includes(urlPart))) {
    errors.push(`${label}: "${query}" did not surface ${urlPart}. Got ${hits.map((hit) => hit.url).join(', ') || 'nothing'}`)
  }
}

expectTop('website', '/services/web-design', 'website')
expectTop('I need someone to build me a website', '/services/web-design', 'natural website')
expectTop('web design raleigh', '/services/web-design', 'raleigh web')
expectTop('website pricing', '/pricing', 'pricing')
expectTop('how much does a website cost', '/pricing', 'cost')
expectTop('District88', '/ventures/district88', 'district')
expectTop('Distrct88', '/ventures/district88', 'district typo')
expectTop('Willa', '/ventures/willa', 'willa')
expectTop('Wilaa', '/ventures/willa', 'willa typo')
expectTop('HQ OS', '/ventures/wcg-hq-os', 'hq')
expectTop('Offstage Office', '/ventures/offstage-office', 'offstage')
expectTop('music', '/services/artist-development', 'music')
expectTop('start a clothing brand', '/services/clothing-brand-development', 'clothing')
expectTop('Operation Bloom', '/ventures/velvair-studios', 'bloom')
expectTop('NOVA', '/ventures/divergent-studios', 'nova')
expectTop('Hour25', '/ventures/hour25', 'hour25')
expectTop('BITHXR', '/ventures/bithxr', 'bithxr')
expectTop('Ora', '/ventures/ora', 'ora')
expectTop('Last Exit', '/ventures/last-exit', 'exit')
expectTop('pricing', '/pricing', 'pricing page')
expectTop('contact', '/contact', 'contact')

const empty = searchSite('')
if (empty.hits.length !== 0) errors.push('Empty query returned hits')

const junk = searchSite('zzzz-not-a-real-wcg-topic-9843')
if (junk.hits.length !== 0) errors.push('Nonsense query returned hits')

const privateHit = searchSite('dashboard', { limit: 30 }).hits.find((hit) => hit.url.startsWith('/os') || hit.url.startsWith('/portal'))
if (privateHit) errors.push(`Private URL indexed: ${privateHit.url}`)

const health = searchIndexHealth()
if (health.total < 100) errors.push(`Index looks small: ${health.total}`)
if (!health.byType.venture || health.byType.venture < 15) errors.push('Ventures missing from index')
if (!health.byType.journal || health.byType.journal < 40) errors.push('Journal missing from index')
if (!health.byType.service) errors.push('Services missing from index')

console.log(`Indexed documents: ${health.total}`)
console.log(health.byType)
if (errors.length) {
  console.log('\nFailures:')
  errors.forEach((error) => console.log(`  ${error}`))
  process.exit(1)
}
console.log('\nSearch checks passed')
