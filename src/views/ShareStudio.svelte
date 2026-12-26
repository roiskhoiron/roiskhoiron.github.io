<script lang="ts">
  // Branded posting in three choices: where, what (video, image or text) and in which style.
  // Which editor opens (feed, reel, story) is up to the app that receives the post.
  import { onDestroy, tick } from 'svelte';
  import Choice from './Choice.svelte';
  import ReelPlayer from './ReelPlayer.svelte';
  import { buildReel, contentPoints, exportReel, reelStyles, videoCodec, type Reel, type ReelStyle } from '../lib/reel';
  import { targets, KINDS, composeUrl, copy, shareUrl, type ShareItem, type Target, type Kind } from '../lib/share';
  import { compose, reboldHeadings, textLength, unbolden, TEXT_STYLES, type Point, type TextStyle } from '../lib/post-text';
  import { render as drawPoster, renderBlock, blockRoom, toBlob, LAYOUTS, type Format, type Layout } from '../lib/poster';
  import { snap } from '../lib/snap';
  import { PALETTES, paletteFor } from '../lib/palettes';
  import { confetti } from '../lib/fx';
  import avatar from '../assets/portrait-400.webp';

  export let item: ShareItem;
  const link = shareUrl(item);
  const host = new URL(link).host;

  // ── the choices ──
  let target: Target = 'linkedin';
  let kind: Kind = 'gambar';
  $: conf = targets.find((t) => t.id === target)!;
  $: kinds = KINDS.filter((k) => conf.kinds.includes(k.id));
  // every target starts with what suits it best; a kind the reader chose stays wherever it can
  let chosen: Kind | null = null;
  $: kind = chosen && conf.kinds.includes(chosen) ? chosen : conf.kinds[0];
  $: video = kind === 'video';
  $: clipOk = video && canVideo !== false; // else the video falls back to a tall image
  $: noFile = isTitle && canVideo === false; // which YouTube doesn't take
  $: image = kind === 'gambar';

  const SIZES: { id: Format; label: string }[] = [{ id: 'post', label: 'Feed 4:5' }, { id: 'story', label: 'Penuh 9:16' }, { id: 'card', label: 'Lebar' }];
  let format: Format = item.block ? 'story' : 'post'; // a tall block reads best on a tall image
  let pal = Math.max(0, PALETTES.indexOf(paletteFor(item.section + '/' + item.slug)));
  let layout: Layout = item.quote ? 'kutipan' : 'kartu';
  let points: Point[] = [], loaded = false;
  contentPoints(item).then((p) => { points = p; loaded = true; });
  $: layouts = LAYOUTS.filter((l) => l.id !== 'poin' || (points.length && !item.quote));
  $: stories = reelStyles(item, points.length);
  let told: ReelStyle = 'poin';
  $: if (loaded && stories.length && !stories.some((s) => s.id === told)) told = stories[0].id;

  // ── text: one draft per target and style; edits are kept when you come back to it ──
  let textStyle: TextStyle = 'cerita', bold = true;
  $: isTitle = target === 'youtube'; // Shorts asks for a title; the longer text is its description
  let drafts: Record<string, string> = {};
  const written: Record<string, string> = {}; // as composed, to tell which drafts were edited
  $: draftKey = `${target} ${textStyle}`;
  $: if (loaded && drafts[draftKey] === undefined) drafts[draftKey] = written[draftKey] = compose(item, target, textStyle, bold, points);
  // untouched drafts are written again; in an edited one only the letters change
  $: heads = [item.quote, item.blockTitle, item.title, ...points.map((p) => p.title)].map((h) => h ?? '');
  function setBold(on: boolean) {
    bold = on;
    drafts = Object.fromEntries(Object.entries(drafts).filter(([k, v]) => v !== written[k]).map(([k, v]) => [k, k.startsWith('youtube') ? v : on ? reboldHeadings(v, heads) : unbolden(v)]));
  }
  $: text = drafts[draftKey] ?? '';
  $: count = textLength(text, target);
  $: over = conf.limit ? count > conf.limit : false;

  // ── image: redrawn whenever the format, layout or colours change ──
  let img = '', blob: Blob | null = null, busy = true, token = 0;
  // block posts: one snapshot of the block per palette; `small` when it had to shrink a lot
  const shots: Record<string, Promise<HTMLCanvasElement> | undefined> = {};
  let small = false, failed = false;
  // without an encoder the video becomes a tall image
  let canVideo: boolean | null = null;
  $: if (video && canVideo === null) videoCodec().then((c) => (canVideo = !!c));
  $: if (loaded && (image || canVideo === false)) draw(image ? format : 'story', pal, layout);
  async function draw(fmt: Format, pi: number, lay: Layout) {
    const my = ++token; busy = true;
    const it = { section: item.section, title: item.title, text: item.text, tag: item.tags?.[0], quote: item.quote, points: points.map((p) => p.title) };
    let cv: HTMLCanvasElement, b: Blob;
    if (item.block) {
      try {
        const shot = await blockShot(pi, fmt);
        cv = await renderBlock(it, shot, shot.width / Number(shot.dataset.cssw), PALETTES[pi], fmt);
        b = await toBlob(cv); failed = false;
      } catch {
        failed = true;
        cv = await drawPoster(it, PALETTES[pi], fmt, lay); b = await toBlob(cv);
      }
      small = !failed && cv.dataset.small === '1';
    } else { cv = await drawPoster(it, PALETTES[pi], fmt, lay); b = await toBlob(cv); }
    if (my !== token) return;
    if (img) URL.revokeObjectURL(img);
    blob = b; img = URL.createObjectURL(b); busy = false;
  }
  function blockShot(pi: number, fmt: Format) {
    const key = `${pi}-${fmt}`;
    // keep only this palette's snapshots: each one is a large bitmap
    for (const k in shots) if (!k.startsWith(`${pi}-`)) { shots[k]?.then((c) => { c.width = 0; }).catch(() => {}); delete shots[k]; }
    return (shots[key] ??= snap(item.block!, PALETTES[pi], { ...blockRoom(fmt).room, tall: fmt !== 'card' }).catch((e) => { delete shots[key]; throw e; }));
  }
  onDestroy(() => { token++; if (img) URL.revokeObjectURL(img); dropClip(); });

  // ── video ──
  let reel: Reel | null = null, reelKey = '', ready = false, videoError = '';
  let clip: { blob: Blob; url: string; music: boolean } | null = null, progress = -1, job: AbortController | null = null;
  $: if (video && loaded) prepare(pal, told);
  async function prepare(pi: number, style: ReelStyle) {
    const key = item.block ? `block-${pi}` : style; // only a block's snapshot depends on the colours
    if (reelKey === key) return;
    reelKey = key; ready = false;
    let shot: HTMLCanvasElement | undefined;
    if (item.block) {
      const src = await blockShot(pi, 'story').catch(() => undefined);
      if (reelKey === key) failed = !src;
      // the reel keeps its own copy: the shared snapshot is emptied when the colours change
      if (src?.width) { shot = Object.assign(document.createElement('canvas'), { width: src.width, height: src.height }); shot.getContext('2d')!.drawImage(src, 0, 0); }
    }
    const r = await buildReel(item, style, points, shot);
    if (reelKey === key) { reel = r; ready = true; }
  }
  // other colours or another way of telling need a new clip
  let clipKey = '';
  $: if (`${pal} ${told}` !== clipKey) { clipKey = `${pal} ${told}`; dropClip(); }
  function dropClip() { job?.abort(); job = null; progress = -1; if (clip) URL.revokeObjectURL(clip.url); clip = null; videoError = ''; }
  function cancel() { dropClip(); status = 'Dibatalkan'; keepFocus(); }
  async function makeVideo() {
    if (!reel || !ready || job) return;
    const my = (job = new AbortController());
    videoError = ''; progress = 0; status = 'Membuat video'; keepFocus();
    try {
      const { blob: b, music } = await exportReel(reel, PALETTES[pal], (k) => { if (job === my) progress = k; }, my.signal);
      if (job !== my) return;
      clip = { blob: b, url: URL.createObjectURL(b), music }; status = music ? 'Video siap' : 'Video siap, tanpa musik';
    } catch (e) {
      if (job !== my) return;
      status = '';
      if ((e as Error).name !== 'AbortError') videoError = 'Video belum berhasil dibuat di browser ini. Coba lagi, atau pilih Gambar.';
    }
    job = null; progress = -1; keepFocus();
  }
  // the button that was pressed is replaced: hand focus to its successor
  let acts: HTMLElement;
  async function keepFocus() {
    await tick();
    if (document.activeElement === document.body) (acts?.querySelector<HTMLElement>('.st-go') ?? acts?.querySelector<HTMLElement>('.st-cancel'))?.focus({ preventScroll: true });
  }

  // ── posting ──
  const onPhone = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches;
  const isIOS = typeof navigator !== 'undefined' && (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
  // the phone's share sheet lists these apps; a computer's does not
  const canSend = (name: string, type: string) => { try { return onPhone && !!navigator.canShare?.({ files: [new File(['x'], name, { type })] }); } catch { return false; } };
  const sendImage = canSend('x.png', 'image/png'), sendVideo = canSend('x.mp4', 'video/mp4'), sendText = onPhone && typeof navigator !== 'undefined' && !!navigator.share;
  $: file = isTitle && canVideo === false ? null : clipOk ? (clip ? { blob: clip.blob, url: clip.url, ext: 'mp4', type: 'video/mp4', name: 'Video' } : null)
    : blob && !busy ? { blob, url: img, ext: 'png', type: 'image/png', name: 'Gambar' } : null;
  $: sheet = kind === 'teks' ? sendText && target === 'linkedin' : clipOk ? sendVideo : sendImage;
  $: direct = kind === 'teks' && (target === 'x' || target === 'threads'); // these take the text from a link
  const fileName = (ext: string) => `khoirlabs-${item.slug}${item.quote ? '-kutipan' : ''}${item.block ? '-blok' : ''}-${ext === 'mp4' ? told : `${image ? format : 'story'}${item.block ? '' : '-' + layout}`}.${ext}`;
  const save = (href: string, name: string) => { const a = Object.assign(document.createElement('a'), { href, download: name }); document.body.append(a); a.click(); a.remove(); };

  let note = '', noteTimer: ReturnType<typeof setTimeout>;
  const say = (m: string) => { note = m; clearTimeout(noteTimer); noteTimer = setTimeout(() => (note = ''), 4000); };
  const burst = (e: MouseEvent) => confetti(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2, 18);
  async function copyText(e: MouseEvent) { if (await copy(text)) { say(isTitle ? 'Judul tersalin' : 'Teks tersalin'); burst(e); } }
  // YouTube refuses angle brackets; links in a Shorts description can't be tapped either, so it is TikTok's text
  async function copyDescription(e: MouseEvent) { const d = compose(item, 'tiktok', textStyle, bold, points).replace(/>=/g, '≥').replace(/<=/g, '≤').replace(/</g, '‹').replace(/>/g, '›'); if (await copy(d)) { say('Deskripsi tersalin'); burst(e); } }
  async function copyLink(e: MouseEvent) { if (await copy(link)) { say('Link tersalin, tempel di stiker Link'); burst(e); } }
  function download(e: MouseEvent) { if (file) { save(file.url, fileName(file.ext)); say(`${file.name} diunduh`); burst(e); } }

  async function post(e: MouseEvent) {
    const withFile = kind !== 'teks';
    if (withFile && !file) return;
    const copied = copy(text); // started, not awaited, so the tap still counts for the share sheet
    if (sheet) {
      const data: ShareData = withFile ? { files: [new File([file!.blob], fileName(file!.ext), { type: file!.type })] } : { text };
      // Android can hand the text over with the file; an app that ignores it still has the clipboard.
      // Not on iOS, where a second item can hide "Save Video" and some apps from the sheet, and not
      // to Meta's apps, whose editors are only known to open well with the file alone.
      if (withFile && !isIOS && target !== 'facebook' && target !== 'instagram') data.text = text;
      try { await navigator.share(data); } catch {}
      if (await copied) say(`${isTitle ? 'Judul' : 'Teks'} tersalin, tempel di ${app} kalau belum terisi`);
      return;
    }
    if (withFile) save(file!.url, fileName(file!.ext));
    window.open(composeUrl(target, text), '_blank', 'noopener');
    burst(e);
    const ok = await copied;
    if (prefilled && withFile) say(`${file?.name ?? 'File'} diunduh, tinggal dilampirkan`);
    else if (!direct) say(`${withFile ? `${file?.name ?? 'File'} diunduh. ` : ''}${ok ? `${isTitle ? 'Judul' : 'Teks'} tersalin, tempel di ${app}` : 'Salin teksnya dengan tombol di bawah'}`);
  }
  $: app = conf.label.split(' ')[0]; // YouTube Shorts lives in the YouTube app
  $: go = direct ? `Posting di ${app}` : sheet ? `Bagikan ke ${app}` : kind === 'teks' ? `Salin teks dan buka ${app}` : `Unduh ${clipOk ? 'video' : 'gambar'} dan buka ${app}`;
  $: prefilled = !sheet && (target === 'x' || target === 'threads'); // their links carry the text
  $: hint = noFile ? 'Judul dan deskripsinya tetap bisa kamu salin.' : isTitle ? `${sheet ? 'Pilih YouTube di menu berbagi. ' : 'Unggah videonya di YouTube. '}Judulnya tersalin otomatis, tinggal tempel. Deskripsi boleh ditambahkan belakangan.`
    : direct ? `Teksnya langsung terisi di ${conf.label}.`
    : prefilled ? `Teksnya langsung terisi di ${conf.label}. Tinggal lampirkan ${clipOk ? 'video' : 'gambar'} yang terunduh.`
    : target === 'tiktok' && clipOk ? 'Di TikTok, pilih Video, lalu Berikutnya. Kalau deskripsinya kosong, tekan lama kolomnya lalu pilih Tempel.'
    : kind === 'teks' ? (sheet ? `Pilih ${conf.label} di menu berbagi supaya aplikasinya yang terbuka. Teksnya masih bisa kamu edit di sana.` : `Teks tersalin otomatis. Tempel di kotak posting ${conf.label}.`)
    : target === 'facebook' || target === 'instagram' ? `Pilih Feed, Reel, atau Cerita di ${conf.label}, lalu tempel teksnya.${sheet ? ` Kalau editor yang terbuka salah, tutup ${conf.label} lalu coba lagi.` : ''}`
    : sheet ? `Pilih ${conf.label} di menu berbagi supaya aplikasinya yang terbuka. Kalau teksnya belum terisi, tinggal tempel.`
    : `Teks tersalin otomatis. Tempel di ${conf.label}.`;

  // ── colours and shuffle ──
  const mb = (n: number) => (n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 });
  $: palName = PALETTES[pal].name;
  let status = ''; // announced only for actions that don't move focus (the radios speak for themselves)
  function nextPal() { pal = (pal + 1) % PALETTES.length; status = `Warna: ${PALETTES[pal].name}`; }
  const other = <T,>(list: { id: T; label: string }[], now: T) => { const o = list.filter((x) => x.id !== now); return o[Math.floor(Math.random() * o.length)] ?? list[0]; };
  function shuffle() {
    let name = '';
    if (clipOk && stories.length) { const s = other(stories, told); told = s.id; name = s.label; }
    if (!clipOk && !item.block) { const l = other(layouts, layout); layout = l.id; name = l.label; }
    pal = (pal + 1 + Math.floor(Math.random() * (PALETTES.length - 1))) % PALETTES.length;
    status = [name, PALETTES[pal].name].filter(Boolean).join(' · ');
  }
  $: tall = video || (image && format === 'story');
  $: handle = target === 'instagram' || target === 'threads' ? 'codingskuy_' : 'Khoiron Rois';
  const failNote = 'Kotak ini belum bisa dijadikan gambar di browser ini, jadi dipakai judulnya saja.';
</script>

<div class="studio">
  <div class="st-pick">
    <div class="st-row"><span class="label">Bagikan ke</span><Choice label="Bagikan ke" look="solid" options={targets} bind:value={target} /></div>
    <div class="st-row"><span class="label">Jenis konten</span><Choice label="Jenis konten" look="segment" options={kinds} value={kind} onPick={(k) => (chosen = k)} /></div>
  </div>

  <div class="st-body">
    {#if kind !== 'teks'}
    <div class="st-look">
      {#if clipOk}
        {#if stories.length}<div class="st-row"><span class="label">Gaya cerita</span><Choice label="Gaya cerita" look="sketch" options={stories} bind:value={told} /></div>{/if}
        <p class="st-hint">{item.block && failed ? failNote + ' ' : item.block ? 'Kotak yang tinggi bergulir pelan. ' : ''}{reel ? `${Math.round(reel.dur)} detik` : 'Video'}{clip && !clip.music ? ' tanpa musik, karena musiknya belum berhasil dibuat. Kamu bisa menambahkannya dari aplikasinya.' : ', dengan musik latar yang mengikuti gaya ceritanya. Bisa kamu timpa dengan lagu lain di aplikasinya.'}</p>
      {:else}
        {#if video}<p class="st-hint">Browser ini belum bisa membuat video MP4{isTitle ? '' : ', jadi dipakai gambar tegak'}. Coba Chrome, Edge, atau Safari versi baru.</p>{/if}
        {#if noFile}<!-- nothing to style -->
        {:else if !item.block}<div class="st-row"><span class="label">Layout</span><Choice label="Layout gambar" look="sketch" options={layouts} bind:value={layout} /></div>
        {:else}<p class="st-hint">{failed ? failNote : item.blockNote ? item.blockNote : small ? 'Kotaknya cukup tinggi, jadi tulisannya mengecil di ukuran ini.' + (format === 'story' ? '' : ' Ukuran Penuh paling terbaca.') : 'Layout mengikuti bentuk kotaknya.'}</p>{/if}
        {#if image}<div class="st-row"><span class="label">Ukuran</span><Choice label="Ukuran gambar" options={SIZES} bind:value={format} /></div>{/if}
      {/if}
    </div>
    {/if}
    <div class="st-preview" role="group" aria-label="Pratinjau {conf.label}">
      {#if tall}
        <div class="mk-phone" class:loading={clipOk ? !reel : busy}>
          {#if clipOk}
            {#if reel}<ReelPlayer {reel} palette={PALETTES[pal]} hold={progress >= 0} label="Pratinjau video: {reel.scenes.map((s) => s.title).join('. ')}" />{/if}
          {:else if img}<img class="mk-story" src={img} alt="Gambar posting" />{/if}
          {#if video}
          <div class="mk-side" aria-hidden="true">
            {#each ['M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z', 'M4 5h16v11H11l-4 4v-4H4z', 'M13 5l7 6-7 6v-4c-5 0-7 2-9 5 0-6 3-9 9-9z'] as d}<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path {d} /></svg>{/each}
          </div>
          <div class="mk-cap" aria-hidden="true"><b>{handle}</b><span>{text}</span></div>
          {/if}
        </div>
      {:else}
        <article class="mk-post mk-{target}" class:mk-only={kind === 'teks'}>
          <header class="mk-head"><img src={avatar} alt="" /><div><b>{handle}</b><span>{target === 'linkedin' ? 'Product Engineer · Baru saja' : 'Baru saja'}</span></div></header>
          <p class="mk-text" class:clamp={image}>{text}</p>
          {#if image}<div class="mk-card" class:loading={busy}>{#if img}<img src={img} alt="Gambar posting" />{/if}</div>{/if}
          <div class="mk-actions" aria-hidden="true">
            {#if target === 'linkedin'}<span>Suka</span><span>Komentar</span><span>Posting ulang</span><span>Kirim</span>
            {:else if target === 'threads' || target === 'x'}<span>Balas</span><span>Repost</span><span>Suka</span><span>Bagikan</span>
            {:else}<span>Suka</span><span>Komentar</span><span>Bagikan</span>{/if}
          </div>
        </article>
      {/if}
      {#if kind !== 'teks' && !noFile}
        <div class="st-tools">
          <button class="st-remix" on:click={nextPal} title="Ganti warna">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 12a8 8 0 0 1 13.7-5.7L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.7L4 15.5M4 20v-4.5h4.5" /></svg>
            Warna: {palName}
          </button>
          <button class="st-shuffle" on:click={shuffle} title={item.block ? 'Acak warna' : 'Acak gaya dan warna'}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="9" cy="9" r="1.3" fill="currentColor" /><circle cx="15" cy="15" r="1.3" fill="currentColor" /><circle cx="15" cy="9" r="1.3" fill="currentColor" /><circle cx="9" cy="15" r="1.3" fill="currentColor" /></svg>Acak</button>
        </div>
      {/if}
      <p class="st-live" aria-live="polite">{status}</p>
    </div>

    <div class="st-side">
      <div class="st-row"><span class="label">{isTitle ? 'Gaya judul' : 'Gaya teks'}</span><Choice label={isTitle ? 'Gaya judul' : 'Gaya teks'} options={TEXT_STYLES} bind:value={textStyle} /></div>
      <label class="st-caption">
        <span class="sr">{isTitle ? 'Judul' : 'Teks'} untuk {conf.label}</span>
        <textarea class:one={isTitle} rows={isTitle ? 3 : 9} bind:value={drafts[draftKey]} spellcheck="false"></textarea>
      </label>
      <div class="st-under">
        {#if !isTitle}<label class="st-bold"><input type="checkbox" checked={bold} on:change={(e) => setBold(e.currentTarget.checked)} /> Judul tebal</label>{/if}
        {#if conf.limit}<span class="st-count" class:over>{count}/{conf.limit}</span>{/if}
      </div>

      <div class="st-actions" bind:this={acts}>
        {#if video && progress >= 0}
          <div class="st-making" role="progressbar" aria-label="Membuat video" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(progress * 100)}><i style="transform:scaleX({progress})"></i><span>Membuat video… {Math.round(progress * 100)}%</span></div>
          <button class="st-alt st-cancel" on:click={cancel}>Batal</button>
        {:else if clipOk && !clip}
          <button class="st-go" on:click={makeVideo} disabled={!ready || !canVideo}>Buat video</button>
        {:else}
          {#if !noFile}<button class="st-go" on:click={post} disabled={over || (kind !== 'teks' && !file)}>{go}</button>{/if}
          {#if file && kind !== 'teks'}<button class="st-alt" on:click={download}>Unduh {file.ext === 'mp4' ? `video (${mb(file.blob.size)} MB)` : 'gambar'}</button>{/if}
        {/if}
        <button class="st-alt" on:click={copyText}>{isTitle ? 'Salin judul' : 'Salin teks'}</button>
        {#if isTitle}<button class="st-alt" on:click={copyDescription}>Salin deskripsi</button>{/if}
        {#if image && format === 'story'}<button class="st-alt" on:click={copyLink}>Salin link stiker</button>{/if}
      </div>
      {#if videoError}<p class="st-error" role="alert">{videoError}</p>{/if}
      <p class="st-hint">{hint}</p>
      <p class="st-note" aria-live="polite">{note}</p>
    </div>
  </div>
</div>

<style>
  .studio { display: grid; gap: 16px; }
  .st-pick { display: grid; gap: 14px; }
  .st-row { display: grid; gap: 6px; justify-items: start; align-content: start; }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  @media (min-width: 760px) { .st-pick { grid-template-columns: 1fr auto; } }
  @media (max-width: 420px) { .st-pick .st-row:last-child { justify-items: stretch; } }
  .st-body { display: grid; gap: 20px; align-items: start; }
  @media (min-width: 760px) { .st-body { grid-template: auto 1fr / 360px 1fr; } .st-preview { grid-area: 1 / 1 / 3; } .st-look { grid-area: 1 / 2; } .st-side { grid-column: 2; } }
  .st-look .st-row { grid-template-columns: minmax(0, 1fr); }
  .st-look { display: grid; gap: 12px; align-content: start; min-width: 0; }
  .st-preview { display: grid; gap: 10px; justify-items: center; align-content: start; }
  .st-remix { display: inline-flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 14px; border-radius: var(--radius-pill); border: var(--border-base) solid var(--fg); font-size: .8rem; font-weight: 700; background: conic-gradient(var(--a1), var(--a2), var(--a3), var(--a1)); color: var(--ink); transition: transform var(--dur-2) var(--spring); }
  .st-remix:hover { transform: rotate(-3deg) scale(1.04); }
  .st-remix:active svg { transform: rotate(360deg); transition: transform var(--dur-4) var(--spring); }
  .st-tools { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
  .st-live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .st-shuffle { display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 0 14px; border-radius: var(--radius-pill); border: var(--border-base) solid var(--fg); font-size: .8rem; font-weight: 700; transition: transform var(--dur-2) var(--spring), background var(--dur-1) var(--ease), color var(--dur-1) var(--ease); }
  .st-shuffle:hover { transform: rotate(4deg) scale(1.04); background: var(--a3); color: var(--ink); }
  .loading { position: relative; }
  .loading::after { content: ''; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, var(--glare) 50%, transparent 70%) 0 0 / 200% 100%; animation: shine var(--dur-loop-fast) linear infinite; border-radius: inherit; }
  @keyframes shine { to { background-position: -200% 0; } }

  /* design-exception:start mock-ups imitate other platforms' own colours and system fonts */
  /* phone with a story */
  .mk-phone { position: relative; width: min(100%, 250px); aspect-ratio: 9 / 16; border-radius: var(--radius-card); overflow: hidden; background: #111; border: 6px solid #111; box-shadow: var(--lift-4) var(--a2); animation: rise var(--dur-4) var(--spring) both; }
  .mk-story { width: 100%; height: 100%; object-fit: cover; display: block; }

  /* reel: the apps' own buttons and caption, to show what they cover */
  .mk-side { position: absolute; right: 8px; bottom: 66px; display: grid; gap: 14px; color: #fff; filter: drop-shadow(0 1px 2px rgba(0,0,0,.6)); }
  .mk-cap { position: absolute; left: 0; right: 0; bottom: 0; display: grid; gap: 2px; padding: 28px 44px 14px 10px; color: #fff; font: .62rem/1.35 system-ui, sans-serif; background: linear-gradient(transparent, rgba(0,0,0,.75)); }
  .mk-cap b { font-size: .68rem; }
  .mk-cap span { display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }

  /* feed post */
  .mk-post { width: 100%; max-width: min(360px, 82vw); display: grid; align-content: start; gap: 10px; padding: 14px; border-radius: var(--radius-lg); background: #fff; color: #191919; border: 1px solid #ddd; box-shadow: var(--lift-4) var(--a1); font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; animation: rise var(--dur-4) var(--spring) both; text-align: left; }
  .mk-post.mk-x { background: #000; color: #e7e9ea; border-color: #2f3336; }
  .mk-head { display: flex; align-items: center; gap: 9px; }
  .mk-head img { width: 38px; height: 38px; border-radius: 50%; }
  .mk-head div { display: grid; line-height: 1.2; }
  .mk-head b { font-size: .86rem; }
  .mk-head span { font-size: .72rem; opacity: .6; }
  .mk-text { font-size: .82rem; line-height: 1.42; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 210px; overflow: hidden; }
  .mk-only .mk-text { max-height: 420px; font-size: .9rem; }
  .mk-text.clamp { display: -webkit-box; -webkit-line-clamp: 4; line-clamp: 4; -webkit-box-orient: vertical; }
  .mk-card { position: relative; margin-inline: -14px; overflow: hidden; border-block: 1px solid rgba(128,128,128,.35); min-height: 120px; background: rgba(128,128,128,.12); }
  .mk-card img { display: block; width: 100%; height: auto; }
  .mk-actions { display: flex; justify-content: space-between; font-size: .74rem; opacity: .65; padding-top: 4px; border-top: 1px solid rgba(128,128,128,.25); }
  .mk-x .mk-actions, .mk-threads .mk-actions { border-top: 0; justify-content: flex-start; gap: 26px; }

  /* design-exception:end */

  .st-side { display: grid; gap: 12px; align-content: start; }
  .st-caption { display: grid; gap: 6px; }
  .st-caption textarea { width: 100%; resize: vertical; min-height: 170px; padding: 12px 14px; border-radius: var(--radius-lg); border: var(--border-base) solid var(--line); background: var(--bg); color: var(--fg); font: .9rem/1.5 var(--sans); }
  .st-caption textarea:focus { outline: none; border-color: var(--fg); box-shadow: var(--lift-2) var(--a1); }
  .st-caption textarea.one { min-height: 0; }
  .st-count { margin-left: auto; }
  .st-under { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
  .st-bold { display: inline-flex; align-items: center; gap: 8px; min-height: 40px; font-size: .82rem; font-weight: 700; cursor: pointer; }
  .st-bold input { width: 20px; height: 20px; accent-color: var(--fg); }
  .st-count { justify-self: end; font-size: .74rem; font-weight: 700; color: var(--soft); }
  .st-count.over { color: var(--ink); background: var(--a2); padding: 1px 8px; border-radius: var(--radius-pill); }
  .st-actions { display: flex; flex-wrap: wrap; gap: 8px; }
  .st-go { flex: 1 1 100%; min-height: 50px; padding: 6px 16px; border-radius: var(--radius-pill); border: var(--border-base) solid var(--fg); background: var(--fg); color: var(--bg); font-weight: 800; box-shadow: var(--lift-2) var(--a2); transition: transform var(--dur-2) var(--spring), box-shadow var(--dur-1) var(--ease); }
  .st-go:hover:not(:disabled) { transform: translateY(-2px); }
  .st-go:active:not(:disabled) { transform: translate(4px, 4px); box-shadow: none; }
  .st-alt { flex: 1 1 auto; min-height: 44px; padding: 0 16px; border-radius: var(--radius-pill); border: var(--border-base) solid var(--fg); font-weight: 700; font-size: .85rem; transition: background var(--dur-1) var(--ease), color var(--dur-1) var(--ease), transform var(--dur-2) var(--spring); }
  .st-alt:hover:not(:disabled) { background: var(--a3); color: var(--ink); transform: translateY(-2px); }
  .st-go:disabled, .st-alt:disabled { opacity: .45; cursor: default; }
  .st-making { position: relative; flex: 1 1 100%; display: grid; place-items: center; min-height: 50px; overflow: hidden; border-radius: var(--radius-pill); border: var(--border-base) solid var(--fg); font-weight: 800; }
  .st-making i { position: absolute; inset: 0; background: var(--a1); transform-origin: left; }
  .st-making span { position: relative; padding: 2px 12px; border-radius: var(--radius-pill); background: var(--card); font-variant-numeric: tabular-nums; }
  .st-error { font-size: var(--text-small); font-weight: 700; }
  .st-hint { font-size: .78rem; color: var(--soft); }
  .st-note { min-height: 1.2em; font-size: .82rem; font-weight: 700; }
  @keyframes rise { from { opacity: 0; transform: translateY(16px) scale(.97); } }
</style>
