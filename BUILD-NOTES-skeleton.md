# Build notes: skeleton pass (29 December 2026)

Branch: `build/skeleton`, cut from `origin/video/hero-embed` (c091841).
Nothing pushed, nothing merged, `main` untouched. The fine-grained GitHub token expired on 18 December, so the push is blocked until a fresh one is in the vault.

## What this is

A clean skeleton of the Netflix shaped site, built to the structure Ashwini asked for on 28 December, so she can react to the shape before the photos and the fine copy land.

- `index.html`: landing page, both reading orders.
- `styles.css`: one shared stylesheet. Netflix tokens kept (`#141414`, `#E50914`, `#46D369`, Bebas Neue plus Inter).
- `app.js`: header state, the HR / Generalist switch, row arrows, the video modal. No dependencies.
- `company-think-school.html`, `company-goodfellows.html`, `company-younity.html`: one page per employer. They are real pages, not modals.

The picker is gone. The link opens on the landing page, and HR / Generalist is a switch inside the hero. `?view=generalist` also opens the Generalist order directly.

## Reading orders

HR: Problems I have solved, What I have built, Leadership, On stage, How I work and what I believe, Education, Beyond work, Let's connect.

Generalist: What I have built, Leadership, Problems I have solved, On stage, How I work and what I believe, Education, Beyond work, Let's connect.

The switch reorders the same rows in the DOM, so nothing is duplicated and the choice sticks in local storage.

## Image slots

Every photo slot is a dashed block with a plus and a label saying what belongs there. Replace the whole `<div class="slot">` with an `<img>` inside the same `.card-art` or `.photo-slot` wrapper. Slots, in page order:

Landing, work experience cards: Think School office or team, Goodfellows office or team, Younity team or award.
Problems I have solved: recruitment dashboard (redacted), intern journal or one on one, reporting structure sketch, study cover page.
What I have built: Bachpana store or product, NXT interface screen. (This portfolio uses a screenshot of the site itself, `assets/site/portfolio-cover.png`.)
Leadership: HROS Club stage or team, E-Cell podcast or networking session, Carpe Diem contingent.
On stage: presenting on the HROS stage, hosting a panel or session. (The Onam compering card uses `assets/me/candid-3-stage.jpg`, which is her at the Onam event.)
Beyond work: drums or cajon, theatre performance, fraternity sport. (Bharatanatyam and the 5K use the existing candids.)
Company pages: three slots each, labelled on the page.

Photos deliberately not used: the Goodfellows companionship photos (clients and seniors), `beyond-at-home.jpg` (family), `beyond-festival.jpg` (group, unclear who is in it). None of those should go public without her explicit yes.

## Copy that needs her words

- Bachpana: the page only says it is her dropshipping venture. One line on what it sold and what she took from it would make the card.
- Fraternity sport: which fraternity, which sport.
- On stage, third card: a specific hosting example to replace the generic line.
- HROS Club: confirm she is happy with "I wrote and pitched a manifesto for the President's role, and I serve as Vice President".
- Goodfellows 40%: phrased as "40% of the interns who were due to leave had extended", which is the meaning she confirmed in December. Check the phrasing reads right to her.
- Think School: the page says she wrote the core HR policies and a performance system. Worth confirming that wording before it goes public.

## Younity letters

Three letters of recommendation and five certificates exist, covering Business Development and Research (Jul 2023), Management Trainee (Aug to Oct 2023) and HR Team Lead (Oct 2023 to Jun 2024). The page describes them and says they are shared on request. The letters are not embedded or published.

**The 2023 letter must never be published.** It addresses her as "he".

## Other notes

- `<meta name="robots" content="noindex, nofollow">` is on all four pages. Remove it when the site goes live.
- The hero video is the existing 1 min 18 sec intro from the repo (`assets/video/ashwini-intro.mp4`).
- The old planning files (`PRD.md`, `BUILD-PROMPT.md`, `case/`, `brand-fit/`) are still in the repo root and still reachable on the public repo. Worth making the repo private before this branch ever merges.
- No em dashes anywhere in the copy.
- Nothing on the pages is invented beyond the facts she and her earlier site already carry. Figures used: 250+ profiles, 50+ interviews, 25 finalists in four months, 15 person team, 45 to 75+ staff, 67% growth, 9 departments, 25 interviews a week, 15 to 30 onboarded a month, 900+ companionship hours, 40% intern extension, 30 to 40 interns a month, Rs 1.3 lakh, 8+ awards, 2 promotions in 11 months, 9.96/10 and top five of 250+, 95.43% at ISB, 75 respondent study.

## Preview locally

```
cd my-portfolio
python3 -m http.server 8099
open http://127.0.0.1:8099/index.html
```
