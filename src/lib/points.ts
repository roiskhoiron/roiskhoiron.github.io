// "Titik": every short point of the owner's content plan, written out as a full article. One week of the plan is one pack
// `packs/wNN/`: `0.ts` holds the prologue and the closing, `1.ts`…`6.ts` the chapters (all hand-written).
// `bun run points` derives two files from them: `meta.ts` (prologue only, ships with the page) and `index.ts`
// (titles of the whole week, loaded on demand), so thousands of articles do not slow down the first visit.
import type { BlogPost } from './data';
import type { Full } from './blog-html';

export const KINDS = ['Bab', 'Situasi', 'Konsep', 'Mitos', 'Praktik', 'Refleksi'] as const;
export type Kind = (typeof KINDS)[number];
/** One article as written in `packs/wNN/N.ts`. */
export type Point = { no: number; kind: Kind; slug: string; title: string; excerpt: string; tags: string[] } & Full;
/** Its entry in the week's index. `ch` 0 is the prologue and the closing. */
export type PointEntry = BlogPost & { no: number; kind: Kind; ch: number };
export type WeekMeta = { week: number; total: number; notes: BlogPost[] };

const metas = import.meta.glob<WeekMeta>('./packs/w[0-9][0-9]/meta.ts', { eager: true });
const indexes = import.meta.glob<{ entries: PointEntry[] }>('./packs/w[0-9][0-9]/index.ts');
const chapters = import.meta.glob<{ points: Point[] }>('./packs/w[0-9][0-9]/[0-9].ts');

export const weeks = Object.values(metas).sort((a, b) => a.week - b.week);
/** Articles beyond the prologues, which the note list already counts. */
export const extraPoints = weeks.reduce((n, w) => n + w.total - 1, 0);

const packOf = (slug: string) => /^(w\d\d)-/.exec(slug)?.[1];
export const isPoint = (slug: string) => { const id = packOf(slug); return !!id && `./packs/${id}/index.ts` in indexes; };

/** The prologue of the week after this one, so the closing leads on. */
export const nextWeek = (slug: string) => weeks[weeks.findIndex((w) => w.notes[0].slug.slice(0, 4) === slug.slice(0, 4)) + 1]?.notes[0];

export async function weekOf(slug: string): Promise<PointEntry[]> {
  const id = packOf(slug);
  return (id && (await indexes[`./packs/${id}/index.ts`]?.())?.entries) || [];
}
export async function loadPoint(slug: string): Promise<Full | undefined> {
  const e = (await weekOf(slug)).find((x) => x.slug === slug);
  return e && (await chapters[`./packs/${packOf(slug)}/${e.ch}.ts`]?.())?.points.find((x) => x.slug === slug);
}
/** Every point, for search. */
export const allPoints = async () => (await Promise.all(Object.values(indexes).map((load) => load()))).flatMap((m) => m.entries);
