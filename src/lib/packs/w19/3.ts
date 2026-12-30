import { p, ul, ol, b, quote, table, vs, checks, story, chat, stack, fig, node, arr, row, pair, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w19-13-tagihan-waktu-mencari',
    title: 'Waktu Mencari Itu Ada Tagihannya, dan Pengguna yang Bayar',
    excerpt: 'Dari kursi tim, dua puluh menit mencari terasa gratis. Di sisi pengguna, tiap menitnya berwujud orang. Cara menghitungnya, dan cara angka itu mengubah pertanyaan.',
    tags: ['Dampak gangguan', 'Pengambilan keputusan'],
    lead: 'Tidak ada yang mengirim kuitansi ketika tim mencari penyebab selama setengah jam. Karena tidak ada kuitansi, mudah sekali mengira tidak ada yang membayar.',
    sections: [
      { id: 'apotek', title: 'Dua puluh menit yang terasa gratis', body:
        p('Bayangkan sebuah jaringan apotek. Sejak siang, resep dari dokter tidak muncul di layar apoteker. Timmu mencari penyebabnya dengan sungguh-sungguh. Kopi masih hangat, pendingin ruangan menyala, dan setelah dua puluh menit ada kemajuan yang lumayan.',
          'Kalau ditanya berapa biayanya, kamu mungkin menjawab: dua puluh menit kerja tiga orang. Jawaban itu benar untuk ruangan kalian.',
          'Di apotek, dua puluh menit yang sama berwujud lain. Apoteker menelepon klinik satu per satu untuk membacakan resep. Seorang ayah menunggu obat demam anaknya. Dua orang pulang dengan tangan kosong dan berniat kembali besok, padahal obatnya diperlukan malam ini.',
          'Tidak satu pun dari mereka tahu bahwa timmu sedang bekerja keras. Yang mereka lihat hanya layar kosong dan apoteker yang meminta maaf untuk hal yang tidak ia perbuat.') },
      { id: 'hitung', title: 'Memberi wujud pada satu menit', body:
        p('Angka pertama yang kamu perlukan hanya dua buah: berapa yang tertahan tadi, dan berapa yang tertahan sekarang. Misalnya pukul 13.10 ada 18 resep yang tidak muncul, dan pukul 13.30 ada 58. Selisihnya 40 resep dalam 20 menit, kira-kira dua resep setiap menit.') +
        fig('Dari jam ke orang', 'Angka contoh. Baris bawah adalah hal yang sama, dilihat dari meja apoteker.',
          row(pair(node('10 menit', 'membaca satu berkas'), node('20 resep', '20 orang menunggu')), arr(), pair(node('“Satu dugaan lagi”', 'terasa sebentar'), node('Antrean keluar toko', 'dua orang pulang', true)))) +
        p('Hitungan ini kasar, dan memang tidak perlu halus. Kamu tidak sedang menyusun laporan keuangan. Kamu sedang mencari tahu apakah “sepuluh menit lagi” berarti dua orang atau dua ratus orang, karena jawabannya mengubah keputusan.',
          'Setelah tahu bahwa satu menit sama dengan dua resep, kalimat “coba satu dugaan lagi” terdengar berbeda. Harganya sekarang ikut diucapkan.',
          'Tulis angkanya bersama jamnya di tempat yang terbaca semua orang. Kalau hanya kamu yang tahu, percakapan di ruangan akan tetap berjalan seolah waktu tidak berbiaya, dan kamu akan terdengar cerewet setiap kali menyebut jam.') },
      { id: 'lapangan', title: 'Yang tidak tercatat di server', body:
        p('Angka dari server menunjukkan jumlah yang gagal. Ia tidak menunjukkan seberapa kuat orang menahannya. Untuk itu kamu harus bertanya kepada orang yang berada di sana.',
          'Satu telepon ke apotek terdekat bisa mengubah gambaran. Mungkin apotekernya siang ini bertugas sendirian. Mungkin klinik tutup pukul tiga, sehingga setelah itu tidak ada lagi yang bisa membacakan resep lewat telepon. Tiba-tiba kamu punya tenggat yang tidak pernah ditulis di mana pun.') +
        iceberg('Gangguan dilihat dari catatan server', 'Bagian bawah hanya bisa diisi dengan bertanya.', '58 resep gagal tampil',
          'Apoteker yang bekerja sendirian', 'Klinik yang sebentar lagi tutup', 'Pasien yang sudah pulang', 'Resep yang dibacakan dan bisa salah dengar') +
        p('Baris terakhir penting. Jalan darurat sering membawa risiko baru. Membacakan nama obat lewat telepon memang menolong, tetapi membuka peluang salah tulis. Makin lama jalan itu dipakai, makin besar peluangnya.',
          'Itu sebabnya lama gangguan jarang bisa dinilai dari satu grafik. Dua gangguan dengan jumlah kegagalan yang sama bisa sangat berbeda beratnya, tergantung siapa yang menopangnya dan apa yang terjadi kalau orang itu keliru.') },
      { id: 'pertanyaan', title: 'Pertanyaan di papan ikut berubah', body:
        p('Selama biayanya tak terlihat, pertanyaan yang memimpin ruangan adalah “apa penyebabnya?”. Begitu biayanya terlihat, muncul pertanyaan lain: ' + b('apa yang paling cepat membuat resep muncul lagi?'),
          'Dua pertanyaan itu punya jawaban berbeda. Yang pertama memerlukan pemahaman. Yang kedua mungkin hanya memerlukan ingatan bahwa kemarin resepnya masih muncul, lalu cara kembali ke kemarin. Kalau tidak ada yang bisa dikembalikan, jawabannya mungkin mengirim daftar resep dari basis data ke apoteker setiap lima menit sampai sistemnya pulih.',
          'Cara itu tidak elegan, dan data resep termasuk data pribadi, sehingga pengirimannya harus lewat jalur yang memang diizinkan. Namun ia menjawab pertanyaan yang benar.',
          'Pilihan-pilihan seperti itu jarang muncul selama semua orang memikirkan sebab. Mereka baru terlihat ketika seseorang menulis pertanyaan kedua di tempat yang bisa dibaca semua orang.') },
      { id: 'batas', title: 'Angka untuk memilih, jangan untuk menekan', body:
        p('Hitungan ini bisa disalahgunakan. Berteriak “dua orang tiap menit!” kepada rekan yang sedang berpikir hanya menambah kepanikan, dan orang panik membuat kesalahan baru. Pakai angkanya untuk memilih jalan, lalu biarkan orang bekerja.',
          'Ada juga gangguan yang tagihannya tidak bertambah per menit. Laporan bulanan yang salah format sama merepotkannya pada menit kelima dan menit kelima puluh. Di sana kamu boleh mencari dengan tenang sampai tuntas.',
          'Sebaliknya, ada yang tagihannya melompat. Tidak ada yang kena sampai pukul lima, lalu semuanya kena bersamaan karena jam pulang. Karena itu, selain menghitung laju sekarang, tanyakan juga apa yang akan terjadi satu jam lagi. Kadang jawaban itulah yang membuatmu memilih memulihkan ketika keadaannya masih tampak sepi.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w19-14-telepon-setengah-jam-lagi',
    title: '“Setengah Jam Lagi Saya Tidak Sanggup”',
    excerpt: 'Telepon dari lapangan datang ketika tim masih asyik menebak. Satu kalimat itu adalah tenggat. Begini cara mendengarnya dan apa yang diubah saat itu juga.',
    tags: ['Dampak gangguan', 'Komunikasi'],
    lead: 'Suara di telepon tidak marah. Ia terdengar lelah, ada klakson di belakangnya, dan ia baru saja memberimu informasi paling penting sepanjang sore.',
    sections: [
      { id: 'momen', title: 'Dua angka dan satu telepon', body:
        p('Mesin pembayaran di sebuah pom bensin menolak semua kartu dan dompet digital. Pengemudi yang membawa uang tunai masih bisa dilayani. Di ruang tim, seseorang menulis di papan: pukul 16.40 ada 27 transaksi gagal, pukul 17.00 ada 48. Lalu teleponmu berdering.') +
        chat('Panggilan dari pom bensin', 'Perhatikan bahwa tidak satu pun kalimatnya bercerita tentang sistem.',
          { who: 'Pengawas', text: 'Yang tidak bawa tunai kami catat pelat nomornya.' },
          { who: 'Kamu', text: 'Masih aman di sana, Pak?', me: true },
          { who: 'Pengawas', text: 'Petugas saya cuma dua. Satu mencatat, satu mengatur jalan.' },
          { who: 'Pengawas', text: 'Jam lima lewat kantor pulang. Setengah jam lagi saya tidak sanggup.' }) +
        p('Kalimat terakhir mudah dijawab dengan “siap, Pak, sedang kami usahakan”. Kalau kamu berhenti di sana, kamu baru saja menerima tenggat dan memperlakukannya sebagai keluhan.',
          'Perbedaannya terasa beberapa menit kemudian. Keluhan cukup ditanggapi dengan sopan. Tenggat harus masuk ke papan, mengubah urutan kerja, dan diketahui oleh semua orang yang sedang menatap kode.') },
      { id: 'terjadi', title: 'Yang sedang diberitahukan kepadamu', body:
        p('Ada tiga keterangan di telepon itu yang tidak akan muncul di layar mana pun. Jalan daruratnya ditopang dua orang. Bebannya akan naik pada jam yang sudah diketahui. Dan ada titik ketika jalan darurat itu berhenti bekerja.',
          'Artinya grafikmu akan berubah bentuk. Sampai sekarang kegagalan bertambah kira-kira satu transaksi setiap menit. Setelah pukul lima lewat, lajunya naik, dan orang yang tadinya tertolong oleh catatan pelat nomor juga akan ikut tertahan.',
          'Pengawas itu juga menunjukkan kepercayaan. Ia menelepon sebelum keadaannya ambruk. Banyak orang lapangan baru menelepon sesudahnya, karena pengalaman mengajari mereka bahwa menelepon lebih awal tidak mengubah apa-apa.',
          'Karena itu reaksimu pada panggilan ini berumur panjang. Kalau kabar yang datang lebih awal disambut dengan tindakan, kabar berikutnya akan datang lebih awal pula. Kalau disambut dengan “sabar ya, Pak”, kamu akan tahu belakangan.') },
      { id: 'tanda', title: 'Bentuk lain dari kalimat yang sama', body:
        p('Tenggat dari lapangan jarang datang sebagai jam yang rapi. Kamu perlu mengenalinya dalam bahasa sehari-hari:') +
        ul('“Kertasnya tinggal sedikit.” Jalan daruratnya bergantung pada persediaan yang akan habis.',
          '“Nanti sif malam cuma ada satu orang.” Kapasitasnya turun pada jam tertentu.',
          '“Pelanggan sudah mulai ngomel.” Yang menipis adalah kesabaran, dan itu juga persediaan.',
          '“Sementara masih bisa kok.” Kata “sementara” layak kamu tanya: sampai kapan?') +
        p('Orang lapangan sering memperhalus kabar buruk supaya tidak dianggap manja. Kalau ragu, minta angka dengan ramah: “Kalau begini terus, Bapak kuat sampai pukul berapa?”',
          'Hindari pertanyaan yang jawabannya hanya ya atau tidak, seperti “masih bisa, kan?”. Pertanyaan itu meminta persetujuan, dan orang yang lelah biasanya akan memberikannya.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah telepon ditutup', body:
        ol(b('Tulis tenggatnya di papan.') + ' “17.30, petugas tidak sanggup lagi.” Letakkan di atas daftar dugaan.',
          b('Ganti pertanyaan yang tertulis di sana.') + ' Coret “apa penyebabnya?”, tulis “bagaimana kartu bisa dipakai lagi sebelum 17.30?”',
          b('Hitung mundur.') + ' Kalau mengembalikan versi butuh lima belas menit beserta pengujiannya, keputusan paling lambat diambil pukul 17.10.',
          b('Tambah tenaga di lapangan.') + ' Mungkin ada petugas dari pom bensin terdekat, atau satu jalur bisa dikhususkan untuk tunai.',
          b('Telepon balik.') + ' Sebutkan apa yang diputuskan dan kapan kamu menelepon lagi, walaupun belum ada hasil.') +
        p('Langkah ketiga sering mengejutkan. Tenggat setengah jam terasa longgar sampai kamu mengurangi waktu yang diperlukan untuk bertindak. Yang tersisa untuk mencari mungkin hanya delapan menit.',
          'Sebutkan sisa itu keras-keras kepada tim. “Kita punya delapan menit sebelum harus mulai mundur” jauh lebih mudah diikuti daripada “cepat, di sana sudah ramai”.') },
      { id: 'balik', title: 'Isi telepon baliknya', body:
        quote('“Pak, kami kembalikan sistemnya ke versi kemarin. Perkiraan selesai pukul 17.20. Tolong satu jalur khusus tunai dulu. Pukul 17.15 saya telepon lagi, berhasil atau belum.”') +
        p('Kalimat itu tidak memuat sebab, karena memang belum ada. Pengawas tidak kehilangan apa-apa. Yang ia perlukan adalah pegangan untuk mengatur dua petugasnya selama lima belas menit ke depan.',
          'Kalau ternyata tidak ada cara memulihkan sebelum 17.30, katakan juga secepatnya. Menutup jalur nontunai dan memasang papan di depan pom bensin memang pahit, tetapi lebih baik daripada antrean yang meluber ke jalan raya karena semua orang berharap sebentar lagi beres.',
          'Setelah semuanya selesai, ingat orang yang menelepon tadi. Kabari bahwa kabarnya mengubah keputusan tim. Pada gangguan berikutnya, ia akan menelepon lebih awal lagi.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w19-15-menit-menjadi-orang',
    title: 'Ubah Menit Menjadi Orang',
    excerpt: '“Sudah dua puluh menit” terdengar biasa. “Dua puluh keluarga menunggu” mengubah keputusan. Cara memilih satuan yang dirasakan pengguna saat gangguan.',
    tags: ['Dampak gangguan', 'Cara berpikir'],
    lead: 'Keran yang menetes tidak pernah terasa mendesak. Letakkan ember di bawahnya semalaman, dan paginya kamu memanggil tukang. Air yang terbuang sama saja, hanya sekarang kamu bisa melihatnya.',
    sections: [
      { id: 'ember', title: 'Satuan menentukan apa yang terasa', body:
        p('Menit adalah satuan yang netral. Semua orang memilikinya dalam jumlah yang sama, dan semua orang terbiasa membuangnya. Karena itu “kita sudah mencari dua puluh menit” nyaris tidak menimbulkan reaksi. Rapat saja sering molor selama itu.',
          'Ember mengubah tetesan menjadi benda. Saat gangguan, kamu memerlukan ember yang sama: satuan yang menangkap apa yang terjadi di sisi pengguna selama jam di dindingmu berjalan. Dua puluh menit bisa berarti dua puluh mobil, seratus pesanan, atau satu keluarga yang ketinggalan pesawat.',
          'Perhatikan bahwa kamu tidak menambah informasi baru. Data yang sama sudah ada sejak tadi di catatan server. Kamu hanya memindahkannya ke bentuk yang bisa dirasakan oleh orang yang harus memutuskan.') },
      { id: 'pilih', title: 'Memilih satuan yang tepat', body:
        p('Satuan yang baik bisa dibayangkan oleh semua orang di ruangan, termasuk yang tidak paham teknologi. Ia juga dekat dengan orang yang merasakan akibatnya. “Permintaan gagal” memenuhi yang pertama dengan susah payah, dan sama sekali tidak memenuhi yang kedua.') +
        table(['Aplikasi', 'Yang tercatat di server', 'Satuan yang terasa'],
          ['Penerimaan siswa baru', 'Unggahan gagal', 'Orang tua yang belum terdaftar'],
          ['Pengiriman katering', 'Galat jadwal', 'Kotak makan yang telat'],
          ['Kunjungan klinik', 'Waktu tunggu habis', 'Pasien yang antre ulang'],
          ['Transfer antarbank', 'Transaksi tertunda', 'Orang yang uangnya tidak jelas'],
          ['Kunci kamar kos', 'Perintah ditolak', 'Penghuni di luar pintu']) +
        p('Satu orang bisa menghasilkan banyak kegagalan karena mencoba berkali-kali. Seratus unggahan gagal mungkin berasal dari lima belas orang tua yang terus menekan tombol. Kalau bisa, hitung orangnya, atau sebutkan dengan jujur bahwa angkamu adalah jumlah percobaan.',
          'Satuan terbaik biasanya sudah dipakai oleh orang lapangan. Dengarkan kata yang mereka ucapkan ketika bercerita. Petugas katering menyebut kotak, sopir menyebut rit, perawat menyebut pasien. Pinjam kata itu, dan kamu tidak perlu menerjemahkan apa pun ketika menelepon mereka.') },
      { id: 'kenapa', title: 'Kenapa ini mempermudah keputusan', body:
        p('Memulihkan dulu sering menuntut pengorbanan yang terasa nyata bagi tim. Fitur baru ikut hilang, pencarian terputus, rilis harus diulang. Kalau di sisi lain timbangan hanya ada “dua puluh menit”, pengorbanan itu tampak terlalu besar.') +
        vs('Usulan yang sama dengan dua satuan', 'Dalam menit', 'Dalam orang',
          ['Kita butuh 15 menit lagi', '30 orang tua lagi tidak bisa mendaftar'],
          ['Mundur berarti rilis ulang Senin', 'Mundur berarti antreannya berhenti'],
          ['Sudah lama juga, ya', 'Sudah 60 keluarga yang gagal']) +
        p('Dengan satuan yang terasa, dua sisi timbangan bisa dibandingkan: satu rilis ulang yang merepotkan lima orang, melawan tiga puluh keluarga dalam seperempat jam berikutnya. Kamu tetap boleh memilih mencari. Bedanya, sekarang kamu memilihnya dengan mata terbuka.',
          'Satuan ini juga menjembatani orang yang berbeda bidang. Bagian layanan pelanggan, pemilik produk, dan programmer bisa berdebat berjam-jam soal tingkat kegentingan. Mereka jarang berdebat tentang apa artinya tiga puluh keluarga.',
          'Menyiapkannya pun murah. Pilih satuannya pada hari tenang, tulis di catatan penanganan gangguan, dan simpan kueri atau cara menghitungnya di sebelahnya. Saat keadaan kacau, kamu tinggal menjalankan.') },
      { id: 'lain', title: 'Prinsip yang sama di tempat lain', body:
        p('Petugas gudang yang ingin memperbaiki alur kerja sering menemui hal serupa. Berkata “barang terlalu lama di rak” tidak menggerakkan siapa pun. Menaruh semua barang yang terlambat di satu sudut, sampai sudut itu penuh dan menghalangi jalan, membuat masalahnya mendapat tempat di rapat.',
          'Di rumah pun begitu. Tagihan listrik yang ditulis dalam kilowatt jam sulit dirasakan. Kalau diterjemahkan menjadi “sama dengan uang jajan sepekan”, seisi rumah mulai mematikan lampu.',
          'Ketiga contoh ini memakai gerakan yang sama. Sesuatu yang bertambah diam-diam dipindahkan ke tempat yang tidak bisa diabaikan, dalam bentuk yang dikenal oleh orang yang bisa bertindak.') },
      { id: 'batas', title: 'Di mana cara ini bisa menyesatkan', body:
        p('Jumlah orang tidak selalu sebanding dengan beratnya akibat. Satu pasien yang hasil laboratoriumnya tidak bisa dibuka dokter mungkin lebih genting daripada seribu orang yang tidak bisa mengganti foto profil. Sebutkan keduanya: berapa orang, dan apa yang mereka tidak bisa lakukan.',
          'Hati-hati juga dengan perkiraan yang disulap menjadi fakta. Kalau kamu hanya punya dugaan kasar, katakan “kira-kira tiga puluh, dihitung dari jumlah percobaan”. Angka yang dibesar-besarkan memang menggerakkan orang sekali. Setelah ketahuan, angka berikutnya tidak dipercaya.',
          'Terakhir, satuan orang dipakai untuk memilih langkah, lalu disimpan. Rekan yang sedang membaca catatan galat tidak perlu mendengar jumlah keluarga setiap dua menit. Cukup sekali di awal dan sekali setiap keputusan ditinjau ulang.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w19-16-mitos-jalan-darurat-aman',
    title: 'Mitos: Sudah Ada Jalan Darurat, Jadi Bisa Santai',
    excerpt: 'Cara manual membuat gangguan tampak terkendali. Penopangnya adalah tenaga orang, dan tenaga habis. Pahami batas jalan darurat sebelum timmu melambat.',
    tags: ['Dampak gangguan', 'Penanganan gangguan'],
    lead: '“Sudah dicatat manual kok.” Kalimat itu membuat bahu semua orang turun dua sentimeter. Di ujung lain, seseorang mengambil pulpen kedua karena yang pertama sudah habis.',
    sections: [
      { id: 'terasa', title: 'Kenapa kabar ini begitu menenangkan', body:
        p('Selama belum ada jalan darurat, gangguan terdengar seperti alarm. Orang tertahan, pekerjaan berhenti, telepon berdering. Begitu ada cara manual, suaranya reda. Paket tetap diterima, pasien tetap dilayani, telepon berhenti berbunyi.',
          'Dari ruang tim, keadaan ini tampak seperti separuh pulih. Wajar kalau temponya ikut turun. Orang mulai mencari sebab dengan lebih santai, ada yang kembali ke pekerjaan lain, dan rencana mundur ditunda “supaya sekalian ketemu akarnya”.',
          'Jalan darurat memang keputusan yang bagus. Kekeliruannya terletak pada menganggapnya gratis dan tahan lama.',
          'Ada efek samping lain yang lebih halus. Karena telepon berhenti berdering, tim tidak lagi menerima kabar dari lapangan. Sunyi itu ditafsirkan sebagai aman, padahal petugas gudang hanya terlalu sibuk menulis untuk menelepon.') },
      { id: 'penopang', title: 'Siapa yang menopangnya', body:
        p('Lihat sebuah gudang ekspedisi yang pemindainya mati. Petugas menulis nomor resi dengan tangan, lalu berencana mengetiknya kembali nanti malam. Paket tetap bergerak. Di bawahnya ada lapisan-lapisan yang menahan semuanya.') +
        stack('Yang membuat pencatatan manual tetap berjalan', 'Kalau lapisan paling bawah goyah, semua di atasnya ikut turun.',
          { name: 'Paket tetap keluar', does: 'Yang dilihat tim dari jauh', without: 'gangguannya terlihat jelas' },
          { name: 'Catatan di kertas', does: 'Menggantikan pemindai untuk sementara', without: 'paket tidak terlacak' },
          { name: 'Ketelitian petugas', does: 'Menyalin angka panjang tanpa keliru', without: 'resi tertukar' },
          { name: 'Tenaga dan waktu lembur', does: 'Menulis sekarang, mengetik lagi nanti', without: 'semuanya berhenti' }) +
        p('Lapisan paling bawah berkurang setiap jam. Tidak ada grafik yang menunjukkannya, dan orangnya jarang mengeluh karena merasa sedang membantu.',
          'Coba lakukan sendiri. Salin dua puluh nomor resi berisi belasan karakter, lalu cocokkan dengan aslinya. Kamu akan tahu seberapa cepat mata mulai melompati angka, dan itu dilakukan sambil duduk tenang tanpa truk yang menunggu.') },
      { id: 'harga', title: 'Harga yang muncul belakangan', body:
        ul(b('Kesalahan.') + ' Menyalin nomor panjang ratusan kali menghasilkan salah tulis, dan salah tulis baru ketahuan ketika paketnya nyasar.',
          b('Pekerjaan ganda.') + ' Semua yang ditulis di kertas harus dimasukkan lagi setelah sistem pulih. Satu jam gangguan bisa menjadi tiga jam kerja.',
          b('Data yang bertabrakan.') + ' Kalau sistem hidup lagi sementara kertas belum disalin, dua catatan yang berbeda sama-sama terlihat resmi.',
          b('Kesempatan yang lewat.') + ' Selama tangan dipakai menulis, pekerjaan lain menunggu di belakang.') +
        p('Semua harga itu bertambah selama jalan darurat dipakai. Jadi waktu yang kamu beli dengan cara manual bukan waktu luang. Kamu meminjamnya dari petugas, dan bunganya jalan terus.',
          'Tim yang menyadari hal ini biasanya tetap memakai jalan darurat, dan tetap berterima kasih atasnya. Yang berubah adalah urutannya: selama jalan darurat bekerja, tenaga tim dipakai untuk memulihkan, dan pencarian akar masalah menunggu.') },
      { id: 'ganti', title: 'Kalimat yang lebih berguna', body:
        p('Ketika mendengar “sudah ada cara manual”, sambut dengan gembira, lalu ajukan tiga pertanyaan kepada orang yang menjalankannya:') +
        quote('“Sanggup sampai pukul berapa? Apa yang akan habis lebih dulu, orangnya, kertasnya, atau kesabaran pelanggannya? Setelah pulih, berapa lama merapikannya?”') +
        p('Jawaban pertama adalah tenggatmu yang sebenarnya. Tulis di samping jam sekarang. Jawaban kedua menunjukkan bantuan apa yang bisa dikirim supaya tenggatnya mundur, misalnya satu orang tambahan untuk menulis. Jawaban ketiga mencegah kejutan malam harinya.',
          'Pastikan kamu bertanya kepada orang yang memegang pulpen. Atasannya mungkin menjawab “aman sampai malam” dengan tulus, karena dari kantornya memang terlihat aman.',
          'Lalu pasang pengingat pada separuh waktu yang disebut. Kalau katanya sanggup sampai pukul empat dan sekarang pukul dua, telepon lagi pukul tiga. Perkiraan orang yang sedang lelah cenderung berubah.',
          'Kalau tenggatnya mustahil dikejar, cari cara mengurangi beban di sana. Menunda paket yang tidak mendesak atau mengalihkan sebagian ke gudang lain bisa membeli satu jam yang jujur, tanpa menghabiskan orang yang sama.') },
      { id: 'benar', title: 'Kapan kamu memang boleh santai', body:
        p('Ada jalan darurat yang benar-benar kuat. Pengalihan otomatis ke penyedia pembayaran cadangan, misalnya, bisa menampung semua transaksi tanpa menambah pekerjaan siapa pun, asalkan kapasitasnya memang disiapkan dan biayanya disetujui. Dalam keadaan itu mencari sebab dengan tenang adalah pilihan yang wajar.',
          'Ada juga proses yang volumenya kecil. Kalau perpustakaan desa hanya meminjamkan enam buku sehari, buku tulis bisa menggantikan aplikasi selama sepekan tanpa ada yang kelelahan.',
          'Pembedanya terletak pada penopangnya. Kalau yang menopang adalah mesin dengan kapasitas yang diketahui, atau pekerjaan manual yang ringan, kamu punya waktu. Kalau yang menopang adalah orang yang sudah menulis tanpa henti sejak pagi, kamu punya tenggat. Tanyakan dulu, baru turunkan bahumu.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w19-17-papan-dua-angka',
    title: 'Papan Dua Angka: Mengukur Gangguan Tiap Sepuluh Menit',
    excerpt: 'Jumlah sekarang, jumlah sepuluh menit kemudian, dan selisihnya. Papan sederhana ini memberi tahu kapan berhenti menebak dan mulai memulihkan.',
    tags: ['Dampak gangguan', 'Penanganan gangguan'],
    lead: 'Kamu tidak memerlukan dasbor untuk ini. Spidol dan papan cukup, atau satu pesan yang disematkan di grup. Yang penting, semua orang melihat angka yang sama.',
    sections: [
      { id: 'kasus', title: 'Kasusnya: pesanan katering makan siang', body:
        p('Sebuah layanan katering kantor menerima pesanan sampai pukul 10.30, lalu dapurnya mulai memasak. Pagi ini sebagian pesanan berhenti di status “menunggu” dan tidak pernah sampai ke dapur. Laporan pertama datang pukul 09.20. Kamu ditugasi menjaga keadaan sementara dua rekan mencari sebabnya.',
          'Pertanyaan yang akan datang berkali-kali adalah “seberapa parah?”. Papan dua angka menjawabnya tanpa kamu harus menebak.',
          'Kamu juga akan memakainya untuk hal yang lebih penting, yaitu menentukan kapan tim berhenti mencari. Tanpa angka, keputusan itu jatuh ke siapa yang paling lantang di ruangan.') },
      { id: 'pilih', title: 'Langkah 1: tentukan apa yang dihitung', body:
        p('Pilih satu hal yang dirasakan pengguna dan bisa kamu hitung berulang dengan cara yang sama. Di sini: ' + b('pesanan yang sudah dibayar tetapi belum sampai ke dapur lebih dari lima menit') + '.',
          'Batas lima menit itu penting. Tanpa batas, pesanan yang baru masuk sepuluh detik lalu ikut terhitung dan angkanya selalu tampak buruk. Tulis juga definisinya di papan, supaya orang yang menggantikanmu menghitung dengan cara yang sama.',
          'Kalau kamu tidak punya akses ke data, pakai hitungan lapangan. Minta admin dapur menyebut berapa kantor yang menelepon. Angkanya lebih kecil daripada kenyataan, tetapi perubahannya tetap bisa dibaca.',
          'Uji dulu cara menghitungnya satu kali sebelum diumumkan. Ambil dua atau tiga pesanan dari daftar dan pastikan mereka memang tertahan. Papan yang salah hitung akan mengarahkan semua orang ke tempat yang keliru dengan penuh percaya diri.') },
      { id: 'isi', title: 'Langkah 2: isi setiap sepuluh menit', body:
        table(['Jam', 'Tertahan', 'Selisih', 'Per menit'],
          ['09.25', '14', '-', '-'],
          ['09.35', '26', '+12', '1,2'],
          ['09.45', '45', '+19', '1,9'],
          ['09.55', '71', '+26', '2,6']) +
        p('Semua angka ini contoh. Lihat kolom terakhir lebih dulu. Lajunya naik, karena makin dekat ke batas pesan makin banyak orang memesan. Kalau kamu hanya menatap kolom kedua, kamu tahu keadaannya buruk. Kolom keempat memberitahumu bahwa sepuluh menit berikutnya akan lebih buruk daripada sepuluh menit tadi.',
          'Tulis angkanya walaupun tidak berubah. Dua baris yang sama adalah kabar bagus, dan orang perlu melihatnya. Papan yang berhenti diperbarui terbaca sebagai papan yang dilupakan.',
          'Cara menghitung laju sederhana saja: selisih dibagi jumlah menit di antara dua pencatatan. Kalau kamu terlambat dan baru mencatat pada menit ke-14, bagi dengan 14. Jamnya yang harus jujur, jaraknya boleh tidak rapi.') },
      { id: 'baca', title: 'Langkah 3: biarkan polanya memimpin obrolan', body:
        table(['Polanya', 'Artinya', 'Yang dibahas'],
          ['Naik, makin cepat', 'Menunggu makin mahal', 'Cara memulihkan, sekarang'],
          ['Naik, tetap', 'Biayanya bisa ditaksir', 'Batas waktu mencari'],
          ['Datar', 'Tidak ada korban baru', 'Menolong yang sudah tertahan'],
          ['Turun', 'Pulih, atau orang berhenti mencoba', 'Pastikan yang mana']) +
        p('Baris terakhir menjebak. Angka yang turun bisa berarti sistem membaik. Bisa juga berarti pelanggan sudah menyerah dan memesan nasi padang di seberang jalan. Bandingkan dengan jumlah pesanan yang berhasil. Kalau yang berhasil juga turun, orang sedang pergi.',
          'Pada kasus ini polanya naik makin cepat dan sebabnya belum terbukti. Pukul 09.55 obrolannya berpindah ke cara memulihkan. Tim menemukan bahwa versi kemarin bisa dikembalikan, lalu melakukannya.',
          'Tidak ada yang merasa diperintah untuk berhenti mencari. Papannya sendiri yang mengatakan bahwa sepuluh menit berikutnya bernilai hampir tiga puluh kotak makan, dan semua orang bisa membacanya sendiri.') },
      { id: 'tutup', title: 'Langkah 4: teruskan sampai yang tertahan habis', body:
        p('Pukul 10.05 versi lama berjalan. Papan belum boleh dihapus. Pukul 10.15 tidak ada pesanan baru yang tertahan, tetapi 78 pesanan lama masih berhenti di tempatnya. Tanpa papan, orang mudah menyatakan selesai, sementara 78 meja kantor tidak mendapat makan siang.',
          'Admin mengirim pesanan itu ke dapur secara manual, dan kolom “tertahan” turun menjadi nol pukul 10.40. Barulah gangguannya ditutup.',
          'Simpan foto papannya. Ketika tim membahas kejadian ini beberapa hari kemudian, deretan jam dan angka itu akan menjawab banyak pertanyaan yang ingatan sudah tidak sanggup menjawabnya.') +
        checks('Menyiapkan papan dua angka',
          'Yang dihitung dirasakan pengguna dan definisinya tertulis',
          'Setiap angka disertai jam',
          'Selisih dan laju per menit ikut ditulis',
          'Diperbarui tiap sepuluh menit walaupun tidak berubah',
          'Jumlah yang berhasil ikut dilihat saat angka turun',
          'Yang tertahan dari sebelumnya dihitung sampai habis') +
        p('Untuk gangguan yang berlangsung berjam-jam, sepuluh menit terlalu rapat. Geser menjadi setengah jam. Untuk gangguan yang hanya mengenai segelintir orang, tulis saja nama mereka satu per satu. Daftar nama lebih jujur daripada laju per menit.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w19-18-yang-membayar-waktumu',
    title: 'Siapa yang Membayar Waktu Mencarimu?',
    excerpt: 'Kalau aplikasimu macet sepuluh menit, siapa yang paling dulu merasakannya? Latihan mengenal orang di ujung sistem, sebelum mereka terpaksa meneleponmu.',
    tags: ['Refleksi', 'Pengguna'],
    lead: 'Sebutkan satu orang yang pekerjaannya berhenti ketika aplikasimu berhenti. Kalau yang muncul di kepalamu hanya kata “user”, tulisan ini untukmu.',
    sections: [
      { id: 'wajah', title: 'Dari kata “user” ke satu orang', body:
        p('Kata “user” berguna di kode dan kabur di kepala. Ia tidak punya jam kerja, tidak punya atasan, dan tidak pernah kehujanan. Sulit merasa bersalah kepada sebuah kata.',
          'Coba ganti dengan satu pekerjaan yang nyata: petugas loket terminal yang harus menjawab pertanyaan yang sama lima puluh kali, wali kelas yang mengisi nilai pukul sebelas malam setelah anaknya tidur, atau penjual yang ponselnya menjadi satu-satunya mesin kasir. Kamu tidak perlu mengarang riwayat hidupnya. Cukup tahu apa yang ia lakukan pada jam sistemmu paling ramai.',
          'Kalau sistemmu dipakai banyak jenis orang, pilih yang paling tidak punya pilihan lain. Pembeli bisa pindah ke toko sebelah. Pegawai loket tidak bisa pindah ke loket yang sistemnya hidup.') },
      { id: 'menit', title: 'Sepuluh menit di tempatnya', body:
        p('Pilih satu pekerjaan dari sistem yang kamu kenal, lalu susun apa yang terjadi kalau layarnya macet. Ini contoh untuk petugas loket terminal bus.') +
        story('Sepuluh menit di balik kaca loket', 'Contoh untuk ditiru. Ganti isinya dengan orang di ujung sistemmu.',
          { at: 'Menit 0', title: 'Layar berhenti', text: 'Ia menekan ulang. Mungkin jaringannya.' },
          { at: 'Menit 2', title: 'Penumpang bertanya', text: 'Ia menjawab “sebentar ya”, tanpa tahu apakah benar.' },
          { at: 'Menit 5', title: 'Bus tidak bisa menunggu', text: 'Ia menulis tiket di kertas dengan risiko kursi ganda.', mood: 'down' },
          { at: 'Menit 10', title: 'Bus berangkat', text: 'Tiga orang tertinggal, dan ia yang dimarahi.', tag: 'dibayar olehnya', mood: 'down' }) +
        p('Pada menit kesepuluh, mungkin kamu baru selesai membuka catatan server. Dua dunia itu berjalan pada jam yang sama.',
          'Saat menyusun versimu, tahan keinginan untuk melebih-lebihkan. Kejadian yang biasa sudah cukup kuat. Tulis apa yang dilakukan tangannya, apa yang ia katakan kepada orang di depannya, dan pilihan apa yang ia ambil tanpa bantuanmu.') },
      { id: 'tanya', title: 'Pertanyaan untuk dijawab dengan jujur', body:
        ol(b('Siapa yang pertama kali merasakan kalau aplikasimu macet?') + ' Pengguna yang membayar sering kali baru urutan kedua.',
          b('Kepada siapa mereka mengadu?') + ' Kalau kamu tidak tahu, kemungkinan pengaduannya berhenti di suatu tempat.',
          b('Pada jam berapa sepuluh menit menjadi paling mahal?') + ' Buka toko, jam pulang, malam sebelum tenggat?',
          b('Apa yang mereka pakai sebagai pengganti?') + ' Kertas, grup percakapan, ingatan, atau tidak ada.',
          b('Kapan terakhir kali kamu melihat mereka bekerja?') + ' Melihat langsung, atau setidaknya lewat panggilan video.') +
        p('Tidak apa-apa kalau beberapa jawabannya “tidak tahu”. Tandai saja. Tanda itu adalah daftar belanja untuk percakapan berikutnya dengan orang yang tahu.',
          'Orang yang tahu itu sering duduk dekat denganmu. Layanan pelanggan, tim penjualan, atau rekan yang dulu bekerja di lapangan biasanya senang ditanya, dan jarang ada programmer yang bertanya kepada mereka di luar saat gangguan.') },
      { id: 'baca', title: 'Apa yang terbaca dari jawabanmu', body:
        table(['Kalau jawabanmu...', 'Barangkali...'],
          ['Lancar untuk semuanya', 'Kamu akan cepat memilih memulihkan ketika gangguan datang'],
          ['Tahu orangnya, tidak tahu jamnya', 'Tanyakan jam sibuk, lalu hindari rilis di dekat jam itu'],
          ['Tidak tahu penggantinya', 'Timmu belum tahu berapa lama lapangan bisa bertahan'],
          ['Belum pernah melihat mereka bekerja', 'Kamu mengandalkan cerita yang sudah lewat beberapa tangan']) +
        p('Baris kedua sering memberi hasil paling cepat. Banyak gangguan menjadi menyakitkan karena rilisnya berdekatan dengan saat orang paling membutuhkan sistemnya. Menggeser jam rilis tidak memerlukan perubahan kode sama sekali.',
          'Baris terakhir juga patut diperhatikan kalau kamu bekerja jauh dari pengguna. Laporan yang sampai kepadamu sudah dipadatkan berkali-kali. Yang hilang di jalan biasanya justru hal kecil: tangan yang basah, layar yang silau, antrean yang menatap.',
          'Hal kecil seperti itu juga menjelaskan laporan yang tadinya terdengar aneh. “Tombolnya susah” bisa berarti sarung tangan. “Lama banget” bisa berarti lima detik yang dijalani sambil ditatap tujuh orang.') },
      { id: 'langkah', title: 'Satu langkah: menonton selama setengah jam', body:
        p('Minta izin untuk duduk diam di dekat seseorang yang memakai sistemmu pada jam sibuk. Jangan menjelaskan apa-apa dan jangan memperbaiki apa-apa. Catat saja berapa kali ia menunggu, dan apa yang ia lakukan selama menunggu.',
          'Kalau kamu belum bekerja, tonton kasir di minimarket ketika mesinnya lambat, atau petugas parkir ketika palangnya macet. Perhatikan wajahnya, lalu perhatikan wajah orang di belakang antrean.',
          'Simpan satu gambar dari sana. Suatu hari kamu akan berada di depan layar dengan jawaban yang terasa hampir ketemu, dan seseorang akan bertanya apakah sebaiknya mundur dulu. Gambar itu akan membantumu menjawab lebih cepat daripada prosedur mana pun.') },
    ],
  },
];
