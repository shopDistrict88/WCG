import { useState, type FormEvent } from 'react'
import Modal from '../Modal'
import { useOperations } from '../../store/OperationsContext'
import type { OrderType } from '../../types'

interface Props {
  open: boolean
  onClose: () => void
}

const TYPES: OrderType[] = ['service', 'physical', 'digital']

export default function OrderAddModal({ open, onClose }: Props) {
  const { clients, addOrder } = useOperations()
  const [form, setForm] = useState({
    clientId: '',
    type: 'service' as OrderType,
    title: '',
    description: '',
    price: '',
    deadline: '',
    priority: 'normal' as 'rush' | 'normal' | 'low',
  })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.clientId || !form.title.trim()) return
    addOrder({
      clientId: form.clientId,
      type: form.type,
      title: form.title.trim(),
      description: form.description.trim(),
      price: parseFloat(form.price) || 0,
      deadline: form.deadline,
      priority: form.priority,
    })
    setForm({ clientId: '', type: 'service', title: '', description: '', price: '', deadline: '', priority: 'normal' })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="New Order">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Client *</label>
          <select
            required
            value={form.clientId}
            onChange={(e) => setForm((f) => ({ ...f, clientId: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
          >
            <option value="" className="bg-white text-zinc-900">Select client...</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id} className="bg-white text-zinc-900">{c.name} ({c.email})</option>
            ))}
          </select>
          {clients.length === 0 && <p className="text-xs text-amber-400 mt-1">Add a client first in Clients (CRM)</p>}
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Type</label>
          <select
            value={form.type}
            onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as OrderType }))}
            className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
          >
            {TYPES.map((t) => (
              <option key={t} value={t} className="bg-white text-zinc-900">{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Title *</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="Order title"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            rows={2}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none resize-none"
            placeholder="Details..."
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-white/50 mb-1.5">Price ($)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
              placeholder="0"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-white/50 mb-1.5">Deadline</label>
            <input
              type="date"
              value={form.deadline}
              onChange={(e) => setForm((f) => ({ ...f, deadline: e.target.value }))}
              className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Priority</label>
          <select
            value={form.priority}
            onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value as 'rush' | 'normal' | 'low' }))}
            className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
          >
            <option value="low" className="bg-white text-zinc-900">Low</option>
            <option value="normal" className="bg-white text-zinc-900">Normal</option>
            <option value="rush" className="bg-white text-zinc-900">Rush</option>
          </select>
        </div>
        <div className="flex gap-2 pt-2">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:bg-white/10 transition-colors">
            Cancel
          </button>
          <button type="submit" disabled={clients.length === 0} className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-medium transition-colors">
            Create Order
          </button>
        </div>
      </form>
    </Modal>
  )
}
