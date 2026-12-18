import type { JournalCategory, JournalEntryFull } from './types'

const date = '2026-12-17'

export interface Spec {
  n: string
  slug: string
  title: string
  subtitle: string
  summary: string
  category: JournalCategory
  venture: string
  series: string
  nav: string
  part: string
  label: string
  tags: string[]
  siblings: string[]
  pull: string
  sections: { id: string; title: string; paragraphs: string[] }[]
}

export function essay(spec: Spec): JournalEntryFull {
  return {
    id: `WCG-PF${spec.n}`,
    slug: spec.slug,
    entryNumber: `WCG-PF${spec.n}`,
    title: spec.title,
    category: spec.category,
    archiveDate: date,
    publicationDate: date,
    author: 'Wilson Collective Group',
    provenance: 'company-record',
    kicker: spec.series,
    subtitle: spec.subtitle,
    series: { name: spec.series, number: spec.part, label: spec.label, navLabel: spec.nav },
    tags: spec.tags,
    coverMark: spec.nav,
    summary: spec.summary,
    pullQuote: spec.pull,
    sections: spec.sections,
    relatedVentures: [spec.venture],
    relatedEntries: spec.siblings,
    currentRelevance: 'Published as part of the December 17, 2026 portfolio record. Development status on the venture page governs what is actually built.',
    lastRevised: date,
    draftStatus: 'published',
    seoTitle: `${spec.title} | Wilson Collective Group`,
    seoDescription: spec.summary,
    featuredImageLabel: `${spec.series} ${spec.part}. Typographic cover. Not a product photograph.`,
  }
}

const d1 = 'more-than-a-marketplace-introducing-district88'
const d2 = 'trust-identity-and-independent-commerce'
const d3 = 'building-an-ecosystem-around-culture'
const h1 = 'the-infrastructure-behind-everything-we-build'
const h2 = 'an-operating-system-for-independent-businesses'
const h3 = 'building-companies-without-building-chaos'
const w1 = 'introducing-willa-intelligence-that-understands-the-work'
const w2 = 'from-conversation-to-coordination'
const w3 = 'intelligence-and-infrastructure'

export const portfolioJournalEntries: JournalEntryFull[] = [
  essay({
    n: '001', slug: d1, title: 'More Than a Marketplace: Introducing District88',
    subtitle: 'Why a cultural platform cannot be reduced to a listing page.',
    summary: 'District88 is being developed as a cultural platform for sneakers, streetwear, and independent commerce. A marketplace is one layer. It is not the whole environment, and it is not yet a public business.',
    category: 'commerce', venture: 'district88', series: 'District88 — Platform Notes', nav: 'PLATFORM NOTES', part: '001', label: 'Origin',
    tags: ['District88', 'commerce', 'culture', 'marketplace', 'streetwear'],
    siblings: [d2, d3],
    pull: 'People already move through the culture. The tools they use do not move with them.',
    sections: [
      { id: 'fragment', title: 'The day is already split across tools', paragraphs: [
        'Someone who cares about sneakers does not live inside one product. A pair shows up in a photo, gets discussed in a chat, is searched on a different site, and is purchased somewhere else again. The seller, if they are independent, is often doing a parallel version of the same split: photos in one place, messages in another, inventory in a note, payment in a processor that does not know the culture the object came from.',
        'That fragmentation is the practical reason District88 exists. It is not a claim that current marketplaces are useless. They move product. What they often decline to hold is the rest of the day: who the seller is, what the buyer is learning, which release matters this week, and how a person goes from collecting to participating. Wilson Collective Group is building District88 as a district of those activities, with commerce as one neighborhood.',
      ]},
      { id: 'not-resale', title: 'A resale site is a smaller idea', paragraphs: [
        'Resale is a real business problem. Authentication, condition, size, and payout are serious. Treating them as the entire product would still leave the culture outside the door. People do not only want a cleared transaction. They want to know who is trustworthy, what is coming, and how to talk about the thing they just bought without leaving for a different network.',
        'The development record names the neighborhoods on purpose: District, Explore, Clips, Drops, Market, Culture, Community, Sell, Learn, Sole Mates, Vault, Radar, Lab, Heart, and Grow. Publishing the list is not the same as shipping the list. Several of those areas are plans. The ones closest to a marketplace — listings, seller tools, authentication workflow, moderation — are in active development. None of this page should be read as a store that is open.',
      ]},
      { id: 'people', title: 'The platform is for the people who make the culture specific', paragraphs: [
        'A platform can stock every shoe and still feel empty if the people who give those shoes meaning are somewhere else. District88’s longer bet is that collectors, independent sellers, photographers, and small brands will stay where they can both transact and be visible as themselves. Sole Mates, on the current record, is interest-based discovery for friendship, creative work, and business. It is not a dating product, and it is not live.',
        'No public domain is confirmed in the venture record, so none is printed here. Seller fee targets that appear in planning notes are historical development figures, not a price list. The work in front of the company is still the unglamorous part: a marketplace that can tell the truth about a product, and a community layer that does not depend on pretending the marketplace is finished.',
      ]},
    ],
  }),
  essay({
    n: '002', slug: d2, title: 'Trust, Identity, and the Future of Independent Commerce',
    subtitle: 'Authentication, reputation, and the cost of making a marketplace believable.',
    summary: 'Independent commerce fails when a buyer cannot tell what they are purchasing or when a seller has nowhere to operate except a listing form. District88’s trust model is a plan, not a guarantee.',
    category: 'commerce', venture: 'district88', series: 'District88 — Platform Notes', nav: 'PLATFORM NOTES', part: '002', label: 'Trust',
    tags: ['District88', 'authentication', 'sellers', 'trust', 'payments'],
    siblings: [d1, d3],
    pull: 'A fee structure cannot substitute for a product that arrived as described.',
    sections: [
      { id: 'trust', title: 'Resale is a trust business before it is a growth business', paragraphs: [
        'In a market full of copies, the buyer is not only paying for a shoe. They are paying for a claim about what the shoe is. That claim has to be carried by information: condition, size, photographs, seller history, and, when the risk justifies it, an inspection by someone who is not the seller. District88’s planned path runs from purchase, through a payments provider, to a shipment into verification when authentication is required, then to the buyer, with seller payout tied to the marketplace’s rules.',
        'Holding funds and delaying a payout is an ordinary marketplace control. It is not a licensed escrow service, and it should not be described as one. A payments product such as Stripe Connect, if it is used, processes payment. It does not certify a sneaker. Inspection reduces counterfeits. It does not abolish them. Dispute handling, refunds, and seller verification have to exist beside any stamp, or the stamp is theater.',
      ]},
      { id: 'sellers', title: 'Sellers need an operation, not another form', paragraphs: [
        'A free listing page helps a person sell once. It does not help them understand which products move, how to present a small brand, or how to talk to the people who already follow them. The planning record sketches four seller positions, from a no-subscription tier discussed near a 15% fee, through Storefront Pro, Brand Mode, and a heavier operations tier with lower fees and more tools. The monthly figures attached to those tiers — about $14.99, $49.99, and $99.99 — are historical targets. They are not plans you can subscribe to.',
        'The interesting problem is the trade. Lower fees and more tools cost money to operate. Authentication and packaging cost money. A marketplace that pretends those costs are zero will either underprice itself or hide the charge later. District88 should be able to say, when it is ready, what a seller is paying for. It is not ready to say that as a live offer.',
      ]},
      { id: 'pack', title: 'The box is part of the claim', paragraphs: [
        'Packaging is easy to treat as decoration. In this category it is also evidence: something protected the product, something documented the inspection, something arrived that matches the brand the buyer thought they were dealing with. Tissue, a note, a crease protector, a wipe — these are candidates, not a finished kit. They have to be affordable across ordinary orders, or they become a costume the unit economics cannot wear.',
        'Identity for the seller is the same kind of problem at a different scale. A storefront, a review history, and a follower list are how a person stops being a one-time listing. Those tools are on the map. They are part of development, beside moderation and fraud controls, not a dashboard a seller can log into today.',
      ]},
    ],
  }),
  essay({
    n: '003', slug: d3, title: 'Building an Ecosystem Around Culture',
    subtitle: 'How the later neighborhoods of District88 could hold different kinds of participation.',
    summary: 'Clips, Culture, Drops, Vault, Radar, Learn, and Grow describe a long platform, not a menu that is switched on. The point is to let a person change roles without leaving the culture.',
    category: 'commerce', venture: 'district88', series: 'District88 — Platform Notes', nav: 'PLATFORM NOTES', part: '003', label: 'Ecosystem',
    tags: ['District88', 'community', 'drops', 'creators', 'platform'],
    siblings: [d1, d2],
    pull: 'A collector, a creator, and a seller can be the same person in different seasons.',
    sections: [
      { id: 'map', title: 'The map is a sequence, not a feature dump', paragraphs: [
        'It is tempting to describe every neighborhood as if it were a tab. That would make District88 sound finished and vague at the same time. The useful reading is sequential. Market and Sell are the commercial core under development. Explore, Drops, and Radar are how a person finds what matters before they buy. Culture, Clips, and Community are how the platform stays inhabited when nobody is checking out. Vault is memory: saved pieces, collections, a personal record. Learn and Grow are how a newcomer becomes competent and how a competent seller becomes a small business.',
        'Lab is explicitly a place for experiments, which means it should stay labeled as such. Heart is the name for community-minded work, and it should not be used to imply a charity that has not been organized. Sole Mates stays within the record’s scope: shared interests, creative connection, business. Dating, age gates, and moderation for a dating product are not part of the current design, because that product is not the one being built.',
      ]},
      { id: 'roles', title: 'Different stages need different rooms', paragraphs: [
        'A person arriving to understand a silhouette does not need a seller analytics screen. A brand planning a release does not need to be taught what a listing is. The ecosystem only works if those people can be in the same platform without being offered the same next step. Clips, if they are built, would be short video around product and culture — styling, reviews, unboxings, commentary — and they would need the same moderation spine as everything else. Culture would be editorial: history, interviews, independent brands. Neither is a substitute for the commerce being correct.',
        'The ambition worth keeping is role change. Someone starts by saving a product, later posts about it, later sells from a closet, later runs a small storefront. That path is the reason the neighborhoods exist. It is also the reason they cannot all be promised at once. A community attached to a marketplace that cannot yet protect a buyer is a community organized around a risk.',
      ]},
      { id: 'wcg', title: 'What Wilson Collective Group is actually doing', paragraphs: [
        'District88 is a flagship venture of Wilson Collective Group, in active product development since the architecture work of 2023 and 2024. The company is building software, brand, and the operational picture of authentication and fulfillment together. It is not operating a public marketplace with a published volume, and this essay does not invent one.',
        'Other WCG fashion ventures could, later, be discovered inside a cultural platform like this. That relationship is potential. It is not an integration. The near work is narrower and more useful: make the core believable, keep the cultural map honest, and refuse to describe a plan as a place you can already visit.',
      ]},
    ],
  }),
  essay({
    n: '004', slug: h1, title: 'The Infrastructure Behind Everything We Build',
    subtitle: 'Why a company with several ventures cannot keep its memory in disconnected files.',
    summary: 'HQ OS is the internal operating system Wilson Collective Group is building for its own work. It is not a software product on sale, and it is not a substitute for the ventures themselves.',
    category: 'technology', venture: 'wcg-hq-os', series: 'HQ OS — Infrastructure Notes', nav: 'INFRASTRUCTURE', part: '001', label: 'Need',
    tags: ['HQ OS', 'operations', 'infrastructure', 'venture studio'],
    siblings: [h2, h3],
    pull: 'A company forgets itself when every decision lives in a different application.',
    sections: [
      { id: 'scatter', title: 'Multiple ventures create a quiet administrative failure', paragraphs: [
        'One brand can survive in a notebook. Several brands, a client project, a product in sampling, and a platform in development cannot. The failure mode is not dramatic. It is a repeated question: where did we put the decision, who owns the sample, which date is real. Generic project software can hold tasks. It does not know that a venture has a status, a relationship to the parent company, and a boundary around what the public site is allowed to claim.',
        'HQ OS started from that friction. Wilson Collective Group needed a command environment shaped like the work: ventures, launches, content, brand records, and the money and documents attached to them. The first beneficiary is the company. Talking about other studios as future users is a way to avoid painting the software into a corner. It is not a launch.',
      ]},
      { id: 'knowledge', title: 'Institutional memory is a product requirement', paragraphs: [
        'The expensive part of a young company is reconstruction. A positioning sentence gets rewritten because the earlier version is in a chat. A cost gets re-estimated because the supplier note is in a folder named “final.” An operating system, even a modest one, is justified when it makes the last true version findable. That is less glamorous than a dashboard and more useful.',
        'Command Center, in this language, is not a wall of charts. It is a view of priorities, deadlines, and ownership that a person can trust because the underlying records are the same ones the work uses. If a number cannot be tied to a record, it does not belong on the screen. The public site already follows that rule. The internal tool should follow it too.',
      ]},
      { id: 'status', title: 'Development, said plainly', paragraphs: [
        'Core modules and the data architecture are in development. Many named modules are concepts or early builds. The status line on the venture page is the controlling fact: HQ OS is not a complete platform, and it is not offered externally.',
        'The rest of this series looks at the shape of the system and at the discipline required to run several companies without inventing complexity for its own sake. The infrastructure is allowed to be unfinished. It is not allowed to be fictional.',
      ]},
    ],
  }),
  essay({
    n: '005', slug: h2, title: 'Designing an Operating System for Independent Businesses',
    subtitle: 'Information architecture is the product. Modules are how it becomes usable.',
    summary: 'HQ OS groups venture records, creative work, commerce basics, and company knowledge so a small organization can see what it is doing. Flexibility without structure becomes another junk drawer.',
    category: 'technology', venture: 'wcg-hq-os', series: 'HQ OS — Infrastructure Notes', nav: 'INFRASTRUCTURE', part: '002', label: 'System',
    tags: ['HQ OS', 'information architecture', 'modules', 'permissions'],
    siblings: [h1, h3],
    pull: 'A module list is not an operating system until the records agree with each other.',
    sections: [
      { id: 'records', title: 'The venture is the unit that everything else hangs from', paragraphs: [
        'Projects, tasks, and campaigns go stale when they are not attached to a venture that has a status and an owner. Venture Management, in the HQ OS sense, is a profile for each business: what it is, what phase it is in, what has been decided, what it is allowed to claim. Brand Builder, Content Studio, and Launch Lab are workspaces that should read from that profile instead of inventing a second description of the same company.',
        'Commerce Lite, Business Management, and Knowledge cover the unfashionable middle: orders and inventory where a venture actually has them, expenses and responsibilities, and the documents a new collaborator should be able to find. Creator Hub, Personal Brand, and Growth Experiments are narrower rooms. They exist so creative work and tests do not get stored as if they were the company ledger.',
      ]},
      { id: 'flex', title: 'Flexibility is how systems become unreadable', paragraphs: [
        'A studio will ask for custom fields until the screen is a form nobody fills in. The design tension is real. Fashion development needs tech packs, samples, and suppliers. A software venture needs issues and release notes. Forcing both into one generic card wastes the specificity. Building a separate application for each wastes the reason HQ OS exists.',
        'The current record already includes fashion-specific ideas — a fashion lab, tech packs, a drop planner — beside general project and launch tools. Those should stay optional to the venture that needs them. A beverage concept does not need a tech pack. A tailoring label does not need a convoy map. Information architecture is the practice of making the right tools visible and the others absent, not the practice of showing every future module to every user.',
      ]},
      { id: 'people', title: 'Permissions are part of the architecture', paragraphs: [
        'Shared infrastructure fails when everyone can edit everything or when nobody can find the owner. Team, role, and approval ideas belong in the system because WCG already works with client projects that are not owned ventures and with internal platforms that are not public. The permission model is not a settings page to admire. It is how a client record stays a client record.',
        'None of these rooms is a finished application. The essay describes the structure being designed so the company can build the next module without losing the plot. Calendars, invoices, CRM pipelines, audit logs, and automations are on the long list. They wait until a real workflow hurts enough to justify them.',
      ]},
    ],
  }),
  essay({
    n: '006', slug: h3, title: 'Building Companies Without Building Chaos',
    subtitle: 'Accountability and automation only help after the record is true.',
    summary: 'HQ OS is meant to keep a multi-venture company legible. A commercial version for other businesses is a later question, not a product you can buy.',
    category: 'technology', venture: 'wcg-hq-os', series: 'HQ OS — Infrastructure Notes', nav: 'INFRASTRUCTURE', part: '003', label: 'Discipline',
    tags: ['HQ OS', 'operations', 'accountability', 'Willa'],
    siblings: [h1, h2],
    pull: 'Automation that runs on a messy record just makes the mess faster.',
    sections: [
      { id: 'account', title: 'Visibility is a form of responsibility', paragraphs: [
        'A venture studio can look busy while nobody knows which work is blocking a launch. The operational philosophy behind HQ OS is ordinary and strict: a piece of work has an owner, a status that matches reality, and a place the decision will still be next month. Reporting should summarize those facts. It should not invent a health score to decorate a meeting.',
        'Automation fits after that. Reminders, checklist gates, and a review when a launch is missing assets are useful. An automation that posts, spends, or emails because a field was empty is not. The same boundary shows up in Willa. HQ OS holds the record. An assistant may later read it and prepare a next step. The assistant does not get to be the system of record, and the system of record does not get to pretend it thinks.',
      ]},
      { id: 'growth', title: 'Sustainable here means the company can add a venture without a new stack', paragraphs: [
        'The test of the infrastructure is boring. A new concept should be able to enter as a venture with a status, a relationship to WCG, and an empty set of claims, and the existing tools for brand, content, and tasks should attach without a migration project. If every new idea requires a new set of documents and a new login, the operating system has not been built. It has been described.',
        'That test is internal. Wilson Collective Group is the user. Other independent businesses — studios, creators, small teams with more than one project — are a plausible later audience because their mess looks similar. Plausible is not available. There is no seat to purchase, no onboarding, and no promise that the module list will be packaged for strangers.',
      ]},
      { id: 'open', title: 'What remains undecided', paragraphs: [
        'The development record still asks which modules ship first, whether a client-facing version should exist, and what an external product would even exclude. Those questions are healthier than a roadmap that pretends to answer them. The sequence on the venture page keeps anything beyond WCG in an open phase for that reason.',
        'Chaos is not the presence of many ventures. Chaos is the inability to say, for each one, what is true. HQ OS is the attempt to make that sentence easy to answer. It is in development. The companies around it are not waiting for a perfect tool. They are the reason the tool has to stay honest while it is unfinished.',
      ]},
    ],
  }),
  essay({
    n: '007', slug: w1, title: 'Introducing Willa: Intelligence That Understands the Work',
    subtitle: 'An assistant without company context is a talented stranger.',
    summary: 'Willa is a research-stage intelligence layer for Wilson Collective Group. It is being defined as an operating partner with permissions, not as a public chatbot and not as an autonomous employee.',
    category: 'technology', venture: 'willa', series: 'Willa — Context Notes', nav: 'CONTEXT', part: '001', label: 'Context',
    tags: ['Willa', 'artificial intelligence', 'permissions', 'HQ OS'],
    siblings: [w2, w3],
    pull: 'An answer is cheap. An answer that knows which venture it is speaking about is the actual product.',
    sections: [
      { id: 'stranger', title: 'Conversation without memory of the company', paragraphs: [
        'A general assistant can write a caption, outline a plan, or summarize a paragraph it was just handed. Ask it what WCG decided about a venture last spring and it will either guess or wait to be pasted the decision. That limitation is not a flaw in language models so much as a missing object: the company’s own record, with permissions around it. Willa exists as a project because Wilson Collective Group does not want to keep re-explaining itself to a tool.',
        'The archive notes an earlier, smaller idea. Willa began closer to a virtual assistant for tasks and drafts. The idea widened when it became obvious that answering questions was useless if every venture remained a separate island. The later notion — a connection that lets the assistant see approved information for one business, a group of them, or the whole company — is the current direction. It is still a direction. Status on the record is research.',
      ]},
      { id: 'not-chat', title: 'What “not a chatbot” is supposed to mean', paragraphs: [
        'Refusing the chatbot label is not a styling choice. A chatbot is a window. Willa, if it is built, would be accountable to context: which goals are current, which document is the latest, which deadline is real, which person is allowed to see the file. Continuity matters because businesses are repetitive. The third time someone asks for the status of a sample, the assistant should be looking at the sample record, not composing a fresh impression.',
        'Reliability, in this setting, means the assistant can say it does not know. A fluent paragraph about a formula, a fee, or a launch date is a defect if those facts are not in an approved source. The public site already refuses that kind of fluency. An internal assistant that does not refuse it would be working against the company.',
      ]},
      { id: 'control', title: 'Judgment stays with people', paragraphs: [
        'The venture record is explicit. Willa should not send important communications without approval, should not be presented as fully autonomous, and should not replace human judgment on strategic decisions. Those three lines are the product philosophy. They are also the reason the project is allowed to stay in research until the permission design is more than a slogan.',
        'Understanding the work is the standard. Generating text is a capability that many tools already sell. WCG does not need another one of those unless it is attached to the company’s actual ventures, under the company’s actual rules.',
      ]},
    ],
  }),
  essay({
    n: '008', slug: w2, title: 'From Conversation to Coordination',
    subtitle: 'Briefings, drafts, and approvals are different kinds of help.',
    summary: 'Willa’s proposed capabilities cover briefing, work, inbox, calendar, knowledge, and specialized agents. The line that matters is between preparing an action and claiming it was done.',
    category: 'technology', venture: 'willa', series: 'Willa — Context Notes', nav: 'CONTEXT', part: '002', label: 'Coordination',
    tags: ['Willa', 'approvals', 'briefing', 'privacy'],
    siblings: [w1, w3],
    pull: 'Preparing a message is not sending it. The product has to be able to tell those apart.',
    sections: [
      { id: 'rooms', title: 'A map of help, still unbuilt', paragraphs: [
        'The working vocabulary includes a daily briefing, a conversational interface, work and tasks, calendar awareness, an inbox that can summarize and draft, venture context, content workflows, commerce questions, financial organization where authorized, people and responsibilities, a knowledge store, specialized agents, an approval step, connections to other tools, and an activity log. Written as a list, it sounds like a suite. Read against the status, it is a research map. No one at WCG can open these as products today.',
        'The useful cut is between information and action. A briefing that says a sample is late is information, if the date is real. A draft of a follow-up is preparation. Asking a person to approve the follow-up is a request. Sending it is execution. Writing “sent” in a log when the message was only drafted is a false report. Willa’s design has to encode that sequence so the interface cannot collapse it into a single cheerful confirmation.',
      ]},
      { id: 'oversight', title: 'Oversight is not a lack of ambition', paragraphs: [
        'Agents — narrow assistants with a defined job — are interesting only after the parent system can refuse work outside that job. An agent that can see commerce records should not automatically see a client’s unpublished photography. Privacy here is ordinary access control, plus the extra risk that a language interface makes it easy to ask for the thing you are not supposed to have. The assistant should fail that request in plain language.',
        'Human oversight is the approval step for anything consequential: money, external communication, deletion, and any action that would be hard to undo. The activity log exists so a person can see what was suggested, what was approved, and what actually ran. Without the log, “the assistant handled it” becomes a story nobody can audit.',
      ]},
      { id: 'now', title: 'What research is allowed to claim', paragraphs: [
        'Architecture and vision are being defined. Knowledge, permissions, and a future connection to HQ OS are the pieces named on the current record. Scheduling, content help, and development-tool ideas appear as intentions. They are not integrations with a checked box.',
        'Coordination is the promise worth making at this stage: less time restating context, more time on the decision. Completion of tasks by an unattended system is not the promise. The difference is the whole product.',
      ]},
    ],
  }),
  essay({
    n: '009', slug: w3, title: 'The Relationship Between Intelligence and Infrastructure',
    subtitle: 'Willa can only be as careful as the records underneath it.',
    summary: 'HQ OS is the structured record. Willa is the proposed layer that reads and prepares work from that record. They are complements. They are not one product, and neither is autonomous.',
    category: 'technology', venture: 'willa', series: 'Willa — Context Notes', nav: 'CONTEXT', part: '003', label: 'Infrastructure',
    tags: ['Willa', 'HQ OS', 'data', 'operations'],
    siblings: [w1, w2],
    pull: 'An intelligent layer on top of an untrusted record just explains the mess with confidence.',
    sections: [
      { id: 'pair', title: 'Two products, one dependency', paragraphs: [
        'It is easy to merge Willa and HQ OS in a sentence and call the result an operating system that thinks. The merger hides the dependency. Structured records — venture status, tasks, documents, approvals — have to exist before an assistant can summarize them without inventing. HQ OS is the project responsible for those records. Willa is the project responsible for interpretation, retrieval, and prepared action inside a permission boundary. If the record is wrong, a more fluent assistant makes the company wrong faster.',
        'The dependency also runs the other way. A perfectly filed company that nobody can query still wastes the filing. People will not maintain records they cannot use. An assistant that can brief from the real record is one reason to keep the record current. That incentive is not a reason to let the assistant edit the record unsupervised.',
      ]},
      { id: 'future', title: 'Context-aware systems, without the ghost in the building', paragraphs: [
        'The credible future is modest. A person opens the day and sees deadlines that exist, messages that need a reply, and a venture whose public claims have drifted from its internal status. They ask for a draft. They approve or they do not. The system reports what it did. Specialized help for content, commerce, or a single brand can sit on top of that pattern. None of this requires a story about a company that runs itself.',
        'Unsupported claims are the failure mode to design against. Willa should not imply it checked a manufacturer, sent an invoice, or booked a studio. It should not browse past an access rule because the question was phrased nicely. Those are product requirements, not ethics pasted on at the end.',
      ]},
      { id: 'place', title: 'Where this sits inside WCG', paragraphs: [
        'Both projects are internal. Willa’s relationship type on the record is the company’s artificial-intelligence platform. HQ OS is the internal operating platform. District88 and the fashion ventures are not customers of either tool. They are, eventually, subjects the tools might describe — if someone with permission asks, and if the description stays inside the facts.',
        'Research is the correct public status. The relationship is defined so it can be built cleanly later. It is not defined because it is already running.',
      ]},
    ],
  }),
]
