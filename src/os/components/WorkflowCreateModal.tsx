import { useState, type FormEvent } from 'react'
import Modal from './Modal'

const TRIGGER_TYPES = [
  { value: 'product', label: 'Product' },
  { value: 'campaign', label: 'Campaign' },
  { value: 'order', label: 'Order' },
  { value: 'inventory', label: 'Inventory' },
  { value: 'schedule', label: 'Schedule' },
]

interface WorkflowStep {
  team: string
  action: string
  status: 'completed' | 'active' | 'pending'
}

interface Workflow {
  id: string
  name: string
  trigger: string
  triggerType: 'product' | 'campaign' | 'order' | 'inventory' | 'schedule'
  status: 'active' | 'completed' | 'draft'
  steps: WorkflowStep[]
  timesRun: number
}

interface Props {
  open: boolean
  onClose: () => void
  onAdd: (workflow: Workflow) => void
}

function generateId() {
  return `wf_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
}

export default function WorkflowCreateModal({ open, onClose, onAdd }: Props) {
  const [form, setForm] = useState({
    name: '',
    trigger: '',
    triggerType: 'product' as Workflow['triggerType'],
    firstStepTeam: '',
    firstStepAction: '',
  })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) return
    const step: WorkflowStep = {
      team: form.firstStepTeam.trim() || 'System',
      action: form.firstStepAction.trim() || 'Initial step',
      status: 'pending',
    }
    onAdd({
      id: generateId(),
      name: form.name.trim(),
      trigger: form.trigger.trim() || `Triggered by ${form.triggerType}`,
      triggerType: form.triggerType,
      status: 'draft',
      steps: [step],
      timesRun: 0,
    })
    setForm({ name: '', trigger: '', triggerType: 'product', firstStepTeam: '', firstStepAction: '' })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="New Workflow">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Name *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="Workflow name"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Trigger Type</label>
          <select
            value={form.triggerType}
            onChange={(e) => setForm((f) => ({ ...f, triggerType: e.target.value as Workflow['triggerType'] }))}
            className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
          >
            {TRIGGER_TYPES.map((t) => (
              <option key={t.value} value={t.value} className="bg-white text-zinc-900">{t.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Trigger Description</label>
          <input
            type="text"
            value={form.trigger}
            onChange={(e) => setForm((f) => ({ ...f, trigger: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="When does this run?"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">First Step - Team</label>
          <input
            type="text"
            value={form.firstStepTeam}
            onChange={(e) => setForm((f) => ({ ...f, firstStepTeam: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="e.g. Design, Operations"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">First Step - Action</label>
          <input
            type="text"
            value={form.firstStepAction}
            onChange={(e) => setForm((f) => ({ ...f, firstStepAction: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="What happens?"
          />
        </div>
        <div className="flex gap-2 pt-2">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:bg-white/10 transition-colors">Cancel</button>
          <button type="submit" className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-colors">Create</button>
        </div>
      </form>
    </Modal>
  )
}
