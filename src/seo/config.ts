/** Central SEO configuration for Wilson Collective Group public site. */

export const PRODUCTION_ORIGIN = 'https://wilsoncollectivegroup.com'

function readEnv(key: string): string | undefined {
  try {
    const viteEnv = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env
    if (viteEnv?.[key]) return viteEnv[key]
  } catch {
    /* non-Vite context */
  }
  try {
    // Node/tsx postbuild only: avoid referencing process in browser typecheck
    const nodeProcess = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process
    if (nodeProcess?.env?.[key]) return nodeProcess.env[key]
  } catch {
    /* browser */
  }
  return undefined
}

export const seoConfig = {
  productionUrl: PRODUCTION_ORIGIN,
  siteName: 'Wilson Collective Group',
  legalName: 'Wilson Collective Group LLC',
  alternateName: 'WCG',
  defaultTitle: 'Wilson Collective Group | Independent Venture Studio',
  defaultDescription:
    'Wilson Collective Group is a Raleigh-based venture studio building brands, digital products, cultural platforms, and creative systems from idea through launch.',
  defaultOgImage: '/images/wcg-company-visual.png',
  defaultOgImageAlt: 'Wilson Collective Group office entrance at night, Raleigh, North Carolina',
  logoUrl: '/images/wcg-logo.png',
  foundingDate: '2025-12-16',
  language: 'en-US',
  locale: 'en_US',
  themeColor: '#f7f4ef',
  location: {
    locality: 'Raleigh',
    region: 'NC',
    country: 'US',
    display: 'Raleigh, North Carolina',
  },
  founder: {
    name: 'Devin Wilson',
    jobTitle: 'Founder',
    path: '/founder',
    id: '#devin-wilson',
  },
  googleSiteVerification: readEnv('VITE_GOOGLE_SITE_VERIFICATION'),
  gaMeasurementId: readEnv('VITE_GA_MEASUREMENT_ID'),
  sameAs: ['https://www.instagram.com/wilsoncollectivegroupllc/'] as string[],
  homePath: '/home',
  feedPath: '/feed.xml',
  robots: {
    index: true,
    follow: true,
  },
} as const

/**
 * Canonical site origin for SEO output.
 * Prefer VITE_SITE_URL when set to a real public https origin; otherwise production.
 * Never emits localhost or preview hosts into production SEO artifacts.
 */
export function getSiteOrigin(): string {
  const fromEnv = readEnv('VITE_SITE_URL')?.replace(/\/$/, '')
  if (fromEnv && /^https:\/\//i.test(fromEnv)) {
    try {
      const host = new URL(fromEnv).hostname
      if (host === 'localhost' || host === '127.0.0.1' || host.endsWith('.vercel.app')) {
        return PRODUCTION_ORIGIN
      }
      return fromEnv
    } catch {
      /* fall through */
    }
  }
  return PRODUCTION_ORIGIN
}

/** Preview / non-production hosts must not compete with production indexing. */
export function isIndexableDeployment(): boolean {
  const vercelEnv = readEnv('VITE_VERCEL_ENV') ?? readEnv('VERCEL_ENV')
  if (vercelEnv === 'preview') return false
  if (typeof window !== 'undefined') {
    const host = window.location.hostname
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host.endsWith('.vercel.app') ||
      host.endsWith('.netlify.app')
    ) {
      return false
    }
  }
  return true
}

export function absoluteUrl(path: string, origin = getSiteOrigin()): string {
  const base = origin.replace(/\/$/, '')
  const normalized = path.startsWith('/') ? path : `/${path}`
  const clean = normalized.split('?')[0].split('#')[0]
  if (clean === '/') return `${base}/`
  return `${base}${clean.replace(/\/$/, '')}`
}

export function formatTitle(title: string, asIs = false): string {
  if (asIs || title.includes('|') || title.includes(':') || title.includes('·')) return title
  return `${title} | Wilson Collective Group`
}

export function escapeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
