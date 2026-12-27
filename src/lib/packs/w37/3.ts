import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, iceberg, quad, range, screens } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w37-13-satu-aturan-empat-aplikasi',
    title: 'Satu Aturan Baru, Empat Aplikasi yang Kena',
    excerpt: 'Aturan yang tampak seperti pekerjaan sehari sering berlaku untuk seluruh akun. Cara menghitung siapa saja yang terdampak sebelum menyebut taksiran.',
    tags: ['Estimasi', 'Kebijakan'],
    lead: 'Kamu membaca aturannya sambil membayangkan satu aplikasi, yaitu yang kamu kerjakan setiap hari. Aturannya sendiri tidak pernah menyebut aplikasi yang mana.',
    sections: [
      { id: 'bayang', title: 'Aplikasi yang muncul di kepalamu', body:
        p('Sebuah jaringan apotek menerima pengumuman: aplikasi yang memakai kamera harus menjelaskan alasannya kepada pengguna dan mengisi formulir di toko aplikasi. Kamu langsung membayangkan aplikasi pelanggan, yang memotret resep. Tambah satu layar penjelasan, isi formulir, selesai. Sehari.',
          'Taksiran itu masuk akal untuk aplikasi yang kamu bayangkan. Masalahnya, pengumuman tersebut ditujukan kepada akun, dan akun apotek itu memuat empat aplikasi. Tiga lainnya tidak muncul di kepalamu karena sudah lama tidak ada yang mengeluhkannya.',
          'Ini kekeliruan yang sangat manusiawi. Otak mengisi kata “aplikasi” dengan contoh terdekat. Karena contoh terdekat biasanya paling terawat, taksiranmu dibangun dari kasus termudah.') },
      { id: 'empat', title: 'Keempatnya, dibuka satu per satu', body:
        p('Setelah semua aplikasi di akun itu didaftar dan dibuka, gambarnya berubah:') +
        table(['Aplikasi', 'Kenapa memakai kamera', 'Keadaannya'],
          ['Pelanggan', 'Memotret resep', 'Terawat, rilis tiap bulan'],
          ['Kasir', 'Memindai kode batang obat', 'Terawat, dipakai di semua cabang'],
          ['Kurir', 'Memotret bukti serah terima', 'Fotonya tersimpan di galeri HP kurir'],
          ['Stok opname', 'Tidak ada yang ingat', 'Rilis terakhir dua tahun lalu']) +
        p('Bunyi aturannya sama persis untuk keempat baris. Pekerjaannya berlainan. Aplikasi kasir cukup diberi penjelasan. Aplikasi kurir menyimpan foto berisi nama dan alamat pelanggan di HP pribadi, sehingga alasan yang jujur di formulir akan memunculkan pertanyaan baru tentang penyimpanan. Aplikasi stok opname bahkan belum tentu bisa dibangun ulang.',
          'Taksiran sehari tadi hanya sah untuk baris pertama. Mengalikannya dengan empat pun tetap keliru, sebab yang berbeda adalah jenis pekerjaannya.') +
        p('Ada pelajaran tambahan di kolom tengah. Tiga alasan bisa disebut dalam satu napas, sedangkan yang keempat tidak ada yang ingat. Kalau tim sendiri tidak tahu kenapa aplikasinya memakai kamera, formulir ke toko tidak mungkin diisi dengan jujur. Pekerjaan pertamanya adalah bertanya kepada petugas stok, dan itu butuh satu telepon, belum menyentuh kode.') },
      { id: 'ukuran', title: 'Menyebut angka tanpa berbohong', body:
        p('Setelah dibuka, masing-masing aplikasi mendapat rentang sendiri. Lebar rentang menunjukkan seberapa banyak yang masih gelap.') +
        range('Taksiran per aplikasi', 'Angka contoh. Rentang yang lebar meminta penyelidikan, belum meminta pengerjaan.', 'hari', 15,
          { name: 'Pelanggan', from: 1, to: 2 },
          { name: 'Kasir', from: 1, to: 2 },
          { name: 'Kurir', from: 3, to: 7, note: 'cara simpan foto ikut berubah' },
          { name: 'Stok opname', from: 1, to: 15, note: 'belum tentu bisa dibangun' }) +
        p('Rentang satu sampai lima belas hari terdengar memalukan untuk diucapkan. Ucapkan saja, disertai sebabnya. “Aku belum tahu apakah kodenya bisa dibangun, besok sore ada jawabannya” adalah taksiran yang jujur dan punya batas waktu. Angka tunggal yang rapi akan membuat orang mengira semuanya sudah diperiksa.') +
        p('Rentang juga membantu orang lain mengambil keputusan. Pengelola apotek yang melihat baris Stok opname bisa langsung bertanya apakah aplikasi itu masih dipakai. Pertanyaan sebaik itu tidak akan muncul kalau yang ia terima hanya satu angka total.') },
      { id: 'lupa', title: 'Aplikasi yang tidak muncul di rapat', body:
        p('Aplikasi keempat selalu ada dalam berbagai rupa. Aplikasi untuk acara tahun lalu yang masih tayang. Versi khusus untuk satu klien. Alat internal yang dibuat orang magang dan dipakai gudang setiap hari. Mereka tidak punya jadwal rilis, sehingga tidak pernah disebut ketika tim membicarakan rilis.',
          'Cara menemukannya sederhana: buka daftar aplikasi langsung dari akun tokonya, jangan dari ingatan atau papan tugas. Lakukan hal yang sama untuk layanan lain. Aturan sertifikat berlaku untuk semua domain di akun, aturan pengiriman SMS berlaku untuk semua sistem yang memakai kunci itu, termasuk skrip kecil di komputer bagian keuangan.',
          'Saat menemukan aplikasi yang tidak dipakai siapa pun, kamu mendapat pilihan yang menyenangkan. Mungkin ia tidak perlu disesuaikan. Mungkin sudah waktunya ditarik.') },
      { id: 'batas', title: 'Kapan cukup satu yang diperiksa', body:
        p('Kalau akunmu memang hanya berisi satu aplikasi, langsung buka aplikasinya. Kalau beberapa aplikasi dibangun dari kode yang sama dan hanya berbeda logo, periksa satu dengan teliti, lalu pastikan sisanya memang masih memakai versi kode yang sama. Kata “memang masih” perlu dibuktikan, karena satu klien biasanya pernah meminta pengecualian.',
          'Selebihnya, tahan taksiranmu sampai semua nama tercatat. Kalimat yang bisa kamu pakai saat ditanya: “Aturannya berlaku untuk ' + b('semua aplikasi di akun kita') + '. Aku daftar dulu yang kena, sore ini kukirim.” Pendek, tidak menakutkan, dan mencegah angka sehari itu telanjur masuk ke rencana orang lain.') +
        p('Terakhir, simpan daftar aplikasi yang baru kamu buat itu. Aturan berikutnya pasti datang, dan daftar siapa saja yang ada di akun adalah bagian yang tidak perlu diulang dari nol. Cukup perbarui ketika ada aplikasi baru atau ada yang ditarik.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w37-14-tombol-build-lalu-layar-merah',
    title: 'Tekan Build di Kode Lama, Lalu Layarnya Merah',
    excerpt: 'Perubahannya cuma satu baris, tetapi aplikasi lama itu menolak dibangun. Apa yang sedang terjadi, dan bagaimana mengisi sepuluh menit pertamanya?',
    tags: ['Aplikasi Lama', 'Build'],
    lead: 'Kamu mengunduh kodenya, membukanya, menekan Build, lalu pergi mengambil minum. Saat kembali, ada puluhan baris merah dan belum satu huruf pun kamu ubah.',
    sections: [
      { id: 'adegan', title: 'Aplikasi yang tidak pernah rewel', body:
        p('Ini aplikasi pencatat kunjungan posyandu. Kader memakainya setiap bulan untuk menulis berat badan balita. Rilis terakhirnya hampir dua tahun lalu, dan sejak itu tidak ada keluhan. Orang menyebutnya stabil.',
          'Sekarang ada aturan yang mewajibkan satu penyesuaian kecil. Kamu memilih mengerjakannya sore ini karena kelihatannya paling ringan. Lalu layarnya merah.') +
        screens('Aplikasi yang sama, dua layar', 'Yang dilihat kader tidak memberi petunjuk tentang yang dilihat programmer.',
          { name: 'HP kader', state: 'ok', text: 'Data tersimpan' },
          { name: 'Laptopmu', state: 'error', text: 'Build gagal', button: 'Coba lagi' }) +
        p('Kedua layar itu benar. Aplikasi yang sudah terpasang tidak membutuhkan alat pembangunnya lagi, sehingga ia bisa berjalan tenang bertahun-tahun sementara kemampuan tim untuk mengubahnya perlahan hilang.') },
      { id: 'sebab', title: 'Kodenya diam, sekitarnya bergerak', body:
        p('Tidak ada yang merusak kodenya. Yang berubah adalah segala hal di sekelilingnya. Alat pembangun di laptopmu sudah versi baru. Salah satu pustaka tidak lagi tersedia di alamat lama. Berkas pengaturan yang tidak ikut disimpan di gudang kode hanya ada di laptop orang yang sudah pindah.') +
        ul(b('Versi alat.') + ' Pesannya menyebut versi yang tidak cocok atau tidak didukung.',
          b('Pustaka hilang.') + ' Pesannya berupa gagal mengunduh atau tidak ditemukan.',
          b('Berkas rahasia tidak ada.') + ' Pesannya menyebut berkas pengaturan, kunci, atau variabel kosong.',
          b('Kunci penanda tangan hilang.') + ' Biasanya baru ketahuan di akhir, ketika versi rilis hendak dibuat.') +
        p('Sebab keempat paling serius. Tiga yang pertama bisa diatasi dengan kesabaran, sedangkan kunci yang hilang harus diurus lewat pemilik akun toko, dan prosesnya bisa memakan hari.') },
      { id: 'tanda', title: 'Tanda yang bisa dibaca dari luar', body:
        p('Kamu sering bisa menebak nasib tombol Build sebelum menekannya. Lihat umur perubahan terakhir di gudang kode. Lihat apakah petunjuk menjalankannya menyebut versi alat. Tanyakan siapa yang terakhir merilis, dan apakah laptopnya masih ada. Kalau ketiga jawabannya mengangkat bahu, sediakan waktu jauh lebih banyak daripada ukuran perubahannya.') +
        p('Tanda lain yang halus adalah cara orang membicarakannya. Aplikasi yang disebut “jangan disentuh, nanti rusak” biasanya sudah lama tidak bisa dibangun oleh siapa pun. Rasa takut itu berisi informasi, jadi tanyakan dari mana asalnya sebelum mengabaikannya.') },
      { id: 'sepuluh', title: 'Sepuluh menit di depan layar merah', body:
        p('Godaan terbesarnya adalah memperbarui semuanya sekaligus. Jangan. Kalau sepuluh hal berubah bersamaan, kamu tidak akan tahu mana yang menyembuhkan dan mana yang merusak.') +
        story('Membaca sebelum memperbaiki', 'Tujuannya mengenali jenis kegagalan. Perbaikannya menyusul.',
          { at: 'Menit 0–2', title: 'Simpan pesannya', text: 'Salin seluruh keluaran ke berkas. Pesan ini akan hilang setelah percobaan kedua.' },
          { at: 'Menit 2–4', title: 'Cari galat pertama', text: 'Gulir ke atas. Baris merah terakhir sering cuma akibat.', tag: 'paling penting' },
          { at: 'Menit 4–6', title: 'Cari versi lamanya', text: 'Baca berkas kunci pustaka dan pengaturan alat di gudang kode.' },
          { at: 'Menit 6–8', title: 'Tanya orang terakhir', text: 'Satu pesan: versi alatnya apa, kuncinya disimpan di mana?' },
          { at: 'Menit 8–10', title: 'Kabari ukurannya berubah', text: 'Pekerjaan satu baris kini diawali pemulihan.', mood: 'down' }) +
        p('Kalau versi lamanya berhasil kamu ketahui, coba hidupkan keadaan lama dulu sampai aplikasinya terbangun tanpa perubahan apa pun. Dari titik hijau itulah kamu memperbarui satu per satu.') },
      { id: 'kabar', title: 'Mengatakannya kepada yang menunggu', body:
        p('Orang yang menunggu akan bingung mendengar aplikasi yang “baik-baik saja” ternyata tidak bisa diubah. Pakai perbandingan yang dekat: mobil yang lama terparkir masih tampak utuh, tetapi akinya sudah kosong.') +
        quote('“Aplikasinya masih aman dipakai kader. Yang rusak kemampuan kita membuat versi barunya, karena alatnya sudah berganti. Aku pulihkan dulu sampai bisa dibangun, batasnya dua hari. Kalau dua hari belum bisa, aku datang dengan pilihan lain.”') +
        p('Batas dua hari di pesan itu contoh, tetapi keberadaannya penting. Pemulihan kode lama bisa menelan waktu tanpa dasar kalau tidak diberi titik berhenti.') +
        p('Pilihan lain yang dimaksud bisa beragam: memindahkan fungsinya ke halaman web sederhana, meminta waktu tambahan, atau membangun ulang bagian yang benar-benar dipakai kader. Kamu belum perlu memilih sekarang. Cukup pastikan semua orang tahu bahwa pilihan itu akan dibicarakan pada hari kedua.') },
      { id: 'lepas', title: 'Kalau layarnya hijau', body:
        p('Kadang tombolnya langsung berhasil. Jangan berhenti di situ. Pasang hasilnya di satu HP dan jalankan alur utamanya, sebab kode yang terbangun belum tentu berperilaku sama. Periksa juga apakah kamu bisa membuat versi rilis, lengkap dengan kuncinya.',
          'Setelah semuanya terbukti, tulis versi alat yang kamu pakai di berkas petunjuk. Dua baris itu akan menyelamatkan sore seseorang di kemudian hari, dan orang itu bisa jadi kamu.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w37-15-aturan-sama-usaha-berbeda',
    title: 'Aturannya Sama, Usahanya Bisa Beda Jauh',
    excerpt: 'Satu kalimat kebijakan bisa berarti satu jam di satu aplikasi dan dua pekan di aplikasi lain. Yang menentukan ukurannya adalah jarak yang harus ditempuh.',
    tags: ['Estimasi', 'Analisis Dampak'],
    lead: '“Kalau yang satu sehari, yang empat berarti empat hari.” Perkalian itu rapi, mudah diucapkan di rapat, dan hampir tidak pernah cocok dengan kenyataan.',
    sections: [
      { id: 'jarak', title: 'Ukur jaraknya, abaikan panjang kalimatnya', body:
        p('Sebuah aturan menetapkan titik akhir yang sama untuk semua orang. Yang berbeda adalah titik awalnya. Besar pekerjaan ditentukan oleh jarak antara keadaan sekarang dan keadaan yang diminta, dan jarak itu tidak tertulis di dalam aturan.',
          'Misalnya aturan berbunyi: pengguna harus bisa menghapus akunnya sendiri. Aplikasi catatan yang menyimpan semua data di satu tempat mungkin selesai dalam beberapa jam. Aplikasi arisan yang punya riwayat uang, anggota lain, dan laporan bulanan harus memutuskan dulu apa arti “hapus” ketika giliran seseorang belum lunas. Kalimat aturannya sama sampai ke titik komanya.') },
      { id: 'faktor', title: 'Empat hal yang memanjangkan jarak', body:
        iceberg('Aturan satu kalimat', 'Yang tertulis sama untuk semua. Yang di bawah air berbeda di setiap aplikasi.', '“Pengguna bisa menghapus akunnya”',
          'Berapa banyak bagian yang memakai data itu', 'Seberapa sehat kodenya', 'Siapa yang harus ikut memutuskan', 'Seberapa sulit mengujinya') +
        ul(b('Kedalaman pemakaian.') + ' Fitur sampingan mudah disesuaikan. Fitur yang menjadi jantung aplikasi menyeret banyak hal.',
          b('Kesehatan kode.') + ' Aplikasi yang rutin dirilis siap menerima perubahan. Yang lama ditinggal harus dibangunkan dulu.',
          b('Jumlah pihak.') + ' Kalau jawabannya harus disetujui bagian hukum atau klien, kalender mereka ikut menjadi kalendermu.',
          b('Cara menguji.') + ' Sebagian hal bisa diuji di meja. Sebagian lagi menuntut orang berjalan membawa HP seharian.') +
        p('Perhatikan bahwa hanya satu dari empat hal itu yang berurusan dengan menulis kode. Itulah sebabnya programmer yang hanya melihat kode sering menaksir terlalu rendah.') },
      { id: 'lain', title: 'Aturan ramp di tiga bangunan', body:
        p('Bayangkan pemerintah kota mewajibkan semua layanan umum punya jalan landai untuk kursi roda. Kantor kelurahan yang lantainya sejajar halaman cukup memasang satu papan. Puskesmas dengan tiga anak tangga perlu mengecor semen selama beberapa hari. Perpustakaan tua di lantai dua, yang bangunannya dilindungi, harus berurusan dengan arsitek, izin cagar budaya, dan mungkin pindah ruangan.',
          'Tidak ada yang akan menaksir ketiganya dengan mengalikan biaya kelurahan. Kita bisa melihat tangganya. Pada aplikasi, tangganya tidak kelihatan dari luar, sehingga kesalahan yang mustahil terjadi pada bangunan menjadi biasa di ruang rapat.') },
      { id: 'lihat', title: 'Lima belas menit untuk melihat tangganya', body:
        p('Kamu tidak perlu meneliti berhari-hari untuk memperbaiki taksiran. Kunjungan singkat ke setiap aplikasi sudah memisahkan yang landai dari yang curam. Selama lima belas menit, cari jawaban untuk tiga hal: apakah aplikasi ini benar-benar terdampak, bagian mana yang tersentuh, dan apakah versi barunya masih bisa dibuat.') +
        vs('Dua cara menaksir empat aplikasi', 'Dikalikan', 'Dikunjungi',
          ['Buka satu aplikasi', 'Buka empat, masing-masing singkat'], ['4 × 1 hari = 4 hari', '1 jam + 1 hari + 6 hari + belum tahu'], ['Terdengar yakin', 'Terdengar jujur'], ['Kejutan muncul saat dikerjakan', 'Kejutan muncul dalam satu jam']) +
        p('Hasil “belum tahu” jangan dihapus dari daftar supaya totalnya tampak rapi. Justru baris itu yang paling butuh perhatian. Ubah menjadi pekerjaan kecil berbatas waktu, misalnya setengah hari khusus untuk mencari tahu.') +
        p('Catat juga apa yang membuatmu heran selama kunjungan. Rasa heran seperti “kok ini ada di sini?” sering menunjuk ke tangga yang tidak disebut siapa pun, dan akan lupa kamu ceritakan setelah pindah ke aplikasi berikutnya.') },
      { id: 'retak', title: 'Kapan perkalian masih boleh', body:
        p('Perkalian bekerja kalau titik awalnya memang seragam. Sepuluh situs cabang yang dibuat dari cetakan yang sama dan diperbarui bersama akan membutuhkan usaha yang mirip, bahkan makin cepat setelah yang ketiga. Syaratnya, keseragaman itu sudah dibuktikan dan tidak sekadar dipercaya.',
          'Untuk taksiran sangat awal, ketika orang hanya ingin tahu apakah ini urusan hari atau bulan, angka kasar juga boleh diberikan. Sertakan peringatan bahwa belum ada yang dibuka.',
          'Ada satu sisi lagi yang menggembirakan. Jarak bisa ternyata nol. Aplikasi yang kamu takuti kadang sudah memenuhi aturan sejak lama, atau tidak memakai bagian yang diatur. Kamu hanya akan mengetahuinya dengan berkunjung, dan lima belas menit itu menjadi penghematan terbesar di seluruh pekerjaan.') },
      { id: 'pegang', title: 'Kalimat untuk dibawa ke rapat', body:
        p('Ketika seseorang mengalikan, jawab dengan lembut: “Aturannya sama, titik awalnya beda. Beri aku satu jam untuk melihat keempatnya.” Satu jam hampir selalu diberikan. Setelah itu kamu kembali dengan empat angka yang berlainan, dan percakapannya bergeser dari “berapa lama?” menjadi “yang curam ini mau kita apakan?”') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w37-16-aplikasi-kita-tidak-minta-izin-itu',
    title: 'Mitos: “Aplikasi Kita Tidak Pernah Minta Izin Itu”',
    excerpt: 'Tidak ada fitur yang memakai lokasi, tetapi izinnya tetap tercantum. Izin bisa datang menumpang pustaka. Begini cara memeriksanya tanpa menebak.',
    tags: ['Izin Aplikasi', 'Pustaka'],
    lead: 'Kamu menulis sendiri hampir setiap layarnya. Wajar kalau kamu merasa tahu persis apa yang diminta aplikasimu. Toko aplikasi punya daftar yang sedikit berbeda.',
    sections: [
      { id: 'yakin', title: 'Dari mana keyakinannya datang', body:
        p('Pertanyaan “apakah aplikasi kita meminta lokasi?” dijawab dengan mengingat fitur. Aplikasi resep masakan: tidak ada peta, tidak ada toko terdekat, jadi tidak. Proses berpikir ini sangat masuk akal karena kamu mengenal aplikasimu lewat fiturnya.',
          'Sistem operasi mengenalnya lewat cara lain, yaitu berkas daftar izin di dalam paket yang dikirim. Isinya gabungan dari izin yang kamu tulis dan izin yang dibawa setiap pustaka yang kamu pasang. Ingatanmu hanya mencakup bagian pertama.') +
        chat('Dua jawaban untuk satu pertanyaan', 'Keduanya jujur. Yang dihitung oleh toko adalah jawaban kedua.',
          { who: 'Kamu', text: 'Aplikasi resep ini tidak pakai lokasi sama sekali.', me: true },
          { who: 'Paket rilis', text: 'Izin tercantum: internet, kamera, lokasi perkiraan.' }) +
        p('Kepercayaan diri ini makin kuat pada orang yang paling lama memegang aplikasinya. Ia ingat setiap keputusan besar, tetapi pemasangan pustaka jarang terasa sebagai keputusan besar. Satu baris ditambahkan pada suatu sore, fiturnya jalan, dan sore itu dilupakan.') },
      { id: 'jalan', title: 'Bagaimana izin bisa menumpang', body:
        p('Pada Android, setiap pustaka boleh membawa berkas manifesnya sendiri. Ketika aplikasi dibangun, semua manifes itu digabung menjadi satu. Kalau pustaka iklan atau analitik mencantumkan izin tertentu, izin itu ikut masuk tanpa kamu mengetik apa pun.',
          'Di iOS ceritanya sedikit berbeda, akibatnya mirip. Kode pustaka yang menyentuh data lokasi bisa membuat Apple meminta kalimat penjelasan izin, meskipun layarmu tidak pernah memintanya.',
          'Pustakanya sering dipasang untuk urusan yang sama sekali lain. Seseorang butuh fitur bagikan ke media sosial, memilih paket besar yang berisi belasan kemampuan, lalu hanya memakai satu. Fiturnya dihapus setahun kemudian, sedangkan paketnya tertinggal.') },
      { id: 'harga', title: 'Akibat menjawab dari ingatan', body:
        p('Misalkan kamu mengisi formulir kebijakan dengan “tidak memakai lokasi”, sementara paketmu mencantumkannya. Ketidakcocokan itu bisa membuat kiriman ditolak, dan penolakannya datang ketika kamu sudah merasa selesai. Satu putaran pemeriksaan terbuang untuk sesuatu yang bisa dilihat dalam lima menit.',
          'Pengguna juga ikut bertanya. Orang yang teliti membaca daftar izin sebelum memasang, dan aplikasi resep yang meminta lokasi tampak mencurigakan. Lebih dari itu, pustaka tersebut mungkin memang mengumpulkan data, dan kamu yang bertanggung jawab atasnya di mata pengguna.') +
        p('Bayangkan pula percakapannya dengan orang yang mengisi formulir. Ia bertanya kepadamu, kamu menjawab tidak ada, lalu ia menandatangani pernyataan itu atas nama perusahaan. Ketika terbukti keliru, namanya yang tercantum.') },
      { id: 'periksa', title: 'Tanyakan kepada paketnya', body:
        p('Periksa hasil akhir yang benar-benar dikirim ke toko. Untuk berkas APK, alat bawaan Android SDK bisa membacakannya:') +
        pre('apkanalyzer manifest permissions aplikasi-rilis.apk') +
        p('Kalau kamu hanya mengunggah berkas AAB, konsol toko menampilkan daftar izinnya pada rincian versi. Di Android Studio, tampilan manifes gabungan juga menunjukkan baris mana yang berasal dari pustaka mana. Di iOS, telusuri kunci penjelasan izin di berkas ' + c('Info.plist') + ' dan baca surel dari Apple setelah mengunggah.') +
        ol('Bandingkan daftar itu dengan fitur yang benar-benar ada.',
          'Untuk setiap izin yang tidak kamu kenali, cari pustaka pembawanya.',
          'Kalau pustakanya tidak terpakai, cabut. Ini pilihan paling bersih.',
          'Kalau masih terpakai tetapi izinnya tidak dibutuhkan, cari pengaturan resmi untuk mematikannya, atau hapus izinnya saat penggabungan manifes, lalu uji lagi fiturnya.') +
        p('Pengujian di langkah terakhir jangan dilewati. Pustaka yang kehilangan izinnya bisa diam saja, bisa juga berhenti mendadak di layar yang jarang dibuka.') },
      { id: 'benar', title: 'Kapan ingatanmu bisa dipercaya', body:
        p('Kalau aplikasinya kecil, hampir tanpa pustaka luar, dan kamu baru memeriksa paketnya bulan ini, jawaban dari ingatan kemungkinan besar benar. Begitu pula bila proses rilismu otomatis menolak izin baru yang belum disetujui. Dalam keadaan itu, ingatanmu ditopang pemeriksaan.',
          'Di luar itu, anggap ingatan sebagai dugaan awal. Ia membantu menentukan di mana harus mencari, dan tidak cukup untuk mengisi formulir resmi.') },
      { id: 'ganti', title: 'Kalimat penggantinya', body:
        p('Alih-alih “aplikasi kita tidak minta itu”, biasakan berkata: ' + b('“di versi terakhir yang kita kirim, izin itu tidak ada, barusan kucek.”') + ' Kalimatnya menyebut versi dan waktu pemeriksaan, sehingga orang lain tahu seberapa segar jawabannya.',
          'Sekalian, simpan daftar izin setiap rilis di samping catatan perubahannya. Saat rilis berikutnya memuat baris baru, kamu bisa langsung bertanya siapa yang membawanya. Pertanyaan itu jauh lebih mudah dijawab sehari setelah pustakanya dipasang daripada dua tahun kemudian, ketika toko aplikasi yang bertanya.',
          'Dan kalau hasil pemeriksaannya cocok dengan ingatanmu, nikmati rasa puasnya. Kamu benar, dan sekarang ada buktinya.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w37-17-tabel-dampak-satu-jam',
    title: 'Tabel Dampak dalam Satu Jam, dari Kosong sampai Jadi',
    excerpt: 'Satu baris per aplikasi, lima pertanyaan, satu tombol yang wajib ditekan. Ikuti contoh lembaga kursus dengan tiga aplikasi sampai tabelnya bisa dipakai.',
    tags: ['Analisis Dampak', 'Estimasi'],
    lead: 'Setelah aturan baru dibaca, pertanyaan pertama atasanmu pasti “berapa lama?”. Tabel ini membuatmu bisa menjawabnya dalam satu jam tanpa mengarang.',
    sections: [
      { id: 'kasus', title: 'Kasus dan pembagian waktunya', body:
        p('Sebuah lembaga kursus bahasa punya tiga aplikasi: Murid, Pengajar, dan Absensi yang berjalan di tablet depan kelas. Toko aplikasi mengumumkan bahwa pemberitahuan ke layar HP harus meminta persetujuan dengan cara baru, dan aplikasi harus dibangun dengan versi sistem yang lebih mutakhir.',
          'Sediakan enam puluh menit: sepuluh untuk membaca aturan, lima belas untuk setiap aplikasi, dan lima untuk merangkum. Pasang pengatur waktu. Tabel ini kehilangan gunanya kalau berubah menjadi penelitian dua hari.') },
      { id: 'baca', title: 'Langkah 1: ubah aturan menjadi pertanyaan ya atau tidak', body:
        p('Aturan ditulis dalam bahasa umum. Terjemahkan menjadi pertanyaan yang bisa dijawab dengan membuka aplikasi. Untuk kasus ini:') +
        ul('Apakah aplikasi mengirim pemberitahuan ke layar?', 'Kapan ia meminta persetujuannya sekarang?', 'Versi sistem berapa yang menjadi sasaran saat dibangun?') +
        p('Kalau ada kalimat aturan yang tidak bisa kamu ubah menjadi pertanyaan, tandai. Mungkin kalimat itu perlu ditanyakan ke pusat bantuan penyedia, dan jawabannya butuh waktu berhari-hari.') +
        p('Baca aturannya dari halaman resmi, jangan dari ringkasan di grup obrolan. Ringkasan sering menghilangkan pengecualian, dan pengecualian itulah yang kadang membebaskan satu aplikasi dari seluruh pekerjaan. Catat juga tanggal berlaku untuk aplikasi baru dan pembaruan aplikasi lama, karena keduanya bisa berbeda.') },
      { id: 'isi', title: 'Langkah 2: isi lima kolom', body:
        p('Buat satu baris per aplikasi, lalu isi dengan apa yang kamu lihat sendiri.') +
        table(['Kolom', 'Murid', 'Pengajar', 'Absensi'],
          ['Terdampak? Buktinya?', 'Ya, minta persetujuan saat dibuka', 'Ya, sama', 'Ya, versi sasarannya lama'],
          ['Fitur yang memakainya', 'Pengingat jadwal', 'Perubahan kelas', 'Tidak ada'],
          ['Rilis terakhir', 'Bulan lalu', 'Empat bulan lalu', 'Dua tahun lalu'],
          ['Bisa dibangun hari ini?', 'Ya', 'Ya, dengan peringatan', 'Tidak'],
          ['Siapa berhenti kalau tertahan?', 'Tidak ada, versi lama tetap jalan', 'Pengajar baru', 'Tidak ada, tabletnya sudah terpasang']) +
        p('Baris terakhir memerlukan ketelitian. Pembaruan yang tertahan biasanya tidak mematikan aplikasi yang sudah terpasang. Yang berhenti adalah kemampuanmu mengirim perbaikan, dan pada sebagian aturan, pemasangan baru di HP yang lebih mutakhir.') +
        p('Untuk kolom bukti, tulis sesuatu yang bisa dibuka orang lain: nama layar, potongan kode, atau tangkapan daftar izin. “Sepertinya kena” akan memicu pemeriksaan ulang oleh orang berikutnya, sehingga satu jammu terpakai dua kali. Kalau kamu menemukan hal aneh di luar aturan ini, simpan di catatan terpisah dan jangan diselidiki dulu.') },
      { id: 'build', title: 'Langkah 3: tekan tombolnya sungguhan', body:
        p('Kolom keempat hanya boleh diisi setelah kamu mengunduh kode terbaru ke folder bersih dan membangunnya. Ingatan “dulu bisa” tidak dihitung. Folder bersih penting karena laptopmu mungkin menyimpan berkas sisa yang membuat bangunannya berhasil hanya di tempatmu.',
          'Karena waktunya lima belas menit per aplikasi, mulai tombol Build lebih dulu, lalu isi kolom lain sambil menunggu. Kalau sampai batas waktunya belum selesai atau gagal, tulis “tidak” berikut galat pertamanya. Memperbaikinya sekarang akan menghabiskan jatah dua aplikasi berikutnya.') },
      { id: 'baca-hasil', title: 'Langkah 4: baca tabelnya', body:
        p('Letakkan setiap aplikasi di peta ini berdasarkan dua kolom terakhir.') +
        quad('Dari tabel ke tindakan', 'Bisa dibangun atau tidak, dan ada yang berhenti bekerja atau tidak.', ['Bisa dibangun', 'Tidak bisa'], ['Ada yang berhenti', 'Tidak ada'],
          [['Jadwalkan segera', 'Ukurannya jelas, akibatnya nyata.'], ['Selidiki hari ini', 'Akibat besar, belum bisa disentuh.'], ['Kerjakan santai', 'Ada ruang untuk rapi.'], ['Tanya dulu', 'Mungkin tidak perlu disesuaikan.']]) +
        p('Pengajar masuk ke kiri atas, Murid ke kiri bawah, Absensi ke kanan bawah. Untuk Absensi, pertanyaan yang benar adalah apakah aplikasi itu masih perlu ada di toko, mengingat tabletnya bisa dipasangi langsung.') +
        quote('“Tiga aplikasi kena. Pengajar dan Murid jelas, sekitar tiga hari masing-masing termasuk uji. Absensi belum bisa dibangun dan mungkin tidak perlu ada di toko, kuputuskan bareng pengelola besok. Angka ini dari pemeriksaan satu jam.”') +
        p('Perhatikan bahwa pesan itu memisahkan yang sudah jelas dari yang belum, lalu menyebut kapan sisanya terjawab. Atasanmu mendapat jawaban untuk “berapa lama?” tanpa kamu harus mengarang satu angka gabungan.') },
      { id: 'cek', title: 'Sebelum tabelnya dibagikan', body:
        checks('Tabel layak dibagikan kalau',
          'Daftar aplikasinya diambil dari akun toko.',
          'Setiap jawaban “terdampak” punya bukti yang bisa ditunjuk.',
          'Kolom Build diisi setelah tombolnya ditekan.',
          'Yang belum diketahui ditulis “belum tahu”.',
          'Tanggal pemeriksaannya tercantum.') +
        p('Kalau aplikasimu cuma satu, lewati tabelnya dan jawab kelima pertanyaan itu di dalam tiket. Kalau aplikasimu puluhan, jangan memaksa satu jam. Kelompokkan yang berasal dari kode yang sama, lalu ambil wakil dari setiap kelompok lebih dulu.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w37-18-merilis-ulang-besok-pagi',
    title: 'Kalau Besok Harus Merilis Ulang, Sanggupkah Kamu?',
    excerpt: 'Pilih aplikasi yang paling lama tidak disentuh dan bayangkan satu baris wajib berubah besok pagi. Enam pertanyaan akan menunjukkan apa yang pertama macet.',
    tags: ['Refleksi', 'Aplikasi Lama'],
    lead: 'Pikirkan aplikasi yang namanya jarang disebut. Ia masih terpasang di HP orang, masih bekerja, dan kamu belum membuka kodenya sejak entah kapan. Besok pagi ia butuh satu baris baru.',
    sections: [
      { id: 'pilih', title: 'Pilih satu, jangan yang favorit', body:
        p('Latihan ini hanya berguna kalau kamu memilih aplikasi yang membuatmu sedikit tidak nyaman. Biasanya itu aplikasi warisan dari rekan yang sudah pindah, alat internal untuk satu bagian, atau proyek klien yang sudah selesai dibayar.',
          'Tulis namanya dan siapa pemakainya. Kalau kamu tidak bisa menyebut satu pun pemakainya, itu pertanyaan pertama yang perlu dijawab, dan mungkin juga pertanyaan terakhir.') +
        p('Kerjakan sendirian lebih dulu, sebelum membawanya ke tim. Kalau dijawab beramai-ramai, selalu ada seseorang yang berkata “itu gampang” dan pertanyaannya berhenti di sana. Kertas tidak bisa memotong pembicaraanmu, dan jawaban yang kosong akan tetap kosong sampai kamu mengisinya.') },
      { id: 'enam', title: 'Enam pertanyaan, jawab dengan bukti', body:
        ol(b('Di mana kode versi yang sedang dipakai orang?') + ' Tunjuk tempatnya, lalu cocokkan nomor versinya dengan yang ada di toko.',
          b('Kapan terakhir kali seseorang membangunnya dari nol?') + ' Yang dihitung adalah laptop bersih, tanpa berkas sisa.',
          b('Siapa yang bisa merilis?') + ' Sebut nama, dan pastikan ia masih bisa masuk ke akunnya.',
          b('Kunci penanda tangannya di mana?') + ' Beserta kata sandinya.',
          b('Bagaimana kamu tahu versi barunya tidak merusak apa-apa?') + ' Uji otomatis, daftar alur, atau satu orang pemakai yang mau mencoba.',
          b('Bagaimana cara mundur kalau ternyata rusak?') + ' Ingat, di toko aplikasi versi lama tidak bisa begitu saja dipasang kembali ke HP orang.') +
        p('Beri tanda pada pertanyaan pertama yang jawabannya “kayaknya”. Di situlah besok pagi akan macet.') +
        p('Tidak perlu malu kalau tandanya jatuh di pertanyaan pertama. Aplikasi yang diserahterimakan dengan terburu-buru sering kehilangan jejak versinya, dan kamu baru saja menemukan hal itu pada hari yang tenang. Menemukannya ketika toko memberi waktu tiga hari akan terasa sangat berbeda.') },
      { id: 'arti', title: 'Membaca tempat macetnya', body:
        table(['Macet di…', 'Artinya', 'Langkah murahnya'],
          ['Pertanyaan 1', 'Kode dan kenyataan sudah berpisah', 'Tandai versi yang tayang di gudang kode'],
          ['Pertanyaan 2', 'Kemampuan mengubahnya belum terbukti', 'Coba bangun sekali, catat versi alatnya'],
          ['Pertanyaan 3 atau 4', 'Aplikasi bergantung pada satu orang', 'Tambah satu pemegang akses'],
          ['Pertanyaan 5', 'Setiap rilis adalah taruhan', 'Tulis lima alur yang wajib dicoba'],
          ['Pertanyaan 6', 'Belum ada rencana kalau gagal', 'Rilis bertahap ke sebagian kecil dulu']) +
        p('Macet di pertanyaan ketiga atau keempat layak didahulukan walaupun aplikasinya jarang berubah. Pustaka lama bisa diperbarui kapan saja. Orang yang memegang kunci bisa pergi, dan setelah ia pergi setahun, menemukannya kembali membutuhkan keberuntungan.') },
      { id: 'dua', title: 'Bagaimana kalau jawabannya aman semua', body:
        p('Bagus, dan patut dicurigai sebentar. Pilih satu jawaban lalu buktikan sekarang juga. Buka kode di folder baru dan tekan Build. Kalau berhasil, kamu punya hak penuh untuk tenang.') +
        vs('Tenang yang berbeda', 'Belum diuji', 'Sudah diuji',
          ['“Dulu bisa, kok”', '“Bisa, kucoba Selasa kemarin”'], ['Kuncinya ada di laptop lama', 'Kuncinya di pengelola kata sandi tim'], ['Aplikasinya stabil', 'Aplikasinya stabil dan bisa diubah']) +
        p('Baris terakhir menyimpan inti latihan ini. Kata stabil biasanya berarti tidak ada yang mengeluh. Itu kabar baik tentang hari ini, dan belum menjawab apa pun tentang besok pagi.') +
        p('Kalau hasil uji cobamu ternyata gagal, kamu juga untung. Kamu tahu sebabnya ketika tidak ada yang menunggu, sehingga bisa memperbaikinya dengan kepala dingin atau menjadwalkannya di sela pekerjaan lain.') },
      { id: 'relakan', title: 'Pilihan yang sering terlupa', body:
        p('Setelah menjawab, kamu mungkin sadar bahwa merawat aplikasi ini agar selalu siap dirilis tidak sepadan. Pemakainya tinggal sedikit, atau fungsinya sudah ada di tempat lain. Kesimpulan itu sah.',
          'Yang kurang sehat adalah keadaan di tengah: aplikasinya dianggap masih hidup, tetapi tidak ada yang sanggup mengubahnya. Para pemakainya percaya ada yang menjaga. Pilih salah satu dengan sadar. Rawat secukupnya, misalnya dibangun ulang setiap tiga bulan, atau rencanakan kepergiannya dan beri tahu pemakainya.') +
        p('Bicarakan pilihan ini dengan orang yang memakai atau membayar aplikasinya. Mereka mungkin punya alasan yang tidak kamu ketahui, misalnya laporan tahunan yang hanya dibuat sekali setahun dari aplikasi tersebut.') },
      { id: 'langkah', title: 'Satu langkah, paling lama setengah jam', body:
        p('Ambil langkah murah dari baris tempatmu macet dan kerjakan sebelum menutup laptop. Setelah itu tulis satu kalimat di berkas petunjuk aplikasinya: “Terakhir dibangun dari nol oleh [nama] pada [tanggal], memakai [versi alat].”',
          'Kalimat itu akan menua, dan memang begitu gunanya. Orang yang membacanya tahun depan bisa langsung menilai seberapa basi jawabannya, lalu memutuskan apakah perlu mencoba lagi sebelum menjanjikan sesuatu.') },
    ],
  },
];
