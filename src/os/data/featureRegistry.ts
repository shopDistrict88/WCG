import type { Feature } from '../components/FeatureShowcase'
import {
  COMMAND_CENTER_FEATURES,
  CLIENTS_CRM_FEATURES,
  ORDERS_FEATURES,
  INVOICING_FEATURES,
  FULFILLMENT_FEATURES,
  MISSION_CONTROL_FEATURES,
  BRANDS_FEATURES,
  EXPANSION_FEATURES,
  PROJECTS_FEATURES,
  TASKS_FEATURES,
  IDEA_MANAGEMENT_FEATURES,
  CREATIVE_DECISIONS_FEATURES,
  BRAND_IDENTITY_FEATURES,
  RISK_CULTURE_FEATURES,
  PRODUCT_INTELLIGENCE_FEATURES,
  QUALITY_ETHICS_FEATURES,
  EDUCATION_PLAYBOOKS_FEATURES,
  SERVICES_MARKETPLACE_FEATURES,
  INSPIRATION_FEATURES,
  NOTES_FEATURES,
  COLLABORATION_HUB_FEATURES,
  MEDIA_VAULT_FEATURES,
  SETTINGS_FEATURES,
  CREATIVE_STUDIO_FEATURES,
  BATTLE_MODE_FEATURES,
  CAMPAIGNS_FEATURES,
  PRODUCT_DROPS_FEATURES,
  PHOTOSHOOTS_FEATURES,
  TEAM_FEATURES,
  MODERATION_FEATURES,
  IDEA_LAB_FEATURES,
  KNOWLEDGE_BASE_FEATURES,
  WORKFLOWS_FEATURES,
  COMPANY_MAP_FEATURES,
  BRAND_EVOLUTION_FEATURES,
  ROLE_WORKSPACES_FEATURES,
  INTELLIGENCE_CENTER_FEATURES,
  ANALYTICS_FEATURES,
  CEO_PANEL_FEATURES,
} from './pageFeatures'
import { BRANDS_FEATURE_CATEGORIES } from './brandsPageFeatures'

export type FeatureEntry = {
  feature: Feature
  appRoute: string
  /** For add-type features: open modal on the target page */
  openModal?: boolean
}

const registry: Record<string, FeatureEntry> = {}

function register(
  category: string,
  features: Feature[],
  opts?: { modalIds?: string[]; appRouteOverrides?: Record<string, string> }
) {
  const modalIds = opts?.modalIds ?? []
  const overrides = opts?.appRouteOverrides ?? {}
  features.forEach((f) => {
    const key = `${category}-${f.id}`
    const appRoute = overrides[f.id] ?? f.to ?? '/os'
    registry[key] = {
      feature: f,
      appRoute,
      openModal: modalIds.includes(f.id),
    }
  })
}

// Register all feature arrays with their categories
register('command-center', COMMAND_CENTER_FEATURES)
register('crm', CLIENTS_CRM_FEATURES, {
  modalIds: ['add-client'],
  appRouteOverrides: { 'add-client': '/os/operations/clients' },
})
register('orders', ORDERS_FEATURES, {
  modalIds: ['new-order'],
  appRouteOverrides: { 'new-order': '/os/operations/orders' },
})
register('invoicing', INVOICING_FEATURES, {
  modalIds: ['create-invoice'],
  appRouteOverrides: { 'create-invoice': '/os/operations/invoicing' },
})
register('fulfillment', FULFILLMENT_FEATURES)
register('dashboard', MISSION_CONTROL_FEATURES)
register('brands', BRANDS_FEATURES)
register('expansion', EXPANSION_FEATURES, {
  modalIds: ['new-brand'],
  appRouteOverrides: { 'new-brand': '/os/brands?tab=expansion' },
})
register('projects', PROJECTS_FEATURES, {
  modalIds: ['new-project'],
  appRouteOverrides: { 'new-project': '/os/projects' },
})
register('tasks', TASKS_FEATURES, {
  modalIds: ['add-task'],
  appRouteOverrides: { 'add-task': '/os/tasks' },
})
register('idea-management', IDEA_MANAGEMENT_FEATURES, {
  modalIds: ['quick-capture'],
  appRouteOverrides: { 'quick-capture': '/os/ideas' },
})
register('creative-decisions', CREATIVE_DECISIONS_FEATURES, {
  modalIds: ['new-brief'],
  appRouteOverrides: { 'new-brief': '/os/creative?tab=decisions' },
})
register('brand-identity', BRAND_IDENTITY_FEATURES, {
  modalIds: ['dna-profile'],
  appRouteOverrides: { 'dna-profile': '/os/brands?tab=identity' },
})
register('risk', RISK_CULTURE_FEATURES, { modalIds: ['log-risk'] })
register('products', PRODUCT_INTELLIGENCE_FEATURES, { modalIds: ['add-product'] })
register('quality', QUALITY_ETHICS_FEATURES, { modalIds: ['issue-report'] })
register('education', EDUCATION_PLAYBOOKS_FEATURES, {
  modalIds: ['new-course'],
  appRouteOverrides: { 'new-course': '/os/systems/academy' },
})
register('services', SERVICES_MARKETPLACE_FEATURES, {
  modalIds: ['add-service'],
  appRouteOverrides: { 'add-service': '/os/systems/services' },
})
register('inspiration', INSPIRATION_FEATURES, {
  modalIds: ['save'],
  appRouteOverrides: { save: '/os/creative?tab=inspiration' },
})
register('notes', NOTES_FEATURES, {
  modalIds: ['new-note'],
  appRouteOverrides: { 'new-note': '/os/wiki?tab=notes' },
})
register('messages', COLLABORATION_HUB_FEATURES, {
  modalIds: ['new-channel'],
  appRouteOverrides: { 'new-channel': '/os/messages' },
})
register('vault', MEDIA_VAULT_FEATURES, {
  modalIds: ['upload'],
  appRouteOverrides: { upload: '/os/creative?tab=vault' },
})
register('settings', SETTINGS_FEATURES)
register('creative', CREATIVE_STUDIO_FEATURES, {
  modalIds: ['upload-design'],
  appRouteOverrides: { 'upload-design': '/os/creative' },
})
register('battles', BATTLE_MODE_FEATURES, {
  modalIds: ['battle'],
  appRouteOverrides: { battle: '/os/battles' },
})
register('campaigns', CAMPAIGNS_FEATURES, {
  modalIds: ['new-campaign'],
  appRouteOverrides: { 'new-campaign': '/os/campaigns' },
})
register('drops', PRODUCT_DROPS_FEATURES, {
  modalIds: ['launch'],
  appRouteOverrides: { launch: '/os/drops' },
})
register('photoshoots', PHOTOSHOOTS_FEATURES, {
  modalIds: ['schedule-shoot'],
  appRouteOverrides: { 'schedule-shoot': '/os/photoshoots' },
})
register('team', TEAM_FEATURES)
register('moderation', MODERATION_FEATURES)
register('ideas', IDEA_LAB_FEATURES, {
  modalIds: ['submit-idea'],
  appRouteOverrides: { 'submit-idea': '/os/ideas' },
})
register('wiki', KNOWLEDGE_BASE_FEATURES, {
  modalIds: ['new-article'],
  appRouteOverrides: { 'new-article': '/os/wiki' },
})
register('workflows', WORKFLOWS_FEATURES, {
  modalIds: ['new-workflow'],
  appRouteOverrides: { 'new-workflow': '/os/workflows' },
})
register('map', COMPANY_MAP_FEATURES, {
  appRouteOverrides: { 'map-view': '/os/map' },
})
register('timeline', BRAND_EVOLUTION_FEATURES)
register('workspaces', ROLE_WORKSPACES_FEATURES)
register('intelligence', INTELLIGENCE_CENTER_FEATURES, {
  appRouteOverrides: { dashboard: '/os/intelligence' },
})
register('analytics', ANALYTICS_FEATURES)
register('admin', CEO_PANEL_FEATURES, {
  modalIds: ['add-brand', 'add-project', 'invite', 'launch-campaign'],
})

// Brands categories - use index to avoid slug collisions
BRANDS_FEATURE_CATEGORIES.forEach((cat, idx) => {
  const slug = cat.title
    .toLowerCase()
    .replace(/[^a-z0-9\s+]/g, '')
    .replace(/\s*\+\s*/g, '-')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 40)
  register(`brands-${slug || `cat-${idx}`}`, cat.features)
})

export function getFeatureEntry(category: string, featureId: string): FeatureEntry | null {
  const key = `${category}-${featureId}`
  return registry[key] ?? null
}

export function getFeaturePagePath(category: string, featureId: string): string {
  return `/os/feature/${category}/${featureId}`
}

/** Get category slug for Brands feature categories (must match registry keys) */
export function getBrandsCategorySlug(catTitle: string, index?: number): string {
  const slug = catTitle
    .toLowerCase()
    .replace(/[^a-z0-9\s+]/g, '')
    .replace(/\s*\+\s*/g, '-')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 40)
  return `brands-${slug || (index !== undefined ? `cat-${index}` : 'default')}`
}
