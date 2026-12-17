import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import SystemShell from '../components/SystemShell'
import {
  getLivingLeads,
  updateLivingLeadStatus,
  type LivingLeadRecord,
} from '../living/leadsStore'
import type { LivingLeadStatus } from '../../content/living/types'
import { livingDivisions, livingConceptStudies } from '../../content/living'

const STATUS_OPTIONS: LivingLeadStatus[] = [
  'new',
  'contacted',
  'meeting-scheduled',
  'proposal-sent',
  'won',
  'lost',
  'follow-up',
]

export default function LivingHub() {
  const [leads, setLeads] = useState<LivingLeadRecord[]>([])
  const [tab, setTab] = useState<'leads' | 'roadmap' | 'projects'>('leads')

  useEffect(() => {
    setLeads(getLivingLeads())
  }, [])

  const refresh = () => setLeads(getLivingLeads())

  const onStatusChange = (id: string, status: LivingLeadStatus) => {
    updateLivingLeadStatus(id, status)
    refresh()
  }

  return (
    <SystemShell
      icon="⌂"
      title="WCG Living"
      subtitle="Leads, roadmap, and concept studies for the housing division"
      stats={[
        { label: 'Leads', value: leads.length },
        { label: 'New', value: leads.filter((l) => l.status === 'new').length, color: 'text-emerald-400' },
        { label: 'Divisions', value: livingDivisions.length },
        { label: 'Concepts', value: livingConceptStudies.length },
      ]}
      actions={
        <Link
          to="/living"
          target="_blank"
          rel="noreferrer"
          className="px-3 py-2 text-xs rounded-lg border border-white/10 text-white/70 hover:text-white hover:border-white/30"
        >
          Open public /living
        </Link>
      }
    >
      <div className="flex gap-2 mb-6 flex-wrap">
        {(
          [
            ['leads', 'Living Leads'],
            ['roadmap', 'Roadmap'],
            ['projects', 'Projects / Concepts'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-3 py-1.5 text-xs rounded-lg border ${
              tab === id
                ? 'border-blue-400/40 bg-blue-500/10 text-blue-300'
                : 'border-white/10 text-white/50 hover:text-white/80'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'leads' && (
        <div className="space-y-3">
          <p className="text-sm text-white/40">
            Project inquiries submitted on the public site are emailed via Web3Forms and mirrored
            here in local storage for pipeline tracking. Structured for future Willa / CRM sync.
          </p>
          {leads.length === 0 ? (
            <div className="border border-dashed border-white/10 rounded-xl p-8 text-center text-white/40 text-sm">
              No Living leads yet. Submissions from /living/contact will appear here on this browser.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-white/[0.06]">
              <table className="w-full text-left text-sm">
                <thead className="text-[10px] uppercase tracking-wider text-white/30 border-b border-white/[0.06]">
                  <tr>
                    <th className="p-3">Date</th>
                    <th className="p-3">Name</th>
                    <th className="p-3">Company</th>
                    <th className="p-3">Property</th>
                    <th className="p-3">Service</th>
                    <th className="p-3">Budget</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead.id} className="border-b border-white/[0.04] text-white/70">
                      <td className="p-3 whitespace-nowrap text-white/40 text-xs">
                        {new Date(lead.submittedAt).toLocaleDateString()}
                      </td>
                      <td className="p-3">
                        <div>{lead.name}</div>
                        <div className="text-xs text-white/35">{lead.email}</div>
                      </td>
                      <td className="p-3">{lead.company}</td>
                      <td className="p-3">
                        <div>{lead.propertyName || '—'}</div>
                        <div className="text-xs text-white/35">{lead.propertyLocation}</div>
                      </td>
                      <td className="p-3 text-xs">{lead.projectType}</td>
                      <td className="p-3 text-xs">{lead.budget}</td>
                      <td className="p-3">
                        <select
                          value={lead.status}
                          onChange={(e) => onStatusChange(lead.id, e.target.value as LivingLeadStatus)}
                          className="bg-zinc-900 text-white text-xs rounded border border-white/10 px-2 py-1"
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'roadmap' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {livingDivisions.map((d) => (
            <div key={d.id} className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-5">
              <div className="flex items-center justify-between gap-3 mb-2">
                <p className="text-white font-medium">{d.name}</p>
                <span className="text-[10px] uppercase tracking-wider text-white/40 border border-white/10 px-2 py-0.5 rounded">
                  {d.status}
                </span>
              </div>
              <p className="text-sm text-white/45">{d.description}</p>
              {d.note && <p className="mt-3 text-xs text-amber-200/70">{d.note}</p>}
            </div>
          ))}
        </div>
      )}

      {tab === 'projects' && (
        <div className="space-y-3">
          <p className="text-sm text-white/40">
            Public concept studies (content-managed). Client projects will appear here as Studio
            work completes — no fabricated entries.
          </p>
          {livingConceptStudies.map((study) => (
            <div key={study.id} className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-5">
              <div className="flex items-center justify-between gap-3 mb-2">
                <p className="text-[10px] uppercase tracking-wider text-white/35">{study.code}</p>
                <span className="text-[10px] uppercase tracking-wider text-white/40">{study.kind}</span>
              </div>
              <p className="text-white font-medium">{study.title}</p>
              <p className="mt-2 text-sm text-white/45">{study.overview}</p>
              <Link
                to={`/living/work#${study.slug}`}
                className="inline-block mt-3 text-xs text-blue-400 hover:text-blue-300"
                target="_blank"
                rel="noreferrer"
              >
                View on site →
              </Link>
            </div>
          ))}
        </div>
      )}
    </SystemShell>
  )
}
