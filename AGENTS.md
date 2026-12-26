# AGENTS.md

Instructions for any AI coding agent (Claude Code, Codex, Gemini CLI, Cursor, OpenCode…)
working in this repository. Humans: the same rules apply to you.

## What this is

The personal site of Khoiron Rois (khoirlabs / CodingSkuy): Svelte 4 + Vite, hash
routing, deployed to GitHub Pages from `master` by `.github/workflows/deploy.yml`.
Content: 127 decks, 217 carousels, 127 notes, 19 videos. Two series are marked `pick` and
lead page 1 of every list, newest first: `src/lib/packs/engineer-ai/` (prologue + 3 parts) and
`src/lib/packs/digitalisasi/` (5 parts). Series are registered in `src/lib/series.ts`.
"Cerita Programmer" is a weekly series imported from the owner's content plan (see below).

## Commands

| Command | What it does |
|---|---|
| `bun install` | install (CI uses `bun install --frozen-lockfile`) |
| `bun run dev` | dev server |
| `bun run build` | design check (strict) → vite build → share pages + preview images |
| `bun run tokens` | regenerate token outputs from `src/design/tokens.json` |
| `bun run cerita` | check the finished story weeks in `content/cerita/` and generate their packs |
| `bun run design:check` | reject raw colours/fonts/easings, report off-scale values |
| `bun run design:shots` | screenshots on 3 palettes × 2 widths (needs Playwright) |
| `bun run check` | Svelte + TypeScript type check |

## Map

- `src/design/tokens.json` — **design tokens, the single source of truth**
- `src/design/tokens.css` — generated, never edit
- `src/styles.css` — global styles and component classes (uses tokens only)
- `src/views/` — one component per page/feature; `DesignSystem.svelte` is the live docs
- `src/lib/` — router, content loading, motion (`fx.ts`), sharing, palettes
- `src/lib/bugs.ts` — puzzles for "Tebak Bug" on the home console; each links to an existing article
- `src/lib/packs/<id>/` — content packs (`meta.ts` eager, `content.ts` lazy)
- `scripts/` — tokens, design check, share pages, screenshots
- `docs/design/` — `DESIGN_SYSTEM.md` (rules) and `TOKENS.md` (generated)

## Rules for UI work

Read `docs/design/DESIGN_SYSTEM.md` first. In short:

1. Use tokens and existing classes. No hex colours, font names, `cubic-bezier()` or
   off-scale radius/shadow/duration in components. Deliberate exceptions (e.g. mock-ups
   of other platforms) go between `design-exception:start <reason>` / `design-exception:end`.
2. Accent fills carry `--ink` text. Text passes AA on all eight palettes.
3. Motion: `transform`/`opacity` only, `--spring` or `--ease`, `--dur-*`. Must work with
   `prefers-reduced-motion`.
4. New component or token → update `/designsystem` (`src/views/DesignSystem.svelte`) and
   `docs/design/DESIGN_SYSTEM.md` in the same commit.
5. Done means: `bun run check` clean, `bun run build` passes, `design:shots` reviewed
   (no overflow, nothing clipped) on desktop and phone.

For a full UI/UX task, follow `.claude/skills/uiux-workflow/SKILL.md` (Claude Code:
`/uiux-workflow`), which uses the `uiux-designer` and `uiux-reviewer` agents.

## Rules for content

Content packs are validated for format and voice; keep Bahasa Indonesia, address the
reader as "kamu", no invented statistics, no first-person anecdotes except in the Agent
Workflow series and the Digitalisasi series (both the owner's own work, in the owner's own voice).
Mark a piece `pick: true` in its pack's `meta.ts` to show it with the "Rekomendasi" badge
at the top of page 1.

### Cerita Programmer (weekly stories)

The owner's plan has 52 weeks of 38 pieces, written elsewhere. A week becomes one note, one deck
and six carousels, so all 38 pieces are on the site without 38 thin pages. To publish a week:

1. Check it is finished: all 38 numbers in the plan's "Daftar Isi" link to the week's document.
2. Export that document as markdown (all tabs) to `content/cerita/NN.md`, unchanged.
3. Add the week to `content/cerita/weeks.ts` (slug, short title, date it goes live, tags, excerpt).
4. `bun run cerita`. It rejects a week with missing numbers, chapters or draft markers.

The stories are fiction and always carry the label "cerita ilustrasi". Never write a missing week
to fill a gap, and never edit the exports: fix the plan and export again, or list a small web-only change in `edits` in `weeks.ts`.

## Never

- Commit secrets, or edit generated files by hand (`tokens.css`, `TOKENS.md`, `packs/cerita-*`, the
  palette block in `index.html`).
- Push to `master` without the owner's go-ahead in the current conversation.
