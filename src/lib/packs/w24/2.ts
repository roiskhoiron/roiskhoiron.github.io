import { p, ul, ol, b, quote, table, vs, checks, story, chat, anatomy, fig, node, arr, row, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w24-07-yang-itu-sudah-pasti-benar',
    title: '“Yang Itu Sudah Pasti Benar”: Kalimat yang Menghentikan Pencarian',
    excerpt: 'Alasannya bagus, orangnya jujur, dan pencarian pun pindah ke tempat lain. Begini cara satu kata “pasti” membuat dua orang melewati bug yang sama.',
    tags: ['Debugging', 'Komunikasi'],
    lead: 'Kebohongan jarang menyembunyikan bug. Yang jauh lebih sering menyembunyikannya adalah kalimat tulus dari orang yang tahu banyak, diucapkan dengan nada tenang, dan disertai alasan yang masuk akal.',
    sections: [
      { id: 'apotek', title: 'Dua orang di depan layar stok', body:
        p('Aplikasi sebuah apotek menunjukkan sisa tiga botol obat batuk. Di rak tidak ada satu pun. Kamu dan seorang rekan menelusuri kodenya, lalu jarinya berhenti di bagian pembaruan stok.') +
        chat('Percakapan setengah menit', 'Tidak ada yang berbohong. Pencarian tetap berhenti di tempat yang salah.',
          { who: 'Rekan', text: 'Yang ini sudah dicek?' },
          { who: 'Kamu', text: 'Stok malam? Itu sudah pasti benar. Tiap pukul dua dicocokkan dengan gudang. Dari dulu begitu.', me: true },
          { who: 'Rekan', text: 'Oh, oke. Lanjut ke bawah ya.' }) +
        p('Alasanmu bukan karangan. Pencocokan malam itu ada, berjalan, dan pernah menyelamatkan banyak selisih. Rekanmu mengangguk karena penjelasannya memang bagus. Kalian pindah ke berkas berikutnya, dan jawabannya tertinggal di belakang.') },
      { id: 'pagar', title: 'Kata yang bekerja seperti pagar', body:
        p('“Pasti” punya dua tugas dalam percakapan. Yang pertama menyampaikan tingkat keyakinan. Yang kedua, yang jarang disadari, memberi tahu pendengar bahwa bertanya lebih jauh tidak diperlukan. Orang yang sopan akan menghormatinya.',
          'Pagar itu juga berlaku untuk pengucapnya. Setelah mengatakan “pasti” dengan suara keras, kamu punya sesuatu yang harus dijaga. Membuka lagi bagian itu sepuluh menit kemudian terasa seperti menarik ucapan sendiri, jadi kamu mencari alasan untuk melihat ke tempat lain.',
          'Akibatnya aneh: bagian yang paling diyakini justru menjadi satu-satunya bagian yang tidak punya catatan pemeriksaan.') },
      { id: 'dua', title: 'Dua pernyataan dalam satu tarikan napas', body:
        p('Kalau jawaban tadi dibongkar, isinya ternyata berlapis. Hanya sebagian yang benar-benar kamu ketahui.') +
        anatomy('Membongkar satu jawaban', 'Potongan pertama bisa dibuktikan. Dua sisanya menumpang.',
          ['Tiap pukul dua dicocokkan dengan gudang.', 'Fakta. Ada catatan prosesnya, bisa dibuka sekarang.'],
          ['Jadi stoknya pasti benar.', 'Dugaan. Benar pukul dua belum tentu benar pukul empat sore.'],
          ['Dari dulu begitu.', 'Pengalaman. Berguna, tetapi tidak bicara tentang perubahan bulan lalu.']) +
        p('Pada contoh ini, apotek baru saja membuka penjualan lewat pesan singkat, dan kasirnya mencatat pesanan itu di menu yang belum mengurangi stok sampai pencocokan berikutnya. Fakta pertama tetap benar seluruhnya. Kesimpulannya yang sudah kedaluwarsa.') },
      { id: 'percaya', title: 'Kenapa rekanmu ikut lewat', body:
        p('Orang yang mendengar biasanya mempertimbangkan siapa yang bicara, bukan hanya isinya. Kamu yang menulis kodenya, jadi kamu dianggap paling tahu. Itu jalan pintas yang wajar dan hampir selalu menghemat waktu.',
          'Hanya saja, penulis kode adalah orang yang paling hafal ' + b('maksud') + ' kode itu, sehingga ia juga yang paling mudah melihat maksudnya alih-alih perilakunya. Dua orang yang saling percaya bisa menghasilkan satu pemeriksaan yang tidak pernah terjadi. Masing-masing mengira yang lain sudah melakukannya.') },
      { id: 'periksa', title: 'Bukti yang masih segar', body:
        p('Ada satu pertanyaan lagi yang jarang diajukan: buktinya diambil kapan? Kamu mungkin memang pernah menguji pembaruan stok itu dengan teliti. Pengujian tersebut menjawab keadaan pada hari itu, dengan cara berjualan pada hari itu. Setelah apotek menambah jalur penjualan, jawabannya perlu diminta ulang.',
          'Bandingkan tanggal bukti dengan tanggal perubahan terakhir di sekitarnya. Kalau buktinya lebih tua, keyakinanmu turun pangkat menjadi dugaan yang bagus. Ia masih boleh dipakai untuk menentukan urutan pencarian, tetapi belum cukup untuk menutup sebuah tempat.',
          'Pada kasus ini pembuktiannya sederhana. Catat satu penjualan lewat pesan singkat, lihat angka stoknya sebelum dan sesudah. Dua menit, dan kalian berdua melihat angka yang tidak bergerak itu dengan mata sendiri.') },
      { id: 'ganti', title: 'Kalimat yang menjaga pencarian tetap terbuka', body:
        p('Kamu tidak perlu menghapus keyakinan dari obrolan. Cukup sertakan asal-usulnya, supaya pendengar bisa menilai sendiri.') +
        table(['Yang biasa diucapkan', 'Versi yang menyebut buktinya'],
          ['“Itu pasti benar.”', '“Itu kuuji Senin dengan lima data. Setelah itu belum.”'],
          ['“Dari dulu begitu.”', '“Tidak ada keluhan sejak lama. Yang baru: pesanan lewat pesan singkat.”'],
          ['“Kan sudah dicocokkan.”', '“Dicocokkan pukul dua. Siang ini belum ada yang mengecek.”'],
          ['“Sudah kucek.”', '“Sudah kubaca. Belum kucoba.”']) +
        p('Versi kanan sedikit lebih panjang, dan sering kali kamu sendiri yang berhenti di tengah kalimat. “Setelah itu belum” terdengar jelas ketika diucapkan.',
          'Kalau kamu berada di posisi rekan, ada balasan yang ramah untuk kata “pasti”: “Oke. Kita lihat sekali saja biar bisa dicoret?” Kalimat itu tidak menuduh siapa pun. Ia hanya meminta satu pengamatan sebelum pagar dipasang.',
          'Tentu ada keyakinan yang layak dibiarkan. Kalau setiap “pasti” harus dibuktikan dalam semua obrolan, orang akan malas bicara denganmu. Aturan ini berlaku sempit: ketika ada bug yang sedang dicari dan sebuah bagian hendak dikeluarkan dari daftar, kata “pasti” harus datang bersama buktinya.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w24-08-yang-ini-sudah-dicek',
    title: '“Yang Ini Sudah Dicek?” dan Setengah Detik Sebelum Menjawab',
    excerpt: 'Rekanmu menunjuk satu baris dan bertanya. Jawabanmu dalam setengah detik berikutnya bisa membuka bugnya atau menutupnya satu hari lagi.',
    tags: ['Debugging', 'Kolaborasi'],
    lead: 'Seseorang menarik kursi ke mejamu, membaca layar selama semenit, lalu menunjuk baris yang tidak kamu duga. Pertanyaannya cuma empat kata. Mulutmu sudah menjawab sebelum kepalamu ikut.',
    sections: [
      { id: 'kursi', title: 'Situasi yang mudah dikenali', body:
        p('Bayangkan aplikasi pemesanan bioskop. Dua orang mendapat kursi F7 untuk film yang sama, dan kamu mengejar penyebabnya sejak kemarin lusa. Rekanmu duduk di sebelah, melihat fungsi pengunci kursi, lalu bertanya, “Yang ini sudah dicek?”',
          'Jawaban langsung keluar: “Kuncinya? Itu sudah pasti jalan. Dari dulu kan pakai itu.” Rekanmu mengangguk. Kalian menggulir ke bawah.',
          'Seluruh adegan itu selesai dalam beberapa detik. Tidak ada yang merasa sebuah keputusan baru saja dibuat. Padahal satu tempat baru saja dikeluarkan dari pencarian, dan alasannya hanya nada bicaramu.') },
      { id: 'refleks', title: 'Dari mana jawaban secepat itu datang', body:
        p('Jawaban yang datang tanpa jeda hampir selalu diambil dari ingatan. Kamu tidak memeriksa, kamu mengenang. Ingatan itu bisa berasal dari enam bulan lalu, dari dokumentasi, atau dari perasaan umum bahwa bagian itu tidak pernah merepotkan.',
          'Ada juga unsur sosial. Pertanyaan “sudah dicek?” mudah terdengar seperti “masa belum dicek?”. Setelah tiga hari tanpa hasil, kamu ingin terlihat sudah bekerja dengan benar. Menjawab “sudah” terasa lebih aman daripada “sebentar, kayaknya belum”.') +
        quote('Tandanya ada pada kecepatan. Kalau kamu bisa menjawab tanpa menengok catatan atau menjalankan apa pun, yang keluar adalah keyakinan. Bisa jadi benar, tetapi belum bukti.') },
      { id: 'sepuluh', title: 'Yang bisa dilakukan di menit-menit itu', body:
        story('Sepuluh menit setelah pertanyaan', 'Berlaku untuk kalian berdua, siapa pun yang menulis kodenya.',
          { at: 'Detik 0–5', title: 'Ambil jeda', text: 'Ganti “sudah” dengan “sebentar, kucek apa buktinya”.', tag: 'paling sulit' },
          { at: 'Menit 1', title: 'Sebut kapan terakhir', text: 'Kapan bagian ini terakhir dicoba, dan dengan apa?' },
          { at: 'Menit 2–3', title: 'Cari percobaan termurah', text: 'Buka dua jendela, pilih kursi yang sama, tekan bersamaan.' },
          { at: 'Menit 4–8', title: 'Jalankan berdua', text: 'Satu menekan, satu menulis yang terlihat di layar.', mood: 'up' },
          { at: 'Menit 9–10', title: 'Tulis hasilnya', text: 'Lolos atau gagal, dua-duanya memendekkan daftar.', tag: 'bisa dicoret', mood: 'up' }) +
        p('Pada contoh bioskop, percobaan dua jendela itu menampilkan dua kursi F7. Kuncinya memang jalan selama hanya ada satu server. Sejak bulan lalu ada dua, dan kunci di memori server pertama tidak terlihat oleh server kedua. “Dari dulu pakai itu” benar sepenuhnya. Lingkungannya yang berganti.') },
      { id: 'penanya', title: 'Kalau kamu yang bertanya', body:
        p('Posisi penanya punya peluang besar yang sering dilepas terlalu cepat. Kamu datang dengan mata segar, dan baris yang menarik perhatianmu adalah baris yang sudah tidak terlihat oleh temanmu. Jangan buang tunjukan jarimu hanya karena jawabannya terdengar yakin.') +
        ul('Ganti “sudah dicek?” dengan “dicek pakai apa?”. Pertanyaan kedua tidak bisa dijawab dengan “sudah”.',
          'Tawarkan diri melakukan percobaannya: “Biar aku yang jalankan, kamu lanjut baca.”',
          'Kalau tetap dilewati, tulis barisnya di kertas. Kamu bisa kembali ke sana nanti.',
          'Akui alasannya dulu. “Masuk akal, kuncinya memang bagus. Boleh lihat sekali?”') },
      { id: 'melebar', title: 'Kalau pemeriksaannya ternyata mahal', body:
        p('Tidak semua pertanyaan “sudah dicek?” bisa dijawab dengan dua jendela peramban. Kadang pembuktiannya butuh data besar, akses server, atau orang yang sedang cuti. Jangan jadikan itu alasan untuk kembali berkata “pasti”.',
          'Gunakan status ketiga di antara sudah dan belum: ' + b('belum terbukti, dan ini cara membuktikannya') + '. Tulis di daftar beserta perkiraan waktunya, lalu lanjutkan ke bagian lain yang lebih murah. Kalau semua yang murah sudah habis dan bugnya masih ada, kalian tidak perlu berdebat ke mana harus pergi berikutnya.',
          'Sering kali ada pula versi kecilnya. Untuk kunci kursi, kalian tidak perlu ribuan pembeli serentak. Cukup dua permintaan yang dikirim ke dua server berbeda. Tanyakan, “Apa percobaan terkecil yang akan gagal kalau keyakinanku salah?” Jawabannya biasanya jauh lebih sederhana daripada simulasi lengkap yang terbayang pertama kali.') },
      { id: 'malu', title: 'Kalau ternyata belum pernah dicek', body:
        p('Akan ada saatnya kamu membuka catatan dan menemukan bahwa bagian itu memang belum pernah dicoba. Rasanya sedikit panas di telinga. Katakan saja: “Ternyata belum. Bagus kamu tanya.”',
          'Kalimat itu murah dan dampaknya panjang. Rekanmu belajar bahwa bertanya kepadamu aman, sehingga lain kali ia akan menunjuk lebih banyak baris. Tim yang anggotanya berani menunjuk baris “sepele” akan menemukan bug lebih cepat daripada tim yang semua orangnya takut terdengar meremehkan.',
          'Dan kalau ternyata bagian itu memang benar? Kalian kehilangan sepuluh menit dan mendapat satu coretan yang bisa dipercaya. Untuk pencarian yang sudah berjalan tiga hari, itu pertukaran yang sangat baik.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w24-09-dugaan-menumpang-pada-fakta',
    title: 'Potong di Kata “Jadi”: Saat Dugaan Menumpang pada Fakta',
    excerpt: 'Separuh kalimatmu bisa dibuktikan, separuhnya lagi ikut terdengar terbukti karena diucapkan dalam satu napas. Kata “jadi” menunjukkan tempat memotongnya.',
    tags: ['Berpikir', 'Debugging'],
    lead: '“Server membalas sukses, jadi pembayarannya masuk.” Baca sekali lagi, pelan-pelan. Ada dua pernyataan di sana, dan hanya satu yang pernah kamu lihat sendiri.',
    sections: [
      { id: 'sambungan', title: 'Sambungan yang tidak terlihat', body:
        p('Kalimat dengan kata “jadi” punya bentuk yang memikat. Bagian depannya fakta, bagian belakangnya kesimpulan, dan keduanya diucapkan dengan nada yang sama. Kepastian bagian depan mengalir ke belakang tanpa ada yang menyadari sambungannya.',
          'Pada contoh pembayaran tadi, yang kamu lihat adalah balasan dengan kode 200. Kode itu memang berarti permintaannya diterima dan dijawab dengan baik. Tetapi banyak layanan pembayaran membalas 200 dengan isi “sedang diproses”, atau malah 200 dengan keterangan gagal di dalamnya. Uangnya bisa saja belum berpindah.') +
        fig('Di mana buktinya berhenti', 'Kotak tengah sering dilompati karena tidak pernah diucapkan.',
          row(node('Fakta', 'Balasan 200'), arr('jadi'), node('Jembatan', '200 selalu berarti lunas?', true), arr(), node('Kesimpulan', 'Pembayaran masuk'))) +
        p('Setiap kata “jadi” menyimpan jembatan seperti itu: aturan umum yang menghubungkan fakta dan kesimpulan. Bug menyukai jembatan, sebab tidak ada yang menyebutnya keras-keras, sehingga tidak ada pula yang memeriksanya.') },
      { id: 'potong', title: 'Cara memotongnya', body:
        ol(b('Tulis kalimatnya utuh') + ', persis seperti yang kamu ucapkan.',
          b('Potong di kata sambungnya.') + ' “Jadi”, “berarti”, “makanya”, “otomatis”, dan “kan” sering memegang tugas yang sama.',
          b('Tanyakan bukti untuk tiap potongan') + ' secara terpisah.',
          b('Tulis jembatannya') + ' sebagai kalimat lengkap: “Setiap balasan 200 berarti uangnya sudah masuk.”',
          b('Cari satu contoh yang mematahkan jembatan itu.') + ' Satu saja sudah cukup.') +
        p('Langkah keempat biasanya yang membuat orang tersentak. Selama masih berupa kata “jadi”, aturannya terasa wajar. Begitu ditulis lengkap dengan kata “setiap”, ia terdengar terlalu berani.') },
      { id: 'kumpulan', title: 'Beberapa kalimat yang sering menipu', body:
        table(['Fakta', 'Dugaan yang ikut naik', 'Jembatan yang perlu diuji'],
          ['Emailnya terkirim', 'jadi orangnya sudah tahu', 'Email terkirim selalu sampai dan dibaca'],
          ['Tesnya hijau', 'jadi fiturnya benar', 'Tes mencakup keadaan yang dilaporkan'],
          ['Kolomnya wajib diisi', 'jadi datanya tidak kosong', 'Data lama juga mengikuti aturan itu'],
          ['Di laptopku jalan', 'jadi di server jalan', 'Versi dan pengaturannya sama'],
          ['Pengguna menekan simpan', 'jadi datanya tersimpan', 'Tidak ada yang gagal setelah tombol ditekan']) +
        p('Perhatikan bahwa semua fakta di kolom kiri boleh jadi benar. Itulah sebabnya kalimat seperti ini lolos dari pendengar yang teliti. Mereka memeriksa bagian yang mudah diperiksa, mendapatinya benar, lalu menerima sisanya.') },
      { id: 'rantai', title: 'Ketika satu kesimpulan jadi fakta berikutnya', body:
        p('Dugaan yang lolos sekali akan naik jabatan. Kesimpulan “pembayaran masuk” dipakai sebagai fakta untuk kalimat berikutnya: “Pembayarannya masuk, jadi masalahnya di pengiriman tiket.” Dari sana muncul dugaan ketiga tentang layanan email. Kamu sekarang berada tiga lompatan dari hal terakhir yang benar-benar kamu lihat.',
          'Rantai seperti itu terasa kokoh karena setiap sambungannya masuk akal. Namun kekuatannya mengikuti sambungan yang paling lemah, dan yang paling lemah biasanya yang pertama, sebab ia diucapkan paling awal dan paling jarang ditengok kembali.',
          'Kalau pencarian terasa makin jauh dari gejalanya, berjalanlah mundur. Tanyakan pada setiap kesimpulan, “Ini kulihat, atau kusimpulkan?” Berhentilah di kesimpulan pertama yang belum pernah dilihat siapa pun. Mulai lagi dari sana, sekalipun rasanya seperti kembali ke pagi hari.') },
      { id: 'luar', title: 'Contoh di luar layar', body:
        p('Lampu teras tetangga menyala, jadi mereka ada di rumah. Lampunya fakta. “Ada di rumah” bertumpu pada jembatan bahwa lampu hanya menyala kalau ada orang. Pengatur waktu otomatis mematahkannya.',
          'Dalam kehidupan sehari-hari kita hidup dari ribuan jembatan semacam ini, dan sebagian besar kuat. Otak yang harus membuktikan semuanya tidak akan sempat sarapan. Lompatan cepat adalah kemampuan yang berguna, dan masalahnya baru muncul ketika hasilnya sudah tidak cocok dengan kenyataan.') },
      { id: 'batas', title: 'Kapan alat ini dipakai, kapan disimpan', body:
        p('Waktu yang tepat adalah ketika ada pertentangan: menurut penalaranmu semuanya benar, menurut pengguna hasilnya salah. Pertentangan itu berarti minimal satu jembatan sudah roboh. Memotong kalimat adalah cara mencari yang mana.',
          'Hati-hati memakainya sebagai senjata dalam rapat. Memotong ucapan orang di depan umum dan menuntut bukti untuk setiap potongan akan membuat orang berhenti berbagi pikiran. Potong kalimatmu sendiri dulu. Untuk kalimat orang lain, ajukan sebagai bantuan: “Bagian depannya aku setuju. Bagian belakangnya boleh kita coba sebentar?”') +
        checks('Uji satu kalimat hari ini',
          'Sudah kutulis utuh, termasuk kata “jadi”',
          'Bagian depannya punya bukti yang bisa dibuka',
          'Jembatannya sudah kutulis dengan kata “setiap” atau “selalu”',
          'Aku sudah mencari satu contoh yang mematahkannya') +
        p('Sering kali jembatannya terbukti kuat, dan kamu bisa berjalan di atasnya dengan tenang. Sesekali kamu menemukan bagian tengahnya kosong. Lebih baik menemukannya di kertas daripada di keluhan orang yang sudah membayar dua kali.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w24-10-mitos-dari-dulu-juga-begitu',
    title: 'Mitos: Kode yang Lama Tidak Bermasalah Berarti Aman',
    excerpt: '“Dari dulu juga begitu” terdengar seperti garansi. Sebenarnya ia hanya bercerita tentang keadaan yang sudah pernah datang, dan keadaan suka berganti diam-diam.',
    tags: ['Kode lama', 'Mitos'],
    lead: 'Sebuah jembatan kayu bertahan dua puluh tahun. Orang desa menyebutnya kuat. Lalu suatu pagi truk pertama melintas, dan ternyata selama dua puluh tahun yang lewat hanya sepeda.',
    sections: [
      { id: 'garansi', title: 'Umur terdengar seperti garansi', body:
        p('Kepercayaan pada kode lama punya dasar. Kode yang sudah dipakai bertahun-tahun telah bertemu banyak data, banyak pengguna, dan banyak hari buruk. Bug yang mudah muncul kemungkinan sudah ditemukan dan dibereskan. Dibandingkan fungsi yang ditulis kemarin sore, kode lama memang layak diberi kepercayaan awal yang lebih besar.',
          'Mitosnya dimulai ketika “sudah lama tidak ada keluhan” dibaca sebagai “tidak mungkin salah”. Yang pertama adalah catatan sejarah. Yang kedua adalah ramalan.') },
      { id: 'pindah', title: 'Asumsi yang ikut pindah rumah', body:
        p('Ambil contoh aplikasi absensi sekolah. Selama tiga tahun, jumlah siswa terlambat dihitung di ponsel guru: bandingkan jam datang dengan pukul 07.00, selesai. Suatu hari hitungan itu dipindah ke server supaya kepala sekolah bisa melihat semua kelas sekaligus. Logikanya disalin apa adanya. Tidak satu huruf pun diganti.',
          'Besoknya, laporan menyatakan tidak ada siswa yang terlambat. Kode yang sama kini membaca jam milik server, yang memakai patokan waktu berbeda dari jam dinding sekolah. Di ponsel, anggapan “jam perangkat sama dengan jam sekolah” selalu benar, sampai tidak ada yang merasa perlu menuliskannya.') +
        story('Riwayat satu anggapan', 'Kodenya tidak pernah berubah. Tempatnya yang berubah.',
          { at: 'Tahun 1–3', title: 'Hidup di ponsel guru', text: 'Jam ponsel sama dengan jam sekolah. Anggapannya benar setiap hari.', mood: 'up' },
          { at: 'Pindahan', title: 'Disalin ke server', text: 'Semua orang memeriksa rumusnya. Tidak ada yang menyebut soal jam.', tag: 'titik rawan' },
          { at: 'Hari 1', title: 'Laporannya aneh', text: 'Semua siswa tercatat tepat waktu.', mood: 'down' },
          { at: 'Hari 3', title: 'Masih mencari', text: '“Bagian itu dari dulu juga begitu,” jadi dilewati.', mood: 'down' }) },
      { id: 'biaya', title: 'Yang membuat mitos ini mahal', body:
        p('Kode lama yang salah menghabiskan waktu lebih banyak karena ia dicari paling akhir. Kamu memeriksa semua yang baru, lalu semua yang rumit, dan baru setelah putus asa membuka yang lama. Urutan itu menambah hari, padahal pemicunya ada tepat di titik temu antara yang lama dan yang baru.',
          'Ada biaya kedua: “tidak pernah ada masalah” sering berarti “tidak pernah ada yang melapor”. Selisih kecil di laporan bisa dibetulkan diam-diam oleh orang yang memakainya. Guru piket mencoret angka yang aneh dan menulis yang benar dengan pulpen, tanpa tahu bahwa coretan itu adalah laporan bug.') },
      { id: 'tanya', title: 'Pertanyaan yang menggantikan umur', body:
        p('Daripada menanyakan sudah berapa lama kode ini hidup, tanyakan apa yang berubah di sekelilingnya.') +
        table(['Yang berubah', 'Anggapan lama yang bisa roboh'],
          ['Pindah tempat berjalan', 'Jam, bahasa, dan format angkanya sama'],
          ['Jumlah data berlipat', 'Semuanya muat di satu halaman atau satu kali ambil'],
          ['Pengguna jenis baru', 'Semua orang punya satu akun, satu kota, satu peran'],
          ['Versi pustaka naik', 'Nilai bawaannya tetap'],
          ['Lebih dari satu server', 'Data di memori bisa dilihat semua proses']) +
        p('Pertanyaan ini jauh lebih murah daripada membaca ulang seluruh kode lama. Kalau tidak ada yang berubah di sekitarnya, kepercayaanmu beralasan. Kalau ada, uji khusus pada titik perubahannya.') },
      { id: 'titik', title: 'Memeriksa titik temunya saja', body:
        p('Pada absensi sekolah tadi, kamu tidak perlu mengaudit tiga tahun kode. Cukup ambil satu siswa yang datang pukul 07.10, jalankan hitungannya di ponsel dan di server, lalu bandingkan. Ponsel berkata terlambat, server berkata tepat waktu. Dengan masukan yang sama dan rumus yang sama, perbedaannya pasti berasal dari tempatnya.',
          'Membandingkan tempat lama dan tempat baru dengan data yang sama adalah cara paling jujur untuk menguji pindahan. Kalau memungkinkan, biarkan keduanya berjalan berdampingan beberapa hari dan catat setiap selisih.') },
      { id: 'benar', title: 'Kapan umur memang bisa dipegang', body:
        p('Ada keadaan ketika “dari dulu juga begitu” adalah bukti yang lumayan. Kalau gejalanya baru muncul hari ini, bagian lama itu tidak tersentuh, dan lingkungannya juga tidak berubah, wajar bila ia diletakkan di urutan belakang. Menulis ulang kode lama hanya karena usianya pun ide yang buruk. Kamu akan menukar bug yang sudah diketahui dengan yang belum.') +
        vs('Membaca umur dengan lebih teliti', 'Kesimpulan cepat', 'Kesimpulan yang lebih aman',
          ['Sudah lama, jadi benar', 'Sudah lama, jadi cocok dengan keadaan kemarin'],
          ['Tidak ada keluhan', 'Belum ada yang melapor kepada kita'],
          ['Disalin persis, jadi sama', 'Kodenya sama, tempatnya berbeda'],
          ['Tua, jadi perlu ditulis ulang', 'Tua, jadi perlu tes sebelum dipindah']) +
        p('Sebelum memindahkan kode lama, luangkan lima belas menit untuk menulis apa yang selalu benar di rumah lamanya. Jamnya milik siapa, siapa yang memakainya, seberapa banyak datanya. Lalu cek satu per satu apakah hal itu masih benar di rumah barunya. Daftar sependek itu cukup untuk mengetahui apakah yang akan lewat besok sepeda atau truk.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w24-11-tandai-setiap-kata-pasti',
    title: 'Menandai Setiap Kata “Pasti” Saat Mencari Bug Berdua',
    excerpt: 'Satu orang bercerita, satu orang mencatat setiap “pasti” beserta cara tercepat membuktikannya. Contoh lengkap pada pengingat jadwal imunisasi yang tidak terkirim.',
    tags: ['Debugging', 'Kolaborasi'],
    lead: 'Mencari bug berdua sering berubah menjadi dua orang yang saling meyakinkan. Permainan kecil ini mengubah arahnya: setiap keyakinan yang terucap langsung menjadi pekerjaan rumah yang selesai dalam lima menit.',
    sections: [
      { id: 'peran', title: 'Siapa melakukan apa', body:
        p('Ada dua peran. ' + b('Pencerita') + ' adalah orang yang paling mengenal kodenya. Ia menjelaskan apa yang terjadi dari awal sampai gejalanya muncul. ' + b('Pencatat') + ' memegang kertas dan hanya mendengarkan kata-kata tertentu: pasti, jelas, selalu, tidak mungkin, otomatis, dari dulu.',
          'Pencatat terbaik biasanya orang yang tidak ikut menulis kodenya. Ia tidak tahu mana yang “sudah umum”, sehingga ia mendengar semuanya dengan bobot yang sama. Kalau yang tersedia hanya sesama penulis, tukar peran di tengah jalan.',
          'Sepakati satu hal sebelum mulai: mencatat kata “pasti” tidak sama dengan membantahnya. Tanpa kesepakatan itu, pencerita akan mulai membela diri dan permainannya selesai.') },
      { id: 'aturan', title: 'Tiga aturan', body:
        ol('Setiap ada yang mengucapkan “pasti”, tulis kalimatnya utuh.',
          'Di sebelahnya, tulis cara tercepat membuktikannya, dan perkiraan waktunya.',
          'Kalau pembuktiannya kurang dari lima menit, lakukan saat itu juga. Kalau lebih, beri tanda dan lanjutkan ceritanya.') +
        p('Batas lima menit menjaga ritmenya. Sebagian besar keyakinan ternyata bisa dibuktikan dengan membuka satu tabel atau menjalankan satu perintah. Yang mahal dikumpulkan dulu, lalu diurutkan di akhir.') },
      { id: 'contoh', title: 'Contoh lengkap: pengingat yang tidak sampai', body:
        p('Sebuah puskesmas memakai aplikasi yang mengirim pesan pengingat imunisasi sehari sebelum jadwal. Beberapa orang tua mengaku tidak menerima apa pun. Pencerita mulai bicara, dan inilah potongannya.') +
        chat('Dua menit pertama', 'Tiga keyakinan terucap. Pencatat hanya menulis, belum membantah.',
          { who: 'Pencerita', text: 'Tiap sore pukul lima ada proses yang mengambil jadwal besok. Itu pasti jalan.' },
          { who: 'Pencatat', text: 'Kucatat. Bisa dilihat di mana?', me: true },
          { who: 'Pencerita', text: 'Di catatan proses. Terus nomornya diambil dari data orang tua, itu jelas terisi karena wajib.' },
          { who: 'Pencatat', text: 'Dicatat juga. Lanjut.', me: true },
          { who: 'Pencerita', text: 'Lalu dikirim. Kalau gagal, otomatis dicoba lagi.' }) +
        p('Kertas pencatat kemudian terlihat seperti ini:') +
        table(['Kalimatnya', 'Cara membuktikan', 'Waktu', 'Hasil'],
          ['Proses sore pasti jalan', 'Buka catatan tujuh hari terakhir', '2 menit', 'Jalan tiap hari'],
          ['Nomor jelas terisi', 'Hitung baris yang nomornya kosong', '1 menit', b('38 kosong')],
          ['Gagal otomatis dicoba lagi', 'Kirim ke nomor uji yang salah', '15 menit', 'Ditunda']) +
        p('Keyakinan kedua gugur dalam satu menit. Kolom nomor memang wajib di formulir sekarang, tetapi data yang dipindahkan dari buku lama masuk lewat jalan lain dan tidak melewati formulir. Angka 38 di sini hanya contoh. Yang penting, orang tua yang tidak dihubungi sekarang punya nama.',
          'Perhatikan pula keyakinan pertama. Ia terbukti benar, dan hasil itu sama berharganya. Mulai sekarang tidak ada yang perlu membahas proses sore lagi.') },
      { id: 'urut', title: 'Mengurutkan yang ditunda', body:
        p('Kalau daftar yang mahal lebih dari satu, dahulukan yang memenuhi dua syarat: kalau salah, ia bisa menjelaskan gejalanya, dan alasannya hanya “dari dulu begitu”. Keyakinan yang punya catatan pengujian boleh antre di belakang.',
          'Batasi juga durasi sesinya, misalnya empat puluh menit. Setelah itu dua orang yang lelah akan mulai saling mengangguk, dan pencatat tanpa sadar berhenti mencatat.') },
      { id: 'macet', title: 'Kalau sesinya mulai macet', body:
        p('Dua hal paling sering merusak permainan ini. Yang pertama, pencerita melompat ke dugaan. “Menurutku ini gara-gara nomor kosong” membuat pencatat ikut mengejar dugaan itu dan berhenti mendengar. Tarik kembali dengan kalimat ringan: “Simpan dulu. Setelah nomornya diambil, terjadi apa?”',
          'Yang kedua, pencatat tergoda menjadi hakim. Alis yang terangkat pada setiap “pasti” membuat pencerita memilih kata yang lebih hati-hati, sehingga keyakinannya masih ada tetapi tidak lagi terdengar. Kamu ingin mendengar “pasti” sebanyak mungkin, sebab setiap kemunculannya adalah tempat yang bisa diperiksa.',
          'Kalau kertasnya masih kosong setelah sepuluh menit, biasanya ceritanya terlalu umum. Minta pencerita mengikuti satu keluarga, satu jadwal, dan satu pesan yang tidak sampai.') },
      { id: 'sendiri', title: 'Kalau kamu sendirian', body:
        p('Rekam suaramu saat menjelaskan bugnya, lalu dengarkan ulang sambil memegang kertas. Atau tulis penjelasannya seperti pesan untuk rekan, kemudian lingkari kata-kata penandanya. Terasa canggung di menit pertama, dan sangat ampuh di menit ketiga.') +
        checks('Kartu untuk sesi berikutnya',
          'Satu orang bercerita, satu orang hanya mencatat',
          'Setiap “pasti”, “jelas”, dan “otomatis” ditulis utuh',
          'Ada cara membuktikan di sebelah tiap kalimat',
          'Yang di bawah lima menit langsung dikerjakan',
          'Hasil yang terbukti benar juga ditulis',
          'Sesi berhenti pada waktu yang disepakati') +
        p('Untuk bug yang penyebabnya sudah terlihat di pesan kesalahan, lewati saja permainan ini. Ia dibuat untuk keadaan ketika dua orang sudah bercerita panjang dan sama-sama yakin, sementara gejalanya tetap di sana.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w24-12-pasti-yang-paling-mahal',
    title: 'Menghitung Harga “Pasti” yang Pernah Kamu Percaya',
    excerpt: 'Siapa yang mengucapkannya, kenapa kamu percaya, dan apa yang akhirnya membuka bagian itu? Empat pertanyaan untuk mengenali dari mana keyakinanmu biasanya datang.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Hampir setiap orang yang pernah mencari bug punya satu kenangan tentang jam-jam yang hilang karena satu kalimat pendek. Kenangan itu layak dibuka lagi, kali ini dengan kepala dingin.',
    sections: [
      { id: 'pilih', title: 'Pilih satu “pasti”', body:
        p('Cari satu pencarian yang berjalan jauh lebih lama daripada seharusnya karena ada bagian yang dianggap beres. Boleh bug, boleh juga urusan lain: berkas yang “pasti sudah dikirim”, vendor yang “pasti sudah tahu”, ruangan yang “pasti sudah dipesan”.',
          'Tulis kalimatnya seperti yang kamu ingat. Lalu tulis kira-kira berapa lama waktu berlalu sejak kalimat itu diucapkan sampai seseorang membuka bagian tersebut. Rentang itulah harga sebenarnya. Waktu untuk memperbaikinya biasanya jauh lebih pendek.') +
        receipt('Contoh nota satu kata', 'Isi dengan kejadianmu sendiri. Angka ini hanya contoh.', 'dua hari kerja',
          ['Mencari di tempat lain', 'satu hari'],
          ['Membahas dugaan baru', 'setengah hari'],
          ['Menenangkan pengguna', 'beberapa jam'],
          ['Membuka bagian yang “pasti”', 'sepuluh menit']) },
      { id: 'siapa', title: 'Siapa yang mengucapkannya?', body:
        table(['Yang mengucapkan', 'Yang mungkin sedang terjadi', 'Latihan yang cocok'],
          ['Kamu sendiri', 'Ingatan dipakai sebagai bukti', 'Sebut tanggal terakhir kali dicoba'],
          ['Orang yang lebih senior', 'Kamu sungkan meminta bukti', 'Tawarkan mengeceknya untuk mereka'],
          ['Orang yang menulis kodenya', 'Maksud kode tertukar dengan perilakunya', 'Minta ia menjalankannya di depanmu'],
          ['Dokumen atau pesan lama', 'Tulisannya benar pada masanya', 'Cek tanggalnya, lalu coba sekali']) +
        p('Tidak ada baris yang lebih buruk daripada yang lain. Tabel ini membantumu melihat pintu mana yang paling sering kamu biarkan terbuka. Banyak orang yang kritis pada dirinya sendiri menjadi sangat longgar ketika kalimatnya datang dari orang yang mereka hormati.') },
      { id: 'kenapa', title: 'Kenapa waktu itu terasa masuk akal?', body:
        p('Pertanyaan ini mudah dijawab dengan “karena aku ceroboh”. Jangan berhenti di sana. Jawaban itu menghakimi tanpa memberi tahu apa-apa. Coba ingat keadaannya:') +
        ul('Apakah kamu sedang diburu waktu, sehingga satu tempat yang bisa dicoret terasa seperti hadiah?',
          'Apakah alasannya memang bagus, hanya saja menjawab pertanyaan yang sedikit berbeda?',
          'Apakah ada orang lain yang juga mengangguk, sehingga keraguanmu terasa berlebihan?',
          'Apakah membukanya berarti mengakui bahwa kamu pernah salah bicara?') +
        p('Kalau pertanyaan kedua yang paling mengena, kamu termasuk kebanyakan orang. Kalimat “pasti” yang mahal jarang berisi alasan bodoh. Alasannya cukup kuat untuk menghentikan orang pintar.') },
      { id: 'sekarang', title: 'Adakah “pasti” yang sedang berjalan?', body:
        p('Kejadian lama berguna karena sudah aman untuk dibicarakan. Sekarang geser pertanyaannya ke hari ini: adakah sesuatu di pekerjaanmu yang sedang kamu lewati karena seseorang berkata “itu pasti beres”?',
          'Cari di tempat yang ada serah terimanya. Cadangan data yang “pasti jalan tiap malam”. Sertifikat situs yang “pasti diperpanjang otomatis”. Rekan yang “pasti sudah memberi tahu pelanggan”. Kalimat seperti ini tidak menimbulkan keributan, dan karena itu ia bisa bertahan lama tanpa ada yang mengeceknya.',
          'Pilih satu yang akibatnya paling menyakitkan kalau ternyata keliru, lalu cek. Jangan pilih yang paling mencurigakan. Yang paling mencurigakan biasanya sudah ada yang mengawasi.') },
      { id: 'pembuka', title: 'Apa yang akhirnya membuka bagian itu?', body:
        p('Di antara semua yang bisa kamu bawa pulang, jawaban ini yang paling praktis. Lihat polanya:') +
        vs('Pembuka pagar dan artinya', 'Yang terjadi', 'Yang bisa diulang',
          ['Kehabisan tempat lain', 'Pasang batas waktu lebih awal'],
          ['Orang baru bertanya', 'Undang orang luar di hari pertama'],
          ['Pengguna mengirim bukti', 'Minta tangkapan layar sejak awal'],
          ['Kamu mencetak nilainya', 'Cetak dulu, percaya kemudian']) +
        p('Kalau pembukanya adalah “kehabisan tempat lain”, cobalah membalik urutannya lain kali. Sebelum mulai mencari, tulis tiga hal yang paling kamu yakini tentang bagian itu, lalu buktikan ketiganya lebih dulu. Rasanya seperti membuang waktu di menit pertama. Dibandingkan nota di atas, ongkosnya hampir tidak terlihat.') },
      { id: 'langkah', title: 'Satu langkah kecil', body:
        p('Pilih satu orang yang paling sering mencari bug bersamamu. Ceritakan kejadian yang barusan kamu tulis, termasuk bagian ketika kamu ikut mengangguk. Lalu tawarkan kesepakatan: mulai sekarang, salah satu dari kalian boleh bertanya “buktinya apa?” tanpa ada yang tersinggung.',
          'Kesepakatan seperti ini bekerja karena diucapkan sebelum dibutuhkan. Di tengah tekanan, pertanyaan yang sama bisa terdengar seperti tuduhan. Kalau sudah disepakati, ia hanya bagian dari cara kerja.') +
        quote('Contoh kalimat pembukanya: “Kemarin aku habis dua hari karena yakin pada satu hal yang tidak pernah kucek. Kalau lain kali aku bilang ‘pasti’, tolong tanya aku kapan terakhir mengeceknya, ya.”') +
        p('Kamu tidak sedang berjanji untuk selalu ragu. Kamu memberi izin kepada satu orang untuk mengetuk pagarmu, dan itu biasanya cukup.') },
    ],
  },
];
