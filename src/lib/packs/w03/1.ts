import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, screens, dots, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w03-01-layar-putih-pengguna-baru',
    title: 'Layar Putih yang Menyambut Pengguna Baru',
    excerpt: 'Halaman yang paling lama kamu rapikan bisa jadi tidak pernah dilihat pengguna baru. Yang mereka temui adalah putih, lalu mereka menarik kesimpulan sendiri.',
    tags: ['Desain layar', 'Pengguna baru'],
    lead: 'Di ponselmu, daftar barang itu ramai dan rapi. Di ponsel orang yang baru mendaftar, halaman yang sama hanya berisi satu kata di atas dan ruang kosong di bawahnya.',
    sections: [
      { id: 'dua-ponsel', title: 'Satu halaman, dua ponsel', body:
        p('Kamu membuat aplikasi kasir untuk warung. Seorang pemilik warung setuju menjadi pencoba pertama. Pukul setengah enam pagi, sebelum pembeli datang, ia memasang aplikasinya, mendaftar, mengetik nama warung, lalu menekan menu Barang.',
          'Yang muncul hanya judul “Barang”. Di bawahnya putih. Ia menunggu karena mengira halaman masih dimuat. Ia keluar, masuk lagi, dan mendapat putih yang sama. Pukul enam pembeli pertama datang, dan ia kembali ke buku tulis.',
          'Siangnya kamu menelepon untuk bertanya kabar. Jawabannya sopan: “Punya saya kosong. Mungkin HP-nya terlalu tua.” Sementara itu di tanganmu, halaman yang sama menampilkan kopi saset, mi instan, dan sabun cuci, lengkap dengan foto.') +
        screens('Halaman Barang pada saat yang sama', 'Kodenya sama persis. Yang berbeda hanya isi akunnya.',
          { name: 'Ponselmu', state: 'ok', text: 'Kopi saset, mi instan, sabun cuci' },
          { name: 'Ponsel pencoba', state: 'empty', text: 'Barang' }) },
      { id: 'tenaga', title: 'Ke mana tenagamu mengalir', body:
        p('Coba ingat berapa kali kamu menggeser jarak antarbaris di daftar itu, memilih ukuran foto, atau memikirkan letak harga. Semua itu pekerjaan yang baik. Hanya saja, tidak satu pun sampai ke mata orang yang akunnya masih kosong.',
          'Ini terjadi dengan wajar. Saat membangun halaman daftar, kamu butuh isi supaya bisa melihat hasilnya, jadi kamu memasukkan beberapa barang contoh. Sejak saat itu halaman tersebut selalu terisi setiap kali dibuka. Kamu memperbaiki apa yang terlihat, dan keadaan kosong tidak pernah terlihat lagi.',
          'Akibatnya, urutan perhatianmu terbalik dengan urutan pengalaman pengguna. Kamu bertemu halaman penuh hampir setiap hari. Mereka bertemu halaman kosong lebih dulu, dan sebagian tidak pernah sampai ke halaman penuh.') },
      { id: 'tebakan', title: 'Putih dibaca sebagai banyak hal', body:
        p('Ruang kosong terasa netral bagi pembuatnya. Bagi orang yang belum mengenal aplikasinya, ruang itu adalah teka-teki, dan ia akan menjawabnya dengan bahan yang ia punya: pengalaman buruk sebelumnya, rasa percaya diri, atau komentar orang di sekitarnya.') +
        table(['Tebakan pengguna', 'Yang ia lakukan', 'Yang kamu dengar'],
          ['Masih dimuat', 'Menunggu, lalu menutup', 'Tidak ada'],
          ['Internetku putus', 'Mematikan dan menyalakan data', 'Tidak ada'],
          ['Aplikasinya rusak', 'Menghapus aplikasi', 'Mungkin satu ulasan pendek'],
          ['Ponselku terlalu tua', 'Kembali ke cara lama', 'Permintaan maaf, kalau kamu bertanya']) +
        p('Tidak ada tebakan yang berbunyi “aku perlu menambah barang pertama”. Padahal itulah satu-satunya jawaban yang benar. Kalau orang sampai ke sana, biasanya karena ia pernah memakai aplikasi serupa dan sudah hafal kebiasaannya.',
          'Perhatikan juga kolom terakhir. Hampir semua kegagalan di halaman ini sunyi. Kamu tahu ada masalah hanya karena kebetulan menelepon.') },
      { id: 'perbaikan', title: 'Perbaikan terkecil yang sudah menolong', body:
        p('Kabar baiknya, halaman kosong termasuk bagian yang murah untuk diperbaiki. Kamu tidak perlu ilustrasi, animasi, atau tur berlapis. Untuk halaman Barang tadi, ruang putihnya cukup diganti dengan tiga hal: keterangan bahwa memang belum ada barang, alasan singkat untuk mengisinya, dan tombol yang langsung membuka formulir.') +
        vs('Halaman Barang untuk akun baru', 'Sebelum', 'Sesudah',
          ['Judul, lalu putih', '“Belum ada barang”'],
          ['Tidak ada petunjuk', '“Tambahkan satu supaya bisa dipakai saat ada pembeli”'],
          ['Tombol kecil di pojok', 'Tombol “Tambah barang” di tengah']) +
        p('Pemilik warung tadi sekarang punya jawaban sebelum sempat menebak. Ia tahu aplikasinya hidup, tahu kenapa kosong, dan tahu harus menekan apa. Waktu yang tersisa sebelum pembeli datang bisa dipakai untuk memasukkan beberapa barang.') },
      { id: 'jalur', title: 'Lihat jalurnya, jangan satu halaman saja', body:
        p('Memperbaiki satu halaman baru separuh perjalanan. Orang baru bergerak melewati serangkaian layar: daftar, beranda, menu pertama yang ia tekan, lalu formulir pertama. Kalau halaman Barang sudah ramah tetapi beranda masih menampilkan grafik kosong, teka-tekinya cuma pindah tempat.',
          'Jadi, tulis tiga layar pertama yang pasti dilewati orang baru. Untuk masing-masing, jawab satu pertanyaan: ' + b('apa yang sebaiknya ia lakukan setelah melihat ini?') + ' Kalau kamu sendiri butuh waktu untuk menjawab, orang yang baru datang jelas tidak punya peluang.') },
      { id: 'batas', title: 'Seberapa jauh ini perlu dikejar', body:
        p('Tidak setiap ruang kosong adalah masalah. Halaman yang jarang dibuka dan hanya dipakai orang dalam bisa menunggu. Aplikasi yang akunnya selalu diisi petugas sebelum diserahkan juga punya urutan prioritas lain, karena pengguna memang tidak pernah bertemu keadaan kosong.',
          'Ada pula produk yang masalah awalnya lebih dalam: orang belum paham kegunaannya. Kalimat di layar kosong tidak akan menyelesaikan itu.',
          'Namun kalau orang mendaftar sendiri lalu diam, periksa bagian ini lebih dulu. Mungkin mereka tidak menolak aplikasimu. Mereka hanya belum pernah melihatnya seperti yang kamu lihat.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w03-02-pengguna-menyalahkan-ponselnya',
    title: 'Saat Pengguna Menyalahkan Ponselnya Sendiri',
    excerpt: '“Mungkin HP saya terlalu tua” terdengar seperti akhir percakapan. Sebenarnya itu petunjuk berharga, asal kamu tidak buru-buru menenangkan orangnya.',
    tags: ['Dukungan pelanggan', 'Riset pengguna'],
    lead: 'Kalimatnya diucapkan sambil tertawa kecil, seperti minta dimaklumi. Kalau kamu ikut tertawa lalu menutup telepon, satu masalah di aplikasimu ikut tertutup.',
    sections: [
      { id: 'telepon', title: 'Percakapan yang terlalu mudah ditutup', body:
        p('Kamu mengurus aplikasi pendaftaran untuk sebuah klinik. Seorang pasien baru diminta mengambil nomor antrean lewat ponsel, tetapi ia tetap datang dan mengantre di loket. Kamu menghubunginya untuk bertanya kenapa.') +
        chat('Telepon setelah jam praktik', 'Tidak ada kata “rusak” atau “keluhan” di sini. Karena itu ia mudah lewat begitu saja.',
          { who: 'Kamu', text: 'Kemarin sudah dicoba aplikasinya?', me: true },
          { who: 'Pasien', text: 'Sudah, tapi punya saya kosong. Mungkin HP-nya terlalu tua.' },
          { who: 'Kamu', text: 'Oh, seharusnya bisa kok. Coba dipasang ulang ya.', me: true },
          { who: 'Pasien', text: 'Iya, nanti saya coba.' }) +
        p('Kata “nanti” di baris terakhir hampir pasti berarti tidak. Ia sudah pernah mencoba, merasa gagal, dan sekarang diminta mengulang hal yang sama tanpa informasi baru.') },
      { id: 'terjadi', title: 'Yang sebenarnya ia laporkan', body:
        p('Orang jarang melaporkan pengamatan secara terpisah dari kesimpulannya. “Punya saya kosong” adalah pengamatan, dan itu akurat. “HP-nya terlalu tua” adalah penjelasan yang ia buat sendiri karena layar tidak memberinya penjelasan apa pun.',
          'Kesalahan yang mudah terjadi adalah menanggapi penjelasannya. Kamu berkata ponselnya tidak apa-apa, ia lega, dan percakapan selesai. Pengamatan yang berharga tadi, bahwa ada layar kosong pada menit pertama, tidak sempat dibahas.',
          'Di klinik ini, halaman “Janji Temu” memang kosong untuk pasien baru karena ia belum punya janji. Tombol untuk membuat janji ada di menu lain. Tidak ada yang rusak, dan tidak ada yang memberi tahu.') },
      { id: 'tanda', title: 'Kalimat lain yang artinya serupa', body:
        p('Setelah mengenali polanya, kamu akan mendengarnya dalam banyak bentuk. Telinga yang terlatih menangkap bagian “aku yang salah” di dalamnya:') +
        ul('“Saya memang kurang paham teknologi.” Sering diucapkan tepat setelah melewati layar yang membingungkan.',
          '“Sinyal di rumah saya jelek.” Bisa benar, bisa juga dugaan karena layar tampak seperti belum selesai dimuat.',
          '“Nanti saya minta tolong anak saya.” Ia sudah memutuskan tidak sanggup melakukannya sendiri.',
          '“Tidak apa-apa, saya pakai cara biasa saja.” Ia sedang berpamitan dengan sopan.') +
        p('Satu kalimat seperti ini belum membuktikan apa pun. Kalau tiga orang mengucapkannya tentang halaman yang sama, kamu punya alamat yang jelas untuk diperiksa.') },
      { id: 'sepuluh', title: 'Sepuluh menit yang lebih berguna', body:
        p('Tahan dulu keinginan untuk memperbaiki keadaan lewat telepon. Tugasmu adalah melihat apa yang ia lihat.') +
        story('Dari dugaan ke layar yang sebenarnya', 'Waktunya contoh. Yang perlu dijaga adalah urutannya: lihat dulu, jelaskan belakangan.',
          { at: 'Menit 0–2', title: 'Pisahkan pengamatan', text: 'Tanyakan: “Sebelum terasa macet, yang terakhir ditekan apa?”' },
          { at: 'Menit 2–4', title: 'Minta gambarnya', text: 'Satu tangkapan layar lebih jelas daripada sepuluh menit penjelasan.' },
          { at: 'Menit 4–7', title: 'Buka akun serupa', text: 'Pakai akun yang baru dibuat. Akunmu sendiri sudah terlalu penuh.', tag: 'langkah kunci' },
          { at: 'Menit 7–9', title: 'Catat kalimat aslinya', text: 'Tulis kata-katanya tanpa dirapikan, beserta nama halamannya.' },
          { at: 'Menit 10', title: 'Kembalikan bebannya', text: '“HP-nya baik-baik saja. Halamannya yang kurang jelas, dan ini kami perbaiki.”', mood: 'up' }) +
        p('Langkah terakhir kelihatannya cuma soal sopan santun. Efeknya nyata: orang yang tahu dirinya tidak salah lebih bersedia mencoba lagi dan lebih bersedia bercerita pada kesempatan berikutnya.') },
      { id: 'pertanyaan', title: 'Bertanya tanpa mengarahkan', body:
        p('Hindari pertanyaan yang jawabannya sudah kamu titipkan. “Tombol tambahnya kelihatan, kan?” akan dijawab “iya” oleh orang yang tidak enak hati. Pertanyaan yang lebih baik meminta cerita.') +
        quote('“Boleh diceritakan dari awal, apa saja yang muncul di layar waktu itu?”', '“Waktu halamannya kosong, dugaan pertama apa?”') +
        p('Pertanyaan kedua sangat berharga. Dugaan pertama memberi tahu kalimat apa yang seharusnya ada di layar. Kalau banyak orang menduga internetnya putus, halamanmu perlu menyatakan bahwa data sudah berhasil dimuat dan memang belum ada isinya.') },
      { id: 'kecuali', title: 'Kadang ponselnya memang bermasalah', body:
        p('Jangan menolak penjelasan pengguna mentah-mentah. Ada ponsel yang sistemnya tidak lagi didukung, penyimpanannya penuh, atau perambannya terlalu lama untuk menjalankan kode yang kamu kirim. Periksa versinya bila layar kosong itu tidak muncul di akun barumu.',
          'Kalaupun dugaannya tepat, masih ada pekerjaan untukmu. Aplikasi yang tahu dirinya tidak bisa berjalan di suatu perangkat sebaiknya mengatakannya dengan jelas. Orang berhak tahu bahwa ponselnya tidak didukung, lengkap dengan jalan lain seperti nomor telepon klinik, tanpa harus menyimpulkannya dari ruang putih.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w03-03-menit-pertama-jarang-dirapikan',
    title: 'Menit Pertama Justru Paling Jarang Dirapikan',
    excerpt: 'Perhatian tim mengikuti apa yang mereka lihat setiap hari, sedangkan pengguna baru menilai dari yang mereka lihat pertama. Dua urutan ini saling bertolak belakang.',
    tags: ['Desain layar', 'Prioritas'],
    lead: 'Ruang tamu biasanya disapu sebelum tamu datang. Di aplikasi, kita sering menyapu kamar kerja sendiri berkali-kali dan lupa bahwa tamunya masuk lewat pintu lain.',
    sections: [
      { id: 'prinsip', title: 'Yang sering dilihat akan dirapikan', body:
        p('Ada kecenderungan yang bekerja diam-diam di setiap tim: ' + b('mutu sebuah layar naik seiring seringnya layar itu dilihat oleh pembuatnya.') + ' Jarak yang miring sedikit akan mengganggu kalau kamu menatapnya setiap pagi. Kalimat yang janggal akan diperbaiki kalau kamu membacanya sepuluh kali sehari.',
          'Kecenderungan ini membantu untuk halaman yang juga sering dipakai pengguna. Ia merugikan untuk layar yang hanya muncul sekali dalam hidup sebuah akun: sambutan setelah mendaftar, daftar tanpa isi, laporan sebelum ada transaksi. Kamu melewatinya sekali saat membangun, lalu akunmu berisi data dan layar itu tidak pernah menampakkan diri lagi.') },
      { id: 'mengapa', title: 'Mengapa menit pertama berbobot besar', body:
        p('Pengguna lama punya persediaan maaf. Ia sudah tahu aplikasimu berguna, jadi satu halaman yang aneh hanya menjadi gangguan kecil. Orang yang baru memasang belum punya persediaan itu. Ia belum mendapat manfaat apa pun, dan jalan keluarnya hanya satu gerakan jari.',
          'Selain itu, ia belum punya gambaran tentang cara kerja aplikasimu. Setiap layar yang ia lihat dipakai untuk membangun gambaran tersebut. Kalau layar pertamanya diam, gambaran yang terbentuk adalah aplikasi yang sulit, dan layar berikutnya dibaca lewat prasangka itu.') +
        dots('Dampak satu layar yang membingungkan', 'Perbandingan dalam titik untuk memudahkan bayangan, tanpa pengukuran.',
          ['Pengguna di menit pertama', 5, 'Belum mendapat manfaat, mudah pergi.'],
          ['Pengguna minggu pertama', 3, 'Mulai paham, masih membandingkan.'],
          ['Pengguna lama', 1, 'Sudah hafal jalan memutarnya.'],
          ['Kamu sendiri', 0, 'Tidak pernah melihat layarnya.']) },
      { id: 'contoh', title: 'Contoh: buku penghubung sekolah', body:
        p('Bayangkan aplikasi penghubung antara guru dan orang tua. Tim menghabiskan banyak waktu untuk halaman nilai: grafik per mata pelajaran, warna yang enak dibaca, catatan guru. Pada bulan Juli, orang tua murid baru mendaftar serentak. Tahun ajaran baru saja mulai, jadi belum ada satu nilai pun.',
          'Ratusan orang membuka halaman terbaik di aplikasi itu dan melihat sumbu grafik tanpa garis. Pertanyaan yang muncul di grup kelas: “Nilai anak saya kok tidak ada?”',
          'Layar yang dibutuhkan pada bulan Juli sebenarnya sederhana. “Nilai pertama biasanya muncul setelah ulangan harian. Sementara itu, lihat jadwal pelajaran.” Dua kalimat dan satu tautan, untuk momen ketika hampir semua pemakai berkumpul di tempat yang sama.') },
      { id: 'peta', title: 'Memilih layar yang didahulukan', body:
        p('Waktumu terbatas, jadi prinsip ini perlu menjadi alat memilih. Gunakan dua pertanyaan: apakah layar ini dilihat pengguna baru, dan apakah tim masih sering melihatnya?') +
        quad('Layar mana yang perlu ditengok dulu', 'Kotak yang disorot berisi layar penting yang sudah lama tidak kamu kunjungi.',
          ['Jarang dilihat tim', 'Sering dilihat tim'], ['Dilihat pengguna baru', 'Jarang dilihat pengguna baru'],
          [['Tengok dulu', 'Daftar kosong, sambutan, verifikasi'], ['Terjaga sendiri', 'Halaman masuk, beranda'], ['Bisa menunggu', 'Pengaturan lanjutan'], ['Awas berlebihan', 'Laporan rinci yang kamu sukai']], 0) +
        p('Kotak kanan bawah layak dicurigai. Di sanalah jam kerja sering habis untuk merapikan hal yang sudah cukup baik, karena letaknya selalu di depan mata.') },
      { id: 'domain-lain', title: 'Hal yang sama di rumah makan', body:
        p('Pemilik rumah makan setiap hari masuk lewat pintu dapur. Ia hafal letak kompor, tahu lampu mana yang redup, dan segera membetulkan keran yang menetes. Suatu hari seorang tamu bertanya apakah tempatnya buka, karena papan di depan tertutup daun dan lampunya mati.',
          'Tidak ada yang malas di rumah makan itu. Pemiliknya merawat jalur yang ia lewati. Obatnya pun sederhana: sesekali masuk lewat pintu depan, pada jam ketika tamu datang.') },
      { id: 'batas', title: 'Kapan prinsip ini melemah', body:
        p('Menit pertama tidak selalu menjadi prioritas utama. Pada alat kerja yang wajib dipakai, misalnya sistem absensi kantor, orang akan bertahan walaupun awalnya buruk. Di sana, kelancaran tugas yang diulang ratusan kali bisa lebih menentukan.',
          'Aplikasi yang manfaatnya baru terasa setelah lama dipakai juga butuh keseimbangan. Sambutan yang indah tidak akan menolong kalau halaman setelahnya mengecewakan. Prinsip ini hanya mengingatkan bahwa rasa rapi yang kamu miliki berasal dari jalur yang kamu lewati sendiri.',
          'Untuk memulai, cukup pilih satu layar yang hanya muncul sekali bagi setiap akun, lalu buka hari ini. Kalau kamu lupa bagaimana cara memunculkannya, itu sudah menjawab seberapa lama ia ditinggalkan.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w03-04-kalau-bingung-pasti-bertanya',
    title: 'Mitos: Pengguna yang Bingung Pasti Bertanya',
    excerpt: 'Kotak masuk yang sepi sering dibaca sebagai tanda aplikasi sudah jelas. Padahal bertanya itu mahal, dan banyak orang memilih pergi tanpa suara.',
    tags: ['Riset pengguna', 'Dukungan pelanggan'],
    lead: 'Tidak ada keluhan sejak rilis. Sebelum merayakannya, coba hitung berapa langkah yang harus ditempuh seseorang untuk mengeluh kepadamu.',
    sections: [
      { id: 'masuk-akal', title: 'Kenapa mitos ini terasa wajar', body:
        p('Kamu sendiri mungkin orang yang bertanya. Kalau pustaka kode tidak berjalan, kamu membuka dokumentasi, mencari di forum, lalu menulis laporan. Di lingkunganmu, bertanya adalah bagian dari pekerjaan, dan orang yang bertanya dianggap serius.',
          'Lalu ada bukti yang tampaknya mendukung. Setiap minggu beberapa pertanyaan memang masuk. Karena ada yang bertanya, mudah menyimpulkan bahwa yang lain tidak punya pertanyaan.',
          'Kesimpulan itu melompat terlalu jauh. Kotak masuk hanya berisi orang yang bingung, ' + b('dan') + ' cukup peduli, ' + b('dan') + ' menemukan alamatmu, ' + b('dan') + ' merasa pantas bertanya. Sisanya tidak meninggalkan jejak di sana.') },
      { id: 'ongkos', title: 'Ongkos bertanya dari sisi pengguna', body:
        p('Ambil contoh aplikasi perpustakaan kota. Seorang anggota ingin memperpanjang pinjaman, tetapi halaman “Pinjaman Saya” tampak kosong karena kartunya belum ditautkan. Untuk bertanya, ia harus menemukan menu bantuan, menulis pesan, menjelaskan sesuatu yang ia sendiri tidak tahu namanya, lalu menunggu balasan.',
          'Pilihan lainnya jauh lebih murah. Ia bisa datang ke perpustakaan besok, atau membayar denda, atau berhenti meminjam.') +
        iceberg('Satu pesan bantuan', 'Bagian bawah tidak pernah masuk ke laporan mingguan, karena memang tidak ada yang mencatatnya.', '“Kok pinjaman saya tidak muncul?”',
          'Orang yang mengira kartunya mati', 'Orang yang malu bertanya', 'Orang yang tidak menemukan menu bantuan', 'Orang yang langsung datang ke loket', 'Orang yang sudah menghapus aplikasinya') +
        p('Ada juga ongkos yang tidak terlihat, yaitu harga diri. Bertanya “kenapa kosong?” terasa seperti mengaku tidak bisa. Orang yang sudah menganggap dirinya kurang paham teknologi akan menghindarinya.') },
      { id: 'kerugian', title: 'Apa yang hilang kalau kamu percaya', body:
        p('Kerugian pertama adalah arah. Kamu memperbaiki hal yang dikeluhkan oleh orang yang bertahan cukup lama untuk mengeluh. Biasanya itu pengguna mahir yang meminta fitur lanjutan. Masalah di pintu masuk tidak punya juru bicara, karena korbannya sudah pergi.',
          'Kerugian kedua adalah rasa aman yang keliru. Angka pendaftaran naik, keluhan sedikit, jadi semuanya terlihat baik. Baru beberapa bulan kemudian ada yang bertanya kenapa banyak akun tidak pernah dipakai lagi.') +
        vs('Membaca kesunyian', 'Bacaan mitos', 'Bacaan yang lebih hati-hati',
          ['Tidak ada keluhan', 'Belum ada kabar'],
          ['Satu orang bertanya', 'Mungkin ada beberapa yang diam'],
          ['Akun tidak aktif lagi', 'Perlu dilihat berhentinya di mana'],
          ['Pengguna mahir puas', 'Suara pengguna baru belum terdengar']) },
      { id: 'ganti', title: 'Yang lebih berguna untuk dipercaya', body:
        p('Anggap pertanyaan sebagai contoh kecil, dan anggap diam sebagai data yang belum diambil. Dari situ, ada beberapa cara mendengar tanpa menunggu:') +
        ol(b('Cari tempat orang berhenti.') + ' Berapa akun yang mendaftar lalu tidak pernah membuat pinjaman, barang, atau pesanan pertama? Angka ini kasar, tetapi menunjuk ke suatu titik.',
          b('Tanyai orang di garis depan.') + ' Petugas loket, kasir, dan tim bantuan mendengar kebingungan yang tidak pernah ditulis.',
          b('Duduk di samping satu pemakai baru.') + ' Minta ia melakukan satu tugas sambil menyebut apa yang ia pikirkan. Jangan bantu dulu.',
          b('Turunkan ongkos bertanya.') + ' Letakkan “Ada yang tidak jelas?” di layar tempat orang sering macet, dengan pilihan yang tinggal ditekan.') +
        p('Kalau kamu mencatat perilaku di aplikasi, jelaskan hal itu kepada pengguna dan ambil secukupnya. Mengetahui bahwa langkah pertama tidak selesai sudah memadai. Kamu tidak perlu merekam semua gerakannya.') },
      { id: 'benar', title: 'Saat orang memang bertanya', body:
        p('Mitos ini mendekati benar di beberapa tempat. Kalau taruhannya besar, orang akan mengejar jawaban: gaji belum masuk, tiket pesawat tidak terbit, hasil laboratorium tidak bisa dibuka. Alat internal yang pembuatnya duduk di meja sebelah juga ramai pertanyaan, karena ongkosnya hanya menoleh.',
          'Tim yang aktif menyapa pemakainya pun mendapat lebih banyak suara. Bedanya, mereka membuat bertanya menjadi mudah lebih dulu.',
          'Jadi sebelum memakai sepinya keluhan sebagai bukti, tanyakan dua hal: seberapa besar kerugian pengguna kalau ia diam, dan seberapa dekat ia dengan orang yang bisa menjawab. Kalau kerugiannya kecil dan jaraknya jauh, kesunyian itu hampir tidak memberi tahu apa-apa.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w03-05-uji-lima-menit-pertama',
    title: 'Uji Lima Menit Pertama, Mulai dari Pasang Ulang',
    excerpt: 'Hapus aplikasimu, pasang lagi, dan berjalanlah seperti orang yang baru datang. Lima menit, beberapa tangkapan layar, dan satu pertanyaan untuk timmu.',
    tags: ['Pengujian', 'Pengguna baru'],
    lead: 'Alat yang kamu butuhkan hanya ponsel, penunjuk waktu, dan kesediaan untuk berhenti menekan tombol yang letaknya sudah kamu hafal.',
    sections: [
      { id: 'siap', title: 'Persiapan yang membuat hasilnya jujur', body:
        p('Uji ini mengikuti satu jalur, dari ikon aplikasi sampai manfaat pertama. Supaya hasilnya berguna, singkirkan dulu jejak yang membuatmu terlihat seperti pengguna lama. Hapus aplikasinya, lalu pasang lagi. Untuk aplikasi web, pakai jendela penyamaran. Siapkan alamat surel atau nomor yang belum pernah terdaftar.',
          'Tentukan juga satu tujuan sebagai orang luar. Contohnya, kamu menguji aplikasi pencatat kas arisan, dan tujuanmu adalah “mencatat iuran pertama bulan ini”. Tujuan membuatmu berjalan seperti orang yang punya keperluan. Tanpa itu kamu akan berkeliling seperti pemilik rumah yang memeriksa perabotan.',
          'Pasang penunjuk waktu lima menit. Batas ini hanya contoh yang mudah diingat, tetapi berguna karena memaksamu merasakan ketidaksabaran.') },
      { id: 'langkah', title: 'Lima langkahnya', body:
        ol(b('Buka dan daftar.') + ' Catat setiap permintaan data yang alasannya tidak dijelaskan.',
          b('Tekan yang paling menonjol.') + ' Ikuti matamu. Kalau kamu tergoda mencari menu yang sudah kamu tahu, berhenti dan catat bahwa layarnya tidak mengarahkan.',
          b('Kunjungi setiap menu utama tanpa mengisi apa pun.') + ' Lihat apa yang ia katakan kepada orang yang belum punya data.',
          b('Ambil gambar setiap kali layarnya diam.') + ' Diam berarti tidak ada kalimat atau tombol yang memberi tahu langkah berikutnya.',
          b('Coba capai tujuanmu.') + ' Saat waktunya habis, tulis di mana kamu berada.') +
        p('Jangan memperbaiki apa pun di tengah jalan. Begitu kamu membuka editor, kamu kembali menjadi pembuat aplikasi dan sudut pandang orang barunya hilang.') },
      { id: 'contoh', title: 'Satu putaran penuh', body:
        p('Beginilah catatan untuk aplikasi kas arisan tadi, dengan waktu sebagai contoh.') +
        story('Lima menit di aplikasi kas arisan', 'Tujuannya mencatat iuran pertama. Tujuan itu belum tercapai ketika waktu habis.',
          { at: '0.00', title: 'Mendaftar', text: 'Diminta tanggal lahir tanpa alasan. Diisi saja.', tag: 'catat' },
          { at: '1.10', title: 'Beranda', text: 'Tertulis “Saldo Rp0”. Tidak ada tombol di sekitarnya.', tag: 'gambar 1', mood: 'down' },
          { at: '1.50', title: 'Menu Anggota', text: 'Putih, dengan ikon orang di pojok atas.', tag: 'gambar 2', mood: 'down' },
          { at: '2.40', title: 'Menu Iuran', text: '“Pilih anggota”, tetapi pilihannya kosong.', tag: 'gambar 3', mood: 'down' },
          { at: '4.20', title: 'Ikon orang ditekan', text: 'Formulir anggota terbuka. Ditemukan karena iseng.' },
          { at: '5.00', title: 'Waktu habis', text: 'Satu anggota tersimpan, iuran belum tercatat.' }) +
        p('Temuan paling penting ada pada menit 2.40. Menu Iuran membutuhkan anggota, dan tidak mengatakannya. Dari dekat, ini terlihat seperti masalah satu halaman. Setelah melihat jalurnya, kamu tahu urutannya yang belum dijelaskan: anggota dulu, baru iuran.') },
      { id: 'kirim', title: 'Ubah gambar menjadi percakapan', body:
        p('Kirim setiap gambar ke tim bersama satu pertanyaan yang sama. Hindari menulis pendapatmu lebih dulu, karena orang akan menyetujuinya.') +
        quote('“Ini layar yang muncul setelah mendaftar. Kalau kamu orang baru dan ingin mencatat iuran, kamu akan menekan apa?”') +
        p('Perhatikan kecepatan dan keragaman jawabannya. Kalau tiga orang menunjuk tombol yang sama dalam beberapa detik, layarnya cukup jelas. Kalau jawabannya berbeda, atau ada yang balik bertanya, layar itu butuh kalimat.',
          'Ajak minimal satu orang yang tidak ikut membuat fiturnya. Rekan yang menulis kodenya akan menjawab dari ingatan.') },
      { id: 'urut', title: 'Pilih yang diperbaiki dulu', body:
        table(['Temuan', 'Akibatnya', 'Urutan'],
          ['Menu Iuran buntu', 'Tujuan utama tidak tercapai', 'Pertama'],
          ['Beranda tanpa arahan', 'Orang berputar-putar', 'Kedua'],
          ['Menu Anggota putih', 'Bisa selesai karena iseng', 'Ketiga'],
          ['Tanggal lahir tanpa alasan', 'Rasa curiga', 'Hapus kalau tidak dipakai']) +
        p('Dahulukan yang memutus jalan menuju tujuan. Tampilan yang kurang rapi boleh menunggu selama orang masih bisa lewat.') },
      { id: 'ulang', title: 'Simpan sebagai kebiasaan ringan', body:
        checks('Bawa daftar ini saat menguji',
          'Aplikasi dipasang ulang atau dibuka di jendela penyamaran',
          'Akun benar-benar baru, tanpa data bawaan',
          'Satu tujuan orang luar sudah ditulis',
          'Setiap layar yang diam sudah difoto',
          'Tim menjawab sebelum mendengar pendapatku',
          'Satu perbaikan dipilih dan punya pemilik') +
        p('Ulangi setiap kali jalur pendaftaran, beranda, atau menu utama berubah. Ingat juga batasnya: kamu tetap orang dalam yang sedang berpura-pura. Uji ini menemukan kebuntuan yang kasatmata. Untuk kebingungan yang lebih halus, seperti istilah yang tidak dipahami, kamu tetap perlu melihat orang lain memakainya.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w03-06-aplikasi-yang-kamu-tinggalkan',
    title: 'Ingat Aplikasi yang Kamu Tinggalkan di Menit Pertama',
    excerpt: 'Pengalamanmu sebagai pengguna yang menyerah adalah bahan riset gratis. Telusuri satu kejadian, lalu cocokkan dengan pintu masuk aplikasimu sendiri.',
    tags: ['Refleksi', 'Pengguna baru'],
    lead: 'Mungkin ikonnya sudah lama hilang dari ponselmu. Kamu tidak menulis ulasan, tidak mengirim keluhan, dan pembuatnya tidak pernah tahu apa yang terjadi.',
    sections: [
      { id: 'pilih', title: 'Panggil kembali satu kejadian', body:
        p('Pikirkan satu aplikasi yang kamu pasang, buka sebentar, lalu tinggalkan. Aplikasi olahraga yang meminta target berat badan sebelum menyapa. Aplikasi tiket yang memaksa mendaftar padahal kamu hanya ingin melihat jadwal. Aplikasi catatan yang terbuka dengan halaman kosong dan dua belas ikon.',
          'Tulis satu saja, tanpa perlu menyebut namanya. Gambarkan layar terakhir yang kamu lihat: apa yang ada di sana dan apa yang tidak ada. Kalau ingatanmu samar, tulis perasaannya. “Rasanya seperti masuk ke kantor yang tidak ada resepsionisnya” sudah cukup.',
          'Kerjakan sambil memegang pulpen atau membuka catatan. Pertanyaan di bawah ini lebih berguna kalau jawabannya tertulis, karena nanti akan kamu bandingkan.') },
      { id: 'layar', title: 'Apa yang membuatmu berhenti?', body:
        p('Layar yang membuat orang menyerah umumnya jatuh ke salah satu dari beberapa bentuk. Cari yang paling mirip dengan kejadianmu.') +
        table(['Yang kamu lihat', 'Yang kurang', 'Kalau kamu yang membuatnya'],
          ['Halaman kosong', 'Langkah pertama', 'Beri satu kalimat dan satu tombol'],
          ['Terlalu banyak tombol', 'Urutan kepentingan', 'Tonjolkan satu tindakan saja'],
          ['Formulir panjang', 'Alasan untuk mengisi', 'Tunda pertanyaan yang belum perlu'],
          ['Wajib mendaftar dulu', 'Bukti bahwa ini berguna', 'Tunjukkan isi sebelum meminta data'],
          ['Tur berlapis-lapis', 'Kesempatan mencoba', 'Jelaskan saat dibutuhkan']) +
        p('Kalau kejadianmu cocok dengan dua baris sekaligus, tandai yang muncul lebih dulu. Biasanya itulah yang menguras kesabaran, sedangkan yang kedua hanya menjadi alasan untuk benar-benar pergi.') },
      { id: 'setelah', title: 'Apa yang kamu lakukan setelahnya?', body:
        p('Jawab dengan jujur. Apakah kamu mencari menu bantuan? Bertanya kepada teman? Mencoba lagi besok? Atau menekan tombol beranda dan langsung melupakannya?') +
        ul(b('Kalau kamu mencari bantuan,') + ' berarti kebutuhanmu cukup kuat. Tanyakan apakah pengguna aplikasimu punya dorongan sebesar itu pada hari pertama.',
          b('Kalau kamu bertanya kepada orang,') + ' perhatikan apa yang ia jelaskan. Kalimatnya sering lebih baik daripada teks di layar.',
          b('Kalau kamu pergi tanpa suara,') + ' kamu baru saja menemukan alasan kenapa aplikasimu sendiri mungkin terlihat bebas keluhan.',
          b('Kalau kamu menyalahkan diri sendiri,') + ' ingat rasanya. Orang lain mungkin sedang merasakan hal yang sama di layarmu.') },
      { id: 'kembali', title: 'Apa yang bisa membuatmu bertahan?', body:
        p('Sekarang bayangkan layar itu diubah sedikit, cukup untuk membuatmu bertahan satu menit lagi. Apa perubahannya? Tulis dalam satu kalimat yang konkret.',
          'Jawaban seperti “tampilannya lebih bagus” belum cukup membantu. Desak dirimu sampai mendapat sesuatu yang bisa dibuat: “Tunjukkan jadwal keretanya dulu, baru minta nomor ponsel” atau “Beri satu contoh catatan yang bisa langsung kuubah”.',
          'Sering kali perubahan yang kamu minta ternyata kecil. Kamu tidak menuntut aplikasi itu dibangun ulang. Kamu hanya ingin tahu harus ke mana, atau ingin dipercaya sebentar sebelum dimintai data.') },
      { id: 'balik', title: 'Sekarang lihat pintu masukmu sendiri', body:
        p('Letakkan catatanmu di samping aplikasi yang sedang kamu buat. Bacalah layar pertamanya dengan kacamata orang yang baru saja kesal pada aplikasi lain.') +
        vs('Memindahkan pengalaman ke pekerjaanmu', 'Dulu kamu merasa', 'Periksa di aplikasimu',
          ['Tidak tahu harus menekan apa', 'Adakah satu tindakan yang jelas?'],
          ['Ditanyai terlalu banyak', 'Data mana yang bisa diminta nanti?'],
          ['Dikira sudah paham', 'Istilah mana yang hanya dipakai tim?'],
          ['Tidak melihat gunanya', 'Kapan manfaat pertama terasa?']) +
        p('Hati-hati dengan satu hal. Kamu bukan wakil semua pengguna. Kesabaranmu, kebiasaanmu, dan ponselmu mungkin berbeda dari mereka. Pakai ingatan ini untuk menemukan pertanyaan yang tepat, lalu cari jawabannya dengan melihat orang yang benar-benar memakai aplikasimu.') },
      { id: 'langkah', title: 'Satu langkah untuk hari ini', body:
        p('Pilih satu baris dari perbandingan tadi yang jawabannya membuatmu ragu. Tulis perbaikannya dalam satu kalimat, lalu tunjukkan kepada satu rekan sambil menceritakan aplikasi yang dulu kamu tinggalkan.',
          'Cerita itu akan bekerja lebih baik daripada argumen tentang kenyamanan pengguna. Hampir setiap orang punya kejadian serupa, dan setelah mengingatnya mereka lebih mudah melihat layar sendiri dari luar.',
          'Simpan catatanmu. Saat berikutnya kamu menghapus sebuah aplikasi di menit pertama, luangkan beberapa detik untuk menambahkan satu baris: layar apa yang terakhir terlihat, dan apa yang kamu cari waktu itu.') },
    ],
  },
];
