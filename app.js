/**
 * Ritul Sawant — Retro-Editorial Portfolio
 * Focus: Economics, Strategic Partnerships, Operations & AI Governance
 * Standalone Client Application
 */

// --- 1. Minimal React-Compatible Runtime (with SVG namespace support) ---
const React = (() => {
  let currentComponent = null;
  let hookIndex = 0;

  function useState(initialValue) {
    const component = currentComponent;
    const index = hookIndex++;
    if (!component.hooks[index]) {
      component.hooks[index] = {
        state: typeof initialValue === 'function' ? initialValue() : initialValue,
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
        children: children.flat().filter(c => c !== null && c !== undefined && c !== false),
      },
    };
  }

  return {
    useState,
    useEffect,
    createElement,
    Fragment: 'Fragment',
    _setCurrentComponent: (c) => { currentComponent = c; hookIndex = 0; },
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

  rootInstance.effects.forEach(eff => {
    const cleanup = eff.callback();
    rootInstance.hooks[eff.index] = {
      deps: eff.deps,
      cleanup: typeof cleanup === 'function' ? cleanup : null,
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
    (vnode.props.children || []).forEach(child => {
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
    Object.keys(vnode.props).forEach(key => {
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

    (vnode.props.children || []).forEach(child => {
      const childNode = renderVNode(child);
      if (childNode) el.appendChild(childNode);
    });
  }

  return el;
}

// --- 2. Portfolio Content (Economics, Strategic Partnerships, Operations & AI Governance) ---
const portfolioData = {
  profile: {
    name: 'Ritul Sawant',
    heroTags: [
      'STRATEGIC PARTNERSHIPS',
      'BUSINESS OPERATIONS',
      'COMMERCIAL ANALYSIS',
      'AI GOVERNANCE'
    ],
    heroSubtitle:
      'Economics, strategic partnerships, and operational research based in Stirling, Scotland.',
    bioHeadlinePrefix: 'Connecting ',
    bioHeadlineAccent: 'quantitative analysis',
    bioHeadlineSuffix: ' with front-line operations.',
    bioParagraphs: [
      'My academic foundation combines a BA (Hons) in Economics from Parvatibai Chowgule College with an MSc in Sports Management from the University of Stirling—building quantitative rigour alongside strategic governance and stakeholder coordination.',
      'In front-line operational leadership as a Store Manager at Domino’s, I led high-pressure shifts of up to 15 colleagues, maintained daily audit trails and cash reconciliation controls, and resolved real-time customer escalations.',
      'Today, my independent research focuses on how modern organisations evaluate capability fit, design bounded commercial pilots, streamline complex customer journeys through interactive prototypes, and govern emerging AI systems responsibly.'
    ],
    statusPill: 'Seeking Roles in Strategic Partnerships & Partner Operations',
    portraitUrl: 'public/assets/about-editorial.jpg?v=20',
    basedText: 'Stirling, Scotland (Hybrid/Remote Central Scotland)',
    focusText: 'Partner Fit & Commercial Pilots',
    email: 'ritul.sawant11@gmail.com',
    linkedInUrl: 'https://www.linkedin.com/in/ritulsawant',
    linkedInLabel: 'linkedin.com/in/ritulsawant',
    location: 'Stirling, Scotland, UK',
    cvUrl: '/ritul-sawant-cv.pdf',
    copyright: '© 2026 Ritul Sawant · Independent Research & Strategic Operations'
  },

  expertiseAreas: [
    {
      num: '01',
      title: 'Strategic Partnership Frameworks',
      description: 'Empirical capability fit scoring, build-vs-partner trade-offs, and structured 6-month commercial pilot design.',
      targetId: 'project-partnership-lab'
    },
    {
      num: '02',
      title: 'Operations & Process Optimization',
      description: 'Translating multi-stage customer procedures into structured decision trees, audit trails, and escalation-ready checklists.',
      targetId: 'project-decision-engine'
    },
    {
      num: '03',
      title: 'Interactive Web Apps & Prototypes',
      description: 'Accessible React, TypeScript, and Vite front-end prototypes replacing static guides with interactive workflows.',
      targetId: 'project-learning-storybook'
    },
    {
      num: '04',
      title: 'AI Governance & Technology Policy',
      description: 'Algorithmic accountability, ecosystem API dependencies, and executive risk frameworks informed by Oxford & Michigan coursework.',
      targetId: 'project-ecosystem-integration'
    }
  ],

  projects: [
    {
      id: 'project-partnership-lab',
      bgClass: 'bg-cream',
      badgeClass: 'is-cherry',
      badge: 'RESEARCH PLATFORM · STRATEGIC PARTNERSHIPS',
      titlePrefix: 'Partnership Lab: Strategic Capability & ',
      titleAccent: 'Commercial Pilot Evaluation',
      context:
        'Designed an empirical evaluation framework to eliminate vague corporate partnership rhetoric and rigorously assess capability fit, build-vs-partner trade-offs, and commercial pilot economics.',
      highlights: [
        '7-step empirical partner assessment methodology.',
        'Multi-criteria scoring matrix and capability mapping.',
        '6-month commercial trial blueprint and onboarding economics.'
      ],
      primaryLabel: 'Visit Platform ↗',
      primaryUrl: 'https://partnership-lab.vercel.app/#/',
      secondaryLabel: 'View Methodology',
      mockupType: 'browser',
      modal: {
        kicker: 'METHODOLOGY · PARTNERSHIP LAB',
        title: '7-Step Empirical Partner Assessment Framework',
        overview:
          'Partnership Lab separates commercial substance from press-release hype by evaluating every proposed alliance through repeatable economic, operational, and governance criteria.',
        sections: [
          {
            heading: 'Scoring Dimensions',
            bullets: [
              'Audience & Distribution Overlap — verifying where customers naturally encounter the joint offer.',
              'Build-vs-Partner Economics — comparing internal engineering timelines against partner integration costs.',
              'Governance & Operational Readiness — data consent clarity, SLA ownership, and exit terms.'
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
      id: 'project-decision-engine',
      bgClass: 'bg-lavender',
      badgeClass: 'is-mustard',
      badge: 'INTERACTIVE APPLICATION · REACT & TYPESCRIPT',
      titlePrefix: 'Front-Line Guidance & ',
      titleAccent: 'Customer Journey Decision Engine',
      context:
        'Created accessible prototype web applications to streamline complex procedural preparation, guide users through multi-stage decision trees, and reduce customer escalation times.',
      highlights: [
        'Built using React, TypeScript, and Vite.',
        '3-stage interactive guidance engine (Situation → Evaluation → Action Plan).',
        'Print-ready checklist generator for enquiry preparation.'
      ],
      primaryLabel: 'Launch Prototype ↗',
      primaryUrl: '/pension-steps/',
      secondaryLabel: 'Read System Architecture',
      mockupType: 'dual-phones',
      reversed: true,
      modal: {
        kicker: 'SYSTEM ARCHITECTURE · DECISION ENGINE',
        title: '3-Stage Guided Preparation Architecture',
        overview:
          'Designed to turn multi-step administrative enquiries into a calm, self-paced preparation flow so customers arrive with the right documents and questions on the first contact.',
        sections: [
          {
            heading: 'State & Flow Architecture',
            bullets: [
              'Stage 1 (Situation): Structured intake filtering user intent without exposing overwhelming forms.',
              'Stage 2 (Evaluation): Rule-driven branching logic surfacing required documents and common edge cases.',
              'Stage 3 (Action Plan): Dynamic print-ready checklist with dedicated print CSS rules and local state persistence.'
            ]
          },
          {
            heading: 'Operational Impact Focus',
            bullets: [
              'Reduces repeat back-and-forth by highlighting missing references before outreach.',
              'Zero backend data collection—runs entirely client-side for privacy by design.'
            ]
          }
        ]
      }
    },
    {
      id: 'project-learning-storybook',
      bgClass: 'bg-sage',
      badgeClass: 'is-cherry',
      badge: 'EDUCATIONAL PROTOTYPE · GAMIFIED UX',
      titlePrefix: 'Branching Scenario & ',
      titleAccent: 'Process Education Prototype',
      context:
        'Replaced dense, jargon-filled procedural booklets with an engaging, interactive narrative engine featuring zero timers, unpunished retries, and document inspection.',
      highlights: [
        'Accessible front-end design meeting WCAG 2.2 standards.',
        'Interactive document inspection engine and simulated user journeys.',
        'Branching decision architecture with constructive feedback loops.'
      ],
      primaryLabel: 'Play Prototype ↗',
      primaryUrl: '/pension-quest/',
      secondaryLabel: 'View Design Rationale',
      mockupType: 'tablet',
      modal: {
        kicker: 'DESIGN RATIONALE · LEARNING STORYBOOK',
        title: 'Low-Anxiety Scenario Design & WCAG 2.2 Accessibility',
        overview:
          'Traditional procedural guides fail because readers skim static walls of text. This prototype applies narrative branching and interactive document inspection to build practical confidence.',
        sections: [
          {
            heading: 'Core UX Principles',
            bullets: [
              'Zero countdown timers and free retries remove anxiety so learners explore trade-offs honestly.',
              'Interactive document inspector highlights key fields in context instead of abstract glossary definitions.',
              'Keyboard-navigable controls, visible focus rings, and clear contrast throughout.'
            ]
          }
        ]
      }
    },
    {
      id: 'project-ecosystem-integration',
      bgClass: 'bg-blush',
      badgeClass: 'is-lavender',
      badge: 'COMMERCIAL CASE STUDY · API INTEGRATION',
      titlePrefix: 'Embedded Experience & ',
      titleAccent: 'Cross-Platform Value Mechanics',
      context:
        'Strategic review of the Spotify × Uber embedded integration—examining how API-linked product experiences build differentiated utility, shared brand equity, and manage technical partner dependencies.',
      highlights: [
        'API entitlement structures across premium subscription tiers.',
        'Onboarding friction analysis from account linking to in-ride playback.',
        'Mutual dependency trade-offs, hardware constraints, and lifecycle governance.'
      ],
      primaryLabel: null,
      primaryUrl: null,
      secondaryLabel: 'Read Integration Analysis',
      mockupType: 'ecosystem',
      reversed: true,
      modal: {
        kicker: 'COMMERCIAL ANALYSIS · SPOTIFY × UBER',
        title: 'Embedded API Partnerships & Dependency Trade-Offs',
        overview:
          'An independent analytical teardown examining why embedded cross-platform integrations delight users on launch—and what operational conditions determine whether they endure.',
        sections: [
          {
            heading: 'Value Exchange & Friction Map',
            bullets: [
              'Spotify gained high-intent contextual discovery and a tangible perk reinforcing Premium retention.',
              'Uber differentiated rider experience without building an in-house media catalogue.',
              'Friction points: multi-step OAuth account linking, driver hardware/AUX variability, and maintenance cost across two independent release cycles.'
            ]
          },
          {
            heading: 'Strategic Takeaways for Partner Operations',
            bullets: [
              'Define minimum viable reliability standards across third-party environments before scaling.',
              'Align sunsetting and API-versioning governance upfront so partner deprecation protects brand trust.'
            ]
          }
        ]
      }
    }
  ],

  skillsStrategic: [
    'Partner Fit Evaluation',
    'Build-vs-Partner Economics',
    'Customer Journey Mapping',
    'Operational Audit Trails',
    'Stakeholder Management',
    'Team Supervision'
  ],

  skillsTechnical: [
    'Microsoft Excel (Advanced modeling, VLOOKUP/XLOOKUP)',
    'React & TypeScript fundamentals',
    'APIs & System Integration concepts',
    'Vercel',
    'Git'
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

// --- 3. Layered Device Mockup Components ---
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
          'Identify enquiry type & operational context'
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
        React.createElement('div', { className: 'story-heading' }, 'Chapter 02: Evaluating Your Options'),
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
      React.createElement('span', { className: 'eco-card-head' }, 'VALUE-EXCHANGE & RISKS'),
      React.createElement('h4', null, 'Partner Dependency Map'),
      React.createElement('div', { className: 'eco-tradeoff-tag' }, 'Differentiated Rider Utility'),
      React.createElement('div', { className: 'eco-tradeoff-tag' }, 'Shared Premium Brand Equity'),
      React.createElement('div', { className: 'eco-tradeoff-tag' }, 'Risk: Hardware & API Drift'),
      React.createElement('div', { className: 'eco-tradeoff-tag' }, 'Mitigation: Bounded Lifecycle SLAs')
    )
  );
}

// --- 4. Page Sections ---
function Header({ onNavigate }) {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Expertise', id: 'expertise' },
    { label: 'Projects', id: 'projects' },
    { label: 'Credentials', id: 'credentials' },
    { label: 'Contact', id: 'contact' }
  ];

  const handleClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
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
              onClick: () => setMenuOpen(!menuOpen)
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

function HeroCover({ profile, onNavigate }) {
  return React.createElement(
    'section',
    { className: 'hero-cover', id: 'top', 'aria-labelledby': 'hero-title' },
    React.createElement(
      'div',
      { className: 'container hero-inner' },
      React.createElement('span', { className: 'hero-kicker-name' }, 'STIRLING, SCOTLAND · 2026 EDITION'),
      React.createElement(
        'h1',
        { id: 'hero-title', className: 'hero-display-title' },
        'RITUL SAWANT',
        React.createElement('span', { className: 'serif-italic' }, 'PORTFOLIO')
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
          'a',
          {
            href: '#projects',
            className: 'pill-btn pill-btn-cream',
            onClick: (e) => {
              e.preventDefault();
              onNavigate('projects');
            }
          },
          'Explore Case Studies ↓'
        ),
        React.createElement(
          'a',
          {
            href: '#contact',
            className: 'pill-btn pill-btn-cream-outline',
            onClick: (e) => {
              e.preventDefault();
              onNavigate('contact');
            }
          },
          'Get in Touch →'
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
          React.createElement('span', { className: 'eyebrow-badge is-cherry' }, 'Executive Bio'),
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
                alt: 'Editorial desk workspace representing strategic research and analysis'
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

function ExpertiseHub({ areas, onNavigate }) {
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
          'Four intersecting disciplines bridging empirical strategy, operational execution, and responsible technology.'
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
              'a',
              {
                href: '#' + area.targetId,
                className: 'pill-btn',
                onClick: (e) => {
                  e.preventDefault();
                  onNavigate(area.targetId);
                }
              },
              'Explore Projects →'
            )
          )
        )
      )
    )
  );
}

function CaseStudyBand({ project, onOpenModal }) {
  const renderMockup = () => {
    if (project.mockupType === 'browser') return React.createElement(BrowserMockup, null);
    if (project.mockupType === 'dual-phones') return React.createElement(DualPhonesMockup, null);
    if (project.mockupType === 'tablet') return React.createElement(TabletMockup, null);
    return React.createElement(EcosystemMockup, null);
  };

  return React.createElement(
    'section',
    { className: 'case-study-band ' + project.bgClass, id: project.id, 'aria-labelledby': project.id + '-title' },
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
            'h2',
            { id: project.id + '-title', className: 'case-title' },
            project.titlePrefix,
            React.createElement('em', null, project.titleAccent)
          ),
          React.createElement('p', { className: 'case-context' }, project.context),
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
                className: 'pill-btn',
                onClick: () => onOpenModal(project.modal)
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

function SkillsAndCertifications({ strategic, technical, certs }) {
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
          React.createElement('em', null, 'Executive Education')
        )
      ),
      React.createElement(
        'div',
        { className: 'skills-two-col' },
        React.createElement(
          'article',
          { className: 'editorial-card' },
          React.createElement('span', { className: 'eyebrow-badge is-cherry' }, 'Strategy & Operations'),
          React.createElement('h3', null, 'Strategic & Operational Analysis'),
          React.createElement(
            'div',
            { className: 'skill-pills-wrap' },
            strategic.map((s) => React.createElement('span', { key: s, className: 'skill-pill' }, s))
          )
        ),
        React.createElement(
          'article',
          { className: 'editorial-card' },
          React.createElement('span', { className: 'eyebrow-badge is-sage' }, 'Technical Stack'),
          React.createElement('h3', null, 'Technical & Data Tooling'),
          React.createElement(
            'div',
            { className: 'skill-pills-wrap' },
            technical.map((t) => React.createElement('span', { key: t, className: 'skill-pill' }, t))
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
            'Open for early-career opportunities in Strategic Partnerships, Partner Operations, and Operational Analysis (Central Scotland & Hybrid/Remote).'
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

function DetailModal({ modalData, onClose }) {
  if (!modalData) return null;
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
      React.createElement('p', { style: { fontSize: '0.96rem', lineHeight: 1.65 } }, modalData.overview),
      modalData.sections.map((sec) =>
        React.createElement(
          'div',
          { key: sec.heading, className: 'modal-block' },
          React.createElement('h4', null, sec.heading),
          React.createElement(
            'ul',
            null,
            sec.bullets.map((b, i) => React.createElement('li', { key: i }, b))
          )
        )
      )
    )
  );
}

// --- 5. Main App Container ---
function App() {
  const [activeModal, setActiveModal] = React.useState(null);

  React.useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = (sectionId) => {
    if (sectionId) {
      window.location.hash = '#' + sectionId;
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.location.hash = '#/';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(Header, { onNavigate: handleNavigate }),
    React.createElement(
      'main',
      { id: 'main-content', role: 'main' },
      React.createElement(HeroCover, {
        profile: portfolioData.profile,
        onNavigate: handleNavigate
      }),
      React.createElement(ExecutiveBio, {
        profile: portfolioData.profile
      }),
      React.createElement(ExpertiseHub, {
        areas: portfolioData.expertiseAreas,
        onNavigate: handleNavigate
      }),
      React.createElement(
        'div',
        { id: 'projects' },
        portfolioData.projects.map((proj) =>
          React.createElement(CaseStudyBand, {
            key: proj.id,
            project: proj,
            onOpenModal: setActiveModal
          })
        )
      ),
      React.createElement(SkillsAndCertifications, {
        strategic: portfolioData.skillsStrategic,
        technical: portfolioData.skillsTechnical,
        certs: portfolioData.certifications
      })
    ),
    React.createElement(ContactFooter, {
      profile: portfolioData.profile
    }),
    React.createElement(DetailModal, {
      modalData: activeModal,
      onClose: () => setActiveModal(null)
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
