import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth'
import {
  clearAdminKey,
  createCode,
  getApplication,
  listApplications,
  listCodes,
  readAdminKey,
  reactivateCode,
  revokeCode,
  setApplicationStatus,
  writeAdminKey,
} from '../entertainment/adminClient'
import type {
  AccessCodeSummary,
  ApplicationDetail,
  ApplicationSummary,
} from '../entertainment/adminClient'
import {
  applicationStatusLabels,
  entertainmentCurrentWork,
  entertainmentVerticals,
  intakeChapters,
} from '../../content/entertainment'
import type { ApplicationStatus } from '../../content/entertainment/types'

type Tab = 'applications' | 'codes' | 'verticals' | 'projects'

const TABS: { id: Tab; label: string }[] = [
  { id: 'applications', label: 'Applications' },
  { id: 'codes', label: 'Access Codes' },
  { id: 'verticals', label: 'Verticals' },
  { id: 'projects', label: 'Projects' },
]

const card = 'bg-white/[0.02] border border-white/[0.06] rounded-xl'
const input =
  'w-full bg-white/[0.03] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-white/[0.16]'
const button =
  'px-4 py-2 rounded-lg text-sm transition-colors bg-white/[0.08] text-white hover:bg-white/[0.12] disabled:opacity-40'

export default function EntertainmentHub() {
  const { isAdmin } = useAuth()
  const [adminKey, setAdminKey] = useState<string | null>(readAdminKey())
  const [keyInput, setKeyInput] = useState('')
  const [keyError, setKeyError] = useState('')
  const [tab, setTab] = useState<Tab>('applications')

  const [applications, setApplications] = useState<ApplicationSummary[]>([])
  const [codes, setCodes] = useState<AccessCodeSummary[]>([])
  const [detail, setDetail] = useState<ApplicationDetail | null>(null)
  const [loading, setLoading] = useState(false)
  const [notice, setNotice] = useState('')
  const [newCode, setNewCode] = useState<string | null>(null)
  const [codeLabel, setCodeLabel] = useState('')
  const [codeArtist, setCodeArtist] = useState('')

  const load = useCallback(
    async (key: string) => {
      setLoading(true)
      setNotice('')
      const [apps, codeList] = await Promise.all([listApplications(key), listCodes(key)])
      setLoading(false)

      if (!apps.ok) {
        if (apps.error === 'unauthorized') {
          clearAdminKey()
          setAdminKey(null)
          setKeyError('That key was rejected.')
          return
        }
        setNotice(apps.message ?? 'Could not load applications.')
        return
      }
      setApplications(apps.data.applications)
      if (codeList.ok) setCodes(codeList.data.codes)
    },
    []
  )

  useEffect(() => {
    if (adminKey) void load(adminKey)
  }, [adminKey, load])

  if (!isAdmin()) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <span className="text-4xl text-white/5 block mb-4">◈</span>
          <p className="text-sm text-white/40">Access Restricted</p>
          <p className="text-xs text-white/20 mt-1">
            Entertainment applications are available to Admins only.
          </p>
        </div>
      </div>
    )
  }

  /* ---------------------------------------------------- Key entry */
  if (!adminKey) {
    return (
      <div className="max-w-md">
        <h1 className="text-2xl font-bold text-white font-sans">WCG Entertainment</h1>
        <p className="text-sm text-white/40 mt-1">
          Artist applications contain private submissions, so this panel is protected by a
          server-side key separate from your OS login.
        </p>

        <form
          onSubmit={(event) => {
            event.preventDefault()
            if (keyInput.trim().length === 0) return
            writeAdminKey(keyInput.trim())
            setAdminKey(keyInput.trim())
            setKeyInput('')
            setKeyError('')
          }}
          className={`${card} p-5 mt-6`}
        >
          <label htmlFor="ent-admin-key" className="block text-xs text-white/40 mb-2">
            Entertainment Admin Key
          </label>
          <input
            id="ent-admin-key"
            type="password"
            autoComplete="off"
            value={keyInput}
            onChange={(event) => setKeyInput(event.target.value)}
            className={input}
            placeholder="Paste key"
          />
          {keyError && (
            <p role="alert" className="mt-2 text-xs text-red-400">
              {keyError}
            </p>
          )}
          <button type="submit" className={`${button} mt-4`}>
            Unlock
          </button>
          <p className="mt-4 text-[11px] text-white/25 leading-relaxed">
            Set <code className="text-white/40">ENTERTAINMENT_ADMIN_KEY</code> in the Vercel project
            environment. The key is held for this browser session only.
          </p>
        </form>
      </div>
    )
  }

  const submitted = applications.filter((a) => a.status === 'SUBMITTED').length
  const inProgress = applications.filter((a) => a.status === 'IN_PROGRESS').length
  const activeCodes = codes.filter((c) => c.status === 'active').length

  const handleStatus = async (id: string, status: string) => {
    const result = await setApplicationStatus(adminKey, id, status)
    if (result.ok) {
      await load(adminKey)
      if (detail?.id === id) {
        const refreshed = await getApplication(adminKey, id)
        if (refreshed.ok) setDetail(refreshed.data.application)
      }
    } else {
      setNotice('Could not update that application.')
    }
  }

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white font-sans">WCG Entertainment</h1>
          <p className="text-sm text-white/40 mt-1">
            Artist applications, invitation codes, and division status.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/entertainment"
            className="px-3 py-2 rounded-lg text-xs text-white/40 hover:text-white/70 hover:bg-white/[0.04] transition-colors"
          >
            View public page ↗
          </Link>
          <button
            type="button"
            onClick={() => {
              clearAdminKey()
              setAdminKey(null)
            }}
            className="px-3 py-2 rounded-lg text-xs text-white/40 hover:text-white/70 hover:bg-white/[0.04] transition-colors"
          >
            Lock panel
          </button>
        </div>
      </div>

      {notice && (
        <div className="border border-amber-500/20 bg-amber-500/5 rounded-xl p-4 text-sm text-amber-300">
          {notice}
        </div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Submitted', value: submitted, color: 'text-emerald-400' },
          { label: 'In Progress', value: inProgress, color: 'text-amber-400' },
          { label: 'Active Codes', value: activeCodes, color: 'text-blue-400' },
          { label: 'Verticals', value: entertainmentVerticals.length, color: 'text-white' },
        ].map((kpi) => (
          <div key={kpi.label} className={`${card} p-4`}>
            <p className={`text-2xl font-semibold ${kpi.color}`}>{kpi.value}</p>
            <p className="text-[11px] text-white/30 uppercase tracking-widest mt-1">{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1 border-b border-white/[0.06]" role="tablist">
        {TABS.map((item) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`px-4 py-2.5 text-sm rounded-t-lg transition-colors ${
              tab === item.id
                ? 'bg-white/[0.06] text-white'
                : 'text-white/40 hover:text-white/70'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {loading && <p className="text-sm text-white/40">Loading…</p>}

      {/* ------------------------------------------------- Applications */}
      {tab === 'applications' && (
        <div className="space-y-4">
          {applications.length === 0 && !loading && (
            <div className={`${card} p-8 text-center`}>
              <p className="text-sm text-white/40">No applications yet.</p>
              <p className="text-xs text-white/20 mt-1">
                Issue an invitation code to begin an intake.
              </p>
            </div>
          )}

          {applications.map((application) => (
            <div key={application.id} className={`${card} p-5`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white">
                    {application.artist_name || 'Unnamed artist'}
                  </p>
                  <p className="text-xs text-white/40 mt-0.5">
                    {application.email || 'No email yet'}
                    {application.location ? ` · ${application.location}` : ''}
                  </p>
                  <p className="text-[11px] text-white/25 mt-1">
                    Chapter {application.current_chapter + 1} of {intakeChapters.length} ·
                    updated {new Date(application.updated_at).toLocaleDateString()}
                    {application.case_study_consent ? ' · case study consent' : ''}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 text-[10px] rounded-full border border-white/10 text-white/60">
                    {applicationStatusLabels[application.status as ApplicationStatus] ??
                      application.status}
                  </span>
                  <select
                    value={application.status}
                    onChange={(event) => void handleStatus(application.id, event.target.value)}
                    aria-label={`Status for ${application.artist_name || application.id}`}
                    className="bg-white/[0.03] border border-white/[0.08] rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none"
                  >
                    {(Object.keys(applicationStatusLabels) as ApplicationStatus[]).map((status) => (
                      <option key={status} value={status}>
                        {applicationStatusLabels[status]}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={async () => {
                      const result = await getApplication(adminKey, application.id)
                      if (result.ok) setDetail(result.data.application)
                      else setNotice('Could not open that application.')
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs bg-white/[0.06] text-white/80 hover:bg-white/[0.1]"
                  >
                    Open
                  </button>
                </div>
              </div>

              {detail?.id === application.id && (
                <div className="mt-5 border-t border-white/[0.06] pt-5 space-y-5">
                  {detail.uploaded_assets.length > 0 && (
                    <div>
                      <p className="text-[11px] text-white/30 uppercase tracking-widest mb-2">
                        Attachments
                      </p>
                      <ul className="space-y-1">
                        {detail.uploaded_assets.map((asset) => (
                          <li key={asset.path} className="text-xs text-white/60">
                            {asset.signedUrl ? (
                              <a
                                href={asset.signedUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-400 hover:underline"
                              >
                                {asset.label}
                              </a>
                            ) : (
                              asset.label
                            )}
                            <span className="text-white/25"> · {asset.sizeLabel}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-[10px] text-white/20 mt-2">
                        Links are signed and expire after ten minutes.
                      </p>
                    </div>
                  )}

                  {intakeChapters.map((chapter) => {
                    const answered = chapter.questions.filter((question) => {
                      const value = detail.answers?.[question.id]
                      return Array.isArray(value) ? value.length > 0 : Boolean(value)
                    })
                    if (answered.length === 0) return null
                    return (
                      <div key={chapter.id}>
                        <p className="text-[11px] text-white/30 uppercase tracking-widest mb-2">
                          {chapter.number} · {chapter.title}
                        </p>
                        <dl className="space-y-3">
                          {answered.map((question) => {
                            const value = detail.answers[question.id]
                            return (
                              <div key={question.id}>
                                <dt className="text-xs text-white/40">{question.prompt}</dt>
                                <dd className="text-sm text-white/80 whitespace-pre-wrap mt-0.5">
                                  {Array.isArray(value) ? value.join(', ') : value}
                                </dd>
                              </div>
                            )
                          })}
                        </dl>
                      </div>
                    )
                  })}

                  <button
                    type="button"
                    onClick={() => setDetail(null)}
                    className="text-xs text-white/40 hover:text-white/70"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* --------------------------------------------------- Access codes */}
      {tab === 'codes' && (
        <div className="space-y-4">
          <form
            onSubmit={async (event) => {
              event.preventDefault()
              setNewCode(null)
              const result = await createCode(adminKey, {
                label: codeLabel || 'Invitation',
                artistName: codeArtist || undefined,
                maxUses: 1,
              })
              if (result.ok) {
                setNewCode(result.data.code)
                setCodeLabel('')
                setCodeArtist('')
                await load(adminKey)
              } else {
                setNotice(result.message ?? 'Could not create a code.')
              }
            }}
            className={`${card} p-5`}
          >
            <p className="text-sm font-medium text-white mb-3">Issue an invitation</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                value={codeLabel}
                onChange={(event) => setCodeLabel(event.target.value)}
                placeholder="Label (internal)"
                aria-label="Code label"
                className={input}
              />
              <input
                value={codeArtist}
                onChange={(event) => setCodeArtist(event.target.value)}
                placeholder="Artist name (optional)"
                aria-label="Artist name"
                className={input}
              />
              <button type="submit" className={button}>
                Generate Code
              </button>
            </div>

            {newCode && (
              <div className="mt-4 border border-emerald-500/20 bg-emerald-500/5 rounded-lg p-4">
                <p className="text-[11px] text-emerald-300/70 uppercase tracking-widest">
                  Copy this now — it is not stored and cannot be shown again
                </p>
                <p className="mt-2 font-mono text-lg text-white tracking-wider">{newCode}</p>
              </div>
            )}
          </form>

          {codes.length === 0 && !loading && (
            <div className={`${card} p-8 text-center`}>
              <p className="text-sm text-white/40">No invitation codes yet.</p>
            </div>
          )}

          {codes.map((code) => (
            <div key={code.id} className={`${card} p-4 flex flex-wrap items-center gap-4`}>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-white">{code.label}</p>
                <p className="text-xs text-white/40 mt-0.5">
                  {code.artist_name ?? 'Unassigned'} · {code.use_count}/{code.max_uses} uses
                  {code.last_used_at
                    ? ` · last used ${new Date(code.last_used_at).toLocaleDateString()}`
                    : ''}
                </p>
              </div>
              <span className="px-2 py-0.5 text-[10px] rounded-full border border-white/10 text-white/60 capitalize">
                {code.status}
              </span>
              <button
                type="button"
                onClick={async () => {
                  const action = code.status === 'active' ? revokeCode : reactivateCode
                  const result = await action(adminKey, code.id)
                  if (result.ok) await load(adminKey)
                  else setNotice('Could not update that code.')
                }}
                className="px-3 py-1.5 rounded-lg text-xs bg-white/[0.06] text-white/80 hover:bg-white/[0.1]"
              >
                {code.status === 'active' ? 'Revoke' : 'Reactivate'}
              </button>
            </div>
          ))}

          <p className="text-[11px] text-white/25 leading-relaxed">
            Codes are stored as salted hashes. Neither this panel nor the database can reveal a code
            after it is issued — revoke and reissue instead.
          </p>
        </div>
      )}

      {/* ------------------------------------------------------ Verticals */}
      {tab === 'verticals' && (
        <div className={`${card} divide-y divide-white/[0.06]`}>
          {entertainmentVerticals.map((vertical) => (
            <div key={vertical.id} className="p-4 flex flex-wrap items-center gap-4">
              <span className="text-xs text-white/25 font-mono w-6">{vertical.number}</span>
              <span className="text-sm text-white flex-1 min-w-0">{vertical.name}</span>
              <span className="px-2 py-0.5 text-[10px] rounded-full border border-white/10 text-white/60 capitalize">
                {vertical.status}
              </span>
            </div>
          ))}
          <p className="p-4 text-[11px] text-white/25">
            Vertical statuses are content, not database rows. Edit
            <code className="text-white/40"> src/content/entertainment/verticals.ts</code> and deploy.
          </p>
        </div>
      )}

      {/* ------------------------------------------------------- Projects */}
      {tab === 'projects' && (
        <div className="space-y-3">
          {entertainmentCurrentWork.map((item) => (
            <div key={item.id} className={`${card} p-5`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-medium text-white">{item.name}</p>
                <span className="px-2 py-0.5 text-[10px] rounded-full border border-white/10 text-white/60 capitalize">
                  {item.status}
                </span>
              </div>
              <p className="text-xs text-white/40 mt-2">{item.description}</p>
            </div>
          ))}
          <p className="text-[11px] text-white/25">
            The <code className="text-white/40">ent_projects</code> and{' '}
            <code className="text-white/40">ent_talent</code> tables exist for the future
            Entertainment CRM and are not wired to this view yet.
          </p>
        </div>
      )}
    </div>
  )
}
