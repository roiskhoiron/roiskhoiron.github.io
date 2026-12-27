import { p, ul, ol, b, pre, quote, table, vs, checks, story, chat, iceberg, receipt, quad, anatomy, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w24-25-satu-baris-yang-akhirnya-berubah',
    title: 'Satu Baris Berubah, dan Pekerjaannya Belum Selesai',
    excerpt: 'Perbaikannya muat di satu baris dan angkanya langsung cocok. Sisa pekerjaannya ada di luar kode: siapa lagi yang terkena, dan apa yang akan berubah di layar mereka.',
    tags: ['Debugging', 'Rilis'],
    lead: 'Setelah tiga hari, kamu menambahkan beberapa huruf di satu baris, menjalankan ulang laporan, dan angkanya cocok sampai rupiah terakhir. Godaan terbesarnya sekarang adalah menutup laptop.',
    sections: [
      { id: 'baris', title: 'Baris yang ditunggu tiga hari', body:
        p('Ambil contoh aplikasi kasir untuk warung kopi. Laporan harian sebuah cabang kurang satu transaksi, dan penyebabnya sudah terang: server menentukan tanggal dengan jamnya sendiri, yang tertinggal tujuh jam dari jam warung. Pembeli pukul 06.40 masuk ke laporan kemarin.',
          'Perbaikannya kecil. Sebelum tanggalnya diambil, waktunya diterjemahkan dulu ke zona warung:') +
        pre("-- sebelum\nWHERE DATE(waktu) = :tanggal\n\n-- sesudah (waktu bertipe timestamptz)\nWHERE (waktu AT TIME ZONE 'Asia/Jakarta')::date = :tanggal") +
        p('Kamu menjalankan laporan Sabtu, cocok. Laporan Jumat yang tadinya kelebihan juga ikut benar. Pemilik warung mengirim foto buku kasnya dengan tanda centang besar. Rasanya seperti garis akhir.') },
      { id: 'mahal', title: 'Harga sebenarnya tidak ada di baris itu', body:
        p('Kalau dihitung per huruf, tiga hari untuk satu baris terdengar konyol. Ongkos mencarinya memang besar, tetapi ongkos itu sudah lewat. Yang belum lewat adalah akibat dari hari-hari ketika baris lama masih berjalan.',
          'Hitungan di server itu dipakai sejak dua minggu lalu. Warung yang mengeluh baru satu. Berapa banyak warung lain yang melayani pembeli sebelum pukul tujuh, membaca laporan yang keliru, dan tidak menyadarinya?') +
        iceberg('Satu keluhan dan sisanya', 'Yang melapor hanyalah orang yang kebetulan membandingkan.', 'Satu cabang: laporan kurang satu transaksi',
          'Warung lain yang buka sejak subuh', 'Laporan dua minggu yang sudah dicetak', 'Setoran yang disesuaikan mengikuti laporan', 'Bagian lain yang memakai cara mengambil tanggal yang sama') },
      { id: 'geser', title: 'Memperbaiki berarti mengubah masa lalu', body:
        p('Banyak perbaikan hanya memengaruhi kejadian berikutnya. Perbaikan pada hitungan laporan berbeda. Begitu dirilis, siapa pun yang membuka laporan minggu lalu akan melihat angka yang tidak sama dengan yang pernah ia catat.',
          'Bagi kamu, angka baru itu benar. Bagi pemilik warung yang sudah menutup buku, angka itu bergerak sendiri. Kalau tidak ada penjelasan, ia akan bertanya apa lagi yang bisa berubah diam-diam, dan pertanyaan itu wajar.') +
        story('Dari angka cocok sampai benar-benar selesai', 'Bagian kode hanya satu dari lima langkah.',
          { at: 'Langkah 1', title: 'Perbaiki dan buktikan', text: 'Sabtu dan Jumat sama-sama cocok.', mood: 'up' },
          { at: 'Langkah 2', title: 'Cari yang lain', text: 'Hitung transaksi antara tengah malam dan pukul tujuh, per warung.', tag: 'sering dilewati' },
          { at: 'Langkah 3', title: 'Siapkan kabarnya', text: 'Sebut tanggal, sebab singkat, dan angka lama serta barunya.' },
          { at: 'Langkah 4', title: 'Rilis', text: 'Kabarnya sampai lebih dulu daripada perubahannya.' },
          { at: 'Langkah 5', title: 'Pasang penjaga', text: 'Satu tes dengan transaksi pukul 06.40.', tag: 'jangan menyusul', mood: 'up' }) },
      { id: 'kabar', title: 'Pesan supaya tidak ada yang kaget', body:
        quote('“Laporan harian tanggal 3 sampai 16 akan sedikit berubah besok. Transaksi sebelum pukul tujuh pagi sempat tercatat di hari sebelumnya. Tidak ada uang yang hilang, dan jumlah keseluruhannya tetap. Untuk warung Anda, yang berubah adalah tanggal 7 dan 8. Kalau Anda sudah mencetak laporannya, silakan cetak ulang dua hari itu.”') +
        p('Pesan ini tidak menyebut UTC, server, atau basis data. Isinya menjawab tiga hal yang akan ditanyakan: apa yang berubah, uangku aman atau tidak, dan aku harus berbuat apa. Menulisnya bersama orang layanan pelanggan akan menghasilkan kalimat yang jauh lebih baik, karena merekalah yang tahu bagian mana yang biasanya membingungkan.') },
      { id: 'cari', title: 'Cari saudara dari bug yang sama', body:
        p('Cara keliru mengambil tanggal jarang ditulis hanya sekali. Telusuri kode untuk pola yang sama: laporan mingguan, batas promo, pengingat tagihan, ekspor untuk akuntan. Kamu sedang paham sekali tentang masalah ini sekarang. Sebulan lagi pemahaman itu tinggal samar.',
          'Tidak semuanya harus diperbaiki sore ini. Tulis daftarnya, perbaiki yang menyentuh uang, dan buat catatan untuk sisanya. Perubahan yang terlalu banyak dalam satu rilis akan menyulitkanmu kalau ada yang salah.') },
      { id: 'batas', title: 'Seberapa jauh perlu mengejar', body:
        p('Sesuaikan dengan akibatnya. Salah warna tombol cukup diperbaiki dan dirilis. Angka yang dipakai orang untuk menutup kas, membayar gaji, atau melapor pajak pantas mendapat kelima langkah tadi.',
          'Ukuran perubahan kode tidak bisa dijadikan patokan. Satu baris bisa mengubah laporan ratusan orang, dan seribu baris yang dirapikan bisa saja tidak terlihat oleh siapa pun. Tanyakan siapa yang akan melihat sesuatu yang berbeda besok pagi. Kalau ada namanya, pekerjaanmu selesai setelah orang itu tahu alasannya.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w24-26-sudah-ada-tesnya-menyusul',
    title: '“Sudah Ada Tesnya?” “Menyusul.” Pukul Lima Sore',
    excerpt: 'Angkanya sudah benar, matamu perih, dan rekanmu bertanya soal tes. Satu kata terasa sangat wajar saat itu. Ini yang dipertaruhkan, dan jalan tengahnya.',
    tags: ['Testing', 'Review'],
    lead: 'Pukul 16.58. Perubahan kodemu tinggal menunggu persetujuan. Rekanmu mengetik satu pertanyaan di kolom tinjauan, dan jarimu sudah menulis “menyusul ya” sebelum kamu sempat menimbangnya.',
    sections: [
      { id: 'meja', title: 'Dua orang yang sama-sama ingin pulang', body:
        p('Selama tiga hari kamu mengejar ongkos kirim yang kadang dihitung dua kali di aplikasi toko bunga. Sore ini ketemu, dan perbaikannya cuma satu syarat tambahan. Kamu sudah mencobanya dengan pesanan yang bermasalah. Benar.') +
        chat('Kolom tinjauan', 'Tidak ada yang ceroboh di sini. Keduanya hanya lelah.',
          { who: 'Peninjau', text: 'Bagus, ketemu juga. Sudah ada tesnya?' },
          { who: 'Kamu', text: 'Menyusul. Yang penting ini naik dulu, orangnya sudah nunggu tiga hari.', me: true },
          { who: 'Peninjau', text: 'Oke. Kusetujui ya.' }) +
        p('Alasanmu masuk akal. Pelanggan memang menunggu. Peninjau juga tidak enak menahan perubahan sekecil itu dari orang yang jelas-jelas kehabisan tenaga. Tiket ditutup pukul lima lewat sepuluh, dan semua orang merasa sudah berbuat baik.') },
      { id: 'terjadi', title: 'Yang terjadi pada kata “menyusul”', body:
        p('“Menyusul” terdengar seperti janji, tetapi tidak punya tanggal, tidak punya pemilik, dan tidak punya tempat untuk ditagih. Besok pagi sudah ada pekerjaan lain dengan orang lain yang menunggu. Tiketnya sudah tertutup, sehingga tidak ada apa pun di papan kerja yang mengingatkan.',
          'Lebih rugi lagi, sore itulah saat termurah untuk menulis tesnya. Kamu masih hafal pesanan mana yang memicunya, angka berapa yang salah, dan angka berapa yang benar. Tiga minggu lagi kamu harus menggali semuanya dari awal.') +
        table(['Kapan ditulis', 'Yang masih kamu ingat', 'Yang harus dikerjakan'],
          ['Sore ini', 'Data pemicu, angka salah, angka benar', 'Memindahkannya ke tes'],
          ['Besok pagi', 'Garis besarnya', 'Membuka catatan, lalu menulis'],
          ['Bulan depan', '“Ada soal ongkir dobel”', 'Mencari ulang penyebabnya']) },
      { id: 'tanda', title: 'Kenali tandanya di dirimu', body:
        ul('Kamu merasa kesal pada pertanyaannya, padahal pertanyaannya wajar.',
          'Kamu menjelaskan betapa kecilnya perubahan itu.',
          'Kamu menyebut orang yang menunggu, meskipun mereka tidak akan memakai fitur itu malam ini.',
          'Bukti yang kamu punya adalah satu kali percobaan dengan tangan.') +
        p('Kalau dua dari empat terasa kenal, kelelahanmu sedang ikut menulis balasan.') },
      { id: 'sepuluh', title: 'Sepuluh menit sebelum menekan Setuju', body:
        story('Jalan tengah di pukul lima', 'Satu tes kecil, atau janji yang bisa ditagih.',
          { at: 'Menit 0–1', title: 'Baca pertanyaannya lagi', text: 'Ia menanyakan bagaimana kita tahu kalau bug ini kembali.' },
          { at: 'Menit 1–6', title: 'Tulis satu tes saja', text: 'Masukkan pesanan yang bermasalah. Ongkos kirim harus muncul sekali.', tag: 'cukup satu' },
          { at: 'Menit 6–8', title: 'Buktikan ia bisa gagal', text: 'Batalkan perbaikannya sebentar. Tesnya harus merah.', mood: 'down' },
          { at: 'Menit 8–10', title: 'Kembalikan dan kirim', text: 'Pasang lagi perbaikannya. Hijau, lalu minta persetujuan.', mood: 'up' }) +
        p('Langkah ketiga sering dilupakan. Tes yang tetap hijau tanpa perbaikan tidak menjaga apa-apa. Ia hanya menemanimu.') },
      { id: 'tidak', title: 'Kalau sepuluh menit memang tidak ada', body:
        p('Kadang keadaannya sungguh mendesak: pembeli ditagih dobel setiap menit. Rilis perbaikannya. Tidak ada yang akan berterima kasih karena kamu menahan perbaikan demi kerapian. Bedanya, ubah “menyusul” menjadi sesuatu yang bisa dilihat orang lain.') +
        vs('Dua versi janji', 'Menguap', 'Bisa ditagih',
          ['“Menyusul ya”', '“Tesnya kukerjakan besok, sebelum jam 10”'],
          ['Tiket ditutup', 'Tiket tetap terbuka sampai tesnya masuk'],
          ['Data pemicunya di kepala', 'Nomor pesanannya ditulis di tiket']) },
      { id: 'peninjau', title: 'Kalau kamu yang bertanya', body:
        p('Pertanyaanmu tadi sudah tepat, dan jawabannya belum menjawab. Kamu tidak perlu menjadi galak. Tawarkan bantuan yang konkret: “Kirim nomor pesanannya. Aku yang tulis tesnya, kamu istirahat.” Mata yang segar bisa menyelesaikannya dalam waktu singkat, dan temanmu pulang tanpa membawa utang.',
          'Kalau tetap diputuskan rilis tanpa tes, mintalah satu hal sebelum menekan tombol: tiketnya jangan ditutup dulu. Satu kartu yang masih berada di papan kerja akan mengingatkan kalian besok pagi, ketika semua orang sudah lupa bahwa ada kata “menyusul”.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w24-27-yang-mahal-adalah-menemukannya',
    title: 'Yang Mahal Adalah Tahu Baris Mana yang Harus Diubah',
    excerpt: 'Tiga hari kerja dan satu baris berubah. Nilainya tersimpan di perjalanan menuju baris itu, dan akan hilang kalau tidak ada yang menuliskannya di tiket.',
    tags: ['Dokumentasi', 'Debugging'],
    lead: 'Tukang servis datang, mengetuk pipa di tiga tempat, lalu mengencangkan satu mur. Seperempat putaran. Pemilik rumah melihat tagihannya dan bertanya, “Cuma segitu?”',
    sections: [
      { id: 'mur', title: 'Seperempat putaran yang tepat', body:
        p('Mengencangkan mur bisa dilakukan siapa saja. Yang dibayar adalah tahu mur mana, ke arah mana, dan kenapa enam mur lain di sebelahnya dibiarkan. Pekerjaan mencari bug memiliki bentuk yang sama. Hasil akhirnya kecil, dan hampir seluruh usahanya tidak terlihat di hasil itu.',
          'Karena itu jumlah baris adalah penggaris yang aneh untuk pekerjaan ini. Penggaris itu akan menilai tiga hari menghapus satu tanda sebagai nyaris tidak bekerja, dan menilai lima ratus baris tambalan yang salah tempat sebagai produktif.') +
        receipt('Isi dari “cuma satu baris”', 'Contoh perincian untuk sebuah pencarian tiga hari.', 'satu baris yang benar',
          ['Membuat bugnya muncul sesuai perintah', 'setengah hari'],
          ['Menggugurkan dugaan yang keliru', 'satu setengah hari'],
          ['Menemukan bukti yang menentukan', 'beberapa jam'],
          ['Memastikan perbaikannya tidak merusak', 'setengah hari'],
          ['Mengetik perbaikannya', 'satu menit']) },
      { id: 'hilang', title: 'Pengetahuan yang menguap di sore hari', body:
        p('Bagian yang mahal itu sekarang ada di kepalamu: dugaan mana yang sudah gugur, bukti mana yang membalik arah, dan siapa saja yang terkena akibatnya. Kalau tiketnya ditutup dengan tulisan “sudah diperbaiki”, semuanya ikut pulang bersamamu.',
          'Orang berikutnya akan menemukan satu baris ganjil di kode. Misalnya, sebuah aplikasi klinik menunggu dua detik sebelum mencetak kartu pasien. Tanpa cerita, jeda itu tampak seperti kecerobohan. Seseorang menghapusnya demi kecepatan, dan kartu kosong mulai keluar lagi dari mesin cetak.') +
        quote('Satu baris tanpa alasan akan dianggap kesalahan oleh orang yang rapi.') },
      { id: 'tiga', title: 'Tiga hal yang layak ditulis', body:
        ol(b('Dugaan yang gugur, beserta alasannya.') + ' “Bukan kabel printer: diganti, kartu kosong tetap muncul.” Ini mencegah orang lain mengulang perjalanan yang sama.',
          b('Bukti yang menentukan.') + ' “Kartu kosong hanya muncul kalau perintah cetak datang kurang dari dua detik setelah foto disimpan.”',
          b('Akibatnya bagi pengguna.') + ' “Terjadi di klinik yang memakai kamera baru. Kartu yang keluar kosong perlu dicetak ulang.”') +
        p('Tulisannya boleh pendek. Lima atau enam kalimat sudah memadai. Urutannya juga tidak perlu mengikuti kronologi. Mulailah dari penyebab, karena itulah yang dicari orang ketika membukanya setahun lagi.') +
        anatomy('Contoh catatan penutup', 'Tiga kalimat, dan satu baris itu tidak lagi misterius.',
          ['Kartu kosong muncul karena foto belum selesai disimpan saat dicetak.', 'Penyebab, dalam satu kalimat.'],
          ['Sudah dicoba: ganti kabel, ganti driver, ganti kertas.', 'Jalan buntu yang tidak perlu diulang.'],
          ['Jeda dua detik ini sementara, diganti setelah kamera memberi tanda selesai.', 'Alasan baris itu ada, dan kapan boleh dihapus.']) },
      { id: 'tempat', title: 'Tulis di tempat yang akan dibuka', body:
        table(['Tempat', 'Cocok untuk', 'Siapa yang menemukannya'],
          ['Komentar di dekat baris', 'Alasan bentuknya aneh', 'Orang yang hendak mengubahnya'],
          ['Pesan commit', 'Penyebab dan pilihan perbaikannya', 'Orang yang menelusuri riwayat'],
          ['Tiket', 'Perjalanan, akibat, dan orang yang terkena', 'Tim dan layanan pelanggan']) +
        p('Kamu tidak perlu menyalin semuanya ke tiga tempat. Tulis lengkap di satu tempat, lalu arahkan dari yang lain. Komentar di kode cukup menyebut alasan dan nomor tiketnya.') },
      { id: 'lain', title: 'Prinsip yang sama di ruang periksa', body:
        p('Dokter menulis di rekam medis hasil pemeriksaan yang ternyata normal. Sekilas itu seperti mencatat hal yang tidak ada. Bagi dokter jaga malam, catatan itu berharga: tiga kemungkinan sudah dicoret, sehingga pencariannya dimulai dari kemungkinan keempat.',
          'Mencatat jalan buntu bekerja dengan cara yang sama di tiketmu. Kegagalan yang tertulis adalah peta. Kegagalan yang tidak ditulis hanya kelelahan.') },
      { id: 'batas', title: 'Kapan cukup satu kalimat', body:
        p('Salah ketik pada label tidak butuh riwayat. Ukurannya adalah kejutan: kalau penyebabnya mengejutkanmu, ia akan mengejutkan orang lain, dan layak diceritakan. Kalau kamu bisa menebaknya dalam semenit, satu kalimat saja.',
          'Hati-hati juga agar catatan tidak berubah menjadi pembelaan atas lamanya waktu. Pembaca tidak perlu tahu betapa sulitnya hari Selasa. Ia perlu tahu apa yang sudah kamu singkirkan, supaya hari Selasanya sendiri bisa dipakai untuk hal lain.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w24-28-mitos-angka-cocok-tiket-ditutup',
    title: 'Mitos: Angkanya Sudah Cocok, Tiketnya Boleh Ditutup',
    excerpt: 'Angka yang cocok membuktikan satu kasus sudah benar. Masih ada orang lain yang mungkin terkena, laporan lama yang akan bergeser, dan mereka yang belum diberi tahu.',
    tags: ['Kualitas', 'Mitos'],
    lead: 'Seorang anggota koperasi mengeluh bunga simpanannya kurang tujuh ratus rupiah. Kamu memperbaikinya, angkanya sekarang tepat, dan ia mengucapkan terima kasih. Ada alasan kuat untuk merasa selesai. Ada juga beberapa ratus anggota lain.',
    sections: [
      { id: 'enak', title: 'Kenapa rasanya sudah tamat', body:
        p('Tiket itu ditulis tentang satu angka. Angkanya salah, sekarang benar, dan pelapornya puas. Semua yang tertulis di tiket sudah terpenuhi. Menambah pekerjaan setelah titik ini terasa seperti mengarang tugas baru.',
          'Ada juga unsur lega. Setelah berhari-hari mencari, angka yang cocok memberi kepuasan yang sulit ditandingi. Otakmu menutup kasusnya beberapa menit sebelum jarimu menutup tiketnya.') },
      { id: 'satu', title: 'Yang sebenarnya dibuktikan', body:
        p('Angka yang cocok menjawab satu pertanyaan: untuk anggota ini, pada bulan ini, hasilnya sekarang benar. Pertanyaan lain belum tersentuh.') +
        vs('Dari satu kasus ke semua kasus', 'Sudah terbukti', 'Belum dijawab',
          ['Anggota ini benar', 'Siapa lagi yang kurang?'],
          ['Bulan ini benar', 'Bagaimana bulan-bulan sebelumnya?'],
          ['Hitungan barunya jalan', 'Apakah bunga yang sudah dibayar dikoreksi?'],
          ['Pelapor sudah tahu', 'Siapa yang mengabari yang lain?']) +
        p('Bahkan “cocok” pun perlu dicurigai sedikit. Dua kesalahan bisa saling menutupi dan menghasilkan angka yang tepat untuk satu orang. Coba juga satu anggota yang tidak pernah bermasalah. Angkanya harus tetap sama seperti kemarin.') },
      { id: 'kaget', title: 'Angka yang bergerak sendiri', body:
        p('Pada aplikasi keuangan, angka yang berubah tanpa penjelasan bisa sama mengagetkannya dengan angka yang salah. Bayangkan seorang anggota yang rajin mencatat saldonya di buku kecil. Hari Senin saldonya berbeda dari catatan hari Jumat, padahal ia tidak menyetor dan tidak menarik.',
          'Selisihnya menguntungkan dia. Ia tetap gelisah. Kalau saldo bisa naik sendiri, ia juga bisa turun sendiri. Kepercayaan pada aplikasi keuangan bertumpu pada satu harapan sederhana: angka hanya berubah karena sesuatu yang bisa disebutkan.') +
        quote('“Bunga Juni Anda kami koreksi, bertambah Rp700. Ada kekeliruan pembulatan yang sudah kami perbaiki. Rinciannya ada di riwayat simpanan.” Dua baris seperti ini mengubah kejutan menjadi bukti bahwa ada yang menjaga.') },
      { id: 'siapa', title: 'Menentukan siapa yang perlu tahu', body:
        quad('Siapa yang dikabari, dan bagaimana', 'Kotak yang disorot dikabari sebelum perbaikannya dirilis.', ['Angkanya tetap', 'Angkanya berubah'], ['Sudah memakai angkanya', 'Belum memakai angkanya'],
          [['Tidak perlu pesan', 'Siapkan jawaban kalau bertanya.'], ['Kabari langsung', 'Sebut angka lama, angka baru, dan sebabnya.'], ['Tidak perlu apa-apa', 'Cukup tercatat di riwayat rilis.'], ['Beri catatan', 'Keterangan singkat di layar sudah memadai.']], 1) +
        p('“Sudah memakai” berarti angkanya telah dipakai untuk memutuskan sesuatu: menutup buku, membayar orang, melapor ke pengurus. Untuk mereka, perbaikanmu membuka kembali pekerjaan yang sudah dianggap rampung.',
          'Untuk mengisi peta itu kamu butuh daftar. Jalankan hitungan lama dan hitungan baru berdampingan pada seluruh data, lalu ambil yang hasilnya berbeda. Jumlahnya mungkin tiga, mungkin tiga ratus. Yang mana pun, kamu lebih baik mengetahuinya sebelum rilis.') },
      { id: 'ganti', title: 'Kapan sebuah tiket benar-benar selesai', body:
        p('Ganti ukuran “angkanya cocok” dengan tiga keadaan yang bisa dilihat: semua yang terkena sudah diketahui, perubahan pada data lama sudah diputuskan, dan orang yang akan melihat angka baru sudah diberi tahu.',
          'Kata “diputuskan” penting. Kadang pilihannya adalah membiarkan laporan lama apa adanya, karena periodenya sudah ditutup dan dilaporkan. Koreksinya dibuat sebagai catatan terpisah di bulan berjalan. Itu keputusan pengurus atau bagian keuangan. Tugasmu membuat mereka tahu bahwa ada yang harus diputuskan.') },
      { id: 'benar', title: 'Kapan boleh langsung ditutup', body:
        p('Mitos ini tidak selalu salah. Kamu boleh menutup tiket begitu angkanya cocok kalau:') +
        ul('angkanya dihitung ulang setiap kali dibuka dan tidak ada yang mencatatnya,',
          'penyebabnya hanya bisa mengenai satu orang, misalnya salah input pada satu akun,',
          'fiturnya belum dipakai orang lain,',
          'atau yang keliru hanya tampilan, sedangkan data dan keputusannya tidak terpengaruh.') +
        p('Di luar itu, tahan jempolmu sebentar. Lima menit untuk menjalankan perbandingan pada seluruh data jauh lebih murah daripada menerima keluhan yang sama dari anggota kedua, ketiga, dan keempat, masing-masing merasa menjadi orang pertama yang menemukannya.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w24-29-empat-pertanyaan-sebelum-menutup-tiket',
    title: 'Empat Pertanyaan yang Dijawab Sebelum Menutup Tiket Bug',
    excerpt: 'Penyebab dalam satu kalimat, siapa lagi yang terkena, data lama mana yang berubah, dan apa yang memberi tahu kalau bugnya kembali. Lengkap dengan contoh isian.',
    tags: ['Tiket', 'Debugging'],
    lead: 'Tombol “Tutup” hanya butuh satu klik, dan itulah masalahnya. Empat pertanyaan berikut memberi sedikit gesekan di tempat yang tepat, persis ketika kamu paling ingin segera selesai.',
    sections: [
      { id: 'kasus', title: 'Kasus yang kita pakai', body:
        p('Sebuah bengkel memakai aplikasi yang mengirim pengingat servis motor tiap tiga bulan. Beberapa pelanggan mendapat pengingat dua minggu terlalu cepat. Penyebabnya sudah ditemukan: saat pelanggan mengganti nomor polisi, sistem mengambil tanggal servis motor sebelumnya. Perbaikannya sudah berjalan di server uji.',
          'Tiketnya siap ditutup, kata perasaanmu. Sekarang isi empat jawabannya.') },
      { id: 'sebab', title: '1. Apa penyebabnya, dalam satu kalimat?', body:
        p('Satu kalimat memaksa kejelasan. Tulis dengan pola “karena A, maka B terjadi ketika C”:') +
        quote('“Karena tanggal servis dicari berdasarkan pelanggan, pengingat memakai tanggal motor lama ketika pelanggan mengganti motornya.”') +
        p('Bandingkan dengan “ada bug di pengingat”. Kalimat kedua mengulang gejalanya. Kalau kamu butuh tiga kalimat dengan kata “sepertinya”, penyebabnya mungkin belum benar-benar ditemukan. Lebih baik ketahuan sekarang.') },
      { id: 'siapa', title: '2. Siapa lagi yang mungkin terkena?', body:
        p('Pelapor adalah orang yang kebetulan sadar. Dari kalimat penyebabmu, ambil bagian “ketika C”, lalu cari semua yang memenuhinya. Di sini: seluruh pelanggan yang pernah mengganti motor. Misalkan hasilnya 26 orang, dan 9 di antaranya sudah menerima pengingat yang keliru.',
          'Lihat juga bagian lain yang memakai cara pencarian yang sama. Kupon servis gratis ternyata juga mencari tanggal berdasarkan pelanggan. Catat, dan buat tiket tersendiri.') },
      { id: 'lama', title: '3. Data lama mana yang berubah?', body:
        table(['Setelah perbaikan', 'Berubah?', 'Tindakan'],
          ['Jadwal pengingat berikutnya', 'Ya, untuk 26 orang', 'Hitung ulang sekali'],
          ['Pengingat yang sudah terkirim', 'Tidak bisa ditarik', 'Kirim pesan pembetulan ke 9 orang'],
          ['Riwayat servis', 'Tidak', 'Tidak ada'],
          ['Laporan jumlah pengingat bulan lalu', 'Tidak', 'Beri catatan di laporan']) +
        p('Menulis “tidak ada yang berubah” juga jawaban yang sah, asalkan kamu sudah memeriksanya. Orang yang membacanya nanti perlu tahu bahwa pertanyaannya pernah diajukan.') },
      { id: 'kembali', title: '4. Apa yang akan memberi tahu kalau ia kembali?', body:
        p('Pertanyaan ini paling sering kosong. Jawabannya tidak harus selalu tes otomatis. Pilih penjaga yang sesuai dengan cara bug itu bisa kembali.') +
        cycle('Penjaga yang baik', 'Kalau salah satu langkahnya hilang, bug bisa kembali tanpa ada yang tahu.', 'penjaga',
          ['Berjalan', 'tanpa harus diingat oleh seseorang'],
          ['Gagal', 'ketika bugnya benar-benar ada'],
          ['Terlihat', 'oleh orang yang bisa bertindak'],
          ['Menunjuk', 'ke tiket ini, supaya ceritanya terbaca']) +
        p('Untuk bengkel ini: satu tes dengan pelanggan yang mengganti motor, dan tanggal pengingatnya harus mengikuti motor baru. Kalau bugnya berasal dari data pihak lain, penjaganya bisa berupa pemeriksaan harian yang menghitung pengingat berjarak kurang dari sepuluh minggu.',
          'Kalau nomor empat masih kosong, tiketnya belum siap ditutup. Boleh dirilis lebih dulu. Hanya saja kartunya tetap terbuka.') },
      { id: 'templat', title: 'Templat untuk disalin', body:
        pre('Penyebab  : Karena [A], maka [B] terjadi ketika [C].\nTerkena   : [jumlah] dari [kelompok], dicari dengan [cara].\nData lama : [yang berubah] / tidak ada, sudah dicek di [tempat].\nPenjaga   : [tes atau pemeriksaan], gagal kalau [keadaan].\nDikabari  : [siapa], pada [tanggal].') +
        checks('Sebelum menekan Tutup',
          'Penyebabnya muat dalam satu kalimat tanpa “sepertinya”',
          'Yang terkena dicari dari data, tidak hanya dari laporan',
          'Perubahan pada data lama sudah diputuskan',
          'Penjaganya sudah pernah dilihat gagal',
          'Orang yang terkena sudah dikabari') +
        p('Untuk bug kecil, seluruh templat bisa terisi dalam dua menit. Salah ketik di halaman bantuan? Tulis penyebabnya, beri tanda tidak ada pada sisanya, dan tutup. Yang ingin dihindari adalah menutup tiket penting dengan kebiasaan yang sama seperti menutup tiket salah ketik.',
          'Setelah beberapa minggu, baca ulang jawaban nomor empat dari tiket-tiket lama. Kalau banyak yang berisi “akan dibuat nanti”, kamu sudah tahu dari mana bug yang kembali itu berasal.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w24-30-satu-baris-termahalmu',
    title: 'Satu Baris Termahal dalam Hidupmu, dan Cara Menceritakannya',
    excerpt: 'Ingat perubahan terkecil yang memakan waktu paling lama. Lalu latih jawaban untuk orang yang bertanya, “Tiga hari cuma ini?”, tanpa defensif dan tanpa merendah.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Barangkali satu tanda kurung. Barangkali satu huruf besar pada nama berkas. Kalau dilihat dari layar, perubahannya nyaris tidak ada. Kalau dilihat dari kalendermu, ia memakan hampir seluruh pekan.',
    sections: [
      { id: 'pilih', title: 'Temukan barisnya', body:
        p('Tulis satu perubahan kecil yang harganya paling besar bagimu. Kalau kamu belum lama menulis kode, pakai contoh lain: satu sel rumus di lembar kerja, satu pengaturan di mesin cetak, satu nomor rekening yang tertukar dua angka.',
          'Di sampingnya, tulis tiga angka perkiraan: waktu untuk membuat masalahnya muncul lagi, waktu untuk mencari penyebabnya, dan waktu untuk mengubahnya. Hampir selalu angka terakhir yang paling kecil. Lihat angka mana yang paling besar.') +
        table(['Yang paling lama', 'Yang mungkin bisa dilatih'],
          ['Memunculkan masalahnya lagi', 'Meminta bukti lengkap sejak laporan pertama'],
          ['Mencari penyebabnya', 'Membelah ruang pencarian, menulis dugaan yang gugur'],
          ['Meyakinkan orang bahwa itu bug', 'Menyiapkan satu contoh yang bisa dilihat siapa pun'],
          ['Merilis perubahannya', 'Proses di timmu, dan itu layak dibicarakan bersama']) },
      { id: 'tanya', title: 'Lalu seseorang bertanya', body:
        p('“Tiga hari cuma ini?” Pertanyaan itu bisa datang dari atasan, klien, atau suara di kepalamu sendiri. Ingat apa yang kamu jawab, atau apa yang ingin kamu jawab. Biasanya jatuh ke salah satu dari tiga nada.') +
        chat('Tiga jawaban untuk satu pertanyaan', 'Hanya yang terakhir memberi informasi kepada penanya.',
          { who: 'Penanya', text: 'Tiga hari cuma ini?' },
          { who: 'Membela diri', text: 'Coba saja sendiri kalau gampang.', me: true },
          { who: 'Merendah', text: 'Iya, maaf, aku memang lambat.', me: true },
          { who: 'Menjelaskan', text: 'Mengubahnya satu menit. Mencarinya tiga hari, karena ada empat tempat yang mungkin. Tiga sudah terbukti aman.', me: true }) +
        p('Jawaban pertama menutup pembicaraan. Jawaban kedua mengajarkan penanya bahwa ukuran perubahan memang ukuran kerjamu. Jawaban ketiga menunjukkan hasil lain yang ikut didapat: tiga tempat yang sekarang bisa dipercaya.') },
      { id: 'susun', title: 'Susun versimu', body:
        p('Pakai kerangka tiga kalimat ini untuk baris yang tadi kamu tulis:') +
        ol('Apa akibatnya sebelum diperbaiki, dari sisi pengguna.',
          'Apa yang membuatnya sulit ditemukan.',
          'Apa yang sekarang kita tahu atau punya, dan sebelumnya tidak.') +
        quote('Contoh: “Struk pembeli di jam sibuk kadang kosong. Penyebabnya hanya muncul kalau dua kasir mencetak bersamaan, jadi percobaan sendirian selalu berhasil. Sekarang ada pemeriksaan otomatis untuk keadaan itu.”') +
        p('Kalau kalimat ketiga sulit diisi, itu temuan yang jujur. Artinya tiga hari tersebut hanya menghasilkan satu baris, dan pengetahuannya belum disimpan di mana pun. Masih ada waktu untuk menuliskannya.') },
      { id: 'sebagian', title: 'Bagian yang memang terlalu lama', body:
        p('Menghargai usaha tidak berarti semua waktunya wajar. Tengok lagi pencarianmu dan cari satu titik ketika kamu sebenarnya bisa berbelok lebih cepat. Pilihlah satu saja.') +
        ul('Apakah ada saat kamu mengulang pemeriksaan yang sama dengan harapan berbeda?',
          'Berapa lama jarak antara buntu dan bertanya kepada orang lain?',
          'Adakah bagian yang kamu lewati karena terlihat sepele?',
          'Apakah kamu mengejar dua dugaan sekaligus, sehingga tidak satu pun tuntas?') +
        p('Jawabannya lebih berguna daripada penyesalan umum. “Aku menunggu dua hari sebelum bertanya” bisa diubah lain kali. “Aku kurang teliti” tidak memberi tahu harus berbuat apa.') },
      { id: 'terima', title: 'Kalau kamu yang bertanya', body:
        p('Ingat juga saat kamu berada di sisi seberang, melihat hasil kerja orang yang tampak kecil. Tukang jahit yang meminta waktu seminggu untuk memindahkan satu ritsleting. Bagian administrasi yang membetulkan satu huruf di akta. Apa yang kamu katakan waktu itu?',
          'Ada pertanyaan yang memberi ruang lebih baik: “Bagian mana yang paling makan waktu?” Orang akan bercerita dengan senang hati, dan kamu akan tahu apakah ada yang bisa dibantu lain kali.') },
      { id: 'langkah', title: 'Satu hal untuk dikerjakan', body:
        p('Buka tiket atau catatan dari baris termahalmu kalau masih ada. Baca seolah kamu orang baru. Kalau isinya hanya “sudah diperbaiki”, tambahkan tiga kalimat yang tadi kamu susun. Kamu mungkin satu-satunya orang yang masih ingat.') +
        checks('Catatan refleksimu',
          'Satu baris termahal dan perkiraan waktunya',
          'Bagian yang paling lama, dan latihannya',
          'Jawaban tiga kalimat untuk “cuma ini?”',
          'Satu titik ketika aku bisa berbelok lebih cepat',
          'Ceritanya sudah tersimpan di tempat yang bisa dibuka orang lain') +
        p('Simpan jawaban tiga kalimat itu. Ia akan berguna dalam penilaian kerja, wawancara, atau obrolan dengan orang yang baru mulai dan merasa bodoh karena menghabiskan dua hari untuk satu tanda titik koma.') },
    ],
  },
];
