// Sharing. Every item has a small static page at /s/<section>/<slug>/ (generated at
// build time by scripts/share-pages.ts) so link previews show that item's own title
// and description; the page then forwards readers to the item in the app.
import { writable } from 'svelte/store';

export type ShareSection = 'decks' | 'posts' | 'blog' | 'videos';
/** `quote`: a passage the reader highlighted in the item; the studio then leads with it. */
/** `block`: a bordered block of the article (figure, checklist, callout) to post as an image; `blockTitle` names it. */
export type ShareItem = { section: ShareSection; slug: string; title: string; text: string; tags?: string[]; quote?: string;
  block?: HTMLElement; blockTitle?: string; blockKind?: 'block' | 'code' | 'steps'; blockNote?: string };
/** Longest highlight that still reads as a headline. */
export const QUOTE_MAX = 280;

export const sharing = writable<ShareItem | null>(null);

export const shareUrl = (it: Pick<ShareItem, 'section' | 'slug'>) =>
  new URL(`s/${it.section}/${encodeURIComponent(it.slug)}/`, location.origin + location.pathname).href;

export const sectionLabel: Record<ShareSection, string> = { decks: 'Deck', posts: 'Carousel', blog: 'Artikel', videos: 'Video' };

/** Opens the share sheet (quick link sharing plus the branded posting studio). */
export function share(it: ShareItem) {
  sharing.set(it);
}

/** The OS share sheet, when the device has one. */
export const canNativeShare = () => typeof navigator !== 'undefined' && !!navigator.share;
export async function nativeShare(it: ShareItem) {
  try { await navigator.share({ title: it.title, text: it.text, url: shareUrl(it) }); } catch {}
}

export function targets(it: ShareItem) {
  const url = shareUrl(it), u = encodeURIComponent(url), t = encodeURIComponent(it.title);
  const msg = encodeURIComponent(`${it.title}\n${url}`);
  return [
    { id: 'wa', label: 'WhatsApp', href: `https://wa.me/?text=${msg}` },
    { id: 'li', label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { id: 'x', label: 'X', href: `https://twitter.com/intent/tweet?text=${t}&url=${u}` },
    { id: 'tg', label: 'Telegram', href: `https://t.me/share/url?url=${u}&text=${t}` },
    { id: 'fb', label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { id: 'mail', label: 'Email', href: `mailto:?subject=${t}&body=${encodeURIComponent(`${it.text}\n\n${url}`)}` }
  ];
}

export async function copy(text: string) {
  try { await navigator.clipboard.writeText(text); return true; } catch {}
  // older browsers and non-secure contexts
  const ta = Object.assign(document.createElement('textarea'), { value: text });
  ta.style.cssText = 'position:fixed;opacity:0'; document.body.append(ta); ta.select();
  const ok = document.execCommand('copy'); ta.remove(); return ok;
}

// ── branded posting ──
export type Platform = 'linkedin' | 'igstory' | 'fbpost' | 'fbstory' | 'fbreels' | 'tiktok' | 'threads' | 'x';
export const platforms: { id: Platform; label: string; format: 'story' | 'post' | 'card' | 'video'; limit?: number }[] = [
  { id: 'linkedin', label: 'LinkedIn', format: 'card', limit: 3000 },
  { id: 'igstory', label: 'IG Story', format: 'story' },
  { id: 'fbpost', label: 'FB Post', format: 'post' },
  { id: 'fbstory', label: 'FB Story', format: 'story' },
  { id: 'fbreels', label: 'FB Reels', format: 'video' },
  { id: 'tiktok', label: 'TikTok', format: 'video', limit: 2200 },
  { id: 'threads', label: 'Threads', format: 'card', limit: 500 },
  { id: 'x', label: 'X', format: 'card', limit: 280 }
];

const hashtag = (t: string) => '#' + t.split(/[-\s]+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join('');
export const hashtags = (it: ShareItem, n: number) => [...new Set([...(it.tags ?? []).slice(0, n).map(hashtag), '#CodingSkuy'])].join(' ');

/** A starting caption per platform; the reader edits it before posting. */
export function caption(it: ShareItem, p: Platform) {
  const url = shareUrl(it);
  if (p === 'fbpost' || p === 'fbreels' || p === 'tiktok') {
    const head = it.quote ? `“${it.quote}”\n\nDari "${it.title}"` : it.block ? `${it.blockTitle || it.title}\n\nDari "${it.title}"` : `${it.title}\n\n${it.text}`;
    // links in a TikTok caption can't be tapped: give an address short enough to type
    const more = p === 'tiktok' ? `Selengkapnya di ${location.host}` : `Selengkapnya: ${url}`;
    return `${head}\n\n${more}\n\n${hashtags(it, 3)}`;
  }
  if (it.block) {
    const t = it.blockTitle || it.title;
    // code in an image can't be copied: point to the article, where it can
    const from = it.blockKind === 'code' ? `Kode lengkapnya, siap di-copy, ada di artikel "${it.title}"` : `Dari artikel "${it.title}"`;
    if (p === 'linkedin') return `${t}\n\n${from}:\n${url}\n\n${hashtags(it, 3)} #khoirlabs`;
    if (p === 'threads') return `${t}\n\n${from}\n${url}`;
    if (p === 'x') return `${t}\n\n${it.blockKind === 'code' ? 'Kode lengkap: ' : ''}${url}\n${hashtags(it, 1)}`;
    return url;
  }
  if (it.quote) {
    const q = `“${it.quote}”`;
    if (p === 'linkedin') return `${q}\n\nDari artikel "${it.title}":\n${url}\n\n${hashtags(it, 3)} #khoirlabs`;
    if (p === 'threads') return `${q}\n\nDari "${it.title}"\n${url}`;
    if (p === 'x') {
      const tail = `\n\n${url}`;
      const room = 280 - xLength(tail);
      return (xLength(q) <= room ? q : [...q].slice(0, room - 2).join('').replace(/\s+\S*$/, '') + '…”') + tail;
    }
    return url;
  }
  if (p === 'linkedin') return `${it.title}\n\n${it.text}\n\nSelengkapnya di khoirlabs:\n${url}\n\n${hashtags(it, 3)} #khoirlabs`;
  if (p === 'threads') return `${it.title}\n\n${it.text}\n\n${url}`;
  if (p === 'x') {
    const tail = `\n\n${url}\n${hashtags(it, 1)}`;
    const room = 280 - xLength(tail);
    const head = it.title.length + 2 + it.text.length <= room ? `${it.title}\n\n${it.text}` : it.title;
    return head + tail;
  }
  return url; // stories: the link goes into a link sticker
}
/** X counts every link as 23 characters, whatever its real length. */
export const xLength = (s: string) => s.replace(/https?:\/\/\S+/g, 'x'.repeat(23)).length;

export function postUrl(it: ShareItem, p: Platform, text: string) {
  const t = encodeURIComponent(text);
  if (p === 'linkedin') return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl(it))}`;
  if (p === 'threads') return `https://www.threads.net/intent/post?text=${t}`;
  if (p === 'x') return `https://twitter.com/intent/tweet?text=${t}`;
  // these take no text or file from a link: the caption is copied and the file downloaded first
  if (p === 'fbpost') return 'https://www.facebook.com/';
  if (p === 'fbreels') return 'https://www.facebook.com/reels/create';
  if (p === 'tiktok') return 'https://www.tiktok.com/upload';
  return '';
}
