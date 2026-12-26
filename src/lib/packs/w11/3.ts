import { p, ul, ol, b, quote, table, vs, checks, story, iceberg, anatomy, dots, receipt, range, fig, row, node, arr } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w11-13-kebiasaan-lama-lebih-kuat',
    title: 'Sebelas Tahun Kebiasaan Melawan Sepuluh Detik Panduan',
    excerpt: 'Cara lama yang tampak berantakan sering sudah diasah bertahun-tahun. Pahami kenapa kebiasaan begitu kuat dan apa yang harus disamai sebelum menggantikannya.',
    tags: ['Kebiasaan pengguna', 'Desain produk'],
    lead: 'Di dapur katering rumahan ada satu buku tulis dengan sampul yang sudah lepas. Isinya sebelas tahun pesanan. Aplikasimu, yang jauh lebih pintar, sedang mencoba menggantikannya dalam sekali pasang.',
    sections: [
      { id: 'buku', title: 'Buku yang ternyata mirip aplikasimu', body:
        p('Kamu penasaran kenapa pemilik katering terus menulis pesanan di kotak Catatan, padahal ada formulir Pesanan Baru yang lengkap. Ia lalu memperlihatkan bukunya. Satu pelanggan satu halaman. Tulisan berjajar dari atas ke bawah, penuh singkatan.') +
        quote('“Jum 40 ktk ayam, 5 tnp sambal. DP 200. Ganti Sab, jam 10. Kurang 400.”') +
        p('Kamu pernah melihat bentuk itu, persis sama, di kotak Catatan. Jadi ia sama sekali tidak tersesat di aplikasimu. Ketika pertama kali membukanya, ia mencari sesuatu yang mirip bukunya. Formulir dengan dua belas isian tidak mirip. Kotak kosong di halaman pelanggan mirip sekali.') },
      { id: 'terasah', title: 'Cara lama sudah melewati banyak ujian', body:
        p('Dari luar, buku itu tampak berantakan. Dari dalam, setiap kebiasaannya punya riwayat. Kata “ganti” ditulis di samping tanggal lama karena dulu pernah ada pelanggan yang bersikeras tidak pernah mengubah hari. Uang muka ditulis di baris yang sama karena keduanya selalu dibahas dalam satu telepon.') +
        story('Bagaimana satu baris terbentuk', 'Riwayat contoh. Setiap aturan kecil lahir setelah ada sesuatu yang salah.',
          { at: 'Tahun 1', title: 'Hanya menu dan jumlah', text: 'Cukup, sampai dua pesanan tertukar.' },
          { at: 'Tahun 2', title: 'Hari dan jam ditambahkan', text: 'Pengantaran mulai rapi.', mood: 'up' },
          { at: 'Tahun 4', title: 'Uang muka satu baris', text: 'Tagihan tidak lagi dicari di buku lain.', mood: 'up' },
          { at: 'Tahun 7', title: 'Kata “ganti” dipakai', text: 'Tulisan lama dibiarkan sebagai bukti.', mood: 'up', tag: 'riwayat perubahan' }) +
        p('Rancanganmu mungkin baru berumur dua bulan dan belum pernah menghadapi satu pun kejadian itu. Buku tersebut adalah hasil pengujian yang sangat panjang, dilakukan oleh orang yang menanggung sendiri akibat kesalahannya.') },
      { id: 'otomatis', title: 'Kebiasaan berjalan tanpa dipikirkan', body:
        p('Ada kekuatan lain yang tidak kelihatan di kertas. Setelah bertahun-tahun, menulis pesanan tidak lagi butuh perhatian. Tangannya bergerak sementara pikirannya menghitung ayam dan telinganya mendengarkan pelanggan.',
          'Cara baru mengambil kembali perhatian itu. Untuk beberapa waktu ia harus berpikir di mana letak tombolnya, apa arti isian ini, apakah sudah tersimpan. Pada hari yang ramai, perhatian adalah barang paling langka di dapur.',
          'Itulah lawan panduanmu. Kamu punya sekitar sepuluh detik sebelum orang kembali bekerja, dan sepuluh detik itu berhadapan dengan sesuatu yang sudah dilakukan ribuan kali.') +
        p('Itu juga menjelaskan kenapa orang yang sudah berhasil mencoba formulirmu bisa kembali ke buku. Ia paham caranya. Saat dapur mulai panas, tangannya mengambil jalan yang tidak perlu dipikirkan, dan jalan itu masih buku yang sama.') },
      { id: 'untung', title: 'Lalu kenapa pengingat tidak cukup membujuk', body:
        p('Ini bagian yang mengganjal. Aplikasimu bisa mengingatkan pesanan besok, sedangkan buku hanya diam. Keuntungan sebesar itu semestinya membuat orang pindah.',
          'Coba lihat kapan masing-masing dirasakan.') +
        vs('Hari pertama pindah', 'Yang hilang sekarang', 'Yang didapat nanti',
          ['Menulis tanpa berpikir', 'Pengingat untuk besok'],
          ['Semua terlihat di satu halaman', 'Rekap di akhir bulan'],
          ['Yakin tidak ada yang terlewat', 'Data tidak basah atau hilang']) +
        p('Kolom kiri terasa pada menit pertama. Kolom kanan membutuhkan kepercayaan bahwa semuanya akan berjalan baik. Lagi pula, orang yang tidak pernah lupa pesanan tidak merasakan pengingat sebagai pertolongan. Kamu mungkin sedang menawarkan obat untuk sakit yang tidak ia rasakan.') },
      { id: 'pakai', title: 'Bekerja bersama kebiasaan itu', body:
        p('Mengetahui semua ini tidak berarti menyerah. Kebiasaan bisa berubah, asalkan jalannya landai. Sebelum meminta orang pindah, usahakan empat hal:') +
        ol(b('Samai kecepatannya.') + ' Pekerjaan yang paling sering diulang tidak boleh lebih lambat daripada cara lama.',
          b('Pertahankan kedekatannya.') + ' Hal yang ditulis bersebelahan di buku sebaiknya tetap bersebelahan di layar.',
          b('Terima data yang belum lengkap.') + ' Buku tidak pernah menolak baris yang jamnya masih kosong.',
          b('Beri manfaat kecil di hari pertama.') + ' Pilih yang langsung terasa, misalnya jumlah kotak untuk besok yang terhitung sendiri.') +
        p('Biarkan keduanya berjalan berdampingan untuk sementara. Orang yang masih menulis di buku pada minggu-minggu awal sedang menjaga diri, dan itu keputusan yang bijak karena pesanan pelanggannya nyata.') +
        p('Beri tanda yang membuat mereka tahu kapan aman melepas cara lama. Misalnya, setelah dua minggu, cocokkan isi buku dengan isi aplikasi bersama-sama. Kalau semuanya sama, kepercayaan tumbuh dari bukti. Kalau ada yang berbeda, kamu menemukan kekurangan sebelum pesanan pelanggan yang menjadi korbannya.') },
      { id: 'batas', title: 'Kebiasaan lama juga punya lubang', body:
        p('Menghormati cara lama bukan berarti memujanya. Buku bisa hilang, tidak bisa dibaca dari dua tempat, dan tulisannya hanya dimengerti pemiliknya. Kalau pemilik katering sakit, tidak ada yang tahu “tnp” berarti apa.',
          'Lubang seperti itu adalah pintu masuk yang paling jujur. Tanyakan kapan bukunya pernah mengecewakan, lalu mulai dari sana. Di titik itu cara lama memang kalah, dan pemiliknya sendiri yang memberitahumu.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w11-14-foto-kertas-di-samping-layar',
    title: 'Foto Kertas Itu Kamu Letakkan di Samping Layarmu',
    excerpt: 'Seseorang mengirim foto catatan yang dipakainya sehari-hari, dan kemiripannya dengan data anehmu membuatmu terdiam. Ini yang dikerjakan setelah itu.',
    tags: ['Riset pengguna', 'Kebiasaan pengguna'],
    lead: 'Fotonya agak miring, ada bayangan jempol di sudut, dan garis tabelnya digambar dengan penggaris. Dalam lima detik foto itu menjelaskan apa yang tidak kamu mengerti selama sebulan.',
    sections: [
      { id: 'momen', title: 'Momen ketika dua gambar bertemu', body:
        p('Misalnya kamu merawat aplikasi absensi tukang untuk para mandor. Satu hal selalu membingungkan: banyak mandor mengisi jam masuk dengan “08.00” dan jam pulang dengan “12.00”, lalu membuat catatan kedua untuk orang yang sama dari jam satu sampai jam lima. Data itu merusak hitungan lemburmu.',
          'Kemudian seorang mandor mengirim foto buku kecilnya. Setiap tukang punya dua kotak per hari, dan di dalamnya hanya ada garis miring. Satu garis berarti setengah hari. Dua garis berarti sehari penuh. Upah dihitung dari jumlah garis.',
          'Kamu menaruh ponsel di samping laptop dan melihatnya bergantian. Data yang selama ini kamu sebut kacau ternyata salinan yang setia.') },
      { id: 'terjadi', title: 'Apa yang baru saja kamu temukan', body:
        p('Foto itu menunjukkan satuan yang dipakai orang untuk berpikir. Kamu merancang dengan satuan jam. Mandor bekerja dengan satuan setengah hari. Ia lalu menerjemahkan setengah hari ke dalam jam supaya aplikasimu mau menerimanya.') +
        fig('Terjemahan yang tidak kelihatan', 'Kotak tengah adalah pekerjaan tambahan yang ditanggung mandor setiap sore.',
          row(node('Di buku', 'Dua garis miring'), arr(), node('Di kepala mandor', 'Dua kali setengah hari, tulis sebagai jam', true), arr(), node('Di aplikasi', 'Dua catatan absensi'))) +
        p('Setiap kali pengguna harus menerjemahkan, ada tenaga yang terpakai dan peluang salah yang terbuka. Karena mereka melakukannya dengan patuh, tidak ada yang melaporkannya sebagai masalah.') +
        p('Ini juga menerangkan kenapa peringatan “jam pulang sudah terisi” yang kamu pasang bulan lalu tidak menolong. Peringatan itu mengoreksi mandor menurut aturanmu, sementara ia sedang mengikuti aturan upah yang sudah disepakati dengan para tukangnya. Dari sisinya, aplikasinyalah yang rewel.') },
      { id: 'tanda', title: 'Tanda bahwa ada kertas di balik data', body:
        p('Kamu bisa menduga keberadaan kertas itu bahkan sebelum fotonya datang:') +
        ul('Data dimasukkan sekaligus pada sore hari atau akhir pekan, seperti orang menyalin.',
          'Ada nilai yang terlalu rapi dan berulang, misalnya selalu tepat jam delapan.',
          'Singkatan yang sama muncul di beberapa akun yang tidak saling mengenal.',
          'Orang bertanya apakah tampilannya bisa dicetak, lalu mencoret-coret hasil cetaknya.') +
        p('Tanda pertama mudah diperiksa. Bandingkan waktu kejadian dengan waktu pencatatan. Jarak yang selalu beberapa jam berarti ada tempat singgah di antaranya.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah foto itu datang', body:
        ol(b('Ucapkan terima kasih dengan spesifik.') + ' Sebut apa yang kamu pelajari, supaya pengirimnya tahu fotonya berguna.',
          b('Periksa data pribadinya.') + ' Buku upah berisi nama dan nominal. Potong atau tutup bagian itu sebelum menyimpannya.',
          b('Jejerkan dan tandai.') + ' Cari padanan setiap unsur kertas di layar. Beri tanda pada yang tidak punya padanan.',
          b('Tulis tiga perbedaan.') + ' Misalnya satuan, urutan, dan jumlah orang per halaman.',
          b('Tahan rancangan baru.') + ' Satu buku baru menunjukkan satu orang. Minta dua foto lagi dari mandor lain.') +
        p('Hasil jejerannya bisa sesederhana ini:') +
        table(['Di buku', 'Di aplikasi', 'Tanda'],
          ['Dua garis per hari', 'Jam masuk dan pulang', 'Satuan berbeda'],
          ['Semua tukang di satu halaman', 'Satu tukang satu layar', 'Harus bolak-balik'],
          ['Pinjaman ditulis di pinggir', 'Tidak ada', 'Belum terlayani'],
          ['Tidak ada', 'Foto wajah saat absen', 'Tidak pernah diminta']) +
        p('Baris terakhir bisa terasa tidak enak. Jangan buru-buru menghapusnya. Mungkin bagian keuangan yang memintanya. Catat saja bahwa mandor tidak pernah membutuhkannya.') +
        p('Baris kedua layak diberi bintang. Mandor memeriksa kehadiran dengan sekali pandang, lalu langsung tahu siapa yang belum bergaris. Kalau ia harus membuka satu layar untuk tiap tukang, pekerjaan sepuluh detik itu berubah menjadi belasan ketukan. Perbedaan seperti ini sulit terlihat dari data, dan langsung terlihat saat dua gambar dijejerkan.') },
      { id: 'balas', title: 'Balasan yang membuka foto berikutnya', body:
        quote('“Terima kasih, Pak. Saya baru paham kalau hitungannya per setengah hari. Di aplikasi Bapak jadi harus mengisi dua kali, ya? Kalau ada tukang yang pulang jam tiga, biasanya ditulis bagaimana?”') +
        p('Pertanyaan di ujung menanyakan pengecualian. Aturan umum sudah terlihat di foto. Pengecualian hanya ada di kepala pemilik buku, dan di sanalah rancangan baru biasanya tersandung.',
          'Hindari menulis “nanti kami buatkan fitur seperti buku Bapak”. Kamu belum tahu seberapa banyak yang bisa ditiru, dan janji itu akan diingat.') },
      { id: 'hati', title: 'Rasa malu yang mungkin ikut datang', body:
        p('Wajar kalau setelah melihat foto itu kamu bertanya kenapa tidak memintanya sejak awal. Simpan rasa itu sebagai bahan untuk proyek berikutnya, lalu lanjutkan. Orang yang mau memotret bukunya sedang mempercayaimu, dan kepercayaan itu lebih berguna daripada penyesalan.',
          'Sebaliknya, jangan langsung menganggap kertas selalu benar. Mungkin aturan setengah hari membuat tukang yang pulang jam tiga dirugikan. Fotonya menunjukkan bagaimana pekerjaan dilakukan. Pertanyaan apakah cara itu adil dan perlu dipertahankan tetap harus dibicarakan dengan orang-orangnya.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w11-15-pesaingmu-sebuah-buku-tulis',
    title: 'Pesaingmu Mungkin Sebuah Buku Tulis',
    excerpt: 'Tabel perbandingan produk sering melupakan lawan terberat: buku, grup obrolan, dan ingatan. Kenali pesaing sebenarnya supaya rancanganmu punya sasaran.',
    tags: ['Strategi produk', 'Kebutuhan pengguna'],
    lead: 'Kamu sudah membuat tabel berisi lima aplikasi serupa, lengkap dengan tanda centang. Calon penggunamu belum pernah mendengar satu pun dari kelimanya. Ia sedang memakai grup obrolan dan pulpen.',
    sections: [
      { id: 'prinsip', title: 'Pesaing adalah hal yang ditinggalkan', body:
        p('Cara paling umum mencari pesaing adalah mencari produk yang mirip dengan produkmu. Hasilnya daftar aplikasi. Cara yang lebih berguna adalah bertanya: ' + b('kalau orang mulai memakai buatanku, apa yang berhenti ia pakai?'),
          'Untuk agen travel antarkota dengan enam mobil, jawabannya mungkin grup obrolan sopir, buku penumpang di loket, dan ingatan satu orang yang hafal semua pelanggan. Aplikasi manajemen armada terkenal tidak ada dalam ceritanya.',
          'Satu pesaing lagi selalu hadir tanpa disebut, yaitu tidak melakukan apa-apa. Kalau masalahnya masih bisa ditahan, orang akan menahannya.') +
        p('Pesaing terakhir ini kuat karena gratis dan sudah dikuasai semua orang. Sopir yang sesekali lupa menjemput penumpang mungkin dianggap bagian dari pekerjaan. Selama kerugiannya terasa wajar, buatanmu dibandingkan dengan nol usaha, dan perbandingan itu berat.') },
      { id: 'kekuatan', title: 'Alat sederhana menang di tempat yang tidak dicentang', body:
        p('Tabel fitur membuat buku tulis terlihat lemah. Tidak ada laporan, tidak ada pencarian, tidak ada cadangan data. Tetapi tabel itu disusun dengan ukuran milik pembuat aplikasi. Ganti ukurannya, dan peringkatnya berubah.') +
        dots('Buku penumpang di loket travel', 'Penilaian contoh dalam titik, dari sudut pandang penjaga loket.',
          ['Siap dipakai', 5, 'Buka, tulis. Tidak ada kata sandi.'],
          ['Bebas bentuk', 5, '“Turun di masjid” muat di pinggir baris.'],
          ['Mudah diajarkan', 4, 'Penjaga baru paham dalam sehari.'],
          ['Terlihat bersama', 2, 'Hanya oleh orang di loket.'],
          ['Tahan hilang', 1, 'Sekali basah, selesai.']) +
        p('Tiga baris teratas adalah standar yang diam-diam dipakai untuk menilai aplikasimu. Dua baris terbawah adalah peluangmu. Menang di laporan bulanan tidak menolong kalau penjaga loket harus menunggu layar masuk sementara penumpang berdiri di depannya.') },
      { id: 'kenapa', title: 'Kenapa pesaing ini mudah terlewat', body:
        p('Buku tulis tidak punya halaman harga, tidak memasang iklan, dan tidak pernah merilis pembaruan. Ia tidak muncul saat kamu mencari di toko aplikasi. Kamu hanya akan bertemu dengannya kalau datang ke loketnya, atau setidaknya meminta diceritakan.',
          'Alasan lainnya soal gengsi. Menulis “lawan kita adalah aplikasi internasional X” terdengar ambisius dalam presentasi. Menulis “lawan kita adalah grup obrolan dan buku folio” terdengar kecil, walaupun kalimat kedua jauh lebih membantu orang yang merancang layarnya.') },
      { id: 'lain', title: 'Prinsip yang sama di jalan raya', body:
        p('Pikirkan pembuat jas hujan untuk pengendara motor. Kalau ia membandingkan diri dengan merek jas hujan lain, ia akan bersaing di bahan, warna, dan jahitan.',
          'Lalu ia berdiri di bawah jembatan saat hujan sore dan melihat puluhan orang berteduh. Sebagian punya jas hujan di jok. Mereka memilih menunggu karena mengenakannya merepotkan, sepatu tetap basah, dan hujan mungkin reda sebentar lagi. Lawannya adalah lima belas menit berteduh.',
          'Dari sana arah rancangannya berubah. Kecepatan memakai menjadi lebih penting daripada pilihan warna, dan pelindung sepatu mungkin lebih laku daripada bahan yang lebih tebal.') },
      { id: 'pakai', title: 'Menerjemahkan pesaing ke rancangan', body:
        p('Begitu tahu apa yang ditinggalkan orang, kamu bisa menulis syarat yang konkret. Ambil keunggulan utama alat lama, lalu jadikan batas minimal.') +
        table(['Alat lama', 'Unggul karena', 'Syarat untukmu'],
          ['Buku loket', 'Langsung bisa ditulis', 'Penumpang baru tercatat dalam satu layar'],
          ['Grup obrolan', 'Semua sopir sudah di sana', 'Daftar penumpang bisa dikirim ke grup'],
          ['Ingatan pegawai', 'Tahu pelanggan suka duduk depan', 'Ada tempat untuk kebiasaan pelanggan']) +
        p('Baris kedua menunjukkan bahwa kamu tidak harus mengalahkan semuanya. Kadang lebih baik menumpang. Sopir boleh tetap di grup obrolan selama daftar yang mereka terima berasal dari satu sumber yang sama.') +
        p('Syarat seperti ini juga memudahkan penolakan. Ketika ada usul menambah grafik okupansi kursi, kamu bisa bertanya apakah grafik itu membantu penumpang baru tercatat dalam satu layar. Kalau tidak, usulnya boleh menunggu. Tanpa pesaing yang jelas, setiap fitur terdengar sama pentingnya, dan urutan pengerjaannya ditentukan oleh orang yang berbicara paling keras di rapat.') },
      { id: 'retak', title: 'Di mana prinsip ini berhenti berlaku', body:
        p('Kalau calon penggunamu memang sudah memakai aplikasi sejenis, bandingkanlah dengan aplikasi itu. Toko yang tiga tahun memakai satu program kasir akan menilaimu dari kemudahan memindahkan data lamanya.',
          'Ada juga kebutuhan yang tidak bisa dilayani alat lama sama sekali. Tiket yang dijual serentak kepada ribuan orang tidak punya padanan buku tulis yang masuk akal. Di sana kamu memang membuat hal baru, dan ukuran lama hanya sedikit membantu.',
          'Hati-hati pula agar tidak meniru alat lama sampai ke kelemahannya. Buku tulis memaksa satu orang memegangnya pada satu waktu. Aplikasi yang mewarisi batas itu demi terasa akrab sudah membuang alasan untuk ada.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w11-16-lebih-canggih-belum-tentu-pindah',
    title: 'Mitos: Lebih Canggih, Orang Pasti Pindah',
    excerpt: 'Keuntungan sebuah aplikasi terasa nanti, sedangkan ongkos pindahnya ditagih hari ini. Pelajari cara menghitung ongkos itu dan memperkecilnya sedikit-sedikit.',
    tags: ['Adopsi produk', 'Strategi produk'],
    lead: 'Apotek kecil di ujung jalan mencatat stok dengan kartu yang digantung di tiap rak. Kamu menawarkan pencatatan otomatis, peringatan kedaluwarsa, dan grafik. Pemiliknya mendengarkan sampai selesai, memuji, lalu kembali menulis di kartu.',
    sections: [
      { id: 'terasa', title: 'Kenapa kita percaya kecanggihan', body:
        p('Kita sendiri sering pindah karena fitur. Orang yang senang mencoba aplikasi baru merasakan proses belajarnya sebagai hiburan. Dari sana mudah sekali menganggap semua orang membuat hitungan yang sama: kalau manfaatnya lebih besar, tinggal pindah.',
          'Pembicaraan penjualan juga memperkuatnya. Pemilik apotek memang berkata “wah, bagus”. Pujian itu tulus dan ditujukan kepada barangnya. Kamu mendengarnya sebagai niat memakai.') +
        p('Uji sederhananya: setelah pujian itu, apakah ada pertanyaan tentang harga, cara mulai, atau siapa yang akan membantu? Orang yang berniat pindah mulai membayangkan hari pertamanya. Orang yang hanya kagum akan mengganti topik.') },
      { id: 'dua-sisi', title: 'Dua hitungan yang dilakukan bersamaan', body:
        p('Kamu menghitung keuntungan. Pemilik apotek menghitung ongkos, dan banyak barisnya tidak pernah masuk ke halaman promosimu.') +
        receipt('Ongkos pindah dari kartu stok', 'Contoh rincian. Semuanya harus dibayar sebelum manfaat pertama terasa.', 'dibayar di muka',
          ['Menyalin ratusan nama obat', 'beberapa malam'],
          ['Belajar tombol baru', 'saat toko ramai'],
          ['Mengajari dua pegawai', 'berulang kali'],
          ['Takut salah di depan pembeli', 'setiap hari'],
          ['Ragu kartu boleh dibuang', 'berbulan-bulan']) +
        p('Rasa takut salah sering dianggap sepele. Bagi penjaga apotek, berdiri kebingungan di depan pembeli yang menunggu obat adalah kerugian nyata. Kartu yang lambat tetapi pasti bisa terasa lebih aman daripada layar yang cepat tetapi asing.') },
      { id: 'waktu', title: 'Keduanya jatuh pada hari yang berbeda', body:
        p('Yang memperberat adalah waktunya. Letakkan ongkos dan manfaat pada garis yang sama:') +
        range('Kapan terasa', 'Contoh perkiraan untuk satu apotek kecil, dihitung sejak hari pertama memakai.', 'minggu', 12,
          { name: 'Menyalin data', from: 0, to: 2, note: 'ongkos' },
          { name: 'Masih canggung', from: 0, to: 5, note: 'ongkos' },
          { name: 'Stok mulai dipercaya', from: 4, to: 12, note: 'manfaat' },
          { name: 'Peringatan berguna', from: 6, to: 12, note: 'manfaat' }) +
        p('Pada minggu pertama hanya ada ongkos. Orang yang berhenti di minggu kedua membuat keputusan yang masuk akal berdasarkan semua yang baru ia alami. Menambah satu fitur canggih akan memperpanjang garis manfaat di ujung kanan, tempat yang tidak pernah ia capai.') },
      { id: 'ganti', title: 'Perkecil hari pertamanya', body:
        p('Keyakinan yang lebih berguna: ' + b('orang pindah ketika ongkos hari pertama cukup kecil untuk dicoba dan ada satu manfaat yang datang cepat.') + ' Dari situ muncul pekerjaan yang jarang terlihat keren, tetapi manjur:') +
        ul(b('Mulai dari satu rak.') + ' Pilih rak obat bebas yang paling sering habis. Sisanya tetap memakai kartu.',
          b('Salinkan data awalnya.') + ' Terima foto kartu atau lembar hitung, lalu bantu memasukkannya.',
          b('Sediakan jalan pulang.') + ' Tombol cetak kembali ke bentuk kartu membuat orang berani mencoba.',
          b('Beri hasil di hari yang sama.') + ' Daftar belanja untuk besok pagi langsung jadi dari rak itu.') +
        p('Jalan pulang terdengar seperti mengundang orang pergi. Kenyataannya, orang lebih mudah melangkah masuk ke ruangan yang pintu keluarnya terlihat.') +
        p('Setelah rak pertama berjalan, jangan buru-buru menawarkan semuanya. Tunggu sampai pemiliknya sendiri bertanya, “Kalau rak vitamin bisa juga tidak?” Pertanyaan itu menandakan manfaatnya sudah terasa dan ongkosnya sudah dikenal. Rak kedua akan jauh lebih mudah karena tombolnya tidak asing lagi, dan kedua pegawai sudah bisa saling mengajari tanpa menunggumu datang.') },
      { id: 'salah-arah', title: 'Biaya yang kamu tanggung karena mitos ini', body:
        p('Tim yang percaya pada kecanggihan akan menjawab setiap penolakan dengan fitur baru. Pemilik apotek tidak jadi pindah? Tambahkan pemindai kode batang. Masih belum? Tambahkan ramalan penjualan.',
          'Setiap tambahan membuat layarnya lebih padat, sehingga ongkos belajar naik. Kamu mendorong orang menjauh dengan tenaga yang makin besar, dan catatan rilisnya terlihat mengesankan.',
          'Pertanyaan yang lebih murah untuk diajukan kepada orang yang menolak: “Kalau harus mulai besok pagi, bagian mana yang paling merepotkan?” Jawabannya biasanya sudah menunjuk satu baris di struk tadi.') +
        p('Dengarkan jawabannya sebagai urutan kerja. Kalau yang disebut adalah menyalin nama obat, bantuan memasukkan data lebih berharga daripada tiga fitur baru. Kalau yang disebut adalah pegawai yang sering berganti, pikirkan layar yang bisa dipahami tanpa pelatihan.') },
      { id: 'benar', title: 'Kapan kecanggihan memang menang', body:
        p('Kalau cara lama sedang menyakiti, orang rela membayar mahal. Apotek yang baru saja merugi karena obat kedaluwarsa akan mencari peringatan otomatis dengan sendirinya. Rasa sakitnya sudah mengerjakan bagian tersulit untukmu.',
          'Lompatan yang sangat besar juga bisa mengalahkan ongkosnya. Mengirim pesan seketika jauh melampaui surat pos, dan orang mau mempelajarinya. Tanyakan dengan jujur apakah perbedaan yang kamu tawarkan sebesar itu, atau hanya sedikit lebih rapi.',
          'Lalu ada perpindahan yang diwajibkan, misalnya pelaporan resmi. Orang akan memakainya, dan itu tidak membuktikan mereka menyukainya. Justru karena mereka tidak punya pilihan, tanggung jawabmu untuk memperkecil ongkosnya menjadi lebih besar.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w11-17-membaca-alat-lama-sebelum-merancang',
    title: 'Membaca Alat Lama Sebelum Merancang Penggantinya',
    excerpt: 'Papan tulis, buku, atau lembar hitung menyimpan aturan kerja yang tidak pernah diucapkan. Ini cara membacanya langkah demi langkah sampai jadi syarat rancangan.',
    tags: ['Riset pengguna', 'Perancangan'],
    lead: 'Papan tulis di kantor rental mobil itu punya enam kolom, tiga warna spidol, dan satu pojok yang tidak boleh dihapus siapa pun. Tidak ada dokumen yang menjelaskan kenapa.',
    sections: [
      { id: 'bahan', title: 'Bahan yang dibutuhkan', body:
        p('Kantor rental tersebut ingin mengganti papannya dengan aplikasi. Kebanyakan orang akan mulai dari daftar fitur: mobil, penyewa, tanggal. Kita mulai dari papannya, karena di sana aturan kerja sudah tertulis walaupun belum pernah diterangkan.',
          'Kamu butuh beberapa foto, selembar kertas, dan setengah jam bersama orang yang paling sering memegang spidol. Seluruh isi papan di bawah adalah contoh.') },
      { id: 'foto', title: 'Langkah 1: minta foto pada waktu berbeda', body:
        p('Satu foto memperlihatkan bentuk. Beberapa foto memperlihatkan gerak. Mintalah foto Senin pagi, Jumat sore, dan satu foto pada hari yang kacau. Papan yang rapi di awal minggu bisa penuh panah pada akhir minggu.',
          'Jelaskan untuk apa fotonya, dan persilakan pengirim menutup nama serta nomor penyewa. Minta apa adanya. Kalau papannya dirapikan dulu supaya enak difoto, bagian yang paling berharga ikut terhapus.') +
        p('Kalau alat lamanya berupa buku, minta beberapa halaman dari bulan yang berbeda. Kalau berupa lembar hitung, minta melihat berkas yang sedang dipakai, lengkap dengan warna dan kolom tambahannya, karena versi kosongnya tidak bercerita apa-apa.') },
      { id: 'tandai', title: 'Langkah 2: tandai singkatan yang berulang', body:
        p('Ambil satu baris dan bongkar. Tanyakan arti setiap potongan, termasuk yang kamu kira sudah jelas.') +
        anatomy('Satu baris di papan rental', 'Potongan ketiga dan keempat tidak ada di daftar fitur awal.',
          ['AVZ 2', 'Mobil disebut dengan jenis dan urutan. Pelat nomor tidak pernah dipakai di percakapan.'],
          ['Jum–Min', 'Sewa dihitung per hari, dengan jam ambil yang sudah dianggap sama.'],
          ['LK', 'Luar kota. Tarif dan jaminannya berbeda.'],
          ['(P. Ujang)', 'Tanda kurung berarti sopir belum pasti. Tanpa kurung berarti sudah setuju.']) +
        p('Tanda kurung itu adalah penemuan besar. Papan punya status “sementara” yang ditulis dengan dua goresan. Kalau aplikasimu hanya mengenal sopir ada atau tidak ada, orang akan mencari cara untuk mengakalinya sejak minggu pertama.') },
      { id: 'dekat', title: 'Langkah 3: lihat apa yang berdekatan', body:
        p('Hal yang ditulis berdampingan biasanya diputuskan bersama. Di papan ini, kolom bensin ada tepat di sebelah kolom kembali. Rupanya keduanya diperiksa pada saat yang sama, yaitu ketika mobil masuk halaman.',
          'Perhatikan juga warna dan letak. Merah untuk yang belum lunas. Pojok kanan yang tidak boleh dihapus berisi nomor bengkel dan derek. Dekat pintu, setinggi mata, karena dibaca sambil berjalan keluar.') +
        table(['Yang terlihat', 'Yang disiratkan'],
          ['Bensin di sebelah tanggal kembali', 'Satu layar untuk serah terima'],
          ['Tulisan merah', 'Tunggakan harus terlihat tanpa dibuka'],
          ['Satu minggu satu papan', 'Orang berpikir per minggu'],
          ['Nomor derek selalu ada', 'Bantuan darurat jangan disembunyikan']) +
        p('Semua kolom kanan itu masih tafsiranmu. Bacakan kembali kepada pemegang spidol dan biarkan ia membetulkan. Mungkin warna merah ternyata dipakai karena spidol hitamnya habis, dan kamu baru saja selamat dari membangun aturan di atas kebetulan.') },
      { id: 'mendadak', title: 'Langkah 4: tanyakan perubahan mendadak', body:
        p('Alat lama paling jelas menunjukkan kekuatannya ketika rencana berantakan. Ajukan tiga pertanyaan, lalu minta orangnya menunjuk papan sambil menjawab:') +
        ol('“Kalau penyewa memperpanjang sehari, apa yang kamu tulis?”',
          '“Kalau mobilnya mogok dan harus ditukar, bagaimana?”',
          '“Pernah ada yang keliru gara-gara papan ini?”') +
        p('Misalkan jawabannya begini. Perpanjangan cukup dengan panah ke kanan. Mobil yang ditukar dicoret dan ditulis di atasnya, sehingga riwayatnya masih terbaca. Kekeliruan terjadi ketika seseorang menerima telepon di rumah dan tidak bisa melihat papan.',
          'Dua jawaban pertama menjadi hal yang harus kamu samai. Jawaban ketiga menjadi alasan aplikasi ini layak dibuat.') },
      { id: 'syarat', title: 'Langkah 5: ubah menjadi syarat, lalu tempel fotonya', body:
        p('Ringkas semuanya menjadi beberapa kalimat yang bisa diuji: sewa bisa diperpanjang dengan satu tindakan, sopir bisa berstatus sementara, tunggakan terlihat dari daftar mingguan, dan jadwal bisa dibuka dari rumah.',
          'Tempelkan foto papan di dekat layarmu. Setiap kali hendak menambah isian, cari dulu padanannya di foto. Kalau tidak ada, siapkan alasan yang kuat. Mungkin memang perlu, misalnya untuk asuransi, dan alasan itu harus bisa kamu ucapkan kepada pemegang spidol.') +
        checks('Alat lama sudah terbaca kalau',
          'Ada foto dari hari tenang dan hari kacau.',
          'Setiap singkatan dan warna sudah diketahui artinya dari pemakainya.',
          'Hal yang selalu berdampingan sudah dicatat.',
          'Cara menangani perubahan mendadak sudah diperagakan.',
          'Kelemahan alat lama disebut oleh pemakainya sendiri.',
          'Data pribadi di dalam foto sudah ditutup.') +
        p('Metode ini tidak menyuruhmu menyalin papan ke layar kaca. Panah boleh menjadi tombol, warna boleh menjadi tulisan yang terbaca juga oleh orang buta warna. Yang dipertahankan adalah aturan kerjanya. Bentuknya boleh berubah setelah aturannya kamu mengerti.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w11-18-kertas-yang-masih-kamu-simpan',
    title: 'Kertas Apa yang Masih Kamu Simpan, dan Kenapa?',
    excerpt: 'Catatan kertas yang bertahan di hidupmu punya pelajaran tentang alat yang baik. Telusuri lima pertanyaan, lalu bawa jawabannya ke aplikasi yang kamu buat.',
    tags: ['Refleksi', 'Kebiasaan pengguna'],
    lead: 'Buku utang di warung langgananmu mungkin digantung dengan tali rafia di samping timbangan. Pemilik warungnya punya ponsel yang lebih baru daripada milikmu.',
    sections: [
      { id: 'temukan', title: 'Cari kertasnya dulu', body:
        p('Berkelilinglah sebentar di rumah atau di meja kerja. Cari tulisan tangan yang masih dipakai minggu-minggu terakhir ini. Daftar belanja di kulkas, jadwal pelajaran di pintu lemari, angka meteran listrik di balik kalender, kata sandi wifi di secarik karton.',
          b('Pertanyaan pertama: kertas mana yang tetap kamu pakai padahal ponselmu bisa melakukan hal yang sama?')) +
        p('Kalau tidak menemukan apa pun, lihat bentuk digital yang mirip kertas, seperti foto papan tulis atau pesan yang dikirim ke diri sendiri. Kalau tetap tidak ada, tanyakan kepada orang serumah. Bisa jadi merekalah yang memegang kertasnya, dan kamu selama ini hanya ikut membaca.') },
      { id: 'jasa', title: 'Tanyakan apa jasanya', body:
        p(b('Pertanyaan kedua: apa yang dilakukan kertas itu dengan lebih baik?') + ' Jangan berhenti pada “lebih praktis”. Desak sampai kamu menemukan perbuatannya.') +
        iceberg('Buku utang di warung', 'Contoh jasa yang jarang terpikir ketika orang membuat aplikasi pencatat utang.', 'Nama, tanggal, dan jumlah',
          'Ditulis di depan mata yang berutang', 'Bisa dicoret bersama saat lunas', 'Siapa pun yang jaga bisa menulis', 'Malu yang halus saat halamannya penuh') +
        p('Perhatikan butir pertama. Menulis di depan orangnya adalah bentuk persetujuan. Aplikasi yang mencatat diam-diam di ponsel pemilik warung kehilangan saksi, dan perselisihan justru bisa bertambah.') +
        p('Lakukan hal yang sama untuk kertasmu. Daftar belanja mungkin berjasa karena siapa pun yang menghabiskan kecap bisa langsung menulisnya. Jadwal pelajaran mungkin berjasa karena terlihat ketika anak mengambil seragam. Dalam keduanya, letaknya ikut bekerja. Tulisan yang sama di dalam ponsel kehilangan tempat, dan bersama tempat itu hilang pula pengingatnya.') },
      { id: 'mati', title: 'Bayangkan kertasnya diambil', body:
        p(b('Pertanyaan ketiga: kalau kertas itu hilang malam ini, apa yang pertama kali kacau besok pagi?') + ' Jawabannya membantu menilai seberapa dalam kertas itu tertanam.') +
        table(['Jawabanmu', 'Artinya'],
          ['Tidak ada yang kacau', 'Kertasnya tinggal kenangan, aplikasinya sudah cukup'],
          ['Aku repot sebentar', 'Kebiasaan pribadi, mudah berganti kalau ada yang lebih enak'],
          ['Orang lain ikut bingung', 'Kertas itu alat bersama. Semua pemakainya harus ikut pindah'],
          ['Ada uang atau janji yang hilang', 'Kertas itu bukti. Penggantinya harus lebih bisa dipercaya']) +
        p('Dua baris terbawah menjelaskan kenapa ada kertas yang tidak mau pergi. Kamu bisa meyakinkan satu orang untuk berganti alat dalam sehari. Meyakinkan seisi rumah atau seluruh pelanggan warung adalah urusan yang jauh berbeda.') },
      { id: 'gagal', title: 'Ingat perpindahan yang gagal', body:
        p(b('Pertanyaan keempat: aplikasi apa yang pernah kamu pasang untuk menggantikan kertas itu, dan di hari keberapa kamu berhenti?')) +
        ul(b('Hari pertama.') + ' Kemungkinan persiapannya terlalu berat. Kamu diminta membuat kategori sebelum bisa menulis “telur”.',
          b('Minggu pertama.') + ' Mungkin ada satu keadaan yang tidak terlayani, misalnya tanganmu basah atau sinyal hilang di dalam pasar.',
          b('Setelah sebulan.') + ' Barangkali aplikasinya baik, tetapi hanya kamu yang memakainya, dan orang lain tetap menulis di kulkas.',
          b('Belum pernah berhenti.') + ' Catat apa yang membuatnya bertahan. Kasus berhasil lebih jarang diperiksa daripada kegagalan.') +
        p('Ingat juga perasaanmu saat berhenti. Hampir tidak ada orang yang mengirim keluhan. Kamu kembali ke kertas dengan tenang, dan pembuat aplikasinya hanya melihat satu akun yang mendadak diam.') +
        p('Kalau sempat, buka lagi aplikasi yang kamu tinggalkan dan lihat isian terakhirnya. Tanggalnya sering menunjukkan kejadian apa yang membuatmu menyerah.') },
      { id: 'buatanmu', title: 'Balikkan ke buatanmu', body:
        p(b('Pertanyaan kelima: kertas milik siapa yang sedang kamu coba gantikan, dan sudahkah kamu mengenal jasanya sebaik kertasmu sendiri?') + ' Lengkapi kalimat ini:') +
        quote('“Pengguna kami sekarang memakai [alat lama]. Alat itu unggul karena [jasa utamanya]. Di aplikasi kami, jasa itu [sudah ada / belum ada / sengaja dilepas karena ...].”') +
        p('Kalau jasa utamanya kosong, kamu belum cukup mengenal alat itu. Kalau “belum ada”, kamu menemukan kemungkinan alasan fiturmu sepi. Kalau “sengaja dilepas”, periksa apakah pengguna sudah diberi tahu dan mendapat gantinya.',
          'Boleh juga kamu sampai pada kesimpulan bahwa kertasnya tidak perlu diganti. Daftar belanja di kulkas yang dibaca empat orang setiap hari mungkin sudah menjadi alat terbaik untuk pekerjaannya. Mengetahui hal itu sebelum menulis kode adalah penghematan besar.') },
      { id: 'lanjut', title: 'Satu ajakan kecil', body:
        p('Pilih satu orang yang memakai buatanmu dan tanyakan, “Masih ada yang dicatat di kertas, tidak?” Pertanyaan itu ringan dan jarang membuat orang membela diri.',
          'Kalau jawabannya ada, minta diceritakan isinya. Kamu mungkin akan menemukan daftar pekerjaan yang paling jujur untuk aplikasimu, ditulis dengan pulpen dan sudah dipakai setiap hari.') },
    ],
  },
];
