import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  open: boolean
  onClose: () => void
  featureName: string
  icon?: string
}

export default function ComingSoonModal({ open, onClose, featureName, icon }: Props) {
  if (!open) return null
  const content = (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-zinc-900 border border-amber-500/20 rounded-2xl max-w-sm w-full shadow-2xl overflow-hidden"
        >
          <div className="p-6 text-center">
            <div className="w-14 h-14 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto mb-4 text-2xl">
              {icon || '◇'}
            </div>
            <h2 className="text-lg font-bold text-white mb-1">{featureName}</h2>
            <p className="text-sm text-white/50 mb-5">Coming soon — we&apos;re building this</p>
            <button
              onClick={onClose}
              className="w-full px-4 py-2.5 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/30 rounded-xl text-amber-300 font-medium transition-colors"
            >
              Got it
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
  return createPortal(content, document.body)
}
