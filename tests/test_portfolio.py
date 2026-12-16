#!/usr/bin/env python3
"""
Ritul Sawant Portfolio — Retro-Editorial Redesign Verification Suite
Verifies:
1. Retro-Editorial Palette: Warm Cream (#FBF8F3), Deep Cherry Red (#A8222B), Golden Mustard (#C59B27),
   Pastel Lavender (#E6E2EC), Soft Sage (#E2E8DE), Blush (#F5E6E8), Charcoal (#1E1E1E).
2. Accessibility: Semantic structure, skip-link, :focus-visible, prefers-reduced-motion.
3. Positioning Guardrails:
   - Strictly Economics, Strategic Partnerships, Operations & AI Governance
   - Zero visible references to financial services or pensions in index.html / visible app.js copy
   - No SQL, no phone number, no visa details, no street address
4. All 6 Page Sections & 4 Deep-Dive Case Studies:
   - Hero Cover, Executive Bio, Interactive Expertise Hub (4 cards),
     Partnership Lab, Operational Decision Engine, Scenario Learning Storybook, Spotify x Uber,
     Skills/Tooling/Certifications (Oxford Saïd, Michigan, UIUC, Stirling, Chowgule), Contact & Footer.
5. Full JS parse, mount, and VDOM render without errors.
"""

import os
import re
import subprocess
import sys

PORTFOLIO_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))


def run_suite():
    print("==========================================================")
    print("   Ritul Sawant Portfolio: Retro-Editorial Test Suite     ")
    print("==========================================================")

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

    check('#FBF8F3' in css.upper(), "Warm cream canvas defined (#FBF8F3)")
    check('#A8222B' in css.upper(), "Deep cherry red accent defined (#A8222B)")
    check('#C59B27' in css.upper(), "Warm golden mustard defined (#C59B27)")
    check('#E6E2EC' in css.upper(), "Pastel lavender defined (#E6E2EC)")
    check('#E2E8DE' in css.upper(), "Soft sage defined (#E2E8DE)")
    check('#F5E6E8' in css.upper(), "Blush badge accent defined (#F5E6E8)")
    check('#1E1E1E' in css.upper(), "Charcoal neutral text defined (#1E1E1E)")
    check(':focus-visible' in css, "Visible keyboard focus states defined (:focus-visible)")
    check('prefers-reduced-motion' in css, "Respects prefers-reduced-motion")
    check('.skip-link' in css, "Accessible skip-link styling defined")
    check('.browser-mockup' in css and '.phone-frame' in css and '.tablet-mockup' in css, "Layered device mockups styled")

    # --- 2. HTML (index.html) ---
    index_path = os.path.join(PORTFOLIO_DIR, 'index.html')
    check(os.path.exists(index_path), "index.html exists")
    html = open(index_path, 'r', encoding='utf-8').read()

    check('#A8222B' in html, "index.html theme-color matches deep cherry red (#A8222B)")
    check('Instrument+Serif' in html and 'Cormorant+Garamond' in html, "Editorial vintage serif fonts loaded")
    check('Plus+Jakarta+Sans' in html, "Geometric sans-serif font loaded")
    check('pension' not in html.lower(), "Zero references to pensions in index.html")
    check('financial services' not in html.lower(), "Zero references to financial services in index.html")

    # --- 3. App Runtime (app.js) ---
    app_js_path = os.path.join(PORTFOLIO_DIR, 'app.js')
    check(os.path.exists(app_js_path), "Standalone runtime app.js exists")
    app_js = open(app_js_path, 'r', encoding='utf-8').read()

    # Hero & Bio
    check('RITUL SAWANT' in app_js and 'PORTFOLIO' in app_js, "Hero cover displays RITUL SAWANT / PORTFOLIO")
    check('STRATEGIC PARTNERSHIPS' in app_js and 'AI GOVERNANCE' in app_js, "Hero tagline pill badges present")
    check('quantitative analysis' in app_js and 'with front-line operations.' in app_js, "Executive bio headline present")
    check('Seeking Roles in Strategic Partnerships & Partner Operations' in app_js, "Status pill present")

    # Expertise Hub
    check('Areas of ' in app_js and 'Specialisation' in app_js, "Expertise Hub header present")
    check('Strategic Partnership Frameworks' in app_js, "Expertise card 1 present")
    check('Operations & Process Optimization' in app_js, "Expertise card 2 present")
    check('Interactive Web Apps & Prototypes' in app_js, "Expertise card 3 present")
    check('AI Governance & Technology Policy' in app_js, "Expertise card 4 present")

    # 4 Deep-Dive Case Studies
    check('Partnership Lab: Strategic Capability' in app_js, "Project 1: Partnership Lab present")
    check('https://partnership-lab.vercel.app/#/' in app_js, "Partnership Lab live URL linked")
    check('Front-Line Guidance & ' in app_js and 'Customer Journey Decision Engine' in app_js, "Project 2: Decision Engine present")
    check('Branching Scenario & ' in app_js and 'Process Education Prototype' in app_js, "Project 3: Learning Storybook present")
    check('Spotify × Uber' in app_js and 'Cross-Platform Value Mechanics' in app_js, "Project 4: Spotify x Uber present")

    # Skills & Executive Certifications
    check('Partner Fit Evaluation' in app_js and 'Build-vs-Partner Economics' in app_js, "Strategic skills present")
    check('VLOOKUP/XLOOKUP' in app_js and 'React & TypeScript' in app_js, "Technical tooling present")
    check('SQL' not in app_js, "SQL excluded from confirmed skills")
    check('TA2SPQ9NXQ7E' in app_js and 'https://coursera.org/verify/TA2SPQ9NXQ7E' in app_js, "Oxford Saïd AI Governance verified link present")
    check('SOT2WGCNHEBB' in app_js and 'https://coursera.org/verify/SOT2WGCNHEBB' in app_js, "Univ. of Michigan Generative AI verified link present")
    check('University of Illinois Urbana-Champaign' in app_js, "UIUC Financial Analysis & Valuation present")
    check('University of Stirling' in app_js and 'Parvatibai Chowgule College' in app_js, "Stirling MSc and Chowgule BA Economics present")

    # Repositioning & Privacy Guardrails (check visible text by stripping internal route URLs)
    visible_js = re.sub(r"primaryUrl:\s*'[^']+'", "", app_js)
    check('pension' not in visible_js.lower(), "Zero visible references to pensions in app.js")
    check('financial services' not in visible_js.lower(), "Zero visible references to financial services in app.js")
    check('diligenta' not in visible_js.lower(), "Zero references to Diligenta in repositioned copy")
    check(not re.search(r'\+44\d{10}', app_js), "Phone number NOT published")
    check('visa' not in app_js.lower(), "Visa details NOT published")
    check('postcode' not in app_js.lower(), "Home postcode NOT published")

    # Contact & Verified CV
    check('ritul.sawant11@gmail.com' in app_js, "Verified email present")
    check('https://www.linkedin.com/in/ritulsawant' in app_js, "Verified LinkedIn present")
    check('© 2026 Ritul Sawant · Independent Research & Strategic Operations' in app_js, "Copyright line matches specification")
    cv_file = os.path.join(PORTFOLIO_DIR, 'ritul-sawant-cv.pdf')
    check(os.path.exists(cv_file) and os.path.getsize(cv_file) > 1000, "Genuine verified CV PDF exists")

    # Full JS Parse, Mount & VDOM Render Check
    js_mock = (
        "function mkEl(t){return {tag:t,children:[],style:{},setAttribute:function(){},appendChild:function(c){this.children.push(c);},addEventListener:function(){}};}"
        "var rootEl = mkEl('div');"
        "var window = { location: { hash: '#/' }, addEventListener: function() {}, removeEventListener: function() {}, scrollTo: function() {} };"
        "var document = { readyState: 'complete', getElementById: function(id) { return id === 'root' ? rootEl : null; }, createElement: mkEl, createElementNS: function(ns, t){ return mkEl(t); }, createTextNode: function(s) { return { text: s }; }, createDocumentFragment: function() { return mkEl('frag'); }, addEventListener: function(){} };"
        "var requestAnimationFrame = function(cb) { cb(); };"
    )
    res = subprocess.run(['osascript', '-l', 'JavaScript', '-e', js_mock, '-e', app_js], capture_output=True, text=True)
    check(res.returncode == 0, f"app.js parses, mounts, and renders full VDOM with zero errors (code {res.returncode}): {res.stderr.strip()}")

    print("\n----------------------------------------------------------")
    print(f"Results: {len(passes)} PASSED, {len(failures)} FAILED")
    print("----------------------------------------------------------")

    if failures:
        print("Failures detected:")
        for f in failures:
            print(f"  - {f}")
        return False
    return True


if __name__ == '__main__':
    sys.exit(0 if run_suite() else 1)
