// "Cerita Programmer": the weeks that are ready to publish. A week goes live by saving its export as
// NN.md in this folder, adding a line here and running `bun run cerita`.
export type Week = { n: number; slug: string; short: string; date: string; tags: string[]; excerpt: string };


export const weeks: Week[] = [
  { n: 1, slug: 'cuma-tambah-tombol', short: 'Cuma tambah tombol', date: '2026-12-26', tags: ['kebutuhan', 'komunikasi'],
    excerpt: 'Satu tombol, janji satu jam, lalu dua belas pertanyaan yang tidak satu pun tentang tombol. Cerita tentang asumsi yang bersembunyi di balik kata “cuma”.' },
  { n: 2, slug: 'di-balik-tombol', short: 'Di balik tombol', date: '2026-12-26', tags: ['jaringan', 'backend'],
    excerpt: 'Tombol ditekan tiga kali dan layarnya diam. Di server, tiga jadwal dokter sudah tercatat. Apa yang hilang di antara jempol dan basis data?' },
  { n: 3, slug: 'layar-lupa-didesain', short: 'Layar yang lupa didesain', date: '2026-12-26', tags: ['uiux', 'mobile'],
    excerpt: 'Pengguna baru melihat layar putih dan mengira HP-nya terlalu tua. Kodenya tidak salah. Hanya ada tiga keadaan layar yang tidak pernah dibicarakan siapa pun.' },
  { n: 4, slug: 'kapan-disebut-selesai', short: 'Kapan disebut selesai?', date: '2026-12-26', tags: ['definisi-selesai', 'kerja-tim'],
    excerpt: 'Satu tiket dipindahkan ke kolom Selesai tiga kali dalam seminggu, dan setiap kali pembuatnya yakin. Selesai menurut siapa, sebenarnya?' },
  { n: 8, slug: 'mengabarkan-keterlambatan', short: 'Mengabarkan keterlambatan', date: '2026-12-26', tags: ['estimasi', 'komunikasi'],
    excerpt: '“Masih jalan,” jawabnya di rapat pagi. Ia tidak berbohong. Hanya saja, semua orang masih percaya pada hari Jumat, dan ia sudah tidak.' },
  { n: 9, slug: 'malam-sebelum-rilis', short: 'Malam sebelum rilis', date: '2026-12-26', tags: ['rilis', 'kerja-tim'],
    excerpt: 'Pukul sebelas malam, satu baris perubahan, dan satu pertanyaan yang tidak bisa dijawab siapa pun: kalau besok pagi ternyata salah, cara mundurnya bagaimana?' },
  { n: 14, slug: 'di-hp-ku-normal', short: '“Di HP-ku normal”', date: '2026-12-26', tags: ['debugging', 'mobile'],
    excerpt: 'Dua HP dengan tipe, sistem, dan versi aplikasi yang sama. Yang satu bisa absen, yang satu ditolak tiga malam berturut-turut. Petunjuknya ada di pojok layar sejak awal.' },
  { n: 18, slug: 'pesan-pertama-yang-masuk', short: 'Pesan pertama yang masuk', date: '2026-12-26', tags: ['insiden', 'kerja-tim'],
    excerpt: 'Satu orang tidak bisa keluar dari parkiran. “Mungkin cuma satu orang.” Dua puluh menit kemudian telepon berdering, dan antreannya sudah sampai jalan raya.' },
  { n: 22, slug: 'hari-pertama-menebak', short: 'Hari pertama: menebak', date: '2026-12-26', tags: ['debugging'],
    excerpt: 'Selisihnya cuma seribu rupiah. Enam jam kemudian ada satu bug, tujuh perubahan, dan satu angka baru yang tidak bisa dijelaskan.' },
  { n: 23, slug: 'hari-kedua-mempersempit', short: 'Hari kedua: mempersempit', date: '2026-12-26', tags: ['debugging', 'git'],
    excerpt: 'Empat belas kemungkinan di papan tulis, semuanya masuk akal. Satu pertanyaan menghapus delapan di antaranya sekaligus: di titik ini, angkanya masih benar atau sudah salah?' },
  { n: 27, slug: 'setelah-serah-terima', short: 'Setelah serah terima', date: '2026-12-26', tags: ['pemeliharaan', 'dokumentasi'],
    excerpt: 'Ada satu baris kode yang sengaja melewati kamar 7. Dokumentasinya empat belas halaman dan semuanya benar, tetapi tidak satu pun menjelaskan mengapa.' },
  { n: 31, slug: 'sementara-dulu', short: '“Sementara dulu”', date: '2026-12-26', tags: ['utang-teknis'],
    excerpt: 'TODO itu berulang tahun yang ketiga hari ini, dan penulisnya ternyata dirinya sendiri. Lalu depot kedua akan dibuka tiga minggu lagi.' },
  { n: 35, slug: 'tidak-diubah-tetapi-rusak', short: 'Tidak diubah, tetapi rusak', date: '2026-12-26', tags: ['pemeliharaan', 'monitoring'],
    excerpt: 'Aplikasi suhu menunjukkan minus delapan belas, tetapi lantai gudangnya basah. Kodenya tidak disentuh sebelas bulan. Lalu apa yang berubah?' },
  { n: 36, slug: 'pustaka-yang-ditinggal', short: 'Pustaka yang ditinggal', date: '2026-12-26', tags: ['pemeliharaan', 'keamanan'],
    excerpt: 'Pustakanya masih bisa dipasang tanpa satu peringatan pun. Balasan terakhir pembuatnya berumur dua tahun, dan ada satu laporan yang tidak akan pernah ditambal.' },
  { n: 40, slug: 'satu-kata-tiga-arti', short: 'Satu kata, tiga arti', date: '2026-12-26', tags: ['komunikasi', 'kerja-tim'],
    excerpt: 'Tiga orang mengangguk pada kata “selesai”, lalu pulang membawa tiga gambar yang berbeda. Malamnya seorang penyewa berdiri di loket, mencari tombol yang belum ada.' },
  { n: 44, slug: 'dua-puluh-komentar', short: 'Dua puluh komentar', date: '2026-12-26', tags: ['code-review', 'karier'],
    excerpt: 'Kode pertama Rio mendapat dua puluh komentar sebelum makan siang. Ia ingat jumlahnya dan rasanya. Ketika ditanya isinya, ia hanya ingat dua.' },
  { n: 48, slug: 'program-pertama', short: 'Program pertama yang jalan', date: '2026-12-26', tags: ['karier'],
    excerpt: 'Jendela hitam di bilik warnet, dan satu kata: Halo. Lima belas tahun kemudian program yang jalan terasa seperti kewajiban. Kapan rasa itu mulai pudar?' },
  { n: 49, slug: 'hari-hari-ingin-berhenti', short: 'Hari-hari ingin berhenti', date: '2026-12-26', tags: ['karier', 'kesehatan-kerja'],
    excerpt: 'Minggu malam keempat berturut-turut ia mencari contoh surat pengunduran diri. Cerita tentang lelah, membandingkan diri, dan jujur kepada satu orang.' }
];

/** Small changes the web version needs, applied on import so the exports stay as written. Each must still
 *  match, so an entry is dropped once the plan itself is corrected. */
export const edits: Record<number, [from: string, to: string][]> = {
  8: [[' di kolom komentar', '']], // the site has no comments
  9: [
    ['tambah kolom baru, isi dari yang lama, dan tulis ke keduanya', 'tambah kolom baru, tulis ke keduanya, lalu salin isi yang lama'], // same order as konten 333; the other order loses rows
    ['Minggu lalu, di titik ini, tangan Fajar gemetar.', 'Minggu lalu, di titik ini, Fajar hampir menekan tombol karena ingin pulang.'] // as told in the article
  ],
  18: [['Yang tersisa dari minggu ini: pesan pertama', 'Yang tersisa dari pesan pertama']],
  23: [['Citra memulai minggu ini dengan', 'Citra memulai hari kedua dengan']],
  27: [['Tulis di bawah, lengkap dengan', 'Tuliskan, lengkap dengan']],
  35: [['openssl s_client -connect contoh.id:443 -servername contoh.id 2>/dev/null | openssl', 'openssl s_client \\\n  -connect contoh.id:443 \\\n  -servername contoh.id \\\n  2>/dev/null \\\n  | openssl']], // fits a phone, still copies as one command
  36: [['Kalau ada komentarnya, kutip di sini.', 'Kalau ada komentarnya, apa bunyinya?']],
  40: [['Kan kemarin sudah sepakat', 'Kan tadi pagi sudah sepakat'], ['terlanjur', 'telanjur']], // the meeting was the same morning
  44: [['Tuliskan bunyinya di sini.', 'Tuliskan bunyinya.']],
  48: [[' di kolom komentar', ''], ['mengklik', 'mengeklik'], ['kalau riwayatnya dibersihkan', 'kalau data perambannya dibersihkan']]
};
