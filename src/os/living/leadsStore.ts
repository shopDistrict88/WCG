import type { LivingLeadStatus } from '../../content/living/types'

const STORAGE_KEY = 'wcg-living-leads-v1'

export interface LivingLeadRecord {
  id: string
  name: string
  company: string
  email: string
  phone: string
  website: string
  propertyName: string
  propertyLocation: string
  propertyType: string
  projectType: string
  budget: string
  timing: string
  details: string
  status: LivingLeadStatus
  submittedAt: string
  notes?: string
}

type LeadInput = Omit<LivingLeadRecord, 'id'> & { id?: string }

function readLeads(): LivingLeadRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as LivingLeadRecord[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeLeads(leads: LivingLeadRecord[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads))
}

export function getLivingLeads(): LivingLeadRecord[] {
  return readLeads().sort(
    (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime(),
  )
}

export function saveLivingLead(input: LeadInput): LivingLeadRecord {
  const lead: LivingLeadRecord = {
    ...input,
    id: input.id ?? `lead-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  }
  const existing = readLeads()
  writeLeads([lead, ...existing])
  return lead
}

export function updateLivingLeadStatus(id: string, status: LivingLeadStatus, notes?: string) {
  const leads = readLeads()
  const next = leads.map((lead) =>
    lead.id === id ? { ...lead, status, notes: notes ?? lead.notes } : lead,
  )
  writeLeads(next)
  return next
}
