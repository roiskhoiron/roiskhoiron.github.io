import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, iceberg, screens, quad, receipt, fig, node, arr, row, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w44-13-baris-kosong-di-sebelah-uang-orang',
    title: 'Baris Kosong yang Berdiri di Sebelah Uang Orang',
    excerpt: 'Alat review menampilkan semua komentar dengan kotak yang sama besar. Kenapa bekerja dari atas ke bawah membuat hal terpenting justru tertinggal.',
    tags: ['Code review', 'Prioritas'],
    lead: 'Komentar nomor dua meminta satu baris kosong dihapus. Komentar nomor tiga bilang uang donatur bisa salah hitung. Di layar, keduanya tampak setara.',
    sections: [
      { id: 'pagi', title: 'Pagi yang terasa produktif', body:
        p('Setelah semalam menenangkan diri, kamu membuka lagi halaman review aplikasi donasi itu. Kali ini kamu siap bekerja. Ada dua puluh komentar, jadi kamu mulai dari yang teratas.',
          'Spasi, beres. Nama variabel, beres. Komentar ketiga membahas cara nominal disimpan, dan kamu berhenti sebentar. Sepertinya agak susah. Nanti saja. Komentar keempat soal spasi lagi, beres. Setengah jam kemudian tujuh komentar sudah selesai, dan kamu merasa rajin.',
          'Perasaan itu jujur, karena kamu memang bekerja. Hanya saja, kalau ada yang bertanya apakah aplikasinya sekarang lebih aman daripada setengah jam lalu, jawabannya tidak. Semua yang kamu kerjakan membuat kodenya lebih enak dilihat. Uang donatur masih disimpan dengan cara yang sama.') },
      { id: 'urutan', title: 'Urutan yang tidak pernah berjanji apa-apa', body:
        p('Kebanyakan alat review menyusun komentar menurut letaknya di berkas. Baris 12 sebelum baris 40, berkas berawalan A sebelum berkas berawalan N. Urutan itu masuk akal untuk membaca kode. Ia tidak pernah berjanji bahwa yang di atas lebih penting.',
          'Tampilannya ikut mengaburkan. Kotaknya sama lebar, hurufnya sama besar, tombol balasnya sama. Mata kita terbiasa mengandalkan ukuran dan posisi untuk menilai bobot, seperti judul koran yang dicetak besar. Di sini petunjuk itu tidak ada, jadi kita memakai petunjuk yang salah: apa pun yang muncul duluan.') +
        table(['No.', 'Komentar', 'Kalau dibiarkan'],
          ['1', 'Ada dua baris kosong berturut-turut.', 'Tidak ada yang rugi'],
          ['2', 'Nama <code>x</code> tidak menjelaskan isinya.', 'Orang berikutnya bingung sebentar'],
          ['3', 'Nominal disimpan sebagai <code>double</code>.', 'Jumlah donasi bisa berselisih'],
          ['4', 'Kurang satu spasi di sini.', 'Tidak ada yang rugi'],
          ['18', 'Blok <code>catch</code> ini kosong.', 'Donatur mengira donasinya terkirim']) },
      { id: 'mudah', title: 'Kenapa yang mudah selalu menang', body:
        p('Kamu melewati komentar ketiga karena alasannya masuk akal: susah. Yang jarang disadari, setiap komentar mudah yang selesai memberi rasa lega kecil, dan rasa itu mengajakmu mencari yang mudah berikutnya. Daftar yang dikerjakan dari atas pelan-pelan berubah menjadi daftar yang dikerjakan dari yang ringan.',
          '“Nanti saja” juga jarang punya jam. Setelah lima belas komentar selesai, tenagamu sudah berkurang dan hari sudah sore. Yang tersisa justru pekerjaan yang butuh kepala paling segar.') },
      { id: 'pendek', title: 'Kalimat pendek yang membawa beban', body:
        p('Ada petunjuk lain yang menipu, yaitu panjang komentar. Orang bisa menulis tiga alinea tentang penamaan, lengkap dengan contoh, karena soal selera memang butuh penjelasan. Hal yang jelas berbahaya sering cukup ditulis satu kalimat, karena penulisnya mengira akibatnya sudah terang.') +
        chat('Dua komentar dari orang yang sama', 'Yang kedua empat kali lebih pendek. Beratnya terbalik.',
          { who: 'Pemeriksa', text: 'Untuk nama fungsi, biasanya kami pakai kata kerja di depan, misalnya simpanNominal atau hitungBiaya, supaya enak dicari. Yang ini bisa disesuaikan kalau sempat.' },
          { who: 'Pemeriksa', text: 'catch-nya kosong, donatur tidak tahu kalau gagal.' }) +
        p('Bayangkan akibat kalimat kedua. Seseorang menekan Kirim, jaringannya putus, dan layarnya tidak berkata apa-apa. Ia menutup aplikasi dengan perasaan sudah menolong orang. Uangnya tidak pernah sampai, dan tidak ada yang tahu.') },
      { id: 'akibat', title: 'Mengurutkan menurut akibat', body:
        p('Kamu tidak bisa meminta alatnya menilai bobot, jadi urutan yang satu ini harus kamu buat sendiri. Untuk setiap komentar, tanyakan apa yang terjadi kalau ini tidak pernah dikerjakan. Jawabannya biasanya jatuh ke salah satu dari tiga tempat:') +
        ol(b('Ada pengguna yang dirugikan.') + ' Uang, data, keamanan, atau orang yang salah mengira sesuatu sudah berhasil.',
          b('Rekan kerja akan kesulitan.') + ' Kode yang susah dibaca atau diubah.',
          b('Tidak ada yang terasa.') + ' Selera, spasi, dan susunan.') +
        p('Kerjakan dari kelompok pertama, sepagi mungkin. Kelompok ketiga bisa diselesaikan sekaligus di akhir, dan sebagian bahkan bisa diserahkan kepada alat perapi kode.') },
      { id: 'batas', title: 'Yang kecil tetap perlu diselesaikan', body:
        p('Mengurutkan tidak sama dengan mengabaikan. Nama yang membingungkan, dibiarkan di banyak tempat, akhirnya menyulitkan orang yang sedang memperbaiki bug penting. Kerapian punya nilai, hanya saja ia jarang punya tenggat yang mendesak.',
          'Ada juga saat ketika memulai dari yang kecil itu wajar. Kalau kepalamu masih beku, membereskan satu dua spasi bisa menjadi pemanasan. Batasi waktunya, misalnya sepuluh menit, lalu buka komentar yang tadi kamu beri label “nanti saja”. Label itu sering menempel tepat pada hal yang paling membutuhkanmu.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w44-14-tujuh-beres-satu-dilewati',
    title: 'Tujuh Komentar Beres, Satu Sengaja Dilewati',
    excerpt: 'Daftar hampir bersih dan kamu merasa rajin. Lalu mata berhenti di satu komentar yang tadi dilompati. Kenali saat “nanti saja” menyembunyikan hal penting.',
    tags: ['Prioritas', 'Kebiasaan kerja'],
    lead: 'Kamu menggulir ke atas untuk melihat hasil kerjamu, dan di antara deretan tanda selesai ada satu kotak yang masih terbuka. Kamu ingat persis kenapa.',
    sections: [
      { id: 'gambar', title: 'Gambaran situasinya', body:
        p('Kamu sedang membereskan masukan untuk aplikasi penitipan hewan. Tujuh komentar selesai dalam setengah jam. Teks tombol sudah diganti, dua fungsi sudah ditukar urutannya, nama variabelnya sudah jelas. Halaman reviewnya mulai terlihat bersih.',
          'Yang tersisa berbunyi: “Kalau dua pemilik memesan kandang terakhir bersamaan, siapa yang dapat?” Kamu membacanya tadi, merasa berat, lalu lanjut ke bawah. Sekarang kamu membacanya lagi, lebih pelan. Dan kamu tahu jawabannya: dua-duanya dapat. Dua anjing, satu kandang, dan dua pemilik yang sudah berangkat ke luar kota.') },
      { id: 'terjadi', title: 'Apa yang dikerjakan “nanti saja”', body:
        p('Kalimat itu terdengar seperti rencana. Ia punya kata keterangan waktu, dan terasa bertanggung jawab. Tetapi coba perhatikan apa yang tidak ada: jam, langkah, dan alasan yang jujur.') +
        iceberg('Dua kata yang sopan', 'Di bawah “nanti saja” biasanya ada salah satu dari ini.', '“Nanti saja, agak susah”',
          'Aku tidak paham maksud komentarnya', 'Aku takut rancanganku harus diubah', 'Aku tidak tahu harus mulai dari mana', 'Aku malu bertanya', 'Aku belum memikirkan akibatnya') +
        p('Melewati komentar itu sendiri bukan kesalahan. Kamu memang tidak harus mengerjakannya pertama kali. Kesalahannya muncul ketika kamu melewatinya tanpa mencatat bahwa ia penting, sehingga ia mendapat nasib yang sama dengan spasi yang belum sempat dirapikan.') },
      { id: 'tanda', title: 'Tanda komentar yang dilewati itu berat', body:
        ul('Kamu membacanya lebih dari sekali, lalu tetap menggulir.',
          'Kamu bisa menyebut kenapa sulit, tetapi tidak bisa menyebut apa akibatnya.',
          'Isinya berbentuk pengandaian: “kalau dua orang…”, “kalau jaringannya…”, “kalau datanya kosong…”.',
          'Ada kata uang, data, hapus, kirim, atau akses di dalamnya.',
          'Kamu merasa lega setelah pindah ke komentar berikutnya.') +
        p('Rasa lega di butir terakhir adalah petunjuk yang bagus. Tidak ada yang merasa lega setelah melompati permintaan menghapus baris kosong.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama setelah menyadarinya', body:
        p('Godaan pertama adalah langsung memperbaiki dengan terburu-buru karena merasa bersalah. Tahan sebentar. Yang kamu perlukan sekarang adalah ukuran masalahnya.') +
        story('Dari rasa dingin di punggung ke rencana', 'Contoh pembagian waktu. Kodenya belum disentuh sama sekali.',
          { at: 'Menit 1', title: 'Hentikan yang lain', text: 'Spasi nomor delapan bisa menunggu.' },
          { at: 'Menit 2–4', title: 'Ceritakan akibatnya', text: 'Tulis satu kalimat dengan orang di dalamnya: siapa mengalami apa.', tag: 'paling penting' },
          { at: 'Menit 5–6', title: 'Cek apakah sudah terjadi', text: 'Apakah kode ini sudah dipakai orang, atau masih di review?' },
          { at: 'Menit 7–8', title: 'Tulis bagian yang gelap', text: 'Apa yang belum kamu tahu untuk mengerjakannya?' },
          { at: 'Menit 9–10', title: 'Balas komentarnya', text: 'Akui risikonya, sebut kapan dikerjakan, dan tanyakan bagian gelapnya.', mood: 'up' }) +
        quote('“Benar, sekarang dua pemesan bisa mendapat kandang yang sama. Ini kukerjakan duluan hari ini. Untuk mengunci pemesanannya, biasanya tim memakai cara apa?”') },
      { id: 'terlanjur', title: 'Kalau kodenya sudah terlanjur digabungkan', body:
        p('Kadang kamu menyadarinya terlambat: reviewnya sudah disetujui, komentar itu tertutup di antara yang lain, dan fiturnya sudah dipakai. Jangan menunggu keluhan datang untuk memastikan. Beri tahu ketua tim hari itu juga, dengan tiga hal: apa yang bisa terjadi, apakah sudah ada yang terkena, dan apa usulmu untuk menahannya.',
          'Usul penahannya boleh sederhana. Untuk penitipan hewan, mungkin menutup pemesanan daring untuk kandang terakhir dan menerimanya lewat telepon sampai diperbaiki. Kabar buruk yang dibawa sendiri oleh pembuatnya jauh lebih mudah ditangani daripada kabar yang dibawa pelanggan.') },
      { id: 'cegah', title: 'Mengganti “nanti saja” dengan sesuatu yang bekerja', body:
        p('Lain kali kamu ingin melompati sebuah komentar, lakukan dengan sadar. Balas komentar itu dengan satu tanda, misalnya “Berat, kukerjakan setelah makan siang.” Kamu tetap boleh melewatinya, dan sekarang semua orang, termasuk dirimu pukul satu nanti, tahu bahwa ia belum selesai.',
          'Kalau komentarnya ringan dan memang tidak mendesak, “nanti saja” biasa sudah cukup. Kebiasaan ini hanya untuk komentar yang membuatmu menggulir lebih cepat daripada biasanya.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w44-15-urutkan-menurut-siapa-yang-rugi',
    title: 'Kotaknya Sama, Beratnya Ditentukan oleh Siapa yang Rugi',
    excerpt: 'Alat bisa mengurutkan menurut baris, tanggal, atau abjad. Urutan menurut akibat hanya bisa dibuat oleh orang yang membayangkan siapa yang akan terkena.',
    tags: ['Prioritas', 'Code review'],
    lead: 'Satu pertanyaan bisa memisahkan hal genting dari hal remeh lebih cepat daripada label warna apa pun: kalau ini dibiarkan, siapa yang rugi?',
    sections: [
      { id: 'prinsip', title: 'Urutan bawaan dan urutan yang kamu perlukan', body:
        p('Setiap daftar datang dengan urutan bawaan. Kotak surat menurut waktu. Berkas menurut abjad. Komentar review menurut nomor baris. Urutan itu dipilih karena mudah dihitung komputer, dan hampir tidak pernah karena paling penting.',
          'Prinsipnya: ' + b('berat sebuah masalah ditentukan oleh akibatnya bagi orang, dan akibat itu tidak tertulis di dalam daftar.') + ' Kamu harus membawanya sendiri, dengan membayangkan apa yang terjadi setelah kode dipakai.') +
        vs('Dua cara menyusun daftar yang sama', 'Menurut baris', 'Menurut akibat',
          ['Baris 8: spasi', 'Data pasien tertukar'],
          ['Baris 31: nama', 'Pesan gagal tidak muncul'],
          ['Baris 77: data pasien tertukar', 'Nama kurang jelas'],
          ['Baris 90: pesan gagal', 'Spasi']) },
      { id: 'tiga', title: 'Mengurai pertanyaan “siapa yang rugi”', body:
        p('Pertanyaan itu pendek, dan jawabannya menjadi tajam kalau kamu memecahnya menjadi tiga:') +
        ol(b('Siapa?') + ' Pengguna, rekan kerja, atau tidak ada. Pengguna yang tidak bisa melihat kesalahannya sendiri mendapat perhatian lebih dulu.',
          b('Seberapa parah, dan bisakah dikembalikan?') + ' Warna yang salah bisa diganti kapan saja. Data yang terhapus mungkin hilang selamanya.',
          b('Seberapa mudah terjadi?') + ' Setiap kali tombol ditekan, atau hanya saat tiga keadaan langka bertemu?') +
        p('Kamu tidak perlu memberi angka. Cukup jawab dalam satu kalimat. “Kasir akan menagih dua kali setiap kali sinyal lambat” langsung terasa beratnya, tanpa perlu skala satu sampai sepuluh.') },
      { id: 'peta', title: 'Memetakan komentar', body:
        p('Kalau kamu lebih suka gambar, pakai dua sumbu: seberapa parah akibatnya dan seberapa mudah terjadinya. Contoh berikut dari aplikasi pendaftaran klinik.') +
        quad('Di mana komentar ini jatuh?', 'Mulai dari kotak yang disorot, lalu kiri atas.',
          ['Jarang terjadi', 'Mudah terjadi'], ['Parah', 'Ringan'],
          [['Siapkan penjaganya', 'Dua petugas menyimpan rekam medis bersamaan'], ['Kerjakan sekarang', 'Pasien bernama sama tertukar datanya'], ['Catat', 'Ikon bergeser di satu ukuran layar'], ['Rapikan di akhir', 'Nama tombol tidak seragam']]) +
        p('Kotak kiri atas sering diperdebatkan. Jarang terjadi memang benar, tetapi kalau akibatnya tidak bisa dikembalikan, tetap lebih murah menjaganya sekarang.') },
      { id: 'lain', title: 'Prinsip yang sama di ruang gawat darurat', body:
        p('Rumah sakit memakai cara ini setiap hari. Pasien di unit gawat darurat dilayani menurut kegawatannya. Orang yang datang lebih dulu dengan kaki terkilir bisa menunggu, sementara orang yang baru tiba dengan sesak napas langsung ditangani. Nomor antrean tetap ada, hanya saja ia kalah oleh akibat.',
          'Perhatikan juga bahwa yang paling keras suaranya belum tentu yang paling gawat. Orang yang diam dan pucat justru diperiksa lebih cepat. Di halaman review, komentar satu kalimat tanpa tanda seru adalah pasien yang diam itu.') },
      { id: 'pakai', title: 'Menerapkannya tanpa rapat', body:
        p('Kamu bisa melakukannya dalam satu kali baca. Di samping setiap komentar, tulis satu kata: “pengguna”, “rekan”, atau “tidak ada”. Untuk yang berlabel pengguna, tambahkan satu kalimat akibat. Setelah itu urutannya biasanya terlihat sendiri.',
          'Kalau kamu ragu antara dua label, tanyakan kepada penulis komentarnya. Ia mungkin sudah pernah melihat akibatnya terjadi. Pertanyaan “ini bisa sampai kena pengguna?” juga membantu pemeriksa menyadari bahwa komentarnya belum menjelaskan risikonya.') +
        quote('“Yang nomor 14 kukerjakan paling dulu karena bisa menukar data dua pasien. Kerapian kukumpulkan di akhir ya.”') +
        p('Pesan seperti itu berguna bagi kedua pihak. Kalau urutanmu keliru, pemeriksa akan langsung mengoreksinya sebelum kamu menghabiskan sore.') },
      { id: 'batas', title: 'Di mana prinsip ini bisa meleset', body:
        p('Kamu hanya bisa menilai akibat yang bisa kamu bayangkan. Orang baru sering memberi label “tidak ada” pada hal yang ternyata menyangkut aturan hukum atau perjanjian dengan pelanggan. Karena itu, label adalah dugaan yang boleh dibantah, terutama oleh orang yang lebih lama di sana.',
          'Akibat kecil juga bisa menumpuk. Seratus nama yang membingungkan tidak merugikan siapa pun hari ini, tetapi membuat setiap perbaikan berikutnya lebih lambat dan lebih berisiko. Sisihkan waktu untuknya secara berkala, supaya kelompok “rekan” tidak selalu kalah dan akhirnya berubah menjadi masalah pengguna.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w44-16-uang-disimpan-pakai-double',
    title: '“Uang Disimpan Pakai double Juga Hasilnya Sama”',
    excerpt: 'Di percobaan pertama memang terlihat sama. Selisihnya muncul setelah ada persen, pembagian, dan penjumlahan panjang. Begini sebabnya, dan cara yang lebih aman.',
    tags: ['Pemrograman', 'Data uang'],
    lead: 'Kamu mengetik 50000, layar menampilkan 50000, laporan menampilkan 50000. Sulit percaya ada yang salah ketika semua angkanya cocok.',
    sections: [
      { id: 'masuk-akal', title: 'Kenapa keyakinan ini bertahan', body:
        p('Tipe ' + c('double') + ' bisa menyimpan angka besar, bisa menyimpan koma, dan dipakai di hampir semua contoh belajar. Uang adalah angka yang kadang berkoma, jadi pilihannya terasa wajar.',
          'Percobaan pun mendukung. Untuk bilangan bulat sampai sekitar sembilan ribu triliun, ' + c('double') + ' menyimpan nilainya dengan tepat. Kalau kamu hanya mencoba nominal bulat dan menjumlahkan dua tiga transaksi, kamu tidak akan pernah melihat selisih. Keyakinan ini bertahan karena percobaannya terlalu ramah.') },
      { id: 'sebab', title: 'Apa yang sebenarnya disimpan', body:
        p('Komputer menyimpan ' + c('double') + ' dalam basis dua. Pecahan seperti setengah dan seperempat pas di sana. Pecahan seperti sepersepuluh tidak, sama seperti sepertiga yang tidak pernah selesai ditulis sebagai 0,333. Yang tersimpan adalah nilai terdekat.') +
        pre('0.1 + 0.2 == 0.3     // false\n0.1 + 0.2            // 0.30000000000000004\n0.5 + 0.25 == 0.75   // true, kebetulan pas') +
        p('Baris-baris itu berlaku di banyak bahasa, termasuk Kotlin, Java, JavaScript, dan Python, karena semuanya mengikuti cara penyimpanan yang sama. Ini perilaku yang sudah diketahui dan dirancang begitu. Untuk mengukur suhu atau jarak, selisih sekecil itu tidak berarti. Untuk uang, orang mengharapkan jumlah yang persis.') },
      { id: 'muncul', title: 'Dari mana selisihnya masuk ke rupiah', body:
        p('Kamu mungkin berpikir rupiah aman karena jarang memakai sen. Pecahan tetap muncul begitu ada perhitungan. Bayangkan koperasi yang memotong biaya layanan 0,7 persen dari setiap simpanan, lalu membagi hasilnya ke tiga pos.') +
        table(['Keadaan', 'Kenapa berisiko'],
          ['Persentase', 'Hasilnya jarang berupa rupiah bulat'],
          ['Pembagian rata', '10.000 dibagi tiga selalu bersisa'],
          ['Penjumlahan panjang', 'Selisih kecil bisa terkumpul'],
          ['Memotong koma', '28,999999… menjadi 28 kalau desimalnya dibuang'],
          ['Membandingkan', '“Apakah sudah lunas?” bisa dijawab salah']) +
        p('Baris keempat paling sering mengejutkan. Di JavaScript, ' + c('0.29 * 100') + ' menghasilkan 28.999999999999996. Kalau hasilnya langsung dipotong menjadi bilangan bulat, satu satuan hilang tanpa peringatan.') },
      { id: 'harga', title: 'Harga yang dibayar belakangan', body:
        p('Selisih satu rupiah jarang membuat orang miskin. Yang mahal adalah mencarinya.') +
        receipt('Biaya dari satu rupiah', 'Barisnya gambaran, harganya ditulis dalam kata.', 'jauh lebih dari satu rupiah',
          ['Laporan tidak cocok', 'setiap akhir bulan'],
          ['Orang yang menelusuri', 'berjam-jam'],
          ['Kepercayaan bendahara', 'sulit dihitung'],
          ['Mengganti tipe data', 'semua berkas yang menyentuhnya']) +
        p('Baris terakhir tumbuh bersama waktu. Mengganti cara simpan saat fitur masih di review mungkin menyentuh tiga berkas. Setahun kemudian ada data lama, laporan, dan aplikasi lain yang ikut membacanya. Karena itu, komentar soal ini layak didahulukan walaupun belum ada satu pun laporan salah.') },
      { id: 'ganti', title: 'Cara yang lebih aman', body:
        p('Untuk rupiah, simpan sebagai bilangan bulat dalam satuan rupiah, memakai tipe yang cukup besar seperti ' + c('Long') + ' di Kotlin. Tipe ' + c('Int') + ' biasa hanya sampai sekitar 2,1 miliar, dan total donasi bisa melewatinya.') +
        pre('val nominal: Long = 50_000\n// biaya 0,7%, dibulatkan ke bawah\nval biaya: Long = nominal * 7 / 1000   // 350') +
        p('Yang kamu dapat selain ketepatan adalah kejelasan. Pembagian bilangan bulat membuang sisanya, jadi kamu terpaksa memutuskan aturan pembulatan: ke bawah, ke atas, atau ke terdekat, dan siapa yang menerima sisanya. Tanyakan aturan itu kepada orang keuangan. Dengan ' + c('double') + ', keputusan itu terjadi diam-diam.',
          'Untuk mata uang bersen, simpan dalam satuan terkecilnya, atau pakai tipe desimal seperti ' + c('BigDecimal') + '. Buat nilainya dari teks, karena membuatnya dari ' + c('double') + ' ikut membawa selisihnya.') },
      { id: 'benar', title: 'Kapan double boleh dipakai', body:
        p('Kalau kamu membuat grafik perkiraan tabungan sepuluh tahun lagi, ' + c('double') + ' tidak masalah. Hasilnya memang perkiraan, dan tidak ada orang yang menagih selisihnya. Begitu pula untuk rata-rata pengeluaran yang ditampilkan dengan pembulatan.',
          'Pegangannya satu pertanyaan: apakah angka ini akan ditagihkan, dibayarkan, atau dicocokkan dengan catatan orang lain? Kalau ya, simpan yang tepat. Kalau hanya untuk memberi gambaran, silakan pakai yang praktis.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w44-17-berburu-catch-yang-kosong',
    title: 'Berburu Blok catch yang Kosong dalam Lima Belas Menit',
    excerpt: 'Satu pencarian di seluruh kode, satu pertanyaan untuk tiap hasilnya. Cara menemukan kegagalan yang tidak pernah diceritakan aplikasimu kepada pengguna.',
    tags: ['Penanganan error', 'Kualitas kode'],
    lead: 'Aplikasi yang gagal dengan pesan membuat orang kesal. Aplikasi yang gagal tanpa pesan membuat orang yakin bahwa semuanya sudah beres.',
    sections: [
      { id: 'kenapa', title: 'Kenapa blok kosong ini berbahaya', body:
        p('Blok ' + c('catch') + ' ada untuk menangkap kegagalan. Kalau isinya kosong, kegagalan itu ditangkap lalu dibuang. Programnya lanjut seolah tidak terjadi apa-apa, dan tidak ada jejak bagi siapa pun yang nanti mencarinya.',
          'Biasanya ia lahir tanpa niat buruk. Kode editor meminta blok itu ada, kamu mengisinya nanti, lalu lupa. Atau aplikasinya sering berhenti mendadak saat dicoba, dan menelan kesalahannya membuat layar terlihat tenang.') +
        screens('Tiga nasib satu kegagalan', 'Keadaannya sama persis: pendaftaran tidak sampai ke server.',
          { name: 'Ditelan', state: 'ok', text: 'Layar kembali ke beranda, tanpa pesan' },
          { name: 'Dilempar mentah', state: 'error', text: 'Error 500: null' },
          { name: 'Diceritakan', state: 'error', text: 'Pendaftaran belum terkirim. Isianmu masih tersimpan.', button: 'Coba lagi' }) },
      { id: 'langkah', title: 'Langkah lima belas menitnya', body:
        ol(b('Cari (3 menit).') + ' Cari kata ' + c('catch') + ' di seluruh proyek. Editor apa pun bisa. Kalau hasilnya ratusan, batasi ke folder yang mengirim data atau uang.',
          b('Tandai (4 menit).') + ' Catat blok yang kosong, yang hanya mencetak log, dan yang hanya berisi komentar seperti “tidak mungkin terjadi”.',
          b('Tanya (5 menit).') + ' Untuk setiap tanda, jawab satu pertanyaan: apa yang dilihat pengguna saat ini terjadi?',
          b('Putuskan (3 menit).') + ' Kalau jawabannya “tidak ada”, tulis pesannya sekarang, atau buat tiket yang menyebut berkas dan akibatnya.') +
        p('Dalam lima belas menit kamu tidak akan memperbaiki semuanya. Targetnya adalah daftar pendek yang jelas, dengan satu perbaikan di urutan teratas.') },
      { id: 'contoh', title: 'Contoh lengkap: pendaftaran lomba tujuh belasan', body:
        p('Pencarian di aplikasi pendaftaran lomba warga menghasilkan empat blok. Begini catatannya.') +
        table(['Tempat', 'Isi blok', 'Yang dilihat warga', 'Keputusan'],
          ['Kirim pendaftaran', 'Kosong', 'Kembali ke beranda, mengira sudah terdaftar', 'Perbaiki sekarang'],
          ['Unggah foto KTP', 'Hanya log', 'Foto tampak terpasang', 'Tiket, dikerjakan besok'],
          ['Memuat daftar lomba', 'Pesan dan tombol ulang', 'Tahu harus mencoba lagi', 'Biarkan'],
          ['Simpan pilihan tema', 'Kosong', 'Tema kembali ke awal', 'Beri log, tanpa pesan']) +
        p('Baris pertama jelas paling berat. Seorang bapak bisa datang ke lapangan bersama anaknya, lalu namanya tidak ada di daftar panitia. Perbaikannya beberapa baris:') +
        pre('try {\n  api.daftar(form)\n  tampilkan(Sukses)\n} catch (e: IOException) {\n  log.warn("daftar lomba gagal", e)\n  tampilkan(Gagal(\n    pesan = "Pendaftaran belum terkirim. Isianmu masih ada.",\n    bisaUlang = true))\n}') +
        p('Perhatikan dua hal. ' + c('Sukses') + ' hanya ditampilkan setelah pengirimannya benar-benar selesai. Dan yang ditangkap hanya kegagalan jaringan, sehingga kesalahan lain di kode tidak ikut tersembunyi.') },
      { id: 'pesan', title: 'Menulis pesan gagal yang menolong', body:
        p('Pesan yang baik menjawab tiga hal: apa yang belum terjadi, apa yang masih aman, dan apa yang bisa dilakukan.') +
        quote('“[Tindakan] belum berhasil. [Yang masih aman]. [Langkah berikutnya].”') +
        p('Contohnya, “Bukti bayar belum terunggah. Pesananmu tetap tersimpan. Coba lagi saat sinyal lebih baik.” Hindari “Terjadi kesalahan” yang berdiri sendirian. Kalimat itu jujur, tetapi pembacanya tetap tidak tahu apakah uangnya sudah terkirim.') },
      { id: 'periksa', title: 'Daftar periksa per blok', body:
        checks('Blok catch ini sudah beres kalau',
          'Pengguna tahu bahwa tindakannya belum berhasil.',
          'Isian atau datanya tidak hilang.',
          'Ada catatan yang bisa dicari tim, tanpa data rahasia di dalamnya.',
          'Yang ditangkap hanya kegagalan yang memang bisa kutangani.',
          'Aku sudah mencobanya sekali dengan mematikan jaringan.') +
        p('Butir terakhir sering dilewati. Mode pesawat di HP cukup untuk melihat sendiri apa yang dilihat penggunamu.') },
      { id: 'batas', title: 'Kapan boleh dibiarkan diam', body:
        p('Tidak semua kegagalan pantas menyela orang. Kalau pencatatan statistik gagal terkirim, pengguna tidak perlu tahu. Tulis alasannya di dalam blok itu, misalnya “sengaja diabaikan, statistik tidak penting bagi pengguna”, supaya pencari berikutnya tidak bingung.',
          'Perlu diingat juga bahwa pembatalan tugas di beberapa pustaka, seperti coroutine di Kotlin, dikirim sebagai exception. Menangkap semua jenis exception bisa membuat pembatalan itu ikut tertelan. Jadi, tangkap sesempit yang kamu bisa.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w44-18-komentar-pendek-yang-ternyata-berat',
    title: 'Komentar Pendek Mana yang Pernah Kamu Lewatkan?',
    excerpt: 'Hampir setiap orang punya satu masukan penting yang terselip di antara hal remeh. Telusuri kapan kamu menyadarinya dan apa yang membuatnya lolos.',
    tags: ['Refleksi', 'Prioritas'],
    lead: 'Peringatannya ternyata ada. Tertulis, terkirim, bahkan kamu beri tanda jempol. Kamu hanya tidak menyadari bahwa itu sebuah peringatan.',
    sections: [
      { id: 'cari', title: 'Cari kejadiannya', body:
        p('Ingat satu masukan yang belakangan kamu tahu penting, padahal saat itu lewat begitu saja. Bisa komentar review, bisa pesan ibu tentang ban motor yang mulai halus, bisa kalimat bendahara kelas, “Uang kasnya kok beda dengan catatanku ya.”',
          'Tulis bunyinya seingatmu, lalu tulis apa yang kamu lakukan ketika menerimanya. Membalas “oke”? Memberi jempol? Tidak ingat pernah membacanya? Jawaban terakhir juga boleh, dan cukup sering terjadi.') },
      { id: 'kapan', title: 'Kapan kamu menyadarinya?', body:
        fig('Titik kamu tersadar', 'Makin ke kanan, makin banyak orang yang ikut menanggung.',
          row(node('Saat membaca ulang', 'Hanya kamu yang tahu', true), arr(), node('Sebelum dipakai', 'Tim sedikit terlambat'), arr(), node('Sesudah dipakai', 'Orang lain kerepotan'), arr(), node('Diberi tahu orang', 'Kepercayaan ikut berkurang'))) +
        p('Kalau kamu menyadarinya saat membaca ulang, kebiasaan itu layak dijaga. Kamu punya jaring pengaman yang bekerja.',
          'Kalau kamu menyadarinya sebelum rilis karena kebetulan, tanyakan kebetulan macam apa. Sering kali ada satu orang teliti yang menyelamatkan, dan tim diam-diam bergantung kepadanya.',
          'Kalau kamu baru tahu setelah ada yang dirugikan, jangan berhenti di rasa bersalah. Pertanyaan berikutnya lebih berguna daripada penyesalan.') },
      { id: 'kenapa', title: 'Apa yang membuatnya lolos?', body:
        p('Pilih penyebab yang paling dekat. Boleh lebih dari satu.') +
        table(['Penyebab', 'Tandanya', 'Yang bisa diubah'],
          ['Terselip', 'Di atas dan bawahnya hal remeh', 'Baca sampai habis sebelum mengerjakan'],
          ['Terlalu pendek', 'Satu kalimat tanpa akibat', 'Tanyakan “kalau dibiarkan bagaimana?”'],
          ['Terlalu sopan', '“Mungkin bisa dicek lagi”', 'Anggap keraguan sebagai pertanyaan'],
          ['Terlalu sulit', 'Kamu ingat pernah menundanya', 'Balas dengan jam pengerjaan'],
          ['Tidak dipahami', 'Kamu membalas “siap” tanpa mengerti', 'Akui bagian yang belum jelas']) +
        p('Baris ketiga layak direnungkan. Banyak orang menyampaikan hal genting dengan kalimat yang sangat halus, terutama kepada orang yang kedudukannya lebih tinggi. Semakin sungkan penyampainya, semakin besar tugas pendengarnya.') },
      { id: 'pola', title: 'Apakah ini pernah terjadi lebih dari sekali?', body:
        p('Kalau hanya sekali, mungkin memang harinya buruk. Kalau kamu bisa menyebut dua atau tiga kejadian dengan penyebab yang sama, kamu baru saja menemukan titik butamu. Tulis dalam satu kalimat: “Aku cenderung melewatkan [jenis hal] ketika [keadaan].”',
          'Misalnya, “Aku cenderung melewatkan pertanyaan tentang keadaan gagal ketika tenggat tinggal sehari.” Kalimat seperti itu bisa dipakai orang lain untuk menolongmu. Kamu boleh menitipkannya kepada pemeriksa tetapmu: kalau ada soal keadaan gagal, tolong tandai dengan jelas.') },
      { id: 'sisi', title: 'Dan komentar pentingmu, apakah sampai?', body:
        p('Balikkan sudutnya. Ingat satu peringatan yang pernah kamu tulis dan ternyata diabaikan. Coba baca lagi sebagai penerimanya. Apakah ia berdiri di antara lima catatan tentang spasi? Apakah kamu menyebut akibatnya, atau mengira semua orang sudah paham?') +
        vs('Peringatan yang sama, dua peluang sampai', 'Mudah terlewat', 'Sulit terlewat',
          ['“catch-nya kosong.”', '“Wajib: kalau gagal, pendaftar mengira sudah terdaftar.”'],
          ['Ditulis di urutan kesembilan', 'Disebut lagi di ringkasan atas'],
          ['“Mungkin bisa dicek”', '“Tolong dicek sebelum digabungkan”']) +
        p('Menambahkan satu akibat biasanya cukup. Kamu tidak perlu meninggikan suara atau memakai huruf besar semua.') },
      { id: 'langkah', title: 'Satu langkah yang bisa dimulai hari ini', body:
        ul('Buka satu review lama yang sudah selesai dan cari komentar terpendek. Pastikan isinya memang sudah dikerjakan.',
          'Kalau kamu menemukan yang terlewat, buat tiketnya sekarang, lengkap dengan siapa yang bisa terkena.',
          'Kalau semuanya aman, pilih satu kebiasaan dari tabel penyebab dan pakai pada masukan berikutnya.',
          'Kalau yang kamu ingat berasal dari luar pekerjaan, hubungi orangnya. “Ternyata waktu itu kamu benar” adalah kalimat yang jarang diterima orang.') +
        p('Masukan penting tidak selalu datang dengan suara penting. Setelah pernah sekali melewatkannya, kamu punya alasan yang baik untuk membaca sampai baris paling bawah.') },
    ],
  },
];
