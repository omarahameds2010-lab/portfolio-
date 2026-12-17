# Roadmap

Ideas for the next iterations. Nothing here is a promise; it is a queue.

## Content

- [ ] Attach real certificate images to every certificate card (identify the remaining screenshots in `data/facts.md`).
- [ ] Resolve the metric disagreements listed in `data/facts.md` and update the hero stats.
- [ ] Publish the SANAD paper / Hugging Face benchmark, then set `research.enabled: true` in `data/site.json`.
- [ ] Add a SANAD live demo link (or a short screen recording) once the platform has a public URL.
- [x] SANAD LMS case study section on the site: problem, isolation, identity, money, verified test counts, honest limits (from `docs/CASE-STUDY-EN.md`).
- [ ] SANAD RAG case study (benchmark method, ablations, what was rejected and why).
- [ ] Add real testimonials from teachers or students (only with permission, never invented).
- [ ] Keep the archive current: every new public repo becomes one row in `projects.archive`.

## Design

- [ ] A `SANAD` sub-brand variant of the palette (deeper green/gold?) if the product grows its own identity.
- [ ] Optional light theme? The identity is black and gold; a light "paper" mode could be an editorial experiment, behind `prefers-color-scheme`.
- [ ] Per-section Open Graph images (work, certificates) for better sharing.
- [ ] Micro-interactions: a subtle magnetic hover on the hero plate, a counter animation on stats (only if reduced-motion safe).

## Engineering

- [ ] Add `scripts/certs.ps1` to convert certificate screenshots to WebP and write inventory entries automatically.
- [ ] Add a JSON schema for `data/site.json` and validate it in CI.
- [ ] GitHub Action: HTML/JSON validation + link check on every push.
- [ ] Performance budget: keep the page under ~250 KB of first-party assets (fonts excluded).
- [ ] Preload the two critical font files instead of relying only on the Google Fonts CSS.
- [ ] Add `sitemap.xml` and `robots.txt`.
- [ ] Consider a small service worker for offline reading of the case studies (optional; GitHub Pages friendly).
- [ ] Accessibility regression test with axe in CI (target: zero violations).

## Writing

- [x] Notes section: four engineering notes (reranker rejection, RLS, Arabic normalization, certificate race) as JSON entries with expandable details.
- [ ] More notes over time: each one a JSON entry in `notes.items`.
- [ ] A "now" page: what is being built this month.
