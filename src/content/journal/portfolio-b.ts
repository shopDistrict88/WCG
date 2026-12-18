import { essay, type Spec } from './portfolio'
import type { JournalEntryFull } from './types'

const o1 = 'everything-behind-the-artist'
const o2 = 'the-business-of-being-independent'
const o3 = 'building-a-career-not-just-a-release'
const y1 = 'the-idea-behind-hour25'
const y2 = 'building-a-beverage-brand-from-the-ground-up'
const y3 = 'a-consumer-brand-with-a-reason-to-exist'
const k1 = 'less-with-intention-introducing-kaivin'
const k2 = 'the-details-that-define-an-essential'
const k3 = 'a-wardrobe-rather-than-a-trend'
const v1 = 'the-beginning-of-bloom'
const v2 = 'from-after-winter-to-bloom'
const v3 = 'fashion-as-an-ongoing-creative-process'
const s1 = 'introducing-vesper-novale'
const s2 = 'the-architecture-of-a-garment'
const s3 = 'a-modern-language-of-luxury'

const specs: Spec[] = [
  {
    n: '010', slug: o1, title: 'Everything Behind the Artist',
    subtitle: 'Independent musicians are asked to be a company before they have a team.',
    summary: 'Offstage Office is a Wilson Collective Group service venture for the practical work around independent music. It does not take ownership of the art, and it does not promise an audience.',
    category: 'services', venture: 'offstage-office', series: 'Offstage Office — Artist Notes', nav: 'ARTIST NOTES', part: '001', label: 'Office',
    tags: ['Offstage Office', 'artists', 'independence', 'services'],
    siblings: [o2, o3],
    pull: 'The song can be finished while the page that should hold it does not exist.',
    sections: [
      { id: 'load', title: 'The unpaid jobs around the music', paragraphs: [
        'An independent artist who has written the work still has to explain it. A website, a biography, a press kit, a release calendar, and a consistent set of images are not the music. They are the reason a venue, a listener, or a collaborator can find the music without a scavenger hunt. Those jobs accumulate until the person who should be in the studio is answering the same logistical questions every week.',
        'Offstage Office is being built for that accumulation. Wilson Collective Group’s record describes it as an artist-first support company: creative, digital, and operational help in one relationship, so the artist is not assembling a new freelancer for every missing piece. The venture is in production, which means the service, the website system, and the first client workflow are under development. It does not mean a public roster or a launched agency.',
      ]},
      { id: 'line', title: 'Support is not management', paragraphs: [
        'The phrase “everything behind the artist” can sound like a management company if it is left loose. It should not. A service can build a page, organize a rollout, and keep a project intelligible. A management agreement, a publishing deal, and a recording contract decide ownership and authority. Offstage Office is being drawn on the service side of that line. The artist keeps the name, the music, and the voice.',
        'The record is also clear about what help cannot honestly offer. No promise of fame, streams, virality, or industry success. Usefulness before impressiveness. Professional support that does not require the artist to already have industry money. Those principles are the brand. A larger claim would be advertising.',
      ]},
      { id: 'wcg', title: 'Why it sits inside the collective', paragraphs: [
        'WCG already builds brands, sites, and operating systems for its own ventures. Offstage Office asks whether that capability can be offered to musicians as a service without turning them into a portfolio of content. The parent company develops the brand, the intake, the delivery process, and the creative direction. The artist is not a subsidiary.',
        'The office is still being built. This essay is the reason it should exist. The next one is the work itself: sites, kits, releases, and the entry offer as it is actually written in the record.',
      ]},
    ],
  },
  {
    n: '011', slug: o2, title: 'The Business of Being Independent',
    subtitle: 'Websites, press kits, and release plans fail when they are purchased as unrelated errands.',
    summary: 'Offstage Office is organizing artist websites, press materials, release support, and presentation into one service. The $300 one-page site is a development target for the entry offer, not a checkout.',
    category: 'services', venture: 'offstage-office', series: 'Offstage Office — Artist Notes', nav: 'ARTIST NOTES', part: '002', label: 'Practice',
    tags: ['Offstage Office', 'websites', 'EPK', 'releases'],
    siblings: [o1, o3],
    pull: 'Disconnected vendors do not become a career just because each invoice was paid.',
    sections: [
      { id: 'stack', title: 'A stack of vendors is not a system', paragraphs: [
        'An artist can buy a logo, a one-page site, a photoshoot, and a posting schedule from four people who never speak. Each deliverable can be competent and the public presence can still feel accidental. Offstage Office is an attempt to keep identity, the digital home, and the release plan in one conversation, so the biography and the page and the rollout describe the same artist.',
        'The current service map includes a custom one-page site, music and streaming links, biographies, electronic press kit preparation, release planning, content direction, and basic project organization. Merchandise, booking inquiries, and education about the business of music are part of the longer architecture. Booking inquiries can be organized. They are not a guarantee of shows, and the company is not presenting itself as a licensed talent agency.',
      ]},
      { id: 'entry', title: 'The entry offer is specific on purpose', paragraphs: [
        'The record states that the accessible entry begins at $300 and centers on a custom one-page artist website built around the individual, not dropped onto a generic template. That sentence is the current development target. It is not a live payment page, and it is not a promise that $300 includes a full campaign. Higher levels for rollout, brand, and ongoing support are being designed. They are not a published rate card.',
        'Starting with the page is practical. A page is a destination that can hold the music, the story, and a way to be contacted. It is also small enough to deliver repeatably while the intake and revision process is still being learned. A dashboard full of analytics would be a costume at this stage.',
      ]},
      { id: 'coord', title: 'Coordination is the value', paragraphs: [
        'The value of a single office is not that every skill is rare. Writers, designers, and developers exist. The value is that someone is responsible for the handoff: the photo that matches the biography, the links that match the release date, the revision that does not restart the identity. That responsibility is what the client workflow under development has to prove.',
        'Until that workflow has been run, the honest description is a service in production. Artists who need the work are the audience. A count of them is not a number this record has, so it is not printed.',
      ]},
    ],
  },
  {
    n: '012', slug: o3, title: 'Building a Career, Not Just a Release',
    subtitle: 'A single launch is a moment. The office has to be useful in the months between moments.',
    summary: 'Offstage Office is aimed at the span of an independent career: consistency, ownership, and infrastructure that outlasts one release. An artist dashboard remains a later possibility, not software on offer.',
    category: 'services', venture: 'offstage-office', series: 'Offstage Office — Artist Notes', nav: 'ARTIST NOTES', part: '003', label: 'Career',
    tags: ['Offstage Office', 'careers', 'audience', 'ownership'],
    siblings: [o1, o2],
    pull: 'The release ends. The need to be findable does not.',
    sections: [
      { id: 'between', title: 'Between records, the amateur version of the business returns', paragraphs: [
        'Release support is the visible job. The quieter job is what happens after the posts stop: a mailing list nobody maintains, a page that still features the previous single, a folder of assets that only one person can find. A career is the repetition of that maintenance without it consuming the writing. Offstage Office’s longer aim is to be useful in that interval, not only in the week of a drop.',
        'Consistency is not a content quota. It is the decision that the artist’s name, images, and story still match six months later. Audience relationships, where they exist, are built by showing up as the same person. The service can organize that. It cannot manufacture attention, and it should not rent the artist’s identity in exchange for trying.',
      ]},
      { id: 'own', title: 'Ownership is the constraint on growth', paragraphs: [
        'Sustainable, for this venture, means the artist can leave with their work intact. Files, copy, and sites delivered under a service agreement should not become leverage. Recurring help is justified when it keeps saving time. It is not justified as a lock-in. That distinction is how Offstage Office can grow without drifting into a deal structure it has explicitly refused.',
        'A future artist dashboard — goals, releases, tasks, contacts, files, bookings as records rather than promises — would only be worth building after the service shows which of those objects people actually ask for. Designing the software first would invent a product from a menu. The menu is already long enough.',
      ]},
      { id: 'public', title: 'No launch date is also information', paragraphs: [
        'The development record lists public launch as not yet announced. Brand foundation, service structure, the website system, and client workflow are the work of 2026. That is a full enough plate. Announcing a platform, a network of venues, or a class of artists would be a different company.',
        'The artist belongs onstage. The office is the unglamorous proof that independence can be supported without being purchased. The proof is still in production.',
      ]},
    ],
  },
  {
    n: '013', slug: y1, title: 'The Idea Behind Hour25',
    subtitle: 'A name for the hour people claim, not a promise of more time.',
    summary: 'Hour25 is a functional beverage in development. The name points at ambition and personal ritual. It does not endorse sleep loss, and it does not describe a finished drink.',
    category: 'consumer', venture: 'hour25', series: 'Hour25 — Product Notes', nav: 'PRODUCT NOTES', part: '001', label: 'Idea',
    tags: ['Hour25', 'beverage', 'brand', 'ritual'],
    siblings: [y2, y3],
    pull: 'The extra hour is a choice. A can cannot mint one.',
    sections: [
      { id: 'hour', title: 'Twenty-five is a metaphor with a curfew', paragraphs: [
        'The day has twenty-four hours. Hour25 is the name for the stretch someone adds on purpose: after a shift, after class, before the rest of the house is awake, when a record or a plan or a training session still feels worth doing. Wilson Collective Group is building a beverage brand for that stretch. The brand is not a claim that the stretch should replace sleep.',
        'The existing record is careful about this, and the care stays. The message is not work until you break. The product is not a substitute for rest, and it is not another voice telling people their worth tracks their waking hours. Creators, builders, students, athletes, and people on night or early shifts are named because their hours are often self-assigned or oddly timed. They are not named as a market that should be exhausted.',
      ]},
      { id: 'category', title: 'Functional, and not yet a formula', paragraphs: [
        'Hour25 is recorded as a functional beverage company in development. That category describes intent: a drink with a job, connected to energy and focus in ordinary language, without a stereotype of aggression. It does not describe caffeine content, ingredients, flavors, or a nutrition panel. Those are absent because they have not been decided. Publishing a number now would be fiction.',
        'The visual idea — a strong numeral, a package that could sit on a desk or in a bag — is brand work. Early packaging direction is underway. A rendered can, were one shown, would be a study. There is no finished package and no shop.',
      ]},
      { id: 'earn', title: 'The name has to be earned by the drink', paragraphs: [
        'A clever hour does not survive a bad liquid. The company’s own earlier journal already argued that a beverage has to earn its place. This series continues that argument. Identity can be specific and still be empty if the product never becomes something a person would choose twice.',
        'Status is in production: name, position, and the start of formula, package, and sourcing research. Public launch is not announced. The idea is stable. The can is not.',
      ]},
    ],
  },
  {
    n: '014', slug: y2, title: 'Building a Beverage Brand From the Ground Up',
    subtitle: 'Flavor, regulation, and manufacturing are the product. The can is the last visible inch.',
    summary: 'Hour25’s formula, flavors, labeling, and manufacturing path are early research. This note separates that work from a finished consumer product.',
    category: 'consumer', venture: 'hour25', series: 'Hour25 — Product Notes', nav: 'PRODUCT NOTES', part: '002', label: 'Making',
    tags: ['Hour25', 'formulation', 'packaging', 'compliance'],
    siblings: [y1, y3],
    pull: 'Attractive packaging is a surface. A beverage is a regulated object.',
    sections: [
      { id: 'path', title: 'The sequence is longer than a design review', paragraphs: [
        'A drink becomes real through a chain: who it is for, which category it actually occupies, flavor direction, ingredient strategy, sensory testing, packaging, a manufacturer who can run it, shelf-life questions, labeling, and the cost that decides whether a price could ever be honest. Hour25 is early on that chain. The record says formula and flavor are in exploration, packaging is early, and sourcing and compliance research has started. No partner, lineup, or release date is finalized.',
        'Skipping to a can design would let the company talk about a product it cannot stand behind. The public site therefore does not show a finished can as a thing for sale. Studies can exist later. They would need to be labeled as studies.',
      ]},
      { id: 'claims', title: 'What cannot be said yet', paragraphs: [
        'Caffeine amount, a “no crash” promise, a medical benefit, and an athletic performance claim are all refused while the formula is open. Those refusals are safety notes on the venture, not modesty. A functional drink that hints at effects it has not tested is how this category embarrasses itself.',
        'Pricing is in the same category of absence. Cost of goods depends on the formula and the run. Publishing a price before those exist would be a costume of certainty. Sampling and feedback come before any announcement that a person can buy the drink.',
      ]},
      { id: 'now', title: 'Where the work actually is', paragraphs: [
        'Brand system, product direction, taste and format research, packaging language, and the compliance path are the modules on the record. They are the right modules for this stage. Distribution thinking is listed as a launch foundation, which means it is thinking, not a route to stores.',
        'Building a beverage from the ground up is mostly the decision to stay on the ground until the liquid is defensible. Hour25 is still there. That is the responsible place to be.',
      ]},
    ],
  },
  {
    n: '015', slug: y3, title: 'Creating a Consumer Brand With a Reason to Exist',
    subtitle: 'Differentiation that depends only on a campaign will not survive the shelf.',
    summary: 'Hour25 has to be a drink people want, not only a story about time. Channels such as retail and wholesale are later possibilities, not current operations.',
    category: 'consumer', venture: 'hour25', series: 'Hour25 — Product Notes', nav: 'PRODUCT NOTES', part: '003', label: 'Reason',
    tags: ['Hour25', 'brand', 'distribution', 'consumer'],
    siblings: [y1, y2],
    pull: 'If the drink is ordinary, the hour in the name is just typography.',
    sections: [
      { id: 'crowd', title: 'The shelf is already crowded with intent', paragraphs: [
        'Functional and energy-adjacent drinks already occupy the moments Hour25 is interested in: late work, training, a second shift. Many of them differentiate with flavor, stimulant load, price, or a loud identity. Entering that set with only a narrative would make Hour25 a campaign in search of a recipe. The reason to exist has to include the product: taste, a responsible formula, and a package that belongs in a real routine.',
        'The brand’s specific contribution, if the drink earns it, is tone. Recognition of intentional effort without the sneer of hustle culture. A person should be able to like the object without being recruited into a personality. That is a harder brief than a lightning bolt, and it is the one the record chose.',
      ]},
      { id: 'channel', title: 'Channels wait on the object', paragraphs: [
        'Direct sale, retail, wholesale, and multipacks are ordinary ways a beverage finds people. None of them are operating. Partnerships with artists, music, or events are culturally plausible for a WCG brand and are not agreements. Naming them as a strategy is fair. Naming them as a lineup would be false.',
        'Community and sampling are how a small brand learns whether the reason is real. They are also how it learns the reason was only internal. Both outcomes are useful. A launch date that precedes that learning is not.',
      ]},
      { id: 'place', title: 'A consumer venture inside a studio', paragraphs: [
        'Hour25 sits with WCG’s product work rather than with the software platforms. The studio can contribute brand, narrative, and operational discipline. It cannot improvise a co-packer or a label law. The development record treats manufacturing feasibility and labeling as research for that reason.',
        'The identity is built around the moments beyond routine. The product still has to join those moments as a drink, not as a poster. Until it does, the venture remains in development, on purpose.',
      ]},
    ],
  },
  {
    n: '016', slug: k1, title: 'Less, With Intention: Introducing Kaivin',
    subtitle: 'Elevated everyday clothing, defined by what it refuses to add.',
    summary: 'Kaivin is Wilson Collective Group’s quiet essentials label. Simplicity here is a design standard, not an absence of ideas, and not a copy of another minimal house.',
    category: 'venture-introduction', venture: 'kaivin', series: 'Kaivin — Wardrobe Notes', nav: 'WARDROBE', part: '001', label: 'Intention',
    tags: ['Kaivin', 'essentials', 'minimal', 'fashion'],
    siblings: [k2, k3],
    pull: 'A plain garment is not a blank. It is a set of decisions with nowhere to hide.',
    sections: [
      { id: 'plain', title: 'Minimal is not the same as unfinished', paragraphs: [
        'Clothing that carries no graphic is often described as simple, as if simplicity were the lack of a designer. The opposite is closer. Without a print to distract, weight, proportion, collar, rib, and color have to be right, or the garment is only a blank with a higher price. Kaivin is Wilson Collective Group’s attempt to make those decisions the identity.',
        'The label is for elevated everyday clothes: hoodies, pants, and the pieces around them, in a quiet register. It is not streetwear with the logos removed, and it is not an homage that hopes the customer will think of someone else. Research into other minimal brands can inform a studio. It cannot be the public personality. Kaivin has to be recognizable as itself, which at this stage means recognizable as a standard rather than as a famous silence.',
      ]},
      { id: 'why', title: 'Why it is not the other fashion ventures', paragraphs: [
        'WCG develops more than one clothing idea because the ideas disagree. Velvair tells chapters. Vesper Novale is concerned with tailoring and presence. BITHXR works in imperfection and revelation. Divergent Studios treats exhibitions as the release form. Kaivin is the one that believes a daily garment can be the whole point. Merging them would produce a closet with no point of view.',
        'The separation is also commercial. A person who wants a heavy, quiet set is not always the person who wants a floral chapter or a constructed jacket. Pretending one brand can speak all four languages is how young fashion groups become a single graphic in different colors.',
      ]},
      { id: 'status', title: 'Sampling is the current truth', paragraphs: [
        'Kaivin began its direction in 2024. Sampling and fit work are recorded as underway. Fabric composition, a finalized weight, a manufacturer, and a price are not on the public record, so they are not in this introduction. Black and neutral sets are the working wardrobe idea: relaxed hoodies and pants, tonal, with construction doing the talking. They are directions, not SKUs you can order.',
        'Less, with intention, is the standard the samples have to meet. Until they do, the intention is the public fact and the product remains in development.',
      ]},
    ],
  },
  {
    n: '017', slug: k2, title: 'The Details That Define an Essential',
    subtitle: 'Weight, fit, color, and stitch are the brand when the graphic is gone.',
    summary: 'Kaivin’s black and neutral essentials are studies in proportion and construction. No fabric specification is published because none is final.',
    category: 'product-development', venture: 'kaivin', series: 'Kaivin — Wardrobe Notes', nav: 'WARDROBE', part: '002', label: 'Detail',
    tags: ['Kaivin', 'construction', 'fit', 'materials'],
    siblings: [k1, k3],
    pull: 'The difference between two quiet hoodies is usually in the hand, not the photograph.',
    sections: [
      { id: 'hand', title: 'What a person actually notices', paragraphs: [
        'An essential is judged in the hand and after a few wears. Fabric weight changes drape and warmth. Construction changes whether a shoulder twists. Fit changes whether a relaxed pant looks considered or merely large. Color, in a quiet brand, is not a seasonal shout. It is the decision that a black set and a neutral set can sit together without one of them looking like an afterthought. Stitch, rib, and the way a hem recovers are the details that make a garment feel resolved.',
        'Kaivin’s development record points at heavyweight garments, relaxed and baggy proportions, substantial hand feel, and controlled branding. Those words are a brief. They are not a spec sheet. GSM, fiber content, and a mill are exactly the kinds of facts that get invented by accident. They stay unpublished until a sample has earned them.',
      ]},
      { id: 'sets', title: 'Two sets, one logic', paragraphs: [
        'The black essentials direction is a pullover hoodie and a matching pant: relaxed, minimal, built to be worn as a pair without becoming a costume. The neutral direction repeats the logic in a quieter color, so the wardrobe can include both without a logo to unify them. Cohesion comes from proportion and tone. If the two sets do not feel related in the hand, the idea has failed, regardless of how clean the lookbook is.',
        'Later categories — tees, longsleeves, knit, outerwear — are possible because a wardrobe needs them. They are not a requirement of the first sample. Adding them early would let the label look complete while the core piece is still undecided. The first release product is still an open question on the record.',
      ]},
      { id: 'diff', title: 'Small decisions are the differentiation', paragraphs: [
        'In a market of similar silhouettes, the copyable part is the outline. The harder part is consistency: the same standard of cloth and sew on the third production run as on the sample that convinced the studio. Kaivin does not have that run. Talking about longevity is a goal for the standard, not a customer claim about a garment that has not been worn in public.',
        'Photography for this kind of clothing should be architectural and spare, with room around the garment. The site uses type until real clothes can be photographed without pretending a render is a product. That restraint matches the label better than a borrowed image of someone else’s fabric.',
      ]},
    ],
  },
  {
    n: '018', slug: k3, title: 'Building a Wardrobe Rather Than Chasing a Trend',
    subtitle: 'Core product, small inventory, and the commercial difficulty of being quiet.',
    summary: 'Kaivin’s commercial idea is a stable set of clothes people can return to. Trend calendars and luxury language are the wrong tools for that idea.',
    category: 'strategy-vision', venture: 'kaivin', series: 'Kaivin — Wardrobe Notes', nav: 'WARDROBE', part: '003', label: 'Wardrobe',
    tags: ['Kaivin', 'wardrobe', 'inventory', 'direct to consumer'],
    siblings: [k1, k2],
    pull: 'A trend is a reason to replace the garment. An essential needs a reason to keep it.',
    sections: [
      { id: 'core', title: 'The business of not changing the product every season', paragraphs: [
        'Fashion companies are often organized around novelty. A quiet essentials label is organized around the opposite pressure: make a hoodie that does not need to be redesigned to justify a new drop. The commercial risk is real. Without a graphic or a celebrity moment, the product has to convert on quality and fit, and the company has to resist inventing urgency. Controlled inventory is part of that resistance. Making too many, too early, turns a standard into a clearance problem.',
        'Direct-to-consumer is the path that matches a small core. Selective retail can come later if the clothes and the production are steady enough to be explained by someone who does not work at WCG. Neither channel is open. There is no price and no first delivery date because the sample has not finished arguing.',
      ]},
      { id: 'relation', title: 'Repeat wear is the relationship', paragraphs: [
        'The customer worth designing for is the person who buys the pant because the last one held up, not because a campaign told them the color was finished. That relationship takes longer than a launch week and cannot be illustrated with a fake review. It also disciplines the studio. If the second batch drifts, the relationship ends, and no amount of minimal typography will restart it.',
        'Inside WCG, Kaivin can share manufacturing lessons with the other fashion ventures without sharing their surfaces. A tech pack discipline, a supplier note, a fit comment — those are infrastructure. The public brands stay separate so a lesson about cloth does not become a shared logo.',
      ]},
      { id: 'time', title: 'Timelessness is a claim you make later', paragraphs: [
        'Calling a garment timeless before it has been produced is advertising. The accurate statement is that Kaivin is trying to build clothes that can stay in a rotation for years, and that the test has not happened. Neutral color, restrained branding, and a focus on construction are how the label gives itself a chance at that test.',
        'Nothing unnecessary. Everything considered. The sentence is a standard for the sample room. The wardrobe is what follows if the standard survives contact with a factory.',
      ]},
    ],
  },
  {
    n: '019', slug: v1, title: 'The Beginning of Bloom',
    subtitle: 'Operation Bloom is a chapter about growth, not a mood board with a barcode.',
    summary: 'Velvair Studios treats a collection as a complete creative chapter. Operation Bloom is the chapter in sampling. It is not a biography and not a store that is open.',
    category: 'venture-introduction', venture: 'velvair-studios', series: 'Velvair Studios — Collection Notes', nav: 'COLLECTION', part: '001', label: 'Bloom',
    tags: ['Velvair Studios', 'Operation Bloom', 'collections', 'story'],
    siblings: [v2, v3],
    pull: 'A release that is only a garment has already thrown away half the chapter.',
    sections: [
      { id: 'chapter', title: 'The collection is the work', paragraphs: [
        'Velvair Studios started from a structural complaint. Fashion releases often treat the garment, the photograph, the package, and the sentence as four vendors. The studio’s bet is that they are one chapter, and that a chapter needs a subject. Operation Bloom’s subject is growth: recovery, change, and beauty that shows up after a harder season. That subject is a creative brief. It is not a story about a founder’s private life, and this essay does not invent one.',
        'The studio has been in development since 2023, with the Bloom direction taking shape after that and sampling recorded as the current phase. “Active venture” in the classification sense means the work is real and ongoing. It does not mean a wholesale account or a sold-out drop. Nothing in the chapter is offered for purchase on this site.',
      ]},
      { id: 'color', title: 'Color is doing narrative work', paragraphs: [
        'Light blue, a softer pink, black, and floral detail are not a random spring palette. They are how this chapter talks about coming out of a colder period without becoming cute for its own sake. The tension the record names — softness and strength — is the reason a relaxed streetwear silhouette is paired with a more delicate image. If the clothes only illustrate the flowers, the tension is gone and the chapter is a print.',
        'Writing, photography, packaging concepts, and objects such as a flower pendant or a bloom journal are part of the same imagination. They are story objects in the development record. They are not a gift-with-purchase program.',
      ]},
      { id: 'place', title: 'A narrative label among quieter and sharper ones', paragraphs: [
        'Velvair can sit beside Kaivin and Vesper Novale because it is not trying to be either. The narrative is the difference. Expressive color is allowed here and disciplined elsewhere. WCG’s job is to keep that difference visible while the sampling is unfinished, so the chapter is not rushed into a graphic that could have belonged to anyone.',
        'Bloom is a beginning. The studio’s right to change after it is the subject of the third note in this series. The first job is to finish telling this one honestly.',
      ]},
    ],
  },
  {
    n: '020', slug: v2, title: 'From After Winter to Bloom',
    subtitle: 'Three garments, and the discipline of not inventing their specifications.',
    summary: 'OB-003 After Winter Pants, a pink hoodie, and a unisex tee are the lead studies of Operation Bloom. Working names Hoodie #7 and Men’s Tee #7 label the latter two. They are not a finished size run.',
    category: 'product-development', venture: 'velvair-studios', series: 'Velvair Studios — Collection Notes', nav: 'COLLECTION', part: '002', label: 'Garments',
    tags: ['Velvair Studios', 'OB-003', 'Operation Bloom', 'sampling'],
    siblings: [v1, v3],
    pull: 'A named sample is not a manufactured product. The name is how the studio keeps the sample from dissolving into “the blue pant.”',
    sections: [
      { id: 'pants', title: 'After Winter is a specific pant', paragraphs: [
        'The archive describes the process narrowing toward a light-blue version of the OB-003 After Winter Pants: a relaxed, baggy pant with floral elements. The name does the work a season title should do. After winter is the chapter’s plot, worn as a silhouette that still belongs to streetwear rather than to a costume department. Floral detail on that volume is the argument. It only works if the flower is designed, not scattered on to prove the theme.',
        'No fabric content, no fit spec, and no production quantity is published, because the public record does not have a final one. Sampling is the milestone that is true. A factory date would be a wish.',
      ]},
      { id: 'tops', title: 'The hoodie and the tee have to belong to the same weather', paragraphs: [
        'Beside the pant, the record holds a softer pink hoodie and a unisex tee. This development pass uses Hoodie #7 and Men’s Tee #7 as working identifiers so the pieces can be discussed without pretending the archive used those exact codes. The hoodie carries the chapter’s softer color. The tee is a graphic problem: unisex in styling, specific enough to be part of Bloom rather than a blank with a slogan.',
        'Three pieces can be a collection if they share proportion, palette, and the same emotional temperature. They can also be three products that happen to be in the same folder. The sampling process is where that difference becomes visible. Campaign images and packaging concepts are being coordinated so the folder has a chance to become a chapter. They are concepts.',
      ]},
      { id: 'whole', title: 'The object around the garment', paragraphs: [
        'A pendant and a journal are easy to overclaim. In the record they are ways the story can exist off the cloth: a small object, a place to write. If they are made, they should feel like they came from the same room as the pant. If they are not made, the clothes still have to carry the chapter. Accessories are not a rescue plan for an unclear garment.',
        'From after winter to bloom is a sequence inside one collection, not a promise of a second drop. The next note is about what the studio is allowed to do after this chapter, which includes leaving the flowers behind.',
      ]},
    ],
  },
  {
    n: '021', slug: v3, title: 'Fashion as an Ongoing Creative Process',
    subtitle: 'Velvair Studios has to be able to change its mind after Bloom.',
    summary: 'Future Velvair collections should be free to leave florals and pastels. The method — a chapter, not a pile of graphics — is what should continue.',
    category: 'strategy-vision', venture: 'velvair-studios', series: 'Velvair Studios — Collection Notes', nav: 'COLLECTION', part: '003', label: 'Process',
    tags: ['Velvair Studios', 'collections', 'creative process'],
    siblings: [v1, v2],
    pull: 'A studio that can only repeat its first palette has a print, not a practice.',
    sections: [
      { id: 'after', title: 'The risk of becoming the flower brand', paragraphs: [
        'Operation Bloom is specific, which is its strength and its trap. If every later piece is light blue and botanical, the studio will have branded a season as a permanent identity. Growth, which is the chapter’s own subject, includes growing out of the image that announced you. Future collections should be able to change theme, temperature, and graphic language. The record already says each future collection can introduce a new story, color system, and emotional theme. That sentence is permission, and it should be used.',
        'What continues is the method. Clothing, photography, and writing conceived together. A release that can be explained as a chapter. A refusal to treat a campaign as a separate deliverable pasted on at the end. Collaborations with artists or photographers are possible inside that method. None are announced, so none are named.',
      ]},
      { id: 'research', title: 'Visual research is part of the product', paragraphs: [
        'A narrative label lives or dies on whether the images are as considered as the seam. Photography direction, locations, and the writing that sits beside a look are not marketing aftercare. They are how a person understands why the pant is blue. While samples are unfinished, that research can proceed without pretending a lookbook is a lookbook of finished clothes. Label the study as a study.',
        'Commercial reality still applies. Direct-to-consumer releases and careful campaigns are the model being aimed at. A chapter that cannot be produced is a portfolio piece. Velvair’s sampling phase is the bridge, and it is not crossed yet. Manufacturing milestones beyond sampling are not claimed.',
      ]},
      { id: 'open', title: 'Open on purpose', paragraphs: [
        'Creative process is a dull phrase until it means something operational: the studio may abandon a motif that is working if it starts to lie. Bloom should be completed as well as it can be completed. It should not be installed as a uniform. Softness and streetwear can meet again later under a different sky.',
        'Growth is never a finished process. Neither is creativity. The line is a working rule, not a caption for a product that is already in a store.',
      ]},
    ],
  },
  {
    n: '022', slug: s1, title: 'Introducing Vesper Novale',
    subtitle: 'A more constructed wardrobe, kept separate from Kaivin’s essentials.',
    summary: 'Vesper Novale is Wilson Collective Group’s early luxury-minded fashion venture: tailoring, shirting, and presence without streetwear and without a borrowed gold palette.',
    category: 'venture-introduction', venture: 'vesper-novale', series: 'Vesper Novale — Atelier Notes', nav: 'ATELIER', part: '001', label: 'Presence',
    tags: ['Vesper Novale', 'tailoring', 'fashion', 'refinement'],
    siblings: [s2, s3],
    pull: 'Kaivin asks what a day needs. Vesper Novale asks what a room requires.',
    sections: [
      { id: 'room', title: 'Sophistication as a job, not a filter', paragraphs: [
        'Vesper Novale exists because Wilson Collective Group’s fashion work was in danger of implying that every garment it makes is casual. A company can love a heavy hoodie and still want a label that thinks about a jacket, a shirt, a trouser, and the way those pieces let a person occupy a professional or social room. That label is Vesper Novale. It is in early identity and product development. It has no collection, no store, and no runway.',
        'Refinement without excess is the brief. Precision, proportion, cloth, and restraint are the tools. Personal presence is the effect being studied: clothing that changes how someone enters a room without announcing a logo or a costume of wealth. Black, ivory, charcoal, and muted earth are the working palette. Metallic shorthand for luxury is declined.',
      ]},
      { id: 'not-kaivin', title: 'The distinction is the point of having two labels', paragraphs: [
        'Kaivin is relaxed, substantial, everyday. Vesper Novale is more structured, more formal in its ambitions, interested in tailoring fabrics and shirting rather than in the heavy cotton set. If the two labels start to share silhouettes and language, one of them is unnecessary. The development record keeps them apart for that reason, alongside Velvair’s narrative work and the later alternative and exhibition labels.',
        'Men’s and women’s directions are both in the long-term category list: suits, jackets, trousers, polos, shirts, knit, outerwear, dresses, accessories. Both directions are preserved. Neither has a first sample priority chosen. The open question is part of the introduction, not a detail to hide.',
      ]},
      { id: 'earn', title: 'Premium is a word that has to wait', paragraphs: [
        'The venture can aim at a premium position. It cannot claim luxury manufacturing, rare cloth, or a clientele. Those arrive, if they arrive, through product. The existing identity and logo stay. This work is not a rebrand. It is a clarification of what the name is for.',
        'An internationally minded presentation is a hope on the record. Geography of a campaign is irrelevant until there is a garment that survives a fitting. The atelier, for now, is a standard of thinking.',
      ]},
    ],
  },
  {
    n: '023', slug: s2, title: 'The Architecture of a Garment',
    subtitle: 'Structure, drape, and the body, before any claim of a luxury make.',
    summary: 'Vesper Novale’s product questions are architectural: how a jacket is built, how cloth falls, how men’s and women’s wardrobes are developed without a false production story.',
    category: 'design-development', venture: 'vesper-novale', series: 'Vesper Novale — Atelier Notes', nav: 'ATELIER', part: '002', label: 'Structure',
    tags: ['Vesper Novale', 'tailoring', 'construction', 'drape'],
    siblings: [s1, s3],
    pull: 'A lapel is a structure. Calling it luxury does not sew it.',
    sections: [
      { id: 'build', title: 'Tailoring is a set of decisions about support', paragraphs: [
        'A tailored garment is architecture at the scale of a torso. Canvas or its absence, the pitch of a shoulder, the balance of a trouser, the way a shirt collar sits when the wearer turns — these are the decisions that make clothing feel composed. Vesper Novale’s interest is those decisions, applied to a contemporary wardrobe rather than to costume. The interest is not yet a pattern block. No make is claimed, because no make has been established in the record.',
        'Drape is the partner of structure. A cloth that will not fall correctly cannot be rescued by a darker color or a quieter campaign. Material character — shirting, woolen ideas, outerwear cloth — is named on the record as the difference from Kaivin’s heavyweight casual cotton. Naming a category of cloth is not naming a supplier. Material sourcing is still an open question.',
      ]},
      { id: 'bodies', title: 'Two wardrobes, one standard', paragraphs: [
        'Men’s and women’s clothing in this register are not a single block graded and hoped for the best. The record keeps both directions because the label is meant to dress more than one kind of professional life. Dresses and tailoring for women sit beside jackets and trousers for men as intentions. Developing them well means separate attention to proportion. It does not mean a promise that both will be sampled in the same season, or in any announced season.',
        'Season names, when the brand uses them, should describe a coherent wardrobe. There is no season name to preserve yet beyond the principle. Inventing “Autumn” something would be a costume of maturity.',
      ]},
      { id: 'photo', title: 'How this should eventually be seen', paragraphs: [
        'Editorial photography for Vesper Novale should be architectural and quiet: clothes in space, not a tourism advertisement and not a pile of accessories. Until there are clothes, the public face is typography and the written standard. That is preferable to a stock image of a suit that is not ours.',
        'The architecture of a garment is the work of the next phase, after a first category is chosen. The choice is still open. The essay’s job is to say what “chosen” will have to mean: a pattern, a cloth, a body, and a refusal to call the sketch a collection.',
      ]},
    ],
  },
  {
    n: '024', slug: s3, title: 'Building a Modern Language of Luxury',
    subtitle: 'Credibility for a new label is repetition and proof, not a louder word.',
    summary: 'Vesper Novale can aspire to a premium position only by demonstrating cloth, construction, presentation, and care. Aspiration is not a manufacturing achievement.',
    category: 'strategy-vision', venture: 'vesper-novale', series: 'Vesper Novale — Atelier Notes', nav: 'ATELIER', part: '003', label: 'Credibility',
    tags: ['Vesper Novale', 'luxury', 'credibility', 'brand'],
    siblings: [s1, s2],
    pull: 'A new label does not inherit luxury. It has to behave as if the customer has seen better.',
    sections: [
      { id: 'word', title: 'The word is ahead of the object', paragraphs: [
        'Luxury, on a young brand, is usually a typeface and a price. Sometimes it is a gold line. Vesper Novale’s record rejects that shortcut and still uses the word, carefully, as a direction: mature, refined, internationally minded. The honest split is this. The aspiration is allowed. The achievement is not claimed. Premium ambitions are a brief for development. Demonstrated quality is a garment someone can examine.',
        'Credibility, when it comes, will be boring to announce. Consistent fit. Cloth that matches the description. A presentation that does not overshoot the product. A customer experience that does not treat a first client as an audience for the brand’s anxiety. None of those systems exist yet. Writing them down is how the label avoids discovering, too late, that it only designed a logo.',
      ]},
      { id: 'long', title: 'A language has to last more than a lookbook', paragraphs: [
        'A modern language of luxury, for this company, means clothes that can be worn in real rooms and still feel considered five years later. It means seasons that are wardrobes rather than themes. It means the existing mark continues, so the label does not spend its early years reintroducing itself. Long-term relevance is a design constraint: avoid the detail that only works as a trend.',
        'Commercially, the path is a direct wardrobe and, only later, selective retail if the product can be explained by a shop that did not design it. Price architecture waits on cost. Distribution waits on product. The sequence is the strategy. Reversing it is how concepts announce themselves into silence.',
      ]},
      { id: 'company', title: 'Inside the collective, still early', paragraphs: [
        'Vesper Novale is a WCG-owned venture in development, started in 2024, still at positioning and design language. It shares operational kinship with the other fashion labels and shares almost nothing visually. That is the correct relationship. A holding company that makes its labels match has built a house style, not a portfolio.',
        'Presence does not require excess. The sentence is the filter for the next design decision. If a detail exists to signal wealth rather than to improve the garment, it does not belong. The filter can be applied now. The garment it protects is still ahead.',
      ]},
    ],
  },
]

export const portfolioJournalEntriesB: JournalEntryFull[] = specs.map(essay)
