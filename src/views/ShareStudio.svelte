<script lang="ts">
  // Branded posting: a ready-made image and caption per platform, shown inside a
  // mock of that platform so the reader sees the post before publishing it.
  import { onDestroy, tick } from 'svelte';
  import ReelPlayer from './ReelPlayer.svelte';
  import { buildReel, exportReel, videoCodec, type Reel } from '../lib/reel';
  import { platforms, caption, postUrl, xLength, copy, shareUrl, type ShareItem, type Platform } from '../lib/share';
  import { render as drawPoster, renderBlock, blockRoom, toBlob, LAYOUTS, type Layout } from '../lib/poster';
  import { snap } from '../lib/snap';
  import { PALETTES, paletteFor } from '../lib/palettes';
  import { confetti } from '../lib/fx';
  import avatar from '../assets/portrait-400.webp';

  export let item: ShareItem;

  // a tall block reads best on a tall format
  let platform: Platform = item.block ? 'igstory' : 'linkedin';
  let pal = Math.max(0, PALETTES.indexOf(paletteFor(item.section + '/' + item.slug)));
  let layout: Layout = item.quote ? 'kutipan' : 'kartu'; // a highlight opens as a quote card
  const texts: Partial<Record<Platform, string>> = {};
  $: conf = platforms.find((p) => p.id === platform)!;
  $: story = conf.format === 'story';
  $: video = conf.format === 'video';
  // the image behind a video post is a 9:16 poster, offered where the video can't be made
  $: fmt = (conf.format === 'video' ? 'story' : conf.format) as 'story' | 'post' | 'card';
  $: if (texts[platform] === undefined) texts[platform] = caption(item, platform);
  $: text = texts[platform] ?? '';
  $: count = platform === 'x' ? xLength(text) : [...text].length;
  $: over = conf.limit ? count > conf.limit : false;
  const link = shareUrl(item);
  const host = new URL(link).host;

  // the image is redrawn whenever the format, layout or colours change
  let img = '', blob: Blob | null = null, busy = true, token = 0;
  // block posts: one snapshot of the block per palette; `small` when it had to shrink a lot
  const shots: Record<string, Promise<HTMLCanvasElement> | undefined> = {};
  let small = false, failed = false;
  $: draw(fmt, pal, layout);
  async function draw(format: 'story' | 'post' | 'card', pi: number, lay: Layout) {
    const my = ++token; busy = true;
    const pi_ = { section: item.section, title: item.title, text: item.text, tag: item.tags?.[0], quote: item.quote };
    let cv: HTMLCanvasElement, b: Blob;
    if (item.block) {
      const key = `${pi}-${format}`;
      // keep only this palette's snapshots: each one is a large bitmap
      for (const k in shots) if (!k.startsWith(`${pi}-`)) { shots[k]?.then((c) => { c.width = 0; }).catch(() => {}); delete shots[k]; }
      shots[key] ??= snap(item.block, PALETTES[pi], { ...blockRoom(format).room, tall: format !== 'card' });
      try {
        const shot = await shots[key]!;
        cv = await renderBlock(pi_, shot, shot.width / Number(shot.dataset.cssw), PALETTES[pi], format);
        b = await toBlob(cv); failed = false;
      } catch {
        delete shots[key]; failed = true;
        cv = await drawPoster(pi_, PALETTES[pi], format, lay); b = await toBlob(cv);
      }
      small = !failed && cv.dataset.small === '1';
    } else { cv = await drawPoster(pi_, PALETTES[pi], format, lay); b = await toBlob(cv); }
    if (my !== token) return;
    if (img) URL.revokeObjectURL(img);
    blob = b; img = URL.createObjectURL(b); busy = false;
  }
  onDestroy(() => { token++; if (img) URL.revokeObjectURL(img); dropClip(); });

  // ── video (FB Reels, TikTok): both use the same clip ──
  let reel: Reel | null = null, reelKey = '', ready = false, canVideo: boolean | null = null, videoError = '';
  let clip: { blob: Blob; url: string } | null = null, progress = -1, job: AbortController | null = null;
  $: if (video) prepare(pal);
  async function prepare(pi: number) {
    // only a block's snapshot depends on the colours
    const key = item.block ? `block-${pi}` : 'text';
    if (canVideo === null) videoCodec().then((c) => (canVideo = !!c));
    if (reelKey === key) return;
    reelKey = key;
    ready = false;
    let shot: HTMLCanvasElement | undefined;
    if (item.block) {
      const src = await (shots[`${pi}-story`] ??= snap(item.block, PALETTES[pi], { ...blockRoom('story').room, tall: true })).catch(() => undefined);
      // the reel keeps its own copy: draw() empties the shared snapshot when the colours change
      if (src?.width) { shot = Object.assign(document.createElement('canvas'), { width: src.width, height: src.height }); shot.getContext('2d')!.drawImage(src, 0, 0); }
    }
    const r = await buildReel(item, shot);
    if (reelKey === key) { reel = r; ready = true; }
  }
  // new colours need a new clip
  let clipPal = -1;
  $: if (pal !== clipPal) { clipPal = pal; dropClip(); }
  function dropClip() { job?.abort(); job = null; progress = -1; if (clip) URL.revokeObjectURL(clip.url); clip = null; videoError = ''; }
  function cancel() { dropClip(); status = 'Dibatalkan'; keepFocus(); }
  // the button that was pressed is replaced: hand focus to its successor
  let acts: HTMLElement;
  async function keepFocus() {
    await tick();
    if (document.activeElement === document.body) (acts?.querySelector<HTMLElement>('.st-go') ?? acts?.querySelector<HTMLElement>('.st-cancel'))?.focus({ preventScroll: true });
  }
  async function makeVideo() {
    if (!reel || !ready || job) return;
    const my = (job = new AbortController());
    videoError = ''; progress = 0; status = 'Membuat video'; keepFocus();
    try {
      const b = await exportReel(reel, PALETTES[pal], (k) => { if (job === my) progress = k; }, my.signal);
      if (job !== my) return;
      clip = { blob: b, url: URL.createObjectURL(b) }; status = 'Video siap';
    } catch (e) {
      if (job !== my) return;
      status = '';
      if ((e as Error).name !== 'AbortError') videoError = 'Video belum berhasil dibuat di browser ini. Coba lagi, atau unduh gambarnya saja.';
    }
    job = null; progress = -1; keepFocus();
  }
  const clipName = () => `khoirlabs-${item.slug}${item.quote ? '-kutipan' : ''}${item.block ? '-blok' : ''}.mp4`;
  const mb = (n: number) => (n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 });
  $: app = platform === 'tiktok' ? 'TikTok' : 'Facebook';
  // the phone's share sheet lists Facebook and TikTok; a computer's does not
  const onPhone = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches;
  const canShareClip = onPhone && (() => {
    try { return !!navigator.canShare?.({ files: [new File(['x'], 'x.mp4', { type: 'video/mp4' })] }); } catch { return false; }
  })();
  const save = (href: string, name: string) => { const a = Object.assign(document.createElement('a'), { href, download: name }); document.body.append(a); a.click(); a.remove(); };
  /** Phone: hand the file to the app, with the caption on the clipboard. */
  async function shareFile(file: File) {
    const copied = copy(text); // started, not awaited, so the tap still counts for the share sheet
    const data: ShareData = { files: [file] };
    // Android can hand the caption over with the file; an app that ignores it still has the clipboard.
    // Not on iOS, where a second item can hide "Save Video" and some apps from the sheet.
    if (platform === 'tiktok' && !isIOS) data.text = text;
    try { await navigator.share(data); } catch {}
    if (await copied) say('Caption tersalin, tempel di ' + app);
  }
  const shareClip = () => clip && shareFile(new File([clip.blob], clipName(), { type: 'video/mp4' }));
  // The receiving app decides which editor opens, and a website can't change that. TikTok asks (Video, then
  // Next, is a profile post), but Facebook may reopen the editor used last. So on a phone its story and reel
  // start inside the app: save the file, copy the text, open the app. The share sheet stays as a second way.
  const guided: Platform[] = ['fbreels', 'fbstory'];
  const isIOS = typeof navigator !== 'undefined' && (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
  $: postGuide = onPhone && (guided.includes(platform) || (platform === 'tiktok' && !canShareClip));
  $: tiktokShare = platform === 'tiktok' && canShareClip;
  // "saved" holds for one platform and one file: new colours or another platform start over
  let savedKey = '';
  $: fileKey = `${platform} ${video ? clip?.url : img}`;
  $: saved = savedKey === fileKey;
  async function saveForPost(e: MouseEvent) {
    if (saved) {
      copy(video ? text : link); // again: the caption may have been edited since
      window.open(platform === 'tiktok' ? 'https://www.tiktok.com/' : 'https://www.facebook.com/', '_blank', 'noopener'); return;
    }
    const file = video ? clip && new File([clip.blob], clipName(), { type: 'video/mp4' }) : blob && asFile();
    if (!file) return;
    const key = fileKey, thing = video ? 'Video' : 'Gambar', words = video ? 'caption dan hashtag' : 'link stiker';
    const copied = copy(video ? text : link);
    if (isIOS && (video ? canShareClip : canShareFile)) { // a download lands in Files there; the share sheet can save to Photos
      try { await navigator.share({ files: [file] }); } catch { return; }
    } else save(video ? clip!.url : img, file.name);
    savedKey = key; burst(e);
    // on iOS the page can't tell whether "save" was the choice made in the share sheet
    const done = isIOS ? '' : `${thing} tersimpan. `;
    say(done + ((await copied) ? `${words[0].toUpperCase() + words.slice(1)} tersalin` : `Salin ${words} dengan tombol di bawah`));
  }
  function downloadClip(e: MouseEvent) { if (clip) { save(clip.url, clipName()); say('Video diunduh'); burst(e); } }
  /** Computer: download the file, copy the caption, open the upload page. */
  async function openWith(e: MouseEvent, href: string, name: string, what: string) {
    save(href, name);
    const ok = await copy(text);
    say(ok ? `${what} diunduh, caption tersalin` : `${what} diunduh`); burst(e);
    window.open(postUrl(item, platform, text), '_blank', 'noopener');
  }

  const fileName = () => `khoirlabs-${item.slug}${item.quote ? '-kutipan' : ''}${item.block ? '-blok' : ''}-${fmt}${item.block ? '' : '-' + layout}.png`;
  const asFile = () => new File([blob!], fileName(), { type: 'image/png' });
  const canShareFile = typeof navigator !== 'undefined' && !!navigator.canShare && (() => {
    try { return navigator.canShare({ files: [new File(['x'], 'x.png', { type: 'image/png' })] }); } catch { return false; }
  })();

  let note = '';
  let noteTimer: ReturnType<typeof setTimeout>;
  const say = (m: string) => { note = m; clearTimeout(noteTimer); noteTimer = setTimeout(() => (note = ''), 2600); };
  const burst = (e: MouseEvent) => confetti(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2, 18);

  async function copyCaption(e: MouseEvent) { if (await copy(text)) { say('Caption tersalin'); burst(e); } }
  async function copyLink(e: MouseEvent) { if (await copy(link)) { say('Link tersalin, tempel di stiker Link'); burst(e); } }
  function download(e: MouseEvent) {
    if (!blob) return;
    save(img, fileName());
    say('Gambar diunduh'); burst(e);
  }
  async function shareImage() {
    if (!blob) return;
    try { await navigator.share({ files: [asFile()] }); } catch {}
  }
  async function publish(e: MouseEvent) {
    // LinkedIn's share link only takes a URL, so the caption travels on the clipboard
    if (platform === 'linkedin' && (await copy(text))) { say('Caption tersalin, tempel di kotak posting LinkedIn'); burst(e); }
    window.open(postUrl(item, platform, text), '_blank', 'noopener');
  }
  const palName = () => PALETTES[pal].name;
  // announced only for actions that don't move focus (the radios speak for themselves)
  let status = '';
  function nextPal() { pal = (pal + 1) % PALETTES.length; status = `Warna: ${palName()}`; }
  // layout picker: a radio group with arrow keys and one tab stop
  let layBtns: HTMLButtonElement[] = [];
  function layKey(e: KeyboardEvent, i: number) {
    const n = LAYOUTS.length;
    const j = e.key === 'Home' ? 0 : e.key === 'End' ? n - 1
      : e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i + 1) % n
      : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i - 1 + n) % n : -1;
    if (j < 0) return;
    e.preventDefault();
    layout = LAYOUTS[j].id; layBtns[j]?.focus();
  }
  function shuffle() {
    if (!item.block && !video) { const others = LAYOUTS.filter((l) => l.id !== layout); layout = others[Math.floor(Math.random() * others.length)].id; }
    pal = (pal + 1 + Math.floor(Math.random() * (PALETTES.length - 1))) % PALETTES.length;
    status = item.block || video ? `Warna: ${palName()}` : `${LAYOUTS.find((l) => l.id === layout)?.label} · ${palName()}`;
  }
</script>

<div class="studio">
  <div class="st-platforms" role="tablist" aria-label="Platform">
    {#each platforms as p}
      <button role="tab" class="st-chip" aria-selected={platform === p.id} on:click={() => (platform = p.id)}>{p.label}</button>
    {/each}
  </div>

  <div class="st-body">
    <!-- the preview widget -->
    <div class="st-preview" aria-label="Pratinjau {conf.label}">
      {#if story}
        <div class="mk-phone" class:loading={busy}>
          {#if img}<img class="mk-story" src={img} alt="Gambar story" />{/if}
          <div class="mk-bars"><i class="on"></i><i></i><i></i></div>
          <div class="mk-who"><img src={avatar} alt="" /><b>{platform === 'igstory' ? 'codingskuy_' : 'Khoiron Rois'}</b><span>1 dtk</span></div>
          <div class="mk-sticker" title="Tambahkan stiker Link dengan alamat ini">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>
            {host.toUpperCase()}
          </div>
          <div class="mk-reply"><span>Kirim pesan</span></div>
        </div>
      {:else if video}
        <div class="mk-phone" class:loading={!reel}>
          {#if reel}<ReelPlayer {reel} palette={PALETTES[pal]} hold={progress >= 0} label="Pratinjau video: {reel.scenes.map((s) => s.title).join('. ')}" />{/if}
          <div class="mk-side" aria-hidden="true">
            {#each ['M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z', 'M4 5h16v11H11l-4 4v-4H4z', 'M13 5l7 6-7 6v-4c-5 0-7 2-9 5 0-6 3-9 9-9z'] as d}<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path {d} /></svg>{/each}
          </div>
          <div class="mk-cap" aria-hidden="true"><b>Khoiron Rois</b><span>{text}</span></div>
        </div>
      {:else}
        <article class="mk-post mk-{platform}">
          <header class="mk-head">
            <img src={avatar} alt="" />
            <div>
              <b>{platform === 'threads' ? 'codingskuy_' : 'Khoiron Rois'}</b>
              <span>{platform === 'linkedin' ? 'Product Engineer · Baru saja' : platform === 'x' ? 'sekarang' : '1 mnt'}</span>
            </div>
          </header>
          <p class="mk-text" class:clamp={platform === 'linkedin' || platform === 'fbpost'}>{text}</p>
          <div class="mk-card" class:loading={busy}>
            {#if img}<img src={img} alt={platform === 'fbpost' ? 'Gambar posting' : 'Pratinjau tautan'} />{/if}
            {#if platform === 'x'}<span class="mk-domain">{host}</span>
            {:else if platform !== 'fbpost'}<div class="mk-meta"><b>{item.title}</b><span>{host}</span></div>{/if}
          </div>
          <div class="mk-actions" aria-hidden="true">
            {#if platform === 'linkedin'}<span>Suka</span><span>Komentar</span><span>Posting ulang</span><span>Kirim</span>
            {:else if platform === 'fbpost'}<span>Suka</span><span>Komentari</span><span>Bagikan</span>
            {:else}<span>Balas</span><span>Repost</span><span>Suka</span><span>Bagikan</span>{/if}
          </div>
        </article>
      {/if}
      {#if item.block && !video}
        <p class="st-blocknote">{failed ? 'Kotak ini belum bisa dijadikan gambar di browser ini, jadi dipakai kartu judul biasa.' : item.blockNote ? item.blockNote : small ? 'Kotaknya cukup tinggi, jadi tulisannya mengecil di format ini. Format Story paling terbaca.' : 'Layout mengikuti bentuk kotaknya. Ganti warnanya di bawah.'}</p>
      {:else if video}
        <p class="st-blocknote">{item.block && failed ? 'Kotak ini belum bisa dijadikan gambar di browser ini, jadi videonya hanya berisi judul' : item.block ? 'Kotak yang tinggi bergulir pelan' : 'Naskahnya diambil dari isi konten'}{reel ? `, ${Math.round(reel.dur)} detik` : ''}. Tanpa suara: tambahkan musik di {app}.</p>
      {:else}
      <div class="st-layouts" role="radiogroup" aria-label="Layout gambar">
        {#each LAYOUTS as l, i}
          <button role="radio" class="st-lay lay-{l.id}" aria-checked={layout === l.id} tabindex={layout === l.id ? 0 : -1} bind:this={layBtns[i]} on:click={() => (layout = l.id)} on:keydown={(e) => layKey(e, i)}><i aria-hidden="true"></i>{l.label}</button>
        {/each}
      </div>
      {/if}
      <div class="st-tools">
        <button class="st-remix" on:click={nextPal} title="Ganti warna gambar">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 12a8 8 0 0 1 13.7-5.7L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.7L4 15.5M4 20v-4.5h4.5" /></svg>
          Warna: {palName()}
        </button>
        <button class="st-shuffle" on:click={shuffle} title={item.block || video ? "Acak warna" : "Acak layout dan warna"}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="9" cy="9" r="1.3" fill="currentColor" /><circle cx="15" cy="15" r="1.3" fill="currentColor" /><circle cx="15" cy="9" r="1.3" fill="currentColor" /><circle cx="9" cy="15" r="1.3" fill="currentColor" /></svg>Acak</button>
      </div>
      <p class="st-combo" aria-hidden="true">{video ? 'Video' : item.block ? 'Kotak' : LAYOUTS.find((l) => l.id === layout)?.label} · {palName()}</p>
      <p class="st-live" aria-live="polite">{status}</p>
    </div>

    <!-- caption and actions -->
    <div class="st-side">
      {#if story}
        <ol class="st-steps">
          {#if postGuide}
            <li>{saved ? (isIOS ? 'Pastikan kamu sudah memilih Simpan Gambar.' : 'Gambar sudah tersimpan.') : isIOS && canShareFile ? 'Ketuk tombol di bawah, lalu pilih Simpan Gambar.' : 'Ketuk tombol di bawah untuk menyimpan gambar.'} Link untuk stiker {saved ? 'sudah' : 'ikut'} tersalin.</li>
            <li>Di Facebook, ketuk <b>+</b>, pilih <b>Cerita</b> (Story), lalu pilih gambar ini.</li>
            <li>Tambahkan stiker <b>Link</b>, lalu tempel alamatnya: <code>{host}/s/…</code></li>
          {:else}
          <li>{canShareFile ? 'Ketuk tombol di bawah, pilih ' + (platform === 'igstory' ? 'Instagram' : 'Facebook') + ', lalu Story.' : 'Unduh gambarnya, lalu kirim ke HP-mu.'}</li>
          <li>Di editor story, tambahkan stiker <b>Link</b>.</li>
          <li>Tempel alamat ini: <code>{host}/s/…</code></li>
          {/if}
        </ol>
        <div class="st-actions">
          {#if postGuide}
            <button class="st-go" on:click={saveForPost} disabled={busy}>{saved ? 'Buka Facebook' : 'Simpan gambar untuk Story'}</button>
          {:else if canShareFile}
            <button class="st-go" on:click={shareImage} disabled={busy}>Bagikan ke {platform === 'igstory' ? 'Instagram' : 'Facebook'}</button>
          {:else}
            <button class="st-go" on:click={download} disabled={busy}>Unduh gambar story</button>
          {/if}
          <button class="st-alt" on:click={copyLink}>Salin link stiker</button>
          {#if postGuide && canShareFile}<button class="st-alt" on:click={shareImage} disabled={busy}>Pakai menu berbagi</button>{/if}
          {#if postGuide && isIOS && canShareFile}{#if saved}<button class="st-alt" on:click={shareImage} disabled={busy}>Simpan lagi</button>{/if}
          {:else if canShareFile && (!postGuide || saved)}<button class="st-alt" on:click={download} disabled={busy}>Unduh</button>{/if}
        </div>
        {#if postGuide}<p class="st-hint">Lewat menu berbagi, Facebook memilih sendiri editornya, jadi yang terbuka bisa saja Feed.</p>{/if}
      {:else}
        <label class="st-caption">
          <span class="label">Caption {conf.label}</span>
          <textarea rows="9" bind:value={texts[platform]} spellcheck="false"></textarea>
          {#if conf.limit}<span class="st-count" class:over>{count}/{conf.limit}{platform === 'x' ? ' (link dihitung 23)' : ''}</span>{/if}
        </label>
        {#if platform === 'fbpost'}
          <div class="st-actions">
            {#if canShareFile && onPhone}<button class="st-go" on:click={() => shareFile(asFile())} disabled={busy}>Bagikan ke Facebook</button>
            {:else}<button class="st-go" on:click={(e) => openWith(e, img, fileName(), 'Gambar')} disabled={busy}>Unduh gambar dan buka Facebook</button>{/if}
            <button class="st-alt" on:click={copyCaption}>Salin caption</button>
            <button class="st-alt" on:click={download} disabled={busy}>Unduh gambar</button>
          </div>
          <p class="st-hint">Facebook tidak menerima teks dari situs lain, jadi caption-nya disalin otomatis. Tempel saat membuat posting.{#if canShareFile && onPhone} Kalau Facebook membuka editor yang salah, tutup dulu aplikasinya lalu coba lagi.{/if}</p>
        {:else if video}
          {#if canVideo === false}
            <p class="st-hint">Browser ini belum bisa membuat video MP4. Buka halaman ini di Chrome, Edge, atau Safari versi baru, atau pakai gambar tegaknya.</p>
            <div class="st-actions">
              <button class="st-go" on:click={download} disabled={busy}>Unduh gambar 9:16</button>
              <button class="st-alt" on:click={copyCaption}>Salin caption</button>
            </div>
          {:else}
            <div class="st-actions" bind:this={acts}>
              {#if clip}
                {#if postGuide}<button class="st-go" on:click={saveForPost} disabled={over}>{saved ? `Buka ${app}` : 'Simpan video untuk diposting'}</button>
                {:else if canShareClip}<button class="st-go" on:click={shareClip} disabled={over}>Bagikan ke {app}</button>
                {:else}<button class="st-go" on:click={(e) => clip && openWith(e, clip.url, clipName(), 'Video')} disabled={over}>Unduh video dan buka {app}</button>{/if}
              {:else if progress >= 0}
                <div class="st-making" role="progressbar" aria-label="Membuat video" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(progress * 100)}><i style="transform:scaleX({progress})"></i><span>Membuat video… {Math.round(progress * 100)}%</span></div>
              {:else}<button class="st-go" on:click={makeVideo} disabled={!ready || !canVideo}>Buat video</button>{/if}
              <button class="st-alt" on:click={copyCaption}>Salin caption</button>
              {#if clip && postGuide && canShareClip}<button class="st-alt" on:click={shareClip}>Pakai menu berbagi</button>{/if}
              {#if clip && postGuide && isIOS && canShareClip}{#if saved}<button class="st-alt" on:click={shareClip}>Simpan lagi</button>{/if}
              {:else if clip && (!postGuide || saved)}<button class="st-alt" on:click={downloadClip}>Unduh video ({mb(clip.blob.size)} MB)</button>
              {:else if progress >= 0}<button class="st-alt st-cancel" on:click={cancel}>Batal</button>{/if}
            </div>
            {#if clip && tiktokShare}
              <ol class="st-steps" aria-label="Cara posting ke profil TikTok">
                <li>Ketuk tombol di atas, lalu pilih <b>TikTok</b>. Caption dan hashtag ikut tersalin.</li>
                <li>Di TikTok, pilih <b>Video</b>, lalu ketuk <b>Berikutnya</b> (bukan Story).</li>
                <li>Kalau deskripsinya kosong, tekan lama kolomnya, lalu pilih <b>Tempel</b>.</li>
              </ol>
            {:else if clip && postGuide}
              <ol class="st-steps" aria-label="Cara posting di {app}">
                <li>{saved ? (isIOS ? 'Pastikan kamu sudah memilih Simpan Video.' : 'Video sudah tersimpan.') : isIOS && canShareClip ? 'Ketuk tombol di atas, lalu pilih Simpan Video.' : 'Ketuk tombol di atas untuk menyimpan video.'} Caption dan hashtag {saved ? 'sudah' : 'ikut'} tersalin.</li>
                <li>{#if platform === 'tiktok'}Di TikTok, ketuk <b>+</b>, buka galeri, lalu pilih video ini.{:else}Di Facebook, ketuk <b>+</b>, pilih <b>Reel</b>, lalu pilih video ini.{/if}</li>
                <li>Ketuk Berikutnya, tempel caption, lalu <b>{platform === 'tiktok' ? 'Posting' : 'Bagikan'}</b>.{platform === 'tiktok' ? ' Videonya masuk ke grid profilmu.' : ''}</li>
              </ol>
            {/if}
            {#if videoError}<p class="st-error" role="alert">{videoError}</p><button class="st-alt" on:click={download} disabled={busy}>Unduh gambar 9:16</button>{/if}
            <p class="st-hint">{clip ? 'Satu video ini bisa dipakai untuk FB Reels dan TikTok.' : 'Videonya dibuat langsung di perangkatmu, tidak dikirim ke server.'} Caption disalin otomatis saat kamu membagikan.</p>
          {/if}
        {:else}
        <div class="st-actions">
          <button class="st-go" on:click={publish} disabled={over}>Posting di {conf.label}</button>
          <button class="st-alt" on:click={copyCaption}>Salin caption</button>
          <button class="st-alt" on:click={download} disabled={busy}>Unduh gambar</button>
        </div>
        {#if platform === 'linkedin'}<p class="st-hint">LinkedIn hanya menerima tautan dari situs lain, jadi caption-nya disalin otomatis. Tempel di kotak posting. Gambar di atas muncul sebagai kartu tautan.</p>{/if}
        {/if}
      {/if}
      <p class="st-note" aria-live="polite">{note}</p>
    </div>
  </div>
</div>

<style>
  .studio { display: grid; gap: 16px; }
  .st-platforms { display: flex; flex-wrap: wrap; gap: 6px; padding: 2px; }
  .st-chip { white-space: nowrap; padding: 9px 16px; border-radius: var(--radius-pill); border: var(--border-base) solid var(--line); font-weight: 700; font-size: .85rem; transition: transform var(--dur-2) var(--spring), background var(--dur-1) var(--ease), color var(--dur-1) var(--ease), border-color var(--dur-1) var(--ease); }
  .st-chip:hover { transform: translateY(-2px) rotate(-2deg); border-color: var(--fg); }
  .st-chip[aria-selected='true'] { background: var(--fg); color: var(--bg); border-color: var(--fg); animation: pop var(--dur-3) var(--spring); }
  .st-body { display: grid; gap: 20px; align-items: start; }
  @media (min-width: 760px) { .st-body { grid-template-columns: 360px 1fr; } }
  .st-preview { display: grid; gap: 10px; justify-items: center; align-content: start; }
  .st-remix { display: inline-flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 14px; border-radius: var(--radius-pill); border: var(--border-base) solid var(--fg); font-size: .8rem; font-weight: 700; background: conic-gradient(var(--a1), var(--a2), var(--a3), var(--a1)); color: var(--ink); transition: transform var(--dur-2) var(--spring); }
  .st-remix:hover { transform: rotate(-3deg) scale(1.04); }
  .st-remix:active svg { transform: rotate(360deg); transition: transform var(--dur-4) var(--spring); }
  .st-layouts { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; max-width: 360px; }
  .st-lay { display: inline-flex; align-items: center; gap: 7px; min-height: 40px; padding: 0 14px 0 10px; border-radius: var(--radius-pill); border: var(--border-base) solid var(--line); font-weight: 700; font-size: .8rem; transition: transform var(--dur-2) var(--spring), background var(--dur-1) var(--ease), color var(--dur-1) var(--ease), border-color var(--dur-1) var(--ease); }
  .st-lay:hover { transform: translateY(-2px); border-color: var(--fg); }
  .st-lay[aria-checked='true'] { background: var(--a1); color: var(--ink); border-color: var(--fg); animation: pop var(--dur-3) var(--spring); }
  /* a tiny sketch of each layout */
  .st-lay i { position: relative; flex: none; width: 14px; height: 18px; border: var(--border-hair) solid currentColor; border-radius: var(--radius-xs); }
  .st-lay i::after { content: ''; position: absolute; background: currentColor; }
  .lay-kartu i::after { inset: 3px 2px 6px; rotate: -6deg; }
  .lay-poster i { background: currentColor; }
  .lay-pita i::after { left: 2px; right: 3px; top: 4px; height: 3px; box-shadow: 0 5px 0 currentColor; }
  .lay-kutipan i::after { content: '“'; background: none; left: 2px; top: -3px; font: 800 1.4em/1 var(--display); } /* icon glyph, sized to the sketch */
  .lay-belah i::after { left: 0; right: 0; top: 0; height: 55%; }
  .lay-minimal i::after { left: 2px; top: 3px; bottom: 3px; width: 2px; }
  .st-tools { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
  .st-blocknote { max-width: 360px; text-align: center; font-size: var(--text-small); color: var(--soft); }
  .st-live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .st-shuffle { display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 0 14px; border-radius: var(--radius-pill); border: var(--border-base) solid var(--fg); font-size: .8rem; font-weight: 700; transition: transform var(--dur-2) var(--spring), background var(--dur-1) var(--ease), color var(--dur-1) var(--ease); }
  .st-shuffle:hover { transform: rotate(4deg) scale(1.04); background: var(--a3); color: var(--ink); }
  .st-combo { font-size: .74rem; color: var(--soft); min-height: 1.2em; }
  .loading { position: relative; }
  .loading::after { content: ''; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, var(--glare) 50%, transparent 70%) 0 0 / 200% 100%; animation: shine var(--dur-loop-fast) linear infinite; border-radius: inherit; }
  @keyframes shine { to { background-position: -200% 0; } }

  /* design-exception:start mock-ups imitate other platforms' own colours and system fonts */
  /* phone with a story */
  .mk-phone { position: relative; width: min(100%, 250px); aspect-ratio: 9 / 16; border-radius: var(--radius-card); overflow: hidden; background: #111; border: 6px solid #111; box-shadow: var(--lift-4) var(--a2); animation: rise var(--dur-4) var(--spring) both; }
  .mk-story { width: 100%; height: 100%; object-fit: cover; display: block; }
  .mk-bars { position: absolute; top: 8px; left: 8px; right: 8px; display: flex; gap: 3px; }
  .mk-bars i { flex: 1; height: 2.5px; border-radius: 2px; background: rgba(255,255,255,.4); }
  .mk-bars i.on { background: #fff; }
  .mk-who { position: absolute; top: 18px; left: 10px; display: flex; align-items: center; gap: 6px; color: #fff; font-size: .62rem; text-shadow: 0 1px 2px rgba(0,0,0,.5); }
  .mk-who img { width: 22px; height: 22px; border-radius: 50%; border: var(--border-hair) solid #fff; }
  .mk-who span { opacity: .75; }
  .mk-sticker { position: absolute; left: 50%; top: 84%; translate: -50% 0; rotate: -4deg; display: flex; align-items: center; gap: 5px; padding: 6px 10px; border-radius: 9px; background: #fff; color: #3b82f6; font-size: .6rem; font-weight: 800; letter-spacing: .02em; box-shadow: 0 2px 8px rgba(0,0,0,.25); white-space: nowrap; animation: stick 2.6s var(--spring) infinite; }
  @keyframes stick { 0%, 80%, 100% { scale: 1; } 88% { scale: 1.12; } }
  .mk-reply { position: absolute; left: 10px; right: 10px; bottom: 10px; padding: 7px 12px; border-radius: var(--radius-pill); border: 1px solid rgba(255,255,255,.6); color: #fff; font-size: .6rem; }

  /* reel: the apps' own buttons and caption, to show what they cover */
  .mk-side { position: absolute; right: 8px; bottom: 66px; display: grid; gap: 14px; color: #fff; filter: drop-shadow(0 1px 2px rgba(0,0,0,.6)); }
  .mk-cap { position: absolute; left: 0; right: 0; bottom: 0; display: grid; gap: 2px; padding: 28px 44px 14px 10px; color: #fff; font: .62rem/1.35 system-ui, sans-serif; background: linear-gradient(transparent, rgba(0,0,0,.75)); }
  .mk-cap b { font-size: .68rem; }
  .mk-cap span { display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }

  /* feed post */
  .mk-post { width: 100%; max-width: 360px; display: grid; align-content: start; gap: 10px; padding: 14px; border-radius: var(--radius-lg); background: #fff; color: #191919; border: 1px solid #ddd; box-shadow: var(--lift-4) var(--a1); font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; animation: rise var(--dur-4) var(--spring) both; text-align: left; }
  .mk-post.mk-x { background: #000; color: #e7e9ea; border-color: #2f3336; }
  .mk-head { display: flex; align-items: center; gap: 9px; }
  .mk-head img { width: 38px; height: 38px; border-radius: 50%; }
  .mk-head div { display: grid; line-height: 1.2; }
  .mk-head b { font-size: .86rem; }
  .mk-head span { font-size: .72rem; opacity: .6; }
  .mk-text { font-size: .82rem; line-height: 1.42; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 210px; overflow: hidden; }
  .mk-text.clamp { display: -webkit-box; -webkit-line-clamp: 4; line-clamp: 4; -webkit-box-orient: vertical; }
  .mk-card { position: relative; border-radius: var(--radius-md); overflow: hidden; border: 1px solid rgba(128,128,128,.35); min-height: 120px; background: rgba(128,128,128,.12); }
  .mk-card img { display: block; width: 100%; aspect-ratio: 1200 / 630; object-fit: cover; }
  .mk-fbpost .mk-card { margin-inline: -14px; border-radius: 0; border-inline: 0; }
  .mk-fbpost .mk-card img { aspect-ratio: 1080 / 1350; }
  .mk-meta { display: grid; gap: 2px; padding: 8px 10px; font-size: .74rem; background: rgba(128,128,128,.1); }
  .mk-meta span { opacity: .6; }
  .mk-domain { position: absolute; left: 8px; bottom: 8px; padding: 1px 6px; border-radius: var(--radius-xs); background: rgba(0,0,0,.75); color: #fff; font-size: .66rem; }
  .mk-actions { display: flex; justify-content: space-between; font-size: .74rem; opacity: .65; padding-top: 4px; border-top: 1px solid rgba(128,128,128,.25); }
  .mk-x .mk-actions, .mk-threads .mk-actions { border-top: 0; justify-content: flex-start; gap: 26px; }

  /* design-exception:end */

  .st-side { display: grid; gap: 12px; align-content: start; }
  .st-caption { display: grid; gap: 6px; }
  .st-caption textarea { width: 100%; resize: vertical; min-height: 170px; padding: 12px 14px; border-radius: var(--radius-lg); border: var(--border-base) solid var(--line); background: var(--bg); color: var(--fg); font: .9rem/1.5 var(--sans); }
  .st-caption textarea:focus { outline: none; border-color: var(--fg); box-shadow: var(--lift-2) var(--a1); }
  .st-count { justify-self: end; font-size: .74rem; font-weight: 700; color: var(--soft); }
  .st-count.over { color: var(--ink); background: var(--a2); padding: 1px 8px; border-radius: var(--radius-pill); }
  .st-actions { display: flex; flex-wrap: wrap; gap: 8px; }
  .st-go { flex: 1 1 100%; min-height: 50px; border-radius: var(--radius-pill); border: var(--border-base) solid var(--fg); background: var(--fg); color: var(--bg); font-weight: 800; box-shadow: var(--lift-2) var(--a2); transition: transform var(--dur-2) var(--spring), box-shadow var(--dur-1) var(--ease); }
  .st-go:hover:not(:disabled) { transform: translateY(-2px); }
  .st-go:active:not(:disabled) { transform: translate(4px, 4px); box-shadow: none; }
  .st-alt { flex: 1 1 auto; min-height: 44px; padding: 0 16px; border-radius: var(--radius-pill); border: var(--border-base) solid var(--fg); font-weight: 700; font-size: .85rem; transition: background var(--dur-1) var(--ease), color var(--dur-1) var(--ease), transform var(--dur-2) var(--spring); }
  .st-alt:hover:not(:disabled) { background: var(--a3); color: var(--ink); transform: translateY(-2px); }
  .st-go:disabled, .st-alt:disabled { opacity: .45; cursor: default; }
  .st-steps { display: grid; gap: 8px; padding-left: 20px; list-style: decimal; font-size: .9rem; }
  .st-steps code { font-family: var(--mono); font-size: .78rem; padding: 1px 6px; border-radius: var(--radius-sm); border: 1px solid var(--line); }
  .st-making { position: relative; flex: 1 1 100%; display: grid; place-items: center; min-height: 50px; overflow: hidden; border-radius: var(--radius-pill); border: var(--border-base) solid var(--fg); font-weight: 800; }
  .st-making i { position: absolute; inset: 0; background: var(--a1); transform-origin: left; }
  .st-making span { position: relative; padding: 2px 12px; border-radius: var(--radius-pill); background: var(--card); font-variant-numeric: tabular-nums; }
  .st-error { font-size: var(--text-small); font-weight: 700; }
  .st-hint { font-size: .78rem; color: var(--soft); }
  .st-note { min-height: 1.2em; font-size: .82rem; font-weight: 700; }
  @keyframes rise { from { opacity: 0; transform: translateY(16px) scale(.97); } }
</style>
