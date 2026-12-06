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
