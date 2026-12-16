# Project → card map

Notes on every card on the page. Which repo it comes from, what is real, and what to
replace.

**Image status:** three cards use real screenshots. Three use images I drew with PIL,
because no screenshots exist on disk for those projects. Those three are labelled
`Illustration` on the page itself, so a reader is not misled into thinking they are
the app UI. Replace them when you can take real screenshots.

---

## 1. Mometh — `ph-mometh.jpg` (illustration)

| | |
|---|---|
| Repo | https://github.com/prakash4820H/DeskPilot — **old name**, same code |
| Local source | `E:\Mometh` |
| Version | v0.2.0, MIT |
| Image | PIL-drawn. Green/cyan voice rings + waveform. |

Facts on the card come from `E:\Mometh\README.md` and `docs\mcp.md` (line 127: "the card
shows a port and 10 tools"). The local-only mode, approval cards, typed execution gate,
action receipts and audit trail are all described in the repo's docs.

**To replace the image:** open the app, trigger a voice turn, capture the approval card
or the settings panel.

```bash
# Windows Game Bar is easiest: Win+G, or
scrcpy  # not applicable
# Use: Win + Shift + S, then save to assets/ph-mometh.jpg at 1200x700
```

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

## 3. QuickCart — `quickcart-storefront.jpg` (**real**)

| | |
|---|---|
| Repo | https://github.com/prakash4820H/QuickCart |
| Live | https://quick-cart-five-psi.vercel.app |
| Image | Real screenshot, 1200×700, from the old site's `assets/projects/q1.png`. |

Two more real screenshots are on disk and unused: `assets/quickcart-admin.jpg` and
`assets/quickcart-deals.jpg`. Add them as a gallery if you want.

---

## 4. WorldBox Unit Mod — `ph-worldbox.jpg` (illustration)

| | |
|---|---|
| Repo | https://github.com/prakash4820H/Unit-Mod-For-World-Box |
| Language | C# |
| Image | PIL-drawn. Isometric tile map with markers. |

Description from the GitHub repo: units, characters, traits, statuses, items, biome,
new powers. The card's line about the QA job is true — the mod was written while
testing the game.

**To replace:** launch WorldBox with the mod, screenshot the new trait or unit panel.

---

## 5. Pixel art — `pixel-art-sheet.jpg` (**real**)

| | |
|---|---|
| Source | `C:\Users\pinni\Downloads\SpriteWork` and `E:\AseSprite` |
| Image | Real sprites, nearest-neighbour upscaled to 1200×700 on `#07090c`. |

Five sprites: dragon knight, fireslash mage, green mage walk frames, dragon attack
frame. No UI in the frame.

---

## 6. ActorConnect — no image (CSS glyph)

| | |
|---|---|
| Repo | https://github.com/prakash4820H/Actor-s-hub |
| Stack | React 19, TypeScript, Vite, Tailwind |
| Image | None. The card uses a CSS gradient "AC" glyph instead. |

This card is deliberately text-only: the repo has no live demo and no screenshot. If
you run it locally (`npm install && npm run dev`), screenshot the search page and add
it as `assets/actorconnect.jpg`.

---

## Numbers on the page

Every figure is measured, not estimated. Source: `E:\Mometh\docs\INFERENCE-THROUGHPUT.md`.

| Figure | Source line | Value |
|---|---|---|
| VRAM | README | RTX 4050 Laptop, 6 GB GDDR6, 96-bit |
| Bandwidth | README | 192 GB/s |
| 2B decode | throughput doc | ~103 tok/s, fully resident |
| 4B decode | throughput doc | ~55 tok/s, default model `qwen3.5:4b-q4_K_M` |
| 9B decode | throughput doc | ~11 tok/s with `q8_0` KV + Flash Attention |
| 27B decode | throughput doc | 0.4 tok/s, weights page from RAM |
| MCP tools | `docs/mcp.md` line 127 | 10 tools |

Do **not** add "40+ models benchmarked". The bench JSON files only contain four
distinct model tags (2B, 4B, 9B, 27B). The larger counts came from outside sources in
the throughput doc, not from measurements on this machine.

---

## What is intentionally absent

- **PolyStrata** — not on the page. You left it out.
- **ui-forge**, **benchmark suite repo** — out.
- **Phone number** — not on the page. Email only.
- **"Improved gameplay 20%"** — the old resume claimed this. It is not repeated
  anywhere because there is no measurement behind it.

---

## Deleted from the repo (still in git history)

`js/`, `blog/`, `README.md` (old), `resume/resume.pdf`, the QR html/png files,
`assets/projects/` (j1–j3, q1–q3). A full copy of the old site is at
`E:\FB Test\Portfolio-backup`. Recover any file with:

```bash
git log --diff-filter=D --name-only --pretty=format: -- <path>
git show <commit>:<path> > <path>
```
