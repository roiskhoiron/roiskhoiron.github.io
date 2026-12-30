// Quick check of hand-written week files: bun check.ts w19 0 6   (no numbers = every file of the week)
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { Point } from '../../../../src/lib/points';

const [week, ...only] = process.argv.slice(2);
const dir = join(import.meta.dir, '../../../../src/lib/packs', week ?? '');
if (!/^w\d\d$/.test(week ?? '')) { console.error('usage: check.ts wNN [file numbers]'); process.exit(1); }
const words = (html: string) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
// titles must be unique on the whole site
const packs = join(import.meta.dir, '../../../../src/lib/packs'), taken = new Map<string, string[]>();
for (const id of readdirSync(packs).filter((d) => /^w\d\d$/.test(d))) for (let ch = 0; ch < 7; ch++) {
  const file = join(packs, id, `${ch}.ts`);
  if (!existsSync(file)) continue;
  try { for (const x of (await import(file)).points as Point[]) taken.set(x.title, [...(taken.get(x.title) ?? []), x.slug]); } catch { /* another writer's unfinished file */ }
}
let bad = 0;
for (const ch of only.length ? only : ['0', '1', '2', '3', '4', '5', '6']) {
  const file = join(dir, `${ch}.ts`);
  if (!existsSync(file)) { console.log(`${ch}.ts missing`); bad++; continue; }
  const points = (await import(file)).points as Point[];
  const want = ch === '0' ? [37, 38] : [1, 2, 3, 4, 5, 6].map((i) => (+ch - 1) * 6 + i);
  if (points.map((x) => x.no).join() !== want.join()) { console.log(`${ch}.ts numbers ${points.map((x) => x.no)}; expected ${want}`); bad++; }
  for (const x of points) {
    const n = words(x.sections.map((s) => s.body).join(' ')), why: string[] = [];
    if (n < 580) why.push('below 580 words');
    if (!x.slug.startsWith(week + '-') || !/^[a-z0-9-]+$/.test(x.slug)) why.push('slug');
    if (x.title.length > 75) why.push(`title ${x.title.length}`);
    const twin = taken.get(x.title)?.find((slug) => slug !== x.slug);
    if (twin) why.push(`title already used by ${twin}`);
    if (x.excerpt.length < 80 || x.excerpt.length > 210) why.push(`excerpt ${x.excerpt.length}`);
    if (new Set(x.sections.map((s) => s.id)).size !== x.sections.length) why.push('duplicate section id');
    const hit = /cerita ilustrasi|undefined|\bNaN\b|—/i.exec(JSON.stringify(x).replace(/<pre[\s\S]*?<\/pre>/g, ''));
    if (hit) why.push(`banned "${hit[0]}"`);
    if (why.length) bad++;
    console.log(`${x.no} ${n} words ${x.title}${why.length ? '  <- ' + why.join(', ') : ''}`);
  }
}
console.log(bad ? `${bad} problem(s)` : 'OK');
process.exit(bad ? 1 : 0);
