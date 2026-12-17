import { supabase } from './client'

export interface WorkflowStep {
  team: string
  action: string
  status: 'completed' | 'active' | 'pending'
  time?: string
}

export interface Workflow {
  id: string
  name: string
  trigger: string
  triggerType: 'product' | 'campaign' | 'order' | 'inventory' | 'schedule'
  status: 'active' | 'completed' | 'draft'
  steps: WorkflowStep[]
  lastTriggered?: string
  timesRun: number
}

export interface Drop {
  id: string
  name: string
  brand: string
  brandId?: string
  brandColor: string
  releaseDate: string
  dropType: 'Limited' | 'Open' | 'Pre-order'
  status: 'Planning' | 'Production' | 'Ready' | 'Live' | 'Completed'
  description: string
  products: { name: string; sku: string; price: string; stock: number }[]
  production: { task: string; progress: number; status: string }[]
  marketing?: { item: string; status: string }[]
  media?: { name: string; type: string; status: string }[]
  checklist: { item: string; done: boolean }[]
  liveMetrics?: { sales: number; revenue: string; traffic: string; conversion: string; stockRemaining: number }
}

async function upsertTable(table: string, row: Record<string, unknown>, idKey = 'id') {
  if (!supabase) return
  await supabase.from(table).upsert(row, { onConflict: idKey })
}

export async function fetchWorkflowsFromSupabase(): Promise<Workflow[]> {
  if (!supabase) return []
  const { data: wfData } = await supabase.from('workflows').select('*').order('created_at', { ascending: false })
  const { data: stepData } = await supabase.from('workflow_steps').select('*')
  const stepsByWf = (stepData || []).reduce<Record<string, WorkflowStep[]>>((acc, s: Record<string, unknown>) => {
    const wfId = s.workflow_id as string
    if (!acc[wfId]) acc[wfId] = []
    acc[wfId].push({
      team: s.team as string,
      action: s.action as string,
      status: (s.status as string) as 'completed' | 'active' | 'pending',
      time: s.time_ago as string,
    })
    return acc
  }, {})
  return (wfData || []).map((w: Record<string, unknown>) => ({
    id: String(w.id),
    name: String(w.name),
    trigger: String(w.trigger),
    triggerType: (w.trigger_type as string) as Workflow['triggerType'],
    status: (w.status as string) as Workflow['status'],
    lastTriggered: w.last_triggered as string,
    timesRun: Number(w.times_run) ?? 0,
    steps: (stepsByWf[w.id as string] || []).sort((a, b) => (a.team > b.team ? 1 : -1)),
  }))
}

export async function fetchDropsFromSupabase(): Promise<Drop[]> {
  if (!supabase) return []
  const { data: dropData } = await supabase.from('product_drops').select('*').order('release_date', { ascending: true })
  const { data: prodData } = await supabase.from('drop_products').select('*')
  const { data: prodTaskData } = await supabase.from('drop_production_tasks').select('*')
  const { data: checklistData } = await supabase.from('drop_checklist').select('*')

  const productsByDrop = (prodData || []).reduce<Record<string, Drop['products']>>((acc, p: Record<string, unknown>) => {
    const dropId = p.drop_id as string
    if (!acc[dropId]) acc[dropId] = []
    acc[dropId].push({
      name: p.name as string,
      sku: p.sku as string,
      price: p.price as string,
      stock: Number(p.stock) ?? 0,
    })
    return acc
  }, {})

  const productionByDrop = (prodTaskData || []).reduce<Record<string, Drop['production']>>((acc, p: Record<string, unknown>) => {
    const dropId = p.drop_id as string
    if (!acc[dropId]) acc[dropId] = []
    acc[dropId].push({
      task: p.task as string,
      progress: Number(p.progress) ?? 0,
      status: (p.status as string) ?? 'pending',
    })
    return acc
  }, {})

  const checklistByDrop = (checklistData || []).reduce<Record<string, Drop['checklist']>>((acc, c: Record<string, unknown>) => {
    const dropId = c.drop_id as string
    if (!acc[dropId]) acc[dropId] = []
    acc[dropId].push({
      item: c.item as string,
      done: Boolean(c.done),
    })
    return acc
  }, {})

  return (dropData || []).map((d: Record<string, unknown>) => ({
    id: String(d.id),
    name: String(d.name),
    brand: (d.brand_name as string) ?? '',
    brandId: d.brand_id as string,
    brandColor: (d.brand_color as string) ?? '#3b82f6',
    releaseDate: d.release_date as string,
    dropType: (d.drop_type as string) as Drop['dropType'],
    status: (d.status as string) as Drop['status'],
    description: (d.description as string) ?? '',
    products: productsByDrop[d.id as string] ?? [],
    production: productionByDrop[d.id as string] ?? [],
    marketing: [],
    media: [],
    checklist: checklistByDrop[d.id as string] ?? [],
    liveMetrics: (d.live_sales as number) != null ? {
      sales: Number(d.live_sales) ?? 0,
      revenue: (d.live_revenue as string) ?? '$0',
      traffic: (d.live_traffic as string) ?? '0',
      conversion: (d.live_conversion as string) ?? '0%',
      stockRemaining: Number(d.live_stock_remaining) ?? 0,
    } : undefined,
  }))
}

export async function persistWorkflow(w: Workflow) {
  if (!supabase) return
  await upsertTable('workflows', {
    id: w.id,
    name: w.name,
    trigger: w.trigger,
    trigger_type: w.triggerType,
    status: w.status,
    last_triggered: w.lastTriggered ?? null,
    times_run: w.timesRun ?? 0,
  })
  await supabase.from('workflow_steps').delete().eq('workflow_id', w.id)
  for (let i = 0; i < (w.steps || []).length; i++) {
    const s = w.steps[i]
    await supabase.from('workflow_steps').insert({
      id: `${w.id}_step_${i}`,
      workflow_id: w.id,
      team: s.team,
      action: s.action,
      status: s.status,
      time_ago: s.time ?? null,
      sort_order: i,
    })
  }
}
