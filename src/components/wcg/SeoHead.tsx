import { useEffect } from 'react'
import {
  seoConfig,
  absoluteUrl,
  formatTitle,
  escapeJsonLd,
  isIndexableDeployment,
} from '../../seo/config'

export interface SeoHeadProps {
  title: string
  description: string
  path?: string
  type?: 'website' | 'article'
  image?: string
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
  noIndex?: boolean
  noFollow?: boolean
  titleAsIs?: boolean
  publishedTime?: string
  modifiedTime?: string
  author?: string
  jsonLd?: object | object[]
}

const OG_WIDTH = 1200
const OG_HEIGHT = 630

function upsertMeta(name: string, content: string, property = false) {
  const attr = property ? 'property' : 'name'
  let el = document.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string, attrs: Record<string, string> = {}) {
  const selector = Object.entries(attrs)
    .map(([k, v]) => `[${k}="${v}"]`)
    .join('')
  let el = document.querySelector(`link[rel="${rel}"]${selector}`) as HTMLLinkElement | null
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
    document.head.appendChild(el)
  }
  el.href = href
}

function normalizeJsonLd(data: object | object[]) {
  const items = Array.isArray(data) ? data : [data]
  if (items.length === 1) return items[0]
  return {
    '@context': 'https://schema.org',
    '@graph': items.map((item) => {
      const rest = { ...(item as Record<string, unknown>) }
      delete rest['@context']
      return rest
    }),
  }
}

function upsertJsonLd(data: object | object[]) {
  const id = 'wcg-json-ld'
  document.getElementById(id)?.remove()
  const script = document.createElement('script')
  script.id = id
  script.type = 'application/ld+json'
  script.textContent = escapeJsonLd(normalizeJsonLd(data))
  document.head.appendChild(script)
}

export default function SeoHead({
  title,
  description,
  path = '',
  type = 'website',
  image = seoConfig.defaultOgImage,
  imageAlt = seoConfig.defaultOgImageAlt,
  imageWidth = OG_WIDTH,
  imageHeight = OG_HEIGHT,
  noIndex = false,
  noFollow = false,
  titleAsIs = false,
  publishedTime,
  modifiedTime,
  author,
  jsonLd,
}: SeoHeadProps) {
  const fullTitle = formatTitle(title, titleAsIs)
  const canonical = absoluteUrl(path)
  const imageUrl = image.startsWith('http') ? image : absoluteUrl(image)
  const forceNoIndex = noIndex || !isIndexableDeployment()
  const robots = [
    forceNoIndex ? 'noindex' : 'index',
    noFollow ? 'nofollow' : 'follow',
    'max-image-preview:large',
  ].join(', ')

  useEffect(() => {
    document.title = fullTitle
    document.documentElement.lang = seoConfig.language

    upsertMeta('description', description)
    upsertMeta('robots', robots)
    upsertMeta('theme-color', seoConfig.themeColor)
    upsertMeta('og:title', fullTitle, true)
    upsertMeta('og:description', description, true)
    upsertMeta('og:type', type, true)
    upsertMeta('og:url', canonical, true)
    upsertMeta('og:site_name', seoConfig.siteName, true)
    upsertMeta('og:image', imageUrl, true)
    upsertMeta('og:image:width', String(imageWidth), true)
    upsertMeta('og:image:height', String(imageHeight), true)
    upsertMeta('og:image:alt', imageAlt, true)
    upsertMeta('og:locale', seoConfig.locale, true)
    upsertMeta('twitter:card', 'summary_large_image')
    upsertMeta('twitter:title', fullTitle)
    upsertMeta('twitter:description', description)
    upsertMeta('twitter:image', imageUrl)
    upsertMeta('twitter:image:alt', imageAlt)

    if (type === 'article') {
      if (publishedTime) upsertMeta('article:published_time', publishedTime, true)
      if (modifiedTime) upsertMeta('article:modified_time', modifiedTime, true)
      if (author) upsertMeta('article:author', author, true)
    }

    if (seoConfig.googleSiteVerification) {
      upsertMeta('google-site-verification', seoConfig.googleSiteVerification)
    }

    upsertLink('canonical', canonical)
    upsertLink('alternate', absoluteUrl(seoConfig.feedPath), {
      type: 'application/rss+xml',
      title: 'WCG Journal',
    })
    upsertLink('manifest', '/site.webmanifest')

    if (jsonLd) {
      upsertJsonLd(jsonLd)
    } else {
      document.getElementById('wcg-json-ld')?.remove()
    }
  }, [
    fullTitle,
    description,
    canonical,
    type,
    imageUrl,
    imageAlt,
    imageWidth,
    imageHeight,
    robots,
    publishedTime,
    modifiedTime,
    author,
    jsonLd,
  ])

  return null
}
