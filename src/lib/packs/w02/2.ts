import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, anatomy, quad, receipt, halve, range, screens, cycle, fig, row, node, arr } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w02-07-menyalahkan-server',
    title: 'Saat Tuduhan Pertama Jatuh ke Server',
    excerpt: 'Tampilan sudah diuji, jadi pasti server yang salah. Dugaan itu wajar, tetapi sering menutup penyelidikan terlalu cepat. Ini cara memeriksanya dulu.',
    tags: ['Debugging', 'Kerja tim'],
    lead: 'Server jarang bisa membela diri di grup percakapan. Mungkin itu sebabnya ia begitu sering menjadi terdakwa pertama setiap kali sebuah layar bermasalah.',
    sections: [
      { id: 'dugaan', title: 'Dugaan yang terdengar masuk akal', body:
        p('Kamu mengerjakan aplikasi koperasi simpan pinjam. Seorang anggota mengeluh tidak bisa mengajukan pinjaman: tombol Ajukan ditekan, tidak ada yang terjadi. Kamu mencoba di HP sendiri dan lancar. Tampilannya sudah beres menurutmu, jadi sisanya pasti ada di seberang.',
          'Pesan ke rekan backend pun terkirim: “Servernya mati ya?” Jawabannya datang bersama grafik. Server sehat sepanjang pagi. Lalu satu baris tambahan: “Pengajuan anggota itu masuk, kok. Tiga kali. Semuanya berhasil.”',
          'Dalam satu menit, ceritanya terbalik. Yang tadinya dicurigai tidak bekerja ternyata bekerja tiga kali. Yang tadinya dianggap beres, yaitu layar di tangan anggota, gagal menyampaikan kabar itu.') },
      { id: 'logika', title: 'Di mana logikanya meleset', body:
        p('Rangkaian pikirannya terlihat rapi: hanya ada dua tempat, yang satu sudah diuji, berarti kesalahannya di tempat kedua. Ada dua lubang di dalamnya.',
          b('Lubang pertama') + ' ada pada kata “sudah diuji”. Kamu menguji tampilan dalam keadaanmu sendiri. Anggota koperasi memakai versi, sinyal, dan akun yang lain. Yang terbukti hanya bahwa tampilannya bisa berhasil.',
          b('Lubang kedua') + ' ada pada jumlah tempatnya. Di antara layar dan server masih ada jaringan, sesi masuk, perantara seperti gerbang API, dan kode yang mengolah jawaban ketika pulang.') +
        fig('Tempat yang sering terlupa', 'Dua ujungnya selalu diingat. Bagian tengahnya yang kerap luput dari kecurigaan.',
          row(node('Layar', 'sudah diuji di satu HP'), arr(), node('Jaringan dan perantara', 'jarang diperiksa', true), arr(), node('Server', 'langsung dituduh'))) },
      { id: 'lega', title: 'Kenapa menuduh terasa melegakan', body:
        p('Begitu kesalahan dipindahkan ke tim lain, tugasmu berubah menjadi menunggu. Tidak ada kode yang harus dibuka dan tidak ada rasa bersalah yang harus ditanggung. Itu imbalan yang nyata, dan tubuhmu mengenalinya lebih cepat daripada pikiranmu.',
          'Biayanya datang belakangan. Rekanmu menghabiskan waktu membuktikan bahwa bagiannya sehat. Kamu berhenti mencari, padahal petunjuknya ada di tanganmu. Anggota koperasi masih menunggu, dan mungkin sedang menekan tombolnya untuk keempat kali.') +
        receipt('Struk dari satu tuduhan', 'Contoh rincian. Penyebab aslinya belum tersentuh sama sekali.', 'setengah hari, nol kemajuan',
          ['Rekan backend menyiapkan pembelaan', '1 jam'],
          ['Kamu menunggu balasan', '1 jam'],
          ['Diskusi soal siapa yang salah', '1 jam'],
          ['Anggota mengajukan ulang', 'data tambah kusut'],
          ['Suasana kerja sama', 'sulit dihitung']) },
      { id: 'bukti', title: 'Sebelum menunjuk, kumpulkan tiga bukti', body:
        ol(b('Apakah permintaannya benar-benar keluar dari HP?') + ' Di peramban, panel jaringan memperlihatkannya. Di aplikasi seluler, pakai pemeriksa jaringan di alat pengembang atau catatan aplikasi.',
          b('Kalau keluar, jawaban apa yang kembali?') + ' Status, isi, dan lama waktunya. Tidak ada jawaban sama sekali juga merupakan hasil.',
          b('Kalau tidak bisa melihat keduanya, apa kata catatan server?') + ' Minta pencarian untuk akun dan jam tertentu, atau cari sendiri kalau punya akses.') +
        p('Tiga bukti ini tidak membutuhkan keahlian backend. Hasilnya langsung menentukan arah:') +
        table(['Yang kamu temukan', 'Tempat mencari berikutnya'],
          ['Permintaan tidak pernah keluar', 'Kode tampilan, pemeriksaan isian, izin internet'],
          ['Keluar, dijawab 4xx', 'Data yang dikirim, sesi masuk, hak akses'],
          ['Keluar, dijawab 5xx', 'Server, kali ini dengan bukti'],
          ['Tercatat berhasil, layar diam', 'Jalan pulang dan cara jawaban ditampilkan'],
          ['Tidak ada catatan apa pun', 'Jaringan, alamat API, perantara']) +
        p('Jangan memperlakukan tabel ini sebagai hukum mutlak. Status 4xx kadang lahir dari aturan server yang keliru. Tabel hanya memberi tahu di mana langkah pertama paling mungkin berguna.') },
      { id: 'memang', title: 'Kadang server memang bersalah', body:
        p('Tentu ada hari ketika servernya sungguh bermasalah. Tandanya biasanya lebih lebar daripada satu orang: banyak pengguna melapor bersamaan, beberapa fitur gagal sekaligus, atau jawaban 5xx berderet di panel jaringan. Dalam keadaan itu, segera beri tahu tim yang bertanggung jawab. Mengumpulkan bukti dengan tenang selama satu jam ketika semua anggota terblokir juga kesalahan.',
          'Grafik server yang hijau pun perlu dibaca dengan hati-hati. Angka rata-rata bisa tampak sehat sementara satu jenis permintaan gagal terus. Karena itu pertanyaan tentang satu akun pada satu jam sering lebih berguna daripada pertanyaan apakah server sehat.') },
      { id: 'kebiasaan', title: 'Kalimat pengganti', body:
        p('Lain kali jarimu mulai mengetik “servernya mati ya”, ganti dengan apa yang sudah kamu lihat dan apa yang ingin kamu ketahui: “Aku lihat tombol Ajukan tidak memberi respons untuk satu anggota, sekitar 09.10. Dari sisi server, permintaannya sampai tidak?”',
          'Kalimat itu menyisakan ruang untuk ketiga kemungkinan, termasuk kemungkinan bahwa masalahnya ada di kodemu sendiri. Ruang itulah yang membuat penyebab sebenarnya bisa masuk ke dalam pembicaraan.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w02-08-berhasil-tiga-kali',
    title: '“Masuk Kok, Tiga Kali”: Saat Laporanmu Terbalik',
    excerpt: 'Pengguna merasa gagal, server mencatat tiga keberhasilan. Kenali momen ini, bereskan akibatnya untuk pengguna dulu, baru cari penyebabnya di kode.',
    tags: ['Debugging', 'Penanganan insiden'],
    lead: 'Kamu sudah menyiapkan balasan bernada kesal. Lalu datang satu baris dari rekanmu, dan seluruh penjelasan yang kamu susun sepanjang pagi runtuh dengan sopan.',
    sections: [
      { id: 'adegan', title: 'Baris yang membalik keadaan', body:
        chat('Grup kerja, pukul 09.25', 'Percakapan berubah arah pada baris ketiga.',
          { who: 'Kamu', text: 'Servernya mati ya? Ada penyewa lapangan futsal yang tidak bisa booking.', me: true },
          { who: 'Backend', text: '(grafik) Sehat dari subuh.' },
          { who: 'Backend', text: 'Penyewa yang itu? Booking-nya masuk kok. Tiga kali. Berhasil semua.' },
          { who: 'Kamu', text: 'Sebentar. Tiga?', me: true }) +
        p('Penyewa itu merasa belum mendapat lapangan. Di data, ia memegang tiga slot: pukul 19.00, 20.00, dan 21.00, karena pilihan jam di layarnya diam-diam bergeser ke slot kosong berikutnya setiap kali slot sebelumnya terisi. Ia sendiri yang mengisinya, tanpa tahu.',
          'Bagimu, baris itu mengubah pekerjaan sepenuhnya. Lima menit lalu kamu mencari alasan kenapa sesuatu tidak terjadi. Sekarang kamu harus menjelaskan kenapa sesuatu terjadi tiga kali.') },
      { id: 'arti', title: 'Apa yang sebenarnya kamu hadapi', body:
        p('Sekilas ini kabar baik. Sistem bekerja, penyewa dapat lapangan. Namun sekarang ada dua masalah dengan tingkat kemendesakan yang berbeda, dan keduanya mudah tercampur.') +
        table(['Akibat', 'Penyebab'],
          ['Dua slot terisi tanpa niat', 'Layar tidak memberi kabar'],
          ['Penyewa lain ditolak', 'Jawaban server tidak sampai'],
          ['Tagihan bisa berlipat', 'Permintaan berulang diterima'],
          ['Harus dirapikan hari ini', 'Bisa diperbaiki dengan tenang']) +
        p('Programmer cenderung melompat ke kolom kanan karena menarik. Penyewa hidup di kolom kiri. Selama dua slot itu masih terkunci, orang lain yang ingin bermain malam nanti melihat lapangan penuh dan pergi ke tempat lain.') },
      { id: 'tanda', title: 'Petunjuk yang sudah ada sejak awal', body:
        p('Kalau kamu menoleh ke belakang, situasi ini biasanya sudah memberi isyarat:') +
        ul('Pelapor bilang sudah mencoba “beberapa kali”.',
          'Ada keluhan lain yang tampak tidak berhubungan, misalnya “kok jadwal malam cepat sekali penuh”.',
          'Tidak ada pesan gagal yang disebut. Hanya “tidak terjadi apa-apa”.',
          'Pelapor berada di tempat dengan sinyal yang buruk, atau sedang berpindah.') +
        p('Dua isyarat saja sudah cukup untuk mengubah pertanyaan pertamamu. Daripada bertanya apakah server hidup, tanyakan ' + b('berapa kali') + ' permintaan orang itu tercatat.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Rapikan akibat, amankan petunjuk', 'Menitnya contoh. Simpan bukti sebelum mengubah data.',
          { at: 'Menit 0–2', title: 'Hentikan sentuhan berikutnya', text: 'Kabari penyewa bahwa pesanannya sudah masuk dan tidak perlu diulang.' },
          { at: 'Menit 2–4', title: 'Catat apa adanya', text: 'Simpan ketiga nomor pesanan, jam masuk, dan statusnya.', tag: 'sebelum dihapus' },
          { at: 'Menit 4–6', title: 'Tanyakan niatnya', text: 'Jam berapa yang ia mau? Jangan menebak bahwa itu selalu yang pertama.' },
          { at: 'Menit 6–8', title: 'Lepaskan sisanya', text: 'Batalkan lewat jalur resmi supaya tagihan dan slot ikut kembali.', mood: 'up' },
          { at: 'Menit 8–10', title: 'Cari korban lain', text: 'Lihat apakah hari ini ada akun lain dengan pesanan beruntun yang mirip.' }) +
        p('Menit keempat menyelamatkanmu dari kesalahan yang halus. Ada kelompok yang memang menyewa tiga jam. Kalau kamu langsung menghapus dua slot karena terlihat berlebihan, kamu membuat masalah baru dengan niat baik.',
          'Menit keenam juga punya jebakan. Menghapus baris langsung dari basis data terasa cepat, tetapi biasanya melewati pengembalian dana, pemberitahuan, dan catatan perubahan. Pakai jalur pembatalan yang sama dengan pengguna, kalau tersedia.') },
      { id: 'kabar', title: 'Menulis kabar tanpa menyalahkan', body:
        p('Hati-hati dengan kalimat “Bapak menekan tiga kali”. Secara fakta benar, secara rasa menuduh. Ia menekan tiga kali karena dua kali pertama tidak dijawab.') +
        quote('“Pesanannya sudah masuk sejak tekanan pertama, tetapi layar kami tidak memberi tahu. Akibatnya tercatat tiga jam sewa: 19.00, 20.00, dan 21.00. Jam mana yang ingin dipakai? Sisanya kami batalkan dan tidak akan ditagih.”') +
        p('Pastikan kalimat terakhir memang bisa ditepati sebelum mengirimnya. Kalau pembayaran sudah telanjur ditarik, sebutkan cara dan perkiraan waktu pengembaliannya.') },
      { id: 'setelah', title: 'Setelah keadaan tenang', body:
        p('Barulah kembali ke kolom kanan. Buat catatan singkat berisi tiga jam masuk, sinyal pelapor, dan apa yang tampil di layar. Bahan itu cukup untuk memulai penyelidikan tentang jawaban yang tidak pulang dan tentang permintaan kembar yang diterima begitu saja.',
          'Kirim juga satu pesan pendek kepada rekan backend: “Dugaanku salah, terima kasih sudah mengecek sampai ke akunnya.” Ia bisa saja berhenti di grafik hijau. Satu baris tambahan darinya menghemat harimu, dan kamu ingin ia melakukannya lagi lain kali.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w02-09-tanya-data-sebelum-orang',
    title: 'Tanyakan Datanya Sebelum Menunjuk Orangnya',
    excerpt: 'Pertanyaan yang bisa dijawab catatan bergerak lebih cepat daripada pertanyaan yang memancing pembelaan. Pahami bedanya dan cara merumuskannya.',
    tags: ['Komunikasi', 'Debugging'],
    lead: 'Dua pertanyaan bisa mengejar hal yang sama. Yang satu membuat rekanmu membuka catatan, yang lain membuatnya membuka pembelaan. Bedanya sering hanya beberapa kata.',
    sections: [
      { id: 'prinsip', title: 'Satu keraguan, dua bentuk pertanyaan', body:
        vs('Dari tuduhan ke pertanyaan', 'Memancing pembelaan', 'Memancing catatan',
          ['Servernya mati ya?', 'Pukul 09.10 ada permintaan dari akun ini?'],
          ['Kamu ubah sesuatu kemarin?', 'Ada rilis setelah Senin sore?'],
          ['Kok datanya hilang?', 'Baris ini terakhir berubah kapan?'],
          ['API-nya lambat lagi?', 'Permintaan ini butuh berapa detik?']) +
        p('Kolom kiri menyebut kesimpulan lalu menambahkan tanda tanya. Orang yang menerimanya mendengar kesimpulannya. Kolom kanan menyebut tempat, waktu, dan benda yang bisa dicari. Jawabannya berada di luar kepala siapa pun, jadi tidak ada harga diri yang perlu dijaga.',
          'Prinsipnya: ' + b('ajukan pertanyaan yang jawabannya bisa ditunjukkan') + '.') },
      { id: 'kenapa', title: 'Kenapa bentuknya berpengaruh sebesar itu', body:
        p('Ketika merasa dituduh, orang mengubah tujuannya. Dari “apa yang terjadi” menjadi “bagaimana menunjukkan bahwa ini bukan salahku”. Ia akan mengirim grafik umum yang hijau, dan grafik itu jujur, tetapi tidak menjawab nasib satu permintaan yang kamu cari.',
          'Ada alasan kedua yang lebih teknis. “Server mati” adalah klaim yang luas, dan satu contoh permintaan yang berhasil sudah cukup untuk membantahnya. Setelah dibantah, kamu tidak mendapat petunjuk apa pun. Sebaliknya, “ada permintaan dari akun ini pukul 09.10?” menghasilkan arah baru untuk jawaban mana pun. Kalau ada, cari ke jalan pulang. Kalau tidak ada, cari ke HP dan jaringan.') +
        halve('Pertanyaan yang memotong wilayah pencarian', 'Angka contoh jumlah tempat yang masih mungkin, supaya terlihat cara kerjanya.',
          [8, 'Semua tempat masih mungkin'], [4, 'Permintaan tercatat di server? Ya'], [2, 'Data tersimpan? Ya'], [1, 'Jawaban sampai ke HP? Tidak']) +
        p('Pertanyaan yang baik selalu punya sifat ini: kedua jawabannya sama-sama membuang sebagian kemungkinan.') },
      { id: 'dapur', title: 'Prinsip yang sama di dapur restoran', body:
        p('Pelanggan meja 12 menunggu sup selama empat puluh menit. Pelayan bisa masuk ke dapur dan berkata, “Kok lama banget, sih?” Koki akan menjawab bahwa dapur sedang penuh, dan itu benar. Sup tetap belum keluar.',
          'Pelayan lain bertanya, “Kertas pesanan meja 12 ada di papan?” Kalau ada, supnya sedang antre dan bisa ditanyakan urutannya. Kalau tidak ada, pesanannya hilang di antara meja dan dapur, dan koki tidak pernah punya kesempatan memasaknya. Lima detik, satu kepastian, dan tidak ada yang tersinggung.',
          'Papan pesanan di dapur dan catatan permintaan di server menjalankan tugas yang sama. Keduanya menyimpan kejadian di luar ingatan orang.') },
      { id: 'syarat', title: 'Syaratnya: ada catatan yang bisa ditanya', body:
        p('Prinsip ini runtuh kalau sistemmu tidak mencatat apa-apa. Pertanyaan yang rapi pun akan berujung pada “wah, tidak ada datanya”. Maka sebagian pekerjaannya dilakukan jauh sebelum masalah datang. Setidaknya untuk tindakan penting, catat:') +
        ul('waktu kejadian, lengkap dengan zona waktunya,',
          'pengenal akun atau transaksi yang aman untuk dicatat,',
          'tindakan yang diminta dan hasil akhirnya,',
          'nomor pelacak yang sama di aplikasi dan di server, sering disebut ' + c('request ID') + '.') +
        p('Kata sandi, kode sekali pakai, dan isi kartu tidak boleh ikut tercatat. Catatan yang membantu penyelidikan bisa berubah menjadi sumber kebocoran kalau kamu menulis semuanya tanpa memilih.') },
      { id: 'batas', title: 'Kapan orangnya memang perlu ditanya', body:
        p('Ada hal yang tidak pernah masuk ke catatan. Kenapa batas pinjaman dibuat lima buku, apakah perubahan kemarin sengaja atau tidak, dan apa yang sedang direncanakan minggu depan hanya bisa dijawab manusia. Untuk itu, tanyakan langsung dan sebutkan bahwa kamu ingin memahami alasannya.',
          'Pertanyaan yang kelihatannya netral juga bisa dipakai menyudutkan. “Siapa yang merilis pukul 16.02?” meminta data, tetapi kalau diajukan di grup besar setelah insiden, semua orang tahu maksudnya. Bentuk kalimat membantu, niat tetap terbaca. Tanyakan perubahan apa yang masuk, dan biarkan namanya menyusul kalau memang diperlukan.',
          'Data pun dapat menyesatkan. Jam yang tidak sinkron, catatan yang hanya mengambil sampel, atau pencarian pada akun yang salah bisa menghasilkan “tidak ada” yang keliru. Sebelum menyimpulkan, cari satu kejadian yang kamu yakin pernah terjadi. Kalau yang itu juga tidak muncul, perbaiki dulu cara mencarinya.') },
      { id: 'latih', title: 'Cara melatihnya', body:
        p('Sebelum mengirim pertanyaan, bayangkan dua jawabannya. Kalau salah satunya tidak mengubah apa yang akan kamu lakukan, pertanyaannya belum cukup tajam. Tambahkan jam, akun, atau tindakan sampai kedua jawaban membawamu ke tempat yang berbeda.',
          'Latihan ini juga berguna saat kamu bekerja sendirian. “Kenapa kodeku jelek sekali” tidak bisa dijawab. “Nilai variabel ini berapa saat baris 40 dijalankan” bisa kamu lihat sekarang juga.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w02-10-gagal-di-layar-gagal-di-server',
    title: 'Mitos: Gagal di Layar Berarti Tidak Terjadi Apa-apa',
    excerpt: 'Transfer yang tampak gagal bisa saja sudah berjalan. Pahami kenapa layar sering tidak tahu keadaan sebenarnya, dan kapan “coba lagi” benar-benar aman.',
    tags: ['Jaringan', 'Pengalaman pengguna'],
    lead: 'Kamu mentransfer uang kontrakan, layarnya membeku, lalu muncul tulisan gagal. Sebelum menekan Kirim sekali lagi, ada satu pertanyaan yang nilainya setara sebulan sewa.',
    sections: [
      { id: 'terasa', title: 'Kenapa mitos ini terasa wajar', body:
        p('Di dunia benda, sebab dan akibat biasanya berada di tempat yang sama. Kamu menekan sakelar, lampunya tidak menyala, berarti tidak ada yang berubah. Tekan lagi sepuluh kali pun tidak masalah.',
          'Aplikasi meniru bentuk sakelar itu dengan sangat baik. Ada tombol, ada efek tekan, ada hasil. Karena bentuknya sama, kamu membawa harapan yang sama: kalau hasilnya tidak tampak, tindakannya tidak terjadi.',
          'Padahal tombol transfer tidak mengubah apa pun di HP-mu. Ia ' + b('mengirim pesan') + ' kepada mesin yang jauh, dan mesin itulah yang mengubah saldo. Layarmu hanya mengetahui hasilnya kalau ada kabar yang kembali.') },
      { id: 'layar', title: 'Tiga layar gagal yang artinya berbeda', body:
        screens('Sama-sama berwarna merah', 'Teksnya contoh. Hanya satu yang memberi kepastian bahwa saldo belum berubah.',
          { name: 'Ditolak', state: 'error', text: 'Saldo tidak cukup', button: 'Ubah jumlah' },
          { name: 'Tidak berangkat', state: 'error', text: 'Tidak ada internet', button: 'Coba lagi' },
          { name: 'Tidak ada kabar', state: 'error', text: 'Koneksi terputus', button: 'Cek mutasi' }) +
        p('Layar pertama adalah jawaban dari server. Ia menerima permintaanmu, memeriksanya, dan memutuskan menolak. Ini kegagalan yang pasti.',
          'Layar kedua biasanya cukup aman karena permintaannya belum sempat berangkat. Kata “biasanya” penting, sebab sebagian aplikasi menampilkan tulisan yang sama ketika koneksi hilang di tengah proses.',
          'Layar ketiga hanya mengabarkan nasib sambungan. Tentang uangnya, ia tidak tahu apa-apa.') },
      { id: 'biaya', title: 'Harga dari “coba lagi saja”', body:
        p('Saran “coba lagi” sudah menjadi refleks, baik di layar maupun di mulut petugas layanan. Untuk memuat berita, saran itu tidak merugikan siapa pun. Untuk tindakan yang mengubah sesuatu, akibatnya bertumpuk:') +
        ul('Penerima mendapat dua kiriman, dan kamu harus meminta salah satunya kembali.',
          'Formulir pendaftaran masuk dua kali, lalu petugas menghapus yang salah.',
          'Stok berkurang dua kali untuk satu barang.',
          'Orang yang benar-benar gagal ikut ditanyai karena datanya bercampur dengan yang ganda.') +
        p('Yang paling merugikan, pengguna merasa bersalah. Ia mengikuti petunjuk di layar, lalu diberi tahu bahwa ia penyebab transaksi ganda.') },
      { id: 'ganti', title: 'Apa yang sebaiknya kamu percayai', body:
        p('Ganti dua kemungkinan menjadi tiga. Setelah menekan tombol yang mengubah data, hasilnya bisa ' + b('berhasil, gagal, atau belum diketahui') + '. Keadaan ketiga butuh tindakan sendiri, yaitu memeriksa.') +
        quad('Boleh langsung diulang?', 'Kotak yang disorot adalah tempat transaksi ganda lahir.',
          ['Ada jawaban pasti', 'Tidak ada jawaban'], ['Mengubah data', 'Hanya membaca'],
          [['Ikuti jawabannya', 'Ditolak karena saldo: perbaiki, lalu ulang'], ['Periksa dulu', 'Buka mutasi sebelum mengirim lagi'], ['Bebas', 'Muat ulang kapan saja'], ['Bebas', 'Muat ulang, tidak ada yang berubah']], 1) +
        p('Kalau kamu yang membuat aplikasinya, terjemahkan peta itu ke layar. Untuk keadaan kanan atas, tombol utamanya sebaiknya “Cek mutasi” atau “Lihat pesanan”. Tombol “Coba lagi” boleh ada kalau sistemmu memang mampu mengenali permintaan yang sama.') },
      { id: 'benar', title: 'Kapan gagal di layar memang berarti gagal', body:
        p('Mitos ini benar dalam beberapa keadaan yang bisa dikenali. Penolakan yang menyebut alasan khusus, seperti PIN salah atau rekening tidak ditemukan, umumnya berarti prosesnya berhenti sebelum data berubah. Tindakan yang seluruhnya terjadi di HP, misalnya menyimpan foto ke galeri, juga lebih mudah dipercaya karena tidak ada perjalanan jauh.',
          'Beberapa layanan bahkan merancang sistemnya supaya pengulangan selalu aman. Kalau dokumentasinya menyatakan demikian, kamu boleh mengulang dengan tenang. Keyakinan itu datang dari rancangan yang tertulis, jangan dari tampilan layarnya.',
          'Sebaliknya, pesan “Terjadi kesalahan” dari server tidak cukup kuat. Server bisa menyimpan data lebih dulu, lalu tersandung ketika mengirim surel konfirmasi.',
          'Jadi pertanyaan yang memisahkan keduanya adalah: apakah pesan itu menyebut keputusan, atau hanya menyebut gangguan? Keputusan bisa kamu percaya. Gangguan perlu kamu periksa.') },
      { id: 'pengguna', title: 'Kebiasaan yang melindungimu malam ini', body:
        p('Sebagai pengguna, kebiasaannya sederhana: kalau uang atau kuota terlibat dan layarnya tidak pasti, buka riwayat lebih dulu. Beri jeda beberapa menit kalau belum muncul, karena sebagian transaksi memang diproses bertahap. Kalau tetap tidak jelas, tanyakan ke layanan resmi dengan menyebutkan jam dan jumlahnya.',
          'Uang kontrakan tadi? Buka mutasi rekeningnya dulu. Sering kali pemeriksaan itu hanya membenarkan dugaanmu dan terasa sia-sia. Pada satu kesempatan lain, ia mencegahmu membayar sewa dua kali, dan itu sudah menebus semua pemeriksaan sebelumnya.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w02-11-pesan-ke-tim-backend',
    title: 'Pesan ke Tim Backend yang Bisa Langsung Dijawab',
    excerpt: 'Empat keterangan membuat rekanmu bisa langsung membuka catatan tanpa bertanya balik. Susun pesannya selangkah demi selangkah, lengkap dengan templat.',
    tags: ['Komunikasi', 'Laporan bug'],
    lead: '“API-nya error, tolong dicek ya.” Sepuluh menit kemudian datang balasan: yang mana, akun siapa, kapan? Kamu baru saja memulai percakapan yang bisa selesai dalam satu pesan.',
    sections: [
      { id: 'kenapa', title: 'Bayangkan layar penerimanya', body:
        p('Rekan backend membuka catatan permintaan seperti petugas membuka rekaman kamera pengawas: ada ribuan kejadian, dan ia butuh tahu kamera mana, jam berapa, serta siapa yang dicari. Tanpa itu, pesanmu hanya memberi tahu bahwa sesuatu pernah terjadi di suatu tempat.',
          'Pesan yang baik bekerja sebagai ' + b('kata kunci pencarian') + '. Setiap keterangan mengurangi jumlah baris yang harus ia baca.') +
        range('Lama menunggu jawaban', 'Contoh perkiraan untuk satu masalah yang sama, sejak pesan pertama dikirim.', 'menit', 120,
          { name: 'Tanpa keterangan', from: 40, to: 120, note: 'tiga kali tanya balik' },
          { name: 'Ada jam saja', from: 25, to: 60, note: 'masih menebak akun' },
          { name: 'Empat keterangan', from: 5, to: 15, note: 'langsung mencari' }) },
      { id: 'empat', title: 'Empat keterangan yang dicari', body:
        table(['Keterangan', 'Isi yang membantu', 'Isi yang belum cukup'],
          ['Kapan', '24 Mei, 10.42 WIB', '“tadi pagi”'],
          ['Siapa', 'ID akun 48213, lewat kanal internal', '“ada anggota”'],
          ['Apa', 'Tombol Perpanjang, ' + c('POST /loans/{id}/renew'), '“fitur pinjam”'],
          ['Yang terlihat', 'Diam 20 detik, tanpa pesan', '“error”']) +
        p('Untuk kolom siapa, pakai pengenal internal. Nama lengkap, nomor telepon, dan alamat tidak dibutuhkan untuk mencari catatan, jadi jangan disalin ke grup. Kata sandi, token masuk, dan kode sekali pakai tidak boleh dikirim lewat kanal mana pun.',
          'Kalau kamu tidak tahu alamat API-nya, sebut nama layar dan tombolnya. Itu sudah lebih dari cukup sebagai titik awal.') },
      { id: 'langkah', title: 'Menyusunnya dari satu kejadian', body:
        p('Kita pakai contoh aplikasi perpustakaan kota. Seorang anggota menekan Perpanjang untuk sebuah buku, layarnya diam, dan tanggal kembalinya tidak berubah.') +
        ol(b('Kumpulkan yang sudah ada di tanganmu.') + ' Jam dari tangkapan layar pelapor, ID akun dari halaman admin, nama tombol dari laporannya.',
          b('Coba sekali sendiri.') + ' Pakai akun uji dan catat hasilnya. Di sini hasilnya berhasil, tanggalnya mundur tujuh hari.',
          b('Pisahkan fakta dari dugaan.') + ' “Layar diam 20 detik” adalah fakta. “Sepertinya timeout” adalah dugaan, dan boleh ditulis asal diberi label.',
          b('Akhiri dengan satu pertanyaan.') + ' Tentukan apa yang ingin kamu ketahui supaya bisa melangkah.') +
        p('Langkah keempat paling sering terlupa. Tanpa pertanyaan, rekanmu tidak tahu apakah ia diminta memperbaiki, memeriksa, atau sekadar tahu.') },
      { id: 'jadi', title: 'Pesan jadinya', body:
        anatomy('Satu pesan, siap ditelusuri', 'Contoh. Setiap potongan menjawab satu pertanyaan yang biasanya datang belakangan.',
          ['24 Mei, 10.42 WIB, akun 48213.', 'Waktu dan pengenal: dua kata kunci pencarian utama.'],
          ['Tombol Perpanjang untuk pinjaman 9071, layar diam 20 detik, tanpa pesan.', 'Tindakan dan gejala persis seperti yang terlihat.'],
          ['Di akun uji berhasil, pukul 11.05.', 'Hasil percobaanmu, supaya ia tidak mengulang hal yang sama.'],
          ['Permintaannya sampai ke server tidak, dan jawabannya apa?', 'Satu pertanyaan yang bisa dijawab dengan melihat catatan.']) +
        p('Balasannya kemungkinan pendek: “Sampai, 10.42.17, dijawab 409, pinjaman sudah dipesan anggota lain.” Dari situ kamu tahu servernya bekerja benar, dan layarmulah yang belum punya kalimat untuk keadaan itu.') },
      { id: 'variasi', title: 'Menyesuaikan untuk keadaan lain', body:
        ul(b('Banyak orang terkena sekaligus.') + ' Kirim segera walau belum lengkap. Tulis jumlah laporan, jam pertama, dan fitur yang terdampak. Rincian menyusul.',
          b('Kejadiannya tidak bisa diulang.') + ' Katakan terus terang, lalu beri dua atau tiga contoh kejadian. Pola dari beberapa jam lebih berguna daripada satu contoh.',
          b('Kamu bekerja sendirian.') + ' Tulis pesan yang sama untuk dirimu sendiri di tiket. Besok kamu akan menjadi orang lain yang sudah lupa rinciannya.',
          b('Timnya di zona waktu berbeda.') + ' Selalu tulis zona waktunya. Selisih satu jam saja bisa membuat pencarian berakhir kosong.') },
      { id: 'templat', title: 'Templat dan pemeriksaan akhir', body:
        quote('“[tanggal, jam, zona], akun [ID]. [Tombol atau alamat API] → [yang terlihat]. Percobaanku: [hasil]. Dugaanku, belum pasti: [opsional]. Bisa tolong cek: [satu pertanyaan]?”') +
        checks('Sebelum menekan kirim',
          'Jamnya cukup rinci untuk dicari dan ada zona waktunya.',
          'Tidak ada data pribadi atau rahasia yang ikut tersalin.',
          'Gejalanya ditulis sebagai yang terlihat, tanpa kesimpulan.',
          'Ada tepat satu pertanyaan utama di akhir.') +
        p('Simpan templatnya di catatanmu. Setelah beberapa kali dipakai, kamu akan mengumpulkan keempat keterangan itu bahkan sebelum membuka percakapan, dan kadang jawabannya sudah kamu temukan sendiri di tengah jalan.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w02-12-tersangka-pertamamu',
    title: 'Siapa Tersangka Pertamamu Saat Ada yang Rusak?',
    excerpt: 'Server, jaringan, HP pengguna, atau kode sendiri? Tebakan pertamamu punya pola. Telusuri polanya dengan catatan kecil, lalu ubah urutan memeriksanya.',
    tags: ['Debugging', 'Refleksi'],
    lead: 'Sebelum membaca satu baris log pun, kamu biasanya sudah punya nama di kepala. Dari mana nama itu datang, dan seberapa sering ia benar?',
    sections: [
      { id: 'jawab', title: 'Jawab cepat, jangan dirapikan', body:
        p('Bayangkan sebuah marketplace barang bekas yang kamu rawat. Seorang penjual melapor fotonya tidak muncul setelah diunggah. Tulis tersangka pertamamu sekarang, dalam tiga detik.',
          'Pilihannya kurang lebih: server, jaringan, HP penjual, kode orang lain, atau kode sendiri. Jangan memilih jawaban yang terdengar paling dewasa. Jawaban spontanlah yang berguna, sebab itulah yang akan muncul ketika kamu sedang lelah dan diburu waktu.') },
      { id: 'arti', title: 'Yang mungkin tersimpan di balik pilihanmu', body:
        table(['Tersangka pertama', 'Mungkin karena', 'Yang berisiko terlewat'],
          ['Server', 'Kamu tidak melihat isinya, jadi terasa misterius', 'Kode tampilan yang mengolah jawaban'],
          ['Jaringan', 'Sulit dibuktikan salah, sulit dibantah', 'Kesalahan yang selalu terjadi, sinyal bagus pun'],
          ['HP pengguna', 'Di HP-mu semuanya lancar', 'Perbedaan versi, izin, dan data akun'],
          ['Kode orang lain', 'Baru saja ada perubahan dari sana', 'Perubahanmu sendiri pada hari yang sama'],
          ['Kode sendiri', 'Kamu terbiasa memeriksa diri dulu', 'Waktu habis padahal gangguannya di luar']) +
        p('Tidak ada baris yang memalukan. Setiap pilihan pernah benar, dan mungkin justru karena pernah benar ia menjadi kebiasaan. Satu kejadian besar yang membekas, misalnya server yang tumbang semalaman, bisa membuatmu mencurigai server selama bertahun-tahun.',
          'Baris terakhir sering dipuji sebagai sikap rendah hati. Namun terlalu cepat menyalahkan diri juga sebuah bias. Kamu bisa menghabiskan sore membongkar kode sendiri sementara penyedia penyimpanan gambar sedang mengumumkan gangguan.') },
      { id: 'pertanyaan', title: 'Empat pertanyaan untuk menguji kebiasaan itu', body:
        ol(b('Dari lima masalah terakhir, berapa kali tebakan pertamamu benar?') + ' Kalau kamu tidak ingat, itu juga jawaban: tebakanmu belum pernah diperiksa.',
          b('Bukti apa yang kamu punya saat menebak?') + ' Kalau buktinya hanya “biasanya begitu”, kamu sedang mengingat, belum menyelidiki.',
          b('Berapa lama kamu bertahan pada tebakan yang salah?') + ' Perhatikan apa yang akhirnya membuatmu melepaskannya. Bukti baru, atau orang lain yang datang?',
          b('Apakah tersangkamu berubah tergantung siapa yang mengerjakannya?') + ' Kalau kode dari rekan tertentu selalu dicurigai lebih dulu, ada urusan yang perlu dibereskan di luar kode.') +
        p('Pertanyaan ketiga biasanya paling menyakitkan sekaligus paling berguna. Tebakan yang salah selama lima menit tidak merugikan. Tebakan salah yang dipertahankan dua jam karena gengsi, itulah yang menghabiskan harimu.') },
      { id: 'catat', title: 'Buat catatan tebakan', body:
        p('Ingatan suka memihak. Kamu akan mengingat tebakan yang jitu dan melupakan yang meleset. Karena itu, tulis satu baris setiap kali ada masalah: tebakan pertama, penyebab sebenarnya, dan petunjuk yang akhirnya membukanya.') +
        table(['Masalah', 'Tebakan', 'Penyebab', 'Petunjuk pembuka'],
          ['Foto tidak muncul', 'Server', 'Format foto tidak didukung', 'Hanya dari satu merek HP'],
          ['Harga tampil nol', 'Kode sendiri', 'Data impor kosong', 'Hanya barang yang masuk Senin'],
          ['Obrolan terlambat', 'Jaringan', 'Koneksi langsung terputus dan tidak disambung lagi', 'Normal setelah aplikasi dibuka ulang']) +
        p('Itu contoh isian. Setelah sekitar sepuluh baris, lihat kolom terakhir. Di sanalah pelajaran sebenarnya berada. Pada contoh ini, dua dari tiga petunjuk pembuka berbentuk “hanya terjadi pada”. Berarti pertanyaan paling berharga adalah siapa yang ' + b('tidak') + ' mengalaminya.') },
      { id: 'putar', title: 'Pakai tebakan sebagai titik mulai', body:
        p('Tujuannya tidak untuk berhenti menebak. Tebakan orang berpengalaman sering tajam, dan tanpa tebakan kamu tidak tahu harus melihat ke mana. Yang perlu diubah adalah perlakuannya: beri setiap tebakan satu pemeriksaan murah dan batas waktu.') +
        cycle('Putaran tebakan yang sehat', 'Satu putaran sebaiknya pendek. Kalau sudah dua kali gagal, ajak orang lain melihat.', 'Uji',
          ['Tebak', 'Tulis tersangkanya dalam satu kalimat.'],
          ['Ramalkan', 'Kalau benar, apa yang seharusnya terlihat?'],
          ['Periksa', 'Cari tanda itu, paling lama lima belas menit.'],
          ['Lepas atau lanjut', 'Tidak ada tandanya? Coret dan ganti.']) +
        p('Langkah meramal membuat perbedaan besar. “Kalau server penyebabnya, unggahan dari HP-ku juga akan gagal.” Coba sekali. Kalau ternyata berhasil, server sebagai penyebab umum langsung melemah, dan kamu baru memakai satu menit.') },
      { id: 'langkah', title: 'Satu hal untuk dibawa', body:
        p('Buka catatan di HP-mu dan buat judul “Tebakan”. Isi satu baris dari masalah terakhir yang kamu ingat. Lakukan lagi saat masalah berikutnya datang, sebelum mulai memeriksa, supaya kamu tidak bisa memperbaiki sejarah.',
          'Beberapa minggu kemudian, bacalah sambil minum kopi. Kamu akan melihat siapa yang terlalu sering kamu curigai, dan siapa yang selama ini lolos dari pandangan. Foto penjual tadi? Kalau tersangka pertamamu ternyata salah, bagus. Itu baris pertama yang layak ditulis.') },
    ],
  },
];
