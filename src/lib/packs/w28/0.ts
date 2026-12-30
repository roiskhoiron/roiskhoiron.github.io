import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, stack, iceberg, fig, node, arr, row, pair } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w28-prolog-membaca-kode-seperti-arkeolog',
    title: 'Membaca Kode seperti Arkeolog',
    excerpt: 'Sebuah fungsi aneh, versi pengganti yang lebih cantik, dan surat berumur tiga tahun. Prolog tentang menggali alasan sebelum mengubah kode lama.',
    tags: ['Kode lama', 'Git'],
    lead: 'Arkeolog tidak menendang pecahan gerabah hanya karena bentuknya jelek. Ia berjongkok, memotret letaknya, lalu bertanya kenapa benda itu ada di sana. Di depan kode lama, kita biasanya langsung mengambil sapu.',
    sections: [
      { id: 'lapisan', title: 'Kode adalah tanah yang berlapis', body:
        p('Kode yang kamu buka hari ini tidak ditulis dalam satu duduk. Ada lapisan dari masa ketika karyawannya baru dua puluh orang. Ada lapisan dari malam menjelang gajian. Ada tambalan yang dibuat karena aturan pajak berubah, oleh orang yang sekarang bekerja di kota lain.',
          'Di layar, semua lapisan itu rata. Baris yang lahir dari pertimbangan panjang tampil dengan huruf yang sama seperti baris yang lahir dari salah ketik. Untuk membedakannya kamu perlu menggali, dan menggali punya caranya sendiri.',
          'Tulisan ini mengikuti satu penggalian dari awal sampai akhir. Tempatnya sistem penggajian, alatnya beberapa perintah Git dan selembar kertas. Di jalan kamu akan bertemu enam gagasan, dan setiap gagasan punya artikel lanjutannya sendiri. Semua angkanya contoh.') +
        story('Jalannya penggalian', 'Enam gagasan. Titik terendahnya ada di awal, saat kamu merasa paling yakin.',
          { at: '1', title: 'Fungsi bernama aneh', text: 'fixFinal2 mengubah uang makan satu rupiah.' },
          { at: '2', title: '“Siapa yang menulis begini?”', text: 'Kodenya dibuang bersama penilaian atas orangnya.', tag: 'terlalu yakin', mood: 'down' },
          { at: '3', title: 'Keanehan yang beralasan', text: 'Satu rupiah itu menjaga sesuatu.', tag: 'berbalik arah' },
          { at: '4', title: 'Pesan tiga tahun lalu', text: 'Seseorang sudah menuliskan jawabannya.', mood: 'up' },
          { at: '5', title: 'Peta satu kertas', text: 'Siapa saja yang bersandar pada kode ini.', mood: 'up' },
          { at: '6', title: 'Menghormati', text: 'Mengganti setelah paham, dan tahu kapan berhenti.' }) },
      { id: 'temuan', title: 'Pecahan pertama di permukaan', body:
        p('Kamu diminta menambahkan uang transpor ke slip gaji. Permintaannya satu baris, dan kamu menjawab setengah hari. Di tengah berkas perhitungan, matamu tersangkut pada ' + c('fixFinal2') + '. Empat puluh baris, variabelnya ' + c('a') + ', ' + c('b') + ', dan ' + c('tmp') + '.',
          'Setelah dibaca pelan-pelan dengan satu slip di tangan, pekerjaannya ketahuan. Ia membandingkan jumlah rincian dengan total, lalu menaruh selisihnya di uang makan. Seorang karyawan yang seharusnya menerima Rp440.000 tercatat Rp440.001.',
          'Sampai di sini kamu tahu apa yang dilakukan kode itu. Kamu belum tahu kenapa. Jarak antara dua pengetahuan ini sangat mudah terlewat, sebab setelah susah payah memahami empat puluh baris, kita merasa sudah memahami semuanya. Namanya sendiri sebenarnya memberi isyarat: ada perbaikan yang ternyata belum selesai, dan ada yang pernah kesulitan di tempat ini.') },
      { id: 'sapu', title: 'Godaan untuk menyapu', body:
        p('Lalu datang pertanyaan yang hampir semua orang pernah ucapkan: siapa yang menulis begini? ' + c('git blame') + ' memberi satu nama yang tidak kamu kenal. Dalam beberapa menit, orang yang tidak hadir itu sudah punya sifat lengkap di kepalamu. Terburu-buru. Malas memberi nama.',
          'Dari sana, menulis ulang terasa seperti perbuatan baik. Versimu sebelas baris, namanya jelas, rekan di sebelah memuji. Untung kamu menjalankan keduanya terhadap data gaji bulan lalu sebelum pulang. Dari 214 slip, 37 berbeda. Kamu sudah menduga itu. Yang tidak kamu duga, pada 37 slip versimu, rinciannya tidak lagi berjumlah sama dengan totalnya.') +
        fig('Penilaian yang merembet', 'Pendapat tentang orang diam-diam menjadi keputusan tentang kode.',
          row(pair(node('Di kepala', '“Penulisnya asal-asalan”'), node('Akibatnya', 'berhenti mencari alasan')), arr(), pair(node('Di kode', 'ditulis ulang, lebih rapi'), node('Akibatnya', '37 slip salah jumlah', true)))) +
        p('Perbandingan itu menyelamatkanmu. Tanpa langkah tersebut, kabar buruknya akan datang dari orang yang menerima slip, pada hari yang sama sekali tidak tepat untuk bercanda soal gaji.') },
      { id: 'alasan', title: 'Yang dijaga satu rupiah', body:
        p('Kamu mengambil satu slip dan menghitung dengan tangan. Tiga komponen, masing-masing Rp1.000.000,40. Dibulatkan satu per satu, jumlahnya Rp3.000.000. Dijumlahkan dulu lalu dibulatkan, hasilnya Rp3.000.001. Tidak ada yang salah hitung. Dua cara yang sama-sama benar memberi hasil yang berbeda.',
          'Bagi kamu itu catatan kaki matematika. Bagi bagian keuangan, itu berarti rincian dan transfer tidak cocok, dan pembukuan bulan itu tidak bisa ditutup. Dulu mereka pernah mencarinya sampai malam, setiap bulan, sampai seseorang menulis empat puluh baris yang jelek itu.') +
        iceberg('Isi satu fungsi yang tampak konyol', 'Alasan di bagian bawah tidak ada di dalam kode. Sebagian tinggal di kepala orang keuangan.', 'Uang makan berubah satu rupiah',
          'Pembulatan per komponen tidak selalu cocok dengan total', 'Transfer harus sama dengan rincian', 'Buku tidak bisa ditutup kalau berbeda', 'Malam-malam mencari selisih yang sudah tidak pernah terjadi') +
        p('Perhatikan butir terakhir. Kode yang berhasil mencegah masalah membuat masalahnya terlupakan. Beberapa tahun kemudian yang terlihat hanya pencegahnya, berdiri sendirian tanpa alasan, dan ia tampak konyol justru karena bekerja dengan baik.') },
      { id: 'surat', title: 'Surat di lapisan paling bawah', body:
        p('Masih ada satu ganjalan. Kenapa uang makan? Gaji pokok terasa lebih wajar, dan tanganmu sudah gatal untuk memindahkannya. Kali ini kamu membuka riwayatnya sampai ke dasar.',
          'Versi pertama fungsi itu ternyata memang memakai gaji pokok. Umurnya satu bulan. Perubahan berikutnya disimpan pukul sebelas malam, dengan pesan yang isinya kira-kira begini:') +
        quote('“Pindahkan selisih ke uang makan. Kalau di gaji pokok, dasar hitungan lembur bulan depan ikut berubah. Uang makan tidak dipakai hitungan lain. Maaf namanya jelek, besok gajian.”') +
        p('Idemu sudah pernah dicoba, dan gagal, dan kegagalannya ditulis. Orang yang kamu sangka asal-asalan ternyata mencari satu komponen yang aman, lalu meluangkan waktu untuk menjelaskannya ketika ia ingin sekali pulang.',
          'Yang paling menohok adalah jaraknya. Nama penulis sudah kamu dapat sejak hari pertama. Penjelasannya tinggal satu perintah lagi, ' + c('git show') + ', dan kamu tidak menjalankannya karena merasa sudah tahu jawabannya.') },
      { id: 'peta', title: 'Menggambar sebelum menyentuh', body:
        p('Versi sebelas baris itu kamu hapus. Uang transpor tetap harus masuk. Sebelum mengetik, kamu menggambar satu kotak di tengah kertas: siapa yang memanggil fungsi ini di sebelah kiri, apa yang ia ubah di sebelah kanan.',
          'Panah masuknya ternyata tiga: slip bulanan, tunjangan hari raya, dan laporan tahunan. Di bawah kotak muncul pertanyaan yang tidak bisa kamu jawab: bagaimana dengan karyawan yang tidak mendapat uang makan? Setelah diperiksa, selisih mereka diabaikan, dan bagian keuangan membetulkannya dengan tangan selama ini.') +
        p('Baru setelah itu fungsinya diganti nama, alasannya disalin menjadi komentar, dan uang transpor ditambahkan. Kasus karyawan tanpa uang makan dicatat sebagai tiket sendiri. Hasil untuk slip lama tetap sama persis:') +
        pre('// Sisa pembulatan ditaruh di uang makan, jangan di gaji pokok:\n// gaji pokok adalah dasar hitungan lembur bulan berikutnya.\nfunction taruhSelisihPembulatan(komponen, total) { ... }') +
        p('Setengah hari menjadi tiga hari. Atasanmu bertanya, dan kamu menunjukkan petanya. Lalu hari gajian lewat tanpa satu telepon pun, yang dalam pekerjaan ini terhitung sebagai tepuk tangan.') },
      { id: 'hormat', title: 'Hormat yang ada batasnya', body:
        p('Pada akhirnya nama yang jelek itu tetap hilang. Menghormati kode lama tidak pernah berarti membiarkannya. Artinya kamu mengubah setelah tahu apa yang dijaga, dan meninggalkan penjelasan yang tadi harus kamu gali sendiri.') +
        stack('Yang menopang sebuah perubahan', 'Banyak orang mulai dari lapisan paling atas.',
          { name: 'Mengubah', does: 'Nama, bentuk, atau perilakunya.', without: 'kode buruk menetap selamanya' },
          { name: 'Membandingkan', does: 'Hasil lama dan baru disandingkan.', without: 'kejutannya ditemukan orang lain' },
          { name: 'Memetakan', does: 'Semua pemakainya diketahui.', without: 'kamu hanya menguji satu dari tiga' },
          { name: 'Mencari alasan', does: 'Riwayat dibaca, orangnya ditanya.', without: 'percobaan yang gagal diulang' }) +
        p('Tidak setiap keganjilan layak digali sedalam ini. Kode yang sudah tidak dipanggil boleh dihapus. Kerusakan yang sedang berlangsung dihentikan dulu. Dan sebagian keanehan memang cuma salah ketik yang kebetulan selamat. Beri pencarianmu batas waktu, lalu catat hasilnya walaupun kosong.') },
      { id: 'mulai', title: 'Mulai menggali dari mana?', body:
        table(['Kalau kamu sedang...', 'Baca gagasan'],
          ['Menatap fungsi yang namanya tidak masuk akal', '1. Fungsi bernama aneh'],
          ['Ingin menulis ulang karena kesal', '2. Siapa yang menulis begini'],
          ['Yakin sebuah baris pasti salah', '3. Keanehan yang beralasan'],
          ['Berhenti di nama penulisnya', '4. Pesan tiga tahun lalu'],
          ['Siap mengubah, tetapi agak was-was', '5. Peta satu kertas'],
          ['Bingung kapan harus berhenti mencari', '6. Menghormati kode']) +
        p('Kamu tidak perlu membacanya berurutan. Yang perlu dibawa sejak sekarang hanya satu kebiasaan kecil: saat menemukan kode yang tampak konyol, tulis dulu dugaanmu tentang gunanya dalam satu kalimat. Lalu gali sebentar. Jarak antara dugaan dan temuanmu akan mengajarimu lebih banyak daripada nasihat apa pun, termasuk yang ini.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w28-38-satu-halaman-buku-galian',
    title: 'Satu Halaman Buku Galian untuk Kode Lama',
    excerpt: 'Ringkasan enam gagasan, perintah yang paling sering dipakai, pertanyaan yang aman diajukan, dan daftar periksa sebelum mengubah kode yang aneh.',
    tags: ['Ringkasan', 'Kode lama'],
    lead: 'Arkeolog membawa buku kecil ke lapangan supaya tidak mengandalkan ingatan. Ini halamanmu. Simpan tautannya, dan buka saat menemukan kode yang membuat alismu naik.',
    sections: [
      { id: 'berubah', title: 'Yang berubah dari cara membacamu', body:
        p('Perjalanan dari ' + c('fixFinal2') + ' ke ' + c('taruhSelisihPembulatan') + ' hampir tidak mengubah isi fungsinya. Yang bergeser adalah pertanyaan yang kamu ajukan kepadanya.') +
        vs('Pertanyaan lama dan pertanyaan baru', 'Dulu', 'Sekarang',
          ['Siapa yang menulis begini?', 'Kejadian apa yang melahirkan ini?'],
          ['Bisa lebih pendek, tidak?', 'Baris yang hilang dulu mengurus apa?'],
          ['Kenapa tidak pakai cara biasa?', 'Apakah cara biasa sudah pernah dicoba?'],
          ['Tinggal ganti satu baris, kan?', 'Siapa saja yang memakai hasilnya?'],
          ['Kapan ini bisa dibuang?', 'Apa yang membuatnya tidak diperlukan lagi?']) +
        p('Semua pertanyaan di kolom kanan bisa dijawab dengan memeriksa sesuatu. Pertanyaan di kolom kiri kebanyakan hanya menghasilkan pendapat, dan pendapat itu biasanya sudah kamu punya sebelum bertanya.') },
      { id: 'enam', title: 'Enam gagasan dalam satu tabel', body:
        table(['Gagasan', 'Yang diingat', 'Yang dilakukan'],
          ['Nama aneh', 'Nama buruk pun menyimpan sejarah.', 'Ikuti satu angka nyata sampai habis.'],
          ['Siapa yang menulis', 'Kode memperlihatkan hasil, keadaannya tidak.', 'Adu versi lama dan baru sebelum mengganti.'],
          ['Keanehan beralasan', 'Alasannya sering tinggal di luar kode.', 'Tanya orang yang memakai hasilnya setiap hari.'],
          ['Pesan lama', 'Nama penulis paling sedikit menjelaskan.', 'Teruskan ke isi dan pesan perubahannya.'],
          ['Peta', 'Bagian yang kosong adalah daftar kerjamu.', 'Gambar pemanggil di kiri, akibat di kanan.'],
          ['Menghormati', 'Paham dulu, ubah kemudian.', 'Beri batas waktu, tinggalkan catatan.']) +
        p('Kolom terakhir sengaja berisi tindakan yang bisa selesai dalam hitungan menit sampai jam. Kalau waktumu hanya cukup untuk satu, pilih baris yang paling sering kamu lewati. Bagi kebanyakan orang itu baris keempat, sebab nama penulis terasa seperti jawaban, padahal ia baru pintu masuknya.') },
      { id: 'alat', title: 'Alat yang muat di saku', body:
        pre('git blame -w berkas          # asal tiap baris, abaikan spasi\ngit show <kode-commit>       # pesan dan isi satu perubahan\ngit log -S"teks"             # kapan teks ini muncul atau hilang\ngit log -p --follow -- berkas  # seluruh riwayat satu berkas') +
        p('Kalau riwayatnya bisu, alat berikutnya adalah orang. Ganti bagian dalam kurung dan kirim ke orang yang memakai hasilnya:') +
        quote('“Di [bagian ini] ada aturan bahwa [yang kamu lihat]. Aku sudah mencari di riwayatnya dan belum ketemu sebabnya. Dulu pernah ada kejadian apa, ya?”') +
        p('Kalimat terakhirnya sengaja menanyakan kejadian. Orang lebih mudah mengingat malam yang menyebalkan daripada sebuah aturan, dan dari cerita itulah biasanya aturannya keluar.') },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Sebelum mengubah kode yang aneh',
          'Dugaanku tentang gunanya sudah tertulis dalam satu kalimat.',
          'Pesan perubahan yang melahirkannya sudah kubaca, atau sudah kupastikan tidak ada.',
          'Semua pemanggilnya sudah kucari, termasuk lewat pencarian teks.',
          'Aku tahu siapa yang akan terkejut kalau hasilnya berubah.') +
        checks('Sebelum menggabungkannya',
          'Hasil lama dan baru sudah dibandingkan dengan data yang disamarkan.',
          'Setiap perbedaan bisa kujelaskan.',
          'Temuan lain dicatat sebagai tiket terpisah.',
          'Alasannya sekarang ada di dekat kode dan di pesan perubahan.') +
        p('Untuk mengubah warna tombol, daftar ini berlebihan. Pakai untuk kode yang menghitung uang, menentukan hak seseorang, atau dipanggil dari lebih dari satu tempat.') },
      { id: 'kaca', title: 'Sebentar, lihat ke belakang', body:
        p('Sebelum menutup halaman ini, jawab tiga hal untuk dirimu sendiri:') +
        ol('Kode mana yang terakhir kali kamu hakimi, dan berapa menit kamu memakai untuk mencari alasannya?',
          'Adakah sesuatu yang kamu hapus tahun ini tanpa bisa menyebut apa yang dulu dijaganya?',
          'Siapa di timmu yang paling sering ditanya “ini kenapa begini?”, dan apakah jawabannya pernah ditulis?') +
        p('Kalau jawaban pertama “tidak sampai semenit”, mulailah dari membaca pesan perubahan. Kalau yang kedua membuatmu ragu, periksa apakah ada laporan yang sejak itu dibetulkan orang dengan tangan. Kalau yang ketiga langsung memunculkan satu nama, tim kalian menyimpan arsipnya di kepala satu orang, dan orang itu suatu hari akan mengambil cuti.') },
      { id: 'langkah', title: 'Satu langkah untuk besok pagi', body:
        p('Pilih satu saja, sesuai tenagamu:') +
        ul(b('Lima belas menit:') + ' pilih fungsi yang membuatmu menghela napas, baca riwayatnya mundur, cari satu alasan yang tidak terlihat dari kodenya.',
          b('Lima menit:') + ' temui orang yang paling sering ditanya tadi, lalu pindahkan satu jawabannya ke komentar kode.',
          b('Satu menit:') + ' tulis satu kalimat alasan pada perubahan yang akan kamu simpan hari ini.') +
        p('Pilihan ketiga tampak paling kecil, dan paling lama berumur. Suatu sore nanti ada orang yang berjongkok di atas lapisan yang kamu buat hari ini, dan satu kalimat itulah yang akan membuatnya berhenti mengambil sapu.') },
    ],
  },
];
