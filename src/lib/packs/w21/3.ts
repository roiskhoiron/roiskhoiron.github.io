import { p, ul, ol, b, quote, table, vs, checks, story, chat, cycle, hub, anatomy, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w21-13-kesalahan-yang-disimpan',
    title: 'Potongan Cerita yang Disimpan di Bawah Meja',
    excerpt: 'Tidak ada yang berbohong, tetapi rapat berakhir tanpa tiga petunjuk terpenting. Begini cara orang jujur belajar diam, dan cara membuat mereka bicara lagi.',
    tags: ['Budaya Tim', 'Insiden'],
    lead: 'Setelah satu orang mengaku, orang lain di ruangan merasa lega sekaligus gelisah. Mereka juga punya potongan cerita. Sekarang mereka sedang memutuskan apakah potongan itu perlu diketahui orang.',
    sections: [
      { id: 'tiga', title: 'Tiga orang, tiga potongan', body:
        p('Sebuah klinik mengirim hasil laboratorium lewat aplikasi. Kamis siang, belasan pasien menerima hasil dengan satuan yang keliru, sehingga angkanya tampak mengkhawatirkan. Orang yang mengubah format hasil sudah mengaku di rapat. Semua menatapnya.',
          'Sementara itu, di kursi lain:') +
        hub('Yang tidak diucapkan', 'Setiap potongan menjelaskan satu bagian. Tidak satu pun sampai ke meja.', 'Hasil lab keliru', 'yang dibahas hanya satu nama',
          ['Yang menyetujui', 'hanya membaca sekilas karena hampir pulang'],
          ['Yang merilis', 'melihat catatan soal satuan, mengira sudah diurus'],
          ['Petugas loket', 'sudah ditanya pasien pukul sebelas, dikira pasien salah baca']) +
        p('Kalau ketiga potongan itu diletakkan berdampingan, kejadiannya langsung terang. Ada persetujuan yang terlalu tipis, ada catatan tanpa penerima yang jelas, dan ada tanda awal yang tidak punya jalur. Semuanya bisa dibenahi. Tetapi ruangan itu hanya mendengar satu cerita, yaitu tentang orang yang mengubah format.') },
      { id: 'jujur', title: 'Diam tanpa berbohong', body:
        p('Mudah menyebut mereka pengecut, dan itu tidak adil. Pertanyaan di ruangan adalah “siapa yang mengubah formatnya?”. Yang menyetujui tidak mengubah format. Yang merilis juga tidak. Mereka menjawab dengan benar, yaitu dengan tidak menjawab.',
          'Pertanyaan yang sempit memberi izin untuk diam. Seseorang bisa pulang dengan perasaan sedikit tidak enak, tetapi tanpa merasa telah menyembunyikan apa pun. Beberapa hari kemudian perasaan itu hilang, dan potongannya ikut hilang bersamanya.') },
      { id: 'hitung', title: 'Hitungan di kepala mereka', body:
        p('Bayangkan kamu yang merilis. Kamu baru saja melihat rekanmu dihujani pertanyaan. Kalau kamu berkata “sebenarnya aku membaca catatannya”, apa yang kamu dapat? Mungkin perbaikan yang lebih baik, mungkin beberapa bulan lagi. Apa yang kamu tanggung? Tatapan itu, sekarang juga, pindah ke arahmu.') +
        table(['Pilihan', 'Yang diperoleh', 'Yang ditanggung', 'Kapan terasa'],
          ['Bercerita', 'Celah terlihat', 'Ikut disorot', 'Sorotannya sekarang, hasilnya nanti'],
          ['Diam', 'Aman', 'Celah tetap ada', 'Amannya sekarang, akibatnya nanti']) +
        p('Selama susunannya seperti ini, diam akan menang di hampir setiap ruangan. Meminta orang untuk lebih berani hanya menggeser beban kepada mereka. Yang perlu diubah adalah isi kolom ketiga.') +
        p('Hitungan itu juga dipengaruhi oleh ukuran potongannya. Orang yang menyimpan hal kecil merasa tidak perlu merepotkan rapat. Orang yang menyimpan hal besar merasa terlalu berisiko. Akibatnya yang sampai ke meja hanya potongan berukuran sedang, yang aman diucapkan dan sering kali sudah diketahui semua orang.') },
      { id: 'ubah', title: 'Membuat bercerita lebih murah', body:
        ol(b('Perluas pertanyaannya.') + ' “Apa saja yang ikut membuat hasil ini sampai ke pasien?” Pertanyaan ini punya tempat untuk persetujuan, rilis, dan loket sekaligus.',
          b('Bagi sorotannya.') + ' Kalau pemimpin rapat lebih dulu menceritakan bagiannya, cerita berikutnya tidak lagi menonjol.',
          b('Sambut dengan rasa ingin tahu.') + ' Kalimat pertama setelah seseorang bercerita sangat menentukan. “Terima kasih, itu menjelaskan bagian yang bolong” akan mengundang cerita kedua. “Kenapa baru bilang sekarang?” akan menutup seluruh ruangan.',
          b('Sediakan pintu samping.') + ' Sebagian orang baru bisa bercerita setelah rapat, berdua, atau lewat tulisan. Terima dengan sama baiknya.') +
        p('Langkah ketiga paling sering gagal, justru karena reaksinya spontan. Kalau kamu memimpin, latih kalimat terima kasih itu sampai keluar lebih cepat daripada rasa kagetmu.') },
      { id: 'tanda', title: 'Tanda ada potongan yang tertahan', body:
        p('Kamu jarang bisa membuktikan bahwa seseorang menyimpan sesuatu, dan mencurigai orang satu per satu akan merusak semuanya. Lebih baik perhatikan ceritanya. Potongan yang hilang meninggalkan lubang.') +
        ul('Ada jeda waktu yang tidak bisa dijelaskan siapa pun.',
          'Dua keterangan sama-sama benar tetapi tidak menyambung.',
          'Kata pasif bertebaran: “sudah dirilis”, “sempat ditanyakan”, tanpa ada yang menyebut oleh siapa atau kepada siapa.',
          'Penjelasannya terlalu mulus untuk kejadian yang melibatkan empat bagian.') +
        p('Kalau kamu menemukan lubang, tunjuk lubangnya. “Antara pukul sebelas dan pukul satu, apa yang terjadi di loket?” terdengar seperti orang yang sedang melengkapi peta.') +
        p('Setelah menunjuk lubangnya, beri waktu. Orang mungkin perlu membuka catatan, atau perlu mengumpulkan keberanian. “Boleh dicek dulu, nanti kita isi” memberi ruang untuk keduanya, tanpa memaksa siapa pun memilih di depan orang banyak.') },
      { id: 'batas', title: 'Tidak semua yang disimpan perlu dibuka di forum', body:
        p('Ada potongan yang menyangkut urusan pribadi. Seseorang mungkin melewatkan pemeriksaan karena anaknya sakit. Rapat cukup tahu bahwa hari itu tidak ada pengganti untuk tugas pemeriksaan. Alasan pribadinya boleh tetap menjadi miliknya.',
          'Di klinik, ada pula data pasien yang tidak boleh ikut tersebar di layar rapat. Samarkan sebelum ditampilkan.',
          'Sisanya, usahakan sampai ke meja. Setiap petunjuk yang tertinggal di bawah meja akan dibayar oleh pasien berikutnya, yang tidak pernah tahu bahwa jawabannya sebenarnya sudah ada di ruangan itu.') }
    ]
  },
  {
    no: 14, kind: 'Situasi', slug: 'w21-14-catatan-yang-kamu-lewatkan',
    title: 'Kamu Membaca Catatan Itu, dan Rapat Belum Tahu',
    excerpt: 'Ada satu fakta yang hanya kamu pegang, sementara orang lain sudah mengaku salah. Kenali tarik-menariknya dan cara mengucapkannya sebelum rapat ditutup.',
    tags: ['Komunikasi', 'Insiden'],
    lead: 'Mulutmu sudah terbuka, lalu tertutup lagi. Kalimatnya hanya sepuluh kata. Makin lama kamu menunggu, makin panjang kalimat yang harus kamu susun.',
    sections: [
      { id: 'momen', title: 'Fakta yang duduk bersamamu', body:
        p('Gaji bulan ini terkirim tanpa uang lembur. Rekanmu, yang mengubah rumus perhitungannya, baru saja meminta maaf di depan tim keuangan. Kamu tahu ia sebenarnya menulis pesan di bagian paling bawah catatan perubahan: “Jalankan ulang data lembur sebelum memproses gaji.”',
          'Kamu tahu karena kamulah yang memproses gaji. Tadi malam kamu membuka catatan itu lagi dan menemukan barisnya. Kemarin kamu berhenti membaca di paragraf kedua.',
          'Sekarang semua orang sedang mencatat kesimpulan. Tidak ada yang bertanya kepadamu.') },
      { id: 'tarik', title: 'Suara yang saling menarik', body:
        chat('Percakapan di kepalamu', 'Kedua pihak punya alasan yang kedengarannya masuk akal.',
          { who: 'Pikiran 1', text: 'Kalau aku diam, dia menanggung semuanya.' },
          { who: 'Pikiran 2', text: 'Dia sudah mengaku. Menambah satu nama tidak mengubah apa-apa.', me: true },
          { who: 'Pikiran 1', text: 'Tapi catatannya ada. Dia sudah memperingatkan.' },
          { who: 'Pikiran 2', text: 'Nanti saja kubilang berdua.', me: true }) +
        p('Pikiran kedua tidak jahat. Ia sedang melindungimu dari rasa malu yang nyata. Hanya saja ada satu kekeliruan di kalimatnya: faktamu mengubah banyak hal. Tanpa itu, tim akan memperbaiki rumus. Dengan itu, tim akan melihat bahwa instruksi penting bisa terkubur di baris terakhir sebuah catatan panjang, dan bulan depan orang lain bisa melewatkannya.') +
        p('Ada satu cara cepat untuk menguji kedua suara itu. Bayangkan rekanmu menemukan catatannya sendiri pekan depan, lalu sadar bahwa kamu membacanya sejak kemarin. Percakapan yang akan terjadi saat itu jauh lebih sulit daripada satu kalimat di ruangan ini. Menunda tidak menghapus rasa malunya. Ia hanya memindahkannya ke tempat yang lebih mahal.') },
      { id: 'tanda', title: 'Tanda kamu sedang menunda', body:
        ul('Kamu menyusun kalimat yang sama untuk keempat kalinya.',
          'Kamu berharap seseorang bertanya langsung, supaya tidak perlu memulai.',
          'Kamu mulai meneliti apakah ada orang lain yang juga membaca catatan itu.',
          'Kamu berkata pada diri sendiri bahwa ini tidak penting, padahal tadi malam kamu susah tidur karenanya.') +
        p('Tanda terakhir adalah ukuran yang bagus. Hal yang benar-benar tidak penting tidak ikut naik ke tempat tidur.') +
        p('Kalau kamu mengenali dua tanda atau lebih, anggap keputusannya sudah dibuat. Kamu tahu fakta ini perlu keluar. Yang tersisa hanyalah memilih kapan, dan setiap menit yang lewat membuat rapat makin dekat ke kesimpulan yang keliru.') },
      { id: 'ucap', title: 'Kalimat yang cukup pendek untuk diucapkan', body:
        p('Kamu tidak perlu pidato. Cukup fakta, lalu artinya bagi tim. Bentuknya bisa seperti ini:') +
        anatomy('Satu tambahan di tengah rapat', 'Tanpa permintaan maaf panjang, supaya ruangan tidak sibuk menghiburmu.',
          ['Aku mau menambahkan satu hal.', 'Membuka ruang tanpa meminta izin panjang lebar.'],
          ['Di catatannya sudah ada instruksi untuk menjalankan ulang data lembur. Aku tidak membacanya sampai bawah.', 'Fakta dan bagianmu, dengan ukuran yang pas.'],
          ['Jadi kurasa celahnya juga ada di cara kita menyerahkan instruksi.', 'Mengarahkan perhatian ke sesuatu yang bisa diubah.']) +
        p('Bagian ketiga yang membuat kalimat ini berbeda dari sekadar pengakuan. Kamu menyerahkan petunjuk, dan ruangan tahu harus melihat ke mana.') +
        p('Kalau suaramu bergetar, tidak apa-apa. Orang akan mengingat isinya.') },
      { id: 'sepuluh', title: 'Bila kamu punya sepuluh menit', body:
        story('Dari ragu sampai terucap', 'Kalau rapatnya hampir selesai, langsung ke langkah keempat.',
          { at: 'Menit 0', title: 'Tulis faktanya', text: 'Satu baris di kertas, tanpa kata sifat.' },
          { at: 'Menit 2', title: 'Uji manfaatnya', text: 'Apakah tim akan memilih perbaikan lain kalau tahu ini?', tag: 'kalau ya, ucapkan' },
          { at: 'Menit 3', title: 'Cari celah masuk', text: 'Saat seseorang membahas urutan atau catatan.' },
          { at: 'Menit 5', title: 'Ucapkan', text: 'Baca saja dari kertasmu kalau perlu.', mood: 'up' },
          { at: 'Menit 6', title: 'Berhenti bicara', text: 'Biarkan orang bertanya. Jangan mengisi jeda dengan penyesalan.' },
          { at: 'Menit 10', title: 'Lihat rekanmu', text: 'Ia baru saja berhenti memikulnya sendirian.', mood: 'up' }) },
      { id: 'lewat', title: 'Kalau rapat sudah bubar', body:
        p('Terlambat sehari masih jauh lebih baik daripada tidak sama sekali. Temui dulu rekanmu yang mengaku kemarin. Ia berhak mendengarnya lebih dulu, dari kamu. Lalu kirim tambahan ke catatan rapat: “Ada satu fakta yang belum kusampaikan kemarin.” Tidak perlu menjelaskan kenapa belum.',
          'Mungkin kamu bekerja di tempat yang memang menghukum orang jujur, dan kamu punya alasan kuat untuk berhitung. Kamu tetap bisa menyelamatkan petunjuknya. Usulkan perbaikan tanpa membahas masa lalu: “Bagaimana kalau instruksi wajib ditaruh di baris pertama?” Itu belum sepenuhnya melegakan rekanmu, tetapi celahnya tertutup, dan kadang sejauh itulah yang bisa dilakukan hari ini.') }
    ]
  },
  {
    no: 15, kind: 'Konsep', slug: 'w21-15-hukuman-dibayar-dengan-diam',
    title: 'Hukuman Dibayar Kembali dengan Keheningan',
    excerpt: 'Mempermalukan satu orang mengajari semua orang untuk menutup mulut. Pahami lingkaran yang membuat gangguan berikutnya datang tanpa tanda peringatan.',
    tags: ['Budaya Tim', 'Kepemimpinan'],
    lead: 'Hukuman di depan umum punya satu target dan banyak penonton. Targetnya belajar soal kesalahan itu. Penontonnya belajar soal kapan sebaiknya diam, dan mereka jauh lebih banyak.',
    sections: [
      { id: 'inti', title: 'Siapa yang sebenarnya belajar', body:
        p('Sebuah gudang pengiriman kehilangan jejak dua puluh paket karena labelnya tertukar. Orang yang mencetak label dimarahi di area bongkar muat, saat jam sibuk. Ia memang tidak akan menukar label lagi dalam waktu dekat.',
          'Di sekelilingnya ada belasan orang yang melihat. Salah satunya kemarin menemukan bahwa pemindai di jalur tiga kadang membaca label sebelah. Ia berniat melapor hari ini. Setelah pemandangan itu, ia menimbang ulang. Kalau ia melapor, pertanyaan pertama mungkin “kenapa paketmu kemarin bagaimana?”. Lebih aman menunggu sampai orang lain yang menemukannya.',
          'Inilah prinsipnya: ' + b('setiap hukuman atas kejujuran dibayar oleh informasi yang tidak pernah datang.') ) },
      { id: 'lingkaran', title: 'Lingkaran yang memperkuat dirinya', body:
        cycle('Bagaimana keheningan tumbuh', 'Setiap putaran membuat gangguan berikutnya lebih mengejutkan.', 'Makin sunyi',
          ['Ada yang salah', 'dan satu orang disorot.'],
          ['Orang lain melihat', 'lalu menghitung risikonya.'],
          ['Tanda awal disimpan', 'tidak ada yang melapor.'],
          ['Gangguan membesar', 'karena ditemukan terlambat.'],
          ['Reaksi makin keras', 'sebab kerusakannya lebih besar.']) +
        p('Dari kursi pemimpin, lingkaran ini terlihat terbalik. Ia melihat gangguan yang makin besar dan menyimpulkan bahwa orang-orangnya makin ceroboh, sehingga perlu lebih tegas. Ketegasan itu memutar lingkarannya sekali lagi.',
          'Lebih rumit lagi, awalnya cara ini tampak berhasil. Laporan kesalahan menurun. Grafiknya bagus. Yang turun adalah laporannya, sementara kesalahannya tetap terjadi di tempat yang tidak terlihat.') +
        p('Lingkaran ini bisa diputus dari titik mana pun, tetapi yang termurah ada di awal, ketika satu orang mulai disorot. Satu kalimat dari pemimpin pada saat itu, misalnya “kita lihat dulu labelnya”, menghentikan putaran sebelum penonton sempat menghitung apa pun.') },
      { id: 'halus', title: 'Hukuman jarang berbentuk bentakan', body:
        p('Kamu mungkin berpikir timmu aman karena tidak ada yang berteriak. Perhatikan bentuk yang lebih halus, karena pengaruhnya serupa.') +
        dots('Bentuk hukuman yang sering tidak disadari', 'Titik menggambarkan seberapa mudah bentuk ini luput dari perhatian.',
          ['Lelucon yang diulang-ulang', 5, '“Awas, jangan dia yang cetak label.”'],
          ['Pekerjaan menarik dialihkan', 4, 'Tanpa penjelasan kepada orangnya.'],
          ['Helaan napas di rapat', 4, 'Terdengar oleh semua orang.'],
          ['Persetujuan tambahan untuk satu orang', 3, 'Aturan baru yang jelas menunjuk siapa.'],
          ['Teguran di depan umum', 1, 'Semua orang tahu ini hukuman.']) +
        p('Lelucon paling sulit ditangani, karena yang mengucapkannya merasa akrab. Kalau kamu memimpin, cukup jangan ikut tertawa, lalu bicara berdua setelahnya.') },
      { id: 'rumah', title: 'Kamu mengenalnya dari rumah', body:
        p('Seorang anak memecahkan gelas. Kalau sebelumnya ia pernah dimarahi habis-habisan karena menumpahkan susu, kamu mungkin baru tahu soal gelas itu ketika telapak kakimu menginjak pecahannya. Ia menyapunya ke bawah lemari.',
          'Orang tua yang biasa menjawab “mana, hati-hati kakimu, ambil sapu” akan dipanggil dalam hitungan detik. Gelasnya tetap pecah. Kakimu selamat. Perbedaan itulah yang kamu beli dengan menahan amarah: kamu mendapat kabar selagi pecahannya masih berada di satu tempat.') +
        p('Di tempat kerja, pecahannya sering berupa data. Label yang tertukar pada pukul delapan hanya menyangkut dua paket. Pada pukul empat sore, setelah truk berangkat, ia sudah menjadi dua puluh paket di lima kota. Kabar yang datang cepat hampir selalu berarti pekerjaan yang lebih kecil.') },
      { id: 'harga', title: 'Yang perlu dijaga ketika menahan diri', body:
        p('Menghindari hukuman atas kejujuran tidak sama dengan membiarkan semuanya. Paket tetap harus dicari, pelanggan tetap harus dikabari, dan orang yang mencetak label tetap ikut memperbaiki. Yang ditahan hanyalah rasa malu di depan umum, karena ia tidak menambah apa pun pada ketiga pekerjaan itu.',
          'Prinsip ini juga berhenti berlaku pada tindakan yang sengaja merugikan. Orang yang mencuri paket lalu mengaku setelah ketahuan tidak sedang memberi informasi sukarela. Tangani dengan prosedur yang jelas dan tertutup, supaya penontonnya tidak menarik pelajaran yang salah.',
          'Ada satu wilayah abu-abu: orang yang terus melaporkan kesalahannya sendiri tetapi tidak pernah ikut memperbaiki. Hargai laporannya, lalu minta langkah berikutnya. Kejujuran membuka pintu, dan ia masih harus berjalan masuk.') },
      { id: 'ukur', title: 'Ukuran yang lebih jujur', body:
        p('Hitunglah berapa banyak masalah yang kamu dengar dari orang dalam dibanding dari pelanggan. Kamu tidak perlu angka pasti. Ingat saja lima gangguan terakhir dan tanyakan siapa yang pertama tahu.') +
        ul('Kalau hampir semuanya datang dari pelanggan, mungkin ada orang dalam yang sudah melihat tandanya dan memilih menunggu.',
          'Kalau sebagian datang dari rekan yang berkata “aku menemukan sesuatu yang aneh, kayaknya gara-gara aku”, kamu punya sesuatu yang sangat berharga.') +
        p('Orang seperti itu sedang menguji ruangan. Jawaban pertamamu akan diceritakan ulang kepada rekan-rekannya, dan dari sana diputuskan apakah kabar berikutnya akan sampai kepadamu selagi masih kecil.') }
    ]
  },
  {
    no: 16, kind: 'Mitos', slug: 'w21-16-hening-dianggap-lengkap',
    title: 'Mitos: Tidak Ada Tambahan, Jadi Ceritanya Lengkap',
    excerpt: '“Ada yang mau ditambahkan?” hampir selalu dijawab hening. Pelajari kenapa pertanyaan ini gagal, dan pertanyaan kecil mana yang memancing petunjuk baru.',
    tags: ['Rapat', 'Komunikasi'],
    lead: 'Hening selama empat detik di akhir rapat bisa berarti dua hal yang berlawanan. Sayangnya, keduanya berbunyi sama.',
    sections: [
      { id: 'enak', title: 'Kenapa hening terasa seperti persetujuan', body:
        p('Pemandu rapat bertanya kepada seluruh ruangan, menunggu sebentar, lalu menutup. Semua orang sudah diberi kesempatan. Kalau nanti ada yang terlewat, itu salah mereka sendiri karena tidak bicara. Secara prosedur, semuanya beres.',
          'Pertanyaan terbuka juga terasa demokratis. Kamu tidak menunjuk siapa pun, tidak memaksa. Justru di situ masalahnya: karena ditujukan kepada semua orang, tidak seorang pun merasa sedang ditanya.') +
        p('Ada dorongan ketiga yang lebih manusiawi. Setelah satu jam membahas hal yang tidak menyenangkan, pemandu pun ingin selesai. Hening memberinya izin. Peserta merasakan keinginan itu dari caranya merapikan kertas sambil bertanya, sehingga siapa pun yang masih punya tambahan harus siap menjadi orang yang menahan semua orang pulang.') },
      { id: 'isi', title: 'Isi keheningan', body:
        p('Bayangkan rapat setelah ujian online di sebuah sekolah kacau. Jawaban siswa hilang ketika halaman dimuat ulang. Pemandu bertanya apakah ada tambahan. Hening. Mari kita buka isi kepala lima orang yang diam itu.') +
        table(['Peserta', 'Yang dipikirkan', 'Kenapa tidak diucapkan'],
          ['Pengawas ruang 2', 'Sejak menit kelima sudah ada yang mengeluh', 'Mengira semua orang sudah tahu'],
          ['Guru TI', 'Penyimpanan otomatis dimatikan bulan lalu', 'Ia sendiri yang mematikannya'],
          ['Guru mapel', 'Soalnya terlalu panjang untuk satu halaman', 'Merasa bukan urusan teknis'],
          ['Staf baru', 'Tidak paham istilah “sesi”', 'Malu bertanya'],
          ['Kepala tata usaha', 'Memang tidak ada', 'Benar-benar tidak ada']) +
        p('Satu dari lima diam karena tidak punya tambahan. Empat lainnya memegang sesuatu, dan setidaknya dua di antaranya bisa mengubah arah perbaikan. Contoh ini rekaan, tetapi alasannya mungkin terdengar akrab.') },
      { id: 'harga', title: 'Harga dari penutupan yang cepat', body:
        p('Tanpa keterangan pengawas, tim tidak tahu bahwa tanda pertama muncul dua puluh menit sebelum laporan resmi. Tanpa keterangan guru TI, tim akan memperpanjang waktu login dan merasa masalahnya selesai. Penyimpanan otomatis tetap mati, menunggu ujian akhir semester.',
          'Ada harga lain yang lebih lambat terasa. Orang yang menyimpan sesuatu melihat rapat ditutup dengan kesimpulan yang ia tahu kurang tepat. Lain kali ia akan lebih mudah menganggap rapat semacam ini formalitas.') },
      { id: 'ganti', title: 'Ganti dengan pertanyaan kecil dan bernama', body:
        p('Pertanyaan yang baik di titik ini punya tiga sifat: ditujukan kepada satu orang, menanyakan sesuatu yang bisa dilihat, dan bisa dijawab dalam satu kalimat.') +
        vs('Dari umum ke ringan', 'Sulit dijawab', 'Mudah dijawab',
          ['“Ada yang mau ditambahkan?”', '“Di ruang 2, apa yang terlihat di layar siswa?”'],
          ['“Ada kendala lain?”', '“Jam berapa keluhan pertama sampai kepadamu?”'],
          ['“Semua setuju?”', '“Bagian mana dari cerita ini yang berbeda dari yang kamu alami?”'],
          ['“Ada pertanyaan?”', '“Istilah mana yang perlu dijelaskan lagi?”']) +
        p('Berkelilinglah satu per satu, dan mulai dari orang yang jabatannya paling rendah atau yang paling dekat dengan pengguna. Kalau kepala sekolah bicara lebih dulu, jawaban berikutnya cenderung menyesuaikan.',
          'Pertanyaan ketiga di tabel layak dihafal. Ia mengandaikan bahwa perbedaan itu ada, sehingga orang tidak perlu memulai konflik untuk menyebutkannya.') },
      { id: 'jeda', title: 'Berani menunggu', body:
        p('Setelah bertanya, tahan dirimu. Bagi pemandu, tujuh detik terasa sangat panjang. Bagi orang yang sedang memutuskan apakah akan bercerita, tujuh detik adalah waktu yang ia butuhkan untuk menyusun kalimat.',
          'Kalau rapat berlangsung lewat panggilan video, beri jalan lain. Sediakan catatan bersama dan minta semua orang menulis satu hal selama dua menit, dengan mikrofon mati. Orang yang tidak pernah menyela pembicaraan sering menulis paling banyak.') +
        p('Dua menit menulis itu juga menolong pemandu. Kamu bisa membaca semua jawaban sekaligus dan melihat mana yang saling bertentangan. Pertentangan itulah pintu masuk terbaik untuk pertanyaan berikutnya: “Di sini tertulis jam delapan, di sana jam setengah sembilan. Yang mana yang kalian lihat di layar?”') },
      { id: 'benar', title: 'Kapan hening memang berarti cukup', body:
        p('Ada tim yang sudah terbiasa saling memotong, menambahkan, dan membantah dengan santai. Kalau orang-orang seperti itu diam di akhir, kamu boleh percaya. Kamu bisa mengenalinya dari separuh pertama rapat: berapa orang yang sudah bicara, dan apakah ada yang sempat berkata “tidak begitu, waktu itu aku lihat lain”.',
          'Untuk kejadian kecil dengan dua orang yang terlibat, berkeliling juga tidak perlu. Tanyakan langsung dan lanjutkan hari kalian.',
          'Di luar itu, anggap hening sebagai data yang belum terbaca. Tutup rapat dengan pintu yang masih sedikit terbuka: “Kalau nanti malam ada yang teringat, tulis di catatan. Besok sore baru kita kunci.” Cukup sering, petunjuk terbaik datang saat orangnya sudah berada di rumah.') }
    ]
  },
  {
    no: 17, kind: 'Praktik', slug: 'w21-17-buka-dengan-bagianmu',
    title: 'Memimpin Rapat Insiden dari Bagianmu Sendiri',
    excerpt: 'Orang yang posisinya paling aman sebaiknya bercerita paling dulu. Latih pembukanya lewat enam langkah, dengan naskah lengkap yang bisa kamu tiru.',
    tags: ['Kepemimpinan', 'Rapat'],
    lead: 'Kalau kamu memimpin rapat setelah gangguan, kamu punya satu alat yang tidak dimiliki peserta lain. Kamu bisa menceritakan kekeliruanmu dengan risiko yang jauh lebih kecil daripada mereka.',
    sections: [
      { id: 'kenapa', title: 'Kenapa harus kamu yang mulai', body:
        p('Peserta sedang menunggu contoh. Mereka ingin tahu seberapa jujur yang dianggap pantas di ruangan ini. Kalau orang pertama yang bercerita adalah pegawai paling baru, ia menanggung risiko terbesar tanpa tahu hasilnya. Kalau kamu yang mulai, ukuran kejujuran ditetapkan oleh orang yang paling mampu menanggungnya.',
          'Contoh kita: situs pemesanan lapangan futsal menerima dua pemesan untuk jam yang sama selama satu akhir pekan. Kamu kepala timnya. Kamu tidak menulis kodenya. Apakah kamu punya bagian? Hampir pasti ya.') },
      { id: 'cari', title: 'Langkah 1 sampai 3: temukan bagianmu', body:
        ol(b('Daftar keputusanmu.') + ' Tulis semua yang kamu putuskan di sekitar kejadian: tenggat, prioritas, persetujuan, siapa yang ditugaskan. Untuk situs futsal: kamu meminta fitur ganti jadwal selesai sebelum libur panjang.',
          b('Cari pertanyaan yang tidak kamu ajukan.') + ' Ini sumber yang paling jujur. “Aku tidak bertanya apa yang terjadi kalau dua orang menekan tombol pada saat bersamaan.”',
          b('Pilih satu yang nyata.') + ' Harus benar, harus berkaitan, dan harus terasa sedikit tidak enak ketika diucapkan. Kalau sama sekali tidak terasa, mungkin kamu memilih yang terlalu aman.') +
        p('Hindari pengakuan hiasan seperti “sebagai pemimpin, ini semua tanggung jawab saya”. Kalimat itu terdengar mulia tetapi tidak berisi informasi. Peserta langsung tahu, lalu ikut memberi pengakuan hiasan.') +
        p('Kalau daftar keputusanmu terasa kosong, periksa hal yang kamu biarkan. Kamu tahu pengujian selalu dikerjakan terburu-buru dan tidak pernah membahasnya. Kamu melihat satu orang memegang seluruh bagian pemesanan dan menganggapnya wajar. Membiarkan juga sebuah keputusan, dan bagi tim, mendengar pemimpin menyebutnya sering lebih melegakan daripada pengakuan soal kode.') },
      { id: 'naskah', title: 'Langkah 4: susun naskahnya', body:
        quote('“Sebelum mulai, aku ceritakan bagianku. Aku yang meminta fitur ganti jadwal selesai sebelum libur panjang, dan aku yang menyetujui rilisnya. Waktu itu aku mencoba sendiri dengan satu akun, dan jalan. Aku tidak bertanya apa yang terjadi kalau dua orang memilih jam yang sama. Aku juga tidak bilang bahwa tenggatnya bisa mundur. Itu yang kutahu dari sisiku. Bagian lain, kalian yang pegang.”') +
        p('Perhatikan panjangnya, kurang dari satu menit. Lebih panjang dari itu, rapat berubah menjadi tentang kamu. Perhatikan juga kalimat soal tenggat. Mungkin ada anggota tim yang sejak kemarin ingin mengatakannya dan tidak berani. Sekarang ia tidak perlu lagi.') +
        p('Latih sekali dengan suara keras, sendirian. Kalimat yang tampak wajar di layar kadang terdengar seperti sindiran ketika diucapkan. Kalau ada bagian yang membuatmu ingin menambahkan “tapi”, hapus bagian itu, karena semua yang datang sebelum “tapi” akan dilupakan pendengarmu.') },
      { id: 'diam', title: 'Langkah 5 dan 6: diam, lalu sambut', body:
        ol(b('Diam sebentar.') + ' Jangan langsung menunjuk orang berikutnya. Lihat catatanmu, minum, tarik napas. Jeda itu adalah undangan.',
          b('Sambut cerita pertama dengan satu kalimat pendek.') + ' “Terima kasih, itu menjelaskan kenapa jamnya bentrok.” Setelah itu tulis isinya di layar, tanpa nama, supaya terlihat bahwa cerita berubah menjadi bahan kerja.') +
        story('Kemungkinan setelah kamu diam', 'Ketiganya wajar. Yang berbeda hanya langkahmu berikutnya.',
          { at: 'Cepat', title: 'Ada yang menyambung', text: 'Dengarkan sampai selesai, jangan menyela dengan solusi.', mood: 'up' },
          { at: 'Lambat', title: 'Hanya saling lirik', text: 'Ajukan pertanyaan ringan: “Jam berapa pemesan pertama menelepon?”' },
          { at: 'Tidak ada', title: 'Tetap sunyi', text: 'Mulai menulis urutan kejadian dari catatan sistem. Cerita menyusul.', mood: 'down' }) },
      { id: 'salah', title: 'Yang merusak pembuka bagus', body:
        table(['Kesalahan', 'Yang terdengar', 'Gantinya'],
          ['“Bagianku ini, sekarang kamu?”', 'Giliran mengaku', 'Diam dan tunggu'],
          ['“Aku salah karena terlalu percaya kalian”', 'Tuduhan yang dibungkus', 'Sebut keputusanmu sendiri'],
          ['Meminta maaf lama sekali', 'Tolong hibur aku', 'Satu menit, lalu lanjut'],
          ['Bercerita, lalu menilai orang lain', 'Tadi cuma pancingan', 'Tahan penilaian sampai rapat usai']) +
        p('Kesalahan keempat paling mahal. Kalau setelah pembukamu ada orang yang bercerita lalu ditegur, seluruh ruangan akan menyimpulkan bahwa kejujuranmu adalah umpan.') },
      { id: 'cek', title: 'Lembar persiapan lima menit', body:
        checks('Sebelum masuk ruangan',
          'Aku sudah menulis satu bagian nyata milikku.',
          'Isinya keputusan atau pertanyaan yang terlewat, tanpa kata sifat.',
          'Tidak ada nama orang lain di dalamnya.',
          'Bisa dibaca dalam satu menit.',
          'Aku punya satu pertanyaan ringan kalau ruangan tetap sunyi.',
          'Aku sudah memutuskan tidak akan menilai siapa pun hari ini.') +
        p('Bagaimana kalau kamu sungguh tidak punya bagian, misalnya karena baru bergabung atau diundang dari tim lain? Katakan saja begitu, lalu ceritakan kekeliruan serupa yang pernah kamu lakukan, secara singkat. Dan kalau kamu bukan pemimpinnya tetapi posisimu cukup aman, kamu boleh memakai cara yang sama. Ruangan hanya butuh satu orang yang memulai.') }
    ]
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w21-18-yang-tidak-jadi-diucapkan',
    title: 'Hal yang Tidak Jadi Kamu Katakan di Rapat Itu',
    excerpt: 'Pernah tahu sesuatu tentang sebuah gangguan tetapi memilih diam? Telusuri apa yang menahanmu, lalu temukan apa yang perlu berbeda di ruangan berikutnya.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Ada fakta yang tidak pernah masuk laporan karena hanya kamu yang tahu bahwa fakta itu ada. Mungkin sudah lama. Mari kita lihat lagi, tanpa pengadilan.',
    sections: [
      { id: 'temukan', title: 'Mulai dari satu fakta', body:
        p('Tulis satu kalimat: “Waktu itu aku tahu bahwa ...” Isinya boleh sangat kecil. Kamu tahu mesin kasir sudah lambat sejak pagi. Kamu tahu pelanggan itu sebenarnya sudah menelepon dua kali. Kamu tahu orang yang disalahkan sedang mengerjakan tugas milik tiga orang.',
          'Kalau tidak ada yang teringat, coba dari arah lain. Pernahkah kamu membaca laporan sebuah kejadian dan bergumam, “tidak persis begitu”? Selisih antara laporan dan gumamanmu itulah faktanya.') +
        p('Pilih fakta yang berukuran wajar untuk latihan pertama. Kamu sedang belajar mengenali pola, dan pola yang sama muncul pada hal kecil maupun besar. Kalau yang teringat menyangkut keselamatan orang atau pelanggaran serius yang masih berlangsung, jangan berhenti di refleksi. Cari orang atau jalur pelaporan yang bisa menindaklanjutinya.') },
      { id: 'penahan', title: 'Kenali yang menahanmu', body:
        p('Orang diam karena alasan yang berbeda, dan setiap alasan butuh obat yang lain. Pilih yang paling dekat.') +
        table(['Yang menahan', 'Bunyinya di kepala', 'Yang bisa menolong'],
          ['Takut akibat', '“Nanti aku yang kena.”', 'Jaminan dari pemimpin, dan bukti bahwa ia menepatinya'],
          ['Melindungi orang', '“Kasihan dia kalau kubilang.”', 'Menyebut keadaan, tanpa menyebut orang'],
          ['Merasa tidak penting', '“Pasti semua sudah tahu.”', 'Pertanyaan langsung tentang apa yang kamu lihat'],
          ['Tidak yakin', '“Bisa jadi aku salah ingat.”', 'Izin untuk berkata “kalau tidak keliru”'],
          ['Tidak ada celah', '“Rapatnya keburu selesai.”', 'Catatan bersama yang masih bisa diisi sesudahnya']) +
        p('Baris ketiga patut dicurigai secara khusus. Kita mudah menganggap pengetahuan sendiri sebagai pengetahuan umum. Padahal yang kamu lihat dari kursimu sering tidak terlihat dari kursi mana pun.') },
      { id: 'jawab', title: 'Pertanyaan untuk menggali', body:
        ol(b('Apa yang berubah seandainya faktamu masuk?') + ' Kalau perbaikannya akan berbeda, kamu sedang melihat harga dari ruangan yang tidak aman. Kalau tidak ada yang berubah, mungkin diammu waktu itu memang tepat.',
          b('Kapan persisnya kamu memutuskan untuk diam?') + ' Cari kalimat atau raut muka yang mendahuluinya. Itu petunjuk tentang apa yang perlu diubah oleh pemandu rapat.',
          b('Kepada siapa kamu akhirnya bercerita?') + ' Banyak orang diam di rapat lalu bercerita kepada satu teman saat makan siang. Tanyakan kenapa teman itu terasa aman. Jawabannya biasanya berupa cara ia mendengarkan.',
          b('Apakah fakta itu masih berlaku?') + ' Kalau mesin kasirnya masih lambat setiap pagi, ceritamu belum kedaluwarsa.') },
      { id: 'berbeda', title: 'Apa yang perlu berbeda', body:
        p('Sekarang bayangkan ruangan yang sama, dengan satu perubahan yang membuatmu berani. Usahakan sekonkret mungkin. “Suasananya lebih terbuka” sulit diwujudkan siapa pun. “Ada yang bertanya langsung kepadaku apa yang kulihat jam sembilan” bisa dilakukan besok.') +
        chat('Contoh perubahan sekecil satu kalimat', 'Pertanyaannya pendek dan jawabannya sudah ada sejak pagi.',
          { who: 'Pemandu', text: 'Dari meja kasir, pagi itu kelihatannya seperti apa?' },
          { who: 'Kamu', text: 'Lambat. Dari jam sembilan sudah kuulang-ulang.', me: true },
          { who: 'Pemandu', text: 'Berarti dua jam sebelum alarm. Kutulis ya.' }) +
        p('Bagikan jawabanmu kepada orang yang sering memimpin rapat, sebagai permintaan. “Lain kali, tolong tanya aku langsung. Aku susah menyela.” Kebanyakan pemandu akan senang, karena mereka sering tidak tahu siapa yang sedang menahan sesuatu.') +
        p('Kamu juga bisa membalik latihannya. Pikirkan satu rekan yang jarang bersuara, lalu tebak pertanyaan apa yang akan memudahkannya. Mungkin ia lebih suka ditanya sebelum rapat. Mungkin ia butuh melihat pertanyaannya tertulis. Satu tebakan yang kamu coba dengan sungguh-sungguh lebih berguna daripada sepuluh ajakan umum untuk lebih terbuka.') },
      { id: 'maaf', title: 'Bersikap adil pada dirimu yang dulu', body:
        p('Kamu mungkin merasa bersalah, terutama kalau ada orang yang menanggung akibat dari diammu. Akui itu, lalu lihat keadaannya dengan lengkap. Kamu mengambil keputusan dengan informasi yang tersedia: siapa yang hadir, apa yang terjadi pada orang sebelumnya, seberapa aman posisimu bulan itu.',
          'Kalau orangnya masih bisa dihubungi, kalimat pendek seperti “waktu itu aku sebenarnya tahu, dan aku menyesal tidak bicara” sering berarti besar baginya. Lakukan karena kamu ingin melakukannya. Jangan menuntut ia merasa lega untukmu.') },
      { id: 'langkah', title: 'Satu langkah untuk besok', body:
        p('Pilih satu fakta yang masih berlaku dan sampaikan dalam bentuk yang paling ringan bagimu: satu baris di catatan tim, satu pesan, atau satu obrolan di dapur kantor. Mulailah dengan “kalau tidak keliru” bila kamu ragu.',
          'Kemudian perhatikan apa yang terjadi. Kalau faktamu ditindaklanjuti, kamu punya bukti kecil bahwa ruanganmu lebih aman daripada yang kamu kira. Kalau diabaikan, kamu tahu itu juga, dan kamu bisa memilih orang lain untuk diajak bicara. Dalam kedua keadaan, fakta itu sudah tidak lagi kamu simpan sendirian.') }
    ]
  }
];
