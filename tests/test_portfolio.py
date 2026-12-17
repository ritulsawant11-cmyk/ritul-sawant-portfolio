#!/usr/bin/env python3
"""
Ritul Sawant Portfolio — 4 Live Projects Verification Suite
Verifies:
1. Retro-Editorial Design Language & WCAG 2.2 Accessibility preserved.
2. Updated HTML metadata (<title>, description, Open Graph).
3. Typed single-source projects file (src/data/projects.ts + src/data/projects.js) with EXACTLY 4 live projects:
   - Partnership Lab (https://partnership-lab.vercel.app/)
   - Marketing Lab (https://marketingportfolio-umber.vercel.app/)
   - SnoozeBrew Café (https://snoozebrew-game.vercel.app/)
   - PensionSteps (https://pension-steps.vercel.app/)
4. Zero placeholder cards and zero unmentioned projects (no Pension Quest, no Spotify x Uber, no Decathlon).
5. Full JS parse, mount, and VDOM render with zero errors.
"""

import os
import re
import subprocess
import sys

PORTFOLIO_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))


def run_suite():
    print("==================================================================")
    print("   Ritul Sawant Portfolio: 4-Project Live Portfolio Test Suite    ")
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
    check(':focus-visible' in css, "Visible keyboard focus states preserved (:focus-visible)")
    check('prefers-reduced-motion' in css, "Respects prefers-reduced-motion")

    # --- 2. HTML (index.html) ---
    index_path = os.path.join(PORTFOLIO_DIR, 'index.html')
    check(os.path.exists(index_path), "index.html exists")
    html = open(index_path, 'r', encoding='utf-8').read()

    check('Strategic Partnerships &amp; Marketing Strategy' in html, "Page <title> & OG title updated")
    check('og:description' in html and 'og:url' in html, "Open Graph meta tags present")
    check('app.js?v=22' in html and 'main.css?v=22' in html, "Cache-busting version ?v=22 active")

    # --- 3. Typed Projects Data (src/data/projects.ts & src/data/projects.js) ---
    ts_path = os.path.join(PORTFOLIO_DIR, 'src/data/projects.ts')
    js_data_path = os.path.join(PORTFOLIO_DIR, 'src/data/projects.js')
    check(os.path.exists(ts_path), "Typed data file src/data/projects.ts exists")
    check(os.path.exists(js_data_path), "Runtime ES module src/data/projects.js exists")

    projects_ts = open(ts_path, 'r', encoding='utf-8').read()
    projects_js = open(js_data_path, 'r', encoding='utf-8').read()

    check("export type ProjectTrack = 'partnerships' | 'marketing';" in projects_ts, "ProjectTrack union type defined in projects.ts")

    # Exact 4 live URLs
    expected_urls = [
        'https://partnership-lab.vercel.app/',
        'https://marketingportfolio-umber.vercel.app/',
        'https://snoozebrew-game.vercel.app/',
        'https://pension-steps.vercel.app/',
    ]
    for url in expected_urls:
        check(url in projects_js and url in projects_ts, f"Exact live project URL present: {url}")

    # Enforce EXACTLY 4 project entries
    project_ids = re.findall(r"id:\s*'project-[^']+'", projects_js)
    check(len(project_ids) == 4, f"Exactly 4 projects in src/data/projects.js (found {len(project_ids)})")

    # Enforce ZERO extra/removed projects or placeholders
    app_js_path = os.path.join(PORTFOLIO_DIR, 'app.js')
    app_js = open(app_js_path, 'r', encoding='utf-8').read()
    combined = (projects_js + "\n" + app_js).lower()

    check('placeholder' not in combined, "Zero placeholder cards or copy anywhere")
    check('pension quest' not in combined and 'pension-quest' not in combined, "Pension Quest completely removed")
    check('spotify' not in combined and 'uber' not in combined, "Spotify x Uber completely removed")
    check('decathlon' not in combined, "Decathlon concept completely removed")

    # Profile, Skills & Credentials
    check('Strategic Partnerships &' in app_js and 'Marketing Strategy' in app_js, "Hero displays Strategic Partnerships & Marketing Strategy")
    check('Explore Partnerships' in app_js and 'Explore Marketing' in app_js, "Hero CTAs present")
    check('Power BI (Learning)' in app_js and 'SQL (Learning)' in app_js, "Power BI and SQL listed as Learning")
    check('TA2SPQ9NXQ7E' in app_js and 'SOT2WGCNHEBB' in app_js, "Verified Oxford & Michigan credentials preserved")
    check(not re.search(r'\+44\d{10}', app_js), "Phone number NOT published")
    check('visa' not in app_js.lower(), "Visa details NOT published")
    check('postcode' not in app_js.lower(), "Home postcode NOT published")

    # --- 4. Full JS Parse, Mount & VDOM Render Check ---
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
        "\nif (projects.length !== 4) { throw new Error('Expected exactly 4 projects, got ' + projects.length); }"
    )
    res = subprocess.run(
        ['osascript', '-l', 'JavaScript', '-e', js_mock, '-e', stripped_data, '-e', stripped_app, '-e', js_verify],
        capture_output=True,
        text=True
    )
    check(res.returncode == 0, f"projects.js + app.js parse, mount, and render 4 projects cleanly (code {res.returncode}): {res.stderr.strip()}")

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
