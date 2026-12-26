// A small MP4 writer: one silent H.264 track at a constant frame rate, index first
// ("fast start"), which is what TikTok and Facebook accept. No dependency needed.
type Bytes = Uint8Array;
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

export function mp4(frames: Frame[], avcC: Bytes, w: number, h: number, fps: number): Blob {
  const n = frames.length;
  const keys = frames.flatMap((f, i) => (f.key ? [i + 1] : []));
  const ftyp = box('ftyp', enc.encode('isom'), u32(512), enc.encode('isomiso2avc1mp41'));
  const moov = (offset: number) => box('moov',
    box('mvhd', u32(0, 0, 0, fps, n, 0x10000), u16(0x100), zero(10), MATRIX, zero(24), u32(2)),
    box('trak',
      box('tkhd', u32(3, 0, 0, 1, 0, n), zero(8), u16(0, 0, 0, 0), MATRIX, u32(w * 65536, h * 65536)),
      box('mdia',
        box('mdhd', u32(0, 0, 0, fps, n), u16(0x55c4, 0)), // language: undetermined
        box('hdlr', u32(0, 0), enc.encode('vide'), zero(12), enc.encode('video\0')),
        box('minf',
          box('vmhd', u32(1), zero(8)),
          box('dinf', box('dref', u32(0, 1), box('url ', u32(1)))),
          box('stbl',
            box('stsd', u32(0, 1), box('avc1', zero(6), u16(1), zero(16), u16(w, h), u32(0x480000, 0x480000, 0), u16(1), zero(32), u16(24, 0xffff), box('avcC', avcC))),
            box('stts', u32(0, 1, n, 1)),
            box('stss', u32(0, keys.length, ...keys)),
            box('stsc', u32(0, 1, 1, n, 1)), // every frame in one chunk
            box('stsz', u32(0, 0, n, ...frames.map((f) => f.data.length))),
            box('stco', u32(0, 1, offset)))))));
  const offset = ftyp.length + moov(0).length + 8;
  const size = frames.reduce((s, f) => s + f.data.length, 8);
  return new Blob([ftyp, moov(offset), u32(size), enc.encode('mdat'), ...frames.map((f) => f.data)] as BlobPart[], { type: 'video/mp4' });
}
