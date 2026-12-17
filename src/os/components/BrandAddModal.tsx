import { useState, type FormEvent } from 'react'
import Modal from './Modal'
import { useData } from '../store/DataContext'

const STATUSES = ['Active', 'In Development', 'Planning'] as const
const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4']

interface Props {
  open: boolean
  onClose: () => void
}

export default function BrandAddModal({ open, onClose }: Props) {
  const { addBrand } = useData()
  const [form, setForm] = useState({
    name: '',
    category: '',
    status: 'Planning' as (typeof STATUSES)[number],
    color: COLORS[0],
    description: '',
  })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) return
    addBrand({
      name: form.name.trim(),
      category: form.category.trim(),
      status: form.status,
      color: form.color,
      members: [],
      description: form.description.trim(),
    })
    setForm({ name: '', category: '', status: 'Planning', color: COLORS[0], description: '' })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Add New Brand">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Name *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="Brand name"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Category</label>
          <input
            type="text"
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="e.g. Fashion, Tech"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Status</label>
          <select
            value={form.status}
            onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as (typeof STATUSES)[number] }))}
            className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s} className="bg-white text-zinc-900">{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Color</label>
          <div className="flex gap-2">
            {COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setForm((f) => ({ ...f, color: c }))}
                className={`w-8 h-8 rounded-lg border-2 transition-all ${
                  form.color === c ? 'border-white scale-110' : 'border-white/20 hover:border-white/40'
                }`}
                style={{ background: c }}
              />
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            rows={2}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none resize-none"
            placeholder="Brand description..."
          />
        </div>
        <div className="flex gap-2 pt-2">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:bg-white/10 transition-colors">
            Cancel
          </button>
          <button type="submit" className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-colors">
            Create Brand
          </button>
        </div>
      </form>
    </Modal>
  )
}
