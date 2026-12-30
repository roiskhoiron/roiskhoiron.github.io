import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, iceberg, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w45-prolog-api-kecil-yang-padam-hari-selasa',
    title: 'Api Kecil yang Padam di Hari Selasa',
    excerpt: 'Tiga kata di kolom review, satu perjalanan bus, dan sebuah tanggal yang tertinggal tujuh jam. Prolog tentang memisahkan dirimu dari kode yang kamu tulis.',
    tags: ['Code review', 'Emosi'],
    lead: 'Kode yang kamu tulis akan dikritik, kadang dengan cara yang buruk, kadang oleh orang yang benar. Tulisan ini mengikuti satu hari ketika ketiganya terjadi bersamaan.',
    sections: [
      { id: 'komentar', title: 'Tiga kata sebelum teh', body:
        p('Aplikasi kebugaran yang kamu kerjakan akan punya fitur baru: angka “hari beruntun”, yaitu sudah berapa hari berturut-turut seseorang berolahraga. Di sebelah angkanya ada gambar api kecil. Gambar itu usulmu, dan kamu diam-diam bangga padanya.',
          'Kamu mengerjakannya selama enam hari, salah satunya sampai malam. Selasa sore kodenya kamu kirim. Rabu pagi, sambil menunggu air mendidih, kamu membuka laptop.') +
        chat('Satu-satunya komentar', 'Tidak ada baris kedua, sesering apa pun halamannya dimuat ulang.',
          { who: 'Rekan', text: 'Ini kurang tepat.' }) +
        p('Ketel berbunyi. Kamu mematikan kompor, kembali ke meja, dan membaca lagi. Tehnya tidak jadi dibuat.',
          'Dari sini hari itu bisa berjalan ke banyak arah. Ada enam gagasan yang menentukan arahnya, dan masing-masing punya artikel sendiri yang bisa kamu buka sesudah ini.') +
        story('Satu hari, enam gagasan', 'Kesalahan di kodenya sudah ada sejak pagi. Yang berubah sepanjang hari adalah caramu mendekatinya.',
          { at: '1. Pagi', title: 'Komentar yang pendek', text: 'Enam hari kerja dibalas tiga kata.', mood: 'down' },
          { at: '2. Di bus', title: 'Kalimat yang tumbuh', text: 'Yang terdengar makin jauh dari yang tertulis.', mood: 'down' },
          { at: '3. Siang', title: 'Lem yang kuat', text: 'Kamu mulai mengerti mengapa rasanya pribadi.' },
          { at: '4. Pukul dua', title: 'Penulis dari setahun lalu', text: 'Namamu muncul di kode yang baru saja kamu cela.', tag: 'titik balik' },
          { at: '5. Pukul tiga', title: 'Draf yang tidak terkirim', text: 'Baris empat puluh menjelaskan semuanya.', mood: 'up' },
          { at: '6. Sesudahnya', title: 'Satu kata yang diganti', text: '“Kodeku” menjadi “kode ini”.', mood: 'up' }) },
      { id: 'pendek', title: 'Yang bisa kamu ketahui dari tiga kata', body:
        p('Komentar tiga kata bisa ditulis oleh orang yang marah. Bisa juga oleh orang yang sedang mengantre kopi dan memegang ponsel dengan satu tangan. Dari hurufnya saja kamu tidak bisa membedakan keduanya.',
          'Yang bisa kamu ketahui cuma satu: ada sesuatu di bagian itu yang menurut rekanmu perlu dilihat lagi. Keterangan itu kecil, tetapi sudah cukup untuk mulai bekerja. Sisanya bisa ditanyakan dengan satu kalimat, misalnya “boleh sebutkan contoh kasus yang gagal?”',
          'Enam hari kerja juga tidak menjawabnya. Lama mengerjakan menunjukkan usaha, dan pada saat yang sama membuatmu hafal. Dugaan yang kamu buat di hari pertama sudah terasa seperti fakta di hari keenam.') },
      { id: 'bus', title: 'Kalimat itu ikut naik bus', body:
        p('Di halte pertama bunyinya masih “ini kurang tepat”. Di halte ketiga sudah menjadi “kamu kurang teliti”. Saat kamu turun, bunyinya “kamu kurang mampu”. Tidak ada orang yang menulis kalimat terakhir itu.') +
        iceberg('Yang menempel di sepanjang jalan', 'Bagian bawahnya tidak pernah dikirim oleh siapa pun.', '“Ini kurang tepat.”',
          'Bug yang kamu buat bulan lalu', 'Dugaan bahwa ia tidak suka fiturnya', 'Rasa takut dianggap tidak pantas', 'Bayangan tim yang sudah lama membicarakanmu') +
        p('Di kantor, rekan itu menyapamu seperti biasa dan bertanya apakah mesin kopinya sudah diperbaiki. Orang dalam ceritamu dan orang di depan mesin kopi tidak cocok. Ketidakcocokan seperti ini layak diperhatikan, sebab biasanya ceritanya yang perlu direvisi.',
          'Obatnya sederhana dan sedikit membosankan: salin kalimat aslinya, tulis di bawahnya apa yang kamu dengar, lalu coret semua yang tidak ada di baris pertama.') },
      { id: 'lem', title: 'Mengapa rasanya sedekat itu', body:
        p('Menjelang makan siang, teman dari tim desain tertawa mendengar ceritamu. Ia pernah pulang dengan perasaan hancur karena warna sebuah tombol disebut terlalu gelap.',
          'Hasil kerja seperti kode dan desain memang berisi keputusan: nama yang kamu pilih, urutan yang kamu susun, kasus yang kamu anggap tidak mungkin. Ketika salah satunya dikritik, rasanya cara berpikirmu yang ditolak. Waktu yang kamu berikan membuat lemnya makin kuat.',
          'Ada dua masalah yang menempel jadi satu di sini. Rekanmu menulis terlalu sedikit. Kamu mendengar terlalu banyak. Hanya yang kedua yang bisa kamu perbaiki sendiri siang itu.') +
        p('Kamu tidak perlu memaksa dirimu berhenti merasa. Orang boleh tersinggung dan tetap bekerja dengan baik. Yang dibutuhkan hanyalah sedikit celah antara rasa dan tindakan berikutnya.') },
      { id: 'blame', title: 'Orang asing yang memakai namamu', body:
        p(`Untuk menenangkan diri, kamu mengerjakan tugas lain. Di layar riwayat berat badan ada fungsi yang membuatmu mengernyit: variabel bernama ${c('data2')}, tiga pemeriksaan bertumpuk, dan komentar “sementara” tanpa tanggal. Siapa yang menulis begini?`,
          `Kamu menjalankan ${c('git blame')}. Yang muncul namamu, setahun lalu.`) +
        p('Kamu tertawa. Lalu kamu menyadari sesuatu yang aneh. Kamu baru saja mengkritik kode itu dengan keras, dan tidak ada yang sakit. Kamu melihat kesalahannya dengan jelas, tahu cara membetulkannya, dan tidak sekali pun menyimpulkan bahwa penulisnya tidak mampu. Penulisnya waktu itu masih belajar.') +
        vs('Kritik yang sama, jarak yang berbeda', 'Kode minggu lalu', 'Kode setahun lalu',
          ['Kesalahan terasa seperti vonis', 'Kesalahan terasa seperti catatan lama'],
          ['Kamu mencari alasan', 'Kamu mencari obeng'],
          ['Penulisnya dirimu', 'Penulisnya seseorang yang sedang belajar']) +
        p('Kode mencatat apa yang kamu tahu pada hari ia ditulis. Itu berlaku untuk kode setahun lalu, dan berlaku juga untuk kode minggu lalu. Dengan pikiran itu kamu membuka lagi fungsi hari beruntun, dan membacanya seperti milik orang lain.') },
      { id: 'baris', title: 'Baris empat puluh', body:
        p('Di sana tanggalnya diambil dalam UTC, sedangkan penggunamu tinggal di Indonesia. Kamu mulai menghitung.') +
        table(['Olahraga (WIB)', 'Di UTC', 'Dihitung sebagai'],
          ['Senin 19.00', 'Senin 12.00', 'Senin'],
          ['Selasa 05.30', 'Senin 22.30', 'Senin lagi'],
          ['Rabu 19.00', 'Rabu 12.00', 'Rabu, Selasanya kosong']) +
        p('Orang yang rajin berolahraga tiga hari berturut-turut akan melihat api kecilnya padam. Rekanmu benar.',
          'Lalu kamu teringat draf yang kamu ketik di halte: “Sudah kuuji berkali-kali dan jalan.” Kamu bersyukur busnya datang sebelum kamu menekan Kirim. Kamu memang sudah menguji, selalu pada jam kerja, ketika tanggal di UTC dan di Jakarta kebetulan sama.') +
        quote('“Maksudnya soal tanggal UTC di baris 40? Kalau iya, kuubah ke zona waktu pengguna. Lain kali tolong sebut kasusnya ya, tadi aku sempat menebak-nebak.”') +
        p('Balasannya datang sepuluh menit kemudian. Ia menulis komentar itu dari ponsel, sambil turun dari kereta, dan meminta maaf.',
          'Menunggu menyelamatkanmu hari itu, dan menunggu juga memakan setengah hari kerja. Jadi aturan yang kamu bawa pulang lebih pendek: tulis draf, kerjakan hal lain setengah jam, periksa barisnya, lalu kirim. Kalau masih bingung, kirim pertanyaan.') },
      { id: 'kata', title: 'Satu kata yang diganti', body:
        p('Sejak itu, di kolom review kamu berhenti menulis “kodeku salah menghitung tanggal” dan mulai menulis “kode ini salah menghitung tanggal”. Saat giliranmu memeriksa, “kodemu gagal” berubah menjadi “kode ini gagal kalau datanya kosong”. Dua orang yang tadinya berhadapan sekarang memandangi layar yang sama.') +
        fig('Tiga tempat untuk tiga kata', 'Memisahkan diri dari kode tidak sama dengan melepas tugas.',
          row(node('Kekurangan', '“Kode ini”'), node('Tanggung jawab', '“Aku lupa”', true), node('Pujian', '“Caramu rapi”'))) +
        p('Kotak tengah itu pagarnya. Kalau kamu lupa menjalankan sesuatu dan aplikasinya mati, kata “aku” harus muncul, disertai kapan kamu akan membereskannya. Jarak yang sehat membuatmu berani mendekati masalah. Jarak yang dipakai untuk mengelak hanya membuat orang lain berhenti percaya.') },
      { id: 'peta', title: 'Mulai dari mana', body:
        p('Keenam gagasan ini tidak harus dibaca berurutan. Pilih yang paling mirip dengan harimu sekarang.') +
        table(['Kalau kamu sedang...', 'Baca gagasan'],
          ['Menatap komentar yang tidak jelas maksudnya', '1. Komentar yang pendek'],
          ['Yakin seseorang menganggapmu tidak mampu', '2. Kalimat yang tumbuh'],
          ['Heran kenapa kritik kecil terasa besar', '3. Lem yang kuat'],
          ['Malu melihat hasil kerjamu yang dulu', '4. Penulis dari setahun lalu'],
          ['Memegang balasan yang belum terkirim', '5. Draf yang tidak terkirim'],
          ['Akan mengomentari kode orang lain', '6. Satu kata yang diganti']) +
        p('Fiturnya akhirnya rilis. Api kecil menyala di ponselmu, angkanya satu. Setahun lagi kamu mungkin membuka kodenya dan mengernyit.',
          'Kalau itu terjadi, tersenyumlah kepada penulisnya. Ia sudah berusaha dengan apa yang ia tahu, dan ia meninggalkan pekerjaan yang cukup jelas untuk kamu perbaiki.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w45-38-satu-halaman-saat-kodemu-dikritik',
    title: 'Satu Halaman untuk Dibuka Saat Kodemu Dikritik',
    excerpt: 'Ringkasan enam gagasan tentang menerima kritik kode: yang perlu diingat, kalimat siap kirim, daftar periksa, dan tanda bahwa jaraknya sudah pas.',
    tags: ['Ringkasan', 'Code review'],
    lead: 'Halaman ini dibuat untuk dibaca dengan telinga masih panas. Kalimatnya pendek, dan kamu boleh langsung melompat ke daftar periksa.',
    sections: [
      { id: 'sekarang', title: 'Kalau komentarnya baru saja datang', body:
        p('Tahan satu hal saja: tombol Kirim. Yang lain boleh berjalan. Kamu boleh kesal, boleh menulis balasan yang tajam di catatan, dan boleh berdiri mengambil minum.') +
        ol('Salin kalimat komentarnya persis seperti yang tertulis.', 'Tulis di bawahnya apa yang kamu dengar, lalu coret tambahan yang kamu buat sendiri.', 'Buka baris yang dimaksud dan cari satu keadaan yang membuat komentar itu benar.', 'Dalam setengah jam, kirim jawaban atau satu pertanyaan.') +
        p('Langkah ketiga yang paling sering mengubah segalanya. Selama barisnya belum dibuka, yang sedang kamu hadapi adalah bayanganmu tentang komentarnya.',
          'Kalau komentarnya datang malam hari, kamu boleh membiarkannya sampai pagi. Kabari saja dengan satu baris bahwa kamu sudah membacanya, supaya orang di seberang tidak ikut menebak-nebak.') },
      { id: 'enam', title: 'Enam gagasan, enam pegangan', body:
        table(['Gagasan', 'Yang diingat', 'Kalimat siap pakai'],
          ['Komentar pendek', 'Panjangnya tidak memberi tahu maksudnya.', '“Boleh sebutkan contoh kasus yang gagal?”'],
          ['Tertulis dan terdengar', 'Selisihnya buatanmu sendiri.', '“Yang tertulis sebenarnya apa?”'],
          ['Terasa pribadi', 'Kode berisi keputusan, jadi wajar dekat.', '“Satu keputusan keliru, aku tetap orang yang sama.”'],
          ['Kode setahun lalu', 'Kode mencatat pengetahuan hari itu.', '“Kalau ini tulisan orang lain, apa yang kulihat?”'],
          ['Jeda setengah jam', 'Tulis cepat, periksa, baru kirim.', '“Kubaca dulu, setengah jam lagi kujawab.”'],
          ['Kode ini', 'Kekurangan milik benda, tugas milik orang.', '“Kode ini salah hitung. Kuperbaiki siang ini.”']) +
        p('Baris kedua sampai keempat diucapkan untuk dirimu sendiri. Baris pertama, kelima, dan keenam diucapkan kepada orang lain. Keduanya perlu, dan urutannya sering seperti itu: rapikan yang di dalam sebentar, lalu bicara.') },
      { id: 'periksa', title: 'Daftar periksa sebelum membalas', body:
        checks('Balasan untuk sebuah kritik',
          'Aku sudah membuka baris yang dibicarakan.',
          'Aku sudah mencoba satu kasus di luar kebiasaanku, misalnya data kosong atau jam pagi.',
          'Tidak ada kalimat tentang lamanya aku bekerja.',
          'Kekurangan kusebut sebagai “kode ini”, dan kesalahanku sebagai “aku”.',
          'Penerimanya tahu apa langkah berikutnya, dan siapa yang melakukannya.') +
        checks('Kalau giliranmu yang memberi kritik',
          'Komentarku menyebut kapan masalahnya terjadi.',
          'Kalimatku tetap jelas kalau dibaca tanpa mendengar suaraku.',
          'Aku tidak membalas komentar lama lewat komentar ini.',
          'Ada satu hal baik yang kusebut bersama orangnya, kalau memang ada.') },
      { id: 'dua', title: 'Dua arah yang sama-sama meleset', body:
        p('Memisahkan diri dari kode adalah soal ukuran. Terlalu dekat menyakitkan, terlalu jauh merugikan orang lain.') +
        vs('Mencari jarak yang pas', 'Terlalu dekat', 'Terlalu jauh',
          ['Satu komentar merusak sehari', 'Komentar penting lewat begitu saja'],
          ['Membela setiap baris', 'Tidak peduli baris mana yang salah'],
          ['“Aku memang tidak mampu”', '“Kodenya yang salah, urusan siapa ya”'],
          ['Takut mengirim', 'Mengirim tanpa mencoba']) +
        p('Tengahnya bisa dikenali dari satu tanda: ketika ada yang menunjuk kesalahan, badanmu bergerak mendekati layar. Kamu ingin melihatnya. Rasa tersengatnya mungkin masih ada, tetapi rasa ingin tahumu datang tidak lama sesudahnya.',
          'Kalau kamu condong ke kolom kiri, latih dirimu mengirim hasil lebih awal, sebelum terlalu sayang. Kalau kamu condong ke kolom kanan, biasakan menutup setiap pengakuan dengan nama dan waktu: siapa yang memperbaiki, dan kapan.') },
      { id: 'ukur', title: 'Periksa dirimu sebulan lagi', body:
        p('Jawab sekarang, simpan, lalu jawab lagi bulan depan tanpa melihat jawaban lama.') +
        ul('Komentar terakhir yang membuatku kesal: berapa lama sampai aku membuka barisnya?',
          'Berapa kali aku bertanya ketika tidak mengerti, dan berapa kali aku menebak?',
          'Apakah aku pernah mengirim hasil setengah jadi untuk dilihat lebih awal?',
          'Kata apa yang kupakai terakhir kali menyebut kekurangan di kode orang lain?') +
        p('Jangan berharap rasa kesalnya hilang. Yang biasanya memendek adalah waktu antara kesal dan memeriksa. Dari seharian menjadi sejam, lalu menjadi beberapa menit. Itu kemajuan yang cukup besar, walaupun tidak ada yang melihatnya selain kamu.') },
      { id: 'batas', title: 'Kalau masalahnya memang orangnya', body:
        p('Semua ini mengandaikan rekan yang berniat baik dan sedang terburu-buru. Kebanyakan begitu. Kalau komentarnya berulang kali merendahkan, menyerang pribadimu, atau hanya ditujukan kepadamu, jangan memperbaiki pendengaranmu terus-menerus. Simpan contohnya, sebutkan perilakunya dengan jelas, dan ajak bicara atasan atau orang yang kamu percaya.') },
      { id: 'langkah', title: 'Satu langkah untuk hari ini', body:
        p('Cari satu komentar lama yang masih mengganjal, yang waktu itu kamu iyakan tanpa pernah benar-benar mengerti. Buka barisnya. Kalau sekarang kamu paham maksudnya, kamu baru saja mendapat jawaban yang tertunda. Kalau belum, kirim satu pertanyaan kepada penulisnya:') +
        quote('“Aku lagi buka lagi bagian [nama fungsi]. Dulu kamu bilang [kutipan]. Kasus yang kamu maksud apa ya?”') +
        p('Mungkin ia harus berpikir lama untuk mengingatnya. Komentar yang kamu bawa berbulan-bulan itu barangkali sudah ia lupakan sebelum makan siang.') },
    ],
  },
];
