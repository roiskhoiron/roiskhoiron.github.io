// Writes the background music of a reel, on the device, so it is free of anyone's copyright.
// Each way of telling has its own mood. The tempo comes from reel.ts, which rounds every scene
// to whole beats: a new scene is always a downbeat with a new chord, the band joins after the
// hook, and the closing card is where the harmony comes home. Small sounds follow what moves on
// screen: bubbles pop, keys click while text is typed, big words land on a note.
import { RATE } from './mp4';
import { AT, REPLY, TYPE_AT, TYPE_SPEED, WORD, type Mood, type Reel, type Scene } from './reel';

// ── harmony: chords as steps above the key, without the root in the upper voices ──
type Chord = { root: number; up: number[] };
const C: Record<string, Chord> = {
  I: { root: 0, up: [4, 7, 11, 14] }, ii: { root: 2, up: [5, 9, 12, 16] }, iii: { root: 4, up: [7, 11, 14, 16] },
  IV: { root: 5, up: [9, 12, 16, 19] }, V: { root: 7, up: [11, 14, 19, 21] }, vi: { root: 9, up: [12, 16, 19, 21] }
};
const SONGS: Record<Mood, string[]> = {
  hangat: ['IV I V vi', 'I vi IV V', 'vi IV I V'],
  kutipan: ['I iii vi IV', 'IV V iii vi', 'vi IV I iii'],
  tegang: ['vi IV ii V', 'vi iii IV V', 'ii vi IV V'],
  lofi: ['ii V I vi', 'IV iii ii I', 'I vi ii V'],
  riang: ['I IV vi V', 'I V vi IV', 'IV I ii V'],
  malam: ['vi IV I V', 'vi iii IV I', 'IV vi iii V']
};
const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
/** Moves a note by octaves into the octave above `low`. */
const near = (m: number, low: number) => low + ((((m - low) % 12) + 12) % 12);

export type Sound = { left: Float32Array; right: Float32Array };

/** `pause` lets the page breathe between scenes. */
export async function compose(r: Reel, pause: () => Promise<void> = async () => {}): Promise<Sound> {
  const n = Math.round(r.dur * RATE), B = r.beat, mood = r.mood;
  let seed = r.seed; // the same piece always gets the same music
  const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  const pick = <T,>(a: T[]) => a[Math.floor(rnd() * a.length)];
  const key = 57 + Math.floor(rnd() * 6), song = pick(SONGS[mood]).split(' ').map((c) => C[c]);
  const left = new Float32Array(n), right = new Float32Array(n), hall = new Float32Array(n);

  // ── instruments: every note is written straight into the mix ──
  type Place = { t: number; v: number; pan?: number; send?: number };
  /** One decaying sine: a turning, shrinking arrow, two multiplications a sample. */
  const ring = ({ t, v, pan = 0, send = 0.2 }: Place, f: number, tau: number, attack = 0.004, stop = Infinity) => {
    if (f > 15000 || t < 0) return;
    const from = Math.round(t * RATE), w = (2 * Math.PI * f) / RATE, d = Math.exp(-1 / (tau * RATE)), c = Math.cos(w) * d, s = Math.sin(w) * d;
    const to = Math.min(n, from + Math.round(Math.min(tau * 7, stop + 0.12) * RATE)), up = Math.max(1, attack * RATE), off = from + stop * RATE, down = 0.12 * RATE;
    const l = v * Math.cos(((pan + 1) * Math.PI) / 4), q = v * Math.sin(((pan + 1) * Math.PI) / 4), m = v * send;
    let x = 0, y = 1;
    for (let i = from; i < to; i++) {
      const k = i - from, e = (k < up ? k / up : 1) * (i > off ? Math.max(0, 1 - (i - off) / down) : 1), z = x * e;
      left[i] += z * l; right[i] += z * q; hall[i] += z * m;
      const a = x * c + y * s; y = y * c - x * s; x = a;
    }
  };
  /** Noise through a band of the spectrum that may slide from `f` to `g`. */
  const air = ({ t, v, pan = 0, send = 0.1 }: Place, tau: number, f: number, q: number, kind: 'low' | 'band' | 'high', g = f, swell = 0) => {
    if (t < 0) return;
    const from = Math.round(t * RATE), to = Math.min(n, from + Math.round((swell + tau * 6) * RATE)), top = swell * RATE;
    const l = v * Math.cos(((pan + 1) * Math.PI) / 4), h = v * Math.sin(((pan + 1) * Math.PI) / 4), damp = 1 / q;
    let low = 0, band = 0, k = 0;
    for (let i = from; i < to; i++) {
      const a = i - from;
      if (a % 32 === 0) { const s = top ? (a < top ? a / top : Math.max(0, 1 - (a - top) / (0.5 * RATE))) : 0; k = 2 * Math.sin(Math.PI * Math.min(0.16, (f * Math.pow(g / f, s)) / RATE)); }
      const x = rnd() * 2 - 1, e = a < top ? (a / top) ** 2 : Math.exp(-(a - top) / (tau * RATE)) * (top ? 1 : Math.min(1, a / 40));
      low += k * band; const high = x - low - damp * band; band += k * high;
      const z = (kind === 'low' ? low : kind === 'band' ? band * damp : high) * e;
      left[i] += z * l; right[i] += z * h; hall[i] += z * v * send;
    }
  };
  /** A tone that falls or rises to its pitch: drums and bubbles. */
  const drop = ({ t, v, pan = 0, send = 0.05 }: Place, f: number, g: number, slide: number, tau: number) => {
    if (t < 0) return;
    const from = Math.round(t * RATE), to = Math.min(n, from + Math.round(tau * 7 * RATE)), l = v * Math.cos(((pan + 1) * Math.PI) / 4), q = v * Math.sin(((pan + 1) * Math.PI) / 4);
    let ph = 0;
    for (let i = from; i < to; i++) {
      const s = (i - from) / RATE; ph += (2 * Math.PI * (g + (f - g) * Math.exp(-s / slide))) / RATE;
      const z = Math.sin(ph) * Math.exp(-s / tau) * Math.min(1, s / 0.003);
      left[i] += z * l; right[i] += z * q; hall[i] += z * v * send;
    }
  };
  // struck strings: high partials are weaker when played softly, and die first
  const piano = (t: number, m: number, v: number, len = 1, pan = 0) => {
    const f = hz(m), long = len * 0.55 * Math.pow(2, (64 - m) / 24), soft = 0.32 + v;
    for (let k = 1; k <= 7; k++) {
      const a = v * Math.pow(soft, k - 1) * [0, 1, 0.8, 0.5, 0.45, 0.3, 0.25, 0.2][k], g = f * k * Math.sqrt(1 + 0.0004 * k * k);
      ring({ t, v: a * 0.6, pan, send: 0.3 }, g * 0.9994, long / (0.6 + k * 0.4), 0.005);
      if (k < 3) ring({ t, v: a * 0.4, pan: -pan, send: 0.3 }, g * 1.0008, (long * 1.5) / k, 0.005);
    }
    air({ t, v: v * 0.12, pan, send: 0.2 }, 0.012, 1100, 0.9, 'band'); // the hammer
  };
  const pad = (t: number, len: number, notes: number[], v: number, bright: number) => notes.forEach((m, i) => {
    for (let k = 1; k <= 6; k++) {
      const f = hz(m) * k, a = (v / k) * 1.3 / (1 + (f / bright) ** 2);
      if (a > v * 0.01) for (const side of [-1, 1]) ring({ t, v: a, pan: side * (0.75 - i * 0.12), send: 0.6 }, f * (1 + side * 0.0028), 60, Math.min(0.8, len / 2), len);
    }
  });
  const bass = (t: number, m: number, v: number, len: number) => [1, 0.45, 0.22, 0.08].forEach((a, k) => ring({ t, v: v * a, send: 0.02 }, hz(m) * (k + 1), (0.9 + len) / (1 + k * 0.7), 0.01, len));
  const mallet = (t: number, m: number, v: number, pan = 0) => { ring({ t, v, pan, send: 0.3 }, hz(m), 0.26, 0.002); ring({ t, v: v * 0.3, pan, send: 0.3 }, hz(m) * 3.98, 0.07, 0.002); ring({ t, v: v * 0.12, pan }, hz(m) * 9.2, 0.02, 0.001); };
  const bell = (t: number, m: number, v: number, pan = 0.2) => [[1, 1, 0.9], [2.001, 0.4, 0.6], [3.01, 0.25, 0.35], [5.4, 0.1, 0.12]].forEach(([k, a, tau]) => ring({ t, v: v * a, pan, send: 0.8 }, hz(m) * k, tau, 0.003));
  const kick = (t: number, v: number) => { drop({ t, v }, 170, 50, 0.028, 0.12); air({ t, v: v * 0.12 }, 0.006, 2500, 1, 'band'); };
  const snap = (t: number, v: number) => { air({ t, v: v * 1.6, pan: 0.1, send: 0.35 }, 0.045, 1700, 1.2, 'band'); air({ t: t + 0.011, v: v * 0.7, pan: -0.15, send: 0.3 }, 0.03, 3200, 0.8, 'high'); };
  const hat = (t: number, v: number, pan = 0.3) => air({ t, v, pan, send: 0.05 }, 0.018, 7000, 0.8, 'high');
  const click = (t: number, v: number) => air({ t, v: v * 2.2, pan: rnd() * 0.5 - 0.25 }, 0.007, 2000 + rnd() * 1500, 2.5, 'band');
  const pop = (t: number, v: number, up: boolean) => drop({ t, v, pan: up ? 0.3 : -0.3, send: 0.25 }, up ? 480 : 340, up ? 1200 : 860, 0.03, 0.045);
  const boom = (t: number, v: number) => { drop({ t, v, send: 0.35 }, 110, 42, 0.09, 0.4); air({ t, v: v * 0.5, send: 0.5 }, 0.09, 420, 0.8, 'low'); };
  /** Air that swells into a change of scene and sweeps away with it. */
  const whoosh = (t: number, v: number) => air({ t: t - 0.42, v: v * 1.5, send: 0.3 }, 0.12, 350, 0.9, 'band', 2600, 0.48);
  /** A melody that moves to the nearest note of each new chord, so it sings instead of jumping. */
  let voice = 76;
  const sing = (t: number, up: number[], v: number) => {
    const choice = up.flatMap((m) => [m, m + 12]).filter((m) => m !== voice && m > 66 && m < 85).sort((a, b) => Math.abs(a - voice) - Math.abs(b - voice));
    voice = choice[rnd() < 0.7 ? 0 : 1] ?? voice; piano(t, voice, v, 1.3, 0.1);
  };
  const phrase = pick([[0, 1.5, 3], [0.5, 1.5, 2.5], [0, 2, 3], [1, 2, 3.5]]);

  // ── the arrangement ──
  /** One chord for `len` beats. `lift` grows from 0 in the hook to 1 at the last point. */
  function bar(t: number, len: number, c: Chord, lift: number, s: Scene, first: boolean) {
    const up = c.up.map((u) => near(key + u, 60)).sort((a, b) => a - b), root = near(key + c.root, 36), dur = len * B;
    const band = lift > 0, at = (beat: number, f: (t: number) => void) => { if (beat < len - 0.01) f(t + beat * B); };
    if (mood === 'hangat' || mood === 'kutipan') {
      const slow = mood === 'kutipan', step = slow ? 1 : 0.5, run = [0, 2, 1, 3, 2, 1, 3, 1];
      pad(t, dur, up.slice(0, 3), 0.03 + lift * 0.012, 800 + lift * 500);
      piano(t, root + 12, 0.2, 1.4, -0.2);
      for (let i = 0; i * step < len; i++) at(i * step, (u) => piano(u + rnd() * 0.012, up[run[i % 8]], 0.13 + (i % 4 === 0 ? 0.05 : 0) + rnd() * 0.03, 1, 0.25));
      if (!slow && band) {
        bass(t, root, 0.3, Math.min(dur, B * 1.8)); at(2, (u) => bass(u, root, 0.24, B * 1.5));
        for (let b = 0; b < len; b++) { at(b, (u) => (b % 2 ? snap(u, 0.1) : kick(u, 0.4))); at(b + 0.5, (u) => hat(u, 0.035)); }
      } else if (first || !slow) bass(t, root, 0.18, dur * 0.8);
      if (slow || lift > 0.3) phrase.forEach((b, i) => at(b, (u) => sing(u, up, slow ? 0.24 : 0.2 + lift * 0.05 - i * 0.02)));
    } else if (mood === 'tegang') {
      pad(t, dur, up.slice(0, 3), 0.035 + lift * 0.015, 600 + lift * 1100);
      for (let i = 0; i < len * 2; i++) at(i / 2, (u) => bass(u, root + (i % 4 === 3 ? 12 : 0), band ? 0.26 : 0.16, B * 0.35));
      for (let b = 0; b < len; b++) at(b, (u) => { mallet(u, 84, 0.05, b % 2 ? 0.4 : -0.4); if (band) kick(u, 0.34); }); // the clock
      if (band) for (let i = 0; i < len * 4; i++) at(i / 4, (u) => hat(u, (i % 4 === 2 ? 0.05 : 0.02) * (0.6 + lift), i % 2 ? 0.35 : -0.35));
      at(0, (u) => up.slice(0, 3).forEach((m) => piano(u, m, 0.15, 1.3)));
      if (band) phrase.forEach((b) => at(b, (u) => sing(u, up, 0.16 + lift * 0.08)));
    } else if (mood === 'lofi') {
      const g = 2 / 3; // swung: the words land in thirds of a beat
      up.forEach((m, i) => piano(t + i * 0.014, m, 0.15, 1, (i - 1.5) * 0.15)); at(1 + g, (u) => up.slice(1).forEach((m) => piano(u, m, 0.09, 0.5)));
      bass(t, root, 0.32, B * 1.3); at(1 + g, (u) => bass(u, root + 7, 0.2, B * 0.5));
      if (band) for (let b = 0; b < len; b++) { at(b, (u) => { if (b % 2) snap(u, 0.15); else kick(u, 0.46); hat(u, 0.03); }); at(b + g, (u) => hat(u, 0.045)); }
    } else if (mood === 'riang') {
      pad(t, dur, up.slice(0, 2), 0.022, 1000);
      const run = [0, 2, 3, 1, 2, 0, 3, 2];
      for (let i = 0; i < len * 2; i++) at(i / 2, (u) => { if (i % 8 !== 5) mallet(u, up[run[i % 8]] + 12, 0.13 + (i % 4 ? 0 : 0.05), i % 2 ? 0.35 : -0.35); });
      bass(t, root, 0.28, B * 0.8); at(1.5, (u) => bass(u, root + 7, 0.2, B * 0.4)); at(2, (u) => bass(u, root, 0.26, B * 0.8));
      if (band) for (let b = 0; b < len; b++) { at(b, (u) => (b % 2 ? snap(u, 0.11) : kick(u, 0.36))); at(b + 0.5, (u) => hat(u, 0.035, -0.3)); }
    } else {
      pad(t, dur, up.slice(0, 3), 0.045, 700 + lift * 600); bass(t, root, 0.24, dur * 0.9);
      const run = [0, 2, 1, 3, 2, 3, 1, 2];
      for (let i = 0; i < len * 4; i++) at(i / 4, (u) => mallet(u, up[run[i % 8]] + (i % 8 > 5 ? 12 : 0), (0.045 + 0.05 * lift) * (i % 4 ? 0.7 : 1), Math.sin(i * 0.8) * 0.6));
      if (band) for (let b = 0; b < len; b++) at(b, (u) => { if (b % 2 === 0) kick(u, 0.3); else snap(u, 0.05); });
    }
    if (first && s.kind === 'count') { boom(t + AT, 0.5); [0, 2].forEach((i) => bell(t + AT, up[i] + 12, 0.07)); }
    if (first && s.kind === 'chat') { pop(t + AT, 0.22, false); if (s.text) pop(t + AT + REPLY, 0.22, true); }
    if (first && s.kind === 'point') bell(t + AT, up[2] + 12, 0.05);
    if (first && s.kind === 'word') s.title.split(' ').forEach((_, i) => mallet(t + (i + 1) * WORD, up[(i * 2) % 4] + (i % 3 === 2 ? 24 : 12), 0.12, i % 2 ? 0.3 : -0.3));
    if (first && s.kind === 'term') for (let i = 0; i < s.title.length + (s.text?.length ?? 0); i += 3) if (rnd() > 0.15) click(t + TYPE_AT + i / TYPE_SPEED, 0.05 + rnd() * 0.05);
  }

  const parts = r.scenes.length - 1; let t = 0, turn = 0;
  for (const [i, s] of r.scenes.entries()) {
    await pause();
    const beats = Math.round(s.dur / B);
    if (i) whoosh(t, mood === 'kutipan' ? 0.05 : mood === 'lofi' ? 0.05 : 0.11);
    if (i === parts) { // home
      const up = C.I.up.map((u) => near(key + u, 60)).sort((a, b) => a - b), root = near(key, 36);
      if (mood !== 'kutipan') kick(t, 0.4); bass(t, root, 0.32, s.dur * 0.6); pad(t, s.dur - 1.4, up.slice(0, 3), 0.05, 1300);
      [root + 12, ...up].forEach((m, j) => piano(t + j * 0.05, m, 0.18, 1.7, (j - 2) * 0.12));
      [0, 1, 2, 3].forEach((j) => bell(t + (j + 1) * B * 0.5, up[j] + 12, 0.06, j * 0.15 - 0.2));
    } else for (let b = 0, len = 0; b < beats; b += len) {
      len = beats - b > 5 ? 4 : beats - b;
      await pause();
      const last = i === parts - 1 && b + len >= beats;
      bar(t + b * B, len, last && i ? C.V : song[turn++ % song.length], parts > 1 ? i / (parts - 1) : 0.5, s, b === 0);
    }
    t += s.dur;
  }

  // ── the room: echoes that feed themselves and lose their top, then two smears per side ──
  for (const [side, o] of [left, right].entries()) {
    await pause();
    const comb = [1557, 1617, 1491, 1422, 1277, 1356].map((d) => ({ b: new Float32Array(d + side * 23), p: 0, low: 0 })), all = [556, 441].map((d) => ({ b: new Float32Array(d + side * 23), p: 0 }));
    for (let i = 0; i < n; i++) {
      let y = 0;
      for (const c of comb) { const z = c.b[c.p]; y += z; c.low += (z - c.low) * 0.62; c.b[c.p] = hall[i] + c.low * 0.86; if (++c.p === c.b.length) c.p = 0; }
      for (const a of all) { const z = a.b[a.p]; a.b[a.p] = y + z * 0.5; y = z - y * 0.5; if (++a.p === a.b.length) a.p = 0; }
      o[i] += y * 0.09;
    }
  }
  await pause();
  // tuned for phone speakers: less of the lowest notes, more presence and air
  for (const d of [left, right]) {
    let deep = 0, mid = 0, top = 0;
    for (let i = 0; i < n; i++) { const x = d[i]; deep += (x - deep) * 0.018; mid += (x - mid) * 0.12; top += (x - top) * 0.45; d[i] = x - deep * 0.45 + (x - mid) * 0.9 + (x - top) * 1.3; }
  }
  // the same loudness for every piece, rounded peaks, and an ending that fades
  let sum = 0;
  for (let i = 0; i < n; i++) sum += left[i] * left[i] + right[i] * right[i];
  const loud = 0.13 / Math.sqrt(sum / (2 * n) || 1), fade = 1.1 * RATE;
  for (const d of [left, right]) for (let i = 0; i < n; i++) d[i] = Math.tanh(d[i] * loud * 1.1) * 0.86 * Math.min(1, (n - i) / fade);
  return { left, right };
}
