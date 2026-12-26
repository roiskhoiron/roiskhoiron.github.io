// "Seri Bertumbuh": a prologue and three parts about working with people, taking and giving review, and
// lasting in the job. Last of the four series Membangun → Memperbaiki → Merawat → Bertumbuh.
import type { Deck, Post, BlogPost } from '../../data';

export const SERIES = 'Seri Bertumbuh';
const DATE = '2026-12-26';
const TAGS = ['bertumbuh', 'karier', 'tim'];

const deck = (slug: string, title: string, slides: number, desc: string): Deck =>
  ({ slug, title, type: 'Series Deck', tags: TAGS, desc, lang: 'ID', slides, color: '', date: DATE });
const post = (slug: string, title: string, desc: string): Post =>
  ({ slug, title, tag: 'bertumbuh', desc, date: DATE, color: '', accent: 'bertumbuh' });
const note = (slug: string, title: string, mins: number, tags: string[], excerpt: string): BlogPost =>
  ({ slug, title, date: DATE, mins, tags: ['bertumbuh', ...tags], excerpt });

/** Reading order; `n` is the chip label ("P" for the prologue). The same slug serves the note, deck and carousel. */
export const parts = [
  { slug: 'bertumbuh-0-prolog', n: 'P', short: 'Prolog: bekerja dengan manusia', who: 'Mulai di sini', pitch: 'Kenapa pekerjaan macet padahal kodenya sudah jalan.' },
  { slug: 'bertumbuh-1-bahasa', n: '1', short: 'Bahasa yang sama', who: 'Kerja sama', pitch: 'Sepaham dengan desainer, QA, dan orang bisnis sebelum terlambat.' },
  { slug: 'bertumbuh-2-review', n: '2', short: 'Review tanpa drama', who: 'Umpan balik', pitch: 'Menerima, memberi, dan berbeda pendapat dengan tenang.' },
  { slug: 'bertumbuh-3-bertahan', n: '3', short: 'Bertahan lama', who: 'Diri sendiri', pitch: 'Menjaga tenaga, rasa ingin tahu, dan pengertian di era AI.' }
];
const [s0, s1, s2, s3] = parts.map((x) => x.slug);

export const notes: BlogPost[] = [
  note(s0, 'Kodemu Sudah Jalan. Sekarang Belajar Bekerja dengan Manusia', 6, ['karier', 'tim'],
    'Fitur bisa macet padahal tidak ada satu baris pun yang rusak. Prolog tentang kemampuan yang jarang ada di tutorial: sepaham dengan orang lain, menerima koreksi, dan bertahan lama.'),
  note(s1, 'Part 1: Satu Kata, Tiga Arti, dan Cara Sepaham dengan Desainer, QA, serta Orang Bisnis', 8, ['komunikasi', 'tim'],
    'Semua orang mengangguk pada kata "selesai", lalu pulang membawa gambar yang berbeda. Cara memakai contoh, data berantakan, dan akibat nyata supaya kesepakatan benar-benar sama.'),
  note(s2, 'Part 2: Kode Bukan Dirimu, Memberi dan Menerima Review dengan Tenang', 8, ['code-review', 'tim'],
    'Dua puluh komentar bisa berisi tiga masalah saja. Cara memilah review yang kamu terima, menulis komentar yang bisa dikerjakan, dan menutup perdebatan dengan keputusan.'),
  note(s3, 'Part 3: Bertahan Lama, Menjaga Tenaga dan Pengertian di Era AI', 8, ['karier', 'burnout', 'ai'],
    'Membedakan lelah dan tidak cocok, bekerja dengan AI tanpa kehilangan pengertian, kapan mencari bantuan, dan surat untuk kamu yang ada di tahun pertama. Penutup empat seri.')
];

export const decks: Deck[] = [
  deck(s0, 'Bertumbuh · Prolog: Bekerja dengan Manusia', 9,
    'Kode yang jalan baru sebagian dari pekerjaan. Tiga kemampuan yang membuatmu tumbuh: bahasa yang sama, review yang tenang, dan tenaga yang terjaga.'),
  deck(s1, 'Bertumbuh #1: Satu Kata, Tiga Arti', 10,
    'Kamus "selesai", pertanyaan untuk desainer, QA sejak awal, dan menjelaskan hal teknis lewat akibatnya. Part 1 dari 3.'),
  deck(s2, 'Bertumbuh #2: Review Tanpa Drama', 10,
    'Memilah dua puluh komentar, menulis komentar yang bisa dikerjakan, serta kapan bertahan dan kapan mengalah. Part 2 dari 3.'),
  deck(s3, 'Bertumbuh #3: Bertahan Lama', 10,
    'Dapur dan etalase, struk kelelahan, lelah atau tidak cocok, kerja dengan AI, dan surat untuk tahun pertama. Part 3 dari 3.')
];

export const posts: Post[] = [
  post(s0, 'Kodenya Jalan, Pekerjaannya Macet',
    'Tidak ada bug, tidak ada server mati, tetapi fiturnya tertahan. Prolog Seri Bertumbuh: kemampuan yang jarang ada di tutorial.'),
  post(s1, 'Selesai yang Mana?',
    'Satu kata, tiga gambar di kepala. Empat cara supaya programmer, desainer, QA, dan orang bisnis sepaham lebih awal. Part 1/3.'),
  post(s2, 'Dua Puluh Komentar, Tiga Masalah',
    'Pilah dulu, baru kerjakan. Lalu belajar menulis komentar yang menolong dan mengakhiri debat dengan keputusan. Part 2/3.'),
  post(s3, 'Lelah atau Memang Tidak Cocok?',
    'Jangan putuskan di Minggu malam. Tentang tenaga, AI, dan alasan pertamamu menulis kode. Part 3/3.')
];
