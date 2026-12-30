# Writing a week of points

Each week of the owner's content plan has 38 short pieces. Every piece becomes one full article in `src/lib/packs/wNN/`:
`0.ts` (prologue + closing) and `1.ts`…`6.ts` (one per chapter, six articles each). `src/lib/packs/w01/` is the model.
Then run `bun run points` (writes `meta.ts` and `index.ts`, checks length, slugs, titles, wording) and `bun run build`.
Write only from weeks whose text in the plan is finished; never fill in the owner's own stories for them.

The source pieces are SHORT (a scene, a lesson, a misconception, a practice, a question). The owner wants each short point
improvised into a real, worthwhile article: explanation, reasons, concrete examples from everyday apps, a method, limits.

## Voice
Speak to the reader as "kamu", placed in the situation. No named characters, no "cerita ilustrasi", no "minggu ini/depan",
"bab", "konten N", no comment prompts. No first-person anecdotes, no invented statistics, studies, quotes or companies;
example numbers are marked as examples. Correct technical claims. Warm, sharp, plain Indonesian; short paragraphs. Avoid
"bukan X, melainkan Y", slogans in threes, em dashes, filler and generic openings. Vary openings and structure between articles.

## One article per piece, 600-900 words, 4-6 sections. The angle depends on the piece so siblings never repeat each other:
- Bab: the main article of that chapter's idea (up to 1000 words).
- Adegan: "Situasinya": recognise the moment; what is really going on, early signs, what to do in the first ten minutes.
- Pelajaran: "Konsepnya": the principle, why it holds, where it breaks, an example in another domain.
- Salah kaprah: "Mitos": why the belief feels right, what it costs, what to believe instead, when the myth is actually true.
- Praktik: "Praktik": a step-by-step method worked through on one full example, plus a `checks(...)` or template.
- Pertanyaan: "Refleksi": a guided self-review: questions with what different answers reveal, and one next step.
Each article has 1-3 illustrations (scenes, vs, table, story, fig...) and siblings use different kinds. Illustration text stays
short (360px phone). Helper text is HTML: escape < and &.

## Output
One TypeScript file per chapter exporting
`import { p, ul, ol, b, ... } from '../../blog-html'; import type { Point } from '../../points';`
`export const points: Point[] = [ { no, kind: 'Bab'|'Situasi'|'Konsep'|'Mitos'|'Praktik'|'Refleksi', slug: 'wNN-<2-digit no>-kebab-title', title, excerpt, tags: [..2 plain topics], lead, sections: [{id,title,body}] }, ... ]`
Helpers are in `src/lib/blog-html.ts` (read it: signatures matter). Titles fresh, specific, ≤ 70 characters, unique, no word over
16 letters. Excerpt 110-170 characters. Story labels (`at`) ≤ 12 characters.

`1.ts`..`6.ts`: six articles each in source order (Bab, Situasi, Konsep, Mitos, Praktik, Refleksi). `0.ts`: prologue and closing.
`no` is the position in the week, NOT the global Konten number: chapter 1 = 1-6, 2 = 7-12, ... 6 = 31-36, prologue 37, closing 38.
Prologue: slug `wNN-prolog-...`, kind 'Bab', 1100-1400 words, 3-4 illustrations, introduces the six ideas as one journey.
Closing: kind 'Refleksi', 600-800 words, one-page summary with `checks`. Other articles: 650-850 words of section text with tags
stripped, never below 580.

Everyday examples differ between articles: vary the domain (warung, klinik, sekolah, ojek, perpustakaan, bank, tiket...). Do not
repeat a definition or anecdote in sibling articles; mention an idea covered elsewhere in half a sentence. Do not open every
article with a figure, nor with "Kamu membuat aplikasi…", "Kamu mengerjakan…" or "Contoh kita adalah…"; those are used up.
Brackets such as [nama] in message templates are for the reader; keep them.

## Working in halves
Half A = 1.ts, 2.ts, 3.ts. Half B = 4.ts, 5.ts, 6.ts, then 0.ts. Another writer does the other half at the same time: read their
chapters in the source and touch those ideas only in passing (except in the prologue and closing). One file per Write, fast. Do not
start servers, install, commit, run `bun run points`, edit other files or spawn agents. Skim `w01/0.ts` and `w01/1.ts` for tone and
shape without copying their openings or examples. Finish by importing your files with bun to check them; report in ≤ 4 lines.

## Before you call an article done: cross-check it with itself
A sampling of 48 articles found one recurring fault: the illustration says one thing and the sentence beside it another. Re-read once for:
- every number, count, day, time and duration in a table, timeline, dialogue, receipt or log against the prose, lead and excerpt;
- "tiga baris", "dua kalimat", "kolom kosong": count what is really there;
- the example against the article's own rule: does it pass the test the article teaches?
- the cause you name: would it really produce the symptom? Give the real fix, file name or command, not only the idea;
- a technical term translated into Indonesian: add the usual English term once in brackets, so it can be searched;
- the first paragraph of a closing or recap: it must make sense to someone who read nothing else.
