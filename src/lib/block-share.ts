// A share button on every shareable block of an article: bordered blocks (figures and
// story points, checklists, callouts), tables, code blocks, and numbered lists of 3+ steps.
// It opens the share studio with that block as the image.
import { share, type ShareItem } from './share';
import { blockTitle } from './snap';

/** Blocks that carry the button themselves. */
const BLOCKS = 'figure.fig, fieldset.checks, blockquote';
/** Blocks that get a wrapper for it: code and tables scroll sideways (a button on their edge would be clipped), and a list may only hold <li>. */
const WRAPPED = 'pre, ol, .table-wrap';
const INSIDE = '.fig, .checks, blockquote, .blk-wrap, li';
/** Longest code that still reads in one image. */
export const CODE_LINES = 30;
const ICON = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9" r="1.6"/><path d="M21 15l-5-5L5 21"/></svg>';

const steps = (ol: Element) => [...ol.children].filter((c) => c.tagName === 'LI').length;

/** Svelte action for the article body. The body arrives as HTML, so buttons are added as it changes. */
export function blockShare(root: HTMLElement, item: ShareItem) {
  let cur = item, raf = 0;
  const button = (el: HTMLElement, kind: 'block' | 'code' | 'steps') => {
    const title = blockTitle(el);
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'blk-share'; b.innerHTML = ICON;
    b.title = 'Bagikan sebagai gambar';
    b.setAttribute('aria-label', `Bagikan sebagai gambar: ${title}`);
    b.dataset.cursor = 'share';
    b.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      const lines = kind === 'code' ? (el.textContent ?? '').replace(/\n$/, '').split('\n').length : 0;
      share({ ...cur, block: el, blockTitle: title, blockKind: kind,
        blockNote: lines > CODE_LINES ? `Kodenya ${lines} baris, jadi tulisannya kecil di gambar. Potongan di bawah ${CODE_LINES} baris paling terbaca; caption tetap menautkan kode lengkapnya.` : undefined });
    });
    return b;
  };
  const add = () => {
    raf = 0;
    root.querySelectorAll<HTMLElement>(BLOCKS).forEach((el) => {
      if (el.querySelector(':scope > .blk-share')) return;
      el.append(button(el, 'block')); // appended, not prepended: a fieldset's legend must stay its first child
    });
    root.querySelectorAll<HTMLElement>(WRAPPED).forEach((el) => {
      if (el.parentElement?.closest(INSIDE)) return; // already wrapped, or part of a figure or list
      const isList = el.tagName === 'OL';
      if (isList && (el.className || steps(el) < 3)) return; // plain numbered lists of 3+ steps only
      const w = document.createElement('div');
      w.className = isList ? 'blk-wrap is-list' : 'blk-wrap';
      el.before(w); w.append(el, button(el, isList ? 'steps' : el.tagName === 'PRE' ? 'code' : 'block'));
    });
  };
  const mo = new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(add); });
  mo.observe(root, { childList: true, subtree: true });
  add();
  return {
    update(next: ShareItem) { cur = next; add(); },
    destroy() {
      mo.disconnect(); cancelAnimationFrame(raf);
      root.querySelectorAll('.blk-share').forEach((b) => b.remove());
      root.querySelectorAll('.blk-wrap').forEach((w) => w.replaceWith(...w.childNodes));
    }
  };
}
