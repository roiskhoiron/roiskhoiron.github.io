import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, fig, node, arr, row, cycle, range, quad, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w51-25-empat-kebiasaan-murah',
    title: 'Empat Kebiasaan Murah yang Selamat dari Musim Rilis',
    excerpt: 'Rencana belajar dua jam semalam biasanya tumbang di pekan ketiga. Empat kebiasaan ini cukup kecil untuk bertahan, dan masing-masing punya harga yang jujur.',
    tags: ['Kebiasaan', 'Tahun pertama'],
    lead: 'Di halaman depan buku catatanmu ada jadwal belajar yang ditulis rapi dengan dua warna. Halaman kedua masih kosong.',
    sections: [
      { id: 'tumbang', title: 'Kenapa rencana yang bagus tumbang di pekan ketiga', body:
        p('Jadwal itu kamu susun pada hari yang tenang. Belajar dua jam setiap malam, satu buku setiap pekan. Dua pekan pertama berjalan dan kamu merasa seperti orang baru.',
          'Lalu aplikasi perpustakaan yang kamu kerjakan harus dirilis. Kamu pulang lebih malam, makan sambil berdiri, dan jadwal dua jam itu kalah oleh kasur. Besoknya kalah lagi. Pada hari keempat kamu berhenti melihat halaman depan itu, karena melihatnya saja sudah membuat bersalah.',
          'Niatmu tidak kurang. Rencananya yang disusun untuk hari biasa, padahal tahun pertama penuh dengan hari yang tidak biasa.') },
      { id: 'empat', title: 'Empat yang kecil dan tetap berguna', body:
        p('Kebiasaan yang bertahan hampir selalu menempel pada pekerjaan yang memang sudah kamu lakukan. Kamu tidak perlu menyediakan waktu baru, cukup mengubah sedikit cara melewatinya.') +
        table(['Kebiasaan', 'Menempel pada', 'Yang kamu dapat'],
          ['Baca pesan error sampai habis', 'Saat aplikasi gagal', 'Nama berkas dan nomor baris yang sering ada di bagian membosankan'],
          ['Tulis satu baris sebelum pulang', 'Saat menutup laptop', 'Ingatan yang bisa dicari'],
          ['Simpan perubahan dalam potongan kecil', 'Saat satu hal selesai', 'Jalan mundur yang pendek'],
          ['Pasang batas waktu saat mentok', 'Saat mulai mencoba', 'Pertanyaan yang sudah lengkap dengan buktinya']) },
      { id: 'sehari', title: 'Satu hari dengan keempatnya', body:
        p('Supaya tidak terdengar seperti poster, lihat bagaimana bentuknya pada satu hari yang agak sial. Kamu diminta memperbaiki denda buku yang tampil minus.') +
        story('Denda minus dua ribu', 'Contoh. Tidak satu pun dari empat hal ini butuh lebih dari beberapa menit.',
          { at: '09.10', title: 'Tesnya merah, 40 baris', text: 'Kamu menggulir sampai bawah. Di baris ke-31 ada nama berkas yang tidak kamu duga.', tag: 'baca habis' },
          { at: '10.00', title: 'Batas dipasang', text: '“Sampai jam sebelas, lalu tanya.” Setiap percobaan kamu catat sebaris.', tag: 'batas waktu' },
          { at: '11.05', title: 'Kamu bertanya', text: 'Rekanmu membaca catatan percobaan itu dan menunjuk cara menghitung selisih tanggal.', mood: 'up' },
          { at: '14.30', title: 'Dua simpanan terpisah', text: 'Satu untuk perbaikan hitungan, satu untuk merapikan nama. Yang kedua bisa dibatalkan tanpa mengganggu yang pertama.', tag: 'potongan kecil' },
          { at: '17.00', title: 'Satu baris', text: '“Hari ini aku paham bahwa selisih tanggal bisa minus kalau urutannya terbalik.”', tag: 'catatan', mood: 'up' }) +
        p('Pesan simpanannya pun ikut membantu. “Perbaiki denda” hanya mengulang apa yang terlihat. “Cegah denda minus saat buku kembali sebelum jatuh tempo” memberi alasan, dan alasan itulah yang akan dicari orang setahun lagi.') },
      { id: 'harga', title: 'Murah tetap ada harganya', body:
        p('Surat yang baik tidak menyembunyikan ongkosnya. Mencatat membuatmu pulang beberapa menit lebih lambat. Bertanya berarti orang lain tahu apa yang belum kamu tahu. Memecah perubahan terasa seperti memperlambat diri, terutama saat semua orang di sekitarmu tampak berlari.',
          'Hasilnya juga datang terlambat. Pekan pertama, catatanmu mungkin memalukan. Biarkan. Nilainya baru terasa ketika masalah yang mirip muncul lagi dan kamu tidak perlu memulai dari nol.') +
        quote('Kebiasaan kecil bekerja seperti menabung receh. Kalau celengannya kamu guncang setiap hari, bunyinya selalu mengecewakan.') },
      { id: 'alasan', title: 'Mengapa justru empat ini', body:
        p('Keempatnya punya satu kesamaan: mereka memendekkan jarak antara kejadian dan pemahaman. Pesan error yang dibaca habis mendekatkanmu ke sebabnya. Catatan sore menyimpan pemahaman selagi masih hangat. Simpanan kecil membuatmu tahu persis perubahan mana yang merusak. Batas waktu mencegah kebingungan tinggal terlalu lama di satu kepala.',
          'Mereka juga tidak bergantung pada bahasa pemrograman atau alat tertentu. Kalau tahun depan kamu pindah tim dan semua teknologinya berganti, keempatnya ikut pindah tanpa perlu dipelajari ulang. Tidak banyak hal di tahun pertama yang umurnya sepanjang itu.',
          'Kamu boleh menukar salah satunya dengan milikmu sendiri. Syaratnya cukup dua: ia menempel pada sesuatu yang pasti terjadi, dan ia masih sanggup kamu lakukan pada hari rilis.') },
      { id: 'mulai', title: 'Mulai dari satu saja', body:
        p('Memulai keempatnya sekaligus akan mengulang cerita halaman depan tadi. Pilih yang menjawab gangguan terbesarmu saat ini.') +
        ul(b('Sering bingung membaca kegagalan?') + ' Mulai dari pesan error.',
          b('Sering lupa pernah menyelesaikan sesuatu?') + ' Mulai dari catatan sore.',
          b('Sering takut merusak yang sudah jalan?') + ' Mulai dari potongan kecil.',
          b('Sering diam terlalu lama?') + ' Mulai dari batas waktu.') +
        p('Setelah yang pertama terasa biasa, barulah tambah. Ukurannya sederhana: kamu melakukannya tanpa perlu mengingatkan diri.') },
      { id: 'bolong', title: 'Kebiasaan ini tidak menagih utang', body:
        p('Akan ada hari ketika kamu melewatkan semuanya. Lanjutkan besok dari hari itu juga. Tidak ada tunggakan yang harus dilunasi.',
          'Ada pula masa ketika kebiasaan kecil bukan jawabannya. Kalau kamu lembur setiap malam selama berbulan-bulan, masalahnya ada pada beban kerja, dan itu perlu dibicarakan dengan atasanmu. Satu baris catatan tidak dirancang untuk menambal hal sebesar itu.',
          'Untuk hari ini, bukalah halaman kedua buku itu. Tulis satu kebiasaan, satu saat untuk melakukannya, lalu tutup bukunya.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w51-26-hasil-pencarian-yang-kamu-tulis',
    title: 'Satu Hasil Pencarian, dan Penulisnya Kamu Sendiri',
    excerpt: 'Error sore ini rasanya pernah kamu lihat. Ada catatan delapan bulan lalu yang membahasnya. Begini cara memakainya tanpa tertipu oleh dirimu yang dulu.',
    tags: ['Catatan', 'Debugging'],
    lead: 'Pukul empat sore. Pesan di layar terasa akrab seperti wajah orang yang namanya tidak bisa kamu ingat.',
    sections: [
      { id: 'temuan', title: 'Tulisan siapa ini?', body:
        p('Pembayaran token listrik di aplikasimu gagal, tetapi hanya sebagian. Pesannya ' + c('signature mismatch') + '. Kamu yakin pernah bertemu kalimat itu, entah di proyek mana.',
          'Sebelum membuka peramban, kamu mencoba mencari potongan pesannya di folder catatan. Muncul satu hasil dari delapan bulan lalu, penuh salah ketik, tanpa huruf besar. Kamu membacanya sambil mengernyit, lalu sadar cara menyingkatnya terlalu kamu kenal.') +
        pre('12 apr\nsignature mismatch pas kirim ke mitra\ntrnyata jam server telat 6 mnit, mitra nolak\nkalo beda > 5 mnt\ncek pake: date -u\nyg bnerin: tim infra, sinkron jam') +
        p('Enam baris saja. Penulisnya kamu, pada hari ketika kamu mungkin pulang dengan perasaan tidak belajar apa-apa.') },
      { id: 'rasa', title: 'Kenapa rasanya aneh', body:
        p('Ada geli karena salah ketiknya, dan ada sedikit kesal karena kamu lupa sama sekali. Lupa itu wajar. Delapan bulan terisi ratusan masalah lain, dan kepala memang membuang yang tidak dipakai.',
          'Perhatikan apa yang selamat dari pembuangan itu: rasa pernah melihat. Ingatanmu menyimpan penandanya, sedangkan isinya hilang. Catatan mengisi bagian yang hilang tersebut. Keduanya butuh satu sama lain, sebab tanpa rasa akrab tadi kamu tidak akan mencari ke folder itu.') },
      { id: 'jebakan', title: 'Dua reaksi yang perlu dihindari', body:
        vs('Saat menemukan catatan lama', 'Reaksi yang menjebak', 'Yang lebih aman',
          ['“Pasti sama persis,” lalu langsung mengerjakan solusinya', 'Cocokkan dulu gejalanya, lalu uji sebabnya'],
          ['“Ini tulisan waktu masih bodoh,” lalu menutupnya', 'Ambil perintah dan petunjuknya, buang kesimpulannya kalau meragukan']) +
        p('Pesan yang sama bisa lahir dari sebab yang berbeda. Tanda tangan digital yang tidak cocok bisa disebabkan oleh jam server, tetapi juga oleh kunci yang baru diganti atau isi pesan yang berubah sebelum dikirim. Catatanmu memberi dugaan pertama yang bagus. Statusnya masih dugaan.') },
      { id: 'menit', title: 'Sepuluh menit pertama', body:
        ol(b('Baca sampai habis.') + ' Termasuk baris yang tampak tidak penting. Di contoh tadi, batas lima menit ada di sana.',
          b('Bandingkan keadaannya.') + ' Mitra yang sama? Server yang sama? Apa yang berubah sejak April?',
          b('Uji satu hal yang paling murah.') + ' Jalankan perintah di catatan itu dan lihat jamnya.',
          b('Putuskan arah.') + ' Kalau jamnya terlambat, hubungi tim yang dulu menolong. Kalau tepat, coret dugaan ini dan pindah ke soal kunci.',
          b('Sambung catatannya.') + ' Tulis tanggal hari ini dan hasilnya, apa pun itu.') +
        p('Misalkan jamnya ternyata tepat. Kamu tidak rugi, sebab satu kemungkinan gugur dalam satu menit. Lima menit kemudian kamu menemukan bahwa mitra mengganti kunci kemarin malam dan hanya satu dari dua server yang sudah memakai kunci baru. Itu menjelaskan kenapa yang gagal cuma sebagian.') },
      { id: 'sambung', title: 'Catatan yang tumbuh satu lapis', body:
        p('Sekarang catatan itu punya dua sebab, dan orang berikutnya akan lebih cepat lagi.') +
        fig('Dari satu masalah ke petunjuk yang matang', 'Setiap pertemuan menambah satu cabang.',
          row(node('April', 'Sebab: jam server terlambat'), arr(), node('Desember', 'Sebab: kunci baru belum merata', true), arr(), node('Panduan tim', 'Dua sebab, dua cara memeriksa'))) +
        p('Ketika masalah yang sama muncul untuk kedua kalinya, pertimbangkan memindahkannya ke panduan bersama. Rapikan bahasanya, hapus singkatan pribadimu, dan sebut siapa yang dihubungi. Masalah yang mampir dua kali kemungkinan besar akan mampir ke meja orang lain.') },
      { id: 'dulu', title: 'Yang membuat catatan lama bisa dipakai', body:
        p('Perhatikan kenapa enam baris berantakan tadi berhasil. Ia memuat pesan aslinya, sehingga bisa ditemukan. Ia memuat angka, yaitu batas lima menit. Ia memuat satu cara memeriksa yang bisa langsung dijalankan. Dan ia menyebut siapa yang akhirnya membereskan.',
          'Bandingkan dengan catatan yang mungkin juga kamu tulis hari itu: “Masalah mitra sudah beres, ternyata soal server.” Kalimatnya lebih rapi, ejaannya benar, dan delapan bulan kemudian ia hampir tidak menolong siapa pun.',
          'Jadi ketika menulis dalam keadaan terburu-buru, relakan bahasanya dan selamatkan empat hal itu. Merapikan kalimat bisa dilakukan kapan saja. Angka dan perintah yang tidak tercatat akan hilang bersama hari itu.') },
      { id: 'kosong', title: 'Kalau hasil pencariannya nol', body:
        p('Mungkin kamu membaca ini tanpa folder catatan sama sekali. Coba cari di tempat lain yang tanpa sengaja kamu isi: riwayat obrolan, komentar di tiket, dan pesan simpanan kode. Kata yang dicari sebaiknya potongan pesan aslinya, sebab itulah yang paling mungkin kamu tempel waktu itu.',
          'Kalau tetap nol, selesaikan masalahnya seperti biasa, lalu luangkan dua menit sebelum menutup layar. Tempel pesannya, tulis sebabnya, tulis cara memeriksanya. Salah ketik boleh dibiarkan.',
          'Delapan bulan lagi, seseorang akan membuka tulisan itu pada pukul empat sore dengan kepala yang lelah. Ia akan sangat berterima kasih, lalu tertawa melihat cara mengejanya.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w51-27-ukur-kebiasaan-dengan-hari-terburuk',
    title: 'Ukur Kebiasaan Baru dengan Hari Terburukmu',
    excerpt: 'Kebiasaan sering dirancang untuk hari yang cerah. Coba ukur dengan hari paling melelahkan, lalu buat versi kecil yang tetap bisa dilakukan dengan sisa tenaga.',
    tags: ['Kebiasaan', 'Belajar'],
    lead: 'Pintu air sungai dibangun berdasarkan musim hujan. Tidak ada yang menghitungnya dari ketinggian air di bulan Agustus.',
    sections: [
      { id: 'prinsip', title: 'Rancang dari ujung yang berat', body:
        p('Saat menyusun kebiasaan baru, kita hampir selalu sedang bersemangat. Badan segar, kalender longgar, dan dua jam belajar terasa ringan. Lalu kebiasaan itu dijalankan oleh orang yang berbeda: dirimu pada malam Kamis, setelah rapat panjang dan motor yang mogok.',
          'Prinsipnya: ' + b('pilih ukuran yang masih sanggup kamu lakukan pada hari paling melelahkan') + '. Hari yang baik tidak perlu diatur, karena di hari baik kamu bisa menambah sesuka hati. Yang menentukan umur sebuah kebiasaan adalah hari yang buruk.') },
      { id: 'hitung', title: 'Dua rencana dalam satu bulan', body:
        p('Bandingkan dua orang yang sama-sama ingin paham basis data. Yang pertama menargetkan dua jam setiap malam. Yang kedua menargetkan sepuluh menit: membaca satu pertanyaan ke basis data yang ia temui hari itu, lalu menuliskan artinya.') +
        range('Tenaga yang diminta dan yang tersedia', 'Angka contoh. Garis tenaga pada hari berat lebih pendek daripada rencana pertama.', 'menit', 120,
          { name: 'Rencana besar', from: 120, to: 120, note: 'setiap malam' },
          { name: 'Rencana kecil', from: 10, to: 10, note: 'setiap malam' },
          { name: 'Sisa tenaga, hari biasa', from: 45, to: 120 },
          { name: 'Sisa tenaga, hari berat', from: 5, to: 20 }) +
        p('Di hari berat, rencana besar pasti gagal. Begitu gagal beberapa kali, kepala mulai menempelkan label “aku memang tidak konsisten”, dan hari biasa ikut hilang. Rencana kecil lolos di hampir semua hari. Sesekali ia bahkan memanjang sendiri menjadi satu jam, karena sudah telanjur duduk.') },
      { id: 'alasan', title: 'Apa yang dijaga oleh ukuran kecil', body:
        p('Sepuluh menit tidak akan membuatmu ahli dalam sebulan. Yang dijaganya adalah pemicunya: duduk, buka berkas, mulai. Bagian memulai itulah yang paling mahal setelah lama berhenti. Selama pemicunya hidup, menambah porsi jauh lebih mudah daripada membangun ulang dari kosong.',
          'Ada keuntungan kedua. Hal yang kamu temui sedikit demi sedikit, di hari yang berjauhan, cenderung lebih melekat daripada hal yang dijejalkan dalam satu malam. Kamu mungkin mengenalinya dari masa ujian: yang dihafal semalam suntuk menguap sebelum pekan berakhir.') },
      { id: 'dua', title: 'Siapkan dua versi', body:
        p('Cara praktis memakai prinsip ini adalah menulis setiap kebiasaan dalam dua ukuran. Versi kecil adalah janjimu. Versi penuh adalah bonus.') +
        table(['Kebiasaan', 'Versi hari berat', 'Versi hari longgar'],
          ['Belajar basis data', 'Baca satu pertanyaan, tulis artinya', 'Coba tiga variasi dan bandingkan'],
          ['Membaca kode tim', 'Baca satu perubahan milik rekan', 'Baca satu alur dari awal sampai akhir'],
          ['Catatan kerja', 'Satu kalimat', 'Satu kalimat dan satu contoh'],
          ['Membaca buku teknik', 'Dua halaman', 'Satu bagian, lalu dicoba']) +
        p('Keduanya dihitung sama: sudah dilakukan. Kalau versi kecil kamu anggap separuh gagal, manfaatnya hilang, karena setiap hari berat kembali terasa seperti rapor merah.') },
      { id: 'lain', title: 'Prinsip yang sama pada warung sarapan', body:
        p('Penjual nasi uduk di ujung gang tidak menjual dua puluh macam lauk pada hari pertama buka. Ia mulai dari yang sanggup ia masak sendirian meski anaknya sedang demam. Pelanggan datang karena yakin warung itu buka. Lauk tambahan muncul belakangan, setelah bukanya bisa diandalkan.',
          'Kalau ia memulai dari menu lengkap, hari pertama anaknya sakit adalah hari warungnya tutup. Setelah beberapa kali tutup mendadak, orang mencari sarapan di tempat lain.') },
      { id: 'menawar', title: 'Kalau ukuran kecil terasa memalukan', body:
        p('Ada suara yang akan protes: “Sepuluh menit? Orang lain belajar sampai tengah malam.” Suara itu membandingkan rencanamu dengan cerita orang lain, dan cerita jarang menyebut berapa malam yang gagal.',
          'Coba hitung dengan angka contoh. Rencana dua jam yang bertahan sembilan malam menghasilkan delapan belas jam, lalu berhenti. Rencana sepuluh menit yang berjalan dua ratus hari kerja menghasilkan sekitar tiga puluh tiga jam, dan pada akhir tahun masih hidup. Belum terhitung malam-malam ketika sepuluh menit itu memanjang.',
          'Kamu tidak perlu mengumumkan ukurannya kepada siapa pun. Biarkan ia terlihat remeh. Kebiasaan yang remeh jarang ditunda, sebab menundanya terasa lebih repot daripada mengerjakannya.') },
      { id: 'batas', title: 'Kapan ukuran kecil kurang tepat', body:
        p('Beberapa hal memang butuh waktu utuh. Memahami cara dua layanan saling berbicara sulit dipotong menjadi sepuluh menit, sebab setiap kali mulai kamu harus menyusun ulang gambarnya di kepala. Untuk hal seperti itu, minta setengah hari di jam kerja, dan katakan alasannya kepada atasanmu.',
          'Tenggat juga mengubah hitungan. Kalau ada ujian sertifikasi dua pekan lagi, kebiasaan mungil jelas tidak cukup.',
          'Terakhir, ukuran kecil punya jebakannya sendiri: ia bisa menjadi formalitas. Kamu membaca dua halaman tanpa menangkap satu kalimat pun. Kalau itu terjadi beberapa hari, ganti isinya, jangan tambah durasinya.',
          'Coba sekarang. Ingat hari kerja paling berat dalam sebulan terakhir. Bayangkan dirimu tiba di rumah malam itu, lalu tanyakan kepadanya: “Yang ini, sanggup?” Kalau ia menggeleng, potong separuh dan tanyakan lagi.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w51-28-mitos-sekali-bolong-gagal-sudah',
    title: 'Mitos: Sekali Bolong, Kebiasaannya Gagal Sudah',
    excerpt: 'Rabu dan Kamis kosong, lalu kamu berhenti sama sekali. Mengapa barisan yang rapi begitu menggoda, dan cara menghitung kebiasaan yang lebih ramah.',
    tags: ['Kebiasaan', 'Konsistensi'],
    lead: 'Dua kotak kosong di antara deretan centang hijau. Matamu langsung ke sana, melewati sebelas centang yang ada.',
    sections: [
      { id: 'rapi', title: 'Pesona barisan yang tidak putus', body:
        p('Banyak aplikasi belajar memasang hitungan hari berturut-turut di layar depan. Angkanya naik setiap hari dan kembali ke nol begitu kamu absen. Rancangan itu efektif membuat orang kembali, dan ia juga mengajarkan sesuatu yang keliru: yang berharga adalah rantainya.',
          'Akibatnya, begitu Rabu kosong, kepala menganggap seluruh usaha sudah rusak. “Sudah telanjur, mulai lagi awal bulan saja.” Awal bulan terasa bersih, seperti halaman baru. Anehnya, awal bulan selalu punya jarak yang cukup jauh.') },
      { id: 'isi', title: 'Coba lihat isinya, bukan rantainya', body:
        p('Ambil catatan kerja seseorang yang baru sebulan di aplikasi penjualan tiket wisata. Ia mengisi sebelas dari dua puluh hari kerja. Menurut hitungan rantai, ini berantakan. Sekarang baca isinya.') +
        table(['Hari', 'Catatannya', 'Terpakai lagi?'],
          ['2', 'Kuota tiket dihitung ulang setiap tengah malam', 'Ya, saat ada laporan kuota salah'],
          ['3', 'Tes harus dijalankan dari folder paling atas', 'Ya, tiga kali'],
          ['4–5', '(kosong)', 'Tidak merugikan siapa pun'],
          ['6', 'Uang kembali lewat jalur berbeda dari pembayaran', 'Ya, saat rapat'],
          ['9', 'Tombol batal hanya untuk admin', 'Belum']) +
        p('Catatan hari keenam tidak menjadi kurang benar karena hari keempat kosong. Setiap baris berdiri sendiri. Rantai yang putus hanya menghilangkan angka di layar, sedangkan isinya masih ada di berkas itu.') },
      { id: 'biaya', title: 'Berhenti jauh lebih mahal daripada bolong', body:
        receipt('Harga dari “mulai lagi awal bulan”', 'Contoh hitungan untuk bolong pada hari Rabu tanggal 8.', 'Lima belas kesempatan, demi dua kotak kosong',
          ['Rabu dan Kamis yang terlewat', '2 catatan'], ['Sisa bulan yang ikut dikosongkan', '13 catatan'], ['Tenaga untuk memulai dari nol', 'Lebih besar dari sebelumnya'], ['Keyakinan “aku tidak konsisten”', 'Bertambah satu bukti palsu']) +
        p('Baris terakhir paling merusak. Setiap kali berhenti total, kamu mengumpulkan bukti bahwa kamu orang yang selalu berhenti. Bukti itu lalu dipakai untuk menyerah lebih cepat pada percobaan berikutnya.') },
      { id: 'ganti', title: 'Cara menghitung yang lebih ramah', body:
        p('Ganti pertanyaannya. Alih-alih “berapa hari berturut-turut?”, tanyakan “berapa kali bulan ini?”. Hitungan ini hanya bisa naik. Hari kosong tidak menguranginya, dan bulan yang berat pun tetap punya angka untuk ditunjukkan.',
          'Lalu siapkan satu aturan untuk hari sesudah bolong: kembali dengan versi paling kecil, tanpa melunasi yang tertinggal. Mengganti tiga catatan sekaligus pada hari Jumat terdengar bertanggung jawab, tetapi ia mengubah kebiasaan ringan menjadi hukuman. Lagi pula, kamu sudah tidak ingat apa yang kamu pahami hari Rabu.') +
        quote('“Jumat. Dua hari kemarin kosong, rilis. Hari ini aku paham bahwa jadwal rilis menempel di dinding dekat dispenser.”') +
        p('Satu kalimat seperti itu cukup. Ia mengakui jedanya tanpa meminta maaf, lalu berjalan lagi.') },
      { id: 'orang', title: 'Kita lebih adil kepada orang lain', body:
        p('Bayangkan perpustakaan kecil di kampungmu tutup dua hari karena penjaganya sakit. Hari Jumat ia buka lagi. Tidak ada yang berkata, “Percuma, sudah bolong, tutup saja sampai bulan depan.” Orang datang mengembalikan buku seperti biasa, sebab yang mereka butuhkan adalah perpustakaan yang buka hari ini.',
          'Kepada diri sendiri kita memakai ukuran yang jauh lebih kejam. Dua hari absen langsung dibaca sebagai watak. Padahal kalau seorang teman bercerita bahwa catatannya kosong dua hari karena rilis, kamu mungkin hanya akan bilang, “Ya wajar, lanjut saja.”',
          'Kalimat itu berlaku juga untukmu. Ucapkan dengan nada yang sama, lalu buka berkasnya.') },
      { id: 'benar', title: 'Kapan bolong memang perlu diperhatikan', body:
        p('Mitos ini punya inti yang benar. Ada hal yang kehilangan maknanya kalau sering terlewat:') +
        ul('Obat yang harus diminum teratur. Ikuti petunjuk dokter atau apoteker, termasuk soal dosis yang terlewat.',
          'Pencadangan data. Hari yang bolong bisa jadi hari yang justru dibutuhkan, jadi serahkan kepada mesin.',
          'Pemeriksaan sebelum rilis. Satu kali dilewati bisa sampai ke pengguna.',
          'Janji kepada orang lain. Kabari mereka ketika kamu tidak bisa.') +
        p('Bedanya ada pada akibatnya. Untuk keempat hal itu, satu hari kosong bisa merugikan seseorang, maka perlu pengingat atau alat yang menjaganya. Untuk catatan belajar pribadi, satu hari kosong hanya satu hari kosong.',
          'Bolong yang berpola juga layak dibaca. Kalau setiap Senin selalu terlewat, mungkin Senin memang penuh dan kebiasaannya perlu pindah jam. Perlakukan itu sebagai keterangan untuk mengatur ulang.') },
      { id: 'lanjut', title: 'Untuk kotak kosong yang sedang kamu tatap', body:
        p('Kalau ada kebiasaan yang kamu tinggalkan karena barisannya tidak lagi rapi, bukalah hari ini. Jangan membaca dari awal dan jangan merapikan apa pun. Tambahkan satu isi dengan tanggal hari ini.',
          'Kalau memakai aplikasi yang memamerkan angka berturut-turut dan angka itu membuatmu cemas, matikan tampilannya kalau bisa, atau pindah ke berkas teks polos. Berkas teks tidak pernah menampilkan wajah sedih ketika kamu libur.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w51-29-berkas-catatan-kerja-lima-hari',
    title: 'Satu Berkas, Satu Kalimat: Catatan Kerja Lima Hari',
    excerpt: 'Panduan membuat berkas catatan-kerja, mengisi satu kalimat tiap sore, menempel pesan error, dan membacanya pada hari kelima. Lengkap dengan contoh isinya.',
    tags: ['Catatan', 'Kebiasaan'],
    lead: 'Yang kamu butuhkan sudah ada di laptopmu: satu berkas teks kosong. Aplikasi catatan yang cantik boleh menyusul, atau tidak usah.',
    sections: [
      { id: 'berkas', title: 'Langkah 1: buat berkasnya', body:
        p('Beri nama ' + c('catatan-kerja.txt') + ' dan letakkan di tempat yang tidak ikut terkirim ke repositori tim. Folder pribadi di laptop kantor biasanya cukup. Pastikan juga letaknya sesuai aturan kantormu, karena catatan kerja sebaiknya tidak berpindah ke akun pribadi tanpa izin.',
          'Satu berkas saja, tanpa folder per topik. Memilih folder adalah keputusan kecil, dan keputusan kecil pada pukul lima sore sering berakhir dengan “besok saja”. Pencarian akan mengurus sisanya.') },
      { id: 'kalimat', title: 'Langkah 2: satu kalimat setiap sore', body:
        p('Tulis tanggal, lalu sambung kalimat ini: ' + b('“Hari ini aku paham bahwa …”') + ' Pilih saat yang sudah pasti terjadi, misalnya tepat sebelum menutup laptop.',
          'Kata “paham” disengaja. “Hari ini aku mengerjakan halaman kursi” hanya mengulang isi papan tugas. “Hari ini aku paham bahwa kursi ditahan sepuluh menit sebelum dibayar” menyimpan sesuatu yang bisa dipakai lagi.') +
        vs('Dari laporan menjadi pemahaman', 'Mengerjakan', 'Memahami',
          ['Benerin tes', 'Tes jadwal gagal kalau dijalankan setelah jam sebelas malam'],
          ['Rapat soal promo', 'Promo dihitung setelah biaya layanan, atas permintaan bagian keuangan'],
          ['Baca kode pembayaran', 'Pembayaran punya empat status, dan “tertunda” bisa bertahan sehari']) },
      { id: 'error', title: 'Langkah 3: tempel pesannya apa adanya', body:
        p('Kalau hari itu ada error, salin potongan pesannya persis seperti di layar. Kamu akan mencarinya nanti dengan kata yang sama, dan kamu yang nanti tidak akan ingat bagaimana kamu mengartikannya. Cukup satu atau dua baris yang khas, disusul sebab dan cara memeriksanya.',
          'Buang bagian yang berubah-ubah seperti jam dan nomor pesanan. Pencarian lebih mudah berhasil tanpa keduanya.') },
      { id: 'contoh', title: 'Lima hari yang sudah terisi', body:
        p('Begini jadinya untuk seseorang yang baru masuk tim aplikasi tiket bioskop. Ejaannya tidak rapi, dan memang tidak perlu rapi.') +
        pre('SENIN 7\npaham bahwa kursi ditahan 10 menit sblm dibayar\n\nSELASA 8\npaham bahwa "tertunda" itu status resmi,\nbukan error\n\nRABU 9\n(kosong)\n\nKAMIS 10\nerror: duplicate key value violates unique\nconstraint "kursi_jadwal"\nsebab: dua orang klik kursi sama barengan\nini memang dijaga di basis data, tinggal\ntampilkan "kursi sudah diambil"\n\nJUMAT 11\npaham bahwa studio 3 punya denah sendiri\ntanya soal denah: ke bagian operasional') +
        p('Lihat hari Rabu. Kosong, dan pekannya tetap berguna. Perhatikan pula catatan Jumat yang menyimpan nama bagian yang bisa ditanya. Kerap kali, tahu harus bertanya ke mana lebih berharga daripada jawabannya.') },
      { id: 'jumat', title: 'Langkah 4: baca dari atas pada hari kelima', body:
        p('Sediakan lima menit. Sambil membaca, tandai tiga macam hal.') +
        table(['Yang kamu temukan', 'Yang dilakukan'],
          ['Hal yang ternyata sudah kamu anggap biasa', 'Biarkan saja. Itu bukti kecil bahwa kamu bergerak.'],
          ['Hal yang masih separuh jelas', 'Jadikan satu pertanyaan untuk Senin'],
          ['Hal yang juga dibutuhkan orang lain', 'Pindahkan ke panduan tim dengan bahasa yang rapi']) +
        p('Pada contoh tadi, baris hari Kamis cocok untuk panduan tim. Sementara itu, catatan Selasa memunculkan pertanyaan bagus: berapa lama paling lama sebuah pembayaran boleh berstatus tertunda?') },
      { id: 'macet', title: 'Kalau sorenya tidak ada yang terpikir', body:
        p('Pada hari yang penuh rapat, kalimat “hari ini aku paham bahwa …” kadang menggantung. Pakai salah satu pancingan ini.') +
        ul('Apa yang tadi pagi kutebak dan ternyata keliru?',
          'Kata apa yang hari ini kudengar lebih dari sekali?',
          'Siapa yang menjawab pertanyaanku, dan tentang apa?',
          'Kalau besok ada orang baru, hal apa yang akan kuberi tahu lebih dulu?') +
        p('Kalau keempatnya tetap kosong, tulis “belum paham kenapa …” dan sebutkan satu hal. Kebingungan yang punya tanggal sama bergunanya dengan pemahaman. Setelah terjawab, tambahkan jawabannya tepat di bawahnya, sehingga kelak kamu bisa melihat berapa lama sebuah hal berpindah dari gelap ke terang.') },
      { id: 'jangan', title: 'Yang tidak boleh masuk', body:
        p('Berkas teks mudah dibuka, dan karena itu mudah bocor. Isinya harus aman seandainya laptopmu dipinjam rekan.') +
        checks('Sebelum menyimpan, periksa',
          'Tidak ada kata sandi, kunci akses, atau kode sekali pakai.',
          'Tidak ada nama, nomor telepon, atau alamat pelanggan.',
          'Pesan error yang ditempel sudah dibersihkan dari data orang.',
          'Tidak ada komentar tentang rekan yang akan membuatmu malu.',
          'Kalimatnya menyebut apa yang dipahami.') +
        p('Kalau kamu perlu mengingat letak sebuah kunci, tulis letaknya: “kuncinya ada di pengelola rahasia tim, folder pembayaran”. Kuncinya sendiri tetap di sana.',
          'Dan kalau setelah lima hari kamu merasa kegiatan ini tidak cocok, coba ganti bentuknya sebelum berhenti. Ada yang lebih lancar merekam suara satu menit, ada yang lebih suka buku kecil. Pencarian memang hilang di buku kertas, tetapi catatan yang terisi mengalahkan berkas rapi yang tidak pernah dibuka. Beri bentuk barunya lima hari juga sebelum kamu menilainya.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w51-30-kebiasaan-yang-diam-diam-bertahan',
    title: 'Kebiasaan yang Diam-Diam Bertahan Lebih dari Setahun',
    excerpt: 'Kamu mungkin punya kebiasaan baik yang tidak pernah kamu hitung. Temukan satu, telusuri asalnya, dan pakai resepnya untuk menumbuhkan kebiasaan baru.',
    tags: ['Refleksi', 'Kebiasaan'],
    lead: 'Orang yang berkata “aku tidak bisa konsisten” sering mengucapkannya sambil menyeduh teh pada jam yang sama setiap sore.',
    sections: [
      { id: 'cari', title: 'Cari yang sudah ada', body:
        p('Lupakan dulu kebiasaan yang ingin kamu miliki. Ingat hari kerja terakhirmu dari pagi sampai pulang, dan cari hal kecil yang kamu lakukan tanpa memutuskannya.') +
        ul('Membaca ulang perubahan sebelum mengirimnya.',
          'Menulis daftar di balik kertas bekas.',
          'Berjalan memutari gedung ketika mentok.',
          'Mengecek kalender sebelum menjanjikan apa pun.',
          'Menutup semua tab sebelum pulang.') +
        p('Pilih satu yang usianya kira-kira lebih dari setahun. Kalau belum bekerja selama itu, ambil dari masa sekolah atau dari rumah. Merapikan tas pada malam hari juga boleh.') },
      { id: 'asal', title: 'Pertanyaan 1: dari mana kamu mendapatkannya?', body:
        p('Telusuri sampai ke kejadiannya. Jawabannya biasanya jatuh ke salah satu dari ini.') +
        table(['Asalnya', 'Yang bisa kamu simpulkan'],
          ['Meniru seseorang', 'Kamu belajar dengan melihat. Duduklah dekat orang yang caranya kamu suka.'],
          ['Pernah kena batunya', 'Rasa sakit yang jelas cukup kuat untuk mengubahmu. Catat kejadian semacam itu selagi segar.'],
          ['Terpaksa oleh aturan', 'Kamu terbantu oleh pagar dari luar. Manfaatkan pengingat atau janji dengan rekan.'],
          ['Tidak tahu, tiba-tiba ada', 'Kemungkinan besar ia menempel pada kegiatan lain yang memang rutin.']) +
        p('Hampir tidak ada orang yang menjawab “aku memaksakan diri dengan tekad selama setahun”. Kalau kamu juga tidak, berhentilah mengandalkan tekad sebagai satu-satunya bahan bakar untuk kebiasaan berikutnya.') },
      { id: 'lewat', title: 'Pertanyaan 2: apa yang terjadi kalau dilewatkan?', body:
        p('Bayangkan sehari tanpa kebiasaan itu. Dengarkan reaksi pertamamu.',
          b('“Rasanya ada yang kurang.”') + ' Ia sudah menyatu, dan kamu tidak perlu menjaganya lagi.',
          b('“Pernah kulewatkan, lalu ada yang salah.”') + ' Kebiasaan ini punya pekerjaan nyata. Ceritakan kepada rekan baru lengkap dengan kejadiannya, sebab contoh seperti itu lebih dipercaya daripada nasihat.',
          b('“Aku cemas dan harus mengulangnya.”') + ' Pelan-pelan di sini. Memeriksa ulang sekali itu hati-hati. Memeriksa berulang kali tanpa pernah merasa cukup melelahkan. Kalau rasa cemasnya sering mengganggu hari-harimu, bicarakan dengan orang yang kamu percaya atau tenaga profesional.',
          b('“Tidak terjadi apa-apa.”') + ' Mungkin ia sudah selesai masa tugasnya, dan boleh dilepas.') },
      { id: 'resep', title: 'Pertanyaan 3: apa resepnya?', body:
        p('Setiap kebiasaan yang bertahan punya susunan yang mirip. Uraikan milikmu.') +
        cycle('Susunan sebuah kebiasaan', 'Isi keempat titik ini dengan kebiasaanmu sendiri.', 'Berulang',
          ['Pemicu', 'Apa yang terjadi tepat sebelumnya?'],
          ['Tindakan', 'Seberapa kecil gerakan pertamanya?'],
          ['Hasil', 'Apa yang langsung terasa?'],
          ['Tempat', 'Di mana biasanya, dan apa yang membuatnya mudah?']) +
        p('Contohnya, berjalan memutari gedung ketika mentok. Pemicunya kesal. Gerakan pertamanya berdiri. Hasilnya bahu yang mengendur, dan terkadang jawaban yang muncul di dekat tempat parkir. Tempatnya mendukung: ada pintu di dekat mejamu dan tidak ada yang bertanya kamu mau ke mana.',
          'Lihat betapa sedikit peran niat di sana. Ketika kantornya pindah ke lantai dua belas, kebiasaan itu mungkin hilang dengan sendirinya. Itu berarti yang berubah tempatnya, dan kamu perlu mencari pemicu baru.') },
      { id: 'pinjam', title: 'Pinjam resepnya untuk yang baru', body:
        p('Sekarang ambil satu kebiasaan yang gagal kamu tumbuhkan. Letakkan di sebelah kebiasaan yang bertahan dan bandingkan titik demi titik. Biasanya ada satu yang kosong.') +
        quad('Titik mana yang kurang?', 'Kebiasaan baru paling mudah hidup di kotak yang ditandai.', ['Hasil terasa lama', 'Hasil terasa cepat'], ['Pemicu jelas', 'Pemicu kabur'],
          [['Beri tanda kecil', 'Centang atau ceritakan supaya ada hasil hari ini.'], ['Jalankan', 'Biasanya bertahan sendiri.'], ['Rancang ulang', 'Tempelkan dulu pada kegiatan rutin.'], ['Cari jangkar', 'Pilih jam atau kejadian yang tetap.']]) +
        p('“Membaca dokumentasi” sering tumbang karena tidak punya pemicu. Ubah menjadi “membaca satu halaman dokumentasi sambil menunggu tes selesai”, dan mendadak ia punya tempat duduk.') },
      { id: 'lama', title: 'Untuk kebiasaan yang ingin kamu lepas', body:
        p('Latihan ini kadang memunculkan tamu yang tidak diundang: kebiasaan yang bertahan setahun dan tidak kamu sukai. Membuka grup kantor sebelum turun dari kasur, misalnya. Atau mengangguk sebelum paham.',
          'Resep yang sama bisa dibaca terbalik. Pindahkan pemicunya, atau buat gerakan pertamanya sedikit lebih repot. HP yang diisi daya di ruang tengah mengubah pagi lebih banyak daripada janji yang kamu ucapkan malam sebelumnya. Anggukan yang terlalu cepat bisa ditukar dengan satu kalimat siap pakai: “Sebentar, boleh diulang bagian terakhir?”',
          'Jangan mengerjakan keduanya bersamaan. Menumbuhkan satu dan melepas satu sudah cukup ramai untuk sebulan.') },
      { id: 'langkah', title: 'Satu langkah untuk besok', body:
        p('Pilih salah satu sesuai jawabanmu tadi. Kalau kamu menemukan kebiasaan yang berguna, tunjukkan kepada satu orang yang lebih baru darimu, beserta asal-usulnya. Kalau yang kamu temukan kebiasaan gagal dengan satu titik kosong, isi titik itu dan coba tiga hari.',
          'Kalau tidak menemukan apa pun, tanyakan kepada orang yang duduk di dekatmu: “Apa yang selalu kulakukan di kantor?” Orang lain melihat pola kita dengan jernih. Bersiaplah untuk jawaban yang lucu.') },
    ],
  },
];
