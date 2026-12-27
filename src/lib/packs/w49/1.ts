import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w49-01-minggu-malam-yang-berat',
    title: 'Minggu Malam yang Berat, dan Apa yang Sedang Dikatakannya',
    excerpt: 'Daftar pekerjaannya sama seperti tahun lalu, tetapi malam sebelum Senin terasa jauh lebih berat. Cara mendengarkan rasa itu tanpa buru-buru mengambil keputusan.',
    tags: ['Kelelahan', 'Karier'],
    lead: 'Baju kerja sudah disetrika. Tas sudah siap di dekat pintu. Secara teknis kamu siap berangkat, dan justru itu yang membuat rasa enggan di dadamu sulit dijelaskan.',
    sections: [
      { id: 'malam', title: 'Pukul delapan malam', body:
        p('Kamu duduk di tepi kasur sambil memegang HP. Senin besok ada rapat pagi, dua bug yang belum ketemu sebabnya, dan satu tiket yang sudah beberapa kali kamu janjikan selesai. Kalau daftar itu dibacakan kepada orang lain, tidak ada yang akan kaget. Isinya pekerjaan biasa.',
          'Tahun lalu daftar serupa kamu kerjakan sambil mendengarkan musik. Sekarang membayangkannya saja sudah membuat bahumu pegal. Jarimu membuka kolom pencarian dan mengetik “cara menulis surat pengunduran diri”. Kamu membaca satu contoh sampai habis, lalu menutup halamannya tanpa menyimpan apa pun.',
          'Besok kamu tetap berangkat. Dari luar tidak ada yang berubah. Hanya saja mesin pencari sudah mulai melengkapi kalimatmu sebelum selesai diketik, karena ini bukan pertama kalinya.') },
      { id: 'daftar', title: 'Yang berubah mungkin tidak ada di daftar', body:
        p('Reaksi pertama banyak orang adalah memeriksa daftar tugas. Kalau daftarnya wajar, kesimpulannya terasa jelas: berarti aku yang lemah. Kesimpulan itu melompat terlalu jauh.',
          'Daftar tugas hanya mencatat apa yang harus dikerjakan. Ia tidak mencatat berapa lama kamu tidur semalam, berapa akhir pekan yang terpakai, atau siapa yang sedang sakit di rumah. Dua orang dengan daftar yang sama bisa menanggung beban yang sangat berbeda. Kamu tahun lalu dan kamu hari ini juga bisa seperti dua orang itu.') +
        iceberg('Satu daftar kerja biasa', 'Bagian bawah hanya contoh. Punyamu bisa berbeda, dan boleh lebih dari satu.', 'Rapat pagi, dua bug, satu tiket terlambat',
          'Tidur yang makin pendek', 'Janji yang terlalu cepat diucapkan', 'Rasa tertinggal dari teman setim', 'Hal di luar kantor yang belum beres', 'Belum ada yang tahu') +
        p('Dengan melihat bagian bawah, kamu tidak sedang mencari alasan. Kamu sedang mencari tahu apa yang sebenarnya kamu pikul, supaya nanti tidak keliru memilih mana yang harus diletakkan.') },
      { id: 'sekali', title: 'Satu malam dan banyak malam', body:
        p('Malas menghadapi Senin itu lumrah. Liburan yang menyenangkan, pertandingan yang berakhir larut, atau satu rapat yang canggung sudah cukup membuat Minggu malam terasa pendek. Biasanya rasa itu hilang sendiri begitu kamu sampai di kantor dan mulai bekerja.',
          'Yang patut diperhatikan adalah polanya. Apakah rasa itu datang hampir setiap pekan? Apakah ia datang makin awal, dari Minggu malam menjadi Minggu siang? Apakah ia masih duduk di sebelahmu pada Selasa sore?') +
        table(['Yang kamu perhatikan', 'Sesekali', 'Berulang'],
          ['Kapan datangnya', 'Setelah pekan yang padat', 'Hampir setiap pekan'],
          ['Kapan hilangnya', 'Begitu mulai bekerja', 'Masih terasa berhari-hari'],
          ['Pengaruh ke rumah', 'Sedikit', 'Makan, tidur, atau hubungan ikut terganggu'],
          ['Yang bisa dilakukan', 'Istirahat, lalu lihat lagi', 'Ceritakan kepada seseorang']) +
        p('Tabel ini alat untuk memperhatikan. Ia tidak bisa dan tidak bermaksud menyebut nama keadaanmu. Itu wilayah tenaga profesional, dan kamu boleh menemui mereka tanpa harus tahu namanya lebih dulu.') },
      { id: 'pesan', title: 'Pesannya belum tentu “berhentilah”', body:
        p('Ketika rasa berat muncul bersamaan dengan pencarian surat pengunduran diri, keduanya mudah dianggap satu. Padahal keinginan pergi sering menjadi kalimat paling dekat yang tersedia untuk keadaan yang belum punya nama.',
          'Di baliknya bisa ada “aku capek”. Bisa juga “aku takut ketahuan belum bisa”, “aku sendirian mengerjakan ini”, atau memang “aku ingin jalan yang lain”. Masing-masing meminta tanggapan berbeda. Orang yang capek butuh berhenti sejenak. Orang yang sendirian butuh teman. Kalau semuanya diterjemahkan menjadi satu keputusan besar, kamu bisa pergi dan membawa rasa yang sama ke tempat baru.',
          'Kabar baiknya, kamu tidak harus menebak yang mana malam ini. Cukup akui bahwa rasanya ada, dan sudah berapa lama. Kalimat “sudah empat Minggu malam aku begini” jauh lebih berguna daripada “aku kenapa sih”.') },
      { id: 'dulu', title: 'Yang bisa dilakukan sebelum tidur', body:
        p('Malam itu bukan waktu untuk menyelesaikan hidup. Pilih hal-hal yang kecil dan dekat:') +
        ol('Makan, kalau tadi kamu bilang sudah padahal belum.',
          'Tulis satu kalimat tentang rasanya beserta tanggalnya, supaya polanya bisa terlihat nanti.',
          'Jauhkan laptop kantor. Membuka tiket pada jam ini jarang mengurangi apa pun.',
          'Tentukan satu orang yang bisa kamu kabari besok, meskipun pesannya cuma “lagi berat nih”.') +
        p('Kalau ternyata esok pagi rasanya sudah ringan, catatan itu tidak merugikan siapa pun. Kalau malam-malam seperti ini terus datang, terasa terlalu berat, atau mulai merembet ke harimu di luar pekerjaan, bicaralah dengan orang yang kamu percaya atau tenaga profesional seperti psikolog dan konselor. Tidak ada ambang yang harus kamu lewati dulu untuk layak ditolong.',
          'Surat pengunduran diri tidak akan ke mana-mana. Contohnya masih ada besok, bulan depan, kapan pun kamu memang membutuhkannya. Untuk malam ini, lampu kamar boleh dimatikan lebih awal.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w49-02-mesin-pencari-yang-sudah-hafal',
    title: 'Ketika Mesin Pencari Sudah Hafal Kalimatmu',
    excerpt: 'Kamu mengetik dua kata, dan sisanya terlengkapi sendiri. Mengenali momen kecil yang menandai rasa berat berulang, lalu mengisi sepuluh menit pertamanya.',
    tags: ['Kelelahan', 'Kebiasaan'],
    lead: 'Baru dua kata yang kamu ketik. Saran di bawahnya sudah lengkap, sampai huruf terakhir. Kamu berhenti sebentar, karena ada yang ternyata mencatat lebih rajin daripada dirimu sendiri.',
    sections: [
      { id: 'momen', title: 'Momen yang mudah terlewat', body:
        p('Tidak ada yang dramatis pada malam seperti ini. TV di ruang depan masih menyala. Seseorang bertanya apakah kamu sudah makan, dan kamu menatap layar agak lama sebelum menjawab “sudah”.',
          'Yang kamu cari mungkin contoh surat, mungkin lowongan, mungkin video orang yang pindah profesi menjadi petani. Bendanya berbeda-beda. Kesamaannya ada pada jam dan perasaan: selalu malam sebelum kerja, selalu dengan bahu yang sedikit terangkat.') +
        chat('Percakapan yang selesai dalam tiga detik', 'Jawabannya sopan. Informasi di dalamnya hampir tidak ada.',
          { who: 'Orang rumah', text: 'Sudah makan?' },
          { who: 'Kamu', text: 'Sudah.', me: true },
          { who: 'Orang rumah', text: 'Kok diam saja dari tadi?' },
          { who: 'Kamu', text: 'Nggak apa-apa. Ngantuk.', me: true }) +
        p('Perhatikan dua jawaban itu. Kamu tidak berniat berbohong. Kamu hanya tidak punya tenaga untuk menjelaskan sesuatu yang kamu sendiri belum paham.') },
      { id: 'terjadi', title: 'Yang sedang terjadi di balik layar', body:
        p('Mencari contoh surat memberi kelegaan singkat. Selama beberapa menit kamu membayangkan ada pintu, dan pintu itu bisa dibuka. Itu alasan pencarian semacam ini mudah berulang: ia menenangkan tanpa menuntut apa-apa.',
          'Masalahnya, setelah halaman ditutup, pekerjaan besok masih persis sama dan jam tidurmu berkurang. Bebannya belum disentuh, hanya ditinggal sebentar. Maka pekan berikutnya kamu kembali ke kolom yang sama.',
          'Jadi pencarian itu sendiri tidak salah. Ia adalah gejala yang ramah, semacam ketukan pelan. Yang perlu diperiksa adalah berapa kali ketukan itu sudah terdengar dan belum pernah dijawab.',
          'Ada satu hal lagi. Pencarian itu berlangsung sendirian dan tidak meninggalkan jejak bagi orang lain. Teman setimmu melihatmu hadir di rapat Senin. Orang rumah melihatmu berangkat tepat waktu. Dari luar kamu tampak baik, jadi tidak ada yang tahu bahwa kamu perlu ditanya.') },
      { id: 'tanda', title: 'Tanda awal yang bentuknya biasa saja', body:
        ul('Kamu menghitung sisa jam libur sejak Minggu siang.',
          'Kegiatan yang biasanya kamu suka terasa seperti pengisi waktu sebelum Senin.',
          'Pertanyaan ringan dari orang rumah terasa seperti gangguan.',
          'Kamu menunda tidur, karena tidur berarti pagi datang lebih cepat.',
          'Kamu mengecek grup kantor berkali-kali meski tidak ada yang memanggil.') +
        p('Satu tanda pada satu malam tidak berarti banyak. Beberapa tanda yang datang bersama, pekan demi pekan, layak kamu ceritakan kepada seseorang. Daftar ini tidak untuk menyimpulkan kondisi kesehatanmu; ia sekadar membantu kamu sadar lebih cepat.',
          'Kadang orang di dekatmu lebih dulu melihatnya. “Kamu sekarang jarang keluar kamar kalau hari Minggu” bisa terdengar seperti protes. Coba dengarkan sekali lagi sebagai pengamatan. Mereka menyaksikan perubahan yang dari dalam terasa pelan sekali.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah kamu sadar', body:
        p('Begitu kamu menangkap dirimu sedang mengetik kalimat yang sama, kamu punya kesempatan kecil untuk memilih langkah lain.') +
        story('Dari layar kembali ke kamar', 'Menitnya hanya perkiraan. Berhenti di langkah mana pun sudah lumayan.',
          { at: 'Menit 0–1', title: 'Letakkan HP', text: 'Tengkurapkan layarnya. Halaman itu bisa dibuka lagi kapan saja.' },
          { at: 'Menit 1–3', title: 'Periksa tubuhmu', text: 'Sudah makan? Sudah minum? Semalam tidur jam berapa?' },
          { at: 'Menit 3–6', title: 'Tulis satu kalimat', text: '“Malam ini berat karena...” Boleh berhenti di titik-titiknya.' },
          { at: 'Menit 6–8', title: 'Hitung ke belakang', text: 'Ini Minggu malam yang keberapa? Perkiraan kasar cukup.', tag: 'lihat polanya' },
          { at: 'Menit 8–10', title: 'Keluar dari kamar', text: 'Duduk di dekat orang rumah, atau kirim pesan pendek kepada teman.', mood: 'up' }) +
        p('Langkah terakhir yang paling sering dilewati, dan justru paling banyak mengubah malammu. Kamu tidak harus menjelaskan semuanya. Duduk di ruang yang sama dengan orang lain sudah berbeda rasanya dari menatap baju kerja sendirian.') },
      { id: 'kalimat', title: 'Mengganti “nggak apa-apa”', body:
        p('Kalau pertanyaan itu datang lagi, kamu bisa menyiapkan jawaban yang jujur tetapi tetap pendek:') +
        quote('“Belum makan ternyata. Lagi kepikiran kerjaan, tapi belum bisa cerita sekarang.”') +
        p('Kalimat itu memberi tahu dua hal: ada sesuatu, dan kamu yang menentukan waktunya. Orang yang menyayangimu biasanya lebih tenang mendengar itu daripada menebak-nebak dari pintu.',
          'Tentukan juga kelanjutannya kalau kamu sanggup: “besok habis makan malam ya”. Waktu yang disebut membuat cerita itu lebih mungkin benar-benar terjadi.',
          'Kalau kamu tinggal sendiri, kirim versi tulisnya kepada satu teman. Kirim saja sebelum sempat dirapikan.') },
      { id: 'batas', title: 'Kalau malamnya terlalu berat', body:
        p('Sepuluh menit tadi dirancang untuk rasa berat yang masih bisa kamu ajak duduk. Ada malam yang tidak seperti itu. Kalau kamu merasa tidak sanggup menanggungnya, atau merasa tidak aman dengan dirimu sendiri, lewati semua langkah dan hubungi seseorang sekarang juga: orang yang kamu percaya, tenaga profesional, atau layanan darurat di tempatmu.',
          'Untuk malam yang lebih biasa, cukup satu perubahan. Pekan depan, sebelum mesin pencari melengkapi kalimatnya, sudah ada satu manusia yang tahu kamu pernah mengetiknya.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w49-03-rasa-berat-berulang-layak-didengar',
    title: 'Rasa Berat yang Berulang Layak Didengar, Belum Tentu Dituruti',
    excerpt: 'Perasaan yang datang berkali-kali membawa informasi. Mendengarkannya berbeda dari langsung menuruti kalimat pertama yang ia ucapkan. Begini membedakannya.',
    tags: ['Kesadaran diri', 'Kelelahan'],
    lead: 'Di dasbor mobil ada lampu kecil yang menyala kuning. Menutupnya dengan selotip itu ceroboh. Menjual mobilnya hari itu juga sama tergesanya.',
    sections: [
      { id: 'prinsip', title: 'Perasaan sebagai kabar', body:
        p('Prinsipnya begini: ' + b('rasa berat yang berulang adalah informasi yang layak didengar, sedangkan keputusan butuh informasi yang lebih lengkap.'),
          'Kata “berulang” penting. Satu malam yang berat bisa datang dari apa saja: kurang tidur, cuaca, pertengkaran kecil, makan terlalu larut. Kamu tidak bisa menarik banyak kesimpulan darinya. Ketika malam yang mirip datang lima atau enam kali, kebetulan mulai menjadi penjelasan yang kurang meyakinkan. Ada sesuatu yang tetap ada di balik malam-malam yang berbeda itu.',
          'Kata “didengar” juga penting. Mendengar berarti memberi tempat, bertanya, dan mencatat. Menuruti berarti langsung bertindak sesuai kalimat pertamanya.',
          'Di antara keduanya ada kesalahan ketiga yang paling umum, yaitu membungkam. Kamu menambah kopi, menaikkan volume musik, dan berkata kepada diri sendiri bahwa semua orang juga begini. Rasa itu diam sebentar, lalu kembali pekan berikutnya dengan suara lebih keras.') },
      { id: 'kenapa', title: 'Kenapa kalimat pertamanya sering kurang tepat', body:
        p('Perasaan pandai memberi tahu bahwa ada yang tidak beres. Ia kurang pandai menjelaskan letaknya. Kepala yang lelah lalu mengisi kekosongan itu dengan penjelasan yang paling siap, dan penjelasan paling siap untuk urusan kantor adalah “aku harus keluar”.') +
        table(['Yang terdengar', 'Yang mungkin sedang diminta'],
          ['“Aku ingin berhenti.”', 'Istirahat yang sungguhan, atau memang jalan lain'],
          ['“Aku tidak sanggup.”', 'Beban yang dikurangi, atau bantuan untuk satu bagian'],
          ['“Semua orang menungguku.”', 'Satu janji yang perlu dibicarakan ulang'],
          ['“Percuma cerita.”', 'Seseorang yang mau mendengar tanpa menghakimi']) +
        p('Kolom kanan memakai kata “mungkin” dengan sengaja. Hanya kamu yang bisa memeriksanya, dan pemeriksaan itu lebih mudah dilakukan bersama orang lain.',
          'Cara memeriksanya bisa sederhana: bayangkan permintaan di kolom kanan sudah dipenuhi. Janji yang mencekik itu sudah dibicarakan dan tenggatnya mundur. Apakah kalimat di kolom kiri masih sama kuatnya? Kalau melunak, kamu menemukan salah satu sumbernya. Kalau tidak berubah, kamu belum salah apa-apa. Coba baris yang lain.') },
      { id: 'bidang', title: 'Pelajaran dari pelari', body:
        p('Pelari mengenal dua jenis rasa sakit. Ada pegal setelah latihan yang hilang dalam sehari dua hari. Ada nyeri di titik yang sama yang muncul setiap kali berlari, sedikit lebih awal dari kemarin.',
          'Nyeri jenis kedua tidak otomatis berarti ia harus berhenti berlari selamanya. Penyebabnya bisa sepatu yang sudah aus, jarak yang ditambah terlalu cepat, atau cedera yang perlu diperiksa ahlinya. Yang jelas, memaksakan diri sambil berkata “ah, biasa” jarang menjadi rencana yang baik.',
          'Pelari yang berpengalaman mencatat: kilometer berapa mulai sakit, sepatu mana, tidur berapa jam. Catatan itu membuat obrolan dengan pelatih atau dokter jauh lebih jelas. Rasa beratmu terhadap Senin bisa diperlakukan dengan rasa hormat yang sama.',
          'Perhatikan juga apa yang tidak dilakukan pelari itu. Ia tidak menghina kakinya karena sakit. Ia tidak membandingkannya dengan kaki orang lain. Ia menganggap nyeri itu nyata lebih dulu, lalu mencari penyebabnya.') },
      { id: 'mendengar', title: 'Mendengar dengan tiga keterangan', body:
        p('Tidak perlu jurnal yang indah. Setiap kali rasa itu datang, catat tiga hal singkat:') +
        ul(b('Kapan.') + ' Hari dan jamnya. Rasa yang selalu datang sebelum rapat tertentu bercerita lain dari rasa yang menetap sepanjang hari.',
          b('Sedang membayangkan apa.') + ' Tumpukan tugas, wajah seseorang, jalan menuju kantor, atau tidak ada yang spesifik.',
          b('Apa yang sempat meringankan.') + ' Mengobrol, tidur, hujan, menyelesaikan satu hal kecil. Kadang jawabannya “belum ada”, dan itu juga keterangan.') +
        dots('Seberapa jauh satu catatan bisa dipercaya', 'Gambaran kasar untuk membandingkan, tanpa pengukuran.',
          ['Satu malam', 1, 'Terlalu banyak kemungkinan lain.'],
          ['Beberapa malam mirip', 3, 'Pola mulai kelihatan.'],
          ['Pola plus obrolan', 5, 'Orang lain melihat yang kamu lewatkan.']) },
      { id: 'batas', title: 'Di mana prinsip ini tidak berlaku', body:
        p('Anjuran untuk mendengar dulu mengandaikan kamu punya waktu dan berada di tempat yang aman. Tidak semua keadaan begitu.',
          'Kalau kamu diperlakukan buruk, dilecehkan, atau diancam, rasa beratmu sudah cukup jelas. Kamu tidak berutang catatan kepada siapa pun sebelum mencari bantuan atau menjauh. Begitu pula kalau bebannya sudah mengganggu makan, tidur, atau keinginanmu menjalani hari. Mendengarkan diri sendiri dalam keadaan itu berarti segera menghubungi orang tepercaya atau tenaga profesional.',
          'Ada juga batas di sisi lain. Mendengar bisa berubah menjadi mengorek. Kalau kamu mulai memeriksa perasaanmu setiap jam dan justru makin cemas, letakkan catatannya. Serahkan sebagian tugas mendengar itu kepada orang lain.') },
      { id: 'akhir', title: 'Jawab dulu ketukannya', body:
        p('Lampu di dasbor tidak marah kepadamu. Ia menyala karena ada yang perlu dilihat, dan ia akan terus menyala sampai dilihat.',
          'Malam ini kamu belum perlu membuka kap mesin. Cukup berkata kepada diri sendiri, “Iya, aku lihat,” lalu menentukan kapan dan bersama siapa kamu akan memeriksanya. Rasa yang sudah diakui biasanya tidak perlu berteriak sekeras rasa yang terus disangkal.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w49-04-ingin-berhenti-tidak-bersyukur',
    title: 'Mitos: Ingin Berhenti Berarti Tidak Bersyukur',
    excerpt: 'Kamu bisa berterima kasih atas gajimu dan tetap berat menjalani pekerjaannya. Mengapa rasa bersalah tidak meringankan, dan kalimat apa yang lebih menolong.',
    tags: ['Rasa bersalah', 'Dukungan'],
    lead: '“Banyak yang mau di posisimu.” Kalimat itu mungkin benar. Anehnya, setelah mendengarnya, bebanmu tidak berkurang sedikit pun dan kamu jadi malu telah bercerita.',
    sections: [
      { id: 'benar', title: 'Kenapa mitos ini terasa masuk akal', body:
        p('Kamu tahu mencari kerja itu susah. Mungkin ada saudara yang masih mengirim lamaran, atau orang tua yang bangga menyebut kantormu di acara keluarga. Dibandingkan semua itu, keluhan tentang Minggu malam terasa kecil dan manja.',
          'Rasa syukur juga nilai yang baik. Kita diajari sejak kecil untuk melihat apa yang ada sebelum mengeluhkan yang kurang. Dari sana mudah sekali menarik garis lurus: kalau aku masih ingin pergi, berarti aku kurang bersyukur.',
          'Garis lurus itulah yang keliru. Ia menganggap syukur dan lelah duduk di satu kursi, sehingga salah satunya harus berdiri.') },
      { id: 'dua', title: 'Dua hal yang bisa tinggal bersama', body:
        p('Seorang ibu bisa sangat mencintai bayinya dan tetap kelelahan bangun tiga kali semalam. Pemilik warung bisa berterima kasih warungnya ramai dan tetap pegal berdiri sejak subuh. Tidak ada yang menuduh mereka kurang cinta atau kurang syukur karena mengaku lelah.',
          'Pekerjaan kantoran pun begitu. Kamu bisa menghargai gajinya, menyukai sebagian teman setimnya, dan tetap merasa berat menjalani hari-harinya. Rasa syukur menjawab pertanyaan “apa yang baik di sini?”. Rasa berat menjawab “apa yang sedang membebani?”. Dua pertanyaan, dua jawaban, satu kepala yang sama.',
          'Coba tukar posisinya supaya lebih jelas. Kalau seseorang mengeluh sepatunya sempit, kita tidak menjawab bahwa banyak orang tidak punya sepatu. Kita bertanya bagian mana yang menekan. Sepatu itu tetap berharga, dan tetap sempit.') },
      { id: 'harga', title: 'Harga dari rasa bersalah', body:
        p('Ketika rasa bersalah ditambahkan, beban aslinya tidak pergi. Kamu sekarang memikul dua: lelahnya, dan malu karena lelah. Ada akibat lain yang lebih sunyi.') +
        ul(b('Kamu berhenti bercerita.') + ' Kalau keluhan dianggap tanda tidak bersyukur, diam menjadi pilihan paling aman.',
          b('Kamu berhenti memperbaiki.') + ' Meminta satu tugas dipindahkan terasa lancang, padahal mungkin itu yang dibutuhkan.',
          b('Kamu memaksa lebih keras.') + ' Lembur dijadikan bukti terima kasih, dan tidur yang jadi ongkosnya.') +
        p('Orang yang mengucapkan kalimat tadi biasanya bermaksud menghibur. Ia ingin kamu melihat sisi terang. Hanya saja yang sampai ke telingamu adalah “perasaanmu tidak sah”.',
          'Lama-lama kamu belajar menyaring cerita sebelum diucapkan. Yang keluar hanya versi yang aman, lengkap dengan penutup “tapi ya disyukuri saja”. Orang di sekitarmu pun menyimpulkan bahwa kamu sedang baik, dan tidak ada yang menawarkan bantuan.') },
      { id: 'ganti', title: 'Kalimat yang lebih menolong', body:
        p('Lain kali kalau temanmu berkata ingin berhenti, tahan sebentar perbandingan dan nasihatnya. Coba ganti dengan pertanyaan yang membuka.') +
        vs('Menanggapi teman yang ingin berhenti', 'Yang sering keluar', 'Yang bisa dicoba',
          ['“Banyak yang mau di posisimu.”', '“Sejak kapan rasanya begitu?”'],
          ['“Dulu aku lebih parah.”', '“Bagian mana yang paling berat?”'],
          ['“Bersyukur saja.”', '“Kedengarannya capek sekali.”'],
          ['“Ya sudah, keluar saja.”', '“Mau ditemani memikirkannya?”']) +
        p('Pertanyaan “sejak kapan” punya kelebihan. Ia mudah dijawab, tidak menilai, dan membantu temanmu melihat sendiri apakah ini pekan yang buruk atau sudah berlangsung lama.',
          'Kalimat yang sama bisa kamu arahkan ke diri sendiri. Kalau suara di kepalamu berkata “kamu ini kurang bersyukur”, tanyakan balik, “Sejak kapan rasanya berat?” Suara kedua itu lebih ingin tahu, dan rasa ingin tahu lebih berguna daripada hukuman.',
          'Kalau kamu sudah telanjur mengucapkan kalimat di kolom kiri kepada seseorang, itu masih bisa dibetulkan. Kirim pesan pendek: “Kemarin aku malah menasihati. Kalau kamu masih mau cerita, aku mau dengar.”') },
      { id: 'kebenaran', title: 'Bagian yang memang benar', body:
        p('Mitos ini menyimpan sebutir kebenaran. Kalau pekanmu sedang buruk, perhatianmu menyempit, dan hal-hal baik jadi tidak terlihat. Mengingat rekan yang selalu membantumu atau tugas yang kamu nikmati bisa membuat gambarnya lebih utuh sebelum kamu memutuskan apa pun.',
          'Bedanya terletak pada siapa yang memakainya dan untuk apa. Syukur yang kamu temukan sendiri, untuk melihat lebih jelas, terasa lapang. Syukur yang disodorkan orang lain untuk menutup pembicaraan terasa seperti pintu yang dibanting pelan.',
          'Keadaan ekonomi juga nyata. Banyak orang tidak bisa berhenti begitu saja karena ada cicilan dan keluarga. Mengakui itu tetap tidak mewajibkanmu pura-pura ringan. Justru karena belum bisa pergi, kamu perlu lebih serius mencari apa yang bisa dikurangi sambil bertahan.') },
      { id: 'coba', title: 'Satu kalimat dengan kata “dan”', body:
        p('Ada latihan kecil yang bisa kamu coba. Tulis satu kalimat yang memuat keduanya, dihubungkan dengan “dan”:') +
        quote('“Aku berterima kasih punya pekerjaan ini, dan sudah dua bulan aku berat menjalaninya.”') +
        p('Baca pelan-pelan. Perhatikan bahwa kalimatnya tidak runtuh. Tidak ada bagian yang membatalkan bagian lain.',
          'Kalau separuh kedua kalimat itu terasa benar dan sudah berlangsung lama, bawalah ke seseorang yang bisa mendengarkan tanpa membandingkan. Bisa teman, bisa keluarga, bisa psikolog atau konselor. Datang untuk bercerita tidak membuatmu kurang berterima kasih atas apa pun.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w49-05-memindahkan-senin-ke-kertas',
    title: 'Memindahkan Hari Senin dari Kepala ke Selembar Kertas',
    excerpt: 'Malam sebelum kerja, semua urusan besok berputar bersamaan di kepala. Latihan empat langkah untuk memilih satu yang nyata, lalu melipat sisanya.',
    tags: ['Kebiasaan', 'Perencanaan'],
    lead: 'Kepala bukan tempat menyimpan daftar yang baik. Ia mengulang butir yang sama sebelas kali, menukar urutannya, lalu menambahkan kejadian yang belum tentu ada.',
    sections: [
      { id: 'butuh', title: 'Yang kamu perlukan', body:
        p('Selembar kertas bekas dan pulpen. Sengaja kertas, karena HP membawa serta grup kantor, notifikasi, dan godaan membuka tiket. Siapkan sepuluh menit, lebih baik sebelum kamu naik ke kasur supaya kasurnya tetap untuk tidur.',
          'Tujuan latihan ini sempit: membuat malam ini lebih mungkin dipakai istirahat. Ia tidak dimaksudkan menyelesaikan masalah besar di kantormu.',
          'Kenapa ditulis, tidak cukup dipikirkan? Selama masih di kepala, setiap urusan terasa sama besar dan sama dekat. Begitu berjajar di kertas, kamu bisa melihat bahwa satu baris adalah tugas, baris lain hanya dugaan, dan baris lain lagi bahkan tidak terkait kantor.') },
      { id: 'langkah', title: 'Empat langkahnya', body:
        ol(b('Tulis semua yang kamu cemaskan soal besok.') + ' Tanpa urutan, tanpa disaring. Hal konyol pun masuk.',
          b('Lingkari satu yang benar-benar harus terjadi besok pagi.') + ' Satu saja. Kalau ada dua, tanyakan mana yang akibatnya paling terasa bila baru dikerjakan siang.',
          b('Tulis langkah pertamanya.') + ' Sekecil mungkin sampai bisa dilakukan sambil masih mengantuk.',
          b('Lipat kertasnya, masukkan ke tas.') + ' Gerakan ini penting. Besok kertas itu ikut berangkat, jadi kepalamu tidak perlu menjaganya semalaman.') },
      { id: 'contoh', title: 'Satu contoh sampai selesai', body:
        p('Misalkan kamu bekerja di aplikasi jadwal klinik. Setelah lima menit, kertasmu berisi tujuh baris:') +
        table(['Yang tertulis', 'Kalau dilihat lagi'],
          ['Rapat pukul sembilan', 'Pasti terjadi, tidak perlu disiapkan banyak'],
          ['Bug nomor antrean dobel', 'Butuh waktu, bisa mulai siang'],
          ['Tiket laporan bulanan sudah telat', 'Orang menunggu kabar sejak Kamis'],
          ['Pesan atasan belum dibalas', 'Belum tahu isinya, belum tentu buruk'],
          ['Takut ditanya progres di rapat', 'Terkait tiket yang telat'],
          ['Pakaian belum dilipat', 'Tidak ada hubungannya dengan kantor'],
          ['Kayaknya aku tidak cocok di sini', 'Pertanyaan besar, bukan tugas besok']) +
        p('Yang dilingkari: tiket laporan. Alasannya sederhana. Orang sedang menunggu, dan ketakutan soal rapat menempel ke sana. Kalau tiket itu punya kabar, dua baris ikut mengecil.',
          'Langkah pertamanya bukan “selesaikan laporan”. Itu terlalu besar untuk ditulis malam-malam. Yang ditulis:') +
        quote('“Jam 08.30, kirim pesan ke bagian administrasi klinik: laporannya belum selesai, penyebabnya ini, kabar berikutnya Selasa sore.”') +
        p('Sekarang Senin punya awal yang jelas. Sisa daftarnya masih ada, tetapi sudah pindah ke kertas dan tidak ikut naik ke kasur.',
          'Esok paginya, buka lipatan itu sebelum membuka grup kantor. Kerjakan langkah pertamanya, baru lihat yang lain. Urutan ini kecil tetapi terasa: harimu dimulai dari sesuatu yang kamu pilih sendiri, sebelum permintaan orang lain berdatangan.') },
      { id: 'besar', title: 'Baris yang tidak bisa dilingkari', body:
        p('Baris terakhir pada contoh tadi layak mendapat perhatian khusus. “Aku tidak cocok di sini” terlihat seperti butir biasa di antara butir lain, padahal ia tidak bisa dikerjakan pada pukul setengah sembilan pagi.',
          'Beri tanda bintang, lalu tulis kapan dan bersama siapa kamu akan membahasnya. “Rabu, makan siang, dengan senior yang kupercaya” sudah cukup. Dengan begitu pertanyaannya tidak diabaikan dan tidak pula dipaksa selesai malam ini.',
          'Kenapa tidak dijawab sekarang saja? Karena pertanyaan itu butuh bahan yang tidak tersedia pada malam hari: kepala yang segar, contoh yang seimbang, dan seseorang yang bisa menanggapi. Menundanya ke waktu yang jelas berbeda dari menghindarinya.',
          'Kalau baris yang sama muncul di kertas pekan demi pekan, simpan kertas-kertasnya. Tumpukan itu akan membantumu menjelaskan kepada orang lain bahwa ini sudah berlangsung lama.') },
      { id: 'macet', title: 'Kalau langkahnya macet', body:
        ul(b('Daftarnya tidak habis-habis.') + ' Pasang batas lima menit. Yang belum tertulis akan muncul lagi kalau memang penting.',
          b('Semua terasa mendesak.') + ' Bayangkan kamu besok hanya punya satu jam di kantor. Mana yang kamu pilih?',
          b('Menulis malah membuat cemas.') + ' Berhenti. Tidak semua orang cocok dengan cara ini. Mandi air hangat atau mengobrol bisa lebih pas untukmu.',
          b('Kamu ingin langsung mengerjakannya.') + ' Tuliskan idenya satu baris, lalu tetap lipat kertasnya. Pekerjaan yang dimulai pukul sebelas malam jarang berhenti pukul sebelas lewat sepuluh.') },
      { id: 'periksa', title: 'Sebelum lampu dimatikan', body:
        checks('Lipatan malam ini',
          'Isi kepala soal besok sudah tertulis, termasuk yang konyol.',
          'Hanya satu yang dilingkari.',
          'Langkah pertamanya bisa dilakukan dalam sepuluh menit.',
          'Pertanyaan besar sudah diberi hari dan teman bicara.',
          'Kertasnya di tas, HP jauh dari bantal.',
          'Aku sudah makan.') +
        p('Butir terakhir tidak bercanda. Banyak malam terasa lebih gelap hanya karena perut kosong.',
          'Kertas ini menolong untuk malam yang ramai. Kalau rasa beratnya tetap datang meskipun daftarnya sudah rapi, berarti yang berat tidak seluruhnya ada di daftar. Ceritakan kepada orang yang kamu percaya, atau temui tenaga profesional. Kamu boleh membawa kertasnya sebagai pembuka.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w49-06-seperti-apa-minggu-malammu',
    title: 'Seperti Apa Minggu Malammu Belakangan Ini?',
    excerpt: 'Beberapa pertanyaan pelan untuk melihat apakah malam sebelum kerja berubah dari waktu ke waktu, apa arti jawabannya, dan satu langkah kecil sesudahnya.',
    tags: ['Kesadaran diri', 'Kebiasaan'],
    lead: 'Ada orang yang menyiapkan bekal sambil bernyanyi. Ada yang menatap seragam sambil menghela napas. Banyak yang pernah menjadi keduanya, di tahun yang berbeda.',
    sections: [
      { id: 'cara', title: 'Cara memakai halaman ini', body:
        p('Tidak ada nilai di akhir dan tidak ada jawaban yang harus dibanggakan. Baca pertanyaannya satu per satu, jawab dalam hati atau di kertas, lewati yang terasa tidak nyaman. Pilih waktu siang atau pagi kalau bisa, karena malam cenderung membuat semua jawaban terdengar lebih muram.',
          'Kalau di tengah jalan ada yang terasa terlalu berat, tutup saja halamannya dan hubungi seseorang. Halaman ini tidak lebih penting daripada kamu.') },
      { id: 'ingat', title: 'Pertama, ingat satu malam yang konkret', body:
        p('Jangan mulai dari “biasanya”. Kata itu merangkum terlalu cepat. Ambil Minggu malam terakhir dan susun ulang pelan-pelan: kamu di mana, dengan siapa, makan apa, tidur jam berapa, dan kapan pertama kali kamu teringat kantor.',
          'Lalu ambil satu Minggu malam dari sekitar setahun lalu. Foto di HP, riwayat obrolan, atau kalender bisa membantu mengingat. Letakkan keduanya berdampingan.') +
        vs('Contoh perbandingan milik seseorang', 'Setahun lalu', 'Pekan lalu',
          ['Teringat kantor saat mandi pagi Senin', 'Teringat kantor sejak Minggu siang'],
          ['Menonton film sampai habis', 'Mengganti film tiga kali'],
          ['Tidur pukul sebelas', 'Tidur pukul satu'],
          ['Cerita soal kerja saat makan', 'Menjawab “biasa saja”']) +
        p('Contoh itu menunjukkan pergeseran di beberapa tempat sekaligus. Punyamu mungkin berbeda, mungkin juga tidak bergeser sama sekali.',
          'Kalau ingatanmu tentang tahun lalu kabur, tidak perlu dipaksa. Tanyakan kepada orang yang tinggal bersamamu, “Dulu hari Minggu aku biasanya ngapain, ya?” Jawaban mereka sering memuat hal yang sudah kamu lupakan, misalnya kamu dulu rajin menyiram tanaman atau menelepon adikmu.') },
      { id: 'tanya', title: 'Empat pertanyaan, dan arti jawabannya', body:
        ol(b('Kapan rasa enggan itu mulai muncul?') + ' Kalau kamu bisa menunjuk bulannya, ingat apa yang berubah saat itu: atasan baru, proyek baru, pindah rumah, orang sakit. Kalau rasanya sudah selalu ada, itu juga jawaban yang patut diceritakan.',
          b('Apa yang pertama kali terbayang?') + ' Kalau tugas tertentu, bebannya mungkin punya alamat. Kalau wajah seseorang, urusannya ada pada hubungan kerja. Kalau hanya kabut, tidur dan istirahat bisa menjadi tempat pertama untuk diperiksa.',
          b('Apa yang terjadi pada Senin siang?') + ' Bila rasanya sudah mencair, mungkin yang berat adalah perpindahannya. Bila tetap sama sampai Kamis, ada sesuatu yang menemani sepanjang pekan.',
          b('Siapa yang tahu Minggu malammu seperti ini?') + ' Jawaban “tidak ada” sering kali lebih penting daripada tiga jawaban sebelumnya.') +
        p('Jangan mencari kesimpulan yang terlalu rapi. Dua dari empat jawaban yang jujur sudah memberi bahan untuk mengobrol.',
          'Perhatikan juga reaksimu saat membaca pertanyaannya. Ada yang ingin segera dijawab, ada yang membuatmu ingin menggulir ke bawah. Yang kedua tidak harus dijawab sekarang. Cukup tandai, karena mungkin itulah yang lebih enak dibahas berdua daripada sendirian.') },
      { id: 'baik', title: 'Kalau malammu ternyata baik-baik saja', body:
        p('Syukurlah, dan jangan merasa harus menemukan masalah. Coba perhatikan apa yang membuatnya baik. Mungkin kamu punya kebiasaan makan bersama, jarak yang tegas dari grup kantor, atau atasan yang tidak mengirim pesan pada hari libur.',
          'Hal-hal itu mudah dianggap wajar sampai hilang. Tulis satu atau dua, supaya kamu tahu apa yang perlu dijaga ketika pekerjaan bertambah padat.',
          'Kamu juga bisa menjadi orang yang bertanya. Di sekelilingmu hampir pasti ada yang malamnya lebih berat, dan ia belum tentu memperlihatkannya.') },
      { id: 'langkah', title: 'Pilih satu langkah sesuai jawabanmu', body:
        table(['Yang kamu temukan', 'Langkah kecilnya'],
          ['Hanya berat sesekali', 'Tidur lebih awal satu malam, lihat bedanya'],
          ['Ada satu tugas yang selalu terbayang', 'Bahas tugas itu Senin pagi, sebelum yang lain'],
          ['Berubah sejak bulan tertentu', 'Ceritakan perubahan itu kepada orang dekat'],
          ['Belum ada yang tahu', 'Kirim satu pesan hari ini'],
          ['Terasa berat dan tidak mereda', 'Cari waktu bertemu psikolog atau konselor']) +
        p('Cukup satu baris. Orang yang sedang lelah tidak butuh lima program perbaikan diri. Kalau dua baris cocok untukmu, dahulukan yang melibatkan orang lain.',
          'Tentukan kapan langkah itu dilakukan, sampai ke harinya. “Kapan-kapan aku cerita” mudah hilang. “Selasa, pulang kerja, telepon kakak” punya peluang lebih besar untuk terjadi.') },
      { id: 'cerita', title: 'Boleh diceritakan, boleh disimpan', body:
        p('Pertanyaan ini enak dibawa ke obrolan. “Minggu malammu biasanya ngapain?” terdengar ringan, dan sering membuka cerita yang tidak keluar dari pertanyaan “kerjaan gimana?”. Kamu bisa mendahului dengan bagian milikmu, seperlunya saja.',
          'Kamu juga boleh menyimpan jawabannya untuk sekarang. Mendengar cerita orang lain dulu, tanpa menyumbang apa pun, sudah bisa mengurangi rasa sendirian. Yang perlu dihindari hanya satu: menyimpan rasa yang makin berat terlalu lama sampai kamu menganggapnya bagian dari dirimu.',
          'Simpan tanggal hari ini di dekat jawabanmu. Beberapa bulan lagi, bacalah ulang. Kamu akan punya sesuatu yang jarang dimiliki orang: catatan tentang bagaimana sebuah malam pelan-pelan berubah.') },
    ],
  },
];
