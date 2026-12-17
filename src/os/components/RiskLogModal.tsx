import { useState, type FormEvent } from 'react'
import Modal from './Modal'

const CATEGORIES = ['Legal', 'PR', 'Financial', 'Cultural']
const SEVERITIES = ['Low', 'Medium', 'High', 'Critical']

interface Props {
  open: boolean
  onClose: () => void
  onAdd: (risk: { title: string; category: string; severity: string; description: string }) => void
}

export default function RiskLogModal({ open, onClose, onAdd }: Props) {
  const [form, setForm] = useState({ title: '', category: 'Legal', severity: 'Medium', description: '' })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.title.trim()) return
    onAdd(form)
    setForm({ title: '', category: 'Legal', severity: 'Medium', description: '' })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Log Risk">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Title *</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="Risk title"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-white/50 mb-1.5">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c} className="bg-white text-zinc-900">{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-white/50 mb-1.5">Severity</label>
            <select
              value={form.severity}
              onChange={(e) => setForm((f) => ({ ...f, severity: e.target.value }))}
              className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
            >
              {SEVERITIES.map((s) => (
                <option key={s} value={s} className="bg-white text-zinc-900">{s}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            rows={3}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none resize-none"
            placeholder="Details..."
          />
        </div>
        <div className="flex gap-2 pt-2">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:bg-white/10 transition-colors">Cancel</button>
          <button type="submit" className="flex-1 px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-medium transition-colors">Log Risk</button>
        </div>
      </form>
    </Modal>
  )
}
