<script lang="ts">
  // Products as a small bento: the first one leads, the last one closes the grid at full width.
  import { products } from '../lib/profile';
</script>

<ul class="works">
  {#each products as p, i}
    <li class="work w{i}" id="work-{i}" tabindex="-1">
      <div class="work-art"><img src="/apps/{p.icon}.webp" alt="" width="384" height="384" loading="lazy" decoding="async" /><span class="label">{p.kind}</span></div>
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
  .work-art { position: relative; display: grid; place-items: center; min-height: 120px; padding: var(--space-4); background: var(--a1); color: var(--ink); border-bottom: var(--border-base) solid var(--fg); }
  .w1 .work-art { background: var(--a2); } .w2 .work-art { background: var(--a3); } .w3 .work-art { background: var(--a1); } .w4 .work-art { background: var(--a2); } .w5 .work-art { background: var(--a3); }
  .work-art img { width: 80px; height: auto; border: var(--border-base) solid var(--ink); border-radius: var(--radius-lg); box-shadow: var(--lift-2) var(--ink); transition: transform var(--dur-5) var(--spring); }
  .work:hover .work-art img { transform: rotate(-6deg) scale(1.1); }
  .work-art .label { position: absolute; left: var(--space-4); top: var(--space-4); color: var(--ink); }
  .work-body { display: grid; gap: var(--space-3); align-content: start; padding: var(--space-5); }
  .work-name { font-family: var(--display); font-weight: 800; font-size: var(--text-h3); line-height: 1.1; }
  .work-proof { display: flex; flex-wrap: wrap; gap: var(--space-2) var(--space-6); }
  .work-proof div { display: flex; flex-direction: column-reverse; }
  .work-proof dd { font-family: var(--display); font-weight: 900; font-stretch: 115%; font-size: var(--text-h2); line-height: 1; }
  .work-proof dt { font-size: var(--text-small); color: var(--soft); }
  .work-links { display: flex; flex-wrap: wrap; gap: 0 var(--space-5); font-size: var(--text-small); font-weight: 700; }
  .work-links a { display: inline-flex; align-items: center; min-height: 44px; }
  @media (min-width: 620px) and (max-width: 959px) { .works { grid-template-columns: 1fr 1fr; } .w0, .w5 { grid-column: 1 / -1; } }
  @media (min-width: 620px) { .w0 .work-name, .w5 .work-name { font-size: var(--text-h2); } .work-art { min-height: 152px; } .work-art img { width: 104px; } .w0 .work-art img { width: 160px; border-radius: var(--radius-stage); } }
  @media (min-width: 960px) {
    .works { grid-template-columns: repeat(6, 1fr); }
    .w0 { grid-column: span 4; grid-template: 1fr / minmax(0, 0.9fr) minmax(0, 1.1fr); }
    .w0 .work-art { border-bottom: 0; border-right: var(--border-base) solid var(--fg); }
    .w0 .work-art img { width: 200px; } .w0 .work-body { align-content: center; padding: var(--space-8); }
    .w1, .w2, .w3, .w4 { grid-column: span 2; }
    .w5 { grid-column: 1 / -1; grid-template: 1fr / minmax(0, 1fr) minmax(0, 2fr); } .w5 .work-art { border-bottom: 0; border-right: var(--border-base) solid var(--fg); }
    .w5 .work-art img { width: 160px; border-radius: var(--radius-stage); } .w5 .work-body { padding: var(--space-8); }
  }
</style>
