import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, range, dots, quad, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w32-19-membandingkan-dulu-dan-kini',
    title: 'Membandingkan Waktu Kerja Dulu dan Kini',
    excerpt: 'Perasaan “dulu lebih cepat” bisa diperiksa. Sepuluh tiket kecil lama, sepuluh tiket kecil baru, dan dua kolom angka sudah cukup untuk mengubah obrolan.',
    tags: ['Pengukuran', 'Utang teknis'],
    lead: 'Semua orang bilang dulu lebih cepat, dan tidak seorang pun membawa buktinya. Padahal jawabannya sudah tersimpan rapi di riwayat tiket, menunggu ada yang membukanya.',
    sections: [
      { id: 'kembar', title: 'Cari tiket yang hampir kembar', body:
        p('Di aplikasi agen perjalanan yang sedang kita ikuti, mengganti tulisan “Kode Booking” memakan tiga hari. Sekarang gulir riwayat tiketnya ke dua tahun lalu. Di sana ada permintaan yang bunyinya nyaris sama: “ganti No HP menjadi No WhatsApp”. Selesai dalam dua jam. Satu berkas berubah.',
          'Dua tiket itu sudah menarik, tetapi belum cukup dipercaya. Mungkin yang lama kebetulan mudah. Mungkin yang baru kebetulan sial. Supaya kebetulan berkurang, ambil contoh yang lebih banyak.') },
      { id: 'sepuluh', title: 'Sepuluh lawan sepuluh', body:
        p('Pilih sepuluh tiket kecil dari masa lalu dan sepuluh dari tiga bulan terakhir. Untuk setiap tiket, catat dua hal saja: berapa hari dari mulai sampai selesai, dan berapa berkas yang berubah. Dengan angka contoh, hasilnya bisa terlihat begini:') +
        range('Berkas yang disentuh per tiket kecil', 'Angka contoh. Panjang garis menunjukkan rentang dari tiket teringan sampai terberat.', 'berkas', 14,
          { name: 'Dua tahun lalu', from: 1, to: 4, note: 'rata-rata 2' },
          { name: 'Tiga bulan terakhir', from: 5, to: 13, note: 'rata-rata 9' }) +
        p('Yang perlu kamu perhatikan adalah kedua rentang itu tidak bersinggungan. Tiket baru yang paling ringan pun menyentuh lebih banyak berkas daripada tiket lama yang paling berat. Selisih sebesar itu sulit dijelaskan oleh satu atau dua tiket sial.') },
      { id: 'orang', title: 'Periksa siapa yang mengerjakan', body:
        p('Sebelum menunjukkannya kepada siapa pun, periksa satu hal lagi: nama pengerjanya. Kalau tiket lama semuanya dikerjakan anggota senior dan tiket baru semuanya oleh pendatang, perbandinganmu bercampur dengan perbedaan pengalaman.',
          'Yang paling berharga adalah tiket dari orang yang sama di kedua kelompok. Orang itu dua tahun lebih berpengalaman sekarang. Kalau ia tetap menyentuh berkas empat kali lebih banyak untuk permintaan sekecil dulu, sulit menyalahkan kemampuannya. Yang berubah adalah tempatnya bekerja.') },
      { id: 'geser', title: 'Pertanyaan yang bergeser', body:
        p('Nilai terbesar dari perbandingan ini terletak pada pertanyaan yang muncul sesudahnya.') +
        vs('Sebelum dan sesudah ada angka', 'Obrolan lama', 'Obrolan baru',
          ['Siapa yang lambat?', 'Bagian mana yang membuat semua orang lambat?'],
          ['Kenapa kamu butuh tiga hari?', 'Kenapa sembilan berkas harus berubah?'],
          ['Bisa lebih cepat, tidak?', 'Berkas apa yang muncul di hampir semua tiket?']) +
        p('Pertanyaan di kolom kanan bisa dijawab dengan membuka daftar yang sama. Hitung nama berkas di kelompok baru dan urutkan. Di aplikasi perjalanan tadi, satu nama akan muncul hampir di setiap tiket: penyusun data pesanan. Garis bawahi nama itu. Untuk pertama kalinya, kelambatan punya alamat.') },
      { id: 'tunjuk', title: 'Menunjukkannya ke orang nonteknis', body:
        p('Atasanmu tidak perlu melihat dua puluh baris. Bawa dua tiket yang mirip dan satu kalimat tentang sisanya.') +
        quote('“Dua tahun lalu, mengganti satu tulisan menyentuh satu berkas dan selesai dalam dua jam. Bulan ini, permintaan yang sama menyentuh lima tempat dan makan tiga hari. Dari sepuluh tiket kecil terakhir, polanya mirip. Hampir semuanya lewat satu bagian: penyusunan data pesanan.”') +
        p('Kalimat itu tidak memuat istilah teknis, tidak menyebut nama orang, dan berakhir di satu tempat. Biarkan pendengarnya bertanya. Pertanyaan pertama biasanya “bisa diperbaiki?”, dan itu pertanyaan yang jauh lebih enak dijawab daripada “siapa yang salah?”.') },
      { id: 'lemah', title: 'Akui kelemahannya', body:
        p('Sepuluh tiket itu sedikit. Kata “mirip” adalah penilaianmu sendiri. Waktu dari mulai sampai selesai ikut menghitung akhir pekan, antrean pemeriksaan, dan hari ketika pengerjanya sakit. Jumlah berkas juga bisa naik karena alasan yang baik: dulu tidak ada tes, sekarang setiap perubahan disertai berkas tes.',
          'Tulis kelemahan itu di bawah tabelnya. Data ini cukup untuk memutuskan ke mana kamu melihat berikutnya. Untuk meminta anggaran besar, ia belum cukup, dan mengatakannya lebih dulu akan membuat bagian yang kuat lebih dipercaya.',
          'Setelah itu, pekerjaannya kembali ke hal konkret. Kamu punya satu nama yang digarisbawahi. Buka berkas itu dan lihat apa yang membuat semua orang harus datang ke sana.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w32-20-pengerjanya-ternyata-kamu',
    title: 'Dulu Dua Jam, dan Pengerjanya Ternyata Kamu',
    excerpt: 'Kamu menemukan tiket lama yang selesai kilat, lalu melihat namamu sendiri di sana. Sebelum menyalahkan diri, pakai sepuluh menit untuk membandingkannya.',
    tags: ['Utang teknis', 'Refleksi kerja'],
    lead: 'Tiket lama itu selesai sebelum makan siang. Kamu penasaran siapa jagoannya, lalu melihat kolom pengerja. Namamu. Dan sekarang permintaan yang hampir sama sudah hari ketiga.',
    sections: [
      { id: 'tusuk', title: 'Rasa yang datang lebih dulu', body:
        p('Ada tusukan kecil di momen itu. Dirimu yang dulu, dengan pengalaman lebih sedikit, bekerja lebih cepat. Dalam beberapa detik kepalamu menyusun penjelasan: aku menua, aku kehilangan gairah, aku terlalu banyak rapat.',
          'Penjelasan-penjelasan itu datang cepat karena bahannya selalu tersedia. Padahal kamu baru saja menemukan perbandingan yang sangat jarang didapat: orang yang sama, jenis permintaan yang sama, proyek yang sama, dua waktu berbeda. Peneliti mana pun akan senang.') },
      { id: 'terjadi', title: 'Apa yang mungkin sedang kamu lihat', body:
        p('Ambil contoh aplikasi parkir gedung. Tiket lama: ganti “Mobil” menjadi “Roda Empat”. Dua jam. Tiket sekarang: ganti “Motor” menjadi “Roda Dua”. Tiga hari. Pekerjaan mengetiknya setara.') +
        table(['', 'Dulu', 'Sekarang'],
          ['Pengerja', 'Kamu', 'Kamu'],
          ['Perubahan yang diminta', 'Satu istilah', 'Satu istilah'],
          ['Berkas yang berubah', '1', '7'],
          ['Yang diperiksa', 'Satu layar', 'Layar, karcis, mesin gerbang, laporan'],
          ['Lama', '2 jam', '3 hari']) +
        p('Dua baris pertama sama, dua baris berikutnya berubah, dan baris terakhir mengikuti. Kalau kamu yang menurun, seharusnya jumlah berkasnya tetap satu dan hanya waktunya yang membengkak.') },
      { id: 'tanda', title: 'Tanda yang membedakan', body:
        p('Kadang penyebabnya memang ada padamu, dan kamu berhak tahu. Perbedaannya bisa dikenali:') +
        ul(b('Tempatnya yang berubah:') + ' berkas yang disentuh bertambah, dan kamu menemukan tempat baru di tengah jalan.',
          b('Prosesnya yang berubah:') + ' berkasnya sedikit, tetapi tiketnya lama diam menunggu pemeriksaan.',
          b('Permintaannya yang berubah:') + ' setelah dibaca ulang, tiket sekarang ternyata meminta lebih banyak.',
          b('Keadaanmu yang berubah:') + ' berkasnya sedikit, tidak ada yang ditunggu, dan kamu berulang kali membuka lalu menutup laptop.') +
        p('Tanda terakhir bukan aib. Ia meminta istirahat atau obrolan, dan merapikan kode tidak akan menolongnya.') },
      { id: 'sepuluh', title: 'Sepuluh menit membandingkan', body:
        story('Dari tusukan ke dua angka', 'Buka kedua tiket di dua jendela berdampingan.',
          { at: 'Menit 0–2', title: 'Baca kedua permintaan', text: 'Pastikan ukurannya memang setara. Kalau tidak, cari pasangan lain.' },
          { at: 'Menit 2–5', title: 'Hitung berkasnya', text: 'Pisahkan berkas kode, tes, dan berkas otomatis.' },
          { at: 'Menit 5–8', title: 'Lihat jeda di riwayatnya', text: 'Kapan mulai dikerjakan, kapan menunggu, kapan dirilis?' },
          { at: 'Menit 8–10', title: 'Tulis satu kalimat', text: '“Dulu … berkas, sekarang … berkas, karena …”', tag: 'simpan', mood: 'up' }) +
        p('Memisahkan berkas tes di menit kedua itu penting. Kalau enam dari tujuh berkas tambahannya adalah tes, ceritanya berbalik: kamu lebih lambat karena sekarang lebih hati-hati, dan gedung itu mungkin punya mesin gerbang yang tidak pernah lagi salah membaca karcis.') },
      { id: 'cerita', title: 'Ceritakan tanpa merendahkan diri', body:
        p('Fakta bahwa pengerjanya kamu sendiri adalah keuntungan saat bercerita. Tidak ada yang merasa dituduh.') +
        chat('Di sela makan siang', 'Memakai diri sendiri sebagai contoh membuat orang lain berani bercerita.',
          { who: 'Kamu', text: 'Aku nemu tiket lamaku. Ganti istilah mobil, dua jam. Yang motor kemarin tiga hari.', me: true },
          { who: 'Rekan', text: 'Haha, tua kita.' },
          { who: 'Kamu', text: 'Bisa jadi. Tapi yang dulu satu berkas, yang kemarin tujuh. Istilah kendaraan sekarang ditulis di karcis, gerbang, sama laporan juga.', me: true },
          { who: 'Rekan', text: 'Pantes. Aku minggu lalu kena di situ juga.' }) +
        p('Kalimat terakhir itu yang kamu cari. Satu perbandingan milikmu mengundang perbandingan milik orang lain, dan dua cerita tentang tempat yang sama mulai membentuk pola.') },
      { id: 'jangan', title: 'Jangan berhenti di satu pasang', body:
        p('Pasangan tiket ini meyakinkan karena mengena secara pribadi. Justru itu sebabnya ia perlu ditemani. Ingatan cenderung memilih tiket lama yang paling cepat dan tiket baru yang paling menyiksa. Cari dua atau tiga pasang lagi, termasuk yang hasilnya biasa saja.',
          'Kalau semuanya menunjuk ke arah yang sama, kamu punya bahan yang layak dibawa ke tim. Kalau tidak, kamu tetap mendapat sesuatu: pengetahuan bahwa tiga hari kemarin adalah tiket sial, dan dirimu yang sekarang baik-baik saja.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w32-21-dari-siapa-ke-di-mana',
    title: 'Ganti “Siapa yang Lambat” dengan “Di Mana Kita Melambat”',
    excerpt: 'Pertanyaan tentang siapa membuat orang membela diri. Pertanyaan tentang di mana membuat orang membuka riwayat. Satu kata menentukan data yang kamu dapat.',
    tags: ['Komunikasi', 'Kepemimpinan'],
    lead: 'Pertanyaan bekerja seperti senter. Ia hanya menerangi arah yang kamu tuju. Arahkan ke wajah orang, dan yang kamu lihat hanyalah orang yang menyipitkan mata.',
    sections: [
      { id: 'dua', title: 'Dua pertanyaan, dua reaksi', body:
        p('Ucapkan “siapa yang lambat?” di sebuah ruangan dan perhatikan apa yang terjadi. Bahu menegang. Orang menyebut tiket tersulitnya, mengingatkan bahwa kemarin server mati, atau diam. Semua itu upaya melindungi diri, dan wajar.',
          'Ucapkan “bagian mana yang membuat kita lambat?” dan ruangan yang sama berubah. Seseorang membuka laptop. Seseorang berkata, “kalau aku sih selalu di halaman jadwal.” Orang yang tadi diam sekarang mengangguk. Masalahnya persis sama. Yang berbeda adalah apa yang dipertaruhkan orang ketika menjawab dengan jujur.') +
        vs('Satu kata yang mengubah jawaban', '“Siapa”', '“Di mana”',
          ['Orang menyiapkan pembelaan', 'Orang menyiapkan contoh'],
          ['Yang sulit disembunyikan', 'Yang sulit diceritakan'],
          ['Berakhir pada satu nama orang', 'Berakhir pada satu nama tempat'],
          ['Obatnya teguran', 'Obatnya perbaikan']) },
      { id: 'kenapa', title: 'Mengapa prinsip ini bekerja', body:
        p('Alasan pertama soal kejujuran. Informasi terbaik tentang bagian yang sulit dimiliki oleh orang yang mengerjakannya, dan mereka hanya akan berbagi kalau berbagi itu aman.',
          'Alasan kedua soal jangkauan. Kalau jawabannya nama orang, perbaikan apa pun hanya memengaruhi satu orang. Kalau jawabannya tempat, perbaikannya dirasakan semua orang yang lewat sana, termasuk yang belum direkrut.',
          'Alasan ketiga soal peluang benar. Ketika beberapa orang cakap melambat di waktu yang bersamaan, penjelasan yang membutuhkan mereka semua menjadi malas sekaligus itu lemah. Penjelasan bahwa mereka melewati tempat yang sama lebih sederhana.') },
      { id: 'klinik', title: 'Contoh dari ruang tunggu', body:
        p('Pasien di sebuah poliklinik mengeluh antreannya lama. Pertanyaan “dokter siapa yang lambat?” menghasilkan daftar menit per dokter, lalu dokter anak menempati urutan terbawah dan tersinggung. Anak-anak memang butuh dibujuk dulu sebelum diperiksa.',
          'Pertanyaan “di mana pasien paling lama menunggu?” menghasilkan peta yang berbeda: sepuluh menit di pendaftaran, lima belas di ruang tunggu, lalu empat puluh menit di kasir karena resep harus diketik ulang. Tidak ada dokter dalam jawabannya. Kalau pertanyaannya tidak diganti, poliklinik itu akan sibuk menegur dokter sambil membiarkan kasirnya.') +
        dots('Lama menunggu di tiap titik', 'Gambaran dalam titik, sebagai contoh.',
          ['Pendaftaran', 1, 'Lancar di luar jam buka.'],
          ['Menunggu dokter', 2, 'Berbeda antar poli, masih wajar.'],
          ['Kasir dan resep', 5, 'Semua pasien lewat sini, dan data diketik dua kali.']) },
      { id: 'data', title: 'Menemani pertanyaan dengan data ringan', body:
        p('Pertanyaan yang baik lebih kuat kalau ditemani sesuatu yang bisa dilihat bersama. Untuk tim perangkat lunak, tiga hal ini cukup: tiket yang mirip dari dulu dan sekarang, jumlah berkas yang disentuh, dan nama berkas yang paling sering muncul.',
          'Tampilkan tanpa kolom nama pengerja. Itu keputusan kecil yang pengaruhnya besar. Begitu nama muncul di tabel, mata semua orang langsung mencari namanya sendiri, dan pertanyaanmu kembali menjadi “siapa” walaupun mulutmu berkata “di mana”.') },
      { id: 'ucap', title: 'Beberapa kalimat pengganti', body:
        table(['Yang hampir terucap', 'Coba yang ini'],
          ['“Kok kamu lama?”', '“Bagian mana yang paling makan waktu?”'],
          ['“Siapa yang merusak laporan?”', '“Perubahan apa yang sampai ke laporan, dan lewat mana?”'],
          ['“Siapa yang bikin kode begini?”', '“Keadaannya waktu itu bagaimana, sampai bentuknya begini?”'],
          ['“Siapa yang belum selesai?”', '“Apa yang masih menahan tiket-tiket ini?”']) +
        p('Hati-hati dengan nada. “Di mana” yang diucapkan sambil menatap satu orang tetap terdengar sebagai “siapa”. Orang lebih percaya pada tatapan daripada pilihan kata.') },
      { id: 'batas', title: 'Kapan “siapa” tetap perlu', body:
        p('Ada pertanyaan “siapa” yang sehat dan bahkan wajib. ' + b('Siapa yang memutuskan?') + ' ' + b('Siapa yang perlu dikabari?') + ' ' + b('Siapa yang paling paham bagian ini?') + ' Ketiganya mencari peran, dan tanpa jawabannya perbaikan akan mengambang.',
          'Tanggung jawab pribadi juga tetap ada. Kalau seseorang berulang kali melewati pemeriksaan yang sudah disepakati, mengalihkan pembicaraan ke “tempat” terasa seperti menghindar, dan rekan lain akan memperhatikannya. Bicarakan langsung dengan orang itu, berdua, dengan contoh yang jelas.',
          'Prinsipnya soal urutan. Mulailah dari tempat, karena di sana biasanya ada lebih banyak yang bisa diperbaiki dan lebih sedikit yang terluka. Kalau tempatnya sudah diperiksa dan jawabannya memang mengarah ke seseorang, kamu sampai di sana dengan bukti, dan orang itu tahu ia diperlakukan adil.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w32-22-angka-sebagai-bukti',
    title: 'Mitos: Grafik Itu Sudah Membuktikan Utang Teknis',
    excerpt: 'Tiket yang makin lama bisa berarti kode kusut, pengujian yang lebih teliti, atau persetujuan yang bertambah. Perlakukan angkanya sebagai petunjuk arah.',
    tags: ['Pengukuran', 'Berpikir kritis'],
    lead: 'Garisnya naik dari kiri ke kanan, warnanya merah, dan semua orang mengangguk. Justru saat semua orang mengangguk secepat itu, ada baiknya kamu curiga pada grafikmu sendiri.',
    sections: [
      { id: 'goda', title: 'Kenapa angka terasa seperti bukti', body:
        p('Setelah berbulan-bulan dianggap mengeluh, kamu akhirnya punya angka. Tiket kecil yang dulu selesai sehari kini tiga hari. Rasanya seperti menang sebelum bertanding, dan wajar kalau kamu ingin segera menutup kasusnya: “Lihat, ini utang teknis.”',
          'Ada satu lompatan di sana. Angkanya menunjukkan bahwa tiket ' + b('menjadi lebih lama') + '. Kata “karena” berasal darimu. Kamu mungkin benar, tetapi grafik itu belum mengatakannya.') },
      { id: 'lain', title: 'Penjelasan lain untuk garis yang sama', body:
        p('Misalkan aplikasi pengajuan izin usaha di sebuah dinas. Dalam setahun, waktu penyelesaian tiketnya naik tiga kali lipat. Semua hal berikut bisa menghasilkan garis yang sama persis:') +
        table(['Penjelasan', 'Cara memeriksanya', 'Artinya kalau benar'],
          ['Kode makin sulit diubah', 'Jumlah berkas per tiket ikut naik', 'Rapikan tempatnya'],
          ['Pengujian lebih teliti', 'Bug setelah rilis menurun', 'Kelambatan yang membeli sesuatu'],
          ['Persetujuan bertambah', 'Tiket lama diam di status menunggu', 'Bicarakan prosesnya'],
          ['Tiketnya makin besar', 'Isi permintaannya lebih panjang', 'Pecah, lalu bandingkan ulang'],
          ['Cara mencatat berubah', 'Tanggal mulai dulu diisi belakangan', 'Datanya tidak bisa dibandingkan']) +
        p('Baris terakhir paling sering luput dan paling memalukan kalau ditemukan orang lain. Dulu tim mungkin baru membuat tiket setelah pekerjaannya hampir selesai, sehingga semua tiket lama terlihat kilat.') },
      { id: 'biaya', title: 'Harga dari kesimpulan yang terlalu cepat', body:
        p('Andaikan kamu menyampaikannya sebagai bukti, mendapat waktu dua pekan untuk merapikan, dan ternyata penyebab utamanya adalah persetujuan tiga lapis yang diberlakukan awal tahun. Kodenya kini lebih enak dibaca. Tiketnya tetap tiga hari.',
          'Kerugian terbesarnya datang belakangan. Saat kamu membawa angka berikutnya, yang mungkin jauh lebih kuat, orang akan mengingat dua pekan itu. Kepercayaan pada data timmu habis dipakai untuk satu grafik yang terlalu percaya diri.') },
      { id: 'jujur', title: 'Sebutkan kelemahannya lebih dulu', body:
        p('Pengganti keyakinan ini: ' + b('angka menunjukkan ke mana harus melihat, isi tiketnya yang memberi tahu apa yang terjadi') + '. Cara menyampaikannya pun berubah.') +
        anatomy('Kalimat yang tahan ditanya', 'Setiap potongan menjawab keberatan yang mungkin muncul.',
          ['Sepuluh tiket kecil terakhir rata-rata lebih lama daripada setahun lalu.', 'Yang terlihat, tanpa sebab.'],
          ['Contohnya sedikit, dan sebagian kenaikan datang dari persetujuan baru.', 'Kelemahan yang kamu sebut sendiri.'],
          ['Setelah kubuka satu per satu, enam di antaranya macet di berkas aturan izin.', 'Bukti yang lebih kuat, dari isi tiketnya.'],
          ['Aku usul kita lihat berkas itu dulu.', 'Langkah yang ukurannya sepadan dengan buktinya.']) +
        p('Menyebut kelemahan tidak melemahkan posisimu. Orang yang mendengar kamu menyebut persetujuan baru akan berhenti mencari-cari kesalahan di grafikmu, sebab kamu sudah melakukannya untuk mereka.') },
      { id: 'buka', title: 'Buka tiketnya satu per satu', body:
        p('Pekerjaan yang benar-benar meyakinkan ternyata membosankan. Ambil sepuluh tiket di kelompok baru, baca percakapan dan riwayat perubahannya, lalu tulis satu kata sebab di samping masing-masing: kode, uji, tunggu, ukuran, atau lain-lain. Satu sore cukup.',
          'Kalau “kode” mendominasi, kamu kini punya dasar yang kokoh. Kalau “tunggu” yang mendominasi, kamu baru saja terhindar dari dua pekan perbaikan yang salah alamat. Dua-duanya hasil yang bagus untuk satu sore.') },
      { id: 'benar', title: 'Kapan angkanya memang cukup', body:
        p('Tidak semua keputusan butuh pembuktian ketat. Kalau taruhannya setengah hari untuk memindahkan satu aturan ke tempat yang lebih baik, sepuluh tiket dan firasat tim sudah lebih dari cukup. Menuntut penelitian untuk perbaikan sekecil itu hanya menunda.',
          'Naikkan standar buktinya seiring naiknya harga. Dua hari kerja, tunjukkan beberapa tiket. Dua pekan, tunjukkan isi tiket dan penyebabnya. Dua bulan, cobalah dulu pada satu bagian kecil dan ukur apakah tiket sesudahnya benar-benar lebih ringan.',
          'Dengan cara itu grafikmu kembali ke pekerjaan yang ia kuasai, yakni menunjuk arah. Kamu yang berjalan ke sana dan melihat sendiri.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w32-23-sepuluh-lawan-sepuluh',
    title: 'Sepuluh Tiket Lama Lawan Sepuluh Tiket Baru',
    excerpt: 'Panduan membandingkan tiket kecil dulu dan sekarang: cara memilih, tabel yang diisi, cara membaca nilai tengahnya, dan aturan supaya tidak menjadi rapor.',
    tags: ['Pengukuran', 'Git'],
    lead: 'Siapkan satu lembar kerja dengan dua kelompok dan satu sore yang tenang. Di ujungnya kamu akan punya satu nama berkas, dan itu lebih berharga daripada semua angka di atasnya.',
    sections: [
      { id: 'pilih', title: 'Langkah 1: tetapkan aturan memilih', body:
        p('Tulis aturannya sebelum membuka daftar tiket. Kalau tidak, matamu akan memilih yang mendukung dugaanmu. Contoh aturan untuk aplikasi toko buku daring:') +
        ul('Tiket perubahan kecil: satu hal diminta, tanpa halaman baru.',
          'Kelompok lama: sepuluh tiket pertama yang memenuhi syarat, dihitung dari Januari tahun lalu.',
          'Kelompok baru: sepuluh tiket terakhir yang memenuhi syarat.',
          'Buang tiket yang dibatalkan dan yang tertunda karena libur.') +
        p('“Sepuluh pertama” dan “sepuluh terakhir” sengaja dibuat mekanis, supaya kamu tidak sempat memilih yang dramatis. Kalau bisa, usahakan ada beberapa tiket dari orang yang sama di kedua kelompok.') },
      { id: 'isi', title: 'Langkah 2: isi tabelnya', body:
        p('Lama pengerjaan bisa diambil dari tanggal di papan tugas. Untuk jumlah berkas, minta Git menghitungnya per tiket, dengan nomor tiket yang ada di pesan commit:') +
        pre('git log --grep="TB-204" --name-only --pretty=format: | grep . | sort -u | wc -l') +
        p('Tambahkan kolom catatan, sebab angka tanpa cerita cepat kehilangan arti. Potongan tabelnya, dengan isi contoh:') +
        table(['Kelompok', 'Tiket', 'Hari', 'Berkas', 'Catatan'],
          ['Lama', 'Ganti teks ongkir', '1', '2', 'Lancar'],
          ['Lama', 'Tambah kolom penerbit', '2', '3', 'Menunggu gambar'],
          ['Baru', 'Tampilkan stok cabang', '4', '11', 'Harga dan stok menyatu'],
          ['Baru', 'Ganti teks promo', '3', '8', 'Teks ada di aturan harga']) },
      { id: 'baca', title: 'Langkah 3: pakai nilai tengah', body:
        p('Urutkan angka di setiap kelompok, lalu ambil yang di tengah. Untuk sepuluh angka, ambil rata-rata dari urutan kelima dan keenam. Nilai tengah lebih tahan terhadap satu tiket aneh. Bayangkan sembilan tiket selesai dua hari dan satu tiket tertahan tiga puluh hari karena pengerjanya sakit. Rata-ratanya hampir lima hari, padahal tidak ada satu pun tiket yang selama itu. Nilai tengahnya tetap dua.') +
        range('Lama pengerjaan tiket kecil toko buku', 'Angka contoh. Rentang dari yang tercepat sampai yang terlama.', 'hari', 8,
          { name: 'Kelompok lama', from: 1, to: 3, note: 'nilai tengah 1' },
          { name: 'Kelompok baru', from: 2, to: 7, note: 'nilai tengah 3' }) +
        p('Kalau kedua rentang bertumpuk lebar dan nilai tengahnya berdekatan, terimalah bahwa mungkin tidak ada perubahan berarti. Itu juga jawaban.') },
      { id: 'nama', title: 'Langkah 4: cari nama yang berulang', body:
        p('Kumpulkan semua berkas dari sepuluh tiket baru, lalu hitung mana yang paling sering muncul. Lakukan dengan tangan atau dengan sedikit bantuan terminal:') +
        pre('for t in TB-204 TB-207 TB-211; do\n  git log --grep="$t" --name-only --pretty=format: | grep . | sort -u\ndone | sort | uniq -c | sort -rn | head') +
        p('Isi baris pertama dengan sepuluh nomor tiketmu. Setiap berkas dihitung sekali per tiket, jadi angka 8 berarti ia muncul di delapan dari sepuluh tiket. Misalkan pemenangnya ' + c('aturan-harga.ts') + '. Sekarang kolom catatan tadi ikut berbicara: stok dan teks promo, dua hal yang tidak ada hubungannya dengan harga, ternyata tinggal di sana.') },
      { id: 'rapor', title: 'Jangan sampai menjadi rapor', body:
        p('Begitu tabel ini dipakai untuk menilai orang, ia rusak. Pengerja akan memecah tiket supaya terlihat cepat, atau menunda menandai “mulai”. Kamu akan mendapat angka yang indah dan tidak berguna. Beberapa pagar yang bisa dipasang sejak awal:') +
        ol('Hapus kolom nama pengerja sebelum tabelnya dibagikan.',
          'Tulis tujuan di baris paling atas: mencari tempat yang membuat kita lambat.',
          'Jangan jadikan pengukuran bulanan tetap. Lakukan sekali, perbaiki sesuatu, lalu ulangi setelah perbaikannya terasa.',
          'Kalau ada yang meminta versi per orang, jelaskan kenapa jawabannya tidak.') +
        quote('“Kolom namanya sengaja kuhapus. Yang kucari berkas mana yang bikin kita semua lama. Sejauh ini jawabannya aturan harga, delapan dari sepuluh tiket.”') },
      { id: 'cek', title: 'Sebelum membagikannya', body:
        checks('Tabelnya siap kalau',
          'Aturan memilih tiket ditulis sebelum tiketnya dipilih',
          'Kedua kelompok berisi tiket yang ukurannya setara',
          'Berkas otomatis dan berkas tes dihitung terpisah',
          'Yang disebut nilai tengah, disertai rentangnya',
          'Nama pengerja sudah dihapus',
          'Ada satu baris tentang kelemahan datanya',
          'Ada satu nama berkas di bagian penutup') +
        p('Kalau riwayat tiketmu belum sampai setahun, bandingkan dua bagian aplikasi pada waktu yang sama. Sepuluh tiket di bagian katalog lawan sepuluh tiket di bagian pembayaran bisa menunjukkan hal yang serupa: tempat mana yang memungut lebih banyak waktu untuk permintaan sekecil itu.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w32-24-dulu-sebelum-makan-siang',
    title: 'Pekerjaan yang Dulu Selesai Sebelum Makan Siang',
    excerpt: 'Pilih satu pekerjaan yang dulu sebentar dan sekarang berhari-hari, di proyek yang sama. Telusuri apa yang bertambah di antaranya, satu lapis demi satu lapis.',
    tags: ['Refleksi', 'Utang teknis'],
    lead: 'Ada pekerjaan yang dulu kamu selesaikan sambil menunggu nasi matang. Sekarang pekerjaan yang sama perlu dijadwalkan. Di antara dua keadaan itu ada cerita yang belum pernah kamu tulis.',
    sections: [
      { id: 'pilih', title: 'Pilih satu pekerjaan yang berulang', body:
        p('Cari pekerjaan yang jenisnya tetap: menambah satu cabang baru, mengganti tarif, membuat laporan bulanan, mengunggah promo. Yang berulang lebih mudah dibandingkan karena bendanya tidak berubah.',
          'Tulis dua angka dari ingatan, kira-kira saja: dulu berapa lama, sekarang berapa lama. Untuk latihan ini kita pakai contoh aplikasi laundry kiloan. Menambah cabang dulu butuh satu jam. Sekarang tiga hari. Pakai contohmu sendiri di setiap langkah berikutnya.') },
      { id: 'lapis', title: 'Apa saja yang bertambah?', body:
        p('Sekarang telusuri dari dulu ke sekarang, dan tulis setiap hal yang ditambahkan beserta alasannya. Alasannya penting, karena hampir semua tambahan pernah menjawab masalah nyata.') +
        story('Riwayat menambah satu cabang', 'Contoh dari aplikasi laundry. Lama pengerjaannya kira-kira.',
          { at: 'Dulu', title: 'Satu jam', text: 'Isi nama dan alamat di satu berkas, lalu rilis.', mood: 'up' },
          { at: 'Tahun 1', title: 'Tarif per cabang', text: 'Setiap cabang punya harga. Berkas kedua muncul.' },
          { at: 'Tahun 2', title: 'Persetujuan pemilik', text: 'Pernah ada cabang tayang dengan harga salah. Sekarang harus disetujui.' },
          { at: 'Tahun 2', title: 'Kurir antar jemput', text: 'Wilayah kurir disalin dari daftar cabang. Berkas ketiga dan keempat.' },
          { at: 'Sekarang', title: 'Tiga hari', text: 'Empat berkas, satu persetujuan, dan satu percobaan di aplikasi kurir.', mood: 'down' }) +
        p('Jangan khawatir kalau urutannya tidak tepat. Kamu sedang mencari lapisan, dan tanggalnya boleh meleset.') },
      { id: 'kelompok', title: 'Kelompokkan: kode, proses, atau orang?', body:
        p('Beri tanda pada setiap lapisan. K untuk kode, P untuk proses, O untuk jumlah orang yang harus dimintai pendapat. Di contoh laundry, tarif dan kurir bertanda K. Persetujuan bertanda P dan O.',
          'Lihat perbandingannya. Kalau tandamu kebanyakan K, tempat kerjanya yang makin sempit. Kalau kebanyakan P dan O, merapikan kode tidak akan mengembalikan satu jam yang dulu, dan sebaiknya kamu tahu itu sebelum mengusulkan apa pun.') +
        quad('Setiap lapisan punya tempat', 'Kotak yang disorot berisi lapisan yang paling layak dibicarakan dulu.',
          ['Masih dibutuhkan', 'Tidak lagi dibutuhkan'], ['Sering dilewati', 'Jarang dilewati'],
          [['Ringankan', 'Wilayah kurir: ambil dari daftar cabang'], ['Buang', 'Percobaan ganda untuk masalah yang sudah hilang'], ['Pertahankan', 'Persetujuan harga cabang baru'], ['Biarkan', 'Catatan lama yang tak mengganggu']], 1) },
      { id: 'beli', title: 'Apa yang dibeli oleh setiap lapisan?', body:
        p('Ambil lapisan yang paling membuatmu kesal. Tanyakan masalah apa yang dulu ia cegah, lalu apakah masalah itu masih mungkin terjadi hari ini. Persetujuan harga mungkin masih berjaga dengan baik. Percobaan manual di aplikasi kurir mungkin hanya sisa dari bug yang sudah lama diperbaiki.',
          'Sulit menjawab sendirian? Tanyakan kepada orang yang ada di sana ketika lapisan itu dipasang. Sering kali jawabannya “oh, itu masih dikerjakan? Harusnya sudah tidak perlu.” Kalimat sependek itu bisa mengembalikan setengah hari di setiap cabang baru.') },
      { id: 'dirimu', title: 'Lapisan mana yang kamu pasang?', body:
        p('Pertanyaan yang lebih pribadi: adakah lapisan yang kamu sendiri tambahkan? Mungkin salinan daftar cabang untuk kurir, karena waktu itu peluncurannya besok. Mungkin langkah pengecekan yang kamu usulkan setelah malam yang panjang.',
          'Tulis keadaannya waktu itu dengan adil. Kemungkinan besar kamu memilih yang masuk akal dengan waktu dan pengetahuan yang ada. Mengingatnya membuatmu lebih lembut terhadap lapisan buatan orang lain, yang keadaannya tidak kamu saksikan.') },
      { id: 'satu', title: 'Kembalikan setengah hari', body:
        p('Kamu tidak perlu kembali ke satu jam. Aplikasinya sudah lebih besar, dan sebagian waktu itu memang harga dari pelayanan yang lebih baik. Coba targetkan setengah hari saja. Lapisan mana yang kalau diringankan akan memberikannya?',
          'Tulis jawabannya dalam satu kalimat, misalnya: “Kalau wilayah kurir diambil langsung dari daftar cabang, menambah cabang berkurang dua berkas.” Simpan bersama dua angka di awal tadi.',
          'Saat cabang berikutnya dibuka, keluarkan catatan itu sebelum tiketnya dimulai. Itulah waktu termurah untuk mencobanya, karena kamu toh akan melewati jalan yang sama.') },
    ],
  },
];
