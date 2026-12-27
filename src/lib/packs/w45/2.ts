import { p, ul, ol, b, quote, table, vs, checks, story, chat, stack, quad, dots, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w45-07-komentar-tumbuh-di-perjalanan',
    title: 'Komentar yang Tumbuh Sepanjang Perjalanan',
    excerpt: '“Ini kurang tepat” bisa berubah menjadi “kamu kurang mampu” tanpa ada yang menulisnya. Cara menangkap perubahan itu sebelum menjadi cerita yang utuh.',
    tags: ['Code review', 'Komunikasi'],
    lead: 'Ada kalimat yang kamu bawa dari rumah dan sudah berganti isi ketika kamu sampai di kantor. Tidak ada orang lain yang menyentuhnya di jalan.',
    sections: [
      { id: 'halte', title: 'Tiga halte, tiga kalimat', body:
        p('Pagi tadi kamu membaca satu komentar di kode pemesanan katering: “Ini kurang tepat.” Lalu kamu berangkat. Di bus tidak ada yang bisa dikerjakan selain memikirkannya, dan pikiran punya cara sendiri untuk mengisi waktu.') +
        story('Kalimat yang berganti isi', 'Contoh perubahan selama satu perjalanan. Sumbernya hanya satu, yaitu kalimat di halte pertama.',
          { at: 'Halte 1', title: '“Ini kurang tepat”', text: 'Masih sama dengan yang tertulis.' },
          { at: 'Halte 3', title: '“Kamu kurang teliti”', text: 'Bendanya hilang, orangnya masuk.', tag: 'berganti sasaran', mood: 'down' },
          { at: 'Turun', title: '“Kamu kurang mampu”', text: 'Satu kejadian menjadi sifat yang menetap.', tag: 'berganti ukuran', mood: 'down' },
          { at: 'Di meja', title: '“Semua orang tahu”', text: 'Satu penulis berubah menjadi satu tim.', tag: 'berganti jumlah', mood: 'down' }) +
        p('Tidak ada yang menulis kalimat kedua sampai keempat. Meski begitu kamu bisa mendengarnya dengan jelas, lengkap dengan nada suara rekanmu.') },
      { id: 'geser', title: 'Tiga pergeseran yang perlu dikenali', body:
        p('Perubahannya terasa mulus karena setiap langkah hanya sedikit lebih jauh dari sebelumnya. Kalau dipisah, ada tiga gerakan berbeda.') +
        ul(b('Dari benda ke orang.') + ' “Ini” menunjuk hitungan porsi. “Kamu” menunjuk seluruh dirimu. Hitungan porsi bisa diperbaiki sebelum makan siang.',
          b('Dari satu kejadian ke sifat.') + ' “Kurang tepat” berlaku untuk satu fungsi, hari ini. “Kurang mampu” berlaku untuk semua fungsi, selamanya.',
          b('Dari satu orang ke semua orang.') + ' Satu rekan menulis satu komentar. Kepalamu memanggil seluruh tim untuk ikut setuju.') +
        p('Kalau kamu bisa menyebut gerakan mana yang sedang terjadi, kekuatannya berkurang. “Oh, ini yang dari benda ke orang” adalah kalimat yang membuatmu kembali menjadi pengamat, dan pengamat tidak harus percaya pada semua yang ia lihat.') },
      { id: 'bahan', title: 'Dari mana bahan tambahannya', body:
        p('Pikiran jarang mengarang dari nol. Ia mengambil bahan yang sudah tersedia: kesalahanmu bulan lalu, rapat yang kemarin terasa dingin, atau ketakutan lama bahwa suatu hari orang akan tahu kamu tidak sebagus yang mereka kira.',
          'Komentar tiga kata menyediakan banyak ruang kosong, dan bahan-bahan itu mengisinya. Karena itu komentar yang sama bisa lewat begitu saja di hari yang baik. Isinya tetap, sedangkan isi gudangmu berubah-ubah.',
          'Ada petunjuk berguna di sini. Kalau sebuah kalimat pendek tumbuh dengan sangat cepat, yang patut diperiksa selain kodenya adalah keadaanmu. Kurang tidur, belum makan, atau baru saja menerima kabar buruk lain membuat halte ketiga datang lebih awal.') },
      { id: 'lengkap', title: 'Cerita yang lengkap, kecuali satu hal', body:
        p('Menjelang pukul sepuluh, kamu mungkin sudah tahu mengapa rekanmu menulis begitu. Ia tidak suka fiturmu. Ia masih ingat kesalahanmu. Alurnya rapi, tokohnya lengkap.',
          'Coba ajukan satu pertanyaan sederhana kepada cerita itu: bagian mana dari hitungan porsi yang kurang tepat? Ia tidak bisa menjawab. Cerita sepanjang itu tidak memuat satu pun keterangan yang bisa membantumu memperbaiki kode.',
          'Itulah penanda paling andal bahwa kamu sudah terlalu jauh dari sumbernya. Pemahaman yang bertambah seharusnya membuatmu lebih siap bekerja. Kalau yang bertambah hanya beratnya, yang sedang kamu kembangkan adalah dugaan.') },
      { id: 'pulang', title: 'Jalan kembali ke halte pertama', body:
        ol(b('Buka lagi komentar aslinya.') + ' Baca di layar, jangan dari ingatan. Ingatan sudah memakai versi terbaru.',
          b('Sebutkan selisihnya.') + ' “Yang tertulis tentang fungsi ini. Bagian tentang aku datang dari kepalaku.”',
          b('Buka fungsinya.') + ' Coba satu pesanan yang tidak biasa, misalnya 25 kotak dengan 3 menu berbeda. Kegiatan ini memberi pikiranmu bahan yang nyata.',
          b('Tanyakan kepada penulisnya.') + ' Satu pertanyaan tentang kasusnya. Kamu tidak perlu menceritakan seluruh perjalanan di bus.') +
        p('Urutan ini tidak menuntutmu berhenti merasa tersinggung. Rasa itu boleh ikut duduk di sebelahmu sementara kamu membuka berkas. Biasanya ia mengecil sendiri begitu masalahnya punya bentuk.') },
      { id: 'catat', title: 'Kalau kamu masih di dalam bus', body:
        p('Kadang laptopnya di tas dan perjalanannya masih empat puluh menit. Kamu belum bisa membuka fungsinya, dan pikiran terus bekerja. Beri ia tugas lain: tulis di catatan HP semua kasus pesanan yang mungkin terlewat. Pesanan untuk besok pagi, pesanan yang diubah setelah dibayar, pelanggan dengan pantangan makanan.',
          'Daftar itu memakai tenaga yang sama dengan mengarang cerita, dan hasilnya bisa dipakai begitu kamu duduk.') },
      { id: 'batas', title: 'Kalau dugaanmu ternyata benar', body:
        p('Kadang memang ada sesuatu di balik kalimat pendek. Rekanmu bisa saja kecewa, atau tim bisa saja sedang membicarakan kualitas pekerjaanmu. Memisahkan tulisan dari dugaan tidak menghapus kemungkinan itu. Ia hanya menaruhnya di antrean yang benar: dugaan perlu ditanyakan sebelum dijadikan dasar bertindak.',
          'Kalau kecurigaan yang sama muncul lagi dan lagi, bertanyalah langsung dengan ukuran yang wajar. “Belakangan komentarmu pendek-pendek. Ada yang mengganggu dari caraku mengerjakan ini?” Jawabannya mungkin tidak enak, tetapi setidaknya bisa ditindaklanjuti.',
          'Sebelum sampai ke sana, periksa dulu apakah kalimat yang mengganggumu benar-benar ada di layar. Kalau kamu harus mengingat-ingat di mana kamu membacanya, kemungkinan besar kamu mendapatkannya di antara dua halte.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w45-08-disapa-setelah-merasa-dihakimi',
    title: 'Ia Menyapamu Biasa Saja, Padahal Kamu Sedang Kesal',
    excerpt: 'Orang yang menurutmu menilai kemampuanmu kini bertanya soal mesin kopi. Momen canggung di pantri itu ternyata membawa informasi yang bisa kamu pakai.',
    tags: ['Komunikasi', 'Kerja tim'],
    lead: 'Sejak pagi kamu membawa satu kalimat darinya. Lalu kalian bertemu di depan dispenser, dan ia bertanya apakah galonnya sudah diganti.',
    sections: [
      { id: 'pantri', title: 'Dua orang, dua pagi yang berbeda', body:
        p('Kemarin rekanmu memberi komentar pendek pada kode laporan absensi sekolah yang kamu buat. Sejak bangun tidur, komentar itu sudah kamu ulang puluhan kali. Kamu yakin ia menganggapmu ceroboh.',
          'Sekarang ia berdiri satu meter darimu, memegang gelas kosong, dan bertanya hal paling biasa di dunia. Kamu menjawab pendek, lalu pergi dengan alasan ada rapat.') +
        chat('Di depan dispenser', 'Percakapan yang sama, dengan isi kepala yang sangat berbeda.',
          { who: 'Rekan', text: 'Pagi! Galonnya sudah diganti belum, ya?' },
          { who: 'Kamu', text: 'Sudah.', me: true },
          { who: 'Rekan', text: 'Oh, sip. Eh, habis ini kamu kosong?' },
          { who: 'Kamu', text: 'Ada rapat.', me: true }) +
        p('Perhatikan baris ketiga. Bisa jadi ia ingin menjelaskan komentarnya. Kamu menutup pintunya sebelum tahu apa yang ada di baliknya.') },
      { id: 'cocok', title: 'Ketidakcocokan itu petunjuk', body:
        p('Ada yang tidak pas dalam adegan ini. Menurut cerita di kepalamu, ia sedang menilai kemampuanmu. Orang yang baru saja menghakimi biasanya sedikit canggung, menghindar, atau setidaknya berhati-hati. Yang berdiri di depanmu tampak hanya haus.',
          'Ketika kenyataan tidak cocok dengan cerita, ada dua pilihan. Kamu bisa menambal ceritanya: “ia pura-pura ramah.” Atau kamu bisa mencurigai ceritanya: “mungkin aku salah membaca.”',
          'Tambalan selalu tersedia, dan justru itu masalahnya. Cerita yang bisa menjelaskan sikap dingin maupun sikap hangat dengan kesimpulan yang sama sudah tidak bisa diuji oleh apa pun.') +
        table(['Yang kamu lihat', 'Tambalan', 'Bacaan paling sederhana'],
          ['Ia menyapa', '“Pura-pura baik”', 'Ia memang menyapa'],
          ['Ia tidak menyapa', '“Tuh, benar kan”', 'Ia tidak melihatmu'],
          ['Ia bertanya jadwalmu', '“Mau menegur”', 'Ia ingin bicara, isinya belum tahu']) },
      { id: 'tanda', title: 'Tanda kamu sedang membalas komentar lewat sikap', body:
        p('Kekesalan yang tidak diucapkan mencari jalan lain. Biasanya ia keluar lewat hal kecil yang bisa kamu sangkal:') +
        ul('Jawabanmu lebih pendek daripada biasanya, hanya kepada satu orang.',
          'Kamu memilih jalan memutar supaya tidak melewati mejanya.',
          'Kamu menunda memeriksa pekerjaannya dengan alasan sibuk.',
          'Kamu menceritakan komentar itu kepada orang ketiga sebelum bertanya kepada penulisnya.') +
        p('Bagi rekanmu, semua ini tampak tanpa sebab. Ia mulai menebak-nebak juga, dan sekarang ada dua orang yang menyimpan cerita tentang satu sama lain. Laporan absensinya sendiri masih belum disentuh siapa pun.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah pertemuan itu', body:
        p('Kamu tidak harus langsung ramah. Kamu hanya perlu mencegah jaraknya melebar.') +
        ol(b('Catat yang terjadi, tanpa tafsir.') + ' “Ia menyapa dan bertanya soal galon.” Letakkan di samping komentar aslinya. Dua fakta, dan keduanya tidak menyebut kemampuanmu.',
          b('Baca lagi barisnya.') + ' Cari satu hal konkret yang bisa ditanyakan, misalnya bagaimana siswa yang pindah kelas di tengah semester dihitung.',
          b('Datangi selagi suasananya biasa.') + ' “Tadi kamu tanya aku kosong atau tidak. Sekarang bisa sebentar? Aku mau tanya soal komentar di laporan absensi.”',
          b('Tunjukkan layarnya.') + ' Duduk menghadap benda yang sama lebih mudah daripada saling berhadapan.') +
        p('Sapaan rekanmu tadi sebenarnya memudahkan langkah ketiga. Percakapan sudah terbuka, dan kamu tinggal melanjutkannya dengan topik yang lebih penting daripada galon.') },
      { id: 'lanjut', title: 'Bagaimana percakapannya bisa berjalan', body:
        p('Sering kali jawabannya jauh lebih biasa daripada yang kamu siapkan. Rekanmu melihat layar dan berkata, “Oh, ini. Siswa yang pindah kelas terhitung absen dua kali, di kelas lama dan kelas baru. Kemarin aku mau jelaskan, tapi keburu dijemput.”',
          'Dalam satu kalimat kamu mendapat kasus yang gagal, alasan komentarnya pendek, dan sebab ia bertanya apakah kamu kosong. Tiga hal yang seharian tidak bisa dijawab oleh pikiranmu sendiri.',
          'Bisa juga jawabannya kurang enak: “Aku agak capek, soalnya kasus ini pernah lolos juga.” Terima bagian yang bisa dikerjakan dulu. Tanyakan kejadian sebelumnya, perbaiki kasusnya, lalu tambahkan ke daftar pemeriksaan supaya tidak terulang. Kabar yang jujur seperti ini tetap lebih ringan daripada menebaknya di setiap pertemuan.') },
      { id: 'jujur', title: 'Haruskah kamu mengaku sempat kesal?', body:
        p('Tidak wajib. Pertanyaan tentang kode sudah cukup menyelesaikan urusan kodenya. Namun kalau hubungan kalian cukup dekat, satu kalimat ringan bisa membantu: “Komentarnya pendek banget, aku sempat mikir macam-macam.” Kebanyakan orang tidak sadar tulisannya terbaca sekeras itu, dan mereka hanya bisa menyesuaikan kalau diberi tahu.',
          'Hindari versi yang meminta pertanggungjawaban, seperti “kamu bikin pagiku rusak.” Komentar itu miliknya, sedangkan perjalanan dari komentar menuju pagi yang rusak sebagian besar terjadi di pihakmu.') },
      { id: 'batas', title: 'Kalau sikapnya memang dingin', body:
        p('Keramahan di pantri tidak membuktikan semuanya baik, sama seperti komentar pendek tidak membuktikan semuanya buruk. Kalau orangnya benar-benar menghindar atau menyindir di depan orang lain, percayai apa yang kamu lihat, catat kejadiannya, dan bicarakan langsung.',
          'Untuk pagi yang biasa, sapaan bisa dibaca sebagai sapaan. Jawab soal galonnya, isi gelasmu, dan pakai lima detik keberanian yang tersisa untuk berkata, “Eh, soal komentarmu kemarin.”') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w45-09-jarak-tertulis-dan-terdengar',
    title: 'Jarak antara yang Tertulis dan yang Terdengar',
    excerpt: 'Antara kalimat di layar dan makna di kepala ada beberapa anak tangga yang kita naiki tanpa sadar. Mengenalinya membantu kamu turun kembali ke fakta.',
    tags: ['Komunikasi', 'Cara berpikir'],
    lead: 'Membaca terasa seperti menerima. Padahal setiap kali membaca, kamu juga menulis: menambah nada, alasan, dan kesimpulan di sela kata yang tersedia.',
    sections: [
      { id: 'dua', title: 'Dua kalimat yang menyamar jadi satu', body:
        p('“Tolong dicek lagi ya.” Itu yang tertulis di layar. Yang terdengar bisa bermacam-macam: “kamu tidak teliti”, “aku tidak percaya hasilmu”, atau sekadar “tolong dicek lagi ya”.',
          'Di kepala, keduanya datang hampir bersamaan sehingga terasa seperti satu kalimat. Kamu mengira sedang mengingat apa yang ia tulis, padahal yang kamu ingat adalah hasil olahanmu sendiri.',
          'Konsepnya sederhana: ' + b('makna dibuat oleh dua pihak') + '. Penulis menyediakan kata, pembaca menyediakan pengalaman, harapan, dan ketakutan. Semakin sedikit kata yang disediakan, semakin besar bagian pembaca dalam hasil akhirnya.') },
      { id: 'tangga', title: 'Anak tangga menuju kesimpulan', body:
        p('Perjalanan dari tulisan ke kesimpulan bisa digambarkan sebagai tumpukan. Yang paling bawah bisa dilihat siapa saja. Semakin ke atas, semakin banyak bahan milikmu sendiri. Gambaran seperti ini dikenal sebagai tangga penyimpulan, atau <i>ladder of inference</i>.') +
        stack('Dari kata sampai tindakan', 'Baca dari bawah. Setiap lapisan bertumpu pada lapisan di bawahnya, jadi satu tebakan yang goyah ikut menggoyahkan semuanya.',
          { name: 'Tindakan', does: 'Membalas ketus, atau diam seharian.', without: 'kesimpulan tidak berdampak apa-apa.' },
          { name: 'Kesimpulan', does: '“Ia tidak percaya kepadaku.”', without: 'kamu masih bisa bertanya.' },
          { name: 'Tafsir', does: '“Kata ‘lagi’ berarti hasilku diragukan.”', without: 'kata itu hanya kata.' },
          { name: 'Yang dipilih', does: 'Kata “lagi” menonjol, kata “tolong” terlewat.', without: 'seluruh kalimat terbaca utuh.' },
          { name: 'Yang tertulis', does: '“Tolong dicek lagi ya.”', without: 'tidak ada yang bisa dibahas.' }) +
        p('Lapisan kedua dari bawah sering luput. Sebelum menafsirkan, kamu sudah memilih kata mana yang diperhatikan. Orang yang sedang cemas memilih “lagi”. Orang yang sedang santai memilih “tolong”. Kalimatnya tidak berubah sedikit pun.') },
      { id: 'kenapa', title: 'Mengapa otak melakukannya', body:
        p('Mengisi bagian kosong adalah kemampuan yang berguna. Tanpanya kamu tidak akan mengerti pesan “otw” atau “udah di depan”. Kamu harus menebak siapa yang di depan, depan mana, dan apa yang diharapkan darimu. Biasanya tebakan itu tepat karena konteksnya kuat.',
          'Kemampuan yang sama menjadi masalah ketika konteksnya lemah dan taruhannya terasa besar. Tebakan tetap dibuat dengan kecepatan yang sama, dan tetap terasa sama pastinya. Otak tidak menempelkan label “ini hanya dugaan” pada hasil kerjanya. Kamulah yang harus menempelkannya.') },
      { id: 'alat', title: 'Alat paling murah: salin persis', body:
        p('Ketika sebuah pesan terasa berat, tulis ulang kalimatnya persis seperti aslinya, termasuk tanda bacanya. Kegiatan ini memaksamu turun ke lapisan paling bawah, karena tangan tidak bisa menyalin nada.') +
        quote('Yang kamu bawa seharian: “Kerjaanmu berantakan, sampai harus dicek ulang.”', 'Yang ada di layar: “Tolong dicek lagi ya, tanggalnya.”') +
        p('Sering kali versi aslinya jauh lebih kecil. Kadang malah ada kata yang selama ini tidak kamu lihat, seperti “tanggalnya” pada contoh di atas. Satu kata itu menjawab hal yang kamu pikirkan sejak pagi.',
          'Setelah menyalin, naiklah lagi dengan sadar. Dari kalimat itu, tafsir apa saja yang mungkin? Usahakan ada dua. Dengan dua tafsir, kamu tahu bahwa kamu sedang memilih, dan pilihan bisa diperiksa dengan bertanya.') },
      { id: 'dua-tafsir', title: 'Bertanya dari lapisan yang tepat', body:
        p('Pertanyaan yang baik menyebut kata aslinya, sehingga kalian berdua mulai dari dasar yang sama. “Kamu menulis ‘dicek lagi’. Ada tanggal tertentu yang salah, atau semuanya perlu diulang?” Bandingkan dengan “Kamu tidak percaya sama hasilku?” yang meminta rekanmu menjawab dari puncak tumpukan, tempat ia sendiri belum pernah berdiri.') },
      { id: 'lain', title: 'Contoh dari luar kode', body:
        p('Seorang pasien membaca hasil pemeriksaan: “Perlu kontrol ulang dua minggu lagi.” Yang terdengar olehnya: “ada yang gawat.” Bisa jadi itu jadwal biasa untuk semua pasien dengan obat yang sama. Bertanya kepada perawat butuh satu menit, sedangkan menunggu dengan dugaan butuh dua minggu.',
          'Di arah sebaliknya, kesenjangan ini bisa membuat orang terlalu tenang. “Sebaiknya jangan terlambat kontrol” terdengar seperti anjuran sopan, padahal dokternya bermaksud tegas. Jadi jarak antara tertulis dan terdengar bekerja dua arah: pesan bisa membesar dan bisa mengecil.') },
      { id: 'batas', title: 'Di mana pemisahan ini bisa keliru', body:
        p('Membatasi diri pada kata yang tertulis kadang membuatmu melewatkan isyarat yang nyata. Kalimat “terserah kamu saja” dari orang yang tiga kali mengusulkan hal lain mengandung sesuatu di luar katanya. Tafsirmu di sana berdasar pada kejadian sebelumnya, dan itu dasar yang sah.',
          'Pegangannya terletak pada asal bahan. Kalau tafsirmu dibangun dari hal yang bisa kamu tunjuk, seperti ucapan atau kejadian, ia layak dibawa ke percakapan. Kalau bahannya terutama rasa cemasmu, simpan dulu dan bertanyalah.',
          'Dan ketika giliranmu menulis, ingat bahwa pembacamu juga menaiki tangga yang sama. Satu kata tambahan seperti “tanggalnya” bisa menghemat pendakian yang panjang.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w45-10-aku-tahu-persis-maksudnya',
    title: '“Aku Tahu Persis Maksudnya”',
    excerpt: 'Keyakinan bahwa kita bisa membaca niat orang dari satu komentar terasa kuat justru saat buktinya tipis. Coba hitung buktinya sebelum mempercayainya.',
    tags: ['Komunikasi', 'Cara berpikir'],
    lead: 'Kalau ditanya buktinya, kamu akan menyebut satu kalimat. Kalau ditanya kesimpulannya, kamu bisa bicara sepuluh menit. Di antara keduanya ada yang perlu dihitung.',
    sections: [
      { id: 'yakin', title: 'Rasa yakin yang datang gratis', body:
        p('Rekanmu menulis “kok begini?” pada kode pengiriman paketmu. Dalam beberapa detik kamu sudah tahu semuanya. Ia tidak suka fiturnya sejak awal. Ia masih mengungkit paket yang salah alamat bulan lalu. Ia ingin terlihat lebih pintar di depan yang lain.',
          'Rasanya seperti mengingat fakta. Tidak ada jeda, tidak ada keraguan, tidak ada tulisan “perkiraan” di sudutnya. Rasa yakin seperti ini menipu karena datang tanpa biaya: kamu tidak perlu mengecek apa pun untuk memperolehnya.') },
      { id: 'mengapa', title: 'Mengapa mitos ini terasa benar', body:
        p('Pertama, kamu memang mengenal orangnya. Kamu tahu gaya bicaranya, kebiasaannya, dan apa yang membuatnya jengkel. Pengenalan itu nyata, sehingga tebakan tentang isi kepalanya ikut terasa nyata.',
          'Kedua, cerita yang utuh lebih nyaman daripada pertanyaan yang menggantung. “Ia memang tidak suka kepadaku” menyakitkan, tetapi selesai. “Aku belum tahu maksudnya” tidak menyakitkan, tetapi terbuka. Pikiran yang lelah memilih yang selesai.',
          'Ketiga, tebakan semacam ini jarang ketahuan salah. Kamu tidak pernah menanyakannya, jadi tidak pernah ada yang membantah. Lama-lama kamu merasa pandai membaca orang, padahal nilaimu tidak pernah keluar.') },
      { id: 'hitung', title: 'Coba hitung buktinya', body:
        p('Ambil kertas dan pisahkan apa yang bisa ditunjuk dari apa yang kamu tambahkan. Untuk “kok begini?” hasilnya kira-kira begini:') +
        table(['Isi cerita', 'Bisa ditunjuk?', 'Sumbernya'],
          ['Ia menulis “kok begini?”', 'Ya', 'Layar'],
          ['Ia menulisnya di fungsi pilih kurir', 'Ya', 'Layar'],
          ['Ia tidak suka fiturnya', 'Tidak', 'Dugaan'],
          ['Ia mengungkit kesalahan lama', 'Tidak', 'Rasa bersalahmu'],
          ['Ia ingin terlihat pintar', 'Tidak', 'Dugaan']) +
        p('Dua baris bukti, tiga baris tambahan. Dalam banyak kasus perbandingannya lebih timpang lagi. Ini tidak membuktikan bahwa dugaanmu salah. Yang terbukti hanya bahwa kamu belum tahu, dan kata “persis” harus dicoret.') },
      { id: 'biaya', title: 'Berapa harga menebak', body:
        receipt('Tagihan satu dugaan', 'Dibandingkan dengan biaya mengetik satu pertanyaan.', 'Hampir seharian',
          ['Mengulang kalimatnya di kepala', 'sepanjang pagi'],
          ['Menghindari orangnya', 'satu makan siang'],
          ['Menceritakannya ke orang ketiga', 'setengah jam'],
          ['Pekerjaan yang tertunda', 'satu fungsi'],
          ['Perbaikan yang salah sasaran', 'belum ketahuan']) +
        p('Baris terakhir paling mahal. Karena yakin rekanmu tidak suka tampilannya, kamu merombak tampilan. Ternyata yang membuatnya bertanya adalah kurir motor yang masih ditawarkan untuk paket 80 kilogram. Dua jam kerja habis untuk menjawab pertanyaan yang tidak pernah diajukan.',
          'Biaya bertanya jauh lebih kecil: “Yang bikin kamu berhenti di sini apanya?” Jawabannya juga lebih bisa dipercaya, karena datang dari satu-satunya orang yang benar-benar tahu isi kepalanya.') },
      { id: 'ganti', title: 'Keyakinan yang bisa dipakai sebagai ganti', body:
        p('Gantilah “aku tahu maksudnya” dengan “aku punya dugaan, dan aku tahu cara mengeceknya”. Kalimat itu tetap menghormati pengenalanmu terhadap orang tersebut, sambil menyisakan ruang untuk terkejut.',
          'Dalam praktik, dugaanmu bahkan bisa ikut dikirim: “Aku menebak ini soal paket berat yang masih dapat pilihan motor. Betul?” Rekanmu cukup mengiyakan atau membetulkan. Dugaan yang dikirim menjadi alat kerja. Dugaan yang disimpan menjadi beban.') +
        vs('Bentuk yang sama, arah berbeda', 'Disimpan', 'Dikirim',
          ['“Pasti ia kesal”', '“Ada yang mengganggu di bagian ini?”'],
          ['“Pasti soal tampilan”', '“Ini soal tampilan atau aturannya?”'],
          ['“Pasti ia lupa konteksnya”', '“Aku belum menulis alasannya. Mau kujelaskan?”']) },
      { id: 'latih', title: 'Cara melatih tebakan supaya jujur', body:
        p('Kalau kamu penasaran seberapa jitu tebakanmu, coba catat. Setiap kali yakin tahu maksud seseorang, tulis dugaanmu dalam satu kalimat sebelum bertanya. Setelah dijawab, beri tanda: tepat, sebagian, atau meleset. Sepuluh catatan sudah cukup untuk melihat gambarannya.',
          'Perhatikan terutama dugaan yang berisi penilaian terhadap dirimu. Bisa jadi kamu jitu menebak urusan teknis dan sering meleset saat menebak perasaan orang. Dengan mengetahui itu, kamu bisa tetap cepat di wilayah pertama dan lebih banyak bertanya di wilayah kedua.',
          'Catatan ini milikmu sendiri. Jangan dipakai untuk membuktikan bahwa kamu benar di tengah perdebatan.') },
      { id: 'benar', title: 'Kapan tebakanmu layak dipercaya', body:
        p('Ada tebakan yang memang kuat. Kalau kalian sudah lama bekerja berdampingan, dan tebakanmu berkali-kali dicocokkan dengan jawabannya, kamu mungkin betul-betul paham bahwa “kok begini?” darinya berarti “tolong tambahkan komentar di kode”. Kuncinya ada pada kata dicocokkan. Keahlian membaca orang tumbuh dari tebakan yang pernah diperiksa.',
          'Tebakan juga cukup untuk hal yang murah. Kalau kamu menduga ia ingin variabelnya diberi nama lebih jelas, ganti saja. Salah pun tidak ada yang rugi.',
          'Untuk dugaan tentang niat, rasa suka, atau penilaian terhadap dirimu, taruhannya lebih besar dan pengecekannya tetap murah. Sebelum memercayainya semalaman, lakukan yang kamu lakukan pada data mencurigakan: cari sumber aslinya, lalu tanyakan.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w45-11-dua-baris-yang-dicoret',
    title: 'Tulis Dua Baris, Coret yang Tidak Ada di Layar',
    excerpt: 'Latihan lima menit dengan kertas dan pulpen untuk komentar yang membuat kesal: salin aslinya, tulis yang terdengar, lalu coret sampai tersisa yang nyata.',
    tags: ['Code review', 'Kebiasaan kerja'],
    lead: 'Kesal sulit dibantah selama ia hanya berputar di kepala. Pindahkan ke kertas, dan tiba-tiba ada kalimat yang bisa kamu beri garis.',
    sections: [
      { id: 'siapkan', title: 'Yang kamu butuhkan', body:
        p('Selembar kertas, pulpen, dan lima menit. Kertas lebih enak daripada layar untuk latihan ini, sebab mencoret dengan tangan terasa jelas dan tidak ada risiko tulisanmu terkirim ke kolom komentar.',
          'Lakukan sebelum membalas, dan sebelum membicarakannya dengan orang lain. Setelah diceritakan dua kali, versi yang terdengar cenderung menggantikan versi yang tertulis.') },
      { id: 'langkah', title: 'Langkahnya', body:
        ol(b('Tulis “Yang tertulis:” lalu salin kalimatnya persis.') + ' Buka layarnya saat menyalin. Jangan dari ingatan, dan jangan dirapikan.',
          b('Tulis “Yang kudengar:” lalu keluarkan semuanya.') + ' Berlebihan pun tidak apa-apa. Tidak ada yang membaca kertas ini selain kamu.',
          b('Coret setiap bagian baris kedua yang tidak punya pasangan di baris pertama.') + ' Tanyakan per potongan: kata mana di layar yang mengatakan ini?',
          b('Tanggapi sisanya.') + ' Kalau ada yang tersisa, itu bahan kerjamu. Kalau semuanya tercoret, kamu hanya perlu bertanya apa maksudnya.') },
      { id: 'contoh', title: 'Dikerjakan sampai habis', body:
        p('Misalkan kamu membuat halaman pilih kursi untuk pemesanan tiket travel. Rekanmu menulis: “Kenapa kursinya bisa dipilih dua kali? Ini sudah pernah dibahas.” Kamu panas. Begini isi kertasnya.') +
        table(['Potongan yang terdengar', 'Ada di layar?', 'Hasil'],
          ['Kursinya bisa terpilih dua kali', 'Ya, kalimat pertama', 'Simpan'],
          ['Ini pernah dibicarakan', 'Ya, kalimat kedua', 'Simpan'],
          ['Aku tidak pernah mendengarkan', 'Tidak', 'Coret'],
          ['Ia capek mengurusiku', 'Tidak', 'Coret'],
          ['Harusnya orang lain yang mengerjakan', 'Tidak', 'Coret']) +
        p('Dua potongan selamat, dan keduanya penting. Yang pertama adalah masalah serius: dua penumpang bisa mendapat kursi yang sama. Yang kedua adalah fakta yang bisa dicek, karena catatan pembahasannya seharusnya ada.',
          'Perhatikan bahwa latihan ini tidak membuat komentar itu menjadi manis. Kalimat “sudah pernah dibahas” memang bernada menegur, dan kamu boleh mengakuinya. Yang hilang hanyalah tiga hukuman tambahan yang kamu jatuhkan sendiri.') +
        p('Dari sisa itu, balasannya hampir menulis dirinya sendiri:') +
        chat('Balasan dari potongan yang tersisa', 'Setiap kalimat menjawab satu potongan yang benar-benar ada di layar.',
          { who: 'Kamu', text: 'Betul, dua orang bisa memilih kursi yang sama kalau menekan bersamaan. Kuperbaiki siang ini.', me: true },
          { who: 'Kamu', text: 'Pembahasan sebelumnya belum ketemu. Ada tautannya? Mau kucocokkan aturannya.', me: true }) },
      { id: 'mengapa', title: 'Mengapa harus dicoret satu per satu', body:
        p('Kamu mungkin tergoda membaca kedua baris itu lalu berkata “ya sudah, aku berlebihan”. Kesimpulan borongan seperti itu cepat hilang, dan sering ikut membuang masalah yang nyata. Kursi yang bisa dipilih dua kali akan ikut dianggap bagian dari rasa kesal.',
          'Mencoret per potongan memaksamu mengambil keputusan kecil berulang kali. Potongan ini ada dasarnya, yang itu tidak. Setiap keputusan punya alasan yang bisa ditunjuk di layar, jadi hasilnya lebih sulit digoyahkan saat rasa kesalnya datang lagi satu jam kemudian.',
          'Ada manfaat tambahan yang baru terlihat setelah beberapa kali. Potongan yang tercoret cenderung mirip dari satu kertas ke kertas berikutnya. Kalau “ia capek mengurusiku” selalu muncul, siapa pun penulis komentarnya, kamu tahu kalimat itu berasal darimu. Lain kali kamu bisa mencoretnya bahkan sebelum menuliskannya.') },
      { id: 'sulit', title: 'Bagian yang sering membuat ragu', body:
        ul(b('“Tapi nadanya jelas!”') + ' Tulis nada sebagai baris tersendiri, dan sebutkan kata yang membawanya. Kalau katanya ada, simpan. Kalau tidak ada, coret.',
          b('“Ia pernah bilang begitu, dulu.”') + ' Itu komentar yang lain. Buat kertas baru untuk komentar itu kalau memang masih mengganggu.',
          b('“Semuanya tercoret, tapi aku tetap kesal.”') + ' Wajar. Kertas ini memeriksa isi, sedangkan rasa butuh waktu lebih lama. Setidaknya kamu tahu bahwa kekesalan itu belum punya alamat.',
          b('“Yang tersisa malah banyak.”') + ' Berarti komentarnya memang padat. Urutkan dari yang merugikan pengguna, dan kerjakan dari atas.') },
      { id: 'periksa', title: 'Daftar periksa singkat', body:
        checks('Sebelum kertasnya dibuang',
          'Baris pertama kusalin dari layar, lengkap dengan tanda bacanya.',
          'Baris kedua kutulis tanpa disensor.',
          'Setiap coretan kuputuskan dengan mencari katanya di baris pertama.',
          'Sisanya sudah berubah menjadi tindakan atau pertanyaan.',
          'Balasanku hanya menanggapi yang tersisa.') +
        p('Setelah selesai, buang kertasnya. Isinya bukan bahan untuk ditunjukkan kepada rekanmu, apalagi disimpan sebagai daftar tuntutan.') },
      { id: 'batas', title: 'Kapan latihan ini tidak cocok', body:
        p('Jangan pakai untuk memaksa diri menerima ucapan yang memang melewati batas. Kalau baris pertama sudah berbunyi “kamu ini memang tidak becus”, tidak ada yang perlu dicoret. Yang dibutuhkan adalah percakapan tentang cara berbicara, bila perlu dengan bantuan pemimpin tim.',
          'Latihan ini juga terlalu besar untuk komentar ringan. Kalau kamu bisa langsung membuka barisnya tanpa merasa apa-apa, lakukan saja. Kertas disimpan untuk hari ketika satu kalimat ikut terbawa sampai ke meja makan.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w45-12-cerita-yang-cuma-di-kepala',
    title: 'Cerita yang Ternyata Hanya Ada di Kepala',
    excerpt: 'Ingat satu hari ketika kamu yakin seseorang kesal, lalu ternyata ia cuma lapar. Pertanyaan pemandu untuk mengenali pemicu dan pola dugaanmu sendiri.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Hampir setiap orang punya satu: seharian merasa dimusuhi, lalu tahu bahwa orangnya sakit gigi. Lucu setelah lewat, dan sangat berguna untuk dibongkar.',
    sections: [
      { id: 'ingat', title: 'Cari satu yang sudah terjawab', body:
        p('Pilih kejadian ketika kamu yakin seseorang kesal kepadamu, dan belakangan kamu tahu keadaan sebenarnya. Syarat kedua itu penting. Dugaan yang tidak pernah terjawab sulit dipelajari karena kamu tidak punya pembandingnya.',
          'Bisa dari kantor, kampus, grup keluarga, atau antrean apotek. Mungkin atasan yang tidak membalas salam, dan ternyata sedang memakai penyuara telinga. Mungkin teman satu proyek yang hanya menjawab “ya”, dan ternyata mengetik dari ruang tunggu dokter.',
          'Kalau yang terpikir hanya dugaan yang ternyata benar, catat juga. Kita akan memakainya di bagian akhir.') },
      { id: 'urut', title: 'Susun ulang harinya', body:
        p('Tuliskan kejadiannya dalam empat titik. Cukup satu kalimat untuk masing-masing.') +
        story('Kerangka untuk diisi', 'Contoh isian dari sebuah grup panitia acara. Ganti dengan kejadianmu sendiri.',
          { at: 'Pemicu', title: 'Apa yang terlihat', text: 'Usulku hanya dibalas satu huruf, “k”.' },
          { at: 'Dugaan', title: 'Apa yang kusimpulkan', text: 'Ia tersinggung karena usulnya kutolak kemarin.', mood: 'down' },
          { at: 'Akibat', title: 'Apa yang kulakukan', text: 'Aku berhenti memberi usul sampai malam.', mood: 'down' },
          { at: 'Jawaban', title: 'Yang sebenarnya', text: 'HP-nya hampir mati, ia mengetik seadanya.', tag: 'terjawab', mood: 'up' }) +
        p('Titik ketiga sering paling mengejutkan. Kita cenderung mengingat rasa kesalnya dan melupakan apa yang batal terjadi karenanya: usul yang tidak disampaikan, bantuan yang tidak diminta, makan siang yang dilewatkan.') },
      { id: 'tanya', title: 'Lima pertanyaan', body:
        ol(b('Apa pemicunya?') + ' Balasan pendek, wajah datar, pesan yang dibaca tanpa dijawab, atau tidak diajak?',
          b('Mengapa dugaan itu yang muncul lebih dulu?') + ' Biasanya ada kejadian sebelumnya yang membuatmu merasa bersalah atau rawan.',
          b('Bagaimana keadaan tubuhmu waktu itu?') + ' Lelah, lapar, dan kurang tidur layak masuk catatan.',
          b('Berapa lama sampai kamu tahu yang sebenarnya?') + ' Satu jam, satu hari, atau satu tahun?',
          b('Bagaimana kamu mengetahuinya?') + ' Kamu bertanya, ia bercerita sendiri, atau kebetulan saja?') },
      { id: 'arti', title: 'Membaca jawabanmu', body:
        p('Jawaban nomor 1 memberi tahu ' + b('pemicu khasmu') + '. Kalau kamu mengumpulkan dua atau tiga kejadian, pemicunya cenderung berulang. Ada orang yang kebal terhadap balasan pendek tetapi langsung gelisah saat tidak diajak rapat. Mengetahui pemicumu membuat alarm itu lebih mudah dikenali saat berbunyi lagi.',
          'Jawaban nomor 2 menunjukkan dari mana bahannya. Kalau dugaanmu selalu berputar pada tema yang sama, misalnya “aku dianggap lambat”, kemungkinan besar tema itu milikmu dan sudah ada sebelum orang lain datang.',
          'Nomor 4 dan 5 perlu dibaca berpasangan.') +
        quad('Seberapa cepat, dan lewat jalan apa', 'Tandai posisi kejadianmu. Pojok kanan atas paling bisa kamu ulangi dengan sengaja.',
          ['Kebetulan tahu', 'Bertanya'], ['Cepat', 'Lama'],
          [['Beruntung', 'Jangan mengandalkannya.'], ['Kebiasaan baik', 'Satu pertanyaan, selesai hari itu.'], ['Paling mahal', 'Lama membawa cerita yang salah.'], ['Terlambat berani', 'Jalannya benar, waktunya bisa maju.']], 1) +
        p('Kalau tandamu ada di kiri bawah, kamu tidak sendirian. Banyak cerita semacam ini terbongkar karena obrolan santai berbulan-bulan kemudian. Yang bisa diubah hanyalah kejadian berikutnya.') },
      { id: 'sisi-lain', title: 'Mungkin kamu pernah berada di cerita orang lain', body:
        p('Balik kejadiannya sebentar. Pernahkah seseorang mengaku sempat mengira kamu marah, padahal kamu hanya sedang mengantuk? Apa yang kamu lakukan sampai terbaca begitu? Pesan tanpa salam, wajah serius di depan layar, atau lupa membalas selama dua hari?',
          'Ingatan ini membantu dari dua sisi. Kamu punya bukti langsung bahwa sikap yang terlihat dingin bisa tidak berarti apa-apa. Kamu juga jadi tahu kebiasaan mana yang bisa kamu beri keterangan kecil, misalnya “maaf pendek, lagi di jalan”.') },
      { id: 'sebaliknya', title: 'Kalau dugaanmu waktu itu benar', body:
        p('Kembali ke kejadian yang ternyata betul: orangnya memang kesal. Tanyakan dua hal. Apa bukti yang kamu punya saat itu, dan apakah kejadiannya membaik setelah dibicarakan?',
          'Banyak orang menemukan bahwa bukti pada dugaan yang benar terlihat berbeda. Ada ucapan yang jelas, ada perubahan yang terjadi berulang, ada kejadian yang memang patut membuat kesal. Bandingkan dengan pemicu pada dugaan yang salah. Selisih antara keduanya adalah kepekaan yang ingin kamu latih.',
          'Latihan ini juga mencegah pelajaran yang keliru. Kesimpulannya tidak boleh menjadi “semua kecemasanku omong kosong”. Sebagian memang menangkap sesuatu, dan cara membedakannya adalah dengan memeriksa.') },
      { id: 'satu', title: 'Satu kalimat untuk disimpan', body:
        p('Susun satu kalimat pembuka yang nyaman kamu ucapkan ketika alarm itu berbunyi. Buat sependek dan sealami mungkin, misalnya:') +
        ul('“Tadi kamu diam saja, ada yang mau dibahas?”',
          '“Aku kurang menangkap maksud pesanmu. Boleh diperjelas?”',
          '“Kita aman, kan?”') +
        p('Pilih satu dan simpan di catatan HP. Kalimat ini belum perlu dikirim ke siapa pun. Ia hanya perlu siap, karena di hari kamu membutuhkannya, kamu tidak akan punya tenaga untuk menyusunnya.',
          'Lalu perhatikan apa yang terjadi saat kamu memakainya. Kalau jawabannya “hah, enggak, aku cuma lapar”, tertawalah berdua dan tambahkan ke koleksimu.') },
    ],
  },
];
