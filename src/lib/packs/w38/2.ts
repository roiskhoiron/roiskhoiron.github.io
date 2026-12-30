import { p, ul, ol, b, quote, table, vs, checks, story, chat, receipt, anatomy, quad, cycle, fig, row, node, arr, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w38-07-biarkan-saja-tidak-mengganggu',
    title: '“Biarkan Saja” Tetap Memberi Seseorang Pekerjaan',
    excerpt: 'Membiarkan aplikasi sepi tetap menyala terdengar gratis dan damai. Kata itu menyembunyikan pekerjaan rutin yang jatuh ke satu orang, biasanya tanpa disebut.',
    tags: ['Keputusan', 'Perawatan'],
    lead: 'Ada kata yang membuat semua orang di ruangan langsung lega: biarkan. Tidak ada yang harus sedih, tidak ada yang harus bekerja. Setidaknya begitu kedengarannya.',
    sections: [
      { id: 'lega', title: 'Mengapa kata itu begitu nyaman', body:
        p('Kantin sebuah gedung perkantoran pernah punya aplikasi untuk memesan makan siang. Sejak penjualnya berganti, orang kembali mengantre langsung. Pesanan lewat aplikasi tinggal beberapa dalam sebulan. Ketika kamu mengusulkan untuk menutupnya, pengelola gedung menjawab ringan, “Biarkan saja, kan tidak mengganggu.”',
          'Jawaban itu menarik karena membebaskan semua orang sekaligus. Pengelola tidak perlu menjelaskan apa pun kepada penyewa. Kamu tidak perlu mengucapkan selamat tinggal pada sesuatu yang kamu banggakan. Aplikasinya tetap bisa disebut di daftar pengalamanmu, dan kalimatnya tidak bohong.',
          'Tagihannya pun kecil. Dengan ukuran apa pun yang terlihat, membiarkan tampak seperti pilihan paling murah.') },
      { id: 'kerja', title: 'Yang diam hanya aplikasinya', body:
        p('Coba ganti kata “biarkan” dengan kegiatan yang benar-benar terjadi. Seseorang memperpanjang sertifikat supaya halaman tetap bisa dibuka. Seseorang membalas penyewa baru yang memesan nasi dan tidak pernah menerimanya. Seseorang memperbarui pustaka yang punya celah keamanan, atau tahu ada celah dan memilih tidak memikirkannya.') +
        receipt('Setahun “dibiarkan saja”', 'Contoh. Tidak satu pun baris ini muncul dalam percakapan ketika kata biarkan diucapkan.', 'Ditanggung satu orang',
          ['Server dan domain', 'Dibayar tiap bulan'], ['Sertifikat gagal diperbarui', 'Satu malam'], ['Pesanan nyasar', 'Tiga permintaan maaf'], ['Pembaruan wajib toko', 'Satu hari Sabtu'], ['Mengingat bahwa ini ada', 'Setiap hari sedikit']) +
        p('Baris terakhir tidak pernah tercatat. Setiap hal yang kamu rawat menempati sebagian perhatian, termasuk ketika tidak sedang dikerjakan. Sepuluh proyek yang dibiarkan bisa terasa lebih berat daripada satu proyek yang ditekuni.') },
      { id: 'pemilik', title: 'Pekerjaan tanpa nama jatuh ke orang terdekat', body:
        p('Perhatikan siapa yang berkata biarkan, dan siapa yang mengerjakan akibatnya. Sering kali dua orang yang berbeda. Pengelola gedung berkata dengan tulus, sebab dari mejanya memang tidak ada yang mengganggu. Gangguannya sampai di mejamu.',
          'Selama tidak diucapkan, pembagian ini tidak bisa dirundingkan. Kamu tidak bisa meminta waktu untuk pekerjaan yang menurut semua orang tidak ada. Lalu saat aplikasinya bermasalah, orang bertanya mengapa tidak dirawat. Pertanyaan itu datang kepada orang yang tidak pernah diberi jam untuk merawat.') +
        vs('Arti sebenarnya', 'Yang terdengar', 'Yang terjadi',
          ['Tidak ada keputusan', 'Diputuskan lanjut tanpa batas'],
          ['Tidak ada biaya', 'Biaya pindah ke yang tidak dicatat'],
          ['Tidak ada yang repot', 'Satu orang repot diam-diam'],
          ['Bisa dibahas nanti', 'Tidak ada tanggal untuk nanti']) +
        p('Ada cara cepat untuk memeriksanya. Tanyakan, “Kalau besok halamannya tidak bisa dibuka, siapa yang ditelepon?” Nama yang disebut adalah pemilik yang sebenarnya, walaupun tidak pernah tertulis di mana pun. Kalau yang disebut namamu, dan kamu tidak pernah menyetujuinya, kamu baru saja menemukan pekerjaan yang selama ini tidak terlihat.') },
      { id: 'putar', title: 'Lingkaran bulan depan', body:
        cycle('Bagaimana penundaan berputar', 'Tidak ada langkah yang terasa salah. Karena itu putarannya bisa berlangsung bertahun-tahun.', 'Nanti',
          ['Tagihan datang.', 'Kamu teringat sebentar.'],
          ['Jumlahnya kecil.', 'Lebih mudah dibayar daripada dipikirkan.'],
          ['Berjanji.', 'Bulan depan akan diputuskan.'],
          ['Lupa.', 'Pekerjaan lain lebih mendesak.']) +
        p('Putaran ini tidak berhenti karena seseorang tiba-tiba menjadi disiplin. Ia berhenti karena ada kejadian dari luar: toko menuntut pembaruan, data bocor, atau orang yang merawatnya pindah kerja. Ketiganya waktu yang buruk untuk mengambil keputusan tenang.') },
      { id: 'sadar', title: 'Membiarkan dengan sadar', body:
        p('Membiarkan bisa menjadi pilihan yang baik. Mungkin kontrak penjual kantin berakhir empat bulan lagi dan menunggu memang masuk akal. Mungkin tidak ada tenaga untuk menutupnya dengan rapi sekarang. Yang membedakan pilihan dengan penghindaran adalah kelengkapannya.') +
        checks('Sebelum menerima kata “biarkan”',
          'Ada satu nama yang merawat, dan orangnya setuju.',
          'Ada tanggal ketika hal ini dibicarakan lagi.',
          'Ada keadaan yang membuat kita sepakat menutup.',
          'Orang yang masih datang diberi tahu apa yang bisa mereka harapkan.') +
        p('Kalau keempatnya terjawab, silakan biarkan. Kamu akan tidur lebih nyenyak dibandingkan mereka yang membiarkan dengan mata setengah tertutup.') },
      { id: 'ucap', title: 'Cara mengatakannya tanpa merusak suasana', body:
        p('Kamu tidak perlu membantah orang yang mengucapkan kata itu. Setujui, lalu lengkapi. “Boleh, kita biarkan sampai Juni. Aku yang pegang, kira-kira setengah hari per bulan. Kalau sampai Juni pesanannya masih segini, kita tutup, ya?”',
          'Kalimat tersebut ramah dan memindahkan pekerjaan tersembunyi ke atas meja. Orang yang mendengarnya sering kali baru sadar bahwa ada setengah hari per bulan yang selama ini tidak ia ketahui. Kadang mereka langsung berkata, “Kalau begitu tutup saja.” Kadang mereka bersedia menanggungnya. Dua-duanya jauh lebih baik daripada mengangguk dan membayar lagi bulan berikutnya.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w38-08-ikon-yang-tidak-ada-di-hp-ketua',
    title: 'Ia Bilang Pertahankan, tapi Aplikasinya Tak Ada di HP-nya',
    excerpt: 'Orang yang paling ingin aplikasimu dipertahankan ternyata sudah tidak memakainya. Cara menanggapi momen canggung itu tanpa mempermalukan siapa pun.',
    tags: ['Percakapan', 'Keputusan'],
    lead: 'Ketua koperasi baru saja memintamu mempertahankan aplikasi simpan pinjam buatanmu. Beberapa detik kemudian layar HP-nya menyala di atas meja, dan matamu mencari ikon yang seharusnya ada di sana.',
    sections: [
      { id: 'meja', title: 'Dua detik di atas meja', body:
        chat('Obrolan setelah rapat', 'Semua kalimatnya baik hati. Itu yang membuatnya sulit dijawab.',
          { who: 'Kamu', text: 'Yang masih pakai aplikasinya tinggal belasan orang.' },
          { who: 'Ketua', text: 'Biarkan saja. Tidak mengganggu, kan? Siapa tahu ramai lagi.' },
          { who: 'Kamu', text: 'Iya juga, sih.', me: true }) +
        p('Kamu mengangguk dan merasa lega. Tidak ada keputusan berat sore ini. Lalu layar itu menyala, dan ikonnya tidak ada. Ada aplikasi bank, tiga grup pesan, dan permainan susun balok. Buatanmu sudah dihapus, entah kapan.',
          'Perasaanmu campur aduk. Sedikit tersinggung, sedikit ingin tertawa, dan ada satu pikiran yang tidak mau pergi: kalau ketuanya saja tidak memakainya, siapa yang sedang kita pertahankan?') },
      { id: 'arti', title: 'Apa yang sebenarnya ia katakan', body:
        p('Jangan buru-buru menyebutnya munafik. Dalam percakapan seperti ini, orang sering menjawab pertanyaan yang tidak kamu ucapkan. Ia mungkin mendengar nada kecewa dalam suaramu, dan menghibur. Ia mungkin khawatir pengurus dianggap membuang uang. Ia mungkin menganggap aplikasi sebagai lambang bahwa koperasinya modern.',
          'Dukungan terhadap ' + b('gagasan') + ' sebuah aplikasi berbeda dari kebutuhan terhadap aplikasinya. Yang pertama gratis dan bisa diberikan siapa pun. Yang kedua terlihat dari pemakaian. Dua-duanya berharga, asal tidak tertukar saat kamu memutuskan akhir pekanmu dipakai untuk apa.') +
        table(['Yang diucapkan', 'Yang mungkin dimaksud'],
          ['“Tidak mengganggu, kan?”', 'Aku tidak melihat biayanya'],
          ['“Siapa tahu ramai lagi”', 'Aku tidak enak menyuruhmu berhenti'],
          ['“Sayang kalau ditutup”', 'Aku ingat masa bagusnya'],
          ['“Anggota pasti butuh”', 'Aku menduga, belum bertanya']) },
      { id: 'tanda', title: 'Isyarat bahwa kamu sedang dihibur', body:
        ul('Jawabannya datang cepat, sebelum kamu menyebut angka atau biaya.',
          'Tidak ada yang bertanya siapa belasan orang itu.',
          'Kata ganti yang dipakai adalah “anggota” atau “mereka”, tidak pernah “saya”.',
          'Tidak ada kegiatan dalam jadwal pengurus yang bergantung pada aplikasinya.') +
        p('Kalau tiga dari empat muncul, percakapan itu baru menyentuh perasaan. Belum ada yang membicarakan aplikasinya.') },
      { id: 'sepuluh', title: 'Sepuluh menit berikutnya', body:
        p('Kamu tidak perlu menunjuk layar HP-nya. Mempermalukan orang yang sedang berbaik hati hanya akan membuatnya bertahan pada pendapat yang tidak ia yakini. Gunakan rasa ingin tahu.') +
        ol(b('Tanya kebiasaannya sendiri.') + ' “Kalau Bapak mau cek saldo simpanan sekarang, biasanya lewat apa?” Jawabannya mungkin “telepon bendahara”, dan kalian tertawa bersama.',
          b('Sebutkan pekerjaan yang tidak terlihat.') + ' Satu contoh saja, misalnya hari Sabtu yang habis untuk pembaruan.',
          b('Bagi pertanyaannya.') + ' “Menurut Bapak, apa yang harus terjadi supaya aplikasi ini layak dirawat setahun lagi?”',
          b('Minta satu nama.') + ' “Siapa anggota yang paling sering memakainya? Saya mau ngobrol.”') +
        quote('“Saya senang aplikasinya masih dihargai. Supaya saya tahu cara merawat yang tepat, boleh ceritakan terakhir kali pengurus benar-benar memakainya?”') +
        p('Setelah bertanya, beri jeda. Orang butuh beberapa detik untuk berpindah dari menghibur ke berpikir. Kalau kamu buru-buru mengisi keheningan dengan solusi, percakapan akan kembali ke tempat semula dan kamu pulang membawa anggukan yang sama.', 'Kalau jawabannya ternyata menunjukkan kebutuhan nyata, misalnya bendahara masih mencocokkan angsuran lewat aplikasi setiap akhir bulan, catat nama kegiatannya. Satu kegiatan rutin yang bisa ditunjuk lebih kuat daripada sepuluh pendapat bahwa aplikasinya bagus.') },
      { id: 'cermin', title: 'Periksa HP-mu juga', body:
        p('Sebelum merasa menang, buka layarmu sendiri. Kapan terakhir kamu memakai aplikasi itu untuk keperluan pribadi, di luar mengujinya? Banyak pembuat menemukan bahwa mereka pun membayar iuran dengan transfer biasa dan mengirim buktinya lewat pesan.',
          'Kejujuran ini berguna dalam percakapan. “Saya juga sudah jarang memakainya” membuat keadaan setara. Ketua tidak lagi merasa harus melindungi perasaanmu, dan kamu tidak perlu berpura-pura netral. Kalian menjadi dua orang yang melihat benda yang sama dari sisi yang sama.') +
        p('Kejujuran itu juga menghemat waktu. Banyak rapat tentang aplikasi sepi berputar lama karena setiap orang menunggu orang lain mengakui duluan bahwa ia sudah pindah. Begitu satu orang mengatakannya, yang lain biasanya ikut, dan obrolannya berubah menjadi praktis: data simpanannya bagaimana, siapa yang masih tersisa, dan kapan waktu yang tepat.') },
      { id: 'pulang', title: 'Yang kamu bawa pulang', body:
        p('Tidak perlu ada putusan sore itu. Cukup pastikan ada tiga hal sebelum berpisah: satu nama untuk diajak bicara, satu tanggal untuk membahasnya lagi, dan pengakuan bersama bahwa merawat membutuhkan tenaga.',
          'Kirim ringkasannya malam itu juga, dua kalimat saja. Obrolan ringan mudah menguap, sedangkan pesan tertulis bisa dibuka lagi ketika pengurus berganti.',
          'Bisa jadi dugaanmu keliru. Ketua mungkin memakai HP lain untuk urusan koperasi, atau menghapus aplikasinya karena memori penuh. Itu sebabnya pertanyaan tentang kebiasaan lebih baik daripada tuduhan. Kalau kamu salah, kalian hanya berbagi cerita kecil tentang HP yang kepenuhan.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w38-09-tidak-memilih-juga-pilihan',
    title: 'Tidak Memilih Pun Ada yang Terpilih',
    excerpt: 'Ketika tidak ada yang memutuskan, keadaan sekarang menang secara otomatis. Pahami cara kerja pilihan bawaan ini, dan tiga unsur yang membuatnya jujur.',
    tags: ['Keputusan', 'Pola pikir'],
    lead: 'Tiga bersaudara mewarisi sebuah rumah. Tidak ada yang mau membahasnya, jadi mereka sepakat menunda. Lima tahun kemudian atapnya bocor, pajaknya menunggak, dan si bungsu sudah menyapu halamannya ratusan kali.',
    sections: [
      { id: 'rumah', title: 'Rumah yang tidak dibicarakan', body:
        p('Kalau ditanya, ketiganya akan berkata bahwa mereka belum memutuskan apa pun. Dari luar terlihat lain. Mereka memutuskan rumah itu kosong, si bungsu yang menyapu, dan kerusakannya dibiarkan bertambah. Keputusan itu diperbarui setiap hari, tanpa pernah diucapkan.',
          'Tidak ada yang jahat dalam cerita ini. Si bungsu tinggal paling dekat, jadi ia yang mampir. Kedua kakaknya mengira ia tidak keberatan, sebab ia tidak pernah mengeluh. Pembagian yang tidak adil jarang lahir dari niat buruk. Biasanya ia tumbuh di tempat yang tidak dibicarakan.') },
      { id: 'bawaan', title: 'Pilihan bawaan selalu ikut bermain', body:
        p('Setiap keadaan punya pilihan bawaan, yaitu apa yang terjadi kalau semua orang diam. Langganan diperpanjang otomatis. Kotak yang sudah tercentang tetap tercentang. Server terus berjalan sampai ada yang menghentikannya.',
          'Pilihan bawaan menang tanpa argumen. Ia tidak perlu lebih baik daripada pilihan lain, cukup lebih mudah. Karena itu, kalimat “kita belum memutuskan” sebaiknya selalu dilanjutkan dengan pertanyaan: selama belum diputuskan, apa yang sedang terjadi, dan siapa yang menanggungnya?') +
        fig('Diam pun punya jalan', 'Jalur bawah berjalan sendiri. Jalur atas butuh seseorang memulainya.',
          row(ask('Dibicarakan?'), arr('ya'), node('Dipilih bersama', 'Rawat, pindahkan, atau tutup')),
          row(ask('Tidak?'), arr('otomatis'), node('Lanjut seperti kemarin', 'Orang terdekat yang mengerjakan', true))) },
      { id: 'sulit', title: 'Mengapa menutup terasa lebih berat', body:
        p('Akibat dari bertindak terasa sebagai tanggung jawabmu. Akibat dari diam terasa seperti nasib. Kalau kamu menutup aplikasi dan satu orang protes, namamu yang disebut. Kalau aplikasi yang dibiarkan membocorkan nomor telepon anggota, orang menyebutnya musibah.',
          'Selisih rasa itu membuat kita terlalu longgar pada diam. Cara menyeimbangkannya sederhana: ajukan tuntutan yang sama kepada kedua pilihan. Kalau menutup butuh alasan tertulis, membiarkan juga butuh alasan tertulis.') +
        table(['Pertanyaan', 'Untuk menutup', 'Untuk membiarkan'],
          ['Siapa yang mengerjakan?', 'Biasanya ditanya', 'Hampir tidak pernah ditanya'],
          ['Berapa biayanya?', 'Dihitung', 'Dianggap nol'],
          ['Siapa yang dirugikan?', 'Dibahas panjang', 'Baru dibahas setelah kejadian'],
          ['Kapan ditinjau lagi?', 'Ada tanggalnya', 'Tidak ada']) +
        p('Coba perhatikan kolom kanan. Semua pertanyaannya sah, dan hampir tidak ada yang mengajukannya, karena dari luar tidak terlihat ada tindakan. Menuliskan keduanya berdampingan membuat perbandingannya adil. Kadang menutup tetap terasa lebih mahal, dan sekarang kamu bisa mengatakannya dengan dasar.') },
      { id: 'tiga', title: 'Tiga unsur yang melengkapi', body:
        p('Membiarkan menjadi keputusan sungguhan ketika memuat tiga unsur.') +
        ul(b('Batas waktu.') + ' Sampai kapan keadaan ini berlaku tanpa dibicarakan lagi.',
          b('Pemegang.') + ' Satu orang yang tahu bahwa ini tugasnya, dan punya waktu untuk itu.',
          b('Pemicu.') + ' Kejadian atau ukuran yang membuat semua sepakat menutup.') +
        p('Masing-masing menjaga hal berbeda. Batas waktu mencegah lupa. Pemegang mencegah pekerjaan jatuh diam-diam ke orang yang paling dekat. Pemicu mencegah perdebatan yang sama terulang, sebab syaratnya disepakati ketika kepala masih dingin.',
          'Untuk rumah warisan tadi: “Kosong sampai Desember. Si bungsu yang menjaga, biayanya dibagi tiga. Kalau sampai Desember tidak ada yang mau menempati, kita sewakan.” Rumahnya tetap kosong seperti sebelumnya. Hubungan ketiganya sudah berbeda.') +
        p('Perhatikan bahwa tidak satu pun dari ketiganya menuntut keyakinan. Kamu boleh ragu, boleh belum punya cukup data. Unsur itu justru dibuat untuk keadaan ragu. Mereka menyimpan keraguanmu di tempat yang aman, dengan alarm yang akan berbunyi pada waktunya, sehingga kamu bisa kembali bekerja tanpa memikulnya setiap hari.') },
      { id: 'perangkat', title: 'Bentuknya dalam pekerjaan perangkat lunak', body:
        p('Prinsip ini tidak hanya berlaku untuk seluruh aplikasi. Lihat di sekitar kodemu: fitur percobaan yang masih menyala untuk sebagian orang, cabang kode yang tidak pernah digabungkan, laporan malam yang dikirim ke alamat surel orang yang sudah keluar.',
          'Masing-masing dimulai dengan kata sementara. Sementara tanpa tanggal hampir selalu berarti selamanya, dengan pemilik yang makin kabur. Menambahkan tanggal kedaluwarsa pada fitur percobaan adalah versi kecil dari prinsip yang sama.') },
      { id: 'batas', title: 'Kapan boleh diam saja', body:
        p('Tidak semua hal pantas mendapat rapat. Berkas lama di laptopmu yang tidak berisi data orang dan tidak membebani siapa pun boleh tetap di sana. Kalau setiap benda kecil harus punya tanggal dan pemegang, kamu akan sibuk mengurus daftar.',
          'Gunakan saringan pendek: apakah diam di sini memberi pekerjaan, biaya, atau risiko kepada seseorang? Kalau tidak, tinggalkan. Kalau ya, orang itu berhak mendengar keputusannya diucapkan, sekalipun isinya tetap “biarkan”.',
          'Ada pula saat ketika menunda adalah langkah terbaik, misalnya karena informasi penting baru datang bulan depan. Bedanya terlihat jelas: kamu bisa menyebutkan apa yang sedang ditunggu.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w38-10-mitos-siapa-tahu-ramai-lagi',
    title: 'Mitos: “Siapa Tahu Nanti Ramai Lagi”',
    excerpt: 'Harapan tidak salah, tetapi server yang menyala tidak mengundang siapa pun. Cara membedakan harapan yang punya rencana dari kenangan yang dibayar bulanan.',
    tags: ['Harapan', 'Keputusan'],
    lead: 'Lapak barang bekas di kampusmu dulu penuh setiap akhir semester. Kipas angin, rak buku, dan kompor listrik berpindah tangan dalam hitungan jam. Kamu yakin itu bisa terjadi lagi. Pertanyaannya, lewat apa?',
    sections: [
      { id: 'terasa', title: 'Alasan harapan itu masuk akal', body:
        p('Kamu pernah melihatnya ramai dengan mata sendiri. Itu bukti bahwa kebutuhannya nyata. Mahasiswa tetap pindah kos setiap tahun, barang bekas tetap menumpuk, dan setiap angkatan membawa ribuan calon pengguna baru. Logikanya rapi: kebutuhan ada, alatnya ada, tinggal menunggu bertemu.',
          'Kita juga suka cerita kebangkitan. Lagu lama yang mendadak viral, warung tua yang kembali antre setelah diulas orang. Cerita seperti itu diingat karena jarang, sedangkan ribuan warung yang tetap sepi tidak pernah diceritakan.') },
      { id: 'tunggu', title: 'Menunggu tidak mengubah alasan orang pergi', body:
        p('Pengguna pindah karena sebab tertentu. Mungkin grup pesan lebih cepat dibalas. Mungkin penjual malas mengunggah lima foto. Selama sebab itu masih ada, orang baru yang datang akan mengalami hal yang sama dengan orang yang pergi.',
          'Malah keadaannya cenderung memburuk dengan sendirinya. Lapak yang barang terbarunya berumur delapan bulan membuat pengunjung baru pergi dalam hitungan detik. Penjual tidak mau mengunggah di tempat tanpa pembeli, pembeli tidak mau datang ke tempat tanpa barang. Aplikasi yang mempertemukan dua pihak sangat peka terhadap lingkaran ini, dan server yang menyala tidak bisa memutusnya.') +
        vs('Dua jenis harapan', 'Harapan yang menunggu', 'Harapan yang bekerja',
          ['“Siapa tahu ramai”', '“Kita coba saat wisuda”'],
          ['Tidak ada yang bertugas', 'Dua orang, enam jam per pekan'],
          ['Tidak ada batas', 'Sampai akhir Agustus'],
          ['Kabar baik ditunggu', 'Hasil diukur, lalu diputuskan']) +
        p('Angkatan baru pun tidak menolong sebanyak yang dibayangkan. Mereka bertanya kepada kakak tingkat, dan kakak tingkat menyebut tempat yang sekarang ramai. Kabar tentang lapakmu berhenti menular sejak orang terakhir berhenti menyebutnya. Tanpa seseorang yang sengaja memperkenalkannya lagi, setiap angkatan membuatnya makin asing.') },
      { id: 'harga', title: 'Yang dibayar tiap bulan', body:
        p('Kalau tidak ada rencana, yang kamu bayar adalah kenangan. Tidak ada yang memalukan dari itu. Orang menyewa gudang untuk menyimpan sepeda masa kecil. Masalahnya, menyimpan kenangan dalam bentuk server aktif adalah cara yang mahal dan berisiko. Data penjual ikut tersimpan. Pengunjung baru masih bisa menghubungi penjual yang sudah lulus tiga tahun lalu.',
          'Ada juga ongkos yang lebih sulit dilihat. Selama lapak lama masih “mungkin ramai lagi”, kamu menunda gagasan berikutnya. Tim kecil yang ingin membuat sesuatu untuk mahasiswa baru merasa tidak enak, sebab secara resmi tempatnya masih ada.') },
      { id: 'uji', title: 'Dua pertanyaan penguji', body:
        p('Ajukan keduanya kepada siapa pun yang mengucapkan kalimat itu, termasuk dirimu sendiri.') +
        ol(b('Apa yang akan kita lakukan tiga bulan ke depan supaya orang kembali?') + ' Jawaban yang dicari adalah kegiatan yang bisa difoto. Menempel poster di gedung wisuda termasuk. “Lebih aktif promosi” belum.',
          b('Siapa yang mengerjakannya, dan jam berapa?') + ' Kalau tidak ada yang mengangkat tangan, kamu sudah mendapat jawabannya.') +
        chat('Ketika harapan diuji', 'Nada bertanya tetap hangat. Yang tajam hanya pertanyaannya.',
          { who: 'Teman lama', text: 'Jangan ditutup dulu, siapa tahu ramai pas tahun ajaran baru.' },
          { who: 'Kamu', text: 'Boleh. Kita mau ngapain pas tahun ajaran baru, dan kamu bisa bantu hari apa?', me: true },
          { who: 'Teman lama', text: 'Hmm, aku sih sudah kerja di luar kota.' }) +
        p('Keheningan setelah pertanyaan itu bukan kegagalan. Kalian baru saja mengetahui bahwa yang tersisa adalah rasa sayang.') },
      { id: 'benar', title: 'Kapan harapannya berdasar', body:
        p('Ada keadaan ketika menunggu memang masuk akal.') +
        ul(b('Pemakaiannya musiman.') + ' Kalau grafik tahun lalu juga jatuh di bulan yang sama lalu naik lagi, tunggulah musimnya.',
          b('Ada kejadian yang sudah dijadwalkan.') + ' Kampus akan memakai lapak itu untuk bazar barang bekas mulai September, misalnya.',
          b('Sebab perginya sudah diperbaiki.') + ' Unggah barang yang dulu butuh lima foto kini cukup satu, dan kamu ingin memberi waktu.') +
        p('Kesamaannya, ada sesuatu yang bisa ditunjuk. Kamu menunggu kejadian tertentu dan akan tahu kalau ia tidak datang.') +
        p('Pastikan juga ada orang yang siap menyambut ketika kejadian itu datang. Bazar kampus lewat lapak tanpa ada yang membalas pertanyaan hanya akan menghasilkan ratusan orang kecewa pada pekan pertama.') },
      { id: 'simpan', title: 'Menyimpan kenangan dengan lebih murah', body:
        p('Kalau ternyata yang kamu rawat adalah kenangan, rawatlah sebagai kenangan. Ambil gambar layar halaman ramainya. Simpan kode sumbernya di repositori pribadi. Tulis satu halaman tentang bagaimana lapak itu lahir dan berapa barang yang pernah berpindah tangan, tanpa menyertakan nama penjual.',
          'Sebelum menyimpan, tutupi nama dan nomor penjual di gambar, cabut kata sandi dan kunci yang tertinggal di kode, lalu hapus data penjual yang sudah tidak diperlukan. Simpanan seperti itu jauh lebih kecil risikonya daripada server yang menyala, dan tidak menagih setiap tanggal lima. Kalau suatu hari kebutuhannya muncul lagi, kode dan pelajarannya masih ada. Memulai lagi dengan sengaja biasanya lebih berhasil daripada menunggu yang lama terbangun sendiri.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w38-11-beri-tanggal-pada-biarkan',
    title: 'Satu Kalimat yang Memberi Tanggal pada “Biarkan”',
    excerpt: 'Template satu kalimat untuk aplikasi yang nasibnya menggantung: tanggal, pemegang, dan ukuran. Dikerjakan pada contoh aplikasi tebengan kantor sampai selesai.',
    tags: ['Praktik', 'Keputusan'],
    lead: 'Rapat tentang aplikasi yang sepi sering berakhir dengan “kita lihat nanti”. Kamu bisa mengubahnya menjadi kesepakatan dengan satu kalimat, dan menulisnya hanya butuh lima menit.',
    sections: [
      { id: 'kalimat', title: 'Kalimatnya', body:
        anatomy('Tiga bagian, tiga penjaga', 'Ganti isi dalam kurung siku. Kalau satu bagian kosong, kalimatnya belum selesai.',
          ['Kita biarkan sampai [tanggal].', 'Mencegah lupa. Setelah hari itu, diam tidak lagi berlaku.'],
          ['Yang merawat [nama].', 'Mencegah pekerjaan jatuh diam-diam ke orang terdekat.'],
          ['Kalau sampai hari itu [ukuran] tidak tercapai, kita mulai menutupnya.', 'Mencegah debat yang sama terulang dari awal.']) +
        p('Bentuknya sengaja dibuat sebagai janji untuk menutup. Dengan begitu, yang membutuhkan alasan tambahan adalah kelanjutannya. Tanpa susunan ini, orang cenderung memperpanjang karena tidak ada yang mau menjadi pembawa kabar buruk.') },
      { id: 'contoh', title: 'Contoh: aplikasi tebengan kantor', body:
        p('Sebuah kantor punya aplikasi untuk berbagi tumpangan. Pengemudi menulis rute, rekan yang searah memesan kursi. Setelah aturan kerja dari rumah berubah, tumpangan yang dibuat tinggal sedikit. Ada yang ingin menutup, ada yang yakin akan ramai ketika kantor pindah gedung.',
          'Mari isi bagian demi bagian, dengan angka contoh.') },
      { id: 'tanggal', title: 'Langkah 1: pilih tanggal yang punya alasan', body:
        p('Tanggal yang baik menempel pada sebuah kejadian. Kantor pindah tanggal 1 April, dan orang butuh beberapa pekan untuk membentuk kebiasaan baru. Maka 31 Mei masuk akal. Kalau tidak ada kejadian apa pun, pakai tiga bulan. Cukup panjang untuk melihat perubahan, cukup pendek untuk tetap diingat.',
          'Tulis tanggalnya lengkap dengan tahun. “Akhir bulan Mei” punya banyak tafsir ketika pembacanya ingin menunda.') },
      { id: 'nama', title: 'Langkah 2: tulis satu nama yang setuju', body:
        p('Satu orang, dan ia hadir ketika kalimat itu ditulis. “Tim IT” tidak dihitung sebagai nama. Sepakati juga batas tugasnya, supaya yang memegang tidak merasa mendapat hukuman.') +
        table(['Termasuk', 'Tidak termasuk'],
          ['Menjaga aplikasi tetap bisa dibuka', 'Membuat fitur baru'],
          ['Menambal celah keamanan', 'Merombak tampilan'],
          ['Membalas pertanyaan dalam dua hari kerja', 'Berjaga malam'],
          ['Mencatat ukuran sebulan sekali', 'Mempromosikan sendirian']) +
        p('Kalau tidak ada seorang pun yang bersedia, berhentilah di langkah ini. Tidak ada perawat berarti pilihan membiarkan sebenarnya tidak tersedia.') },
      { id: 'ukuran', title: 'Langkah 3: ukuran yang tidak bisa ditawar nanti', body:
        p('Pilih satu ukuran yang membuktikan manfaat. Untuk aplikasi tebengan, jumlah orang yang membuka aplikasi kurang berarti. Yang membuktikan manfaat adalah perjalanan bersama yang benar-benar terjadi.') +
        vs('Mempertajam ukuran', 'Kabur', 'Bisa dicek',
          ['Lebih ramai', '40 tumpangan terisi di bulan Mei'],
          ['Banyak yang pakai', '25 orang berbeda memesan kursi'],
          ['Responsnya positif', '3 rute berjalan tiap pekan'],
          ['Masih dibutuhkan', '5 orang tanpa pilihan lain']) +
        p('Tentukan angkanya sekarang, sebelum hasilnya diketahui. Angka yang dipilih belakangan akan selalu kebetulan sudah tercapai. Kamu juga tidak perlu angka yang sempurna. Ambil angka yang membuat semua orang berkata, “Kalau segitu, ya memang layak dilanjutkan.”') +
        p('Pastikan ukurannya juga tidak mudah dicapai dengan cara curang yang tidak disengaja. Kalau yang dihitung adalah tumpangan yang dibuat, satu orang bersemangat bisa membuat empat puluh rute kosong. Tumpangan yang terisi lebih sulit dipalsukan, karena membutuhkan dua orang yang benar-benar berangkat bersama.') },
      { id: 'pasang', title: 'Langkah 4: pasang di kalender hari ini', body:
        p('Hasil akhirnya terbaca begini:') +
        quote('“Kita biarkan aplikasi tebengan sampai 31 Mei 2027. Yang merawat [nama], paling banyak setengah hari per bulan. Kalau di bulan Mei tidak ada 40 tumpangan terisi, kita mulai menutupnya pada bulan Juni.”') +
        p('Taruh di catatan yang bisa dibaca semua orang yang terlibat. Buat undangan kalender untuk 31 Mei dan masukkan kalimat itu ke dalam keterangannya, sehingga yang datang tidak perlu mengingat konteksnya.') +
        checks('Sebelum menutup laptop',
          'Tanggalnya lengkap dan terpasang di kalender lebih dari satu orang.',
          'Pemegangnya sudah menjawab setuju secara tertulis.',
          'Ukurannya bisa dihitung oleh orang yang tidak ikut rapat.',
          'Cara mengambil angkanya sudah dicoba sekali.') },
      { id: 'hari-h', title: 'Saat tanggalnya tiba', body:
        p('Buka catatannya, bandingkan angkanya, lalu jalankan kesepakatannya. Ukuran tercapai berarti kalian menulis kalimat baru dengan anggaran yang lebih layak. Tidak tercapai berarti mulai menutup.',
          'Perpanjangan boleh satu kali, dengan alasan baru yang belum diketahui waktu kalimat pertama ditulis. “Sayang” sudah diketahui sejak awal. Kantor yang pindahnya mundur dua bulan adalah alasan baru yang sah.',
          'Cara ini terlalu berat untuk skrip pribadi yang tidak menyimpan data siapa pun. Pakailah untuk hal yang melibatkan waktu, uang, atau data orang lain.') +
        p('Kalau angkanya nyaris tercapai, misalnya 37 dari 40, baca kembali alasan angka itu dipilih. Kesepakatan ini membantu kalian berpikir, jadi selisih kecil boleh dibicarakan. Yang perlu dihindari adalah menggeser ukuran diam-diam tanpa menuliskannya.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w38-12-yang-kamu-biarkan-terlalu-lama',
    title: 'Apa yang Masih Hidup karena Berat Ditutup?',
    excerpt: 'Panduan menengok domain, server kecil, dan proyek sampingan yang terus dibayar sambil lalu. Temukan apa yang membuatnya berat, lalu pilih satu untuk dibereskan.',
    tags: ['Refleksi diri', 'Keputusan'],
    lead: 'Buka riwayat pembayaran kartu atau dompet digitalmu, dan cari kata “perpanjangan”. Biasanya ada satu nama di sana yang membuatmu berpikir, oh iya, itu masih ada.',
    sections: [
      { id: 'daftar', title: 'Pertanyaan 1: Apa saja yang masih menyala?', body:
        p('Daftar dulu, tanpa menilai. Beberapa tempat yang sering menyembunyikan sesuatu:') +
        checks('Tempat untuk ditengok',
          'Domain yang diperpanjang otomatis setiap tahun.',
          'Server kecil dari masa belajar atau proyek teman.',
          'Aplikasi di toko yang tidak kamu perbarui setahun lebih.',
          'Akun pengembang, langganan alat, dan ruang penyimpanan.',
          'Grup, buletin, atau spreadsheet yang secara resmi masih kamu urus.') +
        p('Berhenti setelah sepuluh menit. Kalau daftarnya sudah lebih dari lima, kamu punya cukup bahan. Kalau kosong, cek lagi alamat surel lama yang dulu dipakai mendaftar.') },
      { id: 'berat', title: 'Pertanyaan 2: Apa yang membuatnya berat?', body:
        p('Pilih satu dari daftar tadi, yang paling lama kamu hindari. Lalu selesaikan kalimat ini: “Aku belum menutupnya karena...” Tulis tiga jawaban. Jawaban pertama biasanya sopan, yang ketiga biasanya benar.') +
        table(['Jawaban', 'Yang mungkin tersembunyi', 'Yang menolong'],
          ['“Siapa tahu butuh”', 'Takut menyesal', 'Simpan salinannya, matikan layanannya'],
          ['“Belum sempat”', 'Tidak tahu langkahnya', 'Tulis langkah pertama yang makan 15 menit'],
          ['“Tidak enak sama orangnya”', 'Percakapan yang dihindari', 'Kirim satu pesan jujur'],
          ['“Dulu bagus sekali”', 'Bangga dan rindu', 'Buat catatan kenangan, lalu lepaskan'],
          ['“Itu bukti aku bisa”', 'Harga diri', 'Tulis di portofolio dengan tahun yang benar']) +
        p('Tidak ada jawaban yang memalukan di tabel itu. Yang berguna adalah menyadari bahwa tiap jenis beban punya penolong yang berbeda. Orang yang terhalang rasa tidak enak tidak akan tertolong oleh panduan teknis, dan orang yang tidak tahu langkahnya tidak butuh nasihat tentang melepaskan.') },
      { id: 'andai', title: 'Pertanyaan 3: Kalau belum ada, apakah kamu akan memulainya?', body:
        p('Bayangkan hari ini domain itu belum terdaftar. Seseorang menawarkannya kepadamu, lengkap dengan servernya, tagihannya, dan surel yang harus dijawab. Apakah kamu akan menerimanya?',
          'Pertanyaan ini membuang bobot masa lalu dan menyisakan nilai hari ini. Kalau jawabannya ya, kamu menemukan sesuatu yang memang ingin dirawat, dan mungkin selama ini ia kurang mendapat perhatian. Kalau jawabannya tidak dengan cepat, perhatikan kecepatannya.',
          'Kalau jawabannya “tergantung”, lanjutkan kalimatnya. Tergantung apa? Sering kali di situlah syarat yang selama ini belum kamu ucapkan.') +
        p('Coba ajukan pertanyaan yang sama untuk sesuatu yang kamu sukai. Kalau jawabannya langsung ya, kamu jadi punya pembanding. Rasa “ya” yang sungguhan biasanya jelas, dan barang yang hanya mendapat “mungkin, sih” akan terlihat bedanya.') },
      { id: 'siapa', title: 'Pertanyaan 4: Siapa lagi yang terlibat?', body:
        quad('Mana yang dibereskan lebih dulu', 'Letakkan tiap barang dari daftarmu. Kotak yang disorot menanggung risiko orang lain tanpa mendapat perhatian.',
          ['Jarang kamu tengok', 'Sering kamu tengok'], ['Ada data orang', 'Hanya milikmu'],
          [['Bereskan dulu', 'Risiko tanpa penjaga.'], ['Rawat dengan anggaran', 'Masih ada yang bergantung.'], ['Hapus kapan saja', 'Tidak ada yang rugi.'], ['Nikmati', 'Hobi yang sehat.']], 0) +
        p('Proyek yang hanya memuat tulisanmu sendiri boleh menunggu bertahun-tahun. Ceritanya berubah ketika ada nama, nomor telepon, atau berkas orang lain di dalamnya. Mereka tidak ikut memilih untuk menunggu.') +
        p('Kalau sebuah barang sulit diletakkan, biasanya karena kamu tidak ingat apa isinya. Itu sudah cukup untuk menaruhnya di kotak yang disorot sampai kamu sempat memeriksanya.') },
      { id: 'baca', title: 'Membaca jawabanmu', body:
        ul(b('Alasanmu kebanyakan soal waktu.') + ' Coba bandingkan: berapa menit yang dibutuhkan untuk mematikan satu server, dan berapa kali kamu sudah memikirkannya? Memikirkan berulang kali sering lebih mahal.',
          b('Alasanmu kebanyakan soal orang.') + ' Pekerjaanmu berikutnya adalah percakapan, dan tidak ada alat teknis yang bisa menggantikannya.',
          b('Alasanmu kebanyakan soal dirimu.') + ' Ini yang paling manusiawi. Kemampuanmu tidak ikut terhapus bersama servernya.',
          b('Kamu tidak menemukan alasan apa pun.') + ' Selamat, kamu baru saja menemukan sesuatu yang bisa ditutup hari ini.') },
      { id: 'langkah', title: 'Satu langkah sebelum besok', body:
        p('Ambil satu barang, yang paling ringan. Orang sering memilih yang paling berat karena merasa bersalah, lalu berhenti di tengah jalan. Yang ringan memberi pengalaman menutup sesuatu sampai benar-benar selesai.',
          'Tulis satu dari tiga kalimat ini di sebelah namanya: “kututup tanggal [tanggal]”, “kurawat, dan ini alasannya”, atau “kutanya [nama] dulu”. Setelah itu berhenti. Kamu tidak perlu membereskan seluruh daftar malam ini.',
          'Hati-hati dengan perpanjangan otomatis domain. Kalau domain itu pernah dipakai untuk surel atau untuk masuk ke akun lain, pindahkan dulu semua akunnya. Orang lain bisa mendaftarkan domain yang kamu lepaskan, lalu menerima surel yang ditujukan ke sana. Untuk yang satu ini, membayar setahun lagi sambil berbenah adalah keputusan yang baik, asalkan kamu menuliskan alasannya.') },
    ],
  },
];
