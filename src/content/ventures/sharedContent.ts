import type { VentureFeatureGroup, VentureModule } from '../types'

export const district88ProductAreas: VentureFeatureGroup[] = [
  { title: 'District', description: 'Central home or personalized cultural feed.', items: ['Personalized feed', 'Cultural home base'] },
  { title: 'Explore', description: 'Discovery across products, creators, collections, stories, communities and trends.', items: ['Product discovery', 'Creator discovery', 'Trend signals'] },
  { title: 'Clips', description: 'Short-form cultural and product-focused media.', items: ['Short video', 'Product-focused media'] },
  { title: 'Drops', description: 'Upcoming launches, releases, raffles, collaborations and limited products.', items: ['Release calendar', 'Raffles', 'Collaborations'] },
  { title: 'Market', description: 'The authenticated buying and selling environment.', items: ['Listings', 'Offers', 'Buy now', 'Cart', 'Authentication workflow'] },
  { title: 'Culture', description: 'Editorial stories, interviews, photography, music, fashion, art and cultural reporting.', items: ['Editorial', 'Interviews', 'Cultural reporting'] },
  { title: 'Community', description: 'Groups, conversations, local scenes, interests and user participation.', items: ['Groups', 'Community hubs', 'Local scenes'] },
  { title: 'Sell', description: 'Seller onboarding, listing tools, inventory management and sales workflows.', items: ['Onboarding', 'Listing tools', 'Inventory'] },
  { title: 'Learn', description: 'Education around sneakers, collecting, authentication, fashion, selling and creative culture.', items: ['Authentication education', 'Selling guides', 'Cultural education'] },
  { title: 'Sole Mates', description: 'Social discovery for friendships, creative connections and business relationships built around shared interests: not presented as a joke feature.', items: ['Interest-based discovery', 'Creative connections', 'Business networking'] },
  { title: 'Vault', description: 'Collections, archives, saved products, personal history or culturally important items.', items: ['Personal collections', 'Saved items', 'Archive'] },
  { title: 'Radar', description: 'Trend discovery, market movement, releases and cultural signals.', items: ['Market signals', 'Release tracking', 'Trend analysis'] },
  { title: 'Lab', description: 'Experiments, customization, product concepts, creative tools and future platform features.', items: ['Experiments', 'Customization', 'Future features'] },
  { title: 'Heart', description: 'Social impact, community support, causes and human-centered initiatives.', items: ['Community support', 'Causes', 'Impact initiatives'] },
  { title: 'Grow', description: 'Creator development, seller education, brand resources and business tools.', items: ['Seller education', 'Creator tools', 'Brand resources'] },
]

export const district88MarketplaceSystem: VentureFeatureGroup[] = [
  {
    title: 'Commerce Core',
    items: [
      'Buyer and seller accounts',
      'Seller profiles and storefronts',
      'Listings with condition, sizing, pricing',
      'Offers and buy-now options',
      'Shopping cart, watchlists, favorites',
      'Seller ratings and reviews',
      'Verified sellers and fraud monitoring',
      'Product verification and authentication records',
      'Order tracking and shipping workflows',
      'Payout management and seller analytics',
      'Customer support',
    ],
  },
  {
    title: 'Planned Fulfillment Model',
    description: 'Planning information: not presented as legally or operationally final.',
    items: [
      'Seller lists an item',
      'Buyer completes purchase',
      'Seller receives prepaid shipping label',
      'Seller ships to District88 authentication location',
      'Product inspected and approved',
      'Approved products receive District88 verification and packaging',
      'Product shipped to buyer',
      'Funds released based on completed delivery workflow',
    ],
  },
]

export const district88SellerTiers: VentureFeatureGroup[] = [
  {
    title: 'Standard Seller',
    description: 'Planning information: not guaranteed public pricing.',
    items: ['No monthly subscription', '~15% seller fee', 'Public profile, listings, reviews, followers', 'Basic seller analytics'],
  },
  {
    title: 'Storefront Pro',
    description: 'Planning information.',
    items: ['~$14.99/month', '~12% seller fee', 'Branded storefront, featured products, collections', 'Store activity feed, Power Score, basic page-building'],
  },
  {
    title: 'Brand Mode',
    description: 'Planning information.',
    items: ['~$49.99/month', '~8% seller fee', 'Expanded storefront builder, product drops, memberships', 'Email/SMS tools, team accounts, ambassador systems, events'],
  },
  {
    title: 'Brand Operations Enterprise',
    description: 'Planning information.',
    items: ['~$99.99/month', '~7% seller fee', 'Advanced page builder, CRM, order pipeline', 'Inventory, SKU management, fulfillment support', 'Marketing center, multi-brand management'],
  },
]

export const district88SocialSystem: VentureFeatureGroup[] = [
  {
    title: 'Profiles & Identity',
    items: ['User handles', 'Bios', 'Locations', 'Profile images', 'Interests', 'Favorites', 'Personal goals'],
  },
  {
    title: 'Social Layer',
    items: ['Posts', 'Likes', 'Comments', 'Hashtags', 'Stories', 'Direct messages', 'Follow systems', 'Notifications'],
  },
  {
    title: 'Community Layer',
    items: ['Groups', 'Community hubs', 'Seller communities', 'Creator profiles', 'Events', 'Social discovery', 'Reputation systems'],
  },
]

export const wcgHqModules: VentureModule[] = [
  { name: 'Brand Builder', description: 'Structured environment for brand ideas, positioning, naming, voice, visual direction, audience, competitive analysis, and brand documents.', capabilities: ['Brand ideas', 'Positioning', 'Naming', 'Voice', 'Visual direction', 'Audience', 'Competitive analysis', 'Product direction', 'Brand documents'] },
  { name: 'Content Studio', description: 'Workspace for content ideas, captions, scripts, campaigns, social assets, approvals, scheduling, and performance review.', capabilities: ['Content ideas', 'Captions', 'Scripts', 'Campaigns', 'Social assets', 'Approvals', 'Scheduling', 'Performance review'] },
  { name: 'Projects', description: 'Central project management for tasks, owners, timelines, priorities, and progress.', capabilities: ['Tasks', 'Owners', 'Timelines', 'Priorities', 'Progress tracking'] },
  { name: 'Launch Lab', description: 'Coordinate product launches, website releases, campaigns, checklists, dates, dependencies, and post-launch review.', capabilities: ['Product launches', 'Website releases', 'Campaigns', 'Checklists', 'Launch readiness', 'Post-launch review'] },
  { name: 'Commerce Lite', description: 'Lightweight commerce view for orders, products, inventory, revenue, fulfillment, customer issues, and payouts.', capabilities: ['Orders', 'Products', 'Inventory', 'Revenue', 'Fulfillment', 'Customer issues', 'Payouts'] },
  { name: 'Funding and Support', description: 'Budgets, funding needs, financial support, applications, and venture-resource planning.', capabilities: ['Budgets', 'Funding needs', 'Applications', 'Resource planning'] },
  { name: 'Business Management', description: 'Company records, legal information, expenses, systems, and responsibilities.', capabilities: ['Company records', 'Legal info', 'Expenses', 'Systems', 'Responsibilities'] },
  { name: 'Growth Experiments', description: 'Test ideas, document hypotheses, track outcomes, and decide what to continue.', capabilities: ['Hypothesis testing', 'Outcome tracking', 'Decision records'] },
  { name: 'Personal Brand', description: 'Manage Devin\'s public content, profile, opportunities, and communication.', capabilities: ['Public content', 'Profile', 'Opportunities', 'Communication'] },
  { name: 'Community', description: 'Organize members, customers, creators, ambassadors, or venture-specific communities.', capabilities: ['Members', 'Customers', 'Creators', 'Ambassadors'] },
  { name: 'Ideas and Inspiration', description: 'Structured idea archive for future products, companies, campaigns, and references.', capabilities: ['Product ideas', 'Company concepts', 'Campaign references'] },
  { name: 'Fashion Lab', description: 'Product development for garments, collections, mockups, fabrics, colors, suppliers, samples, revisions, and costing.', capabilities: ['Garments', 'Collections', 'Mockups', 'Fabrics', 'Samples', 'Revisions', 'Costing'] },
  { name: 'Tech Pack System', description: 'Garment specifications, construction notes, measurements, and manufacturer-ready documentation.', capabilities: ['Specifications', 'Construction notes', 'Measurements', 'Manufacturer docs'] },
  { name: 'Drop Planner', description: 'Fashion launch tool for collections, products, samples, campaigns, production, and release timing.', capabilities: ['Collection planning', 'Sample tracking', 'Production timing', 'Release coordination'] },
  { name: 'Social Media Command Center', description: 'Unified environment for content planning, account management, performance, scheduling, and response workflows.', capabilities: ['Content planning', 'Account management', 'Performance', 'Scheduling', 'Response workflows'] },
]

export const willaArchitectureAreas: VentureFeatureGroup[] = [
  { title: 'Knowledge Layer', items: ['Company knowledge', 'Venture context', 'Document memory', 'Operational memory'] },
  { title: 'Permission System', items: ['Approval workflows', 'Communication controls', 'Action permissions', 'Audit history'] },
  { title: 'Business Integrations', items: ['WCG HQ OS connection', 'Analytics review', 'Social performance', 'Website statistics'] },
  { title: 'Development Interface', items: ['Cursor integration concept', 'Development instructions', 'Deployment workflow support'] },
  { title: 'Operations', items: ['Scheduling', 'Task tracking', 'Deadline monitoring', 'Project progress review', 'Risk identification'] },
]

export const lastExitFeatures: VentureFeatureGroup[] = [
  {
    title: 'Crew Profiles',
    items: ['Name, logo, description, location', 'Members, vehicles, photos, history', 'Events, rules, social links, roles'],
  },
  {
    title: 'Individual Profiles',
    items: ['Personal information', 'Crew membership', 'Vehicles', 'Driving history', 'Media, events, friends, interests'],
  },
  {
    title: 'Vehicle Garage',
    items: ['Manufacturer and model search', 'Year, trim, color, modifications', 'Images', 'Ownership status', 'Licensed or approved imagery when no user photo exists'],
  },
  {
    title: 'Live Drive Mode',
    description: 'Privacy must be central. Live location is opt-in. Users control visibility.',
    items: ['Real-time location (opt-in)', 'Crew map and route', 'Estimated arrival', 'Member status', 'Optional speed display', 'Stops and regroup points', 'Emergency status', 'Drive history'],
  },
  {
    title: 'Communication & Events',
    items: ['Crew voice rooms', 'Group chat', 'Shared music playlists', 'Meetups, cruises, shows', 'Route planning and attendance'],
  },
  {
    title: 'Drive Recaps',
    items: ['Route summary', 'Distance and duration', 'Stops', 'Photos', 'Shared memories'],
  },
]

export const lastExitSafetyNotes = [
  'Live location must be opt-in with clear user controls',
  'Location must not remain public by default',
  'Voice communication must reduce distraction, not encourage unsafe phone use',
  'The product must not encourage reckless driving or racing on public roads',
  'Safety features must be designed into the concept from the beginning',
]
