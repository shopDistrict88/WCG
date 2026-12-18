import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import SeoHead from '../components/wcg/SeoHead'
import { PageHeader, Rule } from '../components/wcg/ArchiveComponents'
import {
  VentureIndexRow,
  VentureEditorialCard,
  VentureFilterBar,
  DirectoryViewTabs,
  GroupedVentureList,
  EcosystemComparison,
  TechnologyDiagram,
} from '../components/wcg/VentureComponents'
import { ventures } from '../content/ventures'
import { getCorePageSeo } from '../seo/pages'
import { venturesCollectionSchema } from '../seo/structured-data'
import { siteMeta, venturesIntroCopy, clientWorkIntroCopy, relationshipLabels, statusLabels, categoryLabels, ventureStageMap, ventureStageLabels } from '../content/site'
import { fashionEcosystem, technologyEcosystem, creativeEcosystem } from '../content/ecosystems'
import { searchJournal, searchVentures } from '../content/search'
import { JournalEntryCard } from '../components/wcg/JournalComponents'
import type { DirectoryViewMode, Venture } from '../content/types'

function groupByStatus(items: Venture[]) {
  const order = ['active', 'in-production', 'in-development', 'sampling', 'prototype', 'client-development', 'evolving', 'research', 'pre-launch', 'internal-testing', 'paused', 'archived']
  return order
    .map((status) => ({
      label: statusLabels[status] ?? status,
      ventures: items.filter((v) => v.status === status),
    }))
    .filter((g) => g.ventures.length > 0)
}

function groupByIndustry(items: Venture[]) {
  const categories = [...new Set(items.flatMap((v) => v.category))]
  return categories
    .sort()
    .map((cat) => ({
      label: categoryLabels[cat] ?? cat,
      ventures: items.filter((v) => v.category.includes(cat)),
    }))
}

function groupByRelationship(items: Venture[]) {
  const relationships = [...new Set(items.map((v) => v.relationship))]
  return relationships
    .map((rel) => ({
      label: relationshipLabels[rel] ?? rel,
      ventures: items.filter((v) => v.relationship === rel),
    }))
    .filter((g) => g.ventures.length > 0)
}

export default function VenturesPage() {
  const seo = getCorePageSeo('ventures')
  const [searchParams, setSearchParams] = useSearchParams()
  const [viewMode, setViewMode] = useState<DirectoryViewMode>('index')
  const [filters, setFilters] = useState<{ relationship?: string; status?: string; category?: string }>({})

  const stage = searchParams.get('stage') ?? undefined
  const categoryFromUrl = searchParams.get('category') ?? undefined
  const query = searchParams.get('q') ?? ''
  const stageStatuses = stage ? ventureStageMap[stage] : undefined

  const filtered = useMemo(() => {
    const category = filters.category ?? categoryFromUrl
    const listed = ventures.filter((v) => {
      if (v.visibility !== 'public') return false
      if (filters.relationship && v.relationship !== filters.relationship) return false
      if (filters.status && v.status !== filters.status) return false
      if (stageStatuses && !stageStatuses.includes(v.status)) return false
      if (category && !v.category.includes(category as never)) return false
      return true
    })
    return searchVentures(query, listed)
  }, [filters, stageStatuses, categoryFromUrl, query])

  const journalMatches = useMemo(
    () => (query.trim() ? searchJournal(query) : []),
    [query],
  )

  const handleFilterChange = (key: string, value: string | undefined) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
    if (key === 'status' && stage) {
      const next = new URLSearchParams(searchParams)
      next.delete('stage')
      setSearchParams(next, { replace: true })
    }
    if (key === 'category') {
      const next = new URLSearchParams(searchParams)
      if (value) next.set('category', value)
      else next.delete('category')
      setSearchParams(next, { replace: true })
    }
  }

  const handleQueryChange = (value: string) => {
    const next = new URLSearchParams(searchParams)
    if (value.trim()) next.set('q', value)
    else next.delete('q')
    setSearchParams(next, { replace: true })
  }

  return (
    <>
      <SeoHead
        title={seo.seoTitle}
        description={seo.seoDescription}
        path={seo.path}
        titleAsIs
        jsonLd={venturesCollectionSchema()}
      />

      <div className="wcg-container wcg-section">
        <PageHeader
          metadata={['Venture Directory', 'Public Operating Record', siteMeta.documentEdition]}
          title={seo.h1}
          subtitle={venturesIntroCopy}
          recordId="VD-001"
          lastUpdated={siteMeta.siteRevision}
        />

        <DirectoryViewTabs active={viewMode} onChange={setViewMode} />

        {stage && ventureStageLabels[stage] && (
          <p className="mb-6 wcg-caption text-muted">
            Showing {ventureStageLabels[stage].toLowerCase()} ventures.{' '}
            <Link to="/ventures" className="wcg-link wcg-focus">
              Clear
            </Link>
          </p>
        )}

        <VentureFilterBar
          activeFilters={{
            ...filters,
            category: filters.category ?? categoryFromUrl,
          }}
          onFilterChange={handleFilterChange}
          resultCount={filtered.length}
          query={query}
          onQueryChange={handleQueryChange}
        />

        {viewMode === 'index' && (
          <>
            <div className="hidden md:grid md:grid-cols-12 gap-4 pb-2 border-b border-mineral wcg-meta sticky top-12 md:top-14 bg-paper z-10 py-2">
              <div className="col-span-1">Ref.</div>
              <div className="col-span-2">Venture</div>
              <div className="col-span-2">Relationship</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-3">Description</div>
              <div className="col-span-2">Updated</div>
            </div>
            {filtered.length === 0 ? (
              <p className="py-12 wcg-body text-muted">No ventures match the current filters.</p>
            ) : (
              filtered.map((v) => <VentureIndexRow key={v.id} venture={v} />)
            )}
          </>
        )}

        {viewMode === 'editorial' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((v) => (
              <VentureEditorialCard key={v.id} venture={v} />
            ))}
          </div>
        )}

        {viewMode === 'status' && <GroupedVentureList groups={groupByStatus(filtered)} />}
        {viewMode === 'industry' && <GroupedVentureList groups={groupByIndustry(filtered)} />}
        {viewMode === 'relationship' && <GroupedVentureList groups={groupByRelationship(filtered)} />}

        {journalMatches.length > 0 && (
          <section className="border-t border-mineral pt-10 mt-10" aria-label="Journal results">
            <h2 className="wcg-heading mb-2">Journal</h2>
            <p className="wcg-caption text-muted mb-2">
              {journalMatches.length} entr{journalMatches.length === 1 ? 'y' : 'ies'} matching “{query.trim()}”
            </p>
            <div>
              {journalMatches.map((entry) => (
                <JournalEntryCard key={entry.id} entry={entry} />
              ))}
            </div>
          </section>
        )}

        {!query.trim() && (
        <>
        <section className="border-t border-mineral pt-10 mt-10">
          <h2 className="wcg-heading mb-3">How the portfolio is organized</h2>
          <p className="wcg-body text-muted max-w-3xl mb-6">
            Wilson Collective Group is the parent. The ventures below are independent in identity and uneven in maturity.
            Shared infrastructure — HQ OS and, later, Willa — is internal. Links between a fashion label and District88, or between Offstage Office and a collaboration, are potential. They are not live integrations.
            A venture in development is not a business already serving customers.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-mineral border border-mineral">
            {[
              ['Technology and infrastructure', ['wcg-hq-os', 'willa']],
              ['Commerce and culture', ['district88']],
              ['Entertainment and creative services', ['offstage-office']],
              ['Consumer products', ['hour25', 'ora']],
              ['Fashion and creative brands', ['divergent-studios', 'bithxr', 'kaivin', 'velvair-studios', 'vesper-novale', 'eternal-consequences']],
              ['Culture and reflection', ['aftermidnightstatic', 'canwejustalllove']],
              ['Automotive', ['last-exit']],
            ].map(([title, slugs]) => (
              <div key={title as string} className="bg-paper p-5">
                <h3 className="font-display text-base text-ink">{title as string}</h3>
                <ul className="mt-3 space-y-1">
                  {(slugs as string[]).map((slug) => {
                    const venture = ventures.find((item) => item.slug === slug)
                    return (
                      <li key={slug}>
                        <Link to={`/ventures/${slug}`} className="wcg-link wcg-focus">
                          {venture?.name ?? slug}
                        </Link>
                        <span className="wcg-caption text-muted"> · {venture ? statusLabels[venture.status] : ''}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <EcosystemComparison
          title="WCG Fashion Ecosystem"
          summary="WCG operates multiple fashion ventures because each serves a different audience, aesthetic, and business model. They are not merged into one portfolio."
          entries={fashionEcosystem}
        />

        <TechnologyDiagram
          entries={technologyEcosystem.entries}
          connections={technologyEcosystem.connections}
        />

        <section className="border-t border-mineral pt-10 mt-10">
          <h2 className="wcg-heading mb-4">Creative & Community Ecosystem</h2>
          <p className="wcg-body text-muted max-w-3xl mb-8">{creativeEcosystem.summary}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-mineral border border-mineral">
            {creativeEcosystem.entries.map((entry) => (
              <Link
                key={entry.slug}
                to={`/ventures/${entry.slug}`}
                className="bg-paper p-5 hover:bg-paper-warm transition-colors wcg-focus no-underline block"
              >
                <h3 className="font-display text-base text-ink">{entry.name}</h3>
                <p className="mt-1 wcg-caption text-muted">{entry.focus}</p>
              </Link>
            ))}
          </div>
        </section>

        <Rule className="my-12" />

        <section>
          <h2 className="wcg-heading mb-4">Client Work</h2>
          <p className="wcg-body text-muted max-w-3xl mb-6">{clientWorkIntroCopy}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filtered
              .filter((v) => v.relationship === 'wcg-client-partnership' || v.relationship === 'wcg-client-project')
              .map((v) => (
                <Link
                  key={v.id}
                  to={`/ventures/${v.slug}`}
                  className="border border-mineral p-5 hover:border-accent transition-colors wcg-focus no-underline block"
                >
                  <span className="wcg-meta">{relationshipLabels[v.relationship]}</span>
                  <h3 className="font-display text-base text-ink mt-2">{v.name}</h3>
                  <p className="mt-2 wcg-caption text-muted">{v.shortDescription}</p>
                </Link>
              ))}
          </div>
        </section>

        <div className="mt-12 pt-8 border-t border-mineral">
          <Link to="/partnerships" className="wcg-link text-small wcg-focus">
            Partnership inquiries →
          </Link>
        </div>
        </>
        )}
      </div>
    </>
  )
}
