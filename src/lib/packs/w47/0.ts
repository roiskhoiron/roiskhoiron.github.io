import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, anatomy, cycle, stack } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w47-prolog-dari-seteru-ke-lima-baris',
    title: 'Tiga Hari Berseteru, Satu Obrolan, Lima Baris Catatan',
    excerpt: 'Prolog tentang berbeda pendapat dengan tenang: utas yang memanjang, keinginan menang, dua pilihan yang sama masuk akal, dan jalan keluar yang ternyata pendek.',
    tags: ['Kerja tim', 'Komunikasi'],
    lead: 'Dua orang yang sama-sama peduli pada pelanggan bisa saling membuat hari kerja menjadi berat. Tidak ada yang jahat di dalamnya, dan justru itu yang membuatnya sulit dihentikan.',
    sections: [
      { id: 'senin', title: 'Senin, semuanya masih baik', body:
        p('Kamu menyelesaikan sebuah fitur di aplikasi pemesanan salon dan merasa puas. Pelanggan menyentuh satu jam, dan jam itu ditahan beberapa menit untuknya selama ia mengisi formulir. Rapi, sopan, ada tesnya.',
          'Rekan yang meninjau menulis satu kalimat. Menurutnya jam tidak perlu ditahan, cukup diperiksa saat tombol Pesan ditekan. Kamu membaca, tidak setuju, dan mulai menjelaskan.',
          'Tulisan ini mengikuti apa yang terjadi sesudahnya, dari balasan pertama sampai catatan terakhir. Di sepanjang jalan ada enam gagasan. Masing-masing punya pembahasannya sendiri, dan di sini kamu bisa melihat bagaimana semuanya bersambung. Situasinya contoh, begitu juga angka-angkanya, tetapi kamu mungkin mengenali perasaannya.') +
        story('Peta perjalanan', 'Enam perhentian. Tiga pertama menurun, tiga berikutnya menanjak.',
          { at: '1', title: 'Utas memanjang', text: 'Balasan bertambah, kode tetap diam.', mood: 'down' },
          { at: '2', title: 'Ingin menang', text: 'Yang dibela bergeser dari pelanggan ke diri sendiri.', mood: 'down' },
          { at: '3', title: 'Dua yang sama benar', text: 'Setiap pilihan mencegah kejadian buruk yang berbeda.', tag: 'titik balik' },
          { at: '4', title: 'Pindah ke obrolan', text: 'Lima belas menit, tanpa laptop.', mood: 'up' },
          { at: '5', title: 'Mencatat keputusan', text: 'Termasuk apa yang dilepaskan.', mood: 'up' },
          { at: '6', title: 'Memilih perselisihan', text: 'Tahu kapan bertahan dan kapan berkata oke.', mood: 'up' }) },
      { id: 'utas', title: 'Rabu, empat puluh balasan', body:
        p('Pada hari ketiga, utas itu memuat potongan kode, tangkapan layar, dan kalimat “seperti yang sudah kujelaskan”. Rekan lain sudah lama berhenti membacanya. Fiturnya belum bergerak.',
          'Anehnya, kalian duduk berdekatan. Kamu bisa mendengar ketikannya dari kursimu. Sebuah pertanyaan pendek bisa diucapkan tanpa berdiri, dan tidak ada yang mengucapkannya.',
          'Gagasan pertama lahir dari pemandangan ini: panjang utas adalah tanda. Selama balasan membawa hal baru, tulisan masih bekerja. Begitu alasan yang sama muncul kedua kalinya, tulisan sudah selesai menjalankan tugasnya, dan kalian perlu cara lain. Tim yang menyepakati batasnya saat masih akur tidak perlu berdebat tentang kapan harus berhenti berdebat.') +
        p('Biayanya tidak hanya tiga hari. Rekan yang menyaksikan dari jauh ikut belajar bahwa berkomentar bisa berujung seperti itu. Pada review berikutnya mereka akan menulis “sip” dan menyimpan keraguannya sendiri.') },
      { id: 'menang', title: 'Rabu malam, mencari celah', body:
        p('Di tempat tidur kamu membuka utas itu lagi. Di balasan terakhirnya ada kata “pasti”, dan kata itu bisa diserang. Kamu menyusun kalimat yang tajam, menghaluskannya, membayangkan ia tidak bisa menjawab.',
          'Kemudian muncul pertanyaan yang tidak kamu undang: selama tiga hari ini, adakah satu kalimatnya yang kamu baca untuk dimengerti?') +
        iceberg('Apa yang sebenarnya sedang dibela', 'Yang tertulis di utas hanya bagian atasnya.', '“Jam harus ditahan demi pelanggan.”',
          'Tiga hari menulis yang sayang kalau sia-sia',
          'Seluruh tim ikut membaca',
          'Kode yang sudah telanjur selesai',
          'Takut terlihat keliru di depan umum') +
        p('Tidak ada yang memalukan dari isi bagian bawah itu. Semua orang memilikinya. Bahayanya datang ketika kamu mengira hanya bagian atas yang bekerja. Setelah sadar, kamu bisa menguji diri: kalau besok usulnya terbukti lebih baik, apakah kamu akan lega atau kesal?',
          'Rekanmu, di rumahnya, kemungkinan sedang melakukan hal yang sama persis.') },
      { id: 'kolom', title: 'Kamis pagi, dua kolom', body:
        p('Kamu mengambil kertas dan melakukan sesuatu yang aneh. Kamu menulis alasan rekanmu sebaik mungkin, seolah itu pendapatmu sendiri. Diam-diam kamu berharap kolomnya terlihat lemah.',
          'Ternyata kuat. Jam yang ditahan bisa membuat kursi kosong tampak penuh, dan untuk salon kecil itu berarti pelanggan yang pergi. Kolommu juga kuat: pelanggan yang sudah mengisi segalanya tidak semestinya kehilangan jam di langkah terakhir.') +
        vs('Setelah ketakutannya terlihat', 'Selama tiga hari', 'Sekarang',
          ['Tahan atau tidak?', 'Kejadian buruk mana yang lebih sering?'],
          ['Siapa yang benar?', 'Siapa yang tahu jawabannya?'],
          ['Dua kubu', 'Dua kekhawatiran tentang salon yang sama']) +
        p('Ini titik baliknya. Kalian berselisih soal cara karena masing-masing menjaga dari masalah yang berbeda. Pertanyaan di kolom kanan bisa dijawab, dan jawabannya tidak ada pada kalian berdua.') +
        p('Perhatikan bahwa kamu belum berubah pikiran. Kamu masih boleh lebih menyukai caramu sendiri. Yang berubah adalah gambaranmu tentang rekanmu: tadinya orang yang mempersulit, sekarang orang yang sedang menjaga kursi kosong di sebuah salon kecil.') },
      { id: 'warung', title: 'Kamis siang, bangku di depan warung', body:
        chat('Lima belas menit, dipadatkan', 'Percakapan contoh.',
          { who: 'Kamu', text: 'Aku sebutkan maksudmu dulu, ya. Kamu takut kursinya kelihatan penuh padahal orangnya sudah pergi.', me: true },
          { who: 'Rekan', text: 'Iya. Persis itu.' },
          { who: 'Rekan', text: 'Dan kamu takut orang kecewa di ujung, setelah capek mengisi.' },
          { who: 'Kamu', text: 'Betul. Mana yang lebih sering, ya? Kita telepon salonnya?', me: true }) +
        p('Pemilik salon menjawab dalam semenit: rebutan jam hanya terjadi hari Sabtu, sedangkan orang yang batal datang setiap hari. Selesai. Yang tidak bisa dicapai empat puluh balasan tercapai karena kalian saling membuktikan bahwa maksudnya sudah tertangkap, lalu bertanya ke orang yang tepat.',
          'Urutan itu yang membuatnya berhasil. Kalau kamu membuka dengan argumenmu sendiri, bangku warung hanya akan menjadi kolom komentar yang ada gorengannya.') },
      { id: 'catat', title: 'Kamis sore, sebelum editor dibuka', body:
        p('Kalian sepakat jam tidak ditahan. Isian pelanggan tetap disimpan kalau jamnya hilang, dan aplikasi menawarkan jam terdekat. Tanganmu sudah di atas papan ketik ketika kamu teringat utasnya. Siapa pun yang membacanya nanti akan menemukan perdebatan tanpa akhir.') +
        anatomy('Yang ditulis di bawah balasan terakhir', 'Catatan contoh, sedikit dipendekkan.',
          ['Jam diperiksa saat memesan.', 'Keputusannya.'],
          ['Pembatalan lebih sering daripada rebutan.', 'Fakta yang menentukan.'],
          ['Sebagian pelanggan hari Sabtu bisa kehilangan jam.', 'Yang sengaja dilepaskan.'],
          ['Ditinjau kalau lebih dari sepuluh kali seminggu.', 'Kapan pintunya dibuka lagi.']) +
        p('Bagian ketiga yang paling sering tidak ditulis orang, dan paling banyak menolong. Ketika suatu Sabtu ada pelanggan yang kesal, tidak ada yang perlu bertanya apakah kalian lupa. Kalian tahu, dan memilihnya dengan mata terbuka.',
          'Kamu lalu menghapus kode penahan jam buatanmu, berikut tesnya. Ada rasa sayang. Kamu menekannya juga.') },
      { id: 'pilih', title: 'Beberapa pekan kemudian', body:
        p('Kalian berselisih lagi, tentu saja. Suatu hari soal nomor telepon pelanggan yang ikut tersimpan di log, dan kamu bertahan sampai nomor itu dihapus dari sana. Esoknya soal nama sebuah fungsi, dan kamu hanya menjawab “oke”.',
          'Rekanmu heran. Kamu menjelaskan bahwa ada dua pertanyaan yang kamu pakai: ' + b('siapa yang rugi kalau ini keliru, dan seberapa sulit mengubahnya nanti') + '. Nomor yang tersebar tidak bisa ditarik pulang. Nama fungsi bisa diganti sebelum makan siang.',
          'Itu gagasan keenam, dan ia menjaga lima gagasan sebelumnya tetap waras. Tanpa saringan ini, kamu akan mengajak orang ke warung untuk setiap nama variabel, dan tidak akan ada lagi yang mau ikut.') +
        p('Rekanmu mengangguk dan mulai memakai saringan yang sama. Perselisihan kalian tidak berkurang banyak. Umurnya yang memendek, dan setelahnya kalian masih makan siang di meja yang sama.') },
      { id: 'mulai', title: 'Mulai dari mana', body:
        table(['Kalau hari ini kamu...', 'Baca gagasan'],
          ['Menatap utas yang tidak ada ujungnya', '1. Utas memanjang'],
          ['Menyusun balasan tajam di kepala', '2. Ingin menang'],
          ['Tidak mengerti kenapa ia begitu ngotot', '3. Dua yang sama benar'],
          ['Tahu harus bicara, bingung membukanya', '4. Pindah ke obrolan'],
          ['Sudah sepakat dan ingin cepat lanjut', '5. Mencatat keputusan'],
          ['Tidak yakin apakah ini layak diperjuangkan', '6. Memilih perselisihan']) +
        p('Ada keadaan yang tidak tertolong oleh semua ini. Kalau seseorang terus merendahkanmu, masalahnya sudah lebih dari perbedaan pendapat, dan kamu berhak meminta bantuan atasan atau pihak yang berwenang. Dan kalau timmu tersebar di zona waktu yang berjauhan, tulisan akan tetap menjadi jalan utama. Yang perlu kamu tambahkan hanyalah seseorang yang rajin merangkum.',
          'Kalau ada utas yang langsung terlintas saat membaca ini, kamu sudah tahu tempat mencobanya. Sebutkan maksud orang itu dalam satu kalimat, dan tanyakan apakah sudah betul. Butuh kurang dari semenit, dan sering kali di sanalah semuanya mulai bergerak.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w47-38-satu-halaman-saat-tidak-setuju',
    title: 'Satu Halaman untuk Dibuka Saat Kamu Tidak Setuju',
    excerpt: 'Rangkuman enam gagasan tentang berbeda pendapat dengan tenang, kalimat siap pakai untuk setiap keadaan, daftar periksa, dan satu utas untuk dicoba hari ini.',
    tags: ['Ringkasan', 'Komunikasi'],
    lead: 'Simpan halaman ini untuk momen ketika jarimu sudah di atas tombol Kirim dan dadamu sedikit panas. Bagian atasnya bisa dibaca dalam satu menit.',
    sections: [
      { id: 'menit', title: 'Yang perlu diingat dalam semenit', body:
        ol('Kalau alasan yang sama muncul dua kali, tulisannya sudah selesai bekerja. Ganti caranya.',
          'Sebutkan maksud lawan bicaramu sampai ia berkata “iya, itu”. Baru sampaikan maksudmu.',
          'Bertahan untuk yang merugikan orang atau sulit dibalik. Sisanya boleh dilepas dengan tulus.') +
        p('Kalau hanya sempat memakai satu, pakai yang kedua. Ia memperlambatmu tepat ketika kamu ingin melaju, dan sering membuka bahwa kalian sedang membantah hal yang berbeda.') +
        p('Tiga kalimat itu juga bisa dipakai untuk menjelaskan caramu kepada rekan baru. Ceritakan saat tidak ada yang sedang berselisih, supaya tidak terdengar seperti teguran.') },
      { id: 'lapis', title: 'Bagaimana keenamnya saling menopang', body:
        stack('Berbeda pendapat dengan tenang', 'Dibaca dari bawah. Lapisan bawah membuat lapisan di atasnya mungkin.',
          { name: 'Catatan', does: 'Keputusan, alasan, pengorbanan, syarat tinjau.', without: 'perselisihan yang sama kembali tahun depan' },
          { name: 'Obrolan', does: 'Maksud diluruskan, satu fakta dicari.', without: 'salah paham tumbuh jadi paragraf' },
          { name: 'Ketakutan di balik cara', does: 'Dua kejadian buruk diletakkan di meja.', without: 'kalian berdebat soal selera' },
          { name: 'Sadar ingin menang', does: 'Kamu tahu apa yang sedang kamu bela.', without: 'mendengar hanya untuk mencari celah' },
          { name: 'Memilih perselisihan', does: 'Tenaga dipakai untuk yang penting.', without: 'semua hal terasa sama gawatnya' }) +
        p('Batas panjang utas bekerja sebagai alarm yang memberi tahu kapan kamu perlu naik ke lapisan obrolan. Kalau pembicaraannya macet di satu lapisan, periksa lapisan di bawahnya. Obrolan yang tetap panas, misalnya, sering berarti salah satu dari kalian masih sibuk mempertahankan muka.') },
      { id: 'kalimat', title: 'Kalimat untuk dipinjam', body:
        table(['Keadaannya', 'Kalimatnya'],
          ['Utas mulai berputar', '“Kita obrolkan saja, ya? Lima belas menit cukup.”'],
          ['Belum paham maksudnya', '“Kejadian buruk apa yang ingin kamu cegah?”'],
          ['Ingin membuktikan sudah paham', '“Maksudmu [keadaan], supaya tidak [akibat]. Betul?”'],
          ['Alasannya lebih kuat', '“Alasanmu soal [hal] lebih kuat. Kita pakai caramu.”'],
          ['Harus bertahan', '“Aku keberatan karena [orang] bisa [akibat]. Bagaimana kalau [jalan lain]?”'],
          ['Keputusan lama ditanyakan lagi', '“Bisa. Apa yang berubah sejak kita putuskan?”']) +
        p('Ubah kata-katanya sampai terdengar seperti kamu. Kalimat pinjaman yang terlalu rapi membuat orang merasa sedang menghadapi naskah.') +
        p('Kalau ragu memilih, ambil yang kedua. Pertanyaan tentang kejadian buruk hampir tidak pernah salah tempat, dan jawabannya memberi tahu kalimat mana yang kamu perlukan sesudahnya.') },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Sebelum mengirim balasan berikutnya',
          'Balasan ini membawa hal yang belum disebut.',
          'Aku bisa menuliskan alasan terkuat dari pihaknya.',
          'Aku tahu bukti apa yang akan mengubah pikiranku.',
          'Aku mau mengucapkan kalimat ini kalau ia duduk di depanku.') +
        checks('Sebelum menganggapnya selesai',
          'Hasilnya tertulis di tempat perselisihannya terjadi.',
          'Yang dikorbankan disebut dengan jelas.',
          'Ada kejadian atau angka yang membuka lagi pembahasannya.',
          'Orang yang mengalah sudah membaca dan merasa diperlakukan adil.') },
      { id: 'putaran', title: 'Yang terjadi pada tim yang membiasakannya', body:
        cycle('Setiap perselisihan menyiapkan yang berikutnya', 'Putaran ini tumbuh pelan. Satu orang yang memulai sudah cukup untuk langkah pertama.', 'Percaya',
          ['Berani bilang', 'keraguan muncul sebelum rilis.'],
          ['Didengar', 'maksudnya disebut ulang dengan benar.'],
          ['Diputuskan', 'ada pilihan yang bisa dikerjakan.'],
          ['Tercatat', 'tidak ada yang merasa dilupakan.']) +
        p('Hasil akhirnya tidak berupa tim yang selalu setuju. Kalian mungkin malah lebih sering berbeda pendapat, karena mengatakannya tidak lagi mahal. Yang berkurang adalah lamanya, dan sisa rasa tidak enak yang terbawa pulang.') },
      { id: 'tanya', title: 'Tiga pertanyaan untuk dirimu', body:
        ul('Siapa rekan yang pendapatnya paling sering kamu baca sambil menyiapkan bantahan?',
          'Kapan terakhir kali kamu berubah pikiran, dan apakah orangnya tahu?',
          'Keputusan mana yang kamu buat bulan ini dan hanya tersimpan di kepalamu?') +
        p('Nama yang muncul di pertanyaan pertama adalah orang yang tepat untuk latihan berikut ini. Pertanyaan kedua bisa menjadi pesan pendek yang menyenangkan untuk dikirim. Yang ketiga selesai dalam empat baris.') +
        p('Kalau ketiganya sulit dijawab, tidak apa-apa. Biarkan pertanyaannya menemanimu sampai perselisihan berikutnya datang, lalu buka lagi halaman ini.') },
      { id: 'langkah', title: 'Satu utas, hari ini', body:
        p('Cari satu utas yang sudah lewat lima balasan. Kalau kamu ikut di dalamnya, kirim pesan pribadi kepada orangnya:') +
        quote('“Aku mau memastikan sudah menangkap maksudmu soal [topik]. Bisa ngobrol lima belas menit hari ini?”') +
        p('Setelah itu tulis hasilnya di utas yang sama: keputusan, alasan, yang dikorbankan, kapan ditinjau. Kalau kamu tidak ikut berselisih, tawarkan diri untuk merangkum. Peran itu jarang ada yang mengambil, dan semua orang diam-diam menunggunya.',
          'Kalau ternyata tidak ada utas sepanjang itu di timmu, tanyakan satu hal lagi: apakah kalian memang cepat selesai, atau ada yang berhenti bicara?') },
    ],
  },
];
