import { p, ul, ol, b, c, table, fig, node, arr, row, story, vs, checks, chat, iceberg, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w36-prolog-pustaka-tanpa-perawat',
    title: 'Pustaka yang Kehilangan Perawatnya',
    excerpt: 'Lebihan tiga milimeter pada kartu nama membuka pintu ke halaman proyek yang sepi selama dua tahun. Prolog tentang kode gratis dan siapa yang menjaganya.',
    tags: ['Dependensi', 'Open source'],
    lead: 'Aplikasimu berdiri di atas pekerjaan orang-orang yang tidak pernah kamu temui. Sebagian dari mereka sudah lama berhenti menengok, dan tidak ada yang mengabarimu.',
    sections: [
      { id: 'tiga-milimeter', title: 'Tiga milimeter', body:
        p('Bayangkan kamu merawat aplikasi desain kartu nama. Percetakan langganan meminta satu hal: setiap kartu diberi lebihan tiga milimeter di sekeliling tepinya, supaya potongannya rapi. Kamu memperkirakan setengah hari.',
          'Berkas PDF-nya dibuat oleh pustaka gratis yang sudah ada sejak minggu pertama proyek. Kamu mengubah ukuran halaman, menekan Ekspor, dan membuka hasilnya. Lebihannya muncul di sisi kanan dan bawah saja.',
          'Di halaman proyek pustaka itu, orang lain sudah melaporkan masalah yang sama, dan pembuatnya sudah membalas.') +
        chat('Di bawah laporan bug', 'Balasan pertama membuatmu lega. Tanggalnya dua tahun lalu.',
          { who: 'Pembuat pustaka', text: 'Terima kasih laporannya. Saya baru pindah kerja, nanti saya lihat.' },
          { who: 'Pemakai', text: 'Ada kabar?' },
          { who: 'Pemakai lain', text: 'Masih dirawat? Saya kirim perbaikannya, tolong diperiksa.' }) +
        p('Tidak ada yang dijawab sejak itu. Setiap kartu nama yang pernah dicetak pelangganmu melewati kode yang tidak lagi dijaga siapa pun.',
          'Tulisan ini mengikuti pustaka itu sampai nasibnya diputuskan. Ada enam gagasan di sepanjang jalan, dan masing-masing punya artikel lanjutan.') +
        story('Peta perjalanan', 'Satu pustaka, enam gagasan. Pilih yang paling dekat dengan keadaanmu setelah selesai membaca.',
          { at: '1', title: 'Komentar dua tahun lalu', text: 'Balasan yang menenangkan ternyata sudah kedaluwarsa.' },
          { at: '2', title: '“Masih bisa dipasang”', text: 'Akalan demi akalan menutupi biaya aslinya.', tag: 'terasa murah' },
          { at: '3', title: 'Celah yang tidak ditambal', text: 'Bug berubah menjadi urusan keamanan.', tag: 'genting', mood: 'down' },
          { at: '4', title: 'Membaca kesehatan', text: 'Satu pertanyaan mengurutkan empat belas pustaka.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Buang, rawat, ganti', text: 'Tiga pustaka mendapat tiga nasib.', mood: 'up' },
          { at: '6', title: 'Sebelum menambah lagi', text: 'Lima pertanyaan sebelum menekan Enter.' }) },
      { id: 'umur', title: 'Baca umurnya, baru isinya', body:
        p('Pustaka jarang mati dengan pengumuman. Pembuatnya menunda satu balasan, lalu satu lagi, sampai halamannya sunyi. Tidak ada galat di aplikasimu dan tidak ada peringatan di terminal.',
          'Karena itu kebiasaan pertama yang berguna sangat sederhana: lihat tanggal sebelum merasa lega. Kapan rilis terakhir, kapan perawat terakhir membalas, kapan kodenya terakhir berubah. Kalau ketiganya sama tuanya, jangan menyusun rencana yang menunggu versi berikutnya.',
          'Ramainya halaman juga tidak banyak menolong. Jumlah unduhan menghitung orang yang bergantung. Orang yang memperbaiki dihitung di tempat lain, dan sering kali jumlahnya satu.') },
      { id: 'akalan', title: 'Biaya yang dicicil diam-diam', body:
        p('Percetakan menunggu besok. Jadi kamu mengambil jalan tengah: latar kartunya digambar sedikit lebih besar lalu digeser. Hasilnya tepat, dan kamu menulis komentar pendek tentang pustaka yang salah hitung.',
          'Lalu kamu melihat dua komentar serupa di atasnya. Satu untuk huruf miring, satu untuk gambar transparan. Nadanya sama lelahnya.') +
        receipt('Pustaka gratis, setelah tiga tahun', 'Angka contoh. Biayanya nyata walaupun tidak pernah muncul di rencana kerja.', 'beberapa hari yang tidak tercatat',
          ['Memasang', '1 menit'],
          ['Akalan huruf miring', 'setengah hari'],
          ['Akalan gambar transparan', 'sehari'],
          ['Akalan lebihan tepi', '2 jam'],
          ['Menjelaskan ketiganya ke orang baru', 'berulang']) +
        p('Rekanmu benar ketika berkata pustakanya masih bisa dipasang. Berkasnya memang masih tersimpan di registri. Yang tidak terlihat dari perintah itu adalah siapa yang selama ini merawatnya: timmu, dari luar, sepotong demi sepotong. Tiga akalan untuk satu pustaka adalah tanda bahwa pekerjaan itu sudah lama kamu pegang.') },
      { id: 'celah', title: 'Lalu ada laporan yang lain', body:
        p('Malamnya kamu kembali ke halaman itu dan menemukan judul yang berbeda. Logo berformat SVG bisa dibuat sedemikian rupa sehingga server membaca berkasnya sendiri. Di aplikasimu, siapa pun boleh mengunggah logo, dan SVG justru format yang dianjurkan.',
          'Kamu mencobanya di laptop dengan berkas rahasia palsu. Kartu namanya jadi, rapi seperti biasa. Di sudutnya, dengan huruf kecil, tercetak isi berkas itu.') +
        vs('Celah yang sama di dua pustaka', 'Tanpa perawat', 'Dengan perawat',
          ['Laporan terbuka, bisa dibaca siapa saja', 'Diperiksa, lalu diumumkan'],
          ['Tidak akan ada versi baru', 'Versi perbaikan terbit'],
          ['Kamu yang harus menutupnya', 'Kamu memperbarui']) +
        p('Semua pustaka bisa punya celah. Perawatlah yang memberi celah itu tanggal selesai. Kalau perawatnya tidak ada, pekerjaan menutupnya sudah berpindah kepadamu sejak hari laporannya terbit, entah kamu tahu atau tidak.',
          'Urutan yang menolong: tutup pintunya dulu, baru pikirkan penggantinya. Pagi itu kamu menolak SVG di server dan tetap menerima PNG. Beberapa pelanggan akan mengeluh logonya kurang tajam. Itu harga yang wajar untuk bisa berpikir dengan tenang.') },
      { id: 'sehat', title: 'Satu pertanyaan untuk empat belas pustaka', body:
        p('Setelah pintunya tertutup, muncul pertanyaan yang lebih luas: berapa pustaka lain yang keadaannya sama? Kamu membuat tabel dan mulai dari tanggal rilis, karena itu yang paling mudah.',
          'Tanggal ternyata menipu ke dua arah. Ada pustaka tua yang tugasnya memang sudah tuntas dan pembuatnya masih menjawab. Ada pustaka yang rilisnya baru beberapa bulan, isinya hanya salah ketik, sementara laporan bug menumpuk.',
          `Maka pertanyaannya diganti: ${b('kalau besok ada masalah serius, siapa yang akan memperbaikinya, dan apa buktinya?')} Untuk sebelas pustaka jawabannya jelas. Untuk tiga lainnya, satu-satunya jawaban jujur adalah “kita”.`) +
        iceberg('Satu baris di daftar pustaka', 'Tabelnya membawa bagian bawah ini ke permukaan.', 'Nama dan nomor versi',
          'Siapa yang menjawab laporan', 'Berapa orang yang bisa merilis', 'Data pengguna yang melewatinya', 'Siapa yang bertindak kalau rusak') },
      { id: 'nasib', title: 'Tiga pustaka, tiga nasib', body:
        p('Mengganti semuanya terdengar tegas, dan sering tidak perlu. Yang pertama hanya mengacak urutan templat. Sepuluh baris kode sendiri menggantikannya sebelum makan siang.',
          'Yang kedua membaca jenis huruf kuno. Kecil, tidak ada penggantinya, dan lisensinya mengizinkan. Kodenya disalin, asalnya dicatat, dan satu orang ditunjuk memegangnya. Menyalin seperti itu adalah serah terima. Sejak hari itu setiap masalahnya menjadi masalah kalian.',
          'Yang ketiga, pustaka PDF, harus diganti. Kamu lebih dulu membuat satu fungsi milik sendiri yang dipanggil semua layar, lalu menukar isinya.') +
        fig('Bungkus, lalu tukar', 'Dua langkah kecil, dirilis terpisah. Setiap langkah punya satu hal untuk diperiksa.',
          row(node('30 berkas', 'memanggil langsung'), arr(), node(c('buatPdf()'), 'satu pintu, isi lama', true), arr(), node('Pustaka baru', 'satu berkas berubah'))) +
        p('Penggantiannya memakan sembilan hari pada contoh ini. Sebagian besar habis untuk mencetak templat lama dan baru, menjajarkannya, dan membetulkan yang bergeser. Sebagai gantinya, ketiga akalan terhapus. Lebihan tiga milimeter sekarang hanya satu angka di pengaturan, persis seperti yang kamu bayangkan di awal.') +
        p('Ketika hasil lama dan baru dijajarkan, sebagian besar kartunya sama persis. Beberapa bergeser tipis, dan hanya mata serta penggaris yang menemukannya. Semua tes otomatis sudah lulus sejak kemarin.') },
      { id: 'sebelum', title: 'Sebelum baris berikutnya', body:
        p('Pembuat pustaka itu tidak bersalah. Ia memberi sesuatu secara gratis, lalu hidupnya bergerak. Yang bisa kamu perbaiki adalah bagianmu: memasang dalam satu menit dan tidak pernah menengok selama tiga tahun.',
          'Lain kali, jawab lima pertanyaan ini sebelum menekan Enter:') +
        ol('Bagian mana yang benar-benar dipakai, dan bisakah ditulis sendiri dalam sehari?',
          'Siapa yang merawatnya, dan apakah lebih dari satu orang?',
          'Kapan laporan terakhir dijawab manusia?',
          'Apakah ia menyentuh berkas atau data dari pengguna?',
          'Kalau harus dicabut, berapa berkas yang berubah?') +
        p('Untuk purwarupa yang segera dibuang, semua ini berlebihan. Jangan pula memakainya sebagai alasan menulis segalanya sendiri. Enkripsi buatan semalam jauh lebih berbahaya daripada pustaka yang dirawat banyak orang.') +
        table(['Kalau kamu sedang...', 'Mulai dari gagasan'],
          ['Menunggu perbaikan yang tak kunjung datang', '1. Komentar dua tahun lalu'],
          ['Menambal kesalahan pustaka orang lain', '2. “Masih bisa dipasang”'],
          ['Cemas karena sebuah laporan keamanan', '3. Celah yang tidak ditambal'],
          ['Tidak tahu pustaka mana yang rapuh', '4. Membaca kesehatan'],
          ['Harus memutuskan nasib satu pustaka', '5. Buang, rawat, ganti'],
          ['Hendak memasang yang baru', '6. Lima pertanyaan']) +
        p('Memasang pustaka cuma satu baris. Di balik baris itu ada seseorang yang kamu harap terus menjaganya. Mari cari tahu siapa orangnya.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w36-38-satu-halaman-merawat-pustaka',
    title: 'Satu Halaman untuk Menjaga Kode yang Kamu Pinjam',
    excerpt: 'Rangkuman enam gagasan tentang pustaka tanpa perawat: tanda, kalimat siap pakai, daftar periksa saat darurat maupun tenang, dan satu langkah lanjutan.',
    tags: ['Ringkasan', 'Dependensi'],
    lead: 'Buka halaman ini pada dua kesempatan: ketika sebuah pustaka membuatmu curiga, dan ketika kamu hendak memasang yang baru. Keduanya cukup sering terjadi.',
    sections: [
      { id: 'jejak', title: 'Jejak satu pustaka', body:
        p('Permintaannya lebihan tiga milimeter pada kartu nama. Yang ditemukan adalah pustaka PDF yang ditinggalkan dua tahun, tiga akalan di sekelilingnya, dan celah yang tidak akan ditambal siapa pun.') +
        fig('Dari curiga ke keputusan', 'Menutup pintu datang sebelum mengganti. Urutan itu yang memberi waktu berpikir.',
          row(node('Curiga', 'balasan lama'), arr(), node('Tutup pintu', 'yang berbahaya', true), arr(), node('Nilai', 'siapa yang merawat?'), arr(), node('Putuskan', 'buang, rawat, ganti'))) +
        p('Tidak ada langkah yang memerlukan keahlian khusus. Sebagian besar hanya membaca halaman yang selama ini tidak pernah dibuka, lalu menuliskan apa yang terlihat.') +
        p('Yang membuatnya sulit hanyalah waktunya. Setiap langkah terasa tidak mendesak sampai hari ketika semuanya menjadi mendesak bersamaan. Karena itu ringkasan ini dibagi dua: apa yang dilakukan ketika keadaan sudah genting, dan kebiasaan kecil yang membuat keadaan genting itu jarang datang.') },
      { id: 'enam', title: 'Enam gagasan dalam satu tabel', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Komentar lama', 'Lihat tanggalnya sebelum merasa lega.', '“Balasan terakhirnya dua tahun lalu, jadi kita tidak menunggu.”'],
          ['Masih bisa dipasang', 'Terpasang hanya berarti berkasnya tersimpan.', '“Ini akalan ketiga untuk pustaka yang sama.”'],
          ['Celah tanpa tambalan', 'Tutup jalannya dulu, ganti kemudian.', '“SVG ditolak sejak sore ini, PNG tetap jalan.”'],
          ['Kesehatan pustaka', 'Tanyakan siapa yang akan memperbaiki.', '“Untuk yang ini, jawabannya kita.”'],
          ['Tiga nasib', 'Mulai dari pertanyaan termurah: masih dipakai?', '“Bungkus dulu, tukar isinya minggu berikutnya.”'],
          ['Pustaka baru', 'Yang memasang adalah yang menengok.', '“Siapa yang melihat ini enam bulan lagi?”']) +
        p('Kalau hanya sanggup mengingat satu baris, ambil baris keempat. Pertanyaan “siapa yang akan memperbaiki?” membuka hampir semua gagasan lain. Jawabannya memberi tahu apakah kamu boleh menunggu, apakah akalanmu akan bertambah, dan seberapa mudah celah berikutnya ditutup.') },
      { id: 'periksa', title: 'Dua daftar periksa', body:
        p('Daftar pertama untuk hari yang tegang. Daftar kedua untuk sore yang tenang.') +
        checks('Saat menemukan pustaka yang ditinggalkan',
          'Tanggal rilis, balasan, dan perubahan terakhir sudah dicatat.',
          'Laporan keamanannya sudah dibaca.',
          'Celah diuji di komputer sendiri dengan data palsu.',
          'Jalan dari pengguna menuju celah sudah ditutup di server.',
          'Penanggung jawab sudah dikabari lewat jalur tertutup.',
          'Keputusan buang, rawat, atau ganti punya nama dan tanggal.') +
        checks('Saat keadaan sedang baik',
          'Pustaka yang menyentuh data pengguna punya baris di tabel.',
          'Akalan diberi penanda dengan nama pustakanya.',
          'Pustaka yang rapuh dipanggil lewat satu pintu.',
          'Peringatan celah dibaca oleh orang yang jelas.',
          'Pustaka baru masuk dengan lima jawaban dan satu nama.') },
      { id: 'posisi', title: 'Di mana posisimu sekarang?', body:
        p('Pikirkan satu proyek yang sedang kamu kerjakan, lalu pilih kalimat yang paling dekat.') +
        ul(`${b('“Aku tidak tahu pustaka mana yang masih dirawat.”')} Ini titik awal yang paling umum. Periksa satu saja, yang paling banyak dilewati data pengguna. Lima menit cukup.`,
          `${b('“Aku tahu, tetapi belum melakukan apa-apa.”')} Pilih langkah yang melindungi dan murah: tutup satu format, atau buat satu fungsi pembungkus. Penggantiannya boleh menunggu.`,
          `${b('“Kami sudah merawat sendiri beberapa.”')} Pastikan setiap folder salinan punya catatan asal, lisensi, dan nama pemegang yang masih bekerja di sini.`,
          `${b('“Semua sudah rapi.”')} Bagus. Periksa tanggal pemeriksaan terakhirnya. Tabel kesehatan juga bisa menjadi benda yang ditinggalkan pembuatnya.`,
          `${b('“Akulah perawat pustaka yang ditinggalkan itu.”')} Kamu tidak berutang seluruh waktumu. Satu kalimat di bagian atas halaman, bahwa proyeknya berhenti atau mencari penerus, sudah sangat menolong orang yang bergantung padanya.`) },
      { id: 'ingat', title: 'Dua hal yang mudah terbalik', body:
        p(`${b('Curiga berlebihan.')} Pustaka tua dengan tugas sempit dan perawat yang masih menjawab boleh tetap tinggal. Mengganti yang sehat memakan waktu yang seharusnya untuk yang sakit.`,
          `${b('Percaya diri berlebihan.')} Kode buatan sendiri juga akan ditinggal pembuatnya suatu hari. Untuk enkripsi, tanggal, dan berkas dari luar, pilihlah pustaka yang dirawat baik.`,
          'Keduanya menuju tempat yang sama. Kamu tidak perlu memutuskan apakah kode orang lain itu baik atau buruk. Kamu hanya perlu tahu siapa yang menjaganya, dan siap bila jawabannya berubah.') },
      { id: 'langkah', title: 'Satu langkah saja', body:
        p('Buka daftar pustaka satu proyek. Tunjuk satu nama yang paling dekat dengan data penggunamu, lalu cari balasan terakhir dari perawatnya. Tulis hasilnya dalam satu kalimat bertanggal, dan taruh di tempat yang bisa dibaca rekanmu.',
          'Kalau hasilnya baik, kamu boleh menutup laptop dengan tenang. Kalau perawatnya aktif dan kodenya sudah lama menolongmu, ucapkan terima kasih di halamannya. Orang-orang di balik pustaka jarang mendengar kabar dari pemakai yang tidak sedang punya masalah.',
          'Kalau hasilnya mengkhawatirkan, kamu tetap lebih baik daripada kemarin. Kemarin risikonya sudah ada, hanya belum punya nama. Hari ini kamu bisa menyebutnya, membicarakannya, dan memilih langkah pertama yang ukurannya masuk akal.') },
    ],
  },
];
