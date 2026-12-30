import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w22-prolog-seharian-mengejar-seribu',
    title: 'Seharian Mengejar Uang Seribu, dari Pagi sampai Petang',
    excerpt: 'Laporan toko kurang seribu rupiah. Prolog tentang satu hari penuh tebakan, tujuh perubahan yang menumpuk, dan selembar kertas yang datang terlambat.',
    tags: ['Debugging', 'Cara berpikir'],
    lead: 'Pukul sembilan pagi kamu yakin bug ini beres sebelum makan siang. Pukul lima sore bugnya masih ada, tetapi kamu pulang dengan sesuatu yang pagi tadi belum kamu punya. Tulisan ini tentang jarak di antara keduanya.',
    sections: [
      { id: 'pagi', title: 'Pukul sembilan: dua foto', body:
        p('Bayangkan kamu mengurus aplikasi pembukuan untuk toko kelontong. Senin pagi, seorang pemilik toko mengirim dua foto. Yang pertama halaman buku tulis hari Sabtu, dijumlah dengan pulpen biru: 2.347.000. Yang kedua layar HP, laporan hari yang sama dari aplikasimu: 2.346.000.',
          'Kurang seribu. Kamu menghitung ulang, dan buku tulisnya yang benar.',
          'Seribu itu harga satu bungkus kerupuk. Kalau selisihnya sejuta, seluruh kantor sudah berdiri di belakang kursimu. Karena cuma seribu, rekanmu melirik dan berkata bahwa nanti juga ketemu. Lalu masuk satu pesan lagi:') +
        quote('“Kalau yang seribu saja bisa hilang, saya jadi ragu sama yang lain.”') +
        p('Di sinilah gagasan pertama tinggal. Orang memakai aplikasi pembukuan supaya tidak perlu menghitung sendiri. Begitu ia merasa harus menghitung ulang, aplikasimu berubah menjadi pekerjaan tambahan. Besar kecilnya selisih tidak lagi penting.',
          'Kabar baiknya, ketika datanya kamu salin ke komputer sendiri, angka yang salah itu muncul juga. Bug yang bisa dimunculkan lagi biasanya bisa dicari.') },
      { id: 'yakin', title: 'Pukul sembilan lewat sedikit: “pasti pembulatannya”', body:
        p('Dugaanmu datang dalam waktu kurang dari semenit. Toko itu sering memberi diskon persen, diskon menghasilkan pecahan, dan pecahan harus dibulatkan. Kalau setiap struk membuang sedikit, di ujung hari sedikit itu bisa menjadi seribu. Kamu pernah bertemu bug semacam itu di tempat lain, dan masih ingat rasa puasnya.',
          'Padahal ada yang janggal. Selisihnya tepat seribu. Kalau berasal dari recehan yang terkumpul, 870 atau 1.135 lebih wajar. Kamu sempat melihat keganjilan itu, lalu menepisnya dengan “ya kebetulan saja bulat”.',
          'Gagasan kedua: pengalaman lama pandai menyamar menjadi bukti. Ia boleh menyarankan tempat pertama untuk dilihat. Ia tidak boleh menggantikan melihat.',
          'Yang menarik, tidak ada yang bodoh di sini. Dugaan pembulatan itu masuk akal, dan pada bug lain bisa jadi benar. Yang kurang hanyalah satu pertanyaan sebelum berkas pertama dibuka: apa buktinya di toko ini?') },
      { id: 'siang', title: 'Pukul tiga: tujuh perubahan', body:
        p('Kamu mengganti cara membulatkan diskon. Angkanya bergerak, tetapi tidak menjadi benar. Jadi kamu menambah satu perubahan lagi tanpa membatalkan yang pertama. Lalu satu lagi. Tipe angka di pajak, urutan diskon dan pajak, cache, kembalian, jeda sinkronisasi, format ribuan.',
          'Pukul tiga sore laporannya menunjukkan 2.346.150. Selisihnya tinggal 850.') +
        iceberg('Di balik “selisihnya tinggal 850”', 'Dari layar, kemajuan dan kesalahan baru terlihat sama persis.', '“Hampir ketemu.”',
          'Tujuh perubahan yang masih menempel',
          'Tidak ada catatan kapan angkanya bergeser',
          'Satu telepon di antara perubahan ketiga dan kelima',
          'Kemungkinan bug aslinya masih utuh, ditambah kesalahan baru 150') +
        p('Rekanmu lewat membawa gelas dan bertanya apakah sudah ketemu. “Hampir,” jawabmu, dan kamu mendengar sendiri bahwa itu tidak jujur.',
          'Gagasan ketiga: perubahan yang ditumpuk menghapus jejaknya sendiri. Pagi tadi kamu punya satu bug yang jelas. Sekarang kamu punya satu bug, tujuh perubahan, dan satu angka yang tidak bisa kamu jelaskan.') },
      { id: 'enter', title: 'Pukul setengah empat: tombol Enter', body:
        p('Ada satu perintah yang akan menyimpan ketujuh perubahan itu ke samping dan mengembalikan kode ke keadaan pagi. Jarimu berhenti di atas tombolnya. Enam jam kerja ada di sana. Kamu menekannya, dan laporan kembali ke 2.346.000.',
          'Anehnya, kamu lega. Kamu menjalankannya beberapa kali lagi. Selalu kurang tepat seribu. Kalau penyebabnya soal sinkronisasi yang kadang cepat kadang lambat, angkanya mestinya ikut goyang.',
          'Itu petunjuk pertama sepanjang hari, dan ia datang setelah kamu berhenti mengubah kode. Gagasan keempat: titik awal yang stabil lebih berharga daripada tumpukan yang menjanjikan.') +
        story('Satu hari dalam enam titik', 'Setiap titik punya artikel lanjutan yang lebih dalam.',
          { at: '09.00', title: 'Selisih seribu', text: 'Kecil angkanya, besar keraguannya.' },
          { at: '09.05', title: 'Rasa yakin', text: 'Dugaan datang sebelum bukti.', mood: 'down' },
          { at: '15.00', title: 'Tumpukan', text: 'Tujuh perubahan, satu angka asing.', tag: 'terendah', mood: 'down' },
          { at: '15.30', title: 'Titik awal', text: 'Kembali ke salah yang kamu kenal.', tag: 'titik balik', mood: 'up' },
          { at: '16.00', title: 'Satu per satu', text: 'Ubah, jalankan, catat, kembalikan.', mood: 'up' },
          { at: '17.30', title: 'Tiga kolom', text: 'Dugaan ditulis sebelum dicoba.', mood: 'up' }) },
      { id: 'pelan', title: 'Pukul empat: aturan yang menyebalkan', body:
        p('Mulai sekarang satu perubahan, satu pengamatan, lalu kembalikan. Pembulatan diuji sendirian, dan ternyata dialah asal angka 850 tadi. Ia menaikkan total sebesar 150 dan tidak pernah menyentuh uang yang hilang.',
          'Lalu kamu mencoba cara yang lebih tegas. Di salinan data, semua diskon dijadikan nol, baik di daftar struk maupun di laporan. Jarak antara keduanya tetap seribu. Tanpa diskon pun bugnya ada, jadi seluruh urusan diskon dicoret. Dua dugaan lain menyusul gugur.',
          'Dalam satu jam kamu hanya menguji empat hal. Rasanya lambat. Tetapi inilah gagasan kelima: empat percobaan terpisah memberi empat jawaban, sedangkan tujuh perubahan sekaligus tidak memberi satu pun.',
          'Dugaan yang gugur juga termasuk hasil. Setiap coretan menyempitkan tempat yang harus diperiksa besok, dan coretan itu tetap berlaku setelah kamu tidur, lupa, atau digantikan rekan.') +
        vs('Dua cara menghabiskan hari yang sama', 'Pagi sampai siang', 'Sore',
          ['Tujuh hal diubah', 'Empat hal diuji'],
          ['Hasil ditafsirkan', 'Hasil dicatat'],
          ['“Hampir”', '“Sudah pasti ini tidak ada hubungannya dengan diskon”'],
          ['Besok mulai dari nol', 'Besok mulai dari baris keempat']) },
      { id: 'kertas', title: 'Setengah enam: selembar kertas', body:
        p('Sebelum pulang kamu membuat tiga kolom: dugaan, yang seharusnya terlihat kalau dugaan itu benar, dan yang ternyata terlihat. Baris pertama untuk pembulatan. ' + b('Kalau penyebabnya pembulatan, selisihnya harus hilang saat diskon dinolkan.') + ' Ternyata tetap seribu.',
          'Seandainya baris itu ditulis pukul sembilan pagi, dugaannya gugur sebelum pukul sepuluh. Gagasan keenam ada di kolom tengahnya. Dengan menyebut hasil sebelum melihatnya, kamu menutup jalan untuk menafsirkan angka sesuka hati.') +
        chat('Pesan terakhir hari itu', 'Lebih pendek daripada yang diharapkan pagi tadi.',
          { who: 'Kamu', text: 'Belum selesai, Bu. Buku Ibu yang benar. Yang sudah pasti, ini tidak ada hubungannya dengan diskon.', me: true },
          { who: 'Pemilik toko', text: 'Baik. Berarti saya lanjut pakai buku dulu ya.' },
          { who: 'Kamu', text: 'Iya, Bu. Besok siang saya kabari lagi.', me: true }) },
      { id: 'jarak', title: 'Yang berubah antara pukul sembilan dan petang', body:
        p('Coba bandingkan dirimu di kedua waktu itu. Pagi tadi kamu yakin sekali dan tidak tahu apa-apa. Petang ini kamu jauh lebih ragu, dan tahu beberapa hal: selisihnya stabil, diskon tidak terlibat, cache dan pajak juga tidak.',
          'Rasa yakin turun, pengetahuan naik. Dari dalam, perubahan itu terasa seperti kemunduran, karena kita terbiasa mengukur kemajuan dengan seberapa mantap perasaan kita. Mencari bug meminta ukuran lain, yaitu seberapa sedikit tempat yang masih mungkin menyimpannya.') },
      { id: 'belum', title: 'Kenapa ceritanya berhenti di sini', body:
        p('Kamu mungkin menunggu jawabannya: ke mana seribu itu pergi? Hari ini memang belum ketemu, dan sengaja kita berhenti di sini. Kebanyakan cerita tentang bug langsung melompat ke momen ketemunya, sehingga hari-hari sebelum itu terlihat seperti kegagalan. Padahal di hari-hari itulah sebagian besar waktu kita habis.',
          'Tidak semua bug pantas diperlakukan seketat ini. Salah ketik yang ditunjuk pesan error cukup dibetulkan. Kalau layanan sedang mati, pulihkan dulu dengan cara apa pun yang aman, lalu telusuri belakangan. Enam gagasan tadi berguna sejak dugaan pertamamu meleset.') +
        table(['Kalau yang kamu rasakan...', 'Mulai dari'],
          ['“Cuma selisih sedikit, nanti saja”', 'Gagasan 1: kepercayaan pada angka'],
          ['“Aku sudah tahu penyebabnya”', 'Gagasan 2: dugaan dan bukti'],
          ['“Hampir ketemu, tinggal sedikit”', 'Gagasan 3: perubahan yang menumpuk'],
          ['“Sayang kalau dibatalkan”', 'Gagasan 4: titik awal'],
          ['“Sudah seharian, tidak ada hasil”', 'Gagasan 5: satu per satu'],
          ['“Tadi aku sudah coba apa saja, ya?”', 'Gagasan 6: tiga kolom']) +
        p('Kamu tidak perlu membaca semuanya berurutan. Pilih baris yang bunyinya paling mirip dengan isi kepalamu pada bug terakhir.',
          'Lalu siapkan selembar kertas di sebelah papan ketik. Selisih seribu berikutnya biasanya datang pada Senin pagi, ketika kopimu masih panas dan kamu sudah yakin sekali.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w22-38-satu-halaman-hari-penuh-tebakan',
    title: 'Satu Halaman untuk Hari yang Penuh Tebakan',
    excerpt: 'Ringkasan enam gagasan, daftar periksa dari laporan masuk sampai jam pulang, dan cara mengenali di titik mana pencarian bugmu biasanya tergelincir.',
    tags: ['Ringkasan', 'Debugging'],
    lead: 'Halaman ini ditulis untuk dibuka pada pukul tiga sore, saat ada beberapa berkas berwarna di editormu dan kamu tidak yakin lagi mana yang berpengaruh.',
    sections: [
      { id: 'sekarang', title: 'Kalau kamu sedang tersesat sekarang', body:
        p('Jangan membaca semuanya dulu. Lakukan empat hal ini, kira-kira sepuluh menit.') +
        fig('Jalan keluar dari tumpukan', 'Kotak yang disorot terasa paling berat dan paling menolong.',
          row(node('Simpan', 'semua ubahan ke samping', true), arr(), node('Jalankan', 'bug asli, beberapa kali'), arr(), node('Tulis', 'titik awal dengan angkanya'), arr(), node('Pilih', 'satu dugaan saja'))) +
        p('Setelah itu bernapaslah. Bugnya masih sama seperti tadi pagi, dan itu kabar baik. Kamu kembali tahu apa yang sedang kamu cari.') },
      { id: 'enam', title: 'Enam gagasan dan kalimat pengingatnya', body:
        table(['Gagasan', 'Yang perlu diingat', 'Ucapkan pada diri sendiri'],
          ['Selisih kecil', 'Yang rusak lebih dulu adalah kepercayaan pada semua angka', '“Aku tahu bentuknya, belum tahu besarnya.”'],
          ['Rasa yakin', 'Pengalaman lama memberi saran, bukti datang dari kasus ini', '“Apa buktinya di data ini?”'],
          ['Tumpukan', 'Dua perubahan sekaligus menghasilkan angka tanpa pemilik', '“Berapa hal yang berbeda dari tadi pagi?”'],
          ['Titik awal', 'Salah yang stabil adalah pembanding', '“Bisakah aku kembali ke angka semula?”'],
          ['Satu per satu', 'Hitung yang kamu ketahui per jam', '“Sudah kukembalikan?”'],
          ['Tiga kolom', 'Sebut hasilnya sebelum melihatnya', '“Kalau benar ini, aku akan melihat itu.”']) +
        p('Kalau hanya satu yang bisa kamu bawa, ambil baris terakhir. Orang yang selalu menyebutkan hasil sebelum mencoba akan kesulitan menumpuk perubahan, karena setiap perubahan minta dibuatkan kalimatnya sendiri.') },
      { id: 'periksa', title: 'Daftar periksa sepanjang hari', body:
        checks('Saat laporan masuk',
          'Aku punya angka yang salah, angka yang benar, dan asal keduanya.',
          'Bugnya bisa kumunculkan di salinan data.',
          'Pelapor tahu bahwa laporannya diterima dan sedang dicari.') +
        checks('Selama mencari',
          'Titik awal tertulis, beserta apakah ia stabil.',
          'Setiap dugaan punya “yang seharusnya terlihat”.',
          'Hanya satu hal yang berbeda setiap kali aku menjalankan.',
          'Hasil yang membosankan pun kutulis.') +
        checks('Sebelum pulang',
          'Kode sudah kembali bersih, percobaannya tersimpan di samping.',
          'Dugaan yang gugur tercatat di tempat yang bisa dibuka rekan.',
          'Pelapor menerima satu hal yang pasti dan waktu kabar berikutnya.') },
      { id: 'cermin', title: 'Di titik mana kamu biasanya tergelincir?', body:
        p('Ingat bug terakhir yang makan setengah hari, lalu cari kalimat yang paling cocok.') +
        ul(b('“Aku langsung mengubah kode di menit pertama.”') + ' Kelemahanmu ada di awal. Pasang satu jeda: tulis angka salah dan angka benar sebelum membuka editor.',
          b('“Aku lupa sudah mencoba apa saja.”') + ' Mulai mencatat pada percobaan kedua. Lima kata per baris sudah cukup.',
          b('“Aku tahu harus mundur, tetapi tidak tega.”') + ' Pakai cara yang menyimpan, sehingga tidak ada yang dibuang. Beratnya akan jauh berkurang.',
          b('“Aku tidak enak bilang belum ketemu.”') + ' Siapkan satu kalimat pasti untuk dikirim. Kalau tidak ada yang bisa kamu pastikan, percobaanmu tadi terlalu bercampur.') },
      { id: 'pesan', title: 'Pesan yang bisa langsung dikirim', body:
        p('Dua templat untuk dua pembaca. Isi kurungnya, lalu kirim sebelum kamu lelah.') +
        quote('Untuk pelapor: “Belum selesai. Yang sudah pasti, [satu hal]. Sementara ini tolong [yang aman dilakukan]. Saya kabari lagi [waktu], selesai atau belum.”') +
        quote('Untuk rekan: “Titik awal: [angka salah], [stabil atau tidak]. Sudah gugur: [dugaan]. Berikutnya: [dugaan], seharusnya terlihat [hasil].”') +
        p('Templat kedua sekaligus menjadi catatan untuk dirimu sendiri besok pagi.') },
      { id: 'longgar', title: 'Kapan semua ini boleh dilupakan', body:
        p('Disiplin yang dipakai untuk segala hal akan cepat ditinggalkan. Lewati saja kalau pesan error sudah menunjuk barisnya, kalau dugaanmu bisa diperiksa dalam hitungan detik, atau kalau yang kamu kerjakan adalah percobaan pribadi yang boleh rusak.',
          'Sebaliknya, pakai lebih awal dari biasanya kalau bugnya menyentuh uang, data orang, atau sesuatu yang sulit dimunculkan lagi. Di sana satu percobaan yang ceroboh bisa menghapus petunjuk yang hanya datang sekali.') },
      { id: 'langkah', title: 'Latihan dengan bug yang sudah selesai', body:
        p('Kamu bisa mencobanya tanpa menunggu masalah baru. Ambil satu bug yang sudah kamu bereskan bulan lalu.') +
        ol('Tulis ulang dugaan pertamamu waktu itu, sejujur mungkin.',
          'Isi kolom tengahnya: apa yang seharusnya terlihat kalau dugaan itu benar?',
          'Perkirakan berapa menit yang dibutuhkan untuk mengecek kolom tengah itu.',
          'Bandingkan dengan waktu yang benar-benar kamu habiskan pada dugaan tersebut.') +
        p('Jarak antara dua angka terakhir sering membuat orang tertawa getir. Simpan jaraknya sebagai alasan. Pada bug berikutnya, ketika kata “pasti” muncul di kepalamu dalam waktu kurang dari semenit, kamu tahu berapa harga selembar kertas dan berapa harga tidak memakainya.') },
    ],
  },
];
