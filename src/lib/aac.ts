// A small AAC-LC encoder (44.1 kHz, stereo). Browsers can't be relied on for one: Firefox, Linux
// and older iPhones have none, and the social apps want AAC. Long blocks only, mid/side stereo,
// about 200 kbps; plenty for the soft music in music.ts, which is all it is used for.
import { PACKET } from './mp4';

// Huffman tables of ISO/IEC 14496-3, each entry "length << 20 | code" in base 36
const PACKED: Record<string, string> = {
  sf: 'be5t4 be5t2 be5t3 be5t1 c696d c6969 c6965 c696e c6966 c6967 c6968 c696k c696l c696n c696m c696f c696g c696j c696h be5t0 c696i be5sz aovlb aovlc a0zxx aovla a0zxu a0zxv a0zxw a0zxt 9dtkm 9dtkn 8qzuh 8qzud 8qzuf 8qzub 8qzue 8qzua 84cfr 84cfp 7hs6x 7hs6v 7hs6u 6v9ix 7hs6s 6v9iw 68rnd 68rnb 68rn9 5ma60 5ma5z 4zsvu 4zsvs 4zsvq 4dbp5 3quka 3quk8 34dga 2hwcr 1vf9g mh34 2hwcq 2hwcs 34dgb 3quk9 3qukb 4dbp4 4dbp6 4zsvr 4zsvt 5ma5y 5ma61 68rn8 68rna 68rnc 6v9it 6v9is 6v9iu 6v9iv 7hs6t 7hs6w 84cfo 84cfq 84cfs 8qzug 8qzuc a0zxs 9dtkk a0zxy 9dtkl be5sy c695l c695m c695n c695o c695p c695q c695k c695e c695f c695g c695h c695i c696a c695r c695z c6960 c6961 c6962 c6963 c695y c695s c695t c695u c695v c695w c695x c695j c6964 c696c c696b',
  1: '6v9iw 5ma5t 6v9j1 68rn9 4dboo 68rn4 6v9iv 5ma5o 6v9it 68rn5 4dboy 68rn8 4dbp0 34dg1 4dbp2 5ma5n 4dbos 68rna 6v9j0 5ma5d 6v9ip 5ma5s 4dboh 5ma5y 6v9iq 5ma5m 6v9iz 5ma5u 4dbop 5ma5p 4dbp3 34dg7 4dbov 5ma5i 4dbok 5ma5h 4dbon 34dg5 4dboi 34dg2 mh34 34dg4 4dbol 34dg6 4dbot 5ma5l 4dboj 5ma5g 4dbor 34dg3 4dbox 5ma5f 4dbow 5ma5v 6v9j2 5ma5j 6v9ir 5ma5r 4dbog 5ma5q 6v9io 5ma5e 6v9iy 68rn7 4dboq 5ma5k 4dbp1 34dg0 4dboz 5ma5w 4dbou 68rnb 6v9iu 5ma5c 6v9ix 68rn6 4dbom 5ma5x 6v9j3 5ma5z 6v9is',
  3: 'mh34 2hwcp 4zsvj 2hwcr 34dg9 4zsvk 5ma5n 5ma5i 68rn6 2hwcq 3quk5 5ma5r 3quk4 3quk7 5ma5l 5ma5p 5ma5j 68rn7 5ma5q 68rn1 84cfu 5ma5o 5ma5u 6v9ix 6v9iw 68rnc 7hs6w 2hwco 3quk8 68rna 3quk6 4dbp1 68rn5 68rmz 68rn0 7hs6s 34dg8 4dbp2 6v9is 3quk9 4dbp0 68rn3 5ma5v 5ma5w 6v9iu 5ma5k 68rmy 84cfw 4zsvm 5ma5t 7hs6z 68rn9 6v9ir 7hs70 4zsvi 68rnb 9dtku 5ma5s 6v9it 9dtkt 84cfv 8qzui a0zy7 4zsvl 68rn4 8qzuk 5ma5m 68rn2 8qzuj 7hs6u 7hs6y 9dtks 6v9iq 7hs6t a0zy6 68rn8 6v9iv 9dtkr 7hs6v 7hs6x 9dtkq',
  5: '84cfz 7hs6v 6v9is 6v9ig 68rn5 6v9im 6v9ix 7hs6w 84cfx 7hs71 6v9ip 68rmw 5ma5k 4zsvk 5ma5o 68rn2 6v9iq 7hs6y 7hs6s 68rn3 5ma5u 4zsvc 4dbow 4zsvg 5ma5s 68rmy 6v9ir 6v9ij 5ma5n 4zsve 34dga 2hwco 34dg9 4zsvi 5ma5r 6v9il 68rn4 4zsvm 4dboz 2hwcr mh34 2hwcq 4dbox 4zsvn 6v9ih 6v9in 5ma5q 4zsvj 34dg8 2hwcp 34dgb 4zsvf 5ma5l 6v9ik 6v9iu 68rmz 5ma5v 4zsvh 4dboy 4zsvd 5ma5t 68rn1 6v9iv 7hs6u 6v9io 68rmx 5ma5p 4zsvl 5ma5m 68rn0 6v9iw 7hs6x 84cfw 7hs70 7hs6t 6v9ii 68rn7 68rn6 6v9it 7hs6z 84cfy',
  7: 'mh34 1vf9h 3quk7 4dbp0 4zsvm 5ma5n 68rn1 6v9iv 1vf9g 2hwcs 3quk5 4dbox 4zsvg 4zsvi 5ma5q 5ma5x 3quk6 3quk4 4dboy 4zsve 4zsvl 5ma5l 5ma5v 68rn9 4dboz 4dbow 4zsvf 4zsvk 5ma5t 5ma5s 68rn0 68rne 4zsvn 4zsvh 5ma5k 5ma5r 68rn3 68rn5 68rnd 6v9iz 5ma5p 4zsvj 5ma5m 5ma5u 68rn7 68rnc 6v9ix 6v9j0 68rn2 5ma5o 5ma5w 68rn8 68rnb 6v9iw 7hs71 7hs72 6v9iu 68rn4 68rn6 68rna 6v9iy 6v9j1 7hs70 7hs73',
  9: 'mh34 1vf9h 3quk7 4zsvb 5ma5a 68rm6 68rmh 6v9hk 6v9hp 7hs5k 7hs65 84cf8 84cfg 1vf9g 2hwcs 3quk5 4dboy 4zsve 4zsvh 5ma5e 68rm9 68rmb 68rmo 6v9i0 7hs5r 7hs5x 3quk6 3quk4 4dbox 4zsvc 4zsvg 5ma5d 68rm7 68rml 68rmj 6v9hs 7hs5j 7hs5w 7hs6c 4zsva 4dbow 4zsvd 5ma59 5ma5f 68rma 68rmk 6v9ho 6v9hm 6v9i6 7hs60 7hs6i 84cez 5ma5b 4zsvf 5ma58 5ma5i 68rmd 68rmm 6v9hn 6v9i5 6v9i4 7hs5p 7hs6a 7hs6f 84cf5 68rm8 5ma5c 5ma5g 68rme 6v9hh 6v9ht 6v9i3 7hs5u 6v9i8 7hs61 7hs6j 84cf7 84cfd 6v9hg 5ma5h 68rmf 6v9hi 6v9hr 6v9i2 7hs5n 7hs62 7hs6b 7hs6h 84cfa 84cfn 84cfr 6v9hv 68rmg 68rmp 6v9hw 6v9i1 7hs5v 7hs66 84cf1 84cex 84cf6 84cfe 84cfl 84cfq 6v9hu 68rmc 68rmi 6v9hj 6v9hz 6v9ia 7hs5q 7hs63 84cew 84cfi 8qzu8 84cfo 8qzua 6v9i9 68rmn 6v9hl 6v9hy 7hs5m 7hs5s 7hs6d 7hs6e 84cff 84cfj 8qzub 8qzuc 8qzud 7hs68 6v9hq 6v9hx 7hs5i 7hs5t 7hs69 84cf4 84cfc 84cfk 8qzu9 8qzug 8qzue 9dtks 7hs6g 6v9i7 7hs5l 7hs5z 7hs64 84cf0 84cf3 84cfh 84cfp 8qzuh 8qzuj 9dtkt 9dtku 84cfb 7hs5o 7hs5y 7hs67 84cf2 84cey 84cf9 84cfm 8qzui 8qzuf 8qzuk 8qzul 9dtkv',
  11: '2hwcg 34dfq 3qujd 4dbnh 4zst8 4zsue 5ma3r 68rkg 68rlu 68rmn 6v9ie 6v9ir 7hs6z 6v9ik 7hs6y 7hs72 68rke 34dfp 2hwch 34dfs 3quj8 4dbnb 4dbnm 4zssy 4zstr 5ma35 5ma3p 5ma45 68rku 68rls 68rky 68rm5 6v9hy 4zstq 3qujb 34dfr 34dft 3qujc 4dbnd 4dbnk 4zssu 4zstf 4zsu0 5ma3d 5ma3w 5ma4h 68rld 68rkm 68rlq 68rm2 4zst9 4dbng 3quj9 3quja 3quje 4dbnf 4dbno 4zssx 4zsth 4zsu6 5ma3a 5ma3y 5ma49 68rkx 68rkh 68rl1 68rmd 4zst0 4zst6 4dbna 4dbnc 4dbne 4dbnl 4zsss 4zst7 4zsts 4zsub 5ma3i 5ma3v 5ma4c 68rkv 68rkf 68rl5 68rm7 4zssz 4zsu7 4dbni 4dbnj 4dbnn 4dbnp 4zsta 4zstj 4zsu1 5ma38 5ma3m 5ma4a 5ma4j 68rl2 68rl3 68rln 68rmc 4zstb 5ma3k 4zssv 4zsst 4zssw 4zst4 4zsti 4zsty 4zsuc 5ma3j 5ma3z 5ma4f 68rkp 68rlr 68rlg 68rm1 68rmv 4zstk 5ma46 4zstn 4zstg 4zstm 4zstu 4zsua 4zsud 5ma3c 5ma3o 5ma48 68rkc 68rl0 68rlw 68rly 68rml 68rmw 4zstp 68rlb 5ma36 4zsu5 4zsu4 5ma32 5ma3b 5ma3e 5ma3n 5ma41 68rkd 68rko 68rlj 68rmb 68rm9 68rmj 6v9i5 4zstw 68rmm 5ma3t 5ma3f 5ma3g 5ma3l 5ma3u 5ma3x 5ma43 68rkb 68rle 68rlk 68rm6 68rmp 68rmo 6v9hu 6v9id 4zstz 6v9ib 5ma4b 5ma3s 5ma3q 5ma40 5ma42 5ma47 68rkr 68rkq 68rlm 68rlh 68rme 6v9hz 68rms 6v9i0 6v9ii 4zsu2 6v9ig 68rkw 5ma4d 5ma44 68rka 5ma4k 68rki 68rl6 68rlc 68rlo 68rmf 6v9hw 6v9i4 6v9i3 6v9hx 6v9io 4zsu9 6v9iz 68rm0 68rkz 68rkl 68rkt 68rl8 68rla 68rlx 68rmg 68rmq 68rmu 6v9ic 6v9if 6v9i8 6v9ih 6v9iv 5ma34 6v9iq 68rkj 5ma4e 5ma4g 68rkk 68rkn 68rl9 68rlv 68rlt 68rma 6v9i2 6v9i1 6v9i7 6v9ij 6v9is 6v9iy 5ma39 6v9iw 68rlp 68rks 68rl7 68rl4 68rlf 68rll 68rm8 68rmr 68rmt 6v9ia 6v9i6 6v9il 6v9ip 6v9ix 6v9j0 5ma37 7hs71 68rmk 68rli 68rlz 68rm4 68rm3 68rmh 68rmi 6v9hv 6v9i9 6v9im 6v9in 6v9it 6v9iu 7hs70 7hs73 5ma3h 5ma4i 4zstx 4zstd 4zst2 4zst3 4zst1 4zst5 4zstc 4zste 4zsto 4zstl 4zstt 4zstv 4zsu3 4zsu8 5ma33 34dfo'
};
const T = Object.fromEntries(Object.entries(PACKED).map(([k, v]) => [k, v.split(' ').map((x) => parseInt(x, 36))]));
const BANDS = [0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72, 80, 88, 96, 108, 120, 132, 144, 160, 176, 196, 216, 240, 264, 292, 320, 352, 384, 416, 448, 480, 512, 544, 576, 608, 640, 672, 704, 736, 768, 800, 832, 864, 896, 928, 1024];
const TOP = 42; // bands sent: up to about 16.5 kHz
/** Codebooks used: number, values per code word, largest value, base of the index. 1 and 5 carry the signs themselves. */
const BOOKS = [[1, 4, 1, 3], [3, 4, 2, 3], [5, 2, 4, 9], [7, 2, 7, 8], [9, 2, 12, 13], [11, 2, 8191, 17]] as const;

class Bits {
  buf = new Uint8Array(4096); n = 0;
  put(v: number, len: number) {
    if (this.n + len > this.buf.length * 8) { const b = new Uint8Array(this.buf.length * 2); b.set(this.buf); this.buf = b; }
    for (let i = len - 1; i >= 0; i--, this.n++) if ((v >>> i) & 1) this.buf[this.n >> 3] |= 128 >> (this.n & 7);
  }
  code(e: number) { this.put(e & 0xfffff, e >>> 20); }
  done() { return this.buf.slice(0, (this.n + 7) >> 3); }
}

// ── MDCT of 2048 samples into 1024, through a 512-point complex FFT ──
const N = 2048, M = N / 4;
const win = Float64Array.from({ length: N }, (_, i) => Math.sin((Math.PI / N) * (i + 0.5)));
const twC = Float64Array.from({ length: M }, (_, i) => Math.cos((2 * Math.PI * (i + 0.125)) / N));
const twS = Float64Array.from({ length: M }, (_, i) => Math.sin((2 * Math.PI * (i + 0.125)) / N));
const fC = Float64Array.from({ length: M / 2 }, (_, i) => Math.cos((2 * Math.PI * i) / M));
const fS = Float64Array.from({ length: M / 2 }, (_, i) => Math.sin((2 * Math.PI * i) / M));
const re = new Float64Array(M), im = new Float64Array(M), rot = new Float64Array(N / 2);
function fft() {
  for (let i = 1, j = 0; i < M; i++) {
    let b = M >> 1;
    for (; j & b; b >>= 1) j ^= b;
    j ^= b;
    if (i < j) { let x = re[i]; re[i] = re[j]; re[j] = x; x = im[i]; im[i] = im[j]; im[j] = x; }
  }
  for (let len = 2; len <= M; len <<= 1) {
    const h = len >> 1, st = M / len;
    for (let i = 0; i < M; i += len) for (let k = 0; k < h; k++) {
      const c = fC[k * st], s = fS[k * st], a = i + k, b = a + h;
      const xr = re[b] * c + im[b] * s, xi = im[b] * c - re[b] * s;
      re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
    }
  }
}
function mdct(x: Float64Array, out: Float64Array) {
  const h = N / 2, q = N / 4;
  for (let n = 0; n < q; n++) {
    rot[n] = -x[3 * q - 1 - n] * win[3 * q - 1 - n] - x[3 * q + n] * win[3 * q + n];
    rot[q + n] = x[n] * win[n] - x[h - 1 - n] * win[h - 1 - n];
  }
  for (let n = 0; n < M; n++) {
    const a = rot[2 * n], b = rot[h - 1 - 2 * n];
    re[n] = a * twC[n] + b * twS[n]; im[n] = b * twC[n] - a * twS[n];
  }
  fft();
  for (let k = 0; k < M; k++) {
    const r = re[k] * twC[k] + im[k] * twS[k], i = im[k] * twC[k] - re[k] * twS[k];
    out[2 * k] = 2 * r; out[h - 1 - 2 * k] = -2 * i;
  }
}

// ── one channel: how coarse each band may be, then its bits ──
type Channel = { sf: Int32Array; book: Int32Array; q: Int32Array };
/** The quiet each band must keep: a set distance below itself and its louder neighbours. */
function allowed(X: Float64Array) {
  const e = new Float64Array(TOP), a = new Float64Array(TOP);
  for (let b = 0; b < TOP; b++) { let s = 0; for (let i = BANDS[b]; i < BANDS[b + 1]; i++) s += X[i] * X[i]; e[b] = s / (BANDS[b + 1] - BANDS[b]); }
  let up = 0, down = 0;
  for (let b = 0; b < TOP; b++) { up = Math.max(e[b], up * 0.1); a[b] = up; }
  for (let b = TOP - 1; b >= 0; b--) { down = Math.max(e[b], down * 0.01); a[b] = Math.max(a[b], down); }
  // low notes need about 22 dB, the top 12 dB; nothing below what 16-bit sound can hold
  for (let b = 0; b < TOP; b++) a[b] = Math.max(a[b] * Math.pow(10, -(22 - (10 * b) / TOP) / 10), 150);
  return a;
}
const quant = (x: number, g: number) => Math.floor(Math.pow(Math.abs(x) * g, 0.75) + 0.4054);
function quantise(X: Float64Array, room: Float64Array, coarser: number): Channel {
  const sf = new Int32Array(TOP), q = new Int32Array(1024), book = new Int32Array(TOP);
  let last = -1;
  for (let b = 0; b < TOP; b++) {
    const lo = BANDS[b], hi = BANDS[b + 1];
    let peak = 0; for (let i = lo; i < hi; i++) peak = Math.max(peak, Math.abs(X[i]));
    // start from the coarsest step and refine until the error is small enough
    let s = Math.ceil(Math.log2(Math.max(peak, 1)) * 4) + 102;
    for (; s > 100 - 60; s--) {
      const step = Math.pow(2, (s - 100) / 4), g = 1 / step; let err = 0;
      for (let i = lo; i < hi; i++) { const v = quant(X[i], g), d = Math.abs(X[i]) - Math.pow(v, 4 / 3) * step; err += d * d; }
      if (err / (hi - lo) <= room[b] || quant(peak, g) > 4000) break;
    }
    s = Math.min(255, s + coarser);
    if (last >= 0) s = Math.min(last + 60, Math.max(last - 60, s));
    const g = Math.pow(2, (100 - s) / 4); let top = 0;
    for (let i = lo; i < hi; i++) { const v = Math.min(8191, quant(X[i], g)); q[i] = X[i] < 0 ? -v : v; top = Math.max(top, v); }
    sf[b] = s;
    if (top) { last = s; book[b] = pick(q, lo, hi, top); }
  }
  return { sf, q, book };
}
function spell(q: Int32Array, lo: number, hi: number, k: number, w: Bits | null) {
  const [id, dim, max, base] = BOOKS[k], t = T[id], signed = id === 1 || id === 5; let n = 0;
  for (let i = lo; i < hi; i += dim) {
    let ix = 0;
    for (let j = 0; j < dim; j++) ix = ix * base + (signed ? q[i + j] + max : Math.min(16, Math.abs(q[i + j])));
    n += t[ix] >>> 20; w?.code(t[ix]);
    if (signed) continue;
    for (let j = 0; j < dim; j++) if (q[i + j]) { n++; w?.put(q[i + j] < 0 ? 1 : 0, 1); }
    if (id === 11) for (let j = 0; j < 2; j++) {
      const v = Math.abs(q[i + j]);
      if (v > 15) { const l = 31 - Math.clz32(v); n += 2 * l - 3; w?.put((1 << (l - 3)) - 2, l - 3); w?.put(v - (1 << l), l); }
    }
  }
  return n;
}
/** The cheapest codebook, as its place in BOOKS plus one; 0 is silence. */
function pick(q: Int32Array, lo: number, hi: number, top: number) {
  let best = 0, bits = Infinity;
  BOOKS.forEach((b, k) => { if (b[2] < top) return; const n = spell(q, lo, hi, k, null); if (n < bits) { bits = n; best = k + 1; } });
  return best;
}
function write(w: Bits, c: Channel) {
  let last = c.sf[Math.max(0, c.book.findIndex((k) => k > 0))];
  w.put(last, 8);
  for (let b = 0; b < TOP;) {
    let e = b; while (e < TOP && c.book[e] === c.book[b]) e++;
    w.put(c.book[b] ? BOOKS[c.book[b] - 1][0] : 0, 4);
    let n = e - b; for (; n >= 31; n -= 31) w.put(31, 5);
    w.put(n, 5); b = e;
  }
  for (let b = 0; b < TOP; b++) if (c.book[b]) { w.code(T.sf[c.sf[b] - last + 60]); last = c.sf[b]; }
  w.put(0, 3); // no pulses, no noise shaping, no gain control
  for (let b = 0; b < TOP; b++) if (c.book[b]) spell(c.q, BANDS[b], BANDS[b + 1], c.book[b] - 1, w);
}

/** Encodes stereo sound (-1..1) into raw AAC packets. `pause` lets the page breathe between seconds. */
export async function encodeAac(left: Float32Array, right: Float32Array, pause: () => Promise<void> = async () => {}): Promise<Uint8Array[]> {
  const out: Uint8Array[] = [], x = new Float64Array(N), X = [new Float64Array(1024), new Float64Array(1024)];
  const total = Math.ceil(left.length / PACKET) + 1;
  for (let f = 0; f < total; f++) {
    const at = (f - 1) * PACKET;
    X.forEach((o, ch) => {
      for (let i = 0; i < N; i++) { const l = left[at + i] || 0, r = right[at + i] || 0; x[i] = (ch ? l - r : l + r) * 16384; }
      mdct(x, o);
    });
    const room = X.map(allowed);
    let w: Bits, coarser = 0;
    do { // 6144 bits per channel is the most a decoder must hold
      w = new Bits();
      w.put(1, 3); w.put(0, 4); w.put(1, 1); // a channel pair sharing one window
      w.put(0, 4); w.put(TOP, 6); w.put(0, 1); w.put(2, 2); // long sine window; every band mid/side
      X.forEach((o, ch) => write(w, quantise(o, room[ch], coarser)));
      w.put(7, 3); coarser += 2;
    } while (w.n > 6000 * 2);
    out.push(w.done());
    if (f % 43 === 42) await pause();
  }
  return out;
}
