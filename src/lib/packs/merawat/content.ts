// Bodies of "Seri Merawat" (see meta.ts). Written to the reader from the points of the owner's content plan
// (weeks 27-39), without its characters. Numbers inside the examples and illustrations are examples.
import type { DeckSlide, PostSlide } from '../../data';
import { p, ul, ol, b, c, pre, table, fig, node, ask, arr, row, loop, story, stack, hub, vs, checks, chat, iceberg, screens, range, halve, quad, cycle, anatomy, receipt, dots, type Full } from '../../blog-html';
import { parts } from './meta';

const [s0, s1, s2, s3] = parts.map((x) => x.slug);
const go = (slug: string, label: string) => `<a href="#blog/${slug}">${label}</a>`;
const next = (slug: string, text: string) => p(`${b('Berikutnya:')} ${text} ${go(slug, 'Lanjut baca →')}`);

// ───────────────────────────── Blog ─────────────────────────────

export const noteBodies: Record<string, Full> = {
  [s0]: {
    lead: 'Kode yang tidak berubah tetap berdiri di atas hal-hal yang berubah, dan merawat adalah pekerjaan menjaga keduanya tetap cocok.',
    sections: [
      { id: 'satu-label', title: 'Satu label, tiga hari', body:
        p('<em>Prolog Seri Merawat. Untuk kamu yang aplikasinya sudah dipakai orang, lalu mulai merasa setiap perubahan kecil makin berat.</em>',
          'Senin pagi ada pesan masuk. Isinya satu kalimat, dan kamu tersenyum karena akhirnya ada permintaan yang benar-benar kecil.') +
        chat('Permintaan yang terdengar kecil', 'Pertanyaan terakhir itu tulus. Sering kali kamu sendiri belum punya jawabannya.',
          { who: 'Kepala operasional', text: 'Tolong tulisan "Kode Booking" diganti "Kode Pesanan", ya.' },
          { who: 'Kamu', text: 'Siap, siang ini beres.', me: true },
          { who: 'Bagian keuangan', text: 'Laporan harian kami kok kosong?' },
          { who: 'Kepala operasional', text: 'Tiga hari untuk satu tulisan?' }) +
        p('Tulisan di layar memang selesai dalam sepuluh menit. Lalu kamu ingat email konfirmasi juga memuatnya. E-tiket PDF juga. Keesokan harinya laporan keuangan kosong, karena ada skrip yang mencari kolom dengan nama persis "Kode Booking" di berkas ekspor, dan kamu baru saja mengganti nama kolom itu.',
          'Tidak ada yang malas dalam kejadian ini. Tidak ada yang ceroboh juga. Yang terjadi: selama aplikasi itu hidup, ada banyak hal yang diam-diam bersandar pada satu tulisan, dan tidak seorang pun mencatatnya.') },
      { id: 'makin-mahal', title: 'Perubahan yang sama, harga yang berbeda', body:
        p('Coba buka riwayat tiket aplikasimu dan cari permintaan yang mirip dari waktu ke waktu. Mengganti "No HP" menjadi "No WhatsApp" di tahun pertama, misalnya, dibandingkan mengganti label lain tahun ini. Ukurannya sama. Sering kali yang mengerjakan juga orang yang sama.') +
        range('Berkas yang disentuh untuk mengganti satu label', 'Angka contoh. Kamu bisa membuat grafik ini dari riwayat tiketmu sendiri dalam satu sore.', 'berkas', 10,
          { name: 'Tahun pertama', from: 1, to: 2, note: 'satu layar' },
          { name: 'Tahun kedua', from: 3, to: 5, note: 'email dan PDF ikut' },
          { name: 'Tahun ketiga', from: 7, to: 9, note: 'ekspor, skrip, salinan' }) +
        p('Ketika tim mulai terasa lambat, tuduhan pertama biasanya jatuh ke orangnya. Rapat dipangkas, daftar tugas dibuat lebih rinci, jam pulang makin malam. Hasilnya hampir sama, sebab yang memburuk adalah jalannya. Orang yang mengebut di jalan berlubang tetap akan pelan.') },
      { id: 'angka-satu', title: 'Angka satu yang pernah benar', body:
        p(`Ada jenis masalah yang lebih halus lagi: kode yang tidak disentuh siapa pun, lalu suatu hari menjadi salah. Bayangkan aplikasi pesan antar galon dengan satu baris ini di dalamnya: ${c('depotId = 1')}. Saat ditulis, depotnya memang cuma satu.`) +
        story('Umur sebuah angka satu', 'Barisnya sama persis dari awal sampai akhir. Yang berubah adalah usahanya.',
          { at: 'Hari rilis', title: 'Pilihan yang tepat', text: 'Kurir butuh aplikasinya besok pagi. Menulis angka 1 butuh lima detik, aturan pemilihan depot butuh dua hari.', tag: 'benar', mood: 'up' },
          { at: 'Tahun pertama', title: 'Yang lain ikut bersandar', text: 'Stok, ongkir, dan nomor nota ditulis dengan anggapan yang sama. Tidak ada yang merasa mengambil jalan pintas.' },
          { at: 'Tahun kedua', title: 'Penulisnya pindah tim', text: 'Alasan di balik angka itu ikut pergi. Yang tersisa hanya kodenya.' },
          { at: 'Tahun ketiga', title: 'Depot kedua dibuka', text: 'Angka 1 menjadi salah tanpa diubah satu huruf pun, bersama semua yang berdiri di atasnya.', tag: 'salah', mood: 'down' }) +
        p('Software tidak berkarat seperti besi. Ia menua dengan cara lain: anggapan di dalamnya tertinggal oleh kenyataan di luarnya. Usaha bertambah cabang, sertifikat habis masa berlaku, pembuat pustaka berganti pekerjaan, toko aplikasi mengubah aturan. Kodemu diam, dan justru diamnya itu yang membuatnya keliru.') },
      { id: 'tak-terlihat', title: 'Pekerjaan yang baru terlihat saat gagal', body:
        p('Sekarang bayangkan dua laporan akhir pekan. Yang satu berbunyi "tombol pesan ulang sudah jadi". Yang lain berbunyi "tidak terjadi apa-apa". Laporan kedua mungkin butuh kerja lebih banyak, tapi tidak ada yang bertepuk tangan untuk hari yang biasa saja.',
          'Itu sebabnya perawatan selalu kalah antre. Bug punya pengguna yang menunggu. Fitur punya rapat yang menagih. Memperbarui sertifikat atau membereskan salinan kode tidak ditunggu siapa pun, sampai hari ketika semuanya berhenti.') +
        vs('Dua cara memandang aplikasi yang sudah rilis', 'Dianggap selesai', 'Dianggap hidup',
          ['Dibuka lagi kalau ada yang mengeluh', 'Ditengok berkala, walau sebentar'],
          ['Alasan tersimpan di kepala pembuatnya', 'Alasan ditulis di dekat kodenya'],
          ['Jalan pintas dilupakan', 'Jalan pintas punya tanggal dan pemilik'],
          ['Dirawat selamanya, atau ditinggal begitu saja', 'Ada saatnya ditutup dengan pamit']) +
        p('Rasa bosan ternyata petunjuk yang buruk. Ia hanya memberi tahu bahwa hari ini belum ada yang berteriak. Ia tidak memberi tahu berapa minggu yang tersisa sebelum ada.') },
      { id: 'tesis', title: 'Yang sebenarnya dirawat', body:
        p('Kebanyakan orang mengira merawat berarti menjaga kode tetap rapi. Kerapian membantu, tetapi ia alat, dan alat bisa dipakai di tempat yang salah. Modul berantakan yang tidak pernah disentuh boleh tetap berantakan. Modul yang rapi tapi alasannya hilang tetap berbahaya.',
          'Seri ini berangkat dari satu gagasan. ' + b('Yang kamu rawat adalah kecocokan antara kode dan dunia yang memakainya.') + ' Kecocokan itu bisa lepas di tiga tempat: di masa lalu, ketika alasan sebuah keputusan hilang; di masa kini, ketika jalan pintas mulai menagih; dan di masa depan, ketika sesuatu di luar kodemu berubah menurut jadwalnya sendiri.') +
        stack('Tiga hal yang perlu dijaga', 'Baca dari bawah. Kamu sulit memilih utang yang layak dibayar kalau belum paham kodenya.',
          { name: 'Waktu yang berjalan', does: 'Mengawasi sertifikat, pustaka, dan aturan luar, lalu tahu kapan sebaiknya berhenti.', without: 'rusak pada hari yang tidak kamu pilih.' },
          { name: 'Utang yang dipilih', does: 'Mencatat jalan pintas, membayar yang bunganya besar, membiarkan sisanya dengan sadar.', without: 'setiap tiket makin lama, dan tidak ada yang tahu sebabnya.' },
          { name: 'Alasan yang diwariskan', does: 'Mencari tahu mengapa kodenya begitu sebelum mengubahnya.', without: 'kamu menghidupkan lagi masalah yang sudah lama selesai.' }) },
      { id: 'peta', title: 'Peta tiga part', body:
        p(`${go(s1, b('Part 1: Mewarisi Kode Tanpa Kehilangan Alasannya'))} dimulai di hari pertama kamu memegang aplikasi buatan orang lain. Dokumentasinya ada, tapi hanya menjelaskan apa. Kamu akan menemukan fungsi dengan nama yang membuatmu menghela napas, komentar "jangan diubah", dan dorongan kuat untuk memulai dari nol. Part ini menunjukkan urutan yang lebih murah: bertanya, membaca riwayat, mencatat kelakuan lama dengan tes, lalu mengganti satu bagian pada satu waktu.`,
          `${go(s2, b('Part 2: Utang Teknis, dari Satu TODO sampai ke Meja Atasan'))} membahas jalan pintas yang kamu dan timmu ambil sendiri. Kapan ia wajar, kapan bunganya sudah terlalu besar, mana yang layak dibayar, dan bagaimana menjelaskannya kepada orang yang bertanya "fitur barunya mana?" tanpa membuatnya merasa sedang diceramahi.`,
          `${go(s3, b('Part 3: Aplikasi yang Menua Diam-Diam, dan Cara Menutupnya'))} melihat ke luar kode. Di sana ada sertifikat, pustaka yang ditinggal pembuatnya, dan tenggat yang ditentukan orang lain. Bagian akhirnya membahas hal yang jarang dibicarakan: mematikan aplikasi dengan baik, supaya tidak ada data dan orang yang tertinggal di dalamnya.`) },
      { id: 'jujur', title: 'Harga dan batasnya', body:
        p('Perawatan memakan waktu, dan waktunya diambil dari sesuatu. Ada tiket yang selesai lebih lama. Ada permintaan yang mundur seminggu, dan kamu yang harus mengabarkannya. Kalau ada yang berjanji merawat aplikasi tidak butuh biaya, ia sedang memindahkan tagihannya ke orang lain.',
          'Tidak semua hal perlu dirawat dengan serius juga. Purwarupa yang akan dibuang, skrip sekali jalan, dan aplikasi yang sudah punya tanggal tutup cukup diperiksa seperlunya. Saat sistem sedang rusak dan orang menunggu, hentikan dulu kerusakannya. Isi seri ini untuk hari-hari biasa, dan hari biasa itulah yang sedang kamu jaga.') },
      { id: 'cara-baca', title: 'Cara membacanya', body:
        ul('Baru menerima aplikasi dari orang lain? Baca berurutan dari Part 1.',
          'Aplikasinya buatanmu sendiri dan terasa makin berat? Mulai dari Part 2, lalu mundur ke Part 1 saat kamu bertemu kode yang tidak kamu kenali lagi.',
          'Aplikasinya tenang dan sudah lama tidak dibuka? Langsung ke Part 3. Ketenangan itu perlu diperiksa.') +
        p('Sambil membaca, siapkan satu aplikasi sungguhan di pikiranmu. Setiap part ditutup dengan daftar kecil yang bisa langsung kamu kerjakan di sana, dan sebagian besar muat dalam setengah jam.',
          'Kalau ingin mulai sekarang juga, buka satu aplikasi yang paling lama tidak kamu sentuh. Tanyakan satu hal: kalau ia berhenti bekerja malam ini, siapa yang pertama tahu? Bila jawabannya "pengguna", kamu sudah menemukan alasan untuk melanjutkan.') +
        next(s1, 'hari pertama setelah serah terima, saat semua orang bilang "tinggal baca dokumentasinya".') }
    ]
  },

  [s1]: {
    lead: 'Kode warisan jarang gagal karena jelek; ia gagal karena diubah oleh orang yang belum tahu apa yang sedang dijaganya.',
    sections: [
      { id: 'semoga-lancar', title: 'Folder proyek dan ucapan "semoga lancar"', body:
        p(`<em>Seri Merawat, Part 1 dari 3. Kalau belum, baca ${go(s0, 'prolognya')} dulu.</em>`,
          'Serah terimanya sembilan menit. Kamu mendapat akses repositori, tautan README, dan tepukan di bahu. Siangnya aplikasi menyala di laptopmu, semua layar terbuka, dan kamu merasa cukup siap.',
          `Lalu pengelola rumah kos yang memakai aplikasi itu menelepon. Penghuni kamar 7 tidak pernah menerima tagihan. Kamu mencari kode pengirim tagihan dan menemukan satu baris: ${c('if (room.number === 7) continue;')}. Kamu paham persis apa yang dilakukannya. Kamu sama sekali tidak tahu kenapa ada orang yang menulisnya.`) +
        iceberg('Isi serah terima', 'Bagian bawah tidak bisa ditemukan dengan membaca kode semalaman.', 'Kode, README, akses server',
          'Alasan di balik pengecualian', 'Jadwal yang pernah bertabrakan', 'Akun atas nama pribadi', 'Kebiasaan pengguna lama', 'Hal yang dikhawatirkan pemilik') +
        p('Dugaan yang wajar: kalau tidak tertulis, berarti tidak penting. Hapus saja barisnya. Padahal kamar 7 bisa jadi milik penjaga kos yang tinggal gratis, dan sistemnya mungkin mengejar semua bulan yang belum ditagih begitu pengecualian itu hilang. Penghuni baru bisa menerima tagihan belasan bulan yang tidak pernah ia tinggali.',
          'Dokumentasi umumnya menjawab apa. Alasannya jarang ditulis karena, bagi orang yang bertahun-tahun hidup bersama sistem itu, semuanya terasa jelas.') },
      { id: 'satu-jam', title: 'Pinjam satu jam sebelum mereka terlalu jauh', body:
        p('Selama pemilik lama masih bisa dihubungi, satu jam bersamanya lebih berharga daripada seminggu menebak. Jangan minta ia menjelaskan ulang README. Datanglah dengan daftar hal yang tidak bisa dijawab oleh kode.') +
        table(['Pertanyaan', 'Yang biasanya muncul'],
          ['Pengecualian ini untuk siapa, dan apakah orangnya masih ada?', 'Aturan khusus yang sudah kedaluwarsa'],
          ['Kenapa jam, angka, atau batasnya segini?', 'Tabrakan dengan proses lain, kesepakatan lama'],
          ['Layanan mana yang memakai akun atau kartu pribadimu?', 'Pengingat yang akan mati saat kartunya diganti'],
          ['Apa yang kamu kerjakan dengan tangan setiap bulan?', 'Langkah manual yang tidak pernah ditulis'],
          [b('Apa yang paling kamu khawatirkan dari sistem ini?'), 'Hal terpenting, dan hampir selalu lupa disebut']) +
        p(`Tulis jawabannya di satu berkas, misalnya ${c('MENGAPA.md')}. Tiga baris per keputusan sudah cukup: apa yang dipilih, alasannya, dan kapan keputusan itu boleh dibongkar. "Tagihan dibuat pukul 04.00, karena pencadangan berjalan tengah malam. Boleh dipindah kalau jadwal pencadangan berubah." Orang berikutnya akan berterima kasih, dan orang berikutnya itu bisa jadi kamu sendiri tahun depan.`) },
      { id: 'arkeolog', title: 'Kalau pemilik lamanya sudah tidak ada', body:
        p(`Suatu hari kamu akan bertemu fungsi bernama ${c('fixFinal2')}. Isinya empat puluh baris, variabelnya ${c('a')}, ${c('b')}, dan ${c('tmp')}, dan kerjanya aneh: ia menggeser uang makan di slip gaji satu rupiah ke atas atau ke bawah. Reaksi pertama hampir selalu sama. "Siapa yang menulis begini?"`,
          `${c('git blame')} memberi nama dalam satu detik, dan banyak orang berhenti di nama itu. Padahal penjelasannya sering hanya berjarak satu perintah lagi.`) +
        pre(`# Siapa dan kapan baris 40-80 terakhir diubah
git blame -L 40,80 src/gaji.js

# Baca pesan dan isi perubahan itu
git show <hash>

# Riwayat lengkap satu berkas, termasuk sebelum ganti nama
git log -p --follow -- src/gaji.js

# Commit yang menambah atau menghapus sebuah teks
git log -S "fixFinal2" --oneline`) +
        story('Dari kesal ke paham', 'Contoh penggalian. Keanehan satu rupiah itu ternyata menjaga sesuatu.',
          { at: 'Tebakan', title: '"Penulisnya ceroboh."', text: 'Kamu menulis versi baru yang bersih, sebelas baris, setiap komponen dibulatkan sendiri.', mood: 'down' },
          { at: 'Banding', title: 'Slip jadi salah jumlah', text: 'Tiga komponen Rp1.000.000,40 dibulatkan menjadi Rp3.000.000. Totalnya Rp3.000.001,20, dibulatkan menjadi Rp3.000.001.', tag: 'selisih 1 rupiah', mood: 'down' },
          { at: 'Riwayat', title: 'Pesan commit lama', text: 'Selisih sengaja ditaruh di uang makan. Gaji pokok dipakai menghitung lembur, jadi tidak boleh ikut bergeser.' },
          { at: 'Paham', title: 'Ganti namanya, jaga isinya', text: 'Fungsi itu diberi nama jelas, dan alasannya disalin menjadi komentar di atasnya.', tag: 'aman', mood: 'up' }) +
        p('Menghormati kode lama tidak mengharuskanmu menyukainya. Nama yang buruk tetap perlu diganti. Urutannya saja yang dibalik: cari dulu apa yang dijaga, baru rapikan.',
          'Beri batas pada penggalian ini. Ada kode aneh yang memang cuma aneh. Kalau satu jam mencari tidak menghasilkan alasan, catat bahwa kamu sudah mencarinya, lalu lanjutkan dengan hati-hati.') },
      { id: 'peta', title: 'Gambar peta sebelum menggali', body:
        p('Sebelum mengubah satu fungsi, jawab dua hal: siapa yang memanggilnya, dan apa yang ia ubah. Lima belas menit dengan pencarian di editor biasanya cukup, dan hasilnya sering mengejutkan.') +
        fig('Peta satu fungsi', 'Dugaan awal: hanya dipakai slip bulanan. Kenyataannya ada dua pemanggil lain.',
          row(node('Slip bulanan', 'Yang kamu tahu'), node('Tunjangan hari raya', 'Baru ketahuan'), node('Laporan tahunan', 'Baru ketahuan'), arr('memanggil'), node('Fungsi ini', 'Mengatur selisih pembulatan', true), arr('mengubah'), node('Uang makan', 'Dan hanya itu'))) +
        p('Peta itu juga menjadi jawaban yang baik ketika atasanmu bertanya kenapa menambah satu baris butuh tiga hari. Kamu bisa menunjuk kotaknya satu per satu.') },
      { id: 'tes-pencatat', title: 'Tulis tes yang mencatat, sebelum tes yang menuntut', body:
        p(`Di atas fungsi penting sering ada komentar ${c('// JANGAN DIUBAH. SUDAH JALAN.')} tanpa nama dan tanpa tanggal. Nasihatnya tidak bodoh, karena risikonya memang nyata. Hanya saja, membiarkannya juga punya harga. Orang mulai bekerja memutar: menyalin fungsinya, menulis nomor antrean dengan tangan, merapikan laporan setiap sore. Karena semuanya dikerjakan manusia, biaya itu tidak pernah muncul di tiket mana pun.`,
          'Jalan keluarnya adalah tes yang mencatat kelakuan sekarang, sering disebut <em>characterization test</em>. Tes biasa menyatakan apa yang seharusnya terjadi. Tes ini menyatakan apa yang memang terjadi hari ini, termasuk yang ganjil.') +
        pre(`import { test, expect } from 'vitest';
import { nomorBerikutnya } from './antrean';

test('setelah A99 muncul A100', () => {
  expect(nomorBerikutnya('A99', '2026-12-26T09:00:00+07:00')).toBe('A100');
});

// Ganjil: hari baru dimulai pukul 07.00 WIB, karena server memakai UTC.
// Dicatat apa adanya. Perbaikannya dikerjakan di perubahan terpisah.
test('pukul 06.50 WIB masih melanjutkan nomor kemarin', () => {
  expect(nomorBerikutnya('A42', '2026-12-26T06:50:00+07:00')).toBe('A43');
});`) +
        p('Tahan keinginan untuk membetulkan keganjilan itu saat kamu menemukannya. Begitu tesnya hijau, untuk pertama kali ada sesuatu selain manusia yang akan berteriak kalau fungsi itu berubah kelakuan.') },
      { id: 'rilis-kecil', title: 'Ubah sedikit, dan siapkan jalan pulang', body:
        p('Keberanian tidak banyak membantu di sini. Yang membantu adalah membuat kesalahan jadi murah. Pisahkan perubahan bentuk dari perubahan hasil, dan kirim masing-masing sebagai rilis sendiri.') +
        ol(b('Bentuk dulu.') + ' Huruf A dan B dikeluarkan dari dalam fungsi menjadi masukan. Semua tes tetap hijau.',
          b('Hapus salinan.') + ' Pemanggil lain diarahkan ke fungsi yang sama.',
          b('Tambah yang baru di balik sakelar.') + ' Huruf C ada di kode, tetapi pengaturannya masih mati.',
          b('Baru ubah kelakuan lama.') + ' Tes yang mencatat keganjilan diganti dengan sengaja, setelah penggunanya setuju.') +
        p('Kalau hari peluncuran ternyata bermasalah, kamu mematikan sakelar dan semua orang kembali bekerja dalam semenit. Ingat satu pengecualian: sakelar tidak menolong perubahan yang menghapus atau menimpa data. Untuk itu kamu butuh cadangan yang sudah pernah dicoba dipulihkan. Dan setelah semuanya stabil, buang sakelarnya, supaya ia tidak menjadi misteri baru.') },
      { id: 'dari-nol', title: 'Godaan "kita mulai dari nol saja"', body:
        p('Setelah beberapa kali tersandung, kalimat ini akan muncul di rapat, dan mungkin kamu yang mengucapkannya. Versi baru di kepala selalu bersih. Lima kotak di papan tulis, panahnya rapi, kodenya sepersepuluh dari yang lama. Dalam seminggu demonya sudah bisa menjual satu buku.',
          `Lalu orang yang bertahun-tahun berdiri di meja kasir datang membawa setumpuk barang. Ada buku titipan penulis, buku pelajaran yang tidak boleh kena diskon anggota, buku bekas tanpa barcode, dan sekolah yang membayar di akhir semester. Kode lama kusut karena tokonya memang serumit itu. Baris ${c("if (type === 'T')")} yang kamu sebut sampah ternyata aturan buku titipan.`,
          'Jadi sebelum memutuskan, daftarkan setiap percabangan yang menyangkut uang, stok, atau orang. Lalu cari asal-usulnya satu per satu.') +
        halve('Aturan yang asal-usulnya belum jelas', 'Angka contoh. Sisa di baris terakhir adalah yang akan hilang tanpa disadari bila kamu mulai dari nol hari ini.',
          [60, 'Semua percabangan di kode lama'], [41, 'Setelah tim menandai yang sudah dipahami'], [18, 'Setelah bertanya ke kasir dan pemilik'], [10, 'Setelah aturan yang sudah mati dicoret']) },
      { id: 'satu-bagian', title: 'Ganti satu bagian pada satu waktu', body:
        p(`Pilih bagian yang paling sakit, misalnya perhitungan harga yang tersebar di empat tempat. Buat modul baru yang hanya mengurus itu, lalu biarkan aplikasi lama bertanya kepadanya. Pendekatan bertahap ini dikenal sebagai pola <em>strangler fig</em>.`) +
        fig('Dua hitungan berjalan bersama', 'Pengguna belum merasakan apa pun sampai perbedaannya habis dijelaskan.',
          row(node('Penjualan', 'Masuk seperti biasa'), arr(), node('Hitungan lama', 'Yang dipakai kasir'), node('Modul baru', 'Hanya dicatat', true), arr(), ask('Hasilnya sama?'), arr('ya'), node('Pindah ke modul baru', 'Lalu hapus yang lama')),
        loop(b('Berbeda:') + ' cari sebabnya. Kadang modul baru yang salah, kadang yang lama.')) +
        p('Ini tidak nyaman. Dua gaya kode akan hidup berdampingan berbulan-bulan, dan dari meja kasir tidak ada yang tampak berubah. Gantinya: toko tidak pernah tutup, dan setiap bagian yang selesai langsung terasa di tiket berikutnya.',
          'Menulis ulang seluruhnya kadang memang tepat. Syaratnya, aturan lama sudah tertulis dan diperiksa pemakainya, ukurannya cukup untuk hitungan minggu, versi lama punya rencana selama masa peralihan, dan ada alasan yang tidak bisa dicapai bertahap, misalnya landasannya sudah tidak bisa dijalankan. Kalau alasannya hanya "kodenya jelek", hitung dulu yang akan hilang.') },
      { id: 'mulai', title: 'Mulai dari satu berkas', body:
        checks('Satu jam bersama kode warisanmu',
          'Pilih satu fungsi yang membuatmu menghela napas, lalu tulis satu kalimat tebakan tentang gunanya.',
          'Baca riwayatnya mundur selama lima belas menit, jangan berhenti di nama penulis.',
          'Cari semua yang memanggilnya dan gambar petanya.',
          'Tulis satu tes yang mencatat kelakuannya hari ini, tanpa mengubah apa pun.',
          'Tinggalkan komentar berisi alasan yang tadi kamu cari-cari.',
          'Tanyakan siapa yang sedang bekerja memutar karena bagian itu tidak boleh disentuh.') +
        p('Sebagian kode boleh dibiarkan tidur. Kalau tidak ada yang meminta perubahan dan tidak ada yang bekerja memutar karenanya, waktumu lebih berguna di tempat lain. Kode yang tidak lagi dipanggil siapa pun juga boleh dihapus tanpa menyelidiki riwayat hidupnya.',
          'Setelah beberapa minggu, kamu akan melihat pola lain. Sebagian keanehan itu berasal dari orang yang pernah berkata "sementara dulu, nanti dirapikan". Sesekali, nama di <em>blame</em> itu namamu sendiri.') +
        next(s2, 'jalan pintas, bunga yang ditagih diam-diam, dan cara membicarakannya dengan atasan.') }
    ]
  },

  [s2]: {
    lead: 'Utang teknis menjadi berbahaya ketika tidak ada yang tahu siapa pemegangnya, kapan jatuh temponya, dan berapa bunga yang sudah dibayar setiap hari.',
    sections: [
      { id: 'sementara', title: 'TODO yang berulang tahun', body:
        p(`<em>Seri Merawat, Part 2 dari 3. Sebelumnya: ${go(s1, 'mewarisi kode orang lain')}.</em>`,
          `Kamu mencari sebuah kata di kode dan menemukan komentar ini: ${c('// TODO: sementara, nanti ambil dari alamat pelanggan')}. Ada orang yang dulu malas, pikirmu. Kamu menjalankan ${c('git blame')}. Yang keluar namamu sendiri, tiga tahun lalu.`,
          'Kamu tidak malas waktu itu. Aplikasinya harus dipakai besok pagi, dan jalan pintas itu pilihan yang masuk akal. Kamu mungkin juga tidak lupa. Coba buka catatan kerjamu dari masa itu: "rapikan depot" barangkali tertulis tiga minggu berturut-turut, lalu berhenti disalin. Tugas itu selalu kalah oleh sesuatu yang punya orang menunggu.',
          'Jadi masalahnya terletak pada catatannya. Komentar itu tidak menyebut kapan, siapa, dan apa akibatnya, sehingga tidak ada alasan bagi siapa pun untuk peduli. Kata "sementara" malah membuat semua orang mengira ada yang sedang mengurusnya. Bandingkan dengan yang ini.') +
        anatomy('TODO yang jujur', 'Butuh beberapa menit untuk ditulis. Kadang mengerjakan cara yang benar jadi terasa lebih cepat, dan itu bagus.',
          ['TODO(kamu,', 'Siapa yang memegang. Pakai nama pengguna di timmu.'],
          ['2027-03-31):', 'Kapan ditengok lagi, paling jauh tiga bulan.'],
          ['depot masih satu,', 'Apa yang dilewati.'],
          ['ganti sebelum depot kedua dibuka', 'Keadaan yang membuatnya rusak. Ini bagian terpenting.']) },
      { id: 'umur', title: 'Hitung umurnya, cari yang sudah jadi fondasi', body:
        p(`Kumpulkan dulu semuanya. ${c('git grep -n "TODO"')} memberi daftarnya, dan ${c('git blame')} memberi tanggalnya. Satu sore cukup untuk proyek kecil. Urutkan dari yang paling tua, lalu beri salah satu dari tiga nasib:`) +
        ul(b('Hapus.') + ' Fiturnya sudah tidak ada, atau tidak seorang pun mengerti maksudnya lagi.',
          b('Beri nama dan tanggal.') + ' Masih berlaku, dan sekarang punya pemilik.',
          b('Tandai merah.') + ' Sudah ditumpangi kode lain.') +
        p(`Golongan ketiga yang perlu kamu waspadai. Baris ${c('depotId = 1')} terlihat mudah diganti, sampai kamu sadar halaman stok, setoran kurir, ongkir, dan nomor nota semuanya ditulis dengan anggapan depotnya satu. Tidak satu pun dari mereka diberi TODO, karena penulisnya tidak merasa mengambil jalan pintas. Mereka membangun di atas kenyataan yang mereka lihat.`,
          'Supaya daftar itu tidak menumpuk lagi, tambahkan pemeriksaan kecil di proses build yang memperingatkan TODO tanpa tanggal atau yang sudah lewat. Awalnya menyebalkan, dan akan ada yang menulis tahun 2099 supaya lolos. Batasi jaraknya, izinkan perpanjangan, dan minta alasannya ditulis.') },
      { id: 'bunga', title: 'Bunganya ditagih di setiap tiket', body:
        p('Utang teknis punya pokok dan bunga. Pokoknya adalah pekerjaan yang dulu dilewati. Bunganya adalah waktu tambahan yang kamu bayar pada setiap perubahan sesudahnya. Menyalin kode data pesanan dari layar ke email, misalnya, menghemat satu hari. Setelah itu, setiap perubahan pada pesanan dikerjakan berkali-kali.') +
        receipt('Tagihan untuk mengganti satu label', 'Contoh dari kejadian di prolog. Tidak satu pun baris ini tertulis di tiketnya.', 'tiga hari kerja',
          ['Label di layar', 'sepuluh menit'], ['Salinan di email dan PDF', 'setengah hari'], ['Kolom ekspor yang ikut berubah', 'setengah hari'], ['Skrip keuangan yang rusak', 'satu hari'], ['Mencoba semuanya dari awal', 'satu hari']) +
        p('Karena tagihannya datang sedikit demi sedikit, orang mencatatnya dengan nama lain: "tim ini makin lambat". Empat tanda berikut membantu kamu mengenalinya lebih awal.') +
        ol('Permintaan kecil selalu menyentuh banyak berkas, dan berkasnya itu-itu saja.',
          'Perkiraan meleset, dan alasannya selalu "ternyata ada di tempat lain juga".',
          'Orang baru yang cakap ikut melambat setelah masuk ke proyekmu.',
          'Tim mulai menolak ide yang bagus karena takut menyentuh kodenya.') +
        p('Satu tanda belum berarti banyak. Tiga tanda di tempat yang sama layak dibicarakan.') },
      { id: 'jalur', title: 'Temukan jalur yang paling sering dilewati', body:
        p('Naluri merapikan biasanya memilih kode yang paling jelek. Ukuran yang lebih berguna adalah kode yang paling sering berubah, karena di sanalah bunga dibayar. Git sudah menyimpan jawabannya.') +
        pre(`# Sepuluh berkas yang paling sering berubah, enam bulan terakhir
git log --since="6 months ago" --name-only --pretty=format: \\
  | grep . | sort | uniq -c | sort -rn | head -10`) +
        p('Abaikan berkas yang wajar sering muncul, seperti berkas kunci dependensi atau terjemahan. Perhatikan sisanya. Kalau penyusun data pesanan muncul jauh di atas yang lain, sementara modul visa yang paling memalukan hanya disentuh sekali, kamu sudah tahu harus mulai dari mana.',
          'Untuk memastikan, ambil sepuluh tiket kecil dari dua tahun lalu dan sepuluh dari tiga bulan terakhir. Catat lama pengerjaan dan jumlah berkasnya. Datanya sedikit dan penilaian "mirip" itu subjektif, jadi jangan menyebutnya bukti ilmiah. Ia tetap cukup untuk menggeser pertanyaan dari "siapa yang lambat" ke "bagian mana yang memperlambat".') },
      { id: 'pilih', title: 'Pilih utang yang layak dibayar', body:
        p('Untuk setiap baris di daftarmu, ajukan dua pertanyaan. Seberapa sering kita lewat sini? Seberapa parah kalau salah?') +
        quad('Utang mana yang dibayar dulu?', 'Contoh penempatan. Isinya akan berbeda di setiap aplikasi.', ['Jarang dilewati', 'Sering dilewati'], ['Parah kalau salah', 'Ringan kalau salah'],
          [['Pasang jaring', 'Tulis tes dan catatan, bongkar saat ada alasan. Misalnya tutup buku tahunan.'],
            ['Bayar sekarang', 'Beri waktu khusus dan nama. Misalnya pembayaran dan stok.'],
            ['Biarkan', 'Kode jeleknya boleh tinggal. Misalnya menu kantin yang jarang dibuka.'],
            ['Cicil sambil lewat', 'Satu perapian kecil setiap ada tiket. Misalnya halaman profil.']]) +
        p('Kotak kiri bawah sering paling sulit diterima, karena biasanya berisi kode yang paling membuatmu malu. Kode berantakan yang tidak pernah disentuh hampir tidak berbunga. Membiarkannya dengan sadar adalah keputusan yang sah, asal kamu menulis bahwa itu memang keputusan.') },
      { id: 'atasan', title: 'Saat atasan bertanya "fitur barunya mana?"', body:
        p('Kamu sudah tahu utang mana yang harus dibayar. Sekarang kamu perlu waktu dari orang yang tidak pernah melihat kodenya. Percakapannya sering berjalan seperti ini.') +
        chat('Rapat yang berakhir buntu', 'Pertanyaan terakhir itu kunci. Dua belas halaman presentasi tentang arsitektur tidak akan menjawabnya.',
          { who: 'Atasan', text: 'Dua minggu terakhir, fitur barunya mana?' },
          { who: 'Kamu', text: 'Belum ada, kami sedang refactor modul stok.', me: true },
          { who: 'Atasan', text: 'Modulnya rusak?' },
          { who: 'Kamu', text: 'Tidak, tapi kodenya berantakan.', me: true },
          { who: 'Atasan', text: 'Kalau ditunda setahun, apa yang terjadi?' }) +
        p('Mudah untuk menyimpulkan bahwa atasanmu tidak mengerti teknologi. Coba duduk sehari di ruang operasional. Mungkin kamu akan mendengar ia meminta maaf lewat telepon, karena stok di aplikasi tertulis ada padahal raknya kosong. Kalian mengeluhkan hal yang sama dengan bahasa yang berbeda.') +
        vs('Terjemahkan sebelum masuk ruang rapat', 'Bahasa kode', 'Bahasa akibat',
          ['Refactor modul stok', 'Menghentikan stok dijanjikan ke dua pembeli'],
          ['Race condition', 'Dua pesanan yang masuk bersamaan'],
          ['Kodenya rapuh', 'Salah hitung baru ketahuan setelah pelanggan menelepon'],
          ['Cakupan tes rendah', 'Kita tidak tahu ada yang rusak sampai ada yang mengeluh']) +
        p('Jangan melebih-lebihkan. Kalau sebagian besar pesanan tetap benar, tulis begitu. Kalimat yang melemahkan posisimu justru membuat sisanya bisa dipercaya.') },
      { id: 'satu-lembar', title: 'Satu lembar dengan pilihan dan biayanya', body:
        p('Bawa satu halaman berisi pilihan. Orang yang memegang jadwal lebih mudah memutuskan ketika "tidak melakukan apa-apa" juga tertulis sebagai pilihan yang punya akibat.') +
        table(['Pilihan', 'Biaya', 'Yang terjadi'],
          ['A. Biarkan', 'Tidak ada sekarang', 'Salah janji kemungkinan bertambah saat pesan ulang otomatis menyala'],
          ['B. Kunci di titik pemesanan ' + b('(disarankan)'), '4 hari', 'Salah janji berhenti, kode lainnya tetap kusut, jam sibuk sedikit lebih lambat'],
          ['C. Benahi seluruh modul', '3 minggu', 'Masalahnya selesai sampai akar, fitur pesan ulang mundur sebulan']) +
        p('Angka di atas hanya contoh. Isilah dengan catatan keluhan yang nyata, lengkap dengan tanggalnya. Sebelum rapat, pastikan lembar itu menjawab lima hal: apa yang dialami orang hari ini, seberapa sering dan dari mana kamu tahu, apa yang terjadi kalau ditunda, apa pilihannya, dan mana yang kamu sarankan.',
          'Kalau baris pertama kosong, tanyakan ke dirimu dulu. Mungkin pembenahan itu memang untuk kenyamananmu sendiri. Alasan itu boleh, asal disebut dengan jujur.',
          'Siapkan dirimu untuk menerima pilihan yang bukan favoritmu. Kalau yang diambil B, sebagian pekerjaan rapi yang sudah kamu mulai mungkin tidak terpakai, dan kode kusutnya akan tinggal lebih lama. Itu tetap kemenangan: masalah yang paling terasa berhenti, dan lain kali kamu datang membawa lembar serupa, orang akan lebih cepat percaya.') },
      { id: 'mencicil', title: 'Mencicil tanpa menghentikan fitur', body:
        p('Rencana yang paling sering gagal bernama "sprint bersih-bersih". Dua minggu tanpa hasil yang terlihat adalah hal termudah untuk digeser ketika ada permintaan mendesak, dan permintaan mendesak selalu ada. Menunggu waktu luang malah memperburuk keadaan, karena setiap tiket yang lewat menambah tambalan dengan alasan "nanti juga dirapikan".',
          'Bentuk yang bertahan lebih kecil. Tumpangkan perapian pada tiket yang memang harus kamu kerjakan, dengan pagar yang jelas:') +
        ul('Rapikan hanya yang dilewati tiket ini.',
          b('Paling lama satu jam.') + ' Lebih dari itu, jadikan tiket sendiri.',
          'Kirim perapian terpisah dari fiturnya, supaya mudah ditinjau dan mudah dibatalkan.',
          'Bandingkan hasil sebelum dan sesudah.',
          'Catat satu baris: apa yang sekarang lebih mudah.') +
        p('Pagar ini lahir dari kebablasan yang umum terjadi. Satu perubahan berisi fitur dan perapian di sebelas berkas akan sulit ditinjau, dan ketika ada yang salah, tidak ada yang bisa cepat menemukan asalnya.',
          'Cicilan punya batas juga. Memindahkan basis data, misalnya, tidak bisa disisipkan diam-diam di tiket lain. Pekerjaan sebesar itu butuh waktu dan persetujuan sendiri, jadi kembalilah ke satu lembar tadi.') },
      { id: 'mulai', title: 'Mulai dari lima tiket terakhir', body:
        checks('Setengah jam menghitung bunga',
          'Tulis berkas apa saja yang disentuh oleh lima tiket kecil terakhirmu.',
          'Lingkari berkas yang muncul di tiga tiket atau lebih.',
          'Cari satu TODO tertua, lalu hapus atau beri nama dan tanggal.',
          'Tempatkan tiga utang terbesarmu di empat kotak tadi.',
          'Tulis akibat menundanya tanpa satu pun istilah teknis, dan bacakan ke orang di luar tim.',
          'Rapikan satu hal di jalur tiket berikutnya, paling lama satu jam.') +
        p('Lewati semua ini untuk aplikasi yang akan dihentikan beberapa bulan lagi. Mengganti nama variabel di tengah tiket juga tidak perlu lembar persetujuan, itu bagian dari mengerjakan tiket dengan baik.',
          'Utang yang kamu catat setidaknya terlihat. Ada kerusakan lain yang tidak kamu buat, tidak ada di kodemu, dan datang menurut jadwal orang lain.') +
        next(s3, 'aplikasi yang rusak padahal tidak ada yang menyentuhnya.') }
    ]
  },

  [s3]: {
    lead: 'Aplikasi yang didiamkan tetap menua, karena hampir semua yang membuatnya hidup dipegang orang lain dan punya tanggal habis.',
    sections: [
      { id: 'angka-bagus', title: 'Angkanya bagus, lantainya basah', body:
        p(`<em>Seri Merawat, Part 3 dari 3. Sebelumnya: ${go(s1, 'warisan')} dan ${go(s2, 'utang teknis')}.</em>`,
          'Senin pagi, petugas gudang ikan beku mengirim foto layar aplikasi pemantau suhu yang kamu rawat. Tertulis minus delapan belas derajat. Masalahnya, ia sedang berdiri di depan ruang dingin yang lantainya basah.',
          'Kamu memeriksa riwayat kode. Perubahan terakhir sebelas bulan lalu, cuma mengganti warna ikon. "Padahal tidak ada yang menyentuhnya," katamu, dan itu benar. Sertifikat server habis pada tengah malam hari Minggu. Sensor menolak tersambung, seperti seharusnya. Aplikasinya ikut gagal mengambil data, lalu terus memajang angka terakhir yang ia simpan.') +
        screens('Diam yang sehat dan diam yang rusak', 'Dua layar pertama terlihat persis sama. Hanya layar ketiga yang membantu petugas.',
          { name: 'Sabtu malam', state: 'ok', text: '−18 °C' },
          { name: 'Senin pagi', state: 'ok', text: '−18 °C, padahal data hari Sabtu' },
          { name: 'Versi yang jujur', state: 'error', text: 'Data terhenti. Periksa ruangan langsung.', button: 'Coba lagi' }) +
        p('Pelajaran pertamanya: buat kegagalan cepat terlihat. Setiap layar yang menampilkan data berkala perlu tahu umur datanya, dan berani mengatakan "saya tidak tahu" ketika datanya terlalu tua.') },
      { id: 'di-luar', title: 'Daftarkan semua yang hidup di luar kodemu', body:
        p('Ambil selembar kertas dan tulis satu pertanyaan di atasnya: apa saja yang harus tetap hidup supaya aplikasi ini hidup, padahal kamu tidak mengaturnya? Kebanyakan orang menebak tiga atau empat. Daftarnya biasanya jauh lebih panjang.') +
        hub('Yang menopang aplikasimu dari luar', 'Kodemu di tengah. Semua di sekelilingnya bisa berubah tanpa meminta izin.', 'Aplikasimu', 'Kodenya tidak berubah',
          ['Sertifikat dan domain', 'Punya tanggal habis'],
          ['Layanan pihak ketiga', 'Pesan, peta, pembayaran'],
          ['Versi OS', 'Izin bisa mati setelah naik versi'],
          ['Toko aplikasi', 'Aturan dan tenggat baru'],
          ['Pustaka', 'Bisa ditinggal pembuatnya'],
          ['Kartu pembayaran', 'Satu kartu untuk banyak layanan']) +
        p('Di samping setiap baris, tulis tiga hal: siapa yang memegang, kapan habis atau berubah, dan apa tandanya kalau mati. Kolom terakhir yang paling jujur. Setiap kotak yang kosong berarti penggunamu yang akan menjadi alarmnya.',
          'Untuk sertifikat, kamu bisa memeriksa tanggalnya dari terminal:') +
        pre(`echo | openssl s_client -connect contoh.id:443 -servername contoh.id 2>/dev/null \\
  | openssl x509 -noout -enddate`) +
        p('Pembaruan sertifikat sebaiknya otomatis. Tambahkan pengingat dari tempat lain untuk berjaga-jaga, karena proses otomatis juga bisa gagal tanpa suara.') },
      { id: 'sebulan-sekali', title: 'Satu jam setiap bulan', body:
        p('Daftar yang ditempel di dinding tidak menjaga apa-apa. Pindahkan ke kalender: satu jam sebulan, dengan dua nama yang bergantian. Isinya sengaja pendek supaya tidak dilewati.') +
        cycle('Putaran perawatan bulanan', 'Langkah ketiga paling sering dilewati, padahal alarm yang tidak pernah dicoba belum tentu berbunyi.', 'Satu jam sebulan',
          ['Lihat tanggal.', 'Apa yang habis dalam enam puluh hari?'],
          ['Buka surat.', 'Baca kotak masuk akun toko, domain, dan layanan.'],
          ['Pancing alarm.', 'Buat satu kegagalan kecil, pastikan ada HP yang berbunyi.'],
          ['Tengok utang.', 'TODO mana yang sudah lewat tanggal?'],
          ['Catat.', 'Satu baris hasil, dan nama untuk bulan berikutnya.']) +
        p('Ukuran perlu tidaknya sederhana: seberapa mahal kalau aplikasi ini berbohong selama satu akhir pekan? Alat kecil di satu laptop tanpa jaringan cukup ditengok saat laptopnya diganti. Pemantau suhu, pembayaran, dan antrean pasien jelas lain cerita.') },
      { id: 'pustaka', title: 'Pustaka yang ditinggal pembuatnya', body:
        p('Kamu menemukan bug di pustaka PDF yang dipakai aplikasimu. Orang lain sudah melaporkannya, dan pembuatnya membalas, "Nanti saya lihat." Balasan itu berumur dua tahun. "Yang penting masih bisa dipasang," kata temanmu, dan memang masih bisa.',
          'Bisa dipasang tidak sama dengan dirawat. Saat ada celah keamanan, pustaka yang hidup akan merilis versi baru dan kamu tinggal memperbarui. Pustaka yang ditinggal tidak akan merilis apa pun, sementara laporannya bisa dibaca siapa saja. Kalau pustaka itu mengolah berkas unggahan pengguna, misalnya logo SVG, risikonya langsung menjadi risikomu.',
          'Tanggal rilis terakhir saja menipu. Ada pustaka tua yang memang sudah selesai, dan ada yang baru rilis tapi hanya membetulkan salah ketik. Tanyakan ini: kalau besok ada masalah serius, siapa yang akan memperbaikinya, dan apa buktinya?') +
        dots('Membaca kesehatan tiga pustaka', 'Penilaian contoh. Titik penuh berarti kamu yakin ada orang lain yang akan memperbaikinya.',
          ['Pengubah nama warna', 4, 'Tua, tugasnya selesai, pertanyaan masih dijawab'],
          ['Pembuat grafik', 2, 'Baru rilis, tapi hanya satu orang yang bisa merilis'],
          ['Pembuat PDF', 1, 'Laporan celah berbulan-bulan tanpa jawaban']) +
        table(['Nasib', 'Cocok bila', 'Harganya'],
          [b('Buang'), 'Yang kamu pakai hanya sebagian kecil', 'Beberapa baris kode sendiri dan satu tes'],
          [b('Rawat sendiri'), 'Kecil, lisensinya mengizinkan, tidak ada pengganti', 'Semua masalahnya resmi menjadi milikmu'],
          [b('Ganti'), 'Besar, menyentuh data pengguna, ada pengganti yang sehat', 'Berhari-hari membandingkan hasil lama dan baru']) +
        p(`Saat mengganti, buat dulu satu lapisan tipis. Semua layar memanggil fungsi ${c('buatPdf()')} milikmu, dan hanya fungsi itu yang tahu pustaka mana yang dipakai. Setelah itu barulah isinya ditukar.`,
          `Perintah seperti ${c('npm audit')} dan ${c('npm outdated')} membantu, tetapi keduanya hanya tahu celah yang sudah tercatat dan versi yang sudah terbit. Keduanya tidak akan memberi tahu bahwa pembuatnya sudah pergi. Jadi sebelum menambah pustaka baru, periksa sendiri siapa yang merawatnya, kapan laporan terakhir dijawab manusia, dan berapa berkasmu yang berubah kalau ia harus dicabut.`) },
      { id: 'tenggat', title: 'Tenggat yang ditentukan orang lain', body:
        p('Di kotak surel bersama yang jarang dibuka, di antara dua promosi, ada pemberitahuan: aturan izin lokasi berubah, mohon sesuaikan sebelum tanggal sekian. Sisa tujuh minggu. "Masih lama," kata semua orang, lalu tiketnya masuk daftar tunggu tanpa tanggal.',
          'Tenggat dari luar tidak bersuara sampai lewat. Surat itu juga hanya memberi tahu kapan harus selesai. Kapan harus mulai, kamu yang menghitung, dengan berjalan mundur.') +
        fig('Berjalan mundur dari tenggat', 'Contoh untuk empat aplikasi di satu akun. Tujuh minggu yang terasa lama ternyata menyisakan satu minggu.',
          row(node('Tenggat', 'Minggu ke-7'), arr('mundur 1'), node('Kirim ke toko', 'Ada ruang kalau ditolak'), arr('mundur 1'), node('Uji di HP sungguhan', 'Termasuk pemakaian lapangan'), arr('mundur 4'), node('Mulai mengerjakan', 'Akhir minggu ke-1', true))) +
        p('Taruh tanggal mulai di kalender dengan warna paling mencolok. Periksa juga berapa aplikasi yang terdampak, karena satu kebijakan sering berlaku untuk semua aplikasi di akunmu, termasuk yang sudah setahun tidak pernah dibangun ulang.',
          'Setelah itu, lawan naluri untuk mengerjakan yang paling mudah dulu. Urutkan dengan dua pertanyaan: siapa yang berhenti bekerja kalau aplikasi ini tertahan, dan seberapa banyak yang belum kita ketahui? Aplikasi kurir yang membutuhkan lokasi sepanjang hari naik ke atas. Kalau kiriman pertamanya ditolak, kamu masih punya waktu untuk mengirim ulang.') },
      { id: 'pamit', title: 'Menutup aplikasi dengan baik', body:
        p('Suatu hari kamu membuka dasbor dan melihat angka pengguna aktif: sebelas. "Biarkan saja, tidak mengganggu," terdengar seperti pilihan tanpa biaya. Padahal seseorang tetap membayar server, memperbarui kode supaya bisa dibangun, dan menyimpan data pribadi orang yang sudah lupa pernah mendaftar. Kalau server itu dibobol, kamu harus mengabari mereka semua.',
          'Mulailah dari orangnya. Sebelas pengguna masih bisa ditanya satu per satu: masih dipakai untuk apa? Jawabannya sering lebih kecil daripada aplikasinya. Lima orang mungkin hanya butuh beberapa rute sepeda. Yang lain hanya ingin menyimpan catatan pertama bersama anaknya. Begitu bentuknya jelas, semuanya bisa dibawa keluar.') +
        story('Dua bulan untuk pamit', 'Jadwal contoh. Sesuaikan dengan jumlah pengguna dan jenis datanya.',
          { at: 'Bulan ke-1', title: 'Umumkan tanggalnya', text: 'Alasan singkat, tanggal tutup, dan cara mengambil data. Pendaftaran baru dimatikan hari itu juga.' },
          { at: 'Sesudahnya', title: 'Buka pintu keluar', text: 'Tombol unduh data dalam format umum, dan bantuan langsung bagi yang bergantung penuh.', tag: 'data dibawa', mood: 'up' },
          { at: 'Minggu akhir', title: 'Hanya bisa dibaca', text: 'Pengingat dikirim sebulan, seminggu, dan sehari sebelumnya.' },
          { at: 'Hari tutup', title: 'Matikan server', text: 'Tarik dari toko, pasang halaman pamit di domainnya, tunggu sebentar kalau ada yang terlambat.' },
          { at: 'Sesudah tutup', title: 'Hapus data dan cadangannya', text: 'Sekitar dua minggu kemudian. Periksa dulu apakah ada catatan yang wajib disimpan menurut hukum, misalnya transaksi.', tag: 'selesai' }) +
        p('Angka kecil saja tidak cukup untuk menutup. Kalau penggunanya sedikit tapi bergantung penuh dan penggantinya belum ada, rawatlah dengan sadar dan anggarkan waktunya. Yang perlu dihindari adalah tidak pernah memutuskan.') },
      { id: 'jadwal', title: 'Jadwal perawatan yang masuk akal', body:
        p('Kalau seluruh seri ini diperas menjadi kalender untuk tim kecil, bentuknya kira-kira begini. Silakan digeser.') +
        table(['Kapan', 'Yang dikerjakan', 'Waktunya'],
          ['Setiap tiket', 'Rapikan satu hal yang dilewati, kirim terpisah', 'Paling lama 1 jam'],
          ['Setiap Senin', 'Baca surel bersama, cari yang punya tenggat, hitung tanggal mulainya', '15 menit'],
          ['Setiap bulan', 'Tanggal habis, satu alarm dipancing, TODO yang lewat', '1 jam'],
          ['Setiap tiga bulan', 'Kesehatan pustaka, catatan alasan untuk orang berikutnya', 'Setengah hari'],
          ['Setahun sekali', 'Apa yang sudah boleh dimatikan?', 'Satu obrolan']) +
        p(b('Tulis satu nama di setiap baris.') + ' Jadwal tanpa nama akan bernasib seperti TODO yang berulang tahun. Sebutkan juga harganya di depan. Pemeriksaan mingguan dan bulanan saja sudah sekitar dua jam sebulan, dan orang yang menunggu fitur berhak tahu ke mana waktu itu pergi.') },
      { id: 'mulai', title: 'Mulai dari aplikasi yang paling tenang', body:
        checks('Tiga puluh menit untuk aplikasi yang lama didiamkan',
          'Tulis semua hal di luar kode yang harus tetap hidup, beserta tanggal habisnya.',
          'Untuk setiap baris, jawab: kalau ini mati malam ini, siapa yang pertama tahu?',
          'Cari kata "sebelum tanggal", "tindakan", dan "perubahan" di surel akun toko dan domainmu.',
          'Hitung mundur satu tenggat dan catat tanggal mulainya.',
          'Pilih tiga pustaka yang paling dekat dengan data pengguna, lalu cari siapa yang merawatnya.',
          'Tanyakan satu hal yang hampir tak terpakai: masih dirawat karena dibutuhkan, atau karena belum diputuskan?') +
        p('Purwarupa yang tidak pernah dipakai orang lain tidak perlu upacara semacam ini. Pastikan tidak ada data orang di dalamnya, lalu hapus.') },
      { id: 'penutup', title: 'Hari biasa yang dijaga', body:
        p('Tiga part ini membahas hal yang berbeda, tapi gerakannya sama. Kamu mencari alasan sebelum mengubah, mencatat jalan pintas sebelum lupa, dan menengok keluar sebelum ada yang menelepon. Ketiganya menjaga kode tetap cocok dengan dunia yang memakainya.',
          'Hasil terbaiknya hampir tidak terlihat. Kasir melayani pembeli, kurir berangkat, dan tidak seorang pun membicarakan aplikasimu hari itu. Kamu boleh bangga pada hari seperti itu, sekaligus menceritakannya kepada tim, supaya perawatan tidak hanya dikenal pada hari terburuknya.',
          `Ada satu hal yang tidak bisa kamu rawat sendirian: pengertian bersama. Serah terima, lembar untuk atasan, sampai jadwal dengan nama di setiap baris, semuanya berurusan dengan orang. Ke sanalah perjalanan ini bergerak. Ingin membaca ulang dari awal? ${go(s0, 'Kembali ke prolog')}.`) +
        next('bertumbuh-0-prolog', 'Seri Bertumbuh, tentang bekerja bersama orang lain dan bertahan lama di pekerjaan ini.') }
    ]
  }
};

// ───────────────────────────── Decks ─────────────────────────────

const cover = (label: string, title: string, message: string, points: string[]): DeckSlide =>
  ({ layout: 'cover', subtitle: `Seri Merawat · ${label}`, title, message, points });

export const deckSlides: Record<string, DeckSlide[]> = {
  [s0]: [
    cover('Prolog', 'Setelah Tepuk Tangan Berhenti', 'Aplikasinya sudah rilis. Sekarang bagian yang jarang dipuji: menjaganya tetap benar.', ['Satu gagasan, tiga hal yang dirawat.', 'Tiga part lanjutan membahasnya satu per satu.']),
    { layout: 'bullets', subtitle: 'Pembuka', title: 'Satu Label, Tiga Hari', message: '"Kode Booking" diganti "Kode Pesanan". Permintaannya satu kalimat.', points: ['Layar: sepuluh menit.', 'Email dan PDF: ternyata punya salinan sendiri.', 'Berkas ekspor: nama kolomnya ikut berubah.', 'Laporan keuangan: kosong keesokan harinya.'] },
    { layout: 'cards', subtitle: 'Angka contoh', title: 'Perubahan Sama, Harga Berbeda', message: 'Permintaan yang sama kecilnya menyentuh makin banyak berkas.', cards: [
      { title: 'Tahun pertama', desc: '1–2 berkas. Satu layar.', icon: '1' },
      { title: 'Tahun kedua', desc: '3–5 berkas. Email dan PDF ikut.', icon: '2' },
      { title: 'Tahun ketiga', desc: '7–9 berkas. Ekspor, skrip, salinan.', icon: '3' }] },
    { layout: 'code', subtitle: 'Kode yang diam', title: 'Angka Satu yang Pernah Benar', message: 'Barisnya tidak berubah. Usahanya yang bertambah cabang.', code: `// Tahun 1: benar, depotnya memang satu
// Tahun 3: salah, depot kedua dibuka
const depotId = 1;` },
    { layout: 'split', subtitle: 'Cara pandang', title: 'Dianggap Selesai vs Dianggap Hidup', leftTitle: 'Selesai', leftPoints: ['Dibuka saat ada keluhan.', 'Alasan di kepala pembuatnya.', 'Jalan pintas dilupakan.'], rightTitle: 'Hidup', rightPoints: ['Ditengok berkala.', 'Alasan ditulis di dekat kode.', 'Jalan pintas punya tanggal.'] },
    { layout: 'bullets', subtitle: 'Kenapa selalu kalah', title: 'Baru Terlihat Saat Gagal', message: 'Hasil terbaik perawatan adalah hari biasa, dan hari biasa tidak punya bukti.', points: ['Bug punya pengguna yang menunggu.', 'Fitur punya rapat yang menagih.', 'Sertifikat tidak ditunggu siapa pun.', 'Sampai hari semuanya berhenti.'] },
    { layout: 'cards', subtitle: 'Gagasan seri', title: 'Tiga Hal yang Dijaga', message: 'Yang dirawat adalah kecocokan antara kode dan dunia yang memakainya.', cards: [
      { title: 'Alasan', desc: 'Masa lalu: kenapa kodenya begitu. Part 1.', icon: '1' },
      { title: 'Utang', desc: 'Masa kini: jalan pintas yang menagih. Part 2.', icon: '2' },
      { title: 'Waktu', desc: 'Masa depan: yang berubah di luar kode. Part 3.', icon: '3' }] },
    { layout: 'split', subtitle: 'Harga dan batas', title: 'Tidak Semua Perlu Dirawat', leftTitle: 'Rawat', leftPoints: ['Dipakai orang bekerja.', 'Menyimpan data orang.', 'Mahal kalau berbohong.'], rightTitle: 'Secukupnya', rightPoints: ['Purwarupa.', 'Skrip sekali jalan.', 'Aplikasi yang punya tanggal tutup.'] },
    { layout: 'bullets', subtitle: 'Mulai sekarang', title: 'Siapa yang Pertama Tahu?', message: 'Buka aplikasi yang paling lama tidak kamu sentuh. Bayangkan ia berhenti malam ini.', points: ['Kalau jawabannya "pengguna", mulai dari sana.', 'Kode warisan? Part 1.', 'Makin lambat? Part 2.', 'Terlalu tenang? Part 3.'] }
  ],
  [s1]: [
    cover('Part 1 dari 3', 'Mewarisi Kode Orang Lain', 'Kodenya pindah ke tanganmu dalam sembilan menit. Alasannya sering tertinggal.', ['Bertanya, membaca, mencatat, mengganti.', 'Tanpa menulis ulang semuanya.']),
    { layout: 'split', subtitle: 'Serah terima', title: 'Yang Diserahkan, yang Tertinggal', leftTitle: 'Diserahkan', leftPoints: ['Repositori.', 'README.', 'Akses server.'], rightTitle: 'Tertinggal', rightPoints: ['Alasan pengecualian.', 'Akun atas nama pribadi.', 'Langkah manual tiap bulan.', 'Kekhawatiran pemilik lama.'] },
    { layout: 'bullets', subtitle: 'Satu jam', title: 'Pertanyaan untuk Pemilik Lama', message: 'Tanyakan yang tidak bisa dijawab oleh kode.', points: ['Pengecualian ini untuk siapa?', 'Kenapa angka dan jamnya segini?', 'Layanan mana yang memakai akunmu?', 'Apa yang paling kamu khawatirkan?'] },
    { layout: 'code', subtitle: 'Arkeologi', title: 'Jangan Berhenti di git blame', message: 'Nama penulis muncul dalam satu detik. Alasannya satu perintah lagi.', code: `git blame -L 40,80 src/gaji.js
git show <hash>
git log -p --follow -- src/gaji.js
git log -S "fixFinal2" --oneline` },
    { layout: 'cards', subtitle: 'Sebelum menyentuh', title: 'Peta Satu Fungsi', message: 'Lima belas menit yang sering mengubah perkiraanmu.', cards: [
      { title: 'Panah masuk', desc: 'Siapa saja yang memanggilnya?', icon: '1' },
      { title: 'Panah keluar', desc: 'Apa yang ia ubah?', icon: '2' },
      { title: 'Tanda tanya', desc: 'Kasus mana yang belum terjawab?', icon: '3' }] },
    { layout: 'code', subtitle: 'Characterization test', title: 'Tes yang Mencatat', message: 'Tulis kelakuan hari ini apa adanya, termasuk yang ganjil.', code: `// Ganjil: hari baru mulai 07.00 WIB (server UTC)
test('06.50 WIB masih nomor kemarin', () => {
  expect(nomorBerikutnya('A42',
    '2026-12-26T06:50:00+07:00')).toBe('A43');
});` },
    { layout: 'bullets', subtitle: 'Rilis kecil', title: 'Bentuk Dulu, Hasil Belakangan', message: 'Buat kesalahan jadi murah, lalu keberanian tidak terlalu dibutuhkan.', points: ['Ubah bentuk, tes tetap hijau.', 'Hapus salinan.', 'Fitur baru di balik sakelar.', 'Data yang dihapus butuh cadangan teruji.'] },
    { layout: 'bullets', subtitle: 'Godaan', title: '"Kita Mulai dari Nol Saja"', message: 'Versi baru terasa bersih karena belum pernah bertemu pengguna lama.', points: ['Daftarkan setiap percabangan soal uang, stok, dan orang.', 'Tandai yang sudah dipahami.', 'Tanya pemakainya untuk sisanya.', 'Yang tetap tak bertanda akan hilang.'] },
    { layout: 'split', subtitle: 'Keputusan', title: 'Bertahap atau Tulis Ulang?', leftTitle: 'Bertahap', leftPoints: ['Satu bagian paling sakit dulu.', 'Hitungan lama dan baru dibandingkan.', 'Layanan tidak pernah tutup.'], rightTitle: 'Tulis ulang bila', rightPoints: ['Aturan sudah tertulis.', 'Selesai dalam hitungan minggu.', 'Versi lama punya rencana.', 'Landasannya tak bisa dijalankan.'] },
    { layout: 'bullets', subtitle: 'Mulai sekarang', title: 'Satu Jam, Satu Berkas', message: 'Pilih fungsi yang membuatmu menghela napas.', points: ['Baca riwayatnya lima belas menit.', 'Gambar petanya.', 'Tulis satu tes pencatat.', 'Berikutnya: Part 2, utang teknis.'] }
  ],
  [s2]: [
    cover('Part 2 dari 3', 'Utang Teknis dan Bunganya', 'Jalan pintas boleh. Jalan pintas tanpa tanggal dan pemilik yang jadi mahal.', ['Mencatat, menghitung, memilih.', 'Lalu membicarakannya dengan atasan.']),
    { layout: 'code', subtitle: 'Catatan', title: 'TODO yang Jujur', message: 'Siapa, kapan, apa yang dilewati, dan keadaan yang membuatnya rusak.', code: `// Sulit ditagih
// TODO: sementara, nanti dirapikan

// Bisa ditagih
// TODO(kamu, 2027-03-31): depot masih satu,
// ganti sebelum depot kedua dibuka` },
    { layout: 'cards', subtitle: 'Inventaris', title: 'Tiga Nasib untuk TODO Tua', message: 'git grep memberi daftarnya, git blame memberi umurnya.', cards: [
      { title: 'Hapus', desc: 'Tidak berlaku atau tidak dimengerti siapa pun.', icon: '1' },
      { title: 'Beri pemilik', desc: 'Nama dan tanggal, paling jauh tiga bulan.', icon: '2' },
      { title: 'Tandai merah', desc: 'Sudah ditumpangi kode lain.', icon: '3' }] },
    { layout: 'bullets', subtitle: 'Bunga', title: 'Empat Tanda Bunganya Membesar', message: 'Tiga tanda di tempat yang sama layak dibicarakan.', points: ['Berkas yang sama terus ikut berubah.', '"Ternyata ada di tempat lain juga."', 'Orang baru yang cakap ikut lambat.', 'Ide bagus ditolak karena takut.'] },
    { layout: 'code', subtitle: 'Jalur ramai', title: 'Berkas yang Paling Sering Berubah', message: 'Di sinilah bunga dibayar. Belum tentu kode yang paling jelek.', code: `git log --since="6 months ago" \\
  --name-only --pretty=format: \\
  | grep . | sort | uniq -c \\
  | sort -rn | head -10` },
    { layout: 'cards', subtitle: 'Memilih', title: 'Sering Dilewati? Parah Kalau Salah?', message: 'Dua pertanyaan, empat keputusan.', cards: [
      { title: 'Sering, parah', desc: 'Bayar sekarang.', icon: '1' },
      { title: 'Sering, ringan', desc: 'Cicil sambil lewat.', icon: '2' },
      { title: 'Jarang, parah', desc: 'Pasang tes dan catatan.', icon: '3' },
      { title: 'Jarang, ringan', desc: 'Biarkan dengan sadar.', icon: '4' }] },
    { layout: 'split', subtitle: 'Bicara', title: 'Bahasa Kode, Bahasa Akibat', leftTitle: 'Kamu bilang', leftPoints: ['Refactor modul stok.', 'Race condition.', 'Kodenya rapuh.'], rightTitle: 'Coba begini', rightPoints: ['Stok dijanjikan ke dua pembeli.', 'Dua pesanan masuk bersamaan.', 'Salah hitung baru tahu saat ditelepon.'] },
    { layout: 'bullets', subtitle: 'Satu lembar', title: 'Lima Baris Sebelum Rapat', message: 'Sertakan "tidak melakukan apa-apa" sebagai pilihan yang punya akibat.', points: ['Apa yang dialami orang, dan seberapa sering?', 'Kalau ditunda, apa yang terjadi?', 'Apa pilihannya dan berapa biayanya?', 'Mana yang kamu sarankan?'] },
    { layout: 'split', subtitle: 'Mencicil', title: 'Sprint Bersih-Bersih vs Cicilan', leftTitle: 'Sprint besar', leftPoints: ['Mudah digeser.', 'Menunggu waktu luang.', 'Tambalan terus bertambah.'], rightTitle: 'Cicilan', rightPoints: ['Di jalur tiket ini saja.', 'Paling lama satu jam.', 'Dikirim terpisah.', 'Hasil dibandingkan.'] },
    { layout: 'bullets', subtitle: 'Mulai sekarang', title: 'Lima Tiket Terakhirmu', message: 'Berkas yang muncul di tiga tiket atau lebih adalah tempat bunganya dibayar.', points: ['Hapus atau beri tanggal satu TODO tertua.', 'Tulis akibatnya tanpa istilah teknis.', 'Rapikan satu hal di tiket berikutnya.', 'Berikutnya: Part 3, aplikasi yang menua.'] }
  ],
  [s3]: [
    cover('Part 3 dari 3', 'Aplikasi yang Menua Diam-Diam', 'Tidak ada yang menyentuh kodenya, dan ia tetap rusak. Sebabnya ada di luar.', ['Ketergantungan, pustaka, tenggat.', 'Sampai cara pamit yang baik.']),
    { layout: 'bullets', subtitle: 'Pembuka', title: 'Angkanya Bagus, Lantainya Basah', message: 'Layar menunjukkan −18 °C. Datanya dari hari Sabtu, sekarang Senin.', points: ['Sertifikat habis tengah malam.', 'Sensor berhenti mengirim.', 'Aplikasi memajang angka terakhir.', 'Tampilkan umur data, akui saat tidak tahu.'] },
    { layout: 'cards', subtitle: 'Di luar kode', title: 'Apa yang Harus Tetap Hidup?', message: 'Tulis pemegangnya, tanggal habisnya, dan tanda kalau ia mati.', cards: [
      { title: 'Sertifikat', desc: 'Dan domain. Punya tanggal habis.', icon: '1' },
      { title: 'Layanan', desc: 'Pesan, peta, pembayaran.', icon: '2' },
      { title: 'OS dan toko', desc: 'Izin dan aturan bisa berubah.', icon: '3' },
      { title: 'Pustaka', desc: 'Bisa ditinggal pembuatnya.', icon: '4' }] },
    { layout: 'code', subtitle: 'Periksa', title: 'Kapan Sertifikatmu Habis?', message: 'Otomatiskan pembaruannya, dan pasang pengingat dari tempat lain.', code: `echo | openssl s_client \\
  -connect contoh.id:443 \\
  -servername contoh.id 2>/dev/null \\
  | openssl x509 -noout -enddate` },
    { layout: 'bullets', subtitle: 'Putaran', title: 'Satu Jam Setiap Bulan', message: 'Dua nama, bergantian. Isinya sengaja pendek.', points: ['Yang habis dalam enam puluh hari.', 'Surel akun toko, domain, dan layanan.', 'Pancing satu alarm sampai berbunyi.', 'TODO yang lewat tanggal.'] },
    { layout: 'split', subtitle: 'Pustaka', title: 'Bisa Dipasang Belum Tentu Dirawat', leftTitle: 'Jangan cuma lihat', leftPoints: ['Tanggal rilis.', 'Jumlah bintang.', 'Pemasangan tanpa galat.'], rightTitle: 'Tanyakan', rightPoints: ['Siapa yang memperbaiki besok?', 'Lebih dari satu orang?', 'Kapan terakhir menjawab?', 'Menyentuh data pengguna?'] },
    { layout: 'cards', subtitle: 'Keputusan', title: 'Buang, Rawat, atau Ganti', message: 'Bungkus dulu dengan satu fungsi milikmu sebelum menukarnya.', cards: [
      { title: 'Buang', desc: 'Kamu hanya memakai sebagian kecil.', icon: '1' },
      { title: 'Rawat sendiri', desc: 'Kecil, lisensi mengizinkan, tanpa pengganti.', icon: '2' },
      { title: 'Ganti', desc: 'Besar, menyentuh data, ada pengganti sehat.', icon: '3' }] },
    { layout: 'bullets', subtitle: 'Tenggat luar', title: 'Kapan Harus Mulai?', message: 'Surat dari luar hanya memberi tahu kapan harus selesai. Berjalanlah mundur.', points: ['Sisakan ruang kalau kiriman ditolak.', 'Uji di HP sungguhan.', 'Hitung semua aplikasi yang terdampak.', 'Kerjakan yang paling berisiko dulu.'] },
    { layout: 'bullets', subtitle: 'Menutup', title: 'Pamit dengan Baik', message: 'Yang ingin dipertahankan orang sering lebih kecil daripada aplikasinya.', points: ['Tanya pengguna yang tersisa.', 'Umumkan tanggal, matikan pendaftaran.', 'Beri tombol unduh data.', 'Hapus data beserta cadangannya.'] },
    { layout: 'bullets', subtitle: 'Penutup seri', title: 'Hari Biasa yang Dijaga', message: 'Cari alasan sebelum mengubah, catat jalan pintas, tengok keluar sebelum ada yang menelepon.', points: ['Tulis satu nama di setiap jadwal.', 'Ceritakan perawatan ke timmu.', 'Mulai dari aplikasi yang paling tenang.', 'Berikutnya: Seri Bertumbuh.'] }
  ]
};

// ───────────────────────────── Carousels ─────────────────────────────

const slide = (label: string, title: string, body: string, extra: Partial<PostSlide> = {}): PostSlide =>
  ({ num: '', label, title, body, theme: 'white', ...extra });

export const postSlides: Record<string, PostSlide[]> = {
  [s0]: [
    slide('Merawat · Prolog', 'Kodenya tidak berubah, kok jadi salah?', 'Tidak ada yang menyentuhnya. Tidak ada rilis baru. Hasilnya tetap mulai keliru. Geser →'),
    slide('Satu label', 'Tiga hari untuk satu tulisan', 'Mengganti "Kode Booking" menyeret:', { bullets: ['Email dan PDF yang punya salinan.', 'Nama kolom di berkas ekspor.', 'Skrip laporan keuangan.'] }),
    slide('Contoh', 'depotId = 1', 'Saat ditulis, depotnya memang satu. Tiga tahun kemudian depot kedua dibuka, dan baris itu menjadi salah tanpa diubah satu huruf pun.'),
    slide('Kenapa begitu', 'Software menua dari luar', 'Usaha bertambah cabang, sertifikat habis, pembuat pustaka pindah kerja, aturan toko berubah. Kodenya diam, dunianya jalan terus.'),
    slide('Kenapa kalah antre', 'Hasil terbaiknya: tidak terjadi apa-apa', 'Bug punya pengguna yang menunggu. Fitur punya rapat yang menagih. Perawatan baru terlihat pada hari ia gagal.'),
    slide('Tiga hal', 'Yang perlu kamu jaga', 'Kode harus tetap cocok dengan dunia yang memakainya.', { bullets: ['Alasan di balik kode warisan.', 'Utang yang bunganya besar.', 'Tanggal yang ditentukan orang lain.'] }),
    slide('Simpan ini', 'Kalau mati malam ini, siapa yang tahu?', 'Kalau jawabannya "pengguna", mulai dari sana. Baca prolog lengkapnya di blog, lalu lanjut ke tiga part-nya.', { theme: 'black' })
  ],
  [s1]: [
    slide('Merawat · 1/3', 'Kodenya diwariskan, alasannya tidak', 'Serah terima sembilan menit, satu README, dan ucapan "semoga lancar". Lalu telepon pertama masuk. Geser →'),
    slide('Baris misterius', 'Kamar nomor 7 dilewati', 'Kamu paham apa yang dilakukan kodenya. Kenapa ditulis begitu, tidak ada yang mencatat. Menghapusnya bisa menagih orang yang salah.'),
    slide('Satu jam', 'Tanya selagi orangnya masih ada', 'Cari yang tidak bisa dijawab kode.', { bullets: ['Pengecualian ini untuk siapa?', 'Akun pribadi siapa yang dipakai?', 'Apa yang paling kamu khawatirkan?'] }),
    slide('Arkeologi', 'Jangan berhenti di git blame', 'Blame memberi nama. Alasannya ada di git show dan git log -p. Baca dulu, baru menghakimi.'),
    slide('Pengaman', 'Tes yang mencatat', 'Tulis kelakuan kode hari ini apa adanya, termasuk yang ganjil. Setelah itu ubah sedikit, satu hal setiap rilis, dengan jalan pulang yang jelas.'),
    slide('Godaan', '"Mulai dari nol saja"', 'Hitung dulu yang akan hilang.', { bullets: ['Daftarkan semua percabangan.', 'Tandai yang sudah dipahami.', 'Sisanya tanyakan ke pemakainya.'] }),
    slide('Simpan ini', 'Cari apa yang dijaga, baru rapikan', 'Perintah git, contoh tes, dan checklist satu jam ada di catatan lengkapnya. Baca di blog.', { theme: 'black' })
  ],
  [s2]: [
    slide('Merawat · 2/3', 'TODO itu berulang tahun yang ketiga', '"Sementara, nanti dirapikan." Kamu mencari penulisnya lewat git blame. Ternyata namamu sendiri. Geser →'),
    slide('Catatan jujur', 'TODO yang bisa ditagih', 'Empat hal, satu komentar.', { bullets: ['Siapa yang memegang.', 'Kapan dilihat lagi.', 'Apa yang dilewati.', 'Keadaan apa yang membuatnya rusak.'] }),
    slide('Bunga', 'Ditagih sedikit di setiap tiket', 'Menyalin kode menghemat satu hari. Sesudahnya setiap perubahan dikerjakan berkali-kali, dan semua orang menyebutnya "tim ini lambat".'),
    slide('Memilih', 'Tidak semua utang layak dibayar', 'Seberapa sering dilewati? Seberapa parah kalau salah?', { bullets: ['Sering dan parah: bayar sekarang.', 'Sering tapi ringan: cicil.', 'Jarang tapi parah: pasang tes.', 'Jarang dan ringan: biarkan.'] }),
    slide('Bicara', 'Ganti "refactor" dengan akibatnya', '"Modul stok berantakan" sulit disetujui. "Stok yang sama dijanjikan ke dua pembeli" langsung dimengerti orang yang menerima teleponnya.'),
    slide('Mencicil', 'Satu jam, di jalur tiket ini', 'Sprint bersih-bersih selalu digeser. Tumpangkan perapian kecil di tiket yang memang harus dikerjakan, lalu kirim terpisah dari fiturnya.'),
    slide('Simpan ini', 'Lihat lima tiket terakhirmu', 'Berkas yang muncul tiga kali adalah tempat bunganya dibayar. Lembar untuk atasan dan peta empat kotak ada di blog.', { theme: 'black' })
  ],
  [s3]: [
    slide('Merawat · 3/3', 'Tidak diubah siapa pun, tapi rusak', 'Layar menunjukkan minus delapan belas derajat. Petugasnya berdiri di lantai yang basah. Geser →'),
    slide('Penyebab', 'Sertifikatnya habis tengah malam', 'Sensor berhenti mengirim data. Aplikasi terus memajang angka terakhir dengan wajah tenang. Diam yang rusak mirip sekali dengan diam yang sehat.'),
    slide('Di luar kode', 'Semua ini punya jadwal sendiri', 'Tulis pemegang dan tanggal habisnya.', { bullets: ['Sertifikat dan domain.', 'Layanan pihak ketiga.', 'Versi OS dan aturan toko.', 'Pustaka dan kartu pembayaran.'] }),
    slide('Pustaka', 'Masih bisa dipasang, masih dirawat?', 'Tanggal rilis bisa menipu. Tanyakan: kalau besok ada celah serius, siapa yang memperbaikinya, dan apa buktinya?'),
    slide('Tenggat luar', '"Masih lama" menuju selesai', 'Surat dari toko aplikasi hanya menyebut kapan harus selesai. Hitung mundur, lalu taruh tanggal mulai di kalender dengan warna paling mencolok.'),
    slide('Menutup', 'Pamit juga bagian dari merawat', 'Saat penggunanya tinggal segelintir:', { bullets: ['Tanya apa yang masih mereka butuhkan.', 'Umumkan tanggal tutupnya.', 'Beri cara membawa data keluar.', 'Hapus data dan cadangannya.'] }),
    slide('Simpan ini', 'Satu jam sebulan, dengan satu nama', 'Jadwal perawatan lengkap, dari tiap tiket sampai setahun sekali, ada di catatan penutup seri ini. Baca di blog.', { theme: 'black' })
  ]
};
