import { p, ul, ol, b, c, quote, table, vs, checks, story, iceberg, dots, receipt, quad, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w06-01-sepuluh-baris-dari-hari-yang-penuh',
    title: 'Sepuluh Baris Kode dari Hari yang Penuh',
    excerpt: 'Badanmu lelah, tetapi riwayat kodemu hampir kosong. Lihat ke mana hari itu pergi, dan kenapa sebagian besar kerjamu tidak meninggalkan jejak.',
    tags: ['Produktivitas', 'Kebiasaan kerja'],
    lead: 'Ada hari ketika kamu pulang dengan dua perasaan yang tidak cocok: lelah seperti orang yang bekerja keras, dan malu seperti orang yang tidak bekerja.',
    sections: [
      { id: 'sore', title: 'Yang tersisa di layar pada sore hari', body:
        p('Kamu mengerjakan aplikasi pendaftaran pasien untuk sebuah klinik. Pukul enam sore kamu membuka riwayat perubahan sebelum pulang: sepuluh baris bertambah, tiga baris hilang. Kamu menggulir ke atas, siapa tahu ada yang belum tersimpan. Tidak ada.',
          'Padahal makan siangmu disambi mengetik balasan. Teh dari pagi masih setengah gelas. Seingatmu, tidak ada satu jam pun yang lowong.',
          'Besok pagi setiap orang di tim akan menyebut pekerjaannya kemarin. Kamu mencoba menyusun giliranmu: “Kemarin aku memperbaiki urutan antrean pasien.” Itu sepuluh baris tadi, dan kalimatnya habis di situ. Kamu ingat membantu seseorang. Kamu ingat menunggu sesuatu. Begitu dicari bentuknya, ingatan itu buyar.') },
      { id: 'jejak', title: 'Ada kerja yang mencatat dirinya sendiri', body:
        p('Menulis kode punya keistimewaan yang jarang disadari: ia mencatat dirinya sendiri. Setiap perubahan tersimpan lengkap dengan nama, jam, dan jumlah baris. Kamu tidak perlu melakukan apa pun supaya kerja itu terlihat.',
          'Kegiatan lain tidak seberuntung itu. Menjelaskan alur pendaftaran kepada rekan baru selesai di udara. Menelusuri keluhan yang ternyata berasal dari pengaturan jam komputer di loket juga selesai tanpa satu baris pun. Hasilnya nyata, hanya saja tidak ada alat yang menuliskannya untukmu.') +
        iceberg('Satu hari di aplikasi klinik', 'Contoh hari yang wajar. Bagian atas tercatat otomatis, bagian bawah hanya ada di ingatanmu.', '10 baris bertambah, 3 baris hilang',
          'Menelusuri nomor antrean yang meloncat', 'Menerangkan alur pendaftaran ke rekan baru', 'Menunggu contoh data dari loket', 'Membaca perubahan kode orang lain', 'Rapat tentang jadwal dokter') +
        p('Sore hari, kamu menilai seluruh gunung dari puncaknya. Rasa malu itu lahir dari cara melihat, dan cara melihat bisa diganti.') },
      { id: 'hitung', title: 'Sepuluh baris itu mahal di bagian mana', body:
        p('Ambil sepuluh baris tadi saja. Bagian mengetiknya mungkin hanya belasan menit. Sisanya habis untuk hal yang harus terjadi sebelum mengetik.') +
        receipt('Struk untuk sepuluh baris', 'Waktunya contoh, supaya proporsinya terbayang.', 'hampir setengah hari',
          ['Memahami keluhan petugas loket', '40 menit'],
          ['Membuat masalahnya muncul lagi', '1 jam'],
          ['Menemukan baris penyebabnya', '1 jam 20 menit'],
          ['Mengetik perbaikan', '15 menit'],
          ['Menguji pasien lama dan pasien baru', '35 menit']) +
        p('Kalau kamu melewatkan semua baris di atas “mengetik”, jumlah kodemu mungkin sama. Bedanya, nomor antrean masih meloncat besok pagi, dan petugas loket sudah tidak percaya lagi saat kamu bilang beres.',
          'Jadi angka sepuluh memang benar. Yang keliru adalah membacanya sebagai ukuran hari.') },
      { id: 'dampak', title: 'Kenapa salah baca ini berbahaya', body:
        p('Mungkin terdengar seperti urusan perasaan saja. Sayangnya perasaan ini mengubah keputusanmu.') +
        ul('Kamu mulai ' + b('menghindari pekerjaan penting') + ' yang tidak menghasilkan baris, misalnya memeriksa kode orang atau membantu loket.',
          'Kamu ' + b('memilih tugas yang enak diceritakan') + ', walaupun tugas lain lebih mendesak.',
          'Kamu ' + b('menambah jam malam') + ' demi punya sesuatu untuk dilaporkan, lalu besoknya bekerja dalam keadaan mengantuk.',
          'Kamu ' + b('memberi perkiraan yang terlalu ringan') + ', sebab waktu yang tidak kamu ingat juga tidak ikut kamu hitung.') +
        p('Pilihan-pilihan itu masuk akal bagi orang yang percaya hanya kode yang dihitung. Kalau satu tim percaya hal yang sama, tidak ada lagi yang mau memegang urusan sepi yang membuat semuanya jalan.') },
      { id: 'ganti', title: 'Ganti pertanyaan di ujung hari', body:
        p('Pertanyaan “berapa banyak yang kutulis?” hanya bisa dijawab oleh editor. Coba ganti dengan pertanyaan yang bisa dijawab oleh harimu:') +
        vs('Dua cara menutup hari yang sama', 'Dihitung dari baris', 'Dihitung dari perubahan',
          ['Tambah 10 baris', 'Antrean pasien tidak meloncat lagi'],
          ['Tidak ada kode', 'Rekan baru sudah bisa menjalankan aplikasi'],
          ['Cuma menunggu', 'Pertanyaan ke loket sudah terkirim dan jelas'],
          ['Hapus 3 baris', 'Aturan lama yang membingungkan sudah hilang']) +
        p('Kolom kanan lebih jujur ke dua arah. Ia mengangkat kerja yang tersembunyi, dan ia juga membuka hari yang memang tidak mengubah apa-apa. Rapat dua jam yang tidak menghasilkan keputusan tetap akan terlihat kosong di sana.') },
      { id: 'batas', title: 'Kapan sepuluh baris patut diperiksa', body:
        p('Artikel ini tidak sedang memberi alasan untuk setiap hari yang sepi. Kadang harimu memang habis untuk berputar-putar, dan mengakuinya lebih berguna daripada membungkusnya.',
          'Bedanya bisa dilihat dari jejak yang bisa kamu sebut. Kalau kamu bisa menunjuk satu orang yang terbantu, satu masalah yang lebih jelas, atau satu hal yang sekarang tidak rusak lagi, harimu bekerja. Kalau tidak ada satu pun, dan itu terjadi beberapa hari berturut-turut, ada sesuatu yang perlu dibenahi: tugas yang terlalu kabur, atau hambatan yang belum kamu laporkan.',
          'Sore ini, sebelum menutup laptop, sebutkan satu hal yang sekarang lebih baik daripada tadi pagi dan tidak tercatat di kode. Satu saja. Biasanya, setelah yang pertama ketemu, yang kedua menyusul sendiri.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w06-02-lupa-tadi-mengerjakan-apa',
    title: 'Pukul Enam Sore, dan Kamu Lupa Tadi Mengerjakan Apa',
    excerpt: 'Hari terasa padat, tetapi saat ditanya hasilnya kamu kosong. Kenali momen itu, dan pakai sepuluh menit pertama untuk memungut jejak yang tersisa.',
    tags: ['Kebiasaan kerja', 'Komunikasi'],
    lead: 'Kursi sudah setengah kamu dorong ke belakang. Lalu muncul pertanyaan kecil yang tidak bisa kamu jawab: sebenarnya tadi aku ngapain saja?',
    sections: [
      { id: 'momen', title: 'Kosong, padahal tadi penuh', body:
        p('Kamu merawat aplikasi rapor untuk sebuah sekolah. Sejak pagi guru bertanya soal nilai yang tidak muncul, kepala tata usaha minta daftar siswa pindahan, dan seorang rekan minta ditemani membaca pesan error. Di sela-sela itu kamu mengubah satu aturan pembulatan nilai.',
          'Sorenya, yang bisa kamu sebut hanya pembulatan nilai. Sisanya terasa seperti kabut. Kamu yakin ada, tetapi tidak bisa menunjuknya.',
          'Momen ini berlangsung sebentar dan mudah dilewatkan. Banyak orang menutupnya dengan satu kesimpulan pendek, “hari ini nggak produktif”, lalu pulang membawa kesimpulan itu.') },
      { id: 'kenapa', title: 'Yang terjadi di kepalamu', body:
        p('Kegiatan yang selesai dalam satu tarikan lebih mudah diingat daripada kegiatan yang datang dalam potongan. Membantu guru selama tujuh menit, kembali ke kode, lalu ditarik lagi lima menit oleh tata usaha, tidak pernah sempat menjadi satu cerita yang utuh.',
          'Selain itu, kamu mencari di tempat yang keliru. Saat ditanya “apa hasilnya?”, kamu membuka daftar perubahan kode, dan daftar itu hanya menyimpan satu jenis jawaban. Pencarian selesai, hasilnya kosong, dan kekosongan itu kamu percaya.') +
        table(['Kegiatan tadi', 'Tersimpan di mana'],
          ['Mengubah pembulatan nilai', 'Riwayat kode'],
          ['Mencari nilai yang hilang', 'Percakapan dengan guru'],
          ['Menyiapkan daftar siswa pindahan', 'Folder terkirim'],
          ['Menemani rekan membaca error', 'Tidak di mana-mana']) +
        p('Tiga dari empat kegiatan masih punya jejak. Kamu hanya belum membuka tempatnya.') },
      { id: 'tanda', title: 'Tanda yang muncul lebih awal', body:
        p('Kabut sore biasanya sudah memberi isyarat sejak siang. Perhatikan hal-hal ini:') +
        ul('Ada tujuh jendela terbuka, dan kamu lupa kenapa membuka tiga di antaranya.',
          'Kamu membaca baris kode yang sama untuk ketiga kalinya karena terus terpotong.',
          'Kamu sudah bilang “sebentar ya” kepada lebih dari satu orang.',
          'Kamu melihat jam dan kaget sudah lewat waktu makan.') +
        p('Kalau dua di antaranya muncul sebelum pukul dua, sore nanti kemungkinan besar gelap. Siang itu juga, tulis dua atau tiga kata tentang apa yang sudah terjadi. Kamu sedang menitip pesan untuk dirimu yang lelah.') },
      { id: 'sepuluh', title: 'Sepuluh menit memungut jejak', body:
        p('Kalau siang sudah telanjur lewat, sore masih bisa diselamatkan. Mulailah dari catatan yang dibuat mesin, baru kemudian ingatan.') +
        story('Urutan memungut jejak', 'Menitnya contoh. Mulai dari yang tercatat supaya ingatan punya pegangan.',
          { at: 'Menit 0–2', title: 'Buka percakapan hari ini', text: 'Gulir cepat. Siapa saja yang kamu balas, dan soal apa?' },
          { at: 'Menit 2–4', title: 'Buka kalender dan riwayat peramban', text: 'Rapat, dokumen, dan halaman yang kamu buka lama.' },
          { at: 'Menit 4–6', title: 'Tulis kata kuncinya', text: '“Nilai kelas 8 kosong.” “Siswa pindahan.” Tidak perlu rapi.' },
          { at: 'Menit 6–8', title: 'Tambahkan akibatnya', text: 'Guru sudah bisa mencetak rapor. Rekanmu tahu cara membaca error itu.', tag: 'bagian penting', mood: 'up' },
          { at: 'Menit 8–10', title: 'Pilih satu untuk besok pagi', text: 'Yang paling mungkin berguna bagi orang lain di ruangan.', mood: 'up' }) +
        p('Lakukan ini sebelum menilai harimu. Setelah jejaknya terkumpul, penilaianmu hampir selalu berubah, kadang membaik dan kadang justru lebih tegas.') },
      { id: 'hindari', title: 'Dua reaksi yang sebaiknya ditunda', body:
        p('Reaksi pertama adalah membuka laptop lagi sesudah makan malam untuk mengejar baris kode. Reaksi kedua adalah menyiapkan kalimat laporan yang samar, misalnya “lanjut yang kemarin”. Yang pertama memakan tenaga besok, yang kedua membuat orang lain tidak tahu bahwa kamu sedang kerepotan.',
          'Cukup bawa satu kalimat yang bisa diperiksa: “Kemarin nilai kelas delapan tidak muncul karena kode mata pelajarannya ganda, sekarang guru sudah bisa mencetak.” Kalimat itu benar, pendek, dan tidak perlu dibela.') },
      { id: 'pola', title: 'Kalau kabutnya datang setiap hari', body:
        p('Satu sore yang kosong tidak berarti apa-apa. Seminggu penuh sore yang kosong adalah informasi. Mungkin kamu menjadi pintu masuk bagi semua pertanyaan, atau tugas utamamu terus kalah oleh urusan kecil yang tidak pernah diberi tempat.',
          'Itu layak dibicarakan dengan pemimpin tim, dan hasil memungut jejak tadi bisa menjadi bahannya. Sebaliknya, kalau harimu tenang dan kamu ingat betul apa yang terjadi, tutup saja laptopnya. Sepuluh menit ini hanya untuk sore yang berkabut.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w06-03-timbangan-satu-barang',
    title: 'Timbangan yang Cuma Mengenal Satu Barang',
    excerpt: 'Setiap ukuran menerangi satu sisi dan menggelapkan sisi lain. Pahami kenapa jumlah baris kode tidak cocok dipakai menimbang seluruh hari kerjamu.',
    tags: ['Produktivitas', 'Pengukuran'],
    lead: 'Perpustakaan yang dinilai dari jumlah buku terpinjam akan terlihat gagal pada hari pustakawannya memperbaiki seluruh rak yang salah susun.',
    sections: [
      { id: 'rak', title: 'Belajar dari meja pustakawan', body:
        p('Bayangkan kamu menjaga perpustakaan kota. Sistemnya menghitung satu angka: berapa buku keluar hari ini. Senin, 80 buku. Selasa hanya 25, karena separuh harimu habis menyusun ulang rak sejarah yang tercampur dengan geografi.',
          'Di laporan, Selasa tampak buruk. Lalu pada Rabu dan seterusnya, pengunjung bisa menemukan buku sendiri dan antrean di mejamu memendek. Kerja hari Selasa muncul di angka hari lain, dan tidak ada yang menghubungkan keduanya.',
          'Jumlah baris kode bekerja persis seperti itu. Ia menghitung satu kejadian yang mudah dihitung, lalu diam tentang selebihnya.') },
      { id: 'prinsip', title: 'Prinsipnya: diam tidak sama dengan nol', body:
        p('Kesalahan utamanya ada pada cara membaca kekosongan. Timbangan beras yang dipakai menimbang listrik akan menunjuk angka nol. Angka itu tidak berarti listriknya tidak ada. Alatnya memang tidak dibuat untuk itu.') +
        quote(b('Ukuran yang tidak mencatat sesuatu belum membuktikan bahwa sesuatu itu tidak terjadi.')) +
        p('Riwayat kode tahu kapan baris berubah. Ia tidak tahu bahwa kamu mencegah perubahan yang keliru, menjelaskan aturan yang membingungkan, atau memutuskan sebuah fitur tidak perlu dibuat. Untuk ketiganya, ia diam. Kamulah yang menerjemahkan diam itu menjadi “tidak ada”.') },
      { id: 'kuat', title: 'Kenapa ukuran yang sempit terasa meyakinkan', body:
        p('Angka yang tersedia otomatis punya keunggulan yang tidak adil. Ia selalu ada, selalu rapi, dan tidak bisa dibantah. Kerja yang lain harus diceritakan, dan cerita terdengar seperti alasan.') +
        dots('Seberapa mudah jejaknya ditemukan', 'Perbandingan kasar dalam titik, untuk membantu membayangkan. Mudah ditemukan tidak sama dengan penting.',
          ['Menulis fitur baru', 5, 'Baris, nama, dan jam tersimpan otomatis.'],
          ['Memeriksa kode orang', 3, 'Ada komentar, tetapi fiturnya atas nama orang lain.'],
          ['Mencari penyebab masalah', 2, 'Yang tersisa hanya perbaikan pendek di ujungnya.'],
          ['Membantu rekan', 1, 'Tersisa di ingatan dua orang.'],
          ['Mencegah fitur yang keliru', 0, 'Tidak ada benda yang bisa ditunjuk.']) +
        p('Semakin sulit jejaknya ditemukan, semakin mudah kerja itu dianggap tidak ada, termasuk oleh orang yang mengerjakannya.') },
      { id: 'geser', title: 'Ukuran juga menggeser perilaku', body:
        p('Ada akibat kedua yang lebih halus. Begitu sebuah angka dipakai menilai, orang akan mengejar angka itu. Pustakawan yang dinilai dari peminjaman akan malas merapikan rak. Programmer yang dinilai dari jumlah baris punya alasan untuk menulis panjang, menyalin alih-alih merapikan, dan menunda penghapusan kode mati.',
          'Tidak perlu ada niat buruk. Orang hanya mengikuti lampu yang dinyalakan. Gagasan ini dikenal sebagai hukum Goodhart: ketika sebuah ukuran dijadikan target, ia berhenti menjadi ukuran yang baik.',
          'Kamu bisa terkena walaupun atasanmu tidak pernah menyebut angka. Cukup kamu sendiri yang diam-diam menilai hari dari panjangnya perubahan.') },
      { id: 'pakai', title: 'Memakai lebih dari satu timbangan', body:
        p('Jalan keluarnya sederhana: untuk setiap ukuran, sebutkan pasangannya, yaitu hal yang tidak ia lihat.') +
        table(['Ukuran', 'Yang diterangi', 'Yang gelap'],
          ['Baris kode', 'Banyaknya perubahan', 'Kesulitan dan manfaat'],
          ['Tiket selesai', 'Barang yang keluar', 'Ukuran tiap tiket, mutu, kerja bantuan'],
          ['Jam kerja', 'Kehadiran', 'Apa yang berubah selama jam itu'],
          ['Jumlah keluhan', 'Masalah yang dilaporkan', 'Orang yang berhenti memakai diam-diam']) +
        p('Ukuran sempit tetap boleh dipakai. Kamu hanya berhenti meminta satu ukuran menjawab semua pertanyaan. Kalau ingin tahu apakah harimu berguna, tambahkan satu kalimat yang ditulis manusia di samping angka yang ditulis mesin.') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti berlaku', body:
        p('Ada godaan untuk membalik semuanya menjadi “kerjaku tidak bisa diukur”. Itu pun menyesatkan. Orang lain berhak tahu apa yang terjadi, dan pekerjaan yang sama sekali tidak bisa ditunjukkan akibatnya patut dipertanyakan.',
          'Jumlah baris juga sesekali berguna. Perubahan 2.000 baris dalam satu permintaan pemeriksaan adalah peringatan bahwa ia akan sulit dibaca. Di sana angkanya menjawab pertanyaan yang tepat, yaitu seberapa besar perubahan ini.',
          'Jadi, sebelum percaya pada sebuah angka, tanyakan dulu apa yang sebenarnya ia timbang. Kalau jawabannya tidak sama dengan yang ingin kamu ketahui, cari timbangan kedua sebelum menghukum dirimu.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w06-04-mitos-kode-sedikit-kerja-sedikit',
    title: 'Mitos: Kodenya Sedikit, Berarti Kerjanya Sedikit',
    excerpt: 'Satu baris perbaikan bisa memakan sehari, dan menghapus ratusan baris bisa sangat berharga. Begini cara menilai kerja tanpa menghitung ketikan.',
    tags: ['Produktivitas', 'Mutu kode'],
    lead: 'Seharian bekerja, lalu yang kamu kirim adalah perubahan satu karakter: tanda lebih besar menjadi lebih besar atau sama dengan. Rasanya ingin meminta maaf.',
    sections: [
      { id: 'satu', title: 'Satu karakter di aplikasi tabungan', body:
        p('Kamu mengerjakan aplikasi tabungan. Aturannya, transfer gratis berlaku untuk saldo minimal satu juta. Seorang nasabah dengan saldo tepat satu juta tetap dikenai biaya.',
          'Perbaikannya mengubah ' + c('saldo > 1000000') + ' menjadi ' + c('saldo >= 1000000') + '. Untuk sampai ke sana kamu memeriksa riwayat transaksi, memastikan saldo tidak berubah di tengah proses, menanyakan arti kata “minimal” ke bagian produk, lalu memeriksa apakah nasabah lain mengalami hal yang sama.',
          'Kalau orang hanya melihat perubahannya, itu kerja lima detik. Mitosnya berawal dari sini: hasil yang pendek dianggap bukti proses yang pendek.') },
      { id: 'masuk-akal', title: 'Kenapa mitos ini terasa benar', body:
        p('Di banyak pekerjaan fisik, jumlah hasil memang dekat dengan jumlah usaha. Orang yang mengecat dua dinding kira-kira bekerja dua kali lebih banyak daripada yang mengecat satu. Kita membawa kebiasaan itu ke layar.',
          'Saat baru belajar pun hubungannya terlihat kuat. Latihan pertamamu mungkin 30 baris, proyek berikutnya 300, dan rasanya memang makin berat. Pengalaman itu benar untuk masa ketika semua kode kamu mulai dari nol.',
          'Begitu masuk ke aplikasi yang sudah berjalan, hubungannya lepas. Kamu lebih sering mencari tempat yang tepat daripada mengisi halaman kosong. Makin tua aplikasinya, makin banyak waktu habis untuk memahami sebelum menyentuh.') },
      { id: 'peta', title: 'Panjang dan nilai adalah dua sumbu', body:
        quad('Panjang perubahan dan akibatnya', 'Empat kombinasi ini semuanya ada di tim nyata. Panjangnya saja tidak memberi tahu kamu sedang di petak mana.',
          ['Baris sedikit', 'Baris banyak'], ['Akibat besar', 'Akibat kecil'],
          [['Perbaikan tepat', 'Satu tanda, biaya nasabah benar lagi'], ['Fitur berguna', 'Tabungan berjangka yang dipakai orang'], ['Sentuhan ringan', 'Merapikan spasi atau komentar'], ['Panjang sia-sia', 'Menyalin kode yang sudah tersedia']], 0) +
        p('Orang yang percaya mitos ini hanya melihat sumbu mendatar. Ia akan menganggap petak kanan bawah lebih rajin daripada petak kiri atas, padahal nasabah hanya merasakan sumbu yang tegak.',
          'Ada juga perubahan yang jumlahnya minus. Menghapus 200 baris aturan promo yang sudah lama mati membuat orang berikutnya tidak perlu membacanya lagi, dan tidak ada risiko aturan itu hidup kembali secara tidak sengaja. Di grafik jumlah baris, hari itu terlihat mundur.') },
      { id: 'biaya', title: 'Harga yang dibayar kalau kamu mempercayainya', body:
        ul(b('Kamu berhenti mencari terlalu cepat.') + ' Tambalan 40 baris terasa lebih pantas dilaporkan daripada satu baris yang tepat, jadi kamu menambal di sekitar masalahnya.',
          b('Kode mati menumpuk.') + ' Menghapus terasa seperti membuang hasil kerja orang.',
          b('Kerja sulit disepelekan.') + ' Rekan yang tiga hari menelusuri selisih saldo dikira lambat.',
          b('Perkiraan jadi meleset.') + ' “Paling cuma ganti satu baris” menghitung ketikan dan melupakan pencariannya.') +
        p('Butir terakhir paling sering kembali kepadamu. Kalimat itu keluar dari mulutmu pada pagi hari, dan menagihmu pada sore hari.') },
      { id: 'pengganti', title: 'Yang lebih layak kamu tanyakan', body:
        p('Alih-alih menghitung baris, tanyakan tiga hal tentang sebuah perubahan. Contoh jawabannya memakai kasus biaya transfer tadi.') +
        ol(b('Apa yang sekarang lebih baik?') + ' Nasabah bersaldo tepat satu juta tidak lagi terkena biaya.',
          b('Apa yang harus diketahui dulu untuk sampai ke sana?') + ' Arti “minimal” menurut produk, dan saat saldo dibaca oleh sistem.',
          b('Apa yang tidak jadi rusak?') + ' Nasabah lain dengan aturan serupa sudah diperiksa.') +
        p('Jawaban nomor dua adalah tempat sebagian besar waktumu berada. Tuliskan di keterangan perubahan. Satu paragraf pendek di sana membuat orang yang melihat satu karakter itu mengerti kenapa ia baru datang sore hari, dan berguna lagi ketika ada yang bertanya enam bulan kemudian.') },
      { id: 'benar', title: 'Kapan mitos ini ada benarnya', body:
        p('Hubungan panjang dan usaha masih bisa dipercaya pada pekerjaan yang seragam. Kalau kamu membuat dua puluh halaman formulir dengan pola yang sama, separuh halaman kurang lebih berarti separuh jalan.',
          'Perubahan yang pendek juga tidak otomatis cerdas. Kadang ia pendek karena kasus sulitnya belum disentuh. Kalau kamu tidak bisa menjawab pertanyaan nomor dua, jangan bersembunyi di balik kalimat “satu baris pun bisa berharga”. Periksa lagi apakah penyebabnya sudah benar-benar ketemu.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w06-05-tiga-kalimat-sebelum-pulang',
    title: 'Tiga Kalimat Sebelum Menutup Laptop',
    excerpt: 'Lima menit di ujung hari untuk menulis apa yang selesai, apa yang bergerak, dan siapa yang terlibat. Lengkap dengan contoh dan cara merawatnya.',
    tags: ['Kebiasaan kerja', 'Catatan kerja'],
    lead: 'Ingatanmu tentang hari ini paling lengkap tepat sebelum kamu berdiri dari kursi. Besok pagi, separuhnya sudah tertukar dengan hal lain.',
    sections: [
      { id: 'format', title: 'Bentuknya', body:
        p('Buat satu berkas teks bernama ' + c('harian.txt') + ', atau pakai aplikasi catatan yang sudah kamu buka setiap hari. Di dalamnya, setiap sore, tulis tanggal dan tiga kalimat:') +
        ol('Yang selesai hari ini: ...', 'Yang bergerak, walau belum selesai: ...', 'Orang yang kubantu atau yang kutunggu: ...') +
        p('Kalimat pertama biasanya paling gampang. Kalimat kedua menampung kerja yang tidak punya garis akhir hari itu. Kalimat ketiga menangkap bagian yang paling cepat hilang, yaitu urusan dengan orang lain.',
          'Batasnya tiga kalimat, bukan tiga paragraf. Kalau kamu butuh lebih dari lima menit, kamu sedang menulis laporan, dan kebiasaan ini tidak akan bertahan sampai minggu depan.') },
      { id: 'contoh', title: 'Satu hari dikerjakan sampai jadi', body:
        p('Misalkan kamu bekerja di aplikasi tiket kereta. Harimu berantakan: pagi mencari penyebab kursi terpilih ganda, siang ikut rapat jadwal mudik, sore membantu rekan memasang aplikasi. Tidak ada fitur yang jadi.',
          'Percobaan pertama biasanya berbunyi begini: “Cek bug kursi. Rapat. Bantu teman.” Itu lebih baik daripada kosong, tetapi tiga hari lagi kamu tidak akan tahu artinya. Tambahkan satu keterangan pada tiap kalimat: apa yang sekarang diketahui atau berubah.') +
        vs('Catatan yang masih bisa dibaca bulan depan', 'Terlalu pendek', 'Cukup',
          ['Cek bug kursi', 'Kursi ganda terjadi kalau dua orang memilih pada detik yang sama'],
          ['Rapat', 'Penjualan mudik dibuka lebih awal, jadi perbaikan kursi didahulukan'],
          ['Bantu teman', 'Rekan baru sudah bisa menjalankan aplikasi, berkas pengaturannya kurang satu']) +
        p('Sekarang masukkan ke dalam format. Selesai: rekan baru bisa menjalankan aplikasi. Bergerak: penyebab kursi ganda sudah ketemu, perbaikannya belum. Orang: menunggu bagian operasional soal lama kursi boleh ditahan.',
          'Hari yang tadinya terasa gagal ternyata menghasilkan satu temuan penting. Temuan itu juga menentukan apa yang harus kamu sentuh pertama kali besok.') },
      { id: 'pakai', title: 'Tiga tempat catatan ini terpakai', body:
        p(b('Besok pagi.') + ' Kamu tidak menggali ingatan saat giliran bicara. Buka berkasnya, baca kalimat kemarin, pilih yang perlu didengar orang lain.',
          b('Setelah libur atau sakit.') + ' Kalimat “yang bergerak” memberi tahu di mana kamu berhenti, sehingga hari pertama kembali tidak habis untuk menebak.',
          b('Akhir bulan atau saat penilaian.') + ' Dua puluh hari kali tiga kalimat bisa dibaca dalam beberapa menit. Tanpa catatan, kamu hanya akan ingat dua minggu terakhir, dan kerja besar di awal bulan ikut tenggelam.') +
        p('Untuk pemakaian ketiga, tandai baris yang paling berarti dengan bintang di depannya. Saat dibutuhkan, cukup cari bintangnya.') },
      { id: 'macet', title: 'Kalau kalimatnya tidak keluar', body:
        table(['Macetnya', 'Coba ini'],
          ['Tidak ada yang selesai', 'Isi “belum ada”. Lanjut ke kalimat kedua tanpa mengarang'],
          ['Tidak ingat tadi ngapain', 'Buka percakapan dan kalender hari ini selama satu menit'],
          ['Lupa menulis kemarin', 'Lewati saja. Jangan menambal dengan tebakan'],
          ['Isinya sama tiga hari berturut-turut', 'Tulis apa yang menahannya, lalu sampaikan ke tim']) +
        p('Baris terakhir adalah hadiah tersembunyi dari kebiasaan ini. Kalimat yang berulang tiga hari menunjukkan sesuatu sedang macet, sering kali lebih dulu daripada papan tugas.') },
      { id: 'mulai', title: 'Mulai sore ini', body:
        checks('Daftar untuk lima menit terakhir',
          'Berkasnya terbuka dan tanggal hari ini sudah ditulis',
          'Ada tiga kalimat, walaupun salah satunya “belum ada”',
          'Minimal satu kalimat menyebut akibat, tidak hanya kegiatan',
          'Nama orang yang kutunggu dan apa yang kutunggu darinya tertulis',
          'Tidak ada kata sandi atau data pelanggan di dalam catatan',
          'Pengingat dipasang sepuluh menit sebelum jam pulang') +
        p('Tempelkan kebiasaan ini pada sesuatu yang sudah kamu lakukan setiap sore, misalnya sebelum mencabut kabel charger. Kebiasaan yang menumpang lebih awet daripada kebiasaan yang harus diingat sendiri.') },
      { id: 'batas', title: 'Yang tidak perlu kamu lakukan', body:
        p('Catatan ini milikmu. Kamu tidak wajib membagikannya, dan sebaiknya jangan mengubahnya menjadi bahan membandingkan diri dengan rekan. Begitu ditulis untuk dilihat orang, kalimatnya akan mulai berdandan.',
          'Kalau timmu sudah punya laporan harian tertulis yang memuat hal yang sama, satu tempat sudah cukup. Salin dari sana seperlunya. Coba selama dua minggu, lalu lihat apakah kamu pernah membuka kembali berkas itu. Kalau tidak pernah, sederhanakan menjadi satu kalimat atau berhentilah tanpa rasa bersalah.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w06-06-hari-tersibukmu-menghasilkan-apa',
    title: 'Hari Tersibukmu Kemarin Menghasilkan Apa?',
    excerpt: 'Pilih satu hari yang padat tetapi sulit diceritakan, lalu telusuri dengan lima pertanyaan. Jawabanmu akan menunjukkan apa yang perlu dibenahi.',
    tags: ['Refleksi', 'Produktivitas'],
    lead: 'Pengemudi ojek yang seharian di jalan bisa menyebut jumlah penumpangnya. Kamu yang seharian di depan layar, bisa menyebut apa?',
    sections: [
      { id: 'pilih', title: 'Pilih satu hari yang nyata', body:
        p('Jangan memakai “biasanya”. Ambil satu hari tertentu dari dua minggu terakhir, ketika kamu hampir tidak sempat duduk tenang dan sorenya bingung menjelaskan hasilnya. Buka kalender kalau perlu, lalu tulis tanggalnya di kertas.',
          'Hari yang spesifik lebih sulit dibohongi. Kata “biasanya” mengundang gambaran tentang dirimu yang rapi, sedangkan tanggal 12 punya percakapan, telepon, dan makan siang yang terlambat.',
          'Sebagai pembanding, bayangkan hari seorang pengembang aplikasi pesan antar makanan. Pagi ada menu warung yang harganya nol, siang rapat promo, sore dua mitra tidak bisa masuk ke akunnya. Kodenya satu baris.') },
      { id: 'tanya', title: 'Lima pertanyaan untuk hari itu', body:
        p('Jawab dengan kata-kata pendek. Tidak perlu urut, dan tidak perlu terdengar bagus.') +
        ol(b('Siapa saja yang datang kepadamu?') + ' Tulis perannya dan apa yang mereka butuhkan.',
          b('Apa yang kamu tunggu?') + ' Jawaban, izin, data, atau giliran.',
          b('Apa yang terpotong, dan apakah kamu sempat kembali?') + ' Pekerjaan yang ditinggal di tengah menyimpan biaya untuk memulainya lagi.',
          b('Apa yang sore itu lebih baik daripada paginya?') + ' Boleh milik orang lain.',
          b('Bagian mana yang tidak akan dirindukan siapa pun kalau tidak kamu kerjakan?') + ' Ini pertanyaan yang paling tidak nyaman, jadi jangan dilewati.') },
      { id: 'baca', title: 'Membaca jawabanmu', body:
        p('Lihat pertanyaan mana yang jawabannya paling panjang. Di sanalah harimu berada.') +
        table(['Yang paling panjang', 'Kemungkinan artinya'],
          ['Orang yang datang', 'Kamu menjadi pintu masuk. Mungkin hanya kamu yang tahu caranya'],
          ['Yang ditunggu', 'Tugasmu bergantung pada pihak lain, dan permintaannya terlambat mulai'],
          ['Yang terpotong', 'Hari itu terlalu banyak urusan terbuka sekaligus'],
          ['Yang membaik', 'Harimu berguna, hanya belum pernah kamu ceritakan'],
          ['Yang tidak dirindukan', 'Ada kebiasaan atau rapat yang bisa dilepas']) +
        p('Bisa jadi dua baris sama panjangnya. Itu wajar. Pilih yang paling sering muncul juga di hari-hari lain.',
          'Kalau jawaban nomor empat benar-benar kosong, jangan buru-buru merasa gagal. Periksa dulu apakah kamu menulis “tidak ada” karena memang tidak ada, atau karena hasilnya tercatat atas nama orang lain. Mitra yang akhirnya bisa masuk ke akunnya dan menerima pesanan malam itu adalah hasil, walaupun tidak ada satu baris kode pun di baliknya.') },
      { id: 'kalimat', title: 'Ringkas menjadi satu kalimat', body:
        p('Sekarang bayangkan rapat pagi sesudahnya. Kamu punya satu kalimat untuk menceritakan hari itu. Susun dari jawabanmu, lalu periksa apakah ia memuat akibat.') +
        anatomy('Satu kalimat untuk hari yang berantakan', 'Contoh dari aplikasi pesan antar. Tiga potongannya bisa kamu ganti dengan isi harimu.',
          ['Dua mitra tidak bisa masuk sejak siang,', 'Keadaan yang kamu hadapi.'],
          ['penyebabnya nomor telepon lama yang belum diperbarui,', 'Yang sekarang diketahui karena kamu mencarinya.'],
          ['dan sore itu mereka sudah menerima pesanan lagi.', 'Akibat yang bisa dimengerti siapa pun di ruangan.']) +
        p('Bandingkan dengan kalimat yang waktu itu benar-benar kamu ucapkan. Kalau keduanya jauh berbeda, timmu selama ini mendengar versi yang lebih miskin daripada kenyataannya. Mereka tidak sedang meremehkanmu. Mereka hanya tidak punya bahan lain.') },
      { id: 'jujur', title: 'Periksa dari dua arah', body:
        p('Refleksi semacam ini mudah berubah menjadi pembelaan. Untuk menjaganya tetap jujur, tambahkan satu pertanyaan penutup: ' + b('bagian mana dari hari itu yang sebenarnya bisa kuatur sendiri?'),
          'Mungkin kamu membuka percakapan setiap tiga menit tanpa ada yang memanggil. Mungkin kamu ikut rapat promo hanya karena tidak enak menolak. Mengakui bagian ini tidak menghapus kerja yang lain. Keduanya bisa benar pada hari yang sama.',
          'Sebaliknya, kalau kamu cenderung keras pada diri sendiri, batasi bagian ini satu hal saja. Daftar kesalahan yang panjang jarang berujung pada perubahan.') },
      { id: 'langkah', title: 'Satu langkah untuk hari padat berikutnya', body:
        p('Pilih satu tindakan yang cocok dengan baris terpanjang tadi. Kalau itu orang yang datang, tulis jawaban yang paling sering diminta di satu halaman bersama. Kalau itu yang ditunggu, kirim satu permintaan lebih awal. Kalau itu yang terpotong, tutup dua urusan sebelum membuka yang baru.',
          'Lalu simpan kertas hari ini. Ketika hari padat berikutnya datang, ulangi lima pertanyaan yang sama dan letakkan kedua jawabannya berdampingan. Kamu tidak perlu banyak data untuk melihat apakah polanya masih sama.') },
    ],
  },
];
