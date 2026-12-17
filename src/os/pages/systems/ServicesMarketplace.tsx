import { useState } from 'react'
import SystemShell from '../../components/SystemShell'
import SimpleAddModal from '../../components/SimpleAddModal'
import FeatureShowcase from '../../components/FeatureShowcase'
import { SERVICES_MARKETPLACE_FEATURES } from '../../data/pageFeatures'

export default function ServicesMarketplace() {
  const [showModal, setShowModal] = useState(false)
  const [services, setServices] = useState<{ name: string; price: string }[]>([])

  return (
    <SystemShell
      icon="◇"
      title="Services Marketplace"
      subtitle="Turn WCG into a service machine. Internal + external revenue. Client portal, proposals."
      actions={
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-xl transition-colors font-medium">
          + Add Service
        </button>
      }
      stats={[
        { label: 'Services', value: services.length, color: 'text-white' },
        { label: 'Active Orders', value: 0, color: 'text-emerald-400' },
        { label: 'Clients', value: 0, color: 'text-purple-400' },
        { label: 'Revenue', value: '$0', color: 'text-blue-400' },
      ]}
    >
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Service Listings</h3>
          <p className="text-sm text-white/40 mb-4">Web dev, branding, creative, etc. Pricing tiers. White-label services.</p>
          <div className="space-y-2">
            {services.length > 0 ? (
              services.map((s, i) => (
                <div key={i} className="py-3 px-4 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                  <p className="text-sm text-white/60">{s.name}</p>
                  <p className="text-[10px] text-white/30">{s.price || 'Price TBD'}</p>
                </div>
              ))
            ) : (
              <div className="py-3 px-4 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                <p className="text-sm text-white/60">No services yet</p>
                <p className="text-[10px] text-white/30">Add your first service to get started</p>
              </div>
            )}
          </div>
        </div>
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Client &amp; Order Management</h3>
          <ul className="space-y-2 text-sm text-white/50">
            <li>• Client portal</li>
            <li>• Order management</li>
            <li>• Proposal generator</li>
            <li>• Contract automation</li>
            <li>• Upsell recommendations</li>
          </ul>
        </div>
        <div className="lg:col-span-2 bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-3">Freelancer Assignment &amp; Analytics</h3>
          <p className="text-sm text-white/40">Assign employees/freelancers. Service performance analytics. Client feedback system.</p>
        </div>
      </div>
      <FeatureShowcase title="Services Marketplace Features" features={SERVICES_MARKETPLACE_FEATURES} category="services" />
      <SimpleAddModal
        open={showModal}
        onClose={() => setShowModal(false)}
        title="Add Service"
        submitLabel="Add"
        fields={[
          { key: 'name', label: 'Service Name', required: true },
          { key: 'price', label: 'Price', placeholder: 'e.g. $500' },
        ]}
        onAdd={(d) => setServices((p) => [...p, { name: d.name, price: d.price }])}
      />
    </SystemShell>
  )
}
