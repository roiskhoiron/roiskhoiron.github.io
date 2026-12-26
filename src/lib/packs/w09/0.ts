import { p, ul, ol, b, c, pre, table, fig, node, arr, row, story, vs, checks, chat, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w09-prolog-malam-sebelum-rilis',
    title: 'Malam Sebelum Rilis',
    excerpt: 'Pukul sebelas malam, satu baris perbaikan, dan satu pertanyaan tentang cara mundur. Prolog tentang merilis dengan tenang, dari temuan terakhir sampai grafik yang datar.',
    tags: ['Rilis', 'Pengambilan keputusan'],
    lead: 'Semua sudah siap dan tombolnya tinggal ditekan. Kamu membuka aplikasi sekali lagi, sekadar memastikan. Di situlah malam yang tenang mulai berbelok.',
    sections: [
      { id: 'kursi', title: 'Satu kursi yang salah warna', body:
        p('Lampu kantor tinggal satu yang menyala. Besok pukul sepuluh pagi penjualan tiket bus untuk libur panjang dibuka, dan aplikasi yang kamu kerjakan akan punya fitur baru: penumpang bisa memilih kursi dari gambar denah.',
          'Kamu membuka bus malam ke Surabaya. Kursi 7A berwarna abu-abu, artinya terisi. Padahal tiket itu kamu batalkan sendiri tadi sore saat mencoba. Penyebabnya ketemu dalam lima menit. Hitungan kursi terisi mengambil semua tiket, termasuk yang sedang dibatalkan. Tinggal menambah satu syarat.') +
        chat('Pukul 23.04', 'Perbaikannya sudah jadi. Pertanyaannya belum terjawab.',
          { who: 'Rekan', text: 'Siap rilis kapan pun kamu siap.' },
          { who: 'Kamu', text: 'Bentar. Satu perubahan lagi. Kecil, cuma satu baris, pasti aman.', me: true },
          { who: 'Rekan', text: 'Kalau besok pagi ternyata salah, cara mundurnya gimana?' }) +
        p('Tulisan ini mengikuti malam itu sampai rilisnya benar-benar terjadi. Di sepanjang jalan ada enam gagasan, dan masing-masing dibahas lebih dalam di artikel lanjutannya.') +
        story('Peta perjalanan', 'Enam gagasan, satu rilis. Baca prolog ini dulu, lalu masuk ke bagian yang paling dekat dengan keadaanmu.',
          { at: '1', title: 'Satu perubahan lagi', text: 'Temuan terakhir selalu terasa mendesak.' },
          { at: '2', title: '“Ini kecil, pasti aman”', text: 'Ukuran terlihat, jangkauan tidak.', mood: 'down' },
          { at: '3', title: 'Cara mundur', text: 'Kode mudah kembali, data belum tentu.', mood: 'down' },
          { at: '4', title: 'Menunda sampai pagi', text: 'Satu malam sebagai pemeriksa kode.' },
          { at: '5', title: 'Daftar periksa', text: 'Aturan yang ditulis saat tenang.', mood: 'up' },
          { at: '6', title: 'Rilis yang membosankan', text: 'Tegangnya sudah terjadi di hari lain.', mood: 'up' }) },
      { id: 'mendesak', title: 'Kenapa temuan terakhir terasa mendesak', body:
        p('Menjelang rilis kamu memeriksa aplikasi lebih sering dari biasanya, jadi wajar kalau ada saja yang ketemu. Kursi 7A mungkin sudah salah sejak berhari-hari lalu. Yang baru malam ini hanyalah perhatianmu.',
          'Tetapi temuan pukul sebelas malam datang dengan rasa darurat. Kamu menemukannya, kamu tahu cara membetulkannya, dan membiarkannya terasa lalai. Rasa itu menutupi pertanyaan yang seharusnya lebih dulu: apakah kesalahan ini lebih buruk daripada risiko mengubah sesuatu sekarang?',
          'Kursi kosong yang tampak terisi berarti satu kursi tidak terjual lewat aplikasi. Menyebalkan, dan bisa diperbaiki besok. Bandingkan dengan kemungkinan lain yang belum kamu bayangkan.') },
      { id: 'jangkauan', title: 'Satu baris, banyak pembaca', body:
        p('Kamu menjalankan perbaikannya di laptop. Kursi 7A berubah putih. Seluruh perubahan bisa dilihat tanpa menggulir layar, dan itu memberi rasa aman yang menipu.',
          'Yang kamu periksa adalah satu tiket, milikmu, dengan satu cara pembatalan. Hitungan yang kamu ubah ternyata dipakai di tempat lain juga.') +
        iceberg('Perubahan satu baris', 'Ukurannya kelihatan di layar. Jangkauannya harus dicari.', 'Kursi 7A menjadi putih',
          'Layar petugas loket membaca hitungan yang sama.',
          'Laporan harian menjumlahkannya.',
          'Pemeriksaan sebelum pembayaran bergantung padanya.',
          'Ada tiket yang pembatalannya belum disetujui.') +
        p('Pada siang hari kamu pasti akan mencari pemakai lainnya. Setelah dua belas jam bekerja, pertanyaan di kepalamu sudah bergeser dari “apa akibat perubahan ini?” menjadi “berapa lama lagi aku bisa pulang?”. Kamu tetap orang yang teliti. Hanya saja ketelitian juga butuh tenaga.') },
      { id: 'mundur', title: 'Halaman yang berisi satu nama', body:
        p('Pertanyaan rekanmu masih menggantung. Kamu yakin server bisa dikembalikan ke versi lama. Di catatan tim ada halaman “Cara rollback”. Isinya satu kalimat: tanyakan kepada seseorang yang sudah pindah kerja.',
          'Setelah menelusuri riwayat bersama, perintahnya ketemu. Lalu muncul masalah yang lebih besar. Versi baru mengganti nama kolom di basis data, dari ' + c('kursi') + ' menjadi ' + c('nomor_kursi') + '. Begitu kolom itu berganti nama, versi lama tidak bisa membaca tiket sama sekali.') +
        fig('Jalan pulang yang terputus', 'Kode lama bisa dipasang lagi. Ia hanya tidak mengenali datanya.',
          row(node('Versi lama', 'Mencari “kursi”'), arr('rilis'), node('Versi baru', 'Memakai “nomor_kursi”'), arr('mundur'), node('Versi lama lagi', 'Kolomnya tidak ada', true))) +
        p('Berhari-hari tim membicarakan apa yang terjadi kalau rilisnya berhasil. Baru malam ini, kurang dari sebelas jam sebelum penjualan, ada yang bertanya tentang kemungkinan satunya.',
          'Kata “tinggal” dalam “tinggal rollback” menyembunyikan banyak hal: siapa yang menjalankan, berapa menit, dan bagaimana nasib pesanan yang masuk di antaranya. Cara mundur yang belum pernah dicoba baru berupa harapan.') },
      { id: 'pagi', title: 'Tujuh jam dan segelas kopi', body:
        p('“Kita tidur dulu. Besok jam tujuh kita putuskan.” Kalimat itu terdengar seperti menyerah, padahal isinya lengkap: ada waktu, ada orang, ada keputusan yang ditunggu.',
          'Paginya kamu membaca lagi satu baris yang semalam terasa selesai.') +
        pre('kursi kosong jika tiketnya:\n  batal, atau\n  menunggu pembatalan') +
        p('Menunggu pembatalan. Petugas masih bisa menolaknya, misalnya karena bus hampir berangkat, dan tiketnya berlaku lagi. Dengan baris semalam, kursi itu sempat tampak kosong dan bisa dibeli orang lain. Dua penumpang, satu kursi, di malam libur panjang.',
          'Perbaikan untuk masalah kecil hampir menciptakan masalah besar. Tidak ada alat baru yang menemukannya. Semalam kamu membaca maksudmu, dan pagi ini kamu membaca tulisannya.') },
      { id: 'daftar', title: 'Harga menunda, dan lima baris', body:
        p('Penjualan dibuka dengan versi lama. Keputusan itu ada harganya. Denah kursi sudah tercetak di spanduk terminal, dan sepanjang akhir pekan petugas loket mencatat permintaan kursi dengan pulpen. Orang yang paling repot adalah orang yang tidak ikut memutuskan. Mereka berhak mendapat kabar lebih dulu dan tanggal yang bisa dipegang.',
          'Setelah reda, tanpa tombol yang menunggu ditekan, kalian menulis lima baris:') +
        ol('Tidak ada perubahan baru setelah pukul tiga sore.',
          'Cara mundur sudah dicoba di server uji.',
          'Versi lama masih bisa membaca basis data yang baru.',
          'Dua orang tersedia selama dua jam setelah rilis.',
          'Kita tahu angka apa yang menandakan rilis ini sehat.') +
        p('Baris ketiga paling mahal. Penggantian nama kolom dipecah: tambah kolom baru, tulis ke keduanya, salin isi yang lama, pindahkan pembacaan, dan baru hapus kolom lama pada rilis lain. Lebih banyak langkah, tetapi jalan pulangnya tetap terbuka.',
          'Lima baris itu sengaja pendek. Daftar empat puluh baris akan dicentang sambil lalu, tepat pada malam ketika kamu paling membutuhkannya.') },
      { id: 'datar', title: 'Selasa yang tidak punya cerita', body:
        p('Selasa pukul sepuluh pagi, daftar dibaca keras-keras. Setiap baris dijawab dengan bukti. Tombol ditekan. Angka tiket terjual bergerak seperti biasa. Gorengan tinggal dua.',
          '“Gini doang?” Memang begitu seharusnya. Pertanyaan yang mendebarkan sudah dijawab beberapa hari sebelumnya, saat jawabannya masih bisa mengubah rencana.') +
        vs('Rilis yang sama, dua cara', 'Malam itu', 'Selasa pagi',
          ['Perbaikan masuk pukul 23.04', 'Perubahan dikunci sehari sebelumnya'],
          ['Cara mundur berupa nama orang', 'Pernah dicoba, waktunya tercatat'],
          ['Versi lama tidak kenal datanya', 'Dua kolom hidup berdampingan'],
          ['Dua orang yang lelah', 'Dua orang dengan tugas jelas']) +
        p('Semua itu dipakai sesuai takaran. Salah ketik di halaman bantuan tidak butuh dua orang dan dua jam. Sebaliknya, kalau pembayaran sedang gagal malam itu juga, menunggu pagi lebih berbahaya. Dalam keadaan darurat, pegang dua hal: ada orang kedua yang membaca, dan cara mundurnya jelas.') },
      { id: 'mulai', title: 'Mulai dari mana', body:
        table(['Kalau kamu sering...', 'Mulai dari gagasan'],
          ['Menemukan “satu lagi” menjelang rilis', '1. Satu perubahan lagi'],
          ['Kaget karena layar lain ikut rusak', '2. “Ini kecil, pasti aman”'],
          ['Mengandalkan satu orang untuk rollback', '3. Cara mundur'],
          ['Merasa bersalah saat menunda', '4. Menunda sampai pagi'],
          ['Mengulang kesalahan yang sama', '5. Daftar periksa'],
          ['Berdebar setiap hari rilis', '6. Rilis yang membosankan']) +
        p('Kalau hanya sempat membawa satu kalimat, bawa yang ini: ' + b('kalau tidak tahu cara mundurnya, kita belum siap maju') + '. Lalu tanyakan ke timmu cara mengembalikan versi sebelumnya. Jawaban berupa langkah berarti kamu punya bekal. Jawaban berupa nama berarti ada halaman yang perlu ditulis, sebelum pemilik nama itu cuti.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w09-38-satu-halaman-sebelum-menekan-tombol',
    title: 'Satu Halaman untuk Dibuka Sebelum Menekan Tombol Rilis',
    excerpt: 'Ringkasan enam gagasan tentang merilis dengan tenang, daftar periksa sebelum dan sesudah tombol ditekan, serta cara menilai kesiapanmu dengan jujur.',
    tags: ['Ringkasan', 'Rilis'],
    lead: 'Simpan halaman ini di dekat tombolnya. Dibaca siang hari, ia terasa seperti hal yang sudah jelas. Dibaca pukul sebelas malam, ia mengingatkanmu pada keputusan yang pernah kamu buat dengan kepala dingin.',
    sections: [
      { id: 'jejak', title: 'Jejak satu baris', body:
        p('Satu kursi salah warna. Satu baris perbaikan, dibuat larut malam, yang hampir membuat dua penumpang membeli kursi yang sama. Yang menyelamatkan adalah satu pertanyaan tentang cara mundur dan satu malam tidur.') +
        story('Dari panik ke datar', 'Fiturnya tetap keluar. Hanya lebih lambat beberapa hari, dengan jalan pulang yang terbuka.',
          { at: 'Malam', title: 'Satu baris lagi', text: 'Terasa kecil, jangkauannya belum dicari.', mood: 'down' },
          { at: 'Pagi', title: 'Dibaca ulang', text: '“Menunggu pembatalan” ternyata belum batal.' },
          { at: 'Senin', title: 'Daftar ditulis', text: 'Lima baris dari kejadian nyata.', mood: 'up' },
          { at: 'Selasa', title: 'Rilis', text: 'Tidak terjadi apa-apa.', mood: 'up' }) },
      { id: 'enam', title: 'Enam gagasan dalam enam baris', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Satu perubahan lagi', 'Baru ditemukan belum tentu mendesak.', '“Masuk catatan setelah rilis dulu.”'],
          ['Kecil belum tentu aman', 'Hitung pemakainya, jangan barisnya.', '“Siapa lagi yang membaca hitungan ini?”'],
          ['Cara mundur', 'Baru bisa dipercaya setelah dicoba.', '“Terakhir dicoba kapan, berapa menit?”'],
          ['Menunda', 'Sebut pertanyaan, jam, dan pemutusnya.', '“Besok jam tujuh kita putuskan.”'],
          ['Daftar periksa', 'Tulis saat tenang, pendek, berasal dari kejadian.', '“Baris ini lahir dari kejadian apa?”'],
          ['Membosankan', 'Jawab pertanyaan sulit beberapa hari lebih awal.', '“Apa yang baru kita pikirkan hari ini?”']) },
      { id: 'periksa', title: 'Daftar periksa', body:
        p('Untuk salah ketik yang bisa dikembalikan dalam semenit, lewati saja. Pakai untuk perubahan yang menyentuh data, uang, atau pekerjaan orang lain.') +
        checks('Beberapa hari sebelumnya',
          'Cara mundur sudah dicoba di server uji dan waktunya dicatat.',
          'Versi lama masih bisa membaca data yang ditulis versi baru.',
          'Semua pemakai bagian yang diubah sudah dicari.',
          'Angka sehat dan batas untuk mundur sudah ditulis.',
          'Orang lapangan tahu tanggalnya dan tahu siapa yang dihubungi.') +
        checks('Tepat sebelum tombol',
          'Tidak ada perubahan baru sejak batas waktu yang disepakati.',
          'Daftar dibaca keras-keras oleh orang yang tidak menulis kodenya.',
          'Tidak ada jawaban “kayaknya”.',
          'Dua orang siap, satu memegang angka, satu memegang langkah mundur.') +
        checks('Sesudahnya',
          'Satu transaksi percobaan terlihat di alat pemantau.',
          'Pemantauan ditutup dengan pesan yang menyebut bukti.',
          'Hal yang baru terpikir hari ini dicatat untuk rilis berikutnya.') },
      { id: 'darurat', title: 'Kalau sedang darurat', body:
        p('Ketika pembayaran gagal atau data sedang bocor, jangan membuka seluruh daftar. Pegang dua hal: orang kedua membaca perubahannya, dan cara mundurnya jelas. Pilih tindakan terkecil yang menghentikan kerugian, termasuk mematikan fitur untuk sementara. Perbaikan yang rapi boleh menyusul esok hari.') },
      { id: 'ukur', title: 'Sudah sampai mana kamu?', body:
        p('Bayangkan rilis berikutnya gagal lima menit setelah tombol ditekan. Apa yang kamu lakukan?') +
        ul(`${b('Kamu menyebut langkahnya, dan pernah menjalankannya.')} Dasarmu kuat. Minta orang lain mencoba dari catatanmu, lalu perbaiki bagian yang membuatnya bingung.`,
          `${b('Kamu tahu garis besarnya.')} Itu keadaan yang umum. Coba sekali di server uji. Hampir selalu ada satu perintah yang ternyata lupa ditulis.`,
          `${b('Kamu menyebut nama seseorang.')} Hubungi orang itu hari ini selagi masih mudah, dan tulis jawabannya sampai kamu bisa mengikutinya sendiri.`,
          `${b('Kamu memilih memperbaiki sambil jalan.')} Kadang memang perlu, terutama kalau perubahannya tidak bisa ditarik. Pastikan itu pilihan yang disengaja, dan cobalah merilis ke sedikit pengguna lebih dulu.`) },
      { id: 'langkah', title: 'Satu langkah saja', body:
        p('Jangan memasang semua kebiasaan ini sekaligus. Pilih latihan mundur, karena ia memaksa pertanyaan lain ikut keluar. Pasang versi terbaru di server uji, buat satu data, kembalikan ke versi sebelumnya, lalu periksa apakah data itu masih terbuka.',
          'Catat berapa menit yang dibutuhkan dan simpan perintahnya di tempat yang bisa ditemukan orang yang sedang panik. Kalau pada malam rilis berikutnya kamu kembali menemukan “satu perubahan lagi”, kamu sudah punya tempat untuk menaruhnya, dan alasan yang baik untuk tidur.') },
    ],
  },
];
