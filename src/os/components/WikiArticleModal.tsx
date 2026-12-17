import { useState, type FormEvent } from 'react'
import Modal from './Modal'
import { useData } from '../store/DataContext'
import { useAuth } from '../auth'

const CATEGORIES = ['Process', 'Brand', 'Product', 'Operations', 'General']

interface Props {
  open: boolean
  onClose: () => void
}

export default function WikiArticleModal({ open, onClose }: Props) {
  const { addWikiArticle } = useData()
  const { user } = useAuth()
  const [form, setForm] = useState({ title: '', category: 'General', content: '' })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.title.trim() || !user) return
    addWikiArticle({
      title: form.title.trim(),
      category: form.category,
      content: form.content,
      lastUpdated: new Date().toISOString().slice(0, 10),
      authorId: user.id,
    })
    setForm({ title: '', category: 'General', content: '' })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="New Wiki Article">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Title *</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="Article title"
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
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Content</label>
          <textarea
            value={form.content}
            onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
            rows={6}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none resize-none"
            placeholder="Write your article..."
          />
        </div>
        <div className="flex gap-2 pt-2">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:bg-white/10 transition-colors">
            Cancel
          </button>
          <button type="submit" className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-colors">
            Create Article
          </button>
        </div>
      </form>
    </Modal>
  )
}
