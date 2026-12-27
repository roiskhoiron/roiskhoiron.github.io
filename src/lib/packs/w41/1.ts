import { p, ul, ol, b, c, quote, table, vs, checks, story, iceberg, dots, fig, row, node, arr, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w41-01-gambar-rapi-nama-dua-baris',
    title: 'Gambarnya Rapi, Nama Penggunanya Dua Baris',
    excerpt: 'Layar bisa sama persis dengan rancangan dan tetap rusak di tangan orang pertama. Penyebabnya ada pada bentuk data yang tidak pernah ikut digambar.',
    tags: ['Desain', 'Tampilan'],
    lead: 'Jarak antarbagian sudah kamu ukur sampai titik terakhir. Lalu seseorang bernama empat kata membuka aplikasinya, dan semua ukuran itu tidak lagi berlaku.',
    sections: [
      { id: 'persis', title: 'Persis sampai ada yang memakainya', body:
        p('Ambil halaman kartu pasien di sebuah klinik. Di gambar rancangan ada foto bulat di kiri, nama Rani Putri dengan huruf besar di kanan, dan tulisan Poli Gigi di bawahnya. Latarnya putih, jaraknya lega. Kamu membangunnya sampai tidak bisa dibedakan dari gambar.',
          'Hari pertama dipakai, petugas pendaftaran mengirim tangkapan layar. Nama Maria Magdalena Kusumaningtyas Wijayanti pecah menjadi dua baris, dan baris keduanya menimpa nama poli. Nama polinya sendiri terpotong di tengah kata. Fotonya hanya lingkaran abu-abu, karena pasien itu memang belum pernah difoto.',
          'Kamu membandingkan layarmu dengan gambar sekali lagi. Tidak ada yang meleset. Kodenya mengikuti rancangan, rancangannya sudah disetujui, dan layarnya tetap tidak bisa dibaca. Tiga hal itu benar pada saat yang sama.') },
      { id: 'bentuk', title: 'Data punya bentuk', body:
        p('Programmer biasa memikirkan data dari jenisnya: nama berupa teks, tanggal berupa tanggal, foto berupa berkas. Untuk tampilan, yang lebih menentukan adalah ' + b('bentuknya') + '. Seberapa panjang teksnya? Apakah ada spasi tempat ia boleh patah? Boleh kosong atau tidak?',
          'Rani Putri dan Maria Magdalena Kusumaningtyas Wijayanti sama-sama teks yang sah. Di basis data keduanya menempati kolom yang sama. Di layar, yang satu butuh sepertiga lebar HP dan yang lain butuh lebih dari satu baris penuh.') +
        table(['Bagian', 'Bentuk di gambar', 'Bentuk yang datang'],
          ['Nama', 'Dua kata pendek', 'Satu sampai lima kata, kadang bergelar'],
          ['Poli atau jabatan', 'Dua kata', 'Bisa sepanjang satu kalimat'],
          ['Foto', 'Ada, terang, wajah di tengah', 'Tidak ada, gelap, atau miring'],
          ['Nomor telepon', 'Terisi rapi', 'Kosong atau dua nomor sekaligus']) +
        p('Kolom tengah adalah satu titik. Kolom kanan adalah rentang. Layar yang baik dibangun untuk rentangnya.') },
      { id: 'kaku', title: 'Dari mana kekakuannya', body:
        p('Saat meniru gambar, kamu cenderung menyalin angka. Kotak nama tingginya sekian, jadi tingginya kamu kunci. Jabatan berada sekian titik dari atas, jadi posisinya kamu paku. Semua angka itu benar untuk satu nama.',
          'Begitu isinya bertambah, kotak yang terkunci tidak bisa ikut tumbuh. Teksnya meluap dan menimpa tetangganya. Kerusakan ini lahir ketika ukuran hasil disalin sebagai aturan.') +
        fig('Apa yang kamu salin dari gambar', 'Angka di gambar adalah akibat dari satu isi. Hubungan antarbagian tetap berlaku saat isinya berganti.',
          row(node('Gambar', 'Nama setinggi satu baris'), arr(), node('Salin angkanya', 'Tinggi dikunci, isi meluap'), arr('atau'), node('Salin hubungannya', 'Jabatan selalu di bawah nama', true))) +
        p('“Jabatan berjarak 8 titik dari ujung bawah nama” adalah hubungan. “Jabatan berada di titik ke-52” adalah angka. Untuk nama satu baris keduanya menghasilkan gambar yang sama. Untuk nama dua baris, hanya yang pertama selamat.') },
      { id: 'pilihan', title: 'Tiga hal yang bisa terjadi pada teks panjang', body:
        p('Teks yang tidak muat hanya punya beberapa jalan keluar, dan masing-masing punya harga:') +
        ul(b('Turun baris.') + ' Isinya utuh, tetapi bagian di bawahnya terdorong. Cocok untuk halaman yang didatangi orang untuk membaca.',
          b('Dipotong dengan tanda titik tiga.') + ' Tata letaknya tenang, tetapi informasinya hilang. Cocok untuk daftar, asal isinya bisa dibuka utuh di tempat lain.',
          b('Mengecil.') + ' Muat di kotaknya, tetapi dua kartu bersebelahan jadi punya ukuran huruf berbeda, dan orang yang matanya lelah kesulitan membacanya.') +
        p('Di klinik, memotong nama punya risiko tambahan. Dua pasien bisa berbagi tiga kata pertama yang sama, dan yang membedakan justru ada di belakang. Jadi pilihan tampilan ikut menentukan apakah petugas memanggil orang yang benar. Keputusan seperti ini layak dibicarakan dengan desainer dan orang yang memakainya.') },
      { id: 'sebelum', title: 'Yang bisa kamu lakukan sebelum hari pertama', body:
        p('Saat menerima gambar, tandai setiap teks dan foto yang berasal dari data. Sisanya, seperti judul halaman dan label, boleh kamu perlakukan sebagai isi tetap. Untuk setiap tanda, bayangkan versi terpanjang, terpendek, dan kosongnya.',
          'Lalu jalankan layarmu dengan isi yang sulit lebih dulu. Banyak orang membangun dengan contoh dari gambar sampai rapi, baru mencoba nama panjang di akhir. Kalau urutannya dibalik, tata letak yang rapuh ketahuan ketika kamu baru menulis sedikit kode.') +
        quote('“Layarnya sudah sesuai gambar. Aku coba juga dengan nama empat kata dan tanpa foto, hasilnya kutempel di sini. Yang nomor dua butuh keputusanmu.”') +
        p('Pesan itu mengubah arti selesai. Kamu melaporkan kecocokan dengan gambar, sekaligus memperlihatkan tempat gambarnya berhenti berbicara.') },
      { id: 'batas', title: 'Seberapa jauh perlu dijaga', body:
        p('Tidak semua bentuk harus terlihat indah. Nama tujuh kata boleh tampak agak janggal selama masih terbaca dan tidak menutup tombol. Bedakan ' + b('jelek') + ' dari ' + b('rusak') + ': jelek berarti jaraknya kurang enak, rusak berarti orang tidak bisa membaca atau menekan sesuatu.',
          'Kejar yang rusak sampai habis. Untuk yang sekadar jelek, sepakati batasnya dan lanjut bekerja. Rancangan rapi tetap berguna sebagai arah. Ia hanya perlu ditemani oleh orang-orang yang namanya tidak ada di sana.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w41-02-ini-error-ya',
    title: '“Ini Error, Ya?” dan Layar yang Persis Seperti Rancangan',
    excerpt: 'Tangkapan layar berantakan masuk, padahal kodemu sama dengan gambar. Kenali jenis kerusakannya dan isi sepuluh menit pertama tanpa mencari kambing hitam.',
    tags: ['Tampilan', 'Komunikasi'],
    lead: 'Satu gambar masuk ke grup, disusul pertanyaan pendek dari petugas perpustakaan. Kamu tahu kodenya tidak error. Kamu juga melihat sendiri bahwa layarnya rusak.',
    sections: [
      { id: 'saat', title: 'Saat dua jawaban sama-sama benar', body:
        p('Kartu anggota digital baru dibuka pagi tadi. Di tangkapan layar itu, nama seorang anggota menabrak nomor kartunya sampai dua-duanya tidak terbaca. Petugas butuh nomor itu untuk mencatat peminjaman, dan ada antrean di depannya.',
          'Dorongan pertama biasanya membuka gambar rancangan, lalu membandingkan. Hasilnya melegakan: tidak ada satu titik pun yang meleset. Jari sudah siap mengetik “ini sesuai desain kok”.',
          'Kalimat itu jujur, dan tidak menolong siapa pun di meja peminjaman. Petugas bertanya apakah ada yang salah. Yang ia maksud dengan salah adalah nomor kartu yang tidak bisa dibaca, dan itu memang terjadi.') },
      { id: 'tanda', title: 'Kenali jenisnya dari gambar', body:
        p('Sebelum membuka kode, lihat tangkapan layarnya baik-baik. Bentuk kerusakan memberi petunjuk tentang asalnya.') +
        table(['Yang tampak', 'Dugaan pertama'],
          ['Teks menimpa teks di bawahnya', 'Tinggi atau posisi bagian itu dikunci'],
          ['Teks hilang di tengah kata', 'Lebar dibatasi dan luapannya disembunyikan'],
          ['Tombol terdorong keluar layar', 'Bagian sebelahnya menolak menyempit'],
          ['Lingkaran atau kotak kosong', 'Datanya tidak ada dan tidak punya pengganti'],
          ['Semua teks tampak kebesaran', 'Pengguna memperbesar huruf di HP-nya']) +
        p('Ini dugaan, dan masih perlu dicocokkan. Tetapi dengan satu kali melihat, kamu sudah tahu bahwa datanya sah dan tampilannya yang belum siap. Kamu tidak perlu menelusuri server lebih dulu.') +
        p('Satu pemeriksaan lagi menghemat banyak waktu: tanyakan apakah anggota lain juga mengalaminya. Kalau hanya satu nama, kemungkinan besar bentuk datanya yang istimewa. Kalau semua kartu rusak sejak pagi, lihat dulu apa yang berubah pada rilis terakhir.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Dari tangkapan layar ke kabar yang berguna', 'Pembagian menitnya contoh. Urutannya menolong orang di meja depan lebih dulu.',
          { at: 'Menit 0–1', title: 'Akui yang terlihat', text: '“Betul, nomornya tidak terbaca. Kucek sekarang.”', mood: 'up' },
          { at: 'Menit 1–3', title: 'Beri jalan sementara', text: 'Nomor kartu bisa dilihat di halaman mana lagi? Kirim langkahnya.', tag: 'antrean jalan', mood: 'up' },
          { at: 'Menit 3–6', title: 'Tiru di tempatmu', text: 'Pakai nama karangan yang sama panjangnya. Jangan salin nama anggota.' },
          { at: 'Menit 6–8', title: 'Cari batasnya', text: 'Mulai rusak di berapa huruf? Bagaimana kalau hanya satu kata?' },
          { at: 'Menit 8–10', title: 'Ajak desainer', text: 'Kirim dua potret: yang masih baik dan yang mulai rusak.' }) +
        p('Langkah kedua sering terlewat karena kamu sibuk dengan sebabnya. Padahal petugas bisa menunggu perbaikan sampai sore kalau siang ini ia punya cara lain untuk bekerja.') },
      { id: 'kabar', title: 'Kalimat yang memisahkan sebab dari kesalahan', body:
        p('Setelah tahu sebabnya, ceritakan kejadiannya tanpa menunjuk orang:') +
        quote('“Penyebabnya nama yang lebih panjang dari contoh waktu layarnya dirancang. Untuk sementara nomor kartu bisa dilihat di menu Detail. Aku sedang menyiapkan dua pilihan perbaikan bersama desainer, kukabari sebelum jam tiga.”') +
        p('Tidak ada kata “desainnya salah” di sana, juga tidak ada “aku cuma mengikuti gambar”. Pembaca mendapat tiga hal yang dibutuhkan: apa yang terjadi, cara melewatinya, dan kapan ada kabar lagi.',
          'Kalau kamu tetap ingin menyampaikan bahwa rancangannya belum mencakup nama panjang, lakukan di percakapan dengan desainer. Di sana informasi itu bisa dipakai untuk memperbaiki sesuatu.') },
      { id: 'jangan', title: 'Tambalan yang menggoda', body:
        p('Di bawah tekanan, ada beberapa perbaikan cepat yang memindahkan masalah:') +
        ul('Mengecilkan huruf untuk semua orang supaya satu nama muat. Sekarang semua anggota mendapat kartu yang lebih sulit dibaca.',
          'Memotong nama di huruf ke-20. Tampilannya tenang, tetapi petugas kehilangan bagian nama yang membedakan dua orang.',
          'Menyunting data anggotanya menjadi singkat. Layarnya sembuh, sementara catatan resminya jadi tidak sesuai kartu identitas.') +
        p('Tambalan boleh dipakai kalau layanannya macet. Catat saja bahwa itu sementara, beri tanggal untuk membukanya lagi, dan pilih tambalan yang tidak mengubah data.') },
      { id: 'sesudah', title: 'Kapan ini benar-benar error', body:
        p('Jangan juga menganggap setiap layar berantakan sebagai urusan panjang teks. Kalau namanya tampil sebagai deretan simbol aneh, mungkin ada masalah penyandian huruf. Kalau nama yang muncul milik orang lain, tinggalkan tata letaknya dan perlakukan sebagai gangguan serius, karena data anggota bisa terlihat oleh yang tidak berhak.',
          'Untuk kasus nama panjang, sisakan satu hal setelah semuanya pulih. Simpan nama karangan yang kamu pakai untuk meniru kerusakan itu. Lain kali, kamu bisa menjalankannya sebelum petugas membuka layar, dan pertanyaan “ini error, ya?” kamu ajukan sendiri lebih dulu.') +
        p('Kabari juga petugas yang pertama melapor ketika perbaikannya sudah terpasang. Ia meluangkan waktu untuk memotret layar di tengah antrean, dan laporannya lebih jelas daripada kebanyakan tiket. Satu kalimat “sudah beres, terima kasih potretnya” membuat laporan berikutnya datang secepat yang ini. Kalau ia merasa laporannya hilang di grup, lain kali ia akan mengakalinya sendiri dengan catatan kertas, dan kamu tidak akan pernah tahu.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w41-03-rancangan-adalah-satu-contoh',
    title: 'Rancangan Adalah Satu Contoh, Layarmu untuk Semua Orang',
    excerpt: 'Meniru gambar sampai sempurna baru membuktikan satu keadaan. Pahami beda contoh dan aturan, lalu gali aturannya dari gambar yang kamu terima.',
    tags: ['Desain', 'Cara berpikir'],
    lead: 'Satu contoh yang benar terasa seperti bukti. Untuk layar yang dibuka ribuan orang, ia lebih mirip jawaban nomor satu dari ujian yang belum kamu baca seluruhnya.',
    sections: [
      { id: 'contoh', title: 'Contoh dan aturan', body:
        p('Kalau seseorang menulis 2, 4, 8, kamu mungkin menebak angka berikutnya 16. Bisa juga 14, kalau selisihnya bertambah dua setiap kali. Tiga angka itu cocok dengan lebih dari satu aturan, dan contohnya sendiri tidak bisa memberi tahu mana yang dimaksud.',
          'Gambar rancangan bekerja dengan cara yang sama. Nama tampil dalam satu baris. Apakah aturannya “nama selalu satu baris, potong sisanya” atau “nama ditampilkan utuh, kebetulan yang ini pendek”? Dari gambar, keduanya terlihat identik.',
          'Jadi ' + b('gambar rancangan adalah contoh, sedangkan kode adalah aturan.') + ' Saat menulis kode, kamu terpaksa memilih satu aturan dari beberapa yang cocok. Kalau tidak sadar sedang memilih, kamu akan mengira gambarnya yang menyuruh.') },
      { id: 'orang', title: 'Siapa lagi yang akan muncul di sini', body:
        p('Pertanyaan yang paling cepat membuka ruang di luar contoh adalah pertanyaan tentang orang. Bayangkan halaman profil pengemudi ojek yang dilihat penumpang sebelum dijemput.') +
        iceberg('Satu profil di gambar', 'Orang di bawah garis air sama nyatanya. Mereka hanya tidak ikut digambar.', 'Nama dua kata, foto terang, bintang 4,9',
          'Pengemudi yang namanya satu kata', 'Pengemudi baru yang belum punya penilaian', 'Foto lama yang gelap dan miring', 'Nama kendaraan yang panjang sekali', 'Penumpang yang memakai huruf besar di HP') +
        p('Perhatikan baris terakhir. Yang berubah di sana adalah pembacanya, sementara datanya tetap. Rentang sebuah layar datang dari dua sisi: isi yang ditampilkan dan keadaan orang yang melihatnya.') },
      { id: 'kenapa', title: 'Mengapa kecocokan terasa seperti kebenaran', body:
        p('Mencocokkan layar dengan gambar punya ujung yang jelas. Kamu bisa menaruh keduanya berdampingan dan menunjuk bagian yang meleset. Setiap perbaikan membuatnya semakin mirip, lalu ada saat ketika tidak ada lagi yang bisa dikerjakan. Rasanya tuntas.',
          'Mencocokkan layar dengan kenyataan tidak punya ujung seperti itu. Tidak ada gambar pembanding untuk pengemudi tanpa penilaian. Yang ada hanya pertanyaan: apakah penumpang masih mengerti apa yang ia lihat?',
          'Wajar kalau perhatianmu lari ke pekerjaan yang ukurannya jelas. Karena itu pertanyaan kedua perlu dijadwalkan dengan sengaja. Ia tidak akan datang dari rasa belum selesai.') +
        p('Ada cara sederhana untuk menandai batasnya. Saat layarmu sudah cocok dengan gambar, sebut keadaannya dengan lengkap: “sudah sesuai rancangan, untuk pengemudi dengan foto dan penilaian”. Keterangan di belakang koma itu membuatmu mendengar sendiri apa yang belum diperiksa.') },
      { id: 'lain', title: 'Penjahit dan satu ukuran badan', body:
        p('Penjahit yang menerima foto baju di majalah menghadapi hal serupa. Foto itu memperlihatkan baju pada satu tubuh, dengan satu pose dan satu pencahayaan. Penjahit tidak menyalin lebar bajunya. Ia mencari aturannya: bagian mana yang harus pas, bagian mana yang jatuh longgar, di mana kancing mengikuti dada.',
          'Dari aturan itu ia bisa membuat baju yang sama untuk badan yang berbeda. Kalau ia menyalin angka dari foto, bajunya hanya cocok untuk orang di majalah.',
          'Desainer pun sering memikirkan aturan saat menggambar. Hanya saja, yang ikut terkirim kepadamu biasanya hasil akhirnya. Aturannya masih tinggal di kepala, dan bisa kamu minta.') },
      { id: 'gali', title: 'Menggali aturan dari sebuah gambar', body:
        p('Untuk setiap bagian yang isinya bisa berganti, coba ubah contohnya menjadi kalimat aturan. Kalimat yang baik tetap berlaku ketika datanya diganti.') +
        table(['Yang tampak di gambar', 'Aturan yang perlu dipastikan'],
          ['Nama satu baris', 'Boleh dua baris? Setelah itu dipotong?'],
          ['Bintang 4,9', 'Kalau belum ada penilaian, tulis “Baru”?'],
          ['Foto bulat', 'Bagian mana yang dipotong kalau fotonya memanjang?'],
          ['Nomor polisi di kanan', 'Selalu utuh, walau nama kendaraannya panjang?']) +
        p('Baris yang bisa kamu isi sendiri dengan yakin, isi saja. Baris yang jawabannya mengubah pengalaman orang, tanyakan. Biasanya hanya tersisa dua atau tiga, dan sekali terjawab bisa dipakai lagi di layar lain.') +
        p('Aturan yang sudah terjawab layak ditulis sebagai kalimat, di tiket atau di samping gambarnya. Kalimat itu juga berguna untuk penguji, yang tidak bisa menebak apakah nama terpotong itu kerusakan atau memang keinginan kalian.') },
      { id: 'retak', title: 'Ketika satu contoh sudah cukup', body:
        p('Prinsip ini kehilangan tenaganya pada layar yang isinya tidak berganti. Poster acara, halaman sambutan, atau spanduk dengan teks tetap memang untuk ditiru persis. Contohnya adalah seluruh kenyataannya, setidaknya sampai teksnya diterjemahkan ke bahasa lain.',
          'Ada juga rancangan yang disertai catatan lengkap tentang perilaku setiap bagian. Di situ aturannya sudah ditulis dan tugasmu mengikutinya.',
          'Di luar keduanya, tahan sebentar rasa puas ketika layarmu sudah mirip gambar. Pertanyaan berikutnya selalu sama: mirip untuk siapa? Sebut tiga orang yang tidak ada di sana, lalu lihat apakah layarnya masih menyapa mereka dengan baik.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w41-04-nama-sepanjang-itu-jarang',
    title: 'Mitos: Nama Sepanjang Itu Jarang, Biarkan Saja',
    excerpt: 'Jarang per orang bisa berarti sering per layar. Hitung ulang kata “jarang” dengan contoh sederhana sebelum memutuskan membiarkan tampilan rusak.',
    tags: ['Tampilan', 'Pengguna'],
    lead: 'Buka daftar kontak di HP-mu dan gulir sebentar. Ada yang satu kata, ada yang bergelar, ada yang kamu simpan sebagai “Pak Budi Tukang AC Depan Masjid”.',
    sections: [
      { id: 'masuk-akal', title: 'Alasan mitos ini mudah dipercaya', body:
        p('Kata “jarang” terdengar seperti hasil pengamatan. Selama membangun layar, kamu melihat contoh yang itu-itu saja: nama rekan satu tim, nama uji buatan sendiri, nama dari gambar rancangan. Semuanya pendek, sebab kamu yang mengetiknya dan mengetik nama panjang itu merepotkan.',
          'Jadi pengamatannya benar, tempat mengamatinya yang keliru. Data uji mencerminkan kebiasaan orang yang membuatnya. Data pengguna mencerminkan orang tua yang memberi nama, adat keluarga, gelar pendidikan, dan kebiasaan kantor.',
          'Ada juga dorongan yang lebih manusiawi. Menyebut sesuatu langka membuatnya boleh ditunda, dan menunda terasa melegakan ketika tenggat sudah dekat.') },
      { id: 'hitung', title: 'Jarang per orang, sering per layar', body:
        p('Mari hitung dengan angka contoh. Anggap hanya 2 dari 100 orang punya nama yang merusak tampilan. Dua persen terdengar kecil. Sekarang bayangkan halaman daftar siswa yang memuat 20 nama sekaligus.',
          'Peluang satu nama aman adalah 98 persen. Peluang dua puluh nama aman semuanya adalah 0,98 dikalikan dirinya sendiri dua puluh kali, sekitar 67 persen. Artinya, kira-kira satu dari tiga halaman daftar akan memuat setidaknya satu baris yang rusak.') +
        table(['Yang dibuka', 'Peluang ada yang rusak'],
          ['Satu profil', '2 dari 100'], ['Daftar berisi 20 nama', 'Sekitar 33 dari 100'], ['Daftar berisi 50 nama', 'Sekitar 64 dari 100']) +
        p('Angka dua persen tadi hanya pengandaian, dan di sekolah atau daerahmu bisa jauh berbeda. Hitungan ini juga menganggap nama panjang tersebar acak. Pelajarannya tetap: seorang guru yang membuka banyak daftar setiap hari akan menganggap kerusakan itu biasa, walau pemilik nama panjangnya sedikit.') },
      { id: 'pemilik', title: 'Bagi pemiliknya, selalu', body:
        p('Ada sudut pandang yang tidak tampak di hitungan mana pun. Bagi siswa bernama lima kata, layar itu tidak rusak dua persen. Layar itu rusak setiap kali dibuka, dari hari pertama sampai ia lulus.',
          'Ia mungkin tidak melapor. Orang yang namanya sering terpotong biasanya sudah terbiasa sejak kecil, di kartu ujian, di tiket, di undangan. Jadi sepinya keluhan tidak bisa kamu baca sebagai tanda bahwa semuanya baik.') +
        dots('Seberapa keras tiap kerusakan terdengar', 'Gambaran dalam titik, untuk membandingkan, tanpa pengukuran.',
          ['Aplikasi tidak bisa dibuka', 5, 'Semua orang terkena, laporannya langsung masuk.'],
          ['Tombol bayar tertutup teks', 4, 'Orang butuh, jadi ia menelepon.'],
          ['Nama sendiri terpotong', 1, 'Pemiliknya mengangkat bahu, lalu lanjut.']) },
      { id: 'ganti', title: 'Ganti pertanyaannya', body:
        p('Pertanyaan “seberapa sering?” hanya separuh dari yang perlu dijawab. Pasangkan dengan ' + b('“apa akibatnya bagi yang mengalami?”') + ' dan ' + b('“berapa biaya mencegahnya?”')) +
        ul('Akibatnya kecil, misalnya jarak yang kurang enak dilihat: catat dan biarkan.',
          'Akibatnya sedang, misalnya nama tidak terbaca utuh: beri jalan untuk melihat versi lengkapnya.',
          'Akibatnya berat, misalnya nama salah tercetak di ijazah atau tertukar dengan siswa lain: perbaiki, walau hanya satu orang.') +
        p('Biaya pencegahannya juga sering lebih murah daripada yang dibayangkan. Mengizinkan teks turun baris sejak awal kerap hanya soal tidak mengunci tinggi kotaknya. Yang mahal adalah membongkarnya setelah sepuluh layar lain meniru kotak yang sama.') +
        p('Tiga pertanyaan ini juga mengubah cara tim berbicara. “Jarang kok” menutup pembahasan dengan satu kata. “Akibatnya apa, biayanya berapa?” membuka jalan untuk memutuskan bersama, termasuk memutuskan untuk tidak melakukan apa-apa.') },
      { id: 'cek', title: 'Periksa datanya, berhenti menebak', body:
        p('Kalau kamu punya akses yang sah ke datanya, pertanyaan tentang jarang bisa dijawab dalam beberapa menit. Kamu cukup meminta hitungannya, tanpa menampilkan nama siapa pun: berapa yang lebih dari 25 huruf, berapa yang tanpa spasi, berapa huruf yang terpanjang.') +
        quote('“Dari 1.200 siswa, 87 namanya lebih dari 25 huruf dan 41 hanya satu kata. Yang terpanjang 46 huruf.”') +
        p('Angka dalam kutipan itu contoh. Kalimat berbentuk seperti itu mengakhiri perdebatan yang tadinya hanya berisi dugaan. Kalau kamu tidak punya aksesnya, minta orang yang berwenang menjalankan hitungan tersebut.') +
        p('Perhatikan juga dari mana datanya berasal. Kalau aplikasinya baru dipakai satu sekolah, hitungan itu menggambarkan sekolah tersebut saja. Daerah lain bisa punya kebiasaan memberi nama yang berbeda. Hitung ulang ketika penggunanya bertambah.') },
      { id: 'benar', title: 'Saat “jarang” memang boleh jadi alasan', body:
        p('Mitos ini berisi sedikit kebenaran. Tidak ada tampilan yang indah untuk semua kemungkinan, dan mengejarnya bisa menghabiskan waktu yang lebih berguna di tempat lain. Nama 90 huruf boleh tampil canggung.',
          'Syaratnya dua. Pertama, kelangkaannya sudah diperiksa atau setidaknya diakui sebagai dugaan. Kedua, yang terjadi pada kasus langka itu hanya janggal, dan orangnya masih bisa membaca, menekan, serta menyelesaikan urusannya. Kalau dua syarat itu terpenuhi, tulis keputusannya di satu baris dan lanjutkan. Kamu membiarkannya dengan mata terbuka.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w41-05-tiga-isi-untuk-satu-layar',
    title: 'Tiga Isi untuk Menguji Satu Layar Sebelum Bilang Sesuai',
    excerpt: 'Ganti isi layar tiga kali: sangat sedikit, sangat panjang, dan huruf diperbesar. Ikuti contohnya pada tiket kereta, lengkap dengan cara membetulkannya.',
    tags: ['Tampilan', 'Pengujian'],
    lead: 'Kamu tidak butuh ratusan kasus uji untuk tahu apakah tata letakmu rapuh. Tiga isi yang dipilih dengan sengaja sudah cukup membuat hampir semua kotak yang terkunci mengaku.',
    sections: [
      { id: 'siap', title: 'Siapkan tiga isinya', body:
        p('Contoh pengerjaan kali ini adalah layar tiket kereta: nama penumpang, stasiun asal dan tujuan, nomor kursi, dan foto kecil di pojok. Rancangannya memakai Rani Putri, Solo ke Tegal, kursi 4A.') +
        table(['Isi', 'Data yang dimasukkan', 'Yang diuji'],
          ['Sangat sedikit', '“Sri”, tanpa foto, tanpa nomor kursi', 'Ruang kosong dan pengganti'],
          ['Sangat panjang', '“Maria Magdalena Kusumaningtyas Wijayanti”, stasiun bernama panjang', 'Luapan dan tabrakan'],
          ['Huruf besar', 'Data dari rancangan, huruf HP diperbesar', 'Ukuran yang dikunci']) +
        p('Tiga isi ini menekan dari arah berbeda. Yang pertama mengosongkan, yang kedua mendesak ke samping, yang ketiga membuat semuanya tumbuh sekaligus, termasuk label yang kamu kira aman.') },
      { id: 'langkah', title: 'Langkah pengerjaannya', body:
        ol('Pasang isi sangat panjang lebih dulu. Ini yang paling sering membongkar masalah, jadi jangan ditaruh di akhir.',
          'Buka di lebar layar HP kecil, misalnya 360 titik. Layar lebar menyembunyikan banyak hal.',
          'Potret layarnya tanpa memperbaiki apa pun. Kalau langsung membetulkan, kamu kehilangan bukti dan perbandingan.',
          'Ulangi dengan isi sangat sedikit, lalu dengan huruf diperbesar.',
          'Letakkan ketiga potret berdampingan dengan gambar rancangan.',
          'Lingkari tiga hal saja: teks bertabrakan, teks terpotong, dan tombol yang tidak bisa ditekan.') +
        p('Memperbesar huruf bisa dilakukan lewat pengaturan tampilan di HP. Di peramban, coba perbesar sampai 200 persen. Pedoman aksesibilitas web memakai angka itu sebagai patokan: teks harus tetap bisa dipakai saat dibesarkan dua kali lipat.') +
        p('Beri nama yang jelas pada setiap potret, misalnya tiket-panjang-sebelum dan tiket-panjang-sesudah. Kedengarannya sepele, tetapi dua hari kemudian kamu akan menatap tiga gambar yang mirip dan lupa mana yang sudah dibetulkan. Kalau ketiga isi bisa disimpan sebagai data contoh di proyekmu, lakukan sekarang, supaya layar berikutnya tidak perlu mengetiknya dari awal.') },
      { id: 'hasil', title: 'Membaca hasilnya', body:
        p('Pada layar tiket tadi, misalkan inilah yang kamu temukan:') +
        vs('Tiket kereta setelah tiga percobaan', 'Yang terpotret', 'Artinya',
          ['“Sri” tampil, di bawahnya baris kosong', 'Label kursi muncul tanpa isi'],
          ['Nama menimpa jam berangkat', 'Tinggi bagian nama dikunci'],
          ['Stasiun tujuan hilang di tengah', 'Kolom kanan kalah lebar dari kolom kiri'],
          ['Tombol kode QR turun keluar kartu', 'Tinggi kartu dikunci']) +
        p('Pisahkan yang bisa langsung kamu betulkan dari yang butuh keputusan. Kotak yang terkunci adalah urusanmu. Teks untuk kursi yang belum dipilih, dan stasiun mana yang boleh disingkat, perlu jawaban desainer.') },
      { id: 'betul', title: 'Perbaikan yang sering cukup', body:
        p('Di web, empat perubahan kecil menyelesaikan sebagian besar temuan:') +
        ul('Ganti ' + c('height') + ' yang terkunci menjadi ' + c('min-height') + ', supaya kotaknya bisa tumbuh.',
          'Tambahkan ' + c('min-width: 0') + ' pada anak dari wadah flex yang menolak menyempit.',
          'Pakai ' + c('overflow-wrap: anywhere') + ' untuk teks tanpa spasi, seperti alamat surel yang panjang.',
          'Kalau harus dipotong, pakai titik tiga dan sediakan tempat untuk membaca versi utuhnya.') +
        p('Di aplikasi HP namanya berbeda, gagasannya sama: biarkan isi menentukan tinggi, tentukan siapa yang boleh menyempit, dan pakai satuan huruf yang mengikuti pengaturan pengguna.',
          'Setelah membetulkan, jalankan ketiga isi itu lagi. Perbaikan untuk nama panjang kadang merusak nama pendek, misalnya kartu yang kini terlihat kosong melompong.') },
      { id: 'kirim', title: 'Kirim hari itu juga', body:
        p('Potret yang disimpan sendiri tidak mengubah apa-apa. Kirimkan selagi rancangannya masih segar di kepala desainer:') +
        quote('“Tiketnya sudah jadi. Ini tiga potret: nama satu kata, nama panjang, dan huruf besar. Tinggi kartunya sudah kubetulkan. Dua yang butuh jawabanmu: teks untuk kursi yang belum dipilih, dan apakah nama stasiun boleh disingkat.”') +
        checks('Sebelum bilang layarnya sesuai rancangan',
          'Isi sangat panjang sudah dicoba di layar 360 titik.',
          'Isi sangat sedikit tidak meninggalkan label tanpa jawaban.',
          'Huruf diperbesar dan semua tombol masih bisa ditekan.',
          'Ketiga potret tersimpan berdampingan.',
          'Pertanyaan untuk desainer sudah terkirim, dua atau tiga saja.') },
      { id: 'batas', title: 'Yang tidak tertangkap', body:
        p('Tiga isi ini tidak memeriksa semuanya. Keadaan sedang dimuat, gagal dimuat, tulisan dari kanan ke kiri, dan daftar berisi ribuan baris butuh percobaan sendiri. Anggap ini saringan pertama: murah, bisa diulang, dan cukup kasar untuk menangkap kerusakan yang paling sering dikeluhkan.',
          'Untuk layar dengan teks yang tidak pernah berubah, cukup percobaan ketiga. Orang tetap bisa memperbesar huruf di sana.') +
        p('Berapa lama semuanya? Untuk layar pertama mungkin setengah jam, karena kamu masih menyiapkan isinya. Layar berikutnya jauh lebih cepat. Kalau kamu hanya sempat menjalankan satu, pilih isi yang sangat panjang di layar 360 titik. Itu satu percobaan dengan peluang terbesar menemukan sesuatu.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w41-06-pernahkah-namamu-merusak-layar',
    title: 'Pernahkah Namamu Tidak Diterima oleh Sebuah Formulir?',
    excerpt: 'Nama terpotong, kolom nama belakang yang wajib, tanda titik sebagai pengisi. Tinjau pengalamanmu dari dua sisi: sebagai pengguna dan sebagai pembuatnya.',
    tags: ['Pengguna', 'Formulir'],
    lead: '“Nama belakang wajib diisi.” Orang yang hanya punya satu nama membaca kalimat itu sebagai pemberitahuan bahwa ia belum lengkap. Coba ingat, pernahkah kamu berada di salah satu sisinya?',
    sections: [
      { id: 'sisi-pengguna', title: 'Pertanyaan pertama: apa yang kamu akali?', body:
        p('Ingat satu saat ketika sebuah layar tidak menerima datamu apa adanya. Bisa nama, alamat di gang tanpa nomor, atau nomor telepon dengan format berbeda. Apa yang kamu ketik supaya bisa lanjut?') +
        table(['Kalau kamu…', 'Yang diajarkan formulir itu'],
          ['Mengisi nama dua kali', 'Sistem lebih percaya bentuk daripada kenyataan'],
          ['Mengisi tanda titik', 'Kolom wajib bisa dilewati dengan data palsu'],
          ['Menyingkat nama tengah', 'Kamu yang menyesuaikan diri dengan kotak'],
          ['Meninggalkan formulirnya', 'Ada orang yang tidak pernah tercatat gagal']) +
        p('Baris terakhir paling sulit terlihat oleh pembuatnya. Orang yang pergi tidak meninggalkan pesan. Kalau kamu pernah melakukannya, kamu tahu persis betapa sunyinya kegagalan jenis ini.') },
      { id: 'akibat', title: 'Pertanyaan kedua: ke mana akalan itu pergi?', body:
        p('Akalan di formulir jarang berhenti di layar pertama. Nama yang diisi dua kali akan tercetak dua kali di kartu. Tanda titik ikut terbaca dalam surel sambutan: “Halo, Sri .” Nama yang disingkat bisa menimbulkan pertanyaan di loket, ketika petugas mencocokkannya dengan kartu identitas.',
          'Telusuri contohmu sejauh yang kamu ingat. Siapa yang akhirnya membereskan? Kalau jawabannya petugas loket, layanan pelanggan, atau dirimu sendiri di antrean, berarti biaya kolom yang kaku itu dibayar oleh orang yang tidak ikut merancangnya.') },
      { id: 'sisi-pembuat', title: 'Pertanyaan ketiga: aturan apa yang pernah kamu pasang?', body:
        p('Sekarang pindah kursi. Pernahkah kamu membuat formulir dengan nama depan dan nama belakang terpisah, batas minimal tiga huruf, atau larangan tanda petik? Tulis satu aturan yang masih kamu ingat, lalu jawab: dari mana asalnya?') +
        ul(b('“Dari formulir lain yang kutiru.”') + ' Ini jawaban yang sangat umum. Banyak pola formulir berasal dari tempat yang orangnya hampir selalu punya nama keluarga.',
          b('“Supaya datanya rapi.”') + ' Tanyakan rapi untuk siapa. Data yang seragam bentuknya bisa penuh dengan isian karangan.',
          b('“Sistem tujuan yang mewajibkan.”') + ' Alasan ini kuat, misalnya untuk tiket penerbangan. Pemesannya tetap perlu diberi tahu cara mengisi kalau namanya satu kata.',
          b('“Tidak tahu, sudah begitu sejak dulu.”') + ' Aturannya layak dibuka lagi. Mungkin tidak ada lagi yang membutuhkannya.') +
        p('Coba juga pertanyaan lanjutannya: apa yang akan rusak kalau aturan itu dicabut besok? Kalau kamu bisa menyebut satu proses nyata, aturannya punya alasan. Kalau jawabannya hanya “rasanya aneh kalau tidak ada”, kamu mungkin sedang menjaga kebiasaan yang pemiliknya sudah lama pergi.') },
      { id: 'peta', title: 'Letakkan pengalamanmu di peta', body:
        quad('Akibat formulir yang kaku', 'Mulai dari kotak yang disorot: orangnya terhalang dan tidak ada yang tahu.',
          ['Ada yang melapor', 'Tidak ada yang melapor'], ['Orangnya terhalang', 'Hanya terlihat janggal'],
          [['Cepat ketahuan', 'Loket menelepon hari itu juga'], ['Paling mahal', 'Orangnya menyerah dan pergi'], ['Masuk catatan', 'Nama pecah di kartu'], ['Dibiarkan', 'Jarak kurang rapi']], 1) +
        p('Contohmu sebagai pengguna masuk kotak mana? Contohmu sebagai pembuat? Kebanyakan orang mengingat kotak kiri atas dan lupa bahwa kotak kanan atas juga terisi, sebab memang tidak ada yang melaporkannya.') },
      { id: 'dibetulkan', title: 'Pertanyaan keempat: apakah pernah dibetulkan?', body:
        p('Kalau pernah, cari tahu pemicunya. Sering kali perubahan terjadi setelah satu orang yang tepat ikut mengalaminya, misalnya atasan yang namanya satu kata. Itu pengingat bahwa masalah ini baru terasa nyata ketika punya wajah.',
          'Kalau belum pernah, tanyakan apakah pembuatnya tahu. Laporan singkat dengan potret layar bisa berguna: apa yang kamu isi, apa yang ditolak, dan bagaimana kamu melewatinya. Sebagai orang yang juga membuat aplikasi, kamu tahu betapa berharganya laporan yang sejelas itu.') +
        p('Jangan lupa kemungkinan ketiga: sudah dibetulkan di satu tempat, lalu muncul lagi di tempat lain. Formulir pendaftaran menerima satu nama, tetapi formulir perubahan data masih menuntut dua. Orang yang sama akhirnya terhalang di pintu kedua. Kalau ini yang kamu temukan, catat semua layar yang meminta nama, sebab perbaikannya baru selesai ketika semuanya sepakat.') },
      { id: 'langkah', title: 'Satu langkah untuk hari ini', body:
        p('Buka satu formulir yang pernah kamu buat, atau yang kamu pakai setiap hari di tempat kerja. Coba daftarkan orang rekaan bernama “Sri”, di lingkungan percobaan, tanpa mengakali apa pun.',
          'Kalau ia diterima, lihat bagaimana namanya tampil di halaman berikutnya. Kalau ia ditolak, baca pesan penolakannya dengan suara keras, seolah kamu mengatakannya langsung kepada orangnya di depan meja. Kalimat yang terasa tidak pantas diucapkan biasanya menunjukkan aturan yang perlu diubah.',
          'Perubahannya bisa sangat kecil. Satu kolom “Nama lengkap” sering cukup untuk menggantikan dua kolom yang memaksa. Kalau sistem lain memang menuntut dua bagian, simpan pemisahan itu di belakang layar dan jelaskan kepada orangnya hanya bila ia perlu memilih.') },
    ],
  },
];
