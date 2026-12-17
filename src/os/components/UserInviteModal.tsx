import { useState, type FormEvent } from 'react'
import Modal from './Modal'
import { useData } from '../store/DataContext'

const ROLES = ['Admin', 'Manager', 'Developer', 'Designer', 'Moderator', 'Contributor'] as const

interface Props {
  open: boolean
  onClose: () => void
}

export default function UserInviteModal({ open, onClose }: Props) {
  const { addUser } = useData()
  const [form, setForm] = useState({
    name: '',
    email: '',
    role: 'Contributor' as (typeof ROLES)[number],
    title: '',
  })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) return
    addUser({
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      role: form.role,
      avatar: form.name.trim().slice(0, 2).toUpperCase(),
      title: form.title.trim() || form.role,
      brands: [],
      joinedDate: new Date().toISOString().slice(0, 10),
    })
    setForm({ name: '', email: '', role: 'Contributor', title: '' })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Invite Team Member">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Name *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="Full name"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Email *</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="email@company.com"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Role</label>
          <select
            value={form.role}
            onChange={(e) => setForm((f) => ({ ...f, role: e.target.value as (typeof ROLES)[number] }))}
            className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
          >
            {ROLES.map((r) => (
              <option key={r} value={r} className="bg-white text-zinc-900">{r}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Title</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="Job title"
          />
        </div>
        <p className="text-[10px] text-white/30">Invitation email will be sent. User will appear in team list.</p>
        <div className="flex gap-2 pt-2">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:bg-white/10 transition-colors">
            Cancel
          </button>
          <button type="submit" className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-colors">
            Invite
          </button>
        </div>
      </form>
    </Modal>
  )
}
