import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, iceberg, anatomy, dots, fig, node, ask, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w36-01-halaman-proyek-yang-sepi',
    title: 'Halaman Proyek yang Lampunya Masih Menyala',
    excerpt: 'Pustaka gratis yang kamu pakai bisa kehilangan perawatnya tanpa pengumuman. Begini cara membaca tandanya sebelum jadwalmu bergantung pada versi berikutnya.',
    tags: ['Dependensi', 'Open source'],
    lead: 'Pustaka jarang mati dengan suara keras. Halamannya tetap terbuka, tombol unduhnya tetap bekerja, dan orang-orang masih menulis di sana. Hanya satu orang yang tidak lagi muncul.',
    sections: [
      { id: 'pesanan', title: 'Bug kecil yang membawamu ke sana', body:
        p('Sebuah agen travel memintamu menambah satu baris di e-tiket: nomor kursi dicetak miring di pojok kanan. Kamu memperkirakan setengah hari. Berkas PDF tiketnya dibuat oleh pustaka gratis yang sudah ada sejak proyek dimulai, jadi kamu tinggal memanggil satu fungsi lagi.',
          'Hasilnya aneh. Huruf miringnya menabrak tepi kertas. Kamu memeriksa kodemu, mencoba angka lain, lalu mencari di halaman proyek pustaka itu. Ternyata ada laporan dengan gejala yang sama persis. Di bawahnya, pembuatnya sudah membalas dengan ramah bahwa ia akan melihatnya nanti.',
          'Sampai di sini kebanyakan orang berhenti membaca. Masalahnya sudah diketahui, pembuatnya baik hati, tinggal menunggu. Padahal bagian terpenting dari balasan itu tercetak kecil di sebelah namanya: balasan itu berumur dua tahun.') },
      { id: 'sepi', title: 'Cara sebuah pustaka ditinggalkan', body:
        p('Kita membayangkan proyek yang berakhir akan diumumkan. Kadang memang begitu: pembuatnya menulis pemberitahuan, menunjuk pengganti, atau mengarsipkan proyeknya sehingga halamannya hanya bisa dibaca. Itu akhir yang rapi.',
          'Yang lebih sering terjadi adalah memudar. Pembuatnya pindah kerja, punya anak, sakit, atau kehilangan minat. Ia tidak pernah memutuskan untuk berhenti. Ia hanya menunda satu balasan, lalu satu lagi, sampai membuka halaman itu terasa seperti membuka tagihan lama.') +
        story('Memudar, langkah demi langkah', 'Rentang waktunya contoh. Tidak ada satu hari pun yang bisa disebut hari berhentinya.',
          { at: 'Bulan 0', title: 'Rilis terakhir', text: 'Belum ada yang tahu bahwa ini yang terakhir.', mood: 'up' },
          { at: 'Bulan 3', title: 'Balasan “nanti saya lihat”', text: 'Niatnya sungguhan. Waktunya yang tidak datang.' },
          { at: 'Bulan 8', title: 'Pemakai mulai bertanya', text: '“Ada kabar?” muncul untuk pertama kali.' },
          { at: 'Bulan 14', title: 'Perbaikan dikirim orang lain', text: 'Kodenya ada, tetapi tidak ada yang berhak menerimanya.', tag: 'buntu', mood: 'down' },
          { at: 'Bulan 24', title: 'Kamu datang', text: 'Dan membaca balasan pertama tanpa melihat tanggalnya.', mood: 'down' }) +
        p('Karena tidak ada pengumuman, aplikasimu juga tidak memberi tahu. Tidak ada galat, tidak ada peringatan. Kamu baru tahu ketika membutuhkan sesuatu yang belum ada.') },
      { id: 'ikut', title: 'Yang ikut bergantung padanya', body:
        p('Pustaka yang dipasang di awal proyek punya posisi istimewa. Ia dipilih ketika semuanya masih longgar, sering kali dalam beberapa menit, lalu semua hal lain dibangun di atasnya. Di aplikasi travel tadi, setiap tiket yang pernah dicetak melewati pustaka itu.',
          'Artinya pertanyaan “apakah pustaka ini masih dirawat?” sebenarnya pertanyaan tentang produkmu. Kalau tiket tidak bisa dicetak, penumpang tidak berangkat. Mereka tidak akan peduli bahwa kesalahannya ada di kode orang lain, dan mereka benar.') +
        p('Coba bayangkan percakapannya pada hari itu. Penumpang berdiri di terminal, petugas loket menelepon, dan jawabanmu adalah “menunggu pembuat pustakanya”. Kalimat itu benar secara teknis, dan tidak menolong siapa pun yang sedang memegang koper.') },
      { id: 'tanda', title: 'Membaca tanda dengan adil', body:
        p('Halaman yang sepi belum tentu berarti ditinggalkan. Perawat berlibur, dan sebagian proyek memang berjalan pelan. Jadi kumpulkan beberapa tanda sebelum menyimpulkan:') +
        table(['Yang kamu lihat', 'Kemungkinan artinya'],
          ['Balasan perawat dua minggu lalu', 'Ada orang di rumah, walau lambat'],
          ['Laporan baru dijawab sesama pemakai saja', 'Komunitas hidup, perawatnya belum tentu'],
          ['Perbaikan kiriman menumpuk tanpa ditinjau', 'Tidak ada yang memegang kunci rilis'],
          ['Pemberitahuan arsip di atas halaman', 'Sudah berakhir secara resmi'],
          ['Tautan ke proyek penerus', 'Pindah rumah; ikuti alamat barunya']) +
        p('Baris ketiga paling sering terlewat. Ramainya perbaikan yang dikirim orang tampak seperti tanda kehidupan. Tanpa satu orang yang berhak menggabungkannya, semua itu berhenti di depan pintu.') },
      { id: 'rencana', title: 'Rencana yang tidak menunggu', body:
        p('Kalau tandanya mengarah ke pustaka yang ditinggalkan, ubah rencanamu hari itu juga. Jangan menulis “menunggu perbaikan dari pustaka” di tiket kerja, karena baris itu tidak punya tanggal dan tidak punya pemilik.') +
        ol('Cari jalan sementara untuk kebutuhan hari ini, dan catat alasannya di dekat kode.',
          'Periksa apakah sudah ada versi lanjutan yang dirawat orang lain.',
          'Kabari orang yang meminta: fiturnya bisa, tetapi pustaka di bawahnya perlu diganti atau dirawat sendiri.',
          'Jadwalkan waktu khusus untuk memutuskan nasib pustaka itu, terpisah dari pesanan ini.') +
        p('Poin ketiga penting supaya kejutannya tidak datang dua kali. Agen travel tadi mungkin hanya ingin huruf miring, tetapi mereka berhak tahu bahwa pencetak tiketnya berdiri di atas sesuatu yang tidak lagi dijaga.') },
      { id: 'batas', title: 'Tetap baik pada pembuatnya', body:
        p('Mudah sekali merasa kesal di titik ini. Tahan dulu sebelum menulis komentar kedua puluh satu. Orang itu memberimu kode yang bekerja selama bertahun-tahun tanpa bayaran, dan ia tidak pernah menandatangani janji apa pun.',
          'Tidak semua pustaka tua juga perlu dibuang malam ini. Alat kecil yang hanya dipakai di laptopmu boleh terus berjalan. Yang perlu kamu dahulukan adalah pustaka yang dilewati produk dan data orang lain. Mulailah dari satu, buka halamannya, dan lihat apakah masih ada orang di balik lampu yang menyala itu.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w36-02-lega-karena-nanti-saya-lihat',
    title: 'Lega Terlalu Cepat Membaca “Nanti Saya Lihat”',
    excerpt: 'Kamu menemukan bug yang sudah dibalas pembuat pustakanya, lalu ikut tenang. Sepuluh menit berikutnya menentukan apakah rasa tenang itu memang layak.',
    tags: ['Dependensi', 'Kebiasaan kerja'],
    lead: 'Ada rasa lega yang khas ketika bug yang kamu kejar sejak pagi ternyata sudah dilaporkan orang lain. Kamu tidak gila, kodemu tidak salah, dan ada yang sedang mengurusnya. Dua dari tiga hal itu benar.',
    sections: [
      { id: 'momen', title: 'Momen yang mudah dikenali', body:
        p('Misalkan koperasi tempatmu bekerja memakai pemindai kode batang di aplikasi gudangnya. Sejak ponsel petugas diperbarui, kode yang agak lecek tidak terbaca. Setelah satu jam mencari, kamu sampai di laporan bug milik pustaka pemindainya.') +
        chat('Yang terbaca di layar', 'Dua baris pertama membuatmu lega. Baris terakhir ada beberapa gulir di bawahnya.',
          { who: 'Pelapor', text: 'Kode lecek tidak terbaca di versi sistem yang baru.' },
          { who: 'Pembuat pustaka', text: 'Terima kasih laporannya. Saya baru pindah kerja, nanti saya lihat.' },
          { who: 'Pemakai lain', text: 'Halo, ada kabar? Sudah setahun.' }) +
        p('Pada titik ini jarimu cenderung melakukan hal yang sama: menekan tombol ikuti, menutup tab, lalu mengabari gudang bahwa perbaikannya sedang dalam perjalanan.') },
      { id: 'terjadi', title: 'Apa yang sedang terjadi di kepalamu', body:
        p('Kamu datang membawa pertanyaan “apakah ada yang tahu tentang ini?” dan mendapat jawaban ya. Otakmu lalu menukar pertanyaannya dengan yang lain: “apakah ini akan diperbaiki?” Jawabannya terasa sama, padahal belum pernah kamu periksa.',
          'Lelah ikut berperan. Setelah satu jam mencari, balasan ramah dari pembuatnya adalah tempat berhenti yang nyaman. Membaca lebih jauh berarti mungkin menemukan bahwa pekerjaannya belum selesai.',
          'Ada satu penyebab lagi yang sangat biasa. Banyak halaman menulis waktu dengan huruf kecil dan warna pudar. Mata menangkap nama, lencana pemilik proyek, dan kalimat sopannya, lalu melewati bagian yang mengubah artinya.') },
      { id: 'awal', title: 'Tanda awal bahwa leganya palsu', body:
        ul(`${b('Kalimatnya tidak punya waktu.')} “Nanti”, “segera”, dan “kalau sempat” adalah niat. Tidak ada yang bisa kamu tagih dari sana.`,
          `${b('Ada kabar pribadi di dalamnya.')} Pindah kerja, sibuk, sedang sakit. Orang yang menulisnya sedang jujur bahwa proyek ini turun prioritas.`,
          `${b('Komentar terbaru bernada bertanya.')} “Masih dirawat?” hanya ditulis orang yang sudah mencari jawabannya ke mana-mana.`,
          `${b('Tidak ada tautan ke perubahan kode.')} Laporan yang dikerjakan biasanya berujung pada sesuatu yang bisa diklik.`) +
        p('Satu tanda belum membuktikan apa-apa. Dua atau tiga sekaligus sudah cukup untuk mengubah cara kamu mengabari orang lain.') +
        p('Bandingkan dengan balasan yang memang bisa dipegang: “Sudah ketemu penyebabnya, perbaikannya ada di perubahan ini, rilis akhir bulan.” Di sana ada penyebab, tautan, dan waktu. Kalau kamu membaca balasan semacam itu dan akhir bulannya belum lewat, menunggu adalah keputusan yang masuk akal.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Kerjakan ini sebelum menutup tab. Urutannya disusun supaya kamu bisa berhenti begitu jawabannya jelas.') +
        story('Dari lega ke tahu', 'Pembagian menitnya contoh.',
          { at: 'Menit 0–2', title: 'Baca tanggalnya', text: 'Tanggal balasan pembuat, lalu tanggal komentar paling baru.' },
          { at: 'Menit 2–4', title: 'Gulir sampai bawah', text: 'Cari orang yang sudah menemukan jalan keluar. Sering ada satu.' },
          { at: 'Menit 4–6', title: 'Buka daftar rilis', text: 'Apakah ada versi yang terbit sesudah balasan itu?', tag: 'penentu' },
          { at: 'Menit 6–8', title: 'Cari versi lanjutan', text: 'Mungkin ada salinan yang dirawat orang lain. Catat dulu, jangan langsung dipasang.' },
          { at: 'Menit 8–10', title: 'Tulis kesimpulan', text: 'Satu kalimat dengan tanggal hari ini, di tiket pekerjaanmu.', mood: 'up' }) +
        p('Kalau pada menit keenam kamu menemukan rilis bulan lalu yang memuat perbaikannya, selamat. Kamu cukup memperbarui, lalu menguji dengan kode batang yang lecek itu.') },
      { id: 'kabar', title: 'Kabar untuk orang yang menunggu', body:
        p('Petugas gudang tidak perlu tahu soal pustaka. Mereka perlu tahu apa yang harus dilakukan besok pagi. Hindari kalimat “sedang diperbaiki pembuatnya”, karena kamu baru saja menemukan bahwa itu tidak bisa dijanjikan.') +
        quote('“Penyebabnya sudah ketemu: bagian pembaca kode di aplikasi kita tidak cocok dengan sistem ponsel yang baru, dan perbaikan dari luar tidak bisa kita andalkan. Untuk besok, pakai kolom ketik nomor barang. Hari Kamis kukabari pilihan perbaikannya.”') +
        p('Pesan itu memuat penyebab, jalan sementara, dan waktu kabar berikutnya. Tidak ada satu pun yang bergantung pada orang yang sudah pindah kerja.',
          'Bagaimana kalau kamu sudah telanjur bilang “tinggal tunggu versi baru”? Ralat secepatnya. Sebutkan bahwa balasan yang kamu baca ternyata sudah lama. Orang mudah memaafkan informasi yang diperbaiki sore itu juga.') +
        p('Simpan juga tautan laporannya di tiketmu, bersama kalimat tentang tanggal balasannya. Rekan yang mengerjakan masalah serupa beberapa bulan lagi akan menemukan halaman yang sama, dan tanpa catatanmu ia akan mengalami rasa lega yang sama juga.') },
      { id: 'boleh', title: 'Kapan boleh benar-benar lega', body:
        p('Kalau balasannya kemarin, orangnya menyebut kapan akan mengerjakan, dan rilis sebelumnya memang terbit teratur, percayalah. Banyak perawat bekerja dengan sangat baik, dan mencurigai semuanya hanya membuatmu lelah.',
          'Selama menunggu, bantu mereka dengan cara yang berguna: kirim contoh kode batang yang gagal, sebutkan versi ponselnya, lalu biarkan mereka bekerja. Komentar “sama, saya juga” tidak menambah informasi, dan ikut menenggelamkan laporan yang penting.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w36-03-tiga-tanggal-di-halaman-proyek',
    title: 'Tiga Tanggal yang Menentukan Isi Rencanamu',
    excerpt: 'Balasan ramah berumur dua tahun berbeda artinya dari balasan kemarin. Rilis, balasan, dan perubahan kode terakhir membantu menilai apa yang bisa ditunggu.',
    tags: ['Dependensi', 'Pengambilan keputusan'],
    lead: 'Informasi tanpa umur mudah menyesatkan. “Warungnya buka kok” berguna kalau dikatakan pagi ini, dan membuatmu berjalan sia-sia kalau dikatakan tahun lalu.',
    sections: [
      { id: 'prinsip', title: 'Setiap pernyataan punya masa berlaku', body:
        p('Kalimat “nanti saya lihat” benar pada saat ditulis. Orangnya sungguh-sungguh berniat. Yang berubah adalah keadaan di sekitarnya, dan halaman web tidak ikut menua di depan matamu. Kalimat berumur dua tahun tampil dengan huruf yang sama tajamnya dengan kalimat tadi pagi.',
          `Maka prinsipnya: ${b('nilai sebuah pernyataan dari umurnya dulu, baru dari isinya.')} Untuk pustaka, tiga tanggal sudah memberi gambaran yang cukup baik.`) },
      { id: 'tiga', title: 'Apa yang dikatakan masing-masing tanggal', body:
        table(['Tanggal', 'Menjawab pertanyaan', 'Yang bisa mengecoh'],
          ['Rilis terakhir', 'Kapan pemakai terakhir menerima sesuatu?', 'Isinya mungkin hanya salah ketik'],
          ['Balasan terakhir perawat', 'Apakah masih ada orang yang mendengar?', 'Bot atau sesama pemakai bisa tampak seperti perawat'],
          ['Perubahan kode terakhir', 'Apakah masih ada yang bekerja?', 'Perubahan otomatis dari robot pembaru']) +
        p('Ketiganya saling melengkapi. Kode yang berubah bulan ini tetapi belum dirilis berarti perbaikannya ada, hanya belum sampai kepadamu. Balasan yang rajin tanpa perubahan kode berarti perawatnya masih peduli, tetapi mungkin kehabisan waktu.',
          'Perhatikan kolom paling kanan. Banyak proyek memakai robot untuk menaikkan versi alat bantu secara berkala. Daftar perubahannya jadi tampak sibuk padahal tidak ada manusia yang menyentuhnya. Lihat nama di sebelah tanggalnya.') +
        p('Untuk membedakan perawat dari pemakai biasa, cari lencana di samping nama akunnya. Halaman proyek umumnya menandai pemilik dan anggota. Sesama pemakai bisa sangat membantu dan jawabannya sering benar, tetapi mereka tidak bisa menerbitkan versi baru untukmu.') },
      { id: 'kombinasi', title: 'Membaca kombinasinya', body:
        p('Kamu tidak perlu rumus. Cukup kenali beberapa pola yang sering muncul:') +
        fig('Dari tiga tanggal ke satu rencana', 'Pertanyaan penentunya ada di balasan manusia, karena hanya manusia yang bisa merilis perbaikan.',
          row(node('Tiga tanggal', 'dicatat bersama'), arr(), ask('Ada balasan perawat baru-baru ini?')),
          row(node('Ya', 'Boleh menunggu, dengan batas waktu', true), node('Tidak, dan dua lainnya tua', 'Rencanakan tanpa versi berikutnya'))) +
        ul(`${b('Rilis tua, balasan baru.')} Proyek yang tenang. Tanyakan langsung apakah masalahmu masuk rencana mereka.`,
          `${b('Rilis tua, kode baru.')} Cari tahu kapan rilis berikutnya. Kadang cukup satu pertanyaan sopan.`,
          `${b('Ketiganya tua.')} Anggap kode yang kamu pegang sekarang adalah bentuk akhirnya.`) +
        p('Pola ketiga tidak otomatis buruk. Kalau bentuk akhirnya sudah memenuhi kebutuhanmu, kamu bisa terus memakainya sambil waspada. Ia menjadi masalah ketika rencanamu memerlukan sesuatu yang belum ada di sana.') +
        p('Misalkan kamu merawat aplikasi jadwal puskesmas keliling, dan pustaka kalendernya salah menampilkan hari pertama pekan. Rilisnya sebelas bulan lalu, balasan perawatnya pekan kemarin, kodenya berubah tiga hari lalu. Itu pola kedua dan pertama sekaligus. Satu pertanyaan sopan tentang jadwal rilis kemungkinan besar akan dijawab, dan kamu bisa menunggu dengan alasan yang jelas.') },
      { id: 'lain', title: 'Prinsip yang sama di ruang tunggu klinik', body:
        p('Seorang petugas klinik membuka berkas pasien dan membaca “tidak ada alergi obat”. Catatan itu berguna. Namun petugas yang teliti melihat kapan ditulis. Kalau sepuluh tahun lalu, ia bertanya lagi, karena tubuh orang berubah dan catatan tidak.',
          'Begitu pula dengan papan “sebentar kembali” di pintu sebuah kios. Kalau tintanya masih segar, kamu menunggu. Kalau kertasnya sudah menguning, kamu mencari kios lain. Tulisannya sama persis di kedua papan. Umurnya yang memberi tahu apa yang sebaiknya kamu lakukan.') },
      { id: 'retak', title: 'Di mana prinsip ini retak', body:
        p('Tanggal yang tua kadang menyembunyikan kabar baik. Pustaka yang tugasnya sangat sempit, misalnya menghitung selisih dua warna, bisa tidak berubah bertahun-tahun karena memang sudah selesai. Tiga tanggalnya tua, dan tidak ada laporan yang menunggu. Untuk kasus itu, lihat juga apakah ada yang bertanya tanpa dijawab.',
          'Sebaliknya, tiga tanggal yang muda tidak menjamin masalahmu akan diurus. Perawatnya bisa saja aktif di bagian lain dan sudah memutuskan bahwa kebutuhanmu berada di luar cakupan. Keputusan seperti itu biasanya tertulis di laporan yang ditutup, jadi cari juga di sana.',
          'Dan ingat bahwa angka “tua” bergantung pada dunianya. Enam bulan terasa lama untuk pustaka yang mengikuti perubahan sistem ponsel setiap tahun. Enam bulan terasa biasa untuk pustaka pengurai format berkas yang tidak pernah berganti.') },
      { id: 'tunggu', title: 'Kalau memutuskan menunggu', body:
        p('Menunggu adalah pilihan yang sah selama punya ujung. Tulis tanggal batasnya dan apa yang kamu lakukan sesudahnya.') +
        quote('“Menunggu rilis perbaikan sampai tanggal 20. Kalau belum ada, kita pakai jalan sementara dan mulai mencari pengganti.”') +
        p('Kalimat seperti itu mengembalikan kendali kepadamu. Kamu tetap memberi ruang kepada perawatnya, sementara jadwal produkmu tidak lagi digantungkan pada kata “nanti” yang ditulis orang lain, entah kapan.') +
        p('Taruh tanggal batas itu di kalender, karena batas yang hanya diingat biasanya ikut mundur bersama kesibukan.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w36-04-ramai-dipakai-belum-tentu-dirawat',
    title: '“Ramai Dipakai, Pasti Ada yang Merawat”',
    excerpt: 'Jumlah unduhan menghitung orang yang bergantung pada sebuah pustaka. Orang yang memperbaikinya dihitung di tempat lain, dan sering jauh lebih sedikit.',
    tags: ['Open source', 'Risiko'],
    lead: 'Jembatan yang dilewati ribuan motor setiap hari terasa pasti ada yang memeriksanya. Perasaan itu menenangkan, dan tidak ada satu pun pengendara yang pernah menanyakannya.',
    sections: [
      { id: 'masuk-akal', title: 'Kenapa keyakinan ini terasa benar', body:
        p('Di banyak tempat lain, keramaian memang petunjuk yang bagus. Rumah makan yang penuh biasanya masakannya enak. Toko yang ramai biasanya barangnya ada. Pemilik keduanya mendapat uang dari keramaian itu, sehingga ia punya alasan dan kemampuan untuk menjaga mutu.',
          'Pustaka gratis memutus hubungan tersebut. Bertambahnya pemakai tidak menambah penghasilan pembuatnya. Yang bertambah justru laporan, pertanyaan, dan permintaan fitur. Keramaian yang di rumah makan menjadi modal, di sini menjadi beban.',
          'Ada juga rasa aman karena bersama-sama. Kalau pustaka ini bermasalah, tentu orang lain sudah ribut duluan. Setiap pemakai berpikir demikian, dan setiap pemakai menunggu yang lain memeriksa.') +
        p('Lagi pula, angka itu mudah dijadikan alasan di depan orang lain. “Kita pilih yang paling banyak dipakai” hampir tidak pernah dibantah dalam rapat. Kalau kelak ada masalah, kesalahannya terasa ditanggung bersama ribuan tim lain. Keputusan yang mudah dibela sering disangka sebagai keputusan yang sudah diperiksa.') },
      { id: 'dua-angka', title: 'Dua angka yang sering tertukar', body:
        vs('Yang terpampang dan yang perlu dicari', 'Angka pemakai', 'Angka perawat',
          ['Unduhan per minggu', 'Orang yang meninjau perubahan'],
          ['Bintang di halaman', 'Orang yang berhak merilis'],
          ['Proyek yang memakainya', 'Orang yang menjawab laporan'],
          ['Terlihat dalam satu detik', 'Perlu lima menit mencari']) +
        p('Angka unduhan bahkan tidak menghitung orang. Mesin yang membangun aplikasi secara otomatis bisa mengunduh pustaka yang sama berkali-kali dalam sehari. Pustaka kecil juga bisa ikut terunduh karena menjadi bagian dari pustaka lain, tanpa ada seorang pun yang pernah memilihnya dengan sengaja.',
          'Bintang lebih lucu lagi. Orang memberi bintang pada hari mereka tertarik, dan hampir tidak pernah mencabutnya ketika proyeknya sepi.') },
      { id: 'harga', title: 'Harga dari kepercayaan ini', body:
        p('Bayangkan aplikasi pemesanan jadwal di sebuah klinik gigi memakai pustaka kalender yang sangat populer. Ketika tim memilihnya, satu-satunya catatan di tiket adalah “paling banyak dipakai”. Dua tahun kemudian peramban mengubah perilakunya dan pilihan jam tidak bisa ditekan di sebagian ponsel.',
          'Halaman laporannya ramai sekali. Ratusan orang mengeluhkan hal yang sama, saling berbagi potongan kode penambal yang bertentangan satu sama lain. Tim klinik menghabiskan dua hari mencoba semuanya, karena keramaian itu memberi kesan bahwa perbaikan resmi pasti sebentar lagi.',
          'Kerugiannya tidak hanya dua hari. Karena merasa aman, mereka tidak pernah menyiapkan jalan keluar. Pustaka itu sudah dipanggil langsung dari belasan layar.') +
        iceberg('Pustaka yang populer', 'Bagian bawah menentukan apa yang terjadi saat ada masalah.', 'Unduhan tinggi, bintang banyak, tutorial di mana-mana',
          'Satu orang yang merawat di malam hari', 'Tidak ada pemegang kunci cadangan', 'Perbaikan kiriman yang belum ditinjau', 'Pemakai yang saling menunggu') },
      { id: 'ganti', title: 'Keyakinan pengganti yang lebih berguna', body:
        p(`Pakailah kalimat ini: ${b('popularitas memberi tahu akibatnya kalau rusak, perawat memberi tahu peluangnya diperbaiki.')} Keduanya layak dilihat, untuk keputusan yang berbeda.`,
          'Dalam praktiknya, sesudah melihat jumlah unduhan, tambahkan tiga pertanyaan singkat:') +
        ol('Siapa saja yang menggabungkan perubahan dalam beberapa bulan terakhir?',
          'Apakah ada lebih dari satu orang yang pernah merilis versi?',
          'Apakah ada lembaga, perusahaan, atau pendanaan yang menopang waktunya?') +
        p('Kalau jawabannya “satu orang, malam hari, tanpa bayaran”, kamu tetap boleh memakainya. Banyak kode terbaik di dunia lahir dari orang seperti itu. Kamu hanya perlu masuk dengan mata terbuka: siapkan jalan keluar sejak awal, dan kalau perusahaanmu sanggup, bantu dengan dana atau tenaga.') +
        p('Pertanyaan pertama bisa dijawab dari daftar perubahan: buka beberapa yang terbaru, lalu lihat nama orang yang menyetujuinya. Kalau selalu nama yang sama, kamu sudah tahu jawabannya. Tuliskan hasilnya di tempat yang sama dengan alasan memilih pustaka itu, supaya kata “populer” tidak berdiri sendirian di sana. Orang yang membacanya nanti akan melihat dua hal: seberapa banyak yang bergantung, dan seberapa sedikit yang menjaga.') },
      { id: 'benar', title: 'Kapan mitos ini ternyata benar', body:
        p('Keramaian memang memberi beberapa keuntungan nyata. Pustaka yang dipakai banyak perusahaan lebih mungkin menemukan penerus ketika pembuatnya berhenti, karena ada pihak yang berkepentingan menyelamatkannya. Bug yang umum juga lebih cepat ketahuan, dan jalan sementaranya sering sudah ditulis seseorang.',
          'Pustaka populer yang dipelihara yayasan atau tim dengan beberapa perawat aktif juga layak dipercaya. Di sana keramaian dan perawatan kebetulan berjalan bersama.',
          'Jadi angka besar bukan alasan untuk curiga. Perlakukan ia seperti antrean panjang di depan sebuah loket: petunjuk bahwa banyak orang membutuhkan sesuatu di sana. Untuk tahu apakah loketnya dijaga, kamu tetap harus maju dan melihat ke balik kaca.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w36-05-periksa-pustaka-lima-menit',
    title: 'Memeriksa Satu Pustaka dalam Lima Menit',
    excerpt: 'Lima langkah, satu pustaka, satu kalimat kesimpulan bertanggal. Metode kecil untuk tahu apakah kode yang memproses data penggunamu masih ada yang menjaga.',
    tags: ['Dependensi', 'Checklist'],
    lead: 'Audit pustaka terdengar seperti proyek besar yang butuh persetujuan. Versi lima menitnya hanya butuh satu tab peramban dan keberanian untuk menulis kesimpulan yang belum sempurna.',
    sections: [
      { id: 'pilih', title: 'Pilih satu, jangan semuanya', body:
        p('Godaan pertama adalah membuka seluruh daftar dan memeriksa dari atas. Jangan. Daftar itu bisa puluhan baris, dan kamu akan kehabisan semangat di huruf C.',
          'Pilih satu pustaka yang paling sering dilewati data pengguna. Petunjuknya: ia membuka berkas unggahan, membaca masukan bebas, menyimpan sesi masuk, atau mengirim data keluar.',
          'Untuk contoh, kita pakai aplikasi administrasi sekolah. Setiap awal tahun ajaran, staf mengunggah berkas lembar kerja berisi ratusan nama siswa, dan sebuah pustaka membaca isinya. Pustaka ini membuka berkas dari luar dan menyentuh data anak-anak. Ia kandidat yang tepat.') },
      { id: 'langkah', title: 'Lima langkahnya', body:
        ol(`${b('Buka halaman proyeknya (30 detik).')} Berangkatlah dari halaman paket di registri, lalu ikuti tautan ke repositorinya. Mencari lewat mesin pencari kadang membawamu ke salinan milik orang lain.`,
          `${b('Catat tanggal rilis terakhir (30 detik).')} Untuk paket npm, perintah ${c('npm view nama-paket time.modified')} memberi petunjuk cepat kapan datanya terakhir berubah. Daftar versi di halamannya lebih jelas untuk dibaca.`,
          `${b('Cari balasan perawat (2 menit).')} Buka laporan bug, urutkan dari yang terbaru, lalu telusuri sampai kamu menemukan komentar dari orang dengan lencana pemilik atau anggota proyek.`,
          `${b('Cari pemberitahuan (1 menit).')} Baca bagian atas halaman dan README. Kata yang dicari: diarsipkan, pindah, tidak dirawat, mencari perawat baru, atau padanan bahasa Inggrisnya.`,
          `${b('Tulis satu kalimat (1 menit).')} Simpan di catatan tim, lengkap dengan tanggal hari ini.`) +
        p('Kalau langkah ketiga terasa lama karena laporannya ratusan, pakai kolom pencarian halaman itu dan saring menurut nama perawatnya. Kamu hanya membutuhkan satu balasan yang paling baru. Baca sekilas isinya, karena “ini di luar cakupan kami” tetap jawaban dari manusia yang hadir, walaupun mengecewakan pelapornya.') },
      { id: 'contoh', title: 'Dikerjakan sampai selesai', body:
        p('Begini kira-kira hasilnya untuk pustaka pembaca lembar kerja tadi. Semua tanggalnya contoh.') +
        table(['Langkah', 'Temuan'],
          ['Halaman proyek', 'Ditemukan, repositorinya masih terbuka'],
          ['Rilis terakhir', 'Sembilan belas bulan lalu'],
          ['Balasan perawat', 'Empat belas bulan lalu; sesudahnya hanya sesama pemakai'],
          ['Pemberitahuan', 'Tidak ada di atas, tetapi README menunjuk paket penerus'],
          ['Kesimpulan', 'Jangan berharap versi baru; nilai penerusnya']) +
        p('Langkah keempat ternyata yang paling berharga. Tautan ke penerusnya sudah ada di sana, hanya tidak pernah dibaca siapa pun di tim karena mereka memasang paket itu tiga tahun lalu dan tidak kembali lagi.') +
        p('Perhatikan juga bahwa kesimpulannya belum memerintahkan penggantian. Tim sekolah cukup menilai penerusnya dengan satu berkas nyata: apakah nama siswa dengan tanda petik terbaca, apakah tanggal lahirnya tetap benar. Pekerjaan itu punya ukuran yang jelas dan bisa dijadwalkan di luar masa penerimaan siswa.') },
      { id: 'kalimat', title: 'Kalimat kesimpulan yang berguna', body:
        p('“Kayaknya aman” tidak menolong siapa pun enam bulan lagi. Kesimpulan yang baik berisi keadaan, bukti, dan tindakan.') +
        anatomy('Satu baris di catatan tim', 'Cukup pendek untuk ditulis sekarang, cukup lengkap untuk dibaca orang lain nanti.',
          ['26 Des, pembaca lembar kerja:', 'Tanggal pemeriksaan dan nama pustakanya. Tanpa tanggal, catatan ini akan menipu pembacanya nanti.'],
          ['tidak ada balasan perawat sejak 14 bulan,', 'Bukti yang bisa diperiksa ulang oleh siapa pun.'],
          ['uji paket penerusnya sebelum Februari.', 'Tindakan dan batas waktunya.']) +
        p('Kalau hasilnya menenangkan, tulis juga. “Perawat membalas minggu lalu, dua orang aktif, cek lagi Juni” menghemat waktu rekanmu yang kelak memiliki kekhawatiran sama.') },
      { id: 'jebakan', title: 'Jebakan yang sering ditemui', body:
        ul('Salah halaman. Nama paket bisa sangat mirip. Pastikan tautannya datang dari paket yang benar-benar terpasang di proyekmu.',
          'Tertipu robot. Komentar “laporan ini ditutup karena tidak ada kegiatan” dibuat otomatis. Itu tidak dihitung sebagai balasan manusia.',
          'Tertipu pindahan. Sebagian proyek memindahkan percakapan ke forum atau tempat lain. README biasanya menyebutnya.',
          'Meluas ke mana-mana. Menemukan pustaka kedua yang mencurigakan itu wajar. Catat namanya, lalu selesaikan yang pertama.') +
        checks('Selesai kalau semua ini tercentang',
          'Aku memeriksa paket yang benar, dari tautan registrinya.',
          'Aku mencatat tanggal rilis terakhir.',
          'Aku menemukan balasan terakhir dari perawat manusia, atau tahu bahwa tidak ada.',
          'Aku sudah membaca bagian atas halaman dan README.',
          'Kesimpulannya tertulis di tempat yang bisa dibaca tim, dengan tanggal.') },
      { id: 'batas', title: 'Batas dari lima menit', body:
        p('Pemeriksaan ini hanya menjawab apakah ada orang yang menjaga. Ia tidak menilai mutu kodenya dan tidak menemukan celah keamanan. Untuk itu ada alat pemindai kerentanan dan peninjauan yang lebih dalam.',
          'Ia juga tidak perlu diulang tiap minggu. Untuk pustaka yang menyentuh data pengguna, dua kali setahun sudah wajar. Untuk sisanya, periksa ketika kamu memang sedang berurusan dengannya. Lima menit yang benar-benar dikerjakan selalu mengalahkan audit besar yang menunggu jadwal kosong.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w36-06-pustaka-tertua-di-proyekmu',
    title: 'Siapa yang Dulu Memilih Pustaka Tertua Itu?',
    excerpt: 'Setiap proyek punya pustaka dari hari-hari pertama yang tidak pernah dibicarakan lagi. Lima pertanyaan untuk mengenalnya kembali tanpa menyalahkan siapa pun.',
    tags: ['Refleksi', 'Dependensi'],
    lead: 'Buka daftar pustaka proyekmu dan cari baris yang paling lama tidak berubah. Kemungkinan besar semua orang memakainya setiap hari, dan tidak seorang pun ingat bagaimana ia sampai di sana.',
    sections: [
      { id: 'cari', title: 'Temukan dulu barisnya', body:
        p('Umur di sini berarti dua hal: kapan pustaka itu masuk ke proyekmu, dan kapan versi yang kamu pakai diterbitkan. Keduanya mudah dicari. Riwayat perubahan pada berkas daftar pustaka menunjukkan kapan sebuah baris muncul dan siapa yang menambahkannya.',
          'Jangan heran kalau namanya milik orang yang sudah lama pindah, atau milikmu sendiri. Tujuan mencarinya hanya untuk memulihkan alasan. Kalau orangnya masih bisa dihubungi, satu pesan ringan sudah cukup: “Dulu kenapa pilih yang ini?”',
          'Pegang satu nama pustaka, lalu jawab pertanyaan di bawah dengan pustaka itu di kepala. Jawaban umum tentang “pustaka-pustaka kami” biasanya terlalu sopan untuk berguna.') },
      { id: 'tanya', title: 'Lima pertanyaan', body:
        ol(`${b('Apa pekerjaannya sekarang?')} Kalau kamu bisa menyebutnya dalam satu kalimat, bagus. Kalau jawabannya “banyak deh”, pustaka itu sudah menyebar lebih jauh dari yang disadari tim.`,
          `${b('Apa alasan memilihnya dulu, dan apakah masih berlaku?')} Banyak pustaka dipasang untuk menutup kekurangan peramban atau bahasa pemrograman yang sekarang sudah tidak ada.`,
          `${b('Kapan terakhir ada yang membuka halaman proyeknya?')} “Waktu ada bug” berarti kamu hanya menengok saat sakit. “Belum pernah” juga jawaban yang jujur, dan sangat umum.`,
          `${b('Apa yang berhenti bekerja kalau ia dicabut besok?')} Jawaban ini mengukur ketergantunganmu lebih jujur daripada jumlah baris kode.`,
          `${b('Siapa di tim yang paling mengerti bagian ini?')} Kalau hanya satu nama yang muncul, kamu menemukan dua ketergantungan sekaligus.`) },
      { id: 'baca', title: 'Membaca jawabanmu', body:
        table(['Kalau kamu menjawab...', 'Kemungkinan yang terungkap'],
          ['Pekerjaannya jelas, alasannya masih berlaku', 'Pustaka tua yang memang layak tinggal'],
          ['Pekerjaannya jelas, alasannya sudah lewat', 'Calon terbaik untuk dibuang'],
          ['Tidak ada yang tahu alasannya', 'Keputusan hilang; tulis ulang sebelum mengubah apa pun'],
          ['Kalau dicabut, semuanya berhenti', 'Perlu dikenali lebih dalam bulan ini'],
          ['Tidak ada yang tahu apa yang terjadi', 'Mulai dari mencari di mana ia dipanggil']) +
        p('Baris kedua sering memberi kejutan menyenangkan. Aplikasi pendaftaran perpustakaan, misalnya, mungkin masih membawa pustaka untuk memformat tanggal yang kini bisa dikerjakan peramban sendiri. Tidak ada yang rusak, tidak ada yang mendesak, dan mencabutnya bisa selesai dalam satu sore.') +
        p('Baris keempat dan kelima mudah tertukar. “Semuanya berhenti” adalah pengetahuan, karena seseorang pernah melihat akibatnya. “Tidak tahu” adalah ruang kosong. Ruang kosong itu lebih berisiko, sebab kamu tidak bisa menyiapkan apa pun untuk akibat yang belum pernah dibayangkan.') },
      { id: 'perasaan', title: 'Perhatikan juga reaksimu', body:
        p('Reaksi pertama terhadap pustaka itu juga menyimpan informasi. Coba kenali yang paling mendekati:') +
        dots('Seberapa hati-hati kamu perlu melangkah', 'Titik lebih banyak berarti makin perlu mencari tahu sebelum bertindak. Ini gambaran, tanpa pengukuran.',
          ['“Oh, itu aman”', 2, 'Tanyakan apa buktinya, lalu lanjutkan harimu.'],
          ['“Jangan disentuh”', 5, 'Ada pengalaman buruk di baliknya. Minta ceritanya.'],
          ['“Itu apa, ya?”', 4, 'Pustaka tanpa pemilik. Kenali dulu.'],
          ['“Sudah lama mau dibuang”', 3, 'Niatnya ada. Yang kurang mungkin hanya jadwal.']) +
        p('“Jangan disentuh” adalah yang paling layak dibicarakan. Ketakutan seperti itu biasanya lahir dari satu kejadian nyata, lalu diwariskan sebagai aturan tanpa penjelasan. Orang baru di tim menaatinya tanpa tahu apa yang sebenarnya dihindari.') +
        p('Mintalah ceritanya kepada orang yang paling lama berada di tim: “Dulu apa yang terjadi waktu ini disentuh?” Sering kali penyebabnya sudah hilang, misalnya server lama yang kini tidak dipakai. Kalau penyebabnya masih ada, kamu mendapat bahan untuk satu tes yang tepat. Dalam kedua keadaan, larangannya berubah menjadi penjelasan.') },
      { id: 'langkah', title: 'Satu langkah dari sini', body:
        p('Pilih satu saja, sesuai jawabanmu:') +
        ul('Kalau alasannya masih berlaku, tulis dua kalimat tentang alasan itu di dekat kodenya atau di dokumentasi proyek.',
          'Kalau alasannya sudah lewat, buat tiket kecil untuk mencabutnya dan sebutkan layar mana saja yang perlu dicoba.',
          'Kalau kamu belum tahu pekerjaannya, cari semua tempat ia dipanggil dan catat jumlahnya. Itu saja untuk hari ini.',
          'Kalau perawatnya sudah lama diam dan ia memproses data orang, bawa ke obrolan tim berikutnya.') +
        p('Tidak perlu menyelesaikan semuanya. Tujuan latihan ini adalah mengembalikan satu pustaka dari “sudah dari dulu begitu” menjadi sesuatu yang punya nama, pekerjaan, dan alasan.',
          'Bisa jadi hasilnya menenangkan. Pustaka tertuamu ternyata sempit tugasnya, pembuatnya masih menjawab, dan tidak ada yang perlu diubah. Tuliskan itu juga. Rasa tenang yang ada buktinya jauh lebih enak dibawa pulang daripada rasa tenang karena belum pernah melihat.',
          'Enam bulan dari sekarang, ulangi dengan pustaka tertua kedua. Pelan-pelan daftar itu berubah dari deretan nama asing menjadi keputusan yang bisa kamu jelaskan kepada orang yang baru bergabung.') },
    ],
  },
];
