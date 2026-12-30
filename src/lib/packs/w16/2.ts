import { p, ul, ol, b, c, quote, pre, table, vs, checks, story, chat, receipt, range, fig, row, node, arr, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w16-07-internetnya-saja-yang-jelek',
    title: '“Internetnya Saja yang Jelek” dan Beban yang Kamu Titipkan',
    excerpt: 'Sinyal lemah memang di luar kendalimu. Jumlah data yang harus melewatinya kamu yang menentukan, dan di sanalah perbaikan paling cepat bersembunyi.',
    tags: ['Performa', 'Jaringan'],
    lead: 'Daftar harga ikan tidak terbuka di dermaga. Pada menit yang sama, dari dermaga yang sama, sebuah pesan suara terkirim dengan mulus. Ada yang perlu dijelaskan di sini.',
    sections: [
      { id: 'mengangguk', title: 'Kalimat yang membuat semua orang mengangguk', body:
        p('Kamu merawat aplikasi harga harian untuk nelayan dan pengepul. Keluhan datang dari sebuah pelabuhan kecil: daftarnya tidak muncul. Di rapat seseorang berkata, “Internetnya saja yang jelek di sana.” Semua mengangguk, karena semua tahu sinyal di pelabuhan itu memang timbul tenggelam.',
          'Kalimat tersebut benar. Tim aplikasi tidak bisa memasang menara. Pembahasan lalu berpindah ke topik lain, dan keluhannya resmi menjadi urusan alam.',
          'Tetapi pesan suara dari dermaga sampai. Foto juga sampai, walau agak lama. Kalau jaringan yang sama sanggup membawa keduanya, pertanyaannya bergeser: apa yang diminta aplikasimu sampai jaringan itu menyerah?') },
      { id: 'timbang', title: 'Menimbang permintaan aplikasimu', body:
        p('Buka alat pemantau jaringan dan muat daftar harga sekali lagi. Misalkan yang terlihat begini: tiga puluh jenis ikan, masing-masing dengan foto asli dari kamera sebesar tiga megabita. Di layar, setiap foto tampil sebesar perangko. Nama dan harganya sendiri hanya belasan kilobita.') +
        receipt('Isi kiriman untuk satu daftar harga', 'Angka contoh. Hanya baris pertama yang dicari orang di dermaga.', 'sekitar 91 MB',
          ['Nama dan harga 30 ikan', '15 KB'],
          ['Foto ikan, 30 × 3 MB', '90 MB'],
          ['Huruf, gaya, dan skrip', '1 MB']) +
        p('Sekarang masukkan ke jaringan. Pada laju contoh satu megabit per detik, sembilan puluh megabita butuh sekitar dua belas menit. Lima belas kilobita butuh jauh di bawah satu detik, ditambah waktu bolak-balik ke server. Jaringan yang sama terasa rusak atau cukup baik, tergantung apa yang kamu titipkan.') },
      { id: 'urut', title: 'Beban kedua: urutan yang saling menunggu', body:
        p('Ukuran sering bekerja bersama masalah lain. Banyak layar baru digambar setelah semua permintaan selesai. Harga sudah tiba pada detik pertama, lalu duduk diam di memori sambil menunggu foto cumi-cumi.') +
        fig('Harga yang menunggu foto', 'Pindahkan “tampilkan” ke depan, dan harga terbaca berkali lipat lebih cepat.',
          row(node('Ambil harga', '15 KB'), arr(), node('Ambil 30 foto', '90 MB'), arr(), node('Tampilkan', 'baru sekarang', true)),
          row(node('Ambil harga', '15 KB'), arr(), node('Tampilkan', 'harga terbaca', true), arr(), node('Foto menyusul', 'versi kecil'))) +
        p('Ada pula beban yang nyaris tidak punya ukuran: jumlah perjalanan. Kalau aplikasi meminta daftar ikan, lalu meminta harga satu per satu, tiga puluh perjalanan pendek bisa lebih menyiksa daripada satu berkas sedang. Pada jaringan dengan jeda panjang, gabungkan permintaan yang selalu dibutuhkan bersama.') },
      { id: 'pisah', title: 'Pisahkan milik jaringan dan milikmu', body:
        p('Supaya kalimat “internetnya jelek” tidak menutup pembahasan, tulis dua kolom.') +
        table(['Di luar kendalimu', 'Masih di tanganmu'],
          ['Kekuatan sinyal di dermaga', 'Jumlah data yang diminta'],
          ['Jeda ke server', 'Banyaknya bolak-balik'],
          ['Sinyal putus mendadak', 'Percobaan ulang dan pesan yang jelas'],
          ['Paket data pemakai yang terbatas', 'Unduhan yang hanya terjadi bila perlu']) +
        p('Baris terakhir layak direnungkan. Sembilan puluh megabita setiap pagi memakan kuota orang yang menghitung pengeluarannya. Aplikasi yang akhirnya terbuka pun masih bisa merugikan.') +
        p('Isi tabel seperti ini bersama rekan yang memegang server dan rekan yang memegang tampilan. Kolom kanan biasanya melintasi batas pekerjaan mereka: foto kecil disiapkan di server, sedangkan urutan tampil diatur di aplikasi. Kalau dikerjakan sendiri-sendiri, masing-masing mudah mengira bagian yang berat ada di pihak lain.') },
      { id: 'perbaiki', title: 'Urutan perbaikan yang masuk akal', body:
        ol('Tampilkan harga begitu tiba. Ini sering bisa selesai dalam waktu singkat dan langsung terasa.',
          'Sediakan foto kecil di server. Foto selebar perangko cukup beberapa puluh kilobita, bahkan kurang.',
          'Muat foto hanya ketika barisnya hampir terlihat. Orang yang mencari harga tongkol tidak perlu mengunduh foto kepiting di ujung daftar.',
          'Simpan harga terakhir di perangkat, lengkap dengan jamnya. Harga pagi yang diberi tanda waktu lebih jujur daripada layar kosong.') +
        p('Berhenti setelah setiap langkah dan coba lagi dari tempat bersinyal buruk. Kalau dua langkah pertama sudah membuat pengepul bisa bekerja, sisanya boleh menunggu giliran.') },
      { id: 'saat-benar', title: 'Kalau memang murni jaringannya', body:
        p('Kadang setelah ditimbang, aplikasimu ternyata sudah ringan. Permintaannya sedikit, isinya kecil, dan tetap gagal karena dermaga itu benar-benar tanpa sinyal. Pada titik itu “internetnya jelek” menjadi kesimpulan yang sah, sebab kamu sampai ke sana lewat pemeriksaan.',
          'Kewajibanmu juga belum habis. Kamu masih bisa memberi tahu pemakai dengan jelas bahwa datanya belum bisa diperbarui, dan sejak kapan. Orang di dermaga sanggup berurusan dengan sinyal buruk. Mereka melakukannya setiap hari. Yang membuat mereka menyerah adalah lingkaran berputar yang tidak pernah berkata apa-apa.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w16-08-pesan-suara-yang-tetap-sampai',
    title: 'Rapat Sudah Bubar, tetapi Pesan Suaranya Mengganjal',
    excerpt: 'Semua sepakat jaringannya yang buruk. Lalu kamu sadar keluhannya sendiri dikirim lewat jaringan itu. Ini cara memakai sepuluh menit setelah rapat.',
    tags: ['Pemecahan masalah', 'Jaringan'],
    lead: 'Kursi-kursi sudah kosong dan tiketnya sudah diberi label “jaringan pengguna”. Kamu memutar keluhan itu sekali lagi, dan baru sekarang terasa ada yang ganjil.',
    sections: [
      { id: 'ganjil', title: 'Keluhan yang membantah penjelasannya', body:
        p('Pengirimnya petugas perpustakaan keliling. Mobilnya sedang parkir di sekolah pinggir bukit, dan halaman peminjaman tidak mau terbuka. Di rapat, penjelasannya cepat ditemukan: sekolah itu memang susah sinyal.') +
        chat('Yang masuk dari sekolah pinggir bukit', 'Setiap baris di sini berhasil melewati jaringan yang disebut tidak berfungsi.',
          { who: 'Petugas', text: '[pesan suara, 25 detik]' },
          { who: 'Petugas', text: '[foto antrean anak-anak]' },
          { who: 'Petugas', text: 'Halaman pinjamnya masih putih, Kak.' }) +
        p('Tiga kiriman itu berangkat dari tempat yang sama, hampir pada waktu yang sama. Kalau penjelasan rapat tadi lengkap, seharusnya tidak satu pun sampai kepadamu.') },
      { id: 'terjadi', title: 'Apa yang terjadi di ruang rapat', body:
        p('Tidak ada yang berbohong atau malas. Penjelasan “jaringan” punya tiga sifat yang membuatnya mudah diterima. Ia masuk akal, ia pernah benar sebelumnya, dan ia tidak menunjuk siapa pun di ruangan. Rapat pun bisa selesai tepat waktu.',
          'Yang luput adalah satu pertanyaan pembanding: apa lagi yang seharusnya gagal kalau penjelasan ini benar? Dugaan yang baik punya akibat yang bisa diperiksa. Kalau jaringannya mati, pesan suara ikut mati. Pesan suaranya hidup, jadi dugaan itu setidaknya kurang satu bagian.') +
        p('Coba perhatikan pula siapa yang tidak ada di ruangan. Petugas perpustakaan keliling tidak ikut rapat, sehingga tidak ada yang bisa berkata, “Tapi tadi saya baru kirim foto dari sana.” Satu kalimat dari orang lapangan bisa membatalkan kesimpulan yang disepakati lima orang di kantor.') },
      { id: 'adil', title: 'Bersikap adil pada pembandingnya', body:
        p('Sebelum terlalu bersemangat, ingat bahwa aplikasi pesan memang dirancang untuk keadaan sulit. Suaranya dimampatkan, fotonya dikecilkan sebelum dikirim, dan kiriman yang gagal dicoba lagi diam-diam di belakang layar. Pesan yang kamu terima bisa saja menunggu beberapa menit sebelum benar-benar berangkat.',
          'Jadi sampainya pesan tidak membuktikan bahwa jaringannya baik. Ia membuktikan bahwa ' + b('ada cara membawa informasi berguna lewat jaringan seburuk itu') + '. Aplikasimu belum memakai cara tersebut, dan itulah celah yang bisa dikerjakan.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah rapat', body:
        story('Dari ganjalan ke angka', 'Waktunya contoh. Tujuannya satu temuan yang bisa ditunjukkan.',
          { at: 'Menit 0–2', title: 'Tulis ganjalannya', text: '“Foto terkirim, halaman pinjam tidak.” Satu kalimat, tempel di tiket.' },
          { at: 'Menit 2–4', title: 'Buka pemantau', text: 'Muat halaman pinjam dengan simpanan peramban dimatikan. Lihat total ukuran.' },
          { at: 'Menit 4–6', title: 'Bandingkan', text: 'Cek ukuran foto dan pesan suara yang kamu terima. Berapa kali lipat bedanya?', tag: 'pembanding' },
          { at: 'Menit 6–9', title: 'Cari yang terberat', text: 'Ternyata aplikasi menunggu seluruh sampul buku selesai diunduh sebelum menampilkan formulir.' },
          { at: 'Menit 10', title: 'Kabari tim', text: 'Kirim angkanya beserta tangkapan layar.', mood: 'up' }) +
        p('Kalau pada menit keempat totalnya ternyata kecil, itu juga berguna. Kamu bisa beralih memeriksa jumlah permintaan, batas waktu, atau galat di server, tanpa harus menebak dari nol.') +
        p('Jaga agar sepuluh menit ini tidak melebar menjadi perbaikan. Dorongan untuk langsung mengecilkan sampul buku akan kuat, karena kamu sudah melihat pelakunya. Tetapi kamu belum tahu kenapa sampul itu dimuat di sana. Barangkali petugas memakainya untuk mencocokkan buku di tangan anak. Kumpulkan angkanya dulu, tanyakan kegunaannya, baru sentuh kodenya.') },
      { id: 'membuka', title: 'Membuka lagi pembahasan yang sudah ditutup', body:
        p('Bagian tersulit sering kali sosial. Label sudah dipasang, orang sudah pindah topik, dan kamu tidak ingin tampak mengoreksi rapat. Datanglah dengan pengamatan dan beri ruang bagi penjelasan lama untuk tetap separuh benar.') +
        quote('“Soal perpustakaan keliling, sinyalnya memang lemah. Tapi fotonya sampai ke kita, ukurannya sekitar 200 KB. Halaman pinjam kita minta 18 MB sebelum menampilkan formulir. Aku mau coba dahulukan formulirnya, boleh pakai setengah hari?”') +
        p('Angka di kutipan itu contoh. Susunannya yang bekerja: akui yang benar, tunjukkan pembandingnya, sebutkan satu tindakan dan harganya. Tidak ada kalimat yang memaksa siapa pun mengaku keliru.') +
        p('Pilih tempat bicara yang sesuai. Kalau temuannya menyangkut kode seseorang, kabari orang itu lebih dulu sebelum menulis di grup. Ia mungkin punya alasan yang belum kamu ketahui, dan ia lebih mudah membantu ketika tidak sedang ditonton banyak orang.') },
      { id: 'kapan-berhenti', title: 'Kapan membiarkan labelnya', body:
        p('Ganjalan tidak selalu berujung temuan. Kalau keluhan hanya datang sekali saat satu kota mengalami gangguan operator, halamanmu ringan, dan setelah itu tidak terulang, biarkan tiketnya beristirahat.',
          'Balas saja petugasnya dengan kabar yang jujur dan cara sementara yang bisa dipakai, misalnya mencatat peminjaman di kertas dulu, lalu memasukkannya saat sinyal membaik. Sepuluh menitmu tetap tidak sia-sia, karena label “jaringan” sekarang punya alasan yang tertulis di bawahnya.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w16-09-jawaban-benar-yang-menghentikan',
    title: 'Jawaban Benar yang Datang Terlalu Cepat',
    excerpt: 'Penyebab di luar kendali sering nyata, dan justru karena itu berbahaya. Pelajari cara melanjutkan pencarian setelah menemukan penjelasan yang benar.',
    tags: ['Pemecahan masalah', 'Cara berpikir'],
    lead: 'Jawaban yang salah biasanya ketahuan. Jawaban yang benar tetapi belum lengkap bisa duduk nyaman di tiketmu selama bertahun-tahun.',
    sections: [
      { id: 'titik', title: 'Titik yang dipasang terlalu awal', body:
        p('Saat mencari penyebab, kita berharap menemukan sesuatu yang benar. Begitu ketemu, rasa lega datang dan pencarian berhenti. Masalahnya, satu kejadian hampir selalu punya beberapa syarat yang harus terpenuhi bersamaan.',
          'Ambil contoh aplikasi bank yang gagal mengirim kode masuk kepada nasabah di luar negeri. “Operator di sana lambat” bisa benar. Kode yang kedaluwarsa dalam enam puluh detik juga benar. Kegagalannya lahir dari pertemuan keduanya. Operator tidak bisa kamu ubah, sedangkan masa berlaku kode bisa kamu bahas dengan tim keamanan besok pagi.',
          'Prinsipnya: ' + b('penyebab di luar kendalimu menjelaskan sebagian kejadian, dan sisa penjelasannya masih perlu dicari.')) },
      { id: 'kenapa', title: 'Kenapa kita berhenti di sana', body:
        p('Penyebab dari luar memberi dua hadiah sekaligus. Ia menjelaskan kejadian, dan ia membebaskan kita dari pekerjaan. Penyebab dari dalam hanya memberi hadiah pertama, lalu menambahkan tugas.',
          'Karena itu standar pembuktiannya sering tidak sama. Dugaan bahwa kode kita bermasalah harus dibuktikan dengan catatan dan pengulangan. Dugaan bahwa operator bermasalah cukup diterima dengan anggukan. Kesadaran akan ketimpangan ini sudah separuh obatnya.') +
        vs('Dua dugaan, dua perlakuan', 'Yang biasa terjadi', 'Yang lebih adil',
          ['“Operatornya lambat” langsung diterima', 'Diminta satu bukti'],
          ['“Kode kita salah” diuji berhari-hari', 'Diuji dengan bukti yang setara'],
          ['Tiket ditutup setelah ada penyebab', 'Ditutup setelah ada tindakan']) +
        p('Kata yang dipakai ikut berperan. “Dari pihak luar” terdengar seperti akhir perkara, padahal kalimat itu hanya menyebut lokasi. Coba ganti dengan “dari pihak luar, dan akan terjadi lagi”. Tambahan pendek itu mengubah suasana, karena sesuatu yang pasti berulang terasa perlu dipersiapkan.') },
      { id: 'tanya', title: 'Satu pertanyaan sambungan', body:
        p('Setiap kali menemukan penyebab di luar kendali, tambahkan: “Mengingat itu akan terus terjadi, bagian mana yang masih di tanganku?” Pertanyaan ini sengaja menerima penyebabnya sebagai keadaan tetap. Kamu tidak perlu berdebat siapa yang salah.') +
        table(['Penyebab dari luar', 'Yang masih di tanganmu'],
          ['Kode dari operator terlambat', 'Masa berlaku, pilihan cara verifikasi lain'],
          ['Layanan pembayaran sering mati', 'Pesan yang jelas, pemeriksaan status susulan'],
          ['Pengguna salah ketik nomor', 'Format masukan, halaman konfirmasi'],
          ['HP pengguna sudah tua', 'Berat halaman, versi yang didukung']) +
        p('Isian kolom kanan jarang menyelesaikan semuanya. Ia mengurangi berapa kali penyebab luar itu berubah menjadi kerugian bagi orang yang memakai aplikasimu.') +
        p('Waktu bertanya juga penting. Ajukan setelah penyebab luarnya diakui bersama. Kalau kamu melemparkannya terlalu cepat, orang mendengarnya sebagai tuduhan bahwa mereka mencari alasan, dan pembahasan kembali ke soal siapa yang salah.') },
      { id: 'payung', title: 'Hujan, warung tenda, dan terpal', body:
        p('Penjual nasi goreng tenda tahu bahwa hujan mengurangi pembeli. Itu penjelasan yang benar untuk malam yang sepi, dan ia tidak bisa mengatur cuaca.',
          'Penjual yang berhenti di situ hanya bisa menunggu musim berganti. Penjual lain memperhatikan bahwa pembeli sebenarnya masih lewat, tetapi tidak mau turun karena kursinya basah. Ia menambah terpal samping dan menerima pesanan yang diambil dari dalam mobil. Hujannya tetap sama deras.',
          'Perbedaan keduanya terletak pada satu langkah kecil. Setelah menemukan hujan, yang kedua masih melihat ke arah pembeli.') },
      { id: 'retak', title: 'Saat prinsip ini mulai merugikan', body:
        p('Kalau dipakai tanpa batas, pertanyaan “apa yang masih di tanganku” bisa membuatmu memikul semua hal. Ada tiga pagar yang membantu:') +
        ul(b('Harga.') + ' Menyiapkan jalur cadangan untuk gangguan yang terjadi setahun sekali selama lima menit mungkin lebih mahal daripada gangguannya.',
          b('Wewenang.') + ' Masa berlaku kode masuk menyangkut keamanan. Kamu boleh mengusulkan, tetapi jangan mengubahnya sendirian.',
          b('Tanggung jawab.') + ' Kalau pihak lain melanggar kesepakatan layanan, laporkan. Mengakali diam-diam membuat masalahnya tidak pernah terlihat oleh orang yang harus memperbaikinya.') +
        p('Kesimpulan “tidak ada yang layak kita lakukan” tetap sah. Bedanya, sekarang ia hasil pertimbangan. Tulis alasannya agar orang berikutnya tidak perlu mengulang dari awal.') },
      { id: 'pakai', title: 'Mencobanya di tiket lama', body:
        p('Cari tiket yang ditutup dengan alasan “dari pihak luar”, “perangkat pengguna”, atau “jaringan”. Ambil satu yang keluhannya pernah berulang. Tulis penyebab luarnya di baris pertama, lalu paksa dirimu menulis tiga hal yang masih di tanganmu di bawahnya.',
          'Hal pertama biasanya mudah dan sudah pernah dipikirkan orang. Yang kedua mulai membutuhkan usaha. Yang ketiga sering menarik, karena muncul setelah jawaban siap pakaimu habis. Kalau salah satunya bisa dikerjakan dalam sehari, buka kembali tiketnya dengan judul baru yang menyebut tindakan.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w16-10-gambar-kecil-unduhan-kecil',
    title: 'Mitos: Gambarnya Kecil di Layar, Jadi Unduhannya Ringan',
    excerpt: 'Foto selebar jempol bisa berasal dari berkas beberapa megabita. Pahami beda ukuran tampil dan ukuran berkas, lalu sediakan versi yang memang pas.',
    tags: ['Performa', 'Gambar'],
    lead: 'Kue lapis itu tampil sebesar prangko di katalog. Untuk menampilkannya, HP pembeli baru saja mengunduh foto yang cukup besar untuk dicetak menjadi poster dinding.',
    sections: [
      { id: 'terasa', title: 'Mata menilai dari yang terlihat', body:
        p('Di dunia benda, yang kecil memang ringan. Prangko lebih ringan daripada poster. Wajar kalau gambar mungil di layar terasa hemat, apalagi kamu sendiri yang menulis ukurannya di kode.',
          'Alat yang kita pakai ikut menguatkan kesan itu. Begitu lebarnya diatur 96 piksel, foto langsung menyusut rapi di layar. Tidak ada peringatan bahwa berkas aslinya tetap datang utuh, lalu dikecilkan oleh HP penerima setelah sampai.') +
        p('Toko kue juga jarang melihat akibatnya. Pemiliknya memeriksa katalog dari rumah, dengan Wi-Fi, setelah semua foto tersimpan di HP-nya dari kunjungan sebelumnya. Baginya, foto-foto itu memang muncul seketika.') },
      { id: 'dua-ukuran', title: 'Tiga ukuran yang sering tertukar', body:
        p('Bayangkan toko kue rumahan yang mengunggah foto langsung dari kamera. Satu foto punya tiga ukuran, dan masing-masing membebani hal yang berbeda.') +
        table(['Ukuran', 'Contoh', 'Yang dibebani'],
          ['Tampil di layar', '96 × 96 piksel tata letak', 'Ruang di halaman'],
          ['Berkas', '3 MB', 'Jaringan dan kuota'],
          ['Setelah dibuka', '4000 × 3000 × 4 bita, sekitar 48 MB', 'Memori HP']) +
        p('Baris ketiga paling jarang diduga. Berkas foto dimampatkan, tetapi untuk digambar ia harus dibuka menjadi deretan piksel, umumnya empat bita per piksel. Sebagian peramban dan pustaka gambar cukup pintar untuk membukanya dalam ukuran lebih kecil. Kamu tidak bisa selalu mengandalkannya, dan unduhannya tetap sudah terjadi.') +
        range('Berat satu foto kue', 'Angka contoh. Berat sebenarnya tergantung isi foto, format, dan mutu.', 'KB', 3000,
          { name: 'Asli dari kamera', from: 2000, to: 3000, note: '4000 piksel' },
          { name: 'Untuk layar penuh', from: 150, to: 350, note: '1200 piksel' },
          { name: 'Untuk katalog', from: 10, to: 30, note: '288 piksel' }) },
      { id: 'biaya', title: 'Biayanya berlipat di daftar', body:
        p('Satu foto berat masih bisa dimaafkan. Katalog menampilkan empat puluh. Dengan angka contoh tadi, pembeli mengunduh lebih dari seratus megabita hanya untuk memilih kue ulang tahun.',
          'Yang membayar adalah pembeli dengan kuota paling tipis dan HP paling sederhana. Guliran tersendat, aplikasi lain tertutup karena memori penuh, dan sebagian orang pergi sebelum kue pertama terlihat. Tokonya hanya melihat angka kunjungan yang tidak menjadi pesanan, tanpa tahu sebabnya.') },
      { id: 'ganti', title: 'Yang sebaiknya kamu lakukan', body:
        p('Pegang keyakinan pengganti ini: ' + b('ukuran unduhan ditentukan oleh berkas yang diminta, dan kamu yang memilih berkasnya.') + ' Buat beberapa versi saat foto diunggah, lalu minta versi yang sesuai.') +
        ol('Saat penjual mengunggah, simpan aslinya dan buat dua turunan, misalnya lebar 288 dan 1200 piksel.',
          'Di katalog, minta yang 288. Kenapa tiga kali 96? Layar HP yang rapat memakai sampai tiga piksel fisik untuk setiap piksel tata letak, dan versi ini tetap terlihat tajam.',
          'Di halaman detail, minta yang 1200. Unduh yang asli hanya bila orang memperbesar.',
          'Tunda foto yang belum terlihat, dan siapkan ruangnya supaya halaman tidak melompat.') +
        p('Di web, peramban bisa memilih sendiri kalau kamu menyebutkan pilihannya:') +
        pre('<img src="lapis-288.webp"\n  srcset="lapis-288.webp 288w,\n          lapis-1200.webp 1200w"\n  sizes="96px" width="96" height="96"\n  loading="lazy" alt="Kue lapis legit">') +
        p('Bagian ' + c('sizes') + ' memberi tahu ukuran tampilnya. Tanpa itu, dengan penanda ' + c('w') + ', peramban menganggap gambar selebar layar dan bisa memilih versi yang terlalu besar.') },
      { id: 'kapan-benar', title: 'Kapan yang kecil memang ringan', body:
        p('Kalau server atau layanan gambarmu sudah menyesuaikan ukuran secara otomatis, gambar kecil di layar bisa benar-benar berasal dari berkas kecil. Ikon vektor juga umumnya ringan pada ukuran tampil berapa pun, meski ilustrasi vektor yang sangat rumit tetap bisa berat.',
          'Ada juga saat ketika berkas besar disengaja. Galeri fotografer atau hasil rontgen membutuhkan detail. Di sana, tampilkan versi kecil dulu dan minta persetujuan lewat ketukan sebelum mengambil yang utuh.') },
      { id: 'cek', title: 'Memeriksanya dalam satu menit', body:
        p('Buka katalogmu di peramban, klik kanan pada satu gambar, lalu pilih inspeksi. Bandingkan ukuran tampil dengan ukuran aslinya yang disebut di alat pengembang. Kalau aslinya lebih dari tiga atau empat kali lebar tampil, kamu menemukan bobot yang bisa dibuang tanpa seorang pun melihat bedanya.',
          'Kerjakan mulai dari gambar yang paling sering muncul di daftar. Satu perbaikan di sana berlaku empat puluh kali pada setiap kunjungan.') +
        p('Lakukan juga dari sisi pengunggah. Coba unggah satu foto langsung dari kamera HP, lalu lihat berkas apa yang disajikan di katalog. Kalau berkasnya sama persis dengan yang diunggah, perbaikan di satu titik itu akan menolong semua foto yang datang sesudahnya. Foto lama perlu diolah ulang sekali, dan pekerjaan itu bisa berjalan bertahap pada malam hari tanpa mengganggu pembeli.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w16-11-timbang-satu-halaman',
    title: 'Timbang Satu Halaman, Buang Satu Beban',
    excerpt: 'Dengan alat pengembang di peramban, kamu bisa menemukan unduhan terberat dalam beberapa menit. Ini langkahnya, dikerjakan pada halaman jadwal dokter.',
    tags: ['Performa', 'Alat pengembang'],
    lead: 'Halaman jadwal dokter hanya berisi nama, hari, dan jam. Kalau diketik di kertas, muat setengah lembar. Mari lihat berapa berat versi digitalnya.',
    sections: [
      { id: 'atur', title: 'Atur timbangannya dulu', body:
        p('Timbangan yang belum dinolkan memberi angka menyesatkan. Lakukan ini sebelum memuat halaman:') +
        ol('Buka jendela privat supaya ekstensi dan data masukmu tidak ikut campur. Kalau halamannya butuh masuk, pakai akun uji.',
          'Buka alat pengembang, lalu tab ' + b('Network') + '.',
          'Centang ' + b('Disable cache') + ' agar semua berkas diunduh ulang, seperti pada kunjungan pertama.',
          'Biarkan alatnya terbuka, lalu muat ulang halaman.') +
        p('Untuk aplikasi HP, fungsinya sama dengan nama berbeda. Android Studio punya pemantau jaringan, Flutter dan alat lain juga menyediakan panel serupa. Cari daftar permintaan beserta ukuran dan waktunya.') +
        p('Pilih juga keadaan jaringannya. Menu pembatas laju di panel yang sama menyediakan beberapa pilihan lambat. Untuk urusan berat halaman, laju tidak mengubah angkanya. Namun ia membantumu merasakan urutan: apa yang muncul dulu, apa yang menunggu, dan berapa lama layar kosong dibiarkan tanpa penjelasan.') },
      { id: 'baca', title: 'Baca angka yang tepat', body:
        p('Di bagian bawah panel biasanya ada dua angka: jumlah yang dikirim lewat jaringan dan jumlah setelah dibuka. Yang pertama lebih kecil karena berkas teks dimampatkan dalam perjalanan. Untuk urusan sinyal dan kuota, pakai angka yang dikirim. Angka kedua berguna ketika kamu membahas kerja HP setelah berkas sampai.',
          'Klik judul kolom ukuran untuk mengurutkan dari yang terbesar. Misalkan halaman jadwal dokter menghasilkan ini:') +
        table(['Permintaan', 'Dikirim', 'Perlu untuk melihat jadwal?'],
          ['Foto gedung klinik', '4,2 MB', 'Tidak'],
          ['Skrip peta lokasi', '900 KB', 'Tidak, kecuali peta dibuka'],
          ['Empat berkas huruf', '480 KB', 'Bisa ditunda'],
          ['Skrip utama', '320 KB', 'Ya'],
          ['Data jadwal', '6 KB', 'Ya, ini tujuannya']) +
        p('Angkanya contoh, tetapi bentuknya umum: isi yang dicari orang sering menjadi yang paling ringan.') },
      { id: 'putuskan', title: 'Tiga teratas, tiga pilihan', body:
        p('Batasi diri pada tiga baris terberat. Untuk setiap baris, tanyakan apakah pasien membutuhkannya untuk mulai membaca jadwal, lalu pilih satu tindakan.') +
        ul(b('Kecilkan') + ' bila isinya perlu tetapi terlalu besar. Foto gedung bisa turun dari 4,2 MB menjadi sekitar 150 KB dengan ukuran dan mutu yang sesuai.',
          b('Tunda') + ' bila hanya sebagian orang membutuhkannya. Skrip peta boleh diunduh setelah tombol “Lihat lokasi” ditekan.',
          b('Hapus') + ' bila tidak ada yang bisa menyebut kegunaannya. Dari empat berkas huruf, mungkin dua ketebalan tidak pernah dipakai di mana pun.') +
        p('Tanya dulu sebelum menghapus. Foto gedung barangkali diminta karena pasien baru sering salah masuk ke bangunan sebelah. Dalam kasus itu, kecilkan dan pindahkan ke halaman lokasi.') },
      { id: 'satu', title: 'Ubah satu, lalu timbang ulang', body:
        p('Godaan terbesar adalah memperbaiki semuanya sekaligus. Tahan. Satu perubahan memudahkanmu melihat akibatnya dan memudahkan orang lain memeriksa kodenya.') +
        vs('Setelah foto gedung dikecilkan', 'Sebelum', 'Sesudah',
          ['Total dikirim 5,9 MB', 'Total dikirim 1,9 MB'],
          ['Jadwal terbaca di detik 14', 'Jadwal terbaca di detik 5'],
          ['Foto terberat nomor 1', 'Kini skrip peta nomor 1']) +
        p('Waktu pada contoh diukur dengan pengaturan jaringan lambat yang sama di alat pengembang. Pakai pengaturan yang sama untuk kedua pengukuran, dan ulangi beberapa kali. Baris terakhir memberi tahu pekerjaan berikutnya kalau kamu ingin melanjutkan.') },
      { id: 'catat', title: 'Lembar yang bisa disalin', body:
        p('Simpan hasilnya di deskripsi perubahan kode, supaya orang yang meninjau melihat alasan dan akibatnya sekaligus:') +
        quote('Halaman: [nama halaman]. Keadaan: [peramban, jaringan, tanpa simpanan]. Sebelum: [total dikirim], [detik sampai informasi utama]. Tindakan: [kecilkan/tunda/hapus] [nama berkas]. Sesudah: [total], [detik]. Yang dikorbankan: [misalnya foto sedikit kurang tajam].') +
        checks('Sebelum menyebutnya selesai',
          'Simpanan peramban dimatikan pada kedua pengukuran',
          'Angka yang dicatat adalah ukuran yang dikirim',
          'Informasi utama halaman sudah ditentukan',
          'Hanya satu beban yang diubah',
          'Tampilan diperiksa di layar HP dan layar lebar',
          'Hasil sebelum dan sesudah ditulis di satu tempat') },
      { id: 'batas', title: 'Saat timbangan tidak menemukan apa-apa', body:
        p('Halaman ringan juga bisa lambat. Kalau totalnya kecil tetapi menunggu tetap lama, lihat kolom waktu. Data jadwal seberat 6 KB yang baru dijawab setelah delapan detik menunjuk ke server atau basis data. Puluhan permintaan kecil yang berbaris menunjuk ke urutan pengambilan. Skrip yang ringan di jaringan pun bisa berat saat dijalankan HP.',
          'Menimbang adalah pemeriksaan pertama karena murah dan jelas hasilnya. Ulangi setiap kali halaman ramai mendapat gambar, pustaka, atau alat pelacak baru. Bobot jarang datang sekaligus. Ia bertambah sedikit demi sedikit, dan setiap tambahan punya alasan yang terdengar bagus.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w16-12-kambing-hitam-favorit',
    title: 'Siapa Kambing Hitam Favorit di Timmu?',
    excerpt: 'Internet, HP tua, peramban lama, pengguna tidak sabar. Periksa siapa yang paling sering disalahkan saat aplikasi lambat, dan apa yang tertutup olehnya.',
    tags: ['Budaya tim', 'Refleksi'],
    lead: 'Setiap tim punya satu penjelasan yang selalu siap di ujung lidah. Kalau kamu bisa menebaknya sebelum rapat dimulai, tulisan ini ditujukan untuk timmu.',
    sections: [
      { id: 'kenali', title: 'Mendengar kalimat yang berulang', body:
        p('Kambing hitam jarang muncul sebagai tuduhan. Ia terdengar seperti pengetahuan umum: “Biasa, HP-nya jadul.” “Itu pasti Safari.” “Penggunanya saja yang kurang sabar.” Kalimatnya pendek, nadanya santai, dan tidak ada yang meminta bukti.',
          'Coba ingat tiga keluhan lambat terakhir yang sampai ke timmu. Tulis penjelasan pertama yang diucapkan orang untuk masing-masing, termasuk kalau orang itu kamu. Kalau dua dari tiga memakai penjelasan yang sama, kamu sudah menemukan favoritnya.') +
        cycle('Bagaimana satu penjelasan menjadi kebiasaan', 'Setiap putaran membuatnya terdengar makin benar, tanpa bukti baru.', 'Favorit',
          ['Keluhan datang', 'Halaman terasa lambat.'],
          ['Penjelasan siap', '“Pasti jaringannya.”'],
          ['Tiket ditutup', 'Tidak ada yang mengukur.'],
          ['Terasa terbukti', '“Dulu juga begitu.”']) },
      { id: 'kapan', title: 'Kapan terakhir kali ia terbukti bersalah?', body:
        p('Sebuah kambing hitam biasanya punya catatan lama. Mungkin dulu peramban tertentu memang menyebabkan masalah besar, dan seluruh tim lembur karenanya. Luka itu wajar diingat.',
          'Tanyakan buktinya. Kalau kamu bisa menunjuk tiket, pengukuran, atau percobaan yang cukup baru, penjelasan itu pengalaman yang berguna. Kalau yang kamu punya hanya cerita dari orang yang sudah pindah, ia tradisi lisan. Kalau buktinya ada tetapi berasal dari versi yang sudah lama diganti, perlakukan sebagai dugaan yang perlu diuji ulang.') },
      { id: 'untung', title: 'Siapa yang terlindungi oleh penjelasan itu?', body:
        p('Pertanyaan ini agak tidak nyaman, jadi jawab untuk dirimu sendiri dulu. Misalkan aplikasi pemesanan tiket bus melambat setiap Jumat sore. Penjelasan yang beredar: “Semua orang pesan bersamaan, ya pasti lambat.”') +
        table(['Kalau jawabanmu…', 'Kemungkinan artinya'],
          ['Tidak ada yang terlindungi', 'Mungkin memang belum sempat diperiksa'],
          ['Tim kami', 'Memeriksa berarti mengaku punya utang pekerjaan'],
          ['Satu orang', 'Ada bagian kode yang sungkan dibicarakan'],
          ['Aku', 'Kamu sudah punya dugaan tentang penyebab aslinya']) +
        p('Jawaban terakhir paling berguna. Sering kali orang yang paling cepat menyebut jaringan adalah orang yang samar-samar ingat pernah menulis kueri tanpa batas jumlah. Rasa tidak enak itu petunjuk, dan kamu boleh menindaklanjutinya tanpa mengumumkan apa pun.') +
        p('Jangan mengajukan pertanyaan ini di depan umum sebagai pembuka. Terdengar seperti interogasi, dan orang akan membela diri. Pakai dulu untuk membaca reaksimu sendiri ketika seseorang menyebut modul yang kamu tulis.') },
      { id: 'periksa', title: 'Pernahkah pemeriksaan membalik dugaanmu?', body:
        p('Ingat satu kejadian ketika kamu yakin penyebabnya di luar, lalu menemukan sebagiannya di kodemu sendiri. Tulis apa yang membuatmu memeriksa lebih jauh. Apakah ada orang yang bertanya, angka yang janggal, atau sekadar waktu luang?',
          'Kalau pemicunya selalu waktu luang, pemeriksaan di timmu bergantung pada kebetulan. Kalau pemicunya seseorang yang suka bertanya, jaga orang itu baik-baik. Kalau kamu tidak ingat satu pun kejadian, ada dua kemungkinan: dugaanmu selama ini selalu tepat, atau tidak pernah diuji. Kamu mungkin sudah tahu mana yang lebih masuk akal.') },
      { id: 'pengguna', title: 'Bagaimana kamu menyebut penggunanya?', body:
        p('Perhatikan juga kambing hitam yang berwujud manusia. “Tidak sabar”, “gaptek”, “malas baca”. Sebutan ini lebih merusak daripada menyalahkan peramban, karena ia mengubah cara kamu mendengar laporan berikutnya.',
          'Coba terjemahkan setiap sebutan menjadi keadaan. “Tidak sabar” menjadi “menekan tombol lima kali karena tidak ada tanda bahwa pesanannya diproses”. “Gaptek” menjadi “tidak menemukan menu yang tersembunyi di balik ikon”. Setelah diterjemahkan, hampir semuanya berubah menjadi pekerjaan yang bisa dikerjakan. Kalau ada sebutan yang tidak bisa kamu terjemahkan, mungkin kamu belum tahu apa yang sebenarnya terjadi.') +
        p('Dengarkan sebutan itu selama beberapa hari, termasuk yang diucapkan sambil bercanda. Lelucon tentang pengguna sering menandai bagian aplikasi yang diam-diam sudah kalian anggap tidak perlu diperbaiki.') },
      { id: 'langkah', title: 'Beri kambing hitammu pengadilan yang layak', body:
        p('Langkah berikutnya cukup satu. Pilih penjelasan favorit timmu dan satu keluhan yang sedang terbuka. Sebelum menerima penjelasan itu, minta satu bukti yang bisa didapat dalam lima belas menit: ukuran halaman, waktu jawab server, atau percobaan di perangkat yang disalahkan.',
          'Kalau terbukti, tulis buktinya di tiket dan lanjutkan dengan tenang. Kalau tidak, sampaikan tanpa mencari pelaku: “Kukira jaringannya, ternyata kueri kita butuh enam detik.” Kalimat seperti itu, diucapkan oleh orang yang tadinya ikut menuduh, memberi izin kepada seluruh tim untuk keliru dengan jujur. Lama-lama penjelasan yang siap di ujung lidah berganti menjadi pertanyaan yang siap diajukan.') },
    ],
  },
];
