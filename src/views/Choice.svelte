<script lang="ts">
  // One choice out of a few, as chips: a radio group with arrow keys and a single tab stop.
  // `look`: solid (main choice), segment (joined pill) or sketch (a tiny drawing of each option).
  import { tick } from 'svelte';
  type T = $$Generic<string>;
  export let label: string;
  export let options: { id: T; label: string }[];
  export let value: T;
  export let look: 'solid' | 'segment' | 'sketch' | 'plain' = 'plain';
  /** Called when the reader chooses, not when the value is set from outside. */
  export let onPick: (v: T) => void = () => {};
  let btns: HTMLButtonElement[] = [];
  // keep the chosen chip in view when the row scrolls sideways; never moves the page
  let row: HTMLElement;
  $: reveal(value, row);
  async function reveal(v: T, el?: HTMLElement) {
    if (!el) return;
    await tick();
    const b = btns[options.findIndex((o) => o.id === v)];
    if (b && el.scrollWidth > el.clientWidth) el.scrollLeft += b.getBoundingClientRect().left + b.offsetWidth / 2 - el.getBoundingClientRect().left - el.clientWidth / 2;
  }
  function key(e: KeyboardEvent, i: number) {
    const n = options.length;
    const j = e.key === 'Home' ? 0 : e.key === 'End' ? n - 1
      : e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i + 1) % n
      : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i - 1 + n) % n : -1;
    if (j < 0) return;
    e.preventDefault();
    value = options[j].id; onPick(value); btns[j]?.focus();
  }
</script>

<div class="choice {look}" bind:this={row} role="radiogroup" aria-label={label}>
  {#each options as o, i (o.id)}
    <button role="radio" aria-checked={value === o.id} tabindex={value === o.id ? 0 : -1} bind:this={btns[i]} on:click={() => { value = o.id; onPick(value); }} on:keydown={(e) => key(e, i)}>{#if look === 'sketch'}<i class="sk-{o.id}" aria-hidden="true"></i>{/if}{o.label}</button>
  {/each}
</div>

<style>
  .choice { display: flex; flex-wrap: wrap; gap: 6px; }
  button { display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 40px; padding: 0 14px; border-radius: var(--radius-pill); border: var(--border-base) solid var(--line); font-weight: 700; font-size: .82rem; white-space: nowrap; transition: transform var(--dur-2) var(--spring), background var(--dur-1) var(--ease), color var(--dur-1) var(--ease), border-color var(--dur-1) var(--ease); }
  button:hover { transform: translateY(-2px); border-color: var(--fg); }
  button[aria-checked='true'] { background: var(--a1); color: var(--ink); border-color: var(--fg); animation: pop var(--dur-3) var(--spring); }
  .solid button { min-height: 44px; padding: 0 18px; font-size: .9rem; }
  .solid button[aria-checked='true'] { background: var(--fg); color: var(--bg); }
  .segment { flex-wrap: nowrap; gap: 4px; padding: 4px; border: var(--border-base) solid var(--fg); border-radius: var(--radius-pill); }
  .segment button { flex: 1; border-color: transparent; }
  .segment button[aria-checked='true'] { border-color: var(--ink); }
  .sketch button { padding-left: 10px; flex: none; }
  /* many options on a phone: one row to swipe, so the preview stays in sight */
  @media (max-width: 759px) { .sketch { flex-wrap: nowrap; overflow-x: auto; max-width: 100%; margin: -4px; padding: 4px; scroll-snap-type: x proximity; } .sketch button { scroll-snap-align: center; } }

  /* tiny sketches of each layout and way of telling */
  i { position: relative; flex: none; width: 14px; height: 18px; border: var(--border-hair) solid currentColor; border-radius: var(--radius-xs); overflow: hidden; }
  i::after { content: ''; position: absolute; background: currentColor; }
  .sk-kartu::after { inset: 3px 2px 6px; rotate: -6deg; }
  .sk-poster { background: currentColor; }
  .sk-pita::after { left: 2px; right: 3px; top: 4px; height: 3px; box-shadow: 0 5px 0 currentColor; }
  .sk-kutipan::after { content: '“'; background: none; left: 2px; top: -3px; font: 800 1.4em/1 var(--display); } /* icon glyph, sized to the sketch */
  .sk-belah::after { left: 0; right: 0; top: 0; height: 55%; }
  .sk-minimal::after { left: 2px; top: 3px; bottom: 3px; width: 2px; }
  .sk-poin::after { left: 2px; top: 3px; width: 2px; height: 2px; box-shadow: 0 4px 0 currentColor, 0 8px 0 currentColor, 4px 0 0 currentColor, 4px 4px 0 currentColor, 4px 8px 0 currentColor, 6px 0 0 currentColor, 6px 4px 0 currentColor, 6px 8px 0 currentColor; }
  .sk-obrolan::after { left: 1px; top: 3px; width: 7px; height: 4px; box-shadow: currentColor 3px 6px; }
  .sk-terminal::after { content: '>'; background: none; left: 2px; top: 1px; font: 800 .8em/1 var(--mono); } /* icon glyph, sized to the sketch */
  .sk-konsol::after { left: 2px; right: 2px; top: 2px; height: 7px; box-shadow: 0 10px 0 -2px currentColor; }
  .sk-hitung::after { content: '3'; background: none; left: 2px; top: 1px; font: 800 .95em/1 var(--display); } /* icon glyph, sized to the sketch */
  .sk-kata::after { left: 1px; right: 1px; top: 5px; height: 5px; }
</style>
