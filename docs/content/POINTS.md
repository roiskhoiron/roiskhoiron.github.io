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
