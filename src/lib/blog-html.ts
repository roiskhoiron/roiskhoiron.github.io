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
