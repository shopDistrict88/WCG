import { useState, type FormEvent } from 'react'
import Modal from '../Modal'
import { useOperations } from '../../store/OperationsContext'
import type { ClientStatus } from '../../types'

interface Props {
  open: boolean
  onClose: () => void
}

const STATUSES: ClientStatus[] = ['Lead', 'Prospect', 'Active', 'VIP', 'Inactive']

export default function ClientAddModal({ open, onClose }: Props) {
  const { addClient } = useOperations()
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    status: 'Lead' as ClientStatus,
    notes: '',
  })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) return
    addClient({
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      company: form.company.trim(),
      phone: form.phone.trim(),
      status: form.status,
      notes: form.notes.trim(),
    })
    setForm({ name: '', email: '', company: '', phone: '', status: 'Lead', notes: '' })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Add Client">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Name *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="Client name"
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
          <label className="block text-xs font-medium text-white/50 mb-1.5">Company</label>
          <input
            type="text"
            value={form.company}
            onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="Company name"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Phone</label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="Phone number"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Status</label>
          <select
            value={form.status}
            onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as ClientStatus }))}
            className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s} className="bg-white text-zinc-900">{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Notes</label>
          <textarea
            value={form.notes}
            onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
            rows={3}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none resize-none"
            placeholder="Internal notes..."
          />
        </div>
        <div className="flex gap-2 pt-2">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:bg-white/10 transition-colors">
            Cancel
          </button>
          <button type="submit" className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-colors">
            Add Client
          </button>
        </div>
      </form>
    </Modal>
  )
}
