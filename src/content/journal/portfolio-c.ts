import { essay, type Spec } from './portfolio'
import type { JournalEntryFull } from './types'

const a1 = 'introducing-aftermidnightstatic'
const a2 = 'inside-the-development-of-aftermidnightstatic'
const a3 = 'the-future-of-aftermidnightstatic'
const c1 = 'can-we-just-all-love'
const c2 = 'wearing-something-that-means-something'
const c3 = 'a-brand-around-human-connection'
const e1 = 'every-direction-leaves-something-behind'
const e2 = 'turning-reflection-into-design'
const e3 = 'the-consequences-of-becoming'
const l1 = 'the-road-is-better-together-introducing-last-exit'
const l2 = 'technology-for-the-driving-experience'
const l3 = 'beyond-the-destination'
const r1 = 'introducing-ora'
const r2 = 'designing-the-ora-experience'
const r3 = 'the-future-we-are-building-with-ora'

const specs: Spec[] = [
  {
    n: '025', slug: a1, title: 'Introducing Aftermidnightstatic',
    subtitle: 'A mental-health initiative that refused to become a clothing store.',
    summary: 'Aftermidnightstatic is a calm, anonymous creative space in development. The archive records the decision to stop treating the nighttime mood as merchandise. It is not therapy and not a fashion label.',
    category: 'culture', venture: 'aftermidnightstatic', series: 'Aftermidnightstatic — Night Notes', nav: 'NIGHT NOTES', part: '001', label: 'Room',
    tags: ['Aftermidnightstatic', 'mental health', 'anonymity', 'community'],
    siblings: [a2, a3],
    pull: 'The visual world was easy to sell. That was the reason not to sell it.',
    sections: [
      { id: 'turn', title: 'What the project stopped being', paragraphs: [
        'Aftermidnightstatic had a name and a night-time atmosphere that could have been printed on garments and sold inside Wilson Collective Group’s fashion work. The archive is explicit that this direction was rejected. The subject underneath the mood — isolation, late thoughts, the things people struggle to say directly — was judged too serious to use as an aesthetic for a store. The project turned toward a mental-health experience and a digital night museum: a place to leave an anonymous message, read an honest one, and sit in a room that does not push the feeling darker.',
        'That history matters because the name still sounds like a brand. The current identity is a creative initiative inside WCG, evolving since 2023, centered on expression and connection. Public experiences are still being designed. There is no submission box to use, and there is no shop hiding behind the essay.',
      ]},
      { id: 'use', title: 'Useful, without becoming clinical', paragraphs: [
        'People already lack a careful place for private thoughts. Social platforms either scroll past them or reward the performance of sadness. Aftermidnightstatic is an attempt at a third room: warm, quiet, anonymous, and unwilling to romanticize depression. It is not a clinic. It does not give medical advice. It is not a replacement for care. Those limits are the product, as much as any visual tone.',
        'The darker language of the early idea did not vanish. The archive says its purpose changed. Night is the entrance. Hopelessness is not the destination. Hope, reflection, and connection are the words the current record is willing to use, and they have to be built into the experience rather than captioned onto it.',
      ]},
      { id: 'company', title: 'Why WCG keeps it', paragraphs: [
        'A venture studio that only ships products will eventually treat every feeling as inventory. Keeping Aftermidnightstatic is a decision to let one project be justified by usefulness instead of by a margin. The company develops the creative direction, the digital concept, and the safety frame. It does not claim a clinical partnership or a user base.',
        'The introduction is the turn away from the store. The next note is the design problem that turn created: how to open a room without harming the person who walks in.',
      ]},
    ],
  },
  {
    n: '026', slug: a2, title: 'Inside the Development of Aftermidnightstatic',
    subtitle: 'Safety, moderation, and a room that is still a design.',
    summary: 'Anonymous expression, curated writing, and a calm interface are the forms under study. Public submissions wait on moderation, reporting, privacy, and crisis resources.',
    category: 'culture', venture: 'aftermidnightstatic', series: 'Aftermidnightstatic — Night Notes', nav: 'NIGHT NOTES', part: '002', label: 'Design',
    tags: ['Aftermidnightstatic', 'safety', 'moderation', 'design'],
    siblings: [a1, a3],
    pull: 'An anonymous box is easy to open and hard to be responsible for.',
    sections: [
      { id: 'forms', title: 'What is being designed', paragraphs: [
        'The possible forms on the record are specific and unshipped: anonymous submissions, curated writing, visual essays, community notes, audio, prompts, and a calming digital space. Limited physical objects are mentioned only if they serve the room. None of these is a feature list for a live site. Experience design and a safety framework are the current phase.',
        'A night museum is a useful metaphor because a museum is curated. An open feed of unmoderated pain is a different product, and it is the one this project is trying not to build. Curation first — writing and image the studio can stand behind — is the honest sequence. Participation comes after the room has rules.',
      ]},
      { id: 'safety', title: 'The rules that precede the text box', paragraphs: [
        'The venture’s safety notes are binding. No unqualified medical advice. No gamification of crisis content. No self-harm imagery in the identity. Public submissions, when they exist, require moderation, reporting, privacy controls, and community guidelines. Crisis-resource handling has to be designed before launch, not pasted into a footer after a bad week.',
        'Anonymity is both the point and the risk. It lets a person speak without performing a profile. It also lets harm travel without a name. The design has to hold both facts. A beautiful dark interface that ignores them would be the clothing idea returning in another costume.',
      ]},
      { id: 'status', title: 'Evolving means unfinished', paragraphs: [
        'Status is evolving: concept refinement, not a beta with users. Direction shifted toward a warmer hopefulness in the recorded milestones. That shift should be visible in the room’s tone — quiet, human, not a horror poster — without becoming generic wellness decoration.',
        'Development, described honestly, is a set of policies and a first curated room that does not exist yet. Inventing a download or a community count would undo the reason the store was refused.',
      ]},
    ],
  },
  {
    n: '027', slug: a3, title: 'The Future of Aftermidnightstatic',
    subtitle: 'A small, careful room, or nothing. Scale is not the goal.',
    summary: 'The long-term picture is a digital night museum people can trust. Growth targets that would compromise moderation are out of scope. No business model is settled.',
    category: 'culture', venture: 'aftermidnightstatic', series: 'Aftermidnightstatic — Night Notes', nav: 'NIGHT NOTES', part: '003', label: 'Future',
    tags: ['Aftermidnightstatic', 'future', 'care', 'community'],
    siblings: [a1, a2],
    pull: 'If the room only works while almost nobody is in it, the design is not finished. If it only works by ignoring what people write, it should not open.',
    sections: [
      { id: 'scale', title: 'The wrong success metric', paragraphs: [
        'A creative initiative about difficult feeling will be tempted by audience size. Size without moderation is how this kind of project hurts people. The future worth describing is narrower: a room that can take a true sentence, show others that they are not uniquely strange, and point toward real help when the sentence is an emergency. Audio, prompts, and the occasional physical object are allowed later if they serve that room. They are not a content strategy.',
        'No subscription, donation drive, or clinical partnership is part of the record. A business model might someday support the work. It is not allowed to define the work in advance, and it is not allowed to turn anonymity into a data product. Those are open constraints, not hidden plans.',
      ]},
      { id: 'challenge', title: 'What will stay hard', paragraphs: [
        'Tone is a permanent problem. Too cold and the room confirms the isolation it wanted to ease. Too sweet and it lies about the night. The archive’s remaining belief — difficult feelings can be presented without making the experience hopeless — is the brief that has to be redesigned every time a new feature is proposed.',
        'Trust is the other problem. People will test whether a message stays anonymous, whether a report does anything, and whether the studio is mining the writing. The future product is mostly the answer to those tests. Visual atmosphere is the entrance, not the proof.',
      ]},
      { id: 'keep', title: 'What should not return', paragraphs: [
        'The clothing direction stays in the archive as a previous path. Bringing it back as a capsule would mean the refusal was temporary branding. The nighttime identity can remain. Its job is to welcome, not to merchandise.',
        'Aftermidnightstatic should open late and small, or not at all. That is a satisfactory future for a venture whose reason is care rather than distribution.',
      ]},
    ],
  },
  {
    n: '028', slug: c1, title: 'Can We Just All Love?',
    subtitle: 'A question about how people treat each other, not a caption for a heart.',
    summary: 'CanWeJustAllLove is a creative investigation of empathy, conflict, and connection. The name stays a question. Love is not presented as a cure for every problem.',
    category: 'culture', venture: 'canwejustalllove', series: 'CanWeJustAllLove — Question Notes', nav: 'QUESTION', part: '001', label: 'Question',
    tags: ['CanWeJustAllLove', 'empathy', 'connection', 'culture'],
    siblings: [c2, c3],
    pull: 'The sentence is easy to print. It is not easy to mean.',
    sections: [
      { id: 'ask', title: 'The name is doing the right kind of work', paragraphs: [
        'CanWeJustAllLove sounds like a plea and a challenge at once. Wilson Collective Group is keeping it as a question. What would actually change if people approached one another with more patience and consideration? The venture exists to stay with that question across writing, image, and maybe objects. It does not exist to resolve it in a slogan.',
        'Love, in this project, is not only romantic. Friendship, family, respect, kindness, forgiveness, and the decision to understand someone you do not agree with are all inside the word. So are anger, fear, division, and contradiction. The current record insisted on those darker nouns so the project would not collapse into generic positivity. This essay keeps them. A brand about love that cannot mention conflict is advertising a mood.',
      ]},
      { id: 'not-fix', title: 'Encouragement without a false promise', paragraphs: [
        'It is possible to take the question seriously and still refuse the claim that love fixes institutions, illness, or harm. The work should encourage consideration. It should not offer a simple answer to a person in a complicated situation, and it should not harvest that situation as content. No nonprofit status, donation program, or formal partnership is on the record. None is added here.',
        'The creative opportunity is the gap between how often the culture says “be kind” and how little of that speech survives contact with a real disagreement. A project that can show tenderness and discomfort in the same body of work has a reason to exist beside WCG’s product companies. A project that only repeats the name does not.',
      ]},
      { id: 'status', title: 'Concept, still', paragraphs: [
        'The venture has been in development as a creative initiative since 2023. There is no public platform and no fixed business model. Formats under consideration include stories, interviews, photography, film, installations, publications, and apparel. Apparel is a maybe. It is not the definition.',
        'Can we just all love? The question is simple. Living it is the work. The sentence can close a page. It cannot close the project.',
      ]},
    ],
  },
  {
    n: '029', slug: c2, title: 'Wearing Something That Means Something',
    subtitle: 'A garment can carry an idea only if the idea survives being worn.',
    summary: 'Message-led clothing is one possible form for CanWeJustAllLove. A slogan on cotton is not automatically meaning. No graphic is approved and none is for sale.',
    category: 'culture', venture: 'canwejustalllove', series: 'CanWeJustAllLove — Question Notes', nav: 'QUESTION', part: '002', label: 'Object',
    tags: ['CanWeJustAllLove', 'apparel', 'meaning', 'design'],
    siblings: [c1, c3],
    pull: 'If the shirt only works in the product photo, it does not mean anything yet.',
    sections: [
      { id: 'object', title: 'Meaning has to become physical without becoming cute', paragraphs: [
        'Clothing is a blunt medium for a question this large. A line of type on a tee can start a conversation or it can become the kind of motivational object people wear once and regret. The design problem is to let a garment hold a fragment of the question — empathy, a specific sentence, a refusal of cruelty — without a heart icon doing the thinking. Generic symbols are declined because they are how this subject usually gets cheap.',
        'No approved graphic is in the public record. This note does not invent one, and it does not show a mockup as a product. Hoodies, tees, and accessories are possible later, beside writing and photography. The writing may be the better first object. A paragraph can hold contradiction. A chest print often cannot.',
      ]},
      { id: 'wear', title: 'The wearer finishes the message', paragraphs: [
        'A message-led piece is a collaboration with a stranger. The studio proposes a sentence. The person wearing it chooses the rooms it enters. That is why the sentence cannot be smug, and why it cannot pretend the wearer has solved the problem by purchasing cotton. The best version makes someone recognizable as interested in the question. It does not make them a billboard for the brand’s virtue.',
        'Photography, if it comes, should be specific and human rather than a stock embrace. Candid only counts when it is real. Until WCG has images from the project, type is the honest cover.',
      ]},
      { id: 'money', title: 'Selling is not the same as caring', paragraphs: [
        'If a garment is ever sold, it is creative work with a price. It is not a donation unless a real structure says so. Implied charity is a particularly sour version of this brand, because it spends the audience’s goodwill twice. The record has no such structure.',
        'Wearing something that means something is a high bar. Most message clothing fails it. CanWeJustAllLove should be willing to make fewer objects, or none, rather than fail it in bulk.',
      ]},
    ],
  },
  {
    n: '030', slug: c3, title: 'Building a Brand Around Human Connection',
    subtitle: 'Stories and collaborations have to be consented, specific, and free of borrowed pain.',
    summary: 'CanWeJustAllLove may grow through writing, image, and community stories. Positivity is welcome. Using other people’s emotions as marketing is not. No partners are claimed.',
    category: 'culture', venture: 'canwejustalllove', series: 'CanWeJustAllLove — Question Notes', nav: 'QUESTION', part: '003', label: 'Connection',
    tags: ['CanWeJustAllLove', 'community', 'stories', 'brand'],
    siblings: [c1, c2],
    pull: 'Other people’s tenderness is not a raw material.',
    sections: [
      { id: 'stories', title: 'A community story is a responsibility', paragraphs: [
        'The long view includes interviews, publications, campaigns, and stories from people willing to talk about how they actually treat one another. That work is only legitimate with consent, context, and the right to be complicated. A brand that collects pain or reconciliation and edits it into a warmer ending has used the subject it claimed to respect. CanWeJustAllLove’s standard should be closer to a careful publication than to a campaign montage.',
        'Collaborations with other WCG ventures — a photographer, an artist supported elsewhere in the company, a fashion label — are structurally possible and currently imaginary. They should be named when there is a piece of work, not as a map of synergy. Aftermidnightstatic is a neighbor in subject, not a funnel. One project is a question about how people live together. The other is a room for a private night. They should not be merged to look like a wellness division.',
      ]},
      { id: 'positive', title: 'Positivity with a spine', paragraphs: [
        'The project can be warm. Warmth is not the enemy. The enemy is the smoothing of conflict until the question no longer bites. A publication or a film from this venture should be able to include an unresolved disagreement. Otherwise the brand will only be able to speak on good days, which is when encouragement is least interesting.',
        'There is still no business model. Objects and publications might support the work later. A platform might. None of those is a reason to hurry a public launch of a question that has not yet produced a body of work. The body of work is the brand. The name is the invitation.',
      ]},
      { id: 'keep', title: 'What the next years are for', paragraphs: [
        'Develop a recognizable voice that can live in more than one medium. Let the question evolve past any single graphic. Stay inside WCG as a creative initiative, owned by the company, without pretending it is a charity or a movement with members.',
        'Connection is the subject. It is also the risk. The venture is in development precisely so that risk can be handled in the work before it is handled in a store.',
      ]},
    ],
  },
  {
    n: '031', slug: e1, title: 'Every Direction Leaves Something Behind',
    subtitle: 'A working philosophy for a label that previously had a name and an open file.',
    summary: 'Eternal Consequences is an early WCG fashion venture. Its working subject is choice and what a decision leaves behind. The prior record had not locked this philosophy. It is not a religion.',
    category: 'venture-introduction', venture: 'eternal-consequences', series: 'Eternal Consequences — Direction Notes', nav: 'DIRECTION', part: '001', label: 'Path',
    tags: ['Eternal Consequences', 'choice', 'fashion', 'philosophy'],
    siblings: [e2, e3],
    pull: 'A severe name is not a point of view. The point of view has to be chosen, which is itself the subject.',
    sections: [
      { id: 'file', title: 'The label arrived unfinished', paragraphs: [
        'Eternal Consequences has been in the Wilson Collective Group fashion ecosystem as a developing file: related to the other labels, less defined than Kaivin or Velvair, with open questions where a philosophy should be. A name that evokes judgment can counterfeit depth. This series records the working direction now being used: the path a person chooses, and the fact that the path continues after the moment of choosing. Accountability, reflection, discipline, change. Not a threat.',
        'The prior public record said the core idea was still being defined. That sentence remains historically true. What changes on December 17, 2026 is that the company is writing down a direction instead of leaving the file blank. The direction is not a finished collection and not a doctrine. It is a brief the garments will have to survive.',
      ]},
      { id: 'not-church', title: 'Right path, without a pulpit', paragraphs: [
        '“The right path” is ordinary moral language. It becomes religious branding the moment a studio adds a scripture, a symbol, or a claim to speak for a faith. None of that is in the established record, and this development does not add it. People can bring their own beliefs to the idea of consequence. The label does not supply one.',
        'Fear-based marketing is declined for the same reason. Consequence can be described as the shape a life takes. It should not be described as a punishment designed to move product. Reflection is the tone. Judgment, if it appears, should be the wearer’s, aimed at their own decisions, not the brand’s aimed at a stranger.',
      ]},
      { id: 'clothes', title: 'Why clothing at all', paragraphs: [
        'An idea this abstract can live in an essay and stop. Putting it in a fashion venture means believing a garment, a line of type, or a photograph can hold a decision without explaining it to death. That belief is untested. No design is approved. The label may end up more graphic than Kaivin. It may not. The comparison is a hypothesis from the older record, kept as a hypothesis.',
        'Every direction leaves something behind. The sentence is the brief. The path is chosen in the present. The rest of the series is about how that sentence becomes design, and how it stays unfinished on purpose.',
      ]},
    ],
  },
  {
    n: '032', slug: e2, title: 'Turning Reflection Into Design',
    subtitle: 'Type, symbol, and cloth have to carry an idea without borrowing a church.',
    summary: 'Eternal Consequences will be designed through typography, restrained image, and eventual garments. No religious iconography is introduced. No spec is invented.',
    category: 'design-development', venture: 'eternal-consequences', series: 'Eternal Consequences — Direction Notes', nav: 'DIRECTION', part: '002', label: 'Design',
    tags: ['Eternal Consequences', 'typography', 'symbol', 'apparel'],
    siblings: [e1, e3],
    pull: 'A symbol that only works if you already agree with it is a badge, not a design.',
    sections: [
      { id: 'translate', title: 'Abstract ideas die in the first graphic', paragraphs: [
        'Choice and consequence are easy to illustrate badly: a fork in a road, a scale, a dark cloud. Those images are already someone else’s poster. The design task is to find a visual language that feels deliberate and reflective — strong type, restrained color, photography that understands stillness — without stock gravity. Dramatic does not have to mean loud. The palette can stay near black and a limited set of tones so the words, when they appear, have somewhere to stand.',
        'Intention is the difference between a concept tee and a lecture. A fragment of language can be enough if the fragment is precise. A paragraph on a back print is usually a failure of editing. Eternal Consequences should edit harder than the subject’s seriousness tempts it to. Seriousness is not a license to explain.',
      ]},
      { id: 'forbid', title: 'What the identity will not import', paragraphs: [
        'Religious imagery is not established for this label, so it is not available as a shortcut to depth. Crosses, halos, and scriptural quotation would decide a theology the company has not decided. They would also narrow the audience to a congregation the venture does not have. Symbolic work has to be invented from the idea of direction and remainder, or it should not be used.',
        'Garments, when studies begin, are likely to be the ordinary carriers: tee, hoodie, perhaps an outer layer. Ordinary is useful. A concept that only works on a costume is not wearable philosophy. It is theater. No manufacturing milestone is attached to these categories. They are mediums under consideration.',
      ]},
      { id: 'sequence', title: 'Image before product', paragraphs: [
        'The roadmap puts visual studies ahead of a sample. That order protects the company from printing a philosophy it has not yet been able to look at. Type specimens and photographic tests can be wrong in private. A production run cannot.',
        'Turning reflection into design is a craft problem. The craft has not started in public. This note is the constraint list the craft will be judged against.',
      ]},
    ],
  },
  {
    n: '033', slug: e3, title: 'The Consequences of Becoming',
    subtitle: 'Identity changes through decisions. A label can study that more than once.',
    summary: 'Eternal Consequences can support later collections with different readings of choice, repair, and change. The first reading is not a constitution. The venture is still early.',
    category: 'strategy-vision', venture: 'eternal-consequences', series: 'Eternal Consequences — Direction Notes', nav: 'DIRECTION', part: '003', label: 'Becoming',
    tags: ['Eternal Consequences', 'identity', 'collections', 'philosophy'],
    siblings: [e1, e2],
    pull: 'Becoming is a series of decisions that do not announce themselves as decisions.',
    sections: [
      { id: 'become', title: 'The subject is change, which means the brand can change', paragraphs: [
        'A person is not identical to their last serious choice, and they are not free of it either. That double fact is the interesting part of consequence. It leaves room for repair, for a repeated mistake, for a direction that looked right and was only familiar. Eternal Consequences can return to the idea in later collections with different emphases — discipline in one chapter, repair in another — without betraying a manifesto it has not published.',
        'The risk is freezing the first tone. If the label becomes permanently severe, it will only be able to speak to people at their most punitive. Becoming includes lightness that has been earned. A future chapter should be allowed to admit that. The working philosophy is a corridor, not a cell.',
      ]},
      { id: 'commercial', title: 'A label still has to become a label', paragraphs: [
        'Philosophy does not cut cloth. The commercial future, if it arrives, is an independent creative identity sold as clothing and related objects, direct to the people who want them. No price, no drop, and no moral authority come with that sentence. WCG’s role is brand and product development, the same honest role it holds for the more defined fashion ventures. Shared manufacturing knowledge is potential infrastructure, not a factory claim.',
        'Status remains in development, early, compact in the directory because the file is early. Compact is not an apology. It is a sizing of the claim.',
      ]},
      { id: 'present', title: 'The present tense is the only one the wearer has', paragraphs: [
        'The path is chosen in the present. Its consequences continue beyond it. A label built on that line should be suspicious of nostalgia and of prophecy. It can look backward at a decision. It should not pretend to know the wearer’s ending.',
        'The consequences of becoming, for the company, are simpler. Write the direction down. Design against it. Do not preach. Do not ship a substitute for the thinking. The venture is at the first of those steps.',
      ]},
    ],
  },
  {
    n: '034', slug: l1, title: 'The Road Is Better Together: Introducing Last Exit',
    subtitle: 'A crew platform for legal driving, begun as a map and widened by the ways groups actually fall apart.',
    summary: 'Last Exit is a connected driving product in prototype. It is for crews, routes, and shared journeys. It is not a racing app and not a public network.',
    category: 'technology', venture: 'last-exit', series: 'Last Exit — Road Notes', nav: 'ROAD NOTES', part: '001', label: 'Together',
    tags: ['Last Exit', 'automotive', 'crews', 'safety'],
    siblings: [l2, l3],
    pull: 'A convoy is a social arrangement that happens to move at road speed.',
    sections: [
      { id: 'start', title: 'The map was the picture, not the problem', paragraphs: [
        'Last Exit began as a strong image: cars in a group, visible to each other on one route. The archive records what research did to that image. Location updates fail, exits get missed, formation breaks, and the conversation jumps to a second app that the driver should not be reading. A moving map that only shows the problem is a poster. The concept widened into crews, communication, vehicle identity, and routes, with a harder requirement attached: the information has to be dependable without inviting unsafe attention.',
        'Wilson Collective Group is developing this as an automotive social platform whose unit is the group. Individual car posts already have homes. The missing tool is the one that helps friends and clubs stay together on an ordinary, legal drive. Status is prototype in the sense of architecture and safety frame. It is not a downloadable network.',
      ]},
      { id: 'legal', title: 'Responsible is a product constraint', paragraphs: [
        'Car culture includes behavior this product will not serve. Public-road speed competitions, evasion, and leaderboards that reward risk are out. They are not edgy features waiting for a policy page. They contradict the reason to build the tool. Speed, if it is ever displayed, has to serve navigation or safety. The existing safety notes — opt-in location, no default public tracking, voice that reduces distraction rather than feeding it — are the constitution.',
        'Events, meets, and cruises fit. They are planned gatherings, not a chase. The platform can help people find them. It should not help them turn a highway into a stage.',
      ]},
      { id: 'company', title: 'A technology venture with a cultural subject', paragraphs: [
        'Last Exit sits with WCG’s software work and with its interest in communities that already exist offline. The cultural part is crews and vehicle identity. The technical part is presence, routes, and permission. Neither is an excuse to ship the other half unfinished.',
        'The road is better together only when together does not mean distracted or endangered. The introduction stops at that condition. The next note is the interaction design that condition requires.',
      ]},
    ],
  },
  {
    n: '035', slug: l2, title: 'Designing Technology for the Driving Experience',
    subtitle: 'Phones, maps, and vehicle screens are different rooms. A feature does not get to travel for free.',
    summary: 'Last Exit’s live location, crews, and communication are designed around consent and distraction. CarPlay and Android Auto are intentions that must pass platform rules. They are not current features.',
    category: 'technology', venture: 'last-exit', series: 'Last Exit — Road Notes', nav: 'ROAD NOTES', part: '002', label: 'Interface',
    tags: ['Last Exit', 'navigation', 'privacy', 'CarPlay'],
    siblings: [l1, l3],
    pull: 'The interface that is charming in a parking lot can be negligent at speed.',
    sections: [
      { id: 'session', title: 'Location is a session, not a profile', paragraphs: [
        'The live map only makes sense during a drive the group has agreed to share. A person should be able to start that sharing, limit who sees it, and end it when the drive ends. Permanent public history of where a car has been is a surveillance product, and Last Exit is not building one. The record already says live location is opt-in and must not remain public by default. Session scope is how that sentence becomes a design.',
        'Drive, in the product language, is the active experience: route, group position, arrival estimates, planned stops, progress. Crews hold membership, roles, and the ongoing life of the group. Routes are objects people can save — scenic, weekend, coastal, city — without those categories becoming a catalog of stunts. Communication, voice or text, has to be designed for a passenger or for a moment when the car is still. A chatty interface aimed at the driver is a defect.',
      ]},
      { id: 'screens', title: 'The dashboard is a regulated surface', paragraphs: [
        'iOS and Android are the intended phone homes. Apple CarPlay and Android Auto are the intended question after that, not a promise that every phone feature will appear on a vehicle display. Those platforms have categories, eligibility, and distraction rules. A social feed that happens to be about cars does not qualify itself. Navigation and limited, glanceable session information might. The difference has to be designed, then submitted, then possibly rejected. The venture page will not pretend the approval already happened.',
        'Music is similar. A shared playlist through an approved service is a pleasant crew feature. Reproducing a catalog or bypassing a provider is not a feature. It is a different kind of problem, and it is declined.',
      ]},
      { id: 'garage', title: 'Identity that is not a tracker', paragraphs: [
        'Garage — vehicle, modifications, photos, maintenance notes, ownership stories — is how the product remembers cars without remembering movements. It can be rich and still be private. Media from a drive belongs to the people who were there. Discovery of clubs and routes can be public. Discovery of a person’s live coordinates cannot.',
        'Designing for driving means assuming the user is busy, the network is imperfect, and the cost of a wrong emphasis is physical. That is a higher bar than a typical social feature, which is why the prototype phase is still architecture.',
      ]},
    ],
  },
  {
    n: '036', slug: l3, title: 'Beyond the Destination',
    subtitle: 'Routes, meets, and vehicle culture, after the drive itself is responsible.',
    summary: 'Last Exit’s longer vision is a home for automotive communities and shared journeys. Memberships and partnerships are possible later. Unsafe driving and location data are not products.',
    category: 'technology', venture: 'last-exit', series: 'Last Exit — Road Notes', nav: 'ROAD NOTES', part: '003', label: 'Culture',
    tags: ['Last Exit', 'events', 'community', 'automotive'],
    siblings: [l1, l2],
    pull: 'The destination is the excuse. The company people keep on the way is the product.',
    sections: [
      { id: 'after', title: 'What the platform can hold once the session is trustworthy', paragraphs: [
        'A drive ends and leaves residue: photos, a route worth repeating, a crew that wants to meet again, a car that has a story. Last Exit’s later rooms — events, media, garage, discovery — are for that residue. They are how the product becomes a community rather than a tracker with a nicer map. They are sequenced after the safety frame because a community organized around a reckless tool will inherit the tool’s values.',
        'Scenic routes and weekend trips are the tone. Mountain roads and city loops can be shared as journeys, with the ordinary duties of a navigator, not as a score. Meets and cruises are social plans. The product can help with attendance and a place to regroup. It should not help with a rolling display of who is fastest.',
      ]},
      { id: 'money', title: 'How this could support itself without selling the wrong thing', paragraphs: [
        'Optional membership, tools for people who run clubs, event support, and approved partnerships with automotive businesses are the revenue ideas that do not require misbehavior. Selling sensitive location, or taking a fee that rewards dangerous driving, is excluded even if it would be easier to monetize. Nothing in this list is priced or offered. The prototype does not have customers to charge.',
        'Partnerships are a future tense. A brand collaboration, a meet sponsored by someone real, a creative project with another WCG venture — all possible, all unannounced. Potential is the accurate word, and it should stay visible so a reader does not think the cars on the page are a campaign.',
      ]},
      { id: 'shared', title: 'One journey, different reasons for being on it', paragraphs: [
        'Crews are not uniform. Some people are there for the car, some for the company, some for the road itself. A good product lets those motives share a route without forcing a single personality. Different destinations. One shared journey. The line only works if the journey is one a person can finish safely and then choose again.',
        'Last Exit is in concept and product development. The culture it wants to support already exists in parking lots and group chats. The software does not, yet. Building the culture’s worst habits into the software would be a betrayal of the people who already drive together carefully.',
      ]},
    ],
  },
  {
    n: '037', slug: r1, title: 'Introducing Ora',
    subtitle: 'A collectible character that began as a category and became a person with headphones.',
    summary: 'Ora is an experimental character and designer-figure concept inside Wilson Collective Group. It is not an app, not a finance tool, and not a manufactured toy.',
    category: 'consumer', venture: 'ora', series: 'Ora — Character Notes', nav: 'CHARACTER', part: '001', label: 'Character',
    tags: ['Ora', 'collectible', 'character', 'design'],
    siblings: [r2, r3],
    pull: 'The headphones were a small decision. They suggested a private life.',
    sections: [
      { id: 'before', title: 'Before the name, there was only a product category', paragraphs: [
        'The archive essay “Before Ora Had a Name” is the origin that counts. Wilson Collective Group wanted to explore collectible figures. A collectible brand, at that point, was a shelf, not a point of view. The early questions were practical and visual. Can the silhouette be recognized at a distance? Do the accessories feel born with the body, or clipped on after? Can the figure survive a second colorway without becoming a blank that was painted?',
        'Ora is the character that answered those questions well enough to continue. The headphones are the detail the archive isolates. They turned a form into someone who appeared to be listening, which suggested music, privacy, curiosity, and the feeling of moving through a day inside a personal atmosphere. That is a character note, not a backstory novel. The story, the proportions, and the material are still open on the record.',
      ]},
      { id: 'not-software', title: 'What Ora is not', paragraphs: [
        'The name is short enough to be mistaken for a software product. It is not one. Ora is not an assistant, not a wallet, not a wellness app, and not a module of HQ OS or Willa. Those platforms have their own pages. Ora’s medium is physical and pictorial: a figure, color studies, packaging experiments, and the possibility of later objects that belong to the same person. Digital images may support the character. They do not replace the figure, and they are not a separate startup.',
        'Nothing has been manufactured for sale. There is no edition size, no sold-out story, and no price. The status is prototype: character design and product concept. Experimental is the relationship to WCG, which is the right degree of commitment for a character that is still being drawn.',
      ]},
      { id: 'why', title: 'Why a studio bothers with an object', paragraphs: [
        'Fashion and software are the louder parts of the company. A figure asks for a different craft: silhouette, small-scale personality, the patience of a physical run that does not exist yet. Keeping Ora is how WCG learns whether it has anything to say in that craft. Killing the category back into “we might do toys” would waste the only specific answer the research produced.',
        'A character has to be recognizable before the world around it is finished. Ora is at that earlier threshold. The world can wait.',
      ]},
    ],
  },
  {
    n: '038', slug: r2, title: 'Designing the Ora Experience',
    subtitle: 'Silhouette, color, and packaging, with the factory still outside the building.',
    summary: 'Ora’s design work is character, colorway studies, and packaging experiments. Materials, size, and a release model are undecided. Studies are not products.',
    category: 'consumer', venture: 'ora', series: 'Ora — Character Notes', nav: 'CHARACTER', part: '002', label: 'Studies',
    tags: ['Ora', 'figure', 'colorway', 'packaging'],
    siblings: [r1, r3],
    pull: 'A colorway is a personality test. It is not a drop.',
    sections: [
      { id: 'silhouette', title: 'Readable before it is explained', paragraphs: [
        'Designer figures live or die at a glance. If the shape only makes sense after a paragraph, it is a mascot with homework. Ora’s development standard, taken from the early research, is that the silhouette and the headphones should do the introduction. Expression, stance, and the way accessories attach are the design surface. A logo on the foot is not a substitute.',
        'Color studies exist so the character can be tested outside a single paint job. A figure that only works in one fashionable color is a product photo. A figure that still feels like itself in another color has a chance at a system. Those studies are experiments. They are not a lineup, a season, or a limited edition with a number.',
      ]},
      { id: 'package', title: 'The box is part of the character’s room', paragraphs: [
        'Packaging for a collectible is not shipping protection alone. It is the first room the character occupies. The record includes packaging experiments and the possibility of display, art, and small accessories. A good package would feel like it belongs to someone who wears headphones and keeps a private soundtrack, without turning that idea into a pun. A bad package would shout “collectible” and hope the format does the work.',
        'None of this has been produced. Materials and figure size are open questions because they determine cost, fragility, and whether the object is a desk companion or a shelf sculpture. Choosing them is a design decision and a manufacturing decision at once. Skipping to a render and calling it the product would repeat a mistake the rest of this portfolio is trying not to make.',
      ]},
      { id: 'name', title: 'The name is in use, and still a question', paragraphs: [
        'Ora is the character name the company is using. The record still lists a final brand name among the open questions, which means the word might remain the brand or might sit inside a larger name. This page does not resolve that. It also does not invent a logo to force a resolution. The approved public identity is the written one: a character in development, headphones, inner weather, no factory.',
        'Designing the experience, at this stage, is designing the tests. Silhouette, color, package, and the discipline to label every image as a study. The experience a collector would have — unboxing, display, a second figure — is a later design, and it depends on a first figure that can be made.',
      ]},
    ],
  },
  {
    n: '039', slug: r3, title: 'The Future We Are Building With Ora',
    subtitle: 'One coherent character, then a world only if the character holds.',
    summary: 'Ora may become a small collectible brand or remain a study. Additional characters, apparel, and collaborations are open questions. Price waits on a real cost.',
    category: 'consumer', venture: 'ora', series: 'Ora — Character Notes', nav: 'CHARACTER', part: '003', label: 'Future',
    tags: ['Ora', 'collectibles', 'future', 'WCG'],
    siblings: [r1, r2],
    pull: 'A world with nothing at the center is a style guide.',
    sections: [
      { id: 'one', title: 'Do not staff a universe before the person exists', paragraphs: [
        'Collectible projects fail in a predictable way. They announce a world, a faction, and a drop calendar, and the figure at the center could be swapped without anyone noticing. Ora’s future should be gated on the opposite order. Finish a character who is recognizable. Learn whether a physical version can be made at a size and material that feel like that character. Only then consider colorways as a real system, accessories that belong to the body, or a second character.',
        'Apparel and art are on the long list because a strong character leaks into other objects. They are leaks, not a launch plan. A shirt with a headphone graphic would be the clothing path the company has already learned to distrust unless the character is strong enough to survive it. Collaborations with artists are the same: interesting after there is a figure worth collaborating on, imaginary before that.',
      ]},
      { id: 'model', title: 'The business model is a cost problem wearing a story', paragraphs: [
        'If Ora becomes a brand, the ordinary collectible paths apply. A core figure. Limited colors when limitation is real. A price that reflects the make. A release model that does not require a fake sell-out. Digital content can keep the character company between objects. It cannot be the business while the object is missing, or Ora quietly turns into the software product it is not.',
        'Price is unpublished because manufacturing cost is unknown. Audience is a hypothesis: people who collect character-led objects and care about a point of view at small scale. WCG’s role stays experimental development. The company is not a toy manufacturer with a back catalog, and the page should not sound like one.',
      ]},
      { id: 'hold', title: 'What “holds” means', paragraphs: [
        'The character holds if a person can recognize Ora without the headphones being explained, and if a second color still feels like the same person. The company holds the project if it can say, in a year, either that a figure is being made or that the study ended. Both are respectable. A permanent teaser is not.',
        'The future being built with Ora is deliberately small. One inner world, suggested by a pair of headphones, and the patience to find out whether it wants to be an object. Everything else is optional, and optional is the most honest word in the file.',
      ]},
    ],
  },
]

export const portfolioJournalEntriesC: JournalEntryFull[] = specs.map(essay)
