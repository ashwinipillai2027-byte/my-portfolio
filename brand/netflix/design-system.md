# Netflix Design System (captured 2026-12-04)

*Use & limits:* Independent Netflix-inspired portfolio by Ashwini Shreedharan Pillai, not affiliated with Netflix. Never use Netflix's trademarked "N" ribbon or wordmark as Ashwini's logo. Use free Google Fonts (`Bebas Neue` + `Inter`) instead of proprietary `Netflix Sans`.

## Colours (60-30-10 Dark Theater Hierarchy)
| Role | Hex | Usage | Confidence |
|---|---|---|---|
| Canvas Background (60%) | `#141414` | Primary theater-dark background | web-verified (`brand.netflix.com` / UI specs) |
| Elevated Surface (30%) | `#181818` | Cards, rows, modal surfaces | web-verified |
| Card Border / Hover Surface | `#2A2A2A` | Crisp separation without harsh lines | suggested |
| Primary Brand Accent (10%) | `#E50914` | Focal badges, active progress bar, Top 5 markers | web-verified (`brand.netflix.com`) |
| Accent Hover / Depth | `#B20710` | Active red depth & hover state | web-verified (`brand.netflix.com`) |
| Match / Impact Green | `#46D369` | Relevance score & proven impact numbers | web-verified |
| Primary Text | `#FFFFFF` | High-contrast titles & headings (>=15:1 on `#141414`) | web-verified |
| Secondary Text | `#B3B3B3` | Metadata, synopses, captions (>=8:1 on `#141414`) | web-verified |

## Type
- **Proprietary family:** `Netflix Sans` (licensed to Netflix).
- **Free Google Fonts fallback:**
  - Display / Top-5 Rank Numerals & Show Titles: `Bebas Neue` (weight `400`, condensed uppercase impact) + `Inter` (`800` extra-bold titles).
  - Body / UI: `Inter` (weights `400`, `500`, `600`, `700`).

## Design Principle Theories Applied
1. **Visual Hierarchy & Scrim Contrast:** Dual-gradient vignette scrims behind the hero billboard guarantee crisp white text legibility over photography.
2. **Hick's Law & Progressive Disclosure:** Cards display only title + 1 metric + category tag; full case study details open inside the "More Info" modal.
3. **Miller's Law & Gestalt Grouping:** Projects grouped into 4 curated horizontal rows (`Top 5`, `Analytics & Research`, `Org Design & Systems`, `Shipped Originals`), 2 to 5 items per row.
4. **60-30-10 Color Balance:** 60% `#141414`, 30% `#181818`/`#FFFFFF`/`#B3B3B3`, 10% `#E50914` & `#46D369`.
5. **Fitts's Law & Jakob's Law:** 44px+ Play, More Info, Shortlist (`+`), and Carousel Scroll controls using familiar streaming affordances.
6. **8px Spatial Grid:** Consistent `8px`, `16px`, `24px`, `32px`, `48px`, `64px` spacing rhythm.
