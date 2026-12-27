import { p, ul, b, c, pre, quote, table, vs, checks, story, chat, iceberg, anatomy, quad, stack, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w30-13-aturan-tersembunyi-kode-lama',
    title: 'Aturan yang Hanya Tersimpan di Dalam Kode Lama',
    excerpt: 'Baris yang kamu sebut sampah bisa jadi satu-satunya catatan tentang cara sebuah usaha berjalan. Cara membacanya sebelum memutuskan membuangnya.',
    tags: ['Kode lama', 'Aturan bisnis'],
    lead: 'Tidak ada dokumen yang menjelaskan kenapa semen dan paku diperlakukan berbeda. Satu-satunya yang tahu adalah petugas gudang dan sebaris percabangan yang selama ini kamu maki.',
    sections: [
      { id: 'meja', title: 'Lima barang di meja kasir', body:
        p('Kamu sedang memperagakan aplikasi baru untuk toko bahan bangunan. Barang pertama, sekaleng cat, berjalan lancar. Lalu kasir senior mulai mengeluarkan catatan dari sakunya.',
          'Pasir dijual per bak truk, tetapi pembeli boleh minta setengah. Besi beton dihitung per batang, padahal harga belinya per kilo. Keramik harus satu nomor produksi, karena warnanya bisa berbeda antarnomor. Semen yang sudah menginap lebih dari dua bulan tidak boleh dijual dengan harga penuh. Terakhir, ada kontraktor yang mengambil barang setiap hari dan membayar setelah proyeknya cair.',
          'Rancangan barumu punya satu kotak bernama “barang” dengan satu kolom harga. Kelima catatan itu tidak punya tempat duduk di sana.',
          'Rekanmu berhenti mengetik. Kasir itu tidak sedang mengeluh. Ia hanya menceritakan pagi yang biasa, dan mungkin heran kenapa wajah kalian berubah.') },
      { id: 'wajah', title: 'Baris aneh mulai punya wajah', body:
        p('Malamnya kamu membuka kode lama lagi, kali ini dengan catatan kasir di sebelahnya. Potongan yang dulu tampak seperti ulah iseng sekarang bisa dibaca.') +
        pre('if (jenis === \'K\') cekNomorProduksi(baris)\nif (umur > 60 && kat === 7) harga = harga * 0.9\nif (plg.ket2 === \'P\') bayar = \'TEMPO\'') +
        table(['Potongan kode', 'Arti di toko'],
          [c('jenis === \'K\''), 'Keramik tidak boleh dicampur nomornya'],
          [c('kat === 7'), 'Semen yang mulai menua diberi potongan'],
          [c('ket2 === \'P\''), 'Kontraktor yang membayar per proyek']) +
        p('Kodenya tetap buruk. Huruf K dan angka 7 tidak menolong siapa pun. Akan tetapi, isinya benar, dan isinya itulah yang diandalkan toko setiap hari. Contoh kodenya disederhanakan, namun pola semacam ini mudah ditemukan di aplikasi yang sudah lama dipakai.') },
      { id: 'datang', title: 'Bagaimana aturan bisa tersembunyi', body:
        p('Tidak ada yang sengaja menyembunyikannya. Suatu siang ada pembeli yang marah karena lantai rumahnya belang. Pemilik toko menelepon programmer, programmer menambahkan satu baris, dan masalahnya hilang. Percakapan di telepon itu tidak pernah ditulis di tempat lain.',
          'Kejadian serupa berulang selama bertahun-tahun. Setiap kejadian meninggalkan satu baris. Programmer pertama pindah kerja, pemilik lupa detailnya karena sudah tidak bermasalah, dan kasir menganggap semua orang tahu. Pada akhirnya kode menjadi ' + b('satu-satunya arsip') + ' yang masih lengkap.') },
      { id: 'bersih', title: 'Kenapa versi barumu tampak lebih bersih', body:
        p('Sekarang bandingkan ulang. Versi baru punya satu hitungan harga yang pendek. Versi lama punya hitungan yang panjang dan berbelok-belok. Sebagian perbedaannya memang hasil tulisanmu yang lebih baik.',
          'Sebagian lagi hanya karena versi baru belum mengenal keramik, semen tua, dan kontraktor. Begitu kelimanya masuk, hitungan barumu akan memanjang. Mungkin tetap lebih rapi, dengan nama yang bisa dibaca dan tes yang menjaganya, tetapi tidak akan lagi sependek yang kamu pamerkan.',
          'Perbandingan yang adil baru bisa dilakukan setelah keduanya memuat aturan yang sama.',
          'Sampai saat itu tiba, panjangnya kode hanya memberi tahu berapa banyak kejadian yang sudah pernah ditampung.') },
      { id: 'jenis', title: 'Tiga jenis baris yang akan kamu temui', body:
        ul(b('Aturan yang masih hidup.') + ' Nomor produksi keramik. Baris ini wajib ikut pindah, dengan nama yang lebih baik.',
          b('Aturan yang sudah mati.') + ' Potongan untuk program yang berakhir bertahun-tahun lalu. Baris ini boleh ditinggal setelah ada yang memastikan.',
          b('Kesalahan yang sudah menjadi kebiasaan.') + ' Pembulatan yang keliru, tetapi semua orang sudah menyesuaikan diri. Baris ini perlu diputuskan oleh pemilik, jangan diam-diam kamu betulkan.') +
        p('Dari luar, ketiganya terlihat sama: satu percabangan dengan nama yang tidak jelas. Karena itu, membaca kode saja tidak cukup. Kamu perlu menanyakannya kepada orang yang berdiri di meja kasir.',
          'Jenis ketiga paling berbahaya kalau ditebak. Membetulkan pembulatan tanpa memberi tahu bisa membuat tagihan kontraktor tiba-tiba berbeda dari hitungannya sendiri.') },
      { id: 'sikap', title: 'Cara membaca yang lebih berguna', body:
        p('Ubah pertanyaan saat bertemu baris yang aneh. Daripada bertanya “siapa yang menulis ini”, tanyakan “kejadian apa yang membuat baris ini perlu ada”. Pertanyaan kedua membawamu ke riwayat perubahan, ke tiket lama, atau ke kasir.',
          'Kalau jawabannya ketemu, tulis di dekat barisnya saat itu juga. Satu kalimat memadai: “Keramik beda nomor produksi bisa belang, jadi tidak boleh dicampur dalam satu nota.” Orang berikutnya tidak perlu mengulang penyelidikanmu.',
          'Ada batasnya. Kode lama tidak otomatis bijaksana hanya karena tua. Sebagian memang asal jadi, dan kamu tidak wajib menghormati setiap baris. Yang perlu dijaga hanyalah urutannya: pahami dulu, baru putuskan nasibnya. Membuang aturan yang sudah kamu kenal adalah keputusan. Membuang aturan yang belum kamu kenal adalah taruhan atas nama pemilik toko.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w30-14-yang-ini-beda-kata-pemakai-senior',
    title: '“Yang Ini Beda”: Saat Pemakai Senior Mulai Membuka Tumpukannya',
    excerpt: 'Percobaan pertama lancar, lalu kasus kedua tidak punya tombol. Ini cara melewati sesi yang mulai runtuh tanpa membela diri atau kehilangan catatan.',
    tags: ['Pengujian', 'Komunikasi'],
    lead: 'Tumpukan berkas di meja masih separuh. Rekanmu sudah berhenti mencatat. Orang di depanmu mengambil lembar berikutnya sambil berkata, “Nah, kalau yang ini beda lagi.”',
    sections: [
      { id: 'loket', title: 'Yang terjadi di meja itu', body:
        p('Kamu sedang mencoba aplikasi baru untuk loket pendaftaran puskesmas. Petugas paling senior datang membawa setumpuk kartu pasien. Kartu pertama lancar: pasien lama, datang sendiri, keluhannya jelas.') +
        chat('Empat kartu berikutnya', 'Contoh percakapan. Setiap kartu hanya butuh satu kalimat untuk merobohkan satu dugaan.',
          { who: 'Petugas', text: 'Yang ini bayi, belum punya nomor induk.' },
          { who: 'Kamu', text: 'Oh, kolomnya wajib diisi, Bu.', me: true },
          { who: 'Petugas', text: 'Yang ini satu keluarga, daftarnya sekaligus.' },
          { who: 'Kamu', text: 'Sementara satu-satu dulu ya.', me: true },
          { who: 'Petugas', text: 'Yang ini rujukan, tidak ikut antrean biasa.' }) +
        p('Lihat balasanmu. Keduanya menjelaskan aplikasi kepada orang yang sedang menjelaskan pekerjaannya. Informasi mengalir ke arah yang salah.',
          'Petugas itu tidak membantah. Ia hanya menaruh kartu tadi di sisi meja, lalu mengambil yang lain. Tumpukan di sisi itulah yang seharusnya kamu perhatikan.') },
      { id: 'terjadi', title: 'Apa yang sedang kamu rasakan', body:
        p('Setiap kartu terdengar seperti nilai merah. Kamu begadang untuk aplikasi ini, dan sekarang seseorang membongkarnya dengan nada datar. Reaksi yang muncul biasanya salah satu dari tiga: membela rancangan, berjanji “nanti ditambahkan”, atau berhenti mencatat karena catatannya sudah terlalu banyak.',
          'Petugas itu sendiri tidak sedang menguji kamu. Ia hanya mengambil kartu dari tumpukan kemarin. Baginya ini hari biasa. Kalau empat kartu dari satu hari biasa sudah memunculkan empat perlakuan khusus, kamu sedang melihat ' + b('bentuk pekerjaan yang sebenarnya') + '.',
          'Rasa lelahmu tetap sah. Ucapkan saja kepada rekan setelah sesi selesai. Selama petugas masih duduk di depanmu, waktunya lebih berharga dipakai untuk melihat kartu berikutnya.') },
      { id: 'tanda', title: 'Tanda sesi mulai menutup diri', body:
        p('Sesi seperti ini bisa gagal tanpa ada yang marah. Orang yang membawa pengetahuan pelan-pelan berhenti membagikannya. Perhatikan tandanya:') +
        ul('Petugas mulai berkata “ya sudah, tidak apa-apa” lebih sering.',
          'Ia melewati beberapa kartu dan memilih yang mudah.',
          'Kamu berbicara lebih banyak daripada dia.',
          'Kalimat “biasanya jarang kok” keluar dari mulutmu, padahal ia yang tahu seberapa sering.',
          'Tidak ada yang menulis selama beberapa menit.') +
        p('Tanda kedua paling merugikan. Begitu ia memilihkan kartu yang mudah untukmu, sesi ini berubah menjadi demo lagi.') },
      { id: 'sepuluh', title: 'Sepuluh menit untuk membalik arah', body:
        story('Dari membela diri ke mendengarkan', 'Menitnya contoh. Aplikasinya boleh ditinggal dulu.',
          { at: 'Menit 0–1', title: 'Geser laptopnya', text: '“Layarnya kita tinggal dulu. Saya mau lihat kartunya.”', tag: 'titik balik' },
          { at: 'Menit 1–5', title: 'Sebar tumpukannya', text: 'Minta ia mengelompokkan: mana yang biasa, mana yang diperlakukan khusus.' },
          { at: 'Menit 5–8', title: 'Beri nama tiap kelompok', text: 'Pakai kata petugas, misalnya “bayi baru” atau “titipan bidan”.' },
          { at: 'Menit 8–10', title: 'Tanya akibatnya', text: 'Kalau kelompok ini diperlakukan biasa, siapa yang repot?', mood: 'up' }) +
        p('Pengelompokan itu menolong kalian berdua. Kamu berhenti melihat puluhan pengecualian dan mulai melihat lima atau enam jenis pasien. Petugas merasa pengetahuannya dipakai, dan biasanya ceritanya makin panjang.',
          'Kalau waktunya hampir habis, foto pengelompokannya setelah nama pasien ditutup. Susunan kartu di meja lebih mudah dibaca ulang daripada catatan yang ditulis tergesa-gesa, dan rekanmu yang tidak hadir bisa ikut memahaminya.') },
      { id: 'balasan', title: 'Ganti beberapa kalimat', body:
        vs('Kalimat yang menutup dan membuka', 'Menutup', 'Membuka',
          ['“Kolomnya memang wajib.”', '“Kalau belum punya nomor, selama ini ditulis apa?”'],
          ['“Nanti kita tambahkan.”', '“Seminggu ada berapa yang begini?”'],
          ['“Itu kasus khusus.”', '“Khususnya di mana?”'],
          ['“Di sistem lama kok bisa?”', '“Tunjukkan caranya di sistem lama, Bu.”']) +
        p('Kalimat kanan paling bawah sering membuka harta karun. Petugas akan menunjukkan akal-akalan yang ia temukan sendiri, seperti mengisi nomor induk dengan angka nol berderet, dan di sanalah aturan tak tertulis tersimpan.') },
      { id: 'sesudah', title: 'Setelah tumpukannya habis', body:
        p('Hari itu juga, buka kode lama dan cari jejak setiap kelompok. Bayi tanpa nomor induk mungkin ditangani oleh kondisi yang selama ini kamu anggap salah ketik. Rujukan mungkin diurus oleh satu kolom bernama aneh. Kalau jejaknya tidak ada, berarti petugas mengerjakannya dengan ingatan, dan itu temuan yang sama pentingnya.',
          'Kirim ucapan terima kasih yang menyebut hasil: “Hari ini kami baru tahu ada enam jenis pendaftaran.” Orang mau membantu lagi kalau bantuannya terlihat bekas.',
          'Tidak semua kelompok harus masuk ke versi pertama. Kalau suatu keadaan hanya terjadi setahun sekali dan bisa ditulis di kertas, biarkan di kertas. Yang penting keputusan itu dibuat dengan sadar, bersama orang yang akan memegang kertasnya.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w30-15-setiap-if-pernah-punya-nama',
    title: 'Setiap “if” yang Aneh Pernah Punya Nama dan Tanggal',
    excerpt: 'Percabangan ganjil biasanya lahir dari satu orang pada satu hari tertentu. Belajar menelusuri asal-usulnya sebelum memutuskan ia boleh hilang.',
    tags: ['Kode lama', 'Dokumentasi'],
    lead: 'Pagar di tengah jalan kosong tampak bodoh sampai kamu bertemu orang yang memasangnya. Percabangan di kode lama adalah pagar yang pemasangnya sudah pindah kota.',
    sections: [
      { id: 'prinsip', title: 'Kode sebagai buku harian', body:
        p('Bayangkan aplikasi penagihan air bersih di sebuah kawasan. Di dalamnya ada baris yang memberi tagihan tetap untuk satu blok rumah. Tidak ada penjelasan, hanya nomor blok yang ditulis langsung di dalam kondisi.',
          'Baris itu hampir pasti punya cerita. Mungkin meteran di blok tersebut pernah rusak serentak, lalu pengelola menyepakati tagihan tetap sampai diganti. Seseorang meminta, seseorang mengetik, dan hari itu menjadi bagian dari kode.',
          'Prinsipnya: ' + b('percabangan yang tidak wajar adalah catatan kejadian yang ditulis dalam bahasa yang buruk') + '. Kamu boleh menulis ulang bahasanya. Kejadiannya perlu diselamatkan dulu, atau dinyatakan selesai oleh orang yang berhak.') },
      { id: 'pagar', title: 'Pagar yang tidak boleh asal dirobohkan', body:
        p('Ada gagasan lama yang dikenal sebagai pagar Chesterton, diambil dari tulisan G. K. Chesterton. Seorang pembaru melihat pagar melintang di jalan dan ingin merobohkannya karena tidak melihat gunanya. Jawaban yang bijak: kalau kamu belum tahu gunanya, cari tahu dulu. Setelah bisa menjelaskan kenapa pagar itu dipasang, barulah kamu boleh mengusulkan membongkarnya.',
          'Gagasan ini sering dikutip untuk mempertahankan segala yang lama. Itu kurang tepat. Ia hanya menetapkan syarat untuk membongkar: pengetahuan. Setelah syaratnya terpenuhi, pagar yang sudah tidak berguna justru lebih mudah disingkirkan, karena tidak ada lagi yang takut.',
          'Di tim, gagasan ini bisa dipakai sebagai aturan kecil saat meninjau perubahan. Siapa pun yang menghapus sebuah kondisi menuliskan satu kalimat tentang kegunaannya dulu. Kalau kalimat itu tidak bisa ditulis, penghapusannya ditunda.') },
      { id: 'lapisan', title: 'Tempat ceritanya tersimpan', body:
        p('Cerita di balik satu baris biasanya tersebar di beberapa lapisan. Mulai dari yang paling murah.') +
        stack('Lapisan asal-usul satu percabangan', 'Turun hanya kalau lapisan di atasnya tidak menjawab.',
          { name: 'Komentar dan nama', does: 'Kadang alasannya sudah tertulis di dekat baris.', without: 'pembaca menebak dari angka' },
          { name: 'Riwayat perubahan', does: 'Tanggal, penulis, dan baris lain yang ikut berubah.', without: 'tidak tahu zamannya' },
          { name: 'Tiket dan surat', does: 'Permintaan asli dan orang yang memintanya.', without: 'tidak tahu siapa yang ditanya' },
          { name: 'Ingatan pemakai', does: 'Kejadian lengkap, termasuk yang tidak pernah ditulis.', without: 'ceritanya hilang saat orangnya pergi' }) +
        p('Lapisan kedua layak dicoba lebih sering. Perintah seperti ' + c('git blame') + ' dan ' + c('git log -S') + ' bisa membawa kamu ke perubahan yang pertama kali memasukkan sebuah kondisi. Tanggalnya saja sudah menolong: “ada apa di bulan Agustus tahun itu?” adalah pertanyaan yang bisa dijawab petugas lama.',
          'Hati-hati dengan perubahan besar yang hanya merapikan format, karena ia sering menutupi penulis aslinya. Telusuri satu langkah lebih jauh ke belakang sampai bertemu perubahan yang memang menambahkan kondisinya.') },
      { id: 'resep', title: 'Contoh lain: catatan di pinggir resep', body:
        p('Dapur sebuah warung makan punya resep tulisan tangan. Di pinggirnya ada coretan: “santan masuk belakangan kalau hujan”. Koki baru menganggapnya takhayul dan menghapusnya saat menyalin resep.',
          'Belakangan ketahuan bahwa saat hujan dapur memakai kompor cadangan yang apinya lebih besar, dan santan yang masuk lebih awal akan pecah. Coretan itu benar, hanya sebabnya yang tidak ikut ditulis. Kalau kompornya sudah diganti, coretan yang sama boleh dicoret dengan tenang.',
          'Baris kode sering bernasib serupa. Yang tersisa adalah tindakan, sedangkan alasannya menguap. Tanpa alasan, orang berikutnya hanya punya dua pilihan yang sama buruknya: mematuhi selamanya, atau membuang sambil berharap.') },
      { id: 'retak', title: 'Kapan pencarian ini boleh dihentikan', body:
        ul(b('Kodenya tidak pernah dijalankan.') + ' Kalau catatan pemakaian yang cukup panjang menunjukkan cabang itu tidak pernah dilewati, risikonya kecil. Ingat kejadian tahunan sebelum menyimpulkan.',
          b('Ongkos salahnya murah.') + ' Kondisi yang hanya mengatur warna bisa dihapus, lalu dilihat apakah ada yang protes.',
          b('Sudah dicari dan tidak ada yang tahu.') + ' Tandai sebagai belum dikenal, pasang pencatat saat cabangnya dilewati, dan putuskan setelah ada bukti.') +
        p('Tidak semua baris punya cerita yang dalam. Sebagian lahir dari salah paham, sebagian dari pukul dua pagi. Setidaknya sekarang kamu tahu bedanya karena sudah bertanya.') },
      { id: 'warisan', title: 'Tinggalkan nama pada barismu sendiri', body:
        p('Prinsip ini juga berlaku ke depan. Suatu hari orang lain akan membaca kondisi yang kamu tulis sore ini. Beri nama pada kejadiannya, sebutkan kapan ia boleh dihapus.') +
        quote('“Blok C ditagih tetap sampai meteran baru terpasang. Diminta pengelola kawasan, lihat tiket [nomor]. Hapus setelah pemasangan selesai.”') +
        p('Tiga kalimat, dan pembaca berikutnya tidak perlu menelepon siapa pun. Kalimat terakhir yang paling jarang ditulis, padahal ia yang membuat pagar sementara tidak berdiri selamanya.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w30-16-rumit-karena-programmernya',
    title: 'Mitos: Kodenya Rumit Karena Programmernya Payah',
    excerpt: 'Sebagian kerumitan memang buatan penulis kode, sebagian lagi milik usahanya. Pisahkan keduanya, karena yang kedua akan ikut pindah ke versi baru.',
    tags: ['Kode lama', 'Aturan bisnis'],
    lead: 'Menyalahkan orang yang sudah keluar itu murah: ia tidak ada di ruangan untuk menjawab. Sayangnya, setelah ia disalahkan, tunjangan lembur hari raya tetap harus dihitung dengan cara yang sama.',
    sections: [
      { id: 'terasa', title: 'Kenapa mitos ini begitu mudah dipercaya', body:
        p('Buka hitungan gaji sebuah pabrik kecil yang sudah dirawat bertahun-tahun. Yang tampak adalah ratusan baris kondisi, nama yang disingkat, dan komentar yang sudah tidak berlaku. Kesan pertamanya jelas: orang ini tidak bisa menulis kode.',
          'Kesan itu diperkuat oleh posisi kita. Kita melihat hasil akhirnya tanpa melihat permintaan yang datang setiap bulan, tenggat menjelang tanggal gajian, dan perubahan aturan yang turun mendadak. Kita juga cenderung menilai kode orang lain dari hasilnya, dan kode sendiri dari keadaannya.',
          'Lagi pula, mitos ini menyenangkan. Kalau penyebabnya orang, solusinya sederhana: tulis ulang oleh orang yang lebih baik, dan kebetulan orang itu adalah kita.',
          'Padahal penulis lama mungkin juga pernah berdiri di posisi yang sama, menatap kode sebelum dia dan berjanji akan membuatnya lebih rapi.') },
      { id: 'dua', title: 'Dua jenis kerumitan', body:
        p('Fred Brooks, dalam esainya “No Silver Bullet”, membedakan kerumitan yang melekat pada masalahnya dan kerumitan yang muncul dari cara kita membangunnya. Pembedaan itu sangat berguna di sini.') +
        table(['Milik usahanya', 'Buatan penulis kode'],
          ['Lembur hari raya dihitung berbeda', 'Rumus lembur disalin ke tiga berkas'],
          ['Pekerja borongan dibayar per potong', 'Jenis pekerja ditulis sebagai angka 1 sampai 6'],
          ['Cicilan pinjaman dipotong dari gaji', 'Nama kolom ' + c('ptg3')],
          ['Masuk di tengah bulan dihitung hari', 'Satu fungsi mengurus semuanya sekaligus']) +
        p('Kolom kanan bisa kamu bersihkan sampai habis. Kolom kiri akan ikut pindah ke bahasa apa pun, kerangka kerja apa pun, dan ditulis oleh siapa pun. Pekerja borongan tetap harus dibayar per potong.') },
      { id: 'biaya', title: 'Harga dari salah menyalahkan', body:
        p('Begitu semua kerumitan dianggap ulah satu orang, tim berhenti mencari aturan di dalamnya. Setiap baris aneh dibaca sebagai bukti kelalaian. Akibatnya bisa ditebak: aturan yang benar ikut terbuang bersama tulisannya.') +
        receipt('Tagihan setelah versi baru dipakai', 'Rincian contoh untuk hitungan gaji yang ditulis ulang tanpa bertanya.', 'dibayar pada tanggal gajian',
          ['Lembur hari raya kurang', 'hitung ulang'],
          ['Pekerja borongan bergaji nol', 'panik satu pagi'],
          ['Cicilan pinjaman berhenti', 'catatan kacau'],
          ['Kepercayaan bagian personalia', 'sulit ditaksir']) +
        p('Ada juga biaya sosial. Rekan yang mendengar caramu membicarakan penulis lama akan menduga nasib kodenya sendiri setelah ia pergi. Lama-lama orang enggan mengakui bagian yang ia tulis, dan pengetahuan makin sulit dicari.') },
      { id: 'pisah', title: 'Cara memisahkannya', body:
        p('Ambil satu fungsi yang paling kamu benci dan baca satu kondisi demi satu kondisi. Ajukan pertanyaan yang sama untuk setiap kondisi: kalau aplikasi ini diganti buku tulis, apakah orang yang menghitung tetap harus tahu hal ini?',
          'Kalau ya, itu milik usahanya. Petugas dengan buku tulis pun harus tahu soal lembur hari raya. Kalau tidak, itu buatan kita. Tidak ada petugas yang perlu tahu bahwa jenis pekerja disimpan sebagai angka empat.') +
        quad('Apa yang dilakukan pada tiap baris', 'Mulai dari kotak yang disorot: manfaatnya besar dan risikonya paling mudah dijaga.',
          ['Milik usaha', 'Buatan kita'], ['Sering berubah', 'Jarang berubah'],
          [['Beri nama dan tes', 'Aturan lembur'], ['Bersihkan dulu', 'Rumus yang disalin'], ['Catat alasannya', 'Potongan khusus'], ['Rapikan nanti', 'Singkatan lama']], 1) },
      { id: 'benar', title: 'Kapan tuduhannya memang benar', body:
        p('Ada kode yang rumit jauh melebihi masalahnya. Halaman yang hanya menampilkan daftar hari libur, tetapi memakai lima lapis abstraksi, tidak punya alasan dari pihak usaha. Di sana kerumitan memang datang dari penulisnya, dan sering kali justru dari penulis yang terlalu bersemangat merancang.',
          'Kalau setelah dipisahkan ternyata sebagian besar isinya milik kolom kanan, kabarnya bagus. Kode seperti itu paling menguntungkan untuk dirapikan, karena aturannya sedikit dan mudah dijaga dengan tes.',
          'Tetap saja, menyebut orangnya payah tidak menambah informasi. “Rumus lembur ada di tiga berkas” bisa langsung dikerjakan. “Dia payah” tidak bisa.') },
      { id: 'kalimat', title: 'Kalimat pengganti', body:
        p('Saat rapat mulai berubah menjadi sidang untuk orang yang sudah tidak ada, coba arahkan dengan satu kalimat: “Berapa bagian dari ini yang tetap ada kalau kita yang menulisnya?” Pertanyaan itu biasanya membuat ruangan berpikir.',
          'Lalu bagi papan menjadi dua kolom dan isi bersama. Bagian personalia bisa ikut mengisi kolom kiri, karena bahasanya bahasa mereka. Setelah penuh, kalian tahu berapa kerumitan yang bisa dihemat dan berapa yang harus tetap dibayar. Taksiran untuk menulis ulang jadi punya alas yang lebih jujur.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w30-17-berburu-aturan-tersembunyi',
    title: 'Satu Jam Berburu Aturan di Samping Orang yang Memakainya',
    excerpt: 'Panduan duduk, mendengar kata “kecuali”, lalu mencocokkannya dengan kode. Lengkap dengan contoh dari percetakan dan cara mencatat yang tidak ketemu.',
    tags: ['Aturan bisnis', 'Riset pengguna'],
    lead: 'Alat berburunya satu buku kecil dan tiga kata kunci: kecuali, khusus, dan “kalau yang ini”. Buruannya bersembunyi di kalimat yang diucapkan orang sambil bekerja.',
    sections: [
      { id: 'siap', title: 'Persiapan lima belas menit', body:
        p('Kita pakai contoh percetakan: spanduk, undangan, buku, dan kartu nama. Aplikasinya menghitung harga, mencatat pesanan, dan mencetak surat jalan. Kamu ingin tahu aturan apa saja yang hidup di sana sebelum mengubah hitungan harganya.',
          'Pilih jam yang sibuk sedang. Terlalu sepi berarti tidak ada kejadian. Terlalu ramai berarti kamu mengganggu. Minta izin kepada petugas dan atasannya, lalu jelaskan bahwa yang diamati adalah aplikasinya. Bawa buku tulis, tinggalkan laptop. Orang bicara lebih lepas ketika tidak ada layar di antara kalian.',
          'Kalau kamu tidak bisa datang, minta izin mendengarkan lewat telepon selama beberapa pesanan. Hasilnya lebih tipis karena gerak tangannya tidak terlihat, tetapi kalimat kuncinya tetap tertangkap.') },
      { id: 'duduk', title: 'Langkah 1: duduk dan diam', body:
        p('Selama satu jam, tugasmu mendengar. Tanyakan sesuatu hanya kalau petugasnya sedang longgar. Jangan membawa daftar pertanyaan panjang, karena daftar itu berisi hal yang sudah kamu tahu perlu ditanyakan. Kamu sedang mencari sisanya.',
          'Perhatikan juga tangan. Catatan tempel di pinggir layar, kalkulator di samping papan ketik, dan buku tulis yang dibuka setiap kali pesanan tertentu datang adalah tanda bahwa aplikasi tidak menampung sebuah aturan.',
          'Tulis waktunya di pinggir catatan. Belakangan kamu bisa mencocokkan pukul sekian dengan pesanan yang tersimpan di aplikasi, lalu melihat apa yang akhirnya dimasukkan petugas.') },
      { id: 'kata', title: 'Langkah 2: tangkap kalimatnya', body:
        p('Setiap kali terdengar kata kuncinya, tulis kalimat itu utuh. Jangan diterjemahkan ke bahasa teknis dulu.') +
        anatomy('Satu kalimat, tiga informasi', 'Kalimat contoh dari meja percetakan. Kalau diringkas menjadi “ada diskon sekolah”, dua dari tiga informasi hilang.',
          ['Kalau yang ini dari sekolah,', 'Siapa yang mendapat perlakuan berbeda.'],
          ['harganya ikut harga tahun lalu,', 'Apa yang berbeda dari hitungan biasa.'],
          ['soalnya anggarannya sudah diketok.', 'Alasannya, sekaligus petunjuk kapan aturan ini berhenti berlaku.']) +
        p('Bagian ketiga tidak selalu diucapkan. Saat petugas longgar, tanyakan pelan: “Itu awalnya kenapa, Mas?” Pertanyaan tentang asal-usul biasanya dijawab dengan cerita, dan cerita sering membawa satu aturan lagi.') },
      { id: 'cocok', title: 'Langkah 3: cari pasangannya di kode', body:
        p('Kembali ke mejamu dan cari setiap kalimat di kode. Mulai dari layar yang dipakai petugas, ikuti sampai ke hitungannya. Hasilnya akan jatuh ke salah satu dari empat keadaan.') +
        table(['Kalimat petugas', 'Di kode', 'Artinya'],
          ['Sekolah ikut harga lama', 'Ada, ' + c('gol == 3'), 'Beri nama dan alasannya'],
          ['Undangan minimal seratus', 'Ada, tetapi batasnya 50', 'Aturan dan kode sudah berpisah'],
          ['Spanduk partai bayar di muka', 'Tidak ada', 'Dikerjakan dengan ingatan'],
          ['Belum pernah disebut', 'Ada potongan tiap bulan Mei', 'Tanyakan, mungkin sudah mati']) +
        p('Baris kedua dan ketiga paling menarik. Batas yang berbeda berarti petugas sudah lama mengoreksi aplikasi dengan tangan. Aturan yang tidak ada di kode berarti keselamatannya bergantung pada satu orang yang kebetulan masuk kerja hari ini.') },
      { id: 'komentar', title: 'Langkah 4: tinggalkan kalimat aslinya', body:
        p('Untuk setiap pasangan yang cocok, tulis komentar memakai kata-kata petugas. Bahasa orang yang memakai aplikasi bertahan lebih lama daripada istilah buatan kita, dan pembaca berikutnya bisa langsung memeriksanya ke meja depan.') +
        pre('// Sekolah memakai harga tahun lalu karena anggarannya\n// sudah disahkan. Berlaku sampai tahun ajaran berganti.\n// Sumber: petugas depan percetakan.\nconst pakaiHargaLama = pelanggan.golongan === SEKOLAH') +
        p('Tulis perannya saja, tanpa nama lengkap. Peran akan tetap ada ketika orangnya berganti, dan tidak ada data pribadi yang tercecer di kode. Untuk yang tidak ketemu di kode, buat daftar terpisah dan bawa ke pemilik. Ia yang memutuskan mana yang perlu dijaga aplikasi dan mana yang cukup ditempel di dinding.') },
      { id: 'ulang', title: 'Periksa hasilnya dan ulangi seperlunya', body:
        checks('Perburuan selesai kalau',
          'Setiap kalimat ditulis dengan kata asli petugas.',
          'Setiap kalimat sudah dicari di kode dan diberi hasil.',
          'Baris yang ketemu punya komentar tentang alasannya.',
          'Aturan yang hanya hidup di ingatan sudah dibawa ke pemilik.',
          'Petugas sudah membaca ulang catatanmu dan mengoreksinya.') +
        p('Satu jam tidak akan menangkap semuanya. Aturan akhir tahun tidak muncul di bulan Maret, dan petugas sore bisa punya kebiasaan lain. Ulangi di hari yang berbeda sampai kalimat baru mulai jarang terdengar. Kalau modul yang akan kamu ubah hanya mengurus kartu nama, satu kunjungan kemungkinan sudah memadai.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w30-18-aturan-paling-unik-di-kodemu',
    title: 'Aturan Paling Unik yang Pernah Kamu Titipkan ke Dalam Kode',
    excerpt: 'Untuk satu pelanggan, satu cabang, atau satu hari dalam setahun. Ingat asal-usulnya, lalu periksa apakah orang lain bisa menemukannya tanpamu.',
    tags: ['Refleksi', 'Dokumentasi'],
    lead: 'Setiap orang yang cukup lama menulis perangkat lunak punya satu baris yang akan membuatnya tersenyum, atau meringis, kalau dibacakan keras-keras. Mana milikmu?',
    sections: [
      { id: 'ingat', title: 'Panggil satu baris', body:
        p('Mulai dari yang paling cepat muncul di kepala. Mungkin kondisi untuk satu pelanggan yang namanya terlalu panjang. Mungkin cabang di luar pulau yang zona waktunya berbeda. Mungkin satu tanggal setiap tahun ketika kolam renang umum gratis untuk warga sekitar, dan mesin tiketnya harus mengeluarkan karcis bernilai nol.',
          'Tulis barisnya sebisanya, tidak perlu persis. Lalu jawab tiga hal pendek: siapa yang memintanya, apa yang baru saja terjadi waktu itu, dan apakah kamu setuju atau hanya menurut.',
          'Kalau yang muncul lebih dari satu, pilih yang paling sulit kamu jelaskan kepada orang di luar pekerjaan. Biasanya di sana ada kejadian yang ramai, dan kejadian ramai cenderung meninggalkan aturan yang masih berpengaruh sampai sekarang.') },
      { id: 'asal', title: 'Dari mana ia lahir?', body:
        p('Asal-usul aturan unik biasanya masuk ke salah satu kelompok ini. Kelompoknya menentukan bagaimana aturan itu sebaiknya dirawat.') +
        table(['Kalau lahir dari', 'Yang perlu diperiksa sekarang'],
          ['Keluhan satu orang penting', 'Apakah orang itu masih ada, dan masih membutuhkannya?'],
          ['Kewajiban atau peraturan', 'Apakah peraturannya sudah berubah?'],
          ['Alat yang rusak', 'Apakah alatnya sudah diganti?'],
          ['Janji penjualan', 'Apakah janjinya punya batas waktu?'],
          ['Kesalahan yang ditutupi', 'Apakah kesalahan aslinya sudah dibetulkan?']) +
        p('Baris terakhir perlu keberanian. Banyak kondisi aneh dibuat untuk menambal data yang terlanjur salah. Tambalannya bekerja, jadi tidak ada yang kembali ke sumbernya.',
          'Kalau aturanmu punya lebih dari satu asal, tulis keduanya. Janji penjualan yang kebetulan juga menutupi data yang salah akan sulit dihapus oleh orang yang hanya tahu separuh ceritanya.') },
      { id: 'temukan', title: 'Bisakah orang lain menemukannya?', body:
        p('Bayangkan kamu cuti sebulan dan rekanmu harus mengubah bagian itu. Apa yang ia lihat? Coba jawab jujur, lalu lihat artinya.') +
        ul(b('Ia menemukan komentar yang menjelaskan semuanya.') + ' Kamu sudah merawat pembaca berikutnya. Periksa sebentar apakah komentarnya masih benar.',
          b('Ia menemukan nama yang masuk akal, tanpa alasan.') + ' Ia tahu apa yang dilakukan kode, tetapi tidak berani mengubahnya. Tambahkan satu kalimat tentang sebabnya.',
          b('Ia hanya menemukan angka atau huruf.') + ' Ia akan menebak. Bagian ini layak kamu datangi hari ini.',
          b('Ia menelepon kamu.') + ' Berarti dokumentasinya adalah kamu, dan dokumentasi itu sedang liburan.') +
        iceberg('Satu karcis bernilai nol', 'Contoh untuk hari gratis di kolam renang. Orang yang membaca kode hanya melihat baris teratas.', c('if (tgl == HARI_WARGA) harga = 0'),
          'Kesepakatan dengan warga sekitar', 'Berlaku hanya dengan kartu penduduk', 'Laporan harian tetap harus seimbang', 'Petugas yang tahu cara membatalkannya') },
      { id: 'rasa', title: 'Bagaimana perasaanmu terhadap baris itu?', body:
        p('Kalau kamu merasa geli, kamu mungkin sudah berdamai dengan kenyataan bahwa usaha manusia memang penuh pengecualian. Kalau kamu merasa malu, tanyakan apa yang memalukan: aturannya, atau cara menulisnya? Aturan yang ganjil jarang salahmu. Cara menulisnya bisa diperbaiki sore ini.',
          'Kalau kamu merasa kesal pada orang yang memintanya, ingat lagi posisinya. Ia berhadapan langsung dengan warga di depan loket, sedangkan kamu berhadapan dengan layar. Permintaannya mungkin satu-satunya cara yang ia lihat untuk melewati hari itu.') },
      { id: 'masih', title: 'Masih perlukah ia hidup?', body:
        p('Sekarang bagian yang paling berguna. Coba cari tahu kapan cabang itu terakhir kali dilewati. Kalau ada catatan pemakaian, lihat di sana. Kalau tidak, tanyakan kepada orang yang dulu memintanya atau penggantinya.') +
        story('Tiga nasib untuk satu aturan', 'Pilih satu setelah bertanya, jangan sebelum.',
          { at: 'Hidup', title: 'Beri nama dan alasan', text: 'Masih dipakai, jadi rawat seperti fitur lain.', mood: 'up' },
          { at: 'Mati', title: 'Hapus dengan catatan', text: 'Sebut siapa yang memastikan dan kapan.', mood: 'up' },
          { at: 'Gelap', title: 'Pasang pencatat', text: 'Tunggu satu putaran waktunya, lalu putuskan.', tag: 'jangan ditebak' }) +
        p('Untuk aturan tahunan, satu putaran memang setahun. Terdengar lama, tetapi pencatatnya hanya butuh beberapa menit untuk dipasang dan tidak meminta apa-apa darimu sesudahnya.') },
      { id: 'langkah', title: 'Satu langkah, sekitar dua puluh menit', body:
        p('Buka berkas tempat baris itu tinggal. Tambahkan asal-usulnya dalam dua kalimat, samarkan nama orangnya, dan sebutkan syarat kapan ia boleh dihapus. Setelah itu, minta satu rekan membacanya tanpa penjelasan lisan. Kalau ia bisa menceritakan ulang dengan benar, titipanmu sudah aman.',
          'Kalau kodenya sudah tidak bisa kamu akses karena kamu pindah kerja, ceritakan saja kepada bekas rekanmu, atau tertawakan sendiri. Lalu pindahkan kebiasaannya ke tempat yang sekarang. Pasti ada satu kondisi unik yang sedang menunggu ditulis dalam beberapa hari ke depan, dan kali ini ia bisa lahir lengkap dengan namanya.') },
    ],
  },
];
