<script lang="ts">
  // The digitalisation series told as a kanban board, in six steps (adapted from the
  // author's own motion piece). A goal card hops from lane to lane and fades into a
  // guess; then the fixes arrive and get linked, and knowledge packets flow along
  // the links. Motion is transform/opacity only, timed from the design tokens.
  import { onMount, onDestroy } from 'svelte';
  import { parts } from '../lib/packs/digitalisasi/meta';

  /** show the "start reading" button on the closing step */
  export let cta = true;

  const steps = [
    { h: 'Kenapa proyek digital sering molor?', s: 'Jawabannya jarang soal teknologi.' },
    { h: 'Tujuan memudar di tiap perpindahan', s: 'Tim teknis akhirnya bekerja dengan tebakan.' },
    { h: 'Pertama: kontrak per milestone', s: 'Owner dan manajer sepakat sebelum mulai.' },
    { h: 'Kedua: peta proses bisnis', s: 'Dibagikan sebagai dokumen ringkas yang saling tertaut.' },
    { h: 'Ketiga: tim yang ikut memiliki', s: 'Semua orang tahu apa yang dibangun dan mengapa.' },
    { h: 'Yang putus adalah alur pengetahuannya', s: 'Lima part, satu rantai yang tersambung kembali.' }
  ];
  const last = steps.length - 1;
  const lanes = [
    { name: 'Business owner', slots: 1 },
    { name: 'Manajer', slots: 2 },
    { name: 'Tim teknis', slots: 3 }
  ];
  // [lane, slot, first step it shows on, label]
  const cards: [number, number, number, string][] = [
    [0, 0, 2, 'Goals milestone'],
    [1, 0, 2, 'Budget dan timeline'],
    [1, 1, 3, 'Peta proses bisnis'],
    [2, 0, 3, 'Dokumen mikromodul'],
    [2, 1, 4, 'Product knowledge'],
    [2, 2, 4, 'QA sejak perencanaan']
  ];
  // [from lane, slot] → [to lane, slot], first step
  const links: [[number, number], [number, number], number][] = [
    [[0, 0], [1, 0], 2],
    [[1, 1], [2, 0], 3],
    [[1, 1], [2, 1], 4],
    [[1, 1], [2, 2], 4]
  ];

  let step = 0;
  let playing = true;
  let userPlay = false; // Play pressed by the reader: hover and focus do not pause it
  let stepped = false; // the reader changed step: announce captions from now on
  let inView = false;
  let hovered = false;
  let shown = false; // the board has entered the screen once
  let guess = false; // the goal card has turned into a guess
  let board: HTMLElement;
  let hop: HTMLElement;
  const slotEls: Record<string, HTMLElement> = {};
  let paths: string[] = [];
  let ends: [number, number, number, number][] = [];
  let packets: SVGCircleElement[] = [];
  let hopBox = '';
  let still = false; // prefers-reduced-motion
  let wideMq: MediaQueryList;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let running: Animation[] = [];

  const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const ms = (name: string) => { const v = css(name); return v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000; };
  const box = (lane: number, slot: number) => {
    const el = slotEls[lane + '-' + slot];
    // sum offsets up to the board: a transformed lane can be the offsetParent
    let x = 0, y = 0;
    for (let n: HTMLElement | null = el; n && n !== board; n = n.offsetParent as HTMLElement | null) { x += n.offsetLeft; y += n.offsetTop; }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  };

  // where things sit; offset* ignores transforms, so reveals and tilts do not skew it
  function measure() {
    if (!board) return;
    const wide = wideMq.matches;
    const g = box(0, 0);
    hopBox = `left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px`;
    ends = [];
    paths = links.map(([[la, sa], [lb, sb]]) => {
      const a = box(la, sa), b = box(lb, sb);
      if (wide) {
        const sx = a.x + a.w, sy = a.y + a.h / 2, tx = b.x, ty = b.y + b.h / 2, m = (sx + tx) / 2;
        ends.push([sx, sy, tx, ty]);
        return `M${sx} ${sy}C${m} ${sy} ${m} ${ty} ${tx} ${ty}`;
      }
      // stacked lanes: the link swings out through the left margin
      const sx = a.x, sy = a.y + a.h / 2, tx = b.x, ty = b.y + b.h / 2, bend = Math.min(26, a.x - 4);
      ends.push([sx, sy, tx, ty]);
      return `M${sx} ${sy}C${sx - bend} ${sy} ${tx - bend} ${ty} ${tx} ${ty}`;
    });
    placeHop(false);
    queueMicrotask(flow);
  }

  // the goal card: home in the owner's lane, or arrived in the tech lane as a guess
  function placeHop(animated: boolean) {
    if (!hop || !slotEls['2-0']) return;
    running.forEach((a) => a.cancel()); running = [];
    const a = box(0, 0), m = box(1, 0), t = box(2, 0);
    const to = (b: typeof a, lift = 0) => `translate(${b.x - a.x}px, ${b.y - a.y - lift}px)`;
    if (step === 0) { hop.style.transform = ''; guess = false; return; }
    const end = to(t);
    if (!animated || still || step > 1) { hop.style.transform = end; guess = true; return; }
    guess = false;
    // each leg springs on its own; the whole path runs linear (2 legs × 1.25 × --dur-7)
    const spring = css('--spring') || 'ease-out';
    const anim = hop.animate([
      { transform: 'translate(0px, 0px)', opacity: 1, easing: spring },
      { transform: to(m, 34) + ' rotate(3deg)', opacity: 0.85, offset: 0.25, easing: spring },
      { transform: to(m), opacity: 0.7, offset: 0.45, easing: spring },
      { transform: to(t, 34) + ' rotate(-3deg)', opacity: 0.6, offset: 0.7, easing: spring },
      { transform: end, opacity: 0.5 }
    ], { duration: ms('--dur-7') * 2.5, easing: 'linear', fill: 'forwards' });
    running.push(anim);
    // land, then hand opacity back to CSS so the guess fades up instead of snapping
    anim.onfinish = () => {
      hop.style.transform = end; hop.style.opacity = '0.5'; guess = true; anim.cancel();
      requestAnimationFrame(() => requestAnimationFrame(() => { hop.style.opacity = ''; }));
      running = running.filter((r) => r !== anim);
    };
  }

  // knowledge packets travel every visible link, on a loop
  $: moving = playing && inView && (userPlay || !hovered) && !still;
  function flow() {
    packets.forEach((p) => p?.getAnimations().forEach((a) => a.cancel()));
    // packets move only while the story plays and is on screen; pausing stops everything
    if (!moving || !board) return;
    const svgPaths = board.querySelectorAll<SVGPathElement>('.sb-link-top');
    const loop = ms('--dur-loop');
    svgPaths.forEach((path, i) => {
      const dot = packets[i];
      if (!dot || step < links[i][2]) return;
      const len = path.getTotalLength();
      const frames = Array.from({ length: 17 }, (_, k) => {
        const pt = path.getPointAtLength((len * k) / 16);
        return { transform: `translate(${pt.x}px, ${pt.y}px)`, opacity: k === 0 || k === 16 ? 0 : 1 };
      });
      dot.animate(frames, { duration: loop, delay: (i % 3) * (loop / 4), iterations: Infinity, easing: 'linear' });
    });
  }

  function go(i: number, user = false) {
    const prev = step;
    step = Math.max(0, Math.min(last, i));
    if (user) { playing = false; userPlay = false; stepped = true; }
    placeHop(step === 1 && prev === 0);
    queueMicrotask(flow);
    schedule();
  }

  function schedule() {
    clearTimeout(timer);
    moving = playing && inView && (userPlay || !hovered) && !still;
    queueMicrotask(flow);
    if (!moving) return;
    if (step === last) { playing = false; userPlay = false; queueMicrotask(flow); return; }
    timer = setTimeout(() => go(step + 1), ms('--dur-loop') + ms('--dur-7'));
  }
  function toggle() {
    stepped = true;
    if (playing) { playing = false; userPlay = false; schedule(); return; }
    playing = true; userPlay = true;
    if (step === last) { step = 0; placeHop(false); }
    schedule();
  }
  function key(e: KeyboardEvent) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(step + 1, true); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(step - 1, true); }
  }

  $: hold = (typeof window !== 'undefined' && shown) ? ms('--dur-loop') + ms('--dur-7') : 0;

  let io: IntersectionObserver;
  let ro: ResizeObserver;
  onMount(() => {
    const rm = matchMedia('(prefers-reduced-motion: reduce)');
    still = rm.matches;
    rm.addEventListener('change', () => { still = rm.matches; if (still) { playing = false; userPlay = false; } schedule(); });
    wideMq = matchMedia('(min-width: 720px)');
    if (still) { playing = false; step = 4; }
    measure();
    ro = new ResizeObserver(measure);
    ro.observe(board);
    io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      if (inView) shown = true;
      schedule();
    }, { threshold: 0.35 });
    io.observe(board);
  });
  onDestroy(() => { clearTimeout(timer); io?.disconnect(); ro?.disconnect(); running.forEach((a) => a.cancel()); });
</script>

<section class="sb" aria-label="Seri digitalisasi bisnis dalam enam langkah" on:mouseenter={() => { hovered = true; schedule(); }} on:mouseleave={() => { hovered = false; schedule(); }} on:focusin={() => { hovered = true; schedule(); }} on:focusout={() => { hovered = false; schedule(); }}>
  <div class="sb-caption" aria-live={stepped ? 'polite' : 'off'} aria-atomic="true">
    {#key step}
      <p class="label">Langkah {step + 1} dari {steps.length}</p>
      <p class="sb-h">{steps[step].h}</p>
      <p class="sb-s">{steps[step].s}</p>
    {/key}
  </div>

  <!-- svelte-ignore a11y-no-noninteractive-tabindex a11y-no-noninteractive-element-interactions -->
  <div class="sb-board" class:in={shown} class:end={step === last} bind:this={board} tabindex="0" role="group" aria-label="Papan kanban. Panah kiri dan kanan untuk berpindah langkah." on:keydown={key}>
    {#each lanes as lane, l}
      <div class="sb-lane">
        <p class="label sb-lane-h">{lane.name}</p>
        {#each Array(lane.slots) as _, s}
          <div class="sb-slot" bind:this={slotEls[l + '-' + s]}>
            {#each cards.filter((c) => c[0] === l && c[1] === s) as c}
              <div class="sb-card" class:on={step >= c[2]} aria-hidden={step < c[2]}>{c[3]}</div>
            {/each}
          </div>
        {/each}
      </div>
    {/each}

    <svg class="sb-links" aria-hidden="true">
      {#each paths as d, i}
        <g class="sb-link" class:on={step >= links[i][2]}>
          <path class="sb-link-under" {d} />
          <path class="sb-link-top" {d} />
          {#if ends[i]}
            <circle class="sb-end" cx={ends[i][0]} cy={ends[i][1]} r="7" />
            <circle class="sb-end late" cx={ends[i][2]} cy={ends[i][3]} r="7" />
          {/if}
          <circle class="sb-packet" r="5" bind:this={packets[i]} />
        </g>
      {/each}
    </svg>

    <div class="sb-card sb-hop" class:on={step <= 1} class:guess bind:this={hop} style={hopBox} aria-hidden={step > 1}>
      {guess ? 'Tebakan' : 'Tujuan bisnis'}
    </div>

    <div class="sb-scrim" aria-hidden="true"></div>
    <div class="sb-final" aria-hidden={step !== last}>
      <p class="sb-big">Digitalisasi jarang gagal karena teknologi.</p>
      <i class="sb-bar" aria-hidden="true"></i>
      <p class="sb-sub">Yang putus adalah alur pengetahuannya.</p>
      {#if cta}<a class="btn btn-ink" href="#blog/{parts[0].slug}" tabindex={step === last ? 0 : -1}>Mulai dari Part 1 <span aria-hidden="true">→</span></a>{/if}
    </div>
  </div>

  <div class="sb-controls">
    <div class="sb-nav">
    <button class="icon-btn" on:click={() => go(step - 1, true)} aria-disabled={step === 0} aria-label="Langkah sebelumnya">←</button>
    <div class="sb-dots">
      {#each steps as s, i}
        <button class="sb-dot" class:run={moving && i === step} style="--hold:{hold}ms" aria-label="Langkah {i + 1}: {s.h}" aria-current={i === step ? 'step' : undefined} on:click={() => go(i, true)}><i></i></button>
      {/each}
    </div>
    <button class="icon-btn" on:click={() => go(step + 1, true)} aria-disabled={step === last} aria-label="Langkah berikutnya">→</button>
    </div>
    <button class="icon-btn sb-play" on:click={toggle} aria-pressed={playing}>{playing ? 'Jeda' : step === last ? 'Putar ulang' : 'Putar'}</button>
  </div>
</section>
