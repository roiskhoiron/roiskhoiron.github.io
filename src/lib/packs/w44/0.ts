import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, receipt, iceberg, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w44-prolog-dua-puluh-getar-sebelum-sore',
    title: 'Dua Puluh Getar Sebelum Sore',
    excerpt: 'Kode pertama di tim baru, seratus empat puluh baris, dua puluh komentar. Prolog tentang membaca review tanpa menjadikannya vonis atas dirimu sendiri.',
    tags: ['Code review', 'Karier awal'],
    lead: 'Tidak ada yang mengajari cara menerima komentar di kode pertamamu. Kamu diajari menulis kode, mengirimnya, lalu sebuah lonceng berbunyi dan kamu diharapkan tahu harus merasa apa.',
    sections: [
      { id: 'pagi', title: 'Pukul sepuluh, semuanya jalan', body:
        p('Perubahanmu sederhana. Sebuah halaman di aplikasi donasi, tempat orang mengisi nominal: satu kolom angka, empat pilihan cepat, satu tombol Lanjut. Kamu mencobanya puluhan kali sebelum mengirim. Semuanya jalan.',
          'Pukul sebelas datang komentar pertama, soal nama variabel. Kamu tersenyum. Lalu satu lagi, dan satu lagi. Menjelang sore jumlahnya dua puluh, untuk kode yang panjangnya hanya seratus empat puluh baris. Nasi bungkusmu masih terlipat di meja, dan orang yang menulis semua komentar itu duduk tiga langkah dari kamu sambil meniup teh, tampak biasa saja.',
          'Tulisan ini mengikuti dua puluh komentar itu dari Selasa yang kacau sampai Jumat yang tenang. Ada enam gagasan di jalan itu, dan masing-masing punya artikel lanjutan yang bisa kamu buka sesuai kebutuhan.') +
        story('Peta perjalanan', 'Komentarnya tidak bertambah dan tidak berkurang. Cara membacanya yang bergeser.',
          { at: '1', title: 'Lonceng yang ramai', text: 'Jumlahnya tiba sebelum isinya.', mood: 'down' },
          { at: '2', title: '“Aku tidak cocok di sini”', text: 'Kesimpulan besar dari bahan yang belum dibaca.', mood: 'down' },
          { at: '3', title: 'Spasi di sebelah uang', text: 'Yang remeh dan yang gawat tampil sama besar.' },
          { at: '4', title: 'Empat kolom di kertas', text: 'Dua puluh komentar menyusut menjadi tiga masalah.', tag: 'titik balik' },
          { at: '5', title: 'Balasan yang dihapus', text: 'Pembelaan diganti satu pertanyaan.', mood: 'up' },
          { at: '6', title: 'Tiga catatan', text: 'Yang dibawa ke review berikutnya.', mood: 'up' }) },
      { id: 'jumlah', title: 'Yang sampai lebih dulu hanya angkanya', body:
        p('Coba perhatikan urutannya. Pada getar kesebelas kamu sedang mengantre makan, dan belum membuka satu pun komentar setelah yang kedua. Tetapi perutmu sudah tahu jawabannya: buruk. Kamu bereaksi terhadap sebuah angka, karena hanya angka yang bisa muat di layar kunci.',
          'Dari kursi pemeriksa, kejadiannya jauh lebih sepi. Ia membaca satu perubahan dari atas ke bawah dan mencatat apa yang ia lihat. Alatnya yang memecah satu kegiatan itu menjadi dua puluh getar di sakumu.',
          'Ada langkah kecil yang menolong di sini, yaitu mematikan bunyinya dan memilih jam untuk membaca. Review akan tetap di sana setelah kamu makan.') },
      { id: 'cocok', title: 'Satu kalimat di catatan HP', body:
        p('Sorenya kamu membaca semuanya, dari atas ke bawah lalu dari bawah ke atas. Setiap putaran, kalimatnya terdengar lebih ketus. “Nama ini membingungkan” berubah menjadi kamu membingungkan. Di catatan HP kamu mengetik: aku tidak cocok di sini. Sebagai bukti, rekan sebelahmu kemarin hanya mendapat dua komentar.',
          'Malamnya kamu menelepon teman kuliah.') +
        chat('Pertanyaan yang tidak bisa dijawab', 'Kamu hafal jumlahnya dan hafal rasanya. Isinya entah di mana.',
          { who: 'Kamu', text: 'Dua puluh. Di kode pertama.', me: true },
          { who: 'Teman', text: 'Isinya apa?' },
          { who: 'Kamu', text: 'Pokoknya banyak.', me: true },
          { who: 'Teman', text: 'Banyak itu jumlah. Aku tanya isinya.' }) +
        p('Kamu menutup telepon dengan kesal, dan pertanyaannya ikut ke tempat tidur. Dari dua puluh komentar, kamu hanya bisa menyebut dua. Vonis atas dirimu sendiri ternyata disusun hampir tanpa membaca berkasnya.') },
      { id: 'uang', title: 'Baris kosong dan uang orang', body:
        p('Esok paginya kamu membuka halaman itu dengan satu tugas: mencari tahu isinya. Komentar pertama soal spasi. Kedua soal nama ' + c('x') + '. Ketiga berbunyi, “Nominal disimpan sebagai ' + c('double') + '. Untuk uang, sebaiknya bilangan bulat dalam rupiah.” Keempat kembali soal spasi.',
          'Kamu mengerjakannya dari atas. Setengah jam, tujuh komentar selesai, dan kamu merasa rajin. Hanya saja yang ketiga kamu lewati, karena agak susah. Di dekat bagian bawah ada lagi yang terlewat, satu kalimat pendek tentang blok ' + c('catch') + ' yang kosong.') +
        iceberg('“catch-nya kosong”', 'Komentar terpendek di halaman itu, dan yang paling berat.', 'Satu kalimat, tanpa tanda seru',
          'Pengiriman donasi bisa gagal', 'Layarnya tidak berkata apa-apa', 'Donatur mengira uangnya sudah terkirim', 'Tidak ada yang mencari, karena tidak ada yang tahu') +
        p('Alat review menyusun komentar menurut nomor baris dan memberi semuanya kotak yang sama besar. Urutan menurut akibat harus kamu buat sendiri, dengan satu pertanyaan untuk tiap komentar: kalau ini dibiarkan, siapa yang rugi?') },
      { id: 'kertas', title: 'Lima belas menit bersama pulpen', body:
        p('Jadi kamu menutup editor dan mengambil kertas. Empat kolom: harus diperbaiki, pertanyaan, kerapian, lain-lain. Aturannya, hanya boleh memilih kolom. Membalas belum boleh, memperbaiki belum boleh.') +
        receipt('Isi dua puluh komentar', 'Setelah dipilah, daftar yang menakutkan itu punya bentuk.', '20 komentar, 3 masalah',
          ['Harus diperbaiki', '6 komentar'],
          ['Pertanyaan sungguhan', '4 komentar'],
          ['Kerapian', '9 komentar'],
          ['Pujian', '1 komentar']) +
        p('Enam komentar di kolom pertama menyusut lagi. Tiga membahas ' + c('double') + ' yang sama di tiga tempat, dua membahas ' + c('catch') + ' kosong, satu soal nominal nol yang masih bisa dikirim. Tiga masalah. Itu ukuran yang bisa diselesaikan manusia.',
          'Dan nomor tujuh belas, yang tidak cocok di kolom mana pun, berbunyi: “Pilihan cepatnya enak dipakai. Jempol langsung sampai.” Pujian itu sudah menunggumu sejak Selasa siang. Matamu sudah melewatinya berkali-kali tanpa mengenalinya, karena kamu sedang mencari keluhan.',
          'Tidak ada satu baris kode pun yang berubah selama lima belas menit itu. Yang berubah adalah ukurannya di kepalamu. Tumpukan yang terasa seperti vonis sekarang muat di selembar kertas, dan kamu tahu persis harus mulai dari mana.') },
      { id: 'balas', title: 'Tiga alasan yang tidak menjawab', body:
        p('Kamu mulai dari kolom pertanyaan. “Kenapa validasinya dijalankan setiap huruf diketik?” Balasan pertamamu berisi tenggat yang mepet, halaman lain yang juga begitu, dan pengakuan bahwa kamu sebenarnya sudah tahu. Tiga alasan, dan pertanyaannya masih utuh.') +
        vs('Sebelum dan sesudah tombol hapus', 'Draf pertama', 'Yang terkirim',
          ['Waktunya mepet', 'Aku meniru halaman profil'],
          ['Halaman lain juga begitu', 'Belum memikirkan alasannya'],
          ['Sebenarnya aku sudah tahu', 'Lebih baik diperiksa kapan?']) +
        p('Jawabannya datang lima menit kemudian: saat orang selesai mengisi, supaya ia tidak ditegur ketika baru mengetik angka pertama. Penjelasan itu tidak tertulis di komentar mana pun. Ia muncul karena kamu memberi tempat untuknya.',
          'Untuk satu komentar lain kamu tidak setuju. Kamu menulis alasannya dalam dua kalimat, bertanya apakah tim punya kebiasaan tertentu, dan ternyata punya. Orang baru boleh berbeda pendapat, asalkan siap juga untuk berubah pikiran.') },
      { id: 'harga', title: 'Apa yang dibayar', body:
        p('Cerita ini tidak berakhir gratis. Mengganti cara menyimpan nominal menyentuh tiga berkas dan memakan satu hari. Halaman yang dijanjikan Rabu baru masuk Jumat. Kamu juga harus menulis “belum memikirkan alasannya” di tempat yang bisa dibaca seluruh tim, dan jarimu lama berhenti di atas tombol Kirim.',
          'Sebagai gantinya, tidak ada donatur yang pulang dengan perasaan sudah menolong padahal uangnya tidak pernah sampai. Mereka tidak akan pernah tahu bahwa hal itu hampir terjadi.') },
      { id: 'pulang', title: 'Kertas yang ditempel', body:
        p('Jumat sore kodenya digabungkan. Kertas empat kolom itu kamu tempel di samping layar, dengan tiga catatan di bawahnya:') +
        ol('Hitung masalahnya, jangan hitung komentarnya.', 'Kelompokkan dulu, baru kerjakan.', 'Balas pertanyaan dengan jawaban atau pertanyaan.') +
        p('Dua pagar menjaga supaya catatan itu tidak dipakai berlebihan. Untuk tiga atau empat komentar, langsung kerjakan saja. Dan untuk kalimat yang merendahkan orangnya, tidak perlu ada label dan tidak perlu ada pelajaran. Bicarakan dengan ketua tim.') +
        table(['Kalau kamu sedang...', 'Mulai dari gagasan'],
          ['Menghitung getar tanpa membaca', '1. Lonceng yang ramai'],
          ['Merasa salah tempat', '2. “Aku tidak cocok di sini”'],
          ['Sibuk, tetapi yang berat belum tersentuh', '3. Spasi di sebelah uang'],
          ['Menghadapi daftar yang sangat panjang', '4. Empat kolom di kertas'],
          ['Mengetik balasan enam baris', '5. Balasan yang dihapus'],
          ['Baru selesai dan ingin melupakannya', '6. Tiga catatan']) +
        p('Sebulan kemudian kamu mengirim perubahan lain. HP-mu bergetar empat belas kali saat makan siang. Kamu tetap merasa sedikit tegang, lalu menghabiskan nasimu dulu. Sesudah itu baru kamu mengambil kertas.',
          'Barangkali suatu hari kamu yang akan duduk dengan secangkir teh, membaca kode pertama orang lain dan menulis komentar demi komentar. Ingatlah siang ini. Satu kalimat di awal, seperti “alurnya sudah enak, yang wajib hanya tiga”, bisa menyelamatkan makan siang seseorang.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w44-38-satu-halaman-saat-review-ramai',
    title: 'Satu Halaman untuk Dibuka Saat Reviewmu Ramai',
    excerpt: 'Ringkasan enam gagasan, kalimat yang bisa langsung disalin, dan daftar periksa dari getar pertama sampai kodenya digabungkan. Dibaca sebelum membalas apa pun.',
    tags: ['Ringkasan', 'Code review'],
    lead: 'Kalau kamu membuka halaman ini, mungkin HP-mu baru saja berbunyi lebih sering dari biasanya. Tarik kursi. Belum ada yang harus dibalas dalam lima menit ke depan.',
    sections: [
      { id: 'sekarang', title: 'Kalau kamu sedang di tengahnya', body:
        p('Lewati dulu semua penjelasan. Lakukan ini berurutan:') +
        fig('Dari lonceng ke pekerjaan', 'Kotak yang disorot adalah tempat rasa panik biasanya mulai turun.',
          row(node('Bisukan', 'tentukan jam'), arr(), node('Baca sekali', 'tanpa membalas'), arr(), node('Pilah', 'harus, tanya, rapi', true), arr(), node('Gabungkan', 'beri nama masalahnya'), arr(), node('Kerjakan', 'yang berat dulu'))) +
        p('Kalau daftarnya kurang dari lima dan berdiri sendiri-sendiri, lompat langsung ke kotak terakhir. Kalau pemeriksanya belum selesai menulis, berhenti di kotak pertama dan pergilah makan.') },
      { id: 'enam', title: 'Enam gagasan dan kalimatnya', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Lonceng', 'Angka tiba sebelum isi.', '“Belum kubaca isinya. Kubaca jam satu.”'],
          ['Vonis diri', 'Kesimpulan butuh bahan.', '“Lima isi komentar yang kuingat adalah....”'],
          ['Bobot', 'Kotaknya sama, akibatnya berbeda.', '“Kalau ini dibiarkan, siapa yang rugi?”'],
          ['Memilah', 'Banyak komentar bisa satu sebab.', '“Ini tiga masalah: ....”'],
          ['Membalas', 'Jawab, lalu bertanya.', '“Aku meniru dari sana, belum tahu alasannya.”'],
          ['Membawa pulang', 'Paling banyak tiga pelajaran.', '“Sebelum mengirim, coba nilai 0.”']) +
        p('Bacalah kolom kanan sekali lagi dengan suara pelan. Pilih satu kalimat yang paling tidak biasa keluar dari mulutmu. Mungkin itulah yang paling kamu perlukan.') },
      { id: 'periksa', title: 'Dua daftar periksa', body:
        checks('Sebelum mulai mengerjakan',
          'Semua komentar sudah kubaca sampai baris terakhir.',
          'Setiap komentar punya label.',
          'Yang membahas hal sama sudah digabung dan diberi nama.',
          'Aku tahu mana yang bisa merugikan pengguna.',
          'Komentar baik juga kucatat.') +
        checks('Sebelum meminta diperiksa lagi',
          'Setiap pertanyaan sudah dijawab, termasuk dengan “belum tahu”.',
          'Yang tidak kusetujui punya alasan tertulis.',
          'Tidak ada komentar yang kututup diam-diam.',
          'Kerapian dikerjakan sekali jalan di akhir.',
          'Jadwal yang bergeser sudah kukabarkan.') },
      { id: 'salin', title: 'Dua pesan untuk disalin', body:
        p('Yang pertama untuk dikirim setelah memilah, dan yang kedua setelah semuanya selesai.') +
        quote('“Sudah kubaca semua, terima kasih. Kulihat ada [jumlah] masalah utama: [nama-namanya]. Kukerjakan mulai dari [yang pertama]. Ada yang terlewat?”',
          '“Semua yang wajib sudah kuubah di [tempat]. Satu hal belum: [apa], karena [alasan], tiketnya di [tautan]. Yang paling berguna buatku penjelasan soal [topik].”') +
        p('Kalimat terakhir di pesan kedua boleh dihapus kalau tidak ada yang sungguh berguna. Kalau ada, sebutkan. Pemeriksamu jarang tahu komentar mana yang benar-benar sampai.') },
      { id: 'macet', title: 'Kalau macet di tengah jalan', body:
        p('Beberapa tempat hampir selalu membuat orang berhenti. Cari yang mirip dengan keadaanmu.') +
        vs('Dari macet ke langkah berikutnya', 'Yang terjadi', 'Yang bisa dicoba',
          ['Semua terasa wajib', 'Tanya siapa yang rugi untuk tiap nomor'],
          ['Satu komentar tidak kamu pahami', 'Minta satu contoh kasus'],
          ['Balasanmu sudah enam baris', 'Potong ke catatan, tulis dua kalimat'],
          ['Yang berat terus dilewati', 'Balas dengan jam pengerjaannya'],
          ['Dua pemeriksa berlawanan', 'Ajak keduanya bicara sebentar']) +
        p('Kalau tidak ada yang cocok, datangi pemeriksanya. Sepuluh menit duduk berdampingan di depan kode yang sama sering menyelesaikan apa yang tidak selesai oleh belasan balasan, dan kamu akan mendengar nada aslinya. Biasanya jauh lebih ramah daripada yang dibacakan kepalamu semalam.') },
      { id: 'ukur', title: 'Tanda bahwa caranya bekerja', body:
        p('Jangan menunggu loncengnya sepi, karena mungkin itu tidak akan terjadi. Perhatikan tiga hal lain dalam beberapa review ke depan. Pertama, kamu bisa menyebut isi review saat ditanya. Kedua, masalah yang sama makin jarang muncul. Ketiga, kamu pernah berbeda pendapat setidaknya sekali, dan hubungan kalian baik-baik saja sesudahnya.') },
      { id: 'batas', title: 'Yang tidak termasuk di sini', body:
        ul(b('Kalimat tentang orangnya.') + ' Kalau tidak ada yang bisa dikerjakan di sana, jangan mencari hikmahnya. Simpan, lalu bicarakan dengan ketua tim.',
          b('Gangguan yang sedang berjalan.') + ' Dahulukan yang menghentikan kerugian. Peta bisa menyusul.',
          b('Kesimpulan tentang kariermu.') + ' Satu review terlalu sedikit untuk itu. Lihat beberapa bulan, lalu bicarakan dengan orang yang mengenal pekerjaanmu.') +
        p('Perasaan tidak enak boleh tetap ada selama kamu mengerjakan semua ini. Tidak ada satu langkah pun yang mensyaratkan kamu tenang terlebih dahulu.') },
      { id: 'langkah', title: 'Satu langkah untuk hari ini', body:
        p('Pilih menurut keadaanmu sekarang:') +
        ul(b('Ada review yang menunggu.') + ' Ambil kertas dan tulis nomornya. Lima belas menit saja.',
          b('Baru selesai.') + ' Baca ulang komentarnya, lalu tulis paling banyak tiga pelajaran.',
          b('Tidak ada review.') + ' Buka satu yang lama dan cari kalimat baik yang dulu terlewat.',
          b('Kamu yang memeriksa.') + ' Tambahkan satu ringkasan di atas: apa yang sudah baik, dan mana yang wajib.') +
        p('Setelah itu, tutup halaman ini. Ia hanya berguna sebagai pintu masuk. Yang mengubah kodemu tetap percakapan dengan orang yang mau membacanya sampai baris terakhir.') },
    ],
  },
];
