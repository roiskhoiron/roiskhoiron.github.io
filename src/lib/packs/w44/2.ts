import { p, ul, ol, b, quote, table, vs, checks, story, chat, fig, node, arr, row, dots, quad, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w44-07-dari-komentar-kode-ke-vonis-diri',
    title: 'Dari Komentar Kode ke Vonis “Aku Tidak Cocok di Sini”',
    excerpt: 'Jarak antara “nama ini membingungkan” dan “aku membingungkan” ternyata pendek. Lihat langkah-langkah di antaranya, supaya kamu bisa berhenti sebelum sampai ujung.',
    tags: ['Code review', 'Kesehatan mental'],
    lead: 'Tidak ada yang menulis bahwa kamu salah tempat. Kalimat itu kamu susun sendiri, dari bahan yang belum tentu cocok untuk membangunnya.',
    sections: [
      { id: 'sore', title: 'Sore yang diisi dengan membaca ulang', body:
        p('Kode pertamamu mendapat dua puluh komentar. Sore itu kamu tidak membalas satu pun. Kamu membacanya dari atas ke bawah, lalu dari bawah ke atas, dan anehnya setiap putaran terdengar lebih ketus daripada sebelumnya.',
          'Tulisannya tidak berubah satu huruf pun. Yang berubah adalah pembacanya. Kamu makin lelah, makin malu, dan suara yang kamu pinjamkan kepada penulisnya ikut mengeras.',
          'Menjelang magrib kamu membuka catatan di HP dan mengetik lima kata: aku tidak cocok di sini. Rasanya seperti menemukan jawaban. Sebenarnya kamu baru saja melompat jauh.') },
      { id: 'tangga', title: 'Empat anak tangga menuju vonis', body:
        p('Lompatan itu punya anak tangga. Kalau kamu bisa melihatnya satu per satu, kamu juga bisa berhenti di salah satunya.') +
        fig('Bagaimana satu kalimat membesar', 'Hanya kotak pertama yang ditulis orang lain. Sisanya kamu tambahkan sendiri.',
          row(node('Tertulis', '“Nama ini membingungkan.”', true), arr(), node('Terdengar', '“Kamu membingungkan.”'), arr(), node('Diartikan', '“Aku tidak bisa menulis kode.”'), arr(), node('Disimpulkan', '“Aku tidak cocok di sini.”'))) +
        p('Pada langkah pertama, sebuah kalimat tentang nama variabel berpindah menjadi kalimat tentang orang. Pada langkah kedua, satu kejadian menjadi sifat. Pada langkah ketiga, sifat itu menjadi alasan untuk pergi.',
          'Setiap langkah terasa kecil dan masuk akal. Karena itulah ujungnya terasa sah, walaupun tidak ada satu pun komentar yang membahas apakah kamu layak berada di tim.') },
      { id: 'bukti', title: 'Saat kamu mulai mengumpulkan bukti', body:
        p('Setelah vonisnya ada, pikiran bekerja seperti pengacara yang sudah tahu siapa kliennya. Rekan sebelah cuma mendapat dua komentar: bukti. Pemeriksanya tidak menyapamu di lorong: bukti. Kamu butuh dua hari untuk halaman yang tampak sederhana: bukti lagi.',
          'Hal-hal yang tidak cocok dengan vonis itu lewat begitu saja. Kamu tidak mencatat bahwa kodenya berjalan. Kamu tidak mencatat bahwa ada orang yang meluangkan hampir satu jam untuk membacanya. Kalau ada satu pujian di antara dua puluh komentar, besar kemungkinan matamu melewatinya.') +
        table(['Kejadian', 'Dibaca sebagai bukti', 'Penjelasan lain yang sama mungkinnya'],
          ['Rekan mendapat dua komentar', 'Ia lebih mampu', 'Perubahannya cuma sepuluh baris'],
          ['Pemeriksa diam di lorong', 'Ia kecewa', 'Ia sedang mengejar rapat'],
          ['Pertanyaannya banyak', 'Ia tidak percaya', 'Ia ingin tahu cara pikirmu'],
          ['Komentarnya pendek', 'Ia kesal', 'Ia selalu menulis pendek']) },
      { id: 'telepon', title: 'Satu pertanyaan dari luar', body:
        p('Vonis semacam ini sulit dibongkar dari dalam, karena alat yang memeriksanya adalah pikiran yang membuatnya. Orang di luar punya keuntungan sederhana: ia belum ikut cemas.') +
        chat('Percakapan malam hari', 'Pertanyaan yang pendek bisa menunjukkan bahan apa yang belum ada.',
          { who: 'Kamu', text: 'Dua puluh komentar. Di kode pertama. Aku memang tidak cocok.', me: true },
          { who: 'Teman', text: 'Isinya apa?' },
          { who: 'Kamu', text: 'Pokoknya banyak.', me: true },
          { who: 'Teman', text: 'Banyak itu jumlah. Aku tanya isinya.' }) +
        p('Pertanyaan itu bisa membuat kesal, terutama kalau kamu berharap dihibur. Tetapi ia menunjukkan hal yang penting: kamu sudah membaca berkali-kali, dan yang tertinggal hanyalah jumlah serta rasanya. Kesimpulan sebesar “tidak cocok” berdiri di atas dua hal itu saja.') },
      { id: 'pisah', title: 'Memisahkan tiga hal yang tercampur', body:
        p('Untuk turun dari tangga tadi, pisahkan apa yang selama ini kamu campur menjadi satu:') +
        ol(b('Apa yang tertulis.') + ' Salin kalimatnya persis, termasuk tanda bacanya.',
          b('Apa yang kamu rasakan.') + ' Malu, takut, lelah. Perasaan ini nyata dan boleh ada tanpa harus dibuktikan.',
          b('Apa yang kamu simpulkan.') + ' Tulis sebagai dugaan, dengan kata “mungkin” di depannya.') +
        p('Contohnya: “Tertulis: kenapa di sini tidak ada pengecekan. Rasanya: malu karena ketahuan. Dugaan: mungkin ia mengira aku ceroboh.” Begitu ketiganya terpisah, dugaan itu berubah menjadi sesuatu yang bisa ditanyakan, atau dibiarkan lewat.') },
      { id: 'serius', title: 'Kalau perasaan itu tidak kunjung pergi', body:
        p('Kadang sebuah tempat memang tidak cocok. Mungkin cara kerjanya berlawanan dengan hal yang kamu anggap penting, mungkin tidak ada orang yang mau mengajari, atau kritiknya terus menyerang pribadi. Kesimpulan semacam itu layak dipertimbangkan, dan bahannya terkumpul selama berbulan-bulan dari banyak kejadian.',
          'Satu review di hari yang melelahkan tidak cukup untuk itu. Beri dirimu aturan sederhana: keputusan besar tentang tempat kerja tidak diambil pada hari yang sama dengan komentar yang menyakitkan.',
          'Kalau rasa berat itu mengganggu tidur, makan, atau keinginanmu berangkat kerja selama berminggu-minggu, bicarakan dengan orang yang kamu percaya atau tenaga profesional. Itu urusan yang lebih penting daripada kode mana pun.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w44-08-saat-ditanya-isinya-apa',
    title: 'Saat Seseorang Bertanya “Isinya Apa?” dan Kamu Terdiam',
    excerpt: 'Seharian memikirkan review, tetapi saat ditanya isinya kamu hanya ingat jumlahnya. Apa arti keheningan itu dan bagaimana memakainya dalam sepuluh menit.',
    tags: ['Code review', 'Cara berpikir'],
    lead: 'Mulutmu sudah terbuka untuk menjawab. Lalu kamu sadar tidak ada kalimat yang siap keluar, padahal rasanya kamu sudah hafal semuanya.',
    sections: [
      { id: 'hening', title: 'Keheningan yang aneh', body:
        p('Kamu menelepon seorang teman, atau bercerita ke orang serumah sambil mencuci piring. Kamu mulai dengan bagian paling besar: jumlah komentarnya, dan kenyataan bahwa itu kode pertamamu. Pendengarmu mengangguk, lalu bertanya hal yang wajar. Isinya apa?',
          'Kamu menjawab, “Ya macam-macam.” Setelah didesak, kamu bisa menyebut satu soal nama variabel dan satu soal pengecekan. Setelah itu kosong. Padahal kamu sudah membacanya tiga kali sejak siang.',
          'Kejadian yang sama muncul di luar pekerjaan. Orang pulang dari rapat warga dan berkata, “Semua protes.” Ditanya protes soal apa, ia berpikir lama, lalu menyebut satu nama yang suaranya paling keras.') },
      { id: 'arti', title: 'Kenapa bisa membaca berkali-kali tanpa menangkap', body:
        p('Kamu memang membaca, tetapi dengan pertanyaan lain di kepala. Setiap kali matamu lewat, yang kamu cari adalah jawaban untuk “seberapa buruk aku?” Pembacaan seperti itu mengambil nada dan meninggalkan pokoknya.',
          'Bandingkan dengan membaca daftar belanja di warung. Kamu membawa pertanyaan “apa yang perlu diambil?” dan setelah sekali baca kamu bisa menyebut sebagian besar isinya. Teksnya sama-sama daftar. Pertanyaan yang kamu bawa menentukan apa yang tertinggal.') +
        vs('Dua pertanyaan, dua hasil bacaan', 'Seberapa buruk aku?', 'Apa yang diminta?',
          ['Mencari kata yang tajam', 'Mencari kata kerja'],
          ['Berhenti di yang menyakitkan', 'Berhenti di yang belum jelas'],
          ['Pulang membawa rasa', 'Pulang membawa daftar']) },
      { id: 'tanda', title: 'Tanda bahwa kamu sedang di situasi ini', body:
        ul('Kalimatmu tentang review itu dimulai dengan angka.',
          'Kamu memakai kata “semua”, “terus-terusan”, atau “pokoknya”.',
          'Kamu bisa menirukan nadanya, tetapi tidak bisa mengutip kalimatnya.',
          'Kamu merasa kesal ketika ada yang meminta contoh.',
          'Kamu sudah menulis kesimpulan, sementara daftar kerjanya belum ada.') +
        p('Rasa kesal pada butir keempat sering disalahartikan. Kamu mengira temanmu tidak berpihak kepadamu. Sering kali yang mengganggu adalah kesadaran kecil bahwa contohnya memang belum kamu pegang.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah pertanyaan itu', body:
        p('Kamu tidak harus langsung menjawab temanmu. Jawab saja, “Sebentar, ternyata aku tidak ingat isinya. Kubuka dulu.” Lalu pakai sepuluh menit berikutnya seperti ini.') +
        story('Dari rasa ke isi', 'Waktunya contoh. Kamu boleh melakukannya sambil tetap tersambung di telepon.',
          { at: 'Menit 1', title: 'Akui kosongnya', text: 'Katakan dengan jelas bahwa kamu hanya ingat jumlahnya.' },
          { at: 'Menit 2–6', title: 'Baca sambil bersuara', text: 'Bacakan tiap komentar dengan nada datar, seperti membaca pengumuman.', tag: 'nada datar' },
          { at: 'Menit 7–8', title: 'Sebut topiknya', text: 'Satu atau dua kata saja: nama, uang, pesan gagal, spasi.', mood: 'up' },
          { at: 'Menit 9', title: 'Tandai yang tak dimengerti', text: 'Bagian ini jadi bahan pertanyaan besok.' },
          { at: 'Menit 10', title: 'Tutup lagi', text: 'Malam bukan waktu memperbaiki kode.', mood: 'up' }) +
        p('Membaca dengan suara datar terasa janggal. Justru di situ gunanya: kamu mendengar bahwa kalimatnya tetap masuk akal tanpa nada galak yang selama ini kamu tambahkan.') },
      { id: 'pendengar', title: 'Kalau kamu yang mendengarkan', body:
        p('Suatu hari peranmu terbalik. Teman datang dengan keluhan besar dan kamu ingin membantu. Pertanyaan “isinya apa?” manjur, tetapi waktunya perlu dijaga. Kalau dilontarkan terlalu cepat, ia terdengar seperti meremehkan.') +
        quote('“Kedengarannya melelahkan sekali. Kalau kamu mau, boleh bacakan satu yang paling mengganjal? Kita lihat bareng.”') +
        p('Kalimat pertama mengakui perasaannya. Kalimat kedua mengajak melihat bahan, dan meminta satu saja supaya ringan. Kata “kalau kamu mau” memberi ruang untuk menolak, karena ada malam ketika orang hanya ingin didengarkan.') },
      { id: 'besok', title: 'Bahan untuk keesokan hari', body:
        p('Sepuluh menit itu menghasilkan catatan yang kelihatannya sepele. Misalnya begini: “Nama dan spasi, sekitar setengahnya. Dua soal pesan gagal. Satu soal penyimpanan uang yang belum kupahami. Satu pertanyaan soal alur.”',
          'Bandingkan dengan kalimat yang kamu bawa sejak siang: dua puluh komentar, dan aku tidak cocok. Kalimat lama tidak bisa dikerjakan. Catatan baru punya pekerjaan pertama, yaitu mencari tahu soal penyimpanan uang, dan punya orang yang bisa ditanyai.',
          'Simpan catatan itu di dekat laptop. Besok pagi kamu memulai dari sana, tanpa harus membaca ulang dua puluh kotak dari awal untuk menemukan pegangan.') },
      { id: 'cukup', title: 'Kapan boleh berhenti di rasa', body:
        p('Kalau kamu sangat lelah, menyebutkan isi bisa menunggu. Tidur, lalu buka besok. Yang perlu kamu jaga malam ini hanya satu: jangan membuat keputusan dari bahan yang belum bisa kamu sebutkan.',
          'Dan kalau ternyata kamu bisa menyebut isinya dengan jelas, lalu tetap merasa ada yang tidak beres, percayai itu juga. Keheninganlah tandanya bahan masih kurang. Setelah bahannya lengkap, pendapatmu punya pijakan dan pantas didengar.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w44-09-tulisan-tidak-membawa-nada',
    title: 'Tulisan Tidak Membawa Nada, Pembacanya yang Mengisi',
    excerpt: 'Kalimat yang sama bisa terdengar penasaran atau galak, tergantung siapa yang membaca dan kapan. Kenali cara nada itu ditambahkan dan cara memeriksanya.',
    tags: ['Komunikasi', 'Code review'],
    lead: '“Kenapa di sini tidak ada pengecekan?” Coba baca dua kali: sekali dengan alis terangkat, sekali dengan tangan di pinggang. Hurufnya tetap sama.',
    sections: [
      { id: 'hilang', title: 'Apa yang hilang saat bicara menjadi tulisan', body:
        p('Ketika seseorang bertanya langsung kepadamu, kamu menerima banyak hal sekaligus. Ada tinggi rendah suara, jeda, senyum kecil, dan gerakan tangan. Kata-katanya hanya salah satu bagian. Dari semua itu kamu tahu ia sedang penasaran atau sedang marah.',
          'Tulisan membuang hampir semuanya dan menyisakan kata. Otakmu tidak suka lubang sebesar itu, jadi ia mengisinya tanpa memberi tahu. Hasilnya terasa seperti sesuatu yang kamu baca, padahal sesuatu yang kamu tambahkan.',
          'Prinsipnya: ' + b('nada dalam sebuah pesan tertulis lebih banyak berasal dari keadaan pembacanya.') + ' Penulis menyumbang sebagian, terutama lewat pilihan kata. Selebihnya datang dari harimu.') },
      { id: 'pengisi', title: 'Dari mana isian itu datang', body:
        p('Ada beberapa sumber yang sering dipakai otak ketika mengisi nada:') +
        dots('Yang ikut memilih suara di kepalamu', 'Gambaran tarikan dalam titik, untuk membandingkan saja.',
          ['Keadaanmu saat ini', 5, 'Lapar, lelah, atau takut membuat suara lebih keras.'],
          ['Kedudukan penulisnya', 4, 'Kalimat dari senior terdengar lebih berat.'],
          ['Pengalaman lama', 4, 'Guru atau atasan yang dulu suka membentak.'],
          ['Kata yang ditulis', 3, 'Tetap berpengaruh, hanya jarang sendirian.']) +
        p('Karena itu, komentar yang terasa kejam pada pukul lima sore bisa tampak biasa pada pukul delapan pagi. Kamu tidak sedang berubah-ubah pendirian. Kamu hanya mengganti pengisi suaranya.') },
      { id: 'galak', title: 'Kenapa isiannya condong ke galak', body:
        p('Saat merasa terancam, kita cenderung memilih tafsir yang paling hati-hati. Salah mengira orang ramah sebagai orang marah terasa lebih aman daripada sebaliknya. Kecenderungan itu masuk akal ketika kamu berjalan di jalan yang gelap. Di halaman review, biayanya lebih besar daripada manfaatnya.',
          'Kebiasaan menulis di tempat kerja ikut memperparah. Pemeriksa yang sibuk menghemat kata. “Salam, maaf mengganggu, aku penasaran kenapa pengecekannya tidak ada” menyusut menjadi “kenapa tidak ada pengecekan?” Yang dipotong adalah keramahannya, karena ia mengira kamu sudah tahu maksudnya baik.') },
      { id: 'contoh', title: 'Pola yang sama di tempat lain', body:
        p('Pemilik kos mengirim pesan: “Motornya jangan di situ.” Bagi penghuni yang baru pindah, itu terdengar seperti teguran keras. Bagi penghuni lama, itu sekadar kabar bahwa truk sampah akan lewat. Pesannya sama, pengalamannya berbeda.',
          'Contoh lain adalah balasan “ok”. Pengirimnya mungkin sedang memegang setir. Penerimanya membaca huruf-huruf itu berulang kali dan mencari kesalahannya sendiri.') +
        table(['Tertulis', 'Suara cemas', 'Suara penasaran'],
          ['Kenapa di sini tidak ada pengecekan?', 'Masa begini saja lupa.', 'Ada alasannya, atau terlewat?'],
          ['Ini sudah dicoba?', 'Kamu pasti tidak mencoba.', 'Hasilnya bagaimana waktu dicoba?'],
          ['Aku tidak paham bagian ini.', 'Kodemu berantakan.', 'Tolong ceritakan alurnya.'],
          ['Lihat halaman bantuan.', 'Cari sendiri, dong.', 'Di sana sudah ada contohnya.']) },
      { id: 'uji', title: 'Cara memeriksa nada yang kamu dengar', body:
        ol(b('Ganti suaranya.') + ' Baca sekali lagi dengan membayangkan orang yang kamu sukai mengucapkannya sambil menuang teh. Kalau kalimatnya tetap masuk akal, nada galak tadi kemungkinan milikmu.',
          b('Cari kata yang membawa penilaian.') + ' “Kenapa” dan “sebaiknya” netral. “Masa”, “cuma begini”, dan “lagi-lagi” sudah membawa muatan dari penulisnya.',
          b('Bandingkan dengan tulisannya ke orang lain.') + ' Mungkin ia menulis pendek kepada semua orang.',
          b('Tanyakan kalau masih ragu.') + ' “Aku mau pastikan menangkapnya benar. Ini perlu diubah, atau kamu ingin tahu alasannya?”') +
        p('Langkah keempat paling manjur dan paling jarang dilakukan. Jawabannya datang dalam satu menit, sedangkan menebak bisa menghabiskan semalam.') },
      { id: 'balasan', title: 'Nada balasanmu juga akan ditebak', body:
        p('Ingat bahwa lubang yang sama ada di tulisanmu. “Sudah kucoba” bisa dibaca sebagai laporan, bisa juga dibaca sebagai bantahan. Pemeriksamu mungkin juga sedang lelah, dan ia akan mengisi suaramu dengan caranya sendiri.',
          'Dua kebiasaan kecil membantu. Sebutkan apa yang kamu lakukan dengan catatannya, misalnya “kuubah jadi begini”. Lalu, kalau kamu bertanya, sebutkan alasannya: “Aku bertanya supaya bisa kupakai di halaman lain.” Dengan begitu maksudmu ikut terkirim bersama katanya, dan orang di seberang tidak perlu menebak apakah kamu tersinggung.') },
      { id: 'batas', title: 'Tidak semua ketus adalah salah dengar', body:
        p('Prinsip ini mudah disalahgunakan untuk menyuruh orang diam. “Ah, itu cuma perasaanmu” bisa menutupi perilaku yang memang buruk. Kalau kalimatnya menyebut dirimu, memakai ejekan, atau mengulang pola yang sama setelah kamu bicara baik-baik, nadanya ada di tulisan itu sendiri.',
          'Penulis juga tetap punya tanggung jawab. Kalau kamu yang memberi komentar, tambahkan dua atau tiga kata yang menunjukkan maksud: “Penasaran saja,” atau “Tidak wajib,”. Kamu tahu pembacamu akan mengisi lubangnya, jadi lebih baik kamu yang mengisinya duluan.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w44-10-dua-komentar-lawan-dua-puluh',
    title: '“Rekanku Cuma Dapat Dua Komentar, Berarti Aku Lebih Buruk”',
    excerpt: 'Dua lawan dua puluh terlihat seperti skor pertandingan. Padahal ukuran, pemeriksa, dan lama bergabungnya berbeda, jadi angkanya tidak sedang mengukur hal yang sama.',
    tags: ['Code review', 'Perbandingan'],
    lead: 'Perbandingan ini terasa adil karena sama-sama komentar, sama-sama satu tim, dan sama-sama hari Selasa. Yang berbeda hampir semua hal lainnya.',
    sections: [
      { id: 'terasa', title: 'Kenapa hitungannya terasa sah', body:
        p('Orang yang duduk di sebelahmu adalah pembanding paling dekat. Kalian memakai alat yang sama, diperiksa di tempat yang sama, dan daftar kirimannya terlihat berurutan di satu halaman. Dua angka berdampingan otomatis dibaca sebagai papan skor.',
          'Kamu juga sedang mencari ukuran. Orang baru jarang diberi tahu apakah pekerjaannya cukup baik, jadi ia memungut petunjuk apa pun yang ada. Jumlah komentar kebetulan gratis, selalu terlihat, dan berbentuk angka.') },
      { id: 'berbeda', title: 'Yang tersembunyi di balik dua angka itu', body:
        p('Supaya dua angka bisa dibandingkan, keadaan yang melahirkannya harus mirip. Coba bongkar contoh ini: dua perubahan di aplikasi pemesanan lapangan futsal.') +
        table(['', 'Kiriman rekanmu', 'Kirimanmu'],
          ['Ukuran', '10 baris', '140 baris'],
          ['Isi', 'Mengganti jam buka di pengaturan', 'Halaman baru dengan perhitungan harga'],
          ['Risiko', 'Mudah dikembalikan', 'Menyentuh uang'],
          ['Lama bergabung', 'Dua tahun', 'Dua minggu'],
          ['Pemeriksa', 'Sedang bersiap rapat', 'Punya waktu sepagian'],
          ['Komentar', '2', '20']) +
        p('Kalau dihitung per baris, rekanmu justru mendapat lebih banyak: satu komentar setiap lima baris, sedangkan kamu satu setiap tujuh. Hitungan itu pun tidak berarti apa-apa. Ia hanya menunjukkan betapa mudahnya angka yang sama dipakai untuk cerita yang berlawanan.') },
      { id: 'pemeriksa', title: 'Orang yang memeriksa ikut membentuk angkanya', body:
        p('Ada pemeriksa yang menandai setiap tempat. Ada yang menulis satu komentar panjang untuk semuanya. Ada yang membahas nama, ada yang hanya peduli pada keamanan. Kirimkan kode yang sama kepada tiga orang, dan kamu akan menerima tiga angka.',
          'Pemeriksa yang teliti juga sering memberi lebih banyak perhatian kepada orang baru, karena di sinilah kebiasaan tim paling murah diajarkan. Banyaknya komentar bisa berarti seseorang sedang berinvestasi padamu. Sebaliknya, dua komentar bisa berarti kodenya sangat jelas, atau pemeriksanya cuma sempat melihat sekilas.') +
        quad('Membaca ramai dan sepinya komentar', 'Arah komentar baru punya arti setelah kamu tahu seberapa teliti kodenya dibaca.',
          ['Dibaca sekilas', 'Dibaca teliti'], ['Komentar banyak', 'Komentar sedikit'],
          [['Kesan pertama', 'Mungkin hanya soal tampilan'], ['Bahan belajar', 'Paling berharga untuk orang baru'], ['Belum tahu apa-apa', 'Jangan dulu merasa aman'], ['Kode yang jelas', 'Layak ditiru caranya']], 1) },
      { id: 'harga', title: 'Harga dari papan skor ini', body:
        p('Kalau kamu percaya sedikit komentar berarti lebih baik, kamu akan mulai mengejar angka kecil. Caranya ada banyak, dan hampir semuanya merugikan:') +
        ul('Mengirim kepada pemeriksa yang terkenal longgar.',
          'Menghindari pekerjaan yang sulit, karena yang sulit mengundang pertanyaan.',
          'Meminta persetujuan menjelang jam pulang, ketika orang ingin cepat selesai.',
          'Merasa senang saat kodemu tidak dibaca.') +
        p('Hubungan dengan rekanmu juga berubah. Orang yang seharusnya bisa kamu tanyai menjadi lawan. Padahal ia mungkin pernah menerima tiga puluh komentar di bulan pertamanya, dan akan senang menceritakannya kalau kamu bertanya.') },
      { id: 'pengganti', title: 'Pembanding yang lebih jujur', body:
        p('Kalau kamu butuh ukuran, dan itu kebutuhan yang wajar, bandingkan dirimu dengan dirimu sendiri memakai topiknya.') +
        vs('Mengganti pertanyaannya', 'Papan skor', 'Catatan kemajuan',
          ['Siapa yang paling sedikit?', 'Topik apa yang sudah tidak muncul lagi?'],
          ['Berapa milik rekanku?', 'Apa yang bisa kutiru dari kirimannya?'],
          ['Kenapa aku sebanyak ini?', 'Mana yang baru kuketahui hari ini?']) +
        p('Pertanyaan tengah layak dicoba langsung. Buka kiriman rekanmu yang sepi komentar, dan lihat bagaimana ia menulis penjelasannya, seberapa kecil potongannya, dan kebiasaan tim apa yang sudah ia ikuti. Kamu mendapat pelajaran dari angka dua itu, sesuatu yang tidak bisa diberikan oleh rasa iri.') },
      { id: 'tanya', title: 'Tanyakan ke orang yang kamu jadikan lawan', body:
        p('Cara tercepat untuk membongkar papan skor adalah mengobrol dengan orang yang ada di papan itu. Tidak perlu membuka seluruh kegelisahanmu. Cukup satu pertanyaan sambil membuat kopi:') +
        quote('“Waktu baru masuk, reviewmu ramai juga tidak? Sekarang kulihat kirimanmu cepat sekali lewat.”') +
        p('Jawabannya biasanya berisi informasi yang tidak ada di angka. Mungkin ia selalu memotong pekerjaannya menjadi kecil. Mungkin ia bertanya soal rancangan sebelum menulis, sehingga pembahasannya sudah selesai di obrolan. Mungkin ia memang mengerjakan hal yang jauh lebih sederhana bulan ini. Apa pun jawabannya, kamu pulang membawa cara kerja yang bisa dicoba.') },
      { id: 'benar', title: 'Kapan membandingkan ada gunanya', body:
        p('Kalau dua orang mengerjakan hal yang setara selama berbulan-bulan, dan komentar kepadamu berulang kali menyangkut masalah yang sama beratnya, perbandingan itu memberi petunjuk. Bawa ke obrolan berdua dengan ketua tim: “Aku sering dapat catatan soal penanganan gagal. Ada saran cara belajarnya?”',
          'Bentuknya tetap pertanyaan tentang topik. Kemampuan seseorang terlalu luas untuk diringkas menjadi satu bilangan di samping gambar balon percakapan.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w44-11-uji-kesimpulan-dengan-lima-isi',
    title: 'Uji Kesimpulanmu dengan Menulis Lima Isi Komentar',
    excerpt: 'Sebelum percaya pada “aku memang buruk”, tutup layar dan tulis lima isi komentar dari ingatan. Latihan pendek yang memisahkan bahan dari rasa.',
    tags: ['Code review', 'Latihan berpikir'],
    lead: 'Kesimpulan yang kuat seharusnya bisa menyebutkan bahannya. Latihan ini meminta lima, dan sering kali kamu berhenti di dua.',
    sections: [
      { id: 'kapan', title: 'Kapan latihan ini dipakai', body:
        p('Pakailah setelah menerima masukan yang berat, tepat ketika sebuah kalimat besar tentang dirimu mulai terbentuk. Cirinya mudah: kalimat itu memakai “memang”, “selalu”, atau “tidak pernah”. Misalnya, “aku memang tidak teliti.”',
          'Kamu hanya butuh kertas dan waktu belasan menit. Tujuannya sederhana, yaitu memeriksa apakah kesimpulanmu punya bahan. Kamu tidak diminta berpikir positif, dan hasilnya boleh saja mendukung kesimpulan semula.') },
      { id: 'langkah', title: 'Langkahnya', body:
        ol(b('Tulis kesimpulanmu di baris paling atas.') + ' Persis seperti bunyinya di kepala, tanpa dilembutkan.',
          b('Tutup layarnya.') + ' Tutup sungguhan, jangan cuma pindah tab.',
          b('Tulis lima isi komentar dari ingatan.') + ' Pakai kata-katamu sendiri. Kalau macet di dua, biarkan tiga baris sisanya kosong.',
          b('Buka lagi dan cocokkan.') + ' Beri tanda pada yang tepat, yang berubah maknanya, dan yang ternyata tidak ada.',
          b('Baca ulang baris paling atas.') + ' Tanyakan apakah lima isi itu cukup untuk menopangnya.') +
        cycle('Putaran kecil yang bisa diulang', 'Kalau bahannya kurang, kembali ke langkah membaca. Kesimpulannya menunggu.', '5 isi',
          ['Tulis', 'kesimpulan apa adanya'], ['Tutup', 'layar dan ingat'], ['Cocokkan', 'dengan tulisan aslinya'], ['Putuskan', 'cukup, kurang, atau keliru']) },
      { id: 'contoh', title: 'Contoh lengkap: aplikasi laundry', body:
        p('Misalkan kamu mengirim fitur cetak nota untuk usaha laundry dan mendapat empat belas komentar. Kesimpulan di baris atas berbunyi: “Aku memang tidak bisa menulis kode yang rapi.” Setelah layar ditutup, inilah yang tertulis.') +
        table(['Dari ingatan', 'Aslinya', 'Hasil'],
          ['Namanya jelek', '“<em>tmp2</em> ini isinya berat cucian, ya?”', 'Maknanya berubah'],
          ['Hitungannya salah', '“Berat 0,5 kg dibulatkan ke mana?”', 'Maknanya berubah'],
          ['Kodenya berantakan', 'Tidak ada komentar seperti ini', 'Tambahan sendiri'],
          ['(kosong)', '“Nota tidak keluar kalau printer mati, dan tidak ada pesan.”', 'Terlewat'],
          ['(kosong)', '“Urutan layanannya enak dibaca.”', 'Terlewat']) +
        p('Dari lima baris, dua berupa pertanyaan yang kamu ingat sebagai hinaan. Satu tidak pernah ditulis siapa pun. Dua lagi hilang dari ingatan: satu masalah yang paling penting, dan satu pujian.',
          'Kesimpulan “tidak bisa menulis kode yang rapi” ternyata bertumpu pada kalimat buatanmu sendiri. Kalimat yang lebih sesuai dengan bahannya adalah: “Aku belum menangani keadaan printer mati, dan satu namaku kurang jelas.”') },
      { id: 'hasil', title: 'Membaca hasilnya', body:
        ul(b('Lima tepat.') + ' Kamu membaca dengan baik. Sekarang periksa apakah kelimanya memang berbicara tentang hal yang sebesar kesimpulanmu.',
          b('Dua atau tiga tepat.') + ' Bahannya kurang. Baca ulang seluruh komentar, lalu tunda kesimpulannya sampai besok.',
          b('Banyak yang berubah makna.') + ' Kamu sedang membaca dalam keadaan tegang. Istirahatlah sebelum membalas apa pun.',
          b('Yang kamu ingat hanya jumlah dan rasa.') + ' Kesimpulanmu belum punya bahan sama sekali. Itu kabar yang melegakan.') },
      { id: 'lembar', title: 'Lembar siap salin', body:
        quote('Kesimpulan di kepalaku: [kalimatnya]',
          'Yang kuingat: 1. [isi] 2. [isi] 3. [isi] 4. [isi] 5. [isi]',
          'Setelah dicocokkan: [jumlah] tepat, [jumlah] berubah makna, [jumlah] tidak ada.',
          'Kalimat baru yang sesuai bahan: [satu kalimat tentang kodenya]') +
        checks('Kalimat baruku sudah baik kalau',
          'Menyebut bagian kode, tanpa menyebut sifatku.',
          'Bisa dikerjakan atau ditanyakan besok.',
          'Tidak memakai “selalu”, “memang”, atau “tidak pernah”.',
          'Pemeriksanya akan setuju kalau membacanya.') },
      { id: 'kenapa', title: 'Kenapa lima, dan kenapa ditulis', body:
        p('Satu atau dua isi hampir selalu bisa kamu ingat, biasanya yang paling menyakitkan. Kalau latihannya berhenti di situ, ia hanya mengukuhkan perasaanmu. Permintaan kelima memaksamu melewati bagian yang tajam dan mencari yang biasa-biasa saja. Angkanya sendiri tidak sakral. Untuk review berisi tujuh komentar, tiga sudah cukup.',
          'Menulis juga penting, karena ingatan di kepala bisa diam-diam menyesuaikan diri. Begitu layarnya dibuka lagi, kamu akan merasa “ya, itu tadi maksudku”. Tulisan di kertas tidak ikut berubah. Selisihnya terlihat jelas, dan selisih itulah yang ingin kamu pelajari.',
          'Setelah beberapa kali, kamu mungkin mengenali corakmu sendiri. Ada orang yang selalu mengubah pertanyaan menjadi tuduhan. Ada yang selalu melewatkan pujian. Mengetahui corak itu membuat review berikutnya lebih mudah dibaca.') },
      { id: 'batas', title: 'Batas latihan ini', body:
        p('Ingatan yang buruk tidak membuktikan bahwa komentarnya keliru. Bisa saja kamu hanya mengingat dua, dan setelah dibuka, sisanya memang serius. Latihan ini memeriksa kesimpulanmu tentang dirimu. Pekerjaan di dalam komentarnya tetap menunggu.',
          'Untuk review berisi tiga komentar, lewati saja. Baca, kerjakan, selesai. Dan jangan memakainya untuk membantah pemeriksa dengan berkata bahwa ia tidak pernah menulis itu. Lembar ini milikmu, untuk percakapanmu dengan diri sendiri.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w44-12-perasaan-salah-tempat',
    title: 'Pernah Merasa Salah Tempat? Periksa Perasaannya Pelan-Pelan',
    excerpt: 'Rasa tidak cocok kadang lewat dalam seminggu, kadang memang benar. Lima pertanyaan untuk membedakan hari yang buruk dari tempat yang tidak tepat.',
    tags: ['Refleksi', 'Karier awal'],
    lead: 'Perasaan salah tempat datang dengan sangat yakin. Keyakinannya sama kuat ketika ia benar maupun ketika ia keliru, jadi ia perlu diperiksa dengan cara lain.',
    sections: [
      { id: 'mulai', title: 'Sebelum mulai, pilih satu kejadian', body:
        p('Ingat satu waktu ketika kamu merasa tidak seharusnya berada di suatu tempat. Boleh tim yang sekarang, boleh organisasi di kampus, kelas yang isinya orang-orang lebih pandai, atau paduan suara yang semua anggotanya sudah bisa membaca not.',
          'Kalau kamu sedang mengalaminya sekarang, lakukan pelan-pelan dan jangan pada malam hari setelah kejadian yang berat. Jawab dengan menulis. Di kepala, pertanyaan-pertanyaan ini mudah berputar tanpa ujung.') },
      { id: 'pemicu', title: '1. Apa yang terjadi tepat sebelum perasaan itu datang?', body:
        p('Cari kejadiannya, sespesifik mungkin. “Aku dikritik” masih terlalu luas. “Usulku di rapat dilewati tanpa ditanggapi” sudah bisa diperiksa.',
          'Jika jawabanmu satu kejadian dalam satu hari, perasaan itu kemungkinan besar adalah reaksi. Ia nyata, dan biasanya mereda setelah kejadiannya selesai. Jika jawabanmu sebuah daftar yang terkumpul selama berbulan-bulan dari orang dan keadaan yang berbeda, ada pola yang layak dibicarakan serius.',
          'Jika kamu tidak menemukan pemicunya, periksa hal yang sering terlupa: kurang tidur, urusan di rumah, atau badan yang sedang sakit.') },
      { id: 'cocok', title: '2. Bagian mana yang tidak cocok?', body:
        p('“Tidak cocok” adalah kata yang menampung banyak hal, dan tiap isinya punya jalan keluar berbeda.') +
        table(['Yang kamu maksud', 'Contoh kalimatmu', 'Yang biasanya menolong'],
          ['Pengetahuan', 'Aku tidak paham istilah yang mereka pakai', 'Waktu, catatan, dan orang untuk ditanyai'],
          ['Kebiasaan', 'Mereka menulis serba singkat, aku tidak', 'Bertanya soal kebiasaan tim'],
          ['Hubungan', 'Tidak ada yang mengajakku bicara', 'Satu obrolan kecil yang kamu mulai'],
          ['Nilai', 'Kami diminta menutupi kesalahan dari pelanggan', 'Bicara, dan mempertimbangkan pergi'],
          ['Perlakuan', 'Aku diejek di depan orang', 'Mencari bantuan sekarang juga']) +
        p('Tiga baris pertama sering terasa sama gelapnya dengan dua baris terakhir ketika kamu baru bergabung. Menamai barisnya membantu kamu tidak mengemas koper untuk masalah yang selesai dengan bertanya.') },
      { id: 'siapa', title: '3. Siapa yang pertama kamu hubungi, dan apa katanya?', body:
        p('Orang yang kamu telepon ikut membentuk cerita yang kamu ingat. Teman yang langsung berkata “keluar saja” memberi rasa dibela. Teman yang bertanya “apa yang terjadi?” memberi bahan. Dua-duanya sayang kepadamu, dan kamu mungkin butuh keduanya pada waktu yang berbeda.',
          'Kalau tidak ada yang kamu hubungi, berhentilah sebentar di sini. Perasaan salah tempat tumbuh subur saat disimpan sendirian, karena tidak ada yang menguji kalimatnya. Tulis satu nama yang bisa kamu kirimi pesan lain kali.') },
      { id: 'tetap', title: 'Jeda sebentar: apa yang membuatmu tetap datang?', body:
        p('Sebelum lanjut, tulis satu hal yang waktu itu masih menarikmu kembali. Mungkin pekerjaannya sendiri, satu rekan yang enak diajak makan siang, atau sekadar gaji yang kamu perlukan. Semuanya sah.',
          'Jawabannya berguna karena rasa salah tempat cenderung mewarnai seluruh ruangan. Kalau kamu bisa menyebut satu hal yang baik, gambarannya menjadi lebih jernih. Kalau kamu mencari lama dan tidak menemukan satu pun, itu juga informasi, dan sebaiknya jangan disimpan sendirian.') },
      { id: 'sesudah', title: '4. Apa yang terjadi sebulan kemudian?', body:
        p('Untuk kejadian yang sudah lewat, kamu punya keuntungan: akhirnya sudah diketahui.') +
        story('Tiga akhir yang mungkin', 'Cari yang paling dekat dengan kejadianmu.',
          { at: 'Akhir 1', title: 'Perasaannya lewat', text: 'Kamu bahkan lupa tanggalnya. Sesuatu berubah: istilahnya jadi akrab, atau ada satu orang yang membuka jalan.', mood: 'up' },
          { at: 'Akhir 2', title: 'Perasaannya benar', text: 'Kamu pindah, lalu bernapas lebih lega. Firasatmu punya bahan yang waktu itu belum bisa kamu sebutkan.' },
          { at: 'Akhir 3', title: 'Menggantung', text: 'Kamu bertahan tanpa pernah memutuskan, dan rasanya masih ada sampai sekarang.', tag: 'perlu dibuka', mood: 'down' }) +
        p('Akhir pertama mengajarkan bahwa keyakinan sesaat bisa salah. Akhir kedua mengajarkan sebaliknya. Catat tanda yang membedakan keduanya dalam hidupmu, karena tanda itu lebih berguna daripada nasihat umum dari siapa pun.') },
      { id: 'orang-baru', title: '5. Siapa di sekitarmu yang mungkin merasakannya sekarang?', body:
        p('Lihat orang yang paling baru di timmu, di kelasmu, atau di grup wargamu. Apakah ia jarang bicara? Apakah ia tertawa sedikit terlambat pada lelucon yang belum ia mengerti?',
          'Kamu tidak perlu memberi ceramah. Satu kalimat dari orang yang sudah lebih lama di sana cukup berarti:') +
        quote('“Bulan pertamaku di sini juga bingung. Kalau ada istilah yang aneh, tanya aku saja.”') },
      { id: 'langkah', title: 'Satu langkah sesudah ini', body:
        ul('Kalau pemicunya satu kejadian, pasang pengingat dua pekan lagi untuk membaca ulang catatan ini.',
          'Kalau yang tidak cocok adalah pengetahuan atau kebiasaan, tulis tiga pertanyaan dan ajukan satu besok.',
          'Kalau menyangkut nilai atau perlakuan, ceritakan kepada orang yang kamu percaya, lengkap dengan kejadian dan tanggalnya.',
          'Kalau perasaannya sudah lama lewat, simpan ceritamu. Akan ada orang yang memerlukannya.') +
        p('Kamu tidak harus memutuskan apa-apa hari ini. Cukup tahu dengan lebih jelas apa yang sebenarnya sedang kamu rasakan.') },
    ],
  },
];
