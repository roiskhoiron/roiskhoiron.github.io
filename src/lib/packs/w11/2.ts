import { p, ul, ol, b, quote, table, vs, checks, story, chat, screens, cycle, receipt, fig, row, node, ask, arr } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w11-07-mereka-belum-paham-caranya',
    title: '“Mereka Belum Paham Caranya” dan Delapan Layar Panah',
    excerpt: 'Saat fitur sepi, menyalahkan kurangnya pengetahuan terasa wajar. Lihat ke mana dugaan itu membawamu, dan satu pertanyaan yang sebaiknya datang lebih dulu.',
    tags: ['Riset pengguna', 'Onboarding'],
    lead: 'Fitur yang sepi butuh penjelasan, dan penjelasan pertama yang muncul hampir selalu ramah kepada pembuatnya: orang-orang itu belum tahu caranya.',
    sections: [
      { id: 'dugaan', title: 'Dugaan yang nyaman dipegang', body:
        p('Misalkan kamu mengurus aplikasi iuran warga. Ada halaman Tagihan yang bisa mencatat siapa yang sudah membayar, lengkap dengan bukti dan rekap. Tiga bulan berjalan, sebagian besar bendahara RT tetap mengetik daftar pembayaran di kolom Pengumuman.',
          'Di rapat, seseorang berkata, “Mereka belum paham caranya. Halamannya kurang diperkenalkan.” Semua orang mengangguk, dan pekerjaan berikutnya langsung jelas.',
          'Dugaan ini enak karena tiga hal. Ia menjelaskan keadaan dalam satu kalimat. Ia membuat rancanganmu tetap benar. Ia juga menawarkan pekerjaan yang bisa segera dimulai tanpa menelepon siapa pun.') +
        p('Perhatikan juga apa yang tidak terjadi di rapat itu. Tidak ada yang berkata, “Dari mana kita tahu?” Dugaan yang diucapkan dengan yakin dan disambut anggukan berubah menjadi fakta dalam hitungan detik, dan sejak saat itu semua orang bekerja di atasnya.') },
      { id: 'tiga-hari', title: 'Tiga hari yang terasa produktif', body:
        p('Maka lahirlah tutorial. Delapan layar dengan panah, kotak sorot, dan tombol Lanjut. Kalimat penutupnya riang: “Sekarang iuranmu rapi!” Kamu merilisnya, lalu bertanya kepada beberapa bendahara.') +
        chat('Kabar dari lapangan', 'Jawaban singkat seperti ini sering lebih jujur daripada nilai bintang lima.',
          { who: 'Kamu', text: 'Sudah lihat panduannya, Pak?', me: true },
          { who: 'Bendahara', text: 'Yang ada panahnya? Sudah. Saya tekan terus sampai hilang.' },
          { who: 'Kamu', text: 'Lalu halaman Tagihannya dicoba?', me: true },
          { who: 'Bendahara', text: 'Belum. Kemarin buru-buru mau catat yang bayar.' }) +
        p('Bacalah jawaban terakhir pelan-pelan. Ia membuka aplikasi untuk mencatat pembayaran. Panduan tentang mencatat pembayaran menghalangi jalannya, dan ia menyingkirkannya supaya bisa mencatat pembayaran dengan cara yang ia kenal.') },
      { id: 'ujungnya', title: 'Langkah berikutnya makin memaksa', body:
        p('Kalau dugaan awalnya tidak diperiksa, kegagalan tutorial pun akan dibaca dengan kacamata yang sama. Panduannya kurang jelas. Panahnya kurang besar. Tombol Lewati terlalu mudah ditemukan.') +
        story('Dugaan yang tidak pernah diuji', 'Setiap langkah masuk akal kalau langkah sebelumnya benar. Tidak ada yang kembali memeriksa langkah pertama.',
          { at: 'Bulan 1', title: 'Halaman Tagihan sepi', text: 'Kesimpulan: belum paham.' },
          { at: 'Bulan 2', title: 'Tutorial delapan layar', text: 'Dilewati oleh hampir semua yang ditanya.', mood: 'down' },
          { at: 'Bulan 3', title: 'Tombol Lewati dihapus', text: 'Orang menekan Lanjut delapan kali sambil menggerutu.', mood: 'down' },
          { at: 'Bulan 4', title: 'Kolom Pengumuman dibatasi', text: 'Daftar pembayaran pindah ke grup obrolan.', mood: 'down', tag: 'jejaknya hilang' }) +
        p('Pada titik terakhir, kamu kehilangan satu-satunya tempat kamu bisa melihat kebiasaan mereka. Halaman Tagihan masih kosong, dan sekarang alasannya makin sulit ditemukan.') },
      { id: 'beda', title: 'Mengajar atau mencari tahu', body:
        p('Ada satu pertanyaan yang membelokkan semua ini: ' + b('kamu ingin mengajari mereka, atau ingin tahu kenapa mereka menulis di sana?'),
          'Keduanya terdengar mirip karena sama-sama melibatkan pengguna. Arahnya berlawanan. Ketika mengajar, pengetahuan mengalir darimu kepada mereka, dan rancanganmu tidak ikut dipersoalkan. Ketika mencari tahu, pengetahuan mengalir ke arahmu, dan bisa jadi rancanganmu yang harus berubah.',
          'Bendahara tadi mungkin punya alasan yang sederhana. Daftar di Pengumuman langsung terbaca seluruh warga, sehingga yang belum membayar tergerak sendiri. Halaman Tagihan hanya bisa dibuka olehnya. Ia paham betul cara kerja aplikasimu, dan memilih bagian yang menyelesaikan masalahnya.') +
        p('Untuk mendapat jawaban itu, kamu cukup bertanya, “Kenapa Bapak menulisnya di Pengumuman?” dengan nada ingin belajar. Lalu tahan diri untuk tidak menyela. Dorongan untuk menerangkan bahwa Tagihan sebenarnya lebih lengkap akan muncul di kalimat kedua, dan begitu kamu menurutinya, ceritanya berhenti. Ia akan mengangguk, berjanji mencoba, lalu kembali menulis di Pengumuman besok pagi.') },
      { id: 'pisah', title: 'Memisahkan tidak tahu dari tidak mau', body:
        p('Kadang orang memang belum tahu. Supaya tidak menebak, cari petunjuknya dari perilaku dan cerita mereka:') +
        table(['Yang kamu temukan', 'Kemungkinan', 'Langkah yang cocok'],
          ['Tidak pernah membuka halamannya', 'Tidak tahu ada', 'Perjelas letak dan namanya'],
          ['Membuka, lalu bingung di satu titik', 'Tidak tahu caranya', 'Perbaiki titik itu, beri contoh'],
          ['Mencoba sekali, lalu kembali ke cara lama', 'Tahu, dan merasa rugi', 'Tanyakan apa yang hilang'],
          ['Memakainya hanya saat diminta', 'Tidak butuh', 'Periksa lagi alasan fitur itu ada']) +
        p('Hanya dua baris teratas yang bisa ditolong dengan penjelasan. Tutorial untuk dua baris terbawah ibarat menerangkan rute bus kepada orang yang rumahnya di seberang kantor.') },
      { id: 'batas', title: 'Panduan tetap punya tempat', body:
        p('Tidak semua petunjuk sia-sia. Fitur yang benar-benar baru, jarang dipakai, atau berisiko salah layak diberi penjelasan singkat. Bendahara yang setahun sekali membuat laporan akhir akan berterima kasih atas tiga kalimat yang jelas.',
          'Urutannya saja yang dijaga. Temui satu orang yang tidak memakai fiturmu dan dengarkan alasannya. Kalau alasannya ternyata ketidaktahuan, buatlah panduan dengan yakin, dan kamu sudah tahu kata-kata apa yang perlu ada di dalamnya. Kalau alasannya lain, kamu baru saja menghemat tiga hari dan delapan layar.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w11-08-saat-ingin-menghapus-tombol-lewati',
    title: 'Saat Kamu Tergoda Menghapus Tombol Lewati',
    excerpt: 'Panduanmu dilewati semua orang, dan muncul ide untuk memaksa mereka membacanya. Berhenti sebentar: ini yang bisa kamu periksa dalam sepuluh menit.',
    tags: ['Onboarding', 'Pengalaman pengguna'],
    lead: 'Tombolnya kecil, abu-abu, di pojok kanan atas. Menghapusnya hanya butuh satu baris, dan sore ini baris itu terlihat seperti jalan keluar.',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Kamu baru merilis panduan untuk aplikasi sewa lapangan olahraga. Isinya cara memesan jam bermain rutin, fitur yang kamu yakini akan menghemat waktu semua orang. Lalu laporan masuk: hampir semua pemain menekan Lewati di layar pertama.',
          'Rasanya seperti memasak seharian lalu melihat tamu langsung mengambil kerupuk. Dari rasa itulah muncul usul yang terdengar teknis: “Bagaimana kalau tombol Lewati-nya dihilangkan dulu?”',
          'Usul ini bisa muncul dalam bentuk lain. Waktu tunggu lima detik sebelum tombol aktif. Panduan yang muncul ulang setiap hari sampai diselesaikan. Kotak centang “Saya sudah mengerti”. Semuanya punya maksud yang sama, yaitu mengambil pilihan pergi dari tangan orang.') },
      { id: 'terjadi', title: 'Yang sedang terjadi di dua sisi layar', body:
        p('Kamu dan pemain itu bertemu di layar yang sama dengan dua keperluan yang berbeda.') +
        vs('Satu layar, dua keperluan', 'Di pikiranmu', 'Di pikiran pemain',
          ['Ini akan menghemat waktumu', 'Jam tujuh masih kosong tidak ya?'],
          ['Cuma delapan layar', 'Teman-teman menunggu kabar di grup'],
          ['Fitur ini kubuat susah payah', 'Tombol tutupnya di mana?'],
          ['Kalau dibaca pasti suka', 'Nanti saja, kalau sempat']) +
        p('Menekan Lewati adalah keputusan yang masuk akal dari kolom kanan. Pemain tidak menilai panduanmu buruk. Ia bahkan belum membacanya. Ia hanya menolak berhenti di tengah keperluannya.') +
        p('Ada pula pemain yang membuka aplikasi sambil berjalan ke parkiran, atau di sela pertandingan dengan tangan berkeringat. Keadaan mereka tidak akan muncul di laporanmu. Yang tercatat hanyalah satu ketukan pada tombol Lewati, terlepas dari segala alasan di baliknya.') },
      { id: 'tanda', title: 'Tanda kamu mulai memaksa', body:
        p('Biasanya tandanya ada pada bahasa yang dipakai di ruang rapat:') +
        ul('Kata “supaya mereka terpaksa” muncul tanpa ada yang merasa janggal.',
          'Ukuran keberhasilannya bergeser dari “orang memesan jam rutin” menjadi “orang menyelesaikan panduan”.',
          'Kamu lebih sering membahas letak tombol tutup daripada alasan orang menutupnya.',
          'Tidak ada yang bisa menyebut nama satu pemain yang sudah ditanya.') +
        p('Tanda kedua paling licik. Setelah tombol Lewati dihapus, angka penyelesaian panduan akan naik drastis, dan grafiknya tampak seperti kemenangan. Padahal orang hanya menekan Lanjut lebih banyak.') },
      { id: 'sepuluh', title: 'Sepuluh menit sebelum menyentuh tombol itu', body:
        ol(b('Coba sendiri sambil terburu-buru.') + ' Buka aplikasi dengan niat memesan lapangan malam ini. Rasakan kapan panduannya mulai mengganggu.',
          b('Pisahkan dua angka.') + ' Berapa yang melewati panduan, dan dari mereka, berapa yang tetap mencoba pesanan rutin? Orang bisa melewati penjelasan lalu berhasil sendiri.',
          b('Tulis pesan yang paling penting.') + ' Kalau hanya boleh satu kalimat, apa yang harus diketahui pemain? Sering kali tujuh layar lainnya langsung gugur.',
          b('Cari saat yang tepat untuk kalimat itu.') + ' Mungkin setelah ia memesan jam yang sama untuk ketiga kalinya.',
          b('Kirim satu pertanyaan ke satu pemain.') + ' “Biasanya kalau main rutin, pesannya bagaimana?”') +
        p('Langkah keempat kerap menghasilkan pengganti yang jauh lebih kecil:') +
        quote('“Kamu sudah tiga kali memesan Selasa pukul 19.00. Mau dipesankan otomatis tiap minggu?”') +
        p('Kalimat itu datang ketika manfaatnya terasa, menyebut keadaan pemain sendiri, dan bisa diabaikan tanpa menghalangi apa pun.') +
        p('Tawaran semacam ini juga lebih mudah dinilai. Kamu tinggal melihat berapa orang yang menerimanya setelah tiga pesanan, dan berapa yang membatalkannya kemudian. Bandingkan dengan angka “selesai membaca delapan layar”, yang tidak memberi tahu apakah ada satu pun jam rutin yang akhirnya dipesan. Kalau tawarannya sering ditolak, itu pun kabar yang berguna: mungkin jadwal mereka memang berubah tiap minggu, dan pesanan rutin tidak dibutuhkan sebanyak yang kamu sangka.') },
      { id: 'terlanjur', title: 'Kalau tombolnya sudah telanjur hilang', body:
        p('Kembalikan secepatnya. Orang yang terkurung dalam panduan mencari pintu keluar yang tersisa, dan pintu itu bisa berupa menutup aplikasi. Untuk pengguna pembaca layar atau orang yang kesulitan memegang ponsel, delapan layar wajib jauh lebih berat daripada yang kamu bayangkan.',
          'Setelah tombolnya kembali, sediakan juga jalan untuk membuka panduan itu lagi, misalnya di menu Bantuan. Sebagian orang menekan Lewati dengan niat membaca nanti, lalu tidak pernah menemukannya.') },
      { id: 'wajib', title: 'Saat orang memang tidak boleh lewat', body:
        p('Ada penjelasan yang pantas menahan orang. Persetujuan sebelum data kesehatan dibagikan, peringatan bahwa uang muka hangus kalau batal mendadak, atau petunjuk keselamatan alat berat termasuk di sini. Kalau melewatkannya bisa merugikan orang itu, kamu berhak memintanya berhenti sejenak.',
          'Buat bagian wajib itu sependek mungkin, letakkan tepat sebelum tindakannya, dan jelaskan akibatnya dengan kata sehari-hari. Untuk fitur yang hanya ingin kamu perkenalkan, biarkan pintunya terbuka. Orang yang bebas pergi lebih mudah diajak kembali.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w11-09-dugaan-yang-tidak-meminta-apa-pun',
    title: 'Curigai Dugaan yang Tidak Menyuruhmu Berubah',
    excerpt: 'Dari beberapa penjelasan yang mungkin, kita cenderung memilih yang membiarkan pekerjaan kita tetap utuh. Kenali condongnya dan uji sebelum bertindak.',
    tags: ['Cara berpikir', 'Riset pengguna'],
    lead: 'Pintu kaca itu didorong orang setiap hari, padahal harus ditarik. Pengelola gedung menempel tulisan TARIK, lalu tulisan yang lebih besar, lalu tulisan berwarna merah. Gagangnya tetap berbentuk seperti minta didorong.',
    sections: [
      { id: 'prinsip', title: 'Penjelasan juga punya harga', body:
        p('Ketika sesuatu tidak berjalan, kita mengumpulkan kemungkinan penyebab. Kelihatannya semua diperiksa dengan adil. Kenyataannya, setiap penyebab datang dengan tagihan, dan kita bisa mencium tagihan itu sebelum memeriksa buktinya.',
          '“Pengunjung kurang teliti” hanya menagih selembar kertas berwarna merah. “Gagangnya keliru” menagih tukang, uang, dan pengakuan bahwa pilihan awal salah. Tidak heran yang pertama lebih sering menang.',
          'Prinsipnya: ' + b('semakin murah sebuah dugaan bagi harga dirimu, semakin ketat ia perlu diuji.') + ' Dugaan itu belum tentu salah. Ia hanya punya alasan tambahan untuk kamu sukai, dan alasan itu tidak ada hubungannya dengan kebenaran.') },
      { id: 'harga', title: 'Menaruh tagihannya di atas meja', body:
        p('Ambil contoh aplikasi pendaftaran posyandu. Fitur pengisian berat badan mandiri hampir tidak dipakai para orang tua. Tuliskan beberapa dugaan, beserta apa yang diminta dugaan itu darimu.') +
        table(['Dugaan', 'Yang diminta darimu'],
          ['Orang tua belum tahu fiturnya', 'Membuat poster dan pengumuman'],
          ['Orang tua malas mengisi', 'Mengirim pengingat lebih sering'],
          ['Timbangan di rumah tidak ada', 'Mengakui fitur ini salah sasaran'],
          ['Mereka takut angkanya dinilai', 'Mengubah kata, warna, dan alur']) +
        p('Dua baris atas menyimpan pekerjaanmu di luar rancangan. Dua baris bawah masuk ke dalamnya. Dengan menuliskan kolom kanan, kecondonganmu menjadi terlihat dan bisa dibicarakan tanpa menuduh siapa pun.') +
        p('Tambahkan satu kolom lagi kalau perlu: siapa yang paling lega bila dugaan ini benar. Jawabannya sering menunjuk orang yang mengusulkannya. Hal itu manusiawi dan tidak perlu dipermalukan. Cukup diketahui bersama, supaya dugaan tersebut diuji oleh orang yang berbeda.') },
      { id: 'kenapa', title: 'Kenapa kita condong tanpa sadar', body:
        p('Sebagian karena rasa memiliki. Kamu mengingat malam-malam saat fitur itu dibuat, sedangkan pengguna hanya melihat hasilnya. Usaha yang besar membuat hasilnya terasa lebih berharga di mata pembuatnya.',
          'Sebagian lagi karena pengetahuanmu sendiri. Setelah tahu letak setiap tombol, kamu sulit membayangkan rasanya tidak tahu. Kebingungan orang lain lalu tampak sebagai kelalaian, karena bagimu semuanya sudah jelas.',
          'Terakhir, dugaan “mereka belum paham” sulit dibantah dari dalam ruangan. Setiap bukti bisa dibaca sebagai dukungan. Fitur masih sepi setelah diumumkan? Berarti pengumumannya kurang. Dugaan yang selalu selamat dari bukti apa pun justru perlu dijauhi.') },
      { id: 'domain', title: 'Contoh dari ruang kelas', body:
        p('Seorang guru melihat separuh kelas salah menjawab soal nomor tujuh. Dugaan yang murah: murid tidak belajar. Dugaan yang mahal: soalnya bermakna ganda, atau materinya diajarkan terlalu cepat.',
          'Guru yang adil punya cara sederhana. Ia melihat pola jawaban salahnya. Kalau jawabannya tersebar acak, mungkin murid memang menebak. Kalau hampir semuanya memilih jawaban salah yang sama, ada sesuatu yang menuntun mereka ke sana, dan besar kemungkinan itu berasal dari soal atau penjelasannya.',
          'Cara ini berlaku juga untuk aplikasi. Kesalahan yang acak bercerita tentang orangnya. Kesalahan yang seragam bercerita tentang benda yang mereka hadapi.') },
      { id: 'uji', title: 'Cara menguji tanpa membela diri', body:
        p('Pengujiannya bisa ringan. Yang penting, kamu menentukan sejak awal bukti apa yang akan membuatmu berganti pikiran.') +
        fig('Dari dugaan murah ke bukti', 'Pertanyaan di tengah harus dijawab sebelum kamu melihat datanya.',
          row(node('Dugaan', '“Belum tahu fiturnya”'), arr(), ask('Kalau ini salah, apa yang akan kulihat?'), arr(), node('Tanya satu orang', 'Ternyata tahu, tetapi tidak punya timbangan', true))) +
        p('Untuk posyandu tadi, dugaan “belum tahu” meramalkan bahwa orang tua akan terkejut saat ditunjukkan fiturnya, lalu memakainya. Kalau jawabannya “oh, yang itu, sudah pernah lihat”, dugaannya runtuh dalam satu percakapan.',
          'Mintalah juga orang yang tidak ikut membuat fitur itu mengajukan satu dugaan tandingan. Ia tidak punya kenangan malam lembur yang harus dilindungi.') +
        p('Usahakan dugaan tandingannya cukup kuat untuk bisa menang. Dugaan yang dibuat asal-asalan hanya menjadi hiasan supaya prosesnya tampak adil. Ukurannya mudah: kalau tandingan itu ternyata benar, apakah kamu tahu apa yang akan dikerjakan besok? Kalau belum, tajamkan dulu sampai ia menyebut orang, keadaan, dan akibat yang bisa dilihat.') },
      { id: 'retak', title: 'Jangan berbalik menghukum diri', body:
        p('Prinsip ini mudah disalahpahami menjadi “rancangan pasti salah”. Itu kecondongan baru dengan arah terbalik. Kadang orang benar-benar belum tahu. Fitur yang tersembunyi di menu ketiga dan tidak pernah diumumkan memang butuh diperkenalkan, dan membongkarnya hanya akan membuang tenaga.',
          'Ada pula dugaan murah yang layak dicoba langsung karena mencobanya pun murah. Mengganti label tombol selama satu hari lebih cepat daripada menyusun penelitian. Selama perubahan itu mudah dibatalkan dan kamu berjanji melihat hasilnya, silakan.',
          'Kecurigaan yang sehat cukup sampai di sini: sebelum menempel tulisan merah kedua, pegang dulu gagang pintunya.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w11-10-tutorial-tidak-menjamin-dipakai',
    title: 'Mitos: Kalau Ada Tutorialnya, Pasti Dipakai',
    excerpt: 'Tutorial pembuka muncul tepat saat orang sedang punya tujuan lain. Kenali biayanya, bentuk petunjuk yang lebih berguna, dan kapan tutorial memang tepat.',
    tags: ['Onboarding', 'Teks antarmuka'],
    lead: 'Bayangkan masuk ke apotek karena anakmu demam, lalu seorang petugas menghadang di pintu untuk menerangkan letak semua rak. Ia ramah, lengkap, dan sangat tidak membantu.',
    sections: [
      { id: 'terasa', title: 'Kenapa mitos ini terasa benar', body:
        p('Kamu mengenal aplikasimu dengan baik karena seseorang, yaitu dirimu, pernah mempelajarinya. Wajar kalau kamu mengira pengguna hanya kekurangan pelajaran yang sama.',
          'Tutorial juga mudah dibanggakan. Ia terlihat di layar, bisa ditunjukkan dalam presentasi, dan memberi kesan bahwa kamu peduli. Setelah dirilis, ada rasa bahwa kewajibanmu sudah lunas. Kalau masih ada yang bingung, setidaknya mereka sudah diberi tahu.',
          'Padahal diberi tahu dan mengerti adalah dua kejadian yang terpisah, dan sering kali jaraknya berhari-hari.') },
      { id: 'waktu', title: 'Masalahnya ada pada waktu', body:
        p('Orang membuka aplikasi perjalanan karena ingin mengejar kereta sore. Tutorial menyambutnya dengan cara menyimpan data penumpang, cara menukar poin, dan cara memilih kursi. Ketiganya berguna. Tidak satu pun ia butuhkan pada detik itu.',
          'Ingatan pun bekerja melawanmu. Petunjuk yang dibaca tanpa dipraktikkan cepat hilang. Ketika seminggu kemudian ia benar-benar ingin menukar poin, yang tersisa hanya kenangan samar bahwa pernah ada panah di suatu tempat.') +
        receipt('Ongkos tutorial pembuka', 'Tidak ada baris yang muncul di laporan proyek, tetapi semuanya dibayar.', 'lebih mahal dari dugaan',
          ['Waktu membuat', 'beberapa hari'], ['Kesabaran pengguna baru', 'dipotong di awal'],
          ['Perawatan', 'tiap layar berubah'], ['Masalah aslinya', 'belum tersentuh']) +
        p('Baris ketiga sering terlupa. Begitu tombolnya dipindah, panah lama menunjuk ruang kosong, dan panduan yang salah lebih membingungkan daripada tidak ada panduan.') +
        p('Lalu ada beban pada orang yang paling membutuhkan pertolongan. Pengguna yang jarang memegang aplikasi cenderung takut salah tekan. Delapan layar istilah baru di menit pertama bisa meyakinkannya bahwa aplikasi ini rumit, padahal tugas yang ia bawa hanya membeli satu tiket pulang.') },
      { id: 'ganti', title: 'Letakkan petunjuk di tempat kejadian', body:
        p('Pegangan yang lebih tahan lama: petunjuk terbaik muncul ' + b('di tempat dan saat orang membutuhkannya') + ', lalu menghilang setelah tugasnya selesai. Bentuknya biasanya kecil.') +
        screens('Tiga petunjuk yang tidak menghadang', 'Contoh dari aplikasi tiket kereta. Setiap petunjuk menempel pada pekerjaan yang sedang dilakukan.',
          { name: 'Layar kosong', state: 'empty', text: 'Belum ada penumpang tersimpan. Simpan sekali, pesan lebih cepat.', button: 'Tambah' },
          { name: 'Kesalahan', state: 'error', text: 'NIK harus 16 angka. Kamu baru mengisi 15.', button: 'Perbaiki' },
          { name: 'Setelah jadi', state: 'ok', text: 'Tiket terbit. Simpan data ini untuk perjalanan berikutnya?', button: 'Simpan' }) +
        p('Contoh di dalam kotak isian juga ampuh, misalnya “cth. 3171…”. Tambahkan label yang tetap terlihat, karena contoh di dalam kotak akan lenyap begitu orang mulai mengetik.') +
        p('Bandingkan ketiganya dengan panah pembuka. Layar kosong berbicara kepada orang yang baru saja mencari daftar penumpang. Pesan kesalahan berbicara kepada orang yang nomornya kurang satu angka. Tawaran di akhir berbicara kepada orang yang baru mengetik data panjang dan tahu betapa melelahkannya. Tidak ada yang harus mengingat apa pun, karena petunjuk dan pekerjaannya berada di layar yang sama.') },
      { id: 'tombol', title: 'Kalau satu tombol butuh satu paragraf', body:
        p('Kadang keinginan membuat tutorial adalah gejala. Kamu sedang menulis kalimat ketiga untuk menjelaskan satu ikon, dan itu pertanda ikonnya yang bermasalah. Coba kerjakan urutan ini sebelum menulis panduan:') +
        ol('Ganti namanya dengan kata yang dipakai pengguna. “Kelola entitas” menjadi “Daftar penumpang”.',
          'Beri tulisan pada ikon yang maknanya tidak umum.',
          'Kurangi pilihan yang tampil bersamaan.',
          'Isi nilai awal yang masuk akal supaya orang bisa langsung melihat contohnya.',
          'Baru tulis petunjuk untuk bagian yang masih tersisa.') +
        p('Setiap langkah yang berhasil menghapus satu layar tutorial. Kalau setelah langkah keempat tidak ada lagi yang perlu diterangkan, kamu menghemat perawatannya untuk seterusnya.') +
        p('Uji hasilnya dengan cara sederhana: minta satu orang menebak apa yang akan terjadi sebelum ia menekan tombolnya.') },
      { id: 'benar', title: 'Kapan tutorial memang tepat', body:
        p('Ada keadaan ketika orang datang justru untuk belajar. Penyunting video, aplikasi akuntansi, atau alat gambar teknik punya kemampuan yang tidak bisa ditebak dari layarnya. Pemakainya bersedia meluangkan waktu karena imbalannya besar.',
          'Alat kerja wajib juga berbeda. Petugas rumah sakit yang akan memakai sistem baru pantas mendapat pelatihan sungguhan, dengan data latihan dan orang yang bisa ditanya. Delapan layar panah tidak cukup untuk itu.') +
        ul('Pastikan panduannya bisa ditutup dan dibuka lagi kapan pun.', 'Biarkan orang melakukan langkahnya sendiri, jangan hanya menonton panah.', 'Mulai dari satu pekerjaan utuh yang menghasilkan sesuatu.') +
        p('Mitosnya terletak pada kata “pasti”. Tutorial bisa membantu orang yang ingin tahu caranya. Ia hampir tidak berdaya terhadap orang yang sudah punya cara lain dan merasa cukup. Untuk orang kedua, kamu butuh percakapan, dan percakapan itu dimulai dengan mendengar.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w11-11-tiga-telepon-sebelum-satu-tutorial',
    title: 'Tiga Telepon Sebelum Membuat Satu Tutorial',
    excerpt: 'Fitur sepi? Hubungi tiga orang yang tidak memakainya sebelum menulis panduan. Ini cara memilih orangnya, naskah pertanyaannya, dan cara membaca jawabannya.',
    tags: ['Wawancara pengguna', 'Riset pengguna'],
    lead: 'Tiga percakapan sepuluh menit muat dalam satu pagi. Membuat panduan yang tidak dibaca bisa menghabiskan satu minggu. Urutannya layak dibalik.',
    sections: [
      { id: 'kasus', title: 'Kasus yang akan dikerjakan', body:
        p('Sebuah klinik gigi punya aplikasi dengan fitur Pengingat Kontrol. Pasien bisa memilih sendiri tanggal dan jam pengingat. Dari pasien yang diminta kembali, sedikit sekali yang menyalakannya, dan tim sudah menyiapkan panduan bergambar.',
          'Sebelum panduan itu dibuat, kita sisihkan satu pagi untuk mencari tahu apa yang dipakai pasien sekarang. Kasus dan jawaban di bawah adalah contoh, supaya kamu bisa melihat bentuk hasilnya.') },
      { id: 'pilih', title: 'Langkah 1: pilih tiga orang yang tepat', body:
        p('Orang yang memakai fitur itu akan bercerita kenapa ia suka. Kali ini kamu butuh yang tidak memakainya, dan ketiganya sebaiknya berbeda:') +
        ul('Satu orang yang tidak pernah membuka fiturnya.',
          'Satu orang yang membuka, lalu pergi tanpa menyalakan.',
          'Satu orang yang pernah memakai, kemudian berhenti.') +
        p('Pastikan mereka memang punya kebutuhannya. Pasien yang tidak diminta kontrol tentu tidak perlu pengingat. Hubungi lewat saluran yang memang boleh dipakai klinik, dan jangan menyebut keadaan gigi mereka dalam pesan pembuka karena ponsel bisa dibaca orang lain.') +
        p('Pakai data yang ada untuk menemukan ketiganya, lalu mintalah petugas yang mereka kenal untuk mengabari lebih dulu. Panggilan dari nomor asing sering tidak diangkat, dan orang yang mengira sedang ditawari sesuatu akan menjawab seperlunya.') },
      { id: 'naskah', title: 'Langkah 2: siapkan naskah pendek', body:
        p('Naskah menjagamu agar tidak tergelincir menjadi promosi. Tulis dan taruh di samping telepon.') +
        quote('“Halo [nama], saya dari [klinik]. Kami sedang memperbaiki cara mengingatkan jadwal, dan saya ingin belajar dari pengalaman [Ibu/Bapak]. Ada waktu sepuluh menit? Tidak ada jawaban benar atau salah.”') +
        ol(b('“Terakhir kali harus kembali ke klinik, bagaimana caranya supaya ingat?”') + ' Kejadian nyata lebih bisa dipercaya daripada kebiasaan umum.',
          b('“Alat itu enaknya apa?”') + ' Kamu sedang mencari hal yang harus kamu samai.',
          b('“Pernah gagal? Ceritakan.”') + ' Kelemahan alat lama adalah peluangmu.',
          b('“Setelah itu bagaimana?”') + ' Pertanyaan cadangan ketika jawabannya terlalu pendek.') +
        p('Perhatikan bahwa nama fiturmu tidak disebut. Kalau kamu bertanya “kenapa tidak pakai Pengingat Kontrol?”, orang akan merasa ditegur, lalu memberi alasan sopan seperti “belum sempat”.') },
      { id: 'telepon', title: 'Langkah 3: telepon dan catat apa adanya', body:
        p('Selama menelepon, tulis kata-kata mereka, jangan terjemahanmu. “Kutempel di kulkas” menyimpan lebih banyak informasi daripada “memakai media fisik”. Minta izin dulu kalau ingin merekam.') +
        table(['Orang', 'Alat', 'Enaknya', 'Gagalnya'],
          ['Pertama', 'Kartu kontrol di kulkas', 'Seisi rumah melihat', 'Pernah tertutup magnet lain'],
          ['Kedua', 'Pesan ke suami', 'Ia yang mengantar', 'Tenggelam di obrolan'],
          ['Ketiga', 'Kalender dinding', 'Anak ikut mengingatkan', 'Lupa saat menginap']) +
        p('Diamlah sejenak setelah tiap jawaban. Dua atau tiga detik hening sering memancing kalimat tambahan, dan kalimat tambahan itulah yang jarang muncul di survei.') },
      { id: 'baca', title: 'Langkah 4: cari kesamaan di kolom enaknya', body:
        p('Alatnya berbeda-beda: kartu, pesan, kalender. Kalau berhenti di kolom itu, tidak ada pola. Kolom berikutnya lebih berbicara. Ketiganya menyukai alat yang ' + b('bisa dilihat orang lain di rumah') + '.',
          'Pengingat Kontrol hanya berbunyi di ponsel satu orang. Sebagus apa pun panduannya, ia tidak memberi apa yang ketiga pasien ini sebut. Arah yang patut dicoba menjadi berbeda: tombol untuk mengirim jadwal ke anggota keluarga, misalnya, atau kartu kontrol yang mudah difoto.',
          'Tiga orang cukup untuk membatalkan dugaan yang lemah dan menunjukkan arah. Jumlah itu belum cukup untuk menyatakan “kebanyakan pasien”. Kalau keputusanmu mahal, tambah percakapan atau periksa dengan data yang lebih luas.') +
        p('Periksa juga kolom gagalnya, karena di sana ada kesempatan. Kartu tertutup magnet, pesan tenggelam, kalender tertinggal di rumah. Ketiganya gagal ketika pengingatnya tidak muncul pada waktunya. Jadi gabungan yang menarik adalah sesuatu yang terlihat oleh keluarga dan muncul sendiri sehari sebelum jadwal. Kalimat itu sudah cukup jelas untuk digambar di kertas dan ditunjukkan kembali kepada tiga orang tadi.') },
      { id: 'simpul', title: 'Langkah 5: putuskan nasib tutorialnya', body:
        p('Sekarang panduan bergambar tadi bisa dinilai dengan tenang. Kalau dua dari tiga orang berkata, “Lho, memang ada?”, perkenalan yang lebih jelas mungkin cukup. Kalau jawabannya seperti tabel di atas, simpan dulu rancangannya.') +
        checks('Sebelum menulis panduan',
          'Tiga orang yang dihubungi memang butuh, dan tidak memakai fiturnya.',
          'Pertanyaannya tentang kejadian terakhir, tanpa menyebut nama fitur.',
          'Jawaban ditulis dengan kata-kata mereka.',
          'Alat lama dan keunggulannya tercatat untuk setiap orang.',
          'Kesamaan dicari pada alasan, tidak berhenti pada nama alat.',
          'Ketiganya mendapat ucapan terima kasih dan kabar kalau ada perubahan.') +
        p('Kalau tidak ada yang mengangkat telepon, jangan memaksa. Titipkan pertanyaan pertama kepada petugas pendaftaran, karena ia berbicara dengan pasien setiap hari dan mungkin sudah tahu jawabannya sejak lama.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w11-12-kapan-kamu-menekan-lewati',
    title: 'Kapan Terakhir Kali Kamu Tidak Menekan Lewati?',
    excerpt: 'Pakai kebiasaanmu sendiri sebagai cermin sebelum meminta orang membaca panduan. Lima pertanyaan tentang perhatian, petunjuk, dan permintaan yang wajar.',
    tags: ['Refleksi', 'Onboarding'],
    lead: 'Jempolmu punya refleks yang sudah terlatih: cari tanda silang, cari tulisan kecil abu-abu, tekan. Sering kali semuanya selesai sebelum kamu tahu apa yang baru saja kamu tutup.',
    sections: [
      { id: 'hitung', title: 'Hitung yang benar-benar kamu baca', body:
        p('Ambil ponselmu dan lihat aplikasi yang dipasang belakangan ini. ' + b('Pertanyaan pertama: dari aplikasi itu, panduan mana yang kamu baca sampai layar terakhir?') + ' Jangan hitung yang kamu tekan Lanjut sambil melihat ke arah lain.',
          'Kalau jawabannya tidak ada, kamu punya alasan kuat untuk berhati-hati menuntut hal serupa dari pengguna. Kalau ada satu atau dua, bagus. Simpan nama aplikasinya, karena sebentar lagi kamu akan membongkar alasannya.',
          'Kalau kamu selalu membaca semuanya, sadari bahwa kebiasaanmu mungkin tidak umum. Orang yang membuat aplikasi memang cenderung tertarik pada cara kerja aplikasi lain.') },
      { id: 'alasan', title: 'Apa yang membuatmu berhenti membaca', body:
        p(b('Pertanyaan kedua: pada saat menekan Lewati, sebenarnya kamu sedang ingin apa?') + ' Cocokkan dengan beberapa keadaan berikut.') +
        table(['Yang terlintas', 'Yang diungkapkannya'],
          ['“Aku cuma mau transfer”', 'Kamu datang dengan tujuan, dan panduan menghalanginya'],
          ['“Nanti juga ketemu”', 'Kamu percaya bisa belajar sambil jalan'],
          ['“Ini iklan ya?”', 'Bentuknya mirip hal yang biasa kamu tutup'],
          ['“Kok masih ada lagi?”', 'Kamu rela membaca sedikit, dan jatahnya habis']) +
        p('Sekarang pindahkan kolom kiri ke mulut penggunamu. Baris ketiga patut mendapat perhatian khusus. Panduan yang tampil seperti spanduk promosi akan diperlakukan seperti spanduk promosi, seberapa pun tulus isinya.') +
        p('Coba ingat juga apa yang terjadi sesudah kamu melewatinya. Apakah kamu berhasil sendiri, bertanya kepada teman, mencari videonya, atau meninggalkan aplikasinya? Jalan yang kamu pilih menunjukkan di mana pertolongan sebaiknya diletakkan. Kalau kamu hampir selalu bertanya kepada teman, mungkin penggunamu pun mengandalkan satu orang di kantornya yang tahu segalanya, dan orang itulah yang paling layak kamu beri panduan lengkap.') },
      { id: 'baca', title: 'Bongkar satu panduan yang berhasil', body:
        p(b('Pertanyaan ketiga: petunjuk apa yang pernah benar-benar kamu ikuti, dan apa yang sedang terjadi saat itu?') + ' Petunjuknya tidak harus berasal dari aplikasi. Lembar cara merakit rak, resep di balik bungkus tepung, atau stiker di mesin cuci umum juga boleh.',
          'Mungkin kamu akan menemukan kesamaan. Tanganmu sudah memegang sesuatu. Kamu punya masalah yang harus selesai saat itu. Petunjuknya pendek, dan setiap langkah bisa langsung dicoba.') +
        cycle('Kenapa petunjuk resep diikuti', 'Putarannya pendek, jadi orang tahu di mana ia salah sebelum melangkah jauh.', 'Resep',
          ['Butuh.', 'Adonannya sudah di mangkuk.'], ['Baca.', 'Satu langkah saja.'], ['Lakukan.', 'Tangan langsung bergerak.'], ['Lihat.', 'Hasilnya tampak, lanjut ke langkah berikutnya.']) +
        p('Bandingkan dengan panduan terakhir yang kamu buat. Di bagian mana putarannya terputus? Sering kali terputus di awal: orang diminta membaca ketika mangkuknya masih kosong.') +
        p('Kalau kamu sama sekali tidak ingat petunjuk yang pernah diikuti, coba ingat orang yang pernah mengajarimu. Kemungkinan ia menunggu sampai kamu bertanya, lalu menunjukkan satu hal saja.') },
      { id: 'minta', title: 'Timbang permintaanmu', body:
        p(b('Pertanyaan keempat: berapa banyak perhatian yang diminta aplikasimu sebelum orang mendapat apa pun?') + ' Jalankan aplikasimu dengan akun baru. Catat setiap permintaan secara berurutan: izin notifikasi, izin lokasi, panduan, penilaian, tawaran langganan, isian profil.',
          'Lalu tandai titik ketika orang pertama kali mendapat manfaat. Pada aplikasi parkir, titik itu mungkin saat karcisnya muncul. Berapa permintaan yang berdiri di depannya?') +
        ul('Kalau nol atau satu, orang masih punya kesabaran untuk petunjuk yang penting.',
          'Kalau tiga atau empat, panduanmu sedang bersaing dengan permintaanmu sendiri.',
          'Kalau kamu tidak bisa menemukan titik manfaatnya, mungkin itulah pekerjaan yang lebih mendesak daripada panduan.') },
      { id: 'jujur', title: 'Panduan itu menolong siapa?', body:
        p(b('Pertanyaan kelima: kalau panduanmu dihapus besok, siapa yang pertama merasa kehilangan?') + ' Jawaban “pengguna baru yang tersesat” adalah alasan yang baik untuk mempertahankannya. Pastikan kamu pernah bertemu orang semacam itu.',
          'Jawaban “tidak ada” juga berguna. Artinya kamu bebas menggantinya dengan satu kalimat di tempat yang tepat.',
          'Jawaban yang paling sulit diakui adalah “aku sendiri”. Panduan bisa menjadi cara menenangkan diri bahwa fitur yang sepi sudah diurus. Tidak perlu malu kalau itu yang kamu temukan. Rasa tenang itu manusiawi, hanya saja ia tidak memberi tahu kenapa orang memilih cara lain.') },
      { id: 'lanjut', title: 'Satu hal untuk dicoba', body:
        p('Pilih satu layar dari panduanmu, yang paling kamu yakini manfaatnya. Pindahkan isinya menjadi satu kalimat pendek di tempat pekerjaannya terjadi, lalu perlihatkan kepada satu orang yang belum pernah memakai fiturnya.',
          'Jangan jelaskan apa-apa. Perhatikan apakah ia membacanya tanpa diminta. Kalau iya, kamu sudah memegang petunjuk yang bekerja. Kalau tidak, kamu hanya kehilangan satu kalimat, dan tombol Lewati tidak pernah dibutuhkan sejak awal.') },
    ],
  },
];
