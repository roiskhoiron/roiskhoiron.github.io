// Every multi-part series on the site, newest first. SeriesNav and the home page read from here.
import * as digitalisasi from './packs/digitalisasi/meta';
import * as engineerAi from './packs/engineer-ai/meta';

export type SeriesPart = { slug: string; n: string; short: string; who: string; pitch?: string };
export type Series = { id: string; name: string; parts: SeriesPart[] };

export const series: Series[] = [
  { id: 'engineer-ai', name: engineerAi.SERIES, parts: engineerAi.parts },
  { id: 'digitalisasi', name: digitalisasi.SERIES, parts: digitalisasi.parts.map((p, i) => ({ ...p, n: String(i + 1) })) }
];

export const seriesOf = (slug: string) => series.find((s) => s.parts.some((p) => p.slug === slug));

/** "Prolog" or "Part 2 dari 3" (the prologue does not count as a part). */
export const partLabel = (s: Series, p: SeriesPart) =>
  p.n === 'P' ? 'Prolog' : `Part ${p.n} dari ${s.parts.filter((x) => x.n !== 'P').length}`;
