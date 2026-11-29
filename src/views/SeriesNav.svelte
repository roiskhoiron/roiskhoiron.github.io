<script lang="ts">
  // Part navigation for the digitalisation series: where you are, the other parts,
  // and the same part as a deck or a carousel.
  import { parts } from '../lib/packs/digitalisasi/meta';
  export let slug: string;
  $: at = parts.findIndex((p) => p.slug === slug);
</script>

{#if at >= 0}
  <nav class="series-nav" aria-label="Seri digitalisasi bisnis">
    <p class="label">Seri digitalisasi · Part {at + 1} dari {parts.length} ·
      <a class="link tap" href="#decks/{slug}">versi deck</a> ·
      <a class="link tap" href="#posts/{slug}">versi carousel</a></p>
    <ol>
      {#each parts as p, j}
        <li><a href="#blog/{p.slug}" aria-current={j === at ? 'page' : undefined}><span class="n">{j + 1}</span>{p.short}</a></li>
      {/each}
    </ol>
  </nav>
{/if}
