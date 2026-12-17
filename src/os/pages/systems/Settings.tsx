import { motion } from 'framer-motion'
import SystemShell from '../../components/SystemShell'
import { useAuth } from '../../auth'
import FeatureShowcase from '../../components/FeatureShowcase'
import { SETTINGS_FEATURES } from '../../data/pageFeatures'

export default function Settings() {
  const { isAdmin } = useAuth()

  if (!isAdmin()) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <span className="text-4xl text-white/5 block mb-4">⬡</span>
          <p className="text-sm text-white/40">Access Restricted</p>
          <p className="text-xs text-white/20 mt-1">Settings are available to Admins only.</p>
        </div>
      </div>
    )
  }

  return (
    <SystemShell
      icon="⚙"
      title="Settings"
      subtitle="Elite-level control. RBAC, integrations, security, white-label."
      stats={[
        { label: 'Roles', value: 6, color: 'text-white' },
        { label: 'Integrations', value: 0, color: 'text-purple-400' },
        { label: '2FA', value: '—', color: 'text-blue-400' },
        { label: 'Audit Logs', value: '✓', color: 'text-emerald-400' },
      ]}
    >
      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6"
        >
          <h3 className="text-sm font-semibold text-white mb-4">Role-Based Permissions</h3>
          <p className="text-sm text-white/40 mb-4">Very detailed. Access control per system. Admin, Manager, Creative, Employee.</p>
          <div className="space-y-2">
            {['Admin', 'Manager', 'Developer', 'Designer', 'Moderator', 'Contributor'].map((r) => (
              <div key={r} className="flex items-center justify-between py-2 border-b border-white/[0.04]">
                <span className="text-sm text-white/60">{r}</span>
                <span className="text-[10px] text-white/30">Edit</span>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6"
        >
          <h3 className="text-sm font-semibold text-white mb-4">Integrations</h3>
          <ul className="space-y-2 text-sm text-white/50">
            <li>• Stripe, Shopify</li>
            <li>• Social platforms</li>
            <li>• API connections</li>
            <li>• Notification controls</li>
          </ul>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6"
        >
          <h3 className="text-sm font-semibold text-white mb-4">Security</h3>
          <ul className="space-y-2 text-sm text-white/50">
            <li>• Activity logs (who did what)</li>
            <li>• 2FA + device tracking</li>
            <li>• Data encryption logs</li>
            <li>• Suspicious activity alerts</li>
          </ul>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6"
        >
          <h3 className="text-sm font-semibold text-white mb-4">White-Label &amp; Data</h3>
          <ul className="space-y-2 text-sm text-white/50">
            <li>• White-label branding</li>
            <li>• AI model customization</li>
            <li>• Data backups</li>
            <li>• Access history</li>
          </ul>
        </motion.div>
      </div>
      <FeatureShowcase title="Settings Features" features={SETTINGS_FEATURES} category="settings" />
    </SystemShell>
  )
}
