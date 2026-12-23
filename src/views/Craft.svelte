<script lang="ts">
  // Design, build, engineer, manage: four cards that pile up while scrolling (position: sticky,
  // no scripting). The drawing is the same small app at each stage of its life.
  import { glideTo } from '../lib/scroll';

  const steps = [
    { id: 'design', verb: 'Design', title: 'Start with the person, not the screen.', text: 'What is the job, who has it, and what is the smallest thing that helps? Then flows, interface and motion.', proof: 'The design system behind this site', href: '#designsystem' },
    { id: 'build', verb: 'Build', title: 'Put something real in their hands.', text: 'A working app beats a perfect plan. Flutter when one team ships both platforms, SwiftUI or Kotlin when the device matters.', proof: 'Products I worked on', href: '' },
    { id: 'engineer', verb: 'Engineer', title: 'Make it survive real life.', text: 'APIs, real-time data, security and the slow phone on a bad network. The parts nobody notices until they fail.', proof: 'My hardening checklist', href: '#blog/engineer-ai-2-hardening' },
    { id: 'manage', verb: 'Manage', title: 'Keep everyone building the same thing.', text: 'Turning business goals into milestones, specs and work a team can own. I spent nearly two years as the bridge between product and engineering.', proof: 'How I run digital projects', href: '#blog/digitalisasi-1-kontrak-milestone' }
  ];

  let list: HTMLOListElement;
  // a covered card counts as "in view" for the browser, so bring it back when the keyboard lands on it
  function uncover(e: FocusEvent, i: number) {
    if (!(e.target as HTMLElement).matches(':focus-visible')) return;
    const cards = [...list.children] as HTMLElement[];
    const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
    const y = cards.slice(0, i).reduce((h, c) => h + c.offsetHeight + gap, 0);
    requestAnimationFrame(() => glideTo(list, y - 96 - i * 14, true)); // after the browser's own focus scroll
  }
</script>

<div class="craft-box">
<ol class="craft" bind:this={list}>
  {#each steps as s, i}
    <li class="craft-card c{i}" style="--i:{i}" on:focusin={(e) => uncover(e, i)}>
      <div class="craft-text">
        <h3 class="craft-verb">{s.verb}</h3>
        <p class="h3">{s.title}</p>
        <p class="craft-body">{s.text}</p>
        {#if s.href}<a class="craft-link" href={s.href}>{s.proof} <span aria-hidden="true">→</span></a>
        {:else}<button class="craft-link" on:click={() => glideTo(document.getElementById('products'))}>{s.proof} <span aria-hidden="true">↓</span></button>{/if}
      </div>
      <svg class="craft-art" viewBox="0 0 260 200" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        {#if s.id === 'design'}
          <rect x="70" y="12" width="104" height="176" rx="18" stroke-dasharray="7 8" />
          <circle cx="98" cy="44" r="11" stroke-dasharray="4 6" /><path d="M118 40h36M118 50h22M88 74h68M88 74v42h68V74M88 74l68 42M156 74l-68 42M88 136h68M88 152h44" stroke-dasharray="5 6" />
          <g class="pen"><path d="M178 116l42-42 14 14-42 42-19 5z" fill="var(--paper)" /><path d="M210 84l14 14" /></g>
        {:else if s.id === 'build'}
          <rect x="70" y="12" width="104" height="176" rx="18" fill="var(--paper)" />
          <circle cx="98" cy="44" r="11" fill="var(--pop)" /><path d="M118 40h36M118 50h22" />
          <rect x="88" y="72" width="68" height="46" rx="8" fill="var(--pop)" /><path d="M92 112l18-20 13 13 9-8 20 17" />
          <rect class="tap" x="88" y="134" width="68" height="28" rx="14" fill="currentColor" /><circle class="ring" cx="150" cy="150" r="17" />
        {:else if s.id === 'engineer'}
          <rect x="16" y="34" width="78" height="132" rx="15" fill="var(--paper)" /><rect x="30" y="58" width="50" height="34" rx="6" fill="var(--pop)" /><path d="M30 108h50M30 122h30" />
          <path d="M94 74h52M94 126h52" /><path class="flow" d="M94 74h52M146 126H94" stroke-dasharray="2 14" stroke-width="7" />
          <rect x="146" y="48" width="96" height="46" rx="12" fill="var(--paper)" /><path d="M162 71h34" /><circle cx="222" cy="71" r="5" fill="var(--pop)" />
          <path d="M194 104l38 12v22c0 20-16 32-38 40-22-8-38-20-38-40v-22z" fill="var(--paper)" /><path d="M178 140l12 12 22-24" />
        {:else}
          <rect x="12" y="22" width="236" height="156" rx="18" fill="var(--paper)" /><path d="M12 56h236M91 56v122M169 56v122M30 40h28M108 40h30M186 40h40" />
          <rect class="bar b1" x="26" y="72" width="88" height="20" rx="10" fill="var(--pop)" /><rect class="bar b2" x="78" y="104" width="96" height="20" rx="10" fill="var(--pop)" /><rect class="bar b3" x="146" y="136" width="86" height="20" rx="10" fill="var(--pop)" />
        {/if}
      </svg>
    </li>
  {/each}
</ol>
</div>

<style>
  .craft-box { container-type: inline-size; }
  .craft { display: flex; flex-direction: column; gap: var(--space-5); }
  .craft-card { --paper: var(--a3); --pop: var(--a2); display: grid; gap: var(--space-4); align-content: space-between; padding: var(--space-6); border: var(--border-base) solid var(--ink); border-radius: var(--radius-stage); background: var(--a1); color: var(--ink); min-height: 470px; overflow: hidden; }
  .c1 { background: var(--a2); --paper: var(--a1); --pop: var(--a3); }
  .c2 { background: var(--a3); --paper: var(--a2); --pop: var(--a1); }
  .c3 { background: var(--a1); --paper: var(--a3); --pop: var(--a2); }
  @media (min-height: 640px) { .craft-card { position: sticky; top: calc(var(--space-3) + var(--i) * 14px); } }
  @media (min-height: 640px) and (min-width: 900px) { .craft-card { top: calc(88px + var(--i) * 14px); } }
  .craft-text { display: grid; gap: var(--space-3); justify-items: start; align-content: start; }
  .craft-verb { font-family: var(--display); font-weight: 900; font-stretch: 120%; font-size: var(--text-h1); line-height: 0.9; letter-spacing: -0.03em; text-transform: uppercase; transition: font-stretch var(--dur-5) var(--ease); }
  .craft-card:hover .craft-verb { font-stretch: 145%; }
  .craft-body { max-width: 46ch; }
  .craft-link { display: inline-flex; align-items: center; gap: var(--space-2); min-height: 48px; padding: var(--space-2) var(--space-5); border-radius: var(--radius-pill); background: var(--ink); color: var(--a1); font-weight: 700; font-size: var(--text-small); text-align: left; transition: translate var(--dur-2) var(--spring); }
  .craft-link:hover { translate: 0 -3px; }
  .craft-link:active { translate: 0 2px; }
  .craft-link:focus-visible { outline-color: var(--ink); }
  .craft-link span { transition: translate var(--dur-2) var(--spring); }
  .craft-link:hover span { translate: 4px 0; }
  .craft-art { width: min(100%, 180px); justify-self: end; }
  /* the space the cards have, not the viewport: they also live in the narrower docs column */
  @container (min-width: 700px) {
    .craft-card { min-height: 380px; padding: var(--space-10); grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr); align-items: center; gap: var(--space-10); }
    .craft-art { width: min(100%, 380px); }
    .craft-verb { font-size: min(var(--text-h1), 7cqi); }
  }
  @media (prefers-reduced-motion: no-preference) {
    .pen { animation: sketch var(--dur-loop) var(--sway) infinite alternate; }
    .ring { transform-origin: 150px 150px; animation: ring var(--dur-loop) var(--ease) infinite; }
    .flow { animation: flow var(--dur-loop-fast) linear infinite; }
    .bar { animation: slide var(--dur-loop) var(--sway) infinite alternate; }
    .b2 { animation-delay: -1s; } .b3 { animation-delay: -2s; }
  }
  @keyframes sketch { from { transform: translate(-22px, 26px); } to { transform: translate(6px, -14px); } }
  @keyframes ring { from { transform: scale(0.4); opacity: 1; } 70%, to { transform: scale(1.5); opacity: 0; } }
  @keyframes flow { from { transform: translateX(0); } to { transform: translateX(16px); } }
  @keyframes slide { from { transform: translateX(-5px); } to { transform: translateX(8px); } }
</style>
