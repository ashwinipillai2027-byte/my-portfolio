# Build notes: restructure pass (30 December 2026)

Branch: `build/skeleton`, cut from `origin/video/hero-embed` (c091841).
Nothing pushed, nothing merged, `main` untouched. The fine-grained GitHub token expired on 18 December, so the push is blocked until a fresh one is in the vault.

## What this is

The Netflix shaped portfolio, rebuilt to the section order Ashwini asked for on 30 December after studying the Portfolio Wall examples: hero, about, selected work, where she has worked, the employee journey, the record, beyond work, connect. Nothing she had written was deleted. It was regrouped.

- `index.html`: landing page, both reading orders.
- `styles.css`: one shared stylesheet. Netflix tokens kept (`#141414`, `#E50914`, `#46D369`, Bebas Neue plus Inter).
- `app.js`: header state, the HR / Generalist switch, row arrows, the video modal, the case-study modal. No dependencies.
- `company-think-school.html`, `company-goodfellows.html`, `company-younity.html`: one page per employer.

The picker is gone. The link opens on the landing page, and HR / Generalist is a switch inside the hero. `?view=generalist` also opens the Generalist order directly, and `?case=funnel`, `?case=retention`, `?case=org` open a case study.

## Sections, in order

1. **Hero**: portrait, name, role line, one line of positioning, Resume / Contact / My video, three figures (250+ profiles screened, 45 to 75+ people on the team, 75 respondent study), and the HR / Generalist switch.
2. **About me**: the lead paragraph she wrote, with the full version behind "Read the full version".
3. **Selected work**: three case cards (Goodfellows hiring funnel, Goodfellows interns, Think School org and policies) plus the NXT card and a one line "Also built" row for Bachpana, the site itself and the study. Each card carries Problem / What I did / Number it moved, and opens a case study modal with Situation, What I did, What changed, My role and links.
4. **The record**: roles and wins, letters and certificates, where she studied, and the Shantanu Naidu quote.
5. **Where I have worked**: Think School, Goodfellows India, Younity. Each card opens its company page.
6. **The employee journey**: Attract, Hire, Onboard, Grow, Retain. Each stage carries the number it moved.
7. **Beyond work**: Bharatanatyam, theatre, drums and cajon, shot put and the 5K, fraternity sport, and the podcast she hosted.
8. **Let's connect**: email and phone, resume and video, LinkedIn and the study PDF.

HR order: selected work, where she has worked, the journey, the record, beyond work, connect.
Generalist order: selected work, the record, where she has worked, the journey, beyond work, connect.

The switch reorders the same rows in the DOM, so nothing is duplicated and the choice sticks in local storage.

## Where this differs from the Portfolio Wall examples

The Wall was studied for flow, not for content. What changed because of it:

- **Hero figures.** Simran's and Vihaan's heroes open with numbers. Added three, all of them hers.
- **"Read it all".** Every Wall example has a plain escape hatch. The header now has a red "Read it all" that goes to the resume PDF.
- **Case studies behind the cards.** Kavya's "three projects, start to finish" and Simran's deals open into detail. The three hero cards now open a case modal instead of sitting as summaries.
- **The record before contact.** The Wall examples put wins ("On the record", "Wins") late, then a closing contact block. The record and Let's connect now sit at the end, in that order.
- **Stage grouping.** The HR example (Nandini Reddy) is built as career chapters. The employee journey row is the same idea in five stages, so an HR reader sees the function before the chronology.
- **Kept, not copied:** the Wall's "available from" line. She has never given an availability date, so the hero says nothing about dates.

## Image slots

Every photo slot is a dashed block with a plus and a label saying what belongs there. Replace the whole `<div class="slot">` with an `<img>` inside the same `.card-art` or `.photo-slot` wrapper. Slots, in page order:

- Selected work: recruitment dashboard (redacted), intern journal or one on one, reporting structure sketch, NXT interface screen.
- Where I have worked: Think School office or team, Goodfellows office or team, Younity team or award.
- Beyond work: theatre performance, drums or cajon, fraternity sport. Bharatanatyam and the 5K use the existing candids.
- Company pages: three slots each, labelled on the page.

Photos deliberately not used: the Goodfellows companionship photos (clients and seniors), `beyond-at-home.jpg` (family), `beyond-festival.jpg` (group, unclear who is in it). None of those should go public without her explicit yes.

## Copy that needs her words

- Bachpana: the page only says it is her dropshipping venture. One line on what it sold and what she took from it would make the card.
- Fraternity sport: which fraternity, which sport.
- Beyond work, third card: a specific hosting example to replace the generic line.
- HROS Club: confirm she is happy with "I wrote and pitched a manifesto for the President's role, and I serve as Vice President".
- Goodfellows 40%: phrased as "40% of the interns who were due to leave had extended", which is the meaning she confirmed in December. Check the phrasing reads right to her.
- Think School: the page says she wrote the core HR policies and a performance system. Worth confirming that wording before it goes public.
- Availability: whether she wants a line saying when she is free to start.

## Where the numbers come from

Every figure on the site traces to her resume, her own messages, or a letter.

- 250+ profiles screened, 50+ interviews, 25 finalists in four months, 15 person team: resume, Think School bullet.
- 45 to 75+ staff, 67% growth across 9 departments, 25 interviews a week, 15 to 30 onboarded a month, 900+ companionship hours: resume, Goodfellows bullet.
- 40% of interns who were due to leave had extended: her own message, 8 December. Not on the resume.
- 3 recruitment dashboards: her own message, 8 December.
- 2 promotions in 11 months, 8+ awards, Rs 1.3 lakh: her CV and her resume.
- 30 to 40 interns: resume, Younity bullet. The resume says "30 to 40 interns, coordinating monthly team operations". The site says 30 to 40, not "a month".
- 9.96/10 and top five of 250+, 95.43% at ISB, 87% and 94.4% CBSE, House Captain of 200: resume.
- 75 respondent study: the study PDF in the repo.

No figure on the site is estimated or rounded up by us.

## Younity letters

Three letters of recommendation and five certificates exist, covering Business Development and Research (5 to 19 July 2023), Management Trainee (3 August to 24 October 2023) and HR Team Lead (25 October 2023 to 21 June 2024). The page describes them and says they are shared on request. The letters are not embedded or published.

**The 2023 letter must never be published.** It addresses her as "he".

## Other notes

- `<meta name="robots" content="noindex, nofollow">` is on all four pages. Remove it when the site goes live.
- The hero video is the existing 1 min 18 sec intro from the repo (`assets/video/ashwini-intro.mp4`).
- The old planning files (`PRD.md`, `BUILD-PROMPT.md`, `case/`, `brand-fit/`) are still in the repo root and still reachable on the public repo. Worth making the repo private before this branch ever merges.
- No em dashes anywhere in the copy.

## Preview locally

```
cd my-portfolio
python3 -m http.server 8099
open http://127.0.0.1:8099/index.html
```

## Case pages (29 December)

`case.html?p=funnel`, `?p=retention`, `?p=org` are real pages, not modals. All three read from one file, `cases.js`, which also feeds the modal, so the long text lives in one place. The modal still opens for old `?case=` links, and each card CTA now goes to the page. Every case page ends with two "Next case" cards and a line back to `index.html#selected`.

Adding a fourth case means one entry in `cases.js` and one `has_page` style link; the page picks it up with no other change.

## Skills and how I work (29 December)

Both sit in the record row. Skills are copied verbatim from the resume: the Business Skills and Technical Skills lines, pipe separated, nothing added and nothing inferred. How I work is her own text from the earlier build: the one line summary plus the four steps (Listen Before Prescribing, Diagnose the Root Leak, Write Light Clear Systems, Measure What Changed). These are her words, not rewritten into principles.

## Company links

`index.html?for=Zepto` fills "Prepared for Zepto." in the hero and sets the tab title. Any company name works; with no parameter the line stays hidden.

## Print

The `@media print` rules give a clean two page read: page one is the hero text, the stats and the three company cards with no photography or interface chrome; page two is the record row in a two column grid. Contact details print in place of the nav. Nothing else prints, so no dark backgrounds and no images to drain a printer.

## The founder quote

Verified word for word against the letter in her Drive, `Ashwini LOR.pdf`, from TGF Companionship Ventures Pvt Ltd (thegoodfellows.in), signed Shantanu Naidu, Founder, dated in the letter as covering 3 June 2024 to 25 December 2025. The sentence used is exact and now runs in full from "Ashwini brings a rare combination" to "to her work". The letter is not published; only that one sentence is quoted, with attribution.

## 30 December round: her order, top to bottom

Sections now: hero, about, selected work, where I have worked, the functions, education, leadership, how I work, beyond work, contact. Education and Beyond work are their own full width sections with a darker stage behind them, not boxes in a row.

### Hero video

Her intro video now plays where the portrait was: muted, autoplaying, looping, `playsinline`, with her portrait as the poster so there is no flash before it starts. If the file cannot play, the poster and the blurred portrait behind it carry the hero, so the picture is the fallback.

- Source file: `assets/video/ashwini-intro.mp4`, 15.5 MB, 848 by 464, 78 seconds, with audio.
- Hero loop: `assets/video/hero-loop.mp4`, 968 KB, same resolution cropped to 848 by 392 so the burned in subtitles are out of frame, audio stripped. The subtitles belong in the full video, not behind her name.
- The My video button still opens the full 78 second version with sound and subtitles.
- `prefers-reduced-motion` hides the loop and leaves the portrait.

### The functions

Replaces the five stage journey row. Eight functions, each showing what she did at Think School, Goodfellows and Younity. Where she did nothing in a function at a company, that company is left out of the panel rather than padded: talent acquisition, onboarding, performance management, employee relations and engagement, HR operations and policy, organisation design and workforce planning, learning and development, people analytics. Every line comes from her resume, her own messages, or the Goodfellows letter.

The three company pages carry the same map, cut down to that company.

### Education

Masters' Union (PGP HROS, founding VP of the HROS Club, Bachpana), KC College (BMS HR, 9.96 CGPA, Bhoomi E-Cell, IIT Bombay NEC, contingent leader, Kala, the 75 person study), TOC-H (RES) Public School (87% and 94.4%, Best Outgoing Student, House Captain, basketball vice captain), then certifications and the letters line.

The 75 person study is her KC College final year project, submitted to HSNC University in March 2025 under Dr. Khushnuma Tata, per the PDF itself. It had been sitting in the record with no home.

### The two 1.3 lakh figures, settled 30 December

She confirmed both stay, and they are different numbers. Bachpana, in the Masters' Union block of the education section, generated **Rs 1.28 lakh in revenue**. Younity keeps the resume line: **over Rs 1.3 lakh in direct sales through lead generation and conversion**, written on the Younity job card and on the Younity page, and in the Younity stat row. Neither figure appears anywhere else, and the site never adds them together.

### Photos placed 30 December

Four of the 39 pictures from her Telegram batches: drums (`beyond-drums.jpg`), the two shot put golds with the HSNC certificate (`beyond-shotput-medals.jpg`), the Meta Fraternity team (`beyond-fraternity-football.jpg`), and the Think School wall sign (`think-school-sign.jpg`), used on the job card and on the Think School page. Everything with a client, a senior citizen or a family member stays off.

### Held

- **Bachpana** is described as a dropshipping venture run alongside coursework. Nothing in the record says what it sold or what she did day to day. One line from her and it can be written properly.
- Theatre and netball photos are still placeholders, along with the three Selected work slots, the Goodfellows and Younity cards, and the Goodfellows and Younity page photos. Nothing she sent shows theatre, netball or either company's office.
- Extra problems: the card and case page structure takes a fourth or fifth entry, nothing invented for them.
- The contingent leader line sits under KC College per her message, though the resume lists that role under "BMS Department, Shree L.R. Tiwari Degree College". Worth one check with her.

### Print

Three pages: hero and the three company cards, then the functions, then education and how I work. Companies print before functions. Letters and the Beyond work section are left out of print, and the contact line prints where the nav was.

## Photos deliberately kept out of the site (do not restore)

These files were removed from `assets/` and are not referenced by any page. They are still in git
history and a copy is held outside the repo. Her standing rule: no client, senior or family faces on
anything that could go public.

- `goodfellows-01.jpg` to `goodfellows-07.jpg` - Ashwini with elderly companionship clients at
  Goodfellows. Were left over from a companionship strip that was dropped. Never put these on a
  deployable page.
- `beyond-at-home.jpg`, `beyond-festival.jpg` - family and home photos.
- `candid-3-stage.jpg` - unused stage shot, superseded by `beyond-theatre.jpg`.

If a Goodfellows photo is ever needed on the page, it has to be an office, sign or team shot with no
clients in frame, and it gets added deliberately with her say so.

## Beyond work, as she asked for it on 30 December

No categories and no captions. The three group headings (Drama Dance and Music, Sports, Speaking) are
gone, and so is every per-photo title and line of copy. Nothing on the page labels a photo; the
pictures carry themselves. The row subtitle that listed the categories went with them.

One paragraph sits at the top of the section and it is the only copy in it. Its wording is hers: the
text there now is the earlier lead paragraph, marked in `index.html` with a SLOT comment, and it gets
replaced the moment she sends the approved line. Do not write a replacement.

The photos are one spread, not a grid: four columns of different widths (25, 21, 28 and 19 shares),
each starting at its own height (0, 64, 20 and 96px), so no two photos line up into a row. Sizes vary
because the column widths vary. Nothing is cropped; every photo keeps its own proportions. On a phone
the columns dissolve (`display: contents`) and the photos become a ragged two-up flow with their own
widths and offsets.

Motion, desktop only, and only for a real cursor: the hovered photo lifts 10px, scales to 1.035 and
tilts up to about 2.4 degrees with the cursor (app.js writes `--px`, `--py`, `--rx`, `--ry` from the
pointer position, measured against the resting box so the tilt never chases its own transform). Its
neighbours in the column below give way by 12px and the one above by 8px, every other photo dims to
86 per cent, and each photo starts 12ms later than the one before it so the whole set moves as a wave
rather than all at once. `prefers-reduced-motion: reduce` turns all of it off.

A phone has no cursor, so the spread breathes instead: a 6px drift over 24 seconds, each photo on its
own offset in the cycle. Tapping any photo opens it larger in a modal; Escape, the close button or a
tap on the dark closes it.

Netball and basketball has no photo yet, so with every caption gone nothing on the page carries it.
The line is kept in a comment inside the section rather than deleted, waiting on a netball photo or
her paragraph.

Below 900px the four columns dissolve into a two-up ragged flow, so a tablet does not end up with
four thin strips of photos.

## Copy pass, 30 December: her own copy and her evidence rule

Every section's copy is now hers, taken from the five messages she sent on 30 December. Her
sentences are used verbatim. Do not tighten, smooth or add to them, and do not write new copy in
her voice. If a line needs to change, it comes from her.

The rule that governs every claim on the site, in her words: only claims she can defend as direct
ownership go on the page. Not shared ownership, not supporting contribution, not exposure, not
intended outcomes. Where the evidence supports only "contributed to" or "was exposed to", the claim
comes off the page rather than being softened. Never present an intended outcome as an achieved
result.

Cut for lack of ownership-level evidence:

- The Shantanu Naidu testimonial. No source anywhere. Removed from the landing page and the
  Goodfellows page.
- The 25 interviews a week figure. Sources conflict across 7 to 15, 20 to 30, 40 to 50 and 25, so
  no interview-per-week figure appears anywhere.
- The 40% intern extension figure. Her copy describes the change qualitatively instead.
- The Rs 1.28 lakh Bachpana revenue. Two figures are in play (about 1 lakh in one month, 1.28 lakh)
  so no revenue figure appears; Bachpana is described as a venture she ran, in children's and adult
  toys.
- LinkedIn hiring ads and employer branding. Not in her evidence document.
- MoUs and agreements of service. Not in her evidence document.
- Turnover tracking systems. Not in her evidence document.
- "Headed employee relations for the intern group". Not in her evidence document.
- The Secretary of Outreach, IIT Bombay National Entrepreneurship Challenge line. The IIT role was
  never confirmed.
- The exact Younity sub-role dates (5 to 19 July 2023, 3 August to 24 October 2023, 25 October 2023
  to 21 June 2024). Not confirmed. The three roles and the July 2023 to June 2024 span stay.
- The Founder's Office title at Think School. Her copy says Talent Acquisition Intern.
- The skills lists in the philosophy section. Her recommendation: a recruiter should understand what
  you did, why it mattered and what changed without reading a long list of skills.

Changed to match her evidence: Goodfellows is two stints (HR Intern June 2024 to March 2025, HR
Executive April 2025 to December 2025). The Burnout Inventory is described as work she contributed
to, never as a designed instrument and never with measured outcomes. Think School organisational
work is "supported". The three selected-work pieces on the landing page and in the case modals are
hers: evaluating beyond qualifications, recognising burnout, and bringing structure to an ad-hoc
hiring process.

Kept, although her copy does not repeat them, because they are her own resume or confirmed record:
the 75 person study, the TOC-H school row, the certifications, the Masters' Union manifesto and
HROS stage lines, Bachpana in the Masters' Union row, the podcast line under KC College, the
Goodfellow of the Month item, NXT, and the interview-free highlights strips.

## Holds resolved and changed, 30 December (second round)

- Bachpana revenue is Rs 1.28 lakh and it is back on the page, for the dropshipping venture in
  children's and adult toys. The figure only: no month, no period, no cost or profit implied.
- Younity direct sales is 1.3 lakh for the whole tenure. One cumulative number. Do not add the
  13,000, the weekly 15,000 or the average order value anywhere, not even as alternates in comments.
- Education is two institutions. Shree L.R. Tiwari Degree College, Mumbai, 2022 to 2023, first year
  of the BMS. KC College HSNC University, Mumbai, 2023 to 2025, the degree, 9.96 CGPA and top five
  of 250+. There is no logo file for Tiwari, so the row uses an SLRT monogram in the logo box.
- Still held: no interviews-per-week figure anywhere until she settles 7 to 15 against 25.
- Pending her answer: the Class Representative and Assistant Contingent Leader role, the 40-member
  contingent and Best Department of the Year currently sit under KC College. Carpe Diem is Shree
  L.R. Tiwari's fest, so they may belong to the first year. Left where they are until she answers.

## Goodfellows photo slots, held 30 December

She wants her photos with the senior companions on the Goodfellows page. Only a screenshot of her
gallery grid has arrived, not the files, so there is nothing to place. The two placeholder slots stay
exactly where they are, because she intends to fill them.

Blocked on one answer: the people in those photos are identifiable clients of the organisation, and
she held them back from the site earlier for that reason. No client photo goes up until main confirms
whether the clients are fine with being on a public page, or whether only the ones where nobody is
identifiable are used.

## Interviews per week, resolved 30 December

7 to 15 a week is her average; the higher figures were peak weeks, and both are true. The Goodfellows
page carries one sentence in the talent acquisition piece: "Ran 7 to 15 interviews a week on average,
and up to 40 to 50 in peak hiring weeks." Keep both halves. Never split it into a single headline
number, and never move it into a stat tile.
