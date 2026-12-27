import { p, ul, ol, b, quote, table, vs, checks, story, iceberg, anatomy, dots, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w21-01-rapat-setelah-sistem-pulih',
    title: 'Rapat Paling Sunyi Terjadi Setelah Sistem Pulih',
    excerpt: 'Gangguannya sudah beres, penyebabnya sudah ketemu, tetapi ruang rapat terasa tegang. Pahami apa yang ditakuti orang dan cara membuka rapat dengan aman.',
    tags: ['Insiden', 'Budaya Tim'],
    lead: 'Saat sistem mati, orang saling membantu tanpa diminta. Dua hari kemudian orang yang sama duduk berjauhan dan menunggu siapa yang akan ditanya lebih dulu. Ada sesuatu yang berubah di antara dua hari itu.',
    sections: [
      { id: 'ruang', title: 'Yang hilang antara Jumat dan Senin', body:
        p('Sebuah koperasi punya aplikasi simpan pinjam. Jumat sore, cicilan sebagian anggota terpotong dua kali. Tim bergerak cepat: pemotongan dihentikan, uang dikembalikan, anggota dikabari. Malam itu grup penuh ucapan terima kasih.',
          'Senin pagi ada rapat untuk membahasnya. Programmer yang menulis perubahan datang paling awal dan memilih kursi dekat pintu. Orang yang merilisnya sibuk merapikan kabel. Petugas layanan anggota membawa cetakan percakapan, lalu membalik kertasnya supaya tidak terbaca.',
          'Tidak ada yang menuduh siapa pun. Perbedaannya ada pada tujuan yang dirasakan. Jumat, semua orang punya lawan yang sama, yaitu gangguan. Senin, gangguannya sudah tidak ada, dan ruangan itu seperti mencari lawan baru.') },
      { id: 'takut', title: 'Yang dibawa orang ke dalam ruangan', body:
        p('Kalau kamu bertanya, mereka mungkin menjawab “tidak apa-apa”. Padahal banyak yang sedang dihitung diam-diam.') +
        iceberg('Suasana di meja rapat', 'Bagian bawah jarang diucapkan, tetapi menentukan apa yang akan kamu dengar.', '“Baik, kita mulai saja.”',
          'Apakah namaku sudah ada di laporan?', 'Kalau aku cerita soal langkah yang kulewati, apa akibatnya?', 'Atasanku ikut hadir. Ini penilaian atau pembahasan?', 'Bolehkah aku menunjukkan keluhan yang kasar?') +
        p('Semua pertanyaan itu masuk akal. Orang menebak aturan main dari pengalaman, dan banyak yang pernah mengikuti rapat yang berakhir dengan satu orang tertunduk. Selama aturannya belum disebut, mereka akan memilih langkah paling aman: menjawab sependek mungkin.') },
      { id: 'harga', title: 'Kenapa sunyi ini mahal', body:
        p('Rapat setelah insiden hidup dari detail. Kapan tanda pertama muncul? Apa yang terlihat di layar saat perubahan disetujui? Langkah mana yang selama ini rutin dilewati karena merepotkan? Tidak ada sistem yang mencatat semua itu. Sebagian besar hanya ada di kepala orang yang sedang menunduk.',
          'Kalau detail itu tidak keluar, rapat tetap akan menghasilkan sesuatu. Ada notulen, ada kesimpulan, ada rasa lega. Yang tidak ada adalah pemahaman kenapa potongan cicilan bisa berjalan dua kali. Celahnya tetap menganga, dan sekarang tim merasa sudah menutupnya. Keadaan itu lebih berbahaya daripada tidak rapat sama sekali.') +
        p('Coba bayangkan akibatnya bagi koperasi tadi. Laporan menyebut perubahan kode yang keliru, lalu tim menambah satu pemeriksaan kode. Padahal petugas layanan anggota tahu bahwa keluhan pertama sudah masuk sebelum pemotongan kedua berjalan. Seandainya kertas yang dibalik itu dibuka, tim akan memilih perbaikan lain: jalur agar keluhan soal uang sampai ke programmer dalam hitungan menit.') },
      { id: 'buka', title: 'Lima menit pertama menentukan sisanya', body:
        p('Kabar baiknya, suasana bisa diarahkan, dan pekerjaannya kebanyakan terjadi di awal.') +
        ol(b('Sebut tujuan dengan kalimat biasa.') + ' “Kita mau tahu bagaimana cicilan bisa terpotong dua kali, lalu memilih satu perbaikan.”',
          b('Sebut apa yang tidak akan terjadi.') + ' “Cerita di sini tidak dipakai untuk menilai siapa pun.” Ucapkan hanya kalau kamu memang bisa menepatinya.',
          b('Akui kerja baik hari itu.') + ' Sebut yang konkret, misalnya anggota dikabari sebelum mereka sempat datang ke kantor.',
          b('Mulai dari fakta yang ringan.') + ' Minta orang membacakan jam pesan pertama masuk. Suara pertama di ruangan sebaiknya berupa data, supaya orang terbiasa bicara tanpa merasa mengaku.') +
        p('Langkah kedua perlu disepakati dengan atasan sebelum rapat. Janji yang dilanggar sekali akan diingat jauh lebih lama daripada janji yang tidak pernah dibuat.') },
      { id: 'susunan', title: 'Hal kecil yang ikut berbicara', body:
        p('Orang membaca ruangan sebelum mendengar kata-kata. Kursi yang berhadapan seperti sidang, layar yang sudah menampilkan nama penulis perubahan, atau tamu penting yang duduk diam sambil mencatat, semuanya mengirim pesan.') +
        table(['Yang terlihat', 'Yang terbaca', 'Gantinya'],
          ['Layar berisi nama dan kode', 'Tersangkanya sudah ada', 'Layar kosong berjudul “Urutan kejadian”'],
          ['Atasan mencatat sendiri', 'Ini penilaian', 'Satu notulen terbuka untuk semua'],
          ['Peserta sepuluh orang lebih', 'Aku akan ditonton', 'Hanya yang terlibat dan satu pemandu']) +
        p('Kalau pesertanya tersebar dan rapat dilakukan lewat panggilan video, berlaku hal yang sama. Bagikan catatan yang bisa diisi semua orang, dan jangan merekam tanpa bertanya.') },
      { id: 'batas', title: 'Kapan rapat ini tidak cocok', body:
        p('Tidak semua gangguan perlu ruangan dan jam khusus. Gangguan yang tidak dirasakan siapa pun cukup ditulis dalam dua baris. Memanggil semua orang untuk hal sekecil itu malah membuat rapat berikutnya dianggap beban.',
          'Ada pula kejadian yang memang harus ditangani lewat jalur lain, misalnya data yang sengaja dibocorkan atau uang yang diambil. Di sana ada pemeriksaan, dan orang berhak tahu bahwa ini pemeriksaan. Jangan menyamarkannya sebagai rapat belajar, karena sesudah itu tidak akan ada yang percaya pada rapat belajar mana pun.',
          'Di luar dua keadaan itu, sunyi di awal rapat adalah hal wajar. Tugasmu memastikan kesunyian itu tidak bertahan sampai akhir.') }
    ]
  },
  {
    no: 2, kind: 'Situasi', slug: 'w21-02-kue-di-tengah-meja',
    title: 'Kue di Tengah Meja, dan Tidak Ada yang Mengambil',
    excerpt: 'Kamu masuk ke rapat setelah gangguan dan udara terasa berat. Kenali tanda orang sedang berjaga, lalu gunakan sepuluh menit pertama untuk melonggarkannya.',
    tags: ['Insiden', 'Komunikasi'],
    lead: 'Seseorang sengaja membeli kue supaya suasana cair. Sepuluh menit berlalu, plastiknya masih tertutup rapat. Kue itu sedang memberitahumu sesuatu.',
    sections: [
      { id: 'masuk', title: 'Kamu baru saja menutup pintu', body:
        p('Akhir pekan lalu harga promo di kasir sebuah jaringan minimarket salah. Minyak goreng yang seharusnya dipotong sepuluh persen dijual dengan harga nol di beberapa cabang. Semua sudah dibetulkan. Sekarang kamu masuk ke ruang rapat, dan inilah yang terlihat.') +
        ul('Orang yang memasukkan data promo duduk di kursi paling ujung, padahal kursi tengah kosong.',
          'Seseorang membuka laptop, menutupnya, lalu membukanya lagi tanpa mengetik apa pun.',
          'Percakapan berhenti ketika kamu masuk.',
          'Tidak ada yang bercanda soal minyak goreng, padahal hari Sabtu leluconnya bertebaran di grup.') +
        p('Kamu mungkin tergoda menganggap mereka lelah atau belum minum kopi. Coba baca lagi. Orang lelah akan bersandar. Orang yang berjaga duduk tegak dan memperhatikan pintu.') },
      { id: 'apa', title: 'Apa yang sedang berlangsung', body:
        p('Setiap orang sedang menebak posisi. Siapa yang akan ditanya? Apa yang sudah diketahui atasan? Apakah orang di sebelahku akan menyebut namaku? Karena semua menebak bersamaan, tidak ada yang mau bergerak lebih dulu. Mengambil kue pun terasa seperti menarik perhatian.',
          'Yang menarik, belum ada satu kata pun yang diucapkan tentang kesalahan. Ketegangan itu datang dari bayangan, dan bayangan tumbuh subur selama tidak ada yang menjelaskan untuk apa kalian berkumpul.') +
        dots('Yang dipikirkan peserta sebelum rapat dibuka', 'Perbandingan dalam titik, sebagai gambaran saja.',
          ['Apakah aku akan disalahkan?', 5, 'Memakan hampir seluruh perhatian.'],
          ['Apa yang boleh kuceritakan?', 4, 'Menentukan panjang jawaban.'],
          ['Apa yang terjadi hari Sabtu?', 2, 'Padahal ini alasan kalian berkumpul.'],
          ['Bagaimana mencegahnya?', 1, 'Belum sempat terpikir.']) +
        p('Perhatikan juga siapa yang paling banyak bergerak. Orang yang merasa aman biasanya mengisi ruangan: ia menyapa, mengatur kabel, menawarkan minum. Orang yang merasa terancam mengecil. Kalau kamu melihat orang yang sehari-hari cerewet mendadak sibuk dengan ponselnya, kamu sedang melihat selisih antara dirinya yang biasa dan dirinya yang berjaga.') },
      { id: 'awal', title: 'Tanda yang muncul sebelum hari rapat', body:
        p('Ketegangan biasanya sudah mengirim kabar lebih dulu. Ada yang bertanya lewat pesan pribadi, “Rapatnya wajib?” Ada yang mengirim penjelasan panjang tanpa diminta, lengkap dengan tangkapan layar yang membuktikan ia sudah mengikuti prosedur. Ada pula yang meminta maaf berulang kali.',
          'Kalau kamu menerima pesan seperti itu, jangan membalas dengan “santai saja”. Kalimat itu menutup pembicaraan. Balaslah dengan sesuatu yang bisa dipegang: siapa yang akan hadir, apa yang akan ditanyakan, dan apa yang tidak akan dibahas. Orang menjadi tenang ketika tebakannya berkurang.') },
      { id: 'sepuluh', title: 'Isi sepuluh menit pertama', body:
        story('Melonggarkan ruangan', 'Menitnya contoh. Kamu bisa melakukannya walaupun tidak memimpin rapat.',
          { at: 'Menit 0', title: 'Duduk di dekat yang di ujung', text: 'Kursi tengah boleh menunggu.' },
          { at: 'Menit 1', title: 'Buka kuenya', text: 'Ambil satu, lalu geser piringnya ke orang sebelah.' },
          { at: 'Menit 2', title: 'Sebut tujuan', text: '“Kita mau tahu bagaimana harga nol bisa sampai ke kasir.”', mood: 'up' },
          { at: 'Menit 4', title: 'Minta satu fakta ringan', text: '“Cabang mana yang pertama menelepon, dan jam berapa?”' },
          { at: 'Menit 7', title: 'Tulis di layar', text: 'Jam dan kejadian, tanpa nama.', tag: 'arah terlihat', mood: 'up' },
          { at: 'Menit 10', title: 'Lempar pertanyaan kedua', text: '“Sebelum telepon itu, apa yang sudah terjadi?”' }) +
        p('Membuka kue terdengar sepele, dan memang sepele. Gunanya sebagai isyarat bahwa ruangan ini boleh dipakai seperti biasa. Kalau setelah itu kalian langsung membicarakan siapa yang mengetik angka nol, kuenya tidak akan menolong siapa pun.') },
      { id: 'peserta', title: 'Kalau kamu yang duduk di ujung', body:
        p('Mungkin justru kamu yang memasukkan data promo itu. Tidak perlu membuka dengan pengakuan panjang. Siapkan tiga hal di secarik kertas: apa yang kamu lihat di layar saat itu, apa yang kamu yakini benar, dan di titik mana kenyataannya berbeda.',
          'Kertas itu menolongmu bercerita tanpa membela diri. “Kolom potongan kuisi sepuluh, dan di formulir tidak ada tanda persen” jauh lebih berguna bagi semua orang daripada “maaf, aku ceroboh”. Kalimat pertama membuka jalan menuju formulirnya. Kalimat kedua mengajak orang menghiburmu, lalu rapat selesai tanpa ada yang memperbaiki apa pun.') +
        p('Kalau ada yang memotong ceritamu dengan “kok bisa?”, anggap saja itu pertanyaan sungguhan. Jawab dengan keadaan: berapa kolom yang harus diisi, sampai jam berapa kamu mengisinya, dan apa yang muncul di layar setelah menekan simpan. Semakin rinci keadaannya, semakin sulit orang lain membayangkan bahwa mereka pasti tidak akan terjebak.') },
      { id: 'jangan', title: 'Jangan memaksa ruangan menjadi ceria', body:
        p('Ada godaan untuk mengusir ketegangan dengan lelucon. Kadang berhasil, kadang orang yang sedang merasa bersalah mendengarnya sebagai sindiran. Lebih aman bersikap biasa: suara normal, pertanyaan jelas, dan tidak buru-buru mengisi setiap jeda.',
          'Ada pula rapat yang memang berat, misalnya ketika pelanggan dirugikan cukup besar. Mengakui beratnya lebih jujur daripada berpura-pura ringan. “Ini kejadian yang tidak enak buat semua orang, dan kita bahas supaya tidak terulang” sudah cukup.',
          'Perhatikan saja piringnya. Ketika seseorang mengulurkan tangan tanpa melihat sekeliling dulu, rapat yang sebenarnya baru dimulai.') }
    ]
  },
  {
    no: 3, kind: 'Konsep', slug: 'w21-03-ingatan-rapat-lama',
    title: 'Orang Membawa Ingatan Rapat Lama ke Ruangan Baru',
    excerpt: 'Aturan tak tertulis sebuah tim terbentuk dari cara rapat terakhir berakhir. Ini alasan satu kalimat pembuka bisa bekerja, dan syarat agar ia dipercaya.',
    tags: ['Budaya Tim', 'Rapat'],
    lead: 'Kamu bisa mengganti ruangan, mengganti agenda, bahkan mengganti pemimpin rapat. Orang akan tetap bersikap sesuai rapat terakhir yang mereka ingat, sampai ada bukti bahwa aturannya sudah lain.',
    sections: [
      { id: 'prinsip', title: 'Rapat dimulai sebelum ada yang bicara', body:
        p('Di atas kertas, rapat dimulai pada jam yang tertulis di undangan. Pada kenyataannya, sikap orang sudah terbentuk begitu mereka membaca judulnya. “Pembahasan gangguan hari Sabtu” akan terbaca berbeda oleh dua tim yang berbeda. Di satu tim artinya “kita akan membongkar sesuatu yang menarik”. Di tim lain artinya “siapkan pembelaan”.',
          'Prinsipnya: ' + b('orang menyesuaikan kejujurannya dengan akibat yang terakhir kali mereka lihat.') + ' Akibat itu tidak harus menimpa diri mereka. Cukup melihat seorang rekan dipermalukan sekali, seluruh ruangan ikut belajar.') },
      { id: 'kenapa', title: 'Kenapa ingatan mengalahkan agenda', body:
        p('Bayangkan kamu pernah menyentuh setrika panas. Seseorang berkata setrika yang ini dingin. Kamu tetap akan mendekatkan punggung tangan perlahan-lahan. Kamu tidak menuduh orang itu berbohong. Kamu hanya tahu bahwa harga salah percaya lebih mahal daripada harga berhati-hati.',
          'Hitungan yang sama berlaku di ruang rapat. Kalau seseorang jujur dan ternyata aman, yang ia dapat adalah rapat yang sedikit lebih baik. Kalau ia jujur dan ternyata tidak aman, yang hilang bisa berupa nama baik. Dengan timbangan seperti itu, diam adalah pilihan yang masuk akal, dan kamu tidak bisa mengubahnya dengan menyuruh orang lebih terbuka.') +
        quad('Pilihan seorang peserta', 'Selama kotak kanan bawah pernah terjadi, orang akan memilih sisi kiri.', ['Diam', 'Jujur'], ['Ruangan aman', 'Ruangan tidak aman'],
          [['Tidak terjadi apa-apa', 'Tim kehilangan satu petunjuk'], ['Tim belajar', 'Celahnya terlihat'], ['Selamat hari ini', 'Celahnya menunggu'], ['Menanggung sendiri', 'Yang lain ikut berhenti bicara']], 1) },
      { id: 'kalimat', title: 'Cara kerja kalimat pertama', body:
        p('Kalimat pembuka yang menyebut tujuan melakukan satu hal penting: ia memindahkan aturan dari tebakan ke ucapan. Sebelumnya setiap orang punya versi sendiri tentang apa yang akan terjadi. Sesudahnya ada satu versi yang didengar bersama, dan siapa pun boleh menagihnya.') +
        anatomy('Satu pembuka, tiga tugas', 'Ucapkan dengan nada biasa. Dibacakan seperti pengumuman resmi, ia kehilangan tenaganya.',
          ['Kita mencari celah di cara kerja kita.', 'Menunjuk sasaran, supaya perhatian tidak mencari orang.'],
          ['Tidak ada yang dihukum karena bercerita jujur.', 'Menyebut ketakutan yang paling umum dengan terang.'],
          ['Kalau saya melenceng, tolong ingatkan.', 'Memberi peserta hak untuk menagih janjinya.']) +
        p('Potongan ketiga sering dilupakan. Tanpa itu, pembuka hanya janji sepihak. Dengan itu, orang paling muda di ruangan pun punya pegangan untuk berkata, “Tadi katanya kita tidak bahas siapanya.”') },
      { id: 'tepati', title: 'Bagian yang sebenarnya sulit', body:
        p('Kalimat pembuka hanya meminjam kepercayaan. Pinjaman itu dibayar oleh apa yang terjadi sesudah rapat. Orang akan memperhatikan apakah nama tertentu muncul di surel ke direksi. Mereka memperhatikan apakah programmer yang bercerita tadi mendadak dipindah dari proyek. Mereka mendengar lelucon di pantry.',
          'Kalau yang mereka lihat cocok dengan yang diucapkan, rapat berikutnya dimulai sedikit lebih ringan. Setelah beberapa kali, pembukanya hampir tidak perlu diucapkan lagi. Kalau tidak cocok, kalimat yang sama akan terdengar seperti jebakan, dan kamu lebih baik tidak pernah mengucapkannya.') +
        p('Pembuktian yang paling kuat justru terjadi pada kejadian kecil. Seseorang berkata, “Aku tadi salah kirim tautan,” dan kamu menjawab, “Oke, tautan yang benar yang mana?” Percakapan itu berlangsung sepuluh detik. Orang di sekitar mendengarnya, menyimpannya, lalu memakainya sebagai ramalan tentang apa yang akan terjadi ketika kesalahannya jauh lebih besar.') },
      { id: 'lain', title: 'Prinsip yang sama di dapur restoran', body:
        p('Seorang juru masak baru menyadari kaldu yang ia pakai sudah basi, dan dua mangkuk telanjur keluar. Apa yang ia lakukan dalam lima detik berikutnya sangat bergantung pada malam-malam sebelumnya. Kalau ia pernah melihat orang dibentak di depan semua staf karena piring pecah, ia mungkin membuang sisa kaldunya diam-diam dan berharap tamu tidak apa-apa.',
          'Kalau yang pernah ia lihat adalah kepala dapur berkata “tarik mangkuknya, ganti, nanti kita atur ulang rak kaldu”, ia akan berteriak saat itu juga. Orangnya sama, kaldunya sama. Yang berbeda hanya ingatan tentang apa yang terjadi pada orang terakhir yang bersuara.') },
      { id: 'patah', title: 'Di mana prinsip ini patah', body:
        p('Ada hal yang tidak bisa diselesaikan oleh kalimat pembuka. Kalau kantormu memakai jumlah kesalahan untuk memotong bonus, tidak ada pembuka yang cukup hangat untuk menutupinya. Orang membaca aturan yang menyangkut uang lebih serius daripada pidato. Ubah dulu aturan itu, atau akui dengan jujur bahwa kamu belum bisa menjanjikan keamanan.',
          'Prinsip ini juga tidak berarti semua diam adalah ketakutan. Ada orang yang memang butuh waktu berpikir, dan ada yang lebih lancar menulis. Beri mereka catatan bersama yang bisa diisi, lalu lihat apa yang muncul di sana.',
          'Ingat juga bahwa ingatan bekerja ke dua arah. Rapat yang kamu pimpin hari ini adalah rapat lama bagi pertemuan berikutnya.') }
    ]
  },
  {
    no: 4, kind: 'Mitos', slug: 'w21-04-pulih-belum-berarti-selesai',
    title: 'Mitos: Sistemnya Sudah Pulih, Tidak Usah Dibahas',
    excerpt: 'Pulih artinya kembali ke keadaan sebelum gangguan, lengkap dengan celah yang meloloskannya. Kenapa pembahasan tetap perlu, dan kapan boleh dilewati.',
    tags: ['Insiden', 'Kebiasaan Kerja'],
    lead: 'Grafiknya hijau, keluhan berhenti, dan semua orang ingin melanjutkan pekerjaan yang tertunda. Membahasnya lagi terasa seperti mengorek luka. Masalahnya, luka itu baru ditutup plester.',
    sections: [
      { id: 'menarik', title: 'Kenapa kalimat ini terasa benar', body:
        p('Ada tiga dorongan yang bertemu di sini. Pertama, orang lelah. Gangguan menghabiskan tenaga, dan membicarakannya lagi memaksa orang mengulang rasa paniknya. Kedua, pekerjaan lain menumpuk. Fitur yang dijanjikan tidak menunggu hanya karena kemarin ada masalah.',
          'Ketiga, tidak membahas terasa seperti kebaikan. Kamu tahu siapa yang tidak enak hati, dan kamu ingin menjaganya. Niat itu baik. Sayangnya orang tersebut sekarang membawa versi ceritanya sendirian, biasanya versi yang jauh lebih kejam terhadap dirinya.') },
      { id: 'pulih', title: 'Apa arti “pulih” sebenarnya', body:
        p('Coba ambil contoh penjualan tiket konser. Saat penjualan dibuka, sebagian pembeli mendapat nomor kursi yang sama. Tim menghentikan penjualan, menukar kursi yang bentrok, dan membuka lagi dengan jumlah pembeli yang dibatasi. Dua jam kemudian semuanya lancar.',
          'Lancar, karena beban dikurangi. Bagian yang membiarkan dua orang memesan kursi yang sama masih ada di tempatnya. Ia tidur sampai ada konser lain yang cukup ramai untuk membangunkannya.') +
        vs('Dua kata yang sering tertukar', 'Pulih', 'Selesai',
          ['Pengguna bisa memakai lagi', 'Pengguna tidak akan mengalaminya lagi dengan cara yang sama'],
          ['Kembali ke versi kemarin', 'Celah di versi kemarin sudah dipahami'],
          ['Dibuktikan oleh grafik hari ini', 'Dibuktikan dengan mengulang pemicunya'],
          ['Hitungan jam', 'Hitungan hari']) },
      { id: 'harga', title: 'Yang kamu bayar kalau dilewati', body:
        p('Biaya paling jelas adalah kejadian berulang. Biaya yang lebih halus adalah ingatan. Alasan seseorang memilih batas seribu pembeli, atau dugaan yang sempat dicoba dan ternyata salah, masih terang pada hari berikutnya. Setelah beberapa pekan, yang tersisa tinggal “waktu itu kayaknya karena server penuh”.',
          'Lalu datang gangguan kedua. Orang yang menangani mungkin berbeda, dan ia mulai dari nol. Ia mencoba dugaan yang sama yang dulu sudah terbukti keliru, karena tidak ada tempat ia bisa mengetahuinya.',
          'Ada satu lagi. Tim yang tidak pernah membahas gangguan pelan-pelan menganggap gangguan sebagai cuaca. Datang, basah, kering, lupa.') +
        p('Coba hitung juga pekerjaan yang diam-diam bertambah. Karena tidak ada yang tahu persis penyebabnya, tim mulai berjaga dengan cara sendiri-sendiri. Ada yang selalu begadang saat penjualan dibuka. Ada yang membatasi jumlah pembeli jauh di bawah kemampuan server, untuk berjaga-jaga. Kebiasaan itu bertahan bertahun-tahun, dan orang yang datang belakangan mengira memang begitulah aturannya. Pembahasan setengah jam jauh lebih murah daripada menanggung takhayul seperti itu.') },
      { id: 'kapan', title: 'Pilih waktunya: segar, tetapi sudah tidur', body:
        p('Membahas pada malam yang sama jarang menghasilkan sesuatu yang bagus. Orang masih tegang dan mudah saling menyalahkan. Menunggu dua pekan juga buruk, karena ingatannya sudah luntur.') +
        table(['Waktu', 'Ingatan', 'Suasana', 'Cocok untuk'],
          ['Malam itu juga', 'Sangat segar', 'Lelah, tegang', 'Mencatat jam dan menyimpan bukti'],
          ['Hari kerja berikutnya', 'Masih segar', 'Lebih tenang', 'Pembahasan bersama'],
          ['Dua pekan kemudian', 'Kabur', 'Sudah pindah topik', 'Memeriksa apakah perbaikannya jadi']) +
        p('Malam itu cukup lakukan satu hal kecil: simpan catatan server, pesan, dan tangkapan layar di satu tempat. Banyak sistem menghapus catatan lama secara otomatis, jadi bukti yang tidak disalin bisa hilang tanpa pemberitahuan.') +
        p('Kalau ada anggota tim yang semalaman menangani gangguan, geser jadwalnya sampai ia sempat beristirahat. Orang yang kurang tidur cenderung menjawab pendek, dan jawaban pendek darinya berarti separuh cerita hilang.') },
      { id: 'benar', title: 'Saat mitos ini memang benar', body:
        p('Tidak semua gangguan layak mendapat ruang rapat. Kamu boleh melewatinya kalau ketiga hal ini terpenuhi: tidak ada pengguna yang terdampak, penyebabnya sudah dimengerti tanpa keraguan, dan perbaikan permanennya sudah terpasang. Tulis dua baris di catatan tim, lalu lanjutkan pekerjaan.',
          'Gangguan yang sama dan sudah pernah dibahas juga tidak butuh pembahasan ulang dari awal. Yang dibutuhkan hanya satu pertanyaan: kenapa perbaikan yang dulu dipilih belum dikerjakan?') +
        p('Hati-hati dengan syarat kedua. “Sudah dimengerti” artinya ada yang bisa menimbulkan gangguan itu lagi dengan sengaja di tempat percobaan. Dugaan yang terdengar meyakinkan belum memenuhi syarat.') },
      { id: 'ganti', title: 'Kalimat pengganti', body:
        p('Kalau seseorang berkata “sudah pulih, tidak perlu dibahas”, kamu tidak perlu mendebatnya. Coba jawab begini:') +
        quote('“Setuju, tidak usah panjang. Besok pagi tiga puluh menit saja, aku ingin tahu apa yang mencegah kursi ganda di konser berikutnya.”') +
        p('Pertanyaan di ujungnya memancing jawaban konkret. Kalau ada yang bisa menunjuk satu hal di sistem yang akan mencegahnya, rapatnya memang tidak diperlukan. Kalau yang terdengar adalah “nanti kita pantau”, kalian baru saja menemukan alasan untuk bertemu.') }
    ]
  },
  {
    no: 5, kind: 'Praktik', slug: 'w21-05-undangan-rapat-menenangkan',
    title: 'Menulis Undangan Rapat Insiden yang Menenangkan',
    excerpt: 'Undangan adalah kalimat pertama dari rapatmu. Susun langkah demi langkah dengan contoh lengkap, dari judul, daftar peserta, sampai jalan untuk bercerita dulu.',
    tags: ['Komunikasi', 'Insiden'],
    lead: '“Rapat insiden, wajib hadir, jam 9.” Enam kata, dan setidaknya satu penerimanya tidak tidur nyenyak malam itu. Dengan tiga menit tambahan, undangan yang sama bisa membuat orang datang membawa bahan.',
    sections: [
      { id: 'kasus', title: 'Kejadian yang akan dibahas', body:
        p('Kita pakai satu kejadian dari awal sampai akhir. Aplikasi rapor sebuah sekolah menampilkan nilai kelas 8A di akun orang tua kelas 8B selama kurang lebih empat puluh menit pada Kamis malam. Wali kelas yang pertama tahu, karena ditelepon orang tua. Tim teknis menutup halaman rapor, membetulkan kelasnya, lalu membukanya lagi.',
          'Kamu diminta mengadakan pembahasan pada hari Senin. Yang perlu hadir ada empat orang: yang mengimpor data nilai, yang membuat halaman rapor, wali kelas yang menerima telepon, dan kamu sebagai pemandu.') +
        p('Sebelum menulis apa pun, bayangkan orang yang mengimpor data membaca undanganmu pada Jumat malam, sendirian, lewat ponsel. Ia akan memindai tiga hal: siapa saja yang hadir, kata apa yang dipakai di judul, dan apakah namanya disebut. Undangan yang baik menjawab ketiganya dalam satu layar, sehingga ia tidak perlu mengarang jawabannya sendiri.') },
      { id: 'langkah', title: 'Susun dalam lima langkah', body:
        ol(b('Tulis judul dari sisi kejadian.') + ' “Memahami rapor tertukar, Kamis malam”. Hindari kata evaluasi, klarifikasi, dan pertanggungjawaban, karena ketiganya terdengar seperti pemeriksaan.',
          b('Sebut tujuan berupa hasil.') + ' Peserta harus tahu kapan rapat dianggap berhasil: urutan kejadiannya tertulis, dan satu perbaikan terpilih.',
          b('Sebut yang tidak dicari.') + ' Satu kalimat pendek saja. Kalau diulang tiga kali, orang mulai curiga.',
          b('Minta bahan yang bisa dibawa.') + ' Jam telepon, tangkapan layar, berkas impor. Permintaan ini mengubah peran orang dari terperiksa menjadi pembawa petunjuk.',
          b('Buka jalan pribadi.') + ' Tawarkan berbicara sebelum rapat bagi yang ingin menceritakan bagiannya lebih dulu.') +
        p('Langkah kelima kelihatannya kecil, tetapi sering menghasilkan potongan terpenting. Orang yang mengimpor data bisa berkata kepadamu, berdua saja, bahwa kolom kelas di berkasnya memang kosong dan ia mengisinya dengan menebak. Dengan izinnya, potongan itu bisa kamu bawa ke rapat dengan cara yang tidak mempermalukan.') },
      { id: 'jadi', title: 'Undangan yang sudah jadi', body:
        quote(b('Memahami rapor tertukar, Kamis malam'),
          'Senin, 09.00 sampai 10.00, ruang guru.',
          'Tujuan: menulis urutan kejadian bersama, lalu memilih satu perbaikan. Kita tidak mencari siapa yang salah.',
          'Tolong bawa catatan jam, pesan, dan layar yang kamu lihat malam itu, seadanya saja.',
          'Kalau ada bagianmu yang ingin diceritakan lebih dulu, hubungi saya kapan pun sebelum Senin. Catatan rapat akan kita baca bersama sebelum dikirim ke kepala sekolah.') +
        p('Kalimat terakhir menjawab pertanyaan yang jarang berani diajukan: siapa yang akan membaca ini setelah kita keluar ruangan? Dengan mengatakannya di depan, kamu menghapus satu tebakan lagi.') +
        p('Perhatikan apa yang sengaja tidak ada di sana. Tidak ada ringkasan penyebab, karena menuliskannya sekarang berarti rapat sudah punya kesimpulan. Tidak ada kata “wajib”, karena keempat orang itu memang akan datang. Tidak ada pula tautan ke perubahan milik siapa pun. Kalau peserta perlu membaca sesuatu, kirim setelah urutan kejadian mulai disusun bersama.') },
      { id: 'banding', title: 'Bandingkan dengan versi terburu-buru', body:
        table(['Bagian', 'Versi terburu-buru', 'Yang dibaca penerima'],
          ['Judul', 'Evaluasi insiden rapor', 'Aku akan dinilai'],
          ['Peserta', 'Semua staf dan kepala sekolah', 'Aku akan ditonton'],
          ['Isi', 'Mohon siapkan penjelasan', 'Aku harus membela diri'],
          ['Waktu', 'Dikirim lima belas menit sebelumnya', 'Ini darurat, dan soal aku']) +
        p('Tidak ada satu pun yang ditulis dengan niat buruk. Semuanya lahir dari terburu-buru. Karena itu lebih baik menyimpan templatnya sekarang, saat tidak ada gangguan, daripada mengarangnya pada malam yang melelahkan.') },
      { id: 'cek', title: 'Periksa sebelum menekan kirim', body:
        checks('Undanganku siap kalau...',
          'Judulnya menyebut kejadian, tanpa nama orang atau nama bagian.',
          'Tujuannya bisa dicentang di akhir rapat.',
          'Setiap undangan punya alasan hadir. Penonton tidak diundang.',
          'Ada permintaan bahan yang konkret.',
          'Ada cara menghubungiku sebelum rapat.',
          'Jelas siapa yang akan membaca hasilnya.',
          'Dikirim paling lambat sehari sebelumnya, kalau keadaan memungkinkan.') },
      { id: 'sesuai', title: 'Menyesuaikan tanpa merusak', body:
        p('Tim kecil yang duduk satu meja tidak butuh undangan resmi. Cukup pesan dua kalimat dengan isi yang sama: untuk apa bertemu dan apa yang perlu dibawa. Yang penting orang tidak masuk ruangan dengan kepala penuh dugaan.',
          'Kalau kepala bagian ingin hadir, bicaralah dulu dengannya. Ceritakan tujuannya dan minta ia membuka dengan pertanyaan tentang kejadian. Kalau ia hanya ingin tahu hasil, tawarkan ringkasan sesudah rapat. Banyak pimpinan justru lega karena tidak perlu datang.',
          'Terakhir, jangan menulis janji yang tidak kamu kuasai. Bila kebocoran nilai itu harus dilaporkan ke pihak lain, sebut saja di undangan. Orang bisa menerima kabar yang tidak enak. Yang sulit dimaafkan adalah kabar yang disembunyikan sampai rapat selesai.') }
    ]
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w21-06-siapa-diam-sampai-selesai',
    title: 'Siapa yang Diam Sampai Rapat Insiden Selesai?',
    excerpt: 'Ingat kembali rapat terakhir setelah ada yang rusak. Lewat lima pertanyaan, baca apa yang dikatakan susunan kursi, urutan bicara, dan keheningan timmu.',
    tags: ['Refleksi', 'Budaya Tim'],
    lead: 'Notulen mencatat apa yang diucapkan. Untuk mengetahui sehat tidaknya rapat setelah gangguan, kamu perlu mengingat hal yang tidak pernah masuk notulen.',
    sections: [
      { id: 'siap', title: 'Panggil kembali satu rapat', body:
        p('Pilih satu pertemuan yang benar-benar terjadi, sebaiknya yang terakhir. Tidak harus tentang server. Boleh pembahasan setelah pengiriman katering terlambat, setelah data siswa hilang, atau setelah salah transfer.',
          'Tutup mata sebentar dan gambar ruangannya. Siapa di dekat pintu? Siapa yang berbicara pertama? Berapa lama sampai suara kedua terdengar? Kamu tidak perlu menilai siapa pun, termasuk dirimu. Kamu hanya mengumpulkan pemandangan.') +
        p('Beri waktu beberapa menit untuk bagian ini. Rincian yang muncul belakangan biasanya paling jujur: seseorang yang terus memutar pulpen, pintu yang sengaja dibiarkan terbuka, atau jawaban “aman, Pak” yang datang terlalu cepat. Tulis apa adanya. Kamu bisa menafsirkannya nanti.') },
      { id: 'tanya', title: 'Lima pertanyaan, dan arti jawabannya', body:
        ol(b('Siapa yang bicara lebih dulu, dan apa kalimatnya?') + ' Kalau kalimat pertama menyebut orang, seluruh rapat kemungkinan bergerak ke arah itu. Kalau menyebut kejadian, kamu punya awal yang baik.',
          b('Siapa yang tidak berbicara sama sekali?') + ' Catat perannya. Kalau yang diam selalu orang yang paling dekat dengan pengguna, kalian mungkin sering terlambat tahu dampak sebenarnya.',
          b('Kapan orang mulai menatap meja?') + ' Biasanya ada satu kalimat tepat sebelum itu. Kalimat tersebut lebih penting daripada seluruh kesimpulan rapat.',
          b('Apa yang dibicarakan di lorong setelah rapat bubar?') + ' Kalau isinya lebih lengkap daripada yang diucapkan di dalam, ruangannya belum cukup aman.',
          b('Apa yang kamu tahu, tetapi tidak kamu katakan?') + ' Jawaban ini hanya untukmu. Jujurlah.') +
        p('Kalau kamu kesulitan menjawab nomor satu, bertanyalah kepada rekan yang juga hadir. Perbedaan ingatan kalian sendiri sudah menarik. Dua orang yang duduk di rapat yang sama bisa membawa pulang dua suasana yang bertolak belakang, tergantung di sisi meja mana mereka duduk.') },
      { id: 'baca', title: 'Membaca polanya', body:
        p('Satu jawaban tidak berarti banyak. Yang berguna adalah gabungannya.') +
        table(['Pola', 'Kemungkinan artinya', 'Yang bisa dicoba'],
          ['Satu orang bicara hampir terus', 'Rapat menjadi laporan', 'Pertanyaan bergiliran, mulai dari yang paling pendiam'],
          ['Yang diam selalu sama', 'Ada pengalaman buruk, atau tidak diberi celah', 'Ajak bicara berdua sebelum pertemuan berikutnya'],
          ['Lorong lebih ramai daripada ruangan', 'Orang tahu, tetapi tidak percaya', 'Pemimpin membuka dengan bagiannya sendiri'],
          ['Cepat selesai dan semua sepakat', 'Kesimpulan mungkin datang terlalu mudah', 'Tahan sepuluh menit, tanya apa yang belum masuk']) +
        p('Perhatikan bahwa tidak satu pun baris berkata bahwa orangnya bermasalah. Pola terbentuk dari cara rapat dijalankan, dan cara itu bisa diubah oleh satu orang yang berani memulai berbeda.') },
      { id: 'kamu', title: 'Bagianmu di ruangan itu', body:
        p('Sekarang geser kameranya ke dirimu sendiri. Di mana kamu duduk, dan kenapa di sana? Kalau kamu memilih kursi jauh dari meja utama, mungkin kamu sedang berjaga. Kalau kamu duduk di kepala meja, mungkin kamu tidak sadar orang lain sedang berjaga terhadapmu.',
          'Pertanyaan terakhir paling sulit untuk orang yang memimpin. Semakin tinggi posisi seseorang, semakin sedikit ketegangan yang ia lihat, karena orang merapikan wajah ketika ia masuk. Jadi kalau jawabanmu adalah “suasananya biasa saja”, coba tanyakan pada satu orang yang jabatannya dua tingkat di bawahmu. Tanya dengan cara yang mudah dijawab, misalnya “bagian mana dari rapat kemarin yang paling tidak nyaman?”') },
      { id: 'langkah', title: 'Satu langkah kecil', body:
        p('Pilih hanya satu, sesuai peranmu.') +
        ul('Kalau kamu biasa memimpin: tulis kalimat pertama untuk rapat berikutnya, sekarang juga, dan simpan di tempat yang mudah ditemukan.',
          'Kalau kamu biasa mencatat: tambahkan satu kolom di notulenmu, “yang belum bicara”, lalu tunjukkan kepada pemandu di tengah rapat.',
          'Kalau kamu biasa diam: siapkan satu fakta yang akan kamu ucapkan. Satu jam dan satu kejadian saja sudah cukup.') +
        p('Sesudah rapat berikutnya, ulangi pertanyaan nomor dua dan nomor empat. Kalau orang yang biasanya diam mulai bersuara, atau obrolan lorong mulai membosankan karena semuanya sudah dikatakan di dalam, arahnya benar.') },
      { id: 'catatan', title: 'Jangan jadikan ini daftar orang', body:
        p('Kalau kamu menuliskan jawabannya, tulislah peran dan kejadiannya, tanpa nama. Catatan tentang siapa yang menunduk bisa berubah menjadi bahan gosip begitu berpindah tangan, dan itu persis hal yang ingin kamu kurangi.',
          'Mungkin juga kamu menemukan bahwa rapat terakhirmu baik-baik saja. Orang bercerita, ada yang tertawa, dan perbaikannya jelas. Itu patut dirayakan, lalu diperiksa: apa yang membuatnya begitu? Sering kali jawabannya adalah satu orang dengan satu kebiasaan. Kalau orang itu pindah kerja, pastikan kebiasaannya sudah dipelajari yang lain.') }
    ]
  }
];
