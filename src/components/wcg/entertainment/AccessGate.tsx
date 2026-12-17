import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { entertainmentMeta } from '../../../content/entertainment'
import { requestAccess } from '../../../entertainment/intakeClient'
import type { ApplicationState } from '../../../entertainment/intakeClient'
import type { IntakeSession } from '../../../entertainment/draftStore'
import { RecordLabel } from '../ArchiveComponents'

type GateState = 'idle' | 'checking' | 'granted' | 'denied' | 'throttled' | 'unavailable'

interface AccessGateProps {
  onGranted: (session: IntakeSession, application: ApplicationState) => void
}

export function AccessGate({ onGranted }: AccessGateProps) {
  const [code, setCode] = useState('')
  const [state, setState] = useState<GateState>('idle')
  const [retryMinutes, setRetryMinutes] = useState(15)
  const [revealed, setRevealed] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const granted = useRef<{ session: IntakeSession; application: ApplicationState } | null>(null)

  // Stagger the two granted lines rather than animating them, so reduced-motion
  // users get the same sequence without movement.
  useEffect(() => {
    if (state !== 'granted') return
    const timer = window.setTimeout(() => setRevealed(true), 900)
    return () => window.clearTimeout(timer)
  }, [state])

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (state === 'checking' || code.trim().length === 0) return

    setState('checking')
    const result = await requestAccess(code)

    if (result.ok) {
      granted.current = { session: result.session, application: result.application }
      setState('granted')
      return
    }

    if (result.reason === 'throttled') {
      setRetryMinutes(Math.max(1, Math.round((result.retryAfter ?? 900) / 60)))
      setState('throttled')
      return
    }

    setState(result.reason === 'unavailable' ? 'unavailable' : 'denied')
    // Keep the value so a typo can be corrected rather than retyped.
    inputRef.current?.select()
  }

  if (state === 'granted') {
    return (
      <div className="min-h-[50vh] flex flex-col justify-center" role="status" aria-live="polite">
        <p className="wcg-meta mb-4">{entertainmentMeta.recordId}</p>
        <p className="wcg-display text-balance">Access granted.</p>
        <div className={`transition-opacity duration-700 ${revealed ? 'opacity-100' : 'opacity-0'}`}>
          <p className="mt-6 wcg-display text-balance text-muted">
            Welcome to WCG Entertainment.
          </p>
          <button
            type="button"
            onClick={() => {
              if (granted.current) {
                onGranted(granted.current.session, granted.current.application)
              }
            }}
            className="mt-12 wcg-btn-primary wcg-focus"
          >
            Continue
          </button>
        </div>
      </div>
    )
  }

  const denied = state === 'denied'

  return (
    <div className="max-w-xl">
      <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
        <RecordLabel>{entertainmentMeta.name}</RecordLabel>
        <RecordLabel>Private Access</RecordLabel>
      </div>

      <h1 className="wcg-display text-balance">Private access.</h1>

      <p className="mt-8 wcg-body text-muted">
        The WCG Artist Development programme is invitation only. Enter the access code you were
        given to continue.
      </p>

      <form onSubmit={handleSubmit} className="mt-10">
        <label htmlFor="access-code" className="block wcg-meta mb-2">
          Access Code
        </label>
        <input
          ref={inputRef}
          id="access-code"
          name="access-code"
          type="text"
          inputMode="text"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          required
          aria-invalid={denied}
          aria-describedby="access-code-help access-code-status"
          value={code}
          onChange={(event) => {
            setCode(event.target.value)
            if (state !== 'idle' && state !== 'checking') setState('idle')
          }}
          className={`w-full border bg-paper px-4 py-3 font-mono text-base tracking-[0.18em] uppercase text-charcoal placeholder:text-muted-light placeholder:tracking-normal placeholder:normal-case focus:outline-none wcg-focus ${
            denied ? 'border-red-800 wcg-deny-shake' : 'border-mineral focus:border-accent'
          }`}
          placeholder="Enter your code"
        />

        <p id="access-code-help" className="mt-3 wcg-caption text-muted">
          If you received an invitation from WCG, enter the code provided to you.
        </p>

        <div id="access-code-status" aria-live="assertive" className="min-h-[1.5rem] mt-6">
          {denied && (
            <p className="wcg-meta text-red-800" role="alert">
              Access denied.
            </p>
          )}
          {state === 'throttled' && (
            <p className="wcg-caption text-red-800" role="alert">
              Too many attempts. Try again in about {retryMinutes} minutes.
            </p>
          )}
          {state === 'unavailable' && (
            <p className="wcg-caption text-red-800" role="alert">
              Access cannot be verified right now. Try again shortly.
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={state === 'checking'}
          className="mt-2 wcg-btn-primary wcg-focus disabled:opacity-60"
        >
          {state === 'checking' ? 'Verifying…' : 'Continue'}
        </button>
      </form>

      <div className="mt-16 border-t border-mineral pt-8">
        <p className="wcg-caption text-muted">
          Not invited?{' '}
          <Link to="/entertainment" className="wcg-link wcg-focus">
            Read about WCG Entertainment
          </Link>{' '}
          or{' '}
          <Link to="/contact" className="wcg-link wcg-focus">
            contact the company
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
