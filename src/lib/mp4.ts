// A small MP4 writer: an H.264 track at a constant frame rate, an optional AAC track, index first
// ("fast start"), which is what TikTok and Facebook accept. No dependency needed.
type Bytes = Uint8Array;
/** The sound track: samples per second and per AAC packet, and its AudioSpecificConfig (LC, stereo). */
export const RATE = 44100, PACKET = 1024;
const CONFIG = new Uint8Array([0x12, 0x10]);
const enc = new TextEncoder();
const cat = (...p: Bytes[]): Bytes => {
  const out = new Uint8Array(p.reduce((n, x) => n + x.length, 0));
  let o = 0;
  for (const x of p) { out.set(x, o); o += x.length; }
  return out;
};
const u32 = (...v: number[]) => { const b = new DataView(new ArrayBuffer(v.length * 4)); v.forEach((x, i) => b.setUint32(i * 4, x)); return new Uint8Array(b.buffer); };
const u16 = (...v: number[]) => { const b = new DataView(new ArrayBuffer(v.length * 2)); v.forEach((x, i) => b.setUint16(i * 2, x)); return new Uint8Array(b.buffer); };
const zero = (n: number) => new Uint8Array(n);
const box = (type: string, ...p: Bytes[]) => { const body = cat(...p); return cat(u32(body.length + 8), enc.encode(type), body); };
const MATRIX = u32(0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000);

export type Frame = { data: Bytes; key: boolean };

type Track = { sizes: number[]; samples: Bytes[]; perChunk: number[] };
/** Where each sample is: sizes, how many sit in each chunk, and where the chunks start. */
const layout = (t: Track, at: number[]) => {
  const runs: number[] = [];
  t.perChunk.forEach((n, i) => { if (n !== t.perChunk[i - 1]) runs.push(i + 1, n, 1); });
  return [box('stsc', u32(0, runs.length / 3, ...runs)), box('stsz', u32(0, 0, t.sizes.length), ...chunked(t.sizes)), box('stco', u32(0, at.length, ...at))];
};
const chunked = (v: number[]) => Array.from({ length: Math.ceil(v.length / 4096) }, (_, i) => u32(...v.slice(i * 4096, (i + 1) * 4096)));
const descr = (tag: number, ...p: Bytes[]) => { const b = cat(...p); return cat(new Uint8Array([tag, b.length]), b); };

/** `sound`: AAC packets of 44.1 kHz stereo; the first one is encoder delay and is skipped. */
export function mp4(frames: Frame[], avcC: Bytes, w: number, h: number, fps: number, sound: Bytes[] | null = null): Blob {
  const n = frames.length;
  const keys = frames.flatMap((f, i) => (f.key ? [i + 1] : []));
  const track = (samples: Bytes[], perSecond: number): Track => {
    const secs = Math.ceil(n / fps), ends = Array.from({ length: secs }, (_, i) => (i === secs - 1 ? samples.length : Math.min(samples.length, Math.round((i + 1) * perSecond))));
    return { samples, sizes: samples.map((s) => s.length), perChunk: ends.map((e, i) => e - (ends[i - 1] ?? 0)) };
  };
  const video = track(frames.map((f) => f.data), fps), audio = sound?.length ? track(sound, RATE / PACKET) : null;
  const rate = (bytes: number, packets: number) => Math.round((bytes * 8 * RATE) / (packets * PACKET));
  const mean = audio ? rate(audio.sizes.reduce((s, x) => s + x, 0), audio.sizes.length) : 0, peak = audio ? rate(audio.sizes.reduce((m, x) => Math.max(m, x), 0), 1) : 0;
  const ftyp = box('ftyp', enc.encode('isom'), u32(512), enc.encode('isomiso2avc1mp41'));
  const dinf = box('dinf', box('dref', u32(0, 1), box('url ', u32(1))));
  const moov = (vAt: number[], aAt: number[]) => box('moov',
    box('mvhd', u32(0, 0, 0, fps, n, 0x10000), u16(0x100), zero(10), MATRIX, zero(24), u32(3)),
    box('trak',
      box('tkhd', u32(3, 0, 0, 1, 0, n), zero(8), u16(0, 0, 0, 0), MATRIX, u32(w * 65536, h * 65536)),
      box('mdia',
        box('mdhd', u32(0, 0, 0, fps, n), u16(0x55c4, 0)), // language: undetermined
        box('hdlr', u32(0, 0), enc.encode('vide'), zero(12), enc.encode('video\0')),
        box('minf',
          box('vmhd', u32(1), zero(8)), dinf,
          box('stbl',
            box('stsd', u32(0, 1), box('avc1', zero(6), u16(1), zero(16), u16(w, h), u32(0x480000, 0x480000, 0), u16(1), zero(32), u16(24, 0xffff), box('avcC', avcC))),
            box('stts', u32(0, 1, n, 1)),
            box('stss', u32(0, keys.length, ...keys)),
            ...layout(video, vAt))))),
    ...(audio ? [box('trak',
      box('tkhd', u32(3, 0, 0, 2, 0, n), zero(8), u16(0, 1, 0x100, 0), MATRIX, u32(0, 0)),
      box('edts', box('elst', u32(0, 1, n, PACKET, 0x10000))),
      box('mdia',
        box('mdhd', u32(0, 0, 0, RATE, audio.samples.length * PACKET), u16(0x55c4, 0)),
        box('hdlr', u32(0, 0), enc.encode('soun'), zero(12), enc.encode('sound\0')),
        box('minf',
          box('smhd', zero(8)), dinf,
          box('stbl',
            box('stsd', u32(0, 1), box('mp4a', zero(6), u16(1), zero(8), u16(2, 16, 0, 0), u32(RATE * 65536),
              box('esds', u32(0), descr(3, u16(2), zero(1), descr(4, new Uint8Array([0x40, 0x15, 0, 0x18, 0]), u32(peak, mean), descr(5, CONFIG)), descr(6, new Uint8Array([2])))))),
            box('stts', u32(0, 1, audio.samples.length, PACKET)),
            ...layout(audio, aAt)))))] : []));
  // a second of picture, a second of sound, and so on, so a player never has to look far ahead
  const none = video.perChunk.map(() => 0);
  let at = ftyp.length + moov(none, audio ? none : []).length + 8;
  const vAt: number[] = [], aAt: number[] = [], data: Bytes[] = [], next = [0, 0];
  video.perChunk.forEach((_, i) => [video, audio].forEach((t, k) => {
    if (!t) return;
    (k ? aAt : vAt).push(at);
    for (const s of t.samples.slice(next[k], (next[k] += t.perChunk[i]))) { data.push(s); at += s.length; }
  }));
  const size = data.reduce((s, d) => s + d.length, 8);
  return new Blob([ftyp, moov(vAt, aAt), u32(size), enc.encode('mdat'), ...data] as BlobPart[], { type: 'video/mp4' });
}
