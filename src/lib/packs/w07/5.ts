import { p, ul, ol, b, c, pre, quote, table, fig, node, arr, row, vs, checks, story, chat, stack, receipt, range } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w07-25-siapa-bisa-melakukan-apa',
    title: 'Setelah Ini Jadi, Siapa Bisa Melakukan Apa?',
    excerpt: 'Satu pertanyaan mengubah cara memotong proyek: dari lapisan kode menjadi hasil yang bisa dipakai orang. Lengkap dengan harga yang harus kamu bayar.',
    tags: ['Pemecahan tugas', 'Perencanaan'],
    lead: 'Dua tim memecah proyek yang sama menjadi enam tiket. Setelah tiga tiket selesai, tim pertama punya fondasi yang rapi. Tim kedua punya penumpang yang sudah bisa memilih kursi.',
    sections: [
      { id: 'dua-cara', title: 'Enam tiket, dua cara memotong', body:
        p('Bayangkan sebuah perusahaan travel antarkota yang masih mencatat kursi di papan tulis. Mereka ingin sistem pemesanan. Kamu sepakat bahwa proyeknya harus dipecah, lalu membuka papan tugas. Pisau pertama yang terpikir biasanya mengikuti bentuk kodenya: tabel, server, layar, integrasi pembayaran, pengujian, perapian.',
          'Pembagian itu mudah dibuat karena kamu mengenal bagian-bagiannya. Ia juga nyaman, sebab tiap tiket punya tempat kerja yang jelas. Sayangnya, tidak satu pun dari tiket itu berarti sesuatu bagi petugas loket. Ia tidak bisa mencoba “tabel”.',
          'Pisau yang lain mengikuti hasil. Setiap potongan harus menjawab satu pertanyaan: ' + b('setelah ini jadi, siapa bisa melakukan apa?')) +
        table(['Menurut lapisan', 'Menurut hasil'],
          ['Buat semua tabel', 'Petugas bisa melihat kursi kosong satu keberangkatan'],
          ['Buat semua API', 'Petugas bisa menandai satu kursi terisi'],
          ['Buat semua layar', 'Petugas bisa membatalkan satu kursi'],
          ['Sambungkan pembayaran', 'Penumpang bisa memesan sendiri'],
          ['Uji semuanya', 'Sopir bisa melihat daftar penumpangnya'],
          ['Rapikan', 'Pemilik bisa melihat kursi terjual per hari']) },
      { id: 'sifat', title: 'Apa yang kamu dapat dari kolom kanan', body:
        p('Pertama, setiap baris bisa diperiksa oleh orang yang tidak membaca kode. Petugas loket tinggal mencoba: kursinya tertandai atau tidak. Kata “selesai” berhenti menjadi pendapat pembuatnya.',
          'Kedua, urutannya bisa dirundingkan. Di kolom kiri, layar harus menunggu server dan server harus menunggu tabel. Di kolom kanan, pemilik boleh berkata bahwa daftar untuk sopir lebih mendesak daripada pemesanan mandiri, dan kamu bisa menukarnya dengan sedikit penyesuaian.',
          'Ketiga, kamu bisa berhenti di tengah. Kalau setelah tiga potongan anggarannya habis, petugas sudah punya papan kursi digital yang berfungsi. Berhenti setelah tiga lapisan meninggalkan kode yang belum pernah dipakai siapa pun.') },
      { id: 'menyentuh', title: 'Satu potongan menyentuh beberapa tempat', body:
        p('“Petugas bisa menandai satu kursi terisi” terdengar sederhana. Untuk membuatnya, kamu menambah sedikit di setiap tempat.') +
        fig('Isi satu potongan', 'Setiap kotak hanya berisi yang dibutuhkan kalimat hasilnya.',
          row(node('Layar', 'Denah kursi dan satu tombol'), arr(), node('Server', 'Menolak kursi yang sudah terisi'), arr(), node('Data', 'Keberangkatan, nomor kursi, nama'), arr(), node('Hasil', 'Kursi 4 tertandai', true))) +
        p('Kolom harga belum ada. Metode pembayaran belum ada. Itu wajar, karena kalimatnya tidak menyebut keduanya. Yang tidak boleh ditunda adalah aturan yang membuat hasilnya benar: dua petugas yang menandai kursi sama pada waktu berdekatan tidak boleh dua-duanya berhasil. Potongannya tipis, tetapi bagian yang ada harus bisa dipercaya.') },
      { id: 'harga', title: 'Harganya, tanpa ditutupi', body:
        p('Memotong menurut hasil membuat kamu mengunjungi tempat yang sama berulang kali. Sebutkan ini sejak awal kepada tim supaya tidak ada yang merasa tertipu.') +
        receipt('Yang kamu bayar', 'Dalam kata-kata, sebab besarnya berbeda di tiap proyek.', 'Lebih banyak langkah kecil',
          ['Tabel kursi diubah lagi', 'saat harga masuk'], ['Layar denah dibongkar', 'saat pembatalan masuk'], ['Skrip perubahan data', 'ditulis beberapa kali'], ['Rasa “kurang elegan”', 'hampir setiap hari']) +
        p('Yang kamu beli dengan ongkos itu adalah kabar lebih awal. Setelah potongan ketiga dicoba, pemilik travel mungkin berkata bahwa laporan harian belum perlu, karena uangnya tetap dihitung ulang dari setoran sopir. Satu potongan hilang sebelum dibuat. Pada pembagian menurut lapisan, tabel dan server untuk laporan itu sudah lama jadi.') },
      { id: 'memulai', title: 'Mengubah papan yang sudah terlanjur', body:
        ol('Tulis semua kemampuan yang dijanjikan proyek, dimulai dengan pelakunya.',
          'Buang kalimat yang pelakunya “sistem”. “Sistem menyimpan data” belum menyebut siapa yang tertolong.',
          'Cari satu kalimat yang paling dekat untuk disambungkan dari kode yang sudah ada.',
          'Kerjakan itu sampai bisa dicoba, baru pindahkan sisa tiket lamanya.') +
        p('Kamu tidak perlu membuang pekerjaan lama. Tabel yang sudah jadi tetap terpakai. Yang berubah adalah arah kerjanya: dari menyelesaikan satu lapisan menjadi menyambungkan satu hasil.',
          'Pada sistem travel tadi, tabel keberangkatan mungkin sudah ada dan denah kursi baru separuh. Menyambungkan keduanya untuk satu rute, misalnya rute yang paling ramai, sudah cukup untuk mengundang petugas loket duduk di depan layar.') },
      { id: 'batas', title: 'Yang tidak cocok dipotong begini', body:
        p('Beberapa pekerjaan tidak punya pemakai yang bisa disebut dengan jujur. Memperbarui versi pustaka, memindahkan server, atau menutup celah keamanan sebaiknya ditulis apa adanya. Memaksakan “pengunjung bisa merasa aman” hanya menghasilkan tiket yang lucu.',
          'Keputusan yang sulit dibalik juga layak dipikirkan utuh di depan, misalnya cara menandai waktu keberangkatan lintas zona atau cara menyimpan uang. Memikirkannya di depan tidak sama dengan membangun semuanya di depan. Cukup putuskan bentuknya, lalu bangun sebatas potongan yang sedang dikerjakan.',
          'Untuk sisanya, pertanyaan tadi bekerja dengan baik. Bacakan judul tiketmu kepada petugas loket. Kalau ia tahu apa yang bisa ia lakukan setelah tiket itu selesai, arah potongannya sudah benar.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w07-26-potongan-yang-tiba-tiba-dicoret',
    title: '“Oh, yang Itu Nggak Usah”: Saat Satu Tiket Dicoret',
    excerpt: 'Kamu sudah bersiap mengerjakan bagian terbesar, lalu pemintanya tertawa dan berkata tidak perlu. Begini menyambut momen itu tanpa kesal atau terburu-buru.',
    tags: ['Prioritas', 'Komunikasi'],
    lead: 'Di dinding ada enam kertas. Yang keempat paling kamu takuti: kartu ujian yang bisa dicetak, dengan foto, kode batang, dan nomor kursi. Kepala panitia penerimaan siswa menunjuknya sambil tertawa. “Oh, yang itu.”',
    sections: [
      { id: 'detik', title: 'Beberapa detik yang membingungkan', body:
        p('Kamu menunggu lanjutannya dengan pulpen di tangan. Lalu ia berkata, “Tahun ini nggak ada ujian. Seleksinya pakai rapor.” Ia mengatakannya dengan santai, seolah semua orang sudah tahu.',
          'Reaksi pertamamu mungkin campuran. Lega, karena bagian tersulit hilang. Kesal, karena kamu sudah memikirkannya di jalan pulang. Curiga, karena kalau yang ini berubah, apa lagi yang berubah?',
          'Ketiganya masuk akal. Yang menarik adalah kejadian ini hanya mungkin karena keenam kertas itu bisa dibaca olehnya. Seandainya kertas keempat bertuliskan “modul cetak dan pustaka kode batang”, ia akan melewatinya dengan anggukan sopan.',
          'Jadi sebelum merasa sial, sadari bahwa cara menulis kertasmu baru saja bekerja. Ia membuat orang yang tahu keadaannya bisa ikut memutuskan.') },
      { id: 'terjadi', title: 'Yang sebenarnya sedang terjadi', body:
        p('Permintaan awal sering berisi campuran kebutuhan sekarang, kebiasaan tahun lalu, dan jaga-jaga. Saat daftar itu disusun, tidak ada yang memisahkannya. Kartu ujian masuk karena selalu ada kartu ujian.',
          'Lalu panitia mencoba dua potongan pertama. Mereka mendaftarkan satu siswa, mengunggah satu rapor, dan melihat namanya muncul. Sistem berubah dari bayangan menjadi alat. Sejak saat itu daftar di dinding dibaca dengan mata baru: mana yang masih perlu, kalau dua hal ini sudah ada?') +
        story('Nasib satu kertas', 'Tidak ada yang salah sejak awal. Pengetahuannya memang datang bertahap.',
          { at: 'Awal', title: 'Disalin dari tahun lalu', text: 'Kartu ujian masuk daftar tanpa dibahas.' },
          { at: 'Potongan 1', title: 'Daftar satu siswa', text: 'Panitia mulai membayangkan alurnya.', mood: 'up' },
          { at: 'Potongan 2', title: 'Unggah rapor', text: 'Seleksi rapor terasa nyata di layar.', mood: 'up' },
          { at: 'Potongan 3', title: 'Kertas dibaca ulang', text: '“Oh, yang itu nggak usah.”', tag: 'dicoret' }) },
      { id: 'jangan', title: 'Dua reaksi yang sebaiknya ditahan', body:
        p('Reaksi pertama adalah membela kertasnya. “Tapi kemarin katanya perlu.” Kalimat itu benar, dan akibatnya orang belajar bahwa mencoret sesuatu akan membuatmu tersinggung. Lain kali ia akan diam, dan kamu mengerjakan hal yang tidak dipakai.',
          'Reaksi kedua adalah mencoret terlalu cepat. Kamu begitu lega sampai langsung merobek kertasnya. Padahal satu orang yang berkata “nggak usah” belum tentu berbicara atas nama semua. Mungkin guru di ruangan sebelah berencana memakai nomor kursi itu untuk tes wawancara.',
          'Ada godaan ketiga yang lebih samar, yaitu mengerjakannya diam-diam karena kodenya sudah telanjur terbayang menarik. Tidak ada yang meminta, tidak ada yang akan memakai, dan suatu hari seseorang harus merawatnya.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah kalimat itu', body:
        p('Pakai waktunya untuk mengubah tawa kecil menjadi keputusan yang bisa dipegang.') +
        chat('Memastikan tanpa mempersulit', 'Dua pertanyaan pendek sudah cukup untuk membedakan “tidak perlu” dan “belum perlu”.',
          { who: 'Panitia', text: 'Tahun ini seleksinya pakai rapor. Kartu ujian nggak usah.' },
          { who: 'Kamu', text: 'Siap. Ada orang lain yang memakai kartu itu untuk hal lain?', me: true },
          { who: 'Panitia', text: 'Hmm, satpam di gerbang. Tapi mereka cukup daftar nama.' },
          { who: 'Kamu', text: 'Oke, daftar nama per hari. Kartunya dicoret, atau ditunda ke tahun depan?', me: true },
          { who: 'Panitia', text: 'Coret saja.' }) +
        p('Perhatikan hasilnya. Kebutuhan satpam muncul, ukurannya jauh lebih kecil daripada kartu ujian, dan sekarang ada kalimat yang jelas: ' + b('dicoret') + ', siapa yang memutuskan, dan mengapa. Tulis ketiganya di tiket sebelum menutupnya. Tahun depan seseorang akan bertanya, dan catatan satu baris menghemat rapat satu jam.') },
      { id: 'sisa', title: 'Periksa apa yang ikut lepas', body:
        p('Potongan yang dicoret kadang meninggalkan benang. Apakah formulir pendaftaran meminta pas foto hanya untuk dicetak di kartu? Kalau ya, orang tua murid tidak perlu lagi mengunggahnya. Apakah ada kolom nomor kursi yang disiapkan di data?',
          'Rapikan yang terlihat pemakai lebih dulu. Satu kotak isian yang hilang adalah hadiah untuk ratusan orang tua. Kolom kosong di dalam data bisa menyusul bersama perubahan berikutnya.',
          'Kabari juga rekan yang mungkin sudah memulai sebagian. Tidak ada yang lebih menjengkelkan daripada menyelesaikan contoh kartu pada sore hari, lalu tahu dari percakapan makan siang bahwa kartunya batal sejak pagi.') },
      { id: 'pancing', title: 'Jangan menunggu keberuntungan', body:
        p('Tawa kecil tadi datang kebetulan. Kamu bisa mengundangnya. Setiap kali satu potongan selesai dicoba, tunjuk sisa daftarnya dan bertanya: ' + b('“Setelah memakai yang ini, mana yang ternyata tidak perlu?”'),
          'Susunan kalimatnya penting. “Masih perlu semua?” mendorong orang menjawab ya. Kata “ternyata” memberi ruang untuk berubah pikiran tanpa kehilangan muka.',
          'Kadang jawabannya memang semua masih perlu, dan kamu melanjutkan ke kertas keempat dengan tenang. Tetapi sesekali ada yang menunjuk dinding dan tertawa. Biarkan ia tertawa. Kamu baru saja mendapat beberapa hari yang tadinya sudah terjual.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w07-27-potong-tipis-sampai-tembus',
    title: 'Potong Tipis, tetapi Tembus sampai ke Bawah',
    excerpt: 'Irisan yang baik membawa sedikit dari setiap lapisan. Pahami kenapa irisan tegak menguji hal yang tidak bisa diuji lapisan, dan kapan ia menyesatkan.',
    tags: ['Pemecahan tugas', 'Arsitektur'],
    lead: 'Beri seseorang lapisan krim saja, dan ia tidak akan tahu rasa kuenya. Hal yang sama berlaku ketika kamu meminta orang menilai tabel basis data.',
    sections: [
      { id: 'arah', title: 'Arah pisau menentukan isi potongan', body:
        p('Ambil fitur ulasan produk di toko online. Ada data yang menyimpan ulasan, ada server yang menerimanya, ada layar yang menampilkannya. Pisau mendatar menghasilkan tiga tiket: satu per lapisan. Pisau tegak menghasilkan potongan seperti “pembeli bisa menulis satu ulasan teks” yang membawa sedikit data, sedikit server, dan sedikit layar.',
          'Banyak tim menyebutnya irisan vertikal. Namanya tidak penting. Yang perlu diingat adalah ujiannya: ' + b('begitu satu potongan selesai, apakah ada orang yang keadaannya berubah?') + ' Pada pisau mendatar, jawabannya baru “ya” setelah tiket ketiga.') },
      { id: 'lapisan', title: 'Apa yang dibawa tiap lapisan', body:
        stack('Isi irisan “satu ulasan teks”', 'Setiap lapisan sengaja dibuat setipis kebutuhan kalimatnya.',
          { name: 'Layar', does: 'Satu kotak teks dan tombol kirim', without: 'Tidak ada yang bisa mencoba.' },
          { name: 'Aturan', does: 'Hanya yang pernah membeli boleh menulis', without: 'Ulasan bisa diisi siapa saja.' },
          { name: 'Data', does: 'Produk, penulis, isi, waktu', without: 'Ulasan hilang setelah halaman ditutup.' }) +
        p('Bintang, foto, balasan penjual, dan urutan “paling membantu” tidak ada di sana. Semuanya bisa menjadi irisan sendiri. Aturan soal siapa yang boleh menulis tetap ikut sejak pertama, karena tanpa itu potongannya tidak bisa dipercaya.') },
      { id: 'kenapa', title: 'Kesalahan suka tinggal di sambungan', body:
        p('Kekuatan irisan tegak datang dari satu kenyataan yang sering terlihat di proyek: tiap lapisan bisa benar sendiri-sendiri, lalu salah ketika bertemu. Layar mengirim tanggal dengan format satu, server mengharapkan format lain. Server menolak teks panjang, layar tidak punya tempat untuk menampilkan penolakan itu.',
          'Pisau mendatar menunda semua pertemuan sampai akhir. Kesalahan sambungan lalu datang serentak, dan sulit menebak mana yang menyebabkan mana. Pisau tegak memaksa pertemuan itu terjadi pada potongan pertama, ketika kodenya baru sedikit dan penyebabnya mudah dicari.',
          'Ada akibat lain yang menyenangkan. Setelah irisan pertama selesai, jalannya sudah ada. Cara menyimpan, cara menampilkan galat, cara merilis, semuanya sudah pernah dilewati sekali. Irisan berikutnya tinggal menumpang.',
          'Karena itu irisan pertama wajar terasa lama. Sebagian besar waktunya habis untuk membuka jalan, dan ongkos tersebut tidak terulang sebesar itu pada ulasan berfoto atau balasan penjual.') +
        table(['Yang diuji', 'Setelah lapisan pertama', 'Setelah irisan pertama'],
          ['Format data antarbagian', 'Belum', 'Sudah'],
          ['Cara merilis', 'Belum', 'Sudah'],
          ['Pesan saat gagal', 'Belum', 'Sudah, satu kasus'],
          ['Kerapian satu bagian', 'Sangat rapi', 'Secukupnya']) },
      { id: 'lain', title: 'Contoh dari dapur katering', body:
        p('Seorang juru masak menerima pesanan seratus kotak nasi untuk acara kantor. Ia bisa memasak semua nasi, lalu semua lauk, lalu semua sambal, dan menyatukannya di akhir. Sebelum itu, juru masak yang hati-hati menyiapkan satu kotak lengkap dan mencicipinya.',
          'Dari satu kotak itu ia tahu lauknya terlalu lebar untuk sekatnya, kuahnya merembes ke kerupuk, dan sambalnya butuh wadah sendiri. Tidak satu pun terlihat dari panci besar.',
          'Contoh ini juga menunjukkan batasnya. Setelah kotak pertama beres, ia tidak memasak kotak kedua sampai keseratus satu per satu. Untuk pekerjaan yang berulang dan sudah dipahami, mengelompokkan per jenis jauh lebih hemat. Irisan tegak paling berharga ketika ada hal yang belum kamu ketahui.',
          'Pada perangkat lunak, hal yang belum diketahui biasanya lebih banyak daripada dugaan awal, sebab hampir tidak ada orang yang membuat fitur persis sama dua kali.') },
      { id: 'sesat', title: 'Saat irisannya tampak tegak, padahal tidak', body:
        ul(b('Berhenti di data palsu.') + ' Layarnya jalan, jawabannya ditempel di kode. Itu gambar yang bisa diklik, sambungannya belum teruji.',
          b('Terlalu tebal.') + ' “Pembeli bisa memakai fitur ulasan” memang menyebut hasil, tetapi isinya masih enam potongan.',
          b('Tipis di tempat yang salah.') + ' Pemeriksaan hak akses dihilangkan supaya cepat. Itu lubang, dan tidak termasuk penyederhanaan.',
          b('Dipaksakan pada pekerjaan dalam.') + ' Mengganti mesin pencarian mungkin tidak mengubah apa pun di layar. Sebut saja tujuannya dengan jujur dan ukur dengan cara lain.') +
        p('Tim yang anggotanya terbagi menurut keahlian juga akan merasakan gesekan. Satu irisan membutuhkan beberapa orang sekaligus, sehingga mereka perlu mengerjakannya berdekatan. Itu perubahan cara bekerja, dan ukurannya tidak sekecil mengganti judul tiket.') },
      { id: 'uji', title: 'Ujian cepat di papanmu', body:
        p('Ambil tiga tiket teratas dan tutup dua di antaranya dengan tangan. Kalau hanya tiket yang tersisa itu yang selesai, apa yang berubah bagi pemakai? Kalau jawabannya selalu “belum ada, tunggu yang lain”, pisaumu masih mendatar.',
          'Cobalah memutarnya sekali saja, pada fitur yang kecil. Sesudah satu irisan sampai ke bawah, kamu akan punya sesuatu yang jarang dimiliki proyek pada pekan pertamanya: orang yang sudah mencicipi semuanya sekaligus.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w07-28-membongkar-ulang-tanda-salah-rencana',
    title: 'Mitos: Membongkar Ulang Tandanya Salah Rencana',
    excerpt: 'Tabel yang dibuat beberapa hari lalu harus berubah lagi, dan rasanya seperti gagal. Bedakan bongkaran yang sehat dari yang memang perlu dicegah.',
    tags: ['Basis data', 'Perencanaan'],
    lead: 'Kolom yang kamu beri nama dengan hati-hati pada hari Senin harus dipecah dua pada hari Kamis. Refleksnya langsung datang: “Harusnya kupikirkan dari awal.”',
    sections: [
      { id: 'asal', title: 'Dari mana rasa bersalah itu datang', body:
        p('Mitos ini meminjam akal sehat dari dunia fisik. Tukang yang membongkar dinding baru memang membuang semen, bata, dan upah. Mengukur dua kali sebelum memotong kayu adalah nasihat yang bagus karena kayunya tidak bisa disambung lagi.',
          'Kode berbeda. Bahan yang terbuang kecil, sedangkan pengetahuan yang didapat dari versi pertama tetap tinggal. Yang mahal pada kode adalah jumlah bagian lain yang sudah bergantung padanya. Dinding yang dibongkar sebelum ada yang menyandarkan lemari hanya meninggalkan debu.',
          'Jadi pertanyaan yang tepat setelah menemukan perubahan adalah ' + b('berapa banyak yang sudah bersandar di sini?') + ' Rasa malu tidak menjawab pertanyaan itu.') },
      { id: 'contoh', title: 'Satu kolom di bank sampah', body:
        p('Sebuah bank sampah mencatat setoran warga. Potongan pertama: petugas bisa mencatat satu setoran. Kamu membuat kolom ' + c('berat') + ' dan ' + c('jenis') + '. Potongan kedua: warga bisa melihat saldonya. Saat itulah ketahuan bahwa sekali datang, warga membawa plastik, kertas, dan botol sekaligus, dengan harga masing-masing.',
          'Satu setoran ternyata punya beberapa barang. Tabelnya harus dipecah.') +
        range('Seberapa luas perubahannya', 'Angka contoh, untuk membandingkan jangkauan perubahan yang sama pada dua waktu.', 'bagian', 12,
          { name: 'Baru ada satu layar', from: 1, to: 2, note: 'tabel dan formulirnya' },
          { name: 'Sudah ada seluruh modul', from: 8, to: 12, note: 'saldo, laporan, harga, cetak' }) +
        p('Pekerjaannya serupa pada kedua waktu. Yang berbeda adalah berapa banyak tempat yang ikut percaya pada anggapan lama. Membongkar lebih awal terasa seperti kerja dua kali, padahal kamu sedang membayar versi yang murah.') },
      { id: 'biaya-mitos', title: 'Yang terjadi kalau mitosnya dipercaya', body:
        p('Orang yang menganggap bongkaran sebagai kegagalan akan berusaha tidak pernah membongkar. Ia menempuh salah satu dari dua jalan.',
          'Jalan pertama: merancang sangat lama supaya semua kemungkinan tertampung. Tabel setoran diberi kolom cadangan, jenis yang serbaguna, dan pengaturan yang tidak pernah dipakai. Rancangannya siap untuk masa depan yang ia karang sendiri.',
          'Jalan kedua: membiarkan bentuk yang salah dan menambal di sekelilingnya. Berat plastik dan kertas digabung dalam satu teks, lalu dipisah lagi dengan kode setiap kali dibaca. Tambalan itu tidak pernah tercatat sebagai kegagalan, dan setiap fitur baru membayar bunganya.') +
        vs('Bongkar atau tambal', 'Ditambal', 'Dibongkar kecil',
          ['Terasa cepat hari ini', 'Terasa mundur hari ini'], ['Tiap fitur ikut repot', 'Repotnya sekali'], ['Orang baru bingung', 'Bentuk data jujur']) },
      { id: 'skrip', title: 'Bongkar dengan skrip yang tercatat', body:
        p('Ada satu syarat agar perubahan data tidak menjadi bencana: jangan mengubahnya dengan mengetik langsung di basis data. Tulis sebagai skrip migrasi yang disimpan bersama kode. Contoh sederhana untuk PostgreSQL:') +
        pre('-- 004_pecah_setoran.sql\nBEGIN;\nCREATE TABLE setoran_barang (\n  id         bigserial PRIMARY KEY,\n  setoran_id bigint NOT NULL REFERENCES setoran(id),\n  jenis      text NOT NULL,\n  berat_kg   numeric(8,2) NOT NULL\n);\nINSERT INTO setoran_barang (setoran_id, jenis, berat_kg)\n  SELECT id, jenis, berat FROM setoran;\nCOMMIT;') +
        p('Kolom lama sengaja belum dihapus di sini. Pindahkan dulu semua kode yang membacanya, pastikan jumlah datanya cocok, lalu hapus lewat skrip berikutnya. Dengan urutan itu, versi aplikasi yang lama tidak langsung rusak saat versi baru dirilis.',
          'Skrip bisa diulang di laptop rekanmu, di server uji, dan di server utama. Perubahan yang diketik tangan hanya terjadi di satu tempat, lalu dilupakan. Untuk data sungguhan, siapkan cadangan dan coba dulu pada salinannya.') },
      { id: 'benar', title: 'Kapan rasa bersalahnya tepat', body:
        p('Mitos ini kadang benar, dan ada baiknya kamu bisa mengenalinya.') +
        ul('Hal yang sama dibongkar berkali-kali dengan alasan yang serupa. Mungkin ada satu orang yang seharusnya ditanya sejak awal.',
          'Informasinya sudah tertulis di catatan, hanya tidak dibaca. Belajar dari pemakai itu wajar, melewatkan yang sudah disampaikan sebaiknya diperbaiki.',
          'Yang dibongkar adalah sesuatu yang dipakai pihak luar, misalnya format data untuk mitra. Mereka ikut membayar setiap perubahanmu.',
          'Perubahannya menyangkut uang atau catatan resmi yang tidak boleh berganti arti di tengah jalan.') +
        p('Untuk dua yang terakhir, berpikir lebih lama di depan adalah pilihan yang murah.') },
      { id: 'ganti', title: 'Kalimat pengganti', body:
        p('Saat rekanmu bertanya kenapa tabelnya berubah lagi, coba jawab dengan apa yang dipelajari: “Setelah warga mencoba, ketahuan satu setoran bisa berisi beberapa jenis.” Jawaban itu menjelaskan sebab, dan tidak butuh permintaan maaf.',
          'Lalu lihat catatanmu setelah beberapa potongan. Bongkaran yang sehat makin lama makin kecil karena bentuk datanya makin dekat dengan kenyataan. Kalau ukurannya tetap besar, itulah saatnya duduk sebentar dan merancang ulang dengan tenang.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w07-29-tulis-ulang-tiket-satu-pola',
    title: 'Menulis Ulang Tiket dengan Pola “Siapa Bisa Apa”',
    excerpt: 'Satu pola kalimat untuk mengubah tiket teknis menjadi hasil yang bisa dicoba. Dikerjakan penuh pada contoh penyewaan lapangan futsal, dari awal sampai urut.',
    tags: ['Penulisan tiket', 'Perencanaan'],
    lead: 'Kertas, pulpen, dan kalimat dengan dua ruang kosong: “[siapa] bisa [melakukan apa].” Dengan itu, papan tugas yang isinya istilah teknis bisa dibaca orang yang membayarnya.',
    sections: [
      { id: 'sebelum', title: 'Papan sebelum disentuh', body:
        p('Contohnya sistem penyewaan lapangan futsal. Pemiliknya menerima pesanan lewat pesan singkat dan sering keliru mencatat jam. Papan tugas yang kamu warisi berisi empat tiket:') +
        ul('Buat tabel dan API jadwal', 'Integrasi pembayaran', 'Halaman admin', 'Notifikasi') +
        p('Semua terlihat seperti pekerjaan yang sah. Coba bacakan ke pemilik lapangan dan minta ia memilih yang paling penting. Kemungkinan besar ia akan bertanya, “API itu yang mana?” Papan ini tidak bisa dipakai untuk merundingkan apa pun dengannya.') },
      { id: 'pola', title: 'Langkah 1 dan 2: Isi polanya, lalu periksa', body:
        p(b('Langkah 1.') + ' Untuk setiap tiket, tanyakan siapa yang menunggu hasilnya dan apa yang akan ia lakukan. Tulis sebanyak mungkin kalimat tanpa menyaring. Satu tiket lama boleh melahirkan beberapa kalimat.') +
        table(['Tiket lama', 'Kalimat baru'],
          ['Buat tabel dan API jadwal', 'Penyewa bisa melihat jam kosong untuk satu hari'],
          ['Buat tabel dan API jadwal', 'Pemilik bisa mencatat satu pesanan'],
          ['Halaman admin', 'Pemilik bisa membatalkan satu pesanan'],
          ['Integrasi pembayaran', 'Penyewa bisa membayar uang muka'],
          ['Integrasi pembayaran', 'Pemilik bisa melihat siapa yang belum lunas'],
          ['Notifikasi', 'Penyewa bisa menerima pengingat sebelum main']) +
        p(b('Langkah 2.') + ' Periksa tiap kalimat. Pelakunya harus orang, kata kerjanya harus bisa diamati, dan bendanya sebaiknya tunggal. “Mengelola” dan “mendukung” terlalu kabur, ganti dengan perbuatan yang bisa kamu tonton. Kata “satu” di “satu pesanan” juga sengaja ditaruh. Ia menahan pikiranmu supaya tidak langsung melompat ke pesanan berulang sebulan penuh.') },
      { id: 'urut', title: 'Langkah 3: Urutkan menurut yang ditunggu', body:
        p('Letakkan kalimat paling ditunggu di atas, lalu periksa apakah ia membutuhkan kalimat lain. Penyewa baru bisa melihat jam kosong yang benar kalau pesanan yang ada sudah tercatat. Maka mencatat pesanan naik ke atas, atau sementara kamu mengisi jadwal sendiri.') +
        fig('Urutan setelah diperiksa', 'Yang disorot adalah titik pertama ketika orang luar ikut merasakan hasilnya.',
          row(node('Catat satu pesanan', 'Pemilik'), arr(), node('Lihat jam kosong', 'Penyewa', true), arr(), node('Batalkan pesanan', 'Pemilik'), arr(), node('Bayar uang muka', 'Penyewa'))) +
        p('Setelah dua potongan pertama, kesalahan mencatat jam sudah punya obatnya. Itulah masalah awal pemilik lapangan, dan uang muka belum menyentuhnya sama sekali.') },
      { id: 'buang', title: 'Langkah 4: Tanyakan mana yang bisa dibuang', body:
        p('Bawa daftar itu ke pemiliknya. Baca keras-keras, lalu ajukan dua pertanyaan dengan urutan ini:') +
        quote('“Mana yang paling kamu tunggu? Dan mana yang kalau tidak ada pun, usahamu tetap jalan?”') +
        p('Ia mungkin berkata bahwa pengingat sebelum main tidak perlu, karena penyewanya langganan dan saling mengingatkan di grup mereka sendiri. Kalimat itu dicoret dalam sepuluh detik. Dengan judul lama, “Notifikasi” akan tetap berada di papan karena tidak ada yang tahu cukup banyak untuk membantahnya.',
          'Kalau semuanya dibilang perlu, minta ia menaruh satu kalimat di urutan terakhir. Yang terakhir tidak harus dibuang. Kamu hanya perlu tahu mana yang aman ditunda ketika waktu menyempit.') },
      { id: 'bukti', title: 'Langkah 5: Tambahkan cara mencobanya', body:
        p('Lengkapi setiap kalimat dengan satu baris percobaan dan satu baris batas. Tiket jadinya cukup pendek:') +
        pre('Judul : Penyewa bisa melihat jam kosong untuk satu hari\nCoba  : buka tanggal 12, jam 19.00 yang sudah\n        dipesan tidak muncul sebagai kosong\nBelum : memesan langsung dari halaman ini') +
        p('Baris “Coba” membuat orang lain bisa memeriksa tanpa bertanya kepadamu. Baris “Belum” mencegah pertanyaan “kok tidak bisa pesan?” menjadi laporan kesalahan. Catatan teknis seperti nama tabel tetap boleh ada, tempatnya di bawah ketiga baris itu.') },
      { id: 'periksa', title: 'Yang tidak perlu dipaksa', body:
        p('Memperpanjang sertifikat domain, memperbarui pustaka, atau memasang cadangan harian tidak punya “siapa” yang wajar. Tulis pekerjaannya apa adanya dan sertakan akibat kalau tidak dilakukan. Pola ini adalah alat bantu, dan papan yang jujur boleh punya dua jenis kalimat.') +
        checks('Sebelum daftar barumu dipakai',
          'Setiap pelaku adalah orang atau peran yang bisa ditemui.',
          'Kata kerjanya bisa ditonton, tidak kabur seperti “mengelola”.',
          'Setiap kalimat punya satu baris cara mencobanya.',
          'Dua kalimat teratas sudah menyentuh masalah awal.',
          'Pemakai sudah ditanya mana yang bisa dibuang.',
          'Kalimat yang dicoret dicatat beserta alasannya.') +
        p('Mulailah dari satu tiket yang paling teknis judulnya. Kalau kamu kesulitan menemukan pelakunya, tanyakan kepada orang yang membuat tiket itu. Kesulitan tersebut sering menandakan bahwa hasilnya memang belum pernah dibicarakan.',
          'Jangan menulis ulang seluruh papan dalam satu malam. Rekanmu perlu ikut menyusun kalimatnya supaya besok mereka mengenali pekerjaannya sendiri.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w07-30-ke-arah-mana-pisau-timmu',
    title: 'Ke Arah Mana Pisau Timmu Biasa Memotong?',
    excerpt: 'Cara tim memecah pekerjaan jarang dipilih dengan sengaja. Telusuri dari mana kebiasaan itu berasal, apa gunanya, dan satu percobaan kecil untuk mengujinya.',
    tags: ['Refleksi', 'Kerja tim'],
    lead: 'Buka lima tiket terakhir yang selesai. Berapa yang bisa kamu jelaskan ke petugas kantin tanpa menyebut nama teknologi? Angkanya akan menemani sisa bacaan ini.',
    sections: [
      { id: 'bukti', title: 'Mulai dari bukti, tinggalkan dulu pendapat', body:
        p('Kalau ditanya langsung, hampir semua tim merasa bekerja menurut kebutuhan pengguna. Papan tugasnya sering bercerita lain. Karena itu, mulailah dari lima judul tadi dan kelompokkan.') +
        table(['Kalau kebanyakan berbunyi…', 'Pisau timmu mungkin…'],
          ['“Buat API pesanan kantin”', 'Mengikuti lapisan'],
          ['“Tugas bagian tampilan”', 'Mengikuti orang'],
          ['“Halaman menu”', 'Mengikuti layar'],
          ['“Siswa bisa memesan satu menu”', 'Mengikuti hasil'],
          ['“Lanjutan yang kemarin”', 'Belum ada pisaunya']) +
        p('Tidak ada baris yang otomatis memalukan. Pisau yang mengikuti layar, misalnya, sering cukup dekat dengan hasil. Yang dicari adalah gambaran jujur tentang kebiasaan, supaya pertanyaan berikutnya punya pijakan.') },
      { id: 'asal', title: 'Siapa yang memilih cara itu?', body:
        p('Kemungkinan besar tidak ada. Kebiasaan memotong biasanya tumbuh dari keadaan. Coba cari akarnya pada tim yang kamu kenal.') +
        ul(b('Susunan orangnya.') + ' Ada bagian server dan bagian tampilan, masing-masing dengan atasan sendiri. Tiket pun terbelah tepat di garis itu.',
          b('Alatnya.') + ' Kolom di papan tugas meminta “komponen”, jadi orang mengisi komponen.',
          b('Cara menilai.') + ' Kalau yang dihitung adalah jumlah tiket per orang, tiket akan dibentuk supaya bisa selesai sendirian.',
          b('Kebiasaan lama.') + ' Dulu ada proyek yang berhasil dengan cara itu, dan tidak ada yang memeriksanya lagi.') +
        p('Jawaban ini menentukan siapa yang perlu diajak bicara. Kalau akarnya kolom di alat, kamu bisa mengubahnya sore ini. Kalau akarnya susunan orang, percakapannya lebih panjang dan bukan hanya milikmu. Pengamatan lama yang dikenal sebagai Hukum Conway bahkan menyebut bahwa rancangan sistem cenderung meniru cara organisasi berkomunikasi.') },
      { id: 'tunggu', title: 'Di mana pekerjaan biasa menunggu?', body:
        p('Pilih satu fitur yang baru rilis dan ikuti perjalanannya. Tanyakan kapan ia dikerjakan, dan kapan ia hanya duduk menunggu bagian lain.') +
        story('Contoh perjalanan fitur pesan kantin', 'Ganti dengan harimu sendiri. Cari jeda, jangan cari siapa yang lambat.',
          { at: 'Senin', title: 'API selesai', text: 'Pembuatnya pindah ke pekerjaan lain.', mood: 'up' },
          { at: 'Selasa', title: 'Menunggu', text: 'Orang tampilan masih memegang tiket lama.', mood: 'down' },
          { at: 'Kamis', title: 'Layar mulai dibuat', text: 'Satu isian ternyata tidak dikirim oleh API.' },
          { at: 'Jumat', title: 'Kembali ke server', text: 'Pembuat API harus mengingat lagi.', mood: 'down' }) +
        p('Kalau jedanya kebanyakan terjadi di antara dua orang, arah pisaumu ikut menyumbang. Kalau jedanya terjadi karena menunggu keputusan pemakai, memutar pisau tidak akan banyak menolong. Kamu butuh orang yang bisa memutuskan.') },
      { id: 'guna', title: 'Apa gunanya cara yang sekarang?', body:
        p('Sebelum mengusulkan perubahan, hargai dulu yang ada. Memotong menurut lapisan membuat orang mendalami satu bidang, menjaga keseragaman, dan memudahkan membagi kerja kepada orang baru. Kalau kamu mengubahnya, ketiganya perlu tempat baru.',
          'Tanyakan juga kepada rekan yang paling nyaman dengan cara lama: “Bagian mana yang akan jadi lebih sulit buatmu?” Jawabannya sering praktis. Mungkin ia belum pernah menyentuh kode tampilan, atau khawatir dinilai lambat saat mengerjakan hal asing.',
          'Dengarkan sampai selesai sebelum menawarkan jalan keluar. Kekhawatiran yang disebut di depan bisa dirancang solusinya, sedangkan yang disimpan akan muncul sebagai percobaan yang gagal tanpa sebab jelas.',
          'Bandingkan dengan cara memotong yang kamu inginkan. Bisa jadi keduanya hidup berdampingan: fitur baru dipotong menurut hasil, perawatan sistem tetap menurut bagian.') },
      { id: 'arti', title: 'Membaca jawabanmu', body:
        ul(b('Judulnya teknis, dan jedanya panjang.') + ' Ini calon terkuat untuk percobaan. Ada masalah nyata yang bisa membaik.',
          b('Judulnya teknis, tetapi alirannya lancar.') + ' Mungkin timmu kecil dan semua orang tahu tujuannya. Cukup tambahkan satu baris hasil di setiap tiket.',
          b('Judulnya berupa hasil, tetapi lama selesai.') + ' Arahnya sudah benar, ukurannya terlalu besar.',
          b('Kamu bekerja sendirian.') + ' Kamu bebas mengubah arah kapan saja. Periksa apakah kamu punya kebiasaan membereskan satu lapisan karena di situlah kamu paling nyaman.') },
      { id: 'langkah', title: 'Satu percobaan, satu fitur', body:
        p('Usulkan perubahan yang kecil dan bisa dibatalkan. Pilih satu fitur yang belum dimulai, lalu ajak satu orang dari tiap keahlian mengerjakannya berdampingan sampai satu orang bisa memakainya.') +
        quote('“Untuk fitur [nama], boleh kita coba potong menurut apa yang bisa dilakukan [pemakai]? Satu fitur saja. Setelah itu kita bandingkan dengan cara biasa, dan kalau lebih repot kita kembali.”') +
        p('Tentukan sebelum mulai apa yang akan dibandingkan: hari sampai pertama kali dicoba, jumlah bolak-balik, atau seberapa sering orang menunggu. Tanpa itu, penilaian di akhir akan jatuh pada siapa yang paling pandai bercerita.',
          'Lalu buka lagi lima tiket terakhirmu beberapa waktu kemudian. Hitung ulang berapa yang bisa dijelaskan ke petugas kantin. Kalau angkanya naik satu saja, pisaumu sudah mulai berputar.') },
    ],
  },
];
