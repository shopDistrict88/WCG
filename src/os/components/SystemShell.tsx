import { motion } from 'framer-motion'

interface SystemShellProps {
  icon: string
  title: string
  subtitle: string
  children?: React.ReactNode
  actions?: React.ReactNode
  stats?: { label: string; value: string | number; color?: string }[]
}

/**
 * Reusable shell for enterprise system dashboards.
 * Dark premium layout — feels like a billion-dollar internal tool.
 */
export default function SystemShell({
  icon,
  title,
  subtitle,
  children,
  actions,
  stats,
}: SystemShellProps) {
  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center">
              <span className="text-xl opacity-80">{icon}</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white font-sans tracking-tight">{title}</h1>
              <p className="text-sm text-white/40 mt-0.5">{subtitle}</p>
            </div>
          </div>
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>

      {stats && stats.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-4 text-center"
            >
              <p className={`text-xl font-bold ${s.color || 'text-white'}`}>{s.value}</p>
              <p className="text-[10px] text-white/30 mt-1 uppercase tracking-wider">{s.label}</p>
            </div>
          ))}
        </motion.div>
      )}

      {children && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {children}
        </motion.div>
      )}
    </div>
  )
}
