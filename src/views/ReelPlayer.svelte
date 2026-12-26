<script lang="ts">
  // Plays a reel on a canvas: the same drawing that is exported, looping, with a pause button.
  import { onDestroy } from 'svelte';
  import { drawReel, REEL_W, REEL_H, type Reel } from '../lib/reel';
  import type { Palette } from '../lib/palettes';

  export let reel: Reel;
  export let palette: Palette;
  export let label: string;
  /** Hold still while the export needs the device. */
  export let hold = false;

  const SCALE = 0.5;
  let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cv: HTMLCanvasElement, t = 0, last = 0, raf = 0;
  $: rewind(reel);
  $: paint(cv, reel, palette);
  $: run(playing && !hold);

  // while paused, rest where the first point has settled, so each way of telling shows itself
  function rewind(r: Reel) { t = playing || r.scenes.length < 3 ? 0 : r.scenes[0].dur + r.scenes[1].dur * 0.8; }
  function paint(c: HTMLCanvasElement | undefined, r: Reel, p: Palette) {
    const ctx = c?.getContext('2d', { alpha: false });
    if (!ctx) return;
    ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
    drawReel(ctx, r, t, p);
  }
  function run(on: boolean) {
    cancelAnimationFrame(raf); last = 0;
    if (on) raf = requestAnimationFrame(step);
  }
  function step(now: number) {
    if (last) t = (t + Math.min(0.1, (now - last) / 1000)) % reel.dur;
    last = now; paint(cv, reel, palette);
    raf = requestAnimationFrame(step);
  }
  onDestroy(() => cancelAnimationFrame(raf));
</script>

<canvas bind:this={cv} width={REEL_W * SCALE} height={REEL_H * SCALE} aria-hidden="true"></canvas>
<p class="rp-text">{label}</p>
<button class="rp-toggle" disabled={hold} on:click={() => (playing = !playing)} aria-label={playing ? 'Jeda pratinjau' : 'Putar pratinjau'}>
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d={playing ? 'M7 5h4v14H7zM13 5h4v14h-4z' : 'M8 5l11 7-11 7z'} /></svg>
</button>
<div class="rp-bar" aria-hidden="true"><i style="transform:scaleX({t / reel.dur})"></i></div>

<style>
  canvas { display: block; width: 100%; height: 100%; }
  .rp-text { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .rp-toggle { position: absolute; top: 10px; left: 10px; z-index: 1; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; border: var(--border-base) solid var(--ink); background: var(--a1); color: var(--ink); transition: transform var(--dur-2) var(--spring); }
  .rp-toggle:disabled { opacity: .45; }
  .rp-toggle:hover:not(:disabled) { transform: scale(1.1); }
  .rp-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: var(--scrim); }
  .rp-bar i { display: block; height: 100%; background: var(--a1); transform-origin: left; }
</style>
