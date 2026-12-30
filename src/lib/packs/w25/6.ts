import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, quad, receipt, anatomy, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w25-31-kapan-tambalan-cukup',
    title: 'Kapan Tambalan Sudah Cukup, dan Apa yang Wajib Ditulis',
    excerpt: 'Angka tujuh itu menyelamatkan laporan satu toko dan menjebak toko lain. Yang keliru bukan angkanya, tetapi satu kalimat yang tidak pernah ditulis.',
    tags: ['Pemeliharaan kode', 'Akar masalah'],
    lead: 'Semua sudah beres sekarang, dan kamu membuka lagi satu baris yang kamu tulis tiga minggu lalu. Kamu mencari penyesalan di sana, dan ternyata letaknya sedikit bergeser dari dugaanmu.',
    sections: [
      { id: 'angka', title: 'Baris yang tidak pantas dimusuhi', body:
        p('Waktu itu laporan sebuah toko salah karena server menghitung hari dengan jam yang berbeda. Kamu menambahkan tujuh jam, dan laporannya langsung benar. Pemilik toko butuh angka yang bisa dipercaya hari itu juga. Satu baris memberikannya.',
          'Tiga minggu kemudian sebuah warung di Makassar menerima laporan yang salah, karena jamnya delapan di depan UTC. Mudah sekali menyalahkan angka tujuh. Namun seandainya hari itu bisa diulang, kamu mungkin akan mengetik angka yang sama.',
          'Yang ingin kamu ubah adalah satu kata. Kamu menyebutnya perbaikan. Semua orang, termasuk kamu, lalu memperlakukannya sebagai perbaikan.') },
      { id: 'beda', title: 'Tambalan dan perbaikan', body:
        p('Keduanya bisa membuat gejala hilang pada hari yang sama, sehingga dari layar tidak ada bedanya. Yang membedakan adalah apa yang terjadi pada keadaan berikutnya.') +
        vs('Gejalanya sama-sama hilang', 'Tambalan', 'Perbaikan',
          ['Benar untuk kasus yang dikenal', 'Benar untuk kasus sejenis'],
          ['Penyebabnya masih tinggal', 'Penyebabnya sudah ditangani'],
          ['Akan gagal pada keadaan tertentu', 'Gagalnya karena hal baru'],
          ['Perlu diingat', 'Boleh dilupakan']) +
        p('Baris terakhir paling penting. Kamu boleh melupakan perbaikan. Tambalan yang dilupakan tetap bekerja sampai keadaannya berubah, lalu gagal tanpa ada yang tahu harus mencari di mana.') },
      { id: 'tiga', title: 'Tiga hal di sebelahnya', body:
        p('Tambalan boleh dipakai, asal semua orang tahu itu tambalan. ' + b('Tulis tiga hal di sebelahnya: apa yang belum beres, kapan ia akan gagal, dan siapa yang akan kembali ke sana.')) +
        pre('-- TAMBALAN: zona waktu toko belum disimpan di mana pun.\n-- GAGAL KALAU: ada toko di luar WIB.\n-- KEMBALI: tim laporan, tiket 512.\nWHERE DATE(waktu + INTERVAL \'7 hours\') = :tanggal') +
        p('Bayangkan catatan itu ada sejak awal. Ketika toko pertama di Makassar mendaftar, orang yang mengurus pendaftaran atau yang membaca kode laporan punya kesempatan untuk berhenti. “Ada toko di luar WIB” sudah terjadi. Kegagalan yang tadinya datang sebagai kejutan berubah menjadi pekerjaan yang bisa dijadwalkan.',
          'Menulisnya butuh satu menit. Mencari tahu kembali tiga minggu kemudian butuh setengah hari dan satu permintaan maaf.') },
      { id: 'biarkan', title: 'Tambalan yang boleh tinggal', body:
        p('Mengejar setiap masalah sampai akar terdengar terpuji, tetapi waktumu diambil dari pekerjaan lain. Ada tempat-tempat di mana berhenti di tambalan adalah keputusan yang baik.') +
        ul('Skrip yang dijalankan sekali lalu dibuang.',
          'Fitur yang sudah dijadwalkan untuk dihapus bulan depan.',
          'Gejala ringan yang perbaikannya lebih berisiko daripada bugnya sendiri.',
          'Masalah milik layanan lain, yang perbaikannya sedang mereka kerjakan.') +
        p('Bahkan di sini catatannya tetap berguna. Fitur yang “dihapus bulan depan” cukup sering berumur dua tahun.') },
      { id: 'kejar', title: 'Tempat untuk bertanya sekali lagi', body:
        p('Sebaliknya, ada tiga tanda yang sebaiknya membuatmu melanjutkan sampai penyebabnya: barisnya menyentuh uang, barisnya menentukan data orang, atau hitungannya akan disalin ke banyak tempat.',
          'Angka tujuh kena ketiganya. Ia menghitung penjualan, menentukan catatan harian toko, dan dalam tiga minggu sudah tersalin ke laporan bulanan dan ekspor. Tambalan yang tersalin menjadi mahal dengan cepat, karena catatannya tidak ikut disalin.') +
        table(['Kalau tambalannya...', 'Maka'],
          ['Di satu tempat, dampaknya ringan', 'Beri catatan, biarkan'],
          ['Di satu tempat, menyentuh uang', 'Beri catatan dan tanggal'],
          ['Sudah tersalin ke tempat lain', 'Kerjakan akarnya sekarang'],
          ['“Gagal kalau”-nya sudah terjadi', 'Ini sudah menjadi bug']) },
      { id: 'siapa', title: 'Baris yang paling sering dikosongkan', body:
        p('Dari tiga keterangan tadi, “siapa yang kembali” paling sering dilewati. Orang merasa cukup menulis apa dan kapan. Padahal tanpa nama, tambalan menjadi milik semua orang, dan yang seperti itu biasanya tidak diurus siapa pun.',
          'Namanya tidak harus namamu. Menulis nama tim dan nomor tiket lebih awet, karena orang berpindah tempat. Yang penting ada satu alamat yang bisa didatangi ketika syarat gagalnya terjadi.') },
      { id: 'jujur', title: 'Menyebutnya dengan nama yang benar', body:
        p('Catatan di kode dibaca programmer. Orang lain mendengar kabar darimu, dan di sana pun kata yang dipilih menentukan.') +
        quote('“Laporannya sudah benar untuk toko Ibu. Ini perbaikan sementara. Kalau nanti Ibu membuka cabang di luar Jawa dan Sumatra, kabari kami dulu, karena bagian itu masih kami kerjakan.”') +
        p('Kalimat itu tidak mengurangi kepercayaan. Ia memberi tahu batasnya, dan orang lebih tenang memegang sesuatu yang batasnya jelas.') },
      { id: 'coba', title: 'Buka satu tiket yang sudah ditutup', body:
        p('Pilih satu bug yang kamu bereskan bulan lalu. Baca barisnya dan tanyakan, “Mengapa aku harus menulis baris ini?” Kalau jawabannya menunjuk ke sesuatu yang belum ada di aplikasimu, kamu sedang melihat tambalan.',
          'Tidak perlu membongkarnya hari ini. Tulis tiga hal tadi di sebelahnya, lalu tutup lagi. Baris yang sama sekarang jauh kurang berbahaya, padahal satu karakter kodenya pun tidak berubah.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w25-32-kalimat-yang-tidak-kamu-tulis',
    title: '“Waktu Itu Kamu Tahu Ini Hanya Sementara?”',
    excerpt: 'Rekanmu membaca perubahan lama dari belakang kursimu dan menanyakan hal yang sulit dijawab. Yang sebaiknya dikatakan, dan sepuluh menit setelahnya.',
    tags: ['Komunikasi', 'Pemeliharaan kode'],
    lead: 'Satu baris, satu angka, dan keterangan perubahan yang hanya berbunyi “fix unggah”. Namamu ada di sana. Rekanmu berdiri di belakang kursi dan bertanya pelan.',
    sections: [
      { id: 'momen', title: 'Pertanyaan dari belakang kursi', body:
        p('Pendaftaran beasiswa sedang ramai, dan calon mahasiswa gagal mengunggah ijazah. Kamu menelusurinya sampai ke satu pengaturan: batas waktu unggah, 90 detik. Riwayatnya menunjukkan bahwa tahun lalu angkanya 30, lalu seseorang menaikkannya. Orang itu kamu.') +
        chat('Di depan layar yang sama', 'Tidak ada nada menuduh. Justru itu yang membuatnya sulit.',
          { who: 'Rekan', text: 'Waktu itu dinaikkan karena apa?' },
          { who: 'Kamu', text: 'Banyak yang gagal unggah. Setelah 90, beres.', me: true },
          { who: 'Rekan', text: 'Waktu itu kamu tahu ini cuma menunda?' },
          { who: 'Kamu', text: '…', me: true }) +
        p('Jawaban jujurnya mungkin “setengah tahu”. Kamu sempat curiga servernya memproses berkas terlalu lambat. Kamu berniat kembali. Lalu ada pekerjaan lain, dan niat itu tidak tertulis di mana pun.') },
      { id: 'terjadi', title: 'Apa yang sebenarnya hilang', body:
        p('Yang hilang bukan perbaikannya. Menaikkan batas waktu pada hari itu masuk akal, sebab ratusan orang sedang menunggu. Yang hilang adalah sebuah pengetahuan kecil yang waktu itu kamu miliki dan sekarang tidak dimiliki siapa pun.',
          'Setahun lalu kamu tahu tiga hal: kenapa angkanya 90, kenapa 90 belum menyelesaikan masalah, dan keadaan apa yang akan membuatnya gagal lagi. Pesan “fix unggah” tidak menyimpan satu pun. Pendaftar tahun ini membayar selisihnya.') +
        anatomy('Pesan yang seharusnya bisa ditulis', 'Empat potongan, kira-kira empat puluh detik mengetik.',
          ['Naikkan batas unggah 30 ke 90 detik.', 'Apa yang berubah.'],
          ['Sementara:', 'Satu kata yang mengubah cara orang membacanya.'],
          ['server mengolah PDF satu per satu.', 'Penyebab yang masih tinggal.'],
          ['Akan gagal lagi kalau pendaftar lebih dari 200 sekaligus.', 'Alarmnya. Angkanya contoh.']) },
      { id: 'tanda', title: 'Tanda kamu sedang menulis “fix” yang sama', body:
        ul('Kamu mengubah angka menjadi lebih besar, dan tidak bisa menjelaskan kenapa sebesar itu.',
          'Kamu menambahkan percobaan ulang tanpa tahu kenapa percobaan pertama gagal.',
          'Kamu berkata, “Yang penting jalan dulu.” Kalimat ini sah, asalkan ikut ditulis.',
          'Kamu merasa sedikit tidak enak saat menulis pesan perubahannya, lalu memendekkannya.') +
        p('Tanda terakhir paling jujur. Rasa tidak enak itu biasanya berisi persis kalimat yang perlu ditulis.') },
      { id: 'kenapa', title: 'Kenapa kalimatnya tidak tertulis', body:
        p('Kemalasan jarang menjadi sebabnya. Pada saat perbaikan itu berhasil, orang di sekitarmu bersyukur. Menulis “ini akan gagal lagi” di tengah suasana lega terasa seperti merusak pesta. Ada juga sedikit kekhawatiran bahwa peninjau akan menolaknya dan memintamu mengerjakan versi lengkap malam itu juga.',
          'Kekhawatiran itu ada dasarnya di sebagian tim. Kalau timmu begitu, sepakati satu hal bersama: perubahan bertanda sementara boleh lolos, selama keterangannya lengkap. Tanpa kesepakatan itu, orang akan terus memilih diam karena diam lebih cepat disetujui.') },
      { id: 'jawab', title: 'Menjawab rekanmu', body:
        p('Ada dua jawaban yang menggoda. “Waktu itu buru-buru” memang benar, tetapi menutup percakapan. “Maaf, aku ceroboh” terdengar rendah hati, tetapi juga tidak memberi rekanmu apa pun untuk dikerjakan.',
          'Yang menolong adalah memindahkan isi kepalamu yang lama ke meja:') +
        quote('“Setengah tahu. Waktu itu aku curiga PDF-nya diolah satu per satu, tapi belum kupastikan, dan itu tidak kutulis. Kita cek itu dulu sekarang?”') +
        p('Dalam dua kalimat, rekanmu mendapat tersangka, tingkat keyakinannya, dan ajakan. Pengakuannya tetap ada, tanpa menjadi pusat acara.') },
      { id: 'sepuluh', title: 'Sepuluh menit berikutnya', body:
        table(['Menit', 'Lakukan'],
          ['0–2', 'Tulis semua yang masih kamu ingat dari tahun lalu, termasuk yang ragu-ragu'],
          ['2–4', 'Lihat apakah keadaannya sudah terjadi: berapa orang mengunggah bersamaan?'],
          ['4–6', 'Tahan godaan menaikkan 90 menjadi 300'],
          ['6–8', 'Kalau pendaftar harus ditolong sekarang, pilih penundaan yang jelas, misalnya perpanjang tenggat sehari'],
          ['8–10', 'Buat tiket untuk penyebabnya dan tempelkan catatanmu']) +
        p('Menit keempat sampai keenam adalah ujian yang sebenarnya. Angka 300 akan bekerja, seperti dulu 90 bekerja. Kalau kamu tetap memilihnya karena tenggat pendaftaran tinggal hitungan jam, tidak apa-apa. Kali ini tulis kalimatnya.') },
      { id: 'balik', title: 'Kalau kamu yang berdiri di belakang kursi', body:
        p('Suatu saat kamu yang menemukan baris milik orang lain. Ingat bahwa dari jauh, semua tambalan terlihat seperti kelalaian. Tanyakan keadaannya lebih dulu: “Waktu itu apa yang sedang terjadi?” Hampir selalu ada malam yang panjang di baliknya.',
          'Kalau orangnya sudah pindah kerja, tulis apa yang kamu temukan di sebelah barisnya. Kamu tidak tahu niatnya, tetapi kamu tahu keadaan yang membuatnya gagal, dan itu cukup.') },
      { id: 'sesudah', title: 'Setelah rekanmu kembali ke mejanya', body:
        p('Tidak semua perubahan butuh pesan sepanjang itu. Membetulkan salah tulis cukup ditulis apa adanya. Kalimat tambahan disimpan untuk perubahan yang membuatmu ragu.',
          'Hari ini, sebelum mengirim perubahan berikutnya, baca pesannya sekali dan bayangkan seseorang membacanya dari belakang kursimu setahun lagi. Kalau kamu tahu apa yang akan ia tanyakan, jawab saja sekarang.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w25-33-ban-cadangan-dan-tambalan-jujur',
    title: 'Tambalan yang Jujur Bekerja seperti Ban Cadangan',
    excerpt: 'Ban cadangan kecil itu tidak berbahaya karena batasnya tertulis di pinggirnya. Tambalan di kode menjadi berbahaya ketika tulisan itu tidak ada.',
    tags: ['Pemeliharaan kode', 'Cara berpikir'],
    lead: 'Sebagian mobil membawa ban cadangan yang lebih kurus daripada ban lainnya. Di sisinya tertulis batas kecepatan. Tidak ada yang mengira itu ban biasa, dan karena itulah ia aman.',
    sections: [
      { id: 'ban', title: 'Apa yang membuatnya aman', body:
        p('Ban kurus itu lebih lemah, dan semua orang boleh memakainya. Ia mengantarmu keluar dari pinggir jalan tol pada malam hujan, sesuatu yang tidak bisa dilakukan oleh ban bagus yang masih ada di bengkel.',
          'Sekarang bayangkan ban yang sama dengan bentuk dan warna persis seperti ban biasa, tanpa tulisan apa pun. Pengemudi berikutnya membawanya melaju kencang ke luar kota. Bannya tidak berubah. Yang berubah adalah apa yang dikira orang tentangnya.') },
      { id: 'prinsip', title: 'Prinsipnya', body:
        p('Risiko sebuah tambalan datang dari dua sumber: kelemahannya, dan kesalahpahaman tentang kelemahannya. Sumber pertama sering tidak bisa kamu hilangkan hari ini. Sumber kedua bisa, dalam satu menit, dengan tulisan.',
          b('Tambalan menjadi berbahaya ketika semua orang mengira ia perbaikan.') + ' Selama ada catatannya, ia pilihan yang sah.') +
        table(['Jenis', 'Ada catatan', 'Tidak ada catatan'],
          ['Tambalan', 'Pilihan yang diketahui batasnya', 'Kejutan yang menunggu'],
          ['Perbaikan', 'Baik', 'Tetap baik']) +
        p('Perhatikan baris bawah. Perbaikan sejati masih baik-baik saja tanpa keterangan. Tambalanlah yang membutuhkannya, dan ironisnya tambalan pula yang paling sering ditulis sambil terburu-buru.') },
      { id: 'contoh', title: 'Contoh: server yang dinyalakan ulang tiap subuh', body:
        p('Aplikasi pemesanan sampan di sebuah danau wisata makin lambat setelah menyala beberapa hari. Memorinya terus terisi dan tidak pernah dilepas. Tim memilih menyalakan ulang servernya setiap pukul tiga pagi. Keluhan berhenti.') +
        story('Dua kemungkinan setahun kemudian', 'Tambalannya sama. Yang dibandingkan hanya ada atau tidaknya tiga kalimat.',
          { at: 'Tanpa', title: 'Jadwalnya dihapus', text: 'Orang baru melihat tugas pukul tiga yang tidak jelas gunanya, lalu merapikannya.', mood: 'down' },
          { at: 'Hari ke-5', title: 'Aplikasi melambat', text: 'Tidak ada yang menghubungkannya dengan jadwal yang dihapus.', tag: 'dua hari mencari', mood: 'down' },
          { at: 'Dengan', title: 'Jadwalnya dibaca', text: '“Memori bocor, belum ketemu sebabnya. Gagal kalau pengunjung naik tiga kali lipat.”', mood: 'up' },
          { at: 'Musim libur', title: 'Dikerjakan lebih dulu', text: 'Tim tahu keramaian akan datang, dan membereskannya sebulan sebelumnya.', tag: 'direncanakan', mood: 'up' }) },
      { id: 'tiga', title: 'Kenapa tepat tiga keterangan', body:
        p('Masing-masing menjawab pertanyaan orang yang berbeda.') +
        ul(b('Apa yang belum beres') + ' menjawab orang yang ingin menghapusnya. Ia jadi tahu bahwa baris aneh ini menahan sesuatu.',
          b('Kapan ia akan gagal') + ' menjawab orang yang sedang merencanakan perubahan. Ia bisa mencocokkan rencananya dengan batas itu.',
          b('Siapa yang akan kembali') + ' menjawab orang yang menemukannya sudah gagal. Ia tahu harus bertanya kepada siapa.') +
        p('Kalau hanya sempat menulis satu, tulis yang kedua. Keterangan “sementara” tanpa syarat gagal mirip ban kurus yang tulisannya cuma “hati-hati”. Orang tidak tahu harus berhati-hati terhadap apa.') },
      { id: 'syarat', title: 'Syarat gagal yang bisa dikenali', body:
        vs('Mempertajam keterangan kedua', 'Terlalu kabur', 'Bisa dikenali',
          ['Gagal kalau datanya besar', 'Gagal kalau pesanan sehari di atas 5.000'],
          ['Tidak cocok untuk semua kasus', 'Salah untuk sampan yang disewa lewat tengah malam'],
          ['Harus diganti nanti', 'Tidak berlaku lagi setelah pindah server']) +
        p('Ukurannya: seseorang yang tidak ikut menulis tambalan itu harus bisa menjawab “sudah terjadi atau belum?” hanya dengan membaca kalimatnya. Kalau bisa diubah menjadi peringatan otomatis, lebih baik lagi. Hitungan pesanan harian di atas 5.000 bisa mengirim pesan sendiri kepada tim.') },
      { id: 'tempat', title: 'Di mana tulisannya diletakkan', body:
        p('Batas kecepatan dicetak di ban, dan tidak hanya di buku manual di dalam laci. Pengemudi melihatnya tepat ketika ia memasang ban itu. Tambalan pun sebaiknya begitu. Catatan di tiket mudah dilupakan, sedangkan catatan di sebelah barisnya terbaca oleh siapa saja yang akan mengubahnya.',
          'Kalau orang yang perlu tahu tidak pernah membuka kode, taruh satu salinan di tempat mereka bekerja. Untuk danau tadi, pengelola yang merencanakan promo musim libur perlu tahu soal batas pengunjung. Satu kalimat di dokumen perencanaan mereka lebih berguna daripada komentar yang rapi di berkas server.') },
      { id: 'lain', title: 'Prinsip yang sama di tempat lain', body:
        p('Plester bertuliskan “jangan kena air” di tangan pasien, kertas “AC dimatikan sampai teknisi datang” di ruang rapat, papan “jembatan sementara, maksimal 3 ton”. Semuanya mengakui bahwa keadaannya belum ideal, lalu memberi tahu orang cara memakainya dengan selamat sampai yang sebenarnya datang.') },
      { id: 'batas', title: 'Batas dari kejujuran', body:
        p('Catatan tidak membuat tambalan menjadi kuat. Ban kurus dengan tulisan yang jelas tetap tidak boleh dipakai melintasi pulau. Kalau tambalanmu bisa membuat orang salah minum obat atau kehilangan uang, menuliskan batasnya belum cukup. Kerjakan penyebabnya, atau matikan dulu bagian itu.',
          'Catatan juga bisa membuat hati terlalu tenang. Kode yang penuh tulisan “sementara” menandakan bahwa menulisnya sudah menjadi kebiasaan, sedangkan kembali ke sana belum. Kalau jumlahnya terus naik, masalahnya ada pada cara tim menyediakan waktu.',
          'Coba ingat satu tambalan yang kamu pasang belakangan ini. Seandainya ia sebuah ban, apa yang akan kamu cetak di pinggirnya?') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w25-34-mitos-semua-bug-sampai-akar',
    title: 'Mitos: Semua Bug Harus Dibereskan sampai Akarnya',
    excerpt: 'Terdengar seperti tanda profesional, sampai kamu menghabiskan tiga hari untuk skrip yang dipakai sekali. Cara menilai kapan berhenti dan kapan lanjut.',
    tags: ['Akar masalah', 'Prioritas'],
    lead: 'Keran di kamar kosmu menetes, dan kamu pindah minggu depan. Kamu bisa mengganti seluruh pipanya. Kamu juga bisa menaruh ember.',
    sections: [
      { id: 'benar', title: 'Kenapa keyakinan ini terasa terhormat', body:
        p('Hampir setiap orang yang serius bekerja pernah tersengat tambalan. Gejala yang ditutup hari ini kembali bulan depan dengan ukuran lebih besar. Dari pengalaman itu lahir tekad: mulai sekarang, semuanya sampai akar.',
          'Tekad itu juga enak diceritakan. “Aku tidak suka tambal sulam” terdengar seperti standar tinggi. Tidak ada orang yang bangga berkata, “Kubiarkan saja, tidak penting.” Padahal kalimat kedua kadang membutuhkan penilaian yang lebih matang.') },
      { id: 'harga', title: 'Harga yang jarang disebut', body:
        p('Undangan digital untuk pernikahan sepupumu menampilkan jam yang salah di satu merek HP lama. Acaranya Sabtu. Kamu bisa menulis jamnya sebagai gambar dalam sepuluh menit. Kamu juga bisa menelusuri kenapa peramban di HP itu salah membaca tanggal.') +
        receipt('Struk untuk mengejar akarnya', 'Angka contoh. Undangannya tidak akan dibuka lagi setelah hari Sabtu.', 'dua malam, untuk halaman berumur empat hari',
          ['Meminjam HP yang sama', 'setengah hari menunggu'],
          ['Menemukan sebabnya', '3 jam'],
          ['Mengganti cara menampilkan tanggal', '2 jam'],
          ['Menguji ulang di HP lain', '1 jam'],
          ['Yang tertunda: denah lokasi', 'belum dibuat']) +
        p('Baris terakhir adalah harga yang sebenarnya. Waktu untuk mengejar akar selalu diambil dari sesuatu, dan sesuatu itu jarang ikut hadir ketika keputusannya dibuat. Para tamu tahu jamnya, tetapi tersesat di jalan.') },
      { id: 'ukuran', title: 'Pertanyaan pengganti', body:
        p('Ganti “apakah ini sudah sampai akar?” dengan pertanyaan yang jawabannya bisa kamu periksa: ' + b('kalau ini gagal lagi, siapa yang rugi, dan seberapa besar?')) +
        quad('Tambal atau kejar?', 'Kotak yang disorot adalah tempat berhenti di tambalan paling berbahaya.',
          ['Umurnya pendek', 'Dipakai terus'], ['Ruginya besar', 'Ruginya kecil'],
          [['Tambal dan jaga', 'awasi sampai selesai dipakai'], ['Kejar sampai akar', 'uang, data, keselamatan'], ['Tambal saja', 'ember di bawah keran'], ['Tambal dan catat', 'kerjakan kalau sudah menumpuk']], 1) +
        p('Undangan pernikahan ada di kiri bawah. Hitungan iuran koperasi ada di kanan atas. Banyak bug sehari-hari ada di kanan bawah: mengganggu, bertahan lama, tetapi tidak merugikan siapa pun secara berarti. Di sana catatan yang rapi sudah merupakan jawaban yang baik.') },
      { id: 'risiko', title: 'Ketika obatnya lebih keras daripada sakitnya', body:
        p('Ada satu keadaan lagi yang sering luput. Perbaikan sampai akar biasanya menyentuh lebih banyak kode daripada tambalan. Kalau bagian itu tua, tidak punya tes, dan dipakai semua orang, perbaikannya bisa melahirkan bug yang lebih buruk.',
          'Misalnya daftar kota di formulir tidak terurut rapi untuk nama yang diawali spasi. Akarnya ada di cara data diimpor bertahun-tahun lalu, dan memperbaikinya berarti mengubah data yang dibaca oleh enam laporan. Memangkas spasi saat menampilkan jauh lebih aman untuk hari ini. Akarnya dikerjakan ketika impor itu memang akan disentuh, dengan tes yang disiapkan dulu.') },
      { id: 'tahu', title: 'Berapa banyak yang perlu diketahui', body:
        p('Supaya bisa menjawab pertanyaan rugi tadi, kamu tidak perlu menelusuri semuanya. Biasanya cukup tiga hal: kira-kira di mana sebabnya, siapa lagi yang terkena, dan apakah ada data yang ikut rusak. Beri dirimu batas waktu, misalnya satu jam.',
          'Kalau setelah satu jam sebabnya masih gelap, jangan otomatis menambal. Gejala yang tidak bisa dijelaskan pada bagian yang penting justru alasan untuk melanjutkan. Pada undangan pernikahan, gejala gelap yang sama boleh ditinggalkan dengan hati ringan.') },
      { id: 'benarnya', title: 'Kapan keyakinan ini tetap benar', body:
        p('Jangan memakai tulisan ini sebagai surat izin. Untuk uang, data pengguna, dan hal yang menyangkut keselamatan, kejarlah sampai penyebabnya, walaupun gejalanya kecil. Begitu juga kalau hitungannya sudah atau akan disalin ke banyak tempat.',
          'Dan kalau bug yang sama sudah datang untuk ketiga kalinya, perdebatannya selesai. Ember itu sudah kamu kosongkan tiga kali. Jumlahkan waktunya, dan sering kali mengganti pipa ternyata lebih murah sejak kedatangan kedua.') },
      { id: 'ganti', title: 'Yang lebih baik dipercaya', body:
        p('Setiap bug layak ' + b('dipahami secukupnya untuk memutuskan') + ', dan hanya sebagian yang layak dikejar sampai habis. Kamu tetap perlu tahu kira-kira di mana akarnya sebelum memilih untuk tidak menyentuhnya. Menambal karena sudah menimbang berbeda jauh dari menambal karena tidak ingin tahu.') +
        table(['Yang kamu katakan', 'Apakah sudah memutuskan?'],
          ['“Pokoknya jalan dulu”', 'Belum'],
          ['“Sebabnya impor lama. Dampaknya tampilan saja. Kutambal dan kucatat”', 'Sudah'],
          ['“Harus sampai akar, titik”', 'Belum'],
          ['“Ini uang orang dan sudah tersalin di tiga laporan. Kukejar”', 'Sudah']) +
        p('Untuk bug yang ada di layarmu sekarang, tulis satu kalimat seperti baris kedua atau keempat di tiketnya. Lalu kerjakan dengan tenang, apa pun pilihannya. Ember pun bisa menjadi keputusan yang dewasa, asalkan kamu tahu kapan harus mengosongkannya.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w25-35-label-tiga-baris-untuk-tambalan',
    title: 'Label Tiga Baris yang Membuat Tambalan Mudah Dicari',
    excerpt: 'Satu kata kunci, tiga keterangan, dan lima belas menit sebulan sekali. Kita pasang pada ekspor nilai sekolah yang dibatasi 500 baris, sampai ke rondanya.',
    tags: ['Pemeliharaan kode', 'Praktik kerja'],
    lead: 'Ekspor nilai di aplikasi sekolah macet kalau datanya banyak, jadi kamu membatasinya sampai 500 baris. Sekarang kita beri baris itu label, supaya ia tidak menjadi misteri tahun depan.',
    sections: [
      { id: 'bentuk', title: 'Bentuk labelnya', body:
        pre('// TAMBALAN: [apa yang ditutupi baris ini]\n// GAGAL KALAU: [keadaan yang membuatnya salah]\n// KEMBALI: [nama atau tim], [nomor tiket]') +
        p('Kata TAMBALAN sengaja ditulis dengan huruf besar dan selalu sama. Jangan diselingi “sementara”, “hack”, atau “FIXME” sesuka hati. Seluruh manfaatnya bergantung pada satu kata yang bisa dicari. Kalau timmu sudah terbiasa dengan kata lain, pakai itu, asalkan hanya satu.') },
      { id: 'isi', title: 'Mengisinya untuk ekspor nilai', body:
        p('Mulai dari baris yang mau kamu tempeli:') +
        pre('const baris = semuaNilai.slice(0, 500);') +
        p('Sekilas tidak ada yang salah. Orang yang membacanya bisa mengira memang begitulah aturannya. Sekarang isi labelnya satu per satu.') +
        ol(b('Apa yang ditutupi?') + ' Berkas ekspor disusun seluruhnya di memori, sehingga server kehabisan napas pada data besar. Batas 500 menghindarinya, tanpa membereskannya.',
          b('Kapan ia salah?') + ' Hitung dari dunia nyata. Satu kelas berisi 36 siswa dengan 13 mata pelajaran menghasilkan 468 baris. Masih muat. Kelas dengan 39 siswa menghasilkan 507, dan tujuh nilai hilang tanpa pesan apa pun.',
          b('Siapa yang kembali?') + ' Tim rapor, dengan tiket yang benar-benar ada. Kalau tiketnya belum ada, buat sekarang.') +
        pre('// TAMBALAN: ekspor disusun di memori, macet untuk data besar.\n// GAGAL KALAU: satu kelas lebih dari 500 baris\n//              (39 siswa x 13 mapel = 507).\n// KEMBALI: tim rapor, tiket 731.\nconst baris = semuaNilai.slice(0, 500);') },
      { id: 'temuan', title: 'Label itu langsung bekerja', body:
        p('Perhatikan yang baru saja terjadi. Saat mengisi baris kedua, kamu menemukan bahwa kegagalannya sangat dekat dan tidak bersuara. Kelas dengan 39 siswa cukup umum. Wali kelasnya akan menerima berkas yang terlihat lengkap.',
          'Jadi sebelum menyimpan, tambahkan sedikit pagar supaya tambalannya gagal dengan suara keras:') +
        pre("if (semuaNilai.length > 500) {\n  throw new Error('Ekspor dibatasi 500 baris. Lihat tiket 731.');\n}") +
        p('Wali kelas akan melihat pesan kesalahan, dan itu lebih baik daripada tujuh nilai yang hilang diam-diam. Kalau kamu bisa menampilkan pesan yang ramah, misalnya menyarankan ekspor per semester, lebih baik lagi.') },
      { id: 'pesan', title: 'Tiketnya cukup lima baris', body:
        p('Baris KEMBALI hanya berguna kalau tiketnya berisi sesuatu. Kamu tidak perlu merancang solusinya sekarang. Tulis secukupnya supaya orang lain bisa mulai:') +
        quote('Tiket 731. Ekspor nilai dibatasi 500 baris karena berkas disusun di memori. Kelas besar akan ditolak. Arah perbaikan: tulis berkasnya sedikit demi sedikit. Contoh data: kelas 9C. Kerjakan sebelum rapor semester depan.') +
        p('Dua hal membuatnya mudah dilanjutkan, yaitu contoh data yang jelas dan tenggat yang berasal dari dunia nyata. Musim rapor akan datang, baik tiketnya dikerjakan maupun tidak.') },
      { id: 'periksa', title: 'Menguji label sebelum disimpan', body:
        checks('Labelnya sudah berguna kalau',
          'Kata kuncinya persis sama dengan yang dipakai di tempat lain.',
          'Orang yang belum pernah membaca kode ini tahu apa yang ditahan baris tersebut.',
          '“Gagal kalau” menyebut angka, tempat, atau kejadian yang bisa dicek.',
          'Tiketnya ada, terbuka, dan menyebut nama berkas ini.',
          'Kegagalannya terlihat, tidak diam-diam.') },
      { id: 'ronda', title: 'Ronda sebulan sekali', body:
        p('Label tanpa ronda hanyalah hiasan. Pasang pengingat bulanan selama lima belas menit, lalu jalankan:') +
        pre('grep -rn -A 3 "TAMBALAN" src/') +
        p('Opsi ' + c('-A 3') + ' ikut menampilkan tiga baris sesudahnya, jadi syarat gagalnya langsung terbaca. Untuk setiap hasil, ajukan satu pertanyaan saja: apakah keadaannya sudah terjadi atau hampir terjadi?') +
        table(['Tambalan', 'Gagal kalau', 'Bulan ini'],
          ['Ekspor 500 baris', 'Kelas di atas 500 baris', 'Hampir: ada kelas berisi 38 siswa'],
          ['Logo ditulis langsung', 'Ada sekolah kedua', 'Belum'],
          ['Kirim ulang 3 kali', 'Penyedia SMS diganti', 'Sudah, kontraknya berakhir']) +
        p('Hasil rondanya mengurutkan pekerjaan dengan sendirinya. Yang ketiga dikerjakan segera, yang pertama dijadwalkan sebelum tahun ajaran baru, yang kedua dibiarkan. Tidak perlu rapat panjang tentang utang teknis.',
          'Ajak satu rekan bergantian setiap bulan. Ia akan bertanya tentang label yang bagimu sudah jelas, dan pertanyaan itu menunjukkan label mana yang perlu ditulis ulang.') },
      { id: 'jaga', title: 'Supaya tidak menjadi tumpukan', body:
        p('Kalau hasil pencarian makin panjang setiap bulan, tetapkan aturan kecil. Misalnya, setiap ronda harus mengakhiri satu tambalan, entah dengan dibereskan atau dengan disahkan sebagai aturan biasa. Sebagian tambalan ternyata sudah pas dan boleh naik pangkat, lalu labelnya dihapus.',
          'Jangan pula menempelkan label pada semua hal yang tidak kamu sukai. Kode yang jelek tetapi benar untuk semua keadaan bukan tambalan. Kalau baris “gagal kalau” tidak bisa kamu isi, labelnya memang tidak diperlukan.',
          'Mulai hari ini dengan satu saja: tambalan terakhir yang kamu ingat pernah kamu pasang. Isi tiga barisnya, lalu taruh pengingat ronda di kalendermu.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w25-36-umur-tambalan-tertua',
    title: 'Berapa Umur Tambalan Tertua di Kodemu?',
    excerpt: 'Hampir setiap proyek punya satu baris “sementara” yang lebih tua daripada fitur di sekitarnya. Cari umurnya, lalu tanyakan kenapa ia masih di sana.',
    tags: ['Refleksi', 'Pemeliharaan kode'],
    lead: 'Di suatu tempat di kodemu ada komentar yang berbunyi “sementara”. Penulisnya sudah pindah kota, fiturnya sudah berganti warna dua kali, dan barisnya masih bekerja setiap hari.',
    sections: [
      { id: 'cari', title: 'Temukan dulu orang tuanya', body:
        p('Refleksi ini lebih enak dengan bukti di tangan. Cari kata yang biasa dipakai timmu untuk hal yang belum selesai, misalnya “sementara”, “nanti”, atau “TODO”. Pilih yang terlihat paling tua, lalu tanyakan umurnya kepada Git:') +
        pre('grep -rniE "sementara|todo|hack" src/\ngit log --reverse --format="%as %an %s" \\\n  -S"potongan teks komentarnya" -- src/berkas.js') +
        p('Perintah kedua menampilkan perubahan yang menambah atau menghapus teks itu, dari yang paling lama. Baris pertamanya biasanya hari kelahiran tambalanmu. Kalau berkasnya pernah berganti nama, jejaknya bisa terputus di sana, jadi anggap angkanya sebagai umur minimal.',
          'Tulis tanggalnya. Apa yang sedang terjadi dalam hidupmu pada bulan itu?') },
      { id: 'pertanyaan', title: 'Enam pertanyaan untuk satu baris', body:
        ol(b('Apa yang ditutupinya?') + ' Bisakah kamu menjawab tanpa bertanya kepada orang lain?',
          b('Apakah penyebabnya masih ada?') + ' Kadang masalahnya sudah lama pergi, dan tambalannya berjaga di depan pintu kosong.',
          b('Berapa kali ia hampir gagal?') + ' Atau pernah gagal, lalu ditambal lagi di atasnya?',
          b('Siapa yang tahu batasnya?') + ' Kalau hanya satu orang, apa yang terjadi saat orang itu cuti?',
          b('Apa alasan kalian belum menyentuhnya?') + ' Tulis alasan yang sebenarnya, bukan yang terdengar bagus.',
          b('Kalau hari ini kamu menulis bagian itu dari awal, apakah baris itu masih ada?')) },
      { id: 'alasan', title: 'Membaca alasan di nomor lima', body:
        table(['Alasannya', 'Yang mungkin tersembunyi', 'Langkah yang cocok'],
          ['“Tidak ada waktu”', 'Tidak pernah dibandingkan dengan pekerjaan lain', 'Taksir berapa jam, taruh di papan'],
          ['“Takut merusak”', 'Tidak ada tes di sekitarnya', 'Tulis tesnya dulu, jangan sentuh barisnya'],
          ['“Tidak ada yang paham”', 'Pengetahuannya sudah pergi', 'Tanyakan selagi orangnya bisa dihubungi'],
          ['“Tidak pernah bermasalah”', 'Mungkin memang sudah cukup', 'Sahkan, hapus kata “sementara”']) +
        p('Baris keempat pantas mendapat perhatian. Tambalan yang bertahun-tahun bekerja dan batasnya tidak pernah tersentuh barangkali sudah lulus ujian. Yang perlu diganti tinggal namanya.') },
      { id: 'lapis', title: 'Tambalan di atas tambalan', body:
        p('Jawaban nomor tiga sering membuka lapisan. Aplikasi penjadwalan bus antarkota, misalnya, pernah menampilkan kursi ganda. Seseorang menambahkan jeda dua detik sebelum menyimpan. Jeda itu membuat halaman terasa lambat, jadi orang lain menambahkan tampilan “sedang memproses”. Tampilan itu kadang macet, maka lahirlah tombol “muat ulang”.') +
        fig('Empat lapis dari satu masalah', 'Tiga lapis teratas hanya melayani lapis di bawahnya.',
          row(node('Kursi ganda', 'dua orang memesan bersamaan', true), arr(), node('Jeda 2 detik'), arr(), node('Layar tunggu'), arr(), node('Tombol muat ulang'))) +
        p('Kalau kamu menemukan rangkaian seperti ini, perhatikan bahwa membereskan lapis pertama akan menghapus tiga lainnya sekaligus. Hitungan untung ruginya berubah. Pekerjaan yang terlihat mahal untuk satu baris menjadi murah untuk empat.') },
      { id: 'harga', title: 'Hitung sewanya', body:
        p('Tambalan tua jarang meledak. Ia lebih sering menagih sedikit demi sedikit. Coba taksir untuk tambalan yang kamu pilih: berapa kali dalam setahun terakhir seseorang bertanya tentangnya, menghindarinya, atau menunda pekerjaan karenanya?',
          'Misalkan setiap orang baru di tim menghabiskan satu jam untuk memahami jeda dua detik tadi, dan setiap perubahan di halaman pemesanan memakan setengah jam lebih lama. Angkanya hanya contoh, tetapi setelah dijumlahkan setahun kamu bisa membandingkannya dengan ongkos perbaikan. Kadang hasilnya mengejutkan. Kadang pula sewanya memang murah, dan kamu boleh meneruskannya dengan tenang.') },
      { id: 'cermin', title: 'Tentang dirimu, sebentar', body:
        p('Tambalan tertua juga bercerita tentang kebiasaan. Kalau kamu yang menulisnya, apakah waktu itu kamu sungguh berniat kembali? Kebanyakan dari kita berniat. Niat itu kalah oleh hal yang lebih berisik, dan itu bukan cacat watak.',
          'Tanyakan apa yang dulu bisa menolongmu kembali. Tiket yang terbuka? Tanggal di kalender? Orang lain yang tahu? Jawabannya memberi tahu apa yang perlu kamu pasang pada tambalan berikutnya, dan tidak perlu sama dengan yang dipakai orang lain.') },
      { id: 'langkah', title: 'Satu langkah, pilih yang paling ringan', body:
        ul(b('Kalau masalahnya sudah tidak ada:') + ' hapus tambalannya di komputermu, jalankan tes, dan lihat apakah ada yang berubah.',
          b('Kalau masih menahan sesuatu:') + ' tulis apa yang ditahan, kapan gagalnya, dan siapa yang tahu.',
          b('Kalau ternyata sudah cukup:') + ' hapus kata “sementara” dan jelaskan alasannya dalam satu kalimat.') +
        p('Ketiganya bisa selesai dalam setengah jam, dan tidak satu pun menuntutmu membongkar kode lama hari ini.',
          'Kamu boleh juga merayakannya. Sebutkan umurnya kepada tim, dengan nada seperti mengumumkan ulang tahun. “Tambalan kursi ganda kita genap empat tahun.” Orang akan tertawa, lalu biasanya ada satu yang bertanya, “Sebenarnya itu apa, sih?” Kamu akan menjelaskan, seseorang akan mengernyit, dan dari sanalah umurnya mulai bisa dihitung mundur.') },
    ],
  },
];
