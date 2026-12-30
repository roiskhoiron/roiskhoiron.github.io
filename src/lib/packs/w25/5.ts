import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, receipt, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w25-25-tes-yang-gagal-lebih-dulu',
    title: 'Biarkan Tesnya Gagal Dulu, Baru Perbaiki Kodenya',
    excerpt: 'Penyebabnya sudah ketemu dan tanganmu gatal ingin membetulkan. Tahan sebentar: bug yang masih hidup adalah satu-satunya yang bisa menguji tesmu.',
    tags: ['Pengujian', 'Debugging'],
    lead: 'Kamu akhirnya tahu kenapa satu saset kopi di Makassar hilang dari laporan. Perbaikannya sudah terbayang utuh. Justru sekaranglah waktu terbaik untuk tidak menyentuhnya.',
    sections: [
      { id: 'tahan', title: 'Lima belas menit sebelum memperbaiki', body:
        p('Kopi itu dibeli pukul 00.25 waktu setempat. Server menyimpannya sebagai pukul 16.25 UTC tanggal sebelumnya, lalu kodemu menambahkan tujuh jam karena mengira semua toko tinggal di zona WIB. Hasilnya 23.25, masih kemarin. Penjualannya masuk ke hari yang salah.',
          'Kamu tahu obatnya: setiap toko harus menyimpan zona waktunya sendiri. Sebelum itu, tulis dulu kejadian tadi sebagai tes.') +
        pre("test('kopi pukul 00.25 di Makassar masuk hari itu', () => {\n  const toko = buatToko({ kota: 'Makassar' });\n  jual(toko, 1000, '2027-06-22T00:25:00+08:00');\n  assert.equal(laporan(toko, '2027-06-22').total, 1000);\n});") +
        p('Jalankan. Tesnya merah: diharapkan 1000, yang keluar 0. Bagus. Komputermu sekarang melihat hal yang sama dengan yang dilihat pemilik warung.') },
      { id: 'kenapa', title: 'Apa yang dibuktikan oleh warna merah itu', body:
        p('Tes yang gagal dengan angka yang tepat membuktikan tiga hal. Bugnya benar-benar ada di jalur yang kamu uji. Penyebab yang kamu temukan memang menghasilkan keluhan itu. Dan tesmu sanggup berteriak kalau bug ini kembali.',
          'Butir terakhir hanya bisa dibuktikan selagi bugnya masih hidup. Setelah kodenya dibetulkan, tes apa pun akan hijau, termasuk yang tidak memeriksa apa-apa.') +
        fig('Dua urutan, dua arti untuk warna hijau', 'Tesnya boleh persis sama. Yang berbeda adalah apa yang kamu ketahui tentangnya.',
          row(node('Tes', 'merah: 0'), arr(), node('Perbaiki'), arr(), node('Tes', 'hijau: 1000, terbukti menjaga', true)),
          row(node('Perbaiki'), arr(), node('Tes', 'langsung hijau'), arr(), node('Menjaga?', 'belum tahu'))) },
      { id: 'kedua', title: 'Tes kedua untuk orang yang sedang baik-baik saja', body:
        p('Ada satu hal lagi sebelum kodenya disentuh. Toko pertama yang dulu melapor berada di zona WIB, dan laporannya sekarang benar. Perbaikanmu tidak boleh merusaknya. Jadi tulis tes untuk penjualan pukul 06.40 di toko WIB. Tes ini langsung hijau, dan tugasnya adalah tetap hijau.',
          'Apakah itu cukup? Coba bayangkan jalan pintas yang paling menggoda, yaitu mengganti tujuh dengan delapan. Warung di Makassar langsung puas, sedangkan penjualan larut malam toko di Bandung mulai pindah ke hari berikutnya. Mari lihat tes mana yang akan memergokinya.') +
        table(['Tes', 'Sebelum', 'Kalau 7 diganti 8', 'Perbaikan sungguhan'],
          ['Makassar, 00.25', 'Merah', 'Hijau', 'Hijau'],
          ['WIB, 06.40', 'Hijau', 'Hijau', 'Hijau'],
          ['WIB, 23.30', 'Hijau', 'Merah', 'Hijau']) +
        p('Baris ketiga menarik. Penjualan pukul 06.40 ternyata tidak menangkap jalan pintas itu, karena ditambah delapan jam pun harinya tetap sama. Penjualan pukul 23.30 menangkapnya, jadi tes itu ikut ditulis. Pilihlah waktu yang berada di dekat batas hari, dari kedua sisinya.') },
      { id: 'baru', title: 'Barulah perbaikannya', body:
        p('Setiap toko mendapat kolom ' + c('zona_waktu') + ', misalnya ' + c('Asia/Makassar') + '. Di PostgreSQL, dengan kolom waktu bertipe ' + c('timestamptz') + ', baris laporannya menjadi:') +
        pre('WHERE DATE(waktu AT TIME ZONE toko.zona_waktu) = :tanggal') +
        p('Hasilnya adalah tanggal menurut jam dinding toko itu. Ketiga tes hijau, dan kali ini hijaunya punya cerita. Kamu melihat sendiri salah satunya berubah warna karena baris ini.',
          'Setelah itu tesnya disimpan bersama kode, dan dijalankan setiap kali ada perubahan. Setahun lagi, seseorang yang belum pernah mendengar soal kopi pukul 00.25 mungkin merapikan bagian laporan. Kalau ia tidak sengaja membawa angka tujuh kembali, ia akan tahu sebelum pemilik warung tahu.') },
      { id: 'harga', title: 'Harga yang perlu disebut', body:
        p('Satu baris tadi hanya ujungnya. Kolom baru harus diisi untuk semua toko lama, dan sebagian lokasinya tidak jelas sehingga pemiliknya perlu dihubungi. Angka tujuh ternyata sudah disalin ke laporan bulanan dan ekspor. Beberapa laporan lama angkanya berubah, dan seseorang harus menjelaskannya kepada pengguna.',
          'Pekerjaan seperti itu bisa memakan beberapa hari, dibandingkan beberapa menit untuk tambalan. Sebutkan harganya sejak awal kepada tim supaya tidak ada yang merasa ditipu oleh kata “cuma zona waktu”. Tesnya sendiri hanya sebagian kecil dari harga itu, dan ia yang membuat sisa pekerjaannya berani dilakukan.') },
      { id: 'rasa', title: 'Kenapa urutannya terasa terbalik', body:
        p('Hampir semua dorongan alami mengarah ke sebaliknya. Kamu baru saja menemukan penyebabnya, kepalamu panas oleh rasa lega, dan perbaikannya ada di ujung jari. Menulis tes pada saat itu seperti diminta mencuci piring ketika makanannya baru dihidangkan.',
          'Tolong ingat bahwa selera itu juga yang membuat tes jarang ditulis sesudahnya. Setelah bugnya hilang, rasa mendesaknya ikut hilang. Dengan menaruh tes di depan, kamu meminjam semangat memperbaiki untuk mengerjakan bagian yang tidak pernah punya semangat sendiri.') },
      { id: 'batas', title: 'Kalau tesnya sulit ditulis', body:
        p('Kadang bugnya tinggal di tempat yang sukar dijangkau tes otomatis, misalnya tampilan di satu merek HP atau pesan dari layanan pihak lain. Prinsipnya tetap bisa dipakai dengan tangan: tulis langkahnya, lakukan sebelum perbaikan, lihat gagal, lalu lakukan lagi sesudahnya.',
          'Dan kalau kerugian sedang berjalan setiap menit, hentikan dulu dengan cara tercepat. Tes bisa ditulis sesudahnya, asalkan kamu sempat mencabut perbaikannya sebentar untuk melihat warna merah itu.',
          'Pada bug berikutnya yang penyebabnya sudah kamu temukan, coba ucapkan ini sebelum mengetik perbaikan: “Mana merahnya?”') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w25-26-tersenyum-melihat-warna-merah',
    title: 'Layarmu Merah, Kenapa Kamu Tersenyum?',
    excerpt: 'Rekanmu melihat tes yang gagal dan wajahmu yang lega. Cara membedakan merah yang kamu tunggu dari merah yang hanya salah ketik.',
    tags: ['Pengujian', 'Kebiasaan kerja'],
    lead: 'Satu baris merah muncul di terminal, dan bahumu turun lega. Orang di sebelahmu melirik layar, lalu melirik wajahmu, dan tidak menemukan hubungan antara keduanya.',
    sections: [
      { id: 'momen', title: 'Merah yang ditunggu', body:
        p('Kamu mengurus aplikasi pemesanan untuk sebuah penginapan di Wonosobo. Seorang tamu menginap dua malam dan ditagih tiga. Setelah menelusuri dari pagi, kamu tahu sebabnya: hitungannya memasukkan tanggal masuk dan tanggal keluar sekaligus. Tanggal 10 sampai 12 dihitung sebagai 10, 11, dan 12.',
          'Perbaikannya satu karakter. Tetapi kamu menahan diri dan menulis tesnya lebih dulu: masuk tanggal 10, keluar tanggal 12, harus dua malam. Kamu menekan Enter.') +
        chat('Percakapan pendek di samping meja', 'Dari luar memang terlihat aneh.',
          { who: 'Rekan', text: 'Wah, merah. Rusak apanya?' },
          { who: 'Kamu', text: 'Diharapkan 2, keluarnya 3. Pas.', me: true },
          { who: 'Rekan', text: 'Kok malah senyum?' },
          { who: 'Kamu', text: 'Karena tamunya juga ditagih 3.', me: true }) },
      { id: 'terjadi', title: 'Kenapa merah ini kabar baik', body:
        p('Selama ini bug itu hanya ada di cerita tamu dan di kepalamu. Sekarang ia ada di sebuah perintah yang bisa dijalankan siapa pun dalam dua detik, dengan angka yang sama seperti di tagihan. Kamu berhasil menangkapnya dalam keadaan hidup.',
          'Ada satu kemungkinan lain yang untungnya tidak terjadi. Tesnya bisa saja hijau. Kalau itu yang muncul, berarti penyebab yang kamu temukan sejak pagi keliru, atau tesmu tidak lewat di jalur yang bermasalah. Merah menyingkirkan kedua kekhawatiran itu.') },
      { id: 'jenis', title: 'Tidak semua merah pantas disenyumi', body:
        p('Sebelum terlalu lega, baca pesannya. Tes bisa gagal karena alasan yang tidak ada hubungannya dengan tamu tadi.') +
        table(['Pesan di layar', 'Artinya', 'Yang dilakukan'],
          ['Diharapkan 2, keluar 3', 'Merah yang benar', 'Lanjut ke perbaikan'],
          ['hitungMalam is not a function', 'Salah nama atau salah impor', 'Betulkan tesnya'],
          ['Invalid Date', 'Format tanggal di tes keliru', 'Betulkan datanya'],
          ['Waktu habis, tidak ada jawaban', 'Tes menunggu server yang tidak menyala', 'Panggil fungsinya langsung']) +
        p('Ukurannya sederhana: apakah angka yang salah di layar sama dengan angka yang salah di laporan pengguna? Tiga malam di tagihan, tiga malam di terminal. Kalau berbeda, kamu sedang melihat masalah lain.') },
      { id: 'tanda', title: 'Tanda kamu hampir melewatkan momen ini', body:
        ul('Kamu berkata, “Kubetulkan dulu, tesnya sekalian nanti.”',
          'Perbaikannya terasa terlalu kecil untuk dites. Satu karakter, misalnya.',
          'Kamu sudah telanjur mengubah kodenya sambil menjelaskan penyebabnya kepada orang lain.',
          'Belum ada satu pun tes di bagian itu, sehingga membuat yang pertama terasa seperti proyek tersendiri.') +
        p('Kalau butir ketiga yang terjadi, tidak apa-apa. Kembalikan karakter itu, jalankan tesnya, lihat merahnya, lalu ubah lagi. Seluruhnya kurang dari semenit.') },
      { id: 'sepuluh', title: 'Sepuluh menit di antara “ketemu” dan “beres”', body:
        ol(b('Salin angka dari laporan.') + ' Tanggal asli, jumlah malam asli. Jangan mengarang contoh yang lebih rapi.',
          b('Panggil bagian terkecil.') + ' Fungsi penghitung malam saja, tanpa membuka halaman pemesanan.',
          b('Jalankan dan baca angkanya.') + ' Bukan hanya warnanya.',
          b('Tambahkan satu tamu yang selama ini benar.') + ' Kalau ada. Di sini ternyata tidak ada: semua tamu kelebihan satu malam, dan yang lain belum sadar.',
          b('Simpan tesnya terpisah dari perbaikan.') + ' Satu commit untuk tes, satu lagi untuk perbaikannya, supaya orang lain bisa mengulang urutan ini. Kalau server CI-mu menolak commit yang merah, kirim keduanya bersamaan.') +
        p('Langkah keempat kadang membuka hal yang lebih besar daripada bugnya. Kalau semua tamu ditagih lebih, urusannya sudah menyangkut pengembalian uang, dan pemilik penginapan perlu tahu hari ini juga.') },
      { id: 'godaan', title: 'Godaan untuk melonggarkan tesnya', body:
        p('Ada satu momen kecil yang perlu diwaspadai. Kadang tesnya merah dengan angka yang tidak kamu duga, misalnya empat malam, bukan tiga. Reaksi yang mudah adalah mengubah datanya sampai keluar tiga, supaya cocok dengan cerita yang sudah kamu susun.',
          'Tahan dulu. Angka empat itu sedang memberi tahu sesuatu. Mungkin ada pembulatan jam, mungkin tamu masuk lewat tengah malam. Tes yang membantah penjelasanmu sebelum kode diubah telah menghemat satu perbaikan yang keliru.',
          'Kalau kamu perlu sepuluh menit lagi untuk memahami angka itu, pakailah. Bugnya sudah ditangkap dan tidak akan lari ke mana-mana.') },
      { id: 'cerita', title: 'Menjelaskan kepada orang yang tidak menulis kode', body:
        p('Pemilik penginapan mungkin ikut melihat layarmu dan bertanya hal yang sama. Kamu bisa menjawab tanpa istilah apa pun:') +
        quote('“Ini mesin hitungnya kusuruh menghitung tagihan Bapak tadi. Jawabannya masih salah, sama seperti di tagihan. Setelah kubetulkan, kusuruh menghitung lagi. Mulai sekarang ia menghitung ulang setiap kali aplikasinya kami ubah.”') +
        p('Kalimat terakhir biasanya yang membuatnya mengangguk. Ia tidak membeli tes. Ia membeli kepastian bahwa keluhan yang sama tidak datang dua kali.',
          'Setelah kamu mengubah satu karakter itu, tesnya hijau. Rekanmu masih di sana, menunggu senyum berikutnya. Anehnya, yang ini terasa biasa saja. Bagian yang menegangkan sudah lewat sejak angka tiga itu muncul di tempat yang kamu harapkan.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w25-27-tes-yang-belum-pernah-gagal',
    title: 'Tes yang Belum Pernah Gagal Belum Membuktikan Apa-apa',
    excerpt: 'Alarm asap yang selalu diam bisa berarti rumah aman, atau baterainya habis. Tes yang selalu hijau punya kebingungan yang sama, dan obatnya juga sama.',
    tags: ['Pengujian', 'Cara berpikir'],
    lead: 'Di langit-langit dapurmu ada alarm asap. Sudah dua tahun ia tidak berbunyi. Apakah kamu merasa aman karena tidak ada kebakaran, atau karena alarmnya bekerja?',
    sections: [
      { id: 'alarm', title: 'Diam punya dua arti', body:
        p('Alarm yang diam cocok dengan dua keadaan yang sangat berbeda: tidak ada asap, atau alarmnya mati. Dari bawah, keduanya terlihat sama. Satu-satunya cara membedakannya adalah menekan tombol uji dan mendengar bunyinya.',
          'Tes yang hijau pun begitu. Hijau bisa berarti kodenya benar. Hijau juga bisa berarti tesnya tidak memeriksa yang kamu kira. Selama kamu belum pernah melihatnya merah, kamu belum tahu yang mana.') },
      { id: 'prinsip', title: 'Prinsipnya', body:
        p('Sebuah pemeriksaan hanya memberi informasi kalau hasilnya bisa berbeda. Timbangan yang selalu menunjuk 50 kilogram tidak berguna, sekalipun beratmu kebetulan 50. Maka sebelum mempercayai sebuah tes, buktikan bahwa ia ' + b('bisa') + ' gagal, dan gagal karena hal yang ingin kamu jaga.',
          'Saat memperbaiki bug, buktinya tersedia gratis. Kodenya sedang rusak. Tulis tesnya sekarang, dan bug itu sendiri yang menekan tombol ujinya.') },
      { id: 'contoh', title: 'Contoh: voucher di hari terakhir', body:
        p('Pengunjung sebuah kebun binatang mengeluh. Voucher tiketnya berlaku sampai 30 Juni, dan pada 30 Juni siang ia ditolak. Kamu menemukan penyebabnya: masa berlaku dibandingkan dengan 30 Juni pukul 00.00, sehingga hari terakhir tidak pernah dihitung.',
          'Kamu membetulkannya, lalu menulis tes ini:') +
        pre("test('voucher bisa dipakai sebelum habis masa berlaku', () => {\n  const v = { sampai: '2027-06-30' };\n  assert.equal(bisaDipakai(v, '2027-06-29T13:00'), true);\n});") +
        p('Hijau. Rapi. Dan sama sekali tidak menjaga apa pun, karena tanggal 29 dari dulu memang diterima. Kalau bulan depan seseorang mengembalikan bug itu tanpa sengaja, tes ini tetap hijau.',
          'Seandainya tesnya dijalankan ketika bugnya masih ada, kamu akan langsung heran: “Lho, kok hijau?” Keheranan itu menuntunmu mengganti 29 menjadi 30, dan barulah muncul merah yang sebenarnya.',
          'Perhatikan bahwa penulisnya tidak malas. Ia menulis tes, memberi nama yang masuk akal, dan memilih tanggal yang wajar. Yang tidak ia miliki hanyalah kesempatan untuk melihat dirinya keliru.') +
        vs('Tes yang mirip, nasib yang berbeda', 'Tanggal 29', 'Tanggal 30',
          ['Hijau sebelum perbaikan', 'Merah sebelum perbaikan'],
          ['Hijau sesudahnya', 'Hijau sesudahnya'],
          ['Bug kembali: tetap hijau', 'Bug kembali: merah']) },
      { id: 'alasan', title: 'Gagal dengan alasan yang benar', body:
        p('Warna merah saja belum cukup. Tes voucher bisa merah karena nama fungsinya salah tulis, dan itu tidak membuktikan apa-apa tentang tanggal 30. Bandingkan pesannya dengan keluhan pengunjung: ia ditolak, jadi tesmu harus menunjukkan ' + c('false') + ' di tempat yang seharusnya ' + c('true') + '.') +
        table(['Yang terlihat', 'Boleh dipercaya?'],
          ['Merah, angkanya sama dengan keluhan', 'Ya'],
          ['Merah, pesannya soal hal lain', 'Belum, betulkan tesnya'],
          ['Hijau sebelum diperbaiki', 'Belum, tesnya salah sasaran'],
          ['Hijau, belum pernah dilihat merah', 'Belum tahu']) },
      { id: 'lama', title: 'Untuk tes yang sudah telanjur ada', body:
        p('Kamu mungkin mewarisi ratusan tes yang selalu hijau. Tidak perlu mencurigai semuanya. Pilih satu bagian yang paling penting, lalu rusak kodenya dengan sengaja di komputermu sendiri. Balik satu perbandingan, hapus satu baris, ganti satu angka. Jalankan tesnya.',
          'Kalau ada yang merah, bagian itu dijaga. Kalau semuanya tetap hijau, kamu baru menemukan alarm tanpa baterai. Kembalikan kodenya sebelum melakukan hal lain.',
          'Ada alat yang melakukan ini secara otomatis, biasanya disebut mutation testing. Untuk memulai, tanganmu sendiri sudah cukup.') },
      { id: 'tinjau', title: 'Saat meninjau pekerjaan rekan', body:
        p('Prinsip ini memberi satu pertanyaan yang ringan untuk dipakai ketika memeriksa perbaikan orang lain: “Tesnya merah tanpa perubahan ini?” Kamu bahkan bisa memeriksanya sendiri. Ambil cabangnya, batalkan berkas perbaikannya saja, lalu jalankan tesnya.',
          'Kalau tetap hijau, sampaikan sebagai temuan, tanpa nada menguji. “Waktu perbaikannya kucabut, tesnya masih lolos. Mungkin tanggalnya perlu digeser ke hari terakhir?” Orang biasanya berterima kasih, karena kesalahan ini hampir tidak mungkin terlihat dari membaca kode tesnya saja.') },
      { id: 'lain', title: 'Di luar kode', body:
        p('Pengelola gedung menguji genset dengan sengaja memutus listrik pada hari yang tenang. Penjaga toko menguji detektor uang palsu dengan contoh yang memang palsu. Bendahara menguji cadangan data dengan mencoba memulihkannya. Semua itu terasa seperti mencari-cari masalah, dan semuanya lebih murah daripada tahu saat dibutuhkan.') },
      { id: 'batas', title: 'Yang tidak dijanjikan', body:
        p('Tes yang pernah gagal membuktikan bahwa ia menangkap satu bug itu. Ia tidak menjanjikan apa-apa tentang bug lain. Voucher tanggal 30 yang aman tidak berarti voucher tanpa tanggal ikut aman.',
          'Prinsip ini juga tidak melarang tes yang langsung hijau. Tes yang menjaga perilaku lama memang seharusnya hijau sejak awal. Untuk yang seperti itu, merusak kodenya sebentar sudah cukup sebagai tombol uji.',
          'Lain kali sebuah tes hijau pada percobaan pertama, jangan langsung pindah. Tanyakan satu hal: apa yang harus kurusak supaya kamu merah?') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w25-28-mitos-tesnya-menyusul-saja',
    title: 'Mitos: “Tesnya Menyusul Saja, Bugnya Sudah Beres”',
    excerpt: 'Menunda tes terdengar seperti memindahkan pekerjaan yang sama ke hari lain. Kenyataannya, besok pekerjaan itu sudah berubah bentuk dan lebih mahal.',
    tags: ['Pengujian', 'Kebiasaan kerja'],
    lead: 'Kata “menyusul” punya nasib yang mirip dengan “kapan-kapan kita makan bareng”. Diucapkan dengan tulus, dan jarang ada yang menuliskan tanggalnya.',
    sections: [
      { id: 'benar', title: 'Kenapa menunda terasa masuk akal', body:
        p('Kamu mengurus pendaftaran donor darah. Pendonor yang terakhir menyumbang tepat enam puluh hari lalu ditolak, padahal di aplikasi ini aturannya “minimal enam puluh hari”. Kamu mengganti ' + c('>') + ' menjadi ' + c('>=') + ', mencoba sekali, dan pendaftarannya lolos.',
          'Pada saat itu tubuhmu sudah menyatakan selesai. Angkanya cocok, petugas di lapangan senang, dan ada empat tiket lain. Menulis tes sekarang terasa seperti mengerjakan ulang ujian yang sudah dapat nilai seratus.',
          'Alasannya pun terdengar bijak: “Tesnya sama saja kalau ditulis besok.” Di sinilah kelirunya.') },
      { id: 'beda', title: 'Pekerjaan besok bukan pekerjaan yang sama', body:
        p('Hari ini bugnya masih ada di komputermu, atau baru saja dibereskan. Tesnya tinggal dijalankan sebelum dan sesudah. Kamu juga masih hafal semuanya: tanggal berapa, pendonor yang mana, kenapa batasnya enam puluh.',
          'Besok kamu harus membangun semua itu dari awal.') +
        receipt('Struk untuk kata “menyusul”', 'Angka contoh. Baris pertama adalah harga kalau ditulis hari ini.', 'sekitar 50 menit, kalau jadi ditulis',
          ['Menulis tesnya', '10 menit'],
          ['Mengingat lagi kasusnya', '15 menit'],
          ['Merusak kode untuk melihat merahnya', '10 menit'],
          ['Menyiapkan lagi data contohnya', '10 menit'],
          ['Menjelaskan kenapa tiket lama dibuka', '5 menit']) +
        p('Struk itu masih berbaik hati, karena menganggap tesnya benar-benar ditulis. Tiket yang sudah hijau tidak pernah mengingatkan siapa pun. Tidak ada orang yang bangun pagi dan melihat daftar pekerjaan berisi “tes untuk bug yang sudah tidak ada”.') },
      { id: 'harga', title: 'Harga yang ditagih kepada orang lain', body:
        story('Perjalanan satu tanda sama dengan', 'Contoh yang wajar terjadi di tim mana pun.',
          { at: 'Hari ini', title: 'Diperbaiki', text: '> menjadi >=, tesnya menyusul.' },
          { at: 'Bulan ke-2', title: 'Dirapikan', text: 'Rekan menulis ulang aturan pendonor supaya lebih mudah dibaca.' },
          { at: 'Bulan ke-2', title: 'Hilang', text: 'Versi barunya memakai > lagi. Terlihat wajar, tidak ada yang protes.', tag: 'kembali', mood: 'down' },
          { at: 'Bulan ke-4', title: 'Ditolak', text: 'Seorang pendonor yang sudah antre sejak pagi disuruh pulang.', mood: 'down' }) +
        p('Rekan yang merapikan kode itu tidak ceroboh. Ia tidak punya cara mengetahui bahwa satu karakter di sana pernah menjadi keluhan. Tes adalah satu-satunya catatan yang akan menghentikannya tepat ketika ia mengetik tanda yang salah.') },
      { id: 'percaya', title: 'Yang ikut hilang: rasa penasaran', body:
        p('Menulis tes sambil bugnya masih hangat sering memunculkan pertanyaan tambahan. Bagaimana kalau pendonor mendaftar untuk minggu depan, dihitung dari hari ini atau dari hari donornya? Bagaimana kalau tanggal donor terakhirnya kosong karena baru pertama kali?',
          'Pertanyaan seperti itu muncul karena tes memaksamu menyebutkan kasus dengan tanggal yang jelas. Seminggu kemudian kamu akan menulis satu tes seadanya, memenuhi janji, dan tidak penasaran lagi. Dua kasus tadi akan ditemukan oleh pendonor, di meja pendaftaran, dengan lengan baju yang sudah tergulung.') },
      { id: 'kapan', title: 'Kapan menyusul memang pilihan yang benar', body:
        p('Kalau kerugian terus bertambah setiap menit, perbaiki dan rilis dulu. Petugas donor yang menghadapi empat puluh orang di aula tidak peduli pada tesmu.',
          'Ada juga perubahan yang tidak butuh tes baru, misalnya salah tulis di teks tombol, atau kode percobaan yang dibuang besok.',
          'Kalau memang harus menyusul, ubah kata itu menjadi janji yang punya bentuk. Biarkan tiketnya tetap terbuka, tulis siapa dan kapan, dan simpan angka kasusnya selagi ingat:') +
        quote('“Sudah dirilis. Tes belum ada. Besok pagi kutulis: terakhir donor 1 April, daftar 31 Mei, tepat 60 hari, harus diterima. Tiket ini belum kututup.”') +
        p('Versi ini jauh lebih mungkin ditepati. Kasusnya sudah lengkap dengan tanggal, sehingga orang lain pun bisa mengerjakannya. Artinya separuh pekerjaannya sudah selesai di dalam kalimatnya.') },
      { id: 'susul', title: 'Kalau kamu sedang menyusulkan', body:
        p('Tes yang ditulis belakangan masih bisa dibuktikan. Caranya, rusak dulu kodenya untuk sementara.') +
        ol('Tulis tesnya dengan kasus asli, lalu jalankan. Hijau.',
          'Kembalikan bugnya di komputermu: ' + c('>=') + ' menjadi ' + c('>') + '.',
          'Jalankan lagi. Harus merah, dengan pesan bahwa pendonor ditolak.',
          'Pulihkan perbaikannya dan pastikan hijau kembali.') +
        p('Langkah kedua sering dilewati karena terasa aneh. Tanpa langkah itu, kamu hanya punya sebuah tes yang hijau, dan belum ada alasan untuk mempercayainya.') },
      { id: 'ganti', title: 'Yang lebih baik dipercaya', body:
        p('Anggap tes sebagai bagian dari kata “beres”. Sebuah bug selesai ketika tidak muncul lagi ' + b('dan') + ' ada yang akan memberi tahu kalau ia kembali. Dengan ukuran itu, bug tanpa tes baru separuh jalan, betapapun cocok angkanya hari ini.',
          'Untuk perbaikanmu berikutnya, coba balik urutan kalimatnya di tiket. Alih-alih menulis “sudah diperbaiki, tes menyusul”, tulis “tes sudah gagal, perbaikan menyusul sebentar lagi”. Yang ini hampir selalu ditepati, sebab tidak ada orang yang tahan melihat layarnya merah terlalu lama.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w25-29-lima-langkah-memperbaiki-bug',
    title: 'Lima Langkah Memperbaiki Bug Tanpa Memindahkannya',
    excerpt: 'Dari laporan uang patungan yang kurang satu rupiah sampai dua tes hijau, lengkap dengan kode. Langkah ketiga menjaga orang yang selama ini baik-baik saja.',
    tags: ['Pengujian', 'Praktik kerja'],
    lead: 'Tiga orang makan bersama dan tagihannya 100.000. Aplikasi patungan meminta masing-masing 33.333. Kasir menghitung uangnya dan mengangkat alis: kurang serupiah.',
    sections: [
      { id: 'bahan', title: 'Kode yang akan kita perbaiki', body:
        p('Satu rupiah memang sepele di meja makan. Di aplikasi yang harus mencocokkan pembayaran, satu rupiah membuat tagihan tidak pernah berstatus lunas. Fungsinya begini:') +
        pre('export function bagi(total, orang) {\n  const dasar = Math.floor(total / orang);\n  return Array(orang).fill(dasar);\n}') +
        p('Kamu mungkin sudah melihat masalahnya, dan mungkin sudah melihat perbaikannya. Tahan dulu. Kita ikuti lima langkahnya secara berurutan.') },
      { id: 'satu', title: 'Langkah 1 dan 2: tes dari angka asli, lalu lihat gagal', body:
        p('Pakai angka dari laporan, yaitu 100.000 dan tiga orang. Contoh di bawah memakai alat tes bawaan Node.js, tetapi bentuknya mirip di alat lain.') +
        pre("import test from 'node:test';\nimport assert from 'node:assert/strict';\nimport { bagi } from './bagi.js';\n\nconst jumlah = (a) => a.reduce((x, y) => x + y, 0);\n\ntest('patungan 100.000 bertiga tetap 100.000', () => {\n  assert.equal(jumlah(bagi(100000, 3)), 100000);\n});") +
        p('Jalankan dengan ' + c('node --test') + '. Keluar merah, dan pesannya menyebut 99999 di tempat yang seharusnya 100000. Alasannya sama dengan alis kasir yang terangkat: kurang satu. Langkah kedua selesai.',
          'Kalau yang keluar pesan lain, misalnya berkas tidak ditemukan, langkah kedua belum selesai walaupun warnanya merah.') },
      { id: 'tiga', title: 'Langkah 3: tes untuk yang sekarang sudah benar', body:
        p('Sebagian besar patungan selama ini tidak bermasalah. Tagihan 90.000 bertiga menghasilkan 30.000 per orang, pas. Jaga keadaan itu:') +
        pre("test('patungan 90.000 bertiga tetap rata', () => {\n  assert.deepEqual(bagi(90000, 3), [30000, 30000, 30000]);\n});") +
        p('Langsung hijau, dan memang begitu seharusnya. Tes ini mewakili semua orang yang tidak pernah melapor karena tidak punya alasan untuk melapor. Merekalah yang paling mudah terkena dampak perbaikan yang terburu-buru.',
          'Memilih kasusnya tidak perlu lama. Tanyakan, “Keadaan seperti apa yang paling sering terjadi dan hari ini berjalan lancar?” Untuk patungan, jawabannya tagihan yang habis dibagi. Untuk ongkos kirim, mungkin alamat dalam kota. Untuk jadwal, mungkin hari kerja biasa.') },
      { id: 'empat', title: 'Langkah 4: perbaiki, dengan satu kesalahan di tengah jalan', body:
        p('Ide pertama biasanya seperti ini: orang terakhir menanggung kekurangannya, jadi tambahkan satu rupiah kepadanya.') +
        pre('hasil[orang - 1] += 1;   // jangan ditiru') +
        p('Tes pertama hijau. Tes kedua merah: orang terakhir kini membayar 30.001 untuk tagihan yang seharusnya rata. Tanpa langkah ketiga, kamu sudah merilis ini dan memindahkan bugnya dari satu meja ke semua meja lain.',
          'Perbaikan yang benar menghitung sisanya lebih dulu, lalu membagikannya seorang serupiah sampai habis:') +
        pre('export function bagi(total, orang) {\n  const dasar = Math.floor(total / orang);\n  const sisa = total % orang;\n  return Array.from({ length: orang },\n    (_, i) => dasar + (i < sisa ? 1 : 0));\n}') +
        p('Untuk 100.000 bertiga hasilnya 33.334, 33.333, 33.333. Untuk 90.000 sisanya nol, sehingga tidak ada yang berubah.') },
      { id: 'lima', title: 'Langkah 5: jalankan keduanya, baca warnanya', body:
        table(['Kasus asli', 'Kasus lama', 'Artinya'],
          ['Merah', 'Hijau', 'Belum diperbaiki'],
          ['Hijau', 'Merah', 'Masalahnya pindah ke orang lain'],
          ['Merah', 'Merah', 'Perbaikannya salah arah, batalkan'],
          ['Hijau', 'Hijau', 'Beres untuk dua kasus ini']) +
        p('Baris kedua adalah alasan seluruh urutan ini ada. Dari sisi pelapor, baris kedua dan keempat terlihat sama persis. Hanya tes untuk kasus lama yang bisa membedakannya.',
          'Perhatikan pula bunyi baris terakhir: “untuk dua kasus ini”. Sisa dua rupiah belum dicoba. Kalau ingin lebih yakin, tambahkan 100.000 untuk tujuh orang, yang sisanya lima.') },
      { id: 'rilis', title: 'Sebelum mengabari pelapor', body:
        p('Kode yang baru membagi tagihan berikutnya dengan benar. Tagihan lama yang tersimpan dengan 33.333 tiga kali masih kurang serupiah di basis data, dan statusnya tetap belum lunas. Lima langkah tadi tidak menyentuhnya.',
          'Jadi tambahkan satu pertanyaan: apakah ada data yang sudah telanjur salah? Kalau ada, hitung jumlahnya, tentukan cara membetulkannya, dan catat sebagai pekerjaan tersendiri. Untuk patungan, mungkin cukup menandai lunas semua tagihan yang selisihnya serupiah atau dua rupiah, setelah pemilik aplikasinya setuju.',
          'Baru setelah itu kabarmu kepada kasir bisa berbunyi utuh: yang baru sudah benar, yang lama sedang dirapikan.') },
      { id: 'pakai', title: 'Daftar periksa untuk bugmu', body:
        checks('Lima langkah',
          'Tes ditulis dari kasus yang dilaporkan, dengan angka aslinya.',
          'Tesnya sudah kulihat gagal, dan alasannya sama dengan keluhan.',
          'Ada satu tes untuk kasus yang sekarang sudah benar.',
          'Baru setelah itu kodenya kuubah.',
          'Keduanya kujalankan, dan aku membaca keduanya.') +
        p('Kalau bagian yang bermasalah sulit dipanggil sendirian, misalnya hitungannya tertanam di dalam halaman, pindahkan dulu hitungan itu ke fungsi kecil tanpa mengubah hasilnya. Lakukan sebagai langkah terpisah, supaya kamu tidak merapikan dan memperbaiki pada saat yang sama.',
          'Untuk mencobanya hari ini, ambil bug terkecil di daftarmu. Bug kecil memberi latihan urutan yang sama dengan risiko yang jauh lebih ringan.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w25-30-tes-yang-pernah-menolongmu',
    title: 'Tes Mana yang Pernah Benar-benar Menolongmu?',
    excerpt: 'Sebagian tes mencegah malam yang panjang, sebagian lagi hijau bertahun-tahun tanpa memeriksa apa pun. Beberapa pertanyaan untuk mengenali keduanya.',
    tags: ['Refleksi', 'Pengujian'],
    lead: 'Coba ingat satu tes yang mendadak merah dan membuatmu berkata, “Untung ketahuan.” Kalau butuh waktu lama untuk menemukannya, itu pun sudah sebuah jawaban.',
    sections: [
      { id: 'ingat', title: 'Dua ingatan', body:
        p('Cari dua kejadian. Yang pertama, saat sebuah tes menghentikanmu sebelum bug lama masuk lagi. Mungkin kamu sedang merapikan hitungan tarif angkutan, lalu satu tes dari tahun lalu berteriak soal penumpang lansia. Kamu tidak ingat aturan itu. Tesnya ingat.',
          'Yang kedua, saat bug sampai ke pengguna padahal semua tes hijau. Kamu membuka berkas tesnya dan menemukan bahwa bagian itu “sudah dites”, hanya saja tidak pernah memeriksa hal yang rusak.',
          'Hampir semua orang yang menulis tes punya yang kedua. Ingatan ini tidak enak, tetapi dari sanalah pelajaran paling jelas datang.') },
      { id: 'pertanyaan', title: 'Enam pertanyaan', body:
        ol(b('Bug apa yang dijaga oleh tes di ingatan pertama?') + ' Siapa yang menulisnya, dan apakah ia tahu bahwa tesnya pernah menolongmu?',
          b('Apakah nama tesnya menjelaskan bugnya?') + ' Atau kamu harus membaca isinya untuk paham?',
          b('Pada ingatan kedua, apa yang sebenarnya diperiksa tesnya?') + ' Hasilnya, atau hanya bahwa kodenya berjalan tanpa error?',
          b('Pernahkah kamu mengubah tes supaya hijau, tanpa tahu kenapa ia merah?') + ' Apa yang terjadi setelahnya?',
          b('Dari lima bug terakhir yang kamu perbaiki, berapa yang punya tes?') + ' Hitung, jangan dikira-kira.',
          b('Bagian mana dari aplikasimu yang membuatmu menahan napas saat mengubahnya?')) },
      { id: 'cermin', title: 'Membaca jawabanmu', body:
        table(['Kalau yang muncul adalah...', 'Barangkali artinya', 'Coba geser ke'],
          ['Tidak ada tes yang pernah menolong', 'Tesmu menjaga hal yang jarang rusak', 'Menulis tes dari bug nyata'],
          ['Tes sering merah tanpa ada bug', 'Tesmu terikat pada bentuk kode', 'Memeriksa hasil yang dirasakan pengguna'],
          ['Pernah mengubah tes supaya hijau', 'Tidak jelas untuk apa tes itu ada', 'Memberi nama yang menyebut kasusnya'],
          ['Nol dari lima bug punya tes', 'Kamu berhenti di “angkanya cocok”', 'Satu tes untuk bug berikutnya saja']) +
        p('Pertanyaan keenam pantas direnungkan lebih lama. Rasa menahan napas biasanya jujur. Ia menunjuk tempat yang penting sekaligus tidak dijaga, dan jauh lebih berguna daripada angka cakupan tes di laporan.') },
      { id: 'hijau', title: 'Wajah tes yang selalu hijau', body:
        p('Ada tes yang hijau karena kodenya memang sehat. Ada pula yang hijau karena tidak mungkin merah. Beberapa bentuk yang sering ditemui:') +
        ul('Memeriksa bahwa hasilnya “ada”, tanpa memeriksa isinya.',
          'Mengganti bagian yang bermasalah dengan tiruan, lalu menguji tiruannya.',
          'Menghitung nilai yang diharapkan dengan rumus yang sama seperti kodenya, sehingga keduanya salah bersama.',
          'Dilewati sejak setahun lalu dengan catatan “sementara”.') +
        p('Coba cari satu saja di proyekmu. Cara tercepat mengujinya adalah merusak kode yang dijaganya, di komputermu sendiri, lalu melihat apakah ada yang protes.') },
      { id: 'nama', title: 'Tes sebagai surat', body:
        p('Tes yang menolong biasanya punya nama yang bercerita. Bandingkan “tarif bekerja” dengan “lansia tetap setengah harga setelah pukul 21.00”. Yang kedua adalah surat dari seseorang yang pernah menerima keluhan, kepada orang yang belum tahu.') +
        fig('Dari keluhan menjadi surat', 'Nomor tiket cukup ditaruh di komentar.',
          row(node('Keluhan', 'nenekku ditagih penuh semalam'), arr(), node('Kasus', 'lansia, 21.10, setengah harga'), arr(), node('Nama tes', 'kalimat yang menjelaskan aturannya', true))) +
        p('Kalau nanti tes itu merah di tangan orang lain, ia tidak perlu mencarimu untuk bertanya apakah tesnya boleh dihapus.') },
      { id: 'tanya', title: 'Tanyakan juga kepada timmu', body:
        p('Pertanyaan pertama menarik kalau diajukan saat makan siang: “Tes apa yang pernah menyelamatkan kalian?” Biasanya seseorang langsung bercerita dengan semangat, dan yang lain baru tahu bahwa aturan itu ada.',
          'Kalau meja mendadak sunyi, jangan buru-buru menyimpulkan bahwa timnya buruk. Bisa jadi tesnya bekerja diam-diam dan tidak pernah dibicarakan. Bisa juga memang belum ada. Kedua jawaban itu memberi kalian bahan untuk satu tes berikutnya.') },
      { id: 'terima', title: 'Yang tidak perlu kamu sesali', body:
        p('Kalau jawabanmu didominasi kolom kiri, kamu berada di tempat yang ramai. Banyak aplikasi berjalan bertahun-tahun dengan sedikit tes, dan orang-orangnya tetap bekerja dengan baik. Mengejar semuanya sekaligus juga jarang berhasil. Proyek “kita lengkapi semua tes” biasanya berhenti pada minggu kedua.',
          'Yang bertahan adalah kebiasaan kecil: setiap bug yang datang meninggalkan satu tes. Setelah setahun, bagian yang sering rusak menjadi bagian yang paling dijaga, tanpa ada yang merencanakannya.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pilih satu bug yang pernah kembali. Tulis satu tes untuknya, rusak kodenya sebentar untuk melihat merahnya, lalu pulihkan. Beri nama dengan kalimat yang akan dimengerti rekan yang baru bergabung.',
          'Dan kalau kamu tadi ingat siapa yang menulis tes penolong di ingatan pertama, kirimi ia pesan. “Tesmu tahun lalu baru saja menyelamatkanku.” Orang jarang mendapat kabar bahwa sesuatu yang tidak terjadi adalah berkat pekerjaannya, dan pesan sependek itu bisa membuatnya menulis satu tes lagi sore ini.') },
    ],
  },
];
