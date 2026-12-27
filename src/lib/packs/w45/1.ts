import { p, ul, ol, b, c, table, vs, checks, story, chat, iceberg, anatomy, quad, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w45-01-enam-hari-dibalas-tiga-kata',
    title: 'Enam Hari Kerja, Dibalas Tiga Kata',
    excerpt: 'Kamu mengirim hasil kerja berhari-hari dan menerima “ini kurang tepat”. Cara membaca komentar pendek tanpa mengecilkan isinya atau membesarkan lukanya.',
    tags: ['Code review', 'Komunikasi'],
    lead: 'Panjang balasan jarang sebanding dengan panjang pekerjaannya. Yang membuat sakit sering kali selisih itu, sebelum kamu sempat memeriksa apakah isinya benar.',
    sections: [
      { id: 'selisih', title: 'Selisih yang langsung terasa', body:
        p('Selama enam hari kamu menyusun jadwal antrean untuk sebuah klinik gigi. Pasien bisa memilih jam, dokter bisa menutup slot, dan resepsionis bisa memindahkan janji. Kamu mencobanya berulang kali di HP sendiri. Kamu bahkan mengganti ikon kursinya dua kali supaya terlihat ramah.',
          'Kodenya kamu kirim untuk diperiksa. Besok paginya ada satu komentar, tepat di fungsi yang paling lama kamu kerjakan: “Ini kurang tepat.”',
          'Kamu menggulir ke bawah mencari lanjutannya. Tidak ada. Kamu memuat ulang halaman, siapa tahu ada komentar kedua yang terlambat muncul. Tetap tiga kata.',
          'Reaksi pertama kebanyakan orang adalah membandingkan. Enam hari di satu sisi, tiga kata di sisi lain. Timbangannya jelas miring, dan kemiringan itu terbaca sebagai pesan: pekerjaanmu tidak cukup berharga untuk dijelaskan kekurangannya.') },
      { id: 'ukuran', title: 'Pemeriksa tidak melihat enam harimu', body:
        p('Ada hal yang kamu tahu dan rekanmu tidak. Kamu ingat malam ketika slot dokter bertabrakan, percobaan yang gagal, dan pendekatan yang dibuang. Rekanmu membuka halaman perubahan dan melihat hasil akhirnya saja: beberapa berkas, sekian ratus baris, satu tombol setuju.') +
        iceberg('Yang sampai ke layar pemeriksa', 'Pemeriksa hanya bisa menanggapi bagian atas. Bagian bawah baru terlihat kalau kamu menceritakannya.', 'Sekumpulan baris yang berubah',
          'Enam hari mencoba dan membuang', 'Alasan memilih cara ini', 'Kasus yang sengaja ditunda', 'Bagian yang kamu sendiri ragukan') +
        p('Jadi balasan yang pendek tidak sedang menilai enam hari itu. Ia menanggapi satu titik di hasilnya. Dari sisi penulis komentar, tiga kata mungkin terasa cukup karena masalahnya terlihat terang di matanya. Ia lupa bahwa kamu tidak berdiri di tempat yang sama.',
          'Ini juga petunjuk untukmu. Kalau ada usaha atau keraguan yang penting diketahui pemeriksa, tulis di deskripsi perubahan. Pertimbangan yang hanya tinggal di kepalamu tidak akan ikut diperiksa.') },
      { id: 'isi', title: 'Isi komentar pendek, dan isi yang tidak ada', body:
        p('Coba bongkar tiga kata itu seperti membongkar pesan kesalahan dari program. Pesan kesalahan yang buruk pun biasanya masih menyebut tempatnya.') +
        anatomy('Membongkar “ini kurang tepat”', 'Ada informasi di sana, hanya saja sedikit. Sisanya harus ditanyakan.',
          ['Ini', 'Menunjuk lokasi: baris atau fungsi tempat komentar ditempel. Bagian paling berguna.'],
          ['kurang', 'Menandakan sebagian sudah benar. Seberapa besar sisanya belum disebut.'],
          ['tepat.', 'Sebuah penilaian tanpa ukuran. Tepat terhadap apa? Hasil, cara menulis, atau aturan klinik?']) +
        p('Yang kamu punya: lokasi, dan kabar bahwa ada satu orang yang berhenti di sana. Yang belum kamu punya: kasus yang gagal, alasan, dan tingkat kepentingannya. Tidak satu pun kata di situ membicarakan kemampuanmu.',
          'Dengan cara baca ini, komentar pendek berubah menjadi penunjuk arah yang kurang lengkap. Menjengkelkan, tetapi masih menunjukkan jalan yang harus ditengok.') },
      { id: 'langkah', title: 'Dari sengatan ke pekerjaan', body:
        p('Setelah isinya terpisah dari rasanya, urutan kerjanya sederhana:') +
        ol(b('Buka barisnya.') + ' Baca lagi fungsi yang dikomentari, lima menit saja, sambil bertanya “kasus apa yang tidak kupikirkan?”.',
          b('Cari satu dugaan.') + ' Misalnya, bagaimana kalau dokter menutup slot yang sudah dipesan? Kalau ketemu, kamu punya bahan bertanya yang jauh lebih tajam.',
          b('Tanyakan dengan menyebut dugaan itu.') + ' “Maksudnya soal slot yang ditutup setelah dipesan?” lebih mudah dijawab daripada “maksudnya apa?”.',
          b('Tahan perubahan.') + ' Mengubah kode berdasarkan tebakan berisiko memperbaiki hal yang sudah benar.') +
        p('Langkah kedua boleh gagal. Kalau setelah lima menit tidak ada yang terlihat, tanyakan saja apa adanya. Tidak menemukan masalah sendirian adalah alasan mengapa pemeriksaan oleh orang lain itu ada.') },
      { id: 'balas', title: 'Bentuk balasan yang membuka jalan', body:
        p('Misalkan lima menit tadi menghasilkan satu dugaan. Balasanmu bisa berbunyi: “Kalau dokter menutup slot yang sudah dipesan, janjinya memang masih muncul di layar pasien. Itu yang kamu maksud, atau ada kasus lain?”',
          'Rekanmu bisa menjawab “iya, itu” dan urusan selesai. Ia juga bisa menjawab “oh, itu malah belum kulihat, maksudku soal jam istirahat”, dan sekarang kamu tahu dua hal sekaligus.') },
      { id: 'batas', title: 'Komentar pendek tetap perlu diperbaiki', body:
        p('Membaca dengan kepala dingin tidak berarti semua komentar pendek patut dimaklumi. Komentar tanpa alasan membuang waktu dua orang: penerimanya menebak, penulisnya menjawab pertanyaan yang seharusnya sudah terjawab.',
          'Kalau terjadi sekali, cukup tanyakan maksudnya. Kalau berulang, sampaikan sebagai kebutuhan kerja: “Aku lebih cepat memperbaiki kalau ada contoh kasusnya. Boleh ditambahkan satu kalimat?” Permintaan itu menyebut manfaat untuk kalian berdua, dan tidak menuduh siapa pun.',
          'Kalau yang ditulis merendahkan orangnya, misalnya menyebutmu bodoh atau malas, persoalannya sudah berbeda. Itu bukan komentar kode lagi, dan wajar dibawa ke orang yang memimpin tim.',
          'Untuk “ini kurang tepat” yang biasa, cukup ingat satu hal saat timbangannya terasa miring. Enam hari dan tiga kata mengukur dua hal yang berbeda. Yang pertama milikmu, dan tidak berkurang sedikit pun. Yang kedua menunjuk satu baris yang menunggu dibuka.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w45-02-memuat-ulang-mencari-lanjutan',
    title: 'Memuat Ulang Halaman, Mencari Lanjutan yang Tidak Ada',
    excerpt: 'Satu komentar pendek muncul sebelum harimu dimulai. Kenali apa yang sedang terjadi di kepalamu dan pakai sepuluh menit pertama untuk hal yang berguna.',
    tags: ['Code review', 'Kebiasaan kerja'],
    lead: 'Air untuk teh belum mendidih, laptop sudah terbuka, dan satu notifikasi menunggu. Setelah membacanya, kamu lupa pernah ingin membuat teh.',
    sections: [
      { id: 'pagi', title: 'Pagi yang berbelok', body:
        p('Kamu hanya ingin mengintip sebentar. Kemarin sore kamu mengirim perubahan untuk aplikasi perpustakaan kampus: hitungan denda buku yang terlambat, lengkap dengan pengecualian hari libur. Pagi ini ada satu tanggapan. “Ini kurang tepat.”',
          'Yang terjadi sesudahnya hampir selalu berurutan. Kamu menggulir ke bawah. Kamu memuat ulang halaman. Kamu membuka profil penulisnya, seolah ada petunjuk di sana. Kamu menutup laptop, lalu membukanya lagi satu menit kemudian. Tulisannya masih sama.',
          'Kalau kamu pernah melakukan urutan itu, tidak ada yang aneh denganmu. Kamu sedang mencari informasi yang memang tidak disediakan, di satu-satunya tempat yang kamu tahu.') },
      { id: 'terjadi', title: 'Apa yang sebenarnya kamu cari', body:
        p('Sekilas kamu mencari penjelasan teknis. Kalau diperhatikan, ada pertanyaan lain yang ikut terselip: apakah ia marah, apakah pekerjaanku buruk, apakah semua orang sudah membacanya.',
          'Halaman itu tidak punya jawaban untuk pertanyaan kedua. Memuat ulang sepuluh kali pun tidak akan memunculkannya. Itulah sebabnya kamu merasa sibuk sekaligus tidak maju: tenaganya terpakai, sementara tidak ada satu pun langkah yang bisa menghasilkan jawaban.') +
        story('Lima belas menit yang mudah hilang', 'Urutan umum setelah komentar pendek. Titik baliknya bisa kamu majukan.',
          { at: 'Menit 0', title: 'Membaca', text: 'Tiga kata, satu tarikan napas pendek.' },
          { at: 'Menit 1', title: 'Mencari lanjutan', text: 'Gulir, muat ulang, gulir lagi.', mood: 'down' },
          { at: 'Menit 5', title: 'Mengarang lanjutan', text: 'Kepalamu mulai menulis kalimat yang tidak ditulis siapa pun.', tag: 'paling rawan', mood: 'down' },
          { at: 'Kapan pun', title: 'Membuka barisnya', text: 'Perhatianmu kembali ke hitungan denda.', tag: 'titik balik', mood: 'up' }) },
      { id: 'tanda', title: 'Tanda bahwa kamu sudah berputar', body:
        p('Karena momen ini terasa seperti bekerja, kamu perlu penanda yang jelas. Berhentilah kalau salah satu ini terjadi:') +
        ul('Kamu membaca komentar yang sama untuk ketiga kalinya tanpa membuka kode yang dimaksud.',
          'Kamu mulai menghafal kalimat pembelaan, padahal belum tahu apa yang dipersoalkan.',
          'Kamu mencari komentar lama dari orang yang sama untuk dijadikan perbandingan.',
          'Kegiatan kecil di sekitarmu terhenti. Ketel berbunyi, sarapan dingin, dan kamu baru sadar belakangan.') +
        p('Tanda terakhir sering paling jujur. Tubuhmu berhenti lebih dulu sebelum pikiranmu mengakui bahwa komentar itu mengganggu.') },
      { id: 'godaan', title: 'Dua jalan pintas yang mahal', body:
        p('Pada titik ini biasanya ada dua dorongan. Yang pertama adalah membalas saat itu juga: “Kurang tepatnya di mana ya? Sudah kucek semua kok.” Balasan itu terkirim sebelum kamu membuka satu berkas pun, sehingga kata “semua” di dalamnya belum tentu benar.',
          'Yang kedua adalah mengubah sesuatu supaya komentar itu cepat hilang. Kamu mengganti nama variabel, merapikan spasi, lalu mengirim ulang sambil berharap itu yang dimaksud. Kalau tebakanmu meleset, rekanmu harus memeriksa dari awal dan kamu mendapat komentar pendek berikutnya.',
          'Keduanya punya sumber yang sama, yaitu keinginan supaya rasa tidak nyaman ini segera selesai. Mengenalinya sudah cukup untuk menunda jarimu beberapa menit. Hitungan dendanya sendiri belum ke mana-mana.') },
      { id: 'sepuluh', title: 'Isi sepuluh menit pertama', body:
        p('Sepuluh menit ini tidak ditujukan untuk menyelesaikan masalah. Tujuannya hanya menaruhmu kembali di jalur yang bisa menghasilkan jawaban.') +
        ol(b('Menit 0 sampai 3: selesaikan yang tadi.') + ' Matikan kompor, seduh tehnya, ambil sarapan. Komentar itu tidak punya batas waktu tiga menit.',
          b('Menit 3 sampai 7: buka barisnya.') + ' Baca hitungan dendanya dengan satu kasus nyata. Buku kembali hari Senin, sedangkan Sabtu dan Minggu libur. Berapa hari yang dihitung?',
          b('Menit 7 sampai 9: tulis satu hal.') + ' Entah dugaan (“mungkin soal tanggal merah yang jatuh di hari terakhir”) atau pengakuan (“belum ketemu”).',
          b('Menit 10: tentukan jam membalas.') + ' Misalnya pukul sembilan, setelah kamu sampai. Setelah ada jamnya, kepalamu berhenti menagih.') +
        p('Kalau kamu membaca komentar itu sebelum jam kerja, tambahkan satu izin untuk diri sendiri: membalasnya boleh menunggu sampai jam kerja. Notifikasi datang kapan saja, kewajiban menjawabnya tidak.') },
      { id: 'mendesak', title: 'Kapan tidak perlu menunggu', body:
        p('Ada komentar pendek yang memang harus segera ditindak. Kalau perubahannya sudah berjalan di layanan yang dipakai orang, dan “ini kurang tepat” menempel di hitungan uang, tanyakan saat itu juga: “Ini perlu dimatikan dulu, atau cukup diperbaiki siang ini?” Pertanyaan itu memisahkan bahaya dari ketidaksempurnaan.',
          'Untuk perubahan yang masih menunggu persetujuan, belum ada mahasiswa yang terkena denda salah. Waktunya masih cukup untuk segelas teh.',
          'Lain kali halaman yang sama terbuka di pagi hari, perhatikan jarimu. Kalau ia bergerak ke tombol muat ulang untuk kedua kalinya, arahkan ke nama berkasnya. Di sana setidaknya ada sesuatu yang bisa kamu periksa.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w45-03-tulisan-pendek-kehilangan-nada',
    title: 'Tulisan Pendek Kehilangan Nadanya di Jalan',
    excerpt: 'Komentar tiga kata bisa ditulis orang yang marah atau orang yang sedang antre kopi. Memahami apa yang hilang dalam teks membuatmu berhenti menebak nada.',
    tags: ['Komunikasi', 'Code review'],
    lead: 'Kalimat yang sama bisa diucapkan sambil tersenyum atau sambil membanting pintu. Setelah menjadi teks, kedua versi itu terlihat persis sama.',
    sections: [
      { id: 'hilang', title: 'Yang tertinggal saat ucapan jadi teks', body:
        p('Bayangkan kasir warung berkata, “Kurang dua ribu.” Kamu mendengar nadanya, melihat tangannya masih memegang kantong belanjaanmu, dan langsung tahu ia hanya mengabarkan. Sekarang bayangkan kalimat itu datang sebagai pesan dari nomor yang tidak kamu kenal. Tiba-tiba terdengar seperti tagihan.',
          'Percakapan langsung membawa banyak saluran sekaligus: suara, wajah, jeda, dan keadaan di sekitarnya. Teks membawa satu saluran saja, yaitu kata. Semakin sedikit katanya, semakin besar bagian yang hilang.',
          'Komentar di kode termasuk bentuk teks yang paling miskin konteks. Ia menempel di satu baris, sering ditulis di sela pekerjaan lain, dan penulisnya jarang memberi salam. Bagi pembuatnya itu efisien. Bagi pembacanya, nadanya lenyap.') },
      { id: 'sebab', title: 'Banyak sebab, satu bentuk', body:
        p('Prinsipnya begini: ' + b('bentuk yang sama bisa lahir dari sebab yang berbeda-beda') + '. Dari bentuknya saja, kamu tidak bisa berjalan mundur menuju sebabnya.') +
        table(['Keadaan penulis', 'Yang ia ketik', 'Yang ia maksud'],
          ['Antre kopi, satu tangan memegang HP', '“Ini kurang tepat.”', 'Nanti kujelaskan di meja'],
          ['Yakin masalahnya sudah jelas', '“Ini kurang tepat.”', 'Pasti kamu langsung melihatnya'],
          ['Ragu, tetapi ingin menandai', '“Ini kurang tepat.”', 'Rasanya ada yang aneh, tolong cek'],
          ['Memang sedang kesal', '“Ini kurang tepat.”', 'Sudah pernah kita bahas']) +
        p('Empat keadaan, satu kalimat. Memilih baris terakhir sebagai satu-satunya penjelasan berarti mengabaikan tiga yang lain tanpa bukti. Kamu boleh saja kebetulan benar. Tetapi kebetulan benar tidak bisa dipakai sebagai dasar untuk membalas.') },
      { id: 'tahu', title: 'Yang tetap bisa kamu ketahui', body:
        p('Untungnya, nada yang hilang tidak membuat komentar itu kosong. Ada fakta yang selamat sampai ke layarmu: seseorang membaca bagian ini, ia berhenti, dan menurutnya ada yang perlu dilihat lagi.',
          'Tiga fakta itu cukup untuk mulai bekerja. Kamu bisa membuka barisnya, menjalankan satu kasus, dan menyiapkan pertanyaan. Tidak satu pun dari kegiatan itu membutuhkan jawaban atas “ia kesal atau tidak”.',
          'Coba uji sendiri dengan pertanyaan ini: kalau ternyata ia kesal, apakah perbaikan kodenya berbeda? Hampir selalu tidak. Kasus yang gagal tetap gagal, entah dilaporkan dengan senyum atau dengan cemberut.') },
      { id: 'lain', title: 'Prinsip yang sama di tempat lain', body:
        p('Pesan pendek dari kurir, “Rumahnya di mana?”, sering terdengar ketus. Bisa jadi ia mengetik sambil duduk di motor di bawah matahari. Catatan guru di buku anak, “Tolong diperhatikan lagi PR-nya”, bisa membuat orang tua gelisah semalaman, padahal kalimat yang sama ditempel di banyak buku.',
          'Dunia teknis punya padanannya. Program menampilkan “Terjadi kesalahan”. Kamu tidak menyimpulkan programnya sedang marah. Kamu membuka catatan sistem untuk mencari apa yang terjadi. Komentar pendek bisa diperlakukan serupa: sinyal yang benar, dengan rincian yang harus diambil di tempat lain.') +
        dots('Seberapa banyak nada yang selamat', 'Perbandingan kasar antar-saluran untuk memilih cara bertanya, tanpa pengukuran.',
          ['Bertemu langsung', 5, 'Suara, wajah, dan jeda ikut terbaca.'],
          ['Telepon', 4, 'Wajahnya hilang, suaranya masih ada.'],
          ['Pesan panjang', 3, 'Alasan dan salam memberi petunjuk.'],
          ['Komentar tiga kata', 1, 'Hampir semuanya harus ditebak.']) },
      { id: 'terapkan', title: 'Memakainya saat membaca dan menulis', body:
        p('Saat membaca, coba teknik kecil ini: ucapkan komentar itu dalam hati dengan tiga suara berbeda. Sekali dengan suara kesal, sekali dengan suara mengantuk, sekali dengan suara penasaran. Kalau ketiganya sama-sama cocok, kamu sudah membuktikan bahwa nadanya tidak ada di teks.',
          'Setelah itu pilih saluran yang sesuai dengan kebutuhanmu. Pertanyaan soal kasus yang gagal cukup dijawab lewat tulisan. Kalau yang mengganggumu adalah suasana di antara kalian berdua, telepon lima menit akan membawa jauh lebih banyak informasi daripada sepuluh komentar.',
          'Saat menulis, balik arahnya. Bayangkan penerimanya membaca di pagi yang buruk, lalu tambahkan satu keterangan yang menutup tafsir terburuk. “Ini cuma saran, boleh dilewati” atau “ini perlu dibereskan sebelum rilis” sama-sama membantu, karena pembaca tidak perlu lagi mengira-ngira seberapa serius masalahnya.') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti berlaku', body:
        p('Prinsip ini membahas ketidakpastian, jadi ia melemah ketika buktinya bertambah. Kalau komentar pendek dari orang yang sama selalu dibarengi sindiran, atau hanya ditujukan kepadamu sementara rekan lain mendapat penjelasan, kamu sudah punya pola. Pola layak dibicarakan, sebaiknya langsung dan dengan contoh yang bisa ditunjuk.',
          'Prinsip ini juga tidak membebaskan penulis komentar. Karena ia tahu nadanya akan hilang, tugasnya adalah menambah kata yang menggantikannya. “Ini kurang tepat kalau bukunya kembali di hari libur, lihat baris 12” hanya beberapa detik lebih lama untuk diketik.',
          'Kebiasaan baik di sisi pembaca pun cukup kecil. Setiap kali kamu mendengar nada di dalam teks pendek, tanyakan dari mana suaranya datang. Kalau tidak ada katanya di layar, suara itu mungkin milikmu sendiri.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w45-04-lama-dikerjakan-pasti-benar',
    title: '“Sudah Kukerjakan Enam Hari, Masa Masih Salah?”',
    excerpt: 'Lama mengerjakan sesuatu membuatmu hafal, dan hafal membuat asumsi tidak terlihat. Mengapa usaha besar tidak otomatis berarti hasilnya tepat.',
    tags: ['Code review', 'Cara berpikir'],
    lead: 'Penulis sering melewatkan salah ketik di judul naskahnya sendiri. Ia sudah membacanya terlalu sering untuk benar-benar melihatnya.',
    sections: [
      { id: 'masuk-akal', title: 'Mengapa keyakinan ini terasa benar', body:
        p('Dalam banyak pekerjaan, waktu memang memperbaiki hasil. Kayu yang diamplas lebih lama terasa lebih halus. Kue yang ditakar pelan-pelan lebih jarang gagal. Wajar kalau kita membawa pengalaman itu ke layar: makin lama dikerjakan, makin kecil kemungkinan salah.',
          'Ada juga rasa keadilan di baliknya. Kamu sudah memberi enam hari, sebagian sampai malam. Rasanya tidak adil kalau seseorang yang membacanya lima menit langsung menemukan lubang. Lalu muncul kesimpulan yang nyaman: ia pasti belum mengerti.',
          'Keyakinan ini mencampur dua ukuran. Lama kerja menunjukkan ' + b('usaha') + '. Ketepatan ditentukan oleh kecocokan hasil dengan keadaan nyata. Keduanya sering berjalan bersama, sampai suatu hari tidak.') },
      { id: 'hafal', title: 'Hafal membuat asumsi menghilang', body:
        p('Katakan kamu membuat hitungan tarif untuk aplikasi parkir. Di hari pertama kamu menulis di catatan: “untuk sementara, anggap kendaraan masuk dan keluar di hari yang sama.” Kamu tahu itu asumsi.',
          'Di hari ketiga kamu sudah membangun tiga fungsi di atasnya. Di hari keenam, kalimat “untuk sementara” sudah lenyap dari ingatan. Yang tersisa hanya kode yang berjalan mulus pada semua percobaanmu, karena semua percobaanmu juga masuk dan keluar di hari yang sama.') +
        story('Umur sebuah asumsi', 'Contoh perjalanan satu dugaan kecil yang tidak pernah diperiksa ulang.',
          { at: 'Hari 1', title: 'Dugaan', text: '“Anggap dulu keluar di hari yang sama.”' },
          { at: 'Hari 3', title: 'Fondasi', text: 'Tiga fungsi lain bergantung padanya.', mood: 'down' },
          { at: 'Hari 6', title: 'Fakta', text: 'Kamu lupa bahwa ini pernah berupa dugaan.', tag: 'tidak terlihat', mood: 'down' },
          { at: 'Hari 7', title: 'Mata kedua', text: '“Kalau parkir menginap, tarifnya bagaimana?”', tag: 'terlihat lagi', mood: 'up' }) +
        p('Rekan yang baru membuka kodenya tidak lebih pintar darimu. Ia hanya belum ikut hafal. Ketidaktahuannya justru membuat lubang itu tampak.') },
      { id: 'biaya', title: 'Yang kamu bayar kalau memercayainya', body:
        p('Biaya pertama adalah komentar yang ditolak terlalu cepat. “Sudah kukerjakan berhari-hari” menjadi jawaban, padahal kalimat itu tidak menerangkan apa pun soal parkir menginap.',
          'Biaya kedua lebih halus. Kalau usaha dianggap bukti ketepatan, maka setiap kesalahan yang ditemukan seolah membatalkan usahanya. Koreksi kecil terasa seperti kehilangan enam hari. Kamu jadi enggan menunjukkan pekerjaan, dan menahannya lebih lama lagi supaya “benar-benar siap”. Asumsinya pun makin tua.',
          'Biaya ketiga ditanggung pengemudi yang mendapat tagihan aneh pada pukul enam pagi.') },
      { id: 'ganti', title: 'Keyakinan pengganti yang lebih berguna', body:
        vs('Mengganti ukuran yang dipakai', 'Usaha sebagai bukti', 'Kasus sebagai bukti',
          ['“Sudah enam hari kukerjakan”', '“Sudah kucoba dengan parkir menginap”'],
          ['“Aku yakin aman”', '“Belum kucoba saat pergantian tarif”'],
          ['Mata kedua terasa meragukan', 'Mata kedua mencari asumsi yang tua'],
          ['Koreksi menghapus enam hari', 'Koreksi menambah satu kasus']) +
        p('Keyakinan penggantinya bisa dirumuskan begini: lama bekerja membuatmu ahli dalam jalan yang kamu pilih, dan orang luar lebih mudah melihat jalan yang tidak kamu pilih. Kamu butuh keduanya.',
          'Cara memakainya cukup praktis. Sebelum mengirim, tulis dua atau tiga hal yang kamu ' + b('anggap') + ' benar. “Kendaraan keluar di hari yang sama. Jam di mesin selalu tepat. Satu karcis untuk satu kendaraan.” Letakkan di deskripsi. Pemeriksa langsung tahu ke mana harus melihat, dan kamu sendiri sering menemukan satu yang goyah ketika menuliskannya.',
          'Kalau tidak ada orang lain yang bisa memeriksa, buat jarak buatan. Tutup kodenya semalam, lalu baca dari berkas terakhir ke berkas pertama. Urutan yang berbeda sedikit merusak hafalanmu.') },
      { id: 'dengar', title: 'Saat mata kedua itu datang', body:
        p('Pertanyaan orang baru sering terdengar terlalu dasar: “Kenapa jam masuknya diambil dari karcis?” Dorongan pertamamu mungkin menjelaskan sejarahnya. Coba jawab dulu sebagai pertanyaan sungguhan. Kalau kamu bisa menjawab dengan satu kejadian (“karena jam di gerbang pernah mati”), asumsimu kuat. Kalau jawabanmu “memang dari dulu begitu”, kamu baru saja menemukan sesuatu yang sudah lama tidak diperiksa.') },
      { id: 'benar', title: 'Kapan mitos ini ada benarnya', body:
        p('Waktu yang panjang memang menurunkan kesalahan kalau dipakai untuk mencari kesalahan. Enam hari yang diisi dengan menulis kasus uji, mencoba data sungguhan, dan bertanya ke petugas parkir akan menghasilkan kode yang lebih tepat daripada enam jam. Yang bekerja di sana adalah jenis kegiatannya.',
          'Orang yang lama berkutat dengan satu bagian juga layak didengar. Kalau rekanmu mengusulkan cara yang sudah kamu coba di hari kedua dan gagal, sampaikan apa yang terjadi waktu itu. Pengalaman itu bukti yang bagus karena isinya kejadian.',
          'Jadi kalau kalimat “masa masih salah?” muncul di kepalamu, ubah sedikit pertanyaannya: apa yang kuanggap benar sejak hari pertama dan belum pernah kuperiksa lagi? Jawabannya biasanya lebih menarik daripada jumlah harinya.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w45-05-satu-kalimat-meminta-alasan',
    title: 'Satu Kalimat untuk Meminta Alasan',
    excerpt: 'Komentar kabur bisa dijawab dengan satu pertanyaan yang mudah dibalas. Cara memilih kalimatnya, contoh lengkap, dan kebiasaan yang perlu ditahan.',
    tags: ['Code review', 'Komunikasi'],
    lead: 'Pertanyaan yang baik membuat orang lain bisa menjawab dalam sekali ketik. Pertanyaan yang dibungkus pembelaan membuatnya harus menenangkanmu dulu.',
    sections: [
      { id: 'alat', title: 'Tiga kalimat, tiga lubang berbeda', body:
        p('Komentar kabur seperti “ini kurang tepat” atau “aneh di sini” selalu kekurangan sesuatu. Kekurangannya bisa berupa kasus, jenis masalah, atau lokasi. Pilih kalimat berdasarkan lubang yang paling besar.') +
        table(['Yang belum jelas', 'Kalimat yang dikirim'],
          ['Kapan gagalnya', '“Boleh sebutkan contoh kasus yang gagal?”'],
          ['Jenis masalahnya', '“Yang kurang tepat hasilnya, atau cara menulisnya?”'],
          ['Letaknya', '“Maksudnya baris yang mana?”']) +
        p('Kalimat kedua sering paling menghemat waktu. Hasil yang salah berarti ada pengguna yang akan dirugikan. Cara menulis yang kurang enak dibaca berarti ada rekan yang akan kebingungan. Dua-duanya layak dibereskan, dengan ukuran kerja yang jauh berbeda.') },
      { id: 'contoh', title: 'Satu contoh dari awal sampai selesai', body:
        p('Kamu sedang menambah hitungan cicilan di aplikasi koperasi simpan pinjam. Pinjaman dibagi rata per bulan, lalu dibulatkan supaya anggota tidak membayar pecahan rupiah. Rekanmu berkomentar di fungsi pembulatan: “Anehnya di sini.”') +
        p(b('Langkah 1, tentukan lubangnya.') + ' Lokasinya sudah jelas, yaitu fungsi pembulatan. Yang belum jelas adalah jenis masalah dan kasusnya. Karena uang terlibat, kasus lebih penting.',
          b('Langkah 2, sebutkan yang sudah kamu cek.') + ' Kamu mencoba pinjaman Rp1.200.000 selama 12 bulan, hasilnya Rp100.000 per bulan, pas. Tuliskan sebagai satu keterangan pendek, tanpa nada membela.',
          b('Langkah 3, kirim satu pertanyaan dan berhenti.')) +
        chat('Percakapan yang selesai dalam tiga pesan', 'Angka contoh. Pertanyaannya bisa dijawab tanpa membuka laptop.',
          { who: 'Rekan', text: 'Anehnya di sini.' },
          { who: 'Kamu', text: 'Boleh sebutkan contoh kasus yang gagal? Aku baru coba 1,2 juta selama 12 bulan.', me: true },
          { who: 'Rekan', text: 'Coba 1 juta selama 3 bulan. Totalnya kurang serupiah.' }) +
        p(b('Langkah 4, uji kasusnya sebelum mengubah.') + ' Satu juta dibagi tiga menjadi Rp333.333. Dikali tiga hasilnya Rp999.999. Rekanmu benar, ada satu rupiah yang hilang. Sekarang masalahnya punya bentuk, dan perbaikannya bisa dibicarakan: selisihnya ditambahkan di cicilan terakhir.',
          b('Langkah 5, tutup lingkarannya.') + ' “Ketemu. Sisa pembulatan kumasukkan ke cicilan terakhir, dan kasus ini kutambahkan ke pengujian.” Penulis komentar tahu masukannya terpakai, dan lain kali lebih mudah baginya menulis contoh sejak awal.') },
      { id: 'susun', title: 'Mengapa pertanyaannya cukup satu', body:
        p('Bandingkan dengan versi yang sering terkirim: “Anehnya di mana ya? Pembulatannya sudah kuikuti dari aturan koperasi, dan di percobaan juga aman. Apa harus diganti semua?” Ada tiga hal yang harus ditanggapi di sana, dan salah satunya adalah kekhawatiranmu.',
          'Satu pertanyaan memberi rekanmu tugas kecil yang bisa ia selesaikan di sela rapat. Kamu juga menunjukkan bahwa kamu sudah mulai memeriksa, karena menyebut angka yang kamu coba. Angka itu berguna untuknya: ia tahu persis kasus mana yang belum tersentuh.',
          'Kalau kamu masih punya pertanyaan lain, tulis di catatanmu dulu. Sering kali jawaban pertama ikut menjawab yang kedua.') },
      { id: 'tahan', title: 'Tiga kebiasaan yang perlu ditahan', body:
        ul(b('Pembelaan di belakang pertanyaan.') + ' “Boleh sebutkan kasusnya? Soalnya sudah kucoba berkali-kali dan aman.” Kalimat kedua mengubah pertanyaan menjadi bantahan. Cukup sebut kasus yang kamu coba.',
          b('Pertanyaan bertumpuk.') + ' Lima pertanyaan sekaligus biasanya dijawab satu, dan itu pun yang paling mudah.',
          b('Mengubah sambil menunggu.') + ' Kalau kamu sudah menulis ulang fungsinya sebelum jawaban datang, komentar rekanmu menempel pada kode yang tidak ada lagi.') +
        p('Kebiasaan ketiga paling menggoda karena terasa rajin. Kalau tanganmu gatal, kerjakan bagian lain yang tidak bergantung pada jawabannya.') },
      { id: 'macet', title: 'Kalau jawabannya masih kabur atau tidak datang', body:
        p('Kadang balasannya “ya, pokoknya kurang enak”. Tawarkan dua pilihan konkret: “Lebih enak kalau pembulatannya dipisah ke fungsi sendiri, atau namanya yang diganti?” Orang yang kesulitan menjelaskan biasanya masih bisa memilih.',
          'Kalau tidak ada jawaban sampai setengah hari kerja, pindah saluran. Hampiri mejanya atau telepon dua menit, lalu tuliskan hasilnya di komentar semula supaya orang lain bisa mengikuti. Kalau rekanmu sudah pulang atau cuti, minta pemeriksa lain dan sebutkan pertanyaan yang tertunda.',
          'Untuk hal yang benar-benar jelas, lewati semuanya. Komentar “salah ketik” di label tidak butuh contoh kasus. Betulkan dan beri tanda selesai.') },
      { id: 'periksa', title: 'Daftar periksa sebelum menekan Kirim', body:
        checks('Pertanyaan yang siap dikirim',
          'Aku sudah membuka baris yang dikomentari.',
          'Aku mencoba setidaknya satu kasus dan menyebutkannya.',
          'Hanya ada satu pertanyaan.',
          'Tidak ada kalimat yang membela diri sesudah tanda tanya.',
          'Pertanyaannya bisa dijawab dalam satu kalimat.',
          'Kodenya belum kuubah berdasarkan tebakan.') +
        p('Simpan ketiga kalimat di awal tadi di tempat yang mudah disalin. Saat komentar kabur datang di hari yang berat, menyalin jauh lebih ringan daripada merangkai. Setelah beberapa kali, kamu akan mendapati dirimu menulis pertanyaannya tanpa melihat catatan.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w45-06-komentar-terpendek-yang-teringat',
    title: 'Komentar Terpendek yang Masih Kamu Ingat',
    excerpt: 'Pilih satu komentar pendek yang pernah kamu terima, lalu telusuri dengan enam pertanyaan: apa isinya, bagaimana kamu membacanya, dan apa yang belum ditanyakan.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Kamu mungkin lupa sebagian besar pujian yang pernah kamu terima. Satu komentar tiga kata dari dua tahun lalu bisa jadi masih kamu hafal titik komanya.',
    sections: [
      { id: 'pilih', title: 'Ambil satu yang nyata', body:
        p('Siapkan kertas atau catatan kosong dan waktu sekitar lima belas menit. Pilih satu komentar pendek yang pernah kamu terima untuk pekerjaan yang lama kamu kerjakan. Tidak harus soal kode. Boleh skripsi yang dibalas “perbaiki”, desain poster yang dibalas “kurang hidup”, atau laporan yang dibalas “oh, gitu”.',
          'Pilih yang masih menyisakan sedikit rasa saat diingat. Kalau yang terpikir terlalu menyakitkan, ambil yang lebih ringan. Latihan ini bertujuan melihat pola membaca, dan pola itu tampak juga pada kejadian kecil.',
          'Tulis komentarnya persis, kata demi kata, tanpa menambahkan apa pun. Kalau kamu ragu dengan kata aslinya, catat keraguan itu. Ia sudah memberi petunjuk bahwa ingatanmu mungkin menyunting.') },
      { id: 'tanya', title: 'Enam pertanyaan penelusur', body:
        ol(b('Berapa lama kamu mengerjakannya?') + ' Tulis dalam hari atau minggu.',
          b('Apakah penulis komentar tahu soal itu?') + ' Dari mana ia bisa tahu?',
          b('Apa yang kamu simpulkan waktu itu?') + ' Tuliskan kesimpulan pertamamu, betapa pun berlebihannya.',
          b('Apa yang kamu lakukan setelahnya?') + ' Memperbaiki, diam, membalas panjang, atau berhenti mengirim?',
          b('Apa maksud sebenarnya?') + ' Tulis “tidak tahu” kalau memang belum pernah ditanyakan.',
          b('Bagian mana yang ternyata berguna?') + ' Sekecil apa pun, atau tidak ada sama sekali.') +
        p('Jawab cepat, satu atau dua kalimat per nomor. Jawaban yang dirapikan biasanya kehilangan bagian yang paling menarik.') },
      { id: 'baca', title: 'Apa yang bisa dibaca dari jawabanmu', body:
        table(['Kalau jawabanmu...', 'Kemungkinan artinya', 'Coba lain kali'],
          ['Nomor 2: “tidak tahu”', 'Usahamu tidak terlihat oleh pembaca', 'Tulis singkat apa yang sudah dicoba'],
          ['Nomor 3 membahas dirimu', 'Penilaian hasil bergeser menjadi penilaian orang', 'Salin ulang komentar aslinya'],
          ['Nomor 4: “diam”', 'Masukannya berhenti di tengah jalan', 'Balas dengan satu pertanyaan'],
          ['Nomor 5: “tidak tahu”', 'Kamu menyimpan tebakan selama ini', 'Tanyakan, kalau orangnya masih ada'],
          ['Nomor 6: “tidak ada”', 'Komentarnya memang gagal membantu', 'Ingat rasanya saat kamu berkomentar']) +
        p('Kombinasi yang paling umum adalah nomor 3 yang panjang dan nomor 5 yang kosong. Kesimpulannya lengkap, sedangkan maksud aslinya tidak pernah diperiksa. Kalau itu yang kamu temukan, tidak perlu menyalahkan diri. Waktu itu kamu bekerja dengan bahan yang sangat sedikit.',
          'Ada juga yang mendapati jawaban sebaliknya: maksudnya ternyata memang keras, dan tetap keras setelah ditanyakan. Itu temuan yang sah. Kamu membaca dengan benar, dan yang tersisa adalah memutuskan seberapa besar suara orang itu dalam pekerjaanmu sekarang.') },
      { id: 'contoh', title: 'Contoh isian yang jujur', body:
        p('Supaya terbayang, begini isian seseorang yang memilih komentar “perbaiki” pada draf skripsinya. Pengerjaannya tiga minggu. Dosennya tidak tahu, karena berkasnya dikirim tanpa pengantar apa pun. Kesimpulan pertama: “aku memang tidak cocok kuliah di sini.” Tindakan setelahnya: tidak membuka berkas itu selama sepuluh hari. Maksud sebenarnya: tidak tahu. Bagian yang berguna: belum ada.',
          'Perhatikan jarak antara satu kata dan sepuluh hari. Pertanyaan “bagian mana yang sebaiknya kuperbaiki lebih dulu?” mungkin bisa memangkasnya. Contoh ini hanya rekaan untuk menunjukkan cara mengisi, jadi jangan ukur jawabanmu dengannya. Milikmu mungkin lebih ringan, lebih rumit, atau lebih lucu.') },
      { id: 'balik', title: 'Sekarang pindah kursi', body:
        p('Ingat komentar terpendek yang pernah ' + b('kamu') + ' berikan. Mungkin “oke”, “hmm”, atau “ulang ya”. Apa yang sedang kamu lakukan waktu itu? Apa kabar penerimanya setelah itu?') +
        quad('Di mana komentarmu berada', 'Letakkan komentar yang kamu terima dan yang kamu berikan di peta ini.',
          ['Tanpa alasan', 'Dengan alasan'], ['Pendek', 'Panjang'],
          [['Membuat orang menebak', '“Kurang tepat.”'], ['Hemat dan jelas', '“Gagal kalau datanya kosong.”'], ['Melelahkan', 'Keluhan tanpa contoh.'], ['Mendalam', 'Cocok untuk hal yang rumit.']], 1) +
        p('Peta itu menunjukkan bahwa panjang bukan ukuran yang paling penting. Komentar lima kata bisa sangat membantu asalkan menyebut kasusnya. Sudut kanan atas adalah tempat yang patut dituju, baik saat menulis maupun saat meminta orang lain menulis untukmu.') },
      { id: 'langkah', title: 'Satu langkah sesudah menulis', body:
        p('Pilih satu saja, sesuai yang paling cocok dengan keadaanmu:') +
        ul('Kalau nomor 5 masih kosong dan orangnya mudah dihubungi, kirim pesan ringan: “Dulu kamu pernah menulis ini di laporanku. Aku penasaran, waktu itu maksudnya bagian yang mana?”',
          'Kalau orangnya sudah tidak terjangkau, tulis dua penjelasan lain yang sama masuk akalnya. Biarkan keduanya berdiri di samping versi yang kamu simpan.',
          'Kalau kamu teringat komentar yang kamu berikan, susulkan alasannya kepada penerimanya selama masih relevan.') +
        p('Tidak semua kenangan perlu dibereskan. Beberapa cukup dilihat sekali dengan mata yang lebih dewasa, lalu disimpan lagi. Yang layak dibawa ke komentar berikutnya hanyalah kebiasaan mengisi kolom “maksud sebenarnya” dengan jawaban dari orangnya.') },
    ],
  },
];
