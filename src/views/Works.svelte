<script lang="ts">
  // Products as a small bento: the first one leads, the rest sit beside and below it.
  import { products } from '../lib/profile';
  const art = {
    home: 'M20 62L60 24l40 38M32 52v44h56V52M52 96V72h16v24',
    chat: 'M18 28h58a8 8 0 018 8v26a8 8 0 01-8 8H44L28 84V70H18a8 8 0 01-8-8V36a8 8 0 018-8zM96 48h6a8 8 0 018 8v26a8 8 0 01-8 8h-4v12L84 90H62',
    spark: 'M54 18c4 24 12 32 36 36-24 4-32 12-36 36-4-24-12-32-36-36 24-4 32-12 36-36zM94 78v24M82 90h24',
    call: 'M14 40a8 8 0 018-8h48a8 8 0 018 8v40a8 8 0 01-8 8H22a8 8 0 01-8-8zM78 54l28-16v44L78 66',
    care: 'M60 100S16 74 16 46a22 22 0 0144-6 22 22 0 0144 6c0 28-44 54-44 54zM24 58h20l8-14 12 28 8-14h24'
  };
</script>

<ul class="works">
  {#each products as p, i}
    <li class="work w{i}">
      <div class="work-art"><svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d={art[p.icon]} /></svg><span class="label">{p.kind}</span></div>
      <div class="work-body">
        <h3 class="work-name">{p.name}</h3>
        <p class="small muted">{p.text}</p>
        {#if p.proof.length}<dl class="work-proof">{#each p.proof as [n, l]}<div><dt>{l}</dt><dd>{n}</dd></div>{/each}</dl>{/if}
        <p class="label">By {p.by}{p.note ? ` · ${p.note}` : ''}</p>
        {#if p.links.length}<p class="work-links">{#each p.links as [t, href]}<a {href} target="_blank" rel="noopener" aria-label="{p.name} on {t}"><span class="link">{t} ↗</span></a>{/each}</p>{/if}
      </div>
    </li>
  {/each}
</ul>

<style>
  .works { display: grid; gap: var(--space-5); }
  .work { display: grid; grid-template-rows: auto 1fr; border: var(--border-base) solid var(--fg); border-radius: var(--radius-card); background: var(--card); overflow: hidden; }
  .work-art { position: relative; display: grid; place-items: center; min-height: 96px; padding: var(--space-4); background: var(--a1); color: var(--ink); border-bottom: var(--border-base) solid var(--fg); }
  .w1 .work-art { background: var(--a2); } .w2 .work-art { background: var(--a3); } .w3 .work-art { background: var(--a1); } .w4 .work-art { background: var(--a2); }
  .work-art svg { width: 64px; transition: transform var(--dur-5) var(--spring); }
  .work:hover .work-art svg { transform: rotate(-8deg) scale(1.18); }
  .work-art .label { position: absolute; left: var(--space-4); top: var(--space-4); color: var(--ink); }
  .work-body { display: grid; gap: var(--space-3); align-content: start; padding: var(--space-5); }
  .work-name { font-family: var(--display); font-weight: 800; font-size: var(--text-h3); line-height: 1.1; }
  .work-proof { display: flex; flex-wrap: wrap; gap: var(--space-2) var(--space-6); }
  .work-proof div { display: flex; flex-direction: column-reverse; }
  .work-proof dd { font-family: var(--display); font-weight: 900; font-stretch: 115%; font-size: var(--text-h2); line-height: 1; }
  .work-proof dt { font-size: var(--text-small); color: var(--soft); }
  .work-links { display: flex; flex-wrap: wrap; gap: 0 var(--space-5); font-size: var(--text-small); font-weight: 700; }
  .work-links a { display: inline-flex; align-items: center; min-height: 44px; }
  @media (min-width: 620px) and (max-width: 959px) { .works { grid-template-columns: 1fr 1fr; } .w0 { grid-column: 1 / -1; } }
  @media (min-width: 620px) { .w0 .work-name { font-size: var(--text-h2); } .work-art { min-height: 132px; } .work-art svg { width: 92px; } .w0 .work-art svg { width: 150px; } }
  @media (min-width: 960px) {
    .works { grid-template-columns: repeat(6, 1fr); }
    .w0 { grid-column: span 4; grid-template: 1fr / minmax(0, 0.9fr) minmax(0, 1.1fr); }
    .w0 .work-art { border-bottom: 0; border-right: var(--border-base) solid var(--fg); }
    .w0 .work-art svg { width: 190px; } .w0 .work-body { align-content: center; padding: var(--space-8); }
    .w1, .w2, .w3, .w4 { grid-column: span 2; }
  }
</style>
