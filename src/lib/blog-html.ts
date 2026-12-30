// Tiny helpers for article bodies: plain semantic HTML, styled by `.prose` in styles.css.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const p = (...html: string[]) => html.map((h) => `<p>${h}</p>`).join('');
export const ul = (...items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
export const ol = (...items: string[]) => `<ol>${items.map((i) => `<li>${i}</li>`).join('')}</ol>`;
export const pre = (code: string) => `<pre>${esc(code)}</pre>`;
export const c = (code: string) => `<code>${esc(code)}</code>`;
export const b = (text: string) => `<strong>${text}</strong>`;
export const h3 = (text: string) => `<h3>${text}</h3>`;
/** A callout, e.g. an illustration or a case. */
export const quote = (...html: string[]) => `<blockquote>${p(...html)}</blockquote>`;
/** A table with a header row; scrolls sideways on narrow screens instead of squashing. */
export const table = (head: string[], ...rows: string[][]) =>
  `<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>` +
  `<tbody>${rows.map((r) => `<tr>${r.map((d) => `<td>${d}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

// Diagrams (".fig"): boxes and arrows in HTML, so the text stays real text and reflows on phones.
/** One box. `key` marks the step the diagram is about. */
export const node = (title: string, sub = '', key = false) =>
  `<div class="fig-node${key ? ' key' : ''}"><b>${title}</b>${sub ? `<span>${sub}</span>` : ''}</div>`;
/** A decision box. */
export const ask = (text: string) => `<div class="fig-node ask"><b>${text}</b></div>`;
/** An arrow between boxes; turns downwards when the row stacks on a phone. */
export const arr = (label = '') => `<span class="fig-arr" aria-hidden="true"><i>→</i>${label ? `<small>${label}</small>` : ''}</span>`;
export const row = (...parts: string[]) => `<div class="fig-row">${parts.join('')}</div>`;
/** A business step above its counterpart in the system. */
export const pair = (top: string, bottom: string) => `<div class="fig-pair">${top}<span class="fig-down" aria-hidden="true">↓</span>${bottom}</div>`;
/** A return path, e.g. "rejected: revise and resubmit". */
export const loop = (text: string) => `<p class="fig-loop"><span aria-hidden="true">↺</span> ${text}</p>`;
export const fig = (title: string, caption: string, ...body: string[]) =>
  `<figure class="fig"><p class="fig-title">${title}</p>${body.join('')}<figcaption>${caption}</figcaption></figure>`;

export type Full = { lead: string; sections: { id: string; title: string; body: string }[] };

// Story points: illustrations that carry a narrative, styled by the `.story*`, `.stack*`, `.hub*`,
// `.vs*` and `.checks` rules in styles.css. Like `.fig`, everything stays real text.
/** One beat of a story. `at` is its place in time ("Minggu 2", "Pagi"); `mood` tints the chip. */
export type Beat = { at: string; title: string; text: string; tag?: string; mood?: 'up' | 'down' };
/** A path of story points, read top to bottom; on wide screens the line runs down the left. */
export const story = (title: string, caption: string, ...beats: Beat[]) =>
  `<figure class="fig story"><p class="fig-title">${title}</p><ol class="story-path">${beats.map((s) =>
    `<li class="story-beat${s.mood ? ' ' + s.mood : ''}"><span class="story-at">${s.at}</span><span class="story-body"><b>${s.title}</b><span>${s.text}</span>` +
    `${s.tag ? `<em class="story-tag">${s.tag}</em>` : ''}</span></li>`).join('')}</ol><figcaption>${caption}</figcaption></figure>`;
/** Layers that rest on each other; the first is drawn on top, the last is the foundation. */
export const stack = (title: string, caption: string, ...layers: { name: string; does: string; without: string }[]) =>
  `<figure class="fig"><p class="fig-title">${title}</p><ol class="stack">${layers.map((l, i) =>
    `<li class="stack-layer${i === layers.length - 1 ? ' base' : ''}"><b>${l.name}</b><span>${l.does}</span><small>Tanpa ini: ${l.without}</small></li>`).join('')}</ol>` +
  `<figcaption>${caption}</figcaption></figure>`;
/** A core with up to six parts around it (e.g. the model and its harness). Stacks on a phone. */
export const hub = (title: string, caption: string, core: string, coreSub: string, ...parts: [string, string][]) =>
  `<figure class="fig"><p class="fig-title">${title}</p><div class="hub"><div class="hub-core"><b>${core}</b><span>${coreSub}</span></div>` +
  `${parts.map(([t, s], i) => `<div class="fig-node hub-part"><b><i aria-hidden="true">${i + 1}</i> ${t}</b><span>${s}</span></div>`).join('')}</div>` +
  `<figcaption>${caption}</figcaption></figure>`;
/** Before → after, row by row. */
export const vs = (title: string, from: string, to: string, ...rows: [string, string][]) =>
  `<figure class="fig"><p class="fig-title">${title}</p><div class="vs" role="table" aria-label="${from} dibandingkan ${to}">` +
  `<div class="vs-row vs-head" role="row"><span role="columnheader">${from}</span><i aria-hidden="true"></i><span role="columnheader">${to}</span></div>` +
  `${rows.map(([a, z]) => `<div class="vs-row" role="row"><span class="vs-from" role="cell">${a}</span><i aria-hidden="true">→</i><span class="vs-to" role="cell">${z}</span></div>`).join('')}</div></figure>`;
/** A checklist the reader can tick while auditing (not saved). */
export const checks = (title: string, ...items: string[]) =>
  `<fieldset class="checks"><legend>${title}</legend>${items.map((t) => `<label><input type="checkbox"> <span>${t}</span></label>`).join('')}</fieldset>`;

// Scenes: more playful illustrations (`.sc-*` in styles.css). Still real text; numbers in them are examples.
const scene = (kind: string, title: string, body: string, caption: string) =>
  `<figure class="fig sc sc-${kind}"><p class="fig-title">${title}</p>${body}<figcaption>${caption}</figcaption></figure>`;
/** A short chat. Lines with `me` sit on the right; `who` is a role, never a person's name. */
export const chat = (title: string, caption: string, ...lines: { who: string; text: string; me?: boolean }[]) =>
  scene('chat', title, `<ul class="sc-lines">${lines.map((l) => `<li class="${l.me ? 'me' : 'them'}"><small>${l.who}</small><span>${l.text}</span></li>`).join('')}</ul>`, caption);
/** What people see above the water, and what it rests on (3–6 items). */
export const iceberg = (title: string, caption: string, seen: string, ...hidden: string[]) =>
  scene('ice', title, `<div class="sc-seen"><small>Yang terlihat</small><b>${seen}</b></div><div class="sc-water"><small>Yang tidak terlihat</small><ul>${hidden.map((h) => `<li>${h}</li>`).join('')}</ul></div>`, caption);
/** Two to four phone screens side by side. `state` picks the drawing. */
export const screens = (title: string, caption: string, ...list: { name: string; state: 'loading' | 'empty' | 'error' | 'ok'; text: string; button?: string }[]) =>
  scene('screens', title, `<ul class="sc-phones">${list.map((s) => `<li><div class="sc-phone ${s.state}"><i class="sc-art" aria-hidden="true"><u></u><u></u><u></u></i><span>${s.text}</span>${s.button ? `<em>${s.button}</em>` : ''}</div><b>${s.name}</b></li>`).join('')}</ul>`, caption);
/** Ranges on one scale, e.g. an estimate from best to worst case. `max` is the end of the scale. */
export const range = (title: string, caption: string, unit: string, max: number, ...rows: { name: string; from: number; to: number; note?: string }[]) =>
  scene('range', title, `<ul class="sc-ranges">${rows.map((r) => `<li><b>${r.name}</b><span class="sc-track"><i style="--from:${Math.min(94, (r.from / max) * 100)}%;--to:${100 - (r.to / max) * 100}%"></i></span><small>${r.from === r.to ? r.to : `${r.from}–${r.to}`} ${unit}${r.note ? ` · ${r.note}` : ''}</small></li>`).join('')}</ul>`, caption);
/** A search space cut in half at each step: [how many are left, what the step checked]. */
export const halve = (title: string, caption: string, ...steps: [number, string][]) =>
  scene('halve', title, `<ol class="sc-halves">${steps.map(([n, t]) => `<li><span class="sc-cut" style="--w:${Math.max(10, (n / steps[0][0]) * 100)}%">${n}</span><small>${t}</small></li>`).join('')}</ol>`, caption);
/** A 2×2 map. Cells: top left, top right, bottom left, bottom right; `key` (0–3) marks where to act. */
export const quad = (title: string, caption: string, axisX: [string, string], axisY: [string, string], cells: [string, string][], key = 1) =>
  scene('quad', title, `<div class="sc-map">${[0, 2].map((r) => `<span class="sc-y">${axisY[r / 2]}</span>${cells.slice(r, r + 2).map(([t, d], i) => `<div class="sc-cell${r + i === key ? ' key' : ''}"><b>${t}</b><span>${d}</span></div>`).join('')}`).join('')}<span class="sc-x">${axisX[0]}</span><span class="sc-x hi">${axisX[1]}</span></div>`, caption);
/** A loop of 3–6 steps drawn as a ring with its legend. */
export const cycle = (title: string, caption: string, core: string, ...steps: [string, string][]) =>
  scene('cycle', title, `<div class="sc-loop"><div class="sc-ring" aria-hidden="true"><b>${core}</b>${steps.map((_, i) => `<i style="--a:${(360 / steps.length) * i}deg">${i + 1}</i>`).join('')}</div><ol class="sc-legend">${steps.map(([t, d], i) => `<li><i aria-hidden="true">${i + 1}</i><span><b>${t}</b> ${d}</span></li>`).join('')}</ol></div>`, caption);
/** A message taken apart: [the words, what that part does]. */
export const anatomy = (title: string, caption: string, ...parts: [string, string][]) =>
  scene('anatomy', title, `<p class="sc-msg">${parts.map(([t], i) => `<mark class="m${i % 3}">${t}<sup>${i + 1}</sup></mark>`).join(' ')}</p><ol class="sc-legend">${parts.map(([, d], i) => `<li><i aria-hidden="true">${i + 1}</i><span>${d}</span></li>`).join('')}</ol>`, caption);
/** The hidden costs of something, as a shop receipt: [item, price in words]. */
export const receipt = (title: string, caption: string, total: string, ...rows: [string, string][]) =>
  scene('receipt', title, `<div class="sc-paper"><dl>${rows.map(([a, z]) => `<div><dt>${a}</dt><dd>${z}</dd></div>`).join('')}<div class="sum"><dt>Total</dt><dd>${total}</dd></div></dl></div>`, caption);
/** How strong something is, 0–5 dots, for comparing in words rather than invented numbers. */
export const dots = (title: string, caption: string, ...rows: [string, number, string][]) =>
  scene('dots', title, `<ul class="sc-dots">${rows.map(([t, n, d]) => `<li><b>${t}</b><span class="sc-pips" role="img" aria-label="${n} dari 5">${[1, 2, 3, 4, 5].map((i) => `<i${i <= n ? ' class="on"' : ''}></i>`).join('')}</span><small>${d}</small></li>`).join('')}</ul>`, caption);
