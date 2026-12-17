/**
 * Industries WCG builds across.
 *
 * Status labels are honest. A listed industry is a field WCG is in, entering,
 * or studying. It is not a claim that every field is fully operating.
 */
import type { BuildStatus } from './build-status'

export interface Industry {
  id: string
  number: string
  name: string
  description: string
  href?: string
  badge?: string
  status?: BuildStatus
  cta?: string
}

export const industries: Industry[] = [
  {
    id: 'sports',
    number: '01',
    name: 'Sports',
    description:
      'Competition, athletes, events, media, and sports culture. Beginning with 3v3 basketball, 5v5 soccer, and 7v7 football. No events are scheduled.',
    href: '/sports',
    badge: 'In Development',
    status: 'in-development',
    cta: 'WCG Sports',
  },
  {
    id: 'entertainment',
    number: '02',
    name: 'Entertainment',
    description:
      'Music, artists, creators, media, events, and original projects. Connected to Offstage Office, WCG Studios, fashion, and sports entertainment.',
    href: '/entertainment',
    badge: 'In Development',
    status: 'in-development',
    cta: 'WCG Entertainment',
  },
  {
    id: 'housing',
    number: '03',
    name: 'Housing',
    description:
      'Digital experiences and technology for residential communities, beginning with WCG Living Studio services that are available now.',
    href: '/living',
    badge: 'Active',
    status: 'active',
    cta: 'WCG Living',
  },
  {
    id: 'fashion',
    number: '04',
    name: 'Fashion',
    description: 'Brands, products, identity, apparel development, and manufacturing coordination.',
    href: '/ventures?category=fashion',
    badge: 'Active',
    status: 'active',
  },
  {
    id: 'technology',
    number: '05',
    name: 'Technology',
    description: 'Platforms, tools, digital products, and internal operating systems.',
    href: '/ventures?category=technology',
    badge: 'In Development',
    status: 'in-development',
  },
  {
    id: 'commerce',
    number: '06',
    name: 'Commerce',
    description: 'Marketplaces, product sales, and the systems that move goods to customers.',
    href: '/ventures?category=commerce',
    badge: 'In Development',
    status: 'in-development',
  },
  {
    id: 'media',
    number: '07',
    name: 'Media',
    description: 'Photography, video, storytelling, and documentation around ventures, sports, and entertainment.',
    href: '/industries#media',
    badge: 'Exploring',
    status: 'exploring',
  },
  {
    id: 'culture',
    number: '08',
    name: 'Culture',
    description: 'Community, creative platforms, and cultural projects that sit beside the commercial work.',
    href: '/ventures?category=culture',
    badge: 'Exploring',
    status: 'exploring',
  },
  {
    id: 'manufacturing',
    number: '09',
    name: 'Manufacturing',
    description: 'Sourcing, sampling, and production coordination. WCG does not own factories.',
    href: '/capabilities#manufacturing',
    badge: 'Exploring',
    status: 'exploring',
  },
  {
    id: 'photography',
    number: '10',
    name: 'Photography',
    description: 'Visual documentation for ventures, products, properties, and cultural work.',
    href: '/capabilities#media',
    badge: 'Exploring',
    status: 'exploring',
  },
  {
    id: 'services',
    number: '11',
    name: 'Services',
    description: 'Selective studio work, including WCG Living Studio and Offstage Office, when it fits the larger company.',
    href: '/partnerships',
    badge: 'In Production',
    status: 'in-production',
  },
]
