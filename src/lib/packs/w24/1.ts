import { p, ul, ol, b, c, pre, table, vs, checks, story, iceberg, anatomy, dots, halve } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w24-01-bagian-yang-tidak-pernah-diperiksa',
    title: 'Semua Sudah Diperiksa, Kecuali Satu Baris yang Kamu Lewati',
    excerpt: 'Daftar periksamu penuh centang, tetapi bugnya masih di tempat. Kemungkinan besar ada satu centang yang lahir dari anggukan, tanpa pernah diuji.',
    tags: ['Debugging', 'Asumsi'],
    lead: 'Ada tahap paling melelahkan dalam mencari bug: ketika semua tempat sudah didatangi dan pelakunya belum ada di mana pun. Di titik itu, yang perlu dicurigai adalah daftar periksamu sendiri.',
    sections: [
      { id: 'rekap', title: 'Rekap klinik yang kurang satu', body:
        p('Sebuah klinik mencatat 48 pasien di buku pendaftaran hari Selasa. Rekap di aplikasinya menunjukkan 47. Kamu sudah mempersempit pencarian sampai ke satu perubahan kode berisi empat belas berkas, dan itu kabar baik. Pelakunya ada di dalam ruangan ini.',
          'Kamu mencetak daftar berkasnya, lalu bekerja dengan rapi. Fungsi yang menjumlahkan kunjungan kamu coba dengan tiga pasien buatan, hasilnya tiga. Pengelompokan per dokter kamu coba, benar. Pasien yang mendaftar ulang kamu coba, benar juga. Satu demi satu berkas mendapat centang.',
          'Menjelang siang keempat belasnya sudah tercentang, dan rekapnya masih 47.') +
        p('Kamu mengulang dari atas. Di berkas kesembilan, matamu melewati satu baris pendek:') +
        pre("WHERE status = 'selesai'") +
        p('“Itu cuma filter status,” katamu dalam hati, lalu turun ke baris berikutnya. Berkas itu sudah dua kali kamu centang. Kalau ada yang bertanya, kamu akan menjawab dengan jujur bahwa kamu sudah memeriksanya.') },
      { id: 'anggukan', title: 'Centang yang lahir dari anggukan', body:
        p('Coba bandingkan perlakuanmu pada dua bagian tadi. Fungsi penjumlahan mendapat tiga pasien buatan dan satu hasil yang kamu cocokkan. Filter status mendapat satu lirikan. Di kertas, keduanya menerima tanda yang persis sama.',
          'Di sanalah informasinya hilang. Centang hanya punya satu bentuk, sehingga “sudah kuuji” dan “sudah kulihat, kelihatannya wajar” tercampur. Setelah dua jam, kamu sendiri tidak bisa lagi membedakannya.') +
        iceberg('Satu centang di kertas', 'Bentuk centangnya sama, isi di bawahnya bisa sangat berbeda.', 'Berkas nomor 9: sudah diperiksa',
          'Rumusnya diuji dengan angka kecil', 'Nama fungsinya dibaca sekilas', 'Filter statusnya dianggap jelas', 'Tidak ada yang mencoba pasien berstatus lain') +
        p('Pada contoh ini, pasien ke-48 dirujuk ke rumah sakit di tengah pemeriksaan. Statusnya “dirujuk”, jadi filter itu membuangnya. Buku pendaftaran menghitungnya, rekap tidak. Baris pendek tadi membawa keputusan besar tentang siapa yang dianggap berkunjung, dan keputusan itu tidak pernah kamu sentuh.') },
      { id: 'mata', title: 'Kenapa mata memilih melewatinya', body:
        p('Kelalaian seperti ini jarang datang dari kemalasan. Kamu justru sudah bekerja berjam-jam. Yang bekerja melawanmu adalah cara otak menghemat tenaga: hal yang terasa dikenal diproses cepat, hal yang asing diproses pelan.',
          'Filter, pembulatan, urutan, dan nilai bawaan terasa sangat dikenal. Kamu sudah menulis ratusan yang seperti itu. Rumus yang panjang terasa asing, jadi ia mendapat perhatian penuh. Akibatnya perhatianmu jatuh di tempat yang tampak sulit, padahal bugnya tinggal di tempat yang tampak mudah.',
          'Ada pemberat lain. Semakin lama mencari, semakin besar keinginan agar sebuah berkas selesai diperiksa. Centang memberi rasa maju, dan rasa maju itu enak ketika bugnya tidak bergerak.') },
      { id: 'bohong', title: 'Bug yang masih ada adalah bukti', body:
        p('Kalau pencariannya memang sudah terkurung di empat belas berkas, dan bugnya masih muncul, maka salah satu dari dua hal ini pasti terjadi: kurungannya keliru, atau ada centang yang tidak benar. Tidak ada kemungkinan ketiga.',
          'Itu cara pandang yang menolong. Putaran kedua tidak perlu mengulang semuanya dengan mata yang sama lelahnya. Kamu cukup memeriksa centangnya. Tanyakan pada tiap tanda: masukan apa yang kuberikan, dan hasil apa yang kulihat?') +
        table(['Bagian', 'Masukan yang dicoba', 'Hasil', 'Putusan'],
          ['Penjumlahan', '3 kunjungan', '3', 'Teruji'],
          ['Per dokter', '2 dokter, 5 pasien', '2 dan 3', 'Teruji'],
          ['Filter status', '(kosong)', '(kosong)', b('Belum diperiksa')]) +
        p('Baris yang kolom tengahnya kosong langsung menonjol. Kamu tidak perlu lebih pintar untuk menemukannya. Kamu hanya perlu catatan yang tidak bisa menyembunyikannya.') },
      { id: 'bersama', title: 'Kalau yang memeriksa lebih dari satu orang', body:
        p('Masalahnya berlipat ketika daftar itu dibagi. Rekanmu mencentang berkas satu sampai tujuh, kamu delapan sampai empat belas, dan di akhir kalian saling melihat kertas yang penuh. Tidak ada yang tahu bahwa “sudah” milik rekanmu berarti dijalankan, sedangkan “sudah” milikmu berarti dibaca.',
          'Sebelum berbagi tugas, sepakati dulu arti centangnya. Satu kalimat cukup: “Kita hanya mencentang kalau ada angka yang masuk dan angka yang keluar.” Setelah itu bertukarlah pada bagian yang paling membosankan. Orang yang tidak menulis filter tersebut lebih mungkin bertanya, “Status lainnya apa saja?”',
          'Pertanyaan itu terdengar remeh, dan pada kasus klinik tadi ia akan langsung menyebut pasien rujukan.') },
      { id: 'mulai', title: 'Langkah untuk putaran berikutnya', body:
        ol(b('Berhenti mengulang dari atas.') + ' Membaca urutan yang sama akan membuatmu melompat di tempat yang sama.',
          b('Tulis masukan dan hasil') + ' untuk tiap bagian yang sudah kamu centang. Yang tidak bisa kamu isi, hapus centangnya.',
          b('Dahulukan baris yang memilih data') + ': filter, penggabungan tabel, batas awal dan akhir. Baris itu menentukan bahan bagi semua hitungan sesudahnya.',
          b('Coba satu data yang aneh') + ', misalnya pasien yang dirujuk, batal, atau pulang sebelum diperiksa.') +
        p('Cara ini punya batas. Untuk bug yang pesannya sudah menunjuk ke satu baris, catatan selengkap ini hanya memperlambatmu. Langsung saja ke sana. Pakai ketika kamu sudah satu putaran penuh dan pulang dengan tangan kosong.',
          'Lalu perhatikan kalimat yang terucap dalam hati saat matamu lewat. “Itu cuma…” adalah penanda yang bagus. Kata itu biasanya muncul persis di tempat yang belum pernah kamu coba.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w24-02-empat-belas-centang-bug-bertahan',
    title: 'Empat Belas Centang dan Bug yang Tidak Bergerak',
    excerpt: 'Pukul sebelas, semua berkas di daftar sudah tercentang, dan angkanya masih salah. Ini yang sedang terjadi, dan apa yang bisa dilakukan dalam sepuluh menit pertama.',
    tags: ['Debugging', 'Fokus'],
    lead: 'Kertas di mejamu penuh tanda biru dari atas sampai bawah. Kamu memuat ulang halaman saldo pengemudi, berharap sesuatu berubah. Angkanya tetap kurang empat ribu rupiah.',
    sections: [
      { id: 'momen', title: 'Mengenali momennya', body:
        p('Rasanya khas. Kamu tidak lagi bingung mau melihat ke mana, karena semua tempat sudah kamu lihat. Kamu malah mulai membuka berkas yang sama untuk ketiga kalinya, menggulir lebih cepat, dan berhenti di tempat-tempat yang sama.',
          'Di aplikasi pengantaran ini, saldo seorang pengemudi dihitung dari ongkos dasar, bonus, potongan, dan uang parkir. Kamu sudah melihat keempatnya. Semuanya tampak benar, dan totalnya tetap salah.',
          'Pada saat seperti itu, orang biasanya memilih satu dari dua jalan: mengulang dari atas dengan lebih teliti, atau mulai curiga pada hal-hal jauh seperti database, peramban, atau jaringan. Dua-duanya terasa seperti kerja. Dua-duanya sering memakan sisa hari.') },
      { id: 'tanda', title: 'Tanda bahwa kamu sedang berputar', body:
        ul('Kamu bisa menyebut isi baris berikutnya sebelum menggulir ke sana.',
          'Kecepatan membacamu naik, padahal bugnya belum dipahami.',
          'Kalimat “itu cuma…” atau “yang ini jelas” muncul lebih dari sekali.',
          'Kamu tidak ingat angka apa yang kamu pakai untuk mencoba bagian tertentu.',
          'Penjelasan yang kamu bayangkan makin melibatkan hal di luar kode sendiri.') +
        p('Tanda keempat yang paling berguna. Kalau kamu lupa angkanya, bisa jadi memang tidak pernah ada angka. Yang kamu ingat hanyalah perasaan bahwa bagian itu beres.') },
      { id: 'terjadi', title: 'Yang sebenarnya sedang terjadi', body:
        p('Pencarianmu sudah berubah jenis tanpa kamu sadari. Di awal kamu mencoba dan mencocokkan. Lama-lama, karena capek, kamu tinggal membaca dan menyetujui. Peralihannya halus sekali, sehingga centang kesepuluh terasa sama sahnya dengan centang pertama.') +
        dots('Kekuatan centang sepanjang pagi', 'Titik menggambarkan seberapa banyak bukti di balik tiap centang, sebagai contoh saja.',
          ['Berkas 1–4', 5, 'Dicoba dengan angka kecil, hasilnya ditulis.'],
          ['Berkas 5–8', 3, 'Dicoba sekali, hasilnya cuma diingat.'],
          ['Berkas 9–12', 1, 'Dibaca, terlihat wajar.'],
          ['Berkas 13–14', 1, 'Dibaca cepat karena ingin selesai.']) +
        p('Jadi kemungkinan besar bugnya tidak berpindah atau bersembunyi. Ia berada di paruh kedua daftar, di tempat yang mendapat perhatian paling sedikit.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Dari berputar ke bergerak', 'Tidak ada kode yang diubah selama sepuluh menit ini.',
          { at: 'Menit 0–1', title: 'Lepaskan tetikus', text: 'Tutup semua berkas kecuali yang menampilkan gejalanya.', tag: 'berhenti dulu' },
          { at: 'Menit 1–4', title: 'Audit centangnya', text: 'Di samping tiap centang, tulis angka yang dipakai mencoba. Kosong berarti kosong.' },
          { at: 'Menit 4–6', title: 'Lingkari yang kosong', text: 'Biasanya cuma tiga atau empat. Daftarmu sudah jauh lebih pendek.', mood: 'up' },
          { at: 'Menit 6–9', title: 'Pilih yang menyaring', text: 'Dahulukan baris yang menentukan data mana yang ikut dihitung.', tag: 'tersangka utama' },
          { at: 'Menit 9–10', title: 'Siapkan satu percobaan', text: 'Lima perjalanan masuk, berapa yang keluar?', mood: 'up' }) +
        p('Pada contoh saldo tadi, percobaan itu langsung bicara. Lima perjalanan masuk, empat yang dihitung. Satu perjalanan yang uang parkirnya kosong ikut terbuang bersama filter yang kelihatan tidak berbahaya. Nilainya empat ribu rupiah.') },
      { id: 'kabar', title: 'Kabar yang bisa kamu berikan', body:
        p('Di jam seperti ini biasanya ada orang yang menunggu: pengemudi yang saldonya kurang, atau atasan yang ingin tahu kapan selesai. Menjawab “masih dicek” untuk keempat kalinya membuat kalian sama-sama gelisah. Audit centang memberimu bahan yang lebih baik, sekalipun bugnya belum ketemu.',
          'Misalnya: “Dari empat belas bagian, sepuluh sudah kubuktikan benar dengan contoh kecil. Empat sisanya sedang kucoba satu per satu. Kabar berikutnya pukul satu.” Orang yang membacanya tahu bahwa ruang pencariannya mengecil, dan kamu tidak perlu menebak tanggal selesai.',
          'Untuk pengemudinya, kalimatnya berbeda. Ia tidak peduli jumlah berkas. Katakan bahwa selisih empat ribu itu sudah tercatat, bahwa ia tidak perlu melapor ulang, dan kapan ia akan mendengar darimu lagi. Uangnya memang kecil. Rasa tidak dipercaya oleh aplikasi tempat ia mencari nafkah jauh lebih besar daripada itu.') },
      { id: 'jangan', title: 'Yang sebaiknya ditahan', body:
        p('Jangan mengubah kode “sekadar mencoba” pada saat ini. Ketika tidak ada dugaan yang jelas, perubahan acak menambah kemungkinan baru ke daftar yang sudah melelahkan. Kalau angkanya kebetulan cocok, kamu malah tidak tahu alasannya.',
          'Tahan juga dorongan untuk melebarkan daftar ke hal-hal jauh. Database dan jaringan memang bisa salah, tetapi periksa dulu yang ada di kertas ini. Kalau setelah audit semua centang benar-benar punya angka, barulah masuk akal mempertanyakan apakah empat belas berkas itu kurungan yang tepat.',
          'Terakhir, makan siang boleh didahulukan. Audit centang adalah pekerjaan yang bisa ditinggal, karena hasilnya tertulis. Saat kembali, kamu melanjutkan dari lingkaran di kertas, tanpa mengandalkan ingatan yang sudah penat.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w24-03-membaca-dan-memeriksa-berbeda',
    title: 'Membaca dan Memeriksa Itu Dua Pekerjaan Berbeda',
    excerpt: 'Mata yang melewati kode menghasilkan pendapat. Masukan yang kamu kenal, lalu hasil yang kamu lihat, menghasilkan bukti. Keduanya mudah tertukar saat lelah.',
    tags: ['Debugging', 'Pengujian'],
    lead: 'Seorang apoteker bisa membaca resep sampai hafal dan tetap menyerahkan obat yang keliru. Karena itu ada langkah terpisah: mencocokkan label di botol dengan nama di kertas, satu per satu, sebelum botolnya berpindah tangan.',
    sections: [
      { id: 'beda', title: 'Dua kegiatan, dua hasil', body:
        p('Ketika membaca kode, kamu menjalankannya di kepala. Kamu membayangkan masukannya, menebak hasilnya, dan menilai apakah semuanya masuk akal. Hasil kegiatan ini adalah pendapat: “kelihatannya benar”.',
          'Ketika memeriksa, kode itu yang berjalan. Kamu memberi masukan yang jawabannya sudah kamu ketahui, lalu melihat apa yang keluar. Hasilnya adalah pengamatan: “lima masuk, lima keluar”.',
          'Pendapat bisa sangat bagus. Pembaca berpengalaman menangkap banyak masalah tanpa menyalakan apa pun. Namun pendapat punya satu kelemahan yang tidak dimiliki pengamatan: ia memakai anggapan yang sama dengan anggapan saat kode itu ditulis.') +
        vs('Baris yang sama, dua perlakuan', 'Membaca', 'Memeriksa',
          ['Mesinnya: kepalamu', 'Mesinnya: program itu sendiri'],
          ['“Harusnya keluar lima”', '“Keluar empat”'],
          ['Anggapan lama ikut terbawa', 'Anggapan lama bisa terbantah'],
          ['Tidak meninggalkan jejak', 'Ada angka yang bisa ditulis']) },
      { id: 'contoh', title: 'Satu tanda yang lolos dari mata', body:
        p('Misalkan sebuah toko roti menjanjikan ongkos kirim gratis untuk belanja minimal seratus ribu rupiah. Kodenya:') +
        pre('gratis = totalBelanja > 100000') +
        p('Baca sekali. Total belanja, lebih besar, seratus ribu. Kedengarannya persis seperti janjinya, dan kepalamu mengangguk. Sekarang periksa dengan tiga masukan: 99.000 menghasilkan tidak gratis, 101.000 gratis, dan 100.000 tidak gratis.',
          'Masukan ketiga membongkar semuanya. “Minimal seratus ribu” seharusnya mencakup tepat seratus ribu. Kodenya butuh ' + c('>=') + '. Selama membaca, kamu menerjemahkan tanda itu ke maksud yang sudah kamu tahu. Komputer tidak mengenal maksudmu, jadi hanya ia yang bisa menunjukkan selisihnya.') },
      { id: 'kenapa', title: 'Kenapa otak menukar keduanya', body:
        p('Membaca dengan sungguh-sungguh itu melelahkan. Setelah tiga jam, tenaga yang keluar terasa seperti jaminan mutu. “Aku sudah menghabiskan satu jam di berkas ini” diam-diam berubah menjadi “berkas ini sudah kuperiksa”.',
          'Padahal lamanya waktu mengukur usaha, dan usaha tidak menyentuh kebenaran kodenya. Satu percobaan tiga puluh detik bisa membawa lebih banyak kepastian daripada satu jam memandang layar.',
          'Karena itu pertanyaan yang berguna untuk setiap centang cukup pendek: aku mengujinya dengan angka apa? Kalau jawabannya berupa angka, centangnya sah. Kalau jawabannya “sudah kubaca kok”, kamu baru punya pendapat.') },
      { id: 'kecil', title: 'Memeriksa tidak harus besar', body:
        p('Banyak orang tetap membaca karena membayangkan memeriksa itu mahal: menyiapkan data, menulis tes, menyalakan seluruh aplikasi. Padahal bentuk terkecilnya sering cukup.') +
        ul('Cetak satu nilai tepat sebelum dan sesudah baris yang dicurigai.',
          'Jalankan satu kueri di database uji, dengan data yang bisa dihitung jari.',
          'Panggil fungsinya langsung dari konsol dengan tiga angka: di bawah batas, tepat di batas, dan di atasnya.',
          'Ubah sementara masukannya, lalu lihat apakah hasilnya ikut berubah.') +
        p('Butir terakhir patut dicoba saat kamu ragu apakah sebuah baris benar-benar dijalankan. Kalau masukan diganti dan hasilnya tetap sama, mungkin kamu sedang membaca kode yang tidak pernah dipanggil. Tidak ada jumlah pembacaan yang bisa memberi tahu hal itu dengan secepat ini.',
          'Dugaan hasilnya perlu ada di kepala sebelum tombol ditekan. Tanpa dugaan, kamu hanya menonton program berjalan, dan tontonan pun mudah terlihat wajar.') },
      { id: 'lain', title: 'Prinsip yang sama di dapur', body:
        p('Koki yang membaca ulang resep sup tidak akan tahu supnya keasinan. Ia harus mencicipi. Resepnya bisa benar, takaran garamnya bisa benar, dan supnya tetap asin karena kaldu yang dipakai hari itu sudah bergaram.',
          'Membaca resep memeriksa rencana. Mencicipi memeriksa hasil rencana itu bersama bahan yang sebenarnya. Kode juga begitu: baris yang benar menurut rencana masih harus bertemu data nyata, dan data nyata suka membawa garamnya sendiri.') },
      { id: 'batas', title: 'Kapan membaca sudah cukup', body:
        p('Kamu tidak mungkin mencoba setiap baris yang kamu lewati. Prinsip ini tidak meminta itu. Membaca tetap cara tercepat untuk memahami alur, menemukan nama yang menyesatkan, atau menyadari ada langkah yang hilang sama sekali. Ada pula masalah yang lebih mudah terlihat dengan dibaca, misalnya dua proses yang sesekali berebut data.') +
        table(['Keadaan', 'Yang memadai'],
          ['Ingin memahami alurnya', 'Membaca'],
          ['Meninjau perubahan kecil milik rekan', 'Membaca, lalu mencoba bagian yang menyaring data'],
          ['Mencoret tersangka saat mencari bug', b('Memeriksa')],
          ['Mengaku “bagian ini sudah aman” kepada orang lain', b('Memeriksa')]) +
        p('Garis batasnya ada pada akibat. Kalau kamu akan membuang satu tempat dari daftar pencarian, keputusan itu harus ditopang pengamatan. Salah mencoret berarti kamu akan mencari di semua tempat lain, berjam-jam, kecuali di tempat yang benar.',
          'Kebiasaan kecil yang membantu: gunakan dua kata yang berbeda. Katakan “sudah kubaca” ketika kamu baru membacanya, dan simpan “sudah kuperiksa” untuk yang benar-benar punya masukan serta hasil. Setelah beberapa hari, kamu akan mendengar sendiri betapa sering keduanya tertukar.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w24-04-mitos-bug-tinggal-di-kode-rumit',
    title: 'Mitos: Bug Selalu Bersembunyi di Kode yang Rumit',
    excerpt: 'Fungsi panjang mendapat semua kecurigaan, sementara satu baris filter lewat tanpa ditanya. Padahal baris pendeklah yang sering menentukan data mana yang ikut.',
    tags: ['Debugging', 'Mitos'],
    lead: 'Tanyakan kepada siapa pun di mana bug paling mungkin tinggal, dan jawabannya hampir selalu sama: fungsi dua ratus baris yang tidak ada yang berani menyentuh. Jawaban itu masuk akal. Ia juga sering membuatmu mencari terlalu lama di tempat yang salah.',
    sections: [
      { id: 'masukakal', title: 'Kenapa mitos ini terasa benar', body:
        p('Kode yang rumit memang punya lebih banyak tempat untuk salah. Percabangannya banyak, keadaannya banyak, dan tidak ada orang yang bisa menyimpan semuanya di kepala. Kalau kamu harus bertaruh tanpa petunjuk apa pun, menebak fungsi terpanjang adalah tebakan yang wajar.',
          'Masalahnya, saat mencari bug kamu biasanya punya petunjuk. Dan kode yang rumit punya satu sifat lain yang jarang dihitung: semua orang sudah mencurigainya. Ia dites lebih banyak, ditinjau lebih lama, dan dibaca dengan alis berkerut. Baris pendek tidak pernah mendapat perlakuan seperti itu.') },
      { id: 'besar', title: 'Baris pendek, keputusan besar', body:
        p('Ambil contoh aplikasi tiket konser. Ada satu fungsi panjang yang menghitung harga: kelas kursi, diskon rombongan, biaya layanan, pembulatan. Lalu ada satu baris yang memilih tiket mana yang masuk laporan penjualan:') +
        anatomy('Satu baris yang jarang ditanya', 'Tiga potong kecil, masing-masing sebuah keputusan bisnis.',
          ['dibayar = true', 'Tiket undangan yang tidak dibayar ikut atau tidak?'],
          ['AND tanggal &lt;= :akhir', 'Hari terakhir ikut penuh, atau hanya sampai pukul 00.00?'],
          ['AND batal = false', 'Bagaimana dengan tiket yang status batalnya masih kosong?']) +
        p('Potongan kedua menyimpan jebakan klasik. Kalau kolomnya menyimpan tanggal beserta jam, sedangkan ' + c(':akhir') + ' hanya berisi tanggal, banyak database membacanya sebagai pukul 00.00. Seluruh penjualan di hari terakhir hilang dari laporan.',
          'Potongan ketiga juga licin. Di SQL, membandingkan nilai kosong (' + c('NULL') + ') dengan ' + c('false') + ' tidak menghasilkan benar, sehingga barisnya ikut tersingkir tanpa pesan apa pun.',
          'Fungsi harga yang panjang tadi bisa sempurna. Ia tetap menghasilkan total yang keliru kalau tiket yang datang kepadanya kurang.') },
      { id: 'harga', title: 'Harga yang kamu bayar', body:
        p('Kerugian pertama adalah waktu. Kamu membongkar fungsi panjang, membuat data uji, dan menelusuri percabangan yang ternyata benar semua. Sebagian besar hari habis di sana karena kerumitannya nyata, sementara bugnya tidak ada di dalamnya.',
          'Kerugian kedua lebih licik. Karena fungsi itu tampak menakutkan, kamu tergoda merapikannya sambil lewat. Sekarang ada perubahan baru di tempat yang tadinya benar, dan angka yang salah punya dua kemungkinan penyebab.') +
        vs('Ke mana perhatianmu pergi', 'Terlihat rumit', 'Terlihat sepele',
          ['Dibaca pelan', 'Dilirik'],
          ['Punya banyak tes', 'Sering tanpa tes'],
          ['Ditanya saat tinjauan', '“Oh, itu cuma filter”'],
          ['Salah hitung untuk sebagian kasus', 'Salah pilih untuk seluruh hitungan']) },
      { id: 'cari', title: 'Mengenali baris pendek yang berkuasa', body:
        p('Cara cepat menemukannya adalah membayangkan baris itu dihapus. Kalau hilangnya hanya mengubah tampilan sebuah angka, pengaruhnya kecil. Kalau hilangnya mengubah jumlah data yang mengalir ke semua baris di bawahnya, kamu sedang melihat keran utama.',
          'Kamu juga bisa berjalan mundur. Mulai dari angka yang salah di layar, lalu tanyakan dari mana bahannya datang, dan dari mana bahan itu berasal. Pada laporan tiket tadi, dua kali mundur sudah membawamu ke baris pemilih data. Fungsi harga yang panjang bahkan belum tersentuh, karena ia hanya menerima apa yang sudah dipilihkan.') },
      { id: 'ganti', title: 'Pegangan yang lebih berguna', body:
        p('Ganti pertanyaan “mana yang paling rumit?” dengan “mana yang paling sedikit diuji, tetapi paling menentukan?”. Jawabannya sering jatuh pada jenis baris yang sama:') +
        ul(b('Yang memilih data') + ': filter, penggabungan tabel, batas halaman.',
          b('Yang menetapkan batas') + ': lebih besar atau sama dengan, awal dan akhir tanggal, angka mulai dari nol atau satu.',
          b('Yang memberi nilai bawaan') + ': kosong dianggap nol, kosong dianggap “tidak”.',
          b('Yang mengubah bentuk') + ': teks menjadi angka, pembulatan, satuan rupiah dan ribuan.') +
        p('Untuk tiap baris seperti itu, cukup satu percobaan: beri masukan kecil yang jumlahnya kamu tahu, lalu hitung berapa yang keluar. Sepuluh tiket masuk, seharusnya delapan yang lolos. Biayanya beberapa menit, dan kamu bisa mencoretnya dengan tenang.') },
      { id: 'kapan', title: 'Kapan mitos ini benar', body:
        p('Ada saatnya kecurigaan pada kode rumit tepat sasaran. Kalau jumlah barisnya sudah cocok, bahannya lengkap, dan yang salah hanya hasil untuk kasus tertentu, misalnya diskon rombongan yang bertemu kode promo, maka percabangan di fungsi panjang itulah tempat yang wajar.',
          'Begitu pula kalau perubahan terakhir memang menyentuh fungsi tersebut. Riwayat perubahan adalah petunjuk yang lebih kuat daripada panjang baris.',
          'Jadi urutannya yang perlu dibalik. Pastikan bahannya benar lebih dulu karena itu murah, baru bongkar mesinnya. Ukuran sebuah baris tidak memberi tahu seberapa besar akibatnya. Yang memberi tahu adalah berapa banyak hal di belakangnya yang bergantung pada keputusan baris itu.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w24-05-centang-yang-ada-buktinya',
    title: 'Mengganti Centang dengan Catatan yang Ada Buktinya',
    excerpt: 'Tiga kolom pendek, bagian, masukan, dan hasil, sudah cukup untuk membedakan yang teruji dari yang sekadar dilihat. Ini contoh lengkapnya pada nota laundry.',
    tags: ['Debugging', 'Catatan'],
    lead: 'Metode ini hanya butuh kertas dan pulpen. Kelebihannya terasa pada putaran kedua, ketika ingatanmu sudah tidak bisa dipercaya dan kertasnya masih bisa.',
    sections: [
      { id: 'format', title: 'Bentuk catatannya', body:
        p('Untuk tiap bagian yang kamu periksa, tulis satu baris dengan tiga isian: ' + b('nama bagian') + ', ' + b('masukan yang dicoba') + ', dan ' + b('hasil yang keluar') + '. Contohnya: “Pemilihan nota: 5 masuk, 5 keluar.”',
          'Tidak ada kolom “status”. Itu disengaja. Begitu ada tempat untuk menulis “aman”, kamu akan mengisinya dari perasaan. Dengan tiga kolom ini, bagian yang belum diperiksa memperlihatkan dirinya sendiri lewat ruang kosong di tengah.') },
      { id: 'kasus', title: 'Kasusnya: nota laundry kurang dua belas ribu', body:
        p('Sebuah usaha laundry menutup kas dengan uang tunai Rp12.000 lebih banyak daripada laporan aplikasinya. Laporan itu melewati lima langkah: mengambil nota hari ini, menghitung harga per kilo, menambah layanan kilat, mengurangi potongan pelanggan, lalu menjumlahkan.',
          'Sebelum menyentuh apa pun, tentukan satu set data kecil yang jawabannya bisa kamu hitung di kepala. Misalnya lima nota: tiga nota biasa Rp10.000, satu nota kilat Rp15.000, satu nota berpotongan Rp12.000. Totalnya harus Rp57.000.') },
      { id: 'langkah', title: 'Mengisi catatan, baris demi baris', body:
        ol(b('Tulis semua nama bagian lebih dulu.') + ' Lima langkah, lima baris, sebelum mencoba yang pertama. Dengan begitu kamu tidak bisa lupa pada bagian yang membosankan.',
          b('Pecah bagian yang memutuskan dua hal.') + ' “Mengambil nota hari ini” berisi pemilihan tanggal dan pemilihan status. Jadikan dua baris.',
          b('Coba satu per satu') + ' dengan lima nota tadi, lalu tulis angka yang keluar. Tulis yang kamu lihat, sekalipun sesuai dugaan.',
          b('Kalau kamu tidak mencobanya, biarkan kosong.') + ' Jangan menulis “jelas” atau “sama seperti atas”.') +
        table(['Bagian', 'Masukan', 'Hasil'],
          ['Pilih tanggal', '5 nota hari ini, 2 kemarin', '5'],
          ['Pilih status', '', ''],
          ['Harga per kilo', '2 kg × Rp5.000', 'Rp10.000'],
          ['Layanan kilat', 'Rp10.000 + kilat', 'Rp15.000'],
          ['Potongan', 'Rp15.000, potong 20%', 'Rp12.000'],
          ['Penjumlahan', '5 angka di atas', 'Rp57.000']) +
        p('Baris kedua kosong. Kamu ingat tadi melihatnya dan merasa tidak ada yang aneh. Sekarang coba betulan: beri lima nota dengan status berbeda. Yang keluar empat. Nota yang sudah dibayar tetapi belum diambil ternyata tidak ikut, dan nilainya tepat Rp12.000.') +
        halve('Daftar tersangka menyusut', 'Contoh hitungan pada kasus ini.',
          [6, 'Semua bagian ditulis'], [1, 'Lima sudah punya angka, satu kosong'], [1, 'Bagian kosong diuji, pelakunya ketemu']) },
      { id: 'lisan', title: 'Cara menulis hasil yang tidak menipu', body:
        p('Tulis apa yang tampak, dan simpan tafsirannya di tempat lain. “Keluar empat nota, yang hilang nomor 3” adalah hasil. “Hampir benar” adalah pendapat. Dua jam kemudian, catatan pertama masih bisa dipakai, sedangkan catatan kedua memaksamu mengulang percobaan karena kamu lupa seberapa hampir.',
          'Sertakan juga tempatnya kalau ada lebih dari satu: laptopmu, server uji, atau data asli. Pemeriksaan di laptop tidak membuktikan apa pun tentang server yang memakai pengaturan berbeda. Pada tabel di atas, cukup tambahkan huruf L atau S di belakang hasilnya.',
          'Kalau sebuah bagian lulus dengan satu masukan tetapi kamu masih ragu, jangan menghapus barisnya. Tambahkan baris kedua dengan masukan lain. Dua baris untuk satu bagian adalah tanda yang sehat, sebab keraguanmu berubah menjadi percobaan.') },
      { id: 'masukan', title: 'Memilih masukan yang bisa membantah', body:
        p('Catatan ini hanya sebaik masukannya. Kalau kelima nota berstatus “selesai”, pemilihan status akan tampak sempurna. Masukan yang berguna selalu mengandung minimal satu data yang seharusnya diperlakukan berbeda.') +
        ul('Untuk filter: sertakan satu yang harus lolos dan satu yang harus tertahan.',
          'Untuk batas: sertakan nilai tepat di garisnya.',
          'Untuk hitungan: sertakan satu yang kosong dan satu yang nol.',
          'Untuk pengelompokan: sertakan dua kelompok dengan jumlah berbeda.') +
        p('Tulis dugaan hasilnya sebelum menjalankan. Kalau kamu baru menilai setelah melihat angkanya, hampir semua angka akan terasa masuk akal.') },
      { id: 'pakai', title: 'Kapan dipakai, dan kapan tidak perlu', body:
        p('Bug yang ketemu dalam lima belas menit tidak butuh tabel. Mulailah mencatat ketika bagian yang harus kamu periksa lebih dari lima, ketika kamu akan berhenti dan melanjutkan besok, atau ketika ada orang lain yang ikut mencari. Pada kasus terakhir, catatan ini mencegah dua orang memeriksa hal yang sama sambil melewatkan hal yang sama pula.') +
        checks('Sebelum mencoret satu bagian',
          'Aku bisa menyebut masukan yang kucoba',
          'Hasil yang keluar sudah kutulis sebagai angka',
          'Ada minimal satu data yang seharusnya diperlakukan berbeda',
          'Dugaan hasilnya kutulis sebelum menjalankan',
          'Bagian yang belum dicoba kubiarkan kosong') +
        p('Setelah bugnya selesai, jangan buang kertasnya. Baris yang menemukan pelakunya hampir siap menjadi tes otomatis: masukannya ada, hasil yang benar ada. Kamu tinggal memindahkannya ke kode, supaya lain kali mesin yang mengisi kolom itu.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w24-06-baris-pendek-yang-menipumu',
    title: 'Baris Pendek yang Pernah Menipumu, dan Kalimat di Baliknya',
    excerpt: 'Ingat satu bug yang ternyata tinggal di baris paling sepele, lalu telusuri berapa kali kamu melewatinya. Pola pembenaranmu lebih berguna daripada barisnya.',
    tags: ['Refleksi', 'Debugging'],
    lead: 'Satu tanda lebih besar. Satu nama kolom yang mirip. Satu urutan yang terbalik. Kemungkinan besar kamu punya kenangan tentang salah satunya, lengkap dengan rasa ingin menepuk dahi.',
    sections: [
      { id: 'ingat', title: 'Panggil kembali satu kejadian', body:
        p('Pilih satu bug yang perbaikannya ternyata sangat pendek, tetapi pencariannya panjang. Tulis barisnya sebisa ingatanmu. Tidak perlu persis, cukup jenisnya: pembanding, filter, nama variabel, nilai bawaan, atau urutan.',
          'Lalu tulis juga di mana kamu mencari lebih dulu. Bagian ini penting, sebab tempat yang kamu datangi pertama menunjukkan apa yang menurutmu berbahaya. Jarak antara tempat itu dan letak bug sebenarnya adalah bahan latihan kita.') },
      { id: 'lewat', title: 'Berapa kali kamu melewatinya?', body:
        p('Coba hitung dengan jujur. Banyak orang baru sadar bahwa mereka pernah membuka berkas yang benar, bahkan lebih dari sekali, sebelum akhirnya melihat barisnya.') +
        table(['Kalau jawabanmu', 'Kemungkinan artinya'],
          ['Tidak pernah melihatnya sampai akhir', 'Cakupan pencariannya terlalu sempit atau salah tempat. Latih cara mempersempit.'],
          ['Sekali atau dua kali lewat', 'Kamu membaca dengan maksud yang sudah kamu tahu. Latih mencoba dengan angka.'],
          ['Berkali-kali, sampai hafal', 'Ada keyakinan yang menjaga baris itu. Cari siapa atau apa yang membuatnya terasa aman.']) +
        p('Jawaban ketiga paling banyak memberi pelajaran. Baris yang dilewati berkali-kali biasanya dilindungi sebuah alasan yang terdengar bagus.') },
      { id: 'kalimat', title: 'Kalimat apa yang terucap dalam hati?', body:
        p('Setiap kali matamu lewat, ada pembenaran singkat. Cobalah mengingat bunyinya, lalu cocokkan dengan salah satu di bawah ini.') +
        vs('Pembenaran dan pertanyaan tandingannya', 'Yang terucap', 'Yang bisa ditanyakan',
          ['“Itu cuma filter”', 'Berapa yang masuk, berapa yang keluar?'],
          ['“Itu kutulis sendiri”', 'Kapan terakhir kucoba?'],
          ['“Itu bawaan pustaka”', 'Perilakunya di versi ini bagaimana?'],
          ['“Namanya sudah jelas”', 'Isinya sama dengan namanya?'],
          ['“Kalau salah pasti sudah ketahuan”', 'Oleh siapa, dan lewat apa?']) +
        p('Kebanyakan orang punya satu kalimat andalan yang muncul berulang di bug yang berbeda. Kalau kamu menemukan kalimat andalanmu, kamu sudah punya alarm yang sangat murah. Mulai besok, setiap kali kalimat itu terdengar saat mencari bug, berhentilah di baris tersebut dan cobalah sekali.') },
      { id: 'pembuka', title: 'Apa yang akhirnya membuatmu melihat?', body:
        p('Ingat momen pembukanya. Mungkin seseorang bertanya. Mungkin kamu mencetak nilai di tengah jalan. Mungkin kamu pulang, tidur, dan membuka laptop dengan kepala yang berbeda.') +
        ul(b('Orang lain bertanya:') + ' kamu terbantu oleh mata yang tidak ikut menulis. Undang lebih awal lain kali.',
          b('Kamu mencetak nilainya:') + ' pengamatan mengalahkan pembacaan. Jadikan itu langkah pertama, sebelum membaca untuk kedua kalinya.',
          b('Kamu beristirahat:') + ' kelelahan ikut bermain. Tetapkan batas waktu sebelum mulai mencari.',
          b('Kebetulan:') + ' ini jawaban yang sah, dan alasan terkuat untuk punya cara yang tidak bergantung pada keberuntungan.') +
        p('Tidak ada jawaban yang memalukan di sini. Orang yang sangat berpengalaman pun masih tertipu baris pendek. Yang biasanya berubah dengan pengalaman adalah seberapa cepat mereka curiga pada rasa yakinnya sendiri.') },
      { id: 'kode', title: 'Apa yang bisa dilakukan pada barisnya sendiri', body:
        p('Refleksi tentang kebiasaan mencari sebaiknya ditemani satu pertanyaan tentang kodenya: apa yang membuat baris itu mudah dilewati? Kadang jawabannya bisa diperbaiki, sehingga orang berikutnya tidak perlu tertipu di tempat yang sama.') +
        ul('Kalau aturannya tersembunyi, beri nama. “Pesanan yang dihitung” lebih mengundang pertanyaan daripada deretan syarat tanpa nama.',
          'Kalau batasnya pernah keliru, tulis satu tes tepat di garis batas.',
          'Kalau alasannya aneh tetapi benar, tinggalkan satu kalimat komentar tentang sebabnya.') +
        p('Tidak semua baris butuh perlakuan ini. Lakukan pada baris yang sudah pernah memakan waktumu. Ia sudah menunjukkan kemampuannya untuk bersembunyi, dan kemungkinan besar akan dibaca lagi oleh seseorang yang sama terburu-burunya dengan kamu waktu itu. Bisa jadi orang itu kamu sendiri, setahun dari sekarang.') },
      { id: 'satu', title: 'Satu langkah untuk dibawa', body:
        p('Buka kode yang sedang kamu kerjakan dan temukan satu baris pendek yang memutuskan data mana yang ikut. Pilih yang membuatmu ingin berkata “ah, itu sih jelas”.',
          'Beri baris itu tiga masukan: satu yang harus lolos, satu yang harus ditolak, dan satu yang tepat berada di batasnya. Tulis dugaanmu, jalankan, lalu bandingkan.') +
        checks('Catatan refleksimu',
          'Satu bug lama dan jenis barisnya',
          'Perkiraan berapa kali kamu melewatinya',
          'Kalimat pembenaran yang paling sering terucap',
          'Hal yang akhirnya membuka matamu',
          'Satu baris pendek hari ini yang sudah kamu coba') +
        p('Kemungkinan besar ketiganya lolos dan barisnya memang benar. Kamu tidak membuang waktu. Sekarang bagian itu punya bukti, dan kalau suatu saat ada angka yang salah di dekatnya, kamu bisa mencoretnya tanpa ragu.') },
    ],
  },
];
