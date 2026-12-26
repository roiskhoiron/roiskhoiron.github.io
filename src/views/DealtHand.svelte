<script lang="ts">
  // Five pieces from the whole library, dealt like a hand of cards. A new hand on every visit
  // and on every press; recommended series are left out because they already have their place.
  import { isStory } from '../lib/series';
  import { buildFeed, kindLabel, kindRoute, type FeedItem } from '../lib/feed';

  const seen = new Set<string>();
  const pool = buildFeed().filter((f) => !f.pick && !seen.has(f.title) && seen.add(f.title));
  const deal = (): FeedItem[] => {
    const left = [...pool], out: FeedItem[] = [];
    while (out.length < 5 && left.length) out.push(left.splice(Math.floor(Math.random() * left.length), 1)[0]);
    return out;
  };
  let hand = deal(), round = 0, row: HTMLElement;
  function again() { hand = deal(); round += 1; row?.scrollTo({ left: 0 }); }
</script>

<div class="hand-head">
  <div><h3 class="h3">Not sure what to read?</h3><p class="muted small">Take a card. There are {pool.length - hand.length} more in the deck.</p></div>
  <button class="btn btn-line" on:click={again}>Deal again</button>
</div>
<p class="sr" role="status">{round ? `New hand: ${hand.map((h) => h.title).join('; ')}` : ''}</p>
<ul class="hand" bind:this={row}>
  {#key round}
    {#each hand as it, i (it.kind + it.slug)}
      <li style="--i:{i}">
        <a class="hand-card t{i % 3}" href="#{kindRoute[it.kind]}/{it.slug}" data-cursor="take">
          <span class="label">{kindLabel[it.kind]}{isStory(it.slug) ? ' · cerita ilustrasi' : ''}</span><b lang="id">{it.title}</b><span class="hand-text" lang="id">{it.desc}</span><span class="hand-meta">{it.meta}<i aria-hidden="true">→</i></span>
        </a>
      </li>
    {/each}
  {/key}
</ul>

<style>
  .hand-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-4); }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .hand { display: flex; gap: var(--space-4); margin: var(--space-4) calc(var(--gutter) * -1) 0; padding: var(--space-4) var(--gutter) var(--space-6); overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: var(--gutter); scrollbar-width: none; }
  .hand li { flex: 0 0 min(62vw, 230px); scroll-snap-align: start; animation: dealt var(--dur-5) var(--spring) both; animation-delay: calc(var(--i) * 70ms); }
  .hand-card { display: grid; grid-template-rows: auto auto 1fr auto; gap: var(--space-3); height: 100%; min-height: 250px; padding: var(--space-5); border: var(--border-base) solid var(--ink); border-radius: var(--radius-card); background: var(--a1); color: var(--ink); box-shadow: var(--lift-2) var(--fg); transition: transform var(--dur-3) var(--spring), box-shadow var(--dur-2) var(--ease); }
  .t1 { background: var(--a2); } .t2 { background: var(--a3); }
  .hand-card .label { color: var(--ink); }
  .hand-card b { font-family: var(--display); font-weight: 800; font-size: var(--text-h3); line-height: 1.12; overflow-wrap: break-word; hyphens: auto; display: -webkit-box; -webkit-line-clamp: 5; line-clamp: 5; -webkit-box-orient: vertical; overflow: hidden; align-self: start; }
  .hand-text { font-size: var(--text-small); line-height: 1.45; display: -webkit-box; -webkit-line-clamp: 5; line-clamp: 5; -webkit-box-orient: vertical; overflow: hidden; align-self: start; }
  .hand-meta { display: flex; gap: var(--space-2); padding-top: var(--space-2); border-top: var(--border-base) solid var(--ink); font-size: var(--text-small); font-weight: 700; }
  .hand-meta i { font-style: normal; }
  @media (min-width: 1000px) {
    .hand { justify-content: center; gap: 0; margin-inline: 0; padding: var(--space-10) var(--space-8) var(--space-16); overflow: visible; }
    .hand li { flex: 0 1 236px; margin-inline: calc(var(--space-2) * -1); }
    .hand-card b { font-size: 1.1rem; }
    .hand-card { min-height: 280px; padding-right: var(--space-6); transform: translateY(calc((var(--i) - 2) * (var(--i) - 2) * 9px)) rotate(calc((var(--i) - 2) * 5deg)); }
    .hand li:hover, .hand li:focus-within { position: relative; z-index: 2; }
    .hand-card:hover, .hand-card:focus-visible { transform: translateY(-18px) rotate(0deg) scale(1.05); box-shadow: var(--lift-5) var(--fg); }
  }
  @keyframes dealt { from { opacity: 0; transform: translate(-60px, 80px) rotate(-16deg); } }
  @media (prefers-reduced-motion: reduce) { .hand li { animation: none; } }
</style>
