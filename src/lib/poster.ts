// Draws branded share images in the browser: a 9:16 story, a 4:5 feed post and a 1.91:1 card,
// each in one of ten layouts. (The link-preview card that platforms fetch is rendered at
// build time by scripts/share-pages.ts; the "card" format here is the downloadable image.)
//
// Every text block is fitted into a box: the font shrinks until the text fits both the width
// and the height, and the description gives up lines before anything can spill. Nothing is
// drawn outside its box, whatever the title length.
import { INK, type Palette } from './palettes';
import { sectionLabel } from './palettes';
import avatarUrl from '../assets/portrait-400.webp';

export type Format = 'story' | 'post' | 'card';
export const SIZES: Record<Format, [number, number]> = { story: [1080, 1920], post: [1080, 1350], card: [1200, 630] };
/** `quote`: a passage the reader highlighted; it becomes the headline and the title becomes its source. */
export type PosterItem = { section: string; title: string; text: string; tag?: string; quote?: string; points?: string[] };

export type Layout = 'kartu' | 'poster' | 'pita' | 'kutipan' | 'belah' | 'minimal' | 'poin' | 'obrolan' | 'terminal' | 'konsol';
export const LAYOUTS: { id: Layout; label: string }[] = [
  { id: 'kartu', label: 'Kartu' },
  { id: 'poster', label: 'Poster' },
  { id: 'pita', label: 'Pita' },
  { id: 'kutipan', label: 'Kutipan' },
  { id: 'belah', label: 'Belah' },
  { id: 'minimal', label: 'Minimal' },
  { id: 'poin', label: 'Poin' },
  { id: 'obrolan', label: 'Obrolan' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'konsol', label: 'Konsol' }
];

const DISPLAY = '"Anybody Variable", "Anybody", system-ui, sans-serif';
const MONO = '"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, monospace';
const TEXT = '"Onest Variable", "Onest", system-ui, sans-serif';
export const display = (s: number) => `800 ${s}px ${DISPLAY}`;
export const bold = (s: number) => `700 ${s}px ${TEXT}`;
export const regular = (s: number) => `400 ${s}px ${TEXT}`;

export const mono = (s: number) => `500 ${s}px ${MONO}`;
export const monoBold = (s: number) => `800 ${s}px ${MONO}`;

let avatar: Promise<HTMLImageElement> | null = null;
export const loadAvatar = () => (avatar ??= new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = avatarUrl; }));

export type Ctx = CanvasRenderingContext2D;
export const loadFonts = () => Promise.all([document.fonts.load(display(80)), document.fonts.load(bold(40)), document.fonts.load(regular(40)), document.fonts.load(mono(40)), document.fonts.load(monoBold(40))]).catch(() => {});
export type Box = { x: number; y: number; w: number; h: number };

/** Greedy word wrap. Returns lines; a single word wider than `width` stays on its own line. */
export function wrap(ctx: Ctx, text: string, width: number) {
  const out: string[] = [];
  let cur = '';
  for (const w of text.split(/\s+/).filter(Boolean)) {
    const next = cur ? cur + ' ' + w : w;
    if (!cur || ctx.measureText(next).width <= width) cur = next;
    else { out.push(cur); cur = w; }
  }
  if (cur) out.push(cur);
  return out;
}
/** Wraps into at most `max` lines, ending the last with "…" when text is cut. */
export function clamp(ctx: Ctx, text: string, width: number, max: number) {
  const all = wrap(ctx, text, width);
  if (all.length <= max) return all;
  const kept = all.slice(0, max);
  let last = kept[max - 1];
  while (ctx.measureText(last + '…').width > width && last.length > 1) last = last.slice(0, -1);
  kept[max - 1] = last.trimEnd() + '…';
  return kept;
}
/** The largest size (from `max` down to `min`) at which `text` fits the box; at `min` it is clamped. */
export function fit(ctx: Ctx, text: string, font: (s: number) => string, w: number, h: number, max: number, min: number, lh: number) {
  for (let s = Math.round(max); s >= min; s -= 2) {
    ctx.font = font(s);
    const ls = wrap(ctx, text, w);
    if (ls.length * s * lh <= h && ls.every((l) => ctx.measureText(l).width <= w)) return { size: s, lines: ls };
  }
  ctx.font = font(min);
  // last resort: break over-long words by characters
  const rows = Math.floor(h / (min * lh));
  if (rows < 1) return { size: min, lines: [] as string[] };
  const ls = clamp(ctx, text, w, rows).map((l) => {
    while (ctx.measureText(l).width > w && l.length > 2) l = l.slice(0, -2) + '…';
    return l;
  });
  return { size: min, lines: ls };
}
export function drawLines(ctx: Ctx, ls: string[], x: number, y: number, size: number, lh: number) {
  ctx.textBaseline = 'alphabetic';
  ls.forEach((l, i) => ctx.fillText(l, x, y + size * 0.9 + i * size * lh));
  return y + ls.length * size * lh;
}
/**
 * Title, then description, inside one box. The title takes up to `share` of the height;
 * the description gets whatever is left, in whole lines, or is dropped.
 */
function titleAndText(ctx: Ctx, title: string, text: string, b: Box, o: { max: number; min: number; ds: number; color: string; share?: number; dLines?: number; lh?: number }) {
  const lh = o.lh ?? 1.02;
  const t = fit(ctx, title, display, b.w, b.h * (o.share ?? 0.7), o.max, o.min, lh);
  ctx.fillStyle = o.color; ctx.font = display(t.size);
  let y = drawLines(ctx, t.lines, b.x, b.y, t.size, lh);
  const gap = o.ds * 1.1, dlh = 1.38;
  const room = Math.floor((b.y + b.h - y - gap) / (o.ds * dlh));
  const n = Math.min(room, o.dLines ?? 4);
  if (text && n >= 1) {
    ctx.font = regular(o.ds); ctx.globalAlpha = 0.86;
    y = drawLines(ctx, clamp(ctx, text, b.w, n), b.x, y + gap, o.ds, dlh);
    ctx.globalAlpha = 1;
  }
  return y;
}
/** Cuts a single line with an ellipsis until it is no wider than `w` (font must already be set). */
function fitWidth(ctx: Ctx, t: string, w: number) {
  if (ctx.measureText(t).width <= w) return t;
  while (t.length > 1 && ctx.measureText(t + '…').width > w) t = t.slice(0, -1);
  return t.trimEnd() + '…';
}
export function pill(ctx: Ctx, x: number, y: number, label: string, size: number, fill: string, stroke: string, ink: string, rot = 0, maxW = Infinity) {
  ctx.save();
  ctx.font = bold(size);
  label = fitWidth(ctx, label, maxW - size * 1.6);
  const w = ctx.measureText(label).width + size * 1.6, h = size * 1.9;
  ctx.translate(x, y); ctx.rotate((rot * Math.PI) / 180);
  ctx.beginPath(); ctx.roundRect(0, 0, w, h, h / 2); ctx.fillStyle = fill; ctx.fill();
  ctx.lineWidth = Math.max(2, size / 8); ctx.strokeStyle = stroke; ctx.stroke();
  ctx.fillStyle = ink; ctx.textBaseline = 'middle'; ctx.fillText(label, size * 0.8, h / 2 + 1);
  ctx.restore();
  return { w, h };
}
export function blob(ctx: Ctx, x: number, y: number, r: number, color: string, alpha: number) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
async function author(ctx: Ctx, x: number, y: number, size: number, color: string, sub: string) {
  drawAuthor(ctx, await loadAvatar().catch(() => null), x, y, size, color, sub);
}
export function drawAuthor(ctx: Ctx, img: HTMLImageElement | null, x: number, y: number, size: number, color: string, sub: string) {
  const alpha = ctx.globalAlpha;
  ctx.save();
  ctx.beginPath(); ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2); ctx.closePath();
  ctx.lineWidth = size / 18; ctx.strokeStyle = color; ctx.stroke(); ctx.clip();
  if (img) ctx.drawImage(img, x, y, size, size);
  ctx.restore();
  ctx.fillStyle = color; ctx.textBaseline = 'alphabetic';
  ctx.font = bold(size * 0.4); ctx.fillText('Khoiron Rois', x + size * 1.25, y + size * 0.45);
  ctx.globalAlpha = alpha * 0.8; ctx.font = regular(size * 0.3); ctx.fillText(sub, x + size * 1.25, y + size * 0.85); ctx.globalAlpha = alpha;
}

const lum = (hex: string) => { const n = parseInt(hex.slice(1), 16); return (n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11; };
/** The palette's light colour, for text on ink. */
export const paper = (p: Palette) => (lum(p.bg) > lum(p.fg) ? p.bg : p.fg);

/** A speech bubble with ink text; `side` is where its tail points. */
export function bubble(ctx: Ctx, b: Box, fill: string, side: 'l' | 'r', s = 1, stroke = INK) {
  const r = 44 * s, tx = side === 'l' ? b.x + 46 * s : b.x + b.w - 46 * s, d = side === 'l' ? 1 : -1;
  ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = 7 * s; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, r); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(tx, b.y + b.h - 6 * s); ctx.lineTo(tx - 22 * s * d, b.y + b.h + 40 * s); ctx.lineTo(tx + 52 * s * d, b.y + b.h - 6 * s); ctx.stroke(); ctx.fill();
  ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, r); ctx.fill();
}
/** A terminal window; returns the room for its text. */
export function terminal(ctx: Ctx, b: Box, p: Palette, name: string, s = 1): Box {
  const bar = 76 * s, r = 40 * s;
  ctx.fillStyle = p.a1; ctx.beginPath(); ctx.roundRect(b.x + 16 * s, b.y + 16 * s, b.w, b.h, r); ctx.fill();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, r); ctx.fill();
  ctx.lineWidth = 6 * s; ctx.strokeStyle = p.fg; ctx.stroke();
  [p.a1, p.a2, p.a3].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(b.x + (48 + i * 44) * s, b.y + bar / 2 + 4 * s, 13 * s, 0, Math.PI * 2); ctx.fill(); });
  ctx.save(); ctx.globalAlpha *= 0.7; ctx.fillStyle = paper(p); ctx.font = mono(26 * s); ctx.textBaseline = 'middle'; ctx.fillText(fitWidth(ctx, name, b.w - 230 * s), b.x + 190 * s, b.y + bar / 2 + 5 * s); ctx.restore();
  return { x: b.x + 48 * s, y: b.y + bar + 34 * s, w: b.w - 96 * s, h: b.h - bar - 76 * s };
}

/**
 * Frame geometry per format. `area` is where a layout may put its content.
 * Story: the top 300px sit under Instagram's bar and the band below the author row is left
 * empty for the link sticker.
 */
function frame(format: Format) {
  const [W, H] = SIZES[format];
  const s = format === 'card' ? 0.62 : 1; // type scale relative to the 1080-wide formats
  const pad = format === 'story' ? 90 : format === 'post' ? 84 : 56;
  const av = format === 'story' ? 120 : format === 'post' ? 104 : 64;
  const avY = format === 'story' ? 1370 : H - pad - av;
  const top = format === 'story' ? 340 : pad;
  const bottom = format === 'story' ? 1320 : avY - (format === 'post' ? 48 : 22);
  return { W, H, s, pad, av, avY, area: { x: pad, y: top, w: W - pad * 2, h: bottom - top } as Box };
}

export async function render(it: PosterItem, p: Palette, format: Format, layout: Layout = 'kartu'): Promise<HTMLCanvasElement> {
  await loadFonts();
  const F = frame(format);
  const { W, H, s, area: A } = F;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d')!;
  const label = `${sectionLabel[it.section] ?? ''}${it.tag ? ' · #' + it.tag : ''}`;
  // a highlighted quote leads; the article title moves to the line under it
  const head = it.quote ? `“${it.quote}”` : it.title;
  const sub = it.quote ? `Dari: ${it.title}` : it.text;
  const T = it.quote ? head : head.toUpperCase();
  const story = format === 'story';
  const ds = (story ? 40 : format === 'post' ? 38 : 26);
  let authorInk = p.fg, topInk = p.fg;

  ctx.fillStyle = p.bg; ctx.fillRect(0, 0, W, H);

  if (layout === 'kartu') {
    blob(ctx, W - 40, story ? 260 : 0, 380 * s, p.a2, 0.4); blob(ctx, 80, H - 200 * s, 420 * s, p.a3, 0.3);
    const c: Box = story ? A : { x: A.x, y: A.y + 10 * s, w: A.w, h: A.h - 40 * s } // room for the tilt + shadow above the author row;
    const r = 56 * s;
    ctx.save(); ctx.translate(c.x + c.w / 2, c.y + c.h / 2); ctx.rotate((-2 * Math.PI) / 180); ctx.translate(-(c.x + c.w / 2), -(c.y + c.h / 2));
    ctx.fillStyle = p.fg; ctx.beginPath(); ctx.roundRect(c.x + 16 * s, c.y + 16 * s, c.w, c.h, r); ctx.fill();
    ctx.fillStyle = p.a1; ctx.beginPath(); ctx.roundRect(c.x, c.y, c.w, c.h, r); ctx.fill();
    ctx.lineWidth = 7 * s; ctx.strokeStyle = INK; ctx.stroke();
    const inset = (story ? 60 : 56) * s;
    const pl = pill(ctx, c.x + inset, c.y + inset, label, 32 * s, INK, INK, p.a1, 0, c.w - inset * 2);
    const tb: Box = { x: c.x + inset, y: c.y + inset + pl.h + 36 * s, w: c.w - inset * 2, h: c.h - inset * 2 - pl.h - 36 * s };
    titleAndText(ctx, T, sub, tb, { max: story ? 108 : format === 'post' ? 104 : 80, min: 40 * s, ds: ds * (format === 'card' ? 0.85 : 1), color: INK, dLines: story ? 5 : format === 'post' ? 4 : 2 });
    ctx.restore();
  }

  else if (layout === 'poster') {
    ctx.fillStyle = p.a1; ctx.fillRect(0, 0, W, H);
    blob(ctx, W, 0, 520 * s, p.a2, 0.55); blob(ctx, 0, H, 420 * s, p.a3, 0.45);
    ctx.lineWidth = 14 * s; ctx.strokeStyle = INK; ctx.beginPath(); ctx.roundRect(28 * s, 28 * s, W - 56 * s, H - 56 * s, 44 * s); ctx.stroke();
    const pl = pill(ctx, A.x, A.y, label, 32 * s, INK, INK, p.a1, -2, A.w - 20 * s);
    const tb: Box = { x: A.x, y: A.y + pl.h + 40 * s, w: A.w, h: A.h - pl.h - 40 * s };
    titleAndText(ctx, T, sub, tb, { max: (format === 'card' ? 110 : 190), min: 44 * s, ds, color: INK, share: 0.78, dLines: story ? 4 : 3, lh: 0.96 });
    authorInk = INK; topInk = INK;
  }

  else if (layout === 'pita') {
    blob(ctx, W - 60 * s, H * 0.55, 460 * s, p.a3, 0.25);
    const pl = pill(ctx, A.x, A.y, label, 32 * s, p.a1, INK, INK, -3, A.w - 20 * s);
    const tb: Box = { x: A.x + 18 * s, y: A.y + pl.h + 56 * s, w: A.w - 36 * s, h: (A.h - pl.h - 56 * s) * 0.74 };
    const lh = 1.44;
    const t = fit(ctx, T, display, tb.w, tb.h, format === 'card' ? 90 : 128, 40 * s, lh);
    ctx.font = display(t.size);
    const bands = [p.a1, p.a2, p.a3];
    let y = tb.y;
    t.lines.forEach((l, i) => {
      const lw = ctx.measureText(l).width;
      ctx.save();
      // turn around the band's centre; neighbours tilt opposite ways, so keep lw·θ well under the gap
      const gap = t.size * (lh - 1.18), half = lw / 2 + 16 * s;
      const th = Math.min((0.8 * Math.PI) / 180, (gap * 0.4) / (2 * half));
      ctx.translate(tb.x + lw / 2, y + t.size * lh / 2); ctx.rotate(i % 2 ? th : -th);
      ctx.fillStyle = bands[i % 3]; ctx.beginPath(); ctx.roundRect(-half, -t.size * 0.62, lw + 32 * s, t.size * 1.18, 10 * s); ctx.fill();
      ctx.lineWidth = 4 * s; ctx.strokeStyle = INK; ctx.stroke();
      ctx.fillStyle = INK; ctx.textBaseline = 'middle'; ctx.fillText(l, -lw / 2, t.size * 0.04);
      ctx.restore();
      y += t.size * lh;
    });
    const rest: Box = { x: A.x, y: y + 30 * s, w: A.w, h: A.y + A.h - y - 30 * s };
    const n = Math.min(story ? 5 : format === 'post' ? 4 : 2, Math.floor(rest.h / (ds * 1.38)));
    if (sub && n >= 1) { ctx.fillStyle = p.fg; ctx.font = regular(ds); ctx.globalAlpha = 0.86; drawLines(ctx, clamp(ctx, sub, rest.w, n), rest.x, rest.y, ds, 1.38); ctx.globalAlpha = 1; }
  }

  else if (layout === 'kutipan') {
    blob(ctx, W, H * 0.3, 360 * s, p.a2, 0.3);
    const quoteText = it.quote || it.text || it.title;
    const mark = 260 * s;
    ctx.fillStyle = p.a1; ctx.font = display(mark); ctx.textBaseline = 'alphabetic'; ctx.fillText('“', A.x - 10 * s, A.y + mark * 0.78);
    // caption at the bottom of the area: label and the title
    const capH = (format === 'card' ? 200 : 230) * s;
    const qb: Box = { x: A.x, y: A.y + mark * 0.55, w: A.w, h: A.h - mark * 0.55 - capH - 24 * s };
    const q = fit(ctx, quoteText, bold, qb.w, qb.h, format === 'card' ? 56 : 84, 26 * s, 1.24);
    ctx.fillStyle = p.fg; ctx.font = bold(q.size); drawLines(ctx, q.lines, qb.x, qb.y, q.size, 1.24);
    const cy = A.y + A.h - capH;
    ctx.fillStyle = p.a1; ctx.fillRect(A.x, cy, 120 * s, 8 * s);
    const pl = pill(ctx, A.x, cy + 28 * s, label, 26 * s, p.a2, INK, INK, 0, A.w);
    ctx.fillStyle = p.fg; ctx.globalAlpha = 0.9;
    const minT = format === 'card' ? 22 : 30; // absolute px: readable in a feed
    const tt = fit(ctx, it.title, bold, A.w, capH - pl.h - 40 * s, Math.max(minT, 44 * s), minT, 1.25);
    ctx.font = bold(tt.size); drawLines(ctx, tt.lines, A.x, cy + 28 * s + pl.h + 12 * s, tt.size, 1.25); ctx.globalAlpha = 1;
  }

  else if (layout === 'belah') {
    const split = A.y + A.h * (format === 'card' ? 0.62 : 0.6);
    ctx.fillStyle = p.a2; ctx.fillRect(0, 0, W, split);
    blob(ctx, W - 80 * s, split * 0.35, 300 * s, p.a1, 0.5);
    ctx.fillStyle = INK; ctx.fillRect(0, split - 8 * s, W, 16 * s);
    const pl = pill(ctx, A.x, A.y, label, 32 * s, INK, INK, p.a2, 0, A.w);
    const tb: Box = { x: A.x, y: A.y + pl.h + 34 * s, w: A.w, h: split - 40 * s - (A.y + pl.h + 34 * s) };
    const t = fit(ctx, T, display, tb.w, tb.h, format === 'card' ? 96 : 140, 40 * s, 1.0);
    ctx.fillStyle = INK; ctx.font = display(t.size);
    drawLines(ctx, t.lines, tb.x, tb.y + Math.max(0, tb.h - t.lines.length * t.size), t.size, 1.0); // sits on the split line
    const db: Box = { x: A.x, y: split + 44 * s, w: A.w, h: A.y + A.h - split - 44 * s };
    const n = Math.min(story ? 5 : 3, Math.floor(db.h / (ds * 1.38)));
    if (sub && n >= 1) { ctx.fillStyle = p.fg; ctx.font = regular(ds); ctx.globalAlpha = 0.88; drawLines(ctx, clamp(ctx, sub, db.w, n), db.x, db.y, ds, 1.38); ctx.globalAlpha = 1; }
    topInk = INK;
  }

  else if (layout === 'poin' && it.points?.length) {
    blob(ctx, W, H * 0.2, 420 * s, p.a2, 0.28);
    const pl = pill(ctx, A.x, A.y, label, 30 * s, p.a1, INK, INK, -2, A.w - 20 * s);
    const ty = A.y + pl.h + 30 * s, wide = format === 'card';
    // a wide card has no height to spare: title left, points right
    const tb: Box = wide ? { x: A.x, y: ty, w: A.w * 0.44, h: A.h - pl.h - 30 * s } : { x: A.x, y: ty, w: A.w, h: A.h * 0.34 };
    const t = fit(ctx, T, display, tb.w, tb.h, wide ? 74 : 104, 34 * s, 1.0);
    ctx.fillStyle = p.fg; ctx.font = display(t.size); const b = drawLines(ctx, t.lines, tb.x, tb.y, t.size, 1.0);
    const L: Box = wide ? { x: A.x + A.w * 0.49, y: A.y, w: A.w * 0.51, h: A.h } : { x: A.x, y: b + 44 * s, w: A.w, h: A.y + A.h - b - 44 * s };
    const pts = it.points.slice(0, 3), gap = 26 * s, rh = Math.min((L.h - gap * (pts.length - 1)) / pts.length, 210 * s);
    pts.forEach((q, i) => {
      const y = L.y + i * (rh + gap), n = Math.min(rh, 110 * s);
      ctx.fillStyle = p.fg; ctx.beginPath(); ctx.roundRect(L.x + 9 * s, y + 9 * s, L.w - 9 * s, rh, 34 * s); ctx.fill();
      ctx.fillStyle = [p.a1, p.a2, p.a3][i]; ctx.beginPath(); ctx.roundRect(L.x, y, L.w - 9 * s, rh, 34 * s); ctx.fill(); ctx.lineWidth = 5 * s; ctx.strokeStyle = INK; ctx.stroke();
      ctx.fillStyle = INK; ctx.font = display(n * 0.72); ctx.textBaseline = 'middle'; ctx.fillText(String(i + 1), L.x + 34 * s, y + rh / 2 + 4 * s);
      const f = fit(ctx, q, bold, L.w - n - 80 * s, rh - 36 * s, wide ? 34 : 50, 24 * s, 1.2);
      ctx.font = bold(f.size); drawLines(ctx, f.lines, L.x + n + 40 * s, y + (rh - f.lines.length * f.size * 1.2) / 2, f.size, 1.2);
    });
  }

  else if (layout === 'obrolan') {
    blob(ctx, 60, H * 0.75, 420 * s, p.a3, 0.25); blob(ctx, W, H * 0.12, 340 * s, p.a2, 0.25);
    const pl = pill(ctx, A.x, A.y, label, 30 * s, p.fg, p.fg, p.bg, 0, A.w);
    const y0 = A.y + pl.h + 34 * s, room = A.y + A.h - y0 - 90 * s, pd = 46 * s;
    const t = fit(ctx, head, display, A.w * 0.9 - pd * 2, room * (sub ? 0.58 : 0.9) - pd * 2, format === 'card' ? 62 : 96, 34 * s, 1.06);
    ctx.font = display(t.size);
    const tw = Math.min(A.w * 0.9, Math.max(...t.lines.map((l) => ctx.measureText(l).width)) + pd * 2), th = t.lines.length * t.size * 1.06 + pd * 2;
    bubble(ctx, { x: A.x, y: y0, w: tw, h: th }, p.a1, 'l', s);
    ctx.fillStyle = INK; ctx.font = display(t.size); drawLines(ctx, t.lines, A.x + pd, y0 + pd, t.size, 1.06);
    const y1 = y0 + th + 74 * s, rh = A.y + A.h - y1 - 44 * s;
    if (sub && rh > ds * 3) {
      const d = fit(ctx, sub, regular, A.w * 0.82 - pd * 2, rh - pd * 1.6, ds * 1.05, 24 * s, 1.36);
      ctx.font = regular(d.size);
      const dw = Math.max(...d.lines.map((l) => ctx.measureText(l).width)) + pd * 2, x = A.x + A.w - dw;
      bubble(ctx, { x, y: y1, w: dw, h: d.lines.length * d.size * 1.36 + pd * 1.6 }, p.a3, 'r', s);
      ctx.fillStyle = INK; ctx.font = regular(d.size); drawLines(ctx, d.lines, x + pd, y1 + pd * 0.8, d.size, 1.36);
    }
  }

  else if (layout === 'terminal') {
    blob(ctx, W, 0, 460 * s, p.a2, 0.3); blob(ctx, 0, H, 400 * s, p.a3, 0.3);
    const b = terminal(ctx, { x: A.x, y: A.y, w: A.w - 16 * s, h: A.h - 16 * s }, p, 'khoirlabs: ~/' + (sectionLabel[it.section] ?? '').toLowerCase(), s);
    const c = 30 * s;
    ctx.textBaseline = 'alphabetic'; ctx.fillStyle = p.a3; ctx.font = mono(c); ctx.fillText(fitWidth(ctx, `$ baca ${it.tag ? '#' + it.tag : 'sekarang'}`, b.w), b.x, b.y + c);
    const y = b.y + c * 2.3, t = fit(ctx, head, monoBold, b.w, (b.h - c * 2.3) * 0.62, format === 'card' ? 56 : 84, 30 * s, 1.14);
    ctx.fillStyle = p.a1; ctx.font = monoBold(t.size); let q = drawLines(ctx, t.lines, b.x, y, t.size, 1.14) + 30 * s;
    const d = fit(ctx, sub, mono, b.w, b.y + b.h - q, ds * 0.95, 24 * s, 1.42);
    ctx.fillStyle = paper(p); ctx.font = mono(d.size); if (sub) q = drawLines(ctx, d.lines, b.x, q, d.size, 1.42) + 18 * s;
    if (q + c < b.y + b.h) { ctx.fillStyle = p.a2; ctx.fillRect(b.x, q, c * 0.62, c * 1.1); }
  }

  else if (layout === 'konsol') {
    // the site's own handheld console, with the title on its screen
    blob(ctx, W, H, 480 * s, p.a3, 0.35); blob(ctx, 0, 0, 380 * s, p.a2, 0.35);
    const wide = format === 'card', b: Box = { x: A.x, y: A.y, w: A.w - 16 * s, h: A.h - 16 * s };
    ctx.fillStyle = p.fg; ctx.beginPath(); ctx.roundRect(b.x + 16 * s, b.y + 16 * s, b.w, b.h, 80 * s); ctx.fill();
    ctx.fillStyle = p.a1; ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 80 * s); ctx.fill(); ctx.lineWidth = 8 * s; ctx.strokeStyle = INK; ctx.stroke();
    const m = 48 * s, sc: Box = wide ? { x: b.x + m, y: b.y + m, w: b.w * 0.7, h: b.h - m * 2 } : { x: b.x + m, y: b.y + m, w: b.w - m * 2, h: b.h - m * 2 - 230 * s };
    ctx.fillStyle = p.bg; ctx.beginPath(); ctx.roundRect(sc.x, sc.y, sc.w, sc.h, 44 * s); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.clip(); ctx.fillStyle = INK; ctx.fillRect(sc.x, sc.y, sc.w, 66 * s); ctx.restore();
    ctx.fillStyle = p.a1; ctx.font = bold(28 * s); ctx.textBaseline = 'middle'; ctx.fillText(fitWidth(ctx, label, sc.w - 80 * s), sc.x + 40 * s, sc.y + 35 * s);
    ctx.lineWidth = 8 * s; ctx.strokeStyle = INK; ctx.beginPath(); ctx.roundRect(sc.x, sc.y, sc.w, sc.h, 44 * s); ctx.stroke();
    titleAndText(ctx, T, sub, { x: sc.x + 40 * s, y: sc.y + 100 * s, w: sc.w - 80 * s, h: sc.h - 136 * s }, { max: wide ? 76 : 104, min: 34 * s, ds: ds * 0.95, color: p.fg, share: 0.66, dLines: story ? 6 : 4 });
    // controls
    const px = wide ? sc.x + sc.w + (b.x + b.w - sc.x - sc.w) / 2 : b.x + m + 110 * s, py = wide ? b.y + b.h * 0.3 : b.y + b.h - m - 100 * s;
    const ax = wide ? px : b.x + b.w - m - 170 * s, ay = wide ? b.y + b.h * 0.72 : py;
    ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(px - 88 * s, py - 30 * s, 176 * s, 60 * s, 14 * s); ctx.roundRect(px - 30 * s, py - 88 * s, 60 * s, 176 * s, 14 * s); ctx.fill();
    ([['B', -56, 34, p.a2], ['A', 66, -34, p.a3]] as const).forEach(([ch, dx, dy, c]) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(ax + dx * s, ay + dy * s, 54 * s, 0, Math.PI * 2); ctx.fill(); ctx.lineWidth = 7 * s; ctx.stroke();
      ctx.fillStyle = INK; ctx.font = display(48 * s); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(ch, ax + dx * s, ay + dy * s + 3 * s); ctx.textAlign = 'left';
    });
  }

  else {
    // minimal: one accent rule, the title in the house colours, lots of air
    const bar = 16 * s;
    ctx.fillStyle = p.a1; ctx.fillRect(A.x, A.y, bar, A.h);
    const x = A.x + bar + 44 * s;
    ctx.fillStyle = p.fg; ctx.globalAlpha = 0.78; ctx.font = bold(28 * s);
    (ctx as any).letterSpacing = `${4 * s}px`; ctx.textBaseline = 'alphabetic'; ctx.fillText(fitWidth(ctx, label.toUpperCase(), A.x + A.w - x), x, A.y + 30 * s); (ctx as any).letterSpacing = '0px';
    ctx.globalAlpha = 1;
    const tb: Box = { x, y: A.y + 90 * s, w: A.x + A.w - x, h: A.h - 90 * s };
    titleAndText(ctx, head, sub, tb, { max: format === 'card' ? 84 : 120, min: 40 * s, ds, color: p.fg, share: 0.66, dLines: story ? 5 : format === 'post' ? 4 : 2, lh: 1.06 });
  }

  if (story) {
    // brand line and sticker, kept below Instagram's top bar
    ctx.fillStyle = topInk; ctx.font = bold(34); ctx.globalAlpha = 0.85; ctx.textBaseline = 'alphabetic'; ctx.fillText('KHOIRLABS · CODINGSKUY', 90, 290); ctx.globalAlpha = 1;
    pill(ctx, W - 400, 215, 'ngoding kuy!', 36, p.fg, p.fg, p.bg, 5);
    // the band below the author row stays empty: that is where the link sticker goes
    await author(ctx, F.pad + 10, F.avY, F.av, authorInk, 'Product Engineer · roiskhoiron.github.io');
  } else {
    if (layout !== 'poster') { ctx.fillStyle = p.fg; ctx.globalAlpha = 0.7; ctx.font = bold(26 * s); ctx.textBaseline = 'alphabetic'; const k = 'KHOIRLABS'; ctx.fillText(k, W - F.pad - ctx.measureText(k).width, F.avY + F.av * 0.6); ctx.globalAlpha = 1; }
    await author(ctx, F.pad, F.avY, F.av, authorInk, 'roiskhoiron.github.io');
  }
  return cv;
}

/**
 * A bordered block of an article (already rendered to `shot` by snap.ts) in the brand frame:
 * label on top, the block as large as the area allows, the article as its source below.
 * `small` is set on the canvas when the block had to shrink below its on-screen size.
 */
/** The box a block gets inside the frame (image px), below the label pill and above its source line. */
export function blockRoom(format: Format, pillH = 30 * frame(format).s * 1.9) {
  const { s, area: A } = frame(format);
  const capH = (format === 'card' ? 64 : 120) * s;
  const top = A.y + pillH + 28 * s;
  return { top, capH, room: { w: A.w, h: A.y + A.h - capH - 16 * s - top } };
}

export async function renderBlock(it: PosterItem, shot: HTMLCanvasElement, ratio: number, p: Palette, format: Format): Promise<HTMLCanvasElement> {
  await Promise.all([document.fonts.load(display(80)), document.fonts.load(bold(40))]).catch(() => {});
  const F = frame(format);
  const { W, H, s, area: A } = F;
  const story = format === 'story';
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d')!;
  ctx.fillStyle = p.bg; ctx.fillRect(0, 0, W, H);
  blob(ctx, W - 40 * s, story ? 300 : 0, 360 * s, p.a2, 0.22); blob(ctx, 60 * s, H - 160 * s, 380 * s, p.a3, 0.18);
  const label = `${sectionLabel[it.section] ?? ''}${it.tag ? ' · #' + it.tag : ''}`;
  const pl = pill(ctx, A.x, A.y, label, 30 * s, p.a1, INK, INK, -2, A.w - 20 * s);
  const { top, room, capH } = blockRoom(format, pl.h);
  const k = Math.min(room.w / shot.width, room.h / shot.height, 2.2 / ratio); // at most 2.2 image px per CSS px
  const dw = shot.width * k, dh = shot.height * k;
  ctx.drawImage(shot, A.x + (room.w - dw) / 2, top, dw, dh);
  // one CSS pixel of the block is k * ratio image pixels; below ~1 the text gets small
  if (k * ratio < (format === 'card' ? 1 : 1.3)) cv.dataset.small = '1';
  const minT = format === 'card' ? 22 : 30;
  ctx.fillStyle = p.fg; ctx.globalAlpha = 0.88;
  const tt = fit(ctx, 'Dari: ' + it.title, bold, A.w, capH, Math.max(minT, 38 * s), minT, 1.25);
  ctx.font = bold(tt.size); drawLines(ctx, tt.lines, A.x, top + dh + 16 * s, tt.size, 1.25); ctx.globalAlpha = 1;
  if (story) {
    ctx.fillStyle = p.fg; ctx.font = bold(34); ctx.globalAlpha = 0.85; ctx.textBaseline = 'alphabetic'; ctx.fillText('KHOIRLABS · CODINGSKUY', 90, 290); ctx.globalAlpha = 1;
    pill(ctx, W - 400, 215, 'ngoding kuy!', 36, p.fg, p.fg, p.bg, 5);
    await author(ctx, F.pad + 10, F.avY, F.av, p.fg, 'Product Engineer · roiskhoiron.github.io');
  } else {
    ctx.fillStyle = p.fg; ctx.globalAlpha = 0.7; ctx.font = bold(26 * s); ctx.textBaseline = 'alphabetic'; const kk = 'KHOIRLABS'; ctx.fillText(kk, W - F.pad - ctx.measureText(kk).width, F.avY + F.av * 0.6); ctx.globalAlpha = 1;
    await author(ctx, F.pad, F.avY, F.av, p.fg, 'roiskhoiron.github.io');
  }
  return cv;
}

export const toBlob = (cv: HTMLCanvasElement) => new Promise<Blob>((res, rej) => { try { cv.toBlob((b) => (b ? res(b) : rej(new Error('empty image'))), 'image/png'); } catch (e) { rej(e); } });
