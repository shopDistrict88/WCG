import { supabase } from './client'
import type { Client, Order, OrderTask, Invoice, ServiceTemplate } from '../types'

const toDbClient = (c: Client) => ({
  id: c.id,
  name: c.name,
  email: c.email,
  company: c.company,
  phone: c.phone,
  social_links: c.socialLinks,
  brand_id: c.brandId,
  status: c.status.toLowerCase(),
  account_manager_id: c.accountManagerId,
  ltv: c.ltv,
  client_score: c.clientScore,
  experience_score: c.experienceScore,
  at_risk: c.atRisk,
  notes: c.notes,
  created_at: c.createdAt,
  updated_at: c.updatedAt,
})

const fromDbClient = (r: Record<string, unknown>): Client => {
  const status = r.status as string
  const statusMap: Record<string, Client['status']> = {
    lead: 'Lead',
    prospect: 'Prospect',
    active: 'Active',
    vip: 'VIP',
    inactive: 'Inactive',
  }
  return {
    id: r.id as string,
    name: r.name as string,
    email: r.email as string,
    company: (r.company as string) ?? '',
    phone: (r.phone as string) ?? '',
    socialLinks: (r.social_links as Record<string, string>) ?? {},
    brandId: (r.brand_id as string) ?? '',
    status: statusMap[status?.toLowerCase()] ?? 'Lead',
    accountManagerId: (r.account_manager_id as string) ?? '',
    ltv: Number(r.ltv) ?? 0,
    clientScore: Number(r.client_score) ?? 0,
    experienceScore: Number(r.experience_score) ?? 0,
    atRisk: Boolean(r.at_risk),
    notes: (r.notes as string) ?? '',
    createdAt: (r.created_at as string) ?? '',
    updatedAt: (r.updated_at as string) ?? '',
  }
}

const toDbOrder = (o: Order) => ({
  id: o.id,
  order_number: o.orderNumber,
  client_id: o.clientId,
  type: o.type,
  title: o.title,
  description: o.description,
  status: o.status.toLowerCase().replace(' ', '_'),
  price: o.price,
  deposit_paid: o.depositPaid,
  deadline: o.deadline,
  brand_id: o.brandId,
  project_id: o.projectId,
  assigned_team: o.assignedTeam,
  priority: o.priority,
  profitability: o.profitability,
  service_template_id: o.serviceTemplateId,
  created_at: o.createdAt,
  updated_at: o.updatedAt,
})

const fromDbOrder = (r: Record<string, unknown>): Order => {
  const status = (r.status as string) ?? 'new'
  const statusMap: Record<string, Order['status']> = {
    new: 'New',
    approved: 'Approved',
    in_progress: 'In Progress',
    review: 'Review',
    delivered: 'Delivered',
    completed: 'Completed',
  }
  return {
    id: r.id as string,
    orderNumber: (r.order_number as string) ?? '',
    clientId: r.client_id as string,
    type: (r.type as Order['type']) ?? 'service',
    title: r.title as string,
    description: (r.description as string) ?? '',
    status: statusMap[status] ?? 'New',
    price: Number(r.price) ?? 0,
    depositPaid: Number(r.deposit_paid) ?? 0,
    deadline: (r.deadline as string) ?? '',
    brandId: (r.brand_id as string) ?? '',
    projectId: (r.project_id as string) ?? '',
    assignedTeam: (r.assigned_team as string[]) ?? [],
    priority: (r.priority as Order['priority']) ?? 'normal',
    profitability: Number(r.profitability) ?? 0,
    serviceTemplateId: (r.service_template_id as string) ?? '',
    createdAt: (r.created_at as string) ?? '',
    updatedAt: (r.updated_at as string) ?? '',
  }
}

const toDbOrderTask = (t: OrderTask) => ({
  id: t.id,
  order_id: t.orderId,
  title: t.title,
  status: t.status,
  assignee_id: t.assigneeId,
  due_date: t.dueDate,
  sort_order: t.sortOrder,
})

const fromDbOrderTask = (r: Record<string, unknown>): OrderTask => ({
  id: r.id as string,
  orderId: r.order_id as string,
  title: r.title as string,
  status: (r.status as string) ?? 'todo',
  assigneeId: (r.assignee_id as string) ?? '',
  dueDate: (r.due_date as string) ?? '',
  sortOrder: Number(r.sort_order) ?? 0,
})

const toDbInvoice = (i: Invoice) => ({
  id: i.id,
  invoice_number: i.invoiceNumber,
  order_id: i.orderId || null,
  client_id: i.clientId,
  amount: i.amount,
  deposit_amount: i.depositAmount,
  status: i.status.toLowerCase(),
  due_date: i.dueDate,
  paid_at: i.paidAt || null,
  payment_method: i.paymentMethod || null,
  is_recurring: i.isRecurring,
  created_at: i.createdAt,
})

const fromDbInvoice = (r: Record<string, unknown>): Invoice => {
  const status = (r.status as string) ?? 'draft'
  const statusMap: Record<string, Invoice['status']> = {
    draft: 'Draft',
    sent: 'Sent',
    partial: 'Partial',
    paid: 'Paid',
    overdue: 'Overdue',
  }
  return {
    id: r.id as string,
    invoiceNumber: (r.invoice_number as string) ?? '',
    orderId: (r.order_id as string) ?? '',
    clientId: r.client_id as string,
    amount: Number(r.amount) ?? 0,
    depositAmount: Number(r.deposit_amount) ?? 0,
    status: statusMap[status] ?? 'Draft',
    dueDate: r.due_date as string,
    paidAt: (r.paid_at as string) ?? '',
    paymentMethod: (r.payment_method as string) ?? '',
    isRecurring: Boolean(r.is_recurring),
    createdAt: (r.created_at as string) ?? '',
  }
}

const toDbServiceTemplate = (t: ServiceTemplate) => ({
  id: t.id,
  name: t.name,
  description: t.description,
  default_tasks: t.defaultTasks,
})

const fromDbServiceTemplate = (r: Record<string, unknown>): ServiceTemplate => ({
  id: r.id as string,
  name: r.name as string,
  description: (r.description as string) ?? '',
  defaultTasks: (r.default_tasks as { title: string }[]) ?? [],
})

export async function fetchOperationsFromSupabase(): Promise<{
  clients: Client[]
  orders: Order[]
  orderTasks: OrderTask[]
  invoices: Invoice[]
  serviceTemplates: ServiceTemplate[]
}> {
  if (!supabase) {
    return { clients: [], orders: [], orderTasks: [], invoices: [], serviceTemplates: [] }
  }

  const [
    { data: clientsData },
    { data: ordersData },
    { data: orderTasksData },
    { data: invoicesData },
    { data: templatesData },
  ] = await Promise.all([
    supabase.from('clients').select('*'),
    supabase.from('orders').select('*'),
    supabase.from('order_tasks').select('*'),
    supabase.from('invoices').select('*'),
    supabase.from('service_templates').select('*'),
  ])

  const clients = (clientsData || []).map((r) => fromDbClient(r as Record<string, unknown>))
  const orders = (ordersData || []).map((r) => fromDbOrder(r as Record<string, unknown>))
  const orderTasks = (orderTasksData || []).map((r) => fromDbOrderTask(r as Record<string, unknown>))
  const invoices = (invoicesData || []).map((r) => fromDbInvoice(r as Record<string, unknown>))
  let serviceTemplates = (templatesData || []).map((r) => fromDbServiceTemplate(r as Record<string, unknown>))

  if (serviceTemplates.length === 0) {
    const defaults: ServiceTemplate[] = [
      { id: 'tpl-web', name: 'Website Build', description: 'Full website design and development', defaultTasks: [{ title: 'Discovery call' }, { title: 'Wireframes' }, { title: 'Design review' }, { title: 'Development' }, { title: 'QA & launch' }] },
      { id: 'tpl-brand', name: 'Branding Package', description: 'Logo, guidelines, brand assets', defaultTasks: [{ title: 'Brand questionnaire' }, { title: 'Moodboard' }, { title: 'Logo concepts' }, { title: 'Revisions' }, { title: 'Final delivery' }] },
      { id: 'tpl-photo', name: 'Photoshoot', description: 'Professional photography session', defaultTasks: [{ title: 'Concept & moodboard' }, { title: 'Location/scout' }, { title: 'Shoot day' }, { title: 'Editing' }, { title: 'Delivery' }] },
    ]
    for (const t of defaults) {
      await persistServiceTemplate(t)
    }
    serviceTemplates = defaults
  }

  return { clients, orders, orderTasks, invoices, serviceTemplates }
}

async function upsertTable(table: string, row: Record<string, unknown>, idKey = 'id') {
  if (!supabase) return
  await supabase.from(table).upsert(row, { onConflict: idKey })
}

export async function persistClient(c: Client) {
  await upsertTable('clients', toDbClient(c) as Record<string, unknown>)
}

export async function persistOrder(o: Order) {
  await upsertTable('orders', toDbOrder(o) as Record<string, unknown>)
}

export async function persistOrderTask(t: OrderTask) {
  await upsertTable('order_tasks', toDbOrderTask(t) as Record<string, unknown>)
}

export async function persistInvoice(i: Invoice) {
  await upsertTable('invoices', toDbInvoice(i) as Record<string, unknown>)
}

export async function persistServiceTemplate(t: ServiceTemplate) {
  await upsertTable('service_templates', toDbServiceTemplate(t) as Record<string, unknown>)
}
