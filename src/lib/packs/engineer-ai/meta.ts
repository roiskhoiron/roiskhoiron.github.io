// "Seri Engineer di Era AI": a prologue and three parts written by Khoiron Rois, adapted for the site
// with story-point illustrations. Every piece here is marked `pick`, so it leads page 1 of its list
// with the "Rekomendasi" badge (newest series first).
import type { Deck, Post, BlogPost } from '../../data';

export const SERIES = 'Seri Engineer di Era AI';
const DATE = '2026-12-06';
const TAGS = ['ai', 'karier', 'engineering'];

const deck = (slug: string, title: string, slides: number, desc: string): Deck =>
  ({ slug, title, type: 'Series Deck', tags: TAGS, desc, lang: 'ID', slides, color: '', date: DATE, pick: true });
const post = (slug: string, title: string, desc: string): Post =>
  ({ slug, title, tag: 'engineer-ai', desc, date: DATE, color: '', accent: 'engineer-ai', pick: true });
const note = (slug: string, title: string, mins: number, tags: string[], excerpt: string): BlogPost =>
  ({ slug, title, date: DATE, mins, tags: ['engineer-ai', ...tags], excerpt, pick: true });

/** Reading order; `n` is the chip label ("P" for the prologue). The same slug serves the note, deck and carousel. */
export const parts = [
  { slug: 'engineer-ai-0-prolog', n: 'P', short: 'Prolog: perjalanannya', who: 'Mulai di sini', pitch: 'Delapan babak, dari ngoding cara lama sampai lahirnya FDE.' },
  { slug: 'engineer-ai-1-harnessing', n: '1', short: 'Harnessing coding agent', who: 'Fondasi', pitch: 'Lima komponen harness: cepat tanpa kehilangan kendali.' },
  { slug: 'engineer-ai-2-hardening', n: '2', short: 'Hardening dan security', who: 'Kepercayaan', pitch: 'Pola kerentanan kode AI dan checklist yang bisa dicentang.' },
  { slug: 'engineer-ai-3-fde', n: '3', short: 'Forward Deployed Engineer', who: 'Dampak', pitch: 'Dari discovery sampai dampak bisnis yang terukur.' }
];
const [s0, s1, s2, s3] = parts.map((x) => x.slug);

export const notes: BlogPost[] = [
  note(s0, 'Becoming a Future Software Engineer in the AI Era', 11, ['karier', 'harness'],
    'Dari ngoding cara lama, euforia MVP, neraka enhance, sampai tagihan cloud yang membengkak. Catatan perjalanan untuk kamu yang ingin tetap relevan saat kode makin murah.'),
  note(s1, 'Part 1: Harnessing Coding Agent, Keterampilan Inti Engineer di Era AI', 13, ['harness', 'agent'],
    'Prompt hanyalah teriakan "ayo jalan". Harness adalah tali kekang, pelana, dan jalurnya: konteks, aturan, alat, loop umpan balik, dan orkestrasi. Plus modal belajar yang realistis.'),
  note(s2, 'Part 2: Hardening dan Security, Menjadi Bengkel di Era Aplikasi Rakitan', 12, ['security', 'hardening'],
    'Saat siapa pun bisa merakit aplikasi, yang paling dicari adalah bengkel. Pola kerentanan khas kode AI, permukaan serangan baru dari agent, dan checklist hardening yang bisa langsung kamu centang.'),
  note(s3, 'Part 3: Forward Deployed Engineer, Sopir yang Membawa AI ke Medan Bisnis', 11, ['fde', 'karier'],
    'Teknologi hebat tidak otomatis menghasilkan nilai bisnis. FDE menutup jarak antara AI yang canggih dan AI yang benar-benar dipakai: dari discovery sampai dampak yang terukur.')
];

export const decks: Deck[] = [
  deck(s0, 'Engineer Era AI · Prolog: Kode Makin Murah, Lalu Apa?', 9,
    'Euforia MVP, neraka enhance, tagihan cloud yang membengkak, dan lahirnya peran FDE. Tiga lapisan yang membuat engineer tetap mahal.'),
  deck(s1, 'Engineer Era AI #1: Harnessing Coding Agent', 10,
    'Lima komponen harness, test-first, orkestrasi multi-agent, modal belajar yang realistis, dan peta belajar tiga bulan. Part 1 dari 3.'),
  deck(s2, 'Engineer Era AI #2: Hardening dan Security', 10,
    'Pola kerentanan kode AI, prompt injection dan rantai pasok, checklist hardening mobile dan backend, dan cara memasukkan security ke harness. Part 2 dari 3.'),
  deck(s3, 'Engineer Era AI #3: Forward Deployed Engineer', 9,
    'Enam tahap kerja FDE, kecepatan yang diukur dari nilai bisnis, satu hari kerja FDE, dan peta belajarnya. Part 3 dari 3.')
];

export const posts: Post[] = [
  post(s0, 'Bikin MVP Itu Mudah, Merawatnya Tetap Sulit',
    'AI mempercepat siklus pertama secara drastis. Tanpa disiplin, ia juga mempercepat kekacauan di siklus berikutnya. Prolog seri Engineer di Era AI.'),
  post(s1, 'Prompt Itu Teriakan, Harness Itu Kendalinya',
    'Konteks, aturan, alat, loop umpan balik, orkestrasi. Lima komponen yang membedakan orang yang memakai AI dari engineer yang mengendalikannya. Part 1/3.'),
  post(s2, 'Jalanan Penuh Aplikasi Rakitan, Jadilah Bengkelnya',
    'API key di kode, IDOR, aturan database terbuka, paket halusinasi, prompt injection. Begini cara menutupnya. Part 2/3.'),
  post(s3, 'Pemilik Bisnis Tidak Peduli Siapa yang Menulis Kodenya',
    'Ia peduli masalahnya selesai. Forward Deployed Engineer: discovery, integrasi, adopsi, dan dampak yang terukur. Part 3/3.')
];
