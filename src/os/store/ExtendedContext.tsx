import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from 'react'
import type { Workflow, Drop } from '../supabase/extended-data'
import { fetchWorkflowsFromSupabase, fetchDropsFromSupabase, persistWorkflow } from '../supabase/extended-data'
import { supabase } from '../supabase/client'

interface ExtendedState {
  workflows: Workflow[]
  drops: Drop[]
}

interface ExtendedContextValue extends ExtendedState {
  isLoading: boolean
  setWorkflows: (w: Workflow[] | ((p: Workflow[]) => Workflow[])) => void
  setDrops: (d: Drop[] | ((p: Drop[]) => Drop[])) => void
  addWorkflow: (w: Omit<Workflow, 'id'>) => Workflow
  updateWorkflow: (id: string, upd: Partial<Workflow>) => void
}

const ExtendedContext = createContext<ExtendedContextValue | null>(null)

function generateId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
}

export function ExtendedProvider({ children }: { children: ReactNode }) {
  const [workflows, setWorkflows] = useState<Workflow[]>([])
  const [drops, setDrops] = useState<Drop[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    async function load() {
      if (supabase) {
        try {
          const [wf, dp] = await Promise.all([
            fetchWorkflowsFromSupabase(),
            fetchDropsFromSupabase(),
          ])
          if (mounted) {
            setWorkflows(wf)
            setDrops(dp)
          }
        } catch (err) {
          console.warn('Extended data fetch failed:', err)
        }
      }
      if (mounted) setIsLoading(false)
    }
    load()
    return () => { mounted = false }
  }, [])

  useEffect(() => {
    if (!supabase || isLoading) return
    const t = setTimeout(async () => {
      try {
        for (const w of workflows) await persistWorkflow(w)
      } catch (err) {
        console.warn('Workflows persist failed:', err)
      }
    }, 500)
    return () => clearTimeout(t)
  }, [workflows, isLoading])

  const addWorkflow = useCallback((w: Omit<Workflow, 'id'>) => {
    const id = generateId('wf')
    const full: Workflow = { ...w, id }
    setWorkflows((prev) => [...prev, full])
    return full
  }, [])

  const updateWorkflow = useCallback((id: string, upd: Partial<Workflow>) => {
    setWorkflows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, ...upd } : w))
    )
  }, [])

  const value: ExtendedContextValue = {
    workflows,
    drops,
    isLoading,
    setWorkflows,
    setDrops,
    addWorkflow,
    updateWorkflow,
  }

  return (
    <ExtendedContext.Provider value={value}>
      {children}
    </ExtendedContext.Provider>
  )
}

export function useExtended() {
  const ctx = useContext(ExtendedContext)
  if (!ctx) throw new Error('useExtended must be used within ExtendedProvider')
  return ctx
}
