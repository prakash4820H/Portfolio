# Project → card map

Notes on every card, stat and certificate on the page, and on the resume. Which repo
it comes from, what is real, and what to replace.

**Card order on the page (7 cards):**

| # | Card | Media | Link |
|---|---|---|---|
| 1 | Mometh (wide card) | `assets/ph-mometh.jpg` (illustration) | None — private code, walkthrough on request |
| 2 | StorageHelper | `assets/ph-storage.jpg` (illustration) | GitHub: prakash4820H/StorageHelper |
| 3 | ActorConnect | CSS gradient "AC" glyph | None — private team code, walkthrough on request |
| 4 | QuickCart | `assets/quickcart-storefront.jpg` (real screenshot) | Live: quick-cart-five-psi.vercel.app |
| 5 | WorldBox Unit Mod | `assets/ph-worldbox.jpg` (illustration) | GitHub: prakash4820H/Unit-Mod-For-World-Box |
| 6 | Local LLM benchmark | CSS bar chart (103 / 55 / 11 / 0.4 tok/s) | None — code available on request |
| 7 | Pixel art | `assets/pixel-art-sheet.jpg` (real sprites) | None — hobby |

**Image status:** four cards show real images, one uses a CSS glyph, one uses a CSS
chart, and three use images drawn with PIL (`ph-mometh.jpg`, `ph-storage.jpg`,
`ph-worldbox.jpg`). Those three are labelled `Illustration` on the page itself, so a
reader is not misled into thinking they are the app UI. Replace them when you can take
real screenshots; remove the `ph-tag` span on that card when you do.

Two extra real QuickCart screenshots are on disk and unused: `assets/quickcart-admin.jpg`
and `assets/quickcart-deals.jpg`. Add them as a gallery if you want.

---

## 1. Mometh — `ph-mometh.jpg` (illustration)

| | |
|---|---|
| Repo | `prakash4820H/DeskPilot` (private), old name, same code |
| Local source | `E:\Mometh` |
| Version | v0.2.0, MIT |
| Image | PIL-drawn. Green/cyan voice rings + waveform. |

Facts on the card come from `E:\Mometh\README.md` and `docs\mcp.md` (line 127: "the card
shows a port and 10 tools"). The local-only mode, approval cards, typed execution gate,
action receipts and audit trail are all described in the repo's docs.

**To replace the image:** open the app, trigger a voice turn, capture the approval card
or the settings panel (Win + Shift + S), save to `assets/ph-mometh.jpg` at 1200×700.

---

## 2. StorageHelper — `ph-storage.jpg` (illustration)

| | |
|---|---|
| Repo | https://github.com/prakash4820H/StorageHelper |
| Local source | `E:\StorageHelper` |
| Version | v1.2.0, MIT |
| Image | PIL-drawn. Cyan disk platters + green data blocks. |

Quarantine-first delete, junction moves with rollback, duplicate finder, snapshot diff,
optional Ollama planner, HTML/CSV reports — all from the repo README and code.

**To replace:** run the scan, screenshot the results table.

---

## 3. ActorConnect — no image (CSS glyph)

| | |
|---|---|
| Repo | `prakash4820H/Actor-s-hub` (private) |
| Stack | React 19, TypeScript, Vite, Tailwind CSS |
| Image | None. CSS gradient "AC" glyph. Card footer: private team code, walkthrough on request. |

Facts: Oct 2025 – May 2026 work on the app; 17 pull requests opened (sign-in/sign-up,
profiles and photo upload, search filter bar, in-app media player, application page,
testing). No public repo link on the page because the repo is private.

**To replace:** run it locally (`npm install && npm run dev`), screenshot the search
page, save as `assets/actorconnect.jpg` and swap the media block.

---

## 4. QuickCart — `quickcart-storefront.jpg` (real)

| | |
|---|---|
| Repo | `prakash4820H/QuickCart` (private) |
| Live | https://quick-cart-five-psi.vercel.app |
| Image | Real screenshot, 1200×700, from the old site's `assets/projects/q1.png`. |

Card links to the live site; the code is private (walkthrough on request).

---

## 5. WorldBox Unit Mod — `ph-worldbox.jpg` (illustration)

| | |
|---|---|
| Repo | https://github.com/prakash4820H/Unit-Mod-For-World-Box |
| Language | C#, Oct–Nov 2024 |
| Image | PIL-drawn. Isometric tile map with markers. |

Description from the GitHub repo: units, characters, traits, statuses, items, biome,
new powers. The card's line about the QA job is true — the mod was written while
testing the game.

**To replace:** launch WorldBox with the mod, screenshot the new trait or unit panel.

---

## 6. Local LLM benchmark — CSS chart (no image)

| | |
|---|---|
| Data | `D:\llm-bench-strict.csv`, `E:\LLM Benchmark Test`, `E:\FB Test\bench100` |
| Media | CSS bar chart: 103 / 55 / 11 / 0.4 tok/s for 2B / 4B / 9B / 27B |
| Note | Code available on request (no public repo) |

Every figure is measured, not estimated. Source: `E:\Mometh\docs\INFERENCE-THROUGHPUT.md`.

| Figure | Source line | Value |
|---|---|---|
| GPU | README | RTX 4050 Laptop, 6 GB GDDR6, 96-bit |
| VRAM bandwidth | README | 192 GB/s |
| 2B decode | throughput doc | ~103 tok/s, fully resident |
| 4B decode | throughput doc | ~55 tok/s, default model `qwen3.5:4b-q4_K_M` |
| 9B decode | throughput doc | ~11 tok/s with `q8_0` KV + Flash Attention |
| 27B decode | throughput doc | 0.4 tok/s, weights page from RAM |
| MCP tools | `docs/mcp.md` line 127 | 10 tools |

Do **not** add "40+ models benchmarked". The bench JSON files only contain four
distinct model tags (2B, 4B, 9B, 27B).

---

## 7. Pixel art — `pixel-art-sheet.jpg` (real)

| | |
|---|---|
| Source | `C:\Users\pinni\Downloads\SpriteWork` and `E:\AseSprite` |
| Image | Real sprites, nearest-neighbour upscaled to 1200×700 on `#07090c`. |

Five sprites: dragon knight, fireslash mage, green mage walk frames, dragon attack
frame. No UI in the frame.

---

## Stats strip (hero)

| Figure | Meaning |
|---|---|
| 2 | Desktop apps built (Mometh, StorageHelper) |
| 2 | Game QA roles (WorldBox, Crytivo / The Universim) |
| 17 | Pull requests on ActorConnect |
| 4 | Verified certificates (see below) |

## Certifications

1. AWS Academy Cloud Foundations — 16 May 2023, 20 hours — https://www.credly.com/go/YHhVCsb5
2. AWS Academy Data Analytics — 21 May 2023, 7.5 hours — https://www.credly.com/go/OZpxfi1c
3. Data Analytics Virtual Internship (10 weeks) — AICTE · EduSkills, supported by AWS Academy, May–July 2023 — certificate ID `f5b26ed0c1e0da206ee3b1d482d6be77`
4. NI LabVIEW and NI CLAD exam training — Aadhyaa Skills R&D, Feb–Mar 2022 — course completed

**Not listed:** AZ-900, DP-900 and AI-900. The four PDFs in
`E:\Certificates\Azure certi and stuff\` are blank print-to-PDFs (no text, near-empty
pages), so there is nothing verifiable to show. Add them if proof of the passed exams
is found. Coursera courses (GIS, Biology, SEO, Photography, Workplace Inclusion) are
left out because they are not tech.

---

## What is intentionally absent

- **PolyStrata** — not on the page. It is a clone of `simplexai-labs/PolyStrata`; you are not listed as a contributor.
- **Phone number** — not on the public page. It is only in the resume PDF.
- **Home address** — not anywhere. Location is "Rajahmundry, India" only.
- **Azure certs** — see above.
- **"Improved gameplay 20%" / "usability 10%"** — old resume claims with no measurement behind them. Not repeated.
- **Dead private-repo links** — Mometh, ActorConnect and QuickCart code are private; their cards say "walkthrough on request".
- **Aadhaar, PAN, caste, birth, voter, passport, licence docs** — never published.

---

## Deleted from the repo (still in git history)

`js/`, `blog/`, `README.md` (old), `resume/resume.pdf`, the QR html/png files,
`assets/projects/` (j1–j3, q1–q3). A full copy of the old site is at
`E:\FB Test\Portfolio-backup`. Recover any file with:

```bash
git log --diff-filter=D --name-only --pretty=format: -- <path>
git show <commit>:<path> > <path>
```
