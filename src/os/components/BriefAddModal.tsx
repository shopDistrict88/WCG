import { useState, type FormEvent } from 'react'
import Modal from './Modal'
import { useData } from '../store/DataContext'

interface Props {
  open: boolean
  onClose: () => void
  onAdd: (brief: { title: string; objective: string; audience: string; brandId: string }) => void
}

export default function BriefAddModal({ open, onClose, onAdd }: Props) {
  const { brands } = useData()
  const [form, setForm] = useState({ title: '', objective: '', audience: '', brandId: '' })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.title.trim()) return
    onAdd(form)
    setForm({ title: '', objective: '', audience: '', brandId: form.brandId })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="New Brief">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Title *</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="Brief title"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Brand</label>
          <select
            value={form.brandId}
            onChange={(e) => setForm((f) => ({ ...f, brandId: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
          >
            <option value="" className="bg-white text-zinc-900">Select...</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id} className="bg-white text-zinc-900">{b.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Objective</label>
          <textarea
            value={form.objective}
            onChange={(e) => setForm((f) => ({ ...f, objective: e.target.value }))}
            rows={2}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none resize-none"
            placeholder="Creative objective..."
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Target Audience</label>
          <input
            type="text"
            value={form.audience}
            onChange={(e) => setForm((f) => ({ ...f, audience: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="Audience description"
          />
        </div>
        <div className="flex gap-2 pt-2">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:bg-white/10 transition-colors">Cancel</button>
          <button type="submit" className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-colors">Create Brief</button>
        </div>
      </form>
    </Modal>
  )
}
