import { p, ul, ol, b, quote, table, vs, checks, story, chat, hub, range, anatomy, quad, dots, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w51-19-kursi-yang-ditarik-ke-mejamu',
    title: 'Kursi yang Ditarik ke Mejamu, Titik Belok Tahun Pertama',
    excerpt: 'Dua hari mentok, sepuluh menit dijelaskan. Kenali siapa saja yang bisa menolongmu, bagaimana mereka biasanya muncul, dan cara berterima kasih yang diingat.',
    tags: ['Kerja tim', 'Tahun pertama'],
    lead: '“Oh, ini. Aku juga pernah kena.” Kalimat itu datang dari orang yang selama berminggu-minggu kamu hindari di lorong.',
    sections: [
      { id: 'sepuluh', title: 'Sepuluh menit yang melegakan sekaligus menyebalkan', body:
        p('Kamu sudah mentok sejak Senin. Data stok apotek tidak mau tersimpan, dan setiap percobaan menghasilkan pesan yang sama. Hari Rabu, karena sudah tidak ada pilihan, kamu mengirim pesan dengan tangan agak dingin.',
          'Orang yang kamu takuti itu datang, menarik kursi, dan menunjuk satu baris pengaturan. Masalahnya selesai sebelum tehmu habis. Kamu lega. Lalu datang perasaan kedua: pertanyaan itu sebenarnya bisa diajukan hari Senin.',
          'Jangan terlalu keras pada dirimu soal dua hari tadi. Kamu tetap belajar membaca pesan error dan mengenali alurnya. Yang layak dibawa pulang adalah pengetahuan baru tentang orang itu: ia ternyata mau datang.') },
      { id: 'siapa', title: 'Penolong punya banyak wajah', body:
        p('Kalau diminta menyebut penolong, kebanyakan orang membayangkan satu senior yang sabar. Coba perluas gambarnya.') +
        hub('Orang-orang di sekelilingmu', 'Beberapa dari mereka mungkin tidak pernah menulis satu baris kode.', 'Kamu', 'Tahun pertama',
          ['Senior yang sabar', 'Menjelaskan tanpa menghela napas.'], ['Penguji', 'Memberitahumu lebih dulu sebelum menulisnya di papan.'], ['Petugas layanan', 'Tahu bagian mana yang membuat pelanggan marah.'],
          ['Teman seangkatan', 'Mengirim pesan, “Kamu juga bingung?”'], ['Admin', 'Tahu siapa yang bisa membuka akses.'], ['Penulis catatan lama', 'Sudah pindah kerja, tulisannya masih menolong.']) +
        p('Teman seangkatan sering luput disebut. Mereka tidak punya jawabannya, tetapi mereka mengubah “aku yang bodoh” menjadi “memang bagian ini susah”. Perubahan kecil itu cukup untuk membuatmu berani bertanya bersama-sama.') },
      { id: 'belok', title: 'Apa yang sebenarnya berbelok', body:
        p('Sesudah pertolongan pertama itu, kodenya masih sama sulit. Kamu tidak mendadak lebih pandai. Yang berubah adalah caramu memandang pekerjaan.') +
        vs('Sebelum dan sesudah tikungan', 'Diperlakukan sebagai ujian', 'Diperlakukan sebagai kerja bersama',
          ['Bertanya mengurangi nilai', 'Bertanya mengurangi waktu tunggu semua orang'], ['Masalah disimpan sampai yakin', 'Masalah ditunjukkan selagi kecil'], ['Selesai sendirian itu hebat', 'Selesai dan bisa dirawat orang lain itu berguna'], ['Koreksi terasa seperti teguran', 'Koreksi berarti ada yang membaca']) +
        p('Aplikasi yang dipakai banyak orang memang dirancang untuk dikerjakan beramai-ramai. Karena itu ada pemeriksaan kode, ada penguji, ada papan tugas yang bisa dilihat semua orang. Mengerjakannya diam-diam sendirian berarti memakai alatnya dengan cara yang tidak dimaksudkan.') },
      { id: 'undang', title: 'Mempermudah orang untuk datang', body:
        p('Kamu tidak bisa mengatur kapan orang bersedia menolong, tetapi kamu bisa membuat kedatangannya ringan.') +
        ul(b('Siapkan layarnya.') + ' Buka berkasnya dan munculkan masalahnya sebelum orang itu duduk.',
          b('Sebut waktunya.') + ' “Sepuluh menit cukup” lebih mudah diterima daripada permintaan tanpa ujung.',
          b('Pegang papan ketiknya.') + ' Kalau kamu yang mengetik sambil diarahkan, tanganmu ikut mengingat.',
          b('Tutup dengan pengulangan.') + ' “Jadi pengaturan ini dibaca sekali waktu aplikasi menyala, ya?” Sekalian memeriksa apakah kamu benar-benar menangkapnya.') +
        p('Lalu catat jawabannya. Orang dengan senang hati menjelaskan sekali. Dijelaskan untuk keempat kalinya karena tidak pernah kamu tulis, wajar kalau semangatnya berkurang.') },
      { id: 'terima', title: 'Ucapan terima kasih yang tidak lewat begitu saja', body:
        p('“Makasih ya” sudah baik. Tambahkan satu hal dan ia menjadi sesuatu yang lain: sebutkan apa yang orang itu lakukan. “Penjelasanmu soal urutan pengaturan bikin aku paham” memberi tahu bahwa waktunya tidak terbuang, dan bagian mana dari caranya menjelaskan yang patut diulang untuk orang lain.',
          'Kamu juga boleh membalasnya dengan cara yang tidak langsung. Tulis solusinya di panduan tim, atau jelaskan kepada teman seangkatan yang terbentur hal serupa. Pertolongan jarang kembali ke orang yang sama. Ia lebih sering diteruskan.') },
      { id: 'sepi', title: 'Kalau belum ada yang menarik kursi', body:
        p('Mungkin timmu kecil, semua orang bekerja dari rumah, atau kamu satu-satunya programmer di sana. Jangan menunggu kejadian seperti cerita di atas datang sendiri. Minta jadwal tetap setengah jam sepekan dengan satu orang, meski ia bekerja di bagian lain. Cari komunitas di kota atau internet untuk pertanyaan yang tidak menyangkut rahasia tempatmu bekerja.',
          'Kalau kamu sudah bertanya dengan baik dan selalu ditolak, itu keterangan tentang tempatnya. Bicarakan dengan atasanmu.',
          'Dan kalau hari ini kamu justru melihat seseorang yang sudah terlalu lama diam menatap layar, kamu tahu apa yang harus dilakukan. Kursinya ada di dekatmu.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w51-20-ketik-hapus-ketik-lagi',
    title: 'Ketik, Hapus, Ketik Lagi: Pesan yang Sulit Dikirim',
    excerpt: 'Dua hari mentok dan kolom pesanmu kosong lagi untuk kelima kalinya. Kenali apa yang menahan jarimu, lalu kirim pesan yang bisa dijawab dalam sekali baca.',
    tags: ['Komunikasi', 'Meminta bantuan'],
    lead: '“Maaf mengganggu, boleh tanya?” Hapus. “Halo, lagi sibuk?” Hapus. Kursornya kembali ke kiri dan berkedip dengan sabar.',
    sections: [
      { id: 'kolom', title: 'Yang terjadi di kolom pesan itu', body:
        p('Kalau diperhatikan, yang kamu tulis dan hapus hanya pembukaannya. Kamu sedang menyunting kesan: cukup sopan atau tidak, terdengar manja atau tidak, waktunya tepat atau tidak. Masalahnya sendiri, soal jadwal kereta yang tampil sejam lebih cepat, belum tertulis sama sekali.',
          'Itu sebabnya setiap versi terasa salah. Pembukaan tanpa isi memang selalu canggung. Penerimanya pun akan membalas, “Boleh, kenapa?” lalu kamu harus mulai dari awal lagi dengan jantung yang sudah lebih cepat.') },
      { id: 'tahan', title: 'Tiga hal yang menahan jari', body:
        table(['Bisikannya', 'Yang mungkin luput'],
          ['“Pertanyaannya pasti bodoh.”', 'Kamu sudah dua hari memeriksanya. Pertanyaan bodoh jarang bertahan selama itu.'],
          ['“Ia sibuk sekali.”', 'Orang sibuk bisa membalas nanti. Pesan tertulis menunggu tanpa rewel.'],
          ['“Harusnya kutanyakan kemarin.”', 'Benar, dan besok kalimat ini akan terdengar lebih keras lagi.']) +
        p('Rasa takut kepada satu orang tertentu sering dibangun dari bahan yang tipis: wajahnya serius, ketikannya pendek, ia pernah mengoreksi seseorang di rapat. Bisa jadi ia hanya orang yang sedang berkonsentrasi.') },
      { id: 'tulis', title: 'Balik urutannya', body:
        p('Buka catatan, jangan kolom pesan. Di sana tidak ada tombol kirim yang membuatmu gugup. Tulis masalahnya dulu sampai lengkap, baru tambahkan sapaan di depannya. Biasanya cukup satu kata.') +
        anatomy('Pesan yang siap dikirim', 'Empat potong, tidak ada satu pun yang meminta maaf karena kamu ada.',
          ['Halo, soal halaman jadwal kereta.', 'Penerima langsung tahu ini tentang apa.'],
          ['Jam berangkat tampil sejam lebih cepat, hanya untuk stasiun di Makassar.', 'Gejalanya, dengan pembeda yang sudah kamu temukan.'],
          ['Datanya sudah kucek dan benar, jadi kukira ada di bagian tampilan.', 'Yang sudah dicoba, plus dugaanmu.'],
          ['Zona waktunya diatur di mana, ya? Tidak buru-buru, sore juga boleh.', 'Satu pertanyaan, dan kelonggaran waktu.']) +
        p('Ada kejutan yang kerap muncul di tahap ini. Ketika menulis “hanya untuk stasiun di Makassar”, kamu mungkin mendadak tahu jawabannya, sebab Makassar memang memakai zona waktu yang berbeda. Menuliskan masalah untuk orang lain memaksamu menatanya, dan kadang tatanan itu sudah cukup.') },
      { id: 'menit', title: 'Sepuluh menit, dari kolom kosong sampai terkirim', body:
        story('Mengirimnya', 'Kalau masalahnya terjawab di tengah jalan, kamu tetap untung.',
          { at: 'Menit 0–2', title: 'Pindah ke catatan', text: 'Tutup dulu jendela obrolannya.' },
          { at: 'Menit 2–6', title: 'Tulis gejala dan percobaan', text: 'Apa yang terlihat, apa yang sudah dicek, apa hasilnya.' },
          { at: 'Menit 6–8', title: 'Pilih satu pertanyaan', text: 'Yang jawabannya paling mungkin membuatmu bergerak.' },
          { at: 'Menit 8–9', title: 'Salin dan kirim', text: 'Tanpa membacanya untuk ketujuh kali.', tag: 'tekan', mood: 'up' },
          { at: 'Menit 10', title: 'Berdiri', text: 'Ambil minum. Balasan tidak datang lebih cepat karena ditatap.', mood: 'up' }) },
      { id: 'mengetik', title: 'Tulisan “sedang mengetik” yang hilang timbul', body:
        p('Terkirim. Lalu di bawah namanya muncul “sedang mengetik”, hilang, muncul lagi. Kepalamu mulai mengarang: ia kesal, ia sedang mencari kata yang halus, ia menunjukkan pesanmu kepada orang lain.',
          'Kemungkinan yang lebih membosankan jauh lebih sering benar. Ia mulai menjelaskan, menyadari penjelasannya panjang, lalu memutuskan bahwa datang ke mejamu lebih mudah. Suara kursi yang digeser dari ujung ruangan itu adalah jawabannya.') +
        chat('Yang akhirnya sampai', 'Balasan seperti ini lebih umum daripada yang kamu bayangkan.',
          { who: 'Senior', text: 'Wah, itu. Aku dulu juga lama di situ.' },
          { who: 'Senior', text: 'Kubuka bareng saja ya, lima menit lagi ke mejamu.' },
          { who: 'Kamu', text: 'Siap, layarnya sudah kubuka.', me: true }) },
      { id: 'sunyi', title: 'Kalau tidak ada balasan', body:
        p('Beri waktu yang wajar sesuai kebiasaan timmu, lalu susul dengan satu kalimat: “Kalau sedang penuh, sebaiknya kutanyakan ke siapa, ya?” Kalimat ini memberi jalan keluar bagi orang yang memang sedang tidak bisa.',
          'Kalau balasannya ketus, ambil informasinya dan jangan simpan nadanya. Kalau setiap kali ketus, pindahkan pertanyaanmu ke orang lain atau ke saluran tim, tempat siapa pun bisa menjawab.',
          'Untuk pesan yang sekarang masih tersangkut di kolommu, terapkan satu perubahan saja. Hapus kata “maaf mengganggu”, ganti dengan nama halaman yang bermasalah. Sisanya akan mengalir dari sana.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w51-21-jawaban-di-kepala-bukan-programmer',
    title: 'Banyak Jawaban Tinggal di Kepala yang Tak Pernah Koding',
    excerpt: 'Petugas layanan, penguji, dan admin menyimpan pengetahuan yang tidak ada di repositori. Mengapa begitu, dan bagaimana mengenal mereka sejak awal.',
    tags: ['Kerja tim', 'Produk'],
    lead: 'Kode memberi tahu apa yang dilakukan aplikasi. Untuk tahu apa yang dialami orang ketika memakainya, kamu harus pindah meja.',
    sections: [
      { id: 'prinsip', title: 'Dua macam pengetahuan', body:
        p('Ada pengetahuan yang bisa dibaca di repositori: fungsi mana memanggil fungsi mana, data apa disimpan di mana. Ada pula pengetahuan yang hanya terbentuk karena seseorang berada di tempat kejadian setiap hari.',
          'Petugas layanan hotel tahu bahwa tamu selalu kebingungan di layar pilihan sarapan. Tidak ada baris kode yang menyebut “layar ini membingungkan”. Kodenya berjalan sempurna, dan itulah yang membuatmu tidak curiga.',
          'Prinsipnya: ' + b('pengetahuan menumpuk di tempat akibatnya terasa') + '. Orang yang menerima telepon marah tahu lebih banyak soal kemarahan itu daripada orang yang menulis tombolnya.') },
      { id: 'peta', title: 'Siapa menyimpan apa', body:
        table(['Orangnya', 'Yang ia tahu', 'Pertanyaan pembuka'],
          ['Petugas layanan', 'Keluhan yang berulang dan kata yang dipakai pelanggan', '“Apa yang paling sering ditanyakan?”'],
          ['Penguji', 'Tempat aplikasi biasanya patah', '“Kalau hanya sempat memeriksa satu hal, apa?”'],
          ['Admin', 'Siapa harus dihubungi dan aturan tak tertulis', '“Kalau butuh persetujuan, lewat siapa?”'],
          ['Keuangan', 'Angka mana yang harus cocok, dan kapan', '“Laporan mana yang dipakai tutup buku?”'],
          ['Penjaga di lapangan', 'Cara orang mengakali aplikasi', '“Langkah mana yang biasanya dilewati?”']) +
        p('Pertanyaan pembuka itu sengaja meminta pengalaman. “Apa pendapatmu tentang aplikasi ini?” terlalu luas dan membuat orang bersikap sopan. “Apa yang paling sering ditanyakan?” bisa dijawab langsung dari ingatan pagi tadi.') },
      { id: 'contoh', title: 'Setengah hari atau dua menit', body:
        p('Misalkan di aplikasi hotel tadi ada laporan: beberapa pemesanan masuk dua kali. Kamu membuka kode dan menduga masalah jaringan, dobel klik, atau antrean yang memproses ulang. Setiap dugaan butuh waktu untuk diperiksa.',
          'Kemudian kamu bertanya kepada resepsionis. Ia menjawab tanpa menoleh, “Oh, itu kalau tamunya pesan lewat telepon tapi sudah pesan di HP juga. Biasanya orang tua.” Dua dari tiga dugaanmu gugur, dan muncul dugaan keempat yang tidak akan pernah kamu temukan di kode.') +
        range('Perkiraan waktu mencari sebabnya', 'Angka karangan untuk membandingkan urutan langkah.', 'jam', 8,
          { name: 'Mulai dari kode', from: 3, to: 8, note: 'semua dugaan terbuka' },
          { name: 'Mulai dari resepsionis', from: 1, to: 3, note: 'dugaan sudah menyempit' }) +
        p('Kamu tetap harus memastikannya di data. Pengalaman resepsionis adalah petunjuk yang sangat kuat, dan ia pun bisa keliru soal seberapa sering hal itu terjadi.') },
      { id: 'domain', title: 'Rumah sakit dan perawat jaga', body:
        p('Pola yang sama terlihat di luar dunia perangkat lunak. Dokter baru di sebuah bangsal cepat belajar bahwa perawat jaga malam mengenal keadaan pasien dengan cara yang tidak tertulis di lembar catatan. Mereka duduk di dekatnya selama berjam-jam.',
          'Dokter itu tidak kehilangan wibawa dengan bertanya, “Semalam bagaimana?” Ia mendapat keterangan yang membuat keputusannya lebih baik. Posisi di bagan organisasi dan kedekatan dengan kejadian memang dua hal yang terpisah.') },
      { id: 'kenal', title: 'Kenali mereka sebelum butuh', body:
        p('Berkenalan saat ada masalah besar rasanya terburu-buru. Lebih baik ketika suasana sedang biasa.') +
        ol('Di bulan pertama, minta duduk setengah jam di sebelah petugas layanan. Dengarkan saja.',
          'Tanyakan kepada penguji kesalahan apa yang paling sering ia temukan. Itu daftar hal yang bisa kamu periksa sendiri sebelum mengirim.',
          'Setelah memperbaiki sesuatu dari laporan mereka, kabari. “Yang pemesanan dobel sudah dirilis tadi siang.”') +
        p('Langkah ketiga sering terlewat, padahal paling berpengaruh. Orang yang tahu laporannya ditindaklanjuti akan terus memberi tahu. Orang yang laporannya menghilang tanpa kabar akan berhenti, dan kamu kehilangan sumber terbaikmu tanpa menyadarinya.') },
      { id: 'batas', title: 'Yang perlu dijaga', body:
        p('Hargai waktu mereka. Petugas yang sedang menghadapi antrean tidak bisa ditanyai, jadi cari jam sepinya. Jangan pula menjadikan mereka jalan pintas untuk hal yang sudah tertulis di panduan.',
          'Pengetahuan lapangan juga dibentuk oleh yang tampak. Petugas layanan mendengar pelanggan yang marah dan hampir tidak pernah mendengar yang pergi diam-diam. Cocokkan cerita mereka dengan data sebelum memutuskan sesuatu yang besar.',
          'Dan ketika mereka menyebut solusi, dengarkan masalah di dalamnya. “Tolong tambah peringatan merah” mungkin berarti ada langkah yang sering terlewat. Ia ahli tentang kejadiannya. Merancang perbaikannya bisa kalian lakukan berdua, dan mulai dari satu kursi kosong di sebelah meja layanan.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w51-22-mitos-harus-bisa-sendiri-dulu',
    title: 'Mitos: Harus Bisa Sendiri Dulu, Baru Pantas Bertanya',
    excerpt: 'Mencoba sendiri itu baik sampai titik tertentu. Setelahnya, setiap jam tambahan merugikanmu dan orang yang menunggu. Begini cara menentukan titiknya.',
    tags: ['Meminta bantuan', 'Belajar'],
    lead: 'Hari ketiga. Kamu sudah mencoba sebelas cara, sembilan di antaranya sama dengan urutan berbeda.',
    sections: [
      { id: 'terhormat', title: 'Mitos yang terdengar terhormat', body:
        p('Keyakinan ini punya nenek moyang yang baik. Kemandirian memang dihargai. Kita ingat betul hal yang ditemukan sendiri. Barangkali ada pula yang pernah berkata kepadamu, “Cari dulu di internet,” dengan nada yang membuatmu enggan mencoba lagi.',
          'Maka terbentuklah syarat tak tertulis: bertanya hanya pantas setelah semua cara habis. Masalahnya, kamu tidak pernah tahu kapan semua cara sudah habis. Selalu ada satu lagi, jadi hari yang pantas itu tidak pernah tiba.') },
      { id: 'kurva', title: 'Jam pertama dan jam kedua puluh berbeda isinya', body:
        p('Di awal, mencoba sendiri sangat bernilai. Kamu membaca pesannya, mengenali berkasnya, membuang dugaan yang salah. Setelah beberapa waktu, hasilnya menipis.') +
        dots('Apa yang kamu dapat dari setiap tahap', 'Gambaran rasa. Panjang tiap tahap berbeda untuk setiap orang dan masalah.',
          ['Setengah jam pertama', 5, 'Hampir setiap langkah memberi tahu hal baru.'],
          ['Sampai satu atau dua jam', 3, 'Dugaan mulai menyempit.'],
          ['Setengah hari', 1, 'Cara lama diulang dengan sedikit perubahan.'],
          ['Hari ketiga', 0, 'Kamu hanya mengumpulkan rasa lelah.']) +
        p('Tahap paling bawah masih terasa seperti usaha, sebab badanmu memang capek. Tetapi coba tanyakan: apa yang kuketahui sekarang yang belum kuketahui kemarin sore? Kalau jawabannya kosong, kamu sudah melewati titiknya cukup jauh.') },
      { id: 'biaya', title: 'Siapa saja yang ikut membayar', body:
        receipt('Tiga hari diam untuk satu penjelasan pendek', 'Angkanya contoh. Isi strukmu mungkin berbeda.', 'Jauh lebih mahal daripada sepuluh menit tadi',
          ['Waktumu', 'Tiga hari kerja'], ['Rekan yang menunggu perubahanmu', 'Pekerjaannya tertahan'], ['Rencana tim', 'Disusun ulang mendadak'], ['Kepercayaan dirimu', 'Turun setiap sore'], ['Penjelasan seseorang', 'Sepuluh menit, tetap harus dibayar']) +
        p('Lihat baris terakhir. Bertanya di hari ketiga tidak menghemat waktu siapa pun, karena penjelasannya tetap dibutuhkan. Yang bertambah hanya baris-baris di atasnya.') },
      { id: 'batas', title: 'Beri dirimu batas, lalu bawa buktinya', body:
        p('Tentukan batasnya sebelum mulai, selagi kepalamu masih jernih. Satu jam adalah titik awal yang wajar untuk tugas harian. Tugas yang sedang ditunggu banyak orang butuh batas lebih pendek. Tugas belajar yang santai boleh lebih panjang.',
          'Selama waktu itu, catat setiap percobaan dalam satu baris. Ketika batasnya lewat, catatan itu berubah menjadi pertanyaan.') +
        quote('“Unggah foto KTP gagal hanya untuk berkas di atas 2 MB. Sudah kucoba ganti format, hasilnya sama. Sudah kucek pengaturan di halaman, batasnya 10 MB. Aku curiga ada batas lain di server. Benar begitu?”') +
        p('Pertanyaan seperti ini menunjukkan usahamu dengan sangat jelas. Orang yang membacanya tahu bahwa kamu berpikir, dan ia bisa langsung mulai dari dugaan terakhir. Kekhawatiran “nanti dikira malas” kehilangan pijakannya.') },
      { id: 'benar', title: 'Kapan mitos ini justru tepat', body:
        p('Ada keadaan ketika bertahan lebih lama memang pilihan yang baik:') +
        ul('Kamu sedang sengaja berlatih, dan tidak ada yang menunggu hasilnya.',
          'Setiap percobaan masih memberi keterangan baru, meskipun sudah lewat batas.',
          'Jawabannya ada di pesan error atau panduan yang belum kamu baca sampai habis.',
          'Pertanyaan yang sama sudah dijawab kemarin, dan kamu punya catatannya.') +
        p('Dua yang terakhir penting untuk menjaga hubungan baik. Bertanya tanpa membaca pesan di layar membuat orang mengerjakan bagianmu. Batas waktu tidak dimaksudkan untuk menghapus usaha. Ia memastikan usahamu punya ujung.',
          'Ada juga arah sebaliknya: masalah yang tidak boleh ditunggu satu jam pun. Kalau kamu tidak sengaja menghapus data atau melihat kunci akses tersebar, beri tahu orang sekarang juga.') },
      { id: 'ganti', title: 'Kalimat baru untuk kepalamu', body:
        p('Ganti “aku harus bisa sendiri dulu” menjadi “aku mencoba sampai jam sebelas, lalu bertanya”. Kalimat kedua punya jam di dalamnya, sehingga kamu tidak perlu memutuskan ulang setiap sepuluh menit apakah sudah pantas.',
          'Pasang pengingat di HP supaya batasnya tidak bergeser diam-diam. Ketika ia berbunyi dan kamu berkata “sebentar lagi, tinggal sedikit”, boleh, asalkan kamu bisa menyebut apa yang tinggal sedikit itu.',
          'Kemandirian yang dicari tempat kerja sebenarnya cukup sederhana. Kamu tahu apa yang bisa kamu tangani, kamu tahu kapan tidak, dan orang lain tidak perlu menebak sedang berada di mana kamu di antara keduanya.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w51-23-pesan-terima-kasih-tiga-bagian',
    title: 'Pesan Terima Kasih Tiga Bagian, Selesai Dua Menit',
    excerpt: 'Apa yang ia lakukan, apa yang berubah bagimu, lalu terima kasih. Dilengkapi contoh sebelum dan sesudah, cara memilih penerimanya, dan hal yang dihindari.',
    tags: ['Kerja tim', 'Komunikasi'],
    lead: '“Makasih ya kemarin” membuat penerimanya tersenyum, lalu mengingat-ingat: kemarin yang mana?',
    sections: [
      { id: 'kenapa', title: 'Kenapa kejadiannya perlu disebut', body:
        p('Orang yang menolongmu jarang tahu apa yang terjadi sesudahnya. Ia menunjukkan sesuatu, kembali ke mejanya, dan ceritanya terputus di situ. Ucapan yang umum menghargai niatnya. Ucapan yang menyebut kejadian menyambung cerita itu sampai akhir.',
          'Ada manfaat praktisnya pula. Dari pesanmu ia tahu bahwa menunjukkan langsung di layar ternyata lebih menolong daripada mengirim tautan panjang. Orang berikutnya yang bertanya kepadanya akan mendapat penjelasan yang lebih baik.') },
      { id: 'pilih', title: 'Langkah 1: pilih satu orang', body:
        p('Ingat sebulan terakhir, lalu cari satu orang yang memenuhi salah satu petunjuk ini:') +
        ul('Ia menjelaskan sesuatu yang masih kamu pakai sampai hari ini.',
          'Ia memberitahumu kesalahan secara pribadi, sebelum orang lain melihatnya.',
          'Ia mengerjakan hal yang tidak terlihat, seperti membuka akses atau menulis panduan.',
          'Ia bertanya “kamu tidak apa-apa?” pada hari yang berat.') +
        p('Utamakan yang jarang menerima ucapan. Penulis panduan pemasangan mungkin tidak pernah mendengar bahwa tulisannya menyelamatkan hari pertama seseorang. Petugas yang membuka akses biasanya hanya dihubungi lagi ketika ada yang rusak.') },
      { id: 'isi', title: 'Langkah 2: isi tiga bagiannya', body:
        p('Contoh kita: seorang penguji di tim aplikasi donasi menunjukkan cara membaca log dari bawah ke atas. Isi satu per satu.') +
        table(['Bagian', 'Pertanyaan', 'Isinya'],
          ['1. Yang dilakukan', 'Apa persisnya?', 'Menunjukkan cara membaca log dari bawah'],
          ['2. Yang berubah', 'Apa bedanya bagimu?', 'Hari ini menemukan sebab donasi gagal sendiri'],
          ['3. Terima kasih', 'Cukup diucapkan', 'Terima kasih, ya']) +
        quote('“Kemarin kamu menunjukkan cara membaca log dari bawah. Hari ini aku menemukan sendiri kenapa donasi lewat dompet digital gagal. Terima kasih, ya.”') +
        p('Bagian kedua yang paling sulit ditulis dan paling berharga. Kalau kamu kesulitan mengisinya, tanyakan: apa yang bisa kulakukan sekarang dan bulan lalu belum bisa? Perubahannya boleh sangat kecil. “Aku jadi berani membuka log” sudah cukup.') },
      { id: 'banding', title: 'Langkah 3: buang yang berlebihan', body:
        vs('Dari umum ke tertentu', 'Sebelum', 'Sesudah',
          ['Makasih banyak atas semua bantuannya!', 'Terima kasih sudah mengecek alur refund bersamaku Selasa lalu.'],
          ['Kamu jago banget, aku tidak ada apa-apanya.', 'Caramu mencoba satu dugaan sekaligus sekarang kutiru.'],
          ['Maaf ya sudah merepotkan terus.', 'Setelah kamu jelaskan, aku bisa meneruskannya sendiri.']) +
        p('Baris kedua dan ketiga di kolom kiri punya masalah yang sama. Keduanya mengajak penerima menenangkanmu, padahal pesan ini seharusnya tentang dirinya. Lepaskan perbandingan dan permintaan maafnya, dan pesannya terasa lebih ringan untuk dibaca.') },
      { id: 'kirim', title: 'Langkah 4: pilih tempat mengirimnya', body:
        p('Pesan pribadi hampir selalu aman. Mengucapkannya di grup bisa membantu orang yang kerjanya jarang terlihat, apalagi kalau atasannya ikut membaca. Tetapi tidak semua orang nyaman disorot, jadi untuk orang yang pemalu, pilih yang pribadi.',
          'Kirim saat teringat. Menunggu momen yang pas biasanya berakhir dengan tidak terkirim. Kalau kejadiannya sudah berbulan-bulan lalu, tetap kirim. “Mungkin kamu sudah lupa, tetapi...” adalah pembuka yang menyenangkan untuk diterima.',
          'Jangan menempelkan permintaan di ujungnya. “Terima kasih, oh ya, sekalian bisa cek ini?” mengubah seluruh pesan menjadi pengantar tugas. Kirim permintaannya lain waktu.') },
      { id: 'cek', title: 'Periksa, lalu tekan kirim', body:
        checks('Dua menit yang sudah kamu siapkan',
          'Aku menyebut satu tindakan, bukan pujian umum tentang orangnya.',
          'Aku menyebut satu hal yang berubah sesudahnya.',
          'Tidak ada permintaan yang terselip.',
          'Panjangnya tidak lebih dari tiga atau empat kalimat.',
          'Isinya jujur. Kalau belum ada yang berubah, aku menunggu sampai ada.') +
        p('Baris terakhir menjaga supaya kebiasaan ini tidak berubah menjadi basa-basi. Ucapan yang dikirim karena jadwal akan terasa seperti jadwal. Satu pesan yang tulus setiap beberapa pekan lebih berarti daripada tujuh yang seragam.',
          'Mungkin balasannya hanya emoji. Tidak masalah. Banyak orang menyimpan pesan semacam ini lebih lama daripada yang mereka akui.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w51-24-penjelasan-yang-masih-kamu-ingat',
    title: 'Penjelasan Siapa yang Masih Kamu Ingat Sampai Hari Ini?',
    excerpt: 'Ingat satu orang yang menjelaskan tanpa membuatmu merasa kecil. Tinjau apa yang ia lakukan, lalu temukan bagian mana yang bisa kamu tiru untuk orang lain.',
    tags: ['Refleksi', 'Mentoring'],
    lead: 'Isinya mungkin sudah kabur, tetapi kamu masih ingat ia tidak menghela napas ketika kamu bertanya untuk kedua kalinya.',
    sections: [
      { id: 'ingat', title: 'Kembalikan adegannya', body:
        p('Pilih satu orang. Boleh rekan kerja, guru, kakak, atau petugas bank yang menjelaskan formulir dengan sabar. Yang penting, kamu datang dengan bingung dan pulang dengan lebih tenang.',
          'Sekarang bangun lagi adegannya, pelan-pelan. Di mana kalian duduk? Siapa yang memegang alatnya? Apa kalimat pertamanya? Kalau detailnya tidak lengkap, biarkan kosong. Yang bertahan di ingatanmu biasanya bagian yang paling bekerja.') },
      { id: 'gerakan', title: 'Bedah apa yang ia lakukan', body:
        p('“Orangnya sabar” terlalu umum untuk dipelajari. Kesabaran terlihat lewat tindakan. Centang yang ia lakukan waktu itu:') +
        checks('Gerakan kecil orang yang menolong',
          'Ia bertanya dulu apa yang sudah kumengerti.',
          'Ia membiarkanku mencoba dengan tanganku sendiri.',
          'Ia mengaku pernah bingung di tempat yang sama.',
          'Ia memakai contoh dari hal yang sudah kukenal.',
          'Ia diam beberapa saat ketika aku sedang berpikir.',
          'Ia mengulang dengan cara lain, tanpa menaikkan suara.') +
        p('Lihat mana yang tercentang. Mungkin hanya dua. Dua gerakan itulah yang membuatmu mengingatnya sampai bertahun-tahun, dan keduanya bisa dipelajari oleh siapa pun, termasuk orang yang merasa dirinya tidak sabaran.') },
      { id: 'arti', title: 'Yang terbaca dari centangmu', body:
        table(['Yang paling terasa', 'Kemungkinan kebutuhanmu saat belajar'],
          ['Ia bertanya dulu', 'Kamu mudah tersesat kalau penjelasannya mulai terlalu jauh'],
          ['Tanganmu yang mencoba', 'Kamu baru paham sesudah melakukan'],
          ['Ia mengaku pernah bingung', 'Rasa aman dulu, isi kemudian'],
          ['Contoh yang akrab', 'Kamu belajar lewat perbandingan'],
          ['Ia memberi jeda', 'Kamu butuh waktu sebelum menjawab']) +
        p('Pengetahuan ini bisa langsung dipakai. Lain kali seseorang menjelaskan terlalu cepat, kamu tahu apa yang harus diminta: “Boleh aku yang pegang tetikusnya?” atau “Sebentar, kuulangi dulu.” Kebanyakan orang senang diberi tahu, sebab mereka memang ingin penjelasannya sampai.') },
      { id: 'cermin', title: 'Sekarang putar cerminnya', body:
        p('Ingat terakhir kali seseorang bertanya kepadamu. Di kotak mana kamu berada?') +
        quad('Saat giliranmu menjelaskan', 'Tidak ada kotak yang menetap. Hari yang sibuk bisa memindahkan siapa pun.',
          ['Terburu-buru', 'Memberi waktu'], ['Ia yang mencoba', 'Kamu yang mengerjakan'],
          [['Disuruh coba sendiri', 'Ia mencoba, tetapi kamu sudah pergi.'], ['Ditemani', 'Ia mencoba, kamu ada di dekatnya.'],
           ['Diambil alih', 'Masalahnya selesai, ia tidak belajar.'], ['Pertunjukan', 'Penjelasannya lengkap, tangannya menganggur.']], 1) +
        p('Mengambil alih adalah jebakan yang paling halus. Kamu merasa menolong karena masalahnya hilang dalam semenit. Ia mengucapkan terima kasih, lalu kembali pekan berikutnya dengan masalah serupa.',
          'Kalau sedang benar-benar sibuk, jujur lebih baik daripada setengah hadir. “Aku baru bisa jam tiga. Sementara itu coba lihat bagian ini” memberi kepastian sekaligus titik mulai.') },
      { id: 'tidakada', title: 'Kalau tidak ada yang terlintas', body:
        p('Sebagian orang membaca pertanyaan ini dan merasa agak perih, karena jalannya memang ditempuh sendirian. Kalau itu kamu, dua hal bisa diperhatikan.',
          'Yang pertama, cari penolong yang tidak hadir langsung: penulis jawaban di forum, pembuat video yang kamu tonton tengah malam, orang yang menulis panduan dengan rapi. Yang kedua, tuliskan penjelasan seperti apa yang kamu harapkan waktu itu. Keinginan tersebut adalah bekal yang bagus, sebab kamu tahu persis rasanya tidak mendapatkannya.') },
      { id: 'langkah', title: 'Tutup dengan satu tindakan', body:
        ol(b('Kalau orangnya masih bisa dihubungi,') + ' sapa hari ini. Sebut satu hal yang ia jelaskan dan kamu masih ingat. Tidak perlu panjang.',
          b('Kalau sudah tidak bisa,') + ' pakai gerakannya untuk satu orang pekan depan. Pilih satu saja, misalnya bertanya dulu sebelum menjelaskan.',
          b('Kalau kamu yang sedang butuh ditolong,') + ' katakan kepada seseorang cara belajar yang cocok untukmu.') +
        p('Sesudahnya, perhatikan wajah orang yang kamu temani. Kalau ia berkata “oh” dengan nada panjang, mungkin bertahun-tahun lagi ada orang yang duduk mengingat adegan ini, dan orang di dalamnya adalah kamu.') },
    ],
  },
];
