// "Seri Membangun": a prologue and three parts about building software before, while and after the code
// is written. First of four series: Membangun → Memperbaiki → Merawat → Bertumbuh.
import type { Deck, Post, BlogPost } from '../../data';

export const SERIES = 'Seri Membangun';
const DATE = '2026-12-26';
const TAGS = ['membangun', 'produk', 'engineering'];

const deck = (slug: string, title: string, slides: number, desc: string): Deck =>
  ({ slug, title, type: 'Series Deck', tags: TAGS, desc, lang: 'ID', slides, color: '', date: DATE });
const post = (slug: string, title: string, desc: string): Post =>
  ({ slug, title, tag: 'membangun', desc, date: DATE, color: '', accent: 'membangun' });
const note = (slug: string, title: string, mins: number, tags: string[], excerpt: string): BlogPost =>
  ({ slug, title, date: DATE, mins, tags: ['membangun', ...tags], excerpt });

/** Reading order; `n` is the chip label ("P" for the prologue). The same slug serves the note, deck and carousel. */
export const parts = [
  { slug: 'membangun-0-prolog', n: 'P', short: 'Prolog: tiga jarak', who: 'Mulai di sini', pitch: 'Kenapa kode yang jalan di laptopmu belum tentu menolong siapa pun.' },
  { slug: 'membangun-1-kebutuhan', n: '1', short: 'Kebutuhan', who: 'Sebelum kode', pitch: 'Dari kata "cuma" sampai arti selesai yang disepakati.' },
  { slug: 'membangun-2-estimasi', n: '2', short: 'Estimasi', who: 'Selama kode', pitch: 'Rentang, potongan kecil, dan kabar buruk yang datang awal.' },
  { slug: 'membangun-3-rilis', n: '3', short: 'Rilis', who: 'Setelah kode', pitch: 'Jalan mundur, review toko aplikasi, dan pengguna sungguhan.' }
];
const [s0, s1, s2, s3] = parts.map((x) => x.slug);

export const notes: BlogPost[] = [
  note(s0, 'Kodenya Sudah Jalan, Kenapa Pekerjaannya Belum Selesai?', 6, ['produk', 'karier'],
    'Fiturmu jalan di laptop, lalu tiketnya kembali tiga kali. Prolog tentang tiga jarak yang menentukan apakah kodemu menolong orang: kebutuhan, janji, dan pemakaian.'),
  note(s1, 'Part 1: Kebutuhan, Menemukan Pekerjaan di Balik Kata "Cuma"', 8, ['kebutuhan', 'ux'],
    'Satu tombol bisa membawa aturan, uang, dan stok di belakangnya. Cara menggali permintaan, menggambar jalan pulang sebuah sentuhan, dan menyepakati arti selesai.'),
  note(s2, 'Part 2: Estimasi, Membuat Janji yang Masih Bisa Ditepati', 8, ['estimasi', 'komunikasi'],
    '"Dua hari juga beres" sering lahir dari bayangan hari yang sempurna. Begini cara memberi rentang, memotong tugas, dan mengabarkan keterlambatan selagi masih murah.'),
  note(s3, 'Part 3: Rilis, Saat Fiturmu Bertemu Orang Sungguhan', 8, ['rilis', 'produk'],
    'Satu baris perubahan pukul sebelas malam, penolakan toko aplikasi, dan unduhan yang naik tanpa ada yang kembali. Panduan merilis dengan tenang dan belajar dari pemakaian.')
];

export const decks: Deck[] = [
  deck(s0, 'Membangun · Prolog: Kode Jalan, Pekerjaan Belum Selesai', 9,
    'Tiga jarak antara kode yang jalan dan aplikasi yang berguna, satu kebiasaan untuk memperpendeknya, dan peta tiga part lanjutannya.'),
  deck(s1, 'Membangun #1: Kebutuhan di Balik Kata "Cuma"', 10,
    'Kejadian terakhir, jalan pulang sebuah sentuhan, permintaan ganda, empat keadaan layar, dan definisi selesai. Part 1 dari 3.'),
  deck(s2, 'Membangun #2: Estimasi dan Janji', 10,
    'Rentang waktu, kerja yang tidak terlihat, potongan yang bisa dicoba, dan empat bagian kabar keterlambatan. Part 2 dari 3.'),
  deck(s3, 'Membangun #3: Rilis dan Hari-Hari Setelahnya', 10,
    'Jalan mundur, migrasi bertahap, review toko aplikasi, cara pakai yang tak terduga, dan satu angka yang layak dilihat. Part 3 dari 3.')
];

export const posts: Post[] = [
  post(s0, 'Kode Jalan, Kenapa Tiketnya Kembali Lagi?',
    'Karena kamu mengujinya di dunia yang terlalu rapi. Tiga jarak antara kode yang jalan dan aplikasi yang berguna. Prolog Seri Membangun.'),
  post(s1, '"Cuma Tambah Tombol" dan Ruangan di Baliknya',
    'Satu pertanyaan bisa mengubah isi permintaan. Kebutuhan, jalan pulang data, empat keadaan layar, dan arti selesai. Part 1/3.'),
  post(s2, 'Angka yang Terucap Jadi Jadwal Orang Lain',
    'Catatan lama, rentang, potongan sehari, dan cara memberi kabar buruk sebelum mahal. Part 2/3.'),
  post(s3, 'Rilis yang Baik Terasa Membosankan',
    'Coba jalan mundurnya, sisihkan waktu review, tonton orang memakainya, lalu pilih satu angka. Part 3/3.')
];
