<script lang="ts">
  // Plays a reel on a canvas: the same drawing that is exported, looping, with a pause button
  // and its music, which stays off until asked for.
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
  $: tune(reel, loud, playing && !hold);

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
    if (src && ac) t = (ac.currentTime - zero) % reel.dur; // the sound keeps the time
    else if (last) t = (t + Math.min(0.1, (now - last) / 1000)) % reel.dur;
    last = now; paint(cv, reel, palette);
    raf = requestAnimationFrame(step);
  }

  let loud = false, tuning = false, ac: AudioContext | null = null, src: AudioBufferSourceNode | null = null, zero = 0;
  let made: { reel: Reel; buf: AudioBuffer } | null = null;
  function toggleSound() {
    loud = !loud;
    if (loud) { ac ??= new AudioContext(); ac.resume(); playing = true; } // inside the tap, or phones stay silent
  }
  async function tune(r: Reel, on: boolean, going: boolean) {
    src?.stop(); src = null;
    if (!on || !going || !ac) return;
    if (made?.reel !== r) {
      tuning = true;
      try {
        const s = await (await import('../lib/music')).compose(r, () => new Promise((ok) => setTimeout(ok)));
        const buf = ac.createBuffer(2, s.left.length, 44100);
        buf.getChannelData(0).set(s.left); buf.getChannelData(1).set(s.right);
        if (reel === r) made = { reel: r, buf };
      } catch { loud = false; }
      if (reel === r) tuning = false;
      if (reel !== r || !loud || !playing || hold || src || !ac) return;
    }
    src = ac.createBufferSource(); src.buffer = made!.buf; src.loop = true; src.connect(ac.destination);
    src.start(0, t); zero = ac.currentTime - t;
  }
  onDestroy(() => { cancelAnimationFrame(raf); src?.stop(); ac?.close(); ac = null; });
</script>

<svelte:document on:visibilitychange={() => { if (document.hidden) playing = false; }} />
<canvas bind:this={cv} width={REEL_W * SCALE} height={REEL_H * SCALE} aria-hidden="true"></canvas>
<p class="rp-text">{label}</p>
<button class="rp-toggle" disabled={hold} on:click={() => (playing = !playing)} aria-label={playing ? 'Jeda pratinjau' : 'Putar pratinjau'}>
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d={playing ? 'M7 5h4v14H7zM13 5h4v14h-4z' : 'M8 5l11 7-11 7z'} /></svg>
</button>
<button class="rp-toggle rp-sound" disabled={hold} on:click={toggleSound} aria-pressed={loud} aria-busy={tuning} aria-label="Musik pratinjau">
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z" fill="currentColor" />{#if loud}<path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11" />{:else}<path d="M16 9.500l5 5M21 9.500l-5 5" />{/if}</svg>
</button>
<div class="rp-bar" aria-hidden="true"><i style="transform:scaleX({t / reel.dur})"></i></div>

<style>
  canvas { display: block; width: 100%; height: 100%; }
  .rp-text { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .rp-toggle { position: absolute; top: 10px; left: 10px; z-index: 1; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; border: var(--border-base) solid var(--ink); background: var(--a1); color: var(--ink); transition: transform var(--dur-2) var(--spring); }
  .rp-sound { left: 58px; }
  .rp-sound[aria-pressed='true'] { background: var(--a3); }
  .rp-sound[aria-busy='true'] { opacity: .6; }
  .rp-toggle:disabled { opacity: .45; }
  .rp-toggle:hover:not(:disabled) { transform: scale(1.1); }
  .rp-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: var(--scrim); }
  .rp-bar i { display: block; height: 100%; background: var(--a1); transform-origin: left; }
</style>
