import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, screens, dots, receipt, quad, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w48-19-program-yang-tidak-diminta-siapa-pun',
    title: 'Membuat Program yang Tidak Diminta Siapa Pun',
    excerpt: 'Halaman web dengan satu tombol untuk mencatat kucing lewat tidak punya guna. Kenapa membuatnya bisa mengembalikan rasa yang lama tidak muncul di pekerjaan.',
    tags: ['Proyek iseng', 'Semangat kerja'],
    lead: 'Kucing tetangga lewat di pagar, berhenti, menatap ke dalam rumahmu, lalu pergi. Kelihatannya ia sedang memeriksa sesuatu. Alangkah baiknya kalau kunjungan itu ada catatannya.',
    sections: [
      { id: 'kucing', title: 'Satu tombol untuk seekor kucing', body:
        p('Malam itu hujan dan kamu sedang tidak ingin melakukan apa-apa yang berguna. Kamu membuka laptop, membuat berkas kosong, lalu menaruh satu tombol besar bertuliskan LEWAT. Setiap kali ditekan, jamnya tercatat dan muncul satu komentar acak.') +
        screens('Aplikasi dengan satu pengguna, itu pun tidak tahu', 'Contoh isi layarnya. Komentarnya ditulis sambil menahan tawa.',
          { name: 'Belum ada', state: 'empty', text: 'Belum ada kunjungan.', button: 'LEWAT' },
          { name: 'Kunjungan 1', state: 'ok', text: '19.42. Beliau tampak kecewa.', button: 'LEWAT' },
          { name: 'Kunjungan 2', state: 'ok', text: '19.43. Tidak ada temuan.', button: 'LEWAT' }) +
        p('Tidak ada tiket untuk ini. Warnanya bertabrakan, nama variabelnya memalukan. Datanya disimpan di peramban, jadi kalau riwayatnya dibersihkan, seluruh arsip si kucing ikut hilang. Kamu tahu cara memperbaikinya, dan membiarkannya.',
          'Lalu tombolnya bekerja. Kamu menekannya lagi. Lagi. Kucingnya sudah lama pergi, tetapi jarimu masih menekan, hanya untuk membaca kalimat yang kamu tulis sendiri lima menit lalu.') },
      { id: 'kenal', title: 'Gerakan yang terasa kenal', body:
        p('Kalau kamu pernah membuka dan menutup program pertamamu belasan kali hanya untuk melihatnya jalan, gerakan jari itu tidak asing. Ada bagian dirimu yang masih melakukannya persis seperti dulu.',
          'Penemuan kecil ini penting. Selama berbulan-bulan kamu mungkin mengira rasa itu sudah habis, atau kamu sudah terlalu tua untuk terpesona pada sebuah tombol. Ternyata ia ada di tempatnya. Ia hanya tidak pernah mendapat kesempatan keluar.') },
      { id: 'penuh', title: 'Apa yang memenuhi ruangnya', body:
        p('Lihat apa saja yang ikut hadir ketika kamu menulis kode di tempat kerja, dan apa yang absen malam ini.') +
        vs('Dua malam di depan laptop yang sama', 'Kode dengan pemesan', 'Kode untuk si kucing',
          ['Harus selesai pada tanggal tertentu', 'Boleh berhenti di tengah kalimat'],
          ['Benar atau salah ditentukan orang lain', 'Benar kalau kamu tertawa'],
          ['Dipikirkan orang yang akan merawatnya', 'Tidak akan dirawat siapa pun'],
          ['Salah berarti ada yang rugi', 'Salah berarti komentarnya makin aneh']) +
        p('Semua yang ada di kolom kiri masuk akal. Orang menitipkan uang, data, dan waktunya pada pekerjaanmu, jadi tenggat serta ukuran berhasil memang harus ada. Akibat sampingannya, seluruh perhatianmu dipakai untuk menjaga supaya tidak keliru.',
          'Bermain membutuhkan keadaan sebaliknya: keliru itu murah. Kalau tidak pernah ada tempat seperti itu dalam sepekan, wajar kalau kode terasa seperti daftar tagihan.') +
        p('Tidak ada yang perlu disalahkan untuk itu. Kantor memang tidak dibangun sebagai tempat bermain, dan pengguna aplikasimu akan keberatan kalau kamu bereksperimen dengan pesanan mereka. Tempat bermainnya perlu kamu sediakan sendiri, dengan ukuran yang kecil saja.') },
      { id: 'guna', title: 'Tidak berguna adalah syaratnya', body:
        p('Godaan pertama adalah membuatnya sedikit berguna. Bagaimana kalau sekalian mencatat jadwal makan kucing? Bagaimana kalau tetangga bisa ikut melihat? Setiap “sekalian” membawa pengguna, dan setiap pengguna membawa harapan.',
          'Kegunaan mengundang penilaian. Begitu program itu punya guna, kamu bisa bertanya apakah ia cukup berguna, dan jawabannya hampir selalu belum. Program yang jelas-jelas tidak berguna lolos dari pertanyaan itu. Tidak ada orang waras yang akan menuntut pencatat kucing untuk lebih efisien.') +
        p('Kadang kamu tetap mendapat sesuatu: cara menyimpan data di peramban, atau trik kecil untuk memilih kalimat acak. Anggap itu kembalian. Kalau kamu membuatnya demi kembalian, kamu sudah kembali bekerja.') },
      { id: 'coba', title: 'Membuat milikmu malam ini', body:
        ol('Cari hal remeh yang sudah kamu perhatikan tanpa sadar: tukang bakso yang selalu lewat saat hujan, lift yang selalu di lantai lain.',
          'Pilih satu hal yang akan muncul di layar. Satu saja.',
          'Buat dengan alat yang sudah terpasang. Jangan belajar kerangka kerja baru untuk ini.',
          'Begitu jalan, tekan sebanyak yang kamu mau.',
          'Tutup laptopnya. Tidak ada langkah keenam.') +
        p('Perhatikan perasaanmu saat menutup laptop. Kalau ada sedikit rasa sayang, itu keterangan yang berharga tentang apa yang selama ini kurang.') +
        p('Kalau butuh contoh untuk memulai: satu tombol, satu daftar berisi lima kalimat, satu kalimat dipilih secara acak. Bentuk sesederhana itu sudah cukup untuk kucing, tukang bakso, maupun lift yang sombong.') },
      { id: 'batas', title: 'Yang tidak bisa dilakukan sebuah tombol', body:
        p('Program iseng tidak memperbaiki rapat yang terlalu banyak, atasan yang kasar, atau gaji yang tidak cukup. Kalau kamu pulang dengan tenaga yang sudah habis, layar tambahan di malam hari mungkin hal terakhir yang kamu butuhkan. Tidurlah dulu.',
          'Dan kalau setelah mencoba kamu tidak merasakan apa-apa, itu juga boleh. Barangkali kesenanganmu tinggal di dapur, di kebun, atau di lapangan. ' + b('Yang dicari hanyalah satu tempat di mana kamu boleh membuat sesuatu tanpa ditagih.') + ' Untuk sebagian orang tempat itu kebetulan berisi kode, dan seekor kucing yang tidak pernah tahu bahwa kunjungannya diarsipkan.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w48-20-pukul-sebelas-dan-jarimu-masih-menekan',
    title: 'Pukul Sebelas Malam, dan Kamu Masih Menekan Tombol Itu',
    excerpt: 'Kamu membuat hal konyol, lalu sadar sudah dua jam berlalu tanpa melihat jam. Kenali apa yang sedang terjadi dan jaga supaya malam itu tidak rusak.',
    tags: ['Proyek iseng', 'Kebiasaan'],
    lead: 'Hujan sudah berhenti sejak tadi. Tehmu dingin. Di layar ada tombol konyol buatanmu, dan kamu baru saja menekannya untuk yang kedua puluh kali.',
    sections: [
      { id: 'malam', title: 'Kejadiannya', body:
        p('Awalnya cuma iseng. Tukang nasi goreng di depan gang selalu memukul wajan dengan irama yang sama, jadi kamu membuat halaman yang memainkan bunyi “tek tek tek” setiap kali tombolnya ditekan. Kamu merekam suaranya dengan HP dari jendela.',
          'Tombol itu bekerja pada percobaan keempat. Kamu tertawa sendirian. Lalu kamu menambahkan pilihan kecepatan, dan sekarang ada tukang nasi goreng yang sedang terburu-buru.',
          'Kamu melirik jam. Dua jam lewat. Kapan terakhir kali kamu tidak melihat jam saat menulis kode?') },
      { id: 'terjadi', title: 'Apa yang sedang terjadi padamu', body:
        p('Kamu sedang mendapat jawaban cepat dari setiap perubahan. Ubah satu baris, muat ulang, dengar bedanya. Tidak ada peninjauan, tidak ada antrean, tidak ada orang yang perlu diyakinkan. Jarak antara ingin dan melihat hanya beberapa detik.',
          'Kamu juga sedang tidak dinilai. Ini terasa di tubuh: bahu yang turun, tidak ada suara kecil yang bertanya apakah caranya sudah benar.') +
        iceberg('Kenapa tombol bodoh terasa menyenangkan', 'Yang membuatnya enak ada di bawah permukaan.', 'Bunyi “tek tek tek”',
          'Hasilnya terdengar beberapa detik setelah diketik',
          'Kamu sendiri yang menentukan kapan cukup',
          'Tidak ada yang menunggu kabar',
          'Idenya milikmu dari awal sampai akhir') +
        p('Empat hal itu bisa kamu cari juga di tempat lain, termasuk di pekerjaan. Tetapi malam ini jangan dianalisis dulu. Tekan sekali lagi.') +
        p('Yang menarik, kamu juga menghadapi kesulitan malam ini. Rekaman pertamanya pecah, percobaan kedua tidak berbunyi sama sekali. Di kantor, dua kegagalan berturut-turut membuatmu melirik kalender. Di sini kamu hanya mengernyit, mencoba lagi, dan tidak menghitungnya sebagai kegagalan.') },
      { id: 'tanda', title: 'Tanda malam itu mulai berbelok', body:
        p('Kesenangan seperti ini mudah tergelincir menjadi pekerjaan, tanpa ada yang menyuruh. Waspadai saat pikiran-pikiran ini lewat:') +
        ul('“Harusnya ini pakai struktur yang lebih rapi.”',
          '“Kalau dirilis, kira-kira ada yang mau pakai?”',
          '“Sekalian belajar alat baru, biar nggak sia-sia.”',
          '“Sedikit lagi, nanggung.” Ini yang keempat kalinya.') +
        p('Tiga yang pertama mengubah mainan menjadi proyek. Yang keempat mengubah malam menjadi pagi. Kalimat “biar nggak sia-sia” patut dicurigai secara khusus, karena ia menganggap dua jam tertawa sendirian sebagai sesuatu yang harus ditebus.') +
        p('Cara menghadapinya ringan saja. Tulis pikiran itu di selembar kertas, misalnya “rapikan struktur”, lalu letakkan kertasnya di bawah cangkir. Besok kamu boleh membacanya. Kebanyakan akan terlihat lucu di siang hari.') },
      { id: 'sepuluh', title: 'Sepuluh menit terakhir sebelum tidur', body:
        story('Menutup malam tanpa merusaknya', 'Contoh urutan. Boleh dipotong sesukamu.',
          { at: 'Menit 0', title: 'Berhenti saat masih enak', text: 'Tinggalkan satu ide yang belum dikerjakan. Ia akan menunggu.' },
          { at: 'Menit 2', title: 'Simpan seadanya', text: 'Satu folder, nama asal. Tidak perlu dirapikan.' },
          { at: 'Menit 4', title: 'Tulis satu baris', text: '“Yang bikin ketawa: versi terburu-buru.”', tag: 'untuk hari datar' },
          { at: 'Menit 6', title: 'Mainkan sekali lagi', text: 'Sebagai penonton.', mood: 'up' },
          { at: 'Menit 8', title: 'Tutup laptop', text: 'Layar mati, lampu mati.' }) +
        p('Menit keempat paling berguna untuk jangka panjang. Dalam beberapa hari, rasa malam ini akan memudar menjadi “ya, waktu itu lumayan”. Satu baris yang spesifik membuatnya bisa dipanggil lagi.') +
        p('Kalau masih ada ide yang berteriak minta dikerjakan, tulis juga, dalam tiga kata saja. Kamu akan tidur lebih cepat setelah ia punya tempat.') },
      { id: 'cerita', title: 'Haruskah diceritakan ke orang?', body:
        p('Boleh, asal kamu memilih orangnya. Seseorang yang akan tertawa bersamamu cocok. Seseorang yang akan bertanya “terus gunanya apa?” sebaiknya menunggu sampai kamu cukup kebal.') +
        chat('Menjawab pertanyaan yang pasti datang', 'Percakapan contoh.',
          { who: 'Teman', text: 'Buat apa sih ini?' },
          { who: 'Kamu', text: 'Buat bunyi tek tek tek.', me: true },
          { who: 'Teman', text: 'Nggak mau dijadiin aplikasi beneran?' },
          { who: 'Kamu', text: 'Nggak. Coba tekan yang terburu-buru.', me: true }) +
        p('Kamu tidak berutang penjelasan yang lebih panjang. Orang yang melipat kertas menjadi burung juga jarang ditanya burungnya bisa terbang ke mana.') },
      { id: 'besok', title: 'Pagi harinya', body:
        p('Mungkin kamu bangun agak mengantuk dan merasa sedikit bersalah. Bandingkan dengan dua jam yang biasanya habis untuk menggulir layar sampai lupa apa yang dilihat. Yang ini setidaknya kamu ingat.',
          'Hanya saja, jangan jadikan kejutan semalam sebagai alasan begadang lagi nanti malam. Rasa itu datang karena kamu longgar, dan kurang tidur membuat semuanya kembali sempit. Kalau ingin mengulangnya, pilih malam lain yang memang kosong.',
          'Kalau pagi ini kamu membuka pekerjaan dan suasananya biasa saja, itu wajar. Satu malam tidak mengubah kantor. Tetapi kamu membawa satu keterangan baru: rasa senangnya masih ada, dan kamu tahu di mana terakhir kali melihatnya.') +
        p('Kalau penasaran, dengarkan bunyi wajannya nanti malam dari jendela. Kamu akan tersenyum lebih dulu daripada orang lain di gang itu, dan hanya kamu yang tahu alasannya.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w48-21-tiga-hal-yang-absen-dari-kode-bermain',
    title: 'Tanpa Pemesan, Tanpa Tenggat, Tanpa Ukuran Berhasil',
    excerpt: 'Pekerjaan selalu membawa tiga hal yang membuatnya bisa dipercaya sekaligus berat. Lepas ketiganya sesekali untuk tahu dari mana lelahmu sebenarnya datang.',
    tags: ['Proyek iseng', 'Semangat kerja'],
    lead: 'Koki restoran yang memasak telur untuk dirinya sendiri di tengah malam memakai kompor yang sama. Tidak ada yang akan mengembalikan piringnya, dan itu mengubah cara ia berdiri.',
    sections: [
      { id: 'tiga', title: 'Tiga penumpang tetap', body:
        p('Setiap kode di tempat kerja membawa tiga penumpang. ' + b('Pemesan') + ' menentukan apa yang dibuat. ' + b('Tenggat') + ' menentukan kapan berhenti. ' + b('Ukuran berhasil') + ' menentukan apakah hasilnya diterima.',
          'Ketiganya hadir karena alasan baik. Orang lain bergantung pada hasil kerjamu, dan mereka berhak tahu apa yang akan datang serta kapan. Tim yang membuang ketiganya sekaligus akan membuat banyak hal menarik yang tidak menolong siapa pun.',
          'Hanya saja, setiap penumpang juga mengambil satu kebebasan. Pemesan mengambil pilihan arah. Tenggat mengambil kesempatan melantur. Ukuran berhasil mengambil izin untuk membuat sesuatu yang jelek. Bertahun-tahun bekerja dengan ketiganya, kamu bisa lupa bahwa kebebasan itu pernah ada.') },
      { id: 'alat', title: 'Bermain sebagai alat ukur', body:
        p('Di sinilah program tanpa pemesan punya kegunaan yang sedikit ironis. Ia bisa memberi tahu dari mana datangnya lelahmu. Selama kode dan ketiga penumpangnya selalu datang bersamaan, kamu tidak bisa membedakan mana yang membuatmu capek.',
          'Lepaskan penumpangnya untuk satu jam, sisakan kodenya, dan lihat apa yang terjadi.') +
        table(['Yang kamu rasakan saat bermain', 'Petunjuknya'],
          ['Senang, lupa waktu', 'Kodenya mungkin baik-baik saja. Periksa beban di sekelilingnya'],
          ['Senang, lalu cemas karena “tidak produktif”', 'Ukuran berhasil sudah ikut ke rumah'],
          ['Bingung mau membuat apa', 'Sudah lama arahnya selalu dipilihkan orang'],
          ['Biasa saja, pikiran ke tempat lain', 'Mungkin kesenanganmu memang di luar kode'],
          ['Terlalu lelah untuk mulai', 'Yang dibutuhkan istirahat, dan percobaannya bisa menunggu']) +
        p('Baca tabel ini sebagai petunjuk awal. Satu jam terlalu pendek untuk menyimpulkan nasib kariermu, cukup untuk mengajukan pertanyaan yang lebih tepat.') +
        p('Perhatikan baris kedua. Banyak orang berhenti bermain di sana, karena cemasnya datang lebih cepat daripada senangnya. Kalau itu kamu, mulailah dari lima belas menit. Durasi sependek itu sulit dituduh sebagai waktu yang terbuang.') },
      { id: 'contoh', title: 'Contoh: melepas satu per satu', body:
        p('Kamu tidak harus melepas ketiganya sekaligus. Misalkan kamu bekerja di aplikasi rekam medis yang serius. Pada satu malam kamu membuat pembuat nama grup keluarga secara acak: “Geng Rendang”, “Panitia Arisan Abadi”.') +
        story('Tiga percobaan kecil', 'Contoh. Lihat apa yang berubah setiap kali satu penumpang turun.',
          { at: 'Malam 1', title: 'Tanpa pemesan', text: 'Kamu memilih sendiri idenya, tetapi memasang target selesai pukul sembilan. Rasanya seperti kerja yang lucu.' },
          { at: 'Malam 2', title: 'Tanpa tenggat', text: 'Kamu melantur ke daftar lauk selama empat puluh menit. Mulai enak.', mood: 'up' },
          { at: 'Malam 3', title: 'Tanpa ukuran berhasil', text: 'Kamu membiarkan nama yang gagal: “Keluarga Null”. Kamu tertawa paling keras.', tag: 'paling sulit dilepas', mood: 'up' }) +
        p('Bagi banyak programmer, penumpang ketiga paling lengket. Kamu bisa membuat hal konyol di hari libur, dan tetap merasa perlu menulisnya dengan benar. Kalau tanganmu otomatis merapikan nama variabel, tidak perlu dilawan keras-keras. Cukup sadari bahwa malam ini tidak ada yang menilai.') },
      { id: 'lain', title: 'Bidang lain sudah lama tahu', body:
        p('Penulis mengisi buku harian yang tidak akan diterbitkan. Pemusik bermain asal di sela latihan. Atlet bermain bola dengan anaknya di halaman tanpa menghitung skor. Mereka mengenal beda antara pekerjaan dan bermain, meskipun gerakannya mirip.',
          'Di dunia kode, bedanya sering kabur karena alatnya persis sama. Laptop, editor, bahkan folder yang sama. Beberapa orang tertolong dengan memisahkannya: akun komputer lain, warna editor lain, atau kursi lain di rumah.') +
        p('Pemisahan itu tidak perlu mahal. Memindahkan laptop dari meja kerja ke lantai ruang tengah pun sudah memberi tanda kepada kepalamu bahwa aturan siang hari sedang tidak berlaku.') },
      { id: 'batas', title: 'Di mana gagasan ini berhenti', body:
        ul('Kode iseng yang menyimpan data orang lain perlu dijaga sungguhan. Begitu ada nomor telepon teman di dalamnya, kewajibannya ikut datang.',
          'Kontrak kerja kadang mengatur siapa pemilik kode yang kamu buat, terutama dengan perangkat kantor. Periksa dulu, dan pakai laptop pribadi.',
          'Tidak semua lelah berasal dari kurangnya bermain. Beban yang berlebihan perlu dibicarakan dengan orang yang mengaturnya.') +
        p('Dan sebagian orang menemukan kebebasan ini di dalam pekerjaannya, misalnya saat membuat alat kecil untuk timnya sendiri. Kalau kamu salah satunya, kamu mungkin tidak butuh malam khusus.') },
      { id: 'pakai', title: 'Memakainya pekan ini', body:
        p('Sebelum mulai, tulis di kertas tiga baris: pemesan, tenggat, ukuran berhasil. Coret ketiganya dengan pulpen. Terdengar konyol, dan memang begitu niatnya.',
          'Setelah satu jam, tulis satu kata tentang rasanya. Lakukan beberapa kali di pekan yang berbeda, lalu bandingkan kata-katanya. Kalau kata yang sama muncul berulang, kamu punya bahan yang bagus untuk percakapan berikutnya: dengan dirimu sendiri, atau dengan orang yang membagi pekerjaanmu.') +
        p('Kertas dengan tiga coretan itu boleh kamu simpan. Pada hari kerja, tuliskan kembali ketiganya untuk tugas yang sedang kamu pegang: siapa pemesannya, kapan tenggatnya, apa ukuran berhasilnya. Kadang ternyata salah satunya kosong, dan kekosongan itulah yang membuat pekerjaanmu terasa berat.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w48-22-mitos-proyek-sampingan-harus-menghasilkan',
    title: 'Mitos: Proyek Sampingan Harus Menghasilkan Sesuatu',
    excerpt: '“Kapan diluncurkan?” adalah pertanyaan yang jarang diterima pemain gitar di teras. Kenapa programmer menagih hobinya sendiri, dan cara menghentikannya.',
    tags: ['Proyek iseng', 'Karier'],
    lead: 'Seorang tetangga bermain gitar di teras setiap sore. Tidak pernah ada yang bertanya kapan albumnya keluar. Coba ceritakan bahwa semalam kamu membuat sebuah halaman web.',
    sections: [
      { id: 'terasa', title: 'Dari mana tagihan itu datang', body:
        p('Kode punya sifat yang jarang dimiliki hobi lain: hasilnya bisa langsung dipakai ribuan orang tanpa biaya cetak. Karena itu setiap program kecil terlihat seperti usaha yang belum dibuka. Teman yang bertanya soal peluncuran sebenarnya sedang memuji.',
          'Ada pula cerita yang terus beredar tentang proyek akhir pekan yang tumbuh menjadi perusahaan. Ceritanya nyata untuk beberapa orang. Yang tidak ikut diceritakan adalah jumlah proyek akhir pekan yang tetap menjadi proyek akhir pekan, dan pemiliknya baik-baik saja.',
          'Ditambah lagi, lowongan kerja kadang menanyakan portofolio. Lama-lama setiap malam di depan laptop terasa harus meninggalkan bukti.') +
        p('Perhatikan bahwa ketiga sumbernya datang dari luar. Tidak satu pun menanyakan apa yang kamu inginkan dari malam itu. Tagihannya terasa milikmu sendiri hanya karena sudah terlalu sering kamu dengar.') },
      { id: 'harga', title: 'Yang hilang ketika semuanya ditagih', body:
        receipt('Struk untuk sebuah mainan yang ditagih', 'Gambaran dari pencatat tanaman yang dibuat karena iseng.', 'Berhenti disentuh',
          ['Ide', '“lucu juga kalau kaktusnya bisa mengeluh”'],
          ['Ditambah halaman daftar akun', 'dua malam'],
          ['Ditambah rencana harga', 'satu malam, tanpa tawa'],
          ['Dibandingkan dengan aplikasi lain', 'satu malam, dengan sedih'],
          ['Kaktusnya', 'tidak pernah sempat mengeluh']) +
        p('Bagian yang membuatmu mulai adalah yang pertama dikorbankan. Kamu ingin menulis keluhan kaktus, dan menghabiskan empat malam untuk hal yang sudah kamu kerjakan sepanjang siang.',
          'Kerugian lain lebih sulit terlihat: ide yang tidak pernah dicoba karena tidak lolos pertanyaan “ada yang mau bayar?”. Kamu menyaringnya sebelum sempat tertawa.') },
      { id: 'dua', title: 'Dua kegiatan yang memakai alat sama', body:
        vs('Tentukan yang mana sejak awal', 'Gitar di teras', 'Usaha kecil',
          ['Berhasil kalau kamu menikmatinya', 'Berhasil kalau orang terbantu dan mau membayar'],
          ['Boleh ditinggalkan kapan saja', 'Ada orang yang bergantung padamu'],
          ['Tidak perlu tes', 'Perlu tes, cadangan, dan dukungan'],
          ['Ditunjukkan kepada teman', 'Diuji kepada calon pembeli yang jujur'],
          ['Satu jam sudah cukup', 'Butuh waktu yang teratur']) +
        p('Keduanya sah. Usaha kecil dari kode bisa mengubah hidup orang, dan tidak ada yang salah dengan menginginkannya. Masalah muncul saat kamu menjalankan yang satu dan menilainya memakai kolom yang lain. Gitar di teras akan selalu kalah kalau diukur dari penjualan tiket. Usaha akan runtuh kalau dirawat hanya saat sedang ingin.') +
        p('Ada cara cepat untuk mengenali kolommu. Bayangkan proyek itu hilang malam ini karena laptopmu rusak. Kalau kamu berkata “yah, lucu juga waktu itu”, ia gitar. Kalau kamu langsung mencari cadangannya, ia sudah menjadi sesuatu yang lain.') },
      { id: 'tulis', title: 'Satu baris yang mencegah tagihan', body:
        p('Pada hari pertama, tulis jenisnya di bagian paling atas berkasmu. Contohnya:') +
        pre('// Ini gitar di teras. Tidak akan diluncurkan.\n// Kalau berubah pikiran: tulis alasannya di sini dulu.') +
        p('Baris kedua sengaja membiarkan pintu terbuka. Mainan boleh naik kelas menjadi usaha. Kenaikannya sebaiknya terjadi lewat keputusan, dan tidak lewat serangkaian “sekalian saja” yang baru disadari setelah kamu kehilangan minat.') +
        p('Pertanyaan yang membantu saat ingin menaikkannya: apakah ada orang selain teman dekat yang sudah meminta? Apakah kamu rela mengerjakan bagian yang membosankan, seperti menjawab keluhan? Kalau dua-duanya ya, silakan buka lembar baru dan perlakukan ia sebagai usaha sungguhan.') +
        p('Tanda itu juga berguna untuk orang yang menemukan kodenya, termasuk dirimu dua tahun lagi. Ia langsung tahu bahwa kekacauan di bawahnya disengaja, dan tidak perlu merasa terpanggil untuk membereskannya.') },
      { id: 'jawab', title: 'Menjawab “kapan diluncurkan?”', body:
        quote('“Nggak diluncurkan. Ini mainanku.”') +
        p('Ucapkan dengan ringan, lalu tunjukkan bagian yang paling lucu. Kebanyakan orang langsung paham, karena mereka juga punya memancing, merajut, atau burung perkutut.',
          'Kadang orang yang paling sulit diyakinkan adalah kamu sendiri. Kalau suara itu muncul saat sedang bermain, jawab dengan kalimat yang sama. Setelah beberapa kali, suaranya mengecil.') +
        p('Hati-hati juga dengan tawaran yang ramah: “Aku bantu pasarkan, ya.” Niatnya baik, dan menerimanya berarti ada orang yang menunggu. Kalau belum ingin punya orang yang menunggu, ucapkan terima kasih dan tawarkan ia menekan tombolnya sekali lagi.') },
      { id: 'benar', title: 'Kapan proyekmu memang perlu menghasilkan', body:
        p('Kalau kamu sedang mencari kerja pertama, sebuah proyek yang bisa ditunjukkan memang menolong. Kalau kamu butuh penghasilan tambahan, wajar menghitung waktu dengan ketat. Dalam keadaan seperti itu, akui bahwa malammu sedang dipakai bekerja, dan rencanakan istirahatnya seperti orang yang bekerja.',
          'Yang tidak perlu dipercaya hanyalah kata “harus” yang berlaku untuk semua orang, setiap malam. Buka satu proyek sampinganmu yang mandek dan membuatmu merasa bersalah. Tulis satu baris di atasnya: gitar di teras, atau usaha. Kalau jawabannya yang pertama, rasa bersalahnya boleh kamu hapus malam ini. Kaktusnya bisa mulai mengeluh.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w48-23-satu-jam-untuk-tombol-alasan-mandi',
    title: 'Satu Jam Membuat Tombol Penunda Mandi',
    excerpt: 'Panduan membuat satu program yang tidak berguna dari berkas kosong sampai tertawa, lengkap dengan kodenya, pembagian waktunya, dan dua ide cadangan.',
    tags: ['Proyek iseng', 'Latihan'],
    lead: 'Pasang pengatur waktu enam puluh menit. Di ujungnya kamu akan punya sebuah tombol yang memberi alasan untuk tidak mandi sekarang. Dunia tidak membutuhkannya, jadi santai saja.',
    sections: [
      { id: 'aturan', title: 'Aturan mainnya', body:
        ul('Satu berkas. Tidak ada repositori, tidak ada kerangka kerja.',
          'Tidak boleh memikirkan nama lebih dari sepuluh detik.',
          'Jelek diperbolehkan, dan sedikit dianjurkan.',
          'Berhenti ketika waktunya habis, jadi atau tidak.') +
        table(['Menit', 'Kegiatan'],
          ['0–10', 'Berkas kosong sampai ada tombol yang bisa ditekan'],
          ['10–20', 'Tombolnya mengeluarkan satu alasan'],
          ['20–45', 'Menulis alasan sebanyak mungkin'],
          ['45–55', 'Satu tambahan konyol'],
          ['55–60', 'Tekan, tunjukkan, tutup']) +
        p('Bagian terpanjang sengaja diberikan untuk menulis kalimat. Di situlah lucunya, dan kodenya memang hanya beberapa baris.') },
      { id: 'kode', title: 'Dua puluh menit pertama', body:
        p('Buka penyunting teks apa pun, ketik ini, simpan sebagai ' + c('mandi.html') + ', lalu buka dengan peramban:') +
        pre('<!doctype html>\n<meta charset="utf-8">\n<button id="tombol">Haruskah aku mandi?</button>\n<p id="jawaban"></p>\n<script>\nconst alasan = [\n  "Airnya masih capek.",\n  "Handuknya lagi rapat.",\n  "Sabunnya belum siap mental.",\n];\ndocument.getElementById("tombol").onclick = () => {\n  const i = Math.floor(Math.random() * alasan.length);\n  document.getElementById("jawaban").textContent = alasan[i];\n};\n</script>') +
        p('Baris dengan ' + c('Math.random()') + ' menghasilkan angka acak dari 0 sampai kurang dari 1, dikalikan jumlah alasan, lalu dibulatkan ke bawah. Hasilnya nomor urut yang selalu ada di daftar. Kalau tidak ada yang muncul saat ditekan, buka konsol peramban dan baca pesannya. Tersangka utamanya biasanya tanda kutip atau koma yang tertinggal.') +
        p('Kadang alasan yang sama muncul dua kali berturut-turut. Itu acak yang wajar. Boleh dibiarkan: tombolnya hanya sedang yakin.') +
        p('Muat ulang setiap kali menambah satu baris. Kebiasaan ini membuat kesalahannya mudah ditemukan, sebab tersangkanya selalu baris yang baru saja kamu ketik. Kalau tombolnya sudah menjawab satu alasan, kamu resmi sudah melewati bagian tersulit, dan jam baru menunjukkan menit kedua puluh.') },
      { id: 'isi', title: 'Bagian yang menyenangkan', body:
        p('Sekarang tulis alasannya. Jangan disaring. Kalau macet, pakai pancingan ini:') +
        table(['Pancingan', 'Contoh hasilnya'],
          ['Benda yang punya perasaan', '“Gayungnya sedang ingin sendiri.”'],
          ['Alasan yang terlalu resmi', '“Menunggu tanda tangan ketua RT.”'],
          ['Ilmu palsu', '“Debu ini berfungsi sebagai lapisan pelindung.”'],
          ['Terlalu jujur', '“Kamu cuma malas. Tapi oke.”']) +
        p('Bacakan keras-keras sambil menulis. Alasan yang membuatmu mendengus tetap dipakai. Sepuluh alasan bagus lebih lucu daripada lima puluh yang biasa saja.') +
        p('Tulis dulu di kertas kalau memindahkannya ke kode memutus aliran idenya. Kamu juga boleh meminta sumbangan dari orang serumah. Orang yang tidak mengerti kode biasanya punya alasan menunda mandi yang jauh lebih matang daripada kita.',
          'Setelah terkumpul, pindahkan ke daftar ditemani musik. Bagian ini membosankan selama tiga menit dan langsung terbayar ketika kamu menekan tombolnya lagi.') },
      { id: 'tambah', title: 'Satu tambahan, lalu berhenti', body:
        p('Pilih satu saja: tombol yang menghitung berapa kali kamu menunda, warna latar yang berubah setiap ditekan, atau jawaban “Ya sudah, mandi.” yang hanya muncul setelah tekanan kesepuluh.') +
        dots('Mana yang layak ditambahkan?', 'Ukurannya satu: seberapa besar kemungkinan kamu tertawa.',
          ['Jawaban rahasia di tekanan ke-10', 5, 'Kejutan bahkan untuk pembuatnya.'],
          ['Penghitung penundaan', 4, 'Memalukan dengan cara yang baik.'],
          ['Warna acak', 3, 'Murah dan ramai.'],
          ['Halaman masuk akun', 0, 'Tolong jangan.']) +
        p('Kalau kamu mendapati diri sedang mencari cara membagi kode ke beberapa berkas, angkat tangan dari papan ketik. Itu kebiasaan siang hari yang menyelinap masuk.') },
      { id: 'cadangan', title: 'Dua ide cadangan', body:
        p(b('Jam yang malas.') + ' Halaman yang hanya bisa menjawab “masih pagi” atau “sudah sore”. Ambil jamnya dengan ' + c('new Date().getHours()') + ', lalu putuskan sendiri kapan sore dimulai. Tidak ada jawaban yang salah, dan itu bagian terbaiknya.',
          b('Sensus tukang bakso.') + ' Satu tombol setiap kali ia lewat, dengan komentar yang makin dramatis. Kalau ingin catatannya bertahan setelah halaman ditutup, simpan di ' + c('localStorage') + '. Kalau tidak bertahan, anggap saja arsipnya terbakar.') +
        p('Keduanya memakai kerangka yang sama dengan tombol mandi: satu pemicu, satu daftar, satu kalimat di layar. Kalau kamu sudah punya ide sendiri yang lebih aneh, buang kedua cadangan ini dan pakai kerangkanya saja.') },
      { id: 'tutup', title: 'Lima menit terakhir', body:
        checks('Selesai kalau',
          'Tombolnya bisa ditekan.',
          'Kamu tertawa atau tersenyum paling sedikit sekali.',
          'Satu orang sudah kamu paksa mencobanya.',
          'Laptopnya sudah ditutup sebelum menit ke-61.') +
        p('Perhatikan apa yang tidak ada di daftar itu: rapi, selesai, dan bermanfaat. Kalau pengatur waktunya berbunyi saat kamu masih di alasan keenam, berhentilah di alasan keenam.',
          'Lewati latihan ini kalau hari ini matamu sudah perih menatap layar. Tombolnya akan tetap tidak berguna besok, sama seperti sekarang. Dan setelah semua ini, tolong tetap mandi.') +
        p('Berkasnya tidak perlu diapa-apakan lagi. Biarkan di folder unduhan, di antara nota dan foto kucing. Suatu hari kamu akan menemukannya tanpa sengaja, menekannya sekali, dan ingat bahwa pernah ada satu jam yang kamu habiskan sepenuhnya sesuka hati.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w48-24-program-paling-tidak-berguna-buatanmu',
    title: 'Program Paling Tidak Berguna yang Pernah Kamu Buat',
    excerpt: 'Pengacak menu makan siang, bot yang cuma menjawab “hmm”. Telusuri lagi satu ciptaan konyolmu dan temukan apa yang membuatmu tetap mengerjakannya waktu itu.',
    tags: ['Refleksi', 'Proyek iseng'],
    lead: 'Di suatu folder lama, atau di HP yang baterainya sudah kembung, ada sesuatu buatanmu yang tidak pernah kamu masukkan ke CV. Hari ini ia mendapat perhatian penuh.',
    sections: [
      { id: 'cari', title: 'Temukan spesimennya', body:
        p('Syaratnya dua: kamu membuatnya sendiri, dan tidak ada yang membutuhkannya. Rumus lembar kerja yang meramal siapa yang akan terlambat boleh ikut. Pesan otomatis yang menjawab “hmm” untuk semua pertanyaan di grup juga boleh.',
          'Kalau kamu yakin tidak punya, ingat-ingat tugas sekolah yang kamu selesaikan lalu kamu tambahi sesuatu yang aneh. Bagian anehnya itulah yang dicari.') +
        chat('Membantu ingatan', 'Contoh percakapan dengan dirimu yang dulu.',
          { who: 'Kamu', text: 'Kamu pernah bikin yang nggak ada gunanya, nggak?', me: true },
          { who: 'Dirimu dulu', text: 'Pengacak menu makan siang. Isinya cuma tiga warung.' },
          { who: 'Kamu', text: 'Terus dipakai?', me: true },
          { who: 'Dirimu dulu', text: 'Sekali. Hasilnya nggak enak, jadi kuacak lagi sampai keluar yang kumau.' }) +
        p('Kalau masih punya berkasnya, jalankan. Kalau sudah tidak bisa jalan, baca kodenya. Perhatikan komentar dan nama variabelnya, sebab di sana suara dirimu yang lama masih terdengar cukup jelas.') },
      { id: 'kenapa', title: 'Pertanyaan pertama: apa yang membuatmu mulai?', body:
        p('Tidak ada yang meminta, jadi pasti ada pendorong dari dalam. Coba letakkan ciptaanmu di peta ini.') +
        quad('Apa yang menyalakannya?', 'Tidak ada kotak yang lebih baik. Kotak kanan atas biasanya paling mudah diulang.',
          ['Untuk dirimu', 'Untuk orang lain'], ['Ingin tertawa', 'Ingin tahu'],
          [['Lelucon pribadi', 'Kamu satu-satunya yang mengerti.'],
            ['Memancing tawa teman', 'Kamu menunggu wajahnya berubah.'],
            ['“Bisa nggak, ya?”', 'Penasaran pada cara kerjanya.'],
            ['Pamer kecil', 'Ingin dilihat bahwa kamu bisa.']], 1) +
        p('Kalau jatuhnya di “bisa nggak, ya?”, rasa ingin tahumu yang memegang kemudi, dan pekerjaan yang semuanya sudah ditentukan akan cepat terasa kering. Kalau di “memancing tawa teman”, kamu membutuhkan penonton, dan bekerja sendirian berbulan-bulan mungkin lebih berat untukmu daripada untuk orang lain.') +
        p('Boleh menandai lebih dari satu kotak. Banyak keisengan mulai dari penasaran lalu berakhir sebagai lelucon untuk teman. Catat saja urutannya, karena pendorong pertama biasanya yang paling jujur.') },
      { id: 'lama', title: 'Pertanyaan kedua: kenapa kamu bertahan?', body:
        p('Membuat hal konyol tetap ada bagian menyebalkannya. Suara yang tidak keluar, gambar yang terbalik, huruf yang hilang. Tetapi kamu meneruskannya tanpa dibayar.',
          'Ingat satu hambatan yang kamu lewati saat itu, lalu bandingkan dengan hambatan serupa di pekerjaan yang membuatmu ingin menutup laptop. Kesulitannya mungkin mirip. Apa yang berbeda di sekelilingnya?') +
        ul('Tidak ada yang menunggu, jadi buntu selama satu jam tidak perlu dijelaskan kepada siapa pun.',
          'Kamu boleh mengubah tujuannya. Gambar yang terbalik bisa diumumkan sebagai fitur.',
          'Kamu ingin sekali melihat hasil akhirnya.') +
        p('Tandai alasan yang paling cocok. Lalu tanyakan apakah ada satu tugas di pekerjaanmu yang bisa diberi sedikit dari unsur itu, misalnya satu jam buntu yang disepakati boleh tidak dilaporkan.') },
      { id: 'akhir', title: 'Pertanyaan ketiga: bagaimana nasibnya?', body:
        table(['Nasibnya', 'Yang mungkin dikatakannya'],
          ['Terhapus, dan kamu tidak sedih', 'Tugasnya memang hanya untuk malam itu'],
          ['Masih kamu buka sesekali', 'Ada rasa yang ingin kamu kunjungi lagi'],
          ['Berubah menjadi proyek serius', 'Apakah kamu masih tertawa saat mengerjakannya?'],
          ['Disembunyikan karena malu', 'Malu kepada siapa? Apakah orang itu masih ada di hidupmu?']) +
        p('Baris terakhir bisa membawa ingatan yang kurang enak. Mungkin seseorang pernah bertanya, “Kamu nggak ada kerjaan lain?”, dan sejak itu kamu hanya membuat hal yang bisa dibela. Kalau begitu, kamu boleh meninjau ulang komentar itu sebagai orang dewasa. Ia berumur satu kalimat, dan sudah menahanmu cukup lama.') +
        p('Kalau nasibnya di baris pertama, nikmati saja. Tidak semua ciptaan harus bertahan supaya sah pernah ada. Kue ulang tahun juga habis dalam semalam, dan tidak ada yang menyebutnya gagal.') },
      { id: 'kosong', title: 'Kalau ternyata tidak ada', body:
        p('Ada orang yang belajar kode langsung untuk bekerja dan tidak pernah sempat iseng. Itu jalan yang terhormat, dan tidak ada yang kurang darimu. Keisenganmu mungkin muncul di tempat lain: resep yang asal campur, nama wifi yang aneh, cerita sebelum tidur untuk keponakan.',
          'Pertanyaannya tetap bisa dipakai di sana. Apa yang menyalakannya, kenapa kamu bertahan, dan kapan terakhir kali kamu melakukannya?') +
        p('Mungkin juga jawabannya “belum pernah, tapi ingin”. Simpan keinginan itu, satu jam saja sudah cukup untuk mencobanya.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Kirimkan ceritanya kepada satu orang. Tidak perlu menyertakan kodenya. Cukup begini:') +
        quote('“Aku baru ingat pernah bikin [ciptaan]. Gunanya nggak ada. Kamu pernah bikin yang lebih parah?”') +
        p('Hampir semua programmer menyimpan jawaban untuk pertanyaan itu, dan jarang sekali ditanya. Kamu akan mendapat cerita yang bagus, mungkin juga teman untuk membuat yang berikutnya.',
          'Kalau setelah semua ini tanganmu ingin membuat sesuatu yang lebih tidak berguna lagi, ikuti saja. Rekornya boleh dipecahkan pekan ini, tanpa perlu diumumkan kepada siapa pun.') },
    ],
  },
];
