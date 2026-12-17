import { useState, type FormEvent } from 'react'
import Modal from './Modal'
import { useData } from '../store/DataContext'

interface Props {
  open: boolean
  onClose: () => void
}

export default function CampaignCreateModal({ open, onClose }: Props) {
  const { brands, addCampaign } = useData()
  const [form, setForm] = useState({
    name: '',
    brandId: '',
    startDate: new Date().toISOString().slice(0, 10),
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
    budget: '',
    reach: '',
    strategy: '',
  })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.brandId) return
    addCampaign({
      name: form.name.trim(),
      brandId: form.brandId,
      status: 'Draft',
      startDate: form.startDate,
      endDate: form.endDate,
      budget: form.budget,
      reach: form.reach,
      strategy: form.strategy,
    })
    setForm({ name: '', brandId: brands[0]?.id || '', startDate: new Date().toISOString().slice(0, 10), endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10), budget: '', reach: '', strategy: '' })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="New Campaign">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Name *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="Campaign name"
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
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-white/50 mb-1.5">Start Date</label>
            <input
              type="date"
              value={form.startDate}
              onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:border-white/20 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-white/50 mb-1.5">End Date</label>
            <input
              type="date"
              value={form.endDate}
              onChange={(e) => setForm((f) => ({ ...f, endDate: e.target.value }))}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:border-white/20 outline-none"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Budget</label>
          <input
            type="text"
            value={form.budget}
            onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="e.g. $5,000"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Strategy</label>
          <textarea
            value={form.strategy}
            onChange={(e) => setForm((f) => ({ ...f, strategy: e.target.value }))}
            rows={2}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none resize-none"
            placeholder="Campaign strategy..."
          />
        </div>
        <div className="flex gap-2 pt-2">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:bg-white/10 transition-colors">
            Cancel
          </button>
          <button type="submit" disabled={brands.length === 0} className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl font-medium transition-colors">
            Create Campaign
          </button>
        </div>
      </form>
    </Modal>
  )
}
