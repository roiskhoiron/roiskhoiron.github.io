import { p, ul, ol, b, pre, quote, table, vs, checks, story, chat, iceberg, dots, range } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w16-19-sehari-dengan-hp-termurah',
    title: 'Sehari Bekerja dengan HP Termurah di Rak',
    excerpt: 'Tinggalkan HP-mu di laci, pinjam yang paling murah, lalu selesaikan pekerjaan penggunamu sampai sore. Ini yang biasanya terlihat jam demi jam.',
    tags: ['Pengujian', 'Riset pengguna'],
    lead: 'Ada jenis pengetahuan yang tidak bisa masuk lewat laporan. Kamu baru mendapatkannya saat aplikasi buatanmu macet di tanganmu sendiri, di depan orang yang sedang menunggu.',
    sections: [
      { id: 'tukar', title: 'Tukar HP sebelum berangkat', body:
        p('Misalkan kamu membuat aplikasi untuk petugas pencatat meter air. Setiap hari mereka mendatangi puluhan rumah, memotret angka di meteran, mengetik jumlahnya, lalu berjalan ke rumah berikutnya. Di kantor, seluruh alurnya selesai dalam setengah menit.',
          'Suatu pagi kamu menaruh HP-mu di laci. Kamu meminjam HP cadangan yang paling murah, memasang aplikasinya dari awal, lalu ikut satu petugas berkeliling. Tugasmu satu: mencatat meteran sungguhan, dengan alat yang setara dengan milik mereka.',
          'Pertukaran itu mengubah posisimu. Selama ini kamu menonton orang memakai aplikasi. Hari ini kamu membutuhkannya agar bisa pulang.') },
      { id: 'jam', title: 'Yang terjadi dari pagi sampai sore', body:
        p('Hari seperti ini punya pola. Pagi terasa menyenangkan, lalu gangguan kecil mulai menumpuk.') +
        story('Satu hari, satu HP murah', 'Kejadiannya contoh, disusun dari gangguan yang umum di HP dengan memori dan baterai terbatas.',
          { at: '08.00', title: 'Semua masih lancar', text: 'Daftar rumah terunduh lewat Wi-Fi kantor. Kamu merasa aplikasinya cukup bagus.', mood: 'up' },
          { at: '09.30', title: 'Peta menghapus daftar', text: 'Kamu membuka peta sebentar. Saat kembali, daftar rumah dimuat ulang dari nol.', mood: 'down' },
          { at: '10.45', title: 'Tulisan menghilang', text: 'Matahari tegak di layar. Teks abu-abu muda menyatu dengan latar putih.', mood: 'down' },
          { at: '13.00', title: 'Jari meleset', text: 'Tangan berkeringat, tombol Simpan sempit, dan tetangganya adalah Hapus.', mood: 'down' },
          { at: '15.10', title: 'Baterai tinggal sedikit', text: 'Kamu mulai memilih rumah mana yang akan difoto.', tag: 'kamu mengakali' }) +
        p('Perhatikan kejadian terakhir. Tidak ada yang menyuruhmu berhemat. Kamu melakukannya sendiri, persis seperti petugas yang selama ini tidak pernah mengeluh.') },
      { id: 'laporan', title: 'Kenapa laporan tidak cukup', body:
        p('Kamu mungkin sudah tahu bahwa HP murah lebih lambat. Pengetahuan itu benar dan tidak menggerakkan apa-apa. Di papan tugas ia tampil sebagai satu baris: “optimalkan performa di perangkat rendah”. Baris itu bisa turun prioritas bertahun-tahun.',
          'Pengalaman memberi tiga hal yang tidak ada di baris tersebut. Kamu merasakan ' + b('urutannya') + ', yaitu gangguan mana yang datang saat tanganmu penuh. Kamu merasakan ' + b('penumpukannya') + ', karena jeda empat detik yang wajar di rumah pertama menjadi menyebalkan di rumah kedua puluh. Kamu juga merasakan ' + b('rasa malunya') + ', saat pemilik rumah menunggu dan kamu hanya bisa tersenyum.',
          'Setelah itu, percakapan di rapat berubah. Kamu bisa berkata, “Di rumah kelima fotonya hilang dan aku harus mengetuk pintu lagi.” Orang lebih mudah mengingat satu pintu daripada satu grafik.') +
        p('Ada pula hal yang tidak akan pernah menjadi laporan karena tidak terlihat sebagai kerusakan. Kamu menunggu sambil menahan pintu pagar dengan kaki. Kamu memindahkan HP ke tangan kiri supaya bisa membuka tutup meteran. Aplikasimu tidak salah apa-apa di sana, tetapi tombol yang hanya nyaman untuk tangan kanan mendadak terasa seperti keputusan yang perlu ditinjau.') },
      { id: 'geser', title: 'Yang sebenarnya bergeser', body:
        p('Hal terpenting dari hari itu biasanya terasa menjelang siang. Kamu sadar bahwa sinyal lemah, layar silau, dan memori sempit ada di setiap rumah. Bagi petugas, keadaan itu adalah pekerjaan biasa. Tempat yang aneh justru mejamu: teduh, datar, berlistrik, dan ber-Wi-Fi.') +
        vs('Kalimat yang berubah setelah sehari di luar', 'Sebelum berangkat', 'Setelah pulang',
          ['“Daftarnya cepat kok.”', '“Daftarnya cepat kalau tidak ditinggal ke peta.”'],
          ['“Warna ini bersih.”', '“Warna ini hilang pukul sebelas.”'],
          ['“Fotonya otomatis terkirim.”', '“Terkirim kalau aplikasinya belum ditutup.”'],
          ['“Petugasnya kurang teliti.”', '“Tombolnya terlalu dekat.”']) },
      { id: 'pulang', title: 'Bawa pulang sesuatu yang bisa dikerjakan', body:
        p('Rasa kesal cepat menguap. Esok paginya mejamu kembali terasa normal, jadi olah catatanmu selagi masih hangat.') +
        ol('Kelompokkan catatan menurut penyebab: jaringan, memori, layar, baterai, atau sentuhan.',
          'Tandai yang muncul berulang. Gangguan kecil yang terjadi di setiap rumah sering lebih mahal daripada gangguan besar yang terjadi sekali.',
          'Pilih satu yang menghilangkan pekerjaan orang, misalnya foto atau isian yang lenyap. Dahulukan itu daripada yang sekadar lambat.',
          'Tulis cara memunculkannya lagi di meja, supaya perbaikannya bisa dibuktikan.') +
        p('Terakhir, tunjukkan daftarnya kepada petugas yang kamu ikuti. Minta ia mencoret yang menurutnya sepele dan menambahkan yang belum kamu temui. Sepuluh menit bersamanya sering mengubah urutan yang kamu susun sendirian.') },
      { id: 'batas', title: 'Satu hari tetap hanya satu hari', body:
        p('Jangan membawa pulang kesimpulan yang terlalu besar. Kamu mencoba satu HP, satu rute, satu cuaca. Kamu juga masih pemula di pekerjaan itu, jadi sebagian kesulitanmu mungkin tidak dialami petugas yang sudah hafal jalannya. Cocokkan catatanmu dengan mereka sebelum mengubah alur kerja.',
          'Cara ini juga tidak cocok untuk semua pekerjaan. Kamu tidak bisa mengambil alih meja dokter atau kemudi truk hanya demi mencoba aplikasi. Untuk yang seperti itu, duduklah di dekat mereka, minta izin, dan amati.',
          'Untuk selebihnya, satu hari sudah cukup sebagai pembuka. Letakkan HP-mu di laci, isi daya HP yang murah itu, dan jangan membawa charger. Penggunamu juga tidak membawanya.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w16-20-maaf-bu-boleh-sekali-lagi',
    title: '“Maaf, Bu, Boleh Sekali Lagi?”',
    excerpt: 'Kamu sedang mencoba aplikasimu di depan orang sungguhan, lalu hasil kerjanya lenyap. Apa yang perlu dilakukan sebelum rasa malu menghapus petunjuknya.',
    tags: ['Pengujian', 'Mobile'],
    lead: 'Layar berkedip sekali, lalu menampilkan halaman depan yang ramah seolah kamu baru datang. Di depanmu, seseorang masih memegang kartunya dan menunggu diberi tahu bahwa semuanya sudah selesai.',
    sections: [
      { id: 'kios', title: 'Di depan kios, tidak ada tombol jeda', body:
        p('Bayangkan kamu menemani petugas koperasi pasar mendaftarkan anggota baru. Kali ini kamu yang memegang HP-nya. Pemilik kios menyebutkan nama, alamat, dan nomor telepon sambil melayani pembeli. Kamu mengetik, membuka kamera, memotret kartu identitasnya, lalu kembali ke formulir.',
          'Formulirnya kosong. Lebih tepatnya, formulirnya tidak ada. Yang tampil adalah halaman depan.') +
        chat('Percakapan yang tidak enak', 'Permintaan maafnya diucapkan petugas. Penyebabnya ada di kode.',
          { who: 'Kamu', text: 'Maaf, Bu, boleh saya foto kartunya sekali lagi?', me: true },
          { who: 'Pemilik kios', text: 'Lho, yang tadi ke mana?' },
          { who: 'Kamu', text: 'Hilang, Bu. Namanya juga harus saya ketik ulang.', me: true },
          { who: 'Petugas', text: 'Biasanya memang dua kali, Bu. Tidak apa-apa.' }) +
        p('Kalimat petugas itu yang paling penting. “Biasanya.” Ia sudah lama tahu, sudah menghitung waktunya, dan tidak pernah melapor.') },
      { id: 'terjadi', title: 'Apa yang terjadi di balik kedipan', body:
        p('Kamera termasuk aplikasi yang rakus memori. Di HP yang memorinya pas-pasan, sistem operasi perlu mencari ruang, dan aplikasi yang sedang tidak tampak di layar adalah calon pertama untuk ditutup. Aplikasimu ada di urutan itu selama kamera terbuka.',
          'Ketika kamu selesai memotret, sistem membuka kembali aplikasimu. Jika isian hanya hidup di memori, semuanya ikut hilang saat prosesnya ditutup. Jika aplikasimu tidak menyimpan catatan “tadi sedang di langkah foto”, ia memulai dari depan. Hasil fotonya pun tidak punya tempat pulang.',
          'Di HP-mu yang lega, sistem tidak perlu menutup apa pun. Itu sebabnya kejadian ini terlihat seperti kebetulan setiap kali diceritakan di kantor.') +
        p('Ada akibat yang lebih halus. Pemilik kios mulai ragu apakah kartunya aman, sebab sudah difoto dua kali dan foto pertamanya entah ke mana. Bagimu itu kehilangan data. Baginya itu pertanyaan tentang siapa yang memegang identitasnya.') },
      { id: 'tanda', title: 'Tanda yang muncul sebelum kejadian', body:
        ul('Petugas menyebut kata “kadang” dan “biasanya” dengan nada datar.',
          'Mereka memotret kartu lebih dulu dengan kamera biasa, baru membuka aplikasimu.',
          'Data nama tersimpan rapi, tetapi kolom fotonya sering kosong atau tertinggal.',
          'Ada anggota yang tercatat dua kali dengan jarak beberapa menit.',
          'Aplikasi menampilkan layar pembuka setiap kali kembali dari kamera, padahal baru ditinggal sebentar.') +
        p('Tanda terakhir bisa kamu lihat sendiri. Kembali dari aplikasi lain seharusnya mendarat di layar yang sama. Jika kamu melihat layar pembuka lagi, prosesnya kemungkinan besar dimulai ulang.') +
        p('Kalau kamu menemukan dua atau lebih dari tanda di atas, jangan menunggu ada yang melapor. Mintalah izin melihat satu pendaftaran dari awal sampai akhir, dan perhatikan saat mereka kembali dari kamera.') },
      { id: 'sepuluh', title: 'Sepuluh menit yang menyelamatkan petunjuk', body:
        p('Dorongan pertamamu adalah memperbaiki suasana. Turuti dulu, sebab orang di depanmu lebih penting daripada bug. Setelah itu, tangkap petunjuknya sebelum kamu lupa.') +
        table(['Menit', 'Lakukan', 'Alasannya'],
          ['0–3', 'Tulis datanya di kertas, selesaikan pendaftaran', 'Orangnya tidak ikut menanggung percobaanmu'],
          ['3–4', 'Catat jam, merek HP, dan versi aplikasi', 'Catatan server bisa dicocokkan nanti'],
          ['4–6', 'Tulis langkah persis, termasuk aplikasi lain yang terbuka', 'Kamera, peta, dan pesan ikut memakan memori'],
          ['6–8', 'Tanyakan ke petugas sejak kapan dan seberapa sering', 'Kamu mendapat ukuran masalah'],
          ['8–10', 'Ulangi dengan data palsu di sudut yang sepi', 'Kamu tahu apakah polanya tetap']) +
        p('Hapus kertas berisi data orang itu setelah pendaftarannya masuk. Catatan darurat tetap berisi nomor identitas seseorang.') },
      { id: 'jangan', title: 'Kalimat yang sebaiknya ditahan', body:
        p('Ada dua kalimat yang mudah keluar pada saat begini. Yang pertama, “HP-nya memang sudah tua.” Kalimat itu memindahkan kesalahan ke barang milik kantor atau milik petugas, padahal HP-nya berperilaku sesuai aturan sistemnya. Yang kedua, “Nanti saya perbaiki,” tanpa tanggal dan tanpa catatan. Petugas sudah sering mendengar versi itu.',
          'Ganti dengan sesuatu yang bisa ditagih:') +
        quote('“Isiannya hilang waktu kamera dibuka. Sudah saya catat jamnya. Besok saya coba munculkan lagi di kantor, dan lusa saya kabari hasilnya. Sementara itu, foto kartunya sebelum mulai mengetik ya.”') +
        p('Jalan sementara di kalimat terakhir hanya berguna kalau memang mengurangi kerugian. Dalam contoh ini, yang hilang tinggal foto. Uji dulu jalan itu sekali sebelum menyarankannya kepada semua petugas.') },
      { id: 'lain', title: 'Kalau ternyata sebabnya lain', body:
        p('Kembali ke halaman depan tidak selalu berarti memori penuh. Aplikasi bisa saja mogok karena ukuran foto, sesi masuk bisa habis, atau tombol kembali diarahkan ke tempat yang salah. Jangan menulis penyebab di laporanmu sebelum memeriksanya. Tulis yang kamu lihat, lalu beri tanda mana yang masih dugaan.',
          'Kejadian memalukan di depan satu kios adalah harga yang murah untuk mendapat laporan selengkap itu. Yang mahal adalah pulang dengan cerita lucu dan tanpa catatan.') +
        p('Kalau kemudian terbukti memang proses yang ditutup, arah perbaikannya sudah jelas: simpan setiap isian begitu diketik, tulis langkah terakhirnya, dan pulihkan keduanya saat aplikasi terbuka lagi.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w16-21-khusus-bagi-siapa',
    title: '“Kasus Khusus” Itu Khusus bagi Siapa?',
    excerpt: 'Label “khusus” di tiket diam-diam menetapkan mejamu sebagai ukuran normal. Cara memeriksa label itu sebelum ia menurunkan prioritas masalah orang banyak.',
    tags: ['Cara berpikir', 'Produk'],
    lead: 'Setiap kali menulis “kasus khusus” di sebuah tiket, kamu sedang menyatakan apa yang dianggap biasa. Pernyataan itu jarang diperiksa, karena tidak terasa seperti pernyataan.',
    sections: [
      { id: 'label', title: 'Label kecil yang bekerja diam-diam', body:
        p('Ambil contoh aplikasi perbankan. Seorang nasabah gagal masuk karena kode sekali pakai baru tiba setelah lima menit, sedangkan kodenya kedaluwarsa dalam tiga menit. Tiketnya ditulis: “Kasus khusus, SMS terlambat.” Prioritasnya rendah, dan ia tenggelam.',
          'Label itu terasa netral, padahal melakukan dua hal. Ia menyatakan bahwa keadaan ini jarang. Ia juga menyatakan bahwa sistemnya sudah benar untuk keadaan yang wajar. Keduanya mungkin betul. Tidak satu pun sudah dihitung.',
          'Bagi nasabah yang tinggal di daerah dengan sinyal pas-pasan, SMS terlambat adalah pengalaman setiap kali masuk. Dari kursinya, yang jarang terjadi adalah kode datang tepat waktu.') },
      { id: 'prinsip', title: 'Normal selalu punya alamat', body:
        p('Prinsipnya sederhana: ' + b('“normal” adalah keadaan tempat kamu berdiri saat mengatakannya.') + ' Kamu bekerja berjam-jam di satu tempat, dengan alat yang sama, dan setiap uji coba berlangsung di sana. Otakmu menghitung pengalaman itu ribuan kali, lalu menyebutnya kewajaran.',
          'Jadi, pada setiap label “khusus” sebenarnya ada tiga pertanyaan yang tertinggal.') +
        table(['Pertanyaan', 'Yang dicari', 'Contoh pada kode masuk'],
          ['Khusus bagi siapa?', 'Kelompok yang mengalaminya', 'Nasabah di luar kota besar'],
          ['Seberapa sering bagi mereka?', 'Frekuensi per orang', 'Hampir setiap kali masuk'],
          ['Apa jadinya kalau gagal?', 'Akibat di hidup nyata', 'Tidak bisa membayar saat dibutuhkan']) +
        p('Pertanyaan kedua paling sering mengejutkan. Masalah yang muncul di dua persen dari seluruh kejadian terdengar kecil. Dua persen itu, sekadar angka contoh, bisa tersebar tipis pada semua orang. Bisa juga menumpuk pada sekelompok orang yang sama, setiap hari. Rata-rata keduanya persis sama, sedangkan pengalaman orangnya jauh berbeda.') +
        p('Karena itu, sebelum berdebat tentang prioritas, pecahlah angkanya menurut kelompok. Bandingkan kegagalan masuk per wilayah, per jenis HP, atau per operator. Kalau satu kelompok menonjol, kata “jarang” sudah gugur bagi mereka, walaupun angka keseluruhannya tetap kecil.') },
      { id: 'trotoar', title: 'Contoh yang lebih tua dari HP', body:
        p('Trotoar dengan tepi setinggi betis terasa biasa bagi orang yang langkahnya ringan. Pengguna kursi roda pernah dianggap sebagai pengecualian. Ketika bagian tepinya dilandaikan, yang ikut terbantu ternyata orang tua yang mendorong kereta bayi, pengantar barang dengan troli, dan pelancong dengan koper.',
          'Polanya berulang di perangkat lunak. Tulisan yang kontras untuk layar silau juga menolong orang yang matanya lelah. Halaman yang ringan untuk sinyal lemah terasa lebih gesit di Wi-Fi. Isian yang tersimpan untuk HP kecil menyelamatkan pemilik HP mahal yang ditelepon di tengah pengisian.') +
        iceberg('Di balik satu tiket “kasus khusus”', 'Label di atas pendek. Yang ditinggalkannya di bawah jauh lebih panjang.', 'Kasus khusus: SMS terlambat',
          'Orang yang mencoba tiga kali lalu berhenti', 'Pertanyaan yang masuk ke petugas cabang, tanpa tercatat sebagai bug', 'Nasabah yang meminjam HP saudaranya', 'Mereka yang tidak pernah berhasil masuk dan tidak muncul di data') },
      { id: 'data', title: 'Hati-hati, datamu ikut memihak', body:
        p('Kamu bisa membantah, “Datanya bilang pengguna seperti itu sedikit.” Periksa dari mana data itu berasal. Statistik pemakaian mencatat orang yang berhasil memakai. Orang yang menyerah di halaman masuk akan tampak sebagai kunjungan singkat, atau tidak tampak sama sekali jika halamannya gagal dimuat.',
          'Jadi, sedikitnya pengguna HP lemah punya dua kemungkinan arti. Mungkin mereka memang sedikit. Mungkin aplikasimu sudah mengusir mereka. Untuk membedakannya, bandingkan dengan sumber di luar aplikasimu: tanya petugas lapangan, lihat siapa yang masih datang ke loket, atau tanya orang yang berhenti memakai.') },
      { id: 'patah', title: 'Di mana prinsip ini berhenti', body:
        p('Kasus yang benar-benar khusus tetap ada. Seseorang membuka aplikasimu dari layar mesin cuci pintar, sekali, karena iseng. Kamu tidak berutang perbaikan untuk itu. Menganggap semua keadaan sama penting juga melumpuhkan tim, karena tenaga selalu terbatas.',
          'Jumlah pengguna pun tetap boleh menjadi pertimbangan. Yang diminta prinsip ini hanya satu: hitung dulu, baru beri label. Kelompok yang kecil dengan akibat yang berat, misalnya tidak bisa mengakses uangnya sendiri, layak didahulukan daripada kelompok besar yang hanya terganggu oleh animasi.') },
      { id: 'pakai', title: 'Ganti kata, ganti percakapan', body:
        p('Cobalah melarang kata “khusus” pada judul tiket untuk sementara. Tulis keadaannya, orangnya, dan akibatnya: “Nasabah dengan sinyal lemah tidak bisa masuk karena kode kedaluwarsa sebelum tiba.” Tiket itu lebih panjang beberapa kata, dan jauh lebih sulit diabaikan.',
          'Lalu, sebelum memutuskan prioritasnya, balikkan sudut pandangnya sebentar. Andai seluruh timmu bekerja dari tempat nasabah itu, apakah masalah ini masih akan ditulis di bawah? Jawabannya sering cukup untuk memindahkan satu tiket ke atas.') +
        p('Untuk nasabah tadi, perbaikannya ternyata bisa sederhana: kode berlaku lebih lama dalam batas yang disetujui tim keamanan, atau disediakan cara masuk lain yang tidak bergantung pada SMS. Pilihan itu baru dibicarakan setelah orang berhenti menyebutnya pengecualian.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w16-22-emulator-sudah-mewakili',
    title: 'Mitos: Emulator Sudah Mewakili HP Murah',
    excerpt: 'Emulator hebat untuk banyak hal, tetapi ia tidak berkeringat, tidak kepanasan, dan tidak berdiri di bawah matahari. Kapan memakainya, kapan mengambil HP asli.',
    tags: ['Pengujian', 'Mobile'],
    lead: 'Di layar laptopmu, sebuah HP murah tampil lengkap dengan bingkainya. Ukurannya cocok, versi sistemnya cocok, semua tombol bekerja. Wajar kalau kamu merasa sudah memeriksanya.',
    sections: [
      { id: 'masuk-akal', title: 'Kepercayaan ini punya dasar', body:
        p('Emulator menjalankan sistem operasi yang sungguhan. Kamu bisa memilih lebar layar, kerapatan piksel, versi sistem, bahasa, bahkan jumlah memori. Emulator Android juga bisa meniru jaringan lambat, baterai rendah, dan lokasi palsu. Semuanya tersedia dalam beberapa klik dan bisa dijalankan otomatis setiap kode berubah.',
          'Ia juga murah dan selalu ada. Tidak ada kabel yang hilang, tidak ada HP yang sedang dipinjam. Untuk sebagian besar pertanyaan harian, emulator memang jawaban terbaik. Masalahnya muncul ketika satu centang hijau di emulator diterjemahkan menjadi “aman di HP murah”.') },
      { id: 'laptop', title: 'HP pinjaman, tenaga laptop', body:
        p('Emulator memakai prosesor dan penyimpanan komputermu. Menurunkan angka memori tidak otomatis membuat prosesornya selemah HP murah, dan kecepatan baca tulisnya tetap kecepatan laptop. Kadang yang terjadi malah kebalikannya: emulator tersendat karena laptopmu sibuk, lalu kamu mengira aplikasimu yang berat.',
          'Karena itu, angka kecepatan dari emulator sebaiknya tidak dijadikan bukti ke arah mana pun. Ada pula gejala yang hanya muncul di perangkat nyata, misalnya HP yang melambat setelah panas, atau pengaturan hemat baterai bawaan pabrik yang menghentikan pekerjaan di latar belakang.') +
        dots('Seberapa jauh emulator bisa dipercaya', 'Perbandingan kasar dalam titik, berdasarkan cara kerjanya, tanpa pengukuran.',
          ['Tata letak layar', 5, 'Ukuran dan huruf besar terlihat jelas.'],
          ['Versi sistem', 5, 'Perilaku izin per versi mudah dicoba.'],
          ['Jaringan buruk', 3, 'Lambat bisa ditiru, sinyal yang naik turun lebih sulit.'],
          ['Kecepatan', 1, 'Tenaganya milik laptop.'],
          ['Sentuhan dan silau', 0, 'Tidak ada jari dan tidak ada matahari.']) +
        p('Kamera, sensor, dan sidik jari di emulator juga berupa tiruan. Alurnya bisa dicoba, sedangkan perilaku aslinya belum tentu sama. Kamera sungguhan menghasilkan berkas yang jauh lebih besar dan memerlukan waktu untuk mencari fokus.') },
      { id: 'gerbang', title: 'Contoh di gerbang stasiun', body:
        p('Misalkan kamu membuat halaman tiket kereta dengan kode QR. Di emulator, kodenya tampil di tengah, tajam, muat di semua ukuran layar. Ujinya lulus.',
          'Di gerbang, penumpang datang dengan layar yang diredupkan demi baterai. Pelindung layarnya baret. Satu tangan memegang koper, tangan lain mencoba menggulir halaman untuk menemukan kodenya, sementara antrean mendesak dari belakang. Pemindai gagal membaca, dan petugas meminta kecerahan dinaikkan.',
          'Tidak ada baris kode yang salah menurut emulator. Perbaikannya baru terpikir setelah melihat gerbangnya: naikkan kecerahan otomatis saat kode ditampilkan, letakkan kode di bagian paling atas, dan simpan salinannya agar tetap terbuka tanpa sinyal.') +
        p('Temuan seperti itu tidak bisa dicari dengan menatap layar lebih lama. Ia muncul dari pertemuan antara aplikasi, tangan yang sibuk, mesin pemindai, dan orang yang mulai tidak sabar.') },
      { id: 'biaya', title: 'Harga dari mempercayainya penuh', body:
        ul('Laporan pengguna dijawab “di sini jalan”, karena yang dibuka adalah emulator.',
          'Perbaikan kecepatan diarahkan ke tempat yang salah, sebab angkanya diambil dari laptop.',
          'Tombol kecil lolos berkali-kali. Penunjuk tetikus jauh lebih presisi daripada ibu jari yang basah.',
          'Tim merasa sudah menguji HP murah, sehingga usulan membeli satu unit sungguhan tampak mubazir.') +
        p('Kerugian terakhir paling awet. Centang yang salah menutup pintu untuk pertanyaan berikutnya.') },
      { id: 'ganti', title: 'Bagi tugasnya', body:
        p('Gantilah pertanyaan “emulator atau HP asli?” dengan “apa yang ingin kuketahui?”. Alatnya mengikuti jawaban.') +
        table(['Yang ingin diketahui', 'Pakai', 'Kapan'],
          ['Apakah tombol terpotong di layar kecil?', 'Emulator', 'Setiap mengubah tampilan'],
          ['Apakah alurnya selamat saat jaringan putus?', 'Emulator, lalu HP', 'Setiap mengubah pengiriman data'],
          ['Berapa detik sampai bisa dipakai?', 'HP murah', 'Sebelum rilis besar'],
          ['Terbaca di luar ruangan?', 'HP murah, di luar', 'Setiap mengubah warna'],
          ['Tahan berapa jam?', 'HP murah, tanpa kabel', 'Saat menyentuh lokasi atau kamera']) +
        p('Baris paling atas dikerjakan puluhan kali seminggu, baris paling bawah mungkin sekali sebulan. Pembagian ini membuat HP asli tidak terasa sebagai beban.') },
      { id: 'benar', title: 'Kapan mitos ini benar', body:
        p('Kalau perubahanmu hanya soal teks, urutan kolom, atau aturan izin di versi sistem tertentu, emulator sudah mencukupi. Untuk aplikasi internal yang dipakai di tablet kantor yang seragam, satu tablet itu lebih berguna daripada sederet HP murah.',
          'Emulator juga menang saat kamu butuh lebar cakupan. Menjalankan uji yang sama di delapan versi sistem hampir mustahil dilakukan dengan tangan. Biarkan ia menangani jumlah.',
          'Untuk urusan rasa, waktu, dan cuaca, ambil HP yang sungguhan. Pegang dengan satu tangan, keluar dari ruangan, lalu coba selesaikan satu tugas sambil berdiri.') +
        p('Kalau HP asli belum tersedia, tulis saja batasnya dengan jujur di catatan uji: “Dicoba di emulator, belum di perangkat fisik.” Pembaca berikutnya jadi tahu pertanyaan mana yang masih terbuka, dan tidak mengira semuanya sudah terjawab.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w16-23-setengah-hari-jadi-pengguna',
    title: 'Setengah Hari Menjadi Penggunamu Sendiri',
    excerpt: 'Panduan dari menyiapkan HP pinjaman sampai menyusun daftar pekerjaan, dengan contoh pencatatan di posyandu. Bekal utamanya hanya jam dan satu kata.',
    tags: ['Riset pengguna', 'Pengujian'],
    lead: 'Kamu hanya butuh satu HP pinjaman, satu tugas sungguhan, dan kesediaan untuk tidak memakai jalan pintas yang kamu buat sendiri.',
    sections: [
      { id: 'siap', title: 'Siapkan sehari sebelumnya', body:
        p('Contoh yang akan kita ikuti adalah aplikasi pencatatan untuk kader posyandu. Dalam satu pagi mereka menimbang puluhan balita, mengukur tinggi, dan mencatat hasilnya. Ruangannya ramai, dan meja catatannya sering berupa bangku plastik.') +
        ol(`${b('Pinjam HP yang setara.')} Tanya kader memakai HP apa, lalu cari yang kelasnya sama. Jangan memakai HP lamamu yang dulu mahal, karena kemampuannya bisa jauh lebih tinggi.`,
          `${b('Buat ia terasa milik orang.')} Pasang beberapa aplikasi umum, isi penyimpanannya sebagian, dan biarkan notifikasi menyala. HP yang baru dikosongkan berperilaku terlalu baik.`,
          `${b('Pasang aplikasimu dari tempat yang sama dengan pengguna.')} Masuk dengan akun biasa, tanpa hak admin dan tanpa menu rahasia.`,
          `${b('Pakai data latihan.')} Kamu tidak boleh mengacaukan catatan kesehatan anak sungguhan demi percobaan. Sediakan akun uji atau tempat uji yang terpisah.`) },
      { id: 'tugas', title: 'Pilih tugas dengan garis akhir', body:
        p('“Mencoba aplikasi” terlalu longgar. Kamu akan membuka menu, mengangguk, lalu merasa selesai. Tulislah tugas yang bisa gagal: “Catat berat dan tinggi dua belas balita, lalu kirim rekapnya sebelum pukul sebelas.”',
          'Tugas ini punya jumlah, batas waktu, dan hasil. Mintalah seorang rekan membacakan angkanya dengan kecepatan orang yang sedang menimbang anak rewel. Berdirilah, atau duduk di bangku tanpa meja.',
          'Kalau kader mengizinkan, lebih baik lagi kalau kamu hadir di kegiatan aslinya dan mencatat berdampingan dengan mereka. Catatan resmi tetap di tangan kader, sedangkan catatanmu hanya latihan. Jaga juga nama dan data anak yang kamu dengar.') +
        p('Tentukan juga kapan kamu boleh berhenti. Kalau aplikasinya benar-benar macet, lakukan apa yang akan dilakukan kader, misalnya menulis di buku. Catat jam berpindahnya. Titik ketika orang kembali ke kertas adalah temuan yang sangat jelas.') },
      { id: 'catat', title: 'Satu kata dan jamnya', body:
        p('Saat kesal, kamu tergoda berhenti dan menganalisis. Jangan. Pengguna tidak berhenti untuk memeriksa penyebab. Tulis satu kata beserta jamnya di kertas, lalu lanjutkan pekerjaanmu.') +
        pre('08.41  tunggu\n08.52  hilang      (habis buka WhatsApp)\n08.55  kecil       (tombol koma)\n09.03  tunggu\n09.10  tertutup    (tombol Simpan)\n09.18  tunggu\n09.26  hilang      (habis ditelepon)\n09.40  ragu        (sudah tersimpan belum?)\n09.52  tunggu') +
        p('Kata yang pendek cukup untuk memancing ingatanmu nanti, asalkan kamu mengolahnya di hari yang sama. Jamnya berguna untuk mencocokkan dengan catatan server, juga memperlihatkan jarak antara satu gangguan dan gangguan berikutnya.') +
        p('Perhatikan pola pada contoh itu. Dua kejadian “hilang” sama-sama terjadi setelah aplikasi ditinggalkan sebentar. Kamu belum tahu penyebab pastinya, tetapi sudah punya petunjuk tentang cara memunculkannya kembali.') },
      { id: 'curang', title: 'Jalan pintas yang harus kamu tahan', body:
        p('Sebagai pembuatnya, kamu tahu terlalu banyak. Tiap jalan pintas di bawah ini menghapus satu temuan dari catatanmu.') +
        vs('Tahan tanganmu', 'Godaan', 'Yang dilakukan kader',
          ['Menutup paksa lalu membuka lagi', 'Menunggu, lalu menekan sekali lagi'],
          ['Menyambung ke Wi-Fi kantor', 'Memakai paket datanya sendiri'],
          ['Menghapus data aplikasi', 'Tidak tahu itu bisa dilakukan'],
          ['Menghindari tombol yang rusak', 'Menekannya karena tulisannya cocok']) },
      { id: 'urut', title: 'Ubah catatan menjadi urutan kerja', body:
        p('Hitung kata yang sama, lalu beri akibatnya. Dari contoh di atas hasilnya begini.') +
        table(['Kata', 'Muncul', 'Akibat', 'Urutan'],
          ['hilang', '2 kali', 'Mengetik ulang, angka bisa tertukar', '1'],
          ['tunggu', '4 kali', 'Antrean anak memanjang', '2'],
          ['ragu', '1 kali', 'Data dicatat dua kali', '3'],
          ['tertutup', '1 kali', 'Perlu satu ketukan tambahan', '4'],
          ['kecil', '1 kali', 'Salah angka di belakang koma', '5']) +
        p('Urutan awalnya mengikuti jumlah, lalu akibat boleh menggesernya. “Hilang” kalah sering dari “tunggu”, tetapi ia menghapus kerja orang. Baris “kecil” pun masih bisa kamu perdebatkan: kalau koma yang meleset membuat catatan berat keliru, ia layak naik.') +
        checks('Setengah hari yang berhasil',
          'HP-nya setara dengan milik pengguna, dan tidak tersambung ke Wi-Fi kantor.',
          'Tugasnya selesai sampai garis akhir, atau kamu tahu persis kenapa gagal.',
          'Setiap rasa kesal tercatat dengan jam.',
          'Catatan sudah diurutkan pada hari yang sama.',
          'Satu pengguna sungguhan sudah melihat daftarnya dan mengoreksi.',
          'Satu perbaikan dipilih, dan yang lain tetap tertulis.') },
      { id: 'batas', title: 'Jangan lupa siapa yang asli', body:
        p('Setengah hari ini membuatmu lebih peka, lalu berhenti di situ. Kader yang sudah tiga tahun mencatat punya kecepatan, kebiasaan, dan kebutuhan yang tidak bisa kamu tiru. Kader senior dengan kacamata baca akan menemukan hal yang luput dari matamu. Bawalah daftarmu kepada mereka sebagai pembuka obrolan: “Ini yang membuatku kesal. Yang membuat Ibu kesal apa?”') +
        p('Setelah satu perbaikan selesai, ulangi tugas yang sama dengan HP yang sama. Dua belas balita, batas waktu yang sama. Jumlah kata di kertasmu seharusnya berkurang, dan kalau tidak, kamu tahu perbaikannya belum menyentuh yang mengganggu.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w16-24-jarak-hp-mu-dan-hp-mereka',
    title: 'Seberapa Jauh HP Ujimu dari HP Mereka?',
    excerpt: 'Lima pertanyaan untuk mengukur jarak antara perangkat di mejamu dan perangkat di tangan pengguna, berikut arti dari setiap jawabannya.',
    tags: ['Refleksi', 'Pengujian'],
    lead: 'Ambil HP yang paling sering kamu pakai untuk mencoba aplikasi. Letakkan di meja. Sekarang bayangkan HP milik orang yang paling sering mengeluh, dan letakkan di sebelahnya.',
    sections: [
      { id: 'dua', title: 'Tulis dua nama perangkat', body:
        p('Pertanyaan pertama kelihatan sepele: ' + b('perangkat apa yang paling sering kamu pakai untuk mencoba, dan perangkat apa yang paling banyak dipakai penggunamu?'),
          'Kebanyakan orang menjawab bagian pertama dalam sedetik, lalu melambat di bagian kedua. Kecepatan jawabanmu sendiri sudah merupakan informasi.') +
        ul(`${b('Kamu tahu keduanya.')} Lanjutkan ke pengukuran jarak di bawah.`,
          `${b('Kamu menebak yang kedua.')} Tulis tebakanmu, beri tanda tanya, dan simpan untuk dicocokkan.`,
          `${b('Kamu menjawab “macam-macam”.')} Itu mungkin benar, tetapi belum bisa dipakai. Macam-macam pun punya yang terbanyak dan yang terlemah.`) +
        p('Sebagai contoh sepanjang tulisan ini, pakailah aplikasi pengumuman sekolah untuk orang tua murid. Pembuatnya mencoba di HP kerja keluaran terbaru. Orang tua membukanya di HP yang juga dipakai anaknya bermain, dengan penyimpanan yang nyaris penuh.') },
      { id: 'jarak', title: 'Jaraknya ada di beberapa sumbu', body:
        p('Harga saja kurang menjelaskan. Dua HP dengan harga mirip bisa berbeda jauh pada memori atau ukuran layar. Isilah perbandingan seperti contoh ini dengan perangkatmu sendiri.') +
        range('Contoh jarak pada aplikasi sekolah', 'Angka contoh untuk memori kerja HP. Lebar batang menunjukkan rentang yang mungkin kamu temui.', 'GB', 16,
          { name: 'HP pembuat', from: 12, to: 12, note: 'satu unit' },
          { name: 'HP orang tua pada umumnya', from: 4, to: 8, note: 'banyak merek' },
          { name: 'HP yang paling lemah', from: 2, to: 3, note: 'masih dipakai' }) +
        p('Lakukan hal yang sama untuk versi sistem, lebar layar, sisa penyimpanan, umur baterai, dan jenis paket internet. Biasanya ada satu sumbu yang paling mencolok. Sumbu itulah yang menjelaskan sebagian besar keluhan.') +
        p('Pada aplikasi sekolah tadi, sumbu yang paling mencolok mungkin sisa penyimpanan. HP yang dipakai bersama anak penuh oleh video dan permainan, sehingga lampiran pengumuman gagal diunduh. Pembuatnya bisa saja sibuk mempercepat halaman depan, padahal orang tua tersangkut di tempat lain.') },
      { id: 'tahu', title: 'Dari mana kamu tahu?', body:
        p('Pertanyaan ketiga: ' + b('dari mana jawabanmu tentang perangkat pengguna berasal?') + ' Setiap sumber punya titik buta.') +
        table(['Sumber', 'Kuat untuk', 'Titik butanya'],
          ['Statistik aplikasi', 'Urutan merek dan versi', 'Tidak mencatat yang gagal masuk'],
          ['Laporan masuk', 'Masalah yang parah', 'Diisi orang yang sempat melapor'],
          ['Obrolan langsung', 'Alasan dan keadaan', 'Jumlahnya sedikit'],
          ['Perkiraan tim', 'Titik awal', 'Mirip HP anggota tim sendiri']) +
        p('Kalau semua jawabanmu datang dari baris terakhir, kamu sedang melihat cermin. Tidak perlu merasa bersalah. Cukup tambahkan satu sumber lain sebelum mengambil keputusan besar.',
          'Untuk aplikasi sekolah, cara termurah adalah berdiri di gerbang saat jam pulang dan bertanya kepada beberapa orang tua dengan sopan. Sepuluh menit di sana memberi gambaran yang tidak tersedia di grafik mana pun.') +
        p('Kalau dua sumber memberi jawaban yang bertentangan, jangan buru-buru memilih salah satu. Pertentangan itu sering menunjukkan kelompok yang tidak terekam. Statistik berkata HP lama hampir tidak ada, sedangkan orang tua di gerbang banyak yang memakainya. Barangkali mereka sudah lama meminta pengumuman lewat grup kelas.') },
      { id: 'terakhir', title: 'Kapan terakhir kali terasa?', body:
        p('Pertanyaan keempat: ' + b('kapan terakhir kali kamu menyelesaikan satu tugas penuh di HP yang lebih lemah dari milikmu?')) +
        ul(`${b('Bulan ini.')} Jaga jadwalnya. Tambahkan variasi tempat, misalnya di luar ruangan.`,
          `${b('Saat aplikasi pertama kali dibuat.')} Aplikasimu sudah bertambah berat sejak itu, sedangkan ingatanmu masih memakai versi lama.`,
          `${b('Belum pernah.')} Sebenarnya ini kabar baik, sebab percobaan pertama biasanya paling banyak mengungkap.`,
          `${b('Pernah, tetapi hanya membuka halaman depan.')} Halaman depan jarang menjadi tempat orang tersandung. Ulangi sampai tugasnya selesai.`) +
        p('Pertanyaan kelima menyusul dengan sendirinya: ' + b('apa yang menghalangimu?') + ' Kalau jawabannya “tidak ada HP-nya”, pinjam. Kalau jawabannya “tidak ada waktunya”, hitung waktu yang terpakai untuk membalas keluhan yang tidak bisa kamu munculkan lagi.') },
      { id: 'langkah', title: 'Satu langkah yang cukup kecil', body:
        p('Kamu tidak perlu menutup seluruh jaraknya. HP kerja yang kencang memang membantumu menulis kode, dan tidak ada gunanya menyiksa diri setiap hari. Yang perlu berubah hanya tempat kamu menarik kesimpulan.',
          'Pilih salah satu, sesuai jawabanmu tadi:') +
        ul('Belum tahu perangkat pengguna: tanyakan kepada tiga orang hari ini, tulis merek dan umurnya.',
          'Sudah tahu tetapi belum punya unitnya: pinjam satu selama sehari dari siapa pun yang memakainya.',
          'Punya unitnya tetapi berdebu: isi dayanya sekarang, dan pasang versi terbaru aplikasimu.') +
        p('Simpan dua nama perangkat yang kamu tulis di awal. Tempelkan di dekat monitor. Lain kali kamu berkata “sudah kucoba”, lihat catatan itu, lalu lengkapi kalimatnya: sudah kucoba, di HP siapa?') },
    ],
  },
];
