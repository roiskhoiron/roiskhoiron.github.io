<script lang="ts">
  // The home page is an introduction that gets closer as you scroll:
  // what I solve → the missions → who I am → how I work → what I write → how to reach me.
  import { onMount, tick } from 'svelte';
  import PickBadge from './PickBadge.svelte';
  import SeriesStack from './SeriesStack.svelte';
  import Console from './Console.svelte';
  import Craft from './Craft.svelte';
  import Works from './Works.svelte';
  import DealtHand from './DealtHand.svelte';
  import { parts, SERIES } from '../lib/packs/digitalisasi/meta';
  import { SERIES as AI_SERIES, parts as aiParts } from '../lib/packs/engineer-ai/meta';
  import { weeks } from '../lib/points';
  import { journey, JOURNEY } from '../lib/series';
  import { videosData } from '../lib/data';
  import { allDecks, allPosts, allNotes, noteCount } from '../lib/content';
  import { kindRoute } from '../lib/feed';
  import { profile, experience, stats } from '../lib/profile';
  import { resume, clearResume } from '../lib/resume';
  import { split, countUp } from '../lib/fx';
  import { glideTo } from '../lib/scroll';

  const ticker = ['Product design', 'Product building', 'Product engineering', 'Product management', 'ngoding kuy!'];
  const minutes = (slug: string) => allNotes.find((n) => n.slug === slug)?.mins;

  let time = '', copied = false, copyTimer = 0;
  const clock = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' });
  onMount(() => {
    const tick = () => (time = clock.format(new Date()));
    tick();
    const t = setInterval(tick, 15000);
    return () => { clearInterval(t); clearTimeout(copyTimer); };
  });
  /** The link opens About; once that page is in place, land on the experience list itself. */
  function toExperience(e: MouseEvent) {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // opens in a new tab
    window.addEventListener('hashchange', () => tick().then(() => {
      const el = document.getElementById('experience');
      glideTo(el, -130, true); el?.focus({ preventScroll: true });
    }), { once: true });
  }
  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); } catch { location.href = `mailto:${profile.email}`; return; }
    copied = true; clearTimeout(copyTimer); copyTimer = window.setTimeout(() => (copied = false), 2500);
  }
</script>

<section class="hero">
  <div class="hero-copy">
    <p class="hello"><i>👋</i> {profile.name} · {profile.role} · {profile.base}</p>
    <h1 class="display hero-line" use:split>I help teams build the <span class="keep"><span class="hl">right app</span>,</span> then ship it.</h1>
    <p class="lead">Tell me what slows your team down. We'll work out what is worth building before anyone writes code.</p>
    <div class="hero-cta">
      <a class="btn btn-ink" href="{profile.whatsapp}?text={encodeURIComponent('Hi Khoiron, here is what slows my team down: ')}" target="_blank" rel="noopener">Tell me your problem on WhatsApp <span aria-hidden="true">↗</span></a>
      <a class="btn btn-line" href="#about" on:click={toExperience}>See my experience</a>
    </div>
    {#if $resume}
      <div class="resume">
        <a href="#{kindRoute[$resume.kind]}/{$resume.slug}">
          <span class="label pen">Continue</span>
          <b>{$resume.title}</b>
          {#if $resume.total > 1}<span class="small muted">{$resume.idx + 1}/{$resume.total}</span>{/if}
        </a>
        <button on:click={clearResume} aria-label="Dismiss">✕</button>
      </div>
    {/if}
    <dl class="hero-facts">
      <div><dt>years building apps</dt><dd>5+</dd></div>
      <div><dt>projects delivered</dt><dd>22+</dd></div>
      <div><dt>downloads on the largest app I worked on</dt><dd>100K+</dd></div>
    </dl>
    <p class="hero-ext">
      <a class="link" href={profile.links.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
      <a class="link" href={profile.links.github} target="_blank" rel="noopener">GitHub ↗</a>
      <a class="link" href={profile.links.youtube} target="_blank" rel="noopener">CodingSkuy on YouTube ↗</a>
    </p>
  </div>

  <div class="hero-art">
    <Console />
  </div>
</section>

<div class="marquee" aria-hidden="true">
  <div class="marquee-track">{#each [...ticker, ...ticker, ...ticker, ...ticker] as t}<span>{t} ✦</span>{/each}</div>
</div>

<section class="section" id="products" aria-labelledby="products-h">
  <div class="section-head"><span class="no">01</span><h2 class="h2" id="products-h">What each app is for.</h2></div>
  <Works />
  <p class="row shelf"><a class="btn btn-line" href={profile.links.projects} target="_blank" rel="noopener">More projects on LinkedIn ↗</a><a class="btn btn-line" href={profile.links.certifications} target="_blank" rel="noopener">Certificates on LinkedIn ↗</a></p>
</section>

<section class="section" id="who" aria-labelledby="who-h">
  <div class="section-head"><span class="no">02</span><h2 class="h2" id="who-h">So, who is Khoiron?</h2></div>
  <div class="two who">
    <div class="who-text">
      <p class="lead">I build mobile apps for a living, and I care about everything around them: why a product exists, how it feels, the systems behind it, and whether a team can keep it running.</p>
      <p class="muted">I also teach. CodingSkuy is where I share what I learn, in {noteCount} notes, {allDecks.length} decks and {videosData.length} videos.</p>
      <div class="row">
        <a class="btn btn-ink" href="#about">My full story <span aria-hidden="true">→</span></a>
        <a class="btn btn-line" href={profile.links.recommendations} target="_blank" rel="noopener">What colleagues say ↗</a>
      </div>
    </div>
    <div>
      {#each experience.slice(0, 3) as x}
        <article class="xp who-xp">
          <p class="label">{x.date}</p>
          <div><h3 class="h3">{x.role}</h3><p class="muted small">{x.company}</p></div>
        </article>
      {/each}
      <p class="who-more"><a class="link" href={profile.links.experience} target="_blank" rel="noopener">All experience on LinkedIn ↗</a></p>
    </div>
  </div>
  <div class="stats">
    {#each stats as s}
      <div><div class="n" use:countUp>{s.n}</div><p class="label who-stat"><a class="stat-link" href={s.href} target="_blank" rel="noopener">{s.label} ↗</a></p><p class="small muted note">{s.note}</p></div>
    {/each}
  </div>
</section>

<section class="section" id="craft" aria-labelledby="craft-h">
  <div class="section-head"><span class="no">03</span><h2 class="h2" id="craft-h">One product, four hats.</h2></div>
  <Craft />
</section>

<section class="section" id="writing" aria-labelledby="writing-h">
  <div class="section-head"><span class="no">04</span><h2 class="h2" id="writing-h">I write down what I learn.</h2></div>
  <div class="series">
    <div class="series-intro">
      <PickBadge />
      <h3 class="h2">{AI_SERIES}</h3>
      <p class="muted" lang="id">Kode makin murah, lalu apa? Prolog dan tiga part tentang mengendalikan coding agent, mengamankan hasilnya, dan membawanya ke masalah bisnis yang tepat.</p>
      <p><a class="btn btn-ink" href="#blog/{aiParts[0].slug}" lang="id">Mulai dari prolog</a></p>
    </div>
    <SeriesStack />
  </div>
  <div class="writing-block">
    <div class="chart-head"><PickBadge /><h3 class="h3" lang="id">{SERIES}</h3></div>
    <ol class="chart" lang="id">
      {#each parts as p, i}
        <li><a href="#blog/{p.slug}" data-cursor="read"><span class="chart-n" aria-hidden="true">{i + 1}</span><span class="chart-t"><b>{p.short}</b><small>{p.who}{minutes(p.slug) ? ` · ${minutes(p.slug)} menit` : ''}</small></span></a></li>
      {/each}
    </ol>
  </div>
  <div class="writing-block">
    <div class="chart-head"><h3 class="h3" lang="id">{JOURNEY}</h3><p class="muted" lang="id">Menulis kode baru sebagian dari pekerjaan. Empat seri untuk sisanya, masing-masing prolog dan tiga part.</p></div>
    <ol class="chart four" lang="id">
      {#each journey as s, i}
        <li><a href="#blog/{s.parts[0].slug}" data-cursor="read"><span class="chart-n" aria-hidden="true">{i + 1}</span><span class="chart-t"><b>{s.name.replace('Seri ', '')}</b><small>{s.parts.slice(1).map((p) => p.short).join(' · ')}</small></span></a></li>
      {/each}
    </ol>
    <h4 class="label deeper" lang="id">Lebih dalam, satu masalah satu minggu</h4>
    <ul class="weeks" lang="id">
      {#each weeks.slice(-8) as w}
        <li><a href="#blog/{w.notes[0].slug}" data-cursor="read"><b>{w.notes[0].title}</b><small>{w.total} artikel</small></a></li>
      {/each}
    </ul>
  </div>
  <div class="writing-block">
    <DealtHand />
    <p class="row shelf"><a class="btn btn-line" href="#blog">All {noteCount} notes</a><a class="btn btn-line" href="#decks">{allDecks.length} decks</a><a class="btn btn-line" href="#posts">{allPosts.length} carousels</a><a class="btn btn-line" href="#videos">{videosData.length} videos</a></p>
  </div>
</section>

<section class="section" id="hello" aria-labelledby="hello-h">
  <div class="section-head"><span class="no">05</span><h2 class="h2" id="hello-h">Your turn. Say hello.</h2></div>
  <div class="paths">
    <article class="path" data-cursor="write">
      <span class="big" aria-hidden="true">A</span>
      <p class="label">Build with me</p>
      <h3 class="h3"><a href="mailto:{profile.email}?subject={encodeURIComponent('Let’s build something')}"><span>You have a role or a problem to solve</span></a></h3>
      <p class="muted small">Tell me what you are trying to do and who it is for. A few lines are enough.</p>
      <span class="go">Email me</span>
    </article>
    <article class="path" data-cursor="fork">
      <span class="big" aria-hidden="true">B</span>
      <p class="label">Contribute</p>
      <h3 class="h3"><a href={profile.links.codingschool} target="_blank" rel="noopener"><span>Join CodingSchool, my open source project</span></a></h3>
      <p class="muted small">An AI mentor that teaches you through real projects instead of writing the code for you.</p>
      <span class="go">Open GitHub</span>
    </article>
    <article class="path" data-cursor="watch">
      <span class="big" aria-hidden="true">C</span>
      <p class="label">Learn together</p>
      <h3 class="h3"><a href={profile.links.youtube} target="_blank" rel="noopener"><span>Code along with CodingSkuy</span></a></h3>
      <p class="muted small">Live coding and short lessons in Bahasa Indonesia. Ngoding kuy!</p>
      <span class="go">Watch on YouTube</span>
    </article>
  </div>
  <div class="reach">
    <div class="reach-item"><p class="label">Email</p><p class="reach-main"><a class="link" href="mailto:{profile.email}">{profile.email}</a></p><button class="tab" on:click={copyEmail}>{copied ? 'Copied ✓' : 'Copy address'}</button><span class="sr" role="status">{copied ? 'Email address copied' : ''}</span></div>
    <div class="reach-item"><p class="label">WhatsApp</p><p class="reach-main"><a class="link" href={profile.whatsapp} target="_blank" rel="noopener">{profile.whatsappLabel}</a></p><p class="small muted">I usually reply within 24 hours.</p></div>
    <div class="reach-item"><p class="label">Yogyakarta, Indonesia</p><p class="reach-main">{#if time}It's {time} here{:else}{profile.tz}{/if}</p><p class="small muted">On-site, hybrid or remote.</p></div>
  </div>
</section>

<style>
  .hero-line { font-size: clamp(2.4rem, 5.6vw, 4.1rem); }
  .keep { white-space: nowrap; }
  .hero-art { min-width: 0; padding: var(--space-5) var(--space-3) var(--space-8); }
  .hero-facts { display: flex; flex-wrap: wrap; gap: var(--space-3) var(--space-6); }
  .hero-facts div { display: flex; align-items: center; flex-direction: row-reverse; gap: var(--space-2); }
  .hero-facts dd { font-family: var(--display); font-weight: 900; font-stretch: 115%; font-size: var(--text-h2); line-height: 1; }
  .hero-facts dt { max-width: 17ch; font-size: var(--text-small); line-height: 1.25; }
  .who { align-items: start; }
  .who-text { display: grid; gap: var(--space-5); }
  .who-xp { padding-block: var(--space-3); }
  @media (min-width: 760px) { .who-xp { grid-template-columns: 150px 1fr; } }
  .who-xp::before { top: 18px; }
  .who + .stats { margin-top: var(--space-10); }
  .who-stat { margin-top: var(--space-2); }
  .who-more { padding: var(--space-3) 0 0 26px; font-size: var(--text-small); font-weight: 700; }
  .who-more a { display: inline-block; padding-block: var(--space-2); }
  .writing-block { margin-top: var(--space-16); }
  .deeper { margin: var(--space-8) 0 var(--space-3); }
  .weeks { display: grid; gap: var(--space-3); grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); }
  .weeks a { display: grid; align-content: space-between; gap: var(--space-2); height: 100%; min-height: 72px; padding: var(--space-3) var(--space-4); border: var(--border-base) solid var(--fg); border-radius: var(--radius-lg); background: var(--card); color: var(--fg); transition: transform var(--dur-3) var(--spring); }
  .weeks a:hover { transform: translateY(-4px) rotate(-0.6deg); }
  .weeks small { font-size: var(--text-label); font-weight: 700; letter-spacing: 0.04em; }
  .chart-head { display: grid; gap: var(--space-3); margin-bottom: var(--space-5); }
  .chart { display: grid; }
  .chart a { display: flex; align-items: center; gap: var(--space-4); min-height: 72px; padding: var(--space-2) 0; border-top: var(--border-base) solid var(--fg); transition: translate var(--dur-3) var(--spring); }
  .chart a:hover { translate: 6px 0; }
  .chart-n { flex: 0 0 auto; min-width: 1.1em; font-family: var(--display); font-weight: 900; font-stretch: 75%; font-size: var(--text-h1); line-height: 1; transition: transform var(--dur-4) var(--spring); }
  .chart a:hover .chart-n { transform: rotate(-8deg) scale(1.12); }
  .chart b { display: block; font-family: var(--display); font-weight: 750; font-size: var(--text-h3); line-height: 1.15; }
  .chart small { display: block; margin-top: var(--space-1); font-size: var(--text-small); color: var(--soft); }
  @media (min-width: 900px) {
    .chart { grid-template-columns: repeat(5, 1fr); gap: var(--space-5); }
    .chart.four { grid-template-columns: repeat(4, 1fr); }
    .chart a { flex-direction: column; align-items: flex-start; gap: var(--space-3); height: 100%; padding-top: var(--space-4); }
    .chart a:hover { translate: 0 -6px; }
    .chart-n { font-size: var(--text-display); }
  }
  .shelf { justify-content: center; margin-top: var(--space-6); }
  .reach { display: grid; gap: var(--space-5); margin-top: var(--space-8); }
  .reach-item { display: grid; gap: var(--space-2); justify-items: start; align-content: start; padding-top: var(--space-4); border-top: var(--border-base) solid var(--fg); }
  .reach-main { font-family: var(--display); font-weight: 750; font-size: var(--text-h3); line-height: 1.3; overflow-wrap: anywhere; }
  @media (min-width: 800px) { .reach { grid-template-columns: repeat(3, 1fr); } }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
</style>
