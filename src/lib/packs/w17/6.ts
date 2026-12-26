import { p, ul, ol, b, c, table, fig, node, arr, row, ask, story, vs, checks, chat, halve, quad, range, receipt, anatomy, stack } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w17-31-bisa-diulang-separuh-jalan',
    title: 'Begitu Bisa Diulang, Separuh Pekerjaan Selesai',
    excerpt: 'Mencari langkah bisa sehari, membetulkannya bisa sepuluh menit. Perbandingan itu seharusnya mengubah cara kamu membagi waktu saat menghadapi bug.',
    tags: ['Debugging', 'Cara Kerja'],
    lead: 'Pukul sembilan pagi kamu menerima laporan, pukul empat sore kamu baru mengubah satu baris. Dari luar, tujuh jam itu tampak kosong. Di dalamnya ada hampir seluruh pekerjaannya.',
    sections: [
      { id: 'hari', title: 'Satu hari, satu baris', body:
        p('Aplikasi travel antarkota sesekali menjual kursi yang sama kepada dua orang. Seharian kamu mencoba memesan dengan segala cara. Menjelang sore, ketemu: kalau pembeli membuka halaman bayar, menekan kembali, lalu memilih kursi lain, kursi pertama dilepas dua kali. Pelepasan kedua membuka kursi yang sementara itu sudah dibeli orang lain.',
          'Pembetulannya memeriksa siapa pemegang kursi sebelum melepasnya. Selesai sebelum kopi habis.',
          'Kalau seseorang bertanya apa yang kamu kerjakan hari itu, jawaban “mengubah satu baris” terdengar menyedihkan. Jawaban yang lebih tepat: kamu mengubah kejadian misterius menjadi enam langkah yang bisa diikuti siapa saja.') +
        range('Ke mana perginya satu hari', 'Contoh pembagian waktu untuk satu bug. Kasus lain bisa sangat berbeda.', 'jam', 8,
          { name: 'Mencari langkah', from: 0, to: 6, note: 'terasa seperti tidak maju' },
          { name: 'Memendekkan langkah', from: 6, to: 6.5 },
          { name: 'Tes dan pembetulan', from: 6.5, to: 7.5, note: 'yang terlihat orang' },
          { name: 'Memeriksa ulang', from: 7.5, to: 8 }) },
      { id: 'berubah', title: 'Apa yang berubah setelah langkahnya ketemu', body:
        p('Sebelum itu, setiap ide harus kamu nilai dengan perasaan. “Mungkin sesinya habis.” “Mungkin servernya lambat.” Tidak ada cara membantahnya, jadi semuanya tetap di meja.',
          'Sesudahnya, setiap ide bisa ditanyakan langsung kepada bugnya. Perpanjang sesi, jalankan enam langkah, lihat apakah kursinya masih dobel. Jawabannya datang dalam satu menit. Dugaan yang salah gugur dan tidak kembali.',
          'Pekerjaan juga jadi bisa dibagi. Rekan bisa mencobanya di ponsel lain, penguji bisa memeriksanya setelah rilis, dan orang yang membalas pelanggan bisa memberi tahu apa yang harus dihindari untuk sementara.',
          'Perubahan ketiga lebih pribadi: kamu bisa pulang. Bug yang bisa diulang akan tetap ada besok pagi, menunggu di langkah keenam. Bug yang belum bisa diulang ikut terbawa sampai ke meja makan.') },
      { id: 'cara', title: 'Cara membagi waktumu', body:
        p('Aturan kasarnya: selama bugnya belum bisa dimunculkan sesuka hati, tahan tanganmu dari kode. Kerjakan hal-hal ini lebih dulu.') +
        ol(`${b('Siapkan alat perekam.')} Layar, catatan server, dan jam yang cocok di antara keduanya.`,
          `${b('Tiru keadaan pelapor.')} Jumlah data, jenis ponsel, versi aplikasi, dan kebiasaannya.`,
          `${b('Coba dengan variasi.')} Ganti satu hal setiap kali dan catat hasilnya.`,
          `${b('Tonton percobaan yang gagal.')} Tulis semua sentuhan, termasuk yang tampak tidak penting.`,
          `${b('Buang yang tidak perlu.')} Sisakan urutan terpendek yang masih memunculkan bug.`) +
        p('Pertanyaan yang memandu kelima langkah itu cuma satu: apa saja yang kulakukan, termasuk yang kuanggap tidak penting?',
          `Menambah pencatatan ke dalam kode tentu boleh. Menulis ${c('log')} untuk melihat kapan kursi dilepas adalah bagian dari mencari. Yang ditahan adalah perubahan yang berharap bugnya pergi.`,
          'Istirahat juga termasuk cara kerja. Setelah dua jam tanpa petunjuk baru, ceritakan percobaanmu kepada seseorang dari awal. Orang yang mendengarkan sering bertanya tentang langkah yang kamu lompati, dan kamu sendiri sering mendengarnya lebih dulu saat mengucapkannya.') },
      { id: 'separuh', title: 'Mengapa hanya separuh', body:
        p('Kata “separuh” di judul perlu dianggap serius dari dua arah. Kamu memang sudah melewati bagian paling tidak pasti. Tetapi yang tersisa masih nyata.') +
        ul('Penyebabnya harus dipahami, supaya yang dibetulkan sumbernya dan tidak hanya gejalanya.',
          'Langkahnya perlu menjadi tes, supaya bugnya tidak kembali diam-diam.',
          'Pola yang sama perlu dicari di tempat lain.',
          'Penumpang yang telanjur memegang kursi dobel harus dihubungi.') +
        p('Jadi ketika seseorang bertanya “sudah ketemu ya, berarti beres?”, jawaban jujurnya adalah “sudah bisa kuulang, sisanya sampai besok siang”. Kalimat itu memberi kabar baik tanpa menjanjikan yang belum ada.') },
      { id: 'kecuali', title: 'Tiga keadaan yang mengubah urutannya', body:
        fig('Sebelum mulai mencari langkah', 'Pertanyaan pertama yang dijawab “ya” menentukan arahnya.',
          row(ask('Masih merugikan orang sekarang?'), arr('ya'), node('Hentikan dulu', 'Matikan fitur, tutup rute')),
          row(ask('Catatan error menunjuk barisnya?'), arr('ya'), node('Betulkan', 'Tesnya tetap ditulis')),
          row(ask('Akibatnya cuma tampilan?'), arr('ya'), node('Catat', 'Kerjakan yang lain dulu')),
          row(node('Selain itu', 'Cari langkahnya', true))) +
        p('Kursi dobel masuk pertanyaan pertama. Mematikan tombol kembali di halaman bayar, atau menahan penjualan lewat aplikasi untuk satu jam, mungkin lebih tepat daripada membiarkan orang datang ke terminal dan berebut tempat duduk. Setelah kerugiannya berhenti, barulah kamu mencari dengan kepala dingin.') },
      { id: 'mulai', title: 'Mulai dari satu bug', body:
        p('Pilih satu tiket yang selama ini berlabel “kadang-kadang”. Beri dirimu waktu yang terbatas, misalnya setengah hari, dan satu sasaran: menemukan langkahnya. Membetulkannya tidak termasuk.',
          'Memisahkan kedua sasaran itu mengubah rasa pekerjaannya. Kamu tidak lagi gagal selama tujuh jam. Kamu menyelesaikan bagian pertama, dan bagian itulah yang membuat bagian kedua sependek itu.',
          'Kalau waktunya habis sebelum ketemu, tulis apa yang sudah disingkirkan. Orang yang melanjutkan akan memulai dari daftar yang lebih pendek, dan bisa jadi separuh pekerjaannya sudah kamu kerjakan juga.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w17-32-seharian-untuk-satu-kata',
    title: 'Seharian Penuh, dan Jawabannya Cuma Satu Kata',
    excerpt: 'Pekerjaan sehari menghasilkan catatan sependek “silang”, dan seseorang bertanya apa artinya. Cara menjelaskan pencarian bug tanpa merasa bersalah.',
    tags: ['Komunikasi', 'Debugging'],
    lead: 'Di catatanmu ada puluhan coretan percobaan dan satu kata yang dilingkari. Bagimu kata itu menjelaskan semuanya. Bagi orang yang berdiri di samping mejamu, itu teka-teki.',
    sections: [
      { id: 'adegan', title: 'Pertanyaan yang terdengar seperti tagihan', body:
        p('Ini terjadi pada aplikasi parkir langganan. Palang kadang tidak terbuka untuk anggota yang masih aktif. Kamu menghabiskan hari untuk mencobanya, dan jawabannya ternyata spasi. Pelat nomor yang disalin dari obrolan membawa satu spasi di ujungnya.') +
        chat('Pukul lima sore', 'Contoh. Pertanyaannya ringan, tetapi mudah terdengar sebagai tuduhan.',
          { who: 'Koordinator', text: 'Hari ini dapat apa?' },
          { who: 'Kamu', text: 'Spasi.', me: true },
          { who: 'Koordinator', text: 'Maksudnya?' }) +
        p('Ada dorongan untuk membela diri dengan menceritakan ketiga puluh percobaan. Ada juga dorongan sebaliknya, yaitu mengecilkannya: “cuma spasi kok”. Keduanya membuat orang lain salah menilai apa yang baru saja terjadi.') },
      { id: 'sebenarnya', title: 'Yang sebenarnya ingin diketahui', body:
        p('Koordinator jarang peduli pada teknik pencarianmu. Ia harus menjawab orang lain lagi: penjaga palang, anggota yang marah, atau atasannya. Di kepalanya ada tiga hal. Apakah masih terjadi? Kapan berhenti? Perlu bicara dengan siapa?',
          'Jawaban satu kata tidak menyentuh ketiganya. Cerita panjang juga tidak, karena jawabannya tertimbun di menit kelima. Kebingungannya tidak berarti ia meremehkan kerja kerasmu. Ia hanya belum punya jembatan dari “spasi” ke palang yang macet.',
          'Coba bayangkan posisinya dibalik. Montir berkata “bearing”, lalu diam. Kamu ingin tahu apakah mobilnya aman dipakai pulang, dan kata itu tidak menjawabnya, setepat apa pun diagnosisnya.') },
      { id: 'tanda', title: 'Tanda jembatannya belum ada', body:
        ul('Orang menjawab “oh” lalu menanyakan hal yang sama lagi besok.',
          'Laporanmu dikutip ke atas menjadi “salah ketik anggota”, padahal aplikasinya yang seharusnya merapikan masukan.',
          'Kamu ditanya mengapa pekerjaan satu baris memerlukan satu hari.',
          'Kamu sendiri mulai merasa seharian itu terbuang.') +
        p('Tanda terakhir perlu diwaspadai. Orang yang merasa bersalah karena mencari akan memilih menebak di lain waktu, sebab menebak tampak lebih sibuk. Kodenya berubah, ada yang bisa ditunjukkan, dan bugnya kembali bulan depan.') },
      { id: 'menit', title: 'Sepuluh menit untuk menulis jembatannya', body:
        ol(`${b('Menit 1 sampai 2: tulis akibatnya.')} Siapa yang terkena dan apa yang mereka alami. “Anggota aktif tidak bisa masuk.”`,
          `${b('Menit 3 sampai 5: tulis sebabnya tanpa istilah kode.')} “Pelat yang disalin dari obrolan membawa spasi, lalu dianggap pelat lain.”`,
          `${b('Menit 6 sampai 7: tulis buktinya.')} “Dengan spasi, 10 dari 10 ditolak. Tanpa spasi, 10 dari 10 terbuka.”`,
          `${b('Menit 8 sampai 9: tulis lanjutannya.')} Kapan dibetulkan, dan apa yang bisa dilakukan penjaga sampai saat itu.`,
          `${b('Menit 10: kirim, lalu tutup laptop.')} Tiga puluh percobaannya cukup disimpan di tiket.`) +
        p('Uji kalimat-kalimat itu dengan membacanya seolah kamu penjaga palang. Setiap kata yang membuatmu ingin bertanya “apa itu?” diganti atau dibuang. Istilah teknisnya boleh tetap ada di tiket, tempat rekan sesama pembuat aplikasi akan mencarinya.') +
        anatomy('Kabar yang bisa diteruskan', 'Contoh. Setiap bagian menjawab satu pertanyaan penerimanya.',
          ['Palang menolak anggota yang pelatnya disalin dengan spasi.', 'Apa yang terjadi dan siapa yang terkena.'],
          ['Sudah bisa kuulang.', 'Pencariannya selesai, ini bukan lagi dugaan.'],
          ['Besok siang spasi dibuang otomatis.', 'Kapan berhenti.'],
          ['Malam ini penjaga bisa mengetik ulang pelatnya.', 'Yang bisa dilakukan sekarang.']) },
      { id: 'waktu', title: 'Kalau ditanya mengapa lama', body:
        p('Jawab dengan bahan, jangan dengan nada. Sebutkan apa yang disingkirkan selama pencarian, karena itulah hasil kerja yang tidak terlihat.') +
        receipt('Yang dibeli dengan satu hari', 'Contoh. Setiap baris adalah kemungkinan yang tidak perlu diperiksa lagi.', 'Satu penyebab yang pasti',
          ['Kamera pelat', 'Bukan penyebab'], ['Sambungan palang', 'Bukan penyebab'], ['Masa aktif anggota', 'Bukan penyebab'], ['Pelat yang disalin', 'Terbukti']) +
        p('Kamu bisa menambahkan perbandingan yang jujur: mengganti kamera berdasarkan dugaan juga memakan waktu, ditambah biaya, dan palangnya tetap tidak terbuka. Hindari angka penghematan yang kamu karang. Cukup sebutkan pilihan lain yang sempat dibicarakan.',
          'Kalau pencariannya memang terlalu lama karena kamu lupa bertanya kepada penjaga di awal, akui saja. Kalimat “lain kali aku tanya cara mereka memasukkan pelat dulu” membuat penjelasan sisanya lebih dipercaya.') },
      { id: 'simpan', title: 'Biarkan satu kata itu tetap ada', body:
        p('Kata “spasi” di catatanmu tetap berharga. Ia pengingat yang padat bagi orang yang mengalaminya. Tambahkan saja satu kalimat di bawahnya untuk orang yang tidak ada di ruangan itu.',
          'Setelah itu perhatikan apakah kabarmu diteruskan tanpa berubah arti. Kalau koordinator bisa menjelaskannya kepada penjaga palang dengan benar, jembatannya sudah berdiri, dan seharian itu terlihat seperti pekerjaan yang memang ia adanya.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w17-33-tanpa-langkah-semua-obat-tebakan',
    title: 'Tanpa Langkah yang Pasti, Setiap Obat Adalah Tebakan',
    excerpt: 'Setelah kodenya diubah, bug tidak muncul lagi. Sembuh, atau kebetulan? Hitungan sederhana ini menunjukkan mengapa langkah harus dicari lebih dulu.',
    tags: ['Debugging', 'Berpikir Kritis'],
    lead: 'Minum air kelapa, dan pilekmu hilang tiga hari kemudian. Apakah karena air kelapanya? Pertanyaan yang sama berlaku untuk perubahan kode yang kamu rilis kemarin.',
    sections: [
      { id: 'dua', title: 'Hilang karena apa?', body:
        p('Notifikasi panggilan di aplikasi antrean bank kadang tidak berbunyi. Kamu menduga penyebabnya sambungan yang tertidur, lalu menambahkan pengaturan agar sambungan disegarkan setiap menit. Dicoba beberapa kali, bunyinya selalu ada. Tiket ditutup.',
          'Ada dua cerita yang cocok dengan hasil itu. Perubahanmu menyembuhkan bugnya. Atau perubahanmu tidak berpengaruh, dan bugnya memang sedang tidak muncul, seperti kebanyakan waktu sebelumnya.',
          'Dari hasil “beberapa kali aman” saja, keduanya tidak bisa dibedakan.') },
      { id: 'hitung', title: 'Seberapa mudah kita tertipu', body:
        p('Mari dihitung dengan contoh. Misalkan bugnya muncul rata-rata sekali dalam sepuluh percobaan, dan setiap percobaan tidak saling memengaruhi. Anggap perubahanmu sama sekali tidak berguna. Berapa peluang kamu tetap melihat semuanya aman?') +
        table(['Percobaan setelah diubah', 'Peluang aman semua walau bug masih ada'],
          ['5', 'Sekitar 59%'], ['10', 'Sekitar 35%'], ['20', 'Sekitar 12%'], ['30', 'Sekitar 4%']) +
        p('Angkanya berasal dari 0,9 dikalikan dirinya sendiri sebanyak jumlah percobaan. Artinya, sesudah lima percobaan yang mulus, obat palsu pun lebih sering terlihat manjur daripada tidak.',
          'Bandingkan dengan bug yang langkahnya sudah diketahui dan muncul setiap kali. Satu percobaan sebelum dan satu sesudah sudah menunjukkan perbedaan yang besar. Beberapa percobaan tambahan membuatnya hampir pasti.') },
      { id: 'prinsip', title: 'Prinsipnya', body:
        p(`Cari cara memunculkan bugnya sesuka hati, ${b('baru')} ubah kodenya. Langkah yang pasti adalah alat ukurmu. Mengubah kode tanpa alat ukur seperti menimbang gula dengan perasaan: mungkin tepat, tetapi tidak ada yang bisa memeriksanya.`) +
        vs('Hari yang sama, dengan dan tanpa langkah', 'Belum bisa diulang', 'Bisa diulang',
          ['Dugaan dinilai dari siapa yang yakin', 'Dugaan diuji dalam semenit'], ['“Sejauh ini aman”', '“10 dari 10, lalu 0 dari 10”'], ['Perubahan ditumpuk', 'Yang tidak berguna dicabut lagi'], ['Selesai menurut perasaan', 'Selesai menurut hasil']) +
        p('Baris ketiga sering luput. Tanpa alat ukur, perubahan yang tidak berguna tidak pernah dicabut, karena tidak ada yang tahu bahwa ia tidak berguna. Setahun kemudian kodenya penuh jimat: penyegaran setiap menit, jeda dua detik, pemeriksaan ganda. Semuanya dijaga dengan hati-hati oleh orang yang tidak tahu gunanya.') },
      { id: 'domain', title: 'Bunyi aneh dari kolong motor', body:
        p('Montir yang baik melakukan hal serupa. Motormu berbunyi “tek” sesekali. Ia tidak langsung mengganti rantai. Ia bertanya kapan bunyinya muncul: saat dingin, saat berboncengan, atau saat menikung ke kiri. Lalu ia mengajakmu berkeliling sampai bunyinya terdengar.',
          'Setelah tahu bunyinya muncul setiap menikung ke kiri sambil berboncengan, dua hal terjadi. Daftar kemungkinan menyusut banyak, dan setelah diperbaiki ada cara memastikannya: berboncengan, menikung ke kiri, dengarkan.',
          'Mengganti rantai dulu bisa saja berhasil. Kalau tidak, kamu sudah membayar rantai dan masih tidak tahu apa-apa.') },
      { id: 'sebagian', title: 'Kalau hanya bisa lebih sering, itu pun berharga', body:
        p('Sebagian bug tidak pernah mencapai “setiap kali”. Tidak apa-apa. Menaikkan kemunculannya dari satu dalam seratus menjadi satu dalam tiga sudah mengubah pekerjaan sehari menjadi beberapa menit.') +
        stack('Tangga kepastian', 'Setiap naik satu tingkat, percobaan yang kamu butuhkan makin sedikit.',
          { name: 'Selalu muncul', does: 'Satu dua percobaan sudah bercerita.', without: 'Perlu banyak ulangan.' },
          { name: 'Sering muncul', does: 'Bisa dibandingkan dengan hitungan.', without: 'Menunggu terlalu lama.' },
          { name: 'Syaratnya diketahui', does: 'Kamu tahu data atau waktu yang memicu.', without: 'Mencoba secara buta.' },
          { name: 'Tercatat saat terjadi', does: 'Kejadian aslinya meninggalkan jejak.', without: 'Hanya ada cerita.' }) +
        p('Untuk menaikkannya, perlambat jaringan, jalankan dua tindakan bersamaan, perbanyak data, atau ulangi otomatis dengan skrip. Tulis juga seberapa sering bug muncul sebelum diubah. Tanpa angka awal itu, angka sesudahnya tidak punya pembanding.') },
      { id: 'batas', title: 'Kapan boleh mengubah lebih dulu', body:
        p('Kalau antrean bank sedang kacau, lakukan pertolongan darurat: kembalikan versi sebelumnya atau tampilkan nomor di layar besar. Tujuannya mengurangi kerugian. Sebut saja begitu, dan jangan menamainya perbaikan.',
          'Ada juga cacat yang terlihat dari membaca kode, misalnya kasus kosong yang jelas tidak ditangani. Membetulkannya masuk akal, asalkan kamu tidak mengklaim itu penyebab tiketnya sebelum ada bukti.',
          'Dan ketika bugnya hanya muncul di tempat yang tidak bisa kamu jangkau, langkah terbaik adalah merilis pencatatan tambahan, menunggu, lalu membaca hasilnya. Pencarian tetap berjalan, hanya saja dilakukan dari jauh.',
          'Sebelum menutup tiket berikutnya, coba lengkapi kalimat ini: “Sebelum diubah, bugnya muncul … dari … percobaan. Sesudahnya … dari ….” Kalau bagian pertamanya kosong, yang kamu punya masih tebakan yang sopan.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w17-34-tidak-semua-bug-harus-diburu',
    title: '“Setiap Bug Harus Diburu Sampai Dapat”',
    excerpt: 'Keuletan itu terpuji, sampai tiga hari habis untuk ikon yang berkedip sementara pembayaran macet. Cara memilih mana yang dikejar, dihentikan, atau dicatat.',
    tags: ['Prioritas', 'Debugging'],
    lead: 'Ada ikon keranjang yang berkedip sekali, entah mengapa, kira-kira setiap beberapa hari. Tidak ada pembeli yang mengeluh. Kamu sudah memikirkannya sejak Selasa.',
    sections: [
      { id: 'terasa', title: 'Mengapa menyerah terasa memalukan', body:
        p('Cerita yang beredar di kalangan pembuat aplikasi hampir selalu tentang perburuan yang berhasil. Berhari-hari mencari, lalu menemukan satu karakter yang salah. Tidak ada yang menceritakan bug yang ditinggalkan dengan sengaja, walau itu terjadi di setiap tim.',
          'Ada pula rasa penasaran. Bug yang tidak bisa dijelaskan terasa seperti pintu yang tidak tertutup rapat. Semakin lama dikejar, semakin sayang untuk ditinggalkan, karena waktu yang sudah terpakai ikut menuntut hasil.',
          'Semua itu manusiawi, dan sebagian memang membuat orang menjadi pemecah masalah yang baik. Yang keliru adalah menganggapnya kewajiban untuk setiap bug.') },
      { id: 'harga', title: 'Harga dari mengejar semuanya', body:
        p('Waktu yang dipakai untuk ikon berkedip diambil dari tempat lain. Di aplikasi pesan antar makanan, tempat lain itu mungkin pesanan yang tidak sampai ke dapur, atau halaman bayar yang membingungkan orang lanjut usia. Masalah tersebut tidak punya misteri, jadi kalah menarik.') +
        vs('Tiga hari yang sama', 'Dipakai untuk ikon', 'Dipakai untuk antrean lain',
          ['Penyebab mungkin ketemu', 'Dua bug pembayaran dibetulkan'], ['Pembeli tidak merasakan bedanya', 'Pesanan sampai ke dapur'], ['Pengetahuanmu bertambah', 'Pengetahuanmu juga bertambah']) +
        p('Kerugian lainnya lebih halus. Tim yang menganggap semua bug sama pentingnya akan berhenti jujur. Orang mulai menulis “tidak bisa ditiru” untuk bug yang sebenarnya mereka putuskan tidak layak dikejar. Alasan yang asli hilang, dan tidak ada yang bisa meninjaunya lagi.',
          'Orangnya sendiri juga membayar. Bug yang dikejar sendirian sampai malam karena gengsi jarang ditemukan malam itu, dan keputusan yang dibuat dalam keadaan lelah keesokan harinya sering melahirkan bug baru.') },
      { id: 'peta', title: 'Pegangan penggantinya: lihat akibat dan kepastian', body:
        p('Ganti pertanyaan “bisakah aku menemukannya?” dengan dua pertanyaan lain. Seberapa berat akibatnya kalau dibiarkan? Dan seberapa jelas jalan menuju penyebabnya?') +
        quad('Ke mana sebuah bug pergi', 'Contoh dari aplikasi pesan antar. Kotak yang disorot didahulukan.',
          ['Jalannya jelas', 'Jalannya gelap'], ['Akibat berat', 'Akibat ringan'],
          [['Betulkan sekarang', 'Ongkir dihitung dobel.'], ['Hentikan, lalu buru', 'Pesanan kadang hilang.'], ['Selipkan', 'Label salah tulis.'], ['Catat dan tinggalkan', 'Ikon berkedip.']], 1) +
        p('Kotak kanan atas sering salah ditangani. Karena berat, orang ingin langsung memburunya. Padahal setiap jam pencarian adalah satu jam lagi pesanan hilang. Matikan jalur yang bermasalah, alihkan pesanan lewat telepon, atau kembalikan versi lama. Perburuan boleh menyusul setelah tidak ada lagi yang dirugikan.') },
      { id: 'meninggalkan', title: 'Meninggalkan dengan baik', body:
        p('Membiarkan bug berbeda dengan melupakannya. Tiket yang ditinggalkan perlu cukup isi agar keputusannya bisa ditinjau.') +
        table(['Isi tiket', 'Contoh'],
          ['Yang terlihat', 'Ikon keranjang berkedip sekali, 3 kejadian dalam sebulan'],
          ['Akibatnya', 'Tidak mengubah isi keranjang, sudah diperiksa'],
          ['Yang sudah dicoba', 'Dua ponsel, jaringan lambat, keranjang penuh'],
          ['Keputusan', 'Tidak dikejar sekarang, dengan alasan akibatnya ringan'],
          ['Pembuka kembali', 'Ada laporan pembeli, atau isi keranjang ikut berubah']) +
        p('Baris terakhir yang membuatnya aman. Kamu tidak berkata “tidak akan pernah”. Kamu berkata “sampai salah satu dari ini terjadi”.',
          'Sampaikan juga keputusannya kepada orang yang melapor. “Kami tahu, akibatnya tidak mengubah pesanan, dan untuk sekarang kami mendahulukan hal lain” lebih enak diterima daripada tiket yang diam berbulan-bulan.') },
      { id: 'tipuan', title: 'Hati-hati dengan bug yang tampak ringan', body:
        p('Kedipan kecil kadang berasal dari sesuatu yang besar. Ikon yang digambar ulang mungkin menandakan keranjang dimuat dua kali, dan memuat dua kali suatu hari bisa menjadi memesan dua kali. Karena itu, sebelum meninggalkannya, luangkan waktu singkat untuk memeriksa apakah ada data yang ikut berubah.',
          'Beberapa jenis bug juga tidak boleh masuk kotak “ringan” hanya karena jarang: data orang yang terlihat oleh orang lain, uang yang selisih, dan apa pun yang menyangkut keselamatan. Satu kejadian sudah cukup untuk menaikkannya.') },
      { id: 'kapan-benar', title: 'Kapan mitos ini benar', body:
        p('Ada tempat di mana mengejar sampai dapat memang sikap yang tepat: alat kesehatan, sistem pembayaran inti, pengendali mesin. Di sana, kejadian yang tidak bisa dijelaskan sudah merupakan masalah, sekecil apa pun gejalanya.',
          'Mengejar juga sepadan ketika kamu sedang belajar, asalkan disebut belajar dan diberi batas waktu. Satu sore untuk memuaskan penasaran bisa mengajarkan cara kerja peramban lebih baik daripada membaca panduannya.',
          'Untuk selebihnya, ambil bug yang paling lama menggantung di pikiranmu dan taruh ia di peta tadi. Kalau ia jatuh di kanan bawah, tulis lima baris tiketnya, lalu kerjakan sesuatu yang ditunggu orang. Pintunya tidak tertutup rapat, dan sekarang ada tulisan di depannya yang menjelaskan alasannya.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w17-35-memendekkan-langkah-sebuah-bug',
    title: 'Memendekkan Langkah Bug Sampai Tidak Bisa Dikurangi',
    excerpt: 'Dari sepuluh langkah menjadi tiga: buang satu, coba lagi, kembalikan kalau bugnya hilang. Contoh lengkap dari fitur bagi tagihan di kasir kafe.',
    tags: ['Debugging', 'Metode'],
    lead: 'Resep yang menyebut “kenakan celemek biru” mungkin menghasilkan kue yang enak. Hanya saja, celemeknya tidak perlu ikut dituliskan. Catatan langkah bugmu juga penuh celemek.',
    sections: [
      { id: 'mengapa', title: 'Mengapa perlu dipendekkan', body:
        p('Kamu sudah bisa memunculkan bugnya. Setiap kali kesepuluh langkah diikuti, total tagihan di aplikasi kasir kafe berselisih. Sekarang muncul pertanyaan berikutnya: dari sepuluh langkah itu, mana yang benar-benar berperan?',
          'Urutan pendek lebih mudah dijalankan, lebih mudah dijelaskan, dan lebih mudah diubah menjadi tes. Manfaat terbesarnya adalah arah. Kalau tersisa tiga langkah dan ketiganya menyangkut diskon, kamu tahu berkas mana yang harus dibuka.') },
      { id: 'mulai', title: 'Langkah 1: tulis semuanya dari rekaman', body:
        p('Ambil dari video, jangan dari ingatan. Contoh lengkapnya:') +
        ol('Masuk sebagai kasir pagi.', 'Buka meja 7.', 'Tambah dua kopi susu.', 'Tambah satu roti bakar.', 'Beri catatan “tanpa gula”.', 'Pasang diskon 10%.', 'Bagi tagihan untuk tiga orang.', 'Hapus roti bakar.', 'Cetak nota sementara.', 'Bayar bagian orang pertama.') +
        p('Tentukan juga tanda gagalnya sebelum mulai, dan buat sejelas mungkin: “jumlah ketiga bagian tidak sama dengan total di layar”. Tanda yang kabur seperti “angkanya aneh” akan membuatmu ragu di setiap percobaan.',
          'Pastikan pula setiap percobaan dimulai dari keadaan yang sama, misalnya meja kosong yang baru dibuka. Sisa percobaan sebelumnya bisa mengacaukan hasil.') },
      { id: 'buang', title: 'Langkah 2: buang, coba, putuskan', body:
        p('Aturannya hanya dua. Kalau sebuah langkah dibuang dan bugnya masih muncul, langkah itu tidak diperlukan. Kalau bugnya hilang, kembalikan langkah itu dan coba buang yang lain.') +
        table(['Yang dibuang', 'Bug masih muncul?', 'Keputusan'],
          ['Cetak nota (9)', 'Ya', 'Buang'],
          ['Bayar orang pertama (10)', 'Ya', 'Buang'],
          ['Catatan “tanpa gula” (5)', 'Ya', 'Buang'],
          ['Diskon 10% (6)', 'Ya', 'Buang'],
          ['Hapus roti (8)', 'Tidak', 'Kembalikan'],
          ['Bagi tagihan (7)', 'Tidak', 'Kembalikan']) +
        p('Diskon yang ikut terbuang adalah kejutan yang berguna. Banyak orang akan menduga persentase sebagai biang keladinya dan menghabiskan siang di sana. Satu percobaan sudah membebaskannya dari tuduhan.') },
      { id: 'cepat', title: 'Langkah 3: potong lebih besar kalau daftarnya panjang', body:
        p('Membuang satu per satu nyaman untuk sepuluh langkah. Untuk empat puluh, mulailah dengan potongan besar: buang separuh sekaligus. Kalau bugnya masih muncul, kamu menghemat dua puluh percobaan. Kalau hilang, kembalikan dan coba seperempatnya.') +
        halve('Catatan yang terus menyusut', 'Contoh untuk catatan yang panjang. Angkanya jumlah langkah yang tersisa.',
          [40, 'Semua sentuhan dari rekaman'], [20, 'Separuh awal dibuang, bug masih ada'], [10, 'Bagian cetak dan bayar dibuang'], [5, 'Sisanya diperiksa satu per satu'], [3, 'Tidak ada lagi yang bisa dibuang']) +
        p('Beberapa langkah saling bergantung. Kamu tidak bisa menghapus roti yang belum pernah ditambahkan. Kalau membuang satu langkah membuat urutannya mustahil dijalankan, perlakukan pasangan itu sebagai satu kesatuan.') },
      { id: 'sederhana', title: 'Langkah 4: sederhanakan yang tersisa', body:
        p('Setelah tidak ada yang bisa dibuang, kecilkan isinya. Tiga orang bisa menjadi dua? Dua kopi bisa menjadi satu? Meja 7 bisa menjadi meja mana saja? Apakah harus kasir pagi?',
          'Di contoh ini hasil akhirnya: tambahkan dua barang, bagi tagihan untuk dua orang, hapus satu barang. Jumlah bagiannya masih memakai total lama.') +
        fig('Dari sepuluh menjadi tiga', 'Urutan terpendek hampir menyebut penyebabnya sendiri.',
          row(node('Tambah 2 barang', 'Total 40.000'), arr(), node('Bagi 2 orang', 'Masing-masing 20.000'), arr(), node('Hapus 1 barang', 'Total 25.000, bagian tetap 20.000', true))) +
        p('Baca urutan itu keras-keras. “Dibagi, lalu isinya berubah.” Dugaan yang wajar: pembagian dihitung sekali dan tidak dihitung ulang ketika isi tagihan berubah. Sekarang kamu tahu apa yang dicari di kode.') },
      { id: 'jebakan', title: 'Jebakan dan daftar periksa', body:
        p('Kalau bugnya hanya muncul sebagian waktu, satu percobaan yang aman belum berarti langkahnya diperlukan. Ulangi beberapa kali sebelum memutuskan. Waspadai juga bug yang berganti rupa: saat memendekkan, kamu bisa menemukan kesalahan lain dengan gejala mirip. Cocokkan dengan tanda gagal yang ditulis di awal, dan catat temuan baru di tiket terpisah.',
          'Hentikan pemendekan ketika penyebabnya sudah terang. Mengejar urutan yang sempurna setelah kamu tahu baris kodenya hanya menambah waktu.') +
        checks('Urutanmu sudah cukup pendek kalau',
          'Setiap langkah sudah pernah dicoba dibuang.',
          'Membuang langkah mana pun membuat bugnya hilang.',
          'Datanya sudah dikecilkan: jumlah barang, orang, dan akun.',
          'Tanda gagalnya bisa dijawab ya atau tidak.',
          'Rekan yang belum pernah melihat bug ini berhasil memunculkannya dari tulisanmu.') +
        p('Butir terakhir adalah ujian yang sebenarnya. Kirimkan tiga langkah itu kepada seseorang tanpa penjelasan tambahan. Kalau ia membalas “lho, iya”, catatanmu siap dibawa ke mana pun.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w17-36-kapan-kamu-berhenti-memburu',
    title: 'Kapan Kamu Berhenti Memburu Sebuah Bug?',
    excerpt: 'Sehari, tiga hari, atau sampai ada yang menegur? Tinjau cara kamu memutuskan berhenti, dan susun batas yang bisa kamu pegang sebelum mulai mencari.',
    tags: ['Refleksi', 'Prioritas'],
    lead: 'Ingat satu bug yang akhirnya kamu tinggalkan. Kamu mungkin masih hafal gejalanya. Yang lebih sulit diingat biasanya alasan kamu berhenti.',
    sections: [
      { id: 'jarang', title: 'Keputusan yang jarang terasa sebagai keputusan', body:
        p('Kebanyakan perburuan tidak diakhiri. Ia memudar. Ada rapat, ada permintaan lain, lalu tiketnya turun ke bawah daftar dan tidak dibuka lagi. Beberapa bulan kemudian seseorang bertanya, dan jawabanmu adalah “waktu itu sempat dicari”.',
          'Tidak ada yang salah dengan berhenti. Yang merugikan adalah berhenti tanpa tahu bahwa kamu berhenti, karena tidak ada catatan, tidak ada kabar, dan tidak ada syarat untuk kembali. Jawab lima pertanyaan berikut dengan bug tadi di kepala.') },
      { id: 'pemicu', title: 'Apa yang membuatmu berhenti waktu itu?', body:
        table(['Pemicunya', 'Yang mungkin ditunjukkan'],
          ['Batas waktu yang kamu tetapkan', 'Kamu memegang kendali atas pencarian'],
          ['Pekerjaan lain lebih mendesak', 'Prioritasnya jelas, periksa apakah alasannya tertulis'],
          ['Ditegur atau ditanya', 'Batasnya dipegang orang lain'],
          ['Kelelahan', 'Pencarian berjalan tanpa jeda dan tanpa teman bicara'],
          ['Tidak ingat', 'Kemungkinan besar memudar sendiri']) +
        p('Berhenti karena lelah itu wajar. Yang sering buruk adalah waktunya. Keputusan pukul sembilan malam cenderung ekstrem: menyerah sepenuhnya, atau memaksa sampai pagi. Kalau ini jawabanmu, tunda keputusannya sampai besok dan tulis dulu keadaan terakhir.') },
      { id: 'maju', title: 'Apakah kamu masih belajar sesuatu saat itu?', body:
        p('Lama waktu saja tidak banyak bercerita. Dua hari yang setiap jamnya menyingkirkan satu kemungkinan berbeda jauh dari dua hari mengulang percobaan yang sama.',
          'Coba ingat tiga jam terakhir sebelum berhenti. Kemungkinan apa yang gugur? Kalau kamu bisa menyebutnya, pencarianmu masih bergerak dan mungkin layak dilanjutkan. Kalau isinya hanya “kucoba lagi, siapa tahu”, kamu sudah berhenti mencari sebelum kamu berhenti bekerja.',
          'Ada cara sederhana untuk mengetahuinya selagi masih berjalan: setiap jam, tulis satu kalimat yang dimulai dengan “sekarang aku tahu bahwa…”. Jam yang kalimatnya kosong adalah tanda untuk mengganti cara, bertanya kepada orang lain, atau beristirahat.') +
        story('Tiga jam yang tampak sama', 'Contoh dari aplikasi absensi sekolah. Yang membedakan adalah apa yang diketahui sesudahnya.',
          { at: 'Jam 1', title: 'Ganti ponsel', text: 'Bug muncul di dua merek. Ponsel tersingkir.', tag: 'bergerak', mood: 'up' },
          { at: 'Jam 2', title: 'Ganti kelas', text: 'Hanya terjadi di kelas dengan murid pindahan.', tag: 'bergerak', mood: 'up' },
          { at: 'Jam 3', title: 'Coba lagi', text: 'Langkah sama, hasil sama. Tidak ada catatan baru.', tag: 'berputar', mood: 'down' }) },
      { id: 'tahu', title: 'Siapa yang tahu bahwa kamu berhenti?', body:
        ul(`${b('Pelapor tahu.')} Bagus, dan itu tidak mudah. Apakah ia juga tahu apa yang harus dilakukan kalau terjadi lagi?`,
          `${b('Hanya tim yang tahu.')} Guru yang melapor mungkin masih menunggu dan menganggap kamu sedang mengerjakannya.`,
          `${b('Hanya kamu.')} Orang berikutnya akan memulai dari awal, dan mungkin memilih jalan buntu yang sama.`,
          `${b('Tidak ada, termasuk kamu.')} Lihat lagi tiketnya sekarang. Statusnya mungkin masih “dikerjakan”.`) +
        p('Kalau kamu belum sempat mengabari, kalimat seperti ini sudah cukup: “Kami mencari dua hari dan belum menemukan penyebabnya. Untuk sementara kami berhenti. Kalau absen kosong lagi, tolong kirim nama kelas dan jamnya, itu akan membuka pencarian lagi.”') },
      { id: 'kini', title: 'Kalau muncul lagi besok, apa yang sudah berbeda?', body:
        p('Pertanyaan ini mengukur apakah waktu yang terpakai meninggalkan sesuatu. Mungkin sekarang ada pencatatan yang menangkap kejadian berikutnya. Mungkin ada daftar hal yang sudah tersingkir. Mungkin belum ada apa-apa.',
          'Jawaban “belum ada apa-apa” memberimu pekerjaan yang jelas dan kecil. Menambah satu catatan di tempat yang mencurigakan sering memerlukan waktu kurang dari satu jam, dan ia terus berjaga ketika kamu mengerjakan hal lain.',
          'Catat seperlunya saja. Jam, kelas, dan langkah terakhir sudah cukup untuk aplikasi absensi. Data pribadi murid tidak perlu ikut masuk ke catatan yang dibaca banyak orang.') +
        vs('Dua cara meninggalkan bug', 'Ditinggal begitu saja', 'Ditinggal dengan perangkap',
          ['Tiket sunyi', 'Tiket berisi yang tersingkir'], ['Menunggu dilaporkan', 'Pencatatan menunggu kejadian'], ['Mulai dari nol', 'Mulai dari jam kejadian']) },
      { id: 'menghantui', title: 'Mengapa ia masih kamu pikirkan?', body:
        p('Kalau bug itu masih terlintas saat mandi, dengarkan dulu alasannya. Kadang ada firasat bahwa akibatnya lebih berat daripada yang tertulis. Itu alasan yang baik untuk membukanya lagi. Kadang alasannya sekadar rasa penasaran, dan itu boleh diberi waktu luang tanpa mengganggu pekerjaan yang ditunggu orang.',
          'Kalau sebaliknya kamu sudah lupa sama sekali sampai membaca halaman ini, mungkin keputusanmu dulu memang tepat.') },
      { id: 'langkah', title: 'Satu langkah: tetapkan batas sebelum mulai', body:
        p('Untuk bug berikutnya, tulis tiga baris di tiket sebelum percobaan pertama:') +
        ol(`${b('Batas waktu.')} “Aku mencari sampai besok pukul 12.”`,
          `${b('Tanda untuk lanjut.')} “Diperpanjang kalau dalam tiga jam terakhir ada kemungkinan yang gugur.”`,
          `${b('Yang ditinggalkan.')} “Kalau berhenti, ada pencatatan baru dan kabar untuk pelapor.”`) +
        p('Batas itu boleh digeser. Gunanya memaksa kamu memilih secara sadar pada pukul 12, ketika kepala masih jernih, dan memberi tahu orang lain apa pilihanmu. Setelah itu, bug yang kamu tinggalkan benar-benar boleh ditinggalkan.') },
    ],
  },
];
