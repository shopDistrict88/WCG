import { motion } from 'framer-motion'
import { useOperations } from '../../store/OperationsContext'
import FeatureShowcase from '../../components/FeatureShowcase'
import { FULFILLMENT_FEATURES } from '../../data/pageFeatures'

export default function Fulfillment() {
  const { orders } = useOperations()

  const inProgress = orders.filter((o) => ['In Progress', 'Review'].includes(o.status))

  return (
    <div className="space-y-6 max-w-7xl">
      <div>
        <h1 className="text-2xl font-bold text-white font-sans">Fulfillment</h1>
        <p className="text-sm text-white/40 mt-1">Where work actually happens. Services: tasks, files, approvals. Products: inventory, shipping.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Services fulfillment */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/[0.02] border border-white/[0.06] rounded-xl overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-white/[0.06]">
            <h3 className="text-sm font-semibold text-white">Service Delivery</h3>
            <p className="text-xs text-white/40 mt-0.5">Task pipelines, file delivery, revision tracking, client approval</p>
          </div>
          <div className="p-5 space-y-3">
            {inProgress.filter((o) => o.type === 'service').slice(0, 5).map((o) => (
              <div key={o.id} className="flex items-center justify-between py-3 border-b border-white/[0.04] last:border-0">
                <div>
                  <p className="text-sm font-medium text-white">{o.title}</p>
                  <p className="text-[10px] text-white/40">{o.orderNumber} · {o.status}</p>
                </div>
                <div className="flex gap-2">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-white/[0.06] text-white/50">Tasks</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-white/[0.06] text-white/50">Deliver</span>
                </div>
              </div>
            ))}
            {inProgress.filter((o) => o.type === 'service').length === 0 && (
              <p className="text-sm text-white/40 py-4 text-center">No service orders in progress</p>
            )}
          </div>
        </motion.div>

        {/* Products fulfillment */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white/[0.02] border border-white/[0.06] rounded-xl overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-white/[0.06]">
            <h3 className="text-sm font-semibold text-white">Product Fulfillment</h3>
            <p className="text-xs text-white/40 mt-0.5">Inventory, packing, shipping, tracking, returns</p>
          </div>
          <div className="p-5 space-y-4">
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-white/60">Inventory tracking</span>
              <span className="text-xs text-white/40">—</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-white/60">Orders ready to pack</span>
              <span className="text-xs text-white/40">0</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-white/60">Shipping integration</span>
              <span className="text-xs text-amber-400">Connect</span>
            </div>
            {inProgress.filter((o) => o.type === 'physical').length === 0 && (
              <p className="text-sm text-white/40 py-2">No physical product orders</p>
            )}
          </div>
        </motion.div>
      </div>

      {/* Final delivery vault */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6"
      >
        <h3 className="text-sm font-semibold text-white mb-4">Final Delivery Vault</h3>
        <p className="text-sm text-white/40 mb-4">Approved deliverables. Client approval system. File delivery.</p>
        <div className="h-24 border border-dashed border-white/10 rounded-lg flex items-center justify-center">
          <p className="text-xs text-white/25">Delivered files appear here</p>
        </div>
      </motion.div>
      <FeatureShowcase title="Fulfillment Features" features={FULFILLMENT_FEATURES} category="fulfillment" />
    </div>
  )
}
