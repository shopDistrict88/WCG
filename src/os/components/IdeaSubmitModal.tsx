import { useState, type FormEvent } from 'react'
import Modal from './Modal'
import { useData } from '../store/DataContext'
import { useAuth } from '../auth'

const CATEGORIES = ['Product', 'Brand', 'Marketing', 'Website']

interface Props {
  open: boolean
  onClose: () => void
}

export default function IdeaSubmitModal({ open, onClose }: Props) {
  const { addIdea } = useData()
  const { user } = useAuth()
  const [form, setForm] = useState({ title: '', description: '', category: 'Product' })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.title.trim() || !user) return
    addIdea({
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      authorId: user.id,
      votes: 0,
      comments: 0,
      status: 'Submitted',
      createdAt: new Date().toISOString().slice(0, 10),
    })
    setForm({ title: '', description: '', category: 'Product' })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Submit Idea">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Title *</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="Idea title"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            rows={3}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none resize-none"
            placeholder="Describe your idea..."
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
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:bg-white/10 transition-colors">
            Cancel
          </button>
          <button type="submit" className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-colors">
            Submit
          </button>
        </div>
      </form>
    </Modal>
  )
}
