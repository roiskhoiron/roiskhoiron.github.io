import { p, ul, ol, b, pre, table, vs, checks, story, chat, iceberg, anatomy, dots, receipt, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w14-01-di-hp-ku-normal',
    title: '“Di HP-ku Normal” dan Jarak ke HP Orang Lain',
    excerpt: 'Aplikasi lancar di HP-mu, tetapi pelapor tetap mentok. Dua kenyataan itu bisa benar bersamaan, dan tugasmu adalah mencari di mana keduanya berpisah.',
    tags: ['Debugging', 'Laporan Bug'],
    lead: 'Ada kalimat yang jujur, singkat, dan hampir tidak berguna bagi orang yang menerimanya: “di tempatku normal”. Masalahnya terletak pada apa yang kita anggap sudah selesai setelah mengucapkannya.',
    sections: [
      { id: 'gambar', title: 'Sebuah gambar dari HP yang tidak pernah kamu pegang', body:
        p('Pukul tujuh malam, petugas pendaftaran sebuah klinik meneruskan tangkapan layar dari pasien. Di gambar itu ada formulir janji temu dengan kotak merah: “Tanggal lahir tidak valid.” Kamu yang membuat aplikasinya, bahkan kamu yang menulis pesan itu.',
          'Kamu membuka aplikasi di HP sendiri, mengisi formulir, lalu menekan Daftar. Berhasil. Kamu ulangi dengan tanggal lain. Berhasil lagi. Jarimu sudah hampir mengetik balasan: “Di HP-ku normal.”',
          'Kalimat itu benar. Kamu memang baru saja melihatnya berjalan. Akan tetapi, pasien di seberang sana juga benar: ia sudah mencoba sejak kemarin dan belum mendapat nomor antrean. Kalau obrolan berhenti di sini, satu orang gagal berobat sementara catatanmu bilang tidak ada masalah.') },
      { id: 'dua-benar', title: 'Dua hasil yang sama-sama benar', body:
        p('Program yang sama, diberi masukan yang sama dan keadaan yang sama, umumnya memberi hasil yang sama. Jadi ketika hasilnya berbeda, ada masukan atau keadaan yang berbeda. Kamu hanya belum tahu yang mana.',
          'Inilah yang membuat percobaanmu tadi tetap berharga. Ia tidak membantah laporan pasien, tetapi memberi pembanding: ' + b('satu keadaan yang berhasil') + '. Sekarang kamu punya sepasang keadaan, satu berhasil dan satu gagal. Penyebabnya bersembunyi di selisih keduanya.',
          'Selisih itu sering lebih lebar daripada dugaan. Aplikasi tidak hidup sendirian di dalam HP. Ia meminjam banyak hal dari sekelilingnya, dan hampir semuanya tidak tampak di pesan error.') +
        iceberg('Isi satu laporan', 'Pesan error hanya menunjukkan tempat program menyerah. Sebabnya bisa berada di mana saja di bawahnya.', '“Tanggal lahir tidak valid”',
          'Versi aplikasi yang terpasang', 'Bahasa dan format tanggal di HP', 'Data akun yang sudah lama tersimpan', 'Jaringan saat tombol ditekan', 'Urutan layar yang dilalui') },
      { id: 'lingkunganmu', title: 'HP-mu termasuk yang paling beruntung', body:
        p('Coba jujur menilai perangkat yang kamu pakai untuk mencoba. Kemungkinan besar aplikasinya versi terbaru, karena kamu sendiri yang memasangnya. Jaringannya stabil. Akunnya akun uji dengan data rapi, dan kamu hafal urutan mengisinya.',
          'Pasien tadi mungkin memakai versi dari beberapa bulan lalu. Barangkali akunnya dibuat petugas, dengan tanggal lahir yang dulu disimpan dalam bentuk lain. Barangkali ia mengetik tanggal dengan tangan, sedangkan kamu selalu memilih dari kalender.',
          'Kamu juga membawa kebiasaan pembuat. Kamu tahu kolom mana yang rewel, jadi tanpa sadar kamu mengisinya dengan cara yang aman. Percobaan seperti itu lebih mirip peragaan daripada pengujian.') +
        dots('Seberapa dekat percobaanmu', 'Perkiraan kasar untuk membandingkan, dari jauh (1) sampai sangat dekat (5) dengan keadaan pelapor.',
          ['HP sendiri, akun uji', 1, 'Hanya kodenya yang mirip'],
          ['HP sendiri, langkah pelapor', 2, 'Urutannya sudah ikut'],
          ['Versi dan setelan disamakan', 4, 'Banyak selisih hilang'],
          ['HP pelapor langsung', 5, 'Keadaan aslinya']) },
      { id: 'balasan', title: 'Balasan yang membuka pekerjaan', body:
        p('Kamu tetap boleh memberi tahu hasil percobaanmu. Itu fakta yang berguna. Yang perlu ditambahkan adalah pengakuan atas masalahnya dan satu permintaan yang mudah dipenuhi. Misalnya begini:') +
        pre('Terima kasih, gambarnya sudah saya terima.\nSaya coba di HP saya dan pendaftarannya berhasil, jadi ada\nsesuatu yang berbeda di HP pasien. Saya sedang mencarinya.\n\nBoleh minta dua hal?\n1. Nomor versi di menu Profil, bagian paling bawah.\n2. Tanggalnya diketik atau dipilih dari kalender?\n\nSementara itu, tolong daftarkan lewat loket dulu\nsupaya jadwalnya tidak hilang.') +
        p('Balasan itu melakukan tiga pekerjaan. Pelapor tahu ia dipercaya. Kamu mendapat keterangan yang bisa langsung dipakai. Pasien pun tetap bisa berobat selagi kamu mencari, dan bagian terakhir ini paling sering terlupa. Penyelidikan boleh lama, sedangkan kebutuhan orangnya tidak bisa menunggu.',
          'Batasi pertanyaan pada satu atau dua dulu. Daftar sepuluh pertanyaan terasa seperti ujian, dan biasanya dijawab separuh.') },
      { id: 'batas', title: 'Kapan “normal” cukup sebagai jawaban', body:
        p('Mencari selisih antar-HP memakan waktu, jadi pakai saat memang masuk akal. Kalau puluhan pasien gagal pada jam yang sama, kemungkinan besar perubahannya terjadi di server, dan memeriksa setelan HP satu per satu hanya menunda perbaikan.',
          'Ada pula laporan yang memang selesai dengan penjelasan. Pasien mengisi tanggal hari ini di kolom tanggal lahir, misalnya, dan aplikasi menolaknya dengan benar. Bahkan di sini ada pelajaran kecil: pesan errornya belum cukup jelas untuk membuat orang sadar sendiri.',
          'Untuk laporan yang menimpa satu dua orang, simpan kebiasaan sederhana ini. Setiap kali hendak menulis “di HP-ku normal”, lanjutkan kalimatnya dengan “berarti yang berbeda adalah…”. Kalau kamu belum bisa mengisi titik-titiknya, laporan itu belum selesai. Kamu baru menemukan ujung talinya.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w14-02-sudah-tiga-hari-begini',
    title: 'Saat Pelapor Membalas “Sudah Tiga Hari Begini”',
    excerpt: 'Kamu baru membalas bahwa semuanya normal, lalu pelapor menyebut sudah berapa lama ia terhambat. Ini yang patut kamu lakukan dalam sepuluh menit pertama.',
    tags: ['Laporan Bug', 'Komunikasi'],
    lead: 'Balasan pertamamu tadi terasa wajar. Balasan kedua dari pelapor membuat perutmu sedikit turun, karena ternyata ia sudah lama menanggung ini sendirian.',
    sections: [
      { id: 'momen', title: 'Momen yang perlu dikenali', body:
        chat('Grup pengemudi, 19.10', 'Kalimat terakhir mengubah ukuran masalahnya.',
          { who: 'Pengemudi', text: 'Tombol Selesai antar tidak bisa ditekan. Ini gambarnya.' },
          { who: 'Kamu', text: 'Barusan saya coba, di HP saya normal, Pak.', me: true },
          { who: 'Pengemudi', text: 'Di HP saya tidak. Ini sudah tiga hari.' }) +
        p('Aplikasinya milik usaha antar barang kecil. Bagi pengemudi, tombol Selesai menentukan apakah ongkos hari itu tercatat. Tiga hari berarti ada tiga hari kerja yang mungkin belum terhitung.',
          'Perhatikan apa yang baru berubah. Sampai semenit lalu kamu menghadapi tombol yang rewel. Sekarang kamu menghadapi catatan penghasilan orang. Bug-nya sama, tetapi urutan pekerjaanmu harus lain.') },
      { id: 'sebenarnya', title: 'Apa yang sebenarnya sedang terjadi', body:
        p('Orang jarang melapor pada kegagalan pertama. Mereka mencoba lagi, menyalahkan sinyal, bertanya kepada teman, lalu mencari jalan memutar. Laporan datang ketika jalan memutarnya habis atau akibatnya mulai terasa.',
          'Karena itu, laporan yang kamu baca pada malam ini biasanya adalah ujung dari cerita yang sudah berjalan. Pelapor membawa kelelahan yang tidak ia tulis. Ketika ia menerima jawaban “normal”, yang terdengar olehnya bisa jadi “masalahmu tidak ada”.',
          'Kamu tentu tidak bermaksud begitu. Kamu hanya melaporkan hasil percobaan. Akan tetapi, pelapor tidak punya cara membedakan “aku belum menemukan sebabnya” dari “aku tidak percaya”. Kamu yang harus mengucapkannya dengan jelas.') },
      { id: 'tanda', title: 'Tanda awal yang sering lewat', body:
        p('Sebelum kalimat “sudah tiga hari” muncul, biasanya sudah ada petunjuk bahwa laporan ini lebih berat daripada kelihatannya:') +
        ul(b('Ada kata “lagi” atau “masih”.') + ' “Masih tidak bisa” berarti ada percobaan sebelumnya yang tidak kamu ketahui.',
          b('Gambarnya lebih dari satu') + ', dengan jam yang berbeda-beda di pojok layar.',
          b('Pelapor sudah menyebut usahanya sendiri') + ', misalnya pindah jaringan atau mematikan HP.',
          b('Fiturnya menyentuh uang, jadwal, atau bukti kerja.') + ' Kegagalan di sana meninggalkan utang yang harus dibereskan meski bug-nya sudah hilang.') +
        p('Satu saja dari tanda itu cukup untuk membuatmu bertanya “sejak kapan?” sebelum mencoba apa pun di HP sendiri.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Urutan yang masuk akal', 'Waktunya perkiraan. Yang dijaga adalah urutannya.',
          { at: 'Menit 0', title: 'Akui dulu', text: 'Katakan laporannya kamu terima dan kamu cari.', mood: 'up' },
          { at: 'Menit 2', title: 'Tanya akibatnya', text: 'Apa yang belum tercatat? Sejak tanggal berapa?' },
          { at: 'Menit 4', title: 'Amankan kerjanya', text: 'Beri jalan sementara, misalnya catat manual ke admin.', tag: 'Paling mendesak' },
          { at: 'Menit 6', title: 'Periksa sisi server', text: 'Lihat apakah permintaannya sempat sampai.' },
          { at: 'Menit 9', title: 'Janji kabar', text: 'Sebut kapan kamu kembali memberi berita.', mood: 'up' }) +
        p('Menit keempat sering dilompati karena terasa bukan urusan programmer. Padahal jalan sementara membeli waktu untuk semua orang. Pengemudi bisa pulang tanpa cemas, dan kamu bisa menyelidiki dengan kepala dingin.',
          'Pada menit keenam, jangan mencari jawaban lengkap. Kamu hanya ingin tahu satu hal: apakah ketukan tombol dari akun itu pernah tiba di server? Kalau pernah dan ditolak, alasan penolakannya mungkin sudah tercatat. Kalau tidak pernah tiba, pencarianmu pindah ke HP atau jaringannya.') },
      { id: 'jebakan', title: 'Tiga hal yang sebaiknya kamu tahan', body:
        p('Pertama, tahan keinginan menanyakan mengapa ia baru melapor sekarang. Jawabannya mungkin menarik, tetapi pertanyaannya terdengar seperti teguran. Kalau kamu perlu tahu kapan gejalanya mulai, tanyakan tanggalnya saja.',
          'Kedua, tahan dorongan untuk langsung membuka kode. Selama dua jam berikutnya kamu bisa tenggelam di sana, sementara pengemudi itu berangkat lagi besok pagi tanpa tahu harus mencatat antaran di mana. Jalan sementara selesai dulu, baru kodenya.',
          'Ketiga, tahan janji yang belum bisa kamu pegang. “Malam ini pasti beres” terasa menenangkan ketika diketik, lalu menjadi laporan kedua ketika meleset. Orang yang sudah menunggu tiga hari lebih membutuhkan kabar yang bisa dipercaya daripada kabar yang menyenangkan.') },
      { id: 'pesan', title: 'Pesan yang bisa langsung kamu kirim', body:
        pre('Maaf, Pak, tiga hari itu lama. Saya tangani malam ini.\n\nSupaya antaran Bapak tetap terhitung, tolong kirim daftar\nnomor paket tiga hari ini ke admin. Saya sudah kabari admin.\n\nSaya perlu satu gambar lagi: halaman yang sama, layar penuh,\njangan dipotong. Aplikasinya jangan dihapus dulu, ya.\n\nBesok jam 9 saya kabari lagi, sudah ketemu atau belum.') +
        p('Janji di kalimat terakhir sengaja menyebut “sudah ketemu atau belum”. Kamu tidak bisa menjamin bug-nya selesai besok, tetapi kamu bisa menjamin kabarnya. Tepati walaupun isinya hanya “belum, yang sudah saya singkirkan adalah ini”.',
          'Tidak semua laporan pantas mendapat perlakuan seperti ini. Warna ikon yang aneh selama tiga hari boleh masuk antrean biasa. Ukurannya ada pada akibat yang terus bertambah selama kamu menunggu. Kalau setiap hari ada catatan kerja yang hilang, lamanya kejadian adalah bagian dari masalah, dan pantas ditanyakan sejak pesan pertama.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w14-03-satu-percobaan-satu-keadaan',
    title: 'Satu Percobaan Hanya Menjelaskan Satu Keadaan',
    excerpt: 'Percobaan yang berhasil membuktikan lebih sedikit daripada rasanya. Pahami batas buktinya supaya kamu tahu apa yang masih harus dicari dan kapan boleh berhenti.',
    tags: ['Debugging', 'Pengujian'],
    lead: 'Kalau kamu melihat satu angsa putih, kamu tahu ada angsa putih. Kamu belum tahu apa-apa tentang warna angsa di danau sebelah. Percobaan di HP sendiri bekerja dengan aturan yang sama.',
    sections: [
      { id: 'arti', title: 'Apa yang benar-benar terbukti', body:
        p('Katakanlah sebuah perpustakaan kota punya aplikasi peminjaman. Seorang anggota melapor bahwa tombol Perpanjang tidak berfungsi. Kamu mencobanya, dan masa pinjam bertambah tujuh hari.',
          'Apa yang kini kamu ketahui? Tombol itu bisa berfungsi pada versi yang kamu pasang, dengan akunmu, untuk buku yang kamu pinjam, pada saat itu. Kalimatnya panjang dan agak menjengkelkan, tetapi setiap potongannya adalah syarat yang ikut diuji tanpa kamu sadari.',
          'Pikiran kita suka membuang syarat-syarat itu dan menyimpan versi pendeknya: “Tombolnya berfungsi.” Versi pendek terdengar seperti pernyataan tentang tombol. Padahal kamu baru punya pernyataan tentang ' + b('satu pertemuan') + ' antara tombol, akun, buku, dan waktu.') },
      { id: 'timpang', title: 'Mengapa gagal dan berhasil tidak setara', body:
        p('Ada ketimpangan yang berguna di sini. Satu kegagalan yang nyata sudah cukup untuk menumbangkan klaim “tombol ini selalu berfungsi”. Sebaliknya, seratus keberhasilan pun belum cukup untuk membuktikannya, sebab keadaan yang gagal mungkin belum pernah masuk hitungan.',
          'Jadi, ketika laporan gagal bertemu percobaan yang berhasil, bobot keduanya berbeda. Laporan itu menunjukkan bahwa ada keadaan yang bermasalah. Percobaanmu menunjukkan bahwa keadaan itu tidak mencakup semuanya. Gabungannya justru informatif: masalahnya ' + b('bersyarat') + ', dan pekerjaanmu adalah menemukan syaratnya.') +
        table(['Yang kamu amati', 'Yang boleh disimpulkan', 'Yang belum boleh'],
          ['Berhasil di HP-mu', 'Ada keadaan yang aman', 'Semua keadaan aman'],
          ['Gagal di HP anggota', 'Ada keadaan yang rusak', 'Semua keadaan rusak'],
          ['Keduanya terjadi', 'Kerusakannya bersyarat', 'Salah satu pihak keliru']) },
      { id: 'dapur', title: 'Prinsip yang sama di dapur', body:
        p('Resep kue tetanggamu selalu mengembang di rumahnya. Di rumahmu bantat. Resepnya sama persis, kamu menimbang dengan teliti, dan ia bersumpah tidak ada bahan rahasia.',
          'Tidak ada yang berbohong. Resep hanya menulis hal yang terpikir untuk ditulis. Ia tidak menyebut bahwa oven tetanggamu lebih panas daripada angka di tombolnya, atau bahwa telurnya selalu suhu ruang. Bagi tetanggamu itu kebiasaan sehari-hari, jadi tidak terasa sebagai syarat.',
          'Kode juga seperti itu. Asumsi yang paling sering menjebak adalah yang selalu terpenuhi di mejamu. Akunmu selalu punya nomor telepon, bukumu tidak pernah dipesan orang lain, dan masa keanggotaanmu tidak pernah habis. Karena selalu ada, kamu tidak melihatnya sebagai syarat sampai seseorang datang tanpa syarat itu.') },
      { id: 'pakai', title: 'Mengubah prinsip menjadi pertanyaan', body:
        p('Prinsip ini berguna kalau membuatmu bertindak. Setelah percobaanmu berhasil, sebutkan syarat-syaratnya dengan lantang, lalu tanyakan mana yang mungkin berbeda di pihak anggota.') +
        anatomy('Bongkar kalimat “tadi berhasil”', 'Setiap potongan adalah pertanyaan untuk pelapor.',
          ['Akunku', 'Apakah keanggotaannya masih aktif?'],
          ['berhasil memperpanjang buku ini', 'Apakah bukunya sedang dipesan orang lain?'],
          ['di versi terbaru', 'Versi berapa yang terpasang di HP-nya?'],
          ['untuk pertama kali', 'Sudah berapa kali buku itu diperpanjang?']) +
        p('Dari empat pertanyaan itu, tiga bisa kamu jawab dari data di server tanpa mengganggu siapa pun. Misalnya kamu menemukan bahwa bukunya sudah dua kali diperpanjang, dan aturan perpustakaan membatasi dua kali. Tombolnya ternyata menolak dengan benar, hanya saja penolakannya tidak ditampilkan. Bug-nya nyata, tetapi letaknya lain dari dugaan awal.') },
      { id: 'cukup', title: 'Berapa percobaan sampai cukup?', body:
        p('Tidak ada angka ajaibnya. Ukuran yang lebih berguna adalah harga kalau kamu keliru. Tombol Perpanjang yang gagal membuat orang terkena denda kecil dan sedikit kesal. Tombol yang menghapus riwayat pinjaman tidak bisa dibatalkan, jadi pantas diuji dengan keadaan yang lebih beragam.',
          'Coba pula bertanya, “Hasil apa yang akan mengubah pikiranku?” Kalau kamu yakin tombolnya aman dan percobaan berikutnya hampir pasti berhasil, percobaan itu tidak banyak gunanya. Pilih keadaan yang menurutmu paling mungkin merusaknya: buku yang sudah lewat jatuh tempo, akun dengan denda, atau dua ketukan cepat berturut-turut. Kalau tombolnya bertahan di sana, keyakinanmu punya dasar yang lebih kokoh.') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti membantu', body:
        p('Kalau ditarik terlalu jauh, prinsip ini melumpuhkan. Tidak ada tim yang bisa mencoba semua gabungan perangkat, akun, dan data. Kamu tetap harus merilis sesuatu dengan bukti yang tidak lengkap.',
          'Jalan tengahnya adalah memilih percobaan yang saling jauh. Lima percobaan dengan akun yang hampir sama memberi sedikit pengetahuan baru. Tiga percobaan dengan akun baru, akun lama yang penuh riwayat, dan akun yang masa aktifnya habis memberi jauh lebih banyak, karena masing-masing menguji syarat yang berbeda.',
          'Ada juga bug yang tidak bersyarat sama sekali. Kalau kodenya jelas keliru dan akan gagal bagi semua orang, kamu tidak perlu berfilsafat soal keadaan. Perbaiki.',
          'Untuk selebihnya, biasakan menyimpan versi panjang dari hasil percobaanmu. Tulis “berhasil dengan akun X, versi Y, buku yang belum pernah diperpanjang”. Kalimat itu lebih kikuk daripada “aman”, dan justru karena itulah orang berikutnya tahu apa yang belum dicoba.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w14-04-berarti-pengguna-yang-salah',
    title: 'Mitos: Sudah Kucoba, Berarti Pengguna yang Salah',
    excerpt: 'Menyalahkan pengguna setelah satu percobaan sukses terasa logis dan cepat. Lihat apa yang ditutupinya, berapa biayanya, dan kapan dugaan itu memang tepat.',
    tags: ['Debugging', 'Pola Pikir'],
    lead: '“Paling salah pencet.” Kalimat itu sering muncul sambil bercanda, tepat setelah percobaan di meja berhasil. Beberapa detik kemudian tiketnya ditutup.',
    sections: [
      { id: 'masuk-akal', title: 'Mengapa terasa begitu masuk akal', body:
        p('Mitos ini punya bahan baku yang meyakinkan. Kamu mengenal kodenya. Kamu sudah mencoba dan melihat hasilnya dengan mata sendiri. Pelapor hanya punya cerita, sering kali kabur: “tadi saya klik terus tidak bisa”.',
          'Pengalaman juga ikut membujuk. Pasti pernah ada pengguna yang salah memasukkan kata sandi lalu melapor aplikasinya rusak. Kejadian seperti itu mudah diingat karena lucu dan melegakan. Kamu tidak perlu memperbaiki apa pun.',
          'Ditambah lagi, menerima laporan berarti mengakui ada yang luput dari pekerjaanmu. Menyalahkan pengguna menutup rasa tidak enak itu dengan cepat. Jadi keyakinan ini bertahan karena nyaman, walaupun buktinya tipis.') },
      { id: 'lubang', title: 'Lubang di dalam logikanya', body:
        p('Ambil contoh aplikasi simpan pinjam koperasi. Seorang anggota melapor bahwa setoran 1.250.000 ditolak. Kamu mencoba menyetor 50.000 dan berhasil, lalu menyimpulkan ia salah mengetik.',
          'Lihat apa yang kamu ganti tanpa sadar. Kamu memakai nominal kecil karena lebih cepat diketik. Kamu mengetik angka polos tanpa titik, sedangkan anggota itu menulis titik ribuan seperti kebiasaan sehari-hari. Percobaanmu melewati jalan yang berbeda, dan kebetulan jalan itu mulus.') +
        vs('Dua orang di formulir yang sama', 'Kamu', 'Anggota',
          ['50000', '1.250.000'],
          ['Wi-Fi kantor', 'Sinyal di pasar'],
          ['Akun uji baru', 'Akun sejak lama'],
          ['Tahu format yang aman', 'Menulis seperti biasa']) +
        p('Mungkin saja kamu bersikeras bahwa menulis titik termasuk “salah ketik”. Coba tanyakan lain: kalau menulis uang dengan cara yang wajar membuat aplikasi menolak tanpa penjelasan, siapa yang lebih mudah diperbaiki, ribuan kebiasaan orang atau satu kolom isian?') },
      { id: 'biaya', title: 'Tagihan yang datang belakangan', body:
        receipt('Harga satu tiket yang ditutup cepat', 'Tidak satu pun tercatat di laporan kerja, karena itu mudah dianggap tidak ada.', 'jauh di atas 15 menit',
          ['Anggota lain kena bug sama', 'laporan baru'],
          ['Petugas loket mencatat manual', 'tiap hari'],
          ['Penyebab dicari dari nol lagi', 'saat sudah ramai'],
          ['Pelapor berhenti melapor', 'tidak terlihat']) +
        p('Baris terakhir paling mahal. Orang yang pernah disalahkan jarang melapor untuk kedua kalinya. Ia akan mencari jalan memutar atau berhenti memakai aplikasi. Grafik laporan turun, dan dari mejamu itu tampak seperti kabar baik.',
          'Rekanmu juga belajar dari caramu menutup tiket. Kalau petugas layanan sering mendengar “itu salah pengguna”, mereka mulai menyaring laporan sebelum sampai kepadamu. Kamu kehilangan mata yang paling dekat dengan lapangan.') },
      { id: 'pengganti', title: 'Keyakinan pengganti yang lebih berguna', body:
        p('Coba pegang kalimat ini: ' + b('percobaanku berhasil, berarti penyebabnya ada pada sesuatu yang tidak ikut kucoba.') + ' Kalimat itu tidak menuduh siapa pun, tidak juga menuduh kodemu. Ia hanya menunjuk tempat mencari.',
          'Dari sana, langkahnya konkret:') +
        ol('Minta pelapor menuliskan persis apa yang ia ketik, dari kolom pertama sampai tombol terakhir.',
          'Ulangi dengan isian yang sama persis, termasuk titik, spasi, dan huruf besarnya.',
          'Kalau tetap berhasil, cek catatan server untuk akun itu pada jam yang ia sebut.',
          'Baru setelah itu bandingkan perangkat dan versinya.') +
        p('Langkah kedua sering menyelesaikan perkara dalam hitungan menit. Kita cenderung mengulang ' + b('tujuan') + ' pelapor, misalnya “menyetor uang”, padahal yang perlu diulang adalah ketukannya.') },
      { id: 'kata', title: 'Kata yang dipakai di dalam tiket', body:
        p('Mitos ini hidup dari bahasa sehari-hari di dalam tim. Alasan penutupan seperti “kesalahan pengguna” tampak netral, padahal ia menutup pertanyaan sebelum dijawab. Orang yang membacanya enam bulan kemudian tidak bisa tahu apa yang diperiksa.',
          'Coba ganti dengan catatan yang memuat kejadian. “Anggota menulis titik ribuan, kolom hanya menerima angka polos” jauh lebih berguna. Dari kalimat itu orang lain bisa menilai sendiri apakah kolomnya perlu diperbaiki. Kalau penyebabnya memang belum ditemukan, tulis “belum bisa ditiru” beserta apa saja yang sudah dicoba.',
          'Bedanya kecil di layar, tetapi besar bagi orang yang kelak menerima laporan serupa.') },
      { id: 'kadang-benar', title: 'Saat penggunanya memang keliru', body:
        p('Tentu ada laporan yang berakhir di situ. Orang masuk memakai akun anaknya, menekan tombol di aplikasi lain yang ikonnya mirip, atau menyetor ke rekening yang sudah ditutup. Kamu tidak perlu berpura-pura setiap laporan adalah bug.',
          'Bedanya terletak pada urutan. “Pengguna keliru” layak menjadi kesimpulan setelah kamu tahu persis kekeliruannya apa. Kalau kamu belum bisa menyebutkannya dalam satu kalimat, itu masih tebakan.',
          'Ketika kekeliruannya sudah jelas, tanyakan satu hal lagi: apakah orang lain mudah keliru dengan cara yang sama? Kalau ya, mungkin label tombolnya kabur atau pesan errornya tidak membantu. Kekeliruan yang berulang di layar yang sama lebih murah diperbaiki di layar daripada dijelaskan satu per satu lewat obrolan.',
          'Tutup tiketnya dengan menuliskan apa yang terjadi dan apa yang kamu ubah. Kalau tidak ada yang diubah, tulis alasannya. Pembaca berikutnya akan tahu bahwa laporan itu benar-benar pernah diperiksa.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w14-05-baca-tangkapan-layar-sampai-pinggir',
    title: 'Membaca Tangkapan Layar Sampai ke Pinggirnya',
    excerpt: 'Mata langsung lari ke kotak merah, padahal petunjuk sering ada di pojok. Metode lima putaran untuk membaca gambar laporan, lengkap dengan satu contoh utuh.',
    tags: ['Laporan Bug', 'Debugging'],
    lead: 'Pesan error dibuat supaya dilihat, jadi ia selalu menang berebut perhatian. Sisa gambarnya diam saja, padahal di sanalah keadaan HP pelapor terekam tanpa ia sadari.',
    sections: [
      { id: 'contoh', title: 'Gambar yang akan kita baca', body:
        p('Seorang calon penumpang mengirim tangkapan layar dari aplikasi tiket kereta. Ia hanya menulis, “Kok tidak bisa bayar?” Di tengah gambar ada tulisan “Waktu pembayaran habis”.',
          'Kalau kamu berhenti di situ, kesimpulannya cepat: ia terlambat membayar. Balas saja supaya memesan ulang. Tahan dulu. Gambar itu belum selesai dibaca, dan membacanya dengan tertib hanya memakan sekitar dua menit.') },
      { id: 'putaran', title: 'Lima putaran, dari pinggir ke tengah', body:
        p('Mulai dari pinggir supaya matamu tidak keburu terkunci pada pesan error. Setiap putaran punya satu pertanyaan.') +
        ol(b('Baris paling atas.') + ' Jam berapa, dan ditulis seperti apa? Ada sinyal, Wi-Fi, ikon hemat baterai, mode pesawat, atau VPN?',
          b('Rupa tulisan.') + ' Apakah hurufnya lebih besar daripada di HP-mu? Bahasanya apa? Ada teks yang terpotong atau menumpuk?',
          b('Data di halaman.') + ' Tanggal, nominal, nama, status. Cocokkan satu sama lain, lalu cocokkan dengan jam di atas.',
          b('Bagian yang hilang.') + ' Tombol apa yang biasanya ada tetapi tidak tampak? Apakah gambarnya dipotong?',
          b('Pesan errornya.') + ' Baru sekarang baca kata demi kata, dan cari kalimat itu di kode.') +
        p('Menaruh pesan error di urutan terakhir terasa terbalik. Alasannya sederhana: begitu punya dugaan, orang cenderung hanya melihat hal yang mendukung dugaannya. Kumpulkan dulu, simpulkan kemudian.') },
      { id: 'hasil', title: 'Hasil bacaan pada gambar tiket', body:
        table(['Bagian', 'Yang terlihat', 'Yang dicatat'],
          ['Pojok atas', '14.32, satu garis sinyal', 'Sinyal lemah'],
          ['Pojok atas', 'Ikon hemat baterai', 'Mode hemat menyala'],
          ['Tulisan', 'Ukuran biasa, Indonesia', 'Sama dengan HP-ku'],
          ['Data', 'Batas bayar 15.05', 'Belum lewat!'],
          ['Yang hilang', 'Hitung mundur tidak ada', 'Cek kodenya'],
          ['Pesan', '“Waktu pembayaran habis”', 'Bertentangan dengan data']) +
        p('Baris keempat membalik kesimpulan awal. Pada pukul 14.32, batas 15.05 belum lewat. Penumpang itu tidak terlambat, dan menyuruhnya memesan ulang bisa membuatnya kehilangan kursi.',
          'Sekarang kamu punya pertanyaan yang jauh lebih tajam: mengapa aplikasi menganggap waktu habis, padahal menurut layarnya sendiri belum? Mungkin jam HP berbeda dari jam server. Mungkin permintaan yang gagal karena sinyal lemah ikut diberi pesan yang sama. Keduanya bisa diperiksa, dan keduanya tidak terpikir kalau kamu hanya membaca tulisan di tengah.') },
      { id: 'tulis', title: 'Pindahkan ke tiket sebagai teks', body:
        p('Gambar tidak bisa dicari. Tiga bulan lagi, orang yang menemukan bug serupa akan mengetik kata kunci, dan tangkapan layar tidak akan muncul. Salin hasil bacaanmu dalam bentuk pendek:') +
        pre('Pesan     : [teks persis di layar]\nJam layar : [jam, format 12/24]\nIkon      : [sinyal, baterai, VPN]\nTulisan   : [bahasa, ukuran huruf]\nData      : [tanggal, nominal, status]\nJanggal   : [yang saling bertentangan]\nBeda dari HP-ku: [satu atau dua hal]') +
        p('Baris “Janggal” adalah inti templat ini. Kalau kosong, tidak apa-apa. Mengosongkannya setelah memeriksa berbeda dengan tidak pernah memeriksa.',
          'Hati-hati dengan isi yang pribadi. Nama lengkap, nomor identitas, kode pemesanan, dan nomor kartu tidak perlu ikut disalin ke tiket yang dibaca banyak orang. Tutup bagian itu sebelum gambarnya diunggah.') },
      { id: 'banding', title: 'Bandingkan dengan layarmu sendiri', body:
        p('Bacaanmu menjadi lebih tajam kalau ada pembandingnya. Buka halaman yang sama di HP-mu, ambil tangkapan layar, lalu letakkan kedua gambar berdampingan. Mata manusia jauh lebih pandai menemukan perbedaan daripada mengingat seperti apa seharusnya sebuah layar.',
          'Pada kasus tiket kereta, gambar milikmu memperlihatkan hitung mundur di atas tombol Bayar. Di gambar penumpang, tempat itu kosong. Tanpa pembanding, ruang kosong tersebut mudah dianggap bagian dari desain.',
          'Gunakan data yang setara. Membandingkan halaman pesanan yang masih berlaku dengan pesanan yang sudah dibatalkan hanya menghasilkan perbedaan yang tidak ada hubungannya dengan bug.') },
      { id: 'batas', title: 'Kalau gambarnya tidak cukup', body:
        p('Tangkapan layar punya batas. Ia membeku pada satu detik, jadi langkah sebelum error tidak terlihat. Banyak orang juga memotong pinggirnya supaya rapi, atau mengirim foto layar dari HP lain yang buram.',
          'Minta ulang dengan alasan, misalnya: “Boleh kirim gambar satu layar penuh, termasuk baris jam di atas? Bagian itu membantu saya.” Untuk masalah yang melibatkan urutan, minta rekaman layar pendek. Ingatkan pelapor agar tidak merekam saat mengetik PIN atau kata sandi.') +
        checks('Sebelum menutup gambarnya',
          'Aku sudah melihat jam dan ikon di baris atas',
          'Aku membandingkan ukuran huruf dan bahasa dengan HP-ku',
          'Aku mencocokkan data di halaman satu sama lain',
          'Aku mencari hal yang seharusnya ada tetapi hilang',
          'Pesan error kusalin persis, tanpa diringkas',
          'Data pribadi sudah ditutup sebelum masuk tiket') +
        p('Latih pada tiga laporan lama. Ambil gambarnya, lakukan lima putaran, lalu bandingkan dengan penyebab yang akhirnya ditemukan. Kamu akan segera tahu bagian mana yang selama ini paling sering terlewat oleh matamu.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w14-06-laporan-yang-sulit-dipercaya',
    title: 'Laporan yang Dulu Tidak Kamu Percaya',
    excerpt: 'Ingat satu laporan bug yang rasanya mustahil. Lima pertanyaan ini membantumu melihat apa yang membuatmu ragu, dan apa yang seharusnya bisa meyakinkanmu lebih awal.',
    tags: ['Pola Pikir', 'Laporan Bug'],
    lead: 'Hampir setiap orang yang membuat perangkat lunak punya satu laporan seperti ini: awalnya terdengar mengada-ada, ternyata benar sampai ke detailnya. Ambil punyamu dan duduklah sebentar dengannya.',
    sections: [
      { id: 'pilih', title: 'Pilih satu laporan yang nyata', body:
        p('Carilah yang spesifik. “Nilai ulangan anak saya berubah sendiri tiap malam,” misalnya, untuk aplikasi rapor sekolah. Atau “aplikasinya hanya rusak kalau saya di rumah ibu”. Laporan yang membuatmu mengangkat alis.',
          'Kalau tidak ingat, buka tiket lama dan cari yang dibuka kembali setelah ditutup. Di situ biasanya ada jejak keraguan. Sediakan lima belas menit dan jawab secara tertulis, karena ingatan yang hanya diputar di kepala cenderung merapikan diri.',
          'Tidak ada yang perlu dipermalukan di sini. Keraguan adalah alat kerja yang sah. Kamu hanya ingin tahu apakah selama ini kamu mengarahkannya ke tempat yang tepat.') },
      { id: 'pertanyaan', title: 'Lima pertanyaan untuk dijawab tertulis', body:
        ol(b('Kalimat mana yang membuatmu ragu?') + ' Kutip persis. Kadang yang janggal hanya satu kata, seperti “selalu” atau “sendiri”.',
          b('Apa isi keraguanmu?') + ' Kejadiannya kamu anggap mustahil, atau orangnya kamu anggap keliru?',
          b('Berapa lama sampai kamu memeriksanya dengan sungguh-sungguh?') + ' Hitung sejak laporan masuk, termasuk hari-hari ketika tiketnya diam.',
          b('Bukti apa yang akhirnya mengubah pikiranmu?') + ' Rekaman layar, laporan kedua, catatan server, atau kamu melihat sendiri?',
          b('Apakah bukti itu sudah tersedia sejak hari pertama?') + ' Ini pertanyaan yang paling tidak nyaman dan paling banyak mengajar.') },
      { id: 'arti', title: 'Apa kata jawabanmu', body:
        p('Kalau di pertanyaan kedua kamu meragukan ' + b('kejadiannya') + ', mungkin model di kepalamu tentang sistem itu kurang lengkap. Nilai yang “berubah sendiri tiap malam” terdengar mustahil sampai kamu ingat ada sinkronisasi terjadwal yang menimpa data. Obatnya adalah mengenal lagi bagian sistem yang jarang kamu buka.',
          'Kalau yang kamu ragukan adalah ' + b('orangnya') + ', perhatikan siapa. Apakah kamu lebih cepat percaya kepada sesama programmer daripada kepada guru atau wali murid? Orang yang tidak memakai istilah teknis sering menggambarkan gejala dengan sangat tepat, hanya bahasanya yang berbeda.') +
        quad('Dua sumbu keraguan', 'Letakkan laporanmu di salah satu kotak. Kotak yang ditandai paling sering disesali.',
          ['Cerita kabur', 'Cerita rinci'], ['Mustahil', 'Masuk akal'],
          [['Tanya dulu', 'Minta satu contoh'], ['Berhenti sejenak', 'Rinci tetapi mustahil: periksa'], ['Bantu cerita', 'Pandu langkahnya'], ['Kerjakan', 'Tidak ada alasan menunda']], 1) +
        p('Laporan yang rinci sekaligus terasa mustahil layak didahulukan. Orang jarang mengarang detail seperti “hanya di rumah ibu”. Detail itu mungkin berarti jaringan lain, HP lain, atau jam yang lain.') },
      { id: 'pemicu', title: 'Yang seharusnya meyakinkanmu lebih awal', body:
        p('Lihat kembali jawaban keempat dan kelima. Bila bukti yang mengubah pikiranmu sudah ada sejak awal, misalnya tersimpan di catatan server, berarti kamu tidak kekurangan informasi. Kamu kekurangan alasan untuk membukanya. Kebiasaan yang cocok adalah memeriksa catatan ' + b('sebelum') + ' menilai masuk akal atau tidaknya cerita.',
          'Bila buktinya baru datang setelah ada pelapor kedua, tanyakan apakah pelapor pertama pernah kamu beri cara untuk membuktikannya. Banyak orang akan dengan senang hati merekam layar kalau diminta. Mereka hanya tidak tahu bahwa rekaman berguna.',
          'Bila kamu baru percaya setelah melihat sendiri, itu manusiawi, tetapi mahal. Tidak semua pengguna bisa kamu datangi. Cobalah menetapkan syarat yang lebih ringan, misalnya: dua gambar dari hari berbeda dengan gejala sama sudah cukup untuk mulai menyelidiki.') },
      { id: 'sekarang', title: 'Uji pada laporan yang masih terbuka', body:
        p('Ingatan tentang laporan lama berguna, tetapi hasilnya sudah kamu ketahui. Supaya latihan ini adil, terapkan juga pada satu laporan yang belum selesai dan yang diam-diam kamu ragukan.',
          'Tulis tingkat keyakinanmu sekarang, dari “hampir pasti keliru” sampai “hampir pasti benar”, lalu tulis satu bukti yang akan mengubahnya. Misalnya: “Kalau catatan server menunjukkan nilai itu berubah pukul dua pagi, aku percaya.” Setelah itu carilah buktinya.',
          'Yang menarik adalah apakah kamu sanggup menyebut buktinya. Kalau tidak ada satu pun yang akan membuatmu percaya, kamu sudah memutuskan sebelum memeriksa, dan laporan itu tidak pernah mendapat kesempatan.') },
      { id: 'langkah', title: 'Satu langkah setelah ini', body:
        p('Tulis satu aturan kecil untuk dirimu sendiri, berdasarkan laporan tadi. Bentuknya “kalau… maka…”. Contohnya:') +
        ul('Kalau sebuah laporan terdengar mustahil, aku membuka catatan server untuk akun itu sebelum membalas.',
          'Kalau aku ingin menulis “tidak mungkin”, aku menggantinya dengan “dalam keadaan apa ini mungkin?”.',
          'Kalau pelapornya menyebut tempat atau waktu yang spesifik, aku memperlakukannya sebagai petunjuk pertama.') +
        p('Pilih satu saja dan tempel di tempat kamu biasa membuka tiket. Setelah lima laporan, lihat apakah aturannya pernah terpakai.',
          'Satu hal lagi, kalau masih memungkinkan. Pelapor yang dulu kamu ragukan mungkin tidak pernah tahu bahwa ia benar. Kirim kabar singkat: “Laporan Ibu waktu itu tepat, penyebabnya sudah kami temukan.” Butuh semenit, dan ia punya alasan untuk melapor lagi ketika menemukan keanehan berikutnya.') },
    ],
  },
];
