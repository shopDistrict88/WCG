import type { CompanyBelief, OperatingStage } from './types'
import { siteMeta } from './site'

export const companyStatement =
  'Wilson Collective Group is an independent venture studio building companies, products, platforms and creative systems across culture, technology and commerce.'

export const humanStatement =
  'We create the companies we believe should exist, then build the systems required to make them real.'

export const purposeStatement =
  'Wilson Collective Group exists to build companies with enough depth, clarity and operational strength to last. The purpose is to create a repeatable environment where strong ideas can become real companies: not to produce random brands or chase disposable trends.'

export const founderNarrative = [
  'Wilson Collective Group was founded by Devin Wilson. The company grew from working across multiple creative and business projects instead of limiting work to one category: fashion, technology, photography, culture, e-commerce, software, manufacturing, brand development, and community building.',
  'WCG became the structure required to organize those projects, build teams around them, create repeatable systems, manage client work, develop original ventures, and turn scattered ideas into operating businesses. That range is not a lack of focus. The focus is the process of building.',
  'Wilson Collective Group is still growing and actively being built. This website documents that construction: what has been built, what is currently being built, what has been learned, and where the company is going.',
]

export const coreFunctions = [
  {
    name: 'Imagine',
    description: 'Identify opportunities, problems, cultural movements, communities and ideas that deserve deeper exploration.',
  },
  {
    name: 'Build',
    description: 'Develop the strategy, identity, product, software, content, infrastructure and initial operating model.',
  },
  {
    name: 'Launch',
    description: 'Bring the project into the real world through releases, campaigns, platforms, partnerships and customer experiences.',
  },
  {
    name: 'Operate',
    description: 'Create systems for fulfillment, customer support, content, finance, analytics, team coordination, and continuous improvement.',
  },
  {
    name: 'Grow',
    description: 'Strengthen the project over time through better products, expanded capabilities, improved systems, partnerships and new markets.',
  },
]

export const operatingStages: OperatingStage[] = [
  { id: 'research', name: 'Research', description: 'Understanding the problem, audience, and cultural context before committing to direction.' },
  { id: 'positioning', name: 'Positioning', description: 'Defining what the venture is, who it serves, and how it differs from existing options.' },
  { id: 'design', name: 'Design', description: 'Identity, product, experience, and visual systems that give the venture its form.' },
  { id: 'development', name: 'Development', description: 'Building products, software, content, and operational infrastructure.' },
  { id: 'production', name: 'Production', description: 'Sampling, manufacturing, content production, and pre-launch preparation.' },
  { id: 'launch', name: 'Launch', description: 'Releases, campaigns, platform go-live, and initial market entry.' },
  { id: 'operations', name: 'Operations', description: 'Fulfillment, support, content cadence, finance, and team coordination.' },
  { id: 'learning', name: 'Learning', description: 'Documenting results, refining systems, and applying lessons to the next cycle.' },
  { id: 'expansion', name: 'Expansion', description: 'New products, markets, capabilities, and partnerships built on proven foundations.' },
]

export const companyBeliefs: CompanyBelief[] = [
  {
    principle: 'Build what deserves to last.',
    explanation: 'Short-term attention is not a substitute for long-term value.',
  },
  {
    principle: 'Systems preserve ambition.',
    explanation: 'Ideas become companies only when processes can support them.',
  },
  {
    principle: 'Every venture earns its own identity.',
    explanation: 'WCG provides infrastructure, not sameness.',
  },
  {
    principle: 'Operate honestly.',
    explanation: 'Present active businesses as active. Present experiments as experiments.',
  },
  {
    principle: 'Document lessons.',
    explanation: 'Knowledge gained from one venture improves every venture that follows.',
  },
  {
    principle: 'Protect originality.',
    explanation: 'Design should clarify thinking, not hide weak thinking.',
  },
]

export const visionPrinciples = [
  'Build patiently',
  'Operate honestly',
  'Document lessons',
  'Create useful systems',
  'Protect originality',
  'Respect craftsmanship',
  'Develop long-term relationships',
  'Improve through repetition',
  'Separate appearance from substance',
  'Let each venture earn its own identity',
  'Build infrastructure that compounds',
  'Treat failure as information',
]

export const whatWcgIsNot = [
  'A generic creative agency selling design packages',
  'A holding company that acquires existing businesses without building them',
  'A portfolio of unrelated ideas with no connecting infrastructure',
  'A trend-chasing operation launching disposable brands',
]

export const companyBrief = {
  focusAreas: [
    { label: 'Ventures in active development', items: ['District88', 'Kaivin', 'Velvair Studios', 'Last Exit'] },
    { label: 'Divisions in development', items: ['WCG Sports: 3v3 / 5v5 / 7v7', 'WCG Entertainment artist pilot'] },
    { label: 'Products in sampling', items: ['Operation Bloom (Velvair)', 'Kaivin essentials', 'Divergent Studios Nova'] },
    { label: 'Platforms being built', items: ['District88 marketplace systems', 'WCG HQ OS', 'Last Exit crew architecture'] },
    { label: 'Internal systems', items: ['WCG Dashboard modules', 'Willa AI concept', 'Operations workflows'] },
    { label: 'Client partnerships', items: ['Divergent Studios', 'Behind The Frame Photos'] },
    { label: 'Current research', items: ['Ora collectible concept', 'Vesper Novale positioning', 'Aftermidnightstatic experience design'] },
  ],
}

export const founderInfo = {
  name: siteMeta.founder,
  location: siteMeta.location,
  disciplines: [
    'Fashion',
    'Technology',
    'Photography',
    'Culture',
    'Sports',
    'Entertainment',
    'E-commerce',
    'Software',
    'Manufacturing',
    'Brand development',
    'Community building',
  ],
}
