# Facts ledger

Every number and claim used on the site, with where it comes from.
If a value has no source, it is not on the site.

Sources:

| ID | Source |
| --- | --- |
| P1 | `Desktop\New folder (2)\مين عمر ؟.txt` - comprehensive profile document (Arabic) |
| P2 | `Desktop\New folder (2)\مين عمر بشكل اعمق.txt` - deeper profile document (English) |
| P3 | `Desktop\New folder (2)\معلومات اكتر عن عمر.txt` - LinkedIn profile text |
| P4 | `Desktop\New folder (2)\معلومات شهادات عمر.txt` - LinkedIn certifications text |
| P5 | `Desktop\New folder (2)\Profile (2).pdf` - LinkedIn-generated resume |
| GH | GitHub API `api.github.com/users/omarahameds2010-lab`, checked 13 Dec 2026: `public_repos: 32` |
| OLD | Previous portfolio content in this repository (`app.js` before this redesign) |
| CERT | `Desktop\Certificates` - certificate screenshots |

## Numbers on the site

| Number | Where | Source / note |
| --- | --- | --- |
| 32 public repositories | hero stat | GH (`public_repos: 32` on 13 Dec 2026). P2 says "32+ Repositories"; OLD said "30+". |
| 812 automated tests (517 API + 295 UI) | hero stat, SANAD platform | P1. Not the same count as the RAG engine tests (see disagreements). |
| 0.8852 Recall@5 | hero stat, SANAD RAG | P1, P2. LinkedIn (P3) claims Recall@5 of 1.0 on benchmarked queries - see disagreements. |
| 20 certificates on record | hero stat, certificates count | Count of `certificates.items` in `data/site.json`, built from P4 + OLD. P1 claims 21 - see disagreements. |
| 39 verified classical sources | SANAD RAG | P3 |
| 71,000+ indexed vector points | SANAD RAG | P3 |
| 649+ verified memory entries | SANAD RAG | P3 |
| 99.95% compression, ~15,000x bit reduction, 34.16 dB SNR | Semantic Communication AI | P2, P3 |
| 3 languages (Arabic native, English B2+, German A1) | languages strip | OLD, P5 |

## Claims on the site

| Claim | Source |
| --- | --- |
| Founder & AI Systems Architect of SANAD | P1, P2, P3 |
| SANAD is used by real teachers and students | P2, P3 ("Active with real educators and students, backed by verified student reviews") |
| AI essay evaluation is human-in-the-loop (teacher approves grade) | P3 |
| Server-managed timers, progression locking, JWT + HMAC, PostgreSQL RLS | P3 |
| 18 years old, Cairo | P1, P2, P5 |
| MUN delegate, UNCSW, SBOA Magnus MUN 2026 (UN Women, GYDI), Nov-Dec 2026 | P4, P3, P1 |
| JPLP third cohort, National Training Academy | P1 |
| DECI Level One graduate, MCIT x Udacity, Nov 2025 | OLD, P4, P5 |
| MERIDIAN team lead and main developer | P3 |
| 20 certificates and their issuers/dates | P4 (18 entries), OLD (WordPress, Excel) |

## Disagreements - Omar decides

1. **Certificate count.** P1 says 21 verified certificates. P4 lists 18. OLD lists 7 (some overlap with P4). `data/site.json` currently lists 20. Decide the canonical number before the hero stat is final.
2. **Recall@5.** P1/P2: 0.8852. P3 (LinkedIn): 1.0 "on benchmarked queries". The two may be different query sets. Site shows 0.8852.
3. **RAG engine test count.** P2: "193 passing automated tests" in one summary; P1: 178 tests for the RAG engine; P3: 139 tests. Not used on the site.
4. **Knowledge base size.** P1: 15,898 memory items. P3: 39 sources / 71,000+ vector points / 649+ memory entries. Likely different counters at different times. Site uses the P3 triple and does not use 15,898.
5. **Latency.** P2: 38 ms extraction latency. P3: p50 ~0.26 s local CPU/GPU. Not used on the site.
6. **LinkedIn followers.** P1: 3,150+. P2: 3,200+. Not used on the site.
7. **Coursera Business Analysis credential ID.** OLD verify link: `87EMP8I564TY`. P4: `87EMP81564TY`. Site uses `87EMP81564TY`.
8. **Removed untraceable numbers from OLD:** "Final 5 national competition", "1st paid client delivered" (the client project itself is attested, the "1st" ranking is not), "30+ repositories", "7 certificates". They are not on the new site.

## Certificate image inventory (`Desktop\Certificates`, 19 files)

| File | Identified | Used on site |
| --- | --- | --- |
| `c6dc1ea5fd724ee1b3437838e783bf87.png` | HubSpot Academy - Social Media Certified (credential ID matches file name) | yes - `images/certificates/hubspot-social-media.webp` |
| `Screenshot 2026-11-10 174359.png` | HP LIFE - AI for Business Professionals | yes - `images/certificates/hp-life-ai-for-business.webp` |
| `Screenshot 2026-11-10 174542.png` | Coursera - Business Analysis & Process Management | yes - `images/certificates/coursera-business-analysis.webp` |
| `Screenshot 2026-11-10 175635.png` | TODO - not confirmed | no |
| `Screenshot 2026-11-10 180053.png` | TODO - not confirmed | no |
| `Screenshot 2026-11-10 180215.png` | TODO - not confirmed | no |
| `Screenshot 2026-11-10 180340.png` | TODO - not confirmed | no |
| `Screenshot 2026-11-10 180642.png` | TODO - not confirmed | no |
| `Screenshot 2026-11-25 203538.png` | TODO - not confirmed | no |
| `Screenshot 2026-11-27 193907.png` | TODO - not confirmed | no |
| `Screenshot 2026-11-27 225714.png` | TODO - not confirmed | no |
| `Screenshot 2026-11-27 225846.png` | TODO - not confirmed | no |
| `Screenshot 2026-11-27 225925.png` | TODO - not confirmed | no |
| `Screenshot 2026-11-28 163935.png` | TODO - not confirmed | no |
| `Screenshot 2026-11-29 202246.png` | TODO - not confirmed | no |
| `Screenshot 2026-12-03 013317.png` | TODO - not confirmed | no |
| `Screenshot 2026-12-05 122354.png` | TODO - not confirmed | no |
| `Screenshot 2026-12-05 124651.png` | TODO - not confirmed | no |
| `Screenshot 2026-12-07 223135.png` | TODO - not confirmed | no |

To attach an image: convert it to WebP, put it in `images/certificates/`, and add the path to the certificate's `image` field in `data/site.json` (keep `credential` as the ID shown on the card).

## Privacy checks

- `fi_africa_visitor_qr.jpg` (in the repo): a Fi Africa 2026 visitor badge with Omar's name and a QR code. A QR code can encode registration details. It is not referenced by the new site. Recommendation: confirm what the QR encodes; if it is a personal registration ID, remove the file from the repository (history keeps it public, so treat it as already exposed).
- Certificate screenshots: they show certificate metadata (names, credential IDs). Credential IDs are public verification IDs. No ID numbers or private addresses were seen in the three identified files. TODO: re-check the remaining screenshots before publishing them.

## TODOs for Omar

- LinkedIn export as text in `data/linkedin_export.md` (the prompt expects it; I used the files above instead).
- Decide the certificate count and the RAG metric disagreements.
- Add real links for the research section, then set `research.enabled` to `true`.
- Confirm the SANAD platform's public URL (the flagship currently links only to the GitHub profile).
- Identify the remaining certificate screenshots (see table).
