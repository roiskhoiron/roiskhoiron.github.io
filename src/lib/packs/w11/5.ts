import { p, ul, ol, b, c, quote, table, vs, checks, story, fig, node, arr, row, loop, screens, quad, anatomy, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w11-25-kotak-catatan-yang-mengerti-jadwal',
    title: 'Kotak Catatan yang Akhirnya Mengerti Jadwal',
    excerpt: 'Alih-alih memindahkan orang ke kalender, buat tempat yang sudah mereka pakai jadi lebih pintar. Lengkap dengan ongkos, kegagalan, dan fitur yang harus mengalah.',
    tags: ['Desain produk', 'UX'],
    lead: 'Kalendermu kosong dan kotak catatanmu penuh. Kamu bisa terus membujuk orang menyeberang, atau membawa manfaat kalender ke tempat mereka sudah berada.',
    sections: [
      { id: 'balik', title: 'Mulai dari kotak yang penuh', body:
        p('Seorang guru les mengetik perubahan jadwal di kolom catatan karena di sanalah ia bisa selesai dalam belasan detik. Selama ini pertanyaanmu selalu “bagaimana supaya ia mau membuka kalender?” Balik pertanyaannya: apa yang membuat kalender berguna, dan bisakah itu terjadi tanpa ia pindah ke mana-mana?',
          'Isi kalender yang ia butuhkan ternyata sedikit. Pengingat sebelum les, tampilan jadwal hari ini, dan peringatan kalau dua murid bertabrakan. Ketiganya bisa dihitung oleh aplikasi asalkan ada hari, jam, dan nama. Ketiganya sudah ia ketik setiap hari.') },
      { id: 'alur', title: 'Satu baris tambahan di bawah tulisannya', body:
        p('Maka bentuknya sederhana. Guru mengetik seperti biasa. Aplikasi membaca, lalu menawarkan satu tindakan.') +
        fig('Dari ketikan ke kalender', 'Tulisan asli tidak pernah hilang, apa pun yang dipilih.',
          row(node('Ketik', 'Rab 4 Rafi ganti Kam 5'), arr(), node('Baca', 'Hari, jam, nama, kata “ganti”'), arr(), node('Tawarkan', '“Pindahkan Rafi ke Kamis pukul 17.00?”', true), arr('ketuk'), node('Kalender', 'Terisi, pengingat aktif')),
          loop('Diabaikan? Tetap tersimpan sebagai catatan biasa.')) +
        p('Jalur baliknya sama penting dengan jalur utamanya. Kalau saran itu mengganggu, guru tinggal terus mengetik. Ia tidak kehilangan kebiasaan lamanya, sehingga tidak ada alasan untuk takut mencoba.',
          'Bandingkan dengan cara yang lebih keras: menghapus kolom catatan supaya semua orang terpaksa memakai kalender. Angka pemakaian kalender mungkin naik. Sebagian orang akan kembali ke buku tulis, dan kamu tidak akan pernah melihat mereka lagi di grafik mana pun.') },
      { id: 'ongkos', title: 'Pekerjaan yang membesar di tengah jalan', body:
        p('Dari luar, ini seperti pekerjaan dua hari. Begitu tulisan sungguhan masuk, satu per satu lubangnya muncul.') +
        table(['Yang ditulis orang', 'Yang membingungkan', 'Jalan keluarnya'],
          ['“Kam 5”', 'Pagi atau sore?', 'Tanya sekali, ingat untuk guru itu'],
          ['“Rafi”', 'Ada dua Rafi', 'Tampilkan keduanya untuk dipilih'],
          ['“Jmt” dan “Jum”', 'Singkatan berbeda', 'Daftar singkatan yang terus ditambah'],
          ['“libur dulu ya”', 'Siapa, sampai kapan?', 'Biarkan jadi catatan, jangan menebak']) +
        p('Baris terakhir perlu keberanian. Selalu ada tulisan yang gagal dibaca, dan berhenti di titik yang wajar lebih baik daripada mengejar semuanya. Kalau aplikasi mengerti sebagian besar pola yang paling sering dan diam pada sisanya, orang masih terbantu.',
          'Karena ukurannya mudah meleset, keluarkan bertahap. Mulai dengan satu pola, misalnya “hari jam nama”, untuk beberapa guru yang kamu kenal. Kumpulkan tulisan yang gagal dengan izin mereka, lalu pilih pola berikutnya dari sana.') },
      { id: 'mengalah', title: 'Ada yang harus mengalah', body:
        p('Mengikuti jalan pengguna berarti memutuskan apa yang tidak lagi berada di jalan itu. Pilihan warna untuk setiap murid, misalnya. Kamu mungkin paling bangga dengan bagian ini. Di tengah telepon, ia menambah satu keputusan yang tidak ada gunanya.',
          'Memindahkannya ke pengaturan akan mengecewakan orang yang menyukainya, dan kekecewaan itu masuk akal. Jangan dibalas dengan “ini demi kemudahan Anda”. Katakan yang sebenarnya.') +
        quote('“Warnanya masih ada, sekarang di Pengaturan, jadi butuh dua ketukan lebih banyak. Kami memindahkannya karena banyak guru mengubah jadwal sambil menelepon. Terima kasih sudah bilang, dan maaf jadi lebih jauh untuk Ibu.”') +
        p('Balasan itu mengakui kerugiannya, menyebut alasannya, dan menunjukkan jalannya. Orang bisa tidak setuju dengan pilihanmu dan tetap merasa dihargai.') },
      { id: 'kapan', title: 'Kapan jalan ini layak diikuti', body:
        p('Membuat aplikasi mengerti kebiasaan orang itu mahal, jadi pastikan tiga hal lebih dulu:') +
        ul(b('Banyak yang melakukannya.') + ' Satu orang dengan pola unik cukup dibantu secara pribadi.',
          b('Polanya berulang.') + ' Kalau setiap orang menulis dengan bentuk yang sepenuhnya berbeda, belum ada jalan yang bisa diperkeras.',
          b('Tujuannya baik untuk mereka dan orang lain.') + ' Kebiasaan yang membahayakan data perlu diberi jalan pengganti, jangan dipermudah.') +
        p('Ada juga jalan yang lebih murah dan sering terlupakan. Kadang cukup dengan menambahkan tombol “jadikan jadwal” di samping catatan, tanpa membaca tulisannya sama sekali. Coba yang ini dulu kalau kamu ragu. Bila orang memakainya, barulah pembacaan otomatis punya alasan.') },
      { id: 'ukur', title: 'Tanda bahwa arahnya benar', body:
        p('Ukur ulang dengan cara yang sama seperti saat kamu menemukan masalahnya: orang yang sama, keadaan yang sama, hitung detiknya. Kalau memindahkan jadwal sambil menelepon tetap belasan detik dan kalendernya kini terisi, kamu berhasil memberi manfaat tanpa menaikkan ongkos.',
          'Perhatikan juga seberapa sering saran itu diterima, diubah, dan diabaikan. Banyak yang diubah berarti tebakanmu mendekati tetapi belum pas. Banyak yang diabaikan berarti kamu mungkin menawarkan sesuatu yang tidak diinginkan pada saat itu.',
          'Pada akhirnya kalendermu mungkin tidak pernah dibuka sesering harapanmu. Tidak apa-apa. Ia bekerja di belakang, mengingatkan orang tepat waktu, sementara mereka terus mengetik di kotak yang sejak awal terasa paling akrab.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w11-26-satu-baris-saran-muncul',
    title: 'Saran Kecilmu Muncul, Lalu Pengguna Berhenti Mengetik',
    excerpt: 'Beberapa minggu kerja tersimpan dalam satu baris kecil di layar. Inilah cara membaca detik pertama ketika pengguna melihatnya, dan apa yang dilakukan sesudahnya.',
    tags: ['Uji coba', 'UX'],
    lead: 'Ia mengetik seperti biasa, lalu jarinya berhenti di udara. Layar didekatkan ke wajah. Kamu berdiri di belakangnya dan tiba-tiba lupa cara bernapas.',
    sections: [
      { id: 'momen', title: 'Buku utang di warung makan', body:
        p('Sebut saja aplikasi kasir sederhana untuk warung makan. Selama ini pemiliknya mencatat utang pelanggan di kolom keterangan, dengan gaya “Pak RT nasi telur 2 blm”. Kamu membuat aplikasi mengenali kata “blm” dan menawarkan untuk memasukkannya ke daftar utang.',
          'Siang ini versi barunya terpasang di HP pemilik warung. Ia mengetik kalimat yang sama seperti ratusan kali sebelumnya. Di bawah tulisannya muncul satu baris: “Catat utang Pak RT Rp30.000?” Ia berhenti dan membacanya pelan-pelan.',
          'Jeda itu bisa berarti banyak hal, dan kamu punya beberapa detik saja untuk tidak merusaknya.') },
      { id: 'arti', title: 'Tiga arti dari satu jeda', body:
        screens('Yang mungkin ada di kepalanya', 'Dari belakang, ketiganya terlihat sama: orang yang diam menatap layar.',
          { name: 'Kaget senang', state: 'ok', text: 'Lho, kok dia tahu', button: 'Catat' },
          { name: 'Curiga', state: 'error', text: 'Ini sudah tersimpan belum?', button: 'Kembali' },
          { name: 'Belum paham', state: 'empty', text: 'Ini iklan, atau pesan salah?' }) +
        p('Kalau kamu langsung berkata “itu fitur baru, tinggal dipencet saja”, ketiga kemungkinan itu lenyap. Yang tersisa hanya orang yang menuruti pembuat aplikasinya. Kamu tidak akan tahu apa yang terjadi di warung lain, tempat tidak ada kamu yang berdiri di belakang.') +
        p('Ketiganya juga menuntut perbaikan yang berbeda. Rasa curiga diobati dengan kalimat yang lebih jelas. Ketidakpahaman mungkin butuh bentuk yang tidak menyerupai iklan. Kaget senang tidak butuh apa-apa selain ketepatan. Kalau kamu salah membaca jedanya, kamu akan memperbaiki hal yang keliru.') },
      { id: 'sinyal', title: 'Sinyal yang layak dicatat', body:
        ul(b('Matanya naik lagi ke tulisannya.') + ' Ia sedang mencocokkan tebakanmu dengan ketikannya. Artinya saran itu dianggap serius.',
          b('Jarinya menuju tombol kembali.') + ' Ia khawatir sesuatu sudah berubah tanpa izin. Kalimatmu perlu lebih jelas bahwa ini baru tawaran.',
          b('Ia melanjutkan mengetik.') + ' Saran itu tidak terlihat atau tidak menarik. Lihat apakah barisnya tertutup papan ketik.',
          b('Ia menoleh kepadamu.') + ' Ia mencari petunjuk. Tersenyum saja, lalu tanya, “Menurut Ibu itu apa?”') +
        p('Keluhan yang paling berharga biasanya bernada pelan, seperti “ini tiga puluh ribu dari mana ya?” Mungkin aplikasimu menghitung dari harga menu, sementara Pak RT selalu diberi harga lama. Tebakannya benar menurut data dan salah menurut warung.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Setelah baris itu terbaca', 'Urutannya sengaja membuat kamu bicara paling akhir.',
          { at: 'Menit 0–1', title: 'Biarkan ia memutuskan', text: 'Ditekan, diabaikan, atau dihapus. Semua hasil sama berharganya.' },
          { at: 'Menit 1–4', title: 'Minta ia lanjut bekerja', text: 'Tunggu saran kedua dan ketiga. Yang pertama selalu tertolong rasa penasaran.' },
          { at: 'Menit 4–6', title: 'Buat tebakannya meleset', text: 'Minta ia menulis utang untuk dua nama contoh yang kembar, supaya utang asli tidak tercampur. Lihat apakah salahnya ketahuan.', tag: 'jangan dilewat' },
          { at: 'Menit 6–8', title: 'Suruh ia membatalkan', text: 'Dari saran yang sudah diterima, bisakah ia kembali tanpa bantuan? Pastikan semua catatan contoh terhapus.' },
          { at: 'Menit 8–10', title: 'Baru bertanya', text: '“Tadi waktu berhenti pertama kali, apa yang terlintas?”', mood: 'up' }) +
        p('Bagian ketiga dan keempat sering terlewat karena suasananya sedang gembira. Justru di sanalah kepercayaan diuji. Orang memaafkan tebakan yang salah kalau ia melihatnya sebelum tersimpan dan bisa membetulkannya sendiri.') +
        p('Catat juga apa yang terjadi di sekelilingnya. Kalau saran itu muncul saat tiga pembeli menunggu dan ia melewatinya begitu saja, coba lihat lagi ketika warung sepi. Orang yang sama bisa menerima tawaran yang sama pada jam dua siang.') },
      { id: 'pujian', title: 'Hati-hati dengan “wah, canggih”', body:
        p('Pujian di hari pertama menyenangkan dan hampir tidak berguna sebagai bukti. Ia menilai kejutan. Kamu butuh menilai kebiasaan, dan kebiasaan baru terlihat setelah kejutannya habis.',
          'Karena itu, tetapkan sebelum pulang apa yang akan kamu lihat beberapa hari lagi. Misalnya berapa saran yang diterima, berapa yang diubah lebih dulu, dan apakah kolom keterangan masih dipakai untuk mencatat utang tanpa menyentuh sarannya. Beri tahu pemilik warung bahwa kamu akan menghitung hal itu.',
          'Tanyakan juga satu hal yang tidak ada di datamu: apakah buku utang di laci masih diisi? Kalau masih, ada sesuatu yang belum ia percayakan kepada aplikasi. Mungkin ia takut HP hilang. Mungkin bukunya dibaca orang lain di rumah.') },
      { id: 'dingin', title: 'Kalau reaksinya biasa saja', body:
        p('Bisa jadi ia hanya melirik, menekan tombol, dan kembali menggoreng telur. Beberapa minggu kerjamu lewat dalam sedetik tanpa komentar.',
          'Itu hasil yang bagus. Pekerjaannya selesai dan perhatiannya kembali ke wajan. Rasa kecewamu wajar, sebab kamu mengingat setiap malam di balik baris tersebut. Catat satu perbaikan kecil yang kamu lihat, ucapkan terima kasih, dan bayar makan siangmu.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w11-27-jalan-setapak-di-rumput',
    title: 'Jalan Setapak di Rumput dan Kapan Memasang Batunya',
    excerpt: 'Jejak kaki yang memotong taman menunjukkan ke mana orang sebenarnya ingin pergi. Aplikasi juga punya jejak seperti itu, asal kamu tahu cara membacanya.',
    tags: ['Desain produk', 'Konsep'],
    lead: 'Hampir setiap taman punya garis tanah gundul yang memotong rumput dari satu sudut ke sudut lain. Tidak ada yang merencanakannya, dan semua orang tahu ke mana arahnya.',
    sections: [
      { id: 'garis', title: 'Garis yang digambar ribuan langkah', body:
        p('Perancang kota mengenal garis semacam itu dengan sebutan ' + b('desire path') + ', jalan yang lahir dari keinginan. Trotoar resminya rapi dan berbelok siku. Orang yang terburu-buru ke halte memotong lewat rumput, orang berikutnya mengikuti jejaknya, lalu rumput menyerah.',
          'Pengelola taman punya tiga pilihan. Memasang pagar dan papan larangan, menanam rumput lagi setiap musim, atau memasang batu di garis itu. Pilihan ketiga mengakui sesuatu yang penting: para pejalan sudah menyelesaikan sebagian pekerjaan merancang.') },
      { id: 'aplikasi', title: 'Bentuk rumput gundul di dalam aplikasi', body:
        p('Jejak di aplikasi tidak terlihat dari atas, tetapi polanya sama. Ada jalur resmi yang sepi, dan di dekatnya ada bagian yang aus karena dipakai untuk hal lain.') +
        table(['Jejaknya', 'Contoh', 'Arah yang dituju'],
          ['Nama diberi awalan', 'Produk “AA Kopi Susu” supaya muncul paling atas', 'Menu favorit'],
          ['Pesan ke diri sendiri', 'Menyimpan tautan di obrolan dengan nomor sendiri', 'Tempat simpan yang cepat'],
          ['Ekspor tiap hari', 'Unduh data hanya untuk menjumlahkan satu kolom', 'Angka total di layar'],
          ['Data palsu', 'Tamu “Rusak AC” menempati kamar 12', 'Status kamar tidak tersedia']) +
        p('Contoh terakhir umum di aplikasi penginapan kecil. Petugas butuh mencegah kamar 12 terjual, dan satu-satunya alat yang tersedia adalah pemesanan. Maka lahirlah seorang tamu bernama Rusak AC. Laporan jumlah tamu pun ikut salah.') },
      { id: 'kenapa', title: 'Kenapa jejak bisa dipercaya', body:
        p('Permintaan fitur adalah ramalan. Orang membayangkan apa yang akan ia pakai, dan ramalan sering meleset. Jejak adalah perbuatan yang sudah dibayar. Seseorang rela repot setiap hari melewati jalan yang tidak nyaman, dan kerepotan itu menunjukkan bahwa kebutuhannya nyata.',
          'Jejak juga sudah berisi rancangan. Dari “AA Kopi Susu” kamu tahu bahwa urutan penting, bahwa jumlahnya hanya beberapa, dan bahwa orang mau mengaturnya sendiri. Sebelum menggambar satu layar pun, kamu sudah punya tiga syarat.',
          'Dan yang paling ringan: orang tidak perlu diajak pindah. Mereka sudah ada di sana.') +
        p('Hal ini tidak membuat permintaan orang menjadi sia-sia. Permintaan memberi tahu apa yang mereka harapkan, jejak memberi tahu apa yang mereka kerjakan. Kalau keduanya menunjuk arah yang sama, kamu bisa melangkah dengan jauh lebih tenang.') },
      { id: 'batu', title: 'Memasang batu tanpa membelokkan jalannya', body:
        p('Godaan terbesar datang setelah kamu menemukan jejak. Kamu melihat orang menamai tamu palsu, lalu merancang modul perawatan lengkap dengan jadwal teknisi dan persetujuan manajer. Batunya sudah terpasang, hanya saja di tempat lain.',
          'Batu yang baik mengikuti garis gundulnya. Di layar tempat petugas biasa membuat tamu palsu, sediakan satu pilihan “tutup kamar”, dengan alasan singkat. Langkahnya tidak boleh lebih banyak dari sebelumnya. Kalau lebih banyak, orang akan kembali menginjak rumput.',
          'Manfaat tambahannya muncul sendiri. Laporan tamu kembali benar, dan daftar kamar rusak kini ada walau tidak pernah diminta.') +
        p('Uji sederhananya: minta petugas menutup kamar tanpa kamu beri tahu ada yang baru. Kalau ia menemukannya di tengah kebiasaan lamanya, batunya terpasang di garis yang benar. Kalau kamu harus menunjuk, letaknya masih meleset.') },
      { id: 'pagar', title: 'Garis yang tidak layak diperkeras', body:
        p('Ada jalan setapak yang menyeberangi rel kereta. Banyak dilewati, cepat, dan mematikan. Popularitas saja tidak cukup sebagai alasan.') +
        quad('Jejak yang mana?', 'Mulailah dari kotak yang disorot, tetapi tangani dulu bila ada bahaya.',
          ['Aman', 'Berbahaya'], ['Sering', 'Jarang'],
          [['Pasang batu', 'Permudah di tempat yang sama'], ['Bangun jembatan', 'Jalan lain yang aman dan sama cepat'], ['Catat dulu', 'Tunggu polanya terlihat'], ['Ajak bicara', 'Hubungi orangnya langsung']], 0) +
        p('Prinsip ini juga lemah untuk hal yang belum pernah ada. Jejak hanya menunjukkan ke mana orang berjalan dengan pilihan sekarang. Ia tidak akan memperlihatkan jembatan ke tempat yang belum pernah terpikir. Untuk itu kamu tetap perlu mengusulkan sesuatu dan mengujinya.',
          'Satu lagi: jejak yang sangat dalam kadang hanya warisan. Orang mengekspor data setiap hari karena dulu diminta seseorang yang sudah pindah kerja. Sebelum memasang batu, tanyakan apakah ujung jalannya masih dituju.') },
      { id: 'lain', title: 'Contoh dari dapur dan rak buku', body:
        p('Kebiasaan membaca jejak berguna di luar layar juga. Di dapur kantor, gelas selalu menumpuk di dekat dispenser walau raknya ada di sebelah wastafel. Pindahkan raknya ke dekat dispenser, dan papan “kembalikan gelas ke rak” bisa dicopot.',
          'Di perpustakaan, buku yang selalu ditinggalkan di meja dekat jendela memberi tahu petugas tempat orang suka membaca. Memasang keranjang pengembalian di sana lebih berhasil daripada menegur.',
          'Untuk mulai melatihnya, cari satu data yang jelas-jelas bohong di aplikasimu: nama aneh, tanggal mustahil, jumlah nol. Tanyakan ke mana orang itu sebenarnya sedang berjalan.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w11-28-mitos-menebak-tulisan-gampang',
    title: 'Mitos: Membaca Tulisan Singkat Pengguna Itu Gampang',
    excerpt: 'Pesan pendek yang langsung kamu pahami bisa punya banyak arti bagi aplikasi. Kenapa menebak itu sulit, dan bagaimana menebak tanpa merugikan orang.',
    tags: ['Parsing', 'UX'],
    lead: '“Bsk 2 dus ke mawar yg biasa.” Kamu mengerti kalimat itu dalam sedetik. Coba jelaskan caranya kepada mesin yang tidak tahu hari ini hari apa.',
    sections: [
      { id: 'mudah', title: 'Kenapa rasanya mudah', body:
        p('Agen es batu menerima pesanan seperti itu setiap hari lewat aplikasi pencatatnya. Kamu melihat polanya: ada waktu, jumlah, dan tujuan. Beberapa baris pencocokan teks, mungkin dibantu model bahasa, dan pesanan terisi sendiri. Kedengarannya pekerjaan sehari.',
          'Rasa mudah itu berasal dari otakmu yang mengisi kekosongan diam-diam. Kamu tahu bahwa “bsk” adalah besok, bahwa Mawar nama jalan, dan bahwa “yang biasa” berarti ukuran yang selalu dibeli pelanggan itu. Pengetahuan tersebut tidak ada di dalam kalimatnya.') +
        anatomy('Satu kalimat, empat teka-teki', 'Setiap potongan butuh keterangan dari luar kalimat.',
          ['Bsk', 'Besok dari kapan? Pesan yang ditulis pukul 00.20 biasanya berarti hari yang sama.'],
          ['2 dus', 'Dus kecil atau besar? Agen ini menjual keduanya.'],
          ['ke mawar', 'Jalan Mawar, Warung Mawar, atau Bu Mawar?'],
          ['yg biasa', 'Biasa menurut pesanan terakhir, atau pesanan tersering?']) +
        p('Pegawai baru di agen itu pun akan bingung membacanya. Ia butuh beberapa pekan untuk hafal siapa memesan apa. Kamu sedang meminta kode melakukannya di hari pertama.') },
      { id: 'biaya', title: 'Harga dari tebakan yang diam-diam', body:
        p('Tebakan yang gagal total tidak terlalu berbahaya, sebab orang langsung melihatnya. Yang merugikan adalah tebakan yang tampak masuk akal. Dua dus dikirim ke Jalan Mawar, padahal maksudnya Warung Mawar di ujung kota. Es mencair, ongkos dibayar dua kali, dan agen itu baru tahu setelah ditelepon.',
          'Lebih dalam lagi, kepercayaannya retak. Setelah satu kejadian semacam itu, ia akan memeriksa setiap pesanan satu per satu. Fitur yang dibuat untuk menghemat waktu berubah menjadi pekerjaan memeriksa.',
          'Model bahasa yang lebih pintar mengurangi jumlah salah baca. Ia tidak menghapus masalah dasarnya. Kalau ada dua Mawar dan kalimatnya tidak menyebut yang mana, jawaban yang benar memang tidak ada di sana. Model bahkan bisa menjawab dengan nada yakin, sehingga kekeliruannya lebih sulit dicurigai.') },
      { id: 'ganti', title: 'Pegangan yang lebih aman', body:
        p('Ganti tujuan “menebak dengan benar” menjadi “' + b('membuat tebakan mudah diperiksa') + '”. Kamu tidak perlu sempurna. Kamu perlu jujur, terlihat, dan bisa dibatalkan.') +
        ol('Tampilkan hasil bacaan dalam kalimat utuh: “Besok, Rabu 14 Mei: 2 dus besar ke Warung Mawar, Jl. Kenanga 8.”',
          'Tunggu persetujuan sebelum mengubah stok, jadwal, atau tagihan.',
          'Kalau ada dua kemungkinan yang sama kuat, tanyakan. Dua tombol nama lebih cepat daripada satu kesalahan.',
          'Simpan tulisan aslinya di samping hasilnya, supaya siapa pun bisa menelusuri asal kekeliruan.',
          'Ingat jawabannya. Kalau agen sudah memilih Warung Mawar untuk pelanggan itu, jangan bertanya lagi keesokan harinya.') +
        p('Perhatikan bagaimana tanggal ditulis lengkap. “Besok” yang diterjemahkan menjadi “Rabu 14 Mei” memberi orang kesempatan menemukan salahnya dengan sekali lirik.') },
      { id: 'seberapa', title: 'Tidak semua tebakan butuh izin yang sama', body:
        p('Meminta persetujuan untuk segala hal juga melelahkan, dan orang yang lelah akan menekan “Ya” tanpa membaca. Sesuaikan dengan akibatnya.') +
        dots('Seberapa ketat harus bertanya?', 'Makin sulit dibatalkan, makin banyak titiknya.',
          ['Mengurutkan saran', 1, 'Langsung saja, tidak ada yang berubah.'],
          ['Mengisi awal sebuah kolom', 2, 'Isi, dan biarkan mudah diganti.'],
          ['Membuat pesanan', 4, 'Tampilkan ringkasan, tunggu satu ketukan.'],
          ['Menagih atau menghapus', 5, 'Ringkasan jelas, konfirmasi, dan jejak siapa yang menyetujui.']) },
      { id: 'uji', title: 'Uji dengan tulisan sungguhan', body:
        p('Kalimat contoh karanganmu selalu rapi. Kumpulkan beberapa puluh tulisan nyata dengan izin pemiliknya, hapus nama dan alamat asli, lalu baca satu per satu. Tandai tiga kelompok: jelas, punya dua arti, dan tidak bisa dibaca tanpa bertanya.',
          'Jangan hanya menghitung berapa yang terbaca benar. Hitung juga berapa yang ' + b('salah tetapi terlihat benar') + '. Itulah angka yang menentukan apakah fitur ini aman dirilis.',
          'Kalau kelompok kedua besar, mungkin masalahnya lebih mudah diselesaikan dengan satu tombol “pesan seperti kemarin” daripada pembaca kalimat yang canggih.') +
        p('Lakukan lagi beberapa pekan setelah dipakai. Orang akan mulai menulis dengan gaya baru begitu tahu aplikasinya mengerti, misalnya memendekkan nama atau menggabungkan dua pesanan dalam satu kalimat. Daftar singkatan yang lengkap di hari pertama akan tertinggal sendiri.') },
      { id: 'benar', title: 'Kapan memang gampang', body:
        p('Kalau bentuk tulisannya ketat, menebak bisa sepele. Nomor resi dengan panjang tetap, plat nomor, atau kode seperti ' + c('INV-0231') + ' dapat dikenali dengan aturan sederhana dan hasil yang nyaris selalu tepat. Bidang yang sempit dan pemakai yang sedikit juga menolong, karena semua singkatannya bisa kamu daftar.',
          'Tanyakan saja kepada diri sendiri: seandainya orang asing membaca kalimat ini tanpa penjelasan, apakah ia akan sampai pada arti yang sama? Kalau ya, silakan tulis kodenya hari ini. Kalau orang asing itu perlu bertanya, aplikasimu juga perlu.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w11-29-formulir-panjang-jadi-satu-ketukan',
    title: 'Memangkas Formulir Sebelas Isian Menjadi Satu Ketukan',
    excerpt: 'Lima langkah memendekkan formulir tanpa membuang data yang dibutuhkan, dikerjakan penuh pada formulir sewa lapangan futsal beserta balasan untuk yang kecewa.',
    tags: ['Formulir', 'UX'],
    lead: 'Setiap isian di formulirmu pernah punya alasan. Hari ini kita periksa satu per satu apakah alasannya masih cukup kuat untuk menahan orang di depan layar.',
    sections: [
      { id: 'hitung', title: 'Langkah 1: hitung yang ada', body:
        p('Contohnya formulir sewa lapangan futsal yang diisi penjaga saat menerima telepon. Buka formulirnya dan tulis semua isian di kertas, termasuk yang tampak sepele. Hasilnya sebelas: nama, nomor HP, email, nama tim, lapangan, tanggal, jam mulai, jam selesai, sewa rompi, uang muka, catatan.',
          'Delapan di antaranya wajib. Penjaga butuh sekitar satu menit setengah untuk satu pemesanan, dan selama itu si penelepon mendengar suara ketikan. Catat waktu ini. Tanpa angka awal, kamu tidak akan tahu apakah perubahanmu menolong atau cuma terasa lebih rapi.') },
      { id: 'tanya', title: 'Langkah 2: tanyai setiap isian', body:
        p('Ajukan tiga pertanyaan berurutan. Siapa yang memakai nilai ini? Apa yang terjadi kalau kosong? Bisakah ditebak dari kebiasaan sebelumnya?') +
        table(['Isian', 'Temuan', 'Keputusan'],
          ['Nama, nomor HP', 'Pelanggan tetap sudah tersimpan', 'Cari dari nomor atau nama, sisanya terisi'],
          ['Email', 'Tidak pernah dipakai mengirim apa pun', 'Hapus'],
          ['Nama tim', 'Enak dibaca, jarang diisi', 'Pindah ke lanjutan'],
          ['Lapangan', 'Tim yang sama hampir selalu memilih yang sama', 'Tebak dari pesanan terakhir'],
          ['Tanggal, jam mulai', 'Sering berulang tiap minggu', 'Tebak: hari dan jam yang sama, minggu depannya'],
          ['Jam selesai', 'Durasi umumnya satu jam', 'Hitung otomatis, bisa diubah'],
          ['Rompi, uang muka', 'Baru jelas saat tim datang', 'Isi belakangan'],
          ['Catatan', 'Kadang penting', 'Tetap ada, tidak wajib']) +
        p('Email adalah contoh isian yang bertahan karena tidak pernah ditanya. Kalau tidak seorang pun bisa menyebut pemakainya, menghapusnya juga mengurangi data pribadi yang harus kamu jaga.') },
      { id: 'tebak', title: 'Langkah 3: isi tebakannya lebih dulu', body:
        p('Sekarang ubah urutannya. Penjaga mengetik nama atau tiga angka terakhir nomor HP, lalu layar menawarkan pesanan yang paling mungkin.') +
        quote('Tim Garuda, Lapangan 2, Selasa 20 Mei, 19.00 sampai 20.00. <strong>[Pesan]</strong> <strong>[Ubah]</strong>') +
        p('Tebakan harus terlihat sebagai tebakan. Tampilkan lengkap, sediakan tombol ubah di dekatnya, dan periksa dulu apakah lapangan itu memang kosong. Menawarkan jam yang sudah terisi lebih buruk daripada tidak menawarkan apa-apa.',
          'Ada nilai yang sebaiknya tidak pernah ditebak. Jumlah uang yang sudah dibayar, persetujuan syarat, dan pilihan yang menguntungkanmu seperti langganan tambahan harus diisi sendiri oleh orangnya.') +
        p('Kalau tebakannya dibuat dari pesanan terakhir, beri tahu asalnya dengan keterangan kecil seperti “sama seperti pekan lalu”. Penjaga jadi tahu kapan harus curiga, misalnya ketika tim itu baru saja pindah jadwal karena bulan puasa.') },
      { id: 'pindah', title: 'Langkah 4: pindahkan yang jarang disentuh', body:
        vs('Layar yang dilihat penjaga saat menelepon', 'Sebelum', 'Sesudah',
          ['Sebelas isian, delapan wajib', 'Satu kolom cari'],
          ['Pelanggan tetap mengisi dari awal', 'Satu ketukan “Pesan”'],
          ['Rompi ditanya di telepon', 'Diisi saat tim datang'],
          ['Pelanggan baru: delapan isian', 'Pelanggan baru: empat isian']) +
        p('Baris terakhir penting. Pelanggan baru belum punya kebiasaan yang bisa ditebak, jadi mereka tetap butuh formulir. Buat jalurnya pendek juga: nama, nomor, tanggal, jam.',
          'Bagian “lanjutan” harus tetap bisa ditemukan. Beri nama yang jelas, misalnya “Rompi, nama tim, catatan”, supaya orang tidak perlu membukanya hanya untuk tahu isinya.') },
      { id: 'ukur', title: 'Langkah 5: ukur ulang dengan orang yang sama', body:
        p('Kembali ke penjaga yang sama, pada jam telepon ramai, dan hitung lagi. Misalnya pelanggan tetap kini selesai dalam dua puluh detik dan pelanggan baru empat puluh lima. Periksa pula apakah kesalahan bertambah: tanggal keliru, lapangan tertukar, nomor kosong. Lebih cepat dengan lebih banyak salah pesan adalah kemunduran.',
          'Beberapa hari kemudian, lihat seberapa sering tebakan diubah. Kalau separuh penjaga selalu mengganti lapangannya, tebakan itu tidak menolong dan sebaiknya dikosongkan.') +
        p('Minta penjaga menerima satu telepon yang rumit juga, misalnya tim yang ingin dua jam di dua lapangan. Jalan singkat yang bagus tidak boleh membuat kasus panjang menjadi mustahil.') },
      { id: 'kecewa', title: 'Siapkan jawaban untuk yang kehilangan', body:
        p('Akan ada orang yang menyukai isian yang kamu pindahkan. Mungkin seorang penjaga selalu mengisi nama tim karena mencetaknya di papan. Tulis jawabannya sebelum rilis:') +
        quote('“Nama tim sekarang ada di bagian lanjutan, tidak dihapus. Kami memindahkannya supaya pesanan lewat telepon lebih cepat. Kalau Mas memakainya setiap hari, ceritakan untuk apa, mungkin ada cara yang lebih dekat.”') +
        checks('Periksa formulirmu',
          'Aku punya angka waktu sebelum mengubah apa pun.',
          'Setiap isian wajib punya pemakai yang bisa disebut.',
          'Tebakan terlihat jelas dan bisa diubah dengan sekali ketuk.',
          'Uang dan persetujuan tidak pernah diisi otomatis.',
          'Pengguna baru tetap punya jalur yang pendek.',
          'Aku mengukur ulang kecepatan dan jumlah kesalahan.') +
        p('Kalau waktumu hanya cukup untuk satu hal, hapus satu isian yang tidak punya pemakai. Itu perubahan paling kecil dengan rasa lega paling besar.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w11-30-fitur-kesayangan-harus-minggir',
    title: 'Fitur Mana yang Sulit Kamu Relakan?',
    excerpt: 'Setiap pembuat aplikasi punya satu bagian yang ia banggakan melebihi manfaatnya. Pemeriksaan jujur untuk memutuskan: pertahankan, pindahkan, atau lepas.',
    tags: ['Refleksi', 'Desain produk'],
    lead: 'Ada satu bagian aplikasi yang selalu kamu tunjukkan lebih dulu saat demo. Sekarang coba ingat, kapan terakhir kali pengguna menyebutnya tanpa kamu pancing?',
    sections: [
      { id: 'kenali', title: 'Temukan dulu yang mana', body:
        p('Fitur kesayangan jarang mengaku. Ia menyamar sebagai “ciri khas” atau “yang membedakan kita”. Beberapa petunjuk untuk menemukannya:') +
        ul('Kamu merasa sedikit tersinggung ketika seseorang bertanya untuk apa bagian itu.',
          'Kamu ingat malam-malam mengerjakannya lebih jelas daripada alasan membuatnya.',
          'Setiap kali data pemakaiannya rendah, kamu mencari penjelasan tentang datanya.',
          'Kamu pernah memperbaikinya padahal tidak ada yang mengeluh.') +
        p('Misalnya, kamu punya aplikasi pencatat uang saku untuk anak sekolah. Ada celengan yang bergoyang dan mengeluarkan koin setiap kali menabung. Animasinya butuh tiga minggu. Anak-anak suka di hari pertama. Setelah itu mereka menunggu celengan selesai bergoyang supaya bisa mencatat jajan berikutnya.') },
      { id: 'tanya', title: 'Lima pertanyaan yang agak perih', body:
        ol(b('Kalau fitur ini hilang nanti malam, siapa yang menghubungiku besok?') + ' Sebutkan orangnya, jangan “pengguna”.',
          b('Pekerjaan siapa yang selesai lebih cepat karenanya?') + ' Kalau jawabannya “jadi lebih menarik”, tanyakan lagi.',
          b('Berapa langkah yang ia tambahkan untuk orang yang tidak memakainya?') + ' Ini ongkos yang paling sering disembunyikan.',
          b('Kalau orang lain yang membuatnya, apa pendapatku?') + ' Bayangkan melihatnya di aplikasi milik tim sebelah.',
          b('Apa yang sebenarnya kutakutkan kalau ia dilepas?') + ' Tiga minggu yang terasa sia-sia? Komentar rekan? Rasa bahwa aplikasinya jadi biasa?') +
        p('Jawab secara tertulis. Di dalam kepala, pertanyaan keempat mudah dijawab dengan “ya, tapi keadaannya berbeda”. Di atas kertas, kalimat itu tampak seperti apa adanya, yaitu permintaan pengecualian untuk diri sendiri.') },
      { id: 'baca', title: 'Apa kata jawabanmu', body:
        table(['Pola jawaban', 'Kemungkinan', 'Tindakan'],
          ['Ada nama orang dan pekerjaan yang jelas', 'Fitur ini layak dibanggakan', 'Pertahankan, rapikan jalannya'],
          ['Sedikit pemakai, tetapi mereka sungguh bergantung', 'Berguna untuk sebagian', 'Pindahkan, sebutkan tempat barunya'],
          ['Tidak ada nama, ada ongkos untuk semua', 'Hanya kamu yang menikmatinya', 'Matikan untuk sebagian orang, lihat akibatnya'],
          ['Kamu tidak tahu', 'Belum pernah diukur', 'Cari datanya sebelum memutuskan']) +
        p('Celengan bergoyang tadi mungkin masuk baris kedua. Beberapa anak yang lebih kecil sangat menyukainya. Jalan tengahnya: animasi hanya muncul saat target tabungan tercapai. Kegembiraannya tetap ada, dan setiap hari biasa berlalu lebih cepat.') +
        p('Kalau kamu masuk baris terakhir, tahan keputusan ke dua arah. Hitung dulu berapa orang yang memakainya, lalu tanyai dua di antaranya. Pemakai yang diam sering lebih banyak daripada yang bersuara, dan kamu tidak ingin mengetahuinya setelah tombolnya hilang.') },
      { id: 'ongkos', title: 'Tentang tiga minggu yang sudah lewat', body:
        p('Pertanyaan kelima biasanya paling jujur. Kita mempertahankan sesuatu karena sudah membayar mahal, padahal pembayaran itu tidak bisa diambil kembali dengan cara apa pun. Yang masih bisa kamu pilih hanyalah ongkos mulai hari ini: detik yang dihabiskan pengguna, kode yang harus dijaga, layar yang makin sesak.',
          'Tiga minggu itu juga tidak hilang. Kamu belajar membuat animasi yang ringan, dan kamu belajar apa yang terasa menyenangkan pada hari pertama lalu mengganggu pada hari kesepuluh. Bekal itu ikut ke pekerjaan berikutnya walau kodenya dihapus.') +
        dots('Rasa kehilangan dari dekat', 'Gambaran untuk ditimbang sendiri, tanpa pengukuran.',
          ['Menghapus sekaligus', 5, 'Berat untukmu, mengagetkan bagi pemakainya.'],
          ['Memindah ke pengaturan', 3, 'Masih ada, orang perlu diberi tahu.'],
          ['Mematikan di awal', 2, 'Yang suka bisa menyalakan lagi.'],
          ['Membiarkan saja', 1, 'Ringan hari ini, ditagih pelan-pelan.']) },
      { id: 'adil', title: 'Jangan menghukum diri sendiri', body:
        p('Pemeriksaan ini bisa kebablasan. Tidak semua hal harus dibenarkan dengan angka. Sentuhan kecil yang membuat orang tersenyum tanpa memperlambat siapa pun boleh tinggal, dan aplikasi yang hanya berisi hal berguna kadang terasa seperti formulir pajak.',
          'Ada pula fitur yang jarang dipakai dan tetap harus ada, seperti unduh seluruh data atau pemulihan akun. Pemakainya sedikit, dan pada hari ia dibutuhkan tidak ada penggantinya. Jumlah pemakaian yang rendah hanyalah alasan untuk bertanya.',
          'Jadi garis ujinya sederhana: apakah kebanggaanmu dibayar oleh waktu orang lain? Kalau tidak, silakan bangga.') },
      { id: 'langkah', title: 'Satu langkah dan satu salam perpisahan', body:
        p('Pilih satu fitur yang jawabannya paling membuatmu gelisah. Selama dua pekan, sembunyikan dari sebagian pengguna atau pindahkan satu lapis lebih dalam. Tentukan sebelumnya apa yang akan membuatmu mengembalikannya, misalnya tiga orang menanyakannya.',
          'Kalau akhirnya dilepas, tulis perpisahan pendek di catatan tim: apa yang ingin ia lakukan, siapa yang sempat senang, dan apa yang kamu pelajari. Tiga kalimat cukup. Ada kepuasan tersendiri menutup sesuatu dengan rapi, dan rekan yang nanti mengusulkan celengan bergoyang versi kedua akan punya bahan bacaan.') +
        p('Sebutkan juga siapa yang harus diberi tahu lebih dulu. Pemakai setia sebaiknya mendengar kabar itu darimu, sebelum menemukannya sendiri di layar yang tiba-tiba berubah.') },
    ],
  },
];
