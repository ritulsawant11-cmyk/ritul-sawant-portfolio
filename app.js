/**
 * Ritul Sawant — Personal Portfolio
 * Espresso Brown, Butter Yellow & Persimmon Orange Edition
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
    cvUrl: '/ritul-sawant-cv.pdf',
    // Swap aboutVisualUrl with your own portrait photo anytime (e.g. 'public/assets/portrait.jpg')
    aboutVisualUrl: 'public/assets/about-editorial.jpg?v=16',
    targetRoles: [
      'Strategic Partnerships Associate',
      'Partnerships Coordinator',
      'Client Relations',
      'Market Research',
      'Partner Operations'
    ],
    heroParagraph:
      "Part economist, part matchmaker. I research markets and partnerships across food, fashion, sports and finance, then work out who belongs together. By day I explain workplace pensions in plain English at Diligenta. The rest of the time I'm mapping the collabs that click.",
    disclaimer:
      'Personal career portfolio. Independent research and career evidence—not a financial advice service, consultancy, pension scheme provider, or software agency.'
  },

  projects: [
    {
      index: '01',
      slug: 'partnership-lab',
      title: 'Partnership Lab',
      tags: ['Food', 'Fashion', 'Sports', 'Finance'],
      summary:
        'Independent market and partnership research across food, fashion, sports and finance.',
      liveUrl: 'https://partnership-lab.vercel.app/#/',
      imageUrl:
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=85',
      imageAlt: 'Editorial architectural studio interior representing Partnership Lab market research'
    },
    {
      index: '02',
      slug: 'pension-steps',
      title: 'PensionSteps',
      tags: ['Pensions', 'Customer Ops', 'Interactive'],
      summary:
        'An interactive website helping workplace pension members prepare for common customer-service enquiries.',
      liveUrl: 'https://ritul-sawant-portfolio.vercel.app/pension-steps/',
      imageUrl:
        'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=85',
      imageAlt: 'Warm editorial workspace representing PensionSteps enquiry preparation tool'
    },
    {
      index: '03',
      slug: 'snoozebrew-cafe',
      title: 'SnoozeBrew Café',
      tags: ['Marketing', 'Web Game', 'Interactive'],
      summary:
        'A cozy storybook browser game teaching real-world startup marketing fundamentals across six interactive launch days.',
      liveUrl: 'https://snoozebrew-game.vercel.app/',
      imageUrl: 'public/assets/snoozebrew-preview.jpg',
      imageAlt: 'SnoozeBrew Café cozy marketing browser game featuring Bear Manager and café storefront'
    },
    {
      index: '04',
      slug: 'marketing-lab',
      title: 'Marketing Lab',
      tags: ['Food', 'Fashion', 'Lifestyle', 'Sports'],
      summary:
        'Independent market research and speculative marketing campaign ideas across food, fashion, lifestyle and sports.',
      liveUrl: 'https://marketingportfolio-umber.vercel.app/',
      imageUrl:
        'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=85',
      imageAlt: 'Editorial notebook and fountain pen representing Marketing Lab research and campaign planning'
    }
  ],

  capsuleItems: [
    'Diligenta',
    'University of Stirling',
    'Oxford Saïd',
    'Univ. of Michigan',
    'Microsoft Excel',
    'Bancs · LMT · WorkSmart'
  ],

  experienceBlocks: [
    {
      heading: 'Diligenta · Pensions Service Advisor',
      meta: '2025–Present · Stirling, Scotland',
      copy:
        'Supporting corporate Defined Contribution (DC) workplace pension and AVC members in an FCA-regulated environment—explaining complex processes in plain English, verifying Letters of Authority (LOA), and maintaining audit accuracy across Bancs, LMT, and WorkSmart under Consumer Duty and GDPR.'
    },
    {
      heading: "Domino's · Store Manager",
      meta: '2024–2025 · Stirling, Scotland',
      copy:
        'Managed daily store operations, supervised shifts of up to 15 colleagues under peak demand, resolved front-line customer issues calmly, and reconciled daily cash takings of approximately £5,000 with strict banking controls.'
    },
    {
      heading: 'Education · Stirling & Goa',
      meta: '2018–2025 · Economics & Sports Mgmt',
      copy:
        'MSc Sports Management at the University of Stirling (2022–2025: strategic governance, stakeholder engagement, policy analysis) and BA (Hons) Economics at Parvatibai Chowgule College (2018–2021: micro/macroeconomics, statistics, quantitative analysis).'
    },
    {
      heading: 'Markets, Research & Toolkit',
      meta: 'Food · Fashion · Sports · Finance',
      copy:
        'Independent market and partnership research across food, fashion, sports and finance. Confirmed toolkit includes Microsoft Excel (VLOOKUP, XLOOKUP, pivot tables), Microsoft Word, PowerPoint & Outlook, cash reconciliation, and AI-assisted web prototyping.'
    }
  ],

  credentials: [
    {
      kicker: 'Verified Coursera · Sep 2026',
      title: 'AI Governance',
      body: 'Executive education covering algorithmic accountability, governance frameworks, and international risk and regulatory compliance (Credential ID TA2SPQ9NXQ7E).',
      issuer: 'Saïd Business School, University of Oxford',
      verificationUrl: 'https://coursera.org/verify/TA2SPQ9NXQ7E'
    },
    {
      kicker: 'Verified Coursera · Sep 2026',
      title: 'Generative AI: Governance, Policy & Regulation',
      body: 'Policy trends, institutional AI risk frameworks, and emerging international regulatory approaches (Credential ID SOT2WGCNHEBB).',
      issuer: 'University of Michigan',
      verificationUrl: 'https://coursera.org/verify/SOT2WGCNHEBB'
    },
    {
      kicker: 'Completed Jun 2026',
      title: 'Investment Banking & Retirement Planning',
      body: 'Investment Banking: Financial Analysis and Valuation (University of Illinois Urbana-Champaign via Coursera) alongside Retirement Planning Made Easy (The Open University).',
      issuer: 'UIUC & The Open University',
      verificationUrl: null
    }
  ]
};

// --- 3. Minimal SVG Icons ---
function CircleIcon({ kind }) {
  const common = {
    width: '20',
    height: '20',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2',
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
    React.createElement('path', { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }),
    React.createElement('polyline', { points: '14 2 14 8 20 8' }),
    React.createElement('line', { x1: '12', y1: '18', x2: '12', y2: '12' }),
    React.createElement('polyline', { points: '9 15 12 18 15 15' })
  );
}

// --- 4. Sections ---
function Header({ onNavigate }) {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const navItems = [
    { label: 'about', id: 'about' },
    { label: 'websites', id: 'work' },
    { label: 'experience', id: 'experience' },
    { label: 'credentials', id: 'credentials' },
    { label: 'contact', id: 'contact' }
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
            className: 'brand-link',
            onClick: (e) => handleNavClick(e, null)
          },
          React.createElement('span', { className: 'brand-dot', 'aria-hidden': 'true' }),
          'ritul sawant'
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
          { className: 'header-actions' },
          React.createElement(
            'a',
            {
              href: portfolioData.profile.cvUrl,
              download: 'Ritul-Sawant-CV.pdf',
              className: 'btn-butter',
              'aria-label': 'Download Ritul Sawant CV (PDF)'
            },
            'download cv ↓'
          ),
          React.createElement(
            'button',
            {
              type: 'button',
              className: 'mobile-toggle',
              'aria-expanded': menuOpen ? 'true' : 'false',
              onClick: () => setMenuOpen(!menuOpen)
            },
            menuOpen ? 'close' : 'menu'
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
    { className: 'hero-band', id: 'top', 'aria-label': 'Introduction' },
    React.createElement(
      'div',
      { className: 'container' },
      React.createElement(
        'div',
        { className: 'hero-type-lockup' },
        React.createElement('span', { className: 'hero-kicker-butter', 'aria-hidden': 'true' }, 'markets &'),
        React.createElement('span', { className: 'hero-giant-orange', 'aria-hidden': 'true' }, 'partnerships'),
        React.createElement('div', { className: 'hero-script-butter', 'aria-label': profile.name }, profile.name)
      ),
      React.createElement(
        'div',
        { className: 'hero-bottom-row' },
        React.createElement(
          'div',
          { className: 'hero-tagline-col' },
          React.createElement(
            'h1',
            { className: 'hero-tagline', 'aria-label': profile.headline },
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
          React.createElement('p', { className: 'hero-subtitle' }, profile.subtitle),
          React.createElement(
            'div',
            { className: 'hero-cta-row' },
            React.createElement(
              'a',
              {
                href: '#work',
                className: 'btn-orange',
                onClick: (e) => {
                  e.preventDefault();
                  onNavigate('work');
                }
              },
              'Explore Websites ↓'
            ),
            React.createElement(
              'a',
              {
                href: profile.cvUrl,
                download: 'Ritul-Sawant-CV.pdf',
                className: 'btn-butter'
              },
              'Download CV (PDF) ↓'
            )
          )
        ),
        React.createElement(
          'div',
          { className: 'hero-social-circles', 'aria-label': 'Direct links' },
          React.createElement(
            'a',
            {
              href: 'mailto:' + profile.email,
              className: 'social-circle accent',
              'aria-label': 'Email Ritul Sawant'
            },
            React.createElement(CircleIcon, { kind: 'mail' })
          ),
          React.createElement(
            'a',
            {
              href: profile.linkedInUrl,
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'social-circle',
              'aria-label': 'Ritul Sawant LinkedIn profile'
            },
            React.createElement(CircleIcon, { kind: 'linkedin' })
          ),
          React.createElement(
            'a',
            {
              href: profile.cvUrl,
              download: 'Ritul-Sawant-CV.pdf',
              className: 'social-circle',
              'aria-label': 'Download verified CV PDF'
            },
            React.createElement(CircleIcon, { kind: 'cv' })
          )
        )
      )
    )
  );
}

function AboutBand({ profile }) {
  return React.createElement(
    'section',
    { className: 'about-band', id: 'about', 'aria-labelledby': 'about-heading' },
    React.createElement(
      'div',
      { className: 'container' },
      React.createElement(
        'div',
        { className: 'about-grid' },
        React.createElement(
          'div',
          { className: 'about-left' },
          React.createElement(
            'h2',
            { id: 'about-heading', className: 'about-big-heading' },
            'hi',
            React.createElement('br', null),
            "i'm ritul!"
          ),
          React.createElement(
            'div',
            { className: 'about-meta-strip' },
            React.createElement('span', { className: 'about-role-kicker' }, profile.subtitle),
            React.createElement('span', { className: 'about-location-line' }, profile.shortLocation + ', UK')
          ),
          React.createElement('p', { className: 'about-summary-text' }, profile.heroParagraph),
          React.createElement(
            'div',
            { className: 'about-chips-row' },
            profile.targetRoles.map((role) =>
              React.createElement('span', { key: role, className: 'about-role-chip' }, role)
            )
          )
        ),
        React.createElement(
          'div',
          { className: 'about-right' },
          React.createElement(
            'div',
            { className: 'espresso-dots-pill', 'aria-hidden': 'true' },
            React.createElement('i', null),
            React.createElement('i', null),
            React.createElement('i', null)
          ),
          React.createElement(
            'div',
            { className: 'about-photo-card' },
            React.createElement('img', {
              src: profile.aboutVisualUrl,
              alt: 'Warm butter yellow and espresso editorial desk still life'
            })
          )
        )
      )
    )
  );
}

function WebsitesShowcase({ projects, capsuleItems }) {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'section',
      { className: 'work-band', id: 'work', 'aria-labelledby': 'work-heading' },
      React.createElement(
        'div',
        { className: 'container' },
        React.createElement(
          'div',
          { className: 'work-header' },
          React.createElement('h2', { id: 'work-heading', className: 'work-heading' }, 'Websites & Interactive Projects'),
          React.createElement(
            'p',
            { className: 'work-intro' },
            'A selection of websites and interactive tools I have created, bringing together strategic research, pensions knowledge, and practical customer-focused ideas.'
          )
        ),
        React.createElement(
          'div',
          { className: 'bento-websites-grid' },
          projects.map((project) =>
            React.createElement(
              'article',
              { key: project.slug, className: 'bento-website-card' },
              React.createElement(
                'div',
                { className: 'bento-media' },
                React.createElement('img', {
                  src: project.imageUrl,
                  alt: project.imageAlt,
                  loading: 'lazy'
                }),
                React.createElement('span', { className: 'bento-index-badge' }, project.index)
              ),
              React.createElement(
                'div',
                { className: 'bento-body' },
                React.createElement(
                  'div',
                  null,
                  React.createElement(
                    'div',
                    { className: 'bento-tags' },
                    project.tags.map((tag) =>
                      React.createElement('span', { key: tag, className: 'bento-tag' }, tag)
                    )
                  ),
                  React.createElement('h3', { className: 'bento-title' }, project.title),
                  React.createElement('p', { className: 'bento-desc' }, project.summary)
                ),
                React.createElement(
                  'a',
                  {
                    href: project.liveUrl,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'btn-orange bento-cta',
                    'aria-label': 'Visit ' + project.title + ' in a new tab'
                  },
                  'Visit Website ↗'
                )
              )
            )
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'pill-strip-section', 'aria-label': 'Key institutions and operational tools' },
      React.createElement(
        'div',
        { className: 'container' },
        React.createElement(
          'div',
          { className: 'butter-capsule-bar' },
          capsuleItems.map((item) =>
            React.createElement(
              'span',
              { key: item, className: 'capsule-item' },
              React.createElement('span', { className: 'capsule-dot', 'aria-hidden': 'true' }),
              item
            )
          )
        )
      )
    )
  );
}

function ExperienceAndCredentials({ experienceBlocks, credentials }) {
  return React.createElement(
    'section',
    { className: 'details-band', id: 'experience', 'aria-label': 'Experience and verified credentials' },
    React.createElement(
      'div',
      { className: 'container' },
      React.createElement(
        'div',
        { className: 'details-split' },
        // Left: 2x2 Italic-Headed Experience & Toolkit Grid
        React.createElement(
          'div',
          { className: 'details-2x2', id: 'skills' },
          experienceBlocks.map((blk) =>
            React.createElement(
              'article',
              { key: blk.heading, className: 'detail-block' },
              React.createElement('h3', { className: 'detail-heading' }, blk.heading),
              React.createElement('div', { className: 'detail-meta' }, blk.meta),
              React.createElement('p', { className: 'detail-copy' }, blk.copy)
            )
          )
        ),
        // Right: Stacked Butter-Yellow Speech-Bubble Verified Credentials
        React.createElement(
          'div',
          { className: 'speech-stack', id: 'credentials' },
          credentials.map((cert) =>
            React.createElement(
              'article',
              { key: cert.title, className: 'speech-bubble' },
              React.createElement('div', { className: 'speech-kicker' }, cert.kicker),
              React.createElement('h3', { className: 'speech-title' }, cert.title),
              React.createElement('p', { className: 'speech-body' }, cert.body),
              React.createElement(
                'div',
                { className: 'speech-footer' },
                React.createElement('span', { className: 'speech-issuer' }, cert.issuer),
                cert.verificationUrl
                  ? React.createElement(
                      'a',
                      {
                        href: cert.verificationUrl,
                        target: '_blank',
                        rel: 'noopener noreferrer',
                        className: 'speech-verify'
                      },
                      'Verify ↗'
                    )
                  : null
              )
            )
          )
        )
      )
    )
  );
}

function ContactFooter({ profile }) {
  return React.createElement(
    'footer',
    { className: 'contact-band', id: 'contact', role: 'contentinfo' },
    React.createElement(
      'div',
      { className: 'container' },
      React.createElement(
        'div',
        { className: 'contact-top' },
        React.createElement(
          'h2',
          { className: 'contact-display' },
          "let's",
          React.createElement('br', null),
          'talk',
          React.createElement('span', null, '.')
        ),
        React.createElement(
          'div',
          { className: 'contact-right' },
          React.createElement(
            'p',
            { className: 'contact-lead' },
            'Open to early-career roles in strategic partnerships, client relations, market research, and financial-services operations across the UK.'
          ),
          React.createElement(
            'div',
            { className: 'contact-actions' },
            React.createElement(
              'a',
              { href: 'mailto:' + profile.email, className: 'btn-orange' },
              profile.email
            ),
            React.createElement(
              'a',
              {
                href: profile.linkedInUrl,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'btn-espresso'
              },
              'LinkedIn ↗'
            ),
            React.createElement(
              'a',
              {
                href: profile.cvUrl,
                download: 'Ritul-Sawant-CV.pdf',
                className: 'btn-espresso'
              },
              'Download CV ↓'
            )
          )
        )
      ),
      React.createElement(
        'div',
        { className: 'footer-bottom' },
        React.createElement('span', null, profile.name + ' · ' + profile.location),
        React.createElement('p', { className: 'footer-disclaimer' }, profile.disclaimer)
      )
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
    React.createElement(Header, { onNavigate: handleNavigate }),
    React.createElement(
      'main',
      { id: 'main-content', role: 'main' },
      React.createElement(Hero, {
        profile: portfolioData.profile,
        onNavigate: handleNavigate
      }),
      React.createElement(AboutBand, {
        profile: portfolioData.profile
      }),
      React.createElement(WebsitesShowcase, {
        projects: portfolioData.projects,
        capsuleItems: portfolioData.capsuleItems
      }),
      React.createElement(ExperienceAndCredentials, {
        experienceBlocks: portfolioData.experienceBlocks,
        credentials: portfolioData.credentials
      })
    ),
    React.createElement(ContactFooter, {
      profile: portfolioData.profile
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
