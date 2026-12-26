// "Seri Merawat": a prologue and three parts about looking after software once it is live, built from the
// points of the owner's content plan (weeks 27-39) and written to the reader. Third series of the journey
// Membangun → Memperbaiki → Merawat → Bertumbuh.
import type { Deck, Post, BlogPost } from '../../data';

export const SERIES = 'Seri Merawat';
const DATE = '2026-12-26';
const TAGS = ['merawat', 'maintenance', 'engineering'];

const deck = (slug: string, title: string, slides: number, desc: string): Deck =>
  ({ slug, title, type: 'Series Deck', tags: TAGS, desc, lang: 'ID', slides, color: '', date: DATE });
const post = (slug: string, title: string, desc: string): Post =>
  ({ slug, title, tag: 'merawat', desc, date: DATE, color: '', accent: 'merawat' });
const note = (slug: string, title: string, mins: number, tags: string[], excerpt: string): BlogPost =>
  ({ slug, title, date: DATE, mins, tags: ['merawat', ...tags], excerpt });

/** Reading order; `n` is the chip label ("P" for the prologue). The same slug serves the note, deck and carousel. */
export const parts = [
  { slug: 'merawat-0-prolog', n: 'P', short: 'Prolog: setelah tepuk tangan', who: 'Mulai di sini', pitch: 'Kenapa kode yang tidak berubah tetap bisa menjadi salah.' },
  { slug: 'merawat-1-warisan', n: '1', short: 'Mewarisi kode orang lain', who: 'Memahami', pitch: 'Dari serah terima sampai mengganti satu bagian tanpa menulis ulang semuanya.' },
  { slug: 'merawat-2-utang', n: '2', short: 'Utang teknis dan bunganya', who: 'Memilih', pitch: 'TODO yang jujur, utang yang layak dibayar, dan cara membicarakannya.' },
  { slug: 'merawat-3-menua', n: '3', short: 'Aplikasi yang menua', who: 'Menjaga', pitch: 'Sertifikat, pustaka, tenggat dari luar, sampai pamit dengan baik.' }
];
const [s0, s1, s2, s3] = parts.map((x) => x.slug);

export const notes: BlogPost[] = [
  note(s0, 'Merawat Aplikasi Setelah Tepuk Tangan Berhenti', 6, ['maintenance', 'karier'],
    'Kodenya tidak berubah satu huruf pun, tapi hasilnya mulai salah. Prolog tentang pekerjaan yang jarang dipuji: menjaga aplikasi tetap benar saat dunia di sekelilingnya bergerak.'),
  note(s1, 'Part 1: Mewarisi Kode Tanpa Kehilangan Alasannya', 8, ['legacy', 'refactoring'],
    'Serah terima sembilan menit, fungsi bernama aneh, dan godaan mulai dari nol. Cara memahami kode warisan, mengujinya, lalu mengubahnya sedikit demi sedikit tanpa menutup toko.'),
  note(s2, 'Part 2: Utang Teknis, dari Satu TODO sampai ke Meja Atasan', 8, ['utang-teknis', 'komunikasi'],
    'Jalan pintas tidak selalu salah. Yang mahal adalah jalan pintas tanpa tanggal dan pemilik. Cara menghitung bunganya, memilih yang layak dibayar, dan menjelaskannya tanpa istilah teknis.'),
  note(s3, 'Part 3: Aplikasi yang Menua Diam-Diam, dan Cara Menutupnya', 8, ['operasional', 'dependency'],
    'Sertifikat habis, pustaka ditinggal, aturan toko berubah. Aplikasi bisa rusak tanpa disentuh siapa pun. Jadwal perawatan yang masuk akal, dan cara pamit saat waktunya tiba.')
];

export const decks: Deck[] = [
  deck(s0, 'Merawat · Prolog: Setelah Tepuk Tangan Berhenti', 9,
    'Kenapa perubahan kecil makin mahal, kenapa kode yang diam bisa menjadi salah, dan tiga hal yang perlu dirawat.'),
  deck(s1, 'Merawat #1: Mewarisi Kode Orang Lain', 10,
    'Pertanyaan serah terima, membaca riwayat kode, tes pencatat, rilis kecil, dan kapan menulis ulang memang tepat. Part 1 dari 3.'),
  deck(s2, 'Merawat #2: Utang Teknis dan Bunganya', 10,
    'TODO yang jujur, empat tanda bunga membesar, memilih utang, satu lembar untuk atasan, dan cicilan per tiket. Part 2 dari 3.'),
  deck(s3, 'Merawat #3: Aplikasi yang Menua Diam-Diam', 10,
    'Ketergantungan luar, pemeriksaan bulanan, kesehatan pustaka, tenggat dari luar, dan menutup aplikasi dengan baik. Part 3 dari 3.')
];

export const posts: Post[] = [
  post(s0, 'Kodenya Tidak Berubah, Kok Jadi Salah?',
    'Yang berubah adalah dunia di sekelilingnya. Prolog Seri Merawat: tentang pekerjaan yang baru terlihat ketika gagal.'),
  post(s1, 'Kamu Mewarisi Kode, Alasannya Ikut Pindah Kerja',
    'Pertanyaan serah terima, riwayat kode, tes pencatat, dan perubahan kecil yang mudah dibatalkan. Part 1/3.'),
  post(s2, 'TODO Itu Sudah Berulang Tahun Tiga Kali',
    'Jalan pintas boleh, asal punya tanggal dan pemilik. Cara menghitung bunga utang teknis dan membicarakannya. Part 2/3.'),
  post(s3, 'Tidak Ada yang Menyentuhnya, tapi Rusak',
    'Sertifikat, pustaka, tenggat toko aplikasi, dan seni menutup aplikasi dengan baik. Part 3/3.')
];
