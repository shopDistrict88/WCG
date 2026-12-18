/** Equivalent phrases. A match on any term can surface a document tagged with the group. */
export const synonymGroups: string[][] = [
  ['website', 'web design', 'web development', 'website development', 'site', 'business website', 'landing page', 'online presence', 'web developer'],
  ['marketing', 'advertising', 'promotion', 'social media', 'digital marketing', 'brand awareness'],
  ['branding', 'brand', 'brand identity', 'logo', 'visual identity', 'brand design', 'creative direction'],
  ['clothing brand', 'fashion brand', 'streetwear', 'apparel', 'clothing line', 'garment', 'tech pack', 'fashion startup'],
  ['startup', 'business', 'entrepreneur', 'venture studio', 'venture', 'company', 'business idea'],
  ['music', 'artist', 'musician', 'rapper', 'singer', 'producer', 'epk', 'press kit', 'independent artist'],
  ['sports', 'athlete', 'league', 'tournament', 'team'],
  ['software', 'app', 'application', 'platform', 'dashboard', 'automation', 'ai', 'artificial intelligence'],
  ['pricing', 'price', 'cost', 'affordable', 'budget', 'quote', 'estimate', 'rates'],
  ['raleigh', 'cary', 'durham', 'apex', 'morrisville', 'triangle', 'north carolina', 'raleigh nc'],
]

export const stopwords = new Set([
  'a', 'an', 'the', 'to', 'for', 'of', 'in', 'on', 'and', 'or', 'me', 'my', 'i', 'im', 'you', 'your',
  'someone', 'can', 'help', 'need', 'want', 'how', 'much', 'does', 'do', 'with', 'is', 'it', 'we',
  'our', 'please', 'just', 'from', 'that', 'this', 'be', 'am', 'are', 'not', 'into', 'than', 'then', 'its', 'their', 'also', 'what', 'when', 'where', 'who', 'which',
])
