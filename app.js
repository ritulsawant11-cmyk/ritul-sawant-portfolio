/**
 * Ritul Sawant — Retro-Editorial Portfolio
 * Focus: Strategic Partnerships & Marketing Strategy
 * Standalone ES Module Client Application (data sourced from ./src/data/projects.js)
 */

import {
  projects,
  interactiveBuilds,
  whereTheyMeetItems
} from './src/data/projects.js?v=21';

// --- 1. Minimal React-Compatible Runtime (with SVG namespace support) ---
const React = (() => {
  let currentComponent = null;
  let hookIndex = 0;

  function useState(initialValue) {
    const component = currentComponent;
    const index = hookIndex++;
    if (!component.hooks[index]) {
      component.hooks[index] = {
        state: typeof initialValue === 'function' ? initialValue() : initialValue
      };
    }
    const hook = component.hooks[index];
    const setState = (newValue) => {
      const nextState = typeof newValue === 'function' ? newValue(hook.state) : newValue;
      if (nextState !== hook.state) {
        hook.state = nextState;
        scheduleRender();
      }
    };
    return [hook.state, setState];
  }

  function useEffect(callback, deps) {
    const component = currentComponent;
    const index = hookIndex++;
    const oldHook = component.hooks[index];
    const hasChanged = !oldHook || !deps || deps.some((dep, i) => dep !== oldHook.deps[i]);
    if (hasChanged) {
      if (oldHook && oldHook.cleanup) {
        try { oldHook.cleanup(); } catch (e) { console.error(e); }
      }
      component.effects.push({ callback, deps, index });
    }
  }

  function createElement(type, props, ...children) {
    return {
      type,
      props: {
        ...(props || {}),
        children: children.flat().filter((c) => c !== null && c !== undefined && c !== false)
      }
    };
  }

  return {
    useState,
    useEffect,
    createElement,
    Fragment: 'Fragment',
    _setCurrentComponent: (c) => { currentComponent = c; hookIndex = 0; }
  };
})();

const SVG_NS = 'http://www.w3.org/2000/svg';
const SVG_TAGS = new Set(['svg', 'path', 'circle', 'ellipse', 'line', 'rect', 'polyline', 'polygon', 'g']);

let rootElement = null;
let rootComponentFn = null;
let rootInstance = { hooks: [], effects: [] };
let renderScheduled = false;

function scheduleRender() {
  if (renderScheduled) return;
  renderScheduled = true;
  requestAnimationFrame(() => {
    renderScheduled = false;
    performRender();
  });
}

function performRender() {
  if (!rootElement || !rootComponentFn) return;
  React._setCurrentComponent(rootInstance);
  rootInstance.effects = [];
  const vdom = rootComponentFn();

  rootElement.innerHTML = '';
  const domNode = renderVNode(vdom);
  if (domNode) {
    rootElement.appendChild(domNode);
  }

  rootInstance.effects.forEach((eff) => {
    const cleanup = eff.callback();
    rootInstance.hooks[eff.index] = {
      deps: eff.deps,
      cleanup: typeof cleanup === 'function' ? cleanup : null
    };
  });
}

function renderVNode(vnode) {
  if (vnode === null || vnode === undefined || vnode === false) {
    return document.createTextNode('');
  }
  if (typeof vnode === 'string' || typeof vnode === 'number') {
    return document.createTextNode(String(vnode));
  }

  if (vnode.type === 'Fragment') {
    const fragment = document.createDocumentFragment();
    (vnode.props.children || []).forEach((child) => {
      const childNode = renderVNode(child);
      if (childNode) fragment.appendChild(childNode);
    });
    return fragment;
  }

  if (typeof vnode.type === 'function') {
    const subVNode = vnode.type(vnode.props);
    return renderVNode(subVNode);
  }

  const isSvg = SVG_TAGS.has(vnode.type);
  const el = isSvg
    ? document.createElementNS(SVG_NS, vnode.type)
    : document.createElement(vnode.type);

  if (vnode.props) {
    Object.keys(vnode.props).forEach((key) => {
      if (key === 'children') return;
      const val = vnode.props[key];
      if (val === null || val === undefined || val === false) return;

      if (key === 'className') {
        if (isSvg) {
          el.setAttribute('class', val);
        } else {
          el.className = val;
        }
      } else if (key === 'style' && typeof val === 'object') {
        Object.assign(el.style, val);
      } else if (key.startsWith('on') && typeof val === 'function') {
        const eventName = key.substring(2).toLowerCase();
        el.addEventListener(eventName, val);
      } else if (key === 'htmlFor') {
        el.setAttribute('for', val);
      } else {
        el.setAttribute(key, String(val));
      }
    });

    (vnode.props.children || []).forEach((child) => {
      const childNode = renderVNode(child);
      if (childNode) el.appendChild(childNode);
    });
  }

  return el;
}

// --- 2. Profile, Expertise, Skills & Credentials Data ---
const portfolioData = {
  profile: {
    name: 'Ritul Sawant',
    heroKicker: 'RITUL SAWANT · STIRLING, SCOTLAND',
    heroTitleLine1: 'Strategic Partnerships &',
    heroTitleLine2: 'Marketing Strategy',
    heroTags: [
      'STRATEGIC PARTNERSHIPS',
      'MARKETING STRATEGY',
      'LIFECYCLE & EMAIL',
      'AI GOVERNANCE'
    ],
    heroSubtitle:
      'Early-career strategist in Stirling, Scotland. I study how two companies combine capabilities to create a better outcome—and how brands position, message, and retain the customers they serve.',
    bioHeadlinePrefix: 'Two connected questions: ',
    bioHeadlineAccent: 'who should partner',
    bioHeadlineSuffix: ', and how do brands earn trust?',
    bioParagraphs: [
      'I am an early-career professional based in Stirling, Scotland with a BA (Hons) in Economics (Parvatibai Chowgule College), an MSc in Sports Management (University of Stirling), and front-line corporate pensions customer service experience.',
      'Working directly with customers taught me where unclear messaging creates friction—and leading busy store teams at Domino’s grounded me in day-to-day operations, audit discipline, and calm problem-solving.',
      'This portfolio brings together my independent work across two tracks: evaluating strategic partnerships with structured economics, and breaking down or designing practical marketing strategies.'
    ],
    pillars: [
      {
        kicker: 'Pillar A · Strategic Partnerships',
        title: 'Combining capabilities for a better outcome',
        body: 'Evaluating capability fit, build-vs-partner trade-offs, bounded commercial pilots, and partner onboarding economics.'
      },
      {
        kicker: 'Pillar B · Marketing Strategy',
        title: 'How brands market—and how I would market for them',
        body: 'Brand teardowns, audience segmentation, clear positioning, 90-day campaign plans, and lifecycle email sequences.'
      }
    ],
    statusPill: 'Seeking Roles in Strategic Partnerships & Marketing',
    portraitUrl: 'public/assets/about-editorial.jpg?v=21',
    basedText: 'Stirling, Scotland (Hybrid / Remote UK)',
    focusText: 'Strategic Partnerships & Marketing Strategy',
    email: 'ritul.sawant11@gmail.com',
    linkedInUrl: 'https://www.linkedin.com/in/ritulsawant',
    linkedInLabel: 'linkedin.com/in/ritulsawant',
    location: 'Stirling, Scotland, UK',
    cvUrl: '/ritul-sawant-cv.pdf',
    copyright: '© 2026 Ritul Sawant · Strategic Partnerships & Marketing Strategy'
  },

  expertiseAreas: [
    {
      num: '01',
      title: 'Strategic Partnership Frameworks',
      description:
        'Capability fit scoring, build-vs-partner trade-offs, Company A + Company B value mapping, and bounded 6-month commercial pilots.',
      targetId: 'project-partnership-lab',
      targetTrack: 'partnerships',
      ctaLabel: 'Explore Partnerships →'
    },
    {
      num: '02',
      title: 'Marketing Strategy & Campaign Planning',
      description:
        'Brand teardowns, audience segmentation, positioning, 90-day channel plans, and practical experiments grounded in clear KPIs.',
      targetId: 'project-marketing-decathlon',
      targetTrack: 'marketing',
      ctaLabel: 'Explore Marketing →'
    },
    {
      num: '03',
      title: 'Email & Customer Lifecycle Marketing',
      description:
        'Plain-English welcome, nurture, and re-engagement sequences built around customer questions, preference control, and A/B testing.',
      targetId: 'project-marketing-decathlon',
      targetTrack: 'marketing',
      ctaLabel: 'See Sample Emails →'
    },
    {
      num: '04',
      title: 'AI Governance & Responsible Technology',
      description:
        'Algorithmic accountability, API dependency risks, and governance controls informed by Oxford Saïd and University of Michigan coursework.',
      targetId: 'credentials',
      targetTrack: null,
      ctaLabel: 'View Credentials →'
    }
  ],

  skillsPartnershipsOps: [
    'Partner Fit Evaluation',
    'Build-vs-Partner Economics',
    'Co-Marketing & Launch Planning',
    'Customer Journey Mapping',
    'Operations & Audit Trails (Supporting)',
    'Stakeholder Management',
    'Team Supervision'
  ],

  skillsMarketing: [
    'Campaign Planning',
    'Audience Segmentation',
    'Copywriting',
    'Email Marketing',
    'A/B Testing',
    'Marketing Analytics',
    'Positioning & Messaging'
  ],

  skillsTechnical: [
    { label: 'Microsoft Excel (Modeling, VLOOKUP/XLOOKUP)', learning: false },
    { label: 'React & TypeScript fundamentals', learning: false },
    { label: 'APIs & System Integration concepts', learning: false },
    { label: 'Vercel & Git', learning: false },
    { label: 'Power BI (Learning)', learning: true },
    { label: 'SQL (Learning)', learning: true }
  ],

  certifications: [
    {
      issuer: 'Saïd Business School, University of Oxford',
      title: 'AI Governance',
      summary: 'Algorithmic accountability, governance risk frameworks, and international regulatory compliance.',
      verifyUrl: 'https://coursera.org/verify/TA2SPQ9NXQ7E',
      credentialId: 'TA2SPQ9NXQ7E'
    },
    {
      issuer: 'University of Michigan',
      title: 'Generative AI: Governance, Policy & Emerging Regulation',
      summary: 'Institutional AI risk models, governance controls, and emerging international policy trends.',
      verifyUrl: 'https://coursera.org/verify/SOT2WGCNHEBB',
      credentialId: 'SOT2WGCNHEBB'
    },
    {
      issuer: 'University of Illinois Urbana-Champaign',
      title: 'Financial Analysis & Valuation',
      summary: 'Corporate performance analysis, cash-flow fundamentals, and commercial valuation principles.',
      verifyUrl: null,
      credentialId: null
    },
    {
      issuer: 'University of Stirling',
      title: 'MSc Sports Management',
      summary: 'Strategic management, organisational governance, stakeholder coordination, and evidence-based policy.',
      verifyUrl: null,
      credentialId: null
    },
    {
      issuer: 'Parvatibai Chowgule College',
      title: 'BA (Hons) Economics',
      summary: 'Quantitative discipline, micro and macroeconomic analysis, statistics, and empirical data interpretation.',
      verifyUrl: null,
      credentialId: null
    }
  ]
};

// --- 3. Reusable Visual & Interactive Components ---
function PartnershipEquationCard({ equation, inline }) {
  if (!equation) return null;
  return React.createElement(
    'div',
    { className: 'equation-card' + (inline ? ' is-inline' : '') },
    React.createElement('span', { className: 'equation-label' }, 'Partnership Formula · Company A + Company B → Outcome'),
    React.createElement(
      'div',
      { className: 'equation-grid' },
      React.createElement(
        'div',
        { className: 'equation-node' },
        React.createElement('small', null, 'Company A'),
        React.createElement('strong', null, equation.companyA),
        React.createElement('span', null, equation.companyARole)
      ),
      React.createElement('div', { className: 'equation-op', 'aria-hidden': 'true' }, '+'),
      React.createElement(
        'div',
        { className: 'equation-node' },
        React.createElement('small', null, 'Company B'),
        React.createElement('strong', null, equation.companyB),
        React.createElement('span', null, equation.companyBRole)
      )
    ),
    React.createElement(
      'div',
      { className: 'equation-outcome' },
      React.createElement('small', null, '→ Joint Outcome'),
      React.createElement('p', null, equation.outcome)
    )
  );
}

function SampleEmailMockup({ projectId, emails, activeEmailId, onSelectEmail }) {
  if (!emails || !emails.length) return null;
  const current = emails.find((em) => em.id === activeEmailId) || emails[0];

  return React.createElement(
    'div',
    {
      className: 'email-mockup',
      role: 'region',
      'aria-label': 'Sample email mock-up'
    },
    React.createElement(
      'div',
      { className: 'email-chrome' },
      React.createElement('span', { className: 'email-chrome-title' }, 'Sample Email Mock-Up'),
      React.createElement(
        'div',
        { className: 'email-stage-tabs', role: 'tablist', 'aria-label': 'Email sequence stage' },
        emails.map((em) => {
          const isActive = em.id === current.id;
          return React.createElement(
            'button',
            {
              key: em.id,
              type: 'button',
              role: 'tab',
              'aria-selected': isActive ? 'true' : 'false',
              className: 'email-stage-tab' + (isActive ? ' is-active' : ''),
              onClick: () => onSelectEmail(projectId, em.id)
            },
            em.stageLabel
          );
        })
      )
    ),
    React.createElement(
      'div',
      { className: 'email-meta-bar' },
      React.createElement(
        'div',
        { className: 'email-meta-line' },
        React.createElement('span', { className: 'email-meta-key' }, 'From'),
        React.createElement('span', { className: 'email-meta-val' }, current.fromName)
      ),
      React.createElement(
        'div',
        { className: 'email-meta-line' },
        React.createElement('span', { className: 'email-meta-key' }, 'Subject'),
        React.createElement('span', { className: 'email-meta-val is-subject' }, current.subjectLine)
      ),
      React.createElement(
        'div',
        { className: 'email-meta-line' },
        React.createElement('span', { className: 'email-meta-key' }, 'Preview'),
        React.createElement('span', { className: 'email-meta-val is-preview' }, current.previewText)
      )
    ),
    React.createElement(
      'div',
      { className: 'email-canvas' },
      React.createElement('span', { className: 'email-timing-tag' }, current.sendTiming),
      React.createElement('p', { className: 'email-greeting' }, current.greeting),
      current.bodyParagraphs.map((para, idx) =>
        React.createElement('p', { key: idx, className: 'email-body-p' }, para)
      ),
      React.createElement('span', { className: 'email-cta-btn' }, current.ctaLabel),
      current.ctaNote
        ? React.createElement('p', { className: 'email-footnote' }, current.ctaNote)
        : null
    )
  );
}

function TeardownPreviewCard({ teardown }) {
  if (!teardown) return null;
  return React.createElement(
    'div',
    { className: 'teardown-preview' },
    React.createElement(
      'div',
      { className: 'teardown-preview-head' },
      React.createElement('strong', null, 'Teardown Scorecard'),
      React.createElement('span', { className: 'eyebrow-badge is-mustard' }, 'B1 Template')
    ),
    React.createElement(
      'div',
      { className: 'concept-chips', 'aria-label': 'Marketing concepts covered' },
      teardown.conceptsUsed.map((concept) =>
        React.createElement('span', { key: concept, className: 'concept-chip' }, concept)
      )
    ),
    React.createElement(
      'div',
      { className: 'teardown-mini-block' },
      React.createElement('small', null, 'Audience & Positioning'),
      React.createElement('p', null, teardown.audienceAndPositioning)
    ),
    React.createElement(
      'div',
      { className: 'teardown-split' },
      React.createElement(
        'div',
        { className: 'teardown-mini-block' },
        React.createElement('small', null, 'What Works'),
        React.createElement('p', null, teardown.whatWorks)
      ),
      React.createElement(
        'div',
        { className: 'teardown-mini-block' },
        React.createElement('small', null, 'What Does Not'),
        React.createElement('p', null, teardown.whatDoesnt)
      )
    ),
    React.createElement(
      'div',
      { className: 'teardown-mini-block' },
      React.createElement('small', null, 'What I Would Test'),
      React.createElement('p', null, teardown.whatIdTest)
    )
  );
}

function BrowserMockup() {
  return React.createElement(
    'div',
    { className: 'browser-mockup', 'aria-hidden': 'true' },
    React.createElement(
      'div',
      { className: 'browser-topbar' },
      React.createElement(
        'div',
        { className: 'browser-dots' },
        React.createElement('span', null),
        React.createElement('span', null),
        React.createElement('span', null)
      ),
      React.createElement('div', { className: 'browser-url' }, 'partnership-lab.vercel.app')
    ),
    React.createElement(
      'div',
      { className: 'browser-screen' },
      React.createElement(
        'div',
        { className: 'mock-banner' },
        React.createElement('small', null, 'EMPIRICAL ASSESSMENT WORKSPACE'),
        React.createElement('strong', null, '7-Step Capability Fit & Commercial Pilot Matrix')
      ),
      React.createElement(
        'div',
        { className: 'mock-matrix-grid' },
        React.createElement('div', { className: 'mock-metric-tile' }, React.createElement('span', null, 'Methodology'), React.createElement('strong', null, '7 Steps')),
        React.createElement('div', { className: 'mock-metric-tile' }, React.createElement('span', null, 'Pilot Horizon'), React.createElement('strong', null, '6 Months')),
        React.createElement('div', { className: 'mock-metric-tile' }, React.createElement('span', null, 'Trade-Off Lens'), React.createElement('strong', null, 'Build vs Buy'))
      ),
      React.createElement(
        'div',
        { className: 'mock-table' },
        React.createElement(
          'div',
          { className: 'mock-table-row is-head' },
          React.createElement('span', null, 'Evaluation Dimension'),
          React.createElement('span', null, 'Primary Signal'),
          React.createElement('span', null, 'Status')
        ),
        React.createElement(
          'div',
          { className: 'mock-table-row' },
          React.createElement('span', null, 'Capability Complementarity'),
          React.createElement('span', null, 'API & UX gap closure'),
          React.createElement('span', { className: 'score-pill' }, 'High Fit')
        ),
        React.createElement(
          'div',
          { className: 'mock-table-row' },
          React.createElement('span', null, 'Commercial Onboarding'),
          React.createElement('span', null, 'Bounded opt-in cohort'),
          React.createElement('span', { className: 'score-pill' }, 'Validated')
        ),
        React.createElement(
          'div',
          { className: 'mock-table-row' },
          React.createElement('span', null, 'Governance & Exit Terms'),
          React.createElement('span', null, 'Clear SLA boundaries'),
          React.createElement('span', { className: 'score-pill' }, 'Defined')
        )
      )
    )
  );
}

function DualPhonesMockup() {
  return React.createElement(
    'div',
    { className: 'dual-phones-stage', 'aria-hidden': 'true' },
    React.createElement(
      'div',
      { className: 'phone-frame phone-left' },
      React.createElement(
        'div',
        { className: 'phone-screen' },
        React.createElement('div', { className: 'phone-notch' }),
        React.createElement('span', { className: 'phone-kicker' }, 'STAGE 1 → 3 FLOW'),
        React.createElement('div', { className: 'phone-title' }, 'Guided Decision Engine'),
        React.createElement(
          'div',
          { className: 'phone-step-card is-active' },
          React.createElement('strong', null, '01 · Situation'),
          'Identify enquiry type & customer context'
        ),
        React.createElement(
          'div',
          { className: 'phone-step-card' },
          React.createElement('strong', null, '02 · Evaluation'),
          'Surface required documents & edge cases'
        ),
        React.createElement(
          'div',
          { className: 'phone-step-card' },
          React.createElement('strong', null, '03 · Action Plan'),
          'Generate clear next-step summary'
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'phone-frame phone-right' },
      React.createElement(
        'div',
        { className: 'phone-screen' },
        React.createElement('div', { className: 'phone-notch' }),
        React.createElement('span', { className: 'phone-kicker' }, 'PRINT-READY OUTPUT'),
        React.createElement('div', { className: 'phone-title' }, 'Enquiry Checklist'),
        React.createElement(
          'div',
          { className: 'phone-check-row' },
          React.createElement('span', { className: 'phone-check-dot' }, '✓'),
          'Account reference verified'
        ),
        React.createElement(
          'div',
          { className: 'phone-check-row' },
          React.createElement('span', { className: 'phone-check-dot' }, '✓'),
          'Supporting records listed'
        ),
        React.createElement(
          'div',
          { className: 'phone-check-row' },
          React.createElement('span', { className: 'phone-check-dot' }, '✓'),
          'Key questions organised'
        ),
        React.createElement(
          'div',
          { className: 'phone-check-row' },
          React.createElement('span', { className: 'phone-check-dot' }, '✓'),
          'Ready for print / PDF export'
        )
      )
    )
  );
}

function TabletMockup() {
  return React.createElement(
    'div',
    { className: 'tablet-mockup', 'aria-hidden': 'true' },
    React.createElement(
      'div',
      { className: 'tablet-screen' },
      React.createElement(
        'div',
        { className: 'story-pane' },
        React.createElement(
          'div',
          { className: 'story-badge-row' },
          React.createElement('span', { className: 'story-mini-pill' }, 'WCAG 2.2'),
          React.createElement('span', { className: 'story-mini-pill' }, 'Zero Timers'),
          React.createElement('span', { className: 'story-mini-pill' }, 'Free Retries')
        ),
        React.createElement('div', { className: 'story-heading' }, 'Pension Quest: Evaluating Your Options'),
        React.createElement('div', { className: 'story-choice is-picked' }, 'A. Inspect key terms before confirming next step'),
        React.createElement('div', { className: 'story-choice' }, 'B. Compare scenario outcomes side-by-side'),
        React.createElement('div', { className: 'story-choice' }, 'C. Revisit decision path with feedback')
      ),
      React.createElement(
        'div',
        { className: 'inspector-pane' },
        React.createElement('h4', null, 'Document Inspector'),
        React.createElement(
          'div',
          { className: 'inspector-lines' },
          React.createElement('div', { className: 'inspector-highlight' }, 'Highlighted Term: Plain-English explanation surfaced inline.'),
          React.createElement('div', { className: 'inspector-highlight' }, 'Constructive Loop: Immediate feedback with zero penalty.')
        )
      )
    )
  );
}

function EcosystemMockup() {
  return React.createElement(
    'div',
    { className: 'ecosystem-cards', 'aria-hidden': 'true' },
    React.createElement(
      'div',
      { className: 'eco-card' },
      React.createElement('span', { className: 'eco-card-head' }, 'INTEGRATION FLOW'),
      React.createElement('h4', null, 'Spotify × Uber API Loop'),
      React.createElement(
        'div',
        { className: 'flow-steps' },
        React.createElement('div', { className: 'flow-node' }, '1. OAuth Account Entitlement Check'),
        React.createElement('div', { className: 'flow-arrow' }, '↓'),
        React.createElement('div', { className: 'flow-node' }, '2. Vehicle Audio Handshake & Queue Sync'),
        React.createElement('div', { className: 'flow-arrow' }, '↓'),
        React.createElement('div', { className: 'flow-node' }, '3. Embedded In-Ride Playback Control')
      )
    ),
    React.createElement(
      'div',
      { className: 'eco-card' },
      React.createElement('span', { className: 'eco-card-head' }, 'VALUE-EXCHANGE & CO-MARKETING'),
      React.createElement('h4', null, 'Partner Dependency Map'),
      React.createElement('div', { className: 'eco-tradeoff-tag' }, 'Differentiated Rider Utility'),
      React.createElement('div', { className: 'eco-tradeoff-tag' }, 'Co-Branded Launch Buzz'),
      React.createElement('div', { className: 'eco-tradeoff-tag' }, 'Risk: Hardware & API Drift'),
      React.createElement('div', { className: 'eco-tradeoff-tag' }, 'Mitigation: Bounded Lifecycle SLAs')
    )
  );
}

// --- 4. Page Sections ---
function Header({ menuOpen, onToggleMenu, onNavigate }) {
  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Expertise', id: 'expertise' },
    { label: 'Projects', id: 'projects' },
    { label: 'Credentials', id: 'credentials' },
    { label: 'Contact', id: 'contact' }
  ];

  const handleClick = (e, id) => {
    e.preventDefault();
    onToggleMenu(false);
    onNavigate(id);
  };

  return React.createElement(
    React.Fragment,
    null,
    React.createElement('a', { href: '#main-content', className: 'skip-link' }, 'Skip to main content'),
    React.createElement(
      'header',
      { className: 'site-header', role: 'banner' },
      React.createElement(
        'div',
        { className: 'header-inner' },
        React.createElement(
          'a',
          { href: '#/', className: 'brand-mark', onClick: (e) => handleClick(e, null) },
          React.createElement('span', { className: 'brand-serif' }, 'Ritul Sawant'),
          React.createElement('span', { className: 'brand-dot', 'aria-hidden': 'true' })
        ),
        React.createElement(
          'nav',
          { 'aria-label': 'Primary navigation' },
          React.createElement(
            'ul',
            { className: 'nav-links' },
            navItems.map((item) =>
              React.createElement(
                'li',
                { key: item.id },
                React.createElement(
                  'a',
                  {
                    href: '#' + item.id,
                    className: 'nav-link',
                    onClick: (e) => handleClick(e, item.id)
                  },
                  item.label
                )
              )
            )
          )
        ),
        React.createElement(
          'div',
          { className: 'header-actions' },
          React.createElement(
            'a',
            {
              href: portfolioData.profile.cvUrl,
              download: 'Ritul-Sawant-CV.pdf',
              className: 'pill-btn pill-btn-cherry header-cv-btn',
              style: { padding: '9px 18px', fontSize: '0.7rem' }
            },
            'Download CV ↓'
          ),
          React.createElement(
            'button',
            {
              type: 'button',
              className: 'mobile-menu-btn',
              'aria-expanded': menuOpen ? 'true' : 'false',
              onClick: () => onToggleMenu(!menuOpen)
            },
            menuOpen ? 'Close' : 'Menu'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'mobile-drawer' + (menuOpen ? ' is-open' : ''), 'aria-hidden': menuOpen ? 'false' : 'true' },
      React.createElement(
        'ul',
        { className: 'mobile-drawer-links' },
        navItems.map((item) =>
          React.createElement(
            'li',
            { key: item.id },
            React.createElement(
              'a',
              { href: '#' + item.id, onClick: (e) => handleClick(e, item.id) },
              item.label
            )
          )
        ),
        React.createElement(
          'li',
          null,
          React.createElement(
            'a',
            { href: portfolioData.profile.cvUrl, download: 'Ritul-Sawant-CV.pdf' },
            'Download CV (PDF) ↓'
          )
        )
      )
    )
  );
}

function HeroCover({ profile, onExploreTrack }) {
  return React.createElement(
    'section',
    { className: 'hero-cover', id: 'top', 'aria-labelledby': 'hero-title' },
    React.createElement(
      'div',
      { className: 'container hero-inner' },
      React.createElement('span', { className: 'hero-kicker-name' }, profile.heroKicker),
      React.createElement(
        'h1',
        { id: 'hero-title', className: 'hero-display-title' },
        profile.heroTitleLine1,
        React.createElement('span', { className: 'serif-italic' }, profile.heroTitleLine2)
      ),
      React.createElement(
        'div',
        { className: 'hero-pill-strip', 'aria-label': 'Core disciplines' },
        profile.heroTags.map((tag, idx) =>
          React.createElement(
            React.Fragment,
            { key: tag },
            idx > 0 ? React.createElement('span', { className: 'hero-bullet', 'aria-hidden': 'true' }, '•') : null,
            React.createElement('span', { className: 'hero-tag-pill' }, tag)
          )
        )
      ),
      React.createElement('p', { className: 'hero-subtitle' }, profile.heroSubtitle),
      React.createElement(
        'div',
        { className: 'hero-cta-row' },
        React.createElement(
          'button',
          {
            type: 'button',
            className: 'pill-btn pill-btn-cream',
            onClick: () => onExploreTrack('partnerships', 'projects')
          },
          'Explore Partnerships ↓'
        ),
        React.createElement(
          'button',
          {
            type: 'button',
            className: 'pill-btn pill-btn-cream-outline',
            onClick: () => onExploreTrack('marketing', 'projects')
          },
          'Explore Marketing ↓'
        )
      )
    )
  );
}

function ExecutiveBio({ profile }) {
  return React.createElement(
    'section',
    { className: 'bio-section', id: 'about', 'aria-labelledby': 'bio-heading' },
    React.createElement(
      'div',
      { className: 'container' },
      React.createElement(
        'div',
        { className: 'bio-grid' },
        React.createElement(
          'div',
          null,
          React.createElement('span', { className: 'eyebrow-badge is-cherry' }, 'About · Two Pillars'),
          React.createElement(
            'h2',
            { id: 'bio-heading', className: 'editorial-section-title' },
            profile.bioHeadlinePrefix,
            React.createElement('em', null, profile.bioHeadlineAccent),
            profile.bioHeadlineSuffix
          ),
          React.createElement(
            'div',
            { className: 'bio-copy' },
            profile.bioParagraphs.map((para, i) => React.createElement('p', { key: i }, para))
          ),
          React.createElement(
            'div',
            { className: 'pillars-grid', 'aria-label': 'Two focus pillars' },
            profile.pillars.map((pillar) =>
              React.createElement(
                'article',
                { key: pillar.kicker, className: 'pillar-card' },
                React.createElement('span', { className: 'pillar-kicker' }, pillar.kicker),
                React.createElement('h3', null, pillar.title),
                React.createElement('p', null, pillar.body)
              )
            )
          ),
          React.createElement(
            'div',
            { className: 'status-pill' },
            React.createElement('span', { className: 'status-dot', 'aria-hidden': 'true' }),
            React.createElement('span', null, profile.statusPill)
          )
        ),
        React.createElement(
          'div',
          { className: 'bio-right' },
          React.createElement(
            'div',
            { className: 'portrait-card' },
            React.createElement(
              'div',
              { className: 'portrait-photo-wrap' },
              React.createElement('img', {
                src: profile.portraitUrl,
                alt: 'Editorial desk workspace representing strategic partnership and marketing research'
              })
            )
          ),
          React.createElement(
            'div',
            { className: 'bio-meta-badges' },
            React.createElement(
              'div',
              { className: 'meta-badge-card' },
              React.createElement('strong', null, 'Based'),
              React.createElement('span', null, profile.basedText)
            ),
            React.createElement(
              'div',
              { className: 'meta-badge-card' },
              React.createElement('strong', null, 'Focus'),
              React.createElement('span', null, profile.focusText)
            )
          )
        )
      )
    )
  );
}

function ExpertiseHub({ areas, onExploreTrack, onNavigate }) {
  return React.createElement(
    'section',
    { className: 'expertise-section', id: 'expertise', 'aria-labelledby': 'expertise-heading' },
    React.createElement(
      'div',
      { className: 'container' },
      React.createElement(
        'div',
        { className: 'expertise-header' },
        React.createElement(
          'h2',
          { id: 'expertise-heading', className: 'expertise-title' },
          'Areas of ',
          React.createElement('em', null, 'Specialisation')
        ),
        React.createElement(
          'p',
          { className: 'expertise-subtitle' },
          'Four core areas across partnerships, marketing, lifecycle email, and AI governance—supported by front-line operations experience.'
        )
      ),
      React.createElement(
        'div',
        { className: 'expertise-grid' },
        areas.map((area) =>
          React.createElement(
            'article',
            { key: area.num, className: 'expertise-card' },
            React.createElement(
              'div',
              null,
              React.createElement('div', { className: 'expertise-num' }, area.num),
              React.createElement('h3', null, area.title),
              React.createElement('p', null, area.description)
            ),
            React.createElement(
              'button',
              {
                type: 'button',
                className: 'pill-btn',
                onClick: () => {
                  if (area.targetTrack) {
                    onExploreTrack(area.targetTrack, area.targetId);
                  } else {
                    onNavigate(area.targetId);
                  }
                }
              },
              area.ctaLabel
            )
          )
        )
      )
    )
  );
}

function ProjectsFilterHeader({ activeTrack, onSelectTrack, counts }) {
  const filters = [
    { id: 'all', label: 'All', count: counts.all },
    { id: 'partnerships', label: 'Partnerships', count: counts.partnerships },
    { id: 'marketing', label: 'Marketing', count: counts.marketing }
  ];

  return React.createElement(
    'div',
    { className: 'projects-header-band' },
    React.createElement(
      'div',
      { className: 'container' },
      React.createElement(
        'div',
        { className: 'projects-header-row' },
        React.createElement(
          'div',
          null,
          React.createElement('span', { className: 'eyebrow-badge is-cherry' }, 'Selected Work · Two Tracks'),
          React.createElement(
            'h2',
            { id: 'projects-heading', className: 'editorial-section-title' },
            'Partnerships & ',
            React.createElement('em', null, 'Marketing Projects')
          ),
          React.createElement(
            'p',
            { className: 'projects-intro-text' },
            'Filter between Track A (Strategic Partnerships, capability frameworks, and interactive prototypes) and Track B (Marketing Teardowns and "If I Led Marketing For..." strategies).'
          )
        ),
        React.createElement(
          'div',
          { className: 'filter-bar', role: 'group', 'aria-label': 'Filter projects by track' },
          filters.map((f) =>
            React.createElement(
              'button',
              {
                key: f.id,
                type: 'button',
                className: 'filter-pill' + (activeTrack === f.id ? ' is-active' : ''),
                'aria-pressed': activeTrack === f.id ? 'true' : 'false',
                onClick: () => onSelectTrack(f.id)
              },
              f.label,
              React.createElement('span', { className: 'filter-count' }, '(' + f.count + ')')
            )
          )
        )
      )
    )
  );
}

function CaseStudyBand({ project, onOpenModal, selectedEmailId, onSelectEmail }) {
  const renderMockup = () => {
    if (project.mockupType === 'browser') return React.createElement(BrowserMockup, null);
    if (project.mockupType === 'dual-phones') return React.createElement(DualPhonesMockup, null);
    if (project.mockupType === 'tablet') return React.createElement(TabletMockup, null);
    if (project.mockupType === 'ecosystem') return React.createElement(EcosystemMockup, null);
    if (project.mockupType === 'partnership-formula') {
      return React.createElement(PartnershipEquationCard, {
        equation: project.partnershipEquation,
        inline: false
      });
    }
    if (project.mockupType === 'teardown-card') {
      return React.createElement(TeardownPreviewCard, { teardown: project.teardown });
    }
    if (project.mockupType === 'sample-email' && project.marketingStrategy) {
      return React.createElement(SampleEmailMockup, {
        projectId: project.id,
        emails: project.marketingStrategy.emailSequence,
        activeEmailId: selectedEmailId,
        onSelectEmail
      });
    }
    return React.createElement(EcosystemMockup, null);
  };

  return React.createElement(
    'section',
    {
      className:
        'case-study-band ' +
        project.bgClass +
        (project.isPlaceholder ? ' is-placeholder-band' : ''),
      id: project.id,
      'aria-labelledby': project.id + '-title'
    },
    React.createElement(
      'div',
      { className: 'container' },
      React.createElement(
        'div',
        { className: 'case-grid' + (project.reversed ? ' is-reversed' : '') },
        React.createElement(
          'div',
          { className: 'case-content' },
          React.createElement('span', { className: 'eyebrow-badge ' + project.badgeClass }, project.badge),
          React.createElement(
            'h3',
            { id: project.id + '-title', className: 'case-title' },
            project.titlePrefix,
            React.createElement('em', null, project.titleAccent)
          ),
          React.createElement('p', { className: 'case-context' }, project.context),
          project.partnershipEquation && project.mockupType !== 'partnership-formula'
            ? React.createElement(PartnershipEquationCard, {
                equation: project.partnershipEquation,
                inline: true
              })
            : null,
          React.createElement(
            'ul',
            { className: 'case-highlights' },
            project.highlights.map((item, idx) => React.createElement('li', { key: idx }, item))
          ),
          React.createElement(
            'div',
            { className: 'case-actions' },
            project.primaryUrl
              ? React.createElement(
                  'a',
                  {
                    href: project.primaryUrl,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'pill-btn pill-btn-cherry'
                  },
                  project.primaryLabel
                )
              : null,
            React.createElement(
              'button',
              {
                type: 'button',
                className: 'pill-btn' + (!project.primaryUrl ? ' pill-btn-cherry' : ''),
                onClick: () => onOpenModal(project)
              },
              project.secondaryLabel
            )
          )
        ),
        React.createElement(
          'div',
          { className: 'case-visual' },
          renderMockup()
        )
      )
    )
  );
}

function WhereTheyMeetSection({ items, onJumpToSpotifyUber }) {
  return React.createElement(
    'section',
    { className: 'meet-section', id: 'where-they-meet', 'aria-labelledby': 'where-they-meet-heading' },
    React.createElement(
      'div',
      { className: 'container' },
      React.createElement(
        'div',
        { className: 'meet-header' },
        React.createElement(
          'div',
          null,
          React.createElement('span', { className: 'eyebrow-badge is-cherry' }, 'The Overlap'),
          React.createElement(
            'h2',
            { id: 'where-they-meet-heading', className: 'editorial-section-title' },
            'Where Partnerships & ',
            React.createElement('em', null, 'Marketing Meet')
          )
        ),
        React.createElement(
          'p',
          { className: 'projects-intro-text' },
          'A partnership without marketing stays hidden in a press release. Marketing without strong partners pays full price for every new customer.'
        )
      ),
      React.createElement(
        'div',
        { className: 'meet-grid' },
        items.map((item) =>
          React.createElement(
            'article',
            { key: item.num, className: 'meet-card' },
            React.createElement(
              'div',
              null,
              React.createElement('div', { className: 'meet-num' }, item.num),
              React.createElement('h3', null, item.title),
              React.createElement('p', null, item.description)
            ),
            React.createElement('span', { className: 'eyebrow-badge is-mustard' }, item.exampleTag)
          )
        )
      ),
      React.createElement(
        'div',
        { className: 'meet-link-banner' },
        React.createElement(
          'div',
          { className: 'meet-link-copy' },
          React.createElement('strong', null, 'See this overlap in practice: Spotify × Uber'),
          React.createElement(
            'p',
            null,
            'My Spotify × Uber teardown looks directly at how an integration launch paired co-branded marketing buzz with real onboarding and lifecycle retention trade-offs.'
          )
        ),
        React.createElement(
          'button',
          {
            type: 'button',
            className: 'pill-btn pill-btn-cherry',
            onClick: onJumpToSpotifyUber
          },
          'Go to Spotify × Uber Case Study →'
        )
      )
    )
  );
}

function InteractiveBuildsSection({ builds }) {
  return React.createElement(
    'section',
    { className: 'builds-section', id: 'interactive-builds', 'aria-labelledby': 'builds-heading' },
    React.createElement(
      'div',
      { className: 'container' },
      React.createElement(
        'div',
        { className: 'builds-header' },
        React.createElement('span', { className: 'eyebrow-badge is-cherry' }, 'Playable Prototypes'),
        React.createElement(
          'h2',
          { id: 'builds-heading', className: 'editorial-section-title' },
          'Games & ',
          React.createElement('em', null, 'Interactive Builds')
        ),
        React.createElement(
          'p',
          { className: 'projects-intro-text' },
          'Hands-on web games and interactive tools built to make complex ideas easy to test. Each card uses a reusable template in src/data/projects.ts (title, description, tech used, Play link).'
        )
      ),
      React.createElement(
        'div',
        { className: 'builds-grid' },
        builds.map((build) =>
          React.createElement(
            'article',
            {
              key: build.id,
              className: 'build-card' + (build.isPlaceholder ? ' is-placeholder' : '')
            },
            React.createElement(
              'div',
              null,
              React.createElement(
                'span',
                { className: 'eyebrow-badge ' + (build.isPlaceholder ? 'is-mustard' : 'is-sage') },
                build.statusTag
              ),
              React.createElement('h3', null, build.title),
              React.createElement('p', null, build.description),
              React.createElement(
                'div',
                { className: 'build-tech-row', 'aria-label': 'Technologies used' },
                build.techUsed.map((tech) =>
                  React.createElement('span', { key: tech, className: 'build-tech-pill' }, tech)
                )
              )
            ),
            build.playUrl
              ? React.createElement(
                  'a',
                  {
                    href: build.playUrl,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'pill-btn pill-btn-cherry',
                    style: { alignSelf: 'flex-start' }
                  },
                  build.playLabel
                )
              : React.createElement(
                  'span',
                  {
                    className: 'pill-btn is-disabled',
                    style: { alignSelf: 'flex-start' },
                    'aria-disabled': 'true'
                  },
                  build.playLabel
                )
          )
        )
      )
    )
  );
}

function SkillsAndCertifications({ partnershipsOps, marketing, technical, certs }) {
  return React.createElement(
    'section',
    { className: 'credentials-section', id: 'credentials', 'aria-labelledby': 'credentials-heading' },
    React.createElement(
      'div',
      { className: 'container' },
      React.createElement(
        'div',
        { className: 'credentials-header' },
        React.createElement('span', { className: 'eyebrow-badge is-mustard' }, 'Capabilities & Credentials'),
        React.createElement(
          'h2',
          { id: 'credentials-heading', className: 'editorial-section-title' },
          'Skills, Tooling & ',
          React.createElement('em', null, 'Credentials')
        )
      ),
      React.createElement(
        'div',
        { className: 'skills-three-col' },
        React.createElement(
          'article',
          { className: 'editorial-card' },
          React.createElement('span', { className: 'eyebrow-badge is-cherry' }, 'Pillar A · Supporting Ops'),
          React.createElement('h3', null, 'Partnerships & Operations'),
          React.createElement(
            'div',
            { className: 'skill-pills-wrap' },
            partnershipsOps.map((s) => React.createElement('span', { key: s, className: 'skill-pill' }, s))
          )
        ),
        React.createElement(
          'article',
          { className: 'editorial-card' },
          React.createElement('span', { className: 'eyebrow-badge is-lavender' }, 'Pillar B · Growth'),
          React.createElement('h3', null, 'Marketing & Lifecycle'),
          React.createElement(
            'div',
            { className: 'skill-pills-wrap' },
            marketing.map((m) => React.createElement('span', { key: m, className: 'skill-pill' }, m))
          )
        ),
        React.createElement(
          'article',
          { className: 'editorial-card' },
          React.createElement('span', { className: 'eyebrow-badge is-sage' }, 'Tools & Learning'),
          React.createElement('h3', null, 'Analytics & Technical'),
          React.createElement(
            'div',
            { className: 'skill-pills-wrap' },
            technical.map((t) =>
              React.createElement(
                'span',
                { key: t.label, className: 'skill-pill' + (t.learning ? ' is-learning' : '') },
                t.label
              )
            )
          )
        )
      ),
      React.createElement(
        'div',
        { className: 'certs-grid' },
        certs.map((c) =>
          React.createElement(
            'article',
            { key: c.title, className: 'cert-card' },
            React.createElement(
              'div',
              null,
              React.createElement('div', { className: 'cert-issuer' }, c.issuer),
              React.createElement('h4', null, c.title),
              React.createElement('p', null, c.summary)
            ),
            c.verifyUrl
              ? React.createElement(
                  'a',
                  {
                    href: c.verifyUrl,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'cert-verify'
                  },
                  'Verify Credential (' + c.credentialId + ') ↗'
                )
              : null
          )
        )
      )
    )
  );
}

function ContactFooter({ profile }) {
  return React.createElement(
    'footer',
    { className: 'contact-footer', id: 'contact', role: 'contentinfo' },
    React.createElement(
      'div',
      { className: 'container' },
      React.createElement(
        'div',
        { className: 'contact-grid' },
        React.createElement(
          'div',
          null,
          React.createElement(
            'h2',
            { className: 'contact-title' },
            "Let's connect and ",
            React.createElement('em', null, 'build together.')
          ),
          React.createElement(
            'p',
            { className: 'contact-subtext' },
            'Open to early-career opportunities in Strategic Partnerships, Marketing Strategy, and Lifecycle Marketing (Stirling, Central Scotland & Hybrid/Remote UK).'
          )
        ),
        React.createElement(
          'div',
          { className: 'contact-links-box' },
          React.createElement(
            'a',
            { href: 'mailto:' + profile.email, className: 'contact-pill-row' },
            React.createElement('span', { className: 'contact-pill-label' }, 'Email'),
            React.createElement('span', { className: 'contact-pill-val' }, profile.email)
          ),
          React.createElement(
            'a',
            {
              href: profile.linkedInUrl,
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'contact-pill-row'
            },
            React.createElement('span', { className: 'contact-pill-label' }, 'LinkedIn'),
            React.createElement('span', { className: 'contact-pill-val' }, profile.linkedInLabel + ' ↗')
          ),
          React.createElement(
            'div',
            { className: 'contact-pill-row' },
            React.createElement('span', { className: 'contact-pill-label' }, 'Location'),
            React.createElement('span', { className: 'contact-pill-val' }, profile.location)
          )
        )
      ),
      React.createElement(
        'div',
        { className: 'footer-bottom' },
        React.createElement('span', null, profile.copyright),
        React.createElement(
          'a',
          {
            href: profile.cvUrl,
            download: 'Ritul-Sawant-CV.pdf',
            style: { textDecoration: 'underline', fontWeight: 600 }
          },
          'Download CV (PDF) ↓'
        )
      )
    )
  );
}

function DetailModal({ project, onClose, selectedEmailId, onSelectEmail }) {
  if (!project) return null;
  const modalData = project.modal;
  const ms = project.marketingStrategy;
  const td = project.teardown;

  return React.createElement(
    'div',
    {
      className: 'modal-backdrop',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-labelledby': 'modal-heading',
      onClick: onClose
    },
    React.createElement(
      'div',
      { className: 'modal-panel', onClick: (e) => e.stopPropagation() },
      React.createElement(
        'div',
        { className: 'modal-top' },
        React.createElement('span', { className: 'eyebrow-badge is-cherry' }, modalData.kicker),
        React.createElement(
          'button',
          {
            type: 'button',
            className: 'pill-btn',
            style: { padding: '7px 14px', fontSize: '0.68rem' },
            onClick: onClose
          },
          'Close ✕'
        )
      ),
      React.createElement('h3', { id: 'modal-heading' }, modalData.title),
      modalData.notice
        ? React.createElement('div', { className: 'modal-notice' }, modalData.notice)
        : null,
      React.createElement('p', { style: { fontSize: '0.96rem', lineHeight: 1.65 } }, modalData.overview),

      // Standard modal sections (Track A partnership projects)
      (modalData.sections || []).map((sec) =>
        React.createElement(
          'div',
          { key: sec.heading, className: 'modal-block' },
          React.createElement('h4', null, sec.heading),
          sec.body ? React.createElement('p', null, sec.body) : null,
          sec.bullets
            ? React.createElement(
                'ul',
                null,
                sec.bullets.map((b, i) => React.createElement('li', { key: i }, b))
              )
            : null
        )
      ),

      // Track B1 Marketing Teardown structured view
      td
        ? React.createElement(
            React.Fragment,
            null,
            React.createElement(
              'div',
              { className: 'modal-block' },
              React.createElement('h4', null, '1. Audience & Positioning'),
              React.createElement('p', null, td.audienceAndPositioning)
            ),
            React.createElement(
              'div',
              { className: 'modal-block' },
              React.createElement('h4', null, '2. Marketing Concepts Used'),
              React.createElement(
                'div',
                { className: 'concept-chips' },
                td.conceptsUsed.map((c) => React.createElement('span', { key: c, className: 'concept-chip' }, c))
              )
            ),
            React.createElement(
              'div',
              { className: 'modal-block' },
              React.createElement('h4', null, '3. Channels & Tactics'),
              React.createElement(
                'ul',
                null,
                td.channelsAndTactics.map((ch, i) => React.createElement('li', { key: i }, ch))
              )
            ),
            React.createElement(
              'div',
              { className: 'modal-block' },
              React.createElement('h4', null, '4. What Works & What Does Not'),
              React.createElement(
                'ul',
                null,
                React.createElement('li', null, 'Works: ' + td.whatWorks),
                React.createElement('li', null, 'Does not work: ' + td.whatDoesnt)
              )
            ),
            React.createElement(
              'div',
              { className: 'modal-block' },
              React.createElement('h4', null, '5. What I Would Test'),
              React.createElement('p', null, td.whatIdTest)
            )
          )
        : null,

      // Track B2 "If I Led Marketing For..." 7-Part Blueprint
      ms
        ? React.createElement(
            React.Fragment,
            null,
            React.createElement(
              'div',
              { className: 'modal-block' },
              React.createElement('h4', null, '1. Brand Snapshot & Opportunity'),
              React.createElement('p', null, ms.brandSnapshotAndOpportunity)
            ),
            React.createElement(
              'div',
              { className: 'modal-block' },
              React.createElement('h4', null, '2. Target Personas'),
              React.createElement(
                'ul',
                null,
                ms.targetPersonas.map((p, i) => React.createElement('li', { key: i }, p))
              )
            ),
            React.createElement(
              'div',
              { className: 'modal-block' },
              React.createElement('h4', null, '3. Positioning & Key Messages'),
              React.createElement(
                'ul',
                null,
                ms.positioningAndKeyMessages.map((m, i) => React.createElement('li', { key: i }, m))
              )
            ),
            React.createElement(
              'div',
              { className: 'modal-block' },
              React.createElement('h4', null, '4. Campaign Concept, Channel Plan & 90-Day Timeline'),
              React.createElement('p', { style: { marginBottom: '10px' } }, ms.campaignConcept),
              React.createElement(
                'ul',
                { style: { marginBottom: '12px' } },
                ms.channelPlan.map((ch, i) => React.createElement('li', { key: i }, ch))
              ),
              React.createElement(
                'div',
                { className: 'strategy-timeline' },
                ms.ninetyDayTimeline.map((step) =>
                  React.createElement(
                    'div',
                    { key: step.phase, className: 'timeline-card' },
                    React.createElement('strong', null, step.phase),
                    React.createElement('p', null, step.focus)
                  )
                )
              )
            ),
            React.createElement(
              'div',
              { className: 'modal-block' },
              React.createElement('h4', null, '5. Email / CRM Sequence (Welcome, Nurture, Re-engagement)'),
              React.createElement(SampleEmailMockup, {
                projectId: project.id,
                emails: ms.emailSequence,
                activeEmailId: selectedEmailId,
                onSelectEmail
              })
            ),
            React.createElement(
              'div',
              { className: 'modal-block' },
              React.createElement('h4', null, '6. KPIs & A/B Test Plan'),
              React.createElement(
                'div',
                { className: 'strategy-kpi-grid', style: { marginBottom: '12px' } },
                ms.kpis.map((k) =>
                  React.createElement(
                    'div',
                    { key: k.metric, className: 'kpi-card' },
                    React.createElement('strong', null, k.metric),
                    React.createElement('span', null, k.role)
                  )
                )
              ),
              React.createElement(
                'ul',
                null,
                ms.abTestPlan.map((test, i) => React.createElement('li', { key: i }, test))
              )
            ),
            React.createElement(
              'div',
              { className: 'modal-block' },
              React.createElement('h4', null, '7. Risks & Assumptions'),
              React.createElement(
                'ul',
                null,
                ms.risksAndAssumptions.map((r, i) => React.createElement('li', { key: i }, r))
              )
            )
          )
        : null
    )
  );
}

// --- 5. Main App Container (All hooks at top level for deterministic rendering) ---
function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [activeTrack, setActiveTrack] = React.useState('all');
  const [activeModalProject, setActiveModalProject] = React.useState(null);
  const [selectedEmails, setSelectedEmails] = React.useState({});

  React.useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveModalProject(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const hashId = (window.location.hash || '').replace(/^#\/?/, '');
    if (hashId) {
      requestAnimationFrame(() => {
        const target = document.getElementById(hashId);
        if (target) target.scrollIntoView({ behavior: 'auto' });
      });
    }

    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = (sectionId) => {
    if (sectionId) {
      window.location.hash = '#' + sectionId;
      requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.location.hash = '#/';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleExploreTrack = (track, sectionId) => {
    setActiveTrack(track);
    handleNavigate(sectionId || 'projects');
  };

  const handleSelectEmail = (projectId, emailId) => {
    setSelectedEmails((prev) => ({ ...prev, [projectId]: emailId }));
  };

  const handleJumpToSpotifyUber = () => {
    if (activeTrack === 'marketing') {
      setActiveTrack('all');
    }
    handleNavigate('project-ecosystem-integration');
  };

  const counts = {
    all: projects.length,
    partnerships: projects.filter((p) => p.track === 'partnerships').length,
    marketing: projects.filter((p) => p.track === 'marketing').length
  };

  const visibleProjects =
    activeTrack === 'all'
      ? projects
      : projects.filter((p) => p.track === activeTrack);

  const partnershipProjects = visibleProjects.filter((p) => p.track === 'partnerships');
  const marketingProjects = visibleProjects.filter((p) => p.track === 'marketing');

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(Header, {
      menuOpen,
      onToggleMenu: setMenuOpen,
      onNavigate: handleNavigate
    }),
    React.createElement(
      'main',
      { id: 'main-content', role: 'main' },
      React.createElement(HeroCover, {
        profile: portfolioData.profile,
        onExploreTrack: handleExploreTrack
      }),
      React.createElement(ExecutiveBio, {
        profile: portfolioData.profile
      }),
      React.createElement(ExpertiseHub, {
        areas: portfolioData.expertiseAreas,
        onExploreTrack: handleExploreTrack,
        onNavigate: handleNavigate
      }),
      React.createElement(
        'section',
        { id: 'projects', 'aria-labelledby': 'projects-heading' },
        React.createElement(ProjectsFilterHeader, {
          activeTrack,
          onSelectTrack: setActiveTrack,
          counts
        }),
        partnershipProjects.length > 0
          ? React.createElement(
              React.Fragment,
              null,
              React.createElement(
                'div',
                { className: 'track-subhead-band' },
                React.createElement(
                  'div',
                  { className: 'container track-subhead-inner' },
                  React.createElement(
                    'div',
                    { className: 'track-subhead-title' },
                    'Track A · ',
                    React.createElement('em', null, 'Strategic Partnerships')
                  ),
                  React.createElement(
                    'span',
                    { className: 'track-subhead-note' },
                    'How two companies combine capabilities to create a better outcome.'
                  )
                )
              ),
              partnershipProjects.map((proj) =>
                React.createElement(CaseStudyBand, {
                  key: proj.id,
                  project: proj,
                  onOpenModal: setActiveModalProject,
                  selectedEmailId: selectedEmails[proj.id] || 'welcome',
                  onSelectEmail: handleSelectEmail
                })
              )
            )
          : null,
        marketingProjects.length > 0
          ? React.createElement(
              React.Fragment,
              null,
              React.createElement(
                'div',
                { className: 'track-subhead-band' },
                React.createElement(
                  'div',
                  { className: 'container track-subhead-inner' },
                  React.createElement(
                    'div',
                    { className: 'track-subhead-title' },
                    'Track B · ',
                    React.createElement('em', null, 'Marketing Strategy')
                  ),
                  React.createElement(
                    'span',
                    { className: 'track-subhead-note' },
                    'B1 Marketing Teardowns + B2 "If I Led Marketing For..." strategies with live sample emails.'
                  )
                )
              ),
              marketingProjects.map((proj) =>
                React.createElement(CaseStudyBand, {
                  key: proj.id,
                  project: proj,
                  onOpenModal: setActiveModalProject,
                  selectedEmailId: selectedEmails[proj.id] || 'welcome',
                  onSelectEmail: handleSelectEmail
                })
              )
            )
          : null
      ),
      React.createElement(WhereTheyMeetSection, {
        items: whereTheyMeetItems,
        onJumpToSpotifyUber: handleJumpToSpotifyUber
      }),
      React.createElement(InteractiveBuildsSection, {
        builds: interactiveBuilds
      }),
      React.createElement(SkillsAndCertifications, {
        partnershipsOps: portfolioData.skillsPartnershipsOps,
        marketing: portfolioData.skillsMarketing,
        technical: portfolioData.skillsTechnical,
        certs: portfolioData.certifications
      })
    ),
    React.createElement(ContactFooter, {
      profile: portfolioData.profile
    }),
    React.createElement(DetailModal, {
      project: activeModalProject,
      onClose: () => setActiveModalProject(null),
      selectedEmailId: activeModalProject ? selectedEmails[activeModalProject.id] || 'welcome' : 'welcome',
      onSelectEmail: handleSelectEmail
    })
  );
}

// --- 6. Mount ---
function mount() {
  rootElement = document.getElementById('root');
  if (!rootElement) return;
  rootComponentFn = App;
  performRender();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mount);
} else {
  mount();
}
