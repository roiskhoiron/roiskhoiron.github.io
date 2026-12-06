<script lang="ts">
  // Part navigation for a series: where you are, the other parts,
  // and the same part as a deck or a carousel.
  import { seriesOf, partLabel } from '../lib/series';
  export let slug: string;
  $: s = seriesOf(slug);
  $: at = s ? s.parts.find((p) => p.slug === slug) : undefined;
</script>

{#if s && at}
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
