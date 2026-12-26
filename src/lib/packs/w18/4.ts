import { p, ul, ol, b, quote, table, vs, checks, story, chat, hub, anatomy, dots, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w18-19-satu-nama-pemegang-kendali',
    title: 'Satu Nama yang Memegang Kendali Saat Semua Bergerak',
    excerpt: 'Ketika sistem macet, menambah orang belum tentu menambah hasil. Satu orang yang berhenti membongkar dan mulai mengatur bisa menenangkan seluruh tim.',
    tags: ['Insiden', 'Kerja Tim'],
    lead: 'Ada menit yang aneh di setiap gangguan besar: semua orang sudah bekerja keras, tetapi tidak seorang pun bisa menjawab apa yang sedang dilakukan. Menit itu berakhir ketika satu orang menyebut namanya sendiri.',
    sections: [
      { id: 'ramai', title: 'Ramai, dan tidak ada yang tahu', body:
        p('Pukul delapan pagi, pendaftaran online sebuah klinik berhenti memberi nomor antrean. Ruang tunggu penuh, petugas loket menelepon, dan grup timmu mendadak hidup.',
          'Dua programmer membuka catatan server yang sama tanpa saling tahu. Seorang lagi mengusulkan server dinyalakan ulang. Tidak ada yang menjawab, jadi separuh tim mengira usul itu sudah dijalankan dan separuh lagi mengira ditolak. Petugas loket bertanya apakah pasien boleh didaftar di kertas. Ia mendapat dua jawaban: boleh, dan tunggu dulu.',
          'Kalau dilihat dari luar, tim ini cekatan. Semua layar menyala dan semua jari mengetik. Yang hilang adalah satu tempat di mana semua kabar bertemu.') },
      { id: 'kendali', title: 'Apa yang sebenarnya dipegang', body:
        p('Pemegang kendali adalah orang yang untuk sementara melepas pekerjaan teknis supaya bisa melihat keseluruhan. Di banyak tim peran ini disebut ' + b('incident commander') + '. Namanya boleh terdengar gagah, isinya sederhana.') +
        hub('Empat hal yang lewat satu orang', 'Ia tidak mengerjakan semuanya. Ia memastikan semuanya punya pemilik.', 'Pemegang kendali', 'tangan bebas dari kode',
          ['Tugas', 'siapa mengerjakan apa'],
          ['Temuan', 'apa yang baru diketahui'],
          ['Keputusan', 'apa yang boleh diubah'],
          ['Kabar', 'apa yang dikatakan ke luar']) +
        p('Ada satu syarat yang mudah terlewat: semua orang harus tahu bahwa ia memegang keempatnya. Kendali yang diambil diam-diam tidak menolong siapa pun. Petugas loket tetap akan bertanya ke tiga orang, dan programmer tetap akan menyalakan ulang server tanpa bilang, karena tidak ada yang memberi tahu bahwa sekarang ada pintunya.') },
      { id: 'umumkan', title: 'Mengambilnya cukup dengan satu pesan', body:
        p('Kamu tidak perlu menunggu ditunjuk. Kalau belum ada yang mengatur dan kamu melihat kekacauannya, kamulah calon yang paling siap. Tulis di grup yang dibaca semua orang:') +
        quote('“Mulai 08.12 saya pegang kendali sampai ini selesai. Saya tidak akan membuka kode. Temuan dan usulan perubahan lewat saya dulu.”') +
        p('Kalimat kedua terdengar seperti pengakuan kelemahan, padahal itu bagian terpenting. Dengan mengatakannya, kamu berjanji tidak akan menghilang ke dalam catatan server selama dua puluh menit. Tim jadi tahu ada seseorang yang pasti membalas.',
          'Sesudah itu bagikan tugas dengan nama. “Tolong ada yang cek antrean” biasanya menghasilkan dua kemungkinan: tiga orang mengecek, atau tidak ada. Sebut orangnya, sebut hasil yang ditunggu, dan sebut kapan ia harus melapor walaupun belum menemukan apa pun.') },
      { id: 'sesudah', title: 'Yang berubah dalam lima menit berikutnya', body:
        p('Belum ada satu baris pun yang diperbaiki, tetapi suasananya sudah lain.') +
        table(['Pertanyaan', 'Sebelum', 'Sesudah'],
          ['Server jadi dinyalakan ulang?', 'Tidak ada yang yakin', 'Belum, ditahan sampai catatannya disalin'],
          ['Pasien didaftar di kertas?', 'Dua jawaban berbeda', 'Ya, mulai sekarang, di semua loket'],
          ['Siapa membaca catatan server?', 'Dua orang, diam-diam', 'Satu orang, melapor 08.25'],
          ['Yang lain mengerjakan apa?', 'Ikut membaca', 'Mendaftar perubahan sejak kemarin']) +
        p('Perhatikan baris pertama. Menyalakan ulang server kadang menyelesaikan gejala, tetapi bisa menghapus jejak yang hanya ada di memori. Usul semacam itu perlu dijawab dengan tegas, ya atau tidak, oleh seseorang yang tahu konteksnya.') },
      { id: 'putusan', title: 'Memutuskan dengan informasi setengah', body:
        p('Bagian tersulit dari peran ini datang ketika dua temuan bertabrakan. Satu orang berkata basis data penuh, yang lain berkata jaringannya yang lambat. Pemegang kendali tidak perlu tahu siapa yang benar. Ia perlu memilih pemeriksaan mana yang paling cepat membedakan keduanya, lalu menyebut siapa yang melakukannya.',
          'Ia juga menimbang usul dari sisi kemudahan membatalkannya. Mencatat pasien di kertas bisa dihentikan kapan saja, jadi boleh langsung disetujui. Menghapus antrean yang tersangkut tidak bisa ditarik kembali, jadi butuh bukti lebih kuat. Dengan ukuran itu, orang yang tidak hafal kodenya pun bisa mengambil keputusan yang masuk akal.',
          'Setiap keputusan ditulis di grup yang sama, satu baris, dengan jamnya. Besok, baris-baris itu menjadi catatan kejadian yang tidak perlu disusun dari ingatan.') },
      { id: 'pindah', title: 'Kendali boleh berpindah tangan', body:
        p('Memegang kendali melelahkan. Setelah beberapa jam, penilaian orang yang sama menurun tanpa ia sadari. Maka sejak awal anggap peran ini seperti tongkat estafet: bisa diserahkan, asal serah terimanya terdengar.',
          'Saat menyerahkan, sebut keadaan terakhir, siapa sedang mengerjakan apa, dan keputusan apa yang masih menggantung. Penerimanya menulis di grup bahwa sekarang ia yang memegang. Tanpa kalimat penutup itu, selama beberapa menit tim punya dua pengatur, atau tidak punya sama sekali.') },
      { id: 'batas', title: 'Kapan ini berlebihan', body:
        p('Kalau kamu bekerja sendirian, jelas tidak ada yang perlu ditunjuk. Meski begitu, kebiasaan berhenti sejenak tetap berguna: tiap lima belas menit, tutup editor dan tanyakan pada diri sendiri apa yang sudah diketahui dan siapa yang belum dikabari.',
          'Untuk dua orang, cukup sepakati siapa yang membalas pesan dari luar. Peran penuh mulai terasa manfaatnya ketika ada tiga orang atau lebih, atau ketika ada bagian lain yang ikut menunggu jawaban, seperti loket klinik tadi.',
          'Yang perlu diwaspadai adalah pengatur yang mengubah perannya menjadi pemeriksa. Kalau ia menanyai kemajuan setiap dua menit, orang yang sedang mencari akan kehilangan jalan pikirannya. Sebut jam laporan berikutnya, lalu biarkan mereka bekerja sampai jam itu.') }
    ]
  },
  {
    no: 20, kind: 'Situasi', slug: 'w18-20-empat-orang-dua-jawaban',
    title: 'Empat Orang Sibuk, Satu Pertanyaan, Dua Jawaban',
    excerpt: 'Diskon baru dibuka, keranjang belanja macet, dan grup tim penuh usulan yang menggantung. Kenali kekacauan ini lalu bereskan dalam sepuluh menit.',
    tags: ['Insiden', 'Komunikasi'],
    lead: 'Grupmu berbunyi terus, tetapi setelah menggulir tiga layar ke atas kamu masih belum tahu apakah ada yang sudah berubah di server.',
    sections: [
      { id: 'grup', title: 'Baca grupnya dari luar', body:
        p('Diskon tengah hari di toko online baru berjalan delapan menit. Pembeli bisa melihat barang, tetapi tombol Bayar berputar tanpa ujung. Percakapan timmu kira-kira begini.') +
        chat('Pukul 12.08', 'Lima pesan, dua pertanyaan, dan belum ada satu keputusan.',
          { who: 'Backend', text: 'Aku lihat log ya.' },
          { who: 'Layanan', text: 'Pembeli dibalas apa? Suruh tunggu atau coba lagi?' },
          { who: 'Backend 2', text: 'Coba lagi aja.' },
          { who: 'Produk', text: 'Jangan, nanti dobel bayar.' },
          { who: 'Infra', text: 'Restart aja gimana?' }) +
        p('Setiap pesan masuk akal kalau dibaca sendiri. Masalahnya ada pada sambungannya. Layanan pelanggan memegang dua jawaban yang bertentangan. Usul restart mengambang tanpa ya atau tidak. Beberapa menit lagi seseorang akan bertanya, “Tadi jadi di-restart?” dan jawabannya mungkin mengejutkan.') },
      { id: 'terjadi', title: 'Yang sedang terjadi di balik kesibukan', body:
        p('Saat ada tekanan, orang cenderung mengambil pekerjaan yang paling ia kuasai. Programmer membuka log, orang infrastruktur memikirkan server, orang produk memikirkan akibatnya ke pembeli. Tiap orang bergerak ke wilayahnya, dan wilayah di antara mereka kosong.',
          'Wilayah kosong itulah tempat keputusan seharusnya dibuat. Karena kosong, usulan berubah menjadi tebakan: orang yang pendiam mengira usulnya ditolak, orang yang nekat mengira diam berarti setuju.') },
      { id: 'tanda', title: 'Tanda bahwa timmu sudah sampai di sini', body:
        ul('Ada usulan yang lebih tua dari tiga menit dan belum dijawab siapa pun.',
          'Dua orang mengirim potongan log yang sama.',
          'Pertanyaan dari luar tim dijawab oleh lebih dari satu orang.',
          'Seseorang menulis “sudah kucoba tadi” tanpa pernah mengabarkan apa yang dicoba.',
          'Atasan ikut bergabung dan bertanya, “Jadi statusnya gimana?”, lalu grup mendadak hening.') +
        p('Satu tanda saja sudah cukup. Keheningan pada tanda terakhir sebenarnya jawaban yang jujur: memang belum ada yang memegang gambarnya.') },
      { id: 'sepuluh', title: 'Sepuluh menit untuk merapikannya', body:
        story('Dari ramai menjadi teratur', 'Menitnya contoh. Urutannya yang perlu dijaga.',
          { at: 'Menit 0', title: 'Berhenti mengetik kode', text: 'Kalau kamu yang sadar, kamu yang mulai.' },
          { at: 'Menit 1', title: 'Umumkan peranmu', text: '“Saya yang atur sampai selesai.”', tag: 'grup tahu', mood: 'up' },
          { at: 'Menit 2', title: 'Bekukan perubahan', text: 'Tanya siapa sudah mengubah apa. Sisanya tahan.' },
          { at: 'Menit 4', title: 'Satu jawaban ke luar', text: 'Pilih satu kalimat untuk pembeli, sampaikan ke layanan.' },
          { at: 'Menit 6', title: 'Bagi tugas bernama', text: 'Satu orang satu hasil, dengan jam lapor.' },
          { at: 'Menit 10', title: 'Ringkas keadaan', text: 'Tulis yang sudah tahu dan yang belum.', tag: 'gambar utuh', mood: 'up' }) +
        p('Menit keempat sering dianggap bisa ditunda, padahal di luar sana pembeli terus menekan Bayar. Selama belum pasti apakah uang mereka terpotong, jawaban yang aman adalah meminta mereka menahan pembayaran dulu dan menyebut kapan kabar berikutnya datang. Setelah kamu yakin tidak ada tagihan ganda, kalimatnya boleh diganti.') },
      { id: 'jebakan', title: 'Tiga jebakan saat merapikan', body:
        p('Setelah peran diumumkan, kekacauan bisa kembali lewat jalan samping. Yang pertama adalah percakapan pribadi. Seseorang mengirim temuannya langsung kepadamu, kamu membalasnya di sana, dan orang lain tidak pernah tahu. Salin temuan itu ke grup, lalu minta kabar berikutnya dikirim ke tempat yang sama.',
          'Yang kedua adalah panggilan suara. Berbicara memang lebih cepat, tetapi keputusan yang diucapkan akan hilang bagi orang yang bergabung lima menit kemudian. Tunjuk satu orang untuk menuliskan hasilnya selama panggilan berjalan.',
          'Yang ketiga adalah penonton. Kabar gangguan menarik banyak orang yang ingin membantu, dan setiap orang membawa satu pertanyaan. Tulis ringkasan yang selalu diperbarui di pesan tersemat, supaya mereka bisa membaca tanpa bertanya. Kalau ada yang benar-benar ingin membantu, minta ia menunggu dipanggil. Terdengar kaku, tetapi orang yang sedang memeriksa pembayaran akan berterima kasih.') },
      { id: 'canggung', title: 'Kalau kamu anggota paling baru', body:
        p('Mengambil alih rapat dadakan terasa lancang bagi orang yang baru dua bulan bergabung. Ada jalan yang lebih ringan. Kamu bisa mulai dengan pertanyaan yang memaksa peran itu muncul: “Siapa yang mengatur? Kalau belum ada, saya bantu catat dan bagi tugas dulu, ya.”',
          'Kalimat itu memberi dua pilihan yang sama baiknya. Seseorang akan menjawab “aku saja”, atau tidak ada yang keberatan dan kamu mulai mencatat. Dalam dua keadaan itu, wilayah kosong tadi sudah terisi.',
          'Jangan berhenti sampai mencatat. Catatan yang baik memancing keputusan: tulis usulan yang belum dijawab di bagian paling atas, lalu tanyakan satu per satu. “Restart: ya atau tidak?” Orang yang sedang panik jauh lebih mudah menjawab pertanyaan sependek itu daripada membaca ulang seluruh percakapan.',
          'Begitu usulan terakhir punya jawaban, kamu akan merasakan perubahannya. Pesan jadi lebih jarang, dan setiap pesan yang masuk membawa sesuatu yang baru.') }
    ]
  },
  {
    no: 21, kind: 'Konsep', slug: 'w18-21-pengatur-tidak-membongkar',
    title: 'Kenapa Orang yang Mengatur Sebaiknya Tidak Ikut Membongkar',
    excerpt: 'Mencari bug butuh pandangan sempit, mengatur gangguan butuh pandangan lebar. Satu kepala sulit menjalankan keduanya, dan ada alasan yang masuk akal.',
    tags: ['Insiden', 'Fokus'],
    lead: 'Mencari penyebab kesalahan dan menjaga arah tim adalah dua pekerjaan yang meminta bentuk perhatian berlawanan. Menaruhnya di satu kepala membuat keduanya rusak.',
    sections: [
      { id: 'dua', title: 'Dua bentuk perhatian', body:
        p('Coba ingat terakhir kali kamu menelusuri bug yang sulit. Dunia mengecil menjadi satu berkas, satu fungsi, lalu satu nilai yang aneh. Pesan masuk tidak terdengar. Kopi menjadi dingin. Penyempitan itu alat yang bagus, dan tanpa itu kamu tidak akan menemukan apa-apa.',
          'Mengatur gangguan meminta kebalikannya. Kamu perlu tetap mudah diganggu. Kabar dari layanan pelanggan, temuan dari orang basis data, pertanyaan dari pimpinan, semuanya harus sampai, ditimbang, dan dijawab.') +
        vs('Perhatian yang berlawanan', 'Yang mencari', 'Yang mengatur',
          ['Menutup notifikasi', 'Membalas semua pesan'],
          ['Satu dugaan sampai tuntas', 'Banyak kabar sekaligus'],
          ['Lupa waktu', 'Terus melihat jam'],
          ['Tahu detail satu bagian', 'Tahu garis besar semuanya']) },
      { id: 'jatuh', title: 'Bagaimana peran itu hilang tanpa terasa', body:
        p('Ambil contoh sistem ujian online di sebuah sekolah. Pukul sembilan, jawaban siswa gagal tersimpan. Seorang guru TI mengambil kendali, membagi tugas, dan sepuluh menit pertama berjalan rapi.',
          'Lalu seseorang mengirim potongan kode yang mencurigakan. “Sebentar, kulihat.” Itu niat baik. Lima belas menit kemudian ia masih melihat. Dalam jarak waktu itu kepala sekolah bertanya apakah ujian ditunda, pengawas ruang tiga menyuruh siswa keluar, dan pengawas ruang empat menyuruh siswa menunggu.',
          'Tidak ada yang mencabut kendalinya. Ia terlepas sendiri begitu orangnya masuk terlalu dalam. Yang membuatnya berbahaya, tim masih mengira ada yang mengatur, sehingga tidak ada yang mengisi kekosongan itu.') },
      { id: 'terbaik', title: 'Orang paling paham lebih berguna sebagai pencari', body:
        p('Naluri pertama banyak tim adalah menyerahkan kendali kepada orang yang paling menguasai sistem. Kelihatannya logis. Padahal selama gangguan, pengetahuan tentang sistem adalah sumber daya yang paling langka, dan menaruh pemiliknya di kursi pengatur berarti ia menghabiskan waktunya membalas pesan.',
          'Lebih masuk akal kalau ia duduk di depan catatan server, sementara orang lain menjaga supaya ia tidak diganggu. Pengatur cukup paham untuk mengajukan pertanyaan yang baik: apa buktinya, apa risikonya kalau salah, berapa lama untuk mengeceknya?') },
      { id: 'dapur', title: 'Contoh dari dapur restoran', body:
        p('Di restoran yang ramai, biasanya ada satu orang yang berdiri di antara dapur dan pelayan. Ia membaca pesanan, menyebut apa yang harus keluar bersamaan, dan memeriksa piring sebelum diantar. Sering kali ia juga pandai memasak.') +
        fig('Satu titik temu', 'Kalau titik tengahnya ikut memasak, pesanan dan piring kehilangan penghubung.',
          row(node('Pelayan', 'membawa pesanan'), arr(), node('Pengatur', 'urutan dan waktu', true), arr(), node('Juru masak', 'fokus di kompor'))) +
        p('Ketika satu kompor keteteran, godaan untuk turun tangan pasti besar. Kalau ia turun, satu masakan selesai lebih cepat dan enam meja kehilangan urutannya. Karena itu ia lebih sering memindahkan orang daripada memegang wajan.') },
      { id: 'bertanya', title: 'Pertanyaan yang menggantikan membongkar', body:
        p('Kalau tangan pengatur bebas, apa yang ia sumbangkan pada pencarian? Pertanyaan. Orang yang sedang menatap satu berkas mudah terkunci pada dugaannya, dan pengatur melihat dari jarak yang cukup jauh untuk menyadarinya.') +
        ul('“Kalau dugaanmu benar, apa lagi yang seharusnya ikut rusak?” Pertanyaan ini menguji dugaan tanpa menuduh.',
          '“Apa yang akan membuatmu berhenti mencari di sini?” Batasnya disepakati sebelum waktunya habis.',
          '“Siapa yang bisa memeriksa separuhnya?” Pencari sering lupa bahwa ia boleh dibantu.') +
        p('Dalam contoh ujian tadi, pertanyaan pertama saja sudah menolong. Kalau penyebabnya memang potongan kode yang mencurigakan, semua ruang seharusnya gagal. Begitu pengawas ruang satu mengabarkan jawabannya tersimpan dengan baik, dugaan itu gugur dalam semenit. Pengatur menemukannya karena ia mendengar kabar dari semua ruang, sesuatu yang tidak bisa dilakukan orang yang sedang membaca kode.') },
      { id: 'patah', title: 'Di mana prinsip ini patah', body:
        p('Tim berisi dua orang tidak punya kemewahan ini. Kalau yang satu mengatur dan yang lain mencari, separuh tenaga tim memang tersita. Untuk tim sekecil itu, bagi waktunya, jangan orangnya: sepuluh menit mencari, dua menit berhenti untuk memberi kabar, pakai pengingat supaya jedanya sungguh terjadi.',
          'Ada juga keadaan ketika hanya pengatur yang punya akses atau pengetahuan tertentu. Ia boleh turun, dengan satu syarat: serahkan kendali lebih dulu, secara terbuka. “Aku perlu masuk ke basis data. Sejak sekarang kamu yang mengatur.” Setelah selesai, ia bisa mengambilnya kembali atau membiarkannya.',
          'Prinsipnya juga tidak melarang pengatur melihat data. Membuka grafik sebentar untuk memahami laporan masih wajar. Batasnya bisa kamu rasakan dari satu pertanyaan: kalau seseorang memanggil namamu sekarang, apakah kamu langsung menoleh? Kalau jawabannya tidak, kamu sudah berganti peran.') }
    ]
  },
  {
    no: 22, kind: 'Mitos', slug: 'w18-22-kendali-tidak-harus-senior',
    title: 'Mitos: Yang Memegang Kendali Harus yang Paling Senior',
    excerpt: 'Menunggu orang paling senior selesai rapat bisa lebih mahal daripada memulai dengan orang yang ada. Mengatur gangguan adalah peran, dan peran bisa dilatih.',
    tags: ['Insiden', 'Kepemimpinan'],
    lead: '“Tunggu Kepala Tim dulu, ya. Beliau masih rapat.” Kalimat ini terdengar sopan. Saat nasabah tidak bisa menarik uangnya, harganya bertambah setiap menit.',
    sections: [
      { id: 'masuk', title: 'Kenapa keyakinan ini terasa benar', body:
        p('Bayangkan aplikasi koperasi simpan pinjam. Siang hari, penarikan dana gagal untuk sebagian anggota. Tiga orang ada di ruangan, semuanya mampu bekerja, dan semuanya melirik pintu ruang rapat.',
          'Ada alasan yang layak dihormati di balik lirikan itu. Orang senior pernah melihat gangguan serupa. Ia berwenang mengambil keputusan yang ada harganya. Kalau keputusannya salah, ia yang sanggup menjelaskannya ke pimpinan. Menunggu terasa seperti cara menghindari kesalahan.',
          'Kekeliruannya ada pada anggapan bahwa ketiga hal itu, pengalaman, wewenang, dan kemampuan mengatur, selalu tinggal di orang yang sama.') },
      { id: 'butuh', title: 'Keterampilan yang benar-benar dipakai', body:
        p('Lihat apa saja yang dilakukan seorang pengatur selama setengah jam pertama, lalu tanyakan mana yang memerlukan masa kerja panjang.') +
        dots('Yang paling sering dipakai pengatur', 'Gambaran untuk membandingkan, tanpa pengukuran.',
          ['Bertanya dengan jelas', 5, '“Apa buktinya? Kapan kamu lapor lagi?”'],
          ['Mencatat dan meringkas', 5, 'Supaya orang yang baru bergabung langsung paham.'],
          ['Berani berkata “tahan dulu”', 4, 'Termasuk kepada orang yang lebih senior.'],
          ['Mengenal siapa ahli apa', 3, 'Bisa ditanyakan, bisa ditulis.'],
          ['Hafal seluruh kode', 1, 'Lebih berguna di tangan pencari.']) +
        p('Hampir semuanya kebiasaan komunikasi. Staf layanan pelanggan yang terbiasa menghadapi orang marah kadang mengerjakannya lebih baik daripada programmer terbaik di ruangan.') },
      { id: 'harga', title: 'Biaya menunggu', body:
        p('Selama menunggu, tim sebenarnya tidak diam. Mereka mulai mencoba sendiri-sendiri, karena duduk saja rasanya salah. Saat kepala tim keluar dari rapat, ia menerima gangguan yang sudah lebih rumit: ada perubahan yang tidak tercatat, ada dugaan yang sudah menjadi kepercayaan, dan tidak ada ringkasan.',
          'Ia lalu menghabiskan sepuluh menit pertama untuk bertanya apa yang terjadi. Seandainya ada yang mencatat sejak awal, sepuluh menit itu bisa langsung dipakai mengambil keputusan.',
          'Ada biaya yang lebih panjang juga. Kalau setiap gangguan selalu menunggu orang yang sama, hanya orang itu yang pernah belajar mengatur. Begitu ia cuti, tim kembali ke titik nol.') },
      { id: 'ganti', title: 'Pegangan yang lebih berguna', body:
        p('Ganti keyakinannya menjadi begini: ' + b('orang yang sudah di tempat memulai, dan kendali bisa dipindahkan kapan saja asal diumumkan') + '. Yang memulai tidak mengklaim kursi untuk selamanya. Ia menjaga kursi itu tidak kosong.') +
        table(['Keputusan', 'Siapa yang boleh'],
          ['Membagi tugas dan jam lapor', 'Pemegang kendali, siapa pun orangnya'],
          ['Menahan perubahan di server', 'Pemegang kendali'],
          ['Menutup fitur penarikan sementara', 'Sepakati sebelumnya, tulis namanya'],
          ['Menjanjikan ganti rugi ke anggota', 'Pimpinan yang berwenang']) +
        p('Tabel ini menjawab kekhawatiran soal wewenang. Pengatur yang masih muda tidak perlu nekat memutuskan segalanya. Ia perlu tahu pintu mana yang harus diketuk, dan boleh mengetuknya di tengah rapat.') },
      { id: 'latih', title: 'Peran ini bisa dilatih sebelum dibutuhkan', body:
        p('Orang ragu mengambil kendali karena belum pernah melakukannya, dan ia belum pernah melakukannya karena selalu ada yang lebih senior. Lingkaran ini diputus dengan kejadian kecil. Saat laporan bulanan terlambat keluar atau satu cabang tidak bisa mencetak bukti setoran, minta anggota yang jarang bicara untuk mengatur. Taruhannya rendah, langkahnya sama.',
          'Peran orang senior di sini justru penting: duduk di sebelahnya, menjawab kalau ditanya, dan tidak memotong. Kalau pengatur baru lupa menyebut jam lapor, tunggu sebentar sebelum mengingatkan. Kesalahan kecil yang ia sadari sendiri akan lebih lama diingat.',
          'Sesudahnya, luangkan beberapa menit untuk bertanya bagian mana yang membuatnya bingung. Jawabannya sering menunjuk ke sesuatu yang bisa langsung dibereskan, misalnya nomor telepon petugas cabang yang ternyata hanya ada di HP satu orang.') },
      { id: 'rapat', title: 'Cara mengetuk pintu rapat', body:
        p('Banyak orang menunggu karena takut mengganggu. Bantu dirimu dengan pesan yang bisa dijawab dalam sepuluh detik:') +
        quote('“Penarikan dana gagal untuk sebagian anggota sejak 13.05. Saya yang mengatur sekarang. Butuh izin menutup menu tarik selama 30 menit supaya saldo tidak tercatat dua kali. Ya atau tidak?”') +
        p('Pesan itu tidak meminta penyelamat. Ia membawa keadaan, pemegangnya, dan satu keputusan yang memang milik penerimanya. Orang yang sibuk biasanya menghargai pesan seperti ini, sebab ia tahu tim tidak sedang terbengkalai.') },
      { id: 'benar', title: 'Kapan mitosnya memang benar', body:
        p('Ada gangguan yang sejak awal berisi keputusan berat: kebocoran data pribadi, kemungkinan pelanggaran hukum, atau sistem yang menyangkut keselamatan orang. Di sana, pemegang wewenang harus dipanggil pada menit pertama, dan kadang memang ia yang sebaiknya memimpin.',
          'Anggota yang belum pernah melihat satu gangguan pun juga jangan langsung dilepas sendirian di kejadian terbesar tahun ini. Beri ia kesempatan pada gangguan kecil, dengan orang berpengalaman duduk di sebelahnya dan menahan diri untuk tidak mengambil alih. Dari sana seniornya bertambah satu, dan orang yang sedang rapat boleh menyelesaikan rapatnya.') }
    ]
  },
  {
    no: 23, kind: 'Praktik', slug: 'w18-23-pesan-pengambil-kendali',
    title: 'Menulis Pesan Pengambil Kendali Sebelum Kamu Panik',
    excerpt: 'Satu template pendek untuk mengumumkan siapa yang mengatur, siapa mengerjakan apa, dan kapan semua melapor lagi. Lengkap dengan contoh terisi.',
    tags: ['Insiden', 'Template'],
    lead: 'Di tengah gangguan, merangkai kalimat yang tegas dan sopan ternyata sulit. Karena itu tulis kalimatnya sekarang, saat semuanya baik-baik saja, dan sisakan tempat kosong untuk nama.',
    sections: [
      { id: 'template', title: 'Templatenya', body:
        p('Simpan teks ini di tempat yang bisa disalin dari HP, misalnya sebagai pesan tersemat di kanal tim.') +
        quote('Mulai [jam] saya pegang kendali sampai selesai atau saya serahkan.', 'Masalah: [apa yang gagal, dengan bahasa pengguna].', '[Nama A]: hitung dampak. [Nama B]: kumpulkan laporan. [Nama C]: daftar perubahan hari ini.', 'Jangan mengubah apa pun di server tanpa bilang saya.', 'Lapor lagi pukul [jam], walaupun belum ada hasil.') +
        p('Enam baris cukup. Lebih panjang dari itu, orang yang sedang berlari antara dua layar akan melewatkan bagian bawahnya.') },
      { id: 'bedah', title: 'Kenapa setiap baris ada di sana', body:
        anatomy('Fungsi tiap potongan', 'Hapus satu, dan pertanyaan yang sama akan muncul di grup beberapa menit kemudian.',
          ['Mulai [jam] saya pegang kendali', 'Menutup pertanyaan “siapa yang atur?” dan memberi titik waktu untuk catatan nanti.'],
          ['Masalah: ...', 'Menyamakan bayangan. Tanpa ini tiap orang mengejar versi masalahnya sendiri.'],
          ['[Nama A]: hitung dampak', 'Satu orang, satu hasil. Nama membuat tugas tidak bisa dikira milik orang lain.'],
          ['Jangan mengubah apa pun', 'Menjaga jejak dan mencegah dua perubahan saling menutupi.'],
          ['Lapor lagi pukul [jam]', 'Memberi ketenangan kepada pencari dan kepastian kepada yang menunggu.']) },
      { id: 'isi', title: 'Contoh terisi: paket tidak bisa ditandai terkirim', body:
        p('Kamu ada di tim aplikasi kurir. Pukul 14.20, laporan dari dua kota mengatakan hal yang sama: tombol Terkirim ditekan, lalu muncul tulisan gagal. Kurir berdiri di depan rumah orang dan tidak bisa pindah ke alamat berikutnya. Ini cara mengisi templatenya.') +
        ol(b('Jam.') + ' Tulis jam kamu mengambil kendali, 14.22. Jam gangguan mulai dicari belakangan oleh orang yang menghitung dampak.',
          b('Masalah.') + ' Tulis “kurir tidak bisa menandai paket terkirim”. Hindari “API status error 500” di baris ini, karena koordinator lapangan ikut membaca.',
          b('Dampak.') + ' Beri kepada orang yang paling cepat membuka data, belum tentu yang paling paham kodenya.',
          b('Laporan.') + ' Beri kepada layanan pelanggan. Mintanya spesifik: jam, kota, versi aplikasi.',
          b('Perubahan.') + ' Beri kepada orang yang memegang jadwal rilis. Perubahan pengaturan ikut dihitung.',
          b('Jam lapor.') + ' Pilih sepuluh menit untuk putaran pertama: 14.32.') +
        p('Hasilnya satu pesan yang bisa dibaca kurir, koordinator, dan programmer tanpa penjelasan tambahan.') },
      { id: 'putaran', title: 'Jaga putarannya tetap berjalan', body:
        p('Pesan pertama membuka peran, pesan-pesan berikutnya yang menjaganya hidup. Pukul 14.32 kumpulkan laporan, lalu tulis ringkasan tiga bagian: yang sudah diketahui, yang sedang dicoba, yang diputuskan. Tutup dengan jam lapor yang baru.',
          'Kalau tidak ada kemajuan, tetap kirim. “Belum ada temuan baru. Kurir mencatat penerima di kertas, foto paket tetap diambil. Kabar berikutnya 14.45” jauh lebih menenangkan daripada diam. Orang yang menunggu di lapangan butuh tahu apakah mereka dilupakan.',
          'Saat gangguan selesai, tutup juga dengan jelas: “15.10 kendali saya lepas, status paket normal kembali.” Tanpa penutup, ada yang akan terus menahan perubahan sampai besok karena mengira larangannya masih berlaku.') },
      { id: 'jawaban', title: 'Kalau ada yang membantah di tengah jalan', body:
        p('Template menolong di menit pertama. Beberapa menit kemudian biasanya datang keberatan, dan ada baiknya kamu punya kalimat untuk itu juga.') +
        table(['Yang kamu dengar', 'Yang bisa kamu balas'],
          ['“Aku sudah telanjur mengubahnya”', '“Oke, terima kasih kabarnya. Jam berapa, dan apa yang diubah?”'],
          ['“Aku yakin penyebabnya ini”', '“Kucatat. Apa bukti tercepat yang bisa kamu tunjukkan?”'],
          ['“Kapan beresnya?”', '“Belum tahu. Kabar berikutnya 14.45.”'],
          ['“Biar aku saja yang atur”', '“Silakan. Kuserahkan sekarang, ini keadaannya.”']) +
        p('Balasan pertama sengaja tidak memarahi. Kalau orang dimarahi karena mengaku, perubahan berikutnya akan disembunyikan. Balasan terakhir juga tidak perlu dipertahankan dengan gengsi. Kamu mengambil peran itu supaya kursinya terisi, dan sekarang ada orang lain yang mau mengisinya.') },
      { id: 'salah', title: 'Kesalahan yang paling sering', body:
        ul('Memberi dua tugas kepada satu orang di putaran pertama. Pilih satu, sisanya masuk putaran kedua.',
          'Memberi tugas mencari penyebab kepada semua orang. Ukuran dampak jadi tidak ada yang memegang.',
          'Mengirimnya ke tiga grup berbeda. Pilih satu, lalu tempel tautannya di grup lain.',
          'Menulis nama orang yang sedang tidak aktif. Tunggu balasan “siap” dari setiap nama sebelum menganggap tugasnya berjalan.') },
      { id: 'siap', title: 'Siapkan hari ini', body:
        checks('Sebelum gangguan berikutnya',
          'Template tersimpan dan bisa dibuka dari HP.',
          'Aku tahu grup mana yang dipakai untuk gangguan.',
          'Ada daftar siapa yang biasanya memegang data, laporan, dan rilis.',
          'Setiap peran punya cadangan kalau orangnya libur.',
          'Aku sudah mencoba mengisinya sekali untuk gangguan pura-pura.') +
        p('Butir terakhir hanya butuh lima menit. Pilih satu fitur, bayangkan ia mati, dan isi templatenya dengan nama sungguhan. Tempat yang membuatmu ragu saat mengisi adalah tempat yang akan membuatmu berhenti saat kejadian sebenarnya.') }
    ]
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w18-24-siapa-berkata-saya-atur',
    title: 'Kalau Macet Lima Menit Lagi, Siapa yang Berkata “Saya Atur”?',
    excerpt: 'Enam pertanyaan untuk membaca kebiasaan timmu ketika sistem bermasalah: siapa yang mengatur, siapa yang diam, dan apa yang terjadi kalau orang itu libur.',
    tags: ['Refleksi', 'Kerja Tim'],
    lead: 'Jangan jawab dengan jabatan. Bayangkan wajah orang yang biasanya bicara lebih dulu, lalu bayangkan hari ketika ia sedang di pesawat.',
    sections: [
      { id: 'bayangkan', title: 'Latihan membayangkan', body:
        p('Pilih satu fitur yang paling sering dipakai di aplikasimu. Kalau kamu mengurus sistem perpustakaan kampus, mungkin itu peminjaman buku. Sekarang bayangkan fitur itu mati lima menit lagi, di jam ramai, dan antrean di meja sirkulasi mulai memanjang.',
          'Siapa yang menulis pesan pertama? Siapa yang memutuskan apakah petugas boleh mencatat pinjaman di buku tulis? Kalau kamu langsung punya nama untuk kedua pertanyaan itu, timmu lebih siap daripada kebanyakan. Kalau yang muncul malah “tergantung”, teruskan membaca.') },
      { id: 'enam', title: 'Enam pertanyaan tentang gangguan terakhir', body:
        p('Ambil satu gangguan yang masih kamu ingat dan jawab dengan kejadian, jangan dengan kebiasaan ideal.') +
        ol('Pada menit kelima, adakah satu orang yang tahu apa yang sedang dikerjakan semua orang?',
          'Bagaimana orang itu mendapat perannya? Ditunjuk, menawarkan diri, atau tiba-tiba saja?',
          'Apakah ia ikut mencari penyebab? Kalau ya, siapa yang membalas pertanyaan dari luar?',
          'Adakah tindakan yang baru diketahui tim setelah dilakukan?',
          'Berapa orang yang menjawab pertanyaan pengguna, dan apakah jawabannya sama?',
          'Kalau orang yang mengatur waktu itu sedang cuti, siapa penggantinya?') },
      { id: 'baca', title: 'Membaca jawabanmu', body:
        table(['Kalau jawabanmu', 'Kemungkinan artinya', 'Coba ini'],
          ['Tidak ada yang tahu semuanya', 'Peran pengatur belum pernah ada', 'Sepakati satu kalimat pembuka'],
          ['Selalu orang yang sama', 'Tim bergantung pada satu orang', 'Gilir di gangguan kecil'],
          ['Pengatur ikut membongkar', 'Peran ada, lalu menguap', 'Umumkan serah terima sebelum turun'],
          ['Ada tindakan yang mengejutkan', 'Perubahan tidak lewat satu pintu', 'Bekukan perubahan di awal'],
          ['Jawaban ke luar berbeda-beda', 'Kabar tidak punya pemilik', 'Tunjuk satu penyampai kabar']) +
        p('Pilih satu baris yang paling mengganggumu. Memperbaiki kelimanya sekaligus terdengar rajin, tetapi biasanya tidak ada yang bertahan sampai gangguan berikutnya.') },
      { id: 'kamu', title: 'Sekarang tentang kamu sendiri', body:
        p('Bagian ini lebih pribadi. Saat grup mulai kacau, apa yang biasanya kamu lakukan?') +
        ul(b('Kamu langsung membuka kode.') + ' Mungkin karena di sana kamu merasa berguna. Tanyakan apakah waktu itu sudah ada dua orang lain yang melakukan hal sama.',
          b('Kamu diam dan menunggu.') + ' Bisa jadi kamu melihat kekacauannya lebih jelas daripada orang lain. Orang yang mengamati punya bahan bagus untuk meringkas.',
          b('Kamu melempar usul.') + ' Bagus, asal kamu menagih jawabannya. Usul tanpa jawaban menambah kabut.',
          b('Kamu mulai membagi tugas.') + ' Perhatikan apakah kamu mengumumkannya, atau berharap orang mengerti sendiri.') +
        p('Tidak ada jawaban yang memalukan di sini. Semuanya reaksi wajar terhadap tekanan. Gunanya mengenali reaksimu adalah supaya kamu punya jeda sedetik untuk memilih yang lain.') },
      { id: 'tanya', title: 'Bawa ke tim tanpa menghakimi', body:
        p('Pertanyaan “kenapa kemarin tidak ada yang mengatur?” hampir pasti membuat orang membela diri. Bertanyalah tentang masa depan, dan tentang keadaan yang netral.') +
        chat('Pembuka yang ringan', 'Diajukan pada hari biasa, saat tidak ada yang sedang disalahkan.',
          { who: 'Kamu', text: 'Kalau peminjaman macet hari Sabtu, siapa yang mengatur?', me: true },
          { who: 'Rekan', text: 'Hmm. Biasanya Kepala TI. Tapi Sabtu dia libur.' },
          { who: 'Kamu', text: 'Kita tulis dua nama cadangan sekarang, yuk.', me: true }) +
        p('Percakapan semacam ini sering selesai dalam beberapa menit. Hasilnya sederhana, dan nilainya baru kelihatan pada hari Sabtu yang salah.') },
      { id: 'peta', title: 'Dua keadaan yang jarang dibayangkan', body:
        p('Kebanyakan tim membayangkan gangguan pada jam kerja, dengan semua orang hadir. Uji jawabanmu dengan dua keadaan lain.',
          b('Orangnya ada, tetapi dialah yang paling dibutuhkan untuk mencari.') + ' Kepala TI perpustakaan mungkin satu-satunya yang mengerti basis data katalog. Kalau ia juga yang biasa mengatur, kamu sudah punya masalah sebelum gangguannya datang. Siapa yang bisa menggantikannya di kursi pengatur supaya ia bebas bekerja?',
          b('Gangguannya milik pihak lain.') + ' Layanan masuk akun kampus mati, dan perpustakaan ikut lumpuh. Tim lain sedang memperbaikinya. Tetap perlu ada satu orang di pihakmu yang memutuskan apa yang dilakukan petugas sirkulasi selama menunggu, dan siapa yang bertanya ke tim itu. Tanpa penunjukan, lima orang dari perpustakaan akan mengirim lima pertanyaan yang sama.',
          'Kalau salah satu keadaan ini membuatmu terdiam, kamu baru saja menemukan bagian yang paling layak dibicarakan.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Tulis dua nama di tempat yang bisa dibuka seluruh tim: siapa yang mengatur kalau gangguan terjadi pada jam kerja, dan siapa kalau di luar jam itu. Tanyakan dulu kepada orangnya, sebab nama yang ditulis tanpa persetujuan hanya memindahkan kebingungan.',
          'Kalau kamu bersedia, tulis namamu di salah satunya. Lalu pasang pengingat tiga bulan lagi untuk memeriksa apakah kedua nama itu masih bekerja di sana, masih bersedia, dan masih tahu di mana daftarnya disimpan.') }
    ]
  }
];
