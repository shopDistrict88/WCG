import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../auth'
import { useOperations } from '../../store/OperationsContext'
import OrderAddModal from '../../components/operations/OrderAddModal'
import FeatureShowcase from '../../components/FeatureShowcase'
import { ORDERS_FEATURES } from '../../data/pageFeatures'

const statusColors: Record<string, string> = {
  New: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  Approved: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'In Progress': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  Review: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  Delivered: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  Completed: 'bg-emerald-600/20 text-emerald-300 border-emerald-600/30',
}

const typeColors: Record<string, string> = {
  service: 'bg-blue-500/20 text-blue-400',
  physical: 'bg-purple-500/20 text-purple-400',
  digital: 'bg-emerald-500/20 text-emerald-400',
}

export default function Orders() {
  const { isCEO } = useAuth()
  const { orders, getClientById } = useOperations()
  const location = useLocation()
  const [filter, setFilter] = useState<string>('all')
  const [showAddModal, setShowAddModal] = useState(false)
  useEffect(() => {
    if ((location.state as { openModal?: string })?.openModal === 'new-order') {
      setShowAddModal(true)
      window.history.replaceState({}, '', location.pathname)
    }
  }, [location])

  if (!isCEO()) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <span className="text-4xl text-white/5 block mb-4">▣</span>
          <p className="text-sm text-white/40">Access Restricted</p>
          <p className="text-xs text-white/20 mt-1">Order and payment data is available to leadership only.</p>
        </div>
      </div>
    )
  }

  const filtered = filter === 'all'
    ? orders
    : orders.filter((o) => o.status === filter)

  const activeCount = orders.filter((o) => ['New', 'Approved', 'In Progress', 'Review'].includes(o.status)).length
  const overdueCount = orders.filter((o) => {
    if (!o.deadline || ['Completed', 'Delivered'].includes(o.status)) return false
    return new Date(o.deadline) < new Date()
  }).length

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white font-sans">Order Management</h1>
          <p className="text-sm text-white/40 mt-1">Turn orders into organized execution pipelines.</p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-xl transition-colors font-medium">
          + New Order
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-4 text-center">
          <p className="text-xl font-bold text-white">{orders.length}</p>
          <p className="text-[10px] text-white/40 mt-1">Total Orders</p>
        </div>
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-4 text-center">
          <p className="text-xl font-bold text-blue-400">{activeCount}</p>
          <p className="text-[10px] text-white/40 mt-1">Active</p>
        </div>
        <div className={`rounded-xl p-4 text-center ${overdueCount > 0 ? 'bg-amber-500/10 border border-amber-500/20' : 'bg-white/[0.02] border border-white/[0.06]'}`}>
          <p className="text-xl font-bold" style={{ color: overdueCount > 0 ? 'rgb(251 191 36)' : 'white' }}>{overdueCount}</p>
          <p className="text-[10px] text-white/40 mt-1">Overdue</p>
        </div>
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-4 text-center">
          <p className="text-xl font-bold text-emerald-400">{orders.filter((o) => o.status === 'Completed').length}</p>
          <p className="text-[10px] text-white/40 mt-1">Completed</p>
        </div>
      </div>

      {/* Pipeline */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {['all', 'New', 'Approved', 'In Progress', 'Review', 'Delivered', 'Completed'].map((s) => {
          const count = s === 'all' ? orders.length : orders.filter((o) => o.status === s).length
          return (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`flex-shrink-0 px-4 py-2 rounded-lg text-xs transition-all ${
                filter === s ? 'bg-white/[0.1] text-white border border-white/[0.2]' : 'bg-white/[0.02] text-white/40 border border-white/[0.04] hover:text-white/60'
              }`}
            >
              {s} ({count})
            </button>
          )
        })}
      </div>

      {/* Order list */}
      <div className="space-y-3">
        {filtered.map((o) => {
          const client = getClientById(o.clientId)
          const isOverdue = o.deadline && !['Completed', 'Delivered'].includes(o.status) && new Date(o.deadline) < new Date()
          return (
            <motion.div
              key={o.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-5 hover:border-white/[0.1] transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono text-white/40">{o.orderNumber}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${typeColors[o.type] || 'bg-white/10 text-white/60'}`}>
                      {o.type}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border ${statusColors[o.status] || 'bg-white/10 text-white/60'}`}>
                      {o.status}
                    </span>
                    {isOverdue && <span className="text-[10px] text-amber-400">Overdue</span>}
                  </div>
                  <h3 className="text-sm font-semibold text-white mt-2">{o.title}</h3>
                  <p className="text-xs text-white/40 mt-1">{client?.name || 'Unknown'} · ${o.price.toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-white/40">Due: {o.deadline || '—'}</span>
                  <Link to={`/os/operations/orders/${o.id}`} className="px-3 py-1.5 rounded-lg bg-white/[0.06] text-xs text-white/80 hover:bg-white/[0.1] transition-colors">
                    View
                  </Link>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-12 text-center">
          <p className="text-white/40 text-sm">No orders yet. Create your first order to get started.</p>
          <button onClick={() => setShowAddModal(true)} className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-xl">
            + New Order
          </button>
        </div>
      )}
      <FeatureShowcase title="Order Features" features={ORDERS_FEATURES} category="orders" />
      <OrderAddModal open={showAddModal} onClose={() => setShowAddModal(false)} />
    </div>
  )
}
