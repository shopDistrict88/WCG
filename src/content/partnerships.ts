export interface PartnershipType {
  id: string
  name: string
  description: string
}

export const partnershipsIntro = {
  headline: 'Partnerships.',
  lead: 'WCG works with people and organizations where there is a genuine reason to build together.',
  body: [
    'Wilson Collective Group is primarily focused on building and operating its own ventures. Partnerships are selective. They exist when both sides have something real to make, not when a meeting would only produce a logo or a one-off deliverable.',
    'Current client partnerships include Divergent Studios (fashion) and Behind The Frame Photos (photography web development). These are presented as client work, not as WCG-owned ventures.',
  ],
}

export const partnershipTypes: PartnershipType[] = [
  {
    id: 'brand',
    name: 'Brand Partnerships',
    description: 'Shared identity, product, or campaign work when the brands actually belong next to each other.',
  },
  {
    id: 'athlete',
    name: 'Athlete Partnerships',
    description: 'Conversations around WCG Sports, athlete development, and the systems being built around competition. Not recruiting. Not scholarships. Not current event registration.',
  },
  {
    id: 'artist',
    name: 'Artist Partnerships',
    description: 'Work with musicians and performers through WCG Entertainment and Offstage Office. The artist programme is invitation only.',
  },
  {
    id: 'creator',
    name: 'Creator Partnerships',
    description: 'Projects with photographers, filmmakers, and independent creators when the work has a place inside a WCG venture or division.',
  },
  {
    id: 'technology',
    name: 'Technology Partnerships',
    description: 'Software, infrastructure, and product collaboration for platforms WCG is actually building.',
  },
  {
    id: 'sports',
    name: 'Sports Partnerships',
    description: 'Formats, events, media, venues, and sports culture. WCG Sports is in development. No events are scheduled.',
  },
  {
    id: 'entertainment',
    name: 'Entertainment Partnerships',
    description: 'Music, media, live work, and original projects that fit WCG Entertainment rather than a generic creative-services brief.',
  },
  {
    id: 'investment',
    name: 'Investment Opportunities',
    description: 'WCG is not a venture capital fund and does not advertise capital raises here. Serious conversations about the company can start through Contact.',
  },
  {
    id: 'venture',
    name: 'Venture Partnerships',
    description: 'Building a company together: structure, identity, product, and operations, not a one-time design package.',
  },
  {
    id: 'strategic',
    name: 'Strategic Partnerships',
    description: 'Longer relationships with organizations whose work overlaps WCG industries in a specific, named way.',
  },
]
