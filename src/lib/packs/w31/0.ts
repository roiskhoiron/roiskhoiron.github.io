import { p, ul, ol, b, c, pre, table, vs, checks, story, chat, range, stack, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w31-prolog-sementara-dulu-nanti-dirapikan',
    title: '“Sementara Dulu, Nanti Dirapikan”',
    excerpt: 'Satu angka yang ditulis dalam lima detik, tiga tahun yang tenang, lalu depot kedua dibuka. Prolog tentang jalan pintas dan catatan yang menyertainya.',
    tags: ['Utang teknis', 'Kebiasaan kerja'],
    lead: 'Tidak ada yang berbohong ketika mengucapkan kalimat itu. Pada saat diucapkan, “nanti” benar-benar terasa dekat, kira-kira hari Selasa. Tiga tahun kemudian, Selasa itu belum juga datang.',
    sections: [
      { id: 'kalimat', title: 'Kalimat paling jujur di ruang kerja', body:
        p('Lihat sekeliling rumahmu. Barangkali ada kursi yang diganjal lipatan kardus, atau kabel yang ditempel lakban sejak acara keluarga tahun lalu. Semuanya dipasang dengan niat baik dan rencana yang jelas. Lalu benda itu berfungsi, dan karena berfungsi, ia berhenti terlihat.',
          'Kode mengalami hal yang sama. Kamu menulis sesuatu yang cukup untuk hari ini, menambahkan kata “sementara”, dan bermaksud kembali. Tulisan ini mengikuti satu baris semacam itu, dari hari ia ditemukan sampai hari ia akhirnya punya keterangan yang layak. Ada enam gagasan di sepanjang jalan, dan semua angkanya contoh.') +
        story('Jalan yang akan kita lewati', 'Setiap titik punya artikel lanjutannya sendiri.',
          { at: '1', title: 'Komentar yang berulang tahun', text: 'Satu baris “sementara” berumur tiga tahun.' },
          { at: '2', title: '“Minggu depan pasti sempat”', text: 'Tugasnya tidak dilupakan. Ia selalu kalah.', mood: 'down' },
          { at: '3', title: 'Jalan pintas jadi fondasi', text: 'Bagian lain sudah berdiri di atasnya.', tag: 'paling mahal', mood: 'down' },
          { at: '4', title: 'Menghitung umur', text: 'Satu sore untuk melihat semuanya sekaligus.', tag: 'titik balik' },
          { at: '5', title: 'Tanggal dan pemilik', text: 'Catatan yang bisa ditagih.', mood: 'up' },
          { at: '6', title: 'Pintasan yang jujur', text: 'Papan penunjuk untuk orang berikutnya.', mood: 'up' }) },
      { id: 'temuan', title: 'Lima detik yang berumur tiga tahun', body:
        p('Aplikasinya mengantar galon air. Depot kedua akan dibuka di seberang sungai, dan kamu diminta menambahkan pilihan depot. Kamu mencari kata itu di dalam kode dan menemukan satu baris:') +
        pre('depotId = 1 // TODO: sementara, nanti ambil dari alamat pelanggan') +
        p('Orang malas, pikirmu. Lalu ' + c('git blame') + ' menampilkan namamu sendiri.',
          'Ingatannya pelan-pelan kembali. Sore itu kurir harus memakai aplikasinya besok pagi, dan depotnya memang cuma satu. Angka 1 butuh lima detik. Aturan pemilihan depot butuh dua hari. Siapa pun akan memilih lima detik.',
          'Jadi keputusannya wajar. Yang aneh adalah tiga tahun sesudahnya. Rekan-rekanmu pasti pernah melewati baris itu, dan tidak satu pun bertanya. Kata “sementara” terdengar seperti ada orang yang sedang mengurusnya, sehingga penulis dan pembaca sama-sama tenang. Di grup kerja, bagian operasional bertanya, “Tinggal tambah pilihan, kan?” Kamu mengetik “iya”, lalu menghapusnya.') },
      { id: 'kalah', title: 'Kamu ternyata tidak lupa', body:
        p('Penjelasan yang paling mudah adalah lupa. Kamu membuka buku catatan dari tahun itu untuk memastikan, dan tugasnya ada di sana. Pekan pertama tertulis. Pekan kedua tertulis lagi. Pekan ketiga bahkan diberi tanda seru. Pekan keempat hilang, tanpa coretan.',
          'Setiap pekan ia bertanding dan kalah. Lawannya kurir yang tidak bisa masuk, struk yang salah cetak, promo yang harus tayang. Di belakang setiap lawan berdiri seseorang yang menunggu. Di belakang tugas merapikan tidak ada siapa-siapa, sebab aplikasinya berjalan baik.',
          'Pengingat keempat tidak akan mengubah hasilnya. Yang bisa mengubahnya adalah seseorang yang peduli kalau tugas itu batal, atau keputusan sadar untuk mencoretnya. Kita sering memperlakukan “nanti” sebagai urusan ingatan, padahal ia urusan siapa yang dirugikan dan apakah orang itu tahu.') },
      { id: 'fondasi', title: 'Barisnya diam, sekelilingnya tidak', body:
        p('Rekanmu punya usul yang masuk akal: ganti saja angka satunya. Kamu mencoba dengan depot 2, membuat satu pesanan, lalu membuka halaman stok. Galon di depot 1 yang berkurang.',
          'Halaman stok ternyata tidak pernah membaca nomor depot. Penulisnya melihat aplikasi dengan satu depot dan menghitung semuanya sebagai satu gudang. Laporan setoran begitu juga. Ongkos kirim diukur dari satu titik yang ditulis langsung. Nomor nota berurutan tanpa tanda depot.') +
        stack('Yang menumpang di atas angka satu', 'Hanya lapisan terbawah yang punya TODO. Penulis lapisan lain tidak merasa sedang memotong jalan.',
          { name: 'Nomor nota', does: 'Satu urutan untuk semua.', without: 'dua depot mencetak nomor kembar' },
          { name: 'Ongkos kirim', does: 'Jarak dari satu titik.', without: 'pelanggan seberang sungai ditagih keliru' },
          { name: 'Stok dan setoran', does: 'Dihitung sebagai satu gudang.', without: 'galon berkurang di tempat yang salah' },
          { name: 'depotId = 1', does: 'Lima detik, tiga tahun lalu.', without: 'semua yang di atas harus ditinjau' }) +
        p('Inilah alasan jalan pintas menjadi mahal tanpa pernah berubah. Harganya mengikuti jumlah kode yang mulai mempercayainya, dan kode itu ditulis oleh orang yang tidak tahu bahwa mereka sedang percaya pada sesuatu. Pekerjaan dua hari sudah tumbuh menjadi sesuatu yang belum bisa kamu sebut ukurannya.',
          'Perhatikan juga bahwa mencari kata “depot” tidak akan menemukan mereka. Berkas yang paling bermasalah justru yang tidak pernah menyebutnya, dan baru ketahuan ketika kamu mencoba menghadirkan depot kedua lalu membuka halaman satu per satu.') },
      { id: 'sensus', title: 'Satu sore untuk melihat semuanya', body:
        p('Kalau satu baris saja bisa begini, berapa yang lain? Kamu menjalankan ' + c('git grep -n TODO') + ' dan mendapat 47 baris. Tanggal tiap baris disalin ke lembar kerja, lalu diurutkan dari yang tertua.') +
        range('Empat puluh tujuh catatan, dilihat dari dekat', 'Contoh hasil satu proyek. Sebuah baris bisa masuk ke lebih dari satu golongan.', 'baris', 47,
          { name: 'Berumur lebih dari setahun', from: 0, to: 29 },
          { name: 'Penulisnya sudah pindah kerja', from: 0, to: 11 },
          { name: 'Fiturnya sudah dihapus', from: 0, to: 6 },
          { name: 'Sudah ditumpangi kode lain', from: 0, to: 4, note: 'ini yang didahulukan' }) +
        p('Pola yang paling menarik justru yang tidak ada di sana. Dari 47 baris, tidak satu pun menyebut kapan dan siapa. Selama ini kamu membacanya sebagai rencana. Tanpa dua hal itu, sebuah rencana hanya bisa menua sampai tidak ada lagi yang berani menghapusnya.',
          'Sensus ini juga menenangkan. Rasa was-was yang samar berubah menjadi daftar dengan ujung yang jelas, dan hanya empat baris yang benar-benar perlu dibicarakan sekarang.') },
      { id: 'tagih', title: 'Kabar yang jujur, catatan yang bisa ditagih', body:
        p('Sekarang kamu bisa menjawab bagian operasional dengan sesuatu yang lebih baik daripada “iya”.') +
        chat('Menjawab setelah tahu ukurannya', 'Tidak ada yang senang, tetapi semua orang bisa mengatur ulang rencananya.',
          { who: 'Kamu', text: 'Depot kedua bisa buka tepat waktu. Stok dan nota kami bereskan dulu, sebelas hari kerja.', me: true },
          { who: 'Operasional', text: 'Terus langganan bulanan gimana?' },
          { who: 'Kamu', text: 'Mundur ke bulan berikutnya.', me: true },
          { who: 'Operasional', text: 'Hmm. Oke, promonya kugeser.' }) +
        p('Di sela pekerjaan itu, tim membongkar daftarnya. Sembilan belas dihapus. Sisanya diberi nama, tanggal, dan akibat, lalu sebuah skrip kecil menyebutkan mana yang sudah lewat. Pekan pertama menyebalkan. Ada yang menulis tenggat tahun 2099 supaya lolos, dan aturannya harus dibetulkan: paling jauh tiga bulan, boleh diperpanjang asal ada alasannya.',
          'Gesekan kecil itu membawa kejutan. Beberapa orang memilih langsung mengerjakan cara yang benar, karena menulis alasannya terasa lebih repot.') },
      { id: 'jujur', title: 'Yang boleh tetap sementara', body:
        p('Pada akhirnya kamu tidak menyesali angka satu itu. Membangun aturan untuk sepuluh depot ketika depotnya baru satu juga pemborosan. Yang kurang hanya satu kalimat di sampingnya:') +
        pre('// Rusak kalau depot lebih dari satu.') +
        p('Seandainya kalimat itu ada sejak hari pertama, orang operasional akan mendapat jawaban yang benar dalam lima menit. Banyak jalan pintas memang benar pada hari ditulis. Yang perlu ditinggalkan adalah keadaan yang akan membuatnya berhenti benar.',
          'Tidak semua kode membutuhkan papan penunjuk. Skrip sekali pakai dan purwarupa untuk satu demo boleh pergi tanpa catatan, asalkan benar-benar pergi.') +
        table(['Kalau yang terasa adalah...', 'Mulai dari gagasan'],
          ['“Siapa sih yang menulis ini?”', '1. Komentar yang berulang tahun'],
          ['Satu tugas yang terus pindah halaman', '2. Minggu depan pasti sempat'],
          ['Perubahan kecil yang merambat ke mana-mana', '3. Jalan pintas jadi fondasi'],
          ['Tidak tahu ada berapa banyak', '4. Menghitung umur'],
          ['Catatan ada, tidak pernah ditengok', '5. Tanggal dan pemilik'],
          ['Harus memotong jalan lagi hari ini', '6. Pintasan yang jujur']) +
        p('Sebelum memilih, ingat satu benda di rumah yang diganjal kardus. Kalau kamu bisa menyebut kapan ganjalan itu akan jebol, kamu sudah mengerti hampir seluruh isi tulisan ini. Sisanya tinggal menuliskannya, supaya orang lain yang duduk di kursi itu juga tahu.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w31-38-satu-halaman-untuk-kode-sementara',
    title: 'Satu Halaman untuk Semua yang Kamu Sebut Sementara',
    excerpt: 'Ringkasan enam gagasan, format catatan siap salin, daftar periksa sebelum dan sesudah memotong jalan, serta satu tugas kecil untuk tiga TODO tertua.',
    tags: ['Ringkasan', 'Utang teknis'],
    lead: 'Ada dua saat yang tepat untuk membuka halaman ini: ketika kamu hendak mengetik kata “sementara”, dan ketika kamu baru saja menemukannya di kode yang sudah tua.',
    sections: [
      { id: 'inti', title: 'Intinya dalam tiga kalimat', body:
        ol('Tugas yang tidak ditunggu siapa pun akan terus kalah, seberapa sering pun kamu mengingatnya.',
          'Jalan pintas menjadi mahal karena kode lain mulai bersandar kepadanya, walaupun barisnya sendiri tidak pernah berubah.',
          'Catatan yang menolong menyebut nama, tanggal, dan keadaan yang membuat kodenya rusak.') +
        p('Kalau ada yang bertanya mengapa menambah satu pilihan depot butuh sebelas hari, kalimat kedua adalah jawabannya. Kalau ada yang bertanya bagaimana mencegahnya, kalimat ketiga.') +
        vs('Cara lama dan cara baru memperlakukan “nanti”', 'Dulu', 'Sekarang',
          ['Nanti dirapikan', 'Benar selama depotnya satu'],
          ['Semoga ingat', 'Ada orang yang menunggu kabarnya'],
          ['Tugas menghilang sendiri', 'Dicoret, dengan satu kalimat alasan'],
          ['“Cuma satu baris”', '“Siapa saja yang percaya pada baris ini?”'],
          ['Menumpuk tanpa jumlah', 'Dihitung sekali, dipilah, lalu dicicil']) },
      { id: 'dua-saat', title: 'Dua saat, dua tindakan', body:
        table(['Gagasan', 'Saat menulis', 'Saat menemukan'],
          ['Umur komentar', 'Hindari kata “sementara” yang berdiri sendiri', 'Lihat tanggalnya, tahan dulu penilaianmu'],
          ['Minggu depan', 'Beri tahu satu orang yang terdampak', 'Setelah tiga kali pindah, putuskan'],
          ['Fondasi', 'Kumpulkan anggapannya di satu tempat', 'Coba hadirkan yang kedua di lingkungan uji'],
          ['Sensus', 'Pakai satu kata kunci yang mudah dicari', 'Urutkan umur, dahulukan yang ditumpangi'],
          ['Tanggal dan pemilik', 'Paling jauh tiga bulan', 'Perpanjang dengan alasan, atau hapus'],
          ['Pintasan jujur', 'Tulis kapan ia rusak', 'Lengkapi syaratnya sebelum pergi']) +
        p('Kolom tengah murah karena kamu masih ingat semuanya. Kolom kanan mahal karena kamu harus menyelidiki. Setiap menit yang dipakai di kolom tengah mengurangi pekerjaan seseorang di kolom kanan, dan cukup sering orang itu kamu sendiri.',
          'Kalau tidak yakin sedang berada di mana, tanyakan satu hal: apakah sudah ada kode lain yang mengandalkan bagian ini? Selama jawabannya belum, kamu masih berada di sisi yang murah.') },
      { id: 'salin', title: 'Bentuk siap salin', body:
        p('Ganti isinya, lalu tempel tepat di atas kode yang kamu potong:') +
        anatomy('Satu catatan lengkap', 'Contoh untuk aplikasi pesan antar galon.',
          ['TODO(rekan-a, 2027-09-30):', 'Siapa yang ditanya dan kapan dilihat lagi.'],
          ['jarak masih garis lurus,', 'Apa yang dilewati.'],
          ['rusak kalau depot ketiga dibuka', 'Keadaan yang membuatnya berhenti benar.']) +
        p('Untuk orang di luar tim, kirim versi manusianya: “Fitur ini bisa dipakai besok, dengan syarat [keadaan]. Kalau itu akan berubah, kabari aku sebelum [tanggal], ya.” Mereka tidak membaca kodemu, tetapi merekalah yang tahu lebih dulu kalau keadaannya bergeser.',
          'Untuk skrip yang dijalankan sekali lalu dihapus, tidak perlu menulis apa pun. Pastikan saja bagian “dihapus” benar-benar terjadi.') },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Sebelum menyimpan jalan pintas',
          'Aku sudah bertanya apakah akan ada yang kedua.',
          'Keadaan yang merusaknya tertulis dengan kata sehari-hari.',
          'Ada satu nama dan satu tanggal.',
          'Yang kupotong mudah ditambahkan nanti, dan tidak menyangkut uang, izin, atau data yang tidak tercatat.',
          'Orang yang meminta sudah tahu batasnya.') +
        checks('Sebelum menjawab “cepat kok”',
          'Aku sudah mencoba perubahannya sampai ke laporan dan nota.',
          'Aku tahu bagian mana yang tidak menyebut baris itu tetapi mempercayainya.',
          'Data lama sudah ikut dihitung.',
          'Yang masih belum kuketahui akan kusebut terus terang.') },
      { id: 'jujur', title: 'Tiga pertanyaan untukmu', body:
        ul('Tugas apa yang paling lama kamu pindahkan dari pekan ke pekan, dan siapa yang akan dirugikan kalau ia batal?',
          'Anggapan “cuma ada satu” mana di aplikasimu yang paling mungkin gugur tahun ini?',
          'Kalau kamu pindah kerja bulan depan, catatan mana yang tidak akan dimengerti siapa pun?') +
        p('Tidak bisa menjawab yang pertama berarti tugas itu mungkin boleh dicoret. Jawaban untuk yang kedua layak dibawa ke orang yang memegang rencana bisnisnya, karena ia mungkin sudah tahu tanggalnya. Jawaban untuk yang ketiga sebaiknya dikerjakan hari ini, selagi penulisnya masih duduk di kursimu.') },
      { id: 'langkah', title: 'Satu langkah: tiga yang tertua', body:
        p('Cari semua TODO di satu proyek, ambil tiga yang paling tua, dan tentukan nasib masing-masing: kerjakan, hapus, atau lengkapi. Jangan melirik yang keempat.',
          'Setelah selesai, beri tahu satu rekan apa yang kamu putuskan. Kabar itu membuat orang lain ikut berani menghapus catatan yang sudah tidak berarti, dan ' + b('membersihkan tiga baris bersama-sama lebih bertahan lama daripada satu hari bersih-bersih besar') + ' yang tidak pernah diulang. Sesudah itu, kursi yang diganjal kardus boleh kamu urus akhir pekan ini. Atau tulis saja kapan ia akan jebol.') },
    ],
  },
];
