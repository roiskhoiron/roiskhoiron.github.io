<script lang="ts">
  // Highlight to share: select a passage inside `root` and a button offers to turn it
  // into a quote card in the share studio. Desktop: the button floats above the
  // selection. Phones: it sits at the bottom, clear of the OS selection menu.
  import { onMount } from 'svelte';
  import { share, QUOTE_MAX, type ShareItem } from '../lib/share';

  export let root: HTMLElement | undefined;
  export let item: ShareItem;

  /** Places that read badly as a quote card: code, tables, checklists. */
  const SKIP = 'pre, code, table, .table-wrap, .vs, fieldset, .checks, svg, button, input';
  const MIN = 12;

  let quote = '';
  let tooLong = false;
  let x = 0, y = 0, below = false;
  let docked = false;
  let off = false; // desktop: the selection is scrolled out of view
  let pressing = false; // a tap is in progress on the button
  let btn: HTMLButtonElement;
  let raf = 0;

  const el = (n: Node | null) => (n && n.nodeType === 1 ? (n as Element) : n?.parentElement ?? null);

  function read() {
    raf = 0;
    const sel = getSelection();
    if (pressing) return; // touch browsers collapse the selection on tap; keep the quote until the tap ends
    if (!root || !sel || sel.isCollapsed || !sel.rangeCount) return hide();
    const r = sel.getRangeAt(0);
    if (!root.contains(r.commonAncestorContainer)) return hide();
    if ([r.startContainer, r.endContainer, r.commonAncestorContainer].some((n) => el(n)?.closest(SKIP))) return hide();
    // also when the selection runs across a code block or table in the middle
    if ([...root.querySelectorAll(SKIP)].some((n) => !n.closest('.blk-share') && r.intersectsNode(n))) return hide();
    const t = sel.toString().replace(/\s+/g, ' ').trim();
    if (t.length < MIN) return hide();
    quote = t; tooLong = t.length > QUOTE_MAX;
    docked = matchMedia('(max-width: 560px), (pointer: coarse)').matches;
    off = false;
    if (!docked) {
      const b = r.getBoundingClientRect();
      // above the selection when there is room, else below it; always on screen
      off = b.bottom < 0 || b.top > innerHeight;
      below = b.top < 120;
      x = Math.min(innerWidth - 170, Math.max(170, b.left + b.width / 2));
      y = below ? Math.min(Math.max(b.bottom + 12, 80), innerHeight - 80) : Math.min(b.top - 12, innerHeight - 24);
    }
  }
  // the page wrapper has a transform, which would make `position: fixed` relative to it
  function portal(node: HTMLElement) { document.body.append(node); return { destroy: () => node.remove() }; }
  function hide() { quote = ''; tooLong = false; }
  const later = () => { if (!raf) raf = requestAnimationFrame(read); };

  function go() {
    pressing = false;
    if (!quote || tooLong) return;
    // the sheet returns focus to whatever had it; make that the article, not <body>
    if (root && (document.activeElement === document.body || document.activeElement === btn)) {
      root.setAttribute('tabindex', '-1'); root.style.outline = 'none'; root.focus({ preventScroll: true });
    }
    share({ ...item, quote });
    getSelection()?.removeAllRanges();
    hide();
  }

  // keyboard path: with a passage selected, Tab goes straight to the button
  function key(e: KeyboardEvent) {
    if (e.key !== 'Tab' || e.shiftKey || !quote || tooLong || !btn || document.activeElement === btn) return;
    if (document.querySelector('.share-backdrop')) return; // the share sheet owns focus
    e.preventDefault(); btn.focus();
  }

  onMount(() => {
    document.addEventListener('keydown', key);
    const release = () => setTimeout(() => { if (pressing) { pressing = false; later(); } });
    document.addEventListener('pointerup', release);
    document.addEventListener('selectionchange', later);
    addEventListener('scroll', later, { passive: true });
    addEventListener('resize', later);
    return () => {
      document.removeEventListener('keydown', key);
      document.removeEventListener('pointerup', release);
      document.removeEventListener('selectionchange', later);
      removeEventListener('scroll', later);
      removeEventListener('resize', later);
      cancelAnimationFrame(raf);
    };
  });
</script>

{#if quote && !off}
  <div class="hl-share" use:portal class:docked class:below style={docked ? '' : `left:${x}px; top:${y}px`}>
    {#if tooLong}
      <p class="hl-long">Pilih teks yang lebih pendek (maks {QUOTE_MAX} karakter, sekarang {quote.length})</p>
    {:else}
      <!-- pointerdown is cancelled so the tap keeps the selection; the quote is held until pointerup -->
      <button class="hl-btn" bind:this={btn} on:mousedown|preventDefault on:pointerdown|preventDefault={() => (pressing = true)} on:pointerup={go} on:pointercancel={() => (pressing = false)} on:click={go} aria-keyshortcuts="Tab" data-cursor="share">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M5 17h4l2-4V7H5v6h3zm8 0h4l2-4V7h-6v6h3z" /></svg>
        Bagikan kutipan
      </button>
    {/if}
  </div>
{/if}
<p class="hl-live" aria-live="polite">{quote ? (tooLong ? 'Teks terpilih terlalu panjang untuk dibagikan' : 'Teks terpilih. Tekan Tab untuk Bagikan kutipan') : ''}</p>

<style>
  .hl-share { position: fixed; z-index: 50; translate: -50% -100%; animation: hl-in var(--dur-2) var(--spring) both; }
  .hl-share.below { translate: -50% 0; }
  .hl-share.docked { left: 50%; top: auto; bottom: calc(var(--space-16) + var(--space-6) + env(safe-area-inset-bottom)); translate: -50% 0; }
  @keyframes hl-in { from { opacity: 0; transform: scale(.85); } }
  .hl-btn { display: inline-flex; align-items: center; gap: var(--space-2); min-height: 48px; padding: 0 var(--space-4); border-radius: var(--radius-pill); border: var(--border-base) solid var(--fg); background: var(--fg); color: var(--bg); font-weight: 800; font-size: var(--text-small); white-space: nowrap; box-shadow: var(--lift-2) var(--a1); transition: transform var(--dur-2) var(--spring); }
  .hl-btn:hover { transform: translateY(-2px) rotate(-2deg); }
  .hl-btn:active { transform: scale(.94); }
  .hl-long { max-width: min(320px, calc(100vw - var(--space-8))); padding: var(--space-2) var(--space-4); border-radius: var(--radius-xl); border: var(--border-base) solid var(--fg); background: var(--card); color: var(--fg); font-size: var(--text-small); font-weight: 700; box-shadow: var(--lift-2) var(--fg); }
  .hl-live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
</style>
