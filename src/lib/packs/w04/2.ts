import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, iceberg, stack, hub, dots, screens, halve } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w04-07-di-laptopku-jalan',
    title: '“Di Laptopku Jalan” Itu Jujur, Tetapi Belum Menjawab',
    excerpt: 'Kalimat “di laptopku jalan” hampir selalu benar. Masalahnya, tidak ada pengguna di laptopmu. Pahami apa yang dibuktikan kalimat itu dan apa yang belum.',
    tags: ['Pengujian', 'Kualitas'],
    lead: 'Laporan masuk, kamu membuka fiturnya, menekan tombolnya, dan semuanya berjalan mulus. “Aneh, di laptopku jalan.” Kamu tidak sedang mengelak. Kamu sungguh-sungguh melihatnya berjalan.',
    sections: [
      { id: 'mulus', title: 'Yang kamu lihat memang benar', body:
        p('Ambil contoh fitur pilih kursi untuk kereta antarkota. Di laptopmu ada satu kereta, dua gerbong, dan satu calon penumpang bernama Tes. Kamu memilih kursi 5A, membayar dengan metode uji coba, lalu tiketnya terbit. Kursinya berubah abu-abu. Tidak ada error di konsol.',
          'Kemudian tiga laporan datang. Dua orang memegang tiket untuk kursi yang sama. Seorang kakek kebingungan karena denah kursinya tidak muat di layar HP. Petugas peron melihat kursi yang dibatalkan masih tercatat terisi.',
          'Reaksi pertama hampir otomatis: ini kasus aneh. Kebetulan dua orang menekan bersamaan, HP-nya kebetulan kecil, pembatalannya kebetulan terlambat.') },
      { id: 'jajarkan', title: 'Jajarkan laporannya, lalu lihat siapa yang aneh', body:
        p('Sekarang baca ketiganya berdampingan dan tanyakan seberapa sering keadaan itu terjadi di stasiun sungguhan. Dua orang berebut kursi menjelang libur panjang? Setiap menit. HP berlayar kecil? Di setiap gerbong. Pembatalan? Setiap hari.') +
        vs('Dunia di laptop dan di stasiun', 'Laptopmu', 'Stasiun',
          ['Satu penumpang', 'Banyak orang mengincar kursi yang sama'],
          ['Layar lebar', 'Layar kecil, huruf diperbesar'],
          ['Pembayaran langsung berhasil', 'Pembayaran tertunda, gagal, diulang'],
          ['Kamu tahu urutannya', 'Orang baru pertama kali mencoba']) +
        p('Yang ganjil ternyata kolom kiri. Tidak ada satu pun stasiun yang keadaannya seperti laptopmu. Laporan yang kamu sebut kasus langka adalah kehidupan sehari-hari yang belum pernah masuk ke mejamu.') },
      { id: 'dibuktikan', title: 'Apa yang sudah dibuktikan laptopmu', body:
        p('Percobaan di laptop tetap bernilai. Ia membuktikan bahwa alurnya mungkin: kodenya bisa berjalan dari awal sampai akhir setidaknya pada satu keadaan. Tanpa bukti itu, percobaan lain tidak ada gunanya.',
          'Kesalahan muncul saat bukti kecil itu dipakai untuk pernyataan besar. Bukti bahwa ' + b('satu jalan bisa dilewati') + ' berubah menjadi janji bahwa semua jalan aman. Perubahannya terjadi di dalam kepala, tanpa suara, sehingga kamu tidak merasa sedang melebih-lebihkan.') +
        stack('Dari jalan di laptop sampai jalan di stasiun', 'Setiap lapisan bersandar pada yang di bawahnya. “Di laptopku jalan” baru mengisi lapisan paling bawah.',
          { name: 'Orang lain ikut memakai', does: 'Petugas dan penumpang melihat keadaan yang sama', without: 'orang bertindak dengan data lama' },
          { name: 'Keadaan ramai dan gagal', does: 'Kursi direbutkan, pembayaran tertunda', without: 'satu kursi dua tiket' },
          { name: 'Perangkat lain', does: 'Layar kecil, sinyal lemah', without: 'sebagian orang tidak bisa memakai' },
          { name: 'Alur dasar', does: 'Pilih, bayar, tiket terbit', without: 'tidak ada yang bisa dicoba' }) },
      { id: 'kalimat', title: 'Ganti kalimatnya, ikut berubah tindakannya', body:
        p('Kalimat “di laptopku jalan” menutup percakapan karena tidak menyisakan pekerjaan untuk siapa pun. Tambahkan kondisinya, dan kalimat yang sama menjadi titik awal penyelidikan.') +
        quote('“Di laptopku jalan dengan satu penumpang dan pembayaran yang langsung berhasil. Aku belum mencoba dua orang memilih kursi yang sama. Itu kucoba sekarang.”') +
        p('Perhatikan bahwa tidak ada pengakuan salah di sana. Kamu hanya menyebut keadaan yang sudah kamu lihat, dan dari situ keadaan yang belum terlihat muncul dengan sendirinya. Pelapor juga tahu bahwa laporannya ditanggapi, sehingga ia mau membantu dengan detail tambahan.') },
      { id: 'bawa', title: 'Bawa dunia luar masuk sedikit demi sedikit', body:
        p('Kamu tidak perlu membangun stasiun di laptop. Untuk setiap fitur, cari satu keadaan ramai, satu keadaan gagal, dan satu perangkat yang berbeda dari milikmu:') +
        ul('Buka dua jendela peramban dengan dua akun, lalu pilih kursi yang sama hampir bersamaan.',
          'Putuskan jaringan tepat setelah menekan Bayar, lalu sambungkan lagi.',
          'Pinjam HP teman yang lebih kecil atau lebih tua, dan perbesar ukuran hurufnya.') +
        p('Tiga percobaan ini sering cukup untuk menemukan ketiga laporan tadi sebelum penumpang menemukannya. Hasil dari dua jendela peramban bahkan langsung memperlihatkan pertanyaan rancangan: kapan sebuah kursi dianggap terkunci, saat dipilih atau saat dibayar?',
          'Pertanyaan seperti itu tidak akan pernah muncul selama hanya ada satu penumpang. Kamu bahkan tidak akan menyadari bahwa kodemu sudah memilih jawabannya secara diam-diam, dan pilihannya kebetulan yang merugikan.') },
      { id: 'batas', title: 'Laptop tetap tempat yang baik untuk mulai', body:
        p('Dunia yang rapi berguna saat kamu sedang membangun. Kalau setiap percobaan harus melewati jaringan lambat dan data berantakan, kamu akan sulit membedakan kesalahan alur dari gangguan lingkungan. Mulailah rapi, lalu tambahkan kekacauan sebelum menyatakan selesai.',
          'Ada juga perbedaan yang tidak mungkin kamu tiru sepenuhnya, misalnya lonjakan pembeli pada hari pertama penjualan tiket lebaran. Untuk itu, buka fiturnya bertahap dan pantau keadaannya. Menyadari batas laptopmu berarti tahu bagian mana yang harus kamu amati setelah rilis, dan menyiapkan cara mundur kalau ternyata salah.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w04-08-rekaman-layar-sebagai-bukti',
    title: 'Saat Kamu Merekam Layar untuk Membuktikan Tidak Ada Bug',
    excerpt: 'Pelapor bilang rusak, rekaman layarmu bilang jalan. Sebelum mengirim video itu, pakai sepuluh menit untuk mencari beda antara dunianya dan duniamu.',
    tags: ['Debugging', 'Komunikasi'],
    lead: 'Rekaman layarmu berdurasi dua puluh detik, bersih, tanpa error. Kursor sudah berada di atas tombol kirim. Kamu merasa sedang menutup kasus, dan justru di situ kasusnya mulai tersesat.',
    sections: [
      { id: 'momen', title: 'Situasinya', body:
        p('Kamu mengelola aplikasi laundry kiloan. Pelanggan bisa meminta penjemputan dan melihat status cucian. Pagi ini kasir cabang melapor: status pesanan tetap “Dicuci” walaupun sudah ditandai “Siap diambil”.',
          'Kamu mencoba di laptop. Kamu mengubah status, layarnya ikut berubah. Kamu mencoba lagi sambil merekam. Tetap berubah. Sekarang kamu punya bukti.') +
        chat('Percakapan yang akan macet', 'Contoh. Kedua pihak mengatakan hal yang benar menurut layarnya masing-masing.',
          { who: 'Kasir', text: 'Statusnya nggak berubah, pelanggan sudah nunggu di depan.' },
          { who: 'Kamu', text: 'Di tempatku berubah kok, ini rekamannya.', me: true },
          { who: 'Kasir', text: 'Ya sudah, kutulis di buku dulu saja.' }) +
        p('Kasir itu berhenti melapor. Masalahnya belum hilang, hanya pindah ke buku tulis, dan kamu kehilangan orang yang paling dekat dengan kejadiannya.') },
      { id: 'terjadi', title: 'Yang sebenarnya kamu rekam', body:
        p('Rekaman itu menjawab pertanyaan “apakah fitur ini pernah bisa jalan?” Kasir tidak menanyakan itu. Pertanyaannya: kenapa di meja ini, dengan pesanan ini, statusnya diam?',
          'Dua rekaman yang bertentangan sebenarnya kabar baik. Berarti ada sesuatu yang berbeda di antara keduanya, dan perbedaan itu adalah penyebabnya atau jalan menuju penyebabnya. Rekamanmu berguna sebagai pembanding. Ia baru merugikan ketika dipakai sebagai putusan.',
          'Ada pula hal yang tidak tampak dalam video: akun siapa yang kamu pakai, cabang mana yang aktif, dan berapa lama pesanan itu sudah ada. Penonton tidak bisa melihatnya, dan kamu sendiri mungkin lupa menyebutnya. Rekaman yang tampak lengkap justru menyembunyikan bagian yang paling ingin kamu ketahui.') },
      { id: 'tanda', title: 'Tanda kamu sedang membela diri', body:
        ul('Kamu mencoba langkah yang sama tiga kali, dengan data yang sama, berharap hasilnya semakin meyakinkan.',
          'Kamu menulis “coba dimuat ulang” sebelum tahu perangkat apa yang dipakai pelapor.',
          'Kata “kok” muncul di balasanmu. “Di sini bisa kok.”',
          'Kamu belum pernah melihat layar pelapor, tetapi sudah menduga ia salah tekan.') +
        p('Semua ini reaksi yang manusiawi. Laporan terasa seperti tuduhan, dan rekaman terasa seperti alibi. Cukup sadari bahwa kamu sedang mengumpulkan alibi, lalu gunakan tenaga yang sama untuk mencari perbedaan.') },
      { id: 'sepuluh', title: 'Sepuluh menit mencari perbedaan', body:
        story('Urutan yang cukup singkat', 'Waktunya contoh. Setiap langkah mempersempit jarak antara dua layar.',
          { at: 'Menit 0–1', title: 'Akui kejadiannya', text: 'Balas bahwa kamu percaya statusnya diam di sana, dan sedang mencari bedanya.' },
          { at: 'Menit 1–4', title: 'Minta satu contoh', text: 'Nomor pesanan, jam kejadian, dan foto layar. Foto lebih cepat daripada penjelasan.' },
          { at: 'Menit 4–7', title: 'Buka pesanan itu', text: 'Lihat data yang sama dengan kasir, jangan data contohmu.', tag: 'titik balik' },
          { at: 'Menit 7–9', title: 'Catat bedanya', text: 'Peran akun, cabang, versi aplikasi, umur pesanan.' },
          { at: 'Menit 10', title: 'Beri jalan sementara', text: 'Pelanggan di depan kasir harus tetap bisa mengambil cuciannya.', mood: 'up' }) +
        p('Pada contoh laundry, menit ketujuh memperlihatkan bahwa pesanan itu dibuat di cabang lain dan dititipkan. Akun kasir hanya boleh mengubah pesanan cabangnya sendiri. Server menolak, tetapi layar tidak mengatakan apa-apa. Di laptopmu kamu masuk sebagai pemilik, yang boleh mengubah segalanya.',
          'Sekarang ada dua hal untuk dikerjakan: menampilkan penolakan itu di layar, dan memutuskan apakah pesanan titipan memang boleh diubah cabang penerima. Yang kedua perlu ditanyakan kepada pemilik usaha. Tidak satu pun dari keduanya akan terlihat dari rekaman yang tadi hampir kamu kirim.') },
      { id: 'balasan', title: 'Balasan yang membuat orang mau membantu', body:
        quote('“Aku percaya statusnya diam di sana. Di tempatku berubah, jadi pasti ada yang berbeda dan aku mau menemukannya. Boleh kirim foto layarnya dan nomor pesanannya? Untuk pelanggan yang menunggu, cuciannya bisa diserahkan dulu, statusnya kubereskan dari sini.”') +
        p('Kalimat pertama melakukan pekerjaan terbesar. Pelapor yang merasa dipercaya akan mengirim detail. Pelapor yang merasa diragukan akan mengirim bantahan, atau diam.',
          'Rekamanmu boleh tetap dikirim setelah itu, dengan peran yang berbeda: “Ini yang muncul di tempatku. Di layarmu, bagian mana yang tidak sama?” Banyak orang lebih mudah menunjuk perbedaan daripada menjelaskan dari nol.') },
      { id: 'kecuali', title: 'Kapan rekaman memang cukup', body:
        p('Kadang pelapor mencari tombol yang sudah dipindahkan, atau belum tahu ada langkah konfirmasi. Rekaman singkat adalah jawaban yang ramah untuk itu. Tetap catat kejadiannya. Kalau tiga kasir membutuhkan video yang sama, layarnya yang perlu diperjelas.',
          'Untuk selebihnya, simpan video itu sebagai separuh dari sebuah perbandingan. Separuh lainnya ada di layar orang yang melapor, dan sepuluh menitmu paling berguna bila dipakai untuk melihat ke sana.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w04-09-dunia-uji-terlalu-rapi',
    title: 'Laptop Programmer adalah Dunia yang Terlalu Rapi',
    excerpt: 'Data sedikit, jaringan cepat, pengguna satu orang yang hafal alurnya. Kenali empat kerapian yang menyembunyikan masalah dan cara mengacaukannya sedikit.',
    tags: ['Pengujian', 'Data uji'],
    lead: 'Dapur contoh di toko mebel selalu tampak lapang. Tidak ada piring kotor, tidak ada anak yang menarik laci, dan kulkasnya kosong. Laptopmu menyimpan versi seperti itu dari produkmu.',
    sections: [
      { id: 'prinsip', title: 'Percobaan hanya berlaku di keadaannya', body:
        p('Setiap percobaan membawa keadaan: data apa yang ada, seberapa cepat jaringannya, siapa yang menekan, dan apa yang terjadi sebelumnya. Hasilnya berlaku untuk keadaan itu dan keadaan yang benar-benar mirip dengannya.',
          'Prinsip ini terdengar sepele sampai kamu memperhatikan betapa seragamnya keadaan di laptopmu. Kamu bisa mencoba fitur transfer bank seratus kali dan tetap hanya punya satu jenis bukti, karena seratus percobaan itu memakai rekening, saldo, dan urutan yang sama. ' + b('Mengulang tidak menambah bukti. Mengubah keadaan yang menambahnya.')) },
      { id: 'empat', title: 'Empat kerapian yang menipu', body:
        hub('Yang rapi di laptopmu', 'Setiap kerapian menyembunyikan satu jenis masalah.', 'Laptopmu', 'semuanya berjalan',
          ['Data', 'Sedikit, baru, dan lengkap terisi'],
          ['Jaringan', 'Cepat dan tidak pernah putus'],
          ['Pengguna', 'Satu orang yang hafal alurnya'],
          ['Waktu', 'Selalu sekarang, selalu jam kerja']) +
        p(b('Data.') + ' Rekening di laptopmu punya lima transaksi. Rekening pedagang pasar punya ribuan, termasuk transaksi bertahun-tahun lalu dengan kolom yang dulu belum ada.',
          b('Jaringan.') + ' Server uji berada di komputer yang sama, jadi jawabannya datang seketika. Pengguna menekan Kirim, menunggu, ragu, lalu menekan sekali lagi.',
          b('Pengguna.') + ' Kamu tahu bahwa nomor rekening harus tanpa spasi. Orang yang menyalinnya dari pesan akan menempelkannya lengkap dengan spasi dan nama bank.',
          b('Waktu.') + ' Kamu mencoba pukul dua siang. Transfer pukul 23.59 yang tercatat keesokan harinya tidak pernah lewat di hadapanmu.') },
      { id: 'kenapa', title: 'Kenapa kerapian itu terbentuk sendiri', body:
        p('Tidak ada yang sengaja membuat data uji yang menipu. Kamu menulis data secukupnya supaya fiturnya bisa berjalan, dan itu cara kerja yang wajar. Data contoh lahir dari bayanganmu tentang fitur, sehingga ia hanya berisi keadaan yang sudah kamu pikirkan.',
          'Di sinilah lingkarannya. Kode ditulis dari satu bayangan, data uji ditulis dari bayangan yang sama, lalu keduanya saling membenarkan. Kalau kamu lupa bahwa nama orang bisa hanya satu kata, kodemu mewajibkan nama belakang dan data ujimu selalu punya nama belakang. Semuanya hijau.',
          'Jalan keluarnya adalah meminjam bayangan orang lain. Tanyakan kepada petugas layanan nasabah tentang rekening paling rumit yang pernah mereka tangani, lalu tiru bentuknya. Lima menit bercerita dengan mereka biasanya memberi bahan yang tidak akan kamu karang sendiri.') },
      { id: 'katering', title: 'Hal yang sama terjadi di dapur katering', body:
        p('Seorang juru masak mencoba resep baru untuk empat porsi di rumah. Rasanya pas. Ketika dimasak untuk tiga ratus tamu, kuahnya tidak kunjung mendidih, bumbu tidak merata, dan nasi yang matang pertama sudah dingin ketika yang terakhir selesai.',
          'Resepnya tidak salah. Percobaan empat porsi memang tidak bisa berbicara tentang panci besar, waktu tunggu, dan tangan yang berbeda-beda. Katering yang berpengalaman melakukan uji di tengah: lima puluh porsi, di dapur yang akan dipakai, dengan orang yang akan memasak. Belum sama dengan hari pernikahan, tetapi sudah cukup kacau untuk memperlihatkan masalahnya.') },
      { id: 'pilih', title: 'Kekacauan mana yang dibawa lebih dulu', body:
        p('Kamu tidak punya waktu untuk semua kemungkinan. Pilih kekacauan yang sering terjadi dan mahal kalau salah. Untuk transfer bank, perbandingannya bisa seperti ini:') +
        dots('Yang layak dicoba lebih dulu', 'Penilaian kasar untuk contoh transfer bank, tanpa pengukuran.',
          ['Menekan Kirim dua kali', 5, 'Sering terjadi, uang bisa keluar dua kali.'],
          ['Sinyal putus setelah menekan', 5, 'Orang tidak tahu uangnya terkirim atau belum.'],
          ['Nomor ditempel dengan spasi', 3, 'Sering, tetapi akibatnya hanya menjengkelkan.'],
          ['Rekening berisi ribuan transaksi', 3, 'Halaman lambat bagi pelanggan lama.'],
          ['Tahun kabisat', 1, 'Jarang tersentuh oleh fitur ini.']) +
        p('Urutannya akan berubah untuk fitur lain. Pada aplikasi arisan yang menghitung jatuh tempo, tanggal naik ke atas dan panjang riwayat mungkin turun.') },
      { id: 'retak', title: 'Batas dari prinsip ini', body:
        p('Kekacauan yang berlebihan juga merusak. Data uji yang seluruhnya berisi kasus ekstrem membuat kegagalan sulit dibaca: kamu tidak tahu nama panjang, sinyal, atau tanggalnya yang menyebabkan masalah. Tambahkan satu keanehan setiap kali supaya penyebabnya terang.',
          'Jangan juga menyalin data pelanggan asli ke laptop demi terlihat nyata. Laptop bisa hilang, dan data itu tidak dititipkan untuk keperluan percobaan. Buat data palsu dengan ' + b('bentuk') + ' yang sama: panjang nama, jumlah baris, kolom kosong. Bentuk itulah yang menguji kodemu, sedangkan identitas orangnya tidak menambah apa-apa.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w04-10-tidak-bisa-diulang-berarti-bug-palsu',
    title: 'Mitos: Tidak Bisa Diulang Berarti Tidak Ada Bug',
    excerpt: 'Label “tidak bisa direproduksi” sering dipakai untuk menutup laporan. Padahal artinya hanya satu: kondisi yang memunculkannya belum kamu temukan.',
    tags: ['Debugging', 'Pengujian'],
    lead: 'Mobilmu berbunyi aneh setiap pagi, lalu diam begitu sampai di bengkel. Montir yang baik tidak akan berkata bunyinya tidak ada. Ia akan bertanya, “Pagi hari, mesinnya masih dingin ya?”',
    sections: [
      { id: 'terasa-benar', title: 'Dari mana keyakinan ini datang', body:
        p('Programmer terbiasa dengan mesin yang patuh. Masukan yang sama menghasilkan keluaran yang sama. Dari situ muncul kesimpulan yang tampak logis: aku melakukan hal yang sama, hasilnya baik-baik saja, jadi laporannya keliru.',
          'Lubangnya ada pada kata “sama”. Kamu mengulang langkah yang ditulis pelapor, padahal keadaan yang memengaruhi program jauh lebih banyak daripada langkah yang terlihat. Pelapor tidak menulis zona waktunya karena ia tidak tahu itu penting.',
          'Label “tidak bisa direproduksi” juga memberi kelegaan. Ia terdengar teknis dan netral, dan tiketnya bisa ditutup tanpa ada yang merasa bersalah.',
          'Padahal kalau dibaca harfiah, label itu hanya bercerita tentang percobaanmu. Ia menyebut apa yang gagal kamu lakukan, dan tidak mengatakan apa pun tentang apa yang dialami pelapor.') },
      { id: 'contoh', title: 'Jam jemputan yang bergeser', body:
        p('Misalkan ada aplikasi antar-jemput karyawan. Seorang pengguna di Makassar melapor bahwa jemputan pukul 07.00 tertulis pukul 06.00 di HP-nya. Kamu di Jakarta mencobanya berkali-kali dan jamnya selalu tepat.',
          'Penyebab yang mungkin: jadwal disimpan sebagai pukul 07.00 waktu setempat tanpa keterangan zona, lalu salah satu bagian aplikasi menganggapnya waktu Jakarta atau mengubahnya sekali lagi. Selama kamu mencoba dari Jakarta, kedua kesalahan itu saling tidak terlihat. Mau diulang berapa kali pun hasilnya akan tetap benar.',
          'Laporan itu tidak langka bagi orang Makassar. Ia terjadi setiap pagi, pada semua orang di sana.') },
      { id: 'biaya', title: 'Harga dari label itu', body:
        table(['Yang terjadi', 'Akibatnya'],
          ['Tiket ditutup “tidak bisa direproduksi”', 'Laporan kedua dan ketiga tidak dihubungkan'],
          ['Pelapor merasa tidak dipercaya', 'Ia mencari jalan lain dan berhenti mengabari'],
          ['Masalahnya tetap berjalan', 'Terlihat lagi saat sudah menimpa banyak orang'],
          ['Tim menganggap areanya aman', 'Fitur baru dibangun di atas perilaku yang salah']) +
        p('Bug yang sulit diulang sering justru yang mahal: dua orang mengubah data yang sama, tugas yang berjalan tengah malam, pembayaran yang dibalas terlambat. Semuanya bergantung pada waktu, dan waktu adalah hal yang paling jarang ditulis dalam laporan.') },
      { id: 'ganti', title: 'Kesimpulan yang lebih aman', body:
        p('Ganti “tidak bisa diulang” dengan ' + b('“kondisinya belum sama”') + '. Kalimat ini menunjuk pekerjaan berikutnya, yaitu mencari kondisi yang berbeda. Persempit dengan membagi kemungkinan, satu pertanyaan sekali jalan.') +
        halve('Mempersempit laporan dari Makassar', 'Angkanya contoh jumlah kemungkinan. Setiap pertanyaan membuang sebagian besar dugaan.',
          [16, 'Semua dugaan: perangkat, versi, data, lokasi'],
          [8, 'Rekan satu kota mengalami hal serupa, jadi bukan HP-nya'],
          [4, 'Versi aplikasinya sama dengan milikmu'],
          [2, 'Di layar admin jamnya benar, berarti salah saat ditampilkan'],
          [1, 'Zona waktu HP diubah, bug muncul di mejamu']) +
        p('Langkah terakhir memuaskan karena kamu berhenti berdebat. Bug itu sekarang ada di layarmu, bisa diperbaiki, dan bisa dijaga dengan pengujian otomatis.') },
      { id: 'balas', title: 'Yang ditanyakan kepada pelapor', body:
        quote('“Di tempatku belum muncul, jadi pasti ada yang berbeda. Boleh ceritakan apa yang kamu lakukan tepat sebelum itu, jam berapa, dan pakai HP apa? Apakah teman di dekatmu mengalaminya juga?”') +
        p('Pertanyaan soal teman sering dilewatkan, padahal jawabannya memotong banyak kemungkinan dalam satu kali balas. Tanyakan juga apakah masalahnya masih terjadi sekarang. Kalau ya, minta foto layar sebelum ia mencoba memuat ulang.',
          'Jika tetap buntu, tinggalkan alat pencatat. Tambahkan catatan di sekitar bagian yang dicurigai, misalnya waktu yang diterima dan zona yang dipakai, tanpa menyimpan data pribadi. Laporan berikutnya akan datang membawa petunjuk.') },
      { id: 'benar', title: 'Kapan boleh ditutup', body:
        p('Mitos ini ada benarnya. Sebagian laporan memang salah paham, terjadi pada versi yang sudah diperbaiki, atau berasal dari gangguan sesaat di layanan lain. Menahan semua laporan selamanya akan menenggelamkan yang penting.',
          'Tutuplah dengan jujur dan dengan pintu yang terbuka. Tulis apa saja yang sudah dicoba, kondisi apa yang belum sempat ditiru, dan apa yang akan membuatmu membukanya kembali. Misalnya: “Sudah dicoba di dua versi Android, zona waktu Jakarta dan Makassar. Belum muncul lagi selama dua minggu. Dibuka kembali kalau ada laporan dengan nomor perjalanan.”',
          'Dibandingkan label pendek tadi, catatan semacam ini membuat laporan berikutnya mulai dari tengah jalan. Orang yang membacanya tahu persis kondisi mana yang tersisa untuk dicurigai.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w04-11-data-uji-berantakan',
    title: 'Membuat Data Uji yang Sengaja Berantakan',
    excerpt: 'Empat baris data yang tidak rapi bisa menemukan masalah yang lolos dari puluhan percobaan. Ikuti contoh lengkapnya untuk penyewaan lapangan futsal.',
    tags: ['Data uji', 'Pengujian'],
    lead: 'Pengguna di data ujimu mungkin bernama Test, Test2, dan asdf. Mereka sopan, tidak pernah berebut, dan tidak pernah terlambat. Sudah waktunya mereka punya tetangga yang lebih merepotkan.',
    sections: [
      { id: 'contoh', title: 'Kasus yang kita pakai', body:
        p('Aplikasi penyewaan lapangan futsal. Orang memilih lapangan dan jam, membayar uang muka, lalu datang bermain. Penjaga lapangan melihat jadwal hari ini dari tablet. Kamu baru menambahkan fitur ubah jadwal dan di laptopmu semuanya lancar.',
          'Data ujimu berisi satu penyewa dan satu pesanan untuk besok sore. Kita akan menambah empat keadaan, satu per satu, lalu mengulang fitur yang sama.') },
      { id: 'empat', title: 'Empat tamu yang merepotkan', body:
        table(['Tamu', 'Contohnya', 'Yang biasanya ketahuan'],
          ['Dua orang, satu barang', 'Dua regu mengincar Lapangan A pukul 19.00', 'Pesanan bertabrakan'],
          ['Yang lewat tenggat', 'Pesanan kemarin yang belum dibayar', 'Jadwal lama masih bisa diubah'],
          ['Nama yang panjang', 'Regu dengan nama lebih dari 60 huruf', 'Tombol terdorong keluar layar'],
          ['Peran yang berbeda', 'Penjaga lapangan, bukan penyewa', 'Tombol muncul untuk orang yang salah']) +
        p('Alasan memilih empat ini sederhana. Masing-masing menyerang anggapan yang berbeda: bahwa pengguna sendirian, bahwa waktu tidak berjalan, bahwa isian selalu pendek, dan bahwa semua orang adalah pemilik data.',
          'Tambahkan satu tamu setiap kali, lalu coba lagi. Kalau keempatnya masuk bersamaan dan layar menjadi kosong, kamu harus menebak siapa penyebabnya.') },
      { id: 'skrip', title: 'Tulis sebagai skrip', body:
        p('Kalau datanya diketik tangan lewat layar, ia akan hilang saat basis data dikosongkan dan tidak pernah sampai ke rekanmu. Simpan sebagai skrip yang bisa dijalankan ulang. Bentuknya kira-kira begini, sesuaikan dengan alatmu:') +
        pre(`const jam = 60 * 60 * 1000;
const besok19 = pukul(1, 19);   // besok, 19.00
const kemarin = pukul(-1, 19);  // kemarin, 19.00

await kosongkanDataUji();       // hanya basis data lokal!

await buatAkun('regu-a', 'penyewa', 'Regu A');
await buatAkun('regu-b', 'penyewa', 'Regu ' + 'Panjang '.repeat(10));
await buatAkun('penjaga', 'penjaga', 'Penjaga');

await pesan('regu-a', 'Lapangan A', besok19, 'lunas');
await pesan('regu-b', 'Lapangan A', besok19 + jam, 'lunas');
await pesan('regu-a', 'Lapangan B', kemarin, 'belum bayar');`) +
        p('Dua detail patut ditiru. Waktunya dihitung dari hari ini, sehingga “kemarin” tetap kemarin walaupun skripnya dijalankan bulan depan. Dan ada pengaman pada ' + c('kosongkanDataUji') + ': fungsi itu harus menolak berjalan bila alamat basis datanya milik server sungguhan. Tulis pengamannya sebelum menulis sisanya.') },
      { id: 'ulang', title: 'Ulangi fitur yang sudah kamu sebut selesai', body:
        p('Jalankan skrip, lalu coba ubah jadwal dengan data baru itu. Berikut contoh temuan yang masuk akal:') +
        ol('Regu A memindahkan pesanannya ke pukul 20.00. Jam itu milik Regu B, dan aplikasi menerimanya. ' + b('Tabrakan.'),
          'Regu A membuka pesanan kemarin dan memindahkannya ke pekan depan tanpa pernah membayar.',
          'Di layar HP, nama Regu B menutupi tombol Simpan.',
          'Penjaga membuka halaman yang sama dan melihat tombol Ubah, padahal ia seharusnya hanya melihat jadwal.') +
        screens('Tiga layar yang perlu ada setelahnya', 'Contoh keadaan yang tidak pernah terlihat selama datanya rapi.',
          { name: 'Bentrok', state: 'error', text: 'Pukul 20.00 sudah dipesan', button: 'Pilih jam lain' },
          { name: 'Kosong', state: 'empty', text: 'Tidak ada jam tersisa besok', button: 'Lihat lusa' },
          { name: 'Berhasil', state: 'ok', text: 'Pindah ke 21.00, Lapangan A' }) +
        p('Untuk temuan pertama, ingat bahwa pemeriksaan di layar saja belum cukup. Dua regu bisa menekan Simpan hampir bersamaan, jadi penjaga terakhirnya harus ada di sisi server atau aturan basis data.') },
      { id: 'daftar', title: 'Daftar untuk fiturmu sendiri', body:
        checks('Data uji yang cukup berantakan',
          'Dua akun menginginkan barang atau waktu yang sama',
          'Satu data sudah lewat tenggat atau kedaluwarsa',
          'Satu isian sangat panjang, dan satu isian pilihan yang kosong',
          'Satu akun dengan peran berbeda',
          'Tanggal dihitung dari hari ini',
          'Skrip menolak berjalan di server sungguhan',
          'Seorang rekan sudah berhasil menjalankannya dari awal') },
      { id: 'rawat', title: 'Merawatnya tanpa menjadi beban', body:
        p('Jangan mencoba memikirkan semua keanehan hari ini. Tambahkan satu baris setiap kali ada laporan yang lolos. Dengan begitu isi skripnya tumbuh dari kejadian nyata, dan setiap baris punya alasan untuk berada di sana. Tulis alasannya sebagai komentar pendek.',
          'Jaga juga agar tetap kecil. Skrip yang butuh lima menit untuk berjalan akan dihindari orang. Kalau kamu perlu ribuan baris untuk menguji kecepatan, pisahkan menjadi skrip kedua yang dijalankan sesekali.',
          'Mulailah dari fitur terakhir yang kamu tutup. Tambahkan satu regu lagi yang menginginkan lapangan yang sama, dan lihat apakah kata selesai masih bertahan.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w04-12-beda-laptop-dan-dunia-nyata',
    title: 'Apa Bedanya Laptopmu dengan HP Orang yang Memakainya?',
    excerpt: 'Ingat lagi terakhir kali kamu berkata “di tempatku bisa”. Enam pertanyaan untuk menemukan perbedaan yang paling sering lolos dari perhatianmu.',
    tags: ['Refleksi diri', 'Pengujian'],
    lead: 'Setiap orang yang pernah menulis program punya cerita tentang perbedaan sepele yang memakan waktu setengah hari. Satu spasi, satu versi, satu jam yang bergeser. Punyamu apa?',
    sections: [
      { id: 'ingat', title: 'Mulai dari satu kejadian', body:
        p('Pilih kejadian terakhir ketika fiturmu berjalan di mejamu dan gagal di tangan orang lain. Tulis dua hal: apa bedanya, dan berapa lama kamu mencarinya. Tidak perlu tepat, perkiraan sudah cukup.',
          'Supaya ada pegangan, bayangkan aplikasi absensi pegawai. Pegawai menekan Masuk di depan kantor, aplikasi mengambil lokasi, dan jamnya tercatat. Di meja pengembang, lokasinya selalu tepat dan izinnya sudah lama diberikan. Di gerbang, orang memakai HP lama, baterainya sekarat, dan izin lokasi pernah ditolak karena ia curiga.',
          'Pengembangnya mungkin sudah mencoba tombol itu puluhan kali. Pegawai di gerbang hanya mencobanya sekali, sambil melihat jam yang terus mendekati batas terlambat.') },
      { id: 'pertanyaan', title: 'Enam perbedaan untuk diperiksa', body:
        p('Jawab untuk fitur yang sedang kamu kerjakan sekarang. Kalau jawabannya “tidak tahu”, tulis itu apa adanya.') +
        ol(b('Data:') + ' berapa banyak isi akunmu dibandingkan akun pengguna yang paling lama?',
          b('Perangkat:') + ' HP apa yang paling tua di antara pemakaimu, dan kapan kamu terakhir memegangnya?',
          b('Jaringan:') + ' apa yang tampil di layar selama lima detik pertama ketika sinyal lemah?',
          b('Izin dan peran:') + ' apakah kamu mencoba sebagai pemilik yang boleh melakukan segalanya?',
          b('Riwayat:') + ' apakah kamu pernah mencoba dari pemasangan baru, tanpa sisa data lama?',
          b('Suasana:') + ' sambil apa orang memakainya? Duduk tenang, atau berdiri di gerbang sambil memegang helm?') },
      { id: 'membaca', title: 'Membaca jawabanmu', body:
        p('Hitung berapa kali kamu menulis “tidak tahu” atau “belum pernah”. Jumlah itu menunjukkan luas daerah yang belum kamu lihat, dan hampir semua orang punya beberapa.') +
        table(['Yang paling banyak kosong', 'Artinya', 'Cara murah mengisinya'],
          ['Data dan riwayat', 'Kamu hidup di akun yang selalu segar', 'Buat satu akun uji yang gemuk, satu yang baru dipasang'],
          ['Perangkat dan jaringan', 'Kamu menguji di alat kerja yang bagus', 'Pinjam satu HP lama selama satu sore'],
          ['Izin dan peran', 'Kamu selalu masuk sebagai orang yang paling berkuasa', 'Masuk sebagai pemakai biasa sebagai kebiasaan'],
          ['Suasana', 'Kamu belum pernah melihat tempatnya', 'Tanyakan kepada satu pemakai di mana ia membukanya']) +
        p('Kalau semua terisi, periksa sumbernya. Apakah kamu tahu karena pernah melihat, atau karena menduga dengan yakin?') },
      { id: 'sepele', title: 'Kenapa yang sepele paling lama ditemukan', body:
        p('Perbedaan besar cepat terlihat. Server mati, semua orang tahu. Perbedaan kecil bersembunyi karena kamu tidak menganggapnya sebagai perbedaan. Kamu bahkan tidak menyebutnya ketika menceritakan masalahnya kepada rekan.') +
        iceberg('“Absennya gagal”', 'Bagian bawah jarang disebut pelapor karena ia tidak tahu itu berpengaruh.', 'Tombol Masuk tidak merespons',
          'Jam HP diatur manual dan terlambat', 'Mode hemat baterai menahan lokasi', 'Izin lokasi pernah ditolak', 'Aplikasi belum diperbarui berbulan-bulan') +
        p('Lihat lagi kejadian yang kamu tulis di awal. Apakah perbedaannya termasuk hal yang sempat kamu anggap tidak mungkin? Kalau iya, catat anggapan itu. Orang cenderung mengulang anggapan yang sama pada fitur lain.') },
      { id: 'pola', title: 'Cari kebiasaanmu sendiri', body:
        p('Sekarang ingat dua kejadian lain yang serupa, dan beri masing-masing satu label dari enam perbedaan tadi. Dengan tiga label kamu mungkin sudah melihat kecenderungan. Ada orang yang selalu tersandung zona waktu. Ada yang selalu lupa mencoba sebagai pemakai biasa.',
          'Kecenderungan itu berguna karena jumlahnya sedikit. Kamu tidak perlu waspada terhadap segala hal, cukup satu titik butamu yang paling rajin muncul. Tulis dalam bentuk kalimat: “Aku sering lupa bahwa ___.” Tempel di tempat yang kamu lihat sebelum menutup pekerjaan.',
          'Jika ketiga labelnya berbeda, itu juga wajar. Artinya kamu lebih terbantu oleh data uji bersama daripada oleh pengingat pribadi.') },
      { id: 'langkah', title: 'Satu hal untuk dicoba', body:
        p('Ambil satu “tidak tahu” dari daftarmu, yang paling mudah diisi, lalu isi sebelum fitur ini kamu nyatakan selesai. Untuk aplikasi absensi, pilihannya bisa sesederhana mencabut izin lokasi di HP sendiri dan melihat apa yang dikatakan layarnya.',
          'Mungkin layarnya sudah menjelaskan dengan baik. Kamu menutup satu keraguan dan lanjut bekerja. Mungkin juga layarnya diam saja, persis seperti yang dialami pegawai di gerbang selama ini. Dua hasil itu sama berharganya, dan keduanya hanya bisa kamu dapat dengan keluar sebentar dari dunia yang sudah kamu atur sendiri.') },
    ],
  },
];
