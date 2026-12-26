<script lang="ts">
  // The table of contents of one week: six chapters, each with its main article and five short companions.
  import type { PointEntry } from '../lib/points';
  export let entries: PointEntry[];
  export let slug: string;
  $: at = entries.find((e) => e.slug === slug);
  $: first = entries[0];
  $: last = entries.length > 1 && entries[entries.length - 1].ch === 0 ? entries[entries.length - 1] : undefined;
  $: chapters = [1, 2, 3, 4, 5, 6].map((ch) => entries.filter((e) => e.ch === ch)).filter((l) => l.length);
  $: n = entries.findIndex((e) => e.slug === slug) + 1;
</script>

{#if at}
  <nav class="week-nav" aria-label="Isi seri {first.title}" lang="id">
    <p class="label">{first.title} · artikel {n} dari {entries.length}</p>
    <a class="end" href="#blog/{first.slug}" aria-current={first.slug === slug ? 'page' : undefined}><span class="tag">Prolog</span> {first.title}</a>
    {#each chapters as list, i}
      <details open={list[0].ch === at.ch || (at.ch === 0 && i === 0)}>
        <summary><span class="n">{i + 1}</span><b>{list[0].title}</b></summary>
        <ol>
          {#each list as e}
            <li><a href="#blog/{e.slug}" aria-current={e.slug === slug ? 'page' : undefined}><span class="tag">{e.kind === 'Bab' ? 'Utama' : e.kind}</span> {e.title}</a></li>
          {/each}
        </ol>
      </details>
    {/each}
    {#if last}<a class="end" href="#blog/{last.slug}" aria-current={last.slug === slug ? 'page' : undefined}><span class="tag">Penutup</span> {last.title}</a>{/if}
  </nav>
{/if}

<style>
  .week-nav { display: grid; margin: var(--space-8) 0; border: var(--border-base) solid var(--fg); border-radius: var(--radius-card); background: var(--card); overflow: hidden; }
  .week-nav > .label { padding: var(--space-4) var(--space-4) var(--space-3); }
  summary, .week-nav a { display: flex; align-items: center; gap: var(--space-3); min-height: 48px; padding: var(--space-2) var(--space-4); }
  summary { cursor: pointer; }
  summary:focus-visible, .week-nav a:focus-visible { outline-offset: -5px; }
  .week-nav a[aria-current]:focus-visible { outline-color: var(--ink); }
  details, .end { border-top: var(--border-hair) solid var(--line); }
  .n { flex: none; min-width: 1.2em; font-family: var(--display); font-weight: 900; font-size: var(--text-h3); transition: transform var(--dur-3) var(--spring); }
  summary:hover .n { transform: rotate(-8deg) scale(1.15); }
  summary::after { content: '+'; margin-left: auto; font-weight: 800; transition: transform var(--dur-3) var(--spring); }
  details[open] summary::after { transform: rotate(45deg); }
  ol { padding-bottom: var(--space-3); }
  .week-nav a { font-size: var(--text-small); line-height: 1.35; }
  .week-nav a .tag { flex: none; min-width: 76px; text-align: center; }
  .week-nav a:hover { text-decoration: underline; }
  .week-nav a[aria-current] { background: var(--a1); color: var(--ink); font-weight: 700; }
  .week-nav a[aria-current] .tag { color: var(--ink); border-color: var(--ink); }
</style>
