/**
 * Ritul Sawant — Personal Portfolio
 * Print-Style Editorial Magazine Edition — Standalone Client Application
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

// --- 2. Verified Portfolio Data ---
const portfolioData = {
  profile: {
    name: 'Ritul Sawant',
    headline: 'Market nerd. Partnership matchmaker. Client whisperer.',
    subtitle: 'Market research, partnerships & client relations.',
    location: 'Stirling, Scotland, United Kingdom',
    shortLocation: 'Stirling, Scotland',
    email: 'ritul.sawant11@gmail.com',
    linkedInUrl: 'https://www.linkedin.com/in/ritulsawant',
    linkedInLabel: 'linkedin.com/in/ritulsawant',
    cvUrl: '/ritul-sawant-cv.pdf',
    // Swap heroVisualUrl with your own portrait photo anytime (e.g. 'public/assets/portrait.jpg')
    heroVisualUrl: 'public/assets/editorial-cover-bw.jpg',
    aboutVisualUrl:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85',
    targetRoles: [
      'Strategic Partnerships Associate',
      'Partnerships Coordinator',
      'Client Relations',
      'Market Research',
      'Partner Operations'
    ],
    heroParagraph:
      "Part economist, part matchmaker. I research markets and partnerships across food, fashion, sports and finance, then work out who belongs together. By day I explain workplace pensions in plain English at Diligenta. The rest of the time I'm mapping the collabs that click.",
    aboutText: [
      'My background bridges an undergraduate BA (Hons) in Economics from Parvatibai Chowgule College (quantitative analysis, macro and microeconomic policy) and an MSc in Sports Management from the University of Stirling (strategic governance, stakeholder coordination, and evidence-based decision-making).',
      'At Diligenta, I support Defined Contribution workplace pension and AVC members in an FCA-regulated environment—explaining complex processes in plain English, verifying Letters of Authority (LOA), and progressing technical cases under Consumer Duty.',
      'Previously, as Store Manager at Domino’s, I supervised shifts of up to 15 colleagues under peak pressure and reconciled roughly £5,000 in daily cash takings and banking controls.',
      'Outside work, I publish independent market and partnership research in my Partnership Lab across food, fashion, sports and finance—exploring partner fit, structured pilots, and collaborations that genuinely work for customers.'
    ],
    disclaimer:
      'Personal career portfolio. Independent research and career evidence—not a financial advice service, consultancy, pension scheme provider, or software agency.'
  },

  projects: [
    {
      index: '01',
      slug: 'partnership-lab',
      title: 'Partnership Lab',
      subtitle: 'Market & Partnership Research',
      tags: ['Food', 'Fashion', 'Sports', 'Finance'],
      summary:
        'Independent market and partnership research across food, fashion, sports and finance.',
      liveUrl: 'https://partnership-lab.vercel.app/#/',
      imageUrl:
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=85',
      imageAlt: 'High-contrast monochrome architectural space representing strategic partnership research'
    },
    {
      index: '02',
      slug: 'pension-steps',
      title: 'PensionSteps',
      subtitle: 'Workplace Pension Customer Preparation Tool',
      tags: ['Pensions', 'Customer Ops', 'Interactive'],
      summary:
        'An interactive website helping workplace pension members prepare for common customer-service enquiries.',
      liveUrl: 'https://ritul-sawant-portfolio.vercel.app/pension-steps/',
      imageUrl:
        'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=85',
      imageAlt: 'Monochrome editorial workspace representing clear workplace pension enquiry preparation'
    }
  ],

  journey: [
    {
      num: '01',
      title: 'Diligenta · Pensions Service Advisor',
      meta: '2025–Present · Stirling, Scotland',
      summary:
        'Corporate Defined Contribution (DC) & AVC member enquiries in an FCA-regulated environment; LOA verification, Consumer Duty, GDPR, and audit accuracy across Bancs, LMT, and WorkSmart.'
    },
    {
      num: '02',
      title: "Domino's · Store Manager",
      meta: '2024–2025 · Stirling, Scotland',
      summary:
        'Supervised shifts of up to 15 colleagues during peak demand, resolved customer escalations, and reconciled ~£5,000 in daily cash takings and banking controls.'
    },
    {
      num: '03',
      title: 'University of Stirling · MSc Sports Management',
      meta: '2022–2025 · Scotland',
      summary:
        'Strategic management, stakeholder engagement, research, policy analysis, and evidence-based decision-making.'
    },
    {
      num: '04',
      title: 'Parvatibai Chowgule College · BA (Hons) Economics',
      meta: '2018–2021 · Goa, India',
      summary:
        'Microeconomics, macroeconomics, statistics, financial-data interpretation, and quantitative analysis.'
    }
  ],

  credentials: [
    {
      num: '01 / OXFORD SAÏD',
      title: 'AI Governance',
      issuer: 'Saïd Business School, University of Oxford',
      date: 'via Coursera · Completed September 2026 · ID TA2SPQ9NXQ7E',
      verificationUrl: 'https://coursera.org/verify/TA2SPQ9NXQ7E',
      summary:
        'Executive education covering algorithmic accountability, governance frameworks, and international risk and regulatory compliance.'
    },
    {
      num: '02 / MICHIGAN',
      title: 'Generative AI: Governance, Policy & Regulation',
      issuer: 'University of Michigan',
      date: 'via Coursera · Completed September 2026 · ID SOT2WGCNHEBB',
      verificationUrl: 'https://coursera.org/verify/SOT2WGCNHEBB',
      summary:
        'Policy trends, institutional AI risk frameworks, and emerging international regulatory approaches.'
    },
    {
      num: '03 / UIUC & OPEN UNIVERSITY',
      title: 'Investment Banking & Retirement Planning',
      issuer: 'Univ. of Illinois Urbana-Champaign & The Open University',
      date: 'Coursera & OpenLearn · Completed June 2026',
      verificationUrl: null,
      summary:
        'Financial Analysis and Valuation (UIUC) alongside UK Retirement Planning Made Easy (The Open University).'
    }
  ],

  tools: [
    { name: 'Microsoft Excel', detail: 'Intermediate: VLOOKUP, XLOOKUP, pivot tables & tracking' },
    { name: 'Bancs, LMT & WorkSmart', detail: 'Enterprise UK workplace pensions administration tools' },
    { name: 'DC & AVC Pensions', detail: 'Plain-English member communication & complex case notes' },
    { name: 'LOA, GDPR & Consumer Duty', detail: 'Verification, audit accuracy & Treating Customers Fairly' },
    { name: 'Market & Partner Research', detail: 'Partner fit analysis across food, fashion, sports & finance' },
    { name: 'Cash Reconciliation', detail: 'Daily financial controls (~£5,000) & banking documentation' },
    { name: 'Microsoft Office Suite', detail: 'Word, PowerPoint, Outlook & stakeholder briefs' },
    { name: 'AI-Assisted Prototyping', detail: 'Interactive web tools built with HTML, CSS & JavaScript' }
  ]
};

// --- 3. Print-Editorial Components ---
function Header({ onNavigate }) {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const navItems = [
    { label: 'Home', id: 'top' },
    { label: 'Websites', id: 'work' },
    { label: 'Experience', id: 'experience' },
    { label: 'About', id: 'about' },
    { label: 'Credentials', id: 'credentials' },
    { label: 'Contact', id: 'contact' }
  ];

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(id === 'top' ? null : id);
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
        { className: 'container' },
        React.createElement(
          'div',
          { className: 'masthead-top' },
          React.createElement(
            'div',
            { className: 'masthead-brand-group' },
            React.createElement(
              'a',
              {
                href: '#/',
                className: 'wordmark',
                onClick: (e) => handleNavClick(e, 'top')
              },
              portfolioData.profile.name,
              React.createElement('span', { className: 'wordmark-square', 'aria-hidden': 'true' })
            ),
            React.createElement('span', { className: 'masthead-divider', 'aria-hidden': 'true' }),
            React.createElement('p', { className: 'masthead-tagline' }, portfolioData.profile.subtitle)
          ),
          React.createElement(
            'div',
            { className: 'masthead-actions' },
            React.createElement(
              'a',
              {
                href: portfolioData.profile.cvUrl,
                download: 'Ritul-Sawant-CV.pdf',
                className: 'btn-red masthead-cta',
                'aria-label': 'Download Ritul Sawant CV (PDF)'
              },
              'Download CV ↓'
            ),
            React.createElement(
              'a',
              {
                href: '#contact',
                className: 'btn-outline masthead-cta masthead-secondary-btn',
                onClick: (e) => handleNavClick(e, 'contact')
              },
              'Get in touch'
            ),
            React.createElement(
              'button',
              {
                type: 'button',
                className: 'icon-btn menu-toggle',
                'aria-label': 'Toggle navigation menu',
                'aria-expanded': menuOpen ? 'true' : 'false',
                onClick: () => setMenuOpen(!menuOpen)
              },
              React.createElement(
                'svg',
                {
                  width: '20',
                  height: '20',
                  viewBox: '0 0 24 24',
                  fill: 'none',
                  stroke: 'currentColor',
                  'stroke-width': '2',
                  'stroke-linecap': 'square',
                  'aria-hidden': 'true'
                },
                React.createElement('line', { x1: '3', y1: '6', x2: '21', y2: '6' }),
                React.createElement('line', { x1: '3', y1: '12', x2: '21', y2: '12' }),
                React.createElement('line', { x1: '3', y1: '18', x2: '21', y2: '18' })
              )
            )
          )
        ),
        React.createElement(
          'nav',
          { className: 'primary-nav', 'aria-label': 'Primary navigation' },
          React.createElement(
            'ul',
            { className: 'nav-list' },
            navItems.map((item, idx) =>
              React.createElement(
                'li',
                { key: item.id },
                React.createElement(
                  'a',
                  {
                    href: item.id === 'top' ? '#/' : '#' + item.id,
                    className: 'nav-link' + (idx === 0 ? ' is-active' : ''),
                    'data-nav-id': item.id,
                    onClick: (e) => handleNavClick(e, item.id)
                  },
                  item.label
                )
              )
            )
          )
        )
      ),
      React.createElement(
        'div',
        { className: 'mobile-nav-drawer' + (menuOpen ? ' is-open' : ''), 'aria-hidden': menuOpen ? 'false' : 'true' },
        React.createElement(
          'div',
          { className: 'container' },
          React.createElement(
            'ul',
            { className: 'mobile-nav-list' },
            navItems.map((item) =>
              React.createElement(
                'li',
                { key: item.id },
                React.createElement(
                  'a',
                  {
                    href: item.id === 'top' ? '#/' : '#' + item.id,
                    onClick: (e) => handleNavClick(e, item.id)
                  },
                  item.label
                )
              )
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
    { className: 'hero-section', id: 'top', 'aria-labelledby': 'hero-headline' },
    React.createElement(
      'div',
      { className: 'container' },
      React.createElement(
        'div',
        { className: 'hero-grid' },
        React.createElement(
          'div',
          { className: 'hero-copy' },
          React.createElement(
            'div',
            { className: 'label-row' },
            React.createElement('span', null, 'FEATURED'),
            React.createElement('span', { className: 'red-dash', 'aria-hidden': 'true' })
          ),
          React.createElement(
            'h1',
            { id: 'hero-headline', className: 'hero-headline', 'aria-label': profile.headline },
            React.createElement('span', { className: 'tagline-phrase tagline-phrase-1' }, 'Market nerd.'),
            React.createElement(
              'span',
              { className: 'tagline-phrase tagline-phrase-2' },
              'Partnership ',
              React.createElement('mark', { className: 'tagline-highlight' }, 'matchmaker'),
              '.'
            ),
            React.createElement('span', { className: 'tagline-phrase tagline-phrase-3' }, 'Client whisperer.')
          ),
          React.createElement('p', { className: 'hero-plain-subtitle' }, profile.subtitle),
          React.createElement('p', { className: 'hero-subhead' }, profile.heroParagraph),
          React.createElement(
            'div',
            { className: 'hero-actions' },
            React.createElement(
              'a',
              {
                href: '#work',
                className: 'btn-red',
                onClick: (e) => {
                  e.preventDefault();
                  onNavigate('work');
                }
              },
              'Explore Websites →'
            ),
            React.createElement(
              'a',
              {
                href: profile.cvUrl,
                download: 'Ritul-Sawant-CV.pdf',
                className: 'btn-outline'
              },
              'Download CV (PDF) ↓'
            )
          )
        ),
        React.createElement(
          'div',
          { className: 'hero-visual-stage' },
          React.createElement('div', { className: 'hero-red-block', 'aria-hidden': 'true' }),
          React.createElement(
            'div',
            { className: 'hero-issue-tag' },
            'ISSUE NO. 01',
            React.createElement('br', null),
            'STIRLING · 2026'
          ),
          React.createElement(
            'div',
            { className: 'hero-photo-wrap' },
            React.createElement('img', {
              src: profile.heroVisualUrl,
              alt: 'High-contrast monochrome neoclassical colonnade representing strategy and editorial clarity',
              className: 'editorial-img'
            })
          ),
          React.createElement(
            'div',
            { className: 'hero-overlay-caption', 'aria-hidden': 'true' },
            React.createElement('span', { className: 'hero-overlay-rule' }),
            React.createElement(
              'div',
              { className: 'hero-overlay-text' },
              React.createElement('span', null, 'MARKETS &'),
              React.createElement('span', null, 'PARTNERSHIPS')
            )
          )
        )
      )
    )
  );
}

function WebsitesAndJourney({ projects, journey }) {
  return React.createElement(
    'section',
    { className: 'picks-latest-section', id: 'work', 'aria-labelledby': 'work-heading' },
    React.createElement(
      'div',
      { className: 'container' },
      React.createElement(
        'div',
        { className: 'picks-latest-grid' },
        // Left: Websites & Interactive Projects (2-Card Print Spread)
        React.createElement(
          'div',
          null,
          React.createElement(
            'div',
            { className: 'section-bar' },
            React.createElement(
              'h2',
              { id: 'work-heading', className: 'label-row' },
              React.createElement('span', null, 'Websites & Interactive Projects'),
              React.createElement('span', { className: 'red-dash', 'aria-hidden': 'true' })
            ),
            React.createElement('span', { className: 'section-bar-meta' }, '2 Live Websites →')
          ),
          React.createElement(
            'p',
            { className: 'section-intro-copy' },
            'A selection of websites and interactive tools I have created, bringing together strategic research, pensions knowledge, and practical customer-focused ideas.'
          ),
          React.createElement(
            'div',
            { className: 'picks-cards-grid' },
            projects.map((project) =>
              React.createElement(
                'article',
                { key: project.slug, className: 'pick-card' },
                React.createElement(
                  'div',
                  null,
                  React.createElement(
                    'div',
                    { className: 'pick-media' },
                    React.createElement('img', {
                      src: project.imageUrl,
                      alt: project.imageAlt,
                      className: 'editorial-img',
                      loading: 'lazy'
                    })
                  ),
                  React.createElement(
                    'div',
                    { className: 'pick-tags-row' },
                    project.tags.map((t) =>
                      React.createElement('span', { key: t, className: 'pick-tag-chip' }, t)
                    )
                  ),
                  React.createElement('h3', { className: 'pick-title' }, project.title),
                  React.createElement('p', { className: 'pick-excerpt' }, project.summary)
                ),
                React.createElement(
                  'a',
                  {
                    href: project.liveUrl,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'btn-red pick-cta',
                    'aria-label': 'Visit ' + project.title + ' in a new tab'
                  },
                  'Visit Website ↗'
                )
              )
            )
          )
        ),
        // Right: Experience & Education Sidebar (Red 01–04 Hairline List)
        React.createElement(
          'aside',
          { className: 'latest-sidebar', id: 'experience', 'aria-labelledby': 'experience-heading' },
          React.createElement(
            'div',
            { className: 'section-bar' },
            React.createElement(
              'h2',
              { id: 'experience-heading', className: 'label-row' },
              React.createElement('span', null, 'Experience & Education')
            )
          ),
          React.createElement(
            'ol',
            { className: 'latest-list' },
            journey.map((item) =>
              React.createElement(
                'li',
                { key: item.num, className: 'latest-item' },
                React.createElement('span', { className: 'latest-num', 'aria-hidden': 'true' }, item.num),
                React.createElement(
                  'div',
                  null,
                  React.createElement('h3', { className: 'latest-title' }, item.title),
                  React.createElement('div', { className: 'latest-meta' }, item.meta),
                  React.createElement('p', { className: 'latest-desc' }, item.summary)
                )
              )
            )
          )
        )
      )
    )
  );
}

function AboutFeature({ profile }) {
  return React.createElement(
    'section',
    { className: 'about-feature-section', id: 'about', 'aria-labelledby': 'about-heading' },
    React.createElement(
      'div',
      { className: 'container' },
      React.createElement(
        'div',
        { className: 'section-bar' },
        React.createElement(
          'h2',
          { id: 'about-heading', className: 'label-row' },
          React.createElement('span', null, 'About'),
          React.createElement('span', { className: 'red-dash', 'aria-hidden': 'true' })
        ),
        React.createElement('span', { className: 'section-bar-meta' }, 'Stirling, Scotland · UK')
      ),
      React.createElement(
        'div',
        { className: 'motion-spread' },
        React.createElement(
          'div',
          { className: 'motion-media' },
          React.createElement('img', {
            src: profile.aboutVisualUrl,
            alt: 'High-contrast monochrome architectural facade with red editorial accent',
            className: 'editorial-img',
            loading: 'lazy'
          })
        ),
        React.createElement(
          'div',
          null,
          React.createElement('h3', { className: 'motion-headline' }, 'Economics in Motion'),
          React.createElement(
            'div',
            { className: 'about-paragraphs' },
            profile.aboutText.map((para, i) => React.createElement('p', { key: i }, para))
          ),
          React.createElement(
            'div',
            { className: 'role-chips-row' },
            profile.targetRoles.map((role) =>
              React.createElement('span', { key: role, className: 'role-chip' }, role)
            )
          ),
          React.createElement(
            'a',
            {
              href: profile.cvUrl,
              download: 'Ritul-Sawant-CV.pdf',
              className: 'btn-red'
            },
            'Download CV (PDF) ↓'
          )
        )
      )
    )
  );
}

function CredentialsAndToolkit({ credentials, tools }) {
  return React.createElement(
    'section',
    { className: 'credentials-section', id: 'credentials', 'aria-labelledby': 'credentials-heading' },
    React.createElement(
      'div',
      { className: 'container' },
      React.createElement(
        'div',
        { className: 'section-bar' },
        React.createElement(
          'h2',
          { id: 'credentials-heading', className: 'label-row' },
          React.createElement('span', null, 'Verified Credentials'),
          React.createElement('span', { className: 'red-dash', 'aria-hidden': 'true' })
        ),
        React.createElement('span', { className: 'section-bar-meta' }, 'Oxford · Michigan · UIUC · Open Univ.')
      ),
      React.createElement(
        'div',
        { className: 'credentials-grid' },
        credentials.map((cert) =>
          React.createElement(
            'article',
            { key: cert.num, className: 'credential-card' },
            React.createElement(
              'div',
              null,
              React.createElement('div', { className: 'credential-num' }, cert.num),
              React.createElement('h3', { className: 'credential-title' }, cert.title),
              React.createElement('p', { className: 'credential-summary' }, cert.summary)
            ),
            React.createElement(
              'div',
              { className: 'credential-footer' },
              React.createElement(
                'div',
                null,
                React.createElement('span', { className: 'credential-issuer' }, cert.issuer),
                React.createElement('span', { className: 'credential-date' }, cert.date)
              ),
              cert.verificationUrl
                ? React.createElement(
                    'a',
                    {
                      href: cert.verificationUrl,
                      target: '_blank',
                      rel: 'noopener noreferrer',
                      className: 'verify-link'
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
        { id: 'skills' },
        React.createElement(
          'div',
          { className: 'toolkit-subbar' },
          React.createElement(
            'h3',
            { className: 'label-row' },
            React.createElement('span', null, 'Tools & Capabilities'),
            React.createElement('span', { className: 'red-dash', 'aria-hidden': 'true' })
          )
        ),
        React.createElement(
          'div',
          { className: 'tools-grid' },
          tools.map((t) =>
            React.createElement(
              'div',
              { key: t.name, className: 'tool-cell' },
              React.createElement('strong', null, t.name),
              React.createElement('span', null, t.detail)
            )
          )
        )
      )
    )
  );
}

function ContactAndFooter({ profile, onNavigate }) {
  const footerLinks = [
    { label: 'Home', id: null },
    { label: 'Websites', id: 'work' },
    { label: 'Experience', id: 'experience' },
    { label: 'About', id: 'about' },
    { label: 'Credentials', id: 'credentials' },
    { label: 'Contact', id: 'contact' }
  ];

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'section',
      { className: 'contact-section', id: 'contact', 'aria-labelledby': 'contact-heading' },
      React.createElement(
        'div',
        { className: 'container' },
        React.createElement(
          'div',
          { className: 'section-bar' },
          React.createElement(
            'h2',
            { id: 'contact-heading', className: 'label-row' },
            React.createElement('span', null, 'Contact'),
            React.createElement('span', { className: 'red-dash', 'aria-hidden': 'true' })
          ),
          React.createElement('span', { className: 'section-bar-meta' }, 'Open to UK Opportunities')
        ),
        React.createElement(
          'div',
          { className: 'contact-spread' },
          React.createElement(
            'div',
            null,
            React.createElement('h3', { className: 'contact-headline' }, "Let's Start a Conversation."),
            React.createElement(
              'p',
              { className: 'contact-intro' },
              'Open to early-career roles in strategic partnerships, client relations, market research, and financial-services operations across the UK.'
            ),
            React.createElement(
              'a',
              { href: 'mailto:' + profile.email, className: 'btn-red' },
              'Email Ritul →'
            )
          ),
          React.createElement(
            'ul',
            { className: 'contact-links-list' },
            React.createElement(
              'li',
              null,
              React.createElement(
                'a',
                { href: 'mailto:' + profile.email, className: 'contact-link-row' },
                React.createElement('span', { className: 'contact-link-label' }, 'Email'),
                React.createElement('span', { className: 'contact-link-val' }, profile.email)
              )
            ),
            React.createElement(
              'li',
              null,
              React.createElement(
                'a',
                {
                  href: profile.linkedInUrl,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'contact-link-row'
                },
                React.createElement('span', { className: 'contact-link-label' }, 'LinkedIn'),
                React.createElement('span', { className: 'contact-link-val' }, profile.linkedInLabel + ' ↗')
              )
            ),
            React.createElement(
              'li',
              null,
              React.createElement(
                'a',
                {
                  href: profile.cvUrl,
                  download: 'Ritul-Sawant-CV.pdf',
                  className: 'contact-link-row'
                },
                React.createElement('span', { className: 'contact-link-label' }, 'Curriculum Vitae'),
                React.createElement('span', { className: 'contact-link-val' }, 'Download Verified CV (PDF) ↓')
              )
            ),
            React.createElement(
              'li',
              null,
              React.createElement(
                'div',
                { className: 'contact-link-row' },
                React.createElement('span', { className: 'contact-link-label' }, 'Location'),
                React.createElement('span', { className: 'contact-link-val' }, profile.location)
              )
            )
          )
        )
      )
    ),
    React.createElement(
      'footer',
      { className: 'site-footer', role: 'contentinfo' },
      React.createElement(
        'div',
        { className: 'container' },
        React.createElement(
          'div',
          { className: 'footer-top' },
          React.createElement(
            'a',
            {
              href: '#/',
              className: 'wordmark',
              style: { fontSize: '1.35rem' },
              onClick: (e) => {
                e.preventDefault();
                onNavigate(null);
              }
            },
            profile.name,
            React.createElement('span', { className: 'wordmark-square', 'aria-hidden': 'true' })
          ),
          React.createElement(
            'ul',
            { className: 'footer-nav', 'aria-label': 'Footer navigation' },
            footerLinks.map((lk) =>
              React.createElement(
                'li',
                { key: lk.label },
                React.createElement(
                  'a',
                  {
                    href: lk.id ? '#' + lk.id : '#/',
                    onClick: (e) => {
                      e.preventDefault();
                      onNavigate(lk.id);
                    }
                  },
                  lk.label
                )
              )
            )
          )
        ),
        React.createElement(
          'div',
          { className: 'footer-bottom' },
          React.createElement('span', null, 'ISSUE NO. 01 / 2026 — ' + profile.shortLocation.toUpperCase()),
          React.createElement('p', { className: 'footer-disclaimer' }, profile.disclaimer)
        )
      )
    )
  );
}

// --- 4. Main App Container ---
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

    const handleScrollSpy = () => {
      const links = document.querySelectorAll('.nav-link[data-nav-id]');
      if (!links.length) return;
      const ids = ['top', 'work', 'experience', 'about', 'credentials', 'contact'];
      let current = 'top';
      if (window.scrollY >= 120) {
        ids.forEach((id) => {
          const sec = document.getElementById(id);
          if (sec) {
            const top = sec.getBoundingClientRect().top;
            if (top <= 180) current = id;
          }
        });
      }
      links.forEach((link) => {
        const active = link.getAttribute('data-nav-id') === current;
        link.classList.toggle('is-active', active);
      });
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('scroll', handleScrollSpy);
    };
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
      React.createElement(Hero, {
        profile: portfolioData.profile,
        onNavigate: handleNavigate
      }),
      React.createElement(WebsitesAndJourney, {
        projects: portfolioData.projects,
        journey: portfolioData.journey
      }),
      React.createElement(AboutFeature, {
        profile: portfolioData.profile
      }),
      React.createElement(CredentialsAndToolkit, {
        credentials: portfolioData.credentials,
        tools: portfolioData.tools
      }),
      React.createElement(ContactAndFooter, {
        profile: portfolioData.profile,
        onNavigate: handleNavigate
      })
    )
  );
}

// --- 5. Mount ---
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
