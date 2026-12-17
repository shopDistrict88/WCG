import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import SeoHead from '../../components/wcg/SeoHead'
import { RecordLabel } from '../../components/wcg/ArchiveComponents'
import { AccessGate, IntakeFlow } from '../../components/wcg/entertainment'
import { getCorePageSeo } from '../../seo/pages'
import { entertainmentMeta, totalIntakeChapters } from '../../content/entertainment'
import type { IntakeSession } from '../../entertainment/draftStore'
import { clearSession, readSession, writeSession } from '../../entertainment/draftStore'
import type { ApplicationState } from '../../entertainment/intakeClient'
import { loadApplication } from '../../entertainment/intakeClient'

const seo = getCorePageSeo('entertainmentApply')

type Phase = 'restoring' | 'gate' | 'intake'

/**
 * The gate and the intake live on one route. The public sees only the gate.
 * The intake is never rendered, and its data is never fetched, without a
 * server-issued session token.
 */
export default function EntertainmentApplyPage() {
  const [phase, setPhase] = useState<Phase>('restoring')
  const [session, setSession] = useState<IntakeSession | null>(null)
  const [application, setApplication] = useState<ApplicationState | null>(null)

  /* Restore an in-progress session on reload so a refresh does not re-gate. */
  useEffect(() => {
    let cancelled = false

    const restore = async () => {
      const existing = readSession()
      if (!existing) {
        if (!cancelled) setPhase('gate')
        return
      }

      const loaded = await loadApplication(existing)
      if (cancelled) return

      if (loaded) {
        setSession(existing)
        setApplication(loaded)
        setPhase('intake')
        return
      }

      // Token rejected or expired server-side. Start over cleanly.
      clearSession()
      setPhase('gate')
    }

    void restore()
    return () => {
      cancelled = true
    }
  }, [])

  const handleGranted = useCallback(
    (grantedSession: IntakeSession, grantedApplication: ApplicationState) => {
      writeSession(grantedSession)
      setSession(grantedSession)
      setApplication(grantedApplication)
      setPhase('intake')
    },
    []
  )

  const handleExit = useCallback(() => {
    clearSession()
    setSession(null)
    setApplication(null)
    setPhase('gate')
  }, [])

  return (
    <>
      <SeoHead
        title={seo.seoTitle}
        description={seo.seoDescription}
        path={seo.path}
        titleAsIs
        noIndex
        noFollow
      />

      <div className="wcg-container wcg-section">
        {phase === 'restoring' && (
          <div className="min-h-[40vh] flex flex-col justify-center" role="status">
            <p className="wcg-meta">{entertainmentMeta.name}</p>
            <p className="mt-4 wcg-body text-muted">Checking access…</p>
          </div>
        )}

        {phase === 'gate' && <AccessGate onGranted={handleGranted} />}

        {phase === 'intake' && session && application && (
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-mineral pb-6 mb-12">
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                <RecordLabel>{entertainmentMeta.name}</RecordLabel>
                <RecordLabel>Artist Intake</RecordLabel>
                <RecordLabel>{totalIntakeChapters} Chapters</RecordLabel>
              </div>
              <button
                type="button"
                onClick={handleExit}
                className="wcg-caption text-muted hover:text-ink underline underline-offset-4 wcg-focus"
              >
                Leave and lock
              </button>
            </div>

            <IntakeFlow session={session} application={application} onExit={handleExit} />

            <p className="mt-16 wcg-caption text-muted max-w-2xl border-t border-mineral pt-8">
              Everything you submit is private to Wilson Collective Group. Nothing is published
              without a separate written agreement.{' '}
              <Link to="/entertainment/artists" className="wcg-link wcg-focus">
                How the programme works
              </Link>
            </p>
          </div>
        )}
      </div>
    </>
  )
}
