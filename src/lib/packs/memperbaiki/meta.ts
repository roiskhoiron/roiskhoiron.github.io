// "Seri Memperbaiki": a prologue and three parts about reports, incidents and debugging, written to the
// reader from the points in the owner's content plan (weeks 14-26). Second of four series:
// Membangun → Memperbaiki → Merawat → Bertumbuh.
import type { Deck, Post, BlogPost } from '../../data';

export const SERIES = 'Seri Memperbaiki';
const DATE = '2026-12-26';
const TAGS = ['memperbaiki', 'debugging', 'engineering'];

const deck = (slug: string, title: string, slides: number, desc: string): Deck =>
  ({ slug, title, type: 'Series Deck', tags: TAGS, desc, lang: 'ID', slides, color: '', date: DATE });
const post = (slug: string, title: string, desc: string): Post =>
  ({ slug, title, tag: 'memperbaiki', desc, date: DATE, color: '', accent: 'memperbaiki' });
const note = (slug: string, title: string, mins: number, tags: string[], excerpt: string): BlogPost =>
  ({ slug, title, date: DATE, mins, tags: ['memperbaiki', ...tags], excerpt });

/** Reading order; `n` is the chip label ("P" for the prologue). The same slug serves the note, deck and carousel. */
export const parts = [
  { slug: 'memperbaiki-0-prolog', n: 'P', short: 'Prolog: ada yang rusak', who: 'Mulai di sini', pitch: 'Kenapa refleks pertama sering menambah masalah, dan urutan yang lebih tenang.' },
  { slug: 'memperbaiki-1-reproduksi', n: '1', short: 'Membuat bug muncul', who: 'Laporan', pitch: 'Dari satu kata "error" sampai langkah yang gagal setiap kali.' },
  { slug: 'memperbaiki-2-insiden', n: '2', short: 'Menangani insiden', who: 'Gangguan', pitch: 'Ukur dampak, pulihkan, beri kabar, lalu belajar tanpa kambing hitam.' },
  { slug: 'memperbaiki-3-debugging', n: '3', short: 'Mencari sampai akar', who: 'Penyebab', pitch: 'Dugaan tertulis, membelah masalah, dan perbaikan yang tidak kembali.' }
];
const [s0, s1, s2, s3] = parts.map((x) => x.slug);

export const notes: BlogPost[] = [
  note(s0, 'Ada yang Rusak, Lalu Apa? Panduan Tenang Memperbaiki Software', 6, ['debugging', 'karier'],
    'Laporan masuk, tanganmu langsung membuka kode. Prolog ini menjelaskan kenapa refleks itu sering menambah masalah, dan urutan yang membuatmu lebih cepat sampai ke penyebab.'),
  note(s1, 'Part 1: Membuat Bug Muncul, dari Satu Kata "Error" sampai Langkah yang Berulang', 8, ['debugging', 'testing'],
    'Bug yang tidak bisa kamu munculkan belum bisa kamu perbaiki. Cara bertanya ke pelapor, meniru keadaan perangkatnya, dan mencari langkah kecil yang tidak pernah disebut.'),
  note(s2, 'Part 2: Menangani Insiden, Pulihkan Dulu dan Tetap Beri Kabar', 8, ['insiden', 'rilis'],
    'Saat pengguna tertahan, penyebab boleh menunggu. Lima menit pertama, pilihan antara rollback dan perbaikan cepat, kabar tiga kalimat, dan rapat evaluasi yang jujur.'),
  note(s3, 'Part 3: Debugging sampai Akar, Berhenti Menebak dan Mulai Mempersempit', 8, ['debugging', 'git'],
    'Tulis dugaan sebelum mencobanya, belah masalah menjadi dua, uji hal yang kamu anggap pasti benar, dan buat tes yang gagal lebih dulu supaya bug yang sama tidak kembali.')
];

export const decks: Deck[] = [
  deck(s0, 'Memperbaiki · Prolog: Ada yang Rusak, Lalu Apa?', 9,
    'Refleks yang terasa cepat, ongkos sebuah tebakan, dan tiga pertanyaan yang menentukan langkah pertamamu saat ada laporan masuk.'),
  deck(s1, 'Memperbaiki #1: Membuat Bug Muncul', 10,
    'Tiga pertanyaan untuk pelapor, beda dua HP yang sama, keadaan buruk yang ditiru dengan sengaja, dan langkah terpendek yang gagal. Part 1 dari 3.'),
  deck(s2, 'Memperbaiki #2: Menangani Insiden', 10,
    'Pemegang kendali, ukuran dampak, rollback atau perbaikan cepat, kabar tiga kalimat, dan evaluasi tanpa kambing hitam. Part 2 dari 3.'),
  deck(s3, 'Memperbaiki #3: Debugging sampai Akar', 10,
    'Dugaan tertulis, git bisect, asumsi yang lolos pemeriksaan, tes yang gagal lebih dulu, dan kapan tambalan memang cukup. Part 3 dari 3.')
];

export const posts: Post[] = [
  post(s0, 'Laporan Masuk, Jangan Langsung Buka Kode',
    'Tiga pertanyaan menentukan langkah pertamamu: siapa yang tertahan, bisakah diulang, dan di sebelah mana rusaknya. Prolog Seri Memperbaiki.'),
  post(s1, 'Laporan "Error" Itu Belum Selesai Bercerita',
    'Tiga pertanyaan untuk pelapor, dua kolom perbandingan, dan rekaman layar yang menangkap langkah tak terlihat. Part 1/3.'),
  post(s2, 'Penyebab Boleh Menunggu, Pengguna Tidak',
    'Ukur dampak, tunjuk satu pemegang kendali, kembali ke versi sehat, dan kirim kabar tiga kalimat. Part 2/3.'),
  post(s3, 'Tujuh Perubahan, Tidak Tahu Mana yang Berpengaruh',
    'Satu dugaan, satu perubahan, satu pengamatan. Lalu belah masalahnya sampai penyebabnya kehabisan tempat sembunyi. Part 3/3.')
];
