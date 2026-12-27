import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, fig, node, arr, row, loop, cycle, anatomy, receipt, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w48-01-satu-kata-di-layar-hitam',
    title: 'Satu Kata di Layar Hitam yang Sulit Dilupakan',
    excerpt: 'Program pertama biasanya cuma menampilkan satu kata, tetapi orang ingat sampai bertahun-tahun. Apa yang sebenarnya terjadi pada menit itu?',
    tags: ['Belajar koding', 'Motivasi'],
    lead: 'Hasilnya satu kata. Tampilannya jelek, gunanya hampir nol, dan tidak akan ada yang mau membelinya. Anehnya, kamu membukanya lagi. Lalu sekali lagi.',
    sections: [
      { id: 'menit', title: 'Menit ketika komputer menurut', body:
        p('Ingat lagi komputer pertama yang kamu pakai untuk mengetik perintah. Mungkin di bilik warnet yang kursinya miring, mungkin di lab sekolah dengan papan ketik yang hurufnya sudah pudar. Kamu menyalin dua kata dari buku atau dari layar orang lain: ' + c('echo Halo') + '. Disimpan, dijalankan, dan setelah beberapa kali salah, satu kata muncul.',
          'Sebelum menit itu, komputer adalah benda yang kamu ikuti. Kamu menekan tombol yang sudah disediakan, memilih menu yang sudah disusun, dan menunggu sesuai aturan orang lain. Setelah menit itu ada satu hal kecil di layar yang muncul karena kamu yang menuliskannya.',
          'Itulah bagian yang membekas. Kata “Halo” sudah kamu lihat ribuan kali di tempat lain. Yang baru adalah ' + b('siapa yang menyuruhnya muncul') + '.') },
      { id: 'susunan', title: 'Kenapa hal sekecil itu terasa besar', body:
        p('Ada beberapa hal yang bertemu di waktu yang sama, dan jarang sekali mereka bertemu lagi selengkap itu.') +
        dots('Yang bekerja pada program pertama', 'Gambaran untuk membandingkan, tanpa pengukuran apa pun.',
          ['Balasannya cepat', 5, 'Perintah ditulis, hasil terlihat dalam hitungan detik.'],
          ['Sebabnya jelas', 5, 'Kata itu ada karena kamu mengetiknya.'],
          ['Hasilnya belum pasti', 4, 'Kamu sungguh tidak tahu apakah akan jalan.'],
          ['Ada yang menagih', 0, 'Tidak ada tenggat dan tidak ada yang menunggu.']) +
        p('Baris ketiga sering luput. Rasa senang butuh sedikit keraguan. Kalau kamu yakin seratus persen sejak awal, hasilnya hanya terasa sebagai konfirmasi. Karena jendela hitam itu sempat hilang dua kali, kemunculan yang ketiga terasa seperti menang.',
          'Baris terakhir juga penting. Nilai rapormu tidak bergantung pada kata itu. Kamu bebas salah tanpa harus menjelaskan kepada siapa pun, sehingga salah terasa seperti bagian dari permainan.') },
      { id: 'sepi', title: 'Kemenangan yang tidak ada saksinya', body:
        p('Lalu kamu menoleh, mencari orang untuk ditunjukkan. Yang di sebelah sedang bermain gim. Penjaga ruangan sedang makan. Kalaupun ada yang mau melihat, ia akan bertanya dengan wajar, “Terus, ini buat apa?”',
          'Pertanyaan itu sulit dijawab karena hasilnya memang tidak bisa bercerita sendiri. Orang lain melihat satu kata. Kamu melihat tujuh percobaan yang gagal di belakangnya.') +
        vs('Layar yang sama, dua penonton', 'Yang dilihat orang lain', 'Yang kamu lihat',
          ['Satu kata di jendela hitam', 'Perintahku dituruti'],
          ['Tampilan yang kuno', 'Tempat yang bisa kuisi apa saja'],
          ['Sudah selesai', 'Baru mulai']) +
        p('Keadaan ini akan sering terulang sepanjang kamu menulis kode. Perbaikan yang paling kamu banggakan sering kali tidak kelihatan dari luar. Belajar senang tanpa saksi ternyata berguna, walaupun sesekali punya satu orang yang paham tentu lebih enak.') },
      { id: 'bekal', title: 'Yang ikut terbawa dari satu kata', body:
        p('Kalau kamu buka lagi menit itu pelan-pelan, isinya lebih dari kenangan. Kamu belajar tiga hal yang masih dipakai oleh programmer paling berpengalaman:') +
        ul(b('Komputer melakukan yang tertulis.') + ' Jendela yang langsung hilang sedang patuh. Ia selesai, jadi ia pergi.',
          b('Kesalahan punya sebab yang bisa dicari.') + ' Ada satu baris yang kurang, dan setelah ditambahkan hasilnya berubah.',
          b('Kamu boleh mencoba lagi.') + ' Percobaan kedua puluh biayanya sama dengan percobaan pertama.') +
        p('Yang ketiga mudah diremehkan. Banyak keterampilan lain menghukum percobaan: kain yang salah potong terbuang, adonan yang gagal masuk tempat sampah. Berkas teks bisa diubah dan dijalankan lagi tanpa ada bahan yang habis.') },
      { id: 'baru', title: 'Kalau kamu baru akan mengalaminya', body:
        p('Jangan terburu-buru melewati satu kata itu demi pelajaran berikutnya. Beberapa hal layak dilakukan selagi masih segar:') +
        ol('Ubah katanya. Ganti dengan namamu, nama kucing di rumah, atau kalimat yang konyol.',
          'Rusak dengan sengaja. Hapus satu huruf dari perintahnya dan baca apa yang dikeluhkan komputer.',
          'Tambah satu baris, lalu tebak hasilnya sebelum menjalankan.',
          'Simpan berkasnya. Ukurannya kecil sekali, dan beberapa tahun lagi kamu akan senang menemukannya.') +
        p('Bermain di sekitar satu kata membuatmu paham mana yang boleh diubah dan mana yang tidak. Pemahaman seperti itu lebih awet daripada menyalin sepuluh halaman berikutnya.') },
      { id: 'tidak', title: 'Kalau menit itu biasa saja', body:
        p('Sebagian orang menjalankan program pertamanya di kelas, mendapat nilai, lalu pulang tanpa merasa apa-apa. Itu tidak menandakan kamu kurang berbakat. Bisa jadi waktu itu ada yang menilai, sehingga keraguan yang menyenangkan berubah menjadi rasa takut salah.',
          'Rasa itu juga bisa datang belakangan, misalnya ketika kamu membuat hal pertama yang memang kamu inginkan sendiri. Skrip kecil yang mengganti nama ratusan foto liburan, atau halaman jadwal piket yang benar-benar dipakai teman sekelas. “Program pertama” dalam arti yang membekas boleh jadi program kelima belas.',
          'Kapan pun datangnya, tandanya mirip. Programnya sudah jalan, kamu tidak perlu membukanya lagi, dan kamu tetap membukanya.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w48-02-jendela-hitam-berkedip-lalu-hilang',
    title: 'Jendela Hitam Berkedip, Lalu Hilang. Sekarang Apa?',
    excerpt: 'Kamu klik dua kali, sesuatu muncul sekejap, lalu lenyap. Kenali arti kedipan itu dan pakai sepuluh menit pertama untuk membuatnya diam di tempat.',
    tags: ['Belajar koding', 'Debugging'],
    lead: 'Klik dua kali. Sekelebat hitam. Kosong. Kamu mengklik lagi dengan lebih serius, seolah tekanan jarimu menentukan hasilnya, dan ia lenyap lagi.',
    sections: [
      { id: 'momen', title: 'Rasanya seperti disembunyikan sesuatu', body:
        p('Inilah kebuntuan pertama yang dialami banyak orang. Tidak ada pesan kesalahan untuk dibaca, tidak ada suara, tidak ada petunjuk. Waktu sewa komputer atau jam istirahat terus berjalan, sementara satu-satunya bukti adalah kedipan yang terlalu cepat untuk dilihat.',
          'Pikiran yang biasanya datang: “Komputernya rusak”, “Aku salah semua”, atau “Memang bukan bakatku.” Ketiganya terasa masuk akal karena kamu tidak punya keterangan lain. Padahal kedipan itu sendiri sudah sebuah keterangan, dan isinya justru menggembirakan.') },
      { id: 'terjadi', title: 'Apa yang terjadi selama satu kedipan', body:
        p('Di Windows, berkas ' + c('.bat') + ' dijalankan oleh sebuah jendela perintah. Ketika kamu mengkliknya dua kali, jendela itu dibuka khusus untuk menjalankan isi berkasmu. Begitu baris terakhir selesai, tugasnya habis dan jendelanya ditutup.') +
        fig('Isi satu kedipan', 'Semua langkah ini selesai lebih cepat daripada matamu sempat membaca.',
          row(node('Klik dua kali'), arr(), node('Jendela dibuka'), arr(), node('Perintah jalan', 'Kata “Halo” dicetak', true), arr(), node('Selesai', 'Jendela ditutup'))) +
        p('Jadi programmu kemungkinan besar ' + b('sudah berhasil') + '. Kata “Halo” sempat tercetak di sana. Yang belum ada adalah alasan bagi jendela itu untuk menunggu, sebab kamu tidak pernah memintanya.',
          'Pelajaran ini akan terus kamu temui dalam bentuk lain. Komputer mengerjakan yang tertulis, sedangkan “tunggu sampai aku selesai membaca” baru ada di kepalamu.') },
      { id: 'bedakan', title: 'Dua kedipan yang berbeda', body:
        p('Sayangnya, program yang salah ketik juga berkedip dengan cara yang sama. Dari luar, berhasil dan gagal tidak bisa dibedakan. Karena itu langkah pertamamu adalah membuat jendelanya diam, baru sesudahnya memutuskan benar atau salah.') +
        table(['Setelah jendela diam, terlihat…', 'Artinya', 'Lakukan'],
          ['Kata Halo di satu baris', 'Programnya jalan', 'Rayakan sebentar'],
          ['Pesan bahwa perintah tidak dikenali', 'Ada salah ketik', 'Cocokkan huruf demi huruf'],
          ['Yang terbuka malah Notepad', 'Berkasnya masih .txt', 'Simpan ulang dengan akhiran .bat'],
          ['Tidak ada yang berubah', 'Perubahan belum disimpan', 'Simpan, lalu jalankan lagi']) +
        p('Baris ketiga sangat umum. Windows sering menyembunyikan akhiran nama berkas, sehingga ' + c('halo.bat.txt') + ' tampil sebagai ' + c('halo.bat') + '. Namanya terlihat benar, sementara komputer membacanya sebagai berkas teks biasa.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        ol(b('Berhenti mengklik.') + ' Klik kesepuluh memberi informasi yang sama dengan klik kedua.',
          b('Tuliskan yang kamu lihat.') + ' “Muncul lalu hilang” berbeda dari “tidak muncul sama sekali”. Satu kalimat jujur seperti ini adalah laporan bug pertamamu.',
          b('Tambahkan satu baris.') + ' Ketik ' + c('pause') + ' di bawah ' + c('echo Halo') + ', simpan, lalu jalankan.',
          b('Baca semua yang tampil.') + ' Akan ada beberapa baris asing. Cari dulu bagian yang kamu kenal.',
          b('Kalau masih hilang, buka jendelanya lebih dulu.') + ' Jalankan Command Prompt dari menu Start, ketik ' + c('echo Halo') + ' di sana, lalu tekan Enter. Jendela yang kamu buka sendiri tidak akan pergi.') +
        p('Langkah kelima berguna karena memisahkan dua kemungkinan. Kalau perintahnya jalan di jendela yang kamu buka sendiri, perintahmu benar dan masalahnya ada pada berkas atau cara menyimpannya.') },
      { id: 'panik', title: 'Kalau kamu melihat orang lain mengalaminya', body:
        p('Suatu hari kamu akan berada di sisi yang lain: adik, murid, atau rekan baru menunjuk layar dan berkata programnya hilang. Kamu sudah tahu jawabannya dalam satu detik. Tahan dulu.',
          'Tanyakan apa yang ia lihat, lalu tanyakan menurutnya kenapa jendela itu pergi. Biarkan ia menebak sekali atau dua kali. Kalau kamu langsung mengetikkan ' + c('pause') + ' dari belakang punggungnya, masalahnya selesai dan ia belajar bahwa jawaban ada di jarimu. Kalau ia mengetiknya sendiri setelah menebak, jendela yang diam itu menjadi miliknya.',
          'Batasnya adalah raut mukanya. Begitu ia tampak ingin menyerah, beri baris yang kurang dan jelaskan sesudah jendelanya diam. Rasa berhasil lebih mendesak daripada pelajaran yang utuh.') },
      { id: 'kebiasaan', title: 'Kebiasaan yang layak dibawa pulang', body:
        p('Yang baru kamu lakukan punya bentuk umum: ketika sesuatu terjadi terlalu cepat atau diam-diam, buat ia terlihat dulu. Programmer yang sudah lama bekerja melakukan hal yang sama saat mencetak nilai variabel, membaca catatan server, atau menghentikan program di satu baris.') +
        quote('“Aku belum tahu apa yang salah” adalah titik awal yang baik. “Aku belum bisa melihat apa yang terjadi” malah lebih baik, karena langsung menunjuk pekerjaan pertamanya.') +
        p('Bertanya kepada orang lain juga boleh, bahkan pada menit kesebelas. Bawa kalimat yang kamu tulis di langkah kedua beserta isi berkasnya. “Jendelanya muncul lalu hilang, isinya cuma dua kata ini” bisa dijawab dalam sepuluh detik. “Programku tidak jalan” akan dibalas dengan pertanyaan lagi.',
          'Setelah jendela itu akhirnya diam dan kata pertamamu terbaca, jangan langsung ditutup. Hapus lagi baris ' + c('pause') + ', lihat ia berkedip, lalu kembalikan. Sekarang kedipan itu sudah punya arti, dan kamu yang mengendalikannya.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w48-03-putaran-lengkap-dalam-program-mungil',
    title: 'Program Mungil Sudah Memuat Seluruh Putaran Kerja',
    excerpt: 'Tulis, jalankan, lihat yang salah, cari sebabnya, ulangi. Putaran itu sudah lengkap sejak program satu baris, dan tidak berganti saat programnya membesar.',
    tags: ['Belajar koding', 'Dasar'],
    lead: 'Ada anggapan bahwa program dua baris hanyalah pemanasan sebelum “koding yang sebenarnya”. Kalau dilihat dari urutan kerjanya, kamu sudah melakukan yang sebenarnya.',
    sections: [
      { id: 'prinsip', title: 'Yang diukur putarannya', body:
        p('Ukuran sebuah program mudah dilihat: jumlah baris, jumlah layar, jumlah pemakai. Karena mudah dilihat, ukuran itu sering dipakai untuk menentukan apakah sesuatu pantas disebut program. Dua baris dianggap latihan, dua ribu baris dianggap karya.',
          'Coba ganti alat ukurnya dengan urutan kerja. Apa yang dilakukan orang yang menulis dua baris, dan apa yang dilakukan orang yang menulis dua ribu?') +
        cycle('Putaran yang sama', 'Berlaku untuk satu kata di layar maupun aplikasi yang dipakai banyak orang.', 'Lagi',
          ['Tulis', 'perintah sesuai dugaanmu'],
          ['Jalankan', 'dan biarkan komputer menjawab'],
          ['Bandingkan', 'hasilnya dengan yang kamu mau'],
          ['Cari sebab', 'dari selisih keduanya'],
          ['Ubah', 'satu hal, lalu ulang']) +
        p('Program besar memutar lingkaran ini lebih sering, dengan lebih banyak orang dan akibat yang lebih berat. Lingkarannya sendiri tidak berubah.') },
      { id: 'kenapa', title: 'Kenapa putaran lebih penting daripada hasil', body:
        p('Hasil sebuah program pemula cepat usang. Tidak ada yang butuh kata “Halo” esok hari. Yang tertinggal adalah kebiasaan yang terbentuk ketika membuatnya: kamu tahu bahwa hasil yang salah adalah hal biasa, dan kamu tahu apa yang dikerjakan setelahnya.',
          'Orang yang hanya membaca tutorial sering kehilangan bagian tengahnya. Mereka melihat kode yang sudah benar, menyalin, dan mendapat hasil yang benar. Langkah membandingkan dan mencari sebab dilewati, padahal di sanalah sebagian besar jam kerja programmer dihabiskan.',
          'Maka satu program kecil yang sempat rusak lalu kamu perbaiki sendiri bisa mengajarkan lebih banyak daripada satu program besar yang disalin mulus.') },
      { id: 'jahit', title: 'Contoh dari mesin jahit', body:
        p('Orang yang belajar menjahit jarang memulai dari kemeja. Biasanya ia diminta membuat sesuatu yang lurus: serbet, sarung bantal, atau lap dapur. Hasilnya sederhana, tetapi semua tahapnya hadir. Ia mengukur, memotong, menjahit, menemukan jahitan yang miring, mendedel, lalu mengulang.',
          'Kemeja menambahkan kerah, lengan, dan lubang kancing. Cara menghadapinya tetap sama dengan serbet: ukur, coba, lihat yang miring, perbaiki. Penjahit yang belum pernah mendedel serbet akan panik ketika kerah kemejanya terpasang terbalik.') +
        table(['Tahap', 'Serbet', 'Program dua baris'],
          ['Niat', 'Kain persegi yang rapi', 'Satu kata di layar'],
          ['Yang salah', 'Jahitan miring', 'Jendela langsung hilang'],
          ['Perbaikan', 'Dedel dan ulang', 'Tambah satu baris'],
          ['Yang tersisa', 'Tangan yang lebih tenang', 'Keberanian mencoba lagi']) },
      { id: 'retak', title: 'Di mana persamaan ini berhenti', body:
        p('Prinsip ini jangan dibaca sebagai “program besar hanya program kecil yang diperpanjang”. Ada masalah yang baru lahir ketika ukurannya bertambah:') +
        ul(b('Banyak bagian saling memengaruhi.') + ' Mengubah satu berkas bisa merusak berkas lain, sehingga susunan mulai penting.',
          b('Banyak orang ikut menulis.') + ' Penamaan, catatan perubahan, dan kesepakatan menjadi pekerjaan tersendiri.',
          b('Ada data yang tidak boleh hilang.') + ' “Coba lagi” tidak lagi gratis kalau percobaannya menyentuh saldo atau rekam medis orang.') +
        p('Semua itu perlu dipelajari pada waktunya. Tetapi masing-masing dipelajari dengan putaran yang sama. Kamu mencoba memisahkan berkas, melihat apa yang rusak, lalu memperbaiki susunannya. Bagi pemula, mempelajarinya sebelum ada kebutuhan biasanya hanya menghasilkan hafalan.') },
      { id: 'bagian-sulit', title: 'Langkah yang paling sering dilompati', body:
        p('Dari lima langkah tadi, membandingkan adalah yang paling mudah terlewat. Untuk membandingkan, kamu harus punya dugaan sebelum programnya dijalankan. Tanpa dugaan, apa pun yang tampil terasa “ya sudah begitu”.',
          'Cobalah menyebut dugaanmu dengan suara pelan: “Harusnya muncul Halo di baris kedua.” Kalau yang keluar berbeda, kamu langsung punya selisih untuk dikejar. Kalau yang keluar sama, kamu tahu bahwa pemahamanmu benar, dan itu lebih berharga daripada sekadar tahu programnya jalan.',
          'Kebiasaan ini murah ketika programnya dua baris. Di program besar, ia berubah menjadi tes otomatis: dugaan yang ditulis supaya bisa dibandingkan berulang kali oleh mesin.') },
      { id: 'pakai', title: 'Memakainya untuk memilih latihan', body:
        p('Kalau putaran yang melatihmu, maka pertanyaan yang berguna ketika memilih latihan adalah: berapa putaran yang bisa kuselesaikan malam ini?') +
        vs('Memilih latihan', 'Diukur dari hasil', 'Diukur dari putaran',
          ['Buat aplikasi toko lengkap', 'Buat satu tombol yang menghitung'],
          ['Satu putaran dalam sebulan', 'Belasan putaran semalam'],
          ['Salahnya sulit dilacak', 'Salahnya tinggal di dua baris']) +
        p('Ada cara mudah untuk memperbanyak putaran tanpa mencari proyek baru. Ambil program kecil yang sudah jalan dan ajukan satu “bagaimana kalau”. Bagaimana kalau namanya kosong? Bagaimana kalau angkanya diganti huruf? Setiap pertanyaan adalah putaran baru dengan modal yang sudah ada.',
          'Kamu juga boleh berhenti merendahkan hasil kerjamu sendiri. Saat ada yang bertanya sudah bisa membuat apa, jawaban “program yang bertanya nama lalu menyapa, dan aku tahu cara memperbaikinya kalau rusak” sudah menjelaskan banyak hal tentang caramu bekerja.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w48-04-laptop-bagus-dulu-baru-belajar',
    title: 'Mitos: Harus Punya Laptop Bagus Dulu, Baru Belajar',
    excerpt: 'Baris pertama tidak menuntut perangkat mahal. Lihat apa yang benar-benar dibutuhkan tiap tahap, dan kapan perangkat yang lebih kuat memang layak dibeli.',
    tags: ['Belajar koding', 'Peralatan'],
    lead: 'Keranjang belanjanya sudah berisi laptop, tetikus, papan ketik yang bunyinya enak, dan alas meja. Sudah tiga bulan di sana. Baris pertamanya belum ditulis.',
    sections: [
      { id: 'terasa', title: 'Masuk akal, makanya bertahan', body:
        p('Hampir semua foto orang menulis kode memperlihatkan meja yang rapi dengan dua layar. Video tutorial direkam di mesin yang cepat. Wajar kalau kamu menyimpulkan bahwa peralatan itu syarat masuk, sama seperti sepatu bola untuk ikut seleksi klub.',
          'Ada juga dorongan yang lebih halus. Memilih laptop terasa seperti kemajuan: kamu membandingkan spesifikasi, menonton ulasan, menyisihkan uang. Semuanya kegiatan yang berhubungan dengan koding, dan tidak satu pun yang bisa gagal. Menulis baris pertama bisa gagal, dan di situlah letak beratnya.') },
      { id: 'biaya', title: 'Yang terbayar selama menunggu', body:
        receipt('Struk menunggu alat lengkap', 'Contoh rincian untuk orang yang menunda selama setengah tahun.', 'satu semester tanpa satu baris pun',
          ['Rasa penasaran yang masih hangat', 'mendingin'],
          ['Pengetahuan tentang alat yang cocok', 'tetap menebak'],
          ['Uang tabungan', 'keluar sebelum yakin suka'],
          ['Beban setelah membeli', '“sayang kalau tidak jadi”']) +
        p('Baris terakhir sering tidak diperhitungkan. Perangkat mahal yang dibeli sebelum mulai akan ikut duduk di sebelahmu saat belajar. Setiap kebuntuan terasa lebih berat karena ada harga yang harus dibuktikan. Orang yang mulai dengan komputer pinjaman lebih bebas untuk bingung.') },
      { id: 'butuh', title: 'Kebutuhan sebenarnya, tahap demi tahap', body:
        p('Menulis kode, pada dasarnya, adalah menyunting teks. Komputer yang sanggup membuka dokumen dan peramban sudah sanggup dipakai belajar dasar-dasarnya.') +
        table(['Yang ingin kamu kerjakan', 'Cukup dengan'],
          ['Baris pertama, perintah dasar', 'Komputer apa pun dan penyunting teks bawaan'],
          ['Halaman web sederhana', 'Peramban dan penyunting teks'],
          ['Latihan logika di perjalanan', 'HP dengan penyunting kode daring'],
          ['Aplikasi Android dengan emulator', 'Memori lega, atau uji langsung di HP'],
          ['Aplikasi untuk iPhone', 'Umumnya perlu komputer Mac'],
          ['Gim 3D atau olah video', 'Kartu grafis yang memadai']) +
        p('Tiga baris teratas bisa mengisi beberapa bulan belajar. Kalau komputernya bergantian dengan adik atau hanya ada di perpustakaan daerah, siapkan di kertas apa yang mau dicoba. Setengah jam di depan layar akan terpakai penuh karena kamu datang dengan pertanyaan.') },
      { id: 'ganti', title: 'Biarkan kebuntuan yang memilihkan alat', body:
        p('Pengganti mitos ini adalah urutan yang dibalik. Mulai dengan yang ada, lalu catat setiap kali perangkatnya benar-benar menghalangi. Catatan itu akan menjadi daftar belanja yang jauh lebih jujur daripada ulasan siapa pun.') +
        vs('Dua daftar belanja', 'Ditulis sebelum mulai', 'Ditulis setelah tiga bulan',
          ['“Yang bagus buat koding”', 'Memori penuh saat emulator jalan'],
          ['Dua layar', 'Sering bolak-balik panduan dan kode'],
          ['Papan ketik mahal', 'Tombol spasi yang lama macet']) +
        p('Daftar sebelah kanan menyebut masalah. Kadang jawabannya pun lebih murah daripada yang dikira, misalnya menambah memori pada laptop lama yang memang bisa ditingkatkan, atau membersihkan papan ketik.',
          'Supaya catatannya adil, tulis juga kebuntuan yang tidak ada hubungannya dengan perangkat. Umumnya jumlahnya lebih banyak: lupa menyimpan, salah ketik, belum paham konsepnya. Laptop baru tidak menyelesaikan satu pun dari itu.') },
      { id: 'jadwal', title: 'Sebulan dengan komputer seadanya', body:
        p('Supaya tidak berhenti di niat, pakai contoh rencana ini. Semuanya bisa dikerjakan di komputer lama yang hanya sanggup membuka peramban.') +
        ol(b('Pekan pertama:') + ' satu berkas teks, satu perintah, lalu lima variasinya.',
          b('Pekan kedua:') + ' satu halaman web berisi judul, gambar, dan satu tautan. Buka langsung dari berkasnya, tanpa internet.',
          b('Pekan ketiga:') + ' satu tombol yang mengubah tulisan di halaman itu.',
          b('Pekan keempat:') + ' tunjukkan kepada satu orang, lalu perbaiki satu hal yang membuatnya bingung.') +
        p('Setelah empat pekan kamu punya dua jawaban yang tidak bisa diberikan toko mana pun: apakah kamu menikmati kegiatannya, dan bagian mana dari komputermu yang benar-benar mengganggu. Kalau ternyata tidak suka, kamu mengetahuinya tanpa cicilan.') },
      { id: 'benar', title: 'Kapan alat memang jadi penghalang', body:
        p('Mitos ini punya bagian yang benar, dan orang yang menertawakannya sering lupa. Perangkat yang mati setiap dua puluh menit akan menghabiskan kesabaranmu. Layar yang rusak membuat mata sakit. Belajar hanya dengan HP mungkin untuk memulai, tetapi mengetik kode panjang di layar kecil memang melelahkan, dan mengatakannya bukan alasan malas.',
          'Kalau kamu ikut kursus atau pekerjaan yang mensyaratkan spesifikasi tertentu, ikuti syaratnya. Sebelum membeli, tanyakan apakah ada perangkat pinjaman, lab yang boleh dipakai, atau barang bekas yang layak.',
          'Bedanya dapat diperiksa dengan satu pertanyaan: ' + b('apa yang hari ini ingin kucoba, dan gagal karena perangkatnya?') + ' Kalau jawabannya jelas, alat itu memang kebutuhan. Kalau yang muncul adalah “pokoknya biar enak nanti”, tutup dulu halaman belanjanya. Buka penyunting teks yang sudah ada, dan ketik satu kata.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w48-05-komputer-menyapa-dalam-lima-menit',
    title: 'Lima Menit Sampai Komputer Menyapamu',
    excerpt: 'Panduan dua baris dari berkas kosong sampai kata pertama tampil, untuk Windows, Mac, Linux, dan peramban HP, lengkap dengan arti setiap barisnya.',
    tags: ['Belajar koding', 'Panduan'],
    lead: 'Siapkan komputer yang ada, tutup dulu tutorial empat jam itu, dan sisihkan lima menit. Tidak ada yang perlu dipasang.',
    sections: [
      { id: 'windows', title: 'Jalur Windows', body:
        ol('Buka Notepad.',
          'Ketik dua baris di bawah ini, persis.',
          'Pilih Save As. Isi nama ' + c('halo.bat') + ', lalu ubah pilihan jenis berkas menjadi “All files”.',
          'Simpan di Desktop supaya mudah ditemukan.',
          'Klik dua kali berkasnya.') +
        pre('echo Halo\npause') +
        p('Sebuah jendela hitam terbuka dan menunggu. Windows mungkin menampilkan peringatan keamanan untuk berkas ' + c('.bat') + ' yang datang dari internet. Untuk berkas yang baru kamu ketik sendiri, kamu tahu persis isinya. Kebiasaan yang baik dimulai dari sini: jangan menjalankan berkas ' + c('.bat') + ' kiriman orang sebelum membaca isinya.') },
      { id: 'lain', title: 'Jalur Mac, Linux, dan HP', body:
        p('Di Mac dan Linux, buka aplikasi Terminal, ketik baris berikut, lalu tekan Enter:') +
        pre('echo Halo') +
        p('Kata “Halo” langsung tampil di bawahnya. Untuk menjadikannya berkas, ketik dua perintah ini satu per satu. Baris pertama membuat berkas berisi satu perintah, baris kedua menjalankannya.') +
        pre('echo \'echo Halo\' > halo.sh\nsh halo.sh') +
        p('Kalau yang ada hanya HP, cari penyunting HTML daring yang gratis dan tidak meminta data pribadi, lalu ketik ini di bagian HTML:') +
        pre('<h1>Halo</h1>\n<button onclick="alert(\'Halo juga\')">Sapa</button>') +
        p('Hasilnya satu judul dan satu tombol yang menjawab ketika ditekan. Bahasanya berbeda, tetapi pengalamannya sama: kamu menulis, komputer menurut.') },
      { id: 'baca', title: 'Membaca yang tampil', body:
        p('Pada jalur Windows, yang muncul ternyata lebih dari satu kata. Jangan khawatir, setiap bagian ada alasannya.') +
        anatomy('Isi jendela hitam', 'Letak folder di komputermu pasti berbeda.',
          ['C:\\...\\Desktop&gt;echo Halo', 'Salinan perintah yang sedang dijalankan, diawali letak foldernya.'],
          ['Halo', 'Hasil perintah itu. Inilah kata yang kamu tunggu.'],
          ['Press any key to continue . . .', 'Kerjaan pause. Jendelanya menunggu satu tombol, bahasanya mengikuti Windows-mu.']) +
        p('Kalau salinan perintahnya mengganggu, tambahkan ' + c('@echo off') + ' di baris paling atas. Tanda ' + c('@') + ' membuat baris itu sendiri ikut tidak ditampilkan. Sekarang yang tersisa hanya kata dan ajakan menekan tombol.') },
      { id: 'utak', title: 'Utak-atik yang mengajarkan paling banyak', body:
        p('Programnya sudah jalan, jadi sekarang waktunya merusak. Lakukan satu perubahan setiap kali, tebak dulu hasilnya, simpan, lalu jalankan.') +
        table(['Ubah ini', 'Yang akan kamu pelajari'],
          ['Hapus baris pause', 'Jendela pergi begitu tugasnya selesai'],
          ['Tukar urutan kedua baris', 'Perintah dijalankan dari atas ke bawah'],
          ['Tulis ecoh Halo', 'Bunyi pesan ketika perintah tidak dikenal'],
          ['Gandakan baris pertama', 'Mengulang berarti menulis lagi, untuk saat ini']) +
        p('Baris kedua paling menarik. Setelah ditukar, jendela meminta tombol lebih dulu, lalu mencetak “Halo” dan langsung tertutup. Katanya tetap ada, hanya saja kamu tidak sempat membacanya.') },
      { id: 'contoh', title: 'Satu putaran penuh sebagai contoh', body:
        p('Misalnya kamu ingin komputer mengucapkan dua kalimat. Tebakanmu: tulis keduanya di satu baris. Kamu mengubah isinya menjadi ' + c('echo Halo echo Apa kabar') + ', menyimpan, lalu menjalankan.',
          'Yang tampil adalah “Halo echo Apa kabar” dalam satu baris. Bandingkan dengan tebakanmu. Kata ' + c('echo') + ' yang kedua ikut dicetak, artinya komputer menganggap semua yang ada setelah ' + c('echo') + ' pertama sebagai teks. Satu perintah menguasai satu baris sampai habis.',
          'Dari temuan itu perbaikannya jelas: pindahkan kalimat kedua ke baris baru.') +
        pre('@echo off\necho Halo\necho Apa kabar\npause') +
        p('Perhatikan bahwa kamu baru saja menemukan sebuah aturan tanpa membacanya di buku. Kamu menebak, melihat selisihnya, lalu menarik kesimpulan. Catat aturan itu dengan bahasamu sendiri di buku atau berkas lain. Catatan seperti “echo memakan sebaris penuh” jauh lebih mudah diingat karena ada kejadian yang menempel padanya.') },
      { id: 'macet', title: 'Kalau macet di tengah', body:
        ul('Yang terbuka Notepad lagi: nama berkasnya kemungkinan ' + c('halo.bat.txt') + '. Simpan ulang dan pastikan jenisnya “All files”.',
          'Hurufnya aneh atau tanda kutipnya melengkung: teksnya disalin dari dokumen. Ketik sendiri di Notepad.',
          'Komputer sekolah atau kantor menolak menjalankan: pengelolanya mungkin membatasi berkas skrip. Pakai jalur peramban, jangan mencari cara menembusnya.') +
        loop('Satu perubahan, simpan, jalankan, baca. Urutan ini berlaku sampai programmu ribuan baris.') +
        checks('Lima menitmu berhasil kalau',
          'Satu kata tampil karena kamu yang menulisnya.',
          'Kamu bisa menjelaskan guna setiap baris dengan bahasamu sendiri.',
          'Kamu pernah merusaknya dengan sengaja, lalu memperbaikinya.',
          'Berkasnya tersimpan di tempat yang bisa kamu temukan lagi.') +
        p('Kalau masih ada sisa waktu, ganti “Halo” dengan pesan untuk orang yang memakai komputer itu setelahmu, dan tinggalkan berkasnya di Desktop dengan seizin pemiliknya.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w48-06-tempat-program-pertama-berjalan',
    title: 'Menelusuri Lagi Tempat Program Pertamamu Berjalan',
    excerpt: 'Lab sekolah, laptop kakak, atau layar HP? Beberapa pertanyaan untuk memanggil ingatan itu, dan apa yang diceritakannya tentang caramu belajar.',
    tags: ['Refleksi', 'Motivasi'],
    lead: 'Ingatan tentang kode biasanya kabur. Ingatan tentang kursi, bau ruangan, dan bunyi kipas komputernya sering jauh lebih jelas. Mulailah dari situ.',
    sections: [
      { id: 'tempat', title: 'Mulai dari ruangannya', body:
        p('Mencoba mengingat “apa program pertamaku” sering berakhir buntu, karena kodenya memang tidak istimewa. Tempat lebih mudah dipanggil. Pejamkan mata sebentar dan jawab hal-hal yang bisa difoto:') +
        ul('Kamu duduk di mana, dan milik siapa perangkatnya?',
          'Siang atau malam? Ada batas waktu, seperti jam sewa atau bel pelajaran?',
          'Siapa yang ada di sekitarmu, dan mereka sedang apa?',
          'Dari mana kamu menyalin perintahnya?') +
        p('Kalau yang muncul hanya sepotong, tulis sepotong itu. Satu detail yang benar, misalnya stiker di pojok monitor, biasanya menarik detail berikutnya. Yang tidak ingat, biarkan kosong. Ingatan lama mudah diisi dengan tebakan yang enak didengar, dan kamu tidak sedang mengarang kisah untuk siapa pun.') },
      { id: 'arti', title: 'Apa yang diceritakan tempat itu', body:
        p('Tempat pertama sering meninggalkan kebiasaan. Tabel berikut hanya dugaan untuk dicocokkan, jadi buang saja baris yang tidak terasa seperti dirimu.') +
        table(['Tempatnya', 'Kebiasaan yang mungkin terbawa'],
          ['Komputer sewaan atau pinjaman', 'Datang dengan rencana, cepat merasa waktunya habis'],
          ['Lab sekolah atau kampus', 'Terbiasa ada jawaban yang benar dan penilai'],
          ['Laptop sendiri di kamar', 'Tahan lama mengutak-atik, jarang bertanya'],
          ['HP di sela pekerjaan lain', 'Pandai memanfaatkan waktu pendek'],
          ['Pelatihan kerja', 'Mencari kegunaan sebelum rasa ingin tahu']) +
        p('Tidak ada tempat yang lebih baik. Yang berguna adalah menyadari sisa kebiasaannya. Orang yang dulu belajar dengan jam sewa berjalan mungkin sampai hari ini merasa gelisah saat membaca dokumentasi tanpa mengetik apa pun, padahal tidak ada lagi argo yang berputar.') },
      { id: 'saksi', title: 'Siapa yang pertama kamu panggil?', body:
        p('Lanjutkan ke menit sesudahnya. Program itu jalan. Lalu apa?') +
        story('Tiga kemungkinan sesudahnya', 'Cari yang paling mirip dengan ingatanmu.',
          { at: 'Dipanggil', title: 'Ada yang melihat', text: 'Kakak, teman, atau penjaga ruangan. Ingat raut mukanya.', mood: 'up' },
          { at: 'Diabaikan', title: 'Ada orang, tidak ada yang paham', text: '“Oh, bagus,” lalu kembali ke layarnya masing-masing.' },
          { at: 'Sendirian', title: 'Tidak ada saksi', text: 'Kamu tersenyum sendiri, menutup jendelanya, lalu membukanya lagi.' }) +
        p('Kalau kamu punya saksi, pertimbangkan untuk mengabarinya. Orang yang dulu meminjamkan laptop mungkin tidak tahu bahwa sore itu ikut menentukan pekerjaanmu. Satu pesan pendek sudah cukup.',
          'Kalau tidak ada yang melihat, perhatikan apakah kamu masih bekerja begitu: menyelesaikan sesuatu, lalu diam. Kadang itu pilihan yang nyaman. Kadang itu kebiasaan dari ruangan yang waktu itu memang tidak punya orang untuk dipanggil.') },
      { id: 'sesudah', title: 'Lalu apa yang kamu lakukan besoknya?', body:
        p('Pertanyaan ini jarang diajukan, padahal isinya paling banyak. Sebagian orang kembali keesokan hari. Sebagian baru kembali tiga tahun kemudian, setelah pekerjaan memaksanya. Dua-duanya sama-sama sampai di sini.',
          'Kalau kamu kembali, ingat apa yang menarikmu: ingin melihat hal lain muncul, ingin mengalahkan pesan kesalahan, atau ingin duduk di sebelah teman yang juga belajar. Dorongan itu biasanya masih bekerja dengan bentuk yang lebih dewasa. Orang yang dulu datang karena teman sering paling betah di tim yang suka mengobrol.',
          'Kalau kamu berhenti lama, ingat apa yang menghentikan. Bisa jadi komputernya tidak ada lagi, atau ada orang yang bilang itu bukan untukmu. Menyebut sebabnya dengan tepat membantu memisahkan keadaan waktu itu dari kemampuanmu.') },
      { id: 'jawaban', title: 'Membaca jawabanmu sendiri', body:
        ul(b('Ingatannya jelas dan hangat.') + ' Tulis selagi ada. Catat kejadiannya saja, tanpa kesimpulan. Detail seperti ini akan berguna pada hari ketika pekerjaan terasa datar.',
          b('Ingatannya jelas, tetapi tidak enak.') + ' Mungkin kamu ditertawakan, atau program itu dinilai buruk di depan kelas. Akui bahwa itu bagian dari awalmu. Boleh juga memilih kejadian lain sebagai awal yang kamu simpan.',
          b('Tidak ingat sama sekali.') + ' Sangat wajar. Cari jejaknya: folder lama, surel ke diri sendiri, buku catatan, atau tanya teman sebangku. Kalau tetap kosong, pakai program paling awal yang kamu ingat.',
          b('Belum pernah punya.') + ' Kamu sedang di posisi yang menarik, karena masih bisa memperhatikan ruangannya selagi terjadi.') },
      { id: 'langkah', title: 'Satu langkah sesudah membaca', body:
        p('Pilih salah satu, sesuai tenaga yang ada hari ini. Tidak perlu keduanya.') +
        checks('Lima belas menit cukup',
          'Tulis ulang program pertamamu dari ingatan, lalu jalankan. Perhatikan bagian mana yang tanganmu masih hafal.',
          'Kirim pesan kepada orang yang ada di ruangan itu, dengan satu detail yang hanya kalian berdua tahu.') +
        quote('“Masih ingat komputer di ruang tamu yang [detail]? Program pertamaku jalan di situ. Terima kasih sudah meminjamkannya.”') +
        p('Menjalankan ulang program lama mungkin tidak membuatmu bersorak. Kamu sudah tahu hasilnya, jadi keraguan yang dulu membuatnya seru sudah tidak ada. Yang biasanya terasa justru jaraknya: berapa banyak hal yang sekarang kamu lakukan tanpa berpikir, dan dulu butuh satu jam penuh.',
          'Kalau ada anak, adik, atau rekan baru yang sedang mencoba baris pertamanya di dekatmu, kamu tahu apa yang dulu kamu inginkan. Menolehlah ketika ia mencari orang untuk ditunjukkan.') },
    ],
  },
];
