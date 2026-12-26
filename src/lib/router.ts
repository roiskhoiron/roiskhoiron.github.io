// Hash router. Every navigation goes through the URL so Back/Forward, deep links
// and the command palette share one code path.
import { writable } from 'svelte/store';
import { videosData } from './data';
import { isPoint } from './points';
import { findDeck, findPost, findNote } from './content';
import { toTop } from './scroll';

export type View = 'home' | 'about' | 'decks' | 'videos' | 'posts' | 'blog' | 'deck' | 'post' | 'article' | 'video' | 'designsystem';
export type Route = { view: View; slug: string; page: number };

export const pages = ['home', 'about', 'decks', 'videos', 'posts', 'blog'] as const;
export const parentOf: Record<string, string> = { deck: 'decks', post: 'posts', article: 'blog', video: 'videos' };

/** The first version of the journey had one page per plan week ("cerita-08-…"); those links open the part that replaced it. */
const moved = (slug: string) => {
  const week = +(/^cerita-(\d\d)-/.exec(slug)?.[1] ?? 0);
  if (!week) return slug;
  return ['membangun-1-kebutuhan', 'membangun-2-estimasi', 'membangun-3-rilis', 'memperbaiki-1-reproduksi', 'memperbaiki-2-insiden', 'memperbaiki-3-debugging',
    'merawat-1-warisan', 'merawat-2-utang', 'merawat-3-menua', 'bertumbuh-1-bahasa', 'bertumbuh-2-review', 'bertumbuh-3-bertahan'][[5, 9, 14, 18, 22, 27, 31, 35, 40, 44, 48, 53].findIndex((w) => week < w)] ?? slug;
};

export function parse(hash: string): Route {
  const [head, raw = ''] = (hash.replace(/^#/, '') || 'home').split('/');
  const slug = moved(raw);
  const paged = /^page-(\d+)$/.exec(slug);
  if (slug && !paged) {
    if (head === 'decks' && findDeck(slug)) return { view: 'deck', slug, page: 1 };
    if (head === 'posts' && findPost(slug)) return { view: 'post', slug, page: 1 };
    if (head === 'blog' && (findNote(slug) || isPoint(slug))) return { view: 'article', slug, page: 1 };
    if (head === 'videos' && videosData.some((v) => v.id === slug)) return { view: 'video', slug, page: 1 };
  }
  // /designsystem is also served as a real path (see scripts/share-pages.ts)
  const onDsPath = typeof location !== 'undefined' && /\/designsystem\/?$/.test(location.pathname) && !hash.replace(/^#/, '');
  if (head === 'designsystem' || onDsPath) return { view: 'designsystem', slug: '', page: paged ? Math.max(1, +paged[1]) : 1 };
  const view = (pages as readonly string[]).includes(head) ? (head as View) : 'home';
  return { view, slug: '', page: paged ? Math.max(1, +paged[1]) : 1 };
}

export const route = writable<Route>(parse(typeof location === 'undefined' ? '' : location.hash));

export function go(hash: string) {
  if (location.hash.replace(/^#/, '') === hash) toTop();
  else location.hash = hash;
}

/** The list page (with its page number) the reader last saw, so "back" returns there. */
const lastList: Record<string, string> = {};
export const listHash = (section: string) => lastList[section] ?? section;

export function startRouter() {
  let current = parse(location.hash);
  const remember = (r: Route) => { if (r.view === 'decks' || r.view === 'posts' || r.view === 'blog') lastList[r.view] = location.hash.replace(/^#/, '') || r.view; };
  remember(current);
  const on = () => {
    const next = parse(location.hash);
    // flipping pages keeps the reader in place; the pager glides to the list itself
    const samePage = next.view === current.view && next.slug === current.slug;
    current = next;
    remember(next);
    route.set(next);
    if (!samePage) toTop();
  };
  window.addEventListener('hashchange', on);
  return () => window.removeEventListener('hashchange', on);
}
