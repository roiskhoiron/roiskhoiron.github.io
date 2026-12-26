// Writes the post text: a hook, short lines, emoji as signposts and a closing that invites a reply.
// Everything factual comes from the content; only the signposts and the closing line are added.
import { hashtags, shareUrl, targets as links, type ShareItem, type Target } from './share';

export type Point = { title: string; text?: string; bullets?: string[] };
export type TextStyle = 'cerita' | 'poin' | 'tanya' | 'singkat';
export const TEXT_STYLES: { id: TextStyle; label: string }[] = [
  { id: 'cerita', label: 'Cerita' },
  { id: 'poin', label: 'Poin' },
  { id: 'tanya', label: 'Ajak diskusi' },
  { id: 'singkat', label: 'Singkat' }
];

/** Social apps have no formatting, so bold is made of Unicode's bold letters (they survive a paste). */
export const bolden = (s: string) => s.replace(/[A-Za-z0-9]/g, (c) => {
  const n = c.charCodeAt(0);
  return String.fromCodePoint(n < 58 ? 0x1d7ec + n - 48 : n < 91 ? 0x1d5d4 + n - 65 : 0x1d5ee + n - 97);
});

/** The way back, for a text the reader has edited. */
export const unbolden = (s: string) => [...s].map((ch) => {
  const n = ch.codePointAt(0)! - 0x1d5d4;
  return n < 0 || n > 0x1d7f5 - 0x1d5d4 ? ch : n >= 0x1d7ec - 0x1d5d4 ? String(n - 0x1d7ec + 0x1d5d4) : n < 26 ? String.fromCharCode(65 + n) : n < 52 ? String.fromCharCode(71 + n) : ch;
}).join('');

/** Bold again for an edited text: its headings where they still stand, else its first line. Links and hashtags stay as they are. */
export function reboldHeadings(s: string, heads: string[]) {
  let hit = false;
  const lines = s.split('\n').map((l) => {
    const h = l.startsWith('▫') ? '' : heads.find((x) => x && [x, `${x} ❞`].some((e) => l.endsWith(e) && l.length - e.length < 6));
    if (!h) return l;
    hit = true;
    return l.replace(h, () => bolden(h));
  });
  if (!hit) lines[0] = lines[0].replace(/(https?:\/\/\S+|#\S+)|[A-Za-z0-9]+/g, (w, keep) => (keep ? w : bolden(w)));
  return lines.join('\n');
}

/** X counts a link as 23 and most characters outside Latin and punctuation (emoji, bold letters) as 2. */
export const xLength = (s: string) => {
  let n = 0;
  const flat = s.replace(/https?:\/\/\S+/g, 'x'.repeat(23)).replace(/\p{Extended_Pictographic}[\ufe0f\u200d\p{Extended_Pictographic}]*|\d\ufe0f?\u20e3/gu, '\u{1f600}');
  for (const ch of flat) { const c = ch.codePointAt(0)!; n += c <= 4351 || (c >= 8192 && c <= 8205) || (c >= 8208 && c <= 8223) || (c >= 8242 && c <= 8247) ? 1 : 2; }
  return n;
};
/** Threads may count emoji and bold letters by their bytes, so they are counted as four. */
export const textLength = (s: string, t: Target) => (t === 'x' ? xLength(s) : [...s].reduce((n, c) => n + (t === 'threads' && c.codePointAt(0)! > 0xffff ? 4 : 1), 0));

const sentences = (s: string) => s.match(/[^.!?]+(?:[.!?]+(?=\s|$)|[.!?](?=\S)[^.!?]*)*/g)?.map((x) => x.trim()).filter(Boolean) ?? [];
const NUM = ['1️⃣', '2️⃣', '3️⃣'];
const detail = (p: Point) => p.text ? (p.text.length <= 140 ? p.text : sentences(p.text)[0] ?? '') : p.bullets?.[0] ?? '';

/** A YouTube title: plain letters (they are searched), a signpost and a hashtag when there is room. */
function videoTitle(it: ShareItem, style: TextStyle) {
  const max = 100, mark = { cerita: '✨ ', poin: '📌 ', tanya: '🤔 ', singkat: '' }[style];
  // YouTube refuses angle brackets in titles
  let name = (it.quote ? `“${it.quote}”` : it.block ? it.blockTitle || it.title : it.title).replace(/[<>]/g, '');
  if ([...(mark + name)].length > max) name = [...name].slice(0, max - mark.length - 1).join('').replace(/\s+\S*$/, '') + '…';
  const tag = hashtags(it, 1).split(' ')[0], full = `${mark}${name} ${tag}`;
  return [...full].length <= max ? full : mark + name;
}

export function compose(it: ShareItem, t: Target, style: TextStyle, bold: boolean, points: Point[]): string {
  if (t === 'youtube') return videoTitle(it, style);
  const B = bold ? bolden : (s: string) => s;
  const conf = links.find((x) => x.id === t)!;
  const about = it.block ? it.blockTitle || it.title : it.title;
  // links in Instagram and TikTok captions can't be tapped: give an address short enough to type
  const where = t === 'instagram' || t === 'tiktok' ? location.host : shareUrl(it);
  const link = `🔗 ${it.blockKind === 'code' ? 'Kode lengkapnya, siap di-copy' : 'Baca lengkapnya'}: ${where}`;
  const tags = `${hashtags(it, t === 'x' ? 1 : 3)}${t === 'linkedin' ? ' #khoirlabs' : ''}`;
  const from = it.quote || (it.block && about !== it.title) ? `📖 Dari “${it.title}”` : '';
  const lines = it.quote || it.block ? [] : sentences(it.text);
  const pts = it.quote || it.block ? [] : points.slice(0, 3);

  const hook = it.quote ? `❝ ${B(it.quote)} ❞`
    : style === 'cerita' ? `✨ ${B(about)}` : style === 'poin' ? `📌 ${B(about)}` : style === 'tanya' ? `🤔 ${B(about)}` : B(about);
  const sep = style === 'cerita' ? '\n\n' : '\n';
  const list = (full: boolean) => style === 'singkat' ? [] : pts.map((p, i) => {
    const d = full ? detail(p) : '';
    if (style === 'poin') return `${NUM[i]} ${B(p.title)}${d ? `\n      ➜ ${d}` : ''}`;
    if (style === 'cerita') return `👉 ${B(p.title)}${d ? `\n      ${d}` : ''}`;
    return `▫️ ${p.title}`;
  });
  const lead = style === 'cerita' ? 'Yang dibahas 👇' : style === 'tanya' ? 'Buat bahan diskusi:' : '';
  const close = style === 'cerita' ? '💬 Pernah ngalamin juga? Ceritakan di komentar, ya.'
    : style === 'poin' ? '🔖 Simpan dulu, siapa tahu nanti kamu butuh.'
    : style === 'tanya' ? '👇 Kalau menurutmu gimana? Setuju, atau punya pengalaman lain?' : '';

  /** `text`: how many sentences of the description; `pts`: 2 with details, 1 titles only, 0 none. */
  const build = (o: { text: number; pts: number; close: boolean; tags: boolean }, head = hook) => {
    const l = o.pts && pts.length ? list(o.pts === 2) : [];
    return [head, from, lines.slice(0, o.text).join(sep), l.length ? lead : '', ...(style === 'cerita' || o.pts === 2 && style === 'poin' ? l : [l.join('\n')]),
      o.close ? close : '', link, o.tags ? tags : ''].filter(Boolean).join('\n\n');
  };
  const fits = (s: string) => !conf.limit || textLength(s, t) <= conf.limit;
  // the fullest version that fits: details go first, then the description, the points and the closing
  const all = style === 'singkat' ? 1 : lines.length;
  for (const [text, p, c, h] of [[all, 2, 1, 1], [all, 1, 1, 1], [1, 1, 1, 1], [0, 1, 1, 1], [all, 0, 1, 1], [1, 0, 1, 1], [1, 0, 0, 1], [0, 0, 1, 1], [0, 0, 0, 1], [0, 0, 0, 0]]) {
    const s = build({ text, pts: p, close: !!c, tags: !!h }); if (fits(s)) return s;
  }
  // last resort: shorten the hook itself, in plain letters
  let words = (it.quote ?? about).split(/\s+/);
  const bare = () => build({ text: 0, pts: 0, close: false, tags: false }, words.join(' ') + '…');
  while (words.length > 1 && !fits(bare())) words = words.slice(0, -1);
  return bare();
}
