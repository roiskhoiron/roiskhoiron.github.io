import { p, ul, ol, b, quote, table, vs, checks, story, chat, dots, receipt, anatomy, iceberg, fig, node, arr, ask, row, loop } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w47-07-ketika-menang-jadi-tujuan',
    title: 'Ketika Menang Diam-Diam Menggantikan Tujuan Semula',
    excerpt: 'Awalnya kamu membela pengguna. Beberapa balasan kemudian kamu membela tulisanmu sendiri. Pahami pergeseran itu dan cara kembali ke pertanyaan awal.',
    tags: ['Komunikasi', 'Pola pikir'],
    lead: 'Pergeserannya tidak terasa, karena kalimat yang kamu ucapkan tetap sama. Kamu masih menyebut kata “pengguna”, hanya saja yang sedang kamu jaga sudah lain.',
    sections: [
      { id: 'malam', title: 'Membaca untuk mencari celah', body:
        p('Pukul sebelas malam, lampu kamar sudah mati. Kamu membuka lagi utas perdebatan tadi siang dan membaca balasan terakhir rekanmu untuk ketiga kalinya. Di tengah paragraf ada satu kata: “pasti”.',
          'Ketemu. Kata “pasti” bisa diserang. Kamu mulai menyusun jawaban di kepala, memilih contoh yang paling telak, dan membayangkan ia terdiam membacanya. Ada rasa puas kecil yang muncul sebelum satu huruf pun diketik.',
          'Berhentilah di rasa puas itu, karena ia membawa informasi. Kamu baru saja membaca tulisan orang dengan saksama tanpa berusaha mengerti isinya. Kamu membacanya seperti penjaga gerbang memeriksa tas.') },
      { id: 'geser', title: 'Apa yang bergeser', body:
        p('Pada hari pertama, kamu punya pendapat tentang rancangan. Misalnya, di aplikasi koperasi simpan pinjam, menurutmu anggota harus menyetujui ulang setiap perubahan jadwal cicilan. Alasanmu jelas: tidak boleh ada anggota yang kaget melihat tagihan.',
          'Lalu pendapat itu dibantah, kamu menulis pembelaan, dan pembelaanmu dibantah lagi. Setiap tulisan menambah satu hal yang perlu dijaga.') +
        story('Yang dibela, hari demi hari', 'Gambaran contoh. Kalimat di permukaan tetap sama, isinya pelan-pelan berganti.',
          { at: 'Hari 1', title: 'Anggota koperasi', text: 'Jangan sampai mereka kaget oleh tagihan.', tag: 'soal rancangan', mood: 'up' },
          { at: 'Hari 2', title: 'Usulmu', text: 'Kamu mencari bukti bahwa persetujuan ulang itu perlu.' },
          { at: 'Hari 3', title: 'Tulisanmu', text: 'Kamu membela kalimat yang kemarin sudah telanjur terkirim.', mood: 'down' },
          { at: 'Hari 4', title: 'Namamu', text: 'Mengalah sekarang terasa seperti catatan resmi bahwa kamu keliru.', tag: 'soal gengsi', mood: 'down' }) +
        p('Di hari keempat, usul rekanmu bisa jadi lebih baik untuk anggota, dan kamu tetap akan kesal mendengarnya. Itulah tanda paling jelas bahwa tujuannya sudah berganti.') +
        p('Yang membuatnya sulit dilihat adalah kosakatanya. Sampai hari keempat pun kamu masih menulis “kasihan anggotanya”. Kata itu tidak bohong. Ia hanya sudah lama tidak diperiksa.') },
      { id: 'mahal', title: 'Kenapa mundur makin mahal', body:
        p('Pada balasan kedua, berkata “ada benarnya juga” nyaris gratis. Pada balasan kedua puluh, kalimat yang sama terasa seperti menarik semua yang pernah kamu tulis, di tempat yang dibaca seluruh tim.',
          'Harga itu kamu tetapkan sendiri. Rekan-rekanmu kebanyakan sudah lupa apa isi balasan ketujuhmu. Mereka hanya ingin tahu jadwal cicilannya akan bekerja seperti apa. Penonton yang kamu bayangkan jauh lebih teliti daripada penonton yang sebenarnya.',
          'Lawan bicaramu kemungkinan mengalami hal yang sama. Ia juga sedang memegang daftar kelemahan usulmu dan menghitung kerugian kalau harus mundur. Dua orang saling menunggu yang lain bergerak lebih dulu, dengan alasan yang persis sama.') +
        p('Kalau kamu ingin menurunkan harganya, mundurlah lebih awal dan dalam porsi kecil. Mengakui satu poin di balasan ketiga membuat balasan kesepuluh tidak perlu menanggung semuanya. Pengakuan kecil juga menular: orang lebih mudah melunak kepada lawan yang sudah melunak lebih dulu.') },
      { id: 'uji', title: 'Uji satu pertanyaan', body:
        p('Ada cara cepat untuk memeriksa posisimu. Tanyakan pada diri sendiri: ' + b('kalau besok terbukti usulnya lebih baik, aku akan senang atau kesal?')) +
        ul(b('Senang, atau setidaknya lega.') + ' Kamu masih membela pengguna. Teruskan diskusinya.',
          b('Kesal, tetapi bisa menerimanya.') + ' Wajar. Sebagian gengsi sudah ikut, dan kamu masih memegang kemudi.',
          b('Kesal, dan langsung mencari pengecualian.') + ' Berhenti menulis malam ini. Apa pun yang kamu kirim akan lebih banyak melayani harga dirimu.') +
        p('Pertanyaan ini bekerja karena ia melewati argumen. Alasanmu mungkin tetap kuat, dan memang bisa saja kamu benar. Yang diuji adalah apakah kamu masih bisa menerima kabar bahwa kamu salah.') },
      { id: 'kembali', title: 'Jalan kembali', body:
        p('Jalan kembali dimulai dengan membuka balasan pertamamu, yang ditulis sebelum semuanya memanas. Cari kalimat yang menyebut orang yang ingin kamu lindungi. Salin kalimat itu ke kertas, tutup utasnya, lalu tidur.',
          'Paginya, mulailah dari sana: “Aku baca ulang komentarku yang pertama. Yang kukhawatirkan cuma satu, anggota kaget melihat tagihan. Kalau caramu bisa mencegah itu, aku ikut caramu. Menurutmu bisa?”',
          'Kalimat itu mengubah posisi kalian. Rekanmu tidak lagi harus mengalahkanmu, ia cukup menunjukkan bahwa kekhawatiranmu tertangani. Mungkin ia punya jawabannya: pemberitahuan tujuh hari sebelum perubahan berlaku. Mungkin juga ia terdiam, lalu mengakui bahwa bagian itu belum terpikir.') +
        p('Apa pun jawabannya, kalian sudah kembali membahas anggota koperasi. Dari sana diskusi bisa selesai, karena ada orang yang benar-benar bisa ditanya.') },
      { id: 'boleh', title: 'Ingin menang itu manusiawi', body:
        p('Keinginan untuk menang tidak perlu dibuang seluruhnya. Dorongan itu yang membuatmu memeriksa ulang kasus tepi, mencari dokumentasi, dan menguji kode sampai larut. Dalam takaran yang pas, ia menghasilkan rancangan yang lebih kuat.',
          'Kamu hanya perlu tahu kapan ia mulai mengemudi sendiri. Dan ada saatnya kamu memang harus gigih: ketika data anggota bisa bocor atau uangnya bisa hilang, bertahanlah walau suasananya tidak enak. Bedanya, dalam keadaan itu kamu bisa menunjuk orang yang akan dirugikan, dan orang itu bukan dirimu.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w47-08-draf-balasan-pukul-sebelas-malam',
    title: 'Draf Balasan Pukul Sebelas Malam yang Terasa Sempurna',
    excerpt: 'Kamu menemukan celah di argumen rekanmu dan jawabannya sudah rapi di kepala. Kenali jebakan malam itu, lalu isi sepuluh menitnya dengan hal yang lebih berguna.',
    tags: ['Komunikasi', 'Kebiasaan kerja'],
    lead: 'Kalimatnya tajam, contohnya pas, dan tidak ada celah untuk dibantah. Justru karena sebagus itu, jangan kamu kirim malam ini.',
    sections: [
      { id: 'adegan', title: 'Di bawah selimut, layar masih menyala', body:
        p('Siangnya kalian berselisih soal aplikasi ojek kampus: tarif ditampilkan sebelum atau sesudah pengemudi ditemukan. Kamu yakin harus sebelum. Rekanmu yakin tarifnya bisa berubah, jadi lebih jujur kalau ditampilkan sesudahnya.',
          'Sekarang tubuhmu sudah rebah, tetapi kepalamu masih di kolom komentar. Kamu menggulir ke balasannya, menemukan satu kalimat yang terlalu yakin, dan jarimu bergerak ke kotak jawaban. Lima menit kemudian ada empat paragraf di sana.',
          'Kamu membacanya ulang. Bagus sekali. Kamu bahkan tersenyum sedikit.') +
        p('Ada satu hal yang tidak kamu lakukan dari tadi. Kamu belum bertanya kepada diri sendiri apakah mahasiswa yang memesan ojek itu lebih suka tahu tarif perkiraan sejak awal, atau tarif pasti belakangan. Padahal seluruh perdebatan ini tentang mereka.') },
      { id: 'sedang', title: 'Apa yang sedang kamu kerjakan', body:
        p('Dari luar, kamu terlihat sedang bekerja. Dari dalam, kamu sedang mencari tidur yang nyenyak. Ada perasaan belum selesai yang mengganggu, dan mengirim jawaban terbaik terasa seperti cara menutupnya.',
          'Sayangnya itu jarang berhasil. Setelah terkirim, kamu mulai menunggu. Kamu mengecek apakah sudah dibaca, menebak wajahnya, menyiapkan jawaban untuk jawabannya. Yang tadinya satu perasaan belum selesai berubah menjadi dua.') +
        iceberg('Balasan pukul 23.05', 'Rekanmu hanya menerima bagian atas. Bagian bawah ikut terasa lewat nadanya.', 'Empat paragraf tentang tarif',
          'Badan yang lelah sejak sore', 'Rasa tidak dihargai saat rapat', 'Keinginan agar ada yang mengakui usahamu', 'Takut terlihat kalah di depan tim') +
        p('Lihat baris ketiga dari daftar tersembunyi itu. Keinginan diakui adalah kebutuhan yang sah, hanya saja kolom komentar tentang tarif tidak bisa memenuhinya. Kalau itu yang kamu butuhkan, bicarakan dengan orang yang tepat di waktu lain, dengan kalimat yang memang membahas hal itu.') },
      { id: 'tanda', title: 'Tanda bahwa draf itu berbahaya', body:
        p('Draf yang berguna dan draf yang melukai kadang mirip. Beberapa ciri ini membantu membedakannya:') +
        ul('Kamu mengutip satu kata miliknya, dan sisanya membahas kata itu.',
          'Kamu menghapus kalimat “ada benarnya” karena terdengar lemah.',
          'Kamu membayangkan reaksi orang lain di tim saat membacanya.',
          'Kamu tidak bisa menyebut apa yang kamu harapkan ia lakukan setelah membaca.') +
        p('Ciri keempat paling menentukan. Balasan yang sehat selalu meminta sesuatu: jawaban, contoh, atau persetujuan atas usul baru. Kalau satu-satunya yang kamu harapkan adalah ia terdiam, itu belum layak disebut balasan.') +
        p('Jamnya sendiri juga pertanda. Di siang hari ada rekan, makan siang, dan pekerjaan lain yang mengencerkan kekesalan. Larut malam hanya ada kamu dan layar, sehingga satu kata bisa membesar sampai memenuhi kamar.') },
      { id: 'menit', title: 'Sepuluh menit yang lebih baik', body:
        ol(b('Simpan drafnya di catatan, di luar kotak balasan.') + ' Satu sentuhan tak sengaja di kotak balasan bisa mengirimnya. Hapus juga nama rekanmu dari catatan itu.',
          b('Gulir ke atas dan baca semua balasannya.') + ' Hanya miliknya, berurutan, tanpa punyamu di sela-selanya. Tulisannya sering terdengar berbeda ketika tidak dibaca sebagai jawaban.',
          b('Cari satu kalimat yang belum pernah kamu tanggapi.') + ' Hampir selalu ada. Dalam contoh tarif, mungkin ini: “Mahasiswa pernah protes karena angkanya berubah di tengah jalan.”',
          b('Tulis satu pertanyaan tentang kalimat itu.') + ' Contohnya, “Protesnya karena angkanya naik, atau karena tidak diberi tahu?”',
          b('Letakkan ponsel di luar jangkauan.') + ' Meja di seberang kamar sudah cukup jauh.') +
        p('Besok pagi kamu punya dua bahan: draf yang galak dan satu pertanyaan. Bacalah keduanya setelah minum. Kebanyakan orang akan memilih yang kedua, dan sebagian isi yang pertama masih bisa dipakai setelah dibersihkan.') +
        p('Kalau pikiranmu masih berputar setelah ponsel diletakkan, beri ia tempat di kertas: “Besok kutanyakan soal protes mahasiswa.” Kepala lebih mudah melepaskan sesuatu yang sudah dijadwalkan.') },
      { id: 'terkirim', title: 'Kalau sudah telanjur terkirim', body:
        p('Jangan menghapusnya diam-diam, karena notifikasinya mungkin sudah terbaca. Tambahkan satu balasan pendek begitu kamu sadar, malam itu atau pagi berikutnya.') +
        quote('“Balasanku semalam nadanya terlalu keras, maaf ya. Ada satu hal di komentarmu yang malah terlewat olehku: mahasiswa yang protes itu. Protesnya karena apa?”') +
        p('Kamu meminta maaf atas nadanya, dan pendapatmu tentang tarif masih boleh tetap sama. Orang jarang menolak permintaan maaf yang langsung diikuti rasa ingin tahu.') },
      { id: 'wajar', title: 'Malam yang boleh dipakai bekerja', body:
        p('Ada orang yang memang paling jernih berpikir di malam hari, dan ada tim yang rekan-rekannya baru bangun saat kamu mau tidur. Kalau begitu keadaanmu, menulis malam tidak masalah. Tulis, jadwalkan pengirimannya, lalu baca sekali lagi sebelum waktunya tiba.',
          'Patokannya tetap sama kapan pun jamnya. Periksa apakah kamu masih ingin tahu sesuatu dari orang itu. Selama ada yang ingin kamu ketahui, tulisanmu punya alasan untuk dikirim.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w47-09-dari-rancangan-ke-harga-diri',
    title: 'Bagaimana Pendapat Berubah Menjadi Bagian dari Dirimu',
    excerpt: 'Pendapat teknis mudah diganti selama ia hanya pendapat. Setelah belasan balasan, ia menempel pada harga diri. Kenali prosesnya dan cara melepasnya kembali.',
    tags: ['Pola pikir', 'Kerja tim'],
    lead: 'Coba ganti warna tombol yang kamu pilih lima menit lalu. Mudah. Sekarang ganti rancangan yang sudah kamu bela di depan delapan orang selama tiga hari.',
    sections: [
      { id: 'prinsip', title: 'Dua hal yang menempel jadi satu', body:
        p('Di awal diskusi ada dua hal yang terpisah: kamu, dan pendapatmu. Kamu meletakkan pendapat itu di meja, orang lain membolak-baliknya, dan kalau ternyata retak kamu bisa mengambil yang lain.',
          'Setiap kali kamu membelanya, jarak antara kamu dan pendapat itu mengecil. Kamu menaruh waktu, contoh, dan reputasi di atasnya. Lama-lama kritik terhadap rancangan terasa seperti kritik terhadap dirimu, padahal kata-kata yang dipakai pengkritiknya tidak berubah.',
          'Prinsipnya: ' + b('semakin banyak kamu menginvestasikan pembelaan, semakin sulit kamu menilai barangnya') + '. Ini berlaku untuk orang cerdas dan teliti juga, bahkan mungkin lebih, karena mereka pandai menemukan alasan.') +
        p('Proses ini berjalan tanpa izinmu. Kamu tidak pernah memutuskan, “Mulai sekarang, rancangan ini adalah aku.” Ia terjadi sedikit demi sedikit, lewat setiap paragraf pembelaan yang kamu tulis dengan sungguh-sungguh.') },
      { id: 'mekanis', title: 'Kenapa bisa begitu', body:
        table(['Yang terjadi', 'Akibatnya pada penilaianmu'],
          ['Kamu sudah menulis banyak', 'Berhenti terasa menyia-nyiakan semua tulisan itu'],
          ['Kamu mengatakannya di depan umum', 'Berubah pikiran terasa seperti tidak konsisten'],
          ['Kamu mencari bukti yang mendukung', 'Bukti yang melawan tampak seperti pengecualian'],
          ['Ada yang mendukungmu', 'Mengalah terasa seperti meninggalkan mereka']) +
        p('Tidak satu pun dari empat hal itu berkaitan dengan mutu rancangannya. Kode yang buruk dan kode yang bagus sama-sama akan terasa layak dibela setelah kamu menulis dua puluh paragraf tentangnya.',
          'Itu sebabnya rasa yakin yang kuat di ujung perdebatan adalah petunjuk yang lemah. Bandingkan dengan seberapa yakin kamu di hari pertama. Kalau keyakinanmu naik sementara faktanya tidak bertambah, kenaikan itu berasal dari pembelaan.') },
      { id: 'bahasa', title: 'Perubahan yang terdengar di kalimatmu', body:
        p('Pergeseran ini sulit dirasakan, tetapi mudah didengar. Perhatikan pilihan katamu dalam pembahasan aplikasi antrean puskesmas: nomor antrean diberikan lewat ponsel atau hanya di loket?') +
        vs('Kalimat yang sama, pemilik yang berbeda', 'Membela diri', 'Membahas rancangan',
          ['“Usulku sudah jelas dari awal.”', '“Usul antrean lewat ponsel lemah untuk pasien lansia.”'],
          ['“Kamu selalu mempersulit.”', '“Di bagian mana ini jadi sulit untuk loket?”'],
          ['“Aku sudah bilang kemarin.”', '“Alasan kemarin belum menjawab soal lansia.”'],
          ['“Terserah kalau tidak percaya.”', '“Kita coba di satu puskesmas dulu?”']) +
        p('Kolom kiri penuh dengan “aku” dan “kamu”. Kolom kanan penuh dengan pasien, loket, dan ponsel. Kamu bisa memeriksa drafmu dengan menghitung kata ganti orangnya sebelum mengirim.') +
        p('Pemeriksaan ini tidak menuduh siapa pun. Kadang kamu menghitungnya dan ternyata drafmu memang tentang pasien. Kadang kamu menemukan enam kata “aku” dalam empat kalimat, lalu tertawa sendiri dan menulis ulang.') },
      { id: 'lain', title: 'Terjadi juga di luar kantor', body:
        p('Kamu merekomendasikan jalan pintas kepada keluarga saat mudik. Di tengah jalan ternyata macet. Ada yang mengusulkan putar balik, dan kamu menjawab, “Sebentar lagi juga lancar.” Kamu tidak punya data soal itu. Kamu hanya punya rekomendasi yang tadi pagi kamu ucapkan dengan mantap.',
          'Andai orang asing di radio yang menyarankan jalan itu, kamu sudah memutar setir sejak setengah jam lalu. Jalannya sama, macetnya sama. Bedanya hanya siapa yang mengusulkan.') +
        p('Inilah gunanya menguji pendapat dengan mengganti pemiliknya. Tanyakan, “Kalau usul ini datang dari orang yang tidak kukenal, apakah aku masih akan mempertahankannya?” Jawaban yang berbeda berarti sebagian bobotnya berasal dari namamu.') },
      { id: 'lepas', title: 'Cara melepasnya', body:
        ul(b('Beri nama yang netral.') + ' Sebut “cara loket” dan “cara ponsel”, jangan “caraku” dan “caramu”. Setelah beberapa menit, orang bisa mengkritik keduanya tanpa melihat wajah siapa pun.',
          b('Tuliskan syarat menyerah di awal.') + ' “Kalau lebih dari separuh pasien di sini tidak membawa ponsel, cara ini gugur.” Syarat yang ditulis saat tenang akan menolongmu saat panas. Angkanya tentu disesuaikan dengan tempatmu.',
          b('Kritik usulmu sendiri lebih dulu.') + ' Begitu kamu menyebut satu kelemahannya, ia berhenti menjadi benteng.',
          b('Bertukar tempat sepuluh menit.') + ' Kamu membela cara loket, rekanmu membela cara ponsel. Rasanya kikuk, dan sering menghasilkan alasan yang belum pernah muncul.') +
        p('Cara kedua sebaiknya dilakukan paling awal, sebelum siapa pun menulis pembelaan. Setelah hari ketiga, syarat menyerah cenderung ditulis begitu tinggi sehingga tidak mungkin tercapai. Kalau sudah telanjur, mintalah orang ketiga yang mengusulkan angkanya.') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti berlaku', body:
        p('Jangan memakai gagasan ini sebagai senjata. Berkata “kamu cuma gengsi” kepada orang yang sedang menjelaskan risiko adalah cara menghindari isi pembicaraannya. Kamu hanya bisa memeriksa gengsimu sendiri.',
          'Merasa memiliki pekerjaan juga hal yang baik. Orang yang peduli pada rancangannya akan memeriksa detail yang dilewatkan orang lain. Yang kamu latih adalah kemampuan meletakkannya sebentar di meja ketika ada yang ingin melihat, lalu mengambilnya kembali, mungkin dengan bentuk yang sudah berubah.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w47-10-mitos-mengalah-berarti-tidak-mampu',
    title: 'Mitos: Mengalah Berarti Mengaku Tidak Mampu',
    excerpt: 'Berubah pikiran di depan tim terasa seperti kehilangan muka. Lihat apa yang sebenarnya ditangkap rekanmu, dan satu kalimat pendek untuk melakukannya.',
    tags: ['Pola pikir', 'Karier'],
    lead: 'Kamu sudah tahu rekanmu benar. Kamu tahu sejak dua balasan lalu. Yang belum kamu temukan adalah cara mengatakannya tanpa merasa mengecil.',
    sections: [
      { id: 'asal', title: 'Dari mana rasa mengecil itu datang', body:
        p('Pekerjaan ini membuat kita sering dinilai dari jawaban. Di sekolah yang benar mendapat nilai, saat wawancara yang lancar menjawab diterima, di rapat yang yakin didengarkan. Tidak heran kalau “aku keliru” terasa seperti menyerahkan sebagian harga diri.',
          'Untuk orang yang baru bergabung, rasanya lebih berat lagi. Kamu merasa masih harus membuktikan bahwa kamu pantas berada di sana, sehingga setiap kekalahan kecil terlihat seperti bukti sebaliknya. Yang senior punya versinya sendiri: takut wibawanya berkurang.',
          'Jadi keyakinan ini punya akar yang bisa dimengerti. Persoalannya, rekan kerja membaca kejadian itu dengan cara yang sangat berbeda.') },
      { id: 'dilihat', title: 'Yang dilihat orang lain', body:
        p('Bayangkan kamu sedang menonton. Dua rekan membahas aplikasi toko buku: ongkos kirim dihitung di keranjang atau di halaman pembayaran. Yang satu berkata, “Alasanmu soal pembeli yang kaget di akhir lebih kuat. Kita hitung di keranjang.” Lalu mereka lanjut bekerja.',
          'Apa kesanmu tentang orang itu? Kemungkinan besar kamu tidak berpikir ia bodoh. Kamu mencatat bahwa ia mendengarkan, dan bahwa memberinya masukan ada gunanya.') +
        vs('Satu kejadian, dua sudut pandang', 'Yang kamu takutkan', 'Yang biasanya ditangkap',
          ['“Aku kelihatan tidak paham”', '“Ia bisa menimbang alasan”'],
          ['“Usulku berikutnya tidak didengar”', '“Kalau ia bertahan, pasti ada sebabnya”'],
          ['“Mereka akan mengingatnya”', '“Bagus, sudah ada keputusan”']) +
        p('Baris kedua adalah keuntungan yang sering terlewat. Orang yang kadang berubah pikiran membuat pendiriannya punya arti. Orang yang tidak pernah berubah pikiran terdengar sama saja, entah ia sedang benar atau sedang keras kepala.') +
        p('Tentu ada yang mungkin tersenyum menang. Biasanya hanya sebentar, dan hanya satu orang. Rekan lainnya sudah membuka tugas berikutnya, senang karena toko bukunya segera punya hitungan ongkos kirim yang jelas.') },
      { id: 'biaya', title: 'Biaya mempertahankan muka', body:
        receipt('Harga tidak pernah mengalah', 'Tagihannya dicicil, sehingga jarang terasa sekaligus.', 'Orang berhenti memberi tahu',
          ['Rancangan yang lebih lemah', 'dipakai bertahun-tahun'],
          ['Masukan dari rekan', 'makin jarang datang'],
          ['Waktu diskusi', 'dua kali lebih lama'],
          ['Belajar hal baru', 'tertunda sampai kepepet']) +
        p('Baris kedua paling mahal. Setelah beberapa kali membentur tembok, rekanmu akan melihat bug di kodemu, menimbang tenaganya, lalu memilih diam. Kamu tidak akan pernah tahu berapa banyak yang tidak mereka sampaikan.') +
        p('Biaya itu juga menimpa rancangannya. Usul yang tidak boleh dikritik tidak pernah diperkuat. Ia masuk ke tangan pengguna dengan semua kelemahan yang sudah dilihat orang lain dan tidak berani disebutkan.') },
      { id: 'kalimat', title: 'Kalimat pendek sudah cukup', body:
        p('Saat akhirnya mengakui, banyak orang malah menulis panjang. Mereka menjelaskan kenapa dulu berpendapat lain, dalam keadaan apa pendapat itu masih benar, dan bagaimana sebenarnya mereka hampir sampai ke kesimpulan yang sama. Pembaca menangkapnya sebagai perlawanan terakhir.') +
        anatomy('Tiga potongan, selesai', 'Sebutkan alasannya, bukan hanya hasilnya, supaya terlihat apa yang mengubahmu.',
          ['Alasanmu soal pembeli yang kaget di akhir lebih kuat.', 'Menyebut alasan yang meyakinkanmu, dengan kata-katanya.'],
          ['Kita hitung ongkos kirim di keranjang.', 'Keputusan yang bisa langsung dikerjakan.'],
          ['Aku ubah hari ini.', 'Tindakan, tanda bahwa kamu sungguh-sungguh.']) +
        p('Hindari “ya sudah, terserah kamu”. Kalimat itu menyerahkan keputusan tanpa menyetujuinya, dan rekanmu akan tahu bahwa kamu menunggu caranya gagal.') +
        p('Kalau dulu kamu menolak dengan keras, tambahkan satu kalimat saja: “Kemarin aku terlalu cepat menolak.” Setelah itu berhenti. Kamu tidak sedang menulis laporan kejadian, dan rekanmu juga ingin segera kembali bekerja.') },
      { id: 'percaya', title: 'Keyakinan pengganti', body:
        p('Coba pegang yang ini: ' + b('kemampuanmu terlihat dari seberapa cepat kamu mengenali alasan yang lebih baik, dari mana pun datangnya') + '. Dengan ukuran itu, berubah pikiran adalah bagian dari pekerjaanmu, sama seperti memperbaiki kode setelah tesnya gagal.',
          'Kalau masih berat, mulai dari hal kecil. Pilih satu komentar review tentang nama atau susunan berkas yang memang masuk akal, lalu jawab, “Setuju, punyamu lebih jelas.” Tidak perlu ditambah apa-apa. Rasakan bahwa sore harinya semua berjalan biasa saja.') },
      { id: 'benar', title: 'Kapan kekhawatiran itu ada dasarnya', body:
        p('Ada lingkungan yang memang menghukum pengakuan. Atasan menyimpan daftar kesalahan, rekan mengungkitnya di rapat berikutnya. Di tempat seperti itu wajar kalau kamu lebih hati-hati. Mulailah dari obrolan berdua dengan orang yang kamu percaya, sebelum melakukannya di ruang ramai.',
          'Dan ada mengalah yang memang keliru: ketika kamu belum yakin, hanya lelah, sementara risikonya menimpa orang lain. Menyerah karena capek sebaiknya disebut apa adanya: “Aku belum yakin, tapi butuh jeda. Kita lanjut besok pagi?” Itu lebih jujur daripada setuju yang tidak kamu maksudkan.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w47-11-tiga-pertanyaan-sebelum-membalas',
    title: 'Tiga Pertanyaan di Kertas Sebelum Membalas Lagi',
    excerpt: 'Saringan pendek untuk balasan di perdebatan panjang: alasan terkuat lawan, bukti yang mengubahmu, dan hal baru yang dibawa. Lengkap dengan contoh terisi.',
    tags: ['Komunikasi', 'Kebiasaan kerja'],
    lead: 'Ambil kertas, jangan aplikasi catatan. Tangan yang menulis pelan memberi kepalamu waktu untuk menyusul.',
    sections: [
      { id: 'saringan', title: 'Saringannya', body:
        ol(b('Apa alasan terkuat dari pihak sana?') + ' Yang terkuat, dalam bentuk terbaiknya.',
          b('Bukti apa yang akan membuatku berubah pikiran?') + ' Sebutkan kejadian atau angka yang bisa dicari.',
          b('Apakah balasan ini membawa hal baru?') + ' Fakta, contoh, atau usul yang belum pernah tertulis.') +
        p('Isi sebelum menulis balasan, dan hanya untuk perdebatan yang sudah berjalan beberapa putaran. Untuk komentar biasa, saringan ini berlebihan dan akan membuatmu malas memakainya saat benar-benar perlu.') +
        p('Urutannya juga ada maksudnya. Pertanyaan pertama melonggarkan kepalan tangan, karena sulit marah kepada alasan yang baru saja kamu rumuskan sebaik mungkin. Pertanyaan kedua mengarahkan perhatian keluar, ke dunia tempat buktinya berada. Baru setelah itu kamu cukup tenang untuk menilai drafmu sendiri dengan jujur.') },
      { id: 'contoh', title: 'Satu contoh yang diisi penuh', body:
        p('Kasusnya aplikasi laundry. Menurutmu cucian yang belum diambil setelah tujuh hari harus dikenai biaya titip secara otomatis. Rekanmu menolak: ia ingin pemilik laundry yang menentukan, satu per satu. Kalian sudah bertukar delapan balasan, dan kamu punya draf kesembilan.') +
        table(['Pertanyaan', 'Isian pertama', 'Setelah dipikir lagi'],
          ['Alasan terkuatnya', '“Ia takut pelanggan marah.”', '“Pemilik mengenal pelanggannya. Yang sakit atau sedang mudik tidak pantas ditagih mesin.”'],
          ['Bukti yang mengubahku', '“Kalau ia bisa membuktikan aku salah.”', '“Kalau pemilik laundry ternyata sering memberi kelonggaran.”'],
          ['Hal baru di drafku', '“Penjelasan yang lebih lengkap.”', '“Tidak ada. Isinya sama dengan balasan keenam.”']) +
        p('Kolom tengah ditulis dalam satu menit dan terdengar masuk akal. Kolom kanan butuh lima menit, dan mengubah segalanya. Isian pertama untuk nomor satu merendahkan alasan rekanmu menjadi sekadar takut. Isian keduanya adalah sesuatu yang bisa kamu setujui.') +
        p('Baris ketiga paling pahit. Kamu sudah menghabiskan dua puluh menit untuk draf itu, dan ternyata isinya pengulangan. Lebih baik mengetahuinya di atas kertas daripada membaca balasan “kan sudah kujawab di atas” satu jam kemudian.') },
      { id: 'baca', title: 'Membaca hasilnya', body:
        p('Setelah tiga baris terisi, keputusanmu mengikuti jawabannya.') +
        fig('Kirim, cari, atau tunggu', 'Mulai dari pertanyaan ketiga karena paling cepat dijawab.',
          row(ask('Ada hal baru?'), arr('ya'), ask('Tahu bukti yang mengubahku?'), arr('ya'), node('Kirim', 'dibuka dengan alasan terkuatnya', true)),
          loop('Tidak ada hal baru: simpan drafnya. Tidak tahu buktinya: tutup laptop, lanjutkan besok.')) +
        p('Pertanyaan kedua yang kosong pantas diwaspadai. Kalau tidak ada bukti apa pun yang bisa mengubahmu, pihak sana sedang berbicara dengan pintu yang terkunci. Lebih adil mengakuinya kepada diri sendiri daripada meneruskan pertukaran yang hasilnya sudah kamu tetapkan.',
          'Dalam kasus laundry, isian nomor dua malah menunjukkan jalan keluar. Ada orang yang bisa ditanya, dan pertanyaannya jelas: seberapa sering pemilik memberi kelonggaran?') +
        p('Setelah terbiasa, seluruh proses ini berjalan sekitar lima menit. Lebih singkat daripada menulis balasan keempat paragraf, dan jauh lebih singkat daripada membaca jawabannya.') },
      { id: 'kirim', title: 'Balasan yang akhirnya dikirim', body:
        p('Draf kesembilan dibuang. Sebagai gantinya, kamu menulis:') +
        quote('“Kalau kutangkap, kekhawatiranmu begini: pemilik kenal pelanggannya, dan menagih orang yang sedang sakit lewat mesin itu tidak pantas. Aku setuju soal itu. Aku belum tahu seberapa sering kelonggaran seperti itu diberikan. Kutanyakan ke dua pemilik laundry besok. Kalau sering, aku ikut caramu.”') +
        p('Bandingkan dengan draf yang dibuang. Yang ini lebih pendek, mengakui satu hal, dan mengumumkan syarat menyerah. Rekanmu tidak perlu menyusun bantahan. Ia mungkin malah menawarkan nomor telepon pemilik laundry langganannya.',
          'Misalkan jawabannya: kelonggaran memang sering diberikan, tetapi pemilik suka lupa menagih yang lain. Kalian lalu sepakat bahwa biaya titip diusulkan otomatis, dan pemilik cukup menyentuh “tagih” atau “bebaskan”.') },
      { id: 'kesalahan', title: 'Kesalahan saat mengisinya', body:
        ul('Menulis versi lemah di nomor satu supaya mudah dikalahkan. Ujiannya: apakah rekanmu akan mengangguk kalau membacanya?',
          'Mengisi nomor dua dengan syarat yang mustahil, seperti “kalau semua pelanggan setuju”.',
          'Menganggap kata-kata baru sebagai hal baru. Menyusun ulang kalimat lama tetap dihitung nol.',
          'Memotret kertasnya lalu mengirimkannya sebagai bukti kebijaksanaanmu. Kertas itu untukmu sendiri.') +
        p('Kesalahan pertama paling sering terjadi, bahkan pada orang yang berniat baik. Kalau ragu, kirim isian nomor satu saja kepada rekanmu dan tanyakan apakah sudah tepat. Pesan pendek itu kadang menyelesaikan separuh perselisihan sebelum kamu menjelaskan apa pun.') },
      { id: 'kartu', title: 'Kartu untuk ditempel', body:
        checks('Sebelum menekan Kirim',
          'Alasan terkuat pihak sana sudah kutulis, dan ia akan setuju dengan bunyinya.',
          'Aku bisa menyebut satu kejadian yang akan membuatku berubah pikiran.',
          'Balasan ini membawa satu hal yang belum pernah tertulis.',
          'Kalimat pertamanya tentang maksud dia, kalimat terakhirnya meminta sesuatu yang jelas.',
          'Aku sudah minum, makan, atau tidur sejak merasa kesal.') +
        p('Butir terakhir terdengar bercanda, dan ternyata sering paling menentukan. Kalau ia belum tercentang, empat butir lainnya biasanya diisi dengan terburu-buru.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w47-12-pendapat-yang-pernah-kamu-tinggalkan',
    title: 'Pendapat yang Dulu Kamu Bela, Lalu Kamu Tinggalkan',
    excerpt: 'Ingat satu keyakinan teknis yang sudah kamu lepaskan. Apa yang mengubahmu, berapa lama, dan sudahkah kamu mengatakannya kepada orang yang dulu kamu debat?',
    tags: ['Refleksi', 'Pola pikir'],
    lead: 'Dirimu tiga tahun lalu mungkin akan mendebatmu hari ini, dengan sangat yakin. Menarik untuk tahu apa yang terjadi di antara kalian berdua.',
    sections: [
      { id: 'ingat', title: 'Temukan satu yang sungguhan', body:
        p('Cari pendapat teknis yang pernah kamu perjuangkan, dan sekarang tidak lagi kamu percayai. Boleh besar, seperti “semua aplikasi harus dipecah menjadi banyak layanan kecil”. Boleh kecil, seperti “komentar di kode itu tanda kodenya jelek”.',
          'Kalau tidak ada yang terlintas, buka kode atau catatan lamamu. Berhentilah di bagian yang membuatmu meringis. Di balik setiap ringisan biasanya ada keyakinan yang dulu terasa sangat benar.',
          'Tulis dua kalimat: “Dulu aku yakin bahwa ...” dan “Sekarang menurutku ...”. Dua kalimat itu menjadi bahan untuk semua pertanyaan berikutnya.') },
      { id: 'pengubah', title: 'Apa yang mengubahmu?', body:
        p('Pilih yang paling mendekati, walau sering ada lebih dari satu.') +
        dots('Yang mungkin menggeser pendapatmu', 'Titiknya gambaran seberapa dalam bekasnya bagi banyak orang. Milikmu boleh berbeda.',
          ['Kejadian yang kamu alami', 5, 'Kamu merawat sendiri akibat pilihanmu.'],
          ['Penjelasan seseorang', 3, 'Ada yang menjelaskan tanpa membuatmu merasa bodoh.'],
          ['Melihat cara tim lain', 3, 'Ternyata berjalan baik tanpa aturanmu.'],
          ['Waktu', 2, 'Pelan-pelan pudar, dan kamu lupa kapan.'],
          ['Kalah berdebat', 1, 'Bungkam di hari itu, belum tentu yakin.']) +
        ul(b('Kejadian.') + ' Kamu belajar dengan membayar. Tanyakan percobaan kecil apa yang bisa memberi pelajaran sama dengan harga lebih murah.',
          b('Penjelasan.') + ' Ingat-ingat cara orang itu bicara. Besar kemungkinan ia memahami maksudmu lebih dulu. Itu teknik yang bisa kamu tiru.',
          b('Waktu.') + ' Mungkin ada petunjuk yang datang lebih awal dan kamu abaikan. Coba sebutkan satu.') +
        p('Lihat juga baris paling bawah. Kalau kamu merasa pernah berubah karena kalah berdebat, periksa apakah kamu sungguh-sungguh yakin saat itu, atau baru yakin setelah melihat hasilnya.') },
      { id: 'lama', title: 'Berapa lama jaraknya?', body:
        p('Perkirakan waktu antara petunjuk pertama bahwa kamu keliru dan saat kamu mengakuinya, minimal kepada diri sendiri. Beberapa hari? Dua tahun?',
          'Jarak pendek menunjukkan bahwa kamu cukup nyaman memperbarui pikiran. Jarak panjang belum tentu buruk. Kadang buktinya memang datang perlahan. Yang layak dicurigai adalah jarak panjang yang disertai kesibukan mencari alasan, seperti “itu cuma kasus khusus” yang diucapkan sampai lima kali.') +
        story('Contoh satu perjalanan', 'Pendapatnya: “setiap kolom formulir wajib diisi supaya datanya lengkap”.',
          { at: 'Awal', title: 'Yakin penuh', text: 'Data yang bolong dianggap kelalaian.' },
          { at: '3 bulan', title: 'Petunjuk pertama', text: 'Kolom telepon berisi 0000 di banyak baris.', tag: 'diabaikan', mood: 'down' },
          { at: '8 bulan', title: 'Petunjuk kedua', text: 'Petugas pendaftaran bercerita ia mengarang isian.' },
          { at: '9 bulan', title: 'Berubah', text: 'Kolom wajib tinggal tiga, dan datanya lebih jujur.', mood: 'up' }) },
      { id: 'orang', title: 'Sudahkah kamu mengatakannya?', body:
        p('Di suatu tempat ada orang yang dulu menyampaikan persis hal yang sekarang kamu percayai, dan kamu membantahnya. Apakah ia tahu bahwa kamu sudah berubah?',
          'Banyak orang diam-diam mengganti pendapat, lalu bertingkah seolah dari dulu memang begitu. Mudah dimengerti, dan sayang sekali. Rekanmu tidak pernah tahu bahwa penjelasannya berguna, dan timmu kehilangan contoh bahwa berubah pikiran itu biasa.',
          'Kalau orangnya masih bisa dihubungi, pesannya cukup dua baris:') +
        chat('Pesan yang terlambat dua tahun', 'Contoh. Tidak perlu alasan panjang, dan tidak perlu menunggu momen yang pas.',
          { who: 'Kamu', text: 'Dulu kamu bilang formulirnya kebanyakan kolom wajib, dan aku ngotot. Ternyata kamu benar. Baru kerasa pas aku lihat isinya.', me: true },
          { who: 'Rekan lama', text: 'Haha, aku sendiri sudah lupa. Tapi makasih, ya!' }) +
        p('Jawaban seperti itu umum. Beban yang kamu bawa bertahun-tahun sering tidak tercatat di pihak sana.') +
        p('Kalau orangnya sudah tidak bisa dihubungi, ceritakan saja kepada timmu yang sekarang. “Dulu ada yang memberi tahu aku soal ini dan aku tidak percaya” adalah pembuka yang bagus untuk membahas aturan yang ingin kalian tinjau.') },
      { id: 'sekarang', title: 'Putar pertanyaannya ke hari ini', body:
        p('Sekarang bagian yang lebih menantang. Pendapat mana yang hari ini kamu pegang erat dan mungkin akan kamu tinggalkan tiga tahun lagi? Kamu tentu tidak bisa memastikannya, tetapi kamu bisa mencari calonnya:') +
        ul('Pendapat yang membuatmu paling cepat kesal ketika dibantah.',
          'Pendapat yang kamu warisi dari orang yang kamu kagumi, dan belum pernah kamu uji sendiri.',
          'Pendapat yang selalu kamu mulai dengan kata “semua” atau “tidak pernah”.') +
        p('Menemukan satu calon tidak berarti kamu harus melepaskannya. Kamu hanya menandainya sebagai titipan, sesuatu yang sedang kamu pegang sambil tetap memperhatikan.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pilih salah satu calon tadi dan tulis: “Aku akan berubah pikiran kalau melihat [kejadian].” Simpan bersama tanggal hari ini. Di pembahasan berikutnya yang menyentuh topik itu, bacalah dulu sebelum bicara.',
          'Atau, kalau kamu lebih suka langkah yang hangat, kirim pesan dua baris itu hari ini. Efeknya sering lebih besar bagimu daripada bagi penerimanya: sekali kamu mengatakan “ternyata kamu benar” dan dunia tetap berputar, kali berikutnya terasa jauh lebih ringan.') },
    ],
  },
];
