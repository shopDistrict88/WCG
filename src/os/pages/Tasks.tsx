import { useState, useEffect } from 'react'
import { useSearchParams, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../auth'
import { useData } from '../store/DataContext'
import TaskAddModal from '../components/TaskAddModal'
import FeatureShowcase from '../components/FeatureShowcase'
import { TASKS_FEATURES } from '../data/pageFeatures'

const statusColumns = ['To Do', 'In Progress', 'Review', 'Completed'] as const

const priorityColors: Record<string, string> = {
  Urgent: 'bg-red-500',
  High: 'bg-amber-500',
  Medium: 'bg-blue-500',
  Low: 'bg-white/20',
}

export default function Tasks() {
  const { user } = useAuth()
  const { tasks: allTasks, projects, getUserById, updateTaskStatus, deleteTask } = useData()
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const projectFilter = searchParams.get('project')
  const [view, setView] = useState<'board' | 'list'>('board')
  const [filterMine, setFilterMine] = useState(false)
  const [expandedTask, setExpandedTask] = useState<string | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [addTaskProjectId, setAddTaskProjectId] = useState<string | undefined>(undefined)
  useEffect(() => {
    if ((location.state as { openModal?: string })?.openModal === 'add-task') {
      setShowAddModal(true)
      window.history.replaceState({}, '', location.pathname)
    }
  }, [location])

  let displayTasks = allTasks
  if (projectFilter) displayTasks = displayTasks.filter((t) => t.projectId === projectFilter)
  if (filterMine && user) displayTasks = displayTasks.filter((t) => t.assigneeId === user.id)

  return (
    <div className="space-y-6 max-w-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white font-sans">Task Engine</h1>
          <p className="text-sm text-white/40 mt-1">Manage and track all work across the company.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {projectFilter && (
            <button
              onClick={() => { setSearchParams({}); setAddTaskProjectId(undefined) }}
              className="px-3 py-1.5 rounded-lg text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-all"
            >
              Clear project filter ×
            </button>
          )}
          <button
            onClick={() => setFilterMine(!filterMine)}
            className={`px-3 py-1.5 rounded-lg text-xs transition-all ${filterMine ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-white/[0.03] text-white/40 border border-white/[0.06]'}`}
          >
            My Tasks
          </button>
          <div className="flex bg-white/[0.03] border border-white/[0.06] rounded-lg">
            <button onClick={() => setView('board')} className={`px-3 py-1.5 text-xs rounded-l-lg transition-all ${view === 'board' ? 'bg-white/[0.08] text-white' : 'text-white/40'}`}>Board</button>
            <button onClick={() => setView('list')} className={`px-3 py-1.5 text-xs rounded-r-lg transition-all ${view === 'list' ? 'bg-white/[0.08] text-white' : 'text-white/40'}`}>List</button>
          </div>
          <button onClick={() => { setAddTaskProjectId(projectFilter || undefined); setShowAddModal(true) }} className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs rounded-lg transition-colors">+ Add Task</button>
        </div>
      </div>

      {displayTasks.length === 0 ? (
        <div className="py-16 text-center text-white/30 text-sm bg-white/[0.02] border border-white/[0.06] rounded-xl">
          {projectFilter || filterMine
            ? 'No tasks match your filters.'
            : 'No tasks yet. Add one or create a project first.'}
        </div>
      ) : view === 'board' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {statusColumns.map((status) => {
            const columnTasks = displayTasks.filter((t) => t.status === status)
            return (
              <div key={status} className="space-y-2">
                <div className="flex items-center justify-between px-1 mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${
                      status === 'To Do' ? 'bg-white/30' : status === 'In Progress' ? 'bg-blue-500' : status === 'Review' ? 'bg-amber-500' : 'bg-emerald-500'
                    }`} />
                    <span className="text-xs font-medium text-white/60">{status}</span>
                  </div>
                  <span className="text-[10px] text-white/25 bg-white/[0.04] px-2 py-0.5 rounded-full">{columnTasks.length}</span>
                </div>
                <div className="space-y-2 min-h-[200px]">
                  {columnTasks.map((task, i) => {
                    const project = projects.find((p) => p.id === task.projectId)
                    const assignee = getUserById(task.assigneeId)
                    return (
                      <TaskCard
                        key={task.id}
                        task={task}
                        project={project}
                        assignee={assignee}
                        i={i}
                        expanded={expandedTask === task.id}
                        onToggleExpand={() => setExpandedTask(expandedTask === task.id ? null : task.id)}
                        onUpdateStatus={updateTaskStatus}
                        onDelete={deleteTask}
                        projectFilter={projectFilter}
                        priorityColors={priorityColors}
                      />
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      ) : null}
      {displayTasks.length > 0 && view === 'list' ? (
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl overflow-hidden">
          <div className="grid grid-cols-12 gap-2 px-5 py-3 border-b border-white/[0.06] text-[10px] text-white/30 uppercase tracking-wider">
            <span className="col-span-3">Task</span>
            <span className="col-span-2">Project</span>
            <span className="col-span-1">Priority</span>
            <span className="col-span-2">Assignee</span>
            <span className="col-span-1">Status</span>
            <span className="col-span-1">Due</span>
            <span className="col-span-2">Actions</span>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {displayTasks.map((task) => {
              const project = projects.find((p) => p.id === task.projectId)
              const assignee = getUserById(task.assigneeId)
              return (
                <div key={task.id} className="grid grid-cols-12 gap-2 px-5 py-3 items-center hover:bg-white/[0.02] transition-colors group">
                  <div className="col-span-3 flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${priorityColors[task.priority]}`} />
                    <span className="text-sm text-white truncate">{task.title}</span>
                  </div>
                  <span className="col-span-2 text-xs text-white/30 truncate">{project?.name}</span>
                  <span className="col-span-1 text-[10px] text-white/40">{task.priority}</span>
                  <div className="col-span-2 flex items-center gap-1.5">
                    <div className="w-5 h-5 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
                      <span className="text-[7px] font-bold text-white/50">{assignee?.avatar}</span>
                    </div>
                    <span className="text-xs text-white/40 truncate">{assignee?.name?.split(' ')[0]}</span>
                  </div>
                  <span className={`col-span-1 text-[10px] px-2 py-0.5 rounded-full border w-fit ${
                    task.status === 'In Progress' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                    task.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    task.status === 'Review' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                    'bg-white/5 text-white/40 border-white/10'
                  }`}>{task.status}</span>
                  <span className="col-span-1 text-xs text-white/30">{task.dueDate}</span>
                  <div className="col-span-2 flex items-center gap-1.5">
                    <TaskActionButtons
                      task={task}
                      onUpdateStatus={updateTaskStatus}
                      onDelete={deleteTask}
                      compact
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ) : null}
      <FeatureShowcase title="Tasks Features" features={TASKS_FEATURES} category="tasks" />
      <TaskAddModal open={showAddModal} onClose={() => setShowAddModal(false)} defaultProjectId={addTaskProjectId || projectFilter || undefined} />
    </div>
  )
}

type TaskType = import('../types').Task
type ProjectType = import('../types').Project
type UserType = import('../types').OSUser

function TaskCard({
  task,
  project,
  assignee,
  i,
  expanded,
  onToggleExpand,
  onUpdateStatus,
  onDelete,
  projectFilter: _,
  priorityColors,
}: {
  task: TaskType
  project?: ProjectType
  assignee?: UserType
  i: number
  expanded: boolean
  onToggleExpand: () => void
  onUpdateStatus: (id: string, status: TaskType['status']) => void
  onDelete: (id: string) => void
  projectFilter: string | null
  priorityColors: Record<string, string>
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.03 }}
      className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-4 hover:bg-white/[0.05] hover:border-white/[0.1] transition-all"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0 cursor-pointer" onClick={onToggleExpand}>
          <div className="flex items-center gap-2 mb-2">
            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${priorityColors[task.priority]}`} />
            <span className="text-[10px] text-white/30 uppercase">{task.priority}</span>
          </div>
          <h4 className="text-sm font-medium text-white leading-snug">{task.title}</h4>
          <p className="text-[10px] text-white/30 mt-1">{project?.name}</p>
        </div>
        <TaskActionButtons
          task={task}
          onUpdateStatus={onUpdateStatus}
          onDelete={onDelete}
          compact
        />
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
            onClick={onToggleExpand}
          >
            <p className="text-xs text-white/40 mt-3 leading-relaxed">{task.description}</p>
            <div className="flex items-center gap-3 mt-3 text-[10px] text-white/25">
              <span>💬 {task.comments}</span>
              <span>📎 {task.attachments}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.04]">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center">
            <span className="text-[7px] font-bold text-white/50">{assignee?.avatar}</span>
          </div>
          <span className="text-[10px] text-white/30">{assignee?.name?.split(' ')[0]}</span>
        </div>
        <span className="text-[10px] text-white/20">{task.dueDate}</span>
      </div>
    </motion.div>
  )
}

function TaskActionButtons({
  task,
  onUpdateStatus,
  onDelete,
  compact,
}: {
  task: TaskType
  onUpdateStatus: (id: string, status: TaskType['status']) => void
  onDelete: (id: string) => void
  compact?: boolean
}) {
  const status = task.status
  const size = compact ? 'px-2 py-1 text-[10px]' : 'px-2.5 py-1.5 text-[11px]'

  return (
    <div className="flex flex-wrap items-center gap-1" onClick={(e) => e.stopPropagation()}>
      {status === 'To Do' && (
        <button
          onClick={() => onUpdateStatus(task.id, 'In Progress')}
          className={`${size} bg-blue-500/10 border border-blue-500/20 text-blue-400/90 rounded-lg hover:bg-blue-500/20 transition-colors`}
        >
          Start
        </button>
      )}
      {status === 'In Progress' && (
        <>
          <button
            onClick={() => onUpdateStatus(task.id, 'Review')}
            className={`${size} bg-amber-500/10 border border-amber-500/20 text-amber-400/90 rounded-lg hover:bg-amber-500/20 transition-colors`}
          >
            Review
          </button>
          <button
            onClick={() => onUpdateStatus(task.id, 'To Do')}
            className={`${size} bg-white/[0.04] border border-white/[0.06] text-white/50 rounded-lg hover:bg-white/[0.08] transition-colors`}
          >
            Back
          </button>
        </>
      )}
      {status === 'Review' && (
        <>
          <button
            onClick={() => onUpdateStatus(task.id, 'Completed')}
            className={`${size} bg-emerald-500/10 border border-emerald-500/20 text-emerald-400/90 rounded-lg hover:bg-emerald-500/20 transition-colors`}
          >
            Done
          </button>
          <button
            onClick={() => onUpdateStatus(task.id, 'In Progress')}
            className={`${size} bg-white/[0.04] border border-white/[0.06] text-white/50 rounded-lg hover:bg-white/[0.08] transition-colors`}
          >
            Reopen
          </button>
        </>
      )}
      {status === 'Completed' && (
        <button
          onClick={() => onUpdateStatus(task.id, 'In Progress')}
          className={`${size} bg-blue-500/10 border border-blue-500/20 text-blue-400/90 rounded-lg hover:bg-blue-500/20 transition-colors`}
        >
          Reopen
        </button>
      )}
      <button
        onClick={() => confirm('Delete this task?') && onDelete(task.id)}
        className={`${size} bg-red-500/10 border border-red-500/20 text-red-400/90 rounded-lg hover:bg-red-500/20 transition-colors`}
      >
        ×
      </button>
    </div>
  )
}
