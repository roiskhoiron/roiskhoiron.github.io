// The signature pair follows the page (Konsol on home, Jajanan elsewhere); the remix button
// swaps in one of the extra palettes. First paint is handled by the inline script in index.html.
import { writable } from 'svelte/store';

type Palette = { name: string; bg: string; fg: string; card: string; a1: string; a2: string; a3: string };
type KL = { palettes: Palette[]; index: number; auto: boolean; signature: () => number; apply: (n: number) => void; pick: (n: number) => void };
const kl = (): KL => (window as unknown as { __KL: KL }).__KL;

export const paletteName = writable(typeof window === 'undefined' ? '' : kl().palettes[kl().index].name);

/** Follow the page while the signature pair is active; call after every route change. */
export function syncPalette() {
  const k = kl(), n = k.signature();
  if (!k.auto || k.index === n) return;
  k.apply(n); paletteName.set(k.palettes[n].name);
}
export function pickPalette(n: number) { kl().pick(n); paletteName.set(kl().palettes[n].name); }

/** Deal the next palette; the new colours flood out in a circle from the click point. */
export function remix(x = innerWidth / 2, y = innerHeight / 2) {
  const k = kl();
  const next = k.index < 2 ? 2 : k.index + 1 < k.palettes.length ? k.index + 1 : k.signature();
  const swap = () => pickPalette(next);
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
  if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return swap();
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  doc.startViewTransition(swap).ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 650, easing: 'cubic-bezier(.2,.8,.2,1)', pseudoElement: '::view-transition-new(root)' }
    );
  }).catch(() => {});
}
