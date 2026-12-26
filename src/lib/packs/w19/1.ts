import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, hub, fig, node, arr, row, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w19-01-refleks-membuka-kode',
    title: 'Refleks Membuka Kode Saat Orang Lain Sedang Menunggu',
    excerpt: 'Begitu ada gangguan, tangan programmer langsung mencari kode. Refleks itu berguna di hari biasa, tetapi saat orang tertahan ada urutan yang lebih menolong.',
    tags: ['Penanganan gangguan', 'Kebiasaan kerja'],
    lead: 'Ada jenis keheningan yang terlihat seperti kerja keras: semua orang menatap layar, dahi berkerut, tidak ada yang bicara. Sementara itu, di ujung lain aplikasi, antreannya bertambah panjang.',
    sections: [
      { id: 'klinik', title: 'Pagi yang macet di sebuah klinik', body:
        p('Bayangkan sistem pendaftaran klinik gagal mencetak nomor antrean sejak pukul delapan. Petugas loket memakai kertas sobekan. Pasien yang sudah mendaftar dari rumah diminta mengantre ulang, dan ruang tunggu mulai penuh.',
          'Di ruang tim, semua orang bergerak cepat. Seseorang ingat bahwa semalam ada versi baru yang naik. Isinya beberapa perubahan. Satu orang mencurigai halaman jadwal dokter dan membuka kodenya. Satu lagi merasa pencetaknya lebih mencurigakan, lalu membuka bagian itu. Orang ketiga ikut membuka laptop karena tidak enak hanya duduk.',
          'Sepuluh menit kemudian ada tiga layar penuh kode. Petugas loket sudah dua kali menulis di grup, dan pesannya belum dijawab siapa pun.',
          'Kalau seseorang memotret ruangan itu, fotonya akan terlihat meyakinkan. Tiga orang serius, tidak ada yang bermain ponsel. Yang tidak masuk ke foto adalah ruang tunggu yang makin sesak dan petugas yang mulai mengarang jawaban untuk pasien.') },
      { id: 'refleks', title: 'Dari mana refleks ini datang', body:
        p('Kamu tidak perlu merasa bersalah punya refleks ini. Hampir seluruh latihanmu mengarah ke sana. Tugas kuliah, tiket perbaikan, sampai tes masuk kerja memakai pola yang sama: ada yang rusak, cari sebabnya, betulkan. Orang yang paling cepat menemukan biasanya paling dipuji.',
          'Di semua latihan itu ada satu hal yang tidak pernah hadir, yaitu orang yang sedang tertahan. Soal kuliah tidak menjadi lebih parah selama kamu berpikir. Tiket di papan kerja tidak berdiri di loket sambil menggendong anak.',
          'Gangguan yang sedang berlangsung mengubah soalnya. Ada dua pekerjaan yang terpisah: membuat layanan berfungsi lagi, dan memahami kenapa tadi berhenti. Keduanya penting. Hanya yang pertama yang dikejar waktu.') +
        table(['Pekerjaan', 'Selesai ketika', 'Boleh menunggu?'],
          ['Memulihkan', 'Pasien mendapat nomor lagi', 'Tidak, tiap menit ada yang kena'],
          ['Memahami', 'Sebabnya terbukti dan bisa dijelaskan', 'Ya, asal buktinya disimpan']) },
      { id: 'hilang', title: 'Yang hilang ketika semua orang membaca', body:
        p('Membaca kode menyita perhatian secara penuh. Kamu memegang nama variabel, alur, dan dugaan di kepala, sehingga hal lain memudar. Itu yang membuatmu bagus dalam pekerjaan ini. Itu pula yang membuatmu tidak mendengar notifikasi.',
          'Kalau satu orang tenggelam, tim masih utuh. Kalau semuanya tenggelam, beberapa hal berhenti terjadi tanpa ada yang memutuskannya:') +
        ul('Tidak ada yang tahu apakah gangguannya melebar atau mengecil.',
          'Tidak ada yang melihat jam, sehingga dua puluh menit terasa seperti lima.',
          'Tidak ada yang menjawab orang lapangan, jadi mereka menebak sendiri.',
          'Tidak ada yang bertanya apakah ada jalan lain yang tidak memerlukan jawaban.') +
        p('Poin terakhir paling mahal. Selama semua mata tertuju pada “kenapa”, pertanyaan “bagaimana supaya jalan lagi” tidak punya pemilik.') },
      { id: 'urutan', title: 'Urutan yang menolong lebih dulu', body:
        p('Di klinik tadi, petunjuk terkuat sudah ada di meja: versi baru naik semalam, dan sebelum itu nomor antrean tercetak normal. Petunjuk itu belum menjelaskan sebabnya. Namun ia sudah menunjuk ke keadaan yang diketahui sehat, dan ke sanalah tim bisa kembali.') +
        fig('Satu percabangan sebelum kode dibuka', 'Kode tetap akan dibaca. Yang berubah hanya kapan dan dalam suasana apa.',
          row(node('Gangguan', 'Layanan berhenti'), arr(), ask('Ada perubahan yang bisa dibatalkan?'), arr('ya'), node('Batalkan dulu', 'Pastikan pengguna tertolong', true), arr(), node('Baca kodenya', 'Dengan tenang'))) +
        p('Kalau tidak ada yang bisa dibatalkan, barulah membaca kode menjadi jalan tercepat. Bahkan saat itu, sisakan satu orang yang tidak ikut membaca. Ia menjaga jam, menjawab pertanyaan, dan menagih apa yang sudah terbukti.',
          'Percabangan itu hanya butuh beberapa menit, dan sebagian besar waktunya dipakai untuk memastikan bahwa mundur memang aman. Bandingkan dengan membaca empat perubahan sekaligus, yang lamanya tidak bisa ditebak siapa pun.',
          'Sebelum membatalkan apa pun, luangkan sebentar untuk menyalin catatan galat dan nomor versi yang sedang berjalan. Bahan itu yang akan kamu baca nanti ketika loket sudah kembali normal.') },
      { id: 'batas', title: 'Kapan membuka kode memang langkah pertama', body:
        p('Ada keadaan ketika refleks lama justru tepat. Kalau tidak ada perubahan apa pun belakangan ini, tidak ada versi sehat yang bisa dituju, maka kamu perlu mencari. Kalau data sedang rusak dan kamu tidak tahu bagian mana yang merusaknya, matikan dulu bagian yang menulis, lalu pahami sebelum bergerak lebih jauh.',
          'Kalau yang kena hanya alat internal yang dipakai dua orang dan keduanya bisa menunggu, silakan langsung bongkar. Tidak ada gunanya memasang prosedur darurat untuk hal yang tidak darurat.',
          'Untuk sisanya, latih satu jeda kecil. Saat tanganmu bergerak ke arah kode, tanyakan: ' + b('siapa yang sedang menunggu, dan apakah mereka butuh penjelasan atau butuh layanannya kembali?') + ' Pasien di ruang tunggu hampir selalu menginginkan yang kedua.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w19-02-janji-tidak-menyentuh-kode',
    title: 'Kamu Berjanji Mengatur, Dua Menit Kemudian Ikut Membongkar',
    excerpt: 'Pemegang kendali yang diam-diam membuka editor adalah momen yang mudah terlewat. Kenali tandanya dan cara kembali ke kursi pengatur tanpa drama.',
    tags: ['Penanganan gangguan', 'Kerja tim'],
    lead: '“Aku yang mengatur, kalian yang mencari.” Kalimatnya tegas dan semua orang mengangguk. Lalu kamu melihat satu berkas yang terasa mencurigakan, dan laptopmu terbuka lagi.',
    sections: [
      { id: 'momen', title: 'Momen ketika janji itu luntur', body:
        p('Kasir di beberapa cabang kedai kopi tidak bisa menerima pembayaran nontunai. Kamu mengambil peran mengatur. Dua rekan mencari. Semuanya rapi, sampai kamu punya waktu luang beberapa puluh detik.') +
        story('Dari pengatur menjadi pencari ketiga', 'Tidak ada satu langkah pun yang terasa seperti pelanggaran.',
          { at: '10.02', title: 'Kamu membagi tugas', text: 'Dua orang mencari, kamu memegang jam dan kabar.', mood: 'up' },
          { at: '10.05', title: 'Ruangan hening', text: 'Tidak ada yang bertanya kepadamu. Tanganmu menganggur.' },
          { at: '10.07', title: '“Lihat sebentar saja”', text: 'Kamu membuka daftar perubahan, lalu satu berkas.', tag: 'titik luntur', mood: 'down' },
          { at: '10.15', title: 'Pesan dari cabang', text: '“Ada kabar?” Tidak ada yang melihatnya.', mood: 'down' }) +
        p('Pukul 10.15 timmu punya tiga pencari dan nol pengatur. Peran itu masih tercatat atas namamu, sehingga orang lain juga tidak merasa perlu mengambilnya.',
          'Yang membuatnya sulit disadari: hasilnya tidak langsung buruk. Tidak ada alarm yang berbunyi ketika pengatur berhenti mengatur. Kasir di cabang hanya merasakan bahwa ruang tim mendadak sepi, lalu mulai menyuruh pembeli pulang.',
          'Kursi yang kosong tetapi bertuliskan nama lebih berbahaya daripada kursi yang jelas-jelas kosong. Yang kedua setidaknya akan memancing pertanyaan, “siapa yang mengatur?”') },
      { id: 'kenapa', title: 'Kenapa kursi pengatur terasa tidak nyaman', body:
        p('Mengatur gangguan menghasilkan sedikit hal yang bisa ditunjuk. Kamu bertanya, mencatat, menunggu. Di sebelahmu orang lain mengetik cepat dan tampak berguna. Rasa tidak enak itu mendorongmu mencari sesuatu yang bentuknya mirip kerja.',
          'Ada juga hitungan yang kelihatan masuk akal: beberapa perubahan dibagi tiga orang tentu lebih cepat daripada dibagi dua. Hitungan itu lupa memasukkan harga kursi yang kamu tinggalkan. Tambahan satu pembaca mempercepat pencarian sedikit. Hilangnya satu-satunya orang yang melihat keseluruhan bisa memperpanjang gangguan jauh lebih banyak.',
          'Dan kamu mungkin benar tentang berkas mencurigakan itu. Kecurigaanmu tetap berguna. Ucapkan dengan keras supaya orang yang sedang mencari bisa memeriksanya.',
          'Bayangkan petugas yang mengatur lalu lintas di persimpangan saat lampunya mati. Ia bisa saja ikut membetulkan lampu, dan mungkin ia tahu caranya. Begitu ia berjongkok di depan kotak listrik, persimpangannya kembali diatur oleh klakson.') },
      { id: 'tanda', title: 'Tanda awal bahwa kamu sudah tergelincir', body:
        ul('Kamu tidak bisa menyebut kapan terakhir kali memberi kabar ke cabang.',
          'Kamu tahu isi sebuah fungsi, tetapi tidak tahu apa yang sedang diperiksa dua rekanmu.',
          'Kamu berkata dalam hati, “satu berkas lagi”.',
          'Ketika seseorang bertanya, kamu merasa terganggu. Padahal menjawab adalah tugasmu.') +
        p('Tanda terakhir paling jujur. Bagi seorang pengatur, pertanyaan adalah pekerjaan. Begitu pertanyaan terasa sebagai gangguan, berarti kepalamu sedang mengerjakan hal lain.',
          'Rekanmu juga bisa membantu mengenalinya. Sepakati sejak awal satu kalimat yang boleh diucapkan siapa pun tanpa sungkan: “kamu masih mengatur?” Kalimat itu netral, pendek, dan tidak menuduh.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama di kursi itu', body:
        p('Tangan yang menganggur perlu diberi pekerjaan yang benar. Isi waktumu dengan urutan ini, dan godaan membuka kode akan jauh berkurang:') +
        ol(b('Menit 0 sampai 2.') + ' Tulis di satu tempat: apa yang gagal, sejak kapan, siapa yang kena, siapa memeriksa apa.',
          b('Menit 2 sampai 4.') + ' Tanyakan perubahan apa yang naik sebelum gangguan mulai, dan apakah bisa dibatalkan.',
          b('Menit 4 sampai 6.') + ' Hubungi satu cabang. Tanyakan keadaan kasirnya sekarang. Jawaban dari setengah jam lalu sudah basi.',
          b('Menit 6 sampai 8.') + ' Kirim kabar singkat ke semua cabang, lengkap dengan jam kabar berikutnya.',
          b('Menit 8 sampai 10.') + ' Kumpulkan jawaban satu kalimat dari tiap pencari, lalu putuskan: lanjut atau mundur.') +
        p('Perhatikan bahwa tidak ada celah kosong di sana. Kursi pengatur terasa sepi hanya ketika daftar kerjanya belum ditulis.',
          'Kalau setelah sepuluh menit gangguan belum selesai, ulangi dari langkah ketiga. Keadaan cabang bisa sudah berbeda, dan kabar yang kamu kirim tadi mulai basi.') },
      { id: 'kembali', title: 'Kalau sudah telanjur membuka kode', body:
        p('Tidak perlu upacara. Tutup layarnya dan katakan apa adanya.') +
        quote('“Barusan aku ikut membaca kode, jadi tidak ada yang mengatur beberapa menit terakhir. Aku kembali. Dugaanku ada di bagian pembulatan total, tolong salah satu periksa. Sekarang masing-masing satu kalimat: apa yang sudah terbukti?”') +
        p('Kadang kamu memang satu-satunya yang paham bagian yang rusak, dan timmu membutuhkanmu di sana. Itu sah. Serahkan dulu perannya kepada orang lain dengan menyebut namanya, tunggu sampai ia menjawab “ya, aku pegang”, baru buka kodenya.',
          'Setelah bagianmu selesai, jangan otomatis mengambil perannya kembali. Tanyakan dulu, karena penggantimu sekarang lebih tahu keadaan daripada kamu.',
          'Kalau timmu hanya berdua atau kamu sendirian, pakai alarm sebagai pengganti. Setiap lima menit ia memaksamu mengangkat kepala, melihat keadaan kasir, dan bertanya apakah sudah waktunya berhenti mencari.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w19-03-satu-orang-menghadap-keluar',
    title: 'Sisakan Satu Orang yang Menghadap ke Luar',
    excerpt: 'Ruangan yang hening belum tentu produktif. Saat gangguan, tim butuh satu orang yang perhatiannya tertuju pada pengguna, jam, dan pertanyaan yang masuk.',
    tags: ['Kerja tim', 'Penanganan gangguan'],
    lead: 'Di dapur restoran yang ramai, ada satu orang yang sering tidak memasak sama sekali. Ia berdiri di dekat jendela saji, membaca pesanan, dan tahu meja mana yang sudah terlalu lama menunggu.',
    sections: [
      { id: 'dapur', title: 'Orang di jendela saji', body:
        p('Sekilas ia tampak seperti tenaga yang terbuang. Saat pesanan menumpuk, bukankah lebih baik ia ikut menggoreng? Banyak dapur besar tetap mempertahankan posisi itu, dan alasannya bisa kamu lihat sendiri ketika posisinya kosong.',
          'Tiap juru masak tetap bekerja keras. Hanya saja ayam untuk meja empat matang lebih dulu, sayurnya belum dimulai, dan meja sembilan terlupakan karena kertasnya jatuh. Semua orang sibuk, makanannya tidak sampai.',
          'Orang di jendela saji menghadap ke ruang makan. Juru masak menghadap ke kompor. Keduanya perlu, dan satu orang sulit melakukan keduanya bersamaan.',
          'Posisinya tidak memerlukan keahlian memasak yang lebih tinggi. Ia hanya punya satu kelebihan: dari tempatnya berdiri, seluruh pesanan terlihat sekaligus.') },
      { id: 'prinsip', title: 'Prinsipnya untuk tim aplikasi', body:
        p('Saat gangguan, mencari sebab menarik perhatian ke dalam: ke catatan server, ke fungsi, ke satu baris yang aneh. Makin dalam kamu masuk, makin sempit yang terlihat. Itu wajar dan memang diperlukan.',
          'Karena itu tim perlu menahan satu orang di permukaan. Perhatiannya sengaja diarahkan keluar, ke hal-hal yang tidak akan muncul di editor.') +
        hub('Yang dijaga oleh orang yang menghadap ke luar', 'Kelima hal ini cepat terlupakan begitu semua orang membaca kode.', 'Penghadap luar', 'Tidak membuka kode',
          ['Pengguna', 'Masih tertahan, atau sudah berkurang?'],
          ['Jam', 'Sudah berapa lama sejak keputusan terakhir?'],
          ['Pertanyaan', 'Siapa yang belum mendapat jawaban?'],
          ['Pembagian', 'Siapa sedang memeriksa apa?'],
          ['Pilihan lain', 'Adakah jalan pulih tanpa tahu sebabnya?']) },
      { id: 'kenapa', title: 'Kenapa produktif terasa sama dengan hening', body:
        p('Kita terbiasa menilai kerja dari tampilannya. Orang yang mengetik terlihat bekerja, orang yang menelepon terlihat mengobrol. Pada hari biasa penilaian ini hanya sedikit keliru. Pada saat gangguan ia bisa menyesatkan, karena pekerjaan yang paling menolong sering terdengar berisik.',
          'Pertanyaan “sudah berapa yang kena?” memecah konsentrasi. Telepon ke lapangan memecah konsentrasi. Namun tanpa keduanya, tim bisa menghabiskan setengah jam memperbaiki bagian yang ternyata tidak dirasakan siapa pun.',
          'Penghadap luar tidak harus orang yang paling paham sistemnya. Rekan dari layanan pelanggan, penguji, atau anggota baru sering cocok, karena mereka terbiasa melihat aplikasi dari sisi pemakainya dan tidak tergoda membuka editor.',
          'Ada ukuran sederhana untuk membedakan hening yang sehat dari hening yang berbahaya. Tanyakan ke ruangan: “berapa orang yang masih tertahan sekarang?” Kalau ada yang bisa menjawab dengan angka dan jam, heningnya sehat. Kalau semua orang saling melihat, tidak ada yang sedang menghadap ke luar.') },
      { id: 'contoh', title: 'Bentuk nyatanya dalam satu kejadian', body:
        p('Misalkan sistem peminjaman perpustakaan kampus menolak semua kartu anggota pada pekan ujian. Dua orang memeriksa kode dan data kartu. Orang ketiga menghadap ke luar.',
          'Ia menelepon meja peminjaman dan mendapat keterangan yang tidak ada di catatan server: mahasiswa boleh keluar membawa buku asal petugas menulis nomornya di buku besar, tetapi mesin pengembalian juga macet dan tumpukan bukunya menutupi pintu. Dari sana prioritas berubah. Pengembalian ternyata lebih mendesak daripada peminjaman.',
          'Dua pencari tadi tidak mungkin mengetahuinya dari tempat duduk mereka. Tidak ada galat yang bertuliskan “pintu tertutup tumpukan buku”.',
          'Setelah prioritasnya berubah, solusi pertama bahkan tidak menyentuh kode. Petugas menaruh keranjang di depan perpustakaan dan mencatat pengembalian dengan foto sampul. Tim mendapat napas, dan mahasiswa tidak lagi terjepit di pintu.') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti berlaku', body:
        p('Kalau kamu sendirian, tidak ada orang yang bisa disisakan. Gantinya adalah waktu yang disisakan: berhenti tiap beberapa menit, lihat keadaan pengguna, balas satu pesan, lalu masuk lagi. Hasilnya lebih lemah daripada dua orang, tetapi jauh lebih baik daripada tenggelam setengah jam.',
          'Kamu juga bisa meminjam mata orang lain. Minta satu orang di lapangan mengirim angka terbaru setiap sepuluh menit. Pesannya memaksamu melihat keluar, meskipun kamu tidak sempat ingat untuk bertanya.',
          'Kalau gangguannya kecil dan tidak ada yang menunggu, peran ini boleh dilepas. Memisahkan satu orang untuk memantau halaman laporan internal yang dibuka sebulan sekali hanya akan membuat orang malas mengikuti prosedur saat benar-benar dibutuhkan.',
          'Ada pula batas dari arah lain. Penghadap luar yang terus-menerus menagih kabar setiap menit akan merusak konsentrasi pencari. Sepakati jadwal, misalnya satu kalimat tiap sepuluh menit. Di antara jadwal itu, ia menahan pertanyaan orang lain supaya tidak langsung menghujani mereka.',
          'Jadi tugasnya dua arah: membawa keadaan luar ke dalam ruangan, dan menjaga pintu ruangan supaya orang di dalam bisa berpikir.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w19-04-mitos-makin-banyak-pencari',
    title: 'Mitos: Makin Banyak yang Mencari, Makin Cepat Ketemu',
    excerpt: 'Menambah orang saat gangguan terasa pasti menolong. Tanpa pembagian dugaan, mereka membaca berkas yang sama dan bertabrakan. Ini syarat agar tambahan itu berguna.',
    tags: ['Kerja tim', 'Debugging'],
    lead: 'Kalau satu orang mencari kunci di rumah butuh setengah jam, tiga orang tentu cukup sepuluh menit. Kecuali ketiganya membongkar laci yang sama.',
    sections: [
      { id: 'terasa', title: 'Kenapa keyakinan ini terasa benar', body:
        p('Untuk banyak pekerjaan, ia memang benar. Memindahkan seratus kursi lebih cepat dengan lima orang. Mengemas pesanan lebih cepat dengan dua meja. Pekerjaannya bisa dibelah, tiap potongan berdiri sendiri, dan hasilnya tinggal dijumlahkan.',
          'Ada pula alasan sosial. Saat aplikasi pemesanan travel antarkota menolak semua pembayaran, mengundang delapan orang ke panggilan terasa seperti kesungguhan. Atasan melihat banyak nama hadir dan menjadi lebih tenang. Orang yang tidak diundang malah merasa bersalah.',
          'Karena itu jarang ada yang bertanya apa yang sebenarnya dikerjakan orang keenam.',
          'Keyakinan ini juga sulit dibantah setelah kejadian. Kalau masalahnya selesai, kesimpulannya “untung ramai”. Kalau lama, kesimpulannya “untung ramai, kalau tidak pasti lebih lama”.') },
      { id: 'terjadi', title: 'Yang biasanya terjadi di dalam panggilan itu', body:
        p('Semua orang mulai dari petunjuk yang sama, yaitu pesan galat yang paling mencolok. Karena titik awalnya sama, jalannya pun mirip.') +
        chat('Delapan orang, satu berkas', 'Tidak ada yang salah bicara. Mereka hanya tidak tahu apa yang sedang dikerjakan yang lain.',
          { who: 'Orang ketiga', text: 'Aku lihat di modul pembayaran, ada yang aneh.' },
          { who: 'Orang kelima', text: 'Aku juga di situ dari tadi.' },
          { who: 'Orang ketujuh', text: 'Barusan nyala lagi, siapa yang mengubah?' },
          { who: 'Orang kedua', text: 'Aku memulai ulang layanannya. Eh, mati lagi.' }) +
        p('Baris ketiga dan keempat menunjukkan harga yang lebih serius. Ketika beberapa orang mengubah sistem bersamaan tanpa bilang, petunjuknya ikut rusak. Kamu tidak bisa lagi membedakan akibat gangguan dari akibat percobaan temanmu.',
          'Harga lainnya adalah waktu menjelaskan. Setiap orang baru bertanya “sejauh ini sudah apa saja?”, dan orang yang paling tahu harus berhenti mencari untuk menjawab.',
          'Sementara itu, calon penumpang yang jadwalnya satu jam lagi tidak merasakan bedanya. Bagi mereka tombol bayar tetap gagal, entah dua orang yang bekerja atau delapan.') },
      { id: 'syarat', title: 'Apa yang membuat orang tambahan berguna', body:
        p('Mencari sebab bisa dibagi, asal yang dibagi adalah dugaannya. Satu orang memegang satu dugaan yang berbeda, tahu bagaimana cara menggugurkannya, dan tahu kapan harus melapor.') +
        table(['Pemegang', 'Dugaan', 'Gugur kalau'],
          ['Orang A', 'Perubahan semalam merusak pembayaran', 'Galat sudah muncul sebelum versi itu naik'],
          ['Orang B', 'Penyedia pembayaran sedang bermasalah', 'Uji langsung ke layanan mereka berhasil'],
          ['Orang C', 'Kunci akses kedaluwarsa', 'Tanggal berlakunya masih panjang'],
          ['Pengatur', 'Tidak memegang dugaan', 'Menjaga jam, kabar, dan pilihan mundur']) +
        p('Kolom ketiga yang membuat tabel ini bekerja. Dugaan yang tidak bisa gugur akan dipelihara terus. Dugaan yang punya syarat gugur selesai dalam beberapa menit, dan pemegangnya bebas mengambil yang berikutnya.',
          'Perhatikan juga jumlahnya. Kalau kamu hanya punya tiga dugaan yang masuk akal, orang kelima belum punya pekerjaan. Lebih baik ia siaga daripada mengaduk.',
          'Bagaimana kalau dugaannya habis padahal gangguannya belum? Kumpulkan semua orang selama dua menit, bandingkan apa yang sudah gugur, lalu buat dugaan baru dari sisa petunjuk. Dua menit itu lebih murah daripada tiga orang yang diam-diam kembali ke berkas semula.') },
      { id: 'kalimat', title: 'Kalimat untuk mengatur orang yang datang', body:
        p('Orang yang bergabung biasanya berniat baik dan bingung harus berbuat apa. Beri mereka salah satu dari tiga hal ini:') +
        ul(b('Sebuah dugaan.') + ' “Tolong pegang soal kunci akses. Lapor satu kalimat pukul 14.20.”',
          b('Sebuah tugas di luar pencarian.') + ' “Tolong telepon dua agen dan tanyakan apa yang mereka lihat di layar.”',
          b('Izin untuk pergi.') + ' “Sekarang cukup. Kalau butuh kamu, aku telepon.”') +
        p('Yang ketiga sering terasa kurang sopan. Padahal orang yang dilepas dengan jelas bisa kembali bekerja, sedangkan orang yang digantung akan membuka kode sendiri demi mengisi waktu.',
          'Tambahkan satu aturan untuk semua orang: sebelum mengubah apa pun di sistem yang sedang berjalan, sebutkan dulu di tempat yang dibaca bersama.',
          'Satu kalimat cukup, misalnya “aku memulai ulang layanan pembayaran sekarang”. Orang lain jadi bisa menafsirkan apa yang mereka lihat, dan catatan urutan kejadiannya terbentuk dengan sendirinya.') },
      { id: 'benar', title: 'Kapan mitos ini ternyata benar', body:
        p('Kadang yang kurang memang orang, terutama orang dengan pengetahuan tertentu. Kalau gangguannya ada di basis data dan tidak ada satu pun yang paham basis data di panggilan, menambah satu ahli bisa memangkas waktu banyak. Yang menolong di sini adalah pengetahuannya. Jumlah kepala tidak berpengaruh.',
          'Banyak orang juga berguna untuk pekerjaan yang terbelah rapi: memeriksa dua puluh cabang satu per satu, menelepon penumpang yang jadwalnya terdekat, atau menyusuri catatan dari jam yang berbeda-beda.',
          'Jadi sebelum menulis “tolong semua gabung”, selesaikan dulu kalimat ini: “kami butuh seseorang yang bisa ...”. Kalau titik-titiknya bisa diisi, undang orang itu. Kalau tidak, yang kamu butuhkan barangkali pembagian yang lebih jelas di antara orang yang sudah hadir.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w19-05-tiga-tanya-sebelum-buka-kode',
    title: 'Tiga Pertanyaan yang Dijawab Sebelum Kode Dibuka',
    excerpt: 'Apa yang berubah, bisakah dibatalkan, apa yang menghalangi. Ikuti tiga pertanyaan ini pada satu gangguan tiket bioskop, dari laporan sampai keputusan.',
    tags: ['Penanganan gangguan', 'Rollback'],
    lead: 'Urutan ini muat di selembar kertas tempel. Gunanya menahanmu kira-kira tiga menit, cukup lama untuk melihat jalan keluar yang tidak memerlukan satu baris kode pun.',
    sections: [
      { id: 'kasus', title: 'Kasusnya: kursi yang tidak bisa dipilih', body:
        p('Sabtu sore, aplikasi tiket bioskop menampilkan denah kursi yang seluruhnya abu-abu. Penonton tidak bisa memilih. Loket masih melayani, tetapi antreannya sudah melewati pintu masuk, dan film paling ramai mulai dua jam lagi.',
          'Dugaan sudah beterbangan. Ada yang menyebut denah studio, ada yang menyebut gambar kursi yang gagal dimuat. Semuanya mungkin benar, dan justru karena itu tidak satu pun layak diikuti dulu.',
          'Kamu memegang kendali. Dua rekan sudah membuka laptop. Sebelum ada yang masuk ke kode, kamu mengajukan tiga pertanyaan secara berurutan dan menulis jawabannya di tempat yang terlihat semua orang.',
          'Menulisnya penting. Jawaban yang hanya diucapkan akan ditanyakan lagi oleh orang yang baru bergabung lima menit kemudian, dan kamu akan mengulang percakapan yang sama.') },
      { id: 'satu', title: 'Pertanyaan pertama: apa yang berubah?', body:
        p('Batasi pada beberapa jam sebelum laporan pertama. Kalau tidak ada yang cocok, mundurkan ke kemarin. Kata “berubah” mencakup lebih banyak hal daripada kode:') +
        table(['Jenis perubahan', 'Tempat melihatnya', 'Temuan pada kasus ini'],
          ['Versi aplikasi', 'Riwayat rilis', 'Naik pukul 13.10'],
          ['Pengaturan', 'Riwayat perubahan konfigurasi', 'Tidak ada'],
          ['Data', 'Impor, isian admin, tugas terjadwal', 'Studio baru ditambahkan pukul 11.00'],
          ['Pihak luar', 'Halaman status penyedia', 'Normal'],
          ['Beban', 'Jumlah permintaan', 'Ramai, seperti Sabtu lain']) +
        p('Laporan pertama masuk pukul 13.25. Ada dua calon: versi baru dan studio baru. Studio baru sudah ada dua jam tanpa keluhan, sehingga versi pukul 13.10 berada di urutan atas. Ini masih dugaan, dan untuk sekarang dugaan sudah cukup.',
          'Catat juga jam kedua kejadian itu berdampingan. Jarak lima belas menit antara rilis dan keluhan pertama masuk akal, karena penonton baru membuka denah ketika hendak membeli. Kalau keluhan pertama datang pukul 12.50, versi itu langsung gugur sebagai tersangka utama.') },
      { id: 'dua', title: 'Pertanyaan kedua: bisakah dibatalkan sekarang?', body:
        p('Cari cara membatalkan yang paling ringan. Mematikan sakelar fitur biasanya lebih ringan daripada mengembalikan versi. Mengembalikan versi biasanya lebih ringan daripada memulihkan data.',
          'Pada kasus ini versi pukul 13.10 tidak memakai sakelar fitur, tetapi paket versi sebelumnya masih tersimpan. Jawabannya: bisa, dengan mengembalikan versi.',
          'Tahan godaan untuk menjawab “bisa, tapi sayang fitur barunya”. Pertanyaannya hanya menanyakan kemampuan. Urusan sayang dibahas setelah penonton bisa memilih kursi.',
          'Kalau tidak ada yang tahu apakah versi lama masih tersimpan, itu juga jawaban. Tugaskan satu orang memeriksanya sekarang, dengan batas waktu dua menit, sebelum pertanyaan ketiga dibahas.') },
      { id: 'tiga', title: 'Pertanyaan ketiga: apa yang menghalangi?', body:
        p('Sebutkan penghalang yang nyata, lalu periksa satu per satu. Penghalang yang umum adalah bentuk data yang sudah berubah, versi lama yang sudah dihapus, atau orang yang berwenang sedang tidak bisa dihubungi.') +
        chat('Pukul 13.34, di ruang tim', 'Tiap penghalang diberi pemeriksa dan jawaban, sehingga tidak berhenti sebagai kekhawatiran.',
          { who: 'Kamu', text: 'Versi baru mengubah tabel atau format data?', me: true },
          { who: 'Rekan A', text: 'Cuma menambah satu kolom. Versi lama mengabaikannya.' },
          { who: 'Kamu', text: 'Ada hal lain di rilis itu yang wajib tetap hidup?', me: true },
          { who: 'Rekan B', text: 'Tidak ada. Isinya tampilan denah dan promo.' },
          { who: 'Kamu', text: 'Simpan catatan galatnya, lalu kita mundur.', me: true }) +
        p('Pertanyaan soal “hal lain di rilis itu” sering terlupa. Kalau rilis yang sama memuat tambalan keamanan atau aturan harga yang sudah diumumkan, mundur berarti melepas hal itu juga. Kamu perlu tahu sebelum menekan apa pun.') },
      { id: 'putuskan', title: 'Kapan kode akhirnya dibuka', body:
        p('Kode dibuka lebih dulu hanya kalau pertanyaan kedua dijawab “tidak bisa”, atau penghalangnya memang tidak tersingkirkan. Selain itu, kode dibuka setelah penonton tertolong. Pada kasus ini, dua rekanmu bisa mulai membaca begitu denah kursi kembali berwarna dan satu pembelian nyata berhasil.',
          'Urutannya juga tetap berguna ketika jawabannya mengecewakan. Kalau tidak ada perubahan apa pun dalam dua hari terakhir, kamu baru saja menggugurkan satu keluarga dugaan dalam tiga menit.',
          'Dari sana pencarian bisa diarahkan ke beban, sertifikat yang kedaluwarsa, ruang penyimpanan yang penuh, atau layanan pihak lain.') +
        checks('Lembar tiga pertanyaan',
          'Jam laporan pertama sudah ditulis',
          'Perubahan versi, pengaturan, data, dan pihak luar sudah diperiksa',
          'Cara membatalkan yang paling ringan sudah disebut',
          'Bentuk data dipastikan masih terbaca oleh versi lama',
          'Isi lain dalam rilis yang sama sudah dilihat',
          'Catatan galat dan nomor versi sudah disimpan',
          'Keputusan ditulis: mundur sekarang, atau mencari dengan batas waktu') +
        p('Tempel lembar ini di tempat kamu biasa membuka gangguan, misalnya di bagian atas kanal percakapan tim. Pada kejadian ketiga atau keempat kamu akan menjawabnya tanpa perlu melihat.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w19-06-gerakan-pertama-tanganmu',
    title: 'Apa Gerakan Pertama Tanganmu Saat Ada Gangguan?',
    excerpt: 'Kebiasaan paling terlihat ketika kamu belum sempat berpikir. Lima pertanyaan untuk membaca refleksmu saat sistem bermasalah, dan satu langkah kecil mengubahnya.',
    tags: ['Refleksi', 'Kebiasaan kerja'],
    lead: 'Coba ingat gangguan terakhir yang melibatkanmu. Lewati bagian penyebabnya. Ingat enam puluh detik pertamanya: apa yang kamu buka, dan siapa yang kamu sapa?',
    sections: [
      { id: 'kenapa', title: 'Kenapa menit pertama layak dilihat', body:
        p('Setelah gangguan selesai, orang biasanya membahas sebab dan perbaikannya. Gerakan pertama jarang dibahas, karena terlalu cepat dan terlalu otomatis untuk terasa seperti keputusan.',
          'Padahal di situlah arah sering ditentukan. Orang yang membuka editor akan berpikir tentang kode. Orang yang membuka riwayat rilis akan berpikir tentang perubahan. Orang yang menelepon lapangan akan berpikir tentang antrean. Masing-masing melihat gangguan yang sama dari pintu berbeda, dan pintu pertama cenderung menentukan berapa lama kamu berada di dalamnya.',
          'Kabar baiknya, pintu pertama juga bagian yang paling mudah diubah. Kamu tidak perlu menjadi orang yang berbeda. Kamu hanya perlu tahu gagang mana yang biasanya kamu raih.',
          'Ambil satu kejadian nyata. Kalau kamu belum pernah menangani gangguan di tempat kerja, pakai kejadian yang lebih kecil: tugas kelompok yang mendadak tidak jalan sebelum presentasi, atau situs pribadimu yang kosong setelah diunggah.') },
      { id: 'tanya', title: 'Lima pertanyaan tentang kejadian itu', body:
        ol(b('Apa yang kamu buka pertama kali?') + ' Jawab dengan nama benda: editor, terminal, catatan galat, grup percakapan, telepon.',
          b('Kapan kamu pertama kali tahu siapa yang terdampak?') + ' Sebelum mencari, di tengah, atau setelah semuanya selesai?',
          b('Berapa lama sebelum seseorang menyebut “kembalikan saja dulu”?') + ' Dan siapa yang menyebutnya?',
          b('Apa yang tidak sempat kamu jawab?') + ' Buka lagi percakapannya. Cari pertanyaan yang menggantung.',
          b('Kapan refleksmu menolong?') + ' Cari juga sisi baiknya, supaya kamu tidak membuang kebiasaan yang berguna.') +
        p('Tuliskan jawabannya dalam satu dua kalimat. Ingatan tentang gangguan cepat berubah menjadi cerita yang lebih rapi daripada kejadiannya, jadi percakapan lama lebih bisa dipercaya daripada perasaanmu sekarang.',
          'Kalau kamu menemukan jarak antara jam yang kamu ingat dan jam yang tertulis, simpan temuan itu. Kebanyakan orang mengira gangguannya berjalan lebih singkat, terutama ketika mereka sendiri yang sedang asyik mencari.') },
      { id: 'baca', title: 'Membaca polanya', body:
        table(['Kalau jawabanmu...', 'Kemungkinan artinya', 'Yang bisa dicoba'],
          ['Selalu editor dulu', 'Kamu mengejar sebab sebelum tahu dampaknya', 'Buka riwayat rilis sebelum editor'],
          ['Selalu grup percakapan dulu', 'Kamu peka pada orang, tetapi bisa terseret obrolan', 'Tentukan jam kabar, lalu periksa keadaan'],
          ['Memulai ulang server dulu', 'Kamu mencari pulih cepat, tetapi bisa menghapus petunjuk', 'Simpan catatan sebelum memulai ulang'],
          ['Menunggu orang lain bergerak', 'Perannya belum jelas di timmu', 'Tanyakan siapa yang mengatur']) +
        p('Tidak ada baris yang memalukan. Tiap refleks lahir karena pernah berhasil. Orang yang selalu memulai ulang server mungkin belajar dari sistem yang memang sering sembuh dengan cara itu. Soalnya hanya apakah refleks itu masih cocok dengan sistem dan pengguna yang kamu hadapi sekarang.',
          'Bandingkan juga dengan satu rekan. Kalau kalian berdua punya refleks yang sama, tim kalian punya titik buta yang sama. Kalau berbeda, kalian baru saja menemukan pembagian peran yang alami.') },
      { id: 'dua', title: 'Dua sisi dari kebiasaan membuka kode', body:
        p('Ada hari ketika membuka kode lebih dulu menyelamatkan keadaan. Galatnya menunjuk ke satu baris, kamu mengenali barisnya, dan tidak ada versi lama yang bisa dituju. Kejadian seperti ini mudah diingat karena rasanya hebat.',
          'Kejadian sebaliknya lebih sulit diingat, sebab tidak ada momen dramatisnya. Kamu mencari, waktu lewat, akhirnya ketemu, semua lega. Bahwa selama itu ada guru yang tidak bisa mengisi nilai atau penjual yang tidak bisa menerima pesanan, kamu baru tahu esoknya. Kadang tidak pernah tahu.') +
        iceberg('Yang kamu ingat dan yang terlewat', 'Isi bagian bawah dari percakapan lama, sebisa mungkin dengan jam.', 'Bug yang akhirnya kamu temukan',
          'Orang yang menunggu tanpa kabar', 'Pertanyaan yang tidak terjawab', 'Cara pulih yang tidak sempat disebut', 'Rekan yang menebak sendiri') +
        p('Coba tempatkan dirimu di sisi mereka sebentar. Kalau kamu yang berdiri di loket, kabar apa yang ingin kamu dengar pada menit kelima?',
          'Barangkali kamu tidak meminta penjelasan teknis. Kamu ingin tahu apakah sebaiknya menunggu, pulang, atau memakai cara lain.') },
      { id: 'langkah', title: 'Satu langkah yang cukup kecil', body:
        p('Mengganti refleks dengan niat baik jarang berhasil, karena refleks bekerja sebelum niat sempat bangun. Yang lebih ampuh adalah mengubah benda yang pertama kamu sentuh.',
          'Pilih satu halaman yang seharusnya kamu buka lebih dulu. Untuk banyak tim, itu adalah riwayat rilis. Taruh tautannya di posisi paling kiri peramban, atau sematkan di kanal gangguan. Saat laporan berikutnya datang, tugasmu hanya mengeklik tautan itu sebelum yang lain.',
          'Setelah satu kejadian, tulis satu baris: apa yang kamu buka pertama, dan apakah itu menolong. Tiga atau empat baris seperti ini akan memberitahumu lebih banyak tentang caramu bekerja daripada daftar panjang tentang cara yang seharusnya.') },
    ],
  },
];
