import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, dots, halve, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w25-13-tambalan-yang-menyembunyikan-sisa',
    title: 'Tambalan yang Mengecilkan Bug Sampai Tak Terlihat',
    excerpt: 'Satu angka tujuh membereskan laporan ratusan toko dan menyisakan beberapa yang tetap salah. Kenapa sisa kecil itu lebih sulit ditemukan.',
    tags: ['Debugging', 'Zona waktu'],
    lead: 'Satu saset kopi terjual pukul 00.25 di sebuah warung di Makassar. Harganya seribu rupiah. Di laporan aplikasi, kopi itu terjual kemarin.',
    sections: [
      { id: 'kopi', title: 'Seribu rupiah di halaman yang salah', body:
        p('Kamu merawat aplikasi pembukuan toko. Server menyimpan semua waktu dalam UTC, satu patokan yang sama untuk semua orang. Itu kebiasaan yang baik. Beberapa minggu lalu ada laporan harian yang meleset, sebab server memotong hari menurut jam UTC. Toko di Jakarta yang melayani pembeli sebelum pukul tujuh pagi mendapati penjualannya masuk ke hari sebelumnya.',
          'Perbaikanmu waktu itu satu baris. Waktunya digeser tujuh jam dulu, baru diambil tanggalnya:') +
        pre("WHERE DATE(waktu + INTERVAL '7 hours') = :tanggal") +
        p('Toko pelapor langsung benar. Sekarang sebuah warung 24 jam di Makassar melapor kurang seribu. Kamu menghitung struknya dan menemukan kopi saset itu.') +
        p('Pemilik warung itu tidak salah hitung. Tepat tengah malam ia membalik halaman buku tulisnya, dan pembeli kopi menjadi baris pertama di halaman yang baru.') },
      { id: 'hitung', title: 'Menghitung ulang dengan jari', body:
        p('Makassar memakai WITA, delapan jam di depan UTC. Ikuti perjalanan satu struk:') +
        fig('Perjalanan kopi pukul 00.25', 'Kotak terakhir seharusnya berbunyi 00.25 tanggal 12. Kurang satu jam, dan kehilangan satu hari.',
          row(node('Di warung', '12 Juni, 00.25 WITA'), arr('−8 jam'), node('Di server', '11 Juni, 16.25 UTC'), arr('+7 jam'), node('Di laporan', '11 Juni, 23.25', true))) +
        p('Setiap penjualan antara pukul 00.00 dan 00.59 akan jatuh ke hari yang salah. Pada pukul 01.00 hasil gesernya tepat 00.00, dan laporan kembali benar. Jadi bug ini punya jendela satu jam, hanya di toko WITA, hanya kalau tokonya buka tengah malam.',
          'Di Jayapura, yang memakai WIT, jendelanya dua jam. Kalau suatu hari ada toko di sana yang buka larut, sisanya akan sedikit lebih besar.') },
      { id: 'kecil', title: 'Bug yang mengecil naik tingkat kesulitannya', body:
        p('Sebelum ditambal, bug ini mudah ditemukan. Banyak toko melayani pembeli sebelum pukul tujuh pagi, jadi laporan datang dari berbagai arah. Setelah ditambal, hampir semuanya sembuh. Yang tersisa hanya kombinasi yang jarang.') +
        halve('Siapa saja yang masih terkena', 'Angka contoh untuk 400 toko. Tambalan memotong jumlahnya, dan penyebabnya tetap satu.',
          [400, 'Semua toko, hari dipotong menurut UTC'],
          [120, 'Yang buka sebelum pukul tujuh pagi, sebelum ditambal'],
          [6, 'Yang di luar WIB dan buka lewat tengah malam, setelah ditambal']) +
        p('Enam toko dari 400 mudah dianggap kasus aneh. Selisihnya kecil, tidak setiap hari, dan pemiliknya mungkin mengira dirinya salah hitung. Kalau kamu menerima laporan salah satunya, sangat wajar kamu menulis tiket baru berjudul “selisih di toko Makassar” tanpa menghubungkannya dengan apa pun.',
          'Itulah ongkos tersembunyi sebuah tambalan: ia mengurangi jumlah korban sekaligus ' + b('mengurangi jumlah saksi') + '. Yang tersisa makin sedikit, makin jarang bersuara, dan makin sulit dipercaya.') },
      { id: 'asal', title: 'Dari mana angka tujuh datang', body:
        p('Angka tujuh diambil dari jam dinding di toko pelapor. Untuk toko itu, angkanya tepat. Kesalahannya terletak pada tempat ia disimpan: di dalam kode yang dipakai semua toko, tanpa keterangan bahwa ia milik satu wilayah.',
          'Coba baca kembali barisnya sebagai orang lain. Tidak ada kata Jakarta, tidak ada kata WIB. Hanya “7 hours”, seolah tujuh adalah sifat bumi. Orang yang menyalinnya ke laporan bulanan tidak punya alasan untuk curiga.') +
        p('Angka seperti ini juga cepat beranak. Ia disalin ke laporan bulanan supaya hasilnya sama dengan laporan harian, lalu ke berkas ekspor supaya sama dengan laporan bulanan. Setiap salinan dibuat dengan niat baik, dan setiap salinan membawa anggapan yang sama tanpa keterangannya.') },
      { id: 'kenali', title: 'Mengenali tambalan dari bentuknya', body:
        p('Tambalan jarang mengaku. Ada beberapa ciri yang membuatnya bisa dikenali:') +
        ul('Ia memuat ' + b('angka atau nama yang diketik tangan') + ': tujuh, “Makassar”, kode satu pelanggan.',
          'Ia bekerja ' + b('setelah') + ' kesalahannya terjadi, menggeser atau menambah supaya hasilnya pas.',
          'Ia benar untuk kasus yang dilaporkan, dan kamu tidak bisa menjelaskan kenapa ia benar untuk yang lain.',
          'Kamu merasa perlu mengulanginya di tempat lain supaya hasilnya konsisten.') +
        p('Satu ciri saja belum membuktikan apa-apa. Tarif pajak juga angka yang diketik. Namun kalau dua atau tiga ciri berkumpul di satu baris, anggap baris itu sebagai catatan bahwa ada informasi yang belum dimiliki aplikasimu.') },
      { id: 'lalu', title: 'Jangan mengganti tujuh dengan delapan', body:
        p('Delapan akan membuat warung Makassar benar, sekaligus menggeser jendela satu jam itu ke toko WIB: penjualan pukul 23.00 sampai 23.59 akan pindah ke hari berikutnya. Kamu hanya memindahkan siapa yang dirugikan.',
          'Untuk hari ini, hitung dulu berapa toko yang berada di luar WIB dan buka lewat tengah malam, lalu beri tahu mereka. Setelah itu barulah pikirkan bentuk yang benar: setiap toko menyimpan zona waktunya, dan laporan membacanya dari sana.',
          'Kadang kamu memang harus menambal. Yang perlu dijaga adalah pertanyaan sesudahnya. Setelah gejala hilang, jangan hanya melihat siapa yang sudah sembuh. Cari siapa yang masih sakit dan sekarang sendirian.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w25-14-struk-lewat-tengah-malam',
    title: 'Struk Lewat Tengah Malam yang Tercatat Kemarin',
    excerpt: 'Selisihnya kecil, jamnya janggal, dan hanya terjadi di satu cabang. Cara mengenali bug zona waktu dalam sepuluh menit, tanpa membuka kode.',
    tags: ['Zona waktu', 'Debugging'],
    lead: 'Apotek 24 jam di Denpasar menutup buku pukul dua belas malam. Kasirnya mengirim foto: satu kotak obat maag terjual pukul 00.10, dan aplikasi menaruhnya di laporan hari sebelumnya.',
    sections: [
      { id: 'momen', title: 'Keluhan yang mudah disepelekan', body:
        p('Sekilas ini soal kecil. Uangnya ada, barangnya ada, cuma harinya yang tertukar. Kamu tergoda membalas, “Besok juga seimbang sendiri, Bu.” Kalau dijumlah dua hari, totalnya memang benar.',
          'Kasir itu tidak bisa menunggu besok. Ia harus mencocokkan uang di laci dengan laporan pada pergantian shift. Selisih satu kotak obat berarti ia harus menjelaskan kekurangan yang tidak pernah terjadi, atau diam-diam menutupnya dari kantong sendiri.') +
        chat('Tiga pertanyaan yang langsung mengerucut', 'Pertanyaan tentang jam dan kota lebih berguna di sini daripada pertanyaan tentang langkah.',
          { who: 'Kamu', text: 'Yang salah tanggal ini terjual jam berapa saja?', me: true },
          { who: 'Kasir', text: 'Cuma yang 00.10. Yang jam dua pagi sudah benar.' },
          { who: 'Kamu', text: 'Cabang lain pernah begini?', me: true },
          { who: 'Kasir', text: 'Kata yang di Surabaya, tidak pernah.' }) },
      { id: 'terjadi', title: 'Yang tersembunyi di dalam jawabannya', body:
        p('Ada tiga keterangan di percakapan itu. Kesalahannya berada tepat di sekitar pergantian hari. Ia hilang sebelum pukul dua pagi. Dan ia tidak terjadi di kota yang jamnya berbeda satu jam dari Denpasar.',
          'Gabungan itu hampir berupa tanda tangan. Bug yang hidup di sekitar tengah malam, punya jendela dengan panjang jam yang bulat, dan bergantung pada kota, hampir selalu berurusan dengan zona waktu. Bandingkan dengan sinkronisasi yang terlambat: ia akan muncul pada jam berapa pun, asal internetnya buruk.') +
        p('Perhatikan bahwa kasir tidak perlu menyebut kata “zona waktu”. Ia hanya menjawab jam dan kota. Penerjemahannya menjadi dugaan teknis adalah bagianmu, dan bagian itu lebih mudah kalau pertanyaannya sederhana.') },
      { id: 'tanda', title: 'Tanda yang bisa dilihat dari luar', body:
        table(['Yang terlihat', 'Kemungkinan besar'],
          ['Salah hanya antara 00.00 dan 00.59', 'Selisih satu jam, misalnya WITA dihitung sebagai WIB'],
          ['Salah antara 00.00 dan 01.59', 'Selisih dua jam, WIT dihitung sebagai WIB'],
          ['Salah dari 00.00 sampai 06.59 di WIB', 'Hari dipotong menurut UTC'],
          ['Salah hanya di HP tertentu', 'Pengaturan jam atau zona di HP itu'],
          ['Tanggal lahir mundur sehari', 'Tanggal tanpa jam ikut digeser zona waktu']) +
        p('Untuk mengisi kolom kiri, kamu butuh dua contoh: transaksi terakhir yang salah dan transaksi pertama yang benar. Jarak di antaranya memberitahumu panjang jendelanya.') +
        p('Kalau kasir hanya bisa memberi satu contoh, mintalah daftar penjualan antara pukul dua belas dan tiga pagi. Batasnya biasanya langsung terlihat dari daftar itu, seperti garis pasang di pantai.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        ol(b('Catat satu transaksi lengkap.') + ' Nomor struk, jam di struk kertas, kota, dan tanggal yang muncul di laporan.',
          b('Lihat waktu yang tersimpan.') + ' Buka baris itu di basis data dan salin apa adanya, termasuk keterangan zonanya. Untuk struk 00.10 di Denpasar, yang benar adalah 16.10 UTC hari sebelumnya.',
          b('Hitung di kertas.') + ' Dari 16.10, tambah berapa jam supaya kembali menjadi 00.10? Delapan. Lalu tambah berapa supaya hasilnya masih kemarin? Tujuh menghasilkan 23.10. Cocok dengan gejalanya.',
          b('Coba satu jam berikutnya.') + ' Transaksi 01.05 tersimpan sebagai 17.05 UTC. Ditambah tujuh menjadi 00.05, harinya benar. Dugaanmu juga menjelaskan mengapa yang jam dua pagi aman.',
          b('Beri kasir pegangan.') + ' Kirim daftar transaksi 00.00 sampai 00.59 supaya ia bisa menutup shift malam ini.') +
        p('Kamu belum membuka satu berkas kode pun. Namun kamu sudah tahu angka yang harus dicari di sana, dan kamu bisa menjelaskan dua kejadian sekaligus: yang salah dan yang benar. Dugaan yang hanya menjelaskan kejadian salah belum cukup kuat.') },
      { id: 'jangan', title: 'Yang sebaiknya tidak kamu lakukan malam itu', body:
        p('Jangan mengubah waktu pada struknya. Data yang tersimpan sudah benar, karena 16.10 UTC dan 00.10 WITA adalah saat yang sama. Kalau kamu memajukannya supaya laporan cocok, struk itu menjadi salah untuk selamanya, dan perbaikan yang sebenarnya nanti akan merusaknya sekali lagi.',
          'Jangan juga meminta kasir menahan transaksi sampai lewat pukul satu. Pembeli obat maag jarang datang karena senggang.') +
        quote('“Uang di laci Ibu benar. Aplikasi salah menaruh tanggal untuk penjualan pukul 00.00 sampai 00.59. Ini daftar struknya untuk malam ini. Sampai diperbaiki, daftar ini saya kirim setiap pukul 01.15.”') },
      { id: 'batas', title: 'Kalau polanya tidak cocok', body:
        p('Ada kejadian yang mirip tetapi berbeda. Banyak usaha memakai hari buku yang sengaja tidak mengikuti tengah malam, misalnya shift malam dianggap milik tanggal ketika shift itu dimulai. Di apotek seperti itu, obat pukul 00.10 memang seharusnya masuk ke hari kemarin, dan yang keliru adalah harapanmu. Tanyakan aturan tutup bukunya sebelum menyebut sesuatu sebagai bug.',
          'Kalau jendelanya tidak bulat, misalnya selalu terlambat 23 menit, curigai jam perangkatnya atau antrean pengiriman. Zona waktu Indonesia bergeser dalam jam penuh, jadi menit yang ganjil menunjuk ke tempat lain.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w25-15-makin-sedikit-korban-makin-gelap',
    title: 'Makin Sedikit Korbannya, Makin Gelap Penyebabnya',
    excerpt: 'Tambalan yang bekerja sebagian mengubah bug umum menjadi kasus aneh. Cara menyadari bahwa beberapa kasus aneh sebenarnya satu keluarga.',
    tags: ['Debugging', 'Cara berpikir'],
    lead: 'Kalau sepuluh orang tidak menerima kode masuk, seluruh tim berdiri. Kalau satu orang yang tidak menerimanya, kalian menyarankan ia menyalakan ulang HP.',
    sections: [
      { id: 'prinsip', title: 'Sembuh sebagian adalah keadaan yang licik', body:
        p('Kita terbiasa membagi bug menjadi dua: masih ada atau sudah hilang. Di antaranya ada keadaan ketiga yang jauh lebih sering terjadi, yaitu berkurang. Perbaikan yang menutup sembilan dari sepuluh kejadian terasa seperti keberhasilan, dan untuk sembilan orang memang begitu.',
          'Prinsipnya: ' + b('jumlah keluhan turun lebih cepat daripada tingkat bahaya penyebabnya') + '. Penyebabnya masih utuh. Yang berubah hanyalah syarat supaya ia terlihat, dan syarat itu kini lebih rumit.') +
        p('Bayangkan tim yang melihat grafik keluhan. Garisnya jatuh tajam, lalu mendatar sedikit di atas nol. Mata kita membaca bagian yang jatuh. Bagian yang mendatar itulah yang masih menyimpan pertanyaan, dan ia tidak akan turun lagi dengan sendirinya.') },
      { id: 'kode', title: 'Contoh: kode masuk yang tidak sampai', body:
        p('Aplikasi dompet digital mengirim kode enam angka lewat SMS. Suatu hari banyak orang mengeluh kodenya datang setelah kedaluwarsa. Tim memperpanjang masa berlaku dari dua menit menjadi lima menit. Keluhan turun drastis, dan pekerjaan dianggap rampung.',
          'Penyebab aslinya: kode dikirim lewat antrean yang sama dengan pesan promosi. Saat promosi dikirim ke banyak orang, kode ikut mengantre. Lima menit cukup untuk promosi kecil. Pada malam gajian, promosinya besar, dan antreannya tujuh menit. Perbaikan yang menyentuh sebabnya adalah memberi kode masuk antrean sendiri, terpisah dari promosi. Tidak ada yang mencarinya, karena keluhannya sudah sepi.') +
        dots('Apa yang berubah setelah ditambal', 'Perbandingan dalam titik, tanpa pengukuran.',
          ['Jumlah orang yang mengeluh', 1, 'Turun jauh. Inilah yang dilihat semua orang.'],
          ['Peluang laporannya dipercaya', 1, 'Ikut turun, sebab kejadiannya jarang.'],
          ['Tingkat kesulitan mengulanginya', 5, 'Perlu malam gajian dan promosi besar.'],
          ['Kerugian bagi yang terkena', 4, 'Tetap sama. Orang tidak bisa memakai uangnya.']) +
        p('Pelapor pada malam gajian mendapat jawaban standar: periksa sinyal, coba lagi. Sekilas masuk akal, sebab yang terkena hanya orang yang meminta kode tepat saat antrean memuncak. Pengguna lain sudah masuk sebelumnya dan tidak butuh kode. Kasusnya terlihat berdiri sendiri, padahal ia anggota terakhir dari keluarga besar yang kemarin baru saja dibereskan.') },
      { id: 'keluarga', title: 'Mengumpulkan keluarga yang tercerai', body:
        p('Kasus sisa jarang memakai nama yang sama. Satu orang menulis “kode tidak masuk”, yang lain “tidak bisa bayar”, yang ketiga “akun terkunci” karena mencoba terlalu sering. Tiga tiket, tiga orang yang mengerjakan, tiga kesimpulan berbeda.',
          'Karena itu, sebelum membuat tiket baru, ajukan satu pertanyaan tambahan: ' + b('apakah gejala ini mirip dengan sesuatu yang pernah kita kurangi?') + ' Kata “kurangi” sengaja dipakai. Orang jarang menghubungkan masalah baru dengan sesuatu yang dianggap selesai, tetapi mudah mengingat hal yang pernah dibuat lebih longgar: batas waktu diperpanjang, percobaan ulang ditambah, ukuran dibatasi.') +
        vs('Dua cara membaca laporan yang tersisa', 'Kasus tunggal', 'Anggota keluarga',
          ['“HP-nya mungkin bermasalah”', '“Jam berapa? Sedang ada promosi?”'],
          ['Tiket baru tanpa tautan', 'Ditautkan ke perpanjangan masa berlaku'],
          ['Ditutup karena tidak terulang', 'Dibiarkan terbuka sampai malam gajian berikutnya']) },
      { id: 'atap', title: 'Hal yang sama pada atap bocor', body:
        p('Atap yang bocor di lima titik memaksa pemilik rumah memanggil tukang. Setelah empat titik diolesi pelapis, tinggal satu tetesan kecil yang hanya muncul ketika hujan disertai angin dari barat. Ember diletakkan, hidup berjalan. Sementara itu, air dari genteng yang bergeser tetap masuk dan merembes ke kayu penyangga.',
          'Lima titik bocor sebenarnya memberi keterangan yang lebih baik daripada satu. Polanya menunjuk ke satu barisan genteng. Dengan mengoles empat di antaranya, pemilik rumah menghemat biaya hari itu dan menghapus peta yang bisa menuntunnya.') +
        p('Tukang yang teliti akan memotret kelima titik itu sebelum mengoles apa pun. Fotonya tidak menghentikan air, tetapi ia menyimpan pola untuk hari ketika atapnya benar-benar dibongkar.') },
      { id: 'jaga', title: 'Menjaga agar sisa tetap terlihat', body:
        p('Kamu tetap boleh menambal. Tiga kebiasaan kecil membuat sisanya tidak lenyap dari pandangan:') +
        ul(b('Catat jumlah sebelum dan sesudah.') + ' “Dari sekitar 80 keluhan sehari menjadi 3” jauh lebih jujur daripada “sudah beres”. Angka tiga itu mengundang pertanyaan.',
          b('Ukur penyebabnya, selain keluhannya.') + ' Pada contoh tadi, catat berapa lama kode mengantre. Angka itu tetap buruk walau keluhannya sepi.',
          b('Tulis syarat kemunculan berikutnya.') + ' “Akan terlihat lagi kalau antrean lebih dari lima menit.” Saat laporan malam gajian datang, kalimat itu yang mempertemukan keduanya.') },
      { id: 'retak', title: 'Ketika sisa memang tidak berhubungan', body:
        p('Hati-hati jangan sampai semua keluhan dijadikan satu keluarga. Dari tiga orang yang tersisa, mungkin satu memang salah mengetik nomornya, dan satu lagi memblokir pengirim SMS. Kelompokkan karena ada mekanisme yang sama dan bisa diuji, jangan hanya karena kata-katanya serupa.',
          'Ada juga saatnya sisa itu diterima dengan sadar. Tidak semua sistem bisa mengantar pesan kepada setiap orang setiap saat, karena sebagian jalurnya milik pihak lain. Sediakan jalan kedua, misalnya kode dari aplikasi autentikator, lalu berhenti mengejar. Yang membedakannya dari mengabaikan adalah kamu tahu berapa jumlahnya, kenapa terjadi, dan ke mana mereka bisa pergi.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w25-16-indonesia-punya-tiga-jam',
    title: 'Mitos: Tambah Tujuh Jam, Urusan Waktu Beres',
    excerpt: 'Tujuh jam tepat untuk Jakarta dan keliru untuk Makassar serta Jayapura. Kenapa angka ini terus ditulis, dan apa yang sebaiknya disimpan.',
    tags: ['Zona waktu', 'Basis data'],
    lead: 'Ujian daring dibuka pukul 08.00 waktu setempat. Siswa di Jayapura menunggu di depan layar selama dua jam, sebab bagi server, seluruh Indonesia tinggal di Jakarta.',
    sections: [
      { id: 'asal', title: 'Kenapa angka tujuh terasa wajar', body:
        p('Mitos ini jarang lahir dari ketidaktahuan. Hampir semua programmer di Indonesia tahu ada WIB, WITA, dan WIT. Angka tujuh tetap ditulis karena pada saat menulisnya, semua yang terlihat memang berada di WIB: jam di laptop, jam rekan sebelah, jam pelanggan pertama, dan jam pada data uji.',
          'Lalu angka itu lulus percobaan. Kamu menggeser tujuh jam, membuka layar, dan jamnya cocok dengan jam dinding. Tidak ada hal di ruanganmu yang bisa membantahnya. Pembantahnya tinggal ribuan kilometer dari sana, dan belum mendaftar.') +
        table(['Zona', 'Selisih dari UTC', 'Contoh kota', 'Nama IANA'],
          ['WIB', '+7', 'Jakarta, Medan, Pontianak', c('Asia/Jakarta')],
          ['WITA', '+8', 'Makassar, Denpasar, Balikpapan', c('Asia/Makassar')],
          ['WIT', '+9', 'Jayapura, Ambon', c('Asia/Jayapura')]) +
        p('Menariknya, orang di Jayapura jarang membuat mitos ini. Sejak kecil mereka terbiasa menambah dua jam pada jadwal siaran televisi. Bagi mereka, selisih itu bagian dari hidup sehari-hari.') },
      { id: 'biaya', title: 'Apa saja yang ikut meleset', body:
        p('Kalau hanya jam di layar yang keliru satu jam, orang masih bisa menebak. Yang lebih merugikan adalah keputusan yang dibuat dari jam itu:') +
        ul('Ujian dibuka dan ditutup pada saat yang salah untuk siswa di dua zona lain.',
          'Laporan harian memindahkan transaksi lewat tengah malam ke hari sebelumnya.',
          'Promosi “hanya hari ini” berakhir satu atau dua jam lebih lambat di timur.',
          'Pengingat minum obat berbunyi pada jam yang keliru, dan pasien mengikutinya.') +
        p('Semua kesalahan itu condong ke arah yang sama. Pengguna di WITA dan WIT menanggungnya, sementara orang yang membuat aplikasinya tidak merasakan apa-apa. Mitos ini tidak menyakiti pembuatnya, dan karena itu ia awet.') +
        p('Coba jumlahkan dari sisi satu siswa di Jayapura: menunggu dua jam, mengira internetnya bermasalah, lalu mengerjakan ujian dalam keadaan lelah. Nilainya tercatat rapi, sedangkan penyebab nilainya tidak tercatat di mana pun.') },
      { id: 'ganti', title: 'Simpan zonanya, hitung dari sana', body:
        p('Penggantinya terdiri dari dua hal. Simpan saat kejadian dalam UTC, dan simpan ' + b('nama zona') + ' di tempat yang memang memilikinya: sekolah, toko, cabang, atau pengguna. Hari dan jam setempat dihitung dari keduanya. Di PostgreSQL, bila kolomnya bertipe ' + c('timestamptz') + ':') +
        pre('SELECT *\nFROM transaksi t\nJOIN toko k ON k.id = t.toko_id\nWHERE (t.waktu AT TIME ZONE k.zona_waktu)::date = :tanggal') +
        p('Tipe kolomnya penting. ' + c('AT TIME ZONE') + ' pada ' + c('timestamptz') + ' mengubah satu saat menjadi jam setempat. Pada ' + c('timestamp') + ' tanpa zona, artinya terbalik: nilai itu dianggap sudah berupa jam setempat, lalu diubah menjadi satu saat. Kodenya tetap berjalan, hasilnya bergeser ke arah yang salah. Periksa tipenya sebelum menyalin contoh mana pun.') },
      { id: 'nama', title: 'Kenapa nama, dan kenapa tidak cukup +08:00', body:
        p('Kamu bisa saja menyimpan angka delapan untuk setiap toko. Untuk Indonesia hari ini, hasilnya sama. Namun selisih suatu daerah adalah keputusan pemerintah, dan pernah berubah. Banyak negara juga memajukan jamnya sebagian tahun, sehingga selisih satu kota berbeda antara Januari dan Juli.',
          'Nama seperti ' + c('Asia/Makassar') + ' menunjuk ke catatan riwayat selisih yang dirawat bersama dan diperbarui lewat sistem operasi atau pustaka. Kamu menyimpan “tempat” dan membiarkan catatan itu menjawab “berapa jam pada tanggal ini”. Angka delapan hanya menyimpan jawaban untuk satu waktu.') +
        quote('Kalau ragu, tanyakan: apakah aku sedang menyimpan fakta tentang tempat, atau hasil hitungan tentang tempat itu pada hari ini?') },
      { id: 'benar', title: 'Kapan tujuh jam memang cukup', body:
        p('Ada aplikasi yang benar-benar hidup di satu zona. Sistem antrean untuk satu puskesmas di Bandung, misalnya. Memakai WIB secara tetap di sana wajar. Lebih baik lagi kalau ditulis sekali sebagai pengaturan bernama ' + c('ZONA_PUSKESMAS = "Asia/Jakarta"') + ' ketimbang angka tujuh yang tersebar, supaya pembaca tahu itu pilihan.',
          'Ada pula tanggal yang tidak boleh digeser sama sekali. Tanggal lahir dan tanggal merah adalah tanggal di kalender, tanpa jam. Kalau disimpan sebagai tengah malam UTC lalu diubah ke zona di barat UTC, ulang tahun seseorang mundur sehari. Simpan sebagai tipe tanggal, dan jangan sentuh dengan zona waktu.') +
        p('Mitos ini juga cukup aman untuk skrip sekali pakai yang datanya kamu kenal seluruhnya. Hitung, lihat hasilnya, buang skripnya. Bahayanya baru dimulai ketika skrip itu dijadwalkan berjalan setiap malam.') },
      { id: 'uji', title: 'Satu percobaan untuk membongkarnya', body:
        p('Buat satu data uji milik Jayapura pada pukul 00.30 waktu setempat, dan satu milik Jakarta pada pukul 23.30. Buka laporannya untuk kedua hari itu. Kalau keduanya jatuh di tanggal yang benar, aplikasimu cukup sehat. Kalau tidak, kamu menemukannya sebelum seorang siswa atau pemilik toko di timur harus menjelaskannya kepadamu.',
          'Pasangan itu dipilih karena berada di dua tepi hari yang berlawanan. Tambah tujuh yang diganti menjadi tambah sembilan akan lulus untuk Jayapura dan langsung gagal untuk Jakarta, jadi tidak ada angka tetap yang bisa lolos dari keduanya.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w25-17-berburu-angka-yang-diketik-tangan',
    title: 'Berburu Angka yang Diketik Tangan di Kodemu',
    excerpt: 'Cari 7, 25200, dan +07:00 di dekat kata waktu, lalu tanyai asal-usulnya. Satu sesi pencarian lengkap dengan perintah dan cara menilainya.',
    tags: ['Pemeliharaan kode', 'Zona waktu'],
    lead: 'Angka 25200 tidak berarti apa-apa sampai kamu membaginya dengan 3600. Hasilnya tujuh. Seseorang pernah menaruh Jakarta di dalam kodemu tanpa menuliskan namanya.',
    sections: [
      { id: 'target', title: 'Apa yang kita cari', body:
        p('Angka yang diketik tangan di sekitar waktu biasanya adalah fakta tentang suatu tempat yang menyamar menjadi hitungan. Ia muncul dalam beberapa bentuk:') +
        table(['Tulisan', 'Artinya', 'Sering ada di'],
          [c("INTERVAL '7 hours'"), 'Tujuh jam', 'Kueri laporan'],
          [c('25200'), 'Tujuh jam dalam detik', 'Kode lama, konfigurasi'],
          [c('25200000'), 'Tujuh jam dalam milidetik', 'JavaScript'],
          [c('+07:00'), 'Selisih WIB', 'Format tanggal, API'],
          [c('-420'), 'Selisih WIB dalam menit, tandanya terbalik', c('getTimezoneOffset()')],
          [c('17:00:00'), 'Tengah malam WIB dalam UTC', 'Jadwal otomatis']) +
        p('Baris terakhir paling mudah lolos. Jadwal yang berbunyi “jalankan pukul 17.00” terlihat seperti pilihan biasa, sampai kamu sadar servernya memakai UTC dan yang dimaksud adalah pergantian hari di Jakarta.') +
        p('Tidak semua angka ini salah. Sebagian memang pilihan yang sah, dan sebagian lagi kebetulan. Tugasmu di putaran ini adalah membuat setiap angka bisa menjelaskan dirinya, lalu menandai yang tidak bisa.') },
      { id: 'cari', title: 'Langkah 1: jalankan pencarian', body:
        p('Dari akar proyek, dua perintah ini cukup untuk putaran pertama:') +
        pre('grep -rnE "25200|\\+07:00|\'7 hours?\'|-420" src/\ngrep -rniE "(waktu|tanggal|jam|date|time).*[+*-] *7\\b" src/') +
        p('Yang pertama mencari bentuk khas. Yang kedua mencari angka tujuh yang berdekatan dengan kata waktu, dan hasilnya pasti memuat banyak kebetulan, misalnya hitungan tujuh hari. Sesuaikan ' + c('src/') + ' dengan folder milikmu, dan jangan lupa menengok berkas kueri, jadwal otomatis, serta konfigurasi server.') +
        p('Simpan hasilnya ke sebuah berkas sebelum mulai membaca. Kamu akan mencoret baris demi baris, dan bekerja di atas daftar tetap jauh lebih tenang daripada menjalankan ulang pencarian setiap kali terganggu.',
          'Batasi juga waktunya. Dua puluh menit untuk membaca hasil sudah cukup untuk proyek berukuran sedang, sisanya boleh menunggu sesi berikutnya.') },
      { id: 'asal', title: 'Langkah 2: tulis asal-usulnya', body:
        p('Contoh kita aplikasi pengelola kos dengan pencarian yang menghasilkan lima temuan. Untuk masing-masing, tulis satu kalimat: dari mana angka ini berasal?') +
        table(['Temuan', 'Asalnya', 'Siapa yang membuatnya salah?'],
          ['Laporan harian: tambah 7 jam', 'Jam di kantor', 'Kos di luar WIB'],
          ['Tagihan: jatuh tempo + 7 hari', 'Aturan pemilik', 'Pemilik yang ingin 10 hari'],
          ['Pengingat: jadwal 01.00 UTC', 'Pukul 08.00 WIB', 'Penghuni di Denpasar, terkirim 09.00'],
          ['Ekspor berkas: +07:00', 'Disalin dari laporan', 'Kos di luar WIB'],
          ['Beranda: 7 ulasan terbaru', 'Tampilan', 'Tidak ada']) +
        p('Riwayat perubahan menolong di langkah ini. Jalankan ' + c('git blame') + ' pada barisnya dan baca pesan commit. Kalau pesannya berbunyi “fix laporan”, asal-usulnya memang tidak pernah ditulis, dan itu juga jawaban.') +
        p('Dua baris pada tabel itu berbagi asal yang sama: laporan dan ekspor. Tulis keduanya dalam satu tiket. Kalau hanya laporannya yang dibetulkan, pemilik kos akan memegang dua dokumen dengan tanggal berbeda, dan bertanya mana yang benar.') },
      { id: 'nilai', title: 'Langkah 3: tanyakan siapa yang akan membuatnya salah', body:
        p('Kolom ketiga adalah inti latihan. Setiap angka tetap benar untuk sekelompok orang. Bayangkan orang pertama yang berada di luar kelompok itu, lalu putuskan:') +
        ol(b('Orangnya sudah ada.') + ' Ini bug yang sedang berjalan. Pada contoh ini, dua kos di Denpasar terdaftar sejak tahun lalu. Buat tiketnya hari ini.',
          b('Orangnya akan datang.') + ' Pemilik berencana membuka kos di Makassar. Buat tiket dengan tenggat sebelum pembukaan.',
          b('Orangnya tidak akan ada.') + ' Beri nama pada angka itu dan tulis alasannya. Selesai.') +
        p('Perhatikan bahwa “7 hari jatuh tempo” ikut tersaring walau tidak ada hubungannya dengan zona waktu. Biarkan. Kamu mencari angka yang menyimpan asumsi tentang pengguna, dan ia salah satunya.') },
      { id: 'catat', title: 'Langkah 4: tinggalkan jejak', body:
        p('Kalau perbaikannya belum bisa dikerjakan, setidaknya ubah angka itu dari diam menjadi berbicara. Bandingkan dua baris ini:') +
        pre("const awalHari = utc + 25200;\n\n// Hanya benar untuk kos di WIB. Lihat tiket 318.\nconst DETIK_WIB = 7 * 60 * 60;\nconst awalHari = utc + DETIK_WIB;") +
        p('Hasil hitungnya sama persis. Bedanya, orang yang mendaftarkan kos di Makassar dan mencari kata “WIB” akan menemukan versi kedua dalam beberapa detik.') +
        checks('Selesai kalau',
          'Setiap temuan punya satu kalimat asal-usul.',
          'Setiap temuan punya satu nama kelompok yang akan membuatnya salah.',
          'Kelompok yang sudah ada mendapat tiket hari ini.',
          'Salinan dari angka yang sama ditautkan ke satu tiket.',
          'Angka yang dibiarkan sudah diberi nama.') },
      { id: 'batas', title: 'Batas perburuan ini', body:
        p('Pencarian teks hanya menemukan yang tertulis. Waktu yang memakai zona bawaan server tidak akan muncul, sebab tidak ada angka apa pun di sana. Untuk itu, jalankan aplikasimu sekali dengan zona server yang berbeda, misalnya ' + c('TZ=Asia/Jayapura') + ', dan lihat apakah ada laporan yang berubah.',
          'Jangan pula mengganti semua temuan dalam satu perubahan besar. Setiap angka punya pemakainya sendiri. Bereskan satu, periksa hasilnya, lalu lanjutkan. Lima perubahan sekaligus di sekitar tanggal adalah cara yang ampuh untuk membuat laporan salah dengan bentuk baru.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w25-18-jam-siapa-yang-dipakai-aplikasimu',
    title: 'Jam Siapa yang Sebenarnya Dipakai Aplikasimu?',
    excerpt: 'Pengingat berbunyi subuh, ulang tahun maju sehari. Pertanyaan untuk menggali cerita zona waktu di proyekmu dan siapa yang menanggungnya.',
    tags: ['Refleksi', 'Zona waktu'],
    lead: 'Coba jawab tanpa membuka kode: ketika aplikasimu menulis kata “hari ini”, hari ini menurut siapa?',
    sections: [
      { id: 'cerita', title: 'Mulai dari satu kejadian', body:
        p('Hampir setiap aplikasi yang menyimpan tanggal punya cerita tentang jam. Pengingat latihan paduan suara berbunyi pukul tiga pagi. Laporan bergeser sehari. Seseorang mendapat ucapan selamat ulang tahun pada malam sebelumnya. Undangan rapat daring dengan kolega di Singapura meleset satu jam.',
          'Ambil satu yang pernah terjadi di proyekmu. Tulis tiga hal saja: apa yang dilihat orangnya, di kota mana ia berada, dan jam berapa saat itu di kotamu. Kalau kamu tidak tahu kotanya, tulis “tidak tahu”. Itu akan berguna sebentar lagi.') +
        p('Kalau yang teringat justru cerita dari aplikasi orang lain, itu juga boleh. Jadwal penerbangan, siaran langsung konser, atau batas waktu pengumpulan tugas sering menyimpan kejadian yang sama. Tuliskan apa yang waktu itu kamu lakukan untuk mengakalinya.') },
      { id: 'tanya', title: 'Empat pertanyaan lanjutan', body:
        ol(b('Siapa yang pertama kali menyadarinya?') + ' Kamu, rekan di kota lain, atau pengguna yang menghitung dengan jarinya sendiri?',
          b('Berapa lama ia sudah terjadi sebelum itu?') + ' Kira-kira saja. Sehari, sebulan, sejak awal?',
          b('Apa yang kalian ubah?') + ' Angka, pengaturan, atau cara menyimpan?',
          b('Kalau penggunanya pindah kota besok, apa yang terjadi?')) +
        p('Pertanyaan keempat sengaja dibuat berandai-andai. Orang memang pindah, dan data lamanya ikut pindah. Apakah latihan yang ia catat pukul enam pagi di Medan tetap berbunyi pukul enam ketika ia sudah tinggal di Ambon? Tidak ada satu jawaban yang selalu benar. Yang penting, kamu tahu jawaban mana yang sedang dipakai aplikasimu.') },
      { id: 'baca', title: 'Apa yang dikatakan jawabanmu', body:
        table(['Jawaban', 'Yang diungkapkannya'],
          ['Pengguna yang menyadari, setelah lama', 'Tidak ada seorang pun di tim yang melihat aplikasi dari kota lain.'],
          ['Kalian mengubah sebuah angka', 'Kemungkinan masih ada kota yang salah. Cari yang paling timur.'],
          ['Kalian menambah pengaturan zona', 'Bagus. Periksa siapa yang mengisinya dan apa isinya untuk data lama.'],
          ['Tidak tahu kota pelapornya', 'Aplikasimu mungkin juga tidak tahu, dan itulah akar ceritanya.'],
          ['Tidak pernah punya cerita', 'Bisa jadi sehat. Bisa jadi belum ada yang melapor.']) +
        p('Untuk baris terakhir ada cara memastikan. Ubah zona waktu HP-mu ke Jayapura, buka aplikasimu, dan perhatikan setiap tanggal yang muncul. Lima menit, tanpa kode. Kembalikan setelahnya, atau alarm pagimu akan punya cerita sendiri.') },
      { id: 'pusat', title: 'Tentang merasa berada di pusat', body:
        p('Jam yang ada di laptopmu terasa seperti jam yang sebenarnya, dan jam lain terasa seperti pengecualian. Itu berlaku juga untuk orang yang tinggal di mana pun. Aplikasi lalu mewarisi perasaan pembuatnya: kota tempat ia dibuat menjadi kota tempat semua orang dianggap tinggal.',
          'Zona waktu hanyalah contoh yang paling mudah diukur, karena selisihnya berupa angka bulat. Coba perluas pertanyaannya. Alamat siapa yang dianggap wajar oleh formulirmu? Panjang nama siapa? Kecepatan internet siapa?') +
        story('Lingkar anggapan', 'Contoh bagaimana satu keputusan kecil melebar. Tidak ada satu pun langkah yang terasa keliru saat dibuat.',
          { at: 'Awal', title: 'Pengguna pertama sekota denganmu', text: 'Jamnya sama, jadi zona tidak pernah dibicarakan.' },
          { at: 'Tumbuh', title: 'Kota lain ikut mendaftar', text: 'Ada yang ganjil, dan mereka menyesuaikan diri diam-diam.', tag: 'sepi', mood: 'down' },
          { at: 'Suatu hari', title: 'Satu orang bertanya', text: '“Ini jam mana, ya?”', tag: 'hadiah', mood: 'up' }) +
        p('Pertanyaan seperti ini tidak dimaksudkan untuk membuatmu merasa bersalah. Semua orang harus mulai dari suatu tempat. Ia berguna untuk menunjukkan di mana titik mulaimu, supaya kamu tahu ke arah mana harus melihat berikutnya.') },
      { id: 'hargai', title: 'Berterima kasih kepada penghitung', body:
        p('Ingat lagi orang yang pertama menyadarinya. Ia mungkin sudah berbulan-bulan menambah satu jam di kepala setiap kali membuka aplikasimu. Beberapa orang menulis catatan kecil di samping kasir: “jam di aplikasi kurang satu”. Mereka memperbaiki bug itu dengan tenaga sendiri, setiap hari, tanpa pernah masuk papan tiketmu.',
          'Kalau orang itu masih bisa dihubungi, tanyakan apa lagi yang selama ini ia hitung sendiri. Pertanyaan itu sering membuka hal yang tidak ada hubungannya dengan jam, misalnya ongkos yang ia bulatkan atau nama barang yang ia singkat.') +
        quote('“Selain jamnya, apa lagi yang Ibu akali sendiri selama memakai aplikasi ini?”') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pilih satu tampilan yang memuat kata “hari ini”, “kemarin”, atau sebuah jam. Telusuri sampai kamu bisa menjawab dengan satu kalimat: “Hari di sini dihitung menurut zona ___, yang diambil dari ___.” Kalau titik kedua berisi “angka di kode” atau “bawaan server”, kamu tahu ke mana ceritamu yang berikutnya akan mengarah.',
          'Tulis kalimat itu sebagai komentar di atas fungsinya, benar ataupun belum. Orang yang nanti membuka fungsi itu karena sebuah laporan dari Ambon akan membaca kalimatmu lebih dulu, dan pencariannya berkurang satu hari.') },
    ],
  },
];
