import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, dots, fig, node, arr, row, receipt, anatomy, cycle, quad, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w36-31-lima-tanya-sebelum-pasang',
    title: 'Memasang Pustaka Butuh Satu Menit, Merawatnya Bertahun',
    excerpt: 'Lima pertanyaan pendek sebelum menambah pustaka, alasan di balik masing-masing, dan kapan semua pertanyaan itu justru berlebihan untuk pekerjaanmu.',
    tags: ['Dependensi', 'Pengambilan keputusan'],
    lead: 'Pustaka yang ditinggal pembuatnya jarang menjadi salah pembuatnya. Masalahnya sering dimulai pada hari kamu memasangnya dalam satu menit, lalu tidak pernah menengok lagi.',
    sections: [
      { id: 'adil', title: 'Bagi tanggung jawabnya dengan adil', body:
        p('Seseorang menulis kode yang berguna, membagikannya secara gratis, lalu hidupnya bergerak ke arah lain. Tidak ada yang ia langgar. Sebagian besar lisensi terbuka bahkan menulisnya dengan jelas: kode ini diberikan apa adanya, tanpa jaminan.',
          'Di sisi lain ada timmu, yang membangun layanan di atas kode itu dan menjanjikan sesuatu kepada pelanggan. Janji itulah yang membutuhkan perawatan, dan hanya kamu yang tahu janjinya ada.',
          'Maka saat terbaik untuk memikirkannya adalah sebelum memasang. Pada detik itu kamu masih bebas. Belum ada layar yang memanggilnya, belum ada data yang melewatinya, dan pilihan “tidak jadi” masih gratis.') +
        p('Berubah pikiran sesudahnya tetap mungkin, hanya harganya naik sedikit setiap kali ada layar baru yang ikut memanggilnya. Karena kenaikannya pelan, tidak pernah ada hari yang terasa sebagai hari terakhir untuk mundur dengan mudah.') },
      { id: 'lima', title: 'Lima pertanyaan dan alasannya', body:
        p('Untuk contoh, sebuah aplikasi arisan warga ingin menampilkan grafik iuran bulanan, dan kamu menemukan pustaka grafik yang cantik.') +
        ol(`${b('Bagian mana yang benar-benar kita pakai, dan bisakah ditulis sendiri dalam sehari?')} Kamu butuh satu grafik batang dengan dua belas batang. Pustakanya menyediakan empat puluh jenis. Mungkin beberapa kotak dengan tinggi berbeda sudah cukup.`,
          `${b('Siapa yang merawatnya, dan apakah lebih dari satu orang?')} Kamu mencari tahu apa yang terjadi kalau satu orang berhenti.`,
          `${b('Kapan laporan terakhir dijawab manusia?')} Ini tanda perawatan yang lebih berarti daripada jumlah bintang, walaupun tetap bukan jaminan.`,
          `${b('Apakah ia menyentuh berkas atau data dari pengguna?')} Grafik iuran hanya membaca angka dari basis datamu. Pustaka pembuka foto bukti transfer berada di kelas risiko yang lain sama sekali.`,
          `${b('Kalau harus dicabut, berapa berkas yang berubah?')} Jawabannya kamu tentukan sendiri, lewat cara memasangnya.`) },
      { id: 'dua-kelompok', title: 'Membaca jawabannya bersama-sama', body:
        p('Tidak ada nilai lulus. Pustaka yang dirawat satu orang boleh dipakai untuk hal yang mudah dicabut. Pustaka yang menyentuh data sensitif perlu perawat yang kuat, walaupun kamu hanya memakai sebagian kecilnya.') +
        quad('Risiko dan jalan keluar', 'Kotak yang disorot layak ditahan dulu dan dibicarakan.', ['Mudah dicabut', 'Sulit dicabut'], ['Menyentuh data pengguna', 'Tidak menyentuh'],
          [['Periksa perawatnya', 'Pakai kalau mereka aktif'], ['Tahan dulu', 'Bicarakan sebelum memasang'], ['Silakan', 'Cek nama paketnya, catat, lalu pasang'], ['Bungkus', 'Buat satu pintu sejak awal']]) +
        p('Grafik iuran berada di kiri bawah kalau hanya dipanggil dari satu layar. Risikonya lebih kecil, tetapi tidak nol: pustaka apa pun berjalan dengan hak yang sama seperti kodemu sendiri, walaupun kamu hanya memberinya angka. Sebelum memasang, cocokkan nama paketnya dan lihat paket lain yang ikut terbawa. Sesudahnya, jalankan pemeriksaan celah keamanan seperti npm audit. Kalau tidak ada yang mencurigakan, kamu tetap bisa memakainya sore ini.') +
        p('Bandingkan dengan pustaka pembuka foto bukti transfer di aplikasi yang sama. Ia menerima berkas dari warga, memuat nomor rekening, dan hasilnya dipakai bendahara untuk mencocokkan iuran. Ia berada di baris atas. Kalau dipanggil dari satu tempat dan perawatnya aktif, silakan dipasang. Kalau perawatnya hanya satu dan laporannya sepi jawaban, cari yang lain dulu, walaupun contohnya kurang menarik.') },
      { id: 'tulis', title: 'Tulis jawabannya, jangan hanya dipikirkan', body:
        p('Jawaban di kepala hilang bersama ingatanmu tentang hari itu. Jawaban di tiket bertahan, dan nilainya baru terasa dua tahun kemudian saat seseorang bertanya kenapa pustaka ini ada.') +
        table(['Pertanyaan', 'Jawaban untuk grafik iuran'],
          ['Yang dipakai', 'Grafik batang saja; menulis sendiri sekitar setengah hari'],
          ['Perawat', 'Tiga orang aktif'],
          ['Laporan terakhir dijawab', 'Pekan ini'],
          ['Data pengguna', 'Tidak, hanya jumlah per bulan'],
          ['Kalau dicabut', 'Satu berkas']) +
        p('Melihat baris pertama, kamu mungkin memilih menulis sendiri. Mungkin juga tetap memasang, karena bulan depan akan ada tiga jenis grafik lagi. Dua-duanya keputusan yang baik karena alasannya tercatat.') +
        p('Panjang jawabannya sengaja satu baris. Tiket yang meminta karangan akan dihindari orang, sedangkan lima baris pendek bisa diisi sambil membaca halaman pustakanya. Kalau ada satu jawaban yang belum ditemukan, tulis “belum tahu”. Peninjau bisa membantu mencarinya, dan kejujuran itu lebih berguna daripada tebakan yang terdengar yakin.') },
      { id: 'berlebihan', title: 'Kapan lima pertanyaan ini berlebihan', body:
        ul('Purwarupa yang akan dibuang setelah presentasi.',
          'Alat kecil yang hanya berjalan di laptopmu.',
          'Latihan untuk mempelajari pustakanya.',
          'Pustaka yang sudah menjadi pilihan resmi tim dan pernah dinilai.') +
        p('Satu hal tetap berlaku untuk keempatnya: cocokkan nama paketnya sebelum memasang. Skrip pemasangan bisa membaca berkas dan kunci di laptopmu, sekecil apa pun proyeknya.',
          'Hati-hati dengan purwarupa yang ternyata tidak dibuang. Kalau seseorang berkata “ini bagus, kita rilis saja”, itulah saatnya pertanyaan tadi dijawab.',
          'Jangan pula menjadikan daftar ini alasan untuk menulis semuanya sendiri. Enkripsi, tanggal, dan format berkas yang rumit jauh lebih aman diserahkan kepada pustaka yang dirawat baik. Pertanyaannya membantumu memilih, dan selalu menolak hanyalah cara lain untuk tidak memilih.') },
      { id: 'mulai', title: 'Mulai dari yang sudah terpasang', body:
        p('Kamu tidak harus menunggu pustaka baru untuk berlatih. Buka daftar pustaka satu proyek, pilih tiga yang paling dekat dengan data pengguna, lalu jawab pertanyaan kedua dan ketiga. Sepuluh menit cukup.',
          'Setiap baris di daftar itu berisi anggapan bahwa seseorang akan terus merawatnya. Pastikan kamu tahu siapa orangnya. Kadang jawabannya adalah kamu sendiri, dan itu tidak apa-apa selama kamu mengetahuinya hari ini.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w36-32-kursor-sebelum-enter',
    title: 'Kursor Berkedip di Ujung Perintah Pemasangan',
    excerpt: 'Perintahnya sudah tertulis, tinggal menekan Enter. Jeda pendek sebelum itu adalah saat termurah untuk berubah pikiran, dan ini cara mengisinya.',
    tags: ['Dependensi', 'Kebiasaan kerja'],
    lead: 'Semua sudah siap. Pustakanya gratis, dokumentasinya enak dibaca, contohnya persis seperti yang kamu butuhkan. Satu tombol lagi dan kamu bisa kembali ke pekerjaan yang sebenarnya.',
    sections: [
      { id: 'detik', title: 'Detik yang tidak terasa seperti keputusan', body:
        p('Sebuah koperasi simpan pinjam ingin menampilkan kode QR di kartu anggota. Kamu mencari sebentar, menemukan pustakanya, dan mengetik:') +
        pre('npm install qr-cantik') +
        p('Kursornya berkedip di belakang huruf terakhir. Di kepalamu, keputusan sudah diambil beberapa menit lalu, ketika kamu melihat contoh gambarnya. Menekan Enter hanya terasa seperti menjalankannya.',
          'Padahal di sinilah batasnya. Sebelum Enter, pustaka itu milik orang lain dan tidak ada hubungannya dengan koperasi. Sesudah Enter, ia ikut dalam setiap kartu yang dicetak, dan ikut dalam setiap masalahnya.') },
      { id: 'dorong', title: 'Yang mendorong jarimu', body:
        dots('Tarikan ke arah Enter', 'Gambaran dalam titik, tanpa pengukuran.',
          ['Contohnya persis yang dibutuhkan', 5, 'Rasanya seperti sudah selesai.'],
          ['Sedang asyik bekerja', 4, 'Berhenti untuk memeriksa memutus alurnya.'],
          ['“Nanti bisa diganti”', 3, 'Benar sebentar, makin sulit setiap minggu.'],
          ['Pernah menilai perawatnya', 1, 'Jarang ada pada saat ini.']) +
        p('Tidak ada yang salah dengan semangat itu. Yang perlu diwaspadai adalah kalimat ketiga. Mengganti pustaka memang mudah pada hari pertama. Pada bulan keenam ia sudah dipanggil dari beberapa layar, dan orang lain ikut mengandalkannya tanpa pernah bertanya.') +
        p('Tarikan pertama juga punya sisi licik. Contoh di dokumentasi disusun supaya terlihat mudah, dan memang seharusnya begitu. Contoh itu menunjukkan hari pertama. Ia tidak menunjukkan apa yang terjadi ketika kode QR harus dicetak sangat kecil, ketika nomor anggotanya kosong, atau ketika seseorang melapor dan menunggu jawaban.') },
      { id: 'sepuluh', title: 'Buka tiketnya dulu', body:
        p('Biarkan perintahnya tetap di terminal. Pindah ke tiket pekerjaanmu, tulis angka satu, dan isi sebisanya. Sepuluh menit adalah batas atasnya.') +
        story('Dari Enter yang ditunda', 'Waktu contoh. Untuk pustaka kecil biasanya selesai lebih cepat.',
          { at: 'Menit 0–2', title: 'Apa yang dipakai?', text: 'Satu fungsi: teks masuk, gambar keluar.' },
          { at: 'Menit 2–5', title: 'Siapa di sana?', text: 'Buka laporan terbaru, cari balasan perawat.', tag: 'terpenting' },
          { at: 'Menit 5–7', title: 'Data apa yang lewat?', text: 'Nomor anggota. Cukup sensitif untuk diperhatikan.' },
          { at: 'Menit 7–9', title: 'Bagaimana mencabutnya?', text: 'Rencanakan satu fungsi buatQr sebagai pintunya.' },
          { at: 'Menit 10', title: 'Enter, atau tidak', text: 'Dua-duanya hasil yang sah.', mood: 'up' }) +
        p('Pada menit kelima kamu mungkin menemukan bahwa perawatnya baru menjawab kemarin. Tekan Enter dengan tenang. Mungkin juga kamu menemukan deretan pertanyaan tak terjawab, dan sepuluh menit tadi baru saja menghemat beberapa hari di masa depan.') +
        p('Jawabannya tidak perlu indah. Untuk koperasi tadi, tiketnya cukup berisi lima baris seperti “hanya teks ke gambar”, “dua perawat, jawaban terakhir kemarin”, dan “dipanggil dari satu fungsi”. Kalau kamu belum menemukan salah satunya setelah sepuluh menit, tulis “belum ketemu” dan tanyakan kepada rekan. Kesulitan menemukan perawat sebuah pustaka sudah merupakan informasi tentang pustaka itu.') },
      { id: 'ejaan', title: 'Sekalian baca ulang namanya', body:
        p('Jeda ini punya manfaat tambahan yang sering dilupakan: memastikan nama paketnya benar. Ada orang yang menerbitkan paket dengan nama sangat mirip dengan yang terkenal, berharap seseorang salah ketik. Sebagian paket menjalankan perintah pada saat dipasang, sehingga akibatnya bisa datang sebelum kamu menulis satu baris kode pun.') +
        ul('Salin nama dari dokumentasi resmi, jangan mengandalkan ingatan.',
          'Curigai nama yang disarankan asisten AI atau jawaban forum sampai kamu melihat halamannya. Nama yang terdengar wajar bisa saja tidak pernah ada, atau diisi orang lain.',
          'Bandingkan alamat repositori di halaman paket dengan yang kamu baca tadi.') },
      { id: 'desak', title: 'Kalau ada yang menunggu di belakangmu', body:
        chat('Saat ditanya kenapa belum selesai', 'Sebutkan hasilnya dalam waktu dekat. Orang jarang keberatan dengan sepuluh menit yang jelas.',
          { who: 'Rekan', text: 'QR-nya sudah? Katanya ada pustakanya.' },
          { who: 'Kamu', text: 'Ada. Lagi kucek siapa yang merawat, soalnya nomor anggota lewat situ. Sepuluh menit.', me: true },
          { who: 'Rekan', text: 'Oh, oke. Sekalian tulis di tiket ya.' }) +
        p('Kalau memang harus tampil sore ini, pasanglah untuk demo dan tulis satu baris di tiket: “belum dinilai, putuskan sebelum rilis”. Catatan itu menjaga supaya demo tidak diam-diam menjadi produk.') +
        p('Kalimat “sepuluh menit” juga mengikatmu. Setelah waktunya habis, putuskan dengan apa yang kamu punya. Jeda ini kehilangan dukungan orang kalau setiap kali berubah menjadi penyelidikan setengah hari. Untuk pustaka yang benar-benar meragukan, mintalah waktu tambahan secara terbuka dan sebutkan apa yang masih kamu cari.') },
      { id: 'lewat', title: 'Kapan langsung tekan Enter saja', body:
        p('Kalau pustakanya sudah dipakai di bagian lain aplikasi, penilaiannya pernah dilakukan. Kalau kamu sedang mencoba-coba di folder yang akan dihapus malam ini, cukup baca ulang ejaannya. Kalau tim punya daftar pustaka yang sudah disetujui, daftar itu ada supaya kamu tidak perlu berhenti.',
          'Untuk yang lain, jadikan kursor yang berkedip sebagai pengingat. Ia sabar, tidak menagih, dan akan tetap di sana sampai kamu selesai membaca satu halaman.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w36-33-gratis-dipasang-tetap-dirawat',
    title: 'Gratis Dipasang, Ada Harga untuk Menengoknya',
    excerpt: 'Pembuat pustaka gratis boleh berhenti kapan saja. Tanggung jawab menengok ada di pihak yang memasang, dan sebaiknya punya nama sebelum hari pertama.',
    tags: ['Open source', 'Tanggung jawab'],
    lead: 'Anak kucing yang diberikan tetangga memang gratis. Tidak ada yang mengira makanannya, vaksinnya, dan orang yang memberi makan saat kamu mudik juga ikut gratis.',
    sections: [
      { id: 'prinsip', title: 'Hadiah tidak datang dengan janji', body:
        p('Harga nol berlaku untuk mengambil. Ia tidak mengatakan apa pun tentang esok hari. Pembuat pustaka gratis memberi izin memakai, dan umumnya menulis terang-terangan bahwa tidak ada jaminan. Ia boleh berhenti hari ini tanpa meminta maaf.',
          `Dari sana prinsipnya mengikuti: ${b('yang memasang adalah yang menengok.')} Orang yang memutuskan membawa sebuah pustaka ke dalam aplikasi mengambil juga tugas memeriksanya, entah dikerjakan sendiri atau diserahkan kepada nama lain dengan persetujuannya.`) +
        receipt('Setelah harga nol', 'Contoh hitungan setahun untuk satu pustaka yang sehat. Kecil, tetapi tidak nol.', 'sekitar satu hari per tahun',
          ['Mengambil', 'gratis'],
          ['Membaca catatan pembaruan', 'beberapa kali, 10 menit'],
          ['Menguji setelah memperbarui', 'beberapa jam'],
          ['Menengok perawatnya', '2 × 5 menit'],
          ['Menjawab “ini buat apa?” dari orang baru', '15 menit']) },
      { id: 'kenapa', title: 'Kenapa tugas ini mudah jatuh', body:
        p('Barang yang dibeli punya pengingat bawaan. Ada tagihan, kontrak, dan orang penjualan yang menelepon menjelang perpanjangan. Seseorang di kantormu terpaksa memikirkannya setahun sekali.',
          'Barang gratis tidak punya semua itu. Tidak ada tagihan yang memancing pertanyaan “kita masih pakai ini?”. Karena tidak ada yang mengingatkan, tidak ada yang menengok. Pustaka gratis yang vital bisa mendapat perhatian lebih sedikit daripada langganan aplikasi catatan yang jarang dibuka.',
          'Rasa sungkan juga berperan. Menanyakan “siapa yang akan merawat?” untuk sesuatu yang gratis terdengar cerewet, apalagi kalau pustakanya hanya satu baris.') +
        p('Akibatnya terlihat aneh kalau ditulis berdampingan. Langganan aplikasi catatan ditinjau setiap tahun karena ada angka di laporan keuangan. Pustaka yang membaca suhu kulkas vaksin tidak pernah ditinjau, karena angkanya nol. Padahal kalau yang pertama hilang orang hanya mengeluh, sedangkan kalau yang kedua keliru ada vaksin yang harus dibuang.') },
      { id: 'nama', title: 'Satu nama, enam bulan lagi', body:
        p('Cara menghidupkan prinsip ini cukup kecil. Sebelum menambah pustaka, tentukan siapa yang akan menengoknya enam bulan lagi, dan taruh pengingatnya di kalender orang itu.') +
        anatomy('Catatan di samping satu pustaka', 'Tiga potong informasi yang tidak akan ada kalau tidak ditulis pada hari memasang.',
          ['Pembaca suhu kulkas vaksin.', 'Kegunaannya, dalam bahasa yang dipahami orang luar tim.'],
          ['Ditengok oleh [nama], Juni dan Desember.', 'Satu orang dan waktu yang bisa dilihat di kalender.'],
          ['Kalau perawatnya tiada: pindah ke pencatatan manual.', 'Jalan keluar yang dipikirkan saat semuanya tenang.']) +
        p('Pertanyaan “siapa yang mau?” juga berfungsi sebagai saringan. Kalau lima orang di ruangan saling melihat dan tidak ada yang mengangkat tangan, mungkin pustaka itu belum sungguh dibutuhkan. Lebih baik mengetahuinya sekarang.') +
        p('Nama itu boleh berganti. Ketika pemegangnya pindah tim, serahkan baris-barisnya bersama pekerjaan lain, dan tanyakan apakah penerusnya bersedia. Kolom nama yang tidak pernah diperbarui akan menunjuk ke meja kosong, dan keadaannya kembali seperti sebelum ada kolom. Karena itu periksa daftar namanya setiap kali ada anggota yang datang atau pergi.') },
      { id: 'lain', title: 'Pohon peneduh di halaman sekolah', body:
        p('Sebuah sekolah menerima sumbangan bibit pohon. Gratis, dan semua senang saat penanaman. Yang menentukan nasib pohon itu adalah siapa yang menyiram pada bulan kemarau, dan siapa yang memangkas dahannya sebelum menimpa atap.',
          'Sekolah yang berpengalaman menunjuk satu kelas per pohon sebelum lubangnya digali. Bukan karena kelas itu paling pandai berkebun. Dengan satu nama, orang tahu harus bertanya kepada siapa ketika daunnya menguning.',
          'Penyumbang bibit tidak pernah dimarahi ketika pohonnya mati. Semua orang paham siapa yang menerima tanggung jawabnya. Pada pustaka, pemahaman yang sama sering hilang, dan pembuatnya justru yang menerima keluhan.') },
      { id: 'balas', title: 'Memberi kembali, kalau mampu', body:
        p('Menengok bisa menjadi hubungan dua arah. Kalau sebuah pustaka menopang layananmu, ada beberapa cara membantunya tetap hidup:') +
        ul('Kirim laporan yang lengkap: versi, langkah mengulang, dan contoh terkecil.',
          'Perbaiki dokumentasi yang sempat membingungkanmu.',
          'Usulkan perusahaanmu mendanai perawatnya. Jumlah kecil yang rutin lebih menolong daripada pujian.',
          'Kalau kamu sudah menulis perbaikan untuk diri sendiri, tawarkan kembali.') +
        p('Bantuan itu juga menguntungkanmu. Pustaka yang perawatnya punya waktu adalah pustaka yang tidak perlu kamu ganti.') },
      { id: 'retak', title: 'Di mana prinsip ini longgar', body:
        table(['Keadaan', 'Yang berubah'],
          ['Pustaka dengan dukungan berbayar', 'Sebagian tugas memang berpindah, sesuai isi kontrak'],
          ['Pustaka bawaan bahasa atau sistem', 'Ditengok bersama kenaikan versi bahasanya'],
          ['Ratusan pustaka yang terbawa', 'Dijaga alat otomatis, dengan satu orang membaca hasilnya'],
          ['Tim beranggota satu orang', 'Namanya selalu kamu; kurangi jumlah pustakanya']) +
        p('Baris terakhir memberi nasihat yang berguna untuk siapa pun. Kemampuan menengok ada batasnya. Kalau kamu hanya sanggup memperhatikan sepuluh pustaka, pustaka kesebelas sebaiknya punya alasan yang sangat bagus.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w36-34-tulis-sendiri-semuanya',
    title: '“Kalau Begitu, Kita Tulis Sendiri Semuanya”',
    excerpt: 'Kecewa oleh satu pustaka membuat kode buatan sendiri tampak lebih aman. Padahal ia juga bisa ditinggal pembuatnya, dan pembuatnya adalah kamu.',
    tags: ['Dependensi', 'Rekayasa'],
    lead: 'Sumpah ini biasanya diucapkan larut malam, setelah pustaka mati merusak akhir pekan. Kedengarannya seperti kedewasaan. Sebagian darinya memang begitu, dan sebagian lagi hanya rasa kesal yang mencari kebijakan.',
    sections: [
      { id: 'terasa', title: 'Kenapa sumpahnya terasa benar', body:
        p('Kode sendiri menawarkan hal yang baru saja kamu rindukan. Kamu bisa membacanya, mengubahnya kapan pun, dan tidak perlu menunggu balasan siapa pun. Tidak ada orang asing yang bisa menghilang.',
          'Pengalaman pertama juga sering menyenangkan. Kamu mengganti pustaka pengacak daftar dengan sepuluh baris, semuanya berjalan, dan muncul pikiran: ternyata mudah. Dari satu keberhasilan kecil itu lahir kesimpulan untuk seluruh daftar.') },
      { id: 'balik', title: 'Kode sendiri juga bisa ditinggalkan', body:
        p('Pembuat pustaka itu pergi karena pindah kerja. Kamu juga akan pindah kerja, atau pindah tim, atau sekadar mengerjakan hal lain selama setahun. Sejak hari itu, pengurai tanggal buatanmu adalah pustaka tanpa perawat. Bedanya, ia tidak punya dokumentasi publik, tidak punya pemakai lain, dan tidak ada orang di internet yang pernah menulis jalan keluarnya.') +
        vs('Ditinggal pembuatnya', 'Pustaka umum', 'Kode buatan sendiri',
          ['Pemakai lain bisa membantu', 'Hanya timmu'],
          ['Celahnya mungkin diumumkan', 'Celahnya tidak diketahui siapa pun'],
          ['Ada pertanyaan dan jawaban lama', 'Ada komentar, semoga'],
          ['Pengganti sering tersedia', 'Penggantinya ditulis lagi dari awal']) +
        p('Kodemu juga tidak menikmati keuntungan dari pemakaian yang beragam. Pustaka umum sudah bertemu ribuan bentuk data yang tidak pernah kamu bayangkan, dan sebagian kejutan itu sudah menjadi tes. Kode sendiri hanya pernah bertemu data milikmu. Ia terlihat bebas bug terutama karena belum banyak orang yang mencobanya.') },
      { id: 'harga', title: 'Bidang yang menghukum keberanian', body:
        p('Beberapa urusan tampak sederhana karena keadaan sulitnya tidak kelihatan dari luar. Sebuah aplikasi jadwal bimbingan belajar menulis penghitung tanggalnya sendiri. Bekerja baik selama berbulan-bulan, sampai ada murid yang belajar daring dari negara lain, lalu tahun kabisat, lalu minggu pertama Januari yang ternyata dihitung sebagai minggu terakhir tahun sebelumnya.') +
        table(['Urusan', 'Yang terlihat', 'Yang menunggu di belakang'],
          ['Enkripsi dan kata sandi', 'Beberapa fungsi acak', 'Kesalahan yang tidak menimbulkan galat, hanya kebocoran'],
          ['Tanggal dan zona waktu', 'Tambah satu hari', 'Aturan tiap negara yang berubah'],
          ['Membaca berkas dari luar', 'Buka, baca, tutup', 'Berkas rusak dan berkas yang sengaja dibuat jahat'],
          ['Alamat surel', 'Ada tanda @', 'Bentuk sah yang tidak kamu duga'],
          ['Pembayaran', 'Kirim jumlahnya', 'Kiriman ganda, pembulatan, pembatalan']) +
        p('Enkripsi berada di baris pertama dengan alasan. Pada bidang lain, kesalahanmu biasanya terlihat. Pada enkripsi, hasil yang salah tampak sama acaknya dengan hasil yang benar.') },
      { id: 'ganti', title: 'Keyakinan yang lebih tenang', body:
        p(`Coba yang ini: ${b('tulis sendiri yang kecil dan khas milikmu, percayakan yang rumit dan dimiliki semua orang.')} Aturan diskon koperasi hanya ada di koperasimu, jadi tidak ada pustaka yang memahaminya lebih baik. Zona waktu dimiliki seluruh dunia, dan ada orang yang menghabiskan bertahun-tahun mengurusnya.`) +
        fig('Di mana menaruh tenagamu', 'Lapisan tengah membuat keduanya tidak saling terikat.',
          row(node('Aturan khas', 'tulis sendiri'), arr(), node('Pintu tipis', 'milik tim', true), arr(), node('Urusan umum yang rumit', 'pustaka yang dirawat'))) +
        p('Uji pilihanmu dengan tiga pertanyaan singkat:') +
        ol('Kalau hasilnya salah, apakah kesalahannya akan terlihat?',
          'Bisakah aku menyebut lima keadaan sulitnya sekarang juga? Kalau tidak bisa, mungkin aku belum mengenal bidangnya.',
          'Siapa yang merawat kode ini setelah aku tidak di sini?') +
        p('Pertanyaan kedua paling cepat menyadarkan. Untuk aturan diskon koperasi, kamu bisa langsung menyebut anggota baru, anggota menunggak, pembelian di bawah batas, dua promo bersamaan, dan pengembalian barang. Untuk zona waktu, kebanyakan orang berhenti di contoh kedua. Daftar yang macet itu menunjukkan bahwa kamu belum tahu apa saja yang belum kamu tahu.') },
      { id: 'benar', title: 'Kapan sumpah itu sebagian benar', body:
        p('Ada banyak pustaka yang memang tidak perlu dipasang. Fungsi untuk memeriksa apakah sebuah angka genap, meratakan teks, atau mengambil elemen unik dari daftar umumnya sudah tersedia di bahasa pemrogramannya. Setiap pustaka yang tidak dipasang adalah halaman yang tidak perlu ditengok.',
          'Menulis sendiri juga baik untuk belajar. Membuat pengurai tanggal mainan adalah latihan yang mengasyikkan dan akan membuatmu menghormati pustaka aslinya. Simpan saja di folder latihan.',
          'Beberapa bidang dengan syarat khusus, seperti perangkat medis atau sistem yang tidak boleh tersambung ke luar, punya alasan kuat untuk membatasi kode dari luar. Mereka membayarnya dengan proses pemeriksaan yang serius, dan jarang sekali memulainya dari rasa kesal.') },
      { id: 'pagi', title: 'Tunggu sampai pagi', body:
        quote('Kebijakan yang ditulis saat marah biasanya lebih luas daripada masalahnya. Satu pustaka mengecewakanmu. Tiga belas lainnya bekerja diam-diam sepanjang malam yang sama.') +
        p('Kalau kamu sedang berada di malam itu, selesaikan dulu masalah yang ada di depanmu. Besok, lihat bagaimana pustaka itu dulu dipilih, dan perbaiki cara memilihnya. Cara memilih yang lebih baik akan menolongmu pada semua pustaka berikutnya, sementara sumpah untuk menulis semuanya sendiri hanya akan bertahan sampai kamu bertemu zona waktu.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w36-35-templat-tiket-pustaka-baru',
    title: 'Templat Tiket untuk Setiap Pustaka Baru',
    excerpt: 'Lima pertanyaan, satu kalimat per jawaban, langsung di tiketnya. Lengkap dengan contoh terisi, cara menilai jawaban, dan aturan supaya templatnya dipakai.',
    tags: ['Template', 'Dependensi'],
    lead: 'Daftar periksa yang baik selesai diisi sebelum kopimu dingin. Yang ini dirancang untuk hidup di dalam tiket, tempat keputusannya memang diambil.',
    sections: [
      { id: 'templat', title: 'Templatnya', body:
        p('Salin ke templat tiket atau templat permintaan perubahan di timmu:') +
        pre(`## Pustaka baru: [nama]
1. Bagian yang dipakai:
2. Perawatnya (lebih dari satu?):
3. Laporan terakhir dijawab:
4. Menyentuh data pengguna?
5. Kalau dicabut, berapa berkas berubah?

Keputusan: pasang / bungkus dulu / tulis sendiri / tidak jadi
Ditengok oleh: [nama], bulan [bulan]`) +
        p('Jawab satu kalimat per nomor. Batas itu yang membuatnya bertahan. Templat yang meminta satu paragraf akan diisi “N/A” pada minggu ketiga.',
          'Dua baris terakhir sama pentingnya dengan lima pertanyaannya. Tanpa keputusan, jawabannya hanya menjadi hiasan. Tanpa nama, pustaka baru ini mengulangi nasib yang lama.') },
      { id: 'isi', title: 'Contoh terisi: laporan ronda', body:
        p('Aplikasi jadwal ronda sebuah kompleks ingin mengirim ringkasan bulanan dalam bentuk lembar kerja. Kamu menemukan pustaka pembuatnya.') +
        table(['Pertanyaan', 'Jawaban'],
          ['1. Bagian yang dipakai', 'Menulis satu lembar, tanpa rumus dan grafik'],
          ['2. Perawatnya', 'Dua orang, keduanya aktif tahun ini'],
          ['3. Laporan terakhir dijawab', 'Sembilan hari lalu'],
          ['4. Menyentuh data pengguna?', 'Ya: nama dan nomor telepon warga'],
          ['5. Kalau dicabut', 'Satu berkas, kalau dibungkus sejak awal']) +
        p('Mengisinya memakan waktu sekitar tujuh menit. Jawaban pertama langsung memunculkan pilihan lain: untuk satu lembar tanpa rumus, berkas CSV mungkin sudah cukup, dan CSV bisa ditulis tanpa pustaka besar.',
          'Tim menanyakan hal itu kepada pengurus kompleks. Mereka ternyata membuka berkasnya di ponsel dan membutuhkan kolom yang rapi. Maka pustakanya dipasang, dengan alasan yang kini jelas tertulis.') },
      { id: 'nilai', title: 'Menilai jawaban dengan cepat', body:
        fig('Tiga tanda untuk melambat', 'Satu tanda belum berarti batal. Dua tanda layak dibicarakan dengan rekan.',
          row(node('Nomor 3 lewat setahun', 'cari pilihan lain'), node('Nomor 4 “ya”', 'perawat harus kuat', true), node('Nomor 5 “banyak”', 'bungkus sejak hari pertama'))) +
        ul(`${b('Nomor 1 sangat kecil.')} Pertimbangkan menulis sendiri, kecuali bidangnya rumit seperti enkripsi atau tanggal.`,
          `${b('Nomor 2 hanya satu orang.')} Boleh, asalkan nomor 5 kecil. Kamu menukar risiko itu dengan jalan keluar yang mudah.`,
          `${b('Nomor 5 dijawab “banyak”.')} Ini satu-satunya jawaban yang bisa kamu ubah saat itu juga. Buat satu fungsi milik sendiri, dan “banyak” berubah menjadi satu.`) +
        p('Hindari mengubah jawaban menjadi skor. Begitu ada angka lulus, orang akan mencari jawaban yang meluluskan. Biarkan ia tetap berupa kalimat yang bisa ditanggapi manusia.') +
        p('Untuk ringkasan ronda, hanya nomor 4 yang memberi tanda, dan nomor 2 serta 3 menjawabnya dengan baik. Keputusannya “pasang, lewat satu fungsi”. Seluruh percakapan peninjaunya hanya dua kalimat. Begitulah seharusnya sebagian besar tiket berakhir: cepat, tenang, dan meninggalkan catatan.') },
      { id: 'pasang', title: 'Membuatnya benar-benar dipakai', body:
        p('Templat paling mudah hidup kalau muncul sendiri di tempat yang tepat. Kaitkan dengan satu hal yang terlihat oleh semua peninjau: perubahan pada berkas daftar pustaka.') +
        cycle('Kebiasaan kecil di sekitar templat', 'Lingkarannya kembali ke awal ketika pustaka ditengok dan nasibnya diputuskan lagi.', 'Pustaka baru',
          ['Tiket diisi', 'lima kalimat'], ['Ditinjau', 'peninjau membaca nomor 3 dan 4'], ['Dipasang', 'lewat satu pintu'], ['Ditengok', 'oleh nama yang tertulis']) +
        p('Aturan untuk peninjau cukup satu kalimat: “Kalau daftar pustaka berubah, cari lima jawabannya.” Kalau belum ada, peninjau bertanya dengan ramah, dan tidak perlu menolak. Setelah beberapa kali, orang akan mengisinya sebelum ditanya.',
          'Pakai juga templat ini saat pustakanya diusulkan alat atau asisten penulis kode. Usulan otomatis menambah pustaka dengan sangat mudah, dan pertanyaannya tetap sama.') },
      { id: 'periksa', title: 'Sebelum tiketnya ditutup', body:
        checks('Pustaka baru siap masuk kalau',
          'Kelima jawaban berupa kalimat, tidak ada yang kosong.',
          'Tanggal di nomor 3 adalah balasan dari manusia.',
          'Lisensinya sudah dibaca dan cocok dengan pemakaianmu.',
          'Nama paketnya sudah dicocokkan dengan dokumentasi resmi.',
          'Hanya satu berkas yang mengimpornya, atau ada alasan tertulis.',
          'Ada nama dan bulan untuk menengoknya lagi.') +
        p('Butir lisensi sengaja diletakkan di sini, di luar lima pertanyaan. Sebagian besar pustaka populer memakai lisensi yang longgar, jadi pemeriksaannya sebentar. Ketika tidak longgar, kamu akan bersyukur mengetahuinya sebelum rilis.') },
      { id: 'longgar', title: 'Kapan boleh dilewati', body:
        p('Alat bantu yang hanya berjalan di komputer pengembang boleh memakai versi pendek: nomor 2 dan 3 saja. Percobaan yang tidak akan dirilis tidak membutuhkan templat sama sekali. Kenaikan versi pustaka yang sudah ada juga cukup dengan membaca catatan perubahannya.',
          'Kalau setelah beberapa bulan tidak ada satu pun tiket yang berubah arah karena templat ini, tinjau ulang. Mungkin timmu memang memilih dengan baik. Mungkin juga jawabannya sudah menjadi salinan dari tiket sebelumnya, dan satu obrolan singkat lebih berguna daripada satu kolom tambahan.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w36-36-terakhir-kali-batal-memasang',
    title: 'Kapan Terakhir Kali Kamu Batal Memasang Pustaka?',
    excerpt: 'Pustaka yang tidak jadi dipasang tidak meninggalkan jejak, padahal alasannya berharga. Tinjau kebiasaan memilihmu lewat keputusan yang hampir terjadi.',
    tags: ['Refleksi', 'Pengambilan keputusan'],
    lead: 'Riwayat kode mencatat setiap pustaka yang masuk. Ia diam tentang pustaka yang kamu buka halamannya, kamu pertimbangkan, lalu kamu tinggalkan. Padahal di situlah penilaianmu paling jelas terlihat.',
    sections: [
      { id: 'ingat', title: 'Ingat yang hampir terjadi', body:
        p('Cari satu kejadian ketika kamu sudah menemukan pustaka yang cocok, mungkin sudah menyalin namanya, lalu berubah pikiran. Apa yang membuatmu mundur? Ukurannya, lisensinya, halaman laporannya yang sepi, atau komentar seorang rekan?',
          'Kalau tidak ada satu pun yang teringat, jangan buru-buru merasa bersalah. Bisa jadi kamu memang lupa, karena hal yang tidak terjadi sulit diingat. Bisa juga setiap pencarianmu selalu berakhir dengan pemasangan. Kemungkinan kedua layak ditelusuri lebih jauh.') },
      { id: 'tanya', title: 'Pertanyaan untuk kejadian itu', body:
        ol(`${b('Tanda apa yang menghentikanmu?')} Sebutkan sekonkret mungkin. “Rasanya kurang meyakinkan” boleh, lalu cari apa yang menimbulkan rasa itu.`,
          `${b('Pada tahap mana kamu berhenti?')} Sebelum memasang, setelah mencoba, atau setelah kodenya telanjur ditulis?`,
          `${b('Apa yang kamu pakai sebagai gantinya?')} Pustaka lain, kode sendiri, atau ternyata tidak perlu apa-apa?`,
          `${b('Apakah gantinya bertahan?')} Kadang kita batal memasang lalu menulis sesuatu yang lebih buruk.`,
          `${b('Siapa yang tahu alasanmu?')} Kalau tidak ada, rekanmu mungkin akan mempertimbangkan pustaka yang sama bulan depan, dari awal.`) +
        p('Jawaban kelima sering kosong, dan itu wajar. Tidak ada tempat resmi untuk menulis keputusan yang tidak menghasilkan kode. Ingat-ingat saja apakah kamu pernah melihat rekan membuka halaman pustaka yang dulu kamu tolak. Kalau pernah, kamu sudah menyaksikan sendiri harga dari alasan yang tidak dicatat.') },
      { id: 'baca', title: 'Apa yang ditunjukkan titik berhentimu', body:
        table(['Kamu berhenti...', 'Artinya', 'Yang bisa dilatih'],
          ['Sebelum memasang', 'Penilaianmu bekerja di saat termurah', 'Bagikan tanda yang kamu pakai'],
          ['Setelah mencoba sebentar', 'Kamu belajar dari percobaan', 'Lakukan di folder terpisah'],
          ['Setelah kodenya ditulis', 'Tandanya terlihat terlambat', 'Pindahkan satu pertanyaan ke depan'],
          ['Tidak pernah', 'Mungkin semua pilihan dianggap bisa diganti', 'Coba tahan satu pemasangan berikutnya']) +
        p('Berhenti setelah mencoba bukan kegagalan. Ada hal yang memang hanya ketahuan dengan memakainya, misalnya pustaka peta yang ternyata berat di ponsel murah milik kurir. Yang bisa kamu perbaiki adalah tempat mencobanya, supaya sisa percobaan tidak ikut masuk ke aplikasi.') +
        dots('Biaya berubah pikiran', 'Titik lebih banyak berarti lebih mahal. Gambaran, tanpa pengukuran.',
          ['Saat membaca halamannya', 1, 'Beberapa menit saja.'],
          ['Saat mencoba di folder terpisah', 2, 'Satu sore, tanpa sisa.'],
          ['Saat sudah dipakai satu layar', 3, 'Perlu tes ulang.'],
          ['Saat sudah dipakai di mana-mana', 5, 'Menjadi proyek sendiri.']) },
      { id: 'dua-sisi', title: 'Periksa juga sisi sebaliknya', body:
        p('Mundur tidak selalu benar. Ada orang yang batal memasang karena gengsi menulis sendiri, atau karena pustakanya memakai gaya yang tidak ia sukai. Ingat satu kejadian ketika kamu menolak sebuah pustaka dan kemudian menyesal.',
          'Barangkali kamu menolak pustaka tanggal karena “terlalu besar”, lalu menghabiskan dua minggu mengejar kesalahan hitung hari. Barangkali kamu menolak yang bintangnya sedikit, padahal perawatnya sangat baik.') +
        vs('Alasan mundur yang perlu dibedakan', 'Selera', 'Risiko',
          ['Gaya penulisan kodenya aneh', 'Laporan setahun tidak dijawab'],
          ['Bintangnya sedikit', 'Lisensinya melarang pemakaianmu'],
          ['Bukan buatan nama terkenal', 'Memproses unggahan tanpa perawat'],
          ['Aku bisa menulisnya lebih rapi', 'Tidak bisa dicabut tanpa membongkar']) +
        p('Kolom kiri boleh menjadi pemecah seri ketika dua pustaka sama baiknya. Kolom kanan layak menghentikanmu walaupun pustakanya sangat menarik.') },
      { id: 'catat', title: 'Simpan jejak yang biasanya hilang', body:
        p('Satu kebiasaan kecil membuat pertimbanganmu berguna bagi orang lain. Ketika batal memasang, tulis satu baris di tiket atau catatan tim:') +
        quote('“Tidak jadi memakai [pustaka] untuk ekspor kalender: lisensinya tidak cocok untuk aplikasi yang kita jual. Akhirnya memakai [pengganti]. Dilihat ulang kalau kebutuhannya bertambah.”') +
        p('Baris itu menghemat waktu orang berikutnya, dan melindungi dari kejadian yang cukup sering: pustaka yang ditolak tahun ini dipasang tahun depan oleh rekan yang tidak tahu ceritanya. Catat juga alasannya yang bisa berubah. Pustaka yang hari ini sepi mungkin mendapat perawat baru.') },
      { id: 'langkah', title: 'Satu langkah', body:
        iceberg('Keputusan memilih pustaka', 'Bagian bawah hanya ada kalau seseorang menuliskannya.', 'Satu baris baru di daftar pustaka',
          'Dua pustaka lain yang dipertimbangkan', 'Alasan masing-masing ditinggalkan', 'Tanda yang membuatmu ragu', 'Syarat untuk melihatnya lagi') +
        p(`Pada pencarian pustaka berikutnya, bandingkan setidaknya dua pilihan, dan jadikan “tanpa pustaka” sebagai salah satunya. Lalu tulis satu kalimat tentang yang tidak kamu pilih.`,
          'Setelah tiga kali, baca ulang ketiga kalimat itu. Kamu akan melihat tanda apa yang sungguh memengaruhimu, dan mana yang selama ini hanya kamu kira penting. Dari sana daftar pertanyaanmu sendiri akan terbentuk, mungkin lebih cocok untuk pekerjaanmu daripada daftar siapa pun.',
          'Dan kalau suatu hari kamu batal memasang sesuatu, izinkan dirimu merasa senang sebentar. Tidak ada yang akan memberi selamat untuk masalah yang tidak pernah terjadi, jadi catatan kecilmu adalah satu-satunya saksinya.') },
    ],
  },
];
