import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../auth'
import { useOperations } from '../../store/OperationsContext'
import ClientAddModal from '../../components/operations/ClientAddModal'
import FeatureShowcase from '../../components/FeatureShowcase'
import { CLIENTS_CRM_FEATURES } from '../../data/pageFeatures'

const statusColors: Record<string, string> = {
  Lead: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  Prospect: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Active: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  VIP: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  Inactive: 'bg-white/10 text-white/40 border-white/20',
}

export default function Clients() {
  const { isCEO } = useAuth()
  const { clients, getOrdersByClient } = useOperations()
  const location = useLocation()
  const [filter, setFilter] = useState<string>('all')
  const [showAddModal, setShowAddModal] = useState(false)
  useEffect(() => {
    if ((location.state as { openModal?: string })?.openModal === 'add-client') {
      setShowAddModal(true)
      window.history.replaceState({}, '', location.pathname)
    }
  }, [location])

  if (!isCEO()) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <span className="text-4xl text-white/5 block mb-4">◎</span>
          <p className="text-sm text-white/40">Access Restricted</p>
          <p className="text-xs text-white/20 mt-1">Client CRM and financial data is available to leadership only.</p>
        </div>
      </div>
    )
  }

  const filtered = filter === 'all'
    ? clients
    : clients.filter((c) => c.status === filter)

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white font-sans">Client CRM</h1>
          <p className="text-sm text-white/40 mt-1">Every client, every interaction, every dollar — tracked.</p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-xl transition-colors font-medium">
          + Add Client
        </button>
      </div>

      {/* Status filter */}
      <div className="flex gap-2 flex-wrap">
        {['all', 'Lead', 'Prospect', 'Active', 'VIP', 'Inactive'].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs transition-all ${
              filter === s ? 'bg-white/[0.1] text-white border border-white/[0.2]' : 'bg-white/[0.02] text-white/40 border border-white/[0.04] hover:text-white/60'
            }`}
          >
            {s === 'all' ? 'All' : s}
          </button>
        ))}
      </div>

      {/* Client list */}
      <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="text-left text-[10px] font-medium text-white/40 uppercase tracking-wider px-5 py-4">Client</th>
                <th className="text-left text-[10px] font-medium text-white/40 uppercase tracking-wider px-5 py-4">Company</th>
                <th className="text-left text-[10px] font-medium text-white/40 uppercase tracking-wider px-5 py-4">Status</th>
                <th className="text-left text-[10px] font-medium text-white/40 uppercase tracking-wider px-5 py-4">LTV</th>
                <th className="text-left text-[10px] font-medium text-white/40 uppercase tracking-wider px-5 py-4">Orders</th>
                <th className="text-left text-[10px] font-medium text-white/40 uppercase tracking-wider px-5 py-4"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => {
                const orderCount = getOrdersByClient(c.id).length
                return (
                  <motion.tr
                    key={c.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-5 py-4">
                      <div>
                        <p className="text-sm font-medium text-white">{c.name}</p>
                        <p className="text-xs text-white/40">{c.email}</p>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-white/60">{c.company || '—'}</td>
                    <td className="px-5 py-4">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full border ${statusColors[c.status] || statusColors.Inactive}`}>
                        {c.status}
                      </span>
                      {c.atRisk && <span className="ml-1 text-[10px] text-amber-400">⚠ At risk</span>}
                    </td>
                    <td className="px-5 py-4 text-sm text-white/80">${c.ltv?.toLocaleString() || '0'}</td>
                    <td className="px-5 py-4 text-sm text-white/60">{orderCount}</td>
                    <td className="px-5 py-4">
                      <Link to={`/os/operations/clients/${c.id}`} className="text-xs text-blue-400 hover:underline">
                        View →
                      </Link>
                    </td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="px-5 py-12 text-center text-white/40 text-sm">
            No clients yet. Add your first client to get started.
          </div>
        )}
      </div>
      <FeatureShowcase title="CRM Features" features={CLIENTS_CRM_FEATURES} category="crm" />
      <ClientAddModal open={showAddModal} onClose={() => setShowAddModal(false)} />
    </div>
  )
}
