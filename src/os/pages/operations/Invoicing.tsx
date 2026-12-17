import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../auth'
import { useOperations } from '../../store/OperationsContext'
import InvoiceCreateModal from '../../components/operations/InvoiceCreateModal'
import FeatureShowcase from '../../components/FeatureShowcase'
import { INVOICING_FEATURES } from '../../data/pageFeatures'
import type { Invoice } from '../../types'

function InvoiceViewModal({ invoice, getClientById, statusColors, onClose }: { invoice?: Invoice; getClientById: (id: string) => { name: string } | undefined; statusColors: Record<string, string>; onClose: () => void }) {
  if (!invoice) return null
  const client = getClientById(invoice.clientId)
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-zinc-900 border border-white/10 rounded-2xl max-w-md w-full p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-bold text-white">Invoice {invoice.invoiceNumber}</h3>
          <button onClick={onClose} className="text-white/40 hover:text-white/60 text-xl">×</button>
        </div>
        <div className="space-y-2 text-sm">
          <p><span className="text-white/40">Client:</span> <span className="text-white">{client?.name || '—'}</span></p>
          <p><span className="text-white/40">Amount:</span> <span className="text-white font-medium">${invoice.amount.toLocaleString()}</span></p>
          <p><span className="text-white/40">Status:</span> <span className={`px-2 py-0.5 rounded text-xs border ${statusColors[invoice.status] || ''}`}>{invoice.status}</span></p>
          <p><span className="text-white/40">Due:</span> <span className="text-white/60">{invoice.dueDate}</span></p>
        </div>
        <button onClick={onClose} className="mt-6 w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:bg-white/10">Close</button>
      </div>
    </div>
  )
}

const statusColors: Record<string, string> = {
  Draft: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  Sent: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Partial: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  Paid: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  Overdue: 'bg-red-500/20 text-red-400 border-red-500/30',
}

export default function Invoicing() {
  const { isCEO } = useAuth()
  const { invoices, getClientById } = useOperations()
  const location = useLocation()
  const [filter, setFilter] = useState<string>('all')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [viewInvoiceId, setViewInvoiceId] = useState<string | null>(null)
  useEffect(() => {
    if ((location.state as { openModal?: string })?.openModal === 'create-invoice') {
      setShowCreateModal(true)
      window.history.replaceState({}, '', location.pathname)
    }
  }, [location])

  if (!isCEO()) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <span className="text-4xl text-white/5 block mb-4">◉</span>
          <p className="text-sm text-white/40">Access Restricted</p>
          <p className="text-xs text-white/20 mt-1">Invoicing and payment data is available to leadership only.</p>
        </div>
      </div>
    )
  }

  const filtered = filter === 'all'
    ? invoices
    : invoices.filter((i) => i.status === filter)

  const paidTotal = invoices.filter((i) => i.status === 'Paid').reduce((s, i) => s + i.amount, 0)
  const unpaidTotal = invoices.filter((i) => ['Sent', 'Overdue'].includes(i.status)).reduce((s, i) => s + i.amount, 0)
  const overdueCount = invoices.filter((i) => i.status === 'Overdue').length

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white font-sans">Invoicing & Payments</h1>
          <p className="text-sm text-white/40 mt-1">Get paid, track money, look legit. Stripe-ready.</p>
        </div>
        <button onClick={() => setShowCreateModal(true)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-xl transition-colors font-medium">
          + Create Invoice
        </button>
      </div>

      {/* Revenue widgets */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 border border-emerald-500/20 rounded-xl p-5">
          <p className="text-[10px] font-medium text-emerald-400/80 uppercase tracking-wider">Paid</p>
          <p className="text-2xl font-bold text-white mt-1">${paidTotal.toLocaleString()}</p>
        </div>
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-5">
          <p className="text-[10px] font-medium text-white/40 uppercase tracking-wider">Outstanding</p>
          <p className="text-2xl font-bold text-white mt-1">${unpaidTotal.toLocaleString()}</p>
        </div>
        <div className={`rounded-xl p-5 ${overdueCount > 0 ? 'bg-amber-500/10 border border-amber-500/20' : 'bg-white/[0.02] border border-white/[0.06]'}`}>
          <p className="text-[10px] font-medium uppercase tracking-wider" style={{ color: overdueCount > 0 ? 'rgb(251 191 36)' : 'rgba(255,255,255,0.4)' }}>Overdue</p>
          <p className="text-2xl font-bold text-white mt-1">{overdueCount}</p>
        </div>
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-5">
          <p className="text-[10px] font-medium text-white/40 uppercase tracking-wider">Total Invoices</p>
          <p className="text-2xl font-bold text-white mt-1">{invoices.length}</p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {['all', 'Draft', 'Sent', 'Partial', 'Paid', 'Overdue'].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs transition-all ${
              filter === s ? 'bg-white/[0.1] text-white border border-white/[0.2]' : 'bg-white/[0.02] text-white/40 border border-white/[0.04] hover:text-white/60'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Invoice list */}
      <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="text-left text-[10px] font-medium text-white/40 uppercase tracking-wider px-5 py-4">Invoice</th>
                <th className="text-left text-[10px] font-medium text-white/40 uppercase tracking-wider px-5 py-4">Client</th>
                <th className="text-left text-[10px] font-medium text-white/40 uppercase tracking-wider px-5 py-4">Amount</th>
                <th className="text-left text-[10px] font-medium text-white/40 uppercase tracking-wider px-5 py-4">Due</th>
                <th className="text-left text-[10px] font-medium text-white/40 uppercase tracking-wider px-5 py-4">Status</th>
                <th className="text-left text-[10px] font-medium text-white/40 uppercase tracking-wider px-5 py-4"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((i) => {
                const client = getClientById(i.clientId)
                return (
                  <motion.tr
                    key={i.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-5 py-4 text-sm font-mono text-white/80">{i.invoiceNumber}</td>
                    <td className="px-5 py-4 text-sm text-white/60">{client?.name || '—'}</td>
                    <td className="px-5 py-4 text-sm font-medium text-white">${i.amount.toLocaleString()}</td>
                    <td className="px-5 py-4 text-sm text-white/60">{i.dueDate}</td>
                    <td className="px-5 py-4">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full border ${statusColors[i.status] || 'bg-white/10 text-white/60'}`}>
                        {i.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button onClick={() => setViewInvoiceId(i.id)} className="text-xs text-blue-400 hover:underline">View</button>
                    </td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="px-5 py-12 text-center text-white/40 text-sm">
            No invoices yet. Create your first invoice.
          </div>
        )}
      </div>

      {/* Features reminder */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-2">Payment Methods</h3>
          <p className="text-xs text-white/40">Card, ACH, Stripe integration. Deposit system (50% upfront). Recurring billing.</p>
        </div>
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-2">Automation</h3>
          <p className="text-xs text-white/40">Auto reminders for unpaid. Downloadable receipts. Revenue dashboard.</p>
        </div>
      </div>
      <FeatureShowcase title="Invoicing Features" features={INVOICING_FEATURES} category="invoicing" />
      {viewInvoiceId && (
        <InvoiceViewModal
          invoice={invoices.find((x) => x.id === viewInvoiceId)}
          getClientById={getClientById}
          statusColors={statusColors}
          onClose={() => setViewInvoiceId(null)}
        />
      )}
      <InvoiceCreateModal open={showCreateModal} onClose={() => setShowCreateModal(false)} />
    </div>
  )
}
