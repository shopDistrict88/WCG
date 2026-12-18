import type { Venture } from '../types'
import { bithxrVenture } from './bithxr'
import { divergentJournalSlugs } from './divergent'
import {
  district88ProductAreas,
  district88MarketplaceSystem,
  district88SellerTiers,
  district88SocialSystem,
  wcgHqModules,
  willaArchitectureAreas,
  lastExitFeatures,
  lastExitSafetyNotes,
} from './sharedContent'

export const ventures: Venture[] = [
  {
    id: 'WCG-V001',
    slug: 'district88',
    name: 'District88',
    shortDescription:
      'A cultural platform where sneakers, fashion, photography, commerce and community exist together: not a marketplace alone.',
    fullDescription:
      'District88 is being developed as a place where people can discover culture, buy and sell authenticated products, build reputations, share content, join communities, and participate in sneaker and creative culture. Commerce is part of participation, not the only reason to visit.',
    classification: 'flagship-venture',
    category: ['culture', 'commerce', 'technology', 'community', 'fashion'],
    status: 'in-development',
    startYear: 2023,
    relationship: 'wcg-flagship',
    currentPhase: 'Active product and platform development',
    featured: true,
    prominence: 'primary',
    pageMode: 'platform',
    identityColor: '#1a1a18',
    keyObjectives: [
      'Build authenticated marketplace with seller tools and buyer protections',
      'Develop community, creator, and social layers beyond transactions',
      'Create a cultural platform where commerce supports participation',
    ],
    capabilitiesUsed: ['venture-development', 'web-design', 'product-development', 'community-development', 'technology', 'launch-strategy', 'creative-direction', 'photography'],
    relatedVentures: ['wcg-hq-os'],
    relatedJournal: ['building-in-public-without-pretending', 'how-district88-became-a-platform-not-a-marketplace'],
    lastUpdated: '2026-08-04',
    visibility: 'public',
    assetStatus: 'partial',
    record: {
      introduction:
        'District88 is a cultural platform being built around sneakers, fashion, photography, art, music, collecting, commerce and community. The marketplace is important, but it is one layer of a much larger platform.',
      whyItExists:
        'Existing sneaker platforms often separate commerce from culture. Some focus almost entirely on buying and selling. Some focus on images and content but lack trustworthy commerce. Some communities are fragmented across group chats, social platforms, marketplaces and event pages. District88 aims to create one connected environment.',
      coreIdea:
        'People should not have to choose between a shopping platform, a cultural publication, a creator community and a social network. District88 is being developed as a district made up of many neighborhoods rather than one storefront.',
      currentDirection:
        'Core marketplace, community, social, seller, and operational systems are being refined. Product areas under development or exploration include District, Explore, Clips, Drops, Market, Culture, Community, Sell, Learn, Sole Mates, Vault, Radar, Lab, Heart, and Grow.',
      productOrPlatform:
        'Users may eventually discover products, buy and sell authenticated items, build seller reputations, follow creators, share content, join communities, learn, collect, attend events, and operate storefronts: all within one platform.',
      wcgRole:
        'District88 is one of WCG\'s defining ventures. It combines product strategy, brand development, software, marketplace operations, community design, content, photography, commerce, logistics, authentication, marketing, and cultural programming. It demonstrates WCG\'s ability to build a complex company rather than only a visual brand.',
      currentStatus:
        'Core marketplace, community, and operational systems are in active development. Many features described in product planning are not yet publicly operational.',
      statusStatement:
        'District88 is currently in active product and platform development. Core marketplace, community and operational systems are still being refined.',
      futureDirection:
        'The long-term opportunity is a cultural platform where commerce, community, and creator participation reinforce each other: not a resale app with a feed attached.',
      developmentRecord: [
        { label: 'Platform architecture defined', note: 'Multi-neighborhood product structure established', date: '2023' },
        { label: 'Marketplace system design', note: 'Authentication workflow and seller tier planning', date: '2024' },
        { label: 'Social and community layer', note: 'Profile, posting, and community hub concepts', date: '2024–2025' },
        { label: 'Operational systems', note: 'Admin, moderation, and fulfillment planning', date: '2025' },
      ],
      milestones: [
        { label: 'Concept initiated', date: '2023', type: 'idea' },
        { label: 'Platform architecture', date: '2024', type: 'prototype' },
        { label: 'Marketplace system design', date: '2024', type: 'prototype' },
        { label: 'Community layer exploration', date: '2025', type: 'prototype' },
      ],
      featureGroups: [
        ...district88ProductAreas,
        ...district88MarketplaceSystem,
        ...district88SellerTiers,
        ...district88SocialSystem,
        {
          title: 'Seller Dashboard (Planned)',
          items: ['Revenue, earnings, payouts, wallet credits', 'Sales charts, product performance, seller score', 'Order and listing management', 'Customer communication'],
        },
        {
          title: 'Admin & Operations (Planned)',
          items: ['Moderation queues', 'Fraud detection', 'Authentication workflows', 'Order monitoring', 'Seller verification', 'Dispute handling', 'Payout controls'],
        },
        {
          title: 'District88 Store Areas',
          items: ['Sneakers', 'Apparel', 'District Archive', 'Collectibles', 'District Originals'],
        },
      ],
    },
  },
  {
    id: 'WCG-I001',
    slug: 'wcg-hq-os',
    name: 'WCG Dashboard / HQ OS',
    shortDescription:
      'Internal operating system for managing Wilson Collective Group and its venture ecosystem.',
    fullDescription:
      'WCG HQ OS is being built because operating multiple brands, clients, products, launches, teams and ideas through random documents and disconnected software is not sustainable.',
    classification: 'internal-platform',
    category: ['business-software', 'technology'],
    status: 'in-development',
    startYear: 2024,
    relationship: 'wcg-internal-platform',
    currentPhase: 'Core modules and data architecture',
    featured: true,
    prominence: 'standard',
    pageMode: 'platform',
    identityColor: '#2d4a6f',
    keyObjectives: [
      'Unify venture operations under one internal system',
      'Build repeatable workflows for launches, content, and product development',
      'Create foundation for potential external productization',
    ],
    capabilitiesUsed: ['business-systems', 'technology', 'web-design'],
    relatedVentures: ['willa', 'district88'],
    lastUpdated: '2026-08-04',
    visibility: 'public',
    assetStatus: 'partial',
    record: {
      introduction: 'WCG Dashboard, also referred to as WCG HQ OS, is the internal operating system being built to manage Wilson Collective Group and its growing venture ecosystem.',
      whyItExists: 'WCG operates across fashion product development, web development, client communication, social media, photography, manufacturing, finance, business planning, launch management, team coordination, content production, e-commerce, research, and idea development. Generic project-management tools do not reflect how a venture studio actually works.',
      coreIdea: 'One central command environment that connects venture-studio workflows instead of scattering them across disconnected tools.',
      currentDirection: 'Core modules for projects, brands, tasks, launches, content, and venture operations are under development.',
      productOrPlatform: 'Intended to become the central command environment for WCG: and potentially a standalone software product for creators or venture studios.',
      wcgRole: 'Built entirely within WCG as internal infrastructure. May eventually support client-facing or external product versions.',
      currentStatus: 'Core modules in development. Not fully operational as a complete platform.',
      statusStatement: 'WCG HQ OS is in active development. Many planned modules exist as concepts or early builds, not as finished products.',
      futureDirection: 'May become the internal operating platform for every WCG venture, a knowledge system for Willa, and potentially a standalone software product.',
      modules: wcgHqModules,
      milestones: [
        { label: 'Concept initiated', date: '2024', type: 'idea' },
        { label: 'Core architecture', date: '2024', type: 'prototype' },
        { label: 'Module development', date: '2025', type: 'prototype' },
      ],
      openQuestions: ['Which modules ship first?', 'External productization timeline?', 'Client-facing version scope?'],
    },
  },
  {
    id: 'WCG-I002',
    slug: 'willa',
    name: 'Willa',
    shortDescription:
      'Planned AI intelligence layer across Wilson Collective Group: an operating partner, not a generic chatbot.',
    fullDescription:
      'Willa is Devin Wilson\'s planned artificial-intelligence assistant and the future intelligence layer behind Wilson Collective Group.',
    classification: 'internal-platform',
    category: ['ai', 'business-software', 'technology'],
    status: 'research',
    startYear: 2025,
    relationship: 'wcg-internal-ai',
    currentPhase: 'Architecture and vision definition',
    featured: false,
    prominence: 'standard',
    pageMode: 'platform',
    identityColor: '#3d3d38',
    keyObjectives: [
      'Define the intelligence layer role across WCG ventures',
      'Reduce distance between ideas and organized execution',
      'Maintain company knowledge with explicit permission controls',
    ],
    capabilitiesUsed: ['technology', 'business-systems'],
    relatedVentures: ['wcg-hq-os'],
    lastUpdated: '2026-08-04',
    visibility: 'public',
    assetStatus: 'missing',
    record: {
      introduction: 'Willa is not being imagined as a public chatbot with a friendly face and a text box. The vision is an assistant that understands Devin\'s businesses, projects, priorities, systems, documents and working style.',
      whyItExists: 'Operating multiple ventures generates information faster than any person can organize manually. Willa is intended to reduce repetitive administrative work while preserving human judgment.',
      coreIdea: 'Reduce the distance between an idea and organized execution: without replacing Devin\'s judgment or sending important communications without controls.',
      currentDirection: 'Architecture, permission systems, and knowledge layer concepts are being researched and defined.',
      productOrPlatform: 'May eventually help with scheduling, content organization, business performance review, venture monitoring, project coordination, development tool integration, document organization, and decision support.',
      wcgRole: 'Built as WCG\'s internal AI platform. Connected conceptually to WCG HQ OS as the intelligence layer above structured company data.',
      currentStatus: 'Long-term internal AI product concept. Planned systems are being researched: not publicly operational.',
      statusStatement: 'Willa is currently a long-term internal AI product concept. Its planned systems are being researched and defined.',
      futureDirection: 'An operating partner with clear permissions: not a fully autonomous agent making unsupervised decisions.',
      featureGroups: willaArchitectureAreas,
      safetyNotes: [
        'Willa should not send important communications without approval controls',
        'Willa should not be presented as fully autonomous',
        'Willa should not replace human judgment on strategic decisions',
      ],
      milestones: [
        { label: 'Concept defined', date: '2025', type: 'idea' },
        { label: 'Architecture research', date: '2025', type: 'prototype' },
      ],
    },
  },
  {
    id: 'WCG-V010',
    slug: 'offstage-office',
    name: 'Offstage Office',
    shortDescription:
      'The back office independent artists should not have to build alone.',
    fullDescription:
      'Offstage Office is an independent artist-services company being developed by Wilson Collective Group. It brings practical creative, digital, and operational support into one accessible place so emerging musicians can spend more energy making music and less trying to build every part of the business alone.',
    classification: 'venture-in-development',
    category: ['creative-services', 'culture'],
    status: 'in-production',
    startYear: 2026,
    relationship: 'wcg-owned',
    currentPhase: 'Service structure, artist website system, and first client workflow',
    featured: true,
    prominence: 'standard',
    pageMode: 'cultural',
    identityColor: '#6b5a45',
    keyObjectives: [
      'Build accessible creative, digital, and operational support for independent artists',
      'Deliver a custom one-page artist website as the first entry offering',
      'Develop repeatable service packages without treating artists like products',
    ],
    capabilitiesUsed: [
      'venture-development',
      'brand-strategy',
      'web-design',
      'creative-direction',
      'launch-strategy',
      'business-systems',
    ],
    relatedJournal: [
      'building-the-office-behind-the-artist',
      'what-artist-first-support-has-to-mean',
    ],
    lastUpdated: '2026-09-03',
    visibility: 'public',
    assetStatus: 'partial',
    record: {
      introduction:
        'Offstage Office is an artist-first support company for independent musicians building without a full team behind them. It brings practical creative, digital, and operational support into one accessible place so artists can spend more of their energy making music and less of it trying to build every part of the business alone. Your art is the front. We help handle what happens offstage.',
      whyItExists:
        'Being independent gives an artist ownership and freedom, but it can also mean carrying every responsibility alone. A great song can still be held back by a missing website, an unclear story, an unorganized rollout, inconsistent presentation, or the absence of a team that knows how to move the work forward. Offstage Office is being built to close that gap without trying to take control away from the artist. Independent should not have to mean unsupported.',
      coreIdea:
        'Independent artists are often expected to be the musician, creative director, content team, web designer, release coordinator, strategist, marketer, and administrator at the same time. Offstage Office sits beside the artist and helps get real work finished: stronger infrastructure, clearer presentation, and more room to focus on the music. It does not promise fame, streams, virality, or guaranteed industry success.',
      currentDirection:
        'The initial service system is being designed around artist positioning and identity, a professional digital home, custom artist websites, music and streaming-link organization, biographies and profile writing, electronic press kit preparation, release planning, rollout organization, content direction, visual consistency, basic career and project organization, and ongoing creative and operational support at higher levels. The accessible entry offering begins at $300 and centers on a custom one-page artist website built around the individual: not dropped into a generic template.',
      productOrPlatform:
        'Offstage Office is a service company, not a consumer app. The first level includes a custom one-page artist website that can introduce the artist, present their identity, feature their music, organize streaming and social links, and create a professional destination for listeners, collaborators, venues, media contacts, and potential partners. Additional service levels are being developed for deeper rollout, brand, content, and ongoing operational support.',
      wcgRole:
        'Offstage Office is a Wilson Collective Group–owned venture. WCG is developing the brand foundation, service structure, artist intake experience, digital systems, package delivery process, creative direction, and first client workflow.',
      currentStatus:
        'Wilson Collective Group is developing the Offstage Office service structure, artist intake experience, digital systems, package delivery process, creative direction, and first client workflow. The focus is on building something that can offer real, repeatable help while still treating every artist like an individual. No public launch date has been announced.',
      statusStatement:
        'Offstage Office is currently in production. Service structure, artist website systems, and client workflow are under active development.',
      futureDirection:
        'Expand from the entry website offering into deeper rollout, brand, content, and ongoing operational support: always collaborative, transparent, and artist-owned. Usefulness before impressiveness. Professional help should not be reserved only for artists who already have industry money.',
      developmentRecord: [
        {
          label: 'Brand foundation',
          note: 'Name, positioning, and artist-first operating principles established',
          date: '2026',
        },
        {
          label: 'Initial service structure',
          note: 'Entry offering and higher-level support packages in development',
          date: '2026',
        },
        {
          label: 'Artist website system',
          note: 'Custom one-page artist site delivery process in development',
          date: '2026',
        },
        {
          label: 'Client workflow',
          note: 'Intake, delivery, and revision process in development',
          date: '2026',
        },
        {
          label: 'Public launch',
          note: 'Not yet announced',
          date: ':',
        },
      ],
      milestones: [
        { label: 'Name and core idea established', date: '2026', type: 'idea' },
        { label: 'Brand foundation', date: '2026', type: 'identity' },
        { label: 'Service structure in development', date: '2026', type: 'prototype' },
        { label: 'Artist website system in development', date: '2026', type: 'website' },
      ],
      featureGroups: [
        {
          title: 'Digital Home',
          description:
            'Custom artist pages that bring music, identity, links, visuals, and important information into one professional destination.',
          items: [
            'Custom one-page artist websites',
            'Story and identity introduction',
            'Music and streaming-link organization',
            'Social and contact routing',
          ],
        },
        {
          title: 'Release Support',
          description:
            'Practical structure for organizing releases, rollout timelines, assets, links, and the work surrounding the music.',
          items: [
            'Release planning',
            'Rollout organization',
            'Asset and link coordination',
            'Timeline structure around drops',
          ],
        },
        {
          title: 'Artist Presentation',
          description:
            'Clear biographies, electronic press materials, identity direction, and a more cohesive public presence.',
          items: [
            'Artist biographies and profiles',
            'Electronic press kit preparation',
            'Identity and positioning direction',
            'Cohesive public presentation',
          ],
        },
        {
          title: 'Creative Systems',
          description:
            'Repeatable content and brand systems that help artists remain consistent without making their work feel manufactured.',
          items: [
            'Content direction',
            'Visual consistency',
            'Repeatable brand systems',
            'Campaign and social structure',
          ],
        },
        {
          title: 'Back-Office Support',
          description:
            'Organization and hands-on assistance for the important work that happens behind a growing artist career.',
          items: [
            'Career and project organization',
            'Practical operational assistance',
            'Ongoing creative support at higher levels',
            'Collaborative, transparent process',
          ],
        },
        {
          title: 'Operating Principles',
          description: 'The decisions that prove artist-first is more than agency language.',
          items: [
            'Artist ownership: the artist remains at the center and retains their voice',
            'Useful before impressive: every service should solve a real problem',
            'Accessible support: professional help should not require industry money',
            'Built with the artist: collaborative, personal, and transparent',
          ],
        },
      ],
      themes: [
        'Independent Artist Services',
        'Artist ownership',
        'Accessible support',
        'Useful before impressive',
      ],
    },
  },
  {
    id: 'WCG-V011',
    slug: 'hour25',
    name: 'Hour25',
    shortDescription: 'Energy for the hour you make yourself.',
    fullDescription:
      'Hour25 is a functional beverage company being developed by Wilson Collective Group for creators, builders, and people still moving after the expected day ends. The day gives you 24. Hour25 is what you make after.',
    classification: 'venture-in-development',
    category: ['consumer-product', 'culture'],
    status: 'in-production',
    startYear: 2026,
    relationship: 'wcg-owned',
    currentPhase: 'Brand foundation, product direction, packaging, and sourcing research',
    featured: true,
    prominence: 'standard',
    pageMode: 'product-concept',
    identityColor: '#1e2a33',
    keyObjectives: [
      'Build a functional beverage brand around intentional personal time',
      'Develop formula, flavor, packaging, and compliance foundations responsibly',
      'Earn the meaning of the name through product experience, not empty claims',
    ],
    capabilitiesUsed: [
      'venture-development',
      'brand-strategy',
      'visual-identity',
      'product-development',
      'manufacturing',
      'launch-strategy',
    ],
    relatedJournal: ['why-the-day-needed-an-hour25', 'a-beverage-has-to-earn-its-place'],
    lastUpdated: '2026-09-03',
    visibility: 'public',
    assetStatus: 'partial',
    record: {
      introduction:
        'Hour25 is a functional beverage company being developed for the people who create time when the schedule says there is none left. It is for the late session, the early start, the second shift, the unfinished idea, and the work someone chooses to keep believing in. The day gives you 24. Hour25 is what you make after.',
      whyItExists:
        'Hour25 is not a literal promise of more time. It represents the hour a person claims for themselves: the space between obligation and ambition. For some people, that hour is used to make music. For others, it becomes a business, a training session, a design, a plan, or the first real step toward a different life. That time deserves a product and identity made for it.',
      coreIdea:
        'Some of the most meaningful work happens in the hour people have to create for themselves: after a shift, after class, after practice, after responsibilities, or before everyone else wakes up. Hour25 connects with creators, founders, students, athletes, night-shift workers, and ambitious people without becoming another aggressive energy-drink stereotype. The message is not work until you break. The message is that intentional effort deserves a brand that recognizes it.',
      currentDirection:
        'Wilson Collective Group is developing Hour25’s brand foundation, product position, initial beverage direction, packaging language, sourcing requirements, and path toward testing. Areas under exploration include formula direction, flavor development, ingredient strategy, packaging, sourcing, compliance, manufacturing feasibility, product positioning, and sampling. No caffeine amount, ingredient list, flavor lineup, nutrition profile, manufacturing partner, retail availability, or release date has been finalized.',
      productOrPlatform:
        'Hour25 is being developed as a consumer beverage brand. The physical product and the brand are being treated with equal seriousness. No release will be announced until the experience behind the name can support the meaning placed on it. There is no shop, no finished can presented as a real product, and no unconfirmed performance claims.',
      wcgRole:
        'Hour25 is a Wilson Collective Group–owned venture. WCG is building the brand system, product direction, packaging language, sourcing and compliance research, and the operational foundation required before any public release.',
      currentStatus:
        'Hour25 is currently in production. Name and core idea are established. Brand strategy, formula and flavor exploration, packaging direction, and sourcing and compliance research are in early development. Public launch is not yet announced.',
      statusStatement:
        'Hour25 is currently in production. Brand, product direction, packaging, and compliance foundations are under active development: not available for purchase.',
      futureDirection:
        'A recognizable beverage experience that earns its place through taste, usefulness, responsible formulation, and a brand people can recognize themselves in. Sampling, feedback, community, partnerships, distribution thinking, and operational systems will come before any public release announcement.',
      developmentRecord: [
        {
          label: 'Name and core idea',
          note: 'Established: the hour people claim for themselves',
          date: '2026',
        },
        {
          label: 'Brand strategy',
          note: 'Voice, visual identity, and cultural position in development',
          date: '2026',
        },
        {
          label: 'Formula and flavor exploration',
          note: 'Early development: no finalized formula or flavors',
          date: '2026',
        },
        {
          label: 'Packaging direction',
          note: 'Early development: visual and container language',
          date: '2026',
        },
        {
          label: 'Sourcing and compliance research',
          note: 'Early development: manufacturing feasibility and labeling standards',
          date: '2026',
        },
        {
          label: 'Public launch',
          note: 'Not yet announced',
          date: ':',
        },
      ],
      milestones: [
        { label: 'Name and core idea established', date: '2026', type: 'idea' },
        { label: 'Brand strategy in development', date: '2026', type: 'identity' },
        { label: 'Formula and flavor exploration', date: '2026', type: 'prototype' },
        { label: 'Packaging direction', date: '2026', type: 'packaging' },
      ],
      modules: [
        {
          name: 'Brand System',
          description:
            'The voice, visual identity, cultural position, and emotional meaning behind Hour25.',
          capabilities: ['Voice', 'Visual identity', 'Cultural position', 'Emotional meaning'],
        },
        {
          name: 'Product Direction',
          description:
            'Exploration of the beverage experience, intended function, formula direction, and responsible product positioning.',
          capabilities: ['Beverage experience', 'Formula direction', 'Responsible positioning'],
        },
        {
          name: 'Taste and Format',
          description:
            'Research into flavor profiles, product format, usability, and the experience people should associate with opening an Hour25.',
          capabilities: ['Flavor research', 'Format exploration', 'Usability'],
        },
        {
          name: 'Packaging',
          description:
            'A container and visual system recognizable enough to feel like part of a person’s desk, studio, gym bag, or creative environment.',
          capabilities: ['Container design', 'Visual system', 'Environment fit'],
        },
        {
          name: 'Sourcing and Compliance',
          description:
            'Research into manufacturing feasibility, suppliers, labeling requirements, testing, and the standards necessary to create a responsible consumer product.',
          capabilities: ['Manufacturing feasibility', 'Suppliers', 'Labeling', 'Testing'],
        },
        {
          name: 'Launch Foundation',
          description:
            'The sampling, feedback, community, partnerships, distribution thinking, and operational systems required before a public release.',
          capabilities: ['Sampling', 'Feedback', 'Partnerships', 'Distribution thinking'],
        },
      ],
      featureGroups: [
        {
          title: 'Who It Is For',
          description:
            'People who claim time for something that matters: without language that says everyone must constantly grind.',
          items: [
            'Creators: music, art, clothing, films, photographs, and ideas after the day is finished',
            'Builders: founders, operators, and self-starters putting something real together',
            'Students: balancing responsibilities while making room for the future they want',
            'Athletes: returning to the work because progress is built through repeated effort',
            'Night and early-shift workers: whose most demanding hours do not always fit the traditional schedule',
          ],
        },
      ],
      safetyNotes: [
        'Hour25 is not being built to celebrate burnout.',
        'It is not a substitute for rest, and it is not another brand telling people that their value depends on how long they can work.',
        'It is being designed around intentional effort: the moments when someone chooses to use their time and energy for something personally meaningful.',
        'No unconfirmed caffeine amounts, ingredient lists, medical claims, “no crash” promises, or athlete-performance claims are published while the product is still in development.',
      ],
      themes: ['Functional Beverage', 'Intentional effort', '25:00', 'Energy with a reason'],
    },
  },
  {
    id: 'WCG-V002',
    slug: 'kaivin',
    name: 'Kaivin',
    shortDescription:
      'Premium everyday garments built on fabric weight, construction, fit, and quiet identity: not loud graphics.',
    fullDescription:
      'Kaivin is a premium clothing label focused on elevated everyday garments with heavyweight materials, refined silhouettes, and understated identity.',
    classification: 'venture-in-development',
    category: ['fashion'],
    status: 'sampling',
    startYear: 2024,
    relationship: 'wcg-owned',
    currentPhase: 'Brand identity, garment standards, and product development',
    featured: true,
    prominence: 'standard',
    pageMode: 'fashion',
    identityColor: '#6b6b66',
    keyObjectives: [
      'Develop premium essentials with substantial materials and refined fit',
      'Build quiet visual identity separate from other WCG fashion ventures',
      'Establish sampling and manufacturing workflow',
    ],
    capabilitiesUsed: ['fashion-development', 'brand-strategy', 'manufacturing', 'creative-direction'],
    relatedVentures: ['velvair-studios', 'vesper-novale', 'bithxr', 'divergent-studios'],
    lastUpdated: '2026-08-04',
    visibility: 'public',
    assetStatus: 'placeholder',
    record: {
      introduction: 'Kaivin is a premium clothing label focused on elevated everyday garments. Value comes from fabric weight, construction, fit, shape, comfort, longevity, restraint, and material quality.',
      whyItExists: 'Most premium casualwear either chases trends with loud branding or sells generic blanks at luxury prices. Kaivin exists to build garments where every product justifies itself through design and construction.',
      coreIdea: 'Permanent everyday clothing: not seasonal trend pieces, not logo-driven hype.',
      currentDirection: 'Product standards, garment direction, brand system, and first release strategy are being developed.',
      productOrPlatform: 'Potential products include heavyweight hoodies, sweatpants, t-shirts, long sleeves, knitwear, outerwear, coordinated sets, and everyday accessories.',
      wcgRole: 'WCG handles brand strategy, product development, sampling coordination, manufacturing communication, and launch preparation.',
      currentStatus: 'Brand and product development: sampling and fit experiments in progress.',
      statusStatement: 'Kaivin is currently developing its product standards, garment direction, brand system and first release strategy.',
      futureDirection: 'A premium essentials brand with a journal-like development record documenting material studies, fit experiments, and manufacturing lessons.',
      fashionComparison: 'Kaivin is casual, substantial, and modern. Velvair Studios is narrative-driven. Vesper Novale is structured and refined. Eternal Consequences may explore stronger graphic territory. BITHXR is the alternative register: imperfection, revelation, and emotionally expressive clothing. Divergent Studios reconsiders familiar garments through experimentation, construction, and exhibitions.',
      collections: [{
        name: 'Core Essentials Direction',
        description: 'Heavyweight garments with relaxed proportions, boxy fits, baggy silhouettes, refined construction, premium ribbing, substantial hand feel, neutral colors, and controlled branding.',
        products: ['Heavyweight hoodies', 'Sweatpants', 'T-shirts', 'Long sleeves', 'Knitwear', 'Outerwear'],
      }],
      milestones: [
        { label: 'Brand direction established', date: '2024', type: 'identity' },
        { label: 'Garment standards defined', date: '2024', type: 'identity' },
        { label: 'Sampling initiated', date: '2025', type: 'sample' },
      ],
      openQuestions: ['First release product selection', 'Manufacturing partner finalization', 'Journal public presence scope'],
    },
  },
  {
    id: 'WCG-V003',
    slug: 'velvair-studios',
    name: 'Velvair Studios',
    shortDescription:
      'Story-driven fashion where every collection functions as a complete creative chapter.',
    fullDescription:
      'Velvair Studios builds collections that tell stories: combining clothing, photography, writing, packaging, objects, campaigns, and digital presentation into one narrative world.',
    classification: 'active-venture',
    category: ['fashion', 'culture'],
    status: 'sampling',
    startYear: 2023,
    relationship: 'wcg-owned',
    currentPhase: 'Operation Bloom collection development',
    featured: true,
    prominence: 'standard',
    pageMode: 'fashion',
    identityColor: '#8b4a6b',
    keyObjectives: [
      'Complete Operation Bloom as a coordinated creative chapter',
      'Establish narrative-driven release process',
      'Develop photography, packaging, and storytelling systems',
    ],
    capabilitiesUsed: ['fashion-development', 'creative-direction', 'photography', 'launch-strategy'],
    relatedVentures: ['kaivin', 'vesper-novale', 'bithxr', 'divergent-studios'],
    lastUpdated: '2026-08-04',
    visibility: 'public',
    assetStatus: 'placeholder',
    record: {
      introduction: 'Velvair Studios is built around the idea that a collection can function like a story. A release should include more than garments: it should combine clothing, photography, writing, packaging, objects, campaigns, locations, color, sound, and digital presentation.',
      whyItExists: 'Fashion releases often treat products, photography, and storytelling as separate deliverables. Velvair treats them as one creative chapter.',
      coreIdea: 'Each collection is a narrative world: not random graphics on generic garments.',
      currentDirection: 'Operation Bloom collection development: garment sampling, campaign coordination, and packaging concepts.',
      productOrPlatform: 'Story-driven apparel collections with coordinated campaigns, photography, packaging, and release experiences.',
      wcgRole: 'WCG develops the full creative world: product, campaign, photography, packaging, and launch.',
      currentStatus: 'Product and collection development: Operation Bloom in sampling phase.',
      statusStatement: 'Velvair Studios is developing Operation Bloom and establishing its narrative-driven release process.',
      futureDirection: 'Each future collection introduces a new story, color system, visual environment, and emotional theme.',
      fashionComparison: 'Velvair is narrative and expressive. Kaivin is restrained premium everyday. Vesper Novale is formal luxury.',
      collections: [{
        name: 'Operation Bloom',
        description: 'Explores growth, recovery, change, beauty emerging from difficult conditions, and the tension between softness and strength.',
        themes: ['Growth', 'Recovery', 'Change', 'Beauty after difficulty', 'Softness and strength'],
        products: [
          'OB-003 After Winter Pants',
          'Hoodies',
          'Unisex shirts',
          'Flower pendants',
          'Bloom journals',
          'Coordinated accessories',
          'Floral detailing',
          'Black and pink color directions',
          'Light blue denim',
          'Baggy silhouettes',
        ],
      }],
      milestones: [
        { label: 'Brand established', date: '2023', type: 'identity' },
        { label: 'Operation Bloom direction', date: '2024', type: 'identity' },
        { label: 'Product sampling', date: '2025', type: 'sample' },
      ],
    },
  },
  {
    id: 'WCG-V004',
    slug: 'vesper-novale',
    name: 'Vesper Novale',
    shortDescription:
      'Luxury menswear and womenswear: mature, composed, precise. Not streetwear.',
    fullDescription:
      'Vesper Novale is a luxury fashion concept focused on refined menswear, womenswear, tailoring, and elegant materials with understated presentation.',
    classification: 'venture-in-development',
    category: ['fashion'],
    status: 'in-development',
    startYear: 2024,
    relationship: 'wcg-owned',
    currentPhase: 'Brand positioning and design language',
    featured: false,
    prominence: 'standard',
    pageMode: 'fashion',
    identityColor: '#4a4a48',
    keyObjectives: [
      'Define luxury positioning distinct from other WCG fashion ventures',
      'Develop refined product categories and material direction',
      'Build mature, internationally minded brand presentation',
    ],
    capabilitiesUsed: ['brand-strategy', 'fashion-development', 'creative-direction'],
    relatedVentures: ['kaivin', 'velvair-studios', 'bithxr', 'divergent-studios'],
    lastUpdated: '2026-08-04',
    visibility: 'public',
    assetStatus: 'missing',
    record: {
      introduction: 'Vesper Novale is a luxury fashion concept focused on mature, refined, and carefully constructed clothing. It should not become another streetwear company.',
      whyItExists: 'WCG\'s fashion ventures serve different audiences and aesthetics. Vesper Novale occupies the formal luxury tier: business-casual, tailoring, and refined lifestyle.',
      coreIdea: 'Luxury communicated through proportion, material, detail, and restraint: not black-and-gold clichés or European stock photography.',
      currentDirection: 'Early luxury-product and identity development: brand positioning, design language, and product category planning.',
      productOrPlatform: 'Long-term direction includes menswear, womenswear, polos, button-up shirts, trousers, outerwear, dresses, coordinated separates, tailoring, future suiting, and accessories.',
      wcgRole: 'WCG develops brand positioning, product direction, visual identity, and manufacturing relationships.',
      currentStatus: 'Concept and product development: no established collections, stores, or runway presence.',
      statusStatement: 'Vesper Novale remains in early luxury-product and identity development.',
      futureDirection: 'An internationally minded luxury brand with precise silhouettes, elegant materials, and mature presentation.',
      fashionComparison: 'Kaivin is relaxed premium casualwear with heavyweight cotton. Vesper Novale focuses on tailoring fabrics, shirting, wool, leather, and formal construction.',
      milestones: [
        { label: 'Concept initiated', date: '2024', type: 'idea' },
        { label: 'Brand positioning', date: '2024', type: 'identity' },
      ],
      openQuestions: ['First product category priority', 'Material sourcing direction', 'Brand handwriting development'],
    },
  },
  {
    id: 'WCG-V005',
    slug: 'aftermidnightstatic',
    name: 'Aftermidnightstatic',
    shortDescription:
      'Mental-health-centered creative initiative for calm, human experiences around expression and connection.',
    fullDescription:
      'Aftermidnightstatic (AMS) creates room for anonymous honesty, reflection, emotional expression, and human connection: without romanticizing depression.',
    classification: 'creative-initiative',
    category: ['mental-health', 'community', 'culture'],
    status: 'evolving',
    startYear: 2023,
    relationship: 'wcg-creative-initiative',
    currentPhase: 'Concept refinement and experience design',
    featured: false,
    prominence: 'standard',
    pageMode: 'cultural',
    identityColor: '#5a5a6b',
    keyObjectives: [
      'Create warm, quiet experiences for anonymous expression',
      'Build community without exploitative or clinical framing',
      'Develop safety policies before any public submissions',
    ],
    capabilitiesUsed: ['venture-development', 'creative-direction', 'community-development', 'web-design'],
    lastUpdated: '2026-08-04',
    visibility: 'public',
    assetStatus: 'missing',
    record: {
      introduction: 'Aftermidnightstatic is centered around the thoughts people carry when everything becomes quiet. It began with late-night and emotional themes but has evolved toward calmer, warmer, more hopeful direction.',
      whyItExists: 'People struggle to express private thoughts. Existing platforms either ignore emotional honesty or exploit sadness as aesthetic. AMS aims to create room for reflection without harm.',
      coreIdea: 'Anonymous honesty and emotional expression in a warm, human, safe environment: not therapy, not despair-as-brand.',
      currentDirection: 'Experience design, thematic refinement, and safety framework development.',
      productOrPlatform: 'May eventually include anonymous submissions, curated writing, digital exhibitions, visual essays, community notes, audio, calming digital spaces, creative prompts, and limited physical objects.',
      wcgRole: 'WCG develops the creative direction, digital experience concepts, and community framework.',
      currentStatus: 'Evolving concept: no public submission platform operational.',
      statusStatement: 'Aftermidnightstatic is an evolving creative initiative. Public experiences are still being designed.',
      futureDirection: 'A calm, human platform for expression and connection: with moderation, safety policies, and crisis-resource handling built in before launch.',
      themes: ['Anonymous expression', 'Reflection', 'Hope', 'Emotional honesty', 'Healing', 'Connection', 'Late-night thoughts', 'Creative writing', 'Art'],
      safetyNotes: [
        'Not a replacement for professional mental-health care',
        'No unqualified medical advice',
        'No gamification of crisis content',
        'No self-harm imagery in visual identity',
        'Public submissions will require moderation, reporting, privacy controls, and community guidelines',
      ],
      milestones: [
        { label: 'Concept initiated', date: '2023', type: 'idea' },
        { label: 'Direction evolved toward hope', date: '2024', type: 'revision' },
      ],
    },
  },
  {
    id: 'WCG-V006',
    slug: 'canwejustalllove',
    name: 'CanWeJustAllLove',
    shortDescription:
      'A creative investigation into human connection: not generic positivity or unity slogans.',
    fullDescription:
      'CanWeJustAllLove explores the human condition through love, empathy, conflict, vulnerability, and shared experience: allowing complicated emotions.',
    classification: 'creative-initiative',
    category: ['culture', 'community'],
    status: 'in-development',
    startYear: 2023,
    relationship: 'wcg-creative-initiative',
    currentPhase: 'Thematic direction and creative exploration',
    featured: false,
    prominence: 'standard',
    pageMode: 'cultural',
    identityColor: '#6b5a4a',
    keyObjectives: [
      'Develop thematic direction around the human condition',
      'Create work allowing complicated emotions and honest conversation',
      'Explore multiple formats without forcing a standard business model',
    ],
    capabilitiesUsed: ['creative-direction', 'brand-strategy', 'community-development'],
    lastUpdated: '2026-08-04',
    visibility: 'public',
    assetStatus: 'missing',
    record: {
      introduction: 'CanWeJustAllLove is a creative project about the human condition. The name sounds simple, but the project is not reduced to positive slogans.',
      whyItExists: 'People struggle to understand one another. This project explores why: through love, empathy, anger, division, fear, vulnerability, forgiveness, and shared experience.',
      coreIdea: 'A creative investigation capable of showing both tenderness and discomfort: not hearts, smiley faces, or vague unity slogans.',
      currentDirection: 'Thematic exploration across writing, visual work, and potential digital experiences.',
      productOrPlatform: 'May exist through written stories, interviews, photography, short films, apparel, installations, community submissions, digital experiences, publications, campaigns, and events.',
      wcgRole: 'WCG develops creative direction and explores format possibilities.',
      currentStatus: 'Concept development: no fixed business model or public platform.',
      statusStatement: 'CanWeJustAllLove is in concept development as a creative and cultural initiative.',
      futureDirection: 'An evolving creative project that documents the difficulty and beauty of human connection.',
      themes: ['Love', 'Empathy', 'Anger', 'Division', 'Fear', 'Vulnerability', 'Forgiveness', 'Relationships', 'Isolation', 'Community', 'Identity', 'Human contradiction'],
      milestones: [{ label: 'Concept initiated', date: '2023', type: 'idea' }],
    },
  },
  {
    id: 'WCG-V007',
    slug: 'eternal-consequences',
    name: 'Eternal Consequences',
    shortDescription:
      'An evolving apparel and creative venture: documented honestly as unfinished thinking.',
    fullDescription:
      'Eternal Consequences is a WCG-associated brand or creative project in early development within the fashion ecosystem.',
    classification: 'venture-in-development',
    category: ['fashion', 'culture'],
    status: 'in-development',
    startYear: 2024,
    relationship: 'wcg-owned',
    currentPhase: 'Early concept and identity exploration',
    featured: false,
    prominence: 'compact',
    pageMode: 'fashion',
    identityColor: '#3a3a3a',
    keyObjectives: ['Define brand philosophy', 'Develop product and visual direction', 'Document development without inventing mythology'],
    capabilitiesUsed: ['fashion-development', 'creative-direction', 'brand-strategy'],
    relatedVentures: ['kaivin', 'velvair-studios', 'bithxr', 'divergent-studios'],
    lastUpdated: '2026-08-04',
    visibility: 'public',
    assetStatus: 'missing',
    record: {
      introduction: 'Eternal Consequences is an apparel or creative project connected to the WCG ecosystem. It is less defined publicly than District88, Kaivin, Velvair Studios, or Vesper Novale.',
      whyItExists: 'Included in WCG\'s fashion and modeling ecosystem as a developing creative direction.',
      coreIdea: 'Still being defined: potential graphic, cultural, or storytelling territory distinct from Kaivin\'s material focus.',
      currentDirection: 'Early concept and identity exploration.',
      wcgRole: 'WCG supports brand development, creative direction, and potential product development.',
      currentStatus: 'Active development file: concept fragments, draft identity work, and open questions.',
      statusStatement: 'Eternal Consequences is in development. Brand philosophy and product direction are not yet finalized.',
      futureDirection: 'May develop into a defined apparel or creative venture with its own identity within the WCG fashion ecosystem.',
      fashionComparison: 'May explore stronger graphic or conceptual territory. Kaivin remains disciplined and material-focused.',
      openQuestions: [
        'Brand philosophy direction',
        'Product category focus',
        'Visual identity approach',
        'Relationship to modeling ecosystem',
        'Collection concept timeline',
      ],
      milestones: [{ label: 'Included in WCG fashion ecosystem', date: '2024', type: 'idea' }],
    },
  },
  bithxrVenture,
  {
    id: 'WCG-V008',
    slug: 'last-exit',
    name: 'Last Exit',
    shortDescription:
      'Automotive social platform centered on car crews and shared driving experiences: not individual car posts.',
    fullDescription:
      'Last Exit is built around groups of friends and organized crews experiencing car culture together.',
    classification: 'venture-in-development',
    category: ['technology', 'community', 'automotive'],
    status: 'prototype',
    startYear: 2024,
    relationship: 'wcg-owned',
    currentPhase: 'Product concept and feature architecture',
    featured: true,
    prominence: 'standard',
    pageMode: 'platform',
    identityColor: '#2a3a4a',
    keyObjectives: [
      'Design crew-centered social architecture',
      'Build vehicle garage and database systems',
      'Develop safety-conscious location and communication features',
    ],
    capabilitiesUsed: ['venture-development', 'technology', 'product-development', 'community-development'],
    relatedVentures: ['wcg-hq-os'],
    lastUpdated: '2026-08-04',
    visibility: 'public',
    assetStatus: 'missing',
    record: {
      introduction: 'Last Exit is a social platform designed for car crews. It is not centered only around individual drivers posting photos of their vehicles: it is built around the group experience.',
      whyItExists: 'Most automotive social platforms focus on individual profiles or content feeds. Car culture is often experienced in groups: crews, cruise organizers, driving clubs, and friend groups.',
      coreIdea: 'Experiencing car culture together: crews, shared drives, events, and memories: not just posting cars.',
      currentDirection: 'Product concept, feature architecture, crew profiles, vehicle garage, and safety framework design.',
      productOrPlatform: 'Crew profiles, individual profiles, vehicle garages, live drive mode (opt-in), voice communication, shared music, group chat, events, and drive recaps.',
      wcgRole: 'WCG develops product strategy, platform architecture, and safety-conscious feature design.',
      currentStatus: 'Concept and product development: features described are planned, not publicly operational.',
      statusStatement: 'Last Exit is in concept and product development. Live tracking, speed display, and communication features are not yet publicly operational.',
      futureDirection: 'The defining automotive social platform for crews: with privacy, safety, and responsible driving built into the product narrative.',
      featureGroups: lastExitFeatures,
      safetyNotes: lastExitSafetyNotes,
      milestones: [
        { label: 'Concept initiated', date: '2024', type: 'idea' },
        { label: 'Crew architecture designed', date: '2024', type: 'prototype' },
        { label: 'Safety framework defined', date: '2025', type: 'identity' },
      ],
    },
  },
  {
    id: 'WCG-V009',
    slug: 'ora',
    name: 'Ora',
    shortDescription:
      'Experimental collectible character concept: designer toys and cultural products in development.',
    fullDescription:
      'Ora is a recognizable character concept being explored across physical figures, colorways, packaging, and potential apparel.',
    classification: 'experimental-concept',
    category: ['consumer-product', 'culture'],
    status: 'prototype',
    startYear: 2024,
    relationship: 'wcg-experimental',
    currentPhase: 'Character design and product concept',
    featured: false,
    prominence: 'compact',
    pageMode: 'product-concept',
    identityColor: '#7a6a5a',
    keyObjectives: ['Develop recognizable character identity', 'Explore collectible product direction', 'Define brand name and release model'],
    capabilitiesUsed: ['product-development', 'creative-direction'],
    lastUpdated: '2026-08-04',
    visibility: 'public',
    assetStatus: 'placeholder',
    record: {
      introduction: 'WCG has explored a designer toy and collectible-character venture. Ora is one developed character concept: a recognizable figure with headphones explored across multiple colorways.',
      whyItExists: 'Physical collectibles and character design represent a different product category from fashion and software: worth exploring as an experimental concept.',
      coreIdea: 'A character that can exist across physical figures, colorways, limited editions, accessories, packaging, art, collaborations, and digital content.',
      currentDirection: 'Character design, shape studies, color studies, and packaging experiments.',
      productOrPlatform: 'Potential system includes core figure, limited colorways, seasonal editions, artist collaborations, accessories, packaging, key art, apparel, and display objects.',
      wcgRole: 'WCG develops character design, product concept, and packaging direction.',
      currentStatus: 'Character development: no manufactured products, no fake sold-out launches.',
      statusStatement: 'Ora is in character development. Brand name, materials, manufacturing, and release model are still being decided.',
      futureDirection: 'May become a collectible brand or remain an experimental character within WCG\'s product lab.',
      openQuestions: [
        'Final brand name',
        'Ora\'s story and character proportions',
        'Materials and figure size',
        'Manufacturing approach',
        'Price and audience',
        'Release model and colorway system',
        'Additional characters',
      ],
      milestones: [{ label: 'Ora character concept', date: '2024', type: 'idea' }],
    },
  },
  {
    id: 'WCG-C002',
    slug: 'behind-the-frame-photos',
    name: 'Behind The Frame Photos',
    shortDescription:
      'Client photography project: identity, formal presentation, and coordinated social launch.',
    fullDescription:
      'A client photography project supported by WCG through identity development, professional presentation, and social launch coordination.',
    classification: 'selected-client-work',
    category: ['photography', 'culture', 'creative-services'],
    status: 'client-development',
    startYear: 2024,
    relationship: 'wcg-client-project',
    currentPhase: 'Identity, presentation, and launch development',
    featured: false,
    prominence: 'compact',
    pageMode: 'client-case-study',
    identityColor: '#4a4a4a',
    keyObjectives: [
      'Build formal photography identity for client',
      'Develop social content and launch design',
      'Present images professionally',
    ],
    capabilitiesUsed: ['photography', 'creative-direction', 'web-design'],
    lastUpdated: '2026-08-04',
    visibility: 'public',
    assetStatus: 'partial',
    record: {
      introduction:
        'Behind The Frame Photos is a client photography project supported by WCG. It is not a WCG-owned venture. Work has focused on developing a minimal, formal public presence and a coordinated social launch using real photography.',
      whyItExists:
        'The client needed photography identity and presentation that lets the work lead: not generic portfolio templates or decorative UI covering the images.',
      coreIdea:
        'Formal photography presentation with minimal graphic systems, image sequencing, and cohesive launch presence.',
      currentDirection:
        'Photography presentation, social-media launch, minimal graphic systems, caption writing, image sequencing, portfolio direction, and brand tone.',
      wcgRole:
        'WCG contributes photography identity development, presentation systems, social launch coordination, caption writing, image sequencing, and brand tone.',
      currentStatus: 'Client development: identity and launch presentation in progress.',
      statusStatement:
        'Behind The Frame Photos is a client project supported by WCG through photography identity, presentation, and launch development.',
      futureDirection:
        'A professional photography presence with formal presentation and cohesive social launch.',
      clientScope: {
        need: 'Photography identity, formal presentation, and coordinated social launch.',
        wcgContribution: [
          'Photography presentation and portfolio direction',
          'Minimal graphic systems and brand tone',
          'Social-media launch coordination',
          'Caption writing and image sequencing',
          'Promotional material direction',
        ],
        deliverables: [
          'Formal visual identity',
          'Image sequencing and contact-sheet direction',
          'Social launch studies',
          'Publication-style captions',
          'Brand-system details',
        ],
      },
      milestones: [
        { label: 'Client project initiated', date: '2024', type: 'client' },
        { label: 'Identity development', date: '2024', type: 'identity' },
        { label: 'Social launch planning', date: '2025', type: 'launch' },
      ],
    },
  },
  {
    id: 'WCG-C001',
    slug: 'divergent-studios',
    name: 'Divergent Studios',
    shortDescription:
      'An independent fashion and design studio exploring experimentation, garment construction, and contemporary culture through conceptual exhibitions.',
    fullDescription:
      'Divergent Studios is an independent fashion and design venture developed under Wilson Collective Group. Its first exhibition, NOVA, is in development. An earlier public record described the studio as client work. That description is superseded by this record.',
    classification: 'venture-in-development',
    category: ['fashion', 'culture', 'consumer-product'],
    status: 'in-development',
    startYear: 2023,
    relationship: 'wcg-owned',
    currentPhase: 'EXHIBITION 001: NOVA, in development',
    featured: true,
    prominence: 'primary',
    pageMode: 'fashion',
    identityColor: '#0b0b0b',
    keyObjectives: [
      'Establish an independent studio identity',
      'Develop EXHIBITION 001: NOVA without claiming finished production',
      'Keep construction, presentation, and ownership as one study',
    ],
    capabilitiesUsed: ['brand-strategy', 'fashion-development', 'creative-direction', 'manufacturing', 'web-design'],
    relatedVentures: ['kaivin', 'velvair-studios', 'vesper-novale', 'bithxr'],
    relatedJournal: [...divergentJournalSlugs],
    searchTerms: [
      'Divergent Studios',
      'Divergent',
      'NOVA',
      'EXHIBITION 001',
      'Exhibition 001',
      'experimental fashion',
      'streetwear',
      'fashion studio',
      'garment design',
      'heavyweight apparel',
      'VOID',
      'Wilson Collective Group fashion',
      'fashion and design',
      'consumer brands',
    ],
    lastUpdated: '2026-12-17',
    visibility: 'public',
    assetStatus: 'missing',
    record: {
      introduction:
        'Divergent Studios is an independent fashion and design venture developed under Wilson Collective Group LLC. It is not a separately incorporated company.',
      whyItExists:
        'The studio exists to reconsider familiar garments through experimentation, construction, and exhibition-based presentation.',
      coreIdea: 'Different by intention. Designed beyond the expected.',
      currentDirection: 'EXHIBITION 001: NOVA, a heavyweight streetwear study still in development.',
      wcgRole:
        'Wilson Collective Group provides the organizational, technical, and operational foundation. The studio keeps its own creative identity.',
      currentStatus:
        'In development. NOVA direction was recorded in 2024, with sample work and packaging concepts on the project record. No production approval or release is claimed.',
      statusStatement:
        'Divergent Studios is an independent venture of Wilson Collective Group, currently developing its first exhibition.',
      futureDirection:
        'Further exhibitions may follow NOVA. None are named or scheduled.',
      fashionComparison:
        'BITHXR explores imperfection and alternative identity. Velvair Studios explores narrative and color. Kaivin explores elevated essentials. Vesper Novale explores refined luxury. Divergent Studios explores experimentation, construction, and exhibitions.',
      milestones: [
        { label: 'Development began', date: '2023', type: 'idea' },
        { label: 'NOVA direction recorded', date: '2024', type: 'identity' },
        { label: 'Sample work underway', date: '2024', type: 'sample' },
        { label: 'Packaging concepts noted', date: '2025', type: 'packaging' },
        { label: 'Public studio record revised', date: '2026', type: 'revision' },
      ],
    },
  },
]

export function getVentureBySlug(slug: string): Venture | undefined {
  return ventures.find((v) => v.slug === slug)
}

export function getFeaturedVentures(): Venture[] {
  return ventures.filter((v) => v.featured && v.visibility === 'public')
}

export function getVenturesByRelationship(relationship: Venture['relationship']): Venture[] {
  return ventures.filter((v) => v.relationship === relationship)
}

export function getVenturesByStatus(status: Venture['status']): Venture[] {
  return ventures.filter((v) => v.status === status)
}

export function getVenturesByCategory(category: Venture['category'][number]): Venture[] {
  return ventures.filter((v) => v.category.includes(category))
}

export function getTopLevelVentures(): Venture[] {
  return ventures.filter((v) => !v.record.subRecord)
}
