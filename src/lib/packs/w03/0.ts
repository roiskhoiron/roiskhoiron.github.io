import { p, ul, b, table, vs, checks, story, chat, screens, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w03-prolog-layar-yang-lupa-didesain',
    title: 'Layar yang Lupa Didesain',
    excerpt: 'Di HP-mu daftarnya penuh dan rapi. Di HP pengguna baru, layar yang sama putih polos. Prolog tentang keadaan yang tidak pernah digambar, tetapi selalu dilihat orang.',
    tags: ['Tampilan aplikasi', 'Pengguna baru'],
    lead: 'Layar yang paling lama kamu rapikan mungkin belum pernah dilihat pengguna barumu. Yang mereka temui adalah versi lain dari layar itu, versi yang tidak pernah dibicarakan siapa pun.',
    sections: [
      { id: 'telepon', title: 'Pagi sebelum warung buka', body:
        p('Kamu membuat aplikasi kasir untuk warung. Seorang pemilik warung bersedia menjadi pencoba pertama, dan pagi-pagi sebelum pembeli datang ia memasangnya. Ia mendaftar, mengisi nama warung, lalu menekan menu Barang. Siangnya kamu menelepon untuk menanyakan kabar.') +
        chat('Telepon siang hari', 'Tidak ada keluhan soal aplikasimu. Ia menyalahkan HP-nya sendiri.',
          { who: 'Kamu', text: 'Sudah sempat dicoba, Bu?', me: true },
          { who: 'Pemilik warung', text: 'Sudah. Tapi punya saya kosong, putih saja.' },
          { who: 'Pemilik warung', text: 'HP saya terlalu tua mungkin, ya.' }) +
        p('Kamu membuka aplikasi di HP-mu. Daftar barang muncul seketika: kopi saset, mi instan, sabun cuci, lengkap dengan foto dan harga. Halaman ini yang paling lama kamu kerjakan. Jarak antarbarisnya saja pernah kamu geser beberapa kali.',
          'Pemilik warung itu tidak melihat satu pun dari hasil kerjamu. Ia melihat judul, lalu putih. Ia menunggu, keluar, masuk lagi, dan akhirnya kembali ke buku tulis.',
          'HP-nya baik-baik saja. Kodemu juga bekerja sesuai perintah. Tulisan ini mengikuti kejadian kecil itu sampai ke ujungnya, melewati enam gagasan yang masing-masing dibahas lebih dalam di artikel lanjutannya.') +
        story('Peta perjalanan', 'Enam gagasan dari satu layar putih.',
          { at: '1', title: 'Layar pertama yang putih', text: 'Yang kamu rapikan berbeda dengan yang mereka lihat.' },
          { at: '2', title: '“Datanya memang belum ada”', text: 'Penjelasannya benar, tetapi hanya ada di kepalamu.', mood: 'down' },
          { at: '3', title: 'Empat keadaan', text: 'Tiga di antaranya memakai wajah yang sama.', tag: 'titik balik' },
          { at: '4', title: 'Akun kosong', text: 'Data ujimu sendiri yang menutupi masalah.' },
          { at: '5', title: 'Pesan yang menunjuk jalan', text: 'Kalimat, alasan, dan satu tombol.', mood: 'up' },
          { at: '6', title: 'Daftar periksa', text: 'Bertanya sebelum kode ditulis.', mood: 'up' }) },
      { id: 'bisu', title: 'Benar di kode, diam di layar', body:
        p('Reaksi pertamamu wajar: memeriksa apakah ada yang rusak. Hasilnya bersih. Aplikasi meminta daftar barang, server menjawab dengan benar, dan jawabannya nol barang. “Oh, itu normal,” katamu kepada rekan dari bagian dukungan. “Datanya memang belum ada. Tinggal ditambah.”',
          'Rekanmu bertanya, “Menambahnya dari mana?” Ada tombol plus di pojok kanan atas, abu-abu muda, kecil, hampir menyatu dengan latar. Kamu menemukannya dalam sedetik karena kamu yang menaruhnya di sana.',
          'Di sinilah letak masalahnya. Kalimat “datanya memang belum ada” menjelaskan segalanya, dan kalimat itu tidak tertulis di layar. Pemilik warung harus menebak: aplikasinya rusak, internetnya putus, atau ada yang belum ia lakukan? Karena tidak ada petunjuk, ia memilih menyalahkan benda yang paling dekat dengannya.',
          'Hal ini juga menjelaskan kenapa masalah semacam itu jarang dilaporkan. Program tidak mencatat kebingungan sebagai kesalahan. Dari sudut pandang log, pagi itu berjalan sempurna.') },
      { id: 'kotak', title: 'Kertas yang dibagi empat', body:
        p('Sore harinya kamu mengambil selembar kertas, membaginya menjadi empat kotak, dan menulis “Barang” di atasnya. Setiap layar yang mengambil data setidaknya bisa berada dalam empat keadaan: sedang memuat, kosong, gagal, dan terisi. Lalu kamu memeriksa apa yang tampil pada masing-masing.') +
        screens('Menu Barang dalam empat keadaan', 'Tiga keadaan yang artinya berbeda tampil sama persis.',
          { name: 'Terisi', state: 'ok', text: 'Kopi, mi, sabun' },
          { name: 'Kosong', state: 'empty', text: '(putih)' },
          { name: 'Memuat', state: 'loading', text: '(putih)' },
          { name: 'Gagal', state: 'error', text: '(putih)' }) +
        p('Keadaan kosong meminta orang menambah barang. Keadaan memuat meminta orang menunggu. Keadaan gagal meminta orang mencoba lagi. Tiga permintaan yang berlainan disampaikan dengan ruang putih yang sama, dan pengguna diharapkan bisa membedakannya.',
          'Kamu membuka berkas rancangan untuk mencari jawaban. Hanya ada satu gambar, berisi selusin barang dengan foto yang bagus. Tidak ada satu orang yang bisa disalahkan. Perancang menggambar layar yang ramai, kamu membuat yang digambar, dan tidak ada yang bertanya tentang tiga kotak sisanya.') },
      { id: 'akun', title: 'Karpet bernama data uji', body:
        p('Pertanyaan yang lebih mengganggu muncul malamnya: kenapa kamu tidak pernah melihat ini? Kamu membuka aplikasinya hampir setiap hari.',
          'Akun ujimu sudah berumur berbulan-bulan. Isinya ratusan barang, puluhan transaksi, dan beberapa pelanggan bernama “tes”. Dari akun itu, semua menu selalu tampak hidup. Maka kamu mendaftar ulang sebagai warung baru, dengan satu aturan: kalau layar tidak memberi tahu, kamu dianggap tidak tahu.',
          'Barang putih. Transaksi putih. Laporan berisi deretan “Rp0”. Pelanggan putih, dan tombol tambahnya bahkan tidak ada. Dalam beberapa menit kamu buntu di empat tempat, di aplikasi buatanmu sendiri.') +
        vs('Satu aplikasi, dua pengalaman', 'Dari akun ujimu', 'Dari akun baru',
          ['Kosong itu keadaan langka', 'Kosong itu keadaan pertama'],
          ['Semua menu punya isi', 'Semua menu menunggu isi'],
          ['Tahu letak semua tombol', 'Hanya tahu yang tertulis']) +
        p('Dari mejamu, akun tanpa data terasa seperti kasus pinggiran. Bagi pengguna, tidak ada jalan lain untuk masuk. Semua orang berangkat dari nol, dan di titik itu mereka belum punya alasan untuk bertahan.') },
      { id: 'pesan', title: 'Dari “tidak ada data” ke jalan keluar', body:
        p('Percobaan perbaikan pertamamu adalah tulisan “Tidak ada data” di tengah layar. Rekanmu membacanya dan bertanya, “Terus orangnya harus apa?” Kamu menghapusnya dan mulai lagi.') +
        anatomy('Pesan baru untuk menu Barang', 'Tiga potong, masing-masing menjawab satu pertanyaan.',
          ['Belum ada barang.', 'Apa yang terjadi. Kata “belum” memberi tahu bahwa ini wajar dan bisa berubah.'],
          ['Tambahkan barang pertama supaya bisa langsung dipakai saat ada pembeli.', 'Kenapa perlu dilakukan, dengan bahasa warung.'],
          ['Tambah barang', 'Apa yang ditekan sekarang. Besar, di tengah, tidak perlu dicari.']) +
        p('Keadaan memuat mendapat kerangka abu-abu yang menyerupai baris barang. Keadaan gagal mendapat kalimat dan tombol “Coba lagi”. Lalu muncul satu jebakan: pada pengguna lama, “Belum ada barang” sempat berkedip sebelum daftarnya datang. Aplikasi menyatakan nol padahal ia sebenarnya belum tahu. Pesan kosong baru boleh tampil setelah server menjawab dan isinya benar-benar nol.',
          'Pekerjaan ini tidak gratis. Empat menu memakan beberapa hari, teks yang harus diterjemahkan bertambah, perancang harus menggambar lebih banyak layar, dan satu fitur lain mundur. Lebih baik biaya itu disebut terus terang daripada disembunyikan di balik kata “cuma nambah tulisan”.') },
      { id: 'kebiasaan', title: 'Supaya tidak terulang', body:
        p('Kertas empat kotak tadi berakhir menempel di samping monitor. Sejak itu, setiap layar yang mengambil data harus menjawab empat pertanyaan sebelum kodenya ditulis: apa yang terlihat saat menunggu, apa langkah pertama saat kosong, bagaimana mengulang saat gagal, dan bagaimana kalau isinya satu atau seribu.',
          'Jawabannya tidak perlu indah. Yang dijaga hanyalah supaya tidak ada kotak yang diisi oleh kebetulan. Kalau tidak ada yang memutuskan, layar tetap menampilkan sesuatu, dan pengguna akan membacanya sebagai pesan yang disengaja.',
          'Daftar itu juga tahu batas. Halaman yang isinya tetap tidak punya keadaan kosong. Alat untuk dua orang di kantor cukup dengan teks polos. Tenaga terbesar sebaiknya jatuh pada layar yang dilewati orang di menit-menit pertama.') },
      { id: 'mulai', title: 'Sebelum kamu lanjut', body:
        p('Ada satu percobaan yang membuat keenam gagasan ini terasa nyata. Buat akun baru di aplikasi yang sedang kamu kerjakan dan jangan isi apa pun. Buka menunya satu per satu, lalu tandai setiap layar yang membuatmu bertanya “sekarang aku harus apa?”',
          'Bawa catatan itu saat membaca artikel berikutnya. Kalau kebingungan pengguna baru terdengar akrab, mulai dari dua gagasan awal. Kalau kamu sudah tahu masalahnya dan butuh cara mengerjakannya, langsung saja ke bagian pesan dan daftar periksa.',
          'Pemilik warung tadi, kalau diberi layar yang mau bicara, akan menekan “Tambah barang”, mengetik kopi saset, dan mulai berjualan. Ia tidak akan menelepon untuk memuji layar kosongmu. ' + b('Teleponmu yang tidak berdering itulah tanda ia berhasil.')) },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w03-38-satu-halaman-layar-kosong',
    title: 'Satu Halaman untuk Layar yang Belum Berisi',
    excerpt: 'Ringkasan enam gagasan tentang layar kosong, memuat, dan gagal, dengan kalimat siap pakai serta daftar periksa sebelum menulis kode dan sebelum rilis.',
    tags: ['Ringkasan', 'Tampilan aplikasi'],
    lead: 'Buka halaman ini saat ada tiket layar baru, atau saat seseorang berkata “punyaku kosong”. Isinya sengaja pendek supaya bisa dipakai sambil bekerja.',
    sections: [
      { id: 'enam', title: 'Enam gagasan dalam satu tabel', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Layar pertama', 'Orang baru melihat aplikasi tanpa isi.', '“Apa yang tampil di menit pertama?”'],
          ['“Itu normal”', 'Penjelasanmu harus pindah ke layar.', '“Kalimat itu tertulis di mana?”'],
          ['Empat keadaan', 'Memuat, kosong, gagal, terisi.', '“Kalau gagal, tampilannya bagaimana?”'],
          ['Akun kosong', 'Data uji menutupi masalah.', '“Sudah dibuka dengan akun baru?”'],
          ['Pesan', 'Keadaan, alasan, tombol.', '“Terus orangnya harus apa?”'],
          ['Daftar periksa', 'Putuskan sebelum kebetulan memutuskan.', '“Siapa yang memilih tampilan ini?”']) +
        p('Kalau hanya satu baris yang bisa kamu bawa ke rapat, pilih baris kelima. Pertanyaan “terus orangnya harus apa?” biasanya menyeret lima baris lainnya ke meja dengan sendirinya.') },
      { id: 'pola', title: 'Pola yang bisa ditiru', body:
        p('Kalau hanya sempat menyalin satu hal, salin yang ini. Ganti bendanya sesuai aplikasimu. Contohnya memakai daftar pasien di klinik.') +
        screens('Tiga keadaan yang bisa dibedakan', 'Memuat tidak butuh tombol. Kosong dan gagal selalu memberi jalan.',
          { name: 'Memuat', state: 'loading', text: 'Kerangka baris pasien' },
          { name: 'Kosong', state: 'empty', text: 'Belum ada pasien hari ini', button: 'Daftarkan pasien' },
          { name: 'Gagal', state: 'error', text: 'Daftar pasien belum bisa dimuat', button: 'Coba lagi' }) +
        p('Dua hal kecil menjaga pola ini tetap jujur. Pertama, kalimat kosong hanya muncul setelah server menjawab dan isinya nol. Kedua, untuk daftar yang memang diharapkan kosong, seperti keluhan yang belum ditangani, ganti ajakan menambah dengan kabar bahwa semuanya beres.') +
        p('Kalau tim memakai komponen daftar bersama, simpan ketiga keadaan itu di sana, dan wajibkan kalimatnya diisi setiap kali komponen dipakai. Komponen yang menyediakan teks bawaan “Tidak ada data” terlihat praktis, tetapi teks itu akan ikut rilis di mana-mana karena tidak ada yang merasa perlu menggantinya. Lebih baik komponennya menolak dipakai sebelum ada kalimat yang menyebut bendanya.') },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Sebelum menulis kode',
          'Aku tahu apa yang terlihat selama jawaban belum datang.',
          'Aku tahu langkah pertama pengguna saat layarnya kosong.',
          'Aku tahu isi pesan gagal dan letak tombol untuk mengulang.',
          'Aku tahu tampilannya kalau isinya satu dan kalau isinya seribu.',
          'Kotak yang belum terjawab sudah kutanyakan.') +
        checks('Sebelum rilis',
          'Dibuka dengan akun kosong, akun berisi sedikit, dan akun penuh.',
          'Dibuka dengan jaringan lambat, dan pesan kosong tidak berkedip.',
          'Dibuka tanpa internet, dan tombol ulang benar-benar bekerja.',
          'Satu orang di luar tim bisa menyebut langkah berikutnya.',
          'Layar yang sengaja dibuat sederhana dicatat alasannya.') +
        p('Untuk halaman yang isinya tetap, lewati saja. Untuk alat internal kecil, cukup pastikan gagal dan kosong tidak tampil sama.') },
      { id: 'ukur', title: 'Sudah sampai mana kamu?', body:
        p('Pikirkan satu layar yang terakhir kamu rilis, lalu cari kalimat yang paling mirip dengan keadaanmu.') +
        ul(b('Aku tidak tahu seperti apa kosongnya.') + ' Itu titik awal yang umum. Buka dengan akun baru hari ini dan simpan gambarnya.',
          b('Aku tahu, dan tulisannya “Tidak ada data”.') + ' Kamu tinggal selangkah. Ganti bendanya, tambahkan alasan dan tombol.',
          b('Kosongnya bagus, gagalnya belum pernah kulihat.') + ' Nyalakan mode pesawat lalu buka layarnya. Kegagalan yang menyamar sebagai kosong adalah yang paling menyesatkan.',
          b('Semuanya sudah beres, tetapi hanya di layarku.') + ' Sekarang pindahkan kebiasaanmu ke templat tiket, supaya tidak bergantung pada ingatan satu orang.') },
      { id: 'langkah', title: 'Satu langkah saja', body:
        p('Pilih satu layar yang ditemui orang tepat setelah mendaftar. Tulis tiga baris: keadaannya, alasannya, dan tombolnya. Tunjukkan kepada seseorang yang belum pernah memakai aplikasimu, lalu tanyakan apa yang akan ia tekan.',
          'Kalau ia menjawab tanpa ragu, pasang. Kalau ia ragu, kamu baru saja menghemat kebingungan untuk setiap orang yang mendaftar setelahnya. Kedua hasil itu sepadan dengan beberapa menit yang kamu keluarkan.',
          'Sesudah itu, simpan akun kosongmu baik-baik. Aplikasi terus bertambah, dan setiap menu baru membawa layar kosong yang baru. Akun itulah yang akan mengingatkanmu, jauh sebelum ada orang yang menyalahkan HP-nya sendiri.') +
        p('Kalau kamu bekerja bersama perancang, ajak ia sejak tiga baris itu ditulis. Bertanya “kalau pasiennya belum ada, layarnya seperti apa?” jauh lebih ringan daripada meminta tiga gambar tambahan setelah kodenya jadi. Lama-lama pertanyaan itu akan datang dari arahnya lebih dulu, dan berkas rancangan mulai berisi layar yang sepi, layar yang menunggu, serta layar yang gagal, berdampingan dengan layar ramai yang sejak dulu selalu ada.') },
    ],
  },
];
