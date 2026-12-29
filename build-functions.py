#!/usr/bin/env python3
"""Rebuild the sections she asked for on 30 December, in her order.

Hero video, the functions map, education as its own section, leadership,
how I work, beyond work as its own section. Company pages get the same
function map, filtered to that company.
"""
import re, pathlib

ROOT = pathlib.Path(__file__).parent

# ---------------------------------------------------------------- content
# Every line traces to her resume, her own messages, or a letter.
FUNCS = [
    {
        "name": "Talent acquisition",
        "note": "Getting the right people into the room, and knowing where the pipeline leaks.",
        "cells": [
            ("Think School", [
                "Screened 250+ profiles and ran 50+ interviews across six or more business functions.",
                "Shortlisted 25 finalists in four months on skill based tests and structured reviews, so assessment stayed consistent from candidate to candidate.",
                "Ran LinkedIn hiring ads and shaped employer branding so the roles reached the right people first.",
            ]),
            ("Goodfellows", [
                "Held 25 interviews a week through candidate reviews, offers and onboarding.",
                "Built three recruitment dashboards, the first in my second week, tracking conversion at every stage and weighting each rejection reason.",
                "That pipeline carried 67% workforce growth across nine departments, from 45 to 75+ people.",
            ]),
            ("Younity", [
                "Hired and onboarded 30 to 40 interns for a remote team, coordinating monthly team operations.",
            ]),
        ],
    },
    {
        "name": "Onboarding",
        "note": "The first weeks, and whether someone settles into a team or drifts.",
        "cells": [
            ("Goodfellows", [
                "Redesigned onboarding journeys and the buddy system so a new joiner had a person, not just a process.",
                "Onboarded 15 to 30 people a month through structured orientation and team coordination.",
            ]),
            ("Younity", [
                "Onboarded interns into a remote team, with a monthly operations rhythm that kept new people visible.",
            ]),
        ],
    },
    {
        "name": "Performance management",
        "note": "What good looks like, how it is reviewed, and what happens after the review.",
        "cells": [
            ("Goodfellows", [
                "Built KPI frameworks, review systems and HR dashboards so performance decisions rested on evidence.",
            ]),
            ("Younity", [
                "Ran reviews for 30 to 40 interns and coached them through regular feedback.",
            ]),
        ],
    },
    {
        "name": "Employee relations and engagement",
        "note": "The concerns people bring, and whether they are heard before they become resignations.",
        "cells": [
            ("Goodfellows", [
                "Headed employee relations for the intern group.",
                "With the Head of HR, started an intern reflection journal and regular one on ones to find the real pain points.",
                "Ran 1:1 check ins and exit interviews, and synthesised what people said into the changes that followed.",
            ]),
            ("Younity", [
                "Coached interns through feedback on their skills, execution and development.",
            ]),
        ],
    },
    {
        "name": "HR operations and policy",
        "note": "The records, the written rules, and the paperwork that has to be right.",
        "cells": [
            ("Think School", [
                "Built the core HR systems a fifteen person startup had never had, from records to a hiring process that could scale.",
            ]),
            ("Goodfellows", [
                "Managed HR records and the employee lifecycle for 45 to 75 staff.",
                "Set up HR policies, SOPs, staff handbooks and team design frameworks.",
                "Wrote the employee handbook, and built systems to track turnover and internship lifecycle patterns.",
                "Helped draft MoUs and agreements of service for institutional partnerships.",
            ]),
            ("Younity", [
                "Coordinated monthly team operations for a remote team.",
            ]),
        ],
    },
    {
        "name": "Organisation design and workforce planning",
        "note": "Who does what, how the team is shaped, and what to hire next.",
        "cells": [
            ("Think School", [
                "Worked with the founders on workforce planning and team design, and designed the reporting structures.",
            ]),
            ("Goodfellows", [
                "Set team design frameworks while the team grew 67% across nine departments.",
            ]),
        ],
    },
    {
        "name": "Learning and development",
        "note": "Whether people are getting better at the thing they were hired to do.",
        "cells": [
            ("Goodfellows", [
                "Wrote the staff handbook so new joiners and their managers had one place to work from.",
            ]),
            ("Younity", [
                "Coached interns through regular feedback, supporting their skills, execution and development.",
            ]),
        ],
    },
    {
        "name": "People analytics",
        "note": "Turning people data into a decision somebody can actually make.",
        "cells": [
            ("Goodfellows", [
                "Three recruitment dashboards, HR dashboards and KPI frameworks, with every rejection reason weighted.",
            ]),
            ("My research", [
                "Designed and ran a 75 person study on the motivational factors that keep young professionals engaged in startups, submitted at HSNC University in March 2025.",
            ]),
        ],
    },
]

# ---------------------------------------------------------------- helpers
def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

def functions_html(only_company=None):
    out = []
    for fn in FUNCS:
        cells = [(c, lines) for c, lines in fn["cells"] if only_company in (None, c)]
        if not cells:
            continue
        if only_company:
            body = "".join(f"<li>{esc(l)}</li>" for _, lines in cells for l in lines)
            out.append(
                f'          <div class="block">\n'
                f'            <h3>{esc(fn["name"])}</h3>\n'
                f'            <ul class="block-list">{body}</ul>\n'
                f'          </div>'
            )
            continue
        cols = []
        for company, lines in cells:
            items = "".join(f"<li>{esc(l)}</li>" for l in lines)
            cols.append(
                f'            <div class="fn-co">\n'
                f'              <span class="fn-co-name">{esc(company)}</span>\n'
                f'              <ul>{items}</ul>\n'
                f'            </div>'
            )
        n = len(cells)
        out.append(
            f'          <div class="fn fn--{n}">\n'
            f'            <div class="fn-head">\n'
            f'              <h3>{esc(fn["name"])}</h3>\n'
            f'              <p class="fn-note">{esc(fn["note"])}</p>\n'
            f'            </div>\n'
            f'            <div class="fn-grid">\n' + "\n".join(cols) + "\n"
            f'            </div>\n'
            f'          </div>'
        )
    return "\n\n".join(out)


FUNCTIONS_SECTION = """      <!-- THE FUNCTIONS -->
      <section class="row" id="functions" data-row="functions">
        <div class="wrap">
          <div class="row-head">
            <h2>The functions</h2>
            <span class="row-sub">Each function I have actually run, and what I did in it at each company</span>
          </div>

          <p class="section-lead">
            Not every function shows up everywhere, so the empty ones are left out rather than
            padded. Where I did nothing in a function at a company, it is not on the line.
          </p>

          <div class="fn-list">
%s
          </div>
        </div>
      </section>
""" % functions_html()


EDUCATION_SECTION = """      <!-- EDUCATION -->
      <section class="row row--wide" id="education" data-row="education">
        <div class="wrap">
          <div class="row-head">
            <h2>Education</h2>
            <span class="row-sub">What I studied, and everything I did while I was there</span>
          </div>

          <div class="edu-list">
            <article class="edu-item">
              <span class="edu-logo"
                ><img src="assets/logos/masters-union-logo.png" alt="Masters' Union"
              /></span>
              <div class="edu-body">
                <div class="edu-top">
                  <h3>Masters' Union</h3>
                  <span class="edu-meta">Gurugram &middot; 2026 to 2027</span>
                </div>
                <p class="edu-degree">
                  PGP in Human Resources and Organisation Strategy
                </p>
                <ul class="edu-points">
                  <li>
                    <b>Founding Vice President, HROS Club.</b> Wrote and pitched a manifesto for the
                    President's role, and served as Vice President.
                  </li>
                  <li>
                    <b>On the HROS stage.</b> Presented to the club and the cohort through the year.
                  </li>
                  <li>
                    <b>Bachpana.</b> Ran a dropshipping venture alongside coursework, and took part
                    in the dropshipping challenge.
                  </li>
                </ul>
              </div>
            </article>

            <article class="edu-item">
              <span class="edu-logo edu-logo--wide"
                ><img src="assets/logos/kc-college.svg" alt="KC College, HSNC University"
              /></span>
              <div class="edu-body">
                <div class="edu-top">
                  <h3>KC College, HSNC University</h3>
                  <span class="edu-meta">Mumbai &middot; 2022 to 2025</span>
                </div>
                <p class="edu-degree">
                  BMS in Human Resources. 9.96/10 CGPA, top five of 250+ throughout.
                </p>
                <ul class="edu-points">
                  <li>
                    <b>Head of Networking, Bhoomi E-Cell.</b> Led a five member team across
                    entrepreneur outreach and alumni initiatives, and co-hosted the annual podcast
                    series.
                  </li>
                  <li>
                    <b>Secretary of Outreach, IIT Bombay National Entrepreneurship Challenge.</b>
                  </li>
                  <li>
                    <b>Class Representative and Assistant Contingent Leader, BMS department.</b> Held
                    a 40 member contingent together across Carpe Diem, contributing to Best
                    Department of the Year.
                  </li>
                  <li>
                    <b>Dance and drama under Kala</b>, the college's cultural body.
                  </li>
                  <li>
                    <b>Final year project.</b> Designed and ran
                    <a
                      href="Ashwini_Pillai_75_Respondent_Study.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      >a 75 person study</a
                    >
                    on the motivational factors that keep young professionals engaged in startups,
                    submitted to HSNC University in March 2025.
                  </li>
                </ul>
              </div>
            </article>

            <article class="edu-item">
              <span class="edu-logo"
                ><img src="assets/logos/toc-h.jpg" alt="TOC-H (RES) Public School"
              /></span>
              <div class="edu-body">
                <div class="edu-top">
                  <h3>TOC-H (RES) Public School</h3>
                  <span class="edu-meta">Kerala &middot; 2020 to 2022</span>
                </div>
                <p class="edu-degree">
                  CBSE XII in Science, 87%. CBSE X, 94.4%.
                </p>
                <ul class="edu-points">
                  <li>
                    <b>Best Outgoing Student</b>, for academics, leadership and extracurricular work.
                  </li>
                  <li>
                    <b>House Captain</b> of a 200 member house, leading event plans and team
                    representation through the year.
                  </li>
                  <li>
                    <b>Vice Captain of the school basketball team.</b>
                  </li>
                </ul>
              </div>
            </article>
          </div>

          <div class="edu-extra">
            <div class="panel">
              <h3>Certifications</h3>
              <ul class="record-list">
                <li>
                  <b>Applied Business Analytics</b>, Indian School of Business, 95.43%, April 2026.
                </li>
                <li>
                  <b>Psychological First Aid and the RAPID Model</b>, Johns Hopkins University,
                  August 2024.
                </li>
              </ul>
            </div>
            <div class="panel">
              <h3>Letters</h3>
              <p class="panel-line">
                Three letters of recommendation and five certificates from Younity cover the three
                roles there: Business Development and Research (5 to 19 July 2023), Management
                Trainee (3 August to 24 October 2023), and HR Team Lead (25 October 2023 to 21 June
                2024). They are held privately and shared on request, not published here.
              </p>
            </div>
          </div>
        </div>
      </section>
"""

LEADERSHIP_SECTION = """      <!-- LEADERSHIP -->
      <section class="row" id="leadership" data-row="leadership">
        <div class="wrap">
          <div class="row-head">
            <h2>Leadership</h2>
            <span class="row-sub">Briefly, and in the order it happened</span>
          </div>

          <div class="lead-grid">
            <article class="lead-item">
              <div class="lead-art">
                <img
                  src="assets/me/goodfellows-goodfellow-of-the-month.jpg"
                  alt="Goodfellow of the Month poster naming Ashwini Pillai"
                />
              </div>
              <h3>Goodfellow of the Month</h3>
              <p>Goodfellows, 2025. The first part time intern to receive it.</p>
            </article>

            <article class="lead-item">
              <h3>Promoted twice in eleven months</h3>
              <p>
                Younity, 2023 to 2024, with 8+ awards for lead generation, sales conversion and
                people leadership while leading HR operations.
              </p>
            </article>

            <article class="lead-item">
              <h3>Teams of five, forty, two hundred</h3>
              <p>
                A five member outreach team at Bhoomi E-Cell, a 40 member contingent at Carpe Diem,
                a 200 member house at school, and 30 to 40 interns at Younity. Small teams and big
                ones need different things from the person in front of them.
              </p>
            </article>
          </div>
        </div>
      </section>
"""

HOW_SECTION = """      <!-- HOW I WORK -->
      <section class="row" id="how" data-row="how">
        <div class="wrap">
          <div class="row-head">
            <h2>How I work</h2>
            <span class="row-sub">The framework, in my own words</span>
          </div>

          <p class="section-lead">
            Listen first, isolate the real root leak, ship lightweight systems, track outcomes.
          </p>

          <div class="split">
            <div class="panel">
              <ol class="how-list">
                <li>
                  <b>Listen Before Prescribing</b>
                  <span
                    >Spend time close to employees and teams first so real friction surfaces before
                    drafting rules.</span
                  >
                </li>
                <li>
                  <b>Diagnose the Root Leak</b>
                  <span
                    >Use stage logs, structured feedback check-ins, and rejection weighting to
                    separate symptoms from causes.</span
                  >
                </li>
                <li>
                  <b>Write Light, Clear Systems</b>
                  <span
                    >Ship clear reporting lines, SOPs, handbooks, and buddy guides that teams
                    actually open and use.</span
                  >
                </li>
                <li>
                  <b>Measure What Changed</b>
                  <span
                    >Track conversion, retention, and engagement in dashboards so decisions rely on
                    evidence, not guesswork.</span
                  >
                </li>
              </ol>
            </div>

            <div class="panel">
              <h3>Skills</h3>
              <p class="skills-line">
                <b>Business Skills:</b> Talent Acquisition | Workforce Planning | Organisation Design
                | Organisational Development | Performance Management | Talent Management | Employee
                Lifecycle Management | HR Operations | Competency Frameworks | KPI Frameworks | HR
                Policies &amp; SOPs | L&amp;D | Employee Engagement | HRBP | Stakeholder Management
              </p>
              <p class="skills-line">
                <b>Technical Skills:</b> HR Analytics | People Analytics | HR Dashboarding | Data
                Analysis | Microsoft Excel | Google Sheets | Microsoft Office | Google Workspace |
                ChatGPT | Claude | Gemini
              </p>
              <p class="panel-line">
                Both lists are copied from my resume, nothing added.
              </p>
            </div>
          </div>
        </div>
      </section>
"""

BEYOND_SECTION = """      <!-- BEYOND WORK -->
      <section class="row row--wide" id="beyond" data-row="beyond">
        <div class="wrap">
          <div class="row-head">
            <h2>Beyond work</h2>
            <span class="row-sub">Dance, theatre, music, sport, and a microphone</span>
          </div>

          <p class="section-lead">
            The rest of it: what I do when the laptop is shut, and the things I was doing long before
            I knew I wanted to work with people for a living.
          </p>

          <div class="beyond-grid">
            <article class="beyond-card">
              <div class="beyond-art">
                <img src="assets/me/candid-2-bharatanatyam.jpg" alt="Ashwini performing Bharatanatyam" />
                <span class="card-tag">Dance</span>
              </div>
              <div class="beyond-body">
                <h3>Bharatanatyam</h3>
                <p>
                  Years of training and stage performance. It is the earliest place I learned that
                  preparation is what lets you be present in front of people.
                </p>
              </div>
            </article>

            <article class="beyond-card">
              <div class="beyond-art">
                <div class="slot">
                  <span class="slot-plus">+</span>
                  <span>Photo slot: theatre performance</span>
                  <span class="slot-tag">Photo</span>
                </div>
                <span class="card-tag">Theatre</span>
              </div>
              <div class="beyond-body">
                <h3>Theatre</h3>
                <p>Acting under Kala at KC College, on stage and backstage.</p>
              </div>
            </article>

            <article class="beyond-card">
              <div class="beyond-art">
                <div class="slot">
                  <span class="slot-plus">+</span>
                  <span>Photo slot: drums or cajon</span>
                  <span class="slot-tag">Photo</span>
                </div>
                <span class="card-tag">Music</span>
              </div>
              <div class="beyond-body">
                <h3>Drums and cajon</h3>
                <p>I play the drums and the cajon, badly enough to be fun and often enough to keep at it.</p>
              </div>
            </article>

            <article class="beyond-card">
              <div class="beyond-art">
                <img src="assets/me/candid-1-running.jpg" alt="Ashwini at the Wesness 5K finish with her medal" />
                <span class="card-tag">Athletics</span>
              </div>
              <div class="beyond-body">
                <h3>The 5K</h3>
                <p>Wesness 5K finish. Not fast, but finished, medal and all.</p>
              </div>
            </article>

            <article class="beyond-card">
              <div class="beyond-art">
                <div class="slot">
                  <span class="slot-plus">+</span>
                  <span>Photo slot: shot put or discus medal</span>
                  <span class="slot-tag">Photo</span>
                </div>
                <span class="card-tag">Field</span>
              </div>
              <div class="beyond-body">
                <h3>Shot put and discus</h3>
                <p>
                  Gold in shot put and discus at KC College, with district and state medals before
                  that.
                </p>
              </div>
            </article>

            <article class="beyond-card">
              <div class="beyond-art">
                <div class="slot">
                  <span class="slot-plus">+</span>
                  <span>Photo slot: netball or basketball</span>
                  <span class="slot-tag">Photo</span>
                </div>
                <span class="card-tag">Team sport</span>
              </div>
              <div class="beyond-body">
                <h3>Netball and basketball</h3>
                <p>
                  Represented Kollam district in Kerala State Sub-Junior Netball, and served as vice
                  captain of my school basketball team.
                </p>
              </div>
            </article>

            <article class="beyond-card">
              <div class="beyond-art">
                <img src="assets/me/candid-3-stage.jpg" alt="Ashwini compering an Onam celebration" />
                <span class="card-tag">Hosting</span>
              </div>
              <div class="beyond-body">
                <h3>On the mic</h3>
                <p>
                  Compered the Onam celebration, and presented on the HROS stage at Masters' Union.
                  Co-hosting the Bhoomi E-Cell podcast series at KC College is where that started.
                </p>
              </div>
            </article>

            <article class="beyond-card">
              <div class="beyond-art">
                <div class="slot">
                  <span class="slot-plus">+</span>
                  <span>Photo slot: fraternity sport</span>
                  <span class="slot-tag">Photo</span>
                </div>
                <span class="card-tag">Fraternity</span>
              </div>
              <div class="beyond-body">
                <h3>Fraternity sport</h3>
                <p>Team sport with my fraternity at Masters' Union.</p>
              </div>
            </article>
          </div>
        </div>
      </section>
"""

QUOTE_BAND = """          <figure class="quote-band">
            <blockquote>
              &ldquo;Ashwini brings a rare combination of operational diligence, interpersonal
              sensitivity, and a mission-driven approach to her work.&rdquo;
            </blockquote>
            <figcaption>Shantanu Naidu, Founder, The Goodfellows</figcaption>
          </figure>
"""

NAV = """          <a href="#about">About</a>
          <a href="#selected">Selected work</a>
          <a href="#worked">Where I worked</a>
          <a href="#functions">The functions</a>
          <a href="#education">Education</a>
          <a href="#beyond">Beyond work</a>
          <a href="#connect">Contact</a>"""

NAV_PAGE = """          <a href="index.html#about">About</a>
          <a href="index.html#selected">Selected work</a>
          <a href="index.html#worked">Where I worked</a>
          <a href="index.html#functions">The functions</a>
          <a href="index.html#education">Education</a>
          <a href="index.html#connect">Contact</a>"""

# ---------------------------------------------------------------- index.html
p = ROOT / "index.html"
html = p.read_text()

# 1. nav
html = re.sub(r'(<nav class="nav" aria-label="Sections">\n).*?(\n\s*</nav>)',
              lambda m: m.group(1) + NAV + m.group(2), html, count=1, flags=re.S)

# 2. hero video in place of the static picture
old_fg = '<img class="hero-fg" src="assets/me/headshot.jpg" alt="Portrait of Ashwini Pillai" />'
assert old_fg in html, "hero fg not found"
new_fg = """<video
          class="hero-fg"
          id="heroVideo"
          autoplay
          muted
          loop
          playsinline
          preload="metadata"
          poster="assets/me/headshot.jpg"
          aria-label="Ashwini Pillai, my video, playing muted"
        >
          <source src="assets/video/hero-loop.mp4" type="video/mp4" />
        </video>"""
html = html.replace(old_fg, new_fg)

# 3. journey -> functions
start = html.index("      <!-- EMPLOYEE JOURNEY -->")
end = html.index("      <!-- CREDIBILITY -->")
html = html[:start] + FUNCTIONS_SECTION + "\n" + html[end:]

# 4. record -> education + leadership + how, and the quote moves to worked
start = html.index("      <!-- CREDIBILITY -->")
end = html.index("      <!-- BEYOND WORK -->")
html = html[:start] + EDUCATION_SECTION + "\n" + LEADERSHIP_SECTION + "\n" + HOW_SECTION + "\n" + html[end:]

# 5. beyond work
start = html.index("      <!-- BEYOND WORK -->")
end = html.index("      <!-- CONNECT -->")
html = html[:start] + BEYOND_SECTION + "\n" + html[end:]

# 6. quote band into the end of "Where I have worked"
worked_end = html.index('      <!-- THE FUNCTIONS -->')
worked_block = html[:worked_end]
insert_at = worked_block.rindex("        </div>\n      </section>")
html = html[:insert_at] + "\n" + QUOTE_BAND + html[insert_at:]

# 7. section leads and row subs
html = html.replace(
    '<span class="row-sub">Three problems, what I did, the number it moved</span>',
    '<span class="row-sub">The problems I have solved, and the number each one moved</span>',
)
html = html.replace(
    '<span class="row-sub">Newest first. Each card opens its own page with only that work</span>',
    '<span class="row-sub">Newest first. Every card opens a full page on that company</span>',
)
html = html.replace(
    "HR order: the selected work and the employee journey come first.",
    "HR order: the selected work and the functions come first.",
)
p.write_text(html)
print("index.html rebuilt")

# ---------------------------------------------------------------- app.js
p = ROOT / "app.js"
js = p.read_text()
js = js.replace(
    'hr: ["selected", "worked", "journey", "record", "beyond", "connect"],',
    'hr: ["selected", "functions", "worked", "education", "leadership", "how", "beyond", "connect"],')
js = js.replace(
    'generalist: ["selected", "record", "worked", "journey", "beyond", "connect"]',
    'generalist: ["selected", "worked", "functions", "education", "leadership", "how", "beyond", "connect"]')
js = js.replace(
    'hr: "HR order: selected work first, then the employee journey stage by stage.",',
    'hr: "HR order: selected work first, then the functions I have run, then the companies.",')
js = js.replace(
    'generalist: "Generalist order: selected work, then the roles and leadership on the record, before the company pages."',
    'generalist: "Generalist order: selected work, then the company pages, then the functions behind them."')
p.write_text(js)
print("app.js reordered")

# ---------------------------------------------------------------- company pages
for slug, name in (("think-school", "Think School"),
                   ("goodfellows", "Goodfellows"),
                   ("younity", "Younity")):
    p = ROOT / f"company-{slug}.html"
    h = p.read_text()
    h = re.sub(r'(<nav class="nav" aria-label="Sections">\n).*?(\n\s*</nav>)',
               lambda m: m.group(1) + NAV_PAGE + m.group(2), h, count=1, flags=re.S)
    section = f"""    <section class="page-section">
      <div class="wrap">
        <h2>Function by function</h2>
        <p class="section-lead">
          The same map as the portfolio, cut down to what I actually did here.
        </p>
        <div class="blocks">
{functions_html(name)}
        </div>
      </div>
    </section>

"""
    marker = '    <section class="page-section">\n      <div class="wrap">\n        <h2>Photos</h2>'
    if marker in h:
        h = h.replace(marker, section + marker, 1)
    else:
        h = h.replace('    <footer class="site-foot">', section + '    <footer class="site-foot">', 1)
    p.write_text(h)
    print("company page updated:", slug)
