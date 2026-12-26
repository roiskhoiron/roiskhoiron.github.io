// Turns an item into a short vertical video: a hook, then the content's own points told in one
// of several ways (REEL_STYLES), and a closing card. `drawReel` paints any moment of it, so
// the preview and the exported file are the same drawing. The export runs in the browser.
import { INK, sectionLabel, type Palette } from './palettes';
import { loadDeck, loadPost, loadNote } from './content';
import { fit, clamp, wrap, drawLines, pill, blob, drawAuthor, loadFonts, loadAvatar, display, bold, regular, mono, monoBold, bubble, terminal, paper, type Ctx } from './poster';
import { mp4, type Frame } from './mp4';
import type { ShareItem } from './share';
import type { Point } from './post-text';

export const REEL_W = 1080, REEL_H = 1920, FPS = 30;
/** What stays visible under the apps' own buttons: caption below, like/share column on the right. */
const SAFE = { x: 80, y: 300, w: 820, h: 940 };
const IN = 0.5; // seconds a scene takes to slide over the previous one
// moments inside a scene that both the drawing and the music follow, in seconds
export const AT = IN * 0.6, REPLY = 1.5, WORD = 0.22, TYPE_AT = AT + 0.3, TYPE_SPEED = 34;
export type Mood = 'hangat' | 'kutipan' | 'tegang' | 'lofi' | 'riang' | 'malam';
/** Each way of telling has its music: mood, seconds per beat, and the beats a scene is rounded to. */
const SOUND: Record<ReelStyle | 'kutipan', [Mood, number, number]> = {
  poin: ['hangat', 0.7, 2], kutipan: ['kutipan', 0.8, 1], hitung: ['tegang', 0.6, 2], kata: ['lofi', WORD * 3, 1], obrolan: ['riang', 0.56, 2], terminal: ['malam', 0.62, 2]
};

export type Scene = { kind: 'hook' | 'point' | 'quote' | 'block' | 'count' | 'word' | 'chat' | 'term' | 'end'; label: string; title: string; text?: string; bullets?: string[]; n?: number; shot?: HTMLCanvasElement; dur: number };
export type ReelStyle = 'poin' | 'hitung' | 'kata' | 'obrolan' | 'terminal';
const STYLES: { id: ReelStyle; label: string }[] = [
  { id: 'poin', label: 'Poin' },
  { id: 'hitung', label: 'Hitung mundur' },
  { id: 'kata', label: 'Kata demi kata' },
  { id: 'obrolan', label: 'Obrolan' },
  { id: 'terminal', label: 'Terminal' }
];
/** The ways this item can be told: a block shows itself, a quote has no points to list. */
export const reelStyles = (it: ShareItem, points: number) => it.block ? []
  : it.quote ? STYLES.filter((s) => s.id === 'poin' || s.id === 'kata' || s.id === 'terminal').map((s) => (s.id === 'poin' ? { ...s, label: 'Kutipan' } : s))
  : STYLES.filter((s) => (s.id === 'hitung' ? points > 1 : s.id === 'poin' ? points > 0 : true));
export type Reel = { scenes: Scene[]; dur: number; mood: Mood; beat: number; seed: number; avatar: HTMLImageElement | null };

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
/** Long enough to read twice as slowly as average, never dragging. */
const time = (...s: (string | undefined)[]) => Math.min(6.5, Math.max(3, 1.3 + words(s.filter(Boolean).join(' ')) * 0.27));
const clean = (s: string) => s.replace(/`/g, '').replace(/\s*Geser\s*→?\s*$/, '').replace(/\s+/g, ' ').trim();
/** Whole sentences up to `max` characters; one long sentence is left for the layout to clamp. */
function short(s: string, max = 130) {
  const parts = clean(s).match(/[^.!?]+(?:[.!?]+(?=\s|$)|[.!?](?=\S)[^.!?]*)*\s*/g) ?? [];
  let out = '';
  for (const p of parts) { if (out && (out + p).length > max) break; out += p; }
  return out.trim();
}

async function all(it: ShareItem): Promise<Point[]> {
  if (it.section === 'decks') {
    return (await loadDeck(it.slug)).filter((s) => s.layout !== 'cover' && s.layout !== 'code').map((s) => ({
      title: clean(s.title), text: s.message ? short(s.message) : '', bullets: s.message ? undefined : (s.points ?? s.cards?.map((c) => c.title) ?? s.leftPoints)?.slice(0, 3).map(clean) }));
  }
  if (it.section === 'posts') {
    return (await loadPost(it.slug)).slice(1).filter((s) => !s.code).map((s) => ({ title: clean(s.title), text: s.bullets?.length ? '' : short(s.body), bullets: s.bullets?.slice(0, 3).map(clean) }));
  }
  if (it.section === 'blog') {
    const parse = (h: string) => new DOMParser().parseFromString(h, 'text/html').body;
    return ((await loadNote(it.slug))?.sections ?? []).filter((s) => !/^(sebelum mulai|sumber|referensi|penutup|bacaan)/i.test(s.title)).map((s) => {
      const p = [...parse(s.body).children].find((e) => e.tagName === 'P' && (e.textContent ?? '').length > 30);
      return { title: clean(parse(s.title).textContent ?? ''), text: short(p?.textContent ?? '') };
    });
  }
  return [];
}

/** Up to three points worth showing, taken from the content. */
export const contentPoints = async (it: ShareItem) => (await all(it).catch(() => [])).filter((p) => p.title && (p.text || p.bullets?.length)).slice(0, 3);
/** Splits text into pieces short enough for one screen of big words. */
function beats(s: string, max = 9) {
  const out: string[] = [];
  for (const q of clean(s).match(/\S.*?(?:[.!?,:;]+(?=\s|$)|$)/g) ?? []) {
    const w = q.trim().split(/\s+/).filter(Boolean), last = out[out.length - 1];
    if (last && words(last) + w.length <= max && !/[.!?]$/.test(last)) { out[out.length - 1] = last + ' ' + w.join(' '); continue; }
    const parts = Math.ceil(w.length / max), size = Math.ceil(w.length / parts);
    for (let i = 0; i < w.length; i += size) out.push(w.slice(i, i + size).join(' '));
  }
  return out;
}

export async function buildReel(it: ShareItem, style: ReelStyle, pts: Point[], shot?: HTMLCanvasElement): Promise<Reel> {
  const label = `${sectionLabel[it.section] ?? ''}${it.tags?.[0] ? ' · #' + it.tags[0] : ''}`;
  const scenes: Scene[] = [];
  const about = short(it.text);
  const typed = (t: string, d = '') => Math.min(14, 2 + (t.length + d.length) / 26);
  if (it.block) {
    const t = it.blockTitle || it.title;
    scenes.push({ kind: 'hook', label, title: t, text: t === it.title ? '' : `Dari: ${it.title}`, dur: 0 });
    if (shot) scenes.push({ kind: 'block', label, title: t, shot, dur: Math.max(6, 4 + pan(shot).travel / 230) });
  } else if (it.quote && style !== 'kata' && style !== 'terminal') {
    scenes.push({ kind: 'quote', label, title: `“${it.quote}”`, text: `Dari: ${it.title}`, dur: Math.max(4, Math.min(12, 1.5 + words(it.quote) * 0.32)) });
  } else {
    scenes.push({ kind: 'hook', label, title: it.title, dur: 0 });
    // without points, the description (or the quote) is the story
    const own: Point[] = it.quote ? [{ title: it.quote }] : pts.length ? pts : it.text ? [{ title: it.title, text: about }] : [];
    if (style === 'kata') {
      // whole points only, as many as fit in about half a minute
      const said: string[] = it.quote ? beats(it.quote) : [];
      if (!it.quote) for (const p of own) { const b = [...beats(p.title), ...(p.title === p.text ? [] : beats(p.text ? short(p.text, 60) : p.bullets?.[0] ?? ''))]; if (!said.length || said.length + b.length <= 13) said.push(...b); }
      said.forEach((t, i) => scenes.push({ kind: 'word', label, title: t, n: i, dur: 0.75 + words(t) * 0.26 }));
    } else if (style === 'hitung') {
      [...pts].reverse().forEach((p, i) => scenes.push({ kind: 'count', label, n: pts.length - i, title: p.title, text: p.text || p.bullets?.[0], dur: time(p.title, p.text || p.bullets?.[0]) }));
    } else if (style === 'obrolan') {
      own.forEach((p, i) => scenes.push({ kind: 'chat', label, n: i, title: p.title, text: p.text || p.bullets?.join(' '), dur: time(p.title, p.text, ...(p.bullets ?? [])) + 1 }));
    } else if (style === 'terminal') {
      own.forEach((p, i) => { const d = p.text || p.bullets?.map((q) => '- ' + q).join('\n') || ''; scenes.push({ kind: 'term', label, n: i + 1, title: p.title, text: d, dur: typed(p.title, d) }); });
    } else own.forEach((p, i) => scenes.push({ kind: 'point', label, n: i + 1, ...p, dur: time(p.title, p.text, ...(p.bullets ?? [])) }));
  }
  scenes.push({ kind: 'end', label, title: 'Baca lengkapnya', text: it.title, dur: 3.5 });
  const [mood, beat, round] = SOUND[it.quote && style === 'poin' ? 'kutipan' : style];
  // the opening is short, or viewers scroll on: the next scene is moving in by the third second
  for (const s of scenes) s.dur = s.kind === 'hook' ? Math.round(2.3 / beat) * beat : Math.ceil(s.dur / (beat * round) - 0.15) * beat * round;
  const seed = [...it.section + it.slug + style].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  const [avatar] = await Promise.all([loadAvatar().catch(() => null), loadFonts()]);
  return { avatar, scenes, mood, beat, seed, dur: scenes.reduce((s, x) => s + x.dur, 0) };
}

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const out = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const back = (x: number) => { const y = clamp01(x) - 1; return 1 + 2.4 * y * y * y + 1.4 * y * y; };

/** A block fills the width; one that is then too tall is scrolled, so its text stays readable. */
function pan(shot: HTMLCanvasElement) {
  const room = SAFE.h - 80;
  const k = Math.max(Math.min(SAFE.w / shot.width, room / shot.height), Math.min(SAFE.w / shot.width, (room + 2600) / shot.height));
  return { k, room, travel: Math.max(0, shot.height * k - room) };
}
/** Paints `f` faded and shifted for an entrance that starts at `at` seconds. */
function enter(ctx: Ctx, t: number, at: number, f: () => void, dy = 50) {
  const k = out((t - at) / 0.45);
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = k; ctx.translate(0, (1 - k) * dy); f(); ctx.restore();
}
/** Lines that arrive one after another. */
function lines(ctx: Ctx, t: number, at: number, ls: string[], x: number, y: number, size: number, lh: number) {
  ls.forEach((l, i) => enter(ctx, t, at + i * 0.1, () => drawLines(ctx, [l], x, y + i * size * lh, size, lh), 60));
  return y + ls.length * size * lh;
}
function dots(ctx: Ctx, color: string, t: number) {
  ctx.save(); ctx.globalAlpha = 0.12; ctx.fillStyle = color; ctx.beginPath();
  const off = (t * 14) % 60;
  for (let y = -60 + off; y < REEL_H; y += 60) for (let x = 30; x < REEL_W; x += 60) { ctx.moveTo(x + 5, y); ctx.arc(x, y, 5, 0, Math.PI * 2); }
  ctx.fill(); ctx.restore();
}

function scene(ctx: Ctx, s: Scene, t: number, p: Palette, avatar: Reel['avatar']) {
  const { x, y, w, h } = SAFE;
  const at = AT;
  const accents = [p.a2, p.a3, p.a1];
  if (s.kind === 'word') return word(ctx, s, t, p);
  const plain = s.kind !== 'hook' && s.kind !== 'end';
  const ink = plain ? p.fg : INK;
  ctx.fillStyle = plain ? p.bg : s.kind === 'end' ? p.a2 : p.a1; ctx.fillRect(0, 0, REEL_W, REEL_H);
  const sway = Math.sin(t * 0.8) * 30;
  if (plain) { blob(ctx, REEL_W - 60, 1500 + sway, 420, accents[(s.n ?? 1) % 3], 0.3); blob(ctx, 40, 180 - sway, 260, p.a1, 0.25); }
  else { blob(ctx, REEL_W, 120 + sway, 460, s.kind === 'end' ? p.a1 : p.a2, 0.55); blob(ctx, 0, REEL_H - 120 - sway, 420, p.a3, 0.5); }
  dots(ctx, ink, t);

  if (s.kind === 'hook') {
    enter(ctx, t, at, () => pill(ctx, x, y, s.label, 34, INK, INK, p.a1, -2, w));
    const f = fit(ctx, s.title.toUpperCase(), display, w, h * (s.text ? 0.5 : 0.8), 150, 52, 0.98);
    ctx.fillStyle = INK; ctx.font = display(f.size);
    const b = lines(ctx, t, at + 0.1, f.lines, x, y + 120, f.size, 0.98);
    if (s.text) {
      const d = fit(ctx, s.text, regular, w, y + h - b - 50, 48, 38, 1.36);
      enter(ctx, t, at + 0.6, () => { ctx.fillStyle = INK; ctx.font = regular(d.size); drawLines(ctx, d.lines, x, b + 50, d.size, 1.36); });
    }
  }

  else if (s.kind === 'point') {
    const c = accents[(s.n! - 1) % 3];
    // number sticker
    const k = back((t - at) / 0.5);
    if (t > at) {
      ctx.save(); ctx.translate(x + 75, y + 75); ctx.scale(k, k); ctx.rotate(-0.1);
      ctx.fillStyle = p.fg; ctx.beginPath(); ctx.roundRect(-65, -65, 150, 150, 40); ctx.fill();
      ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-75, -75, 150, 150, 40); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
      ctx.fillStyle = INK; ctx.font = display(96); ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillText(String(s.n), 0, 6); ctx.restore();
    }
    const f = fit(ctx, s.title, display, w - 100, s.bullets?.length ? 300 : 380, 92, 48, 1.06);
    const ch = f.lines.length * f.size * 1.06 + 100, cy = y + 200;
    // the card pops in solid: fading it would mix its colour with the background
    const ck = back((t - at - 0.1) / 0.45);
    if (t > at + 0.1) {
      ctx.save(); ctx.translate(x + w / 2, cy + ch / 2); ctx.scale(ck, ck); ctx.translate(-x - w / 2, -cy - ch / 2);
      ctx.fillStyle = p.fg; ctx.beginPath(); ctx.roundRect(x + 14, cy + 14, w, ch, 48); ctx.fill();
      ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(x, cy, w, ch, 48); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = INK; ctx.font = display(f.size); lines(ctx, t, at + 0.25, f.lines, x + 50, cy + 50, f.size, 1.06);
    let b = cy + ch + 56;
    if (s.text) {
      const d = fit(ctx, s.text, regular, w, y + h - b, 48, 38, 1.36);
      const by = b; enter(ctx, t, at + 0.55, () => { ctx.fillStyle = p.fg; ctx.font = regular(d.size); drawLines(ctx, d.lines, x, by, d.size, 1.36); });
      b += d.lines.length * d.size * 1.36 + 28;
    }
    // one size for all bullets, small enough that every one of them fits
    const bullets = s.bullets ?? [], room = y + h - b;
    let bs = 46, rows: string[][] = [];
    do { bs -= 2; ctx.font = regular(bs); rows = bullets.map((q) => wrap(ctx, q, w - 60)); }
    while (bs > 30 && rows.reduce((n, r) => n + r.length * bs * 1.3 + 20, -20) > room);
    rows.forEach((ls, i) => {
      const by = b;
      enter(ctx, t, at + 0.75 + i * 0.35, () => {
        ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(x, by + bs * 0.27, 30, 30, 8); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = p.fg; ctx.stroke();
        ctx.fillStyle = p.fg; ctx.font = regular(bs); drawLines(ctx, ls, x + 60, by, bs, 1.3);
      });
      b += ls.length * bs * 1.3 + 20;
    });
  }

  else if (s.kind === 'quote') {
    enter(ctx, t, at, () => { ctx.fillStyle = p.a1; ctx.beginPath(); ctx.roundRect(x, y, 130, 16, 8); ctx.fill(); });
    const f = fit(ctx, s.title, bold, w, h - 240, 96, 40, 1.22);
    ctx.fillStyle = p.fg; ctx.font = bold(f.size);
    const b = lines(ctx, t, at + 0.1, f.lines, x, y + 60, f.size, 1.22);
    enter(ctx, t, at + 0.9, () => { ctx.fillStyle = p.fg; ctx.font = regular(40); drawLines(ctx, clamp(ctx, s.text ?? '', w, 3), x, b + 40, 40, 1.35); });
  }

  else if (s.kind === 'block' && s.shot) {
    enter(ctx, t, at, () => pill(ctx, x, y - 20, s.label, 32, p.a1, INK, INK, -2, w));
    const top = y + 80, { k, room, travel } = pan(s.shot);
    const m = clamp01((t - 1.6) / (s.dur - 2.6)), scroll = travel * m * m * (3 - 2 * m);
    const dw = s.shot.width * k, dh = s.shot.height * k;
    enter(ctx, t, at + 0.15, () => {
      ctx.beginPath(); ctx.rect(0, top - 10, REEL_W, room + 20); ctx.clip();
      ctx.drawImage(s.shot!, x + (w - dw) / 2, top + (travel ? -scroll : (room - dh) / 2), dw, dh);
    }, 90);
  }

  else if (s.kind === 'count') {
    const c = accents[(s.n! - 1) % 3], k = back((t - at) / 0.5);
    if (t > at) {
      ctx.save(); ctx.translate(x + w / 2, y + 230); ctx.scale(k, k); ctx.rotate(-0.05 + Math.sin(t * 2) * 0.02);
      ctx.font = display(560); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      ctx.fillStyle = p.fg; ctx.fillText(String(s.n), 22, 42);
      ctx.lineWidth = 26; ctx.strokeStyle = INK; ctx.strokeText(String(s.n), 0, 20); ctx.fillStyle = c; ctx.fillText(String(s.n), 0, 20); ctx.restore();
    }
    const f = fit(ctx, s.title, display, w, 230, 84, 44, 1.04);
    ctx.fillStyle = p.fg; ctx.font = display(f.size);
    const b = lines(ctx, t, at + 0.35, f.lines, x, y + 490, f.size, 1.04) + 26;
    if (s.text) { const d = fit(ctx, s.text, regular, w, y + h - b, 44, 34, 1.34); enter(ctx, t, at + 0.7, () => { ctx.fillStyle = p.fg; ctx.font = regular(d.size); drawLines(ctx, d.lines, x, b, d.size, 1.34); }); }
  }

  else if (s.kind === 'chat') {
    const pop = (from: number, ox: number, oy: number, f: () => void) => { const k = back((t - from) / 0.4); if (t <= from) return; ctx.save(); ctx.translate(ox, oy); ctx.scale(k, k); ctx.translate(-ox, -oy); f(); ctx.restore(); };
    const pd = 46, f = fit(ctx, s.title, display, w * 0.92 - pd * 2, 330, 84, 44, 1.06);
    ctx.font = display(f.size);
    const bw = Math.max(...f.lines.map((l) => ctx.measureText(l).width)) + pd * 2, bh = f.lines.length * f.size * 1.06 + pd * 2;
    pop(at, x, y + bh, () => { bubble(ctx, { x, y, w: bw, h: bh }, accents[s.n! % 3], 'l'); ctx.fillStyle = INK; ctx.font = display(f.size); drawLines(ctx, f.lines, x + pd, y + pd, f.size, 1.06); });
    if (s.text) {
      const y1 = y + bh + 84, d = fit(ctx, s.text, regular, w * 0.86 - pd * 2, y + h - y1 - pd * 2, 48, 36, 1.36);
      ctx.font = regular(d.size);
      const dw = Math.max(...d.lines.map((l) => ctx.measureText(l).width)) + pd * 2, dx = x + w - dw, dh = d.lines.length * d.size * 1.36 + pd * 1.8;
      const c = accents[(s.n! + 1) % 3], reply = at + REPLY;
      if (t < reply) pop(at + 0.6, x + w, y1 + 110, () => {
        bubble(ctx, { x: x + w - 210, y: y1, w: 210, h: 110 }, c, 'r'); ctx.fillStyle = INK;
        for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x + w - 155 + i * 50, y1 + 55 - Math.max(0, Math.sin(t * 9 - i)) * 14, 13, 0, Math.PI * 2); ctx.fill(); }
      });
      else pop(reply, x + w, y1 + dh, () => { bubble(ctx, { x: dx, y: y1, w: dw, h: dh }, c, 'r'); ctx.fillStyle = INK; ctx.font = regular(d.size); drawLines(ctx, d.lines, dx + pd, y1 + pd * 0.9, d.size, 1.36); });
    }
  }

  else if (s.kind === 'term') {
    const b = terminal(ctx, { x, y, w, h: h - 20 }, p, `khoirlabs: ~/${s.label.split(' ')[0].toLowerCase()}`);
    ctx.textBaseline = 'alphabetic'; ctx.fillStyle = p.a3; ctx.font = mono(34); ctx.fillText(`$ poin --ke ${s.n}`, b.x, b.y + 34);
    const f = fit(ctx, s.title, monoBold, b.w, s.text ? b.h * 0.5 : b.h - 110, 74, 34, 1.14);
    // typed at a steady pace; the layout is fixed first, so nothing jumps
    let left = Math.floor((t - TYPE_AT) * TYPE_SPEED), cx = b.x, cy = b.y + 90, ch = f.size;
    const type = (ls: string[], font: (n: number) => string, size: number, lh: number, y0: number, color: string) => {
      ctx.font = font(size); ctx.fillStyle = color; ctx.textBaseline = 'alphabetic';
      ls.forEach((l, i) => { if (left <= 0) return; const q = l.slice(0, left); left -= l.length; ctx.fillText(q, b.x, y0 + size * 0.9 + i * size * lh); cx = b.x + ctx.measureText(q).width + 8; cy = y0 + i * size * lh; ch = size; });
      return y0 + ls.length * size * lh;
    };
    const y1 = type(f.lines, monoBold, f.size, 1.14, b.y + 90, p.a1) + 40;
    if (s.text) {
      const rows = s.text.split('\n'); let ds = 42, ls: string[] = [];
      do { ds -= 2; ctx.font = mono(ds); ls = rows.flatMap((q) => wrap(ctx, q, b.w)); } while (ds > 28 && ls.length * ds * 1.42 > b.y + b.h - y1);
      type(ls.slice(0, Math.floor((b.y + b.h - y1) / (ds * 1.42))), mono, ds, 1.42, y1, paper(p));
    }
    if (left <= 0 || Math.floor(t * 2.5) % 2 === 0) { ctx.fillStyle = p.a2; ctx.fillRect(cx, cy + ch * 0.1, ch * 0.5, ch * 0.95); }
  }

  else if (s.kind === 'end') {
    enter(ctx, t, at, () => pill(ctx, x, y, 'ngoding kuy!', 40, INK, INK, p.a2, -3, w));
    const f = fit(ctx, s.title.toUpperCase(), display, w, 330, 150, 60, 0.98);
    ctx.fillStyle = INK; ctx.font = display(f.size);
    const b = lines(ctx, t, at + 0.1, f.lines, x, y + 140, f.size, 0.98);
    ctx.font = regular(44); const ls = clamp(ctx, s.text ?? '', w, 3);
    enter(ctx, t, at + 0.4, () => { ctx.fillStyle = INK; ctx.font = regular(44); drawLines(ctx, ls, x, b + 36, 44, 1.36); });
    const uy = b + 36 + ls.length * 44 * 1.36 + 44;
    enter(ctx, t, at + 0.6, () => pill(ctx, x, uy, 'roiskhoiron.github.io', 50, INK, INK, p.a2, 0, w));
    enter(ctx, t, at + 0.8, () => drawAuthor(ctx, avatar, x, uy + 150, 120, INK, 'Product Engineer'));
  }
}

/** Big words, one after another, each landing on a coloured block. */
function word(ctx: Ctx, s: Scene, t: number, p: Palette) {
  const { x, y, w, h } = SAFE, grounds = [p.a1, p.bg, p.a2, p.bg, p.a3, p.bg], g = grounds[s.n! % 6];
  const onBg = g === p.bg, ink = onBg ? p.fg : INK;
  ctx.fillStyle = g; ctx.fillRect(0, 0, REEL_W, REEL_H); dots(ctx, ink, t);
  const f = fit(ctx, s.title, display, w, h * 0.85, 170, 60, 1.06);
  ctx.font = display(f.size); ctx.textBaseline = 'middle';
  const sp = ctx.measureText(' ').width, top = y + (h - f.lines.length * f.size * 1.06) / 2;
  let i = 0;
  const now = Math.floor(t / WORD) - 1;
  f.lines.forEach((l, row) => {
    let cx = x; const cy = top + (row + 0.5) * f.size * 1.06;
    for (const q of l.split(' ')) {
      const wq = ctx.measureText(q).width, k = back((t - (i + 1) * WORD) / 0.3);
      if (i <= now) {
        ctx.save(); ctx.translate(cx + wq / 2, cy); ctx.scale(k, k);
        if (i === now) { ctx.fillStyle = onBg ? [p.a1, p.a2, p.a3][s.n! % 3] : INK; ctx.beginPath(); ctx.roundRect(-wq / 2 - 14, -f.size * 0.52, wq + 28, f.size * 1.04, 20); ctx.fill(); }
        ctx.textAlign = 'center'; ctx.fillStyle = i === now ? (onBg ? INK : g) : ink; ctx.fillText(q, 0, f.size * 0.04); ctx.restore();
      }
      cx += wq + sp; i++;
    }
  });
}

/** Paints the reel at `t` seconds, in 1080×1920 units (scale the context for a smaller canvas). */
export function drawReel(ctx: Ctx, r: Reel, t: number, p: Palette) {
  let i = 0, start = 0;
  while (i < r.scenes.length - 1 && t >= start + r.scenes[i].dur) start += r.scenes[i++].dur;
  const local = t - start;
  // the first scene is complete from frame one: apps use that frame as the cover
  if (i === 0) scene(ctx, r.scenes[0], local + 2, p, r.avatar);
  else {
    const k = out(local / IN);
    if (k < 1) scene(ctx, r.scenes[i - 1], r.scenes[i - 1].dur + (i === 1 ? 2 : 0) + local, p, r.avatar);
    ctx.save(); ctx.translate(0, (1 - k) * REEL_H);
    ctx.beginPath(); ctx.rect(0, 0, REEL_W, REEL_H); ctx.clip();
    scene(ctx, r.scenes[i], local, p, r.avatar);
    ctx.restore();
    if (k < 1) { ctx.fillStyle = INK; ctx.fillRect(0, (1 - k) * REEL_H - 12, REEL_W, 12); }
  }
}

// ── export ──
const CODECS = ['avc1.42002A', 'avc1.42E028', 'avc1.4D0028', 'avc1.640028'];
const config = (codec: string): VideoEncoderConfig => ({ codec, width: REEL_W, height: REEL_H, framerate: FPS, bitrate: 6_000_000, avc: { format: 'avc' } });
let codec: Promise<string | null> | null = null;
/** The H.264 profile this browser can encode, or null when it can't make the video. */
export const videoCodec = () => (codec ??= (async () => {
  if (typeof VideoEncoder === 'undefined') return null;
  for (const c of CODECS) { try { if ((await VideoEncoder.isConfigSupported(config(c))).supported) return c; } catch {} }
  return null;
})());

/** Encodes the reel to MP4, with its music. Faster or slower than its own length, depending on the device. */
export async function exportReel(r: Reel, p: Palette, onProgress: (k: number) => void, signal: AbortSignal): Promise<{ blob: Blob; music: boolean }> {
  const c = await videoCodec();
  if (!c) throw new Error('no encoder');
  const cv = document.createElement('canvas'); cv.width = REEL_W; cv.height = REEL_H;
  const ctx = cv.getContext('2d', { alpha: false })!;
  // a video without music beats no video: every step of the sound may fail on its own
  const sound = (async () => {
    const [{ compose }, { encodeAac }] = await Promise.all([import('./music'), import('./aac')]);
    const pause = () => new Promise<void>((ok, stop) => setTimeout(() => (signal.aborted ? stop(new Error('stopped')) : ok())));
    const b = await compose(r, pause);
    return encodeAac(b.left, b.right, pause);
  })().catch(() => null);
  const frames: Frame[] = [];
  let avcC: Uint8Array | null = null, err: unknown = null;
  const ve = new VideoEncoder({
    output(chunk, meta) {
      const d = meta?.decoderConfig?.description;
      if (d && !avcC) avcC = ArrayBuffer.isView(d) ? new Uint8Array(d.buffer, d.byteOffset, d.byteLength).slice() : new Uint8Array(d).slice();
      const data = new Uint8Array(chunk.byteLength); chunk.copyTo(data);
      frames.push({ data, key: chunk.type === 'key' });
    },
    error: (e) => (err = e)
  });
  try {
    ve.configure(config(c));
    const total = Math.round(r.dur * FPS);
    for (let i = 0; i < total; i++) {
      if (signal.aborted) throw new DOMException('stopped', 'AbortError');
      if (err) throw err;
      drawReel(ctx, r, i / FPS, p);
      const vf = new VideoFrame(cv, { timestamp: Math.round((i * 1e6) / FPS), duration: Math.round(1e6 / FPS) });
      ve.encode(vf, { keyFrame: i % (FPS * 2) === 0 }); vf.close();
      // let the encoder catch up and the page breathe
      do { await new Promise((ok) => setTimeout(ok)); } while (ve.encodeQueueSize > 4 && !err && !signal.aborted);
      onProgress((i + 1) / total);
    }
    await ve.flush();
    if (err) throw err;
    if (!avcC || frames.length !== total) throw new Error('incomplete video');
    const music = await sound;
    return { blob: mp4(frames, avcC, REEL_W, REEL_H, FPS, music), music: !!music };
  } finally { if (ve.state !== 'closed') ve.close(); cv.width = 0; }
}
