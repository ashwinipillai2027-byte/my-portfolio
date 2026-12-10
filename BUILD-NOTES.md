# Build notes

The site is plain HTML, CSS and JavaScript. There is no build step: `index.html`
opens on its own, and Netlify publishes the repository root (`netlify.toml`).

## Branches

- `main` is what Netlify publishes.
- `folio/pass-1` holds reviewable changes, one commit each, so any single change
  can be reverted without touching the rest.

## Baseline

`baseline-live-2026-12-10` tags the commit the work started from, so every change
can be diffed against it.

## Changes on `folio/pass-1`

- `fix(data)`: `portfolio.json` pointed `resume_url` at a PDF on the old site.
  It now points at `Ashwini_Pillai_HR_Resume.pdf` in this repository.
