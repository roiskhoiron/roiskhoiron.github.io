import { p, ul, ol, b, quote, table, vs, checks, story, chat, stack, quad, cycle, dots, fig, node, arr, row, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w18-31-lima-langkah-awal-gangguan',
    title: 'Lima Langkah untuk Lima Menit Pertama Gangguan',
    excerpt: 'Catat, coba di tempat yang sama, cari laporan kedua, sebut satu nama, ukur dampaknya. Urutan pendek yang bisa dijalankan saat kepalamu sedang kacau.',
    tags: ['Insiden', 'Kebiasaan'],
    lead: 'Saat gangguan datang, kamu tidak akan sempat berpikir jernih tentang cara berpikir jernih. Karena itu urutannya perlu dibuat sebelumnya, cukup pendek untuk diingat dengan jantung yang berdebar.',
    sections: [
      { id: 'loker', title: 'Loker yang tidak mau terbuka', body:
        p('Di lobi sebuah apartemen ada loker paket. Kurir menaruh barang, penghuni menerima kode di HP, lalu mengetiknya untuk membuka pintu. Malam ini satu penghuni menulis ke tim pengelola: “Kode saya ditolak terus. Isinya obat ibu saya.”',
          'Ada banyak hal yang bisa kamu lakukan dalam semenit berikutnya. Mengirim kode baru, menyuruhnya mencoba lagi, membuka kode program, atau menelepon vendor loker. Semuanya mungkin berguna, dan justru banyaknya pilihan itu yang membuat orang meraih yang paling dekat.',
          'Lima langkah berikut memberi urutan. Masing-masing kira-kira semenit, dan tidak satu pun meminta kamu menemukan penyebabnya.') },
      { id: 'langkah', title: 'Lima langkahnya', body:
        story('Lima menit di loker paket', 'Jam dan angka di sini contoh.',
          { at: 'Menit 1', title: 'Catat', text: 'Jam kejadian dan kata-kata asli penghuni.' },
          { at: 'Menit 2', title: 'Coba di sana', text: 'Minta satpam mengetik kode uji di loker yang sama.', tag: 'ditolak juga' },
          { at: 'Menit 3', title: 'Cari yang kedua', text: 'Catatan loker: 11 penolakan dari 6 unit sejak 19.00.', tag: 'ternyata banyak', mood: 'down' },
          { at: 'Menit 4', title: 'Sebut satu nama', text: 'Kamu yang mengatur, rekanmu yang mencari.', mood: 'up' },
          { at: 'Menit 5', title: 'Ukur', text: 'Hanya paket malam ini. Kunci fisik satpam masih bekerja.', tag: 'jalan keluar', mood: 'up' }) +
        p('Pada akhir menit kelima, obat itu bisa diambil. Satpam memeriksa identitas penghuni, membuka pintu dengan kunci fisik, mencocokkan nama di label paket, dan mencatat nomor lokernya. Penyebab kodenya ditolak masih misteri, dan malam itu misterinya boleh menunggu sebentar.') },
      { id: 'ketiga', title: 'Langkah ketiga yang mengubah segalanya', body:
        p('Kalau kamu hanya sempat menjalankan satu langkah, pilih yang ketiga. Membuka catatan kegagalan memindahkanmu dari cerita satu orang ke keadaan sistem. Sebagian besar penolakan itu sudah ada di sana sebelum pesan pertama ditulis, dan datang dari beberapa unit. Penghuni lain mungkin mengira mereka salah ketik, lalu naik lagi ke kamar. Hitung unitnya juga, karena satu orang bisa mencoba berkali-kali.',
          'Langkah ini juga paling sering dilewati karena alasan yang sepele: orang tidak ingat di mana catatannya. Alamat halaman, nama akun, dan cara menyaringnya harus dicari dulu, sementara pesan terus berdatangan. Maka simpan tautannya di tempat yang sama dengan daftar langkahmu.') },
      { id: 'mengapa', title: 'Kenapa penyebab tidak masuk daftar', body:
        p('Kelihatannya aneh, daftar penanganan gangguan yang tidak menyebut mencari penyebab. Ketiadaannya disengaja. Pencarian penyebab tidak punya batas waktu yang bisa dijanjikan. Bisa dua menit, bisa sampai besok siang. Kalau ia ditaruh di menit kedua, langkah-langkah sesudahnya mungkin tidak pernah terjadi.',
          'Kelima langkah ini punya sifat berbeda: semuanya bisa selesai, dan semuanya berguna walaupun penyebabnya tidak pernah ditemukan malam itu. Setelah selesai, pencarian justru lebih mudah. Kamu sudah tahu kapan mulainya, siapa yang kena, dan orang yang terjebak sudah punya jalan.') },
      { id: 'lewat', title: 'Kalau satu langkah macet', body:
        p('Langkah kedua kadang tidak bisa dijalankan. Lokasinya jauh, perangkatnya tidak kamu miliki, atau satpam sedang berkeliling. Jangan berhenti di sana. Tulis “belum dicoba di loker asli” lalu lanjut ke langkah tiga, karena catatan sistem sering menjawab pertanyaan yang sama.',
          'Langkah ketiga juga bisa menghasilkan nol. Tidak ada penolakan lain sejak sore, loker lain terbuka seperti biasa. Itu hasil yang bagus, dan kamu mendapatkannya dengan bukti. Bantu penghuni itu secara langsung, lalu lihat catatannya sekali lagi setengah jam kemudian untuk memastikan ia tetap sendirian.',
          'Yang perlu dijaga hanyalah satu kebiasaan: setiap langkah yang dilewati ditulis sebagai dilewati. Langkah yang hilang tanpa jejak akan dikira sudah beres oleh orang yang membaca belakangan.') },
      { id: 'cocok', title: 'Untuk laporan seperti apa', body:
        p('Daftar ini dibuat untuk keadaan ketika seseorang tidak bisa menyelesaikan hal yang ia butuhkan saat itu juga.') +
        table(['Laporan', 'Lima langkah?'],
          ['Kode loker ditolak, isinya obat', 'Ya, sekarang'],
          ['Loker terbuka, notifikasi terlambat sejam', 'Cek langkah tiga, lalu putuskan'],
          ['Salah ketik di halaman bantuan', 'Tidak, masuk antrean biasa'],
          ['Usul mengganti warna tombol', 'Tidak']) +
        p('Bekerja sendirian? Lewati langkah keempat, karena namanya sudah jelas. Tim besar dengan sistem jaga yang matang mungkin sudah punya prosedur lebih lengkap. Pakai milik mereka, dan periksa apakah kelima hal ini tercakup di dalamnya.') },
      { id: 'milikmu', title: 'Jadikan milikmu', body:
        p('Daftar buatan orang lain mudah dibaca dan mudah dilupakan. Ubah kata-katanya sampai terdengar seperti timmu berbicara. Ganti “catatan kegagalan” dengan nama halaman yang sungguh kalian pakai. Ganti “coba di sana” dengan perangkat atau lokasi yang nyata.',
          'Isi dua hal lebih dulu: di mana catatan kegagalan bisa dilihat, dan siapa yang memegang kendali kalau kamu sedang tidak ada. Dua kekosongan itulah yang paling mahal ketika baru ditemukan pada malam hari, dengan seseorang menunggu di depan loker.') }
    ]
  },
  {
    no: 32, kind: 'Situasi', slug: 'w18-32-membuka-catatan-hari-itu',
    title: 'Membuka Lagi Catatan di Menit Kamu Berkata “Normal”',
    excerpt: 'Gangguannya sudah lewat, tetapi ada satu menit yang mengganjal. Cara menengok kembali sore yang buruk tanpa menghukum diri, lalu membawa pulang daftar.',
    tags: ['Belajar', 'Insiden'],
    lead: 'Beberapa hari setelah semuanya pulih, kamu menggulir catatan sistem ke jam ketika kamu memutuskan bahwa tidak ada masalah. Dan di sana, tepat di layar yang tidak kamu buka waktu itu, jawabannya berjajar rapi.',
    sections: [
      { id: 'baris', title: 'Baris di atasnya, dan di atasnya lagi', body:
        p('Akhir pekan lalu pembeli tiket bioskop tidak bisa menerima kode pemesanan. Laporan pertama masuk pukul 18.40 dan kamu membalas, “Coba cek folder spam.” Baru satu jam kemudian timmu sadar bahwa hampir semua pengiriman gagal.',
          'Sekarang suasananya tenang. Kamu mencari alamat email pelapor pertama di catatan pengiriman. Ketemu, 18.36, gagal. Matamu bergeser ke baris di atasnya. Gagal. Di atasnya lagi, gagal. Pada saat kamu mengetik soal folder spam, sudah ada belasan kegagalan yang bisa dilihat siapa saja yang membuka halaman itu.',
          'Perutmu terasa turun sedikit. Banyak orang menutup halamannya di titik ini.') },
      { id: 'adil', title: 'Bersikap adil kepada dirimu yang kemarin', body:
        p('Hari ini semuanya tampak jelas karena kamu sudah tahu akhirnya. Saat itu kamu punya satu pesan, pengalaman bahwa email memang sering nyasar ke spam, dan mungkin perut yang lapar. Dengan bahan itu, jawabanmu masuk akal.',
          'Maka ubah pertanyaannya. “Kenapa aku ceroboh?” hanya menghasilkan rasa malu, dan rasa malu tidak bisa ditempel di dinding. Pertanyaan yang menghasilkan sesuatu berbunyi: “Apa yang seharusnya mudah kulihat pada 18.40, supaya aku memilih jalan lain?”') +
        vs('Mengubah sesal menjadi bahan', 'Yang kamu rasakan', 'Yang bisa dikerjakan',
          ['Harusnya aku cek catatan', 'Taruh tautannya di kanal laporan'],
          ['Aku terlalu cepat menjawab', 'Siapkan balasan yang tidak menyimpulkan'],
          ['Tidak ada yang memberi tahu', 'Pasang peringatan saat gagal beruntun'],
          ['Aku sendirian waktu itu', 'Tentukan siapa yang boleh dipanggil']) },
      { id: 'tanda', title: 'Tanda bahwa ini saat yang tepat', body:
        ul('Gangguannya sudah benar-benar selesai, dan tidak ada orang yang masih menunggu bantuan.',
          'Catatan sistemnya belum terhapus. Banyak sistem hanya menyimpannya beberapa hari atau minggu.',
          'Kamu masih ingat apa yang kamu pikirkan, dan sudah tidak panas lagi ketika mengingatnya.',
          'Ada satu menit tertentu yang terus kembali ke kepalamu.') +
        p('Butir kedua membuat penundaan terasa mahal. Kalau kamu belum sempat menelaah, setidaknya salin potongan catatannya sekarang. Butir terakhir biasanya petunjuk terbaik. Menit yang mengganjal adalah menit ketika sebuah pilihan dibuat.') },
      { id: 'sepuluh', title: 'Sepuluh menit dengan selembar kertas', body:
        ol('Tulis jam laporan pertama dan jam timmu sadar bahwa masalahnya luas. Jarak di antaranya adalah bahan utamamu.',
          'Di antara dua jam itu, tulis setiap keputusan yang kamu ingat. Termasuk keputusan untuk tidak melakukan apa-apa.',
          'Buka catatan pada tiap jam keputusan. Apa yang sudah terlihat di sana saat itu?',
          'Tandai satu keputusan yang, kalau diganti, akan memendekkan jarak paling banyak.',
          'Tulis penggantinya sebagai tindakan yang bisa dilakukan orang lelah dalam semenit.') +
        story('Contoh isi kertasnya', 'Satu jam yang diringkas menjadi satu titik balik.',
          { at: '18.36', title: 'Kegagalan pertama', text: 'Terlihat di catatan, belum ada yang membuka.' },
          { at: '18.40', title: '“Cek folder spam”', text: 'Satu halaman jauhnya dari jawaban.', tag: 'titik balik', mood: 'down' },
          { at: '19.05', title: 'Laporan ketiga', text: 'Dibalas dengan saran yang sama.' },
          { at: '19.42', title: 'Tim sadar', text: 'Seseorang akhirnya membuka catatan.', mood: 'up' }) },
      { id: 'bersama', title: 'Kalau orang lain ikut di sore itu', body:
        p('Catatan sistem hanya menyimpan sisi mesin. Petugas loket bioskop mungkin punya sisi yang lain: antrean pembeli yang menunjukkan bukti bayar, cara mereka akhirnya mencari pesanan lewat nomor telepon, atau pesan yang sebenarnya sudah dikirim ke timmu pada 18.45 tetapi masuk ke grup yang salah.',
          'Tanyakan dengan rasa ingin tahu, dan mulai dari pengakuanmu sendiri. “Aku waktu itu menyuruh orang cek spam, padahal catatannya sudah penuh kegagalan. Di tempatmu kelihatannya bagaimana?” Orang lebih mudah bercerita ketika kamu sudah lebih dulu menunjukkan kekeliruanmu.',
          'Hindari melakukannya di kanal besar kalau ada yang masih merasa bersalah. Obrolan berdua sambil minum kopi sering menghasilkan rincian yang tidak pernah muncul di rapat. Minta izin sebelum mencantumkan ceritanya di catatan bersama, lalu tulis kejadiannya tanpa menempelkan nama pada kesalahan.') },
      { id: 'bawa', title: 'Bawa pulang satu daftar pendek', body:
        p('Hasil dari menengok ke belakang sebaiknya cukup kecil untuk dipakai. Dari kertas tadi, satu baris saja sudah berharga: “Sebelum membalas laporan kode tidak masuk, buka halaman pengiriman dan lihat sepuluh baris terakhir.”',
          'Tunjukkan kepada satu rekan dan ceritakan asalnya apa adanya, termasuk soal folder spam itu. Cerita jujur membuat aturan lebih mudah diingat daripada aturan yang muncul entah dari mana. Rekanmu juga mungkin akan membalas dengan menitnya sendiri.',
          'Sesudah itu, biarkan sore tersebut selesai. Kamu sudah mengambil hal yang berguna darinya. Mengulang-ulang rasa bersalahnya tidak akan mengirim satu pun kode pemesanan yang gagal.') }
    ]
  },
  {
    no: 33, kind: 'Konsep', slug: 'w18-33-kenapa-bisa-menunggu',
    title: 'Pertanyaan “Kenapa” Boleh Menunggu Giliran',
    excerpt: 'Mencari penyebab terasa paling mendesak, padahal tiga pertanyaan lain lebih dulu menentukan nasib orang yang terjebak. Ini alasan di balik urutannya.',
    tags: ['Insiden', 'Cara Berpikir'],
    lead: 'Rasa ingin tahu membuatmu menjadi programmer yang baik. Pada menit-menit awal gangguan, rasa ingin tahu yang sama bisa membuatmu melewatkan orang yang butuh ditolong.',
    sections: [
      { id: 'tarik', title: 'Kenapa “kenapa” menarik begitu kuat', body:
        p('Kelas tambahan daring untuk siswa kelas akhir dimulai pukul tujuh malam. Pukul 19.04, video berhenti untuk banyak siswa. Kamu melihat satu pesan aneh di catatan server, dan kepalamu langsung bekerja: apa artinya, dari mana datangnya?',
          'Pertanyaan itu memikat karena menjanjikan akhir yang bersih. Temukan penyebabnya, perbaiki, dan semua pertanyaan lain hilang dengan sendirinya. Selain itu, ia wilayah yang kamu kuasai. Memutuskan apa yang harus dikatakan kepada para siswa jauh lebih canggung daripada membaca pesan error.',
          'Sayangnya jawabannya datang kapan pun ia mau, dan siswa yang menatap layar beku tidak ikut merasakan asyiknya penyelidikan.') },
      { id: 'tiga', title: 'Tiga pertanyaan yang mendahului', body:
        stack('Yang menopang pencarian yang tenang', 'Dibaca dari bawah. Lapisan atas baru kokoh kalau yang di bawahnya sudah ada.',
          { name: 'Kenapa ini terjadi?', does: 'Memperbaiki sampai ke akar.', without: 'masalahnya bisa datang lagi' },
          { name: 'Apa yang masih jalan?', does: 'Memberi jalan sementara.', without: 'orang hanya bisa menunggu' },
          { name: 'Siapa yang mengatur?', does: 'Menyatukan kabar dan keputusan.', without: 'tiap orang jalan sendiri' },
          { name: 'Seberapa besar?', does: 'Menentukan ukuran tindakan.', without: 'reaksi ikut perasaan' }) +
        p('Pada kelas daring tadi, tiga jawaban itu mungkin berbunyi begini: sekitar separuh siswa, guru piket yang mengatur, dan fitur obrolan serta berkas materi masih bisa dibuka. Dari sana guru dapat meminta siswa membaca halaman tertentu selama sepuluh menit. Kelas tidak berhenti, dan kamu mendapat sepuluh menit yang tenang.') },
      { id: 'alasan', title: 'Kenapa urutan ini bertahan', body:
        p('Alasan pertama adalah kepastian. Tiga pertanyaan awal bisa dijawab dalam hitungan menit dengan data yang ada. Pertanyaan “kenapa” tidak bisa dijadwalkan. Mendahulukan yang pasti selesai membuat sesuatu yang berguna tetap terjadi, apa pun hasil penyelidikannya.',
          'Alasan kedua, jawaban awal memperbaiki pertanyaan berikutnya. “Kenapa video berhenti?” sangat luas. “Kenapa video berhenti sejak 19.04, hanya untuk siswa yang masuk lewat aplikasi HP?” sudah setengah terjawab.',
          'Alasan ketiga menyangkut izin. Setelah orang tertolong, kamu boleh mencari dengan sabar. Kamu tidak lagi tergoda memasang tambalan pertama yang terlihat berhasil hanya supaya telepon berhenti berdering.') },
      { id: 'igd', title: 'Urutan yang sama di ruang gawat darurat', body:
        p('Petugas di pintu instalasi gawat darurat memilah pasien sebelum ada diagnosis lengkap. Mereka memeriksa siapa yang tidak bisa menunggu dan apa yang harus dijaga sekarang, misalnya jalan napas. Nama penyakitnya dicari sesudah keadaan stabil, dengan pemeriksaan yang memakan waktu.') +
        dots('Yang dicari pada menit awal', 'Gambaran bobot perhatian untuk gangguan sistem.',
          ['Siapa yang tidak bisa menunggu', 5, 'Menentukan siapa yang ditolong dulu.'],
          ['Apa yang harus dijaga', 4, 'Uang, data, keselamatan.'],
          ['Apa yang masih bekerja', 4, 'Bahan untuk jalan sementara.'],
          ['Penyebab lengkap', 1, 'Naik ke puncak setelah reda.']) +
        p('Perbandingan ini punya batas. Aplikasi jarang menyangkut nyawa, dan kamu tidak perlu meniru ketegangannya. Yang layak dipinjam hanyalah keberanian untuk bertindak sebelum tahu semuanya.') },
      { id: 'parkir', title: 'Beri tempat untuk rasa penasaran', body:
        p('Menyuruh kepala berhenti bertanya “kenapa” hampir mustahil. Yang bisa kamu lakukan adalah menyediakan tempat parkirnya. Buka satu catatan berjudul “dugaan”, dan setiap kali muncul ide, tulis satu baris: jam, dugaan, bukti yang ada.',
          'Pada kelas daring tadi isinya mungkin seperti ini. 19.05, ada pesan aneh soal koneksi habis. 19.07, siswa di aplikasi HP lebih banyak terkena. 19.09, sore tadi ada perubahan pengaturan. Ketiganya tidak dikejar saat itu juga, tetapi tidak ada yang hilang.',
          'Begitu keadaan reda, kamu membuka catatan tersebut dan sering menemukan bahwa dugaan pertama tidak cocok dengan baris kedua. Memarkir dugaan memberi waktu bagi bukti lain untuk datang, sehingga penyelidikanmu mulai dari tiga petunjuk sekaligus.') },
      { id: 'patah', title: 'Ketika penyebab memang harus lebih dulu', body:
        p('Ada keadaan ketika menolong tanpa memahami penyebab malah menambah kerusakan. Kalau saldo siswa berkurang sendiri, mengembalikannya satu per satu tidak berguna selama prosesnya masih memotong. Kamu perlu tahu cukup banyak untuk menghentikan prosesnya. Perhatikan kata “cukup”: kamu mencari kerannya, belum mencari siapa yang memasang pipanya.',
          'Ada juga gangguan yang penyebabnya terpampang di depan mata. Sertifikat situs kedaluwarsa hari ini, peramban mengatakannya dengan jelas, dan memperbaruinya butuh lima menit. Tidak perlu upacara, perbarui saja lalu periksa siapa yang sempat kena.',
          'Dan jangan sampai urutan ini dipakai sebagai alasan untuk tidak pernah kembali. “Kenapa” boleh menunggu giliran, tetapi gilirannya harus datang. Tulis siapa yang akan mencarinya dan kapan, sebelum semua orang pulang dengan lega.') }
    ]
  },
  {
    no: 34, kind: 'Mitos', slug: 'w18-34-semua-laporan-darurat',
    title: 'Mitos: Tim yang Peduli Memperlakukan Semua Laporan sebagai Darurat',
    excerpt: 'Sirene untuk setiap laporan terdengar seperti pelayanan terbaik, sampai tidak ada lagi yang menoleh. Pakai satu ukuran untuk memilih mana yang mendesak.',
    tags: ['Prioritas', 'Layanan'],
    lead: 'Semangatnya baik: setiap pengguna penting, jadi setiap laporan harus segera ditangani semua orang. Coba jalankan sebulan, lalu lihat siapa yang masih membuka notifikasinya.',
    sections: [
      { id: 'hangat', title: 'Mitos yang lahir dari niat baik', body:
        p('Aplikasi pencari kos menerima laporan setiap hari. Foto kamar terbalik, nomor pemilik salah, peta lambat, pembayaran uang muka gagal. Setelah satu keluhan besar terlambat dibalas, timmu membuat aturan baru: semua laporan masuk ke kanal darurat dan semua orang harus melihatnya.',
          'Minggu pertama terasa hebat. Laporan dibalas dalam hitungan menit. Pengguna senang, dan atasan memuji kecepatannya. Dari sini mudah sekali menyimpulkan bahwa peduli berarti sigap terhadap apa saja.',
          'Lagi pula, memilah terasa kejam. Siapa kamu sampai bisa berkata bahwa masalah seseorang tidak mendesak?') },
      { id: 'lelah', title: 'Sirene yang menjadi suara latar', body:
        p('Perhatian manusia menyesuaikan diri. Bunyi yang datang dua puluh kali sehari dan hampir selalu soal foto terbalik akan dipelajari otak sebagai bunyi yang aman diabaikan. Tidak ada yang memutuskan untuk berhenti peduli. Hal itu terjadi dengan sendirinya.') +
        cycle('Bagaimana sirene kehilangan arti', 'Putarannya pelan, sehingga baru terasa ketika laporan yang gawat ikut terlewat.', 'Alarm',
          ['Semua dianggap gawat', 'setiap laporan membunyikan kanal'],
          ['Sebagian besar ternyata ringan', 'foto, ejaan, usulan'],
          ['Orang mulai menunda', '“nanti juga ada yang lihat”'],
          ['Laporan gawat ikut tertunda', 'uang muka terpotong dua kali'],
          ['Aturan diperketat', 'alarm ditambah lagi']) +
        p('Perhatikan langkah kelima. Setelah laporan penting terlewat, reaksi yang wajar adalah menambah alarm. Putarannya makin cepat, dan orang yang paling rajin menjadi yang paling dulu kelelahan.') },
      { id: 'ukuran', title: 'Satu ukuran yang cukup', body:
        p('Kamu tidak memerlukan sepuluh tingkat keparahan. Mulailah dengan satu pertanyaan: ' + b('adakah orang yang tidak bisa menyelesaikan kebutuhannya sekarang juga?')) +
        fig('Memilah dalam sepuluh detik', 'Kedua jalan sama-sama berujung pada penanganan. Yang berbeda hanyalah siapa yang dibangunkan.',
          row(node('Laporan masuk', 'dari mana pun'), arr(), ask('Ada yang terjebak sekarang?')),
          row(node('Ya', 'kumpulkan tim', true), node('Tidak', 'antrean biasa, dengan tanggal'))) +
        p('Calon penyewa yang uang mukanya terpotong sementara kamarnya dipesan orang lain sedang terjebak. Pemilik kos yang fotonya terbalik merasa terganggu, tetapi kamarnya masih bisa dilihat dan disewa. Keduanya layak dibereskan. Hanya yang pertama yang layak menghentikan makan siang tiga orang.') },
      { id: 'hormat', title: 'Tidak mendesak tetap harus dihormati', body:
        p('Memilah menjadi kejam ketika kelompok “tidak mendesak” berarti dilupakan. Yang membuatnya adil adalah kepastian. Bandingkan dua balasan untuk laporan foto terbalik:') +
        chat('Balasan yang menghormati', 'Jujur soal urutan, jelas soal waktu.',
          { who: 'Pemilik kos', text: 'Foto kamar saya terbalik semua.' },
          { who: 'Kamu', text: 'Terima kasih, sudah kami lihat. Kamar Ibu/Bapak tetap tampil di pencarian. Kami betulkan sebelum Kamis dan kabari di sini.', me: true }) +
        p('Bagi kebanyakan orang, tanggal yang ditepati lebih berharga daripada balasan tiga menit yang berisi “segera kami proses”. Sediakan juga jalan naik kelas. Kalau laporan ringan yang sama datang dari banyak orang, atau ternyata membuat seseorang terjebak, pindahkan ia ke jalur mendesak tanpa merasa salah menilai di awal.') },
      { id: 'ragu', title: 'Kalau kamu ragu', body:
        p('Sebagian laporan tidak mau masuk ke salah satu kotak. “Peta tidak muncul” bisa berarti merepotkan, bisa juga berarti seseorang sedang berdiri di jalan yang gelap mencari kosnya. Pada keadaan ragu, tanyakan satu hal kepada pelapor: “Apa yang sedang ingin Kakak lakukan sekarang?” Jawabannya biasanya langsung menentukan kotaknya.',
          'Kalau pelapor tidak bisa dihubungi, anggap mendesak selama beberapa menit pemeriksaan pertama, lalu turunkan kalau terbukti ringan. Satu orang yang memeriksa sudah cukup. Seluruh tim baru dipanggil sesudah ia menemukan orang yang terjebak.') },
      { id: 'pindah', title: 'Keluar dari kebiasaan sirene', body:
        p('Kalau timmu sudah telanjur di sana, jangan langsung menutup kanal darurat. Ambil laporan dua minggu terakhir, lalu tandai mana yang benar-benar berisi orang terjebak. Tunjukkan jumlahnya kepada tim, supaya keputusan memilah lahir dari catatan kalian sendiri.',
          'Sesudah itu pisahkan kanalnya dan beri tahu siapa yang memeriksa antrean biasa, pada jam berapa. Tanpa pemeriksa tetap, orang akan kembali memakai kanal darurat karena hanya di sana mereka dibalas.') },
      { id: 'benar', title: 'Kapan semuanya memang darurat', body:
        p('Beberapa hari setelah peluncuran, ketika penggunanya masih sedikit dan kamu belum tahu mana yang rapuh, memperlakukan setiap laporan sebagai prioritas bisa masuk akal. Laporan sedikit, dan setiap laporan mengajarkan sesuatu. Tetapkan saja kapan masa itu berakhir.',
          'Begitu juga untuk sistem yang kesalahan kecilnya bisa melukai orang, seperti alat kesehatan. Di sana ambang “mendesak” memang harus lebih rendah. Untuk aplikasi lain, tanda kepedulian yang bisa diandalkan adalah sirene yang jarang berbunyi, dan ketika berbunyi, semua orang berdiri.') }
    ]
  },
  {
    no: 35, kind: 'Praktik', slug: 'w18-35-kartu-lima-menit',
    title: 'Membuat Kartu Lima Menit untuk Kanal Timmu',
    excerpt: 'Dari daftar umum menjadi kartu yang bisa dipakai siapa pun di timmu: isi tautannya, ganti kata-katanya, lalu uji pada orang yang belum pernah melihatnya.',
    tags: ['Template', 'Insiden'],
    lead: 'Kartu yang bagus bisa dijalankan oleh orang yang baru bangun tidur. Kalau untuk memakainya seseorang harus bertanya kepadamu, kartunya belum selesai.',
    sections: [
      { id: 'kerangka', title: 'Mulai dari kerangka', body:
        p('Ini versi umumnya, lima baris yang masih kosong:') +
        quote('1. Catat jam kejadian dan kata-kata pelapor.', '2. Coba langkah yang sama di [tempat yang sama].', '3. Cari laporan kedua di [kanal], lihat kegagalan di [tautan].', '4. Kalau ada yang kedua, sebut satu nama pemegang kendali.', '5. Ukur: siapa, di mana, sejak kapan, apa yang masih jalan.') +
        p('Dalam bentuk ini kartunya enak dibaca dan hampir tidak berguna. Semua bagian yang sulit masih berada di dalam kurung. Pekerjaanmu adalah membuka setiap kurung itu sekarang, selagi tidak ada yang menunggu.') },
      { id: 'contoh', title: 'Mengisinya untuk aplikasi booking bengkel', body:
        p('Misalkan timmu mengurus aplikasi pemesanan servis motor. Pelanggan memilih jam, bengkel melihat jadwalnya, dan montir menandai pekerjaan selesai. Mari kita isi satu per satu.') +
        ol(b('Tempat yang sama.') + ' Pelanggan memakai aplikasi versi rilis di HP. Maka langkah dua menjadi: “Buka aplikasi rilis di HP cadangan (laci meja depan), pesan servis di Bengkel Uji.” Bengkel Uji adalah data khusus di server sungguhan, supaya percobaanmu tidak mengisi jadwal bengkel orang.',
          b('Laporan kedua.') + ' Ada dua pintu masuk laporan: obrolan pelanggan dan grup bengkel mitra. Tulis keduanya. Kalau hanya satu yang disebut, separuh laporan tidak akan terlihat.',
          b('Catatan kegagalan.') + ' Tempel tautan yang langsung menampilkan pemesanan gagal selama satu jam terakhir. Jangan menempel halaman depan alat pemantauan, karena orang yang panik akan tersesat di menunya.',
          b('Nama.') + ' Tulis nama pengatur untuk jam kerja, cadangannya, dan nomor teleponnya.',
          b('Ukuran.') + ' Sebut angka hari biasa sebagai pembanding, misalnya “normalnya 0 sampai 3 gagal per jam”. Angka ini contoh, isi dengan milikmu.') },
      { id: 'jadi', title: 'Kartu yang sudah jadi', body:
        table(['Langkah', 'Isi untuk aplikasi bengkel'],
          ['1. Catat', 'Jam, kata pelapor, kode bengkel'],
          ['2. Coba', 'HP cadangan, Bengkel Uji, versi rilis'],
          ['3. Cari', 'Obrolan pelanggan + grup mitra + [tautan gagal 1 jam]'],
          ['4. Nama', '[Nama pengatur], cadangan [Nama], telepon'],
          ['5. Ukur', 'Bengkel mana, sejak kapan, normalnya 0–3. Jadwal cetak masih bisa?']) +
        p('Lihat tambahan kecil di baris terakhir. Bengkel mencetak jadwal setiap pagi, jadi kertas itu bisa menjadi pegangan ketika layar kosong. Menuliskannya di kartu berarti orang yang bertugas tidak perlu menemukannya sendiri di bawah tekanan.') },
      { id: 'uji', title: 'Uji pada orang yang belum pernah melihatnya', body:
        p('Berikan kartu itu kepada satu rekan, idealnya dari bagian lain. Ceritakan laporan rekaan: “Pelanggan bilang jam servisnya hilang.” Lalu diam dan perhatikan selama lima menit.') +
        ul('Di mana ia berhenti membaca dan bertanya? Kalimat itu perlu ditulis ulang.',
          'Apakah ia bisa membuka semua tautan dengan akunnya sendiri? Hak akses adalah kegagalan yang paling sering tersembunyi.',
          'Apakah HP cadangannya terisi daya dan aplikasinya sudah terbaru?',
          'Berapa menit sampai ia menyebut angka dampak pertama?') +
        p('Tahan keinginan untuk membantu. Setiap bantuanmu menutupi satu lubang di kartu, dan pada malam gangguan kamu mungkin sedang tidak ada di sana.') },
      { id: 'jangan', title: 'Yang sebaiknya tidak masuk kartu', body:
        p('Setelah uji coba, rekan-rekanmu akan mengusulkan tambahan. Cara memulihkan server, daftar kontak vendor, contoh kalimat untuk pelanggan. Semuanya berguna, dan semuanya membuat kartu bertambah panjang sampai tidak ada yang membacanya.',
          'Pakai satu saringan: apakah hal ini dibutuhkan dalam lima menit pertama? Kalau tidak, taruh di halaman lain dan cantumkan tautannya di bagian paling bawah. Kata sandi juga jangan pernah ditulis di sana. Sebut saja di mana orang yang berhak bisa mengambilnya.') },
      { id: 'taruh', title: 'Menaruh dan merawatnya', body:
        p('Taruh kartu di tempat laporan datang, misalnya tersemat di kanal tim. Dokumen yang rapi di folder keempat tidak akan dibuka siapa pun. Simpan satu salinan yang tidak bergantung pada sistemmu sendiri, sebab kartu yang ikut mati bersama aplikasinya agak ironis.',
          'Kartu akan basi. Orang pindah tim, tautan berganti, HP cadangan dipinjam. Pasang jadwal pemeriksaan singkat, dan jadikan setiap gangguan sebagai kesempatan memperbaruinya selagi kekurangannya masih segar di ingatan.') +
        checks('Kartumu siap dipakai kalau',
          'Muat di satu layar HP tanpa menggulir jauh.',
          'Tautan nomor tiga langsung menampilkan kegagalan terbaru.',
          'Setiap nama punya cadangan dan nomor telepon.',
          'Angka normal tertulis sebagai pembanding.',
          'Satu orang di luar pembuatnya sudah pernah mencobanya.',
          'Ada tanggal pemeriksaan berikutnya.') +
        p('Kalau hari ini kamu hanya punya sepuluh menit, isi baris ketiga. Tautan yang tepat di sana sudah mengubah lima menit pertamamu lebih banyak daripada empat baris lainnya.') }
    ]
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w18-36-hal-pertama-yang-dibuka',
    title: 'Apa yang Pertama Kamu Buka Saat Laporan Masuk?',
    excerpt: 'Catatan server, kode, grup tim, atau aplikasinya sendiri? Gerakan pertamamu menyimpan kebiasaan lama. Kenali untungnya, lalu tutup celahnya.',
    tags: ['Refleksi', 'Kebiasaan'],
    lead: 'Tanganmu sudah bergerak sebelum kamu sempat memutuskan. Jendela mana yang ia tuju pertama kali menceritakan banyak hal tentang cara kamu menangani masalah.',
    sections: [
      { id: 'rekam', title: 'Tangkap gerakan pertamamu', body:
        p('Bayangkan kamu mengurus aplikasi iuran warga. Seorang bendahara RT menulis, “Iuran warga saya tidak masuk, padahal sudah bayar.” Jangan pikirkan jawaban terbaik. Sebutkan jendela apa yang akan kamu buka dalam sepuluh detik pertama.',
          'Kalau ragu, lihat riwayat peramban atau percakapan dari laporan terakhir yang sungguh terjadi. Ingatan suka merapikan diri. Riwayat menunjukkan bahwa kamu membuka editor pada 09.02 dan baru melihat catatan pembayaran pada 09.20.') },
      { id: 'empat', title: 'Empat pintu dan apa artinya', body:
        table(['Yang dibuka dulu', 'Kekuatanmu', 'Yang mudah terlewat'],
          ['Catatan server', 'Mencari bukti', 'Lupa membalas orangnya'],
          ['Kode', 'Cepat menemukan penyebab', 'Luas masalah belum diketahui'],
          ['Grup tim', 'Tidak bekerja sendirian', 'Bertanya sebelum punya bahan'],
          ['Aplikasinya', 'Melihat seperti pengguna', 'Akun dan servermu mungkin berbeda']) +
        p('Tidak ada pintu yang salah. Setiap pintu menjawab satu pertanyaan dengan baik dan membiarkan pertanyaan lain kosong. Yang perlu diketahui adalah pertanyaan mana yang selalu kamu biarkan kosong.',
          'Ada juga pintu kelima yang jarang diakui: tidak membuka apa-apa. Kamu membaca laporannya, merasa sedang sibuk, dan menandainya belum dibaca. Kalau itu yang sering terjadi, tuliskan tanpa rasa bersalah. Mungkin laporannya memang selalu datang pada saat kamu tidak seharusnya berjaga, dan yang perlu diubah adalah jadwalnya.') },
      { id: 'gali', title: 'Pertanyaan untuk menggali', body:
        ol(b('Dari mana kebiasaan itu berasal?') + ' Mungkin dulu kamu pernah menemukan bug dalam semenit dengan langsung membuka kode. Satu keberhasilan yang berkesan bisa membentuk refleks bertahun-tahun.',
          b('Kapan terakhir kali refleks itu merugikanmu?') + ' Cari satu kejadian, sekecil apa pun. Kalau kamu tidak menemukannya, tanyakan kepada rekan yang ikut menangani.',
          b('Berapa lama sampai pelapor tahu pesannya dibaca?') + ' Bendahara RT tadi mungkin sedang ditanyai warganya. Balasan satu kalimat berarti banyak baginya.',
          b('Pada menit keberapa kamu tahu jumlah yang kena?') + ' Kalau jawabannya “setelah selesai”, kamu baru saja menemukan celah terbesarmu.',
          b('Apa yang kamu lakukan berbeda ketika lelah?') + ' Refleks yang keluar pada jam sepuluh malam adalah refleks yang sebenarnya.') },
      { id: 'peta', title: 'Letakkan kebiasaanmu di peta', body:
        quad('Gerakan pertama yang biasa kamu ambil', 'Pojok kanan atas dicapai dengan satu kebiasaan kecil, tanpa perlu mengubah kepribadian.',
          ['Lambat dapat bukti', 'Cepat dapat bukti'], ['Orangnya dikabari', 'Orangnya menunggu'],
          [['Ramah', 'dibalas cepat, bahannya kosong'], ['Dituju', 'satu balasan, satu pencarian'],
           ['Tersangkut', 'sibuk menebak'], ['Penyendiri', 'bukti ada, pelapor tidak tahu']], 1) +
        p('Orang yang membuka kode atau catatan lebih dulu biasanya berada di kanan bawah. Orang yang membuka grup biasanya di kiri atas. Dua-duanya hanya kurang satu langkah untuk sampai ke kotak yang dituju, dan langkahnya berbeda.',
          'Kalau kamu bekerja dalam tim, bandingkan petanya dengan rekan terdekat. Pasangan penyendiri dan si ramah ternyata cocok sekali, asal keduanya tahu siapa melakukan apa.') },
      { id: 'pasang', title: 'Pasangkan refleks lama dengan langkah baru', body:
        p('Menghapus refleks itu sulit. Menempelkan sesuatu di belakangnya jauh lebih mungkin. Pilih kalimat yang sesuai denganmu:') +
        ul('“Sebelum membuka kode, kubalas dulu: sudah kubaca, kukabari jam ...”',
          '“Sesudah membuka catatan server, kuhitung barisnya, jangan hanya kubaca satu.”',
          '“Sebelum bertanya di grup, kubawa satu fakta: jam, tempat, atau jumlah.”',
          '“Sesudah mencoba di aplikasi, kutulis di server mana aku mencobanya.”') +
        p('Tulis kalimat pilihanmu di tempat yang dilewati gerakan pertamamu. Kalau kamu selalu lari ke editor, tempelkan catatannya di layar. Kalau larinya ke grup, jadikan pesan tersemat.') },
      { id: 'rekan', title: 'Minta orang lain melihatnya', body:
        p('Kebiasaan sendiri sulit dilihat dari dalam. Tanyakan kepada satu rekan yang sering menangani laporan bersamamu: “Kalau ada masalah, biasanya aku langsung ngapain?” Terima jawabannya tanpa membela diri, lalu bandingkan dengan yang kamu tulis di awal.',
          'Selisihnya menarik. Kamu mungkin mengira selalu membalas dulu, sementara rekanmu mengingatmu sebagai orang yang menghilang sepuluh menit lalu muncul dengan perbaikan. Dua-duanya bisa benar pada hari yang berbeda. Yang ia ingat biasanya terjadi pada hari yang paling berat.') },
      { id: 'langkah', title: 'Satu perubahan, tiga laporan', body:
        p('Coba kalimat itu untuk tiga laporan berikutnya, termasuk yang ringan. Laporan ringan adalah tempat latihan terbaik karena tidak ada yang dirugikan ketika kamu lupa.',
          'Setelah yang ketiga, tanyakan apakah gerakannya mulai terasa wajar. Kalau masih harus dipaksa, mungkin kalimatnya terlalu panjang atau letaknya kurang pas, jadi ubah salah satunya. Kalau sudah keluar sendiri, kamu boleh memilih celah berikutnya. Suatu sore nanti, ketika sebuah laporan ternyata gawat, tanganmu akan bergerak ke tempat yang benar sebelum kamu sempat panik.') }
    ]
  }
];
