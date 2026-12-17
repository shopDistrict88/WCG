import { useState, type FormEvent } from 'react'
import Modal from './Modal'
import { useData } from '../store/DataContext'
import { useAuth } from '../auth'

interface Props {
  open: boolean
  onClose: () => void
}

export default function PhotoshootAddModal({ open, onClose }: Props) {
  const { brands, users, addPhotoshoot } = useData()
  const { user } = useAuth()
  const [form, setForm] = useState({
    concept: '',
    location: '',
    date: new Date().toISOString().slice(0, 10),
    brandId: '',
    shotCount: 0,
    teamMemberIds: [] as string[],
  })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.concept.trim() || !form.brandId || !user) return
    addPhotoshoot({
      concept: form.concept.trim(),
      location: form.location.trim() || 'TBD',
      date: form.date,
      brandId: form.brandId,
      status: 'Planning',
      teamMembers: form.teamMemberIds.length > 0 ? form.teamMemberIds : [user.id],
      shotCount: form.shotCount,
    })
    setForm({
      concept: '',
      location: '',
      date: new Date().toISOString().slice(0, 10),
      brandId: form.brandId,
      shotCount: 0,
      teamMemberIds: [],
    })
    onClose()
  }

  const toggleMember = (id: string) => {
    setForm((f) => ({
      ...f,
      teamMemberIds: f.teamMemberIds.includes(id)
        ? f.teamMemberIds.filter((m) => m !== id)
        : [...f.teamMemberIds, id],
    }))
  }

  return (
    <Modal open={open} onClose={onClose} title="Schedule Photoshoot">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Concept *</label>
          <input
            type="text"
            required
            value={form.concept}
            onChange={(e) => setForm((f) => ({ ...f, concept: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="Shoot concept"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Brand *</label>
          <select
            required
            value={form.brandId}
            onChange={(e) => setForm((f) => ({ ...f, brandId: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
          >
            <option value="" className="bg-white text-zinc-900">Select brand...</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id} className="bg-white text-zinc-900">{b.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Location</label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="Location"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-white/50 mb-1.5">Date</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:border-white/20 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-white/50 mb-1.5">Shot Count</label>
            <input
              type="number"
              min={0}
              value={form.shotCount || ''}
              onChange={(e) => setForm((f) => ({ ...f, shotCount: parseInt(e.target.value, 10) || 0 }))}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:border-white/20 outline-none"
              placeholder="0"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Team Members</label>
          <div className="flex flex-wrap gap-2">
            {users.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => toggleMember(u.id)}
                className={`px-2.5 py-1 rounded-lg text-xs transition-all ${
                  form.teamMemberIds.includes(u.id)
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    : 'bg-white/5 text-white/50 border border-white/10 hover:bg-white/10'
                }`}
              >
                {u.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-2 pt-2">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:bg-white/10 transition-colors">
            Cancel
          </button>
          <button type="submit" disabled={brands.length === 0} className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl font-medium transition-colors">
            Schedule
          </button>
        </div>
      </form>
    </Modal>
  )
}
