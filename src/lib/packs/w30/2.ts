import { p, ul, ol, b, quote, table, fig, node, arr, row, vs, checks, story, chat, iceberg, range, receipt, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w30-07-versi-baru-bersih-di-kepala',
    title: 'Versi Baru Selalu Bersih Selama Masih di Kepala',
    excerpt: 'Lima kotak di papan tulis, panah yang rapi, dan prototipe yang jadi dalam hitungan hari. Kenali apa yang belum masuk ke dalam gambar indah itu.',
    tags: ['Prototipe', 'Rancangan'],
    lead: 'Papan tulis tidak pernah menolak rancanganmu. Ia tidak bertanya soal mobil yang dikembalikan malam hari, penyok di pintu kiri, atau penyewa yang membayar separuh.',
    sections: [
      { id: 'kotak', title: 'Lima kotak yang menenangkan', body:
        p('Setelah bertahun-tahun merawat aplikasi rental mobil yang kusut, kamu akhirnya diberi waktu seminggu untuk membuktikan bahwa versi baru itu mungkin. Malam itu juga papan tulis dibersihkan. Muncul lima kotak: mobil, jadwal, tarif, penyewa, pembayaran.') +
        fig('Rancangan di malam pertama', 'Semua panahnya benar. Yang belum ada adalah kejadian yang tidak mau mengikuti panah.',
          row(node('Penyewa', 'memilih tanggal'), arr(), node('Jadwal', 'mobil kosong'), arr(), node('Tarif', 'dihitung sekali', true), arr(), node('Pembayaran', 'lunas'))) +
        p('Rasanya seperti memasuki rumah kosong yang baru dicat. Tarif dihitung di satu tempat. Nama-namanya konsisten. Kamu bisa menjelaskan seluruh sistem kepada orang baru dalam lima menit, hal yang mustahil dilakukan dengan versi lama.',
          'Perasaan itu tidak keliru. Gambarnya memang bagus. Hanya saja gambar itu sedang dibandingkan dengan aplikasi yang sudah melayani ribuan pengembalian mobil, dan perbandingan seperti itu selalu dimenangkan oleh yang belum pernah bekerja.') },
      { id: 'meluncur', title: 'Kenapa pekerjaannya meluncur', body:
        p('Hari kedua, daftar mobil sudah bisa diisi. Hari keempat, satu penyewa bisa memesan, membayar, dan menerima bukti. Kodenya jauh lebih sedikit daripada versi lama. Kecepatan ini terasa seperti bukti: berarti selama ini kode lamalah yang menahan kalian.',
          'Ada penjelasan lain yang lebih sederhana. Kamu sedang mengerjakan ' + b('jalan utama') + ', yaitu urutan kejadian ketika semua orang berperilaku sesuai harapan. Jalan utama adalah bagian yang paling jelas, paling sering dibicarakan, dan paling sedikit keputusannya. Di versi lama pun, bagian itu mungkin selesai di minggu-minggu awal.',
          'Selain itu, belum ada yang bisa kamu rusak. Tidak ada data yang harus dipindahkan dengan hati-hati, tidak ada kasir yang akan menelepon, dan tidak ada laporan yang harus tetap cocok dengan bulan kemarin.') },
      { id: 'demo', title: 'Tokoh sempurna di dalam demo', body:
        p('Perhatikan penyewa yang kamu pakai saat mencoba. Ia menyewa satu mobil, mengambilnya tepat waktu, membayar lunas, mengembalikannya dalam keadaan bersih, dan tidak pernah menelepon. Kamu tidak sengaja memilih orang seperti itu. Ia muncul karena paling mudah dibayangkan.') +
        vs('Penyewa di demo dan di garasi', 'Di demo', 'Di garasi',
          ['Mengembalikan tepat waktu', 'Terlambat tiga jam karena macet'],
          ['Membayar lunas', 'Uang muka dulu, sisanya saat kembali'],
          ['Satu orang, satu mobil', 'Satu kantor, enam mobil, satu tagihan'],
          ['Mobil kembali utuh', 'Spion lecet, perlu dicatat dan ditagih']) +
        p('Kolom kanan bukan kejadian langka. Untuk petugas garasi, kolom kananlah hari kerja biasa. Demo yang belum bertemu satu pun baris di sana belum bisa dipakai untuk menaksir sisa pekerjaan.') },
      { id: 'manfaat', title: 'Tetap ada gunanya', body:
        p('Rancangan bersih punya manfaat yang nyata. Ia menunjukkan bentuk yang kamu inginkan, dan bentuk itu bisa dipakai walaupun akhirnya kamu tidak menulis ulang apa pun. Gagasan bahwa tarif harus dihitung di satu tempat, misalnya, bisa langsung diterapkan di aplikasi lama.',
          'Prototipe juga menjawab pertanyaan teknis dengan murah: apakah kalender ini cukup cepat, apakah printer struk bisa dipakai dari peramban. Selama kamu menyebutnya sebagai jawaban untuk pertanyaan tertentu, ia sangat berharga.',
          'Nilainya merosot ketika ia dipakai untuk membuktikan hal yang tidak diujinya, yaitu bahwa seluruh pekerjaan akan secepat minggu pertama.') },
      { id: 'uji', title: 'Pertemukan dengan garasi secepatnya', body:
        p('Cara menguji gambar yang bersih adalah mengotorinya selagi masih murah. Undang orang yang paling lama bertugas di garasi. Berikan papan tulisnya, lalu minta ia menceritakan pengembalian mobil paling merepotkan bulan ini. Ikuti ceritanya dengan jari di atas kotak-kotak itu.',
          'Setiap kali jarimu tidak tahu harus ke mana, kamu menemukan sesuatu. Kadang cukup satu panah tambahan. Kadang ternyata ada kotak keenam bernama “kerusakan” yang selama ini tersembunyi di kolom catatan.',
          'Rancangan yang masih berdiri setelah tiga cerita semacam itu layak kamu percaya lebih jauh. Rancangan yang roboh pada cerita pertama juga tidak merugikan. Kamu kehilangan satu sore, dan spidolnya masih bisa dihapus.',
          'Pilih orang yang berani berkata “tidak begitu”. Penguji yang sopan akan mengangguk pada setiap panah, dan kamu pulang dengan gambar yang tetap bersih tetapi belum teruji.') },
      { id: 'ingat', title: 'Dua hal untuk dibawa', body:
        p('Pertama, jangan membandingkan sesuatu yang sudah bekerja dengan sesuatu yang baru dibayangkan tanpa menyebut perbedaannya. Yang satu punya bekas luka karena pernah dipakai.',
          'Kedua, nikmati kejernihan minggu pertama dan catat apa yang membuatnya jernih. Daftar itu adalah hal yang ingin kamu selamatkan: satu tempat untuk tarif, nama yang konsisten, alur yang bisa dijelaskan. Semuanya bisa dibawa pulang ke aplikasi yang sudah ada, satu demi satu.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w30-08-delapan-puluh-persen-hari-keempat',
    title: 'Hari Keempat, dan Seseorang Berkata “Sudah Delapan Puluh Persen”',
    excerpt: 'Prototipe katering sekolah sudah bisa mencatat satu pesanan, lalu sebuah persentase muncul di udara. Apa yang perlu kamu tanyakan saat itu juga.',
    tags: ['Prototipe', 'Estimasi'],
    lead: 'Struk pertama keluar dari printer. Semua orang di ruangan tersenyum. Lalu ada yang menyebut angka, dan angka itu akan hidup lebih lama daripada struknya.',
    sections: [
      { id: 'momen', title: 'Momen yang menyenangkan sekaligus rawan', body:
        p('Empat hari kerja malam membuahkan hasil. Aplikasi katering sekolah versi baru bisa menerima satu pesanan nasi kotak, menghitung harganya, dan mencetak bukti. Rekanmu bersandar sambil tertawa.') +
        chat('Asal-usul sebuah persentase', 'Percakapan contoh. Tidak seorang pun berniat berbohong.',
          { who: 'Rekan', text: 'Ini sudah delapan puluh persen, lho.' },
          { who: 'Kamu', text: 'Iya ya. Tinggal rapikan sedikit.', me: true },
          { who: 'Koordinator', text: 'Wah, bagus. Bulan depan bisa kita pakai, dong?' }) +
        p('Baris ketiga adalah alasan kenapa momen ini perlu dijaga. Ucapan gembira berubah menjadi rencana dalam satu tarikan napas. Koordinator tidak salah. Kalau delapan puluh persen selesai dalam empat hari, wajar ia menyangka sisanya butuh satu hari lagi.',
          'Perhatikan juga siapa yang tidak ada di ruangan. Petugas yang setiap pagi menerima telepon wali murid belum melihat apa-apa, jadi belum ada orang yang bisa membantah angka itu.') },
      { id: 'terjadi', title: 'Delapan puluh persen dari apa?', body:
        p('Persentase butuh penyebut. Untuk mengatakan “delapan puluh persen”, seseorang harus tahu seratusnya berisi apa. Di hari keempat biasanya belum ada daftar itu, jadi penyebutnya diam-diam diambil dari hal yang tampak di layar: ada lima layar direncanakan, empat sudah jadi.',
          'Padahal pekerjaan tersembunyi di antara layar. Alergi anak dicatat di mana? Kalau sekolah libur mendadak, pesanan hari itu digeser atau uangnya dikembalikan? Bagaimana dengan tiga puluh porsi yang batal pukul enam pagi, saat dapur sudah mulai memasak?',
          'Persentase itu mengukur ' + b('seberapa banyak yang terbayang') + '. Ia akan turun setiap kali bayanganmu bertambah lengkap, dan turunnya angka itu merupakan tanda kemajuan.',
          'Karena itu jangan kaget kalau minggu berikutnya kamu merasa mundur dari delapan puluh ke tiga puluh. Tidak ada kode yang hilang. Yang bertambah adalah pengetahuanmu tentang dapur, dan pengetahuan itu lebih baik datang sekarang daripada pada pagi pertama aplikasi dipakai.') },
      { id: 'tanda', title: 'Tanda angkanya kosong', body:
        ul('Semua percobaan memakai data yang kamu ketik sendiri.',
          'Belum ada orang luar tim yang memegang tetikusnya.',
          'Kata “tinggal” muncul lebih dari dua kali dalam satu percakapan.',
          'Kamu hafal urutan mengekliknya, dan tidak pernah menyimpang dari urutan itu.',
          'Tidak ada yang bisa menyebut tiga hal yang belum bisa.') +
        p('Tanda terakhir paling mudah diperiksa. Tim yang mengenal pekerjaannya bisa langsung menyebut kekurangannya. Tim yang masih berada di jalan utama akan menjawab “paling cuma detail”.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah angka itu terucap', body:
        story('Menjaga kegembiraan tanpa membuat janji', 'Menitnya contoh. Pertahankan suasananya, luruskan maknanya.',
          { at: 'Menit 0–1', title: 'Rayakan yang benar', text: '“Satu pesanan biasa sudah jalan dari awal sampai bukti.”', mood: 'up' },
          { at: 'Menit 1–3', title: 'Cabut persennya', text: '“Kita belum tahu seratusnya, jadi belum bisa pakai persen.”', tag: 'katakan saat itu' },
          { at: 'Menit 3–7', title: 'Daftar kejadian', text: 'Tulis kejadian dapur yang belum dicoba, sebanyak yang teringat.' },
          { at: 'Menit 7–9', title: 'Pilih penguji', text: 'Siapa yang paling lama mengurus pesanan? Undang untuk besok.' },
          { at: 'Menit 10', title: 'Tulis pesan singkat', text: 'Kirim apa yang bisa dan apa yang belum dicoba.', mood: 'up' }) +
        p('Menit ketiga sampai ketujuh biasanya mengejutkan. Begitu satu orang menyebut “pesanan batal”, yang lain ikut ingat “porsi guru”, “menu puasa”, dan “tagihan per kelas”. Kertas penuh dalam waktu singkat, dan seratusnya mulai terlihat.') },
      { id: 'pesan', title: 'Pesan untuk koordinator', body:
        quote('“Hari ini satu pesanan biasa sudah bisa dicatat sampai keluar bukti. Yang belum kami coba: pembatalan pagi hari, catatan alergi, dan tagihan per kelas. Besok [nama petugas] mencoba langsung. Setelah itu kami kabari ukuran pekerjaannya, dan sebelum itu tolong jangan dijadwalkan dulu.”') +
        p('Pesan ini tidak meredupkan kabar baik. Ia menaruh kabar baik itu di ukuran yang benar, lalu memberi tanggal untuk ukuran berikutnya. Koordinator yang sudah telanjur bercerita ke kepala sekolah masih sempat memperbaiki ceritanya.',
          'Kirim ke grup yang sama dengan tempat angkanya tadi disebut, supaya orang yang hanya membaca sekilas tidak membawa pulang versi pertama.') },
      { id: 'besok', title: 'Kalau pengujinya datang membawa kejutan', body:
        p('Besoknya petugas dapur datang dengan setumpuk formulir pesanan. Lembar paling atas ternyata pesanan yang diubah dua kali, dan namanya dicoret dengan pulpen merah. Biarkan ia mulai dari lembar itu. Tahan keinginan menyarankan lembar yang “lebih normal”.',
          'Kalau aplikasinya macet di lembar pertama, kamu baru saja mendapat informasi yang nilainya melebihi empat malam kerja. Catat, ucapkan terima kasih, lanjut ke lembar berikutnya.',
          'Untuk alat kecil yang hanya kamu pakai sendiri, semua kehati-hatian ini tidak perlu. Sebut saja delapan puluh persen sesukamu. Tidak ada koordinator yang akan memesan beras berdasarkan angka itu.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w30-09-minggu-pertama-selalu-cepat',
    title: 'Kenapa Minggu Pertama Proyek Baru Selalu Terasa Cepat',
    excerpt: 'Kecepatan awal datang dari hal-hal yang belum ada: pemakai, data lama, dan pengecualian. Pahami apa yang akan datang supaya ramalanmu tidak meleset.',
    tags: ['Estimasi', 'Rancangan'],
    lead: 'Mobil yang baru keluar dari tol kosong akan tiba di lampu merah juga. Kecepatannya di tol tidak bohong, hanya saja sisa perjalanannya melewati pasar.',
    sections: [
      { id: 'prinsip', title: 'Cepat karena belum ada muatan', body:
        p('Proyek kosong bergerak ringan karena beberapa hal belum hadir. Belum ada pemakai yang menunggu, jadi salah pun tidak merugikan siapa-siapa. Belum ada data lama, jadi bentuk tabel bisa diubah sesuka hati. Belum ada pengecualian, jadi satu aturan cukup untuk semua.',
          'Ketiganya menghilang satu per satu seiring aplikasi mulai berguna. Karena itu prinsipnya berbunyi: ' + b('kecepatan minggu pertama menggambarkan keadaan minggu pertama') + '. Menariknya lurus sampai bulan ketiga sama seperti menaksir lama perjalanan mudik dari sepuluh menit pertama.') },
      { id: 'muatan', title: 'Muatan yang naik belakangan', body:
        p('Ambil contoh aplikasi jadwal praktik dokter. Di minggu pertama, membuat janji temu selesai dalam sehari. Berikut perjalanan fitur yang sama setelah dipakai.') +
        story('Satu fitur yang makin berat', 'Urutannya contoh. Fiturnya tetap “membuat janji temu”.',
          { at: 'Minggu 1', title: 'Pilih dokter dan jam', text: 'Satu formulir, satu tabel.', tag: 'ringan', mood: 'up' },
          { at: 'Minggu 4', title: 'Dokter cuti mendadak', text: 'Janji yang sudah ada harus dipindahkan dan pasiennya dikabari.' },
          { at: 'Minggu 7', title: 'Dua pasien, satu jam', text: 'Dua orang menekan tombol hampir bersamaan.' },
          { at: 'Minggu 10', title: 'Data dari buku lama', text: 'Nama pasien ditulis dengan tiga ejaan.', tag: 'berat', mood: 'down' }) +
        p('Tidak ada yang menulis kode dengan buruk di sepanjang garis itu. Fiturnya bertambah berat karena dunia mulai mengisinya. Dugaanmu tentang versi lama perlu diperiksa dengan cahaya yang sama: mungkin ia lambat karena sudah memuat semua ini.',
          'Coba buka riwayat versi lama di bulan pertamanya kalau masih tersimpan. Sering kali di sana juga ada masa ketika fitur baru lahir setiap hari dan semua orang merasa pekerjaan ini akan selalu semudah itu.') },
      { id: 'ikut', title: 'Yang membuat versi lama lambat akan ikut pindah', body:
        p('Sebagian kelambatan versi lama berasal dari cara menulisnya: hitungan yang disalin, nama yang membingungkan, tidak adanya tes. Bagian ini bisa kamu tinggalkan.',
          'Sebagian lagi berasal dari kebutuhan klinik. Dokter tetap akan cuti, pasien tetap bisa datang terlambat, dan rujukan tetap harus dicetak. Bagian ini akan mengetuk pintu versi baru satu permintaan setiap kali. Setiap ketukan terdengar kecil, sehingga tidak ada satu hari pun ketika kamu merasa proyek berubah menjadi berat.') +
        range('Taksiran dari dua titik pandang', 'Angka contoh untuk pekerjaan yang sama, ditaksir pada waktu berbeda.', 'minggu', 24,
          { name: 'Ditaksir di minggu 1', from: 5, to: 8, note: 'dari kecepatan awal' },
          { name: 'Ditaksir di minggu 6', from: 12, to: 22, note: 'setelah bertemu pengecualian' }) },
      { id: 'pindahan', title: 'Prinsip yang sama saat pindah rumah', body:
        p('Di luar perangkat lunak, pola ini mudah dikenali oleh siapa pun yang pernah berkemas.',
          'Hari pertama pindahan selalu mengesankan. Lemari, kasur, dan meja berpindah sebelum makan siang, dan rumah lama tampak hampir kosong. Sisanya “tinggal barang kecil”.',
          'Barang kecil itulah yang memakan tiga akhir pekan: kabel tanpa pemilik, obat setengah habis, surat tanah, gelas yang harus dibungkus satu per satu. Setiap benda menuntut keputusan sendiri. Truknya tidak lagi membantu, karena yang mahal sekarang adalah memutuskan, bukan mengangkut.',
          'Proyek perangkat lunak punya sifat yang mirip. Layar besar bisa diangkut cepat. Aturan kecil harus diputuskan satu demi satu, sering kali bersama orang lain yang sedang sibuk.') },
      { id: 'retak', title: 'Kapan kecepatan awal bisa dipercaya', body:
        p('Ada proyek yang lajunya memang bertahan. Ciri-cirinya bisa diperiksa:') +
        ul(b('Pekerjaannya seragam.') + ' Kalau kamu memindahkan empat puluh halaman yang bentuknya sama, lima halaman pertama memberi petunjuk yang lumayan baik.',
          b('Bagian tersulit dikerjakan lebih dulu.') + ' Kecepatan setelah melewati jadwal bentrok dan data lama jauh lebih jujur.',
          b('Timnya baru pertama kali memakai alat itu.') + ' Kadang minggu pertama malah lebih lambat, karena separuh waktunya habis untuk belajar.') +
        p('Jadi yang perlu diperiksa adalah isi minggu pertama. Tanyakan apakah pekerjaan yang sudah lewat mewakili pekerjaan yang tersisa. Kalau jawabannya tidak, kecepatannya boleh dinikmati tetapi jangan dikalikan.') },
      { id: 'pakai', title: 'Cara meramal yang lebih jujur', body:
        p('Pindahkan satu pekerjaan berat ke awal dengan sengaja. Untuk aplikasi klinik, pilih “dokter cuti mendadak” di hari ketiga, sebelum halaman profil yang mudah. Lama pengerjaannya memberimu satu titik ukur dari wilayah yang sulit.',
          'Lalu ambil sampel data lama, cukup lima puluh baris, dan coba masukkan. Jumlah baris yang gagal akan bercerita lebih banyak daripada demo yang mulus.',
          'Dengan dua titik itu, taksiranmu mungkin terdengar kurang menarik. Ia punya kelebihan lain: kamu masih akan sanggup mempertahankannya di bulan ketiga.',
          'Sampaikan pula asalnya: “angka ini dari dua pekerjaan sulit yang sudah kami coba.” Pendengarmu jadi tahu kapan angka itu perlu diperbarui, yaitu saat pekerjaan sulit ketiga ternyata lebih berat.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w30-10-demo-jalan-tinggal-dipoles',
    title: 'Mitos: Demonya Sudah Jalan, Tinggal Dipoles',
    excerpt: 'Demo menempuh jalan lurus, sedangkan loket bus penuh belokan. Hitung kemajuan dari belokan yang sudah dilewati, supaya sisa kerjanya kelihatan.',
    tags: ['Prototipe', 'Pengujian'],
    lead: 'Kata “poles” membayangkan lap kering dan permukaan yang sudah jadi. Pada kebanyakan demo, yang disebut permukaan itu baru selembar, dan di baliknya masih kosong.',
    sections: [
      { id: 'terasa', title: 'Kenapa terasa sudah jadi', body:
        p('Demo loket bus antarkota berjalan mulus. Penumpang dipilih, kursi ditandai, tiket keluar. Mata melihat awal, tengah, dan akhir, jadi otak menyimpulkan bahwa ceritanya lengkap.',
          'Benda fisik mengajari kita begitu. Meja yang sudah bisa ditaruhi piring memang tinggal diamplas. Perangkat lunak berbeda: ia bisa menampilkan seluruh bentuk luar tanpa memiliki isi. Layar yang sama persis bisa ditopang oleh satu aturan atau seratus aturan, dan penonton tidak punya cara untuk membedakannya.',
          'Kamu yang membuatnya pun mudah terbawa. Setelah menonton demomu sendiri belasan kali, langkah-langkahnya terasa seperti satu-satunya cara orang membeli tiket.') },
      { id: 'belokan', title: 'Jalan lurus dan belokannya', body:
        p('Demo menempuh satu jalan: penumpang biasa, harga biasa, bayar pas. Hari kerja di terminal terdiri dari belokan.') +
        table(['Langkah di demo', 'Belokan di loket'],
          ['Pilih kursi', 'Dua loket menjual kursi yang sama dalam detik yang berdekatan'],
          ['Isi nama', 'Salah ketik, baru ketahuan setelah tiket dicetak'],
          ['Bayar', 'Uang sudah diterima, listrik padam sebelum tiket keluar'],
          ['Cetak tiket', 'Kertas habis di tengah cetakan'],
          ['Berangkat', 'Bus diganti armada lain dengan susunan kursi berbeda']) +
        p('Lima langkah, dan masing-masing punya sedikitnya satu belokan. Setiap belokan menuntut keputusan: siapa yang boleh membetulkan nama, bagaimana membuktikan uang sudah diterima, kursi mana yang dikorbankan. Keputusan seperti ini tidak bisa dikerjakan dengan memoles.',
          'Sebagian keputusan itu bahkan tidak boleh kamu ambil sendiri. Soal uang yang sudah diterima tetapi tiketnya belum keluar, kepala loket dan bagian keuangan mungkin punya pendapat berbeda, dan keduanya perlu duduk bersama dulu.') },
      { id: 'biaya', title: 'Struk untuk kata “tinggal”', body:
        receipt('Sisa pekerjaan yang disebut “poles”', 'Rincian contoh. Pada demo, semua baris ini tidak terlihat.', 'lebih besar dari demonya',
          ['Kursi rebutan dua loket', 'rancangan ulang'],
          ['Pembatalan dan uang kembali', 'aturan baru'],
          ['Tiket saat jaringan putus', 'keputusan sulit'],
          ['Hak akses kepala loket', 'beberapa layar'],
          ['Laporan setoran per petugas', 'fitur utuh'],
          ['Jarak, warna, dan teks', 'poles sungguhan']) +
        p('Hanya baris terakhir yang pantas disebut poles. Sisanya adalah aplikasi itu sendiri.',
          'Akibatnya terasa pada hubungan kerja. Pengelola terminal yang mendengar “tinggal dipoles” akan bertanya setiap minggu kenapa belum selesai. Tim menjawab sambil merasa bersalah, lalu mulai melewati belokan yang sulit supaya terlihat maju. Belokan yang dilewati itu kemudian ditemukan oleh petugas loket pada musim mudik.') },
      { id: 'ukur', title: 'Ganti ukurannya: hitung belokan', body:
        p('Kemajuan yang jujur diukur dari berapa kejadian nyata yang sudah bisa dilewati. Kumpulkan daftarnya dari petugas, tulis satu kejadian per baris, lalu tandai. “Sembilan dari dua puluh enam kejadian sudah bisa” jauh lebih berguna daripada persentase dari perasaan.',
          'Daftarnya akan memanjang, dan itu baik. Yang perlu diwaspadai adalah daftar yang tidak pernah bertambah, karena biasanya berarti tidak ada lagi yang bertanya ke loket.',
          'Beri bobot juga. Kursi yang terjual ganda terjadi di depan penumpang yang marah, sedangkan kertas habis cukup diganti. Kerjakan belokan yang paling merugikan lebih dulu, lalu laporkan kemajuan dalam bahasa yang sama.') +
        checks('Sebelum memakai kata “tinggal”',
          'Ada daftar kejadian nyata yang disusun bersama pemakainya.',
          'Sudah dicoba oleh orang yang tidak ikut membuatnya.',
          'Sudah dicoba dengan jaringan mati di tengah jalan.',
          'Kesalahan ketik bisa dibetulkan tanpa memanggil programmer.',
          'Kami tahu tiga kejadian yang sengaja tidak ditangani.') },
      { id: 'benar', title: 'Kapan mitos ini benar', body:
        p('Ada demo yang memang tinggal dipoles. Halaman jadwal keberangkatan yang hanya dibaca orang, misalnya, hampir tidak punya belokan. Begitu datanya benar dan layarnya terbaca di ponsel, sisanya sungguh soal jarak dan warna.',
          'Demo yang dibangun dari belokan juga berbeda. Kalau yang kamu tunjukkan adalah dua loket berebut kursi dan salah satunya ditolak dengan pesan yang jelas, bagian tersulitnya sudah lewat. Jalan lurusnya akan menyusul dengan cepat.',
          'Jadi yang menentukan adalah jalur mana yang ditempuh demo itu.') },
      { id: 'kata', title: 'Cara bicara saat demo', body:
        p('Mulai demo dengan menyebut batasnya, sebelum orang sempat terpukau: “Yang akan kita lihat satu penumpang biasa, bayar pas, tidak ada yang berubah pikiran.” Setelah selesai, buka daftar belokan dan tunjukkan mana yang belum.',
          'Cara ini tidak membuat demomu kurang mengesankan. Penonton malah ikut bekerja. Kepala loket biasanya akan menambahkan dua belokan yang belum kamu tulis, dan tambahan itu datang pada saat yang paling murah untuk mendengarnya.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w30-11-uji-prototipe-kasus-tersulit',
    title: 'Uji Prototipe dengan Lima Kejadian Paling Merepotkan',
    excerpt: 'Panduan sesi satu jam bersama pemakai paling senior: siapa yang diundang, apa yang ia bawa, dan kenapa kata “biasanya” wajib kamu catat.',
    tags: ['Prototipe', 'Pengujian'],
    lead: 'Prototipe yang belum pernah dibuat menyerah belum memberi tahu apa-apa. Tugasmu di sesi ini adalah mencari titik menyerahnya secepat mungkin, selagi membuangnya masih gratis.',
    sections: [
      { id: 'kapan', title: 'Waktu terbaiknya minggu pertama', body:
        p('Lakukan sesi ini begitu jalan utamanya hidup, walaupun tampilannya masih kasar. Semakin lama ditunda, semakin sayang kamu pada rancangannya, dan semakin pandai kamu mencari alasan kenapa sebuah kejadian “tidak perlu ditangani dulu”.',
          'Contoh sepanjang artikel ini adalah usaha cuci pakaian. Aplikasi lamanya kusut, dan versi barunya sudah bisa menerima cucian, menimbang, serta mencetak nota.',
          'Siapkan juga cara mencatat. Buku tulis sudah memadai. Merekam layar boleh kalau tamumu setuju, karena rekaman menangkap keraguan sebelum sebuah klik yang mudah luput dari catatan.') },
      { id: 'undang', title: 'Langkah 1: undang orang yang tepat', body:
        p('Cari orang yang paling lama memakai versi lama. Pemilik usaha sering menawarkan diri, dan kehadirannya baik, tetapi ia belum tentu yang menghadapi pelanggan setiap hari. Petugas depan yang sudah bertahun-tahun menerima cucian menyimpan kejadian yang tidak pernah sampai ke pemilik.',
          'Kalau orang itu terkenal paling cerewet soal aplikasi lama, lebih baik lagi. Kecerewetannya berisi daftar kebutuhan yang belum pernah kamu baca.',
          'Sampaikan tujuannya dengan terang supaya ia tidak merasa sedang dinilai.') +
        quote('“Saya ingin mencari di mana aplikasi ini menyerah. Tolong bawa lima cucian paling merepotkan yang pernah masuk, lengkap dengan notanya kalau ada. Makin aneh makin bagus.”') },
      { id: 'lima', title: 'Langkah 2: lima kejadian, dibawa dalam bentuk benda', body:
        p('Benda lebih jujur daripada cerita. Nota yang dicoret, foto karung, atau pesan pelanggan membawa rincian yang tidak terpikir untuk diceritakan. Untuk usaha cuci, lima yang datang bisa seperti ini:') +
        ol('Satu karung milik tiga orang, bayarnya terpisah.',
          'Gaun pengantin yang dihitung per potong, padahal lainnya per kilo.',
          'Cucian yang sudah selesai, tetapi sebulan tidak diambil.',
          'Pelanggan langganan yang membayar di akhir bulan.',
          'Kemeja luntur, jadi ongkosnya dikembalikan sebagian.') +
        p('Kalau ia hanya ingat tiga, itu cukup untuk mulai. Dua sisanya biasanya muncul sendiri di tengah sesi, saat layar memancing ingatannya.') },
      { id: 'tetikus', title: 'Langkah 3: serahkan tetikusnya', body:
        p('Biarkan ia yang mengeklik. Begitu kamu memegang tetikus, tanganmu akan otomatis menghindari lubang yang sudah kamu kenal. Duduklah di samping, letakkan tangan di atas buku catatan, dan jawab pertanyaan dengan pertanyaan: “Menurut Kakak, tombolnya mestinya di mana?”',
          'Bagian tersulit adalah diam saat ia tersesat. Tunggu dulu. Di dalam jeda itulah kamu melihat ia mencari sesuatu yang ada di versi lama dan hilang di versi baru.',
          'Kalau jedanya sudah terlalu lama, tanyakan apa yang sedang ia cari, lalu tulis jawabannya sebelum menunjukkan jalannya.') },
      { id: 'biasanya', title: 'Langkah 4: catat setiap “biasanya”', body:
        p('Kata “biasanya” menandai aturan yang belum pernah ditulis. “Biasanya kalau gaun saya tulis di belakang nota.” “Biasanya yang langganan tidak saya timbang ulang.” Tulis kalimatnya apa adanya, lalu beri tanda di mana prototipe berhenti.') +
        table(['Kejadian', 'Kalimat yang terdengar', 'Di prototipe'],
          ['Karung bertiga', '“Biasanya saya pecah jadi tiga nota.”', 'Berat tidak bisa dibagi'],
          ['Gaun pengantin', '“Biasanya per potong, plus uang muka.”', 'Hanya mengenal kilo'],
          ['Tidak diambil', '“Biasanya saya telepon hari kesepuluh.”', 'Tidak ada tanggal selesai'],
          ['Bayar bulanan', '“Biasanya ada bukunya sendiri.”', 'Nota wajib lunas'],
          ['Luntur', '“Biasanya potong nota berikutnya.”', 'Tidak ada pengembalian']) +
        p('Pada contoh ini, kelimanya gagal. Hasil seperti itu wajar untuk prototipe berumur seminggu. Yang kamu dapatkan adalah lima batas yang sekarang punya nama.') },
      { id: 'sesudah', title: 'Langkah 5: putuskan pada hari yang sama', body:
        p('Selagi ingatan masih segar, pisahkan temuannya. Mana yang mengubah bentuk data? Gaun per potong dan nota bulanan termasuk, karena keduanya mengubah cara menghitung dan mencatat uang. Mana yang cukup ditambahkan nanti? Pengingat hari kesepuluh bisa menunggu.',
          'Jumlah temuan yang mengubah bentuk data adalah ukuran terbaik untuk menilai rancanganmu. Satu masih bisa diserap. Empat dari lima berarti rancangannya perlu digambar lagi, atau versi lama lebih paham urusan ini daripada yang kamu kira.') +
        checks('Sesi selesai kalau',
          'Pemakai memegang tetikus lebih lama daripada kamu.',
          'Kelima kejadian dicoba sampai berhasil atau berhenti.',
          'Setiap “biasanya” tertulis dengan kata aslinya.',
          'Temuan yang mengubah bentuk data sudah dipisahkan.',
          'Pengujinya tahu kapan ia mendapat kabar lagi.') +
        p('Satu catatan soal batasnya: satu orang hanya membawa kejadian dari sudutnya sendiri. Ulangi dengan bagian setrika atau pengantaran sebelum merasa sudah melihat semuanya.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w30-12-isi-dua-puluh-persen-terakhir',
    title: 'Apa Sebenarnya Isi Dua Puluh Persen Terakhirmu?',
    excerpt: 'Pernah menyebut hampir selesai lalu sisanya makan waktu lebih lama? Buka lagi pekerjaan itu dan lihat apa saja yang bersembunyi di bagian akhirnya.',
    tags: ['Refleksi', 'Estimasi'],
    lead: 'Cari satu pekerjaan yang pernah kamu sebut hampir selesai, lalu bertahan di status itu berminggu-minggu. Hari ini kita buka isinya, tanpa mencari siapa yang salah.',
    sections: [
      { id: 'pilih', title: 'Pilih satu yang masih kamu ingat', body:
        p('Pilih pekerjaan yang jejaknya masih ada: tiket, riwayat perubahan, atau percakapan. Lalu tentukan dua tanggal. Kapan kamu pertama kali berkata “hampir selesai”? Kapan orang benar-benar memakainya tanpa mendampingi kamu di telepon?',
          'Jarak dua tanggal itulah yang akan kita bahas. Kalau jaraknya lebih panjang daripada semua pekerjaan sebelumnya, kamu punya teman yang banyak.',
          'Jangan mencari pembenaran dulu. Cukup tulis kedua tanggal itu bersebelahan dan biarkan jaraknya berbicara. Kalau tanggal pertama sulit ditemukan, cari pesan yang memuat kata “tinggal”, “besok”, atau “dikit lagi”.') +
        iceberg('Status “hampir selesai”', 'Coba cocokkan dengan pekerjaan yang kamu pilih.', 'Fitur utama sudah tampil',
          'Data lama yang bentuknya aneh', 'Kejadian yang belum pernah dicoba', 'Menunggu jawaban orang lain', 'Petunjuk pemakaian dan pelatihan', 'Perbaikan sesudah dipakai') },
      { id: 'isi', title: 'Apa yang mengisi sisanya?', body:
        p('Telusuri apa yang kamu kerjakan di antara dua tanggal itu, lalu kelompokkan. Jawabannya memberi petunjuk yang berbeda.') +
        ul(b('Sebagian besar pengecualian.') + ' Kamu menyebut selesai setelah jalan utamanya hidup. Lain kali tanyakan kejadian sulit sebelum mulai.',
          b('Sebagian besar data lama.') + ' Aplikasinya benar, isinya yang belum siap. Ambil contoh data di hari pertama.',
          b('Sebagian besar menunggu.') + ' Pekerjaanmu selesai, keputusannya belum. Sisa itu milik jadwal orang lain, dan ia perlu dihitung juga.',
          b('Sebagian besar perbaikan rasa.') + ' Tombol kurang pas, teks membingungkan. Mungkin pemakainya baru melihat hasilnya di akhir.',
          b('Kamu tidak ingat.') + ' Berarti sisanya tidak pernah dicatat, dan itu sendiri sudah sebuah temuan.') },
      { id: 'duga', title: 'Mana yang paling tidak kamu duga?', body:
        p('Dari semua isinya, pilih satu yang membuatmu berkata “lho”. Misalnya, aplikasi pendaftaran lomba lari yang sudah rapi, lalu tertahan sepekan karena ukuran kaus peserta bisa berubah sampai H-3 dan panitia punya kuota per ukuran.',
          'Sekarang tanyakan: siapa yang sebenarnya sudah tahu soal itu sejak awal? Hampir selalu ada orangnya. Panitia perlengkapan sudah mengurus kaus bertahun-tahun. Ia tidak menyembunyikan apa pun. Ia hanya tidak pernah ditanya, karena di denahmu tidak ada kotak bernama kaus.',
          'Tulis nama perannya di samping temuan itu. Peran, seperti panitia perlengkapan atau petugas arsip, akan muncul lagi di proyek lain dengan wajah berbeda, dan kamu jadi tahu siapa yang perlu diajak bicara di awal.') +
        chat('Percakapan yang datang terlambat', 'Contoh percakapan. Kalimat terakhir sering benar.',
          { who: 'Kamu', text: 'Kenapa baru bilang sekarang?', me: true },
          { who: 'Panitia', text: 'Saya kira sudah tahu. Tiap tahun kan begitu.' }) },
      { id: 'kata', title: 'Apa yang kamu maksud dengan “selesai”?', body:
        p('Coba tulis arti kata itu menurutmu waktu itu, dan menurut orang yang menunggu. Bagi pembuatnya, selesai sering berarti kodenya berjalan. Bagi peserta lomba, selesai berarti ia bisa mendaftar, membayar, mengganti ukuran, lalu mendapat bukti.') +
        table(['Kalau “selesai” berarti', 'Sisa yang terasa mengejutkan'],
          ['Berjalan di laptopku', 'Hampir semuanya'],
          ['Lolos percobaan tim', 'Data asli dan kebiasaan pemakai'],
          ['Dipakai satu orang sungguhan', 'Kejadian yang jarang'],
          ['Dipakai tanpa ditemani', 'Sedikit, dan kebanyakan sudah kamu tahu']) +
        p('Kalau dua arti itu berbeda jauh, persentase apa pun akan mengecewakan salah satu pihak, setepat apa pun kamu menghitungnya.') },
      { id: 'perasaan', title: 'Bagaimana kamu memperlakukan sisanya?', body:
        p('Perhatikan juga suasana hatimu di bagian akhir. Banyak orang berhenti memberi kabar pada masa ini, karena malu mengulang jawaban “sebentar lagi”. Diam membuat orang di seberang menebak, dan tebakan mereka biasanya lebih buruk daripada kenyataan.',
          'Kalau kamu termasuk yang diam, coba ganti isi kabarnya. Sebut kejadian yang baru dilewati dan kejadian berikutnya. “Ganti ukuran kaus sudah bisa, sekarang kuota per ukuran” terdengar jauh lebih meyakinkan daripada “sembilan puluh lima persen”.') },
      { id: 'langkah', title: 'Langkah berikutnya', body:
        p('Buat satu daftar pendek berjudul “isi sisa pekerjaan”, berisi lima hal yang memakan waktu di akhir pekerjaan tadi. Simpan di tempat kamu menaksir pekerjaan. Saat ada proyek baru, baca kelimanya dan tanyakan mana yang akan muncul lagi.') +
        dots('Kalau hanya sanggup menanyakan satu hal lebih awal', 'Perbandingan kasar tentang seberapa sering jawabannya mengubah taksiran.',
          ['Kejadian paling merepotkan', 5, 'Membuka aturan yang belum ditulis.'],
          ['Contoh data lama', 4, 'Membuka bentuk yang tidak terduga.'],
          ['Siapa yang memutuskan', 3, 'Membuka waktu tunggu.'],
          ['Warna dan tata letak', 1, 'Jarang mengubah ukuran.']) +
        p('Dan kalau pekerjaan yang kamu pilih ternyata selesai tepat seperti dugaan, periksa kenapa. Mungkin bagian tersulitnya kebetulan kamu dahulukan. Kebiasaan itu layak ditulis juga.') },
    ],
  },
];
