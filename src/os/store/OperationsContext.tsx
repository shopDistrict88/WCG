import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from 'react'
import type { Client, Order, OrderTask, Invoice, ServiceTemplate } from '../types'
import { supabase } from '../supabase/client'
import {
  fetchOperationsFromSupabase,
  persistClient,
  persistOrder,
  persistOrderTask,
  persistInvoice,
  persistServiceTemplate,
} from '../supabase/operations-data'

const STORAGE_KEY = 'wcg_operations_data'

export interface OperationsState {
  clients: Client[]
  orders: Order[]
  orderTasks: OrderTask[]
  invoices: Invoice[]
  serviceTemplates: ServiceTemplate[]
}

const emptyState: OperationsState = {
  clients: [],
  orders: [],
  orderTasks: [],
  invoices: [],
  serviceTemplates: [],
}

function generateId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
}

const defaultTemplates: ServiceTemplate[] = [
  { id: 'tpl-web', name: 'Website Build', description: 'Full website design and development', defaultTasks: [{ title: 'Discovery call' }, { title: 'Wireframes' }, { title: 'Design review' }, { title: 'Development' }, { title: 'QA & launch' }] },
  { id: 'tpl-brand', name: 'Branding Package', description: 'Logo, guidelines, brand assets', defaultTasks: [{ title: 'Brand questionnaire' }, { title: 'Moodboard' }, { title: 'Logo concepts' }, { title: 'Revisions' }, { title: 'Final delivery' }] },
  { id: 'tpl-photo', name: 'Photoshoot', description: 'Professional photography session', defaultTasks: [{ title: 'Concept & moodboard' }, { title: 'Location/scout' }, { title: 'Shoot day' }, { title: 'Editing' }, { title: 'Delivery' }] },
]

function loadOperationsState(): OperationsState {
  try {
    if (typeof window === 'undefined') return { ...emptyState, serviceTemplates: defaultTemplates }
    const s = localStorage.getItem(STORAGE_KEY)
    if (!s) return { ...emptyState, serviceTemplates: defaultTemplates }
    const parsed = JSON.parse(s) as Partial<OperationsState>
    const loaded = { ...emptyState, ...parsed }
    if (!loaded.serviceTemplates?.length) {
      loaded.serviceTemplates = defaultTemplates
    }
    return loaded
  } catch {
    return { ...emptyState, serviceTemplates: defaultTemplates }
  }
}

function saveOperationsState(state: OperationsState) {
  try {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // ignore
  }
}

interface OperationsContextValue extends OperationsState {
  isLoading: boolean
  setClients: (u: Client[] | ((p: Client[]) => Client[])) => void
  setOrders: (u: Order[] | ((p: Order[]) => Order[])) => void
  setOrderTasks: (u: OrderTask[] | ((p: OrderTask[]) => OrderTask[])) => void
  setInvoices: (u: Invoice[] | ((p: Invoice[]) => Invoice[])) => void
  addClient: (c: Partial<Client> & Pick<Client, 'name' | 'email'>) => Client
  addOrder: (o: Partial<Order> & Pick<Order, 'clientId' | 'type' | 'title'>) => Order
  addOrderTask: (t: Omit<OrderTask, 'id'>) => OrderTask
  addInvoice: (i: Partial<Invoice> & Pick<Invoice, 'clientId' | 'amount' | 'dueDate'>) => Invoice
  updateOrder: (id: string, upd: Partial<Order>) => void
  updateClient: (id: string, upd: Partial<Client>) => void
  getClientById: (id: string) => Client | undefined
  getOrdersByClient: (clientId: string) => Order[]
  getTasksByOrder: (orderId: string) => OrderTask[]
  getInvoicesByOrder: (orderId: string) => Invoice[]
  getOrdersByStatus: (status: string) => Order[]
}

const OperationsContext = createContext<OperationsContextValue | null>(null)

export function OperationsProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<OperationsState>(emptyState)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    async function load() {
      if (supabase) {
        try {
          const data = await fetchOperationsFromSupabase()
          if (mounted) setState(data)
        } catch (err) {
          console.warn('Operations Supabase fetch failed, using localStorage:', err)
          if (mounted) setState(loadOperationsState())
        }
      } else {
        if (mounted) setState(loadOperationsState())
      }
      if (mounted) setIsLoading(false)
    }
    load()
    return () => { mounted = false }
  }, [])

  useEffect(() => {
    if (!isLoading) saveOperationsState(state)
  }, [state, isLoading])

  useEffect(() => {
    if (!supabase || isLoading) return
    const t = setTimeout(async () => {
      try {
        for (const c of state.clients) await persistClient(c)
        for (const o of state.orders) await persistOrder(o)
        for (const t of state.orderTasks) await persistOrderTask(t)
        for (const i of state.invoices) await persistInvoice(i)
        for (const t of state.serviceTemplates) await persistServiceTemplate(t)
      } catch (err) {
        console.warn('Operations Supabase persist failed:', err)
      }
    }, 500)
    return () => clearTimeout(t)
  }, [state, isLoading])

  const update = useCallback(<K extends keyof OperationsState>(
    key: K,
    updater: OperationsState[K] | ((p: OperationsState[K]) => OperationsState[K])
  ) => {
    setState((prev) => ({
      ...prev,
      [key]: typeof updater === 'function' ? (updater as (p: OperationsState[K]) => OperationsState[K])(prev[key]) : updater,
    }))
  }, [])

  const addClient = useCallback((c: Partial<Client> & Pick<Client, 'name' | 'email'>) => {
    const now = new Date().toISOString()
    const full: Client = {
      name: c.name,
      email: c.email,
      company: c.company ?? '',
      phone: c.phone ?? '',
      socialLinks: c.socialLinks ?? {},
      brandId: c.brandId ?? '',
      status: c.status ?? 'Lead',
      accountManagerId: c.accountManagerId ?? '',
      ltv: c.ltv ?? 0,
      clientScore: c.clientScore ?? 0,
      experienceScore: c.experienceScore ?? 0,
      atRisk: c.atRisk ?? false,
      notes: c.notes ?? '',
      id: generateId('cl'),
      createdAt: now,
      updatedAt: now,
    }
    update('clients', (p) => [...p, full])
    return full
  }, [update])

  const addOrder = useCallback((o: Partial<Order> & Pick<Order, 'clientId' | 'type' | 'title'>) => {
    const now = new Date().toISOString()
    const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}`
    const full: Order = {
      clientId: o.clientId,
      type: o.type,
      title: o.title,
      description: o.description ?? '',
      status: o.status ?? 'New',
      price: o.price ?? 0,
      depositPaid: o.depositPaid ?? 0,
      deadline: o.deadline ?? '',
      brandId: o.brandId ?? '',
      projectId: o.projectId ?? '',
      assignedTeam: o.assignedTeam ?? [],
      priority: o.priority ?? 'normal',
      profitability: o.profitability ?? 0,
      serviceTemplateId: o.serviceTemplateId ?? '',
      id: generateId('ord'),
      orderNumber,
      createdAt: now,
      updatedAt: now,
    }
    update('orders', (p) => [...p, full])
    return full
  }, [update])

  const addOrderTask = useCallback((t: Partial<OrderTask> & Pick<OrderTask, 'orderId' | 'title'>) => {
    const full: OrderTask = {
      orderId: t.orderId,
      title: t.title,
      status: t.status ?? 'todo',
      assigneeId: t.assigneeId ?? '',
      dueDate: t.dueDate ?? '',
      sortOrder: t.sortOrder ?? 0,
      id: generateId('ot'),
    }
    update('orderTasks', (p) => [...p, full])
    return full
  }, [update])

  const addInvoice = useCallback((i: Partial<Invoice> & Pick<Invoice, 'clientId' | 'amount' | 'dueDate'>) => {
    const invoiceNumber = `INV-${Date.now().toString(36).toUpperCase()}`
    const full: Invoice = {
      clientId: i.clientId,
      amount: i.amount,
      dueDate: i.dueDate,
      orderId: i.orderId ?? '',
      depositAmount: i.depositAmount ?? 0,
      status: i.status ?? 'Draft',
      paidAt: i.paidAt ?? '',
      paymentMethod: i.paymentMethod ?? '',
      isRecurring: i.isRecurring ?? false,
      id: generateId('inv'),
      invoiceNumber,
      createdAt: new Date().toISOString(),
    }
    update('invoices', (p) => [...p, full])
    return full
  }, [update])

  const updateOrder = useCallback((id: string, upd: Partial<Order>) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => o.id === id ? { ...o, ...upd, updatedAt: new Date().toISOString() } : o),
    }))
  }, [])

  const updateClient = useCallback((id: string, upd: Partial<Client>) => {
    setState((prev) => ({
      ...prev,
      clients: prev.clients.map((c) => c.id === id ? { ...c, ...upd, updatedAt: new Date().toISOString() } : c),
    }))
  }, [])

  const getClientById = useCallback((id: string) => state.clients.find((c) => c.id === id), [state.clients])
  const getOrdersByClient = useCallback((clientId: string) => state.orders.filter((o) => o.clientId === clientId), [state.orders])
  const getTasksByOrder = useCallback((orderId: string) => state.orderTasks.filter((t) => t.orderId === orderId), [state.orderTasks])
  const getInvoicesByOrder = useCallback((orderId: string) => state.invoices.filter((i) => i.orderId === orderId), [state.invoices])
  const getOrdersByStatus = useCallback((status: string) => state.orders.filter((o) => o.status === status), [state.orders])

  const value: OperationsContextValue = {
    ...state,
    isLoading,
    setClients: (u) => update('clients', u),
    setOrders: (u) => update('orders', u),
    setOrderTasks: (u) => update('orderTasks', u),
    setInvoices: (u) => update('invoices', u),
    addClient,
    addOrder,
    addOrderTask,
    addInvoice,
    updateOrder,
    updateClient,
    getClientById,
    getOrdersByClient,
    getTasksByOrder,
    getInvoicesByOrder,
    getOrdersByStatus,
  }

  return (
    <OperationsContext.Provider value={value}>
      {children}
    </OperationsContext.Provider>
  )
}

export function useOperations() {
  const ctx = useContext(OperationsContext)
  if (!ctx) throw new Error('useOperations must be used within OperationsProvider')
  return ctx
}
