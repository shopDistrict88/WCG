import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import SeoHead from '../../components/wcg/SeoHead'
import Breadcrumbs from '../../components/wcg/Breadcrumbs'
import NotFoundPage from '../NotFoundPage'
import {
  getGrowthPage,
  placePages,
  servicePages,
  type GrowthPage,
} from '../../content/growth/pages'
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from '../../seo/structured-data'
import { trackEvent } from '../../seo/analytics'
import { siteMeta } from '../../content/site'

const WEB3FORMS_KEY = '16754d4d-bc50-4439-9058-cd2d2708502c'

function Article({ page }: { page: GrowthPage }) {
  const crumbs: { label: string; href?: string }[] = [{ label: 'Home', href: '/home' }]
  if (page.path.startsWith('/services/')) {
    crumbs.push({ label: 'Services', href: '/services' })
  } else if (page.path.startsWith('/locations/') && page.path !== '/locations/raleigh') {
    crumbs.push({ label: 'Raleigh', href: '/locations/raleigh' })
  }
  crumbs.push({ label: page.kicker })

  const jsonLd: object[] = [
    webPageSchema({ path: page.path, name: page.seoTitle, description: page.seoDescription }),
    breadcrumbSchema(crumbs.map((item) => ({ name: item.label, url: item.href }))),
  ]
  if (page.path.startsWith('/services/') && page.path !== '/services') {
    jsonLd.push(serviceSchema({ path: page.path, name: page.h1, description: page.seoDescription }))
  }
  if (page.faqs && page.faqs.length > 0) {
    jsonLd.push(faqSchema(page.faqs))
  }

  return (
    <>
      <SeoHead
        title={page.seoTitle}
        description={page.seoDescription}
        path={page.path}
        titleAsIs
        jsonLd={jsonLd}
      />
      <article className="wcg-container wcg-section">
        <Breadcrumbs items={crumbs} includeSchema={false} />
        <p className="wcg-meta mb-4">{page.kicker}</p>
        <h1 className="wcg-display text-balance max-w-3xl">{page.h1}</h1>
        <p className="mt-8 wcg-body text-muted max-w-2xl">{page.lede}</p>

        {page.slug === 'services' && (
          <ul className="mt-14 border-t border-mineral">
            {servicePages.map((service) => (
              <li key={service.path} className="border-b border-mineral py-8">
                <p className="wcg-meta mb-2">{service.kicker}</p>
                <h2 className="font-display text-2xl text-ink">
                  <Link to={service.path} className="wcg-link wcg-focus">
                    {service.h1}
                  </Link>
                </h2>
                <p className="mt-3 wcg-body text-muted max-w-2xl">{service.lede}</p>
              </li>
            ))}
          </ul>
        )}

        {page.sections.map((section) => (
          <section key={section.id} id={section.id} className="mt-14 max-w-2xl">
            <h2 className="wcg-heading">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="mt-4 wcg-body text-muted">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        {page.points?.map((group) => (
          <section key={group.heading} className="mt-14 max-w-2xl">
            <h2 className="wcg-heading">{group.heading}</h2>
            <ul className="mt-4 space-y-2">
              {group.items.map((item) => (
                <li key={item} className="wcg-body text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}

        {page.faqs && page.faqs.length > 0 && (
          <section className="mt-14 max-w-2xl" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="wcg-heading">
              Questions
            </h2>
            <dl className="mt-6 space-y-8">
              {page.faqs.map((faq) => (
                <div key={faq.q}>
                  <dt className="font-display text-xl text-ink">{faq.q}</dt>
                  <dd className="mt-2 wcg-body text-muted">{faq.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {page.slug === 'start' && <ProjectForm />}

        <nav aria-label="Related" className="mt-16 flex flex-wrap gap-x-5 gap-y-2 wcg-caption border-t border-mineral pt-8">
          {page.links.map((link) => (
            <Link key={link.href + link.label} to={link.href} className="wcg-link wcg-focus">
              {link.label}
            </Link>
          ))}
        </nav>
      </article>
    </>
  )
}

function ProjectForm() {
  const [params] = useSearchParams()
  const requested = params.get('service')
  const preset = servicePages.find((service) => service.kicker.toLowerCase() === (requested ?? '').toLowerCase())
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    business: '',
    service: preset?.kicker ?? 'Websites',
    website: '',
    budget: 'I would rather discuss this',
    timeline: '',
    description: '',
  })

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Project inquiry: ${form.service}: ${form.name}`,
          from_name: form.name,
          replyto: form.email,
          name: form.name,
          email: form.email,
          phone: form.phone || 'Not provided',
          business: form.business || 'Not provided',
          service: form.service,
          website: form.website || 'None',
          budget: form.budget,
          timeline: form.timeline || 'Not specified',
          description: form.description,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setSubmitted(true)
        trackEvent('project_inquiry_submitted', { service: form.service })
      } else {
        setError('The form did not send. Email support@wilsoncollectivegroup.com and the note will still reach the studio.')
      }
    } catch {
      setError('The form did not send. Check the connection, or email support@wilsoncollectivegroup.com.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <p className="mt-14 wcg-body text-charcoal max-w-2xl" role="status">
        The note was sent. A reply will come by email if the project is something the studio can take. This is not a contract.
      </p>
    )
  }

  const field = 'w-full bg-transparent border-b border-mineral text-ink py-3 focus:outline-none focus:border-ink placeholder:text-muted wcg-focus'

  return (
    <form onSubmit={onSubmit} className="mt-14 max-w-xl space-y-6">
      <p className="wcg-caption text-muted">
        Required fields are name, email, and a description. The note is emailed to {siteMeta.email}. It is not published and it is not added to HQ OS.
      </p>
      <div>
        <label htmlFor="project-name" className="wcg-meta block mb-2">Name</label>
        <input id="project-name" required autoComplete="name" className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </div>
      <div>
        <label htmlFor="project-email" className="wcg-meta block mb-2">Email</label>
        <input id="project-email" type="email" required autoComplete="email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </div>
      <div>
        <label htmlFor="project-phone" className="wcg-meta block mb-2">Phone, optional</label>
        <input id="project-phone" type="tel" autoComplete="tel" className={field} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      </div>
      <div>
        <label htmlFor="project-business" className="wcg-meta block mb-2">Business or project name</label>
        <input id="project-business" className={field} value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} />
      </div>
      <div>
        <label htmlFor="project-service" className="wcg-meta block mb-2">Service</label>
        <select id="project-service" className={field} value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
          {servicePages.map((service) => (
            <option key={service.path}>{service.kicker}</option>
          ))}
          <option>Not sure yet</option>
        </select>
      </div>
      <div>
        <label htmlFor="project-website" className="wcg-meta block mb-2">Existing website, optional</label>
        <input id="project-website" type="url" className={field} placeholder="https://" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
      </div>
      <div>
        <label htmlFor="project-budget" className="wcg-meta block mb-2">Budget</label>
        <select id="project-budget" className={field} value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}>
          <option>I would rather discuss this</option>
          <option>I have a budget in mind and will describe it</option>
          <option>I am exploring and do not have a number yet</option>
        </select>
      </div>
      <div>
        <label htmlFor="project-timeline" className="wcg-meta block mb-2">Timing, optional</label>
        <input id="project-timeline" className={field} value={form.timeline} onChange={(e) => setForm({ ...form, timeline: e.target.value })} />
      </div>
      <div>
        <label htmlFor="project-description" className="wcg-meta block mb-2">What should the work accomplish?</label>
        <textarea id="project-description" required rows={6} className={field} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      </div>
      {error && <p className="wcg-caption text-ink" role="alert">{error}</p>}
      <button type="submit" className="wcg-btn wcg-focus" disabled={submitting}>
        {submitting ? 'Sending' : 'Send the project note'}
      </button>
    </form>
  )
}

export function GrowthPathPage({ path }: { path: string }) {
  const page = getGrowthPage(path)
  if (!page) return <NotFoundPage />
  return <Article page={page} />
}

export function ServiceDetailPage() {
  const { slug } = useParams()
  const page = servicePages.find((item) => item.slug === slug)
  if (!page) return <NotFoundPage />
  return <Article page={page} />
}

export function LocationDetailPage() {
  const { slug } = useParams()
  const page = placePages.find((item) => item.slug === slug)
  if (!page) return <NotFoundPage />
  return <Article page={page} />
}

export function ServicesIndexPage() {
  return <GrowthPathPage path="/services" />
}

export function PricingPage() {
  return <GrowthPathPage path="/pricing" />
}

export function FaqPage() {
  return <GrowthPathPage path="/faq" />
}

export function WorkIndexPage() {
  return <GrowthPathPage path="/work" />
}

export function StartProjectPage() {
  return <GrowthPathPage path="/start-a-project" />
}
