import { p, ul, ol, b, quote, pre, c, table, vs, checks, story, iceberg, quad, receipt, range, screens, fig, node, arr, row, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w18-25-ukur-dampak-dulu',
    title: 'Ukur Dampaknya Dulu, Penyebabnya Menyusul',
    excerpt: 'Dugaan penyebab selalu terasa mendesak. Padahal beberapa angka tentang siapa yang kena dan apa yang masih jalan bisa menolong orang lebih cepat.',
    tags: ['Insiden', 'Prioritas'],
    lead: '“Aku rasa aku tahu penyebabnya” adalah kalimat yang paling sulit ditahan saat sistem bermasalah. Tahan sebentar, karena ada pertanyaan yang jawabannya menentukan semua langkah sesudahnya.',
    sections: [
      { id: 'kasir', title: 'Kasir berhenti, dugaan bermunculan', body:
        p('Sore hari, pembayaran QR di jaringan minimarket mulai bermasalah. Pembeli memindai, saldonya terpotong, tetapi layar kasir tetap menunggu. Antrean memanjang di belakang orang yang memegang sebotol minyak goreng.',
          'Seorang rekanmu sudah membuka editor. Pagi tadi ada perubahan di bagian penerima notifikasi pembayaran, dan ia yakin itu biangnya. Mungkin ia benar.',
          'Walaupun benar, ada yang belum bisa dijawab siapa pun: ini terjadi di satu toko atau di semua toko? Uangnya hilang atau hanya terlambat tercatat? Apa yang harus dilakukan kasir terhadap orang di depannya, sekarang?') },
      { id: 'tindakan', title: 'Dampak menentukan besarnya tindakan', body:
        p('Penyebab memberi tahu apa yang harus diperbaiki. Dampak memberi tahu seberapa cepat, seberapa besar, dan siapa yang harus ikut. Keduanya perlu, dan urutannya berpengaruh karena jam terus berjalan.') +
        quad('Ukuran masalah mengubah langkah', 'Penyebabnya bisa sama persis di keempat kotak. Tindakannya berbeda jauh.',
          ['Sedikit orang', 'Banyak orang'], ['Tidak ada jalan lain', 'Masih ada jalan lain'],
          [['Bantu langsung', 'Hubungi tokonya, selesaikan satu per satu'], ['Kerahkan tim', 'Tolong orang dulu, kabari semua toko'],
           ['Antrean kerja', 'Perbaiki dengan tenang'], ['Arahkan ke jalan lain', 'Umumkan, lalu cari penyebab']], 1) +
        p('Tanpa ukuran, tim akan memilih kotaknya berdasarkan perasaan. Orang yang baru dimarahi pelanggan akan mengira semuanya terbakar. Orang yang mencoba sendiri dan berhasil akan mengira tidak ada apa-apa.') },
      { id: 'angka', title: 'Angka yang kamu cari', body:
        p('Kamu tidak memerlukan laporan lengkap. Beberapa menit di catatan transaksi biasanya cukup untuk mengisi empat hal berikut. Angkanya contoh.') +
        table(['Yang dicari', 'Contoh jawaban', 'Akibatnya'],
          ['Berapa yang kena', '± 60 transaksi', 'Terlalu banyak untuk diurus satu per satu'],
          ['Di mana', '14 toko, semua memakai kasir versi baru', 'Toko lain tidak perlu berhenti'],
          ['Sejak kapan', 'Sekitar 15.20', 'Transaksi sebelumnya aman'],
          ['Yang masih jalan', 'Uang masuk dan tercatat di penyedia pembayaran', 'Kasir punya cara memeriksa']) +
        p('Baris terakhir paling mudah dilupakan dan sering paling berharga. Kalau pembayaran sebenarnya tercatat di sisi penyedia, kasir bisa mencocokkannya lewat halaman penyedia, lalu melepas pembeli dengan nota tulis. Antrean bergerak, walaupun kodenya masih rusak.') },
      { id: 'tolong', title: 'Pertolongan datang sebelum perbaikan', body:
        p('Di sinilah pengukuran membayar dirinya. Kamu bisa mengirim satu instruksi ke empat belas toko itu:') +
        quote('“Kalau layar kasir diam setelah pembeli membayar QR, cek mutasi di aplikasi penyedia. Kalau sudah masuk, beri nota tulis dan persilakan pembeli pulang. Jangan minta pembeli membayar ulang.”') +
        p('Instruksi itu tidak menyebut penyebab, karena memang belum diketahui. Ia hanya memakai hal yang sudah terbukti: uangnya masuk. Rekanmu tetap boleh mengejar dugaannya, dan sekarang ia bekerja tanpa antrean yang membesar di belakang punggungnya.',
          'Bandingkan dengan urutan sebaliknya. Ia langsung mengubah kode, dugaannya setengah benar, lalu perbaikannya butuh dua putaran. Selama itu, kasir terus menebak-nebak dan sebagian pembeli membayar dua kali.') },
      { id: 'kasar', title: 'Cukup kasar, asal ditulis kasar', body:
        p('Ada godaan untuk menghitung sampai tepat. Lawan godaan itu. Keputusan yang akan kamu ambil sama saja untuk 58 atau 64 transaksi. Yang mengubah keputusan adalah perbedaan antara tiga, enam puluh, dan enam ribu.',
          'Tulis angkanya dengan tanda bahwa itu perkiraan dan sebutkan dari mana asalnya: “± 60, dari catatan kasir sejak 15.00, belum termasuk toko yang offline.” Orang yang membacanya nanti tahu seberapa jauh angka itu bisa dipercaya, dan siapa pun bisa memperbaruinya.',
          'Batasi waktunya juga. Kalau dalam sepuluh menit angkanya belum keluar, itu temuan tersendiri: catatanmu belum cukup untuk menjawab pertanyaan sepenting ini. Pakai perkiraan dari laporan toko, lanjutkan, dan simpan kekurangan itu untuk dibereskan setelahnya.') },
      { id: 'ulang', title: 'Hitung lagi setelah bertindak', body:
        p('Satu hitungan hanya memotret satu saat. Lima belas menit setelah instruksi dikirim ke toko, ulangi pencarian yang sama. Kalau jumlahnya naik dan muncul toko yang tadinya sehat, batas yang kamu gambar sudah tidak berlaku dan daftar penerima kabar harus ditambah.',
          'Simpan juga cara menghitungnya. Tempel kuerinya di grup supaya orang lain bisa menjalankannya dengan cara yang sama. Dua orang yang menghitung dengan definisi berbeda akan menghasilkan dua angka, dan perdebatan tentang angka mana yang benar bisa menghabiskan waktu yang seharusnya dipakai menolong kasir.') },
      { id: 'kecuali', title: 'Kapan boleh langsung bertindak', body:
        p('Kalau rilis baru saja keluar lima menit lalu, kegagalan muncul tepat setelahnya, dan kamu punya cara mundur yang sudah teruji, mundurlah sekarang. Menghitung bisa dilakukan sambil menunggu versi lama kembali.',
          'Demikian pula ketika kerusakannya masih terus bertambah dan sulit dibalik, misalnya data pelanggan tertimpa setiap detik. Hentikan dulu alirannya, baru ukur seberapa jauh ia sudah berjalan. Di luar keadaan seperti itu, beberapa menit menghitung hampir selalu lebih murah daripada memperbaiki hal yang salah dengan penuh percaya diri.') }
    ]
  },
  {
    no: 26, kind: 'Situasi', slug: 'w18-26-jari-sudah-di-papan-ketik',
    title: 'Jarimu Sudah di Papan Ketik, Lalu Ada yang Bertanya “Berapa?”',
    excerpt: 'Kamu yakin tahu penyebabnya dan ingin segera memperbaiki. Lalu seseorang meminta angka. Begini cara menjalani menit yang terasa terbuang itu.',
    tags: ['Insiden', 'Debugging'],
    lead: 'Rasanya seperti diminta menghitung ember sementara dapur berasap. Kamu tahu kerannya di mana, dan orang ini malah bertanya berapa ruangan yang kena.',
    sections: [
      { id: 'momen', title: 'Menit yang membuatmu gemas', body:
        p('Penumpang bus antarkota tidak bisa membuka e-tiketnya. Petugas di terminal menelepon karena keberangkatan pukul tujuh sudah dekat. Kamu ingat betul: kemarin seseorang mengganti cara menyimpan berkas tiket. Potongannya langsung cocok di kepalamu.',
          'Jarimu sudah membuka berkasnya. Lalu masuk pertanyaan dari orang yang mengatur: “Tahan dulu. Berapa penumpang yang kena, dan bus jam berapa saja?”',
          'Kesalmu wajar. Kamu punya jawaban, dan jawaban itu disuruh menunggu. Sebelum membalas dengan ketus, ada baiknya melihat apa yang terjadi di kepalamu sendiri.') },
      { id: 'yakin', title: 'Dari mana rasa yakin itu datang', body:
        p('Dugaanmu lahir dari kejadian terakhir yang kamu ingat. Perubahan kemarin masih segar, jadi ia muncul lebih dulu. Itu petunjuk yang layak dicatat, tetapi belum menjadi bukti.') +
        iceberg('Isi kepala saat berkata “aku tahu”', 'Bagian yang di bawah air bisa diperiksa dalam beberapa menit.', 'Pasti gara-gara perubahan kemarin',
          'Belum dicek: apakah tiket yang dibeli minggu lalu juga gagal', 'Belum dicek: apakah gagalnya mulai kemarin atau pagi ini', 'Belum dicek: apakah kode pesanan masih bisa dicari', 'Belum dicek: ada perubahan lain yang tidak kamu ketahui') +
        p('Pertanyaan “berapa dan yang mana” ternyata menguji dugaanmu juga. Kalau kegagalan baru mulai pukul 05.30 padahal perubahannya kemarin siang, ceritamu punya lubang. Lebih baik lubang itu ditemukan sekarang daripada setelah kamu mengirim perbaikan.') },
      { id: 'sepuluh', title: 'Sepuluh menit yang kamu jalani', body:
        story('Menghitung sambil menahan diri', 'Jam dan angka di sini contoh.',
          { at: '06.12', title: 'Tulis dugaanmu', text: 'Satu baris di catatan. Sekarang ia aman, tidak akan hilang.' },
          { at: '06.13', title: 'Cari batasnya', text: 'Hitung kegagalan per jam dan per rute.' },
          { at: '06.17', title: 'Angka muncul', text: '± 90 penumpang, empat bus pagi, mulai 05.30.', tag: 'lebih sempit', mood: 'up' },
          { at: '06.19', title: 'Cek yang masih sehat', text: 'Daftar penumpang per bus masih bisa dibuka petugas.', tag: 'jalan keluar', mood: 'up' },
          { at: '06.21', title: 'Terminal dikabari', text: 'Naik dengan nama dan KTP, tanpa e-tiket.' },
          { at: '06.22', title: 'Kembali ke kode', text: 'Dugaanmu dibuka lagi, kini dengan jam mulai yang jelas.' }) +
        p('Dalam contoh ini, penumpang bisa naik bus pada pukul 06.21. Kalau kamu langsung memperbaiki, secepat-cepatnya mereka tertolong setelah perbaikan ditulis, diperiksa, dan dirilis.') },
      { id: 'balas', title: 'Kalimat yang bisa kamu pakai', body:
        p('Menahan diri lebih mudah kalau dugaanmu tetap dihargai. Coba balas begini:') +
        quote('“Dugaanku perubahan penyimpanan tiket kemarin, sudah kucatat. Kuhitung dulu yang kena, lima menit.”') +
        p('Kalau kamu yang bertanya, bantu rekanmu dengan cara yang sama. “Tahan dulu” saja terdengar seperti membungkam. Tambahkan alasannya: “Aku perlu tahu bus mana supaya bisa menelepon terminal yang benar.” Orang jauh lebih rela menunggu ketika ia tahu angkanya akan dipakai untuk apa.') },
      { id: 'keliru', title: 'Kalau dugaanmu ternyata keliru', body:
        p('Misalkan hitungannya membantah ceritamu. Tiket yang dibeli dua minggu lalu, jauh sebelum perubahan kemarin, juga gagal dibuka. Rasanya tidak enak, terutama setelah kamu mengucapkan “aku tahu” di depan semua orang.',
          'Katakan saja: “Dugaanku gugur, tiket lama juga kena.” Kalimat pendek itu menyelamatkan rekan-rekanmu dari jalan buntu yang sama. Dugaan yang gugur dengan bukti adalah kemajuan, karena satu kemungkinan sudah dicoret dan tidak perlu diperiksa dua kali.',
          'Sebaliknya, kalau angkanya cocok, kamu kembali ke kode dengan bekal lebih banyak: jam mulai yang jelas, daftar bus yang kena, dan satu contoh tiket gagal untuk dicoba berulang. Perbaikan yang kamu tulis sesudahnya bisa diuji dengan tiket itu, sebelum dilepas ke semua penumpang.',
          'Dalam dua kemungkinan itu, lima menit tadi tidak hilang. Yang hilang hanya kesempatan untuk terlihat paling cepat.') },
      { id: 'dua', title: 'Kalau orangnya cukup, kerjakan berdampingan', body:
        p('Tahan dulu tidak selalu berarti semua orang berhenti. Bila ada dua orang yang memahami sistem, satu menghitung dan satu memeriksa dugaan, dengan batas yang jelas: membaca boleh, mengubah belum. Orang yang memeriksa dugaan cukup mencari bukti yang mendukung atau membantahnya.',
          'Yang perlu dihindari adalah perbaikan yang berangkat sebelum ukurannya diketahui. Perubahan di server mengaburkan hitungan. Kalau kegagalan mendadak turun pada 06.18, kamu tidak lagi tahu apakah itu karena tindakanmu, karena bus sudah berangkat, atau karena orang berhenti mencoba.',
          'Kalau hanya ada kamu seorang, pakai pengatur waktu di HP. Lima menit untuk menghitung, lalu buka kodenya tanpa rasa bersalah. Batas waktu membuat kedua pekerjaan itu terasa mungkin, dan rasa gemasmu punya tanggal kedaluwarsa.') }
    ]
  },
  {
    no: 27, kind: 'Konsep', slug: 'w18-27-bagian-yang-masih-sehat',
    title: 'Hitung Juga Bagian yang Masih Sehat',
    excerpt: 'Daftar kerusakan menunjukkan apa yang hilang. Daftar yang masih bekerja menunjukkan apa yang bisa dipakai untuk menolong orang sekarang juga.',
    tags: ['Insiden', 'Solusi Sementara'],
    lead: 'Rumah gelap karena satu sekring turun. Orang yang tenang akan mencari stopkontak yang masih menyala, lalu memindahkan kulkas ke sana. Sistem yang rusak bisa dibaca dengan cara yang sama.',
    sections: [
      { id: 'rantai', title: 'Kegagalan jarang memutus semuanya', body:
        p('Sebuah fitur terlihat seperti satu benda dari layar pengguna. Di baliknya ada rantai: menerima masukan, menyimpan, menghitung, mengirim kabar, menampilkan hasil. Ketika pengguna berkata “tidak bisa”, biasanya satu mata rantai yang putus.',
          'Ambil sistem absensi karyawan. Pegawai menempelkan kartu, mesin berbunyi, tetapi namanya tidak muncul di layar kepala regu. Laporan yang masuk ke tim: “Absen mati.”') +
        fig('Di mana sebenarnya putusnya', 'Tiga dari empat mata rantai masih sehat dalam contoh ini.',
          row(node('Mesin kartu', 'mencatat ketukan'), arr(), node('Penyimpanan', 'jam masuk tersimpan'), arr('putus'), node('Layar regu', 'kosong', true), arr(), node('Rekap gaji', 'membaca simpanan'))) +
        p('Dengan gambar itu, “absen mati” berubah menjadi “layar kepala regu kosong, data absen aman”. Pegawai tetap bisa menempelkan kartu. Tidak ada yang perlu ditulis ulang di kertas, dan gaji tidak terancam.') },
      { id: 'kenapa', title: 'Kenapa daftar sehat begitu berguna', body:
        p('Ada tiga keuntungan yang datang dari satu daftar pendek.') +
        ol(b('Ia membuka jalan darurat.') + ' Jalan sementara harus dibangun dari sesuatu, dan bahan yang tersedia hanyalah bagian yang masih bekerja.',
          b('Ia menyempitkan pencarian.') + ' Kalau penyimpanan benar, kamu tidak perlu membongkar mesin kartu. Batas antara sehat dan sakit menunjuk ke tempat putusnya.',
          b('Ia menenangkan dengan jujur.') + ' Kepala regu yang mendengar “data absen aman, layarnya saja yang kosong” akan berhenti menyuruh orang mengantre dua kali.') +
        p('Keuntungan ketiga sering diremehkan. Kabar buruk tanpa batas membuat orang membayangkan yang terburuk. Kabar buruk dengan batas membuat orang bisa merencanakan.') },
      { id: 'bukti', title: 'Sehat harus dibuktikan', body:
        p('Prinsip ini berbahaya kalau dipakai dengan asal. “Kayaknya datanya aman” adalah harapan. Sebelum menyuruh orang bersandar pada suatu bagian, periksa satu contoh sungguhan sampai ujung.') +
        vs('Dari harapan ke bukti', 'Terdengar sehat', 'Terbukti sehat',
          ['Mesinnya masih bunyi', 'Ketukan 07.02 ada di penyimpanan'],
          ['Tidak ada pesan error', 'Jumlah data sama dengan jumlah orang'],
          ['Biasanya jalan', 'Dicek barusan, oleh seseorang yang disebut'],
          ['Kemarin rekapnya benar', 'Rekap hari ini dihitung ulang untuk satu regu']) +
        p('Kesalahan di sini mahal, sebab kamu mengalihkan beban ke bagian itu. Kalau ternyata ia ikut sakit, jalan daruratmu menjadi gangguan kedua.') },
      { id: 'cari', title: 'Cara menemukan batasnya', body:
        p('Mulailah dari tujuan pengguna, lalu berjalan mundur. Kepala regu ingin melihat siapa yang sudah hadir. Dari mana layar itu mengambil daftarnya? Dari penyimpanan. Apakah penyimpanan berisi data pagi ini? Buka dan lihat. Begitu kamu bertemu langkah yang benar, kamu berdiri tepat di perbatasan.',
          'Periksa juga ke samping. Bagian lain yang memakai sumber yang sama bisa menjadi pembanding murah. Rekap gaji membaca penyimpanan yang sama dengan layar regu, jadi kalau rekapnya terisi, sumbernya hidup dan layarnya yang bermasalah.',
          'Terakhir, tanyakan apakah ada kelompok yang tidak mengeluh. Kalau gudang malam bisa melihat daftarnya dan kantor pusat tidak, bandingkan kedua tempat itu: jaringan, versi layar, hak akses. Orang yang tidak mengeluh jarang ditanya, padahal mereka membawa separuh petunjuk.') },
      { id: 'lain', title: 'Prinsip yang sama di luar komputer', body:
        p('Ketika jembatan utama sebuah kota ditutup, petugas lalu lintas tidak memulai dengan membongkar beton. Mereka memetakan jalan mana yang masih bisa dilewati, kendaraan seberat apa yang boleh masuk, dan jam berapa jalan itu sanggup menampung. Insinyur memeriksa jembatannya di waktu yang sama, dan warga sudah bisa berangkat kerja.',
          'Perhatikan bahwa jalan alternatif punya kapasitas. Jalan kampung yang tiba-tiba dilewati semua truk akan ikut rusak. Begitu juga sistemmu: kalau semua orang diarahkan ke formulir manual, orang yang membaca formulir itu menjadi titik macet yang baru.') },
      { id: 'patah', title: 'Kapan bagian sehat pun jangan dipakai', body:
        ul('Ketika kerusakannya soal keamanan. Bagian yang tampak normal bisa saja sudah dimasuki orang. Di sini kehati-hatian menang atas kelancaran.',
          'Ketika bagian sehat terus memberi makan bagian yang rusak, misalnya pesanan baru yang masuk ke antrean yang tidak pernah diproses. Kadang pintu depannya perlu ditutup dulu.',
          'Ketika jalan darurat menghasilkan data yang tidak bisa disatukan kembali. Catatan kertas boleh, asal kolomnya cukup untuk dimasukkan nanti.') +
        p('Di luar itu, biasakan setiap laporan keadaan punya dua kolom: yang rusak dan yang masih sehat. Kalau kolom kedua kosong, kemungkinan besar belum ada yang memeriksanya. Sistem yang benar-benar mati dari ujung ke ujung itu jarang, dan saat itu pun biasanya masih ada telepon, kertas, dan seseorang yang tahu cara lama mengerjakannya.') }
    ]
  },
  {
    no: 28, kind: 'Mitos', slug: 'w18-28-menghitung-buang-waktu',
    title: 'Mitos: Menghitung Dampak Cuma Membuang Waktu',
    excerpt: 'Langsung membuka kode terlihat lebih rajin. Tetapi tanpa ukuran, tim mudah panik untuk hal kecil dan santai di tengah masalah yang besar.',
    tags: ['Insiden', 'Prioritas'],
    lead: 'Orang yang membuka kode terlihat bekerja. Orang yang membuka tabel dan menghitung terlihat seperti sedang menunda. Penampilan inilah yang membuat mitosnya awet.',
    sections: [
      { id: 'terlihat', title: 'Bekerja yang kelihatan bekerja', body:
        p('Saat gangguan, semua orang merasa diawasi. Pimpinan bertanya kemajuan, pelanggan menunggu, dan rasa bersalah mendorongmu ke tindakan yang paling mudah dikenali sebagai usaha. Mengetik kode memenuhi syarat itu. Menulis kueri untuk menghitung baris tidak.',
          'Ada alasan lain yang lebih sehat. Banyak dari kita pernah menemukan penyebab dalam dua menit pertama, memperbaikinya, dan selesai. Pengalaman itu nyata. Hanya saja kita jarang mengingat kebalikannya: gangguan yang dikejar berjam-jam dari arah yang salah karena tidak ada yang sempat bertanya seberapa luas.') },
      { id: 'dua', title: 'Dua kesalahan yang berlawanan', body:
        p('Pikirkan aplikasi pembayaran tagihan air. Seorang pelanggan melapor tagihannya muncul dua kali lipat. Tanpa menghitung, timmu bisa jatuh ke salah satu dari dua lubang.',
          b('Terlalu besar.') + ' Lima orang dipanggil dari rumah, pembayaran ditutup untuk seluruh kota, dan setelah dua jam ternyata satu petugas salah mengetik angka meteran untuk satu rumah.',
          b('Terlalu kecil.') + ' Laporan itu dijawab “akan kami koreksi”, lalu semua kembali bekerja. Malamnya diketahui bahwa satu wilayah penuh menerima tagihan ganda, dan sebagian sudah membayarnya.',
          'Laporan pembukanya sama persis. Yang membedakan kedua jalan itu hanya satu pencarian: berapa tagihan bulan ini yang nilainya jauh di atas bulan lalu?') +
        receipt('Harga melewatkan hitungan', 'Dibayar belakangan, oleh orang yang berbeda-beda.', 'jauh lebih dari lima menit',
          ['Lima orang dipanggil untuk satu rumah', 'malam yang hilang'],
          ['Pembayaran ditutup tanpa perlu', 'loket kebanjiran'],
          ['Satu wilayah terlambat dikabari', 'uang harus dikembalikan'],
          ['Pimpinan bertanya “seberapa parah?”', 'tidak ada jawaban']) },
      { id: 'lama', title: 'Sebenarnya selama apa?', body:
        p('Menghitung dampak sering dibayangkan sebagai laporan resmi dengan grafik. Yang dibutuhkan pada tahap ini jauh lebih kasar.') +
        range('Berapa lama masing-masing biasanya terasa', 'Contoh gambaran untuk tim yang catatannya mudah dibuka.', 'menit', 60,
          { name: 'Hitung kasar dampak', from: 3, to: 10 },
          { name: 'Kabari pihak yang kena', from: 2, to: 8 },
          { name: 'Mengejar dugaan yang salah', from: 20, to: 60, note: 'lalu mulai lagi' }) +
        p('Kalau di tempatmu menghitung memang butuh sejam, mitosnya sedang menunjuk ke masalah nyata, dengan kesimpulan yang keliru. Yang perlu diperbaiki adalah catatannya: kegagalan yang tidak tersimpan, atau tersimpan tanpa jam dan lokasi.') },
      { id: 'ganti', title: 'Keyakinan penggantinya', body:
        p('Coba pegang ini: ' + b('hitungan pertama adalah bagian dari perbaikan') + '. Ia memilihkan kecepatan, jumlah orang, dan siapa yang harus diberi kabar. Ia juga menjadi pembanding. Setelah perbaikan dirilis, kamu bisa melihat apakah angkanya benar-benar turun, atau hanya laporannya yang berhenti datang.',
          'Tanpa angka awal, kalimat “sudah beres” tidak punya sandaran. Kamu hanya punya perasaan bahwa grup lebih sepi.') },
      { id: 'siap', title: 'Supaya hitungan pertama benar-benar cepat', body:
        p('Orang yang bisa menghitung dalam tiga menit biasanya sudah menyiapkan jalannya. Untuk aplikasi tagihan tadi, persiapannya cukup kecil:') +
        ul('Satu pencarian tersimpan yang menampilkan tagihan bulan ini dengan nilai jauh di atas bulan lalu, dikelompokkan per wilayah.',
          'Satu pencarian untuk pembayaran yang gagal, per jam.',
          'Angka normalnya, supaya kamu tahu apakah 40 kegagalan itu banyak atau memang biasa terjadi setiap hari.') +
        p('Butir ketiga sering terlupa. Kegagalan hampir tidak pernah nol, sebab selalu ada kartu yang ditolak atau saldo yang kurang. Tanpa angka hari biasa sebagai pembanding, kamu bisa mengumumkan darurat untuk hari yang sebenarnya normal.',
          'Simpan ketiganya di satu tempat, lalu minta rekan yang jarang membuka basis data untuk mencobanya. Kalau ia berhasil, tim tidak bergantung padamu saat kejadian berikutnya.') },
      { id: 'jawab', title: 'Kalau ada yang berkata “kelamaan menghitung”', body:
        p('Kamu tidak perlu berdebat soal prinsip di tengah kejadian. Tawarkan batas waktu dan alasan yang konkret: “Beri aku lima menit. Aku mau tahu ini satu rumah atau satu wilayah, supaya kita tahu perlu menutup pembayaran atau tidak.”',
          'Sesudah lima menit, laporkan apa adanya, termasuk kalau hasilnya setengah jadi. “Minimal 200 rumah, semuanya di wilayah utara, sisanya belum kucek” sudah cukup untuk mengambil keputusan. Menepati batas waktu itu juga membuat orang lebih percaya saat kamu memintanya lagi lain kali.') },
      { id: 'benar', title: 'Kapan mitosnya benar', body:
        p('Menghitung memang membuang waktu ketika hasilnya tidak akan mengubah apa pun. Kalau halaman depan mati total dan kamu melihatnya sendiri dari HP, dampaknya sudah jelas: semua orang. Langsung pulihkan.',
          'Ia juga membuang waktu ketika dikejar terlalu teliti. Menit kelima belas yang dihabiskan untuk memastikan angkanya 212 atau 215 tidak menolong siapa pun. Jadi ujinya sederhana. Sebelum menghitung, sebut keputusan yang menunggu angka itu. Kalau kamu tidak bisa menyebutnya, berhentilah menghitung dan kerjakan yang lain.') }
    ]
  },
  {
    no: 29, kind: 'Praktik', slug: 'w18-29-empat-pertanyaan-dampak',
    title: 'Empat Pertanyaan Dampak dalam Sepuluh Menit',
    excerpt: 'Berapa yang kena, di mana, sejak kapan, dan apa yang masih benar. Metode kecil ini dikerjakan sampai tuntas pada satu contoh kursus online.',
    tags: ['Insiden', 'Metode'],
    lead: 'Pasang pengatur waktu sepuluh menit. Di akhir hitungan mundur itu, kamu akan punya empat jawaban kasar yang bisa dipakai mengambil keputusan.',
    sections: [
      { id: 'kasus', title: 'Kasus yang kita kerjakan', body:
        p('Sebuah tempat kursus online memberi sertifikat setelah peserta lulus ujian akhir. Pukul 10.05, dua peserta melapor bahwa tombol Unduh Sertifikat menampilkan halaman kosong. Salah satunya sedang melamar kerja dan batas kirim berkasnya siang ini.',
          'Kamu punya akses ke basis data dan catatan aplikasi. Kita jawab keempat pertanyaan dengan bahan itu, dan semua angka di bawah hanyalah contoh.') },
      { id: 'berapa', title: '1. Berapa orang, menurut catatan? (3 menit)', body:
        p('Jangan mulai dari jumlah laporan. Mulai dari catatan kegagalan. Bila aplikasimu menyimpan setiap percobaan unduh, satu kueri sudah cukup:') +
        pre(`SELECT count(*) AS percobaan,
       count(DISTINCT user_id) AS orang
FROM unduhan
WHERE status = 'gagal'
  AND waktu >= '2027-05-07 00:00';`) +
        p('Bedakan ' + c('percobaan') + ' dan ' + c('orang') + '. Peserta yang panik bisa menekan tombol belasan kali. Misalkan hasilnya 143 percobaan dari 38 orang. Angka yang kamu bawa ke tim adalah 38, dengan tambahan kecil bahwa rata-rata mereka mencoba hampir empat kali. Itu petunjuk bahwa mereka benar-benar membutuhkannya.') },
      { id: 'mana', title: '2. Di mana saja, dan di mana yang tidak? (3 menit)', body:
        p('Pecah angka tadi menurut satu atau dua ciri yang mudah: jenis kursus, versi aplikasi, perangkat, wilayah. Bagian “di mana yang tidak” sama pentingnya, karena perbandingan itulah yang menunjukkan batas.') +
        table(['Kursus', 'Gagal', 'Berhasil'],
          ['Akuntansi Dasar', '21 orang', '0'],
          ['Desain Poster', '17 orang', '0'],
          ['Bahasa Inggris', '0', '46 orang'],
          ['Barista Pemula', '0', '12 orang']) +
        p('Polanya tegas: dua kursus gagal semua, dua kursus lain berhasil semua. Kamu belum tahu sebabnya, tetapi kamu sudah tahu bahwa ini tidak berhubungan dengan HP peserta. Kalau hasilnya tercampur di semua baris, coba ciri yang lain sekali saja, lalu lanjut.') },
      { id: 'kapan', title: '3. Sejak pukul berapa? (2 menit)', body:
        p('Cari dua titik: keberhasilan terakhir dan kegagalan pertama pada kursus yang terdampak. Dalam contoh ini, unduhan Akuntansi terakhir berhasil pukul 08.41 dan gagal pertama kali pukul 08.57.',
          'Tulis sebagai rentang, “antara 08.41 dan 08.57”. Rentang itu jujur, dan nanti memudahkan siapa pun yang mencocokkannya dengan daftar perubahan. Perhatikan zona waktu: catatan server sering memakai UTC, yang berselisih tujuh jam dari WIB. Banyak pencarian tersesat hanya karena dua catatan memakai jam berbeda.') },
      { id: 'benar', title: '4. Apa yang masih berjalan benar? (2 menit)', body:
        p('Telusuri jalan pengguna dan tandai setiap langkah, lalu coba sendiri satu contoh sungguhan.') +
        fig('Jalan menuju sertifikat', 'Langkah terakhir putus. Semua langkah sebelumnya bisa dipercaya.',
          row(node('Ujian', 'nilai tersimpan'), arr(), node('Kelulusan', 'status benar'), arr(), node('Unduh', 'halaman kosong', true)),
          ask('Ada jalan lain menuju hasil yang sama?')) +
        p('Nilai dan status lulus masih benar. Artinya admin bisa menerbitkan surat keterangan lulus dari data itu dan mengirimnya lewat email. Pelamar kerja tadi tertolong sebelum siang, sementara penyebabnya baru mulai dicari.') },
      { id: 'tulis', title: 'Tulis hasilnya dalam satu pesan', body:
        quote('“10.15. ± 38 peserta gagal unduh sertifikat, hanya di Akuntansi Dasar dan Desain Poster. Mulai antara 08.41 dan 08.57. Nilai dan status lulus aman. Sementara: admin kirim surat keterangan lewat email bagi yang mendesak. Angka kasar, dari catatan unduhan.”') +
        checks('Sebelum mengirim pesan dampak',
          'Aku menghitung orang, tidak hanya percobaan.',
          'Aku menyebut tempat yang tidak kena.',
          'Jam mulai ditulis sebagai rentang, dengan zona waktu yang sama.',
          'Bagian yang masih sehat sudah kucoba sendiri.',
          'Angka kasar ditandai kasar, lengkap dengan sumbernya.') },
      { id: 'pakai', title: 'Dari empat jawaban ke satu keputusan', body:
        p('Jawaban yang tidak dipakai hanya menjadi hiasan. Setelah pesan terkirim, terjemahkan angkanya menjadi tindakan. Tiga puluh delapan orang di dua kursus berarti kamu bisa menghubungi mereka satu per satu lewat email, tanpa perlu memasang pengumuman untuk seluruh peserta. Kalau angkanya tiga ribu, pengumuman di halaman unduh jauh lebih masuk akal.',
          'Karena nilai ujian aman, tidak ada alasan menghentikan ujian yang sedang berlangsung. Karena dua kursus lain berhasil, tombolnya tidak perlu dimatikan untuk semua orang. Cukup ganti halaman kosong pada dua kursus tadi dengan petunjuk menghubungi admin.',
          'Tulis keputusan itu tepat di bawah angkanya. Orang yang membaca belakangan akan paham kenapa timmu bertindak sebesar itu, dan bisa mengubahnya kalau hitungan berikutnya berbeda.') },
      { id: 'macet', title: 'Kalau waktunya habis', body:
        p('Sepuluh menit lewat dan pertanyaan kedua belum terjawab? Kirim yang ada dan tulis “belum tahu” pada sisanya. Pesan dengan dua jawaban dan dua lubang masih lebih berguna daripada keheningan.',
          'Kalau catatannya sama sekali tidak ada, pakai pengganti: tanya layanan pelanggan, bandingkan jumlah unduhan jam ini dengan jam yang sama kemarin, atau minta dua orang mencoba dari tempat berbeda. Setelah reda, jadikan kekosongan itu pekerjaan pertama yang kamu masukkan ke daftar.') }
    ]
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w18-30-jalan-darurat-timmu',
    title: 'Jalan Darurat Apa yang Pernah Menyelamatkan Harimu?',
    excerpt: 'Nota tulis, telepon, berkas lewat email: cara lama sering menolong saat sistem macet. Periksa jalan darurat timmu sebelum kamu membutuhkannya.',
    tags: ['Refleksi', 'Solusi Sementara'],
    lead: 'Di laci banyak kasir masih ada buku nota. Tidak ada yang memikirkannya sampai layar mati, dan pada hari itu buku tersebut menjadi benda paling penting di ruangan.',
    sections: [
      { id: 'ingat', title: 'Mulai dari ingatan', body:
        p('Ingat satu hari ketika sistem yang kamu pakai atau kamu buat berhenti bekerja, tetapi urusan orang tetap selesai. Mungkin puskesmas memanggil pasien dengan nomor tulisan tangan. Mungkin tukang laundry mencocokkan baju dari foto di HP. Mungkin admin sekolah mengirim nilai lewat email karena rapornya tidak bisa dibuka.',
          'Tulis tiga hal tentang hari itu: apa yang macet, apa yang dipakai sebagai gantinya, dan siapa yang mengusulkannya. Kolom ketiga paling menarik, karena jawabannya jarang programmer. Orang di garis depan mengenal cara lama, dan mereka yang harus menghadapi antreannya.') },
      { id: 'pertanyaan', title: 'Lima pertanyaan untuk jalan darurat itu', body:
        ol(b('Berapa lama sampai ia dipakai?') + ' Kalau berjam-jam, mungkin tidak ada yang merasa boleh memutuskan.',
          b('Bagian mana yang harus tetap sehat supaya ia jalan?') + ' Nota tulis butuh orang yang tahu harga. Telepon butuh daftar nomor yang bisa dibuka tanpa aplikasi.',
          b('Apa yang hilang atau berantakan setelahnya?') + ' Catatan kertas yang tidak pernah dimasukkan kembali, misalnya.',
          b('Sampai berapa lama ia sanggup?') + ' Cara yang cukup untuk satu jam bisa runtuh setelah satu hari.',
          b('Apakah orang baru di tim tahu cara ini ada?') + ' Kalau hanya hidup di ingatan satu orang, anggap saja ia belum ada.') },
      { id: 'layar', title: 'Apakah aplikasimu ikut membantu?', body:
        p('Jalan darurat sering gagal karena pengguna tidak tahu bahwa ia tersedia. Lihat layar aplikasimu saat gagal. Yang mana yang paling mirip?') +
        screens('Tiga layar untuk kegagalan yang sama', 'Contoh pada aplikasi laundry ketika daftar cucian tidak bisa dimuat.',
          { name: 'Membisu', state: 'loading', text: 'Berputar terus' },
          { name: 'Menyerah', state: 'error', text: 'Terjadi kesalahan', button: 'Tutup' },
          { name: 'Menunjuk jalan', state: 'ok', text: 'Tunjukkan nomor nota 0412 ke kasir', button: 'Telepon kasir' }) +
        p('Layar ketiga hanya mungkin dibuat kalau seseorang sudah memikirkan jalan daruratnya lebih dulu. Ia memakai hal yang masih ada di HP pelanggan, yaitu nomor nota yang tersimpan, dan mengarahkannya ke orang yang bisa menolong.') },
      { id: 'baca', title: 'Yang terungkap dari jawabanmu', body:
        table(['Jawabanmu', 'Yang mungkin tersembunyi', 'Langkah kecil'],
          ['Tidak ingat satu pun', 'Dulu orang hanya disuruh menunggu', 'Tanya petugas depan, mereka mungkin punya cara sendiri'],
          ['Ada, usulan orang lapangan', 'Pengetahuan ada di luar tim teknis', 'Ajak mereka menulis versi resminya'],
          ['Ada, tapi datanya tercecer', 'Jalan masuk ada, jalan kembali belum', 'Siapkan formulir dengan kolom yang sama'],
          ['Ada, sampai jadi kebiasaan', 'Gangguannya tidak pernah selesai', 'Beri tanggal berakhir']) +
        p('Baris terakhir layak dicermati. Jalan darurat yang terlalu nyaman bisa menutupi kerusakan selama berbulan-bulan. Tim teknis merasa tenang karena tidak ada keluhan, sementara seseorang di belakang meja menyalin data dengan tangan setiap sore.') },
      { id: 'adil', title: 'Siapa yang menanggung jalan darurat?', body:
        p('Ada satu pertanyaan lagi yang jarang diajukan: siapa yang membayar ketika cara lama dipakai? Bagi tim teknis, nota tulis berarti waktu tambahan untuk memperbaiki. Bagi petugas puskesmas, nota yang sama berarti menulis ulang puluhan nama ke sistem setelah jam pulang.',
          'Kalau jalan daruratmu selalu dibayar oleh orang yang sama, mereka akan pelan-pelan berhenti memakainya atau berhenti memberi tahu. Tanyakan berapa lama pekerjaan susulannya, lalu bantu meringankan. Kadang cukup dengan menyediakan cara memasukkan data sekaligus dari satu berkas, atau dengan ikut duduk mengetik sampai selesai.',
          'Kebaikan sekecil itu punya akibat praktis. Orang yang merasa dibantu akan menelepon lebih awal pada gangguan berikutnya.') },
      { id: 'siap', title: 'Memilih satu untuk disiapkan', body:
        p('Kamu tidak perlu rencana cadangan untuk semua fitur. Pilih satu hal yang kalau berhenti selama sejam akan membuat orang terjebak: tidak bisa pulang, tidak bisa berobat, tidak bisa menerima barangnya. Untuk satu hal itu, tulis setengah halaman.') +
        ul('Tanda kapan jalan darurat mulai dipakai.', 'Siapa yang boleh memutuskannya, beserta satu cadangan.', 'Langkah untuk petugas, dengan bahasa petugas.', 'Apa yang harus dicatat supaya datanya bisa dimasukkan kembali.', 'Tanda kapan kembali ke cara biasa.') +
        p('Minta satu petugas membacanya dan memperagakannya tanpa bantuanmu. Kalau ia berhenti di langkah kedua untuk bertanya, tulisannya yang perlu diperbaiki.') },
      { id: 'langkah', title: 'Satu langkah untuk besok', body:
        p('Datangi atau hubungi satu orang yang berhadapan langsung dengan pengguna. Ajukan satu pertanyaan: “Kalau aplikasinya mati, biasanya kalian ngapain?” Dengarkan sampai selesai sebelum mengusulkan apa pun.',
          'Kemungkinan kamu akan mendengar cara yang belum pernah kamu ketahui, lengkap dengan bagian yang merepotkan. Catat keduanya. Yang pertama adalah jalan daruratmu yang sebenarnya, dan yang kedua adalah daftar perbaikan paling jujur yang bisa kamu dapatkan tanpa menunggu gangguan berikutnya.') }
    ]
  }
];
