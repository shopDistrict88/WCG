/** Commercial pages. Only services the company can actually discuss with a client. */

export type GrowthLink = { href: string; label: string }

export type GrowthSection = {
  id: string
  heading: string
  paragraphs: string[]
}

export type GrowthPoints = {
  heading: string
  items: string[]
}

export type GrowthFaq = { q: string; a: string }

export type GrowthPage = {
  slug: string
  path: string
  seoTitle: string
  seoDescription: string
  h1: string
  kicker: string
  lede: string
  sections: GrowthSection[]
  points?: GrowthPoints[]
  faqs?: GrowthFaq[]
  links: GrowthLink[]
}

const inquire: GrowthLink = { href: '/start-a-project', label: 'Start a project' }
const pricing: GrowthLink = { href: '/pricing', label: 'How pricing works' }
const services: GrowthLink = { href: '/services', label: 'All services' }

export const servicePages: GrowthPage[] = [
  {
    slug: 'web-design',
    path: '/services/web-design',
    seoTitle: 'Affordable Web Design Raleigh NC | WCG',
    seoDescription:
      'Custom websites for Raleigh businesses and independent brands. Design, development, redesign, and upkeep through Wilson Collective Group.',
    h1: 'Websites designed around the business, not a template.',
    kicker: 'Websites',
    lede:
      'Wilson Collective Group designs and builds websites for its own ventures and for selected businesses. The work covers a first site, a rebuild of a site that no longer fits, and the unglamorous upkeep after launch. Affordable here means a scoped project with a written quote. It does not mean the lowest bid in Raleigh, and it does not mean a page assembled from a theme.',
    sections: [
      {
        id: 'what',
        heading: 'What a project can include',
        paragraphs: [
          'A typical business site needs a clear offer, a way to be contacted, and pages that still make sense on a phone. Depending on the brief, that can be a company site, a portfolio, a landing page for one offer, or a content site with a journal. The page should be readable, keyboard-accessible, and fast enough that the first screen is not waiting on unused code.',
          'Development can include the front end, a content structure an editor can actually maintain, forms that reach a real inbox, and integrations the business already uses. Authentication, accounts, and custom databases are scoped only when the business needs them. They are not added to make a brochure look like software.',
        ],
      },
      {
        id: 'who',
        heading: 'Who this is for',
        paragraphs: [
          'Independent businesses, founders, and organizations in Raleigh, the Triangle, and elsewhere in the United States that need a public site with a specific job. If the job is an online store with a catalog and checkout, that is a different page. If the job is an internal dashboard, that is software, not a marketing site.',
        ],
      },
      {
        id: 'maintain',
        heading: 'Redesign and after launch',
        paragraphs: [
          'A redesign is warranted when the current site hides the offer, fails on a phone, or cannot be updated without a developer for every sentence. It is not warranted because a trend changed. The useful question is what the next visitor cannot do.',
          'Maintenance, when agreed, covers updates, small fixes, and keeping the site deployable. It is not a promise of round-the-clock monitoring. Hosting, domain registration, and third-party tools stay in the client’s name unless a written agreement says otherwise. Those bills are separate from the design fee.',
        ],
      },
    ],
    points: [
      {
        heading: 'How a website project moves',
        items: [
          'A short brief: what the site must do, who it is for, and what already exists.',
          'A written scope and quote before build.',
          'Structure, then design, then build, with a review at each step.',
          'A launch checklist: links, forms, titles, and a way to edit the pages that will change.',
          'Support only if it is part of the agreement.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do you publish package prices for websites?',
        a: 'No. Website cost depends on the number of templates, the content, and whether the site needs accounts, commerce, or integrations. The quote is written for that scope. There is no public menu that pretends every business site costs the same amount.',
      },
      {
        q: 'Can you work with a business outside Raleigh?',
        a: 'Yes. The studio is based in Raleigh. Design reviews, builds, and launches can happen remotely across the United States.',
      },
    ],
    links: [
      { href: '/services/ecommerce-development', label: 'Online stores' },
      { href: '/services/branding', label: 'Branding' },
      { href: '/locations/raleigh', label: 'Raleigh' },
      { href: '/work', label: 'Selected work' },
      pricing,
      inquire,
    ],
  },
  {
    slug: 'ecommerce-development',
    path: '/services/ecommerce-development',
    seoTitle: 'E-commerce Website Development Raleigh | WCG',
    seoDescription:
      'Online stores with catalogs, checkout, and order operations. Wilson Collective Group builds commerce for real inventory, not a mock shop.',
    h1: 'An online store has to survive an actual order.',
    kicker: 'Commerce',
    lede:
      'An e-commerce project at Wilson Collective Group is a storefront plus the work around an order: product information, payment, shipping expectations, and a way to know what sold. District88, the company’s culture and commerce platform, is still in development and is not a public marketplace. It is evidence of how the studio thinks about commerce. It is not a store a client can turn on.',
    sections: [
      {
        id: 'scope',
        heading: 'What gets decided before a theme is chosen',
        paragraphs: [
          'A catalog needs honest product data: name, price, variants, and what happens when an item is gone. Checkout needs a payment provider the business can actually open an account with. Shipping, tax, and returns are business rules, not decorations on a product page.',
          'Accounts, wishlists, and subscriptions are included only when they change the purchase. A small catalog with a clear checkout is often the right first store. A marketplace with many sellers is a different product, and it is not implied by a shop build.',
        ],
      },
      {
        id: 'limits',
        heading: 'What this page will not promise',
        paragraphs: [
          'WCG does not claim licensed escrow, guaranteed conversion rates, or a revenue number from a new store. Payment holding inside a marketplace, if one is built, is a payments workflow. It is not a license. Authentication of physical goods, where it matters, reduces risk and does not eliminate it.',
        ],
      },
    ],
    points: [
      {
        heading: 'A store project usually covers',
        items: [
          'Product structure and the pages a buyer needs.',
          'A payment integration the business owns.',
          'Basic order and inventory behavior.',
          'Shipping and policy pages written from the business’s actual rules.',
          'A handoff so someone other than the developer can add a product.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is District88 a store I can sell on?',
        a: 'No. District88 is an independent venture in development. It is not open as a public marketplace.',
      },
    ],
    links: [
      { href: '/ventures/district88', label: 'District88' },
      { href: '/services/web-design', label: 'Websites' },
      { href: '/services/clothing-brand-development', label: 'Clothing brands' },
      pricing,
      inquire,
    ],
  },
  {
    slug: 'software-development',
    path: '/services/software-development',
    seoTitle: 'Custom Software Development Raleigh NC | WCG',
    seoDescription:
      'Custom software, dashboards, and workflow tools for a specific operation. HQ OS and Willa are internal builds, not products for sale.',
    h1: 'Software shaped around one operation.',
    kicker: 'Software',
    lede:
      'Wilson Collective Group builds software when a spreadsheet or a generic app is hiding the work. The public examples are internal. WCG HQ OS is an operating system for the company’s own ventures, not a commercial dashboard. Willa is a research project for permissioned assistance. Neither is a product a client can subscribe to. Both show the kind of problem the studio will take on: context, permissions, and a record of what actually happened.',
    sections: [
      {
        id: 'kinds',
        heading: 'The kinds of software this covers',
        paragraphs: [
          'Internal tools, project records, simple customer records, and the glue between systems a business already pays for. Automation means removing a repeated step that has a clear input and output. It does not mean an unattended agent that sends money or messages on its own.',
          'An app idea is treated as a product, not a screen. The first work is who uses it, what must be true on day one, and what can wait. Native iOS and Android, CarPlay, and Android Auto are not claimed as shipped client work. If a mobile product is the right shape, it is scoped as a build, with platform rules included, not assumed.',
          'Practical uses of existing AI tools can be part of a workflow: drafting, sorting, or retrieval against approved information. Willa’s rule applies to client work as well. Suggesting, preparing, asking for approval, and executing are different states. A tool should not describe an action as done when a person has not approved it.',
        ],
      },
    ],
    points: [
      {
        heading: 'A software conversation starts with',
        items: [
          'The job the software replaces or records.',
          'Who is allowed to see and change each kind of record.',
          'What can be bought off the shelf instead of built.',
          'A first version small enough to learn from.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I hire WCG to install Willa or HQ OS?',
        a: 'No. Both are internal development. A client project would be new software for that client’s operation, scoped and quoted on its own.',
      },
      {
        q: 'Do you guarantee that an app will be approved by Apple or Google?',
        a: 'No. Store review and in-car platform rules belong to those companies. A build can be prepared to meet published requirements. Approval is not something this studio can promise.',
      },
    ],
    links: [
      { href: '/ventures/wcg-hq-os', label: 'HQ OS' },
      { href: '/ventures/willa', label: 'Willa' },
      { href: '/ventures/last-exit', label: 'Last Exit' },
      { href: '/services/web-design', label: 'Websites' },
      pricing,
      inquire,
    ],
  },
  {
    slug: 'digital-marketing',
    path: '/services/digital-marketing',
    seoTitle: 'Digital Marketing for Independent Businesses | WCG',
    seoDescription:
      'Campaign planning, content, and search foundations for small businesses. No guaranteed rankings, followers, leads, or ad results.',
    h1: 'Marketing tied to a specific offer.',
    kicker: 'Marketing',
    lede:
      'Marketing work at Wilson Collective Group is planning and making: who the offer is for, what the site and the posts should say, and whether the pages can be found for the words a customer would actually type. It is not a promise of revenue, follower counts, or a first-page ranking. Paid media buying is not a standing service. If advertising is part of a brief, the studio can help with the message and the page it lands on. Spend and account ownership stay with the business.',
    sections: [
      {
        id: 'includes',
        heading: 'What is actually on offer',
        paragraphs: [
          'A content plan for a defined period. Page and profile copy. Creative direction for a campaign. On-site search work: titles, descriptions, internal links, and pages that answer a real question. Local visibility starts with accurate business information and a site that states where the company works. It does not start with a stack of city pages that repeat the same paragraph.',
          'Social media work is consistency and a point of view, not a posting quota. The useful measure is whether a stranger can tell what the business does. Vanity metrics are not a deliverable.',
        ],
      },
      {
        id: 'seo',
        heading: 'Search work without a ranking guarantee',
        paragraphs: [
          'Search improvement is slow and depends on the site, the competition, and whether the business has something specific to say. WCG will not sell a guarantee of position. The work that can be finished is technical and editorial: one clear page per offer, unique titles, crawlable text, and writing that matches the service.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Will this put my business on the first page of Google?',
        a: 'No one honest can promise that. The work makes the site clearer to people and to crawlers. Rankings are an outcome, not a line item.',
      },
    ],
    links: [
      { href: '/services/web-design', label: 'Websites' },
      { href: '/services/branding', label: 'Branding' },
      { href: '/journal', label: 'Journal' },
      pricing,
      inquire,
    ],
  },
  {
    slug: 'branding',
    path: '/services/branding',
    seoTitle: 'Branding for Independent Businesses | WCG',
    seoDescription:
      'Naming, positioning, visual identity, and guidelines for a business that needs more than a logo. Studio based in Raleigh.',
    h1: 'A brand is the reason the work looks related.',
    kicker: 'Branding',
    lede:
      'Branding at Wilson Collective Group is the set of decisions that keep a name, a sentence, and a visual system from contradicting each other. A logo can be part of that. A logo alone is not a brand, and it is not a business. The studio does this work for its own ventures and for selected clients who need the foundation before a site or a product.',
    sections: [
      {
        id: 'scope',
        heading: 'What a brand project can hold',
        paragraphs: [
          'A positioning statement that says who the work is for and what it refuses to be. A name, when naming is actually open. A wordmark or logo, type, color, and the few rules that stop the next asset from drifting. Messaging for the site and for a first announcement. A short guide the next person can follow.',
          'Audience research here means reading the category and talking to the founder. It is not a purchased panel presented as proof of demand. Graphic design for a campaign, a deck, or a package can sit inside the same relationship when the identity exists to judge it against.',
        ],
      },
      {
        id: 'creative',
        heading: 'Creative direction',
        paragraphs: [
          'Creative direction is the choice of what a photograph, a page, and a sentence are doing together. It is offered when there is a body of work to direct. It is not a moodboard sold as a strategy. Photography is part of some ventures and of WCG Living’s residential work. This page does not advertise a general photo studio, a roster of photographers, or equipment.',
        ],
      },
    ],
    points: [
      {
        heading: 'Usually in the file at the end',
        items: [
          'Name and a one-paragraph position, if those were in scope.',
          'Logo or wordmark files and the type and color decisions.',
          'A short guide: what to repeat, what to avoid.',
          'The lines the website should use first.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a logo package the same as brand development?',
        a: 'No. A logo is a mark. Brand development is the position, the language, and the rules that tell the next page whether it belongs.',
      },
    ],
    links: [
      { href: '/services/clothing-brand-development', label: 'Clothing brands' },
      { href: '/services/web-design', label: 'Websites' },
      { href: '/services/venture-studio', label: 'Venture studio' },
      { href: '/capabilities', label: 'Internal capabilities' },
      pricing,
      inquire,
    ],
  },
  {
    slug: 'clothing-brand-development',
    path: '/services/clothing-brand-development',
    seoTitle: 'Clothing Brand Development Services | WCG',
    seoDescription:
      'Help developing a clothing brand: identity, garment concepts, tech packs, and a site plan. Internal labels are studies, not client cases.',
    h1: 'A clothing idea still has to become a garment.',
    kicker: 'Fashion',
    lede:
      'Wilson Collective Group develops its own clothing ventures, including Divergent Studios, BITHXR, Velvair Studios, Kaivin, and Vesper Novale. Those pages are the record of that work. They are not completed jobs for outside clients, and they are not a catalog for sale. The same sequence can be used with a founder who wants a brand of their own: concept, position, identity, garment direction, technical files, and a plan for a site. WCG does not own factories.',
    sections: [
      {
        id: 'sequence',
        heading: 'The sequence, without pretending it is finished',
        paragraphs: [
          'Brand concept and who the clothing is for. A name, if one is needed. A position that is more specific than “premium” or “streetwear.” Visual identity that can live on a label, a page, and a photograph. Garment concepts with a reason for the silhouette and the cloth. Technical packages a manufacturer could read, when the design is far enough along. Sampling and fit are a later phase, and they depend on a factory relationship that has to be earned. Packaging, a website, and a launch plan come after there is a product to describe.',
          'None of the company’s own fashion ventures is presented as a finished commercial collection. Specifications on those pages, including weights and historical price targets, are development notes. A client project would be labeled as client work and would not borrow those notes as if they were results.',
        ],
      },
    ],
    points: [
      {
        heading: 'What this is not',
        items: [
          'A manufacturer, a showroom, or a guarantee of a production slot.',
          'A claim that an internal concept was made for a client.',
          'A price list for starting a brand. Cost follows the number of styles and how far sampling goes.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can you introduce me to a factory?',
        a: 'Manufacturing coordination is a capability, not a promise of a supplier. Introductions depend on the garment and on whether a factory is willing. WCG does not own production.',
      },
    ],
    links: [
      { href: '/ventures/divergent-studios', label: 'Divergent Studios' },
      { href: '/ventures/bithxr', label: 'BITHXR' },
      { href: '/ventures/velvair-studios', label: 'Velvair Studios' },
      { href: '/ventures/kaivin', label: 'Kaivin' },
      { href: '/ventures/vesper-novale', label: 'Vesper Novale' },
      { href: '/services/branding', label: 'Branding' },
      { href: '/services/ecommerce-development', label: 'Online stores' },
      pricing,
      inquire,
    ],
  },
  {
    slug: 'venture-studio',
    path: '/services/venture-studio',
    seoTitle: 'Venture Studio Raleigh NC | Wilson Collective Group',
    seoDescription:
      'A Raleigh venture studio that builds its own companies and works with selected founders. Not a venture capital fund.',
    h1: 'A studio that starts companies, and sometimes helps someone else start one.',
    kicker: 'Venture studio',
    lede:
      'Wilson Collective Group is an independent venture studio in Raleigh. Most of the portfolio is the company’s own work: fashion, software, culture, a beverage concept, artist services in development. Client work is a second line, taken when the studio can contribute something specific. The company does not invest other people’s money, and applying is not an application for funding.',
    sections: [
      {
        id: 'model',
        heading: 'What the studio model means here',
        paragraphs: [
          'Shared infrastructure is the uninteresting advantage: one design system, one way of writing a public record, and tools such as HQ OS for the company’s own operations. A new venture does not have to invent a company from a blank folder. It also does not inherit a fake operating history.',
          'Startup and small-business help, when it is a fit, is practical: position, name, site, product plan, and the sequence before a launch. It is not legal formation, tax advice, accounting, or a securities offering. Those require licensed professionals. WCG will say so rather than approximate them.',
          'Business consulting on this site means that practical sequence. It is not a retainer that claims to manage a company the studio does not know.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are you a startup incubator or an investor?',
        a: 'No. There is no cohort, no demo day, and no fund. Some founders are taken on as project partners. Many ideas are declined.',
      },
      {
        q: 'Can you form my LLC?',
        a: 'No. Business formation with the state, tax registration, and operating agreements belong to attorneys and accountants. The studio can build the brand and the site around a company that already exists, or alongside counsel the founder hires.',
      },
    ],
    links: [
      { href: '/company', label: 'The company' },
      { href: '/ventures', label: 'Ventures' },
      { href: '/founder', label: 'Founder' },
      { href: '/services/branding', label: 'Branding' },
      { href: '/services/web-design', label: 'Websites' },
      { href: '/apply', label: 'Apply to collaborate' },
      pricing,
      inquire,
    ],
  },
  {
    slug: 'artist-development',
    path: '/services/artist-development',
    seoTitle: 'Independent Artist Development Raleigh | WCG',
    seoDescription:
      'Websites, press kits, and release organization for independent artists through Offstage Office. Not a talent agency. No booking guarantees.',
    h1: 'The work around the music, without taking the music.',
    kicker: 'Artists',
    lede:
      'Offstage Office is Wilson Collective Group’s artist-services venture. It is in production in a narrow sense: the service, the site system, and a first client workflow are being built. It is not a launched agency and it does not have a public roster. The help being designed is practical. A one-page site, music links, a biography, an electronic press kit, and a release plan that matches the page. A development target of $300 has been recorded for that one-page entry. It is not a checkout, and it is not a career.',
    sections: [
      {
        id: 'line',
        heading: 'The line this service will not cross',
        paragraphs: [
          'A service agreement can cover a site, a biography, a rollout, and a revision cycle. It is not a management deal, a publishing agreement, or a recording contract. The artist keeps the name and the music. Files delivered should leave with the artist. Booking inquiries can be organized on a page. They are not a promise of shows, and the company is not a licensed talent agency.',
          'Music marketing, in this context, is the release plan and the assets that support it. It is not a guarantee of streams, playlists, or press. An artist website is useful when a venue, a curator, or a listener can find the music, the story, and a way to write back. Merchandise and education about the business of music are later parts of the same map, not current products.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do you manage artists or book tours?',
        a: 'No. Offstage Office is being built as a service company. It does not sign artists to management, and it does not guarantee bookings, deals, or streams.',
      },
      {
        q: 'Can I buy the $300 website today?',
        a: 'No. Three hundred dollars is the development target for a one-page artist site. There is no public checkout for it.',
      },
    ],
    links: [
      { href: '/ventures/offstage-office', label: 'Offstage Office' },
      { href: '/entertainment/artists', label: 'Entertainment' },
      { href: '/services/web-design', label: 'Websites' },
      { href: '/services/branding', label: 'Branding' },
      pricing,
      inquire,
    ],
  },
]

export const placePages: GrowthPage[] = [
  {
    slug: 'raleigh',
    path: '/locations/raleigh',
    seoTitle: 'Web Design & Branding in Raleigh NC | WCG',
    seoDescription:
      'Raleigh-based website, branding, and venture development for small businesses, artists, and founders. Remote work across the Triangle and the US.',
    h1: 'Based in Raleigh. The work can start here.',
    kicker: 'Raleigh, North Carolina',
    lede:
      'Wilson Collective Group LLC is based in Raleigh, North Carolina. The company builds its own ventures from here and takes selected project work from businesses, founders, and artists. There is no published street-front office and no claim of a staffed studio in every neighborhood. People in Raleigh can reach the company by the project form or by email.',
    sections: [
      {
        id: 'local',
        heading: 'What Raleigh businesses usually need first',
        paragraphs: [
          'A site that states the offer, the service area, and a way to inquire. A name and a visual system that still match six months later. A search foundation that uses the city’s name where it is true, instead of repeating it in every heading. Restaurants, retailers, studios, and trades differ in the details — hours, menus, catalogs, booking — and those details belong in the scope, not in a copied city page.',
          'The studio can work with people in Downtown Raleigh, North Raleigh, Brier Creek, Cary, Durham, Apex, Morrisville, Wake Forest, Garner, Holly Springs, Knightdale, Chapel Hill, and Research Triangle Park. That list is a service area, not a set of offices. Meetings can be remote. An in-person meeting in Raleigh can be arranged when it helps the project. It is not a walk-in shop.',
        ],
      },
    ],
    links: [
      services,
      { href: '/locations/research-triangle', label: 'Research Triangle' },
      { href: '/services/web-design', label: 'Websites' },
      { href: '/services/branding', label: 'Branding' },
      { href: '/contact', label: 'Contact' },
      inquire,
    ],
  },
  {
    slug: 'research-triangle',
    path: '/locations/research-triangle',
    seoTitle: 'Creative Services in the Research Triangle | WCG',
    seoDescription:
      'Website, branding, and business development for founders and organizations in Raleigh, Durham, Chapel Hill, and Research Triangle Park.',
    h1: 'The Triangle is a service area, not a second headquarters.',
    kicker: 'Research Triangle',
    lede:
      'Raleigh, Durham, Chapel Hill, and Research Triangle Park share customers more often than they share a commute. Wilson Collective Group is based in Raleigh and works with people across that region without opening an office in each city. The services are the same ones on the services index: sites, brands, selected software, and venture development. The local fact is proximity, not a fabricated address.',
    sections: [
      {
        id: 'who',
        heading: 'Who this is written for',
        paragraphs: [
          'Founders and small organizations in the Triangle who need a public presence before they need a department. A university-adjacent project, a local service business, and an independent label do not need the same site. They do need someone who will say which parts are in scope and which parts are still ideas.',
          'WCG does not claim partnerships with Research Triangle Park, the universities, or local chambers. Those relationships would be named only after they exist.',
        ],
      },
    ],
    links: [
      { href: '/locations/raleigh', label: 'Raleigh' },
      { href: '/locations/north-carolina', label: 'North Carolina' },
      services,
      inquire,
    ],
  },
  {
    slug: 'north-carolina',
    path: '/locations/north-carolina',
    seoTitle: 'Web Design & Brand Development in NC | WCG',
    seoDescription:
      'Website development, branding, and creative business services from Raleigh for organizations across North Carolina. No extra offices implied.',
    h1: 'North Carolina work, run from Raleigh.',
    kicker: 'North Carolina',
    lede:
      'Outside the Triangle, the working method is remote: a written brief, reviews on a call or in a document, and a site or identity delivered without a local storefront. Wilson Collective Group does not maintain offices in Charlotte, Wilmington, Asheville, or anywhere else in the state. If a project needs a visit, that is scheduled. It is not a standing location.',
    sections: [
      {
        id: 'fit',
        heading: 'A statewide page should still be specific',
        paragraphs: [
          'The offers that travel well are a business website, a brand foundation, a clothing brand in development, and software for a defined operation. Sports pages on this site describe WCG Sports, a league and culture project in development. They are not an athlete-representation agency, and this page does not sell contract negotiation, recruiting, or NIL deals.',
          'Rules for forming a company, collecting tax, or hiring employees change and belong to the state and to licensed advisors. Nothing here is legal or tax guidance.',
        ],
      },
    ],
    links: [
      { href: '/locations/raleigh', label: 'Raleigh' },
      { href: '/locations/united-states', label: 'United States' },
      { href: '/services/venture-studio', label: 'Venture studio' },
      services,
      inquire,
    ],
  },
  {
    slug: 'united-states',
    path: '/locations/united-states',
    seoTitle: 'Remote Web Design & Branding in the US | WCG',
    seoDescription:
      'Remote website, branding, software, and venture development with Wilson Collective Group. The company is based in Raleigh and does not claim other offices.',
    h1: 'Remote projects, one company, no invented offices.',
    kicker: 'United States',
    lede:
      'Clients outside North Carolina work with Wilson Collective Group remotely. The company does not operate studios in other states. A national search should find the service, not a directory of city names with the same paragraph swapped in.',
    sections: [
      {
        id: 'process',
        heading: 'How a remote project runs',
        paragraphs: [
          'Discovery is a form or a call that establishes the job, the constraints, and whether the studio should take it. A proposal states the scope and the fee before work starts. Communication stays in email or an agreed channel, with decisions written down. Design is approved in review, not assumed from a first draft. Development follows that approval. Delivery includes the files and accesses the client needs to keep the work. Later support exists only when it is written into the agreement.',
        ],
      },
    ],
    links: [
      { href: '/locations/raleigh', label: 'Raleigh' },
      { href: '/start-a-project', label: 'Start a project' },
      { href: '/pricing', label: 'Pricing' },
      services,
    ],
  },
]

export const guidePages: GrowthPage[] = [
  {
    slug: 'services',
    path: '/services',
    seoTitle: 'Web Design, Marketing & Business Services | WCG',
    seoDescription:
      'Websites, branding, software, marketing, clothing brands, and artist services from Wilson Collective Group in Raleigh.',
    h1: 'Services with a scope, not a slogan.',
    kicker: 'Services',
    lede:
      'Wilson Collective Group builds its own ventures and takes on selected work for other people. The pages below are the commercial offers. Internal ventures are linked when they show how the studio works. They are not products for sale unless a page says so. Capabilities lists the same skills as the company uses them internally.',
    sections: [
      {
        id: 'split',
        heading: 'Three different things',
        paragraphs: [
          'An independent venture is a company or project WCG is developing for itself. A service is work a client can ask for. A capability in development, including parts of Offstage Office, sports events, and Willa, is named as such. Mixing the three is how a studio starts advertising products it does not have.',
        ],
      },
    ],
    links: [
      ...servicePages.map((page) => ({ href: page.path, label: page.kicker })),
      { href: '/capabilities', label: 'Capabilities' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/work', label: 'Work' },
      inquire,
    ],
  },
  {
    slug: 'pricing',
    path: '/pricing',
    seoTitle: 'Project Pricing | Wilson Collective Group',
    seoDescription:
      'How Wilson Collective Group prices project work. No public package menu, and no claim to be the cheapest studio in Raleigh.',
    h1: 'A price follows a scope.',
    kicker: 'Pricing',
    lede:
      'Wilson Collective Group does not publish a package menu. A website, a brand, a garment program, and a piece of software do not share a meaningful starting price, and a low number that cannot buy the described work would be worse than silence. Competitive, here, means a written quote for independent businesses, without a claim to be the cheapest or the largest.',
    sections: [
      {
        id: 'quote',
        heading: 'What a quote is based on',
        paragraphs: [
          'The number of templates or styles, the content the client already has, integrations, accounts, commerce, and how many rounds of review are included. Timeline is part of the same conversation. A date is agreed when the scope is known. It is not printed here as a universal turnaround.',
          'Hosting, domains, fonts, payment-processor fees, advertising spend, and factory costs are usually third-party bills. They are called out so they are not mistaken for the studio’s fee. Payment schedule is set in the agreement. This website does not take project payment.',
        ],
      },
      {
        id: 'known',
        heading: 'The one figure already on the record',
        paragraphs: [
          'Offstage Office has a development target of $300 for a custom one-page artist site. That figure is not a checkout, not a current offer, and not a price for a company website or a brand system. It is written down so the company does not pretend the number was never discussed, and so no one is invited to pay it on this site.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why is there no “websites from $X” line?',
        a: 'A floor price that does not buy a finished site trains people to expect work the fee cannot support. Ask for a quote with the scope attached.',
      },
    ],
    links: [services, { href: '/services/artist-development', label: 'Artist services' }, inquire, { href: '/contact', label: 'Contact' }],
  },
  {
    slug: 'faq',
    path: '/faq',
    seoTitle: 'Working With Wilson Collective Group | FAQ',
    seoDescription:
      'Answers on websites, pricing, rankings, artist services, venture funding, and what Wilson Collective Group does not offer.',
    h1: 'Questions the record can answer.',
    kicker: 'FAQ',
    lede:
      'These answers match the public record. They are not legal, tax, or investment advice. If a service is still being built, the answer says so.',
    sections: [],
    faqs: [
      {
        q: 'What is Wilson Collective Group?',
        a: 'Wilson Collective Group LLC is an independent venture studio in Raleigh, North Carolina, founded by Devin Wilson. It develops its own brands and products and takes selected client work.',
      },
      {
        q: 'Does WCG build websites?',
        a: 'Yes. Company sites, portfolios, and more complex builds are scoped as projects. See the websites service for what is included and what is quoted separately.',
      },
      {
        q: 'Does WCG work with small businesses?',
        a: 'Yes, when the project fits. The studio is built for independent businesses and founders, not only for its own ventures.',
      },
      {
        q: 'Does WCG develop clothing brands?',
        a: 'It develops its own fashion ventures and can help a founder through identity, concepts, and technical preparation. It does not own factories, and internal concepts are not client case studies.',
      },
      {
        q: 'Does WCG work with independent artists?',
        a: 'Offstage Office is the artist-services venture. It is in development. It is not a talent agency and does not guarantee bookings or streams.',
      },
      {
        q: 'Can WCG help develop an app?',
        a: 'An app idea can be scoped as a product. HQ OS, Willa, and Last Exit are internal or in-development examples. They are not shipped client apps, and store approval is not guaranteed.',
      },
      {
        q: 'Do you work outside Raleigh?',
        a: 'Yes. The company is based in Raleigh and works remotely across the United States. It does not claim offices in other cities.',
      },
      {
        q: 'Will you guarantee search rankings or sales?',
        a: 'No.',
      },
      {
        q: 'Are you a venture capital fund?',
        a: 'No. The studio does not invest capital in outside companies through this website.',
      },
      {
        q: 'Do you provide legal, tax, or accounting services?',
        a: 'No.',
      },
      {
        q: 'Do you represent athletes or negotiate sports contracts?',
        a: 'No. WCG Sports is a sports and culture project in development, not a certified sports agency.',
      },
      {
        q: 'How does a project start?',
        a: 'Use the project form or email support@wilsoncollectivegroup.com. A submission is a conversation. It is not a contract, and it is not synced to an internal dashboard unless you are told that it is.',
      },
    ],
    links: [services, pricing, { href: '/contact', label: 'Contact' }, inquire],
  },
  {
    slug: 'work',
    path: '/work',
    seoTitle: 'Selected Work & Development Studies | WCG',
    seoDescription:
      'Client work, residential studio projects, and internal ventures. Each record is labeled so a concept is not presented as a client result.',
    h1: 'Work, labeled by what it actually is.',
    kicker: 'Work',
    lede:
      'This index separates three kinds of evidence. Client work was done for someone else. Development studies are the company’s own ventures. Concept studies are explorations that are not finished products. None of these pages reports a sales increase, a traffic percentage, or a ranking, because those measurements are not in the public record.',
    sections: [
      {
        id: 'client',
        heading: 'Client and studio work',
        paragraphs: [
          'Behind The Frame Photos is documented client photography and visual work. WCG Living Studio is the residential offer: property branding, websites, and related creative for housing. Its work page distinguishes client projects from concept studies. Read those labels before treating an image as a completed engagement.',
        ],
      },
      {
        id: 'internal',
        heading: 'Internal development',
        paragraphs: [
          'District88, HQ OS, Willa, Offstage Office, the fashion ventures, Hour25, Last Exit, and Ora are company projects. They demonstrate range. They are not a client portfolio, and several are not available to use or buy.',
        ],
      },
    ],
    links: [
      { href: '/ventures/behind-the-frame-photos', label: 'Behind The Frame Photos' },
      { href: '/living/work', label: 'Living studio work' },
      { href: '/current-work', label: 'Current work' },
      { href: '/ventures', label: 'Ventures' },
      services,
      inquire,
    ],
  },
  {
    slug: 'start',
    path: '/start-a-project',
    seoTitle: 'Start a Project With Wilson Collective Group',
    seoDescription:
      'Tell Wilson Collective Group about a website, brand, software, or artist project. A submission starts a conversation, not a contract.',
    h1: 'Tell us the job.',
    kicker: 'Start a project',
    lede:
      'Use this form for a website, a brand, a product, software, or artist services. Collaboration that is closer to building a venture together still belongs on the apply page. This form does not request investment, and it does not collect payment.',
    sections: [
      {
        id: 'after',
        heading: 'What happens next',
        paragraphs: [
          'The note goes to the studio email through the form provider. It is not posted publicly and it is not written into HQ OS. If the project is a fit, the reply will ask for whatever is missing and, when the scope is clear, a quote. If it is not a fit, the reply should say so. There is no countdown and no reserved slot.',
        ],
      },
    ],
    links: [
      { href: '/apply', label: 'Apply to collaborate' },
      { href: '/contact', label: 'Other inquiries' },
      pricing,
      services,
    ],
  },
]

export const growthPages: GrowthPage[] = [...guidePages, ...servicePages, ...placePages]

export function getGrowthPage(path: string): GrowthPage | undefined {
  return growthPages.find((page) => page.path === path)
}

export function growthBody(page: GrowthPage): string {
  const parts = [page.lede]
  for (const section of page.sections) {
    parts.push(section.heading, ...section.paragraphs)
  }
  for (const group of page.points ?? []) {
    parts.push(group.heading, ...group.items)
  }
  for (const faq of page.faqs ?? []) {
    parts.push(faq.q, faq.a)
  }
  return parts.join(' ')
}

/** Service links that belong on a venture page because the venture is the evidence. */
export const ventureServiceLinks: Record<string, GrowthLink[]> = {
  district88: [
    { href: '/services/ecommerce-development', label: 'E-commerce development' },
    { href: '/services/software-development', label: 'Custom software' },
  ],
  'wcg-hq-os': [
    { href: '/services/software-development', label: 'Custom software' },
    { href: '/ventures/willa', label: 'Willa' },
  ],
  willa: [
    { href: '/services/software-development', label: 'Software and practical AI' },
    { href: '/ventures/wcg-hq-os', label: 'HQ OS' },
  ],
  'offstage-office': [
    { href: '/services/artist-development', label: 'Artist services' },
    { href: '/services/web-design', label: 'Websites' },
  ],
  hour25: [
    { href: '/services/venture-studio', label: 'Venture studio' },
    { href: '/services/branding', label: 'Branding' },
  ],
  kaivin: [
    { href: '/services/clothing-brand-development', label: 'Clothing brand development' },
    { href: '/services/branding', label: 'Branding' },
  ],
  'velvair-studios': [
    { href: '/services/clothing-brand-development', label: 'Clothing brand development' },
  ],
  'vesper-novale': [
    { href: '/services/clothing-brand-development', label: 'Clothing brand development' },
    { href: '/services/branding', label: 'Branding' },
  ],
  aftermidnightstatic: [{ href: '/services/venture-studio', label: 'Venture studio' }],
  canwejustalllove: [
    { href: '/services/branding', label: 'Branding' },
    { href: '/services/clothing-brand-development', label: 'Clothing brand development' },
  ],
  'eternal-consequences': [
    { href: '/services/clothing-brand-development', label: 'Clothing brand development' },
  ],
  'last-exit': [{ href: '/services/software-development', label: 'Software and app development' }],
  ora: [{ href: '/services/venture-studio', label: 'Venture studio' }],
  bithxr: [{ href: '/services/clothing-brand-development', label: 'Clothing brand development' }],
  'divergent-studios': [
    { href: '/services/clothing-brand-development', label: 'Clothing brand development' },
  ],
}
