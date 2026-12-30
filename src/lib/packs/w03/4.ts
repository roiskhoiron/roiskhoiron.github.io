import { p, ul, ol, b, quote, table, checks, story, chat, iceberg, screens, dots, fig, row, node, arr, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w03-19-masuk-lewat-pintu-pengguna-baru',
    title: 'Masuk Lagi ke Aplikasimu Lewat Pintu Pengguna Baru',
    excerpt: 'Kamu membuka aplikasimu setiap hari, tetapi selalu dari akun yang sudah penuh. Coba daftar ulang tanpa data, dan lihat berapa menu yang tiba-tiba diam.',
    tags: ['Pengujian', 'Pengguna baru'],
    lead: 'Ada satu bagian aplikasi yang hampir tidak pernah dilihat pembuatnya, padahal dilewati setiap pengguna. Letaknya tepat setelah tombol Daftar.',
    sections: [
      { id: 'kapan', title: 'Kapan terakhir kali kamu mendaftar?', body:
        p('Anggap kamu membuat aplikasi catatan servis untuk bengkel motor. Akun yang kamu pakai untuk bekerja sudah berumur berbulan-bulan. Isinya puluhan motor, ratusan nota, dan beberapa pelanggan bernama “tes”. Setiap pagi kamu membukanya, dan setiap layar menyambutmu dalam keadaan ramai.',
          'Sekarang ingat-ingat: kapan terakhir kali kamu menekan Daftar, mengisi nama bengkel, lalu masuk ke aplikasi yang belum berisi apa-apa? Banyak pembuat aplikasi melakukannya sekali di awal proyek, ketika sebagian besar menu bahkan belum ada.',
          'Artinya, menu yang dibuat setelah itu belum pernah kamu lihat dalam keadaan kosong. Kamu tahu bahwa keadaan itu ada. Kamu hanya belum pernah berdiri di dalamnya.') },
      { id: 'jalan', title: 'Jalan-jalan dengan akun baru', body:
        p('Coba buat akun baru dan berlakukan satu aturan: ' + b('pengetahuanmu sebagai pembuat tidak boleh dipakai.') + ' Kalau layar tidak memberi tahu, kamu dianggap tidak tahu. Lalu buka menunya satu per satu.') +
        screens('Empat menu dalam akun bengkel baru', 'Contoh hasil jalan-jalan. Tidak ada yang rusak, dan tidak ada yang membantu.',
          { name: 'Motor', state: 'empty', text: '(putih)' },
          { name: 'Nota', state: 'empty', text: '(putih)' },
          { name: 'Laporan', state: 'empty', text: 'Rp0 Rp0 Rp0' },
          { name: 'Pelanggan', state: 'empty', text: '(putih, tanpa tombol)' }) +
        p('Menu Laporan menarik diperhatikan. Ia tidak putih, malah penuh angka. Namun tiga buah “Rp0” berjejer membuat orang bertanya apakah hitungannya macet. Layar yang terisi angka nol bisa sama bisunya dengan layar putih.',
          'Menu Pelanggan lebih parah: tombol tambahnya tidak ada. Mungkin pelanggan memang tercipta otomatis saat motor pertama didaftarkan. Aturannya masuk akal, tetapi hanya kamu yang mengetahuinya.') },
      { id: 'tertutup', title: 'Datamu sendiri yang menutupinya', body:
        p('Hal yang mengganggu dari percobaan ini adalah lamanya masalah itu bertahan. Kamu melewati layar yang sama hampir setiap hari. Rekanmu juga. Tidak ada yang melapor, karena bagi kalian semua layarnya baik-baik saja.',
          'Penyebabnya sederhana. Lubang di lantai tidak kelihatan selama ada karpet di atasnya, dan data uji adalah karpet yang sangat tebal. Begitu satu baris saja muncul di daftar, pertanyaan “dari mana aku mulai?” langsung hilang, sebab bentuk layarnya sudah menjelaskan diri.') +
        quote('Pengguna baru tidak membawa karpet. Mereka datang dengan tangan kosong dan langsung menginjak lantainya.') },
      { id: 'buntu', title: 'Catat setiap kebuntuan', body:
        p('Selama berjalan, tahan keinginan untuk langsung memperbaiki. Kamu akan kehilangan sudut pandang orang baru begitu editor terbuka. Yang kamu butuhkan sekarang hanya catatan pendek.') +
        table(['Yang kamu rasakan', 'Yang mungkin kurang'],
          ['Aku menunggu, tetapi tidak terjadi apa-apa', 'Tanda bahwa proses sudah selesai'],
          ['Aku tidak tahu menu ini untuk apa', 'Satu kalimat tentang gunanya'],
          ['Aku mau menambah, tombolnya di mana?', 'Tombol di tengah layar, dekat kalimatnya'],
          ['Aku diminta mengisi hal lain dulu', 'Tautan ke tempat pengisian itu']) +
        p('Baris terakhir sering muncul di aplikasi yang datanya saling bergantung. Nota butuh motor, motor butuh pemilik. Kalau pengguna membuka Nota lebih dulu, layar perlu mengantarnya ke langkah yang benar. Membiarkannya menebak urutan sama saja dengan menutup pintu.') +
        p('Tulis juga apa yang kamu harapkan muncul. “Aku kira ada tombol di tengah” lebih berguna untuk perbaikan daripada “layarnya kosong”, karena harapan itu sudah setengah rancangan. Satu kalimat per kebuntuan sudah cukup, asalkan ditulis saat itu juga.') },
      { id: 'urut', title: 'Pilih yang dilewati paling awal', body:
        p('Daftar kebuntuan bisa panjang, dan kamu tidak perlu membereskan semuanya sekaligus. Urutkan berdasarkan posisinya di perjalanan orang baru. Layar yang dibuka tepat setelah pendaftaran memengaruhi semua orang. Layar yang baru dibuka setelah sebulan hanya dilihat oleh mereka yang bertahan.',
          'Untuk bengkel tadi, menu Motor hampir pasti berada di urutan pertama. Tanpa motor, tidak ada nota. Tanpa nota, laporan memang wajar nol. Membereskan satu layar di hulu bisa membuat dua layar di hilir ikut terisi dengan sendirinya.') },
      { id: 'batas', title: 'Yang tidak bisa dilihat akun kosong', body:
        p('Akun baru membuatmu melihat layarnya, tetapi tidak mengubahmu menjadi orang baru. Kamu tetap tahu istilahnya, tetap paham pola aplikasi, dan tetap sabar karena sedang bekerja. Kebuntuan yang kamu temukan hampir pasti nyata, sementara kebuntuan yang tidak kamu temukan belum tentu tidak ada.',
          'Jadi anggap ini saringan pertama. Setelah lubang yang jelas ditutup, ajak satu orang dari luar tim untuk mencoba akun kosong yang sama sambil kamu diam memperhatikan. Tanganmu akan gatal ingin menunjuk tombol. Setiap kali itu terjadi, catat: di situlah layar masih meminjam mulutmu.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w03-20-pura-pura-tidak-tahu-sulit',
    title: 'Mencari Tombol yang Kamu Yakin Pernah Kamu Buat',
    excerpt: 'Kamu masuk dengan akun baru dan mencari tombol tambah yang rasanya pasti ada. Kenali momen ini, dan isi sepuluh menit pertamanya sebelum ingatanmu ikut campur.',
    tags: ['Pengujian', 'Kebiasaan kerja'],
    lead: 'Kamu yang menulis kodenya. Kamu ingat bentuk tombolnya. Sudah semenit kamu mencarinya di layar, dan ia tidak ada di mana pun.',
    sections: [
      { id: 'layar', title: 'Semenit yang canggung', body:
        p('Aplikasinya untuk absensi sekolah. Kamu mendaftar sebagai wali kelas baru, lalu membuka menu Siswa. Kosong. Tidak masalah, kamu tinggal menambah siswa. Kamu melihat pojok kanan atas, lalu pojok kanan bawah, lalu menggulir layar yang tidak bisa digulir.') +
        chat('Percakapan di dalam kepalamu', 'Suara kiri mengingat kode. Suara kanan hanya melihat layar.',
          { who: 'Si pembuat', text: 'Tombolnya pasti ada. Aku yang membuatnya.' },
          { who: 'Si pengguna baru', text: 'Aku tidak melihat apa-apa.', me: true },
          { who: 'Si pembuat', text: 'Oh, munculnya setelah kelas dibuat dulu.' },
          { who: 'Si pengguna baru', text: 'Di mana itu tertulis?', me: true }) +
        p('Pertanyaan terakhir itulah hasil berharga dari percobaanmu. Sayangnya ia mudah tenggelam, karena begitu si pembuat ingat aturannya, rasa bingungmu langsung lenyap.') },
      { id: 'terjadi', title: 'Dua orang berebut satu layar', body:
        p('Saat menguji aplikasi sendiri, kamu memegang dua peran yang saling mengganggu. Peran pertama tahu cara kerja sistem. Peran kedua seharusnya tidak tahu apa-apa. Yang pertama bergerak lebih cepat, lebih yakin, dan selalu ingin menolong.',
          'Bentuk pertolongannya halus. Jarimu langsung menuju menu Kelas tanpa bertanya. Kamu memaklumi layar putih karena tahu datanya memang belum ada. Kamu bahkan bisa menyelesaikan seluruh pendaftaran tanpa membaca satu kalimat pun di layar, lalu menyimpulkan bahwa alurnya lancar.',
          'Alurnya memang lancar, untuk orang yang menulisnya.') +
        p('Ada cara cepat untuk mengetahui siapa yang sedang memegang kendali. Setelah setiap ketukan, tanyakan: apa yang membuatku menekan bagian ini? Kalau jawabannya menunjuk tulisan atau bentuk di layar, si pengguna baru yang bekerja. Kalau jawabannya “memang di situ tempatnya”, si pembuat sudah menyalip.') },
      { id: 'tanda', title: 'Tanda si pembuat sedang mengambil alih', body:
        ul('Kamu menekan sesuatu sebelum membaca tulisannya.',
          'Kamu berkata “oh iya” lalu pindah menu. Kata itu berarti jawabannya datang dari ingatan.',
          'Kamu membuka kode untuk mencari tahu kenapa layarnya begitu.',
          'Kamu mengisi data contoh supaya “kelihatan bentuknya”.') +
        p('Tanda keempat paling sering merusak percobaan. Satu siswa bernama “tes” sudah cukup untuk mengubah layar kosong menjadi layar terisi, dan pengalaman yang ingin kamu lihat hilang sebelum sempat dicatat.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Mulailah merekam layar HP sebelum mendaftar. Rekaman menjaga ingatanmu dari kebiasaan merapikan cerita.') +
        story('Pembagian sepuluh menit', 'Angkanya contoh. Yang perlu dijaga adalah tidak memperbaiki apa pun di tengah jalan.',
          { at: 'Menit 0–2', title: 'Daftar sambil bersuara', text: 'Ucapkan apa yang kamu baca. Yang tidak tertulis tidak boleh diucapkan.' },
          { at: 'Menit 2–6', title: 'Kejar satu tujuan', text: 'Misalnya mencatat absensi hari ini. Jangan berkeliling tanpa arah.' },
          { at: 'Saat buntu', title: 'Berhenti sepuluh detik', text: 'Tulis kalimat pertama yang muncul: “aku menunggu”, “aku cari tombol”.', tag: 'emasnya di sini', mood: 'down' },
          { at: 'Menit 6–8', title: 'Baru buka ingatan', text: 'Catat pengetahuan apa yang kamu pinjam untuk keluar dari kebuntuan.' },
          { at: 'Menit 8–10', title: 'Beri judul tiap temuan', text: 'Satu kebuntuan, satu baris, satu tangkapan layar.', mood: 'up' }) +
        p('Untuk aplikasi absensi tadi, catatannya bisa sependek ini: “Menu Siswa kosong. Ternyata harus membuat kelas dulu. Layar tidak menyebutnya.” Kalimat kedua adalah pengetahuan pinjaman, dan besar kemungkinan kalimat itu jugalah yang perlu dipasang di layar.') },
      { id: 'tidak-ada', title: 'Kalau tombolnya ternyata memang tidak ada', body:
        p('Kadang ujung pencariannya lebih mengejutkan. Tombol itu digambar menyatu dengan baris data, jadi tanpa data ia ikut hilang. Contohnya tombol yang menempel di bagian atas daftar, dan bagian atas itu ikut tidak tampil saat daftarnya nol.',
          'Temuan seperti ini jangan dianggap sekadar soal tampilan. Bagi pengguna baru, fiturnya benar-benar tidak bisa dipakai. Naikkan prioritasnya setara dengan bug yang menghalangi pekerjaan, lalu cari pola serupa di menu lain yang memakai komponen daftar yang sama.') +
        p('Tuliskan laporannya dari sisi pemakai. “Tombol tambah tidak dirender ketika daftar kosong” benar, tetapi mudah ditunda. “Wali kelas baru tidak bisa memasukkan siswa pertamanya” menjelaskan kenapa ini harus dikerjakan sekarang.') },
      { id: 'jeda', title: 'Pinjam mata yang masih segar', body:
        p('Ada titik ketika pura-pura tidak tahu sudah tidak mempan. Setelah tiga kali mendaftar dalam sehari, kamu hafal semuanya lagi. Berhentilah di situ, dan mintalah rekan dari bagian lain untuk mendaftar sambil bersuara.',
          'Beri ia tujuan, jangan beri petunjuk. “Tolong catat absensi untuk satu kelas” sudah cukup. Kalau ia bertanya “ini tekan apa?”, jawab dengan “menurutmu apa?” lalu tulis tebakannya. Tebakan itu akan mengajarimu di mana orang mengharapkan tombol tersebut berada.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w03-21-akun-uji-lama-membuatmu-buta',
    title: 'Akun Uji yang Penuh Membuatmu Berhenti Melihat',
    excerpt: 'Data yang menumpuk di akun uji membuat setiap layar tampak hidup. Pahami kenapa itu menutupi masalah, di mana prinsipnya berlaku, dan kapan ia tidak cukup.',
    tags: ['Pengujian', 'Data uji'],
    lead: 'Alat ukur yang selalu menunjukkan hasil bagus patut dicurigai. Akun uji yang sudah berumur bulanan termasuk alat ukur semacam itu.',
    sections: [
      { id: 'prinsip', title: 'Kamu menguji pasangan, bukan layarnya saja', body:
        p('Ketika kamu membuka sebuah layar dan berkata “bagus”, sebenarnya kamu sedang menilai dua hal sekaligus: kode yang menggambar layar, dan data yang sedang digambar. Penilaianmu hanya berlaku untuk pasangan itu.',
          'Prinsipnya: ' + b('hasil uji sebuah layar tidak pernah lebih luas daripada data yang dipakai untuk mengujinya.') + ' Layar daftar pasien klinik yang tampak rapi dengan dua puluh nama belum memberi tahu apa pun soal nol nama, satu nama, atau nama sepanjang tiga baris.') +
        iceberg('Kesimpulan “layarnya sudah beres”', 'Yang terlihat hanya satu keadaan data. Sisanya masih berupa dugaan.', 'Daftar pasien rapi di akun uji',
          'Klinik baru, belum ada pasien', 'Baru satu pasien terdaftar', 'Nama pasien sangat panjang', 'Nomor telepon tidak diisi') },
      { id: 'kenapa', title: 'Kenapa akunnya selalu ikut penuh', body:
        p('Tidak ada yang merencanakan akun uji menjadi penuh. Ia bertambah sebagai sisa pekerjaan. Kamu menguji tombol simpan, tersisa satu pasien. Kamu menguji pencarian, tersisa sepuluh. Tidak ada alasan untuk menghapusnya, malah data itu berguna untuk fitur berikutnya.',
          'Dan memang enak bekerja dengan akun seperti itu. Layar terlihat seperti di gambar rancangan, demo berjalan mulus, dan kamu tidak perlu mengisi ulang apa pun setiap pagi. Kenyamanan itulah yang membuatnya jarang dipertanyakan.',
          'Sementara itu, kepekaanmu menurun. Mata terbiasa melewati hal yang tidak berubah. Setelah berminggu-minggu melihat layar yang sama, kamu berhenti membaca labelnya dan hanya mencari tempat menekan.') },
      { id: 'sembunyi', title: 'Apa saja yang disembunyikannya', body:
        table(['Yang tidak tampak', 'Karena akunmu'],
          ['Layar tanpa petunjuk mulai', 'Sudah punya isi'],
          ['Pengaturan awal yang wajib diisi', 'Sudah diisi sejak lama'],
          ['Izin kamera atau lokasi yang ditolak', 'Sudah pernah diizinkan'],
          ['Grafik dengan satu titik saja', 'Punya riwayat panjang'],
          ['Urutan langkah yang membingungkan', 'Tidak perlu diulang']) +
        p('Baris kedua sering luput. Klinik baru mungkin harus mengisi jam praktik sebelum bisa membuat jadwal. Akunmu sudah melewati syarat itu entah kapan, sehingga kalau pesannya tidak jelas, kamu tidak akan menemukannya lewat pemakaian biasa.') +
        p('Baris ketiga punya sifat serupa. Izin yang sudah kamu berikan sejak lama tidak akan ditanyakan lagi, jadi kamu tidak pernah tahu bagaimana aplikasi bersikap kepada orang yang menekan “Tolak”. Akun kosong di perangkat lama pun tidak memperlihatkannya, karena izin melekat pada perangkat.') },
      { id: 'lain', title: 'Gejala yang sama di luar aplikasi', body:
        p('Penghuni lama sebuah rumah hafal letak sakelar di balik lemari. Tamu meraba-raba dinding. Pegawai rumah sakit tahu bahwa poli mata ada di belakang kantin, sehingga papan arah yang rusak tidak pernah mengganggunya.',
          'Penulis resep mengalaminya juga. Baginya “tumis sampai harum” sudah jelas. Orang yang baru pertama kali menumis ingin tahu berapa lama, dan seperti apa warnanya. Dalam ketiga contoh ini orang yang paling berhak memperbaiki justru paling sedikit merasakan masalahnya.',
          'Jadi kebutaan ini tidak menandakan kemalasan. Ia akibat wajar dari menjadi terbiasa, dan karena wajar, niat baik saja tidak cukup untuk melawannya. Kamu butuh keadaan yang memaksamu melihat ulang.') },
      { id: 'pakai', title: 'Simpan satu akun yang tetap kosong', body:
        p('Cara termurah adalah memelihara akun yang sengaja tidak pernah diisi. Letakkan di profil peramban terpisah atau HP cadangan, supaya kamu bisa membukanya dalam hitungan detik. Kalau membukanya merepotkan, akun itu akan dilupakan.',
          'Setiap layar baru dibuka di sana lebih dulu, sebelum di akun kerja. Urutan ini penting. Sekali kamu melihat versi ramainya, versi kosong akan terasa sebagai sisa pekerjaan. Kalau yang kosong dilihat dulu, ia menjadi titik berangkat.') },
      { id: 'batas', title: 'Di mana prinsip ini tidak cukup', body:
        p('Akun kosong bukan pengganti akun penuh. Daftar yang lambat, halaman yang harus dibagi, dan total yang melebar keluar kotak hanya muncul ketika datanya banyak. Kalau semua orang pindah ke akun kosong, tim akan buta ke arah sebaliknya.',
          'Prinsip ini juga lemah untuk aplikasi yang tidak pernah dimulai dari nol. Kasir di sebuah kantor cabang, misalnya, bisa langsung masuk ke sistem berisi ribuan data milik kantor. Bagi mereka “pengguna baru” berarti orang baru di tengah data lama, dan yang perlu diuji adalah apakah ia bisa menemukan satu hal di antara keramaian itu.',
          'Pertanyaan yang berlaku di kedua kasus tetap sama: data seperti apa yang belum pernah kulihat di layar ini?') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w03-22-akun-kosong-kasus-pinggiran',
    title: 'Mitos: Akun Kosong Itu Kasus Pinggiran',
    excerpt: 'Dari meja tim, akun tanpa data terasa langka. Dari sisi pengguna, semua orang berangkat dari sana. Begini cara menghitung ulang mana yang layak disebut pinggiran.',
    tags: ['Prioritas', 'Pengguna baru'],
    lead: '“Itu cuma sebentar, nanti juga terisi.” Kalimatnya benar. Kesimpulan yang biasanya menyusul setelahnya yang perlu diperiksa.',
    sections: [
      { id: 'masuk-akal', title: 'Kenapa anggapan ini terasa benar', body:
        p('Buka data aplikasi laundry yang sudah berjalan setahun. Kebanyakan akun aktif pasti punya pelanggan, nota, dan riwayat. Akun dengan nol nota tampak sedikit, dan sebagian di antaranya sudah lama tidak dibuka. Dilihat dari sana, layar kosong wajar masuk urutan belakang.',
          'Ditambah lagi, orang memang tidak lama berada di sana. Pemilik laundry yang rajin sudah punya nota pertama sebelum siang. Kenapa menghabiskan waktu untuk layar yang hanya hidup beberapa jam?') },
      { id: 'keliru', title: 'Salah hitungnya di mana', body:
        p('Hitungan tadi memotret siapa yang ada ' + b('sekarang') + '. Ia tidak menghitung siapa yang pernah lewat. Setiap akun yang kini penuh dulu melewati nol, dan setiap akun yang berhenti di nol juga melewatinya, lalu tidak kembali.') +
        fig('Semua orang lewat titik yang sama', 'Potret hari ini kebanyakan menampilkan kotak terakhir. Yang pergi di tengah tidak ikut terpotret.',
          row(node('Daftar', 'Semua orang'), arr(), node('Akun kosong', 'Semua orang', true), arr(), node('Data pertama', 'Yang menemukan caranya'), arr(), node('Akun penuh', 'Yang bertahan'))) +
        p('Kasus pinggiran seharusnya berarti keadaan yang dialami sedikit orang. Akun kosong dialami seluruh pengguna baru, masing-masing satu kali. Singkat dan jarang adalah dua hal yang berbeda, dan di kalimat “cuma sebentar” keduanya tertukar.') },
      { id: 'biaya', title: 'Yang kamu bayar kalau mempercayainya', body:
        ul(b('Kabar yang menyesatkan.') + ' Orang yang mendaftar lalu berhenti sering disimpulkan “belum butuh”. Bisa jadi ia butuh, hanya tidak menemukan jalan masuknya.',
          b('Pertanyaan yang sama berulang.') + ' Tim dukungan menjelaskan langkah pertama satu per satu, setiap ada pendaftar baru.',
          b('Promosi yang bocor.') + ' Semakin banyak orang diajak mendaftar, semakin banyak pula yang bertemu layar bisu.',
          b('Tambalan yang mahal.') + ' Tim lalu membuat video panduan atau tur sepuluh langkah untuk menjelaskan layar yang sebenarnya cukup diberi satu kalimat.') +
        p('Biaya pertama paling sulit dilihat karena menyamar sebagai pengetahuan. Tim merasa sudah belajar sesuatu tentang pasar, lalu mengubah harga atau menambah fitur. Padahal pemilik laundry itu hanya tidak tahu harus mencatat pelanggan dulu sebelum membuat nota pertamanya.') },
      { id: 'pintu', title: 'Lama tinggal tidak sama dengan penting', body:
        p('Pintu depan toko hanya dilewati beberapa detik. Rak di dalam dilihat jauh lebih lama. Tidak ada pemilik toko yang menyimpulkan bahwa pintu macet boleh dibiarkan karena orang cuma sebentar di sana.',
          'Yang membuat sebuah titik penting adalah akibatnya kalau gagal. Di layar yang ramai, gangguan kecil membuat orang mengeluh sambil terus memakai, karena data mereka sudah ada di dalam. Di layar kosong, orang belum menaruh apa pun. Menutup aplikasi tidak merugikan mereka sama sekali.') +
        quad('Menimbang sebuah keadaan', 'Lihat berapa orang yang lewat dan seberapa mudah mereka pergi, jangan hanya lamanya.', ['Sulit pergi', 'Mudah pergi'], ['Semua lewat', 'Sedikit lewat'],
          [['Daftar nota harian', 'Rapikan terus'], ['Akun baru, nol nota', 'Bereskan lebih dulu'], ['Ekspor arsip lama', 'Cukup berfungsi'], ['Tautan undangan basi', 'Beri pesan jelas']]) },
      { id: 'benar', title: 'Kapan akun kosong memang pinggiran', body:
        p('Anggapan itu kadang tepat. Sistem internal yang datanya sudah diisi sebelum orang pertama masuk nyaris tidak punya momen kosong. Aplikasi yang akunnya disiapkan petugas, lengkap dengan data awal, juga begitu. Di sana satu baris teks polos sudah memadai.',
          'Berlaku juga untuk menu yang jauh dari pintu masuk. Daftar “nota yang dibatalkan” akan kosong lama sekali di kebanyakan laundry, dan itu wajar. Ia tetap perlu kalimat penjelas, tetapi tidak perlu berebut waktu dengan layar pertama.',
          'Jadi sebelum memakai kata pinggiran, periksa dua hal: apakah orang baru melewatinya, dan apakah mereka bisa melanjutkan tanpa bantuan.') },
      { id: 'ganti', title: 'Kalimat pengganti untuk rapat berikutnya', body:
        p('Saat seseorang mengatakan “itu kan kasus pinggiran”, kamu tidak perlu berdebat soal istilah. Ajukan pertanyaan yang bisa dijawab bersama:') +
        quote('“Dari semua orang yang mendaftar, siapa yang tidak melewati layar ini?”') +
        p('Kalau jawabannya “tidak ada”, kalian baru saja sepakat tentang prioritasnya. Kalau jawabannya “hampir semua, karena datanya diisi petugas”, kalian juga sepakat, dan bisa beralih ke pekerjaan lain dengan tenang.') +
        p('Kalau masih ragu, bawa angka yang mudah didapat dari aplikasimu sendiri: berapa akun yang mendaftar bulan lalu, dan berapa di antaranya yang punya minimal satu nota. Selisihnya belum menjelaskan sebabnya, tetapi cukup untuk menghentikan kata “jarang” dan memulai pencarian yang lebih jujur.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w03-23-tiga-akun-uji-siap-pakai',
    title: 'Tiga Akun Uji: Kosong, Sedikit, dan Penuh',
    excerpt: 'Satu akun uji hanya memperlihatkan satu wajah aplikasi. Siapkan tiga akun dengan isi yang disengaja, lengkap dengan cara memakainya dan menjaganya tetap segar.',
    tags: ['Pengujian', 'Data uji'],
    lead: 'Menyiapkan tiga akun butuh satu sesi kerja singkat. Setelah itu, setiap layar baru bisa diperiksa dari tiga arah tanpa perlu mengarang data lagi.',
    sections: [
      { id: 'kenapa-tiga', title: 'Tugas masing-masing akun', body:
        p('Contoh kita adalah aplikasi pesanan untuk usaha katering. Tiga akun berikut punya tugas yang berbeda, jadi jangan disatukan.') +
        table(['Akun', 'Isinya', 'Masalah yang ditangkap'],
          ['Kosong', 'Baru mendaftar, tanpa data', 'Tidak ada petunjuk untuk mulai'],
          ['Sedikit', 'Satu atau dua data per menu', 'Tata letak janggal, kata jamak yang salah'],
          ['Penuh', 'Ratusan data, nama panjang, angka besar', 'Lambat, teks terpotong, total meluber']) +
        p('Akun tengah paling sering dianggap tidak perlu. Padahal grafik dengan satu titik, kartu tunggal yang melebar aneh, dan tombol “Lihat semua” untuk satu pesanan hanya kelihatan di sini.') },
      { id: 'siapkan', title: 'Langkah 1: buat dan beri nama yang jujur', body:
        ol('Daftarkan tiga akun lewat alur pendaftaran biasa. Jangan menyalin langsung ke database, karena pendaftarannya sendiri ikut diuji.',
          'Beri nama usaha yang menjelaskan tugasnya: “Katering Kosong”, “Katering Sedikit”, “Katering Penuh”.',
          'Simpan masuknya di tiga profil peramban atau tiga perangkat, supaya berpindah hanya butuh sekali tekan.',
          'Catat alamat akun dan cara masuknya di pengelola sandi tim. Pakai kata sandi khusus uji, dan jangan taruh di server produksi kalau aturan timmu melarangnya.') +
        p('Kalau aplikasimu punya beberapa peran, misalnya pemilik dan juru masak, mulai dari peran yang paling sering dipakai pendaftar baru. Tiga akun untuk setiap peran akan cepat menjadi beban.') +
        p('Catat pula siapa yang boleh mengubah isi setiap akun. Tanpa kesepakatan, akun “Sedikit” perlahan menjadi penuh, dan akun “Penuh” kehilangan data anehnya karena ada yang merapikan.') },
      { id: 'isi', title: 'Langkah 2: isi dengan data yang menyulitkan', body:
        p('Seratus baris bernama “tes” hanya menguji jumlah. Data yang baik meniru keanehan sehari-hari. Untuk akun penuh, masukkan beberapa baris yang sengaja dibuat merepotkan:') +
        ul('Nama acara panjang: “Syukuran Pindah Rumah Keluarga Besar di Gang Belakang Pasar”.',
          'Pesanan bernilai puluhan juta, supaya lebar angkanya teruji.',
          'Pesanan tanpa catatan, dan pesanan dengan catatan satu paragraf.',
          'Tanggal di akhir bulan dan pergantian tahun.',
          'Pelanggan yang hanya punya satu kata sebagai nama.') +
        p('Pakai data karangan. Menyalin pelanggan asli memang cepat, tetapi nama dan nomor telepon orang tidak seharusnya beredar di akun uji. Kalau jumlahnya banyak, minta skrip pengisi data membuatnya supaya bisa diulang kapan saja.') },
      { id: 'pakai', title: 'Langkah 3: buka layar yang sama tiga kali', body:
        p('Misalkan kamu baru menyelesaikan layar Jadwal Masak. Urutannya: kosong, sedikit, penuh. Akun penuh sengaja terakhir, karena layar ramai gampang membuatmu merasa pekerjaan sudah selesai.') +
        screens('Layar Jadwal Masak di tiga akun', 'Contoh temuan. Dua dari tiga keadaan memberi pekerjaan rumah.',
          { name: 'Kosong', state: 'empty', text: 'Tidak ada petunjuk' },
          { name: 'Sedikit', state: 'ok', text: '1 acara, “1 acara-acara”' },
          { name: 'Penuh', state: 'ok', text: 'Nama acara terpotong' }) +
        p('Untuk setiap akun, jawab satu pertanyaan khusus. Di akun kosong: apa langkah berikutnya? Di akun sedikit: apakah satu data ini terlihat wajar? Di akun penuh: bisakah aku menemukan satu pesanan tertentu tanpa lama menggulir?') +
        p('Tulis temuannya langsung di tiket layar tersebut, satu baris untuk setiap akun. “Kosong: belum ada petunjuk. Sedikit: kata jamaknya salah. Penuh: nama acara butuh dua baris.” Tiga baris itu menjadi daftar pekerjaan yang jelas, dan orang yang memeriksa hasilnya tinggal membuka akun yang sama untuk memastikan.') },
      { id: 'jaga', title: 'Langkah 4: jaga supaya tidak membusuk', body:
        p('Akun kosong paling cepat rusak. Seseorang menguji tombol tambah, lupa menghapus, dan sejak itu “Katering Kosong” berisi tiga pesanan. Sediakan cara mengosongkan yang mudah: skrip pengulang, tombol reset di lingkungan uji, atau kebiasaan mendaftar akun baru setiap kali dibutuhkan.',
          'Perlu diingat, menghapus semua data tidak selalu sama dengan akun baru. Beberapa pengaturan bisa tertinggal, seperti tanda bahwa tur pengenalan sudah pernah tampil. Sesekali tetap mendaftar dari awal.') },
      { id: 'daftar', title: 'Tempel di definisi selesai', body:
        checks('Sebelum sebuah layar dinyatakan jadi',
          'Dibuka dengan akun kosong, dan langkah berikutnya tertulis.',
          'Dibuka dengan akun berisi satu data, dan kalimatnya masih benar.',
          'Dibuka dengan akun penuh, dan tidak ada teks yang keluar kotak.',
          'Dibuka di HP kecil, minimal dengan akun penuh.',
          'Akun kosong sudah dikosongkan lagi setelah dipakai.') +
        p('Kalau layar yang kamu buat tidak menampilkan data milik pengguna, misalnya halaman syarat penggunaan, ketiga akun akan memperlihatkan hal yang sama. Lewati saja langkah ini tanpa rasa bersalah.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w03-24-berapa-umur-akun-ujimu',
    title: 'Berapa Umur Akun Ujimu, dan Apa yang Ia Tutupi?',
    excerpt: 'Buka akun yang kamu pakai untuk menguji, lihat tanggal lahirnya, lalu jawab lima pertanyaan. Jawabannya menunjukkan pengalaman mana yang sudah lama tidak kamu lihat.',
    tags: ['Evaluasi diri', 'Pengujian'],
    lead: 'Cari data tertua di akun ujimu. Mungkin sebuah catatan bernama “asdf” dari masa ketika aplikasinya masih berbeda warna. Dari benda kecil itu, kita bisa bertanya banyak.',
    sections: [
      { id: 'fosil', title: 'Baca akunmu seperti penggali fosil', body:
        p('Ambil contoh aplikasi podcast yang kamu kembangkan. Di akun ujimu ada daftar putar bernama “tes”, “tes2”, dan “jangan dihapus”. Ada langganan ke acara yang sudah tidak terbit. Ada riwayat dengar yang mustahil dimiliki satu orang.',
          'Setiap lapisan itu berasal dari satu fitur yang pernah diuji. Coba baca akunmu dengan cara yang sama selama lima menit. Kamu tidak sedang mencari salahnya siapa. Kamu mencari petunjuk tentang keadaan mana yang sering dilihat tim, dan mana yang tidak pernah.') +
        dots('Seberapa sering tim melihatnya', 'Gambaran dalam titik untuk contoh di atas, bukan hasil pengukuran. Buat versimu sendiri.',
          ['Akun penuh', 5, 'Dipakai semua orang, setiap hari.'],
          ['Akun berisi sedikit', 2, 'Kebetulan saja, saat ada anggota baru.'],
          ['Akun kosong', 1, 'Hanya ketika ada laporan.'],
          ['Pendaftaran dari awal', 1, 'Terakhir kali, tidak ada yang ingat.']) },
      { id: 'umur', title: 'Pertanyaan 1 dan 2: umur dan isi', body:
        p(b('Kapan akun itu dibuat?') + ' Kalau umurnya hitungan hari, kamu mungkin masih ingat rasanya memulai. Kalau lebih tua daripada sebagian besar menu di aplikasimu, menu-menu itu lahir langsung dalam keadaan ramai. Tidak pernah ada momen ketika kamu terpaksa melihatnya kosong.',
          b('Datanya mirip milik orang sungguhan?') + ' Kalau semuanya “tes”, kamu menguji jumlah tanpa menguji isi. Judul episode yang panjang dan gambar sampul yang gagal dimuat belum pernah lewat di depan matamu. Kalau datanya mirip, bagus, tinggal pastikan itu karangan dan tidak menyalin orang nyata.') +
        p('Dua jawaban ini saling melengkapi. Akun muda berisi data asal-asalan menipumu soal isi, sedangkan akun tua berisi data bagus menipumu soal permulaan. Yang perlu diketahui hanyalah penipuan jenis mana yang sedang kamu alami.') },
      { id: 'daftar', title: 'Pertanyaan 3: kapan terakhir mendaftar?', body:
        p('Jawab dengan peristiwa, jangan dengan perasaan. “Rasanya belum lama” biasanya berarti lupa.') +
        ul('“Setelah fitur terakhir dirilis.” Kamu punya kebiasaan yang langka. Cek apakah hanya kamu yang melakukannya, sebab kebiasaan satu orang ikut cuti bersama orangnya.',
          '“Waktu ganti HP.” Kamu mungkin masuk ke akun lama, dan itu pengalaman lain. Datamu ikut pulang bersamamu.',
          '“Waktu proyek dimulai.” Layar pertama yang kamu ingat kemungkinan sudah tidak ada. Percobaanmu berikutnya akan penuh kejutan, dan itu kabar baik.',
          '“Belum pernah, langsung diberi akun.” Jujur saja, dan mulailah hari ini. Kamu juga masih cukup segar untuk melihat hal yang dilewatkan rekanmu.') +
        p('Kalau jawabannya berbeda-beda di antara anggota tim, itu malah menguntungkan. Orang yang paling baru bergabung masih menyimpan ingatan segar tentang hari pertama. Ajak bicara sebelum ingatannya pudar, dan tanyakan bagian mana yang waktu itu ia tanyakan ke rekan sebelahnya.') },
      { id: 'reaksi', title: 'Pertanyaan 4 dan 5: reaksimu sendiri', body:
        p(b('Ketika terakhir menemukan layar kosong, apa yang kamu lakukan?') + ' Kalau kamu langsung mengisi data supaya “kelihatan bentuknya”, kamu punya refleks yang wajar dan mahal. Refleks itu menutup temuan tepat saat ia muncul. Lain kali, ambil tangkapan layar lebih dulu. Hanya itu yang perlu berubah.',
          b('Siapa orang terakhir di luar tim yang kamu lihat memulai dari nol?') + ' Kalau ada namanya, ingat di mana ia berhenti. Kalau tidak ada, seluruh pengetahuanmu tentang orang baru berasal dari tebakan, sebaik apa pun tebakan itu.') },
      { id: 'baca', title: 'Menyimpulkan jawabanmu', body:
        table(['Pola jawaban', 'Arah perbaikan'],
          ['Akun tua, jarang mendaftar', 'Jadwalkan pendaftaran ulang tiap rilis'],
          ['Sering mendaftar, langsung mengisi', 'Tangkap layar sebelum mengisi'],
          ['Data penuh tetapi seragam', 'Tambah nama panjang dan angka besar'],
          ['Semua baik, tetapi hanya kamu', 'Pindahkan ke kebiasaan tim']) +
        p('Tidak ada pola yang memalukan. Akun uji yang tua sering kali tanda bahwa aplikasinya hidup dan terus dikerjakan. Ia hanya perlu ditemani akun lain yang bercerita tentang hari pertama.') },
      { id: 'langkah', title: 'Satu langkah yang bisa dilakukan hari ini', body:
        p('Buat satu akun baru, buka tepat satu menu, lalu simpan tangkapan layarnya dengan tanggal hari ini. Jangan memperbaiki apa pun dulu. Kirimkan gambar itu ke rekan yang paling lama bekerja di aplikasimu dan tanyakan, “Ini menu apa, dan harus diapakan?”',
          'Kalau ia menjawab dengan cepat dari gambarnya saja, menu itu aman. Kalau ia menjawab karena hafal, minta ia menunjukkan bagian gambar yang memberi tahu. Diam sebentar setelah pertanyaan itu biasanya sudah cukup menjelaskan apa pekerjaan kalian berikutnya.') },
    ],
  },
];
