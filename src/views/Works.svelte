<script lang="ts">
  // Products told as missions: the business need first, then what changed, the proof, and my part.
  // An owner can stop after two lines; a recruiter keeps reading. Steps without a fact are left out.
  import { products, missions } from '../lib/profile';
</script>

<ul class="works">
  {#each products as p, i}
    <li class="work w{i}" class:mission={p.need} id="work-{i}" tabindex="-1">
      <div class="work-art"><img src="/apps/{p.icon}.webp" alt="" width="384" height="384" loading="lazy" decoding="async" /><span class="label">{p.need ? `Mission ${i + 1}/${missions.length}` : p.kind}</span></div>
      <div class="work-body">
        <h3 class="work-name">{#if p.need}<small>{p.name}<span class="sr">:</span></small> {p.need}{:else}{p.name}{/if}</h3>
        <dl class="steps">
          {#if p.need}<div><dt>What people can do now</dt><dd>{p.now}</dd></div>{:else}<div><dt>What it does</dt><dd>{p.text}</dd></div>{/if}
          {#if p.proof.length}<div><dt>The proof</dt><dd class="work-proof">{#each p.proof as [n, l]}<span><b>{n}</b> {l}</span>{/each}</dd></div>{/if}
          {#if p.part}<div class="mine"><dt>My part</dt><dd>{p.part}</dd></div>{/if}
        </dl>
        <div class="work-foot">
          <p class="small muted">By {p.by}{p.note ? ` · ${p.note}` : ''}</p>
          {#if p.links.length}<p class="work-links">{#each p.links as [t, href]}<a {href} target="_blank" rel="noopener" aria-label="{p.name} on {t}"><span class="link">{t} ↗</span></a>{/each}</p>{/if}
        </div>
      </div>
    </li>
  {/each}
</ul>

<style>
  .works { display: grid; gap: var(--space-5); }
  .work { display: grid; grid-template-rows: auto 1fr; border: var(--border-base) solid var(--fg); border-radius: var(--radius-card); background: var(--card); overflow: hidden; }
  .work-art { position: relative; display: grid; place-items: center; min-height: 120px; padding: var(--space-10) var(--space-4) var(--space-4); background: var(--a1); color: var(--ink); border-bottom: var(--border-base) solid var(--fg); }
  .w1 .work-art { background: var(--a2); } .w2 .work-art { background: var(--a3); } .w3 .work-art { background: var(--a1); } .w4 .work-art { background: var(--a2); } .w5 .work-art { background: var(--a3); } .w6 .work-art { background: var(--a1); }
  .work-art img { width: 80px; height: auto; border: var(--border-base) solid var(--ink); border-radius: var(--radius-lg); box-shadow: var(--lift-2) var(--ink); transition: transform var(--dur-5) var(--spring); }
  .work:hover .work-art img { transform: rotate(-6deg) scale(1.1); }
  .work-art .label { position: absolute; left: var(--space-4); top: var(--space-4); color: var(--ink); }
  .work-body { display: grid; grid-template-rows: auto 1fr auto; gap: var(--space-4); padding: var(--space-5); }
  .work-name { font-family: var(--display); font-weight: 800; font-size: var(--text-h3); line-height: 1.15; }
  .work-name small { display: block; margin-bottom: var(--space-2); font-family: var(--sans); font-size: var(--text-small); font-weight: 700; color: var(--soft); }
  .steps { display: grid; gap: var(--space-4); align-content: start; }
  .steps dt { margin-bottom: var(--space-1); font-size: var(--text-small); font-weight: 700; color: var(--soft); }
  .steps dd { line-height: 1.5; }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .mine { padding: var(--space-3) var(--space-4); border-radius: var(--radius-md); background: var(--a3); color: var(--ink); }
  .steps .mine dt { color: var(--ink); }
  .work-proof { display: flex; flex-wrap: wrap; gap: var(--space-2) var(--space-6); }
  .work-proof span { font-size: var(--text-small); }
  .work-proof b { display: block; font-family: var(--display); font-weight: 900; font-stretch: 115%; font-size: var(--text-h2); line-height: 1.05; }
  .work-links { display: flex; flex-wrap: wrap; gap: 0 var(--space-5); font-size: var(--text-small); font-weight: 700; }
  .work-links a { display: inline-flex; align-items: center; min-height: 44px; }
  @media (min-width: 620px) { .work-art { min-height: 152px; } .work-art img { width: 104px; } }
  @media (min-width: 620px) and (max-width: 959px) { .works { grid-template-columns: 1fr 1fr; } .w0 { grid-column: 1 / -1; } }
  @media (min-width: 960px) {
    .works { grid-template-columns: repeat(6, 1fr); }
    .w0 { grid-column: 1 / -1; grid-template: 1fr / minmax(0, 0.8fr) minmax(0, 2fr); }
    .w0 .work-art { border-bottom: 0; border-right: var(--border-base) solid var(--fg); }
    .w0 .work-art img { width: 200px; border-radius: var(--radius-stage); }
    .w0 .work-body { gap: var(--space-6); padding: var(--space-8); } .w0 .work-name { max-width: 22ch; font-size: var(--text-h2); line-height: 1.1; }
    .w0 .steps { grid-auto-flow: column; grid-auto-columns: 1fr; gap: var(--space-8); }
    /* five missions: one lead, then two by two; the two small cards close the grid */
    .work:not(.w0) { grid-column: span 3; }
    .w5, .w6 { grid-template: 1fr / 170px minmax(0, 1fr); }
    .w5 .work-art, .w6 .work-art { border-bottom: 0; border-right: var(--border-base) solid var(--fg); } .w5 .work-art img, .w6 .work-art img { width: 88px; }
  }
</style>
