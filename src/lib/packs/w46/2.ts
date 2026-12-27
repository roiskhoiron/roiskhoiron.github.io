import { p, ul, ol, b, c, h3, quote, table, vs, checks, story, chat, receipt, quad, cycle, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w46-07-aku-harus-menemukan-sesuatu',
    title: '“Aku Harus Menemukan Sesuatu”',
    excerpt: 'Dorongan untuk selalu punya temuan membuat review penuh komentar kecil, sementara masalah yang akan dirasakan pengguna lewat begitu saja.',
    tags: ['Code Review', 'Kebiasaan Kerja'],
    lead: 'Komentar pertama soal nama variabel. Komentar kedua soal baris kosong. Pada komentar kelima kamu mulai merasa berguna, dan di situlah pemeriksaannya mulai melenceng.',
    sections: [
      { id: 'angka', title: 'Angka yang terasa menenangkan', body:
        p('Ada aplikasi pemesanan tiket bioskop, dan ada perubahan kecil pada denah kursinya. Kamu memeriksa. Di baris 14 ada nama ' + c('daftarKursi') + ', padahal kamu lebih suka ' + c('kursiTersedia') + '. Di baris 22 ada tiga baris yang bisa menjadi satu. Di baris 35 ada spasi yang menurutmu berlebih.',
          'Setengah jam kemudian jumlah komentarmu sembilan. Angka itu enak dilihat. Ia tampak seperti bukti bahwa kamu membaca dengan teliti dan pantas diberi kepercayaan.',
          'Sekarang baca ulang kesembilannya dan cari satu saja yang akan dirasakan penonton bioskop. Kalau tidak ada, ada yang perlu dipikirkan ulang.') },
      { id: 'keyakinan', title: 'Keyakinan di balik jumlah', body:
        p('Akar dari kebiasaan ini adalah satu kalimat yang jarang diucapkan: reviewer yang baik pasti menemukan kesalahan. Dari kalimat itu mengalir ketakutan yang masuk akal. Kalau kamu langsung setuju, orang mengira kamu tidak membaca, atau tidak mengerti.',
          'Begitu tugasmu berubah menjadi “harus ada temuan”, ukurannya ikut berubah. Kamu berhenti bertanya apakah denah kursinya bekerja, lalu mulai bertanya apa lagi yang bisa dikomentari. Pertanyaan kedua selalu punya jawaban, sebab tidak ada kode yang persis seperti tulisanmu sendiri.',
          'Yang paling mudah ditemukan adalah perbedaan selera. Selera terlihat langsung dari layar, tidak butuh menjalankan apa pun, dan tidak bisa dibantah dengan fakta. Karena itulah komentar jenis ini cepat sekali menumpuk.') +
        p('Ada penyebab lain yang lebih sederhana. Tidak ada yang pernah memberitahumu bahwa pulang dengan tangan kosong itu boleh. Di banyak tim, aturan tentang siapa yang harus menyetujui ditulis dengan rapi, sedangkan arti sebuah persetujuan dibiarkan ditebak sendiri oleh orang baru.') },
      { id: 'struk', title: 'Siapa yang membayar sembilan komentar', body:
        p('Menulis satu komentar kecil memakan belasan detik. Menerimanya jauh lebih lama. Penulis kode harus membuka barisnya, menebak seberapa serius maksudmu, mengubah, menjalankan ulang, lalu membalas.') +
        receipt('Struk untuk satu komentar selera', 'Contoh rincian. Kalikan dengan sembilan.', 'jauh lebih dari sebaris',
          ['Membaca dan menebak maksud', 'beberapa menit'],
          ['Mengganti nama di semua berkas', 'sebentar'],
          ['Menjalankan test lagi', 'menunggu'],
          ['Membalas “sudah, ya”', 'sebentar'],
          ['Risiko merusak yang sudah jalan', 'jarang, tapi mahal'],
          ['Perhatian yang terpakai', 'paling mahal']) +
        p('Baris terakhir pantas digarisbawahi. Saat sembilan hal datang dengan bobot yang tampak sama, penerimanya mengerjakan dari yang paling mudah. Kalau kebetulan ada satu temuan penting di antaranya, letaknya tenggelam di antrean.',
          'Komentar yang banyak juga gampang saling bertabrakan. Di satu tempat kamu meminta kode dipersingkat, di tempat lain diminta dijabarkan. Masing-masing terdengar wajar. Bersama-sama, penerimanya tidak tahu lagi kamu menginginkan apa.') },
      { id: 'terlewat', title: 'Yang tidak sempat dilihat', body:
        p('Perhatianmu terbatas. Setengah jam yang dipakai untuk menimbang nama variabel tidak dipakai untuk membuka denah kursinya. Padahal mungkin saja dua orang bisa memilih kursi yang sama, atau baris paling belakang terpotong di ponsel kecil.') +
        vs('Setengah jam yang sama', 'Mencari yang bisa dikomentari', 'Mencari yang bisa merugikan',
          ['Nama di baris 14', 'Kursi dipilih dua orang sekaligus'],
          ['Tiga baris menjadi satu', 'Waktu habis saat pembayaran'],
          ['Spasi berlebih', 'Denah di layar kecil'],
          ['Sembilan komentar', 'Satu temuan, atau persetujuan yang jelas']) +
        p('Kolom kanan lebih sulit karena menuntutmu menjalankan sesuatu, dan hasilnya bisa saja nihil. Kamu harus sanggup menerima kemungkinan bahwa tiga puluh menit berakhir dengan kalimat “kucoba, aman”. Itu hasil kerja yang lengkap.') },
      { id: 'ganti', title: 'Mengganti pertanyaannya', body:
        p('Kamu tidak perlu memaksa diri berhenti berkomentar. Cukup ganti pertanyaan yang memandumu. Dari “apa yang bisa kutemukan?” menjadi “apa yang bisa menyusahkan orang setelah ini dirilis?”',
          'Orang di sini berarti pengguna, juga rekan yang akan merawat kodenya. Nama variabel masih boleh masuk kalau memang menyesatkan. ' + c('daftarKursi') + ' yang isinya ternyata kursi terjual akan membuat orang berikutnya salah paham. Itu alasan sungguhan. Sekadar lebih suka nama lain tidak termasuk.') +
        p('Bagaimana dengan kerapian? Serahkan ke alat. Pemformat otomatis dan linter bisa mengurus spasi, tanda kutip, dan panjang baris dengan konsisten, tanpa membuat siapa pun merasa dikoreksi. Kalau ada aturan gaya yang benar-benar penting bagi timmu, sepakati sekali lalu masukkan ke pengaturan alatnya.') +
        quote('Sebelum menulis komentar pertama, buka fiturnya. Sesudah menulis komentar terakhir, hitung berapa yang masih akan kamu kirim kalau tidak ada orang lain yang melihat.') +
        p('Kalau setelah semua itu kamu masih ingin membicarakan selera, pilih tempat yang tepat. Obrolan makan siang atau diskusi teknis bulanan jauh lebih enak untuk bertukar kebiasaan menulis kode. Di sana tidak ada orang yang pekerjaannya tertahan menunggu perdebatan selesai.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w46-08-sembilan-komentar-fitur-belum-dibuka',
    title: 'Sembilan Komentar, dan Fiturnya Belum Pernah Dibuka',
    excerpt: 'Kamu hampir mengirim review yang panjang, lalu sadar belum mencoba fiturnya sama sekali. Begini cara menyelamatkan sepuluh menit berikutnya.',
    tags: ['Code Review', 'Pengujian'],
    lead: 'Kolom komentarmu penuh. Kamu bersandar dan melirik ponsel uji di samping laptop. Layarnya gelap sejak tadi.',
    sections: [
      { id: 'momen', title: 'Ponsel yang gelap', body:
        p('Yang sedang kamu nilai adalah fitur lacak posisi ojek di aplikasi antar barang. Penumpang bisa melihat titik pengemudinya bergerak di peta. Kamu sudah membahas nama fungsi, urutan impor, dan sebuah komentar yang salah ketik. Tinggal menekan Kirim.',
          'Lalu matamu jatuh ke ponsel itu. Kamu punya sembilan pendapat tentang sebuah peta yang belum pernah kamu lihat.',
          'Rasanya seperti menulis ulasan panjang tentang rumah makan setelah membaca menunya di depan pintu. Semua yang kamu tulis mungkin benar. Tidak satu pun tentang makanannya.') },
      { id: 'terjadi', title: 'Apa yang sedang terjadi', body:
        p('Kamu tidak malas. Setengah jam barusan itu kerja sungguhan. Masalahnya, layar review menyodorkan baris kode, sehingga pikiranmu menilai apa yang tersedia di depan mata. Menjalankan aplikasi butuh langkah tambahan: mengambil cabang, menunggu pemasangan, menyiapkan akun. Setiap langkah kecil itu membuat pilihan “nanti saja” terdengar masuk akal.',
          'Setiap komentar yang terkirim juga memberi rasa maju. Setelah beberapa buah, berhenti untuk membuka aplikasi terasa seperti mengganggu kelancaran, padahal justru di sanalah pemeriksaannya dimulai.') +
        p('Ada juga alasan yang agak memalukan untuk diakui: kamu tidak tahu cara menjalankannya. Mungkin petunjuknya usang, mungkin akun ujinya milik orang lain. Katakan saja. Kalau kamu kesulitan, reviewer berikutnya akan kesulitan juga, dan petunjuk yang diperbaiki hari ini akan membuat banyak orang lebih rajin mencoba.') },
      { id: 'tanda', title: 'Tanda-tanda lebih awal', body:
        p('Kalau kamu bisa mengenali polanya di komentar ketiga, kamu menghemat enam sisanya. Perhatikan hal-hal ini:') +
        table(['Yang kamu lihat', 'Artinya'],
          ['Semua komentar menunjuk satu baris', 'Belum ada yang tentang alur atau layar'],
          ['Tidak ada kata “saat” atau “ketika”', 'Belum ada kejadian yang kamu saksikan'],
          ['Kamu belum tahu akun ujinya', 'Aplikasinya memang belum dibuka'],
          ['Kamu sudah lupa nama fiturnya', 'Kamu menilai teks, bukan perubahan']) +
        p('Tanda kedua paling gampang dicek. Cari kata “saat” di komentarmu. Orang yang sudah mencoba sesuatu hampir selalu memakainya: “saat pengemudinya berhenti”, “saat peta digeser”.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Jangan kirim, dan jangan hapus dulu. Lakukan ini:') +
        ol(b('Simpan komentarnya sebagai draf.') + ' Hampir semua alat review bisa menahan komentar sampai kamu siap mengirim semuanya sekaligus.',
          b('Nyalakan ponselnya.') + ' Kalau lingkungan ujinya sulit disiapkan, minta penulisnya berbagi layar lima menit. Itu lebih cepat daripada menyerah.',
          b('Ikuti jalan pengguna dari awal.') + ' Pesan ojek, tunggu pengemudi, lihat titiknya bergerak, sampai perjalanan selesai.',
          b('Ganggu sekali.') + ' Matikan lokasi di tengah jalan, atau kunci layar satu menit lalu buka lagi.') +
        story('Yang muncul begitu layarnya menyala', 'Contoh hasil percobaan untuk fitur lacak posisi.',
          { at: 'Menit 2', title: 'Titik bergerak', text: 'Pengemudi mendekat dengan mulus.', tag: 'aman', mood: 'up' },
          { at: 'Menit 5', title: 'Layar dikunci', text: 'Setelah dibuka lagi, titiknya diam di posisi lama.', tag: 'temuan', mood: 'down' },
          { at: 'Menit 7', title: 'Ditunggu', text: 'Tidak ada keterangan bahwa posisinya sudah basi.', tag: 'berbahaya', mood: 'down' },
          { at: 'Menit 9', title: 'Dibuka ulang', text: 'Posisi kembali benar setelah aplikasi ditutup.', tag: 'petunjuk', mood: 'up' }) +
        p('Penumpang yang melihat titik diam akan menelepon pengemudi, membatalkan, atau menunggu di sisi jalan yang keliru. Satu temuan ini lebih berharga daripada seluruh isi drafmu.') },
      { id: 'draf', title: 'Kembali ke sembilan draf', body:
        p('Baca lagi komentar lamamu setelah tahu soal titik yang membeku. Biasanya sebagian besar langsung terasa ringan. Yang masih punya alasan boleh ikut dikirim, sisanya hapus. Letakkan temuan dari ponsel di paling atas supaya tidak tenggelam.') +
        chat('Yang akhirnya dikirim', 'Pendek, dan yang terpenting datang lebih dulu.',
          { who: 'Kamu', text: 'Saat layar dikunci semenit lalu dibuka, titik pengemudi diam di posisi lama tanpa keterangan.', me: true },
          { who: 'Kamu', text: 'Alur biasa dari pesan sampai selesai sudah kucoba, aman.', me: true },
          { who: 'Penulis kode', text: 'Oh, sambungannya putus saat layar terkunci. Terima kasih, aku tidak kepikiran.' }) +
        p('Menghapus delapan komentar yang sudah ditulis memang agak menyakitkan. Anggap saja ongkos latihan. Penerimanya tidak akan pernah tahu kamu menulisnya, dan ia akan berterima kasih untuk alasan yang tepat.') },
      { id: 'lain', title: 'Kalau sudah telanjur terkirim', body:
        p('Kamu masih bisa membetulkannya. Tulis satu pesan: “Komentarku tadi dari membaca saja. Barusan kucoba di ponsel dan menemukan ini. Tolong dahulukan yang ini, yang lain boleh diabaikan.” Penulisnya akan lega karena punya urutan.',
          'Untuk berikutnya, ubah urutan benda di mejamu. Nyalakan ponsel uji sebelum membuka halaman perbandingan. Kedengarannya sepele, dan justru karena sepele ia mudah dilakukan setiap kali.',
          'Tentu ada perubahan yang tidak punya layar, seperti skrip laporan malam. Di sana, padanannya adalah menjalankan skripnya dengan data contoh atau melihat keluaran test. Intinya sama: saksikan satu hasil sebelum berpendapat.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w46-09-komentar-untuk-dirimu-sendiri',
    title: 'Komentar yang Diam-Diam Kamu Tulis untuk Dirimu Sendiri',
    excerpt: 'Sebagian komentar review memperbaiki kode, sebagian lagi memperbaiki citra penulisnya. Pelajari satu ujian sederhana untuk membedakannya.',
    tags: ['Komunikasi', 'Code Review'],
    lead: 'Setiap komentar punya alamat. Kadang alamatnya tertulis nama rekanmu, padahal surat itu sebenarnya kamu kirim kepada orang yang menilaimu.',
    sections: [
      { id: 'alamat', title: 'Dua alamat dalam satu kotak teks', body:
        p('Kolom komentar terlihat oleh semua orang. Penulis kode membacanya, begitu juga pimpinan tim, rekan lain, dan siapa pun yang membuka riwayatnya tahun depan. Karena penontonnya banyak, sebuah komentar bisa mengerjakan dua tugas sekaligus: menolong penerimanya dan menunjukkan sesuatu tentang pengirimnya.',
          'Tugas kedua tidak selalu buruk. Reviewer baru memang perlu membangun kepercayaan. Kesulitan muncul saat tugas kedua berjalan sendirian, yaitu ketika komentar itu tidak menolong siapa pun selain citra pengirimnya.') +
        anatomy('Satu komentar yang salah alamat', 'Bacalah sebagai penerima yang harus mengerjakan sesuatu setelahnya.',
          ['Kalau di kantorku dulu,', 'menunjukkan pengalaman pengirim'],
          ['pola seperti ini biasanya sudah ditinggalkan,', 'memberi penilaian tanpa akibat yang jelas'],
          ['tapi terserah kamu.', 'melepas tanggung jawab atas isinya']) +
        p('Penerima selesai membaca dan tidak tahu harus berbuat apa. Ia tahu kamu pernah bekerja di tempat lain. Itu saja.') },
      { id: 'ujian', title: 'Ujian tanpa penonton', body:
        p('Prinsipnya bisa dipakai sebagai satu pertanyaan: ' + b('kalau komentar ini hanya dibaca oleh penerimanya, dan tidak ada orang lain yang tahu aku menulisnya, apakah aku masih akan mengirimnya?'),
          'Komentar tentang tombol yang menagih dua kali akan tetap kamu kirim, bahkan lewat pesan pribadi, bahkan tanpa nama. Komentar tentang selera penamaan biasanya langsung kehilangan daya tarik begitu penontonnya pergi.',
          'Ujian ini bekerja karena memisahkan nilai isi dari nilai penampilan. Selama penonton masih ada, keduanya tercampur dan sulit kamu rasakan bedanya. Begitu penontonnya dihapus dari bayangan, yang tersisa hanya manfaatnya bagi satu orang.') +
        p('Kamu bisa menjalankannya dalam beberapa detik per komentar. Kuncinya, jawab dengan cepat sebelum pikiranmu sempat menyusun pembenaran. Jawaban pertama biasanya yang jujur.') },
      { id: 'penerima', title: 'Mengapa penting bagi penerimanya', body:
        p('Kamu tahu mana komentarmu yang serius dan mana yang sambil lalu. Penerimanya tidak punya informasi itu. Setiap kalimat yang masuk harus ia baca, pikirkan, dan balas, apalagi kalau ia orang baru yang tidak enak mengabaikan siapa pun.',
          'Jadi sebuah komentar adalah permintaan atas waktu orang lain. Permintaan itu wajar kalau hasilnya sepadan. Meminta waktu seseorang demi membuat dirimu tampak teliti adalah pertukaran yang tidak pernah ia setujui.') +
        quad('Komentar mana yang dikirim?', 'Kotak yang disorot hampir selalu layak dikirim.',
          ['Tetap dikirim tanpa penonton', 'Hanya enak kalau ditonton'], ['Mengubah hasil', 'Tidak mengubah'],
          [['Kirim', 'Bug, data, aturan tim'], ['Tulis ulang', 'Isinya penting, nadanya pamer'], ['Tanya langsung', 'Kamu ingin belajar'], ['Hapus', 'Selera dan cerita lama']], 0) +
        p('Kotak kanan atas menarik. Kadang sebuah komentar memang menunjuk masalah nyata, tetapi dibungkus dengan pembuktian diri: “Semua orang yang pernah mengurus pembayaran pasti tahu ini.” Simpan temuannya, buang bungkusnya.') +
        p('Sebaliknya, komentar yang alamatnya benar jarang terasa membebani, sekalipun meminta pekerjaan tambahan. Penerimanya bisa melihat siapa yang akan tertolong. Ia mengerjakannya demi pengguna itu, dan namamu tidak perlu disebut.') },
      { id: 'rapat', title: 'Pola yang sama di ruang rapat guru', body:
        p('Di sebuah rapat sekolah, seorang guru muda memaparkan rencana lomba. Satu orang berkata, “Dulu kami sudah pernah membuat yang lebih besar.” Orang lain berkata, “Tanggal itu bersamaan dengan ujian kelas enam. Aulanya dipakai.”',
          'Keduanya berbicara dengan nada yang sama dan mendapat anggukan yang sama. Hanya kalimat kedua yang menyelamatkan lombanya. Yang pertama mungkin tidak bermaksud buruk, tetapi pemaparnya pulang membawa rasa kecil hati tanpa membawa perbaikan.',
          'Kamu bisa melatih kepekaan ini di luar pekerjaan. Dalam rapat berikutnya, dengarkan komentar yang muncul dan tebak alamatnya. Mengenali pada orang lain jauh lebih mudah, dan pelan-pelan telingamu akan menangkap hal yang sama dari mulutmu sendiri.') },
      { id: 'meleset', title: 'Kapan ujian ini meleset', body:
        p('Ada komentar yang sengaja ditulis untuk banyak pembaca, dan itu sah. Contohnya catatan alasan mengapa tim memilih menyimpan harga tanpa koma. Penulis kodenya sudah tahu, tetapi orang yang membuka riwayat ini tahun depan akan membutuhkannya. Sebutkan saja tujuannya: “Catatan untuk yang membaca nanti.”',
          'Pujian juga demikian. “Cara membagi berkasnya enak diikuti” memang menyenangkan bila dilihat orang lain, dan itu bagian dari gunanya. Pastikan saja pujiannya menunjuk sesuatu yang nyata, sehingga penerima tahu apa yang pantas diulang.',
          'Terakhir, jangan memakai ujian ini untuk membungkam diri. Rasa ragu orang baru sering berbisik, “Ah, ini cuma supaya aku terlihat bekerja,” tentang temuan yang sebenarnya penting. Kalau ragu, kembali ke isinya. Bisakah kamu menyebut siapa yang terkena akibatnya? Kalau bisa, alamatnya sudah benar. Kirimlah.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w46-10-review-tanpa-komentar-dikira-malas',
    title: 'Nol Komentar Belum Tentu Nol Pekerjaan',
    excerpt: 'Review yang disetujui tanpa catatan sering dicap malas. Lihat apa yang sebenarnya membedakan persetujuan asal dan persetujuan yang bisa dipercaya.',
    tags: ['Code Review', 'Budaya Tim'],
    lead: 'Dua orang menyetujui perubahan yang sama tanpa satu komentar pun. Yang satu tidak membukanya. Yang lain mencoba empat keadaan. Dari luar, keduanya tampak kembar.',
    sections: [
      { id: 'masuk-akal', title: 'Mengapa kecurigaan ini masuk akal', body:
        p('Hampir setiap tim pernah mengalami persetujuan kilat. Perubahan besar dikirim, semenit kemudian ada tanda centang dan tulisan singkat “mantap”. Beberapa hari setelah rilis, masalahnya muncul, dan semua orang ingat centang itu.',
          'Pengalaman semacam ini meninggalkan aturan di kepala: ada komentar berarti dibaca, tidak ada komentar berarti dilewati. Aturan yang sederhana, mudah dilihat, dan sayangnya mengukur hal yang keliru.',
          'Komentar membuktikan bahwa seseorang menulis sesuatu. Ia tidak membuktikan bahwa fiturnya diperiksa. Lima catatan soal spasi bisa lahir tanpa pernah menjalankan apa pun.') +
        p('Ada juga warisan dari cara kita menilai kerja orang. Pekerjaan yang meninggalkan bekas lebih mudah dihargai. Mengecat dinding terlihat, memeriksa bahwa dindingnya kokoh tidak terlihat. Reviewer yang mencoba lalu diam mengerjakan hal kedua, dan tidak ada yang tahu kecuali ia mengatakannya.') },
      { id: 'akibat', title: 'Akibat kalau semua orang percaya', body:
        p('Begitu tim menilai reviewer dari jumlah catatan, orang akan menyediakan catatan. Perilaku mengikuti ukurannya, dan lingkaran yang tidak enak pun terbentuk.') +
        cycle('Lingkaran komentar paksaan', 'Setiap putaran membuat review semakin lama dan semakin jarang berguna.', 'Nol = malas',
          ['Takut dicap.', 'Reviewer mencari apa pun untuk ditulis.'],
          ['Komentar kecil.', 'Penulis kode mengubah hal yang sudah baik.'],
          ['Waktu habis.', 'Perubahan rapi pun butuh dua putaran.'],
          ['Penulis kebal.', 'Semua komentar dianggap basa-basi, termasuk yang penting.']) +
        p('Langkah keempat yang paling merugikan. Orang yang setiap hari menerima catatan tidak penting akan belajar membacanya sambil lalu. Suatu saat ada komentar tentang data pasien yang tertukar, dan ia diperlakukan sama seperti komentar tentang tanda kutip.',
          'Akibat lainnya jatuh pada penulis yang teliti. Ia sudah merapikan pekerjaannya supaya mudah disetujui, lalu tetap dihujani catatan. Lama-lama ia bertanya untuk apa bersusah payah.') },
      { id: 'pembeda', title: 'Pembeda yang sebenarnya', body:
        p('Kalau jumlah komentar tidak bisa dipakai, lalu apa? Lihat apa yang dilakukan reviewer ' + b('sebelum') + ' menekan setuju, dan apakah ia meninggalkan jejaknya.') +
        vs('Dua persetujuan tanpa keluhan', 'Bisu', 'Berisi',
          ['“Mantap.”', '“Disetujui. Kucoba stok nol dan sinyal mati, aman.”'],
          ['Tidak diketahui apa yang dilihat', 'Diketahui apa yang sudah dan belum dicoba'],
          ['Kalau ada bug, semua menebak', 'Kalau ada bug, pencarian dimulai dari yang belum dicoba'],
          ['Penulis merasa diabaikan', 'Penulis merasa ditemani']) +
        p('Contohnya aplikasi kasir warung, perubahan pada hitungan kembalian. Reviewer yang menulis “kucoba uang pas, uang lebih, dan uang kurang” memberikan informasi yang bisa dipakai kasirnya sekalipun. Tidak ada kritik di dalamnya, dan nilainya lebih tinggi daripada sederet saran penamaan.',
          'Jejak ini juga melindungimu. Saat ditanya mengapa kamu menyetujui, kamu tidak perlu mengingat-ingat. Jawabannya sudah tertulis.') },
      { id: 'tim', title: 'Mengubah kebiasaan di tim', body:
        p('Kalau kamu merasa timmu masih menghitung komentar, mulai dari dirimu sendiri. Tulis satu kalimat percobaan pada setiap persetujuan selama beberapa pekan, tanpa mengumumkan apa pun. Kebiasaan ini mudah ditiru karena pendek.',
          'Kalau kamu yang menerima persetujuan bisu, tanyakan dengan ringan: “Terima kasih. Sempat coba yang uangnya kurang? Aku agak khawatir di sana.” Pertanyaan itu memberi reviewer arah, tanpa menuduhnya malas.',
          'Kalau kamu memimpin tim, berhati-hatilah dengan laporan yang menampilkan jumlah komentar per orang. Angka itu gampang dikumpulkan dan gampang dimainkan. Tanyakan saja dalam obrolan: review mana bulan ini yang paling menolong, dan kenapa?') },
      { id: 'kapan', title: 'Kapan kecurigaannya benar', body:
        p('Mitos ini kadang tepat sasaran. Kalau perubahannya ratusan baris, menyentuh pembayaran, lalu disetujui dalam satu menit tanpa kata, kamu pantas bertanya. Begitu juga kalau orang yang sama selalu setuju tanpa jejak untuk perubahan apa pun.',
          'Perubahan yang sulit juga jarang lewat tanpa satu pertanyaan pun. Kalau kamu memeriksa alur baru yang rumit dan tidak punya apa-apa untuk ditanyakan, mungkin kamu belum benar-benar masuk ke dalamnya. Keheningan di sana sebaiknya kamu curigai pada dirimu sendiri lebih dulu.') +
        quote('Percayai persetujuan dari apa yang dicoba. Persetujuan tanpa keluhan yang menyebut percobaannya adalah kabar terbaik yang bisa diterima seorang penulis kode.') +
        p('Mulai dari yang paling dekat. Pada persetujuanmu berikutnya, tambahkan enam kata setelah “Disetujui”. Awali dengan “Kucoba”.') +
        p('Bedakan juga antara diam karena tidak ada masalah dan diam karena tidak berani. Kalau kamu melihat sesuatu yang mengganjal lalu menyetujui tanpa menyebutnya, timmu kehilangan informasi yang hanya kamu miliki. Tulis saja keraguannya sebagai pertanyaan pendek, walaupun kamu tetap setuju.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w46-11-saring-komentar-dengan-kata-karena',
    title: 'Saring Komentarmu dengan Satu Kata: “Karena”',
    excerpt: 'Cara menyaring draf review dalam lima menit, dikerjakan utuh pada tujuh komentar untuk fitur peminjaman alat di aplikasi laboratorium sekolah.',
    tags: ['Code Review', 'Checklist'],
    lead: 'Drafmu sudah penuh dan tombol Kirim menunggu. Luangkan lima menit untuk menyambung setiap komentar dengan satu kata, lalu lihat berapa yang masih berdiri.',
    sections: [
      { id: 'cara', title: 'Cara kerjanya', body:
        p('Ambil komentarmu, tambahkan “karena” di ujungnya, lalu selesaikan kalimatnya dengan jujur. Ujung kalimat itulah yang diperiksa, bukan komentarnya.') +
        ul('Ujungnya menyebut ' + b('pengguna') + ', ' + b('data') + ', ' + b('orang yang merawat') + ', atau ' + b('kesepakatan tim') + ': simpan.',
          'Ujungnya “aku biasanya begini” atau “lebih enak saja”: hapus.',
          'Ujungnya tidak ketemu: kamu sedang bertanya, atau kamu belum memeriksa. Cari tahu dulu.') +
        p('Kata “karena” dipilih sebab ia memaksa hubungan sebab akibat. “Sebaiknya diganti” bisa berdiri sendirian selamanya. “Sebaiknya diganti karena” langsung terdengar pincang kalau tidak ada lanjutannya.') },
      { id: 'draf', title: 'Tujuh komentar mentah', body:
        p('Sebuah sekolah punya aplikasi peminjaman alat laboratorium. Siswa memindai kode di mikroskop, memilih tanggal kembali, dan selesai. Kamu sudah mencoba fiturnya di ponsel, membaca kodenya, lalu menulis tujuh komentar.') +
        ol('Ganti nama ' + c('data') + ' menjadi ' + c('alatDipinjam') + '.',
          'Fungsi ini pakai bentuk panah saja.',
          'Tanggal kembali bisa dipilih sebelum tanggal pinjam.',
          'Bagian ini dipecah menjadi dua fungsi.',
          'Teks tombolnya “Submit”, padahal yang lain berbahasa Indonesia.',
          'Pecahan di nomor 4 sebaiknya tetap satu berkas, jangan ditambah fungsi.',
          'Kenapa daftar alat dimuat ulang setiap lima detik?') +
        p('Kalau dikirim begitu saja, penulisnya menerima tujuh perintah berbobot sama. Mari kita saring satu per satu.') },
      { id: 'saring', title: 'Menyambung ujungnya', body:
        table(['No', '“... karena”', 'Hasil'],
          ['1', 'ada tiga variabel bernama data di berkas ini, aku sempat tertukar', 'Simpan'],
          ['2', 'aku biasanya begitu', 'Hapus'],
          ['3', 'siswa bisa tercatat terlambat sejak detik pertama', 'Simpan, paling atas'],
          ['4', 'terasa panjang', 'Tahan dulu'],
          ['5', 'panduan teks tim memakai bahasa Indonesia', 'Simpan'],
          ['6', 'hmm, bertentangan dengan nomor 4', 'Hapus salah satu'],
          ['7', 'aku tidak tahu alasannya', 'Ubah menjadi pertanyaan']) +
        p('Nomor 1 menarik karena sekilas tampak seperti selera. Sambungannya menunjukkan sebaliknya: kamu sungguh-sungguh tertukar saat membaca. Itu pengalaman nyata seorang perawat kode, dan pantas disampaikan lengkap dengan ceritanya.',
          'Nomor 4 baru menghasilkan “terasa panjang”. Sebelum menghapus, tanya sekali lagi: panjang lalu kenapa? Kalau ternyata bagian itu mencampur pemeriksaan tanggal dan pengiriman data sehingga sulit diuji, alasannya sudah ketemu. Kalau tidak ada akibat yang bisa disebut, lepaskan.') +
        p('Nomor 7 pun sering disalahpahami. Tidak tahu alasannya tidak sama dengan menemukan kesalahan. Bisa jadi ada layar lain di laboratorium yang meminjam alat pada saat bersamaan, sehingga daftarnya memang perlu segar. Dengan bertanya, kamu mendapat jawaban tanpa menyuruh orang menghapus sesuatu yang penting.') },
      { id: 'tabrakan', title: 'Periksa yang saling bertabrakan', body:
        p('Nomor 4 dan 6 meminta dua hal yang berlawanan. Ini lebih sering terjadi daripada yang kita kira, karena komentar ditulis satu per satu sambil menggulir. Pada baris 30 kamu ingin kode lebih ringkas, pada baris 80 kamu ingin lebih rinci, dan kamu sudah lupa pada yang pertama.') +
        h3('Cara cepat menemukannya') +
        p('Baca semua komentar berurutan sebagai satu surat. Bayangkan kamu harus mengerjakan semuanya sore ini. Kalau setelah nomor 6 kamu bertanya, “Jadi dipecah atau tidak?”, penerimanya pasti bertanya hal yang sama.',
          'Pilih satu arah dan tulis alasannya. Kalau kamu sendiri belum bisa memilih, artinya kedua cara memang sama baiknya. Biarkan penulisnya yang menentukan, dan jangan sebutkan apa pun.') },
      { id: 'hasil', title: 'Yang akhirnya terkirim', body:
        p('Dari tujuh, tersisa empat. Urutannya berubah, dan alasannya ikut tertulis.') +
        quote('Tanggal kembali bisa dipilih sebelum tanggal pinjam. Saat kucoba, siswa langsung tercatat terlambat. Mungkin tanggal sebelumnya dimatikan saja?',
          'Teks tombol “Submit” berbeda dari panduan teks kita. Barangkali “Pinjam”?',
          'Ada tiga variabel bernama data di berkas ini dan aku sempat tertukar. Yang ini boleh dinamai alatDipinjam?',
          'Aku penasaran, kenapa daftarnya dimuat ulang tiap lima detik?') +
        p('Perhatikan bahwa kata “karena” tidak harus ikut tertulis. Tugasnya selesai di drafmu. Yang dikirim cukup alasannya, dengan bahasa yang wajar.') },
      { id: 'bekal', title: 'Daftar periksa dan batasnya', body:
        checks('Sebelum menekan Kirim',
          'Setiap komentar sudah kusambung dengan “karena”.',
          'Yang ujungnya selera sudah kuhapus.',
          'Tidak ada dua komentar yang saling bertentangan.',
          'Yang paling merugikan pengguna ada di urutan pertama.',
          'Aku tetap mengirim walaupun yang tersisa hanya satu.') +
        p('Saringan ini hanya sebaik kejujuranmu. Selera pintar menyamar: “karena lebih bersih”, “karena lebih modern”, “karena praktik terbaik”. Setiap kali ujungnya berupa kata sifat, tanya sekali lagi siapa yang terkena akibatnya.',
          'Untuk salah ketik di teks layar, kamu tidak perlu menyaring apa pun. Tulis kata yang benar dan lanjutkan harimu.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w46-12-berkomentar-supaya-terlihat-membaca',
    title: 'Pernah Berkomentar Hanya supaya Terlihat Membaca?',
    excerpt: 'Pertanyaan yang agak tidak nyaman tentang komentar yang kamu kirim demi citra, dan apa yang bisa diungkapnya tentang kebiasaan timmu.',
    tags: ['Refleksi', 'Budaya Tim'],
    lead: 'Jawaban jujurnya mungkin “pernah”, dan itu sama sekali tidak membuatmu reviewer yang buruk. Yang berguna adalah mencari tahu apa yang membuatmu merasa perlu melakukannya.',
    sections: [
      { id: 'aman', title: 'Mulai dengan rasa aman', body:
        p('Hampir semua orang yang bekerja dalam tim pernah berbicara supaya dianggap hadir. Mengangguk di rapat, mengulang pendapat orang lain, atau menambahkan satu catatan kecil di dokumen bersama. Kolom review hanya tempat yang paling mudah melihat jejaknya, sebab semuanya tersimpan.',
          'Jadi kerjakan bagian ini tanpa menghakimi diri. Kamu sedang mencari pola, dan pola hanya terlihat kalau kamu tidak buru-buru membela diri.') },
      { id: 'gali', title: 'Menggali lima belas komentar terakhir', body:
        p('Buka riwayat review dan ambil lima belas komentar terbarumu. Beri tanda pada setiap komentar dengan salah satu huruf ini:') +
        ul(b('T') + ' untuk yang menolong: ada akibat yang jelas bagi pengguna, data, atau perawat kode.',
          b('B') + ' untuk yang belajar: kamu bertanya karena sungguh ingin tahu.',
          b('H') + ' untuk yang hadir: alasan utamanya supaya ada yang tertulis.') +
        p('Kalau ragu antara T dan H, tanyakan apa yang akan terjadi bila komentar itu tidak pernah dikirim. Kalau jawabannya “tidak ada bedanya”, beri huruf H dan lanjutkan. Jangan berlama-lama di satu komentar.') +
        p('Ambil komentarnya berurutan dari yang terbaru, jangan pilih-pilih. Kalau kamu memilih, tanganmu akan otomatis mengambil yang membanggakan. Sediakan sekitar dua puluh menit, dan kerjakan sendirian supaya kamu tidak perlu menjelaskan huruf apa pun kepada orang lain.') },
      { id: 'baca', title: 'Membaca hasilnya', body:
        table(['Yang kamu temukan', 'Yang mungkin sedang terjadi'],
          ['Hampir semuanya T', 'Kebiasaanmu sehat. Periksa apakah kamu juga berani mengirim B.'],
          ['H terkumpul pada perubahan orang tertentu', 'Kamu ingin mengesankan orang itu, atau takut padanya.'],
          ['H muncul saat perubahannya terlalu besar', 'Kamu kewalahan dan memilih yang mudah dijangkau.'],
          ['H tersebar rata', 'Kamu mungkin merasa persetujuan polos tidak diterima di tim.'],
          ['Tidak ada B sama sekali', 'Bertanya terasa berisiko bagimu.']) +
        p('Baris ketiga sering mengejutkan. Komentar basa-basi kadang adalah tanda kelelahan. Seribu baris tiba di layarmu menjelang sore, kamu tidak sanggup memahami semuanya, lalu kamu menulis tentang hal yang masih sanggup kamu nilai. Obatnya ada pada ukuran perubahannya, jauh dari urusan kejujuranmu.') +
        p('Kalau sebagian besar hurufmu T, jangan langsung menutup latihan ini. Minta satu orang yang sering menerima review darimu untuk memberi huruf pada lima komentar yang sama. Selisih antara hurufmu dan hurufnya akan bercerita lebih banyak daripada hitunganmu sendiri. Yang kamu kira menolong mungkin baginya hanya menambah pekerjaan, dan yang kamu anggap sepele mungkin menyelamatkan sorenya.') },
      { id: 'balasan', title: 'Lihat balasannya', body:
        p('Sekarang pindah ke sisi lain layar. Untuk setiap komentar berhuruf H, baca apa yang dijawab penerimanya.') +
        chat('Tiga balasan yang sering muncul', 'Bunyinya sama-sama sopan, maknanya berlainan.',
          { who: 'Penerima A', text: 'Sudah kuubah.' },
          { who: 'Penerima B', text: 'Boleh tahu kenapa? Di berkas lain kita pakai cara ini.' },
          { who: 'Penerima C', text: 'Siap, siap.' }) +
        p('Balasan pertama berarti ada waktu yang habis untuk sesuatu yang tidak kamu anggap penting. Balasan kedua adalah hadiah, karena orangnya masih cukup nyaman untuk membantah. Balasan ketiga patut diperhatikan. Kalau seseorang selalu menjawab “siap”, ia mungkin sudah berhenti membedakan komentarmu yang penting dan yang tidak.') },
      { id: 'tim', title: 'Pertanyaan yang lebih besar', body:
        p('Komentar demi citra jarang lahir dari satu orang saja. Biasanya ada sesuatu di sekitarnya yang membuatnya masuk akal. Coba jawab tiga pertanyaan ini tentang timmu:') +
        ol(b('Apa yang terjadi pada orang yang menyetujui tanpa catatan?') + ' Kalau ada yang menyindir, meski bercanda, semua orang sudah belajar dari sindiran itu.',
          b('Siapa yang dipuji sebagai reviewer hebat, dan karena apa?') + ' Kalau pujiannya selalu soal ketelitian menemukan hal kecil, itulah yang akan ditiru.',
          b('Pernahkah seseorang berkata “aku tidak mengerti bagian ini” di depan umum?') + ' Kalau pernah dan ditanggapi baik, orang tidak perlu berpura-pura.') +
        p('Kalau di timmu menyetujui tanpa keluhan sudah dianggap wajar, cari tahu bagaimana kebiasaan itu tumbuh. Biasanya ada satu orang yang memulainya dengan memberi contoh. Pengetahuan itu berguna sekali bila suatu hari kamu pindah ke tim yang belum memilikinya.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pada review berikutnya, tulis semua komentar sebagai draf, tandai dengan T, B, dan H, lalu hapus yang H sebelum mengirim. Lakukan sekali saja. Perhatikan apa yang kamu rasakan saat menghapusnya. Ada yang merasa lega, ada yang merasa telanjang.',
          'Kalau yang kedua, isi ruang kosongnya dengan sesuatu yang benar-benar kamu kerjakan: sebutkan keadaan apa saja yang sudah kamu coba. Kalimat itu memenuhi kebutuhan untuk terlihat hadir, dan kali ini isinya berguna bagi orang lain juga.') +
        quote('Keinginan dianggap teliti itu manusiawi. Cara termurah memenuhinya adalah dengan benar-benar mencoba fiturnya, lalu menceritakannya dalam satu baris.') },
    ],
  },
];
