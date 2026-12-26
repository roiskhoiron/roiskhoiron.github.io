<script lang="ts">
  // Part navigation for a series: where you are, the other parts,
  // and the same part as a deck or a carousel. A story of "Cerita Programmer" lists its
  // six carousels instead, plus its neighbours: that series is too long for one row of chips.
  import { seriesOf, partLabel } from '../lib/series';
  export let slug: string;
  $: s = seriesOf(slug);
  $: i = s ? s.parts.findIndex((p) => p.slug === slug) : -1;
  $: at = s?.parts[i];
  $: before = s?.parts[i - 1];
  $: after = s?.parts[i + 1];
</script>

{#if s && at?.cards}
  <nav class="series-nav" aria-label={s.name}>
    <p class="label">{s.name} · <a class="link tap" href="#decks/{slug}">versi deck</a> · carousel per bab:</p>
    <ol lang="id">
      {#each at.cards as c, n}
        <li><a href="#posts/{c.slug}"><span class="n">{n + 1}</span>{c.short}</a></li>
      {/each}
    </ol>
    {#if before || after}
      <p class="label">Cerita lain:
        {#if before}<a class="link tap" href="#blog/{before.slug}">← {before.short}</a>{/if}{#if before && after} · {/if}{#if after}<a class="link tap" href="#blog/{after.slug}">{after.short} →</a>{/if}</p>
    {/if}
  </nav>
{:else if s && at}
  <nav class="series-nav" aria-label={s.name}>
    <p class="label">{s.name} · {partLabel(s, at)} ·
      <a class="link tap" href="#decks/{slug}">versi deck</a> ·
      <a class="link tap" href="#posts/{slug}">versi carousel</a></p>
    <ol>
      {#each s.parts as p}
        <li><a href="#blog/{p.slug}" aria-current={p.slug === slug ? 'page' : undefined}><span class="n">{p.n}</span>{p.short}</a></li>
      {/each}
    </ol>
  </nav>
{/if}
