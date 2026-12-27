import { p, ul, ol, b, quote, table, vs, checks, story, chat, quad, range, anatomy, receipt, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w19-07-arti-hampir-ketemu',
    title: 'Apa Arti “Hampir Ketemu” Saat Orang Sedang Menunggu',
    excerpt: 'Kalimat itu diucapkan dengan jujur dan didengar sebagai janji waktu. Begini cara menerjemahkannya menjadi keterangan yang bisa dipakai mengambil keputusan.',
    tags: ['Debugging', 'Komunikasi'],
    lead: 'Dua kata itu punya kekuatan aneh. Begitu terdengar, seluruh ruangan bersedia menunggu sedikit lagi, dan tidak ada yang bertanya sedikit itu berapa.',
    sections: [
      { id: 'stasiun', title: 'Dua kali, dengan nada yang sama', body:
        p('Bayangkan pemindai tiket di sebuah stasiun menolak semua tiket yang dibeli lewat aplikasi. Penumpang diperiksa satu per satu dengan daftar cetak. Kereta berikutnya berangkat empat puluh menit lagi.',
          'Rekanmu menatap layarnya. “Sebentar, hampir ketemu.” Kamu lega. Tujuh menit kemudian kamu bertanya lagi, dan jawabannya sama persis. Yang berbeda hanya satu hal, yang mungkin tidak kamu sadari: tadi ia mencurigai halaman tiket, sekarang ia mencurigai pembaca kodenya.',
          'Artinya dugaan pertama sudah gugur dan pencarian dimulai lagi dari titik lain. Dari tempat dudukmu, tidak ada tanda apa pun. Kalimat yang sama menutupi dua keadaan yang sangat berbeda.',
          'Bandingkan kalau ia berkata, “halaman tiket bersih, sekarang aku periksa pembaca kodenya”. Panjangnya hampir sama. Bedanya, kamu langsung tahu bahwa tujuh menit pertama sudah habis untuk satu dugaan, dan masih ada dugaan lain yang mengantre.') },
      { id: 'jujur', title: 'Ia tidak sedang berbohong', body:
        p('Orang yang mencari bug memang sering merasa dekat. Pencarian bekerja dengan petunjuk, dan setiap petunjuk baru membawa sensasi yang sama: ini dia. Kalau petunjuknya meleset, sensasi itu pindah ke petunjuk berikutnya tanpa berkurang.',
          'Ditambah lagi, kedekatan dalam pencarian tidak bisa dilihat dari luar maupun dari dalam. Saat mengecat pagar, kamu tahu tinggal tiga papan. Saat mencari sebab, kamu baru tahu jaraknya setelah sampai. Lima menit sebelum menemukan jawaban dan lima menit sebelum menemui jalan buntu terasa serupa.') +
        range('Dua jenis pekerjaan, dua jenis perkiraan', 'Angka contoh. Rentang pencarian lebar karena ujungnya memang belum diketahui.', 'menit', 120,
          { name: 'Mengembalikan versi, pernah dilatih', from: 5, to: 15 },
          { name: 'Memeriksa satu dugaan', from: 3, to: 15 },
          { name: 'Menemukan sebabnya', from: 5, to: 120, note: 'atau baru besok' }) +
        p('Jadi “hampir ketemu” adalah laporan yang jujur tentang perasaan. Kekeliruan terjadi pada orang yang mendengarnya sebagai jadwal, termasuk ketika pendengarnya adalah diri sendiri.') },
      { id: 'mahal', title: 'Mengapa salah dengar ini mahal', body:
        p('Selama semua orang percaya jawabannya tinggal sebentar, tidak ada alasan membahas jalan lain. Untuk apa repot mengembalikan versi kalau dua menit lagi beres? Dua menit itu lalu diperbarui berkali-kali, dan tiap perpanjangannya terasa kecil.',
          'Kalau di awal ada yang berkata, “kita akan mencari selama empat puluh menit sementara penumpang menumpuk”, hampir pasti ada yang keberatan. Empat puluh menit yang sama akan lolos tanpa perlawanan ketika datang dalam potongan “sebentar”.',
          'Di stasiun tadi, versi yang dipakai kemarin sore membaca semua tiket dengan baik. Fakta itu tersedia sejak menit pertama. Ia tidak dibicarakan karena jawabannya selalu terasa sudah di depan pintu.',
          'Ada satu akibat lagi yang jarang disadari. Petugas peron yang bertanya “masih lama?” akan menerima jawaban yang sama, lalu menyampaikannya kepada penumpang. Perasaan satu orang di depan layar berubah menjadi janji di pengeras suara.') },
      { id: 'terjemah', title: 'Menerjemahkan perasaan menjadi keterangan', body:
        p('Kamu tidak perlu melarang orang berkata “hampir ketemu”. Cukup jangan berhenti di situ. Tanyakan hal yang bisa dijawab dengan bukti.') +
        table(['Yang kamu dengar', 'Yang kamu tanyakan', 'Jawaban yang bisa dipakai'],
          ['“Hampir ketemu”', 'Apa yang sudah terbukti?', '“Tiket lama terbaca, tiket hari ini tidak”'],
          ['“Kayaknya di sini”', 'Apa yang akan menggugurkannya?', '“Kalau tiket uji di versi lama juga gagal”'],
          ['“Bentar lagi”', 'Pukul berapa kita berhenti?', '“Pukul 09.20, setelah satu percobaan ini”']) +
        p('Kalau yang sudah terbukti belum ada, kamu tetap mendapat informasi yang sangat berguna: jaraknya belum diketahui dan rencana mundur layak dijalankan sekarang.',
          'Cara bertanya ikut menentukan. “Kok belum ketemu juga?” membuat orang membela diri. “Apa yang sudah kita tahu pasti?” membuat orang membuka catatannya.',
          'Kamu juga bisa menuliskannya di papan bersama dengan dua kolom, yaitu terbukti dan dugaan. Setelah beberapa menit, siapa pun yang masuk ruangan bisa menilai sendiri seberapa jauh pencarian berjalan tanpa bertanya kepada orang yang sedang berpikir.') },
      { id: 'jujur-diri', title: 'Kalau kamu yang mengucapkannya', body:
        p('Suatu saat kamu sendiri yang berada di depan layar, dengan rasa hangat bahwa jawabannya tinggal satu berkas lagi. Rasa itu akan sangat meyakinkan. Coba ganti kalimatnya dengan tiga potong keterangan: dugaanmu, cara mengujinya, dan jam selesainya.') +
        quote('“Dugaanku pembaca kode memotong angka nol di depan. Aku uji dengan satu tiket. Pukul 09.20 aku lapor, ketemu atau tidak.”') +
        p('Kalimat ini sedikit lebih panjang, tetapi orang lain bisa mengambil keputusan dengannya. Pengatur bisa menyiapkan jalan mundur selama kamu menguji. Kalau pukul 09.20 dugaanmu gugur, tidak ada yang terkejut.',
          'Ada saat ketika “hampir ketemu” memang boleh dipercaya: sebabnya sudah bisa kamu munculkan dan hilangkan sesuka hati, dan yang tersisa hanya menulis perbaikannya. Pada titik itu kamu sebenarnya sudah tidak berkata hampir. Kamu bisa berkata, “sudah ketemu, ini buktinya”.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w19-08-kalimat-yang-diputar-ulang',
    title: 'Kalimat yang Sama, Tujuh Menit Kemudian',
    excerpt: 'Kamu mendengar “sebentar lagi” untuk kedua kalinya, dengan berkas berbeda di layar. Itu saat yang tepat untuk melihat jam dan mengubah percakapan.',
    tags: ['Debugging', 'Penanganan gangguan'],
    lead: 'Telingamu menangkap sesuatu yang familier. Kalimat barusan sudah pernah diucapkan, oleh orang yang sama, dengan keyakinan yang sama. Kamu melirik jam.',
    sections: [
      { id: 'momen', title: 'Bagaimana momen itu terdengar', body:
        p('Aplikasi pengemudi ojek di kotamu tidak menampilkan pesanan baru. Pengemudi berkumpul di pangkalan, sebagian mulai pulang. Kamu duduk di antara dua rekan yang sedang mencari.') +
        chat('Tujuh menit yang terulang', 'Kalimatnya kembar. Yang berubah hanya jam dan nama berkas di layar.',
          { who: '19.10 · Rekan', text: 'Sebentar, hampir ketemu.' },
          { who: '19.10 · Kamu', text: 'Oke, sip.', me: true },
          { who: '19.17 · Rekan', text: 'Sebentar, ini hampir ketemu.' },
          { who: '19.17 · Kamu', text: 'Yang tadi bagaimana?', me: true },
          { who: '19.17 · Rekan', text: 'Yang tadi ternyata bukan.' }) +
        p('Jawaban terakhir itu berharga, dan ia baru keluar karena kamu bertanya. Tanpa pertanyaan “yang tadi bagaimana?”, gugurnya dugaan pertama akan lewat begitu saja tanpa diketahui siapa pun.',
          'Kamu juga mendapat satu angka gratis. Satu dugaan memakan tujuh menit. Kalau di daftar masih ada tiga perubahan yang belum diperiksa, kamu bisa mengira sendiri seberapa jauh “sebentar” itu, tanpa memaksa rekanmu menjawab.') },
      { id: 'terjadi', title: 'Yang sebenarnya sedang berlangsung', body:
        p('Tim sedang melompat dari satu tersangka ke tersangka lain. Melompat memang bagian wajar dari mencari. Yang tidak wajar adalah melakukannya tanpa hitungan, sehingga setiap lompatan terasa sebagai yang pertama.',
          'Rekanmu juga berada dalam posisi yang sulit. Ia mendengar ruangan menunggu, ia ingin menenangkan, dan kalimat paling cepat yang tersedia adalah “hampir”. Kalau kamu bertanya “sudah belum?”, kamu sebenarnya sedang memesan kalimat itu.',
          'Sementara itu keadaan di pangkalan tidak menunggu lompatan kalian. Pengemudi yang pulang malam ini tidak akan kembali hanya karena sistemnya hidup sepuluh menit kemudian.',
          'Penumpang di sisi lain juga sudah membuka aplikasi sebelah. Kerugiannya terjadi sedikit demi sedikit, sehingga tidak ada satu saat pun yang cukup dramatis untuk membuat ruangan menoleh. Yang bisa menoleh lebih dulu adalah kamu, karena kamu baru saja mendengar kalimat yang sama dua kali.') },
      { id: 'tanda', title: 'Tanda bahwa pencarian sedang berputar', body:
        ul('Tersangka berganti, tetapi tidak ada catatan tentang kenapa yang sebelumnya dibebaskan.',
          'Berkas yang sama dibuka untuk kedua kalinya oleh orang berbeda.',
          'Kata “mungkin” dan “kayaknya” lebih sering terdengar daripada “barusan kucoba dan hasilnya”.',
          'Tidak ada yang bisa menyebut jam mulai mencari tanpa melihat riwayat percakapan.') +
        p('Satu tanda saja belum berarti apa-apa. Dua tanda sekaligus, ditambah kalimat yang terulang, sudah cukup alasan untuk menghentikan ruangan selama satu menit.',
          'Menghentikan di sini artinya mengangkat tangan dari papan ketik, lalu saling mendengar. Satu menit itu sering menemukan hal yang memalukan sekaligus melegakan, misalnya dua orang ternyata sudah membuktikan hal yang sama dari arah berbeda.') },
      { id: 'sepuluh', title: 'Yang kamu lakukan sekarang', body:
        p('Kamu tidak perlu menegur siapa pun. Kamu hanya perlu mengubah bentuk percakapan dari perasaan menjadi catatan.') +
        ol(b('Tulis dua jam itu.') + ' “19.10 menduga daftar pesanan. 19.17 menduga lokasi pengemudi.” Tampilkan di tempat yang terbaca bersama.',
          b('Tanyakan apa yang menggugurkan dugaan pertama.') + ' Jawabannya sering menjadi petunjuk bagi dugaan kedua.',
          b('Minta satu jam berhenti.') + ' “Kita beri dugaan ini sampai 19.25.” Sebutkan jamnya, jangan hanya lamanya.',
          b('Siapkan jalan lain sambil menunggu.') + ' Minta orang yang tidak sedang memegang dugaan memeriksa apakah versi kemarin masih bisa dinyalakan.',
          b('Kabari pangkalan.') + ' Pengemudi perlu tahu apakah sebaiknya menunggu atau pulang.') +
        p('Langkah keempat mengubah suasana paling banyak. Begitu jalan mundur sudah siap, berhenti mencari tidak lagi terasa seperti menyerah. Kalian tinggal memilih.',
          'Kalau tidak ada orang yang menganggur, kerjakan sendiri. Memeriksa versi kemarin tidak memerlukan pemahaman tentang sebabnya, jadi kamu bisa melakukannya sambil tetap mendengarkan ruangan dan melihat jam.') },
      { id: 'setelah', title: 'Ketika alarm 19.25 berbunyi', body:
        p('Ada tiga kemungkinan, dan ketiganya sudah punya kelanjutan. Kalau sebabnya terbukti dan perbaikannya kecil, bahas apakah memperbaiki lebih cepat daripada mundur. Kalau dugaannya gugur, jalankan jalan mundur. Kalau hasilnya setengah matang, misalnya “makin kuat tapi belum pasti”, perlakukan sebagai belum terbukti.',
          'Kemungkinan ketiga yang paling menggoda untuk diperpanjang. Boleh saja memberi tambahan, dengan dua syarat: hanya sekali, dan seseorang sudah menyebut berapa pengemudi yang terkena akibatnya selama tambahan itu.',
          'Satu catatan untuk dirimu. Kalau kamu mengenali rasa “satu berkas lagi” di kepalamu sendiri ketika rekanmu mengucapkannya, kamu tidak sedang mengatur. Kamu juga sedang mencari, dan ruangan itu perlu seseorang yang melihat jam.',
          'Setelah malam itu selesai, simpan catatan dua jam tadi. Ketika tim membahas kejadiannya, deretan dugaan yang gugur akan lebih berguna daripada ingatan bahwa “waktu itu hampir ketemu terus”.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w19-09-rasa-dekat-tanpa-ukuran',
    title: 'Rasa Dekat dengan Jawaban Tidak Bisa Jadi Ukuran',
    excerpt: 'Kenapa pencari bug hampir selalu merasa sebentar lagi sampai, dan bagaimana memisahkan yang sudah terbukti dari dugaan sebelum mengambil keputusan.',
    tags: ['Debugging', 'Cara berpikir'],
    lead: 'Pendaki yang tersesat sering yakin jalan setapak ada di balik punggungan berikutnya. Keyakinan itu membuatnya terus berjalan, dan kadang membuatnya makin jauh.',
    sections: [
      { id: 'punggungan', title: 'Punggungan berikutnya', body:
        p('Anjuran umum bagi orang yang tersesat di gunung adalah berhenti dulu. Ini terdengar berlawanan dengan naluri, apalagi ketika kamu merasa hampir mengenali tempatnya. Pohon itu seperti pernah kulihat. Suara air itu pasti sungai yang tadi.',
          'Setiap petunjuk terasa menguatkan, karena kamu sedang ingin dikuatkan. Yang tidak kamu punya adalah satu hal yang pasti, misalnya posisi di peta. Selama titik itu belum ada, rasa dekat dan rasa jauh sama-sama tidak mengatakan apa-apa tentang jarak sebenarnya.',
          'Pendaki yang berhenti lalu mencari satu titik pasti, misalnya puncak yang ia kenal atau percabangan yang tercatat, kehilangan beberapa menit. Sebagai gantinya ia tahu ke mana harus berjalan, atau tahu bahwa ia perlu kembali ke pos terakhir yang dikenalnya.') },
      { id: 'prinsip', title: 'Prinsipnya: pisahkan rasa dari bukti', body:
        p('Mencari sebab gangguan menaruhmu di gunung yang serupa. Ada tiga jenis hal di kepalamu, dan dalam keadaan tergesa ketiganya terdengar sama kuatnya:') +
        table(['Jenis', 'Contoh', 'Boleh dipakai untuk'],
          ['Terbukti', 'Nilai rapor dari kelas 7 tersimpan, kelas 8 ditolak', 'Mengambil keputusan'],
          ['Dugaan', 'Mungkin karena nama kelas baru', 'Memilih apa yang diuji berikutnya'],
          ['Rasa', 'Kayaknya sebentar lagi', 'Tidak dipakai, cukup disadari']) +
        p('Kolom kiri biasanya jauh lebih pendek daripada yang kamu kira. Coba tulis setelah dua puluh menit mencari. Kadang isinya hanya dua baris. Melihatnya di atas kertas sedikit menyakitkan, dan sesudah itu pilihan berikutnya menjadi lebih jelas.',
          'Contoh di tabel itu datang dari aplikasi nilai sekolah. Dari baris pertama saja kamu sudah bisa memberi tahu guru kelas 7 untuk terus bekerja. Dari baris kedua kamu belum bisa menjanjikan apa pun kepada guru kelas 8. Setiap jenis pernyataan membuka tindakan yang berbeda.') },
      { id: 'kenapa', title: 'Kenapa rasa dekat begitu meyakinkan', body:
        p('Pertama, setiap petunjuk baru membawa cerita yang utuh. Begitu melihat nama kelas mengandung tanda miring, kepalamu langsung menyusun alur dari tanda miring sampai nilai yang gagal tersimpan. Cerita yang utuh terasa seperti jawaban, walaupun belum diuji.',
          'Kedua, petunjuk yang gugur cepat terlupakan. Kamu tidak menghitung berapa kali merasa dekat hari ini. Kalau kamu mencatatnya, mungkin ada lima. Rasa yang kelima tetap datang dengan kekuatan penuh.',
          'Ketiga, ruangan ikut mendorong. Orang-orang menunggu kabar baik, dan mengatakan “belum tahu” terasa seperti gagal menjalankan tugas.',
          'Ketiga dorongan itu saling menguatkan. Cerita yang utuh memberimu bahan, lupa menghapus jejak kegagalannya, dan ruangan memberi hadiah berupa wajah lega setiap kali kamu mengucapkan “hampir”.') +
        dots('Seberapa kuat dasar tiap pernyataan', 'Gambaran untuk membandingkan, tanpa pengukuran. Makin ke bawah, makin layak dijadikan dasar keputusan.',
          ['“Feeling-ku di sini”', 1, 'Belum ada yang diperiksa.'],
          ['“Kodenya memang aneh di sini”', 2, 'Aneh belum tentu penyebab.'],
          ['“Waktunya cocok dengan rilis”', 3, 'Kuat untuk mundur, lemah untuk memperbaiki.'],
          ['“Bisa kumunculkan dan kuhilangkan”', 5, 'Sebabnya terbukti.']) },
      { id: 'pakai', title: 'Cara memakainya di tengah gangguan', body:
        p('Ajukan dua pertanyaan pendek kepada siapa pun yang sedang mencari, termasuk dirimu. Apa yang sudah terbukti? Apa yang masih dugaan? Dengarkan apakah jawabannya berisi percobaan atau berisi pendapat.',
          'Setelah itu, sepakati batas waktu berdasarkan kolom kiri. Kalau sudah ada bukti yang menyempitkan masalah sampai ke satu bagian, sedikit tambahan waktu mungkin sepadan. Kalau kolom kirinya kosong, tambahan waktu hanya membeli harapan.',
          'Perhatikan baris ketiga pada gambar di atas. Kecocokan waktu dengan sebuah rilis belum menjelaskan mekanismenya, sehingga belum cukup untuk menulis perbaikan. Untuk memutuskan mundur, ia sudah kuat. Tiap keputusan memerlukan kadar bukti yang berbeda, dan keputusan yang mudah dibatalkan memerlukan bukti lebih sedikit.',
          'Mengembalikan versi termasuk yang mudah dibatalkan, selama bentuk datanya sama. Kalau ternyata dugaanmu salah, kamu bisa menaikkan versi baru lagi. Mengubah data langsung di server utama kebalikannya, dan pantas menunggu sampai kolom kirinya kuat.') },
      { id: 'batas', title: 'Firasat tetap punya tempat', body:
        p('Prinsip ini tidak menyuruhmu membuang intuisi. Orang yang sudah lama merawat suatu sistem sering menunjuk tempat yang benar pada tebakan pertama. Firasat seperti itu lahir dari banyak kejadian, dan bodoh kalau diabaikan.',
          'Tempat yang tepat untuk firasat adalah menentukan urutan pemeriksaan. Biarkan ia memilih dugaan mana yang diuji lebih dulu. Jangan biarkan ia menentukan berapa lama guru harus menunggu untuk mengisi nilai.',
          'Pada hari tenang, batasnya boleh lebih longgar. Mengikuti rasa penasaran selama satu sore bisa mengajarimu banyak tentang sistem. Tidak ada yang berdiri di belakangmu sambil memegang rapor yang harus dibagikan besok pagi.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w19-10-mitos-tanggung-berhenti',
    title: 'Mitos: “Tanggung, Sudah Sejauh Ini”',
    excerpt: 'Dua puluh menit yang sudah lewat terasa seperti modal yang sayang dibuang. Timbang menit berikutnya saja, dan lihat kapan bertahan memang pilihan yang benar.',
    tags: ['Pengambilan keputusan', 'Debugging'],
    lead: 'Pernah menunggu angkot terlalu lama lalu menolak naik ojek karena “sayang, sudah nunggu setengah jam”? Setengah jam itu hilang di kedua pilihan. Yang masih bisa kamu atur hanya sisanya.',
    sections: [
      { id: 'terasa', title: 'Kenapa berhenti terasa seperti membuang', body:
        p('Kamu sudah menelusuri tiga berkas, menghafal alurnya, dan menyingkirkan dua dugaan. Lalu seseorang mengusulkan kembali ke versi kemarin. Reaksi pertamamu mungkin kesal. Kalau mundur sekarang, semua usaha tadi untuk apa?',
          'Perasaan ini manusiawi dan ada di mana-mana. Orang menyelesaikan makanan yang tidak enak karena sudah dibayar. Orang bertahan menonton film yang membosankan karena sudah setengah jalan. Usaha yang sudah keluar meminta ditebus.',
          'Di ruang gangguan, dorongannya lebih kuat lagi karena jawabannya terasa dekat. Berhenti pada saat merasa dekat seperti pulang dari antrean ketika tinggal dua orang di depanmu.',
          'Ada juga soal gengsi yang jarang diakui. Kamu sudah berkata akan menemukannya. Berhenti sebelum ketemu terasa seperti menarik ucapan di depan orang yang tadi mempercayaimu.') },
      { id: 'biaya', title: 'Tagihan dari kata “tanggung”', body:
        p('Contohnya aplikasi pesan antar galon air. Pesanan tidak masuk ke depot sejak pukul delapan. Pada pukul setengah sembilan ada yang mengusulkan mundur, dan tim menjawab “tanggung”. Berikut yang ikut terbayar selama tambahan setengah jam.') +
        receipt('Setengah jam tambahan', 'Isian contoh. Tidak ada satu pun baris yang muncul di layar para pencari.', 'lebih mahal daripada usaha yang ingin diselamatkan',
          ['Pesanan pagi', 'pindah ke depot sebelah'],
          ['Kurir', 'menganggur di jam ramai'],
          ['Admin depot', 'mencatat dari telepon'],
          ['Kepercayaan pelanggan', 'susah ditaksir'],
          ['Penyebab', 'masih belum ketemu']) +
        p('Yang ingin diselamatkan adalah dua puluh menit kerja beberapa orang. Yang dikeluarkan adalah pagi milik banyak orang lain. Kalau dibandingkan berdampingan, hampir tidak ada yang akan memilihnya dengan sengaja.',
          'Itulah sebabnya “tanggung” berbahaya. Ia membuat pilihan besar terlihat seperti kelanjutan biasa. Tidak ada yang merasa sedang memutuskan apa-apa, padahal setiap menit bertahan adalah keputusan juga.') },
      { id: 'sebagai-ganti', title: 'Yang layak ditimbang hanya menit berikutnya', body:
        p('Bayangkan kamu baru masuk ruangan sekarang, tanpa tahu apa yang sudah dilakukan. Di depanmu ada dua pilihan: mencari dengan bekal petunjuk yang ada, atau mundur dengan jalan yang tersedia. Mana yang lebih cepat membuat pesanan masuk ke depot?',
          'Trik “baru masuk ruangan” ini berguna karena ia mempertahankan pengetahuan dan membuang rasa sayang. Petunjuk yang sudah kamu kumpulkan tetap ikut dihitung. Lelahmu tidak.',
          'Dan usaha tadi sebetulnya tidak terbuang. Dugaan yang sudah gugur tetap gugur. Tulis tiga baris tentang apa yang sudah kamu periksa, lalu mundur. Nanti siang kamu melanjutkan dari titik itu, dengan kepala lebih dingin dan tanpa admin depot yang menelepon.',
          'Kalau sulit membayangkan diri sebagai pendatang baru, pinjam pendatang sungguhan. Ceritakan keadaannya dalam tiga kalimat kepada rekan yang belum terlibat, lalu tanyakan apa yang akan ia lakukan. Ia tidak punya modal yang harus ditebus.') +
        quote('“Sudah kuperiksa: antrean pesan kosong, depot bisa masuk, pesanan tersimpan. Belum kuperiksa: pengirim notifikasi. Kita mundur dulu, kulanjutkan pukul sebelas.”') },
      { id: 'ucapan', title: 'Cara mengusulkan berhenti tanpa melukai', body:
        p('Orang yang sedang mencari mendengar usul berhenti sebagai penilaian atas kemampuannya. Kamu bisa mengurangi itu dengan memilih kata.') +
        vs('Usul yang sama, terdengar berbeda', 'Mengundang bantahan', 'Mudah diterima',
          ['Sudah lama, berhenti saja', 'Kita simpan temuanmu, lalu mundur'],
          ['Kamu nggak ketemu-ketemu', 'Sebabnya bisa kita kejar nanti siang'],
          ['Kan sudah kubilang mundur', 'Mana yang lebih cepat dari menit ini?']) +
        p('Kalau batas waktunya sudah disepakati sejak awal, usul itu bahkan tidak perlu diucapkan. Alarm yang mengatakannya, dan alarm tidak punya nada menyindir.',
          'Setelah layanan pulih, akui kerjanya secara terbuka. Menyebut dugaan yang sudah disingkirkan seseorang membuat orang itu lebih ringan melepas pencarian pada kesempatan berikutnya.') },
      { id: 'benar', title: 'Kapan “tanggung” memang alasan yang sah', body:
        p('Kadang usaha yang sudah keluar benar-benar mengubah hitungan menit berikutnya. Kalau sebabnya sudah terbukti dan perbaikannya sudah lolos uji, tinggal menaikkannya dua menit lagi, melanjutkan bisa lebih cepat daripada mundur yang butuh sepuluh menit. Alasannya tetap menit berikutnya. Kebetulan saja jawabannya “teruskan”.',
          'Ada juga keadaan ketika berhenti di tengah lebih berbahaya daripada menyelesaikan. Pemindahan data yang sudah berjalan separuh, misalnya, belum tentu aman ditinggalkan. Periksa dulu apakah langkahnya bisa dihentikan atau diulang tanpa merusak.',
          'Bedanya mudah dikenali dari kalimatnya. “Tinggal dua menit, karena ujinya sudah lolos” berbicara tentang yang akan datang. “Sayang, sudah dua puluh menit” berbicara tentang yang sudah lewat. Saat gangguan berikutnya datang, dengarkan ke arah mana alasanmu menghadap.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w19-11-batas-waktu-mencari',
    title: 'Pasang Alarm Sebelum Mulai Mencari Penyebab',
    excerpt: 'Batas waktu yang disepakati di awal membuat keputusan berhenti jauh lebih ringan. Ikuti contohnya pada aplikasi absensi sekolah yang macet pagi hari.',
    tags: ['Penanganan gangguan', 'Manajemen waktu'],
    lead: 'Keputusan paling sulit dibuat ketika kamu sedang asyik. Karena itu, buatlah keputusan berhenti sebelum asyiknya dimulai, lalu titipkan kepada alarm.',
    sections: [
      { id: 'kasus', title: 'Kasusnya: absensi pukul 06.50', body:
        p('Sebuah sekolah memakai aplikasi absensi di gerbang. Pagi ini pemindainya berputar terus tanpa hasil. Bel masuk pukul 07.15. Dua guru piket mencatat nama dengan pulpen, dan barisan siswa sudah sampai ke trotoar.',
          'Semalam ada versi baru. Versi sebelumnya masih tersimpan, tetapi rekanmu yakin bisa menemukan masalahnya dengan cepat. Kamu tidak perlu memilih antara percaya kepadanya dan mundur saat itu juga. Kamu bisa memberinya waktu yang punya ujung.',
          'Kepala sekolah sudah bertanya lewat pesan. Kamu menjawab bahwa pukul 07.00 absensi akan jalan lagi atau dipastikan memakai kertas sampai bel. Jawaban itu hanya bisa diberikan karena kamu tahu kapan pencarian akan berhenti.') },
      { id: 'panjang', title: 'Langkah 1: tentukan panjangnya', body:
        p('Mulai dari sepuluh menit, lalu geser berdasarkan siapa yang menunggu dan seberapa mudah kamu mundur.') +
        table(['Keadaan', 'Contoh batas', 'Alasannya'],
          ['Banyak orang tertahan, jalan mundur siap', '0 sampai 5 menit', 'Mundur sekarang hampir selalu menang'],
          ['Sebagian tertahan, ada jalan darurat', '10 menit', 'Cukup untuk satu atau dua dugaan'],
          ['Sedikit yang kena dan bisa menunggu', '30 menit', 'Tekanannya rendah, bukti lebih berguna'],
          ['Data sedang rusak', '0 menit', 'Hentikan dulu penulisannya']) +
        p('Angka itu titik awal, silakan sesuaikan dengan timmu. Untuk absensi, siswa sudah meluber ke jalan dan versi lama siap. Kamu memilih lima menit.',
          'Kamu bisa saja memilih nol dan langsung mundur. Itu juga keputusan yang baik. Lima menit di sini dipakai sebagai waktu menyiapkan versi lama, sehingga pencariannya hampir tidak menambah tunggu.') },
      { id: 'ucapkan', title: 'Langkah 2: ucapkan dan pasang', body:
        p('Batas waktu yang hanya ada di kepalamu tidak mengikat siapa pun. Ucapkan, sebut jamnya, dan sebut apa yang terjadi kalau jam itu lewat.') +
        anatomy('Satu kalimat pembuka', 'Potongan ketiga yang paling sering tertinggal, dan justru itu yang membuat batasnya punya arti.',
          ['Kita cari sampai 06.57.', 'Jam selesai. Lebih jelas daripada “lima menit”, yang mulainya bisa diperdebatkan.'],
          ['Kamu pegang pemindai, aku pegang jam.', 'Pembagian. Yang mencari tidak perlu memikirkan waktu.'],
          ['Kalau belum terbukti, kita kembali ke versi kemarin.', 'Rencana sesudahnya, disetujui saat semua masih tenang.']) +
        p('Lalu pasang alarm dengan suara yang terdengar semua orang. Kalau timmu tersebar, minta satu orang menulis “waktu habis” di grup pada jam itu. Notifikasi di ponsel yang disenyapkan tidak dihitung.',
          'Selama lima menit itu, orang yang tidak mencari menyiapkan jalan mundur sampai tinggal satu perintah lagi.',
          'Persiapan paralel ini yang membuat batas waktu benar-benar murah. Kalau persiapannya baru dimulai saat alarm berbunyi, batas lima menit akan berubah menjadi dua belas, dan orang akan berkata alarmnya tidak ada gunanya.') },
      { id: 'bunyi', title: 'Langkah 3: satu kalimat saat alarm berbunyi', body:
        p('Pukul 06.57 alarm berbunyi. Semua tangan berhenti. Tiap orang menjawab satu pertanyaan dengan satu kalimat: apa yang sudah terbukti?') +
        ul('“Terbukti: pemindai mengirim data, servernya menerima, tetapi balasannya tidak kembali.”',
          '“Belum terbukti: kenapa balasannya tertahan.”') +
        p('Rekanmu sudah menyempitkan masalah, dan itu kemajuan yang nyata. Namun sebabnya belum terbukti. Sesuai kesepakatan, versi kemarin dinyalakan, satu siswa mencoba memindai kartunya, dan barisan mulai bergerak. Catatan tadi disimpan untuk dilanjutkan setelah bel.',
          'Kalau jawabannya “terbukti, perbaikannya satu pengaturan, dan sudah kucoba di server uji”, kamu boleh memilih memperbaiki. Batas waktu menyuruhmu memutuskan. Isi keputusannya tetap mengikuti bukti.',
          'Tahan juga keinginan untuk berdebat pada saat ini. Kalimat kedua, ketiga, dan seterusnya biasanya berisi teori. Teorinya boleh bagus, tetapi tempatnya di catatan, sementara di gerbang masih ada anak yang berdiri di pinggir jalan.') },
      { id: 'tepati', title: 'Langkah 4: jaga supaya alarmnya dipercaya', body:
        p('Alarm pertama yang diabaikan akan membuat alarm berikutnya tidak berarti. Kalau memang ada alasan kuat, beri perpanjangan sekali saja, lebih pendek dari yang pertama, dan tulis alasannya.',
          'Metode ini kurang cocok ketika tidak ada jalan mundur dan tidak ada jalan darurat. Berhenti mencari di sana tidak menghasilkan apa-apa. Pakai alarm sebagai titik lapor: setiap sepuluh menit bandingkan temuan, ganti pembagian dugaan, atau panggil bantuan.') +
        checks('Kartu batas waktu',
          'Jam selesai disebut dengan angka (kata “sebentar” tidak dihitung)',
          'Rencana setelah waktu habis sudah disetujui',
          'Alarm terdengar atau terbaca oleh semua orang',
          'Ada yang menyiapkan jalan mundur selama pencarian',
          'Saat berbunyi, tiap orang menyebut apa yang terbukti',
          'Perpanjangan paling banyak satu kali, dengan alasan tertulis',
          'Temuan disimpan sebelum mundur') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w19-12-sebentar-yang-paling-lama',
    title: '“Sebentar” Paling Lama yang Pernah Kamu Ucapkan',
    excerpt: 'Bandingkan perkiraanmu dengan jam yang sebenarnya, lalu cari tahu apa yang biasanya membuatmu berhenti. Lima pertanyaan jujur tentang waktu mencari.',
    tags: ['Refleksi', 'Manajemen waktu'],
    lead: '“Sebentar lagi makan, ini tinggal dikit.” Lalu nasinya dingin, lampu dapur sudah mati, dan kamu masih di berkas yang sama. Hampir semua programmer punya versi ceritanya sendiri.',
    sections: [
      { id: 'cari', title: 'Temukan satu kejadian yang punya jejak jam', body:
        p('Pilih satu kali ketika kamu berkata sebentar dan ternyata lama. Tidak perlu gangguan besar. Bisa tugas akhir yang mendadak gagal dikompilasi, atau halaman yang tampil miring di satu ponsel.',
          'Cari jejak jamnya: pesan yang kamu kirim, waktu penyimpanan berkas, riwayat perubahan kode, atau jam pesanan makan malam yang akhirnya kamu buat. Dua titik cukup, yaitu saat kamu berkata “sebentar” dan saat kamu benar-benar berhenti.',
          'Jangan memilih kejadian yang paling memalukan. Pilih yang paling biasa. Kebiasaan lebih mudah terlihat di hari biasa.',
          'Kalau jejaknya tidak ada, pakai pengalaman yang masih segar dari pekan terakhir dan beri tanda bahwa angkanya hanya ingatan. Hasilnya kurang tajam, tetapi masih cukup untuk menjawab pertanyaan di bawah.') },
      { id: 'tanya', title: 'Lima pertanyaan', body:
        ol(b('Berapa lama menurutmu saat itu, dan berapa lama nyatanya?') + ' Tulis kedua angkanya berdampingan.',
          b('Berapa kali dugaanmu berganti?') + ' Hitung tersangka yang kamu ingat, termasuk yang konyol.',
          b('Siapa yang menunggu, dan apa yang mereka dengar darimu?') + ' Rekan, keluarga, pelanggan, atau dirimu yang seharusnya tidur.',
          b('Apa yang akhirnya membuatmu berhenti?') + ' Jawabannya muncul, orang lain menegur, atau tenagamu habis.',
          b('Kapan kamu sebenarnya sudah tahu bahwa sebaiknya berhenti?') + ' Biasanya ada satu saat kecil ketika kamu tahu, lalu melanjutkan juga.') +
        p('Pertanyaan kelima layak mendapat waktu paling banyak. Jarak antara tahu dan berhenti adalah bagian yang bisa kamu ubah.',
          'Coba ingat apa yang kamu katakan pada dirimu di jarak itu. “Satu percobaan lagi.” “Besok pasti lupa.” “Malu kalau belum selesai.” Kalimat itu biasanya selalu sama dari kejadian ke kejadian, dan mengenalinya lebih awal sudah setengah pertolongan.') },
      { id: 'berhenti', title: 'Apa kata cara berhentimu', body:
        table(['Yang menghentikanmu', 'Yang mungkin ditunjukkannya', 'Bantuan yang cocok'],
          ['Jawabannya muncul', 'Kamu beruntung, atau memang gigih. Sulit dibedakan', 'Catat lamanya, supaya kegigihan punya harga'],
          ['Orang lain menegur', 'Kamu perlu mata dari luar saat tenggelam', 'Minta ditegur pada jam yang disebut di awal'],
          ['Tenaga habis', 'Tubuhmu menjadi satu-satunya rem', 'Alarm yang berbunyi sebelum lelah'],
          ['Tenggat lewat', 'Kamu berhenti karena sudah terlambat', 'Pasang batas jauh sebelum tenggat']) +
        p('Baris pertama paling licin. Setiap kali pencarian panjang berakhir dengan jawaban, kepalamu mencatat bahwa bertahan itu berhasil. Hari-hari ketika kamu bertahan dan tetap tidak menemukan apa-apa jarang masuk catatan yang sama.',
          'Perhatikan pula siapa yang menegurmu, kalau ada. Orang yang berani berkata “sudah, makan dulu” sering kali juga orang yang tepat untuk menjaga jam ketika kamu menangani gangguan sungguhan.') },
      { id: 'peta', title: 'Letakkan kejadianmu di peta', body:
        p('Mencari lama tidak selalu buruk. Yang menentukan adalah siapa yang menunggu dan apakah ada jalan lain.') +
        quad('Lama mencari, dilihat dari siapa yang menunggu', 'Kotak yang disorot adalah tempat “sebentar” paling banyak menimbulkan rugi.',
          ['Tidak ada yang menunggu', 'Ada yang menunggu'], ['Ada jalan lain', 'Tidak ada jalan lain'],
          [['Boleh berlama-lama', 'Anggap belajar'], ['Berhenti, pakai jalan lain', 'Lanjutkan nanti'], ['Atur tenagamu', 'Tidur dulu juga boleh'], ['Cari, sambil memberi kabar', 'Minta bantuan lebih awal']], 1) +
        p('Letakkan kejadianmu tadi di salah satu kotak. Kalau jatuh di kiri atas, maafkan dirimu, mungkin malam itu kamu malah belajar banyak. Kalau jatuh di kanan atas, tanyakan kenapa jalan lainnya tidak terpikir saat itu.',
          'Jawabannya bisa bermacam-macam. Mungkin kamu tidak tahu jalan itu ada, mungkin kamu tahu tetapi merasa memakainya berarti kalah, atau mungkin tidak ada yang bertanya. Masing-masing membutuhkan perbaikan yang berbeda, dan hanya kamu yang bisa membedakannya.') },
      { id: 'langkah', title: 'Eksperimen untuk pencarian berikutnya', body:
        p('Setiap kali akan mencari sebab sesuatu, tulis dulu satu angka tebakan. “Kira-kira lima belas menit.” Sesudahnya tulis angka sebenarnya di sampingnya. Lakukan sampai kamu punya sepuluh pasang.',
          'Kamu akan mendapat sesuatu yang jarang dimiliki orang, yaitu gambaran tentang seberapa jauh “sebentar” versimu dari kenyataan. Mungkin nyatanya selalu dua kali lipat. Mungkin tebakanmu bagus untuk tampilan dan kacau untuk urusan jaringan.',
          'Gunanya tidak berhenti pada mengenal diri. Lain kali ketika seseorang bertanya “berapa lama lagi?”, kamu bisa menjawab dengan lebih jujur: “Perasaanku lima menit. Biasanya nyatanya dua kali itu. Kalau pukul sepuluh belum terbukti, kita pakai cara lain.”',
          'Orang yang menunggumu di ujung sana barangkali tidak keberatan dengan angka yang lebih besar. Yang melelahkan adalah menunggu angka yang terus diperbarui.') },
    ],
  },
];
