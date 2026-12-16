# Project → case file map

Notes on every case file, fact and certificate on the page, and on the resume. Which
repo it comes from, what is real, and what to replace.

**Page order:** hero (bug report No. 001 + rubber stamp) → 01 The short version (facts
table) → 02 How I test (4 steps + "From the field" note about Creator Mode on The
Universim) → 03 Case files (7 files) → 04 Work and school + What I work with → 05
Certificates I can show → 06 Contact + footer colophon.

**Look:** warm paper `#f6f4ee`, ink `#14120f`, signal red `#c92d19`, yellow `#ffd43b`,
green `#0c7a41`. Fonts are self-hosted in `assets/fonts/` (Newsreader, Archivo, IBM
Plex Mono; licence in `assets/fonts/OFL.txt`). No external requests.

**Case files (7):**

| # | Case file | Media | Link |
|---|---|---|---|
| 1 | Mometh (Desktop app) | `assets/ph-mometh.jpg` (illustration) + video `assets/demo/mometh-walkthrough.mp4` | None — private code, walkthrough on request |
| 2 | StorageHelper (Open source) | `assets/ph-storage.jpg` (illustration) | GitHub: prakash4820H/StorageHelper |
| 3 | ActorConnect (Team web app) | `.pr-tile` ink tile: "17" + 17 yellow ticks + video `assets/demo/actorconnect-walkthrough.mp4` | None — private team code, walkthrough on request |
| 4 | QuickCart (Live web app) | `assets/quickcart-storefront.jpg` + `assets/quickcart-admin.jpg` (real screenshots) | Live: quick-cart-five-psi.vercel.app |
| 5 | WorldBox Unit Mod (Open source) | `assets/ph-worldbox.jpg` (illustration) | GitHub: prakash4820H/Unit-Mod-For-World-Box |
| 6 | Local LLM benchmark (Personal lab) | CSS bar chart (103 / 55 / 11 / 0.4 tok/s) | None — code on request |
| 7 | Pixel art (Hobby) | `assets/pixel-art-sheet.jpg` (real sprites) | None — hobby |

**Image status:** three case files show real images (QuickCart storefront and admin,
Pixel art sprites), one uses a CSS tile (ActorConnect), one uses a CSS chart (Local LLM
benchmark), and three use images drawn with PIL (`ph-mometh.jpg`, `ph-storage.jpg`,
`ph-worldbox.jpg`). Those three are labelled `Illustration — not a screenshot` in the
figure caption on the page itself, so a reader is not misled into thinking they are the
app UI. Replace them with real screenshots when you can and change the caption; the
images should be 1200×700.

**Demo videos:** two labelled animated walkthroughs sit under the Mometh and ActorConnect
cards (`assets/demo/`). They are hand-built HTML animation pages captured frame by frame
(25 fps, 1280×720, H.264 + AAC) with text-to-speech narration — not screen recordings.
Each has a persistent on-screen label "Animated walkthrough — not a screen recording",
and the caption on the page and the video end card say the same. Posters are
`assets/demo/mometh-poster.jpg` and `assets/demo/actorconnect-poster.jpg`.

One real QuickCart screenshot is on disk and unused: `assets/quickcart-deals.jpg`
(cropped old capture). Add it as a gallery item if you want.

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
or the settings panel (Win + Shift + S), save to `assets/ph-mometh.jpg` at 1200×700,
and change the figcaption from "Illustration — not a screenshot of the app".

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

## 3. ActorConnect — `.pr-tile` (CSS tile, no image)

| | |
|---|---|
| Repo | `prakash4820H/Actor-s-hub` (private) |
| Stack | React 19, TypeScript, Vite, Tailwind CSS |
| Media | `.pr-tile`: ink panel with kicker, yellow "17", label and 17 tick marks (one per PR). `role="img"` with a full label. |

Facts: Oct 2025 – May 2026 work on the app; 17 pull requests opened (sign-in/sign-up,
profiles and photo upload, search filter bar, in-app media player, application page,
testing). No public repo link on the page because the repo is private.

**To replace:** run it locally (`npm install && npm run dev`), screenshot the search
page, save as `assets/actorconnect.jpg` (1200×700) and swap the `.pr-tile` block for a
`.case-figure`.

---

## 4. QuickCart — `quickcart-storefront.jpg` (real)

| | |
|---|---|
| Repo | `prakash4820H/QuickCart` (private) |
| Live | https://quick-cart-five-psi.vercel.app |
| Storefront image | `assets/quickcart-storefront.jpg` — fresh headless Chrome capture of the live home page, 1200×700 (Dec 2026). |
| Admin image | `assets/quickcart-admin.jpg` — old capture of the admin dashboard (revenue and stock cards). Edges are cropped in the source; retaking needs an admin login. |
| Unused | `assets/quickcart-deals.jpg` — old cropped capture of the deals page. |

Case file links to the live site; the code is private (walkthrough on request).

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

## Facts table (01 The short version)

| Row | Figure | Meaning |
|---|---|---|
| Shipped games tested | 2 | WorldBox (credited) and The Universim (Crytivo) |
| Windows desktop apps built | 2 | Mometh, StorageHelper |
| Pull requests on a team web app | 17 | ActorConnect, Oct 2025 – May 2026 |
| Certificates I can show | 4 | See below |
| Right now | — | Testing local LLMs on a 6 GB laptop GPU to find models good enough to build real projects on consumer hardware |

## Hero and field note (writer's own words, kept as given)

- Hero: "I find the bugs players hit. Then I build software that holds up." Stamp: "Tested like a player / VERIFIED / Reported like a pro".
- Ticket bar: "Bug report — No. 001 · Reported by Jaya Prakash Pinninti · Rajahmundry, India · Open to work".
- Field note (02 How I test): the Creator Mode story from The Universim — he enabled Creator Mode, the build broke, and the founder said testers are not supposed to use it because players never will; it defeats the purpose. Quoted in his own words.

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
