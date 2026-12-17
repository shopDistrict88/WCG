import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  livingBudgetOptions,
  livingProjectTypes,
  livingPropertyTypes,
  livingTimingOptions,
} from '../../../content/living'
import { saveLivingLead } from '../../../os/living/leadsStore'

const WEB3FORMS_KEY = '16754d4d-bc50-4439-9058-cd2d2708502c'

const initialForm = {
  name: '',
  company: '',
  email: '',
  phone: '',
  website: '',
  propertyName: '',
  propertyLocation: '',
  propertyType: '',
  projectType: '',
  budget: '',
  timing: '',
  details: '',
}

export function LivingInquiryForm() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (field: keyof typeof initialForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `WCG Living Project: ${form.propertyName || form.company || form.name}`,
          from_name: form.name,
          replyto: form.email,
          'Name': form.name,
          'Company': form.company,
          'Email': form.email,
          'Phone': form.phone || ':',
          'Company Website': form.website || ':',
          'Property Name': form.propertyName || ':',
          'Property Location': form.propertyLocation || ':',
          'Property Type': form.propertyType,
          'Project Type': form.projectType,
          'Budget': form.budget,
          'Timing': form.timing,
          'Details': form.details,
        }),
      })
      const data = await res.json()
      if (data.success) {
        saveLivingLead({
          ...form,
          status: 'new',
          submittedAt: new Date().toISOString(),
        })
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

  if (submitted) {
    return (
      <div className="border border-mineral bg-paper-warm p-8 md:p-10" role="status">
        <p className="wcg-meta mb-3">Received</p>
        <h2 className="wcg-heading">Thanks.</h2>
        <p className="mt-4 wcg-body text-muted max-w-xl">
          WCG Living will review the project and determine where we may be able to help.
        </p>
      </div>
    )
  }

  const fieldClass =
    'w-full border border-mineral bg-paper px-4 py-3 text-sm text-charcoal placeholder:text-muted-light focus:outline-none focus:border-accent wcg-focus'
  const labelClass = 'block wcg-meta mb-2'

  return (
    <form onSubmit={handleSubmit} className="space-y-8" noValidate={false}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="living-name" className={labelClass}>
            Your Name
          </label>
          <input
            id="living-name"
            required
            className={fieldClass}
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="living-company" className={labelClass}>
            Company
          </label>
          <input
            id="living-company"
            required
            className={fieldClass}
            value={form.company}
            onChange={(e) => handleChange('company', e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="living-email" className={labelClass}>
            Email
          </label>
          <input
            id="living-email"
            type="email"
            required
            className={fieldClass}
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="living-phone" className={labelClass}>
            Phone <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="living-phone"
            type="tel"
            className={fieldClass}
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
          />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="living-website" className={labelClass}>
            Company Website
          </label>
          <input
            id="living-website"
            type="url"
            placeholder="https://"
            className={fieldClass}
            value={form.website}
            onChange={(e) => handleChange('website', e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="living-property" className={labelClass}>
            Property Name
          </label>
          <input
            id="living-property"
            className={fieldClass}
            value={form.propertyName}
            onChange={(e) => handleChange('propertyName', e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="living-location" className={labelClass}>
            Property Location
          </label>
          <input
            id="living-location"
            className={fieldClass}
            value={form.propertyLocation}
            onChange={(e) => handleChange('propertyLocation', e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="living-ptype" className={labelClass}>
            Property Type
          </label>
          <select
            id="living-ptype"
            required
            className={fieldClass}
            value={form.propertyType}
            onChange={(e) => handleChange('propertyType', e.target.value)}
          >
            <option value="">Select…</option>
            {livingPropertyTypes.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="living-project" className={labelClass}>
            Project Type
          </label>
          <select
            id="living-project"
            required
            className={fieldClass}
            value={form.projectType}
            onChange={(e) => handleChange('projectType', e.target.value)}
          >
            <option value="">Select…</option>
            {livingProjectTypes.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="living-budget" className={labelClass}>
            Approximate Budget
          </label>
          <select
            id="living-budget"
            required
            className={fieldClass}
            value={form.budget}
            onChange={(e) => handleChange('budget', e.target.value)}
          >
            <option value="">Select…</option>
            {livingBudgetOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="living-timing" className={labelClass}>
            Project Timing
          </label>
          <select
            id="living-timing"
            required
            className={fieldClass}
            value={form.timing}
            onChange={(e) => handleChange('timing', e.target.value)}
          >
            <option value="">Select…</option>
            {livingTimingOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="living-details" className={labelClass}>
          Tell us what you&apos;re building, launching, or trying to improve
        </label>
        <textarea
          id="living-details"
          required
          rows={6}
          className={`${fieldClass} resize-y min-h-[140px]`}
          value={form.details}
          onChange={(e) => handleChange('details', e.target.value)}
        />
      </div>

      {error && (
        <p className="wcg-caption text-red-800" role="alert">
          {error}
        </p>
      )}

      <button type="submit" disabled={submitting} className="wcg-btn-primary wcg-focus disabled:opacity-60">
        {submitting ? 'Submitting…' : 'Submit Project'}
      </button>
    </form>
  )
}
