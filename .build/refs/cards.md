# Element Cards (`folio-decode` from Ram, Vansh, Anudeep, Aaryan + Duolingo)

## ELEMENT CARD 1 — Live Scroll Telemetry HUD
- **From:** Vansh x Ather (`vansharora-ather.netlify.app`)
- **Element:** Sticky header strip showing current chapter (`01 / 06`), a live filling progress bar, and scroll percentage (`0%` to `100%`).
- **Why it works:** Gives recruiters instant orientation in a rich page and creates forward momentum while scrolling.
- **Technique:** Scroll listener + `requestAnimationFrame` width fill + `IntersectionObserver` section tracker.
- **Use for:** Top sticky navbar across the whole portfolio.

## ELEMENT CARD 2 — Interactive Story Circles & Auto-Advancing Story Viewer
- **From:** Aaryan (`aaryanbansal.in`)
- **Element:** Row of 5 ringed story circles ("Chapters of my story") that open a full-screen progress-bar story viewer with pause/next/prev controls.
- **Why it works:** Delivers a 30-second visual skim of Ashwini's biggest wins and real photos in a format hiring teams already know intuitively.
- **Technique:** Multi-segment CSS progress bar animation + keyboard/tap/click story stepper.
- **Use for:** Right under the Hero (`Numbers`, `Goodfellows`, `Think School`, `75-Person Study`, `Beyond Work`).

## ELEMENT CARD 3 — Interactive "The Path" × Live Case Stage
- **From:** Ram x Uber (`rambhardwaj.in/uber`) + Duolingo Learning Path
- **Element:** Split layout where tapping any of the 5 employee-journey nodes (`Attract`, `Hire`, `Onboard`, `Grow`, `Retain`) moves a marker along a winding path and updates the live case card beside it.
- **Why it works:** Turns a flat list of 8 HR items into a guided tour with one clear problem, one action, and one number per step.
- **Technique:** SVG winding path + moving node indicator + dynamic stage panel.
- **Use for:** Main work showcase (`Where My Work Sits`).

## ELEMENT CARD 4 — Swipeable 7-Card Duolingo Case Deck + Trust Battery Gauge
- **From:** Anudeep x SRH (`anudeepgupta.me/srh/`)
- **Element:** Step-by-step interactive lesson deck (`01 / 07 ← →`) for the Duolingo AI-era performance case study, paired with an animated Trust Battery SVG meter and a "View all 7 cards" toggle.
- **Why it works:** Breaks a nuanced company case into 7 bite-sized screens instead of a long memo.
- **Technique:** Card deck slider + animated SVG battery meter + canvas celebration spark burst on completion.
- **Use for:** `Unit 0: The Duolingo Case`.

## ELEMENT CARD 5 — 3D Flippable Belief Cards & "Your Role, Matched" Table
- **From:** Vansh x Ather (`vansharora-ather.netlify.app`) + Ashwini's v1 Instinct site
- **Element:** 5 tactile cards that flip `180deg` on click/tap to reveal why each belief matters, plus a live Duolingo People Relations / People Partner requirement-to-receipt match table.
- **Why it works:** Makes culture fit interactive and proves readiness line by line without buzzwords.
- **Technique:** CSS 3D `perspective` + `rotateY(180deg)` card flip + interactive filterable match rows.
- **Use for:** `How I Work` and `Role Match` sections.
