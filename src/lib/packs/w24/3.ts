import { p, ul, ol, b, c, pre, table, vs, checks, story, fig, node, arr, row, quad, dots, halve, hub } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w24-13-bukti-menunjuk-tempat-yang-dilewati',
    title: 'Empat Petunjuk, Satu Arah, dan Tempat yang Terus Kamu Lewati',
    excerpt: 'Satu baris hilang, nilainya kecil, pindah ke hari lain, jamnya aneh. Saat semua petunjuk sepakat dan kamu masih mencari penjelasan lain, ada label yang perlu dilepas.',
    tags: ['Debugging', 'Bukti'],
    lead: 'Kadang jawabannya sudah berada di atas meja sejak pagi. Kamu menyusun petunjuknya dengan rapi, membacanya berulang-ulang, lalu menulis dugaan yang tidak ada hubungannya dengan satu pun di antaranya.',
    sections: [
      { id: 'loket', title: 'Loket museum yang kurang satu pengunjung', body:
        p('Museum kecil mencatat 214 tiket dari loket pada hari Sabtu. Laporan harian di kantor menyebut 213. Selisihnya satu tiket anak, sepuluh ribu rupiah.',
          'Kamu sudah memastikan penjumlahannya benar, jadi hari ini kamu menghitung jumlah tiketnya. Data mentah berisi 214 baris. Laporan memakai 213. Untuk pertama kalinya selisih itu punya bentuk: ada satu tiket yang tidak ikut.',
          'Kamu mencocokkan nomornya dan menemukan yang hilang, tiket nomor 1. Lalu kamu membuka laporan Jumat, sekadar untuk berjaga-jaga. Di sana malah kelebihan satu. Uangnya tidak lenyap. Ia tercatat di hari yang salah.') +
        p('Kamu membuka tiket nomor 1. Waktunya tertulis Jumat, 23.40. Petugas loket tertawa ketika ditanya. Museum tutup pukul empat sore. Tiket itu dijual Sabtu pagi pukul 06.40, untuk seorang murid yang datang sebelum gerbang dibuka.') },
      { id: 'jajar', title: 'Jajarkan petunjuknya', body:
        hub('Empat petunjuk mengelilingi satu tempat', 'Tidak ada satu pun yang menunjuk ke rumus atau ke jaringan.', 'Pemilihan tanggal', 'cara laporan menentukan “hari Sabtu”',
          ['Satu baris kurang', 'Hitungannya benar, bahannya tidak lengkap.'],
          ['Hanya nomor 1', 'Yang paling pagi. Sisanya aman.'],
          ['Pindah sehari', 'Muncul di Jumat, hilang dari Sabtu.'],
          ['Jamnya aneh', '06.40 tercatat 23.40, mundur tujuh jam.']) +
        p('Dilihat seperti ini, arahnya terang sekali. Orang yang baru masuk ruangan mungkin langsung berkata, “Kayaknya soal tanggal, ya?”',
          'Namun kemarin kamu sudah memutuskan bahwa bagian tanggal beres. Waktunya disimpan dalam patokan yang seragam, alasannya bagus, dan bagian itu sudah diberi tanda selesai. Maka kamu menulis dugaan baru: mungkin tiketnya terlambat dikirim. Mungkin tabletnya sempat luring. Mungkin petugasnya salah pencet.') },
      { id: 'label', title: 'Label lama lebih keras daripada bukti baru', body:
        p('Label “sudah benar” punya kekuatan yang ganjil. Setelah dipasang, ia mengubah cara bukti dibaca. Petunjuk yang mengarah ke bagian berlabel tidak terasa seperti petunjuk. Ia terasa seperti gangguan yang butuh penjelasan.',
          'Itulah kenapa dugaanmu mendadak kreatif. Kamu sedang mencari cerita yang bisa menampung semua petunjuk ' + b('tanpa') + ' menyentuh bagian tanggal. Cerita seperti itu selalu bisa dibuat, asalkan boleh cukup rumit. Tablet luring, lalu terkirim terlambat, lalu jamnya tertukar, dan kebetulan hanya terjadi pada tiket pertama.') },
      { id: 'uji', title: 'Uji penjelasanmu terhadap semua petunjuk', body:
        p('Cara keluar yang praktis adalah membuat tabel. Tulis petunjuk di kiri, lalu setiap dugaan di atas. Beri tanda hanya bila dugaan itu menjelaskan petunjuknya tanpa tambahan cerita.') +
        table(['Petunjuk', 'Rumus salah', 'Terlambat kirim', 'Tanggal salah'],
          ['Kurang satu baris', 'Tidak', 'Ya', 'Ya'],
          ['Hanya tiket paling pagi', 'Tidak', 'Tidak', 'Ya'],
          ['Pindah ke Jumat', 'Tidak', 'Tidak', 'Ya'],
          ['Mundur tepat 7 jam', 'Tidak', 'Tidak', 'Ya']) +
        p('Terlambat kirim akan mendorong tiket ke hari ' + b('sesudahnya') + '. Petunjuknya malah mundur. Satu baris itu saja sudah cukup menggugurkan dugaan tersebut, dan kamu bisa melihatnya karena semuanya tertulis di tempat yang sama.',
          'Kolom terakhir penuh. Itu belum bukti, tetapi itu undangan yang sangat jelas untuk membuka lagi bagian yang sudah dicentang.') },
      { id: 'bias', title: 'Petunjuk yang tidak cocok lebih berharga', body:
        p('Perhatikan bagaimana dugaan “terlambat kirim” gugur. Ia menjelaskan satu petunjuk dengan baik, dan seandainya kamu berhenti di sana, dugaan itu terasa cukup. Yang menjatuhkannya adalah petunjuk yang tidak bisa ia jelaskan.',
          'Karena itu, saat menimbang sebuah dugaan, cari dulu baris yang bertanda “tidak”. Satu ketidakcocokan yang jelas memberi lebih banyak informasi daripada tiga kecocokan yang samar. Kalau tergoda menambahkan alasan supaya “tidak” itu berubah menjadi “ya”, tulis alasan tersebut sebagai dugaan baru yang harus dibuktikan sendiri.') },
      { id: 'buka', title: 'Membuka tanpa merasa mundur', body:
        p('Membuka centang lama terasa seperti kehilangan kemajuan. Coba lihat dari sisi lain: kemarin kamu mencoret bagian itu tanpa empat petunjuk ini. Sekarang kamu punya informasi baru, sehingga keputusan lama memang layak ditinjau.') +
        ol('Tulis semua petunjuk, termasuk yang terasa tidak penting.',
          'Tulis tempat yang paling sering ditunjuk, sekalipun kamu yakin tempat itu benar.',
          'Buat satu percobaan khusus untuk tempat tersebut. Di sini: buat tiket pukul 06.40 dan pukul 07.10, lalu lihat masuk ke hari apa.',
          'Baru setelah itu pertimbangkan dugaan lain.') +
        p('Tentu saja petunjuk bisa menyesatkan. Empat pengamatan yang berasal dari satu laporan yang keliru sebenarnya hanya satu petunjuk yang diulang empat kali. Karena itu periksa sumbernya: data mentah, laporan, dan keterangan petugas adalah tiga sumber yang berbeda. Kalau sumber yang berlainan menunjuk ke tempat yang sama, datangilah tempat itu, sekalipun kemarin kamu sudah berkata tidak perlu.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w24-14-dua-jam-untuk-satu-kejadian',
    title: 'Satu Paket, Dua Jam yang Berbeda di Layar',
    excerpt: 'Kurir bilang Sabtu pagi, sistem bilang Jumat malam. Sebelum menyalahkan salah satunya, coba dulu kemungkinan bahwa keduanya sedang berkata benar.',
    tags: ['Waktu', 'Debugging'],
    lead: 'Di satu layar tertulis Jumat pukul 22.15. Di pesan kurir tertulis Sabtu pukul 05.15. Paketnya satu, tanda terimanya satu, dan kamu menatap dua jam itu bergantian.',
    sections: [
      { id: 'menatap', title: 'Momen ketika dua sumber bertengkar', body:
        p('Pelanggan mengeluh karena aplikasi menyatakan paketnya dipindai semalam, padahal ia baru menyerahkannya pagi ini. Kamu menghubungi kurir. Jawabannya mantap: “Pagi tadi, Kak. Habis subuh. Saya ingat karena masih gelap.”',
          'Naluri pertama adalah memilih siapa yang salah. Mungkin jam ponsel kurir ngaco. Mungkin ia salah ingat. Mungkin datanya terkirim dua kali. Setiap kemungkinan itu mudah dibayangkan dan menyenangkan, karena letaknya jauh dari kodemu.') },
      { id: 'sebenarnya', title: 'Apa yang mungkin sedang terjadi', body:
        p('Ada kemungkinan yang jarang muncul pertama kali: dua jam itu menunjuk ke saat yang persis sama, dituliskan dengan patokan berbeda. Sama seperti satu meja yang panjangnya “satu meter” dan “seratus sentimeter”.',
          'Petunjuknya ada pada selisih. Dari 22.15 ke 05.15 tepat tujuh jam, sampai ke menitnya. Jam yang rusak jarang meleset sebulat itu. Orang yang salah ingat juga tidak. Selisih yang bulat dalam hitungan jam hampir selalu berasal dari patokan waktu, dan tujuh jam adalah jarak antara WIB dan UTC, patokan yang lazim dipakai server.') +
        table(['Selisihnya', 'Dugaan pertama yang layak'],
          ['Tepat 7, 8, atau 9 jam', 'Patokan waktu: WIB, WITA, WIT terhadap UTC'],
          ['Tepat 1 jam', 'Beda zona antardaerah, atau aturan jam musim panas di negara lain'],
          ['Tepat 14, 16, atau 18 jam', 'Konversi dilakukan ke arah yang salah: ditambah padahal harus dikurangi'],
          ['Beberapa menit, berubah-ubah', 'Jam perangkat tidak sinkron, atau pengiriman tertunda'],
          ['Tidak beraturan', 'Waktu yang dicatat memang berbeda: dibuat, dikirim, diterima']) },
      { id: 'tanda', title: 'Tanda awal yang sering ditepis', body:
        ul('Kejadian tercatat pada jam yang mustahil, misalnya transaksi saat kantor tutup.',
          'Hanya data paling pagi yang pindah hari. Data siang dan sore aman.',
          'Selisihnya selalu sama untuk semua orang di satu kota.',
          'Laporan benar di laptopmu dan salah di server.') +
        p('Tanda kedua sering disangka kebetulan karena jumlahnya sedikit. Padahal justru di situ ceritanya: hanya kejadian sebelum pukul tujuh pagi yang mundur ke tanggal sebelumnya. Toko dan kantor yang buka lebih siang bisa hidup bertahun-tahun dengan masalah ini tanpa pernah merasakannya.') },
      { id: 'sepuluh', title: 'Sepuluh menit untuk mendamaikan dua jam', body:
        story('Dari curiga ke cocok', 'Belum ada kode yang diperbaiki. Kamu hanya memastikan ceritanya.',
          { at: 'Menit 0–2', title: 'Tulis berdampingan', text: 'Jumat 22.15 di sistem. Sabtu 05.15 menurut kurir.' },
          { at: 'Menit 2–3', title: 'Hitung selisihnya', text: 'Tepat tujuh jam. Bulat.', tag: 'petunjuk kuat', mood: 'up' },
          { at: 'Menit 3–6', title: 'Ambil dua data lain', text: 'Pilih yang siang dan sore. Selisihnya sama?' },
          { at: 'Menit 6–8', title: 'Lihat nilai mentahnya', text: 'Cari penanda di belakang jam, misalnya Z atau +07:00.' },
          { at: 'Menit 8–10', title: 'Tulis kesimpulan', text: '“Kejadiannya sama. Layar menampilkan jam server.”', mood: 'up' }) +
        p('Langkah keempat berguna karena layar sering membuang keterangan penting. ' + c('2027-06-18T22:15:00Z') + ' dan ' + c('2027-06-19T05:15:00+07:00') + ' menunjuk ke saat yang sama. Huruf Z berarti UTC. Ketika keduanya dipotong menjadi “22:15” dan “05:15”, pertengkarannya dimulai.') },
      { id: 'dua', title: 'Menentukan mana yang perlu dibetulkan', body:
        p('Setelah kedua jam terbukti menunjuk ke saat yang sama, tentukan di lapisan mana kekeliruannya. Ada tiga tempat, dan perbaikannya berbeda.') +
        ul(b('Penyimpanan:') + ' waktunya tersimpan tanpa penanda zona, atau dengan penanda yang salah. Ini yang paling serius, karena data lama ikut meragukan.',
          b('Pengelompokan:') + ' waktunya benar, tetapi tanggalnya diambil menurut jam server. Laporan harian yang terkena.',
          b('Tampilan:') + ' semuanya benar di belakang layar, dan hanya tulisannya yang lupa diterjemahkan ke jam setempat.') +
        p('Pada kasus paket, nilai mentahnya berakhiran Z dan cocok dengan ingatan kurir. Jadi penyimpanannya sehat. Mulailah dari tampilan, lalu cek apakah ada laporan yang mengelompokkan paket per hari dengan cara yang sama.') },
      { id: 'jawab', title: 'Menjawab orang yang bertanya', body:
        p('Pelangganmu tidak butuh pelajaran tentang UTC. Cukup katakan: “Paketnya memang dipindai Sabtu pukul 05.15. Aplikasi kami menampilkannya dengan jam yang keliru, dan sedang kami betulkan. Pengirimannya tidak terganggu.”',
          'Kepada kurir, sampaikan bahwa ingatannya benar. Kalimat itu terdengar sepele, tetapi orang lapangan yang berkali-kali dianggap salah oleh sistem akan berhenti melapor. Laporan mereka adalah petunjuk gratis yang tidak ingin kamu kehilangan.',
          'Satu peringatan: jangan mengubah jam di database supaya “kelihatan benar”. Data yang tersimpan kemungkinan sudah tepat. Yang perlu diperbaiki adalah cara menampilkan dan mengelompokkannya. Menggeser data lama akan membuat kejadian yang sama bergeser dua kali.',
          'Tentu, ada kalanya jam ponselnya memang salah. Kamu akan tahu dari pola: selisihnya tidak bulat, dan hanya terjadi pada satu perangkat. Kalau itu yang kamu temukan, barulah pembicaraan tentang jam ponsel punya dasar.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w24-15-petunjuk-kalah-oleh-keyakinan',
    title: 'Saat Penjelasanmu Makin Rumit, Petunjuk Sedang Dikalahkan',
    excerpt: 'Bukti yang kuat tetap bisa kalah dari keyakinan yang datang lebih dulu. Tandanya bisa dikenali: ceritamu bertambah panjang, sementara petunjuknya tetap sederhana.',
    tags: ['Berpikir', 'Debugging'],
    lead: 'Ada genangan air di lantai dapur, tepat di bawah keran. Kerannya baru diganti minggu lalu, jadi kamu mulai memikirkan atap, tetangga, dan kucing. Tidak ada yang berjongkok untuk memegang kerannya.',
    sections: [
      { id: 'urutan', title: 'Yang datang duluan mendapat tempat duduk', body:
        p('Keyakinan dan bukti jarang diadu dengan adil. Keyakinan biasanya sudah tiba lebih dulu, duduk nyaman, dan dipakai sebagai alat untuk menilai semua yang datang kemudian. Bukti baru yang cocok diterima tanpa ditanya. Bukti yang tidak cocok diminta menunjukkan surat-suratnya.',
          'Kecenderungan ini dikenal luas dengan nama bias konfirmasi: kita lebih mudah melihat, mengingat, dan menerima hal yang mendukung pendapat yang sudah kita pegang. Ia bekerja pada orang cerdas sama baiknya dengan pada siapa pun. Orang yang pandai bernalar bahkan lebih lincah membuat alasan pengecualian.') },
      { id: 'tanda', title: 'Rumitnya cerita sebagai alat ukur', body:
        p('Kamu tidak bisa merasakan bias ini dari dalam, karena ia terasa seperti berpikir jernih. Yang bisa kamu lihat adalah bentuk penjelasanmu. Misalnya, voucher di sebuah toko daring terpotong dua kali untuk sebagian pembeli.') +
        fig('Penjelasan yang tumbuh demi melindungi satu keyakinan', 'Kotak yang disorot tidak pernah dibuka, hanya dihindari.',
          row(node('Petunjuk', 'Dua potongan, selisih 1 detik'), arr(), node('Cerita 1', 'Pembeli punya dua voucher'), arr(), node('Cerita 2', 'Pembeli memakai dua perangkat'), arr(), node('Yang dihindari', 'Tombol bisa ditekan dua kali', true))) +
        p('Setiap cerita baru muncul karena cerita sebelumnya gugur, dan masing-masing membutuhkan satu kebetulan tambahan. Sementara itu petunjuknya tidak berubah sejak awal: dua permintaan, berjarak satu detik, dari orang yang sama.',
          'Jadikan itu alarm. Kalau penjelasanmu membutuhkan kata “kebetulan” lebih dari sekali, besar kemungkinan ada tempat sederhana yang sedang kamu jaga.') },
      { id: 'kenapa', title: 'Kenapa mengarang terasa lebih ringan', body:
        p('Membuka centang lama punya biaya emosional. Kamu harus mengakui bahwa pekerjaan kemarin belum selesai, mungkin di depan orang yang sudah kamu beri tahu bahwa bagian itu aman. Mengarang dugaan baru tidak meminta pengakuan apa pun. Rasanya malah produktif.') +
        dots('Yang terasa berat saat harus memilih', 'Gambaran untuk membandingkan, tanpa pengukuran.',
          ['Membuka bagian yang sudah kunyatakan aman', 5, 'Harus menarik ucapan sendiri.'],
          ['Memeriksa bagian milik orang lain', 3, 'Canggung, tetapi bukan salahku.'],
          ['Membuat dugaan baru yang jauh', 1, 'Terasa seperti kemajuan.']) +
        p('Biaya sebenarnya berbanding terbalik. Membuka bagian lama mungkin butuh sepuluh menit, sedangkan mengejar dugaan jauh bisa makan setengah hari. Rasa berat adalah penunjuk ongkos yang buruk.') },
      { id: 'balik', title: 'Membalik pertanyaannya', body:
        p('Kebiasaan bertanya “apakah ini mendukung dugaanku?” hampir selalu dijawab ya. Coba dua pertanyaan lain.') +
        ul(b('Kalau keyakinanku salah, apa yang akan kulihat?') + ' Tulis jawabannya sebelum menengok data. Kalau yang kamu lihat ternyata sama persis dengan tulisan itu, keyakinanmu sedang goyah.',
          b('Kalau orang lain membawa petunjuk ini kepadaku, ke mana aku akan menyuruhnya?') + ' Kita sering memberi nasihat yang lebih lurus kepada orang lain daripada kepada diri sendiri.') +
        p('Pada kasus voucher, jawaban pertama berbunyi: “Kalau tombolnya bisa ditekan dua kali, aku akan melihat dua permintaan dengan jarak sangat dekat.” Itu persis isi petunjuknya.') },
      { id: 'orang', title: 'Meminjam mata yang belum yakin', body:
        p('Cara paling cepat keluar dari keyakinan sendiri adalah menunjukkan petunjuknya kepada orang yang belum mendengar ceritamu. Urutannya menentukan. Kalau kamu membuka dengan “tombolnya sudah aman, tetapi voucher terpotong dua kali”, orang itu akan ikut menjaga tombolnya bersamamu.',
          'Bukalah hanya dengan pengamatan: “Ada dua potongan, pembeli yang sama, selisih satu detik. Menurutmu kenapa?” Lalu diamlah. Jawaban pertama yang keluar dari orang luar sering menunjuk persis ke bagian yang kamu lindungi, karena baginya bagian itu belum pernah diberi tanda aman.',
          'Kamu boleh tidak setuju dengan jawabannya. Yang perlu diperhatikan adalah dorongan untuk segera membantah. Semakin cepat bantahan itu datang, semakin pantas tempatnya dibuka sekali lagi.') },
      { id: 'batas', title: 'Penjelasan sederhana juga bisa keliru', body:
        p('Prinsip ini memberi urutan, tidak memberi vonis. Penjelasan yang sederhana didatangi lebih dulu karena murah diperiksa dan tidak bergantung pada banyak kebetulan. Setelah diperiksa, ia bisa saja gugur. Sistem yang besar memang kadang rusak karena tiga hal kecil yang bertemu di hari yang sama.') +
        vs('Dua cara memperlakukan petunjuk', 'Melindungi keyakinan', 'Mengikuti petunjuk',
          ['Petunjuk aneh dijelaskan', 'Petunjuk aneh didatangi'],
          ['Dugaan bertambah panjang', 'Dugaan digugurkan satu per satu'],
          ['“Pasti ada sebab lain”', '“Kubuka dulu, baru cari sebab lain”']) +
        p('Bedanya terletak pada apakah tempat sederhana itu sudah benar-benar dicoba. Kalau sudah, dan ada hasil tertulisnya, silakan mengejar cerita yang rumit dengan hati tenang. Kalau belum, berjongkoklah dulu dan pegang kerannya. Tanganmu akan tahu dalam dua detik apakah ia basah.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w24-16-mitos-total-salah-berarti-rumus-salah',
    title: 'Mitos: Kalau Totalnya Salah, Rumusnya yang Salah',
    excerpt: 'Total bisa meleset karena barisnya kurang, barisnya dobel, atau rumusnya keliru. Dua yang pertama ketahuan dari satu hal yang murah: jumlah baris.',
    tags: ['Data', 'Mitos'],
    lead: 'Iuran warga terkumpul Rp4.150.000 menurut aplikasi, sedangkan bendahara menghitung Rp4.200.000. Hampir semua orang akan langsung membuka rumus penjumlahan. Rumusnya cuma satu kata, dan ia benar.',
    sections: [
      { id: 'mata', title: 'Kenapa mata lari ke rumus', body:
        p('Yang terlihat salah adalah sebuah angka hasil hitungan, jadi wajar kalau hitungannya yang dicurigai. Di sekolah pun kita dilatih begitu. Soalnya sudah tersedia lengkap, dan satu-satunya sumber kesalahan adalah cara menghitung.',
          'Aplikasi nyata tidak memberi soal yang lengkap. Sebelum menjumlahkan, ada bagian yang memilih data apa saja yang ikut. Kalau pilihannya keliru, rumus terbaik di dunia akan memberi jawaban yang rapi untuk pertanyaan yang salah.') },
      { id: 'tiga', title: 'Tiga sebab yang tampak sama dari luar', body:
        table(['Sebab', 'Contoh pada iuran warga', 'Jumlah barisnya'],
          [b('Baris kurang'), 'Satu warga yang baru pindah belum masuk daftar', 'Lebih sedikit dari seharusnya'],
          [b('Baris dobel'), 'Pembayaran warga dengan dua nomor telepon terhitung dua kali', 'Lebih banyak dari seharusnya'],
          [b('Rumus salah'), 'Denda dikurangkan, padahal harus ditambahkan', 'Sama']) +
        p('Dari layar, ketiganya hanya terlihat sebagai “angkanya tidak cocok”. Kolom terakhir yang membedakannya. Karena itu menghitung baris adalah langkah pertama yang sangat murah: satu perintah, dan dua dari tiga keluarga penyebab bisa dikenali.') +
        pre('SELECT COUNT(*), SUM(jumlah)\nFROM iuran\nWHERE bulan = 6;') +
        p('Misalkan hasilnya 83 baris, sedangkan buku bendahara berisi 84 nama. Kamu bisa menutup berkas rumusnya sekarang juga. Pertanyaanmu sudah berubah menjadi: siapa yang ke-84?') },
      { id: 'dobel', title: 'Baris dobel yang datang dari penggabungan', body:
        p('Baris kurang mudah dibayangkan. Baris dobel lebih licik, sebab datanya sendiri tidak dobel. Ia lahir ketika dua tabel digabungkan.',
          'Contohnya, tabel iuran digabung dengan tabel nomor telepon supaya laporan bisa menampilkan kontak. Warga yang punya dua nomor akan muncul dua kali, dan iurannya ikut dijumlahkan dua kali. Tabel iurannya bersih, rumusnya bersih, totalnya lebih.',
          'Cara mengenalinya: hitung barisnya sebelum dan sesudah penggabungan. Kalau jumlahnya bertambah, kamu sudah menemukan tempatnya. Menambahkan ' + c('DISTINCT') + ' asal-asalan sering menyembunyikan gejala, dan bisa membuang dua pembayaran sah yang kebetulan bernilai sama.') },
      { id: 'urut', title: 'Urutan yang lebih hemat', body:
        halve('Tiga pertanyaan, ruang yang menyempit', 'Contoh dengan sembilan kemungkinan penyebab di awal.',
          [9, 'Total tidak cocok'], [6, 'Jumlah barisnya cocok atau tidak?'], [3, 'Kurang atau dobel?'], [1, 'Baris yang mana?']) +
        p('Bandingkan dengan jalan lewat rumus. Kamu harus membaca diskon, denda, pembulatan, dan pengecualian satu per satu, dan masing-masing meminta data uji sendiri. Untuk selisih yang ternyata berasal dari satu baris hilang, seluruh pekerjaan itu tidak menghasilkan apa pun.',
          'Nilai selisihnya juga berbicara. Selisih yang persis sama dengan nilai satu transaksi menunjuk ke baris yang hilang atau dobel. Selisih yang berupa persentase dari total lebih mungkin berasal dari rumus. Pada contoh ini selisihnya Rp50.000, tepat satu kali iuran bulanan.') },
      { id: 'contoh', title: 'Mengikuti Rp50.000 sampai ketemu', body:
        p('Lanjutkan contoh iuran warga. Jumlah barisnya 83, padahal seharusnya 84, dan selisihnya senilai satu iuran. Kamu mencocokkan nama dan menemukan satu keluarga yang baru pindah bulan ini. Pembayarannya ada, tetapi laporan mengambil daftar warga dari data awal bulan.',
          'Perhatikan bentuk perbaikannya. Rumus sama sekali tidak disentuh. Yang berubah adalah aturan tentang siapa yang ikut dihitung, dan aturan itu perlu disetujui bendahara: apakah warga yang pindah di tengah bulan masuk laporan bulan berjalan?',
          'Seandainya kamu “membetulkan” rumusnya dengan menambah Rp50.000 supaya cocok, laporan Juni akan terlihat benar dan laporan Juli salah lagi. Selisih yang ditambal di hasil akhir selalu kembali, dengan angka yang berbeda.') },
      { id: 'benar', title: 'Kapan rumus memang pantas dicurigai', body:
        ul('Jumlah barisnya cocok, dan setiap nomornya juga cocok.',
          'Selisihnya muncul hanya pada jenis tertentu, misalnya yang terkena denda.',
          'Selisihnya kecil dan tersebar, tanda khas pembulatan yang dilakukan berkali-kali.',
          'Rumusnya baru saja diubah, sementara bagian pemilih datanya tidak tersentuh.') +
        p('Ada satu jebakan kecil: jumlah baris yang cocok belum tentu berisi baris yang sama. Satu kurang dan satu dobel akan saling menutupi. Kalau jumlahnya pas tetapi totalnya tetap ganjil, bandingkan daftar nomornya, jangan hanya jumlahnya.') +
        checks('Sebelum membuka rumus',
          'Jumlah baris di sumber sudah kuhitung',
          'Jumlah baris di laporan sudah kuhitung',
          'Kalau ada penggabungan tabel, jumlahnya kuhitung sebelum dan sesudah',
          'Selisihnya kubandingkan dengan nilai satu transaksi',
          'Daftar nomornya kucocokkan kalau jumlahnya sama') +
        p('Seluruh daftar itu biasanya selesai sebelum kopimu dingin. Setelahnya, kalau rumus memang bersalah, kamu bisa membongkarnya dengan yakin bahwa bahannya sudah benar.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w24-17-cari-baris-yang-hilang',
    title: 'Mencari Baris yang Hilang dari Sebuah Total yang Selisih',
    excerpt: 'Empat langkah dari “angkanya beda” sampai “ini barisnya”, dikerjakan pada catatan setoran bank sampah, lengkap dengan perintah yang bisa kamu sesuaikan.',
    tags: ['Data', 'SQL'],
    lead: 'Selisih total itu seperti amplop tertutup. Kamu bisa menebak isinya sepanjang hari, atau membukanya dengan empat langkah yang urutannya selalu sama.',
    sections: [
      { id: 'kasus', title: 'Kasusnya', body:
        p('Sebuah bank sampah menimbang setoran warga di pos, lalu datanya masuk ke server. Laporan bulanan dibaca pengurus dari aplikasi. Bulan ini, jumlah di laporan Rp18.500 lebih rendah daripada jumlah di pos.',
          'Ada dua tempat yang menyimpan data yang sama: tabel ' + c('setoran') + ' sebagai sumber, dan tabel ' + c('laporan_setoran') + ' yang dipakai aplikasi. Tujuan kita jelas: menunjuk satu baris, menyebut nomornya, dan tahu kenapa ia tertinggal.') },
      { id: 'hitung', title: 'Langkah 1: hitung jumlah barisnya', body:
        pre("SELECT COUNT(*) FROM setoran WHERE bulan = '2027-05';          -- 162\nSELECT COUNT(*) FROM laporan_setoran WHERE bulan = '2027-05';  -- 161") +
        p('Kurang satu. Sekarang kamu tahu rumusnya bisa menunggu. Kalau hasilnya sama, tetap lanjutkan ke langkah kedua, karena satu baris yang hilang dan satu yang dobel bisa saling menutupi.',
          'Pastikan kedua hitungan memakai batas yang sama. Kesalahan yang sering terjadi: sumbernya dihitung untuk seluruh bulan, sedangkan laporannya hanya sampai kemarin. Kamu lalu mengejar baris yang memang belum waktunya masuk.') },
      { id: 'banding', title: 'Langkah 2: bandingkan nomornya', body:
        p('Tanyakan kepada database, nomor mana yang ada di sumber dan tidak ada di laporan:') +
        pre("SELECT s.nomor, s.jumlah\nFROM setoran s\nLEFT JOIN laporan_setoran l ON l.nomor = s.nomor\nWHERE s.bulan = '2027-05' AND l.nomor IS NULL;") +
        p('Hasilnya satu baris: nomor 1162, Rp18.500. Nilainya persis sama dengan selisihnya, dan itu konfirmasi yang bagus. Untuk mencari yang dobel, kelompokkan menurut nomor lalu cari yang muncul lebih dari sekali:') +
        pre('SELECT nomor, COUNT(*) FROM laporan_setoran\nGROUP BY nomor HAVING COUNT(*) > 1;') +
        p('Tidak ada akses ke database? Ekspor keduanya ke lembar kerja, urutkan menurut nomor, dan letakkan berdampingan. Baris yang bergeser akan terlihat oleh mata. Yang penting, cocokkan dengan nomor yang unik. Mencocokkan lewat nama atau nominal akan menyesatkanmu begitu ada dua setoran dengan angka yang sama.') },
      { id: 'lihat', title: 'Langkah 3: baca semua kolomnya', body:
        p('Jangan berhenti saat nomornya ketemu. Buka baris itu lengkap, lalu bandingkan dengan satu tetangganya yang selamat.') +
        table(['Kolom', 'Nomor 1162 (hilang)', 'Nomor 1161 (ada)'],
          ['jumlah', 'Rp18.500', 'Rp21.000'],
          ['jenis', 'kardus', 'kardus'],
          [b('waktu'), b('31 Mei, 23.52'), '31 Mei, 16.10'],
          ['status', 'diterima', 'diterima']) +
        p('Tetangga membuat perbedaan menonjol. Tanpa pembanding, waktu “23.52” hanya angka biasa. Dengan pembanding, ia menjadi satu-satunya hal yang berbeda. Kolom yang paling sering bicara adalah waktu, status, dan kolom yang kosong.') },
      { id: 'tetangga', title: 'Langkah 4: periksa laporan di sebelahnya', body:
        p('Sebelum menyebut sebuah baris hilang, lihat bulan sebelum dan sesudahnya. Pada kasus ini, nomor 1162 ternyata muncul di laporan Juni. Ia tidak hilang. Pada sistem ini, laporan dikelompokkan menurut waktu server memproses kiriman, dan kiriman menjelang tengah malam baru diproses setelah hari berganti.') +
        story('Perjalanan nomor 1162', 'Satu baris, dua cara menentukan bulannya.',
          { at: '23.52', title: 'Ditimbang di pos', text: 'Waktu kejadian: 31 Mei.' },
          { at: '00.03', title: 'Diproses server', text: 'Waktu proses: 1 Juni.', tag: 'batas bulan', mood: 'down' },
          { at: 'Laporan', title: 'Masuk Juni', text: 'Mei kurang Rp18.500, Juni lebih Rp18.500.' }) +
        p('Pasangan “kurang di sini, lebih di sana” dengan nilai yang sama adalah tanda bahwa barisnya hanya pindah tempat. Tanda itu mengubah pertanyaan dari “siapa yang menghapus?” menjadi “siapa yang menentukan bulannya?”') },
      { id: 'kartu', title: 'Kartu untuk disimpan', body:
        checks('Empat langkah pencarian baris',
          'Batas waktu dan filternya sama di kedua sisi',
          'Jumlah baris sumber dan laporan sudah dicatat',
          'Nomor yang hilang atau dobel sudah disebut satu per satu',
          'Baris itu dibandingkan dengan tetangga yang selamat',
          'Laporan sebelum dan sesudahnya sudah dibuka') +
        p('Kalau yang hilang ada ratusan, jangan membuka semuanya. Ambil lima, cari kesamaannya, lalu uji apakah kesamaan itu berlaku untuk sisanya. Dan selama mencari, pakai perintah yang hanya membaca. Godaan untuk “sekalian membetulkan” satu baris akan menghapus bukti terbaikmu.',
          'Setelah penyebabnya jelas, simpan kedua perintah hitung tadi. Dijalankan setiap awal bulan, keduanya bisa memberi tahu bahwa jumlah sumber dan laporan berbeda sebelum pengurus menemukannya. Beri tahu juga pengurus tentang nomor 1162, supaya mereka tidak mencari uang yang sebenarnya hanya tercatat di bulan sebelah. Lalu tanyakan aturan yang mereka inginkan: laporan mengikuti waktu penimbangan, atau waktu data diterima? Dari sudut pandang warga yang menyetor pada malam terakhir bulan Mei, jawabannya hampir pasti waktu penimbangan. Namun keputusan itu milik pengurus, dan sebaiknya tertulis.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w24-18-petunjuk-yang-pernah-kamu-tepis',
    title: 'Petunjuk yang Dulu Kamu Tepis, Kini Terlihat Terang',
    excerpt: 'Setelah bug selesai, sering ada satu petunjuk yang ternyata sudah terlihat sejak hari pertama. Telusuri alasan kamu menepisnya, karena alasan itu cenderung berulang.',
    tags: ['Refleksi', 'Bukti'],
    lead: 'Setelah jawabannya ketemu, petunjuk lama mendadak menyala. Jam yang aneh itu. Keluhan yang dianggap salah pakai itu. Rasanya mustahil dulu bisa terlewat.',
    sections: [
      { id: 'terang', title: 'Hati-hati dengan rasa “harusnya aku tahu”', body:
        p('Sebelum mulai, satu hal perlu dibereskan. Setelah mengetahui jawabannya, semua petunjuk tampak lebih jelas daripada saat kejadian. Waktu itu petunjuk tersebut duduk di antara puluhan hal lain yang sama anehnya, dan tidak ada yang memberinya lampu sorot.',
          'Jadi latihan ini tidak bertanya kenapa kamu kurang pintar. Ia bertanya bagaimana kamu memperlakukan hal yang tidak cocok pada saat kamu melihatnya. Itu sesuatu yang bisa dilatih.') },
      { id: 'pilih', title: 'Tulis satu petunjuk', body:
        p('Pilih satu masalah yang sudah selesai. Tulis petunjuk yang ternyata penting, dan kapan pertama kali ia terlihat. Untuk memancing ingatan, petunjuk yang ditepis biasanya berbentuk seperti ini:') +
        ul('Angka yang meleset sedikit, lalu dianggap pembulatan.',
          'Satu pengguna yang mengeluh sendirian, lalu dianggap salah pakai.',
          'Waktu yang tidak masuk akal, lalu dianggap jam perangkatnya kacau.',
          'Pesan peringatan yang selalu muncul, sehingga tidak dibaca lagi.',
          'Hal yang hilang setelah dimuat ulang, lalu dilupakan.') },
      { id: 'alasan', title: 'Dengan alasan apa kamu menepisnya?', body:
        p('Tulis kalimat yang kamu pakai waktu itu, lalu cari baris yang paling mirip.') +
        table(['Alasanmu', 'Yang ditunjukkannya', 'Kebiasaan tandingan'],
          ['“Cuma satu orang”', 'Kamu menimbang jumlah, belum pola', 'Tanya apa yang khusus dari orang itu'],
          ['“Pasti salah pakai”', 'Penjelasannya menjauh dari kode', 'Minta ia menunjukkan langkahnya'],
          ['“Nanti kulihat”', 'Tidak ada tempat menyimpan keanehan', 'Tulis di satu daftar, saat itu juga'],
          ['“Itu bagian lain”', 'Batas tim ikut membatasi pikiran', 'Kirim satu kalimat ke pemilik bagiannya'],
          ['“Bagian itu sudah aman”', 'Label lama menutup bukti baru', 'Buka sekali lagi dengan satu percobaan']) +
        p('Satu alasan mungkin cocok lebih dari sekali. Alasan yang paling sering muncul itulah yang layak kamu perhatikan, sebab ia akan datang lagi dengan bug yang berbeda.') },
      { id: 'peta', title: 'Mana yang pantas dikejar waktu itu?', body:
        p('Tidak semua keanehan layak dikejar sampai tuntas. Kalau semuanya dikejar, pekerjaan utama tidak pernah selesai. Letakkan petunjukmu di peta ini:') +
        quad('Petunjuk aneh, mau diapakan?', 'Kotak yang disorot layak didatangi saat itu juga.', ['Mahal diperiksa', 'Murah diperiksa'], ['Menyentuh gejala', 'Tidak menyentuh gejala'],
          [['Jadwalkan', 'Tulis, lalu siapkan waktu khusus.'], ['Periksa sekarang', 'Lima menit bisa menghemat hari.'], ['Catat saja', 'Buka lagi kalau muncul dua kali.'], ['Lihat sambil lewat', 'Cek kalau memang sedang di sana.']], 1) +
        p('Banyak petunjuk yang ditepis ternyata tinggal di kotak kanan atas: berhubungan dengan gejala, dan pemeriksaannya hanya butuh beberapa menit. Kalau petunjukmu ada di kotak kiri bawah, keputusanmu waktu itu mungkin sudah wajar. Kamu boleh berhenti menyesalinya.') },
      { id: 'cerita', title: 'Ceritakan petunjuknya, simpan jawabannya', body:
        p('Ada latihan lanjutan yang menyenangkan dan sedikit menyakitkan. Ceritakan masalah lama itu kepada seorang teman, hanya petunjuk-petunjuknya, sesuai urutan kemunculannya. Jangan sebutkan penyebabnya. Lalu tanyakan ke mana ia akan mencari.',
          'Kalau temanmu juga melewatkan petunjuk penting itu, barangkali ia memang tampak biasa pada waktunya. Kamu perlu cara mencatat yang lebih baik, dan tidak perlu menyalahkan ketajaman matamu. Kalau temanmu langsung berhenti di petunjuk tersebut, tanyakan apa yang membuatnya berhenti. Jawabannya sering berupa pengalaman yang belum kamu punya, dan sekarang bisa kamu pinjam.',
          'Bandingkan juga reaksimu saat mendengarnya. Kalau kamu ingin menyela dengan “iya, tapi waktu itu kan...”, tulis kelanjutan kalimat itu. Di sanalah alasan aslimu tinggal.') },
      { id: 'langkah', title: 'Satu tempat untuk hal yang aneh', body:
        p('Langkah berikutnya sederhana. Mulai pencarian bug berikutnya dengan satu halaman berjudul “Aneh”. Setiap kali melihat sesuatu yang tidak cocok, tulis satu baris di sana dan lanjutkan bekerja. Kamu tidak wajib menjelaskannya. Kamu hanya dilarang membuangnya.') +
        vs('Nasib satu keanehan', 'Tanpa halaman “Aneh”', 'Dengan halaman “Aneh”',
          ['Dijelaskan seadanya', 'Ditulis apa adanya'],
          ['Hilang dari ingatan', 'Bisa dibaca ulang sore hari'],
          ['Tampak berdiri sendiri', 'Terlihat berbaris dengan yang lain']) +
        p('Baris ketiga adalah hadiahnya. Satu keanehan mudah ditepis. Tiga keanehan yang ditulis berurutan sering menunjuk ke tempat yang sama, dan kamu baru bisa melihat barisan itu kalau semuanya berada di satu kertas.',
          'Sebelum menutup hari, baca halamannya sekali. Tanyakan satu hal saja: kalau semua ini punya satu penyebab, kira-kira di mana? Jawabannya boleh keliru. Setidaknya, kali ini petunjukmu mendapat giliran bicara sebelum bugnya selesai.') },
    ],
  },
];
