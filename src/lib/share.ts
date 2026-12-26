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

export function linkTargets(it: ShareItem) {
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
// The studio asks where and what; which editor opens (feed, reel, story) is chosen in the app itself.
export type Target = 'linkedin' | 'instagram' | 'facebook' | 'tiktok' | 'youtube' | 'threads' | 'x';
export type Kind = 'video' | 'gambar' | 'teks';
/** `kinds`: what the target can take from outside, best first. */
export const targets: { id: Target; label: string; kinds: Kind[]; limit?: number }[] = [
  { id: 'linkedin', label: 'LinkedIn', kinds: ['gambar', 'video', 'teks'], limit: 3000 },
  { id: 'instagram', label: 'Instagram', kinds: ['gambar', 'video'], limit: 2200 },
  { id: 'facebook', label: 'Facebook', kinds: ['gambar', 'video', 'teks'] },
  { id: 'tiktok', label: 'TikTok', kinds: ['video', 'gambar'], limit: 2200 },
  { id: 'youtube', label: 'YouTube Shorts', kinds: ['video'], limit: 100 }, // the title: the one field Shorts requires
  { id: 'threads', label: 'Threads', kinds: ['teks', 'gambar', 'video'], limit: 500 },
  { id: 'x', label: 'X', kinds: ['teks', 'gambar', 'video'], limit: 280 }
];
export const KINDS: { id: Kind; label: string }[] = [{ id: 'video', label: 'Video' }, { id: 'gambar', label: 'Gambar' }, { id: 'teks', label: 'Teks' }];

const hashtag = (t: string) => '#' + t.split(/[-\s]+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join('');
export const hashtags = (it: ShareItem, n: number) => [...new Set([...(it.tags ?? []).slice(0, n).map(hashtag), '#CodingSkuy'])].join(' ');

/** Where a post starts on the web. Threads and X take the text; the others get it from the clipboard. */
export function composeUrl(t: Target, text: string) {
  const q = encodeURIComponent(text);
  return { linkedin: 'https://www.linkedin.com/feed/?shareActive=true', instagram: 'https://www.instagram.com/', facebook: 'https://www.facebook.com/',
    tiktok: 'https://www.tiktok.com/upload', youtube: 'https://www.youtube.com/upload', threads: `https://www.threads.net/intent/post?text=${q}`, x: `https://twitter.com/intent/tweet?text=${q}` }[t];
}
