import { useState } from 'react'
import SystemShell from '../../components/SystemShell'
import { useData } from '../../store/DataContext'
import SimpleAddModal from '../../components/SimpleAddModal'
import FeatureShowcase from '../../components/FeatureShowcase'
import { BRAND_IDENTITY_FEATURES } from '../../data/pageFeatures'

export default function BrandIdentity() {
  const { brands } = useData()
  const [showModal, setShowModal] = useState(false)
  const [profiles, setProfiles] = useState<{ name: string; voice: string }[]>([])

  return (
    <SystemShell
      icon="◈"
      title="Brand Identity System"
      subtitle="Keep every brand under WCG consistent and elite. DNA, voice, color, typography."
      actions={
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-xl transition-colors font-medium">
          + Brand DNA Profile
        </button>
      }
      stats={[
        { label: 'Brands', value: brands.length, color: 'text-white' },
        { label: 'DNA Profiles', value: profiles.length, color: 'text-purple-400' },
        { label: 'Assets Locked', value: 0, color: 'text-blue-400' },
        { label: 'Rulebooks', value: 0, color: 'text-emerald-400' },
      ]}
    >
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
            <h3 className="text-sm font-semibold text-white mb-4">Brand DNA Profiles</h3>
            {profiles.length > 0 && (
              <div className="space-y-2 mb-4">
                {profiles.map((p, i) => (
                  <div key={i} className="text-xs text-white/60 py-1.5 border-b border-white/[0.04]">{p.name}</div>
                ))}
              </div>
            )}
            <p className="text-sm text-white/40 mb-4">Mission, vision, values, tone. Voice &amp; Tone AI Enforcer flags off-brand writing.</p>
            <div className="grid grid-cols-2 gap-3">
              {brands.slice(0, 4).map((b) => (
                <div key={b.id} className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                  <div className="w-8 h-8 rounded-lg mb-2 flex items-center justify-center" style={{ background: `${b.color}30` }}>
                    <span className="text-xs font-bold" style={{ color: b.color }}>{b.name[0]}</span>
                  </div>
                  <p className="text-sm font-medium text-white">{b.name}</p>
                  <p className="text-[10px] text-white/30">DNA pending</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
            <h3 className="text-sm font-semibold text-white mb-4">Color &amp; Typography System</h3>
            <p className="text-sm text-white/40">HEX, gradients, usage rules. Logo version control. Brand asset locker.</p>
          </div>
        </div>
        <div className="space-y-4">
          <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
            <h3 className="text-sm font-semibold text-white mb-3">Cross-Brand Comparison</h3>
            <p className="text-xs text-white/40">Avoid overlap. Positioning matrix: luxury vs street vs tech.</p>
          </div>
          <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
            <h3 className="text-sm font-semibold text-white mb-3">Rulebook Generator</h3>
            <p className="text-xs text-white/40">Auto PDF. Campaign consistency checker.</p>
          </div>
        </div>
      </div>
      <FeatureShowcase title="Brand Identity Features" features={BRAND_IDENTITY_FEATURES} category="brand-identity" />
      <SimpleAddModal
        open={showModal}
        onClose={() => setShowModal(false)}
        title="Brand DNA Profile"
        submitLabel="Create Profile"
        fields={[
          { key: 'name', label: 'Brand / Profile Name', required: true },
          { key: 'voice', label: 'Voice & Tone', placeholder: 'Describe brand voice...' },
        ]}
        onAdd={(d) => setProfiles((p) => [...p, { name: d.name, voice: d.voice }])}
      />
    </SystemShell>
  )
}
