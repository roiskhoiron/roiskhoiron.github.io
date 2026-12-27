import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, receipt, dots, cycle, quad, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w48-13-dari-kejutan-menjadi-kewajiban',
    title: 'Ketika Program yang Jalan Berubah Jadi Kewajiban',
    excerpt: 'Dulu satu kata di layar membuatmu bersorak. Sekarang fitur tiga pekan selesai tanpa rasa apa-apa. Ke mana perginya, dan apa yang masih tersisa?',
    tags: ['Motivasi', 'Karier'],
    lead: 'Fiturnya rilis. Semuanya jalan, tidak ada keluhan, dan kamu sudah membuka tiket berikutnya sebelum sempat menyadari bahwa yang tadi sudah selesai.',
    sections: [
      { id: 'senin', title: 'Senin yang baik-baik saja', body:
        p('Bayangkan kamu sudah bertahun-tahun bekerja sebagai programmer. Kursinya nyaman, laptopnya cepat, gajinya masuk tepat waktu. Tiga pekan terakhir kamu habiskan untuk satu fitur di aplikasi pemesanan makanan, dan pagi ini fitur itu tayang.',
          'Kamu memindahkan tiketnya ke kolom selesai. Ada tiket lain di bawahnya, jadi kamu mengambilnya. Rekan menulis “mantap” di grup, disusul pertanyaan tentang jadwal berikutnya.',
          'Sore harinya, di meja dekat jendela, anak magang berseru pelan. Tombol pertamanya berhasil membuka halaman. Mukanya merah, laptopnya diputar supaya semua bisa melihat. Kamu ikut senang, sungguh. Lalu muncul pertanyaan yang agak mengganggu: kapan terakhir kali aku begitu?') },
      { id: 'cari', title: 'Mencari hari yang tidak ada', body:
        p('Reaksi pertama biasanya menelusuri kalender. Pasti ada titiknya. Mungkin sejak pindah tim, sejak proyek yang gagal itu, atau sejak atasan berganti. Kadang memang ada. Sering kali kamu mencari dan tidak menemukan apa-apa.',
          'Yang ada hanyalah hal kecil yang masing-masing terlalu biasa untuk dicatat. Rapat yang memotong pagi. Tenggat yang berdempetan. Laporan bug yang datang tepat setelah rilis. Pertanyaan “kapan selesai” yang lebih sering terdengar daripada “coba lihat dong”.') +
        iceberg('Satu hari kerja yang datar', 'Tidak satu pun terlihat seperti masalah besar.', '“Kok sekarang biasa saja, ya?”',
          'Hasil yang langsung diganti tugas baru', 'Jarang melihat orang memakai buatanmu', 'Perhatian datang hanya saat ada yang rusak', 'Hal yang dikerjakan sudah bisa ditebak ujungnya') },
      { id: 'balik', title: 'Arti “jalan” sudah terbalik', body:
        p('Ada satu perubahan yang menjelaskan banyak hal. Waktu baru belajar, keadaan normalmu adalah gagal. Program yang jalan adalah penyimpangan yang menyenangkan. Sekarang keadaan normalnya berhasil. Penyimpangannya adalah gangguan, dan gangguan tidak pernah menyenangkan.') +
        vs('Peristiwa yang sama: program jalan', 'Waktu baru belajar', 'Setelah jadi pekerjaan',
          ['Kejutan', 'Sesuai rencana'],
          ['Kamu memanggil orang', 'Kamu memindahkan tiket'],
          ['Gagal itu biasa', 'Gagal itu insiden'],
          ['Dilihat waktu berhasil', 'Dilihat waktu rusak']) +
        p('Pergeseran ini sebagian adalah tanda kamu makin terampil. Pilot tidak ingin pendaratannya terasa seperti keajaiban, dan penumpangnya lebih tidak ingin lagi. Orang mempercayakan pesanan makan siangnya kepadamu justru karena hasil kerjamu bisa diandalkan.',
          'Yang hilang di perjalanan itu adalah kejutannya, dan kejutan ternyata menyumbang banyak pada rasa senang.') },
      { id: 'salah', title: 'Sebelum menyimpulkan salah jurusan', body:
        p('Pada titik ini pikiran sering melompat: “Berarti aku salah pekerjaan.” Lompatan itu bisa benar, tetapi buktinya belum cukup. Rasa datar bisa berasal dari beberapa tempat yang penanganannya sangat berbeda.') +
        table(['Yang kamu rasakan', 'Kemungkinan asalnya', 'Yang layak dicoba'],
          ['Hasil lewat tanpa terasa', 'Tidak ada jeda antar tugas', 'Berhenti sebentar setiap ada yang selesai'],
          ['Lelah bahkan setelah libur', 'Beban atau tidur yang kurang', 'Kurangi beban, bicarakan dengan atasan'],
          ['Semua sudah bisa ditebak', 'Tantangannya habis', 'Minta bagian yang belum dikuasai'],
          ['Tidak peduli hasilnya', 'Jauh dari pemakai', 'Lihat langsung orang memakainya'],
          ['Tetap datar di semua keadaan', 'Mungkin memang ingin pindah, atau butuh bantuan', 'Cerita ke orang tepercaya atau tenaga profesional']) +
        p('Coba baris yang paling murah dulu dan beri waktu beberapa pekan. Keputusan besar tentang karier lebih baik diambil setelah hal-hal kecil itu diperiksa, supaya kamu tidak membawa masalah yang sama ke kantor baru.') },
      { id: 'gatal', title: 'Jari yang masih gatal', body:
        p('Kembali ke anak magang tadi. Kalau ketika melihat tombolnya kamu ikut mendekat, bertanya bagaimana ia membuatnya, atau diam-diam ingin mencoba menambahkan sesuatu, perhatikan dorongan itu. Orang yang benar-benar sudah selesai dengan sebuah kegiatan biasanya tidak ikut mendekat.',
          'Jadi pertanyaan yang lebih berguna dari “kapan hilangnya” adalah ' + b('dalam keadaan apa ia masih muncul') + '. Mungkin ketika mengajar. Mungkin ketika memperbaiki bug yang aneh. Mungkin ketika membuat hal kecil di luar pekerjaan, tanpa ada yang menunggu.',
          'Untuk saat ini cukup kumpulkan petunjuknya. Setiap kali ada sentakan kecil, sekecil apa pun, catat apa yang sedang kamu lakukan. Dalam beberapa pekan daftar itu akan memberi gambaran yang lebih jujur daripada satu sore penuh pertanyaan di depan layar.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w48-14-selesai-lalu-langsung-tiket-berikutnya',
    title: 'Tiga Pekan Kerja, Empat Detik Perayaan',
    excerpt: 'Tiket digeser ke kolom selesai, lalu tiket baru dibuka. Kenali momen ketika hasil kerjamu lewat begitu saja, dan apa yang bisa dilakukan saat itu.',
    tags: ['Motivasi', 'Kebiasaan kerja'],
    lead: 'Seret kartu ke kanan. Lepas. Seret kartu lain ke tengah. Kalau diukur, seluruh perayaannya selesai sebelum kopimu sempat diangkat.',
    sections: [
      { id: 'momen', title: 'Gerakan yang sudah otomatis', body:
        p('Kamu mungkin tidak sadar sedang melakukannya. Fitur yang kemarin membuatmu mengernyit seharian sekarang tayang. Tanganmu bergerak lebih cepat daripada perasaanmu: tandai selesai, ambil yang baru, baca deskripsinya.') +
        story('Rekaman empat detik', 'Waktunya contoh. Yang dicari adalah titik tempat kamu masih bisa berhenti.',
          { at: 'Detik 1', title: 'Rilis berhasil', text: 'Tanda hijau muncul. Bahumu turun sedikit.', mood: 'up' },
          { at: 'Detik 2', title: 'Kartu digeser', text: 'Papan tugas tampak lebih rapi.' },
          { at: 'Detik 3', title: 'Mata mencari kartu lain', text: 'Belum ada yang meminta. Kamu melakukannya sendiri.', tag: 'titik berhenti' },
          { at: 'Detik 4', title: 'Tugas baru terbuka', text: 'Yang tadi sudah menjadi masa lalu.', mood: 'down' }) +
        p('Lalu ada suara dari meja sebelah. Orang yang baru belajar bersorak karena tombolnya berfungsi. Kamu tersenyum, kembali ke layar, dan mendadak lupa apa yang mau diketik. Jeda yang janggal itu patut diperhatikan.') },
      { id: 'terjadi', title: 'Kenapa kamu buru-buru', body:
        p('Papan tugas tidak punya kolom untuk menikmati. Setelah “selesai” hanya ada kartu lain, dan kartu yang belum disentuh terasa seperti pertanyaan yang belum dijawab. Pindah ke sana meredakan gelisah kecil itu.',
          'Ada juga alasan yang lebih dalam. Berhenti untuk melihat hasil terasa seperti menganggur. Kalau kamu bekerja di tempat yang menghargai kesibukan, dua menit menatap layar yang sudah jadi bisa terasa bersalah, walaupun tidak ada seorang pun yang menegur.',
          'Selain itu, hasil kerja di komputer tidak punya wujud. Tukang kayu melihat mejanya berdiri di ruangan. Pekerjaanmu menghilang ke dalam aplikasi begitu dirilis, bercampur dengan pekerjaan semua orang.') },
      { id: 'tanda', title: 'Tanda ini sudah jadi pola', body:
        ul('Saat ditanya apa yang kamu kerjakan bulan lalu, kamu harus membuka papan tugas untuk menjawab.',
          'Pujian dari rekan membuatmu canggung karena kamu sudah lupa bagian itu.',
          'Kamu tahu persis bug terakhirmu, tetapi tidak bisa menyebut satu hal yang akhir-akhir ini berjalan baik.',
          'Hari yang produktif dan hari yang kacau terasa sama ketika pulang.') +
        p('Satu tanda bisa muncul karena pekan yang padat. Kalau tiga atau empat sekaligus, kemungkinan kamu sudah lama tidak pernah tiba di mana-mana. Kamu hanya terus berangkat.') },
      { id: 'sepuluh', title: 'Sepuluh menit di detik ketiga', body:
        p('Kamu kebetulan sedang berada di sana sekarang? Biarkan kartu berikutnya tertutup dan lakukan ini:') +
        ol(b('Buka hasilnya sebagai orang luar.') + ' Pakai akun biasa, di HP kalau memungkinkan. Pesan satu nasi kotak pura-pura di lingkungan uji.',
          b('Cari satu bagian yang kamu suka.') + ' Boleh sangat kecil, misalnya pesan kesalahan yang sekarang sopan.',
          b('Ingat satu bagian yang sulit.') + ' Kemarin kamu belum tahu jawabannya. Hari ini jalan.',
          b('Hampiri suara dari meja sebelah.') + ' Minta ditunjukkan tombolnya. Bertanya bagaimana ia membuatnya biasanya memberi lebih banyak daripada yang kamu keluarkan.',
          b('Baru buka kartu berikutnya.') + ' Tugas itu tidak ke mana-mana selama sepuluh menit.') +
        p('Langkah keempat bukan basa-basi. Rasa senang mudah menular dari orang yang sedang mengalaminya, dan ia juga akan mengingat bahwa ada orang senior yang datang melihat.') },
      { id: 'tim', title: 'Kalau satu tim seperti ini', body:
        p('Kebiasaan empat detik jarang milik satu orang. Dengarkan apa yang diucapkan setelah rilis. Kalau jawabannya selalu tentang yang berikutnya, seluruh tim mungkin sedang berjalan dengan cara yang sama.') +
        chat('Satu kalimat yang mengubah nada', 'Tidak perlu acara. Cukup satu pertanyaan sebelum bicara jadwal.',
          { who: 'Rekan', text: 'Fitur katering sudah naik. Lanjut yang voucher ya.' },
          { who: 'Kamu', text: 'Sebelum itu, bagian mana yang paling kamu suka dari yang ini?', me: true },
          { who: 'Rekan', text: 'Hmm. Yang alamatnya keisi sendiri. Tadinya kukira nggak bakal sempat.' }) +
        p('Pertanyaan semacam itu hanya butuh satu menit dan tidak perlu izin siapa pun. Kalau suasananya cocok, ia bisa menjadi kebiasaan kecil di pertemuan pekanan. Kalau tidak, cukup lakukan berdua.') },
      { id: 'batas', title: 'Tidak semua kartu perlu upacara', body:
        p('Membetulkan salah ketik tidak butuh jeda sepuluh menit, dan saat ada gangguan yang membuat orang tidak bisa memesan, urusan pertama adalah memulihkannya. Simpan jeda untuk pekerjaan yang memakan lebih dari satu hari atau yang sempat membuatmu buntu.',
          'Dan kalau setelah berhenti pun kamu tidak merasakan apa-apa, jangan dipaksa. Kamu sudah melihat hasilnya, itu cukup untuk hari ini. Rasa senang bisa diundang dengan menyediakan waktu, tetapi datangnya tetap sesuka hati.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w48-15-rasa-senang-memudar-pelan-pelan',
    title: 'Rasa Senang Memudar Seperti Cat Pagar',
    excerpt: 'Kita mencari satu kejadian yang membuat pekerjaan terasa datar, padahal sering tidak ada. Pahami cara tumpukan kecil bekerja dan cara membacanya.',
    tags: ['Motivasi', 'Pola pikir'],
    lead: 'Tidak ada yang ingat hari ketika pagar di depan rumah berubah warna. Orang baru sadar saat tetangga mengecat pagarnya sendiri, dan keduanya berdiri bersebelahan.',
    sections: [
      { id: 'prinsip', title: 'Perubahan yang tidak punya tanggal', body:
        p('Kehilangan besar mudah dikenali karena ada peristiwanya. Kamu dimarahi di depan umum, proyek dibatalkan, teman terdekat pindah kerja. Setelah itu suasana berbeda, dan kamu tahu sebabnya.',
          'Memudar bekerja lain. Setiap hari hanya mengambil sedikit sekali, lebih kecil daripada yang bisa kamu rasakan. Hari ini dibandingkan kemarin selalu tampak sama. Yang berbeda adalah hari ini dibandingkan dua tahun lalu, dan perbandingan itu jarang kita lakukan.',
          'Dari sini muncul prinsipnya: ' + b('kalau tidak ada kejadian yang bisa ditunjuk, berhentilah mencari pelaku dan mulailah menghitung tumpukan.')) },
      { id: 'tumpukan', title: 'Apa saja isi tumpukannya', body:
        p('Pada pekerjaan yang berhubungan dengan kode, bahannya biasanya itu-itu juga. Masing-masing wajar, sehingga tidak ada yang merasa perlu mengeluh.') +
        receipt('Struk satu bulan yang “biasa saja”', 'Contoh. Cari baris yang paling sering muncul di bulanmu.', 'agak datar, tanpa sebab yang jelas',
          ['Tenggat yang menempel satu sama lain', 'tidak ada napas'],
          ['Hasil yang tidak pernah dilihat lagi', 'tidak terasa selesai'],
          ['Pagi yang terpotong tiga rapat', 'sulit tenggelam dalam kerja'],
          ['Laporan masuk hanya saat ada bug', 'kabar baik tidak sampai'],
          ['Tugas yang mirip bulan lalu', 'tidak ada yang baru']) +
        p('Struk seperti ini membantu karena mengubah “aku kenapa, ya?” menjadi “baris mana yang bisa dikurangi?”. Pertanyaan kedua punya jawaban.') },
      { id: 'kenapa', title: 'Kenapa sadarnya selalu terlambat', body:
        p('Kita terbiasa dengan apa yang diulang. Kemampuan itu berguna: tanpa menyesuaikan diri, suara kipas komputer akan membuatmu gila. Sayangnya penyesuaian itu berlaku juga untuk hal yang menyenangkan. Kemenangan kelima puluh terasa lebih tipis daripada yang pertama walaupun ukurannya lebih besar.',
          'Kita juga tidak punya alat ukur di dalam kepala. Ingatan tentang perasaan dua tahun lalu sudah diwarnai perasaan hari ini. Karena itu kesadaran sering datang dari luar, misalnya ketika melihat orang lain masih bersorak untuk hal yang kecil. Orang itu bekerja seperti pagar tetangga yang baru dicat.') +
        cycle('Bagaimana datar menjadi normal', 'Tidak ada langkah yang terasa salah ketika dijalani.', 'Datar',
          ['Hasil lewat', 'tanpa sempat dilihat'],
          ['Tugas baru datang', 'dan mengisi tempatnya'],
          ['Kamu terbiasa', 'dan menyebutnya wajar'],
          ['Pembandingnya hilang', 'karena semua hari mirip']) },
      { id: 'guru', title: 'Contoh dari ruang kelas', body:
        p('Seorang guru yang mengajar pelajaran yang sama selama belasan tahun jarang bisa menyebut kapan mengajar menjadi rutinitas. Tidak ada murid yang jahat, kepala sekolahnya baik. Tetapi formulir bertambah sedikit setiap tahun, jam istirahat makin terisi, dan anak-anak yang dulu bertanya aneh-aneh kini lebih sering bertanya apakah ini keluar di ujian.',
          'Kalau ia hanya mencari satu penyebab, ia akan menyalahkan dirinya. Kalau ia menghitung tumpukannya, ia mungkin melihat bahwa bagian yang ia sukai, yaitu mengobrol dengan murid setelah kelas, sudah dua tahun tertutup oleh pengisian laporan. Itu sesuatu yang bisa dibicarakan dan dipindahkan.') },
      { id: 'retak', title: 'Kapan memang ada satu kejadian', body:
        p('Prinsip tumpukan bisa disalahgunakan untuk menutupi hal yang seharusnya disebut dengan jelas. Kalau perubahan terasa setelah kamu dipermalukan, digaji terlambat, atau dipindahkan tanpa diajak bicara, jangan menyebutnya “memudar pelan-pelan”. Ada peristiwanya, dan peristiwa itu perlu ditangani.',
          'Perasaan datar juga bisa berada di luar urusan pekerjaan. Kalau yang hilang termasuk minat pada makanan, teman, dan hal yang biasanya kamu suka, selama berpekan-pekan, itu pantas dibicarakan dengan psikolog atau dokter. Mengurangi rapat tidak akan menjangkaunya.') +
        table(['Pertanyaan', 'Condong ke tumpukan', 'Condong ke kejadian'],
          ['Bisa menyebut tanggalnya?', 'Tidak', 'Ya, kira-kira'],
          ['Saat libur membaik?', 'Lumayan, lalu kembali', 'Tetap memikirkan hal itu'],
          ['Ada orang yang terlibat?', 'Tidak ada yang khusus', 'Ada, dan jelas siapa']) },
      { id: 'pakai', title: 'Memakainya: buat pembandingmu sendiri', body:
        p('Kalau masalahnya adalah kehilangan pembanding, buatlah satu. Setiap akhir pekan tulis satu baris: apa yang paling enak dan apa yang paling melelahkan dari hari kerjamu. Jangan diberi angka, jangan dianalisis. Dalam dua bulan kamu punya delapan baris yang bisa dibaca berurutan.',
          'Setelah itu ambil satu lapis saja dari tumpukan dan pindahkan. Tolak satu rapat berulang yang tidak membutuhkanmu, atau minta satu tugas yang belum pernah kamu coba. Satu lapis terdengar sepele. Tetapi pagar itu juga pudar oleh sinar matahari satu hari demi satu hari, dan tidak pernah oleh satu badai.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w48-16-kalau-cocok-pasti-semangat-terus',
    title: 'Mitos: Kalau Memang Cocok, Pasti Semangat Terus',
    excerpt: 'Hari yang datar sering langsung dibaca sebagai salah jurusan. Kenapa ukuran itu menyesatkan, dan tanda apa yang lebih layak dipakai menilai pekerjaan.',
    tags: ['Karier', 'Motivasi'],
    lead: 'Pukul empat pagi, seorang tukang roti menguleni adonan. Rotinya enak, antreannya panjang, dan pagi ini baginya adonan hanyalah adonan. Haruskah ia ganti pekerjaan?',
    sections: [
      { id: 'terasa', title: 'Janji yang terlalu manis', body:
        p('Kita sering mendengar bahwa orang yang mencintai pekerjaannya tidak akan merasa bekerja. Kalimat itu indah di poster. Kalau dibaca terbalik, bunyinya menakutkan: kalau hari ini terasa seperti bekerja, berarti kamu tidak mencintainya.',
          'Mitos ini juga ditopang oleh cara orang bercerita. Dalam wawancara, orang yang berhasil menceritakan malam ketika idenya datang. Hampir tidak ada yang bercerita tentang dua ratus Selasa di antaranya, ketika ia membetulkan formulir dan makan siang di depan layar.',
          'Ditambah lagi, awal belajar memang penuh semangat. Kamu punya contoh nyata dari dirimu sendiri, lalu memakainya sebagai ukuran untuk semua hari sesudahnya.') },
      { id: 'biaya', title: 'Apa yang dirusak oleh ukuran ini', body:
        p('Pertama, setiap hari datar menjadi ujian. Kamu bekerja sambil memeriksa perasaan sendiri, dan pekerjaan yang diperiksa terus-menerus sulit dinikmati.',
          'Kedua, keputusan besar dibuat pada waktu yang buruk. Orang mengirim surat pengunduran diri di pekan tersibuknya, lalu menemukan rasa yang sama di kantor berikutnya setelah masa barunya habis.',
          'Ketiga, kamu menutupi hari datarmu dari rekan, karena mengakuinya terdengar seperti pengakuan bahwa kamu tidak cocok. Padahal rekan di sebelahmu mungkin sedang menutupi hal yang sama.') +
        dots('Seberapa kuat tanda ini menunjukkan “tidak cocok”?', 'Gambaran untuk membandingkan, tanpa pengukuran.',
          ['Satu hari terasa datar', 1, 'Terjadi pada semua pekerjaan.'],
          ['Sepekan datar saat tenggat', 1, 'Lebih banyak bercerita soal beban.'],
          ['Datar berbulan-bulan, tim sudah berganti', 3, 'Mulai layak ditelusuri.'],
          ['Bertentangan dengan nilai yang kamu pegang', 5, 'Istirahat tidak akan mengubahnya.']) },
      { id: 'ganti', title: 'Ukuran yang lebih bisa dipercaya', body:
        p('Semangat naik turun mengikuti tidur, cuaca, dan isi grup percakapan. Untuk menilai kecocokan, cari tanda yang lebih tenang dan lihat selama beberapa pekan:') +
        ul('Pada hari datar, apakah kamu tetap terganggu kalau hasilnya jelek?',
          'Adakah bagian pekerjaan yang membuatmu lupa jam, walau hanya sepekan sekali?',
          'Kalau ada masalah yang aneh, apakah kamu penasaran atau hanya ingin ia hilang?',
          'Setelah istirahat yang sungguhan, apakah tenaganya kembali?',
          'Apakah kamu menghargai hal yang dihasilkan pekerjaan ini untuk orang lain?') +
        p('Tukang roti tadi mencicipi sebutir garam di adonannya dan menambah sedikit air, tanpa merasa apa-apa. Tangannya tetap peduli saat hatinya biasa saja. Kepedulian seperti itu lebih sulit dipalsukan daripada semangat.') },
      { id: 'lingkungan', title: 'Periksa ruangannya, jangan cuma orangnya', body:
        p('Kecocokan dengan pekerjaan sering tercampur dengan kecocokan pada keadaan. Pekerjaan yang sama bisa terasa sangat berbeda ketika tidurnya cukup, atasannya jelas, dan rekannya bisa diajak tertawa.') +
        quad('Datar karena apa?', 'Kotak yang disorot paling sering disalahartikan sebagai salah jurusan.',
          ['Keadaan sehat', 'Keadaan berat'], ['Suka isinya', 'Tidak suka isinya'],
          [['Hari biasa', 'Lewati saja, besok berbeda'], ['Kelelahan', 'Perbaiki beban, jangan ganti profesi dulu'], ['Mungkin memang pindah', 'Coba peran lain di tempat yang sama'], ['Keluar pelan-pelan', 'Pulihkan tenaga, lalu putuskan']], 1) +
        p('Untuk mengetahui posisimu, bayangkan pekerjaan yang persis sama dengan jam yang wajar dan tim yang kamu suka. Kalau bayangan itu membuatmu lega, isinya mungkin baik-baik saja. Kalau tetap berat, ada baiknya kamu mulai menjelajah pilihan lain.') },
      { id: 'benar', title: 'Bagian yang benar dari mitos ini', body:
        p('Rasa datar yang menetap memang bisa menjadi pesan. Kalau dalam berbulan-bulan tidak ada satu bagian pun yang kamu tunggu, kalau tenaga kembali saat libur lalu jatuh begitu membayangkan pekerjaannya, dan kalau pola itu sama di dua atau tiga tempat, jangan terus-menerus menenangkan diri dengan “semua orang juga begitu”.',
          'Pindah bidang juga tidak perlu alasan yang dramatis. Orang boleh pindah karena ingin mencoba hal lain, walaupun pekerjaannya sekarang tidak buruk.',
          'Sebaliknya, bertahan juga tidak perlu alasan yang berkobar. Ada orang yang menganggap kode sebagai pekerjaan yang cukup baik, mengerjakannya dengan rapi, lalu pulang untuk hal yang lebih ia cintai. Tidak ada yang kurang dari hidup seperti itu, dan aplikasinya tetap bekerja.') },
      { id: 'pegang', title: 'Kalimat untuk hari datar', body:
        quote('“Hari ini datar. Aku kerjakan dengan baik, lalu kulihat lagi polanya akhir bulan.”') +
        p('Kalimat itu menunda kesimpulan tanpa membuangnya. Tulis tanggal hari ini di sebelahnya. Kalau akhir bulan kamu menemukan banyak tanggal serupa, kamu punya bahan untuk bicara dengan atasan, teman, atau dirimu sendiri. Kalau hanya ada satu atau dua, yang kamu alami adalah hari Selasa.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w48-17-jeda-dua-menit-setelah-selesai',
    title: 'Jeda Dua Menit Sebelum Tugas Berikutnya',
    excerpt: 'Pakai hasilnya, tulis satu kalimat, tunjukkan ke satu orang. Kebiasaan dua menit supaya pekerjaan yang selesai sempat terasa selesai, plus contohnya.',
    tags: ['Kebiasaan kerja', 'Motivasi'],
    lead: 'Pelari yang menyentuh garis akhir tidak langsung jongkok di garis start lomba berikutnya. Beri pekerjaanmu ruang yang sama, dan dua menit ternyata cukup.',
    sections: [
      { id: 'tiga', title: 'Tiga gerakan', body:
        fig('Sebelum menyentuh tugas berikutnya', 'Kotak yang disorot paling sering dilewati, padahal ia yang tersisa pada hari Jumat.',
          row(node('Pakai', 'Seperti pengguna biasa'), arr(), node('Tulis', 'Satu kalimat yang kamu suka', true), arr(), node('Tunjukkan', 'Ke satu orang saja'))) +
        p('Urutannya disengaja. Memakai hasilnya membuatmu melihat benda yang utuh setelah berhari-hari melihat potongannya. Menulis memaksa pikiranmu memilih satu bagian. Menunjukkan memberi hasil itu seorang saksi, hal yang jarang dimiliki pekerjaan di balik layar.') },
      { id: 'pakai', title: 'Gerakan 1: pakai seperti pengguna', body:
        p('Misalkan kamu baru menyelesaikan fitur di aplikasi klinik: pasien bisa mengganti jadwal periksa tanpa menelepon. Kodenya sudah digabung, tesnya lulus.',
          'Buka aplikasinya dengan akun pasien uji. Ganti jadwal dari Senin ke Rabu dengan satu tangan, seolah tangan satunya menggendong anak. Jangan membuka catatan kesalahan, jangan memeriksa jaringan. Cukup lihat apa yang dilihat pasien.',
          'Kalau kamu menemukan sesuatu yang rusak, tulis sebagai tugas baru lalu lanjutkan jedanya. Jeda ini tempat untuk melihat, dan akan mati kalau setiap kali berubah menjadi pemeriksaan mutu.') },
      { id: 'tulis', title: 'Gerakan 2: satu kalimat yang spesifik', body:
        p('Kalimatnya tentang bagian yang kamu suka. Supaya ada gunanya nanti, sebutkan benda atau kejadian yang bisa dibayangkan.') +
        table(['Terlalu umum', 'Cukup spesifik'],
          ['“Fiturnya bagus.”', '“Jadwal yang penuh sekarang abu-abu, jadi orang tidak perlu mencoba satu-satu.”'],
          ['“Akhirnya beres.”', '“Bug jam dobel ketemu juga, ternyata soal zona waktu.”'],
          ['“Kodenya rapi.”', '“Fungsi pengecek jadwal tinggal sembilan baris dan bisa dibaca tanpa komentar.”']) +
        p('Simpan di satu tempat yang tetap. Berkas teks bernama ' + b('selesai.txt') + ', halaman terakhir buku catatan, atau pesan ke diri sendiri, terserah. Satu baris per pekerjaan, diawali tanggal. Kalau butuh aplikasi khusus untuk melakukannya, kebiasaannya sudah terlalu berat.') },
      { id: 'tunjuk', title: 'Gerakan 3: satu saksi', body:
        p('Pilih orang yang akan mengerti dengan cepat: rekan yang pernah menggarap bagian itu, orang layanan pasien, atau perancang yang menggambar layarnya.') +
        chat('Menunjukkan tanpa terdengar pamer', 'Pendek, menyebut satu detail, dan tidak meminta pujian.',
          { who: 'Kamu', text: 'Ganti jadwal sudah jalan. Coba lihat yang penuh, sekarang kelihatan dari awal.', me: true },
          { who: 'Petugas depan', text: 'Wah, ini yang sering ditanyain di telepon.' },
          { who: 'Kamu', text: 'Nah, pas. Kabari ya kalau masih ada yang nelepon soal itu.', me: true }) +
        p('Kadang tidak ada balasan. Tidak masalah. Yang kamu lakukan adalah membiarkan hasil itu keluar dari kepalamu sekali, lalu melanjutkan hari.') },
      { id: 'jumat', title: 'Hari Jumat: baca ulang', body:
        p('Sebelum menutup laptop di akhir pekan kerja, buka daftarnya dan baca dari atas. Biasanya hanya tiga sampai enam baris. Contohnya:') +
        quote('Senin: tombol simpan tidak lagi bisa ditekan dua kali.', 'Rabu: jadwal penuh sekarang abu-abu.', 'Jumat: anak magang memperbaiki bug pertamanya, aku cuma bertanya dua kali.') +
        p('Daftar itu menjawab pertanyaan yang sering muncul saat pulang dengan lelah: “Sebenarnya aku ngapain saja?” Ia juga berguna saat penilaian kerja, walaupun sebaiknya tidak ditulis untuk itu. Begitu ada pembaca lain di kepalamu, kalimatnya akan berubah menjadi laporan.',
          'Perhatikan juga jenis barisnya. Kalau yang terus muncul adalah membantu orang, atau membereskan hal yang kusut, kamu baru saja menemukan bagian mana dari pekerjaan ini yang memberimu tenaga.') },
      { id: 'jaga', title: 'Supaya tidak jadi beban baru', body:
        checks('Aturan jeda dua menit',
          'Dipakai untuk pekerjaan yang memakan setidaknya setengah hari.',
          'Boleh melewatkan gerakan ketiga kalau sedang tidak ingin bicara.',
          'Tidak ada baris yang harus terdengar hebat.',
          'Kalau terlewat, tidak diganti.',
          'Dilakukan sebelum membuka tugas berikutnya, karena sesudahnya tidak akan sempat.') +
        p('Coba selama dua pekan. Kalau kalimat-kalimatnya terasa dibuat-buat, berhenti saja, atau sisakan gerakan pertama. Ada orang yang cukup dengan melihat hasilnya sekali lagi. Jeda ini juga tidak akan menolong kalau tugasmu memang terlalu banyak. Dalam keadaan itu, dua menit terbaik adalah menulis daftar beban untuk dibawa ke atasan.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w48-18-sorak-kecil-terakhir-di-depan-layar',
    title: 'Sorak Kecil Terakhirmu di Depan Layar',
    excerpt: 'Kapan terakhir kali kamu mengepalkan tangan karena sesuatu akhirnya jalan? Telusuri kejadiannya, lalu lihat syarat apa yang sekarang sudah berubah.',
    tags: ['Refleksi', 'Motivasi'],
    lead: 'Mungkin hanya bunyi “yes” yang tertahan karena ruangannya sepi. Mungkin kursi yang mundur sedikit. Sorak kecil jarang direncanakan, jadi jejaknya harus dicari.',
    sections: [
      { id: 'kapan', title: 'Cari kejadiannya dulu', body:
        p('Jangan mulai dari “apakah aku masih suka pekerjaan ini”. Pertanyaan itu terlalu besar dan jawabannya ikut suasana hati. Mulai dari kejadian: kapan tubuhmu terakhir kali bereaksi karena sesuatu yang kamu buat akhirnya jalan?',
          'Kalau sulit, telusuri percakapan. Cari pesan yang kamu kirim dengan huruf besar atau tanda seru lebih dari satu. Buka tangkapan layar di HP. Orang sering memotret layar tepat ketika sedang senang, lalu melupakannya.') +
        table(['Terakhir kali', 'Yang bisa dibaca'],
          ['Beberapa hari lalu', 'Rasanya masih hidup. Cari tahu apa yang menjaganya'],
          ['Beberapa bulan lalu', 'Bandingkan isi pekerjaanmu waktu itu dan sekarang'],
          ['Lebih dari setahun', 'Kemungkinan keadaannya berubah, dan kamu ikut berubah'],
          ['Tidak ingat', 'Mulai dari yang paling awal, lalu bergerak maju']) },
      { id: 'bedah', title: 'Bedah satu sorakan', body:
        p('Ambil satu kejadian dan jawab dengan kalimat pendek:') +
        ol('Apa persisnya yang jalan? Sebut bendanya, misalnya “struk tercetak di printer kasir”.',
          'Berapa lama kamu buntu sebelumnya?',
          'Siapa yang meminta, atau tidak ada?',
          'Apakah kamu yakin akan berhasil?',
          'Apa yang kamu lakukan dalam lima menit setelahnya?') +
        p('Pertanyaan kedua dan keempat biasanya paling banyak bercerita. Sorak hampir selalu didahului oleh buntu dan ragu. Itu menjelaskan kenapa pekerjaan yang lancar dan rapi bisa memuaskan tanpa pernah membuatmu bersorak.') },
      { id: 'syarat', title: 'Syarat mana yang berubah?', body:
        p('Sekarang letakkan kejadian itu di samping pekan kerjamu yang biasa. Contoh di bawah boleh kamu ganti dengan keadaanmu.') +
        vs('Bandingkan syaratnya', 'Saat bersorak', 'Pekan yang biasa',
          ['Masalahnya belum pernah kutemui', 'Mirip bulan lalu'],
          ['Tiga jam tanpa gangguan', 'Paling lama empat puluh menit'],
          ['Langsung kelihatan hasilnya', 'Menunggu rilis dua pekan lagi'],
          ['Ada teman yang ikut penasaran', 'Mengerjakan sendirian']) +
        p('Baris yang paling berbeda adalah tersangka utamamu. Perhatikan bahwa semuanya berupa keadaan. Keadaan bisa digeser, setidaknya sedikit. Dirimu yang “sudah berubah menjadi orang membosankan” tidak termasuk di dalam daftar.') },
      { id: 'jawaban', title: 'Beberapa jawaban dan artinya', body:
        ul(b('“Waktu memperbaiki bug aneh tengah malam.”') + ' Kamu menyukai teka-teki. Cari versi yang tidak memakan tidur, misalnya meminta satu bug sulit setiap bulan.',
          b('“Waktu ada orang yang bilang terbantu.”') + ' Kamu butuh dekat dengan pemakai. Duduk satu jam bersama tim layanan mungkin memberi lebih banyak daripada tugas teknis yang baru.',
          b('“Waktu mengajari seseorang.”') + ' Sorakmu ternyata lewat orang lain. Itu petunjuk karier yang serius.',
          b('“Waktu membuat sesuatu yang tidak penting.”') + ' Ada bagian dari dirimu yang senang selama tidak ada yang menilai.',
          b('“Aku memang bukan tipe yang bersorak.”') + ' Bisa jadi. Ada orang yang rasa senangnya tenang. Cari tandanya yang lain, seperti lupa makan atau enggan menutup laptop.') +
        p('Kalau jawabanmu tidak ada di daftar, lengkapi sendiri kalimat ini: “Aku bersorak ketika ___, dan itu berarti aku suka ___.” Bagian kedua boleh salah. Kamu bisa membetulkannya setelah sorakan berikutnya.') },
      { id: 'langkah', title: 'Satu geseran kecil', body:
        p('Pilih satu syarat dari kolom kiri dan coba hadirkan sekali saja dalam sepuluh hari ke depan. Kalau tersangkanya adalah gangguan, blokir satu pagi. Kalau tersangkanya adalah kesendirian, ajak satu orang mengerjakan bagian sulit bersama. Kalau hasilnya terlalu lama terlihat, tampilkan versi kasarnya kepada seseorang lebih awal.') +
        quote('Dalam sepuluh hari ini aku akan menghadirkan [satu syarat] dengan cara [satu tindakan], pada hari [hari].') +
        p('Jangan berharap langsung bersorak. Yang kamu uji adalah apakah syarat itu berpengaruh. Kalau rasanya sedikit lebih hidup, pertahankan. Kalau tidak ada bedanya, kembali ke daftar dan coba baris lain.') +
        checks('Yang kamu bawa dari halaman ini',
          'Satu kejadian nyata, lengkap dengan bendanya.',
          'Satu syarat yang dulu ada dan sekarang jarang.',
          'Satu tindakan yang sudah punya hari.') +
        p('Bagaimana kalau semua syarat sudah lengkap dan tetap tidak ada rasa apa-apa? Beri dirimu istirahat yang sebenarnya sebelum menyimpulkan apa pun. Orang yang lelah sekali sulit bersorak untuk apa saja, termasuk untuk hal yang ia cintai.') },
    ],
  },
];
