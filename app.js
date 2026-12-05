/**
 * Ritul Sawant — Personal Portfolio
 * Cream, Espresso & Sky-Blue Interactive Folder-Stack Edition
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
    aboutVisualUrl: 'public/assets/about-editorial.jpg?v=13',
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
      category: 'Research Website',
      tags: ['Food', 'Fashion', 'Sports', 'Finance'],
      previewHeadline: 'Mapping the collabs that click across four industries.',
      previewChips: ['Partner Fit', 'Market Signals', 'Pilot Models'],
      summary:
        'Independent market and partnership research across food, fashion, sports and finance.',
      liveUrl: 'https://partnership-lab.vercel.app/#/',
      displayUrl: 'partnership-lab.vercel.app',
      theme: 'theme-partnership',
    },
    {
      index: '02',
      slug: 'pension-steps',
      title: 'PensionSteps',
      subtitle: 'Customer Enquiry Preparation',
      category: 'Interactive Tool',
      tags: ['Pensions', 'Customer Ops', 'Interactive'],
      previewHeadline: 'Your workplace pension enquiry, organised before you call.',
      previewChips: ['Guided Checklist', 'Plain English', 'Member Prep'],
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
      subtitle: 'Interactive Educational Game',
      category: 'Web Game',
      tags: ['Education', 'Web Game', 'Workplace Pensions'],
      previewHeadline: 'Follow everyday workplace pension decisions through story.',
      previewChips: ['Story Choices', 'Zero Timers', 'Free Retries'],
      summary:
        'A story-based educational web game exploring everyday workplace pension decisions.',
      liveUrl: 'https://ritul-sawant-portfolio.vercel.app/pension-quest/',
      displayUrl: '/pension-quest',
      theme: 'theme-quest',
    }
  ],

  experienceCardsLeft: [
    {
      kicker: '2025–Present · Stirling',
      title: 'Diligenta · Pensions Service Advisor',
      body: 'Supporting corporate Defined Contribution (DC) workplace pension and AVC members in an FCA-regulated environment. Verifying Letters of Authority (LOA), maintaining audit trails across Bancs, LMT, and WorkSmart, and applying Consumer Duty and GDPR standards.'
    },
    {
      kicker: '2024–2025 · Stirling',
      title: "Domino's · Store Manager",
      body: 'Managed daily store operations, supervised shifts of up to 15 team members during peak demand, resolved customer issues calmly, and reconciled daily cash takings of approximately £5,000 with strict banking controls.'
    },
    {
      kicker: 'Education · 2018–2025',
      title: 'University of Stirling & Chowgule College',
      body: 'MSc Sports Management at University of Stirling (2022–2025: strategic governance, policy analysis, stakeholder engagement) and BA (Hons) Economics at Parvatibai Chowgule College (2018–2021: micro/macroeconomics, statistics, quantitative analysis).'
    }
  ],

  experienceCardsRight: [
    {
      kicker: 'Tools & Systems',
      title: 'Operational & Analytical Toolkit',
      body: 'Microsoft Excel (intermediate: VLOOKUP, XLOOKUP, pivot tables), Microsoft Word, PowerPoint & Outlook, Bancs pension administration, LMT & WorkSmart workflow tools, cash reconciliation, and AI-assisted web prototyping.'
    },
    {
      kicker: 'Verified Coursera · Sep 2026',
      title: 'Oxford Saïd & University of Michigan',
      body: 'AI Governance (Saïd Business School, University of Oxford · ID TA2SPQ9NXQ7E) and Generative AI: Governance, Policy, and Emerging Regulation (University of Michigan · ID SOT2WGCNHEBB).',
      links: [
        { label: 'Verify Oxford ↗', url: 'https://coursera.org/verify/TA2SPQ9NXQ7E' },
        { label: 'Verify Michigan ↗', url: 'https://coursera.org/verify/SOT2WGCNHEBB' }
      ]
    },
    {
      kicker: 'Further Study · Jun 2026',
      title: 'UIUC & The Open University',
      body: 'Investment Banking: Financial Analysis and Valuation (University of Illinois Urbana-Champaign via Coursera) and Retirement Planning Made Easy (The Open University, OpenLearn).'
    }
  ]
};

// --- 3. Reusable Components ---
function DotsPill({ className }) {
  return React.createElement(
    'div',
    { className: 'dots-pill' + (className ? ' ' + className : ''), 'aria-hidden': 'true' },
    React.createElement('i', null),
    React.createElement('i', null),
    React.createElement('i', null)
  );
}

function Header({ onNavigate }) {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const navItems = [
    { label: 'about', id: 'about' },
    { label: 'websites', id: 'work' },
    { label: 'experience', id: 'experience' },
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
              className: 'btn-pill-brown',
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

// Slide 1: Hero (Cream Canvas, Giant Sky-Blue Display + Flowing Espresso Script)
function Hero({ profile, onNavigate }) {
  return React.createElement(
    'section',
    { className: 's1', id: 'top', 'aria-label': 'Introduction' },
    React.createElement(
      'div',
      { className: 'hero-inner' },
      React.createElement(
        'div',
        { className: 'hero-type-stage' },
        React.createElement('span', { className: 'hero-kicker-blue', 'aria-hidden': 'true' }, 'economics &'),
        React.createElement('span', { className: 'hero-giant-blue', 'aria-hidden': 'true' }, 'partnerships'),
        React.createElement('div', { className: 'hero-script-overlay', 'aria-label': profile.name }, profile.name)
      ),
      React.createElement(
        'div',
        { className: 'hero-bottom-bar' },
        React.createElement(
          'div',
          { className: 'hero-subline-col' },
          React.createElement(
            'h1',
            { className: 'hero-positioning', 'aria-label': profile.headline },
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
          React.createElement('p', { className: 'hero-meta-note' }, profile.subtitle)
        ),
        React.createElement(
          'div',
          { className: 'hero-quick-links' },
          React.createElement(
            'a',
            {
              href: '#work',
              className: 'btn-pill-brown',
              onClick: (e) => {
                e.preventDefault();
                onNavigate('work');
              }
            },
            'explore websites ↓'
          ),
          React.createElement(
            'a',
            {
              href: profile.linkedInUrl,
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'btn-pill-outline'
            },
            'linkedin ↗'
          ),
          React.createElement(
            'a',
            {
              href: 'mailto:' + profile.email,
              className: 'btn-pill-outline'
            },
            'email'
          )
        )
      )
    )
  );
}

// Slide 2: About (Deep Espresso Brown, Huge Cream "hi / i'm ritul!", Rounded Visual + Sky-Blue 3-Dot Pill)
function AboutSlide({ profile }) {
  return React.createElement(
    'section',
    { className: 's2', id: 'about', 'aria-labelledby': 'about-heading' },
    React.createElement(
      'div',
      { className: 'about-grid' },
      React.createElement(
        'div',
        { className: 'about-left' },
        React.createElement(
          'h2',
          { id: 'about-heading', className: 'about-big-title' },
          'hi',
          React.createElement('br', null),
          "i'm ritul!"
        ),
        React.createElement(
          'div',
          null,
          React.createElement('p', { className: 'about-summary-lead' }, profile.heroParagraph),
          React.createElement(
            'div',
            { className: 'about-role-chips' },
            profile.targetRoles.map((role) =>
              React.createElement('span', { key: role, className: 'about-chip' }, role)
            )
          )
        )
      ),
      React.createElement(
        'div',
        { className: 'about-right' },
        React.createElement(DotsPill, { className: 'about-pill-float' }),
        React.createElement(
          'div',
          { className: 'about-photo-frame' },
          React.createElement('img', {
            src: profile.aboutVisualUrl,
            alt: 'Minimalist butter yellow, baby blue and burgundy editorial desk still life'
          })
        )
      )
    )
  );
}

// Slide 3: Interactive Sliding Folder-Tab Website Stack (Cream Canvas)
function WebsiteFolderStack({ projects }) {
  const selectFolder = (e, idx) => {
    const track = e.currentTarget && e.currentTarget.closest ? e.currentTarget.closest('.folder-track') : null;
    if (!track) return;
    const items = track.querySelectorAll('.folder-item');
    items.forEach((node, i) => {
      const active = i === idx;
      node.classList.toggle('on', active);
      node.setAttribute('aria-expanded', active ? 'true' : 'false');
    });
  };

  return React.createElement(
    'section',
    { className: 's3', id: 'work', 'aria-labelledby': 'work-heading' },
    React.createElement(
      'div',
      { className: 'work-inner' },
      React.createElement(
        'div',
        { className: 'work-header' },
        React.createElement('h2', { id: 'work-heading', className: 'work-title' }, 'Websites & Interactive Projects'),
        React.createElement(
          'p',
          { className: 'work-intro' },
          'A selection of websites and interactive tools I have created, bringing together strategic research, pensions knowledge, and practical customer-focused ideas.'
        )
      ),
      React.createElement(
        'div',
        { className: 'folder-track', role: 'region', 'aria-label': 'Interactive website folders' },
        projects.map((project, idx) => {
          const isOpen = idx === 0;
          return React.createElement(
            'article',
            {
              key: project.slug,
              className: 'folder-item' + (isOpen ? ' on' : ''),
              tabIndex: 0,
              'aria-expanded': isOpen ? 'true' : 'false',
              onMouseEnter: (e) => selectFolder(e, idx),
              onFocus: (e) => selectFolder(e, idx),
              onClick: (e) => selectFolder(e, idx),
              onKeyDown: (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  selectFolder(e, idx);
                }
              }
            },
            // Curved Sky-Blue File-Folder Spine Tab
            React.createElement(
              'div',
              { className: 'folder-spine' },
              React.createElement('span', { className: 'folder-num' }, project.index),
              React.createElement('span', { className: 'folder-vertical-label' }, project.title),
              React.createElement(
                'span',
                { className: 'folder-brand-spine', 'aria-hidden': 'true' },
                idx === 0 ? 'websites' : project.category
              )
            ),
            // Expanded Website Preview & Floating Cream Info Card
            React.createElement(
              'div',
              { className: 'folder-media ' + project.theme },
              React.createElement(
                'div',
                { className: 'folder-preview-top' },
                React.createElement(
                  'div',
                  { className: 'folder-browser-bar', 'aria-hidden': 'true' },
                  React.createElement(
                    'div',
                    { className: 'browser-dots' },
                    React.createElement('span', null),
                    React.createElement('span', null),
                    React.createElement('span', null)
                  ),
                  React.createElement('span', { className: 'browser-url' }, project.displayUrl)
                ),
                React.createElement('div', { className: 'preview-visual-title' }, project.previewHeadline),
                React.createElement(
                  'div',
                  { className: 'preview-chips-row' },
                  project.previewChips.map((chip) =>
                    React.createElement('span', { key: chip, className: 'preview-mini-chip' }, chip)
                  )
                )
              ),
              React.createElement(
                'div',
                { className: 'folder-info-card' },
                React.createElement(
                  'div',
                  { className: 'folder-info-head' },
                  React.createElement('span', { className: 'folder-info-cat' }, project.index + ' · ' + project.subtitle)
                ),
                React.createElement('h3', { className: 'folder-info-title' }, project.title),
                React.createElement('p', { className: 'folder-info-desc' }, project.summary),
                React.createElement(
                  'div',
                  { className: 'folder-info-footer' },
                  React.createElement(
                    'div',
                    { className: 'folder-tags' },
                    project.tags.map((tag) =>
                      React.createElement('span', { key: tag, className: 'folder-tag-pill' }, tag)
                    )
                  ),
                  React.createElement(
                    'a',
                    {
                      href: project.liveUrl,
                      target: '_blank',
                      rel: 'noopener noreferrer',
                      className: 'btn-visit-site',
                      onClick: (e) => e.stopPropagation(),
                      'aria-label': 'Visit ' + project.title + ' in a new tab'
                    },
                    'Visit Website ↗'
                  )
                )
              )
            )
          );
        })
      ),
      React.createElement('p', { className: 'folder-hint' }, 'Hover or tap any folder tab to slide it open.')
    )
  );
}

// Slide 4: Experience, About Details & Verified Credentials (Deep Espresso + Sky-Blue Rounded Cards)
function ExperienceSlide({ profile, leftCards, rightCards }) {
  const renderCard = (card, idx) =>
    React.createElement(
      'article',
      { key: idx, className: 'pcard' },
      React.createElement('span', { className: 'pcard-kicker' }, card.kicker),
      React.createElement('h3', { className: 'pcard-title' }, card.title),
      React.createElement('p', { className: 'pcard-body' }, card.body),
      card.links
        ? React.createElement(
            'div',
            { className: 'pcard-links' },
            card.links.map((lk) =>
              React.createElement(
                'a',
                {
                  key: lk.url,
                  href: lk.url,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'pcard-verify-link'
                },
                lk.label
              )
            )
          )
        : null
    );

  return React.createElement(
    'section',
    { className: 's4', id: 'experience', 'aria-labelledby': 'experience-heading' },
    React.createElement(
      'div',
      { className: 'exp-layout' },
      React.createElement(
        'div',
        { className: 'exp-left' },
        React.createElement(
          'h2',
          { id: 'experience-heading', className: 'exp-heading' },
          'experience',
          React.createElement('br', null),
          '& craft.'
        ),
        React.createElement(
          'div',
          { className: 'exp-about-stack' },
          profile.aboutText.map((para, i) => React.createElement('p', { key: i }, para))
        ),
        React.createElement(
          'div',
          { className: 'exp-left-actions' },
          React.createElement(DotsPill, null),
          React.createElement(
            'a',
            {
              href: profile.cvUrl,
              download: 'Ritul-Sawant-CV.pdf',
              className: 'btn-pill-blue'
            },
            'download cv (pdf) ↓'
          )
        )
      ),
      React.createElement(
        'div',
        { className: 'pcard-grid', id: 'skills' },
        React.createElement(
          'div',
          { className: 'pcard-col' },
          leftCards.map(renderCard)
        ),
        React.createElement(
          'div',
          { className: 'pcard-col stagger' },
          rightCards.map(renderCard)
        )
      )
    )
  );
}

// Slide 5: Closing Contact (Crisp White, Giant Sky-Blue + Espresso Script "let's talk")
function ContactSlide({ profile }) {
  return React.createElement(
    'footer',
    { className: 's5', id: 'contact', role: 'contentinfo' },
    React.createElement(
      'div',
      { className: 'contact-inner' },
      React.createElement(
        'div',
        { className: 'contact-stage' },
        React.createElement(
          'div',
          { className: 'contact-giant-lines', 'aria-label': 'Good collabs start with a hello.' },
          React.createElement('span', { className: 'contact-giant-line' }, 'good collabs'),
          React.createElement('span', { className: 'contact-giant-line' }, 'start with a'),
          React.createElement('span', { className: 'contact-giant-line' }, 'hello.')
        ),
        React.createElement(
          'div',
          { className: 'contact-right-cta' },
          React.createElement('div', { className: 'contact-script' }, "let's talk"),
          React.createElement(
            'div',
            { className: 'contact-pills-row' },
            React.createElement(
              'a',
              { href: 'mailto:' + profile.email, className: 'btn-pill-brown' },
              profile.email
            ),
            React.createElement(
              'a',
              {
                href: profile.linkedInUrl,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'btn-pill-outline'
              },
              'linkedin ↗'
            ),
            React.createElement(
              'a',
              {
                href: profile.cvUrl,
                download: 'Ritul-Sawant-CV.pdf',
                className: 'btn-pill-outline'
              },
              'download cv ↓'
            )
          )
        )
      ),
      React.createElement(
        'div',
        { className: 'contact-footer-bar' },
        React.createElement('span', null, profile.name + ' · ' + profile.location),
        React.createElement('p', { className: 'contact-disclaimer' }, profile.disclaimer)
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
      React.createElement(AboutSlide, {
        profile: portfolioData.profile
      }),
      React.createElement(WebsiteFolderStack, {
        projects: portfolioData.projects
      }),
      React.createElement(ExperienceSlide, {
        profile: portfolioData.profile,
        leftCards: portfolioData.experienceCardsLeft,
        rightCards: portfolioData.experienceCardsRight
      })
    ),
    React.createElement(ContactSlide, {
      profile: portfolioData.profile
    })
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
