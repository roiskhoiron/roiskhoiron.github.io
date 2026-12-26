import { p, ul, ol, b, c, quote, table, vs, checks, chat, stack, dots, screens, anatomy, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w14-25-laporan-yang-membawa-keterangan-sendiri',
    title: 'Laporan Bug yang Membawa Keterangannya Sendiri',
    excerpt: 'Perbaikan kodenya mungkin hanya beberapa baris. Yang mencegah pencarian panjang terulang adalah laporan yang sejak awal menyebut perangkat pengirimnya.',
    tags: ['Pelaporan bug', 'Privasi'],
    lead: 'Setelah bug yang sulit akhirnya beres, ada pertanyaan yang lebih berharga daripada “apa penyebabnya?”. Tanyakan keterangan apa yang seharusnya sudah ada di tanganmu sejak laporan pertama.',
    sections: [
      { id: 'ongkos', title: 'Kodenya kecil, sekelilingnya mahal', body:
        p('Aplikasi absensimu menolak karyawan yang memakai format jam 12 jam. Perbaikannya sederhana: jam untuk dibaca orang dipisahkan dari jam untuk dikirim ke server. Layar mengikuti setelan HP, sementara server selalu menerima satu format baku lengkap dengan zona waktunya.',
          'Lalu tagihan lainnya datang. Banyak karyawan belum memperbarui aplikasi, jadi server harus sanggup membaca format lama untuk sementara. Absen yang terlanjur ditolak harus dimasukkan ulang oleh bagian personalia, satu per satu, setelah dicocokkan dengan catatan penjaga gerbang.',
          'Pencarian panjang sebelum itu bergantung pada satu keterangan yang terlambat diketahui. Seandainya laporan pertama memuat baris “format jam: 12 jam”, kamu mungkin langsung melihat bedanya.') },
      { id: 'tombol', title: 'Tombol lapor sebagai pengumpul fakta', body:
        p('Dari situ muncul gagasan tombol Laporkan Masalah. Pelapor menulis apa yang terjadi, dan aplikasi menempelkan keterangan perangkatnya. Pembagian kerjanya masuk akal, karena masing-masing mengisi hal yang memang diketahuinya.') +
        stack('Tiga lapis sebuah laporan', 'Lapis terbawah bisa diisi aplikasi. Dua lapis di atasnya tetap milik manusia.',
          { name: 'Harapan', does: 'Apa yang seharusnya terjadi menurut pelapor.', without: 'kamu bisa memperbaiki hal yang keliru.' },
          { name: 'Kejadian', does: 'Apa yang ditekan dan apa yang muncul.', without: 'kamu tidak tahu harus mengulang apa.' },
          { name: 'Keadaan', does: 'Versi, tipe HP, bahasa, zona waktu, format jam, ukuran huruf.', without: 'kamu mengulang di keadaan yang berbeda.' }) +
        p('Letakkan tombolnya di tempat orang mengalami masalah. Kalau pelapor harus keluar ke menu Profil, lalu Bantuan, lalu Hubungi Kami, banyak yang menyerah di tengah jalan dan memilih mengirim tangkapan layar lewat obrolan.') +
        p('Setelah laporan terkirim, beri tanda terima. Nomor laporan dan satu kalimat “kami baca dalam satu hari kerja” sudah cukup, asalkan benar. Tanpa itu, pelapor akan mengirim hal yang sama lewat jalur lain, dan kamu menerima dua laporan yang tidak saling mengenal.') },
      { id: 'menahan', title: 'Bagian yang sengaja tidak diambil', body:
        p('Begitu pintunya terbuka, daftarnya cenderung memanjang. Lokasi, nomor telepon, aplikasi lain yang terpasang. Semua terasa mungkin berguna suatu hari nanti.',
          'Ukur dengan satu pertanyaan: ' + b('bug seperti apa yang bisa dijelaskan oleh keterangan ini?') + ' Format jam lolos karena kamu baru saja mengalaminya. Ukuran huruf lolos karena bisa memotong tombol. Daftar aplikasi lain tidak lolos, sebab untuk absen yang ditolak ia tidak menjelaskan apa pun dan justru membuka kehidupan pribadi karyawan.',
          'Lokasi pun demikian, kecuali absennya memang memeriksa jarak dari pabrik. Dalam keadaan itu yang kamu butuhkan mungkin hanya “izin lokasi: diberikan atau tidak”, tanpa titik koordinatnya.') },
      { id: 'terlihat', title: 'Tampilkan sebelum terkirim', body:
        p('Pelapor berhak melihat apa yang ikut dikirim atas namanya. Tunjukkan isinya dalam bahasa biasa, beserta alasan singkat, dan sediakan jalan untuk membatalkan.') +
        quote('“Kami menyertakan keterangan berikut supaya masalahnya bisa kami tiru: aplikasi versi 3.4, bahasa Indonesia, zona waktu Asia/Jakarta, format 12 jam, huruf ukuran besar.”') +
        p('Kebiasaan ini juga melindungimu. Kalau kamu merasa sungkan menampilkan satu baris kepada pelapor, itu pertanda baris tersebut sebaiknya tidak diambil.',
          'Perlu ada pilihan mengirim tanpa keterangan perangkat. Laporan yang kurang lengkap tetap lebih berguna daripada laporan yang batal ditulis.') },
      { id: 'merawat', title: 'Daftar yang harus dirawat', body:
        p('Tombol lapor punya ongkos tetap. Sistem operasi berubah, setelan baru muncul, dan sebagian kolom lama tidak pernah lagi dilihat. Jadwalkan pemeriksaan sesekali dengan dua pertanyaan: kolom mana yang benar-benar menolong pada beberapa bug terakhir, dan keterangan apa yang masih sering harus ditanyakan ulang.',
          'Tambahkan satu kolom ketika ada bug nyata yang membutuhkannya. Hapus kolom yang sudah lama tidak menjelaskan apa-apa. Tentukan juga berapa lama laporan disimpan dan siapa yang boleh membukanya.',
          'Untuk aplikasi kecil yang dipakai lima orang satu ruangan, tombol khusus mungkin berlebihan. Templat pesan sudah cukup. Yang tidak boleh hilang adalah kebiasaannya: keadaan perangkat datang bersama laporan, sebelum kamu sempat menebak.') },
      { id: 'sesudah', title: 'Mulai dari bug terakhirmu', body:
        p('Buka bug sulit terakhir yang kamu selesaikan. Cari pesan tempat penyebabnya mulai terang, lalu lihat keterangan apa yang ada di sana. Sering kali ada satu fakta kecil: sebuah versi, sebuah setelan, sebuah izin.',
          'Itulah kolom pertama untuk tombol laporanmu. Kamu memilihnya berdasarkan pengalaman, dan ia sudah pernah terbukti menghemat waktu. Pasang kolom itu dulu, rilis, lalu lihat apakah laporan berikutnya memang lebih cepat dipahami.',
          'Kalau ternyata tidak ada yang memakai tombolnya, cari tahu alasannya sebelum menambah kolom. Bisa jadi letaknya tersembunyi, atau pelapor belum pernah melihat laporannya ditanggapi.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w14-26-jari-melambat-di-baris-lokasi',
    title: 'Saat Jarimu Melambat di Baris “Lokasi”',
    excerpt: 'Kamu sedang menyusun data yang ikut terkirim bersama laporan bug, lalu satu baris terasa mengganjal. Dengarkan rasa itu, dan selesaikan dalam sepuluh menit.',
    tags: ['Privasi', 'Pelaporan bug'],
    lead: 'Mengetik nama kolom itu cepat. Tipe HP, versi aplikasi, format jam. Lalu kamu menulis kata berikutnya, dan entah kenapa kursornya berkedip lebih lama.',
    sections: [
      { id: 'layar', title: 'Daftar yang tumbuh sendiri', body:
        p('Kamu merawat aplikasi pemesanan untuk katering rumahan. Pelanggan sering melapor dengan satu kalimat pendek, jadi kamu memutuskan membuat tombol lapor yang otomatis membawa keterangan perangkat. Berkas kosong dibuka, dan daftarnya mulai ditulis.',
          'Tiga baris pertama lancar. Baris keempat “lokasi”, karena alamat pengantaran kadang bermasalah. Baris kelima “nomor telepon”, supaya gampang dihubungi. Baris keenam “aplikasi lain yang terpasang”, sebab kamu pernah membaca bahwa ada aplikasi yang mengganggu notifikasi.',
          'Di antara baris keempat dan keenam itulah jarimu melambat. Kamu membayangkan pelanggan yang memesan nasi kotak untuk pengajian, membaca daftar tersebut sebelum menekan Kirim.') },
      { id: 'terjadi', title: 'Apa arti perlambatan itu', body:
        p('Kamu baru saja berpindah kursi. Tadi kamu menulis sebagai orang yang mencari bug, dan dari kursi itu setiap data tampak seperti petunjuk. Sekarang kamu membaca sebagai orang yang HP-nya diperiksa.',
          'Pelanggan itu setuju melaporkan tombol yang macet. Ia tidak pernah setuju menceritakan aplikasi apa saja yang ia pakai. Aplikasi kesehatan, aplikasi ibadah, dan aplikasi pinjaman bisa bercerita banyak tentang seseorang, dan tidak satu pun ada hubungannya dengan nasi kotak.') +
        chat('Percakapan yang tidak ingin kamu alami', 'Kalau jawabanmu terdengar canggung di sini, barisnya perlu ditinjau lagi.',
          { who: 'Pelanggan', text: 'Ini kenapa ada daftar aplikasi di HP saya?' },
          { who: 'Kamu', text: 'Siapa tahu berguna, Bu.', me: true },
          { who: 'Pelanggan', text: 'Berguna untuk apa?' }) +
        p('Pertanyaan terakhir itu adil. Kalau kamu tidak punya jawabannya saat merancang, kamu juga tidak akan punya jawabannya ketika ditanya.') },
      { id: 'tanda', title: 'Tanda bahwa sebuah baris perlu dipertanyakan', body:
        ul('Alasannya dimulai dengan “siapa tahu” atau “sekalian saja”.',
          'Kamu harus meminta izin sistem baru hanya untuk mengisinya.',
          'Isinya menunjuk ke orang, sedangkan yang rusak adalah tombol.',
          'Kamu berharap pelapor tidak terlalu memperhatikannya.',
          'Tidak ada bug lama yang bisa kamu sebut sebagai contoh kegunaannya.') +
        p('Tanda keempat paling jujur. Kalau sebuah baris hanya nyaman selama tidak dibaca pemiliknya, kamu sudah tahu jawabannya.') +
        p('Tanda-tanda ini juga berguna saat meninjau kode rekan. Daripada menulis “ini melanggar privasi”, tanyakan bug apa yang pernah dijelaskan oleh baris tersebut. Pertanyaannya konkret, dan jawabannya bisa dibahas tanpa ada yang merasa dituduh.') },
      { id: 'sepuluh', title: 'Sepuluh menit untuk menyelesaikannya', body:
        p('Jangan biarkan daftarnya menggantung sampai ada yang menggabungkan kodenya. Selesaikan sekarang dengan urutan ini:') +
        ol(b('Dua menit: tulis bug di samping setiap baris.') + ' Satu contoh nyata atau yang jelas mungkin terjadi. Baris tanpa contoh diberi tanda tanya.',
          b('Tiga menit: cari versi yang lebih ringan.') + ' Banyak keterangan bisa diganti dengan bentuk yang lebih sempit.',
          b('Dua menit: coret sisanya.') + ' Pindahkan ke catatan “kalau nanti terbukti perlu”.',
          b('Tiga menit: bacakan hasilnya keras-keras') + ' seolah kamu menjelaskannya kepada pelanggan katering tadi.') +
        p('Langkah kedua biasanya paling menghasilkan. Untuk daftar katering itu, hasilnya bisa seperti ini:') +
        table(['Niat awal', 'Versi yang cukup'],
          ['Lokasi lengkap', 'Izin lokasi: ya atau tidak'],
          ['Nomor telepon', 'Kolom kontak yang boleh dikosongkan'],
          ['Semua aplikasi terpasang', 'Dihapus'],
          ['Isi keranjang', 'Nomor pesanan, kalau pelapor setuju']) +
        p('Perhatikan nomor telepon. Akun pelanggan mungkin sudah memilikinya, jadi menyalinnya ke setiap laporan hanya menambah tempat yang harus kamu jaga.') },
      { id: 'terlanjur', title: 'Kalau barisnya sudah telanjur dirilis', body:
        p('Hentikan pengumpulannya lebih dulu, lalu urus yang sudah tersimpan. Hapus data yang tidak diperlukan, termasuk salinannya di tempat lain seperti lembar kerja atau kanal obrolan tim. Ajak penanggung jawab data atau hukum bila organisasimu punya, karena mungkin ada kewajiban yang perlu diperiksa.',
          'Setelah itu tulis satu kalimat di catatan proyek: kenapa kolom ini dihapus. Tanpa catatan, seseorang dengan niat baik akan menambahkannya lagi beberapa bulan kemudian.') +
        p('Pertimbangkan pula memberi tahu pengguna dengan singkat. Kalimat “versi baru mengirim lebih sedikit keterangan saat kamu melapor” enak dibaca, dan menunjukkan bahwa kamu meninjau ulang pilihanmu sendiri.') },
      { id: 'wajar', title: 'Tidak semua keraguan harus berakhir dengan mencoret', body:
        p('Aplikasi navigasi yang salah menunjukkan posisi memang mungkin membutuhkan lokasi. Bedanya terletak pada cara meminta: ditanyakan saat melapor, dijelaskan gunanya, dan bisa ditolak tanpa kehilangan kesempatan melapor.',
          'Kalau rekanmu tetap ingin menambah satu baris yang kamu ragukan, ajak ia membaca daftar itu dari sudut pelanggan. Biasanya perdebatannya cepat selesai, karena yang dibicarakan sudah berupa orang yang konkret.',
          'Jadi, jari yang melambat belum tentu perintah untuk berhenti. Ia mengingatkan bahwa ada orang di ujung lain formulir itu. Setelah kamu membacanya dari kursi orang tersebut, daftarnya boleh dilanjutkan.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w14-27-biarkan-aplikasi-mengisi-yang-ia-tahu',
    title: 'Biarkan Aplikasi Mengisi Hal yang Sudah Ia Ketahui',
    excerpt: 'Pelapor pandai bercerita, aplikasi pandai mengingat angka versi. Bagi tugasnya dengan benar, dan tanya jawab di awal setiap laporan ikut berkurang.',
    tags: ['Rancangan formulir', 'Pelaporan bug'],
    lead: '“Versi sistemnya berapa, Pak?” Banyak orang akan menjawab dengan merek HP, warna casing, atau tahun membelinya. Pertanyaannya memang salah alamat.',
    sections: [
      { id: 'prinsip', title: 'Tanyakan kepada pihak yang tahu', body:
        p('Setiap laporan masalah punya dua sumber keterangan. Pelapor tahu apa yang sedang ia lakukan, apa yang ia lihat, dan apa yang ia harapkan. Aplikasi tahu nomor versinya sendiri, bahasa yang aktif, zona waktu, dan ukuran layar.',
          'Prinsipnya: ' + b('setiap keterangan diminta dari sumber yang paling tahu, dan hanya sekali.') + ' Kalau aplikasi bisa menjawab, jangan membebankannya kepada orang. Kalau hanya orang yang bisa menjawab, jangan biarkan aplikasi menebaknya.') +
        vs('Siapa mengisi apa', 'Pelapor bercerita', 'Aplikasi melengkapi',
          ['“Kursinya hilang setelah bayar”', 'Versi aplikasi 5.2'],
          ['“Tadi saya kembali ke halaman awal”', 'Nama halaman terakhir'],
          ['“Kejadiannya barusan”', 'Jam tepat dan zona waktu'],
          ['“Harusnya dapat kursi 7A”', 'Bahasa dan ukuran huruf']) },
      { id: 'kenapa', title: 'Kenapa menyuruh orang mencari versi itu merugikan', body:
        p('Bayangkan calon penumpang kereta yang pembayarannya berhasil tetapi tiketnya tidak muncul. Ia cemas dan sedang berdiri di stasiun. Formulirmu meminta versi sistem operasi, tipe perangkat, dan nomor build.',
          'Ia harus keluar dari aplikasi, membuka Setelan, menebak menu mana yang benar, lalu mengingat angka sambil kembali. Tiga hal bisa terjadi. Ia menyerah, ia menulis asal, atau ia menulis angka yang benar dari menu yang salah, misalnya versi tampilan pabrikan yang disangka versi Android.',
          'Yang terakhir paling mahal. Kolom kosong membuatmu bertanya lagi, sedangkan kolom yang terisi keliru membuatmu mencari di arah yang salah dengan penuh keyakinan.') +
        p('Ada pula biaya yang tidak tercatat: orang yang gagal mengisi formulir jarang memberi tahu bahwa formulirnya sulit. Kamu hanya melihat jumlah laporan sedikit, lalu menyimpulkan aplikasinya baik-baik saja.') },
      { id: 'otomatis', title: 'Keuntungan yang tidak langsung kelihatan', body:
        p('Keterangan yang diisi mesin selalu ditulis dengan bentuk yang sama. Kamu bisa mengelompokkan laporan dan melihat pola: semua keluhan tiket hilang pekan itu datang dari versi 5.2, atau hanya dari HP berzona waktu Indonesia Timur.',
          'Dengan isian bebas, pola yang sama tersembunyi di antara “terbaru”, “5.2”, “v5”, dan “tidak tahu”. Jumlah laporannya sama, tetapi yang satu bisa dihitung dan yang lain harus dibaca satu per satu.',
          'Percakapan pertamamu dengan pelapor juga berubah. Kamu langsung bisa bertanya tentang kejadiannya, dan ia merasa ditanggapi oleh orang yang sudah membaca laporannya.') +
        anatomy('Laporan yang dibagi dua', 'Potongan pertama ditulis orang, sisanya ditempelkan aplikasi.',
          ['Sudah bayar, tiketnya tidak ada.', 'Cerita pelapor. Dibiarkan bebas, tanpa format.'],
          ['Versi 5.2, halaman Pembayaran.', 'Tempat kejadian menurut aplikasi.'],
          ['09.14 WIT, bahasa Indonesia.', 'Keadaan HP yang jarang terpikir untuk ditulis.']) },
      { id: 'bidang-lain', title: 'Prinsip yang sama di bengkel', body:
        p('Bawa mobil ke bengkel, dan montir akan bertanya, “Bunyinya seperti apa? Muncul saat apa?” Ia tidak memintamu menghafal jumlah kilometer, sebab angka itu tertulis di dasbor. Kode gangguan mesin pun ia baca sendiri dengan alatnya.',
          'Kalau kamu disuruh mengisi kode gangguan sebelum boleh masuk, kamu akan mengarang atau pulang. Bengkel yang baik memisahkan keluhan pemilik dari pembacaan alat, lalu menaruh keduanya di lembar yang sama.') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti berlaku', body:
        ul(b('Aplikasinya tidak bisa dibuka.') + ' Tombol lapor di dalamnya ikut mati. Sediakan jalur lain, misalnya halaman bantuan di web.',
          b('Pelapor memakai HP berbeda.') + ' Ia melaporkan masalah di tablet kantor lewat HP pribadinya. Tanyakan, “Apakah masalahnya terjadi di perangkat ini?”',
          b('Keadaannya sudah berubah.') + ' Laporan ditulis malam hari untuk kejadian siang. Versi aplikasinya mungkin sudah diperbarui di antaranya, jadi kolom waktu kejadian tetap perlu ada.',
          b('Aplikasi tahu, tetapi tidak perlu.') + ' Mampu membaca sesuatu belum menjadi alasan untuk mengirimkannya.') +
        p('Karena keempat batas itu, hasil isian otomatis sebaiknya tampil di layar dan boleh dikoreksi. Aplikasi melengkapi laporan, dan pemilik ceritanya tetap pelapor.') },
      { id: 'terapkan', title: 'Uji formulirmu sekarang', body:
        p('Buka formulir lapor yang kamu punya, lalu tandai setiap kolom dengan huruf O untuk orang atau A untuk aplikasi. Kolom A yang masih harus diketik pengguna adalah pekerjaan yang bisa kamu ambil alih.',
          'Kalau belum bisa otomatis penuh, ada jalan tengah yang murah. Tampilkan semua keterangan di halaman Tentang Aplikasi dengan satu tombol ' + c('Salin') + '. Pelapor menekannya sekali, menempelkannya di pesan, dan selesai. Ia tidak perlu tahu apa arti angka-angkanya.',
          'Sebaliknya, periksa kolom O yang terlalu kaku. Pilihan “Kategori masalah” dengan delapan istilah teknis membuat pelapor menebak cara timmu bekerja. Satu kotak cerita dan satu contoh kalimat sering memberi hasil yang lebih baik.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w14-28-kumpulkan-semua-siapa-tahu-berguna',
    title: 'Mitos: Kumpulkan Semua Data, Siapa Tahu Berguna',
    excerpt: 'Makin banyak data perangkat rasanya makin mudah mencari bug. Kenyataannya, data berlebih menutupi petunjuk dan menambah hal yang wajib kamu jaga.',
    tags: ['Privasi', 'Data'],
    lead: 'Menyimpan satu kolom lagi terasa gratis. Tidak ada yang mengirim tagihan pada hari kolom itu dibuat, jadi harganya baru terasa ketika kamu sudah lupa kenapa ia ada.',
    sections: [
      { id: 'masuk-akal', title: 'Ketakutan yang melahirkannya', body:
        p('Kamu mungkin pernah mengalami ini. Laporan dari pengguna dompet digital sudah di tangan, tetapi satu keterangan penting tidak tercatat, dan kejadiannya tidak bisa diulang. Wajar kalau kamu bertekad, “Lain kali semua kucatat.”',
          'Tekad itu menghasilkan daftar panjang: sinyal, operator, lokasi, daftar kontak, aplikasi terpasang, riwayat layar. Rasanya seperti membeli payung sebanyak mungkin supaya tidak pernah kehujanan.',
          'Rasa amannya nyata. Yang tidak terlihat adalah payung-payung itu harus disimpan di suatu tempat, dan ketika hujan turun kamu tetap harus menemukan yang tidak bocor.') },
      { id: 'harga', title: 'Harga yang datang belakangan', body:
        p('Data yang tidak pernah dibaca tetap menuntut perawatan. Bandingkan berat bebannya:') +
        dots('Beban satu kolom yang tidak dipakai', 'Titik hanya untuk membandingkan secara kasar, tanpa pengukuran.',
          ['Ruang penyimpanan', 1, 'Paling murah, dan paling sering dijadikan alasan.'],
          ['Penjelasan ke pengguna', 3, 'Harus ditulis di kebijakan dan bisa ditanyakan.'],
          ['Kebisingan saat mencari bug', 4, 'Petunjuk tenggelam di antara puluhan baris.'],
          ['Akibat kalau bocor', 5, 'Data yang tidak kamu simpan tidak bisa bocor.']) +
        p('Baris ketiga sering luput. Bayangkan laporan “saldo tidak muncul” dengan enam puluh kolom di bawahnya. Matamu akan mencari yang aneh, dan di antara enam puluh kolom selalu ada yang tampak aneh. Kamu lalu menghabiskan sore mengejar nama operator seluler, padahal penyebabnya bahasa HP.') +
        p('Ada satu beban lagi yang muncul saat tim bertambah. Orang baru melihat enam puluh kolom dan menganggap semuanya penting, karena tentu ada alasannya. Ia menjaga semuanya dengan hati-hati, termasuk yang tidak pernah kamu lihat lagi sejak hari pertama.') },
      { id: 'orang', title: 'Data itu milik seseorang', body:
        p('Kontak di HP seorang pengguna berisi nama orang lain yang tidak pernah memasang aplikasimu. Lokasinya bisa menunjukkan rumah dan tempat ia berobat. Untuk mencari tahu kenapa satu tombol gagal, dua hal itu hampir tidak pernah dibutuhkan.',
          'Ada pula sisi hukumnya. Undang-Undang Pelindungan Data Pribadi di Indonesia menuntut pengumpulan data yang terbatas, spesifik, dan jelas tujuannya. “Siapa tahu berguna” sulit dijelaskan sebagai tujuan. Untuk kepastian pada kasusmu, tanyakan kepada orang yang memang mengurus bidang itu.',
          'Pengguna pun menilai dari permintaan izin. Aplikasi pembayaran yang tiba-tiba meminta akses kontak saat orang hendak melaporkan masalah akan membuatnya curiga, lalu menutup layar.') },
      { id: 'pengganti', title: 'Yang lebih layak dipercaya', body:
        p('Ganti kebiasaan mengumpulkan dengan kebiasaan memilih. Sebuah keterangan layak masuk kalau pernah menjelaskan sebuah bug, atau kalau kamu bisa menyebut dengan jelas bug seperti apa yang akan ia jelaskan.') +
        quad('Pilih sebelum menyimpan', 'Kotak yang disorot adalah isi laporan standar. Kotak di bawahnya hanya diminta saat perlu, dengan izin.', ['Jarang menolong', 'Sering menolong'], ['Tidak pribadi', 'Pribadi'],
          [['Abaikan', 'Warna HP, nama operator.'], ['Sertakan', 'Versi, bahasa, format jam.'], ['Jangan ambil', 'Kontak, daftar aplikasi.'], ['Minta dulu', 'Nomor transaksi, tangkapan layar.']], 1) +
        p('Untuk kejadian yang langka, kamu bisa menambah pencatatan sementara. Tentukan pertanyaannya, pasang catatan untuk versi tertentu, dan hapus begitu terjawab. Kamu mendapat keterangan yang dalam tanpa menjadikannya kebiasaan permanen.',
          'Hasilnya juga lebih tajam. Catatan yang dibuat untuk menjawab satu pertanyaan biasanya merekam saat yang tepat, misalnya nilai saldo sebelum dan sesudah layar dimuat. Daftar serba ada jarang sampai ke sana, karena tidak ada yang tahu apa yang sedang dicari.') },
      { id: 'benar', title: 'Kapan mengumpulkan lebih banyak itu tepat', body:
        p('Mitos ini lahir dari pengalaman yang benar: terlalu sedikit data juga menyiksa. Laporan yang hanya berbunyi “tidak bisa” tanpa versi dan jam kejadian akan memulai rangkaian tanya jawab.',
          'Sistem tertentu juga wajib menyimpan jejak lebih lengkap. Riwayat transaksi keuangan, misalnya, dicatat rinci karena ada kewajiban dan ada yang akan memeriksanya. Bedanya jelas: tujuannya diketahui, lama penyimpanannya ditentukan, dan aksesnya dibatasi.',
          'Jadi jumlah kolom sendiri tidak pernah menjadi masalah utama. Yang perlu dicurigai adalah kolom yang tidak bisa menyebut pekerjaannya.') },
      { id: 'coba', title: 'Bersih-bersih kecil', body:
        p('Ambil lima laporan bug terakhir yang sudah selesai. Untuk masing-masing, lingkari kolom yang ikut membantu menemukan penyebabnya. Kolom yang tidak pernah dilingkari masuk daftar calon hapus.',
          'Jangan langsung membuang semuanya. Beri tenggat, misalnya satu bulan, lalu hapus bila tetap tidak terpakai. Kalau ada rekan yang keberatan, ajukan satu pertanyaan yang ramah: “Bug seperti apa yang akan dijelaskan kolom ini?” Kalau ia punya jawabannya, kolom itu memang pantas tinggal.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w14-29-tujuh-keterangan-di-tombol-lapor',
    title: 'Memasang Tujuh Keterangan di Tombol Lapor',
    excerpt: 'Versi, tipe, sistem, bahasa, zona waktu, format jam, ukuran huruf. Cara mengambil, menampilkan, dan mengujinya, plus templat bila belum ada tombol lapor.',
    tags: ['Pelaporan bug', 'Panduan'],
    lead: 'Tujuh baris cukup untuk menjawab banyak pertanyaan pertama pada bug yang hanya menimpa satu dua orang. Kamu bisa memasangnya dalam satu pekerjaan kecil, atau memakainya hari ini sebagai pesan salinan.',
    sections: [
      { id: 'kasus', title: 'Contoh: jadwal bimbel yang terpotong', body:
        p('Kamu merawat aplikasi jadwal bimbingan belajar. Seorang wali murid menulis, “Jam lesnya tidak kelihatan.” Di HP-mu, kolom jam tampil lengkap di sebelah nama guru.',
          'Tanpa keterangan tambahan, kamu akan bertanya versi, lalu tipe HP, lalu meminta tangkapan layar. Sementara itu anaknya bisa terlambat berangkat les. Kita akan membuat laporan yang menjawab semua itu sekaligus.') },
      { id: 'tujuh', title: 'Langkah 1: tahu guna setiap baris', body:
        table(['Keterangan', 'Bug yang bisa dijelaskan'],
          ['1. Versi aplikasi', 'Perbaikan belum terpasang'],
          ['2. Tipe perangkat', 'Ukuran layar, kebiasaan pabrikan'],
          ['3. Versi sistem', 'Aturan izin atau komponen lama'],
          ['4. Bahasa', 'Nama bulan, tanda desimal, teks panjang'],
          ['5. Zona waktu', 'Jadwal bergeser satu dua jam'],
          ['6. Format jam', 'Teks waktu yang ditolak atau melebar'],
          ['7. Ukuran huruf', 'Tombol dan kolom yang terpotong']) +
        p('Pada jadwal bimbel tadi, baris keenam dan ketujuh sudah menarik perhatian. Format 12 jam membutuhkan ruang lebih lebar, dan huruf besar memperparahnya.') +
        p('Tujuh baris ini adalah titik awal. Kalau aplikasimu bergantung pada kamera, lokasi, atau notifikasi, status izinnya layak menjadi baris kedelapan. Kalau aplikasimu tidak pernah menampilkan waktu, format jam boleh kamu lepas. Sesuaikan dengan bug yang mungkin terjadi di tempatmu.') },
      { id: 'ambil', title: 'Langkah 2: ambil dari sumber yang tepat', body:
        p('Di Android, format jam bisa dibaca lewat ' + c('DateFormat.is24HourFormat(context)') + ' dan ukuran huruf lewat ' + c('fontScale') + ' pada konfigurasi aplikasi. Bahasa dan zona waktu tersedia dari ' + c('Locale') + ' dan ' + c('TimeZone') + '. Kerangka kerja lintas platform umumnya punya padanannya.',
          'Di web, kemampuannya lebih terbatas. ' + c('navigator.language') + ' memberi bahasa peramban, dan ' + c('Intl.DateTimeFormat().resolvedOptions().timeZone') + ' memberi nama zona waktu. Setelan 12 atau 24 jam milik sistem operasi belum tentu terbaca, dan versi sistemnya sering disamarkan. Lebih baik menulis “tidak diketahui” daripada menebak.',
          'Ambil nilainya saat tombol lapor ditekan. Setelan bisa berubah sejak aplikasi dibuka.') +
        p('Kumpulkan pengambilannya dalam satu fungsi, lalu pakai fungsi yang sama untuk layar pratinjau dan untuk pengiriman. Dengan begitu yang dibaca pelapor dijamin sama dengan yang terkirim. Kalau suatu hari ada kolom baru, keduanya berubah bersama.') },
      { id: 'tampilkan', title: 'Langkah 3: tampilkan, lalu minta persetujuan', body:
        screens('Alur tiga layar', 'Layar kedua adalah kuncinya: pelapor membaca apa yang ikut dikirim.',
          { name: 'Cerita', state: 'empty', text: 'Apa yang terjadi?', button: 'Lanjut' },
          { name: 'Periksa', state: 'ok', text: '7 keterangan HP ikut dikirim', button: 'Kirim' },
          { name: 'Gagal kirim', state: 'error', text: 'Laporan disimpan, coba lagi', button: 'Ulangi' }) +
        p('Tulis keterangannya dengan bahasa sehari-hari. “Huruf: 1,5 kali ukuran biasa” lebih ramah daripada nama teknisnya. Sediakan tombol batal dan pilihan mengirim ceritanya saja.',
          'Layar ketiga jangan dilewatkan. Orang yang melapor bisa saja sedang mengalami gangguan jaringan. Kehilangan cerita yang sudah diketik akan membuatnya enggan melapor untuk kedua kali.') },
      { id: 'uji', title: 'Langkah 4: baca hasilnya dan tiru', body:
        p('Laporan dari wali murid itu sekarang datang dengan isi lengkap: aplikasi 2.8, bahasa Indonesia, zona Asia/Jakarta, format 12 jam, huruf 1,5 kali. Kamu mengubah dua setelan terakhir di HP uji. Kolom jam langsung terdorong keluar layar.',
          'Tidak ada pesan tambahan yang perlu dikirim. Perbaikannya, nama guru diturunkan ke baris kedua ketika ruangnya sempit. Setelah itu kamu menguji ulang dengan setelan biasa untuk memastikan tampilan lamanya tidak rusak.',
          'Balas pelapornya dengan menyebut temuanmu: “Jamnya terdorong keluar layar saat huruf besar dipakai. Perbaikannya ikut versi berikutnya. Untuk sementara, putar HP mendatar supaya jamnya terlihat.” Ia jadi tahu bahwa tujuh baris tadi benar-benar dibaca.') },
      { id: 'templat', title: 'Kalau belum punya tombol lapor', body:
        p('Pakai templat pesan. Kirimkan sebagai balasan pertama, dan izinkan pelapor mengosongkan yang tidak ia tahu:') +
        quote('Yang terjadi: [cerita singkat]', 'Yang diharapkan: [seharusnya bagaimana]', 'Jam kejadian: [kira-kira]', 'Versi aplikasi: [ada di menu Tentang]', 'Tipe HP dan versi sistem: [boleh berupa foto halaman Tentang Ponsel]', 'Zona waktu: [atau sebut kotanya]', 'Bahasa, format jam, ukuran huruf: [cukup kirim satu tangkapan layar]') +
        p('Baris terakhir memakai trik kecil: satu tangkapan layar utuh sudah menunjukkan bahasa, bentuk jam, dan kira-kira besar hurufnya.') +
        checks('Sebelum tombol lapor dirilis',
          'Ketujuh baris terisi benar di dua HP dengan setelan berbeda.',
          'Nilai yang tidak terbaca ditulis “tidak diketahui”.',
          'Isinya tampil sebelum dikirim dan bisa dibatalkan.',
          'Tidak ada lokasi, kontak, atau kata sandi yang ikut.',
          'Laporan tidak hilang ketika jaringan putus.',
          'Ada orang yang bertugas membacanya.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w14-30-keterangan-yang-datang-terlambat',
    title: 'Keterangan Apa yang Selalu Datang Terlambat?',
    excerpt: 'Tinjau percakapan bug lamamu untuk menemukan pertanyaan yang terus kamu ulang, lalu pindahkan satu jawabannya ke awal laporan berikutnya.',
    tags: ['Pelaporan bug', 'Refleksi'],
    lead: 'Buka kotak masukmu dan cari kalimat “boleh tahu versi berapa?”. Kalau hasilnya banyak, kamu baru saja menemukan pekerjaan yang bisa dihapus.',
    sections: [
      { id: 'kumpulkan', title: 'Siapkan bahannya', body:
        p('Refleksi ini lebih jujur kalau memakai bukti. Ambil lima percakapan bug yang sudah selesai, misalnya dari kanal bantuan sistem akademik kampus: mahasiswa gagal mengisi rencana studi, dosen tidak bisa mengunggah nilai, dan seterusnya.',
          'Pada tiap percakapan, tandai dua titik. Titik pertama saat laporan masuk. Titik kedua saat kamu menerima keterangan yang akhirnya membuat penyebabnya jelas. Jarak di antara keduanya adalah wilayah yang akan kita periksa.') +
        p('Kalau semua percakapanmu terjadi secara lisan, pakai ingatan dan akui bahwa bahannya lemah. Mulai sekarang, salin percakapan bug berikutnya ke satu catatan supaya refleksi ini bisa diulang dengan bahan yang lebih kuat.') },
      { id: 'berapa', title: 'Berapa kali kamu bertanya balik?', body:
        ul(b('Nol atau satu kali.') + ' Laporannya sudah baik, atau bugnya memang mudah. Pastikan kamu tidak langsung menutup laporan yang kurang jelas.',
          b('Dua sampai tiga kali.') + ' Lihat apakah pertanyaannya bisa digabung menjadi satu pesan.',
          b('Lebih dari tiga kali.') + ' Ada keterangan dasar yang tidak pernah diminta di awal. Biasanya pertanyaannya itu-itu juga, hanya orangnya yang berganti.') +
        p('Setiap pertanyaan balik terasa ringan karena hanya satu kalimat. Bagi mahasiswa yang batas pengisiannya malam itu, satu kalimat bisa berarti menunggu berjam-jam.') },
      { id: 'mana', title: 'Keterangan mana yang paling sering menyusul?', body:
        p('Beri nama pada keterangan yang datang terlambat, lalu cocokkan dengan tabel ini.') +
        table(['Yang terlambat', 'Yang diungkapkan', 'Pindahkan ke'],
          ['Versi aplikasi', 'Belum ada catatan otomatis', 'Aplikasi'],
          ['Jam kejadian', 'Sulit mencari di catatan server', 'Formulir, terisi awal'],
          ['Langkah sebelumnya', 'Pertanyaanmu terlalu umum', 'Formulir, dengan contoh'],
          ['Yang diharapkan', 'Bug tercampur dengan permintaan fitur', 'Formulir'],
          ['Setelan HP', 'Kamu menganggap semua HP sama', 'Aplikasi']) +
        p('Baris keempat sering mengejutkan. Seorang dosen melapor “nilai tidak tersimpan”, padahal nilainya tersimpan sebagai draf dan ia mengira akan langsung tampil bagi mahasiswa. Sistemnya bekerja sesuai rancangan, dan rancangannya yang membingungkan.') +
        p('Perhatikan juga keterangan yang selalu kamu minta tetapi tidak pernah kamu pakai. Itu kebalikan dari masalah tadi, dan sama melelahkannya bagi pelapor. Menghapus satu pertanyaan bisa sama berharganya dengan menambahkan satu.') },
      { id: 'kunci', title: 'Kapan satu keterangan kecil menjadi kunci?', body:
        p('Ingat satu kasus ketika semuanya buntu sampai seseorang menyebut hal sepele. “Oh iya, saya bukanya dari HP istri saya.” “Saya memang lagi di luar kota.” Tulis kasus itu dalam dua kalimat.') +
        chat('Keterangan yang hampir tidak disebut', 'Kuncinya datang di pesan terakhir, dan pengirimnya mengira itu tidak penting.',
          { who: 'Mahasiswa', text: 'Pengisian KRS katanya belum dibuka.' },
          { who: 'Kamu', text: 'Harusnya sudah, sejak jam 8 tadi. Coba muat ulang?', me: true },
          { who: 'Mahasiswa', text: 'Tetap, Kak.' },
          { who: 'Mahasiswa', text: 'Oh, jam di HP saya diatur manual, ngaruh ya?' }) +
        p('Sekarang tanyakan pada dirimu: kenapa ia baru menyebutnya di akhir? Kemungkinan besar karena tidak ada yang bertanya, dan ia merasa hal itu tidak berhubungan. Banyak keterangan kunci memang tampak tidak berhubungan sebelum ditemukan.') },
      { id: 'cara', title: 'Bagaimana kamu bertanya selama ini?', body:
        p('Lihat lagi kalimat pertanyaanmu. “Ada yang aneh?” meminta pelapor menilai, padahal ia tidak tahu ukuran anehnya. “Kirim tangkapan layar dari ujung ke ujung, termasuk jam di atas” meminta tindakan yang jelas.',
          'Periksa pula nadanya. Tiga pertanyaan berturut-turut tanpa penjelasan bisa terasa seperti interogasi. Tambahkan alasan singkat: “Saya mau meniru keadaannya di sini, jadi boleh minta dua hal?” Orang yang tahu gunanya lebih rela membantu, dan kadang memberi lebih dari yang diminta.',
          'Kalau kamu tidak pernah meminta keterangan sama sekali, jawaban itu juga layak direnungkan. Bisa jadi kamu sering memperbaiki tebakanmu sendiri.') },
      { id: 'satu', title: 'Pindahkan satu saja', body:
        p('Dari lima percakapan tadi, pilih keterangan yang paling sering terlambat. Satu, supaya benar-benar terjadi. Lalu pilih rumah barunya:') +
        ol('Kalau aplikasi bisa mengetahuinya, buat tugas kecil untuk menempelkannya di laporan.',
          'Kalau hanya orang yang tahu, tambahkan satu kolom dengan contoh jawaban.',
          'Kalau belum bisa keduanya, taruh di pesan balasan pertama yang siap disalin.') +
        p('Beri tanggal untuk menengoknya lagi, misalnya setelah sepuluh laporan berikutnya. Kalau pertanyaan itu berhenti muncul di kotak masukmu, ambil keterangan kedua. Dengan cara ini formulirmu tumbuh dari kebutuhan nyata, dan tidak ada orang yang dipaksa mengisi dua puluh kolom sejak hari pertama.',
          'Kalau kamu bekerja dalam tim, bandingkan hasilnya dengan rekan yang menerima laporan dari jalur lain. Orang di layanan pelanggan sering sudah hafal pertanyaan mana yang selalu harus diulang, dan mungkin sudah punya templatnya sendiri.') },
    ],
  },
];
