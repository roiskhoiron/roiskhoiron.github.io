import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, anatomy, quad, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w41-07-desainnya-tidak-realistis',
    title: '“Desainnya Tidak Realistis” dan Dua Orang yang Membela Diri',
    excerpt: 'Tiga kata di grup bisa menghentikan kerja sama yang tadinya baik. Lihat mengapa kedua pihak merasa benar, dan bagaimana percakapannya bisa dibuka lagi.',
    tags: ['Komunikasi', 'Kerja tim'],
    lead: 'Kamu benar soal datanya, desainernya benar soal prosesnya, dan layar rapornya tetap rusak. Kebenaran yang dipegang masing-masing pihak kadang justru membuat tidak ada yang bergerak.',
    sections: [
      { id: 'kalimat', title: 'Kalimat yang diketik dalam lima detik', body:
        p('Halaman rapor digital baru dicoba oleh beberapa wali kelas. Kolom mata pelajaran dirancang untuk tulisan sependek “IPA”, sementara di sekolah itu ada “Pendidikan Jasmani, Olahraga, dan Kesehatan”. Nilainya terdorong keluar kertas. Kamu melihat potretnya, merasa sudah mengikuti gambar, dan mengetik cepat.') +
        chat('Di grup yang juga dibaca atasan', 'Dua pesan, lalu tidak ada pesan ketiga.',
          { who: 'Programmer', text: 'Desainnya tidak realistis. Nama mata pelajaran kan panjang-panjang.', me: true },
          { who: 'Desainer', text: 'Itu sudah disetujui dua minggu lalu. Kalau ada masalah, kenapa baru bilang sekarang?' }) +
        p('Isi kedua pesan itu bisa dipertanggungjawabkan. Nama mata pelajaran memang panjang. Rancangannya memang sudah disetujui. Tetapi setelah keduanya terkirim, tidak ada satu orang pun yang tahu apa yang harus dilakukan pada kolom itu.') },
      { id: 'dengar', title: 'Yang ditulis dan yang terdengar', body:
        p('“Tidak realistis” menilai seluruh hasil kerja seseorang dengan satu cap. Tidak disebut bagian mana, untuk data apa, atau seberapa sering. Pembacanya tidak menerima petunjuk perbaikan. Ia hanya menerima nilai, dan nilainya buruk.',
          'Tempatnya memperberat. Di grup yang dibaca atasan, membiarkan penilaian itu tanpa jawaban terasa seperti mengakuinya. Maka balasannya ikut diarahkan kepada penonton: persetujuan, tanggal, siapa yang terlambat bicara.') +
        vs('Satu pesan, dua bacaan', 'Yang kamu maksud', 'Yang terdengar',
          ['Kolomnya terlalu sempit', 'Kamu bekerja tanpa berpikir'],
          ['Datanya lebih panjang', 'Kamu tidak kenal penggunanya'],
          ['Aku butuh keputusan', 'Ini salahmu, bereskan']) },
      { id: 'dua-pembelaan', title: 'Dua pembelaan yang sama kuatnya', body:
        p('Cobalah duduk di kedua kursi. Dari kursimu: gambar diikuti sampai ke titik terkecil. Kalau gambarnya hanya cocok untuk teks pendek, orang yang menggambar yang seharusnya memikirkannya.',
          'Dari kursi desainer: ia menggambar memakai data yang diberikan, dan yang diberikan hanya satu contoh. Programmer melihat isi basis data hampir setiap hari. Kalau tahu nama mata pelajarannya panjang, kenapa diam?',
          'Dua alasan ini tidak saling membatalkan. Keduanya menunjuk celah yang sama dari sisi berlawanan: ' + b('informasi tentang bentuk data ada di satu meja, dan tidak pernah berpindah ke meja lain.') + ' Selama percakapan berputar pada siapa yang benar, celah itu tidak disebut, sehingga akan terulang di layar berikutnya.') },
      { id: 'pernah', title: 'Pertanyaan yang pernah lewat', body:
        p('Sebelum menambah pesan ketiga, buka kembali ingatanmu tentang hari pertama mengerjakan layar itu. Ada kemungkinan besar kamu sempat berpikir, “Kalau tulisannya panjang bagaimana, ya?” Lalu kamu melanjutkan mengukur jarak.',
          'Menemukan ingatan ini tidak enak, dan sangat berguna. Ia mengubah posisimu dari orang yang dirugikan menjadi orang yang ikut memegang sebagian sebabnya. Dari posisi itu, pesan berikutnya bisa ditulis dengan nada yang berbeda.',
          'Hal yang sama berlaku untuk desainer. Mungkin ia pernah bertanya-tanya apakah contoh datanya mewakili, lalu sungkan meminta lebih. Dua orang menyimpan keraguan yang sama dan masing-masing mengira hanya dirinya yang kurang paham.') +
        p('Tidak perlu mencari siapa yang lebih dulu ragu. Yang berguna adalah mengetahui apa yang membuat keraguan itu tertahan. Mungkin tidak ada waktu khusus untuk bertanya, mungkin pertanyaan terakhir dijawab dengan nada kesal. Sebab seperti itu bisa diperbaiki.') },
      { id: 'buka', title: 'Membuka lagi percakapan yang berhenti', body:
        p('Kamu tidak harus menunggu suasananya reda sendiri. Datangi desainernya langsung, atau kirim pesan pribadi, dengan tiga unsur:') +
        ol(b('Akui bagianmu') + ' dalam satu kalimat, tanpa drama. Permintaan maaf yang panjang membuat lawan bicara harus menenangkanmu.',
          b('Tunjukkan masalahnya') + ' lewat gambar: potret layar dengan data yang sulit, di samping rancangannya.',
          b('Minta keputusan bersama') + ', dengan satu pertanyaan yang bisa dijawab.') +
        quote('“Pesanku di grup tadi kurang enak, maaf ya. Sebenarnya hari pertama aku sudah curiga kolomnya sempit, tapi tidak kusampaikan. Ini contoh nama pelajaran yang paling panjang. Menurutmu sebaiknya turun baris atau pakai singkatan resmi sekolah?”') +
        p('Kalau penilaianmu tadi dibaca banyak orang, kabar penyelesaiannya juga perlu sampai ke mereka. Cukup satu baris di grup: “Soal kolom mata pelajaran sudah kami sepakati, teksnya turun baris, selesai besok.”') },
      { id: 'jujur', title: 'Tetap boleh tidak setuju', body:
        p('Semua ini tidak meminta kamu menyimpan keberatan. Ada rancangan yang memang mustahil dibangun dalam waktu yang tersedia, dan itu harus dikatakan dengan terang. Bedanya terletak pada isi kalimatnya. “Bagian peta langsung ini butuh data lokasi yang belum kita punya” bisa ditindaklanjuti. “Tidak realistis” hanya bisa dibantah.',
          'Ada juga rekan yang menjawab ketus walau pesanmu sudah rapi. Kamu tidak mengendalikan bagian itu. Yang bisa kamu pastikan adalah, setelah pesanmu dibaca, selalu tersedia satu hal jelas untuk dikerjakan berdua.') +
        p('Kalau keberatannya besar, sampaikan lebih awal dan sertakan yang masih mungkin dibuat. “Untuk rilis ini kita bisa menampilkan posisi terakhir, peta langsungnya menyusul” memberi desainer bahan untuk menggambar ulang.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w41-08-grup-mendadak-sepi',
    title: 'Pesanmu Terkirim, Grup Mendadak Sepi',
    excerpt: 'Keluhanmu tentang rancangan sudah dibaca semua orang, lalu tidak ada yang membalas. Pahami arti sepinya dan gunakan sepuluh menit berikutnya dengan tepat.',
    tags: ['Komunikasi', 'Kerja tim'],
    lead: 'Dua belas orang sudah membaca. Desainernya sedang mengetik, berhenti, mengetik lagi, lalu hilang. Kamu menatap layar dan mulai menyusun bukti.',
    sections: [
      { id: 'arti', title: 'Membaca sepinya', body:
        p('Grup yang sepi setelah sebuah kritik jarang berarti semua orang setuju. Lebih sering, setiap pembaca sedang memutuskan hal yang sama: ini urusan mereka berdua, sebaiknya aku diam dulu.',
          'Desainer yang kamu sebut hasil kerjanya punya pilihan yang lebih sulit. Menjawab dengan rinci akan terlihat seperti berdebat. Menjawab singkat akan terlihat seperti kalah. Tidak menjawab memberinya waktu. Jadi sepinya itu berisi, dan isinya kebanyakan rasa canggung.',
          'Kamu sendiri mungkin sedang merasa cemas sekaligus benar. Kombinasi itulah yang berbahaya, karena ia mendorongmu menulis pesan kedua yang lebih panjang daripada yang pertama.') +
        p('Orang lain di grup juga sedang belajar sesuatu dari kejadian ini: apakah menyampaikan masalah di sini aman, dan apa yang terjadi kepada orang yang hasil kerjanya kurang. Cara kalian menyelesaikannya akan mereka ingat lebih lama daripada masalah tampilannya.') },
      { id: 'tanda', title: 'Tanda kamu sedang menyusun pembelaan', body:
        p('Perhatikan apa yang sedang kamu buka di layar. Kalau kamu mencari tanggal persetujuan, menggulir percakapan lama, atau memotret kode untuk membuktikan ukurannya sama, kamu sedang mengumpulkan bukti untuk sidang yang belum ada.') +
        ul('Kamu menulis “kan dari awal…” dan merasa perlu mencari pesan pendukungnya.',
          'Kamu menghitung siapa saja yang akan membela pendapatmu.',
          'Kamu berharap ada satu orang senior yang membalas dan memihakmu.',
          'Kamu belum sekali pun menulis bagaimana layarnya sebaiknya diperbaiki.') +
        p('Tanda terakhir paling jelas. Kalau seluruh tenaga habis untuk masa lalu, masalah aslinya masih duduk di tempat semula.') },
      { id: 'menit', title: 'Sepuluh menit yang memulihkan', body:
        story('Setelah pesan itu terkirim', 'Urutannya sengaja dimulai dengan berhenti mengetik.',
          { at: 'Menit 0–2', title: 'Tahan pesan kedua', text: 'Penjelasan tambahan di grup akan dibaca sebagai serangan lanjutan.', tag: 'berhenti dulu' },
          { at: 'Menit 2–4', title: 'Tulis masalahnya satu baris', text: 'Contoh: “Alamat pengiriman tiga baris menutup tombol Bayar.”' },
          { at: 'Menit 4–6', title: 'Periksa bagianmu', text: 'Kapan pertama kali kamu melihatnya? Siapa yang sudah kamu beri tahu?' },
          { at: 'Menit 6–8', title: 'Hubungi orangnya langsung', text: 'Datangi mejanya, telepon, atau kirim pesan pribadi.', mood: 'up' },
          { at: 'Menit 8–10', title: 'Tutup di grup', text: '“Kami bahas berdua dulu, hasilnya kukabari sore ini.”', mood: 'up' }) +
        p('Menit keenam sampai kedelapan terasa paling berat dan paling banyak mengubah keadaan. Di percakapan berdua, tidak ada penonton yang harus diyakinkan.') },
      { id: 'berdua', title: 'Kalimat pertama di percakapan berdua', body:
        p('Kalimat pembuka menentukan apakah lawan bicaramu bersiap membela diri. Jangan mulai dari “maksudku tadi…”, karena itu mengajaknya kembali membahas pesan yang menyakitkan. Mulai dari hal yang bisa dilihat bersama.') +
        chat('Pesan pribadi, lima menit kemudian', 'Satu pengakuan pendek, satu gambar, satu pertanyaan.',
          { who: 'Programmer', text: 'Tadi seharusnya aku tanya kamu dulu, maaf. Boleh lihat ini sebentar?', me: true },
          { who: 'Programmer', text: '[potret alamat tiga baris menutup tombol Bayar]', me: true },
          { who: 'Desainer', text: 'Oh, sampai menutup tombol. Alamatnya bisa sepanjang itu?' },
          { who: 'Programmer', text: 'Bisa, terutama yang pakai patokan. Enaknya tombolnya ikut turun atau alamatnya diringkas?', me: true }) +
        p('Baris ketiga adalah titik baliknya. Desainer berhenti membahas dirinya dan mulai membahas layarnya. Kamu akan mengenalinya dari pertanyaan yang ia ajukan.') +
        p('Kalau ia tidak langsung membalas, beri waktu. Orang yang baru dikritik di depan umum mungkin butuh jeda sebelum bisa melihat gambar dengan tenang. Jangan mengirim tiga pesan susulan. Lanjutkan pekerjaan lain, lalu tanyakan sekali lagi setelah beberapa jam, tetap tentang layarnya.') },
      { id: 'terima', title: 'Kalau kamu yang menerima keluhannya', body:
        p('Suatu hari posisinya bisa terbalik. Seseorang menulis di grup bahwa kodemu “tidak masuk akal”. Dorongan untuk membela diri akan sama besarnya. Balasan yang paling menolong biasanya meminta contoh:') +
        quote('“Boleh kirim layar yang bermasalah? Aku mau lihat datanya.”') +
        p('Pertanyaan itu mengubah cap menjadi kejadian. Ia juga memberi jalan keluar yang terhormat bagi si pengirim, yang mungkin sudah menyesal sejak menekan tombol kirim.') +
        p('Setelah contohnya datang, sebut dulu bagian yang memang benar. “Betul, tombolnya tertutup” hanya satu kalimat, dan langsung menurunkan suhu percakapan. Penjelasan tentang kenapa itu terjadi bisa menyusul, kalau masih ada yang membutuhkannya. Sering kali tidak ada.') },
      { id: 'kapan', title: 'Kapan grup memang tempatnya', body:
        p('Tidak semua hal harus pindah ke percakapan pribadi. Kalau layar pembayaran rusak dan pesanan sedang gagal, umumkan di grup secepatnya. Orang lain perlu tahu supaya bisa bertindak. Sampaikan gejalanya dan akibatnya, simpan sebab dan orangnya untuk nanti.',
          'Keputusan yang mengenai banyak bagian juga sebaiknya terbuka, supaya alasannya bisa dibaca kemudian. Pembahasan mentahnya boleh berdua, sedangkan hasilnya kembali ke grup.',
          'Lalu untuk pesan yang terlanjur terkirim hari ini, jangan dihapus diam-diam. Orang sudah membacanya. Satu kalimat penutup yang tenang lebih memulihkan daripada jejak pesan yang hilang.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w41-09-keraguan-tiga-detik',
    title: 'Keraguan Tiga Detik yang Layak Dikirim Hari Itu Juga',
    excerpt: '“Kalau datanya begini bagaimana, ya?” sering lewat begitu saja saat mengetik. Nilainya paling tinggi pada hari ia muncul, lalu terus menyusut.',
    tags: ['Komunikasi', 'Kebiasaan kerja'],
    lead: 'Pertanyaan paling berguna tentang sebuah layar sering muncul di kepala orang yang sedang mengetik kodenya. Umurnya tiga detik, lalu tertimpa urusan jarak dan warna.',
    sections: [
      { id: 'pikiran', title: 'Pikiran kecil yang tepat waktu', body:
        p('Kamu sedang memasang nama menu pada aplikasi kasir warung. Kotaknya muat untuk “Es Teh”. Di sela mengetik terlintas: kalau menunya “Nasi Goreng Kampung Spesial Telur Dua” bagaimana? Kamu mengernyit sebentar, lalu lanjut ke tombol berikutnya.',
          'Pikiran itu kecil, tetapi datang dari posisi yang istimewa. Kamu sedang memegang gambar di satu tangan dan data di tangan lain. Tidak banyak orang dalam tim yang berada di titik itu. Kalau kamu tidak meneruskannya, kemungkinan besar belum ada orang lain yang melihatnya.') },
      { id: 'susut', title: 'Harga pertanyaan yang sama terus berubah', body:
        p('Isi pertanyaannya tidak berubah dari hari ke hari. Yang berubah adalah keadaan di sekitarnya: berapa banyak yang sudah dibangun, siapa yang sudah menyetujui, dan bagaimana kalimatnya terdengar.') +
        table(['Kapan disampaikan', 'Yang perlu diubah', 'Terdengar seperti'],
          ['Hari pertama', 'Beberapa garis di gambar', 'Pertanyaan'],
          ['Setelah kodenya jadi', 'Gambar dan satu layar', 'Masukan'],
          ['Setelah dicoba warung', 'Gambar, kode, dan jadwal', 'Koreksi'],
          ['Setelah ada keluhan', 'Semuanya, sambil ditunggu orang', 'Tuduhan']) +
        p('Prinsipnya: ' + b('keraguan paling murah pada saat ia lahir.') + ' Menunda tidak membuatnya lebih matang. Kamu hanya menambah jumlah hal yang harus dibongkar dan jumlah orang yang bisa tersinggung.') },
      { id: 'tertahan', title: 'Mengapa kita menahannya', body:
        p('Ada beberapa alasan, dan hampir semuanya terdengar sopan:') +
        ul('“Pasti sudah dipikirkan.” Kamu mengira orang lain punya informasi yang sebenarnya hanya ada di layarmu.',
          '“Nanti dikira rewel.” Kamu membayangkan reaksi terhadap sepuluh pertanyaan, padahal baru punya satu.',
          '“Aku belum yakin.” Justru karena belum yakin, bentuknya cocok sebagai pertanyaan.',
          '“Tanggung, selesaikan dulu bagian ini.” Lalu bagian ini selesai, dan keraguannya sudah hilang.') +
        p('Alasan keempat paling sering menang, karena tidak pernah terasa sebagai keputusan. Ingatanmu memang tidak dirancang untuk menyimpan pikiran sepintas sambil mengerjakan hal lain.') +
        p('Perhatikan bahwa tidak satu pun alasan itu berkaitan dengan isi pertanyaannya. Semuanya tentang perasaanmu saat mengajukannya. Karena itu, cara paling ampuh untuk mengatasinya adalah mengecilkan rasa berat saat menyampaikan. Pesan dua baris yang dikirim pada jam yang sama setiap sore tidak terasa seperti peristiwa besar, baik bagimu maupun bagi penerimanya.') },
      { id: 'cara', title: 'Tangkap dulu, sampaikan sebelum pulang', body:
        p('Kamu tidak perlu menghentikan pekerjaan setiap kali ragu. Pisahkan menangkap dari menyampaikan.') +
        cycle('Perjalanan satu keraguan', 'Menangkapnya butuh beberapa detik. Menyampaikannya bisa dikumpulkan sekali sehari.', 'Hari ini',
          ['Tangkap.', 'Tulis satu baris di kertas: “menu panjang?”'],
          ['Lanjutkan.', 'Kembali mengetik, pikiranmu sudah aman.'],
          ['Saring.', 'Sore hari, buang yang ternyata sudah terjawab.'],
          ['Kirim.', 'Satu pesan pendek dengan contoh datanya.']) +
        p('Saringan sore hari penting. Dari lima catatan, biasanya beberapa sudah terjawab setelah kamu melihat layar lain, dan sisanya cukup sedikit untuk dibaca desainer sambil minum kopi.',
          'Kalimatnya boleh ringan: “Tadi terlintas, kalau nama menunya sepanjang ini, sebaiknya turun baris atau dipotong? Kalau belum sempat, kupasang turun baris dulu.” Tambahan terakhir membuat pekerjaanmu tidak berhenti menunggu.') +
        p('Kalau kamu bekerja berjauhan, sepakati satu tempat tetap untuk catatan sore ini, misalnya satu utas untuk setiap layar. Desainer tahu di mana mencarinya, dan jawabannya tidak tercecer di antara obrolan makan siang. Setelah beberapa pekan, utas itu juga memperlihatkan pola: jenis data apa yang paling sering membuatmu ragu, dan keadaan mana yang sebaiknya digambar sejak awal.') },
      { id: 'dapur', title: 'Tukang masak dan garam pertama', body:
        p('Di dapur katering, tukang masak yang mencium bau agak aneh pada santan tidak menunggu sampai seratus kotak terisi. Ia bilang saat itu juga: “Ini masih segar, kan? Coba cium.” Mungkin ternyata tidak apa-apa. Biaya bertanya hanya beberapa detik.',
          'Kalau ia diam dan ternyata santannya memang basi, kalimat yang sama setelah kotak dibagikan berubah maknanya: “Sebenarnya tadi aku sudah curiga.” Orang di sekitarnya akan mendengar pengakuan, dan bertanya kenapa ia diam. Pengetahuannya sama, tetapi kesempatan untuk memakainya sudah lewat.') },
      { id: 'batas', title: 'Keraguan yang boleh dilepas', body:
        p('Tidak setiap pikiran sepintas perlu menjadi pesan. Selera warna, dugaan tentang fitur yang belum direncanakan, atau hal yang bisa kamu periksa sendiri dalam satu menit cukup kamu urus sendiri. Kalau semuanya diteruskan, yang penting tenggelam.',
          'Ukuran sederhananya: apakah jawabannya akan mengubah sesuatu yang dilihat pengguna, dan apakah orang lain yang lebih berhak menjawab? Dua kali ya berarti kirim hari ini. Sisanya boleh tinggal di kertas, lalu dibuang bersama kertasnya.',
          'Coba lihat lagi pekerjaanmu tadi pagi. Adakah satu “kalau begini bagaimana, ya?” yang sudah kamu lewatkan? Kalau masih ingat, ia belum terlambat.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w41-10-desainer-pasti-tahu-datanya',
    title: 'Mitos: Desainer Pasti Tahu Datanya Seperti Apa',
    excerpt: 'Kolom kosong dan alamat aneh terasa seperti pengetahuan umum karena kamu melihatnya setiap hari. Dari meja desainer, semua itu sering tidak terlihat.',
    tags: ['Desain', 'Kerja tim'],
    lead: 'Coba tanyakan kepada desainermu: “Contoh data apa yang kamu terima waktu menggambar layar ini?” Jawabannya sering hanya satu baris, dan baris itu sudah dirapikan orang.',
    sections: [
      { id: 'umum', title: 'Pengetahuan yang terasa umum', body:
        p('Kalau kamu bekerja dengan data pelanggan bank, kamu sudah lama berhenti kaget. Nama ditulis huruf besar semua. Alamat berisi patokan pohon mangga. Tanggal lahir tahun 1900 karena seseorang dulu mengisinya asal. Kolom pekerjaan bertuliskan tanda strip.',
          'Setelah beberapa bulan, semua itu tidak lagi terasa sebagai informasi. Rasanya seperti tahu bahwa hujan itu basah. Di situlah mitosnya tumbuh: kamu lupa bahwa kamu pernah tidak tahu.',
          'Maka ketika rancangan baru menampilkan alamat rapi satu baris, kesimpulan tercepatmu adalah desainernya mengabaikan kenyataan. Padahal kenyataan itu mungkin belum pernah sampai ke mejanya.') },
      { id: 'pandangan', title: 'Apa yang terlihat dari tiap meja', body:
        p('Setiap peran melihat sisi berbeda dari aplikasi yang sama. Tidak ada yang melihat semuanya.') +
        table(['Meja', 'Biasa dilihat', 'Jarang dilihat'],
          ['Programmer', 'Isi basis data, pesan gagal, kolom kosong', 'Orang yang bingung di depan layar'],
          ['Desainer', 'Alur, kebiasaan pengguna, tata letak', 'Bentuk data sebenarnya'],
          ['Layanan nasabah', 'Keluhan dan salah paham', 'Sebab di belakang layar'],
          ['Manajer produk', 'Tujuan dan angka pemakaian', 'Keadaan pinggiran satu per satu']) +
        p('Lihat kolom kanan pada baris pertama. Desainer pun bisa heran kenapa programmer tidak tahu bahwa orang mengira tombol abu-abu itu mati. Ketidaktahuan ini berlaku dua arah, dan sama-sama tidak disengaja.') },
      { id: 'jalan', title: 'Bagaimana contoh rapi itu sampai ke sana', body:
        p('Telusuri perjalanan data contoh. Seseorang meminta satu contoh nasabah untuk keperluan rancangan. Orang yang dimintai memilih yang lengkap, karena yang setengah kosong terasa tidak pantas dikirim. Namanya diganti agar sopan, alamatnya diringkas agar muat di pesan.',
          'Setiap langkah punya niat baik, dan setiap langkah membuang sedikit kerumitan. Yang tiba di meja desainer adalah versi terbaik dari kenyataan, tanpa keterangan bahwa itu versi terbaik.') +
        quote('“Ini contohnya ya. Yang ini paling lengkap, jadi enak buat digambar.”') +
        p('Kalimat itu terdengar membantu. Bagi rancangan, separuh keduanya adalah peringatan.') +
        p('Kamu bisa memutus rantai ini di titik mana pun. Saat ada yang meminta contoh, kirim tiga: yang lengkap, yang setengah kosong, dan yang paling panjang. Beri keterangan pendek mana yang paling sering ditemui. Tambahan kerjanya beberapa menit, dan orang di ujung rantai akhirnya tahu bahwa kenyataan punya lebih dari satu rupa.') },
      { id: 'biaya', title: 'Yang dibayar kalau mitos ini dibiarkan', body:
        ul('Rancangan terus digambar untuk data terbaik, dan kerusakan yang sama muncul di setiap layar baru.',
          'Programmer mulai menganggap desainer ceroboh, lalu berhenti memberi masukan.',
          'Desainer menganggap programmer suka mengeluh terlambat, lalu berhenti bertanya.',
          'Nasabah mendapat layar yang diperbaiki sepotong demi sepotong, setelah mereka sendiri mengalaminya.') +
        p('Yang paling mahal adalah dua baris tengah. Layar bisa dibetulkan dalam beberapa hari. Anggapan tentang rekan kerja bertahan jauh lebih lama.') },
      { id: 'ganti', title: 'Keyakinan pengganti: yang melihat, memperlihatkan', body:
        p('Anggap saja begini: ' + b('orang yang paling dekat dengan data bertugas membawanya ke meja yang jauh dari data.') + ' Pembagian ini mengikuti posisi, dan kerajinan tidak ada hubungannya.',
          'Bentuk praktisnya sederhana. Siapkan ringkasan bentuk data untuk satu layar, tanpa membawa data nasabah siapa pun:') +
        checks('Kartu bentuk data untuk satu layar',
          'Teks terpendek dan terpanjang yang pernah ada, dalam jumlah huruf.',
          'Kolom yang sering kosong, dengan perkiraan seberapa sering.',
          'Dua atau tiga bentuk ganjil, ditulis ulang dengan isi karangan.',
          'Kolom yang isinya dipercaya, dan yang isinya sering asal.') +
        p('Empat baris itu bisa kamu tulis dalam seperempat jam. Kirim sebelum rancangan dimulai dan sebutkan bahwa kamu senang ditanya lagi. Banyak desainer akan mulai memintanya sendiri setelah menerima satu.') +
        p('Satu kartu cukup untuk satu layar. Jangan menyerahkan salinan seluruh struktur basis data dengan harapan desainer menemukan sendiri yang penting. Nama kolom dan tipe data menjawab pertanyaan programmer. Desainer membutuhkan terjemahannya: seberapa banyak, seberapa sering kosong, dan mana yang benar-benar dibaca nasabah.') },
      { id: 'benar', title: 'Kapan desainernya memang sudah tahu', body:
        p('Di beberapa tim, desainer punya akses ke data tiruan yang lengkap, rutin duduk bersama petugas lapangan, atau sudah bertahun-tahun menangani produk yang sama. Ia mungkin tahu bentuk datanya lebih baik daripada kamu yang baru bergabung. Mengiriminya kuliah tentang nama panjang akan terasa merendahkan.',
          'Ada cara mudah mengetahuinya: tanyakan. “Untuk layar ini, perlu kukirimi contoh data yang aneh-aneh, atau kamu sudah punya?” Kalau sudah punya, kamu malah bisa meminjam daftarnya. Kalau belum, kamu baru saja menawarkan sesuatu yang selama ini tidak ia tahu bisa diminta.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w41-11-keluhan-jadi-pesan-terjawab',
    title: 'Mengubah Keluhan Desain Menjadi Pesan yang Bisa Dijawab',
    excerpt: 'Susun ulang “ini tidak realistis” dengan tiga bagian: yang terlihat, seberapa luas, dan pilihannya. Contoh lengkap memakai halaman jadwal bioskop.',
    tags: ['Komunikasi', 'Desain'],
    lead: 'Desainer yang menerima pesanmu harus bisa membuka gambar, menunjuk bagiannya, dan menjawab dalam satu kali baca. Kalau ia masih harus bertanya “maksudnya yang mana?”, pesannya belum selesai.',
    sections: [
      { id: 'mentah', title: 'Mulai dari keluhan mentahnya', body:
        p('Contoh kerja kali ini halaman jadwal bioskop. Setiap film mendapat satu baris: poster kecil, judul, dan deretan jam tayang. Saat dicoba, judul panjang mendorong jam tayang keluar layar, dan yang pertama terlintas di kepalamu adalah “desainnya tidak realistis”.',
          'Tulis saja kalimat itu di catatan pribadi. Jangan malu, itu bahan mentahnya. Sekarang tanyakan tiga hal kepadanya: apa yang membuatmu berpikir begitu, seberapa sering terjadi, dan kamu ingin orangnya memilih apa?') },
      { id: 'tiga', title: 'Tiga bagian yang menggantikannya', body:
        anatomy('Pesan yang siap dijawab', 'Masing-masing bagian menghilangkan satu pertanyaan balik.',
          ['Judul lebih dari 30 huruf mendorong jam tayang keluar layar, ini potretnya.', 'Yang terlihat. Siapa pun yang membuka gambarnya akan setuju bahwa itu terjadi.'],
          ['Dari 14 film pekan ini, 5 terkena.', 'Seberapa luas. Desainer bisa menimbang apakah layak mengubah tata letak.'],
          ['Judulnya turun baris, atau jamnya pindah ke bawah?', 'Pilihan. Ia bisa menjawab dengan satu kata, atau menawarkan cara ketiga.']) +
        p('Angka 14 dan 5 di sana hanya contoh, pakai hitunganmu sendiri. Perhatikan bahwa kata “desain” tidak muncul. Kamu melaporkan kejadian pada layar, dan membiarkan orang yang menerima menarik kesimpulan tentang rancangannya.') },
      { id: 'kerjakan', title: 'Mengerjakannya langkah demi langkah', body:
        ol(b('Potret dua keadaan.') + ' Satu judul pendek yang baik, satu judul panjang yang rusak. Pasangan ini langsung memperlihatkan bedanya.',
          b('Tandai bagiannya.') + ' Satu lingkaran cukup. Tanpa tanda, mata orang akan tersesat ke poster.',
          b('Cari batasnya.') + ' Tambah huruf sedikit demi sedikit sampai rusak. Di contoh ini mulai di huruf ke-31.',
          b('Hitung sebarannya.') + ' Lihat daftar film yang ada, atau hitung lewat basis data. Untuk judul, misalnya: ' + c('WHERE CHAR_LENGTH(judul) > 30') + '.',
          b('Coba dua pilihan.') + ' Cukup kasar, supaya kamu tahu keduanya bisa dibangun.',
          b('Tulis dan kirim') + ' langsung ke desainernya.') +
        p('Langkah kelima mencegah hal yang memalukan: menawarkan pilihan yang ternyata tidak bisa kamu kerjakan. Kalau satu pilihan jauh lebih mahal, sebutkan. “Yang kedua butuh tambahan sehari” adalah informasi yang layak ia ketahui sebelum memilih.') +
        p('Kalau kamu tidak sempat menghitung sebarannya, tulis dengan jujur: “Belum kuhitung, tapi di halaman pertama sudah ada dua.” Perkiraan yang diakui sebagai perkiraan jauh lebih berguna daripada kata “sering” atau “banyak”, karena desainer tahu seberapa kuat ia boleh bersandar kepadanya.') },
      { id: 'jadi', title: 'Pesan jadinya', body:
        quote('“Halo, soal jadwal film. Judul lebih dari 30 huruf mendorong jam tayang keluar layar, potretnya kulampirkan (yang baik di kiri, yang rusak di kanan). Pekan ini kena 5 dari 14 film. Menurutmu lebih baik judulnya turun jadi dua baris, atau jam tayang selalu ditaruh di bawah judul? Dua-duanya bisa, yang kedua tambah kira-kira setengah hari. Aku lanjut halaman kursi dulu, jadi belum mendesak sampai besok siang.”') +
        p('Kalimat terakhir sering menolong. Desainer tahu ia tidak sedang ditunggu, dan juga tahu kapan jawabannya mulai menahan pekerjaanmu.') +
        p('Bandingkan dengan keluhan mentah di awal. Masalahnya sama, kekesalannya sudah tidak ikut terkirim. Desainer bisa membalas “yang kedua saja, jamnya memang lebih penting” sambil berdiri mengantre kopi. Jawaban sependek itu mungkin karena semua pekerjaan memahami sudah kamu selesaikan lebih dulu di pihakmu. Setelah dijawab, salin keputusannya ke tiket, supaya alasan jam tayang ada di bawah tidak hilang bersama percakapannya.') },
      { id: 'templat', title: 'Templat dan pemeriksaan sebelum kirim', body:
        quote('“[Bagian layar] [yang terjadi] kalau [bentuk data]. Potretnya kulampirkan. Kena [seberapa banyak]. Enaknya [pilihan A] atau [pilihan B]? Aku butuh jawabannya sebelum [waktu].”') +
        checks('Sebelum menekan kirim',
          'Ada gambar, dan bagian bermasalahnya ditandai.',
          'Bentuk datanya disebut, tanpa data pribadi orang sungguhan.',
          'Ada perkiraan seberapa luas, atau pengakuan bahwa belum dihitung.',
          'Ada satu pertanyaan yang bisa dijawab pendek.',
          'Tidak ada kata sifat tentang rancangan atau perancangnya.',
          'Penerimanya desainer itu sendiri, belum seluruh grup.') },
      { id: 'kecuali', title: 'Ketika bentuk ini perlu diubah', body:
        p('Kalau kamu tidak punya usulan, jangan mengarang pilihan supaya templatnya penuh. Tulis saja, “Aku belum ketemu cara yang enak, boleh kita lihat bareng lima menit?” Desainer sering lebih senang diajak sejak awal daripada diberi dua pilihan yang sama-sama kurang pas.',
          'Kalau kerusakannya menghalangi pembelian saat ini juga, balik urutannya. Perbaiki seaman mungkin dulu, umumkan, lalu ajak bicara soal bentuk akhirnya. Templat ini untuk hal yang masih punya waktu untuk dipikirkan.',
          'Dan kalau satu masalah sudah tiga kali dibahas lewat pesan, berhenti mengetik. Datangi mejanya atau telepon. Beberapa hal selesai dalam dua menit ketika kalian melihat layar yang sama.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w41-12-kalimat-yang-membungkam',
    title: 'Kalimat Apa yang Membuat Rekanmu Berhenti Menjawab?',
    excerpt: '“Kan sudah disetujui.” “Itu bukan bagianku.” Tinjau satu percakapan yang mati di tengah jalan, lalu tulis versi kedua dari kalimatmu sendiri.',
    tags: ['Komunikasi', 'Refleksi'],
    lead: 'Pilih satu percakapan kerja yang pernah berhenti tiba-tiba. Ingat kalimat terakhir sebelum semua orang diam, dan ingat juga siapa yang mengucapkannya.',
    sections: [
      { id: 'ingat', title: 'Pertanyaan pertama: apa kalimat persisnya?', body:
        p('Tuliskan sedekat mungkin dengan aslinya. Ingatan kita suka memperhalus kalimat sendiri dan mempertajam kalimat orang lain, jadi buka percakapannya kalau masih ada. Lalu cocokkan dengan jenisnya:') +
        table(['Bunyi kalimatnya', 'Yang ditutupnya'],
          ['“Tidak realistis.”', 'Rincian. Orang tidak tahu bagian mana yang dimaksud.'],
          ['“Kan sudah disetujui.”', 'Waktu. Informasi baru dianggap datang terlambat.'],
          ['“Itu bukan bagianku.”', 'Bantuan. Masalahnya kehilangan pemilik.'],
          ['“Dari dulu juga begitu.”', 'Alasan. Kebiasaan dipakai sebagai jawaban.'],
          ['“Ya sudah, terserah.”', 'Keberatan. Persetujuannya kosong.']) +
        p('Baris terakhir menarik karena bunyinya seperti mengalah. Setelah “terserah”, pekerjaan memang berjalan lagi, tetapi satu orang sudah berhenti ikut memikirkannya.') },
      { id: 'butuh', title: 'Pertanyaan kedua: apa yang sedang kamu lindungi?', body:
        p('Kalimat penutup jarang lahir dari niat buruk. Biasanya ada sesuatu yang terasa terancam. Kalau kalimat itu milikmu, pilih yang paling mendekati:') +
        ul(b('Waktuku.') + ' Kamu sudah penuh, dan satu perubahan lagi terasa mustahil. Yang perlu diucapkan sebenarnya: “Aku baru bisa mengerjakannya hari Kamis.”',
          b('Hasil kerjaku.') + ' Kritiknya terasa mengenai dirimu. Yang perlu diucapkan: “Bagian mana yang tidak jalan? Aku mau lihat.”',
          b('Kesepakatan.') + ' Kamu takut semua keputusan dibuka lagi. Yang perlu diucapkan: “Kita ubah bagian ini saja, sisanya tetap.”',
          b('Batas tugasku.') + ' Kamu pernah menanggung terlalu banyak. Yang perlu diucapkan: “Aku bantu cari orang yang tepat.”') +
        p('Kebutuhan di balik kalimat itu sah. Bentuk kedua menyampaikannya dengan utuh, dan lawan bicaramu masih punya sesuatu untuk dijawab.') },
      { id: 'penerima', title: 'Pertanyaan ketiga: kalau kamu yang terdiam?', body:
        p('Mungkin ingatanmu berisi kejadian sebaliknya. Seseorang mengatakannya kepadamu dan kamu memilih diam. Apa yang terjadi pada hal yang ingin kamu sampaikan?') +
        quad('Setelah kamu berhenti menjawab', 'Kotak yang disorot paling layak dibuka lagi: masalahnya masih ada dan tidak ada yang tahu.',
          ['Kamu sampaikan ke orang lain', 'Kamu simpan sendiri'], ['Masalahnya masih ada', 'Masalahnya sudah lewat'],
          [['Berputar', 'Dibahas di belakang, belum selesai'], ['Terkubur', 'Hanya kamu yang tahu'], ['Pelajaran', 'Bisa diceritakan dengan tenang'], ['Lepaskan', 'Tidak perlu diungkit']], 1) +
        p('Kalau jawabanmu ada di kotak kanan atas, kamu masih memegang informasi yang berguna bagi tim. Diammu waktu itu bisa dimengerti. Kabar baiknya, masalah yang sama bisa disampaikan ulang di hari yang lebih tenang.') +
        p('Perhatikan juga berapa lama diam itu berlangsung. Diam selama satu sore biasanya hanya butuh jeda. Diam yang sudah berbulan-bulan sering berubah menjadi kebiasaan: kamu tidak lagi memberi masukan kepada orang itu, walau topiknya sama sekali berbeda.') },
      { id: 'versi', title: 'Pertanyaan keempat: bagaimana versi keduanya?', body:
        p('Sekarang tulis ulang. Pertahankan masalah yang ingin disampaikan, ganti bentuknya. Contoh dari percakapan tentang formulir pendaftaran posyandu:') +
        vs('Dua versi dari hari yang sama', 'Versi pertama', 'Versi kedua',
          ['“Kan sudah disetujui.”', '“Gambarnya sudah disetujui, tapi kolom ini belum terpikir. Kita tambah sekarang atau setelah uji coba?”'],
          ['“Itu bukan bagianku.”', '“Aku tidak memegang bagian itu. Coba ke tim data, sekalian kukirim potretnya.”'],
          ['“Tidak realistis.”', '“Nama ibu lima kata tidak muat di sini. Enaknya bagaimana?”']) +
        p('Versi keduanya selalu lebih panjang, dan itu wajar. Kalimat penutup pendek karena ia membuang semua hal yang dibutuhkan orang untuk membalas.') +
        p('Baca versi keduamu dengan suara keras. Kalau terdengar seperti surat resmi, sederhanakan sampai mirip caramu berbicara sehari-hari. Rekanmu akan langsung merasakan kalimat yang dihafal. Yang ingin dijaga hanya satu unsur: di ujung kalimat, masih ada sesuatu yang bisa ia jawab, pilih, atau kerjakan.') },
      { id: 'ukur', title: 'Yang terungkap dari jawabanmu', body:
        ul('Kalau kamu mudah mengingat kalimat orang lain dan sulit mengingat kalimatmu sendiri, tanyakan kepada satu rekan yang kamu percaya. Siapkan diri untuk mendengarnya tanpa menjelaskan.',
          'Kalau kalimat yang sama muncul di beberapa orang, mungkin itu kebiasaan tim. Cara mengubahnya adalah menyepakati penggantinya bersama.',
          'Kalau kamu tidak menemukan satu pun, perhatikan pesan yang tidak pernah dibalas pekan ini. Diamnya sering ada di sana.') +
        p('Tidak semua percakapan yang berhenti perlu dihidupkan. Kadang orang diam karena memang sudah cukup jelas, atau karena sedang makan siang. Yang kamu cari adalah percakapan yang berhenti sementara masalahnya masih berjalan.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pilih satu percakapan dari jawabanmu yang masalahnya masih ada. Kirim versi keduanya, walau terlambat. Kamu boleh membukanya dengan jujur: “Waktu itu jawabanku menutup pembicaraan. Boleh kita lihat lagi yang ini?”',
          'Setelah itu simpan satu kalimat pengganti di tempat yang mudah kamu lihat, cukup satu, yaitu untuk kalimat yang paling sering keluar dari mulutmu sendiri ketika sedang lelah.') },
    ],
  },
];
