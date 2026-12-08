// A share button on every bordered block of an article (figures and story points,
// checklists, callouts). It opens the share studio with that block as the image.
import { share, type ShareItem } from './share';
import { blockTitle } from './snap';

const BLOCKS = 'figure.fig, fieldset.checks, blockquote';
const ICON = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9" r="1.6"/><path d="M21 15l-5-5L5 21"/></svg>';

/** Svelte action for the article body. The body arrives as HTML, so buttons are added as it changes. */
export function blockShare(root: HTMLElement, item: ShareItem) {
  let cur = item, raf = 0;
  const add = () => {
    raf = 0;
    root.querySelectorAll<HTMLElement>(BLOCKS).forEach((el) => {
      if (el.querySelector(':scope > .blk-share')) return;
      const title = blockTitle(el);
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'blk-share'; b.innerHTML = ICON;
      b.title = 'Bagikan sebagai gambar';
      b.setAttribute('aria-label', `Bagikan sebagai gambar: ${title}`);
      b.dataset.cursor = 'share';
      b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); share({ ...cur, block: el, blockTitle: title }); });
      el.append(b); // appended, not prepended: a fieldset's legend must stay its first child
    });
  };
  const mo = new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(add); });
  mo.observe(root, { childList: true, subtree: true });
  add();
  return {
    update(next: ShareItem) { cur = next; add(); },
    destroy() { mo.disconnect(); cancelAnimationFrame(raf); root.querySelectorAll('.blk-share').forEach((b) => b.remove()); }
  };
}
