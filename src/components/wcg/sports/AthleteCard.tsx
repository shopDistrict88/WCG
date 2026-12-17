import type { ProfileSection } from '../../../content/sports'
import { athleteCardConcept } from '../../../content/sports'
import BuildStatusBadge from '../BuildStatusBadge'
import { RecordLabel } from '../ArchiveComponents'

/**
 * The WCG Athlete Card, rendered as an annotated blueprint.
 *
 * WCG has not recorded a game, so there is no athlete and no performance data.
 * Rather than mock one up with invented numbers, the card is shown as a labelled
 * structure: each slot names what it will hold and stays visibly empty. The
 * layout is the real proposed layout; only the data is absent.
 */
export function AthleteCardBlueprint() {
  return (
    <figure className="border border-mineral bg-paper-warm p-5 sm:p-8">
      <div className="mx-auto max-w-sm border border-mineral-dark bg-paper">
        {/* Portrait slot */}
        <div
          className="border-b border-mineral-dark bg-paper-warm flex items-center justify-center"
          style={{ aspectRatio: '4/5' }}
          role="img"
          aria-label="Slot: editorial athlete portrait. No image, because no athlete profiles exist yet."
        >
          <span className="wcg-meta">Portrait</span>
        </div>

        {/* Identity slot */}
        <div className="p-5 border-b border-mineral">
          <span className="wcg-meta">Athlete Name</span>
          <div className="mt-2 h-px w-2/3 bg-mineral-dark" aria-hidden="true" />
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
            {['Sport', 'Position', 'Team'].map((field) => (
              <span key={field} className="wcg-meta text-muted-light">
                {field}
              </span>
            ))}
          </div>
        </div>

        {/* Record slot */}
        <div className="p-5 border-b border-mineral">
          <span className="wcg-meta">Performance Record</span>
          <div className="mt-3 grid grid-cols-3 gap-px bg-mineral">
            {['stat-a', 'stat-b', 'stat-c'].map((slot) => (
              <div key={slot} className="bg-paper py-4 text-center">
                <span className="block font-display text-2xl text-muted-light" aria-hidden="true">
                  ·
                </span>
                <span className="mt-1 block wcg-meta text-muted-light">Stat</span>
              </div>
            ))}
          </div>
          <p className="mt-3 wcg-caption text-muted-light">
            Populated only from games WCG recorded.
          </p>
        </div>

        {/* Credential slot */}
        <div className="p-5 flex items-center justify-between gap-4">
          <div>
            <span className="wcg-meta">Credential</span>
            <p className="mt-1 wcg-caption text-muted-light">Verification · Share · Download</p>
          </div>
          <div
            className="w-12 h-12 border border-mineral-dark bg-paper-warm shrink-0"
            aria-hidden="true"
          />
        </div>
      </div>

      <figcaption className="mt-6 wcg-caption text-muted text-center max-w-md mx-auto">
        Structural concept. Every slot is intentionally empty. WCG has not recorded a game, so
        there is no data to place in one.
      </figcaption>
    </figure>
  )
}

/** The slots on the card, described rather than filled. */
export function AthleteCardSlots() {
  return (
    <ul className="space-y-0 border-t border-mineral">
      {athleteCardConcept.slots.map((slot) => (
        <li
          key={slot.id}
          className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-4 border-b border-mineral items-baseline"
        >
          <span className="sm:col-span-4 font-display text-base text-ink">{slot.label}</span>
          <span className="sm:col-span-8 wcg-caption text-muted">{slot.note}</span>
        </li>
      ))}
    </ul>
  )
}

/** The full athlete profile model, grouped by section and labelled by status. */
export function ProfileSchema({ sections }: { sections: ProfileSection[] }) {
  return (
    <div className="space-y-0">
      {sections.map((section) => (
        <section
          key={section.id}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 border-t border-mineral"
          aria-labelledby={`profile-${section.id}`}
        >
          <div className="md:col-span-3">
            <RecordLabel>Section</RecordLabel>
            <h3 id={`profile-${section.id}`} className="mt-2 font-display text-lg text-ink">
              {section.label}
            </h3>
            <div className="mt-3">
              <BuildStatusBadge status={section.status} />
            </div>
          </div>

          <dl className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-0">
            {section.fields.map((field) => (
              <div key={field.id} className="border-b border-mineral py-2.5">
                <dt className="wcg-caption font-mono text-charcoal">{field.label}</dt>
                <dd className="wcg-caption text-muted-light">{field.note}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  )
}
