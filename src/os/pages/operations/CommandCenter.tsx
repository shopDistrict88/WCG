import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useOperations } from '../../store/OperationsContext'
import { useData } from '../../store/DataContext'
import FeatureShowcase from '../../components/FeatureShowcase'
import { COMMAND_CENTER_FEATURES } from '../../data/pageFeatures'

export default function CommandCenter() {
  const { clients, orders, invoices, getOrdersByStatus } = useOperations()
  const { tasks, users } = useData()

  const revenueToday = invoices
    .filter((i) => i.status === 'Paid')
    .reduce((sum, i) => sum + i.amount, 0)

  const activeOrders = orders.filter((o) =>
    ['New', 'Approved', 'In Progress', 'Review'].includes(o.status)
  ).length

  const overdueOrders = orders.filter((o) => {
    if (!o.deadline || ['Completed', 'Delivered'].includes(o.status)) return false
    return new Date(o.deadline) < new Date()
  })

  const unpaidInvoices = invoices.filter((i) => ['Sent', 'Overdue'].includes(i.status))
  const overdueTasks = tasks.filter((t) => new Date(t.dueDate) < new Date() && t.status !== 'Completed')

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white font-sans">Operations Command Center</h1>
          <p className="text-sm text-white/40 mt-1">Real-time control. Client → Order → Project → Payment → Delivery.</p>
        </div>
      </div>

      {/* Primary Widgets */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 border border-emerald-500/20 rounded-xl p-5"
        >
          <p className="text-[10px] font-medium text-emerald-400/80 uppercase tracking-wider">Revenue (Paid)</p>
          <p className="text-2xl font-bold text-white mt-1">${revenueToday.toLocaleString()}</p>
          <p className="text-xs text-white/40 mt-1">From paid invoices</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-5"
        >
          <p className="text-[10px] font-medium text-white/40 uppercase tracking-wider">Active Orders</p>
          <p className="text-2xl font-bold text-white mt-1">{activeOrders}</p>
          <Link to="/os/operations/orders" className="text-xs text-blue-400 hover:underline mt-1 inline-block">View all →</Link>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`rounded-xl p-5 border ${overdueOrders.length > 0 ? 'bg-amber-500/10 border-amber-500/20' : 'bg-white/[0.02] border-white/[0.06]'}`}
        >
          <p className="text-[10px] font-medium uppercase tracking-wider" style={{ color: overdueOrders.length > 0 ? 'rgb(251 191 36)' : 'rgba(255,255,255,0.4)' }}>Overdue Orders</p>
          <p className="text-2xl font-bold text-white mt-1">{overdueOrders.length}</p>
          {overdueOrders.length > 0 && <p className="text-xs text-amber-400/80 mt-1">Needs attention</p>}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-5"
        >
          <p className="text-[10px] font-medium text-white/40 uppercase tracking-wider">Clients</p>
          <p className="text-2xl font-bold text-white mt-1">{clients.length}</p>
          <Link to="/os/operations/clients" className="text-xs text-blue-400 hover:underline mt-1 inline-block">CRM →</Link>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/[0.02] border border-white/[0.06] rounded-xl overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-white/[0.06]">
            <h3 className="text-sm font-semibold text-white">Alerts</h3>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {overdueOrders.length > 0 && (
              <Link to="/os/operations/orders" className="flex items-center gap-3 px-5 py-4 hover:bg-white/[0.02] transition-colors">
                <span className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 text-sm">!</span>
                <div>
                  <p className="text-sm font-medium text-white">{overdueOrders.length} overdue order(s)</p>
                  <p className="text-xs text-white/40">Review and update status</p>
                </div>
              </Link>
            )}
            {unpaidInvoices.length > 0 && (
              <Link to="/os/operations/invoicing" className="flex items-center gap-3 px-5 py-4 hover:bg-white/[0.02] transition-colors">
                <span className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 text-sm">$</span>
                <div>
                  <p className="text-sm font-medium text-white">{unpaidInvoices.length} unpaid invoice(s)</p>
                  <p className="text-xs text-white/40">Send reminders or follow up</p>
                </div>
              </Link>
            )}
            {overdueTasks.length > 0 && (
              <Link to="/os/tasks" className="flex items-center gap-3 px-5 py-4 hover:bg-white/[0.02] transition-colors">
                <span className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 text-sm">☐</span>
                <div>
                  <p className="text-sm font-medium text-white">{overdueTasks.length} overdue task(s)</p>
                  <p className="text-xs text-white/40">Check task list</p>
                </div>
              </Link>
            )}
            {overdueOrders.length === 0 && unpaidInvoices.length === 0 && overdueTasks.length === 0 && (
              <div className="px-5 py-8 text-center text-white/40 text-sm">No alerts. You&apos;re all clear.</div>
            )}
          </div>
        </motion.div>

        {/* Order Pipeline */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-white/[0.02] border border-white/[0.06] rounded-xl overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">Order Pipeline</h3>
            <Link to="/os/operations/orders" className="text-xs text-blue-400 hover:underline">View all</Link>
          </div>
          <div className="p-5">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {['New', 'Approved', 'In Progress', 'Review', 'Delivered', 'Completed'].map((status) => {
                const count = getOrdersByStatus(status).length
                return (
                  <div key={status} className="flex-shrink-0 w-24 text-center py-3 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                    <p className="text-lg font-bold text-white">{count}</p>
                    <p className="text-[10px] text-white/40 mt-1">{status}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Quick Actions + Team Workload */}
      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-5"
        >
          <h3 className="text-sm font-semibold text-white mb-4">One-Click Control</h3>
          <p className="text-xs text-white/40 mb-4">From any order: message client, assign team, update status, send invoice, upload files.</p>
          <div className="grid grid-cols-2 gap-2">
            <Link to="/os/operations/orders?action=new" className="px-4 py-3 rounded-lg bg-blue-600/20 border border-blue-500/30 text-blue-400 text-sm font-medium hover:bg-blue-600/30 transition-colors text-center">
              + New Order
            </Link>
            <Link to="/os/operations/clients?action=new" className="px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white/80 text-sm font-medium hover:bg-white/[0.06] transition-colors text-center">
              + New Client
            </Link>
            <Link to="/os/operations/invoicing" className="px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white/80 text-sm font-medium hover:bg-white/[0.06] transition-colors text-center">
              Create Invoice
            </Link>
            <Link to="/os/operations/fulfillment" className="px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white/80 text-sm font-medium hover:bg-white/[0.06] transition-colors text-center">
              Fulfillment
            </Link>
          </div>
          <p className="text-[10px] text-white/30 mt-4">
            <a href="/portal" className="text-blue-400/80 hover:underline">Client Portal</a> — clients log in to view orders & progress
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-5"
        >
          <h3 className="text-sm font-semibold text-white mb-4">Team Workload</h3>
          <div className="space-y-2">
            {users.slice(0, 5).map((u) => {
              const userTasks = tasks.filter((t) => t.assigneeId === u.id)
              const completed = userTasks.filter((t) => t.status === 'Completed').length
              const total = userTasks.length
              const pct = total > 0 ? Math.round((completed / total) * 100) : 0
              return (
                <div key={u.id} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-white/[0.06] flex items-center justify-center text-[10px] font-bold text-white/60">{u.avatar}</div>
                  <div className="flex-1">
                    <p className="text-sm text-white/80">{u.name}</p>
                    <div className="h-1.5 mt-1 bg-white/[0.04] rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                  <span className="text-xs text-white/40">{completed}/{total}</span>
                </div>
              )
            })}
            {users.length === 0 && <p className="text-sm text-white/40">No team members</p>}
          </div>
        </motion.div>
      </div>
      <FeatureShowcase title="Command Center Features" features={COMMAND_CENTER_FEATURES} category="command-center" />
    </div>
  )
}
