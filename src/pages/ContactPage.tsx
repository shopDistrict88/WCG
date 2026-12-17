import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import SeoHead from '../components/wcg/SeoHead'
import { PageHeader } from '../components/wcg/ArchiveComponents'
import { getCorePageSeo } from '../seo/pages'
import { contactPageSchema } from '../seo/structured-data'
import { contactInquiryTypes } from '../content/navigation'
import { siteMeta } from '../content/site'

const seo = getCorePageSeo('contact')

const WEB3FORMS_KEY = '16754d4d-bc50-4439-9058-cd2d2708502c'

const inputClass =
  'w-full bg-transparent border-b border-mineral-dark text-charcoal py-3 focus:outline-none focus:border-ink transition-colors placeholder:text-muted-light wcg-focus'

const inquiryValues = contactInquiryTypes.map((item) => {
  const type = new URL(item.href, 'https://wilsoncollectivegroup.com').searchParams.get('type') ?? 'general'
  return { type, label: item.label }
})

export default function ContactPage() {
  const [searchParams] = useSearchParams()
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'general',
    message: '',
  })

  useEffect(() => {
    const type = searchParams.get('type')
    if (type && inquiryValues.some((item) => item.type === type)) {
      setFormData((prev) => ({ ...prev, type }))
    }
  }, [searchParams])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    const selected = inquiryValues.find((item) => item.type === formData.type)?.label ?? 'General'

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Contact Form: ${selected}: ${formData.name}`,
          from_name: formData.name,
          replyto: formData.email,
          Name: formData.name,
          Email: formData.email,
          Inquiry: selected,
          Message: formData.message,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setSubmitted(true)
      } else {
        setError('Something went wrong. Please try again or email us directly.')
      }
    } catch {
      setError('Failed to submit. Please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <SeoHead
        title={seo.seoTitle}
        description={seo.seoDescription}
        path={seo.path}
        titleAsIs
        jsonLd={contactPageSchema(seo.seoTitle, seo.seoDescription)}
      />

      <div className="wcg-container wcg-section">
        <PageHeader
          metadata={['Contact', siteMeta.documentEdition]}
          title={seo.h1}
          subtitle="Write when there is a reason. The form is short on purpose."
          recordId="CT-001"
          lastUpdated={siteMeta.siteRevision}
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
          <div className="md:col-span-5 space-y-8">
            <div>
              <p className="wcg-meta mb-2">Email</p>
              <a href={`mailto:${siteMeta.email}`} className="wcg-link wcg-focus">
                {siteMeta.email}
              </a>
            </div>
            <div>
              <p className="wcg-meta mb-2">Location</p>
              <p className="wcg-body text-muted">{siteMeta.location}</p>
            </div>
            <div>
              <p className="wcg-meta mb-2">Paths</p>
              <ul className="space-y-2">
                {inquiryValues.map((item) => (
                  <li key={item.type}>
                    <Link to={`/contact?type=${item.type}`} className="wcg-link text-small wcg-focus">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-7">
            {submitted ? (
              <div className="border border-mineral bg-paper-warm p-10">
                <h2 className="font-display text-xl text-ink">Message received.</h2>
                <p className="mt-4 wcg-body text-muted">
                  WCG will review it and respond if there is a reason to.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label htmlFor="contact-name" className="wcg-meta block mb-2">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    className={inputClass}
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="wcg-meta block mb-2">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    className={inputClass}
                    autoComplete="email"
                  />
                </div>
                <div>
                  <label htmlFor="contact-type" className="wcg-meta block mb-2">
                    Inquiry
                  </label>
                  <select
                    id="contact-type"
                    value={formData.type}
                    onChange={(e) => setFormData((prev) => ({ ...prev, type: e.target.value }))}
                    className={`${inputClass} appearance-none`}
                  >
                    {inquiryValues.map((item) => (
                      <option key={item.type} value={item.type}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-message" className="wcg-meta block mb-2">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                    className="w-full bg-transparent border border-mineral text-charcoal p-4 focus:outline-none focus:border-ink transition-colors resize-none wcg-focus"
                  />
                </div>
                {error && <p className="wcg-caption text-red-700">{error}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="wcg-btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Sending' : 'Send'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
