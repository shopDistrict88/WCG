import type { ArchiveRecord } from './types'

export const archiveRecords: ArchiveRecord[] = [
  {
    id: 'WCG-A001',
    slug: 'early-brand-name-lists-and-visual-explorations',
    recordNumber: 'WCG-A001',
    title: 'Early Brand Name Lists and Visual Explorations',
    category: 'brand-research',
    period: '2022',
    archiveDate: '2022-09-01',
    status: 'retained-for-reference',
    summary:
      'Working name lists, rough logo directions, and visual mood references from before Wilson Collective Group had a legal name or corporate identity.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'Around this period, multiple possible company and project names existed in parallel: lists of words, abbreviations, and combinations that could have become the parent entity or individual ventures. Visual exploration followed the same pattern: color swatches, typeface tests, and logo sketches without a single locked direction.',
          'Nothing from this phase was treated as final corporate identity. The work functioned as research: testing what felt too generic, too trendy, or too disconnected from how the projects actually operated.',
        ],
      },
      {
        id: 'why-it-changed',
        title: 'Why It Changed',
        paragraphs: [
          'Naming and visual identity could not be resolved in isolation from structure. As more projects accumulated, the question shifted from “what should the logo look like?” to “what kind of company holds these projects?” That reframing made early standalone brand explorations insufficient as a parent-company foundation.',
          'Individual ventures eventually required their own identities anyway. Parent-level branding needed to describe an operating company, not compete visually with Kaivin, District88, or future platforms.',
        ],
      },
      {
        id: 'what-replaced-it',
        title: 'What Replaced It',
        paragraphs: [
          'The current Wilson Collective Group corporate identity: Active Institutional Archive direction, Archive Blue accent, Source Serif 4 and IBM Plex typography: developed from a later requirement: the public site had to function as documentation and record-keeping, not marketing spectacle.',
          'Early explorations informed restraint. The company learned that institutional clarity mattered more than visual drama at the parent level.',
        ],
      },
    ],
    relatedVentures: ['kaivin', 'district88'],
    relatedJournal: [
      'i-never-wanted-to-build-one-thing',
      'from-random-ideas-to-named-projects',
    ],
    assetLabel: 'Placeholder: early name lists and logo direction tests, 2022',
    lastRevised: '2026-08-04',
  },
  {
    id: 'WCG-A002',
    slug: 'single-clothing-umbrella-concept',
    recordNumber: 'WCG-A002',
    title: 'Single Clothing Umbrella Concept',
    category: 'previous-direction',
    period: '2023',
    archiveDate: '2023-11-21',
    status: 'superseded',
    summary:
      'An early approach that placed multiple clothing ideas under one brand instead of giving each direction its own identity, audience, and product logic.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'Before Kaivin, Velvair Studios, and Vesper Novale existed as separate directions, clothing concepts often shared the same visual language: oversized silhouettes, black-and-white presentation, minimal type, and luxury-adjacent copy. The practical shortcut was to treat them as variations of one fashion brand rather than distinct companies.',
          'Operationally, this reduced setup work. One website, one Instagram, one manufacturer relationship, one price ladder. Strategically, it blurred customer definition and made every product feel like it belonged to the same mood board.',
        ],
      },
      {
        id: 'why-it-changed',
        title: 'Why It Changed',
        paragraphs: [
          'Products that required different customers, price logic, and emotional experiences could not coexist cleanly under one umbrella. Premium everyday essentials, story-driven collections, and refined luxury menswear and womenswear pull in different directions: not just visually, but in manufacturing, marketing, and long-term positioning.',
          'Customer confusion was the clearest signal. When everything looks and sounds similar, the strongest ideas get averaged out. Weaker concepts hide inside the same brand instead of being filtered early.',
        ],
      },
      {
        id: 'what-replaced-it',
        title: 'What Replaced It',
        paragraphs: [
          'Decision 002 established that every WCG venture needs its own identity: audience, product category, price logic, voice, visual system, and distribution approach. Kaivin, Velvair Studios, and Vesper Novale later received explicit separation boundaries in Decision 009.',
          'The principle remains: a new logo is not enough to justify a new brand. Separation must be operational, not decorative.',
        ],
      },
    ],
    supersededBy: 'Separate fashion ventures with strict identity boundaries (Kaivin, Velvair Studios, Vesper Novale)',
    relatedVentures: ['kaivin', 'velvair-studios', 'vesper-novale', 'eternal-consequences'],
    relatedJournal: [
      'decision-002-every-brand-needs-its-own-identity',
      'how-i-started-separating-brand-identities',
      'why-most-young-clothing-brands-start-looking-the-same',
    ],
    lastRevised: '2026-08-04',
  },
  {
    id: 'WCG-A003',
    slug: 'district88-resale-only-positioning',
    recordNumber: 'WCG-A003',
    title: 'District88 Resale-Only Positioning',
    category: 'product-research',
    period: '2023–2024',
    archiveDate: '2024-07-09',
    status: 'superseded',
    summary:
      'The earliest District88 concept focused primarily on sneaker buying and selling: before culture, community, creators, and discovery were treated as core product layers.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'District88 began as a marketplace problem: list sneakers, authenticate, transact, ship. The product scope centered on search, pricing, checkout, and seller trust: the functions resale platforms already optimize well.',
          'That framing was honest about a real opportunity. Sneaker resale is a large market with clear transaction mechanics. The early wireframes and feature lists reflected that narrow focus.',
        ],
      },
      {
        id: 'why-it-changed',
        title: 'Why It Changed',
        paragraphs: [
          'Research on sneaker marketplaces showed that transaction efficiency alone does not preserve culture. Users return for community, discovery, identity, and content: not only when they are buying. A resale-only District88 would compete on mechanics without answering why the platform deserved ongoing attention.',
          'The name “sneaker marketplace” became too small. “Social platform for everything” became too vague. The product needed layered architecture: trust, commerce, identity, community, culture, and creator tools: built in sequence, not declared all at once.',
        ],
      },
      {
        id: 'what-replaced-it',
        title: 'What Replaced It',
        paragraphs: [
          'Decision 003 expanded District88 beyond resale. Process note WCG-P005 documents how the platform scope grew into Market, Culture, Community, Explore, Drops, Clips, Learn, Vault, Radar, Lab, Heart, Grow, and Sole Mates: with explicit acknowledgment that not every section is final.',
          'Launch timing was later pushed back (Decision 008) because marketplace trust and operational readiness matter more than a polished interface.',
        ],
      },
    ],
    supersededBy: 'District88 cultural platform architecture with layered commerce and trust systems',
    relatedVentures: ['district88'],
    relatedJournal: [
      'decision-003-make-district88-more-than-resale',
      'why-sneaker-marketplaces-lose-the-culture',
      'how-district88-became-a-platform-not-a-marketplace',
    ],
    lastRevised: '2026-08-04',
  },
  {
    id: 'WCG-A004',
    slug: 'district88-early-wireframe-iterations',
    recordNumber: 'WCG-A004',
    title: 'District88 Early Wireframe Iterations',
    category: 'platform-iteration',
    period: '2023',
    archiveDate: '2023-12-01',
    status: 'archived',
    summary:
      'First platform layout concepts: product grids, listing flows, and account structures: before the current neighborhood-based architecture.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'Early District88 wireframes treated the product as a conventional marketplace shell: homepage grid, search bar, listing detail, cart, seller profile. Navigation was shallow because the underlying concept was shallow: buy and sell sneakers efficiently.',
          'These iterations were useful. They forced decisions about authentication placement, seller onboarding steps, and how much information a listing required before going live.',
        ],
      },
      {
        id: 'why-it-changed',
        title: 'Why It Changed',
        paragraphs: [
          'As the product thesis expanded beyond resale, the interface could not remain a single grid with account settings attached. Culture, community, clips, drops, and discovery each needed distinct spaces with shared identity and trust infrastructure underneath.',
          'Wireframes from the marketplace-only era could not accommodate moderation complexity, creator participation, or the return behavior District88 eventually targeted.',
        ],
      },
      {
        id: 'what-replaced-it',
        title: 'What Replaced It',
        paragraphs: [
          'Current District88 development follows a layered product map documented in WCG-P005: trust and commerce as foundation, identity and community above, culture and creator tools as expansion layers.',
          'Interface work now follows product scope decisions rather than leading them.',
        ],
      },
    ],
    relatedVentures: ['district88'],
    relatedJournal: ['how-district88-became-a-platform-not-a-marketplace'],
    assetLabel: 'Placeholder: early District88 wireframe screens, 2023',
    lastRevised: '2026-08-04',
  },
  {
    id: 'WCG-A005',
    slug: 'scattered-per-project-setup-model',
    recordNumber: 'WCG-A005',
    title: 'Scattered Per-Project Setup Model',
    category: 'previous-direction',
    period: '2023–2024',
    archiveDate: '2024-03-11',
    status: 'superseded',
    summary:
      'Each new project began as a disconnected account, folder, website, and operational stack: repeating setup work and losing context between builds.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'Before the parent-company concept solidified, every venture and client project started from zero: new email accounts, new file structures, new task tools, new domain registrations, new visual systems rebuilt from scratch. Lessons from one build rarely transferred cleanly to the next.',
          'Documents lived in different places. Decisions were remembered personally rather than recorded. Client work and internal ventures shared the same mental space but not the same systems.',
        ],
      },
      {
        id: 'why-it-changed',
        title: 'Why It Changed',
        paragraphs: [
          'The repetition tax became visible. Similar websites, similar manufacturing questions, similar launch checklists: all rebuilt without a shared backend. Good ideas stayed scattered because nothing above them organized memory, priority, or ownership.',
          'Scaling even slightly: one more venture, one more client, one more manufacturer relationship: made the scattered model unsustainable.',
        ],
      },
      {
        id: 'what-replaced-it',
        title: 'What Replaced It',
        paragraphs: [
          'The parent-company idea (Decision 004) and eventual Wilson Collective Group LLC formation (Decision 005) created the legal and operational frame for shared infrastructure without shared consumer identity.',
          'WCG HQ OS and Willa (Decision 010) are the planned technical expression of that structure: structured records plus an intelligence layer, built internally first.',
        ],
      },
    ],
    supersededBy: 'Wilson Collective Group parent structure and shared operating infrastructure',
    relatedVentures: ['wcg-hq-os', 'willa'],
    relatedJournal: [
      'the-company-behind-the-companies',
      'decision-004-build-a-parent-company',
      'building-the-first-wcg-project-map',
    ],
    lastRevised: '2026-08-04',
  },
  {
    id: 'WCG-A006',
    slug: 'agency-with-side-projects-model',
    recordNumber: 'WCG-A006',
    title: 'Agency With Side Projects Model',
    category: 'previous-direction',
    period: '2024',
    archiveDate: '2025-02-16',
    status: 'superseded',
    summary:
      'A rejected organizational model where WCG would operate primarily as a client services agency with internal ventures treated as secondary side work.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'One alternative to the venture studio structure was to formalize WCG as a creative and development agency: selling websites, brand work, and production services at volume: while treating original ventures as occasional internal experiments funded by client revenue.',
          'This model had short-term appeal. Client work provides cash flow. Agency positioning is easy to explain. Existing skills in design, development, and manufacturing support map cleanly to billable deliverables.',
        ],
      },
      {
        id: 'why-it-changed',
        title: 'Why It Changed',
        paragraphs: [
          'Agency-first positioning would have made internal ventures permanently secondary: resourced only when client work allowed, marketed only when convenient, shut down when billable hours demanded attention. That conflicted with the actual ambition: build companies, not only deliverables.',
          'Decision 006 later clarified that client work should be selective partnership: not high-volume, low-context services. The studio model needed ventures and client work to coexist with clear boundaries, not compete for identity.',
        ],
      },
      {
        id: 'what-replaced-it',
        title: 'What Replaced It',
        paragraphs: [
          'Decision 004 selected the venture studio and operating company model: WCG as the entity that develops, supports, and operates multiple ventures while taking selective client partnerships where strategic fit exists.',
          'Behind The Frame Photos remains the public example of client work labeled as client work. Divergent Studios was later recorded, on December 17, 2026, as an independent venture developed under Wilson Collective Group.',
        ],
      },
    ],
    supersededBy: 'Venture studio model with selective client partnerships',
    relatedVentures: ['divergent-studios', 'behind-the-frame-photos'],
    relatedJournal: [
      'decision-004-build-a-parent-company',
      'decision-006-treat-client-work-as-partnerships',
    ],
    lastRevised: '2026-12-17',
  },
  {
    id: 'WCG-A007',
    slug: 'combined-kaivin-velvair-vesper-direction',
    recordNumber: 'WCG-A007',
    title: 'Combined Kaivin / Velvair / Vesper Direction',
    category: 'identity-exploration',
    period: '2025',
    archiveDate: '2026-07-19',
    status: 'superseded',
    summary:
      'A considered merge of three fashion directions into one brand to reduce operating complexity: rejected after overlap review showed different customers and product requirements.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'By 2025, Kaivin (premium everyday), Velvair Studios (story-driven collections), and Vesper Novale (refined luxury) existed as separate concepts but shared manufacturing relationships, visual references, and operational overhead. Merging them promised one audience, one website, one marketing calendar, and lower complexity.',
          'The merge proposal was serious, not a casual shortcut. Operating three fashion directions simultaneously requires separate sampling, separate briefs, separate customer profiles, and separate price logic: all expensive at early stage.',
        ],
      },
      {
        id: 'why-it-changed',
        title: 'Why It Changed',
        paragraphs: [
          'Overlap review showed the brands were not three names for the same customer. Kaivin customers care about material weight, fit, and restraint. Velvair customers care about narrative worlds and collection concepts. Vesper customers care about tailoring, refinement, and formal silhouettes. Merging would have forced product compromises in all three directions.',
          'Lower complexity at the parent level does not justify weaker product clarity at the venture level.',
        ],
      },
      {
        id: 'what-replaced-it',
        title: 'What Replaced It',
        paragraphs: [
          'Decision 009 maintained separation with strict boundaries: no duplicate hero products, separate design briefs, separate customer profiles, separate visual systems, and annual overlap review.',
          'Any brand that lacks a unique product reason can be paused: but not merged into another by default.',
        ],
      },
    ],
    supersededBy: 'Three separate fashion ventures with annual overlap review (Decision 009)',
    relatedVentures: ['kaivin', 'velvair-studios', 'vesper-novale'],
    relatedJournal: [
      'decision-009-separate-kaivin-velvair-vesper-novale',
      'how-i-started-separating-brand-identities',
      'what-makes-premium-clothing-feel-premium',
    ],
    lastRevised: '2026-08-04',
  },
  {
    id: 'WCG-A008',
    slug: 'willa-public-chatbot-launch-concept',
    recordNumber: 'WCG-A008',
    title: 'Willa Public Chatbot Launch Concept',
    category: 'product-research',
    period: '2026',
    archiveDate: '2026-07-28',
    status: 'superseded',
    summary:
      'An early option to launch Willa as a public-facing AI assistant before WCG HQ OS existed as a structured source of business truth.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'Willa was initially easy to describe as a chatbot: an AI layer that could answer questions, draft content, and coordinate work. Launching it publicly would have created immediate visibility and positioned WCG as an AI-forward company.',
          'The concept assumed Willa could appear intelligent without deep integration into venture records, tasks, finances, manufacturing data, and decision history.',
        ],
      },
      {
        id: 'why-it-changed',
        title: 'Why It Changed',
        paragraphs: [
          'An assistant without structured company data sounds capable but cannot reliably understand the business. WCG has multiple ventures, documents, suppliers, client scopes, and internal decisions that must be queryable before any AI layer can act responsibly.',
          'Public launch would also have invited claims about autonomy Willa does not have. Decision 010 and process note WCG-P006 define Willa as an intelligence layer on top of WCG HQ OS: with human approval for consequential actions.',
        ],
      },
      {
        id: 'what-replaced-it',
        title: 'What Replaced It',
        paragraphs: [
          'Decision 010: build Willa and WCG HQ OS as internal infrastructure first. Real company data, real workflows, real permission boundaries: then evaluate whether external productization makes sense.',
          'Willa remains in prototype. WCG HQ OS remains in active development. Neither is marketed as finished.',
        ],
      },
    ],
    supersededBy: 'Internal-first Willa + WCG HQ OS architecture (Decision 010)',
    relatedVentures: ['willa', 'wcg-hq-os'],
    relatedJournal: [
      'decision-010-build-willa-and-wcg-hq-as-internal-infrastructure',
      'designing-willa-and-wcg-hq-as-one-operating-system',
    ],
    lastRevised: '2026-08-04',
  },
  {
    id: 'WCG-A009',
    slug: 'generic-external-business-dashboard-evaluation',
    recordNumber: 'WCG-A009',
    title: 'Generic External Business Dashboard Evaluation',
    category: 'product-research',
    period: '2025',
    archiveDate: '2026-04-06',
    status: 'archived',
    summary:
      'Evaluation of off-the-shelf project management and business software before committing to custom WCG HQ OS development.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'Before WCG HQ OS became the planned internal platform, standard tools: Notion, Airtable, Monday, generic CRM and accounting stacks: were evaluated as possible operating systems for a multi-venture studio.',
          'The goal was to avoid overbuilding custom software when existing products might cover ventures, tasks, client work, and documentation adequately.',
        ],
      },
      {
        id: 'why-it-changed',
        title: 'Why It Changed',
        paragraphs: [
          'Generic tools handle individual functions but not WCG\'s specific classification needs: owned venture vs. client project vs. internal tool vs. experimental concept. They also separate data WCG needs connected: manufacturing specs beside venture status beside decision records beside launch calendars.',
          'Decision 007 recognized that operational legitimacy requires real infrastructure. Decision 010 concluded that when custom software addresses a real internal gap, it should be built incrementally rather than forcing the company into a generic dashboard shape.',
        ],
      },
      {
        id: 'what-replaced-it',
        title: 'What Replaced It',
        paragraphs: [
          'WCG HQ OS development with selective retention of external tools where they add value without fragmenting truth: accounting, storage, communication: while venture coordination lives in purpose-built internal systems.',
          'Wave accounting, business banking, and document storage remain part of the stack. Custom software fills gaps generic products cannot.',
        ],
      },
    ],
    relatedVentures: ['wcg-hq-os'],
    relatedJournal: [
      'decision-007-build-real-business-infrastructure',
      'decision-010-build-willa-and-wcg-hq-as-internal-infrastructure',
      'what-a-real-venture-studio-needs-before-it-scales',
    ],
    lastRevised: '2026-08-04',
  },
  {
    id: 'WCG-A010',
    slug: 'pre-2026-dark-marketing-site-theme',
    recordNumber: 'WCG-A010',
    title: 'Pre-2026 Dark Marketing Site Theme',
    category: 'site-version',
    period: '2024–2025',
    archiveDate: '2026-08-04',
    status: 'superseded',
    summary:
      'The previous wilsoncollectivegroup.com presentation: dark stone theme, landing splash, generic agency-style copy: replaced by the Active Institutional Archive corporate system.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'The earlier public site used a dark marketing aesthetic: stone backgrounds, gradient-adjacent styling, a timed landing splash before content, and service-oriented language that did not accurately describe WCG as a venture studio.',
          'Venture pages did not exist as structured records. The site functioned more like a portfolio template than a company publication.',
        ],
      },
      {
        id: 'why-it-changed',
        title: 'Why It Changed',
        paragraphs: [
          'The site could not explain what WCG was building, at what stage, or with what honest status labels. A venture studio with fourteen connected projects, internal platforms, client partnerships, and a public Journal requires documentation architecture: not another “innovative creative agency” layout.',
          'SEO, accessibility, and institutional credibility all suffered under a splash-gated marketing shell.',
        ],
      },
      {
        id: 'what-replaced-it',
        title: 'What Replaced It',
        paragraphs: [
          'The 2026 rebuild (Public Edition 02) introduced the Active Institutional Archive design system: paper white base, Archive Blue accent, structured venture registry, Journal, and this Archive section.',
          'The OS at /os/* retains its separate dark interface for internal operations. The public site and internal tools now have distinct, intentional identities.',
        ],
      },
    ],
    supersededBy: 'Active Institutional Archive corporate site (Public Edition 02)',
    relatedJournal: ['building-in-public-without-pretending'],
    assetLabel: 'Placeholder: previous site homepage, dark theme, 2025',
    lastRevised: '2026-08-04',
  },
  {
    id: 'WCG-A011',
    slug: 'when-district88-was-only-a-marketplace',
    recordNumber: 'WCG-A011',
    title: 'When District88 Was Only a Marketplace',
    category: 'previous-direction',
    period: 'Early 2026',
    archiveDate: '2026-03-15',
    status: 'expanded',
    summary:
      'District88 began as a place to buy and sell sneakers and clothing. The marketplace survived, but it stopped being the entire idea.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'The earliest version of District88 was easier to explain: a marketplace for sneakers, apparel, and collectibles. Most of the planning centered on listings, payments, seller tools, authentication, shipping, and building a safer transaction between two people.',
          'That version solved a real problem, but it did not explain why someone would return when they were not buying anything.',
          'As the concept developed, culture became more important than commerce alone. Clips, community profiles, style conversations, drops, photography, music, discovery, and editorial content began forming around the Market. District88 stopped looking like a single store and started becoming an actual district:somewhere people could participate before, during, and after a transaction.',
          'The marketplace was not abandoned. It became one part of a larger system.',
        ],
      },
      {
        id: 'what-changed',
        title: 'What Changed',
        paragraphs: [
          'Marketplace-first became culture-first with commerce built into it.',
        ],
      },
      {
        id: 'why',
        title: 'Why',
        paragraphs: [
          'A transaction can bring someone once. Identity, community, and discovery can give them a reason to belong.',
        ],
      },
      {
        id: 'what-remains',
        title: 'What Remains',
        paragraphs: [
          'Seller tools, authentication, verification, escrow, product discovery, and the original goal of making independent commerce safer.',
        ],
      },
    ],
    relatedVentures: ['district88'],
    relatedJournal: [
      'decision-003-make-district88-more-than-resale',
      'how-district88-became-a-platform-not-a-marketplace',
    ],
    lastRevised: '2026-09-03',
  },
  {
    id: 'WCG-A012',
    slug: 'the-launch-dates-that-became-research',
    recordNumber: 'WCG-A012',
    title: 'The Launch Dates That Became Research',
    category: 'platform-iteration',
    period: 'February–July 2026',
    archiveDate: '2026-07-21',
    status: 'recalibrated',
    summary:
      'District88 had more than one intended launch date. Each missed date exposed another part of the platform that was not ready to be treated like a finished system.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'February 10. April 9. July 21.',
          'At different points, each date represented the moment District88 was supposed to leave development and become public. The dates created urgency, but they also revealed how quickly the platform’s ambition was growing.',
          'District88 was no longer only a collection of attractive pages. A real launch meant seller onboarding, payments, authentication, order tracking, disputes, moderation, shipping, community safety, account systems, and a clear reason for people to return. Every new layer made the product stronger, but it also made pretending it was ready more dangerous.',
          'The delayed dates were frustrating, but they produced useful evidence. They showed where planning had been based on visible progress instead of operational readiness. A finished interface could not stand in for a working marketplace.',
          'This record is preserved because the current version of District88 did not appear fully formed. It was shaped by deadlines the team outgrew.',
        ],
      },
      {
        id: 'what-changed',
        title: 'What Changed',
        paragraphs: [
          'Launch readiness stopped being measured by how much of the interface looked complete.',
        ],
      },
      {
        id: 'why',
        title: 'Why',
        paragraphs: [
          'A marketplace involving real people, products, and money needs trustworthy operations behind the design.',
        ],
      },
      {
        id: 'what-remains',
        title: 'What Remains',
        paragraphs: [
          'The urgency to launch:now paired with a clearer definition of what “ready” must mean.',
        ],
      },
    ],
    relatedVentures: ['district88'],
    relatedJournal: [
      'decision-008-push-back-district88-instead-of-rushing',
      'how-district88-became-a-platform-not-a-marketplace',
    ],
    lastRevised: '2026-09-03',
  },
  {
    id: 'WCG-A013',
    slug: 'before-kaivin-became-a-uniform',
    recordNumber: 'WCG-A013',
    title: 'Before Kaivin Became a Uniform',
    category: 'previous-direction',
    period: 'July 2026',
    archiveDate: '2026-07-15',
    status: 'replaced',
    summary:
      'Kaivin was first imagined as a sneaker-resale business. Its current identity began when the product category was removed and the name was allowed to become something else.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'Kaivin did not begin as a luxury clothing label. An earlier version was built around sneaker resale: finding products, presenting inventory, and participating in an existing market.',
          'The model could have worked, but it gave Kaivin very little that belonged only to Kaivin. The products already had stories, audiences, and identities created by someone else. The brand would have been responsible for moving them, not making something people could recognize as its own.',
          'The pivot moved Kaivin toward minimal, high-quality clothing built around weight, proportion, restraint, and repeat wear. Instead of chasing frequent products, the brand began developing a smaller uniform: substantial hoodies, relaxed sweatpants, controlled colors, and pieces intended to feel more permanent than trend-driven.',
          'Sneaker culture still informed the eye behind the brand, but resale stopped being its reason to exist.',
        ],
      },
      {
        id: 'what-changed',
        title: 'What Changed',
        paragraphs: [
          'Kaivin moved from reselling existing products to designing its own luxury-minimal clothing.',
        ],
      },
      {
        id: 'why',
        title: 'Why',
        paragraphs: [
          'WCG wanted the brand to create long-term identity and product value rather than depend on someone else’s releases.',
        ],
      },
      {
        id: 'what-remains',
        title: 'What Remains',
        paragraphs: [
          'Curation, scarcity, cultural awareness, and the belief that fewer well-chosen products can carry more weight.',
        ],
      },
    ],
    supersededBy: 'Kaivin luxury-minimal clothing direction',
    relatedVentures: ['kaivin'],
    relatedJournal: [
      'how-i-started-separating-brand-identities',
      'what-makes-premium-clothing-feel-premium',
    ],
    lastRevised: '2026-09-03',
  },
  {
    id: 'WCG-A014',
    slug: 'when-aftermidnightstatic-stopped-being-a-store',
    recordNumber: 'WCG-A014',
    title: 'When Aftermidnightstatic Stopped Being a Store',
    category: 'previous-direction',
    period: 'July 2026',
    archiveDate: '2026-07-20',
    status: 'redirected',
    summary:
      'The visual world could have become another clothing store. The purpose became clearer when the product was removed.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'Aftermidnightstatic had a name, mood, and visual atmosphere that could easily have been turned into merchandise. Clothing would have been familiar territory for WCG, and the emotional language surrounding the project could have been placed on products quickly.',
          'That direction was rejected.',
          'The subject underneath Aftermidnightstatic:mental health, isolation, late-night thoughts, and the things people struggle to say directly:deserved more than being used as a clothing aesthetic. The project began shifting toward a mental-health service and digital night museum where people could leave anonymous messages, find honest expressions from others, and experience something calm without being pushed deeper into sadness.',
          'The darker visual language did not disappear. Its purpose changed. It became the entrance to a space designed to help people feel understood.',
        ],
      },
      {
        id: 'what-changed',
        title: 'What Changed',
        paragraphs: [
          'Aftermidnightstatic moved away from being a store and toward becoming a mental-health experience.',
        ],
      },
      {
        id: 'why',
        title: 'Why',
        paragraphs: [
          'Selling the mood was less important than creating something useful for the people who recognized themselves in it.',
        ],
      },
      {
        id: 'what-remains',
        title: 'What Remains',
        paragraphs: [
          'The nighttime atmosphere, anonymity, emotional honesty, and the belief that difficult feelings can be presented without making the experience hopeless.',
        ],
      },
    ],
    supersededBy: 'Aftermidnightstatic mental-health experience and digital night museum',
    relatedVentures: ['aftermidnightstatic'],
    lastRevised: '2026-09-03',
  },
  {
    id: 'WCG-A015',
    slug: 'willa-before-the-wcg-code',
    recordNumber: 'WCG-A015',
    title: 'Willa Before the WCG Code',
    category: 'product-research',
    period: '2026',
    archiveDate: '2026-08-01',
    status: 'expanded',
    summary:
      'Willa began as a virtual assistant. The idea expanded when WCG realized that answering questions was not enough if every company remained disconnected.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'The first version of Willa was closer to a traditional assistant. She would help generate ideas, schedule content, read statistics, organize work, respond to messages, and reduce the number of tasks Devin and the team had to handle manually.',
          'That version was useful, but it still treated every WCG business like a separate island.',
          'The larger direction introduced the WCG Willa Code: a secure connection assigned to each WCG site or business so Willa could understand its approved information, activity, tools, and operating context. Instead of being told about each brand repeatedly, Willa could move between an all-WCG view, a single-brand view, or a selected group of companies.',
          'The concept changed from “an assistant we can talk to” into “an operating layer that understands the collective.”',
        ],
      },
      {
        id: 'what-changed',
        title: 'What Changed',
        paragraphs: [
          'Willa expanded from a general assistant into a connected system across WCG ventures.',
        ],
      },
      {
        id: 'why',
        title: 'Why',
        paragraphs: [
          'Useful assistance requires context. Without reliable company information, an assistant can only guess.',
        ],
      },
      {
        id: 'what-remains',
        title: 'What Remains',
        paragraphs: [
          'A simple conversational experience at the surface, even as the system underneath becomes more capable.',
        ],
      },
    ],
    relatedVentures: ['willa'],
    relatedJournal: [
      'decision-010-build-willa-and-wcg-hq-as-internal-infrastructure',
      'designing-willa-and-wcg-hq-as-one-operating-system',
    ],
    lastRevised: '2026-09-03',
  },
  {
    id: 'WCG-A016',
    slug: 'last-exit-was-never-just-a-moving-map',
    recordNumber: 'WCG-A016',
    title: 'Last Exit Was Never Just a Moving Map',
    category: 'product-research',
    period: '2026',
    archiveDate: '2026-08-15',
    status: 'expanded-through-research',
    summary:
      'The early concept centered on seeing a convoy in real time. Research showed that location alone could not preserve the feeling of driving together.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'Last Exit began with a strong visual idea: a live map showing a group of cars moving along the same route. Drivers could see the convoy, understand who was ahead or behind, and avoid losing the group.',
          'The map was only the first layer.',
          'Real convoy coordination also involved unreliable location updates, unclear speed information, missed exits, broken formation, changing routes, and communication that became scattered across several apps. The concept expanded into crews, voice communication, group chat, shared music, vehicle profiles, route awareness, and more accurate live presence.',
          'The hardest problem was no longer adding another social feature. It was making the information dependable enough to be useful without encouraging unsafe interaction while driving.',
        ],
      },
      {
        id: 'what-changed',
        title: 'What Changed',
        paragraphs: [
          'A live convoy map became a connected driving and crew platform.',
        ],
      },
      {
        id: 'why',
        title: 'Why',
        paragraphs: [
          'Location without communication, identity, accuracy, or route context could show the problem without actually solving it.',
        ],
      },
      {
        id: 'what-remains',
        title: 'What Remains',
        paragraphs: [
          'The original feeling:helping a group of people experience the road together, even when the distance between their cars changes.',
        ],
      },
    ],
    relatedVentures: ['last-exit'],
    lastRevised: '2026-09-03',
  },
  {
    id: 'WCG-A017',
    slug: 'before-ora-had-a-name',
    recordNumber: 'WCG-A017',
    title: 'Before Ora Had a Name',
    category: 'brand-research',
    period: '2026',
    archiveDate: '2026-09-01',
    status: 'resolved-into-character',
    summary:
      'WCG originally had a product category: collectible figures. Ora gave that category a face, personality, and world worth continuing.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'The collectible project began broadly. WCG knew it wanted to explore designer figures and physical objects, but “a collectible brand” was still a category rather than a point of view.',
          'Early research focused on what makes a character recognizable before anyone knows its story. The silhouette needed to work at a distance. Accessories had to feel like part of the character instead of decorations added afterward. The figure needed enough personality to exist beyond a single colorway.',
          'Ora became the answer to those questions. The headphones helped turn the character from a blank figure into someone who appeared to have an inner world. That small decision suggested music, privacy, curiosity, and the feeling of moving through life inside a personal atmosphere.',
          'The product idea became character development.',
        ],
      },
      {
        id: 'what-changed',
        title: 'What Changed',
        paragraphs: [
          'A general plan to produce collectibles became a specific world centered around Ora.',
        ],
      },
      {
        id: 'why',
        title: 'Why',
        paragraphs: [
          'A category can produce products, but a recognizable character can create memory, emotion, and continuity.',
        ],
      },
      {
        id: 'what-remains',
        title: 'What Remains',
        paragraphs: [
          'The ambition to build physical art objects:but now with a central identity guiding what belongs in the collection.',
        ],
      },
    ],
    supersededBy: 'Ora character-centered collectible world',
    relatedVentures: ['ora'],
    lastRevised: '2026-09-03',
  },
  {
    id: 'WCG-A018',
    slug: 'the-operation-bloom-cutting-room',
    recordNumber: 'WCG-A018',
    title: 'The Operation Bloom Cutting Room',
    category: 'product-research',
    period: 'July 2026',
    archiveDate: '2026-07-25',
    status: 'refined',
    summary:
      'Operation Bloom became clearer when the collection stopped trying to carry every possible product at once.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'Operation Bloom passed through multiple garment options, colors, placements, and combinations before its first release began finding a clear shape.',
          'The process eventually narrowed toward a light-blue version of the OB-003 After Winter Pants, a softer pink hoodie, and a unisex tee. The Flower Pendant and Bloom Journals remained as objects that could extend the story without competing with the clothing.',
          'The removed options were not necessarily bad designs. Some repeated the same role, weakened the color story, or asked the first release to introduce too much at once. Editing the collection created more space for each surviving piece to feel intentional.',
          'Operation Bloom’s early versions are worth preserving because selection is part of design. The final direction did not arrive as one perfect image. It appeared through comparison, removal, and the willingness to leave strong ideas for later.',
        ],
      },
      {
        id: 'what-changed',
        title: 'What Changed',
        paragraphs: [
          'A wider group of possibilities became a controlled first-release system.',
        ],
      },
      {
        id: 'why',
        title: 'Why',
        paragraphs: [
          'A debut collection needs a readable point of view more than it needs a large product count.',
        ],
      },
      {
        id: 'what-remains',
        title: 'What Remains',
        paragraphs: [
          'The contrast of winter and bloom, softness and recovery, and the idea that growth can be shown through color, material, and objects.',
        ],
      },
    ],
    relatedVentures: ['velvair-studios'],
    relatedJournal: ['turning-clothing-ideas-into-manufacturer-ready-development'],
    lastRevised: '2026-09-03',
  },
  {
    id: 'WCG-A019',
    slug: 'seven-directions-one-company',
    recordNumber: 'WCG-A019',
    title: 'Seven Directions, One Company',
    category: 'previous-direction',
    period: 'September 2026',
    archiveDate: '2026-09-03',
    status: 'sequenced',
    summary:
      'WCG considered entering seven new categories at nearly the same time. The ideas were not erased; they were separated by readiness.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'The expansion list included independent artist services, moving assistance, laundry pickup and delivery, vending machines, functional beverages, collectible figures, and premium travel bags.',
          'Each direction offered a different way for WCG to grow beyond its current work. Together, however, they revealed a familiar risk: confusing the ability to imagine several companies with the ability to build all of them responsibly at once.',
          'The list was narrowed and sequenced. Independent artist services became Offstage Office. The beverage direction became Hour25. Collectibles continued to develop through Ora. The premium travel bag remained a product opportunity requiring further design, sourcing, and positioning. Moving assistance, laundry delivery, and vending were moved back rather than forced into unfinished brands.',
          'This archive record preserves the full list because delayed ideas still influence the company. Some may return in a stronger form when WCG has the capital, operators, and attention to support them.',
        ],
      },
      {
        id: 'what-changed',
        title: 'What Changed',
        paragraphs: [
          'Seven possible launches became a portfolio roadmap.',
        ],
      },
      {
        id: 'why',
        title: 'Why',
        paragraphs: [
          'Starting everything at once would have created seven incomplete operations instead of one or two credible companies.',
        ],
      },
      {
        id: 'what-remains',
        title: 'What Remains',
        paragraphs: [
          'Every category remains part of WCG’s research archive, with no promise that it must eventually launch.',
        ],
      },
    ],
    relatedVentures: ['offstage-office', 'hour25', 'ora'],
    relatedJournal: ['decision-001-keep-building-across-categories'],
    lastRevised: '2026-09-03',
  },
  {
    id: 'WCG-A020',
    slug: 'the-headquarters-we-chose-not-to-force',
    recordNumber: 'WCG-A020',
    title: 'The Headquarters We Chose Not to Force',
    category: 'previous-direction',
    period: 'August 2026',
    archiveDate: '2026-08-20',
    status: 'deferred',
    summary:
      'A private office looked like the next visible stage of WCG. The numbers showed that appearing established and operating responsibly were not yet the same decision.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'WCG explored private office space so Devin and Daniel could work together, build stronger routines, and give the company a physical center. The search included interior and exterior offices with around-the-clock access.',
          'The available spaces exceeded the intended monthly budget. More importantly, the decision raised a larger question: would an office improve the company’s output enough to justify becoming one of its largest fixed expenses?',
          'The office was pushed back.',
          'WCG already had a virtual business address, storage, a business phone, and systems that could continue developing without using a private suite as proof of legitimacy. The physical headquarters remained part of the vision, but it needed to become an operational advantage:not a backdrop for looking like a larger company.',
        ],
      },
      {
        id: 'what-changed',
        title: 'What Changed',
        paragraphs: [
          'The first private headquarters moved from an immediate goal to a later operating milestone.',
        ],
      },
      {
        id: 'why',
        title: 'Why',
        paragraphs: [
          'A permanent expense should be supported by consistent revenue and a clear working need.',
        ],
      },
      {
        id: 'what-remains',
        title: 'What Remains',
        paragraphs: [
          'The intention to build a real WCG headquarters where the team can work across companies together when the timing and economics support it.',
        ],
      },
    ],
    lastRevised: '2026-09-03',
  },
  {
    id: 'WCG-A021',
    slug: 'before-offstage-office-opened',
    recordNumber: 'WCG-A021',
    title: 'Before Offstage Office Opened',
    category: 'brand-research',
    period: 'September 2026',
    archiveDate: '2026-09-03',
    status: 'named-and-structured',
    summary:
      'Before it had a name, Offstage Office existed as a broad promise to help independent artists. Naming it forced WCG to decide what that help should actually include.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'The project first appeared inside WCG’s expansion plans as “Independent Artist Services.” The phrase described the industry but not the experience, personality, or role the company would have in an artist’s career.',
          'Offstage Office gave the idea a position.',
          'The artist and their work would remain at the front. WCG would help with the structure behind them: websites, press materials, release organization, content direction, digital presence, and ongoing support. The company would not act like a label, take ownership of the art, or sell vague access to the music industry.',
          'The service system developed into four levels: Open Door, Artist World, Release Room, and Offstage Partner. Open Door became the $300 entry point, including a custom one-page artist website and practical materials an emerging artist could begin using immediately.',
        ],
      },
      {
        id: 'what-changed',
        title: 'What Changed',
        paragraphs: [
          'A general service category became a named, artist-first operating model.',
        ],
      },
      {
        id: 'why',
        title: 'Why',
        paragraphs: [
          '“Helping artists” was too broad to build around. The company needed clear boundaries, deliverables, and a point of view.',
        ],
      },
      {
        id: 'what-remains',
        title: 'What Remains',
        paragraphs: [
          'The original belief that serious independent artists deserve professional support before they have major-industry money.',
        ],
      },
    ],
    supersededBy: 'Offstage Office named artist-first operating model',
    relatedVentures: ['offstage-office'],
    relatedJournal: [
      'building-the-office-behind-the-artist',
      'what-artist-first-support-has-to-mean',
    ],
    lastRevised: '2026-09-03',
  },
  {
    id: 'WCG-A022',
    slug: 'the-beverage-before-hour25',
    recordNumber: 'WCG-A022',
    title: 'The Beverage Before Hour25',
    category: 'brand-research',
    period: 'September 2026',
    archiveDate: '2026-09-03',
    status: 'given-a-reason-to-exist',
    summary:
      'The original idea was simply to enter the functional-beverage market. Hour25 emerged when the product was connected to a specific kind of person and moment.',
    sections: [
      {
        id: 'what-this-was',
        title: 'What This Was',
        paragraphs: [
          'WCG’s first beverage direction was broad: create an energy or functional drink with strong branding and the potential to grow into a serious consumer company.',
          'That was an industry choice, not yet a brand.',
          'Hour25 created the missing emotional center. The name represented the time people make for themselves after work, school, practice, family responsibilities, or the expected day. It connected the beverage to creators, founders, students, athletes, and workers using an extra session to build something meaningful.',
          'The new direction also created boundaries. Hour25 should not glorify burnout, pretend rest is weakness, or rely on extreme claims. Its identity can begin with ambition, but its formula, taste, packaging, compliance, and manufacturing must be developed before the brand behaves like a finished product.',
          'No flavor, ingredient list, caffeine amount, or release date was treated as inevitable at this stage.',
        ],
      },
      {
        id: 'what-changed',
        title: 'What Changed',
        paragraphs: [
          'A general beverage opportunity became a brand built around self-created time.',
        ],
      },
      {
        id: 'why',
        title: 'Why',
        paragraphs: [
          'A crowded category required more than a product type and attractive packaging.',
        ],
      },
      {
        id: 'what-remains',
        title: 'What Remains',
        paragraphs: [
          'The ambition to build a physical consumer product:now grounded in a clearer audience, moment, and responsibility.',
        ],
      },
    ],
    supersededBy: 'Hour25 brand built around self-created time',
    relatedVentures: ['hour25'],
    relatedJournal: [
      'why-the-day-needed-an-hour25',
      'a-beverage-has-to-earn-its-place',
    ],
    lastRevised: '2026-09-03',
  },
]
