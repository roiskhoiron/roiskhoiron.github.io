import { p, ul, ol, b, quote, table, vs, checks, story, chat, quad, receipt, fig, node, ask, arr, row, loop, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w31-07-minggu-depan-pasti-sempat',
    title: '“Minggu Depan Pasti Sempat”, Kata Kita Setiap Minggu',
    excerpt: 'Tugas merapikan kode jarang hilang karena lupa. Ia kalah, minggu demi minggu, dari tugas yang ditunggu orang. Kenali cara kalahnya, lalu ubah posisinya.',
    tags: ['Prioritas', 'Utang teknis'],
    lead: 'Ada satu tugas yang kamu tulis ulang setiap Senin. Tulisannya makin rapi, tanda serunya makin banyak, dan pekerjaannya tidak pernah dimulai.',
    sections: [
      { id: 'catatan', title: 'Bukti di buku catatan', body:
        p('Kamu mengurus sistem pemesanan tiket bus antarkota. Beberapa tahun lalu kamu menulis daftar terminal langsung di dalam kode, dengan niat memindahkannya ke halaman pengaturan. Sekarang ada terminal baru, dan daftar itu masih di tempat yang sama.',
          'Penjelasan pertama yang muncul biasanya, “Dulu aku lupa.” Penjelasan itu nyaman. Lupa bisa terjadi pada siapa saja, dan obatnya sederhana.',
          'Lalu kamu membuka catatan kerja dari masa itu. Tugasnya ada. Minggu pertama tertulis “rapikan daftar terminal”. Minggu berikutnya tertulis lagi. Minggu ketiga diberi tanda seru. Kamu ingat betul, tiga kali berturut-turut, dan tetap tidak mengerjakannya.') +
        p('Penemuan ini mengubah obatnya. Kalau masalahnya ingatan, kamu butuh pengingat yang lebih nyaring. Kalau pengingatnya sudah tiga kali berbunyi dan tetap tidak menolong, ada kekuatan lain yang sedang bekerja.') },
      { id: 'kalah', title: 'Lawan yang selalu punya wajah', body:
        p('Sekarang lihat tugas lain di halaman yang sama, yaitu yang akhirnya selesai.') +
        story('Tiga pertandingan yang tidak seimbang', 'Contoh dari satu buku catatan. Lihat siapa yang berdiri di belakang setiap pemenang.',
          { at: 'Minggu 1', title: 'Kalah oleh loket yang macet', text: 'Petugas menelepon karena tiket tidak bisa dicetak.', tag: 'antrean penumpang', mood: 'down' },
          { at: 'Minggu 2', title: 'Kalah oleh jam yang salah', text: 'Tiket mencantumkan jam berangkat lama. Penumpang marah.', tag: 'keluhan resmi', mood: 'down' },
          { at: 'Minggu 3', title: 'Kalah oleh promo libur', text: 'Spanduknya sudah dicetak, tanggalnya tidak bisa mundur.', tag: 'janji ke publik', mood: 'down' },
          { at: 'Minggu 4', title: 'Tidak ikut bertanding', text: 'Tugasnya tidak disalin ke halaman baru. Tidak ada yang mencoretnya.', tag: 'hilang' }) +
        p('Setiap pemenang punya orang yang menunggu, dan orang itu bisa menelepon. Daftar terminal tidak ditunggu siapa pun, karena bus tetap berangkat dan tiket tetap terjual.',
          'Kamu juga tidak salah memilih. Kalau antrean penumpang mengular, merapikan daftar terminal memang harus menepi. Masalahnya, pilihan yang benar untuk satu minggu itu diulang terus sampai menjadi keputusan yang tidak pernah kamu ambil.') },
      { id: 'hilang', title: 'Menghilang tanpa keputusan', body:
        p('Minggu keempat layak dilihat lebih dekat. Tidak ada garis yang mencoret, tidak ada catatan “batal”. Tugas itu berhenti disalin, lalu lenyap.',
          'Padahal ada dua keadaan yang sangat berbeda di sini. Tugas yang dibatalkan punya alasan, dan alasannya bisa diperiksa lagi nanti. Tugas yang menguap meninggalkan kesan bahwa semuanya beres. Kodenya masih menyimpan daftar lama, komentarnya masih berbunyi “nanti dipindah”, dan tidak ada orang yang merasa sedang berutang.') +
        p('Akibatnya terasa ketika ada yang bertanya. “Kenapa terminal baru tidak bisa langsung dijual?” Kamu tidak bisa menunjukkan keputusan apa pun, karena memang tidak pernah ada. Yang bisa kamu tunjukkan hanya tiga halaman berisi niat baik.') },
      { id: 'kenapa', title: 'Kenapa minggu depan terasa lebih lapang', body:
        p('Hari ini terlihat penuh karena kamu tahu isinya. Minggu depan terlihat kosong karena gangguannya belum datang. Kamu membandingkan hari yang nyata dengan hari yang masih berupa bayangan, dan bayangan selalu menang.',
          'Coba periksa beberapa pekan ke belakang. Berapa pekan yang benar-benar berjalan tanpa permintaan mendadak? Kalau hampir tidak ada, pekan berikutnya kemungkinan besar serupa. Rencana yang bergantung pada pekan yang sepi adalah rencana untuk tidak mengerjakannya.') },
      { id: 'ubah', title: 'Mengubah posisi tandingnya', body:
        p('Kalau persoalannya ada pada kekuatan lawan, menulis tugasnya dengan huruf lebih besar tidak akan membantu. Ada beberapa cara yang mengubah posisinya:') +
        ul(b('Hubungkan dengan kejadian.') + ' “Rapikan daftar terminal” menjadi “terminal baru tidak bisa dijual sebelum daftar ini dipindah”. Sekarang ada tanggal pembukaan yang ikut menunggu.',
          b('Beri tahu yang akan terkena.') + ' Satu pesan ke bagian operasional sudah cukup membuat tugas itu punya orang lain yang peduli.',
          b('Tumpangkan.') + ' Kalau pekan ini kamu memang sedang membuka berkas terminal untuk urusan lain, kerjakan sebagian di sana.',
          b('Kecilkan.') + ' Memindahkan daftar ke satu berkas terpisah mungkin cuma sejam, dan halaman pengaturannya menyusul.') +
        quote('“Daftar terminal masih ditulis di kode. Selama begitu, membuka rute dari terminal baru butuh rilis dari kami. Kalau ada rencana terminal baru, tolong kabari sebulan sebelumnya supaya kami rapikan dulu.”') +
        p('Pesan itu tidak meminta waktu pengerjaan. Ia hanya membuat akibatnya diketahui oleh orang yang memegang rencananya.') +
        p('Dari empat cara itu, dua yang pertama mendatangkan alasan dari luar, dan dua yang terakhir menurunkan harganya. Kalau tugasmu besar sekaligus sunyi, kamu mungkin perlu satu dari masing-masing kelompok.') },
      { id: 'batas', title: 'Kalau tidak ada yang bisa menunggunya', body:
        p('Kadang kamu mencari dan memang tidak menemukan siapa pun yang akan dirugikan. Itu jawaban yang bagus. Coret tugasnya, tulis alasannya, dan berhenti menyalinnya. Daftar yang lebih pendek membuat sisanya lebih dipercaya.',
          'Jadi lain kali kamu hendak menulis “minggu depan”, berhentilah sebentar dan tanyakan: ' + b('apa yang akan berbeda minggu depan?') + ' Kalau tidak ada, kamu sedang menulis tugas yang akan kalah lagi.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w31-08-tugas-di-catatan-lama',
    title: 'Saat Kamu Menemukan Tugas yang Sama di Tiga Halaman',
    excerpt: 'Membuka catatan lama dan mendapati satu tugas tertulis berulang kali, lalu lenyap. Kenali artinya, dan apa yang bisa dilakukan sebelum menutup bukunya.',
    tags: ['Kebiasaan kerja', 'Prioritas'],
    lead: 'Kamu membuka catatan lama hanya untuk mencari satu tanggal. Lalu matamu tersangkut pada kalimat yang sama, di halaman ini, halaman sebelumnya, dan halaman sebelumnya lagi.',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Katakanlah kamu mengurus aplikasi kasir sebuah kantin sekolah. Kamu yakin dulu lupa memperbarui pustaka cetak struk yang sekarang mulai bermasalah. Untuk memastikan, kamu membuka daftar tugas dari masa itu.',
          'Ternyata tugasnya ada. Halaman pertama: “perbarui pustaka cetak”. Halaman kedua: kalimat yang sama. Halaman ketiga: ditambah tanda seru, seolah tanda baca bisa menggantikan waktu. Di halaman keempat ia tidak ada, dan tidak ada coretan yang menjelaskan ke mana perginya.',
          'Ada rasa tidak enak yang khas di sini. Kamu kehilangan alasan “aku lupa”.') +
        p('Alasan itu ternyata cukup berjasa selama ini. Lupa membuatmu tidak perlu menjelaskan apa-apa. Tiga halaman tadi meminta penjelasan yang lebih jujur.') },
      { id: 'arti', title: 'Yang sebenarnya kamu temukan', body:
        p('Halaman-halaman itu rekaman pilihan yang tidak kamu sadari sebagai pilihan. Tiap awal pekan kamu menilai tugas itu penting, dan tiap akhir pekan kamu memilih yang lain. Setiap pilihan terasa sekali saja, sehingga tidak pernah tampak sebagai pola.') +
        fig('Jalan satu tugas dari halaman ke halaman', 'Tidak satu pun kotak di sini berbunyi “diputuskan”.',
          row(node('Ditulis', 'Terasa penting'), arr(), node('Tergeser', 'Ada yang lebih mendesak'), arr(), node('Disalin', 'Niatnya masih ada'), arr(), node('Tidak disalin', 'Lenyap diam-diam', true)),
          loop('Tiga langkah pertama bisa berputar berkali-kali.')) +
        p('Tanda serunya juga bercerita. Orang menambah penekanan ketika sudah merasa tugas itu akan kalah lagi. Kalau kamu melihat dirimu menebalkan sebuah tugas tanpa mengubah hal lain, itu isyarat bahwa kamu sudah tahu hasilnya.') +
        p('Yang juga terlihat dari sana: tidak ada orang lain yang muncul di ketiga halaman itu. Tidak ada nama yang bertanya, tidak ada tanggal yang dijanjikan. Seluruh pergulatannya terjadi antara kamu dan bukumu sendiri, sehingga ketika tugasnya lenyap pun tidak ada saksi.') },
      { id: 'tanda', title: 'Mengenalinya sebelum tahunan', body:
        p('Kamu beruntung kalau menemukan pola ini setelah sebulan. Beberapa tanda awal yang bisa dilihat di catatanmu yang sekarang:') +
        ul('Kalimatnya persis sama dengan pekan lalu, tanpa informasi baru.',
          'Tugasnya selalu berada di bagian bawah daftar.',
          'Kamu tidak bisa menyebut siapa yang akan bertanya kalau tugas itu tidak selesai.',
          'Kata kerjanya kabur: rapikan, benahi, tinjau, perbarui.',
          'Kamu merasa sedikit bersalah setiap kali membacanya, lalu cepat-cepat pindah ke baris lain.') +
        p('Tanda terakhir paling mudah dipakai. Rasa bersalah yang muncul berulang adalah penanda baris mana yang butuh keputusan.') +
        p('Kalau dua atau tiga tanda muncul pada satu baris, jangan tunggu halaman berikutnya. Perlakukan ia seolah sudah kalah tiga kali, karena kemungkinan besar arahnya memang ke sana.') },
      { id: 'sepuluh', title: 'Sepuluh menit sebelum menutup buku', body:
        ol(b('Catat berapa kali ia muncul.') + ' Tiga halaman berarti tiga kali kalah. Angka ini berguna saat kamu menjelaskannya ke orang lain.',
          b('Tulis lawannya.') + ' Di setiap halaman, tugas apa yang menang? Cukup satu dua kata.',
          b('Periksa keadaannya sekarang.') + ' Apakah masalahnya masih ada? Untuk pustaka cetak tadi: apakah versinya masih yang lama?',
          b('Cari akibat yang sudah terjadi.') + ' Struk yang terpotong, printer baru yang tidak dikenali, keluhan yang selama ini dianggap terpisah.',
          b('Putuskan hari ini juga.') + ' Kerjakan, jadwalkan dengan orang yang menunggu, atau batalkan dengan satu kalimat alasan.') +
        p('Langkah keempat sering mengejutkan. Tugas yang “tidak merugikan siapa pun” ternyata sudah lama mengirim tagihan kecil, hanya saja alamatnya bukan namamu. Petugas kantin menulis ulang struk dengan tangan dan mengira printernya yang tua.') },
      { id: 'bicara', title: 'Membawanya ke orang lain', body:
        p('Temuan ini lebih mudah disampaikan sebagai pola daripada sebagai pengakuan salah. Pola mengundang orang ikut memikirkan jadwalnya.') +
        chat('Dari rasa bersalah ke keputusan', 'Yang dibawa adalah jumlah, lawan, dan akibat.',
          { who: 'Kamu', text: 'Pembaruan pustaka cetak sudah tiga kali kujadwalkan dan tiga kali tergeser.', me: true },
          { who: 'Kamu', text: 'Akibatnya struk panjang terpotong. Petugas menulis ulang dengan tangan.', me: true },
          { who: 'Koordinator', text: 'Oh, itu sebabnya? Berapa lama kerjanya?' },
          { who: 'Kamu', text: 'Kira-kira dua hari. Kalau Rabu dan Kamis, laporan bulanan mundur ke Senin. Boleh?', me: true }) +
        p('Pertanyaan di akhir penting. Ia menunjukkan apa yang harus menepi, sehingga orang yang berwenang bisa memilih dengan mata terbuka.') +
        p('Kalau koordinatormu menjawab “nanti saja”, terima, lalu minta satu hal lagi: kapan pertanyaan ini boleh diajukan kembali. Dengan begitu penundaannya menjadi keputusan bersama yang punya tanggal.') },
      { id: 'maaf', title: 'Bersikap adil pada dirimu yang dulu', body:
        p('Jangan memakai temuan ini untuk memarahi diri. Lihat lagi daftar lawannya. Mungkin memang ada kasir yang tidak bisa menerima pembayaran, dan kamu benar mendahulukannya. Yang perlu diperbaiki adalah minggu keempat, ketika tugas itu pergi tanpa pamit.',
          'Maka satu kebiasaan kecil sudah cukup sebagai oleh-oleh: jangan biarkan tugas hilang di antara dua halaman. Kalau tidak kamu bawa, coret, dan tulis “batal karena…” di sebelahnya. Sepuluh detik, dan dirimu tahun depan tidak perlu menebak.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w31-09-tugas-tanpa-penunggu',
    title: 'Tugas yang Tidak Ditunggu Siapa Pun Akan Terus Kalah',
    excerpt: 'Pentingnya sebuah tugas belum cukup untuk membuatnya dikerjakan. Yang menggerakkan adalah orang yang menunggu, dan penunggu ternyata bisa dicarikan.',
    tags: ['Prioritas', 'Kerja tim'],
    lead: 'Kamu tidak pernah melewatkan jadwal menjemput adik di stasiun. Servis motor yang sudah lewat dua bulan, lain cerita. Padahal kalau ditanya, dua-duanya penting.',
    sections: [
      { id: 'beda', title: 'Bedanya ada di ujung sana', body:
        p('Di stasiun ada orang yang berdiri membawa tas. Kalau kamu telat, ia menelepon. Motor tidak menelepon. Ia tetap mau distarter setiap pagi, dengan suara yang sedikit lebih kasar dari kemarin.',
          'Pekerjaan juga terbagi seperti itu. Ada tugas yang punya penunggu: pelanggan yang tidak bisa masuk, atasan yang akan membawa angkanya ke rapat, rekan yang tidak bisa mulai sebelum kamu selesai. Ada juga tugas yang sama pentingnya tetapi sunyi: merapikan kode, mencoba memulihkan cadangan data, memperbarui dokumentasi.',
          'Prinsipnya: ' + b('dalam keadaan sibuk, urutan kerja ditentukan oleh siapa yang akan bertanya.') + ' Isi tugasnya baru diperhitungkan setelah itu.') },
      { id: 'kenapa', title: 'Kenapa penunggu begitu kuat', body:
        p('Penunggu memberi tiga hal yang tidak dimiliki catatan. Ia memberi ' + b('waktu') + ', sebab ia membutuhkan hasilnya pada hari tertentu. Ia memberi ' + b('akibat yang terlihat') + ', sebab kamu bisa membayangkan wajahnya. Ia juga memberi ' + b('tanda selesai') + ', karena ia akan berkata “sudah, terima kasih”.',
          'Tugas sunyi tidak punya ketiganya. Tidak ada hari yang salah untuk mengerjakannya, maka tidak ada hari yang tepat. Hasilnya berupa sesuatu yang tidak terjadi, seperti gangguan yang batal muncul, dan hampir tidak ada orang yang mengucapkan terima kasih untuk itu.') +
        quad('Empat jenis tugas di mejamu', 'Kotak yang disorot adalah tempat pekerjaan penting menghilang.', ['Ada penunggu', 'Tanpa penunggu'], ['Penting', 'Kurang penting'],
          [['Selesai tepat waktu', 'Pembayaran yang gagal'], ['Terus mundur', 'Uji pemulihan data'], ['Selesai juga', 'Warna grafik untuk rapat'], ['Hilang sendiri', 'Ganti nama folder']], 1) +
        p('Lihat kotak kiri bawah. Hal yang kurang penting pun bisa selesai lebih dulu, cukup karena ada yang menunggunya besok pagi.') +
        p('Itu sebabnya nasihat “dahulukan yang penting” sering gagal di hari yang sibuk. Semua orang setuju tugas sunyi itu penting. Persetujuan itu tidak mengetuk pintu pada hari Kamis sore, sedangkan pelanggan yang kebingungan mengetuk.') },
      { id: 'carikan', title: 'Penunggu bisa dicarikan', body:
        p('Kabar baiknya, penunggu tidak harus datang sendiri. Kamu bisa mengundangnya, dan caranya tidak memerlukan jabatan apa pun. Cukup beri tahu satu orang tiga hal: apa akibatnya kalau tugas itu tidak dikerjakan, kapan kamu akan melapor, dan apa yang akan kamu tunjukkan.') +
        vs('Tugas yang sama, dengan penunggu', 'Sunyi', 'Ditunggu',
          ['Coba pulihkan cadangan data', 'Jumat kutunjukkan data pasien uji yang berhasil dipulihkan'],
          ['Perbarui dokumentasi', 'Rekan baru memakainya hari Senin, ia mencatat yang bingung'],
          ['Rapikan modul resep', 'Apoteker minta kolom baru tanggal 15, modulnya harus siap']) +
        p('Perhatikan bahwa penunggunya konkret. “Tim akan terbantu” belum menghasilkan penunggu, sebab tidak ada satu orang pun yang akan mengetuk mejamu pada hari Jumat.') },
      { id: 'pilih', title: 'Memilih orang yang tepat', body:
        p('Pilih orang yang benar-benar terkena akibatnya, atau yang kerjanya bergantung pada hasilnya. Orang yang kamu minta sekadar mengingatkan akan segera bosan, karena ia tidak punya kepentingan. Dua pekan kemudian ia lupa, dan kamu berdua lega.',
          'Kalau yang terkena berada di luar tim teknis, terjemahkan akibatnya. “Modul resep berantakan” tidak berarti apa-apa bagi apoteker. “Kalau ada kolom baru, kami butuh tiga pekan, dan dua di antaranya untuk membersihkan” membuatnya punya alasan untuk bertanya lebih awal.',
          'Jangan memanggil banyak orang sekaligus. Satu penunggu yang jelas lebih kuat daripada pengumuman di grup berisi tiga puluh orang.') },
      { id: 'rusak', title: 'Di mana prinsip ini berbalik merugikan', body:
        p('Kalau semua tugas diberi penunggu, kamu akan dikejar dari segala arah dan kembali memilih berdasarkan siapa yang paling keras. Pakai cara ini untuk satu atau dua tugas sunyi yang memang penting.',
          'Ada pula pekerjaan yang harus berjalan tanpa penunggu sama sekali karena taruhannya terlalu besar. Memeriksa cadangan data dan menambal celah keamanan adalah contohnya. Untuk pekerjaan semacam itu, waktu tetap di kalender lebih bisa diandalkan daripada janji kepada orang, dan jauh lebih baik kalau bisa dibuat berjalan otomatis.',
          'Terakhir, kadang kamu mencari penunggu dan tidak menemukan satu pun, bahkan setelah menjelaskan akibatnya dengan jujur. Itu petunjuk bahwa tugasnya mungkin memang tidak sepenting yang kamu rasakan.') },
      { id: 'coba', title: 'Menguji satu tugas hari ini', body:
        p('Ambil satu tugas yang sudah lama diam di daftar. Lengkapi kalimat ini: “Kalau ini tidak selesai, yang akan kesulitan adalah … ketika ….” Kalau titik-titiknya terisi, kirimkan kalimat itu kepada orangnya, sertai hari kamu akan memberi kabar.',
          'Motor di garasi pun bisa dibantu cara yang sama. Pesan jadwal di bengkel. Begitu ada montir yang mencatat namamu untuk hari Sabtu pukul sembilan, servis itu akhirnya punya seseorang yang menunggu.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w31-10-pasang-pengingat-saja',
    title: 'Mitos: Pasang Pengingat Saja Supaya Tidak Lupa',
    excerpt: 'Pengingat menyembuhkan lupa. Kalau kamu ingat lalu memilih mengerjakan hal lain, notifikasi keempat hanya menambah satu hal lagi untuk digeser ke samping.',
    tags: ['Produktivitas', 'Prioritas'],
    lead: 'Ponselmu bergetar pukul sembilan: “Rapikan data anggota!” Jempolmu menekan Tunda sebelum matamu selesai membaca. Besok pukul sembilan, percakapan yang sama terulang.',
    sections: [
      { id: 'terasa', title: 'Kenapa solusinya terasa tepat', body:
        p('Pengingat memang menolong untuk banyak hal. Minum obat, mengambil cucian, membayar iuran sebelum tanggal sepuluh. Semua itu gagal karena kamu tidak memikirkannya pada saat yang tepat, dan begitu diingatkan kamu langsung bisa bertindak.',
          'Karena sering berhasil, kita memakainya untuk semua tugas yang tidak selesai. Dugaannya: tidak dikerjakan berarti tidak ingat. Memasangnya juga cepat dan memberi rasa sudah berbuat sesuatu. Sepuluh detik, dan hatimu lebih ringan.') +
        p('Ada bonus yang halus: memasang pengingat membuatmu tidak perlu mengaku apa pun. Kamu tidak berkata “aku memilih tidak mengerjakannya”. Kamu berkata “nanti diingatkan”, dan pilihan itu bergeser ke ponsel.') },
      { id: 'beda', title: 'Dua penyakit dengan gejala yang sama', body:
        p('Tugas yang belum selesai bisa berasal dari dua sebab. Kamu lupa, atau kamu ingat dan memilih yang lain. Dari luar terlihat serupa, tetapi obatnya berbeda.') +
        fig('Pengingat atau keputusan?', 'Satu pertanyaan memisahkan keduanya.',
          row(node('Tugas mundur lagi'), arr(), ask('Waktu itu kamu ingat?'), arr('tidak'), node('Pasang pengingat', 'Masalahnya memang lupa')),
          row(node('Kamu ingat', 'lalu memilih yang lain', true), arr(), ask('Siapa yang rugi kalau batal?'), arr(), node('Putuskan', 'Kerjakan, kecilkan, serahkan, atau hapus'))) +
        p('Cara mengujinya mudah. Saat notifikasinya muncul, perhatikan reaksimu. Kalau kamu berkata “oh iya!”, itu lupa. Kalau kamu mengembuskan napas dan menekan Tunda, kamu tidak pernah lupa.') +
        p('Ada bentuk ketiga yang menyamar sebagai lupa. Kamu ingat, kamu mau, tetapi tidak tahu langkah pertamanya. Pengingat yang berbunyi “rapikan data” akan selalu bertemu kebingungan yang sama. Dalam keadaan itu, tulis langkah pertamanya: “buka daftar anggota, urutkan menurut nomor telepon, lihat yang kembar”.') },
      { id: 'biaya', title: 'Kerugian dari pengingat keempat', body:
        p('Satu pengingat yang diabaikan kelihatannya tidak merugikan. Setelah beberapa pekan, tagihannya mulai terlihat.') +
        receipt('Struk pengingat yang terus ditunda', 'Tidak ada angka di sini, karena bayarnya memakai hal lain.', 'tugasnya masih di tempat semula',
          ['Notifikasi yang ditekan Tunda', 'latihan mengabaikan'],
          ['Rasa bersalah tiap pagi', 'tenaga sebelum mulai kerja'],
          ['Pengingat penting ikut dilewati', 'jadwal rapat, minum obat'],
          ['Keputusan yang tidak diambil', 'makin lama makin canggung']) +
        p('Baris ketiga paling berbahaya. Kamu sedang melatih jempol untuk menyingkirkan notifikasi tanpa membaca. Lama-lama yang benar-benar mendesak pun ikut tersingkir oleh gerakan yang sama.',
          'Baris terakhir juga nyata. Makin lama ditunda, makin sulit mengaku bahwa tugas itu sebetulnya tidak akan kamu kerjakan.') +
        p('Pada titik itu notifikasinya menjadi semacam basa-basi harian antara kamu dan ponselmu.') },
      { id: 'ganti', title: 'Pertanyaan pengganti', body:
        p('Lihat contoh merapikan data anggota sebuah pusat kebugaran. Kamu sudah menundanya tiga kali. Alih-alih menjadwalkan yang keempat, tanyakan: ' + b('siapa yang dirugikan kalau tugas ini batal selamanya?')) +
        table(['Jawabanmu', 'Yang sebaiknya dilakukan'],
          ['Resepsionis, setiap hari, karena nama ganda', 'Beri tanggal, dan kabari resepsionis tanggalnya'],
          ['Ada, tapi baru terasa saat cabang baru dibuka', 'Ikatkan pada rencana cabang, simpan di sana'],
          ['Aku sendiri, karena risih melihatnya', 'Kerjakan sebentar saat senggang, atau relakan'],
          ['Tidak ada', 'Coret dengan sadar dan tulis alasannya']) +
        p('Baris terakhir sering terasa seperti menyerah. Padahal mencoret adalah keputusan kerja yang wajar. Tenagamu terbatas, dan setiap tugas yang kamu lepas dengan sadar memberi tempat bagi yang kamu pilih.') +
        p('Kalau kamu tidak yakin dengan jawabannya, tanyakan langsung ke orang yang kamu duga terkena. Resepsionis mungkin berkata nama ganda itu merepotkannya setiap hari, atau malah berkata ia sudah punya cara sendiri dan tidak terganggu. Satu obrolan singkat menggantikan tebakan yang sudah kamu bawa berminggu-minggu.') },
      { id: 'benar', title: 'Kapan pengingat memang obatnya', body:
        p('Jangan membuang semua pengingatmu. Ia bekerja sangat baik ketika tiga syarat terpenuhi: tugasnya kecil, tindakannya jelas, dan waktunya tepat. “Kirim berkas ke notaris pukul dua” memenuhi ketiganya. “Rapikan data” tidak memenuhi satu pun.',
          'Pengingat juga cocok untuk memanggil sebuah ' + b('keputusan') + '. Tulis “hari ini putuskan: data anggota dikerjakan atau dicoret”, dan jadwalkan pada jam kamu biasanya punya tenaga. Isinya bisa selesai dalam lima menit, sehingga tidak ada alasan untuk menundanya.',
          'Sebagian orang juga hidup dengan ingatan yang memang mudah lepas, dan bagi mereka pengingat adalah alat bantu yang sangat berarti. Yang diuji di sini adalah dugaannya, apakah penyebabnya lupa. Alatnya sendiri tidak bersalah.') },
      { id: 'praktik', title: 'Bersih-bersih lima menit', body:
        p('Buka daftar pengingatmu sekarang. Cari yang sudah kamu tunda lebih dari dua kali. Untuk masing-masing, pilih salah satu: ubah menjadi tindakan kecil dengan jam yang jelas, ubah menjadi keputusan, atau hapus.',
          'Setelah itu, perhatikan bunyi notifikasi berikutnya. Kalau setiap getaran kembali berarti ada sesuatu yang perlu dilakukan, kamu baru saja memperbaiki alat yang selama ini kamu salahkan karena tidak mempan.') +
        p('Ulangi sebulan sekali, atau setiap kali kamu sadar menekan Tunda tanpa membaca.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w31-11-aturan-tiga-kali-pindah',
    title: 'Aturan Tiga Garis untuk Tugas yang Terus Mundur',
    excerpt: 'Beri satu garis setiap kali sebuah tugas dipindah ke minggu berikutnya. Pada garis ketiga, berhenti memindahkan dan pilih satu dari empat jalan keluar.',
    tags: ['Praktik', 'Prioritas'],
    lead: 'Kamu butuh pena, daftar tugas, dan kesediaan untuk jujur pada garis ketiga. Tidak ada aplikasi baru yang perlu dipasang.',
    sections: [
      { id: 'aturan', title: 'Aturannya', body:
        ol('Setiap kali memindahkan tugas ke minggu berikutnya, beri satu garis di sampingnya.',
          'Pada garis ketiga, tugas itu tidak boleh dipindah lagi.',
          'Pilih satu: kerjakan hari ini, pecah jadi potongan satu jam, serahkan ke orang lain, atau hapus.',
          'Kalau dihapus, tulis alasannya dalam satu kalimat.') +
        p('Kenapa tiga? Tidak ada rumus di baliknya. Satu kali mundur itu biasa, dua kali bisa kebetulan sibuk, dan tiga kali sudah membentuk pola. Kalau pekerjaanmu bergerak harian, pakai tiga hari. Yang penting angkanya ditetapkan sebelum kamu tergoda menawarnya.',
          'Garis itu melakukan satu hal yang tidak dilakukan daftar biasa. Ia membuat ' + b('jumlah penundaan terlihat') + '. Tanpa garis, setiap Senin terasa seperti pertama kalinya.') },
      { id: 'contoh', title: 'Contoh lengkap: cadangan data koperasi', body:
        p('Kamu memegang aplikasi simpan pinjam sebuah koperasi. Data dicadangkan otomatis setiap malam, tetapi belum pernah ada yang mencoba memulihkannya. Kamu menulis tugas “coba restore cadangan”.') +
        story('Perjalanan tiga garis', 'Contoh. Lawannya berganti setiap minggu, tugasnya tetap.',
          { at: 'Garis 1', title: 'Rapat anggota tahunan', text: 'Laporan harus jadi Jumat. Wajar kalau mengalah.' },
          { at: 'Garis 2', title: 'Bunga salah hitung', text: 'Dua anggota mengeluh. Wajar juga.' },
          { at: 'Garis 3', title: 'Tidak ada alasan khusus', text: 'Hanya terasa berat untuk dimulai.', tag: 'berhenti di sini', mood: 'down' },
          { at: 'Hari itu', title: 'Pilih satu dari empat', text: 'Tugasnya dibuka, dibaca ulang, dan diputuskan.', mood: 'up' }) +
        p('Garis ketiga membuka hal yang selama ini tertutup alasan sibuk: tugasnya terlalu besar dan bentuknya kabur. Mau dipulihkan ke mana? Data yang mana? Bagaimana tahu berhasil?') },
      { id: 'empat', title: 'Memilih jalan keluarnya', body:
        table(['Pilihan', 'Cocok kalau', 'Untuk contoh ini'],
          ['Kerjakan hari ini', 'Sebenarnya di bawah dua jam', 'Belum. Komputer ujinya belum ada'],
          ['Pecah', 'Besar atau kabur', 'Cocok. Langkah pertamanya bisa dibuat kecil'],
          ['Serahkan', 'Orang lain lebih dekat dengan masalahnya', 'Bisa, kalau ada rekan yang mengurus server'],
          ['Hapus', 'Tidak ada yang rugi kalau batal', 'Tidak. Ini menyangkut uang anggota']) +
        p('Kita memilih memecah. Potongannya harus muat dalam satu jam, dan setiap potongan punya hasil yang bisa dilihat:') +
        ul('Salin satu berkas cadangan ke komputer uji, pastikan ukurannya wajar.',
          'Pulihkan ke basis data kosong bernama “uji_restore”.',
          'Bandingkan jumlah anggota dan total simpanan dengan laporan hari itu.',
          'Tulis langkahnya di satu halaman, sertakan berapa lama prosesnya.') +
        p('Hanya potongan pertama yang masuk daftar pekan ini, dan ia mulai lagi tanpa garis. Potongan lain menunggu di bawahnya. Karena datanya milik orang sungguhan, pakai komputer uji yang terkunci dan hapus salinannya setelah selesai.') +
        p('Perhatikan bahwa potongan ketiga menjawab pertanyaan yang membuat tugas aslinya terasa berat, yaitu bagaimana tahu pemulihannya berhasil. Potongan yang baik selalu berakhir dengan sesuatu yang bisa diperiksa. “Pelajari proses restore” belum memenuhi syarat itu, karena kamu tidak akan tahu kapan ia selesai.') },
      { id: 'hapus', title: 'Cara menghapus yang benar', body:
        p('Tugas lain di daftar yang sama, “ganti ikon menu”, juga sudah tiga garis. Tidak ada yang akan kesulitan kalau batal. Maka ia dihapus, dengan satu kalimat:') +
        quote('“Ganti ikon menu: dihapus. Tidak ada anggota yang mengeluh, dan menu akan dirombak saat versi ponsel dibuat.”') +
        p('Kalimat itu mencegah tugas yang sama lahir lagi dua bulan kemudian. Kalau keadaannya berubah, alasannya bisa dibaca ulang dan diputuskan lagi dari sana. Hapus juga jejaknya di tempat lain, misalnya komentar TODO di kode atau kartu di papan kerja, supaya tidak ada dua cerita yang berbeda.') },
      { id: 'macet', title: 'Kalau aturannya mulai bocor', body:
        p(b('Kamu mengganti nama tugasnya.') + ' “Coba restore” menjadi “tinjau cadangan”, dan garisnya kembali nol. Bawa garis lama ke nama baru, kecuali isinya benar-benar dipecah.',
          b('Semua tugas sampai ke garis ketiga.') + ' Daftarmu lebih panjang daripada waktumu. Kurangi yang masuk, sebab memecah semuanya hanya akan menghasilkan daftar yang lebih panjang.',
          b('Keputusannya milik orang lain.') + ' Bawa garisnya sebagai bukti: “Ini sudah tiga kali tergeser. Mau didahulukan atau dilepas?”') +
        p('Kebocoran jenis kedua sering muncul di bulan pertama, dan itu kabar yang berguna. Aturannya sedang menunjukkan berapa banyak janji yang selama ini kamu buat kepada dirimu sendiri tanpa menghitung jamnya.') },
      { id: 'pakai', title: 'Mulai dari daftar yang sekarang', body:
        checks('Setiap tugas bergaris tiga',
          'Tidak kupindahkan lagi ke minggu berikutnya.',
          'Aku tahu siapa yang rugi kalau tugas ini batal.',
          'Aku memilih satu dari empat jalan keluar hari ini juga.',
          'Kalau dipecah, potongan pertamanya muat dalam satu jam.',
          'Kalau dihapus, alasannya tertulis dan jejaknya ikut dibersihkan.') +
        p('Beri garis mulai hari ini saja, tidak perlu menghitung mundur masa lalu. Tiga pekan lagi daftarmu akan menunjukkan sendiri baris mana yang selama ini kamu bawa ke mana-mana tanpa pernah berniat membukanya.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w31-12-tugas-minggu-depan-milikmu',
    title: 'Tugas Apa yang Selalu Kamu Titipkan ke Minggu Depan?',
    excerpt: 'Kenali satu tugas yang terus berpindah halaman, siapa yang selalu mengalahkannya, dan apa yang sebenarnya kamu hindari setiap kali menundanya.',
    tags: ['Refleksi', 'Prioritas'],
    lead: 'Kamu mungkin sudah tahu jawabannya sebelum selesai membaca judulnya. Tugas itu langsung muncul di kepala, lengkap dengan rasa tidak enaknya.',
    sections: [
      { id: 'sebut', title: 'Sebutkan dengan nama aslinya', body:
        p('Tulis tugas itu apa adanya. Menulis dokumentasi serah terima. Memperbarui pustaka yang sudah tertinggal beberapa versi. Memindahkan arsip foto kegiatan dari ponsel pribadi. Menutup akun mantan pengurus.',
          'Lalu tambahkan dua keterangan: sudah berapa lama ia berpindah halaman, dan kapan terakhir kamu benar-benar membukanya, walau cuma lima menit. Jarak antara dua angka itu menarik. Ada tugas yang ditulis dua puluh kali dan belum pernah dibuka sekali pun.') +
        p('Kalau yang muncul lebih dari satu, pilih yang paling membuatmu ingin berganti topik. Biasanya itu yang paling banyak bercerita.') },
      { id: 'lawan', title: 'Siapa yang selalu menang?', body:
        p('Ingat tiga penundaan terakhir. Apa yang kamu kerjakan sebagai gantinya? Kelompokkan jawabannya.') +
        table(['Yang mengalahkannya', 'Yang mungkin ditunjukkan'],
          ['Gangguan sungguhan', 'Urutanmu masuk akal. Yang kurang adalah waktu cadangan'],
          ['Permintaan orang lain', 'Tugasmu tidak punya orang yang menunggu'],
          ['Pekerjaan kecil yang cepat selesai', 'Tugasnya terasa besar, dan kamu mencari rasa berhasil'],
          ['Tugas lain yang juga sunyi', 'Kamu mungkin menghindari tugas yang satu ini']) +
        p('Kalau pemenangnya selalu gangguan, membahas disiplin pribadi tidak akan membantu. Bicarakan berapa banyak gangguan yang datang dan dari mana. Kalau pemenangnya adalah merapikan kotak masuk, ada hal lain yang layak dilihat.') +
        p('Perhatikan juga waktunya. Apakah tugas itu selalu dijadwalkan pada jam yang sama, misalnya Jumat sore? Jam yang sudah lelah akan mengalahkan tugas apa pun, siapa pun lawannya. Kadang yang perlu dipindah hanya harinya.') },
      { id: 'hindari', title: 'Apa yang sebenarnya kamu hindari?', body:
        p('Tugas yang terus mundur sering menyimpan satu bagian yang tidak nyaman. Bagian itu biasanya kecil, dan jarang tertulis di nama tugasnya. Beri nilai untuk dirimu sendiri. Titik di bawah ini hanya contoh untuk tugas “menutup akun mantan pengurus”.') +
        dots('Bagian yang membuatnya berat', 'Contoh pengisian. Punyamu bisa sangat berbeda.',
          ['Tidak tahu mulai dari mana', 2, 'Daftar akunnya sebenarnya ada.'],
          ['Takut merusak sesuatu', 3, 'Mungkin ada berkas yang masih dipakai.'],
          ['Harus menghubungi orang', 5, 'Canggung meminta akses kepada mantan ketua.'],
          ['Membosankan', 2, 'Hanya beberapa akun.']) +
        p('Pada contoh ini, yang ditunda sebenarnya satu percakapan. Pekerjaan teknisnya cuma menumpang. Begitu bagian itu disebut, langkah berikutnya juga berubah: tulis pesannya dulu, dan jangan membuka daftar akun sebelum pesannya terkirim.',
          'Kalau yang tertinggi adalah “tidak tahu mulai dari mana”, buka tugasnya selama sepuluh menit hanya untuk menulis tiga langkah pertama. Kalau “takut merusak”, cari cara mencobanya di salinan.') +
        p('Kalau yang tertinggi adalah “membosankan”, jangan mencari motivasi. Beri batas waktu dua puluh lima menit, kerjakan sebanyak yang muat, lalu berhenti walaupun belum habis. Pekerjaan membosankan lebih mudah dicicil daripada dicintai.') },
      { id: 'batal', title: 'Bayangkan ia batal selamanya', body:
        p('Sekarang uji dari arah lain. Seandainya hari ini ada yang berkata, “Tugas itu tidak perlu lagi,” apa perasaan pertamamu?') +
        ul(b('Lega, titik.') + ' Barangkali kamu menyimpannya karena merasa seharusnya peduli. Coba cari orang yang akan rugi. Kalau tidak ada, lepaskan.',
          b('Lega, lalu cemas.') + ' Cemasnya menunjuk pada risiko nyata. Tulis risikonya dalam satu kalimat, karena itulah alasan yang bisa kamu bawa ke orang lain.',
          b('Kecewa.') + ' Kamu sungguh ingin mengerjakannya. Beri ia jam yang jelas, jangan sisa waktu.',
          b('Bingung kenapa ia ada di daftar.') + ' Ia sudah kehilangan alasan. Hapus sekarang juga.') +
        p('Reaksi kedua sering paling berharga. Banyak orang menunda sesuatu bertahun-tahun tanpa pernah menuliskan apa yang mereka khawatirkan, sehingga orang di sekitarnya tidak tahu ada yang perlu dikhawatirkan.') +
        p('Boleh jadi reaksimu campuran dari beberapa. Pilih yang datang paling cepat, sebelum pikiranmu sempat menyusun jawaban yang terdengar bertanggung jawab.') },
      { id: 'tim', title: 'Kalau dibawa ke tim', body:
        p('Pertanyaan ini juga bagus ditanyakan bergiliran di akhir rapat pendek: “Apa tugas minggu depan milikmu?” Dengarkan tanpa menawarkan solusi dulu. Kadang dua orang menyebut tugas yang sama, masing-masing mengira yang lain sedang mengurusnya.',
          'Hindari memakainya sebagai alat menagih. Begitu orang merasa jawabannya akan dicatat sebagai kekurangan, mereka akan menyebut tugas yang aman, dan kamu kehilangan jawaban yang jujur.') },
      { id: 'langkah', title: 'Satu langkah yang muat hari ini', body:
        p('Dari semua jawaban tadi, ambil bagian yang paling tidak nyaman, lalu kecilkan sampai muat dalam lima belas menit. Mengirim satu pesan. Membuka satu berkas. Membuat satu salinan untuk dicoba.',
          'Lakukan sebelum kamu menulis daftar untuk pekan berikutnya. Kalau setelah itu tugasnya masih perlu dipindah, tidak apa-apa. Kali ini ia berpindah dalam keadaan sudah dimulai, dan tugas yang sudah terbuka jauh lebih mudah dilanjutkan daripada tugas yang hanya disalin.') },
    ],
  },
];
