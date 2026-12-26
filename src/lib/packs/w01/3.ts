import { p, ul, ol, b, c, h3, quote, table, vs, checks, story, iceberg, receipt, dots, quad, range, chat, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w01-13-siapa-dan-kapan-tombol-ditekan',
    title: 'Tombol Itu untuk Siapa, dan Boleh Ditekan Kapan?',
    excerpt: 'Satu tombol Batal bisa punya arti berbeda di setiap tahap pesanan. Pelajari cara membuka aturan yang belum tertulis sebelum kamu menulis kodenya.',
    tags: ['Requirement', 'Aturan Bisnis'],
    lead: 'Tombolnya selesai dalam hitungan menit. Yang lama adalah menjawab siapa yang boleh menekannya, pada keadaan apa, dan apa saja yang ikut bergerak setelah itu.',
    sections: [
      { id: 'satu-tombol', title: 'Satu tombol, beberapa kejadian', body:
        p('Bayangkan kamu diminta menambah tombol Batal di halaman pesanan sebuah toko online. Kamu mencobanya pada pesanan yang baru dibuat. Status berubah, tampilannya rapi, selesai.',
          'Sekarang coba tombol yang sama pada pesanan yang sudah dibayar. Statusnya juga berubah, tetapi uang pembeli masih berada di toko. Coba lagi pada pesanan yang sudah dibawa kurir. Di layar tertulis “dibatalkan”, sementara paketnya tetap melaju ke alamat tujuan.',
          'Kodenya sama persis di ketiga percobaan. Yang berbeda adalah ' + b('kejadian di dunia nyata') + ' yang diwakilinya. Membatalkan pesanan yang belum dibayar cukup dengan melupakan sebuah niat. Membatalkan pesanan di tangan kurir berarti memutar balik kerja beberapa orang.') +
        iceberg('Tombol Batal dan isinya', 'Contoh untuk toko online. Setiap baris di bawah air butuh keputusan seseorang.', 'Tombol “Batalkan pesanan”',
          'Pengembalian uang', 'Stok yang harus kembali', 'Voucher yang sudah terpakai', 'Barang yang sedang dikemas', 'Kabar ke gudang dan kurir') },
      { id: 'kapan', title: 'Mulai dari “kapan”', body:
        p('Cara termudah menemukan aturan yang hilang adalah menuliskan perjalanan hidup datanya. Sebuah pesanan lahir, dibayar, dikemas, dikirim, lalu diterima. Setelah itu tanyakan hal yang sama di setiap tahap: kalau tombol ini ditekan sekarang, apa yang seharusnya terjadi?') +
        table(['Tahap', 'Boleh batal?', 'Yang ikut bergerak'],
          ['Belum dibayar', 'Ya, langsung', 'Stok yang sempat ditahan dilepas'],
          ['Sudah dibayar', 'Ya, dengan proses', 'Uang, stok, voucher'],
          ['Sedang dikemas', 'Perlu keputusan', 'Uang, stok, pekerjaan gudang'],
          ['Di tangan kurir', 'Biasanya lewat retur', 'Uang, paket, ongkos kirim'],
          ['Sudah diterima', 'Tidak, ini retur', 'Proses lain yang terpisah']) +
        p('Isi tabel di atas hanya contoh, dan jawaban di tempatmu bisa berbeda. Yang penting adalah bentuknya. Begitu tahapnya berjajar, sel yang kosong langsung kelihatan. Kamu tidak perlu jenius untuk menemukan kasus sulit, karena tabelnya yang menunjuk.',
          'Perhatikan baris terakhir. Ada tahap yang jawabannya “ini urusan lain”. Temuan seperti itu berharga, karena ia mencegah satu tombol dipaksa menampung dua proses yang aturannya berbeda.') },
      { id: 'siapa', title: 'Lanjutkan dengan “siapa”', body:
        p('Pertanyaan kedua sering terasa sepele: siapa yang boleh menekan? Jawaban spontannya “pembeli, dong”. Lalu muncul admin yang membantu pembeli lewat telepon, petugas gudang yang menemukan barang rusak, dan sistem yang membatalkan otomatis karena tidak kunjung dibayar.',
          'Keempatnya menghasilkan status yang sama, tetapi alasannya berlainan. Pembeli berubah pikiran, toko kehabisan barang, atau waktunya habis. Kalau semuanya disimpan sebagai “dibatalkan” saja, sebulan kemudian tidak ada yang bisa menjawab mengapa banyak pesanan batal. Pengembalian uangnya pun bisa berbeda: pembatalan oleh toko mungkin harus mengembalikan ongkos penuh.') +
        p('Dari dua pertanyaan ini kamu sudah mendapat kalimat aturan yang bisa diuji: ' + b('siapa') + ' boleh melakukan ' + b('apa') + ' selama ' + b('tahap apa') + '. Misalnya, “pembeli boleh membatalkan pesanannya sendiri selama belum dikemas”. Satu kalimat, bisa dibaca orang operasional, dan bisa diterjemahkan menjadi test.') },
      { id: 'server', title: 'Menyembunyikan tombol belum cukup', body:
        p('Setelah aturannya jelas, godaan berikutnya adalah menyembunyikan tombol ketika tahapnya tidak cocok, lalu merasa aman. Padahal halaman di ponsel pembeli bisa saja dibuka sepuluh menit lalu. Tombolnya masih tampil, sementara gudang sudah mulai mengemas.',
          'Karena itu aturan harus diperiksa lagi di server, tepat saat perubahan dilakukan. Pemeriksaan dan perubahan status juga perlu menyatu, misalnya dengan memperbarui data hanya kalau statusnya masih ' + c('dibayar') + '. Kalau keduanya terpisah, ada celah kecil ketika dua orang mengubah pesanan yang sama hampir bersamaan.') +
        p('Tampilan membantu orang memilih dengan benar. Server menjaga supaya pilihan yang sudah kedaluwarsa tidak merusak data. Kamu butuh dua-duanya, dan dua-duanya perlu ikut dihitung ketika menaksir waktu.') },
      { id: 'cukup', title: 'Seberapa jauh harus digali', body:
        p('Membuka semua aturan bukan berarti semuanya harus dibuat. Dari tabel tadi kamu bisa mengusulkan versi pertama yang hanya melayani pesanan belum dibayar, sisanya tetap lewat layanan pelanggan. Itu keputusan yang sah, selama diambil dengan sadar dan diumumkan.',
          'Kamu juga tidak perlu melakukan ini untuk setiap tombol. Tombol “Salin nomor resi” tidak mengubah apa pun, jadi kerjakan saja. Pakai tabel tahap ketika tombolnya mengubah status, uang, atau pekerjaan orang lain.') +
        quote('Coba di permintaan berikutnya: tulis tahap hidup datanya di kertas, lalu isi kolom “boleh?” satu per satu. Kalau ada tiga sel yang tidak bisa kamu isi, kamu baru saja menemukan bahan obrolan dengan peminta fitur.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w01-14-status-batal-uang-masih-di-toko',
    title: 'Statusnya Batal, Uangnya Masih di Toko',
    excerpt: 'Beberapa jam sebelum rilis kamu menemukan lubang besar. Ini cara membaca situasinya dan apa yang dikerjakan pada sepuluh menit pertama.',
    tags: ['Rilis', 'Pengujian'],
    lead: 'Kamu menekan tombol sekali lagi, sekadar memastikan. Layarnya benar, angkanya salah, dan jadwal rilis tinggal beberapa jam.',
    sections: [
      { id: 'momen', title: 'Momen yang bikin diam', body:
        p('Fiturnya sudah siap naik. Karena masih ada waktu, kamu mencoba satu pesanan lagi, kali ini yang sudah dibayar. Status berubah menjadi “dibatalkan”, persis seperti rencana.',
          'Lalu matamu turun ke baris pembayaran. Lunas. Pesanannya sudah tidak ada, uangnya masih ada. Tidak ada pesan error, tidak ada yang merah di log. Sistem melakukan tepat apa yang kamu suruh, dan justru di situ masalahnya.',
          'Rasa tidak nyaman ini mirip menemukan kompor menyala saat sudah di depan pintu. Kabar baiknya, kamu masih di rumah.') },
      { id: 'sebenarnya', title: 'Apa yang sebenarnya terjadi', body:
        p('Yang kamu temukan lebih besar daripada bug. Kode yang salah bisa dibetulkan dengan mengubah baris. Di sini belum ada yang memutuskan apa yang ' + b('seharusnya') + ' terjadi pada uang itu. Dikembalikan otomatis? Diproses manual oleh bagian keuangan? Menjadi saldo toko?',
          'Kamu bisa saja memilih satu dan langsung menulis kodenya. Tetapi itu berarti programmer memutuskan kebijakan uang sendirian, pada hari rilis, tanpa sepengetahuan orang yang nanti menjawab keluhan.') +
        story('Bagaimana satu percobaan membuka semuanya', 'Contoh urutan. Setiap jawaban menarik pertanyaan berikutnya.',
          { at: 'Menit 0', title: 'Mencoba pesanan lunas', text: 'Status menjadi batal, pembayaran tetap lunas.', tag: 'uang', mood: 'down' },
          { at: 'Menit 2', title: 'Melihat daftar barang', text: 'Jumlah stok tidak bertambah kembali.', tag: 'stok', mood: 'down' },
          { at: 'Menit 4', title: 'Mencoba pesanan bervoucher', text: 'Vouchernya tetap tercatat terpakai.', tag: 'promo', mood: 'down' },
          { at: 'Menit 6', title: 'Membuka layar gudang', text: 'Pesanan batal masih muncul di daftar kemas.', tag: 'gudang', mood: 'down' },
          { at: 'Menit 10', title: 'Berhenti mencoba', text: 'Polanya jelas: aturannya memang belum ada.', tag: 'saatnya bicara', mood: 'up' }) },
      { id: 'tanda', title: 'Tanda yang sebenarnya sudah ada', body:
        p('Kalau ditelusuri mundur, lubang seperti ini biasanya meninggalkan jejak sejak awal:') +
        ul('Semua percobaan memakai data yang kamu buat sendiri, beberapa menit sebelumnya.',
          'Kata kerja di permintaannya (batal, hapus, pindah, gabung) hanya kamu terjemahkan menjadi perubahan satu kolom.',
          'Belum ada obrolan dengan siapa pun dari keuangan, gudang, atau layanan pelanggan.',
          'Tidak ada yang bertanya “kalau sudah telanjur bagaimana?” dan kamu merasa lega karenanya.') +
        p('Satu tanda mungkin kebetulan. Kalau tiga di antaranya cocok, jalankan percobaan pada data yang lebih “tua” sebelum mengumumkan apa pun.') },
      { id: 'sepuluh-menit', title: 'Sepuluh menit pertama', body:
        p('Dorongan pertama biasanya menambal diam-diam. Tahan sebentar, lalu kerjakan ini berurutan.') +
        ol(b('Tahan rilisnya.') + ' Kalau fitur lain ikut di dalamnya, matikan tombolnya saja lewat pengaturan atau keluarkan dari paket rilis.',
          b('Pastikan belum ada korban.') + ' Periksa apakah tombol sempat dipakai di data sungguhan. Kalau sudah, catat pesanan mana saja sebelum mengubah apa pun.',
          b('Kumpulkan pertanyaannya tanpa menjawab.') + ' Tulis semua, dari uang sampai notifikasi. Sepuluh menit cukup.',
          b('Kabari peminta fitur.') + ' Sebutkan apa yang ditemukan, akibatnya, dan kapan kabar berikutnya. Jangan menunggu sampai semua jawaban lengkap.') +
        chat('Contoh kabar yang pendek dan cukup', 'Faktanya dulu, lalu akibatnya, lalu langkah berikutnya.',
          { who: 'Kamu', me: true, text: 'Tombol Batal saya tahan dulu. Pada pesanan yang sudah dibayar, statusnya batal tetapi uangnya belum diatur kembali.' },
          { who: 'Operasional', text: 'Waduh. Berarti hari ini tidak jadi?' },
          { who: 'Kamu', me: true, text: 'Belum untuk yang sudah dibayar. Jam 11 saya bawa dua pilihan beserta waktunya. Boleh minta 15 menit?' }) },
      { id: 'bawa', title: 'Yang dibawa ke obrolan 15 menit', body:
        p('Datang dengan dua belas pertanyaan mentah akan membuat rapat singkat itu habis di pertanyaan ketiga. Susun dulu temuanmu menjadi satu kalimat fakta, satu kalimat akibat, dan dua pilihan yang masing-masing punya harga.',
          'Contohnya: “Pesanan lunas bisa dibatalkan, tetapi uangnya tidak ikut kembali. Pilihan pertama, hari ini tombolnya hanya untuk yang belum dibayar. Pilihan kedua, kita tunda sampai alur pengembalian uang disepakati dengan keuangan.” Orang operasional bisa memilih dari sana tanpa perlu memahami isi database.',
          'Ajak juga orang yang akan menanggung akibatnya. Kalau pilihannya menyangkut uang, satu orang keuangan di obrolan itu menghemat satu putaran tanya jawab. Sesudahnya, tulis keputusan dan nama pemutusnya di tempat yang bisa dibaca semua orang.') },
      { id: 'pilihan', title: 'Pilihan yang biasanya masih terbuka', body:
        p('Menunda semuanya jarang menjadi satu-satunya jalan. Kamu bisa merilis tombol hanya untuk pesanan yang belum dibayar. Kamu bisa menjadikan tombol itu ' + b('pengajuan') + ' batal yang diproses manusia. Kamu juga bisa menunda dan mencari tahu lebih dulu mengapa pembeli ingin batal.',
          'Yang sebaiknya dihindari adalah merilis apa adanya dengan janji “nanti uangnya diurus manual”, tanpa memberi tahu orang yang akan mengurusnya. Janji seperti itu berubah menjadi daftar keluhan milik orang lain.') +
        p('Setelah semuanya reda, simpan satu kebiasaan dari hari ini: percobaan terakhirmu sebaiknya terjadi pada awal pengerjaan. Pesanan yang sudah dibayar bisa dicoba di hari pertama, ketika temuan yang sama hanya mengubah rencana dan belum mengubah janji.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w01-15-hitung-ruangan-jangan-pintu',
    title: 'Hitung Ruangannya, Jangan Cuma Pintunya',
    excerpt: 'Mengapa dua tombol yang tampak kembar bisa berbeda jauh ongkosnya, dan cara menaksir pekerjaan dari apa yang disentuhnya di belakang layar.',
    tags: ['Estimasi', 'Desain Sistem'],
    lead: 'Antarmuka adalah pintu masuk ke sebuah aturan. Ukuran pintu tidak pernah memberi tahu seberapa luas ruangan di baliknya.',
    sections: [
      { id: 'dua-tombol', title: 'Dua tombol kembar, ongkos berbeda', body:
        p('Letakkan dua tombol bersebelahan di halaman pesanan: “Salin nomor resi” dan “Batalkan pesanan”. Ukuran sama, warna sama, sama-sama satu ketukan. Dari kursi peminta fitur, keduanya pekerjaan yang setara.',
          'Tombol pertama mengambil teks yang sudah ada di layar. Kalau gagal, pengguna mengetuk lagi. Tombol kedua mengubah sejarah sebuah transaksi. Kalau gagal di tengah jalan, ada orang yang kehilangan uang atau barang.') +
        dots('Seberapa luas ruangan di baliknya', 'Penilaian kasar dalam kata, bukan hasil pengukuran.',
          ['Salin nomor resi', 1, 'Tidak ada data berubah'],
          ['Tandai favorit', 2, 'Satu data, milik satu orang'],
          ['Ubah alamat', 3, 'Data dipakai gudang dan kurir'],
          ['Batalkan pesanan', 5, 'Uang, stok, promo, dan pengiriman']) },
      { id: 'prinsip', title: 'Prinsipnya', body:
        p(b('Ongkos sebuah perubahan ditentukan oleh jumlah hal yang harus tetap benar setelahnya.') + ' Tampilan hanya salah satunya, dan sering yang paling murah.',
          'Prinsip ini bertahan karena bagian-bagian sistem saling mengandalkan. Gudang percaya bahwa pesanan di daftarnya memang harus dikemas. Laporan keuangan percaya bahwa pesanan lunas adalah pemasukan. Promo percaya bahwa satu voucher dipakai satu kali. Tombol baru bisa mematahkan salah satu kepercayaan itu tanpa menyentuh layarnya sama sekali.',
          'Setiap ruangan juga punya penjaga. Di balik urusan uang ada orang keuangan dengan jadwal tutup buku. Di balik stok ada petugas gudang dengan cara hitungnya sendiri. Sebagian waktumu akan habis untuk menunggu jawaban mereka, dan waktu itu tetap waktu proyek.') +
        receipt('Struk untuk satu tombol Batal', 'Contoh rincian. Baris pertama adalah satu-satunya yang disebut di permintaan.', 'jauh di atas satu jam',
          ['Tombol dan tulisannya', 'sebentar'],
          ['Aturan per tahap pesanan', 'obrolan dulu'],
          ['Pengembalian uang', 'paling mahal'],
          ['Stok dan voucher', 'perlu test'],
          ['Pesan ke gudang', 'perlu disepakati'],
          ['Catatan siapa membatalkan', 'kecil, sering lupa']) },
      { id: 'domain-lain', title: 'Prinsip yang sama di luar layar', body:
        p('Kamu bisa melihat pola ini pada renovasi rumah. “Cuma tambah satu keran di teras” terdengar seperti urusan membeli keran. Tukang yang berpengalaman akan bertanya dari mana pipanya ditarik, apakah tekanannya cukup, dan ke mana airnya dibuang. Kerannya sendiri dipasang dalam hitungan menit.',
          'Restoran juga begitu. Menambah satu menu berarti menulis satu baris di papan. Di dapur, baris itu bisa berarti bahan baru di kulkas, alat yang dipakai bergantian, dan juru masak yang harus dilatih. Pelanggan melihat papan, dapur menanggung sisanya.',
          'Di kedua contoh, orang yang meminta tidak sedang mengecilkan pekerjaan. Dari tempat mereka berdiri, pintunya memang hanya satu.') },
      { id: 'pakai', title: 'Memakainya saat menaksir', body:
        p('Ketika permintaan datang, tahan dulu angka di kepalamu. Sebutkan kata kerjanya, lalu telusuri siapa saja yang percaya pada data yang akan berubah.') +
        ul('Tabel atau catatan apa yang ditulis, dan fitur lain mana yang membacanya?',
          'Apa yang terjadi bila prosesnya berhenti setelah separuh jalan?',
          'Bisakah perubahan ini ditarik kembali? Kalau tidak, siapa yang harus mengonfirmasi?',
          'Siapa yang jadwal kerjanya berubah karena fitur ini?') +
        p('Hasilnya bisa kamu sampaikan dengan bahasa biasa: “Tombolnya cepat. Yang perlu waktu adalah mengembalikan uang dan memberi tahu gudang.” Kalimat itu jauh lebih mudah diterima daripada “ini kompleks”, karena pendengarnya bisa membayangkan ruangan yang kamu maksud, bahkan bisa menawarkan untuk menutup salah satunya.') },
      { id: 'kecilkan', title: 'Menutup ruangan yang belum perlu', body:
        p('Menghitung ruangan punya manfaat kedua: kamu jadi tahu mana yang bisa ditutup dulu. Kalau tombol Batal hanya muncul sebelum pembayaran, ruangan uang tidak perlu dibuka. Kalau pesanan bervoucher dikecualikan, ruangan promo ikut tertutup. Setiap batas adalah kunci untuk satu pintu di dalam.',
          'Tentu ada yang dikorbankan. Pembeli yang sudah membayar masih harus menghubungi layanan pelanggan, dan mereka perlu diberi tahu di layar yang sama. Tanyakan kepada peminta fitur apakah pengorbanan itu bisa diterima untuk sementara. Mereka lebih mudah menjawab pertanyaan tentang siapa yang belum terlayani daripada pertanyaan tentang seberapa rumit sistemnya.') },
      { id: 'batas', title: 'Kapan prinsip ini meleset', body:
        p('Ada kalanya pintunya justru yang mahal. Editor foto, peta interaktif, atau formulir panjang yang harus nyaman untuk pembaca layar bisa menghabiskan banyak waktu di tampilan, padahal data di belakangnya sederhana.',
          'Ada pula ruangan yang luas tetapi sudah rapi. Kalau tim kamu sudah punya proses pengembalian uang yang teruji, tombol Batal mungkin cukup memanggilnya. Luas ruangan memberi tahu apa yang harus ' + b('diperiksa') + ', sedangkan ongkosnya bergantung pada apa yang sudah tersedia.',
          'Jadi jangan pakai prinsip ini untuk otomatis membesarkan angka. Pakailah untuk memutuskan ke mana kamu harus melihat sebelum menyebut angka.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w01-16-banyak-bertanya-dikira-mempersulit',
    title: 'Banyak Bertanya Dikira Mempersulit',
    excerpt: 'Programmer yang bertanya sering dianggap mencari alasan. Lihat dari mana anggapan itu datang, berapa ongkosnya, dan kapan ia memang benar.',
    tags: ['Komunikasi', 'Requirement'],
    lead: '“Kok jadi ribet, sih? Kan cuma tombol.” Kalau kalimat itu pernah membuatmu menelan pertanyaan, artikel ini untukmu.',
    sections: [
      { id: 'masuk-akal', title: 'Mengapa anggapan ini terasa benar', body:
        p('Coba duduk di kursi peminta fitur. Ia datang membawa sesuatu yang di kepalanya sudah selesai. Ia berharap mendengar kapan jadinya. Yang ia terima malah deretan pertanyaan, sebagian memakai istilah yang tidak ia kenal.',
          'Ditambah lagi, ia mungkin pernah bertemu orang yang memang memakai pertanyaan untuk mengulur waktu. Dari luar, orang yang teliti dan orang yang enggan bekerja mengeluarkan bunyi yang mirip. Keduanya berkata “tergantung” dan keduanya belum mulai.',
          'Jadi kecurigaan itu punya alasan. Masalahnya muncul ketika kamu ikut mempercayainya, lalu memilih diam supaya terlihat kooperatif.') },
      { id: 'ongkos', title: 'Ongkos dari diam', body:
        p('Pertanyaan “kalau pesanannya sudah dibayar bagaimana?” tidak hilang karena tidak diucapkan. Ia menunggu. Kalau kamu tidak menanyakannya di meja kerja, pembeli akan menanyakannya lewat kolom keluhan.') +
        vs('Pertanyaan yang sama, dua waktu', 'Ditanyakan nanti', 'Ditanyakan sekarang',
          ['Datang dari pembeli yang uangnya tertahan', 'Datang dari kamu, sambil minum kopi'],
          ['Butuh perbaikan data satu per satu', 'Butuh satu kalimat aturan'],
          ['Dijawab sambil panik', 'Dijawab dengan pilihan'],
          ['Merusak kepercayaan pada tim', 'Menunjukkan kamu memikirkan akibatnya']) +
        p('Ada ongkos lain yang lebih halus. Saat kamu diam, kamu tetap menjawab pertanyaan itu, hanya saja sendirian dan lewat kode. Kamu memilih bahwa voucher hangus karena itu yang paling mudah ditulis. Berbulan-bulan kemudian orang mengira itu kebijakan toko.') },
      { id: 'sebagian-benar', title: 'Bagian yang memang benar', body:
        p('Mitos ini tidak sepenuhnya salah. Pertanyaan ' + b('bisa') + ' mempersulit, dan sering kali penyebabnya adalah cara menyampaikannya.') +
        ul('Mengirim belasan pertanyaan sekaligus, tanpa urutan mana yang penting.',
          'Menanyakan hal yang bisa kamu cek sendiri di data atau di aplikasi.',
          'Memakai istilah dalam: “Ini soft delete atau hard delete, Bu?”',
          'Bertanya tanpa membawa usulan, sehingga seluruh beban berpikir pindah ke penerima.',
          'Membuka lagi keputusan yang sudah diambil, tanpa informasi baru.') +
        p('Kalau kamu mengenali kebiasaanmu di daftar itu, perbaiki caranya. Jangan buang pertanyaannya.') },
      { id: 'pilih', title: 'Pilih pertanyaan yang mengubah pekerjaan', body:
        p('Dari semua yang kamu tulis, hanya beberapa yang perlu dibawa ke orang lain. Ukur dengan dua hal: apakah jawabannya mengubah apa yang akan dibuat, dan apakah kamu bisa menemukan jawabannya sendiri.') +
        quad('Pertanyaan mana yang dibawa?', 'Kotak yang disorot layak memakai waktu orang lain.',
          ['Bisa dicari sendiri', 'Hanya mereka yang tahu'], ['Mengubah pekerjaan', 'Hampir tidak mengubah'],
          [['Cek dulu', 'Lihat data, lalu konfirmasi'], ['Tanyakan sekarang', 'Uang, batas waktu, hak akses'], ['Lewati', 'Putuskan sendiri'], ['Usulkan bawaan', 'Warna, teks, urutan']]) +
        p('Untuk kotak kanan bawah, kirim usulan yang tinggal disetujui: “Tulisannya saya buat ‘Batalkan pesanan’, ya. Kabari kalau ada istilah lain.” Pertanyaan berubah menjadi keputusan kecil yang bisa dijawab dengan jempol.') +
        p('Untuk kotak yang disorot, sertakan akibatnya. “Kalau sudah dibayar, uangnya otomatis kembali atau diproses keuangan? Yang otomatis perlu waktu lebih lama dibuat.” Sekarang penerima tahu mengapa kamu bertanya.') },
      { id: 'latihan', title: 'Dari dua belas menjadi dua', body:
        p('Ambil contoh permintaan tombol Batal. Di catatanmu ada pertanyaan tentang uang, stok, voucher, hak akses admin, warna tombol, isi email, dan seterusnya. Setelah dipetakan, sebagian besar bisa kamu urus sendiri: aturan voucher terbaca di halaman bantuan, warna mengikuti tombol berbahaya yang sudah ada, dan isi email bisa kamu usulkan.',
          'Yang tersisa dua: sampai tahap mana pesanan boleh dibatalkan, dan siapa yang mengurus uangnya. Kirim keduanya dengan usulan jawaban. Penerima membaca pesan yang selesai dalam satu menit, sementara kamu mendapat keputusan yang menentukan bentuk seluruh pekerjaan.',
          'Sisa pertanyaan tetap kamu simpan. Kalau jawaban pertama mengubah arah, banyak di antaranya tidak perlu ditanyakan sama sekali.') },
      { id: 'pegangan', title: 'Keyakinan pengganti', body:
        quote('Pertanyaan yang baik memperpendek pekerjaan. Kalau pertanyaanmu tidak mengubah apa pun, tidak perlu ditanyakan. Kalau mengubah banyak, sayang untuk dipendam.') +
        p('Ada saat mitosnya benar sepenuhnya: perubahan kecil yang mudah dikembalikan. Untuk mengganti ikon, satu putaran tanya jawab lebih mahal daripada mencobanya lalu menunjukkan hasilnya. Kerjakan, perlihatkan, perbaiki.',
          'Lain kali seseorang berkata “kok ribet”, coba jawab dengan akibat yang konkret: “Saya mau pastikan pembeli yang sudah bayar tidak kehilangan uangnya.” Sulit menganggap kalimat itu sebagai alasan untuk menolak kerja.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w01-17-lima-ruangan-sebelum-menaksir',
    title: 'Lima Ruangan yang Diperiksa Sebelum Menyebut Angka',
    excerpt: 'Metode lima pertanyaan untuk menaksir sebuah tombol, dikerjakan utuh pada satu contoh: tombol Jeda Langganan di aplikasi tempat gym.',
    tags: ['Estimasi', 'Checklist'],
    lead: 'Kamu ditanya “berapa lama?” dan ingin menjawab dengan jujur. Lima pertanyaan berikut membutuhkan sekitar lima belas menit dan membuat angkamu punya alasan.',
    sections: [
      { id: 'contoh', title: 'Contoh yang akan kita kerjakan', body:
        p('Sebuah aplikasi keanggotaan gym menerima permintaan: “Tolong tambah tombol Jeda Langganan. Anggota yang lagi sakit atau mudik suka minta.” Halamannya sudah ada, tombol Perpanjang sudah ada, dan kolom status di database juga sudah ada.',
          'Tebakan pertama mungkin setengah hari: tambah status ' + c('dijeda') + ', pasang tombol, selesai. Tulis tebakan itu di kertas. Kita akan membandingkannya setelah melewati lima ruangan.') },
      { id: 'lima', title: 'Berjalan melewati lima ruangan', body:
        h3('1. Siapa yang boleh menekan?') +
        p('Anggota, tentu. Lalu resepsionis, karena banyak anggota memintanya langsung di meja depan. Untuk paket keluarga, apakah setiap orang boleh menjeda atau hanya pemegang akun? Catat: ' + b('belum tahu') + '.') +
        h3('2. Kapan boleh, dan kapan tidak lagi?') +
        p('Anggota yang menunggak seharusnya tidak bisa menjeda untuk menghindari tagihan. Perlu batas lama jeda, supaya langganan murah lama tidak disimpan bertahun-tahun. Berapa lama batasnya? ' + b('Belum tahu') + '.') +
        h3('3. Data apa yang ikut berubah?') +
        p('Tanggal berakhir harus mundur sepanjang masa jeda. Akses pintu masuk harus tertutup sementara. Kelas yang sudah dipesan pada masa itu perlu dilepas supaya kursinya bisa dipakai orang lain.') +
        h3('4. Apakah ada uang atau stok yang bergerak?') +
        p('Ada. Tagihan otomatis bulan depan harus berhenti, lalu berjalan lagi pada tanggal yang tepat. Kalau jeda dimulai di tengah bulan, apakah sisanya dihitung? ' + b('Belum tahu') + '.') +
        h3('5. Siapa yang perlu diberi tahu?') +
        p('Anggota perlu konfirmasi dan pengingat sebelum aktif lagi. Resepsionis perlu melihat statusnya, supaya tidak bingung ketika kartu anggota ditolak di pintu.') },
      { id: 'baca-hasil', title: 'Membaca hasilnya', body:
        table(['Ruangan', 'Temuan', 'Status'],
          ['Siapa', 'Anggota, resepsionis, paket keluarga', 'Belum tahu'],
          ['Kapan', 'Tidak menunggak, ada batas lama', 'Belum tahu'],
          ['Data', 'Tanggal akhir, akses pintu, kelas', 'Jelas'],
          ['Uang', 'Tagihan otomatis dan sisa bulan', 'Belum tahu'],
          ['Kabar', 'Konfirmasi, pengingat, layar resepsionis', 'Jelas']) +
        p('Tiga “belum tahu” berarti kamu belum siap menyebut satu angka. Pakai ini sebagai rem yang mudah diingat. Ia tidak lahir dari rumus, dan kamu boleh lebih ketat. Kalau satu-satunya yang belum jelas adalah soal uang, satu itu saja sudah cukup alasan untuk berhenti sejenak.',
          'Setelah tahu ruangannya, kamu bisa menawarkan rentang untuk beberapa bentuk pekerjaan.') +
        range('Tebakan awal dan sesudah diperiksa', 'Angka contoh untuk satu programmer. Gunanya memperlihatkan lebar rentang.', 'hari', 12,
          { name: 'Tebakan pertama', from: 0.5, to: 0.5, note: 'tanpa ruangan' },
          { name: 'Jeda lewat resepsionis', from: 2, to: 4, note: 'aturan paling sedikit' },
          { name: 'Jeda mandiri', from: 6, to: 11, note: 'tiga jawaban masih kosong' }) },
      { id: 'sampaikan', title: 'Menyampaikan jawabannya', body:
        p('Bawa hasil pemeriksaan ke peminta fitur dalam bentuk yang bisa langsung dipakai mengambil keputusan. Misalnya:') +
        quote('“Tombolnya bisa. Yang menentukan lamanya adalah tagihan dan paket keluarga. Kalau versi pertama lewat resepsionis dulu, perkiraan saya 2 sampai 4 hari. Kalau anggota bisa menjeda sendiri, saya perlu tiga jawaban ini sebelum memberi angka: batas lama jeda, hitungan sisa bulan, dan siapa yang berhak di paket keluarga.”') +
        p('Pesan itu memberi pilihan, menyebut penyebab lamanya, dan meminta tepat tiga hal. Peminta fitur tidak perlu tahu istilah teknis apa pun untuk menjawab.') },
      { id: 'isi-kosong', title: 'Mengisi yang masih kosong', body:
        p('Setiap “belum tahu” sebaiknya punya pemilik dan batas waktu. Batas lama jeda ditanyakan ke pemilik gym. Hitungan sisa bulan ke bagian keuangan. Hak paket keluarga mungkin sudah tertulis di syarat keanggotaan, jadi kamu bisa mengeceknya sendiri hari ini.',
          'Kalau jawabannya lama datang, tawarkan aturan bawaan yang aman dan mudah diubah, lalu beri tanda bahwa itu sementara. Misalnya, jeda hanya dimulai pada tanggal tagihan berikutnya, sehingga sisa bulan tidak perlu dihitung sama sekali. Batas seperti ini sering membuat satu ruangan langsung sepi.') },
      { id: 'daftar', title: 'Daftar siap pakai', body:
        checks('Sebelum menaksir sebuah tombol',
          'Aku tahu siapa saja yang boleh menekannya, termasuk staf dan proses otomatis.',
          'Aku tahu tahap saat tombol ini harus berhenti berfungsi.',
          'Aku sudah mendaftar data yang ikut berubah dan fitur yang membacanya.',
          'Aku tahu apakah ada uang, kuota, atau stok yang bergerak.',
          'Aku tahu siapa yang perlu dikabari, dan lewat apa.',
          'Jumlah “belum tahu” kurang dari tiga, dan tidak ada yang menyangkut uang.') +
        p('Daftar ini punya batas. Ia tidak menangkap urusan kecepatan sistem, keamanan yang lebih dalam, atau kode lama yang sulit disentuh. Untuk itu kamu tetap perlu membuka kodenya. Lima ruangan memastikan kamu tidak kaget oleh hal yang sebenarnya bisa ditemukan hanya dengan bertanya.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w01-18-pertanyaan-yang-terlambat-muncul',
    title: 'Pertanyaan yang Baru Muncul Saat Hampir Rilis',
    excerpt: 'Panduan meninjau ulang satu fitur yang sempat meleset: pertanyaan apa yang terlambat, siapa yang menemukannya, dan apa yang bisa kamu ubah.',
    tags: ['Retrospektif', 'Kebiasaan Kerja'],
    lead: 'Ambil satu fitur yang pernah membuatmu bergumam “lho, kalau begini bagaimana?” menjelang rilis. Lima belas menit bersama ingatan itu bisa lebih berguna daripada satu daftar aturan baru.',
    sections: [
      { id: 'pilih', title: 'Pilih satu kejadian, tulis satu kalimat', body:
        p('Jangan memilih yang paling memalukan atau paling dramatis. Pilih yang masih kamu ingat detailnya. Lalu tulis pertanyaan yang terlambat itu dalam satu kalimat tanya, sedekat mungkin dengan bunyi aslinya.',
          'Misalnya: “Kalau pegawainya sudah resign, cutinya masih muncul di kalender tim?” Atau: “Kalau dua kasir membuka meja yang sama, pesanan siapa yang tersimpan?” Kalimat seperti ini lebih jujur daripada “requirement kurang lengkap”, karena ia menunjukkan tepat apa yang tidak terpikir.',
          'Belum punya kejadian sendiri? Pakai aplikasi yang sering kamu gunakan. Cari satu momen ketika aplikasinya bingung menghadapi keadaanmu, lalu tebak pertanyaan apa yang dulu tidak ditanyakan pembuatnya.') },
      { id: 'siapa', title: 'Siapa yang menemukannya?', body:
        p('Orang yang pertama kali mengucapkan pertanyaan itu memberi petunjuk tentang celah di cara kerjamu.') +
        table(['Penemunya', 'Yang mungkin terjadi', 'Coba geser ke'],
          ['Kamu sendiri', 'Nalurimu bagus, waktunya terlambat', 'Uji kasus itu di hari pertama'],
          ['Rekan saat review', 'Ada pengetahuan di kepala orang lain', 'Ngobrol 10 menit sebelum mulai'],
          ['QA', 'Kasusnya baru dipikirkan setelah kode jadi', 'Minta daftar ujinya lebih awal'],
          ['Tim operasional', 'Mereka tidak diajak sejak awal', 'Perlihatkan sketsa ke mereka'],
          ['Pengguna', 'Tidak ada yang mencoba keadaan nyata', 'Uji dengan data yang sudah “tua”']) +
        p('Kalau jawabannya hampir selalu orang yang sama, ajak orang itu lebih awal pada fitur berikutnya. Kemampuannya melihat celah sudah terbukti, tinggal waktunya yang dimajukan.') },
      { id: 'jenis', title: 'Pertanyaannya tentang apa?', body:
        p('Sekarang lihat isi pertanyaanmu. Biasanya ia jatuh ke salah satu kelompok ini, dan masing-masing menunjuk kebiasaan yang berbeda.') +
        ul(b('Tentang waktu') + ' (“kalau sudah dibayar?”). Kamu cenderung membayangkan data yang baru lahir. Biasakan menulis tahap hidupnya.',
          b('Tentang orang') + ' (“kalau admin yang menekan?”). Kamu merancang untuk satu jenis pengguna. Tanyakan siapa lagi yang membuka layar itu.',
          b('Tentang jumlah') + ' (“kalau barisnya ribuan?”). Data ujimu terlalu sedikit. Siapkan contoh yang sesak.',
          b('Tentang kegagalan') + ' (“kalau koneksinya putus di tengah?”). Kamu menguji jalan mulus saja. Matikan jaringan sekali saat mencoba.',
          b('Tentang tujuan') + ' (“memangnya ini dipakai untuk apa?”). Ini yang paling mahal bila terlambat, karena bisa menggugurkan seluruh fitur.') +
        p('Satu kejadian belum menjadi pola. Kalau kamu sempat, ulangi dengan dua fitur lain. Kelompok yang muncul lebih dari sekali patut mendapat perhatianmu.') },
      { id: 'mundur', title: 'Kapan paling awal pertanyaan itu bisa muncul?', body:
        p('Bayangkan kamu memutar waktu ke hari permintaan itu datang. Dengan informasi yang tersedia ' + b('saat itu') + ', apakah pertanyaannya bisa ditemukan?',
          'Kalau bisa, cari pemicunya: kata di pesan, layar yang tidak dibuka, orang yang tidak dihubungi. Kalau tidak bisa, akui saja. Ada hal yang memang baru terlihat setelah sesuatu dibuat, dan menyalahkan diri karena tidak meramal masa depan tidak menghasilkan apa-apa. Untuk jenis ini, obatnya adalah membuat versi kecil lebih cepat, supaya kejutannya datang ketika masih murah.') +
        cycle('Mengubah satu kejutan menjadi kebiasaan', 'Ulangi setelah setiap fitur yang meleset. Cukup satu pertanyaan per putaran.', 'Belajar',
          ['Tulis', 'pertanyaan yang terlambat, apa adanya.'],
          ['Telusuri', 'siapa menemukannya dan lewat apa.'],
          ['Kelompokkan', 'waktu, orang, jumlah, gagal, atau tujuan.'],
          ['Majukan', 'tanyakan di awal fitur berikutnya.']) },
      { id: 'contoh', title: 'Contoh hasil peninjauan', body:
        p('Supaya terbayang, begini satu peninjauan yang sudah terisi. Fiturnya kalender cuti tim. Pertanyaan yang terlambat: “Kalau pegawainya sudah resign, cutinya masih muncul?” Penemunya tim operasional, dua hari setelah rilis. Kelompoknya tentang waktu, karena data pegawai ternyata punya tahap yang tidak terpikir.',
          'Bisakah ditemukan lebih awal? Bisa. Daftar pegawai di sistem sudah lama punya status nonaktif, dan daftar itu dibuka setiap hari selama pengerjaan. Pemicunya ada di depan mata, hanya tidak ditanyakan. Peninjauan sependek itu sudah cukup untuk menghasilkan satu kebiasaan baru.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Tahan keinginan membuat daftar periksa sepanjang satu halaman. Daftar seperti itu dibaca dua kali lalu dilupakan. Ambil ' + b('satu') + ' pertanyaan dari hasil peninjauanmu, ubah menjadi versi umum, dan tempel di tempat kamu menulis tugas.',
          '“Kalau pegawainya sudah resign?” menjadi “Apa yang terjadi pada data milik orang yang sudah tidak ada?” Versi umumnya berlaku untuk cuti, tiket, komentar, dan banyak hal lain.') +
        quote('Lengkapi kalimat ini sebelum menutup halaman: “Pada fitur berikutnya, sebelum menulis kode, aku akan bertanya ____ kepada ____.”') +
        p('Nanti, setelah fitur itu selesai, periksa apakah pertanyaannya mengubah sesuatu. Kalau ya, simpan. Kalau tidak pernah berguna setelah beberapa fitur, ganti dengan yang lain. Daftar yang pendek dan hidup lebih menolong daripada daftar lengkap yang tidak dibuka.') },
    ],
  },
];
