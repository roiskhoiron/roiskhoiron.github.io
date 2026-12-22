// Turns an element of the page into a canvas, without a dependency: the element is
// copied with every computed style written inline, wrapped in an SVG <foreignObject>
// together with the site's fonts (as data URLs), and the SVG is drawn onto a canvas.
// Used by the share studio to post a bordered block of an article as an image.
import type { Palette } from './palettes';

const SKIP = '.blk-share';
let fontCSS: Promise<string> | null = null;

const toDataUrl = (url: string) =>
  fetch(url).then((r) => r.blob()).then((b) => new Promise<string>((ok) => { const f = new FileReader(); f.onload = () => ok(f.result as string); f.readAsDataURL(b); }));

/** The page's @font-face rules with their files inlined (once per visit). */
function fonts() {
  return (fontCSS ??= (async () => {
    const rules: CSSFontFaceRule[] = [];
    for (const sheet of [...document.styleSheets]) {
      try { for (const r of [...sheet.cssRules]) if (r instanceof CSSFontFaceRule) rules.push(r); } catch { /* cross-origin sheet */ }
    }
    // only the faces this page has loaded (e.g. latin), not every subset in the stylesheet
    const norm = (s: string) => s.replace(/["']/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
    const loaded = new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => norm(f.family) + '|' + norm(f.unicodeRange)));
    const used = rules.filter((r) => loaded.has(norm(r.style.getPropertyValue('font-family')) + '|' + norm(r.style.getPropertyValue('unicode-range') || 'U+0-10FFFF')));
    if (used.length) rules.splice(0, rules.length, ...used);
    const out = await Promise.all(rules.map(async (r) => {
      let css = r.cssText;
      const urls = [...css.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map((m) => m[1]);
      for (const u of urls) {
        try { css = css.replace(u, await toDataUrl(new URL(u, r.parentStyleSheet?.href ?? location.href).href)); } catch { /* keep the url */ }
      }
      return css;
    }));
    return out.join('\n');
  })());
}

let uid = 0;
/** Copies computed styles from `src` onto `dst`, recursively; pseudo-elements go into `css`. */
const SIZE = new Set(['width', 'height', 'inline-size', 'block-size']);
function inline(src: Element, dst: Element, css: string[], root = true) {
  const win = src.ownerDocument.defaultView!;
  const cs = win.getComputedStyle(src);
  const st = (dst as HTMLElement).style;
  // used sizes of shrink-to-fit boxes (a legend, inline blocks) are left out: font metrics in the
  // image can differ by a pixel, and a fixed width would then wrap their text
  const free = !root && (src.tagName === 'LEGEND' || cs.display.startsWith('inline') || cs.display === 'table');
  for (let i = 0; i < cs.length; i++) { const k = cs[i]; if (free && SIZE.has(k)) continue; st.setProperty(k, cs.getPropertyValue(k), cs.getPropertyPriority(k)); }
  // no motion or transitions in a still image
  st.setProperty('animation', 'none'); st.setProperty('transition', 'none');
  for (const pseudo of ['::before', '::after'] as const) {
    const ps = win.getComputedStyle(src, pseudo);
    const content = ps.getPropertyValue('content');
    if (!content || content === 'none' || content === 'normal') continue;
    const cls = `snap-${++uid}`;
    dst.classList.add(cls);
    let body = '';
    for (let i = 0; i < ps.length; i++) { const k = ps[i]; body += `${k}:${ps.getPropertyValue(k)};`; }
    css.push(`.${cls}${pseudo}{${body}animation:none;transition:none}`);
  }
  const a = [...src.children], b = [...dst.children];
  a.forEach((c, i) => b[i] && inline(c, b[i], css, false));
}

/** Variables that hold a palette, plus the ones derived from it in tokens.css. */
function paletteVars(p: Palette) {
  return `--bg:${p.bg};--fg:${p.fg};--card:${p.card};--a1:${p.a1};--a2:${p.a2};--a3:${p.a3};` +
    '--line:color-mix(in srgb, var(--fg) 24%, transparent);--soft:color-mix(in srgb, var(--fg) 74%, var(--bg));color:var(--fg);';
}

/**
 * A hidden same-origin iframe with the site's styles and a desktop-sized viewport, so the
 * block is laid out as on a wide screen even when the reader is on a phone.
 */
async function stage() {
  const f = document.createElement('iframe');
  f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1;
  f.style.cssText = 'position:fixed;left:-99999px;top:0;width:1200px;height:900px;border:0;visibility:hidden;pointer-events:none';
  document.body.append(f);
  try {
  const d = f.contentDocument!;
  const head = [...document.querySelectorAll('link[rel="stylesheet"], style')].map((n) => n.outerHTML).join('');
  d.open(); d.write(`<!doctype html><html><head><meta charset="utf-8">${head}</head><body style="margin:0;background:none"></body></html>`); d.close();
  await Promise.all([...d.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')].map((l) =>
    l.sheet ? 0 : new Promise((ok) => { l.addEventListener('load', ok); l.addEventListener('error', ok); })));
  await d.fonts?.ready;
  } catch (e) { f.remove(); throw e; }
  return f;
}

/** Widths (CSS px) the block is tried at; the one whose shape best fills the frame wins. */
const WIDTHS = [400, 460, 520, 580, 640, 720, 800];
/** Wider fallbacks, used only when the block cannot fit any of the widths above. */
const WIDE = [960, 1120];
/** Image px per CSS px below which the studio warns that the text got small (story, post). */
const READABLE = 1.3;

/** True when something inside `el` sticks out past its right edge (text cut off in the image). */
function overflows(el: HTMLElement) {
  const right = el.getBoundingClientRect().right + 1;
  for (const n of el.querySelectorAll('*')) if (n.getBoundingClientRect().right > right) return true;
  return false;
}

/**
 * Renders `node` in palette `p` for a frame area of `room` (image px); `room.tall` marks a
 * portrait frame, where a top-to-bottom arrangement of the block is preferred. Returns the canvas
 * and the scale the block will be drawn at (image px per CSS px), before any shrinking.
 */
export async function snap(node: HTMLElement, p: Palette, room: { w: number; h: number; tall?: boolean }, ratio = Math.min(3, Math.max(2, devicePixelRatio * 1.5))) {
  const f = await stage();
  try {
    const d = f.contentDocument!;
    const host = d.createElement('div');
    host.className = 'prose';
    host.style.cssText = paletteVars(p);
    const copy = d.importNode(node, true) as HTMLElement;
    copy.querySelectorAll(SKIP).forEach((n) => n.remove());
    copy.style.margin = '0';
    // code wraps in the image instead of scrolling sideways
    if (copy.tagName === 'PRE') { copy.style.whiteSpace = 'pre-wrap'; copy.style.overflowWrap = 'anywhere'; copy.style.overflow = 'visible'; }
    host.append(copy);
    d.body.append(host);
    // the viewport follows the width being tried, so the site's breakpoints apply as they would
    // on a screen that wide (a flow diagram turns vertical when narrow instead of overflowing)
    const at = (w: number) => { f.style.width = `${w}px`; host.style.width = `${w}px`; };
    // try each width; ones where something overflows are out
    const tried: { w: number; h: number; k: number }[] = [];
    for (const w of WIDTHS) {
      at(w);
      if (overflows(copy)) continue;
      const h = copy.getBoundingClientRect().height;
      // image px per CSS px; the poster never draws above 2.2, so more does not count
      tried.push({ w, h, k: Math.min(room.w / w, room.h / h, 2.2) });
    }
    const top = (list: typeof tried) => list.reduce<(typeof tried)[number] | null>((a, b) => (!a || b.k > a.k ? b : a), null);
    const fill = top(tried);
    // in a tall frame (story, post) a tall arrangement wins when its text is readable or about as
    // large as the best fit's, so a flow diagram is posted top to bottom; code and tables keep their best fit,
    // since narrow widths only wrap them more
    const tall = fill && room.tall && copy.tagName !== 'PRE' && !copy.classList.contains('table-wrap')
      ? top(tried.filter((t) => t.h >= t.w && t.k >= Math.min(READABLE, fill.k * 0.9))) : null;
    const best = tall ?? fill ?? { w: WIDE.find((w) => (at(w), !overflows(copy))) ?? WIDE[WIDE.length - 1] };
    const width = best.w;
    at(width);
    const out = copy.cloneNode(true) as HTMLElement;
    const css: string[] = [];
    inline(copy, out, css);
    out.style.setProperty('margin', '0');
    out.style.setProperty('rotate', '0deg'); out.style.setProperty('transform', 'none'); out.style.setProperty('translate', 'none');
    // leave room for the block's offset shadow
    const pad = 16;
    const w = width + pad, h = Math.ceil(copy.getBoundingClientRect().height) + pad;
    // ticked boxes: checkedness is a property, and only attributes are serialised
    const ins = [...copy.querySelectorAll('input')], outs = [...out.querySelectorAll('input')];
    ins.forEach((i, n) => { const o = outs[n]; if (!o) return; if (i.checked) o.setAttribute('checked', ''); else o.removeAttribute('checked'); });
    // stay inside the canvas size limits of mobile browsers
    ratio = Math.min(ratio, 8000 / h, 8000 / w);
    const html = new XMLSerializer().serializeToString(out);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * ratio}" height="${h * ratio}" viewBox="0 0 ${w} ${h}">` +
      `<foreignObject x="0" y="0" width="${w}" height="${h}"><div xmlns="http://www.w3.org/1999/xhtml" style="width:${width}px">` +
      `<style>${await fonts()}\n${css.join('\n')}</style>${html}</div></foreignObject></svg>`;
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    await img.decode();
    const cv = document.createElement('canvas');
    cv.width = Math.round(w * ratio); cv.height = Math.round(h * ratio);
    cv.dataset.cssw = String(w); // lets the caller know the scale
    const ctx = cv.getContext('2d');
    if (!ctx) throw new Error('no canvas');
    ctx.drawImage(img, 0, 0, cv.width, cv.height);
    ctx.getImageData(0, 0, 1, 1); // throws if the browser tainted the canvas (older Safari)
    return cv;
  } finally {
    f.remove();
  }
}

/** The heading a block sits under: the nearest h3/h4 before it, else its section's h2. */
function headingFor(node: HTMLElement) {
  let n = (node.closest('.blk-wrap') ?? node).previousElementSibling;
  for (; n; n = n.previousElementSibling) if (/^H[2-4]$/.test(n.tagName)) return n.textContent ?? '';
  return node.closest('section')?.querySelector('h2')?.textContent ?? '';
}
/** A short title for a block: its figure title or checklist legend; for code, lists and tables, the heading above. */
export function blockTitle(node: HTMLElement) {
  const own = node.querySelector(':scope > .fig-title, :scope > legend')?.textContent;
  const t = own ?? (/^(PRE|OL)$/.test(node.tagName) || node.classList.contains('table-wrap') ? headingFor(node) : '') ?? '';
  if (!t.trim() && !own) return (node.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 80);
  const s = t.replace(/\s+/g, ' ').trim();
  return s.length > 90 ? s.slice(0, 88).replace(/\s+\S*$/, '') + '…' : s;
}
