/**
 * Typed Portfolio Projects & Interactive Builds Data
 *
 * Adding a new project:
 * Append one object to `projects` with `track: 'partnerships' | 'marketing'`.
 * Keep `src/data/projects.js` in sync for the standalone browser module build.
 */

export type ProjectTrack = 'partnerships' | 'marketing';

export type ProjectSubtrack =
  | 'partnership-case'
  | 'partnership-template'
  | 'marketing-teardown'
  | 'marketing-strategy';

export interface PartnershipEquation {
  companyA: string;
  companyARole: string;
  companyB: string;
  companyBRole: string;
  outcome: string;
}

export interface TeardownDetails {
  audienceAndPositioning: string;
  conceptsUsed: string[];
  channelsAndTactics: string[];
  whatWorks: string;
  whatDoesnt: string;
  whatIdTest: string;
}

export interface SampleEmail {
  id: 'welcome' | 'nurture' | 're-engagement';
  stageLabel: string;
  sendTiming: string;
  fromName: string;
  subjectLine: string;
  previewText: string;
  greeting: string;
  bodyParagraphs: string[];
  ctaLabel: string;
  ctaNote?: string;
}

export interface MarketingStrategyDetails {
  brandSnapshotAndOpportunity: string;
  targetPersonas: string[];
  positioningAndKeyMessages: string[];
  campaignConcept: string;
  channelPlan: string[];
  ninetyDayTimeline: {
    phase: string;
    focus: string;
  }[];
  emailSequence: SampleEmail[];
  kpis: {
    metric: string;
    role: string;
  }[];
  abTestPlan: string[];
  risksAndAssumptions: string[];
}

export interface ModalSection {
  heading: string;
  body?: string;
  bullets?: string[];
}

export interface ProjectModalContent {
  kicker: string;
  title: string;
  overview: string;
  notice?: string;
  sections: ModalSection[];
}

export interface PortfolioProject {
  id: string;
  track: ProjectTrack;
  subtrack: ProjectSubtrack;
  isPlaceholder?: boolean;
  bgClass: 'bg-cream' | 'bg-lavender' | 'bg-sage' | 'bg-blush';
  badgeClass: 'is-cherry' | 'is-mustard' | 'is-sage' | 'is-lavender';
  badge: string;
  titlePrefix: string;
  titleAccent: string;
  context: string;
  highlights: [string, string, string];
  primaryLabel: string | null;
  primaryUrl: string | null;
  secondaryLabel: string;
  mockupType:
    | 'browser'
    | 'dual-phones'
    | 'tablet'
    | 'ecosystem'
    | 'partnership-formula'
    | 'teardown-card'
    | 'sample-email';
  reversed?: boolean;
  partnershipEquation?: PartnershipEquation;
  teardown?: TeardownDetails;
  marketingStrategy?: MarketingStrategyDetails;
  modal: ProjectModalContent;
}

export interface InteractiveBuild {
  id: string;
  title: string;
  description: string;
  techUsed: string[];
  playUrl: string | null;
  playLabel: string;
  isPlaceholder?: boolean;
  statusTag: string;
}

export interface WhereTheyMeetItem {
  num: string;
  title: string;
  description: string;
  exampleTag: string;
}

export const whereTheyMeetItems: WhereTheyMeetItem[] = [
  {
    num: '01',
    title: 'Co-Marketing',
    description:
      'Joint guides, shared email spotlights, and audience swaps that lower acquisition cost by borrowing partner trust instead of bidding harder on paid ads.',
    exampleTag: 'Shared distribution'
  },
  {
    num: '02',
    title: 'Co-Branded Campaigns',
    description:
      'Pairing two complementary brands around a single customer moment—combining distinct brand equity to create relevance neither could claim alone.',
    exampleTag: 'Shared brand equity'
  },
  {
    num: '03',
    title: 'Referral & Affiliate Programmes',
    description:
      'Structured partner incentives and clear attribution loops that turn partner touchpoints into predictable, measurable sign-ups and repeat usage.',
    exampleTag: 'Aligned incentives'
  },
  {
    num: '04',
    title: 'Integration Launches',
    description:
      'Go-to-market sequencing, in-app onboarding prompts, and coordinated CRM emails that turn a technical API link into an experience customers actually adopt.',
    exampleTag: 'Product + GTM'
  }
];

export const projects: PortfolioProject[] = [
  // =========================================================================
  // TRACK A — STRATEGIC PARTNERSHIPS
  // =========================================================================
  {
    id: 'project-partnership-lab',
    track: 'partnerships',
    subtrack: 'partnership-case',
    bgClass: 'bg-cream',
    badgeClass: 'is-cherry',
    badge: 'PARTNERSHIPS · RESEARCH PLATFORM',
    titlePrefix: 'Partnership Lab: Capability Fit & ',
    titleAccent: 'Commercial Pilot Evaluation',
    context:
      'An independent research platform built to replace vague partnership decks with a clear method for evaluating capability fit, build-vs-partner trade-offs, and bounded pilot economics.',
    highlights: [
      '7-step partner assessment methodology covering audience overlap and operational readiness.',
      'Multi-criteria capability scoring matrix comparing build, buy, and partner options.',
      '6-month commercial trial blueprint with onboarding economics and exit gates.'
    ],
    primaryLabel: 'Visit Platform ↗',
    primaryUrl: 'https://partnership-lab.vercel.app/#/',
    secondaryLabel: 'View Methodology',
    mockupType: 'browser',
    partnershipEquation: {
      companyA: 'Incumbent Platform',
      companyARole: 'Customer trust, distribution & core infrastructure',
      companyB: 'Specialist Partner',
      companyBRole: 'Targeted capability, UX speed & niche insight',
      outcome: 'Bounded 6-month pilot with measurable activation and clear governance'
    },
    modal: {
      kicker: 'METHODOLOGY · PARTNERSHIP LAB',
      title: '7-Step Partner Assessment Framework',
      overview:
        'Partnership Lab separates commercial substance from press-release announcements by testing every proposed alliance against repeatable economic, operational, and governance checks.',
      sections: [
        {
          heading: 'Scoring Dimensions',
          bullets: [
            'Audience & Distribution Overlap — verifying where customers naturally encounter the joint offer.',
            'Build-vs-Partner Economics — comparing internal engineering timelines against partner integration costs.',
            'Governance & Operational Readiness — data consent clarity, SLA ownership, and clean exit terms.'
          ]
        },
        {
          heading: '6-Month Commercial Trial Blueprint',
          bullets: [
            'Months 1–2: Bounded scope agreement, consent architecture, and baseline metrics.',
            'Months 3–4: Controlled opt-in cohort rollout with weekly activation and friction reviews.',
            'Months 5–6: Commercial go / no-go decision gate grounded in cohort retention and cost-to-serve.'
          ]
        }
      ]
    }
  },
  {
    id: 'project-ecosystem-integration',
    track: 'partnerships',
    subtrack: 'partnership-case',
    bgClass: 'bg-blush',
    badgeClass: 'is-lavender',
    badge: 'PARTNERSHIPS · COMMERCIAL CASE STUDY',
    titlePrefix: 'Spotify × Uber: Embedded Experience & ',
    titleAccent: 'Cross-Platform Value Mechanics',
    context:
      'A teardown of the Spotify × Uber embedded integration—examining how two consumer platforms combined capabilities to differentiate the ride experience, reinforce subscription retention, and manage API dependencies.',
    highlights: [
      'API entitlement mechanics linking Spotify Premium accounts to in-ride playback.',
      'Onboarding and co-marketing friction analysis from account linking to in-car audio.',
      'Mutual dependency trade-offs, driver hardware constraints, and lifecycle governance.'
    ],
    primaryLabel: null,
    primaryUrl: null,
    secondaryLabel: 'Read Integration Analysis',
    mockupType: 'ecosystem',
    reversed: true,
    partnershipEquation: {
      companyA: 'Spotify',
      companyARole: 'Audio catalogue, personalisation & Premium perk',
      companyB: 'Uber',
      companyBRole: 'High-intent in-ride context & global rider distribution',
      outcome: 'Personalised in-ride soundtrack differentiating Uber rides and reinforcing Spotify Premium value'
    },
    modal: {
      kicker: 'COMMERCIAL ANALYSIS · SPOTIFY × UBER',
      title: 'Embedded API Partnerships & Co-Marketing Trade-Offs',
      overview:
        'An independent analysis examining why embedded cross-platform integrations create strong launch buzz—and which operational and marketing conditions decide whether users keep coming back.',
      sections: [
        {
          heading: 'Company A + Company B → Outcome',
          bullets: [
            'Spotify brought an unmatched music catalogue, personal playlists, and a reason to promote Premium.',
            'Uber brought a captive, high-intent physical moment—waiting for and riding in a car—plus global rider distribution.',
            'Combined outcome: a differentiated in-ride experience launched through co-branded push, email, and social announcements.'
          ]
        },
        {
          heading: 'Friction & Dependency Map',
          bullets: [
            'Multi-step OAuth account linking created drop-off before the rider even entered the car.',
            'Driver hardware and AUX/Bluetooth variability meant the promised experience was inconsistent across rides.',
            'Ongoing maintenance across two independent product roadmaps raised cost once launch PR faded.'
          ]
        },
        {
          heading: 'Takeaways for Partnerships & Marketing',
          bullets: [
            'Never over-promise in launch co-marketing if front-line delivery varies across partner environments.',
            'Pair technical integration launches with simple onboarding prompts and clear sunsetting terms.'
          ]
        }
      ]
    }
  },
  {
    id: 'project-decision-engine',
    track: 'partnerships',
    subtrack: 'partnership-case',
    bgClass: 'bg-lavender',
    badgeClass: 'is-mustard',
    badge: 'PARTNERSHIPS & OPERATIONS · INTERACTIVE APP',
    titlePrefix: 'Front-Line Guidance & ',
    titleAccent: 'Customer Journey Decision Engine',
    context:
      'Built from front-line customer service experience to turn multi-stage workplace pension enquiries into a calm, self-paced preparation flow—helping customers arrive with the right documents and questions.',
    highlights: [
      'Built with React, TypeScript, and Vite with client-side privacy by design.',
      '3-stage guidance flow (Situation → Evaluation → Action Plan) simplifying complex rules.',
      'Print-ready preparation checklist reducing repeat back-and-forth and escalations.'
    ],
    primaryLabel: 'Launch Prototype ↗',
    primaryUrl: '/pension-steps/',
    secondaryLabel: 'Read System Architecture',
    mockupType: 'dual-phones',
    modal: {
      kicker: 'SYSTEM ARCHITECTURE · DECISION ENGINE',
      title: '3-Stage Guided Customer Preparation Flow',
      overview:
        'Designed from real front-line enquiry friction: customers rarely struggle because they are unwilling to prepare—they struggle because static guides bury what matters for their exact situation.',
      sections: [
        {
          heading: 'State & Flow Architecture',
          bullets: [
            'Stage 1 (Situation): Structured intake filtering customer intent without exposing overwhelming forms.',
            'Stage 2 (Evaluation): Rule-driven branching surfacing required documents and common edge cases.',
            'Stage 3 (Action Plan): Dynamic print-ready checklist with dedicated print CSS rules.'
          ]
        },
        {
          heading: 'Customer Communication Value',
          bullets: [
            'Replaces internal jargon with plain-English prompts tested against real customer questions.',
            'Zero backend data collection—runs entirely client-side.'
          ]
        }
      ]
    }
  },
  {
    id: 'project-learning-storybook',
    track: 'partnerships',
    subtrack: 'partnership-case',
    bgClass: 'bg-sage',
    badgeClass: 'is-cherry',
    badge: 'PARTNERSHIPS & UX · INTERACTIVE STORYBOOK',
    titlePrefix: 'Pension Quest: ',
    titleAccent: 'Branching Scenario Learning Prototype',
    context:
      'An accessible, story-based web prototype replacing dense workplace pension booklets with low-anxiety branching decisions, zero countdown timers, unpunished retries, and an interactive document inspector.',
    highlights: [
      'WCAG 2.2 accessible front-end with keyboard navigation and clear contrast.',
      'Interactive document inspector highlighting key terms in plain English.',
      'Branching scenarios with constructive feedback loops and zero penalty retries.'
    ],
    primaryLabel: 'Play Pension Quest ↗',
    primaryUrl: '/pension-quest/',
    secondaryLabel: 'View Design Rationale',
    mockupType: 'tablet',
    reversed: true,
    modal: {
      kicker: 'DESIGN RATIONALE · PENSION QUEST',
      title: 'Low-Anxiety Scenario Education & WCAG 2.2 Design',
      overview:
        'Dense administrative booklets fail because readers skim walls of text and still feel unsure. Pension Quest turns everyday decisions into short, playable scenarios.',
      sections: [
        {
          heading: 'Core UX Principles',
          bullets: [
            'Zero countdown timers and free retries remove anxiety so learners explore trade-offs honestly.',
            'Interactive document inspector highlights key fields in context instead of abstract glossary definitions.',
            'Keyboard-navigable controls, visible focus rings, and readable typography throughout.'
          ]
        }
      ]
    }
  },
  {
    id: 'project-partnership-template',
    track: 'partnerships',
    subtrack: 'partnership-template',
    isPlaceholder: true,
    bgClass: 'bg-cream',
    badgeClass: 'is-mustard',
    badge: 'PARTNERSHIPS · REUSABLE TEMPLATE [PLACEHOLDER]',
    titlePrefix: 'Partnership Concept Template: ',
    titleAccent: 'Company A + Company B → Outcome',
    context:
      '[Placeholder — Ready to populate] A reusable case-study structure for future partnership proposals. Add one object to src/data/projects.ts to publish a new capability-fit teardown in this format.',
    highlights: [
      'Company A capability & audience + Company B capability & distribution.',
      'Joint customer outcome, commercial model, and go-to-market launch plan.',
      'Key operational dependencies, pilot metrics, and clear exit criteria.'
    ],
    primaryLabel: null,
    primaryUrl: null,
    secondaryLabel: 'View Reusable Template',
    mockupType: 'partnership-formula',
    partnershipEquation: {
      companyA: '[Company A Name]',
      companyARole: '[Placeholder: Core capability, product, or customer base]',
      companyB: '[Company B Name]',
      companyBRole: '[Placeholder: Complementary tech, brand equity, or channel]',
      outcome: '[Placeholder: Specific customer benefit + shared commercial outcome]'
    },
    modal: {
      kicker: 'REUSABLE TEMPLATE · STRATEGIC PARTNERSHIPS',
      title: 'Company A + Company B → Outcome Brief',
      overview:
        'Use this repeatable structure in src/data/projects.ts whenever you analyse a real-world partnership or pitch a new concept.',
      notice: 'PLACEHOLDER TEMPLATE — Replace bracketed prompts with your next partnership study.',
      sections: [
        {
          heading: '1. The Partnership Equation',
          bullets: [
            'Company A brings: [Insert distribution, brand trust, or core product].',
            'Company B brings: [Insert specialist capability, tech, or audience access].',
            'Combined outcome: [Insert what becomes possible that neither could deliver as well alone].'
          ]
        },
        {
          heading: '2. Commercial & Marketing Mechanics',
          bullets: [
            'Value exchange: [Revenue share / referral fee / retention perk / bundled tier].',
            'Co-marketing plan: [Launch email, in-app placement, co-branded landing page].',
            'Pilot success criteria: [Target activation rate, repeat usage, and support overhead].'
          ]
        }
      ]
    }
  },

  // =========================================================================
  // TRACK B — MARKETING STRATEGY (B2 FULL EXAMPLE + B1 TEARDOWNS + B2 PLACEHOLDERS)
  // =========================================================================
  {
    id: 'project-marketing-decathlon',
    track: 'marketing',
    subtrack: 'marketing-strategy',
    bgClass: 'bg-cream',
    badgeClass: 'is-cherry',
    badge: 'IF I LED MARKETING FOR... · FULL CONCEPT STRATEGY',
    titlePrefix: 'If I Led Marketing For... ',
    titleAccent: 'Decathlon UK',
    context:
      'Self-initiated concept strategy examining how Decathlon UK can convert one-off seasonal buyers (campers, beginner runners, weekend hikers) into year-round multi-sport members through plain-spoken positioning and lifecycle email.',
    highlights: [
      '7-part strategy: brand opportunity, 3 UK personas, positioning, and 90-day campaign plan.',
      'Complete 3-email CRM sequence (Welcome, Nurture, Re-engagement) previewable on-page.',
      'Clear KPI framework (open rate, CTR, conversion, CAC, retention), A/B tests, and risks.'
    ],
    primaryLabel: null,
    primaryUrl: null,
    secondaryLabel: 'Read Full 7-Part Strategy',
    mockupType: 'sample-email',
    marketingStrategy: {
      brandSnapshotAndOpportunity:
        'Decathlon UK has a rare operational advantage: own-brand technical gear (Quechua, Kiprun, Domyos) priced well below specialist rivals. Yet many UK shoppers treat Decathlon as a single-trip store—buying a tent in June or running shoes in January and forgetting the brand until next year. The opportunity is shifting perception from "budget sports warehouse" to "the practical home for trying your next sport" using structured lifecycle marketing.',
      targetPersonas: [
        '1. "Fresh-Start Hannah" (25–34, urban/suburban UK): Starting Couch to 5K or gym training; wants reliable kit without paying £140 for status-brand trainers or decoding technical jargon.',
        '2. "Weekend-Outdoors Sam" (30–44, Scotland & Northern England): Plans hill walks, camping weekends, and family cycling; values durability, honest weather ratings, and click-and-collect convenience.',
        '3. "Multi-Sport Student / Early-Career Alex" (19–26): Plays five-a-side, swims, and borrows hiking kit; price-conscious, mobile-first, responsive to peer reviews and buy-back/second-life gear.'
      ],
      positioningAndKeyMessages: [
        'Positioning: Accessible technical gear engineered for real participation—not elitist gatekeeping.',
        'Core Message 1: "Good kit shouldn’t be the reason you don’t start."',
        'Core Message 2: "Tested for British weather, priced for everyday budgets."',
        'Core Message 3: "One membership that grows from your first 5K to your next weekend outdoors."'
      ],
      campaignConcept:
        '"Start Your Next Sport" — a 90-day integrated campaign pairing beginner-friendly starter checklists with Decathlon Membership perks (2-year warranty, digital receipts, Second Life trade-in) and automated post-purchase cross-sport email journeys.',
      channelPlan: [
        'Email & CRM (Owned): Triggered Welcome, 30-day multi-sport Nurture, and 90-day Re-engagement flows segmented by first sport purchased.',
        'Paid Social & Short-Form Video (Instagram Reels, TikTok, YouTube Shorts): 20-second honest kit comparisons ("What you actually need for your first rainy 5K").',
        'Search & Shopping (Google): High-intent beginner queries ("best waterproof jacket under £60 UK", "beginner trail running kit") landing on interactive checklist pages.',
        'Local Community & Partnerships: Co-hosted beginner sessions with local running clubs, university sports societies, and parkrun-adjacent community groups.'
      ],
      ninetyDayTimeline: [
        {
          phase: 'Days 1–30 · Foundation & Segmentation',
          focus:
            'Audit signup touchpoints in-store and online; tag new members by primary sport; build starter checklist landing pages; launch Welcome email flow and baseline tracking.'
        },
        {
          phase: 'Days 31–60 · Campaign Launch & A/B Testing',
          focus:
            'Roll out "Start Your Next Sport" short-form social and search creative; activate 30-day Nurture emails; run controlled subject-line and landing-page A/B tests.'
        },
        {
          phase: 'Days 61–90 · Lifecycle Optimisation & Re-engagement',
          focus:
            'Trigger Re-engagement flow for lapsed 90-day buyers featuring Second Life trade-in and seasonal essentials; review cohort repeat-purchase rate and reallocate spend to top-performing channels.'
        }
      ],
      emailSequence: [
        {
          id: 'welcome',
          stageLabel: '01 · Welcome',
          sendTiming: 'Sent immediately after membership sign-up or first order',
          fromName: 'Decathlon UK · Start Your Next Sport',
          subjectLine: 'Welcome in — here is your no-jargon starter checklist',
          previewText: 'Your 2-year member warranty is live, plus 3 practical picks for your first month.',
          greeting: 'Hi Hannah,',
          bodyParagraphs: [
            'Thanks for joining Decathlon Membership. Whether you picked up your first pair of running shoes or a jacket for Saturday’s walk, you do not need £200 kit to get moving.',
            'Your digital receipts and 2-year warranty on own-brand gear are now saved automatically. To help you get more out of your first month, we put together a 2-minute checklist tailored to your sport—no fluff, just what actually helps in UK weather.'
          ],
          ctaLabel: 'Open My Starter Checklist →',
          ctaNote: 'Concept email mock-up (self-initiated strategy, not affiliated with Decathlon UK).'
        },
        {
          id: 'nurture',
          stageLabel: '02 · Nurture',
          sendTiming: 'Sent Day 21 after first purchase (segmented by category)',
          fromName: 'Decathlon UK · Gear Notes',
          subjectLine: '3 weeks in: the one layering trick for wet UK mornings',
          previewText: 'Real member tips + how to care for your kit so it lasts seasons.',
          greeting: 'Hi Hannah,',
          bodyParagraphs: [
            'Three weeks after starting a new routine is usually when British weather tests your motivation. Most people overheat in heavy coats instead of pairing a breathable base layer with a packable shell.',
            'Below is our quick 3-step layering guide, plus two member-rated add-ons under £25 that pair well with the kit you already own—and care tips to keep waterproofing working properly.'
          ],
          ctaLabel: 'See the 3-Step Layering Guide →',
          ctaNote: 'Value-first nurture email focused on retention and cross-category discovery.'
        },
        {
          id: 're-engagement',
          stageLabel: '03 · Re-engagement',
          sendTiming: 'Sent Day 90 with no repeat visit or click',
          fromName: 'Decathlon UK · Second Life & Seasonal',
          subjectLine: 'Ready for a new season? Trade in unused gear or reset your picks',
          previewText: 'Tell us what you are trying next—or swap old kit for a Decathlon gift card.',
          greeting: 'Hi Hannah,',
          bodyParagraphs: [
            'It has been a little while since your last visit. Sports change with the seasons—if you have moved from running to swimming, hiking, or gym sessions, tell us in one click so we only send what is relevant.',
            'Have gear sitting in a cupboard from an old hobby? Bring it to any UK store through Decathlon Second Life and turn it into store credit toward whatever you want to try next.'
          ],
          ctaLabel: 'Update My Sports & Explore Second Life →',
          ctaNote: 'Preference-reset + circular trade-in hook to win back lapsed members without heavy discounting.'
        }
      ],
      kpis: [
        {
          metric: 'Open Rate (Lifecycle Email)',
          role: 'Measures subject-line relevance and sender trust across Welcome, Nurture, and Re-engagement cohorts.'
        },
        {
          metric: 'Click-Through Rate (CTR)',
          role: 'Tracks whether checklist content, weather guides, and product links motivate action.'
        },
        {
          metric: 'Conversion Rate (2nd Purchase within 90 Days)',
          role: 'Primary commercial proof that single-trip buyers are becoming repeat multi-sport members.'
        },
        {
          metric: 'Customer Acquisition Cost (CAC)',
          role: 'Compares paid social/search acquisition cost against lower-cost community & referral sign-ups.'
        },
        {
          metric: 'Member Retention (6-Month Active Cohort)',
          role: 'Tracks sustained engagement and lower unsubscribe rates across segmented vs. generic blasts.'
        }
      ],
      abTestPlan: [
        'Test 1 (Subject Line): Utility framing ("Your no-jargon starter checklist") vs. Perk framing ("Your 2-year warranty + member benefits") on Welcome email opens and CTR.',
        'Test 2 (Nurture Format): Educational 3-step guide with subtle product links vs. direct product-grid promotion on 30-day repeat conversion and unsubscribe rate.',
        'Test 3 (Re-engagement Hook): Preference-centre reset + Second Life trade-in vs. seasonal new-arrivals showcase on win-back click rate.'
      ],
      risksAndAssumptions: [
        'Assumption: Point-of-sale and web checkout capture enough category signal to segment new members accurately by Day 1.',
        'Risk 1: Over-emailing seasonal buyers who only want occasional updates—mitigated via clear one-click frequency and sport preferences.',
        'Risk 2: Stock availability in regional UK stores for featured starter items—mitigated by prioritising evergreen own-brand lines and click-and-collect.',
        'Disclaimer: Self-initiated portfolio concept strategy. No proprietary Decathlon data or claimed commercial results are used.'
      ]
    },
    modal: {
      kicker: 'IF I LED MARKETING FOR... · FULL 7-PART STRATEGY',
      title: 'Decathlon UK: Converting Seasonal Shoppers into Year-Round Members',
      overview:
        'A self-initiated marketing strategy demonstrating audience segmentation, positioning, 90-day campaign planning, lifecycle email copywriting, KPI measurement, and A/B test design.',
      notice:
        'SELF-INITIATED CONCEPT STRATEGY — Illustrative portfolio work only; not affiliated with Decathlon UK and no invented commercial metrics.',
      sections: []
    }
  },
  {
    id: 'project-teardown-placeholder-1',
    track: 'marketing',
    subtrack: 'marketing-teardown',
    isPlaceholder: true,
    bgClass: 'bg-lavender',
    badgeClass: 'is-lavender',
    badge: 'MARKETING TEARDOWN · B1 [PLACEHOLDER 01]',
    titlePrefix: 'Marketing Teardown 01: ',
    titleAccent: '[Add Brand Name]',
    context:
      '[Placeholder — Add your first brand teardown here] Structured analysis of how a real brand attracts, converts, and retains customers—covering positioning, core marketing concepts, channel tactics, and one concrete experiment to test.',
    highlights: [
      'Audience & positioning breakdown plus concepts used (value prop, storytelling, social proof, 4Ps).',
      'Channel & tactic audit across owned, earned, and paid touchpoints.',
      'Balanced critique of what works, what does not, and what I would A/B test next.'
    ],
    primaryLabel: null,
    primaryUrl: null,
    secondaryLabel: 'Preview Teardown Template',
    mockupType: 'teardown-card',
    reversed: true,
    teardown: {
      audienceAndPositioning:
        '[Placeholder: Who is the primary audience segment, what problem are they solving, and how does the brand position itself against category defaults?]',
      conceptsUsed: [
        'Value Proposition',
        'Segmentation',
        'Storytelling',
        'Social Proof',
        'Loyalty Loops',
        'AIDA',
        '4Ps'
      ],
      channelsAndTactics: [
        '[Placeholder: Primary acquisition channel — e.g. paid social, SEO, retail packaging, or partnerships]',
        '[Placeholder: Retention & owned channel — e.g. email onboarding, referral loop, or community]'
      ],
      whatWorks:
        '[Placeholder: Specific messaging, creative consistency, or conversion mechanic that clearly earns attention and trust.]',
      whatDoesnt:
        '[Placeholder: Friction point, vague claim, missed lifecycle follow-up, or channel mismatch noticed during the audit.]',
      whatIdTest:
        '[Placeholder: One measurable hypothesis — e.g. testing clearer value-prop copy above the fold or a segmented welcome sequence.]'
    },
    modal: {
      kicker: 'MARKETING TEARDOWN · PLACEHOLDER TEMPLATE 01',
      title: 'How [Brand Name] Markets Itself',
      overview:
        'Edit this entry in src/data/projects.ts (id: project-teardown-placeholder-1) to publish your first completed brand teardown.',
      notice: 'PLACEHOLDER CARD — Ready for your own brand analysis.',
      sections: []
    }
  },
  {
    id: 'project-teardown-placeholder-2',
    track: 'marketing',
    subtrack: 'marketing-teardown',
    isPlaceholder: true,
    bgClass: 'bg-sage',
    badgeClass: 'is-sage',
    badge: 'MARKETING TEARDOWN · B1 [PLACEHOLDER 02]',
    titlePrefix: 'Marketing Teardown 02: ',
    titleAccent: '[Add Brand Name]',
    context:
      '[Placeholder — Add your second brand teardown here] Compare how a challenger or lifestyle brand uses scarcity, storytelling, social proof, and loyalty loops—and identify practical improvements worth testing.',
    highlights: [
      'Maps target segmentation, positioning, and core persuasion mechanics (scarcity, loyalty loops, AIDA).',
      'Reviews campaign channels, landing-page clarity, and retention touchpoints.',
      'Closes with an honest verdict on strengths, weak spots, and next experiment.'
    ],
    primaryLabel: null,
    primaryUrl: null,
    secondaryLabel: 'Preview Teardown Template',
    mockupType: 'teardown-card',
    teardown: {
      audienceAndPositioning:
        '[Placeholder: Define the brand’s core customer profile and the distinctive position it holds in their mind.]',
      conceptsUsed: [
        'Value Proposition',
        'Scarcity',
        'Social Proof',
        'Storytelling',
        'Loyalty Loops',
        '4Ps'
      ],
      channelsAndTactics: [
        '[Placeholder: Key campaign hook — e.g. limited drops, creator seeding, or OOH storytelling]',
        '[Placeholder: Conversion & repeat mechanic — e.g. email waitlist, VIP early access, or bundling]'
      ],
      whatWorks:
        '[Placeholder: What the brand executes better than competitors and why it resonates with its audience.]',
      whatDoesnt:
        '[Placeholder: Where momentum drops off—such as onboarding friction, overused urgency, or generic retention emails.]',
      whatIdTest:
        '[Placeholder: Concrete experiment with primary metric and success criteria.]'
    },
    modal: {
      kicker: 'MARKETING TEARDOWN · PLACEHOLDER TEMPLATE 02',
      title: 'How [Brand Name] Markets Itself',
      overview:
        'Edit this entry in src/data/projects.ts (id: project-teardown-placeholder-2) to publish your second completed brand teardown.',
      notice: 'PLACEHOLDER CARD — Ready for your own brand analysis.',
      sections: []
    }
  },
  {
    id: 'project-strategy-placeholder-1',
    track: 'marketing',
    subtrack: 'marketing-strategy',
    isPlaceholder: true,
    bgClass: 'bg-blush',
    badgeClass: 'is-cherry',
    badge: 'IF I LED MARKETING FOR... · B2 [PLACEHOLDER 01]',
    titlePrefix: 'If I Led Marketing For... ',
    titleAccent: '[Add Brand Name]',
    context:
      '[Placeholder — Add your second full brand strategy here] Follows the exact 7-part blueprint: opportunity snapshot, personas, positioning, 90-day campaign plan, 3-stage CRM email sequence, KPIs/A/B tests, and risks.',
    highlights: [
      'Parts 1–4: Brand snapshot, target personas, key messages, channels, and 90-day timeline.',
      'Part 5: Welcome, Nurture, and Re-engagement emails with subject, preview, body, and CTA.',
      'Parts 6–7: KPI dashboard (open rate, CTR, conversion, CAC, retention), A/B tests, and assumptions.'
    ],
    primaryLabel: null,
    primaryUrl: null,
    secondaryLabel: 'Preview 7-Part Blueprint',
    mockupType: 'sample-email',
    reversed: true,
    marketingStrategy: {
      brandSnapshotAndOpportunity:
        '[Placeholder: Brief snapshot of the brand today and the specific growth or retention gap you would target first.]',
      targetPersonas: [
        '[Placeholder Persona 1: Segment, context, motivation, and main objection]',
        '[Placeholder Persona 2: Secondary buyer or user group and what triggers purchase]'
      ],
      positioningAndKeyMessages: [
        '[Placeholder Positioning statement]',
        '[Placeholder Key Message 1]',
        '[Placeholder Key Message 2]'
      ],
      campaignConcept:
        '[Placeholder: Core campaign idea connecting positioning to a clear customer action over 90 days.]',
      channelPlan: [
        '[Placeholder Channel 1: Owned email / CRM lifecycle]',
        '[Placeholder Channel 2: Paid or organic social / search]',
        '[Placeholder Channel 3: Partnerships or community activation]'
      ],
      ninetyDayTimeline: [
        { phase: 'Days 1–30', focus: '[Placeholder: Setup, segmentation, and creative prep]' },
        { phase: 'Days 31–60', focus: '[Placeholder: Campaign launch and initial A/B tests]' },
        { phase: 'Days 61–90', focus: '[Placeholder: Lifecycle tuning, re-engagement, and review]' }
      ],
      emailSequence: [
        {
          id: 'welcome',
          stageLabel: '01 · Welcome',
          sendTiming: '[Placeholder: Trigger timing]',
          fromName: '[Brand Name]',
          subjectLine: '[Placeholder: Clear, human welcome subject line]',
          previewText: '[Placeholder: Supporting preview text that adds context]',
          greeting: 'Hi [First Name],',
          bodyParagraphs: [
            '[Placeholder: Acknowledge why they signed up and deliver immediate value without jargon.]',
            '[Placeholder: Set expectations for what comes next and guide them to one simple action.]'
          ],
          ctaLabel: '[Placeholder Primary CTA →]',
          ctaNote: 'PLACEHOLDER — Replace with your own Welcome email copy.'
        },
        {
          id: 'nurture',
          stageLabel: '02 · Nurture',
          sendTiming: '[Placeholder: Day 14–21]',
          fromName: '[Brand Name]',
          subjectLine: '[Placeholder: Helpful tip, story, or social-proof subject line]',
          previewText: '[Placeholder: Preview text reinforcing practical usefulness]',
          greeting: 'Hi [First Name],',
          bodyParagraphs: [
            '[Placeholder: Share a genuinely useful insight, customer story, or product tip tailored to their segment.]'
          ],
          ctaLabel: '[Placeholder Nurture CTA →]',
          ctaNote: 'PLACEHOLDER — Replace with your own Nurture email copy.'
        },
        {
          id: 're-engagement',
          stageLabel: '03 · Re-engagement',
          sendTiming: '[Placeholder: Day 60–90 inactive]',
          fromName: '[Brand Name]',
          subjectLine: '[Placeholder: Low-pressure check-in or preference reset]',
          previewText: '[Placeholder: Give subscribers control or a fresh reason to return]',
          greeting: 'Hi [First Name],',
          bodyParagraphs: [
            '[Placeholder: Invite lapsed users to update preferences or revisit a high-value feature/offer.]'
          ],
          ctaLabel: '[Placeholder Re-engagement CTA →]',
          ctaNote: 'PLACEHOLDER — Replace with your own Re-engagement email copy.'
        }
      ],
      kpis: [
        { metric: 'Open Rate & CTR', role: '[Placeholder: Engagement signal across lifecycle stages]' },
        { metric: 'Conversion Rate & CAC', role: '[Placeholder: Commercial efficiency target]' },
        { metric: 'Retention', role: '[Placeholder: Repeat usage or repeat purchase cohort metric]' }
      ],
      abTestPlan: [
        '[Placeholder Test 1: Subject line or offer angle]',
        '[Placeholder Test 2: Landing page headline or CTA copy]'
      ],
      risksAndAssumptions: [
        '[Placeholder Assumption: Data or segmentation prerequisite]',
        '[Placeholder Risk & Mitigation: Operational or channel risk]'
      ]
    },
    modal: {
      kicker: 'IF I LED MARKETING FOR... · PLACEHOLDER 01',
      title: 'If I Led Marketing For... [Add Brand Name]',
      overview:
        'Duplicate or edit this object in src/data/projects.ts (id: project-strategy-placeholder-1) to publish your next 7-part marketing strategy.',
      notice: 'PLACEHOLDER CARD — Ready for your own brand strategy and email copy.',
      sections: []
    }
  },
  {
    id: 'project-strategy-placeholder-2',
    track: 'marketing',
    subtrack: 'marketing-strategy',
    isPlaceholder: true,
    bgClass: 'bg-cream',
    badgeClass: 'is-mustard',
    badge: 'IF I LED MARKETING FOR... · B2 [PLACEHOLDER 02]',
    titlePrefix: 'If I Led Marketing For... ',
    titleAccent: '[Add Brand Name]',
    context:
      '[Placeholder — Add your third full brand strategy here] Built for a B2B, fintech, or subscription brand where onboarding clarity, retention emails, and partner co-marketing drive sustainable growth.',
    highlights: [
      'Parts 1–4: Opportunity audit, buyer personas, messaging hierarchy, and 90-day channel plan.',
      'Part 5: 3-email CRM journey (Welcome, Nurture, Re-engagement) with interactive preview.',
      'Parts 6–7: Funnel KPIs, A/B testing roadmap, and honest risks and assumptions.'
    ],
    primaryLabel: null,
    primaryUrl: null,
    secondaryLabel: 'Preview 7-Part Blueprint',
    mockupType: 'sample-email',
    marketingStrategy: {
      brandSnapshotAndOpportunity:
        '[Placeholder: Outline the brand’s current market position and where stronger messaging or lifecycle retention unlocks growth.]',
      targetPersonas: [
        '[Placeholder Persona 1: Core user or decision-maker]',
        '[Placeholder Persona 2: Secondary stakeholder or enthusiast]'
      ],
      positioningAndKeyMessages: [
        '[Placeholder Positioning statement]',
        '[Placeholder Core Message 1]',
        '[Placeholder Core Message 2]'
      ],
      campaignConcept:
        '[Placeholder: Campaign theme, creative hook, and how channels reinforce each other across 90 days.]',
      channelPlan: [
        '[Placeholder Channel 1: Email / Lifecycle CRM]',
        '[Placeholder Channel 2: Content / Search / Social]',
        '[Placeholder Channel 3: Co-marketing or referral partners]'
      ],
      ninetyDayTimeline: [
        { phase: 'Days 1–30', focus: '[Placeholder: Messaging, landing pages, and tracking setup]' },
        { phase: 'Days 31–60', focus: '[Placeholder: Launch, paid/organic distribution, and testing]' },
        { phase: 'Days 61–90', focus: '[Placeholder: Retention audit, win-back flow, and iteration]' }
      ],
      emailSequence: [
        {
          id: 'welcome',
          stageLabel: '01 · Welcome',
          sendTiming: '[Placeholder: Immediate]',
          fromName: '[Brand Name]',
          subjectLine: '[Placeholder: Welcome subject line]',
          previewText: '[Placeholder: Preview text]',
          greeting: 'Hi [First Name],',
          bodyParagraphs: [
            '[Placeholder: Warm welcome that confirms the core benefit in plain English.]'
          ],
          ctaLabel: '[Placeholder Welcome CTA →]',
          ctaNote: 'PLACEHOLDER — Replace with your own Welcome email copy.'
        },
        {
          id: 'nurture',
          stageLabel: '02 · Nurture',
          sendTiming: '[Placeholder: Day 14]',
          fromName: '[Brand Name]',
          subjectLine: '[Placeholder: Nurture subject line]',
          previewText: '[Placeholder: Preview text]',
          greeting: 'Hi [First Name],',
          bodyParagraphs: [
            '[Placeholder: Educational or proof-led message overcoming the main customer objection.]'
          ],
          ctaLabel: '[Placeholder Nurture CTA →]',
          ctaNote: 'PLACEHOLDER — Replace with your own Nurture email copy.'
        },
        {
          id: 're-engagement',
          stageLabel: '03 · Re-engagement',
          sendTiming: '[Placeholder: Day 60–90]',
          fromName: '[Brand Name]',
          subjectLine: '[Placeholder: Re-engagement subject line]',
          previewText: '[Placeholder: Preview text]',
          greeting: 'Hi [First Name],',
          bodyParagraphs: [
            '[Placeholder: Respectful re-engagement note with a clear reason to return or opt down.]'
          ],
          ctaLabel: '[Placeholder Re-engagement CTA →]',
          ctaNote: 'PLACEHOLDER — Replace with your own Re-engagement email copy.'
        }
      ],
      kpis: [
        { metric: 'Open Rate & CTR', role: '[Placeholder: Lifecycle email performance]' },
        { metric: 'Conversion & CAC', role: '[Placeholder: Acquisition payback and funnel conversion]' },
        { metric: 'Retention', role: '[Placeholder: 60/90-day active customer retention]' }
      ],
      abTestPlan: [
        '[Placeholder Test 1: Value proposition angle]',
        '[Placeholder Test 2: Email cadence or CTA placement]'
      ],
      risksAndAssumptions: [
        '[Placeholder Assumption: Baseline audience size or tracking]',
        '[Placeholder Risk & Mitigation: Creative fatigue or deliverability]'
      ]
    },
    modal: {
      kicker: 'IF I LED MARKETING FOR... · PLACEHOLDER 02',
      title: 'If I Led Marketing For... [Add Brand Name]',
      overview:
        'Duplicate or edit this object in src/data/projects.ts (id: project-strategy-placeholder-2) to publish your third 7-part marketing strategy.',
      notice: 'PLACEHOLDER CARD — Ready for your own brand strategy and email copy.',
      sections: []
    }
  }
];

export const interactiveBuilds: InteractiveBuild[] = [
  {
    id: 'build-pension-quest',
    title: 'Pension Quest',
    description:
      'A story-based educational web game exploring everyday workplace pension decisions with branching choices, zero countdown timers, and an interactive document inspector.',
    techUsed: ['React', 'TypeScript', 'Vite', 'WCAG 2.2'],
    playUrl: '/pension-quest/',
    playLabel: 'Play Game ↗',
    statusTag: 'LIVE PLAYABLE BUILD'
  },
  {
    id: 'build-placeholder-01',
    title: '[Placeholder] Next Interactive Game or Marketing Build',
    description:
      '[Placeholder — Add your next interactive game, quiz, or marketing simulator here. Update one object in src/data/projects.ts to publish a live Play link.]',
    techUsed: ['React', 'TypeScript', 'Vite', '[Add Tool]'],
    playUrl: null,
    playLabel: 'Play Link [Add URL]',
    isPlaceholder: true,
    statusTag: 'CARD TEMPLATE · PLACEHOLDER'
  }
];
