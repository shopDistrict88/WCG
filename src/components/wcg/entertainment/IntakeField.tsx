import type { IntakeQuestion } from '../../../content/entertainment/types'

const fieldClass =
  'w-full border border-mineral bg-paper px-4 py-3 text-sm text-charcoal placeholder:text-muted-light focus:outline-none focus:border-accent wcg-focus'

interface IntakeFieldProps {
  question: IntakeQuestion
  value: string | string[] | undefined
  error?: string
  onChange: (value: string | string[]) => void
}

export function IntakeField({ question, value, error, onChange }: IntakeFieldProps) {
  const fieldId = `intake-${question.id}`
  const helpId = question.help ? `${fieldId}-help` : undefined
  const errorId = error ? `${fieldId}-error` : undefined
  const describedBy = [helpId, errorId].filter(Boolean).join(' ') || undefined
  const invalid = Boolean(error)

  const stringValue = typeof value === 'string' ? value : ''
  const arrayValue = Array.isArray(value) ? value : []

  /* The chapter's headline question is set in display type. Everything else
     uses standard label sizing so the hierarchy stays readable. */
  const label = question.feature ? (
    <label htmlFor={fieldId} className="block wcg-title text-balance mb-5">
      {question.prompt}
    </label>
  ) : (
    <label htmlFor={fieldId} className="block font-display text-lg text-ink mb-2">
      {question.prompt}
      {!question.required && (
        <span className="ml-2 wcg-meta normal-case tracking-normal">Optional</span>
      )}
    </label>
  )

  return (
    <div className={question.feature ? 'py-4' : ''}>
      {question.kind === 'consent' || question.kind === 'multiselect' ? (
        <fieldset>
          <legend
            className={
              question.feature
                ? 'wcg-title text-balance mb-5'
                : 'font-display text-lg text-ink mb-2'
            }
          >
            {question.prompt}
            {!question.required && (
              <span className="ml-2 wcg-meta normal-case tracking-normal">Optional</span>
            )}
          </legend>

          {question.help && (
            <p id={helpId} className="mb-4 wcg-caption text-muted max-w-xl">
              {question.help}
            </p>
          )}

          {question.kind === 'consent' ? (
            <div className="flex flex-wrap gap-3">
              {[
                { value: 'yes', label: 'Yes' },
                { value: 'no', label: 'No' },
              ].map((option) => {
                const selected = stringValue === option.value
                return (
                  <label
                    key={option.value}
                    className={`inline-flex items-center gap-3 border px-4 py-3 cursor-pointer transition-colors ${
                      selected
                        ? 'border-accent bg-accent-subtle text-ink'
                        : 'border-mineral bg-paper text-charcoal hover:border-mineral-dark'
                    }`}
                  >
                    <input
                      type="radio"
                      name={fieldId}
                      value={option.value}
                      checked={selected}
                      onChange={() => onChange(option.value)}
                      aria-describedby={describedBy}
                      className="accent-accent wcg-focus"
                    />
                    <span className="text-sm">{option.label}</span>
                  </label>
                )
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(question.options ?? []).map((option) => {
                const selected = arrayValue.includes(option.value)
                return (
                  <label
                    key={option.value}
                    className={`flex items-start gap-3 border px-4 py-3 cursor-pointer transition-colors ${
                      selected
                        ? 'border-accent bg-accent-subtle text-ink'
                        : 'border-mineral bg-paper text-charcoal hover:border-mineral-dark'
                    }`}
                  >
                    <input
                      type="checkbox"
                      value={option.value}
                      checked={selected}
                      onChange={() =>
                        onChange(
                          selected
                            ? arrayValue.filter((item) => item !== option.value)
                            : [...arrayValue, option.value]
                        )
                      }
                      aria-describedby={describedBy}
                      className="mt-0.5 accent-accent wcg-focus"
                    />
                    <span className="text-sm leading-snug">{option.label}</span>
                  </label>
                )
              })}
            </div>
          )}
        </fieldset>
      ) : (
        <>
          {label}

          {question.help && (
            <p id={helpId} className="mb-3 wcg-caption text-muted max-w-xl">
              {question.help}
            </p>
          )}

          {question.kind === 'long' && (
            <textarea
              id={fieldId}
              rows={question.feature ? 6 : 4}
              value={stringValue}
              placeholder={question.placeholder}
              aria-describedby={describedBy}
              aria-invalid={invalid}
              onChange={(event) => onChange(event.target.value)}
              className={`${fieldClass} resize-y min-h-[120px] ${
                invalid ? 'border-red-800' : ''
              }`}
            />
          )}

          {question.kind === 'select' && (
            <select
              id={fieldId}
              value={stringValue}
              aria-describedby={describedBy}
              aria-invalid={invalid}
              onChange={(event) => onChange(event.target.value)}
              className={`${fieldClass} ${invalid ? 'border-red-800' : ''}`}
            >
              <option value="">Select…</option>
              {(question.options ?? []).map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          )}

          {(question.kind === 'short' ||
            question.kind === 'email' ||
            question.kind === 'url') && (
            <input
              id={fieldId}
              type={question.kind === 'email' ? 'email' : question.kind === 'url' ? 'url' : 'text'}
              value={stringValue}
              placeholder={question.placeholder}
              autoComplete={question.kind === 'email' ? 'email' : 'off'}
              aria-describedby={describedBy}
              aria-invalid={invalid}
              onChange={(event) => onChange(event.target.value)}
              className={`${fieldClass} ${invalid ? 'border-red-800' : ''}`}
            />
          )}
        </>
      )}

      {error && (
        <p id={errorId} role="alert" className="mt-2 wcg-caption text-red-800">
          {error}
        </p>
      )}
    </div>
  )
}
