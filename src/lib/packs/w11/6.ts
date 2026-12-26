import { p, ul, ol, b, quote, table, vs, checks, story, chat, fig, node, ask, arr, row, stack, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w11-31-waktu-itu-sedang-mencoba-apa',
    title: '“Waktu Itu Sedang Mencoba Apa?”',
    excerpt: 'Satu kalimat pembuka bisa mengubah layanan pengguna menjadi sumber rancangan. Termasuk cara menentukan kapan pola yang aneh diikuti, dicatat, atau dihentikan.',
    tags: ['Layanan pengguna', 'Desain produk'],
    lead: 'Setiap hari tim layananmu menjawab puluhan pertanyaan, dan hampir semuanya dibuka dengan “Caranya begini”. Balasan itu benar, sopan, dan membuang bagian paling berharga dari pesan yang masuk.',
    sections: [
      { id: 'pembuka', title: 'Dua pembuka, dua percakapan', body:
        p('Ambil aplikasi pengelola rumah kos. Seorang pemilik menulis, “Kok tagihan kamar 3 nggak bisa saya bikin dua?” Petugas layanan yang terlatih tahu jawabannya: satu kamar, satu tagihan per bulan, dan kalau ada tambahan masukkan ke kolom biaya lain. Kirim, tutup, lanjut ke pesan berikutnya.',
          'Sekarang coba pembuka yang berbeda.') +
        chat('Pesan yang sama, dibalas dengan pertanyaan', 'Kebutuhannya baru muncul di baris ketiga.',
          { who: 'Pemilik kos', text: 'Kok tagihan kamar 3 nggak bisa saya bikin dua?' },
          { who: 'Kamu', text: 'Waktu itu sedang mencoba apa, Bu?', me: true },
          { who: 'Pemilik kos', text: 'Yang tinggal berdua, bayarnya patungan. Yang satu gajian tanggal 1, satunya tanggal 15.' },
          { who: 'Pemilik kos', text: 'Selama ini saya catat di kertas, takut ketuker.' }) +
        p('Kolom biaya lain tidak akan menolong ibu ini. Yang ia butuhkan adalah satu tagihan dengan dua pembayar, dan sekarang kamu tahu itu. Kamu juga tahu ada selembar kertas yang sedang mengerjakan tugas aplikasimu.') },
      { id: 'jarang-tombol', title: 'Jawabannya jarang tentang tombol', body:
        p('Ketika ditanya apa yang sedang dicoba, orang bercerita tentang harinya. Ada penghuni yang menunggu kuitansi di depan pintu, ada sinyal yang hilang di lantai tiga, ada anak yang membantu mencatat karena huruf di layar terlalu kecil.',
          'Cerita seperti itu memberi tiga hal sekaligus: tujuan, keadaan, dan alat yang selama ini dipakai. Pertanyaan “tombol mana yang ditekan?” hanya memberi satu, dan biasanya yang paling tidak menentukan.',
          'Kata “waktu itu” juga punya tugas. Ia menunjuk satu kejadian, sehingga orang mengingat dan tidak berteori. Kalimat “biasanya Ibu ingin apa?” akan menghasilkan jawaban yang lebih rapi dan lebih kosong.') +
        p('Simpan kata-kata aslinya juga. Pemilik kos menyebut “takut ketuker”, dan ungkapan itu lebih tajam daripada istilah buatanmu seperti “tagihan multi pembayar”. Ia memberi tahu apa yang harus dibuktikan oleh rancanganmu: dua pembayaran tidak boleh tertukar.') },
      { id: 'putuskan', title: 'Setelah tahu, tidak semuanya harus dituruti', body:
        p('Memahami alasan seseorang berbeda dari mengubah aplikasi untuknya. Setelah ceritanya jelas, lewati dua pertanyaan singkat.') +
        fig('Mau diapakan cara pakai ini?', 'Bahaya diperiksa lebih dulu daripada jumlah.',
          row(ask('Bisa merugikan orang?'), arr('ya'), node('Sediakan jalan aman', 'Sama cepatnya, lalu tutup yang lama', true)),
          row(ask('Banyak yang melakukannya?'), arr('ya'), node('Permudah', 'Di tempat mereka sudah berada')),
          row(ask('Jarang dan aman?'), arr('ya'), node('Jelaskan dan catat', 'Tunggu polanya berulang'))) +
        p('Contoh yang berbahaya di aplikasi kos: pemilik memotret KTP penghuni lalu mengirimnya ke grup keluarga supaya semua bisa mengecek. Tujuannya wajar, karena beberapa orang ikut menjaga kos. Jalannya perlu diganti, misalnya dengan akses terbatas untuk penjaga tanpa foto KTP.') +
        p('Kalau keputusannya “jelaskan dan catat”, katakan itu kepada orangnya tanpa membungkusnya sebagai janji. “Saat ini belum bisa, dan saya catat kebutuhannya” terdengar biasa saja, tetapi orang tidak akan menunggu sesuatu yang tidak sedang dibuat.') },
      { id: 'penjelasan', title: 'Kapan penjelasan singkat memang cukup', body:
        p('Ada kalanya tujuan orang itu sudah dilayani dan ia hanya belum menemukan tempatnya. Fitur yang benar-benar baru, atau urusan yang muncul setahun sekali seperti mengunduh rekap pajak, wajar bila butuh petunjuk.',
          'Dalam keadaan itu, jelaskan dengan ringkas dan berhenti di sana. Bedanya, sekarang kamu menjelaskan jalan yang sesuai dengan tujuannya. “Rekap setahun ada di Laporan, pilih 2026, lalu Unduh” terdengar membantu karena kamu sudah tahu ia sedang duduk di depan petugas pajak.',
          'Kalau penjelasan yang sama harus dikirim berkali-kali kepada orang berbeda, anggap itu sebagai laporan tentang layarmu. Pindahkan kalimatnya ke dalam aplikasi, atau ubah tempatnya.') },
      { id: 'jaga', title: 'Supaya tidak terdengar seperti interogasi', body:
        ul('Untuk gangguan yang sedang berjalan, tolong dulu. Orang yang tidak bisa menagih di hari jatuh tempo tidak sedang ingin bercerita.',
          'Tanyakan sekali. Kalau jawabannya pendek, terima dan bantu dengan yang ada.',
          'Sebutkan gunanya: “Supaya saya tidak salah memberi cara, waktu itu sedang mencoba apa?”',
          'Akhiri dengan bantuan nyata hari itu juga, walau berupa jalan sementara.') +
        p('Butir terakhir menjaga kepercayaan. Orang yang bercerita panjang lalu hanya mendapat ucapan terima kasih akan menjawab lebih singkat di kesempatan berikutnya.') },
      { id: 'mulai', title: 'Mulai dari satu kolom', body:
        p('Kamu tidak perlu menunggu pesan masuk. Cari satu kolom di aplikasimu yang isinya tidak sesuai dengan namanya. Kolom catatan, keterangan, dan “lain-lain” biasanya paling jujur, karena di sanalah orang menaruh hal yang tidak punya tempat.',
          'Hubungi satu orang yang rajin mengisinya. Minta izin melihat, lalu ajukan pertanyaan yang sama: waktu menulis ini, sedang mencoba apa? Setelah itu tahan tanganmu dari papan ketik dan dengarkan. Rancangan berikutnya mungkin sudah ia tulis di sana, dengan singkatan yang hanya ia pahami.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w11-32-pelanggan-bernama-tutup',
    title: 'Ada Pelanggan Bernama “TUTUP” Setiap Hari Senin',
    excerpt: 'Pengguna mengakali aplikasimu dengan data palsu, dan balasan “caranya begini” sudah setengah jadi. Tahan sebentar. Ini isi sepuluh menit yang lebih berguna.',
    tags: ['Layanan pengguna', 'Komunikasi'],
    lead: 'Pesannya masuk tepat setelah makan siang. Pemilik barbershop bertanya kenapa pelanggan bernama TUTUP mendapat ucapan ulang tahun. Kamu membuka datanya, dan memang ada: TUTUP, memesan kursi setiap Senin, dari pukul sembilan sampai malam.',
    sections: [
      { id: 'refleks', title: 'Refleks yang terasa membantu', body:
        p('Jarimu langsung bergerak. “Caranya begini, Pak. Untuk hari libur, buka Pengaturan, pilih Jam Operasional, lalu...” Kamu tahu jawabannya di luar kepala. Fiturnya ada. Orang ini hanya belum menemukannya.',
          'Balasan itu bisa selesai dalam satu menit, dan mungkin ia akan berterima kasih. Coba berhenti sebelum menekan Kirim. Seseorang repot-repot membuat manusia khayalan dan memesankan kursi untuknya setiap minggu. Orang tidak berbuat sejauh itu tanpa alasan.') +
        p('Refleks menjelaskan itu punya alasan yang baik. Kotak masukmu penuh, pertanyaan lain menunggu, dan membalas cepat terasa seperti melayani dengan baik. Banyak tim bahkan diukur dari kecepatannya menutup percakapan. Sayangnya ukuran itu tidak pernah mencatat jawaban yang cepat dan salah sasaran.') },
      { id: 'ganti', title: 'Kalimat yang menggantikannya', body:
        chat('Balasan yang jadi dikirim', 'Pendek, tidak menyalahkan, dan menunjuk satu kejadian.',
          { who: 'Barbershop', text: 'Kok si TUTUP dapat ucapan ulang tahun ya? Haha' },
          { who: 'Kamu', text: 'Haha, nanti kami bereskan, Pak. Waktu pertama bikin TUTUP, sedang mencoba apa?', me: true },
          { who: 'Barbershop', text: 'Senin itu saya sendiri yang libur. Anak-anak tetap masuk. Kalau pakai jam operasional, semua kursi ikut tutup.' },
          { who: 'Barbershop', text: 'Terus kadang Senin saya masuk kalau ada pelanggan lama. Tinggal hapus si TUTUP.' }) +
        p('Balasan awalmu ternyata salah. Pengaturan Jam Operasional menutup seluruh toko, sedangkan ia ingin meliburkan satu kursi dan membukanya lagi kapan saja. Seandainya kamu mengirimnya, tiga pegawai akan kehilangan pesanan di hari Senin.') +
        p('Lihat juga kata “haha” di awal balasan. Ia menurunkan ketegangan dan memberi tanda bahwa TUTUP tidak akan dijadikan bahan teguran. Kalau kamu membuka dengan “Mohon tidak memasukkan data palsu”, cerita tentang hari Senin itu kemungkinan besar tidak akan pernah sampai kepadamu.') },
      { id: 'tanda', title: 'Tanda bahwa kamu perlu menahan balasan', body:
        ul('Orangnya sudah melakukan hal itu berkali-kali. Yang berulang biasanya sudah menjadi sistem kecil buatannya sendiri.',
          'Ia menyebutkannya sambil tertawa atau meminta maaf. Ia sadar caranya aneh dan tetap memakainya.',
          'Datanya bohong tetapi teratur: nama dengan huruf kapital, harga nol, tanggal 1 Januari.',
          'Kamu merasa yakin sebelum selesai membaca. Keyakinan yang datang secepat itu berasal dari ingatanmu tentang pertanyaan orang lain.') },
      { id: 'sepuluh', title: 'Sepuluh menit yang lebih berguna', body:
        story('Dari pesan lucu ke pemahaman', 'Waktunya contoh. Kalau orangnya sedang terhambat, dahulukan jalan keluar sementara.',
          { at: 'Menit 0–1', title: 'Simpan draf lamamu', text: 'Jangan dihapus. Mungkin nanti separuhnya terpakai.' },
          { at: 'Menit 1–3', title: 'Lihat polanya', text: 'Sejak kapan TUTUP ada, dan seberapa sering dihapus lalu dibuat lagi?' },
          { at: 'Menit 3–4', title: 'Kirim satu pertanyaan', text: '“Waktu pertama bikin ini, sedang mencoba apa?”', tag: 'satu saja' },
          { at: 'Menit 4–8', title: 'Cari kembarannya', text: 'Apakah ada akun lain dengan pelanggan bernama LIBUR, OFF, atau JANGAN?' },
          { at: 'Menit 8–10', title: 'Balas ceritanya', text: 'Akui tujuannya, beri jalan untuk hari ini, catat sisanya.', mood: 'up' }) +
        p('Mencari kembaran cukup lewat hitungan jumlah akun. Kamu tidak perlu membuka daftar pelanggan milik orang lain satu per satu, dan sebaiknya memang tidak.') },
      { id: 'balas', title: 'Menutup percakapan dengan jujur', body:
        quote('“Oh, paham. Bapak ingin meliburkan satu kursi saja, dan bisa dibuka lagi mendadak. Sekarang memang belum ada tombolnya, jadi cara Bapak masuk akal. Ucapan ulang tahunnya bisa dimatikan dengan mengosongkan tanggal lahir si TUTUP. Kebutuhannya saya catat, dan saya kabari kalau ada perkembangan.”') +
        p('Tidak ada janji fitur di sana. Ada pengakuan bahwa caranya masuk akal, ada bantuan yang bisa dipakai sekarang, dan ada catatan yang jujur. Bagi sebagian besar orang, itu lebih dari cukup.',
          'Perhatikan juga akibat yang perlu kamu periksa sendiri setelahnya. Kalau laporan bulanan menghitung TUTUP sebagai pelanggan setia, angka barbershop itu keliru. Data akalan sering bocor ke tempat yang tidak disangka pembuatnya.') +
        p('Simpan pula penjelasannya di tempat yang dibaca rekanmu. Kalau besok ada barbershop lain dengan pelanggan bernama OFF, siapa pun yang membalas sudah punya bekal, dan pemiliknya tidak perlu bercerita dari awal.') },
      { id: 'kecuali', title: 'Kapan draf pertamamu sudah benar', body:
        p('Orang yang bertanya “di mana saya mengganti nomor telepon?” sudah menyebutkan tujuannya. Tunjukkan tempatnya dan selesai. Bertanya balik di sana hanya memperlambat dan terdengar aneh.',
          'Patokannya: kalau pesan itu berisi tujuan, jawab. Kalau yang kamu lihat adalah cara yang ganjil tanpa tujuan yang jelas, tanyakan. Dan kalau kamu sudah terlanjur mengirim “caranya begini”, satu kalimat tambahan masih bisa menolong: “Itu cocok dengan yang Bapak butuhkan, atau sebenarnya sedang mencoba hal lain?”') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w11-33-tanya-tujuan-sebelum-cara',
    title: 'Tanyakan Tujuannya Sebelum Memberi Caranya',
    excerpt: 'Orang sering bertanya tentang langkah yang mereka pilih, tanpa menyebut ke mana mereka menuju. Prinsip dari meja perpustakaan ini berlaku juga untuk aplikasimu.',
    tags: ['Komunikasi', 'Konsep'],
    lead: 'Seorang pengunjung bertanya kepada pustakawan, “Buku kedokteran di rak mana?” Pustakawan yang berpengalaman tidak langsung menunjuk. Ia bertanya balik dengan ramah, “Sedang mencari tentang apa?”',
    sections: [
      { id: 'rak', title: 'Di balik pertanyaan tentang rak', body:
        p('Pengunjung itu ternyata ingin tahu menu yang aman untuk ayahnya yang baru didiagnosis diabetes. Rak kedokteran berisi buku teks tebal untuk mahasiswa. Yang ia perlukan ada di rak masakan dan kesehatan keluarga, dua lorong dari sana.',
          'Dunia perpustakaan punya nama untuk percakapan ini, ' + b('reference interview') + ', yaitu tanya jawab singkat untuk menemukan kebutuhan di balik pertanyaan pertama. Di kalangan programmer, gejala yang mirip dikenal sebagai ' + b('XY problem') + ': orang ingin menyelesaikan X, mengira Y adalah jalannya, lalu hanya bertanya tentang Y.') +
        p('Keduanya menunjuk hal yang sama dari sudut berbeda. Pustakawan menjadikannya kebiasaan melayani, sedangkan programmer menyebutnya sebagai jebakan yang harus dihindari saat bertanya. Kamu bisa memakai keduanya: menggali saat ditanya, dan menyebutkan tujuan saat giliranmu yang bertanya.') },
      { id: 'kenapa', title: 'Kenapa orang menyebut langkah, bukan tujuan', body:
        p('Kebanyakan orang sebenarnya sedang bersikap sopan. Mereka sudah memikirkan masalahnya, memilih jalan, dan tersangkut di satu langkah. Menceritakan semuanya terasa merepotkan, jadi mereka hanya membawa langkah yang macet.',
          'Pertanyaan yang sampai kepadamu dengan demikian sudah melewati saringan. Isinya dibentuk oleh dugaan si penanya tentang apa yang mungkin dilakukan aplikasimu. Kalau dugaan itu keliru, jawaban yang tepat untuk pertanyaannya bisa sama sekali tidak menolong.') +
        stack('Apa yang ada di bawah sebuah pertanyaan', 'Yang diucapkan biasanya hanya lapisan paling atas.',
          { name: 'Langkah', does: '“Gimana cara ganti nama barang yang sudah terjual?”', without: 'percakapannya tidak dimulai' },
          { name: 'Cara', does: 'Mengubah nama barang supaya nota lama ikut berubah', without: 'kamu tidak tahu jalan yang ia bayangkan' },
          { name: 'Tujuan', does: 'Pelanggan minta nota dengan nama perusahaannya', without: 'jawabanmu bisa tepat dan tidak berguna' }) +
        p('Kalau kamu menjawab lapisan pertama, nama barang di semua nota lama ikut berubah dan pembukuan menjadi kacau. Kalau kamu sampai ke lapisan ketiga, jawabannya tinggal “cetak ulang nota, isi kolom nama pembeli”.') },
      { id: 'hasil', title: 'Yang didapat dari masing-masing pembuka', body:
        vs('Setelah percakapan selesai', 'Memberi cara', 'Menanyakan tujuan',
          ['Satu orang tertolong, mungkin', 'Satu orang tertolong dengan pas'],
          ['Kamu tahu tombol yang dicari', 'Kamu tahu keadaan yang memicunya'],
          ['Pertanyaan serupa datang lagi', 'Polanya bisa dikenali'],
          ['Selesai dalam satu balasan', 'Butuh dua atau tiga balasan']) +
        p('Baris terakhir adalah ongkosnya, dan perlu diakui. Bertanya memang lebih lambat pada percakapan itu. Keuntungannya datang ketika kamu menyadari bahwa lima orang dengan lima pertanyaan berbeda sebenarnya menuju tempat yang sama.') },
      { id: 'cara', title: 'Bentuk pertanyaan yang enak dijawab', body:
        p('“Kenapa Anda melakukan itu?” meminta pembelaan. Tujuan yang sama bisa diraih dengan bentuk yang lebih ringan:') +
        ul('“Waktu itu sedang mencoba apa?” untuk orang yang menceritakan langkah yang gagal.',
          '“Nanti hasilnya mau dipakai untuk apa?” untuk permintaan ekspor, laporan, atau cetak.',
          '“Kalau ini berhasil, langkah berikutnya apa?” untuk orang yang terpaku pada satu tombol.') +
        p('Setelah tahu tujuannya, kamu tetap boleh menjelaskan caranya. Malah lebih mudah, sebab kamu bisa memilih satu cara dan membuang empat cara lain yang tidak relevan.') +
        p('Kalau orangnya menjawab dengan langkah lagi, misalnya “ya mau ganti namanya”, coba sekali lagi dengan menunjuk kejadian: “siapa yang minta namanya diganti?” Biasanya di sana tokoh lain muncul, dan bersamanya muncul tujuan yang sebenarnya.') },
      { id: 'lain', title: 'Di luar layar dan di dalam tim', body:
        p('Prinsip ini bekerja di banyak meja. Pegawai toko bangunan yang mendengar “ada lem yang kuat?” akan bertanya mau menempel apa, karena lem kayu dan lem pipa sama kuatnya dan sama tidak bergunanya kalau tertukar. Petugas apotek bertanya obatnya untuk siapa, karena jawabannya mengubah pilihan yang aman.',
          'Di dalam tim, ia menolong saat rekan bertanya “cara mematikan pemeriksaan otomatis di tahap rilis gimana?” Sebelum memberi perintahnya, tanyakan apa yang sedang ia kejar. Mungkin pemeriksaannya memang rusak. Mungkin ia sedang terburu-buru, dan ada satu galat asli yang hampir dilewati.') },
      { id: 'batas', title: 'Saat prinsip ini berlebihan', body:
        p('Orang yang ahli dan menyebutkan kebutuhannya dengan jelas berhak mendapat jawaban langsung. Terus bertanya kepadanya terasa meremehkan. Orang yang sedang panik butuh pertolongan pertama, dan tujuannya biasanya sudah jelas dari kepanikannya.',
          'Ada juga alasan pribadi yang tidak perlu kamu ketahui. Orang yang ingin menghapus akun boleh menghapus akun. Kamu bisa menyediakan kolom alasan yang tidak wajib, lalu membiarkannya pergi dengan mudah.',
          'Untuk berlatih, baca lima pertanyaan terakhir yang kamu terima. Di samping masing-masing, tulis tujuannya. Kalau kamu hanya bisa menulis nama tombol, kamu menemukan tempat untuk bertanya.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w11-34-mitos-pengguna-selalu-benar',
    title: 'Mitos: Pengguna Selalu Benar',
    excerpt: 'Satu kata sandi dipakai seluruh toko supaya cepat. Kebutuhannya nyata, caranya berbahaya. Begini memisahkan keduanya tanpa meremehkan orang yang memakainya.',
    tags: ['Keamanan', 'Layanan pengguna'],
    lead: 'Di balik mesin kasir sebuah minimarket ada stiker kecil bertuliskan kata sandi. Lima pegawai memakainya bergantian. Mereka punya alasan yang bagus, dan stiker itu tetap harus dilepas.',
    sections: [
      { id: 'masuk-akal', title: 'Kenapa kalimat ini disukai', body:
        p('Kalimat “pengguna selalu benar” lahir sebagai obat untuk penyakit yang nyata: pembuat aplikasi yang merasa paling tahu. Setelah berkali-kali melihat rancangan yang dipaksakan, menuruti pengguna terasa seperti kerendahan hati.',
          'Kalimat ini juga menyelesaikan perdebatan dengan cepat. Tidak perlu menimbang, tidak perlu menjelaskan penolakan. Kalau pegawai minimarket ingin satu kata sandi untuk semua, ya sudah, hilangkan saja aturan satu akun satu orang.') },
      { id: 'dua', title: 'Dua hal yang tercampur', body:
        p('Lihat ke meja kasir pada jam ramai. Pegawai bergantian setiap beberapa menit karena ada yang mengambil barang ke gudang. Keluar dan masuk akun butuh hampir semenit. Di belakangnya ada tujuh orang mengantre.',
          'Mereka benar tentang satu hal: pergantian kasir terlalu lambat. Berbagi kata sandi adalah jalan keluar yang mereka temukan dengan alat yang tersedia. Yang pertama adalah kebutuhan, yang kedua adalah cara.') +
        table(['Yang mereka lakukan', 'Kebutuhan di baliknya', 'Yang dipertaruhkan'],
          ['Berbagi satu kata sandi', 'Ganti orang dalam hitungan detik', 'Selisih uang tidak bisa ditelusuri'],
          ['Memotret layar data pelanggan', 'Mengirim alamat ke kurir', 'Data pribadi tersebar di galeri HP'],
          ['Membatalkan lalu membuat nota baru', 'Memperbaiki salah harga', 'Stok dan laporan ikut bergeser']) +
        p('Kalau kamu menolak seluruhnya, kebutuhan mereka terabaikan dan stikernya pindah ke tempat yang lebih tersembunyi. Kalau kamu menuruti seluruhnya, risikonya menjadi fitur resmi.') +
        p('Pemisahan ini juga menolongmu berbicara dengan mereka. Kebutuhan bisa kamu setujui sepenuh hati, bahkan sebelum memikirkan apa pun. Hanya caranya yang perlu dirundingkan. Orang jauh lebih terbuka membicarakan cara setelah kesulitannya diakui.') },
      { id: 'biaya', title: 'Siapa yang membayar kalau dituruti', body:
        p('Suatu malam uang di laci kurang tiga ratus ribu. Semua transaksi tercatat atas nama satu akun. Pemilik curiga kepada semua orang, dan pegawai yang jujur tidak punya cara membuktikan apa pun. Orang yang paling dirugikan oleh kata sandi bersama justru para pemakainya.',
          'Mantan pegawai juga masih bisa masuk selama kata sandinya belum diganti. Biasanya memang tidak diganti, sebab mengganti berarti memberi tahu lima orang dan mencetak stiker baru.') +
        p('Perbaikan dari sisi aplikasi pun tersendat. Kamu tidak bisa memberi hak batal transaksi hanya kepada kepala toko, karena bagi sistem semua orang adalah orang yang sama.') },
      { id: 'ganti', title: 'Hormati kebutuhannya, ganti jalannya', body:
        p('Pegangan yang lebih berguna: ' + b('pengguna hampir selalu benar tentang kesulitannya, dan belum tentu tentang jalan keluarnya') + '. Tugasmu menyediakan jalan yang aman dan sama cepatnya. Kata “sama cepatnya” tidak boleh hilang.') +
        ol('Ukur jalan pintasnya. Berbagi akun berarti nol detik untuk berganti kasir. Itu lawanmu.',
          'Rancang pengganti yang mendekati angka itu, misalnya daftar nama di layar kasir lalu PIN pribadi yang pendek.',
          'Jaga pengaman yang membuatnya layak. PIN pendek hanya berlaku di mesin yang sudah didaftarkan, dibatasi jumlah percobaannya, dan tidak bisa dipakai masuk dari luar toko.',
          'Jelaskan manfaatnya bagi mereka: “Kalau ada selisih, nama kalian terlindungi.”',
          'Setelah pengganti terbukti dipakai, barulah tutup jalan lama dan ganti kata sandinya.') +
        p('Urutan itu penting. Menutup jalan lama sebelum yang baru siap hanya menghasilkan antrean yang marah dan akal-akalan berikutnya.') +
        p('Perhatikan juga hari-hari pertama. Kalau stiker dengan kata sandi baru muncul lagi, jangan buru-buru menegur. Kemungkinan penggantimu masih lebih lambat, atau ada keadaan yang belum terpikir, misalnya pegawai magang yang belum punya PIN.') },
      { id: 'bicara', title: 'Cara mengatakan “tidak” yang masih mendengar', body:
        quote('“Kalian benar, ganti kasir memang kelamaan, dan itu harus kami perbaiki. Satu akun untuk semua tidak bisa kami dukung, karena kalau ada selisih tidak ada yang bisa membela diri. Mulai Senin kita coba ganti orang pakai PIN, targetnya di bawah lima detik. Kalau masih lambat, bilang ya.”') +
        p('Balasan ini mengakui kesulitan, menolak caranya dengan alasan yang menyangkut mereka, dan membuka pintu untuk protes berikutnya. Keluhan tentang kecepatan tetap diperlakukan sebagai informasi yang sah.') },
      { id: 'benar', title: 'Kapan pengguna memang benar sepenuhnya', body:
        p('Untuk urusan selera, urutan kerja, dan istilah yang dipakai di tempatnya sendiri, mereka lebih tahu daripada kamu. Kalau pegawai ingin “barang titipan” dipisah dari stok biasa, jangan berdebat soal teori persediaan. Selama tidak merugikan orang lain, ikuti saja.',
          'Mereka juga benar soal rasa bingung. Tidak ada gunanya membuktikan bahwa layarmu sebenarnya jelas kepada orang yang sedang bingung di depannya.',
          'Jadi garis pemisahnya ada pada pihak yang menanggung akibat. Kalau hanya dirinya, beri ruang. Kalau ada pelanggan, rekan kerja, atau uang orang lain di ujung sana, dengarkan alasannya sampai habis, lalu buatkan jalan yang lain.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w11-35-tabel-empat-kolom-cara-pakai-aneh',
    title: 'Tabel Empat Kolom untuk Cara Pakai yang Aneh',
    excerpt: 'Temuan tentang cara pakai yang ganjil mudah lewat begitu saja di obrolan. Satu tabel kecil dan satu jadwal tinjauan mengubahnya menjadi antrean kerja yang jelas.',
    tags: ['Dokumentasi', 'Prioritas'],
    lead: 'Temuan tentang cara pakai yang aneh biasanya berakhir sebagai bahan tertawa di grup tim, lalu tenggelam. Tabel kecil ini membuatnya tetap hidup sampai ada yang memutuskan.',
    sections: [
      { id: 'kenapa', title: 'Kenapa perlu ditulis', body:
        p('Satu kejadian aneh hampir tidak berarti apa-apa. Nilainya muncul ketika kejadian ketiga yang serupa datang dua bulan kemudian, dilaporkan orang lain, kepada rekan yang berbeda. Tanpa catatan, tiga kejadian itu selamanya menjadi tiga hal lucu yang terpisah.',
          'Tempatnya boleh lembar kerja, halaman wiki, atau papan tulis. Yang menentukan umurnya adalah kemudahan mengisinya. Kalau butuh lebih dari satu menit per baris, orang akan berhenti pada pekan kedua.') },
      { id: 'kolom', title: 'Empat kolom, dan cara mengisinya', body:
        ol(b('Apa yang dilakukan.') + ' Tulis perbuatannya tanpa penilaian. “Mengisi nomor HP dengan nol semua” lebih berguna daripada “isi data asal-asalan”.',
          b('Apa yang sedang ia coba.') + ' Diisi dari jawaban orangnya. Kalau belum bertanya, tulis “belum ditanya” dan jangan mengarang.',
          b('Berapa orang lain.') + ' Mulai dari satu, tambah setiap ada kejadian serupa. Kalau bisa dihitung dari data tanpa membuka isi yang pribadi, lebih baik lagi.',
          b('Berbahaya atau tidak.') + ' Ya kalau bisa merugikan uang, data pribadi, keselamatan, atau orang yang tidak tahu apa-apa.') +
        p('Kolom kedua adalah jantungnya. Tanpa kolom itu, tabelmu hanya daftar pelanggaran. Dengan kolom itu, dua perbuatan yang tampak berbeda bisa ketahuan menuju tujuan yang sama, dan satu perbuatan yang tampak sama bisa ternyata punya dua alasan.') },
      { id: 'contoh', title: 'Contoh: aplikasi antrean puskesmas', body:
        p('Sebulan setelah aplikasi pendaftaran antrean dipakai di sebuah puskesmas, tabelnya berisi lima baris. Angkanya contoh.') +
        table(['Yang dilakukan', 'Sedang mencoba', 'Orang', 'Bahaya'],
          ['Satu HP mendaftarkan delapan orang', 'Kader membantu lansia tanpa HP', '6', 'Tidak'],
          ['Nomor HP diisi nol semua', 'Pasien tidak punya nomor, isian wajib', '14', 'Tidak'],
          ['Dua pasien berbagi satu nomor rekam medis', 'Kartu anak hilang, dipakai kartu kakaknya', '2', 'Ya'],
          ['Mendaftar di tiga poli sekaligus', 'Belum tahu harus ke poli mana', '5', 'Tidak'],
          ['Mengambil nomor lalu tidak datang', 'Belum ditanya', '9', 'Belum tahu']) +
        p('Coba perhatikan baris ketiga. Hanya dua orang, dan ia harus naik ke puncak. Riwayat alergi seorang kakak bisa terbaca sebagai milik adiknya. Jumlah kecil dengan akibat besar adalah alasan kolom keempat dibuat.') },
      { id: 'tinjau', title: 'Tinjau sebulan sekali, tiga puluh menit', body:
        cycle('Putaran satu bulan', 'Tabel tanpa jadwal tinjauan hanya memindahkan tempat lupa.', 'Tabel',
          ['Catat', 'saat kejadiannya masih segar'],
          ['Tanya', 'orangnya, satu pertanyaan saja'],
          ['Gabung', 'baris yang tujuannya sama'],
          ['Pilih', 'berbahaya dulu, lalu yang sering'],
          ['Kabari', 'orang yang pernah bercerita']) +
        p('Langkah menggabungkan paling banyak memberi kejutan. Kader yang mendaftarkan delapan orang dan pasien dengan nomor nol ternyata punya sumber yang sama: aplikasi menganggap setiap pasien memegang HP sendiri. Dua baris itu selesai dengan satu perubahan, yaitu pendaftaran oleh pendamping dan nomor HP yang boleh kosong.',
          'Setelah itu, urutannya mudah. Kartu yang tertukar dikerjakan hari itu juga, mungkin dimulai dengan mencocokkan nama dan tanggal lahir di loket. Pendamping masuk rencana berikutnya. Mendaftar di tiga poli cukup dibantu satu kalimat petunjuk di layar. Nomor yang tidak datang butuh pertanyaan dulu.') +
        p('Undang orang yang paling sering berhadapan dengan pengguna ke tinjauan itu, walau ia tidak menulis kode. Ia bisa langsung berkata, “yang baris kedua itu tiap hari, bukan empat belas orang”. Koreksi seperti ini tidak akan pernah muncul dari angka di layar.') },
      { id: 'rawat', title: 'Menjaga tabelnya tetap berguna', body:
        ul('Pakai peran, jangan nama. “Kader posyandu” cukup, dan kamu tidak menyimpan data orang di tempat yang dibaca banyak rekan.',
          'Biarkan baris yang jarang dan aman tetap di sana. Tidak dikerjakan adalah keputusan yang sah.',
          'Tandai baris yang sudah selesai dengan apa yang berubah, supaya orang baru bisa belajar darinya.',
          'Hapus kolom kelima yang diusulkan seseorang, kecuali ia bisa menyebut keputusan yang bergantung padanya.') +
        p('Kalau tabelnya kosong selama sebulan, jangan langsung gembira. Mungkin semua berjalan lancar. Lebih mungkin lagi orang lupa mengisinya, jadi tanyakan kepada petugas layanan apa kejadian terlucu bulan itu.') },
      { id: 'mulai', title: 'Siap dipakai hari ini', body:
        checks('Sebelum tabelnya disebut hidup',
          'Semua orang yang menerima pesan pengguna tahu letaknya.',
          'Satu baris bisa diisi dalam satu menit.',
          'Kolom tujuan berasal dari jawaban orang, atau ditulis “belum ditanya”.',
          'Baris berbahaya langsung dikabarkan, tanpa menunggu tinjauan.',
          'Tinjauan bulan depan sudah ada di kalender dengan satu penanggung jawab.') +
        p('Isi baris pertamanya dari ingatan. Hampir setiap tim punya satu cerita pengguna aneh yang masih sering diceritakan ulang. Tulis perbuatannya, lalu tengok kolom kedua. Kalau di sana kamu terpaksa menulis “belum ditanya”, kamu sudah punya tugas untuk sore ini.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w11-36-pertanyaan-yang-membuka-cerita',
    title: 'Pertanyaanmu Membuka Cerita atau Menutupnya?',
    excerpt: 'Dua orang bisa menanyai pengguna yang sama dan pulang dengan hasil yang jauh berbeda. Periksa kebiasaan bertanyamu lewat percakapan yang sudah terjadi.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Buka percakapan terakhirmu dengan seorang pengguna. Hitung kata yang ia tulis setelah setiap pertanyaanmu. Panjang pendeknya jawaban itu sedang bercerita tentang caramu bertanya.',
    sections: [
      { id: 'kumpul', title: 'Bahan yang perlu disiapkan', body:
        p('Ambil tiga percakapan nyata, boleh lewat pesan, telepon, atau catatan kunjungan. Tandai setiap kalimat tanya yang kamu ajukan. Beri huruf P kalau dijawab panjang dan Y kalau dijawab “ya”, “tidak”, atau “oke”.',
          'Jangan memilih percakapan terbaikmu. Percakapan yang terasa seret justru paling banyak mengajari. Kalau belum pernah menyimpan catatan, mulailah dari pesan di ponsel; biasanya masih ada di sana.') +
        p('Hitungan ini hanya cermin, jadi jangan dijadikan nilai. Pertanyaan berhuruf Y kadang memang diperlukan, misalnya untuk memastikan tanggal atau nama. Yang dicari adalah perbandingannya: apakah kamu pernah membuka pintu, atau sejak awal hanya mencocokkan daftar?') },
      { id: 'tanya', title: 'Periksa dengan enam pertanyaan', body:
        ol('Berapa banyak pertanyaanmu yang bisa dijawab dengan satu kata?',
          'Berapa kali kamu menyelipkan jawabannya sendiri? “Karena tombolnya kekecilan ya, Pak?” termasuk.',
          'Apakah kamu menanyakan kejadian yang sudah terjadi, atau meminta orang meramal?',
          'Setelah ia menjawab, berapa lama kamu diam sebelum bicara lagi?',
          'Kapan terakhir kali jawabannya membuatmu terkejut?',
          'Apa yang kamu lakukan dengan hal yang mengejutkan itu?') +
        p('Dua pertanyaan terakhir memeriksa pendengaranmu. Seseorang bisa bertanya dengan sempurna dan tetap hanya mendengar bagian yang membenarkan rencananya.') +
        p('Pertanyaan keempat layak diperiksa dengan jujur. Diam tiga detik terasa sangat lama bagi yang bertanya, sampai kamu tergoda mengisinya dengan contoh jawaban. Padahal pada detik itulah orang sedang mengingat.') },
      { id: 'baca', title: 'Pola dan artinya', body:
        table(['Yang kamu temukan', 'Yang mungkin terjadi', 'Coba ini'],
          ['Hampir semua Y', 'Pertanyaanmu minta persetujuan', 'Awali dengan “ceritakan” atau “bagaimana”'],
          ['Panjang tetapi umum', 'Kamu menanyakan kebiasaan', 'Minta satu kejadian terakhir'],
          ['Panjang lalu mendadak pendek', 'Kamu menyela atau membela diri', 'Hitung sampai lima sebelum menanggapi'],
          ['Tidak pernah terkejut', 'Kamu bertanya untuk memastikan', 'Tanyakan hal yang jawabannya tidak kamu tahu']) +
        p('Pola ketiga sulit dilihat dari teks, tetapi terasa sekali dalam rekaman suara. Orang bercerita, kamu berkata “oh, itu sebenarnya bisa lewat menu”, dan sejak itu ia hanya menjawab seperlunya.') +
        p('Kamu mungkin menemukan lebih dari satu pola. Pilih yang paling sering muncul dan perbaiki itu saja. Mengawasi empat kebiasaan sekaligus akan membuatmu sibuk memikirkan diri sendiri ketika seharusnya mendengarkan.') },
      { id: 'tulis-ulang', title: 'Menulis ulang pertanyaan yang gagal', body:
        p('Bayangkan kamu mewawancarai pengemudi ojek tentang aplikasi pencatat pengeluaran. Pertanyaanmu rapi, dan jawabannya kering.') +
        vs('Topik yang sama, pintu yang berbeda', 'Dijawab satu kata', 'Dijawab dengan cerita',
          ['Aplikasinya gampang dipakai?', 'Tadi pagi isi bensin, dicatatnya gimana?'],
          ['Butuh fitur foto struk?', 'Struk yang kemarin sekarang ada di mana?'],
          ['Sering lupa mencatat?', 'Terakhir lupa, tahunya dari apa?'],
          ['Mau kalau ada pengingat?', 'Jam berapa biasanya sempat pegang HP?']) +
        p('Pertanyaan di sebelah kanan menunjuk benda, waktu, atau tempat. Orang tidak perlu berpikir tentang aplikasi untuk menjawabnya. Ia tinggal mengingat dasbor motornya, tempat tumpukan struk itu terselip di balik kaca.',
          'Bisa jadi dari sana kamu mengetahui bahwa ia mencatat pengeluaran di halaman belakang buku servis, karena buku itu selalu ada di jok. Tidak ada pertanyaan tentang fitur foto yang akan membawamu ke sana.') },
      { id: 'koleksi', title: 'Punya satu pertanyaan andalan', body:
        p('Orang yang pandai menggali cerita biasanya hanya punya sedikit pertanyaan yang dipakai berulang. Pilih satu dari daftar ini dan pakai sampai terasa alami:') +
        ul('“Boleh tunjukkan yang terakhir kali dikerjakan?”',
          '“Apa yang biasanya bikin Ibu berhenti di tengah jalan?”',
          '“Sebelum ada aplikasi ini, pakai apa?”',
          '“Ada yang saya belum tanyakan, tapi menurut Bapak penting?”') +
        p('Pertanyaan terakhir paling baik diajukan ketika kamu sudah menutup buku catatan. Orang sering menyimpan hal terpenting untuk saat percakapan terasa sudah selesai.',
          'Ingat pula batasnya. Cerita yang terbuka bisa sampai ke hal pribadi, seperti utang, sakit, atau masalah keluarga. Kamu tidak wajib menggali semuanya. Terima dengan hormat, jangan dicatat kalau tidak perlu, dan kembalilah ke topik.') },
      { id: 'langkah', title: 'Satu langkah untuk percakapan berikutnya', body:
        p('Tulis pertanyaan andalanmu di kertas kecil dan letakkan di tempat kamu biasa membalas pesan. Pada percakapan berikutnya, ajukan satu kali, lalu diam sampai orangnya benar-benar selesai.',
          'Setelah itu, tulis satu kalimat yang mengejutkanmu, persis seperti ia mengucapkannya. Kalau dalam lima percakapan kertas itu masih kosong, ganti pertanyaannya. Kalau sudah terisi, kamu punya sesuatu yang lebih berharga daripada seratus jawaban “ya, bagus”.') },
    ],
  },
];
