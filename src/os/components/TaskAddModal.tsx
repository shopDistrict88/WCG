import { useState, useEffect, type FormEvent } from 'react'
import Modal from './Modal'
import { useData } from '../store/DataContext'

interface Props {
  open: boolean
  onClose: () => void
  defaultProjectId?: string
}

export default function TaskAddModal({ open, onClose, defaultProjectId }: Props) {
  const { projects, users, addTask } = useData()
  const [form, setForm] = useState<{
    title: string
    projectId: string
    assigneeId: string
    description: string
    priority: 'Low' | 'Medium' | 'High' | 'Urgent'
    dueDate: string
  }>({
    title: '',
    projectId: '',
    assigneeId: '',
    description: '',
    priority: 'Medium',
    dueDate: new Date().toISOString().slice(0, 10),
  })

  useEffect(() => {
    if (open) {
      setForm((f) => ({
        ...f,
        projectId: defaultProjectId || projects[0]?.id || '',
        assigneeId: users[0]?.id || '',
      }))
    }
  }, [open, defaultProjectId, projects, users])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.title.trim() || !form.projectId || !form.assigneeId) return
    addTask({
      title: form.title.trim(),
      description: form.description.trim(),
      projectId: form.projectId,
      assigneeId: form.assigneeId,
      priority: form.priority,
      status: 'To Do',
      dueDate: form.dueDate,
      comments: 0,
      attachments: 0,
    })
    setForm({ title: '', projectId: defaultProjectId || projects[0]?.id || '', assigneeId: users[0]?.id || '', description: '', priority: 'Medium', dueDate: new Date().toISOString().slice(0, 10) })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Add Task">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Title *</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
            placeholder="Task title"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Project *</label>
          <select
            required
            value={form.projectId}
            onChange={(e) => setForm((f) => ({ ...f, projectId: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
          >
            <option value="" className="bg-white text-zinc-900">Select project...</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id} className="bg-white text-zinc-900">{p.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Assignee *</label>
          <select
            required
            value={form.assigneeId}
            onChange={(e) => setForm((f) => ({ ...f, assigneeId: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
          >
            <option value="" className="bg-white text-zinc-900">Select assignee...</option>
            {users.map((u) => (
              <option key={u.id} value={u.id} className="bg-white text-zinc-900">{u.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Priority</label>
          <select
            value={form.priority}
            onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value as 'Low' | 'Medium' | 'High' | 'Urgent' }))}
            className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
          >
            <option value="Low" className="bg-white text-zinc-900">Low</option>
            <option value="Medium" className="bg-white text-zinc-900">Medium</option>
            <option value="High" className="bg-white text-zinc-900">High</option>
            <option value="Urgent" className="bg-white text-zinc-900">Urgent</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Due Date</label>
          <input
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm((f) => ({ ...f, dueDate: e.target.value }))}
            className="w-full px-4 py-2.5 bg-white text-zinc-900 border border-white/10 rounded-xl focus:border-white/20 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white/50 mb-1.5">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            rows={2}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none resize-none"
            placeholder="Task details..."
          />
        </div>
        <div className="flex gap-2 pt-2">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:bg-white/10 transition-colors">
            Cancel
          </button>
          <button type="submit" disabled={projects.length === 0 || users.length === 0} className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl font-medium transition-colors">
            Add Task
          </button>
        </div>
      </form>
    </Modal>
  )
}
