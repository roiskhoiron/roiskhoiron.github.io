import { p, ul, ol, b, pre, quote, table, vs, checks, story, chat, stack, dots, anatomy, quad, hub } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w48-31-menyimpan-alasan-pertama-untuk-hari-datar',
    title: 'Menyimpan Alasan Pertama untuk Hari yang Datar',
    excerpt: 'Sebuah berkas teks berisi tiga kalimat tidak akan memperbaiki bug. Ia menyimpan keterangan tentang siapa dirimu sebelum ada tenggat, dan kapan itu berguna.',
    tags: ['Semangat kerja', 'Refleksi'],
    lead: 'Di laptop kerjamu ada ribuan berkas. Hampir semuanya menjelaskan apa yang harus dibuat. Mungkin belum ada satu pun yang menjelaskan kenapa kamu pernah mau membuatnya.',
    sections: [
      { id: 'berkas', title: 'Tiga kalimat di antara dokumen proyek', body:
        p('Bayangkan sebuah berkas bernama alasan.txt. Isinya pendek dan sama sekali tidak profesional:') +
        pre('Bilik paling pojok, kursinya miring.\nKomputernya menuruti kata-kataku.\nPenjaga warnet kaget layar tahu namanya,\npadahal ia sendiri yang mengetik.') +
        p('Tidak ada target, tidak ada pelajaran hidup. Hanya satu kejadian yang ditulis apa adanya. Kamu menaruhnya di folder yang sering kamu buka, lalu lupa.',
          'Beberapa bulan kemudian, pada hari ketika semua tiket terlihat sama, kamu mencari berkas lain dan malah menemukan yang ini. Kamu membacanya sambil berdiri. Tidak ada yang berubah pada tiketnya. Tetapi untuk beberapa detik kamu ingat ada seorang anak yang rela menukar uang jajannya dengan satu jam mengetik, dan anak itu kamu.') },
      { id: 'kenapa', title: 'Kenapa perlu ditulis', body:
        p('Ingatan mengikuti suasana hati. Saat kamu lesu, yang mudah terpanggil adalah rapat yang buruk, komentar yang pedas, dan proyek yang batal. Kenangan yang menyenangkan tidak hilang, hanya letaknya di rak yang paling jauh.',
          'Tulisan tidak ikut lesu. Isinya sama pada hari baik dan hari buruk. Itulah satu-satunya keunggulannya, dan cukup besar.') +
        vs('Mengandalkan ingatan atau berkas', 'Di kepala', 'Di berkas',
          ['Muncul saat kamu sudah senang', 'Bisa dibuka saat kamu lesu'],
          ['Makin lama makin umum: “dulu seru”', 'Tetap spesifik: kursi miring, nama di layar'],
          ['Berubah mengikuti cerita terakhirmu', 'Kalimatnya masih yang dulu']) +
        p('Ada keuntungan kedua yang datang belakangan. Setelah beberapa tahun, orang cenderung menceritakan ulang hidupnya supaya masuk akal dari sudut hari ini. Kalimat lama menahan kecenderungan itu dengan lembut. Ia mengingatkan bahwa semuanya dulu lebih kebetulan, lebih lucu, dan lebih ringan daripada versi yang biasa kamu ceritakan.') },
      { id: 'isi', title: 'Apa yang ditulis', body:
        p('Alasan pertama jarang berbentuk alasan. Kalau kamu bertanya “kenapa aku mulai?”, yang keluar adalah jawaban wawancara kerja: suka memecahkan masalah, tertarik teknologi. Tidak salah, dan tidak menyalakan apa-apa.',
          'Tulis kejadiannya. Tempatnya, apa yang muncul di layar, siapa yang kamu panggil, apa yang kamu lakukan sesudahnya. Pembacanya nanti cukup pintar untuk menemukan maknanya sendiri, sebab pembacanya kamu.') +
        anatomy('Dari jawaban wawancara ke kejadian', 'Contoh. Yang kedua lebih pendek jangkauannya, dan lebih kuat.',
          ['“Aku suka logika.”', 'Benar, dan bisa diucapkan siapa saja.'],
          ['“Tabel nilai kelasku menjumlah sendiri, dan guruku minta diajari.”', 'Hanya kamu yang punya ini.']) +
        p('Awalnya juga tidak harus indah. Kalau kamu mulai karena salah pilih jurusan, atau karena butuh pekerjaan secepatnya, tulis hari pertama kamu sadar bahwa kamu bisa. Alasan yang praktis pantas disimpan sama seperti yang romantis.') },
      { id: 'kapan', title: 'Hari yang cocok, dan yang tidak', body:
        table(['Harimu', 'Berkas ini'],
          ['Datar, tidak ada yang salah', 'Berguna. Buka, baca, senyum, lanjut'],
          ['Ragu mau pindah bidang', 'Salah satu bahan, jangan dijadikan hakim'],
          ['Kesal karena satu rapat buruk', 'Tunggu reda dulu'],
          ['Lembur berpekan-pekan', 'Belum waktunya. Tidur, lalu bicarakan bebannya'],
          ['Berat hampir setiap hari, di luar kerja juga', 'Cerita ke orang tepercaya atau tenaga profesional']) +
        p('Baris keempat perlu ditegaskan. Memaksa diri mengingat masa kecil sambil kurang tidur akan membuat kenangan itu ikut terasa seperti tuntutan. Simpan ia untuk hari yang layak.') },
      { id: 'wajib', title: 'Tidak ada utang kepada diri yang dulu', body:
        p('Mungkin sekarang kamu bekerja karena gajinya, karena jamnya cocok dengan jam sekolah anak, atau karena suka rekan-rekanmu. ' + b('Alasan pertama tidak wajib menjadi alasan sekarang.') + ' Anak di bilik warnet itu tidak menagih apa pun. Ia hanya senang komputernya menurut.',
          'Kalau kamu merasa nyaman memperlakukan kode sebagai pekerjaan biasa, dan bahagiamu ada di kebun atau lapangan futsal, tidak ada yang perlu diperbaiki. Berkas itu tetap boleh ada, seperti foto lama di dompet orang yang hidupnya sudah berpindah kota.') +
        p('Berkas itu juga tidak meminta kamu bertahan di pekerjaan ini. Orang bisa berpindah menjadi guru, petani, atau penjual kopi, dan tetap tersenyum membaca tentang kursi yang miring.') },
      { id: 'mulai', title: 'Dua hal kecil pekan ini', body:
        ol('Tulis tiga kalimat tentang program pertamamu yang jalan. Tempatnya, isi layarnya, siapa yang kamu panggil. Beri waktu sepuluh menit, jangan disunting.',
          'Sisihkan satu jam untuk membuat sesuatu yang tidak berguna. Berhenti saat jamnya habis, jadi atau tidak.') +
        p('Yang pertama menyimpan nyala yang lama. Yang kedua memberi kesempatan bagi yang baru. Siapa tahu, beberapa tahun lagi, berkas itu akan bertambah tiga kalimat lagi tentang malam ini.',
          'Letakkan berkasnya di tempat yang akan kamu temukan tanpa sengaja. Kalau kamu harus mencarinya, ia akan terasa seperti obat. Kalau ia yang menemukanmu, rasanya seperti bertemu teman lama di pasar.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w48-32-rekan-menemukan-berkas-alasanmu',
    title: '“Ini Dokumentasi Apa?” Rekanmu Menunjuk alasan.txt',
    excerpt: 'Kamu berbagi layar untuk memperbaiki bug, lalu rekanmu melihat berkas pribadimu. Momen canggung ini bisa menjadi percakapan terbaik kalian pekan ini.',
    tags: ['Kerja tim', 'Semangat kerja'],
    lead: 'Layarmu sedang dibagikan. Kursor rekanmu berhenti di sebuah berkas kecil di antara folder proyek, dan kamu tahu persis berkas yang mana.',
    sections: [
      { id: 'layar', title: 'Berkas yang salah tempat', body:
        p('Kalian sudah satu jam memburu bug yang hanya muncul pada tanggal 31. Kamu membuka folder untuk mencari catatan uji coba. Di antara tangkapan layar dan berkas log, ada alasan.txt.',
          '“Ini dokumentasi apa?” tanya rekanmu.',
          'Ada tiga detik yang panjang. Kamu bisa menjawab “bukan apa-apa” dan menutup foldernya. Bug tanggal 31 masih menunggu. Atau kamu bisa membukanya.') +
        p('Bisa juga berkasnya berbeda: foto lama, daftar hal yang ingin dicoba, atau surat pendek untuk dirimu sendiri. Rasanya sama. Ada sesuatu yang tidak dimaksudkan untuk ditonton, dan sekarang ada penontonnya.') },
      { id: 'malu', title: 'Kenapa rasanya malu', body:
        p('Isinya cuma tiga kalimat tentang sebuah sore di lab komputer sekolah. Tidak ada rahasia di sana. Namun kalian berdua terbiasa saling memperlihatkan hasil, dan jarang memperlihatkan alasan. Membuka berkas itu seperti menerima tamu saat rumah belum disapu.',
          'Rasa malunya juga punya sebab yang lebih khusus. Di tempat kerja, orang yang sedang butuh pengingat bisa terlihat seperti orang yang sedang goyah. Kamu khawatir ia menyimpulkan bahwa kamu ingin berhenti.') +
        quad('Seberapa jauh kamu mau membuka?', 'Pilih sesuai kedekatan dan keadaan. Keempatnya boleh.',
          ['Rekan biasa', 'Rekan yang dipercaya'], ['Suasana santai', 'Sedang terburu-buru'],
          [['Ceritakan ringan', '“Catatan soal program pertamaku. Lucu.”'],
            ['Buka dan bacakan', 'Lalu tanya punyanya.'],
            ['Lewatkan', '“Catatan pribadi. Yuk, tanggal 31.”'],
            ['Tunda', '“Nanti kuceritakan pas makan siang.”']], 1) +
        p('Kotak kiri bawah sama terhormatnya dengan yang lain. Catatan pribadi memang pribadi, dan kamu tidak perlu membukanya demi keakraban.') +
        p('Sebagian kekhawatiran itu masuk akal, sebab kamu yang paling tahu suasana di tempatmu. Tetapi coba ingat, apa yang kamu pikirkan saat melihat rekan menyimpan foto anaknya di layar? Kemungkinan besar kamu hanya merasa ia lebih mudah didekati.') },
      { id: 'buka', title: 'Kalau kamu membukanya', body:
        chat('Dari tiga kalimat ke satu cerita', 'Percakapan contoh.',
          { who: 'Kamu', text: 'Ini soal program pertamaku. Kalkulator. Salah semua kalau angkanya negatif.', me: true },
          { who: 'Rekan', text: 'Terus kenapa disimpan?' },
          { who: 'Kamu', text: 'Soalnya waktu itu aku lari ke kantin buat manggil teman, cuma buat lihat 2 + 2.', me: true },
          { who: 'Rekan', text: 'Hahaha. Punyaku dulu di HP adikku. Nggak ada yang percaya itu buatanku.' }) +
        p('Yang dibagikan hanya sebuah kejadian, dan kejadian mengundang kejadian lain. Seandainya kamu menjawab dengan kesimpulan, misalnya “buat jaga motivasi”, percakapannya mungkin berhenti di anggukan sopan.',
          'Perhatikan juga bahwa rekanmu kini punya cerita yang tidak pernah kamu dengar selama bertahun-tahun duduk bersebelahan.') +
        p('Hal kecil seperti ini berguna juga untuk pekerjaan. Orang yang pernah saling menertawakan program pertamanya akan lebih mudah berkata “aku nggak ngerti bagian ini” ketika memburu bug berikutnya. Kalian sudah pernah melihat satu sama lain sebagai pemula.') },
      { id: 'tanda', title: 'Tanda untuk melanjutkan atau berhenti', body:
        table(['Yang kamu lihat', 'Yang sebaiknya kamu lakukan'],
          ['Ia bertanya balik atau bercerita', 'Dengarkan sampai habis, bugnya bisa menunggu lima menit'],
          ['Ia tertawa ramah', 'Lanjutkan sebentar, lalu kembali bekerja'],
          ['Ia melirik jam', 'Tutup dengan ringan: “Lanjut nanti”'],
          ['Ia mendadak diam', 'Mungkin ia sedang butuh bicara. Tanyakan setelah sesi selesai']) +
        p('Baris terakhir mudah terlewat. Pertanyaan tentang alasan pertama kadang mengenai orang yang sedang mempertanyakan alasannya sendiri. Kamu tidak perlu menjadi penasihat. Cukup katakan nanti, saat hanya berdua, “Tadi kamu diam. Lagi berat, ya?”') +
        p('Kalau ia ternyata menjawab “aku nggak punya cerita kayak gitu, aku kerja ya kerja”, terima saja. Itu juga cerita, dan sering diucapkan oleh orang yang sangat bisa diandalkan.') },
      { id: 'sepuluh', title: 'Sepuluh menit sesudahnya', body:
        story('Kembali ke tanggal 31', 'Contoh urutan yang tidak merusak pekerjaan maupun ceritanya.',
          { at: 'Menit 0', title: 'Tertawa', text: 'Biarkan ceritanya selesai tanpa pelajaran.' },
          { at: 'Menit 4', title: 'Kembali ke bug', text: '“Oke, jadi bulan yang tidak punya tanggal 31.”' },
          { at: 'Menit 8', title: 'Bug terlihat', text: 'Atau belum. Suasananya tetap lebih enak untuk mencari.', mood: 'up' },
          { at: 'Menit 10', title: 'Satu ajakan kecil', text: '“Tulis juga punyamu. HP adikmu itu harus tercatat.”', tag: 'opsional' }) +
        p('Jangan memotret berkasnya untuk dikirim ke grup, dan jangan menceritakan versi rekanmu kepada orang lain tanpa bertanya. Cerita seperti ini diberikan kepada satu orang.') },
      { id: 'balik', title: 'Kalau kamu yang melihat berkas orang lain', body:
        p('Suatu hari posisinya bisa terbalik. Kamu melihat berkas berjudul aneh di layar rekanmu. Pertanyaan “ini apa?” tidak masalah, asalkan jawabannya yang pendek diterima tanpa didesak.',
          'Kalau ia membukanya, tahan keinginan untuk menilai atau menyemangati. Ia tidak sedang meminta nasihat karier. “Terus, temanmu jadi datang lihat 2 + 2 itu?” adalah pertanyaan yang jauh lebih baik.',
          'Dan kalau kamu punya berkas serupa yang benar-benar tidak ingin dilihat siapa pun, pindahkan sebelum berbagi layar. Letaknya di tempat pribadi tidak mengurangi gunanya. Yang penting kamu sendiri masih bisa menemukannya.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w48-33-alasan-tumbuh-bersama-hidupmu',
    title: 'Alasan Bekerja Ikut Tumbuh Bersama Hidupmu',
    excerpt: 'Dulu ingin membuat gim, sekarang ingin gaji yang datang tepat waktu. Kenapa alasan yang berganti tidak mengkhianati siapa pun, dan kapan perlu diperiksa.',
    tags: ['Karier', 'Semangat kerja'],
    lead: 'Orang menikah karena jatuh cinta, dan dua puluh tahun kemudian tetap bersama karena seribu hal lain yang lebih sulit dijelaskan di undangan.',
    sections: [
      { id: 'prinsip', title: 'Alasan memulai dan alasan bertahan', body:
        p('Alasan memulai menjawab pertanyaan “kenapa mencoba?”. Alasan bertahan menjawab “kenapa masih di sini?”. Kita sering memperlakukan keduanya sebagai satu hal, lalu cemas ketika jawabannya berbeda.',
          'Keduanya memang punya tugas yang berbeda. Alasan memulai perlu cukup terang untuk membuatmu melangkah ke tempat asing. Alasan bertahan perlu cukup kokoh untuk hari hujan. Penasaran bagus untuk yang pertama. Untuk yang kedua, sering kali yang bekerja adalah hal-hal yang terdengar biasa: penghasilan, keahlian, teman, jam yang cocok.',
          'Jadi pergantian itu wajar. ' + b('Yang perlu diperhatikan adalah apakah alasan sekarang benar-benar milikmu') + ', dan apakah ia masih sanggup menahan beban yang kamu letakkan di atasnya.') },
      { id: 'lapis', title: 'Bertambah, tidak selalu berganti', body:
        p('Alasan lama jarang benar-benar lenyap. Ia tertimbun oleh yang lebih baru, seperti lapisan cat di pintu rumah tua.') +
        stack('Contoh alasan seseorang setelah sepuluh tahun', 'Lapisan atas paling sering terpakai. Lapisan bawah masih ada di sana.',
          { name: 'Penghasilan', does: 'Menghidupi keluarga dan orang tua.', without: 'pilihan lain harus segera dicari' },
          { name: 'Keahlian', does: 'Diandalkan untuk masalah yang sulit.', without: 'hari-hari terasa bisa digantikan siapa saja' },
          { name: 'Rekan', does: 'Orang yang membuat Senin tertahankan.', without: 'pekerjaan yang sama terasa dua kali lebih panjang' },
          { name: 'Penasaran', does: 'Ingin tahu apa yang terjadi kalau baris ini diubah.', without: 'semuanya mungkin tidak pernah dimulai' }) +
        p('Gambar ini berguna saat salah satu lapisan retak. Kalau rekan kesayanganmu pindah dan tiba-tiba pekerjaan terasa kosong, kamu tahu lapisan mana yang hilang. Kodenya mungkin tidak berubah sama sekali.') +
        p('Coba gambar lapisanmu sendiri. Kalau hanya ada satu lapis, seluruh berat bertumpu di sana, dan satu kabar buruk bisa merobohkannya. Menambah satu lapis kecil, misalnya seorang rekan yang enak diajak bertukar pikiran, sering lebih mudah daripada mencari alasan besar yang baru.') },
      { id: 'bersalah', title: 'Rasa bersalah yang salah alamat', body:
        p('Banyak orang di pekerjaan ini merasa harus mencintainya. Ketika ditanya kenapa menjadi programmer, jawaban “karena gajinya” diucapkan sambil tertawa, seolah pengakuan. Padahal orang yang bekerja supaya adiknya bisa kuliah punya alasan yang sama kuatnya dengan orang yang ingin membuat gim.',
          'Alasan yang praktis bahkan punya kelebihan: ia tidak bergantung pada suasana hati. Pada hari ketika kode terasa membosankan, tagihan sekolah tetap masuk akal.') +
        p('Kebalikannya juga patut diingat. Cinta pada pekerjaan kadang dipakai orang lain sebagai alasan untuk membayar lebih sedikit atau meminta lembur lebih banyak. Alasan praktis membantumu berkata tidak.') +
        p('Kedua jenis alasan itu bisa hidup berdampingan. Kamu boleh menikmati sebuah masalah yang rumit pada pagi hari, lalu menolak lembur pada sore harinya.') },
      { id: 'contoh', title: 'Contoh di luar kode', body:
        p('Seorang pemilik warung mungkin mulai karena resep ibunya. Lima tahun kemudian ia membuka warung setiap pagi karena tiga orang bekerja di sana dan anak-anak sekolah menunggu nasi uduknya. Resep itu masih dipakai, tetapi yang membangunkannya pukul empat sudah lain.',
          'Kalau kamu bertanya kepadanya apakah ia masih mencintai memasak, ia mungkin tertawa dan menyodorkan piring. Pertanyaan itu penting bagi orang yang sedang memulai, dan sering terdengar aneh bagi orang yang sudah menjalani.') },
      { id: 'periksa', title: 'Memeriksa alasan sekarang', body:
        p('Alasan yang sudah lama tidak ditengok bisa habis tanpa kamu sadari. Seperti langganan yang terus dibayar, kamu bertahan karena sudah biasa bertahan.') +
        table(['Bunyi alasannya', 'Pertanyaan lanjutannya'],
          ['“Karena gajinya”', 'Cukup untuk apa? Kapan terasa cukup?'],
          ['“Karena timnya”', 'Kalau dua orang favoritmu pergi, apa yang tersisa?'],
          ['“Karena sudah telanjur”', 'Kalau hari ini mulai dari nol, apakah kamu akan memilihnya lagi?'],
          ['“Karena takut mencoba yang lain”', 'Apa satu percobaan kecil yang tidak perlu mengundurkan diri?'],
          ['“Nggak tahu”', 'Kapan terakhir kali kamu tahu?']) +
        p('Tiga alasan terakhir pantas diberi waktu lebih lama. Bertahan karena telanjur atau takut tidak otomatis keliru. Kadang memang belum saatnya pindah, dan menunggu sambil sadar berbeda jauh dari menunggu sambil lupa.') },
      { id: 'batas', title: 'Yang tidak bisa dijawab oleh alasan', body:
        p('Alasan sebaik apa pun tidak membuat tempat kerja yang buruk menjadi baik. Kalau kamu diperlakukan tidak pantas, mencari alasan yang lebih kuat untuk bertahan adalah pekerjaan yang keliru. Yang perlu diubah keadaannya, dan kamu boleh meminta tolong untuk itu.',
          'Kamu juga tidak perlu punya jawaban setiap saat. Ada musim ketika orang bekerja saja, dan maknanya baru kelihatan dari jauh.',
          'Kalau malam ini ada waktu, tulis dua baris: alasan memulai, alasan bertahan. Letakkan berdampingan tanpa memberi nilai. Kalau yang kedua membuatmu mengangguk, kamu baik-baik saja, sejauh apa pun jaraknya dari yang pertama. Anak yang dulu ingin membuat gim itu tidak kecewa. Ia mungkin malah kagum kamu bisa membayar listriknya sendiri.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w48-34-mitos-kurang-semangat-ingat-mimpimu',
    title: 'Mitos: Kurang Semangat? Ingat Saja Mimpimu',
    excerpt: 'Kenangan manis menolong pada hari yang datar dan bisa menyakiti pada hari yang terlalu berat. Cara membedakan keduanya sebelum memilih obatnya.',
    tags: ['Semangat kerja', 'Keseimbangan'],
    lead: 'Pukul sembilan malam, hari kelima belas lembur berturut-turut. Seseorang mengirim gambar matahari terbit ke grup dengan tulisan: “Ingat alasanmu memulai.” Tiga orang membalas dengan jempol.',
    sections: [
      { id: 'terasa', title: 'Nasihat yang tidak bisa dibantah', body:
        p('Kalimat itu terdengar baik, murah, dan tidak menyinggung siapa pun. Kadang ia benar-benar menolong. Kamu pernah mengingat hari pertama programmu jalan dan merasa sedikit lebih ringan, jadi wajar kalau kamu mencobanya lagi, dan menyarankannya kepada orang lain.',
          'Ada satu hal lagi yang membuatnya laris. Nasihat ini tidak meminta apa pun dari pihak yang membuat beban. Tidak ada jadwal yang harus diubah, tidak ada tugas yang dipindahkan. Seluruh perbaikannya terjadi di dalam kepala orang yang lelah.') +
        p('Jadi jangan heran kalau ia paling sering muncul di tempat yang bebannya paling tidak ingin dibicarakan.') },
      { id: 'dua', title: 'Datar dan berat adalah dua keadaan', body:
        p('Dari luar keduanya mirip: pandangan kosong, jawaban pendek, tiket yang bergerak pelan. Di dalamnya sangat berbeda.') +
        vs('Lihat bedanya dulu', 'Hari yang datar', 'Hari yang terlalu berat',
          ['Tenaga ada, minat tidak', 'Minat mungkin ada, tenaga habis'],
          ['Libur sehari terasa menyegarkan', 'Libur sehari tidak terasa'],
          ['Bosan pada tugasnya', 'Cemas pada jumlahnya'],
          ['Tidur cukup', 'Tidur terpotong, atau panjang tetapi tetap lelah'],
          ['Tertolong oleh sesuatu yang baru', 'Tertolong oleh sesuatu yang dikurangi']) +
        p('Baris terakhir menentukan obatnya. Mengingat mimpi termasuk menambah: satu perasaan lagi, satu harapan lagi. Orang yang tangannya sudah penuh belanjaan tidak tertolong oleh hadiah, seindah apa pun bungkusnya.') },
      { id: 'harga', title: 'Kalau obatnya tertukar', body:
        story('Hari kelima belas dan seterusnya', 'Contoh perjalanan yang sering dimulai dari niat baik.',
          { at: 'Malam 15', title: 'Mengingat mimpi', text: 'Kamu membaca lagi catatan lamamu. Tidak terasa apa-apa.' },
          { at: 'Malam 16', title: 'Menyalahkan diri', text: '“Kok aku nggak tergerak? Mungkin aku memang nggak cocok.”', mood: 'down' },
          { at: 'Malam 18', title: 'Bekerja lebih keras', text: 'Untuk membuktikan bahwa kamu masih peduli.', mood: 'down' },
          { at: 'Malam 21', title: 'Kenangannya ikut rusak', text: 'Sekarang hari pertama itu pun terasa seperti tuntutan.', tag: 'biaya tersembunyi', mood: 'down' }) +
        p('Kerugian di titik terakhir jarang disebut. Kenangan yang menyenangkan bisa habis kalau dipakai untuk menutup lubang yang terlalu besar untuknya. Sesudah itu, pada hari datar yang biasa, ketika ia mestinya menolong, kamu sudah enggan membukanya.',
          'Sementara itu penyebab aslinya, yaitu pekerjaan yang jumlahnya melebihi orang yang mengerjakan, tetap berada di papan tugas dan tidak tersentuh sedikit pun.') },
      { id: 'periksa', title: 'Tiga pertanyaan sebelum memilih obat', body:
        ol('Bagaimana tidurku sepekan terakhir? Kalau kacau, mulai dari sana. Hampir semua hal lain terlihat lebih gelap saat kurang tidur.',
          'Kalau separuh tugasku diambil orang besok, apakah aku lega atau tetap hampa? Lega berarti beban. Hampa berarti mungkin hal lain.',
          'Sudah berapa lama? Beberapa hari masih bisa ditunggu. Berpekan-pekan perlu dibicarakan.') +
        dots('Apa yang biasanya menolong saat terlalu berat', 'Perkiraan kasar untuk membandingkan. Orang bisa berbeda.',
          ['Mengingat alasan pertama', 1, 'Simpan dulu untuk nanti.'],
          ['Akhir pekan tanpa laptop', 3, 'Kalau bebannya tidak menunggu di hari Senin.'],
          ['Bercerita kepada orang tepercaya', 4, 'Pikiran yang diucapkan jadi punya ukuran.'],
          ['Bebannya benar-benar dikurangi', 5, 'Mengenai penyebabnya.']) +
        p('Pertanyaan kedua bisa kamu coba sungguhan dalam ukuran kecil. Titipkan satu tugas kepada rekan selama dua hari, lalu perhatikan pundakmu. Tubuh biasanya menjawab lebih cepat daripada pikiran yang sudah lama terbiasa berkata “masih kuat, kok”.') },
      { id: 'bicara', title: 'Membicarakan bebannya', body:
        p('Permintaan “aku capek” mudah dijawab dengan “semangat, ya”. Beri bentuk yang bisa diputuskan:') +
        quote('“Dua pekan ini aku lembur hampir setiap malam, dan kesalahanku mulai bertambah. Dari empat tugas ini, aku sanggup dua. Mana yang bisa digeser atau dibagi?”') +
        p('Kalimat itu menyebut keadaan, akibat, dan pilihan. Kalau atasanmu tidak bisa atau tidak mau mengubah apa pun, setidaknya kamu tahu di mana kamu berdiri, dan bisa mencari bantuan lain dengan kepala yang lebih jernih.',
          'Kalau beratnya terasa hampir setiap hari, juga di luar pekerjaan, atau kamu mulai kehilangan minat pada semua hal, berceritalah kepada tenaga profesional seperti dokter atau psikolog. Itu langkah yang wajar, sama seperti memeriksakan gigi yang sakit.') },
      { id: 'benar', title: 'Kapan nasihat ini memang tepat', body:
        p('Pada hari datar yang tidurnya cukup, bebannya wajar, dan tidak ada yang salah, membuka catatan lama bisa menyenangkan. Begitu pula saat kamu menjelang libur panjang, atau baru menyelesaikan proyek yang membosankan. Kenangan bekerja seperti lampu hias: ia mempercantik ruangan yang listriknya baik-baik saja.',
          'Kalau kamu ingin menyemangati orang lain, tahan dulu gambar matahari terbitnya. Tanyakan, “Kamu lagi bosan atau lagi kebanyakan?” Lalu, kalau jawabannya yang kedua, tawarkan sesuatu yang konkret: “Laporan yang itu biar aku saja.”',
          'Tidak ada yang akan membalasnya dengan jempol. Kemungkinan besar balasannya adalah helaan napas, dan malam itu seseorang pulang satu jam lebih awal.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w48-35-menulis-tiga-kalimat-di-alasan-txt',
    title: 'Menulis alasan.txt: Tiga Kalimat, Sepuluh Menit',
    excerpt: 'Panduan menulis kenangan program pertamamu tanpa menjadi puitis: pancingan ingatan, contoh sebelum dan sesudah, serta tempat menyimpan yang tepat.',
    tags: ['Latihan', 'Semangat kerja'],
    lead: 'Buat berkas teks baru. Beri nama yang biasa saja. Sepuluh menit lagi isinya tiga kalimat, dan kamu boleh melupakannya sampai ia menemukanmu kembali.',
    sections: [
      { id: 'tiga', title: 'Tiga kalimatnya', body:
        ol(b('Di mana') + ' program pertamamu jalan.',
          b('Apa yang muncul') + ' di layar.',
          b('Apa yang kamu lakukan') + ' sesudahnya.') +
        p('Perhatikan yang tidak diminta: kenapa itu penting, dan apa yang kamu pelajari. Maknanya sengaja ditinggalkan. Makna yang ditulis hari ini akan terdengar seperti pidato lima tahun lagi, sedangkan bau ruangan masih akan terasa seperti bau ruangan.') },
      { id: 'pancing', title: 'Kalau ingatannya kabur', body:
        table(['Yang dipancing', 'Tanyakan'],
          ['Tempat', 'Duduk di mana? Siapa di sebelah? Siang atau malam?'],
          ['Benda', 'Komputernya milik siapa? Ada yang rusak atau berbunyi?'],
          ['Layar', 'Warna apa? Satu kata, satu angka, atau satu tombol?'],
          ['Tubuh', 'Berdiri? Memanggil orang? Menjalankannya lagi?'],
          ['Sesudahnya', 'Kamu pulang jam berapa? Cerita kepada siapa?']) +
        p('Tidak ingat program yang paling pertama? Pakai yang pertama kali membuatmu lupa makan. Urutan sejarahnya tidak penting, tidak akan ada yang memeriksa arsip.',
          'Kalau sebagian detailnya kamu ragukan, tulis “kalau tidak salah”. Kenangan yang jujur soal keraguannya lebih enak dibaca daripada kenangan yang terlalu lengkap.') +
        p('Foto lama, kartu pelajar, atau pesan kepada teman sebangku bisa menolong. Satu pertanyaan pendek, “dulu lab kita catnya warna apa, ya?”, kadang memanggil pulang seluruh sore itu. Kalau temanmu ternyata mengingat versi yang berbeda, tulis versimu dan simpan versinya sebagai bonus.') },
      { id: 'contoh', title: 'Satu contoh, dua versi', body:
        p('Versi pertama yang keluar biasanya begini:') +
        quote('“Saat itulah saya menyadari bahwa teknologi dapat mengubah dunia dan saya ingin menjadi bagian darinya.”') +
        p('Bagus untuk surat lamaran. Tidak ada satu gambar pun yang muncul di kepala. Sekarang jawab ketiga pertanyaan tadi dengan polos:') +
        pre('Lab SMK, komputer nomor 12, kipasnya bunyi.\nTabelnya menghitung kembalian kantin, benar untuk Rp10.000\ndan salah untuk Rp20.000.\nAku tidak jadi ikut futsal.') +
        anatomy('Kenapa versi kedua bekerja', 'Setiap potongan bisa dilihat, didengar, atau dihitung.',
          ['Lab SMK, komputer nomor 12, kipasnya bunyi.', 'Tempat, sampai ke suaranya.'],
          ['Benar untuk Rp10.000 dan salah untuk Rp20.000.', 'Layarnya, lengkap dengan kegagalannya.'],
          ['Aku tidak jadi ikut futsal.', 'Perbuatan yang menceritakan perasaannya.']) +
        p('Kalimat terakhir paling kuat, dan tidak menyebut satu pun kata perasaan. Orang yang rela melewatkan futsal demi membetulkan kembalian kantin tidak perlu menjelaskan bahwa ia senang.') +
        p('Kalau punyamu lebih sederhana daripada contoh ini, bagus. “Kos lantai dua. Muncul tulisan error yang berbeda dari sebelumnya. Aku membeli es teh untuk merayakan” sudah memenuhi semua syaratnya.') },
      { id: 'tulis', title: 'Sepuluh menitnya', body:
        table(['Menit', 'Lakukan'],
          ['0–2', 'Pejamkan mata, cari ruangannya'],
          ['2–6', 'Tulis tanpa menghapus'],
          ['6–8', 'Coret kalimat yang bisa diucapkan siapa saja'],
          ['8–9', 'Sisakan tiga. Bacakan pelan'],
          ['9–10', 'Simpan, tutup, jangan disunting lagi']) +
        p('Pada menit keenam kamu akan menemukan setidaknya satu kalimat yang terdengar bijak. Itu yang dicoret lebih dulu.') +
        p('Jangan mengetiknya di aplikasi yang menawarkan perbaikan kalimat. Kata-kata yang agak kikuk adalah bagian dari rekamannya. Kalau tulisan ini terdengar terlalu mulus, kamu akan mengira orang lain yang menulisnya.') },
      { id: 'simpan', title: 'Menyimpannya supaya ditemukan', body:
        p('Letaknya menentukan apakah berkas ini akan hidup. Folder bernama “motivasi” akan dibuka sekali, lalu tidak pernah lagi.') +
        ul('Di folder kerja yang sering kamu buka, di antara berkas biasa. Pakai catatan pribadi, jangan ikut tersimpan ke repositori tim.',
          'Di belakang kartu nama, di dalam dompet.',
          'Sebagai pengingat di kalender yang muncul setahun sekali, pada tanggal acak.',
          'Di halaman pertama buku catatan baru, disalin setiap kali berganti buku.') +
        p('Kalau laptopmu milik kantor, simpan salinannya di tempat milikmu sendiri. Laptop itu suatu hari akan dikembalikan, dan sayang kalau komputer nomor 12 ikut diserahkan bersamanya.') +
        p('Uji tempatnya dengan pertanyaan sederhana: apakah aku akan melewati tempat ini tanpa berniat mencarinya, kira-kira beberapa kali dalam setahun? Terlalu sering membuatnya menjadi latar belakang yang tidak terbaca. Terlalu jarang membuatnya hilang bersama perangkatnya.') },
      { id: 'cek', title: 'Periksa, lalu lupakan', body:
        checks('Berkasnya selesai kalau',
          'Ada tempat yang bisa dibayangkan orang asing.',
          'Ada isi layar, termasuk yang salah.',
          'Ada satu perbuatan, tanpa kata “bangga” atau “bahagia”.',
          'Panjangnya paling banyak tiga atau empat kalimat.',
          'Letaknya di tempat yang akan kutemukan tanpa sengaja.') +
        p('Berkas ini boleh bertambah. Kalau suatu malam ada program lain yang membuatmu lupa waktu, tulis tiga kalimat lagi di bawahnya. Setelah beberapa tahun kamu akan punya kumpulan kejadian, dan polanya bisa kamu baca sendiri.',
          'Kalau kenangan tentang masa itu ternyata bercampur dengan hal yang menyakitkan, kamu tidak wajib menuliskannya. Pilih kejadian lain yang lebih baru, atau lewati latihan ini. Ia ada untuk meringankan, dan boleh ditinggalkan kalau malah memberatkan.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w48-36-dulu-karena-sekarang-karena',
    title: 'Dulu Aku Mulai Karena, Sekarang Aku Masih Karena',
    excerpt: 'Dua kalimat yang belum selesai, diisi berdampingan. Baca jarak di antara keduanya, cari kapan bergesernya, dan tentukan apa yang ingin kamu rawat sekarang.',
    tags: ['Refleksi', 'Karier'],
    lead: 'Siapkan kertas dan tulis dua awal kalimat. Bagian belakangnya milikmu, dan jawaban pertama yang muncul hampir pasti akan kamu coret.',
    sections: [
      { id: 'isi', title: 'Lengkapi keduanya', body:
        quote('“Dulu aku mulai menulis kode karena ...”', '“Sekarang aku masih melakukannya karena ...”') +
        p('Isi yang pertama dengan cepat. Untuk yang kedua, tulis tiga jawaban, lalu lingkari yang paling membuatmu enggan memperlihatkannya kepada orang lain. Biasanya itu yang paling dekat dengan kenyataan.',
          'Tidak ada jawaban yang lebih mulia. “Karena dekat dari rumah” setara dengan “karena ingin menolong orang”. Kalau kamu baru mulai belajar dan kalimat keduamu belum ada, isi dengan harapan: “Dua tahun lagi, semoga aku masih melakukannya karena ...”') +
        p('Beri jeda semalam sebelum membacanya lagi. Kalimat yang ditulis setelah hari yang buruk dan setelah hari yang menyenangkan bisa sangat berbeda, dan kamu perlu tahu mana yang sedang berbicara. Kalau besok masih terasa benar, lanjutkan ke pertanyaan berikutnya.') },
      { id: 'jarak', title: 'Pertanyaan pertama: sejauh apa jaraknya?', body:
        table(['Bentuk jaraknya', 'Yang mungkin sedang terjadi'],
          ['Hampir sama', 'Kamu beruntung, atau belum memeriksanya lagi sejak lama'],
          ['Berbeda, dan kamu tenang', 'Alasanmu tumbuh. Nikmati'],
          ['Berbeda, dan ada yang mengganjal', 'Mungkin ada sesuatu dari yang lama yang ingin kamu ajak serta'],
          ['Yang kedua kosong', 'Kamu sedang berjalan karena kebiasaan. Belum tentu buruk, layak ditengok']) +
        p('Baris ketiga paling banyak gunanya. Ganjalan itu jarang meminta kamu kembali ke masa lalu. Ia biasanya menunjuk satu unsur: kebebasan memilih, teman untuk pamer, atau kejutan ketika sesuatu jalan.') },
      { id: 'kapan', title: 'Pertanyaan kedua: kapan bergesernya?', body:
        p('Coba tandai di garis waktu. Pergeseran sering menempel pada peristiwa hidup yang tidak ada hubungannya dengan kode.') +
        story('Garis waktu contoh', 'Milikmu akan berbeda. Tulis peristiwanya, jangan penilaiannya.',
          { at: 'Usia 15', title: '“Pengin bikin gim”', text: 'Warnet, sepulang sekolah.' },
          { at: 'Usia 22', title: '“Pengin diakui bisa”', text: 'Pekerjaan pertama, semua orang terlihat lebih pintar.' },
          { at: 'Usia 27', title: '“Butuh yang pasti”', text: 'Ayah pensiun, cicilan mulai.', tag: 'bergeser di sini' },
          { at: 'Usia 31', title: '“Suka mengajari yang baru”', text: 'Ada anak magang yang bertanya setiap sore.', mood: 'up' }) +
        p('Melihatnya berurutan sering mengurangi rasa bersalah. Orang yang berusia 27 pada contoh itu tidak kehilangan apa pun. Ia menerima tanggung jawab, dan alasannya menyesuaikan diri untuk memikulnya.',
          'Perhatikan juga titik terakhir. Alasan baru bisa lahir di tempat yang tidak kamu cari, jauh setelah kamu mengira semuanya sudah menetap.') },
      { id: 'siapa', title: 'Pertanyaan ketiga: milik siapa kalimat keduamu?', body:
        p('Baca lagi kalimat “sekarang”, lalu dengarkan suara siapa yang mengucapkannya.') +
        hub('Suara yang sering ikut menjawab', 'Beberapa suara baik niatnya. Kamu tetap boleh memilih mana yang dipakai.', 'Alasanmu', 'yang benar-benar kamu setujui',
          ['Orang tua', '“Kerja kantoran itu aman.”'],
          ['Teman seangkatan', '“Mereka semua sudah jadi senior.”'],
          ['Media sosial', '“Harus punya dampak.”'],
          ['Dirimu yang dulu', '“Katanya mau bikin gim?”']) +
        p('Kalau kamu mendengar suara orang lain, tidak perlu langsung mengusirnya. Tanyakan apakah kamu setuju dengan isinya. Alasan pinjaman yang kamu setujui dengan sadar sudah menjadi milikmu.') },
      { id: 'rawat', title: 'Pertanyaan keempat: apa yang ingin kamu bawa?', body:
        p('Dari kalimat pertama, pilih satu unsur saja yang ingin tetap ada, dan carikan bentuk yang muat dalam hidupmu sekarang.') +
        ul(b('Kejutan ketika jalan.') + ' Satu jam sepekan untuk mencoba hal yang belum kamu tahu hasilnya.',
          b('Memperlihatkan kepada orang.') + ' Tunjukkan hasil pekerjaanmu kepada satu rekan setiap kali selesai, sekecil apa pun.',
          b('Membuat sesuai keinginan sendiri.') + ' Mintalah satu tugas yang caranya kamu tentukan penuh.',
          b('Belajar bersama teman.') + ' Ajak seseorang memperbaiki satu bug berdua.') +
        p('Kalau tidak ada yang ingin kamu bawa, itu juga jawaban. Kalimat pertama boleh tetap tinggal di tempatnya sebagai cerita yang bagus.') +
        p('Pilih yang paling murah untuk dicoba pekan ini, dan jangan mengambil dua sekaligus. Unsur yang kembali pelan-pelan lebih mudah bertahan daripada rencana besar untuk menjadi seperti dulu lagi.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Tulis kedua kalimat itu dengan rapi, beri tanggal, dan simpan. Kemudian tanyakan hal yang sama kepada satu orang yang sudah lama bekerja denganmu:') +
        chat('Pertanyaan untuk jam makan siang', 'Contoh pembuka. Isi dulu bagianmu supaya ia tidak merasa diwawancarai.',
          { who: 'Kamu', text: 'Dulu aku mulai karena pengin bikin gim balap. Sekarang karena suka lihat orang gudang pulang lebih cepat.', me: true },
          { who: 'Kamu', text: 'Kamu dulu karena apa?', me: true },
          { who: 'Rekan', text: 'Jujur? Salah masuk ekskul.' }) +
        p('Buka lagi kertasnya setahun kemudian, pada tanggal yang sama. Kalau kalimat keduanya sudah berganti lagi, tambahkan baris ketiga di bawahnya. Kertas yang penuh coretan seperti itu adalah tanda hidup yang bergerak.',
          'Satu catatan: kalau mengisi kalimat kedua membuatmu sedih sampai berhari-hari, jangan menyimpannya sendirian. Ceritakan kepada orang yang kamu percaya. Dua kalimat ini dibuat untuk membuka percakapan, dan sebagian percakapan memang lebih baik tidak dilakukan seorang diri.') },
    ],
  },
];
