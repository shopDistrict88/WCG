import type { PortfolioEditorial } from './types'

const directory = { label: 'Venture directory', href: '/ventures' }
const journal = { label: 'Journal', href: '/journal' }

export const portfolioEditorials: PortfolioEditorial[] = [
  {
    slug: 'district88',
    theme: 'district',
    positioning: 'Where commerce meets culture.',
    purpose:
      'District88 is a sneaker, streetwear, collectibles, and cultural platform in development under Wilson Collective Group. It is being built so discovery, conversation, and commerce can live in one environment. It is not a finished marketplace, and it is not only a resale site.',
    hero: ['A district, not a storefront.', 'Commerce is one neighborhood inside a larger culture.'],
    close: 'Commerce is only one part of culture.\nDistrict88 is being built for everything surrounding it.',
    seriesName: 'District88 — Platform Notes',
    sections: [
      {
        id: 'problem',
        kicker: 'Opportunity',
        heading: 'The culture is already connected. The tools are not.',
        paragraphs: [
          'People who care about sneakers and streetwear already move across several tools to do one thing. They see a product in a social feed, look it up somewhere else, buy it on a marketplace, talk about it in a group chat, and follow the person who sold it on a different profile. Independent sellers often keep inventory, messages, photos, and payments in separate places as well.',
          'District88 exists to study whether those pieces can share one environment without flattening culture into a checkout page. The marketplace matters. Authentication, listings, and seller tools matter. They are not the whole reason the platform is being built.',
        ],
      },
      {
        id: 'philosophy',
        kicker: 'Philosophy',
        heading: 'Participation comes before the transaction.',
        paragraphs: [
          'A person should be able to arrive as a collector, stay as a reader, become a creator, and later operate a storefront without being pushed out of the same culture. That sequence is the ambition. It is not a feature that is live today.',
          'The product areas on the record — District, Explore, Clips, Drops, Market, Culture, Community, Sell, Learn, Sole Mates, Vault, Radar, Lab, Heart, and Grow — are a map of that ambition. Several remain concepts. None of them should be read as a public app menu.',
        ],
      },
      {
        id: 'commerce',
        kicker: 'Commerce',
        heading: 'Trust has to be designed, not announced.',
        paragraphs: [
          'The planned transaction path is straightforward: a buyer purchases, payment is handled by a marketplace payments provider, the seller ships to a verification location when authentication is required, the product is inspected against documented standards, approved goods are prepared for the buyer, and seller payout follows the applicable payment and marketplace rules. Payment holding and delayed payout are not the same thing as a licensed escrow service. Stripe Connect, if used, would be a payments tool, not a claim of licensed escrow.',
          'Authentication reduces risk. It does not make counterfeits impossible. The platform will still need seller verification, dispute handling, refund rules, and buyer protection. Those systems are in planning and development. They are not a guarantee.',
          'Seller tiers in the record — a free standard tier discussed around a 15% fee, Storefront Pro around $14.99 a month and 12%, Brand Mode around $49.99 and 8%, and Brand Operations Enterprise around $99.99 and 7% — are historical development targets. They are not active subscriptions and they are not a public price list.',
        ],
      },
      {
        id: 'model',
        kicker: 'Business model',
        heading: 'Value would come from the marketplace and the tools around it.',
        paragraphs: [
          'If District88 operates commercially, likely sources of value include marketplace commissions, seller tools, authentication and shipping-related services, and business tools for independent sellers. No revenue figure is published because none has been earned as a public business result on this record.',
          'Packaging is part of the same trust problem. Branded wrapping, authentication notes, protective materials, and a restrained unboxing are being considered so a delivered pair feels accounted for. Packaging has to stay commercially sustainable. It is not a finished kit.',
        ],
      },
      {
        id: 'audience',
        kicker: 'Audience',
        heading: 'Collectors, sellers, and people building a point of view.',
        paragraphs: [
          'The platform is for people who buy and sell sneakers, streetwear, and collectibles, and for people who want the culture around those objects: photography, conversation, education, and independent brands. Sole Mates, on the current record, is interest-based discovery for friendship, creative connection, and business relationships. It is not being presented as a dating product.',
        ],
      },
      {
        id: 'vision',
        kicker: 'Vision',
        heading: 'Infrastructure for a culture, still under construction.',
        paragraphs: [
          'The long-term picture is a place where a collector can become a creator and then an independent business without leaving the ecosystem. That is an ambition. The current status is active product and platform development. Core marketplace, community, and operational systems are being refined. Many planned areas are not publicly operational.',
          'No public website address is listed here. A domain has been discussed in planning and is not confirmed in the venture record.',
        ],
      },
    ],
    phases: [
      { id: '01', title: 'Platform architecture', state: 'Underway', note: 'The neighborhood map and marketplace structure exist as a development record.', items: ['Product areas defined', 'Authentication workflow planned', 'Seller tier targets recorded as planning information'] },
      { id: '02', title: 'Marketplace and community systems', state: 'Underway', note: 'Core systems are in development. They are not a public launch.', items: ['Listings and seller tools', 'Community and profile concepts', 'Moderation and fulfillment planning'] },
      { id: '03', title: 'Cultural layers', state: 'Ahead', note: 'Clips, Culture, Learn, Vault, Radar, and related areas stay on the map until the core can support them.', items: ['Editorial culture', 'Education', 'Collections and release discovery'] },
      { id: '04', title: 'Independent business tools', state: 'Ahead', note: 'Grow, storefront depth, and seller operations depend on a working marketplace first.', items: ['Seller education', 'Storefront customization', 'Operational dashboards'] },
    ],
    links: [directory, journal, { label: 'HQ OS', href: '/ventures/wcg-hq-os' }, { label: 'How District88 became a platform', href: '/journal/how-district88-became-a-platform-not-a-marketplace' }],
  },
  {
    slug: 'wcg-hq-os',
    theme: 'hq',
    positioning: 'One environment for building what comes next.',
    purpose:
      'HQ OS is the internal operating system being built for Wilson Collective Group. It is meant to hold ventures, work, records, and decisions in one place. It is not a commercial product for sale.',
    hero: ['The company needs a desk that can hold more than one business.', 'HQ OS is that desk, still being built.'],
    close: 'The infrastructure behind everything we build.',
    seriesName: 'HQ OS — Infrastructure Notes',
    sections: [
      {
        id: 'problem',
        kicker: 'Opportunity',
        heading: 'Several ventures create more records than a folder system can hold.',
        paragraphs: [
          'Wilson Collective Group works across fashion, software, client work, content, and product development. The information for that work does not naturally stay in one application. Project notes, brand decisions, costs, and launch checklists drift apart, and the company then spends time reconstructing what it already decided.',
          'HQ OS is the attempt to keep that record structured. The first user is WCG. A later version for other studios is a possibility, not an offer.',
        ],
      },
      {
        id: 'philosophy',
        kicker: 'Philosophy',
        heading: 'Clarity, ownership, and a record someone can reopen.',
        paragraphs: [
          'An operating system for a small venture company should show who owns a piece of work, what the venture is trying to do, and what has already been decided. Flexibility matters, but unlimited flexibility becomes another pile of documents. The design problem is how much structure a young company can use without building software it does not yet need.',
        ],
      },
      {
        id: 'willa',
        kicker: 'Willa',
        heading: 'HQ OS keeps the record. Willa would help read it.',
        paragraphs: [
          'HQ OS is the structured environment: ventures, projects, documents, and workflows. Willa is the proposed intelligence layer that could summarize and act on that record inside permissions. They are related and they are not the same product. No integration is live. Willa should not be described as already operating HQ OS.',
        ],
      },
      {
        id: 'model',
        kicker: 'Business model',
        heading: 'Internal value first.',
        paragraphs: [
          'The current value is operational: less reconstruction, clearer ownership, and a place for venture knowledge. External subscriptions, client seats, or a public software business are not part of the current record. Any future commercial version would have to be built and priced separately. Nothing here is available to buy.',
        ],
      },
      {
        id: 'audience',
        kicker: 'Audience',
        heading: 'Built for the people operating WCG.',
        paragraphs: [
          'The audience today is the company itself. Founders, operators, and collaborators who need the same picture of a venture. Independent studios are a possible later audience, named so the architecture does not trap itself inside one company, not because a customer product exists.',
        ],
      },
      {
        id: 'vision',
        kicker: 'Vision',
        heading: 'Enough infrastructure to run several companies without pretending to be large.',
        paragraphs: [
          'The long-term use is a foundation that lets WCG add a venture without inventing a new stack of tools each time. Command Center, Venture Management, Creator Hub, Brand Builder, Content Studio, Launch Lab, Commerce Lite, Business Management, Growth Experiments, Personal Brand, and Knowledge are the working module names. Some overlap the modules already on the development record. All of them are in development or still conceptual.',
        ],
      },
    ],
    phases: [
      { id: '01', title: 'Core records', state: 'Underway', note: 'Architecture and early modules for projects, brands, tasks, and launches.', items: ['Venture records', 'Projects and tasks', 'Brand and content workspaces'] },
      { id: '02', title: 'Operating workflows', state: 'Underway', note: 'The useful version is the one WCG can actually run, not a catalog of every future module.', items: ['Launch checklists', 'Approvals', 'Knowledge a person can find again'] },
      { id: '03', title: 'Willa connection', state: 'Ahead', note: 'A defined integration, with permissions, after the records are trustworthy.', items: ['Read access by role', 'Summaries tied to real records', 'No unsupervised external actions'] },
      { id: '04', title: 'Anything beyond WCG', state: 'Open', note: 'Not scheduled. Requires a product decision that has not been made.', items: ['Whether a studio product should exist', 'What would be shared and what would stay private'] },
    ],
    links: [directory, journal, { label: 'Willa', href: '/ventures/willa' }, { label: 'District88', href: '/ventures/district88' }],
  },
  {
    slug: 'willa',
    theme: 'willa',
    positioning: 'Intelligence that understands the work.',
    purpose:
      'Willa is a planned intelligence layer for Wilson Collective Group. The aim is an assistant that can use company context — ventures, documents, deadlines, and prior decisions — without becoming a general chatbot or an unsupervised agent.',
    hero: ['Context before conversation.', 'An assistant that can be checked.'],
    close: 'Less time organizing the work.\nMore time doing the work that matters.',
    seriesName: 'Willa — Context Notes',
    sections: [
      {
        id: 'problem',
        kicker: 'Opportunity',
        heading: 'A chat window does not know which company it is in.',
        paragraphs: [
          'General-purpose assistants can draft, summarize, and suggest. They do not know which venture a note belongs to, which decision already stands, or who is allowed to send a message. Willa is being researched because WCG’s work is spread across businesses that should not be treated as one undifferentiated prompt.',
          'The earlier idea was closer to a personal assistant. The current direction, recorded in the archive, is an operating layer that can move between an all-company view and a single venture when it has approved information. That direction is still research.',
        ],
      },
      {
        id: 'philosophy',
        kicker: 'Philosophy',
        heading: 'Suggest, prepare, ask, then act.',
        paragraphs: [
          'A useful assistant has to keep five states separate: suggesting an action, preparing an action, requesting approval, executing an authorized action, and reporting a result that actually happened. Willa must not describe work as done when it has not been done.',
          'Permissions stay with the organization. External messages, money, and destructive changes require authorization. Willa is not a replacement for judgment, and it is not a public chatbot.',
        ],
      },
      {
        id: 'capabilities',
        kicker: 'Capabilities',
        heading: 'Proposed rooms, not a shipped product.',
        paragraphs: [
          'The working map includes Briefing, Chat, Work, Calendar, Inbox, Businesses, Content, Commerce, Money, People, Knowledge, Agents, Approvals, Connections, and Activity. These names describe the kind of help being studied. They are not screens a user can open.',
          'The knowledge layer, permission system, and HQ OS connection on the existing record are the parts that matter first. Specialized agents only make sense after those boundaries exist.',
        ],
      },
      {
        id: 'model',
        kicker: 'Business model',
        heading: 'Internal infrastructure, with no external offer.',
        paragraphs: [
          'Willa’s present value would be time returned to the people running WCG: less manual reconstruction of context, clearer follow-ups, and a record of what the assistant actually did. There is no subscription, no public waitlist presented here, and no claim of a customer deployment.',
        ],
      },
      {
        id: 'audience',
        kicker: 'Audience',
        heading: 'Operators who already have the work.',
        paragraphs: [
          'The first audience is internal. People coordinating ventures, content, and operations who need an assistant that can see the approved record. Other companies are a later question, and only if the permission model survives contact with real work.',
        ],
      },
      {
        id: 'vision',
        kicker: 'Vision',
        heading: 'An operating partner with a narrow set of hands.',
        paragraphs: [
          'The long-term picture is an assistant that understands a company’s work well enough to brief, retrieve, and prepare the next step. Autonomy is not the goal. A verified result, inside an approval, is the goal. Status today: research. Architecture and vision are being defined.',
        ],
      },
    ],
    phases: [
      { id: '01', title: 'Role and boundaries', state: 'Underway', note: 'The product is still a concept with an architecture under research.', items: ['Not a public chatbot', 'Approval before consequential action', 'Separate from HQ OS'] },
      { id: '02', title: 'Context model', state: 'Ahead', note: 'Company, venture, and document context only where access is explicit.', items: ['Venture-scoped knowledge', 'Decision memory', 'Activity log'] },
      { id: '03', title: 'Prepared work', state: 'Ahead', note: 'Drafts and briefings before any execution.', items: ['Daily briefing', 'Inbox summaries', 'Task preparation'] },
      { id: '04', title: 'Authorized action', state: 'Open', note: 'Only after the record and the permission system can be trusted.', items: ['Approved integrations', 'Reported results', 'No implied autonomy'] },
    ],
    links: [directory, journal, { label: 'HQ OS', href: '/ventures/wcg-hq-os' }, { label: 'Willa before the WCG code', href: '/archive/willa-before-the-wcg-code' }],
  },
  {
    slug: 'offstage-office',
    theme: 'offstage',
    positioning: 'Everything behind the artist.',
    purpose:
      'Offstage Office is an artist-services venture for independent musicians. It is being built to handle presentation, release organization, and back-office work without taking the artist’s ownership. It does not book tours as a licensed agency and it does not promise an audience.',
    hero: ['The artist stays in front.', 'The office is the work around the music.'],
    close: 'The artist belongs onstage.\nWe are building everything behind it.',
    seriesName: 'Offstage Office — Artist Notes',
    sections: [
      {
        id: 'problem',
        kicker: 'Opportunity',
        heading: 'Independence often means carrying every job at once.',
        paragraphs: [
          'An independent artist can be the writer, the designer, the publicist, the web person, and the bookkeeper in the same week. The music is ready more often than the page, the biography, or the release checklist around it. Those gaps are practical. They are not a verdict on the work.',
          'Offstage Office is a service company, not an app, being developed so that support can sit in one relationship instead of a stack of disconnected freelancers. Usefulness comes before a larger platform.',
        ],
      },
      {
        id: 'services',
        kicker: 'Services',
        heading: 'A working set of responsibilities, still in production.',
        paragraphs: [
          'The service map covers artist identity, a digital home, release operations, content direction, business organization, merchandise thinking, and education about the work around music. Live opportunities and booking inquiries can be organized. Offstage Office does not guarantee bookings and does not present itself as a licensed talent agency.',
          'The entry offering under development is a custom one-page artist website, with the current record stating a beginning price of $300. That figure is the development target for the first package. It is not a checkout, and higher levels of rollout and operational support are still being designed rather than sold as a menu.',
        ],
      },
      {
        id: 'independence',
        kicker: 'Independence',
        heading: 'A service agreement is not a record deal.',
        paragraphs: [
          'The operating principle already on the record is artist ownership. Help with a website, a biography, a press kit, or a release plan does not transfer the music, the name, or the masters. Management, publishing, and recording contracts are different documents. Offstage Office is being built on the service side of that line.',
        ],
      },
      {
        id: 'model',
        kicker: 'Business model',
        heading: 'Project work first, retainers only if they earn the relationship.',
        paragraphs: [
          'The intended model is paid creative and operational work: one-time projects such as the entry website, and later recurring support where an artist actually needs it. Software for an artist dashboard — profile, releases, tasks, contacts, files — is a possible layer, not a launched product. No client count is published.',
        ],
      },
      {
        id: 'audience',
        kicker: 'Audience',
        heading: 'Musicians building without a full team.',
        paragraphs: [
          'The audience is independent artists who need a professional destination and a clearer release process, including people who do not already have industry budgets. The work is collaborative. It is not a program that turns artists into inventory.',
        ],
      },
      {
        id: 'vision',
        kicker: 'Vision',
        heading: 'A career system, not a single release.',
        paragraphs: [
          'The longer aim is support that can stay useful between releases: identity, audience, files, and the business around the music. Public launch has not been announced. Status is in production, which here means the service, the site system, and the first client workflow are being built.',
        ],
      },
    ],
    phases: [
      { id: '01', title: 'Entry website', state: 'Underway', note: 'The one-page artist site is the first concrete offer under development.', items: ['Identity and links', 'Music presentation', 'A stated $300 starting point, not a live checkout'] },
      { id: '02', title: 'Release support', state: 'Underway', note: 'Planning, assets, and press materials around a record.', items: ['Rollout structure', 'Biography and EPK', 'Content direction'] },
      { id: '03', title: 'Ongoing office', state: 'Ahead', note: 'Deeper operational support after the first delivery process is real.', items: ['Project organization', 'Merchandise coordination', 'Repeatable systems that still feel individual'] },
      { id: '04', title: 'Artist dashboard', state: 'Open', note: 'A software layer only if the service proves what artists actually need to see.', items: ['Releases and tasks', 'Files and contacts', 'No implication of bookings'] },
    ],
    links: [directory, journal, { label: 'The office behind the artist', href: '/journal/building-the-office-behind-the-artist' }, { label: 'Willa', href: '/ventures/willa' }],
  },
  {
    slug: 'hour25',
    theme: 'hour',
    positioning: 'Beyond the ordinary hours.',
    purpose:
      'Hour25 is a functional beverage brand in development for people who claim time after the expected day is over. The name is a metaphor for that hour. It is not a promise of extra time, and it is not an invitation to skip sleep.',
    hero: ['The day gives you 24.', 'Hour25 is the hour a person claims.'],
    close: 'An identity built around the moments beyond routine.',
    seriesName: 'Hour25 — Product Notes',
    sections: [
      {
        id: 'problem',
        kicker: 'Opportunity',
        heading: 'A crowded category still has room for a specific hour.',
        paragraphs: [
          'Beverage brands compete on flavor, formula, package, price, and the moment someone reaches for them. Hour25 is aimed at a moment: the late session, the early start, the work someone chooses after obligations. The existing record is explicit that this is not an aggressive energy-drink stereotype and not a celebration of burnout.',
          'The category is functional beverage. A finished formula, caffeine amount, flavor lineup, and nutrition profile do not exist yet. Those absences are part of the public record, not details waiting to be implied.',
        ],
      },
      {
        id: 'philosophy',
        kicker: 'Philosophy',
        heading: 'Intentional effort, with rest left intact.',
        paragraphs: [
          'The brand can talk about ambition, ritual, and the decision to continue. It should not talk people out of sleep or treat exhaustion as identity. The product has to earn the name through taste and a responsible formula. Marketing cannot do that job alone.',
        ],
      },
      {
        id: 'product',
        kicker: 'Product',
        heading: 'Research before a can.',
        paragraphs: [
          'Work underway or still ahead includes formula direction, flavor exploration, ingredient strategy, sensory testing, packaging language, sourcing, manufacturing feasibility, labeling, and the compliance path for a consumer beverage. No manufacturing partner, retail placement, or release date is finalized. No can on this site should be read as a product you can buy.',
        ],
      },
      {
        id: 'model',
        kicker: 'Business model',
        heading: 'The product has to exist before the channel does.',
        paragraphs: [
          'Possible later channels include direct sale, retail, wholesale, and multipacks. None of those channels are operating. Pricing is unpublished because the cost of a real formula and a real production run is not known. Collaborations with artists or events are ideas, not announced partnerships.',
        ],
      },
      {
        id: 'audience',
        kicker: 'Audience',
        heading: 'People who make the extra hour on purpose.',
        paragraphs: [
          'The record names creators, builders, students, athletes, and people whose working hours do not match a standard day. The brand recognizes that effort. It does not rank people by how long they can stay awake.',
        ],
      },
      {
        id: 'vision',
        kicker: 'Vision',
        heading: 'A beverage that can sit in a real routine.',
        paragraphs: [
          'The aim is a recognizable drink people can place on a desk, in a studio, or in a bag because the product holds up, not because the numeral is clever. Status is in production: brand, packaging direction, and sourcing research are active. The drink is not on sale.',
        ],
      },
    ],
    phases: [
      { id: '01', title: 'Name and position', state: 'Underway', note: 'The hour, the audience, and the refusal of burnout language are established.', items: ['Functional beverage, not a finished energy drink', 'No performance claims'] },
      { id: '02', title: 'Formula and package research', state: 'Underway', note: 'Early exploration. Nothing is locked.', items: ['Flavor direction', 'Ingredient strategy', 'Packaging language', 'Labeling research'] },
      { id: '03', title: 'Make and test', state: 'Ahead', note: 'Samples, shelf life, and a manufacturing path come before any announcement.', items: ['Sensory testing', 'Compliance', 'Costing'] },
      { id: '04', title: 'A channel', state: 'Open', note: 'Distribution is a later decision.', items: ['Sampling feedback', 'Direct or wholesale only after the product is real'] },
    ],
    links: [directory, journal, { label: 'Why the day needed an Hour25', href: '/journal/why-the-day-needed-an-hour25' }, { label: 'A beverage has to earn its place', href: '/journal/a-beverage-has-to-earn-its-place' }],
  },
  {
    slug: 'kaivin',
    theme: 'kaivin',
    positioning: 'Less, with intention.',
    purpose:
      'Kaivin is a clothing label for elevated everyday garments. The work is fabric, proportion, construction, and a quiet identity. It is not a logo brand, and it is not a copy of another minimalist house.',
    hero: ['Nothing unnecessary.', 'Everything considered.'],
    close: 'Nothing unnecessary.\nEverything considered.',
    seriesName: 'Kaivin — Wardrobe Notes',
    sections: [
      {
        id: 'problem',
        kicker: 'Opportunity',
        heading: 'Everyday clothes are often either loud or empty.',
        paragraphs: [
          'A lot of casual clothing asks a graphic to do the work that material and fit should do. Another part of the market sells a plain garment at a premium and stops there. Kaivin is the attempt to make the plain garment specific: weight, shape, comfort, and consistency, without borrowing another brand’s silence.',
        ],
      },
      {
        id: 'philosophy',
        kicker: 'Philosophy',
        heading: 'Restraint is a design decision.',
        paragraphs: [
          'Simplicity here means fewer elements, chosen on purpose. Proportion, hand feel, color, and how a set works together are the identity. Black and neutral directions are the first wardrobe ideas: a black hoodie and pant with relaxed proportions, and a neutral set in the same spirit. Fabric composition, weight, and price are not finalized and are not invented on this page.',
        ],
      },
      {
        id: 'product',
        kicker: 'Product',
        heading: 'A small wardrobe, built outward from essentials.',
        paragraphs: [
          'The development record points to heavyweight hoodies, sweatpants, t-shirts, long sleeves, knitwear, and outerwear, with relaxed and baggy proportions, considered ribbing, and controlled branding. Later categories can include layering and accessories. The point is a coherent set of clothes, not a large collection every season.',
          'Sampling and fit work are in progress. A manufacturing partner is not finalized. Nothing is presented as a product you can order.',
        ],
      },
      {
        id: 'model',
        kicker: 'Business model',
        heading: 'Direct, small, and repeatable.',
        paragraphs: [
          'The intended path is direct-to-consumer clothing, with selective retail only if the product and the production can support it. The commercial logic is a stable core, careful inventory, and people who come back because the garment held up. No price, no drop date, and no sales figure is part of this record.',
        ],
      },
      {
        id: 'audience',
        kicker: 'Audience',
        heading: 'People who want the garment to be the point.',
        paragraphs: [
          'Kaivin is for wearers who care about daily clothes and do not need a logo to justify them. Inside WCG it sits apart from Velvair’s stories, Vesper Novale’s tailoring, BITHXR’s expressive register, and Divergent’s exhibitions. Those labels can share operational learning. They do not share a look.',
        ],
      },
      {
        id: 'vision',
        kicker: 'Vision',
        heading: 'A wardrobe that can stay in rotation.',
        paragraphs: [
          'The longer aim is a recognizable set of essentials that can be refined instead of replaced. Status is sampling: standards, identity, and product development are active. The first release is not chosen yet.',
        ],
      },
    ],
    phases: [
      { id: '01', title: 'Standards', state: 'Underway', note: 'Identity and garment standards are established as a direction, not as a spec sheet.', items: ['Quiet identity', 'Relaxed proportions', 'Neutral and black studies'] },
      { id: '02', title: 'Sampling', state: 'Underway', note: 'Fit experiments are in progress.', items: ['Hoodie and pant directions', 'Construction notes', 'No published fabric weight'] },
      { id: '03', title: 'A first release', state: 'Ahead', note: 'Only after a product is actually resolved.', items: ['Edit the core', 'Manufacturing path', 'Presentation without luxury clichés'] },
      { id: '04', title: 'A wardrobe', state: 'Open', note: 'More categories only if they belong with the first clothes.', items: ['Knit and outerwear studies', 'Repeat wearers', 'Selective retail is undecided'] },
    ],
    links: [directory, journal, { label: 'Velvair Studios', href: '/ventures/velvair-studios' }, { label: 'Vesper Novale', href: '/ventures/vesper-novale' }],
  },
  {
    slug: 'velvair-studios',
    theme: 'velvair',
    positioning: 'Clothing as a form of creative growth.',
    purpose:
      'Velvair Studios makes collections as complete chapters: garments, photography, writing, and objects in one story. The current chapter is Operation Bloom. The studio is not limited to florals or pastels after this collection.',
    hero: ['A collection is a chapter.', 'Operation Bloom is the one being written now.'],
    close: 'Growth is never a finished process.\nNeither is creativity.',
    seriesName: 'Velvair Studios — Collection Notes',
    sections: [
      {
        id: 'problem',
        kicker: 'Opportunity',
        heading: 'A garment, a photograph, and a sentence are usually delivered separately.',
        paragraphs: [
          'Most releases split the product from the world around it. Velvair treats the chapter as the work: clothes, images, packaging ideas, and writing that belong to the same emotional weather. Operation Bloom is about growth, recovery, and beauty coming out of a harder season. That is the collection’s subject, not a biography invented for the brand.',
        ],
      },
      {
        id: 'bloom',
        kicker: 'Operation Bloom',
        heading: 'Three garments already have names in the record.',
        paragraphs: [
          'OB-003 After Winter Pants is the light-blue, relaxed pant with floral elements, carried in the archive as the garment the process narrowed toward. A softer pink hoodie and a unisex graphic tee sit with it. This development pass uses the working names Hoodie #7 and Men’s Tee #7 for those two pieces. They are development identifiers, not proof of a finished size run.',
          'Flower pendants and Bloom journals appear in the same record as story objects. They are part of the chapter’s imagination. They are not a catalog.',
        ],
      },
      {
        id: 'philosophy',
        kicker: 'Philosophy',
        heading: 'Softness and streetwear can occupy the same garment.',
        paragraphs: [
          'The studio is interested in color, transformation, and the point where a relaxed silhouette meets a more delicate image. Floral work belongs to this chapter. The next chapter is allowed to leave it. A studio that can only repeat its first mood has not actually started.',
        ],
      },
      {
        id: 'model',
        kicker: 'Business model',
        heading: 'Releases, not a permanent floral uniform.',
        paragraphs: [
          'The commercial idea is direct-to-consumer collections, with campaigns and occasional collaborations once there is work to collaborate on. No collaboration is announced. No price is set. Sampling is the current status, which means product and campaign are in development, not on sale.',
        ],
      },
      {
        id: 'audience',
        kicker: 'Audience',
        heading: 'People who want the story and the garment to match.',
        paragraphs: [
          'Velvair is for wearers who will follow a chapter, not only a logo. It is the narrative label in WCG’s fashion group. Kaivin stays quiet. Vesper Novale stays tailored. The relationship is operational, not stylistic.',
        ],
      },
      {
        id: 'vision',
        kicker: 'Vision',
        heading: 'More chapters, each allowed to change temperature.',
        paragraphs: [
          'Future collections should be able to change theme, palette, and mood. Photography and writing stay part of the method. Manufacturing milestones beyond sampling are not claimed.',
        ],
      },
    ],
    phases: [
      { id: '01', title: 'Chapter direction', state: 'Underway', note: 'Operation Bloom’s themes and lead garments are identified.', items: ['OB-003 After Winter Pants', 'Pink hoodie, working name Hoodie #7', 'Unisex tee, working name Men’s Tee #7'] },
      { id: '02', title: 'Sampling', state: 'Underway', note: 'Product sampling is recorded. Specs are not published because they are not final.', items: ['Garment development', 'Campaign coordination', 'Packaging concepts'] },
      { id: '03', title: 'The chapter in public', state: 'Ahead', note: 'A release only when the clothes and the story can be shown honestly.', items: ['Photography', 'Writing', 'No invented drop date'] },
      { id: '04', title: 'The next chapter', state: 'Open', note: 'A new narrative, not a sequel that repeats the flowers.', items: ['New theme', 'Possible collaborations', 'Studio method kept'] },
    ],
    links: [directory, journal, { label: 'Kaivin', href: '/ventures/kaivin' }, { label: 'Turning clothing into development', href: '/journal/turning-clothing-ideas-into-manufacturer-ready-development' }],
  },
  {
    slug: 'vesper-novale',
    theme: 'vesper',
    positioning: 'Refinement without excess.',
    purpose:
      'Vesper Novale is a fashion venture for a more structured wardrobe: tailoring, shirting, and clothes that can move between professional and social rooms. It is not streetwear, and it is not Kaivin with a sharper shoulder.',
    hero: ['Presence, held quietly.', 'Luxury is a standard to earn, not a word to print.'],
    close: 'Presence does not require excess.',
    seriesName: 'Vesper Novale — Atelier Notes',
    sections: [
      {
        id: 'problem',
        kicker: 'Opportunity',
        heading: 'WCG needed a wardrobe that is allowed to be formal.',
        paragraphs: [
          'The other fashion ventures cover essentials, narrative streetwear, alternative expression, and exhibition clothing. None of them is a tailored wardrobe. Vesper Novale exists so that gap stays open instead of being forced into a hoodie.',
        ],
      },
      {
        id: 'philosophy',
        kicker: 'Philosophy',
        heading: 'Proportion, cloth, and restraint.',
        paragraphs: [
          'The label is interested in precision, drape, and clothes that change how a person occupies a room without announcing themselves. Black, ivory, charcoal, and muted earth are the working palette. Gold as a shortcut for luxury is rejected. So is stock photography of a European street.',
        ],
      },
      {
        id: 'product',
        kicker: 'Product',
        heading: 'Menswear and womenswear, both still ahead of a collection.',
        paragraphs: [
          'The long-term categories on the record include suits, jackets, trousers, polos, shirts, knitwear, outerwear, dresses, and accessories, for men and for women. There is no season name locked, no first category chosen, and no claim of luxury-grade manufacturing. The ambition is premium. The standard has to be demonstrated later, in cloth and construction.',
        ],
      },
      {
        id: 'model',
        kicker: 'Business model',
        heading: 'Credibility before distribution.',
        paragraphs: [
          'A direct wardrobe, possibly with selective retail later, only works if the clothes justify the position. No price architecture is published. No store and no runway are claimed. The current phase is brand positioning and design language.',
        ],
      },
      {
        id: 'audience',
        kicker: 'Audience',
        heading: 'People dressing for rooms that are not a photoshoot.',
        paragraphs: [
          'The audience is someone who needs clothes for work, dinner, and the life between them, and who wants that wardrobe to feel contemporary rather than costume. Kaivin remains the everyday essential. Vesper Novale is the more constructed register.',
        ],
      },
      {
        id: 'vision',
        kicker: 'Vision',
        heading: 'A language of refinement that can survive more than one season.',
        paragraphs: [
          'Seasons, when they exist, should be coherent wardrobes. The identity already in development should stay. A replacement logo is not part of this work. Status is in development, early, and honest about that.',
        ],
      },
    ],
    phases: [
      { id: '01', title: 'Position', state: 'Underway', note: 'The label is defined against streetwear and against Kaivin.', items: ['Tailoring direction', 'Restrained palette', 'Existing identity kept'] },
      { id: '02', title: 'First category', state: 'Open', note: 'The record still lists the first product priority as an open question.', items: ['Shirting, tailoring, or separates', 'Material direction', 'No false spec'] },
      { id: '03', title: 'Make', state: 'Ahead', note: 'Sampling comes after a category is chosen.', items: ['Pattern and cloth studies', 'Men’s and women’s development', 'Construction before any luxury claim'] },
      { id: '04', title: 'A season', state: 'Open', note: 'A named season only when the wardrobe is actually a wardrobe.', items: ['Coherent offer', 'Presentation', 'Customer experience still undesigned'] },
    ],
    links: [directory, journal, { label: 'Kaivin', href: '/ventures/kaivin' }, { label: 'Separating the fashion identities', href: '/journal/decision-009-separate-kaivin-velvair-vesper-novale' }],
  },
  {
    slug: 'aftermidnightstatic',
    theme: 'ams',
    positioning: 'A quieter room for what the night brings up.',
    purpose:
      'Aftermidnightstatic is a mental-health-centered creative initiative. It began with a visual world that could have been merchandise. That store direction was rejected. The project is now a calm digital night space for anonymous honesty, reflection, and connection. It is not therapy and it is not a clothing brand.',
    hero: ['The mood was never the product.', 'The room has to be useful to the person who recognizes it.'],
    close: 'Difficult feelings can be given a room.\nThe room does not have to make them worse.',
    seriesName: 'Aftermidnightstatic — Night Notes',
    sections: [
      {
        id: 'problem',
        kicker: 'Opportunity',
        heading: 'Private thoughts rarely have a careful place to go.',
        paragraphs: [
          'Late-night feeling is easy to aestheticize and easy to ignore. Platforms either scroll past it or turn sadness into a style. Aftermidnightstatic started near that visual territory — night, static, isolation — and the archive records the turn: selling the mood mattered less than making something useful for people who recognized themselves in it.',
        ],
      },
      {
        id: 'philosophy',
        kicker: 'Philosophy',
        heading: 'Honesty without hopelessness.',
        paragraphs: [
          'The project can hold anonymous expression, creative writing, and the feeling of being awake when everything else is quiet. It should feel warm enough to stay in. It must not romanticize depression, gamify crisis, or give medical advice. The existing safety notes are part of the identity, not a footer.',
        ],
      },
      {
        id: 'product',
        kicker: 'Experience',
        heading: 'A night museum that does not exist in public yet.',
        paragraphs: [
          'Possible forms, all still design: anonymous messages, curated writing, visual essays, audio, prompts, and a small number of physical objects if they serve the room rather than a shop. Public submissions will not open until moderation, reporting, privacy, and crisis-resource handling exist. There is no live submission page.',
        ],
      },
      {
        id: 'model',
        kicker: 'Business model',
        heading: 'Usefulness is the point. A model is not settled.',
        paragraphs: [
          'No subscription, donation program, or clinical partnership is claimed. If the project ever supports itself, that decision comes after the experience is safe enough to open. A rejected clothing line is not a hidden catalog.',
        ],
      },
      {
        id: 'audience',
        kicker: 'Audience',
        heading: 'People who need a calm place, not an audience.',
        paragraphs: [
          'The audience is anyone who wants to leave a thought, read one, or sit in a space that takes feeling seriously without pushing it darker. Anonymity is a design requirement. It is also a moderation problem, which is why the project stays in design.',
        ],
      },
      {
        id: 'vision',
        kicker: 'Vision',
        heading: 'A digital night museum with the lights kept low on purpose.',
        paragraphs: [
          'The longer picture is a human, hopeful room that still looks like night. Status is evolving: concept refinement and experience design. The clothing direction remains in the archive as a previous path, not as the current one.',
        ],
      },
    ],
    phases: [
      { id: '01', title: 'Direction', state: 'Underway', note: 'The store was set aside. The night museum is the current purpose.', items: ['Mental-health experience', 'Not clinical care', 'Not apparel'] },
      { id: '02', title: 'Safety design', state: 'Underway', note: 'Policies before any public writing box.', items: ['Moderation', 'Reporting', 'Crisis resources', 'No self-harm imagery'] },
      { id: '03', title: 'A first room', state: 'Ahead', note: 'A small, curated experience rather than an open feed.', items: ['Curated writing', 'Calm interface', 'Anonymous by default'] },
      { id: '04', title: 'Participation', state: 'Open', note: 'Public submissions only after the room can hold them.', items: ['Community notes', 'Audio or objects if they help', 'No growth target that compromises safety'] },
    ],
    links: [directory, journal, { label: 'When it stopped being a store', href: '/archive/when-aftermidnightstatic-stopped-being-a-store' }, { label: 'CanWeJustAllLove', href: '/ventures/canwejustalllove' }],
  },
  {
    slug: 'canwejustalllove',
    theme: 'love',
    positioning: 'A simple question with a larger meaning.',
    purpose:
      'CanWeJustAllLove is a creative investigation of connection: empathy, conflict, vulnerability, and the difficulty of treating other people well. The name is a question. It is not a slogan, a nonprofit, or a promise that kindness fixes everything.',
    hero: ['Can we just all love?', 'The question is allowed to stay unanswered.'],
    close: 'Can we just all love?\nThe question is simple.\nLiving it is the work.',
    seriesName: 'CanWeJustAllLove — Question Notes',
    sections: [
      {
        id: 'problem',
        kicker: 'Opportunity',
        heading: 'Connection is often sold as a mood.',
        paragraphs: [
          'A heart graphic and a positive line can travel faster than a real account of how people treat each other. This project keeps the question and refuses the shortcut. Love here includes friendship, family, respect, patience, and forgiveness. It also includes anger, fear, and division, because those are part of the same human record.',
        ],
      },
      {
        id: 'philosophy',
        kicker: 'Philosophy',
        heading: 'Tenderness and discomfort can share a project.',
        paragraphs: [
          'The existing record describes a creative investigation, not a unity campaign. The work should let complicated feelings stay complicated. It should not suggest that love, by itself, resolves structural or personal harm. Encouragement is welcome. Simplification is not.',
        ],
      },
      {
        id: 'product',
        kicker: 'Forms',
        heading: 'Writing, image, and possibly clothing — none of it fixed.',
        paragraphs: [
          'The project may move through stories, interviews, photography, short films, installations, publications, and message-led apparel. Apparel is one possible medium, not the definition of the venture. No approved graphic, donation program, or community partnership is on the record, so none is claimed.',
        ],
      },
      {
        id: 'model',
        kicker: 'Business model',
        heading: 'The form can earn support later. The question comes first.',
        paragraphs: [
          'There is no settled business model. If clothing or publications are made, they would be creative work, not a charity appeal. No percentage of anything is pledged. No partner is named.',
        ],
      },
      {
        id: 'audience',
        kicker: 'Audience',
        heading: 'People willing to sit with the question.',
        paragraphs: [
          'The audience is not a demographic slice. It is anyone who recognizes that getting along with other people is work, and who does not need that work translated into a slogan on a shirt before it has been thought through.',
        ],
      },
      {
        id: 'vision',
        kicker: 'Vision',
        heading: 'A body of work that can outgrow a single line.',
        paragraphs: [
          'The name should remain a question even if the project later includes objects. Status is in development: thematic direction, with no public platform. The prior record’s honesty about anger and contradiction stays in force.',
        ],
      },
    ],
    phases: [
      { id: '01', title: 'The question', state: 'Underway', note: 'The name and the refusal of generic positivity are established.', items: ['Empathy without slogans', 'Conflict allowed in the frame'] },
      { id: '02', title: 'First works', state: 'Ahead', note: 'Writing and image before a product line.', items: ['Essays or stories', 'Photography if it is specific', 'No heart-as-logo'] },
      { id: '03', title: 'Objects', state: 'Open', note: 'Apparel only if a piece can carry an idea without flattening it.', items: ['Message-led garments as studies', 'No charity claim'] },
      { id: '04', title: 'A public form', state: 'Open', note: 'A platform or event only after there is work to gather around.', items: ['Community stories with consent', 'Collaborations unnamed until real'] },
    ],
    links: [directory, journal, { label: 'Aftermidnightstatic', href: '/ventures/aftermidnightstatic' }, { label: 'Eternal Consequences', href: '/ventures/eternal-consequences' }],
  },
  {
    slug: 'eternal-consequences',
    theme: 'eternal',
    positioning: 'Every direction leaves something behind.',
    purpose:
      'Eternal Consequences is an early fashion and creative venture. Its working subject is choice: the path a person takes, and what that path leaves behind. The prior public record left the philosophy open. This page records the working direction without pretending a collection exists. It is not a religious organization.',
    hero: ['A decision continues past the moment it is made.', 'The clothes, when they exist, have to be able to hold that idea.'],
    close: 'The path is chosen in the present.\nIts consequences continue beyond it.',
    seriesName: 'Eternal Consequences — Direction Notes',
    sections: [
      {
        id: 'problem',
        kicker: 'Opportunity',
        heading: 'The label had a name before it had a point of view.',
        paragraphs: [
          'Eternal Consequences entered the fashion ecosystem as a developing file: related to the other labels, not yet distinct from them. A name that sounds severe is not a philosophy. The working direction now under development is accountability and direction — how present choices shape what a person becomes — told through clothing and image rather than through a sermon.',
        ],
      },
      {
        id: 'philosophy',
        kicker: 'Philosophy',
        heading: 'Reflection, not threat.',
        paragraphs: [
          'Choice, consequence, discipline, change, and the possibility of taking a better path are the ideas being studied. Fear is a weak brief. The work should ask someone to look at a decision, not frighten them into one. No denomination, doctrine, or sacred symbol is part of the record, and none is added here.',
        ],
      },
      {
        id: 'product',
        kicker: 'Product',
        heading: 'Graphic and conceptual clothing, still without a spec.',
        paragraphs: [
          'Potential mediums are hoodies, tees, outerwear, accessories, typography, and photography. No design file is approved on the public record, so no garment is described as finished. The label may carry stronger graphics than Kaivin. That contrast is a hypothesis, not a collection plan with dates.',
        ],
      },
      {
        id: 'model',
        kicker: 'Business model',
        heading: 'A creative label, when there is a label to sell.',
        paragraphs: [
          'If the work becomes a product, the path is the same honest one used elsewhere in the fashion group: make the piece, then talk about selling it. No price, no drop, and no moral authority are claimed. The status remains in development.',
        ],
      },
      {
        id: 'audience',
        kicker: 'Audience',
        heading: 'People who already think about the next decision.',
        paragraphs: [
          'The audience is someone willing to wear an idea that is serious without being punitive. The label does not speak for a congregation. It speaks, eventually, through garments and statements that can be disagreed with.',
        ],
      },
      {
        id: 'vision',
        kicker: 'Vision',
        heading: 'Several readings of the same idea, over time.',
        paragraphs: [
          'Later collections could approach direction, regret, repair, or change without freezing the first interpretation. Until product and visual identity are actually resolved, this page is a development position. The open questions on the older record — philosophy, category, identity — are narrower now, and they are not closed.',
        ],
      },
    ],
    phases: [
      { id: '01', title: 'Working subject', state: 'Underway', note: 'Choice and consequence are the current brief. They were not a finished doctrine in the prior record.', items: ['Not a church', 'Not fear marketing', 'Distinct from Kaivin’s material focus'] },
      { id: '02', title: 'Visual studies', state: 'Ahead', note: 'Type, symbol, and photograph before a product.', items: ['Restrained color', 'No imported religious iconography'] },
      { id: '03', title: 'Garment studies', state: 'Open', note: 'Graphics only when they can carry the idea.', items: ['Tee and hoodie studies', 'No invented manufacturing milestone'] },
      { id: '04', title: 'A collection', state: 'Open', note: 'One coherent reading, then another.', items: ['Chapter structure', 'Public identity still ahead'] },
    ],
    links: [directory, journal, { label: 'Kaivin', href: '/ventures/kaivin' }, { label: 'CanWeJustAllLove', href: '/ventures/canwejustalllove' }],
  },
  {
    slug: 'last-exit',
    theme: 'exit',
    positioning: 'The road is better together.',
    purpose:
      'Last Exit is a connected driving platform for crews: shared routes, group coordination, and car culture practiced legally. It started as a live convoy map and widened because a map alone could not keep a group together. It is not a racing app.',
    hero: ['A group of cars is a social problem.', 'The map was only the first sketch.'],
    close: 'Different destinations.\nOne shared journey.',
    seriesName: 'Last Exit — Road Notes',
    sections: [
      {
        id: 'problem',
        kicker: 'Opportunity',
        heading: 'Driving together still falls apart across apps.',
        paragraphs: [
          'A crew trying to stay together already juggles a map, a group chat, a playlist, and someone calling out a missed exit. Last Exit began as a way to see the convoy. Research recorded in the archive showed the harder problems: unreliable location, broken formation, and communication that becomes distracting. The product has to be useful at speed without asking the driver to look at it.',
        ],
      },
      {
        id: 'product',
        kicker: 'Product',
        heading: 'Crews, routes, and a live session that ends.',
        paragraphs: [
          'The architecture under design includes Drive, Crews, a live map, Routes, communication, Events, Garage, media, and discovery. Location sharing has to be opt-in, limited to an active drive, and controlled by the person being located. Permanent public location history is out of scope. Voice and chat have to be designed against distraction.',
          'iOS, Android, CarPlay, and Android Auto are platform intentions, not current apps. Vehicle displays would have to pass the relevant platform rules and distraction guidelines. A phone feature is not automatically a dashboard feature. Shared music means an approved integration, not a way around a music service.',
        ],
      },
      {
        id: 'safety',
        kicker: 'Safety',
        heading: 'Legal driving is the product constraint.',
        paragraphs: [
          'There will be no public-road speed competition, no evasion tools, and no leaderboard that rewards dangerous driving. Speed, if shown at all, belongs to navigation or safety. The existing notes already require opt-in location, no default public tracking, and no encouragement of reckless driving. Those notes stay binding.',
        ],
      },
      {
        id: 'model',
        kicker: 'Business model',
        heading: 'Membership and tools, never the dangerous behavior.',
        paragraphs: [
          'Possible later revenue includes optional membership, crew tools, event support, and approved automotive partnerships. Location data and unsafe driving are not products. Nothing is for sale. Status is prototype: concept and feature architecture, not a public network.',
        ],
      },
      {
        id: 'audience',
        kicker: 'Audience',
        heading: 'Crews, clubs, and friends who already drive together.',
        paragraphs: [
          'The audience is organized groups and informal ones: people who meet, cruise, and want the practical layer — route, regroup, vehicle, memory — without turning the drive into a performance of risk.',
        ],
      },
      {
        id: 'vision',
        kicker: 'Vision',
        heading: 'Automotive culture with the coordination taken seriously.',
        paragraphs: [
          'The longer picture is a home for crews, routes, events, and vehicle stories. Media and photography can live there. Racing culture does not. The current work is the architecture and the safety frame, which is the correct order.',
        ],
      },
    ],
    phases: [
      { id: '01', title: 'Crew architecture', state: 'Underway', note: 'Profiles, garage, and the safety frame are designed, not launched.', items: ['Crews before individual clout', 'Opt-in location', 'No racing mechanics'] },
      { id: '02', title: 'Drive session', state: 'Ahead', note: 'A temporary shared map with communication that respects the driver.', items: ['Route and regroup', 'Session-scoped location', 'Distraction review'] },
      { id: '03', title: 'Native apps', state: 'Open', note: 'Phone applications before any vehicle-screen claim.', items: ['iOS and Android as intentions', 'CarPlay and Android Auto only if eligible'] },
      { id: '04', title: 'Culture around the drive', state: 'Open', note: 'Events, media, and music integrations after the drive itself is responsible.', items: ['Meets and cruises', 'Approved music services', 'No monetized location history'] },
    ],
    links: [directory, journal, { label: 'Never just a moving map', href: '/archive/last-exit-was-never-just-a-moving-map' }, { label: 'HQ OS', href: '/ventures/wcg-hq-os' }],
  },
  {
    slug: 'ora',
    theme: 'ora',
    positioning: 'A character with an inner world.',
    purpose:
      'Ora is an experimental collectible character. The figure, the headphones, and the question of a recognizable silhouette came before a finished brand system. Ora is not a software product, not a finance app, and not another assistant.',
    hero: ['A category became a person.', 'The headphones suggested a private soundtrack.'],
    close: 'A character has to be recognizable before the world around it is finished.',
    seriesName: 'Ora — Character Notes',
    sections: [
      {
        id: 'problem',
        kicker: 'Opportunity',
        heading: '“A collectible brand” was a category, not a character.',
        paragraphs: [
          'The archive is plain about the sequence. WCG wanted to explore designer figures. Early studies asked what makes a character readable at a distance, which accessories belong to the body, and whether a figure can survive more than one colorway. Ora was the answer that stuck. The headphones turned a blank form into someone who seemed to be listening to something private.',
        ],
      },
      {
        id: 'philosophy',
        kicker: 'Philosophy',
        heading: 'Personality before a production run.',
        paragraphs: [
          'The object has to feel like a character, not a mascot added to a product line. Music, privacy, and curiosity are the notes already attached to the headphones. Story, proportions, and material are still open questions on the record. This page does not close them.',
        ],
      },
      {
        id: 'product',
        kicker: 'Product',
        heading: 'A figure system that has not been manufactured.',
        paragraphs: [
          'The concept includes a core figure, colorways, accessories, packaging studies, and the possibility of later art or apparel. No figure has been produced for sale. No sold-out launch, edition size, or material spec is real. Brand name, size, price, and release model remain undecided. Ora is the character name in use while those decisions stay open.',
        ],
      },
      {
        id: 'model',
        kicker: 'Business model',
        heading: 'Collecting only works if the object exists.',
        paragraphs: [
          'A future model could include figures, limited colorways, and small collaborations. None of that is operating. Price is an open question precisely because manufacturing cost is unknown. Digital content might support the character later. It is not a substitute for the figure, and it is not a separate app.',
        ],
      },
      {
        id: 'audience',
        kicker: 'Audience',
        heading: 'People who collect objects with a point of view.',
        paragraphs: [
          'The audience, if the object is made, is collectors and people drawn to character-led products. Until a material, a size, and a price exist, that audience is a hypothesis. WCG’s role is character and product development inside an experimental concept, not a toy company already in market.',
        ],
      },
      {
        id: 'vision',
        kicker: 'Vision',
        heading: 'One character, then a world only if the character holds.',
        paragraphs: [
          'Ora may become a small collectible brand or remain a study inside the product lab. Additional characters are an open question and not a lineup. Status is prototype: character design and product concept. The relationship to WCG is experimental, which is the accurate word.',
        ],
      },
    ],
    phases: [
      { id: '01', title: 'Character', state: 'Underway', note: 'Silhouette, headphones, and the shift from category to character are recorded.', items: ['Ora as the working identity', 'Inner world suggested, not fully written'] },
      { id: '02', title: 'Studies', state: 'Underway', note: 'Shape, color, and packaging experiments. No factory.', items: ['Colorways as studies', 'Packaging experiments', 'No material claim'] },
      { id: '03', title: 'A makeable figure', state: 'Open', note: 'Size, material, and cost have to be chosen before a release model.', items: ['Manufacturing approach', 'Price only after cost', 'No fake edition'] },
      { id: '04', title: 'A world', state: 'Open', note: 'Art, apparel, or more characters only after one figure is coherent.', items: ['Collaborations unnamed', 'Digital support, not a separate product'] },
    ],
    links: [directory, journal, { label: 'Before Ora had a name', href: '/archive/before-ora-had-a-name' }, { label: 'Hour25', href: '/ventures/hour25' }],
  },
]

export const portfolioBySlug: Record<string, PortfolioEditorial> = Object.fromEntries(
  portfolioEditorials.map((entry) => [entry.slug, entry]),
)

export const portfolioSlugs = portfolioEditorials.map((entry) => entry.slug)
