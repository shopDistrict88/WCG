import { Link } from 'react-router-dom'
import SeoHead from '../../components/wcg/SeoHead'
import { RecordLabel, Rule } from '../../components/wcg/ArchiveComponents'
import { DivisionLinkGrid, SportsShell } from '../../components/wcg/sports'
import {
  DisclaimerNote,
  DivisionCTA,
  SectionHeading,
  StatementBlock,
} from '../../components/wcg/DivisionComponents'
import BuildStatusBadge from '../../components/wcg/BuildStatusBadge'
import { getCorePageSeo } from '../../seo/pages'
import {
  crossoverArguments,
  crossoverBody,
  crossoverProjects,
  crossoverStatement,
  divisionLinks,
} from '../../content/sports'

const seo = getCorePageSeo('sportsCulture')

export default function SportsCulturePage() {
  return (
    <>
      <SeoHead title={seo.seoTitle} description={seo.seoDescription} path={seo.path} titleAsIs />

      <SportsShell
        current="/sports/culture"
        crumbs={[
          { label: 'Home', href: '/home' },
          { label: 'Sports', href: '/sports' },
          { label: 'Culture' },
        ]}
      >
        <header className="border-b border-mineral pb-12 mb-12">
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
            <RecordLabel>Sports × Entertainment</RecordLabel>
            <BuildStatusBadge status="in-development" />
          </div>
          <h1 className="wcg-display text-balance max-w-4xl">
            <span className="block">{crossoverStatement.headline[0]}</span>
            <span className="block text-muted">{crossoverStatement.headline[1]}</span>
          </h1>
        </header>

        <StatementBlock lines={crossoverArguments} className="mb-16" />

        <section className="wcg-section-tight">
          <div className="wcg-reading space-y-5">
            {crossoverBody.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="wcg-body text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section className="wcg-section-tight" aria-labelledby="projects-heading">
          <SectionHeading
            titleId="projects-heading"
            label="Potential projects"
            title="The work that only exists because both branches share a company."
            body="All future. None produced, scheduled, or announced."
          />
          <ul className="border-t border-mineral">
            {crossoverProjects.map((project) => (
              <li
                key={project.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-8 border-b border-mineral items-start"
              >
                <span className="md:col-span-2 wcg-meta">{project.code}</span>
                <div className="md:col-span-4">
                  <h3 className="font-display text-xl text-ink">{project.name}</h3>
                  <div className="mt-3">
                    <BuildStatusBadge status={project.status} />
                  </div>
                </div>
                <p className="md:col-span-6 wcg-body text-muted text-sm">{project.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <Rule className="my-4" />

        <section className="wcg-section-tight" aria-labelledby="links-heading">
          <SectionHeading
            titleId="links-heading"
            label="Inside WCG"
            title="The rest of the company this uses."
          />
          <DivisionLinkGrid links={divisionLinks} />
        </section>

        <DivisionCTA
          title="Two branches. One division."
          body="Sports is more than the game. Entertainment is more than the stage. WCG builds the systems, brands, media, products, and experiences around both."
          primaryHref="/entertainment"
          primaryLabel="WCG Entertainment"
          secondaryHref="/sports/future"
          secondaryLabel="Experiences & All Day"
          tertiaryHref="/sports"
          tertiaryLabel="Back to WCG Sports →"
        />

        <DisclaimerNote>
          No collaborations, releases, or live experiences have been produced under this banner.
          The intersection is the strategy. The work is still ahead of it.
        </DisclaimerNote>

        <p className="mt-8">
          <Link to="/journal/i-dont-want-wcg-entertainment-to-look-like-everyone-else" className="wcg-link text-small wcg-focus">
            From the journal: I Don&apos;t Want WCG Entertainment to Look Like Everyone Else
          </Link>
        </p>
      </SportsShell>
    </>
  )
}
