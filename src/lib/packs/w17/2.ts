import { p, ul, ol, b, quote, table, vs, checks, story, chat, hub, fig, row, node, arr, loop, receipt, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w17-07-mungkin-sudah-hilang-sendiri',
    title: '“Mungkin Sudah Hilang Sendiri” dan Harga di Baliknya',
    excerpt: 'Bug muncul sekali lalu lenyap, dan ada kalimat sopan untuk menutup tiketnya. Sebelum memakainya, lihat apa yang ikut tertutup bersama kalimat itu.',
    tags: ['Debugging', 'Kerja tim'],
    lead: 'Tidak ada yang berbohong ketika berkata “mungkin sudah hilang sendiri”. Kalimat itu hanya terlalu nyaman untuk dibiarkan lewat tanpa diperiksa.',
    sections: [
      { id: 'tawaran', title: 'Tawaran yang sulit ditolak', body:
        p('Sebuah usaha laundry melaporkan bahwa satu nota tercetak dua kali dengan nomor berbeda. Pelanggan yang datang mengambil cucian diminta membayar dua kali. Kamu sempat melihatnya terjadi sekali di aplikasi, tadi siang. Sejak itu, sebanyak apa pun nota yang kamu buat, hasilnya selalu satu.',
          'Hari sudah sore. Rekanmu menutup laptop dan berkata, “Mungkin tadi servernya lagi aneh. Sudah hilang sendiri.” Kamu ingin setuju. Tiket yang ditutup dengan “tidak bisa ditiru” hampir tidak pernah dipertanyakan, dan masih ada pekerjaan lain yang jelas ujungnya.',
          'Kalimat itu berisi dua pernyataan yang berbeda bobotnya. “Aku tidak melihatnya lagi” adalah pengamatan yang jujur. “Sudah hilang” adalah kesimpulan tentang sistem, dan belum ada yang memeriksanya.') },
      { id: 'riwayat', title: 'Buka riwayat sebelum menutup', body:
        p('Ada kebiasaan murah yang sering mengubah keputusan: cari tiket lama dengan kata kunci yang sama. Cari “nota ganda”, “dobel”, “tercetak dua kali”, juga istilah yang dipakai layanan pelanggan. Kata yang dipakai pelapor jarang sama dengan kata yang dipakai tim.') +
        story('Riwayat satu bug laundry', 'Contoh riwayat. Setiap penutupan terasa wajar kalau dibaca sendirian.',
          { at: 'Maret', title: 'Laporan pertama', text: 'Satu cabang mengeluh nota dobel. Dicoba lima kali, normal.', tag: 'ditutup', mood: 'down' },
          { at: 'Mei', title: 'Laporan kedua', text: 'Cabang lain. Diduga kasir menekan tombol dua kali.', tag: 'ditutup', mood: 'down' },
          { at: 'Hari ini', title: 'Laporan ketiga', text: 'Pelanggan ditagih dua kali. Kamu melihatnya sendiri satu kali.' },
          { at: 'Setelahnya', title: 'Dibaca berjajar', text: 'Ketiganya terjadi di cabang yang internetnya sering putus.', tag: 'pola', mood: 'up' }) +
        p('Satu tiket tampak seperti kebetulan. Tiga tiket yang dibaca berdampingan mulai membentuk pola. Bug itu ternyata tidak pernah pergi. Ia bertemu orang yang berbeda setiap dua bulan, dan setiap orang mengira dirinya yang pertama.',
          'Pencarian ini hanya butuh beberapa menit. Kalau hasilnya nihil, tulis kata kunci yang sudah kamu pakai. Kalau ada yang cocok, kamu baru saja memperoleh data tambahan tanpa melakukan satu percobaan pun.') },
      { id: 'kenapa', title: 'Kenapa bug jarang pulih tanpa sebab', body:
        p('Kode yang salah tetap salah saat tidak ada yang menjalankannya. Kalau tidak ada yang memasang versi baru, baris yang membuat nota ganda siang tadi masih duduk di tempat yang sama malam ini. Yang berubah adalah keadaan di sekitarnya.',
          'Pada contoh laundry, keadaan itu mudah dibayangkan. Kasir menekan Simpan saat sinyal putus. Aplikasi menyimpan nota di perangkat, lalu mengirimkannya. Server sudah menerimanya, tetapi jawabannya tidak pernah sampai. Ketika sinyal kembali, aplikasi mengira kirimannya gagal dan mengirim sekali lagi. Lahirlah nota kedua.',
          'Di kantormu sinyal bagus, jadi bugnya “hilang”. Di cabang yang berada di lantai bawah sebuah ruko, ia masih bekerja seperti biasa. Menutup tiket dari kantor sama dengan menyatakan jalan tidak berlubang karena halaman rumahmu rata.') },
      { id: 'biaya', title: 'Siapa yang membayar penutupan itu', body:
        receipt('Nota untuk satu kalimat penutup', 'Penutupan tiket terasa gratis karena tagihannya dikirim ke alamat lain.', 'Lebih mahal dari satu sore',
          ['Pelanggan', 'Ditagih dua kali, lalu berdebat'],
          ['Kasir', 'Dituduh menekan dua kali'],
          ['Layanan pelanggan', 'Meminta maaf tanpa penjelasan'],
          ['Penyelidik berikutnya', 'Mulai lagi dari nol']) +
        p('Baris terakhir paling mudah dicegah. Kamu mungkin tidak punya waktu untuk memecahkan bug ini. Kamu selalu punya waktu untuk memastikan orang berikutnya tidak perlu memulai dari halaman kosong.') },
      { id: 'pilihan', title: 'Tiga pilihan yang lebih jujur', body:
        p('Menolak kalimat “hilang sendiri” tidak berarti kamu harus begadang. Ada tiga pilihan, dan ketiganya boleh diambil:') +
        ol(b('Lanjut mencari,') + ' kalau akibatnya menyentuh uang, kesehatan, atau data orang, dan kamu masih punya arah untuk dicoba.',
          b('Tunda dengan catatan,') + ' kalau waktumu habis. Tiketnya tetap terbuka dengan status “penyebab belum diketahui” dan daftar hal yang sudah dicoba.',
          b('Pasang jebakan,') + ' kalau kamu kehabisan ide. Tambahkan catatan log di titik yang dicurigai, supaya kemunculan berikutnya membawa keterangan lebih banyak.') +
        p('Untuk nota laundry, pilihan ketiga cukup ringan: catat nomor perangkat, jam, dan tanda pengenal setiap kiriman. Kalau nota ganda muncul lagi, kamu langsung tahu apakah keduanya berasal dari ketukan yang sama.') },
      { id: 'batas', title: 'Saat kalimat itu benar', body:
        p('Kadang bug memang berhenti karena ada yang berubah tanpa kamu ketahui: penyedia layanan luar memperbaiki sistemnya, seseorang memasang versi baru, atau data yang rusak sudah dibetulkan tim lain. Itu mungkin terjadi, dan bisa diperiksa. Lihat catatan rilis, tanya di grup, cocokkan jamnya.',
          'Kalau kamu menemukan perubahannya, tulis “berhenti setelah perubahan ini, pada jam ini”. Kalau tidak, tulis bahwa kamu belum tahu. Mengaku belum tahu mungkin terasa kurang rapi. Bagi orang yang membuka tiket itu dua bulan lagi, justru kalimat itulah yang mengatakan bahwa pencariannya masih layak dilanjutkan.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w17-08-saat-mengetik-kalimat-penutup-tiket',
    title: 'Saat Kamu Mulai Mengetik Kalimat Penutup Tiket',
    excerpt: 'Kursor berkedip di kolom alasan penutupan, dan kamu mencari kata yang sopan. Itu saat yang tepat untuk berhenti sepuluh menit. Ini isinya.',
    tags: ['Kebiasaan kerja', 'Dokumentasi'],
    lead: '“Sudah dicoba, berjalan normal, silakan dibuka kembali bila terulang.” Kalimatnya mulus. Mungkin terlalu mulus, karena sudah pernah dipakai orang lain.',
    sections: [
      { id: 'momen', title: 'Momen yang sering tidak disadari', body:
        p('Ada laporan dari sebuah sekolah: pembayaran SPP seorang siswa tercatat atas bulan yang salah. Bendahara sudah membetulkannya dengan tangan. Kamu mencoba beberapa pembayaran dan semuanya masuk ke bulan yang benar. Sekarang kamu berada di kolom terakhir, memilih alasan penutupan.',
          'Momen ini tidak terasa seperti keputusan. Ia terasa seperti administrasi, urusan kecil di ujung pekerjaan. Padahal di sinilah sebuah pertanyaan terbuka diubah menjadi pertanyaan yang dianggap sudah dijawab.',
          'Setelah tiketnya tertutup, tidak ada lagi yang mengingatkan siapa pun. Bendahara mengira tim sudah menemukan penyebabnya. Tim mengira bendahara tidak mengalaminya lagi. Dua pihak sama-sama tenang karena salah membaca satu sama lain.') +
        chat('Percakapan menjelang tiket ditutup', 'Tidak ada yang salah dari nada bicaranya. Coba cari bagian yang sudah dibuktikan.',
          { who: 'Rekan', text: 'SPP salah bulan itu masih muncul?' },
          { who: 'Kamu', text: 'Sudah kucoba, normal terus.', me: true },
          { who: 'Rekan', text: 'Berarti sudah sembuh. Tutup saja, biar papan kita bersih.' },
          { who: 'Kamu', text: 'Oke.', me: true }) },
      { id: 'terjadi', title: 'Apa yang sebenarnya kamu cari', body:
        p('Kalau kamu sedang mencari kata yang pas, tanyakan kenapa kata itu perlu dicari. Tiket yang penyebabnya sudah jelas mudah ditulis: ini penyebabnya, ini perubahannya, ini buktinya. Kalimat yang harus dihaluskan biasanya sedang menutupi lubang.',
          'Dorongan untuk menutup juga datang dari luar bug itu sendiri. Papan kerja terlihat lebih baik saat kolomnya kosong. Laporan mingguan menghitung tiket yang selesai. Tidak ada kolom yang menghitung tiket yang ditutup terlalu cepat, jadi dari jauh keduanya terlihat sama.',
          'Menyadari dorongan ini sudah cukup membantu. Kamu bisa tetap ingin pulang, tetap ingin papan yang rapi, dan tetap menulis keadaan yang sebenarnya.') },
      { id: 'tanda', title: 'Tanda dalam pilihan katamu', body:
        p('Baca ulang draf penutupmu dan cari kata-kata ini:') +
        table(['Kata', 'Yang mungkin disembunyikan'],
          ['“Normal”', 'Normal dengan data apa, di perangkat apa?'],
          ['“Kemungkinan”', 'Ada dugaan yang belum diperiksa.'],
          ['“Sesaat”', 'Lamanya tidak diketahui.'],
          ['“Bila terulang”', 'Kamu sendiri menduga ia akan kembali.']) +
        p('Baris terakhir paling jujur sekaligus paling lucu. Orang yang yakin sebuah masalah selesai jarang menyertakan petunjuk untuk membukanya kembali. Kalau salah satu kata itu muncul, kamu belum perlu membuktikan apa pun. Cukup jawab pertanyaan di kolom kanan, lalu lihat apakah penutupnya masih terasa pantas.') },
      { id: 'sepuluh', title: 'Sepuluh menit sebelum menekan Tutup', body:
        ol(b('Menit pertama: hapus drafnya.') + ' Ganti dengan satu kalimat pengamatan. “Salah bulan terjadi satu kali, pada pembayaran tanggal 31, belum berhasil diulang.”',
          b('Menit kedua sampai keempat: cari saudaranya.') + ' Telusuri tiket lama dengan kata yang dipakai bendahara, misalnya “SPP dobel” atau “bulan loncat”.',
          b('Menit kelima sampai ketujuh: selamatkan bukti yang bisa kedaluwarsa.') + ' Log server sering dihapus otomatis setelah beberapa hari atau minggu. Salin potongan pada jam kejadian ke tiket, setelah menyamarkan data pribadi.',
          b('Menit kedelapan: tanya satu hal ke pelapor.') + ' Pilih pertanyaan yang jawabannya akan hilang dari ingatan, seperti “Waktu itu Ibu membayar beberapa bulan sekaligus?”',
          b('Dua menit terakhir: pilih status.') + ' Kalau penyebabnya belum diketahui, status yang benar adalah belum diketahui, walaupun kamu tidak mengerjakannya lagi hari ini.') +
        p('Pada contoh ini, tanggal 31 adalah petunjuk yang hampir terbuang. Banyak kode menghitung “bulan berikutnya” dengan menambah satu pada angka bulan. Dari 31 Januari, hasilnya 31 Februari, dan di sebagian bahasa pemrograman tanggal yang tidak ada itu meluap menjadi awal Maret. Percobaanmu tadi dilakukan pada tanggal 12, sehingga wajar kalau semuanya tampak sehat.') },
      { id: 'balas', title: 'Balasan untuk rekan yang ingin papannya bersih', body:
        p('Rekanmu punya alasan yang masuk akal. Papan yang penuh memang melelahkan. Tawarkan bentuk yang menjaga keduanya:') +
        quote('“Belum kuanggap sembuh, penyebabnya belum ketemu. Kupindahkan ke kolom Dipantau dengan catatan tanggal 31 dan potongan lognya. Akhir bulan kucoba lagi sepuluh menit. Kalau tetap nihil, kita putuskan bersama.”') +
        p('Balasan itu memberi tempat, waktu, dan batas. Papan tetap terbaca, dan bugnya tidak menyamar sebagai pekerjaan yang selesai.') },
      { id: 'kecuali', title: 'Kapan boleh langsung ditutup', body:
        p('Tutup tanpa ragu kalau laporan itu ternyata salah paham dan pelapornya setuju, kalau fiturnya sudah dihapus, atau kalau penyebabnya sudah diperbaiki lewat tiket lain yang bisa kamu tautkan. Untuk bug yang akibatnya sangat ringan, menutup dengan alasan “diketahui, tidak dikerjakan” juga sah.',
          'Yang membedakan adalah alasan yang tertulis. Seseorang harus bisa membaca tiketmu dan tahu apakah kamu berhenti karena selesai, karena tidak sepadan, atau karena kehabisan waktu. Ketiganya wajar, asalkan tidak ditulis dengan kalimat yang sama.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w17-09-kode-sama-hasil-berbeda-empat-pintu',
    title: 'Kode Sama, Hasil Berbeda: Empat Pintu untuk Diperiksa',
    excerpt: 'Kalau kode tidak berubah tetapi hasilnya berubah, penyebabnya ada di data, waktu, urutan, atau lingkungan. Ini cara membuka pintunya satu per satu.',
    tags: ['Debugging', 'Pemecahan masalah'],
    lead: '“Padahal tidak ada yang kuubah.” Kalimat ini biasanya diucapkan dengan nada putus asa. Kalau didengarkan baik-baik, ia adalah petunjuk pertama yang bagus.',
    sections: [
      { id: 'prinsip', title: 'Mengubah kebingungan menjadi daftar', body:
        p('Program menerima keadaan dan menghasilkan keadaan baru. Kalau instruksinya sama persis dan seluruh keadaan awalnya sama persis, hasilnya juga sama. Maka saat hasilnya berbeda padahal kodenya tetap, pasti ada bagian dari keadaan awal yang berbeda, entah kamu melihatnya atau tidak.',
          'Kabar baiknya, bagian itu bisa dikelompokkan. Pencarianmu menyempit dari “apa saja” menjadi empat tempat.') +
        hub('Empat pintu di sekitar kode', 'Kodenya diam. Yang berubah masuk lewat salah satu pintu.', 'Kode', 'tidak berubah',
          ['Data', 'Isi, ukuran, dan bentuk masukannya.'],
          ['Waktu', 'Jam, tanggal, dan siapa yang selesai lebih dulu.'],
          ['Urutan', 'Apa yang dilakukan sebelum langkah ini.'],
          ['Lingkungan', 'Perangkat, jaringan, dan setelan.']) },
      { id: 'contoh', title: 'Membuka pintu di jadwal klinik', body:
        p('Bayangkan aplikasi pendaftaran klinik. Kadang dokter gigi yang jelas praktik hari itu tampil sebagai “tidak tersedia”. Kode terakhir diubah tiga minggu lalu, dan keluhannya baru muncul kemarin.') +
        table(['Pintu', 'Pertanyaan', 'Cara cepat memeriksa'],
          ['Data', 'Apa bedanya dokter ini dengan yang lain?', 'Bandingkan dua baris jadwal berdampingan'],
          ['Waktu', 'Jam berapa saja keluhan muncul?', 'Setel jam perangkat ke waktu itu'],
          ['Urutan', 'Halaman apa yang dibuka sebelumnya?', 'Mulai dari aplikasi yang baru dibuka'],
          ['Lingkungan', 'Perangkat dan setelan siapa yang kena?', 'Coba akun dan HP pelapor, atau yang serupa']) +
        p('Misalkan semua keluhan masuk sebelum pukul tujuh pagi. Pintu waktu langsung menjadi yang paling menarik. Pukul tujuh pagi di Jakarta adalah pukul nol di waktu UTC. Kalau server menentukan “hari ini” dengan UTC, maka sebelum pukul tujuh ia masih menganggap hari kemarin, dan jadwal dokter hari ini belum berlaku.',
          'Lalu kenapa baru sekarang? Bisa jadi klinik baru saja membuka pendaftaran lebih pagi. Kodenya sama, kebiasaannya yang bergeser.',
          'Perhatikan bahwa tidak semua pintu harus dibuka sampai tuntas. Satu fakta kecil, yaitu jam laporan, sudah membuat tiga pintu lain bisa menunggu.') },
      { id: 'domain-lain', title: 'Bolu yang bantat dengan resep yang sama', body:
        p('Siapa pun yang pernah membuat kue mengenal masalah ini. Resepnya tidak berubah, tetapi hari ini bolunya bantat. Orang yang berpengalaman jarang menyalahkan resep lebih dulu. Ia memeriksa telurnya dingin atau tidak, pengembangnya sudah lama dibuka atau belum, kapan adonan masuk oven, dan apakah ovennya sudah panas.',
          'Pintunya kurang lebih sama: bahan, waktu, urutan, dan alat. Mengganti resep saat penyebabnya ada di oven hanya menghasilkan resep baru yang juga bantat. Hal serupa terjadi ketika kode ditulis ulang padahal yang berbeda adalah datanya.',
          'Kue juga mengajarkan pentingnya pembanding. Kamu tahu bolunya bantat karena pernah membuat yang mengembang. Simpan satu kasus yang berhasil sebagai rujukan, lalu bandingkan keduanya pintu demi pintu.') },
      { id: 'yakin', title: 'Pastikan kodenya memang sama', body:
        p('Prinsip ini berdiri di atas satu anggapan yang sering keliru. “Tidak ada yang berubah” kerap berarti “aku tidak mengubah apa-apa”. Sebelum membuka empat pintu, periksa anggapan itu dulu:') +
        ul('Pemakai mungkin menjalankan versi lama yang tersimpan di HP atau tembolok peramban.',
          'Sakelar fitur dan setelan jarak jauh bisa mengubah perilaku tanpa ada rilis.',
          'Pustaka pihak ketiga bisa ikut naik versi kalau versinya tidak dikunci.',
          'Layanan luar, seperti peta atau pembayaran, punya jadwal perubahannya sendiri.') +
        p('Sebutkan nomor versi yang dipakai pelapor, lalu bandingkan dengan milikmu. Langkah ini memakan dua menit dan kadang menyelesaikan segalanya.') },
      { id: 'retak', title: 'Batas prinsip ini', body:
        p('Empat pintu adalah alat untuk mencari, dan garis pemisahnya kabur. Jaringan lambat termasuk lingkungan, tetapi akibatnya muncul sebagai waktu. Data yang tertinggal di layar bisa disebut data atau urutan. Jangan berdebat soal namanya; yang penting semua kemungkinan pernah kamu lewati.',
          'Ada juga bug yang butuh dua pintu terbuka bersamaan, misalnya data besar pada jaringan lambat. Kalau setiap pintu yang diperiksa sendirian tampak bersih, mulai gabungkan dua yang paling mencurigakan.',
          'Terakhir, sebagian kode sengaja memakai angka acak. Di situ hasil yang berbeda memang diharapkan. Angka acaknya bisa diperlakukan sebagai data: catat nilainya, supaya percobaan yang sama dapat diputar ulang.') },
      { id: 'pakai', title: 'Mulai dari pintu yang paling murah', body:
        p('Tidak ada kewajiban memeriksa sesuai urutan tabel. Mulai dari yang paling cepat dijawab dengan bukti yang sudah ada. Jam laporan sudah tertulis di tiket, jadi waktu bisa diperiksa tanpa menyentuh aplikasi. Data pelapor bisa dibandingkan dengan satu kueri.',
          'Lain kali kamu mendengar “padahal tidak ada yang kuubah”, balas dengan pertanyaan yang ramah: ' + b('“Baik, kalau begitu apa yang berubah tanpa kita ubah?”') + ' Percakapannya langsung bergerak ke arah yang bisa diperiksa.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w17-10-mitos-bug-bisa-sembuh-sendiri',
    title: 'Mitos: Bug Bisa Sembuh Sendiri',
    excerpt: 'Bug berhenti muncul dan semua orang lega. Kode tidak punya kekebalan tubuh, jadi apa yang sebenarnya hilang? Kenali pemicu yang hanya sedang libur.',
    tags: ['Debugging', 'Cara berpikir'],
    lead: 'Flu sembuh dengan istirahat. Luka kecil menutup sendiri. Tidak heran kalau kita berharap aplikasi yang tadi pagi sakit akan membaik setelah makan siang.',
    sections: [
      { id: 'terasa', title: 'Kenapa kata “sembuh” terasa pas', body:
        p('Kata yang kamu pakai membentuk harapanmu. Aplikasi “sakit”, server “capek”, lalu semuanya “sembuh”. Bahasa ini akrab dan sering kali terbukti: kamu menunggu sebentar, memuat ulang, dan masalahnya memang hilang.',
          'Tubuh punya mekanisme perbaikan. Kode tidak punya. Tidak ada sel yang bekerja di malam hari untuk membetulkan syarat yang keliru. Kalau gejalanya berhenti tanpa ada yang mengubah kode, yang berhenti adalah ' + b('pertemuan antara kode itu dan pemicunya') + '.') },
      { id: 'pemicu', title: 'Bug butuh dua hal untuk terlihat', body:
        p('Ambil contoh situs penjualan tiket bioskop. Pada malam film besar tayang perdana, satu kursi terjual kepada dua orang. Esok paginya semua normal, dan tetap normal selama berminggu-minggu.') +
        fig('Dari kelemahan menjadi kejadian', 'Kotak pertama selalu ada. Kotak kedua datang dan pergi.',
          row(node('Kelemahan', 'kursi tidak dikunci saat dipilih'), arr('+'), node('Pemicu', 'dua orang membayar bersamaan', true), arr(), node('Kejadian', 'satu kursi, dua tiket')),
          loop('Pemicu pergi, kelemahan tetap tinggal sampai ada yang mengubahnya')) +
        p('Di hari biasa, jarang ada dua orang yang menginginkan kursi yang sama pada detik yang sama. Kelemahannya masih ada, hanya tidak ada yang menyentuhnya. Layarnya pun tidak memberi tanda apa-apa, karena dari sudut pandang aplikasi setiap pembelian tampak sah. Film besar berikutnya akan mengundang keduanya bertemu lagi, kali ini mungkin dengan penonton yang lebih banyak.') },
      { id: 'libur', title: 'Pemicu yang sedang libur', body:
        p('Kalau bug berhenti, coba tebak pemicunya sedang berada di mana. Beberapa tersangka punya kebiasaan yang mudah dikenali:') +
        table(['Pemicu', 'Kapan pergi', 'Kapan kembali'],
          ['Beban tinggi', 'Setelah jam ramai', 'Promo, gajian, hari libur'],
          ['Tanggal tertentu', 'Besoknya', 'Akhir bulan, akhir tahun'],
          ['Memori yang menumpuk', 'Setelah server dinyalakan ulang', 'Beberapa hari kemudian'],
          ['Data yang aneh', 'Setelah dibetulkan manual', 'Saat orang lain mengisi hal serupa'],
          ['Tembolok yang basi', 'Setelah masa simpannya habis', 'Perubahan data berikutnya']) +
        p('Kolom terakhir berguna sebagai kalender. Kalau dugaanmu akhir bulan, kamu tahu persis kapan harus menyalakan pemantauan dan siapa yang sebaiknya tidak cuti.',
          'Baris ketiga paling sering mengecoh. Menyalakan ulang server memang menghilangkan gejalanya, sehingga tampak seperti obat. Coba catat berapa lama sampai gejala itu kembali. Kalau jaraknya hampir selalu sama, ada sesuatu yang menumpuk di antara dua kali penyalaan.') },
      { id: 'biaya', title: 'Apa yang dirusak oleh kata itu', body:
        p('Kerugian terbesarnya adalah waktu yang dipilihkan untukmu. Bug yang dibiarkan “sembuh” kembali pada saat pemicunya paling kuat, yaitu ketika pemakai paling ramai dan tim paling sibuk. Kamu menukar penyelidikan di hari Rabu yang tenang dengan gangguan pada malam tayang perdana.',
          'Ada juga petunjuk yang membusuk. Log dihapus, orang yang melapor lupa rinciannya, dan server sudah dinyalakan ulang. Saat bug yang sama datang lagi, kamu berdiri di titik awal yang sama dengan bukti yang sama sedikitnya.',
          'Terakhir, kata “sembuh” menular. Sekali diterima, ia menjadi kebiasaan tim: nyalakan ulang, tunggu, lupakan. Lama-lama menyalakan ulang server setiap Senin pagi dianggap bagian dari pekerjaan, dan tidak ada yang ingat apa yang sebenarnya sedang ditutupi.') },
      { id: 'benar', title: 'Kapan bug memang berhenti dengan sendirinya', body:
        p('Mitos ini tidak salah seluruhnya. Dari kursimu, ada masalah yang benar-benar selesai tanpa campur tanganmu. Penyedia pembayaran memulihkan layanannya. Rekan di tim lain memasang perbaikan. Sistem yang dirancang tangguh mencoba ulang kiriman yang gagal dan berhasil pada percobaan kedua.',
          'Pada semua contoh itu tetap ada yang bekerja, entah orang atau mekanisme. Bedanya dengan “sembuh sendiri” adalah kamu bisa menunjuk apa yang terjadi. Percobaan ulang otomatis meninggalkan jejak di log. Perbaikan tim lain punya nomor rilis. Kalau tidak ada satu pun yang bisa ditunjuk, belum ada alasan untuk menganggapnya selesai.',
          'Ada pula keadaan ketika kamu memilih hidup bersama bug itu. Server yang dinyalakan ulang otomatis setiap malam bisa menjadi jalan tengah yang waras untuk sementara, selama tim menyebutnya jalan tengah dan menuliskan alasannya.') },
      { id: 'ganti', title: 'Kata yang lebih berguna', body:
        p('Ganti kata “sembuh” dengan salah satu dari tiga kalimat ini, sesuai apa yang kamu ketahui:') +
        ul('“Berhenti karena…” kalau kamu bisa menunjuk perubahannya.',
          '“Tidak terlihat sejak…” kalau kamu hanya punya pengamatan.',
          '“Diduga menunggu…” kalau kamu punya tersangka pemicu, misalnya antrean ramai.') +
        p('Kalimat ketiga adalah yang paling kuat, karena bisa diuji. Kalau kamu menduga dua pembayaran bersamaan, kamu tidak perlu menunggu film besar. Kirim dua pembayaran untuk kursi yang sama ke server latihan, hampir bersamaan, dan lihat apakah penyakit lama itu bangun lagi.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w17-11-meninggalkan-tiket-belum-terpecahkan',
    title: 'Cara Meninggalkan Tiket yang Belum Terpecahkan',
    excerpt: 'Waktu habis, penyebab belum ketemu. Dengan empat bagian catatan, orang berikutnya bisa melanjutkan pencarianmu tanpa mengulang semuanya dari nol.',
    tags: ['Dokumentasi', 'Kerja tim'],
    lead: 'Pendaki yang turun sebelum puncak masih bisa meninggalkan peta: jalur mana yang buntu, di mana ada air. Tiket yang belum selesai bisa diperlakukan sama.',
    sections: [
      { id: 'kasus', title: 'Kasus: stok obat yang menjadi minus', body:
        p('Di aplikasi sebuah apotek, stok satu obat batuk tercatat minus 3. Petugas sudah menghitung ulang rak dan membetulkan angkanya. Kamu mencari penyebabnya selama satu hari dan belum menemukannya. Besok kamu harus mengerjakan hal lain yang sudah dijanjikan.',
          'Berhenti di sini wajar. Yang perlu dijaga adalah hasil dari hari yang sudah terpakai. Kamu tidak pulang dengan tangan kosong: ada beberapa kemungkinan yang sudah kamu singkirkan, dan itu bernilai kalau ditulis.',
          'Sediakan sekitar dua puluh menit terakhir untuk menulis, selagi rinciannya masih segar. Kalau kamu terus mencoba sampai detik terakhir, percobaan pamungkas itu hampir pasti menggantikan catatan yang seharusnya kamu tinggalkan.') },
      { id: 'dicoba', title: 'Langkah 1: tulis yang sudah dicoba, lengkap dengan datanya', body:
        p('“Sudah dicoba penjualan biasa” belum cukup. Orang berikutnya perlu tahu persis apa yang kamu lakukan supaya bisa mempercayainya atau meragukannya.') +
        vs('Catatan yang bisa dilanjutkan', 'Kurang membantu', 'Bisa dilanjutkan',
          ['Jual obat: normal', 'Jual 2 dari stok 5, satu kasir, stok menjadi 3'],
          ['Retur aman', 'Retur 1 setelah penjualan, stok kembali 5'],
          ['Sudah cek log', 'Log 9 Juni pukul 10 sampai 12, tidak ada error'],
          ['Kayaknya kasir', 'Dua kasir pada jam itu, belum ditanya']) +
        p('Kolom kanan hanya sedikit lebih panjang. Isinya bisa diperiksa ulang, dan itulah yang membuatnya awet.') },
      { id: 'belum', title: 'Langkah 2: tulis yang belum dicoba', body:
        p('Bagian ini paling sering hilang, padahal kepalamu penuh dengannya pada sore hari. Tuangkan semua dugaan yang tersisa dan urutkan dari yang paling kamu curigai. Untuk stok apotek, daftarnya bisa seperti ini:') +
        ol('Dua kasir menjual obat yang sama pada saat hampir bersamaan.',
          'Penjualan dibuat ketika komputer kasir terputus dari internet, lalu dikirim belakangan.',
          'Obat dijual per tablet, sedangkan stoknya dihitung per strip.') +
        p('Tulis juga alasan singkat di belakang tiap dugaan. “Dua kasir, karena pada jam itu antrean panjang” memberi orang lain kesempatan untuk menilai apakah dugaanmu masih berlaku saat ia membacanya.',
          'Jangan menyaring dugaan yang terdengar konyol. Cukup letakkan di urutan bawah. Dugaan ketiga di atas mudah dianggap sepele, padahal selisih satuan bisa menghasilkan angka minus tanpa satu pun error di log.') },
      { id: 'muncul', title: 'Langkah 3: catat kemunculan dan tanda buka kembali', body:
        p('Kumpulkan setiap kemunculan yang diketahui: jam, cabang, siapa yang terdampak, dan tautan ke bukti. Setelah itu tentukan apa yang harus membuat tiket ini dibuka lagi. Tanda yang baik bisa dikenali oleh orang yang belum pernah membaca tiketnya.',
          '“Kalau terulang” terlalu kabur, karena tidak ada yang sedang melihat. Lebih baik titipkan pengamatannya ke sistem. Untuk apotek, satu peringatan otomatis saat ada stok di bawah nol sudah cukup. Kalau kamu bisa menambah catatan pada setiap perubahan stok, sebutkan apa saja yang direkam sehingga kemunculan berikutnya langsung kaya petunjuk.') },
      { id: 'templat', title: 'Langkah 4: susun dengan templat', body:
        quote(b('Status:') + ' penyebab belum diketahui, dihentikan sementara karena [alasan].<br>' + b('Yang terjadi:') + ' stok [obat] menjadi [angka] di [cabang], [tanggal dan jam].<br>' + b('Sudah dicoba:') + ' [langkah, data, hasil].<br>' + b('Belum dicoba:') + ' [dugaan dan alasannya, terurut].<br>' + b('Kemunculan lain:') + ' [tautan tiket atau “tidak ditemukan, dicari dengan kata …”].<br>' + b('Buka lagi bila:') + ' [tanda yang jelas].<br>' + b('Dipasang untuk memantau:') + ' [peringatan atau log].<br>' + b('Tanya ke:') + ' [nama atau peran].') +
        p('Baris “dicari dengan kata” menghemat waktu orang lain. Ia tahu kata apa yang sudah dipakai dan bisa mencoba istilah yang berbeda.') +
        checks('Sebelum menutup halaman tiket',
          'Statusnya jujur: belum diketahui, dan ada alasan kenapa berhenti.',
          'Percobaan ditulis beserta datanya, termasuk yang hasilnya biasa.',
          'Minimal satu dugaan yang belum dicoba sudah tercantum.',
          'Potongan log disalin, karena aslinya bisa terhapus.',
          'Tidak ada nama pasien atau data pribadi di dalamnya.',
          'Ada tanda buka kembali yang bisa dikenali orang lain.',
          'Pelapor sudah diberi tahu keadaan yang sebenarnya.') },
      { id: 'uji', title: 'Uji catatanmu, lalu lepaskan', body:
        p('Minta satu rekan membacanya selama dua menit, lalu tanyakan apa yang akan ia coba pertama kali. Kalau jawabannya sesuatu yang sudah kamu lakukan, ada bagian yang kurang jelas. Kalau ia menyebut dugaan pertama di daftarmu, catatannya bekerja.',
          'Sesuaikan panjangnya dengan akibat bug. Stok obat menyangkut kesehatan orang, jadi catatan lengkap sepadan. Untuk warna tombol yang sesekali salah, dua baris sudah cukup.',
          'Setelah itu, pindahlah ke pekerjaan berikutnya tanpa rasa bersalah. Pencarian itu berhenti di tempat yang jelas, dan siapa pun bisa meneruskannya. Bisa jadi orang itu kamu sendiri beberapa bulan lagi, saat semua rincian hari ini sudah lama menguap.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w17-12-ketika-bug-lama-kembali',
    title: 'Ketika Bug Lama Kembali Berkunjung',
    excerpt: 'Bug yang kamu kira sudah hilang muncul lagi. Pakai pertemuan kedua itu untuk membaca keputusan pertamamu, tanpa mencari siapa yang harus malu.',
    tags: ['Refleksi', 'Kerja tim'],
    lead: 'Ada rasa khas saat membuka tiket baru dan perlahan mengenali isinya. Kamu pernah berada di sini, dan nama yang menutup tiket lamanya adalah namamu.',
    sections: [
      { id: 'siapkan', title: 'Letakkan dua tiket berdampingan', body:
        p('Cari satu bug yang pernah ditutup lalu muncul lagi. Kalau kamu bekerja sendiri, catatan pribadi atau riwayat percakapan juga boleh. Taruh kejadian pertama di kiri dan kejadian kedua di kanan, lalu beri jarak beberapa menit sebelum membaca. Kamu sedang membaca sebuah keputusan, dan orang yang membuatnya tidak perlu dihukum.',
          'Misalnya aplikasi parkir sebuah pasar. Tarif satu motor pernah melonjak menjadi tarif sehari penuh. Kejadian pertama ditutup karena tidak terulang. Tujuh minggu kemudian, ada empat motor sekaligus. Kita pakai contoh ini untuk menemani pertanyaan-pertanyaannya.',
          'Kalau dua kejadian itu ditangani orang yang berbeda, ajak keduanya. Mulailah dengan mengatakan bahwa yang ditinjau adalah tiketnya. Orang yang merasa sedang diadili akan membela keputusannya, dan kamu kehilangan cerita tentang bagaimana keputusan itu terjadi.') },
      { id: 'pengetahuan', title: 'Apa yang kamu ketahui waktu itu?', body:
        p('Baca tiket pertama dan pisahkan isinya menjadi dua: hal yang diamati dan hal yang disimpulkan. “Tarif Rp20.000, masuk pukul 23.50, keluar pukul 00.10” adalah pengamatan. “Kemungkinan jam mesinnya salah” adalah kesimpulan.',
          'Kalau tiketnya hampir seluruhnya berisi kesimpulan, kamu mungkin sedang terburu-buru menjelaskan. Kalau berisi pengamatan tanpa dugaan, mungkin kamu tidak berani menuliskan tebakan. Keduanya bisa dibetulkan, dan arahnya berlawanan. Yang pertama perlu menahan diri sebentar, yang kedua perlu izin untuk salah.',
          'Pada contoh parkir, petunjuknya sudah ada sejak awal. Motor itu melewati tengah malam. Pada kejadian kedua, keempat motor juga begitu, karena malam itu pasar buka lebih lama.') },
      { id: 'kembali', title: 'Apa yang mengundangnya kembali?', body:
        p('Tulis keadaan yang sama di kedua kejadian. Jangan berhenti pada satu kesamaan pertama; cari tiga. Setelah itu, tanyakan apakah keadaan tersebut bisa kamu perkirakan sejak tiket pertama. Kesamaan pertama biasanya yang paling mencolok, misalnya gerbang yang sama. Kesamaan ketiga sering lebih dalam, karena kamu sudah kehabisan jawaban mudah.') +
        quad('Letakkan bugmu di salah satu kotak', 'Kotak yang ditandai adalah tempat pelajaran paling besar berada.', ['Pemicu tidak terduga', 'Pemicu bisa diduga'], ['Dicatat', 'Tidak dicatat'],
          [['Nasib', 'Catatanmu sudah baik. Lanjutkan.'], ['Tidak ditindak', 'Petunjuk ada, tidak ada yang memantau.'], ['Kabur', 'Mulai dari menulis pengamatan.'], ['Terlewat', 'Pertanyaan sederhana belum diajukan.']], 1) +
        p('Bug parkir jatuh di kanan atas: jamnya tertulis, dan tengah malam adalah batas yang memang terkenal menyusahkan. Yang kurang hanyalah satu percobaan dengan jam masuk dan keluar di hari berbeda.') },
      { id: 'penutup', title: 'Kenapa waktu itu kamu menutupnya?', body:
        p('Jawab dengan alasan yang sebenarnya, walaupun kurang enak dibaca. Beberapa jawaban umum dan maknanya:') +
        ul(b('“Sudah dicoba dan normal.”') + ' Lihat percobaannya. Apakah satu pun menyerupai keadaan pelapor?',
          b('“Ada yang lebih penting.”') + ' Bisa jadi benar. Periksa apakah alasan itu tertulis, atau tersamar sebagai “selesai”.',
          b('“Aku malu mengaku belum tahu.”') + ' Ini lebih sering daripada yang diakui orang. Timmu mungkin butuh status yang membuat “belum tahu” terasa biasa.',
          b('“Aku benar-benar yakin.”') + ' Cari sumber keyakinannya. Kalau berasal dari satu orang yang bicara dengan mantap, itu pelajaran tersendiri.') +
        p('Perhatikan bahwa tidak semua jawaban menunjukkan kesalahan. Menutup tiket karena prioritas lain adalah keputusan yang bisa dipertanggungjawabkan. Yang membuat pertemuan kedua mahal biasanya adalah alasan yang tidak pernah ditulis. Pembaca berikutnya terpaksa menebak apakah bug ini sudah diperiksa sungguh-sungguh atau hanya lewat.') },
      { id: 'kalimat', title: 'Kalimat apa yang akan memendekkan hari ini?', body:
        p('Bayangkan kamu boleh menambahkan satu kalimat pada tiket lama. Hanya satu, dan harus berupa hal yang memang bisa kamu ketahui saat itu. Untuk parkir: “Terjadi pada motor yang keluar setelah tengah malam; belum dicoba dengan tanggal berbeda.”') +
        quote('“Yang membuatku ragu waktu itu adalah [hal], dan aku belum sempat memeriksa [hal].”') +
        p('Kalau kamu bisa mengisi pola di atas dengan mudah, sebetulnya keraguanmu sudah ada sejak pertemuan pertama. Ia hanya tidak punya tempat. Kalau kamu kesulitan mengisinya, bug itu memang tidak memberi petunjuk yang cukup, dan kamu boleh berhenti menyalahkan diri.') },
      { id: 'langkah', title: 'Satu perubahan untuk tiket berikutnya', body:
        p('Pilih satu tempat untuk menampung keraguan. Bisa berupa kolom “yang belum diperiksa” di formulir tiket, bisa juga kebiasaan menulis satu kalimat ragu sebelum menutup apa pun. Cukup satu, dan pasang hari ini.',
          'Lalu lakukan hal kecil untuk bug yang kembali itu: tautkan kedua tiketnya. Orang yang membuka salah satunya akan melihat bahwa ada kunjungan sebelumnya. Kunjungan ketiga, kalau pun terjadi, tidak akan lagi disambut sebagai kejadian baru.') },
    ],
  },
];
