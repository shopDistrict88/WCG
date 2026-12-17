import { Link } from 'react-router-dom'
import type { Venture } from '../../../content/types'
import {
  classificationLabels,
  relationshipLabels,
  categoryLabels,
  pageModeLabels,
} from '../../../content/site'
import { getJournalEntry } from '../../../content/journal'
import { getVentureBySlug } from '../../../content/ventures'
import VentureStatusBadge from '../ArchiveComponents'
import { RecordLabel } from '../ArchiveComponents'

interface VentureRecordHeaderProps {
  venture: Venture
}

export function VentureRecordHeader({ venture }: VentureRecordHeaderProps) {
  const { record } = venture

  return (
    <header className="wcg-record-header">
      <div
        className="h-1 w-full mb-6"
        style={{ backgroundColor: venture.identityColor }}
        aria-hidden="true"
      />

      {record.subRecord && record.parentSlug && (
        <p className="mb-4 wcg-caption">
          Sub-record of{' '}
          <Link to={`/ventures/${record.parentSlug}`} className="wcg-link wcg-focus">
            {record.parentSlug.replace(/-/g, ' ')}
          </Link>
        </p>
      )}

      <div className="flex flex-wrap gap-x-4 gap-y-2 mb-4">
        <RecordLabel>{venture.id}</RecordLabel>
        <RecordLabel>{relationshipLabels[venture.relationship]}</RecordLabel>
        <RecordLabel>{pageModeLabels[venture.pageMode]}</RecordLabel>
      </div>

      <h1 className="wcg-title text-balance">{venture.name}</h1>
      <p className="mt-4 wcg-body text-muted max-w-2xl">{venture.shortDescription}</p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <VentureStatusBadge status={venture.status} />
        {venture.category.map((cat) => (
          <span key={cat} className="wcg-caption border border-mineral px-2 py-0.5">
            {categoryLabels[cat] ?? cat}
          </span>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 wcg-caption font-mono">
        <div>
          <span className="text-muted-light block wcg-meta mb-1">Phase</span>
          {venture.currentPhase}
        </div>
        <div>
          <span className="text-muted-light block wcg-meta mb-1">Initiated</span>
          {venture.startYear}
        </div>
        <div>
          <span className="text-muted-light block wcg-meta mb-1">Updated</span>
          {venture.lastUpdated}
        </div>
        <div>
          <span className="text-muted-light block wcg-meta mb-1">Classification</span>
          {classificationLabels[venture.classification]}
        </div>
      </div>

      <div className="mt-6 border-l-2 border-accent pl-4 wcg-body text-charcoal max-w-3xl">
        {record.statusStatement}
      </div>
    </header>
  )
}

interface RecordSectionProps {
  title: string
  children: React.ReactNode
  id?: string
}

export function RecordSection({ title, children, id }: RecordSectionProps) {
  return (
    <section id={id} className="border-t border-mineral pt-8 mt-8">
      <h2 className="wcg-meta mb-4">{title}</h2>
      <div className="wcg-body space-y-4 text-charcoal max-w-3xl">{children}</div>
    </section>
  )
}

interface FeatureGroupsBlockProps {
  groups: { title: string; description?: string; items: string[] }[]
  note?: string
}

export function FeatureGroupsBlock({ groups, note }: FeatureGroupsBlockProps) {
  return (
    <section className="border-t border-mineral pt-8 mt-8">
      <h2 className="wcg-meta mb-2">Systems & Features</h2>
      {note && <p className="wcg-caption text-muted mb-6 max-w-2xl">{note}</p>}
      <div className="space-y-6">
        {groups.map((group) => (
          <div key={group.title} className="border border-mineral p-5">
            <h3 className="font-display text-base text-ink">{group.title}</h3>
            {group.description && (
              <p className="mt-1 wcg-caption text-muted">{group.description}</p>
            )}
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
              {group.items.map((item) => (
                <li key={item} className="wcg-caption text-charcoal flex gap-2">
                  <span className="text-accent shrink-0">:</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

interface ModulesBlockProps {
  modules: { name: string; description: string; capabilities: string[] }[]
}

export function ModulesBlock({ modules }: ModulesBlockProps) {
  return (
    <section className="border-t border-mineral pt-8 mt-8">
      <h2 className="wcg-meta mb-6">Planned Modules</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-mineral border border-mineral">
        {modules.map((mod) => (
          <div key={mod.name} className="bg-paper p-5">
            <h3 className="font-display text-base text-ink">{mod.name}</h3>
            <p className="mt-2 wcg-caption text-muted">{mod.description}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {mod.capabilities.map((cap) => (
                <li key={cap} className="wcg-caption border border-mineral px-2 py-0.5 text-muted">
                  {cap}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

interface CollectionsBlockProps {
  collections: { name: string; description: string; themes?: string[]; products?: string[] }[]
}

export function CollectionsBlock({ collections }: CollectionsBlockProps) {
  return (
    <section className="border-t border-mineral pt-8 mt-8">
      <h2 className="wcg-meta mb-6">Collections & Products</h2>
      {collections.map((col) => (
        <article key={col.name} className="mb-8 border border-mineral p-6">
          <h3 className="font-display text-lg text-ink">{col.name}</h3>
          <p className="mt-2 wcg-body text-muted">{col.description}</p>
          {col.themes && (
            <div className="mt-4">
              <span className="wcg-meta">Themes</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {col.themes.map((t) => (
                  <span key={t} className="wcg-caption border border-mineral px-2 py-0.5">{t}</span>
                ))}
              </div>
            </div>
          )}
          {col.products && (
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-1">
              {col.products.map((p) => (
                <li key={p} className="wcg-caption flex gap-2">
                  <span className="text-accent">:</span>{p}
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </section>
  )
}

interface ClientCaseStudyBlockProps {
  scope: NonNullable<Venture['record']['clientScope']>
}

export function ClientCaseStudyBlock({ scope }: ClientCaseStudyBlockProps) {
  return (
    <section className="border-t border-mineral pt-8 mt-8">
      <h2 className="wcg-meta mb-6">Client Case Study</h2>
      <div className="border border-mineral p-6 space-y-6">
        <div>
          <h3 className="wcg-meta mb-2">Client Need</h3>
          <p className="wcg-body text-muted">{scope.need}</p>
        </div>
        <div>
          <h3 className="wcg-meta mb-2">WCG Contribution</h3>
          <ul className="space-y-1">
            {scope.wcgContribution.map((item) => (
              <li key={item} className="wcg-body flex gap-2">
                <span className="text-accent shrink-0">:</span>{item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="wcg-meta mb-2">Deliverables</h3>
          <ul className="space-y-1">
            {scope.deliverables.map((item) => (
              <li key={item} className="wcg-caption text-charcoal flex gap-2">
                <span className="text-muted shrink-0">·</span>{item}
              </li>
            ))}
          </ul>
        </div>
        {scope.releaseConcepts && (
          <div>
            <h3 className="wcg-meta mb-2">Release Concepts</h3>
            <div className="flex flex-wrap gap-2">
              {scope.releaseConcepts.map((r) => (
                <span key={r} className="font-display text-sm border border-mineral px-3 py-1">{r}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

interface MilestonesBlockProps {
  milestones: Venture['record']['milestones']
}

export function MilestonesBlock({ milestones }: MilestonesBlockProps) {
  if (!milestones?.length) return null
  return (
    <section className="border-t border-mineral pt-8 mt-8">
      <h2 className="wcg-meta mb-6">Development Timeline</h2>
      <ol className="space-y-0 border-l border-mineral ml-2">
        {milestones.map((m) => (
          <li key={m.label} className="relative pl-6 pb-6">
            <span className="absolute left-0 top-1.5 w-2 h-2 -translate-x-1/2 bg-accent rounded-full" aria-hidden="true" />
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-display text-base text-ink">{m.label}</span>
              <span className="wcg-caption font-mono text-muted">
                {m.date ?? 'Date not publicly recorded'}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

interface RelatedWorkBlockProps {
  venture: Venture
}

export function RelatedWorkBlock({ venture }: RelatedWorkBlockProps) {
  const hasRelated = venture.relatedVentures?.length || venture.relatedJournal?.length
  if (!hasRelated) return null

  return (
    <section className="border-t border-mineral pt-8 mt-8">
      <h2 className="wcg-meta mb-4">Related Work</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {venture.relatedVentures && venture.relatedVentures.length > 0 && (
          <div>
            <h3 className="wcg-caption font-mono text-muted mb-2">Related Ventures</h3>
            <ul className="space-y-2">
              {venture.relatedVentures.map((slug) => {
                const related = getVentureBySlug(slug)
                return (
                  <li key={slug}>
                    <Link to={`/ventures/${slug}`} className="wcg-link text-small wcg-focus">
                      {related?.name ?? slug.replace(/-/g, ' ')} →
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
        {venture.relatedJournal && venture.relatedJournal.length > 0 && (
          <div>
            <h3 className="wcg-caption font-mono text-muted mb-2">Journal</h3>
            <ul className="space-y-2">
              {venture.relatedJournal.map((slug) => {
                const entry = getJournalEntry(slug)
                return (
                  <li key={slug}>
                    <Link to={`/journal/${slug}`} className="wcg-link text-small wcg-focus">
                      {entry?.title ?? slug.replace(/-/g, ' ')} →
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}

interface ModeVisualProps {
  venture: Venture
}

export function VentureRecordBody({ venture }: { venture: Venture }) {
  const { record } = venture

  return (
    <>
      <RecordSection title="Project Introduction">
        <p>{record.introduction}</p>
      </RecordSection>

      <RecordSection title="Why It Exists">
        <p>{record.whyItExists}</p>
      </RecordSection>

      <RecordSection title="Core Idea">
        <p>{record.coreIdea}</p>
      </RecordSection>

      <RecordSection title="Current Direction">
        <p>{record.currentDirection}</p>
      </RecordSection>

      {record.productOrPlatform && (
        <RecordSection title="Product or Platform">
          <p>{record.productOrPlatform}</p>
        </RecordSection>
      )}

      <RecordSection title="WCG's Role">
        <p>{record.wcgRole}</p>
      </RecordSection>

      {record.developmentRecord && record.developmentRecord.length > 0 && (
        <section className="border-t border-mineral pt-8 mt-8">
          <h2 className="wcg-meta mb-4">Development Record</h2>
          <div className="space-y-4">
            {record.developmentRecord.map((entry) => (
              <div key={entry.label} className="grid grid-cols-1 md:grid-cols-12 gap-2 border-l-2 border-mineral pl-4">
                <div className="md:col-span-3 font-display text-sm text-ink">{entry.label}</div>
                <div className="md:col-span-7 wcg-caption text-muted">{entry.note}</div>
                <div className="md:col-span-2 wcg-caption font-mono text-muted-light">{entry.date ?? ':'}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <RecordSection title="Current Status">
        <p>{record.currentStatus}</p>
      </RecordSection>

      <RecordSection title="Future Direction">
        <p>{record.futureDirection}</p>
      </RecordSection>

      {record.fashionComparison && (
        <RecordSection title="Position in WCG Fashion Ecosystem">
          <p>{record.fashionComparison}</p>
        </RecordSection>
      )}

      {record.themes && (
        <section className="border-t border-mineral pt-8 mt-8">
          <h2 className="wcg-meta mb-4">Themes</h2>
          <div className="flex flex-wrap gap-2">
            {record.themes.map((t) => (
              <span key={t} className="wcg-caption border border-mineral px-3 py-1">{t}</span>
            ))}
          </div>
        </section>
      )}

      {record.safetyNotes && (
        <section className="border-t border-mineral pt-8 mt-8">
          <h2 className="wcg-meta mb-4">Safety & Responsibility</h2>
          <ul className="space-y-2 max-w-2xl">
            {record.safetyNotes.map((note) => (
              <li key={note} className="wcg-caption text-muted flex gap-2">
                <span className="text-accent shrink-0">!</span>{note}
              </li>
            ))}
          </ul>
        </section>
      )}

      {record.openQuestions && (
        <section className="border-t border-mineral pt-8 mt-8">
          <h2 className="wcg-meta mb-4">Open Questions</h2>
          <ul className="space-y-2">
            {record.openQuestions.map((q) => (
              <li key={q} className="wcg-body text-muted flex gap-2">
                <span className="shrink-0">?</span>{q}
              </li>
            ))}
          </ul>
        </section>
      )}

      {record.featureGroups && (
        <FeatureGroupsBlock
          groups={record.featureGroups}
          note={
            venture.slug === 'district88'
              ? 'Seller tier pricing and fulfillment workflows are planning information: not guaranteed public pricing or final operational procedures.'
              : undefined
          }
        />
      )}

      {record.modules && <ModulesBlock modules={record.modules} />}
      {record.collections && <CollectionsBlock collections={record.collections} />}
      {record.clientScope && <ClientCaseStudyBlock scope={record.clientScope} />}

      <MilestonesBlock milestones={record.milestones} />
      <RelatedWorkBlock venture={venture} />
    </>
  )
}

export function ModeVisualAside({ venture }: ModeVisualProps) {
  const modeLabels: Record<string, string> = {
    platform: 'Platform architecture: wireframes and system maps preferred over polished mockups',
    fashion: 'Material studies, construction details, and sampling imagery',
    cultural: 'Writing, texture, and editorial composition',
    'product-concept': 'Character studies, shape exploration, and packaging experiments',
    'client-case-study': 'Process documentation and deliverable studies',
    photography: 'Full-image sequences and contact sheets',
  }

  const asideNote =
    venture.slug === 'offstage-office'
      ? 'Session notes, file labels, and organized link systems: a working-office atmosphere without music-industry clichés'
      : venture.slug === 'hour25'
        ? 'Typography, time motifs, and structured product markers: no finished cans or unconfirmed product claims'
        : modeLabels[venture.pageMode] ?? 'Development documentation and process materials'

  return (
    <aside className="lg:col-span-4 space-y-6">
      <div
        className="h-1 w-full"
        style={{ backgroundColor: venture.identityColor }}
        aria-hidden="true"
      />
      <div className="border border-mineral p-5">
        <h2 className="wcg-meta mb-3">Record Mode</h2>
        <p className="wcg-caption text-muted">{asideNote}</p>
      </div>
      <div className="border border-mineral p-5">
        <h2 className="wcg-meta mb-3">Capabilities Applied</h2>
        <ul className="space-y-1">
          {venture.keyObjectives.map((obj) => (
            <li key={obj} className="wcg-caption text-charcoal flex gap-2">
              <span className="text-accent shrink-0">:</span>{obj}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
