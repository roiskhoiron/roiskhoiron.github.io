import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, anatomy, quad, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w30-01-kita-mulai-dari-nol-saja',
    title: '“Kita Mulai dari Nol Saja”: Usul yang Lahir dari Rasa Lelah',
    excerpt: 'Permintaan satu kalimat makan waktu tiga minggu, lalu muncul keinginan membuang semuanya. Periksa dulu apa yang sebenarnya sedang kamu usulkan.',
    tags: ['Kode lama', 'Pengambilan keputusan'],
    lead: 'Usul menulis ulang jarang muncul di hari yang tenang. Ia muncul setelah satu perubahan kecil menghabiskan tenagamu, dan saat itu semua yang lama tampak pantas dibuang.',
    sections: [
      { id: 'tiga-minggu', title: 'Satu kalimat, tiga minggu', body:
        p('Sebuah apotek ingin potongan harga untuk pasien langganan berlaku juga ketika mereka memesan lewat telepon. Permintaannya muat dalam satu pesan. Kamu yang mengerjakannya, dan pekerjaan itu baru selesai tiga minggu kemudian.',
          'Penyebabnya mudah kamu sebutkan. Harga dihitung di empat tempat: halaman kasir, pesanan daring, cetak ulang struk, dan laporan bulanan. Mengubah satu berarti mengejar tiga lainnya. Nama kolomnya campuran dua bahasa. Setelah satu bagian dibetulkan, halaman yang tidak ada hubungannya ikut rusak.',
          'Di rapat berikutnya kamu berkata, “Kita mulai dari nol saja.” Rekan di sebelahmu mengangguk cepat, seperti orang yang akhirnya diizinkan mengatakan hal yang sama. Pemilik apotek tidak ikut mengangguk.',
          'Perbedaan reaksi itu wajar. Kamu dan rekanmu baru saja merasakan sakitnya. Pemilik apotek mendengar bahwa alat yang dipakai pegawainya setiap hari akan diganti seluruhnya, karena satu potongan harga.') },
      { id: 'isi', title: 'Tiga hal di dalam satu usul', body:
        p('Kalimat itu terdengar seperti satu keputusan teknis. Kalau dibuka, isinya campuran dari hal yang sangat berbeda mutunya.') +
        anatomy('Membongkar satu kalimat usul', 'Potongan pertama adalah pengalaman. Dua potongan lainnya masih dugaan.',
          ['Kode ini menyulitkan kita,', 'Keluhan yang nyata. Kamu punya buktinya: tiga minggu kerja.'],
          ['jadi semuanya diganti,', 'Obat yang dipilih sebelum letak sakitnya diperiksa.'],
          ['tiga bulan juga selesai.', 'Angka yang keluar dari perasaan, belum dari hitungan.']) +
        p('Karena potongan pertama benar, dua lainnya ikut terasa benar. Orang di rapat pun sulit membantah. Mereka tidak bisa menyangkal kesulitanmu, dan mereka tidak tahu cara menanyakan sisanya.') },
      { id: 'angka', title: 'Dari mana angka “tiga bulan” datang', body:
        p('Tiga bulan adalah angka yang nyaman. Cukup panjang untuk terdengar serius, cukup pendek untuk disetujui. Coba perhatikan apakah kamu bisa menjawab pertanyaan ini: tiga bulan itu berisi apa saja? Berapa layar, berapa aturan harga, berapa jenis pembayaran?',
          'Kalau jawabannya belum ada, angka itu mengukur ' + b('seberapa ingin kamu memulainya') + '. Begitu diucapkan di depan pemilik usaha, ia berubah menjadi janji. Pemilik akan menunda pembelian alat, menyusun ulang jadwal pegawai, atau menolak tawaran aplikasi lain berdasarkan angka tersebut.',
          'Lebih aman menyebut yang memang kamu tahu: “Saya belum bisa menyebut lamanya. Yang bisa saya sebut, tiga perubahan terakhir macet di hitungan harga.”') },
      { id: 'selama', title: 'Pertanyaan yang biasanya belum dipikirkan', body:
        p('Pemilik apotek bertanya pendek: selama tiga bulan itu, apotek saya memakai yang mana?',
          'Pertanyaan ini mengena karena bayanganmu selalu tentang versi yang sudah jadi. Di antaranya ada masa panjang ketika versi lama tetap melayani pasien. Pajak bisa berubah, pemasok bisa mengganti format faktur, dan bug lama tetap harus ditutup.') +
        table(['Selama versi baru dibuat', 'Yang harus dijawab'],
          ['Ada bug di versi lama', 'Siapa yang memperbaikinya, dan berapa hari seminggu?'],
          ['Ada permintaan baru', 'Dikerjakan di lama, di baru, atau di keduanya?'],
          ['Aturan pemerintah berubah', 'Versi mana yang wajib ikut lebih dulu?'],
          ['Hari pindah tiba', 'Data lama masuk bagaimana, dan bisa kembali atau tidak?']) +
        p('Empat baris ini sering lebih mahal daripada menulis kodenya. Usul yang belum menjawabnya masih berupa keinginan, dan itu tidak apa-apa selama disebut demikian.') },
      { id: 'sakit', title: 'Cari tempat sakitnya dulu', body:
        p('Kembali ke tiga minggu tadi. Hampir semua waktunya habis di hitungan harga yang tersebar. Halaman stok tidak menyulitkanmu. Cetak label tidak menyulitkanmu. Daftar pasien malah belum pernah kamu buka.',
          'Jadi keluhan yang jujur berbunyi: “Harga dihitung di empat tempat, dan setiap perubahan harga jadi mahal.” Kalimat ini lebih sempit, bisa diperiksa, dan memberi pilihan obat yang jauh lebih kecil daripada mengganti seluruh aplikasi.',
          'Pemilik usaha juga lebih mudah menilainya. Ia tidak paham kerangka kerja apa yang usang, tetapi ia paham bahwa empat tempat menghitung harga bisa menghasilkan empat angka berbeda. Mungkin ia malah punya ceritanya: pasien yang pernah protes karena angka di struk tidak sama dengan yang disebut lewat telepon.') },
      { id: 'boleh', title: 'Usulnya tetap boleh diajukan', body:
        p('Semua ini tidak berarti kamu harus diam dan bertahan. Rasa lelahmu adalah data yang berharga, karena orang di luar kode tidak bisa merasakannya. Kalau dipendam, tim akan mengira semuanya baik-baik saja sampai seseorang mengundurkan diri.',
          'Bisa juga ujungnya memang penulisan ulang. Untuk sampai ke sana dengan selamat, kamu perlu tahu apa yang ada di dalam kode lama, siapa yang bergantung padanya, dan berapa ongkos merawat dua versi sekaligus.',
          'Untuk hari ini cukup satu perubahan kecil. Saat kalimat “mulai dari nol saja” sampai di ujung lidah, ganti dengan satu kalimat yang menyebut tempat dan akibatnya. Kalau kamu tidak bisa menyebut tempatnya, itu petunjuk bahwa pekerjaan pertamamu adalah mencari.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w30-02-tiga-bulan-terlanjur-disebut',
    title: 'Kamu Baru Saja Menyebut “Tiga Bulan” di Depan Pemilik Usaha',
    excerpt: 'Angkanya sudah terucap, ruangan menunggu, dan kamu sadar belum pernah menghitungnya. Ini yang bisa dilakukan dalam sepuluh menit berikutnya.',
    tags: ['Estimasi', 'Komunikasi'],
    lead: 'Di catatanmu ada gambar lima kotak yang rapi. Lalu seseorang bertanya apa yang dipakai usahanya selama kotak itu dibangun, dan kamu mencari jawabannya di kertas yang tidak memuatnya.',
    sections: [
      { id: 'ruangan', title: 'Yang terjadi di ruangan itu', body:
        p('Aplikasi pengelola rumah kos sedang dibahas. Kamu mengusulkan menulis ulang karena hitungan tagihan bulanan sudah terlalu kusut. Percakapan sesudahnya berjalan cepat, lebih cepat daripada kemampuanmu berpikir.') +
        chat('Tiga puluh detik yang menentukan', 'Percakapannya contoh. Perhatikan bahwa pertanyaan kedua tidak ada di catatanmu.',
          { who: 'Pemilik kos', text: 'Berapa lama?' },
          { who: 'Kamu', text: 'Tiga bulan.', me: true },
          { who: 'Pemilik kos', text: 'Selama tiga bulan itu, tagihan penghuni keluar dari mana?' },
          { who: 'Kamu', text: 'Hmm. Sebentar.', me: true }) +
        p('Baris terakhir disusul hening yang terasa memalukan. Padahal di situlah rapat mulai berguna. Pertanyaan pemilik kos memindahkan pembicaraan dari kode ke hal yang ia tanggung setiap tanggal satu.') },
      { id: 'dorongan', title: 'Kenapa angkanya meluncur sendiri', body:
        p('Pertanyaan “berapa lama” menuntut bilangan. Diam sebentar saja terasa seperti mengaku tidak mampu, jadi otakmu mengambil bilangan yang paling mudah diterima. Bilangan itu sering bulat: satu bulan, tiga bulan, setengah tahun.',
          'Kamu juga baru saja meyakinkan orang. Menjawab “belum tahu” terasa akan merobohkan usulmu sendiri. Rekan yang duduk di sampingmu mungkin tahu angkanya meragukan, tetapi mengoreksimu di depan orang lain terasa tidak setia, jadi ia ikut diam. Akhirnya angka dipakai sebagai alat untuk meyakinkan, padahal pendengarnya menerima angka itu sebagai hasil pengukuran.') },
      { id: 'tanda', title: 'Tanda bahwa angkamu berupa harapan', body:
        ul('Kamu tidak bisa menyebut apa yang selesai di bulan pertama.',
          'Angkanya sama untuk siapa pun yang mengerjakan, satu orang atau tiga orang.',
          'Rekanmu mendengar angka itu untuk pertama kali di rapat yang sama.',
          'Kamu membayangkan pekerjaannya sebagai gambar, belum sebagai daftar.',
          'Tidak ada ruang untuk memindahkan data penghuni, padahal tagihan yang menunggak harus ikut pindah.') +
        p('Satu tanda saja sudah cukup untuk berhenti mempertahankan angkanya. Semakin lama kamu membelanya, semakin mahal nanti menariknya.') },
      { id: 'sepuluh', title: 'Sepuluh menit berikutnya', body:
        story('Dari angka ke pertanyaan yang benar', 'Pembagian menitnya contoh. Yang penting, koreksinya terjadi sebelum rapat bubar.',
          { at: 'Menit 0–1', title: 'Akui asal angkanya', text: '“Tiga bulan tadi perasaan saya, belum hitungan.”', tag: 'paling berat' },
          { at: 'Menit 1–4', title: 'Tulis pertanyaannya', text: 'Catat kata demi kata: tagihan keluar dari mana selama itu?' },
          { at: 'Menit 4–7', title: 'Minta hari terburuk', text: 'Kapan aplikasi ini sama sekali tidak boleh berhenti?' },
          { at: 'Menit 7–9', title: 'Janjikan pemeriksaan', text: 'Sebut hari kamu kembali dan apa yang kamu bawa.', mood: 'up' },
          { at: 'Menit 10', title: 'Jaga supaya tidak menyebar', text: 'Minta angka tadi tidak dicatat sebagai jadwal.', mood: 'up' }) +
        p('Pertanyaan di menit keempat menghasilkan informasi yang tidak ada di kode mana pun. Mungkin tanggal satu sampai lima adalah hari sakral, karena hampir semua penghuni membayar di rentang itu. Mungkin juga ada penghuni yang membayar per tiga bulan dan selalu ditagih dengan cara khusus.') },
      { id: 'kalimat', title: 'Kalimat yang bisa kamu pinjam', body:
        quote('“Saya tarik dulu angka tiga bulannya, karena belum saya hitung. Saya butuh waktu sampai [hari] untuk memeriksa dua hal: bagian mana yang paling sering menghambat, dan bagaimana tagihan tetap keluar selama perbaikan. Setelah itu baru saya sebut lamanya.”') +
        p('Kalimat ini mempertahankan keluhanmu dan melepaskan janjimu. Pemilik kos mendapat dua hal yang ia butuhkan: tahu bahwa kekhawatirannya didengar, dan tahu kapan mendapat jawaban.',
          'Kalau rapat sudah bubar, kirim pesan yang sama pada hari itu juga. Koreksi yang datang beberapa jam kemudian masih dibaca sebagai ketelitian. Koreksi pada bulan kedua dibaca sebagai alasan.') },
      { id: 'kembali', title: 'Apa yang kamu bawa saat kembali', body:
        p('Janji memeriksa hanya berguna kalau hasilnya berbentuk. Kamu tidak perlu datang dengan rencana lengkap. Tiga hal sudah cukup untuk rapat kedua:') +
        ol('Satu bagian yang paling sering menghambat, disertai dua atau tiga contoh pekerjaan yang macet di sana.',
          'Jawaban untuk pertanyaan tagihan: versi mana yang mengeluarkannya, dan siapa yang menjaganya.',
          'Rentang waktu untuk langkah pertama saja, bersama hal yang membuat rentang itu bisa melebar.') +
        p('Dengan bahan itu, pembicaraan bergeser dari “percaya atau tidak” menjadi “mulai dari mana”. Bisa jadi pemilik kos justru setuju lebih cepat, karena yang ia setujui sekarang jauh lebih kecil dan tanggal satunya aman.') },
      { id: 'jangan', title: 'Yang sebaiknya tidak dilakukan', body:
        p('Jangan menjawab dengan menambah angka: “Kalau begitu empat bulan.” Kamu hanya mengganti tebakan lama dengan tebakan baru, dan sekarang ada dua angka yang harus dijelaskan.',
          'Jangan pula mengalihkan ke istilah teknis. Menjelaskan arsitektur kepada orang yang bertanya soal tagihan membuatnya merasa pertanyaannya bodoh, padahal pertanyaannya yang paling tajam di ruangan itu.',
          'Untuk pekerjaan yang benar-benar kecil, semua ini berlebihan. Mengganti skrip pengingat yang hanya kamu pakai sendiri boleh ditaksir sambil lalu. Begitu ada orang lain yang menggantungkan tanggal satunya pada aplikasi itu, angkamu perlu punya isi.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w30-03-beri-nama-rasa-sakitnya',
    title: 'Beri Nama Tempat Sakitnya Sebelum Memilih Obat',
    excerpt: '“Kodenya jelek” terlalu lebar untuk diobati. Pelajari cara mengubah rasa kesal menjadi satu keluhan yang menunjuk tempat, akibat, dan ukurannya.',
    tags: ['Kode lama', 'Pemecahan masalah'],
    lead: 'Orang yang berkata “badan saya sakit semua” biasanya punya satu titik yang paling sakit. Kode lama juga begitu, dan titik itu menentukan apakah kamu butuh plester atau operasi.',
    sections: [
      { id: 'prinsip', title: 'Keluhan yang lebar meminta obat yang lebar', body:
        p('Ukuran obat cenderung mengikuti ukuran kalimat yang dipakai untuk mengeluh. Kalau kalimatnya “semuanya berantakan”, satu-satunya obat yang cocok adalah mengganti semuanya. Kalau kalimatnya “mengubah harga roti harus dilakukan di empat berkas”, obat yang cocok adalah menyatukan empat berkas itu.',
          'Kodenya sama persis di kedua kalimat. Yang berbeda hanya ketelitian saat menunjuk. Karena itu, pekerjaan pertama sebelum menulis ulang adalah pekerjaan bahasa: ' + b('sebut tempatnya, sebut akibatnya, sebut seberapa sering terjadi') + '.') },
      { id: 'menyebar', title: 'Kenapa rasa sakit terasa menyebar', body:
        p('Ada alasan wajar kenapa kamu sulit menunjuk satu titik. Kesal yang muncul di satu berkas terbawa ke berkas berikutnya. Setelah dua jam melawan hitungan harga, nama variabel yang aneh di halaman lain ikut membuatmu marah, padahal di hari biasa kamu hanya akan mengangkat bahu.',
          'Kejelekan juga lebih mudah dilihat daripada kerugian. Indentasi yang kacau langsung tampak. Kerugian karena harga dihitung di empat tempat baru tampak kalau kamu menelusuri waktu yang habis. Mata memilih yang mudah, jadi daftar keluhanmu penuh hal yang jelek tetapi sebenarnya tidak menghambat siapa pun.') +
        quad('Jelek dan menghambat itu dua hal', 'Kotak yang disorot layak mendapat tenagamu lebih dulu.',
          ['Jarang disentuh', 'Sering disentuh'], ['Menghambat', 'Hanya jelek'],
          [['Catat dulu', 'Impor data tahunan yang rapuh'], ['Obati sekarang', 'Hitungan harga di empat berkas'], ['Biarkan', 'Halaman lama bergaya kuno'], ['Rapikan sambil lewat', 'Nama variabel campur bahasa']], 1) },
      { id: 'contoh', title: 'Dari kesal menjadi bisa dikerjakan', body:
        p('Ambil aplikasi toko roti. Kamu merasa seluruhnya perlu diganti. Coba telusuri tiga kejadian terakhir yang membuatmu merasa begitu, lalu tulis ulang keluhannya.') +
        vs('Mempersempit keluhan', 'Versi kesal', 'Versi yang menunjuk',
          ['Kodenya kusut', 'Harga roti dihitung di empat berkas'],
          ['Selalu ada bug baru', 'Dua bug terakhir muncul karena satu berkas terlewat'],
          ['Tidak ada yang berani menyentuh', 'Tidak ada tes untuk pesanan kue ulang tahun'],
          ['Teknologinya kuno', 'Versi pustaka cetak struk tidak lagi diperbarui']) +
        p('Cara menelusurinya sederhana. Buka perubahan yang kamu buat pada tiap kejadian, lihat berkas mana saja yang tersentuh, lalu tanyakan bagian mana yang membuatmu berhenti paling lama. Sering kali berkas yang sama muncul lagi.',
          'Kolom kanan berisi empat pekerjaan yang ukurannya berbeda, dan masing-masing bisa selesai tanpa menunggu yang lain. Tiga baris pertama bahkan saling membantu: setelah ada tes, menyatukan hitungan harga menjadi jauh lebih aman.') },
      { id: 'rumah', title: 'Prinsip yang sama pada rumah bocor', body:
        p('Setiap musim hujan, ruang tengah basah. Penghuninya mulai membicarakan pindah rumah. Tukang yang berpengalaman naik ke atap saat hujan, mencari titik masuk air, dan menemukan satu talang yang tersumbat daun. Air mengalir lewat rangka plafon, jadi yang basah tiga ruangan, sedangkan sumbernya satu.',
          'Kadang ia turun dengan kabar lain: rangka atapnya sudah lapuk dimakan rayap di banyak titik. Pada keadaan itu mengganti seluruh atap memang masuk akal. Kedua kesimpulan datang dari pemeriksaan yang sama, dan keduanya lebih bisa dipercaya daripada keputusan yang dibuat sambil mengepel lantai.',
          'Perhatikan juga kapan ia naik: saat hujan, ketika airnya sedang mengalir. Padanannya di kode adalah mencatat hambatan ketika kamu sedang mengalaminya. Seminggu kemudian yang tersisa hanya rasa kesal, sedangkan jalur airnya sudah kering.') },
      { id: 'retak', title: 'Di mana prinsip ini melemah', body:
        ul(b('Titik sakitnya memang di mana-mana.') + ' Kalau lima pekerjaan terakhir macet di lima tempat berbeda dengan sebab yang sama, sebabnya ada di fondasi. Sebut fondasinya, misalnya data yang tidak punya pemilik jelas.',
          b('Sakitnya belum terasa.') + ' Landasan yang segera kehilangan pembaruan keamanan tidak menghambat pekerjaan harian, sampai suatu hari ia menghambat semuanya.',
          b('Namanya dipakai untuk menghindar.') + ' Menunjuk satu titik kecil lalu tidak pernah mengobatinya sama saja dengan mengeluh.') +
        p('Jadi titik sakit adalah tempat mulai menyelidiki. Ia bisa mengecil menjadi satu perbaikan, dan bisa pula membuka masalah yang lebih besar dari dugaanmu.') },
      { id: 'pakai', title: 'Satu kalimat untuk dicoba', body:
        p('Saat ingin mengeluh tentang kode, isi pola ini: “Setiap kali kita perlu [pekerjaan], kita terhambat di [tempat], akibatnya [kerugian].” Untuk toko roti: “Setiap kali kita perlu mengubah harga, kita terhambat di empat berkas, akibatnya promo telat tayang.”',
          'Kalau bagian tempatnya tidak bisa kamu isi, jangan mengusulkan apa-apa dulu. Kerjakan satu perubahan lagi sambil mencatat di mana jarum jam paling lama berhenti. Catatan sepanjang satu pekerjaan biasanya sudah cukup untuk menemukannya.',
          'Lelahnya sendiri tidak perlu disembunyikan. Kamu boleh berkata sedang lelah dengan kode ini. Kalimat itu hanya perlu ditemani kalimat kedua yang menunjuk.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w30-04-kali-ini-sudah-tahu-caranya',
    title: 'Mitos: Kali Ini Pasti Cepat, Kita Sudah Tahu Caranya',
    excerpt: 'Pengalaman membuat versi pertama memang membantu, tetapi hanya untuk bagian yang pernah kamu sentuh. Buka daftar menu sebelum menyebut angka.',
    tags: ['Estimasi', 'Kode lama'],
    lead: 'Versi pertama dibuat sambil meraba-raba, jadi versi kedua mestinya lancar. Masuk akal, sampai kamu membuka daftar menu dan menemukan sembilan halaman yang belum pernah kamu lihat kodenya.',
    sections: [
      { id: 'benar', title: 'Bagian yang memang benar', body:
        p('Keyakinan ini punya dasar. Dulu tim belum tahu bahwa anggota koperasi bisa punya dua pinjaman berjalan. Dulu tidak ada yang menyangka angsuran bisa dibayar sebagian. Sekarang kamu tahu keduanya, dan rancangan barumu langsung menampungnya.',
          'Kamu juga lebih terampil. Pola yang dulu dicari berhari-hari sekarang sudah ada di jari. Untuk bagian yang kamu kenal, versi kedua hampir pasti lebih rapi.',
          'Kekeliruannya terjadi satu langkah sesudahnya, saat pengetahuan tentang ' + b('sebagian') + ' dipakai untuk menaksir ' + b('keseluruhan') + '.') },
      { id: 'senyap', title: 'Bagian yang senyap paling mudah terlupa', body:
        p('Pengetahuanmu tentang aplikasi dibentuk oleh keluhan. Halaman pinjaman sering bermasalah, jadi kamu hafal isinya. Halaman pembagian sisa hasil usaha hanya dibuka setahun sekali dan selalu benar, jadi tidak seorang pun membicarakannya.',
          'Bagian yang tidak pernah rewel sering kali tenang karena dulu ada yang mengerjakannya dengan teliti. Ia sudah memuat pembulatan yang disepakati pengurus, anggota yang keluar di tengah tahun, dan simpanan yang diwariskan. Saat kamu menyebut “tiga bulan”, bagian ini tidak ikut dihitung, karena ia bahkan tidak muncul di ingatan.',
          'Pemakainya juga jarang mengingatkan. Pengurus mengira kamu tahu bahwa halaman itu ada, karena bagi mereka ia sama nyatanya dengan halaman pinjaman.') +
        iceberg('Aplikasi koperasi di ingatanmu', 'Yang di atas sering kamu buka. Yang di bawah tetap harus ada di versi baru.', 'Pinjaman, angsuran, data anggota',
          'Pembagian hasil usaha tahunan', 'Anggota keluar di tengah tahun', 'Cetak kartu untuk anggota lansia', 'Berkas laporan untuk dinas', 'Pindah buku antarcabang') },
      { id: 'biaya', title: 'Apa yang dibayar karena mitos ini', body:
        p('Biaya pertamanya jelas: jadwal meleset. Yang lebih menyakitkan adalah waktunya. Bagian senyap cenderung ditemukan di akhir, ketika tanggal pindah sudah diumumkan. Laporan untuk dinas baru dicari sepuluh hari sebelum tenggat, dan saat itu tidak ada lagi ruang untuk bertanya.',
          'Biaya kedua adalah kepercayaan diri yang menular. Kalimat “kita sudah tahu caranya” membuat orang lain berhenti memeriksa. Bendahara yang tadinya ingin bertanya soal pembulatan jadi diam, karena ia mengira kamu sudah memikirkannya.',
          'Ada juga biaya yang jarang diakui: penyelamatan di menit akhir. Karena bagian yang terlupa harus segera ada, ia ditulis tergesa-gesa dan ditempel di tempat yang tersedia. Versi baru yang dijanjikan rapi sudah punya pojok kusut sebelum hari pertama dipakai.') },
      { id: 'hitung', title: 'Ganti keyakinan dengan hitungan menu', body:
        p('Ada pemeriksaan murah yang bisa dilakukan sebelum menyebut angka. Buka aplikasi dengan akun yang aksesnya paling luas, lalu catat setiap menu, submenu, tombol cetak, dan pekerjaan terjadwal. Beri tanda berdasarkan hubunganmu dengan kodenya.') +
        table(['Tanda', 'Artinya', 'Perlakuan di taksiran'],
          ['Pernah kuubah', 'Kamu tahu aturannya', 'Taksir seperti biasa'],
          ['Pernah kubaca', 'Kamu tahu bentuknya', 'Taksir longgar, tanyakan pemakainya'],
          ['Belum pernah kubuka', 'Kamu tidak tahu isinya', 'Baca dulu, jangan beri angka']) +
        p('Hitung proporsinya. Kalau dari tiga puluh menu ada dua belas yang belum pernah dibuka siapa pun di tim, kamu baru mengenal sebagian dari yang akan kamu bangun. Angka itu contoh, tetapi menghitung milikmu sendiri hanya butuh sekitar setengah jam.',
          'Jangan lupa memeriksa hal yang tidak punya menu: pekerjaan yang berjalan tengah malam, surel otomatis, dan berkas yang diambil sistem lain. Bagian ini paling sering baru ketahuan setelah berhenti berjalan.',
          'Hasil hitungannya sekaligus menjadi rencana baca. Ambil dua menu yang belum pernah dibuka, duduklah bersama bendahara yang memakainya, lalu lihat berapa aturan baru yang muncul. Dua contoh itu memberimu gambaran kasar tentang sepuluh menu lainnya.') },
      { id: 'jebakan', title: 'Pengetahuan baru juga membawa godaan', body:
        p('Orang yang merasa sudah tahu caranya cenderung ingin memperbaiki semua kekurangan versi pertama sekaligus. Sekalian dibuat untuk banyak cabang. Sekalian pakai rancangan yang lebih luwes. Setiap “sekalian” menambah hal yang justru belum pernah kamu buat.',
          'Akibatnya versi kedua berisi dua jenis ketidaktahuan: bagian lama yang belum kamu kenal, dan bagian baru yang belum pernah ada. Pilih satu. Kalau tujuannya mengganti, tahan dulu keinginan menambah.') },
      { id: 'kapan', title: 'Kapan kalimat itu memang boleh dipercaya', body:
        p('Mitos ini menjadi kenyataan pada sistem yang kecil dan utuh di kepala satu orang. Kalau kamu menulis versi pertamanya sendiri, masih merawatnya, dan bisa menyebut semua aturannya tanpa membuka berkas, taksiranmu punya pijakan.',
          'Ia juga berlaku untuk potongan yang sempit. “Kita sudah tahu cara membuat halaman angsuran” jauh lebih bisa dipertanggungjawabkan daripada “kita sudah tahu cara membuat aplikasi koperasi”.',
          'Jadi lain kali kalimat ini terucap, lanjutkan dengan satu pertanyaan: menu mana yang belum pernah kita buka? Kalau semua orang bisa menjawab “tidak ada”, silakan percaya diri.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w30-05-empat-pertanyaan-selembar-kertas',
    title: 'Empat Pertanyaan di Selembar Kertas Sebelum Usul Tulis Ulang',
    excerpt: 'Latihan satu jam untuk menguji keinginan menulis ulang: tiga pekerjaan terlama, tempat macetnya, perawat versi lama, dan permintaan yang ditunda.',
    tags: ['Pengambilan keputusan', 'Kode lama'],
    lead: 'Kertasnya cukup satu, dan jawabannya boleh jelek. Yang tidak boleh adalah membawa usul besar ke rapat sebelum empat kotak di kertas itu terisi.',
    sections: [
      { id: 'siap', title: 'Yang kamu perlukan', body:
        p('Siapkan satu jam, riwayat tiket atau catatan commit, dan satu rekan kalau ada. Lipat kertas menjadi empat bagian. Setiap bagian menampung satu pertanyaan.',
          'Contoh yang akan kita isi adalah aplikasi bengkel motor: menerima kendaraan, mencatat suku cadang, menghitung ongkos, dan mencetak nota. Kamu dan satu rekan merawatnya, dan kalian berdua ingin memulai dari awal.',
          'Isi bersama kalau bisa. Kertas yang diisi berdua mengurangi kemungkinan bahwa isinya hanya kekesalan satu orang.') },
      { id: 'satu', title: 'Kotak 1: tiga pekerjaan terlama', body:
        p('Tulis tiga pekerjaan terakhir yang terasa jauh lebih lama dari seharusnya, lalu tempat macetnya. Ambil dari riwayat, jangan dari ingatan. Ingatan menyimpan yang paling menyebalkan, sedangkan riwayat menyimpan yang benar-benar memakan hari. Hitung dari hari pekerjaan mulai disentuh sampai benar-benar dipakai, termasuk perbaikan susulannya.') +
        table(['Pekerjaan', 'Lama', 'Macet di mana'],
          ['Paket servis dengan potongan', '9 hari', 'Hitungan ongkos ada di nota dan di laporan'],
          ['Suku cadang titipan pemasok', '7 hari', 'Ongkos dan bagi hasil tercampur'],
          ['Garansi pengerjaan ulang', '6 hari', 'Ongkos nol membuat laporan salah']) +
        p('Harinya contoh. Kolom ketiga yang paling berharga, jadi tulis sespesifik mungkin. “Kodenya ribet” belum boleh masuk ke sana. Kalau kamu dan rekanmu mengisi kolom itu secara terpisah lalu membandingkannya, perbedaan jawaban kalian juga layak dibicarakan.') },
      { id: 'dua', title: 'Kotak 2: apakah macet di tempat yang sama?', body:
        p('Baca kolom ketiga dari atas ke bawah dan lingkari kata yang berulang. Di contoh ini, kata “ongkos” muncul tiga kali. Jawabannya ya.',
          'Jawaban “ya” adalah kabar baik. Ia berarti sebagian besar rasa sakitmu punya satu alamat. Kamu bisa mengganti hitungan ongkos saja, sementara penerimaan kendaraan dan stok tetap berjalan seperti kemarin.',
          'Kalau jawabannya “tidak”, periksa sebabnya. Tiga tempat berbeda dengan sebab yang sama, misalnya tidak ada tes sama sekali, masih menunjuk ke satu obat. Tiga tempat dengan tiga sebab yang berbeda berarti kamu punya tiga pekerjaan, dan menulis ulang tidak otomatis menyelesaikan ketiganya.') },
      { id: 'tiga', title: 'Kotak 3: siapa merawat versi lama?', body:
        p('Tulis satu nama dan jumlah hari per minggu. Bengkel tetap buka setiap hari, jadi nota yang salah cetak harus dibetulkan hari itu juga. Kalau kalian hanya berdua dan perawatan menghabiskan dua hari kerja per minggu, tenaga untuk versi baru tinggal delapan dari sepuluh hari orang.',
          'Kotak ini sering dibiarkan kosong karena jawabannya tidak enak. Menulis “kami berdua, sambil jalan” sama dengan mengaku belum punya rencana. Biarkan saja tulisan itu di kertas supaya terlihat oleh yang membacanya.',
          'Pertimbangkan juga siapa yang akan merasa kebagian pekerjaan sisa. Kalau satu orang terus merawat yang lama sementara yang lain membangun yang baru, pengetahuan tentang bengkel berkumpul di orang pertama, dan rancangan baru ditulis oleh orang yang jarang mendengar keluhan. Bergiliran setiap dua pekan mengurangi masalah ini.') },
      { id: 'empat', title: 'Kotak 4: permintaan mana yang ditunda?', body:
        p('Buka daftar permintaan pengguna dan salin tiga teratas. Di sebelah masing-masing, tulis apa akibatnya kalau menunggu sampai versi baru selesai.') +
        ul('Pengingat servis berkala: pelanggan lama berhenti datang, tetapi masih bisa ditelepon satu per satu oleh petugas depan.',
          'Pembayaran nontunai: antrean di kasir makin panjang setiap akhir pekan.',
          'Laporan pajak: ada tenggat, tidak bisa ditunda.') +
        p('Tanyakan akibatnya kepada orang bengkel, jangan ditebak. Hal yang menurutmu bisa menunggu sering ternyata sedang ditutup dengan kerja tangan yang melelahkan.',
          'Baris terakhir langsung mengubah pembicaraan. Ada satu hal yang wajib dikerjakan di versi lama, apa pun keputusan kalian.') },
      { id: 'baca', title: 'Membaca kertas yang sudah terisi', body:
        p('Sekarang lihat keempat kotak bersamaan. Untuk bengkel tadi, kesimpulannya cukup jelas: sakitnya di hitungan ongkos, tenaganya terbatas, dan ada laporan pajak yang tidak bisa menunggu. Usul yang masuk akal adalah memisahkan hitungan ongkos ke satu tempat, lalu mengerjakan laporan pajak di atasnya.') +
        checks('Kertasmu siap dibawa ke rapat kalau',
          'Tiga pekerjaan terlama diambil dari riwayat.',
          'Setiap tempat macet disebut dengan nama berkas atau hitungannya.',
          'Ada satu nama untuk merawat versi lama, lengkap dengan harinya.',
          'Tiga permintaan yang tertunda ditulis beserta akibatnya.',
          'Ada satu usul yang lebih kecil daripada mengganti semuanya.') +
        p('Kertas ini tidak dirancang untuk mematikan usulmu. Kalau setelah terisi kamu tetap yakin perlu menulis ulang, kamu datang dengan empat jawaban yang pasti akan ditanyakan orang.',
          'Batasnya juga perlu diketahui: tiga pekerjaan adalah contoh yang kecil. Kalau hasilnya meragukan, tambah menjadi enam sebelum mengambil kesimpulan. Simpan kertasnya, beri tanggal, dan ulangi beberapa bulan lagi untuk melihat apakah kata yang dilingkari masih sama.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w30-06-hari-ingin-membuang-semuanya',
    title: 'Hari Ketika Kamu Ingin Membuang Semua Kodenya',
    excerpt: 'Ingat satu kejadian yang membuatmu berpikir lebih cepat menulis ulang. Jam, pemicu, dan ujung ceritanya memberi petunjuk tentang masalah aslinya.',
    tags: ['Refleksi', 'Kode lama'],
    lead: 'Pilih satu hari saja. Hari ketika kamu menutup editor, bersandar, dan yakin bahwa semua ini lebih cepat dibuat ulang dari awal.',
    sections: [
      { id: 'jam', title: 'Pukul berapa pikiran itu datang?', body:
        p('Mulai dari yang terdengar remeh. Pukul berapa? Sudah hari ke berapa hal yang sama belum beres? Kamu sedang sendirian atau baru saja ditanya, “Sudah selesai belum?”',
          'Kalau jawabannya larut malam di hari ketiga, sebagian dari keinginan itu datang dari badan yang lelah. Ini tidak membuat keluhanmu palsu. Artinya kamu perlu melihatnya sekali lagi di pagi hari sebelum menjadikannya usul.',
          'Kalau pikiran itu datang pukul sepuluh pagi, saat kamu segar dan pekerjaannya biasa saja, perhatikan baik-baik. Kesimpulan yang tetap sama di jam terbaikmu lebih layak ditindaklanjuti.',
          'Lihat juga hari sebelumnya. Keinginan membuang sering datang setelah serangkaian gangguan: rapat mendadak, laporan salah, lalu berkas yang sulit dibaca. Kode menjadi sasaran karena ia satu-satunya yang bisa kamu hapus.') },
      { id: 'pemicu', title: 'Apa kalimat terakhir sebelum kamu menyerah?', body:
        p('Biasanya ada satu temuan yang menjatuhkan semangat. Coba ingat kalimat yang kamu ucapkan dalam hati, lalu cocokkan dengan yang berikut. Kalimat spontan biasanya lebih jujur daripada alasan yang kamu susun belakangan untuk rapat.') +
        table(['Yang kamu ucapkan', 'Yang mungkin sedang terjadi'],
          ['“Lho, dihitung di sini juga?”', 'Ada logika yang disalin. Obatnya menyatukan.'],
          ['“Ini maksudnya apa?”', 'Alasannya hilang. Obatnya bertanya dan mencatat.'],
          ['“Kok yang sana ikut rusak?”', 'Ada keterikatan tersembunyi. Obatnya tes dan pemisahan.'],
          ['“Siapa sih yang nulis begini?”', 'Kamu kesal. Istirahat dulu, lalu baca ulang.']) +
        p('Keempatnya bisa berujung pada keinginan yang sama, tetapi hanya sedikit yang menuntut kode dibuang seluruhnya. Baris terakhir sering berakhir lucu, karena riwayatnya kadang menunjuk ke namamu sendiri.',
          'Kalau kamu ingat dua kalimat sekaligus, pilih yang terucap lebih dulu.') },
      { id: 'ujung', title: 'Lalu, jadi ditulis ulang?', body:
        ul(b('Tidak jadi, dan pekerjaannya tetap selesai.') + ' Artinya kode itu masih bisa diubah, hanya mahal. Cari tahu berapa mahalnya, karena angka itu bahan usul yang bagus. Tanpa angka, orang lain hanya melihat bahwa pekerjaannya toh selesai.',
          b('Tidak jadi, dan kamu menambalnya diam-diam.') + ' Tambalan itu akan menyambut orang berikutnya. Tinggalkan catatan tentang apa yang kamu tahu saat itu.',
          b('Jadi, dan berhasil.') + ' Ingat ukurannya. Kemungkinan besar bagiannya kecil dan kamu paham isinya.',
          b('Jadi, lalu berhenti di tengah.') + ' Sisa keduanya mungkin masih ada di proyek itu. Tulis apa yang membuatnya berhenti, karena sebab yang sama akan datang lagi.') },
      { id: 'pola', title: 'Kejadian tunggal atau pola?', body:
        p('Satu kejadian mudah dibesar-besarkan karena masih hangat, jadi beri ia pembanding.',
          'Sekarang cari kejadian sebelumnya. Kalau kamu butuh waktu lama untuk mengingatnya, hari itu mungkin memang hari yang buruk. Kalau tiga kejadian langsung berbaris di kepala, periksa apakah semuanya terjadi di bagian yang sama.') +
        dots('Seberapa kuat kejadianmu sebagai alasan', 'Titik ini alat bantu membandingkan, tanpa pengukuran.',
          ['Satu malam yang melelahkan', 1, 'Tidur dulu, putuskan besok.'],
          ['Dua kejadian di tempat berbeda', 2, 'Catat, amati yang berikutnya.'],
          ['Tiga kejadian di tempat sama', 4, 'Tempat itu layak diganti.'],
          ['Tiap permintaan kecil makan hari', 5, 'Bawa datanya ke tim.']) },
      { id: 'orang-lain', title: 'Bagaimana cerita itu terdengar dari luar?', body:
        p('Coba bayangkan menceritakan hari itu kepada orang yang menunggu fiturnya, misalnya petugas loket di sebuah puskesmas. Ia tidak melihat berkas yang kusut. Ia melihat perubahan kecil yang tidak kunjung datang dan mendengar bahwa solusinya adalah menunggu lebih lama lagi.',
          'Kalau ceritamu masih masuk akal di telinganya, kamu punya alasan yang bisa diterima banyak orang. Kalau ceritamu hanya masuk akal bagi sesama programmer, ada bagian yang perlu diterjemahkan: berapa lama ia harus menunggu sekarang, dan berapa lama nanti setelah diperbaiki.',
          'Tanyakan pula pada dirimu apa yang ingin kamu dengar waktu itu. Kadang yang dibutuhkan hanya izin untuk memakai dua hari ekstra guna merapikan satu bagian, dan izin itu belum pernah kamu minta.') },
      { id: 'langkah', title: 'Satu langkah kecil', body:
        p('Tulis kejadianmu dalam empat baris: tanggal kira-kira, pekerjaan yang diminta, tempat kamu terhenti, dan kalimat yang kamu ucapkan. Simpan di catatan yang bisa kamu tambah.') +
        quote('Contoh isi: “Selasa sore. Diminta menambah satu jenis layanan di loket. Terhenti di hitungan nomor antrean yang ternyata disalin ke layar tunggu. Kukatakan: lho, dihitung di sini juga?”') +
        p('Setiap kali keinginan membuang semuanya datang lagi, tambahkan empat baris baru. Jangan mengusulkan apa pun dulu. Setelah terkumpul beberapa catatan, baca semuanya dalam sekali duduk. Kamu akan melihat apakah yang berulang itu tempatnya, sebabnya, atau hanya jam tidurmu.',
          'Kalau tidak pernah ada kejadian semacam ini dalam hidupmu, nikmati dulu. Mungkin kodemu memang ramah, atau kamu belum cukup lama tinggal di dalamnya.') },
    ],
  },
];
