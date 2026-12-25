<script lang="ts">
  // The hero as a pocket console. Left/right change the screen, up/down move the selection,
  // A opens or confirms, B deals a random read. Everything on screen is also a plain link or
  // button, so the console works by tapping, by keyboard and by its own buttons.
  import { afterUpdate, onMount, tick } from 'svelte';
  import { buildFeed, kindRoute } from '../lib/feed';
  import { products, missions } from '../lib/profile';
  import { parts } from '../lib/packs/engineer-ai/meta';
  import { BUGS, dayNumber, solvedBugs, markSolved } from '../lib/bugs';
  import { allNotes } from '../lib/content';
  import { go } from '../lib/router';
  import { copy } from '../lib/share';
  import { glideTo } from '../lib/scroll';
  import { confetti } from '../lib/fx';
  import portrait400 from '../assets/portrait-400.webp';
  import portrait800 from '../assets/portrait-800.webp';

  const screens = ['Khoiron', 'Missions', 'Tebak Bug', 'Top reads'];
  let screen = 0, sel = 0, box: HTMLElement, pressed = '';

  const today = dayNumber();
  let at = today % BUGS.length, wrong: number[] = [], done = false, solved: string[] = [], said = '', shared = false;
  $: bug = BUGS[at];
  $: article = allNotes.find((n) => n.slug === bug.slug);
  onMount(() => { solved = solvedBugs(); });

  const items = () => Array.from(box?.querySelectorAll<HTMLElement>('[data-item]') ?? []);
  function mark(n: number) {
    const all = items();
    sel = all.length ? (n + all.length) % all.length : 0;
    // keep keyboard focus with the selection, but only when it was already on the screen
    if (box.contains(document.activeElement)) all[sel]?.focus();
    else said = all[sel]?.getAttribute('aria-label') ?? all[sel]?.innerText.replace(/\s+/g, ' ') ?? '';
  }
  /** Run a change that replaces what is on screen; keyboard focus moves to its first item. */
  function swap(change: () => void) {
    const inside = box.contains(document.activeElement);
    change(); sel = 0;
    if (inside) tick().then(() => items()[0]?.focus());
  }
  function show(n: number) { swap(() => { screen = (n + screens.length) % screens.length; said = screen === 2 && !done ? `Tebak Bug. ${bug.symptom}` : screens[screen]; }); }
  // the selection is a state, not only a colour
  afterUpdate(() => items().forEach((el, i) => (i === sel ? el.setAttribute('aria-current', 'true') : el.removeAttribute('aria-current'))));
  function openProduct(i: number) {
    const card = document.getElementById(`work-${i}`);
    glideTo(card ?? document.getElementById('products'), -130); card?.focus({ preventScroll: true });
  }
  function press(k: string) {
    pressed = k; setTimeout(() => { if (pressed === k) pressed = ''; }, 160);
    if (k === 'left') show(screen - 1);
    else if (k === 'right') show(screen + 1);
    else if (k === 'up') mark(sel - 1);
    else if (k === 'down') mark(sel + 1);
    else if (k === 'a') items()[sel]?.click();
    else { const pool = buildFeed(); const it = pool[Math.floor(Math.random() * pool.length)]; go(`${kindRoute[it.kind]}/${it.slug}`); }
  }
  function keys(e: KeyboardEvent) {
    const k = ({ ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' } as Record<string, string>)[e.key];
    if (!k || e.metaKey || e.ctrlKey || e.altKey) return;
    e.preventDefault();
    press(k);
  }

  function guess(i: number, e: MouseEvent) {
    if (done || wrong.includes(i)) return;
    if (i !== bug.bug) { wrong = [...wrong, i]; said = `Baris ${i + 1} aman. Coba lagi.`; return; }
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    swap(() => { done = true; solved = markSolved(bug.slug); said = `Benar, baris ${i + 1}. ${bug.why}`; });
    confetti(r.left + r.width / 2, r.top, 24);
  }
  function next() { swap(() => { at = (at + 1) % BUGS.length; wrong = []; done = false; shared = false; said = `Soal baru. ${BUGS[at].symptom}`; }); }
  async function shareScore() {
    const url = location.origin + location.pathname;
    const text = `Tebak Bug (${bug.lang}): ketemu di percobaan ke-${wrong.length + 1}. "${bug.symptom}" Kamu bisa?`;
    if (navigator.share) { try { await navigator.share({ text, url }); } catch {} return; }
    shared = await copy(`${text} ${url}`); said = shared ? 'Hasil disalin.' : 'Gagal menyalin.';
  }
</script>

<!-- svelte-ignore a11y-no-static-element-interactions -->
<div class="gb" on:keydown={keys}>
  <span class="gb-crank" aria-hidden="true"></span>
  <div class="gb-top" aria-hidden="true"><b>khoirlabs</b><span class="gb-dots"><i></i><i></i><i></i></span></div>
  <section class="gb-screen" aria-label="Console screen: {screens[screen]}" bind:this={box}>
    <p class="gb-bar"><b>{screens[screen]}</b><span>{screen === 2 ? `${solved.length}/${BUGS.length} solved` : `${screen + 1}/${screens.length}`}</span></p>
    {#if screen === 0}
      <div class="gb-photo"><img src={portrait400} srcset="{portrait400} 400w, {portrait800} 800w" sizes="360px" width="400" height="400" alt="Portrait of Khoiron Rois" fetchpriority="high" /></div>
      <button class="gb-say" data-item on:click={() => openProduct(0)}><small>Mission 1 · {missions[0].name}</small><b>{missions[0].need}</b><span>▶ Press A to see it</span></button>
    {:else if screen === 2}
      <div class="gb-game" lang="id">
        <p class="gb-ask"><b>{bug.symptom}</b>{#if !done}<span>Baris mana yang salah? <i>{bug.lang}</i></span>{/if}</p>
        {#if done}
          <p class="gb-line hit"><i>{bug.bug + 1}</i><code>{bug.code[bug.bug]}</code></p>
          <p class="gb-why">{bug.why}</p>
          <div class="gb-acts">
            <a class="gb-act" class:on={sel === 0} data-item on:focus={() => (sel = 0)} href="#blog/{bug.slug}" title={article?.title}>Baca kenapa →</a>
            <button class="gb-act" class:on={sel === 1} data-item on:focus={() => (sel = 1)} on:click={next}>Soal lain</button>
            <button class="gb-act" class:on={sel === 2} data-item on:focus={() => (sel = 2)} on:click={shareScore}>{shared ? 'Disalin ✓' : 'Bagikan'}</button>
          </div>
        {:else}
          <ol class="gb-code">
            {#each bug.code as line, i (at + '-' + i)}
              <li><button class="gb-line" class:on={sel === i} class:miss={wrong.includes(i)} data-item aria-label="Baris {i + 1}: {line.trim()}{wrong.includes(i) ? ' (bukan ini)' : ''}" aria-disabled={wrong.includes(i)} on:focus={() => (sel = i)} on:click={(e) => guess(i, e)}><i>{wrong.includes(i) ? '✕' : i + 1}</i><code>{line}</code></button></li>
            {/each}
          </ol>
        {/if}
      </div>
    {:else if screen === 1}
      <ul class="gb-list">
        {#each products as p, i}
          <li><button class="gb-row" class:on={sel === i} data-item on:focus={() => (sel = i)} on:click={() => openProduct(i)}><img src="/apps/{p.icon}.webp" alt="" width="28" height="28" /><b>{p.name}</b><span>{p.kind}</span></button></li>
        {/each}
      </ul>
    {:else}
      <ul class="gb-list" lang="id">
        {#each parts as p, i}
          <li><a class="gb-row" class:on={sel === i} data-item on:focus={() => (sel = i)} href="#blog/{p.slug}"><i>{p.n}</i><b>{p.short}</b></a></li>
        {/each}
      </ul>
    {/if}
  </section>
  <p class="sr" role="status" lang={screen > 1 ? 'id' : 'en'}>{said}</p>
  <div class="gb-pad">
    <div class="gb-cross" role="group" aria-label="Direction pad">
      <button class="up" class:down={pressed === 'up'} on:click={() => press('up')} aria-label="Move selection up">▲</button>
      <button class="left" class:down={pressed === 'left'} on:click={() => press('left')} aria-label="Previous screen">◀</button>
      <i aria-hidden="true"></i>
      <button class="right" class:down={pressed === 'right'} on:click={() => press('right')} aria-label="Next screen">▶</button>
      <button class="dn" class:down={pressed === 'down'} on:click={() => press('down')} aria-label="Move selection down">▼</button>
    </div>
    <div class="gb-ab">
      <div><button class="b" class:down={pressed === 'b'} on:click={() => press('b')} aria-label="B: open a random read">B</button><span aria-hidden="true">random</span></div>
      <div><button class="a" class:down={pressed === 'a'} on:click={() => press('a')} aria-label="A: open the selected item">A</button><span aria-hidden="true">{screen === 0 ? 'open' : 'select'}</span></div>
    </div>
  </div>
</div>

<style>
  .gb { container-type: inline-size; position: relative; width: min(100%, 380px); margin-inline: auto; padding: var(--space-4) var(--space-5) var(--space-6); border: var(--border-heavy) solid var(--fg); border-radius: var(--radius-stage); background: color-mix(in srgb, var(--a1) 34%, var(--bg)); box-shadow: var(--lift-5) var(--fg); rotate: 2deg; transition: rotate var(--dur-5) var(--spring); }
  .gb:hover, .gb:focus-within { rotate: 0deg; }
  .gb-crank { position: absolute; z-index: -1; right: calc(var(--space-5) * -1); top: 38%; width: 26px; height: 130px; border: var(--border-heavy) solid var(--fg); border-radius: 0 var(--radius-md) var(--radius-md) 0; background: var(--a3); box-shadow: var(--lift-2) var(--fg); }
  .gb-top { display: flex; align-items: center; justify-content: space-between; padding: 0 var(--space-1) var(--space-3); font-family: var(--display); font-weight: 900; font-size: var(--text-small); }
  .gb-dots { display: flex; gap: var(--space-1); } .gb-dots i { width: 7px; height: 7px; border-radius: 50%; background: var(--fg); }
  .gb-screen { position: relative; display: flex; flex-direction: column; height: 388px; border: var(--border-heavy) solid var(--fg); border-radius: var(--radius-lg); background: var(--card); overflow: hidden; }
  .gb-bar { flex: 0 0 auto; display: flex; justify-content: space-between; gap: var(--space-3); padding: var(--space-2) var(--space-3); background: var(--fg); color: var(--bg); font-size: var(--text-label); font-weight: 700; }
  .gb-photo { flex: 1; min-height: 0; background: var(--a3); }
  .gb-photo img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 12%; }
  .gb-say { position: absolute; left: var(--space-3); right: var(--space-3); bottom: var(--space-3); display: grid; gap: var(--space-1); padding: var(--space-3); border: var(--border-base) solid var(--ink); border-radius: var(--radius-md); background: var(--a1); color: var(--ink); text-align: left; font-family: var(--mono); font-size: var(--text-small); line-height: 1.3; }
  .gb-say small { font-size: var(--text-label); font-weight: 700; } .gb-say b { font-family: var(--body); }
  .gb-say span { animation: blink var(--dur-loop-fast) var(--sway) infinite; }
  @keyframes blink { 50% { opacity: 0.85; } }
  .gb-game { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: var(--space-2); padding: var(--space-3) var(--space-2) var(--space-2); overflow-y: auto; }
  .gb-ask { display: grid; gap: var(--space-1); padding-inline: var(--space-1); font-size: var(--text-small); line-height: 1.3; }
  .gb-ask span { display: flex; justify-content: space-between; color: var(--soft); } .gb-ask i { font-style: normal; font-weight: 700; }
  .gb-code { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 2px; }
  .gb-code li { flex: 1 0 40px; max-height: 58px; }
  .gb-line { display: flex; align-items: center; gap: var(--space-2); width: 100%; height: 100%; min-height: 40px; padding: 0 var(--space-2); border-radius: var(--radius-sm); text-align: left; }
  .gb-line i { flex: 0 0 1.1em; font-style: normal; font-family: var(--mono); font-size: 0.72rem; font-weight: 700; opacity: 0.75; }
  .gb-line code { font-family: var(--mono); font-size: 0.78rem; line-height: 1.25; letter-spacing: -0.03em; white-space: pre-wrap; overflow-wrap: anywhere; }
  .gb-line.on i { opacity: 1; }
  .gb-line.on { background: var(--a1); color: var(--ink); }
  .gb-line.miss { text-decoration: line-through; background: none; color: var(--soft); animation: shake var(--dur-3) var(--ease); }
  .gb-line.miss.on { box-shadow: inset 0 0 0 2px var(--line); }
  .gb-line.hit { height: auto; background: var(--a3); color: var(--ink); }
  @keyframes shake { 25% { transform: translateX(-5px); } 60% { transform: translateX(5px); } }
  .gb-why { flex: 1; padding: var(--space-1); font-size: var(--text-small); line-height: 1.45; }
  .gb-acts { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-2); } .gb-acts a { grid-column: 1 / -1; }
  .gb-act { display: grid; place-items: center; min-height: 40px; border: var(--border-base) solid var(--fg); border-radius: var(--radius-md); font-size: var(--text-small); font-weight: 700; }
  .gb-act.on { background: var(--a1); color: var(--ink); border-color: var(--ink); }
  .gb-list { flex: 1; display: grid; align-content: space-evenly; padding: var(--space-2); }
  .gb-row { display: flex; align-items: center; gap: var(--space-3); width: 100%; min-height: 44px; padding: var(--space-1) var(--space-2); border-radius: var(--radius-md); font-size: var(--text-small); line-height: 1.25; text-align: left; }
  .gb-row img { flex: 0 0 auto; border-radius: var(--radius-sm); }
  .gb-row span { margin-left: auto; color: var(--soft); text-align: right; }
  .gb-row i { flex: 0 0 auto; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: var(--a3); color: var(--ink); font-style: normal; font-weight: 800; }
  .gb-row.on { background: var(--a1); color: var(--ink); } .gb-row.on span { color: var(--ink); }
  .gb-pad { display: flex; align-items: center; justify-content: space-between; padding: var(--space-5) var(--space-1) 0; }
  .gb-cross { display: grid; grid-template: repeat(3, 42px) / repeat(3, 42px); }
  .gb-cross button, .gb-cross > i { background: var(--fg); color: var(--bg); font-size: 0.7rem; }
  .gb-cross > i { grid-area: 2 / 2; }
  .gb-cross .up { grid-area: 1 / 2; border-radius: var(--radius-md) var(--radius-md) 0 0; } .gb-cross .dn { grid-area: 3 / 2; border-radius: 0 0 var(--radius-md) var(--radius-md); }
  .gb-cross .left { grid-area: 2 / 1; border-radius: var(--radius-md) 0 0 var(--radius-md); } .gb-cross .right { grid-area: 2 / 3; border-radius: 0 var(--radius-md) var(--radius-md) 0; }
  .gb-cross button:hover, .gb-cross button.down { color: var(--ink); background: var(--a2); }
  .gb-ab { display: flex; gap: var(--space-4); rotate: -8deg; }
  .gb-ab div { display: grid; justify-items: center; gap: var(--space-2); font-size: var(--text-label); font-weight: 700; }
  .gb-ab div:first-child { translate: 0 14px; }
  .gb-ab button { width: 60px; height: 60px; border: var(--border-heavy) solid var(--ink); border-radius: 50%; color: var(--ink); font-family: var(--display); font-weight: 900; font-size: var(--text-h3); box-shadow: var(--lift-1) var(--ink); transition: transform var(--dur-1) var(--spring); }
  .gb-ab .a { background: var(--a1); } .gb-ab .b { background: var(--a2); }
  .gb-ab button:active, .gb-ab button.down { transform: translate(3px, 3px); box-shadow: none; }
  @media (max-width: 379px) { .gb { padding-inline: var(--space-3); } }
  /* sized from the console itself: it is narrow on phones and in the two-column hero alike */
  @container (max-width: 300px) { .gb-pad { padding-inline: 0; margin-inline: calc(var(--space-2) * -1); } .gb-ab { gap: var(--space-2); } .gb-ab button { width: 52px; height: 52px; } .gb-cross { grid-template: repeat(3, 40px) / repeat(3, 40px); } }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  @media (prefers-reduced-motion: reduce) { .gb-say span, .gb-line.miss { animation: none; } .gb, .gb-ab button { transition: none; } }
</style>
