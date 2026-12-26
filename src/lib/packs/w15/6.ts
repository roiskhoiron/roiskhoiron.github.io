import { p, ul, ol, b, quote, pre, table, vs, checks, story, chat, fig, node, arr, row, anatomy, dots, screens } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w15-31-keluhan-menjadi-langkah-berulang',
    title: 'Mengubah Keluhan Menjadi Langkah yang Bisa Diulang',
    excerpt: 'Keadaan awal, langkah, yang terjadi, yang seharusnya. Empat baris yang membuat siapa pun di tim bisa memunculkan bug tanpa perlu mengenal pelapornya.',
    tags: ['Laporan bug', 'Debugging'],
    lead: '“Pesanan meja sembilan dobel lagi.” Kamu sudah menelepon kasir rumah makan itu dan paham ceritanya. Sekarang tinggal satu pekerjaan: membuat orang lain ikut paham tanpa harus menelepon juga.',
    sections: [
      { id: 'jarak', title: 'Paham belum berarti bisa dikerjakan', body:
        p('Setelah percakapan yang baik, kamu merasa memegang bug-nya. Kamu tahu suasana dapurnya, tahu tablet mana yang dipakai, dan tahu bahwa malam itu ramai. Lalu kamu menulis tiket berjudul “Pesanan dobel di rumah makan”, dan rekan yang mengambilnya besok pagi kembali ke titik nol.',
          'Keterangan yang kamu punya masih berbentuk cerita. Cerita enak didengar, tetapi sulit diulang, karena bagian penting dan bagian latar bercampur. Rekanmu membutuhkan resep: apa yang disiapkan, apa yang dilakukan, dan apa yang akan terlihat.') },
      { id: 'empat', title: 'Empat baris dan tugas masing-masing', body:
        p('Terjemahkan ceritanya ke dalam empat baris. Untuk kejadian meja sembilan, hasilnya seperti ini:') +
        anatomy('Meja sembilan dalam empat baris', 'Setiap baris menjawab pertanyaan yang berbeda dari orang yang akan mengulangnya.',
          ['Meja 9 punya pesanan terbuka: 2 nasi goreng, belum dikirim ke dapur.', 'Keadaan awal. Apa yang harus sudah ada sebelum tombol pertama ditekan?'],
          ['Tekan Kirim ke Dapur, matikan Wi-Fi sebelum muncul centang, nyalakan lagi, tekan Kirim sekali lagi.', 'Langkah. Apa yang dilakukan, dan dalam urutan apa?'],
          ['Dapur menerima 4 nasi goreng.', 'Yang terjadi. Apa yang terlihat, tanpa penafsiran?'],
          ['Dapur menerima 2 nasi goreng.', 'Yang seharusnya. Apa ukuran bahwa ini sudah beres?']) +
        p('Rasa kesal kasir, malam yang ramai, dan pelanggan yang menolak membayar tidak ikut masuk. Semuanya penting untuk menentukan seberapa cepat kamu bergerak, tetapi tidak dibutuhkan untuk memunculkan bug.') },
      { id: 'tersisa', title: 'Dari cerita ke resep', body:
        p('Percobaan pertama jarang langsung berhasil. Kamu mengikuti langkahnya, dan pesanan masuk dengan rapi, hanya dua. Itu kabar yang berguna: ada syarat yang belum tertulis. Kembalilah ke cerita dan cari hal yang tadi kamu anggap latar.') +
        story('Mencari syarat yang belum tertulis', 'Contoh urutan percobaan. Setiap kegagalan mengulang menunjuk satu keterangan yang kurang.',
          { at: 'Coba 1', title: 'Kirim seperti biasa', text: 'Masuk dua. Bug tidak muncul.' },
          { at: 'Coba 2', title: 'Kirim dua kali cepat', text: 'Masuk dua. Tombolnya sudah dikunci dengan benar.' },
          { at: 'Coba 3', title: 'Kirim saat Wi-Fi putus', text: 'Layar menampilkan gagal, lalu dikirim lagi. Masuk empat.', tag: 'ini dia', mood: 'up' },
          { at: 'Coba 4', title: 'Ulangi dari awal', text: 'Masuk empat lagi. Resepnya bisa dipercaya.', mood: 'up' }) +
        p('Percobaan keempat sering dilewati karena kamu sudah girang. Padahal bug yang muncul sekali bisa saja kebetulan. Kalau ia muncul berkali-kali dari resep yang sama, barulah kamu punya alat ukur untuk menilai perbaikanmu nanti.') },
      { id: 'pangkas', title: 'Pangkas sampai yang perlu saja', body:
        p('Setelah bug bisa dimunculkan, kurangi langkahnya satu per satu. Apakah harus nasi goreng? Apakah harus meja sembilan? Apakah harus dua porsi? Kalau bugnya tetap muncul tanpa sebuah syarat, coret syarat itu.',
          'Resep yang pendek lebih murah diulang, dan pencoretan itu sendiri mempersempit pencarian. Begitu kamu tahu bahwa menu dan nomor meja tidak berpengaruh, sedangkan putusnya jaringan berpengaruh, kamu sudah tahu bagian kode mana yang layak dibuka lebih dulu.') },
      { id: 'uji', title: 'Serahkan kepada orang yang tidak tahu ceritanya', body:
        p('Ujian terakhirnya sederhana. Berikan empat baris itu kepada satu rekan, lalu diam. Kalau ia bertanya “maksudnya gimana?”, ada langkah yang masih tersimpan di kepalamu. Tambahkan ke tulisan, jangan dijelaskan dengan mulut, karena penjelasan lisan tidak ikut tersimpan di tiket.',
          'Resep yang lolos ujian ini punya umur panjang. Ia bisa menjadi langkah pemeriksaan setelah perbaikan, bahan uji otomatis, dan catatan bila keluhan serupa muncul beberapa bulan lagi.',
          'Simpan juga nama rumah makan dan jam kejadian di bagian terpisah pada tiket. Resepnya tidak memerlukan itu, tetapi kamu akan membutuhkannya untuk mengabari kasir bahwa pesanan dobelnya sudah selesai diurus. Bagi kasir itu, laporannya baru benar-benar tuntas ketika kabarmu sampai, jauh setelah tiketnya kamu tutup.') },
      { id: 'batas', title: 'Tidak semua keluhan layak dijadikan resep', body:
        p('Kalau semua kasir di semua cabang tidak bisa mengirim pesanan, jangan menghabiskan pagi untuk menulis empat baris yang indah. Pulihkan dulu layanannya. Catatannya bisa disusun setelah dapur kembali menyala.',
          'Ada juga bug yang hanya muncul sesekali dan menolak diulang. Untuk yang seperti itu, tulis baris yang kamu tahu dan beri tanda jelas pada yang belum, misalnya “langkah: belum bisa diulang, sudah terjadi tiga kali, selalu pada jam ramai”. Kemudian tambahkan catatan di aplikasi supaya kejadian berikutnya meninggalkan jejak yang lebih lengkap. ' + b('Jujur bahwa sebuah baris masih kosong') + ' lebih menolong daripada mengisinya dengan dugaan.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w15-32-dua-layar-berdampingan',
    title: 'Dua Layar Berdampingan, Satu yang Tidak Ikut Berubah',
    excerpt: 'Kamu menutup data di perangkat kiri, sedangkan perangkat kanan tetap menawarkannya. Kenali momen data basi ini dan isi sepuluh menit pertamanya.',
    tags: ['Debugging', 'Data'],
    lead: 'Dua ponsel di atas meja, keduanya membuka kursi 12A dengan tulisan Tersedia. Kamu memesan kursi itu di ponsel kiri. Ponsel kanan diam saja, seolah dunia belum berubah.',
    sections: [
      { id: 'momen', title: 'Sesaat sebelum tombol kedua ditekan', body:
        p('Keluhan dari agen travel itu cuma berbunyi “kursinya error terus”. Setelah bertanya sana-sini, kamu curiga ada dua orang yang memegang data yang sama. Maka kamu meminjam ponsel rekan, membuka jadwal yang sama, dan menaruhnya di samping ponselmu.',
          'Ada rasa tegang yang aneh sebelum menekan tombol di layar kanan. Kalau dugaanmu benar, sebentar lagi kamu melihat dengan mata sendiri apa yang selama ini dialami agen tersebut. Kalau salah, kamu kembali ke awal. Apa pun hasilnya, kamu sudah berhenti menebak.') +
        screens('Kursi 12A pada saat yang sama', 'Kedua layar jujur tentang apa yang terakhir mereka ketahui. Hanya satu yang masih benar.',
          { name: 'Ponsel kiri', state: 'ok', text: '12A: Dipesan' },
          { name: 'Ponsel kanan', state: 'ok', text: '12A: Tersedia', button: 'Pesan' },
          { name: 'Setelah ditekan', state: 'error', text: 'Error' }) },
      { id: 'terjadi', title: 'Yang sebenarnya terjadi', body:
        p('Layar menampilkan salinan. Ketika daftar kursi dibuka, aplikasi mengambil keadaan pada detik itu, lalu menampilkannya sampai ada yang meminta salinan baru. Selama jeda tersebut, dunia terus berjalan. Orang lain memesan, membatalkan, atau mengubah jadwal.',
          'Server yang menolak pemesanan kedua sedang menjalankan tugasnya dengan baik. Satu kursi memang tidak boleh dijual dua kali. Kekurangannya ada di dua tempat lain: salinan yang tidak pernah diperbarui, dan penolakan yang tidak dijelaskan kepada orang yang menekan tombol.',
          'Pemisahan ini penting. Kalau kamu menyimpulkan bahwa servernya bermasalah, kamu bisa tergoda melonggarkan penolakannya. Keluhannya memang akan berhenti, dan sebagai gantinya ada dua penumpang untuk satu kursi.',
          'Dua orang juga tidak selalu berarti dua karyawan. Satu agen bisa membuka jadwal di komputer kantor dan di ponselnya sekaligus, lalu memesan dari yang satu dan melanjutkan di yang lain. Karena itu, tanyakan jumlah layarnya, jangan hanya jumlah orangnya.') },
      { id: 'tanda', title: 'Tanda bahwa kamu berhadapan dengan data basi', body:
        ul('Masalahnya hilang setelah halaman dimuat ulang, jadi pelapor berkata “sekarang sudah bisa”.',
          'Lebih sering terjadi pada jam ramai, ketika banyak orang menyentuh data yang sama.',
          'Pelapor membuka halaman itu sejak lama, misalnya sebelum makan siang.',
          'Kamu tidak bisa mengulangnya sendirian, sebab kamu hanya memakai satu perangkat.') +
        p('Tanda terakhir paling sering membuat kasus semacam ini ditutup dengan catatan “tidak bisa diulang”. Yang kurang sebenarnya hanya ponsel kedua.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Susun percobaannya dengan rapi. Kamu akan ingin mengulanginya setelah perbaikan selesai.') +
        ol(b('Samakan titik mulai.') + ' Muat ulang kedua perangkat, pastikan keduanya menampilkan 12A sebagai Tersedia. Pakai dua akun berbeda, seperti di lapangan.',
          b('Ubah di satu sisi saja.') + ' Pesan kursinya di kiri. Jangan sentuh yang kanan, termasuk menggulir atau berpindah halaman.',
          b('Amati sebentar.') + ' Tunggu sekitar satu menit. Kalau layar kanan akhirnya berubah sendiri, catat berapa lama jedanya.',
          b('Tekan, lalu salin hasilnya.') + ' Tulis kalimat yang muncul apa adanya, dan cari jawaban server untuk permintaan itu.',
          b('Ulangi satu kali.') + ' Dengan kursi lain, untuk memastikan hasilnya sama.') +
        p('Minta rekanmu yang menekan tombol di layar kanan. Ekspresinya saat membaca pesan yang muncul akan memberitahumu apakah pesan itu cukup jelas.') },
      { id: 'pilihan', title: 'Pilihan perbaikan, dari yang ringan', body:
        table(['Pilihan', 'Yang dirasakan agen', 'Ongkosnya'],
          ['Jelaskan penolakan', '“12A baru saja dipesan”, daftar dimuat ulang', 'Kecil'],
          ['Muat ulang saat kembali ke halaman', 'Lebih jarang melihat data lama', 'Kecil'],
          ['Perbarui berkala', 'Kursi berubah sendiri dalam beberapa detik', 'Beban server bertambah'],
          ['Kirim perubahan seketika', 'Hampir selalu terbaru', 'Sambungan harus dijaga']) +
        p('Mulailah dari baris pertama, apa pun pilihan lainnya. Secepat apa pun layar diperbarui, selalu mungkin dua orang menekan tombol pada saat yang hampir bersamaan. Penolakan yang ramah tetap dibutuhkan, dan pemeriksaan di server tidak boleh dihapus.') },
      { id: 'kecuali', title: 'Kalau layar kanan ternyata baik-baik saja', body:
        p('Mungkin saja percobaanmu gagal memunculkan masalah. Simpan catatannya sebagai kemungkinan yang sudah dicoret, lengkap dengan perangkat dan akun yang dipakai. Lalu tanyakan kepada agen apakah ada orang ketiga, atau proses otomatis, yang ikut mengubah kursi. Dua layar adalah awal yang murah, dan kadang ceritanya memang punya pemeran tambahan.',
          'Dan kalau percobaanmu berhasil, ajak satu rekan lagi melihatnya sebelum kamu merapikan meja. Tiga menit menonton dua layar yang tidak sepakat biasanya lebih mudah dipahami daripada satu halaman penjelasan. Rekam layarnya sekalian, lalu lampirkan ke tiket. Orang yang memperbaikinya nanti bisa melihat urutannya tanpa harus mencari ponsel kedua.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w15-33-keadaan-awal-yang-terlupa',
    title: 'Keadaan Awal, Baris yang Paling Sering Terlupa',
    excerpt: 'Langkah yang sama pada data berbeda bisa memberi hasil berbeda. Pahami kenapa keadaan awal sering jadi kunci bug, dan seberapa rinci menuliskannya.',
    tags: ['Debugging', 'Laporan bug'],
    lead: '“Sudah kuikuti persis, di tempatku jalan.” Kalimat itu bisa diucapkan dengan jujur oleh dua orang yang menekan tombol sama, dalam urutan sama, dan mendapat hasil yang bertolak belakang.',
    sections: [
      { id: 'prinsip', title: 'Hasil datang dari dua bahan', body:
        p('Hasil sebuah tombol ditentukan oleh langkah dan oleh keadaan saat langkah itu dimulai. Kita cepat mencatat langkahnya karena langkah berupa tindakan: menekan, mengetik, menggeser. Keadaan awal tidak dilakukan siapa pun. Ia sudah ada di sana ketika cerita dimulai, jadi mudah dianggap tidak perlu disebut.',
          'Ambil aplikasi keanggotaan pusat kebugaran. Langkahnya “tekan Perpanjang, pilih satu bulan”. Untuk anggota yang masih aktif, tanggal akhirnya maju sebulan. Untuk anggota yang kedaluwarsa tiga minggu lalu, aplikasi yang sama mungkin menghitung dari tanggal lama, sehingga ia membayar satu bulan dan hanya mendapat sekitar seminggu.') +
        fig('Langkah sama, hasil berbeda', 'Kotak yang disorot tidak akan muncul di laporan kalau hanya langkahnya yang ditulis.',
          row(node('Masih aktif', 'berakhir besok'), arr('perpanjang'), node('Benar', 'bertambah sebulan')),
          row(node('Kedaluwarsa', 'sejak tiga minggu lalu', true), arr('perpanjang'), node('Keliru', 'tersisa sekitar seminggu'))) },
      { id: 'terlupa', title: 'Kenapa baris ini yang hilang', body:
        p('Pelapor tidak menyebutnya karena baginya itu keadaan biasa. Penerima tidak menanyakannya karena mengira keadaannya sama seperti di mejanya. Dua anggapan diam ini bertemu, lalu lahirlah percakapan panjang tentang siapa yang salah menekan.',
          'Programmer punya kebutaan tambahan. Data uji di laptop biasanya bersih, baru dibuat, dan selalu masuk akal. Anggota uji tidak pernah menunggak, tidak pernah ganti paket di tengah bulan, dan tidak pernah didaftarkan dua kali oleh resepsionis yang berbeda. Kamu menguji langkah yang benar di atas keadaan yang terlalu sehat.',
          'Karena itu, kalimat “di tempatku jalan” sebaiknya dibaca sebagai petunjuk. Artinya ada perbedaan di antara dua tempat, dan perbedaan tersebut bisa dicari. Tuliskan kedua keadaan itu berdampingan, lalu coret yang sama. Yang tersisa adalah daftar tersangka yang pendek.') },
      { id: 'lapis', title: 'Lapisan yang menyusun keadaan awal', body:
        p('“Keadaan” terdengar kabur sampai kamu membaginya. Kira-kira ada lima lapis, dan pengaruhnya terhadap sebuah bug tidak merata.') +
        dots('Seberapa sering layak ditulis', 'Gambaran untuk membantu memilih, tanpa pengukuran. Aplikasimu bisa punya urutan lain.',
          ['Data yang disentuh', 5, 'Status, tanggal, jumlah, riwayat perubahan.'],
          ['Akun dan perannya', 4, 'Resepsionis, manajer, atau anggota?'],
          ['Isi layar sebelum mulai', 3, 'Baru dibuka, atau sudah terbuka sejak pagi?'],
          ['Perangkat dan versi', 3, 'Penting saat hanya sebagian orang yang kena.'],
          ['Waktu dan jaringan', 2, 'Pergantian hari, akhir bulan, sinyal putus.']) +
        p('Kamu tidak perlu mengisi kelimanya setiap kali. Lapisan pertama hampir selalu layak ditulis. Sisanya dipilih dengan bertanya: apa yang membedakan orang yang kena dari orang yang tidak kena?') },
      { id: 'domain-lain', title: 'Prinsip yang sama di dapur', body:
        p('Resep kue menuliskan “telur suhu ruang” dan “panaskan oven lebih dulu” sebelum langkah mengaduk. Orang yang melewatkannya bisa mengikuti semua langkah dengan teliti dan tetap mendapat adonan yang pecah atau kue yang bantat. Ketika ia berkata “resepnya salah”, penulis resep akan menjawab “di dapurku jadi”. Keduanya benar, dan perbedaannya ada di atas meja sebelum tepung dibuka.',
          'Penulis resep yang berpengalaman belajar memindahkan hal yang baginya wajar ke dalam tulisan. Kamu melakukan hal yang sama setiap kali menulis baris keadaan awal.') },
      { id: 'batas', title: 'Kapan berhenti merinci', body:
        p('Keadaan awal bisa ditulis tanpa akhir. Jenis tablet, cuaca, urutan pendaftaran anggota. Tiket seperti itu melelahkan dibaca, dan kunci sebenarnya malah tenggelam.',
          'Patokannya: tulis keadaan yang kalau diubah, hasilnya ikut berubah. Kalau kamu belum tahu mana yang berpengaruh, uji satu per satu. Ganti tanggal kedaluwarsanya, biarkan yang lain. Kalau bugnya hilang, kamu menemukan lapisan yang penting. Kalau tidak, coret.',
          'Sebagian keadaan memang tidak bisa dibuat ulang, misalnya antrean pesan pada malam tertentu. Tulislah sebagai pengamatan beserta jamnya, supaya orang berikutnya tidak mengira kamu sudah memastikannya. Hati-hati juga dengan data asli: pakai data contoh yang bentuknya serupa, tanpa nama atau nomor telepon anggota sungguhan.') },
      { id: 'pakai', title: 'Kalimat pembuka yang membantu', body:
        p('Mulai baris pertama laporanmu dengan “Sudah ada…”. Misalnya: “Sudah ada anggota dengan paket bulanan yang berakhir tiga minggu lalu, dibuka dari akun resepsionis.” Dua kata itu memaksamu melihat ke meja sebelum melihat ke tombol, dan di sanalah separuh jawabannya biasanya sudah menunggu.',
          'Kalau kalimat “Sudah ada…” terasa sulit dilengkapi, itu juga kabar. Berarti kamu belum tahu seperti apa data pelapornya, dan pertanyaanmu berikutnya sudah jelas: minta ia membacakan apa yang tertulis di layar sebelum menekan tombol pertama.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w15-34-setiap-laporan-harus-diwawancarai',
    title: 'Mitos: Jangan Mulai Bekerja Sebelum Laporannya Lengkap',
    excerpt: 'Bertanya itu berguna saat ceritanya belum jelas. Saat semua orang tidak bisa membayar atau penyebabnya sudah terlihat, wawancara hanya menunda pertolongan.',
    tags: ['Prioritas', 'Insiden'],
    lead: 'Kantin sekolah sedang jam istirahat, dan kartu makan siswa ditolak di semua kasir. Di grup, kamu menulis: “Bisa dijelaskan langkah-langkahnya, Bu?” Ada tiga ratus anak yang lapar di belakang jawaban itu.',
    sections: [
      { id: 'masuk-akal', title: 'Dari mana keyakinan ini datang', body:
        p('Begitu kamu merasakan manfaat bertanya dengan baik, ada dorongan untuk melakukannya setiap saat. Laporan kabur pernah menghabiskan harimu, jadi sekarang kamu ingin semuanya terang sebelum menyentuh kode. Itu pelajaran yang benar, hanya saja diterapkan terlalu luas.',
          'Ada pula rasa aman yang menyertainya. Selama masih menunggu keterangan, bola ada di tangan orang lain. Kamu terlihat teliti, dan belum bisa salah. Di beberapa tim, status “menunggu info pelapor” menjadi tempat parkir yang nyaman untuk tiket yang sulit.',
          'Padahal keterangan tidak hanya datang dari pelapor. Catatan server, daftar perubahan terakhir, dan percobaanmu sendiri bisa menjawab banyak hal tanpa mengganggu siapa pun. Buka ketiganya lebih dulu, lalu lihat apa yang masih gelap.') },
      { id: 'harga', title: 'Yang dibayar oleh orang lain', body:
        p('Setiap pertanyaan memindahkan pekerjaan ke pelapor. Petugas kantin harus berhenti melayani, mengingat, mengetik, lalu menunggu balasanmu. Kalau keterangannya mengubah tindakanmu, pertukaran itu sepadan. Kalau tidak, kamu baru saja menghabiskan menit yang paling ia butuhkan.') +
        vs('Jam istirahat yang sama', 'Bertanya dulu', 'Memulihkan dulu',
          ['“Versi aplikasinya berapa?”', '“Sudah saya lihat. Sementara, catat nama dan jumlahnya di kertas.”'],
          ['Menunggu tangkapan layar', 'Memeriksa apa yang berubah pagi ini'],
          ['Mencari sebab sampai pasti', 'Mengembalikan ke versi yang kemarin berjalan'],
          ['Antrean mengular', 'Antrean bergerak, sebab dicari sesudahnya']) +
        p('Kerugian kedua lebih lambat terasa. Orang yang selalu ditanyai panjang untuk masalah yang sudah jelas akan menyimpulkan bahwa melapor itu merepotkan. Lain kali ia diam, dan kamu mendengar kabarnya dari orang yang jauh lebih marah.',
          'Bagi tugas juga membantu bila kamu tidak sendirian. Satu orang memulihkan layanan, satu orang menerima kabar dan membalas grup. Dengan begitu keterangan tetap terkumpul, sementara tangan yang memperbaiki tidak perlu berhenti untuk mengetik.') },
      { id: 'pilah', title: 'Tiga jenis laporan, tiga langkah pertama', body:
        p('Keyakinan yang lebih berguna: ' + b('tanyakan sebanyak yang mengubah langkahmu berikutnya, lalu berhenti') + '. Untuk itu, pilah dulu laporannya.') +
        table(['Keadaan laporan', 'Langkah pertama', 'Yang ditanyakan'],
          ['Banyak orang berhenti bekerja', 'Pulihkan layanan', '“Kantin lain juga kena?”'],
          ['Penyebab sudah tampak di catatan', 'Perbaiki dan kabari', 'Tidak ada'],
          ['Satu orang, ceritanya kabur', 'Ajak bicara', 'Mau apa, muncul apa, apa yang beda'],
          ['Usulan atau keluhan rasa', 'Terima dan catat', '“Kapan terakhir terasa mengganggu?”']) +
        p('Baris pertama masih menyisakan satu pertanyaan, dan itu disengaja. Luas masalahnya menentukan tindakanmu. Kartu yang ditolak di satu kasir mungkin urusan alat pembaca. Kartu yang ditolak di semua kasir berarti ada yang rusak di pusat. Pertanyaan semacam ini bisa dijawab dengan satu kata sambil tetap melayani antrean.',
          'Baris kedua sering disepelekan. Kalau catatan server menunjukkan bahwa sertifikat koneksi ke bank kedaluwarsa pukul sembilan, kamu tidak memerlukan cerita siapa pun. Ucapkan terima kasih, perbaiki, dan beri tahu saat selesai.') },
      { id: 'benar', title: 'Saat laporan memang perlu lengkap dulu', body:
        p('Ada keadaan ketika menahan diri adalah pilihan yang tepat. Kalau tindakanmu tidak bisa dibatalkan, seperti menghapus data ganda atau mengembalikan saldo ke ratusan akun, pastikan ceritanya lengkap sebelum bergerak. Perbaikan yang salah di sana melahirkan masalah kedua yang lebih rumit.',
          'Hal yang sama berlaku ketika dugaan penyebabnya ada dua dan perbaikannya saling bertentangan, atau ketika ada kecurigaan pembobolan. Dalam kasus terakhir, simpan catatan sistem sebelum mengubah apa pun, karena bukti mudah tertimpa.',
          'Jadi, ukurannya terletak pada harga jika kamu keliru. Tindakan yang mudah dibatalkan boleh diambil dengan keterangan seadanya. Tindakan yang sulit dibatalkan layak menunggu beberapa pertanyaan.') },
      { id: 'sesudah', title: 'Bertanya sesudah api padam', body:
        p('Memulihkan dulu tidak berarti melupakan ceritanya. Setelah jam istirahat lewat dan kasir bisa duduk, hubungi satu orang yang mengalaminya. Ingatannya masih segar, dan ia tidak lagi diburu.',
          'Kamu mungkin mendengar sesuatu yang tidak ada di catatan mana pun: kartunya sebenarnya sudah lambat sejak dua hari lalu, dan semua orang mengira itu biasa. Keterangan itu tidak akan mempercepat pemulihan tadi, tetapi bisa mencegah yang berikutnya.',
          'Sebelum mengetik pertanyaan pada laporan yang akan datang, coba tahan sebentar dan lengkapi kalimat ini: “Kalau jawabannya A, aku akan ___. Kalau B, aku akan ___.” Kalau kedua titik-titik itu berisi hal yang sama, simpan pertanyaannya dan mulailah bekerja.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w15-35-templat-empat-baris',
    title: 'Templat Empat Baris, Diuji Sampai Rekanmu Tidak Bertanya',
    excerpt: 'Salin templatnya, isi dengan kasus kupon toko roti, lalu serahkan kepada rekan. Lihat bagaimana setiap tempat ia berhenti memperbaiki satu baris.',
    tags: ['Laporan bug', 'Praktik'],
    lead: 'Tiket pertama biasanya terasa jelas bagi penulisnya. Kita akan menulis satu, membiarkan orang lain tersandung di dalamnya, lalu memperbaiki persis di tempat ia tersandung.',
    sections: [
      { id: 'templat', title: 'Templat untuk disalin', body:
        pre('Keadaan awal   : [data, akun, perangkat]\nLangkah        : 1. [satu tindakan]\n                 2. [satu tindakan]\nYang terjadi   : [salin tulisan di layar]\nYang seharusnya: [satu kalimat]') +
        p('Bahan latihan kita adalah keluhan dari toko roti yang menerima pesanan lewat situs: “Kuponnya nggak motong.” Kamu sudah bertanya kepada pelanggannya dan tahu garis besarnya. Ia memakai kupon ulang tahun, dan totalnya tetap penuh.') },
      { id: 'versi-satu', title: 'Versi pertama, ditulis dari kepala', body:
        quote('Keadaan awal: pelanggan punya kupon.',
          'Langkah: pakai kupon saat bayar.',
          'Yang terjadi: kupon tidak berfungsi.',
          'Yang seharusnya: kupon berfungsi.') +
        p('Keempat barisnya terisi, dan hampir tidak ada yang bisa dikerjakan. Baris ketiga dan keempat hanya mengulang keluhannya. Baris kedua memadatkan beberapa tindakan menjadi satu. Kalau kamu yang menulisnya, semua itu tidak terasa, karena kepalamu mengisi sisanya secara otomatis.',
          'Jangan buang versi ini. Letakkan di samping versi berikutnya supaya kamu bisa melihat bagian mana yang kamu anggap sudah jelas. Bagian itulah yang paling sering bolong di tiket-tiketmu yang lain.') },
      { id: 'uji', title: 'Serahkan, lalu catat tempat ia berhenti', body:
        p('Minta seorang rekan memunculkan bugnya hanya dengan tulisan itu. Duduklah di dekatnya tanpa membantu. Setiap pertanyaan yang keluar dari mulutnya kamu catat, dan kamu tahan jawabannya.') +
        chat('Empat kali berhenti', 'Contoh percakapan. Setiap pertanyaan rekan menunjuk satu baris yang masih bolong.',
          { who: 'Rekan', text: 'Kupon yang mana? Ada tiga jenis.' },
          { who: 'Rekan', text: 'Keranjangnya isi apa?' },
          { who: 'Rekan', text: 'Kuponnya diketik atau dipilih dari daftar?' },
          { who: 'Rekan', text: 'Tidak berfungsi itu ada pesannya, atau totalnya saja yang tetap?' },
          { who: 'Kamu', text: 'Kucatat semua. Sebentar, kutulis ulang.', me: true }) +
        p('Godaan terbesar di sini adalah menjawab langsung. Kalau kamu menjawab, rekanmu lancar dan tulisanmu tetap bolong. Orang berikutnya akan bertanya hal yang sama.') },
      { id: 'versi-dua', title: 'Versi kedua, bolongnya ditambal', body:
        table(['Baris', 'Setelah diperbaiki'],
          ['Keadaan awal', 'Akun pelanggan dengan kupon ulang tahun 20% yang masih berlaku. Keranjang: 1 roti tawar Rp20.000 dan 1 kue ulang tahun Rp150.000 yang sedang diskon.'],
          ['Langkah', '1. Buka keranjang. 2. Tekan Pilih Kupon. 3. Pilih “Ulang tahun 20%”. 4. Tekan Pakai.'],
          ['Yang terjadi', 'Muncul “Kupon dipasang”. Total tetap Rp170.000. Tidak ada pesan lain.'],
          ['Yang seharusnya', 'Total turun, atau muncul alasan kenapa kupon tidak berlaku untuk barang diskon.']) +
        p('Angka-angkanya contoh. Yang patut dilihat adalah kata “sedang diskon”. Keterangan itu muncul hanya karena rekanmu bertanya isi keranjang. Mungkin saja di situlah kuncinya: kupon tidak berlaku bila ada barang diskon, dan layar lupa memberitahukannya.',
          'Baris terakhir memuat dua kemungkinan. Itu boleh, asalkan ditulis terang-terangan. Aturan kuponnya milik toko, jadi tandai bahwa pemilik toko perlu memilih. Programmer yang menebak sendiri di titik ini bisa memperbaiki hal yang sebenarnya tidak rusak.') },
      { id: 'kebiasaan', title: 'Aturan kecil saat mengisi', body:
        ul(b('Satu nomor, satu tindakan.') + ' Kalau ada kata “lalu” di dalam satu langkah, pecah menjadi dua.',
          b('Salin tulisan layar di dalam tanda kutip.') + ' “Kupon dipasang” dan “kuponnya berhasil” mengarah ke baris kode yang berbeda saat dicari.',
          b('Hindari kata sifat.') + ' “Lambat”, “aneh”, dan “rusak” diganti dengan apa yang terlihat: “masih berputar setelah satu menit”.',
          b('Pisahkan dugaan.') + ' Kalau punya, letakkan di baris kelima bertuliskan “Dugaan”, supaya tidak tercampur dengan pengamatan.') +
        checks('Tiket siap diserahkan kalau…',
          'Orang lain bisa menyiapkan data awalnya sendiri.',
          'Setiap langkah berisi satu tindakan.',
          'Tulisan di layar disalin apa adanya.',
          'Yang seharusnya bisa dinilai ya atau tidak.',
          'Satu rekan sudah mengulangnya tanpa bertanya.',
          'Tidak ada nama atau nomor pelanggan asli.') },
      { id: 'ukuran', title: 'Seberapa sering perlu diuji rekan', body:
        p('Meminta rekan menguji setiap tiket jelas berlebihan. Lakukan untuk beberapa tiket pertama sampai kamu mengenali baris mana yang biasa kamu lewatkan. Setiap orang punya baris langganannya sendiri. Ada yang selalu lupa menyebut akun, ada yang selalu menggabungkan langkah.',
          'Setelah tahu kelemahanmu, uji dengan rekan cukup untuk tiket yang rumit atau yang akan dikerjakan orang di luar tim. Untuk salah ketik di halaman depan, satu kalimat dan satu gambar sudah lebih dari memadai.',
          'Templat ini juga boleh berubah mengikuti pekerjaanmu. Tim yang mengurus situs toko mungkin butuh baris untuk peramban, sedangkan tim aplikasi kasir butuh baris untuk jenis printer. Tambahkan sebuah baris hanya setelah ketiadaannya beberapa kali membuat orang berhenti, supaya templatnya tetap pendek dan tetap diisi.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w15-36-pelapor-terbaik-di-sekitarmu',
    title: 'Siapa Pelapor Terbaikmu, dan Sudahkah Ia Tahu?',
    excerpt: 'Hampir selalu ada satu orang yang laporannya enak dikerjakan. Bedah kebiasaannya, bandingkan dengan laporanmu sendiri, lalu sampaikan terima kasih.',
    tags: ['Refleksi', 'Kerja tim'],
    lead: 'Coba ingat orang yang pesannya membuatmu lega. Begitu namanya muncul di layar, kamu tahu masalahnya nyata dan ceritanya bisa dipegang. Mungkin ia bidan, sopir, atau penjaga malam.',
    sections: [
      { id: 'orangnya', title: 'Pilih satu orang, buka satu pesannya', body:
        p('Jangan mengandalkan kesan umum. Cari satu laporan yang benar-benar pernah ia kirim dan baca pelan-pelan. Kamu akan melihat bahwa laporannya sering pendek saja. Yang membuatnya enak adalah apa yang ia pilih untuk disebut.') +
        quote('“Pagi. Tadi jam 6.10 saya catat suhu lemari vaksin 4 derajat, tersimpan. Jam 6.15 saya lihat lagi jadi 40. HP saya sama, belum saya ubah apa-apa. Saya foto layarnya ya.”') +
        p('Contoh ini mungkin ditulis petugas puskesmas yang tidak pernah belajar pemrograman. Ia tidak menyebut satu istilah teknis pun. Tetapi kamu sudah tahu keadaan awalnya, kejadiannya, jamnya, dan fakta bahwa ia sengaja tidak menyentuh apa-apa lagi. Itu kebiasaan orang yang sehari-hari mencatat hal penting.') },
      { id: 'bedah', title: 'Apa tepatnya yang ia lakukan?', body:
        p('Beri tanda pada kebiasaan yang kamu temukan di pesannya. Tujuannya mengubah “laporannya enak” menjadi sesuatu yang bisa ditiru.') +
        table(['Kebiasaan', 'Kenapa menolongmu'],
          ['Menyebut jam', 'Kamu bisa langsung mencari di catatan server'],
          ['Menulis yang terlihat, tanpa sebab', 'Tidak ada dugaan yang membelokkanmu'],
          ['Menyebut yang sudah dicoba', 'Kamu tidak mengulang pertanyaan dasar'],
          ['Menyebut dampaknya', 'Kamu tahu seberapa mendesak'],
          ['Memberi tahu cara dihubungi', 'Pertanyaan susulan cepat terjawab']) +
        p('Barangkali hanya dua yang tercentang. Itu pun sudah cukup membedakannya dari yang lain.',
          'Perhatikan pula apa yang tidak ada di sana. Tidak ada tuduhan, tidak ada huruf besar semua, dan tidak ada permintaan yang dititipkan di ujung pesan. Ketenangan itu ikut menolongmu, karena kamu bisa langsung membaca kejadiannya tanpa harus meredakan suasana lebih dulu.') },
      { id: 'sebab', title: 'Kenapa ia bisa begitu?', body:
        ul(b('Karena pekerjaannya melatih itu.') + ' Perawat, petugas keamanan, dan sopir terbiasa menulis serah terima. Kalau ini jawabanmu, kemampuan yang kamu cari mungkin sudah ada di tempat lain di organisasimu. Mintalah mereka memperlihatkan contoh catatannya.',
          b('Karena laporannya pernah dibalas.') + ' Orang mengulang hal yang terbukti berguna. Kalau ini jawabannya, periksa pelapor lain yang mungkin berhenti berusaha setelah pesannya tenggelam.',
          b('Karena kamu lebih sabar kepadanya.') + ' Jawaban ini tidak nyaman dan layak dipikirkan. Kadang seseorang menjadi pelapor yang baik karena sejak awal kita menanggapinya dengan baik.',
          b('Kamu tidak tahu.') + ' Bertanyalah kepadanya. “Kok laporannya selalu lengkap, Bu? Belajar dari mana?” adalah pembuka obrolan yang menyenangkan.') },
      { id: 'balik', title: 'Sekarang giliran laporanmu', body:
        p('Buka laporan terakhir yang kamu kirim kepada orang lain: tim server, penyedia layanan, atau pengurus gedung soal pendingin ruangan. Baca seolah kamu penerimanya.') +
        vs('Kalau pelapor terbaikmu yang menulis', 'Laporan yang umum kita kirim', 'Versi yang ia kirim',
          ['“AC mati.”', '“AC ruang rapat lantai 2 menyala, tapi anginnya tidak dingin sejak jam 9.”'],
          ['“API-nya error lagi.”', '“Data jadwal menjawab 500 sejak 10.05, tiga dari lima percobaan.”'],
          ['“Tolong dicek ya.”', '“Tidak mendesak, rapat kami pindah. Besok siang ruangannya dipakai lagi.”']) +
        p('Banyak orang yang bekerja dengan aplikasi setiap hari ternyata menulis laporan seperti kolom kiri ketika berada di wilayah yang asing. Kalau itu juga terjadi padamu, ingatlah saat menerima laporan pendek berikutnya. Kalau laporanmu sudah seperti kolom kanan, lihat apakah kamu menyebut dampaknya. Orang teknis sering lupa bagian itu.') },
      { id: 'langkah', title: 'Satu langkah: ucapkan dengan spesifik', body:
        p('Pertanyaan penutupnya ada di judul. Kemungkinan besar ia tidak tahu bahwa kamu terbantu, sebab laporan yang baik cepat selesai dan cepat dilupakan. Kirim satu pesan kepadanya, dan sebut kebiasaannya, jangan hanya pujiannya.') +
        quote('“Bu, laporan suhu lemari kemarin sangat membantu. Karena Ibu menulis jamnya dan tidak mengubah apa-apa lagi, penyebabnya ketemu sore itu juga: titik desimalnya hilang saat disimpan. Terima kasih.”') +
        p('Pujian yang spesifik memberi tahu kebiasaan mana yang layak diteruskan. “Makasih, mantap” menyenangkan, tetapi tidak mengajarkan apa-apa. Kalau ia berkenan, laporannya bisa dijadikan contoh bagi rekan-rekannya, dengan data pribadinya dihapus. Contoh dari teman sendiri lebih mudah diikuti daripada panduan dari kantor pusat.',
          'Jaga satu hal: jangan sampai ia menjadi satu-satunya jalur laporan. Orang yang rapi mudah dibebani titipan orang lain, sampai akhirnya ia lelah dan berhenti. Tirulah kebiasaannya bersama-sama, dan biarkan ia tetap mengerjakan tugasnya.',
          'Kalau setelah membaca ini kamu tidak menemukan satu nama pun, mulailah dari arah lain. Pilih satu orang yang laporannya biasa-biasa saja, balas dengan cepat, dan beri tahu bagian mana dari pesannya yang paling berguna. Pelapor yang baik sering tumbuh dari balasan pertama yang baik.') },
    ],
  },
];
