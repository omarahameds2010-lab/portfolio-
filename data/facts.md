# Facts ledger

Every number and claim used on the site, with where it comes from.
If a value has no source, it is not on the site.

## Final decisions (13 Dec 2026)

1. **SANAD RAG metrics** use the SANAD RAG repository as the single source:
   `docs/benchmark_results.md` (Run 6) and `docs/BENCHMARK_V1.md`, cloned at commit `04b278b`.
   - Recall@5 = **0.9498** on **Benchmark v1**: 319 questions, 18 golden sources,
     544 chunks, isolated temporary Qdrant index, `BAAI/bge-m3`, Arabic chunker
     (800 chars, 1-sentence overlap), retrieval-only, top-k=5, no reranker, no query expansion.
     Run ID `ce0b9435-8162-42a2-a3d3-ba8f443a8838`.
   - 0.8852 (the 61-question, 71k-point live-collection arm from Run 4) is **dropped** from the site.
   - The live index size (71,124 points) is **not** shown next to any benchmark number.
     The benchmark docs explicitly say isolated-collection latency must not be compared
     with live-collection latency. No latency numbers are shown on the site at all.
2. **SANAD RAG test count = 225**, verified locally on 13 Dec 2026 by running
   `python -m pytest tests/ -q` in the cloned repo (225 passed, 3 warnings, 18.25 s).
   Environment matched CI: `EMBEDDING_MODEL=hash-dev`, `SANAD_API_KEYS=demo-key-123`,
   dependencies from `requirements-ci.txt`, Python 3.14.7.
   The **SANAD LMS** platform test count was also verified locally on 13 Dec 2026
   in `Desktop\learning platform`: **575 API tests** (Jest, 57 suites passed, 41.6 s)
   + **362 web tests** (Vitest, 28 files passed, 2.55 s) = **937 automated tests**.
   The LMS case study (`docs/CASE-STUDY-EN.md`) says 909 (575 API + 334 web) - that web
   figure is from an older run, so the site and CV use the freshly measured 937.
   The earlier **812** figure (517 API + 295 UI) could not be reproduced and is superseded by the measured 937 above.
3. **Certificate count is computed** in `app.js` from `certificates.items.length`
   (`"compute": "certificates"` in `data/site.json`), so the hero number always matches the list.

Sources:

| ID | Source |
| --- | --- |
| SR | [sanad-rag](https://github.com/omarahameds2010-lab/sanad-rag) @ `04b278b` - `docs/benchmark_results.md`, `docs/BENCHMARK_V1.md`, `tests/` |
| P1 | `Desktop\New folder (2)\مين عمر ؟.txt` - comprehensive profile document (Arabic) |
| P2 | `Desktop\New folder (2)\مين عمر بشكل اعمق.txt` - deeper profile document (English) |
| P3 | `Desktop\New folder (2)\معلومات اكتر عن عمر.txt` - LinkedIn profile text |
| P4 | `Desktop\New folder (2)\معلومات شهادات عمر.txt` - LinkedIn certifications text |
| P5 | `Desktop\New folder (2)\Profile (2).pdf` - LinkedIn-generated resume |
| GH | GitHub API `api.github.com/users/omarahameds2010-lab`, checked 13 Dec 2026: `public_repos: 32` |
| OLD | Previous portfolio content in this repository (`app.js` before this redesign) |
| CERT | `Desktop\Certificates` - certificate screenshots |
| O13 | Omar directly, 13 Dec 2026: age 16, school Ibn Atta Allah, phone 01156245502, LinkedIn `linkedin.com/in/omar-ase` (the URL in P3/P5 is the old one) |
| LP | `Desktop\learning platform` - SANAD LMS repository; `docs/CASE-STUDY-EN.md` plus local Jest and Vitest runs on 13 Dec 2026 |

## Numbers on the site

| Number | Where | Source / note |
| --- | --- | --- |
| 32 public repositories | hero stat | GH (`public_repos: 32` on 13 Dec 2026). |
| 225 automated tests | hero stat, SANAD RAG | SR, verified by running the suite (see decision 2). |
| 937 automated tests (575 API + 362 web) | SANAD LMS project card, case study section, CV | LP, verified by running both suites on 13 Dec 2026 (see decision 2). |
| 0.9498 Recall@5 | hero stat, SANAD RAG | SR, Benchmark v1 (319 questions, 544 chunks). |
| 319 benchmark questions | SANAD RAG | SR, `BENCHMARK_V1.md`. |
| 39 verified classical sources | SANAD RAG | SR (`corpus_manifest.json`; benchmark doc says 39 sources). The 71,124-point live index is documented in SR but intentionally not displayed. |
| certificates on record | hero stat, certificates count | Computed from `certificates.items` at render time (currently 20). |
| 99.95% compression, ~15,000x bit reduction, 34.16 dB SNR | Semantic Communication AI | P2, P3 |
| 3 languages (Arabic native, English B2+, German A1) | languages strip | OLD, P5 |

## Claims on the site

| Claim | Source |
| --- | --- |
| Founder & AI Systems Architect of SANAD | P1, P2, P3 |
| SANAD is used by real teachers and students | P2, P3 ("Active with real educators and students, backed by verified student reviews") |
| AI essay evaluation is human-in-the-loop (teacher approves grade) | P3 |
| Server-managed timers, progression locking, JWT + HMAC, PostgreSQL RLS | P3 |
| FORCE RLS with a non-superuser app role; Argon2id hashing; rotating refresh tokens with reuse detection; HMAC-chained audit log; double-entry payment ledger (Paymob, Fawry) | LP (`docs/CASE-STUDY-EN.md`) |
| Cross-encoder reranking evaluated and rejected | SR: on Benchmark v1 the reranker arm lowered Recall@5 (0.9498 -> 0.9075), MRR@5 (0.7799 -> 0.7328) and P@5 (0.1931 -> 0.1843); `docs/benchmark_results.md` arm A and `docs/PAPER_DRAFT.md`. Only the rejection is stated on the site and CV - no numbers. |
| DECI capstone team lead | O13 (Omar, 13 Dec 2026). No ranking or team-count claim is made. |
| 16 years old, Cairo | Corrected by Omar on 13 Dec 2026 (the older profile documents P1, P2, P5 said 18 - they are outdated) |
| MUN delegate, UNCSW, SBOA Magnus MUN 2026 (UN Women, GYDI), Nov-Dec 2026 | P4, P3, P1 |
| JPLP third cohort, National Training Academy | P1 |
| DECI Level One graduate, MCIT x Udacity, Nov 2025 | OLD, P4, P5 |
| MERIDIAN team lead and main developer | P3 |
| 20 certificates and their issuers/dates | P4 (18 entries), OLD (WordPress, Excel) |
| School: Ibn Atta Allah; phone +20 115 624 5502 (CV only, not the public site) | O13 |
| LinkedIn `linkedin.com/in/omar-ase` | O13 (site + CV) |

## Still open - Omar decides

1. **Certificate count.** P1 says 21 verified certificates; the data list has 20 (P4 lists 18, OLD adds 2). The site shows the computed list count. **20 is the provable number** - every entry has a screenshot in `Desktop\Certificates`; 21 is only claimed in P1. Send the 21st file and it is added automatically.
2. **Knowledge base size.** P1: 15,898 memory items. P3: 39 sources / 71,000+ vector points / 649+ memory entries. SR now holds 71,124 live points. Not shown on the site.
3. **Latency.** SR: p50 0.0238 s for Benchmark v1 (isolated 544-chunk index); live-collection figures are ~0.23 s. Never shown on the site.
4. **LinkedIn followers.** P1: 3,150+. P2: 3,200+. Not shown.
5. **Coursera Business Analysis credential ID.** OLD: `87EMP8I564TY`. P4: `87EMP81564TY`. Site uses `87EMP81564TY` (the verify link returns 200).
6. **Removed untraceable claims from OLD:** "Final 5 national competition", "1st paid client delivered", "30+ repositories", "7 certificates", and the old unverified LMS test count.
7. **"Final 5" in a national competition:** Omar mentioned it may be provable. It is not on the site or CV until a link or certificate is provided.
8. **Academics:** expected grades and any IELTS/SAT date are not known yet - Omar decides what to publish.

## Certificate image inventory (`Desktop\Certificates`, 19 files)

Omar renamed every screenshot to its certificate title on 13 Dec 2026 (and added the Excel certificate on 13 Dec). Windows OCR (`Windows.Media.Ocr`) was run over the files and each one matches its title. All 20 are converted to WebP in `images/certificates/` and attached to their entries in `data/site.json`.

| Certificate | WebP |
| --- | --- |
| One Million Prompters Initiative | `one-million-prompters.webp` |
| AI for Business Professionals (HP LIFE) | `hp-life-ai-for-business.webp` |
| An Elementary Introduction to the Wolfram Language | `wolfram-intro.webp` |
| Build a Free Website with WordPress (Coursera) | `coursera-wordpress.webp` |
| Business Analysis & Process Management (Coursera) | `coursera-business-analysis.webp` |
| Cash Flow (HP LIFE) | `hp-life-cash-flow.webp` |
| Deep Learning with PyTorch (FreeAcademy.ai) | `freeacademy-pytorch.webp` |
| Digital Egypt Cubs Initiative - Level One | `deci-level-one.webp` |
| Electronic Contracts & Liability for System Errors (HAMG) | `hamg-electronic-contracts.webp` |
| Idea Workshop - TED-Ed Educator Talks | `ted-ed-idea-workshop.webp` |
| Introduction to Artificial Intelligence (Simplilearn) | `simplilearn-intro-ai.webp` |
| JavaScript Level 1 (TOFAS) | `tofas-javascript.webp` |
| Mathematics for AI (FreeAcademy.ai) | `freeacademy-mathematics-ai.webp` |
| SBOA Magnus MUN 2026 (UNCSW) | `mun-uncsw.webp` |
| Social Media Certified (HubSpot) | `hubspot-social-media.webp` |
| SQL Architecture in the AI Era (FreeAcademy.ai) | `freeacademy-sql-architecture.webp` |
| Wolfram U Level 1 Certificate | `wolfram-level-one.webp` |
| Youth for Climate Action (UNDP) | `undp-youth-climate.webp` |
| Essential Labor Market Skills (For9a / FORSA) | `forsa-labor-market.webp` |
| Getting Started with Microsoft Excel (Coursera) | `coursera-excel.webp` |

To attach a new image: convert it to WebP, put it in `images/certificates/`, and add the path to the certificate's `image` field in `data/site.json`.

## Privacy checks

- `fi_africa_visitor_qr.jpg` (in the repo): a Fi Africa 2026 visitor badge with Omar's name and a QR code. A QR code can encode registration details. It is not referenced by the new site. Recommendation: confirm what the QR encodes; if it is a personal registration ID, remove the file from the repository (history keeps it public, so treat it as already exposed).
- Certificate screenshots: OCR of all 19 found no national ID numbers, addresses, or credential secrets - only certificate metadata and public verification IDs. The TOFAS certificate prints a test "Student Code: 468393640"; review it if that code is considered private. QR codes cannot be ruled out by OCR - a visual pass is still recommended before publishing.

## TODOs for Omar

- LinkedIn export as text in `data/linkedin_export.md` (the prompt expects it; the files above were used instead).
- Add the missing certificate (if the count should be 21).
- Add real links for the research section, then set `research.enabled` to `true`.
- Confirm the SANAD platform's public URL (the flagship currently links only to the GitHub profile).
- Identify the remaining certificate screenshots.
