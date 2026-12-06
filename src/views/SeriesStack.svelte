<script lang="ts">
  // Engineer-ai only (styles colour four layers). The series drawn as a building: the prologue is the ground,
  // each part a layer resting on the one below. DOM order is reading order (ground first);
  // the column is reversed only visually, so screen readers and Tab follow the series.
  import { parts } from '../lib/packs/engineer-ai/meta';
</script>

<div class="climb">
  <p class="climb-hint label" aria-hidden="true">Baca dari bawah ↑</p>
  <ol class="climb-list">
    {#each parts as p}
      <li class="climb-layer" class:ground={p.n === 'P'}>
        <a class="climb-main" href="#blog/{p.slug}">
          <span class="n">{p.n}</span>
          <span class="climb-text"><small>{p.who}</small><b>{p.short}</b><span>{p.pitch}</span></span>
        </a>
        <span class="climb-alt"><a class="link" href="#decks/{p.slug}">Deck</a><a class="link" href="#posts/{p.slug}">Carousel</a></span>
      </li>
    {/each}
  </ol>
</div>
