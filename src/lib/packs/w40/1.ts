import { p, ul, ol, b, table, vs, story, chat, checks, dots, anatomy, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w40-01-rapat-mulus-tiga-gambar',
    title: 'Rapat Sembilan Menit yang Menghasilkan Tiga Gambar',
    excerpt: 'Satu kata diucapkan, semua mengangguk, lalu setiap orang pulang membawa bayangannya sendiri. Begini kesepakatan bisa kosong tanpa ada yang berbohong.',
    tags: ['Komunikasi tim', 'Kesepakatan'],
    lead: 'Rapat yang paling enak kadang meninggalkan masalah paling awet. Semua orang setuju, tidak ada yang berdebat, dan justru karena itu tidak ada yang tahu bahwa mereka menyetujui hal yang berbeda.',
    sections: [
      { id: 'kartu', title: 'Satu kartu, satu kata', body:
        p('Tim kecilmu membuat aplikasi pemesanan lapangan futsal. Pagi itu kamu menunjuk kartu “tombol batal pesan” di papan tugas dan berkata, “Ini selesai.” Penguji mengangguk. Orang produk mengangguk. Kartu bergeser ke kolom paling kanan, lalu semua kembali bekerja.',
          'Kata “selesai” dalam kepalamu berarti kodenya sudah ditulis dan digabungkan. Kalimatmu benar. Penguji mendengarnya sebagai kabar bahwa giliran kerjanya sudah dekat, jadi ia berencana menyusun daftar uji besok. Orang produk mendengar bahwa penyewa sudah bisa membatalkan pesanan, jadi siangnya ia menelepon pengelola lapangan.',
          'Sore harinya, selembar pengumuman tertempel di loket: pembatalan lewat aplikasi, tidak lagi lewat telepon. Malamnya ada penyewa yang mencari tombol itu di setiap halaman dan tidak menemukannya.') +
        table(['Yang mendengar', 'Gambar di kepala', 'Tindakan setelah rapat'],
          ['Kamu', 'Kode sudah digabungkan', 'Mengambil kartu berikutnya'],
          ['Penguji', 'Sebentar lagi giliranku', 'Menyusun daftar uji untuk besok'],
          ['Orang produk', 'Penyewa sudah bisa memakainya', 'Menelepon pengelola lapangan']) +
        p('Bacalah kolom terakhir sekali lagi. Ketiga tindakan itu masuk akal kalau gambar di sebelah kirinya benar. Tidak ada yang ceroboh, dan tidak ada yang bisa kamu tunjuk sebagai pelakunya.') },
      { id: 'kenapa', title: 'Mengapa tidak ada yang curiga', body:
        p('Salah paham biasanya kita bayangkan sebagai sesuatu yang berisik: dahi berkerut, pertanyaan balik, suara meninggi. Salah paham jenis ini sunyi. Setiap orang menerima kata yang ia kenal, mengisinya dengan arti yang ia pakai setiap hari, lalu merasa paham sepenuhnya.',
          'Rasa paham itulah masalahnya. Orang bertanya ketika ia merasa ada yang kurang. Di sini tidak ada yang merasa kurang, karena bagian yang kosong sudah diisi otomatis sebelum sempat terasa kosong.',
          'Suasana rapat ikut membantu. Kabar baik jarang diperiksa. Kalau kamu berkata “ini macet”, tiga orang akan bertanya macet di mana. Kalau kamu berkata “ini selesai”, semua lega dan ingin segera lanjut ke kartu berikutnya.') },
      { id: 'kata', title: 'Kata yang paling rawan', body:
        p('Ada kata yang sulit disalahartikan: “dua belas kotak”, “hari Selasa”, “gerbang utara”. Ada juga kata yang terdengar jelas dan ternyata menerima isi apa pun. Ciri umumnya, kata itu berupa penilaian. Ia menyimpulkan suatu keadaan tanpa menyebut keadaannya.') +
        dots('Seberapa bebas kata ini diisi sendiri', 'Perbandingan kasar untuk melatih telinga. Makin banyak titik, makin perlu ditanya.',
          ['Selesai', 5, 'Ditulis, diuji, atau dipakai orang?'],
          ['Aman', 5, 'Aman dari apa, dan menurut siapa?'],
          ['Segera', 4, 'Sejam lagi atau sebelum akhir bulan?'],
          ['Besok', 2, 'Pagi atau menjelang tengah malam?'],
          ['Selasa jam 10', 1, 'Tinggal memastikan tanggalnya.']) +
        p('Kamu tidak perlu menghapus kata-kata itu dari percakapan. Kata umum membuat obrolan ringan dan cepat. Yang perlu berubah hanyalah kewaspadaanmu ketika kata itu dipakai untuk memindahkan pekerjaan dari satu orang ke orang lain.') },
      { id: 'harga', title: 'Siapa yang membayar selisihnya', body:
        p('Perhatikan siapa yang berdiri paling dekat dengan akibatnya. Di dalam tim, perbedaan gambar ini cuma selisih jadwal. Bagi pengelola lapangan, selisih itu berupa pengumuman yang harus dicabut di depan pelanggan. Bagi penyewa, bentuknya sepuluh menit mencari tombol yang belum ada.',
          'Polanya cukup umum. Makin jauh sebuah kabar berjalan, makin sedikit orang yang bisa mengoreksinya. Di ruang rapat, satu pertanyaan cukup untuk membetulkannya. Setelah kabar itu menjadi kertas di loket, pembetulannya butuh telepon, permintaan maaf, dan kepercayaan yang sedikit berkurang.') },
      { id: 'pekerjaan', title: 'Arti kata mengikuti pekerjaan orangnya', body:
        p('Kalau gambarnya berbeda-beda, dari mana asalnya? Biasanya dari apa yang dikerjakan orang itu sepanjang hari. Kamu hidup di antara kode, jadi akhir dari pekerjaanmu adalah kode yang masuk. Penguji hidup di antara kemungkinan gagal, jadi pekerjaan baru berakhir ketika kemungkinan itu sudah diperiksa. Orang produk hidup di antara telepon pelanggan, jadi pekerjaan berakhir ketika teleponnya berhenti berdering.',
          'Ketiga ujung itu sama-sama sah. Karena itu perdebatan tentang siapa yang memakai kata “selesai” dengan benar tidak akan membawa kalian ke mana-mana. Yang perlu diketahui hanyalah ujung mana yang sedang dibicarakan pagi itu.',
          'Ini juga menjelaskan mengapa tim yang anggotanya berasal dari bidang berbeda lebih sering tersandung. Tiga pengembang di satu meja mungkin tidak pernah punya masalah dengan kata itu. Begitu ada satu orang yang bekerja dengan pelanggan, kata yang sama tiba-tiba punya pintu keluar baru.') },
      { id: 'mulai', title: 'Yang bisa kamu ubah di rapat berikutnya', body:
        p('Perubahan pertamanya kecil sekali: ketika sebuah kesepakatan tercapai terlalu mulus, lihat kembali kata yang dipakai. Tanyakan dalam hati, “Kalau tiga orang di sini kuminta menggambar maksudnya, apakah gambarnya sama?”',
          'Kalau kamu ragu, sebutkan gambarmu lebih dulu. “Maksudku, kodenya sudah digabungkan. Penyewa belum bisa memakainya.” Dua kalimat itu memberi kesempatan kepada orang lain untuk berkata bahwa gambarnya berbeda, selagi semua orang masih duduk di ruangan yang sama.',
          'Tidak semua kata perlu diperlakukan begini. Untuk obrolan harian yang akibatnya mudah dibetulkan, anggukan sudah cukup. Simpan perhatianmu untuk kabar yang akan dibawa seseorang ke luar ruangan. Di situlah tiga gambar yang berbeda akan bertemu dengan kenyataan yang cuma satu.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w40-02-pengumuman-mendahului-fiturnya',
    title: 'Pengumumannya Sudah Ditempel, Fiturnya Belum Ada',
    excerpt: 'Pagi kamu bilang pekerjaanmu selesai. Malam harinya orang mencari fitur yang belum terpasang. Panduan mengenali saat itu dan sepuluh menit pertamanya.',
    tags: ['Komunikasi tim', 'Rilis'],
    lead: 'Kamu sedang makan malam dengan tenang. Pekerjaan hari ini beres, dan kamu sudah melaporkannya tadi pagi. Lalu ponselmu bergetar, dan ada foto selembar pengumuman yang menyebut fiturmu.',
    sections: [
      { id: 'foto', title: 'Foto yang membuatmu berhenti mengunyah', body:
        p('Misalkan pekerjaanmu adalah pendaftaran antrean lewat ponsel untuk sebuah klinik. Foto itu memperlihatkan kertas di meja depan: “Mulai hari ini ambil nomor antrean lewat aplikasi.” Di bawahnya ada pesan dari petugas, menanyakan mengapa menunya tidak muncul.') +
        story('Satu hari, dua cerita', 'Setiap langkah wajar menurut orang yang melakukannya.',
          { at: '09.00', title: 'Kamu melapor “selesai”', text: 'Kodenya memang sudah digabungkan.', mood: 'up' },
          { at: '13.00', title: 'Kabar diteruskan', text: 'Rekanmu memberi tahu pihak klinik bahwa fiturnya siap.' },
          { at: '16.00', title: 'Kertas ditempel', text: 'Petugas berhenti menyiapkan nomor antrean manual.', tag: 'titik tanpa kembali', mood: 'down' },
          { at: '19.00', title: 'Pasien bertanya', text: 'Menu yang dijanjikan tidak ada di ponsel siapa pun.', mood: 'down' }) +
        p('Rasanya aneh karena kamu tidak merasa bersalah, dan memang tidak berbohong. Justru rasa tidak bersalah itu yang bisa membuatmu salah langkah pada menit-menit berikutnya.') },
      { id: 'terjadi', title: 'Yang sebenarnya sedang terjadi', body:
        p('Laporanmu tadi pagi berjalan melewati tiga orang. Di setiap perpindahan, kabarnya menjadi sedikit lebih pasti dan sedikit lebih pendek. “Kodenya sudah masuk” menjadi “sudah selesai”, lalu “sudah bisa dipakai”, lalu tulisan tebal di selembar kertas.',
          'Jadi ada dua masalah yang perlu dipisahkan. Yang pertama mendesak: orang di meja depan sedang menghadapi pasien tanpa alat kerja lama maupun baru. Yang kedua bisa menunggu: mengapa kata “selesai” dibaca berbeda. Kalau keduanya kamu campur malam ini, kamu akan sibuk menjelaskan kata sementara antreannya memanjang.') +
        p('Memisahkan keduanya juga melindungi rekanmu. Malam ini ia sama kagetnya denganmu, dan mungkin lebih malu karena namanya yang dikenal pihak klinik. Orang yang merasa ditemani akan lebih cepat bertindak daripada orang yang merasa sedang diperiksa.') },
      { id: 'tanda', title: 'Tanda yang sebenarnya muncul lebih awal', body:
        p('Kejadian seperti ini jarang datang tanpa isyarat. Kalau kamu mengingat kembali siangnya, mungkin ada salah satu dari ini:') +
        ul('Ada yang membalas laporanmu dengan “asyik, akhirnya!”, reaksi yang terlalu gembira untuk kode yang baru digabungkan.',
          'Rekanmu bertanya, “Berarti sudah bisa dikabari ya?” dan kamu menjawab sambil mengerjakan hal lain.',
          'Seseorang meminta tangkapan layar yang “rapi”. Gambar rapi biasanya akan dibawa ke luar tim.',
          'Penguji belum bertanya apa-apa, padahal menurutmu pekerjaannya sudah lewat gilirannya.') +
        p('Isyarat pertama paling mudah dilewatkan karena menyenangkan. Kalau reaksi orang lebih besar daripada kabarnya, tanyakan apa yang ia bayangkan.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Tahan dulu penjelasan tentang tahap pengerjaan. Kerjakan dengan urutan ini.') +
        ol(`${b('Beri kepastian yang benar.')} “Menunya belum tersedia malam ini. Tolong pakai nomor manual dulu.” Petugas butuh kalimat yang bisa langsung dijalankan.`,
          `${b('Hentikan penyebarannya.')} Tanyakan di mana saja pengumuman itu muncul: kertas, grup, media sosial. Minta diturunkan atau diberi keterangan.`,
          `${b('Tutup lubangnya.')} Kalau sudah ada orang yang datang karena pengumuman itu, bagaimana mereka dilayani malam ini?`,
          `${b('Janjikan waktu kabar berikutnya.')} Sebut jam untuk memberi kabar, dan jangan menebak tanggal fiturnya.`) +
        chat('Balasan yang menolong', 'Pendek, bisa dijalankan, dan belum menjanjikan tanggal.',
          { who: 'Rekan produk', text: 'Menunya di mana? Klinik sudah umumkan.' },
          { who: 'Kamu', text: 'Belum tersedia untuk pasien. Tolong minta klinik pakai nomor manual malam ini dan cabut kertasnya dulu.', me: true },
          { who: 'Kamu', text: 'Besok jam 10 aku kabari urutan sisanya. Laporanku tadi pagi memang kurang jelas.', me: true }) },
      { id: 'jangan', title: 'Tiga balasan yang memperburuk keadaan', body:
        p('Ada jawaban yang terasa wajar saat jempolmu sudah di atas papan ketik, tetapi membuat malamnya lebih panjang.') +
        ul('“Kan belum dirilis.” Benar, dan tidak menolong petugas yang sedang dikelilingi pasien. Ia sudah tahu menunya tidak ada.',
          '“Siapa yang suruh diumumkan?” Pertanyaan ini mengubah rekanmu dari orang yang bisa mencabut pengumuman menjadi orang yang harus membela diri.',
          '“Sebentar, kucoba rilis sekarang.” Kalimat ini membuat klinik menunggu, padahal mereka seharusnya langsung kembali ke nomor manual.') +
        p('Kalau salah satunya sudah terkirim, tidak apa-apa. Susul dengan kalimat yang bisa dijalankan. Orang yang sedang panik akan mengikuti petunjuk terakhir yang jelas, dan segera melupakan kalimat yang kurang enak sebelumnya.',
          'Kalau kamu sedang jauh dari laptop, itu pun tidak masalah. Semua langkah tadi bisa dikerjakan dari ponsel karena isinya kabar, dan tidak ada satu pun yang membutuhkan kode.') },
      { id: 'besok', title: 'Besok pagi, setelah tenang', body:
        p('Baru besoknya kamu membahas masalah kedua. Cukup satu pertanyaan kepada rekanmu: “Waktu aku bilang selesai kemarin, apa yang kamu bayangkan?” Dengarkan jawabannya tanpa membetulkan. Kamu akan mendapat bahan yang lebih berguna daripada permintaan maaf dari pihak mana pun.',
          'Godaan terbesar malam ini adalah merilis fiturnya buru-buru supaya pengumumannya menjadi benar. Hati-hati. Fitur yang belum diuji dan dipasang pukul sembilan malam bisa menukar satu kertas yang salah dengan antrean yang kacau. Mencabut selembar kertas hampir selalu lebih murah.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w40-03-anggukan-tanpa-isi',
    title: 'Anggukan Tidak Pernah Membawa Isi',
    excerpt: 'Anggukan menandakan orang tidak keberatan dengan yang ia bayangkan. Apa yang ia bayangkan tetap gelap. Konsep kecil yang mengubah cara membaca rapat.',
    tags: ['Komunikasi tim', 'Rapat'],
    lead: 'Coba perhatikan apa yang sebenarnya kamu terima ketika seseorang mengangguk. Kamu mendapat izin untuk lanjut. Kamu belum mendapat informasi apa pun tentang isi kepalanya.',
    sections: [
      { id: 'prinsip', title: 'Dua hal yang sering tertukar', body:
        p('Ada persetujuan, dan ada kesamaan bayangan. Keduanya sering datang bersamaan sehingga terasa seperti satu benda. Padahal orang bisa sangat setuju dengan sesuatu yang tidak kamu maksud.',
          `Rumusan sederhananya: ${b('anggukan memberi tahu bahwa seseorang nyaman dengan gambarnya sendiri.')} Ia tidak memberi tahu apa gambarnya, dan tidak memberi tahu apakah gambar itu mirip dengan milikmu.`,
          'Contoh yang mudah ada di tukang cukur. Kamu berkata “rapikan saja, jangan terlalu pendek”. Tukang cukur mengangguk dengan yakin. Baginya, dua sentimeter termasuk tidak terlalu pendek. Keyakinan di wajahnya tulus. Yang belum pernah dibandingkan adalah ukuran di kepala masing-masing.') },
      { id: 'umum', title: 'Makin umum katanya, makin mudah disetujui', body:
        p('Ada hubungan terbalik yang patut diingat. Pernyataan yang rinci memberi banyak tempat untuk tidak setuju. Pernyataan yang umum hampir tidak memberi tempat sama sekali.') +
        vs('Kalimat yang mudah dan sulit ditolak', 'Umum', 'Rinci',
          ['“Laporannya kita buat sederhana.”', '“Laporannya satu halaman, tanpa grafik.”'],
          ['“Barangnya dikirim segera.”', '“Barangnya keluar gudang sebelum jam 3.”'],
          ['“Datanya aman.”', '“Datanya disalin tiap malam ke tempat lain.”']) +
        p('Kalimat kanan mengundang bantahan. “Tanpa grafik? Kepala sekolah minta grafik.” Bantahan itulah yang kamu perlukan. Kalimat kiri melaju mulus karena setiap orang mengisi kekosongannya dengan hal yang ia suka.',
          'Akibatnya agak mengejutkan. Kesepakatan yang tercapai terlalu cepat bisa berarti dua hal: masalahnya memang mudah, atau katanya terlalu lebar untuk ditolak. Dari luar, keduanya tampak sama.') },
      { id: 'mengapa', title: 'Mengapa kekosongan itu tidak terasa', body:
        p('Saat mendengar kata yang dikenal, kita jarang berhenti untuk memilih artinya. Arti yang paling sering kita pakai langsung muncul, lengkap dengan gambarnya. Prosesnya cepat dan hampir selalu menolong. Tanpa itu, percakapan sehari-hari akan melelahkan.',
          'Harga dari kecepatan itu adalah kita tidak merasakan adanya pilihan. Seorang petugas gudang yang mendengar “barang siap” melihat kardus yang sudah dilakban. Petugas kasir melihat barang yang sudah punya harga di sistem. Tidak satu pun merasa sedang menafsirkan. Keduanya merasa sedang mendengar.',
          'Karena itu, “kalau tidak jelas, tanya saja” adalah aturan yang lemah. Orang hanya bertanya ketika merasa tidak jelas, sedangkan di sini semuanya terasa jelas.') },
      { id: 'pakai', title: 'Cara memakai konsep ini', body:
        p('Kamu tidak perlu mencurigai setiap anggukan. Perlakukan ia sebagai tanda boleh lanjut, lalu cari isinya lewat jalan lain. Tiga sumber ini jauh lebih banyak berisi:') +
        ul(`${b('Tindakan pertama.')} Apa yang akan orang itu lakukan setelah ruangan bubar? Tindakan memperlihatkan gambar di baliknya.`,
          `${b('Kalimat balik.')} Bagaimana ia menceritakan keputusan ini kepada orang yang tidak hadir?`,
          `${b('Keberatan kecil.')} “Setuju, asal…” sangat berharga. Kata “asal” memperlihatkan batas yang ada di kepalanya.`) +
        p('Bandingkan dengan dokter yang meresepkan obat. “Paham, ya?” dijawab dengan anggukan. “Nanti di rumah, obat yang ini Bapak minum kapan?” dijawab dengan isi. Orangnya sama, tingkat pemahamannya sama, tetapi hanya pertanyaan kedua yang memperlihatkannya.') +
        p('Kalau waktunya hanya cukup untuk satu, pilih tindakan pertama. Pertanyaannya mudah diucapkan tanpa terdengar menguji: “Habis ini kamu mulai dari mana?” Jawabannya sering memperlihatkan dalam lima detik apa yang tidak terlihat selama setengah jam pembahasan.') },
      { id: 'dapur', title: 'Hal yang sama di dapur katering', body:
        p('Supaya terlihat bahwa ini tidak khusus dunia aplikasi, pindahkan ke dapur katering. Kepala dapur berkata, “Nasinya sudah siap.” Orang yang menata kotak mengangguk, begitu pula sopir. Bagi kepala dapur, siap berarti sudah matang. Bagi penata kotak, siap berarti sudah cukup dingin untuk ditutup. Bagi sopir, siap berarti kotaknya tinggal diangkat ke mobil.',
          'Sopir menyalakan mesin, lalu menunggu empat puluh menit. Ia kesal, dan kekesalannya mudah dimengerti. Tidak seorang pun memberi informasi yang salah kepadanya.',
          'Kejadian itu tidak akan selesai dengan meminta sopir mendengarkan lebih baik. Kepala dapur cukup menambah satu keterangan: “Nasinya matang, setengah jam lagi bisa ditutup.” Penata kotak dan sopir sekarang bisa menghitung giliran masing-masing tanpa perlu bertanya.') },
      { id: 'batas', title: 'Kapan anggukan sudah cukup', body:
        p('Konsep ini punya batas yang wajar. Dua orang yang sudah lama bekerja berdampingan sering berbagi gambar yang sama karena puluhan kejadian sudah menyamakannya. Bagi mereka, anggukan benar-benar membawa isi, sebab isinya sudah dipindahkan jauh sebelum hari itu.',
          'Anggukan juga cukup untuk hal yang mudah dibetulkan. Kalau salah paham soal menu makan siang, kamu tinggal memesan lagi.',
          'Yang perlu diwaspadai adalah gabungan dari kata yang lebar, orang yang pekerjaannya berbeda, dan akibat yang sulit ditarik. Begitu ketiganya bertemu, anggukan paling mantap pun baru menjadi awal pembicaraan. Teruskan dengan satu pertanyaan yang meminta isi.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w40-04-rapat-singkat-berarti-paham',
    title: 'Mitos: Rapatnya Singkat, Berarti Semua Paham',
    excerpt: 'Rapat pendek terasa seperti bukti tim yang kompak. Kadang memang begitu. Kadang pendeknya karena perbedaan yang ada belum sempat terlihat siapa pun.',
    tags: ['Rapat', 'Komunikasi tim'],
    lead: '“Tadi cuma sepuluh menit, semua langsung setuju.” Kalimat itu biasanya diucapkan dengan bangga, dan kebanggaannya beralasan. Hanya saja, jam dinding mengukur lamanya rapat. Ia tidak mengukur apa yang dipahami.',
    sections: [
      { id: 'benar', title: 'Mengapa mitos ini terasa benar', body:
        p('Kita semua pernah terjebak di rapat yang berputar-putar. Topiknya bisa dijawab lewat pesan, tetapi sudah satu jam berlalu dan belum ada keputusan. Setelah pengalaman seperti itu, rapat pendek terasa seperti kemajuan, dan sering kali memang kemajuan.',
          'Dari sana muncul lompatan kecil. Rapat yang buruk biasanya panjang dan penuh kebingungan, maka rapat yang pendek dianggap bebas dari kebingungan. Logika itu melewatkan satu kemungkinan: kebingungannya ada, tetapi belum ada yang menyadarinya.') },
      { id: 'dua', title: 'Dua sebab yang menghasilkan jam yang sama', body:
        p('Bayangkan panitia sekolah membahas pembagian rapor digital. Seseorang berkata, “Orang tua bisa melihat rapor mulai Jumat.” Semua setuju. Selesai dalam delapan menit.') +
        vs('Delapan menit yang sama', 'Karena sepaham', 'Karena belum tahu berbeda',
          ['Wali kelas tahu nilai harus masuk hari Rabu', 'Wali kelas mengira batasnya Jumat sore'],
          ['Admin tahu akun orang tua sudah aktif', 'Admin mengira akun dibuat setelah pembagian'],
          ['Semua membayangkan jam 8 pagi', 'Ada yang membayangkan jam pulang sekolah']) +
        p('Orang yang duduk di dalam ruangan tidak bisa membedakan kedua kolom itu. Rasa leganya sama, senyumnya sama, catatan rapatnya pun sama: “rapor dibuka Jumat”. Bedanya baru muncul Jumat pagi, ketika orang tua mulai menelepon.') },
      { id: 'biaya', title: 'Yang dibayar kalau mitos ini dipercaya', body:
        p('Biaya pertama adalah waktu yang pindah tempat. Lima menit yang dihemat di ruang rapat kembali sebagai rangkaian pesan, telepon, dan pekerjaan yang diulang. Bagian itu jarang dihitung sebagai biaya rapat karena terjadi beberapa hari kemudian dan dikerjakan orang lain.',
          'Biaya kedua lebih halus. Ketika kecepatan dijadikan ukuran, orang yang bertanya mulai terlihat seperti penghambat. Pertanyaan seperti “Jumat jam berapa?” ditelan karena semua sudah siap berdiri. Lama-lama timmu punya rapat yang sangat singkat dan daftar kejutan yang panjang.') +
        p('Ada juga biaya yang ditanggung orang di luar ruangan. Orang tua yang menelepon pada Jumat pagi tidak tahu bahwa rapat kalian singkat. Yang mereka tahu, sekolah memberi kabar yang ternyata belum benar, dan pengumuman berikutnya akan mereka baca dengan sedikit ragu.') },
      { id: 'ganti', title: 'Ukuran yang lebih baik', body:
        p('Ganti pertanyaan “berapa lama?” dengan “apa yang dibawa pulang?” Sebuah rapat berhasil kalau orang yang keluar darinya bisa menyebut langkahnya sendiri, dan langkah-langkah itu saling cocok.') +
        dots('Yang bisa dan tidak bisa kamu simpulkan', 'Seberapa kuat setiap tanda menunjukkan bahwa peserta sepaham.',
          ['Rapat singkat', 1, 'Bisa berarti dua hal yang berlawanan.'],
          ['Tidak ada pertanyaan', 1, 'Mungkin jelas, mungkin sungkan.'],
          ['Catatan rapat terkirim', 2, 'Tergantung kata yang dipakai.'],
          ['Langkah pertama disebut', 4, 'Memperlihatkan bayangan tiap orang.'],
          ['Contohnya cocok', 5, 'Perbedaan sulit bersembunyi di sini.']) +
        p('Kabar baiknya, dua tanda terbawah tidak mahal. Untuk panitia rapor tadi cukup satu putaran: “Sebelum bubar, apa yang masing-masing kerjakan sebelum Jumat?” Wali kelas menyebut Jumat sore, admin menyela, dan perbedaannya ditemukan pada menit kesembilan.') },
      { id: 'tegas', title: 'Kalau kamu yang memimpin rapatnya', body:
        p('Pemimpin rapat punya pengaruh besar terhadap mitos ini, sering tanpa sadar. Kalimat “oke, ada pertanyaan? Tidak ada? Bagus” diucapkan dalam dua detik, dengan tangan sudah menutup laptop. Semua orang membaca isyarat tangannya, lalu memilih diam.',
          'Coba geser sedikit urutannya. Sediakan dua menit terakhir untuk mendengar langkah masing-masing, dan umumkan sejak awal bahwa dua menit itu ada. Orang yang tahu akan diminta menyebut langkahnya akan menyimak dengan cara yang lain sejak menit pertama.',
          'Ketika ada yang menemukan perbedaan di menit terakhir, tanggapi seperti kabar baik. “Untung ketahuan sekarang” membuat orang berani menyela lagi di rapat berikutnya. Helaan napas panjang membuat mereka berhenti mencoba.',
          'Rapatmu mungkin bertambah dari delapan menjadi sepuluh menit. Kalau dua menit itu menemukan satu saja perbedaan tentang hari pengisian nilai, kamu sudah untung besar.') +
        p('Kamu yang tidak memimpin pun bisa menolong. Sebutkan langkahmu sendiri tanpa diminta: “Berarti aku menyiapkan akunnya besok.” Sering kali orang di sebelahmu akan ikut menyebut langkahnya.') },
      { id: 'kapan', title: 'Kapan mitosnya ternyata benar', body:
        p('Ada rapat singkat yang memang singkat karena semua orang sepaham. Biasanya cirinya terlihat: topiknya sudah pernah dikerjakan bersama, langkahnya ditulis sebelumnya, atau keputusannya hanya memilih satu dari dua hal yang sama-sama konkret.',
          'Tim seperti itu tidak perlu ditambahi upacara. Kalau pembagian rapor semester lalu berjalan lancar dengan urutan yang sama, delapan menit sudah lebih dari cukup.',
          'Dan jangan tergoda membalik mitosnya. Rapat panjang juga tidak menjamin pemahaman. Orang bisa berdebat satu jam tentang kata yang masing-masing artikan berbeda. Lama atau sebentar, tanyakan hal yang sama sebelum kursi digeser: apa langkah pertamamu setelah ini?') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w40-05-satu-kalimat-setelah-selesai',
    title: 'Sepuluh Detik Tambahan Setelah Kata “Selesai”',
    excerpt: 'Cara melaporkan pekerjaan dalam tiga potong: keadaan yang terlihat, yang belum dilakukan, dan siapa yang boleh bergerak. Lengkap dengan contoh penuh.',
    tags: ['Komunikasi tim', 'Laporan kerja'],
    lead: 'Kamu tidak perlu berhenti memakai kata “selesai”. Cukup jangan meninggalkannya sendirian. Tiga potong keterangan di belakangnya membuat orang lain tahu apa yang boleh mereka lakukan dengan kabarmu.',
    sections: [
      { id: 'bentuk', title: 'Bentuk laporannya', body:
        p('Kita pakai satu contoh sampai akhir. Kamu membuat fitur pesan buku untuk perpustakaan kota: anggota bisa menandai buku yang sedang dipinjam orang lain, lalu mendapat giliran berikutnya. Kodenya baru saja digabungkan.') +
        anatomy('Laporan yang bisa langsung dipakai', 'Dibaca pelan pun tidak sampai sepuluh detik.',
          ['Fitur pesan buku selesai kutulis, kodenya sudah digabungkan.', 'Keadaan yang bisa diperiksa orang lain.'],
          ['Belum diuji dan belum ada di aplikasi anggota.', 'Yang belum terjadi, supaya tidak ada yang menebak.'],
          ['Penguji bisa mulai siang ini.', 'Orang yang boleh bergerak sekarang.']) +
        p('Bandingkan dengan “fitur pesan buku selesai”. Bagian yang ditambahkan tidak membuatmu terdengar kurang percaya diri. Ia justru menunjukkan bahwa kamu tahu persis posisi pekerjaanmu.') },
      { id: 'langkah', title: 'Menyusunnya selangkah demi selangkah', body:
        ol(`${b('Sebut keadaan yang bisa dilihat.')} Tanyakan pada dirimu, “Kalau ada yang tidak percaya, apa yang bisa kutunjukkan?” Jawabannya misalnya kode yang sudah digabungkan, daftar uji yang tercentang, atau nomor versi yang terpasang. “Sudah oke” tidak bisa ditunjukkan.`,
          `${b('Sebut yang belum, mulai dari yang paling mungkin disangka sudah.')} Kamu tidak perlu mendaftar semuanya. Pilih hal yang akan membuat orang bertindak keliru kalau ia menganggapnya beres. Untuk perpustakaan, itu adalah “anggota belum bisa memakainya”.`,
          `${b('Sebut siapa yang bisa bergerak.')} Pakai perannya atau namanya. “Bisa dilanjut” membuat semua orang menunggu semua orang.`,
          `${b('Kalau ada, sebut titik berikutnya.')} “Aku kabari lagi setelah ujinya lolos.” Orang yang menunggu tahap akhir jadi tidak perlu bertanya setiap pagi.`) },
      { id: 'tahap', title: 'Fitur yang sama di tiga hari berbeda', body:
        p('Pola ini terasa manfaatnya ketika dipakai berulang. Lihat bagaimana laporan pesan buku berubah, sementara kata pertamanya tetap sama.') +
        table(['Hari', 'Keadaan', 'Belum', 'Yang bergerak'],
          ['Senin', 'Kode digabungkan', 'Belum diuji', 'Penguji'],
          ['Rabu', 'Daftar uji tercentang', 'Belum ada di aplikasi anggota', 'Humas menyiapkan poster'],
          ['Jumat', 'Tersedia di versi terbaru', 'Anggota perlu memperbarui aplikasi', 'Petugas boleh memberi tahu anggota']) +
        p('Tanpa ketiga kolom itu, papan tugas akan mencatat “selesai” sebanyak tiga kali dan humas harus menebak “selesai” mana yang mengizinkan poster dicetak. Dengan kolom itu, poster dirancang hari Rabu dan ditempel hari Jumat.') },
      { id: 'sulit', title: 'Bagian yang biasanya terasa sulit', body:
        p('Banyak orang tersendat di potong kedua. Menyebut yang belum terasa seperti mengurangi kabar baik, apalagi kalau atasan sedang mendengarkan. Coba ubah nadanya menjadi keterangan urutan. “Berikutnya diuji” terdengar lebih ringan daripada “belum diuji”, dan isinya sama.',
          'Kesulitan kedua muncul ketika kamu sendiri tidak yakin. Misalnya kamu tidak tahu apakah layanan pencariannya sudah ikut diperbarui. Katakan begitu saja: “Bagian pencarian belum kupastikan, siang ini kuperiksa.” Keraguan yang disebutkan masih bisa diurus. Keraguan yang disimpan akan ditemukan orang lain.',
          'Kesulitan ketiga adalah kebablasan. Kalau laporanmu menjadi dua menit penuh rincian teknis, orang akan berhenti menyimak tepat sebelum bagian yang mereka butuhkan. Batasi satu kalimat untuk setiap potong.') +
        p('Kalau kamu masih kikuk, tulis ketiga potongnya sebelum rapat dimulai dan bacakan. Setelah beberapa kali, susunannya akan keluar sendiri. Kamu bahkan akan mulai merasa ada yang kurang ketika kata “selesai” berdiri tanpa pengikut.') },
      { id: 'terima', title: 'Kalau kamu yang menerima laporan pendek', body:
        p('Kamu tidak bisa mengatur cara semua orang melapor, tetapi kamu bisa melengkapi laporannya. Saat rekan berkata “selesai”, tanyakan potong yang paling kamu butuhkan. Petugas perpustakaan bisa bertanya, “Anggota sudah bisa memakainya hari ini?” Penguji bisa bertanya, “Berarti aku boleh mulai?”',
          'Pilih pertanyaan tentang pekerjaanmu sendiri. “Selesai yang mana maksudmu?” mudah terdengar seperti teguran, apalagi di depan banyak orang. “Aku boleh cetak posternya?” meminta informasi yang sama dan menjelaskan alasannya sekaligus.',
          'Setelah beberapa kali ditanya hal yang sama, kebanyakan orang mulai menyebutkannya tanpa diminta. Kebiasaan ini lebih sering menular lewat contoh dan pertanyaan daripada lewat aturan.') },
      { id: 'cek', title: 'Periksa sebelum kamu bicara', body:
        checks('Laporan “selesai” yang utuh',
          'Ada satu keadaan yang bisa kutunjukkan sekarang juga.',
          'Aku menyebut hal yang paling mungkin disangka sudah beres.',
          'Ada peran atau nama yang boleh bergerak.',
          'Orang di luar tim tidak akan salah berjanji kalau mendengarnya.',
          'Semuanya muat dalam tiga kalimat pendek.') +
        p('Untuk kabar yang ditulis di grup, pola yang sama bekerja lebih baik lagi karena tulisan sering diteruskan tanpa penjelasan. Taruh potong kedua di kalimat yang sama dengan kata “selesai”, supaya keduanya ikut terbawa ketika disalin.',
          'Pekerjaan kecil yang tidak ditunggu siapa pun tidak butuh semua ini. Membetulkan salah ketik cukup dilaporkan dengan satu kata.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w40-06-kata-yang-pernah-menipu',
    title: 'Satu Kata yang Pernah Menipu Seisi Ruangan',
    excerpt: 'Latihan mengingat satu kesepakatan yang ternyata berisi bayangan berbeda, menemukan kata penyebabnya, dan membaca apa yang bisa dipelajari dari jawabanmu.',
    tags: ['Refleksi', 'Komunikasi tim'],
    lead: 'Pilih satu kejadian ketika semua orang mengangguk, lalu beberapa jam atau hari kemudian ternyata masing-masing membayangkan hal lain. Tidak perlu yang besar. Janjian makan yang meleset pun boleh.',
    sections: [
      { id: 'ingat', title: 'Kumpulkan kejadiannya dulu', body:
        p('Sebelum mencari pelajarannya, tuliskan faktanya. Lima menit, di kertas mana pun. Tahan keinginan untuk menulis siapa yang salah, karena begitu nama muncul, ingatanmu akan mulai menyusun pembelaan.') +
        checks('Lima hal yang perlu kamu ingat',
          'Kata persis yang dipakai waktu itu.',
          'Siapa saja yang mendengarnya.',
          'Apa yang dilakukan setiap orang sesudahnya.',
          'Siapa yang pertama kali sadar ada yang berbeda.',
          'Apa yang sudah telanjur terjadi saat itu.') +
        p('Kalau kamu tidak ingat kata persisnya, itu pun petunjuk. Kemungkinan besar kesepakatannya tidak pernah ditulis, atau ditulis dalam bentuk kesimpulan.') },
      { id: 'jenis', title: 'Kata macam apa yang muncul?', body:
        p('Kata yang menipu biasanya termasuk salah satu keluarga di bawah. Cocokkan dengan milikmu, sebab setiap keluarga punya obat yang berbeda.') +
        table(['Keluarga', 'Contoh', 'Yang tidak disebut'],
          ['Keadaan', 'selesai, siap, beres', 'Bagi siapa dan sampai tahap mana'],
          ['Waktu', 'besok, segera, akhir bulan', 'Jam dan tanggalnya'],
          ['Ukuran', 'kecil, sedikit, sederhana', 'Dibandingkan dengan apa'],
          ['Rujukan', 'seperti biasa, yang lama, itu tadi', 'Benda yang sebenarnya ditunjuk']) +
        p('Keluarga terakhir paling licin. “Seperti biasa” di sebuah katering bisa berarti menu acara bulan lalu bagi juru masak, dan menu langganan bagi bagian pesanan. Kedua orang itu merasa rujukannya sama karena keduanya memang punya “biasa”.') },
      { id: 'tanya', title: 'Empat pertanyaan untuk kejadianmu', body:
        ul(`${b('Apakah kata itu datang darimu?')} Kalau ya, coba ingat gambar yang ada di kepalamu saat mengucapkannya. Apakah kamu sempat menyebut gambar itu, atau kamu mengira sudah menyebutnya?`,
          `${b('Apakah kamu yang mendengarnya?')} Kalau ya, adakah saat ketika kamu sedikit ragu lalu membiarkannya lewat? Apa yang membuatmu diam: terburu-buru, sungkan, atau yakin?`,
          `${b('Siapa yang menyadari lebih dulu?')} Kalau orang luar yang menemukannya, seperti pelanggan atau tamu, berarti di dalam tim tidak ada titik yang mempertemukan gambar-gambar itu.`,
          `${b('Apa yang terjadi sesudahnya?')} Ada tim yang menyelesaikan akibatnya lalu lanjut. Ada yang mencari siapa yang salah dengar. Ada yang mengganti kalimatnya. Hanya yang terakhir mengurangi kemungkinan terulang.`) },
      { id: 'baca', title: 'Membaca jawabanmu', body:
        iceberg('Kejadian yang kamu tulis', 'Yang kamu ingat sebagai “salah paham” biasanya berdiri di atas hal-hal ini.', 'Satu kata yang ternyata berbeda arti',
          'Gambar yang tidak pernah disebut', 'Keraguan kecil yang ditahan', 'Pekerjaan yang membentuk arti kata itu', 'Tidak ada saat untuk membandingkan') +
        p('Kalau kejadianmu berat di keraguan yang ditahan, masalahnya lebih dekat ke suasana daripada ke pilihan kata. Orang perlu merasa boleh bertanya hal yang tampak sepele. Kalau berat di gambar yang tidak disebut, latihanmu adalah menambahkan satu contoh setiap kali memakai kata itu.',
          'Kalau kamu hanya menemukan kejadian yang salahnya selalu di pihak lain, ulangi dengan satu kejadian lagi. Kemungkinan itu ada, tetapi jarang terjadi terus-menerus. Bisa jadi kejadian yang melibatkan katamu sendiri tidak pernah kamu ketahui karena tidak ada yang memberi tahu.') },
      { id: 'contoh', title: 'Contoh isian yang sudah dibaca', body:
        p('Supaya lebih mudah dimulai, ini satu contoh isian dari urusan sehari-hari. Kata yang dipakai: “dekat”. Seseorang menulis di grup keluarga bahwa penginapannya dekat pantai. Satu orang membayangkan berjalan kaki sambil membawa ember pasir. Satu orang lagi membayangkan sepuluh menit naik mobil. Tidak ada yang bertanya karena semua senang.',
          'Yang pertama sadar adalah orang yang membawa anak kecil, tepat setelah turun dari mobil. Yang sudah telanjur terjadi: kamar dibayar penuh dan tidak bisa dikembalikan.',
          'Cara membacanya begini. Kata “dekat” termasuk keluarga ukuran, dan yang tidak disebut adalah pembandingnya. Tidak ada keraguan yang ditahan, sebab setiap orang yakin. Obatnya cukup satu angka: “delapan ratus meter dari gerbang”. Perhatikan bahwa obat itu tidak meminta siapa pun menjadi lebih teliti. Ia hanya mengganti satu kata dengan sesuatu yang bisa dibandingkan.') },
      { id: 'langkah', title: 'Satu langkah yang bisa dicoba', body:
        p('Ambil kata yang kamu temukan dan jadikan ia alarm pribadi selama beberapa hari. Setiap kali kata itu keluar dari mulutmu, tambahkan “maksudku…” dan sebutkan satu hal yang bisa dilihat. Setiap kali kamu mendengarnya, tanyakan satu hal: “Kalau sudah begitu, yang kelihatan apa?”',
          'Cukup satu kata dulu. Orang yang mencoba mengawasi semua kata sekaligus biasanya berhenti di hari kedua karena percakapannya menjadi kaku.',
          'Kalau kejadianmu melibatkan rekan yang masih bekerja denganmu, ada bonus yang layak dicoba. Tanyakan apa yang dulu ia bayangkan. Sampaikan bahwa kamu sedang penasaran dengan katanya, dan tidak sedang membuka perkara lama. Jawabannya sering membuat kejadian yang dulu terasa menyebalkan berubah menjadi masuk akal.') },
    ],
  },
];
