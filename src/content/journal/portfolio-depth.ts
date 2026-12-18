import type { JournalEntryFull, JournalSection } from './types'
import { depthRest } from './portfolio-depth-rest'

const more: Record<string, JournalSection[]> = {}

function add(slug: string, sections: JournalSection[]) {
  more[slug] = sections
}

add('more-than-a-marketplace-introducing-district88', [
  {
    id: 'neighborhoods',
    title: 'What a neighborhood means in practice',
    paragraphs: [
      'Calling District88 a district is useful only if the metaphor predicts a structure. A storefront has one job and one success metric. A district has blocks that can be busy on different days. Market can be the place a transaction clears. Culture can be the place a person learns why a silhouette mattered in a particular city. Community can be the place a local scene recognizes itself. Explore is how a newcomer moves between those blocks without already knowing the names. The development record lists those areas because the company has already rejected the smaller product: a resale catalog with a feed attached as decoration. The rejection is old enough to have archive entries. This essay is not a reversal of that decision. It is a restatement with the operational consequence included. The blocks that touch money have to be built carefully enough that the blocks that do not touch money are not organized around a broken promise.',
      'Photography, music, and independent brands sit in the same sentence as sneakers because that is how the culture already behaves. A platform that only understands SKUs will keep exporting its users to wherever the rest of the culture lives. District88’s bet is that the export is the fragmentation, and that holding more of the day is a product decision rather than a branding exercise. Holding more of the day also means moderating more of the day. Clips, comments, and profiles are not free once they exist. They are a queue. The company should not open them to look complete while the authentication path is still a document.',
    ],
  },
  {
    id: 'honesty',
    title: 'What this introduction refuses to count',
    paragraphs: [
      'There is no user total, no gross merchandise number, and no city-by-city traction in the public record, so this introduction does not borrow them from the atmosphere of the category. There is also no confirmed public website. A domain can be discussed in planning and still be the wrong thing to print, because a printed domain is read as an invitation. The invitation, today, is to understand the venture. The product areas a visitor can read on the venture page are the planning map, including seller tools and the historical fee targets, labeled as planning. Reading them as a menu is the mistake the page is written to prevent.',
      'Wilson Collective Group’s role is the unglamorous combination the record already names: product strategy, software, brand, community design, and the operational picture of fulfillment. That combination is why District88 is a flagship rather than a side graphic. It is also why the flagship is allowed to be unfinished in public. A company that only exhibits finished things will eventually invent finished things. The cultural platform is real as a direction and as ongoing development. It is not real as a place you can already buy from. Both halves of that sentence are the introduction.',
    ],
  },
])

add('trust-identity-and-independent-commerce', [
  {
    id: 'inspection',
    title: 'Inspection is a process with a remainder of doubt',
    paragraphs: [
      'A buyer wants certainty. A marketplace can offer a procedure. The procedure on the District88 record runs through listing, purchase, a payments provider, shipment to a verification point when the item requires it, inspection against a written standard, packaging, delivery, and a payout that follows the rules rather than the seller’s preference. Each step can fail in an ordinary way. A photo can omit a flaw. A shipper can delay. An inspector can miss a counterfeit that was built to be missed. Publishing the procedure is still worth doing, because a buyer should know which failures the system is designed to catch and which ones remain possible. The sentence the company owes is not “authenticated, therefore genuine forever.” It is “inspected against a standard we can describe, with a dispute path when the standard and the object disagree.”',
      'Payout timing is part of the same honesty. Holding funds until a delivery condition is met protects the buyer and delays the seller. That delay has a cost, and sellers will feel it. Calling the hold escrow, as if a licensed escrow relationship had been created, would dress a payments control in the wrong legal costume. The record does not claim that costume. Fees, when they are eventually real, have to be explainable next to this cost. A lower percentage paired with a monthly tool charge is only coherent if the tools are real. The historical targets — the free tier near fifteen percent, and the paid tiers near fourteen ninety-nine, forty-nine ninety-nine, and ninety-nine ninety-nine dollars — are recorded so they are not forgotten and so they are not mistaken for a current price list.',
    ],
  },
  {
    id: 'reputation',
    title: 'Reputation is infrastructure',
    paragraphs: [
      'Independent sellers rarely fail for lack of a place to type a price. They fail because the place does not remember them. A review, a follower relationship, a storefront that can be recognized, and a simple view of what sold are how a person becomes a business instead of a listing. District88’s seller sketch includes those objects at different depths, from a basic profile to something closer to operations: inventory, a pipeline of orders, more than one brand. Depth costs money to build and to support. The essay’s point is not to rank the tiers. It is to notice that a marketplace which only charges a commission is renting a checkout, while a marketplace which also offers a workable back office is selling time. Time is the thing a small seller is shortest on.',
      'Packaging belongs in this conversation because it is the one moment the buyer can see the platform’s care without reading a policy. A protector, a note, a wrap that does not destroy the shoe: these are candidates because they address anxiety, not because unboxing is a genre. If the kit costs more than the trust it creates, it should be cut. Identity work for sellers has the same test. A custom storefront that nobody can operate is a template with a higher fee. The tools ship when they can be used. Until then they stay in the planning record, which is where a serious reader should expect to find them.',
    ],
  },
])

add('building-an-ecosystem-around-culture', [
  {
    id: 'sequence',
    title: 'Sequence is a form of respect',
    paragraphs: [
      'An ecosystem diagram flatters every box equally. The boxes are not equal. Market and the seller tools are the load-bearing wall. Drops and Radar matter because release culture is how this category keeps time, but a calendar of shoes attached to a checkout that cannot describe condition is a poster. Culture and Clips matter because the platform wants to be inhabited, and inhabited spaces need editors and moderators, not only upload buttons. Learn is how a newcomer stops depending on rumors. Grow is how a seller who has survived the first months gets something more useful than a motivational caption. Vault is personal memory, which is a different product from a public feed and should not be collapsed into one. Lab is where experiments are allowed to be experiments. Heart is a name for community-minded work that must not be used as a donation claim.',
      'Sole Mates stays in its recorded shape: friendships, creative connections, business relationships built on shared interest. Expanding it into dating would import age rules, reporting, and a moderation problem the current design has not taken on. Leaving the name in the map without that expansion is cleaner than quietly widening it. People can want more than one kind of relationship inside a culture. The platform does not have to host every kind in version one, and version one is not what is being shipped this season anyway.',
    ],
  },
  {
    id: 'roles',
    title: 'Role change is the only ecosystem worth the word',
    paragraphs: [
      'The reason to keep all of these neighborhoods on one map is a person, not a feature checklist. A collector who later sells, a seller who later publishes, a reader who later lists a small brand: that path is the cultural argument. It fails if each role requires a different company and a different reputation that does not travel. It also fails if the platform rushes the later roles in order to look like a super-app. Wilson Collective Group can hold the ambition and the sequence at the same time. Ambition without sequence is how a pitch deck sounds. Sequence without ambition is how a commodity marketplace stays a commodity.',
      'Other fashion ventures in the collective could one day be discovered inside this culture rather than only on their own pages. That is a potential relationship, the kind the directory now labels as potential. It is not a distribution deal. District88 does not become the mandatory storefront for Kaivin or Velvair by being related to them on a website. If that ever happens it will be a decision with commercial terms, not a line in an essay. The essay’s last job is simpler. The platform is being built around the people who make the objects meaningful. Those people are not a metric yet. They are the constraint on what gets built first.',
    ],
  },
])

add('the-infrastructure-behind-everything-we-build', [
  {
    id: 'tools',
    title: 'Disconnected tools tax the same decision twice',
    paragraphs: [
      'The cost of a scattered company is rarely the subscription fee. It is the second meeting in which a date is renegotiated because the first date lived in a different app from the sample status. Wilson Collective Group’s work crosses fashion development, client communication, content, software, and the ordinary paperwork of a limited liability company. A generic task list can hold a due date. It does not know that a venture has a public status which must match the internal one, or that a client project is not an owned brand. HQ OS is the attempt to make that distinction structural. The command environment is for the company first. The phrase “potential external product” is kept in the record so the architecture is not painted into a single-tenant corner. It is not kept there as a waitlist.',
      'Institutional memory sounds abstract until someone new has to learn why a label was separated from another label. If that reason is only in a chat, the separation will be relitigated. Knowledge, in the HQ OS vocabulary, is the place a decision can be reread without summoning the person who made it. That is a modest feature and a high standard. A document that cannot be found is not knowledge. A dashboard that summarizes documents it cannot open is decoration. The public site has already chosen the stricter standard for what it will say about unfinished work. The internal system should not be the place the company goes to be less strict.',
    ],
  },
  {
    id: 'charts',
    title: 'Visibility without invented numbers',
    paragraphs: [
      'Command Center is easy to picture as charts. Charts are appropriate when they are counts of records: open tasks, launches missing a named owner, ventures whose public sentence has drifted from the internal phase. They are inappropriate when they imply revenue, conversion, or team size the company has not published and may not have. The infrastructure project is not a place to practice fiction that the marketing site refused. If a module cannot show a true record, it should show less. Empty states are more professional than sample analytics.',
      'The status that governs this essay is the one on the venture page. Core modules and data architecture are in development. Many named rooms are concepts or early builds. The company is not running its entire life inside a finished HQ OS, and it should not narrate itself as if it were. The infrastructure behind the work is being built because the work is already too plural for a folder. That reason is sufficient. It does not require a customer, a price, or a claim that the folder has already been replaced.',
    ],
  },
])

add('an-operating-system-for-independent-businesses', [
  {
    id: 'unit',
    title: 'A venture record is the spine',
    paragraphs: [
      'Information architecture for a studio starts with the unit that must not fork. The venture — its name, its relationship to Wilson Collective Group, its phase, the sentences it is allowed to say in public — is that unit. Projects, campaigns, samples, and invoices should point at it. When they do not, the company grows a second description of the same business, and the two descriptions drift. Brand Builder and Content Studio are useful because brand work is where drift starts: a caption invents a claim the product page has not earned. Launch Lab is useful because a date without a checklist is how unfinished objects get announced. Commerce Lite is useful only for ventures that actually have orders. A figure in character design does not need an inventory module staring at it.',
      'The fashion-specific tools already named in the record — tech packs, a drop planner, a lab for samples — should appear for the ventures that sew, and disappear for the ones that do not. This is the flexibility that matters. Unlimited custom fields feel flexible and produce a form nobody trusts. A small set of rooms, attached to the right venture, is harder to design and easier to use. Permissions sit underneath both. A client photography project and an owned label can share a company and must not share a careless edit right. The architecture is the product. The module list is a table of contents that can be wrong if it is treated as a shipment.',
    ],
  },
  {
    id: 'later',
    title: 'The long list is a parking lot',
    paragraphs: [
      'Calendars, budgets, expense categories, a light CRM, contracts, invoices, suppliers, approvals, audit logs, and automations are all plausible pieces of an operating system. They are also a way to never finish. The design rule worth keeping is pain-based priority. A workflow that the company already botches in documents earns a module. A workflow that sounds like enterprise software does not earn one by resemblance. Reporting should be a view of the records, not a parallel universe of metrics. Automation should remind and gate. It should not spend, send, or publish.',
      'Independent businesses beyond WCG are the thought experiment that keeps the data model from hard-coding one founder’s habits. They are not a market this essay is allowed to size. If the system cannot yet run the company that is designing it, it has no business being described as ready for anyone else. The relationship between flexibility and complexity resolves in favor of the record a person will still fill in on a tired Thursday. That person is the user. The architecture is finished, for a given module, when that person stops keeping a shadow copy.',
    ],
  },
])

add('building-companies-without-building-chaos', [
  {
    id: 'owner',
    title: 'Accountability is a name next to a task',
    paragraphs: [
      'Chaos in a multi-venture company is not noise. It is anonymity. Work moves, and when it stalls nobody is sure who was supposed to move it. HQ OS’s philosophy is that visibility is responsibility: an owner, a status that a skeptical colleague would recognize, and a decision that can be reopened without a séance. Structured workflows help when they match the work. A launch checklist that demands a price for a beverage with no formula is not structure. It is a form punishing honesty. The checklist has to know the venture’s phase. That is another reason the venture record is the spine.',
      'Automation is the second chapter, not the first. A reminder that a sample has no owner is healthy. A bot that emails a supplier because a date field was empty is how a young company creates obligations it did not intend. The same line governs Willa, discussed elsewhere. The operating system stores. An assistant may later prepare. Neither is allowed to treat a draft as a fact. Sustainable growth, for this company, means another venture can be added without a new stack of logins. It does not mean headcount, revenue, or a claim that the studio has become an institution in the bureaucratic sense. The institution it is trying to be is a memory.',
    ],
  },
  {
    id: 'outside',
    title: 'Other companies are a question, not a SKU',
    paragraphs: [
      'Creators, studios, and small teams with more than one project live in a similar mess. It is reasonable to notice the resemblance. It is not reasonable to imply that HQ OS is a product they can buy, implement, or tour. No onboarding exists. No commercial version has been scoped in public beyond the open questions already on the record: which modules first, whether a client-facing version should exist, what it would exclude. Those questions should stay open until the internal version has survived a real season of work.',
      'Building companies without building chaos is a standard WCG can apply now, with or without the finished software. Write down the phase. Name the owner. Do not announce a capability the record does not support. The software is the attempt to make that standard cheaper to keep. Until it does, the standard still governs the website, the journal, and the way ventures are allowed to describe themselves. The infrastructure is behind the work. It is not ahead of the truth.',
    ],
  },
])

add('introducing-willa-intelligence-that-understands-the-work', [
  {
    id: 'context',
    title: 'Context is a set of records, not a vibe',
    paragraphs: [
      'Understanding the work sounds like a personality. In this project it is a permissioned view of ventures, documents, deadlines, and decisions that were actually written down. A general assistant is brilliant at the paragraph it can see and indifferent to the paragraph it cannot. Willa is being researched because indifference is expensive in a company with many ventures. The archive’s turn — from a helpful chatbot-like assistant toward a layer that can move between one business and the whole collective when it has approved information — is the requirement. Continuity matters because the questions repeat. The third request for a status should consult the status, not improvise a fresher one.',
      'Reliability is the ability to stop. If the caffeine content of Hour25 is not decided, an assistant that supplies a number has failed, even if the number sounds plausible. The public site already treats that failure as a publishing error. An internal tool that commits it would train the company to trust fluency over files. Privacy is the same rule from the other side. A person asking nicely is not an access grant. The assistant should say what it cannot see. That sentence is more valuable than a guessed summary, and it is harder to make a language interface say, because the interface is built to continue.',
    ],
  },
  {
    id: 'difference',
    title: 'The difference from a chatbot is accountability',
    paragraphs: [
      'A chatbot is a window with a memory of the thread. Willa, in the form being defined, would be accountable to a source outside the thread. That is the product distinction worth defending. It does not require a face, a robot, or a claim of general intelligence. It requires a knowledge layer, a permission system, and a refusal to present planned systems as running ones. The venture’s status is research. Architecture and vision are being defined. Scheduling, content help, and development-tool ideas are on the map as intentions, including a conceptual connection to the way the company already builds software. Intentions are not integrations.',
      'Judgment stays with people because strategy is not a retrieval problem. An assistant can lay out the last three decisions. It cannot responsibly choose the fourth and execute it while the company is at lunch. The record says so in three lines: no important communications without approval, no pose of full autonomy, no replacement of human judgment. Those lines are the introduction. Everything else is a capability that waits on them.',
    ],
  },
])

add('from-conversation-to-coordination', [
  {
    id: 'states',
    title: 'Five states that must not collapse',
    paragraphs: [
      'Coordination fails in software when the interface has one button called done. Willa’s proposed discipline is five states with different colors of responsibility. Suggesting is cheap and should look cheap. Preparing is a draft a person can edit: a briefing, a reply, a checklist. Requesting approval is a pause. Executing is allowed only after that pause, and only for the action that was approved. Reporting is a statement about the world, not about the model’s intention. If the message was not sent, the log does not get to say it was. This is tedious to design and it is the entire difference between an assistant and a narrator.',
      'The rooms on the map — briefing, chat, work, calendar, inbox, businesses, content, commerce, money, people, knowledge, agents, approvals, connections, activity — are a way to keep those states from living in one undifferentiated thread. A briefing should be sourced. An inbox draft should be visibly unsent. A money question should know whether the asker is allowed to hear the answer. Specialized agents are a later cut of the same idea: a narrow job with a narrow view. An agent that can wander is just the general assistant again, with a costume.',
    ],
  },
  {
    id: 'oversight',
    title: 'Oversight, privacy, and the log',
    paragraphs: [
      'Human oversight is not a lack of confidence in the technology. It is a recognition that some actions are expensive to undo. External email, a payment, a deletion, a public post: these require a person. Internal summaries of approved documents can be looser, and even those should cite the document. Privacy is role-shaped. Client work and owned ventures already have different relationships to the company. An assistant that flattens them because they live in one database has misunderstood the company. The activity log is how anyone, later, can see the difference between a suggestion and an action. Without it, “Willa handled it” becomes folklore.',
      'None of these rooms can be opened today. Research is allowed to specify them so the build does not start at the chat window and discover the approval problem after something has been sent. From conversation to coordination is a sequence. The company is at the beginning of it, writing the sequence down so a future interface cannot skip the middle.',
    ],
  },
])

add('intelligence-and-infrastructure', [
  {
    id: 'pair',
    title: 'The record has to be boringly true',
    paragraphs: [
      'Willa and HQ OS are complements in a specific direction. The operating system is where a venture’s phase, a task’s owner, and a document’s latest version live. The assistant is how a person asks for that material without already knowing which module buried it. If the material is wrong, the assistant’s summary is a polished wrongness. If the material is missing, the correct assistant behavior is to say so and point at the gap, not to fill the gap with a plausible company. This is why the infrastructure project is not a detail underneath the intelligence project. It is the condition. Building Willa against a pile of chats would recreate the problem HQ OS exists to end.',
      'The dependency also disciplines HQ OS. People maintain records they can use. A briefing that saves a Thursday meeting is a reason to keep the status current. That incentive stops being healthy if the assistant is allowed to edit the record to make the briefing cleaner. Writes should be rarer than reads, and consequential writes should be approvals. The future worth describing is a person who starts the day with deadlines that exist and drafts they can refuse. It is not a building that runs itself.',
    ],
  },
  {
    id: 'boundary',
    title: 'No autonomy by implication',
    paragraphs: [
      'Context-aware operational software is a fair description of the ambition. Autonomous is not. The word sneaks in through demos: the assistant “takes care of” a vendor, “updates” a launch, “notifies” a client. Each verb needs a receipt. Willa should be able to show the source, the approval, and the result, or it should use a smaller verb. Specialized help for a single brand — District88’s catalog language, a fashion tech pack, a release checklist for an artist — can sit on this pattern later. Those are possible scopes. They are not current connections, and the fashion and commerce ventures are not customers of an internal tool.',
      'The relationship is defined so it can be built without a merger. HQ OS does not become Willa. Willa does not become the database. Research remains the public status of the assistant, and development remains the public status of the operating system. The essay’s job is to keep that pair intelligible. An intelligent layer on an untrusted record explains the mess with confidence. The company is trying to build the record first, and the confidence second, and only where it has been earned.',
    ],
  },
])

add('everything-behind-the-artist', [
  {
    id: 'jobs',
    title: 'The jobs are ordinary, which is why they pile up',
    paragraphs: [
      'Independent music asks one person to be a writer, a designer, a publicist, a web editor, and a project manager, often in the same month a release is due. None of those jobs is mysterious. A page, a biography, a press kit, a list of links that match the songs that are actually out: each can be bought. The pile is the problem. Offstage Office is Wilson Collective Group’s attempt to put the pile in one relationship so the artist is not re-explaining their name to a new vendor every time a piece is missing. The art stays in front. The office is the work that makes the art findable. That sentence is the positioning, and it is also a limit. Findable is not famous. Supported is not signed.',
      'The venture is owned by WCG and is in production in the specific sense the record uses: service structure, website system, and first client workflow are being built. No public launch date is announced. No roster is implied. The company can develop intake, delivery, and creative direction without pretending the first workflow has already been proven at scale. Usefulness before impressiveness is the operating line. A beautiful brand system that does not produce a page an artist can send to a venue has failed the line.',
    ],
  },
  {
    id: 'ownership',
    title: 'Service is not a quiet transfer of rights',
    paragraphs: [
      'Artist-first language is common and often empty. The concrete version is contractual and boring. A service agreement can cover a website, a biography, a rollout plan, and a revision cycle. It should not quietly become a management deal, a publishing claim, or a recording contract. Offstage Office is being drawn on the service side of that line so independence remains ownership. The artist keeps the music and the name. Files delivered should leave with the artist. Help that can only be received by surrendering the work is a different industry, and it is not this one.',
      'The office also declines to guarantee bookings or to present itself as a licensed talent agency where a license would be required. Organizing an inquiry is not the same as procuring a show. The distinction protects the artist from a promise and protects the company from a costume. Everything behind the artist is a large phrase. The work underneath it, this year, is a repeatable way to finish practical pieces without taking the wheel.',
    ],
  },
])

add('the-business-of-being-independent', [
  {
    id: 'one',
    title: 'One conversation instead of four invoices',
    paragraphs: [
      'A logo, a template site, a photo day, and a posting calendar can all be competent and still describe four different artists. The business of being independent, as Offstage Office sees it, is the coordination tax. Someone has to notice that the biography mentions a single the page does not feature, or that the press kit’s photo is two eras old. That noticing is the service. The entry point on the record is deliberately small: a custom one-page site, built around the person, with music, links, and a way to be contacted. The record states that this entry begins at three hundred dollars. The figure is the development target for that package. It is not a checkout, and it is not a claim that three hundred dollars buys a career.',
      'Higher levels — deeper rollout support, content direction, ongoing organization — are being designed because some artists will need them and some will not. Publishing them as a polished ladder of tiers would pretend the delivery process is already stable. It is in development, alongside intake and revisions. Merchandise thinking, education about the business around music, and the organization of booking inquiries sit further out. They are part of the architecture so the entry offer does not become the whole company by accident. They are not a menu.',
    ],
  },
  {
    id: 'proof',
    title: 'The workflow is the proof',
    paragraphs: [
      'Repeatability is the part agencies skip in the brochure. If every artist site is a rescue mission, the price is a fiction and the artist is a test. The client workflow under development — what is asked, what is delivered, how a revision works, what “done” means — is the actual product. A dashboard of audience numbers would be a costume on top of an unproven delivery. Audience analytics can matter later, when there is an audience relationship to look at and a page that has been live long enough to mean something. Inventing the graph first is how service brands start talking like software brands.',
      'Disconnected vendors will remain available, and for some artists they will remain right. Offstage Office’s value is for the person who wants the handoff handled and the identity kept consistent. That person is the audience. Their number is not a public fact. The business of being independent should feel more professional without feeling captured. The three-hundred-dollar page is a small door into that feeling, and only if the page is actually theirs.',
    ],
  },
])

add('building-a-career-not-just-a-release', [
  {
    id: 'interval',
    title: 'The months between releases are the design brief',
    paragraphs: [
      'Release week is when help is easiest to sell and easiest to limit. Assets are due, the date is real, the panic is shared. A career is the quieter months, when the page goes stale and the folder of stems and photos is understandable only to one person. Offstage Office’s longer argument is that infrastructure should be useful then. Consistency is not a posting quota. It is the decision that the name, the images, and the story still match. Audience relationships, where an artist has them, are maintained by that match. The service can organize the match. It cannot purchase attention, and it should not rent the artist’s identity in exchange for trying.',
      'Ownership is the constraint on any recurring offer. A retainer that saves time is a service. A retainer that makes the work hard to leave with is leverage. The company’s own principle — built with the artist, collaborative, transparent — has to show up in how files are handed over and how the relationship ends. Sustainable, here, means the artist can be more organized next year than this year, including if they stop calling. That is a harder business than lock-in, and it is the one the record describes.',
    ],
  },
  {
    id: 'software',
    title: 'Software waits on the service',
    paragraphs: [
      'An artist dashboard is easy to picture: goals, a release calendar, tasks, contacts, files, merchandise notes, a place where a booking inquiry is a record rather than a promise of a show. It should be pictured as a possibility that follows evidence. If the service never needs those objects, building them first would invent a product from a menu. Offstage Office is a service company on the record, not a consumer app. The software, if it comes, is a back office the service has earned the right to draw. It is not a startup attached to the musicians.',
      'No launch date is part of the information. Brand, offer, site system, and workflow are the work in front of the company. A network of venues, a class of represented artists, or a guarantee of growth would be a different venture. Building a career, not just a release, means staying interested after the posts stop. The office is being built to be that kind of interested. It is not finished, and it is not pretending the first artist has already been carried from a song to a livelihood.',
    ],
  },
])

export function deepen(entries: JournalEntryFull[]): JournalEntryFull[] {
  return entries.map((entry) => {
    const extra = more[entry.slug] ?? depthRest[entry.slug]
    if (!extra) return entry
    return { ...entry, sections: [...entry.sections, ...extra] }
  })
}
