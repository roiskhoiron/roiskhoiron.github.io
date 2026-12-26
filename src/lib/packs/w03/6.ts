import { p, ul, ol, b, quote, table, vs, checks, story, chat, screens, stack, dots, fig, row, node, arr, quad, hub } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w03-31-daftar-periksa-keadaan-layar',
    title: 'Daftar Periksa Sebelum Layar Ditulis dalam Kode',
    excerpt: 'Empat pertanyaan pendek yang dijawab sebelum menulis kode, lengkap dengan contoh pengisian, cara menyusun prioritas, dan layar mana yang boleh dilewati.',
    tags: ['Proses kerja', 'Tampilan aplikasi'],
    lead: 'Memperbaiki layar kosong satu per satu melelahkan. Lebih ringan membuat kebiasaan kecil yang mencegahnya lahir: empat pertanyaan, dijawab dengan kalimat biasa, sebelum editor dibuka.',
    sections: [
      { id: 'kenapa', title: 'Dari perbaikan menjadi kebiasaan', body:
        p('Kamu sudah membereskan beberapa layar di aplikasi pusat kebugaran. Kalimatnya jelas, tombolnya ada. Lalu tiket baru masuk untuk layar Kelas yang Kuikuti, dan tanpa sadar kamu mengulang pola lama: menggambar daftar yang ramai, menyambungkan data, selesai.',
          'Pengetahuan saja ternyata tidak cukup. Saat sedang mengejar fitur, kamu memikirkan hal yang ada di depan mata, dan rancangan di depan mata selalu penuh isi. Yang kamu butuhkan adalah benda kecil yang bertanya pada waktu yang tepat.') +
        p('Kertas berisi empat kotak cukup untuk itu. Ia tidak menilai, tidak menambah rapat, dan tidak membutuhkan alat baru. Tugasnya hanya membuatmu berhenti sejenak pada saat keputusan masih berupa kalimat dan belum menjadi kode.') },
      { id: 'empat', title: 'Empat pertanyaannya', body:
        hub('Satu layar, empat pertanyaan', 'Jawab dengan kalimat biasa. Gambar rapi bisa menyusul.', 'Kelas yang Kuikuti', 'layar yang mengambil data',
          ['Memuat', 'Apa yang terlihat saat jawaban belum datang?'],
          ['Kosong', 'Apa yang harus dilakukan supaya terisi?'],
          ['Gagal', 'Apa yang terjadi, dan bagaimana mengulang?'],
          ['Terisi', 'Bagaimana kalau satu? Kalau seribu?']) +
        p('Pertanyaan keempat sering mengejutkan orang. Keadaan terisi dianggap sudah beres karena ada gambarnya. Padahal gambar itu biasanya menampilkan jumlah yang nyaman, sekitar delapan sampai dua belas. Satu kelas membuat layar terlihat lengang, dan ratusan kelas butuh pencarian atau pembagian halaman.') },
      { id: 'isi', title: 'Contoh pengisian', body:
        p('Beginilah jawaban untuk layar tadi, ditulis langsung di tiket:') +
        ul(b('Memuat:') + ' tiga kerangka kartu kelas. Judul halaman langsung tampil.',
          b('Kosong:') + ' “Kamu belum ikut kelas. Pilih satu kelas untuk mulai berlatih.” Tombol “Lihat jadwal kelas”.',
          b('Gagal:') + ' “Daftar kelasmu belum bisa dimuat.” Tombol “Coba lagi”. Kalau ada data tersimpan, tampilkan beserta jam terakhir diperbarui.',
          b('Terisi:') + ' satu kelas tampil sebagai satu kartu biasa. Di atas dua puluh, kelas yang sudah lewat dilipat.') +
        p('Pengisian semacam ini hanya butuh beberapa menit, dan sudah memunculkan keputusan yang tadinya tidak ada: kelas yang lewat harus dilipat. Tanpa daftar periksa, keputusan itu baru muncul setelah ada anggota yang mengeluh harus menggulir jauh.') },
      { id: 'kapan', title: 'Letakkan di waktu yang tepat', body:
        fig('Kapan daftar ini bekerja', 'Semakin ke kanan, jawaban yang sama semakin mahal dikerjakan.',
          row(node('Tiket dibaca', 'Jawab empat pertanyaan', true), arr(), node('Rancangan', 'Tambal kotak yang bolong'), arr(), node('Kode', 'Tinggal mengikuti'), arr(), node('Uji', 'Cocokkan dengan jawaban'))) +
        p('Daftar yang baru dibuka saat pengujian berubah menjadi daftar kesalahan, dan orang mulai menghindarinya. Kalau dijawab di awal, ia menjadi bahan obrolan. Kotak yang tidak bisa kamu jawab adalah pertanyaan untuk perancang, dan pertanyaan itu jauh lebih enak diterima sebelum ada yang ditulis.',
          'Penguji juga terbantu. Mereka tidak perlu menebak apakah layar polos itu disengaja, karena jawabannya sudah tertulis.') +
        p('Kalau tiketnya datang tanpa rancangan sama sekali, daftar ini malah lebih berguna. Empat jawaban tertulis sudah cukup untuk memulai versi sederhana yang jujur, sementara gambar rapinya menyusul.') },
      { id: 'lewati', title: 'Layar yang boleh melewatinya', body:
        p('Halaman tentang aplikasi, syarat penggunaan, dan halaman lain yang isinya tetap tidak punya keadaan kosong. Alat internal untuk segelintir orang cukup dengan teks polos. Prototipe yang akan dibuang juga boleh bolong, selama ia benar-benar dibuang.',
          'Syarat terakhir itu patut diawasi. Prototipe punya kebiasaan naik pangkat menjadi produk tanpa pengumuman. Beri tanda di tiketnya: “empat keadaan belum dijawab”. Kalau suatu hari ia dipakai sungguhan, tandanya masih ada.') },
      { id: 'mulai', title: 'Mulai dari layar yang sudah ada', body:
        p('Untuk aplikasi yang sudah berjalan, jangan mengaudit semuanya. Buat satu akun baru, jangan isi apa pun, lalu buka setiap menu. Catat layar yang membuatmu bertanya “sekarang aku harus apa?”',
          'Dari catatan itu, pilih satu yang paling awal dilewati pendaftar baru, dan jawab empat pertanyaannya. Kerjakan sampai rilis sebelum mengambil yang kedua. Satu layar yang selesai memberi contoh untuk ditiru. Sepuluh layar setengah jadi hanya memberi alasan untuk menunda.') +
        quote('Layar kosong tetap sebuah layar. Selalu ada orang yang sedang membacanya.') +
        p('Sampaikan hasilnya dengan dua gambar, sebelum dan sesudah, kepada orang yang menyusun prioritas. Perbandingan itu menjelaskan nilai pekerjaannya tanpa perlu istilah apa pun, dan membuat permintaan waktu untuk layar kedua jauh lebih mudah diterima.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w03-32-saat-kosong-justru-kabar-baik',
    title: 'Saat Layar Kosong Justru Kabar Baik',
    excerpt: 'Kamu mengisi kotak “kosong” untuk daftar tunggakan, lalu sadar bahwa kosong berarti semua lunas. Begini cara menulis pesan ketika tidak ada yang perlu dikerjakan.',
    tags: ['UX writing', 'Tampilan aplikasi'],
    lead: 'Tiketnya sederhana, rancangannya sudah ada, dan jarimu sudah siap mengetik “Belum ada tunggakan, tambahkan yang pertama”. Ada yang janggal di kalimat itu.',
    sections: [
      { id: 'tiket', title: 'Tiket yang tampak biasa', body:
        p('Kamu mengerjakan aplikasi iuran warga. Tiket barunya berbunyi: buat layar Tunggakan. Rancangannya lengkap dengan sepuluh nama contoh, masing-masing dengan nominal berwarna merah.',
          'Biasanya kamu langsung membuka editor. Kali ini kamu melirik kertas di samping monitor: memuat, kosong, gagal, terisi. Kotak pertama terisi cepat. Di kotak kedua kamu berhenti. Rumus yang biasa kamu pakai menyuruhmu mengajak orang menambah sesuatu, padahal tidak ada bendahara yang ingin menambah tunggakan.') +
        vs('Rumus biasa dipaksakan', 'Terdengar salah', 'Yang ingin didengar',
          ['Belum ada tunggakan', 'Semua iuran lunas'],
          ['Tambahkan yang pertama', 'Tagihan berikutnya keluar tanggal 1'],
          ['Tombol “Tambah”', 'Tidak perlu tombol']) },
      { id: 'terjadi', title: 'Apa yang sebenarnya kamu temukan', body:
        p('Layar kosong punya makna yang bergantung pada isinya. Untuk daftar warga, kosong berarti pekerjaan belum dimulai. Untuk daftar tunggakan, kosong berarti pekerjaan sudah selesai. Tampilannya sama-sama nol baris, perasaannya bertolak belakang.',
          'Berhentinya kamu di kotak kedua menandakan daftar periksanya bekerja. Tanpa kertas itu, layar Tunggakan akan memakai komponen kosong yang sama dengan menu lain, dan bendahara yang baru saja menagih seluruh gang akan disambut kalimat yang terdengar seperti teguran.') +
        p('Rancangan yang kamu terima ikut menyembunyikan hal ini. Sepuluh nama berwarna merah membuat layar itu tampak wajar ketika penuh, padahal bagi bendahara, layar yang penuh merah adalah hari yang buruk. Keadaan yang ia harapkan malah tidak pernah digambar.') },
      { id: 'dua', title: 'Dua jenis nol yang harus dipisah', body:
        p('Ada jebakan lanjutan. Pada akun yang baru dibuat, daftar tunggakan juga kosong, tetapi alasannya lain: iurannya belum pernah diatur. Menulis “Semua iuran lunas” di sana sama saja memuji orang atas pekerjaan yang belum ia lakukan.') +
        screens('Layar Tunggakan, tiga makna', 'Dua yang pertama sama-sama nol baris. Aplikasi harus memeriksa apakah iuran sudah pernah dibuat.',
          { name: 'Belum diatur', state: 'empty', text: 'Atur iuran dulu supaya tunggakan terlihat', button: 'Atur iuran' },
          { name: 'Semua lunas', state: 'ok', text: 'Semua iuran bulan ini lunas' },
          { name: 'Gagal', state: 'error', text: 'Daftar tunggakan belum bisa dimuat', button: 'Coba lagi' }) +
        p('Keadaan ketiga paling berbahaya kalau tertukar. Kegagalan memuat yang tampil sebagai “semua lunas” bisa membuat bendahara melapor di rapat warga dengan angka yang salah. Untuk layar yang kosongnya berarti aman, pastikan tulisan aman hanya muncul setelah pemeriksaannya benar-benar berhasil.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        ol('Tanyakan pada diri sendiri: orang yang membuka layar ini berharap melihat isi, atau berharap melihat kosong?',
          'Kalau berharap kosong, tulis kalimat selesai. Sebut lingkupnya, misalnya “bulan ini” atau “di RT 04”, supaya tidak terbaca terlalu luas.',
          'Cari sebab lain yang juga menghasilkan nol baris: belum diatur, tersaring filter, atau tidak punya izin.',
          'Tentukan cara membedakannya di data. Untuk iuran, cukup ditanya apakah sudah pernah ada tagihan.',
          'Kirim kedua kalimatnya kepada perancang atau pemilik tiket. Dua kalimat lebih cepat dibahas daripada satu rapat.') +
        p('Kalau perbedaan sebabnya belum bisa dibaca dari data, mulai dengan kalimat yang netral dan benar: “Tidak ada tunggakan yang tercatat bulan ini.” Kalimat itu tidak memuji dan tidak menuduh. Setelah datanya bisa menjawab, barulah kamu berani menulis “semua lunas”.') },
      { id: 'nada', title: 'Seberapa gembira sebaiknya?', body:
        p('Karena ini kabar baik, godaannya adalah membuat perayaan: konfeti, piala, tepuk tangan. Bayangkan bendahara membuka layar itu setiap pagi. Hari pertama manis, hari kelima mengganggu.',
          'Kalimat tenang dengan informasi berikutnya lebih tahan lama: “Semua iuran bulan ini lunas. Tagihan berikutnya keluar tanggal 1.” Ia menenangkan, sekaligus menjawab kapan perlu datang lagi. Simpan perayaan untuk momen yang jarang, seperti pertama kali seluruh warga lunas.') },
      { id: 'cari', title: 'Cari saudaranya di aplikasimu', body:
        p('Layar semacam ini lebih banyak daripada dugaan. Keluhan yang belum ditangani, obat yang hampir kedaluwarsa, tugas terlambat, barang yang stoknya menipis, pesan yang belum dibaca. Semuanya daftar yang diharapkan kosong.',
          'Telusuri menumu dan tandai mana yang termasuk kelompok ini. Kalau semuanya memakai komponen kosong yang sama, kamu punya perbaikan kecil yang bisa mulai dikerjakan: beri komponen itu dua ragam, satu untuk “belum mulai” dan satu untuk “sudah beres”. Tiket berikutnya tinggal memilih.') +
        p('Sekalian periksa angka kecil di ikon menu. Lencana bertuliskan “0” pada menu Tunggakan meminta perhatian untuk sesuatu yang tidak perlu diperhatikan. Untuk daftar yang diharapkan kosong, lencana yang menghilang sudah menyampaikan kabar baiknya dengan sangat hemat.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w03-33-putuskan-sebelum-kebetulan',
    title: 'Kalau Kamu Tidak Memutuskan, Kode yang Memutuskan',
    excerpt: 'Setiap keadaan layar pasti punya tampilan, entah dirancang entah tidak. Kenali keputusan yang diambil diam-diam oleh kode, dan kapan membiarkannya boleh saja.',
    tags: ['Desain', 'Pengambilan keputusan'],
    lead: 'Tidak ada layar yang “belum punya tampilan”. Begitu orang sampai di sana, sesuatu akan muncul. Pertanyaannya hanya siapa yang memilihnya.',
    sections: [
      { id: 'prinsip', title: 'Bawaan juga sebuah keputusan', body:
        p('Seorang calon penumpang membuka aplikasi travel antarkota dan memilih rute yang jadwalnya gagal dimuat. Tidak ada yang pernah membicarakan keadaan ini. Tidak ada gambar, tidak ada tiket. Namun layar tetap menampilkan sesuatu: ruang putih di bawah judul “Jadwal”.',
          'Prinsipnya: ' + b('keputusan yang tidak diambil akan diambil oleh nilai bawaan.') + ' Kode menggambar apa pun yang tersisa ketika tidak ada perintah lain. Hasilnya kadang kebetulan bagus. Lebih sering ia mengatakan hal yang tidak pernah dimaksudkan siapa pun.') },
      { id: 'kebetulan', title: 'Seperti apa rupa kebetulan', body:
        table(['Yang tidak dibahas', 'Yang tampil', 'Yang dibaca penumpang'],
          ['Jadwal gagal dimuat', 'Halaman putih', 'Tidak ada mobil hari itu'],
          ['Harga belum datang', 'Rp0', 'Gratis?'],
          ['Nama sopir tidak ada', 'null', 'Aplikasinya rusak'],
          ['Kursi habis', 'Tombol mati tanpa teks', 'HP-ku bermasalah']) +
        p('Kolom ketiga menunjukkan harga sebenarnya. Orang tidak membaca kebetulan sebagai kebetulan. Mereka menganggap semua yang ada di layar sengaja diletakkan, lalu mengambil keputusan berdasarkan itu. Penumpang pertama akan memesan travel lain.') +
        p('Baris harga paling mahal akibatnya. Angka nol yang muncul karena data belum tiba terlihat persis seperti nol yang disengaja, dan loket nanti harus berhadapan dengan orang yang merasa dijanjikan perjalanan gratis.') },
      { id: 'kenapa', title: 'Kenapa keputusannya terlewat', body:
        p('Biasanya tidak ada yang menolak membahasnya. Perancang mengira pembuat kode akan bertanya kalau perlu. Pembuat kode mengira kalau penting pasti ada gambarnya. Penguji mengira tampilan putih itu disengaja karena tidak ada catatan yang berkata lain.',
          'Setiap anggapan masuk akal bila berdiri sendiri. Digabungkan, ketiganya membentuk celah tempat keputusan jatuh tanpa suara. Itu sebabnya pertanyaan yang tertulis lebih kuat daripada orang yang teliti: ia tidak bergantung pada siapa yang sedang bertugas.') +
        p('Celah ini makin lebar ketika orang bekerja di waktu berbeda. Perancang sudah pindah ke proyek lain saat kode ditulis, dan penulis kode sedang cuti saat pengujian berlangsung. Tanpa catatan, tidak ada lagi yang bisa ditanya apakah halaman putih itu pilihan atau kelupaan.') },
      { id: 'murah', title: 'Kenapa lebih murah di awal', body:
        p('Memutuskan di awal berarti menulis satu kalimat. Memutuskan setelah rilis berarti membaca keluhan, mencari penyebab, mengingat lagi kode yang sudah dingin, mengubah, menguji, dan merilis ulang.') +
        dots('Usaha untuk keputusan yang sama', 'Perbandingan kasar dalam titik, tanpa pengukuran.',
          ['Saat membaca tiket', 1, 'Satu kalimat dan satu pertanyaan.'],
          ['Saat menulis kode', 2, 'Berhenti sebentar, menunggu jawaban.'],
          ['Saat pengujian', 3, 'Kode dibuka lagi, rilis tertahan.'],
          ['Setelah ada keluhan', 5, 'Mencari sebab, memperbaiki, menjelaskan.']) +
        p('Ada keuntungan lain yang jarang dihitung. Memikirkan keadaan gagal lebih dulu sering mengubah bentuk layar terisi. Kalau jadwal bisa gagal dimuat, mungkin nomor telepon loket perlu selalu terlihat, dalam keadaan apa pun.') },
      { id: 'lain', title: 'Bekerja juga di tempat lain', body:
        p('Area parkir yang tidak diberi garis tetap akan diparkiri, hanya polanya ditentukan mobil pertama. Rapat tanpa penentu keputusan tetap menghasilkan keputusan, biasanya milik orang yang paling lama bicara. Formulir yang kotak persetujuannya sudah tercentang mengumpulkan persetujuan dari orang yang tidak membacanya.',
          'Dalam setiap contoh, membiarkan terasa netral, padahal ada hasil tertentu yang diuntungkan. Mengetahui hal itu membuatmu lebih cepat bertanya, “Kalau kita diam, apa yang akan terjadi?”') },
      { id: 'batas', title: 'Memutuskan tidak berarti memperindah', body:
        p('Prinsip ini kadang disalahartikan sebagai kewajiban merancang semuanya sampai sempurna. Tidak perlu. Satu kalimat jelas dan satu tombol sudah merupakan keputusan yang baik. “Untuk sekarang, tampilkan teks polos” juga keputusan, asalkan ada yang mengucapkannya.',
          'Kamu juga tidak bisa meramalkan semua keadaan. Selalu ada kombinasi yang luput. Untuk itu sediakan satu penampung umum: pesan yang jujur bahwa ada yang tidak beres, cara mencoba lagi, dan catatan kesalahan yang sampai ke tim. Penampung membuat kebetulan yang tersisa setidaknya masih sopan.',
          'Cara mengujinya cepat. Tunjuk satu bagian layar dalam keadaan yang jarang, lalu tanyakan kepada tim, “Siapa yang memilih ini?” Kalau ada yang menjawab beserta alasannya, bagian itu dirancang. Kalau semua saling melihat, kodelah yang memilih.') +
        p('Kalau tidak yakin mana yang perlu dibahas, dahulukan keadaan yang bisa membuat orang mengambil keputusan keliru: harga, jadwal, ketersediaan kursi. Jarak antarbaris saat data hanya satu boleh diserahkan pada kebetulan untuk sementara, karena tidak ada penumpang yang ketinggalan mobil gara-gara itu.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w03-34-semua-layar-harus-lengkap',
    title: 'Mitos: Semua Layar Harus Lengkap Empat Keadaan',
    excerpt: 'Daftar periksa yang bagus bisa dipakai berlebihan. Kenali layar yang cukup dengan teks polos, dan pakai tenagamu untuk layar yang benar-benar dilewati orang.',
    tags: ['Prioritas', 'Proses kerja'],
    lead: 'Orang yang baru menemukan masalah layar kosong sering berubah menjadi penjaga yang galak. Setiap layar ditagih ilustrasi, kerangka, dan tombol. Beberapa di antaranya tidak pernah membutuhkannya.',
    sections: [
      { id: 'menarik', title: 'Kenapa aturan mutlak terasa aman', body:
        p('“Semua layar, tanpa kecuali” mudah diingat dan mudah diperiksa. Tidak perlu berdebat mana yang penting. Setelah berkali-kali kecolongan, tim juga ingin rasa aman, dan aturan tanpa pengecualian memberikannya.',
          'Ada unsur keadilan di sana. Kalau layarku harus lengkap, layarmu juga. Sayangnya pengguna tidak merasakan keadilan antarlayar. Mereka hanya merasakan layar yang sedang mereka buka.') +
        p('Daftar yang lengkap juga enak dipamerkan. Laporan “semua layar sudah punya empat keadaan” terdengar tuntas. Kalimat “dua layar pendaftaran sudah beres, sisanya sengaja sederhana” terdengar seperti pekerjaan yang belum selesai, walaupun mungkin lebih banyak menolong peserta.') },
      { id: 'biaya', title: 'Harga dari kelengkapan buta', body:
        p('Ambil aplikasi pengelola acara. Ada halaman Pendaftaran Peserta yang dipakai ribuan orang, dan ada halaman Pengaturan Warna Undangan yang dibuka panitia sekali. Kalau keduanya menerima perlakuan yang sama, tenaga tim habis di tempat yang salah.') +
        ul(b('Yang penting tertunda.') + ' Ilustrasi untuk halaman warna selesai, sementara pendaftaran yang gagal masih menampilkan kode kesalahan.',
          b('Daftar periksa menjadi formalitas.') + ' Orang mengisi “kosong: tidak ada data” hanya supaya kotaknya terisi.',
          b('Kode bertambah tanpa manfaat.') + ' Setiap cabang tampilan perlu diuji, diterjemahkan, dan dirawat.',
          b('Kepercayaan turun.') + ' Sekali orang merasa aturannya mengada-ada, mereka berhenti mematuhinya di layar yang membutuhkan juga.') +
        p('Biaya kedua layak diwaspadai karena sulit dibalik. Setelah terbiasa mengisi kotak tanpa berpikir, orang akan melakukan hal yang sama pada halaman pembayaran. Daftarnya terlihat lengkap, sementara pertanyaan yang seharusnya membuat mereka berhenti sudah kehilangan tenaganya.') },
      { id: 'pilah', title: 'Pilah berdasarkan dua hal', body:
        p('Cukup dua pertanyaan untuk membagi tenaga: apakah layar ini mengambil data, dan siapa yang melihatnya?') +
        quad('Seberapa dalam menggarapnya', 'Contoh untuk aplikasi acara. Pojok kanan atas mendapat perhatian penuh.', ['Isi tetap', 'Mengambil data'], ['Dilihat orang baru', 'Dilihat tim sendiri'],
          [['Info lokasi', 'Pastikan isinya benar'], ['Daftar acara', 'Empat keadaan, digarap rapi'], ['Panduan panitia', 'Teks polos'], ['Log pengiriman', 'Teks polos, gagal tetap jelas']]) +
        p('Pojok kanan bawah menyimpan satu pengecualian. Pada alat internal, keadaan kosong boleh sederhana, tetapi keadaan gagal tetap harus terbaca. Panitia yang mengira semua undangan terkirim padahal lognya gagal dimuat akan menyesal pada hari acara.') +
        p('Kalau dua orang menaruh layar yang sama di kotak berbeda, jangan buru-buru mencari siapa yang benar. Biasanya mereka membayangkan pemakai yang berbeda, dan perbedaan itu perlu dibicarakan lebih dulu.') },
      { id: 'cukup', title: 'Seperti apa “cukup” itu', body:
        stack('Tiga tingkat pengerjaan', 'Mulai dari dasar. Naik hanya kalau layarnya memang sering dilewati.',
          { name: 'Rapi', does: 'Kerangka meniru isi, kalimat diuji, ada ilustrasi ringan.', without: 'layar utama terasa kaku.' },
          { name: 'Menolong', does: 'Kalimat spesifik dan satu tombol.', without: 'orang baru tidak tahu mulai dari mana.' },
          { name: 'Jujur', does: 'Memuat, kosong, dan gagal bisa dibedakan.', without: 'orang mengambil kesimpulan yang salah.' }) +
        p('Untuk hampir semua layar yang mengambil data, lapisan dasar layak dijaga. Biayanya kecil kalau kamu punya satu komponen bersama. Lapisan teratas adalah pilihan, dan sah untuk ditolak.') +
        p('Pakai tingkatan ini sebagai bahasa bersama saat membahas tiket. “Halaman daftar acara naik ke rapi, log cukup jujur” lebih cepat dipahami daripada berdebat apakah sebuah layar sudah bagus. Tingkatannya juga boleh naik belakangan, ketika ternyata halaman itu ramai dibuka.') },
      { id: 'benar', title: 'Kapan aturan mutlak ada benarnya', body:
        p('Di beberapa tempat, kelengkapan penuh memang pantas diwajibkan. Layar yang menampilkan uang, hasil pemeriksaan kesehatan, atau status keselamatan tidak boleh membiarkan orang menebak arti sebuah ruang kosong. Komponen bersama yang dipakai puluhan layar juga layak digarap lengkap, karena sekali dikerjakan semuanya ikut menikmati.',
          'Tim yang sangat baru dengan kebiasaan ini mungkin juga terbantu oleh aturan kaku selama beberapa waktu, seperti roda bantu pada sepeda. Tentukan kapan dilepas.') },
      { id: 'sengaja', title: 'Tulis pengecualiannya', body:
        p('Beda antara melewatkan dan memutuskan untuk tidak mengerjakan hanyalah satu baris catatan:') +
        quote('“Halaman Pengaturan Warna: kosong memakai teks polos, tanpa ilustrasi. Hanya dibuka panitia, sekali per acara.”') +
        p('Dengan catatan itu, orang yang datang belakangan tahu bahwa kesederhanaannya disengaja. Kalau suatu hari halaman tersebut dibuka untuk semua peserta, alasannya gugur, dan keputusan bisa ditinjau tanpa mencari siapa yang lalai.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w03-35-empat-pertanyaan-di-tiket',
    title: 'Mengisi Empat Keadaan Layar Langsung di Tiket',
    excerpt: 'Templat pendek untuk ditempel di tiket layar berikutnya, dicontohkan penuh pada layar riwayat perjalanan ojek dari jawaban mentah sampai bahan uji.',
    tags: ['Panduan', 'Proses kerja'],
    lead: 'Kertas di samping monitor hanya membantu orang yang duduk di depannya. Begitu jawabannya masuk ke tiket, perancang, penguji, dan kamu tiga bulan lagi ikut terbantu.',
    sections: [
      { id: 'templat', title: 'Templatnya', body:
        p('Salin bagian ini ke tiket apa pun yang menghasilkan layar dengan data. Bentuknya sengaja polos supaya bisa ditempel di alat mana saja.') +
        table(['Keadaan', 'Yang dijawab', 'Bentuk jawaban'],
          ['Memuat', 'Apa yang terlihat sebelum jawaban datang?', 'Satu kalimat'],
          ['Kosong', 'Apa langkah pertama pengguna?', 'Judul, alasan, tombol'],
          ['Gagal', 'Apa pesannya, di mana tombol ulangnya?', 'Pesan dan tombol'],
          ['Terisi', 'Kalau isinya satu? Kalau seribu?', 'Dua kalimat']) +
        p('Batasi waktumu, misalnya sepuluh menit. Kalau satu keadaan butuh lebih lama, itu tanda ada pertanyaan untuk orang lain, jadi tulis pertanyaannya dan lanjutkan.') },
      { id: 'mentah', title: 'Langkah 1: jawab mentah', body:
        p('Contohnya tiket “Buat layar Riwayat Perjalanan” di aplikasi ojek. Rancangannya menampilkan delapan perjalanan. Jawaban putaran pertamamu mungkin seperti ini:') +
        ul('Memuat: kerangka beberapa baris perjalanan.',
          'Kosong: “Belum ada perjalanan.” Tombol “Pesan ojek”.',
          'Gagal: “Riwayat belum bisa dimuat.” Tombol “Coba lagi”.',
          'Terisi, satu: tampil biasa. Terisi, seribu: eh, ini dimuat semua sekaligus?') +
        p('Kata “eh” boleh ditinggalkan di tiket. Justru di sana letak nilainya. Kamu baru saja menemukan bahwa pelanggan lama punya riwayat bertahun-tahun, dan rancangan tidak menyebut cara menampilkannya.') +
        p('Perhatikan juga kotak kosongnya. “Belum ada perjalanan” dengan tombol “Pesan ojek” sudah masuk akal, tetapi belum menjelaskan kenapa orang perlu peduli pada layar ini. Tandai dengan satu kata, misalnya “manfaat?”, lalu teruskan. Putaran pertama bertugas menemukan lubang, menambalnya urusan putaran berikutnya.') },
      { id: 'tanya', title: 'Langkah 2: kirim satu pertanyaan per celah', body:
        p('Jangan kirim keempat jawaban sambil bertanya “gimana?”. Kirim celahnya saja, disertai usul yang bisa langsung disetujui.') +
        chat('Tanya dengan usul', 'Usul membuat orang bisa menjawab satu kata.',
          { who: 'Kamu', text: 'Riwayat bisa sampai ratusan. Usulku tampil 20 terbaru, lalu “Muat lagi”. Setuju?', me: true },
          { who: 'Perancang', text: 'Setuju. Tapi kelompokkan per bulan ya.' },
          { who: 'Kamu', text: 'Sip. Kalau bulan ini belum ada perjalanan, judul bulannya kusembunyikan.', me: true }) +
        p('Percakapan tiga baris ini menggantikan satu perombakan. Salin hasilnya ke tiket, sebab keputusan yang hanya hidup di obrolan akan hilang sebelum pengujian.') },
      { id: 'jadi', title: 'Langkah 3: rapikan jadi jawaban akhir', body:
        table(['Keadaan', 'Jawaban akhir di tiket'],
          ['Memuat', 'Empat kerangka baris. Judul langsung tampil.'],
          ['Kosong', '“Belum ada perjalanan. Riwayat dan struknya akan muncul di sini.” Tombol: Pesan ojek.'],
          ['Gagal', '“Riwayat belum bisa dimuat. Periksa internet, lalu coba lagi.” Tombol: Coba lagi.'],
          ['Satu', 'Satu baris dengan judul bulannya.'],
          ['Banyak', '20 terbaru, per bulan, tombol Muat lagi. Kalau muat lanjutan gagal, daftar lama tetap ada.']) +
        p('Kalimat terakhir pada baris Banyak lahir dari menggabungkan dua kotak: apa yang terjadi kalau isinya banyak ' + b('dan') + ' permintaan berikutnya gagal? Setelah keempatnya terjawab, luangkan semenit untuk mencari gabungan seperti ini.') +
        p('Tulis kalimatnya persis seperti yang akan tampil di layar, lengkap dengan tanda petik. Jawaban seperti “tampilkan pesan yang ramah” hanya memindahkan keputusan ke orang berikutnya, dan orang berikutnya biasanya sedang terburu-buru.') },
      { id: 'uji', title: 'Langkah 4: ubah menjadi bahan uji', body:
        p('Jawaban yang baik bisa langsung dipakai untuk memeriksa hasilnya, tanpa menulis dokumen kedua.') +
        checks('Uji Riwayat Perjalanan',
          'Jaringan diperlambat: kerangka tampil, kalimat “belum ada” tidak berkedip.',
          'Akun baru: kalimat kosong dan tombol Pesan ojek muncul.',
          'Mode pesawat: pesan gagal tampil, tombolnya bekerja setelah internet kembali.',
          'Akun dengan satu perjalanan: judul bulan dan barisnya benar.',
          'Akun ratusan perjalanan: Muat lagi menambah baris tanpa menggandakan.') +
        p('Lakukan pemeriksaan ini sendiri sebelum menyerahkannya kepada penguji. Mode pesawat dan akun baru bisa dicoba dalam waktu singkat, dan temuan yang kamu tangkap sendiri tidak perlu melewati antrean laporan. Penguji pun bisa memakai waktunya untuk mencari hal yang tidak terpikir olehmu.') },
      { id: 'awet', title: 'Supaya templatnya bertahan', body:
        p('Pasang templat ini sebagai isian bawaan untuk tiket berjenis layar. Kebiasaan yang harus diingat setiap kali akan kalah oleh hari yang sibuk, sedangkan isian yang sudah tersedia hanya perlu dijawab atau dihapus.',
          'Izinkan jawaban “tidak berlaku” dengan alasan singkat. Layar yang seluruh isinya tersimpan di perangkat mungkin tidak punya keadaan menunggu jaringan. Kalau kebanyakan tiket berakhir dengan “tidak berlaku”, pasang templatnya hanya di jenis tiket yang tepat.',
          'Terakhir, sesekali bandingkan jawaban di tiket dengan layar yang sudah rilis. Selisihnya menunjukkan pertanyaan mana yang masih kurang tajam untuk timmu, dan kamu bebas menggantinya.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w03-36-satu-sore-satu-layar',
    title: 'Satu Sore, Satu Layar: Mana yang Kamu Perbaiki?',
    excerpt: 'Waktumu hanya cukup untuk membereskan satu layar kosong. Alasan di balik pilihanmu menunjukkan apa yang sebenarnya kamu jadikan ukuran penting.',
    tags: ['Evaluasi diri', 'Prioritas'],
    lead: 'Besok jadwalmu penuh lagi. Sore ini kosong, tidak ada rapat, dan kamu boleh memperbaiki tepat satu layar. Jangan pikirkan lama, sebutkan yang pertama terlintas.',
    sections: [
      { id: 'pertama', title: 'Tulis jawaban pertamamu', body:
        p('Tulis nama layarnya di kertas sebelum membaca lebih jauh. Pilihan pertama biasanya datang dari rasa, dan rasa itu berisi informasi. Kita akan memeriksanya, belum tentu mengubahnya.',
          'Sebagai teman berpikir, gunakan contoh aplikasi peminjaman buku untuk perpustakaan kampung. Kandidatnya tiga: Rak Pinjaman yang kosong untuk anggota baru, Hasil Pencarian yang nihil, dan Laporan Bulanan yang penuh angka nol.') },
      { id: 'alasan', title: 'Kenapa layar itu?', body:
        p('Sekarang lengkapi kalimat ini: “Aku memilih layar itu karena …” Jawabannya biasanya jatuh ke salah satu kelompok berikut.') +
        ul(b('“Paling sering dilihat.”') + ' Ukuranmu adalah jangkauan. Periksa sumbernya: dari angka pemakaian, atau dari seringnya kamu sendiri membukanya? Layar favorit tim belum tentu layar favorit anggota.',
          b('“Paling membingungkan.”') + ' Ukuranmu adalah hambatan. Tanyakan siapa yang bingung dan kapan terakhir terjadi. Kalau ada kejadian nyata, alasanmu kuat.',
          b('“Aku malu melihatnya.”') + ' Ukuranmu adalah kebanggaan kerja. Itu bahan bakar yang bagus, tetapi rasa malu lebih sering tertuju pada layar yang jelek daripada yang menghalangi.',
          b('“Paling gampang.”') + ' Ukuranmu adalah peluang selesai. Untuk satu sore, ini alasan yang sah, asalkan orang lain juga merasakan hasilnya.') +
        p('Boleh juga memilih karena dua alasan sekaligus. Yang perlu diwaspadai hanyalah alasan yang disamarkan: kamu menyebut “paling sering dilihat”, padahal sebenarnya layar itu yang paling menyenangkan untuk digambar ulang. Tidak ada yang salah dengan rasa senang, asalkan kamu menyebutnya dengan nama yang benar.') },
      { id: 'timbang', title: 'Adu tiga kandidat', body:
        p('Pasang kandidatmu dalam tabel kecil. Isi dengan kata, jangan berpura-pura punya angka yang tidak pernah kamu ukur.') +
        table(['Layar', 'Siapa yang lewat', 'Kalau dibiarkan', 'Muat satu sore?'],
          ['Rak Pinjaman', 'Semua anggota baru', 'Tidak tahu cara meminjam', 'Ya'],
          ['Hasil Pencarian', 'Siapa pun yang salah ketik', 'Mengira bukunya tidak ada', 'Sebagian'],
          ['Laporan Bulanan', 'Satu pengurus', 'Bertanya lewat telepon', 'Ya']) +
        p('Di contoh ini Rak Pinjaman menang tanpa perdebatan panjang. Punyamu mungkin tidak sejelas itu. Kalau dua kandidat seimbang, pilih yang lebih dekat ke pendaftaran. Orang yang lolos dari layar awal masih punya kesempatan menemui layar yang lain.') +
        p('Kolom ketiga biasanya paling menentukan. Kesulitan yang berakhir dengan telepon masih memberimu kabar. Kesulitan yang berakhir dengan orang diam-diam pulang tidak meninggalkan jejak, jadi beri bobot lebih pada baris semacam itu meskipun tidak ada yang mengeluhkannya.') },
      { id: 'jujur', title: 'Kalau pilihanmu berubah', body:
        ul(b('Pilihannya tetap sama.') + ' Bagus, sekarang kamu punya alasan yang bisa diceritakan ke orang lain, tidak sebatas selera.',
          b('Pilihannya bergeser.') + ' Simpan pilihan pertama di daftar berikutnya. Perhatikan apa yang menarikmu ke sana, sebab tarikan yang sama akan muncul lagi saat menyusun prioritas fitur.',
          b('Kamu tidak punya kandidat.') + ' Mungkin aplikasimu memang rapi. Mungkin juga kamu belum melihatnya dengan akun kosong. Pakai satu sore ini untuk mencarinya, dan itu sudah hasil.',
          b('Kandidatnya belasan.') + ' Jangan membuat proyek besar bernama “perbaikan layar kosong”. Proyek semacam itu mudah ditunda. Kerjakan satu, lalu jadikan contoh.') },
      { id: 'sore', title: 'Pakai sorenya sampai habis', body:
        story('Satu sore untuk Rak Pinjaman', 'Contoh pembagian waktu. Sisakan ruang untuk mencoba bersama orang lain.',
          { at: '13.00', title: 'Lihat dengan akun baru', text: 'Simpan tangkapan layar sebagai pembanding.' },
          { at: '13.20', title: 'Tulis kalimatnya', text: '“Belum ada buku yang kamu pinjam. Cari judul, lalu ambil di perpustakaan.”' },
          { at: '14.00', title: 'Pasang dan bedakan', text: 'Memuat, kosong, dan gagal tidak lagi tampil sama.', tag: 'bagian terlama' },
          { at: '16.00', title: 'Minta satu orang mencoba', text: 'Beri tujuan, jangan beri petunjuk.' },
          { at: '16.30', title: 'Rilis atau ajukan', text: 'Sertakan gambar sebelum dan sesudah.', mood: 'up' }) +
        p('Kalau pada pukul empat pembedaan statusnya belum selesai, potong lingkupnya dan jangan potong percobaannya. Merilis kalimat kosong yang benar sambil menunda ilustrasi masih menolong anggota baru. Merilis semuanya tanpa pernah dilihat orang lain berarti kamu kembali mengandalkan matamu sendiri.') },
      { id: 'langkah', title: 'Pesan untuk satu orang', body:
        p('Langkah terakhirnya pendek. Tulis nama layar dan kalimat baru yang akan kamu pasang, lalu kirim ke satu rekan dengan pertanyaan: “Kalau ini terbuka di HP-mu, kamu akan menekan apa?”',
          'Begitu ada orang lain yang melihat kalimat itu, layarnya sudah mulai berpindah dari niat menjadi pekerjaan. Dan kalau sore kosong itu ternyata tidak pernah datang, kalimatnya tetap tersimpan di sana, siap dipasang pada sela berikutnya.') },
    ],
  },
];
