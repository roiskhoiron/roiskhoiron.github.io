import { p, ul, ol, b, quote, table, vs, checks, story, chat, quad, receipt, fig, row, node, arr, loop, stack } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w07-07-godaan-sekalian-saja',
    title: 'Godaan “Sekalian Saja” dan Alasan di Baliknya',
    excerpt: 'Mengerjakan semuanya sekaligus terdengar hemat dan rapi. Sebagian alasannya memang benar, sebagian lagi melindungi kita dari sesuatu yang tidak nyaman.',
    tags: ['Cara Kerja', 'Perencanaan'],
    lead: 'Tidak ada orang yang memilih cara lambat dengan sengaja. Kalau kamu menolak memecah pekerjaan, hampir pasti karena di kepalamu cara itu terlihat lebih cepat.',
    sections: [
      { id: 'masuk-akal', title: 'Alasan yang terdengar kuat', body:
        p('Kamu diminta membuat aplikasi untuk usaha laundry. Pelanggan menitipkan cucian, petugas menimbang, harga dihitung, status berubah sampai siap diambil, lalu pemilik melihat pendapatan. Seorang rekan menyarankan agar dikerjakan bagian demi bagian.',
          'Kamu menggeleng. Harga butuh berat cucian. Status butuh data titipan. Pendapatan butuh harga. Semuanya saling memegang tangan. Kalau dipecah, kamu akan membuka berkas yang sama berkali-kali, mengubah tabel yang sama berkali-kali, dan mengingat ulang aturan yang sama berkali-kali.',
          'Alasan itu tidak bodoh. Bolak-balik memang ada ongkosnya. Memuat ulang satu persoalan ke kepala butuh waktu, dan menulis lima fungsi yang mirip dalam satu duduk terasa lebih lancar daripada menulisnya dalam lima hari berbeda.') },
      { id: 'lapisan', title: 'Akibatnya, kamu mulai dari bawah', body:
        p('Begitu memutuskan mengerjakan sekaligus, urutan yang paling alami adalah menurut lapisan. Semua tabel dulu, sebab segalanya berdiri di atasnya. Lalu semua fungsi di server. Terakhir semua layar.') +
        stack('Urutan kerja menurut lapisan', 'Dikerjakan dari bawah ke atas. Pemilik laundry baru bisa menyentuh sesuatu setelah lapisan paling atas selesai.',
          { name: 'Semua layar', does: 'Dikerjakan paling akhir', without: 'tidak ada yang bisa dicoba siapa pun' },
          { name: 'Semua fungsi server', does: 'Menghitung harga dan mengubah status', without: 'layar hanya menampilkan data contoh' },
          { name: 'Semua tabel', does: 'Menyimpan titipan, harga, dan pembayaran', without: 'fungsi tidak punya tempat menyimpan' }) +
        p('Setiap lapisan bisa kamu rapikan sampai memuaskan. Namun perhatikan siapa yang mendapat manfaat di akhir setiap lapisan. Setelah lapisan pertama: tidak ada. Setelah lapisan kedua: masih tidak ada. Seluruh manfaat, beserta seluruh kejutan, dijadwalkan di ujung.') },
      { id: 'diam-diam', title: 'Alasan yang jarang diucapkan', body:
        p('Selain alasan teknis, ada beberapa dorongan yang lebih pribadi. Kamu mungkin mengenali salah satunya.') +
        ul(b('Gengsi.') + ' “Sistem Operasional Laundry” terdengar seperti pekerjaan besar. “Petugas bisa mencatat satu titipan” terdengar seperti latihan.',
          b('Kenyamanan merancang.') + ' Menyusun tabel yang rapi memberi rasa kendali. Bertemu pengguna yang mengernyit tidak.',
          b('Perlindungan.') + ' Selama semuanya masih “dalam proses”, belum ada yang bisa menunjuk bagian mana yang keliru.') +
        p('Dorongan ketiga paling kuat karena bekerja tanpa kamu sadari. Memecah pekerjaan berarti menyetujui banyak penilaian kecil. Mengerjakan sekaligus menunda penilaian itu ke satu hari di masa depan. Rasanya aman, sampai hari itu tiba dan semua penilaian datang bersamaan.') },
      { id: 'hitung', title: 'Menghitung kedua sisi dengan adil', body:
        p('Supaya tidak sekadar mengganti satu keyakinan dengan keyakinan lain, bandingkan ongkosnya berdampingan.') +
        table(['Pertanyaan', 'Sekaligus', 'Bagian demi bagian'],
          ['Bolak-balik berkas', 'Sedikit', 'Lebih banyak'],
          ['Tabel yang sama diubah lagi', 'Jarang, kalau dugaannya tepat', 'Hampir pasti beberapa kali'],
          ['Dugaan keliru ketahuan', 'Di ujung', 'Beberapa hari setelah dibuat'],
          ['Yang harus dibongkar', 'Semua yang berdiri di atasnya', 'Satu bagian tipis'],
          ['Rencana berubah di tengah', 'Banyak kerja terbuang', 'Bagian berikutnya diganti']) +
        p('Tabel ini tidak memberi pemenang mutlak. Ia hanya menunjukkan bahwa cara sekaligus menang di dua baris pertama, dan kemenangan itu bergantung pada satu syarat: kamu sudah tahu cukup banyak.',
          'Pada contoh laundry, apakah kamu tahu bahwa sebagian cucian dihitung per potong dan sebagian per kilo? Bahwa pelanggan langganan membayar di akhir bulan? Bahwa satu titipan bisa diambil dalam dua kali? Setiap “belum tahu” menggeser perhitungan ke kolom kanan.') },
      { id: 'mulai', title: 'Cara mencoba tanpa berpindah keyakinan', body:
        p('Kamu tidak harus setuju dengan seluruh gagasan memecah pekerjaan untuk mengujinya. Lakukan satu percobaan kecil pada pekerjaan berikutnya:') +
        ol('Tulis tiga dugaan yang paling menentukan bentuk datamu.',
          'Pilih dugaan yang kalau keliru akan membongkar paling banyak.',
          'Buat satu jalan pendek dari layar sampai data yang menyentuh dugaan itu. Sisanya boleh kosong.',
          'Tunjukkan kepada orang yang menjalankan pekerjaan itu sehari-hari.') +
        p('Untuk laundry, jalan pendeknya bisa berupa mencatat satu titipan dan melihat harganya. Kalau pemilik langsung berkata “lho, selimut hitungannya per potong”, kamu baru saja menghemat pembongkaran seluruh tabel harga.') },
      { id: 'imbang', title: 'Tetap boleh memikirkan keseluruhan', body:
        p('Mengerjakan sebagian tidak berarti merencanakan sambil menutup mata. Gambarlah keseluruhannya di kertas. Kenali bagian yang akan datang supaya kamu tidak mengunci pilihan yang sulit diubah. Beri nama tabel dengan masuk akal.',
          'Bedanya terletak pada apa yang kamu ' + b('bangun') + '. Gambar di kertas murah untuk dicoret. Sebelas fungsi yang sudah saling memanggil tidak. Pikirkan seluas yang kamu perlu, lalu bangun sesempit yang bisa diuji. Dengan begitu, naluri rapimu tetap terpakai tanpa menagih ongkosnya di belakang.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w07-08-saat-semua-dinding-basah',
    title: 'Saat Kamu Sadar Semua Dinding Masih Basah',
    excerpt: 'Rekan bertanya bagian mana yang sudah kering, dan kamu tidak bisa menunjuk satu pun. Begini cara menghentikan pekerjaan yang melebar tanpa memulai dari nol.',
    tags: ['Cara Kerja', 'Fokus'],
    lead: 'Mengecat semua dinding dalam satu hari terdengar efisien, sampai kamu butuh tempat bersandar dan setiap permukaan yang kamu sentuh meninggalkan bekas.',
    sections: [
      { id: 'adegan', title: 'Pertanyaan yang tidak bisa dijawab', body:
        p('Kamu mengerjakan sistem pengajuan cuti untuk kantor. Pengajuan, persetujuan atasan, sisa jatah, kalender tim, dan pemberitahuan. Semuanya kamu buka bersamaan karena memang saling terkait. Lalu seorang rekan menarik kursi ke sebelahmu.') +
        chat('Percakapan lima baris', 'Rekanmu tidak sedang menyindir. Ia ingin membantu dan butuh satu titik untuk mulai.',
          { who: 'Rekan', text: 'Aku kosong sore ini. Bagian mana yang bisa kupegang?' },
          { who: 'Kamu', text: 'Hmm, semuanya masih setengah jalan.', me: true },
          { who: 'Rekan', text: 'Yang sudah pasti tidak berubah?' },
          { who: 'Kamu', text: 'Tabel cuti… eh, itu juga mungkin berubah.', me: true },
          { who: 'Rekan', text: 'Kalau begitu, ada yang sudah kering?' }) +
        p('Kamu mulai menghitung, dan hitunganmu tidak sampai satu. Bantuan ada di depan mata, tetapi tidak ada tempat untuk meletakkannya.') },
      { id: 'terjadi', title: 'Yang sedang terjadi di balik layar', body:
        p('Setiap bagian yang terbuka memegang sedikit perhatianmu. Kalender menunggu bentuk data cuti. Bentuk data cuti menunggu keputusan soal cuti setengah hari. Keputusan itu belum kamu tanyakan karena kamu sedang menulis pemberitahuan. Lima hal saling menunggu, dan satu-satunya yang menghubungkan mereka adalah ingatanmu.',
          'Dalam keadaan ini kamu bisa bekerja seharian dan setiap perubahan justru membasahi dinding lain. Mengganti satu kolom di tabel cuti memaksamu mengubah tiga berkas yang juga belum selesai. Kesibukannya nyata. Yang tidak ada adalah titik tempat kamu bisa berkata, bagian ini boleh ditinggal.') },
      { id: 'tanda', title: 'Tanda awal sebelum menjadi parah', body:
        ul('Daftar perubahan yang belum disimpan ke riwayat kode mencakup belasan berkas di folder yang berbeda-beda.',
          'Aplikasinya sudah beberapa hari tidak bisa dijalankan secara utuh.',
          'Kamu menulis catatan “nanti dibetulkan” lebih sering daripada menghapusnya.',
          'Setiap pagi kamu butuh waktu lama hanya untuk mengingat sedang sampai di mana.',
          'Kamu menolak bantuan karena menjelaskan keadaannya terasa lebih lama daripada mengerjakannya.') +
        p('Satu tanda saja masih biasa. Tiga atau lebih berarti pekerjaanmu sudah melebar melampaui apa yang bisa dipegang satu kepala.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Jangan langsung menulis kode lagi, dan jangan membuang apa pun. Lakukan ini dulu:') +
        ol(b('Simpan keadaan sekarang di cabang kode terpisah.') + ' Walaupun berantakan. Kamu butuh rasa aman bahwa tidak ada yang hilang.',
          b('Tulis semua yang terbuka.') + ' Satu baris satu bagian, dengan hal yang ditunggunya.',
          b('Cari yang paling sedikit menunggu.') + ' Untuk sistem cuti, mungkin karyawan mengirim satu pengajuan sehari penuh.',
          b('Bekukan sisanya.') + ' Katakan dengan jelas kepada dirimu dan rekanmu: kalender, sisa jatah, dan pemberitahuan berhenti dulu.') +
        story('Contoh satu sore setelah berhenti', 'Yang selesai memang sedikit, tetapi sorenya sudah ada satu dinding yang boleh disentuh.',
          { at: '14.00', title: 'Semua terbuka', text: 'Lima bagian setengah jadi, rekan menunggu.', mood: 'down' },
          { at: '14.10', title: 'Satu dipilih', text: 'Mengirim pengajuan cuti sehari penuh, tanpa persetujuan.' },
          { at: '15.00', title: 'Bantuan masuk', text: 'Rekan menyiapkan data karyawan dan menguji tanggal merah.' },
          { at: '16.30', title: 'Satu kering', text: 'Pengajuan tersimpan dan bisa dilihat lagi.', tag: 'Bisa dicoba', mood: 'up' }) },
      { id: 'jawab', title: 'Kalimat untuk rekan yang menawarkan bantuan', body:
        p('Sering kali kita menolak bantuan karena malu menunjukkan keadaan sebenarnya. Kalimat jujur berikut lebih mudah diucapkan daripada yang kamu kira:') +
        quote('“Aku membuka terlalu banyak bagian sekaligus. Sekarang aku mau menuntaskan pengajuan cuti sehari penuh dulu. Bisa bantu menyiapkan contoh data karyawan dan mencoba tanggal yang aneh?”') +
        p('Kalimat itu memberi rekanmu tugas yang berdiri sendiri. Ia tidak perlu memahami lima bagian yang setengah jadi untuk memulai.') },
      { id: 'cegah', title: 'Agar tidak terulang terlalu cepat', body:
        p('Pasang satu batas kecil: sebelum membuka bagian baru, bagian yang sekarang harus bisa dijalankan dan sudah masuk ke riwayat kode. Kalau kamu benar-benar terhambat menunggu jawaban, boleh pindah, tetapi tulis apa yang ditunggu.',
          'Batas ini punya pengecualian. Pada hari pertama sebuah proyek, membuka beberapa hal untuk menjelajah itu wajar. Pada perbaikan yang memang harus menyentuh banyak berkas sekaligus, seperti mengganti nama sebuah istilah, melebar juga tidak bisa dihindari. Bedanya, penjelajahan dan penggantian nama punya ujung yang kamu tahu sejak awal.',
          'Jadi pertanyaan rekan tadi bisa kamu simpan sebagai pemeriksaan harian. Sebelum pulang, tanya diri sendiri: dinding mana yang hari ini sudah kering? Kalau dua hari berturut-turut jawabannya tidak ada, berhentilah sebelum mencelupkan kuas lagi.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w07-09-hemat-sampai-ada-yang-salah',
    title: 'Hemat Sampai Ada Satu Dugaan yang Salah',
    excerpt: 'Menggabungkan pekerjaan menghemat bolak-balik, tetapi juga menggabungkan risikonya. Pahami hitungan di balik ukuran potongan dan kapan ia berbalik arah.',
    tags: ['Risiko', 'Perencanaan'],
    lead: 'Mengerjakan sekaligus mirip membeli grosir. Harga satuannya turun, dan kalau ternyata barangnya tidak cocok, kamu punya satu gudang penuh.',
    sections: [
      { id: 'dua-ongkos', title: 'Dua ongkos yang saling tarik', body:
        p('Setiap kali memilih ukuran potongan pekerjaan, kamu menukar dua ongkos. Yang pertama ongkos pindah: membuka ulang berkas, mengingat ulang aturan, menguji ulang, merilis ulang. Ongkos ini dibayar setiap kali ada potongan baru, jadi potongan besar membuatnya hemat.',
          'Yang kedua ongkos keliru: semua yang harus dibongkar ketika satu dugaan ternyata salah. Ongkos ini tumbuh bersama jumlah hal yang sudah berdiri di atas dugaan itu, jadi potongan besar membuatnya mahal.',
          'Ongkos pindah mudah dirasakan karena muncul setiap hari dalam jumlah kecil. Ongkos keliru datang jarang, sekaligus, dan biasanya setelah kamu menjanjikan tanggal selesai. Wajar kalau kita terlalu memperhatikan yang pertama.') },
      { id: 'sebar', title: 'Bagaimana satu dugaan menyebar', body:
        p('Bayangkan aplikasi pengiriman paket dalam kota. Kamu menduga satu pesanan selalu menuju satu alamat. Dugaan itu masuk ke tabel pesanan. Lalu ke perhitungan ongkos. Lalu ke layar kurir, ke pesan pemberitahuan, ke cetakan label, dan ke laporan.',
          'Tidak ada satu tempat pun yang menuliskan “kami menganggap alamatnya satu”. Ia tersirat di mana-mana. Ketika penjual kue berkata sekali pesan biasanya untuk lima alamat, kamu harus mencari semua tempat yang diam-diam mempercayai dugaan lama.') +
        receipt('Struk satu dugaan yang keliru', 'Contoh rincian kalau ketahuan setelah semuanya jadi. Baris-baris ini tidak ada kalau yang baru dibuat hanya pencatatan pesanan.', 'Hampir semua bagian disentuh lagi',
          ['Memisahkan alamat ke tabel sendiri', 'setengah hari'],
          ['Memindahkan data yang sudah masuk', 'setengah hari'],
          ['Menghitung ulang ongkos per alamat', 'sehari'],
          ['Layar kurir dan label', 'sehari lebih'],
          ['Menguji lagi yang tadinya sudah lolos', 'sehari'],
          ['Menjelaskan mundurnya jadwal', 'satu rapat']) +
        p('Kalau dugaan yang sama terungkap saat baru ada satu tabel dan satu layar, strukmu cukup dua baris.') },
      { id: 'domain', title: 'Contoh dari dapur katering', body:
        p('Seorang juru masak mendapat pesanan bumbu baru untuk tiga ratus porsi. Memasak semuanya dalam satu kuali besar jelas lebih hemat gas dan tenaga. Namun ia tetap membuat satu panci kecil dulu dan meminta pemesan mencicipi.',
          'Panci kecil itu pemborosan kalau rasanya ternyata langsung cocok. Ia tetap membuatnya karena tahu apa yang dipertaruhkan. Pemesan yang berkata “terlalu manis” setelah satu panci hanya menghabiskan sepuluh menit. Ucapan yang sama setelah tiga ratus porsi menghabiskan semuanya.',
          'Juru masak yang sama tidak melakukan uji cicip untuk nasi putih yang sudah ia masak ribuan kali. Di situ dugaannya sudah berubah menjadi pengetahuan. Ukuran potongannya membesar mengikuti keyakinan, dan itu keputusan yang tepat.') },
      { id: 'ukur', title: 'Menentukan ukuran dari tingkat ketidaktahuan', body:
        p('Dari dua ongkos tadi muncul aturan yang bisa dipakai: semakin banyak yang belum kamu ketahui, semakin kecil potongan yang masuk akal.') +
        table(['Keadaan', 'Ukuran yang masuk akal'],
          ['Aturan bisnis baru, pengguna belum pernah melihat', 'Setipis mungkin, segera ditunjukkan'],
          ['Aturan jelas, alat atau layanannya baru', 'Satu jalur percobaan dulu, sisanya menyusul'],
          ['Pernah dibuat hampir sama, pengguna sama', 'Boleh beberapa bagian sekaligus'],
          ['Pengulangan murni, misalnya mengganti teks di banyak halaman', 'Sekaligus, lalu periksa contoh acaknya']) +
        p('Cara lain memperkecil risiko adalah menurunkan ongkos pindahnya. Pengujian otomatis, rilis yang bisa dijalankan dengan satu perintah, dan perubahan tabel yang tercatat rapi membuat potongan kecil semakin murah. Tim yang merilis dengan tangan selama setengah hari akan selalu tergoda menumpuk pekerjaan, dan godaan itu masuk akal selama rilisnya masih menyakitkan.') },
      { id: 'batas', title: 'Tempat prinsip ini tidak menolong', body:
        p('Potongan kecil hanya mempercepat temuan kalau ada orang atau keadaan yang bisa membantahmu. Lima potongan tipis yang tidak pernah ditunjukkan kepada penjual kue akan membawa dugaan keliru yang sama sampai akhir, dan kamu membayar kedua ongkos sekaligus.',
          'Ada juga kekeliruan yang tidak muncul pada ukuran kecil. Aplikasi yang lancar untuk sepuluh kurir belum tentu lancar untuk seribu. Untuk dugaan tentang beban, uji khusus dengan data besar lebih berguna daripada menunggu potongan demi potongan.',
          'Jadi sebelum memutuskan sekaligus atau tidak, tulis satu dugaan yang paling ingin kamu periksa. Lalu tanya, kapan paling cepat seseorang bisa mengatakan bahwa dugaan ini salah? Kalau jawabannya masih sebulan lagi, potonganmu terlalu besar.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w07-10-tugas-kecil-untuk-pemula',
    title: 'Benarkah Tugas Kecil Hanya untuk Pemula?',
    excerpt: 'Judul besar terlihat bergengsi, sementara potongan kecil dikira pekerjaan ringan. Padahal menemukan potongan kecil yang tetap berguna butuh penilaian matang.',
    tags: ['Karier', 'Keterampilan'],
    lead: 'Coba bandingkan dua kalimat di laporan mingguan: “membangun Modul Transfer” dan “nasabah bisa mengirim ke rekening yang tersimpan”. Mana yang ingin kamu tulis di sebelah namamu?',
    sections: [
      { id: 'terasa', title: 'Mengapa anggapan ini terasa benar', body:
        p('Hari pertama bekerja, kamu mungkin diberi tugas mengganti teks tombol. Orang yang sudah lama di sana memegang modul yang namanya terdengar penting. Dari pengalaman itu wajar muncul kesimpulan bahwa naik tingkat berarti memegang benda yang makin besar.',
          'Budaya kerja ikut menguatkannya. Orang bertanya kamu mengerjakan apa, dan judul besar lebih mudah dijawab. Daftar riwayat hidup juga lebih enak diisi dengan “membangun sistem pembayaran” daripada dengan dua puluh kalimat pendek.',
          'Sebagian dari anggapan itu memang benar. Orang yang lebih berpengalaman biasanya bertanggung jawab atas ' + b('persoalan') + ' yang lebih besar. Yang keliru adalah menyimpulkan bahwa persoalan besar harus dibawa dalam satu tiket besar.') },
      { id: 'dua-kecil', title: 'Dua jenis kecil yang tertukar', body:
        p('Tugas kecil yang diberikan kepada pemula biasanya sudah dipotongkan orang lain. Seseorang sudah memilih batasnya, memastikan ia aman dikerjakan terpisah, dan menuliskan hasilnya. Yang tersisa memang ringan.',
          'Memotongnya sendiri dari persoalan yang masih berupa kabut adalah pekerjaan lain sama sekali.') +
        vs('Yang terlihat dan yang dituntut', 'Mengerjakan potongan', 'Menemukan potongan',
          ['Batasnya sudah ditentukan', 'Memilih apa yang ditinggalkan'],
          ['Cukup paham satu bagian', 'Paham alur dari ujung ke ujung'],
          ['Hasilnya sudah ditulis', 'Tahu apa yang paling dibutuhkan pengguna'],
          ['Risiko sudah dipikirkan', 'Memastikan potongan ini aman berdiri sendiri']) },
      { id: 'contoh', title: 'Melihat keterampilannya bekerja', body:
        p('Misalkan kamu diminta membuat fitur transfer di aplikasi bank. Isinya terbayang panjang: transfer sesama bank, antarbank, terjadwal, ke banyak penerima, dengan catatan, dengan bukti, dengan batas harian.',
          'Seseorang yang terampil memotong akan mengajukan pertanyaan seperti ini. Transfer mana yang paling sering dilakukan nasabah? Bisakah versi pertama hanya untuk rekening yang sudah tersimpan, sehingga layar pencarian nama bank tidak perlu ada? Apa yang ' + b('tidak boleh') + ' ditinggalkan walau versinya kecil?',
          'Pertanyaan terakhir paling menunjukkan kematangan. Daftar penerima favorit boleh menyusul. Pemeriksaan saldo, batas harian yang diwajibkan, konfirmasi sebelum mengirim, dan pencegahan pengiriman ganda saat sinyal putus tidak boleh. Potongan yang membuang hal-hal itu memang kecil, sekaligus berbahaya.',
          'Hasil akhirnya satu kalimat yang tampak sederhana: nasabah bisa mengirim uang ke rekening sesama bank yang sudah tersimpan. Orang yang membacanya mungkin berkata “cuma itu?”. Ia tidak melihat belasan keputusan yang membuat kalimat itu bisa sependek itu.') },
      { id: 'ongkos', title: 'Yang hilang kalau mitos ini dibiarkan', body:
        p('Di tingkat pribadi, kamu akan memilih pekerjaan menurut gaung judulnya. Tiketmu besar, jarang selesai, dan ketika ditanya hasilnya kamu bercerita tentang proses.',
          'Di tingkat tim, orang yang rajin memotong terlihat mengerjakan remeh-temeh. Mereka lalu berhenti melakukannya. Yang tersisa adalah tiket-tiket gagah yang sulit dibantu, sulit diperiksa, dan sulit dihentikan.',
          'Pemula juga rugi. Mereka mengira potongan kecil adalah hukuman masa percobaan, lalu tidak memperhatikan cara potongan itu dipilih. Padahal di situlah pelajaran terbaiknya.') },
      { id: 'pegang', title: 'Pegangan yang lebih berguna', body:
        p('Ukurlah kematangan dari seberapa jernih seseorang mengubah persoalan besar menjadi urutan hasil yang bisa dipakai. Beberapa cara menampilkannya tanpa membesar-besarkan judul:') +
        ul('Tulis persoalan besarnya satu kali, lalu sebut potongan yang sudah selesai di bawahnya.',
          'Ceritakan apa yang kamu putuskan untuk tidak dibuat, beserta alasannya.',
          'Saat menerima potongan dari orang lain, tanyakan mengapa batasnya di situ.',
          'Di riwayat hidup, tulis akibatnya bagi pengguna. Ukuran tiketnya tidak perlu disebut.') +
        quote('“Fitur transfer kami keluarkan bertahap. Tahap pertama hanya untuk rekening tersimpan, karena [alasan]. Dari situ kami tahu [temuan], sehingga tahap kedua berubah menjadi [perubahan].”') },
      { id: 'benar', title: 'Kapan mitos ini ada benarnya', body:
        p('Ada potongan kecil yang memang ringan, dan tidak ada salahnya mengakuinya. Mengganti ikon tetaplah mengganti ikon. Kalau berbulan-bulan kamu hanya menerima tugas yang sudah dipotongkan dan tidak pernah diajak melihat persoalan utuhnya, kegelisahanmu masuk akal.',
          'Obatnya adalah meminta persoalan yang lebih besar, dengan menawarkan diri untuk memotongnya. Coba katakan kepada orang yang membagi tugas bahwa kamu ingin menyusun potongan untuk fitur berikutnya dan meminta satu orang memeriksanya. Permintaan itu lebih meyakinkan daripada meminta tiket berjudul besar, karena ia menunjukkan bahwa kamu tahu di mana kesulitannya berada.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w07-11-menguji-alasan-terhubung',
    title: 'Menguji Alasan “Semuanya Terhubung”',
    excerpt: 'Ambil kertas, tarik panah antarbagian, lalu lihat mana yang benar-benar harus bersamaan. Metode lima langkah ini membedakan keterikatan nyata dari urutan biasa.',
    tags: ['Perencanaan', 'Latihan'],
    lead: '“Tidak bisa dipecah, semuanya terhubung.” Kalimat itu bisa benar, dan cara terbaik mengetahuinya adalah menggambar hubungannya sampai terlihat.',
    sections: [
      { id: 'siap', title: 'Bahan contoh: pemesanan lapangan futsal', body:
        p('Kita pakai satu contoh dari awal sampai akhir. Sebuah tempat olahraga ingin pelanggan memesan lapangan lewat ponsel. Tiketnya memuat jadwal, pemesanan, pembayaran uang muka, pembatalan, dan laporan pemakaian. Kamu merasa kelimanya harus dibuat bersamaan.',
          'Siapkan kertas dan pulpen. Alat gambar di komputer boleh dipakai, tetapi kertas lebih cepat dan tidak menggodamu merapikan kotak.') },
      { id: 'kotak', title: 'Langkah 1 dan 2: kotak, lalu panah', body:
        ol(b('Tulis setiap bagian sebagai satu kotak.') + ' Pakai kemampuan pengguna, misalnya “pelanggan melihat jam kosong”. Hindari kotak seperti “tabel” atau “server”, karena semua hal pasti menyentuhnya dan gambarmu akan jadi jaring.',
          b('Tarik panah dari yang dibutuhkan ke yang membutuhkan.') + ' Pemesanan butuh data lapangan, maka panahnya berjalan dari data lapangan ke pemesanan.') +
        fig('Lima bagian setelah diberi panah', 'Setiap panah berarti “dibutuhkan oleh”. Tidak ada panah yang berputar kembali, jadi yang ada hanyalah urutan.',
          row(node('Data lapangan', 'nama dan jam buka', true), arr(), node('Jam kosong', 'pelanggan melihat'), arr(), node('Pemesanan', 'pilih satu jam')),
          row(node('Pemesanan'), arr(), node('Uang muka', 'bayar sebagian')),
          row(node('Pemesanan'), arr(), node('Pembatalan', 'jam dibuka lagi')),
          row(node('Pemesanan'), arr(), node('Laporan', 'jam terpakai'))) +
        p('Saat menarik panah, sebutkan alasannya keras-keras. “Uang muka butuh pemesanan karena harus tahu jam mana yang dibayar.” Kalau kamu tidak bisa menyebut alasannya, jangan digambar dulu. Banyak panah lahir dari perasaan bahwa dua hal berada di menu yang sama.') },
      { id: 'awal', title: 'Langkah 3: cari kotak tanpa panah masuk', body:
        p('Kotak yang tidak menunggu siapa pun bisa dikerjakan lebih dulu. Di contoh ini hanya ada satu, yaitu data lapangan. Tetapi data lapangan sendirian belum berguna bagi pelanggan, jadi lihat kotak berikutnya di jalur yang sama: melihat jam kosong.',
          'Sekarang perhatikan sisi kanan gambar. Uang muka, pembatalan, dan laporan sama-sama menunggu pemesanan, tetapi tidak saling menunggu. Setelah pemesanan jadi, ketiganya bisa dikerjakan dengan urutan apa pun, bahkan oleh tiga orang berbeda. Dugaan awal bahwa lima bagian harus bersamaan sudah gugur separuh hanya karena digambar.') },
      { id: 'manual', title: 'Langkah 4: ganti panah dengan kerja manual', body:
        p('Untuk setiap panah yang tersisa, tanyakan: bisakah kebutuhan ini sementara dipenuhi dengan tangan? Sering kali bisa.') +
        table(['Panah', 'Pengganti sementara', 'Berapa lama aman?'],
          ['Data lapangan → jam kosong', 'Tiga lapangan dimasukkan langsung ke basis data', 'Selama lapangan jarang bertambah'],
          ['Uang muka → pemesanan sah', 'Petugas menandai lunas setelah melihat transfer', 'Selama pesanan masih sedikit'],
          ['Pembatalan → jam terbuka', 'Pelanggan menelepon, petugas membuka jamnya', 'Beberapa minggu pertama'],
          ['Pemesanan → laporan', 'Pemilik menerima salinan data mingguan', 'Sampai bentuk laporannya jelas']) +
        p('Pengganti manual harus punya pemilik dan batas. Tulis siapa yang mengerjakannya dan kapan kamu akan meninjaunya lagi. Tanpa itu, “sementara” bisa berumur dua tahun dan menjadi beban tersembunyi seseorang di loket.') },
      { id: 'putar', title: 'Langkah 5: periksa yang benar-benar terikat', body:
        p('Kalau ada panah yang berputar, dari A ke B lalu kembali ke A, kamu menemukan keterikatan sungguhan. Pada contoh ini, memeriksa jam kosong dan menyimpan pesanan harus terjadi sebagai satu kesatuan. Kalau keduanya dipisah tanpa penjagaan, dua pelanggan bisa memesan jam yang sama pada detik yang hampir bersamaan.') +
        loop('Periksa jam → simpan pesanan → jam berubah → periksa lagi') +
        p('Lingkaran seperti itu jangan dipotong di tengah. Masukkan seluruhnya ke satu potongan dan jaga di basis data, misalnya dengan aturan bahwa satu lapangan dan satu jam hanya boleh punya satu pesanan aktif. Yang boleh kamu pangkas adalah hal di sekelilingnya: tampilan, pilihan warna, atau jumlah lapangan yang didukung.') },
      { id: 'template', title: 'Lembar kerja untuk tiketmu sendiri', body:
        checks('Sudahkah alasan “terhubung” diuji?',
          'Setiap kotak menyebut kemampuan seseorang',
          'Setiap panah punya alasan yang bisa kuucapkan',
          'Kotak tanpa panah masuk sudah ditandai',
          'Setiap panah tersisa sudah ditanya: bisa manual dulu?',
          'Pengganti manual punya pemilik dan tanggal tinjau',
          'Lingkaran sungguhan disatukan dalam satu potongan') +
        p('Untuk tiket berisi lima sampai delapan kotak, latihan ini biasanya cukup dalam satu duduk singkat. Kalau kotakmu lebih dari itu, gambar dulu per kelompok pengguna. Dan kalau setelah digambar ternyata hampir semuanya melingkar, terima hasilnya: pekerjaan itu memang harus dirancang utuh, dan sekarang kamu punya gambar untuk menjelaskan alasannya kepada orang lain.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w07-12-kapan-sekaligus-tepat',
    title: 'Kapan “Sekaligus” Memang Pilihan yang Tepat?',
    excerpt: 'Tidak semua pekerjaan harus dipotong tipis. Tinjau satu keputusan “sekalian saja” yang pernah kamu ambil dan temukan syarat yang membuatnya berhasil atau gagal.',
    tags: ['Refleksi', 'Pengambilan Keputusan'],
    lead: 'Nasihat memecah pekerjaan bisa berubah menjadi kebiasaan buta. Supaya tidak, periksa kapan kamu pernah mengerjakan semuanya sekaligus dan justru benar.',
    sections: [
      { id: 'ingat', title: 'Ingat dua kejadian', body:
        p('Ambil satu kejadian ketika mengerjakan sekaligus terasa tepat, dan satu lagi yang kamu sesali. Boleh hal di luar kode: pindah rumah dalam sehari, mengurus semua berkas beasiswa dalam satu malam, atau mengganti seluruh label rak di toko.',
          'Tulis keduanya berdampingan. Jangan menulis hasilnya dulu. Tulis apa yang kamu ketahui ' + b('sebelum') + ' memulai. Kita mudah menilai sebuah keputusan dari hasilnya, padahal keputusan yang ceroboh bisa beruntung dan keputusan yang hati-hati bisa sial.') },
      { id: 'tanya', title: 'Pertanyaan untuk kedua kejadian', body:
        ol(b('Seberapa banyak yang sudah pasti?') + ' Kalau kamu pernah melakukan hal yang sama sebelumnya, kepastian itu mungkin yang menyelamatkanmu. Kalau kamu hanya merasa pasti, tandai.',
          b('Apa yang terjadi kalau pekerjaan berhenti di tengah?') + ' Ada pekerjaan yang setengahnya masih berguna, ada yang setengahnya lebih buruk daripada tidak dimulai.',
          b('Seberapa sulit kembali ke keadaan semula?') + ' Jawaban “tinggal dikembalikan” membuat keberanian jadi murah.',
          b('Siapa yang bisa mengatakan salah di tengah jalan?') + ' Kalau tidak ada siapa pun, kamu bekerja dengan mata tertutup, terlepas dari hasil akhirnya.',
          b('Mengapa kamu memilih sekaligus waktu itu?') + ' Bedakan alasan pekerjaan dari alasan suasana hati, seperti ingin cepat lepas dari urusan itu.') +
        p('Pertanyaan kelima sering menghasilkan jawaban paling jujur. “Aku malas menjelaskannya kepada orang lain” adalah alasan yang manusiawi, dan tidak ada hubungannya dengan kecepatan.') },
      { id: 'peta', title: 'Letakkan di peta', body:
        p('Dua pertanyaan pertama bisa digambar menjadi satu peta. Coba taruh kedua kejadianmu di dalamnya.') +
        quad('Sekaligus atau bertahap?', 'Kotak kanan atas adalah rumah alami bagi pekerjaan yang dibereskan dalam satu tarikan.', ['Banyak dugaan', 'Banyak kepastian'], ['Setengah jadi berbahaya', 'Setengah jadi masih berguna'],
          [['Latihan dulu', 'Uji di salinan sebelum yang asli'], ['Sekaligus', 'Siapkan rencana mundur'], ['Tipis dan sering', 'Tunjukkan cepat-cepat'], ['Bebas', 'Pilih yang paling nyaman']], 1) +
        p('Contoh untuk setiap kotak supaya tidak terlalu abstrak. Memindahkan catatan pasien klinik ke sistem baru yang aturannya belum dikenal masuk kiri atas. Mengganti format nomor antrean di semua loket pada malam yang sama masuk kanan atas, karena dua format yang hidup bersamaan akan membingungkan pasien. Membuat halaman pencarian dokter masuk kiri bawah. Merapikan teks bantuan masuk kanan bawah.') },
      { id: 'arti', title: 'Apa arti letaknya', body:
        p('Kalau kejadian yang berhasil ada di kanan atas, kemungkinan besar keputusanmu memang baik. Catat syaratnya, sebab kamu bisa memakainya lagi.',
          'Kalau kejadian yang berhasil justru ada di kiri bawah, berhati-hatilah. Kamu mengerjakan sesuatu yang penuh dugaan secara sekaligus dan kebetulan dugaanmu tepat. Keberhasilan seperti ini berbahaya karena terasa seperti bukti.',
          'Kalau kejadian yang kamu sesali ada di kiri atas, jangan menyimpulkan bahwa kamu seharusnya memotongnya tipis-tipis. Mungkin yang hilang adalah latihan pada salinan data. Memotong pekerjaan yang setengah jadinya berbahaya bisa membuat keadaan lebih kacau.') +
        table(['Yang kamu temukan', 'Kebiasaan yang bisa dicoba'],
          ['Sering merasa pasti, lalu keliru', 'Tulis tiga dugaan sebelum mulai'],
          ['Jarang punya jalan kembali', 'Siapkan cara membatalkan sebelum langkah pertama'],
          ['Tidak ada yang bisa membantah', 'Jadwalkan satu orang untuk melihat di tengah'],
          ['Memilih sekaligus karena enggan bicara', 'Kirim satu pesan pendek dulu, baru putuskan']) },
      { id: 'langkah', title: 'Satu langkah untuk pekerjaan yang sekarang', body:
        p('Ambil pekerjaan yang sedang kamu hadapi dan letakkan di peta yang sama. Lalu selesaikan kalimat ini secara tertulis:') +
        ul('“Aku akan mengerjakan ini [sekaligus / bertahap] karena …”',
          '“Aku akan berubah pikiran kalau …”') +
        p('Kalimat kedua lebih penting. Untuk pekerjaan sekaligus, isinya bisa berupa “kalau uji di salinan gagal lebih dari sekali”. Untuk pekerjaan bertahap, bisa berupa “kalau dua potongan pertama terbukti tidak bisa dipakai terpisah”.',
          'Simpan kedua kalimat itu di tempat yang akan kamu buka lagi. Setelah pekerjaan selesai, bandingkan dengan yang terjadi. Dua atau tiga kali melakukan ini, kamu akan mengenali kapan kata “sekalian” lahir dari pengetahuan dan kapan ia hanya terdengar menyenangkan.') },
    ],
  },
];
