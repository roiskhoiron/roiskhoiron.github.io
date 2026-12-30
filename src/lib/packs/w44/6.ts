import { p, ul, ol, b, pre, quote, table, vs, checks, story, chat, dots, cycle, anatomy, receipt, fig, node, arr, row, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w44-31-tiga-pelajaran-yang-dibawa-pulang',
    title: 'Dua Puluh Komentar, Tiga Pelajaran yang Dibawa Pulang',
    excerpt: 'Kodenya sudah digabungkan dan notifikasinya sudah reda. Yang tersisa adalah tiga catatan di samping layar, dan review berikutnya yang terasa berbeda.',
    tags: ['Code review', 'Belajar'],
    lead: 'Jumat sore, tombol gabungkan akhirnya hijau. Kamu bisa menutup halaman itu dan melupakannya. Atau kamu bisa mengambil sepuluh menit lagi sebelum pulang.',
    sections: [
      { id: 'jumat', title: 'Selembar kertas yang tidak jadi dibuang', body:
        p('Halaman donasi itu selesai dua hari lebih lambat dari janji. Kertas berisi empat kolom masih ada di mejamu, penuh coretan dan satu noda teh. Tanganmu sudah meremas ujungnya untuk dibuang.',
          'Lalu kamu membacanya sekali lagi. Dua puluh nomor yang awal pekan ini membuatmu kehilangan selera makan sekarang terlihat seperti daftar belanja yang sudah dicoret. Di bawahnya kamu menulis tiga kalimat, lalu menempelkannya di samping layar.') },
      { id: 'satu', title: 'Satu: hitung masalahnya', body:
        p('Dua puluh komentar itu berisi tiga masalah: uang disimpan dengan tipe yang bisa berselisih, kegagalan yang tidak diceritakan kepada donatur, dan donasi nol rupiah yang masih bisa dikirim. Sisanya pertanyaan, kerapian, dan satu pujian.',
          'Kalau kamu menceritakan pekan ini kepada teman, ceritakan yang tiga. Angka dua puluh hanya menggambarkan betapa ramainya kolom itu.') },
      { id: 'dua', title: 'Dua: kelompokkan dulu, baru kerjakan', body:
        p('Pada hari kedua kamu bekerja dari atas, dan setengah jam habis untuk spasi. Pada hari ketiga kamu memilah lebih dulu, dan pekerjaan terberat dikerjakan saat kepala masih segar. Orangnya sama, tenaganya sama. Urutannya yang menentukan apa yang tertinggal di sore hari.') },
      { id: 'tiga', title: 'Tiga: balas dengan jawaban atau pertanyaan', body:
        p('Draf balasan pertamamu berisi tiga alasan. Balasan yang terkirim berisi satu pengakuan dan satu pertanyaan, dan hasilnya adalah penjelasan tentang kapan orang sebaiknya ditegur saat mengisi formulir. Pelajaran itu tidak ada di satu pun dari dua puluh komentar. Ia keluar karena kamu bertanya.') +
        story('Pekan yang menghasilkan tiga kalimat', 'Setiap pelajaran lahir dari satu kesalahan kecil yang sempat dilakukan.',
          { at: 'Selasa', title: 'Menghitung getar', text: 'Panik sebelum membaca.', tag: 'pelajaran 1', mood: 'down' },
          { at: 'Rabu', title: 'Mengerjakan dari atas', text: 'Tujuh selesai, yang berat dilewati.', tag: 'pelajaran 2' },
          { at: 'Kamis', title: 'Menulis pembelaan', text: 'Dihapus sebelum terkirim.', tag: 'pelajaran 3' },
          { at: 'Jumat', title: 'Digabungkan', text: 'Terlambat dua hari, dengan alasan yang jelas.', mood: 'up' }) },
      { id: 'kenapa-tiga', title: 'Kenapa hanya tiga', body:
        p('Kamu bisa saja menulis dua belas pelajaran. Bahannya ada: soal pembulatan, soal pesan gagal, soal nama, soal urutan fungsi. Tetapi kertas berisi dua belas baris akan menjadi hiasan dalam beberapa hari. Mata berhenti membacanya karena terlalu banyak yang diminta.',
          'Tiga kalimat bisa kamu ucapkan dalam satu tarikan napas sebelum mengirim perubahan. Yang tidak masuk ke sana tidak hilang. Alasan soal tipe data uang sudah tersimpan di kodenya, lengkap dengan komentarnya, dan bisa dicari kapan saja.',
          'Perhatikan juga bahwa ketiganya tentang cara menghadapi review, dan tidak satu pun tentang uang atau formulir. Pelajaran teknisnya berguna untuk halaman donasi. Pelajaran tentang cara bekerja ikut kamu ke proyek mana pun.') +
        fig('Dua macam hasil dari satu pekan', 'Simpan masing-masing di tempat yang berbeda.',
          row(node('Pelajaran teknis', 'di kode, tes, dan panduan tim'), node('Pelajaran cara kerja', 'di samping layar, tiga baris', true))) +
        p('Pekan ini juga mengubah cara kamu melihat pemeriksanya. Orang yang duduk tiga langkah dari mejamu itu membaca seratus empat puluh baris dengan teliti, menandai setiap tempat yang berisiko, dan menyempatkan diri menulis bahwa tombolnya enak dijangkau jempol. Ia tidak pernah bersikap lain. Kamu yang baru sempat melihatnya.') },
      { id: 'pakai', title: 'Memakainya di review berikutnya', body:
        p('Kalau kamu ingin mencobanya, ini urutan yang ringkas:') +
        ol('Baca semua komentar sekali, tanpa membalas.',
          'Beri setiap komentar satu label: harus, tanya, atau rapi.',
          'Gabungkan yang membahas hal yang sama.',
          'Kerjakan yang harus, jawab yang bertanya, tutup dengan yang rapi.') +
        p('Untuk percobaan pertama, jangan kejar kecepatan. Cukup rasakan bedanya memulai dengan peta. Setelah dua atau tiga review, sebagian langkahnya akan berjalan di kepala dan kertasnya hanya keluar ketika daftarnya panjang.') },
      { id: 'batas', title: 'Dua keadaan ketika tiga pelajaran ini menepi', body:
        p('Kalau komentarnya hanya tiga atau empat, langsung kerjakan. Melabeli daftar sependek itu hanya menambah upacara.',
          'Kalau ada kalimat yang menyerang orangnya, cara ini juga tidak berlaku. Kalimat yang merendahkan tidak perlu diberi label dan dicari pelajarannya. Simpan, lalu bicarakan dengan ketua tim. Dua puluh komentar tentang kode adalah pekerjaan. Satu komentar tentang harga dirimu adalah urusan yang berbeda.') },
      { id: 'lagi', title: 'Empat belas, sebulan kemudian', body:
        p('Sebulan berlalu. Kamu mengirim perubahan lain, dan HP-mu bergetar lagi saat makan siang. Empat belas kali. Rasa tidak enak itu masih muncul, karena tubuh tidak secepat itu lupa.',
          'Bedanya, kali ini kamu tahu bahwa angka itu belum berkata apa-apa. Kamu menghabiskan makananmu, mencuci tangan, lalu mengambil selembar kertas.') +
        p('Di antara empat belas itu, soal tipe data uang tidak muncul lagi. Komentar-komentarnya tentang hal baru. Mungkin begitulah kemajuan terlihat dari dekat: lonceng yang masih ramai, dengan isi yang sudah berganti.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w44-32-ketika-lonceng-ramai-lagi',
    title: 'Ketika Lonceng Itu Ramai Lagi, Sebulan Kemudian',
    excerpt: 'Kamu kira sudah kebal, lalu komentar berdatangan dan perutmu tetap menegang. Kenapa rasa lama kembali, dan bagaimana menanganinya dengan cara yang baru.',
    tags: ['Code review', 'Kebiasaan kerja'],
    lead: '“Banyak lagi, ya?” tanya rekan di seberang meja. Kamu sadar wajahmu menjawab lebih dulu daripada mulutmu. Sendokmu sudah tergeletak di piring.',
    sections: [
      { id: 'kembali', title: 'Rasa yang ternyata masih tinggal', body:
        p('Bulan lalu kamu sudah belajar. Kamu tahu jumlah komentar tidak sama dengan jumlah masalah. Kamu bahkan pernah menjelaskannya kepada orang lain. Hari ini kamu mengirim perubahan untuk aplikasi pemesanan lapangan futsal, dan pada getar kesembilan perutmu menegang persis seperti dulu.',
          'Pikiran yang menyusul biasanya lebih menyakitkan daripada getarnya: berarti aku belum belajar apa-apa.') },
      { id: 'terjadi', title: 'Pengetahuan dan refleks belajar dengan kecepatan berbeda', body:
        p('Memahami sesuatu bisa terjadi dalam satu sore. Refleks tubuh berubah lewat pengulangan. Orang yang pernah jatuh dari motor tahu bahwa tikungan itu sudah diperbaiki, dan tangannya tetap mengerem lebih awal selama berbulan-bulan.',
          'Jadi rasa tegang itu bukan bukti bahwa pelajaranmu hilang. Yang perlu kamu lihat adalah apa yang terjadi setelahnya.') +
        vs('Getar yang sama, dua orang yang berbeda', 'Bulan lalu', 'Hari ini',
          ['Menutup lagi nasi bungkusnya', 'Meletakkan sendok sebentar'],
          ['“Aku tidak cocok di sini”', '“Isinya apa, ya?”'],
          ['Tidak membalas sampai besok', 'Menentukan jam untuk membaca'],
          ['Mengerjakan dari atas', 'Mengambil kertas']) +
        p('Kolom kanan tidak meminta kamu tenang. Ia hanya meminta langkah berikutnya sedikit berbeda.') },
      { id: 'tanda', title: 'Tanda kamu mulai tergelincir ke cara lama', body:
        ul('Kamu membuka HP di setiap getar “hanya untuk melihat jumlahnya”.',
          'Kamu membandingkan angkanya dengan angka bulan lalu.',
          'Kamu merasa malu karena masih cemas, lalu cemas karena malu.',
          'Kamu ingin membalas satu komentar sekarang juga supaya ada yang selesai.') +
        p('Butir ketiga adalah jebakan khusus untuk orang yang sudah pernah belajar. Orang baru hanya cemas. Kamu cemas sambil memarahi diri sendiri. Yang kedua itu boleh dilepas.') },
      { id: 'jawab', title: 'Menjawab rekan di seberang meja', body:
        chat('Percakapan sambil makan', 'Pertanyaan yang dulu membuatmu terdiam sekarang bisa kamu jawab.',
          { who: 'Rekan', text: 'Banyak lagi, ya?' },
          { who: 'Kamu', text: 'Empat belas. Belum kubaca isinya.', me: true },
          { who: 'Rekan', text: 'Terus?' },
          { who: 'Kamu', text: 'Habis ini kubaca. Kamu mau tambah kerupuk?', me: true }) +
        p('“Belum kubaca isinya” adalah kalimat yang sangat berguna. Ia jujur, dan ia mengingatkanmu bahwa belum ada berita apa pun. Yang ada baru sebuah angka.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama, versi kedua', body:
        ol(b('Menit 1.') + ' Akui rasanya dengan satu kata, misalnya “kaget”. Jangan dilanjutkan menjadi kesimpulan.',
          b('Menit 2.') + ' Tentukan jam membaca, lalu bisukan percakapannya.',
          b('Menit 3–8.') + ' Selesaikan makanmu. Kalau ada teman, bicarakan hal lain.',
          b('Menit 9.') + ' Ambil kertas. Tulis angka 1 sampai 14, dan tiga label di atasnya.',
          b('Menit 10.') + ' Baca komentar pertama. Pekerjaannya sudah dimulai.') +
        p('Langkah keempat terlihat remeh, padahal itulah yang mengubah angka menakutkan menjadi daftar kosong yang menunggu diisi. Tanganmu punya tugas, dan perhatianmu ikut ke sana.') },
      { id: 'beda', title: 'Bandingkan isinya, setelah dibaca', body:
        p('Begitu selesai memilah, letakkan daftar ini di samping daftar bulan lalu. Ada tiga kemungkinan.') +
        table(['Yang terlihat', 'Kemungkinan artinya'],
          ['Masalahnya baru semua', 'Kamu memperbaiki yang lama dan mencoba hal yang lebih sulit'],
          ['Satu masalah lama muncul lagi', 'Ada kebiasaan yang perlu dipasangi pengingat'],
          ['Hampir semuanya sama', 'Komentar dulu dikerjakan tanpa sempat dipahami']) +
        p('Baris pertama sering luput dirayakan. Empat belas komentar tentang aturan jadwal bentrok menunjukkan bahwa kamu sekarang dipercaya mengerjakan jadwal bentrok. Bulan lalu kamu masih mengerjakan satu kolom angka.',
          'Untuk baris ketiga, jangan mengulang cara yang sama. Pilih satu masalah saja, dan minta pemeriksa menjelaskannya sambil duduk bersama.') },
      { id: 'cepat', title: 'Mengukur jarak antara getar dan langkah pertama', body:
        p('Kalau kamu ingin bukti bahwa ada yang berubah, jangan mengukur rasa cemasnya. Ukur jaraknya: berapa lama dari getar pertama sampai kamu melakukan hal yang berguna. Bulan lalu mungkin semalaman. Hari ini mungkin empat puluh menit, sudah termasuk makan.') +
        fig('Yang memendek adalah bagian tengahnya', 'Rasa kagetnya tetap ada di kedua baris.',
          row(node('Bulan lalu: kaget', ''), arr('semalam'), node('Membaca dengan tenang', '')),
          row(node('Hari ini: kaget', ''), arr('40 menit'), node('Membaca dengan tenang', '', true))) +
        p('Jarak itu mungkin akan memendek lagi, pelan-pelan. Bisa juga melompat panjang pada hari yang buruk, dan itu tidak menghapus kemajuan sebelumnya. Kalau suka, tulis angkanya di pojok kertas setiap kali ada review yang ramai. Setelah beberapa lembar, kamu punya bukti yang lebih bisa dipercaya daripada perasaanmu siang ini.') },
      { id: 'jujur', title: 'Kalau rasanya tidak pernah berkurang', body:
        p('Beberapa bulan adalah waktu yang wajar untuk terbiasa. Kalau setelah itu setiap getar masih merusak harimu, periksa sekelilingnya. Apakah komentarnya memang kasar? Apakah kesalahan dipakai sebagai bahan candaan di rapat? Mungkin tubuhmu sedang membaca sesuatu dengan benar.',
          'Bicarakan dengan orang yang kamu percaya, di dalam atau di luar tim. Dan kalau komentarnya baik-baik saja tetapi cemasnya meluas sampai mengganggu tidur atau pekerjaan lain, menemui tenaga profesional adalah langkah yang masuk akal. Untuk hari ini, makananmu masih hangat.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w44-33-angka-yang-bisa-dikerjakan',
    title: 'Pilih Angka yang Bisa Kamu Kerjakan',
    excerpt: 'Dua puluh komentar dan tiga masalah menggambarkan review yang sama. Hanya satu di antaranya yang memberi tahu apa yang harus dilakukan besok pagi.',
    tags: ['Cara berpikir', 'Code review'],
    lead: 'Atasanmu bertanya bagaimana reviewnya. Kamu bisa menjawab “dua puluh komentar” atau “tiga masalah, dua sudah selesai”. Coba bayangkan wajahnya setelah masing-masing jawaban.',
    sections: [
      { id: 'prinsip', title: 'Dua jenis angka', body:
        p('Ada angka yang menggambarkan keramaian, dan ada angka yang menggambarkan pekerjaan. Keduanya bisa benar pada saat yang sama. Bedanya baru terasa ketika kamu bertanya: lalu apa?',
          'Prinsipnya: ' + b('bawa pulang angka yang setiap satuannya bisa diselesaikan.') + ' Kamu bisa menyelesaikan satu masalah. Kamu tidak bisa “menyelesaikan” satu per dua puluh dari rasa takut.') +
        table(['Yang dihitung', 'Pertanyaan “lalu apa?”'],
          ['20 komentar', 'Tidak ada jawaban yang jelas'],
          ['3 masalah', 'Mulai dari yang merugikan pengguna'],
          ['4 pertanyaan', 'Balas sebelum membongkar kode'],
          ['9 kerapian', 'Sekali jalan di akhir'],
          ['1 pujian', 'Jangan ubah bagian itu']) },
      { id: 'kenapa', title: 'Kenapa angka besar begitu menarik', body:
        p('Angka keramaian tersedia tanpa usaha. Lonceng menampilkannya, dan kamu tidak perlu membaca apa pun. Angka masalah harus dibuat sendiri dengan membaca, memilah, dan menggabungkan. Pikiran yang lelah mengambil yang tersedia.',
          'Angka besar juga cocok untuk bercerita. “Dua puluh komentar di kode pertama” langsung mendapat simpati. “Tiga masalah” terdengar seperti hari kerja biasa, dan sebenarnya memang begitu.') },
      { id: 'lain', title: 'Hal yang sama di luar kode', body:
        p('Pengurus masjid membuka kotak saran setelah bulan puasa. Isinya 46 kertas, dan ia pulang dengan kepala berat. Setelah dibaca, 21 kertas membahas pengeras suara yang pecah di saf belakang, 12 membahas sandal yang tertukar, 8 berisi ucapan terima kasih, dan 5 macam-macam. Angka ini contoh, dan pengurus mana pun akan mengenalinya.',
          'Yang harus dikerjakan besok ada dua: memperbaiki satu pengeras suara dan menambah rak sandal. Angka 46 tetap berguna. Ia menunjukkan bahwa jemaah masih peduli.') },
      { id: 'tiga', title: 'Mengubah angka ramai menjadi angka kerja', body:
        fig('Tiga pertanyaan berurutan', 'Berhenti begitu kamu punya angka yang bisa dikerjakan.',
          row(ask('Isinya apa saja?'), arr('baca'), ask('Mana yang sama?'), arr('gabung'), ask('Mana yang meminta tindakan?'), arr('pilih'), node('Angka kerja', 'beberapa hal bernama', true))) +
        p('Kata “bernama” di kotak terakhir penting. Kalau kamu berkata “ada tiga masalah” dan tidak bisa menyebut ketiganya, kamu baru mengganti satu angka kabur dengan angka kabur yang lebih kecil.') },
      { id: 'kabar', title: 'Mengubah cara kamu mengabarkan', body:
        p('Angka yang kamu pilih juga membentuk cara orang lain memahami pekerjaanmu.') +
        quote('“Reviewnya ramai, ada dua puluh komentar.”',
          '“Dari review ada tiga masalah. Yang terbesar cara menyimpan nominal, butuh sehari. Dua lainnya selesai sore ini.”') +
        p('Dengan kalimat pertama, atasanmu hanya bisa ikut khawatir. Dengan kalimat kedua, ia bisa menggeser jadwal, menawarkan bantuan, atau berkata bahwa satu hari itu tidak masalah. Kabar yang baik memberi orang sesuatu untuk diputuskan.') },
      { id: 'tengah', title: 'Angka yang berubah selama bekerja', body:
        p('Angka kerja punya kelebihan lain: ia turun dengan cara yang jujur. Ketika cara menyimpan nominal selesai diganti, tiga masalah menjadi dua, dan kamu tahu persis apa yang berubah bagi donatur.',
          'Angka komentar turun dengan cara yang menyesatkan. Merapikan sembilan spasi menurunkannya hampir separuh dalam setengah jam, padahal aplikasinya sama berbahayanya dengan tadi pagi. Kalau kamu memakai angka itu sebagai ukuran kemajuan, kamu akan tertarik mengerjakan yang paling murah.') +
        vs('Setengah jam yang sama', 'Angka ramai', 'Angka kerja',
          ['20 menjadi 11', '3 tetap 3'],
          ['Terasa hampir selesai', 'Terlihat bahwa yang berat belum disentuh'],
          ['Mengundang spasi berikutnya', 'Mengundang masalah berikutnya']) +
        p('Sesekali angkanya juga naik. Saat memperbaiki pesan gagal, kamu mungkin menemukan masalah keempat yang tidak ditandai siapa pun. Tambahkan saja. Daftar yang jujur boleh bertambah panjang di tengah jalan, dan kamu lebih baik mengetahuinya sekarang daripada dari keluhan donatur.') },
      { id: 'batas', title: 'Saat angka ramai layak dilihat', body:
        p('Jumlah komentar tetap punya kegunaan kalau dilihat sebagai pola. Naik tajam pada satu berkas mungkin berarti berkas itu sulit dipahami siapa pun. Selalu tinggi pada perubahan besar mungkin berarti perubahannya perlu dipotong. Selalu nol selama berbulan-bulan mungkin berarti tidak ada yang sungguh-sungguh membaca.',
          'Hati-hati juga dengan arah sebaliknya. “Cuma tiga masalah” bisa dipakai untuk mengecilkan sesuatu yang gawat. Satu masalah yang membocorkan data pelanggan jauh lebih berat daripada tiga puluh komentar tentang nama. Setelah menghitung, tetap tanyakan siapa yang terkena.') },
      { id: 'coba', title: 'Coba pada angka yang sedang mengganggumu', body:
        p('Mungkin hari ini ada angka lain yang membuatmu berat: 63 pesan belum dibaca, 11 tugas terbuka, 4 halaman revisi. Ambil satu, lalu ajukan ketiga pertanyaan tadi dan tulis hasilnya dalam satu kalimat: “Dari [angka], yang harus kukerjakan adalah [nama-namanya].”',
          'Kalau kalimatnya tetap panjang, kamu punya pekerjaan yang memang banyak, dan itu bahan yang jelas untuk dibicarakan dengan orang yang membagi tugas. Kalau ternyata pendek, kamu baru saja mendapatkan kembali sebagian harimu.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w44-34-semua-kritik-harus-lapang-dada',
    title: 'Mitos: “Semua Kritik Harus Diterima dengan Lapang Dada”',
    excerpt: 'Komentar tentang kode layak dibaca dengan kepala dingin. Kalimat yang merendahkan orangnya tidak berutang hikmah apa pun. Cara membedakan dan menanganinya.',
    tags: ['Kerja tim', 'Kesehatan kerja'],
    lead: '“Begini saja tidak bisa.” Kamu membacanya berkali-kali untuk mencari pelajaran yang mungkin tersembunyi di sana. Setelah lama mencari, wajar kalau kamu menemukan bahwa tidak ada.',
    sections: [
      { id: 'masuk-akal', title: 'Dari mana nasihat ini datang', body:
        p('Nasihatnya lahir dari niat baik. Orang yang menolak semua masukan sulit berkembang, dan menahan diri sebelum membalas sering menyelamatkan hubungan. Kamu mungkin sudah merasakannya sendiri: komentar yang mula-mula terdengar ketus ternyata berisi peringatan penting.',
          'Masalahnya ada pada kata “semua”. Dengan kata itu, orang yang direndahkan mendapat tugas tambahan. Ia harus menerima kalimatnya, mencari hikmahnya, lalu merasa bersalah kalau masih sakit hati.') },
      { id: 'uji', title: 'Satu pertanyaan pembeda', body:
        p('Ujiannya sederhana: ' + b('apakah ada sesuatu di kalimat ini yang bisa dikerjakan?')) +
        table(['Kalimat', 'Yang bisa dikerjakan', 'Jenisnya'],
          ['“Fungsi ini gagal kalau datanya kosong.”', 'Tangani data kosong', 'Tentang kode'],
          ['“Kok belum ada tesnya?”', 'Tambahkan tes', 'Tentang kode, nadanya pendek'],
          ['“Duh, ini gagal lagi kalau kosong. Capek.”', 'Tangani data kosong', 'Campuran'],
          ['“Begini saja tidak bisa.”', 'Tidak ada', 'Tentang orangnya'],
          ['“Lulusan mana, sih?”', 'Tidak ada', 'Tentang orangnya']) +
        p('Baris kedua sengaja ditaruh di sana. Kalimat pendek dan datar tetap bisa dikerjakan, dan sering kali penulisnya hanya sedang terburu-buru. Jangan memasukkannya ke kelompok bawah karena kurang manis.') },
      { id: 'biaya', title: 'Harga dari menelan semuanya', body:
        receipt('Tagihan “lapang dada” tanpa batas', 'Yang membayar biasanya orang paling baru di ruangan.', 'dibayar pelan-pelan, oleh banyak orang',
          ['Mencari pelajaran yang tidak ada', 'malam yang habis'],
          ['Berhenti bertanya', 'bug yang tidak dilaporkan'],
          ['Meniru cara bicaranya', 'orang baru berikutnya'],
          ['Diam bersama', 'dianggap wajar oleh tim']) +
        p('Pos ketiga paling mudah luput. Orang yang bertahan dengan menelan kalimat kasar sering mengulanginya beberapa tahun kemudian, sambil berkata bahwa ia dulu juga diperlakukan begitu dan baik-baik saja.') },
      { id: 'campuran', title: 'Kalau kalimatnya campuran', body:
        p('Kebanyakan kasus nyata ada di tengah: masalahnya benar, bungkusnya buruk. Pisahkan keduanya.') +
        anatomy('Membongkar satu kalimat campuran', 'Kerjakan nomor dua. Catat nomor satu dan tiga.',
          ['Duh, ini', 'Kekesalan penulisnya. Tidak perlu dibalas.'],
          ['gagal lagi kalau kosong.', 'Informasi tentang kode. Ini yang kamu kerjakan.'],
          ['Capek.', 'Keadaan orangnya. Sekali terjadi, mungkin harinya memang buruk.']) +
        p('Balas hanya bagian yang bisa dikerjakan: “Data kosongnya kutangani siang ini.” Kamu mengambil yang berguna tanpa menyetujui nadanya. Kalau kalimat seperti itu datang sekali dari orang yang biasanya ramah, boleh jadi yang ia perlukan adalah segelas teh.') },
      { id: 'tangani', title: 'Kalau isinya memang hanya merendahkan', body:
        ol(b('Jangan membalas di sana.') + ' Perdebatan di kolom komentar jarang berakhir baik bagi siapa pun.',
          b('Simpan.') + ' Tangkapan layar, tanggal, dan di mana kalimat itu muncul.',
          b('Pilih orang yang tepat.') + ' Ketua tim, atau bagian personalia kalau pelakunya adalah ketua timmu.',
          b('Sampaikan sebagai kejadian.') + ' Bunyinya, akibatnya pada pekerjaanmu, dan apa yang kamu minta.') +
        quote('“Di review hari Selasa ada komentar ‘begini saja tidak bisa’. Tidak ada bagian kode yang disebut, jadi aku tidak tahu harus memperbaiki apa. Boleh dibantu supaya komentarnya soal kodenya saja?”') +
        p('Kamu juga boleh berbicara langsung kepada penulisnya kalau merasa cukup aman: “Kalimat itu membuatku tidak tahu harus mengerjakan apa. Bagian mana yang maksudmu?” Sebagian orang sungguh tidak sadar, dan pertanyaan itu cukup membuat mereka berhenti.') },
      { id: 'sakit', title: 'Boleh tetap sakit hati', body:
        p('Memisahkan isi dari nada tidak membuatmu kebal. Kamu bisa mengerjakan perbaikannya dengan rapi dan tetap merasa kesal sampai malam. Itu reaksi yang wajar terhadap kalimat yang buruk, dan tidak menandakan bahwa kamu kurang dewasa.',
          'Ceritakan kepada orang yang kamu percaya, dengan menyebut bunyi kalimatnya. Orang luar biasanya cepat mengenali mana yang keterlaluan. Kalau tiga orang yang kamu tanyai sama-sama mengernyit, kamu tidak sedang terlalu perasa.') +
        p('Yang perlu dijaga hanya satu: jangan jadikan kalimat itu ukuran kemampuanmu. Penulisnya tidak menunjukkan bukti apa pun di sana.') },
      { id: 'saksi', title: 'Kalau kamu yang melihatnya', body:
        p('Orang yang direndahkan sering paling sulit bersuara. Satu kalimat dari rekan lain bisa mengubah suasana: “Yang perlu diperbaiki bagian mana, ya? Biar bisa langsung dikerjakan.” Kamu tidak menuduh siapa pun, dan percakapannya kembali ke kode.',
          'Setelah itu, kirim pesan pribadi kepada penerimanya. “Aku lihat komentarnya tadi. Itu bukan cara yang wajar.” Ia mungkin sedang mencari hikmah yang tidak ada.') },
      { id: 'benar', title: 'Kapan lapang dada memang diperlukan', body:
        p('Untuk komentar yang tepat, banyak, dan tidak enak dibaca, ya. Untuk pemeriksa yang kaku tetapi selalu menyebut masalahnya, ya. Untuk usul yang mengharuskanmu membongkar hasil kerja dua hari, ya, walaupun napasmu perlu ditarik dulu.',
          'Kejujuran juga berlaku ke arah sini. Tidak semua yang menyakitkan adalah serangan. Kalau kamu menandai sebuah komentar sebagai merendahkan, pastikan kamu sudah mencari bagian yang bisa dikerjakan dan memang tidak menemukannya.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w44-35-sepuluh-menit-setelah-digabungkan',
    title: 'Sepuluh Menit Setelah Kodemu Digabungkan',
    excerpt: 'Review yang selesai biasanya langsung dilupakan. Lima langkah pendek untuk memanen paling banyak tiga pelajaran, dengan contoh dari aplikasi koperasi.',
    tags: ['Belajar', 'Praktik'],
    lead: 'Tanda “sudah digabungkan” terasa seperti garis akhir. Tunda menutup halamannya sepuluh menit, karena semua bahan belajar terbaikmu sedang terkumpul di satu tempat.',
    sections: [
      { id: 'kapan', title: 'Kenapa tepat setelah selesai', body:
        p('Saat review berlangsung, perhatianmu habis untuk memperbaiki. Seminggu kemudian, kamu sudah lupa kenapa sebuah baris diubah. Di antara keduanya ada jendela pendek ketika tekanannya sudah hilang dan ingatannya masih hangat.',
          'Sepuluh menit cukup, dan batas waktunya membantu. Tanpa batas, kegiatan ini mudah berubah menjadi laporan panjang yang tidak pernah kamu buka lagi.',
          'Kalau sepuluh menit itu terasa sulit dicari, tempelkan pada sesuatu yang sudah pasti terjadi. Misalnya, kamu baru boleh memindahkan tiketnya ke kolom Selesai setelah tiga barismu ditulis. Kebiasaan yang menumpang pada kebiasaan lain lebih mudah bertahan daripada pengingat di kalender.') },
      { id: 'langkah', title: 'Lima langkahnya', body:
        ol(b('Buka lagi semua komentarnya (2 menit).') + ' Termasuk yang sudah ditandai selesai.',
          b('Cari yang muncul lebih dari sekali (3 menit).') + ' Kata yang berbeda boleh dihitung sama kalau sebabnya sama.',
          b('Tulis paling banyak tiga pelajaran (3 menit).') + ' Masing-masing satu kalimat.',
          b('Tempel di tempat yang terlihat (1 menit).') + ' Terlihat saat menulis kode, bukan saat membuka folder catatan.',
          b('Pasang waktunya (1 menit).') + ' Kapan kamu akan membacanya lagi? Jawaban terbaik: sebelum mengirim perubahan berikutnya.') },
      { id: 'contoh', title: 'Contoh dari simpan pinjam koperasi', body:
        p('Perubahannya menambahkan jadwal cicilan. Ada sebelas komentar, dan setelah dibaca ulang tersisa lima yang layak dicatat.') +
        table(['Komentar', 'Sebabnya'],
          ['“Kalau tanggal jatuh temponya 31, Februari bagaimana?”', 'Tidak mencoba tanggal ujung'],
          ['“Cicilan terakhir selisih dua rupiah.”', 'Sisa pembagian tidak diatur'],
          ['“Pinjaman nol bulan bisa dibuat.”', 'Tidak mencoba angka ujung'],
          ['“Nama <code>proses()</code> terlalu umum.”', 'Nama tidak menyebut hasil'],
          ['“<code>hitung()</code> ini menghitung apa?”', 'Nama tidak menyebut hasil']) +
        p('Dua sebab muncul lebih dari sekali. Tanggal ujung dan angka ujung sebenarnya satu kebiasaan, yaitu hanya mencoba nilai yang wajar. Sisa pembagian hanya muncul sekali, tetapi menyangkut uang, jadi layak masuk daftar.') +
        pre('1. Coba nilai ujung: 0, 1, terakhir, tanggal 31.\n2. Nama fungsi menyebut hasilnya: jadwalCicilan().\n3. Setiap pembagian uang: siapa menerima sisanya?') },
      { id: 'kalimat', title: 'Menulis pelajaran yang bisa dipakai', body:
        p('Perhatikan bentuk ketiga kalimat itu. Semuanya menyebut tindakan atau pertanyaan yang bisa dijawab saat jarimu di atas papan ketik.') +
        vs('Dari penyesalan menjadi alat', 'Sulit dipakai', 'Bisa dipakai',
          ['Harus lebih teliti', 'Coba 0, 1, dan nilai terakhir'],
          ['Penamaan diperbaiki', 'Nama fungsi menyebut hasilnya'],
          ['Hati-hati soal uang', 'Siapa menerima sisa pembagiannya?']) +
        p('Ujilah dengan membayangkan dirimu bulan depan, sedang lelah dan ingin segera mengirim. Kalau kalimatnya tidak memberi tahu apa yang harus dilakukan orang itu, tulis ulang.') },
      { id: 'tempel', title: 'Tempat yang benar-benar terlihat', body:
        ul('Kertas kecil di bingkai layar, setinggi mata.',
          'Baris teratas pada template deskripsi perubahanmu sendiri.',
          'Berkas catatan yang selalu terbuka di editor.',
          'Kalau pelajarannya bisa diperiksa mesin, jadikan aturan otomatis dan hapus dari kertas.') +
        p('Pilihan terakhir adalah nasib terbaik untuk sebuah pelajaran. Spasi, impor yang tidak dipakai, dan panjang baris tidak perlu diingat oleh manusia.') },
      { id: 'baik', title: 'Sisakan satu baris untuk yang berhasil', body:
        p('Selama membaca ulang, kamu mungkin menemukan komentar seperti “penjelasan bunganya mudah dimengerti”. Jangan dilompati. Tulis di balik kertas: apa yang kamu lakukan sehingga hasilnya begitu? Mungkin kamu membacakannya dulu kepada seorang anggota koperasi.',
          'Baris itu tidak termasuk tiga pelajaran tadi, karena tidak meminta perubahan. Gunanya untuk diulang dengan sengaja. Kebiasaan baik yang tidak kamu sadari mudah hilang saat tenggat berikutnya menyempit.') },
      { id: 'ganti', title: 'Mencoret dan mengganti', body:
        cycle('Umur sebuah pelajaran', 'Kertasnya tetap tiga baris, isinya berganti.', '3 baris',
          ['Baca', 'sebelum mengirim perubahan.'],
          ['Periksa', 'kodemu dengan ketiganya.'],
          ['Lihat', 'apakah komentar serupa masih datang.'],
          ['Coret', 'yang sudah jadi kebiasaan, lalu isi dari review terbaru.']) +
        p('Sebuah pelajaran boleh dicoret kalau kamu melakukannya tanpa membaca kertasnya. Kalau tiga bulan berlalu dan barisnya masih sama, mungkin kalimatnya kurang jelas, atau kamu belum sungguh setuju dengannya. Tanyakan lagi alasannya kepada pemeriksa.') },
      { id: 'periksa', title: 'Sebelum menutup halaman', body:
        checks('Panennya selesai kalau',
          'Semua komentar sudah kubaca ulang, termasuk yang kecil.',
          'Pelajarannya paling banyak tiga.',
          'Setiap kalimat menyebut tindakan atau pertanyaan.',
          'Kertasnya terlihat dari tempatku mengetik.',
          'Yang bisa diperiksa mesin sudah kuusulkan jadi aturan.') +
        p('Kalau reviewnya hanya berisi satu komentar tentang salah ketik, tidak ada yang perlu dipanen. Tutup halamannya, dan pulanglah lebih awal sepuluh menit. Simpan kebiasaan ini untuk review yang membuatmu berpikir, karena di sanalah bahannya.',
          'Kalau timmu bekerja berpasangan, coba bandingkan kertas kalian sebulan sekali. Baris yang sama di dua kertas pantas menjadi kesepakatan tim.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w44-36-komentar-yang-masih-kamu-ikuti',
    title: 'Satu Komentar yang Masih Kamu Ikuti Sampai Hari Ini',
    excerpt: 'Dari ratusan masukan, biasanya hanya beberapa yang menetap di tangan. Telusuri mana milikmu, kenapa ia bertahan, dan siapa yang sebaiknya kamu beri tahu.',
    tags: ['Refleksi', 'Belajar'],
    lead: 'Ada suara kecil yang muncul setiap kali kamu hendak menulis sesuatu dengan cara tertentu. Kalau didengarkan baik-baik, suara itu milik seseorang yang pernah membaca kodemu.',
    sections: [
      { id: 'temukan', title: 'Temukan suaranya', body:
        p('Kamu mungkin tidak langsung ingat komentarnya. Mulailah dari kebiasaan. Apa yang selalu kamu lakukan sebelum mengirim perubahan, dan sejak kapan? Apa yang membuatmu gatal kalau melihatnya di kode orang lain?',
          'Dari sana mundurlah pelan-pelan. Siapa yang pertama kali menunjukkannya kepadamu? Tulis bunyinya, perannya, dan kira-kira kapan. Cukup “rekan yang duduk di dekat jendela, tahun pertama”.') +
        table(['Kebiasaan sekarang', 'Komentar yang mungkin jadi asalnya'],
          ['Selalu mencoba akun kosong', '“Kalau belum punya data, tampilannya apa?”'],
          ['Memecah perubahan jadi kecil', '“Aku tidak sanggup membaca 900 baris.”'],
          ['Menulis alasan di deskripsi', '“Kenapa ini diubah? Tidak ada di tiket.”'],
          ['Bertanya sebelum menghapus', '“Yang itu masih dipakai laporan bulanan.”']) },
      { id: 'kenapa', title: 'Kenapa yang ini bertahan?', body:
        p('Kamu menerima banyak komentar lain yang sama benarnya, dan sebagian besar sudah hilang. Beri titik pada hal yang membuat yang satu ini menetap. Contoh di bawah hanya cara mengisinya.') +
        dots('Yang membuat sebuah komentar menetap', 'Isi dengan komentarmu sendiri.',
          ['Ada alasannya', 5, 'Kamu paham apa yang bisa terjadi.'],
          ['Datang tepat waktu', 4, 'Kamu baru saja mengalaminya.'],
          ['Orangnya kamu hormati', 3, 'Ia melakukannya sendiri.'],
          ['Kalimatnya pendek', 3, 'Mudah diulang di kepala.'],
          ['Rasanya memalukan', 2, 'Diingat, belum tentu dipahami.']) +
        p('Perhatikan baris terakhir. Rasa malu memang membuat sesuatu diingat, tetapi yang tersimpan sering kali rasa takutnya. Kalau titik terbanyakmu di sana, coba periksa apakah kamu mengikuti komentar itu karena setuju atau karena tidak mau mengalaminya lagi.') },
      { id: 'masih', title: 'Apakah ia masih benar?', body:
        p('Kebiasaan yang baik bisa kedaluwarsa. Komentar “jangan pakai fitur itu, belum stabil” mungkin tepat beberapa tahun lalu dan sekarang hanya menghambat. Ajukan tiga pertanyaan:') +
        ul(b('Aku tahu alasannya?') + ' Kalau ya, kamu bisa menilai sendiri kapan ia berlaku. Kalau tidak, kamu sedang menaati sebuah kalimat.',
          b('Kapan terakhir kali ia menolongku?') + ' Sulit menjawabnya berarti saatnya diperiksa.',
          b('Pernahkah aku memaksakannya kepada orang lain?') + ' Kebiasaan yang diwariskan tanpa alasan akan menjadi teka-teki bagi penerimanya.') +
        p('Hasilnya boleh berupa keputusan untuk berhenti. Melepas kebiasaan karena sudah mengerti adalah tanda belajar yang sama baiknya dengan memulainya.') },
      { id: 'cerita', title: 'Lihat bentuk kalimatnya', body:
        p('Ambil lagi bunyi komentar tadi, lalu bandingkan dengan komentar yang biasa kamu tulis untuk orang lain. Kalimat yang menetap sering berbentuk pertanyaan tentang seseorang: “Kalau ibu-ibu yang memakainya sambil menggendong anak, tombolnya kejangkau?” Setelah itu kamu tidak bisa lagi melihat tombol kecil dengan cara yang sama.') +
        chat('Bedanya menyuruh dan menitipkan', 'Yang kedua terbawa sampai ke proyek lain.',
          { who: 'Menyuruh', text: 'Tombolnya dibesarkan.' },
          { who: 'Menitipkan', text: 'Bayangkan yang menekan sedang berdiri di bus. Kena tidak?' }) },
      { id: 'tolak', title: 'Dan yang dulu kamu bantah', body:
        p('Ada jenis komentar lain yang layak dicari: yang waktu itu kamu tolak, lalu diam-diam kamu lakukan juga. Mungkin kamu berdebat soal menulis tes, menang, dan enam bulan kemudian menulis tes tanpa ada yang menyuruh.',
          'Tanyakan apa yang mengubahmu. Biasanya sebuah kejadian, dan jarang sekali sebuah argumen. Mengingatnya membuatmu lebih sabar ketika orang lain menolak saranmu hari ini. Kalimatmu mungkin sedang menunggu kejadiannya. Kalau kejadian itu datang, tahan keinginan untuk berkata “kan sudah kubilang”, dan tawarkan bantuan saja.') },
      { id: 'warisan', title: 'Komentar mana yang sedang kamu wariskan?', body:
        p('Mungkin ada orang yang akan mengingat satu kalimat darimu lima tahun lagi. Buka dua atau tiga review terakhir yang kamu tulis. Kalau hanya satu kalimat yang boleh bertahan dari sana, mana yang kamu pilih?',
          'Kalau semuanya soal spasi, kamu belum menitipkan apa-apa, dan itu mudah diperbaiki. Pada review berikutnya, pilih satu hal yang benar-benar kamu pedulikan, lalu tulis alasannya dalam satu kalimat tambahan.') },
      { id: 'tidak-ada', title: 'Kalau tidak ada yang kamu ingat', body:
        p('Itu bisa berarti beberapa hal. Mungkin masukan yang kamu terima selama ini hanya perintah tanpa alasan. Mungkin kebiasaanmu datang dari tempat lain, misalnya dari bug yang menyakitkan, video, atau ibu yang tidak pernah membiarkan pekerjaan setengah selesai. Mungkin juga kamu belum punya orang yang membaca pekerjaanmu dengan sungguh-sungguh.',
          'Kalau yang terakhir, mintalah. “Boleh baca bagian ini dan beri tahu satu hal yang menurutmu paling perlu kupelajari?” Meminta satu hal membuat orang memilih yang terpenting, dan itulah jenis komentar yang biasanya menetap.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Kabari orangnya, kalau masih bisa dihubungi. Tidak perlu panjang:') +
        quote('“Dulu kamu pernah menulis ‘[komentarnya]’ di kodeku. Sampai sekarang masih kulakukan, terakhir [kapan]. Makasih ya.”') +
        p('Ia mungkin tidak ingat. Baginya itu satu dari puluhan komentar pada sore yang biasa. Pesanmu akan memberitahunya bahwa yang ia tulis sambil minum teh itu ternyata sampai jauh.') },
    ],
  },
];
