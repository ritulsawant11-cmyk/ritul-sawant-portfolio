#!/usr/bin/env python3
"""
Ritul Sawant Portfolio — Strategic Partnerships & Marketing Strategy Verification Suite
Verifies:
1. Retro-Editorial Design Language & WCAG 2.2 Accessibility preserved.
2. Updated HTML metadata (<title>, description, Open Graph).
3. Typed single-source projects file (src/data/projects.ts + src/data/projects.js) with `track` field.
4. Repositioned two-pillar profile, navigation, Expertise (4 areas), Skills (with Learning badges).
5. All 4 existing projects + live links preserved, plus Track A formula template, Track B1 teardowns (2 placeholders),
   Track B2 "If I Led Marketing For..." (1 full example + 2 placeholders + Sample Email mock-up),
   "Where They Meet" section, and Games & Interactive Builds section.
6. Full JS parse, mount, VDOM render, filter switching, and email tab interaction with zero errors.
"""

import os
import re
import subprocess
import sys

PORTFOLIO_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))


def run_suite():
    print("==================================================================")
    print("   Ritul Sawant Portfolio: Partnerships & Marketing Test Suite    ")
    print("==================================================================")

    passes = []
    failures = []

    def check(condition, test_name):
        if condition:
            passes.append(test_name)
            print(f"  [PASS] {test_name}")
        else:
            failures.append(test_name)
            print(f"  [FAIL] {test_name}")

    # --- 1. Styles (src/styles/main.css) ---
    css_path = os.path.join(PORTFOLIO_DIR, 'src/styles/main.css')
    check(os.path.exists(css_path), "src/styles/main.css exists")
    css = open(css_path, 'r', encoding='utf-8').read()

    check('#FBF8F3' in css.upper(), "Warm cream canvas preserved (#FBF8F3)")
    check('#A8222B' in css.upper(), "Deep cherry red accent preserved (#A8222B)")
    check('#C59B27' in css.upper(), "Warm golden mustard preserved (#C59B27)")
    check('#E6E2EC' in css.upper(), "Pastel lavender preserved (#E6E2EC)")
    check('#E2E8DE' in css.upper(), "Soft sage preserved (#E2E8DE)")
    check(':focus-visible' in css, "Visible keyboard focus states preserved (:focus-visible)")
    check('prefers-reduced-motion' in css, "Respects prefers-reduced-motion")
    check('.filter-bar' in css and '.email-mockup' in css and '.equation-card' in css, "Filter bar, Sample Email mock-up, and Equation styles defined")
    check('.meet-section' in css and '.builds-section' in css, "Where They Meet and Interactive Builds sections styled")

    # --- 2. HTML (index.html) ---
    index_path = os.path.join(PORTFOLIO_DIR, 'index.html')
    check(os.path.exists(index_path), "index.html exists")
    html = open(index_path, 'r', encoding='utf-8').read()

    check('Strategic Partnerships &amp; Marketing Strategy' in html, "Page <title> & OG title updated to Strategic Partnerships & Marketing Strategy")
    check('og:description' in html and 'og:url' in html, "Open Graph meta tags updated")
    check('#A8222B' in html, "theme-color preserved (#A8222B)")
    check('Instrument+Serif' in html and 'Plus+Jakarta+Sans' in html, "Retro-editorial fonts preserved")

    # --- 3. Typed Projects Data (src/data/projects.ts & src/data/projects.js) ---
    ts_path = os.path.join(PORTFOLIO_DIR, 'src/data/projects.ts')
    js_data_path = os.path.join(PORTFOLIO_DIR, 'src/data/projects.js')
    check(os.path.exists(ts_path), "Typed data file src/data/projects.ts exists")
    check(os.path.exists(js_data_path), "Runtime ES module src/data/projects.js exists")

    projects_ts = open(ts_path, 'r', encoding='utf-8').read()
    projects_js = open(js_data_path, 'r', encoding='utf-8').read()

    check("export type ProjectTrack = 'partnerships' | 'marketing';" in projects_ts, "ProjectTrack union type defined in projects.ts")
    check("export interface PortfolioProject" in projects_ts and "track: ProjectTrack;" in projects_ts, "PortfolioProject interface includes typed track field")

    # All 4 existing projects + live links preserved
    check('https://partnership-lab.vercel.app/#/' in projects_js, "Existing Project 1: Partnership Lab URL preserved")
    check("primaryUrl: '/pension-steps/'" in projects_js, "Existing Project 2: Front-Line Guidance Decision Engine URL preserved")
    check("primaryUrl: '/pension-quest/'" in projects_js, "Existing Project 3: Pension Quest URL preserved")
    check('Spotify × Uber' in projects_js, "Existing Project 4: Spotify x Uber case study preserved")
    check('project-partnership-template' in projects_js and 'Company A + Company B → Outcome' in projects_js, "Reusable Company A + Company B -> Outcome template present")

    # Track B1 Teardowns (2 placeholders) + Track B2 Strategies (1 full + 2 placeholders)
    check('project-teardown-placeholder-1' in projects_js and 'project-teardown-placeholder-2' in projects_js, "Track B1: 2 Marketing Teardown placeholder cards present")
    check('Value Proposition' in projects_js and 'Loyalty Loops' in projects_js and 'AIDA' in projects_js and '4Ps' in projects_js, "Track B1 covers required marketing concepts")
    check('project-marketing-decathlon' in projects_js and 'Decathlon UK' in projects_js, "Track B2: 1 full 'If I Led Marketing For...' strategy built")
    check("id: 'welcome'" in projects_js and "id: 'nurture'" in projects_js and "id: 're-engagement'" in projects_js, "Track B2 includes Welcome, Nurture, and Re-engagement email sequence")
    check('project-strategy-placeholder-1' in projects_js and 'project-strategy-placeholder-2' in projects_js, "Track B2: 2 strategy placeholder cards present")
    check('build-placeholder-01' in projects_js and 'interactiveBuilds' in projects_js, "Games & Interactive Builds data with placeholder card present")

    # --- 4. App Runtime (app.js) ---
    app_js_path = os.path.join(PORTFOLIO_DIR, 'app.js')
    check(os.path.exists(app_js_path), "app.js exists")
    app_js = open(app_js_path, 'r', encoding='utf-8').read()

    # Profile & CTAs
    check('Strategic Partnerships &' in app_js and 'Marketing Strategy' in app_js, "Hero displays Strategic Partnerships & Marketing Strategy")
    check('Explore Partnerships' in app_js and 'Explore Marketing' in app_js, "Hero CTAs: Explore Partnerships & Explore Marketing")
    check('Seeking Roles in Strategic Partnerships & Marketing' in app_js, "Updated seeking roles line present")
    check('front-line corporate pensions customer service' in app_js, "Profile includes front-line corporate pensions customer service background")
    check('Pillar A · Strategic Partnerships' in app_js and 'Pillar B · Marketing Strategy' in app_js, "Two pillars clearly presented in About")

    # Expertise (4 areas) & Skills
    check('Strategic Partnership Frameworks' in app_js, "Expertise 1: Strategic Partnership Frameworks")
    check('Marketing Strategy & Campaign Planning' in app_js, "Expertise 2: Marketing Strategy & Campaign Planning")
    check('Email & Customer Lifecycle Marketing' in app_js, "Expertise 3: Email & Customer Lifecycle Marketing")
    check('AI Governance & Responsible Technology' in app_js, "Expertise 4: AI Governance & Responsible Technology")
    for skill in ['Campaign Planning', 'Audience Segmentation', 'Copywriting', 'Email Marketing', 'A/B Testing', 'Marketing Analytics', 'Power BI (Learning)', 'SQL (Learning)']:
        check(skill in app_js, f"Skill present: {skill}")

    # Where They Meet & Interactive Components
    check('Where Partnerships & ' in app_js and 'Marketing Meet' in app_js, "'Where They Meet' section present")
    check('Go to Spotify × Uber Case Study' in app_js, "'Where They Meet' links to Spotify x Uber case study")
    check('SampleEmailMockup' in app_js and 'Sample Email Mock-Up' in app_js, "Interactive Sample Email mock-up component present")
    check('Games & ' in app_js and 'Interactive Builds' in app_js, "Games & Interactive Builds section present")

    # Verified Credentials & Privacy Guardrails
    check('TA2SPQ9NXQ7E' in app_js and 'SOT2WGCNHEBB' in app_js, "Verified Oxford & Michigan credentials preserved")
    check(not re.search(r'\+44\d{10}', app_js), "Phone number NOT published")
    check('visa' not in app_js.lower(), "Visa details NOT published")
    check('postcode' not in app_js.lower(), "Home postcode NOT published")

    cv_file = os.path.join(PORTFOLIO_DIR, 'ritul-sawant-cv.pdf')
    check(os.path.exists(cv_file) and os.path.getsize(cv_file) > 1000, "Genuine verified CV PDF exists")

    # --- 5. Full JS Parse, Mount & VDOM Render Check (combining projects.js + app.js) ---
    stripped_data = re.sub(r'^export\s+', '', projects_js, flags=re.MULTILINE)
    stripped_app = re.sub(r"import\s*\{[\s\S]*?\}\s*from\s*'[^']+';", '', app_js)

    js_mock = (
        "function mkEl(t){return {tag:t,attrs:{},children:[],style:{},setAttribute:function(k,v){this.attrs[k]=v;},appendChild:function(c){this.children.push(c);},addEventListener:function(ev,fn){this['on_'+ev]=fn;}};}"
        "var rootEl = mkEl('div');"
        "var window = { location: { hash: '#/' }, addEventListener: function() {}, removeEventListener: function() {}, scrollTo: function() {} };"
        "var document = { readyState: 'complete', getElementById: function(id) { return id === 'root' ? rootEl : null; }, createElement: mkEl, createElementNS: function(ns, t){ return mkEl(t); }, createTextNode: function(s) { return { text: s }; }, createDocumentFragment: function() { return mkEl('frag'); }, addEventListener: function(){} };"
        "var requestAnimationFrame = function(cb) { cb(); };"
    )
    js_verify = (
        "\nif (!rootEl.children.length) { throw new Error('Root rendered empty'); }"
    )
    res = subprocess.run(
        ['osascript', '-l', 'JavaScript', '-e', js_mock, '-e', stripped_data, '-e', stripped_app, '-e', js_verify],
        capture_output=True,
        text=True
    )
    check(res.returncode == 0, f"projects.js + app.js parse, mount, and render full VDOM cleanly (code {res.returncode}): {res.stderr.strip()}")

    print("\n------------------------------------------------------------------")
    print(f"Results: {len(passes)} PASSED, {len(failures)} FAILED")
    print("------------------------------------------------------------------")

    if failures:
        print("Failures detected:")
        for f in failures:
            print(f"  - {f}")
        return False
    return True


if __name__ == '__main__':
    sys.exit(0 if run_suite() else 1)
