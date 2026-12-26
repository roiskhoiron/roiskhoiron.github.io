import { p, ul, ol, b, table, fig, node, arr, row, story, vs, checks, chat } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w11-prolog-dipakai-dengan-cara-lain',
    title: 'Pengguna Memakainya dengan Cara Lain',
    excerpt: 'Kalender buatanmu kosong, sementara kolom catatan di sebelahnya penuh sesak. Prolog tentang membaca cara pakai yang aneh sebagai petunjuk untuk rancangan berikutnya.',
    tags: ['UX', 'Desain produk'],
    lead: 'Aplikasimu dibuka setiap hari, dan itu kabar baik. Lalu suatu siang kamu melihat bagian mana yang sebenarnya dipakai.',
    sections: [
      { id: 'kolom', title: 'Kolom yang terlalu penuh', body:
        p('Bayangkan kamu merawat aplikasi jadwal untuk guru les. Bagian utamanya sebuah kalender: warna untuk tiap murid, pengingat, tampilan mingguan. Sebulan penuh kamu mengerjakannya. Di halaman murid ada pula kolom Catatan, dibuat dalam lima menit untuk menulis hal seperti “alergi kacang”.',
          'Siang ini seorang guru mengirim tangkapan layar.') +
        chat('Permintaan yang terdengar sepele', 'Kolomnya memang sempit. Isinya yang menarik.',
          { who: 'Guru les', text: 'Mas, kolomnya bisa dipanjangin?' },
          { who: 'Isi kolomnya', text: 'Sen 4 Rafi. Rab 4 Rafi ganti Kam 5. Sab libur. Nadin blm bayar 2x.' },
          { who: 'Kamu', text: 'Bisa, Bu. Sebentar ya.', me: true }) +
        p('Lalu kamu membuka kalendernya. Kosong. Hanya ada satu jadwal berjudul “coba”, dari hari pertama ia mendaftar.',
          'Memanjangkan kolom itu mungkin pekerjaan sepuluh menit. Kalau kamu melakukannya dan berhenti di situ, permintaannya terpenuhi dan ceritanya hilang. Orang ini memakai aplikasimu setiap hari untuk mengatur jadwal, tepat seperti harapanmu, hanya saja di tempat yang tidak kamu siapkan.',
          'Tulisan ini mengikuti kotak yang sesak itu dari tangkapan layar sampai rancangan baru. Ada enam gagasan di sepanjang jalan, dan masing-masing dibahas lebih dalam di artikel lanjutannya.') +
        story('Peta perjalanan', 'Enam gagasan dari satu kolom catatan.',
          { at: 'Gagasan 1', title: 'Baca isi kolomnya', text: 'Permintaan kecil sering menutupi kebutuhan yang belum dilayani.' },
          { at: 'Gagasan 2', title: 'Curigai “mereka belum paham”', text: 'Dugaan itu nyaman karena tidak menyuruhmu berubah.', mood: 'down' },
          { at: 'Gagasan 3', title: 'Kenali kebiasaan lamanya', text: 'Sainganmu mungkin sebuah buku tulis.' },
          { at: 'Gagasan 4', title: 'Duduk di sampingnya', text: 'Keadaan tangan dan waktu tidak muncul di laporan.', tag: 'titik balik' },
          { at: 'Gagasan 5', title: 'Ikuti jalannya', text: 'Bawa manfaat ke tempat orang sudah berada.', mood: 'up' },
          { at: 'Gagasan 6', title: 'Tanyakan tujuannya', text: '“Waktu itu sedang mencoba apa?”', mood: 'up' })
      },
      { id: 'paham', title: 'Dugaan yang enak dipegang', body:
        p('Penjelasan pertama yang muncul biasanya begini: kalendernya kurang diperkenalkan. Kalau masalahnya pengetahuan, obatnya penjelasan, dan penjelasan bisa dibuat tanpa menyentuh kalendernya sama sekali.',
          'Maka kamu membuat tutorial. Delapan layar dengan panah, kotak sorot, dan tombol Lanjut. Beberapa hari kemudian kamu bertanya kepada seorang guru apakah ia sudah melihatnya. “Yang ada panahnya? Sudah. Saya pencet terus sampai hilang.”',
          'Tutorial itu muncul tepat ketika orang membuka aplikasi untuk mengerjakan sesuatu, jadi ia berdiri di antara mereka dan tujuannya. Muncul godaan untuk menghapus tombol Lewati. Di titik itu, ada baiknya berhenti dan menghitung: selama tiga hari membuat panah, berapa pertanyaan yang sudah kamu ajukan kepada guru yang mengirim tangkapan layar tadi?') +
        p('Dugaan itu berbahaya justru karena sopan. Tidak ada yang disalahkan dengan terang-terangan, dan rancanganmu tetap benar. Bandingkan dengan pertanyaan “kenapa mereka memilih menulis di situ?”, yang jawabannya mungkin memaksamu membongkar pekerjaan sebulan.') },
      { id: 'buku', title: 'Sebelas tahun lawan sepuluh detik', body:
        p('Kamu akhirnya bertanya, dan ia mengirim foto sebuah buku tulis. Satu murid satu halaman. Jadwal ditulis dari atas ke bawah, perubahan ditandai kata “ganti”, tunggakan ditulis di baris yang sama karena keduanya dibicarakan dengan orang tua yang sama. Buku semacam itu sudah menemaninya sebelas tahun.',
          'Bentuknya sama persis dengan isi kolom catatanmu. Ketika pindah ke aplikasi, ia mencari sesuatu yang mirip bukunya. Kalender tidak mirip. Kotak kosong di halaman murid mirip sekali.') +
        vs('Yang ditimbang orang saat diminta pindah', 'Kamu melihat', 'Ia merasakan',
          ['Pengingat otomatis', 'Harus menyalin semua jadwal'],
          ['Tampilan mingguan', 'Tombol baru di depan murid'],
          ['Warna tiap murid', 'Takut salah di depan orang tua']) +
        p('Keuntungan di sebelah kiri terasa nanti. Ongkos di sebelah kanan dibayar hari ini. Dengan timbangan seperti itu, tetap memakai cara lama adalah pilihan yang masuk akal.') },
      { id: 'kursi', title: 'Setengah jam di kursi pojok', body:
        p('Pengetahuan tentang buku itu sudah banyak menolong. Masih ada satu hal yang belum terjawab: kenapa pengingat sebesar itu manfaatnya tetap tidak cukup menarik? Untuk itu kamu datang ke rumahnya dan duduk di pojok ruangan, dengan janji tidak membantu.',
          'Di tengah pelajaran, telepon berbunyi. Seorang ibu minta jadwal Rabu dipindah. Guru itu menjepit HP di bahu, mengetik “Rab 4 Rafi ganti Kam 5”, dan kembali ke soal pecahan. Sekitar lima belas detik. Setelah les selesai, ia mencoba hal yang sama lewat kalender: mencari, menghapus, meyakinkan, menambah, memilih murid, pelajaran, jam, dan warna. Hampir dua menit.',
          'Kamu merancang kalender untuk orang yang duduk tenang dengan dua tangan bebas. Ia membutuhkannya sambil berdiri, dengan seseorang menunggu di telepon. Tidak ada formulir survei yang akan memberitahumu hal ini, sebab baginya menjepit HP di bahu adalah hal biasa yang tidak layak ditulis.') +
        p('Sejak sore itu, tolok ukurmu berubah. Rancangan yang baik adalah yang selesai sebelum ibu di ujung telepon bertanya, “Halo, Bu, masih di sana?”') },
      { id: 'jalan', title: 'Batu di atas jalan setapak', body:
        p('Sekarang pilihannya berubah. Kamu berhenti memikirkan cara memindahkan orang ke kalender, dan mulai memikirkan cara membawa kalender ke kotak catatan. Orang tetap mengetik seperti biasa. Di bawahnya muncul satu tawaran kecil.') +
        fig('Tetap mengetik di tempat yang sama', 'Kalau tawarannya diabaikan, tulisannya tetap tersimpan sebagai catatan.',
          row(node('Diketik', 'Rab 4 Rafi ganti Kam 5'), arr(), node('Ditawarkan', 'Pindahkan Rafi ke Kamis pukul 17.00?', true), arr('satu ketukan'), node('Kalender terisi', 'Pengingat ikut menyala'))) +
        p('Kedengarannya mulus, dan pengerjaannya tidak. Angka 4 bisa berarti pagi atau sore. Ada dua Rafi. Ada yang menulis “Jmt”, ada yang “Jum”. Pekerjaan yang diperkirakan dua hari bisa menjadi tiga minggu, dan sebagian tulisan tetap gagal dibaca. Karena itu aplikasi menawarkan, menunggu persetujuan, dan selalu menyimpan tulisan aslinya.',
          'Ada juga yang harus mengalah. Pilihan warna, bagian yang paling kamu banggakan, pindah ke pengaturan. Seorang guru yang menyukainya akan mengeluh, dan keluhannya masuk akal. Kamu menjawab dengan jujur bahwa warnanya masih ada, sekarang dua ketukan lebih jauh, dan menjelaskan siapa yang tertolong oleh perubahan itu.') +
        p('Bagi guru itu, hampir tidak ada yang berubah. Ia masih mengetik singkatan yang sama di tempat yang sama. Bedanya, kini ia diingatkan sebelum murid datang, dan tahu lebih awal ketika dua jadwal bertabrakan.') },
      { id: 'tanya', title: 'Pertanyaan yang tersisa untuk dibawa', body:
        p('Kalau seluruh perjalanan ini diperas menjadi satu kebiasaan, bentuknya sebuah kalimat: ' + b('“Waktu itu sedang mencoba apa?”') + ' Pakai kalimat itu sebelum “caranya begini”. Orang akan bercerita tentang telepon yang masuk, murid yang menunggu, buku yang tertinggal di rumah. Dari cerita semacam itulah kelihatan apa yang perlu diperbaiki.',
          'Memahami alasannya tidak berarti menuruti semuanya. Ada tiga keadaan yang butuh jawaban lain:') +
        ul('Cara yang hanya dilakukan satu orang cukup dicatat dulu.',
          'Jalan pintas yang berbahaya, seperti satu kata sandi untuk beramai-ramai, perlu pengganti yang aman dan sama cepatnya.',
          'Hal yang benar-benar baru dan jarang dipakai kadang memang cukup dijelaskan dengan singkat.') +
        table(['Kalau kamu sering...', 'Mulai dari gagasan'],
          ['Menerima permintaan kecil yang terasa janggal', '1. Isi kolom'],
          ['Membuat panduan yang tidak dibaca', '2. “Mereka belum paham”'],
          ['Heran orang masih memakai buku tulis', '3. Kebiasaan lama'],
          ['Menebak keadaan pengguna dari meja kerja', '4. Duduk di sampingnya'],
          ['Punya fitur bagus yang sepi', '5. Mengikuti jalan'],
          ['Menjawab pertanyaan yang sama berulang kali', '6. Bertanya tujuan']) },
      { id: 'mulai', title: 'Kotak mana di aplikasimu?', body:
        p('Hampir setiap aplikasi punya satu kolom yang isinya tidak sesuai dengan namanya. Biasanya bernama catatan, keterangan, atau lain-lain. Ia dibuat dalam lima menit, tidak pernah dibanggakan saat demo, dan diam-diam memikul pekerjaan yang tidak kebagian tempat.',
          'Temukan kolom itu, lalu temui satu orang yang mengisinya. Mintalah izin sebelum melihat, karena catatan orang bisa berisi hal pribadi. Kamu mungkin datang untuk memanjangkan sebuah kotak, dan pulang membawa rancangan yang sudah digambar orang lain untukmu, sedikit demi sedikit, setiap kali teleponnya berbunyi.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w11-38-satu-halaman-cara-pakai-aneh',
    title: 'Satu Halaman untuk Saat Fiturmu Dipakai Aneh',
    excerpt: 'Ringkasan enam gagasan tentang cara pakai yang tak terduga, lengkap dengan kalimat siap pakai, daftar periksa, dan cara memutuskan mana yang diikuti.',
    tags: ['Ringkasan', 'UX'],
    lead: 'Buka halaman ini ketika kamu menemukan data yang ganjil, fitur yang sepi, atau pengguna yang mengakali buatanmu. Bacanya beberapa menit, dan sebaiknya sebelum kamu mulai membuat tutorial.',
    sections: [
      { id: 'jejak', title: 'Jejak satu kotak catatan', body:
        p('Seorang guru minta kolom catatan dipanjangkan. Isinya ternyata jadwal, sementara kalender yang dibuat sebulan kosong. Dugaan “belum paham” melahirkan tutorial yang dipencet sampai hilang. Foto buku tulis menjelaskan bentuknya, dan setengah jam duduk di sampingnya menjelaskan sebabnya: jadwal berubah saat ia sedang menelepon.',
          'Hasil akhirnya satu baris tawaran di bawah kotak yang sama. Orang tetap mengetik seperti biasa, dan kalender terisi dengan satu ketukan.',
          'Bayangkan jalan yang lain. Kolomnya dipanjangkan, tiketnya ditutup, dan tahun depan ada yang bertanya di rapat kenapa kalender tidak laku. Datanya selama itu ada di depan mata, tertulis dengan singkatan.',
          'Yang membedakan kedua jalan itu hanyalah satu jeda kecil: seseorang membaca isi kolomnya sebelum mengubah ukurannya.') },
      { id: 'enam', title: 'Enam gagasan dalam enam baris', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Isi kolom', 'Kolom bebas menampung kebutuhan tanpa tempat.', '“Boleh saya lihat contoh isinya?”'],
          ['Belum paham', 'Curigai dugaan yang tidak menyuruhmu berubah.', '“Terakhir kali butuh ini, pakai apa?”'],
          ['Kebiasaan lama', 'Ongkos pindah dibayar hari ini.', '“Boleh minta foto buku catatannya?”'],
          ['Duduk di samping', 'Hitung tangan yang bebas dan detik yang ada.', '“Saya diam saja, yang diuji aplikasinya.”'],
          ['Ikuti jalan', 'Tawarkan, tunggu setuju, simpan aslinya.', '“Pindahkan Rafi ke Kamis pukul 17.00?”'],
          ['Tanya tujuan', 'Cerita dulu, cara belakangan.', '“Waktu itu sedang mencoba apa?”']) },
      { id: 'putus', title: 'Ikuti, ganti, atau catat', body:
        p('Setelah tahu alasannya, tentukan nasib cara pakai itu dalam urutan ini:') +
        ol(b('Bisa merugikan orang?') + ' Sediakan jalan aman yang sama cepatnya, lalu tutup yang lama. Kerjakan lebih dulu walau pelakunya sedikit.',
          b('Dilakukan banyak orang dengan pola serupa?') + ' Permudah di tempat mereka sudah melakukannya.',
          b('Baru dan jarang dipakai?') + ' Satu kalimat penjelasan di layar mungkin cukup.',
          b('Hanya satu orang dan aman?') + ' Bantu orangnya, catat kejadiannya, tunggu yang kedua.') +
        p('Urutan tersebut mencegah dua kekeliruan yang berlawanan: menolak semua yang tidak sesuai rancangan, dan membangun fitur untuk setiap cerita yang mengharukan.') +
        p('Kalau dua orang di timmu memilih nasib yang berbeda untuk satu kejadian, biasanya keduanya membayangkan orang yang berbeda. Kembalilah ke ceritanya: siapa, sedang apa, dan siapa yang ikut terkena akibatnya.') },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Sebelum mengubah atau menjelaskan apa pun',
          'Aku tahu bagian mana yang dipakai, tidak hanya seberapa sering aplikasinya dibuka.',
          'Aku sudah bertanya kepada setidaknya satu orang yang memakai cara lain.',
          'Aku pernah melihat alat lama yang ia tinggalkan atau masih ia pakai.',
          'Aku tahu keadaannya: berdiri, menelepon, ditunggu, atau duduk tenang.',
          'Aku punya izin untuk melihat isi catatan orang.') +
        checks('Sebelum menyebut versi barunya berhasil',
          'Waktunya diukur ulang dengan orang dan keadaan yang sama.',
          'Tebakan aplikasi terlihat, bisa diubah, dan bisa dibatalkan.',
          'Orang yang kehilangan sesuatu sudah diberi tahu tempat barunya.',
          'Cara pakai aneh yang tidak dikerjakan tetap tercatat.') },
      { id: 'ukur', title: 'Kamu biasanya berhenti di mana?', body:
        p('Ingat fitur terakhir yang sepi atau dipakai menyimpang, lalu cari kalimat yang paling mirip.') +
        ul(b('“Aku langsung membuat panduan.”') + ' Refleks yang umum. Lain kali, hubungi satu orang sebelum menulis layar pertamanya.',
          b('“Aku bertanya, tetapi lewat formulir.”') + ' Bagus untuk menghitung. Tambahkan satu kunjungan supaya kamu tahu apa yang layak dihitung.',
          b('“Aku menuruti semua yang mereka minta.”') + ' Kepedulianmu sudah ada. Latih memisahkan kebutuhan dari cara, terutama kalau menyangkut data orang lain.',
          b('“Aku tahu alasannya, tetapi sayang melepas buatanku.”') + ' Wajar. Coba pindahkan dulu, jangan langsung dihapus, dan lihat siapa yang mencarinya.') +
        p('Tidak ada titik yang memalukan di daftar itu. Semuanya berawal dari niat menolong. Yang membedakan hanyalah seberapa cepat kamu sampai ke orangnya, dan setiap percakapan membuat jarak itu lebih pendek.') },
      { id: 'langkah', title: 'Satu langkah saja', body:
        p('Pilih satu kolom yang isinya tidak cocok dengan namanya. Hubungi satu pengisinya dan minta dua puluh menit di jam tersibuknya. Bawa kertas, tinggalkan keinginan untuk menjelaskan.',
          'Sepulangnya, tulis satu kalimat yang berisi keadaan, tujuan, dan batas waktu, misalnya “mencatat titipan sambil melayani pembeli, dalam sepuluh detik”. Tempelkan di dekat layarmu. Saat rancangan berikutnya terasa sudah bagus, baca kalimat itu keras-keras dan periksa apakah rancanganmu masih muat di dalamnya.') },
    ],
  },
];
