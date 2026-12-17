import { useState } from 'react'
import SystemShell from '../../components/SystemShell'
import SimpleAddModal from '../../components/SimpleAddModal'
import FeatureShowcase from '../../components/FeatureShowcase'
import { PRODUCT_INTELLIGENCE_FEATURES } from '../../data/pageFeatures'

export default function ProductIntelligence() {
  const [showModal, setShowModal] = useState(false)
  const [products, setProducts] = useState<{ name: string; sku: string }[]>([])

  return (
    <SystemShell
      icon="▣"
      title="Product Intelligence"
      subtitle="Build products that actually sell. Amazon-level SKU analytics, demand forecasting."
      actions={
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-xl transition-colors font-medium">
          + Add Product
        </button>
      }
      stats={[
        { label: 'SKUs', value: products.length, color: 'text-white' },
        { label: 'Top Performers', value: 0, color: 'text-emerald-400' },
        { label: 'Demand Forecast', value: '—', color: 'text-blue-400' },
        { label: 'Profit Margin', value: '—', color: 'text-purple-400' },
      ]}
    >
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Product Lifecycle Tracker</h3>
          <p className="text-sm text-white/40 mb-4">Development → Launch → Growth → Maturity → Decline. SKU-level analytics.</p>
          <div className="flex gap-2">
            {['Dev', 'Launch', 'Growth', 'Maturity', 'Decline'].map((s) => (
              <div key={s} className="flex-1 text-center py-2 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                <p className="text-[10px] text-white/30">{s}</p>
                <p className="text-sm font-bold text-white">0</p>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Demand &amp; Inventory Intelligence</h3>
          <ul className="space-y-2 text-sm text-white/50">
            <li>• Demand forecasting</li>
            <li>• Heatmaps (what sells vs doesn&apos;t)</li>
            <li>• Return reason analyzer</li>
            <li>• &quot;Next Drop&quot; planning</li>
          </ul>
        </div>
        <div className="lg:col-span-2 bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-3">Pricing Optimization &amp; Drop Performance</h3>
          <p className="text-sm text-white/40">Product-market fit scoring. Supplier tracking. Customer feedback loop.</p>
        </div>
      </div>
      <FeatureShowcase title="Product Intelligence Features" features={PRODUCT_INTELLIGENCE_FEATURES} category="products" />
      <SimpleAddModal
        open={showModal}
        onClose={() => setShowModal(false)}
        title="Add Product"
        submitLabel="Add Product"
        fields={[
          { key: 'name', label: 'Product Name', required: true },
          { key: 'sku', label: 'SKU', placeholder: 'e.g. NOVA-001' },
        ]}
        onAdd={(d) => setProducts((p) => [...p, { name: d.name, sku: d.sku }])}
      />
    </SystemShell>
  )
}
