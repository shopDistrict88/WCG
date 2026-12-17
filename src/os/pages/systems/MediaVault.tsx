import { useState } from 'react'
import SystemShell from '../../components/SystemShell'
import { useData } from '../../store/DataContext'
import AssetUploadModal from '../../components/AssetUploadModal'
import FeatureShowcase from '../../components/FeatureShowcase'
import { MEDIA_VAULT_FEATURES } from '../../data/pageFeatures'

export default function MediaVault() {
  const { assets } = useData()
  const [showUpload, setShowUpload] = useState(false)

  return (
    <SystemShell
      icon="◧"
      title="Media Vault"
      subtitle="Store and control ALL media. Smart tagging, version control, usage rights, AI auto-tag."
      actions={
        <button onClick={() => setShowUpload(true)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-xl transition-colors font-medium">
          + Upload
        </button>
      }
      stats={[
        { label: 'Assets', value: assets.length, color: 'text-white' },
        { label: 'Tagged', value: 0, color: 'text-purple-400' },
        { label: 'Brands', value: 0, color: 'text-blue-400' },
        { label: 'Storage', value: '—', color: 'text-emerald-400' },
      ]}
    >
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Smart Storage</h3>
          <ul className="space-y-2 text-sm text-white/50">
            <li>• Unlimited asset storage</li>
            <li>• AI auto-tags images</li>
            <li>• Search by visual similarity</li>
            <li>• Version control (edits tracked)</li>
          </ul>
        </div>
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Rights &amp; Usage</h3>
          <ul className="space-y-2 text-sm text-white/50">
            <li>• Usage rights tracking</li>
            <li>• Content performance tagging</li>
            <li>• &quot;Where was this used?&quot;</li>
            <li>• Folder by brand/project</li>
            <li>• Watermarking, export formats</li>
          </ul>
        </div>
        <div className="lg:col-span-2 bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-3">Video &amp; Editing</h3>
          <p className="text-sm text-white/40">Video preview + editing notes. Full content brain for WCG.</p>
        </div>
      </div>
      <FeatureShowcase title="Media Vault Features" features={MEDIA_VAULT_FEATURES} category="vault" />
      <AssetUploadModal open={showUpload} onClose={() => setShowUpload(false)} />
    </SystemShell>
  )
}
