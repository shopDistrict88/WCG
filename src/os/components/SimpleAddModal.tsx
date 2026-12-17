import { useState, type FormEvent } from 'react'
import Modal from './Modal'

interface Props {
  open: boolean
  onClose: () => void
  title: string
  submitLabel: string
  fields: { key: string; label: string; type?: 'text' | 'textarea'; placeholder?: string; required?: boolean }[]
  onAdd: (data: Record<string, string>) => void
}

export default function SimpleAddModal({ open, onClose, title, submitLabel, fields, onAdd }: Props) {
  const [form, setForm] = useState<Record<string, string>>(
    Object.fromEntries(fields.map((f) => [f.key, '']))
  )

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const required = fields.filter((f) => f.required)
    if (required.some((f) => !form[f.key]?.trim())) return
    onAdd(form)
    setForm(Object.fromEntries(fields.map((f) => [f.key, ''])))
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title={title}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="block text-xs font-medium text-white/50 mb-1.5">
              {f.label} {f.required ? '*' : ''}
            </label>
            {f.type === 'textarea' ? (
              <textarea
                value={form[f.key] ?? ''}
                onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))}
                rows={3}
                required={f.required}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none resize-none"
                placeholder={f.placeholder}
              />
            ) : (
              <input
                type="text"
                value={form[f.key] ?? ''}
                onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))}
                required={f.required}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
                placeholder={f.placeholder}
              />
            )}
          </div>
        ))}
        <div className="flex gap-2 pt-2">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:bg-white/10 transition-colors">Cancel</button>
          <button type="submit" className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-colors">{submitLabel}</button>
        </div>
      </form>
    </Modal>
  )
}
