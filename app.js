/**
 * Ritul Sawant — Personal Portfolio
 * Noir Burgundy Editorial Edition — Standalone Client Application
 */

// --- 1. Minimal React-Compatible Runtime (with full SVG namespace support) ---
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

  function useRef(initialValue) {
    const component = currentComponent;
    const index = hookIndex++;
    if (!component.hooks[index]) {
      component.hooks[index] = { current: initialValue };
    }
    return component.hooks[index];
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
    useRef,
    createElement,
    Fragment: 'Fragment',
    _setCurrentComponent: (c) => { currentComponent = c; hookIndex = 0; },
  };
})();

const SVG_NS = 'http://www.w3.org/2000/svg';
const SVG_TAGS = new Set([
  'svg', 'path', 'circle', 'ellipse', 'line', 'rect', 'polyline', 'polygon', 'g', 'defs'
]);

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

// --- 2. Verified Portfolio Data ---
const portfolioData = {
  profile: {
    name: 'Ritul Sawant',
    title: 'Economics · Partnerships · Operations',
    headline: 'Economics, partnerships, and practical analysis.',
    location: 'Stirling, Scotland, United Kingdom',
    shortLocation: 'Stirling, Scotland',
    email: 'ritul.sawant11@gmail.com',
    linkedInUrl: 'https://www.linkedin.com/in/ritulsawant',
    linkedInLabel: 'linkedin.com/in/ritulsawant',
    cvUrl: '/ritul-sawant-cv.pdf',
    // Swap heroVisualUrl with your own portrait photo anytime (e.g. 'public/assets/portrait.jpg')
    heroVisualUrl: 'public/assets/hero-editorial.jpg',
    bloomVisualUrl: 'public/assets/crimson-bloom.jpg',
    targetRoles: [
      'Strategic Partnerships Associate',
      'Partnerships Coordinator',
      'Partner Operations',
      'Pensions Administration',
      'Financial Services Operations'
    ],
    heroParagraph:
      'I bring an economics and sports-management background, hands-on customer service experience in corporate pensions at Diligenta, and an analytical focus on how organisations structure strategic partnerships and responsible technology.',
    aboutText: [
      'I am an operations and commercial research professional based in Stirling, Scotland. My background bridges an undergraduate degree in economics (quantitative analysis, macro and microeconomic policy) and a master’s in sports management from the University of Stirling (strategic governance, stakeholder coordination, and evidence-based decision-making).',
      'In my current role at Diligenta, I support Defined Contribution workplace pension members in an FCA-regulated environment. I spend my days explaining complex administrative processes in plain English, reviewing member instructions, verifying Letters of Authority (LOA), and working with specialist technical teams to progress customer cases under Consumer Duty standards.',
      'Prior to financial services, I managed store operations at Domino’s—supervising shifts of up to 15 colleagues, resolving front-line customer issues under peak pressure, and reconciling daily cash takings and banking controls.',
      'Alongside operational delivery, I create independent strategic research in my Partnership Lab, evaluating how financial institutions assess partner fit, design structured pilots, and implement Consumer Duty safeguards. I am looking to apply these analytical and relationship-management skills to early-career roles in strategic partnerships, partner operations, and financial-services operations.'
    ],
    disclaimer:
      'Personal career portfolio. Independent research and career evidence—not a financial advice service, consultancy, pension scheme provider, or software agency.'
  },

  projects: [
    {
      index: '01',
      slug: 'partnership-lab',
      title: 'Partnership Lab',
      subtitle: 'Strategic Research & Commercial Analysis',
      category: 'Web Application',
      tags: ['Research Platform', 'Open Finance', 'Live Website'],
      summary:
        'An independent research website exploring strategic partnerships across financial services, technology, and pensions.',
      liveUrl: 'https://partnership-lab.vercel.app/#/',
      displayUrl: 'partnership-lab.vercel.app',
      theme: 'theme-partnership',
    },
    {
      index: '02',
      slug: 'pension-steps',
      title: 'PensionSteps',
      subtitle: 'Workplace Pension Preparation Tool',
      category: 'Web Application',
      tags: ['Pensions', 'Customer Ops', 'Interactive'],
      summary:
        'An interactive website helping workplace pension members prepare for common customer-service enquiries.',
      liveUrl: 'https://ritul-sawant-portfolio.vercel.app/pension-steps/',
      displayUrl: '/pension-steps',
      theme: 'theme-steps',
    },
    {
      index: '03',
      slug: 'pension-quest',
      title: 'PensionQuest',
      subtitle: 'Story-Based Pension Educational Game',
      category: 'Web Game',
      tags: ['Education', 'Web Game', 'Workplace Pensions'],
      summary:
        'A story-based educational web game exploring everyday workplace pension decisions.',
      liveUrl: 'https://ritul-sawant-portfolio.vercel.app/pension-quest/',
      displayUrl: '/pension-quest',
      theme: 'theme-quest',
    }
  ],

  journey: [
    {
      num: '01',
      title: 'Diligenta · Pensions Service Advisor',
      meta: 'Stirling, Scotland · 2025–Present',
      summary:
        'Delivering corporate Defined Contribution (DC) workplace pension and AVC customer support in an FCA-regulated environment.',
      bullets: [
        'Explain administrative rules, member records, and Letter of Authority (LOA) verification clearly under Consumer Duty & GDPR.',
        'Maintain audit accuracy across Bancs, LMT, and WorkSmart while preparing concise technical escalations.'
      ]
    },
    {
      num: '02',
      title: "Domino's · Store Manager",
      meta: 'Stirling, Scotland · 2024–2025',
      summary:
        'Managed daily store operations, supervised shifts of up to 15 colleagues under peak demand, and maintained strict financial controls.',
      bullets: [
        'Reconciled daily cash takings of approximately £5,000, completed secure banking, and resolved front-line customer issues.'
      ]
    },
    {
      num: '03',
      title: 'University of Stirling · MSc Sports Management',
      meta: 'Stirling, Scotland · 2022–2025',
      summary:
        'Strategic management, stakeholder engagement, research, policy analysis, and evidence-based decision-making.'
    },
    {
      num: '04',
      title: 'Parvatibai Chowgule College · BA (Hons) Economics',
      meta: 'Goa, India · 2018–2021',
      summary:
        'Microeconomics, macroeconomics, statistics, financial-data interpretation, and quantitative analysis.'
    }
  ],

  toolTiles: [
    { id: 'excel', name: 'Microsoft Excel', sub: 'VLOOKUP · XLOOKUP · Pivots', icon: 'grid' },
    { id: 'bancs', name: 'Bancs', sub: 'Pension Administration', icon: 'layers' },
    { id: 'lmt', name: 'LMT', sub: 'Workflow & Case Tracking', icon: 'flow' },
    { id: 'worksmart', name: 'WorkSmart', sub: 'Operational Controls', icon: 'shield' },
    { id: 'dc', name: 'DC & AVC Pensions', sub: 'Member Enquiries', icon: 'briefcase' },
    { id: 'loa', name: 'LOA & GDPR', sub: 'Verification & Audit', icon: 'check' },
    { id: 'duty', name: 'Consumer Duty', sub: 'FCA & TCF Standards', icon: 'scale' },
    { id: 'partnerships', name: 'Partnerships', sub: 'Partner Fit & Pilots', icon: 'nodes' }
  ],

  moreCapabilities:
    'Microsoft Word, PowerPoint & Outlook · Cash reconciliation (~£5,000 daily) & audit trail documentation · Open Finance & digital onboarding mapping · AI governance & institutional risk frameworks · AI-assisted web prototyping.',

  credentials: [
    {
      title: 'AI Governance',
      issuer: 'Saïd Business School, University of Oxford',
      platform: 'via Coursera · Sep 2026',
      credentialId: 'TA2SPQ9NXQ7E',
      verificationUrl: 'https://coursera.org/verify/TA2SPQ9NXQ7E',
      summary:
        'Executive education covering algorithmic accountability, governance frameworks, and international risk and regulatory compliance.'
    },
    {
      title: 'Generative AI: Governance, Policy & Regulation',
      issuer: 'University of Michigan',
      platform: 'via Coursera · Sep 2026',
      credentialId: 'SOT2WGCNHEBB',
      verificationUrl: 'https://coursera.org/verify/SOT2WGCNHEBB',
      summary:
        'Policy trends, institutional AI risk frameworks, and emerging international regulatory approaches.'
    },
    {
      title: 'Investment Banking & Retirement Planning',
      issuer: 'UIUC & The Open University',
      platform: 'Coursera & OpenLearn · Jun 2026',
      credentialId: null,
      verificationUrl: null,
      summary:
        'Financial Analysis and Valuation (University of Illinois Urbana-Champaign) alongside UK Retirement Planning Made Easy (The Open University).'
    }
  ]
};

// --- 3. Minimal Editorial SVG Icons ---
function StarOrnament() {
  return React.createElement('span', { className: 'star-ornament', 'aria-hidden': 'true' }, '✦');
}

function GlobeIcon() {
  return React.createElement(
    'svg',
    {
      className: 'globe-icon',
      viewBox: '0 0 40 40',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '1.2',
      'aria-hidden': 'true'
    },
    React.createElement('circle', { cx: '20', cy: '20', r: '17' }),
    React.createElement('ellipse', { cx: '20', cy: '20', rx: '8.5', ry: '17' }),
    React.createElement('line', { x1: '3', y1: '20', x2: '37', y2: '20' }),
    React.createElement('path', { d: 'M6.5 11.5 C12 14, 28 14, 33.5 11.5' }),
    React.createElement('path', { d: 'M6.5 28.5 C12 26, 28 26, 33.5 28.5' })
  );
}

function ToolIcon({ kind }) {
  const common = {
    width: '17',
    height: '17',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '1.6',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true'
  };

  if (kind === 'grid') {
    return React.createElement('svg', common,
      React.createElement('rect', { x: '3', y: '3', width: '18', height: '18', rx: '2' }),
      React.createElement('line', { x1: '3', y1: '9', x2: '21', y2: '9' }),
      React.createElement('line', { x1: '3', y1: '15', x2: '21', y2: '15' }),
      React.createElement('line', { x1: '9', y1: '3', x2: '9', y2: '21' })
    );
  }
  if (kind === 'layers') {
    return React.createElement('svg', common,
      React.createElement('polygon', { points: '12 2 2 7 12 12 22 7 12 2' }),
      React.createElement('polyline', { points: '2 17 12 22 22 17' }),
      React.createElement('polyline', { points: '2 12 12 17 22 12' })
    );
  }
  if (kind === 'flow') {
    return React.createElement('svg', common,
      React.createElement('circle', { cx: '6', cy: '6', r: '3' }),
      React.createElement('circle', { cx: '18', cy: '18', r: '3' }),
      React.createElement('path', { d: 'M9 6h5a4 4 0 0 1 4 4v5' }),
      React.createElement('line', { x1: '6', y1: '9', x2: '6', y2: '21' })
    );
  }
  if (kind === 'shield') {
    return React.createElement('svg', common,
      React.createElement('path', { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' }),
      React.createElement('polyline', { points: '9 12 11 14 15 10' })
    );
  }
  if (kind === 'briefcase') {
    return React.createElement('svg', common,
      React.createElement('rect', { x: '2', y: '7', width: '20', height: '14', rx: '2' }),
      React.createElement('path', { d: 'M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2' })
    );
  }
  if (kind === 'check') {
    return React.createElement('svg', common,
      React.createElement('path', { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }),
      React.createElement('polyline', { points: '14 2 14 8 20 8' }),
      React.createElement('polyline', { points: '9 15 11 17 15 13' })
    );
  }
  if (kind === 'scale') {
    return React.createElement('svg', common,
      React.createElement('line', { x1: '12', y1: '3', x2: '12', y2: '21' }),
      React.createElement('line', { x1: '5', y1: '7', x2: '19', y2: '7' }),
      React.createElement('path', { d: 'M5 7l-2.5 6h5L5 7z' }),
      React.createElement('path', { d: 'M19 7l-2.5 6h5L19 7z' })
    );
  }
  return React.createElement('svg', common,
    React.createElement('circle', { cx: '7', cy: '12', r: '4.5' }),
    React.createElement('circle', { cx: '17', cy: '12', r: '4.5' })
  );
}

function ContactIcon({ kind }) {
  const common = {
    className: 'footer-contact-icon',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '1.5',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true'
  };
  if (kind === 'mail') {
    return React.createElement('svg', common,
      React.createElement('rect', { x: '2', y: '4', width: '20', height: '16', rx: '2' }),
      React.createElement('polyline', { points: '22 6 12 13 2 6' })
    );
  }
  if (kind === 'linkedin') {
    return React.createElement('svg', common,
      React.createElement('path', { d: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z' }),
      React.createElement('rect', { x: '2', y: '9', width: '4', height: '12' }),
      React.createElement('circle', { cx: '4', cy: '4', r: '2' })
    );
  }
  return React.createElement('svg', common,
    React.createElement('path', { d: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' }),
    React.createElement('circle', { cx: '12', cy: '10', r: '3' })
  );
}

// --- 4. Editorial Components ---
function Header({ onNavigate }) {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const navItems = [
    { label: 'Websites', id: 'work' },
    { label: 'Experience', id: 'experience' },
    { label: 'Tools', id: 'skills' },
    { label: 'Credentials', id: 'credentials' },
    { label: 'Contact', id: 'contact' }
  ];

  const handleNavClick = (e, id) => {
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
          {
            href: '#/',
            className: 'brand-meta-left',
            onClick: (e) => handleNavClick(e, null)
          },
          portfolioData.profile.title
        ),
        React.createElement(
          'nav',
          { className: 'nav-menu', 'aria-label': 'Primary navigation' },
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
                    className: 'nav-item-link',
                    onClick: (e) => handleNavClick(e, item.id)
                  },
                  item.label
                )
              )
            )
          )
        ),
        React.createElement(
          'div',
          { className: 'header-right' },
          React.createElement('span', { className: 'brand-meta-right' }, 'Personal Portfolio'),
          React.createElement(
            'a',
            {
              href: portfolioData.profile.cvUrl,
              download: 'Ritul-Sawant-CV.pdf',
              className: 'btn-header-cv',
              'aria-label': 'Download Ritul Sawant CV (PDF)'
            },
            'CV ↓'
          ),
          React.createElement(
            'button',
            {
              type: 'button',
              className: 'mobile-toggle',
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
      { className: 'mobile-drawer' + (menuOpen ? ' open' : ''), 'aria-hidden': menuOpen ? 'false' : 'true' },
      React.createElement(
        'ul',
        { className: 'mobile-drawer-links' },
        navItems.map((item) =>
          React.createElement(
            'li',
            { key: item.id },
            React.createElement(
              'a',
              {
                href: '#' + item.id,
                onClick: (e) => handleNavClick(e, item.id)
              },
              item.label
            )
          )
        )
      )
    )
  );
}

function Hero({ profile, onNavigate }) {
  return React.createElement(
    'section',
    { className: 'hero-section', id: 'top', 'aria-label': 'Introduction' },
    React.createElement(
      'div',
      { className: 'hero-masthead-wrap' },
      React.createElement('h1', { className: 'hero-giant-title' }, 'PORTFOLIO')
    ),
    React.createElement(
      'div',
      { className: 'hero-composition' },
      // Left Editorial Column
      React.createElement(
        'div',
        { className: 'hero-col-left' },
        React.createElement('p', { className: 'hero-statement' }, profile.headline),
        React.createElement(
          'div',
          { className: 'hero-pill-row' },
          React.createElement(
            'a',
            {
              href: '#work',
              className: 'pill-cta',
              onClick: (e) => {
                e.preventDefault();
                onNavigate('work');
              }
            },
            'Explore Websites ',
            React.createElement(StarOrnament, null)
          ),
          React.createElement(
            'a',
            {
              href: profile.cvUrl,
              download: 'Ritul-Sawant-CV.pdf',
              className: 'pill-cta-subtle'
            },
            'Download CV ↓'
          )
        ),
        React.createElement('div', { className: 'hero-signature', 'aria-label': profile.name }, profile.name)
      ),
      // Center Overlapping Editorial Focal Visual
      React.createElement(
        'div',
        { className: 'hero-col-center' },
        React.createElement(
          'div',
          { className: 'hero-focal-frame' },
          React.createElement('img', {
            src: profile.heroVisualUrl,
            alt: 'Dark obsidian and burgundy sculptural editorial visual for Ritul Sawant portfolio',
            className: 'hero-focal-img'
          })
        )
      ),
      // Right Editorial Bio & Location Column
      React.createElement(
        'div',
        { className: 'hero-col-right' },
        React.createElement('p', { className: 'hero-bio' }, profile.heroParagraph),
        React.createElement(
          'div',
          { className: 'hero-location-lockup' },
          React.createElement(
            'div',
            { className: 'hero-location-text' },
            React.createElement('strong', null, 'Based in Stirling, Scotland'),
            React.createElement('span', null, 'Open to UK Opportunities')
          ),
          React.createElement(GlobeIcon, null)
        )
      )
    )
  );
}

function ProjectPreview({ project }) {
  let innerContent = null;

  if (project.slug === 'partnership-lab') {
    innerContent = React.createElement(
      React.Fragment,
      null,
      React.createElement(
        'div',
        null,
        React.createElement('div', { className: 'preview-kicker' }, 'Strategic Research'),
        React.createElement('div', { className: 'preview-headline' }, 'Evaluating Commercial Partnerships')
      ),
      React.createElement(
        'div',
        { className: 'preview-mini-grid' },
        React.createElement('div', { className: 'preview-mini-card' }, React.createElement('strong', null, '01'), 'Fit Matrix'),
        React.createElement('div', { className: 'preview-mini-card' }, React.createElement('strong', null, '02'), 'Pilot Design'),
        React.createElement('div', { className: 'preview-mini-card' }, React.createElement('strong', null, '03'), 'Safeguards')
      )
    );
  } else if (project.slug === 'pension-steps') {
    innerContent = React.createElement(
      React.Fragment,
      null,
      React.createElement(
        'div',
        null,
        React.createElement('div', { className: 'preview-kicker' }, 'Member Preparation'),
        React.createElement('div', { className: 'preview-headline' }, 'Your Pension Enquiry, Organised')
      ),
      React.createElement(
        'div',
        { className: 'preview-checklist' },
        React.createElement(
          'div',
          { className: 'preview-check-item' },
          React.createElement('span', { className: 'preview-check-mark' }, '✦'),
          'Policy reference & scheme details'
        ),
        React.createElement(
          'div',
          { className: 'preview-check-item' },
          React.createElement('span', { className: 'preview-check-mark' }, '✦'),
          'Tailored checklist & enquiry questions'
        )
      )
    );
  } else {
    innerContent = React.createElement(
      'div',
      { className: 'preview-quest-row' },
      React.createElement(
        'div',
        null,
        React.createElement('div', { className: 'preview-kicker' }, 'Interactive Story'),
        React.createElement('div', { className: 'preview-headline' }, 'Explore. Choose. Learn.')
      ),
      React.createElement(
        'div',
        { className: 'preview-arch', 'aria-hidden': 'true' },
        React.createElement('div', { className: 'preview-arch-inner' })
      )
    );
  }

  return React.createElement(
    'div',
    { className: 'project-preview-frame', 'aria-hidden': 'true' },
    React.createElement(
      'div',
      { className: 'preview-chrome' },
      React.createElement(
        'div',
        { className: 'preview-dots' },
        React.createElement('span', { className: 'preview-dot' }),
        React.createElement('span', { className: 'preview-dot' }),
        React.createElement('span', { className: 'preview-dot' })
      ),
      React.createElement('span', { className: 'preview-url' }, project.displayUrl)
    ),
    React.createElement('div', { className: 'preview-canvas ' + project.theme }, innerContent)
  );
}

function Projects({ projects }) {
  return React.createElement(
    'section',
    { className: 'projects-band', id: 'work', 'aria-labelledby': 'work-heading' },
    React.createElement(
      'div',
      { className: 'band-header' },
      React.createElement(
        'h2',
        { id: 'work-heading', className: 'band-title' },
        'Websites & Interactive Projects',
        React.createElement(StarOrnament, null)
      ),
      React.createElement('span', { className: 'band-meta-link' }, '3 Live Websites →')
    ),
    React.createElement(
      'div',
      { className: 'band-intro-bar' },
      React.createElement(
        'p',
        { className: 'band-intro-text' },
        'A selection of websites and interactive tools I have created, bringing together strategic research, pensions knowledge, and practical customer-focused ideas.'
      )
    ),
    React.createElement(
      'div',
      { className: 'projects-editorial-grid' },
      projects.map((project) =>
        React.createElement(
          'article',
          { key: project.slug, className: 'project-editorial-card' },
          React.createElement(
            'div',
            null,
            React.createElement(
              'div',
              { className: 'project-card-head' },
              React.createElement('span', { className: 'project-index' }, project.index),
              React.createElement(
                'div',
                { className: 'project-head-text' },
                React.createElement('h3', { className: 'project-card-title' }, project.title),
                React.createElement('div', { className: 'project-card-subtitle' }, project.subtitle)
              )
            ),
            React.createElement(ProjectPreview, { project: project }),
            React.createElement('p', { className: 'project-card-desc' }, project.summary)
          ),
          React.createElement(
            'div',
            null,
            React.createElement(
              'div',
              { className: 'project-tags-row' },
              project.tags.map((t) =>
                React.createElement('span', { key: t, className: 'project-tag-pill' }, t)
              )
            ),
            React.createElement(
              'a',
              {
                href: project.liveUrl,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'btn-visit-site',
                'aria-label': 'Visit ' + project.title + ' in a new tab'
              },
              'Visit Website ↗'
            )
          )
        )
      )
    )
  );
}

function ExperienceAndTools({ journey, toolTiles, moreCapabilities, bloomVisualUrl }) {
  return React.createElement(
    'section',
    { className: 'split-band', id: 'experience', 'aria-label': 'Experience and capabilities' },
    // Left Column: Numbered Career & Education Journey + Curved Arc & Crimson Peony
    React.createElement(
      'div',
      { className: 'split-col-left' },
      React.createElement(
        'div',
        { className: 'split-panel-header' },
        React.createElement(
          'h2',
          { className: 'band-title' },
          'Experience & Background',
          React.createElement(StarOrnament, null)
        )
      ),
      React.createElement(
        'div',
        { className: 'experience-split-body' },
        React.createElement(
          'div',
          { className: 'journey-list' },
          journey.map((item) =>
            React.createElement(
              'article',
              { key: item.num, className: 'journey-item' },
              React.createElement('span', { className: 'journey-num' }, item.num),
              React.createElement(
                'div',
                { className: 'journey-content' },
                React.createElement('h3', null, item.title),
                React.createElement('div', { className: 'journey-meta' }, item.meta),
                React.createElement('p', { className: 'journey-desc' }, item.summary),
                item.bullets
                  ? React.createElement(
                      'ul',
                      { className: 'journey-bullets' },
                      item.bullets.map((bp, idx) => React.createElement('li', { key: idx }, bp))
                    )
                  : null
              )
            )
          )
        ),
        React.createElement(
          'div',
          { className: 'journey-art-col' },
          React.createElement(
            'svg',
            { className: 'arc-svg', viewBox: '0 0 240 420', preserveAspectRatio: 'none', 'aria-hidden': 'true' },
            React.createElement('path', {
              d: 'M 210 10 C 40 70, 20 350, 210 410',
              fill: 'none',
              stroke: 'rgba(223, 203, 182, 0.16)',
              'stroke-width': '1'
            })
          ),
          React.createElement('img', {
            src: bloomVisualUrl,
            alt: '',
            'aria-hidden': 'true',
            className: 'bloom-feature-img'
          }),
          React.createElement(
            'p',
            { className: 'editorial-quote-caption' },
            'Operational rigour paired with thoughtful commercial analysis.'
          )
        )
      )
    ),
    // Right Column: Tools & Capabilities Tile Grid
    React.createElement(
      'div',
      { className: 'split-col-right', id: 'skills' },
      React.createElement(
        'div',
        { className: 'split-panel-header' },
        React.createElement(
          'h2',
          { className: 'band-title' },
          'Tools & Capabilities',
          React.createElement(StarOrnament, null)
        )
      ),
      React.createElement(
        'div',
        { className: 'tools-panel-body' },
        React.createElement(
          'div',
          { className: 'tools-tile-grid' },
          toolTiles.map((tile) =>
            React.createElement(
              'div',
              { key: tile.id, className: 'tool-tile' },
              React.createElement(
                'div',
                { className: 'tool-icon-box' },
                React.createElement(ToolIcon, { kind: tile.icon })
              ),
              React.createElement(
                'div',
                { className: 'tool-tile-text' },
                React.createElement('span', { className: 'tool-tile-name' }, tile.name),
                React.createElement('span', { className: 'tool-tile-sub' }, tile.sub)
              )
            )
          )
        ),
        React.createElement(
          'div',
          { className: 'tools-footer-note' },
          React.createElement('span', { className: 'tools-more-label' }, '& More Capabilities'),
          React.createElement('p', { className: 'tools-extra-copy' }, moreCapabilities)
        )
      )
    )
  );
}

function CredentialsAndAbout({ credentials, profile }) {
  return React.createElement(
    'section',
    { className: 'credentials-band', id: 'credentials', 'aria-labelledby': 'credentials-heading' },
    React.createElement(
      'div',
      { className: 'band-header' },
      React.createElement(
        'h2',
        { id: 'credentials-heading', className: 'band-title' },
        'Verified Credentials',
        React.createElement(StarOrnament, null)
      ),
      React.createElement('span', { className: 'band-meta-link' }, 'Oxford · Michigan · UIUC · Open University')
    ),
    React.createElement(
      'div',
      { className: 'credentials-grid' },
      credentials.map((cert, idx) =>
        React.createElement(
          'article',
          { key: idx, className: 'credential-card' },
          React.createElement(
            'div',
            null,
            React.createElement('div', { className: 'credential-mark', 'aria-hidden': 'true' }, '“'),
            React.createElement('h3', { className: 'credential-title' }, cert.title),
            React.createElement('p', { className: 'credential-summary' }, cert.summary)
          ),
          React.createElement(
            'div',
            { className: 'credential-footer' },
            React.createElement(
              'div',
              { className: 'credential-issuer-meta' },
              React.createElement('span', { className: 'credential-issuer' }, cert.issuer),
              React.createElement(
                'span',
                { className: 'credential-date' },
                cert.platform + (cert.credentialId ? ' · ID ' + cert.credentialId : '')
              )
            ),
            cert.verificationUrl
              ? React.createElement(
                  'a',
                  {
                    href: cert.verificationUrl,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'credential-verify-link'
                  },
                  'Verify ↗'
                )
              : null
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'about-editorial-row', id: 'about' },
      React.createElement(
        'div',
        { className: 'about-lead-col' },
        React.createElement(
          'div',
          null,
          React.createElement(
            'div',
            { className: 'band-title', style: { marginBottom: '14px' } },
            'About Ritul',
            React.createElement(StarOrnament, null)
          ),
          React.createElement(
            'p',
            { className: 'about-pull-quote' },
            'Bridging quantitative economics, regulated pension operations, and strategic partnership research.'
          )
        ),
        React.createElement(
          'div',
          { className: 'about-roles-list' },
          profile.targetRoles.map((role) =>
            React.createElement('span', { key: role, className: 'project-tag-pill' }, role)
          )
        )
      ),
      React.createElement(
        'div',
        { className: 'about-body-col' },
        profile.aboutText.map((para, i) => React.createElement('p', { key: i }, para))
      )
    )
  );
}

function ContactFooter({ profile }) {
  return React.createElement(
    'footer',
    { id: 'contact', role: 'contentinfo' },
    React.createElement(
      'div',
      { className: 'contact-footer-grid' },
      // Col 1: Display Script Lead
      React.createElement(
        'div',
        { className: 'footer-col' },
        React.createElement(
          'div',
          null,
          React.createElement('div', { className: 'footer-display-lead' }, "Let's Build Something"),
          React.createElement('span', { className: 'footer-script-word' }, 'Meaningful')
        )
      ),
      // Col 2: Open to Opportunities + CTA
      React.createElement(
        'div',
        { className: 'footer-col' },
        React.createElement(
          'div',
          null,
          React.createElement('div', { className: 'footer-open-heading' }, 'Open to Early-Career Roles'),
          React.createElement(
            'p',
            { className: 'footer-open-copy', style: { marginTop: '8px' } },
            'Strategic partnerships, partner operations, and financial services operations across the UK.'
          )
        ),
        React.createElement(
          'div',
          { className: 'hero-pill-row' },
          React.createElement(
            'a',
            { href: 'mailto:' + profile.email, className: 'pill-cta' },
            'Send Me an Email ',
            React.createElement(StarOrnament, null)
          ),
          React.createElement(
            'a',
            { href: profile.cvUrl, download: 'Ritul-Sawant-CV.pdf', className: 'pill-cta-subtle' },
            'CV ↓'
          )
        )
      ),
      // Col 3: Direct Contact Details
      React.createElement(
        'div',
        { className: 'footer-col' },
        React.createElement(
          'div',
          { className: 'footer-contact-list' },
          React.createElement(
            'a',
            { href: 'mailto:' + profile.email, className: 'footer-contact-item' },
            React.createElement(ContactIcon, { kind: 'mail' }),
            React.createElement('span', null, profile.email)
          ),
          React.createElement(
            'a',
            {
              href: profile.linkedInUrl,
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'footer-contact-item'
            },
            React.createElement(ContactIcon, { kind: 'linkedin' }),
            React.createElement('span', null, profile.linkedInLabel)
          ),
          React.createElement(
            'div',
            { className: 'footer-contact-item' },
            React.createElement(ContactIcon, { kind: 'pin' }),
            React.createElement('span', null, profile.shortLocation + ', UK')
          )
        )
      ),
      // Col 4: Moody Editorial Visual Frame
      React.createElement(
        'div',
        { className: 'footer-col' },
        React.createElement(
          'div',
          { className: 'footer-visual-card' },
          React.createElement('img', {
            src: profile.heroVisualUrl,
            alt: 'Ritul Sawant editorial visual motif',
            className: 'footer-visual-img'
          }),
          React.createElement('img', {
            src: profile.bloomVisualUrl,
            alt: '',
            'aria-hidden': 'true',
            className: 'footer-corner-bloom'
          })
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'footer-closing-bar' },
      React.createElement(
        'div',
        { className: 'footer-thank-you' },
        'Thank You for Visiting ',
        React.createElement(StarOrnament, null)
      ),
      React.createElement('p', { className: 'footer-disclaimer' }, profile.disclaimer)
    )
  );
}

// --- 5. Main App Container ---
function App() {
  React.useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#/';
      const sectionMatch = hash.replace(/^#\/?/, '');
      if (sectionMatch) {
        const targetId =
          sectionMatch.startsWith('case-study') || sectionMatch.startsWith('project')
            ? 'work'
            : sectionMatch;
        const el = document.getElementById(targetId);
        if (el) {
          setTimeout(() => {
            el.scrollIntoView({ behavior: 'smooth' });
          }, 50);
        }
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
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
    // Subtle Crimson Florals peeking from wide desktop viewport edges
    React.createElement('img', {
      src: portfolioData.profile.bloomVisualUrl,
      alt: '',
      'aria-hidden': 'true',
      className: 'edge-bloom edge-bloom-left'
    }),
    React.createElement('img', {
      src: portfolioData.profile.bloomVisualUrl,
      alt: '',
      'aria-hidden': 'true',
      className: 'edge-bloom edge-bloom-right'
    }),
    React.createElement(Header, { onNavigate: handleNavigate }),
    React.createElement(
      'div',
      { className: 'editorial-shell' },
      React.createElement(
        'main',
        { id: 'main-content', role: 'main' },
        React.createElement(Hero, {
          profile: portfolioData.profile,
          onNavigate: handleNavigate
        }),
        React.createElement(Projects, {
          projects: portfolioData.projects
        }),
        React.createElement(ExperienceAndTools, {
          journey: portfolioData.journey,
          toolTiles: portfolioData.toolTiles,
          moreCapabilities: portfolioData.moreCapabilities,
          bloomVisualUrl: portfolioData.profile.bloomVisualUrl
        }),
        React.createElement(CredentialsAndAbout, {
          credentials: portfolioData.credentials,
          profile: portfolioData.profile
        })
      ),
      React.createElement(ContactFooter, {
        profile: portfolioData.profile
      })
    )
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
