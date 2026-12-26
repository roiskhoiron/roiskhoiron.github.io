import { p, ul, ol, b, quote, table, vs, checks, story, iceberg, dots, receipt, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w11-19-dirancang-untuk-orang-duduk-tenang',
    title: 'Dirancang untuk Orang yang Sedang Duduk Tenang',
    excerpt: 'Kalendermu lengkap, tetapi pengguna memilih kolom catatan. Duduk di sampingnya setengah jam, dan selisih lima belas detik lawan dua menit langsung terlihat.',
    tags: ['Riset pengguna', 'UX'],
    lead: 'Ada hal tentang aplikasimu yang tidak akan muncul di grafik, di ulasan, atau di kotak saran. Ia baru kelihatan ketika kamu duduk di ruangan yang sama dengan orang yang memakainya.',
    sections: [
      { id: 'kursi', title: 'Kursi di pojok ruang les', body:
        p('Sore hari, di rumah seorang guru les matematika. Kamu duduk di kursi pojok dan sudah berjanji tidak akan membantu apa pun. Di meja, seorang murid sedang bergulat dengan soal pecahan.',
          'HP guru itu berbunyi. Orang tua murid minta jadwal Rabu dipindah ke Kamis. HP dijepit di antara telinga dan bahu, aplikasi buatanmu dibuka, lalu jarinya mengetik di kolom catatan: “Rab 4 Rafi ganti Kam 5”. Telepon ditutup. Ia kembali ke soal pecahan.',
          'Kira-kira lima belas detik. Kalender yang kamu kerjakan sebulan tidak disentuh sama sekali, dan menurut guru itu tidak ada yang aneh.') },
      { id: 'dua-menit', title: 'Pekerjaan yang sama lewat jalan resmi', body:
        p('Setelah les selesai, kamu meminta ia memindahkan jadwal yang sama lewat kalender. Tidak ada telepon, tidak ada murid, dua tangan bebas. Kondisinya jauh lebih ramah daripada tadi.') +
        story('Memindahkan satu jadwal lewat kalender', 'Angka waktunya contoh. Yang perlu diperhatikan adalah berapa kali ia harus berhenti dan memilih.',
          { at: 'Langkah 1–2', title: 'Cari jadwal hari Rabu', text: 'Buka harinya, gulir, temukan nama yang benar.' },
          { at: 'Langkah 3–4', title: 'Hapus, lalu yakinkan aplikasi', text: 'Muncul pertanyaan “Yakin?” untuk sesuatu yang hanya ingin dipindah.', mood: 'down' },
          { at: 'Langkah 5–9', title: 'Isi ulang dari nol', text: 'Pindah ke Kamis, tekan tambah, pilih murid, pelajaran, jam mulai, jam selesai.', mood: 'down' },
          { at: 'Langkah 10', title: 'Pilih warna', text: 'Ia berhenti dan bertanya, “Ini buat apa?”', tag: 'hampir dua menit' }) +
        p('Selisihnya sekitar delapan kali lipat. Tidak ada orang tua yang mau menunggu dua menit dalam diam di telepon, dan tidak ada anak yang tenang selama itu di meja belajar.',
          'Perhatikan juga letak masalahnya. Setiap langkah punya alasan yang masuk akal ketika dirancang satu per satu. Konfirmasi mencegah salah hapus, jam selesai berguna untuk laporan, warna membantu membaca minggu yang padat. Yang tidak pernah diperiksa adalah jumlahnya, dalam keadaan ketika jumlah itu terasa.') },
      { id: 'asumsi', title: 'Asumsi yang ikut tertanam', body:
        p('Kamu merancang kalender itu sambil duduk, dengan layar besar, tanpa ada yang menunggu jawabanmu. Tanpa sadar, keadaanmu sendiri ikut masuk ke rancangan. Hasilnya aplikasi yang nyaman untuk orang seperti kamu pada saat merancang.',
          'Kamu mungkin sudah pernah mengujinya, bahkan berkali-kali. Tetapi kamu menguji dengan pertanyaan “apakah jadwalnya berhasil pindah?” Jawabannya ya. Pertanyaan yang belum sempat diajukan adalah “apakah jadwalnya berhasil pindah sebelum lawan bicaranya kesal?”',
          'Itulah hasil utama dari duduk di samping pengguna. Kamu pulang membawa ' + b('keadaan') + ' yang selama ini tidak tertulis di dokumen mana pun: siapa yang menunggu, tangan mana yang bebas, dan apa yang sedang dikerjakan sebelum aplikasimu dibuka.') },
      { id: 'tahan', title: 'Kenapa kamu harus diam', body:
        p('Bagian tersulit dari kunjungan seperti ini adalah menahan mulut. Saat ia menekan tempat yang keliru, kamu ingin berkata “yang sebelah kanan”. Begitu kamu mengucapkannya, dua hal hilang: kamu tidak lagi tahu apakah ia akan menemukannya sendiri, dan ia mulai melirikmu setiap kali ragu.',
          'Diam juga menahanmu dari membela diri. Pertanyaan “ini buat apa?” terdengar seperti undangan untuk menjelaskan. Lebih berguna kalau kamu mencatat kalimatnya persis, lalu nanti bertanya apa yang ia harapkan muncul di sana.',
          'Tentu ada batasnya. Kalau pekerjaannya benar-benar terganggu, misalnya ia hampir menghapus data sungguhan, bantu saja. Kamu tamu di tempat kerjanya, dan hasil pengamatan tidak sebanding dengan jadwal yang berantakan.') },
      { id: 'bawa', title: 'Yang dibawa pulang', body:
        p('Kunjungan yang baik jarang menghasilkan daftar fitur. Ia menghasilkan satu atau dua kalimat yang mengubah cara kamu menilai fitur. Untuk kasus tadi, kalimatnya bisa berbunyi: “Pindah jadwal terjadi sambil menelepon, jadi harus selesai dalam dua puluh detik dengan satu tangan.”',
          'Kalimat semacam itu bisa dipakai untuk memeriksa rancangan apa pun setelahnya. Pilihan warna? Tidak muat dalam dua puluh detik, pindahkan. Konfirmasi hapus? Ganti dengan tombol urungkan, supaya orang yang yakin tidak perlu ditanya.') +
        vs('Tujuan yang ditulis ulang', 'Sebelum datang', 'Setelah datang',
          ['Kalender lengkap dan rapi', 'Jadwal pindah sambil menelepon'],
          ['Semua isian tersedia', 'Yang wajib cuma nama, hari, jam'],
          ['Lolos uji di meja', 'Lolos uji dengan satu tangan']) },
      { id: 'batas', title: 'Satu orang belum mewakili semua', body:
        p('Hati-hati dengan kebalikannya. Satu kunjungan memberimu dugaan yang kuat, belum kesimpulan. Bisa jadi guru lain bekerja di lembaga dengan petugas administrasi yang memang duduk tenang di depan komputer, dan kalendermu cocok sekali untuk mereka.',
          'Maka kunjungi dua atau tiga orang dengan cara kerja yang berbeda sebelum merombak banyak hal. Kalau tidak sempat datang, panggilan video dengan kamera diarahkan ke meja masih jauh lebih kaya daripada menebak dari kantor.',
          'Mulailah dengan satu orang yang memakai aplikasimu dengan cara yang tidak kamu mengerti. Tanyakan kapan ia paling sibuk, lalu minta izin duduk di pojok ruangan pada jam itu.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w11-20-lima-belas-detik-di-meja-laundry',
    title: 'Lima Belas Detik yang Membuatmu Berhenti Mencatat',
    excerpt: 'Kamu datang untuk melihat fiturmu dipakai. Yang terlihat malah jalan pintas yang jauh lebih cepat. Ini yang sebaiknya dilakukan di sepuluh menit berikutnya.',
    tags: ['Riset pengguna', 'Observasi'],
    lead: 'Pulpenmu sudah siap di atas kertas berjudul “masalah kecil”. Lalu orang yang kamu amati melakukan sesuatu dalam lima belas detik, dan kertas itu mendadak terasa salah judul.',
    sections: [
      { id: 'momen', title: 'Di balik meja laundry', body:
        p('Kamu duduk di kursi plastik dekat rak setrikaan. Aplikasi pencatat cucian buatanmu terbuka di tablet meja kasir. Pukul lima sore, orang pulang kerja mulai berdatangan, dan tiga orang sudah mengantre sambil memeluk kantong pakaian.',
          'Pelanggan pertama menaruh kantongnya. Petugas menimbang, menyobek secarik lakban kertas, menulis “Dewi 4,2 besok sore”, menempelkannya di kantong, lalu melempar kantong itu ke keranjang. Pelanggan berikutnya maju.',
          'Tabletnya tidak disentuh. Kamu tahu persis berapa layar yang seharusnya dilewati: pelanggan, jenis layanan, berat, parfum, waktu ambil, pembayaran, simpan. Kamu menghitungnya dalam hati, dan hitunganmu belum selesai ketika pelanggan kedua sudah pergi.') },
      { id: 'terjadi', title: 'Apa yang sedang kamu lihat', body:
        p('Reaksi pertama yang wajar adalah kecewa, disusul keinginan menjelaskan. Mungkin petugasnya belum tahu ada tombol pelanggan lama. Mungkin ia malas.',
          'Coba lihat dari meja itu. Ada orang yang menunggu, ada timbangan yang harus dikosongkan, dan tangannya memegang kantong basah. Lakban kertas itu memenuhi semua kebutuhan sore tersebut: tahu milik siapa, berapa beratnya, kapan diambil. Labelnya bahkan menempel pada barangnya, hal yang tidak bisa dilakukan tabletmu.',
          'Kamu sedang melihat patokan. Lima belas detik itu adalah kecepatan yang harus didekati rancanganmu, dan tiga keterangan di lakban itu adalah isi minimumnya.') +
        p('Bandingkan juga kapan masing-masing cara meminta perhatian. Lakban cukup disentuh sekali, lalu seluruh perhatian petugas kembali ke pelanggan. Aplikasimu meminta perhatian tujuh kali berturut-turut, dan setiap kali itu terjadi, pelanggan melihat dahi yang berkerut menatap layar.') },
      { id: 'tanda', title: 'Tanda bahwa kamu sedang di momen ini', body:
        ul('Orang yang kamu amati memakai alat lain tanpa ragu, seolah aplikasimu tidak ada di ruangan.',
          'Ia berkata “nanti saya masukkan” sambil menunjuk tablet. Artinya aplikasimu menjadi pekerjaan tambahan setelah pekerjaan aslinya selesai.',
          'Ia meminta maaf kepadamu. Orang meminta maaf ketika merasa tertangkap basah, dan setelah itu ia akan mulai berpura-pura rajin.',
          'Kamu mulai menyusun kalimat pembelaan di kepala, lengkap dengan alasan kenapa kolom parfum itu penting.') +
        p('Tanda ketiga dan keempat perlu ditangani cepat. Yang ketiga merusak pengamatan, yang keempat merusak pendengaranmu.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Dari kaget menjadi bahan', 'Pembagian menitnya contoh. Jangan memindahkan bagian bertanya ke depan.',
          { at: 'Menit 0–1', title: 'Jangan bereaksi', text: 'Tahan wajah dan suara. Lihat ke kertasmu, tulis jamnya.' },
          { at: 'Menit 1–4', title: 'Lihat tiga kali lagi', text: 'Sekali bisa kebetulan. Hitung waktu tiap pelanggan dengan jam dinding.' },
          { at: 'Menit 4–6', title: 'Salin isi jalan pintasnya', text: 'Tulis kata yang ia tulis, urutannya, dan apa yang ia lewatkan.', tag: 'paling berharga' },
          { at: 'Menit 6–8', title: 'Tenangkan orangnya', text: '“Kerjakan seperti biasa saja, Mbak. Saya justru ingin lihat yang biasa.”', mood: 'up' },
          { at: 'Menit 8–10', title: 'Tulis satu pertanyaan', text: 'Simpan sampai antrean habis, jangan diajukan sekarang.' }) +
        p('Pertanyaan yang tersimpan itu misalnya: “Kapan lakban ini akhirnya dimasukkan ke tablet?” Jawabannya akan menunjukkan apakah aplikasimu dipakai untuk melayani pelanggan, untuk menutup buku malam hari, atau hanya untuk menyenangkan pemilik.') },
      { id: 'uji', title: 'Minta jalan resminya, setelah antrean habis', body:
        p('Ketika meja sudah sepi, minta petugas mencatat satu cucian lewat aplikasi dari awal sampai akhir. Hitung waktunya dengan cara yang sama. Kamu membutuhkan dua angka dari orang yang sama di meja yang sama, supaya perbandingannya adil.') +
        quote('“Boleh tolong masukkan yang terakhir tadi ke tablet? Saya mau tahu bagian mana yang bikin repot. Yang diuji aplikasinya, jadi kalau bingung itu salah kami.”') +
        p('Tandai setiap tempat ia berhenti lebih dari beberapa detik. Pemberhentian itu lebih berguna daripada komentar umum seperti “agak ribet”, karena kamu bisa menunjuk layarnya.') +
        p('Jangan heran kalau ia lebih lambat karena diawasi, atau lebih cepat karena ingin menyenangkanmu. Minta dua kali dan perhatikan tempat berhentinya. Lamanya bisa berubah, sedangkan titik macetnya biasanya sama.') },
      { id: 'hindari', title: 'Dua kesimpulan yang terlalu cepat', body:
        p('Kesimpulan pertama: “berarti aplikasinya tidak dibutuhkan”. Belum tentu. Lakban tidak bisa memberi tahu berapa cucian yang menginap lebih dari seminggu, dan pemilik mungkin sangat membutuhkan itu. Yang gagal adalah waktunya, karena aplikasi meminta data di detik paling sibuk.',
          'Kesimpulan kedua: “berarti semua kolom harus dibuang”. Bisa jadi cukup tiga kolom diisi saat antre dan sisanya dilengkapi ketika meja sepi. Kamu belum tahu, dan memang belum perlu tahu sore itu.',
          'Pulanglah dengan dua angka, satu salinan label, dan satu jawaban. Bahan sekecil itu sudah cukup untuk membuat diskusi rancangan besok pagi berjalan jauh lebih konkret daripada biasanya.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w11-21-berapa-tangan-yang-bebas',
    title: 'Berapa Tangan yang Bebas Saat Fiturmu Dibutuhkan?',
    excerpt: 'Keadaan tubuh pengguna sering mengubah rancangan lebih banyak daripada daftar permintaan fitur. Empat pertanyaan untuk membacanya sebelum menggambar layar.',
    tags: ['UX', 'Aksesibilitas'],
    lead: 'Kurir memegang paket, ibu menggendong bayi, montir bertangan oli. Ketiganya mungkin mengunduh aplikasi yang sama, dan tidak seorang pun memakainya dengan dua tangan.',
    sections: [
      { id: 'tubuh', title: 'Tubuh ikut memakai aplikasi', body:
        p('Kita terbiasa menggambarkan pengguna lewat umur, pekerjaan, dan tujuan. Keterangan itu membantu menentukan isi. Untuk menentukan bentuk, ada keterangan lain yang lebih menentukan: di mana badannya, apa yang dipegang tangannya, dan ke mana matanya harus melihat.',
          'Seorang kader posyandu yang mencatat berat bayi, misalnya, berdiri di samping timbangan. Satu tangan menahan bayi yang menggeliat supaya tidak jatuh. Matanya bergantian antara angka timbangan dan wajah bayi. Aplikasi yang meminta tanggal lahir lewat pemutar tahun, bulan, dan hari akan kalah oleh selembar kertas, sebagus apa pun grafik pertumbuhannya.') +
        p('Kertas menang di sana karena alasan yang sangat fisik. Pulpen bisa dipakai tanpa membuka kunci, tulisan bisa miring, dan kalau bayi menangis di tengah angka, kertas itu tidak kembali ke halaman awal.') },
      { id: 'kenapa', title: 'Kenapa pengaruhnya begitu besar', body:
        p('Keadaan tubuh menentukan anggaran. Orang datang ke layarmu membawa sejumlah detik, sejumlah tangan, dan sejumlah perhatian. Fitur yang menghabiskan lebih dari itu akan ditinggalkan di tengah jalan, walau semua langkahnya benar.',
          'Anggaran ini juga jarang bisa dinaikkan dengan penjelasan. Kader tadi mungkin paham sepenuhnya cara memakai pemutar tanggal. Paham tidak menambah jumlah tangannya.',
          'Karena itu, dua orang dengan tujuan yang sama bisa membutuhkan layar yang berbeda. Kader di samping timbangan butuh angka besar dan satu tombol. Petugas puskesmas yang merekap data itu di meja pada sore hari butuh tabel yang padat. Keduanya “mencatat berat bayi”.') },
      { id: 'empat', title: 'Empat hal yang perlu ditanyakan', body:
        table(['Pertanyaan', 'Kalau jawabannya sempit', 'Akibat pada rancangan'],
          ['Berapa tangan yang bebas?', 'Satu, atau setengah', 'Tombol utama di bawah, terjangkau ibu jari; hindari cubit dan geser halus'],
          ['Berapa detik yang ada?', 'Belasan', 'Isi dulu yang wajib, sisanya bisa menyusul'],
          ['Mata bebas atau tidak?', 'Hanya melirik', 'Huruf besar, satu angka penting, getar saat berhasil'],
          ['Siapa yang menunggu?', 'Orang di depan meja', 'Bisa ditinggal di tengah jalan tanpa hilang']) +
        p('Pertanyaan terakhir sering dilupakan. Orang yang ditunggu akan memilih cara yang membuatnya tampak lancar. Kalau aplikasimu membuat petugas terlihat bingung di depan pelanggan, ia akan menghindarinya, dan ia jarang mengatakan alasan itu dengan terus terang.') +
        p('Jawab keempatnya untuk saat yang paling ramai, jangan untuk rata-rata hari. Fitur yang nyaman di jam sepi dan macet di jam ramai akan dikenang sebagai fitur yang macet.') },
      { id: 'banding', title: 'Satu tugas, tiga keadaan', body:
        p('Ambil tugas sederhana: menandai paket sudah diterima.') +
        dots('Seberapa longgar anggarannya?', 'Perbandingan kasar untuk membantu membayangkan, tanpa pengukuran.',
          ['Admin di kantor', 5, 'Duduk, dua tangan, layar besar, tidak ditunggu.'],
          ['Penerima di rumah', 3, 'Berdiri di pintu, satu tangan memegang paket.'],
          ['Kurir di teras', 1, 'Paket di lengan, hujan, motor menyala, penerima menunggu.']) +
        p('Kalau rancangan dibuat dari sudut admin, kurir akan mendapat daftar pilihan alasan, kolom nama penerima, dan tombol simpan di pojok kanan atas. Kalau dibuat dari sudut kurir, layar pertama hanya berisi kamera dan satu tombol besar. Adminnya tetap bisa bekerja dengan data itu. Sebaliknya tidak berlaku.',
          'Dari sini muncul kebiasaan yang berguna: rancang dulu untuk keadaan yang paling sempit, lalu tambahkan kelonggaran bagi orang yang punya waktu.') },
      { id: 'lain', title: 'Berlaku juga di luar layar', body:
        p('Prinsip ini sudah lama hidup di benda sehari-hari. Gagang pintu berbentuk tuas bisa dibuka dengan siku ketika kedua tangan membawa belanjaan, sedangkan kenop bulat tidak bisa. Botol saus yang berdiri terbalik lahir dari keadaan orang yang satu tangannya memegang piring.',
          'Ada keuntungan sampingan yang besar. Rancangan untuk orang yang satu tangannya sedang sibuk juga menolong orang yang memang hanya bisa memakai satu tangan. Teks besar untuk orang yang melirik juga menolong mata yang mulai rabun. Memikirkan keadaan sementara membuatmu lebih siap melayani keterbatasan yang menetap.') },
      { id: 'batas', title: 'Kapan prinsip ini tidak cukup', body:
        p('Cepat tidak selalu tujuan utama. Transfer uang dalam jumlah besar, persetujuan tindakan medis, atau penghapusan akun justru perlu jeda, walau tangannya cuma satu. Di sana, tugasmu membuat jeda itu mudah dibaca, misalnya nama penerima dan jumlah ditampilkan besar sebelum tombol konfirmasi.',
          'Keadaan tubuh juga bisa salah ditebak. Kamu mungkin membayangkan kasir berdiri, padahal di tempat itu kasirnya duduk dan memakai papan ketik. Kalau belum pernah melihatnya sendiri, tulis keadaan itu sebagai dugaan dan periksa pada kesempatan pertama.',
          'Untuk mencobanya, ambil satu fitur dan pakai dengan cara penggunamu: berdiri, satu tangan, sambil diajak bicara orang lain. Perasaan kikuk yang muncul dalam semenit pertama adalah catatan rancangan yang jujur.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w11-22-mitos-formulir-lebih-banyak-data',
    title: 'Mitos: Sebar Formulir Saja, Datanya Lebih Banyak',
    excerpt: 'Ratusan jawaban formulir terasa lebih ilmiah daripada satu kunjungan. Masalahnya, formulir hanya bisa menjawab pertanyaan yang sudah terpikir olehmu.',
    tags: ['Riset pengguna', 'Survei'],
    lead: 'Formulir punya daya tarik yang sulit dilawan: dibuat dalam sejam, disebar dalam semenit, dan pulang membawa diagram lingkaran. Satu kunjungan hanya pulang membawa satu cerita.',
    sections: [
      { id: 'masuk-akal', title: 'Kenapa terdengar benar', body:
        p('Bayangkan aplikasi peminjaman buku untuk perpustakaan kota. Fitur pesan buku sepi, dan kamu ingin tahu sebabnya. Ada dua usul di meja: menyebar formulir ke semua anggota, atau duduk satu sore di ruang baca.',
          'Formulir menang dengan mudah. Jawabannya bisa ratusan, sedangkan satu sore hanya mempertemukanmu dengan beberapa orang. Lebih banyak data berarti lebih yakin, bukan begitu? Lagi pula hasilnya bisa ditempel di presentasi, dan tidak ada yang harus izin keluar kantor.',
          'Alasan itu tidak bodoh. Jumlah memang penting untuk jenis pertanyaan tertentu. Sayangnya pertanyaanmu kali ini termasuk jenis yang lain.') },
      { id: 'tertulis', title: 'Orang tidak menulis hal yang biasa baginya', body:
        p('Formulirmu berisi pilihan: tidak tahu ada fiturnya, tampilannya membingungkan, bukunya tidak lengkap, lainnya. Hasilnya, sebagian besar memilih “tampilannya membingungkan”. Kamu pun merapikan tampilan. Tiga minggu kemudian fiturnya tetap sepi.',
          'Kalau kamu duduk di ruang baca, kamu mungkin melihat ini: orang datang, menuju meja petugas, dan menyebut judul. Petugas menjawab dari ingatan, “Lagi dipinjam, Kamis balik. Mau saya sisihkan?” Nama ditulis di kertas kecil dan diselipkan ke laci.') +
        iceberg('Apa yang sampai ke formulirmu', 'Bagian bawah tidak disembunyikan. Tidak ada yang merasa itu layak ditulis.', '“Tampilannya membingungkan”',
          'Bertanya ke petugas lebih cepat', 'Petugas menyisihkan buku lewat laci', 'Anggota tidak yakin pesanan online sampai ke laci itu', 'HP disimpan di loker saat masuk') +
        p('Tidak ada anggota yang akan menulis “saya menyimpan HP di loker jadi tidak bisa membuka aplikasi”, sebab baginya itu cuma cara masuk perpustakaan. Hal yang terlalu biasa tidak terasa seperti jawaban.') },
      { id: 'biaya', title: 'Biaya yang tidak tercetak', body:
        p('Formulir terlihat murah karena biayanya muncul belakangan, setelah kamu bertindak berdasarkan jawabannya.') +
        receipt('Struk satu formulir yang terlalu dini', 'Contoh hitungan dalam kata-kata.', 'Sebulan, dan penyebabnya belum diketahui',
          ['Menyusun dan menyebar', 'Setengah hari'],
          ['Menunggu jawaban terkumpul', 'Seminggu'],
          ['Merapikan tampilan yang dituduh', 'Dua minggu'],
          ['Rasa yakin yang salah alamat', 'Sulit ditagih kembali']) +
        p('Baris terakhir paling mahal. Setelah punya diagram dari ratusan orang, tim akan sulit menerima cerita tentang laci dan loker. Angka yang banyak membuat dugaan yang keliru terdengar seperti fakta.') +
        p('Ada pula biaya bagi yang mengisi. Setiap formulir menghabiskan sedikit kesediaan anggota untuk membantu. Kalau yang pertama tidak menghasilkan perubahan yang mereka rasakan, formulir berikutnya akan diisi asal selesai, dan angkanya makin jauh dari kenyataan.') },
      { id: 'urutan', title: 'Pakai keduanya, dengan urutan yang benar', body:
        p('Pegangan yang lebih tepat: ' + b('kunjungan untuk menemukan, formulir untuk menghitung') + '. Kunjungan memberimu dugaan yang sebelumnya tidak terpikir. Formulir memeriksa seberapa umum dugaan itu.') +
        ol('Datangi satu sampai tiga orang di tempat mereka memakai atau menghindari fiturnya.',
          'Tulis dugaan yang muncul, sebisa mungkin dalam bentuk kejadian. “Anggota memesan lewat petugas karena petugas langsung memberi kepastian.”',
          'Ubah dugaan itu menjadi pertanyaan tentang perbuatan. “Terakhir kali ingin buku yang sedang dipinjam, apa yang kamu lakukan?”',
          'Sebar formulir pendek, lalu lihat apakah polanya berulang.') +
        p('Perhatikan bentuk pertanyaan pada langkah ketiga. Ia menanyakan kejadian terakhir, dan pilihan jawabannya berasal dari ruang baca. Formulir yang sama, dengan isi yang jauh lebih tajam.') +
        p('Dalam contoh perpustakaan, urutan ini mungkin membawamu ke perbaikan yang tidak ada di pilihan formulir awal: pesanan online muncul di layar petugas, lalu anggota mendapat kepastian “sudah disisihkan, ambil hari Kamis”. Tampilannya boleh tetap sama. Yang ditambah adalah rasa pasti, yang selama ini hanya bisa diberikan oleh petugas dan lacinya.') },
      { id: 'benar', title: 'Kapan mitos ini ada benarnya', body:
        p('Kalau kamu sudah paham persoalannya dan hanya perlu mengetahui ukurannya, formulir atau data pemakaian memang alat yang tepat. Memilih jam buka tambahan di hari Sabtu, misalnya, lebih baik diputuskan dari jawaban banyak orang daripada dari satu anggota yang kebetulan kamu temui.',
          'Formulir juga berguna ketika topiknya sensitif dan orang lebih jujur saat namanya tidak tercantum, atau ketika penggunamu tersebar di tempat yang mustahil didatangi.',
          'Dan kunjungan punya kelemahan sendiri. Orang bisa berubah rapi ketika diamati, dan kamu bisa jatuh cinta pada satu cerita yang seru. Itulah alasan langkah menghitung tidak boleh dihapus.',
          'Jadi lain kali seseorang berkata “sebar formulir saja”, ajukan satu pertanyaan sebelum setuju: apakah kita sudah tahu pilihan jawabannya? Kalau belum, seseorang perlu keluar dari kantor dulu.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w11-23-setengah-jam-tanpa-membantu',
    title: 'Setengah Jam Mengamati Tanpa Membantu, Langkah demi Langkah',
    excerpt: 'Dari meminta izin sampai menulis temuan: panduan mengamati satu pengguna bekerja, dikerjakan penuh di sebuah apotek kecil dengan lembar catatan siap salin.',
    tags: ['Observasi', 'Riset pengguna'],
    lead: 'Setengah jam cukup, asalkan kamu datang pada jam yang tepat dan pulang dengan catatan yang bisa dibaca orang lain. Ini cara menjalankannya, dengan satu contoh dari awal sampai akhir.',
    sections: [
      { id: 'kasus', title: 'Kasusnya: stok yang selalu meleset', body:
        p('Aplikasi stok sebuah apotek kecil sering menunjukkan angka yang berbeda dari isi rak. Laporannya selalu sama, “aplikasinya salah hitung”. Kode penghitungnya sudah diperiksa dan tidak ditemukan kekeliruan.',
          'Daripada menebak lagi, kamu memutuskan melihat bagaimana stok itu dicatat. Rencananya satu kunjungan, tiga puluh menit, satu orang.') },
      { id: 'izin', title: 'Langkah 1: minta izin untuk jam yang sibuk', body:
        p('Orang cenderung mengundangmu di jam sepi karena sopan. Padahal di jam sepi semua aplikasi terlihat baik. Jelaskan alasannya sejak pesan pertama, dan minta izin kepada pemilik sekaligus kepada petugasnya.') +
        quote('“Boleh saya duduk di belakang konter hari Selasa jam 5 sampai 5.30? Saya ingin melihat cara mencatat stok saat ramai. Saya tidak akan memotret pasien atau resep, dan kalau mengganggu saya langsung keluar.”') +
        p('Kalimat tentang pasien itu wajib di tempat seperti apotek atau klinik. Kamu akan melihat hal yang bersifat pribadi. Catat perbuatan petugas, jangan catat nama atau obat milik siapa pun.') +
        p('Sebutkan pula apa yang akan terjadi pada catatanmu: siapa yang membacanya dan kapan dibuang. Petugas berhak menolak walau pemiliknya setuju. Kalau ia tampak keberatan, cari orang lain; pengamatan terhadap orang yang terpaksa tidak akan jujur.') },
      { id: 'pembuka', title: 'Langkah 2: buka dengan dua kalimat', body:
        p('Sesampai di sana, ucapkan dua hal sebelum duduk: yang sedang diuji adalah aplikasinya, dan kamu akan diam. Tanpa penjelasan kedua, diammu akan terasa dingin atau seperti penilaian.') +
        quote('“Yang saya periksa aplikasinya, jadi kalau ada yang bikin bingung, itu temuan bagus. Saya bakal diam saja ya, supaya Mbak bekerja seperti biasa. Pertanyaan saya simpan di akhir.”') },
      { id: 'catat', title: 'Langkah 3: catat empat kolom', body:
        p('Pakai kertas. Mengetik di laptop membuatmu menunduk dan terlihat seperti sedang membuat laporan tentang orang itu. Tulis yang terlihat, tahan dulu tafsirnya.') +
        table(['Jam', 'Yang terjadi', 'Gangguan', 'Alat lain'],
          ['17.04', 'Obat terjual, stok tidak dikurangi', 'Dua orang antre', 'Buku tulis di laci'],
          ['17.09', 'Menulis garis turus di buku', 'Telepon berbunyi', 'Buku tulis, pulpen'],
          ['17.16', 'Membuka aplikasi, mencari nama obat, berhenti di pilihan satuan', 'Dipanggil apoteker', 'Kalkulator'],
          ['17.18', 'Aplikasi ditutup sebelum disimpan', 'Pasien baru datang', 'Buku tulis']) +
        p('Kolom gangguan dan alat lain sering terasa berlebihan ketika ditulis, lalu menjadi yang paling menjelaskan ketika dibaca ulang. Di contoh ini, buku tulis muncul tiga kali dari empat baris.',
          'Kalau petugas bertanya “ini pencet yang mana?”, balas dengan “biasanya bagaimana kalau tidak ada saya?” Bantu hanya kalau pelayanan sungguh terhambat, lalu tulis bahwa kamu membantu di titik itu.') },
      { id: 'tanya', title: 'Langkah 4: satu pertanyaan di akhir', body:
        p('Pilih satu pemberhentian yang paling membuatmu penasaran, lalu tunjuk kejadiannya. “Tadi waktu berhenti di pilihan satuan, sedang memikirkan apa?”',
          'Jawabannya, misalnya: “Di rak saya hitung per strip, di situ minta tablet. Saya harus mengalikan dulu, keburu dipanggil. Jadi saya tulis di buku, malam baru dimasukkan. Kadang lupa.”',
          'Satu jawaban itu menerangkan selisih stok lebih baik daripada seminggu membaca kode. Hitungan aplikasinya memang benar. Yang meleset adalah saat dan satuan pencatatannya.') +
        p('Tahan keinginan untuk mengajukan sepuluh pertanyaan sekaligus. Petugas sudah meladeni pelanggan sepanjang sore, dan jawaban pertama yang diceritakan dengan tenang lebih berguna daripada sembilan jawaban pendek. Kalau masih ada yang mengganjal, minta izin mengirim pesan keesokan harinya.') },
      { id: 'temuan', title: 'Langkah 5: tulis temuan hari itu juga', body:
        p('Ingatan tentang suasana cepat pudar. Sebelum tidur, ubah catatanmu menjadi tiga baris yang memisahkan fakta, dugaan, dan langkah berikutnya.') +
        ul(b('Terlihat:') + ' tiga penjualan dicatat di buku, satu percobaan di aplikasi ditinggalkan pada pilihan satuan.',
          b('Dugaan:') + ' satuan tablet memaksa petugas berhitung di jam ramai, sehingga pencatatan ditunda ke malam dan sebagian terlupa.',
          b('Berikutnya:') + ' coba satuan strip sebagai pilihan awal, lalu periksa di satu apotek lain apakah kebiasaannya sama.') +
        checks('Sebelum menyebut kunjungannya selesai',
          'Aku datang pada jam sibuk, dengan izin pemilik dan petugas.',
          'Aku mengatakan bahwa yang diuji adalah aplikasinya.',
          'Catatanku memuat jam, gangguan, dan alat lain yang dipegang.',
          'Tidak ada nama atau data pribadi pelanggan di catatanku.',
          'Fakta dan dugaan ditulis terpisah.',
          'Petugas tahu kapan ia akan mendengar kabar lanjutannya.') +
        p('Butir terakhir menjaga pintu tetap terbuka. Kirim pesan pendek ketika perubahannya sudah bisa dicoba. Orang yang melihat catatannya berubah menjadi perbaikan akan dengan senang hati menyediakan kursi lagi.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w11-24-hanya-terlihat-kalau-datang',
    title: 'Apa yang Hanya Terlihat Kalau Kamu Datang?',
    excerpt: 'Kertas tempel, layar retak, antrean di belakang kursi. Lima pertanyaan untuk memeriksa seberapa kenal kamu dengan tempat aplikasimu benar-benar dipakai.',
    tags: ['Refleksi', 'Riset pengguna'],
    lead: 'Coba gambarkan ruangan tempat aplikasimu dibuka pagi ini. Siapa yang duduk di sana, apa yang tertempel di dinding, dan suara apa yang terdengar?',
    sections: [
      { id: 'gambar', title: 'Mulai dari gambar kosong', body:
        p('Ambil kertas dan beri dirimu tiga menit untuk menggambar tempat itu. Tidak perlu bagus. Letakkan layarnya, orangnya, lalu semua benda di sekitarnya yang kamu yakin ada.',
          'Sebagian orang selesai dalam semenit dengan sebuah meja dan sebuah laptop. Kalau itu gambarmu, kemungkinan yang kamu gambar adalah mejamu sendiri. Tidak apa-apa. Kertas yang kosong justru memperlihatkan apa yang belum pernah kamu lihat.',
          'Simpan gambarnya. Pertanyaan berikut akan mengisinya, atau menunjukkan bagian yang harus kamu datangi.') },
      { id: 'tanya', title: 'Lima pertanyaan, jawab sejujurnya', body:
        ol(b('Kapan terakhir kali kamu berada seruangan dengan orang yang memakai aplikasimu untuk bekerja?') + ' Pameran, demo, dan rapat tidak dihitung, karena di sana kamu yang memegang kendali.',
          b('Apa yang tertempel di dekat layar mereka?') + ' Kertas tempel berisi kode, urutan tombol, atau nomor telepon adalah bagian aplikasi yang belum kamu buat.',
          b('Perangkat seperti apa yang dipakai?') + ' Layar retak, kecerahan rendah demi hemat baterai, papan ketik yang hurufnya hilang.',
          b('Siapa yang berdiri di belakang atau di depan mereka?') + ' Antrean, atasan, anak kecil, pelanggan yang mengetuk meja.',
          b('Apa yang mereka lakukan tepat sebelum dan sesudah membuka aplikasimu?') + ' Potongan ini paling jarang diketahui, dan paling sering menyimpan kebutuhan berikutnya.') },
      { id: 'baca', title: 'Membaca jawabanmu', body:
        p('Kamu tidak sedang diberi nilai. Lihat saja jawaban mana yang keluar lancar dan mana yang diawali kata “mungkin”.') +
        quad('Di mana kamu berdiri?', 'Cari kotak yang paling mirip dengan keadaanmu sekarang.',
          ['Jarang datang', 'Pernah datang'], ['Banyak laporan', 'Sedikit laporan'],
          [['Tahu gejalanya', 'Keluhan terbaca, tempatnya belum'], ['Tahu sebabnya', 'Laporan dan ruangan saling menjelaskan'], ['Menebak', 'Rancangan bersandar pada mejamu'], ['Punya cerita', 'Perlu diperiksa ke orang lain']], 1) +
        p('Kotak kiri atas paling umum. Kamu menerima tangkapan layar setiap hari, sehingga merasa dekat dengan pengguna. Yang sampai kepadamu sebenarnya hanya bagian yang mereka anggap layak dilaporkan.',
          'Kotak kanan bawah punya jebakan lain. Satu kunjungan yang berkesan bisa membuatmu menganggap semua pengguna seperti orang itu. Pegang ceritanya, lalu tanyakan kepada dua orang lagi.') +
        p('Kalau kamu berada di kotak kanan atas, bagikan kelebihan itu. Ajak satu rekan yang belum pernah datang, sebab cerita yang kamu bawa pulang selalu kehilangan bau, suara, dan tekanan ruangannya.') },
      { id: 'contoh', title: 'Tiga benda dan artinya', body:
        p('Supaya matamu lebih siap ketika datang nanti, ini cara membaca beberapa benda. Bayangkan loket pembayaran di kantor sebuah koperasi simpan pinjam.') +
        table(['Yang terlihat', 'Kemungkinan arti', 'Tanyakan'],
          ['Kertas “F4 dulu baru F2”', 'Urutan di layar tidak terbaca dari layarnya', '“Apa yang terjadi kalau terbalik?”'],
          ['Kalkulator di samping papan ketik', 'Ada hitungan yang tidak dipercaya atau tidak tersedia', '“Yang dihitung apa, Bu?”'],
          ['Buku tamu berisi nominal', 'Catatan cadangan saat aplikasi macet', '“Kapan buku ini terakhir dipakai?”'],
          ['Layar diputar ke arah anggota', 'Orang di seberang meja juga pengguna', '“Bagian mana yang biasanya ditunjukkan?”']) +
        p('Semua arti di kolom tengah masih dugaan. Bisa saja kalkulator itu milik petugas sebelumnya dan sudah lama mati. Benda hanya memberimu alasan untuk bertanya dengan spesifik.') },
      { id: 'halangan', title: 'Alasan yang biasanya muncul', body:
        p('“Penggunaku tersebar di banyak kota.” Minta satu orang menaruh HP kedua yang mengarah ke mejanya selama dua puluh menit. Gambarnya miring dan suaranya berisik, dan itu bagus.',
          '“Bukan tugasku.” Mungkin ada rekan yang memang bertugas untuk ini. Tanyakan apakah kamu boleh ikut duduk sekali saja. Mendengar laporan tentang antrean berbeda sekali dengan berdiri di dalamnya.',
          '“Takut mengganggu.” Kekhawatiran yang baik. Karena itu mintalah izin, tawarkan waktu yang pendek, dan siap pergi kapan saja. Banyak orang malah senang ada yang memperhatikan pekerjaannya, dan yang tidak nyaman berhak menolak.',
          'Kalau alasannya “aku malu melihat orang kesulitan dengan buatanku”, kamu sudah jujur. Rasa itu wajar dan akan mereda setelah kunjungan kedua.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Kembali ke gambarmu dan lingkari satu bagian yang masih kosong. Pilih satu orang yang bisa mengisinya, lalu kirim pesan pendek hari ini:') +
        '<blockquote><p>“Pak, saya ingin lebih paham cara aplikasi ini dipakai di tempat Bapak. Boleh saya numpang duduk dua puluh menit di jam yang paling ramai? Saya tidak akan mengganggu.”</p></blockquote>' +
        p('Setelah pulang, gambar ulang ruangan yang sama tanpa melihat gambar pertama. Letakkan keduanya berdampingan. Benda yang hanya ada di gambar kedua adalah hal yang selama ini kamu rancang tanpa mengetahuinya, dan salah satunya mungkin sudah cukup untuk mengubah pekerjaanmu berikutnya.') },
    ],
  },
];
