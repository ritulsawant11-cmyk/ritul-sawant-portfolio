/**
 * Typed Portfolio Projects Data — Exactly 4 Live Projects
 *
 * 1. Partnership Lab — https://partnership-lab.vercel.app/
 * 2. Marketing Lab — https://marketingportfolio-umber.vercel.app/
 * 3. SnoozeBrew Café — https://snoozebrew-game.vercel.app/
 * 4. PensionSteps — https://pension-steps.vercel.app/
 */

export type ProjectTrack = 'partnerships' | 'marketing';

export interface PortfolioProject {
  id: string;
  track: ProjectTrack;
  bgClass: 'bg-cream' | 'bg-lavender' | 'bg-sage' | 'bg-blush';
  badgeClass: 'is-cherry' | 'is-mustard' | 'is-sage' | 'is-lavender';
  badge: string;
  titlePrefix: string;
  titleAccent: string;
  context: string;
  highlights: [string, string, string];
  primaryLabel: string;
  primaryUrl: string;
  mockupType: 'partnership-lab' | 'marketing-lab' | 'snoozebrew' | 'pension-steps';
  reversed?: boolean;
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
      'Go-to-market sequencing, in-app onboarding prompts, and coordinated CRM emails that turn a technical link into an experience customers actually adopt.',
    exampleTag: 'Product + GTM'
  }
];

export const projects: PortfolioProject[] = [
  {
    id: 'project-partnership-lab',
    track: 'partnerships',
    bgClass: 'bg-cream',
    badgeClass: 'is-cherry',
    badge: 'PARTNERSHIPS · RESEARCH PLATFORM',
    titlePrefix: 'Partnership Lab: ',
    titleAccent: 'Strategic Partnerships Research',
    context:
      'An independent research website exploring strategic partnerships—evaluating capability fit, build-vs-partner trade-offs, and bounded commercial pilots.',
    highlights: [
      'Structured partner assessment methodology comparing capability fit and audience overlap.',
      'Build-vs-partner economics and multi-criteria scoring matrix.',
      'Bounded commercial trial frameworks and partner governance analysis.'
    ],
    primaryLabel: 'Visit Partnership Lab ↗',
    primaryUrl: 'https://partnership-lab.vercel.app/',
    mockupType: 'partnership-lab'
  },
  {
    id: 'project-marketing-lab',
    track: 'marketing',
    bgClass: 'bg-blush',
    badgeClass: 'is-mustard',
    badge: 'MARKETING · RESEARCH & CAMPAIGNS',
    titlePrefix: 'Marketing Lab: ',
    titleAccent: 'Market Research & Campaign Ideas',
    context:
      'Independent market research analysing how real companies market themselves, alongside speculative campaign plans across food, fashion, lifestyle, and sports.',
    highlights: [
      'Structured market research teardowns of real brand positioning and tactics.',
      'Speculative campaign plans across email, social, paid, content, partnerships, and events.',
      'Covers four consumer sectors: food, fashion, lifestyle, and sports.'
    ],
    primaryLabel: 'Visit Marketing Lab ↗',
    primaryUrl: 'https://marketingportfolio-umber.vercel.app/',
    mockupType: 'marketing-lab',
    reversed: true
  },
  {
    id: 'project-snoozebrew',
    track: 'marketing',
    bgClass: 'bg-sage',
    badgeClass: 'is-cherry',
    badge: 'MARKETING · INTERACTIVE BROWSER GAME',
    titlePrefix: 'SnoozeBrew Café: ',
    titleAccent: 'Cozy Marketing Game',
    context:
      'An interactive browser game that teaches startup marketing fundamentals—audience, hooks, channels, pricing psychology, trust, and referral loops—across 6 daily decisions.',
    highlights: [
      '6 playable daily marketing decisions growing SnoozeBrew Café from 0 to 1,000 fans.',
      'Covers audience fit, messaging hooks, channel choice, pricing psychology, trust, and referrals.',
      'Lightweight, responsive browser experience designed for hands-on learning.'
    ],
    primaryLabel: 'Play SnoozeBrew Café ↗',
    primaryUrl: 'https://snoozebrew-game.vercel.app/',
    mockupType: 'snoozebrew'
  },
  {
    id: 'project-pension-steps',
    track: 'partnerships',
    bgClass: 'bg-lavender',
    badgeClass: 'is-lavender',
    badge: 'OPERATIONS & UX · INTERACTIVE WEB APP',
    titlePrefix: 'PensionSteps: ',
    titleAccent: 'Customer Enquiry Preparation App',
    context:
      'An interactive web application helping workplace pension members prepare for common customer-service enquiries through a clear 3-stage guided flow and print-ready checklist.',
    highlights: [
      'Built with React, TypeScript, and Vite with client-side privacy by design.',
      '3-stage interactive guidance engine (Situation → Evaluation → Action Plan).',
      'Print-ready checklist designed from front-line corporate pensions customer service experience.'
    ],
    primaryLabel: 'Visit PensionSteps ↗',
    primaryUrl: 'https://pension-steps.vercel.app/',
    mockupType: 'pension-steps',
    reversed: true
  }
];
