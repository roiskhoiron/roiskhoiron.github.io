<script lang="ts">
  import ShareButton from './ShareButton.svelte';
  import HighlightShare from './HighlightShare.svelte';
  import { blockShare } from '../lib/block-share';
  import SeriesNav from './SeriesNav.svelte';
  import SeriesBoard from './SeriesBoard.svelte';
  import { parts } from '../lib/packs/digitalisasi/meta';
  import { allNotes, loadNote } from '../lib/content';
  import { isPoint, weekOf, nextWeek, type PointEntry } from '../lib/points';
  import WeekNav from './WeekNav.svelte';
  import { listHash } from '../lib/router';
  import type { Full } from '../lib/blog-html';
  import { fmtDate } from '../lib/feed';
  import { saveResume } from '../lib/resume';
  export let slug: string;

  const sorted = allNotes;
  // an article inside a week finds its title, and its neighbours, in the week's index
  let week: PointEntry[] = [];
  let missing = false;
  $: { const want = slug; missing = false; if (isPoint(want)) weekOf(want).then((w) => { if (want === slug) { week = w; missing = !w.some((e) => e.slug === want); } }); else week = []; }
  $: list = week.some((e) => e.slug === slug) ? [...week].reverse() : sorted;
  $: i = list.findIndex((b) => b.slug === slug);
  $: post = list[i];
  $: if (post && isPoint(slug)) document.title = `${post.title} — khoirlabs`;
  // bodies of pack notes arrive on demand
  let full: Full | undefined;
  let ready = false;
  $: { const want = slug; ready = false; loadNote(want).then((f) => { if (want === slug) { full = f; ready = true; } }); }
  $: newer = list[i - 1] ?? (week.length ? nextWeek(slug) : undefined);
  $: older = list[i + 1];
  $: if (post) saveResume({ kind: 'blog', slug, title: post.title, idx: 0, total: 1 });
  let prose: HTMLElement;
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
</script>

{#if post}
  <p style="margin-bottom:24px"><a class="link mono" href="#{listHash('blog')}">← All notes</a></p>
  <div class="article">
    <article>
      <header class="page-head">
        <p class="label">{fmtDate(post.date)} · {post.mins} min read · by Khoiron Rois</p>
        <h1 class="h1">{post.title}</h1>
        <p class="lead">{post.excerpt}</p>
        <div class="row" style="gap:6px">{#each post.tags as t}<span class="tag">{t}</span>{/each}</div>
        <div><ShareButton variant="pill" item={{ section: 'blog', slug, title: post.title, text: post.excerpt, tags: post.tags }} /></div>
      </header>
      <SeriesNav {slug} />
      {#if slug === parts[0].slug}<div class="article-board"><SeriesBoard cta={false} /></div>{/if}
      <div class="prose" bind:this={prose} use:blockShare={{ section: 'blog', slug, title: post.title, text: post.excerpt, tags: post.tags }}>
        {#if !ready}
          <div class="slide-wait" role="status" aria-label="Memuat"><i></i><i></i><i></i></div>
        {:else if full}
          {#each full.sections as s}
            <section id={s.id}><h2>{s.title}</h2>{@html s.body}</section>
          {/each}
        {:else}
          <p class="muted">The full write-up for this note is not published yet.</p>
        {/if}
      </div>
      {#if ready && full}<HighlightShare root={prose} item={{ section: 'blog', slug, title: post.title, text: post.excerpt, tags: post.tags }} />{/if}
      {#if ready}
        <aside class="share-cta">
          <p><b>Bermanfaat?</b> Kirim ke teman yang sedang belajar hal yang sama. Atau blok kalimat favoritmu untuk dibagikan sebagai kutipan.</p>
          <ShareButton variant="pill" item={{ section: 'blog', slug, title: post.title, text: post.excerpt, tags: post.tags }} />
        </aside>
      {/if}
      <SeriesNav {slug} />
      {#if week.length}<WeekNav entries={week} {slug} />{/if}
      <nav class="pager" aria-label="More notes">
        {#if older}<a href="#blog/{older.slug}"><span class="label">{week.length ? '← Sebelumnya' : '← Older'}</span><b>{older.title}</b></a>{/if}
        {#if newer}<a href="#blog/{newer.slug}"><span class="label">{week.length ? 'Berikutnya →' : 'Newer →'}</span><b>{newer.title}</b></a>{/if}
      </nav>
    </article>
    {#if full}
      <nav class="toc" aria-label="On this page" data-lenis-prevent>
        <p class="label">On this page</p>
        {#each full.sections as s}<a href="#blog/{slug}" on:click|preventDefault={() => jump(s.id)}>{s.title}</a>{/each}
      </nav>
    {/if}
  </div>
{:else if missing}
  <p class="muted">Artikel ini tidak ditemukan. <a class="link" href="#blog">Lihat semua artikel</a></p>
{/if}
