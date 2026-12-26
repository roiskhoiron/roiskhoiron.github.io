// Turns the "Cerita Programmer" weeks (content/cerita/NN.md, exported from the owner's content plan)
// into content packs. One week holds 38 pieces, and every one of them ends up on the site:
//   the full article          → one note
//   six chapters' lessons + recap → one deck
//   five short posts a chapter    → one carousel per chapter
// It refuses a week that is incomplete, so a half-written draft can never go live.
//   bun run cerita            validate and write src/lib/packs/cerita-NN/
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { edits, weeks, type Week } from '../content/cerita/weeks';

const ROOT = join(import.meta.dir, '..');
const POSTS = ['Adegan', 'Pelajaran', 'Salah kaprah', 'Praktik', 'Pertanyaan'];

type Block = { kind: 'p'; text: string } | { kind: 'ul' | 'ol'; items: string[] } | { kind: 'code'; text: string } | { kind: 'h2'; text: string };
type Piece = { no: number; role: string; title: string; blocks: Block[]; raw: string };

function blocks(md: string): Block[] {
  const out: Block[] = [];
  let code: string[] | null = null;
  for (const line of md.split('\n')) {
    if (line.trim().startsWith('```')) { if (code) { out.push({ kind: 'code', text: code.join('\n') }); code = null; } else code = []; continue; }
    if (code) { code.push(line); continue; }
    const li = line.match(/^(- (?:\[ \] )?|\d+\. )(.*)$/);
    const last = out[out.length - 1];
    if (!line.trim()) continue;
    if (line.startsWith('## ')) out.push({ kind: 'h2', text: line.slice(3) });
    else if (li) {
      const kind = li[1].startsWith('-') ? 'ul' : 'ol';
      if (last?.kind === kind) last.items.push(li[2]); else out.push({ kind, items: [li[2]] });
    } else if (/^(#|\||>|!\[|\s)/.test(line)) throw new Error(`format belum didukung: ${line.slice(0, 80)}`);
    else out.push({ kind: 'p', text: line });
  }
  if (code) throw new Error('blok kode tidak ditutup');
  return out;
}

function parse(md: string): Piece[] {
  // a "# " inside a code block is a comment, not a new piece
  let fenced = false;
  const parts: string[][] = [];
  for (const line of md.replace(/\r/g, '').split('\n')) {
    if (line.startsWith('```')) fenced = !fenced;
    if (!fenced && line.startsWith('# ')) parts.push([]);
    parts[parts.length - 1]?.push(line);
  }
  return parts.map((lines) => {
    const at = lines.findIndex((l) => /^Konten [\d.]+/.test(l));
    if (at < 0) throw new Error(`tanpa baris "Konten N": ${lines[0]}`);
    const m = lines[at].match(/^Konten ([\d.]+)(?: dari [\d.]+)? · (?:Post: )?([^·]+)/)!;
    const raw = lines.slice(at + 1).join('\n').trim();
    return { no: Number(m[1].replace(/\./g, '')), role: m[2].trim(), title: lines[0].slice(2).trim(), raw, blocks: blocks(raw) };
  });
}

const unescape = (s: string) => s.replace(/\\([\\`*_{}[\]()#+\-.!~|<>])/g, '$1');
/** Markdown marks removed, for slides and cards, which are plain text. */
const plain = (s: string) => unescape(s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/(^|[^\\*])\*([^*\s][^*]*)\*/g, '$1$2').replace(/`([^`]+)`/g, '$1').replace(/\[([^\]]+)\]\((?:[^)]+)\)/g, '$1'));
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const html = (s: string) => unescape(esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^\\*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>').replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\[([^\]]+)\]\((https:\/\/[^)\s"]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>'));
const toHtml = (list: Block[]) => list.map((x) =>
  x.kind === 'p' ? `<p>${html(x.text)}</p>` : x.kind === 'code' ? `<pre>${esc(x.text)}</pre>` : x.kind === 'h2' ? '' :
  `<${x.kind}>${x.items.map((i) => `<li>${html(i)}</li>`).join('')}</${x.kind}>`).join('');

/** Lines that only make sense on the social-media calendar, not on a page people open at any time. */
const calendar = /^(Artikel lengkapnya terbit|Minggu depan)/;

function check(w: Week, list: Piece[]) {
  const bad: string[] = [];
  const base = (w.n - 1) * 38;
  const nos = list.map((p) => p.no).sort((a, b) => a - b);
  if (list.length !== 38 || nos.some((n, i) => n !== base + i + 1)) bad.push(`harus berisi konten ${base + 1}–${base + 38}, ada ${list.length}`);
  for (const p of list) {
    const words = p.raw.split(/\s+/).length;
    const least = p.role === 'Artikel utuh' ? 600 : p.role.startsWith('Bab') ? 80 : 15;
    if (words < least) bad.push(`konten ${p.no} (${p.role}) baru ${words} kata`);
    // "TODO" itself is a story subject (week 31), so only a line that starts with "TODO:" counts
    if (/^(TODO|TBD)\s*:|\b(TBD|lorem ipsum)\b|\[\.\.\.\]|<\?claude/im.test(p.raw.replace(/“[^”]*”|`[^`]*`/g, ''))) bad.push(`konten ${p.no} masih berisi penanda draf`);
  }
  for (let c = 0; c < 6; c++) {
    const roles = list.filter((p) => p.no > base + c * 6 && p.no <= base + c * 6 + 6).sort((a, b) => a.no - b.no).map((p) => p.role);
    if (!roles[0]?.startsWith(`Bab ${c + 1}`) || POSTS.some((r, i) => roles[i + 1] !== r)) bad.push(`bab ${c + 1}: urutan ${roles.join(', ')}`);
  }
  const art = list.find((p) => p.no === base + 37), recap = list.find((p) => p.no === base + 38);
  if (art?.role !== 'Artikel utuh' || art.blocks.filter((x) => x.kind === 'h2').length !== 6) bad.push('artikel utuh harus punya enam bab');
  if (!recap?.role.startsWith('Rekap')) bad.push('rekap tidak ada');
  if (bad.length) throw new Error(bad.join('\n   '));
}

/** Summaries travel alone (previews, shared posts), so each says the story is made up. */
const FICTION = ' (Cerita ilustrasi)';
const HEAD = '// Generated by scripts/cerita.ts from content/cerita. Do not edit by hand.\n';
const js = (v: unknown) => JSON.stringify(v, null, 1);

function build(w: Week) {
  const nn = String(w.n).padStart(2, '0');
  let md = readFileSync(join(ROOT, 'content/cerita', `${nn}.md`), 'utf8');
  for (const [from, to] of edits[w.n] ?? []) {
    if (!md.includes(from)) throw new Error(`penyesuaian tidak lagi cocok, hapus dari weeks.ts: ${from}`);
    md = md.replaceAll(from, to);
  }
  const list = parse(md);
  check(w, list);
  const base = (w.n - 1) * 38;
  const at = (no: number) => list.find((p) => p.no === base + no)!;
  const slug = `cerita-${nn}-${w.slug}`;
  const article = at(37), recap = at(38);
  const title = plain(article.title);

  // the note: chapters, then the recap
  const sections: { id: string; title: string; body: string }[] = [];
  let bucket: Block[] = [];
  for (const x of article.blocks) {
    if (x.kind === 'h2') { bucket = []; sections.push({ id: `bab-${sections.length + 1}`, title: plain(x.text), body: '' }); (sections.at(-1) as any).list = bucket; }
    else bucket.push(x);
  }
  const finals = sections.map((s: any) => ({ id: s.id, title: s.title, body: toHtml(s.list) }));
  finals[0].body = '<p><em>Cerita ilustrasi. Tokoh dan tempat kerjanya rekaan.</em></p>' + finals[0].body;
  const recapBlocks = recap.blocks.map((x) => x.kind === 'p' ? { ...x, text: x.text.replace(/^Minggu ini /, 'Di cerita ini ').split(/(?<=[.?!])\s+(?=[A-Z“])/).reduce<string[]>((keep, s) => (keep.at(-1) === '\0' || calendar.test(s) ? [...keep, '\0'] : [...keep, s]), []).filter((s) => s !== '\0').join(' ') } : x).filter((x) => x.kind !== 'p' || x.text);
  finals.push({ id: 'rekap', title: 'Dibawa pulang', body: toHtml(recapBlocks) });

  // the deck: one lesson a chapter
  const chapters = [0, 1, 2, 3, 4, 5].map((c) => ({ title: plain(at(c * 6 + 1).title), posts: [2, 3, 4, 5, 6].map((i) => at(c * 6 + i)) }));
  const texts = (p: Piece) => p.blocks.flatMap((x) => x.kind === 'p' ? [plain(x.text)] : x.kind === 'code' || x.kind === 'h2' ? [] : x.items.map(plain));
  const [recapLead, ...recapRest] = recapBlocks.flatMap((x) => (x.kind === 'p' ? [x.text] : 'items' in x ? x.items : [])).map(plain);
  const deck = [
    { layout: 'cover', subtitle: 'Cerita Programmer', title, message: w.excerpt, points: ['Cerita ilustrasi, tokoh rekaan.', 'Enam bab, enam pelajaran.'] },
    ...chapters.map((c, i) => { const [message, ...points] = texts(c.posts[1]); return { layout: 'bullets', subtitle: `Bab ${i + 1} · ${c.title}`, title: plain(c.posts[1].title), message, ...(points.length ? { points } : {}) }; }),
    { layout: 'bullets', subtitle: 'Dibawa pulang', title: plain(recap.title).replace(/^Rekap: /, '').replace(/^./, (x) => x.toUpperCase()), message: recapLead, points: recapRest }
  ];

  // the carousels: scene, lesson, misconception, practice, question
  const card = (p: Piece, i: number) => {
    const lead: string[] = [], after: string[] = [], bullets: string[] = [];
    let code = '', ordered = false;
    for (const x of p.blocks) {
      if (x.kind === 'p') { const t = plain(x.text); if (t !== '(Cerita ilustrasi)') (bullets.length || code ? after : lead).push(t); }
      else if (x.kind === 'code') code = x.text;
      else if (x.kind !== 'h2') { if (bullets.length) throw new Error(`konten ${p.no}: dua daftar dalam satu kartu`); bullets.push(...x.items.map(plain)); ordered = x.kind === 'ol'; }
    }
    return { num: '', label: i === 0 ? 'Adegan · cerita ilustrasi' : POSTS[i], title: plain(p.title), body: lead.join('\n\n'), theme: i === 4 ? 'black' : 'white',
      ...(code ? { code } : {}), ...(bullets.length ? { bullets } : {}), ...(ordered ? { ordered } : {}), ...(after.length ? { after: after.join('\n\n') } : {}) };
  };
  const hook = (p: Piece) => { let out = ''; for (const t of texts(p)) { if (t === '(Cerita ilustrasi)' || (out && (out + t).length > 170)) break; out += (out ? ' ' : '') + t; } return out; };

  const words = article.raw.split(/\s+/).length;
  const cards = chapters.map((c, i) => ({ slug: `${slug}-${i + 1}`, short: c.title }));
  const meta = HEAD + `import type { Deck, Post, BlogPost } from '../../data';
import type { SeriesPart } from '../../series';

export const story: SeriesPart = ${js({ slug, n: String(w.n), short: w.short, who: `Cerita ${w.n}`, date: w.date, cards })};
export const notes: BlogPost[] = ${js([{ slug, title, date: w.date, mins: Math.max(3, Math.round(words / 200)), tags: ['cerita-programmer', ...w.tags], excerpt: w.excerpt + FICTION }])};
export const decks: Deck[] = ${js([{ slug, title, type: 'Story Deck', tags: ['cerita-programmer', ...w.tags], desc: w.excerpt + FICTION, lang: 'ID', slides: deck.length, color: '', date: w.date }])};
export const posts: Post[] = ${js(chapters.map((c, i) => ({ slug: cards[i].slug, title: c.title, tag: 'cerita-programmer', desc: hook(c.posts[0]) + FICTION, date: w.date, color: '', accent: 'cerita-programmer' })))};
`;
  const content = HEAD + `import type { DeckSlide, PostSlide } from '../../data';
import type { Full } from '../../blog-html';

export const noteBodies: Record<string, Full> = ${js({ [slug]: { lead: w.excerpt, sections: finals } })};
export const deckSlides: Record<string, DeckSlide[]> = ${js({ [slug]: deck })};
export const postSlides: Record<string, PostSlide[]> = ${js(Object.fromEntries(chapters.map((c, i) => [cards[i].slug, c.posts.map(card)])))};
`;
  return { nn, meta, content };
}

const failed: string[] = [];
for (const w of weeks) {
  try {
    const { nn, meta, content } = build(w);
    const dir = join(ROOT, 'src/lib/packs', `cerita-${nn}`);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'meta.ts'), meta);
    writeFileSync(join(dir, 'content.ts'), content);
    console.log(`cerita ${nn}: siap (1 catatan, 1 deck, 6 carousel dari 38 konten)`);
  } catch (e) { failed.push(`cerita ${w.n}: ${(e as Error).message}`); }
}
if (failed.length) { console.error(failed.join('\n')); process.exit(1); }
