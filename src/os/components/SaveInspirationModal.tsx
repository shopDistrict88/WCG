import { useState, type FormEvent } from 'react'
import Modal from './Modal'

const CATEGORIES = ['Visual', 'Copy', 'Campaign', 'Product', 'Other']

interface Props {
  open: boolean
  onClose: () => void
  onAdd: (item: { title: string; url: string; category: string }) => void
}

export default function SaveInspirationModal({ open, onClose, onAdd }: Props) {
  const [form, setForm] = useState({ title: '', url: '', category: 'Visual' })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.title.trim()) return
    onAdd(form)
    setForm({ title: '', url: '', category: 'Visual' })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Save Inspiration">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Title *</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="What inspired you?"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Link</label>
          <input
            type="url"
            value={form.url}
            onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="https://..."
          />
        </div>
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
        <div className="flex gap-2 pt-2">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:bg-white/10 transition-colors">Cancel</button>
          <button type="submit" className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-colors">Save</button>
        </div>
      </form>
    </Modal>
  )
}
