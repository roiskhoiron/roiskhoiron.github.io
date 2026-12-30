import { p, ul, ol, b, table, fig, node, arr, row, vs, checks, chat, iceberg, story, dots, hub, receipt, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w20-13-diam-dibaca-tidak-peduli',
    title: 'Diam Selalu Diterjemahkan, Biasanya Jadi “Tidak Peduli”',
    excerpt: 'Dari dalam ruangan, diam berarti sedang bekerja keras. Dari luar, diam yang sama berarti ditinggalkan. Kenapa ruang kosong selalu terisi, dan siapa yang mengisinya.',
    tags: ['Komunikasi', 'Kepercayaan'],
    lead: 'Kamu tidak bisa memilih apakah diammu akan ditafsirkan. Kamu hanya bisa memilih apakah ada kalimat darimu yang ikut membentuk tafsir itu.',
    sections: [
      { id: 'dua-sisi', title: 'Satu jam dari dua sisi', body:
        p('Aplikasi penjual pulsa langganan warung-warung sedang bermasalah. Pulsa yang dibeli tidak terkirim, sedangkan uang di laci sudah diterima dari pembeli. Kamu dan dua rekan memeriksanya sejak laporan pertama masuk, pukul dua lewat lima. Tidak ada yang makan siang, tidak ada yang berdiri dari kursi.',
          'Pemilik warung melihat jam yang sama dari tempat lain. Ia mengirim laporan pukul dua lewat lima. Pukul setengah tiga pembelinya kembali dan menagih. Pukul tiga ia masih belum mendengar apa pun.') +
        table(['Pukul', 'Di mejamu', 'Di warung'],
          ['14.05', 'Laporan masuk, langsung diperiksa', 'Laporan terkirim'],
          ['14.30', 'Dua dugaan gugur, satu tersisa', 'Pembeli menagih, tidak ada balasan'],
          ['15.00', 'Hampir ketemu', 'Pembeli minta uang kembali']) +
        p('Kolom tengah penuh usaha. Kolom kanan penuh tagihan, tanpa satu pun kabar darimu. Tidak ada isi kolom tengah yang merembes ke sebelahnya.') },
      { id: 'isi', title: 'Ruang kosong selalu terisi', body:
        p('Orang yang menunggu tidak menyimpan pertanyaannya dalam keadaan kosong. Ia harus mengambil keputusan, maka ia memerlukan penjelasan, dan kalau tidak diberi ia akan membuat sendiri. Bahannya adalah apa yang terlihat dari tempatnya berdiri.',
          'Dari balik etalase, yang terlihat adalah laporan tanpa balasan, uang yang sudah berpindah, dan pembeli yang mulai meninggikan suara. Penjelasan yang paling cocok dengan tiga hal itu ialah “mereka sudah dapat uangnya, jadi santai”. Tidak ada petunjuk apa pun yang mengarah ke “mereka sedang melewatkan makan siang”.',
          'Tafsir itu keliru, tetapi tidak bodoh. Kamu juga akan sampai ke sana kalau bahanmu sama.') },
      { id: 'berubah', title: 'Nada pesan berubah sebelum pesannya berhenti', body:
        p('Kalau kamu membaca kotak masuk secara berurutan, ada pergeseran yang bisa dikenali. Awalnya orang bertanya. Lalu mereka menyimpulkan. Terakhir mereka bertindak sendiri.') +
        story('Tiga tahap dalam satu kotak masuk', 'Contoh. Lama setiap tahap berbeda-beda, urutannya sering serupa.',
          { at: 'Bertanya', title: '“Pulsa belum masuk ya?”', text: 'Masih percaya ada orang di ujung sana. Satu balasan cukup.', mood: 'up' },
          { at: 'Menyimpulkan', title: '“Percuma lapor.”', text: 'Tidak lagi meminta jawaban. Ia memberi tahu kamu pendapatnya.', mood: 'down' },
          { at: 'Bertindak', title: 'Membuat jalan sendiri', text: 'Mengirim ulang, mengembalikan uang, atau pindah ke penjual lain.', mood: 'down' }) +
        p('Tahap ketiga paling mahal untuk dibereskan. Pulsa yang dikirim ulang bisa masuk dua kali setelah sistem pulih, dan warung yang sudah mengembalikan uang akan menanggung selisihnya.') },
      { id: 'mitra', title: 'Yang menolongmu juga ikut menunggu', body:
        p('Ada kelompok yang lebih mudah terlupa daripada pengguna, yaitu orang yang sudah kamu mintai tolong. Misalnya agen di lapangan yang kamu telepon untuk mencatat transaksi secara manual. Ia setuju, menjalankannya, lalu tidak mendengar kabar lagi.',
          'Bagimu panggilan itu baru saja terjadi. Bagi agen, setiap menit setelahnya adalah menit ketika ia menanggung keluhan orang atas namamu. Kalau sunyinya terlalu lama, ia akan memutuskan sendiri kapan bantuannya berhenti, dan kamu bisa kehilangan jalan darurat justru saat masih dibutuhkan.') },
      { id: 'mengisi', title: 'Mengisi ruang itu lebih dulu', body:
        p('Kamu tidak perlu mengisinya dengan penjelasan panjang. Yang dibutuhkan hanya bukti bahwa ada orang. Untuk warung tadi, balasan pada pukul 14.10 bisa berbunyi: “Laporannya sudah kami terima, dan warung lain mengalami hal yang sama. Tolong jangan kirim ulang dulu. Kami tulis lagi pukul 14.40.”',
          'Pesan itu menutup tiga tafsir sekaligus. Laporannya tidak hilang. Kesalahannya tidak ada pada warung. Ada orang yang akan kembali.') +
        vs('Apa yang berubah di kepala penerima', 'Tanpa kabar', 'Dengan satu kabar',
          ['Mungkin laporanku tidak masuk', 'Mereka sudah tahu'],
          ['Mungkin aku salah nomor', 'Warung lain juga begitu'],
          ['Harus kuurus sendiri', 'Aku tunggu sampai 14.40']) },
      { id: 'dalam', title: 'Berlaku juga di dalam ruangan', body:
        p('Tafsir yang sama tumbuh di antara rekan sendiri. Kalau kamu memeriksa sesuatu selama empat puluh menit tanpa sepatah kata, rekan di sebelahmu tidak tahu apakah kamu maju, buntu, atau sedang mengerjakan hal lain. Ia mungkin memeriksa hal yang sama, atau diam-diam mengambil alih.',
          'Satu baris di grup sudah cukup: “Aku periksa pengiriman ke operator, sepuluh menit lagi kulaporkan.” Kebiasaan ini juga melatih otot yang sama. Tim yang terbiasa memberi tanda ke dalam biasanya lebih ringan memberi tanda ke luar.') },
      { id: 'batas', title: 'Kabar tanpa kerja juga akan ketahuan', body:
        p('Satu peringatan. Kabar hanya berguna kalau ada pekerjaan di belakangnya. Tim yang rajin menulis “sedang kami tangani” tanpa ada yang menangani akan ketahuan setelah dua atau tiga kali, dan sesudah itu kalimat yang jujur pun tidak lagi dipercaya.',
          'Diam juga tidak selalu dibaca buruk. Kalau kamu pernah berjanji menulis pada jam tertentu dan selalu menepatinya, diam di antara jam-jam itu terbaca sebagai bekerja. Tafsirnya dibentuk oleh riwayatmu.',
          'Jadi, kalau kamu sedang tenggelam dalam pekerjaan dan merasa semua orang pasti mengerti, berhenti sebentar. Bayangkan layar mereka saat ini. Kalau layarnya kosong, usahamu belum sampai.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w20-14-terakhir-kali-kamu-menelepon',
    title: 'Mitra Meledak, Padahal Kamu Baru Saja Meneleponnya',
    excerpt: 'Pesan marah datang dari orang yang sedang membantumu. Bagi kamu panggilan terakhir terasa barusan, bagi mereka sudah lama sekali. Begini menanggapinya.',
    tags: ['Mitra', 'Insiden'],
    lead: 'Pesan itu terasa tidak adil. Kamu sedang mati-matian, dan orang yang kamu kira sekutu mengancam akan mengambil keputusan sendiri.',
    sections: [
      { id: 'pesan', title: 'Pesan yang datang tiba-tiba', body:
        p('Kamu mengurus aplikasi pesan antar. Siang ini pesanan dari satu rumah makan masuk dobel, dan kamu sudah menelepon pemiliknya untuk minta tolong: setiap pesanan kembar, masak satu saja. Ia setuju. Kamu kembali bekerja dengan lega.') +
        chat('Pukul 12.40', 'Pesan ini terdengar seperti kemarahan. Di dalamnya ada informasi.',
          { who: 'Rumah makan', text: 'Kalau memang tidak ada yang mengurus, saya tutup saja tokonya di aplikasi. Terserah pesanannya mau diapakan.' },
          { who: 'Kamu', text: 'Lho, kan barusan saya telepon?', me: true }) +
        p('Sebelum balasan itu terkirim, buka catatan panggilan. Mungkin “barusan” ternyata sudah dua puluh menit yang lalu.') },
      { id: 'terjadi', title: 'Yang sebenarnya sedang terjadi', body:
        p('Waktu berjalan dengan kecepatan berbeda di dua tempat. Kamu tenggelam dalam pekerjaan, sehingga dua puluh menit terasa seperti lima. Pemilik rumah makan berdiri di dapur dengan kertas pesanan yang terus keluar, dan setiap lembar menuntutnya menebak: ini kembar atau memang dua orang?',
          'Ia juga menanggung akibat yang tidak kamu lihat. Pengantar menunggu di depan, pelanggan menelepon, bahan makanan menipis. Permintaanmu tadi terdengar kecil, dan ternyata pekerjaannya tidak kecil.',
          'Ancaman menutup toko adalah pertanyaan yang sudah kehabisan kesabaran. Terjemahannya kira-kira: “Masih ada orangkah di sana? Sampai kapan aku harus begini?”') },
      { id: 'tanda', title: 'Tanda sebelum ledakan', body:
        ul('Orang yang kamu mintai tolong menjawab makin pendek, dari “siap, Kak” menjadi “ya”.',
          'Pesannya mulai berisi hitungan: “ini sudah dua belas pesanan lho”.',
          'Ia bertanya hal yang sebenarnya sudah kamu jelaskan. Mungkin keadaannya berubah dan ia tidak yakin petunjukmu masih berlaku.',
          'Kamu sendiri tidak ingat jam berapa terakhir menghubunginya.') +
        p('Tanda terakhir paling mudah dipakai, karena hanya memerlukan kejujuran. Kalau kamu harus membuka catatan panggilan untuk mengingatnya, jaraknya sudah terlalu jauh.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah pesan itu', body:
        ol(b('Jangan membela diri.') + ' Kalimat “kami sedang kerja keras” menjawab tuduhan, sedangkan ia menunggu petunjuk.',
          b('Telepon, jangan mengetik.') + ' Tangannya sedang sibuk, dan suara lebih cepat meredakan ketegangan.',
          b('Akui jedanya.') + ' “Betul, saya terlalu lama tidak mengabari.” Pendek saja, lalu lanjut.',
          b('Tanyakan keadaan dapurnya.') + ' Mungkin caramu memisahkan pesanan kembar tidak jalan di lapangan.',
          b('Beri pilihan yang terbatas.') + ' Misalnya, toko dijeda lima belas menit lewat tombol resmi, sehingga pesanan yang sudah masuk tetap aman.',
          b('Sebutkan jam panggilan berikutnya.') + ' Lalu pasang pengingat sebelum menutup telepon.') +
        p('Langkah keempat sering memberi hadiah tak terduga. Orang di lapangan melihat pola yang tidak muncul di layarmu, misalnya bahwa pesanan kembar selalu berasal dari satu jenis pembayaran.') },
      { id: 'contoh', title: 'Bunyi panggilan yang meredakan', body:
        p('Seluruh panggilan itu bisa selesai dalam satu menit. Kira-kira begini bunyinya: “Betul, dua puluh menit saya tidak mengabari, maaf. Masalahnya belum selesai dan masih kami kerjakan. Di dapur sekarang bagaimana, kelihatan tidak mana yang kembar?”',
          'Lalu diam dan dengarkan. Mungkin ia akan mengomel dulu. Biarkan, karena sesudah itu biasanya keluar kalimat yang berguna, seperti “yang kembar itu nomornya berurutan”. Tutup dengan pilihan: “Mau tokonya dijeda lima belas menit supaya dapur bisa mengejar? Pukul satu kurang lima saya telepon lagi.”',
          'Kamu tidak menawarkan kepastian yang belum ada. Kamu menawarkan dua hal yang bisa dipegang, yaitu jeda dan jam.') },
      { id: 'jaga', title: 'Mencegah jeda yang sama', body:
        p('Ketika meminta bantuan darurat, selesaikan empat hal dalam panggilan pertama. Apa yang diminta, sampai kapan, siapa yang bisa dihubungi kalau ada kesulitan, dan kapan kamu akan menelepon lagi.') +
        fig('Permintaan tolong yang lengkap', 'Kotak terakhir paling sering hilang, dan paling menentukan nasib tiga kotak sebelumnya.',
          row(node('Apa', 'Pesanan kembar, masak satu'), arr(), node('Sampai kapan', 'Sampai kutelepon lagi'), arr(), node('Ke siapa', 'Nomor ini, langsung'), arr(), node('Jam kabar', '12.35, apa pun hasilnya', true))) +
        p('Kalau kamu tahu akan tenggelam dalam pekerjaan, titipkan panggilan kedua kepada orang lain. Pemilik rumah makan tidak peduli siapa yang menelepon, asalkan ada yang menelepon.') },
      { id: 'pilih', title: 'Kalau ia tetap ingin berhenti', body:
        p('Ada kalanya keputusan mitra untuk berhenti memang tepat. Dapur yang kewalahan bisa menghasilkan pesanan yang salah atau tidak layak. Jangan menahan orang demi menjaga angkamu. Bantu ia berhenti dengan rapi: pesanan mana yang harus diselesaikan, mana yang akan kamu batalkan, dan siapa yang akan mengabari pelanggan.',
          'Setelah semuanya tenang, hubungi lagi tanpa menunggu ia bertanya. Ceritakan apa yang terjadi dan apa yang akan berbeda lain kali. Ia sudah menanggung sebagian gangguanmu, dan ucapan terima kasih yang menyebut pekerjaannya secara spesifik terdengar jauh lebih tulus daripada ucapan umum.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w20-15-kerja-keras-tidak-terlihat',
    title: 'Dari Luar, Tim Sibuk dan Tim Lalai Tampak Sama',
    excerpt: 'Usaha yang tidak diberi tanda tidak bisa dibedakan dari pengabaian. Prinsip memberi sinyal, contohnya di ruang gawat darurat, dan batas supaya sinyalnya tetap jujur.',
    tags: ['Kepercayaan', 'Cara berpikir'],
    lead: 'Coba bayangkan dua pintu tertutup. Di balik pintu pertama orang bekerja tanpa henti. Di balik pintu kedua ruangannya kosong. Dari koridor, kamu melihat dua pintu yang persis sama.',
    sections: [
      { id: 'prinsip', title: 'Prinsipnya', body:
        p('Orang menilai dari hal yang bisa mereka amati. Usaha di dalam ruangan tidak termasuk di dalamnya. Karena itu ' + b('usaha yang tidak memberi tanda akan dinilai sama dengan tidak ada usaha') + ', seberapa pun besarnya.',
          'Prinsip ini terasa kejam, terutama bagi orang yang diajari bahwa kerja baik akan berbicara sendiri. Hasil yang baik memang bisa berbicara sendiri. Masalahnya, saat gangguan hasilnya belum ada. Yang ada hanya proses, dan proses tidak bersuara kecuali kamu menyuarakannya.') +
        iceberg('Yang tampak dari luar', 'Semua hal di bawah garis air nyata, dan semuanya tidak terlihat.',
          'Layar bantuan tanpa balasan',
          'Tiga orang memeriksa catatan sistem',
          'Versi lama sedang disiapkan',
          'Pihak ketiga sudah dihubungi',
          'Data yang rusak sedang dihitung') },
      { id: 'kenapa', title: 'Kenapa kita lupa memberi tanda', body:
        p('Ketika kamu bekerja keras, usahamu terasa sangat nyata. Punggung pegal, kopi dingin, belasan jendela terbuka. Sulit membayangkan bahwa sesuatu yang memenuhi seluruh perhatianmu bisa tidak terlihat sama sekali oleh orang lain.',
          'Ada juga rasa sungkan. Menulis “kami sedang menanganinya” terasa seperti mencari pujian, atau seperti alasan orang yang belum berhasil. Jadi kamu menunggu sampai ada hasil. Padahal pembaca tidak akan menilainya sebagai pamer. Ia hanya ingin tahu pintu mana yang sedang ia tatap.') },
      { id: 'sinyal', title: 'Sinyal mana yang dipercaya', body:
        p('Tidak semua kalimat punya bobot yang sama. Sinyal menjadi kuat kalau sulit dibuat oleh orang yang tidak bekerja.') +
        dots('Bobot berbagai sinyal', 'Gambaran untuk membandingkan, tanpa pengukuran.',
          ['Balasan otomatis', 1, 'Muncul dengan atau tanpa manusia.'],
          ['“Sedang kami tangani”', 2, 'Berguna sekali, melemah kalau diulang.'],
          ['Menyebut detail yang tepat', 4, '“Hanya terjadi di pendaftaran kelas sore.”'],
          ['Kabar tepat pada jam yang dijanjikan', 5, 'Membuktikan ada orang yang menjaga.']) +
        p('Detail bekerja karena menunjukkan bahwa laporannya sudah dibaca. Orang yang menulis “benar, ini hanya terjadi di kelas sore” pasti sudah memeriksa. Kamu tidak perlu menulis banyak, cukup satu hal yang tidak mungkin diketahui tanpa melihat.') },
      { id: 'lain', title: 'Contoh dari ruang gawat darurat', body:
        p('Seseorang mengantar ayahnya ke rumah sakit pada malam hari. Petugas memeriksa sebentar, mengambil darah, lalu pergi. Satu jam berlalu. Di balik tirai, sampelnya sedang diperiksa dan dokter membandingkan hasilnya. Keluarga di kursi tunggu hanya tahu bahwa tidak ada orang yang datang lagi.',
          'Sekarang tambahkan satu kalimat saat petugas pergi: “Hasil darahnya biasanya perlu waktu sekitar satu jam. Kalau sebelum itu Bapak sesak, tekan tombol ini.” Tidak ada perubahan pada pemeriksaan maupun kecepatannya. Yang berubah, satu jam itu sekarang punya arti.',
          'Perhatikan bahwa petugas hanya perlu beberapa detik untuk mengucapkannya. Sinyal yang baik hampir selalu jauh lebih murah daripada pekerjaan yang diwakilinya, dan itulah alasan mengapa sayang sekali kalau dilewatkan.') },
      { id: 'pakai', title: 'Memasangnya pada pekerjaan sehari-hari', body:
        p('Prinsip ini tidak hanya berlaku saat gangguan. Tiket yang kamu kerjakan tiga hari tanpa catatan tampak seperti tiket yang terlupa. Lamaran kerja yang sedang dipertimbangkan tampak seperti lamaran yang dibuang. Beberapa tanda kecil sudah cukup:') +
        ul('Ubah status tiket ketika mulai mengerjakan, dan tulis satu baris ketika menemukan hambatan.',
          'Balas permintaan dengan “sudah kubaca, kujawab besok siang” walau jawabannya belum ada.',
          'Kalau pekerjaan berpindah tangan, kabari peminta bahwa orangnya berganti.') +
        p('Semua contoh itu bisa selesai sebelum kamu sempat merasa terganggu.') },
      { id: 'hasil', title: 'Tanda untuk pekerjaan yang belum berhasil', body:
        p('Bagian tersulit adalah memberi tanda ketika kamu belum maju. Rasanya lebih baik menunggu sampai ada kemajuan. Justru di sanalah tandanya paling berguna, karena orang yang menunggu akan merencanakan sesuatu berdasarkan dugaan bahwa semuanya lancar.',
          'Kamu bisa menyebut apa yang sudah gugur. “Dua kemungkinan sudah diperiksa dan tidak terbukti, sekarang memeriksa yang ketiga” menunjukkan pekerjaan tanpa berpura-pura berhasil. Bagi rekan satu tim, daftar yang sudah gugur bahkan menghemat waktu mereka.') },
      { id: 'batas', title: 'Batasnya: sinyal jangan sampai jadi pekerjaan', body:
        p('Prinsip ini bisa dibelokkan. Kalau yang dihargai hanya yang terlihat, orang akan mulai sibuk terlihat sibuk: laporan setiap jam, rapat untuk melaporkan rapat, pesan larut malam supaya dikira rajin. Sinyal seperti itu menghabiskan tenaga yang seharusnya dipakai bekerja.',
          'Pegangannya ada pada penerima. Beri tanda kepada orang yang sedang menunggu sesuatu darimu, sebanyak yang ia perlukan untuk memutuskan langkahnya. Kalau tidak ada yang menunggu, tidak ada yang perlu ditandai.',
          'Dan kalau kamu berada di sisi koridor, ingat dua pintu tadi. Sebelum menyimpulkan ruangannya kosong, ketuk sekali dan tanyakan kapan kamu bisa berharap mendengar sesuatu. Mungkin ada orang di dalam yang lupa bahwa pintunya tertutup.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w20-16-berhenti-bertanya-berarti-tenang',
    title: 'Mitos: Tidak Ada yang Bertanya Lagi, Berarti Sudah Tenang',
    excerpt: 'Kotak masuk yang sepi bisa berarti semua tertolong, atau semua menyerah. Cara membedakan keduanya dengan melihat apa yang akhirnya dilakukan orang yang tadi gagal.',
    tags: ['Data', 'Pengalaman pengguna'],
    lead: 'Pesan terakhir masuk setengah jam yang lalu. Kamu mengembuskan napas dan mulai menulis bahwa keadaan terkendali. Tunggu sebentar, dari mana kamu tahu?',
    sections: [
      { id: 'lega', title: 'Kenapa sepi terasa seperti kabar baik', body:
        p('Selama gangguan, jumlah pesan terasa seperti suhu badan. Naik berarti gawat, turun berarti pulih. Selama ini hubungan itu cukup sering benar, sehingga kamu tidak pernah memeriksanya.',
          'Ada faktor kelelahan juga. Setelah satu jam dikejar pertanyaan, kotak masuk yang diam adalah hadiah. Tidak ada yang ingin mencurigai hadiah. Jadi kamu menerima penjelasan yang paling menyenangkan dan melewatkan penjelasan lain yang sama masuk akalnya.') },
      { id: 'arti', title: 'Empat arti dari sepi', body:
        p('Ambil contoh aplikasi pendaftaran beasiswa kampus pada malam terakhir. Unggahan berkas gagal sejak pukul delapan. Pukul sepuluh, pesan berhenti masuk. Orang yang tadinya bertanya mungkin sekarang:') +
        quad('Sepi yang mana?', 'Keempatnya menghasilkan kotak masuk yang sama persis.', ['Terlihat di data', 'Tidak terlihat'], ['Urusan beres', 'Belum beres'],
          [['Tertolong', 'Berkasnya akhirnya terunggah'], ['Menemukan jalan lain', 'Mengirim lewat surel panitia'], ['Mengulang sendiri', 'Terdaftar dua kali, belum sadar'], ['Menyerah', 'Menutup laptop dan batal mendaftar']], 3) +
        p('Kotak kanan bawah adalah yang paling merugikan, dan paling diam. Orang yang menyerah tidak mengirim surat perpisahan. Ia cuma tidak kembali.') },
      { id: 'biaya', title: 'Harga dari salah membaca sepi', body:
        p('Kalau kamu menganggap sepi sebagai pulih, beberapa keputusan ikut keliru. Tim dibubarkan terlalu cepat. Batas waktu tidak diperpanjang karena “sudah tidak ada keluhan”. Laporan menyebut dampaknya kecil. Kerusakan yang tersisa baru ditemukan berminggu-minggu kemudian, ketika seorang mahasiswa bertanya kenapa namanya tidak ada di daftar.',
          'Ada akibat yang lebih halus. Tim belajar bahwa keluhan berhenti kalau dibiarkan cukup lama. Pelajaran itu berbahaya karena terlihat berhasil setiap kali dipakai, sampai jumlah pendaftarnya sendiri yang menurun.') },
      { id: 'ganti', title: 'Yang lebih baik dilihat', body:
        p('Kotak masuk mencatat siapa yang masih mau berbicara. Untuk tahu siapa yang tertolong, lihat ' + b('apa yang akhirnya terjadi pada orang yang tadi gagal') + '. Sebagian besar aplikasi menyimpan datanya.') +
        ol('Ambil daftar orang yang mengalami kegagalan selama gangguan. Untuk beasiswa tadi, siapa saja yang mencoba mengunggah dan gagal.',
          'Periksa berapa yang kemudian berhasil. Mereka benar-benar tertolong.',
          'Periksa berapa yang berhasil lebih dari sekali. Mereka perlu dirapikan.',
          'Sisanya belum pernah berhasil. Hubungi mereka lebih dulu, jangan menunggu mereka bertanya.') +
        table(['Yang kamu lihat', 'Yang diberitahukannya', 'Yang tidak diberitahukannya'],
          ['Jumlah pesan', 'Siapa yang masih mau bicara', 'Siapa yang sudah menyerah'],
          ['Unggahan yang berhasil', 'Sistem sudah bisa dipakai', 'Apakah orang yang gagal kembali'],
          ['Daftar gagal yang belum berhasil', 'Siapa yang masih perlu ditolong', 'Alasan mereka tidak kembali']) },
      { id: 'hubungi', title: 'Menghubungi yang sudah diam', body:
        p('Menyapa orang yang tidak lagi mengeluh terasa seperti membangunkan masalah. Banyak yang ragu di sini. Tetapi pesan yang tepat biasanya disambut dengan lega: “Tadi malam unggahan berkas Anda gagal karena gangguan di sistem kami. Sekarang sudah bisa, dan batas waktunya diperpanjang sampai besok pukul 12.00.”',
          'Pesan itu mengembalikan kesempatan yang dikira sudah hilang. Pastikan perpanjangannya memang sudah disetujui panitia sebelum ditulis, dan kirim hanya kepada orang yang datanya menunjukkan kegagalan. Mengirimnya ke semua pendaftar akan membuat orang yang sudah berhasil ikut cemas.',
          'Kalau kamu tidak punya data kegagalan per orang, gunakan perbandingan kasar. Hitung pendaftar pada jam-jam itu lalu bandingkan dengan malam terakhir periode sebelumnya. Hasilnya tidak presisi, dan tetap lebih jujur daripada menebak dari sepinya pesan. Catat juga kekurangan data itu sebagai pekerjaan berikutnya.') },
      { id: 'jalan-lain', title: 'Dengarkan juga yang menemukan jalan lain', body:
        p('Satu kelompok sering dihitung sebagai masalah yang selesai, yaitu pendaftar yang mengirim berkas lewat surel panitia. Urusan mereka memang beres, tetapi ada pekerjaan baru di sana. Berkasnya harus dimasukkan ke sistem dengan tangan, dan kalau tidak ada yang tahu, berkas itu bisa tertinggal di kotak surel.',
          'Tanyakan kepada panitia, kasir, atau siapa pun yang berhadapan langsung: “Selama gangguan, orang datang ke kamu lewat mana?” Jawabannya menutup sebagian lubang di datamu, dan menunjukkan jalan darurat yang ternyata sudah dipakai orang tanpa kamu siapkan.') },
      { id: 'benar', title: 'Kapan sepi memang berarti tenang', body:
        p('Sepi bisa dipercaya kalau ada bukti lain yang mendukungnya. Misalnya, pesan berhenti tepat setelah kabar yang jelas dikirim, jumlah unggahan kembali seperti malam biasa, dan sebagian besar orang yang gagal sudah berhasil.',
          'Untuk gangguan kecil, pemeriksaan penuh juga berlebihan. Kalau hanya dua orang yang terkena dan keduanya sudah membalas “sudah bisa”, tutup saja.',
          'Di luar itu, ubah refleksnya. Ketika kotak masuk mendadak sunyi, jangan bertanya “kenapa mereka berhenti mengeluh?” dalam nada bersyukur. Tanyakan dengan rasa ingin tahu, lalu buka datanya. Jawabannya cuma butuh beberapa menit, dan ada orang yang masih bisa kamu susul.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w20-17-daftar-orang-yang-menunggu',
    title: 'Membuat Daftar Orang yang Menunggu Kabar Darimu',
    excerpt: 'Siapa saja yang harus dikabari saat aplikasi terganggu, lewat jalur apa, dan siapa yang mengirim? Susun daftarnya sekarang dengan contoh dari layanan bus sekolah.',
    tags: ['Persiapan', 'Template'],
    lead: 'Di tengah gangguan, ingatanmu hanya cukup untuk orang yang paling berisik. Daftar yang ditulis pada hari tenang akan mengingatkanmu pada orang yang menunggu tanpa suara.',
    sections: [
      { id: 'kelompok', title: 'Empat kelompok yang hampir selalu ada', body:
        hub('Siapa yang menunggu', 'Nama kelompoknya berbeda di setiap aplikasi, kebutuhannya mirip.', 'Gangguan', 'Satu kejadian, empat penantian',
          ['Pengguna yang tertahan', 'Butuh tahu harus melakukan apa sekarang.'],
          ['Penjalan jalan darurat', 'Butuh tahu sampai kapan dan siapa yang bisa dihubungi.'],
          ['Tim layanan', 'Butuh kalimat yang boleh diucapkan.'],
          ['Pemilik keputusan', 'Butuh tahu besarnya dampak dan pilihan yang tersedia.']) +
        p('Kelompok kedua layak mendapat perhatian lebih. Mereka mengerjakan sesuatu yang biasanya dikerjakan sistem, dengan tangan, sambil berhadapan dengan orang yang kesal. Karena sudah “diurus” lewat satu panggilan telepon, nama mereka cepat hilang dari pikiranmu.') },
      { id: 'contoh', title: 'Contoh: aplikasi bus sekolah', body:
        p('Aplikasi ini memberi tahu orang tua ketika bus mendekati titik jemput. Suatu pagi posisinya berhenti diperbarui. Bus tetap berjalan, tetapi tidak ada yang tahu di mana. Mari susun daftarnya, seolah kejadian itu belum terjadi.') +
        table(['Siapa', 'Yang ingin mereka tahu', 'Lewat mana', 'Siapa yang mengirim'],
          ['Orang tua di titik jemput', 'Bus jalan atau tidak, jam berapa sampai', 'Notifikasi, grup kelas', 'Admin sekolah'],
          ['Sopir dan pendamping', 'Perlu mengabari manual atau tidak', 'Telepon', 'Petugas operasional'],
          ['Tim layanan', 'Kalimat untuk menjawab telepon', 'Catatan bersama', 'Programmer jaga'],
          ['Kepala sekolah', 'Berapa rute kena, ada anak tertinggal atau tidak', 'Telepon', 'Petugas operasional']) +
        p('Menulis kolom kedua dengan kata-kata mereka sendiri akan membantu nanti. Orang tua tidak bertanya “apakah pelacakan berfungsi?”. Mereka bertanya apakah anaknya masih harus berdiri di pinggir jalan.') },
      { id: 'langkah', title: 'Langkah menyusunnya', body:
        ol(b('Mulai dari satu gangguan yang masuk akal.') + ' Daftar untuk “semua kemungkinan” tidak akan pernah selesai.',
          b('Telusuri akibatnya keluar.') + ' Siapa yang pertama merasakan? Siapa yang akan ditanya oleh orang itu? Teruskan sampai tidak ada nama baru.',
          b('Tulis jalurnya dengan lengkap.') + ' Nomor telepon yang bisa diangkat, nama grup, alamat halaman. “Lewat telepon” belum cukup.',
          b('Tunjuk pengirimnya sebagai peran.') + ' Nama orang bisa cuti. Tulis “programmer jaga”, lalu pastikan ada jadwal jaganya.',
          b('Beri urutan.') + ' Siapa yang akan dirugikan paling cepat kalau tidak tahu? Dia yang pertama.') +
        p('Untuk bus sekolah, urutannya mungkin mengejutkan. Sopir dan pendamping lebih dulu, karena hanya mereka yang bisa memberi tahu posisi bus. Tanpa kabar dari mereka, kalimat untuk orang tua tidak punya isi.') },
      { id: 'jalur', title: 'Periksa jalurnya, jangan hanya namanya', body:
        p('Banyak daftar gugur di titik ini. Notifikasi dari aplikasi tidak akan terkirim kalau aplikasinya sendiri yang mati. Nomor di dokumen ternyata milik orang yang sudah pindah kerja. Grup percakapan hanya bisa ditulisi oleh satu admin yang sedang di pesawat.',
          'Untuk setiap baris, ajukan dua pertanyaan: apakah jalur ini tetap hidup ketika sistem kita mati, dan apakah ada jalur kedua? Lalu lakukan percobaan kecil. Telepon nomornya, kirim pesan uji ke grup dengan keterangan bahwa itu uji coba.',
          'Perhatikan juga izin menghubungi. Pakai data kontak hanya untuk keperluan yang sudah diketahui pemiliknya, dan simpan daftar ini di tempat yang aksesnya terbatas karena isinya nomor pribadi.') },
      { id: 'pakai', title: 'Saat gangguan benar-benar datang', body:
        checks('Berjalan menyusuri daftar',
          'Orang di jalan darurat sudah dihubungi dan tahu jam kabar berikutnya.',
          'Tim layanan sudah memegang kalimat yang boleh diucapkan.',
          'Pengguna yang tertahan sudah mendapat kabar di tempat mereka melihat.',
          'Pemilik keputusan tahu besarnya dampak, tanpa harus bertanya.',
          'Setiap kelompok juga menerima kabar penutup setelah pulih.') +
        p('Butir terakhir sering terlewat untuk kelompok kedua. Pendamping bus bisa terus menelepon orang tua sampai sore karena tidak ada yang bilang sistemnya sudah normal sejak pukul delapan.') },
      { id: 'latih', title: 'Uji daftarnya tanpa menunggu gangguan', body:
        p('Kumpulkan dua atau tiga orang selama lima belas menit. Satu orang membacakan kejadian: “Pukul enam lewat sepuluh, posisi semua bus berhenti bergerak.” Yang lain menyusuri daftar dan menyebutkan siapa yang mereka hubungi, lewat mana, dan apa kalimat pertamanya.',
          'Lubangnya cepat terlihat. Mungkin semua orang menunggu petugas operasional, padahal ia baru masuk pukul tujuh. Temuan seperti itu murah kalau muncul di latihan.') },
      { id: 'batas', title: 'Jaga supaya daftarnya tetap pendek', body:
        p('Godaan terbesar saat menyusun daftar adalah memasukkan semua orang. Kalau lima belas pihak harus dikabari, tidak ada yang sempat memperbaiki apa pun. Untuk setiap baris, tanyakan keputusan apa yang akan berubah kalau orang ini tahu. Kalau tidak ada, ia cukup membaca ringkasannya nanti.',
          'Untuk aplikasi kecil yang kamu urus sendiri, daftarnya mungkin hanya dua baris, dan itu tidak apa-apa. Tulis tetap, karena pada pagi yang kacau dua baris pun bisa terlupa. Periksa ulang setiap kali ada orang masuk atau keluar dari tim, dan sesudah setiap gangguan tambahkan satu nama yang ternyata tertinggal.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w20-18-saat-kamu-yang-menunggu',
    title: 'Saat Kamu yang Menunggu dan Tidak Ada yang Bicara',
    excerpt: 'Ingat layanan yang macet ketika kamu sangat membutuhkannya. Perasaanmu waktu itu adalah bahan terbaik untuk memahami orang yang kini menunggu kabar darimu.',
    tags: ['Refleksi', 'Empati'],
    lead: 'Sebelum menjadi pembuat aplikasi, kamu adalah pemakainya. Pengalaman menunggu di sisi itu mudah terlupa begitu kamu pindah ke belakang layar.',
    sections: [
      { id: 'ingat', title: 'Kembali ke satu antrean', body:
        p('Cari satu ingatan ketika kamu tertahan oleh layanan orang lain. Mungkin tiket kereta yang sudah dibayar tidak muncul, sementara keretanya berangkat empat puluh menit lagi. Mungkin internet rumah putus pada malam sebelum ujian. Mungkin paket obat yang statusnya tidak bergerak tiga hari.',
          'Ingat detail di sekitarnya: kamu berada di mana, apa yang kamu pegang, siapa yang menunggu bersamamu. Detail itu membantu perasaannya kembali, dan perasaan itulah yang akan kamu periksa.') +
        story('Yang mungkin lewat di kepalamu', 'Contoh dari penantian tiket kereta. Bandingkan dengan urutanmu sendiri.',
          { at: '5 menit', title: '“Mungkin lambat saja”', text: 'Menyegarkan layar sambil berjalan.' },
          { at: '15 menit', title: '“Apa salahku?”', text: 'Memeriksa surel, saldo, dan nomor pesanan berulang kali.' },
          { at: '25 menit', title: '“Mereka tidak peduli”', text: 'Menulis pesan yang nadanya kamu sesali kemudian.', mood: 'down' },
          { at: '30 menit', title: '“Aku urus sendiri”', text: 'Membeli tiket kedua di loket.', mood: 'down' }) },
      { id: 'tanya', title: 'Pertanyaan untuk ingatan itu', body:
        ol(b('Apa yang kamu bayangkan tentang orang di balik layanannya?') + ' Tulis dengan jujur, termasuk tuduhan yang berlebihan.',
          b('Dari mana kamu mendapat bayangan itu?') + ' Adakah bukti, atau hanya layar yang diam?',
          b('Pada menit ke berapa kamu berhenti berharap?') + ' Ingat apa yang membuatmu berhenti.',
          b('Kalimat apa yang akan mengubah keputusanmu?') + ' Coba tulis kalimatnya, sependek mungkin.',
          b('Kalau ada kabar yang datang, apa yang kamu rasakan?') + ' Dan bagian mana dari kabar itu yang bekerja?') },
      { id: 'arti', title: 'Membaca jawabanmu', body:
        p('Pertanyaan kedua biasanya paling membuka mata. Hampir semua tuduhanmu dibangun dari ketiadaan. Tidak ada yang berkata “kami tidak peduli”. Kamu menyusunnya sendiri, dan rasanya sangat meyakinkan.',
          'Angka dari pertanyaan ketiga patut dicatat. Itulah batas kesabaranmu pada hari yang buruk, dan kemungkinan besar pengguna aplikasimu tidak jauh berbeda. Kalau kamu menyerah pada menit kedua puluh lima, kabar pertama yang datang pada menit keempat puluh tidak akan menolong siapa pun.',
          'Untuk pertanyaan keempat, perhatikan apa yang ' + b('tidak') + ' kamu tulis. Jarang ada orang yang menulis “penyebabnya adalah gangguan basis data”. Kebanyakan menulis sesuatu seperti “tiket Anda aman, tunjukkan bukti bayar ini di pintu masuk”.') +
        receipt('Yang kamu bayar selama menunggu', 'Contoh isi. Ganti dengan milikmu, lalu bandingkan dengan harga satu kalimat kabar.', 'satu layanan yang tak lagi kamu percaya',
          ['Tiket kedua', 'uang'],
          ['Empat puluh menit panik', 'tenaga'],
          ['Pesan marah yang disesali', 'rasa malu'],
          ['Cerita ke teman sepulangnya', 'nama baik mereka']) },
      { id: 'balik', title: 'Bawa ingatan itu ke mejamu', body:
        p('Sekarang bayangkan seseorang mengalami hal yang sama dengan aplikasimu. Ia berdiri di suatu tempat, memegang sesuatu, ditunggu oleh seseorang. Kamu tidak akan pernah melihatnya. Yang kamu lihat hanya satu baris di daftar laporan.',
          'Tulis satu kalimat yang dulu kamu inginkan, lalu ganti kata-katanya supaya cocok dengan aplikasimu. Kalimat “tiket Anda aman, tunjukkan bukti bayar ini” bisa menjadi “berkas Anda sudah tersimpan, tidak perlu mengunggah ulang”. Bentuknya sama: hal yang dicemaskan sudah aman, dan ini yang perlu dilakukan.',
          'Mungkin ingatanmu berbeda. Ada orang yang justru teringat layanan yang mengabari dengan baik, dan sampai sekarang masih memakainya walau pernah macet. Kalau itu yang muncul, periksa apa yang mereka lakukan dan tirulah. Contoh yang baik sama bergunanya dengan luka.') },
      { id: 'hati', title: 'Satu hal yang perlu diwaspadai', body:
        p('Pengalamanmu adalah petunjuk, dan tidak mewakili semua orang. Kamu mungkin nyaman membaca halaman status, sementara pengguna aplikasimu hanya membuka pesan singkat. Kamu mungkin sabar menunggu satu jam karena sedang di rumah, sementara mereka berdiri di jalan bersama anak kecil.',
          'Jadi pakai ingatan itu untuk menebak perasaannya, lalu tanyakan kepada orang sungguhan untuk detailnya. Satu percakapan dengan pengguna yang pernah tertahan akan memperbaiki banyak tebakan.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Ambil batas menit yang kamu temukan pada pertanyaan ketiga. Jadikan itu ukuran untuk kabar pertama timmu: kalau kamu sendiri menyerah pada menit kedua puluh lima, usahakan kabar pertama keluar jauh sebelumnya.',
          'Kalau angka itu terasa mustahil dengan cara kerja sekarang, jangan dulu menyerah. Cari bagian yang paling lama. Mungkin kalimatnya sudah ada pada menit kelima dan sisanya habis untuk mencari orang yang boleh menyetujui.','Lalu ceritakan ingatanmu kepada satu rekan dan minta ceritanya. Dua cerita menunggu lebih mudah diingat daripada aturan apa pun tentang waktu tanggap. Saat gangguan berikutnya datang dan seseorang berkata “nanti saja dikabari”, kalian berdua akan teringat kursi tunggu yang sama.') },
    ],
  },
];
