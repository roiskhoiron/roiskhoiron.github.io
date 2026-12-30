import { p, ul, ol, b, quote, table, vs, checks, story, chat, screens, dots, anatomy, fig, node, ask, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w46-31-rumus-komentar-yang-bisa-dikerjakan',
    title: 'Komentar yang Bisa Langsung Dikerjakan',
    excerpt: 'Apa yang terjadi, kapan terjadinya, dan satu usul. Tiga bagian ini membuat penerima komentar bisa mencoba dan memperbaiki tanpa bertanya balik.',
    tags: ['Code review', 'Komunikasi'],
    lead: 'Ukuran sederhana untuk sebuah komentar review: setelah membacanya, apakah orang itu bisa langsung membuka aplikasinya dan mulai bekerja?',
    sections: [
      { id: 'balik', title: 'Komentar yang melahirkan pertanyaan', body:
        p('Kamu memeriksa halaman stok untuk sebuah apotek kecil. Kamu melihat ada yang aneh pada obat yang hampir kedaluwarsa, lalu menulis: “Peringatannya nggak benar.”',
          'Sejam kemudian datang balasan: “Nggak benar gimana?” Kamu menjawab. Ia bertanya lagi, obat yang mana. Kamu menjawab lagi. Menjelang sore ia baru melihat hal yang kamu lihat sejak pagi.',
          'Tidak ada yang malas dalam cerita ini. Kamu memegang seluruh keterangannya, dan hanya sepersepuluh yang ikut terkirim.',
          'Menulis komentar pendek terasa hemat karena kamu hanya menghitung waktumu sendiri. Kalau pesan bolak-balik dan jeda di antaranya ikut dihitung, tiga kata tadi menghabiskan hampir satu hari kerja untuk satu tanda perbandingan.') },
      { id: 'tiga', title: 'Tiga bagian', body:
        p('Pertanyaan balik hampir selalu meminta salah satu dari tiga hal. Jadi, sertakan ketiganya sejak awal:') +
        ol(b('Apa yang terjadi.') + ' Hal yang terlihat di layar atau di data, sebelum tafsirannya.', b('Kapan terjadinya.') + ' Keadaan yang memicunya, supaya bisa diulang.', b('Satu usul.') + ' Arah yang mungkin, dengan tanda tanya.') +
        anatomy('Komentar yang sama, sekarang lengkap', 'Kata “Wajib” di depan menyebut bobotnya. Tiga bagian sesudahnya menyebut isinya.',
          ['Wajib:', 'Harus beres sebelum digabungkan.'],
          ['kalau tanggal kedaluwarsanya hari ini,', 'Kapan terjadinya. Bisa langsung dicoba.'],
          ['obatnya tidak masuk daftar peringatan.', 'Apa yang terjadi. Terlihat di layar.'],
          ['Mungkin perbandingannya perlu ikut menghitung hari ini?', 'Satu usul, dan masih boleh dibantah.']) +
        p('Penerimanya sekarang bisa membuat satu obat dengan tanggal hari ini, melihat daftarnya, dan menemukan perbandingan yang kurang satu tanda sama dengan. Tidak ada pesan bolak-balik.') },
      { id: 'mengapa', title: 'Kerja setiap bagian', body:
        p('“Apa yang terjadi” menyamakan penglihatan. Selama kalian belum melihat hal yang sama, semua pembicaraan sesudahnya berjalan di dua jalur.',
          '“Kapan terjadinya” menjadikan komentarmu bisa diuji dua kali: sekali untuk melihat masalahnya, sekali lagi untuk memastikan perbaikannya berhasil. Tanpa bagian ini, ia akan memperbaiki sesuatu dan berharap itu yang kamu maksud.',
          '“Satu usul” memberi titik awal. Orang yang baru datang mungkin tidak tahu harus mulai dari mana. Orang yang berpengalaman bisa menolaknya dalam sekejap dan memakai cara yang lebih baik. Keduanya tertolong.') +
        table(['Yang hilang', 'Pertanyaan yang akan kembali kepadamu'],
          ['Kejadiannya', '“Nggak benar gimana?”'],
          ['Keadaannya', '“Di tempatku jalan kok”'],
          ['Usulnya', '“Terus maunya bagaimana?”']) },
      { id: 'langkah', title: 'Mendapatkan bahannya', body:
        p('Kamu tidak bisa menulis dua bagian pertama kalau belum menjalankan kodenya. Itu efek yang menyenangkan dari rumus ini: ia menolak ditulis oleh orang yang hanya membaca.') +
        fig('Dari halaman kosong ke komentar', 'Kalau setelah dijalankan tidak ada yang tersisa, setujui dan sebutkan apa yang sudah kamu coba.',
          row(node('Jalankan', 'Satu kasus biasa, dua yang aneh', true), arr(), node('Catat', 'Apa dan kapan'), arr(), node('Beri label', 'Wajib, saran, tanya'), arr(), node('Buang selera', 'Sisanya dikirim'))) +
        p('Sewaktu mencatat, tulis angka dan kata yang benar-benar kamu masukkan. “Tanggal 14 Maret, dicoba tanggal 14 Maret” akan jauh lebih berguna daripada ingatanmu dua jam kemudian.',
          'Kalau yang terlihat sulit diterangkan, sertakan tangkapan layar. Gambar bisa menggantikan bagian “apa yang terjadi”, tetapi bagian “kapan” tetap harus ditulis. Tidak ada gambar yang bisa menunjukkan langkah-langkahmu sebelum tombolnya ditekan.') },
      { id: 'berlebih', title: 'Saat rumus ini terlalu besar', body:
        ul(b('Salah ketik.') + ' Tulis kata yang benar. “Kadaluarsa → kedaluwarsa” sudah lengkap.',
          b('Pertanyaan sungguhan.') + ' Cukup sebut barisnya dan apa yang ingin kamu ketahui.',
          b('Aplikasi sedang mati.') + ' Telepon orangnya dan lihat kodenya berdua. Komentar yang tersusun rapi bisa ditulis nanti sebagai catatan.',
          b('Usul yang tidak kamu punya.') + ' Tulis dua bagian pertama, lalu akui: “Aku belum tahu enaknya bagaimana.” Itu tetap lebih baik daripada usul karangan.') +
        p('Rumusnya paling pantas untuk komentar yang wajib, sebab di sanalah salah paham paling mahal harganya.',
          'Untuk saran kecil, kamu boleh menyingkatnya menjadi satu kalimat, asalkan alasannya masih terbaca.') },
      { id: 'coba', title: 'Pada review berikutnya', body:
        p('Pilih satu komentar saja, yang paling penting. Tulis seperti biasa dulu. Lalu tanyakan tiga hal: sudah kusebut apa yang terlihat? sudah kusebut kapan? sudah kuberi arah? Tambahkan yang belum ada.',
          'Kemudian perhatikan balasannya. Kalau yang datang adalah perbaikan, atau bantahan yang jelas, rumusnya bekerja. Kalau yang datang masih “maksudnya gimana?”, kamu tahu bagian mana yang perlu ditambah lain kali.',
          'Jangan khawatir kalau tulisanmu terasa kaku pada awalnya. Setelah beberapa kali, ketiga bagian itu akan muncul dengan urutan yang berbeda-beda, dan bunyinya kembali seperti suaramu sendiri.',
          'Yang tersisa hanyalah kebiasaan memeriksa apakah ketiganya sudah ikut terkirim.',
          'Itu cukup untuk dibawa.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w46-32-giliran-kodemu-diperiksa-orang-baru',
    title: 'Sekarang Ia yang Memeriksa Kodemu',
    excerpt: 'Rekan yang dulu menerima komentar berantakan darimu kini duduk di kursi reviewer. Satu notifikasi muncul, dan kamu menarik napas sebelum membukanya.',
    tags: ['Code review', 'Kerja tim'],
    lead: 'Sebulan lalu kamu menulis untuknya. Pukul tiga sore ini, ia menulis untukmu.',
    sections: [
      { id: 'notif', title: 'Satu komentar, pukul tiga', body:
        p('Kamu mengirim perubahan di aplikasi rute pendakian: jalur sekarang bisa diunduh untuk dibaca tanpa sinyal. Pemeriksanya rekan yang bulan lalu kamu kirimi sepuluh komentar sekaligus. Ia mengerjakan semuanya, lalu berhenti bertanya selama beberapa hari.',
          'Kalian sudah memperbaikinya sejak itu. Tetap saja, ketika notifikasinya muncul, kamu berhenti sebentar. Kamu ingat persis kalimat yang pernah kamu tulis untuknya. Sekarang ia punya kolom yang sama, dan kodemu yang terbuka di layarnya.',
          'Lucunya, jantungmu berdetak sedikit lebih cepat daripada ketika kode ini diperiksa oleh orang yang paling senior di tim.') },
      { id: 'terjadi', title: 'Apa yang sedang kamu takutkan', body:
        p('Ada ketakutan akan dibalas. Ada juga yang lebih samar: takut ia menemukan sesuatu yang seharusnya kamu ketahui. Reviewer yang lebih baru membuat kesalahan terasa dua kali lebih terang.',
          'Padahal justru orang inilah yang mungkin melihat hal yang kamu lewatkan. Ia masih membaca aplikasinya dengan mata pengguna. Ia belum hafal jalan pintasnya. Dan bulan lalu ia belajar, sebagian darimu, seperti apa rasanya komentar yang tidak menolong.',
          'Bagi dirinya, tombol Kirim itu mungkin juga berat. Mengomentari orang yang pernah mengoreksimu butuh keberanian yang tidak terlihat dari kalimatnya.') +
        chat('Komentar yang ternyata datang', 'Kata pertamanya membuat bahumu turun.',
          { who: 'Rekan', text: 'Tanya: kalau unduhannya putus di tengah jalan, peta yang setengah jadi tetap muncul di daftar. Memang begitu, atau sebaiknya disembunyikan dulu?' }) +
        p('Pendaki yang membuka peta setengah jadi di lereng tanpa sinyal akan mendapat jalur yang berhenti di tengah hutan. Itu temuan yang besar. Ia menyampaikannya sebagai pertanyaan, lengkap dengan keadaan dan satu usul.',
          'Bentuk pertanyaan itu juga jujur. Ia memang belum tahu apakah kamu sengaja membiarkannya. Dengan bertanya, ia memberi tempat bagi keterangan yang mungkin hanya kamu miliki.') },
      { id: 'tanda', title: 'Tanda kamu mulai membela diri', body:
        ul('Kamu memeriksa sudah berapa lama ia bekerja di sini sebelum memeriksa barisnya.',
          'Kamu menyusun jawaban yang panjang untuk pertanyaan yang pendek.',
          'Kamu ingin menjelaskan bagaimana aplikasi ini “sebenarnya” bekerja.',
          'Kamu berpikir, “Temuannya benar, tapi seharusnya ia bilang langsung saja.”') +
        p('Semua itu wajar dan semuanya bisa ditunda. Cara kamu menjawab komentar pertamanya akan menentukan apakah ada komentar kedua.',
          'Tanda terakhir paling licik karena terdengar seperti nasihat. Ia mengubah pembicaraan dari unduhan yang putus menjadi cara bicara orang yang menemukannya, dan kamu tidak perlu membahas temuannya lagi.') },
      { id: 'sepuluh', title: 'Sepuluh menit sesudah membacanya', body:
        ol('Coba kasusnya. Mulai unduhan, matikan sinyal di tengah jalan, lalu buka daftarnya.',
          'Jawab pertanyaannya dulu, apa adanya: “Tidak, itu terlewat olehku.”',
          'Sebut apa yang akan kamu lakukan dan kapan.',
          'Kalau komentarnya menolong, katakan bagian mana yang menolong.') +
        vs('Dua jawaban untuk pertanyaan yang sama', 'Menutup pintu', 'Membuka pintu',
          ['“Itu kan kasus langka.”', '“Sudah kucoba, memang muncul.”'],
          ['“Dari dulu juga begitu.”', '“Terlewat olehku. Kusembunyikan sampai unduhannya lengkap.”'],
          ['(tanda jempol saja)', '“Kasus sinyal putusnya membantu, langsung bisa kuulang.”']) +
        p('Kalau ternyata ia keliru, langkahnya tetap sama. Coba dulu, lalu tunjukkan hasilnya: “Sudah kucoba, petanya disaring di layar daftar, jadi tidak muncul. Tapi memang tidak terlihat dari berkas ini.” Ia belajar tentang aplikasinya, dan tidak belajar untuk diam.') },
      { id: 'cermin', title: 'Melihat tulisanmu di tangan orang lain', body:
        p('Mungkin ada sesuatu yang terasa akrab dari susunan komentarnya. Label di depan, keadaan, kejadian, usul dengan tanda tanya. Kamu pernah menulis dengan cara itu untuknya setelah mengulang review yang berantakan.',
          'Cara menulis komentar menular tanpa ada yang mengajarkan. Yang tertular bisa sepuluh komentar tentang spasi, bisa juga satu pertanyaan tentang unduhan yang putus. Hari ini kamu kebetulan melihat hasilnya kembali ke mejamu.',
          'Bisa juga komentarnya jauh dari bagus. Mungkin ia menulis sembilan hal tentang nama. Kalau begitu, ingat dirimu sebulan lalu. Kerjakan yang berguna, lalu tanyakan dengan ramah: “Dari sembilan ini, mana yang menurutmu harus beres?” Ia akan mulai menimbang.',
          'Dan kamu bisa menunjukkan caramu sendiri menimbang, tanpa menggurui, dengan menjawab dua yang berguna lebih dulu.') },
      { id: 'sesudah', title: 'Sesudah kodenya digabungkan', body:
        p('Sebelum pulang, sampaikan satu hal langsung kepadanya, di luar kolom review: “Pertanyaanmu tadi menyelamatkan orang yang sedang di gunung.” Jangan dibesar-besarkan. Cukup jika memang benar.',
          'Lalu minta ia memeriksa kodemu lagi minggu berikutnya. Undangan kedua mengatakan lebih banyak daripada pujian, sebab orang hanya mengundang kembali tamu yang kedatangannya ada gunanya.',
          'Suatu hari ia akan memeriksa kode orang yang lebih baru lagi. Kalimat pertamanya mungkin meniru yang ia tulis untukmu hari ini.',
          'Rantai itu sudah berjalan.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w46-33-pekerjaan-yang-dipindahkan-komentar',
    title: 'Siapa yang Menanggung Kerja Menebak?',
    excerpt: 'Komentar yang tidak lengkap memindahkan pekerjaan dari penulis ke penerima, dengan harga berlipat. Mengapa kejadian, waktu, dan usul menghemat keduanya.',
    tags: ['Code review', 'Konsep'],
    lead: 'Menulis “ini kurang rapi” menghemat satu menit bagi penulisnya. Menit itu tidak hilang. Ia muncul lagi di meja orang lain, dan sudah beranak.',
    sections: [
      { id: 'pindah', title: 'Kerja yang berpindah meja', body:
        p('Saat memeriksa daftar tempat wisata, kamu membuka sebuah kota kecil yang belum punya data. Layarnya putih. Di titik itu kamu memegang tiga keterangan sekaligus: kotanya, layarnya, dan gambaran tentang apa yang seharusnya muncul.',
          'Kalau kamu menulis “tampilan kosongnya kurang”, dua keterangan tertinggal di kepalamu. Penerimanya harus mencari sendiri: kosong yang mana? kosong karena apa? Ia mungkin mencoba lima keadaan sebelum menemukan kota yang kamu buka dalam satu ketukan.') +
        screens('Yang kamu lihat, dan yang kamu bayangkan', 'Dua layar ini ada di kepalamu saat menulis. Penerimanya belum melihat satu pun.',
          { name: 'Sekarang', state: 'empty', text: '(putih, tanpa pesan)' }, { name: 'Usulnya', state: 'ok', text: 'Belum ada tempat di sekitar sini', button: 'Pilih kota lain' }) +
        p('Prinsipnya: ' + b('keterangan paling murah ditulis oleh orang yang sedang melihatnya') + '. Setiap orang sesudahmu harus membayar lebih mahal untuk mendapatkannya kembali.',
          'Pada saat menulis, ketiga keterangan itu masih menempel di layarmu. Besok pagi, kamu sendiri mungkin sudah lupa nama kotanya.') },
      { id: 'mengapa', title: 'Mengapa tiga bagian itu yang dipilih', body:
        p('Orang yang memperbaiki sesuatu bergerak melalui tiga keadaan: melihat masalahnya, mengulangnya, lalu mengubahnya. Ketiga bagian komentar melayani ketiga keadaan itu.') +
        table(['Ia perlu...', 'Kamu tulis...', 'Contoh'],
          ['Melihat', 'Apa yang terjadi', '“Layar putih tanpa pesan”'],
          ['Mengulang', 'Kapan terjadinya', '“Kalau daftarnya kosong”'],
          ['Mengubah', 'Satu usul', '“Mungkin tampilkan ‘Belum ada tempat di sekitar sini’?”']) +
        p('Bagian yang paling sering tertinggal adalah yang tengah. Penulisnya menganggapnya terlalu jelas, karena ia baru saja mengalaminya. Padahal tanpa keadaan pemicunya, kejadian yang nyata pun tampak seperti rumor.',
          'Urutannya di dalam kalimat boleh dibalik. “Layar putih kalau daftarnya kosong” sama lengkapnya dengan “kalau daftarnya kosong, layarnya putih”. Yang penting keduanya hadir.') },
      { id: 'kuat', title: 'Seberapa berguna setiap kombinasi', body:
        dots('Kemampuan penerima untuk langsung bekerja', 'Perkiraan untuk membandingkan, tanpa pengukuran.',
          ['“Ini kurang rapi”', 1, 'Hanya tahu bahwa kamu tidak puas.'],
          ['Kejadian saja', 2, 'Tahu apa, belum tahu di mana.'],
          ['Kejadian dan waktunya', 4, 'Bisa mengulang dan memeriksa.'],
          ['Usul saja', 2, 'Bisa mengubah, tanpa tahu untuk apa.'],
          ['Ketiganya', 5, 'Bisa mulai sekarang.']) +
        p('Baris keempat patut dicurigai. “Pakai pustaka lain saja” terdengar menolong karena bentuknya perintah yang jelas. Tetapi penerima yang tidak tahu masalahnya tidak bisa menilai apakah perubahannya berhasil, dan tidak bisa menawarkan cara yang lebih murah.',
          'Perhatikan juga lompatan dari baris kedua ke baris ketiga. Menambahkan “kalau daftarnya kosong” hanya butuh tiga kata, dan tidak ada tambahan lain yang memberi hasil sebesar itu. Kalau tenagamu sore ini cuma cukup untuk satu perbaikan, tambahkan keadaannya.') },
      { id: 'lain', title: 'Di bengkel, di dapur, di ruang guru', body:
        p('“Motornya bunyi” membuat montir harus berkeliling kompleks mencari bunyi itu. “Ada bunyi berdecit dari roda depan, kalau mengerem di turunan” membuatnya langsung membuka satu bagian.',
          'Pelanggan yang berkata “masakannya kurang enak” meninggalkan juru masak dengan rasa bersalah. Pelanggan yang berkata “supnya asin kalau dimakan tanpa nasi” meninggalkan sesuatu untuk dicicipi.',
          'Catatan guru “kurang teliti” di rapor tidak memberi orang tua pekerjaan apa pun. “Sering melewatkan soal terakhir di balik halaman” bisa dibantu malam itu juga.') +
        p('Pada ketiga contoh ini, versi yang kedua hanya beberapa kata lebih panjang. Tambahannya selalu berasal dari jenis yang sama: keadaan.',
          'Orang yang mengeluh jarang sengaja menyembunyikan keterangan itu. Mereka hanya tidak menyangka bahwa pendengarnya membutuhkannya. Montir dan juru masak yang berpengalaman tahu hal ini, jadi mereka selalu bertanya, “Kapan bunyinya muncul?” Penulis komentar bisa menjawabnya sebelum ditanya.') },
      { id: 'batas', title: 'Batas dari prinsip ini', body:
        ul('Untuk masalah rancangan yang besar, tiga bagian tidak cukup. “Kalau pelanggannya jadi dua kali lipat, tabel ini akan lambat” butuh percakapan yang lebih panjang daripada satu usul bertanda tanya.',
          'Kejadian yang kamu tulis bisa keliru karena data di komputermu sendiri. Sebutkan lingkungannya kalau ada kemungkinan berbeda.',
          'Komentar yang lengkap tetap bisa tidak penting. Kelengkapan tidak menggantikan pertimbangan tentang bobotnya.') +
        p('Ada juga orang yang menulis terlalu lengkap: lima paragraf untuk satu tombol. Kalau bagian “apa” dan “kapan” sudah terbaca dalam dua kalimat, berhentilah.',
          'Sisanya bisa disampaikan kalau ditanya.') },
      { id: 'coba', title: 'Ukur dengan satu tanda', body:
        p('Selama beberapa hari ke depan, perhatikan balasan pertama untuk setiap komentarmu. Balasan yang berbentuk pertanyaan tentang maksudmu berarti ada keterangan yang masih tertinggal di mejamu. Balasan yang berbentuk perbaikan atau bantahan berarti semuanya sudah sampai.',
          'Bantahan termasuk kabar baik. Orang hanya bisa membantah kalau ia sudah melihat hal yang sama denganmu.',
          'Kalau pertanyaan yang kembali selalu sejenis, misalnya selalu “di halaman mana?”, tempelkan pertanyaan itu di dekat layarmu. Itulah keterangan yang paling sering kamu anggap sudah jelas.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w46-34-memberi-usul-berarti-menyuapi',
    title: '“Kalau Kuberi Usul, Ia Tidak Akan Belajar”',
    excerpt: 'Menahan jawaban terasa seperti mendidik. Sering kali hasilnya hanya sejam menebak isi kepala reviewer. Usul satu kalimat memberi arah tanpa menyuapi.',
    tags: ['Belajar', 'Code review'],
    lead: 'Ada bedanya antara orang yang sedang berpikir dan orang yang sedang menebak kamu maunya apa. Dari luar, keduanya sama-sama diam menatap layar.',
    sections: [
      { id: 'niat', title: 'Niatnya baik', body:
        p('Kamu menemukan masalah di kode rekan yang baru: laporan nilai untuk wali kelas memuat ulang data siswa di setiap baris, sehingga lambat sekali. Kamu tahu cara memperbaikinya. Lalu kamu berpikir, kalau langsung kuberi tahu, ia tidak akan belajar.',
          'Maka kamu menulis, “Ada masalah performa di sini. Coba cari sendiri ya :)”. Kamu merasa seperti guru yang bijak.',
          'Keyakinan ini punya akar yang benar. Orang memang lebih ingat hal yang ia temukan sendiri. Kesulitan yang pas membuat orang bertumbuh. Pertanyaannya, apakah kesulitan yang kamu berikan termasuk yang pas?') },
      { id: 'tebak', title: 'Yang terjadi di seberang', body:
        story('Satu jam untuk “coba cari sendiri”', 'Contoh. Hitung berapa menit yang dipakai untuk belajar tentang performa.',
          { at: '10.00', title: 'Membaca komentar', text: 'Ia mencari kata “performa” dan membuka tujuh halaman.' },
          { at: '10.20', title: 'Mengganti perulangan', text: 'Tidak ada bedanya. Ia tidak tahu cara mengukurnya.' },
          { at: '10.40', title: 'Menebak seleramu', text: 'Ia mencari kode lamamu untuk melihat apa yang biasanya kamu sukai.', tag: 'berbelok', mood: 'down' },
          { at: '11.00', title: 'Bertanya, atau menyerah', text: 'Ia mengirim tebakan dan menunggu apakah kamu puas.', mood: 'down' }) +
        p('Pada pukul 10.40 pelajarannya sudah berganti. Ia tidak lagi mempelajari mengapa laporannya lambat. Ia mempelajari dirimu. Itu keterampilan yang tidak banyak gunanya kalau besok reviewernya orang lain.',
          'Ada akibat yang lebih panjang. Setelah beberapa kali seperti ini, komentar darimu dibaca sebagai teka-teki yang jawabannya sudah kamu simpan. Orang menjadi segan bertanya, karena bertanya terasa seperti mengaku kalah.') },
      { id: 'arah', title: 'Usul memberi arah, dan menyisakan pikirannya', body:
        p('Bandingkan dengan komentar ini:') +
        quote('“Wajib: untuk kelas berisi 40 siswa, laporannya butuh belasan detik, karena data siswa diambil satu per satu di dalam perulangan. Mungkin diambil sekaligus di awal?”') +
        p('Belum ada satu baris kode pun di sana. Ia masih harus menemukan cara mengambil semuanya sekaligus, mencocokkannya dengan setiap baris laporan, menangani siswa yang pindah kelas, dan memeriksa apakah hasilnya memang lebih cepat. Yang dihilangkan hanyalah bagian menebak kamu sedang membicarakan apa.',
          'Tanda tanya di ujungnya juga bekerja. Ia memberi tahu bahwa kamu mungkin belum tahu semuanya. Bisa saja ia menjawab, “Sudah ada laporan yang disiapkan tiap malam, bagaimana kalau dibaca dari sana?” Cara itu lebih baik daripada usulmu, dan ia menemukannya karena mengerti masalahnya.') +
        vs('Bagian mana yang kamu tahan?', 'Ditahan, tidak mendidik', 'Ditahan, mendidik',
          ['Apa masalahnya', 'Kode jadinya'],
          ['Kapan terjadi', 'Pilihan di antara beberapa cara'],
          ['Bahwa kamu sudah punya jawaban', 'Alasan yang bisa ia temukan sendiri']) },
      { id: 'jujur', title: 'Kalau memang mau latihan, bilang', body:
        p('Kadang kamu memang ingin ia bergulat sendiri, dan waktunya tersedia. Itu bagus. Syaratnya, ia tahu bahwa ini latihan dan tahu kapan boleh berhenti.') +
        chat('Latihan yang diumumkan', 'Ada tujuan, batas waktu, dan pintu keluar.',
          { who: 'Kamu', text: 'Yang ini bagus buat latihan mengukur kueri. Mau coba cari sebabnya dulu? Kalau 45 menit belum ketemu, kita lihat berdua.', me: true },
          { who: 'Rekan', text: 'Mau. Mulai dari mana ya?' },
          { who: 'Kamu', text: 'Nyalakan log kueri, lalu hitung ada berapa untuk satu laporan.', me: true }) +
        p('Bedanya dengan “coba cari sendiri ya” sangat besar. Di sini ia sedang belajar. Di sana ia sedang diuji tanpa tahu apa soalnya. Dan perhatikan bahwa kamu tetap memberi petunjuk pertama.') },
      { id: 'ganti', title: 'Pegangan yang lebih berguna', body:
        p('Coba pakai kalimat ini: beri tahu masalahnya selengkap mungkin, beri arah seperlunya, dan biarkan cara mengerjakannya menjadi milik penerima.',
          '“Seperlunya” berubah menurut orangnya. Untuk rekan berpengalaman, dua bagian pertama sering cukup. Untuk yang baru sebulan bekerja, mungkin perlu tambahan nama fungsi atau tautan ke contoh serupa di repositori kalian. Kalau ragu, tanyakan: “Mau kuberi arah, atau mau coba dulu?”',
          'Dan jangan bersembunyi di balik kata mendidik kalau sebenarnya kamu sendiri belum tahu jawabannya. “Aku belum tahu sebabnya, tapi lambatnya terasa mulai 30 siswa” jauh lebih mendidik. Ia belajar bahwa orang yang lebih lama bekerja pun menyelidiki.') },
      { id: 'benar', title: 'Kapan menyuapi memang terjadi', body:
        p('Mitos ini menunjuk bahaya yang nyata di ujung yang lain. Kalau kamu selalu menempelkan kode jadi yang tinggal disalin, atau mengambil alih cabangnya dan membereskannya sendiri, ia bisa menyelesaikan sepuluh tiket tanpa mengerti satu pun. Beberapa alat review bahkan punya tombol untuk menerima usulan kode sekali klik. Tombol itu cocok untuk salah ketik.',
          'Cara memeriksanya mudah. Pada masalah serupa berikutnya, apakah ia mengenalinya sebelum kamu? Kalau ya, bantuanmu pas. Kalau ia menunggu kodenya lagi, mundurlah selangkah: sebutkan kejadian dan waktunya, lalu tanyakan apa usulnya.',
          'Jeda sebelum ia menjawab mungkin terasa lama, dan kali ini jedanya memang dipakai untuk berpikir.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w46-35-cetakan-komentar-review',
    title: 'Satu Cetakan, Empat Tempat Kosong',
    excerpt: 'Salin cetakan komentar review ini, isi empat tempat kosongnya, dan lihat bagaimana ia dipakai pada kasus izin lokasi, data kosong, dan pertanyaan.',
    tags: ['Code review', 'Template'],
    lead: 'Pada sore yang melelahkan, kalimat yang baik jarang datang sendiri. Simpan cetakannya sekarang, selagi kepalamu masih jernih.',
    sections: [
      { id: 'cetakan', title: 'Cetakannya', body:
        quote('“[Wajib/Saran/Tanya]: kalau [keadaan], yang terjadi [hasil]. Mungkin [usul]?”') +
        p('Simpan di tempat yang bisa kamu tempel dengan cepat: catatan, penyingkat teks di papan ketik, atau fitur balasan tersimpan kalau alat review timmu menyediakannya. Kurung sikunya sengaja dibiarkan supaya kelihatan kalau ada yang lupa diisi.',
          'Kolom “hindari” berisi kata-kata yang muncul paling dulu di kepala. Kata seperti “aneh” atau “kadang-kadang” boleh ada di catatan mentahmu, sebagai penanda bahwa kamu masih harus mencoba lagi sebelum mengirim.') +
        table(['Tempat kosong', 'Isi dengan', 'Hindari'],
          ['Wajib/Saran/Tanya', 'Satu bobot yang jujur', 'Semua diberi “wajib”'],
          ['Keadaan', 'Langkah atau data yang bisa diulang', '“Kadang-kadang”'],
          ['Hasil', 'Yang terlihat di layar atau data', '“Aneh”, “jelek”, “kacau”'],
          ['Usul', 'Satu arah, dengan tanda tanya', 'Tiga pilihan sekaligus']) },
      { id: 'isi', title: 'Mengisi dari belakang', body:
        p('Banyak orang macet karena mencoba mengisi dari kiri. Lebih mudah memulai dari hal yang baru saja kamu lihat. Bayangkan kamu mencoba fitur pencarian masjid terdekat, dan kamu menolak izin lokasi.') +
        ol(b('Hasil.') + ' Apa yang ada di layar? Daftar kosong, tanpa penjelasan.',
          b('Keadaan.') + ' Apa yang kamu lakukan sebelumnya? Menolak izin lokasi.',
          b('Bobot.') + ' Apa akibatnya? Orang akan mengira tidak ada masjid di sekitarnya. Wajib.',
          b('Usul.') + ' Apa yang akan menolong orang itu? Memilih kota sendiri.') +
        p('Setelah dirakit menurut urutan cetakannya:') +
        quote('“Wajib: kalau izin lokasi ditolak, yang terjadi daftarnya kosong tanpa penjelasan. Mungkin tampilkan tombol untuk memilih kota?”') +
        p('Baca sekali, lalu rapikan bunyinya kalau perlu. Kata “yang terjadi” boleh hilang. Cetakan adalah perancah, dan perancah dibongkar setelah dindingnya berdiri.',
          'Kalau bagian hasil terasa sulit diisi, itu petunjuk bahwa kamu belum melihatnya sendiri. Kembali ke aplikasinya, ulangi langkahnya, dan tulis apa yang muncul di layar huruf demi huruf.') },
      { id: 'tiga', title: 'Tiga pemakaian lain', body:
        vs('Dari kesan ke isian', 'Yang pertama terpikir', 'Setelah memakai cetakan',
          ['“Waktu salatnya ngaco”', '“Wajib: kalau ponsel disetel ke WITA, jadwalnya tetap jam WIB. Mungkin ambil zona dari lokasi masjidnya?”'],
          ['“Fungsinya kepanjangan”', '“Saran: kalau nanti ada sumber data kedua, bagian ambil data dan bagian urutkan harus diubah bersamaan. Mungkin dipisah?”'],
          ['“Kenapa dibatasi 20?”', '“Tanya: kalau ada lebih dari 20 masjid, sisanya tidak ditampilkan. Memang sengaja?”']) +
        p('Pada contoh ketiga, usulnya berganti menjadi pertanyaan, dan itu memang yang kamu butuhkan. Cetakan boleh dibengkokkan selama penerimanya tetap tahu keadaan dan kejadiannya.',
          'Contoh kedua menunjukkan bahwa saran juga bisa punya keadaan. Keadaannya ada di masa depan. Kalau kamu tidak bisa membayangkan satu pun keadaan ketika hal itu menjadi masalah, mungkin sarannya cuma selera.',
          'Pada contoh pertama, coba bandingkan kedua kolomnya sebagai penerima. “Ngaco” membuatmu bertanya seberapa parah. Versi kanannya membuatmu membuka pengaturan ponsel dan menggantinya ke WITA. Yang satu menimbulkan perasaan, yang lain menimbulkan tindakan.') },
      { id: 'kapan', title: 'Kapan cetakannya ditinggalkan', body:
        fig('Pilih alat yang seukuran', 'Hanya jalur tengah yang membutuhkan cetakan.',
          row(ask('Salah ketik?'), arr('ya'), node('Tulis kata yang benar')),
          row(ask('Perlu dikerjakan?'), arr('ya'), node('Pakai cetakan', 'Empat tempat kosong', true)),
          row(ask('Aplikasi sedang mati?'), arr('ya'), node('Telepon orangnya', 'Lihat berdua'))) +
        p('Pujian juga tidak perlu dicetak. “Caramu menangani sinyal hilang di sini enak dipakai” kehilangan hangatnya kalau dipaksa masuk ke empat kotak.',
          'Begitu pula dengan masalah rancangan yang besar. Kalau kamu mendapati bagian “usul” terus memanjang sampai lima kalimat, ajak orangnya bicara, lalu tulis kesimpulannya di utas.') },
      { id: 'periksa', title: 'Periksa sebelum mengirim', body:
        checks('Satu putaran, di bawah satu menit',
          'Tidak ada kurung siku yang tertinggal.',
          'Orang lain bisa mengulang keadaannya tanpa bertanya.',
          'Hasilnya menyebut hal yang terlihat, tanpa kata sifat yang menilai.',
          'Usulnya satu, dan masih boleh ditolak.',
          'Kalimatnya masih terdengar seperti orang yang bicara.') +
        p('Butir pertama kedengarannya lucu sampai kamu mengirim “kalau [keadaan]” kepada rekan satu tim. Tertawalah, lalu sunting.',
          'Butir kedua bisa diuji dengan membayangkan rekan dari tim lain. Ia tidak tahu halaman mana yang baru kamu buka. Kalau ia tetap bisa mengikuti langkahmu, keadaannya sudah cukup jelas.') },
      { id: 'kebiasaan', title: 'Membuatnya terbawa', body:
        p('Pakai cetakan ini untuk satu komentar di setiap review, selama beberapa minggu. Satu saja, yang paling penting. Setelah itu kamu akan mendapati dirimu bertanya “kalau apa?” dan “lalu apa yang terlihat?” bahkan sebelum membuka catatan.',
          'Kalau timmu ingin memakainya bersama, letakkan cetakannya di pedoman kontribusi beserta satu contoh nyata dari proyek kalian. Contohnya akan lebih sering ditiru daripada aturannya. Jangan menolak komentar yang tidak mengikuti bentuk ini. Yang penting tetap apakah penerimanya bisa bekerja.',
          'Sesudah sebulan, tinjau sebentar. Buang bagian yang tidak pernah kamu pakai, dan ganti katanya dengan kata yang biasa diucapkan timmu.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w46-36-tulis-ulang-satu-komentar',
    title: 'Satu Komentar yang Ingin Kamu Tulis Ulang',
    excerpt: 'Pilih satu komentar lama yang sekarang membuatmu meringis, tulis versi barunya, lalu lihat apa yang kamu tambahkan dan apa yang kamu buang.',
    tags: ['Refleksi', 'Menulis'],
    lead: 'Kamu tidak bisa menarik komentar yang sudah dibaca orang. Kamu bisa memakainya sekali lagi, sebagai bahan latihan yang sangat jujur.',
    sections: [
      { id: 'cari', title: 'Cari yang membuatmu meringis', body:
        p('Buka riwayat komentarmu dan gulir perlahan. Berhentilah pada komentar pertama yang membuat wajahmu sedikit berkerut. Mungkin nadanya, mungkin karena sekarang kamu sendiri tidak mengerti maksudnya.',
          'Kalau kamu tidak punya kolom review, cari pesan koreksi di tempat lain: catatan untuk adik tingkat, balasan untuk rancangan spanduk, atau masukan untuk laporan kelompok.',
          'Jangan mencari yang paling parah. Komentar yang benar-benar kasar biasanya punya cerita sendiri. Untuk latihan ini, yang sedikit mengganjal lebih berguna, karena jenis itulah yang masih kamu tulis sampai sekarang.') +
        ul('Salin versi aslinya, jangan diperhalus.', 'Catat untuk siapa ditulis dan bagaimana ia membalas.', 'Catat keadaanmu waktu itu, kalau masih ingat: terburu-buru, lelah, atau ingin terlihat paham.') },
      { id: 'tulis', title: 'Tulis versi barunya', body:
        p('Tulis ulang seolah komentarnya akan dikirim besok pagi kepada orang yang sama. Ini contoh dari review aplikasi penjadwalan guru les:') +
        vs('Dua versi berdampingan', 'Dulu', 'Sekarang',
          ['“Ini bakal bentrok, pikirin lagi.”', '“Wajib: kalau guru yang sama dipesan dua murid di jam yang sama, dua-duanya tersimpan.”'],
          ['(tidak ada usul)', '“Mungkin dicek dulu sebelum disimpan?”'],
          ['Dibalas: “oke”', 'Bisa langsung dicoba']) +
        p('Kalau kamu macet, mungkin kamu memang tidak lagi tahu kejadiannya. Itu temuan penting: komentarmu begitu kabur sampai penulisnya sendiri tidak bisa membacanya kembali. Tulis saja pertanyaan yang seharusnya kamu ajukan waktu itu.',
          'Setelah selesai, baca kedua versi dengan suara pelan. Dengarkan mana yang terdengar seperti orang yang ingin urusannya selesai, dan mana yang terdengar seperti orang yang ingin membantu.') },
      { id: 'selisih', title: 'Baca selisihnya', body:
        table(['Yang berubah', 'Yang mungkin kamu pelajari'],
          ['Menambah keadaan', 'Kamu dulu mengira orang lain melihat layarmu.'],
          ['Menambah usul', 'Kamu dulu berhenti setelah menemukan masalah.'],
          ['Membuang satu kata', 'Isinya sudah baik, nadanya yang mengganggu.'],
          ['Menambah label', 'Bobotnya dulu hanya kamu yang tahu.'],
          ['Menghapus semuanya', 'Itu selera, dan sekarang kamu berani mengakuinya.']) +
        p('Lingkari baris yang paling menggambarkan selisihmu. Satu perubahan biasanya menonjol. Baris itulah kebiasaan yang paling pantas dilatih, sebab kemungkinan besar ia muncul juga di komentar lain.',
          'Kalau yang kamu buang hanya satu kata, jangan anggap remeh. Kadang jarak antara komentar yang diingat dengan rasa kesal dan yang diingat dengan terima kasih memang selebar itu.',
          'Kalau versi barunya jauh lebih panjang, periksa sebaliknya. Apakah tambahannya keterangan, atau permintaan maaf yang bertele-tele? Penerima membutuhkan yang pertama.',
          'Sisanya boleh kamu pangkas.') },
      { id: 'tanya', title: 'Empat pertanyaan lanjutan', body:
        ol('Apa yang sebenarnya kamu inginkan dari komentar lama itu? Perbaikan, atau pengakuan bahwa kamu melihat kesalahannya?',
          'Apa yang akhirnya dilakukan penerimanya? Sesuai harapanmu?',
          'Kalau komentar itu ditujukan kepadamu, bagian mana yang akan kamu ingat sampai malam?',
          'Apa yang mencegahmu menulis versi barunya sejak awal?') +
        p('Pertanyaan keempat biasanya dijawab dengan “tidak sempat”. Periksa lagi. Ukur berapa lama kamu menulis versi baru tadi. Kalau ternyata hanya dua menit, mungkin yang kurang waktu itu adalah kebiasaan berhenti sebelum mengirim. Kalau ternyata lima belas menit, karena harus menjalankan aplikasinya dulu, berarti dulu kamu berkomentar sebelum memeriksa.',
          'Kedua jawaban itu tidak perlu membuatmu malu. Keduanya menunjukkan tempat yang berbeda untuk diperbaiki: yang satu di ujung, tepat sebelum tombol Kirim, dan yang lain di awal, sebelum kalimat pertama.',
          'Pilih satu dulu.') },
      { id: 'pinjam', title: 'Meminjam kalimat yang bagus', body:
        p('Sekarang cari satu komentar lama yang masih kamu sukai. Hampir semua orang punya. Letakkan di samping yang tadi. Biasanya keduanya ditulis pada hari yang berbeda, dengan tenaga yang berbeda, oleh orang yang sama. Jadi kamu sudah bisa. Yang belum hanyalah melakukannya pada hari yang sibuk.',
          'Lakukan juga dengan rekan yang kamu percaya. Tukarkan satu komentar yang ingin ditulis ulang, tanpa menyebut penerimanya, dan perbaiki milik satu sama lain.') +
        chat('Bertukar satu komentar', 'Orang luar cepat melihat keterangan yang tertinggal.',
          { who: 'Kamu', text: 'Punyaku: “Ini bakal bentrok, pikirin lagi.”', me: true },
          { who: 'Rekan', text: 'Bentrok apa sama apa? Aku yang baca sekarang saja bingung.' },
          { who: 'Kamu', text: 'Nah. Itu yang nggak kutulis.', me: true }) },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Simpan versi barunya di tempat kamu menulis komentar, sebagai contoh milikmu sendiri. Contoh buatan sendiri lebih mudah ditiru daripada contoh dari artikel mana pun, termasuk yang ini.',
          'Kalau penerima komentar lama itu masih sering kamu temui, kamu boleh menyampaikannya dengan ringan: “Aku baru baca lagi komentarku dulu soal jadwal bentrok. Maaf, kabur sekali.” Kemungkinan ia akan tertawa. Kemungkinan lain, ia akan menceritakan berapa lama ia menebak-nebak maksudmu, dan itu juga patut didengar.') },
    ],
  },
];
