// "Problem dan Solusi Bisnis yang Melakukan Digitalisasi": a five-part series written by
// Khoiron Rois, from the author's own work as a software and product engineer. Every piece here is
// marked `pick`, so it leads page 1 of its list with the "Rekomendasi" badge.
import type { Deck, Post, BlogPost } from '../../data';

export const SERIES = 'Problem dan Solusi Bisnis yang Melakukan Digitalisasi';
const DATE = '2026-11-29';
const TAGS = ['digitalisasi', 'manajemen', 'product'];

const deck = (slug: string, title: string, slides: number, desc: string): Deck =>
  ({ slug, title, type: 'Series Deck', tags: TAGS, desc, lang: 'ID', slides, color: '', date: DATE, pick: true });
const post = (slug: string, title: string, desc: string): Post =>
  ({ slug, title, tag: 'digitalisasi', desc, date: DATE, color: '', accent: 'digitalisasi', pick: true });
const note = (slug: string, title: string, mins: number, tags: string[], excerpt: string): BlogPost =>
  ({ slug, title, date: DATE, mins, tags: ['digitalisasi', ...tags], excerpt, pick: true });

/** The five parts in reading order; the same slug is used for the note, the deck and the carousel. */
export const parts = [
  { slug: 'digitalisasi-1-kontrak-milestone', short: 'Kontrak milestone', who: 'Business owner' },
  { slug: 'digitalisasi-2-peta-proses-bisnis', short: 'Peta proses bisnis', who: 'Product & project manager' },
  { slug: 'digitalisasi-3-dokumen-mikromodul', short: 'Dokumen mikromodul', who: 'Dokumentasi' },
  { slug: 'digitalisasi-4-tim-yang-memiliki', short: 'Tim yang ikut memiliki', who: 'Tim teknis' },
  { slug: 'digitalisasi-5-uiux-dan-qa', short: 'UI/UX dan QA sejak awal', who: 'Desainer & QA' }
];
const [s1, s2, s3, s4, s5] = parts.map((x) => x.slug);

export const notes: BlogPost[] = [
  note(s1, 'Part 1: Semua Merasa Sudah Sepakat, Kenapa Proyeknya Tetap Molor?', 9, ['manajemen', 'kontrak'],
    'Digitalisasi jarang gagal karena teknologi. Akarnya hampir selalu knowledge transfer yang putus, dimulai dari puncaknya: goals yang tidak pernah diucapkan, dan gray zone di antara business owner dan dua tangan kanannya.'),
  note(s2, 'Part 2: Kenapa Tim Membangun Fitur yang Tidak Pernah Dipakai?', 8, ['manajemen', 'bpm'],
    'Aplikasinya selesai tepat waktu, kodenya rapi, tapi agent di lapangan tetap bekerja dengan cara lama. Masalahnya bukan di kode, tapi di peta proses bisnis yang tidak pernah digambar.'),
  note(s3, 'Part 3: Dokumennya Sudah Lengkap, Kenapa Tetap Tidak Ada yang Baca?', 9, ['dokumentasi', 'kanban'],
    'Buku PRD setebal apa pun tidak berguna kalau tidak dibaca. Mikromodul, notulen otomatis, papan kanban terintegrasi, dan dokumen yang saling menaut seperti graph.'),
  note(s4, 'Part 4: Timnya Rajin Kerja, Tapi Kenapa Tidak Peduli Produknya?', 9, ['tim', 'ddd', 'tdd'],
    'Tim yang hanya diberi perintah akan mengerjakan tugas, bukan membangun produk. Empat masalah orang di tim teknis, dan solusinya: product knowledge, jenjang yang jelas, KPI, serta DDD dan TDD.'),
  note(s5, 'Part 5: Desainer Dikira Tukang Gambar, QA Dikira Tukang Cari Bug', 9, ['uiux', 'qa', 'design-token'],
    'Dua peran yang paling sering diremehkan justru menyambungkan seluruh rantai. UX developer yang bekerja seperti programmer, design token, dan QA yang hadir sejak perencanaan.')
];

export const decks: Deck[] = [
  deck(s1, 'Digitalisasi #1: Semua Sepakat, Kenapa Proyek Tetap Molor?', 9,
    'Pemilik hanya bertanya kapan jadi dan berapa biayanya. Di antara dua pertanyaan itu ada gray zone. Kontrak cara kerja per milestone menutupnya. Part 1 dari 5.'),
  deck(s2, 'Digitalisasi #2: Fitur yang Tidak Pernah Dipakai', 9,
    'Business process model sebagai fondasi: siapa pelakunya, apa yang ia lakukan, data apa yang lahir. Contoh bisnis broker dan retail. Part 2 dari 5.'),
  deck(s3, 'Digitalisasi #3: Dokumen Lengkap yang Tidak Dibaca', 9,
    'Manajer gagal menyampaikan, tim gagal menerima. Tiga solusi: media yang tepat, ruang kerja terintegrasi, dan dokumen sebagai graph. Part 3 dari 5.'),
  deck(s4, 'Digitalisasi #4: Rajin Kerja, Tapi Tidak Merasa Memiliki', 9,
    'Product knowledge, jenjang junior–senior–head of engineering, KPI yang tidak menghukum, serta DDD dan TDD. Part 4 dari 5.'),
  deck(s5, 'Digitalisasi #5: Bukan Tukang Gambar, Bukan Tukang Cari Bug', 9,
    'UX developer dengan prototipe kode state, design token lintas platform, dan QA sejak perencanaan. Lalu seluruh rantai tersambung kembali. Part 5 dari 5.')
];

export const posts: Post[] = [
  post(s1, 'Proyekmu Molor Bukan Karena Programmernya',
    'Satu permintaan "kecil" di bulan kedua bisa menggeser seluruh jadwal. Begini kontrak milestone membuat setiap perubahan punya harga yang terlihat. Part 1/5.'),
  post(s2, 'Kode Rapi, Tapi Tidak Ada yang Pakai',
    'Tim membangun daftar fitur dari kantor pusat. Agent di lapangan tetap bekerja dengan cara lama. Tiga pertanyaan BPM yang mencegahnya. Part 2/5.'),
  post(s3, 'Tidak Ada yang Baca Dokumen 80 Halaman',
    'Pecah jadi mikromodul, rekam setiap meeting, dan tautkan semuanya. Junior bisa menelusuri asal tiketnya tanpa bertanya ke tiga orang. Part 3/5.'),
  post(s4, 'Tim yang Cuma Diberi Perintah Akan Cuma Menjalankan Perintah',
    'Ownership tidak bisa dipaksa. Ia tumbuh dari product knowledge, jenjang yang jelas, angka yang jujur, dan pengetahuan yang tertanam di kode. Part 4/5.'),
  post(s5, 'Desainer dan QA Bukan Pelengkap',
    'Handoff UX berupa kode, satu warna tombol untuk empat platform, dan QA yang ikut rapat perencanaan. Lalu seluruh rantai tersambung. Part 5/5.')
];
