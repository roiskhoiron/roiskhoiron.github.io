import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, quad, fig, node, arr, row, ask, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w19-25-mundur-atau-perbaiki-maju',
    title: 'Mundur atau Perbaiki Maju: Memilih dengan Patokan',
    excerpt: 'Dua jalan keluar dari rilis yang bermasalah, masing-masing dengan harga sendiri. Patokan ini membantu memilih saat waktunya sempit dan semua orang punya pendapat.',
    tags: ['Rollback', 'Pengambilan keputusan'],
    lead: 'Separuh ruangan ingin kembali ke versi kemarin. Separuh lagi yakin perbaikannya cuma sebentar. Keduanya bisa benar, tergantung tiga hal yang belum ada yang menyebutkan.',
    sections: [
      { id: 'bayar', title: 'Kedaluwarsa dalam tiga puluh apa?', body:
        p('Bayangkan aplikasi pemesanan travel antarkota. Setelah rilis siang, semua pesanan batal sendiri sebelum penumpang sempat membayar. Tim mundur, pesanan kembali normal, dan sore harinya seseorang menemukan sebabnya.',
          'Ada pengaturan bernama batas bayar, isinya 30. Kode lama membacanya sebagai menit. Kode baru membacanya sebagai detik. Penumpang punya tiga puluh detik untuk membuka aplikasi bank, memasukkan nomor, dan menekan bayar.',
          '“Ganti saja jadi 1800,” kata seseorang. Betul, dan perbaikan itu memang kecil. Namun tadi siang, ketika keputusan harus diambil, tidak ada yang tahu soal angka 30. Yang diketahui hanya jam mulai dan jam rilis. Keputusan yang baik dinilai dari apa yang diketahui saat keputusan itu dibuat.') },
      { id: 'dua', title: 'Dua jalan, dua bekal', body:
        p('Mundur, atau rollback, berarti menjalankan versi yang sebelumnya terbukti sehat. Perbaiki maju berarti menaikkan versi baru yang memuat pembetulan. Bekal yang dibutuhkan sangat berbeda.') +
        vs('Syarat masing-masing jalan', 'Mundur kalau', 'Perbaiki maju kalau',
          ['Sebabnya belum jelas', 'Sebabnya sudah terbukti'],
          ['Versi sebelumnya sehat', 'Versi lama tidak bisa dipakai lagi'],
          ['Bentuk data tidak berubah', 'Data sudah berubah dan versi lama gagal membacanya'],
          ['Belum ada perbaikan teruji', 'Ubahannya kecil dan sempat diuji']) +
        p('Lihat baris pertama. Perbaikan maju menuntut pemahaman, karena kamu harus menulis sesuatu yang benar. Mundur hanya menuntut ingatan tentang keadaan yang pernah benar. Itu sebabnya mundur menjadi pilihan awal yang masuk akal ketika semuanya masih kabur.') },
      { id: 'harga', title: 'Mundur juga ada harganya', body:
        p('Orang yang mengusulkan mundur kadang bicara seolah tindakan itu gratis. Tidak. Rilis jarang berisi satu perubahan, dan mundur menarik semuanya sekaligus. Fitur pilih kursi yang tidak bersalah ikut hilang. Penumpang yang sudah memakainya bingung. Tim harus menaikkannya lagi pekan berikutnya, lengkap dengan pengujian ulang.',
          'Kadang ada yang lebih berat, misalnya perbaikan keamanan yang ikut tercabut, atau promo yang sudah diumumkan dan mendadak lenyap. Sebutkan harga ini sebelum memutuskan, supaya tidak ada yang merasa ditipu sesudahnya.',
          'Setelah disebutkan pun, harganya sering tetap murah dibandingkan menit-menit yang dibakar sambil berdebat. Rilis ulang merepotkan beberapa orang di tim. Gangguan yang berlanjut merepotkan semua penumpang hari itu.') +
        quote('Di antara mundur dan memperbaiki, ada pilihan ketiga yang paling sering dipilih tanpa sengaja: belum memutuskan. Itulah yang biasanya paling mahal.') },
      { id: 'patokan', title: 'Urutan bertanya ketika waktunya sempit', body:
        fig('Tiga gerbang sebelum memilih', 'Kalau ragu di gerbang mana pun, pilih yang paling mudah dibatalkan.',
          row(ask('Sebab sudah terbukti?'), arr('belum'), ask('Versi lama bisa membaca data?'), arr('bisa'), node('Mundur', 'Cari sebab sesudahnya', true)),
          row(ask('Sebab sudah terbukti?'), arr('sudah'), ask('Perbaikan bisa diuji cepat?'), arr('bisa'), node('Perbaiki maju', 'Kecil dan diperiksa orang kedua'))) +
        p('Ada satu keadaan yang tidak nyaman: sebab belum terbukti, dan versi lama tidak bisa membaca data. Dua jalan tadi sama-sama tertutup. Di sini kurangi dampaknya lebih dulu. Matikan fitur yang bermasalah, alihkan pemesanan ke telepon, atau hentikan proses yang merusak data. Tindakan itu membeli waktu untuk memahami.',
          'Kalau bisa, siapkan keduanya sekaligus. Satu orang menyiapkan mundur sementara yang lain menguji perbaikan. Pada jam yang disepakati, jalankan yang sudah siap.') },
      { id: 'jebakan', title: 'Jebakan mencampur keduanya', body:
        p('Kembali ke angka 30 tadi. Misalkan tim sudah mundur, lalu seseorang yang baru menemukan sebabnya langsung mengganti pengaturan menjadi 1800 di server yang sedang berjalan. Kode yang aktif sekarang adalah kode lama, dan kode lama membaca menit. Batas bayarnya menjadi tiga puluh jam. Kursi tertahan oleh orang yang tidak jadi berangkat.',
          'Perbaikan yang tepat untuk satu versi bisa merusak versi lainnya. Jadi sebelum memasang apa pun setelah mundur, sebutkan dulu versi mana yang sedang berjalan. Perbaikannya dinaikkan bersama kode yang memang membutuhkannya, dan sebaiknya nama pengaturannya diganti menjadi ' + c('batas_bayar_menit') + ' supaya satuannya tidak perlu ditebak lagi.',
          'Patokan ini dibuat untuk server yang kamu kuasai. Untuk aplikasi yang sudah terpasang di ponsel, versi lama tidak bisa ditarik kembali begitu saja, sehingga pilihannya bergeser ke sakelar fitur atau versi perbaikan yang harus diunduh orang.',
          'Tulis patokan versi timmu dalam empat atau lima baris. Saat gangguan datang, perdebatan akan tetap ada. Bedanya, kalian memperdebatkan fakta yang bisa diperiksa, dan tidak lagi memperdebatkan siapa yang paling yakin.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w19-26-versi-mana-yang-berjalan',
    title: '“Ganti Satu Angka, Beres”: Tunggu, Versi Mana yang Berjalan?',
    excerpt: 'Sebabnya ketemu, perbaikannya satu angka, dan semua orang ingin cepat pulang. Di saat tenang inilah gangguan kedua sering lahir. Begini cara menahannya.',
    tags: ['Konfigurasi', 'Penanganan gangguan'],
    lead: 'Rasa lega adalah saat yang aneh untuk berhati-hati. Gangguannya sudah lewat, biangnya kelihatan, dan jarimu tinggal menekan Enter.',
    sections: [
      { id: 'momen', title: 'Momen setelah badai', body:
        p('Sistem lampu dan pendingin di gedung kampus sempat kacau: ruang kuliah gelap lima belas detik setelah kelas dimulai. Timmu sudah mengembalikan versi lama dan lampunya normal. Setengah jam kemudian, seseorang menunjuk satu baris pengaturan.') +
        chat('Satu pertanyaan sebelum Enter', 'Kalimat ketiga menyelamatkan malam itu.',
          { who: 'Rekan', text: 'Ketemu! Waktu mati otomatis isinya 15. Kode baru baca detik.' },
          { who: 'Rekan', text: 'Kuganti 900 ya. Lima belas menit. Beres.' },
          { who: 'Kamu', text: 'Yang sedang jalan sekarang versi mana?', me: true },
          { who: 'Rekan', text: '...yang lama. Yang baca menit.' }) +
        p('Kalau Enter ditekan, lampu akan mati otomatis setelah 900 menit, alias lima belas jam. Tidak ada yang akan mengeluh malam ini. Tagihan listriklah yang bercerita akhir bulan.',
          'Gangguan seperti ini lebih sulit ditemukan daripada yang tadi siang. Lampu yang mati mendadak langsung membuat orang menelepon. Lampu yang menyala semalaman di ruang kosong tidak dilaporkan siapa pun.') },
      { id: 'terjadi', title: 'Kenapa justru di saat tenang', body:
        p('Selama gangguan, semua orang waspada. Setiap perintah diucapkan, setiap perubahan dicatat. Begitu layanan pulih, kewaspadaan itu bubar lebih cepat daripada risikonya.',
          'Lalu ada gambar di kepala penemunya. Ia baru saja menghabiskan setengah jam menelusuri kode baru. Di kepalanya, sistem adalah kode baru itu. Bahwa yang sedang melayani orang adalah kode lama, ia tahu, tetapi pengetahuan itu tidak ikut hadir ketika tangannya mengetik.',
          'Perbaikannya juga terlalu pendek untuk terasa berbahaya. Tidak ada yang meminta rekan memeriksa satu angka.',
          'Ditambah lagi, ruangan sudah bubar secara batin. Ada yang merapikan tas, ada yang memesan makan. Orang yang biasanya bertanya “sudah dicoba di mana?” sedang mencari jaketnya.') },
      { id: 'tanda', title: 'Tanda bahwa kamu berada di momen ini', body:
        ul('Seseorang berkata “beres” sebelum perubahannya diterapkan.',
          'Perubahannya langsung menuju server utama, tanpa lewat tempat uji, karena “cuma satu baris”.',
          'Angkanya disebut tanpa satuan.',
          'Jam sudah malam, dan alasan yang terdengar adalah “biar sekalian”.') +
        p('Kata “sekalian” pantas mendapat perhatian khusus. Artinya sudah tidak ada yang mendesak. Kalau tidak mendesak, ia juga tidak perlu dipasang malam ini.',
          'Tanda-tanda itu tidak berarti perbaikannya salah. Mungkin angkanya memang tepat untuk kode yang tepat. Yang belum diperiksa adalah apakah kode yang tepat itu sedang berjalan.') },
      { id: 'sepuluh', title: 'Yang kamu lakukan dalam sepuluh menit berikutnya', body:
        ol(b('Tanyakan versi yang sedang berjalan.') + ' Periksa langsung dari server atau halaman status. Ingatan orang bisa tertinggal satu langkah.',
          b('Tulis temuannya lengkap dengan satuan.') + ' “Kode lama: menit. Kode baru: detik. Isi sekarang: 15.”',
          b('Pastikan keadaan sekarang sudah benar.') + ' Kalau versi lama berjalan dengan angka 15, tidak ada yang perlu diubah.',
          b('Pindahkan perbaikan ke rilis berikutnya.') + ' Angka dan kode yang membutuhkannya naik bersama, setelah diuji.',
          b('Tutup malamnya dengan jelas.') + ' Sebutkan bahwa sistem normal di versi lama, dan tidak boleh ada perubahan sampai besok.') +
        table(['Kode', 'Isi 15', 'Isi 900'],
          ['Lama, membaca menit', '15 menit, benar', '15 jam, salah'],
          ['Baru, membaca detik', '15 detik, salah', '15 menit, benar']) +
        p('Tabel kecil seperti ini cukup digambar sekali. Ia menunjukkan bahwa ada dua pasangan yang benar dan dua yang salah. Mengubah hanya satu sisi selalu memindahkanmu dari pasangan benar ke pasangan salah.',
          'Simpan tabelnya di catatan gangguan. Orang yang mengerjakan perbaikan besok pagi mungkin tidak ikut lembur malam ini, dan tabel itu menjelaskan keadaannya lebih cepat daripada membaca percakapan ratusan baris.') },
      { id: 'teman', title: 'Kalau rekanmu yang sedang bersemangat', body:
        p('Orang yang baru menemukan sebab sedang berada di puncak harinya. Jangan menyiram semangat itu dengan “hati-hati dong”. Rayakan dulu temuannya, karena memang layak, lalu ajukan pertanyaannya.') +
        quote('“Mantap, itu dia sebabnya. Tulis dulu di catatan sebelum lupa. Yang jalan sekarang versi lama, kan? Berarti angkanya kita bawa besok, bareng kodenya.”') +
        p('Ada kalanya perubahan memang harus dipasang malam itu juga, misalnya ketika versi lama ternyata punya masalah lain. Lakukan dengan aturan yang sama seperti siang tadi: sebut versinya, sebut satuannya, minta satu orang melihat, lalu buktikan dengan satu ruangan sungguhan.',
          'Dan kalau kamu sendiri yang jarinya sudah di atas Enter, coba ucapkan perubahanmu dengan lengkap: “di versi lama, waktu mati menjadi sembilan ratus menit”. Banyak kesalahan langsung terdengar aneh begitu diucapkan utuh.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w19-27-kode-dan-pengaturan-berpasangan',
    title: 'Kode dan Pengaturan Selalu Datang Berpasangan',
    excerpt: 'Angka 15 tidak berarti apa-apa sampai ada kode yang membacanya. Pahami kenapa mengganti salah satu saja bisa memunculkan gangguan baru, dan cara mencegahnya.',
    tags: ['Konfigurasi', 'Rekayasa perangkat lunak'],
    lead: 'Resep nenek menulis “panggang di 180”. Ovenmu yang dibeli dari luar negeri memakai Fahrenheit. Resepnya benar, ovennya sehat, dan kuenya tetap mentah.',
    sections: [
      { id: 'oven', title: 'Angka yang benar di tempat yang salah', body:
        p('Pada 180 derajat Celsius, kue matang keemasan. Pada 180 derajat Fahrenheit, kira-kira 82 derajat Celsius, adonannya hanya menghangat. Tidak ada yang keliru pada kertas resepnya maupun pada ovennya. Yang hilang adalah kesepakatan di antara keduanya.',
          'Pengaturan aplikasi bekerja dengan cara yang sama. Sebuah berkas berisi ' + c('batas_waktu = 15') + '. Kode yang membacanya memutuskan apakah itu detik, menit, atau hari. Kalau kodenya berganti dan kesepakatannya ikut bergeser, angka yang sama mendadak bercerita lain.',
          'Yang membuatnya licin: tidak ada galat. Berkasnya terbaca, angkanya sah, aplikasinya menyala. Komputer tidak punya cara untuk tahu bahwa kamu bermaksud menit.') },
      { id: 'prinsip', title: 'Prinsipnya', body:
        p('Perlakukan kode dan pengaturan sebagai satu pasangan. Yang kamu uji adalah pasangannya, yang kamu naikkan adalah pasangannya, dan yang kamu kembalikan juga pasangannya. “Versi 8 sehat” sebenarnya singkatan dari “versi 8 dengan pengaturan saat itu sehat”.') +
        anatomy('Satu baris pengaturan, dibongkar', 'Hanya potongan kedua yang tertulis di banyak berkas pengaturan. Sisanya tersembunyi di kode.',
          ['batas_waktu', 'Nama. Memberi petunjuk tentang kegunaannya, tetapi diam soal satuan.'],
          ['15', 'Nilai. Satu-satunya bagian yang biasanya diubah orang.'],
          ['(menit?)', 'Satuan. Diputuskan oleh kode yang membaca, dan bisa berubah tanpa menyentuh berkas ini.']) +
        p('Satuan hanyalah satu jenis kesepakatan. Ada juga makna nilai kosong (tanpa batas, atau nol?), format tanggal, tanda pemisah desimal, dan urutan prioritas ketika pengaturan yang sama ditulis di dua tempat.',
          'Semakin banyak kesepakatan yang hanya tersimpan di kepala penulis kode, semakin mudah pasangannya terpecah. Penulis itu tidak merasa mengubah pengaturan apa pun, karena berkasnya memang tidak ia sentuh.') },
      { id: 'kenapa', title: 'Kenapa pasangan ini mudah terpisah', body:
        p('Kode biasanya lewat pemeriksaan rekan dan pengujian otomatis. Pengaturan sering diubah lewat halaman admin, langsung di server, atau lewat berkas yang disimpan di tempat lain. Riwayatnya terpisah, orangnya kadang berbeda, dan jamnya tidak sama.',
          'Akibatnya, ketika terjadi gangguan, orang memeriksa riwayat kode dan menyimpulkan “tidak ada yang berubah”. Padahal seseorang menggeser satu angka sejam yang lalu. Kebalikannya juga terjadi: kode dikembalikan ke kemarin, sementara pengaturannya masih versi hari ini.',
          'Lingkungan uji bisa ikut menipu. Kalau di sana isinya 900 dan di server utama isinya 15, pengujianmu membuktikan pasangan yang tidak pernah dipakai pengguna.',
          'Jadi ketika memeriksa perubahan setelah gangguan, buka dua riwayat sekaligus dan urutkan berdasarkan jam. Sering kali jawabannya baru terlihat ketika keduanya dijajarkan, karena masing-masing tampak wajar kalau dibaca sendirian.') },
      { id: 'jaga', title: 'Menjaga supaya tetap berpasangan', body:
        ul(b('Tulis satuan di namanya.') + ' ' + c('batas_waktu_menit') + ' hampir tidak bisa disalahpahami.',
          b('Kalau artinya berubah, ganti namanya.') + ' Kode baru membaca ' + c('batas_waktu_detik') + ', kode lama tetap membaca nama lama. Keduanya bisa hidup berdampingan, dan mundur menjadi aman.',
          b('Catat perubahan pengaturan') + ' di tempat yang sama dengan rilis, lengkap dengan jam dan nama pengubahnya.',
          b('Tolak nilai yang tidak masuk akal saat aplikasi mulai menyala.') + ' Batas waktu lima belas detik untuk berjalan kaki dari kasir ke gerbang layak ditolak oleh kode itu sendiri.',
          b('Samakan nilai penting') + ' antara server uji dan server utama, atau tulis perbedaannya dengan jelas.') +
        p('Cara kedua paling berguna untuk keadaan darurat. Dengan nama yang berbeda, kamu tidak perlu mengingat pasangan mana yang sedang aktif. Setiap versi menemukan nilainya sendiri.') },
      { id: 'batas', title: 'Batas dan contoh lain', body:
        p('Tidak semua pengaturan perlu diperlakukan seketat ini. Teks sambutan di halaman depan bisa berubah kapan saja tanpa peduli versi kode. Perhatikan yang menentukan waktu, uang, batas jumlah, alamat layanan, dan siapa yang boleh melakukan apa.',
          'Kata sandi dan kunci akses juga termasuk pengaturan, dengan catatan khusus: jangan menyimpannya di riwayat kode demi alasan “supaya berpasangan”. Cukup catat bahwa nilainya diganti dan kapan, tanpa menulis isinya.',
          'Di luar perangkat lunak, pola ini ada di mana-mana. Dosis obat dalam mililiter bergantung pada kepekatan sirupnya. Takaran deterjen bergantung pada merek dan ukuran tutup botolnya. Ukuran sepatu 40 bergantung pada negara yang mencetaknya. Setiap kali seseorang menyebut angka tanpa menyebut siapa yang akan membacanya, ada pasangan yang belum lengkap.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w19-28-mitos-satu-baris-pasti-aman',
    title: 'Mitos: Perbaikannya Cuma Satu Baris, Jadi Aman',
    excerpt: 'Ubahan pendek terasa mudah diperiksa dan mudah dibatalkan. Panjangnya tidak menunjukkan jangkauannya. Ini yang perlu ditanyakan sebelum memasangnya.',
    tags: ['Pengujian', 'Rilis'],
    lead: 'Sekrup di engsel pintu panjangnya cuma dua sentimeter. Cabut satu, dan lihat apa yang terjadi pada pintu setinggi dua meter.',
    sections: [
      { id: 'terasa', title: 'Kenapa pendek terasa aman', body:
        p('Satu baris bisa dibaca seluruhnya dalam sekali pandang. Tidak ada tempat bersembunyi bagi kesalahan, begitu rasanya. Pemeriksa kode meliriknya sebentar lalu menyetujui. Bandingkan dengan perubahan delapan ratus baris yang membuat semua orang tiba-tiba punya urusan lain.',
          'Sebagian keyakinan ini masuk akal. Perubahan kecil memang lebih mudah dipahami, lebih mudah diuji, dan lebih mudah dibatalkan. Banyak nasihat rekayasa menganjurkan perubahan kecil karena alasan itu.',
          'Kekeliruannya muncul ketika “mudah dibaca” diperpanjang menjadi “kecil akibatnya”. Mata mengukur panjang teks. Akibat ditentukan oleh berapa banyak hal yang bergantung pada teks itu.',
          'Ada pula dorongan sosial. Meminta orang memeriksa satu baris terasa berlebihan, seperti meminta saksi untuk menutup jendela. Maka baris itu lewat dengan sapaan “aman ya”, dan jawabannya jempol dari orang yang belum membukanya.') },
      { id: 'jangkauan', title: 'Panjang dan jangkauan adalah dua ukuran', body:
        quad('Ubahan dilihat dari dua sisi', 'Kotak kanan atas paling sering lolos tanpa pemeriksaan.',
          ['Jangkauan sempit', 'Jangkauan luas'], ['Pendek', 'Panjang'],
          [['Salah ketik di label', 'Langsung kerjakan'], ['Batas waktu bersama', 'Periksa seperti ubahan besar'], ['Halaman baru yang terpisah', 'Ramai tetapi terkurung'], ['Ganti cara masuk', 'Semua orang sudah waspada']], 1) +
        p('Contoh kotak kanan atas mudah ditemukan. Satu angka batas permintaan yang membuat seluruh cabang ditolak. Satu tanda lebih besar yang tertukar dengan lebih kecil sehingga diskon berlaku untuk semua orang. Satu alamat layanan yang keliru satu huruf sehingga semua struk belanja tidak terkirim.',
          'Ubahan di kotak kanan bawah malah sering lebih aman dalam praktik, karena ukurannya membuat orang waspada. Mereka menjadwalkan, menguji, dan bersiap untuk mundur.',
          'Cara cepat menaksir jangkauan adalah bertanya, “kalau baris ini salah, siapa yang menelepon?” Kalau jawabannya satu orang, lanjutkan. Kalau jawabannya semua cabang, perlakukan ia seperti rilis besar, berapa pun panjangnya.') },
      { id: 'gangguan', title: 'Lebih berbahaya di tengah gangguan', body:
        p('Pada hari biasa, satu baris yang keliru akan tersangkut di pengujian atau di mata rekan. Saat gangguan, dua saringan itu yang pertama kali dilepas demi kecepatan. Yang tersisa hanya keyakinan penulisnya, dan ia sedang lelah.',
          'Misalkan aplikasi antrean kantor kelurahan macet. Seseorang menambah batas sambungan ke basis data dari 20 menjadi 200. Satu baris. Aplikasinya bernapas selama dua menit, lalu basis datanya kehabisan memori, dan aplikasi lain yang memakainya ikut tumbang. Sekarang ada dua kantor yang tidak bisa bekerja.',
          'Perbaikan yang gagal juga mengotori petunjuk. Setelah tiga ubahan pendek dipasang berturut-turut, tidak ada lagi yang tahu gejala mana yang berasal dari gangguan awal.',
          'Karena itu pasang satu ubahan pada satu waktu, tulis jamnya, lalu lihat akibatnya sebelum menyentuh yang lain. Kalau tidak menolong, kembalikan ke nilai semula sebelum mencoba dugaan berikutnya.') },
      { id: 'tanya', title: 'Pertanyaan pengganti “berapa baris?”', body:
        ol(b('Apakah sudah terbukti bahwa ini sebabnya?') + ' Masalahnya bisa dimunculkan, lalu hilang ketika baris ini diubah.',
          b('Siapa saja yang membaca baris ini?') + ' Cari semua tempat yang memakainya, termasuk aplikasi lain.',
          b('Siapa selain penulisnya yang sudah mencobanya?') + ' Satu orang lain dan satu percobaan di luar server utama sudah sangat menolong.',
          b('Bagaimana membatalkannya?') + ' Kalau jawabannya tidak langsung keluar, siapkan dulu.') +
        p('Untuk ubahan yang benar-benar sepele, keempatnya terjawab dalam semenit. Untuk ubahan pendek yang jangkauannya luas, salah satu pertanyaan akan membuat ruangan terdiam. Diam itulah yang kamu cari.') +
        quote('“Aku mau ganti batas sambungan dari 20 ke 40. Yang ikut kena: antrean dan arsip. Tolong lihat grafik memorinya sambil kupasang. Kalau lewat 80 persen, kukembalikan ke 20.”') },
      { id: 'benar', title: 'Kapan satu baris memang pilihan terbaik', body:
        p('Kalau sebabnya sudah terbukti, ubahan pendek adalah bentuk perbaikan yang paling disukai saat darurat. Lebih sedikit yang harus dipahami, lebih sedikit yang bisa meleset. Hindari menitipkan perapian kode atau perbaikan lain di rilis yang sama. Menambah tujuh baris “sekalian” menghapus kelebihan utamanya.',
          'Ubahan pendek yang membatalkan sesuatu juga biasanya aman, misalnya mematikan sakelar fitur yang baru dinyalakan tadi pagi. Keadaan yang dituju sudah pernah berjalan, jadi kamu tidak sedang mencoba hal baru.',
          'Jadi tetaplah menulis perubahan yang kecil. Hanya saja, ketika seseorang berkata “cuma satu baris kok”, dengarkan sebagai keterangan tentang waktu yang diperlukan untuk membacanya. Untuk urusan aman atau tidaknya, tanyakan engsel mana yang sedang ia sentuh.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w19-29-tiga-gerbang-mundur-maju',
    title: 'Mundur atau Maju? Jalankan Tiga Pertanyaan pada Tiga Kasus',
    excerpt: 'Sebab terbukti, data terbaca, perbaikan teruji. Lihat tiga pertanyaan yang sama menghasilkan tiga keputusan berbeda, lalu pakai lembarnya untuk timmu.',
    tags: ['Rollback', 'Pengambilan keputusan'],
    lead: 'Tiga pertanyaan ini sengaja dibuat pendek supaya bisa dibacakan keras-keras oleh orang yang sedang tegang. Jawabannya cukup “sudah”, “belum”, atau “tidak tahu”.',
    sections: [
      { id: 'alat', title: 'Alatnya', body:
        table(['Pertanyaan', 'Kalau tidak', 'Kalau ya'],
          ['1. Sebabnya sudah terbukti?', 'Condong mundur', 'Lanjut ke nomor 3'],
          ['2. Versi lama bisa membaca data sekarang?', 'Jangan mundur, perbaiki maju pelan-pelan', 'Mundur tersedia'],
          ['3. Perbaikannya bisa diuji dalam hitungan menit?', 'Condong mundur', 'Perbaiki maju tersedia']) +
        p('Aturan untuk jawaban “tidak tahu” sederhana: perlakukan sebagai tidak. Pengetahuan yang belum ada tidak boleh dipakai sebagai alasan untuk maju.',
          'Tentukan juga siapa yang menjawab. Orang yang menulis perubahannya paling tahu soal data, tetapi paling sulit menilai apakah perbaikannya sudah cukup teruji. Pertanyaan ketiga sebaiknya dijawab oleh orang lain.',
          'Sekarang jalankan pada tiga kejadian. Angka dan kejadiannya contoh, disusun supaya jawabannya berbeda.',
          'Coba tutup bagian keputusannya dan jawab sendiri lebih dulu. Kalau pilihanmu berbeda, lihat pertanyaan mana yang kamu lewati. Di situlah kebiasaanmu biasanya bekerja lebih cepat daripada pertimbanganmu.') },
      { id: 'satu', title: 'Kasus A: undangan rapor yang ganda', body:
        p('Sistem sekolah mengirim undangan pembagian rapor dua kali kepada setiap orang tua sejak rilis pagi. Kenapa bisa dobel, belum ada yang tahu. Rilisnya hanya mengubah tampilan dan pengiriman pesan, tanpa menyentuh basis data.') +
        ul('Sebab terbukti? Belum.', 'Data terbaca versi lama? Ya, tidak ada yang berubah.', 'Perbaikan bisa diuji cepat? Belum ada perbaikannya.') +
        p(b('Keputusan: mundur.') + ' Sebelum itu, hentikan antrean pengiriman yang masih berjalan supaya tidak ada undangan ganda baru selama prosesnya. Pesan yang telanjur terkirim tidak bisa ditarik, jadi siapkan satu pesan penjelasan untuk orang tua.') },
      { id: 'dua', title: 'Kasus B: alamat pasien yang sudah dipecah', body:
        p('Klinik menaikkan versi yang memecah kolom alamat menjadi jalan, kelurahan, dan kota. Kolom lamanya langsung dihapus. Satu jam kemudian surat rujukan tercetak tanpa nama kota. Sebabnya cepat diketahui: templat suratnya masih memanggil kolom lama.') +
        ul('Sebab terbukti? Sudah. Templat diperbaiki di server uji dan kotanya muncul.', 'Data terbaca versi lama? Tidak. Versi lama mencari kolom yang sudah hilang.', 'Perbaikan bisa diuji cepat? Ya, cetak tiga surat.') +
        p(b('Keputusan: perbaiki maju.') + ' Mundur di sini akan mematikan seluruh pendaftaran, jauh lebih buruk daripada surat tanpa nama kota. Sambil menunggu, petugas menulis kota dengan pulpen. Setelah selesai, tim mencatat pelajaran bahwa kolom lama sebaiknya tidak dihapus pada rilis yang sama.') },
      { id: 'tiga', title: 'Kasus C: jawabannya campur', body:
        p('Aplikasi kasir sebuah minimarket menghitung diskon anggota dua kali. Seorang rekan yakin sembilan puluh persen tahu sebabnya. Versi baru menyimpan status transaksi baru bernama “tertahan”, dan ada dua belas transaksi dengan status itu. Versi lama belum mengenalnya.') +
        ul('Sebab terbukti? Hampir, artinya belum.', 'Data terbaca versi lama? Sebagian besar ya, dua belas tidak.', 'Perbaikan bisa diuji cepat? Butuh setengah jam.') +
        fig('Kalau jawabannya campur', 'Cari langkah yang paling mudah dibatalkan, lalu ulangi pertanyaannya sesudah keadaan lebih tenang.',
          row(node('Jawaban campur', 'Belum, sebagian, lama'), arr(), node('Matikan diskon anggota', 'Satu sakelar, bisa dinyalakan lagi', true), arr(), node('Tanya ulang', 'Tanpa kasir yang menunggu'))) +
        p(b('Keputusan: matikan dulu fiturnya.') + ' Pembeli tidak mendapat diskon selama satu jam, dan kasir mencatat siapa yang berhak supaya bisa diganti. Tidak ada data yang berubah, tidak ada versi yang berpindah. Setelah itu tim menguji perbaikannya tanpa terburu-buru.') },
      { id: 'pakai', title: 'Memakainya di timmu', body:
        p('Perhatikan bahwa ketiga keputusan lahir dari pertanyaan yang sama. Kamu tidak perlu menjadi tim yang “selalu mundur” atau “selalu maju”. Kamu perlu kebiasaan membacakan pertanyaannya sebelum ada yang bergerak.') +
        checks('Lembar mundur atau maju',
          'Jawaban “hampir” dan “kayaknya” dihitung sebagai belum',
          'Data dan status baru yang tidak dikenal versi lama sudah dihitung',
          'Perbaikan dicoba oleh orang selain penulisnya',
          'Sakelar fitur sudah dipertimbangkan sebagai jalan tengah',
          'Harga tiap pilihan disebut: apa yang ikut hilang, siapa yang ikut repot',
          'Jam keputusan dan alasannya ditulis satu baris') +
        p('Lembar ini kurang berguna untuk gangguan yang tidak datang dari perubahan kalian, misalnya layanan peta yang sedang mati. Di sana tidak ada versi untuk dimundurkan dan tidak ada kode untuk diperbaiki. Pilihannya adalah mengalihkan, menyederhanakan, atau menunggu sambil memberi kabar.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w19-30-kebiasaan-mundur-atau-maju',
    title: 'Timmu Condong Mundur atau Condong Memperbaiki di Tempat?',
    excerpt: 'Setiap tim punya kecenderungan ketika rilis bermasalah, sering tanpa pernah membahasnya. Baca kecenderungan itu dari tiga kejadian terakhir dan uji alasannya.',
    tags: ['Refleksi', 'Budaya tim'],
    lead: 'Tanyakan kepada tim kesebelasan mana pun, mereka akan bilang permainannya seimbang. Lihat rekaman tiga pertandingan terakhir, dan polanya langsung kelihatan.',
    sections: [
      { id: 'rekaman', title: 'Putar rekamannya', body:
        p('Kecenderungan lebih mudah dilihat dari kejadian daripada dari pendapat. Kumpulkan tiga rilis terakhir yang bermasalah. Kalau kurang dari tiga, pakai yang ada. Untuk masing-masing, tulis satu baris saja: apa yang rusak, apa yang dipilih, dan berapa lama sampai pengguna tertolong.') +
        table(['Yang rusak', 'Pilihan', 'Lamanya', 'Sesudahnya'],
          ['Contoh: struk kosong', 'Perbaiki di tempat', '50 menit', 'Perlu perbaikan kedua'],
          ['Contoh: login lambat', 'Mundur', '12 menit', 'Fitur baru tertunda sepekan'],
          ['...', '...', '...', '...']) +
        p('Kolom terakhir perlu diisi dengan jujur. Pilihan yang cepat bisa menyisakan pekerjaan panjang, dan pilihan yang lambat kadang menutup masalahnya sampai tuntas.',
          'Lamanya dihitung dari keluhan pertama sampai satu pengguna benar-benar berhasil lagi. Jangan menghitung sampai kode dipasang, karena keduanya bisa terpaut jauh.') },
      { id: 'tanya', title: 'Pertanyaan untuk setiap kejadian', body:
        ol(b('Apakah ada yang menyebut pilihan satunya?') + ' Kalau tidak pernah disebut, itu kebiasaan yang berjalan sendiri.',
          b('Apa alasan yang diucapkan, dan apa alasan yang tidak diucapkan?') + ' “Lebih cepat” kadang berarti “aku malu kalau ditarik”.',
          b('Siapa yang suaranya paling menentukan?') + ' Orang yang paham, orang yang senior, atau orang yang paling yakin?',
          b('Apa yang sudah terbukti pada saat memilih?') + ' Abaikan yang baru diketahui sesudahnya.',
          b('Kalau diulang dengan bekal yang sama, apakah pilihannya sama?') + ' Hasil yang baik bisa datang dari keputusan yang buruk, dan sebaliknya.') +
        p('Pertanyaan kelima membantu memisahkan keberuntungan dari kebiasaan yang bagus. Perbaikan cepat yang kebetulan berhasil sering menjadi alasan untuk mengulanginya, sampai suatu hari tidak berhasil.',
          'Kalau ingatan timmu berbeda-beda, biarkan perbedaannya tertulis. Dua orang yang duduk di ruangan yang sama bisa mengingat alasan yang bertolak belakang, dan itu sendiri sudah menjelaskan betapa samar keputusannya waktu itu.') },
      { id: 'watak', title: 'Dua watak dan titik butanya', body:
        vs('Kecenderungan yang sering muncul', 'Tim yang selalu maju', 'Tim yang selalu mundur',
          ['Bangga menemukan sebab dengan cepat', 'Bangga pulih dengan cepat'],
          ['Pengguna menunggu lebih lama', 'Perubahan baik ikut tertunda'],
          ['Jalan mundur tidak terawat', 'Sebabnya jarang dicari sampai tuntas'],
          ['Perbaikan darurat menumpuk', 'Rilis yang sama gagal dua kali']) +
        p('Tidak ada watak yang salah sejak lahir. Tim yang selalu maju mungkin terbentuk karena dulu tidak ada cara untuk mundur. Tim yang selalu mundur mungkin pernah terluka oleh perbaikan tergesa. Yang perlu diperiksa adalah apakah alasan lamanya masih ada.',
          'Ada watak ketiga yang lebih sulit diakui, yaitu tim yang berdebat sampai masalahnya selesai sendiri atau sampai seseorang bertindak tanpa bilang. Kalau rekamanmu menunjukkan itu, yang kurang adalah pemegang keputusan.',
          'Watak juga bisa berbeda antarbagian. Orang yang merawat server sering condong mundur, sementara penulis fiturnya condong maju. Perbedaan itu berguna selama keduanya sempat bicara sebelum tombol ditekan.') },
      { id: 'baca', title: 'Apa yang bisa kamu simpulkan', body:
        p('Kalau ketiga kejadian berakhir dengan pilihan yang sama, coba bayangkan pilihan sebaliknya dengan sungguh-sungguh. Untuk struk kosong pada contoh tadi: berapa lama kalau mundur? Apa yang akan ikut hilang? Kalau kamu tidak bisa menjawab karena tidak ada yang pernah mencobanya, temuanmu jelas. Timmu belum memilih. Timmu hanya punya satu jalan.',
          'Kalau pilihannya bervariasi, periksa apakah variasinya mengikuti keadaan atau mengikuti siapa yang sedang bertugas. Yang pertama tanda sehat. Yang kedua berarti pengguna mendapat pengalaman berbeda tergantung jadwal piket.',
          'Lihat juga kejadian yang tidak masuk daftarmu, yaitu rilis yang ditunda karena semua orang takut. Kalau ketakutan itu sering muncul, bisa jadi penyebabnya adalah jalan mundur yang tidak pernah dipercaya siapa pun.') +
        quote('“Tiga kali terakhir kita memperbaiki di tempat, rata-rata hampir satu jam, dan tidak sekali pun ada yang bertanya soal mundur. Boleh kita coba menanyakannya di kejadian berikutnya?”') },
      { id: 'langkah', title: 'Satu langkah kecil', body:
        p('Bawa satu kejadian saja ke pertemuan tim. Ceritakan dalam semenit, lalu tanyakan: “Apa yang perlu kita tahu saat itu supaya bisa memilih lebih cepat?” Jawabannya akan menjadi bahan patokan milik kalian sendiri, dengan bahasa yang kalian pakai sehari-hari.',
          'Hindari menyebut nama orang yang mengambil keputusan. Begitu nama disebut, obrolannya berubah menjadi pembelaan, dan patokannya tidak pernah jadi.',
          'Kalau kamu bekerja sendirian, tulis dua kalimat untuk dirimu yang akan datang. “Aku mundur kalau ...” dan “aku memperbaiki di tempat kalau ...”. Isi titik-titiknya selagi tidak ada yang rusak. Dirimu yang sedang panik nanti akan berterima kasih karena tidak perlu menyusunnya dari awal.') },
    ],
  },
];
