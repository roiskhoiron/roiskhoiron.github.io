# khoirlabs design system

The text version of <https://roiskhoiron.github.io/designsystem/>. Read this before
changing anything a visitor can see. Token values live in [`TOKENS.md`](TOKENS.md)
(generated) and their source, [`src/design/tokens.json`](../../src/design/tokens.json).

## 1. Principles

1. **Loud, but readable.** Colour and tilted shapes are allowed; text must pass WCAG AA
   on every palette. The noise lives in shape and motion, never in the text.
2. **Accents carry ink.** Accent fills (`--a1 --a2 --a3`) always hold `--ink` text.
   Never put `--fg` on an accent: on dark palettes it becomes unreadable.
3. **One source of truth.** Every value comes from `tokens.json`. A hex colour, font
   name or easing written in a component is rejected by `bun run design:check`.
4. **Motion is feedback.** Everything you can touch answers with the spring
   (`--spring`). Animate `transform`, `opacity`, `translate`, `scale`, `rotate` only.
5. **Everyone is invited.** `prefers-reduced-motion` turns all motion off; every control
   is reachable by keyboard; touch targets are at least 40 px (primary 48 px+).
6. **Content first.** Decoration (stickers, blobs, marquee) lives in empty space, never
   on top of text.

## 2. Colour

The look is a pocket game console. Two **signature palettes**
carry it: **Konsol** (yellow) on home and **Kertas** (cream) on every other page, so long reads
stay calm. `index.html` picks one from the route before first paint and `syncPalette()` follows
route changes. Six extra palettes sit behind the remix button (or `C`); a remixed palette stays
for the visit and the cycle ends back at the signature pair.
Components never know which palette is active, they only use **roles**:

| Role | Use |
|---|---|
| `--bg` | page background |
| `--fg` | main text, thick outlines, default lift colour |
| `--card` | raised surfaces (cards, sheets, header) |
| `--a1` | primary accent: primary buttons, active pager, highlighter |
| `--a2` | secondary accent: decorative lift, `.no` badges |
| `--a3` | tertiary accent: hover fills |
| `--ink` | text on any accent |
| `--soft` | secondary text (derived) |
| `--line` | hairlines and quiet borders (derived) |
| `--scrim` | backdrop behind dialogs |

Do: ink on accents, accents as lift colours (`box-shadow: var(--lift-4) var(--a2)`),
accents for hover. Don't: hex in components, `--fg` on accents, long accent-coloured
text on `--bg`.

## 3. Type

| Token / class | Family | Use |
|---|---|---|
| `--text-display` `.display` | Anybody 800, uppercase | home hero only |
| `--text-h1` `.h1` | Anybody 800, uppercase | one per page |
| `--text-h2` `.h2` | Anybody 800 | section heads (with `.no`) |
| `--text-h3` `.h3` | Anybody 750 | card and item titles |
| `--text-lead` `.lead` | Onest | intro under the h1, ≤ 54ch |
| `--text-body` | Onest | body |
| `--text-small` `.small` | Onest | notes |
| `--text-label` `.label` | Onest 700, uppercase, 0.1em | metadata |
| `--mono` | JetBrains Mono | code only |

Headlines use `use:split` (letters spring in and stretch on hover). Emphasis uses the
highlighter `.hl`; links use `.link`.

## 4. Shape and lift

- Outline: `var(--border-base) solid var(--fg)` (2 px). Quiet borders: `var(--line)`.
- Radius scale: `--radius-xs 4 · sm 8 · md 12 · lg 16 · xl 20 · card 26 · stage 32 · pill 999`,
  plus `--radius-mark` (highlighter) and the hover shapes `--radius-blob-a|b|c`.
- Lift = hard shadow, no blur: `--lift-1 … --lift-7` (3 → 14 px). Colour is `--fg` or an accent.
  Hover grows the lift one or two steps; press removes it and translates by the same amount.

## 5. Space and layout

`--space-1 … --space-16` (4 → 64 px) for new components; 1–3 px optical nudges may stay
raw. Spacing is not machine-checked yet, so reviewers check it by eye. Max width `--wrap`, side
padding `--gutter`. Below 900 px the nav becomes the floating tab bar; from 900 px the header
stays on screen (sticky). Move to a keyboard-focused element with `glideTo(el, offset, true)`: a glide would fight the next Tab. `body` uses `overflow-x: clip`: `hidden` would break every sticky element.

## 6. Motion

| Token | Value | Use |
|---|---|---|
| `--spring` | cubic-bezier(0.34, 1.56, 0.64, 1) | anything that moves |
| `--ease` | cubic-bezier(0.2, 0.8, 0.2, 1) | fades, colour changes, colour floods, scroll |
| `--sway` | cubic-bezier(0.42, 0, 0.58, 1) | ambient loops (drift, wave, pulse) |
| `--dur-1 … --dur-7` | 200 → 900 ms | colour → long glides |
| `--dur-loop-fast` · `--dur-loop` · `--dur-drift` | 1.6 s · 3 s · 28 s | ambient loops |

Every `transition`/`animation` takes its duration from `--dur-*` and its easing from
`--spring`, `--ease`, `--sway` (or `linear` for constant motion). `design:check` enforces
this for the `transition` and `animation` shorthands. It does not see longhand
properties (`animation-delay`, used for staggers) or a transition that names no easing
at all; reviewers check those by eye.

Named patterns (keyframes in `styles.css`): `pop` (active choice), `rise` (slide
content), `hop` (tab bar icon), `wave`, `flip-in` (new page of items), `slide-in` /
`slide-back` (slide direction), `view-in` (route change), plus `confetti()` and
`remix()` in `src/lib/fx.ts` / `palette.ts`. Global helpers: custom cursor with
contextual labels (`data-cursor="…"`), magnetic buttons, 3D tilt with glare,
staggered scroll reveal, count-up (`use:countUp`), stickers (`use:fling`).

## 7. Components

| Component | Markup / API | Notes |
|---|---|---|
| Button | `.btn .btn-ink` / `.btn .btn-line` | one primary per area, ≥ 50 px tall |
| Tab / filter | `.tabs > .tab[aria-pressed]` | state through `aria-pressed` |
| Field | `label.field > svg + input` | lift + icon spin on focus |
| Tag | `.tag` | lowercase keywords |
| Highlighter, link | `.hl`, `.link` | |
| Section head | `.section-head > .no + .h2` | numbered sections |
| Deck card | `article.card > .tabmark, .count, h3 a.stretch` | whole card clickable |
| Carousel tile | `article.tile` | 4:5, accent fill, slight tilt |
| List entry | `article.entry` | fill sweep + blob shape on hover |
| Door | `article.path` | A/B/C choices: the three ways to connect at the end of home |
| Stats | `.stats > div > .n[use:countUp]` | |
| Sticker | `.sticker[use:fling]` | decoration only |
| Pager | `<Pager base page pages total size anchor>` | page in the URL; two neighbours either side, one on phones |
| Share | `<ShareButton item variant>` + `ShareSheet` / `ShareStudio` | |
| Choice | `<Choice label options value look onPick>` in `src/views/Choice.svelte` | one option out of a few, as chips: `role=radiogroup`, arrow keys/Home/End, one tab stop, 40px (44px solid). `look`: `solid` main choice, `segment` joined pill, `sketch` tiny drawing per option (one swipeable row below 760px), `plain` |
| Share studio | `ShareStudio` with `targets` and `KINDS` from `src/lib/share.ts` | three choices: where (LinkedIn, Instagram, Facebook, TikTok, YouTube Shorts, Threads, X) → what (video, gambar, teks; only what the target accepts, best one preselected) → style. The studio never asks for feed, reel or story: that belongs to the receiving app. Phones open the share sheet, the only way for a website to reach an installed app, with the text on the clipboard and, on Android, sent along (not to Facebook and Instagram). YouTube Shorts takes video only, and its text is the title (100 characters, no bold), with "Salin deskripsi" for the longer text. Computers download the file, copy the text and open the site. Threads and X open with the text filled in on both; a text post to Facebook copies and opens the site. The LinkedIn button in Kirim link also uses the share sheet on phones |
| Share studio image | `render(item, palette, format, layout)` in `src/lib/poster.ts` | ten layouts (kartu, poster, pita, kutipan, belah, minimal, poin, obrolan, terminal, konsol) × three sizes (4:5, 9:16, wide) × every palette; `poin` needs `points`; text is fitted to its box (font shrinks, then ellipsis), never overflows; on 9:16 the content starts at 340px and the band below the author row stays clear |
| Share studio video | `reelStyles()`, `buildReel()`, `drawReel()`, `exportReel()` in `src/lib/reel.ts`, `mp4()` in `src/lib/mp4.ts`, `compose()` in `src/lib/music.ts`, `encodeAac()` in `src/lib/aac.ts`, preview `<ReelPlayer>` (`.rp-toggle`, `.rp-sound`, `.rp-bar`), progress `.st-making` | 1080×1920, 30 fps, H.264 + AAC MP4 made on the device; a hook of about 2 seconds with the title only → the content's own points told in one of five ways (poin, hitung mundur, kata demi kata, obrolan, terminal; a quote has three, a block shows itself and scrolls when tall) → closing card; text stays inside `SAFE`; the first frame is complete because it becomes the cover; the music is composed on the device, so it carries no copyright: one mood per way of telling, a new chord and a sweep on every scene change (scenes are rounded to whole beats), and sounds that follow bubbles, typing, numbers and words; the drawing and the music share the constants `AT`, `REPLY`, `WORD`, `TYPE_AT`, `TYPE_SPEED`; the preview is muted until the reader taps the speaker; the preview can be paused and starts paused with reduced motion; changing the palette or style discards the clip; without an encoder the 9:16 image is offered instead |
| Share studio text | `compose()` in `src/lib/post-text.ts` | four styles (cerita, poin, ajak diskusi, singkat): hook, short lines, emoji as signposts, indented details, a closing line, link, hashtags. Facts come only from the content. Bold is Unicode letters on headings only, and can be switched off because screen readers read them badly. Fitted to the target's limit by dropping details, then the description, points and closing. Edits are kept per target and style |
| Highlight share | `<HighlightShare root item>` (`.hl-share`, `.hl-btn`) | blog articles only; selecting 12–280 characters in `.prose` (not code, tables, checklists) shows "Bagikan kutipan": floats above the selection on desktop, docks above the tab bar on phones/touch; rendered into `body` because `.view` has a transform; opens the studio on the Kutipan layout with `item.quote` as the headline and the article title as its source |
| Block share | `blockShare` action (`src/lib/block-share.ts`) adds `.blk-share` to `figure.fig`, `fieldset.checks` and `blockquote` in an article, and wraps tables (`.table-wrap`), code blocks (`pre`) and plain numbered lists of 3+ steps in `.blk-wrap` to carry it (tables and code scroll sideways, a list may only hold `li`); code wraps in the image, over 30 lines shows a note, the caption links to the copyable code; code, lists and tables take the heading above them as title; `snap()` in `src/lib/snap.ts`; `renderBlock()` in `poster.ts` | 40px sticker button on the block's top edge (24px outside, 16px inside, within the block's padding; a checklist legend stops 64px short of the right edge; on a list it sits at the top right, beside the first step, which is padded by `--space-12`); dim until hover on hover devices, always visible on touch; opens the studio with the block as the image: the block is laid out in a hidden iframe in the chosen palette, the iframe's viewport set to each width tried (400–800px, so breakpoints apply: a flow diagram turns vertical when narrow); widths where anything sticks out past the block's edge are skipped (960 and 1120px as fallbacks), and of the rest the one that best fills the frame wins, except that in a tall frame (story, post) a taller-than-wide arrangement is chosen when its text is readable or within 90% of the best fit's size (so a flow diagram is posted top to bottom; code and tables keep their best fit), then drawn via SVG `foreignObject` with the site fonts inlined; no layout picker for blocks; a note says when the text had to shrink |
| Player | `DeckPlayer` (`.slide`), `PostPlayer` (`.frame`) | swipe + keys |
| Pick badge | `<PickBadge>` (`.badge-pick`) | for `pick: true` items; picks lead page 1 of every list |
| Article figure | `fig() node() ask() arr() pair() loop()` in `blog-html.ts`; also `table()`, `quote()` | real text, stacks on phones; wide tables scroll inside `.table-wrap` |
| Story points | `story() stack() hub() vs() checks()` in `blog-html.ts` (`.story-*`, `.stack*`, `.hub*`, `.vs*`, `.checks`) | narrative illustrations in articles; real text; `mood` is shown by fill *and* border style; one column on phones; checklists are not saved |
| Scenes | `chat() iceberg() screens() range() halve() quad() cycle() anatomy() receipt() dots()` in `blog-html.ts` (`.sc-*`) | ten playful article illustrations; real text, stacks on phones; numbers are visible examples; roles instead of names in `chat`; use different kinds within one article |
| Week nav | `WeekNav.svelte` | contents of one week of points: prologue, six `<details>` chapters (main article + five companions), closing; the open chapter is the reader's own; the current article is an `--a1` row |
| Series nav | `<SeriesNav slug>` (`.series-nav`) | any series in `src/lib/series.ts`; part chips, `aria-current="page"` |
| Console | `<Console>` (`.gb-*`), puzzles in `src/lib/bugs.ts` | home hero; four screens (photo with mission 1, missions, Tebak Bug, reads); d-pad and A/B drive the same buttons and links that can be tapped; arrow keys work inside; results in `role="status"`; solved puzzles stay in `localStorage` (`kl-bugs`) |
| Dotted page | `html[data-pal='0'] body` in `styles.css` | the console's texture, on the Konsol palette only |
| Craft cards | `<Craft>` (`.craft-*`) | home: design, build, engineer, manage; cards pile up with `position: sticky` (off below 640 px height); keyboard focus on a covered card scrolls it back; loops only without reduced motion |
| Mission card | `<Works>` (`.work-*`, `.steps`, `.mine`, `.work-flag` "Engineered with AI", a flag floating over the top right corner, on apps the owner confirmed as AI-assisted), data in `products` (`src/lib/profile.ts`) | the business need is the title, then how it was done before (when Khoiron has told it), what people can do now, the proof and my part: an owner can stop after two lines, a recruiter reads on; a mission with a before and after takes the full width (`.story`); a step without a confirmed fact is left out, never guessed; products without a `need` are the two small cards at the end; numbers only from public store pages, with their date; real store icons (`public/apps/<icon>.webp`, 384 px), unaltered |
| Hero facts | `.hero-facts` in `Home.svelte` | up to three numbers that are already shown with their source elsewhere on the site |
| Dealt hand | `<DealtHand>` (`.hand-*`) | five random pieces with title and summary, picks excluded; fan from 1000 px, swipeable row below; new hand announced with `role="status"` |
| Series board | `<SeriesBoard cta>` (`.sb-*`) | six-step kanban story; autoplay only in view, pauses on hover/focus/interaction, arrows + dots; reduced motion starts at step 5 with no autoplay |
| Series stack | `<SeriesStack>` (`.climb-*`) | engineer-ai series only (four coloured layers); DOM order = reading order, column reversed visually; focus ring and link underline switch to `--ink` on accent layers |

Grid and flex children that hold a table or a diagram need `min-width: 0`, or their
min-content width (a table's `min-width`) widens the whole column on phones.

Rules: a stretched link (`a::after { inset: 0 }`) covers the card, so any button inside
needs its own layer (`position: relative; z-index: 2`) and its parent must not create
a lower stacking context (watch `opacity < 1`). Use `<div>` rather than `<footer>` inside
components (the site footer is styled globally).

## 8. Accessibility checklist

- [ ] Text passes AA on all eight palettes (see the contrast tables on /designsystem).
- [ ] Visible focus (3 px outline: `--fg`, or `--ink` on accent fills) on every control.
- [ ] Dialogs trap focus, close on Esc, restore focus.
- [ ] State via `aria-pressed`, `aria-current`, `aria-selected` — not colour alone.
- [ ] Targets ≥ 40 px; primary actions ≥ 48 px.
- [ ] Works with `prefers-reduced-motion: reduce`.
- [ ] Swipe always has a button and keyboard alternative.

## 9. Adding or changing UI — definition of done

1. Map every value to an existing token. Need a new one? Add it to `tokens.json`,
   run `bun run tokens`, and document why.
2. Build with existing classes and components first.
3. `bun run design:check --strict` passes (CI runs it on every build).
4. Screenshots on three palettes (signature, Pasar Malam, Kobalt) at 1280 px and 390 px:
   `bun run design:shots`. No horizontal scroll, nothing clipped, contrast holds.
5. Keyboard and reduced-motion pass.
6. New components or tokens appear on `/designsystem` and in this file, in the same commit.
