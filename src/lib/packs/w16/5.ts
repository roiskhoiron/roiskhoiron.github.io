import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, cycle, screens, receipt, fig, node, arr, row, loop, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w16-25-bawa-lapangan-ke-meja',
    title: 'Bawa Keadaan Buruk ke Mejamu dengan Sengaja',
    excerpt: 'Kamu tidak bisa pergi ke lapangan setiap kali mengubah kode. Cara meniru sinyal putus, memori sempit, dan silau di meja, serta harga dari setiap perbaikannya.',
    tags: ['Pengujian', 'Mobile'],
    lead: 'Lapangan mengajarkan banyak hal, lalu kamu pulang dan mengubah kode dua puluh kali. Tidak mungkin berangkat lagi dua puluh kali. Yang bisa dilakukan adalah memindahkan gangguannya.',
    sections: [
      { id: 'jalan', title: 'Satu laporan di pinggir jalan', body:
        p('Bayangkan aplikasi untuk petugas yang melaporkan jalan berlubang. Petugas berhenti, memotret lubang, menandai lokasi, menulis catatan, lalu menekan Kirim. Kadang laporannya sampai. Kadang tidak, dan tidak ada yang tahu kenapa.',
          'Di kantor, laporannya selalu sampai. Maka kamu mengubah sesuatu yang tampak mencurigakan, mencobanya sekali, melihatnya berhasil, dan merilisnya. Beberapa hari kemudian keluhan yang sama datang lagi. Kamu tidak pernah tahu apakah perubahanmu berpengaruh, karena di mejamu kegagalan itu memang tidak pernah hadir.',
          'Maka perbaikan ditunda dulu. Buatlah kegagalannya hadir.') +
        p('Mengundang kegagalan terasa terbalik, karena biasanya kamu berusaha menghindarinya. Anggaplah seperti dokter yang menekan bagian yang sakit. Tanpa reaksi itu, ia hanya menebak.') },
      { id: 'tiru', title: 'Peralatan untuk meniru', body:
        p('Hampir semua gangguan lapangan punya tiruan yang murah. Tiruannya tidak sempurna, tetapi bisa diulang kapan saja.') +
        table(['Di lapangan', 'Tiruannya di meja', 'Yang diamati'],
          ['Sinyal lemah', 'Batasi kecepatan di alat pengembang peramban atau emulator', 'Apa yang tampil lebih dulu'],
          ['Sinyal putus', 'Mode pesawat di tengah pengiriman', 'Pesan di layar, data di server'],
          ['Memori sempit', 'Opsi pengembang Android “Jangan simpan aktivitas”', 'Isian setelah kembali dari kamera'],
          ['Layar silau', 'Bawa HP ke teras pada siang hari', 'Teks dan tombol yang hilang'],
          ['Baterai rendah', 'Mode hemat daya, lepas kabel', 'Pekerjaan di latar belakang']) +
        p('Satu catatan untuk baris ketiga. Opsi itu menghancurkan halaman begitu ditinggalkan, tetapi proses aplikasinya masih hidup, sehingga data yang disimpan di memori proses bisa tetap selamat. Untuk meniru sistem yang menutup proses, pindahkan aplikasi ke belakang lalu matikan prosesnya lewat alat pengembang, misalnya perintah ' + c('adb shell am kill nama.paket') + '. Uji dua-duanya, karena yang lolos dari ujian pertama belum tentu lolos dari yang kedua.') },
      { id: 'putaran', title: 'Putaran kerjanya', body:
        cycle('Dari gangguan ke bukti', 'Langkah keempat memakai gangguan yang sama persis dengan langkah kedua. Di situlah buktinya.', 'Ulangi',
          ['Pilih', 'satu gangguan yang pernah dialami pengguna'],
          ['Panggil', 'sampai kegagalannya muncul setiap kali'],
          ['Perbaiki', 'satu penyebab, jangan sekaligus lima'],
          ['Panggil lagi', 'dan lihat apakah gagalnya hilang'],
          ['Simpan', 'langkahnya sebagai uji untuk perubahan berikutnya']) +
        p('Untuk laporan jalan, gangguan pertama adalah mode pesawat setelah tombol Kirim ditekan. Hasilnya langsung terlihat: layar menampilkan putaran tanpa akhir, dan fotonya hilang saat aplikasi ditutup. Sekarang “kadang tidak sampai” sudah punya bentuk.') },
      { id: 'perbaikan', title: 'Perbaikan datang satu per satu', body:
        p('Dengan kegagalan yang bisa dipanggil, perbaikannya biasanya menuju arah yang mirip di banyak aplikasi lapangan:') +
        ul(`${b('Dahulukan yang dibutuhkan.')} Teks dan daftar tampil sebelum gambar, dan gambar datang dalam ukuran kecil.`,
          `${b('Simpan begitu dibuat.')} Foto dan catatan ditulis ke penyimpanan HP pada saat itu juga, sebelum ada percakapan dengan server.`,
          `${b('Antrekan kiriman.')} Laporan masuk antrean dan dikirim ketika sinyal kembali, dengan nomor unik supaya kiriman ulang tidak menjadi laporan ganda.`,
          `${b('Minta seperlunya.')} Lokasi diambil saat petugas menandai lubang, dan tidak dipantau sepanjang hari.`) +
        p('Kerjakan satu, panggil gangguannya, lihat hasilnya, baru lanjut ke yang berikutnya. Kalau semuanya diubah serentak, kamu kembali tidak tahu mana yang menolong.') },
      { id: 'harga', title: 'Setiap perbaikan menagih sesuatu', body:
        p('Ada godaan untuk menceritakan bagian ini sebagai kemenangan bersih. Kenyataannya, kamu menukar satu masalah dengan masalah lain yang lebih bisa diterima.') +
        receipt('Struk perbaikan aplikasi lapangan', 'Contoh. Isi struk aplikasimu sendiri sebelum menjanjikan tanggal.', 'Beberapa minggu dan aturan baru',
          ['Data tersimpan di HP', 'bisa basi'],
          ['Antrean kiriman', 'perlu status di layar'],
          ['Foto diperkecil', 'detail berkurang'],
          ['Lokasi seperlunya', 'peta tidak bergerak']) +
        p('Baris pertama berarti layar harus menyebut kapan data terakhir diperbarui. Baris kedua berarti petugas perlu melihat mana yang sudah terkirim. Baris terakhir menyentuh kebutuhan orang lain di kantor, jadi mereka harus ikut bicara sebelum diputuskan.') },
      { id: 'cukup', title: 'Berhenti di titik yang cukup', body:
        p('Kamu bisa meniru gangguan tanpa habis: jam HP salah, penyimpanan penuh, bahasa berbeda, layar retak. Batasi pada keadaan yang memang ditemui penggunamu, ditambah akibat yang tidak boleh terjadi, seperti data hilang atau uang terpotong dua kali.',
          'Tiruan di meja juga tidak menghapus kebutuhan untuk sesekali keluar. Pembatas kecepatan memberi jaringan yang lambat secara teratur, sedangkan sinyal di jalan datang dan pergi sesukanya. Meja dipakai untuk membuktikan perbaikan setiap hari. Lapangan dipakai untuk menemukan gangguan yang belum terpikir.',
          'Mulailah dengan satu tombol yang paling sering ditekan dan satu gangguan yang paling sering diceritakan. Kalau gagalnya sudah bisa kamu panggil sesuka hati, separuh pekerjaan sudah selesai.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w16-26-kenapa-petanya-diam',
    title: '“Kok Petanya Diam?” Sehari Setelah Perbaikanmu',
    excerpt: 'Perbaikanmu menolong satu pihak dan mengambil sesuatu dari pihak lain. Cara menghadapi sepuluh menit pertama saat protes itu berdiri di samping mejamu.',
    tags: ['Komunikasi', 'Kompromi'],
    lead: 'Kamu datang pagi ini dengan perasaan bangga. Baterai HP sopir akhirnya bertahan sampai sore. Lalu seseorang menarik kursi, membuka laptop, dan menunjuk titik-titik yang tidak bergerak.',
    sections: [
      { id: 'protes', title: 'Dua orang, dua hari yang berbeda', body:
        p('Katakanlah ini aplikasi antar-jemput sekolah. Sejak dulu posisi mobil dikirim terus-menerus, dan HP sopir kehabisan daya sebelum rute sore. Kamu mengubahnya: lokasi hanya dikirim ketika sopir menekan Tiba di setiap titik jemput.') +
        chat('Di samping mejamu', 'Keduanya mengatakan hal yang benar. Mereka belum membicarakan hal yang sama.',
          { who: 'Koordinator', text: 'Kok petanya diam? Biasanya mobilnya jalan terus.' },
          { who: 'Kamu', text: 'Sengaja. Baterai sopir sekarang tahan sampai sore.', me: true },
          { who: 'Koordinator', text: 'Tapi orang tua menelepon saya. Saya harus jawab apa?' }) +
        p('Di antara kalian ada satu HP yang dulu mati setiap pukul tiga. Koordinator belum pernah melihatnya mati. Yang ia lihat hanya titik yang hilang, dan selama ini ia mengira sopirnya lupa.') },
      { id: 'sedang', title: 'Yang sebenarnya sedang terjadi', body:
        p('Kamu mengira sedang mempertahankan keputusan teknis. Koordinator mengira sedang melaporkan kerusakan. Padahal yang ada di meja adalah ' + b('pembagian biaya') + ': sebelum hari ini, biaya peta yang bergerak dibayar sopir dengan baterainya. Sejak kemarin, biaya baterai yang awet dibayar koordinator dengan telepon dari orang tua.',
          'Kesalahannya juga perlu diakui dengan jujur. Keputusan menukar dua kebutuhan itu dibuat di mejamu, sendirian, lalu diketahui koordinator dari layar yang diam. Walaupun pertukarannya tepat, caranya membuat orang kehilangan alat kerja tanpa pemberitahuan.') +
        p('Kabar baiknya, protes itu sendiri memberi pengetahuan baru. Kemarin kamu mengira peta hanya hiasan di layar kantor. Sekarang kamu tahu ada orang yang menggantungkan jawabannya kepada orang tua pada titik-titik tersebut.') },
      { id: 'awal', title: 'Tanda yang bisa terlihat lebih awal', body:
        ul('Kamu menulis “tidak ada dampak ke pihak lain” tanpa menanyai siapa pun.',
          'Fitur yang kamu kurangi muncul di layar yang tidak pernah kamu buka sendiri.',
          'Rekanmu bertanya “yang di kantor sudah tahu?” dan kamu menjawab “nanti”.',
          'Catatan rilis hanya menyebut yang membaik.') +
        p('Tanda terakhir gampang diperbaiki. Setiap kali menulis apa yang bertambah, tulis juga apa yang berkurang. Kalau baris kedua kosong, kemungkinan besar kamu belum mencarinya.') +
        p('Ada cara murah untuk memeriksanya sebelum rilis berikutnya. Cari setiap layar yang membaca data yang kamu ubah, lalu sebutkan siapa yang membukanya. Untuk setiap nama yang belum kamu ajak bicara, kirim satu kalimat pemberitahuan.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Dari membela diri ke bertanya', 'Pembagian waktunya contoh. Urutannya menjaga agar solusi tidak datang sebelum kebutuhannya jelas.',
          { at: 'Menit 0–1', title: 'Akui kejadiannya', text: '“Betul, itu perubahanku kemarin. Seharusnya kukabari dulu.”' },
          { at: 'Menit 1–4', title: 'Cari gunanya peta', text: '“Biasanya jam berapa Ibu melihat peta, dan untuk menjawab apa?”', tag: 'paling penting' },
          { at: 'Menit 4–6', title: 'Perlihatkan sisi lain', text: 'Buka catatan baterai sopir. Tunjukkan jam ketika titiknya dulu hilang.' },
          { at: 'Menit 6–8', title: 'Beri pegangan hari ini', text: 'Sepakati apa yang dikatakan kepada orang tua yang menelepon siang nanti.' },
          { at: 'Menit 8–10', title: 'Pasang waktu bicara', text: 'Undang sopir juga, karena baterainya yang sedang dibahas.', mood: 'up' }) +
        p('Pertanyaan di menit pertama sampai keempat biasanya membuka jalan. Mungkin koordinator membuka peta hanya ketika ada mobil yang terlambat. Kalau begitu, yang ia butuhkan adalah jawaban atas “sudah sampai mana?”, dan kebutuhan itu jauh lebih kecil daripada titik yang bergerak setiap detik.') },
      { id: 'pilihan', title: 'Pilihan di antara dua ujung', body:
        p('Setelah kebutuhannya jelas, ruang tengahnya muncul. Beberapa kemungkinan untuk contoh ini:') +
        table(['Pilihan', 'Sopir membayar', 'Koordinator mendapat'],
          ['Terus-menerus', 'Baterai habis sore', 'Titik bergerak, lalu hilang'],
          ['Tiap beberapa menit', 'Sebagian baterai', 'Perkiraan yang cukup baru'],
          ['Hanya saat Tiba', 'Hampir tidak ada', 'Titik jemput terakhir dan jamnya'],
          ['Saat diminta', 'Sedikit, sesekali', 'Posisi terbaru bila HP tersambung']) +
        p('Apa pun yang dipilih, layar koordinator harus berkata jujur. Titik yang diam perlu disertai keterangan “terakhir diperbarui 14.05 di Jalan Melati”. Tanpa keterangan, titik lama terlihat seperti posisi sekarang, dan orang akan mengambil keputusan berdasarkan tempat yang sudah ditinggalkan mobil.') },
      { id: 'mundur', title: 'Kalau harus kembali dulu', body:
        p('Ada keadaan ketika perubahanmu sebaiknya dicabut hari itu juga. Misalnya peta dipakai untuk urusan keselamatan, seperti mencari mobil yang tidak kunjung tiba. Kembalikan perilaku lama, terima baterai yang boros selama beberapa hari, dan pakai waktu itu untuk menyepakati jalan tengahnya.',
          'Mencabut sementara tidak berarti sopirnya kalah. Tulis alasannya beserta tanggal peninjauan, lalu kabari juga para sopir. Mereka akan melihat baterainya turun lagi dan berhak tahu sebabnya.') +
        quote('“Untuk sementara lokasi kembali dikirim terus sampai Kamis. Kamis siang kita putuskan bersama jarak waktunya. Bawa charger dulu ya.”') +
        p('Setelah keputusan akhirnya dibuat, tulis dalam dua baris: apa yang dipilih dan apa yang dikorbankan. Enam bulan lagi seseorang akan bertanya kenapa petanya tidak bergerak setiap detik. Dua baris itu menyelamatkan kalian dari perdebatan yang sama.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w16-27-kegagalan-yang-bisa-dipanggil',
    title: 'Kegagalan yang Datang Saat Dipanggil',
    excerpt: 'Bug yang muncul kadang-kadang tidak bisa dibuktikan sembuh. Kenapa memunculkannya dengan sengaja adalah syarat untuk memperbaiki, dan di mana batasnya.',
    tags: ['Debugging', 'Pengujian'],
    lead: '“Sudah seminggu tidak muncul.” Kalimat itu terdengar seperti kabar baik. Ia juga persis sama dengan yang akan kamu dengar kalau bug-nya masih ada dan sedang sepi.',
    sections: [
      { id: 'struk', title: 'Struk yang kadang keluar dua kali', body:
        p('Misalkan aplikasi kasir di sebuah kafe kadang mencetak struk dua kali. Kasir memperkirakan terjadi beberapa kali sehari, tanpa pola yang jelas. Kamu membaca kodenya, menemukan bagian yang mencurigakan, mengubahnya, lalu mencetak sepuluh struk. Semuanya keluar satu lembar.',
          'Apa yang sudah kamu buktikan? Hampir tidak ada. Sebelum diubah pun, sepuluh percobaan mungkin menghasilkan sepuluh lembar tunggal. Percobaanmu tidak bisa membedakan keadaan “sudah sembuh” dari keadaan “sedang tidak kambuh”.') +
        p('Yang membuatnya makin menipu, orang berhenti memperhatikan setelah diberi tahu bahwa bug sudah diperbaiki. Kasir membuang lembar kedua tanpa berkata apa-apa. Dari mejamu, keheningan itu tampak seperti keberhasilan.') },
      { id: 'prinsip', title: 'Bukti perlu dua sisi', body:
        p('Prinsipnya begini: ' + b('perbaikan baru terbukti jika cara yang sama gagal sebelum diubah dan berhasil sesudahnya.') + ' Sisi “gagal sebelum” sering dilewati karena terasa buang waktu. Padahal sisi itulah yang memberi arti pada keberhasilan sesudahnya.') +
        fig('Dua cara berkata “sudah beres”', 'Di baris atas, hasil baik bisa berasal dari keberuntungan. Di baris bawah, kemungkinannya jauh lebih kecil.',
          row(node('Dugaan'), arr(), node('Ubah kode'), arr(), node('Tidak muncul', 'sembuh atau sepi?')),
          row(node('Panggil', 'gagal tiap kali', true), arr(), node('Ubah kode'), arr(), node('Panggil lagi', 'sekarang berhasil', true)),
          loop('Kembalikan kode lama sebentar. Kalau gagalnya kembali, dugaanmu kuat.')) +
        p('Langkah di garis putar itu jarang dilakukan dan sangat murah. Ia memeriksa apakah yang menyembuhkan memang perubahanmu, atau hal lain yang ikut berganti, seperti printer yang baru dinyalakan ulang.') },
      { id: 'kadang', title: '“Kadang” berarti ada syarat tersembunyi', body:
        p('Program menjalankan perintah dengan patuh. Kalau hasilnya berbeda, ada masukan yang berbeda: urutan kejadian, jeda waktu, isi data, sisa memori, atau keadaan jaringan. Kata “kadang” menandakan syarat itu belum kamu kenali.',
          'Pada struk ganda, syarat yang patut dicurigai adalah jeda. Printer lambat menjawab, aplikasi mengira perintahnya hilang, lalu mengirim ulang. Di kantormu printer selalu menjawab cepat. Maka panggillah syaratnya: tahan jawaban printer beberapa detik.') +
        table(['Syarat tersembunyi', 'Cara memaksanya muncul'],
          ['Jawaban lambat', 'Tambahkan jeda buatan sebelum jawaban dikirim'],
          ['Dua kejadian berdekatan', 'Kirim keduanya dari skrip pada saat yang sama'],
          ['Sambungan putus', 'Matikan jaringan setelah permintaan berangkat'],
          ['Data yang tidak biasa', 'Salin bentuk datanya, dengan isi yang disamarkan'],
          ['Aplikasi ditutup', 'Matikan prosesnya di tengah pekerjaan']) +
        p('Kalau dengan jeda itu struknya ganda setiap kali, kamu mendapat dua hadiah: penyebab yang jauh lebih jelas dan alat ukur untuk perbaikanmu.') +
        p('Paksa satu syarat pada satu waktu. Kalau kamu menambahkan jeda sekaligus memutus jaringan, kegagalan yang muncul tidak memberi tahu mana penyebabnya. Catat pula syarat yang sudah dicoba dan ternyata tidak berpengaruh, supaya rekanmu tidak mengulang jalan yang sama.') },
      { id: 'lain', title: 'Cara berpikir yang sama di tempat lain', body:
        p('Latihan kebakaran bekerja dengan alasan serupa. Pengelola gedung membunyikan alarm pada hari yang tenang, lalu melihat apakah pintu darurat terbuka dan orang tahu jalannya. Menunggu api sungguhan untuk mengetahui pintunya terkunci adalah cara belajar yang terlalu mahal.',
          'Montir juga mengenalnya. Suara aneh yang “hanya muncul kalau hujan” mendorongnya menyiram bagian tertentu dengan air. Begitu suaranya keluar sesuai perintah, ia bisa memeriksa satu per satu.') },
      { id: 'patah', title: 'Di mana prinsip ini patah', body:
        ul(`${b('Tiruanmu bisa salah sasaran.')} Kamu berhasil memunculkan struk ganda lewat jeda, sedangkan di kafe penyebabnya adalah kasir yang menekan dua kali. Gejalanya sama, jalannya berbeda. Cocokkan dengan catatan dari tempat kejadian.`,
          `${b('Ada kegagalan yang tidak layak ditiru di tempat aslinya.')} Jangan memutus jaringan sistem yang sedang dipakai orang hanya untuk melihat akibatnya. Pakai lingkungan uji dan data tiruan.`,
          `${b('Sebagian kegagalan terlalu langka untuk dipanggil.')} Pada saat itu, perbanyak petunjuk. Catat jam, urutan, dan jawaban printer, supaya kejadian berikutnya membawa keterangan yang lengkap.`) +
        p('Untuk kasus ketiga, kamu tetap boleh merilis perbaikan berdasarkan dugaan yang kuat. Sebutkan saja statusnya dengan jujur: “Dugaan kuat, belum bisa kami munculkan. Catatan tambahan sudah dipasang.” Kalimat itu mencegah tiket ditutup terlalu cepat.') },
      { id: 'pakai', title: 'Kalimat yang bisa kamu pakai besok', body:
        p('Sebelum menulis perbaikan apa pun, tuliskan satu baris: “Kegagalannya muncul setiap kali jika aku ____.” Selama bagian kosongnya belum terisi, tugasmu masih mencari syarat. Setelah terisi, simpan baris itu di samping kodenya sebagai uji otomatis atau sebagai langkah manual. Kegagalan yang pernah kamu panggil akan berguna lagi ketika seseorang mengubah bagian yang sama tahun depan.') +
        p('Untuk struk tadi, kalimatnya menjadi: “Struk keluar dua kali setiap kali jawaban printer kutahan lima detik.” Siapa pun di timmu bisa mencobanya sebelum makan siang, dan siapa pun bisa melihat apakah perbaikanmu bekerja.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w16-28-simpan-di-hp-beres',
    title: 'Mitos: Simpan Semua di HP, Urusan Sinyal Beres',
    excerpt: 'Menyimpan data di perangkat memang menolong saat sinyal hilang. Setelah itu datang data basi, perubahan yang bertabrakan, dan antrean yang diam-diam menumpuk.',
    tags: ['Offline', 'Data'],
    lead: 'Begitu mendengar “sinyalnya sering hilang”, jawaban yang paling cepat muncul adalah menyimpan semuanya di HP. Jawaban itu setengah benar, dan setengah lainnya baru terasa ketika sinyalnya kembali.',
    sections: [
      { id: 'pikat', title: 'Kenapa terasa seperti jawaban lengkap', body:
        p('Coba bayangkan perpustakaan keliling. Mobilnya masuk ke desa tanpa sinyal, petugas membuka daftar buku, dan daftarnya kosong karena aplikasi ingin bertanya ke server. Kamu menyimpan seluruh katalog di HP sebelum berangkat. Hari berikutnya petugas bisa mencari buku dengan lancar.',
          'Perubahannya langsung terlihat dan semua orang senang. Dari situ mudah menyimpulkan bahwa masalah sinyal telah selesai. Yang selesai sebenarnya baru satu bagian: ' + b('membaca') + '. Orang juga menulis, dan dunia di luar HP terus berubah.') },
      { id: 'dua', title: 'Satu buku, dua mobil', body:
        story('Hari ketika dua catatan sama-sama benar', 'Setiap HP jujur mencatat yang dilihatnya. Tabrakannya baru muncul di server.',
          { at: '08.00', title: 'Berangkat', text: 'Dua mobil membawa salinan katalog dan daftar anggota yang sama.' },
          { at: '10.15', title: 'Mobil pertama', text: 'Seorang anggota mengambil jatah pinjaman terakhirnya. Tercatat di HP pertama.' },
          { at: '11.40', title: 'Mobil kedua', text: 'Anggota keluarganya memakai kartu yang sama. HP kedua masih melihat jatahnya tersisa.', mood: 'down' },
          { at: '16.30', title: 'Sinyal kembali', text: 'Dua pinjaman masuk ke server. Jatahnya terlewati.', tag: 'siapa yang benar?', mood: 'down' }) +
        p('Tidak ada bug dalam arti biasa. Kedua petugas bekerja dengan benar berdasarkan informasi pagi hari. Yang belum ada adalah aturan: apa yang dilakukan kalau dua catatan bertemu dan tidak cocok?') +
        p('Pada hari biasa kejadian ini jarang, dan itu yang membuatnya berbahaya. Aplikasi tampak lancar selama berminggu-minggu, lalu satu tabrakan muncul di laporan bulanan tanpa ada yang ingat kejadiannya.') },
      { id: 'tagihan', title: 'Masalah baru yang ikut masuk', body:
        table(['Masalah', 'Terlihat sebagai', 'Yang harus kamu putuskan'],
          ['Data basi', 'Buku tampil tersedia padahal sudah dipinjam', 'Seberapa tua data yang masih boleh dipercaya'],
          ['Tabrakan', 'Dua perubahan untuk hal yang sama', 'Siapa menang, atau siapa yang ditanya'],
          ['Antrean menumpuk', 'Puluhan catatan belum terkirim', 'Kapan petugas perlu diberi tahu'],
          ['Penyimpanan', 'HP penuh, catatan gagal ditulis', 'Apa yang boleh dihapus lebih dulu'],
          ['HP hilang', 'Data anggota ikut hilang', 'Apa yang sebaiknya tidak disimpan']) +
        p('Baris terakhir sering terlupa. Setiap data yang disalin ke HP adalah data yang bisa jatuh ke tangan orang lain. Petugas mungkin memerlukan nama dan nomor kartu, sedangkan alamat dan nomor identitas tidak perlu ikut keliling.') },
      { id: 'jujur', title: 'Layar yang jujur tentang usia data', body:
        p('Kamu tidak harus menyelesaikan semua masalah di atas untuk mulai. Dua keterangan sudah mengubah banyak hal: kapan data terakhir diperbarui, dan apa saja yang belum terkirim.') +
        screens('Tiga keadaan yang perlu terlihat', 'Petugas bisa mengambil keputusan yang masuk akal, karena tahu seberapa jauh layar boleh dipercaya.',
          { name: 'Tersambung', state: 'ok', text: 'Diperbarui baru saja' },
          { name: 'Tanpa sinyal', state: 'empty', text: 'Data pukul 08.00. 3 belum terkirim', button: 'Lihat antrean' },
          { name: 'Ditolak', state: 'error', text: '1 pinjaman melewati jatah', button: 'Periksa' }) +
        p('Layar ketiga paling sering tidak dibuat. Catatan yang ditolak server tidak boleh lenyap diam-diam. Orang yang mencatatnya perlu diberi tahu, dan perlu punya sesuatu yang bisa dilakukan.') },
      { id: 'aturan', title: 'Pilih aturan tabrakan bersama pemilik proses', body:
        p('Banyak aplikasi memakai aturan “yang terakhir menang” karena paling gampang ditulis. Aturan itu lumayan untuk catatan pribadi. Untuk pinjaman, stok, atau uang, ia bisa menghapus kejadian yang nyata-nyata terjadi.',
          'Untuk perpustakaan keliling, kepala layanan mungkin berkata, “Terima saja dua-duanya, bukunya sudah telanjur di tangan orang. Beri tanda supaya kami menghubungi keluarganya.” Itu keputusan pelayanan, dan jauh lebih baik daripada tebakan yang kamu tulis di kode.',
          'Cara lain adalah menghindari tabrakan sejak awal. Alih-alih menyimpan “sisa jatah: 0”, simpan kejadiannya: “kartu 118 meminjam buku A pukul 10.15”. Dua kejadian berbeda bisa disimpan berdampingan, sedangkan dua angka sisa akan saling menimpa.') +
        p('Keuntungan lainnya, catatan kejadian bisa ditelusuri. Ketika seorang anggota bertanya kenapa jatahnya habis, petugas dapat membacakan pinjamannya satu per satu.') },
      { id: 'benar', title: 'Kapan mitos ini nyaris benar', body:
        p('Ada data yang hampir tidak berubah dan hanya dibaca: panduan, kamus, peta rute, daftar kode wilayah. Untuk yang semacam ini, menyimpannya di HP memang membereskan sebagian besar urusan. Cukup perbarui sesekali dan sebutkan tanggalnya.',
          'Data yang hanya diubah oleh satu orang di satu perangkat juga relatif aman, misalnya konsep tulisan sebelum dikirim. Kerumitannya naik begitu ada dua penulis.') +
        ul('Hanya dibaca: simpan, tampilkan tanggal.',
          'Ditulis satu orang: simpan, antrekan, tampilkan status.',
          'Ditulis banyak orang: sepakati aturan tabrakannya dulu, baru tulis kodenya.') +
        p('Menyimpan di HP tetap layak dikerjakan. Hitung saja sebagai awal pekerjaan, lalu beri tahu pemilik jadwal bahwa ada dua bagian lagi setelahnya.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w16-29-empat-gangguan-satu-tombol',
    title: 'Empat Gangguan untuk Satu Tombol Kirim',
    excerpt: 'Ambil satu tombol yang mengirim data, lalu ganggu dengan empat cara. Contoh lengkap pada tombol Setor bank sampah, dari catatan hasil sampai perbaikannya.',
    tags: ['Pengujian', 'Offline'],
    lead: 'Siapkan satu HP, satu tombol, dan akses untuk melihat data di server uji. Dalam waktu kurang dari satu jam, kamu akan tahu apakah tombol itu bisa dipercaya di luar ruangan.',
    sections: [
      { id: 'pilih', title: 'Pilih tombolnya', body:
        p('Carilah tombol yang mengubah sesuatu di server dan merugikan orang bila gagal atau terjadi dua kali. Contoh di sini adalah tombol Setor di aplikasi bank sampah: petugas menimbang botol bekas, mengetik beratnya, lalu menekan Setor dan saldo warga bertambah.',
          'Pakai server uji dan warga tiruan. Catat saldo awalnya, misalnya Rp10.000, dan nilai setoran percobaannya, misalnya Rp2.000. Karena angkanya diketahui, saldo akhir langsung bercerita.') },
      { id: 'jalan', title: 'Jalankan empat gangguan', body:
        ol(`${b('Tekan saat mode pesawat menyala.')} Permintaan tidak sempat berangkat. Kamu menguji apakah layar jujur dan isian tetap ada.`,
          `${b('Tekan, lalu nyalakan mode pesawat sebelum selesai.')} Perlambat jaringan dulu supaya kamu punya waktu. Ini yang paling menarik, karena server mungkin sudah menerima dan jawabannya tidak sampai.`,
          `${b('Tekan dengan jaringan lambat, lalu tekan lagi.')} Kamu meniru orang yang mengira tombolnya tidak bekerja.`,
          `${b('Tekan, lalu tutup paksa aplikasinya.')} Buka lagi dan lihat apakah aplikasi masih ingat setoran yang sedang dikirim.`) +
        p('Kembalikan saldo ke angka awal sebelum pindah ke gangguan berikutnya. Setelah tiap gangguan, sambungkan lagi jaringan dan tunggu sebentar. Antrean yang baik memang bekerja pada saat itu.') },
      { id: 'periksa', title: 'Selalu periksa dua tempat', body:
        p('Layar bisa berkata gagal sementara saldonya bertambah. Kalau kamu hanya melihat salah satunya, separuh masalah lolos. Catat keduanya dalam satu tabel. Ini contoh hasil dari versi pertama tombol Setor:') +
        table(['Gangguan', 'Kata layar', 'Saldo di server', 'Penilaian'],
          ['1. Tanpa jaringan', '“Terjadi kesalahan”, berat terhapus', 'Rp10.000', 'Isian hilang'],
          ['2. Putus di tengah', '“Gagal, coba lagi”', 'Rp12.000', 'Layar keliru'],
          ['2b. Dicoba lagi', '“Berhasil”', 'Rp14.000', 'Setoran ganda'],
          ['3. Dua ketukan', '“Berhasil”', 'Rp14.000', 'Setoran ganda'],
          ['4. Ditutup paksa', 'Halaman depan', 'Rp12.000', 'Petugas tidak tahu']) +
        p('Baris 2b wajib dicoba. Pesan “coba lagi” adalah ajakan, dan orang yang patuh mengikutinya justru mendapat saldo yang salah.') },
      { id: 'baca', title: 'Baca hasilnya sebagai satu masalah', body:
        p('Lima baris itu tampak seperti lima bug. Sebenarnya sebagian besar berpangkal pada satu hal: ' + b('server tidak bisa mengenali bahwa dua kiriman adalah setoran yang sama.') + ' Ia menerima “tambah Rp2.000” dua kali, dan menurut catatannya itu dua kejadian.',
          'Perbaikannya adalah memberi setiap setoran nomor unik yang dibuat di HP ketika formulir mulai diisi. Kiriman ulang membawa nomor yang sama, dan server menjawab dengan hasil lama.') +
        pre('POST /setoran\n{\n  "id": "b7e2-51",      // dibuat di HP, tetap sama saat dikirim ulang\n  "warga": 118,\n  "gram": 4000\n}\n\nServer:\n  id belum ada  -> simpan, tambah saldo, jawab hasilnya\n  id sudah ada  -> jangan tambah lagi, jawab hasil yang tersimpan') +
        p('Beri aturan unik pada kolom ' + c('id') + ' di basis data, dan simpan setoran bersama perubahan saldo dalam satu transaksi. Pemeriksaan “sudah ada atau belum” di kode saja bisa kebobolan bila dua kiriman tiba hampir bersamaan.',
          'Menonaktifkan tombol setelah ditekan tetap berguna supaya orang tidak bingung. Namun, ia hanya mencegah ketukan ganda pada layar itu. Ia tidak menolong ketika aplikasinya ditutup lalu dibuka lagi.') +
        p('Kalau antreannya sudah ada di aplikasimu, periksa juga nomor uniknya setelah aplikasi dibuka ulang. Nomor harus ikut tersimpan bersama setorannya. Nomor baru untuk setoran lama akan mengembalikan masalah yang tadi.') },
      { id: 'ulang', title: 'Ganggu sekali lagi', body:
        p('Setelah diperbaiki, jalankan keempat gangguan dengan urutan yang sama. Hasil yang kamu cari terlihat seperti ini.') +
        vs('Tombol Setor, sebelum dan sesudah', 'Versi pertama', 'Versi perbaikan',
          ['“Terjadi kesalahan”', '“Tersimpan di HP, dikirim saat ada sinyal”'],
          ['Berat terhapus', 'Berat tetap ada'],
          ['Saldo Rp14.000', 'Saldo Rp12.000 di semua percobaan'],
          ['Kembali ke depan', 'Setoran tampil sebagai “menunggu”']) +
        checks('Sebelum tombol ini kamu percaya',
          'Keempat gangguan sudah dijalankan, ditambah satu kali “coba lagi”.',
          'Layar dan server dibandingkan setiap kali.',
          'Saldo bertambah tepat satu kali di semua percobaan.',
          'Isian tidak hilang saat pengiriman gagal.',
          'Petugas bisa melihat setoran yang masih menunggu.',
          'Langkahnya ditulis supaya orang lain bisa mengulang.') },
      { id: 'batas', title: 'Tidak semua tombol perlu', body:
        p('Tombol Cari atau Muat Ulang hanya membaca data. Menekannya dua kali tidak merugikan siapa pun, jadi cukup pastikan pesannya jelas saat gagal. Simpan empat gangguan ini untuk tombol yang memindahkan uang, stok, jadwal, atau janji.',
          'Mulai hari ini dari satu tombol. Kalau kamu ragu memilih, tanyakan: tombol mana yang paling membuatmu cemas bila ditekan dua kali?') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w16-30-fitur-yang-perlu-dikurangi',
    title: 'Fitur Bagus Mana yang Perlu Kamu Kurangi?',
    excerpt: 'Mengurangi fitur yang disukai orang terasa seperti langkah mundur. Panduan bertanya: siapa yang diuntungkan, siapa yang membayar, siapa yang belum diajak bicara.',
    tags: ['Refleksi', 'Kompromi'],
    lead: 'Pikirkan satu bagian aplikasimu yang selalu mendapat pujian saat dipamerkan. Sekarang bayangkan bagian itu berjalan di paket data yang tinggal sedikit.',
    sections: [
      { id: 'video', title: 'Video yang langsung berputar', body:
        p('Contoh untuk menemani renunganmu adalah aplikasi kursus memasak. Setiap resep dibuka dengan video yang berputar sendiri dalam mutu tinggi. Di ruang rapat, tampilannya memukau.',
          'Di dapur, orang membuka resep yang sama untuk ketiga kalinya hanya untuk melihat takaran garam. Video yang sama diunduh lagi, kuota terpakai, dan daftar bahan terdorong ke bawah layar. Fitur itu bagus. Ia juga sedang mengambil tempat, data, dan perhatian dari hal yang dicari orang.',
          'Mungkin kamu punya fitur serupa. Pertanyaan berikut membantu menemukannya tanpa harus membencinya.') +
        p('Kuncinya ada pada kata “perlu”. Kamu tidak sedang mencari fitur yang buruk. Fitur buruk mudah dibuang. Yang sulit adalah fitur yang baik di satu keadaan dan mengganggu di keadaan lain.') },
      { id: 'siapa', title: 'Siapa menikmati, siapa membayar?', body:
        p('Pertanyaan pertama: ' + b('siapa yang paling senang dengan fitur ini, dan siapa yang menanggung biayanya?') + ' Biaya bisa berupa baterai, kuota, waktu tunggu, atau ruang di layar.') +
        ul(`${b('Orangnya sama.')} Biarkan orang itu memilih. Sebuah setelan sederhana sering sudah cukup.`,
          `${b('Orangnya berbeda.')} Di sini kamu perlu waspada. Yang menikmati akan membela fitur ini di rapat, sedangkan yang membayar biasanya tidak diundang.`,
          `${b('Yang paling senang adalah timmu sendiri.')} Akui saja. Banyak hal dipertahankan karena dulu sulit dibuat.`) +
        p('Untuk video tadi, yang menikmati adalah bagian pemasaran dan pengunjung baru. Yang membayar adalah murid lama yang memasak setiap hari.') },
      { id: 'peta', title: 'Letakkan fiturmu di peta', body:
        p('Pertanyaan kedua: ' + b('seberapa sering fitur ini menolong, dan seberapa berat bebannya?') + ' Jangan mencari angka yang rapi. Cukup letakkan secara kasar.') +
        quad('Di mana fiturmu berada?', 'Kotak yang disorot layak dibicarakan lebih dulu. Isinya contoh dari aplikasi kursus memasak.',
          ['Jarang menolong', 'Sering menolong'], ['Beban berat', 'Beban ringan'],
          [['Kurangi', 'Video berputar sendiri di tiap kunjungan'], ['Ringankan', 'Foto langkah, perkecil ukurannya'], ['Biarkan', 'Lencana ulang tahun'], ['Jaga', 'Daftar bahan dan takaran']], 0) +
        p('Kalau semua fiturmu mendarat di kolom kanan, periksa lagi ukuranmu. Ada kemungkinan kamu menilai dari niat pembuatnya, belum dari pemakaian orang.') +
        p('Setelah menempatkannya, minta satu orang dari sisi lain melakukan hal yang sama tanpa melihat hasilmu. Kalau kalian menaruh fitur yang sama di kotak berbeda, selisih itulah bahan obrolan yang paling berguna.') },
      { id: 'kurangi', title: 'Mengurangi punya banyak bentuk', body:
        p('Pertanyaan ketiga: ' + b('apa versi yang lebih ringan dari fitur ini?') + ' Orang sering menolak pengurangan karena membayangkan penghapusan. Padahal ada beberapa anak tangga di antaranya.') +
        table(['Bentuk', 'Pada video resep', 'Yang hilang'],
          ['Tunda', 'Diputar setelah ditekan', 'Kesan pertama'],
          ['Perkecil', 'Mutu rendah saat memakai kuota', 'Ketajaman'],
          ['Jarangkan', 'Otomatis hanya pada kunjungan pertama', 'Konsistensi'],
          ['Pindahkan', 'Di bawah daftar bahan', 'Perhatian'],
          ['Hapus', 'Tinggal foto', 'Penjelasan gerak tangan']) +
        p('Tulis kolom ketiga dengan jujur. Kalau kamu menyodorkan pilihan seolah tidak ada yang hilang, orang yang kehilangan akan menemukannya sendiri dan berhenti mempercayai penjelasanmu.') },
      { id: 'keberatan', title: 'Siapa yang akan keberatan?', body:
        p('Pertanyaan keempat: ' + b('siapa yang akan protes, dan sudahkah kamu mendengarnya sebelum memutuskan?')) +
        ul(`${b('Kamu bisa menyebut namanya, dan sudah bicara.')} Tinggal menyepakati ukuran keberhasilan dan tanggal meninjau ulang.`,
          `${b('Kamu bisa menyebutnya, tetapi sengaja menundanya.')} Rasa enggan itu petunjuk bahwa pertukarannya memang berarti baginya. Datangi hari ini.`,
          `${b('Kamu yakin tidak ada.')} Coba umumkan rencananya di grup, lalu tunggu sehari. Orang yang diam di rapat kadang menjawab lewat pesan.`) +
        p('Saat bicara, bawalah kebutuhan keduanya. Pihak pemasaran ingin pengunjung baru terpikat. Murid lama ingin takarannya cepat terbaca. Dua kebutuhan itu bisa hidup bersama kalau video otomatis dibatasi untuk kunjungan pertama. Kesepakatan seperti ini baru muncul ketika yang dibahas adalah kebutuhan, dan bentuk fiturnya boleh bergeser.') },
      { id: 'langkah', title: 'Coba dengan jalan pulang', body:
        p('Pertanyaan terakhir: ' + b('bagaimana kamu tahu kalau pengurangan ini keliru?') + ' Tentukan tandanya sebelum mulai. Misalnya, murid baru jadi jarang menyelesaikan resep pertama. Kalau tanda itu muncul, kembalikan.',
          'Ada fitur yang sebaiknya tidak kamu sentuh hanya demi ringan. Peringatan alergi, konfirmasi pembayaran, dan bantuan bagi pembaca layar mungkin jarang dipakai kebanyakan orang, tetapi sangat berarti bagi yang membutuhkannya. Jarang dipakai dan tidak penting adalah dua penilaian yang terpisah.',
          'Untuk langkah berikutnya, tulis satu kalimat: “Aku akan mengurangi ____ supaya ____ lebih baik, dan yang perlu kuajak bicara adalah ____.” Kalau ketiga bagian itu terisi, kirimkan kalimatnya kepada orang di bagian terakhir. Percakapan setelahnya hampir pasti lebih baik daripada kejutan setelah rilis.') },
    ],
  },
];
