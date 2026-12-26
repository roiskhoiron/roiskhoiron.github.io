import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, range, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w07-01-tiket-besar-yang-tidak-bergeser',
    title: 'Tiket Besar yang Tidak Pernah Bergeser',
    excerpt: 'Kamu bekerja keras setiap hari, tetapi tiketmu diam di kolom yang sama. Masalahnya sering ada pada bentuk tiketnya, jauh sebelum soal rajin atau tidak.',
    tags: ['Manajemen Tugas', 'Cara Kerja'],
    lead: 'Ada jenis lelah yang aneh: tanganmu tidak berhenti mengetik sejak pagi, dan papan tugas tetap terlihat persis seperti minggu lalu.',
    sections: [
      { id: 'judul', title: 'Dua kata yang menampung satu semester', body:
        p('Kamu memegang tiket untuk sistem perpustakaan kampus. Judulnya “Modul Peminjaman”. Waktu tiket itu dibuat, semua orang di rapat mengangguk, karena semua orang merasa tahu artinya.',
          'Sekarang coba buka isinya. Mahasiswa bisa memesan buku. Petugas bisa mencatat buku keluar. Buku yang kembali dicek kondisinya. Denda dihitung otomatis. Yang terlambat diberi pengingat. Kepala perpustakaan bisa melihat laporan bulanan. Enam pekerjaan, enam jenis orang yang menunggu, satu kartu.',
          'Judul pendek seperti itu nyaman untuk percakapan, tetapi buruk sebagai satuan kerja. Papan tugas hanya punya sedikit cara untuk menceritakan keadaan: belum, dikerjakan, selesai. Kalau satu kartu berisi enam pekerjaan, kartu itu akan berstatus “dikerjakan” sejak kamu menyentuh pekerjaan pertama sampai kamu menuntaskan yang keenam. Selama itu pula papanmu bisu.') },
      { id: 'tiga-minggu', title: 'Bagaimana tiga minggu bisa hilang', body:
        p('Jarang ada orang yang berniat membiarkan tiketnya diam. Kejadiannya bertahap, dan setiap tahap terasa masuk akal.') +
        story('Perjalanan satu tiket besar', 'Contoh pola yang umum. Di setiap titik ada kerja nyata, tetapi papan tidak mencatat apa pun.',
          { at: 'Hari 1', title: 'Mulai dengan semangat', text: 'Kartu pindah ke Dikerjakan. Semua tabel mulai dirancang.', mood: 'up' },
          { at: 'Hari 5', title: 'Laporan pertama', text: '“Masih lanjut, sudah lumayan.” Semua orang percaya, termasuk kamu.' },
          { at: 'Hari 9', title: 'Kerjaan susulan', text: 'Aturan denda ternyata berbeda untuk dosen. Kamu menambahkannya diam-diam ke kartu yang sama.' },
          { at: 'Hari 14', title: 'Laporan berulang', text: 'Kalimatmu sama dengan minggu lalu. Kamu mulai mengganti kata agar terdengar baru.', mood: 'down' },
          { at: 'Hari 15', title: 'Permintaan mencoba', text: 'Petugas ingin melihat. Kamu mencari bagian yang utuh dan tidak menemukannya.', tag: 'Baru terasa', mood: 'down' }) +
        p('Perhatikan hari kesembilan. Tiket besar punya sifat seperti tas belanja yang terbuka: apa pun yang ditemukan di jalan bisa dimasukkan tanpa ada yang bertanya. Lingkupnya bertambah, kartunya tetap satu, dan perkiraan selesainya tidak pernah diperbarui karena tidak ada kejadian yang memaksanya.') },
      { id: 'rugi', title: 'Siapa saja yang dirugikan', body:
        p('Yang pertama kena biasanya kamu sendiri. Menyelesaikan sesuatu memberi tenaga, dan tiket raksasa menunda rasa itu berminggu-minggu. Kamu pulang dengan perasaan belum mengerjakan apa-apa, padahal sebaliknya.',
          'Rekan satu tim juga kesulitan. Mereka tidak tahu bagian mana yang bisa mereka bantu, karena dari luar semuanya terlihat sedang kamu pegang. Kalau kamu sakit dua hari, orang yang menggantikan harus menebak isi kepalamu.',
          'Orang yang menunggu paling sedikit mendapat kabar. Petugas perpustakaan tidak bisa membaca kode yang kamu tulis. Baginya hanya ada dua keadaan: sudah bisa dipakai mencatat buku, atau belum. Setelah beberapa kali mendengar “sebentar lagi”, ia akan berhenti bertanya, lalu kembali ke buku tulisnya. Kehilangan perhatian orang seperti ini mahal, sebab dialah yang paling tahu apakah pekerjaanmu benar.') },
      { id: 'tanda', title: 'Membedakan tiket besar dan tiket sulit', body:
        p('Tiket yang lama diam tidak selalu terlalu besar. Kadang ia menunggu jawaban orang lain, kadang ia memang rumit walau kecil. Obatnya berbeda, jadi kenali dulu jenisnya.') +
        table(['Yang terlihat', 'Kemungkinan penyebab', 'Langkah pertama'],
          ['Setiap hari ada kode baru, tetapi tak ada yang utuh', 'Terlalu banyak isi', 'Tulis semua janji di dalam tiket'],
          ['Tidak ada perubahan berhari-hari', 'Menunggu orang atau akses', 'Tandai terhambat, sebut siapa yang ditunggu'],
          ['Berkas yang sama diubah bolak-balik', 'Ada hal yang belum dipahami', 'Beri batas waktu untuk mencari tahu'],
          ['Isi tiket terus bertambah', 'Batas selesai tidak pernah ditulis', 'Pindahkan tambahan ke kartu lain']) +
        p('Baris pertama dan keempat sering muncul bersama. Keduanya bisa dimulai dari tindakan yang sama: mengeluarkan isi tas ke atas meja supaya kelihatan ada berapa.') },
      { id: 'gerak', title: 'Yang bisa kamu lakukan hari ini', body:
        p('Kamu tidak perlu merombak seluruh papan. Cukup ambil satu tiket yang paling lama diam, lalu kerjakan tiga hal kecil.') +
        ol(b('Hitung janjinya.') + ' Tulis setiap hal yang akan bisa dilakukan seseorang setelah tiket ini selesai. Satu baris satu hal.',
          b('Bekukan isinya.') + ' Mulai sekarang, temuan baru masuk ke kartu baru. Tas belanjanya ditutup.',
          b('Pilih satu baris.') + ' Tentukan yang paling ditunggu, lalu selesaikan baris itu sampai bisa dipakai sebelum menyentuh yang lain.') +
        p('Pada contoh perpustakaan tadi, baris itu mungkin “petugas bisa mencatat satu buku yang dipinjam”. Denda, pengingat, dan laporan tetap ada di daftar. Mereka hanya berhenti menumpang di kartu yang sama.') },
      { id: 'batas', title: 'Pergerakan kartu juga bisa menipu', body:
        p('Ada godaan di arah sebaliknya. Begitu tahu kartu yang diam terlihat buruk, orang bisa membuat kartu-kartu kecil hanya agar ada yang pindah: “buat berkas”, “ganti nama variabel”, “rapikan folder”. Papannya ramai dan petugas perpustakaan tetap memakai buku tulis.',
          'Jadi, jangan jadikan jumlah kartu yang pindah sebagai tujuan. Pakai papan sebagai alat untuk menjawab satu hal: apa yang hari ini sudah bisa dilakukan seseorang, yang kemarin belum bisa? Kalau pertanyaan itu punya jawaban setiap beberapa hari, tiketmu sudah bergerak dengan cara yang penting.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w07-02-saat-orang-ingin-mencoba',
    title: 'Saat Seseorang Bertanya, “Boleh Saya Coba?”',
    excerpt: 'Permintaan mencoba sebentar bisa membuatmu gugup walau pekerjaan terasa hampir rampung. Kenali arti gugup itu dan apa yang dilakukan sepuluh menit berikutnya.',
    tags: ['Komunikasi', 'Demo'],
    lead: 'Pertanyaannya ramah, hanya beberapa kata, dan tidak menuduh apa pun. Anehnya, kamu langsung berharap ia datang besok saja.',
    sections: [
      { id: 'momen', title: 'Gugup yang datang tiba-tiba', body:
        p('Kamu sedang membuat aplikasi kasir untuk sebuah rumah makan. Sudah dua minggu lebih. Tadi pagi kamu melaporkan pekerjaannya hampir beres, dan kamu sungguh percaya itu.',
          'Lalu pemilik rumah makan lewat, melihat layarmu, dan bertanya apakah ia boleh mencoba memasukkan satu pesanan. Di kepalamu langsung terjadi pencarian cepat. Layar menu sudah ada, tetapi tombol simpannya belum bekerja. Hitungan pajak sudah jadi, tetapi belum ada layar yang memanggilnya. Cetak struk sudah berhasil, dengan data palsu.') +
        chat('Jawaban yang biasanya keluar', 'Kalimat terakhir terdengar sopan, tetapi pemilik pulang tanpa informasi apa pun.',
          { who: 'Pemilik', text: 'Boleh saya coba satu pesanan? Sebentar saja.' },
          { who: 'Kamu', text: 'Sebenarnya sudah hampir semua, Pak…', me: true },
          { who: 'Pemilik', text: 'Nah, yang sudah saja.' },
          { who: 'Kamu', text: 'Nanggung. Minggu depan ya, biar sekalian lengkap.', me: true }) },
      { id: 'arti', title: 'Apa yang sedang diberitahukan rasa gugup itu', body:
        p('Mudah sekali menganggap gugupmu sebagai tanda kurang percaya diri. Lebih sering, ia adalah alat ukur yang jujur. Tubuhmu tahu jawaban atas pertanyaan yang belum pernah kamu tanyakan: adakah satu jalan yang tersambung dari awal sampai akhir?',
          'Selama belum ada yang mau mencoba, kamu bisa menilai kemajuan dari banyaknya kode. Begitu ada tangan yang akan memegang, ukurannya berganti seketika. Yang dihitung hanya bagian yang bereaksi waktu ditekan.',
          'Karena itu, jangan buru-buru menenangkan diri. Catat dulu apa persisnya yang membuatmu ingin menolak. Tombol yang belum bekerja? Data yang belum disimpan? Itu daftar pekerjaan paling berguna yang kamu dapat minggu ini, dan gratis.') },
      { id: 'tanda', title: 'Tanda yang muncul sebelum ditanya', body:
        p('Kamu bisa mengenali keadaan ini sebelum ada yang mampir ke meja. Beberapa tandanya:') +
        ul('Kamu menjelaskan kemajuan dengan menyebut berkas, tabel, atau fungsi, dan jarang menyebut orang yang memakainya.',
          'Untuk memperlihatkan sesuatu, kamu harus mengubah kode dulu atau menjalankan perintah khusus.',
          'Demo terakhirmu berupa gambar layar.',
          'Kalimat “tinggal disambungkan” sudah kamu ucapkan lebih dari sekali.') +
        p('Yang terakhir patut diwaspadai. Menyambungkan adalah saat dua dugaan bertemu, dan di situlah biasanya ketahuan bahwa layar mengirim jumlah porsi sebagai tulisan sementara server mengharapkan angka.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Orangnya masih berdiri di situ. Kamu tidak perlu berpura-pura, dan tidak perlu mengusirnya dengan halus.') +
        ol(b('Tanya apa yang ingin ia lihat.') + ' Mungkin ia hanya penasaran apakah daftar menunya sudah benar. Itu bisa kamu perlihatkan sekarang.',
          b('Sebut keadaannya dengan jujur.') + ' “Memilih menu sudah bisa. Menyimpan pesanan belum.” Dua kalimat, tanpa angka persen.',
          b('Tunjukkan bagian yang hidup, walau pendek.') + ' Biarkan ia yang memegang tetikus atau ponselnya. Kamu diam dan melihat.',
          b('Catat ucapannya.') + ' Terutama yang diawali “lho” atau “kalau yang…”.',
          b('Janjikan satu hal dengan waktu.') + ' “Besok sore Bapak bisa menyimpan satu pesanan. Struknya belum.”') +
        quote(b('Contoh kalimat:') + ' “Yang sudah bisa dicoba baru memilih menu. Kalau Bapak punya lima menit, saya ingin tahu apakah urutannya cocok dengan cara kasir bekerja. Untuk menyimpan pesanan, saya kabari besok sore.”') },
      { id: 'setelah', title: 'Setelah orangnya pergi', body:
        p('Sekarang kamu punya janji kecil dan daftar hal yang tadi membuatmu gugup. Pilih yang menghalangi janji itu, lalu tunda sisanya. Kalau yang menghalangi adalah tombol simpan, maka perhitungan pajak yang indah itu boleh menunggu sampai lusa.',
          'Ada saat ketika menolak memang tepat. Kalau aplikasinya sedang memegang data pelanggan sungguhan, atau percobaan bisa mengirim tagihan ke orang lain, jangan biarkan siapa pun mencoba di situ. Katakan alasannya, siapkan tempat uji yang aman, dan beri waktu yang jelas.',
          'Di luar keadaan itu, anggap setiap permintaan mencoba sebagai hadiah. Orang yang sibuk menyisihkan waktunya untuk melihat hasil kerjamu. Kalau ia pulang setelah menyentuh satu bagian yang nyata, kemungkinan besar ia akan mampir lagi, dan kamu akan makin jarang mencari alasan.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w07-03-kartu-diam-menutup-dua-kabar',
    title: 'Kartu yang Diam Menutup Dua Kabar Sekaligus',
    excerpt: 'Tiket yang lama tidak pindah menyembunyikan kemajuan sekaligus masalah. Inilah alasan ukuran tiket menentukan seberapa cepat kabar sampai ke orang lain.',
    tags: ['Manajemen Tugas', 'Transparansi'],
    lead: 'Dua orang melihat kartu yang sama di papan. Yang satu yakin pekerjaannya jauh berjalan, yang lain yakin tidak terjadi apa-apa. Keduanya punya alasan yang bagus.',
    sections: [
      { id: 'prinsip', title: 'Papan hanya berbicara saat kartu berpindah', body:
        p('Papan tugas adalah alat komunikasi yang sangat hemat kata. Ia tidak tahu kamu sudah membaca dokumen selama tiga jam atau menghapus dua ratus baris kode yang salah. Ia hanya mengirim kabar pada satu peristiwa: kartu berpindah kolom.',
          'Artinya, ukuran kartu menentukan seberapa sering papan bisa berbicara. Kartu yang selesai dalam sehari mengirim kabar setiap hari. Kartu yang selesai dalam sebulan mengirim kabar sekali, dan di antara kedua ujungnya ada sunyi yang bisa diartikan sesuka hati.',
          'Di dalam sunyi itu ada dua kabar yang sama-sama terkurung. Kabar baik: bagian-bagian yang sebenarnya sudah kamu bereskan. Kabar buruk: bagian yang ternyata lebih sulit dari dugaan.') +
        iceberg('Satu kartu yang diam dua minggu', 'Contoh dari aplikasi pemesanan travel antarkota. Tidak satu pun dari isi di bawah air ini terbaca dari papan.', 'Pemesanan kursi: Dikerjakan',
          'Denah kursi sudah tampil dengan benar', 'Dua orang masih bisa memesan kursi yang sama', 'Aturan anak di bawah tiga tahun belum dijawab siapa pun', 'Pembayaran belum disentuh') },
      { id: 'kenapa', title: 'Mengapa keduanya hilang bersamaan', body:
        p('Kemajuan dan masalah tersembunyi oleh sebab yang sama: tidak ada batas di dalam kartu. Tanpa batas, kamu tidak bisa menyatakan bagian ini beres dan bagian itu macet. Semuanya melebur menjadi satu kata, “lanjut”.',
          'Untuk yang mengerjakan, peleburan ini terasa menguntungkan. Bagian yang macet tertutup oleh bagian yang lancar. Kamu bisa jujur berkata ada kemajuan tanpa menyebut bahwa masalah kursi ganda sudah empat hari tidak terpecahkan.',
          'Kerugiannya baru muncul di belakang. Seorang rekan mungkin pernah menangani masalah kursi ganda di sistem lain dan bisa membantumu dalam setengah jam. Ia tidak pernah menawarkan diri karena tidak pernah tahu. Bantuan hanya datang untuk masalah yang terlihat.') },
      { id: 'domain', title: 'Prinsip yang sama di dapur yang direnovasi', body:
        p('Bayangkan kamu merenovasi dapur dan tukang hanya memberi satu kabar: “dapur sedang dikerjakan”. Minggu kedua kamu mulai resah. Kamu tidak tahu apakah harus membatalkan acara keluarga, dan tidak tahu harus bertanya apa.',
          'Sekarang bandingkan dengan tukang yang menyebut bagiannya: pipa sudah diuji dan tidak bocor, keramik terpasang separuh, meja menunggu batu yang belum dikirim toko. Kecepatan kerjanya mungkin sama persis. Bedanya, kamu bisa menelepon toko batu itu hari ini juga.') +
        vs('Kabar yang bisa ditindaklanjuti', 'Satu kartu', 'Beberapa bagian',
          ['“Dapur dikerjakan”', 'Pipa selesai diuji'],
          ['“Masih proses”', 'Keramik setengah terpasang'],
          ['“Mungkin minggu depan”', 'Meja menunggu batu dari toko']) },
      { id: 'tanya', title: 'Pertanyaan yang membuka isinya', body:
        p('Kalau kamu yang menunggu, hindari bertanya sudah berapa persen. Pertanyaan itu mengundang tebakan. Pertanyaan yang lebih baik meminta sesuatu yang bisa dilihat.') +
        ul('“Bagian mana yang sudah bisa dicoba?” membuka kemajuan.',
          '“Bagian mana yang paling lama kamu pikirkan minggu ini?” membuka masalah tanpa terdengar menuduh.',
          '“Kalau ada satu jawaban yang bisa kamu dapat hari ini, dari siapa?” membuka hal yang sedang ditunggu.') +
        p('Kalau kamu yang mengerjakan, jawab ketiganya sebelum ditanya. Dua menit menulis di komentar kartu sudah cukup untuk membuat papan berbicara di tengah kesunyian.') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti berlaku', body:
        p('Tidak setiap kartu diam perlu dicurigai. Kartu yang menunggu persetujuan hukum selama tiga minggu memang diam, dan memecahnya tidak akan mempercepat siapa pun. Yang dibutuhkan hanyalah kolom atau tanda “menunggu” beserta nama pihak yang ditunggu.',
          'Pekerjaan mencari tahu juga sering tidak menghasilkan perpindahan yang rapi. Seharian menyelidiki mengapa aplikasi lambat bisa berakhir dengan satu kalimat temuan. Kabar yang cocok untuk pekerjaan seperti itu adalah catatan tentang apa yang sudah dicoret dari daftar dugaan.',
          'Keterbukaan juga butuh suasana yang aman. Kalau setiap masalah yang terlihat langsung dibalas teguran, orang akan belajar membuat kartu yang gelap, sekecil apa pun ukurannya. Memecah kartu memberi tempat bagi kabar buruk untuk muncul lebih awal. Apakah kabar itu benar-benar muncul, tergantung pada cara tim menerimanya.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w07-04-delapan-puluh-lima-persen',
    title: 'Delapan Puluh Lima Persen dari Apa?',
    excerpt: 'Persentase kemajuan terdengar seperti hasil ukur, padahal sering hanya perasaan yang diberi angka. Ini cara menggantinya dengan hitungan yang bisa diperiksa.',
    tags: ['Estimasi', 'Komunikasi'],
    lead: 'Angka punya wibawa yang tidak dimiliki kata “lumayan”. Itulah sebabnya persentase kemajuan jarang dipertanyakan, bahkan oleh orang yang mengucapkannya.',
    sections: [
      { id: 'yakin', title: 'Mengapa persentase begitu meyakinkan', body:
        p('Kamu mengerjakan fitur penukaran tiket untuk aplikasi konser. Seseorang bertanya sampai mana, dan mulutmu mengeluarkan “sekitar delapan puluh lima persen”. Yang bertanya mengangguk puas. Kamu juga merasa sudah menjawab.',
          'Kebiasaan ini tumbuh karena beberapa alasan wajar. Angka pendek mudah disalin ke laporan. Bilah unduhan di ponsel membuat kita terbiasa percaya bahwa sesuatu yang berjalan pasti punya persentase. Dan angka tinggi menenangkan kedua pihak sekaligus.',
          'Tetapi bilah unduhan tahu berapa besar berkasnya sejak awal. Kamu tidak. Pembagi dalam persentasemu adalah seluruh pekerjaan yang ' + b('terbayang hari ini') + ', dan bayangan itu terus berubah.') },
      { id: 'pembagi', title: 'Angka yang benar dengan pembagi yang salah', body:
        p('Misalkan kamu membayangkan dua puluh pekerjaan kecil dan sudah menyelesaikan tujuh belas. Delapan puluh lima persen, hitungannya benar. Lalu kamu mulai menyambungkan pemindai kode di pintu masuk dan menemukan sepuluh pekerjaan baru: sinyal di stadion lemah, tiket bisa dipindai dua kali, petugas butuh mode gelap.',
          'Sekarang tujuh belas dari tiga puluh, kira-kira lima puluh tujuh persen. Kamu tidak bekerja lebih buruk daripada kemarin. Kamu hanya melihat lebih banyak. Namun hampir tidak ada orang yang berani melaporkan bahwa kemajuannya turun, jadi yang keluar dari mulut tetap angka delapan puluhan.') +
        range('Tiga jawaban untuk pekerjaan yang sama', 'Angka contoh. Semakin sedikit yang sudah dicoba, semakin lebar rentang jujurnya.', '%', 100,
          { name: 'Yang diucapkan', from: 85, to: 85, note: 'terdengar pasti' },
          { name: 'Yang jujur', from: 50, to: 85, note: 'tergantung temuan' },
          { name: 'Sudah bisa dipakai penonton', from: 0, to: 0, note: 'belum tersambung' }) },
      { id: 'ongkos', title: 'Ongkos yang ditanggung orang lain', body:
        p('Panitia konser yang mendengar delapan puluh lima persen akan menghitung sendiri. Kalau dua minggu menghasilkan delapan puluh lima, sisanya mestinya dua atau tiga hari. Ia lalu memesan petugas, mencetak panduan, dan memberi tahu sponsor.',
          'Hitungan itu masuk akal dan tetap keliru, karena sisa pekerjaan biasanya berisi bagian yang tidak rata: menyambungkan, menguji di alat sungguhan, membereskan kasus aneh. Hal yang mudah cenderung dikerjakan lebih dulu, sehingga lima belas persen terakhir bukan lima belas persen dari waktu.',
          'Ongkos kedua lebih halus. Setelah beberapa hari berada di “sembilan puluhan”, angkamu kehilangan arti. Ketika suatu hari kamu sungguh-sungguh hampir selesai, tidak ada yang percaya lagi.') },
      { id: 'ganti', title: 'Hitung yang bisa diperiksa orang lain', body:
        p('Gantinya sederhana: sebutkan bagian utuh yang sudah bisa dicoba, dari total bagian yang kamu ketahui sekarang. Kalimatnya jadi lebih rendah hati, dan jauh lebih sulit untuk salah paham.') +
        vs('Mengganti cara melapor', 'Terdengar maju', 'Bisa diperiksa',
          ['“Sudah 85 persen”', '“Dua dari enam bagian bisa dicoba”'],
          ['“Tinggal sedikit”', '“Pemindaian belum diuji tanpa sinyal”'],
          ['“Naik 5 persen”', '“Sejak kemarin, tiket bisa dicari lewat nama”'],
          ['“Hampir selesai”', '“Ada dua temuan baru, totalnya jadi delapan”']) +
        p('Perhatikan baris terakhir. Saat total bertambah, katakan totalnya bertambah. Dua dari enam yang berubah menjadi tiga dari delapan adalah laporan yang sehat, karena pendengar bisa melihat dua hal bergerak: yang selesai dan yang ditemukan.',
          'Agar hitungan ini tidak ikut menipu, sepakati arti “bisa dicoba”. Untuk penukaran tiket, artinya seseorang memindai kode sungguhan dan melihat hasilnya tersimpan. Layar dengan data palsu belum masuk hitungan.') },
      { id: 'benar', title: 'Kapan persentase layak dipercaya', body:
        p('Persentase bekerja dengan baik kalau isinya seragam dan jumlah totalnya diketahui. Memindahkan sepuluh ribu data pembeli dari sistem lama, misalnya. Kalau enam ribu sudah berpindah dan terperiksa, enam puluh persen adalah laporan yang tepat. Begitu pula menerjemahkan dua ratus kalimat atau memotret delapan puluh produk.',
          'Jadi sebelum menyebut angka, ajukan dua pertanyaan kepada dirimu sendiri. Apakah aku tahu totalnya? Apakah satu satuan kira-kira sama beratnya dengan satuan lain? Kalau kedua jawabannya ya, silakan pakai persen dengan tenang.',
          'Kalau ada yang tidak, sebut bagiannya. Dan bila atasanmu tetap meminta persentase untuk kolom di laporannya, berikan, lalu tempelkan hitungan bagian di sebelahnya. Dengan begitu, angka itu punya sesuatu untuk dipegang.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w07-05-membongkar-tiket-tertua',
    title: 'Membongkar Tiket Tertua di Papanmu',
    excerpt: 'Latihan dua puluh menit untuk menemukan tiket yang paling lama diam, menghitung janji di dalamnya, dan keluar dengan satu calon pekerjaan untuk besok pagi.',
    tags: ['Manajemen Tugas', 'Latihan'],
    lead: 'Siapkan papan tugas, selembar kertas, dan dua puluh menit tanpa gangguan. Kamu akan mengerjakan tiket paling tua, dan belum perlu menulis kode apa pun.',
    sections: [
      { id: 'cari', title: 'Langkah 1: temukan yang paling tua', body:
        p('Buka kolom Dikerjakan dan urutkan menurut waktu terakhir kartu berpindah kolom. Hati-hati, banyak alat menawarkan urutan “terakhir diperbarui”, dan sebuah komentar pendek sudah cukup membuat kartu tua terlihat segar. Kalau alatmu tidak punya pilihan itu, buka riwayat setiap kartu dan catat tanggal masuk kolomnya.',
          'Ambil satu yang paling lama. Hanya satu. Untuk contoh ini, kita pakai kartu di papan sebuah aplikasi apotek berjudul “Stok Obat”, sudah delapan belas hari di tempat yang sama.') },
      { id: 'janji', title: 'Langkah 2: tulis semua janjinya', body:
        p('Baca judul, deskripsi, komentar, dan lampiran. Setiap kali menemukan sesuatu yang akan bisa dilakukan seseorang, tulis satu baris. Jangan dirapikan dulu, dan jangan menilai penting atau tidaknya.',
          'Sertakan juga janji yang hanya ada di kepalamu atau di percakapan. Biasanya di situlah isi kartu bertambah tanpa jejak. Dari “Stok Obat”, daftarnya menjadi seperti ini:') +
        table(['Janji di dalam kartu', 'Siapa menunggu', 'Keadaan'],
          ['Melihat sisa stok satu obat', 'Petugas loket', 'Kode ada, belum tersambung'],
          ['Mencatat obat masuk', 'Petugas gudang', 'Baru tabelnya'],
          ['Stok berkurang saat obat dijual', 'Petugas loket', 'Belum'],
          ['Peringatan obat hampir kedaluwarsa', 'Apoteker', 'Belum'],
          ['Laporan stok bulanan', 'Pemilik', 'Belum'],
          ['Mencocokkan stok dengan isi rak', 'Petugas gudang', 'Muncul di komentar']) +
        p('Kolom kedua sering membuat orang kaget. Satu kartu ini ternyata ditunggu empat peran berbeda, dan mereka tidak menunggu hal yang sama.') },
      { id: 'hitung', title: 'Langkah 3: hitung dan bandingkan', body:
        p('Ada berapa baris? Patokan kasarnya, lebih dari tiga berarti beberapa tiket sedang memakai satu judul. Contoh kita punya enam.',
          'Lalu cocokkan dengan umur kartunya. Delapan belas hari untuk enam janji tidak menunjukkan orang yang lambat. Yang aneh hanya cara pencatatannya, karena papan melaporkan enam pekerjaan itu sebagai satu hal yang macet. Menyadari ini sering melegakan, terutama kalau kamu sudah mulai menyalahkan diri sendiri.',
          'Kalau barisnya cuma satu atau dua, masalahnya ada di tempat lain. Tanyakan apa yang ditunggu: jawaban, akses, keputusan, atau pengetahuan yang belum kamu punya. Tulis nama orangnya di kartu dan hentikan latihan ini di sini.') },
      { id: 'tandai', title: 'Langkah 4: tandai yang paling ditunggu', body:
        p('Lihat daftar itu dari kursi orang yang menunggu. Baris mana yang kalau besok jadi akan langsung dipakai? Jangan memilih yang paling menarik dikerjakan atau yang kodenya paling banyak.',
          'Kalau bisa, tanyakan langsung. Pesannya cukup pendek:') +
        quote('“Halo [nama], kartu Stok Obat ternyata berisi enam hal. Kalau besok hanya satu yang bisa dipakai, mana yang paling membantu loket: [pilihan A], [pilihan B], atau [pilihan C]?”') +
        p('Dalam contoh ini, petugas loket memilih melihat sisa stok satu obat, karena selama ini ia harus berjalan ke gudang setiap ada pembeli bertanya. Kebetulan kodenya sudah ada dan hanya perlu disambungkan.') },
      { id: 'susun', title: 'Langkah 5: susun ulang papannya', body:
        ol('Buat kartu baru untuk baris yang ditandai. Judulnya menyebut orang dan kemampuannya: “Petugas loket bisa melihat sisa stok satu obat”.',
          'Buat kartu untuk baris lain dan taruh di kolom menunggu. Cukup judulnya, rincian menyusul saat gilirannya tiba.',
          'Ubah kartu lama menjadi induk atau tutup dengan catatan ke mana isinya pindah. Jangan dihapus, sebab percakapannya masih berguna.',
          'Kabari orang yang mengikuti kartu lama supaya mereka tidak mengira pekerjaannya dibatalkan.') +
        p('Penutupan kartu lama sering terasa seperti curang. Tidak ada yang selesai, tetapi kartunya hilang dari kolom. Karena itu tulis alasannya dengan jelas di komentar terakhir.') },
      { id: 'cek', title: 'Periksa sebelum menutup latihan', body:
        checks('Kartu lama sudah terbongkar?',
          'Semua janji, termasuk yang dari percakapan, sudah tertulis',
          'Setiap janji punya orang yang menunggu',
          'Satu baris dipilih oleh atau bersama penggunanya',
          'Kartu barunya bisa dicoba tanpa menunggu baris lain',
          'Kartu lama punya catatan ke mana isinya dipindahkan',
          'Tidak lebih dari satu kartu baru yang langsung dikerjakan') +
        p('Butir terakhir penting. Membongkar kartu lalu memulai keenam barisnya sekaligus hanya mengubah satu kartu diam menjadi enam kartu diam. Ulangi latihan ini sebulan sekali, atau setiap kali ada judul yang mulai kamu hafal karena terlalu sering melihatnya.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w07-06-umur-tiket-tertua',
    title: 'Apa yang Diceritakan Umur Tiket Tertuamu?',
    excerpt: 'Hampir setiap papan punya satu tiket legendaris. Lima pertanyaan ini membantumu membaca alasan ia bertahan, lalu memilih satu tindakan yang masuk akal.',
    tags: ['Refleksi', 'Manajemen Tugas'],
    lead: 'Semua orang di tim tahu judulnya. Ada yang menjadikannya bahan bercanda. Tidak ada yang ingat persis kapan ia mulai dikerjakan.',
    sections: [
      { id: 'pilih', title: 'Pilih satu tiket sebelum membaca lanjut', body:
        p('Pikirkan tiket seperti itu di tempatmu. Boleh dari pekerjaan, tugas kuliah, atau proyek sampingan yang sudah lama tidak dibuka. Tulis judulnya, perkirakan umurnya, lalu periksa tanggal aslinya.',
          'Selisih antara perkiraan dan kenyataan sudah bercerita. Kalau kamu menebak dua minggu dan ternyata dua bulan, tiket itu sudah berubah menjadi perabot: ada di ruangan, tetapi tidak lagi dilihat.') },
      { id: 'tanya', title: 'Lima pertanyaan untuk tiket itu', body:
        ol(b('Siapa yang akan kecewa kalau tiket ini dihapus besok?') + ' Kalau kamu bisa menyebut orangnya, tiket ini masih hidup. Kalau yang muncul hanya “rasanya sayang”, mungkin ia sudah selesai masa berlakunya.',
          b('Kapan terakhir kali seseorang menanyakannya?') + ' Sering ditanya tetapi tetap diam menunjukkan ada penghalang. Tidak pernah ditanya menunjukkan kebutuhannya mungkin sudah pindah ke tempat lain.',
          b('Apa yang sebenarnya kamu hindari di dalamnya?') + ' Bisa bagian yang tidak kamu pahami, percakapan yang canggung, atau keputusan yang bukan wewenangmu.',
          b('Kalau harus menjelaskan arti selesai, berapa kalimat yang kamu butuhkan?') + ' Satu kalimat berarti jelas. Satu paragraf penuh kata “dan” berarti ada beberapa tiket di situ.',
          b('Apa yang berubah sejak tiket ini dibuat?') + ' Pengguna, aturan, dan alatnya mungkin sudah tidak sama.') +
        p('Jawab dengan tulisan tangan atau ketikan pendek. Menjawab di dalam kepala membuat kita cepat merasa sudah selesai berpikir.') },
      { id: 'baca', title: 'Membaca pola jawabanmu', body:
        p('Tidak ada nilai di sini. Yang dicari adalah pola, sebab setiap pola meminta tindakan yang berbeda.') +
        table(['Pola jawaban', 'Yang mungkin terjadi', 'Tindakan yang cocok'],
          ['Ada yang menunggu, artinya butuh satu paragraf', 'Terlalu banyak isi', 'Pecah, lalu pilih satu bagian'],
          ['Ada yang menunggu, tetapi ada yang kamu hindari', 'Kamu butuh bantuan', 'Minta satu jam dari orang yang tahu'],
          ['Sering ditanya, keputusannya di tangan lain', 'Terhambat', 'Kirim pilihan yang bisa dijawab ya atau tidak'],
          ['Tidak ada yang bertanya, keadaan sudah berubah', 'Sudah kehilangan alasan', 'Tutup dengan catatan']) +
        p('Baris terakhir paling jarang dipilih, padahal sah. Sebuah sekolah, misalnya, mungkin pernah meminta fitur kirim nilai lewat SMS. Dua tahun kemudian semua wali murid sudah memakai aplikasi pesan. Menyelesaikan tiket itu hari ini hanya menghasilkan fitur yang rapi dan sepi.') },
      { id: 'perasaan', title: 'Bagian yang tidak tertulis di papan', body:
        p('Tiket tua sering ditemani rasa bersalah, dan rasa bersalah membuat orang makin jarang membukanya. Coba ukur dengan jujur, seberapa kuat masing-masing hal ini menahanmu:') +
        dots('Contoh catatan seseorang tentang tiketnya', 'Hanya contoh cara mengisi. Titik terbanyak menunjukkan dari mana sebaiknya kamu mulai.',
          ['Malu soal lamanya', 4, 'Takut ditanya kenapa baru sekarang'],
          ['Bingung mulai lagi', 5, 'Sudah lupa isi kodenya sendiri'],
          ['Takut hasilnya salah', 2, 'Kebutuhannya sebenarnya cukup jelas'],
          ['Bosan', 1, 'Masih tertarik dengan topiknya']) +
        p('Kalau yang terbesar adalah bingung mulai lagi, kamu tidak butuh semangat tambahan. Kamu butuh satu jam untuk membaca ulang dan menulis keadaan terakhir. Kalau yang terbesar adalah malu, kabar jujur dua kalimat kepada orang yang menunggu biasanya lebih meringankan daripada lembur diam-diam.') },
      { id: 'langkah', title: 'Satu langkah sebelum besok sore', body:
        p('Pilih tepat satu dari empat tindakan di tabel tadi, lalu lakukan versi terkecilnya. Memecah boleh berarti menulis daftar isinya saja. Meminta bantuan boleh berarti mengirim satu pesan. Menutup boleh berarti bertanya dulu kepada pembuat tiketnya apakah ia keberatan.',
          'Setelah itu, beri catatan pada tiketnya: tanggal hari ini, apa yang kamu putuskan, dan apa kejadian berikutnya yang ditunggu. Kalau sebulan lagi kamu bertemu tiket yang sama tanpa perubahan, kamu tidak mulai dari nol. Kamu akan membaca alasanmu sendiri dan tahu bahwa kali ini perlu tindakan yang berbeda.',
          'Satu pertanyaan sisa untuk dibawa pulang: dari semua tiket yang pernah lama diam lalu akhirnya selesai, apa yang membuatnya bergerak? Jawabannya mungkin cara kerja yang paling cocok untukmu, dan kamu sudah pernah melakukannya.') },
    ],
  },
];
