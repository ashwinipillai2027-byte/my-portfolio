# Duolingo Design System (captured 2026-12-03 from `careers.duolingo.com`, `blog.duolingo.com`, and `handbook.duolingo.com`)

*Use & limits:* Private pitch only (`noindex`, direct link). Do NOT use Duolingo's trademarked owl logo or wordmark as Ashwini's logo. Use free Google Fonts (`Fredoka` + `Nunito`) for public/portable builds instead of Duolingo's licensed `Feather` and `DuolingoSansVF` font files.

## Colours
| Role | Hex | Where seen | How read |
|---|---|---|---|
| Primary / Brand (`--color-owl`) | `#58CC02` | Primary CTAs, brand highlights (`careers.duolingo.com` JS/CSS, `blog.duolingo.com` CSS) | live |
| Primary Lip / Dark (`--color-tree-frog`) | `#58A700` | 3D button bottom borders, active hover (`careers.duolingo.com` JS) | live |
| Accent / Secondary (`--color-macaw`) | `#1CB0F6` | Secondary buttons, links, info badges (`careers.duolingo.com`, `blog.duolingo.com`) | live |
| Accent Lip (`--color-whale`) | `#1899D6` | Secondary button bottom borders (`careers.duolingo.com` JS) | live |
| Background (`--color-snow`) | `#FFFFFF` | Page background (`blog.duolingo.com`, `careers.duolingo.com`) | live |
| Surface / Soft Card | `#F7F7F7` | Subtle surface blocks (`careers.duolingo.com`, `blog.duolingo.com`) | live |
| Tint / Info Surface | `#DDF4FF` | Soft blue info highlights (`blog.duolingo.com`, `careers.duolingo.com`) | live |
| Tint / Success Surface | `#D7FFB8` | Soft green win highlights (`careers.duolingo.com` JS) | live |
| Text Primary (`--color-eel`) | `#4B4B4B` | Main body copy (`blog.duolingo.com`, `careers.duolingo.com`) | live |
| Heading Dark | `#131F24` | High-contrast dark headings (`careers.duolingo.com` JS) | live |
| Text Muted (`--color-wolf`) | `#777777` | Secondary/caption copy (`blog.duolingo.com`, `careers.duolingo.com`) | live |
| Border (`--color-swan`) | `#E5E5E5` | Card borders, button borders, dividers (`blog.duolingo.com`, `careers.duolingo.com`) | live |
| Highlight / Gold (`--color-bee`) | `#FFC800` | Award/streak accents (`careers.duolingo.com` JS) | live |
| Warning / Cardinal | `#FF4B4B` | Leak / problem callouts (`careers.duolingo.com` JS) | live |

## Type
- **Live proprietary families (read from `@font-face`):**
  - Display: `Feather` (`Feather-Bold`, weight `700`)
  - Body / UI: `duolingo-sans` (`DuolingoSansVF`, weights `100 900`)
- **Sizes (read from `:root` in `careers.duolingo.com/main.2e7d93d4f098631ec366.css`):**
  - `pageTitle`: `2.5rem` (40px desktop) / `2rem` (32px mobile), weight `700`, line-height `2.75rem` / `2.25rem`
  - `heading-large`: `1.75rem` (28px), weight `700`
  - `heading-medium`: `1.5rem` (24px), weight `700`
  - `heading-small`: `1.25rem` (20px), weight `700`
  - `body`: `1.25rem` (20px) / `1rem` (16px) dense UI, weight `400` / `700`
  - `label-medium`: `1rem` (16px), `uppercase`, `letter-spacing: 0.04em`, weight `700`
- **Free Google Fonts fallback for build:** `Fredoka` (weight `600`, `700`) for display + `Nunito` (weights `400`, `600`, `700`, `800`) for body/UI.

## Shape & Depth
- **Buttons:** `border-radius: 12px` or `16px`; tactile 3D bottom border (`border-bottom: 4px solid`) that translates down `2px` on active press; height `48px–50px` (`careers.duolingo.com` CSS).
- **Cards:** `border-radius: 16px`; `2px solid #E5E5E5` with `border-bottom: 4px solid #E5E5E5`; flat crisp surfaces instead of heavy drop shadows.
- **Inputs / Pills:** `border-radius: 12px` or `999px`.

## Spacing
- Base unit: `4px` / `8px`; card padding `20px–24px`; generous vertical rhythm between unit sections (`48px–64px`).

## Logo
- Trademarked Duo owl and Duolingo wordmark are NOT reused as Ashwini's logo. Page includes a clear text header pill: *"Independent HRBP Pitch for Duolingo"* + `"An independent concept by Ashwini Shreedharan Pillai, not affiliated with Duolingo."`

## Icons & Imagery
- **Icons:** Clean geometric 2px–2.5px rounded-stroke icons (inline SVG).
- **Imagery:** Simple geometric shapes, high-contrast flat/tactile UI cards ("Juicy" system from *Handbook* p. 15, p. 62), real headshot & real dashboards/artifacts when supplied.

## Voice
- **4 words:** Playful, Direct, Data-backed, Mission-driven
- **3 real lines (read from `careers.duolingo.com` & `handbook.duolingo.com`):**
  1. Headline: *"Develop the best education in the world and make it universally available."*
  2. Button label: *"View open jobs"* / *"Apply for this job"*
  3. Microcopy / Principle: *"Numbers are the story."* (*Handbook*, p. 43) / *"What is Duolingo's philosophy on candidates using AI for interviews?"*

## 5 Recognisable UI Patterns
1. **Juicy 3D-lipped tactile buttons & cards** (`2px` border + `4px` bottom border lip with press-down state).
2. **The Path (linear stepping-stone journey)** — sequential units & clickable nodes (*Handbook*, p. 22).
3. **Top stat/streak bar** — concise numeric badges in header (e.g., metrics moved).
4. **Bite-sized lesson cards with TL;DR headers** — one clear problem, action, and result per card (*Handbook*, p. 43).
5. **Filterable skill pills / unit tabs** — clean category chips (`#1CB0F6` active state) to jump across lifecycle stages.

---

## Confidence Note
- **Read from live site (`careers.duolingo.com`, `blog.duolingo.com`, `handbook.duolingo.com`):** All hex colours (`#58CC02`, `#58A700`, `#1CB0F6`, `#1899D6`, `#FFFFFF`, `#F7F7F7`, `#E5E5E5`, `#4B4B4B`, `#131F24`, `#777777`, `#FFC800`, `#D7FFB8`, `#DDF4FF`, `#FF4B4B`), `@font-face` names (`Feather`, `duolingo-sans`), typography scale (`:root` CSS tokens), button radii (`12px`, `16px`), button heights (`48px`, `50px`), and all voice lines & Handbook concepts.
- **Suggested fallback:** `Fredoka` + `Nunito` (Google Fonts) as the free, public-safe approximation of `Feather` + `duolingo-sans`.
- **Not captured:** Duolingo mobile app internal dark-mode tokens (`null`, not needed for this light-mode web pitch).
