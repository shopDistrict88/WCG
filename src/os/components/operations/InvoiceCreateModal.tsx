import { useState, type FormEvent } from 'react'
import Modal from '../Modal'
import { useOperations } from '../../store/OperationsContext'

interface Props {
  open: boolean
  onClose: () => void
}

export default function InvoiceCreateModal({ open, onClose }: Props) {
  const { clients, orders, addInvoice } = useOperations()
  const [form, setForm] = useState({
    clientId: '',
    orderId: '',
    amount: '',
    dueDate: new Date().toISOString().slice(0, 10),
  })

  const clientOrders = form.clientId ? orders.filter((o) => o.clientId === form.clientId) : []

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.clientId || !form.amount || !form.dueDate) return
    const amount = parseFloat(form.amount)
    if (isNaN(amount) || amount <= 0) return
    addInvoice({
      clientId: form.clientId,
      orderId: form.orderId,
      amount,
      dueDate: form.dueDate,
    })
    setForm({ clientId: '', orderId: '', amount: '', dueDate: new Date().toISOString().slice(0, 10) })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Create Invoice">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Client *</label>
          <select
            required
            value={form.clientId}
            onChange={(e) => setForm((f) => ({ ...f, clientId: e.target.value, orderId: '' }))}
            className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
          >
            <option value="" className="bg-white text-zinc-900">Select client...</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id} className="bg-white text-zinc-900">{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Link to Order (optional)</label>
          <select
            value={form.orderId}
            onChange={(e) => setForm((f) => ({ ...f, orderId: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
          >
            <option value="" className="bg-white text-zinc-900">None</option>
            {clientOrders.map((o) => (
              <option key={o.id} value={o.id} className="bg-white text-zinc-900">{o.orderNumber} — {o.title} (${o.price})</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Amount ($) *</label>
          <input
            type="number"
            required
            min="0.01"
            step="0.01"
            value={form.amount}
            onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="0.00"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Due Date *</label>
          <input
            type="date"
            required
            value={form.dueDate}
            onChange={(e) => setForm((f) => ({ ...f, dueDate: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
          />
        </div>
        <div className="flex gap-2 pt-2">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:bg-white/10 transition-colors">
            Cancel
          </button>
          <button type="submit" disabled={clients.length === 0} className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-medium transition-colors">
            Create Invoice
          </button>
        </div>
      </form>
    </Modal>
  )
}
