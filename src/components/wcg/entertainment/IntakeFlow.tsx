import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { IntakeQuestion, UploadedAsset } from '../../../content/entertainment/types'
import { intakeChapters, totalIntakeChapters } from '../../../content/entertainment'
import type { IntakeAnswers, IntakeSession } from '../../../entertainment/draftStore'
import { clearDraft, mergeDrafts, readDraft, writeDraft } from '../../../entertainment/draftStore'
import type { ApplicationState, SaveOutcome } from '../../../entertainment/intakeClient'
import { saveDraft, submitApplication } from '../../../entertainment/intakeClient'
import { RecordLabel, Rule } from '../ArchiveComponents'
import { IntakeField } from './IntakeField'
import { IntakeUploads } from './IntakeUploads'

const AUTOSAVE_DELAY_MS = 1400

function isAnswered(value: string | string[] | undefined): boolean {
  if (Array.isArray(value)) return value.length > 0
  return typeof value === 'string' && value.trim().length > 0
}

function validateQuestion(
  question: IntakeQuestion,
  value: string | string[] | undefined
): string | undefined {
  if (question.required && !isAnswered(value)) {
    return 'This one is required.'
  }
  if (question.kind === 'email' && typeof value === 'string' && value.trim().length > 0) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return 'That does not look like an email address.'
  }
  if (question.kind === 'url' && typeof value === 'string' && value.trim().length > 0) {
    try {
      new URL(value.trim())
    } catch {
      return 'Include the full address, starting with https://'
    }
  }
  return undefined
}

interface IntakeFlowProps {
  session: IntakeSession
  application: ApplicationState
  onExit: () => void
}

export function IntakeFlow({ session, application, onExit }: IntakeFlowProps) {
  const initial = useMemo(
    () =>
      mergeDrafts(
        {
          answers: application.answers ?? {},
          currentChapter: application.currentChapter ?? 0,
          updatedAt: application.updatedAt,
        },
        readDraft(application.id)
      ),
    [application]
  )

  const [answers, setAnswers] = useState<IntakeAnswers>(initial.answers)
  const [chapterIndex, setChapterIndex] = useState(
    Math.min(initial.currentChapter, totalIntakeChapters - 1)
  )
  const [assets, setAssets] = useState<UploadedAsset[]>(application.uploadedAssets ?? [])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saveState, setSaveState] = useState<SaveOutcome | 'saving' | 'idle'>('idle')
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [submittedAt, setSubmittedAt] = useState<string | null>(
    application.locked ? application.submittedAt ?? new Date().toISOString() : null
  )

  const headingRef = useRef<HTMLHeadingElement>(null)
  const saveTimer = useRef<number | undefined>(undefined)
  const dirty = useRef(false)

  const chapter = intakeChapters[chapterIndex]

  /* -------------------------------------------------- Autosave */
  const flushSave = useCallback(
    async (nextAnswers: IntakeAnswers, nextChapter: number) => {
      setSaveState('saving')
      const outcome = await saveDraft(session, nextAnswers, nextChapter)
      setSaveState(outcome)
      if (outcome === 'saved') dirty.current = false
    },
    [session]
  )

  useEffect(() => {
    if (!dirty.current || submittedAt) return
    window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      void flushSave(answers, chapterIndex)
    }, AUTOSAVE_DELAY_MS)
    return () => window.clearTimeout(saveTimer.current)
  }, [answers, chapterIndex, flushSave, submittedAt])

  /* Warn before losing unsaved work on a hard navigation. */
  useEffect(() => {
    const handler = (event: BeforeUnloadEvent) => {
      if (dirty.current && !submittedAt) event.preventDefault()
    }
    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  }, [submittedAt])

  const updateAnswer = (questionId: string, value: string | string[]) => {
    setAnswers((previous) => {
      const next = { ...previous, [questionId]: value }
      writeDraft(application.id, { answers: next, currentChapter: chapterIndex })
      return next
    })
    dirty.current = true
    setErrors((previous) => {
      if (!previous[questionId]) return previous
      const next = { ...previous }
      delete next[questionId]
      return next
    })
  }

  /* -------------------------------------------------- Navigation */
  const goToChapter = (index: number) => {
    const clamped = Math.max(0, Math.min(index, totalIntakeChapters - 1))
    setChapterIndex(clamped)
    writeDraft(application.id, { answers, currentChapter: clamped })
    void flushSave(answers, clamped)
    // Move focus to the new chapter heading rather than scrolling silently, so
    // screen reader and keyboard users land in the right place.
    window.requestAnimationFrame(() => {
      headingRef.current?.focus()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })
  }

  const validateChapter = (): boolean => {
    const found: Record<string, string> = {}
    for (const question of chapter.questions) {
      const message = validateQuestion(question, answers[question.id])
      if (message) found[question.id] = message
    }
    setErrors(found)
    if (Object.keys(found).length > 0) {
      const firstId = Object.keys(found)[0]
      window.requestAnimationFrame(() => {
        const element = document.getElementById(`intake-${firstId}`)
        element?.focus()
        element?.scrollIntoView({ block: 'center', behavior: 'smooth' })
      })
      return false
    }
    return true
  }

  const isFinalChapter = chapterIndex === totalIntakeChapters - 1

  const handleAdvance = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!validateChapter()) return

    if (!isFinalChapter) {
      goToChapter(chapterIndex + 1)
      return
    }

    setSubmitting(true)
    setSubmitError('')
    const result = await submitApplication(session, answers)
    setSubmitting(false)

    if (result.ok) {
      clearDraft(application.id)
      dirty.current = false
      setSubmittedAt(result.submittedAt)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    setSubmitError(
      result.message ??
        (result.error === 'already_submitted'
          ? 'This application has already been submitted.'
          : 'Submission failed. Your answers are saved: try again in a moment.')
    )
  }

  /* -------------------------------------------------- Submitted */
  if (submittedAt) {
    return <SubmissionReceipt submittedAt={submittedAt} onExit={onExit} />
  }

  const progress = ((chapterIndex + 1) / totalIntakeChapters) * 100
  const answeredInChapter = chapter.questions.filter((question) =>
    isAnswered(answers[question.id])
  ).length

  return (
    <div>
      {/* Progress */}
      <div className="mb-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-3">
          <p className="wcg-meta">
            {chapter.number} / {String(totalIntakeChapters).padStart(2, '0')}
          </p>
          <p className="wcg-meta" aria-live="polite">
            {saveState === 'saving' && 'Saving…'}
            {saveState === 'saved' && 'Saved'}
            {saveState === 'local' && 'Saved to this device'}
            {saveState === 'failed' && 'Save failed: answers kept locally'}
            {saveState === 'already-submitted' && 'Already submitted'}
          </p>
        </div>
        <div
          className="wcg-progress-rail"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={totalIntakeChapters}
          aria-valuenow={chapterIndex + 1}
          aria-label={`Chapter ${chapterIndex + 1} of ${totalIntakeChapters}`}
        >
          <span className="wcg-progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Chapter */}
      <form onSubmit={handleAdvance} noValidate>
        <header className="mb-10">
          <RecordLabel>Chapter {chapter.number}</RecordLabel>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="wcg-display text-balance mt-2 focus:outline-none"
          >
            {chapter.title}
          </h2>
          <p className="mt-5 wcg-body text-muted max-w-2xl">{chapter.intro}</p>
          <p className="mt-3 wcg-meta">
            {answeredInChapter} of {chapter.questions.length} answered
          </p>
        </header>

        <div className="space-y-12">
          {chapter.questions.map((question) => (
            <IntakeField
              key={question.id}
              question={question}
              value={answers[question.id]}
              error={errors[question.id]}
              onChange={(value) => updateAnswer(question.id, value)}
            />
          ))}
        </div>

        {chapter.allowUploads && (
          <div className="mt-12">
            <IntakeUploads
              session={session}
              assets={assets}
              onChange={setAssets}
              disabled={submitting}
            />
          </div>
        )}

        {submitError && (
          <p role="alert" className="mt-10 wcg-caption text-red-800">
            {submitError}
          </p>
        )}

        <Rule className="mt-16 mb-8" />

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => goToChapter(chapterIndex - 1)}
            disabled={chapterIndex === 0 || submitting}
            className="wcg-btn-secondary wcg-focus disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Back
          </button>

          <button
            type="submit"
            disabled={submitting}
            className="wcg-btn-primary wcg-focus disabled:opacity-60"
          >
            {isFinalChapter ? (submitting ? 'Submitting…' : 'Submit Application') : 'Continue'}
          </button>

          <p className="wcg-caption text-muted ml-auto">
            Progress saves automatically. You can close this and return with your code.
          </p>
        </div>
      </form>

      {/* Chapter index: lets someone jump back to a chapter they have already seen */}
      <nav aria-label="Intake chapters" className="mt-16 border-t border-mineral pt-8">
        <RecordLabel>Chapters</RecordLabel>
        <ol className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
          {intakeChapters.map((item, index) => {
            const current = index === chapterIndex
            const visited = index <= chapterIndex
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => goToChapter(index)}
                  disabled={!visited}
                  aria-current={current ? 'step' : undefined}
                  className={`wcg-caption font-mono transition-colors wcg-focus ${
                    current
                      ? 'text-ink font-medium'
                      : visited
                        ? 'text-muted hover:text-charcoal'
                        : 'text-muted-light cursor-not-allowed'
                  }`}
                >
                  {item.number}
                  <span className="sr-only"> {item.title}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </nav>
    </div>
  )
}

function SubmissionReceipt({
  submittedAt,
  onExit,
}: {
  submittedAt: string
  onExit: () => void
}) {
  const reviewItems = [
    'Your identity',
    'Your music',
    'Your visual world',
    'Your audience',
    'Your goals',
    'Your current infrastructure',
    'Your opportunities',
  ]

  return (
    <div role="status">
      <RecordLabel>Received</RecordLabel>
      <h2 className="wcg-display text-balance mt-2">We have what we need.</h2>
      <p className="mt-8 wcg-body text-muted max-w-2xl">
        Your submission has been received. WCG will review your intake and determine the next step.
      </p>
      <p className="mt-4 wcg-caption font-mono text-muted">
        Submitted {new Date(submittedAt).toLocaleString()}
      </p>

      <Rule className="my-12" />

      <section aria-labelledby="next-heading">
        <RecordLabel>Next</RecordLabel>
        <h3 id="next-heading" className="wcg-title mt-2">
          Artist strategy session
        </h3>
        <p className="mt-4 wcg-body text-muted max-w-2xl">
          In the next stage we go through what you sent and build a proposed development roadmap
          from it.
        </p>
        <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 max-w-2xl">
          {reviewItems.map((item, index) => (
            <li
              key={item}
              className="flex items-baseline gap-3 border-b border-mineral/60 py-2"
            >
              <span className="wcg-meta shrink-0">{String(index + 1).padStart(2, '0')}</span>
              <span className="wcg-caption text-charcoal">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link to="/home" className="wcg-btn-primary wcg-focus" onClick={onExit}>
          Return to WCG
        </Link>
        <Link to="/entertainment" className="wcg-btn-secondary wcg-focus" onClick={onExit}>
          WCG Entertainment
        </Link>
      </div>
    </div>
  )
}
