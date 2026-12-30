import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, range, receipt, anatomy, fig, node, arr, row, loop } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w45-25-setengah-jam-sebelum-membalas',
    title: 'Setengah Jam yang Menyelamatkan Balasanmu',
    excerpt: 'Balasan pertama untuk sebuah kritik biasanya membela diri. Jeda pendek memberimu waktu memeriksa barisnya, asalkan jeda itu punya batas.',
    tags: ['Code review', 'Komunikasi'],
    lead: 'Kamu tidak perlu menahan rasa kesal sampai hilang. Kamu hanya perlu menunda satu tombol sampai sempat melihat barisnya.',
    sections: [
      { id: 'jari', title: 'Menghitung jam dengan jari', body:
        p('Pukul satu siang, kamu akhirnya membuka fungsi yang tadi pagi dikomentari “ini kurang tepat”. Aplikasinya membantu orang menabung setiap hari, dan fungsi itu menghitung sudah berapa hari berturut-turut seseorang menabung.',
          'Di tengah fungsi ada tanggal yang diambil dalam UTC, waktu acuan dunia. Jam di Jakarta tujuh jam lebih maju. Kamu mulai menghitung dengan jari.') +
        table(['Menabung (WIB)', 'Waktu UTC', 'Tercatat hari'],
          ['Senin 19.00', 'Senin 12.00', 'Senin'],
          ['Selasa 05.30', 'Senin 22.30', 'Senin'],
          ['Rabu 19.00', 'Rabu 12.00', 'Rabu']) +
        p('Orang itu menabung tiga hari berturut-turut. Menurut kodemu ia melewatkan Selasa, dan hitungannya kembali ke awal. Rekanmu benar. Kodenya memang kurang tepat.',
          'Lalu kamu teringat balasan yang kamu ketik pagi tadi dan belum sempat terkirim: “Sudah kuuji berkali-kali dan jalan.”') },
      { id: 'pertama', title: 'Untuk siapa balasan pertama ditulis', body:
        p('Kalimat itu jujur. Kamu memang sudah mengujinya. Tetapi perhatikan apa yang ia kerjakan: ia menjelaskan usahamu, sedangkan rekanmu sedang membicarakan hasil. Ia menutup pembicaraan tepat di tempat yang perlu dibuka.',
          'Balasan yang lahir di menit pertama punya tugas melindungi. Wajar, karena rasa terancam datang lebih cepat daripada pemeriksaan. Untuk membaca “kurang tepat” kamu butuh satu detik. Untuk menemukan tanggal UTC di tengah dua ratus baris kamu butuh lebih lama. Kalau balasannya dikirim di antara dua waktu itu, isinya pasti berasal dari perasaan, sebab faktanya belum ada.') +
        vs('Draf yang sama, setelah barisnya dilihat', 'Balasan pagi', 'Balasan siang',
          ['“Sudah kuuji berkali-kali dan jalan.”', '“Maksudnya soal tanggal UTC di baris 40?”'],
          ['Membahas penulisnya', 'Membahas satu baris'],
          ['Mengajak berdebat', 'Mengajak memastikan'],
          ['Harus ditarik kalau ternyata salah', 'Tetap berguna walaupun dugaannya meleset']) },
      { id: 'jeda', title: 'Yang bekerja selama jeda', body:
        p('Menunggu saja tidak memperbaiki apa pun. Kalau setengah jam itu dipakai untuk mengulang komentarnya di kepala, kamu akan kembali dengan balasan yang lebih tajam. Jeda berguna karena memberi tempat bagi dua hal.',
          'Pertama, perhatianmu berpindah. Mengerjakan sesuatu yang lain, meski kecil, membuat komentar itu berhenti menjadi satu-satunya hal di harimu. Kedua, kamu sempat membuka barisnya. Di situlah dugaan bertemu dengan kode.') +
        fig('Draf, jeda, baris, kirim', 'Langkah yang disorot sering dilewati, padahal di sanalah isi balasanmu berubah.',
          row(node('Tulis draf', 'Di catatan'), arr(), node('Kerjakan lain', '30 menit'), arr(), node('Buka barisnya', 'Cari kasusnya', true), arr(), node('Kirim', 'Satu maksud'))) +
        p('Draf tetap perlu ditulis. Kalimat yang disimpan di kepala akan terus minta diulang supaya tidak lupa. Begitu sudah tertulis, ia bisa ditinggal.',
          'Selama memeriksa, bawa satu pertanyaan: keadaan apa yang membuat komentar ini benar? Pertanyaan itu mengarahkan matamu ke kasus yang belum dicoba. Kalau kamu bertanya “apakah aku salah?”, matamu akan sibuk mencari alasan untuk menjawab tidak.') },
      { id: 'harga', title: 'Menunggu juga ada harganya', body:
        p('Dalam contoh ini, setengah hari lewat sebelum satu pertanyaan pendek terkirim. Fiturnya masuk sehari lebih lambat. Rekanmu mungkin sudah berpindah pekerjaan dan harus mengingat ulang apa yang ia maksud.',
          'Diam yang panjang juga mengirim pesan. Orang yang menulis komentar bisa mengira kamu tersinggung, tidak membaca, atau tidak peduli. Sekarang ada dua orang yang menebak isi kepala satu sama lain.',
          'Karena itu, jedanya perlu batas yang tegas. Setengah jam cukup untuk sebagian besar komentar. Kalau sesudahnya kamu sudah mengerti, balas. Kalau masih bingung, kebingungan itu sendiri yang dikirim, dalam bentuk satu pertanyaan.') },
      { id: 'kirim', title: 'Isi balasan yang akhirnya terkirim', body:
        anatomy('Tiga bagian, tiga tugas', 'Bagian ketiga boleh dihilangkan kalau hubungan kalian belum cukup dekat.',
          ['Maksudnya soal tanggal UTC di baris 40?', 'Menunjuk tempat yang bisa diperiksa berdua.'],
          ['Kalau iya, kuubah ke zona waktu pengguna.', 'Menyebut tindakan yang siap kamu ambil.'],
          ['Lain kali tolong sebut kasusnya ya, tadi aku sempat menebak-nebak.', 'Meminta perbaikan cara, tanpa menuduh.']) +
        p('Bagian terakhir itu penting. Mengakui bahwa kodemu keliru tidak mewajibkanmu berpura-pura komentarnya sudah bagus. Dua hal bisa benar sekaligus: tanggalnya salah, dan komentarnya terlalu pendek. Setelah kamu tenang, keduanya bisa disebut dalam satu napas.',
          'Bisa saja jawabannya datang sepuluh menit kemudian: ia mengetik dari ponsel sambil turun dari kereta, dan meminta maaf.') },
      { id: 'batas', title: 'Kapan langsung membalas saja', body:
        ul('Komentarnya tidak menimbulkan rasa apa-apa. Salah ketik cukup dibetulkan.',
          'Ada yang sedang rusak di tangan pengguna. Balas “kulihat sekarang”, lalu benar-benar lihat.',
          'Rekanmu menunggu supaya bisa melanjutkan. Kabari dulu: “Kubaca, setengah jam lagi kujawab.”') +
        p('Untuk sisanya, mulailah dari komentar berikutnya yang membuat rahangmu mengeras. Ketik balasannya di catatan, pasang pengingat, dan buka barisnya sebelum membuka lagi drafmu. Siapa tahu jarimu juga berhenti di hitungan ketujuh.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w45-26-draf-yang-belum-terkirim-di-halte',
    title: 'Bus Datang Sebelum Kamu Sempat Menekan Kirim',
    excerpt: 'Balasan membela diri sudah selesai diketik, lalu sesuatu menyela. Kenali momen itu, dan pakai selaannya untuk memeriksa sebelum kalimatnya pergi.',
    tags: ['Komunikasi', 'Emosi'],
    lead: 'Kadang yang menyelamatkan hubungan kerjamu adalah bus yang datang tepat waktu.',
    sections: [
      { id: 'halte', title: 'Jempol di atas tombol', body:
        p('Kamu berdiri di halte dengan ponsel di tangan. Seorang rekan bilang perhitungan jadwal kelas senam yang kamu buat kurang tepat. Kamu sudah mengetik jawabannya, membaca ulang sekali, dan merasa kalimat itu adil. Bahkan sopan.') +
        chat('Kotak balasan, pukul tujuh pagi', 'Baris terakhir masih berupa draf. Belum ada yang bisa melihatnya selain kamu.',
          { who: 'Rekan', text: 'Ini kurang tepat.' },
          { who: 'Draf kamu', text: 'Sudah kuuji berkali-kali dan jalan.', me: true }) +
        p('Bus berhenti, pintunya terbuka, orang-orang mendorong naik. Kamu memasukkan ponsel ke saku. Siangnya, sambil menghitung pukul berapa kelas setengah enam pagi menurut jam server, kamu berhenti di jari ketujuh. Lalu kamu membuka draf itu lagi.') },
      { id: 'mendesak', title: 'Mengapa rasanya harus sekarang', body:
        p('Saat mengetik di halte, balasan itu terasa mendesak. Padahal tidak ada yang menunggu. Rekanmu mungkin masih di jalan, sama sepertimu. Fiturnya juga tidak akan rilis sebelum kamu sampai kantor.',
          'Yang mendesak adalah rasa tidak nyamannya. Selama komentar itu berdiri tanpa jawaban, ada bagian darimu yang merasa sedang dinilai di depan umum. Mengirim sesuatu terasa seperti menutup jendela yang membiarkan angin masuk.',
          'Ada satu hal lagi. Pagi itu kamu belum punya bahan lain untuk dikerjakan. Laptop masih di dalam tas, kodenya tidak bisa dibuka, dan satu-satunya yang tersedia di tanganmu adalah kotak balasan. Orang mudah melakukan hal yang kebetulan bisa ia lakukan.',
          'Lega itu nyata, tetapi umurnya pendek. Begitu terkirim, kamu mulai menunggu reaksinya, dan sekarang ada kalimat yang harus kamu pertahankan. Orang cenderung membela apa yang sudah ia ucapkan di depan orang lain. Kalau siangnya kamu menemukan bahwa komentarnya benar, kamu punya dua pekerjaan: memperbaiki kode, dan menarik kalimat.') },
      { id: 'tanda', title: 'Tanda drafmu sedang membela diri', body:
        ul('Ada kata “sudah” di awal kalimat: sudah kuuji, sudah kubaca, sudah sesuai permintaan.',
          'Kamu menyebut berapa lama kamu mengerjakannya.',
          'Kamu belum membuka lagi baris yang dikomentari sejak membaca komentarnya.',
          'Kamu membayangkan wajah penerimanya saat membaca, dan bayangan itu agak menyenangkan.',
          'Kalimatnya tidak meminta apa pun. Setelah dibaca, rekanmu tidak punya hal yang bisa ia lakukan.') +
        p('Tanda ketiga paling mudah diperiksa. Pertanyaannya hanya bisa dijawab ya atau belum, dan kalau belum, berarti kamu sedang menjawab sesuatu yang belum kamu lihat.') },
      { id: 'sepuluh', title: 'Buat “bus” sendiri dalam sepuluh menit', body:
        p('Kamu tidak bisa mengandalkan bus setiap kali. Tetapi kamu bisa membuat selaannya sendiri.') +
        story('Sepuluh menit pertama', 'Waktunya perkiraan. Urutannya yang penting: pindahkan, gerak, periksa.',
          { at: 'Menit 0', title: 'Pindahkan drafnya', text: 'Potong dari kotak balasan, tempel ke catatan. Sekarang tidak bisa terkirim tanpa sengaja.' },
          { at: 'Menit 2', title: 'Berdiri', text: 'Isi botol minum, naik tangga, atau rapikan meja. Biarkan badan ikut turun.' },
          { at: 'Menit 5', title: 'Buka barisnya', text: 'Baca kodenya saja. Komentarnya sudah kamu hafal.', tag: 'inti' },
          { at: 'Menit 8', title: 'Coba satu kasus aneh', text: 'Data kosong, jam pagi buta, atau angka nol.' },
          { at: 'Menit 10', title: 'Putuskan', text: 'Mengerti, kirim. Belum, simpan dulu sampai jeda selesai.', mood: 'up' }) +
        p('Memindahkan draf ke catatan tampak sepele, tetapi ada gunanya. Di beberapa aplikasi, tombol Enter langsung mengirim pesan. Kalimat yang masih mentah sebaiknya disimpan di tempat yang tidak punya tombol Kirim sama sekali.') },
      { id: 'draf', title: 'Nasib draf itu sekarang', body:
        p('Sesudah melihat bahwa kelas pukul setengah enam pagi tercatat sebagai hari sebelumnya, coba baca lagi drafmu. “Sudah kuuji berkali-kali dan jalan.” Kalimat itu sekarang terlihat seperti foto lama: kamu tahu siapa yang ada di sana dan mengapa wajahnya begitu.',
          'Jangan memarahi dirimu karena pernah menulisnya. Draf itu sudah menunaikan tugasnya, yaitu mengeluarkan kesal dari kepala ke tempat yang aman. Hapus, lalu tulis yang baru dari apa yang kamu temukan: “Kelas pagi tercatat di hari yang salah, ya? Kalau itu maksudnya, kubetulkan siang ini.”',
          'Kalau ternyata kamu sudah memeriksa dan kodemu benar, drafnya juga berubah. Sekarang kamu bisa menyertakan kasus yang kamu coba beserta hasilnya. Itu jauh lebih kuat daripada “sudah kuuji”. Misalnya: “Kucoba kelas 05.30 dan 23.45, dua-duanya masuk hari yang benar. Ada kasus lain yang kamu lihat?”') },
      { id: 'telanjur', title: 'Kalau sudah telanjur terkirim', body:
        p('Tidak setiap pagi ada bus. Kalau balasan pertamamu sudah sampai dan belakangan kamu tahu ia keliru, satu kalimat susulan sudah cukup:') +
        quote('“Aku balas terlalu cepat tadi. Sudah kulihat lagi, kelas paginya memang salah hari. Kuperbaiki sekarang.”') +
        p('Tidak perlu permintaan maaf tiga paragraf, dan jangan diam-diam menghapus pesan lamanya kalau orang lain sudah membalas. Rekanmu akan melihat orang yang bisa berubah pikiran setelah memeriksa, dan itu kesan yang jauh lebih awet daripada satu balasan pagi hari.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w45-27-tulis-cepat-kirim-nanti',
    title: 'Tulis Secepatnya, Kirim Belakangan',
    excerpt: 'Menulis dan mengirim adalah dua tindakan dengan tujuan berbeda. Memisahkan keduanya membuat balasanmu lebih pendek, lebih tepat, dan jarang disesali.',
    tags: ['Komunikasi', 'Kebiasaan'],
    lead: 'Tombol Kirim membuat dua pekerjaan terasa seperti satu. Kamu selesai menulis, lalu jempol otomatis bergerak ke pojok kanan.',
    sections: [
      { id: 'dua', title: 'Dua pekerjaan dalam satu gerakan', body:
        p('Pada zaman surat, menulis dan mengirim terpisah oleh jarak. Ada amplop, ada perangko, ada jalan ke kantor pos. Di setiap perhentian orang bisa berubah pikiran. Aplikasi pesan menghapus semua perhentian itu, dan itu biasanya menyenangkan, kecuali saat kamu sedang kesal.',
          'Padahal tujuan keduanya berlainan. Menulis menolongmu: isi kepala jadi terlihat, perasaan dapat tempat. Mengirim menolong orang lain: ia mendapat sesuatu yang bisa dipakai. Tulisan yang baik untuk tujuan pertama sering buruk untuk tujuan kedua.') +
        table(['', 'Menulis', 'Mengirim'],
          ['Untuk siapa', 'Dirimu', 'Penerimanya'],
          ['Waktu terbaik', 'Segera, selagi hangat', 'Setelah memeriksa'],
          ['Ukuran berhasil', 'Kepalamu lebih ringan', 'Ia tahu harus berbuat apa'],
          ['Boleh berantakan?', 'Boleh sekali', 'Sebaiknya tidak']) },
      { id: 'mengapa', title: 'Mengapa pemisahan ini berhasil', body:
        p('Ada tiga alasan yang masuk akal di baliknya.') +
        ol(b('Kepala berhenti mengulang.') + ' Kalimat yang takut terlupa akan kamu putar terus. Begitu tertulis, ia bisa ditinggalkan.',
          b('Kamu berganti peran.') + ' Tadi kamu penulisnya. Setengah jam kemudian kamu datang sebagai pembaca, dan pembaca lebih mudah melihat kalimat yang berlebihan.',
          b('Faktanya bertambah.') + ' Selama jeda, kamu bisa membuka kode, mencoba satu kasus, atau membaca ulang permintaannya. Draf kedua ditulis oleh orang yang tahu lebih banyak.') +
        p('Alasan ketiga paling menentukan. Tanpa fakta baru, draf kedua hanyalah draf pertama dengan sopan santun yang lebih rapi.',
          'Itu juga menjelaskan mengapa nasihat “tarik napas dulu” kadang tidak mempan. Napas menenangkan badan, dan itu berguna, tetapi tidak menambah satu keterangan pun tentang apa yang sebenarnya dibicarakan orang itu.') },
      { id: 'pendek', title: 'Draf kedua biasanya menyusut', body:
        p('Misalkan rekanmu menulis bahwa laporan kas koperasi yang kamu buat “angkanya aneh”. Draf pertamamu mungkin seperti kolom kiri.') +
        vs('Menyusut setelah setengah jam', 'Draf pertama', 'Yang tersisa',
          ['“Angkanya kuambil langsung dari data bulan ini.”', '“Angkanya dari data bulan ini.”'],
          ['“Aku sudah mencocokkannya dua kali semalam.”', '(dihapus)'],
          ['“Mungkin kamu membandingkannya dengan laporan lama.”', '“Kamu membandingkan dengan laporan yang mana?”'],
          ['“Kalau mau, silakan cek sendiri.”', '(dihapus)']) +
        p('Yang hilang adalah bagian tentang usaha dan bagian yang menyindir. Yang tersisa adalah satu fakta dan satu pertanyaan. Dugaan tentang laporan lama masih ada, hanya saja sekarang berbentuk pertanyaan yang bisa dijawab.',
          'Kalau draf keduamu justru bertambah panjang, tengok lagi. Mungkin kamu memang menemukan temuan yang perlu dijelaskan. Mungkin juga kamu sedang menyusun pidato pembelaan yang lebih lengkap. Cara membedakannya: hitung kalimat yang bisa diperiksa oleh penerimanya. Temuan bisa diperiksa. Pembelaan hanya bisa dipercaya atau tidak.') },
      { id: 'lain', title: 'Berlaku juga jauh dari kolom review', body:
        p('Pemilik warung makan mendapat ulasan bintang dua: “Lama banget.” Balasan yang muncul seketika adalah menjelaskan bahwa hari itu tiga pegawainya tidak masuk. Kalau ditulis di kertas dulu, lalu catatan pesanannya diperiksa, ia mungkin menemukan bahwa pesanan itu memang tercecer.',
          'Balasan yang terkirim kemudian berbunyi, “Pesanan Kakak terselip di antara pesanan daring. Maaf, sekarang keduanya kami pisah.” Pembaca lain yang melihat ulasan itu belajar sesuatu tentang warungnya.',
          'Prinsip yang sama berguna untuk surat keluhan ke bank, pesan di grup wali murid, dan jawaban kepada saudara yang bertanya kapan kamu pulang. Di semua tempat itu, orang yang membaca tidak ikut merasakan panas yang kamu rasakan saat mengetik. Yang sampai kepadanya hanya hurufnya.') },
      { id: 'batas', title: 'Di mana prinsip ini patah', body:
        p('Memisahkan menulis dan mengirim punya beberapa batas yang perlu kamu tahu.') +
        ul(b('Percakapan langsung.') + ' Dalam rapat kamu tidak bisa menghilang setengah jam. Gantinya kalimat penahan: “Aku cek dulu, sore ini kukabari.”',
          b('Keadaan darurat.') + ' Saat layanan mati, pesan yang cepat dan belum rapi lebih berguna daripada pesan yang indah dan terlambat.',
          b('Draf yang tidak pernah terkirim.') + ' Kalau catatanmu penuh balasan yang tidak pernah sampai, jedanya sudah berubah menjadi penghindaran. Rekanmu tetap tidak tahu apa pendapatmu.') +
        p('Batas ketiga paling sulit terlihat karena rasanya seperti kedewasaan. Pasang waktu. Setelah pengingat berbunyi, harus ada sesuatu yang terkirim, walaupun hanya satu pertanyaan. Kalimat pendek yang datang hari ini hampir selalu lebih menolong daripada jawaban sempurna beberapa hari kemudian.') },
      { id: 'coba', title: 'Mencobanya hari ini', body:
        p('Buat satu catatan khusus berjudul “Belum dikirim”. Taruh di tempat yang mudah dibuka dari ponsel. Setiap kali ada pesan yang membuatmu ingin segera menjawab, tulis di sana dulu, tanpa disensor.',
          'Setelah seminggu, baca isinya dari atas. Hitung berapa yang akhirnya kamu kirim persis seperti draf pertamanya. Kalau hampir semua berubah, kamu punya bukti sendiri tentang gunanya jeda. Kalau hampir semua sama, mungkin kamu memang sudah pandai membalas, dan jedanya boleh kamu pendekkan.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w45-28-sudah-diuji-tanggalnya-benar',
    title: '“Sudah Kuuji, Jadi Tanggalnya Pasti Benar”',
    excerpt: 'Bug tanggal pandai bersembunyi dari jam kerja. Pukul sepuluh pagi semuanya cocok, sedangkan pukul setengah enam pagi server masih berada di hari kemarin.',
    tags: ['Pengujian', 'Zona waktu'],
    lead: 'Kamu menguji sepuluh kali dan sepuluh kali hasilnya cocok. Sayangnya, kesepuluh percobaan itu terjadi di antara sarapan dan jam pulang.',
    sections: [
      { id: 'kedai', title: 'Kedai yang buka sebelum matahari', body:
        p('Sebuah kedai bubur buka pukul lima pagi. Pemiliknya melihat laporan penjualan harian dan heran: penjualan hari Senin ada yang masuk ke hari Minggu. Bukan semuanya, hanya sebagian. Yang siang selalu benar.',
          'Kamu yang membuat laporan itu. Kamu sudah mengujinya berulang kali dari meja kerja, memasukkan transaksi, lalu membuka laporannya. Tanggalnya selalu pas. Jadi wajar kalau jawaban pertamamu adalah “di tempatku jalan”.',
          'Kalimat itu benar, dan di situlah letak kesulitannya. Kamu dan pemilik kedai sama-sama melaporkan apa yang kalian lihat. Yang berbeda hanyalah jam ketika kalian melihatnya.') },
      { id: 'percaya', title: 'Mengapa pengujianmu terasa cukup', body:
        p('Menguji sepuluh kali terdengar jauh lebih meyakinkan daripada sekali. Itu benar kalau setiap percobaan memeriksa hal yang berbeda. Kalau semuanya dilakukan pada jam yang mirip, kamu mengulang satu percobaan yang sama sepuluh kali.',
          'Jam adalah masukan yang tidak terlihat. Kamu sadar sedang memasukkan harga dan jumlah mangkuk. Kamu tidak sadar bahwa kamu juga sedang memasukkan “Selasa pukul 10.12”, karena komputer yang mengisinya.') +
        range('Jam WIB ketika tanggal UTC masih kemarin', 'Kedai bubur berjualan di dalam rentang yang tidak pernah kamu uji. Akhir rentang pertama tepat sebelum pukul tujuh.', 'WIB', 24,
          { name: 'Tanggal UTC tertinggal', from: 0, to: 7 }, { name: 'Jam kamu menguji', from: 9, to: 17, note: 'contoh' }, { name: 'Jam ramai kedai', from: 5, to: 9, note: 'contoh' }) },
      { id: 'baris', title: 'Baris yang tampak tidak bersalah', body:
        p('Di JavaScript, penyebabnya sering berupa satu baris yang sangat umum:') +
        pre("const hari = waktu.toISOString().slice(0, 10);") +
        p(`Metode ${c('toISOString()')} selalu menghasilkan waktu dalam UTC. Sepuluh huruf pertamanya memang sebuah tanggal, tetapi tanggal menurut UTC. Penjualan Senin pukul 05.30 WIB terjadi pada Minggu pukul 22.30 UTC, jadi hasilnya hari Minggu.`,
          'Yang perlu dilakukan adalah menyebut zona waktunya ketika mengubah waktu menjadi tanggal:') +
        pre("const hari = waktu.toLocaleDateString('id-ID', {\n  timeZone: 'Asia/Jakarta',\n});") +
        p('Bentuk teksnya mengikuti bahasa yang dipilih, jadi pakai hasil ini untuk ditampilkan. Kalau perlu tanggal untuk dikelompokkan atau dibandingkan, ambil tahun, bulan, dan harinya secara terpisah, atau gunakan pustaka tanggal yang dipakai timmu.',
          'Menyimpan waktu kejadian dalam UTC sendiri tidak salah. Itu kebiasaan yang baik. Masalahnya muncul saat pertanyaan “hari apa?” dijawab tanpa bertanya dulu, “menurut siapa?”') },
      { id: 'ganti', title: 'Keyakinan yang lebih berguna', body:
        p('Ganti “sudah kuuji” dengan “sudah kuuji di titik yang rawan”. Untuk fitur yang mengenal kata “hari”, titik rawannya bisa didaftar.') +
        table(['Yang dicoba (WIB)', 'Tanggal UTC', 'Yang diharapkan'],
          ['Senin 00.10', 'Minggu', 'Masuk Senin'],
          ['Senin 06.59', 'Minggu', 'Masuk Senin'],
          ['Senin 07.00', 'Senin', 'Masuk Senin'],
          ['Senin 23.50', 'Senin', 'Masuk Senin'],
          ['Tanggal 1 pukul 05.00', 'Bulan lalu', 'Masuk bulan ini']) +
        p('Kamu tidak perlu bangun sebelum subuh untuk mencobanya. Buat fungsinya menerima waktu sebagai masukan, lalu berikan waktu yang kamu mau. Fungsi yang diam-diam mengambil jam sekarang dari komputer jauh lebih sulit diuji.',
          'Perhatikan juga zona waktu mesin tempat pengujian berjalan. Laptopmu mungkin memakai WIB, sedangkan server sering diatur ke UTC. Kode yang mengandalkan zona waktu bawaan mesin bisa lolos di laptop dan gagal di server, padahal isinya sama persis.',
          'Indonesia juga punya tiga zona. Di Makassar tanggal UTC tertinggal sampai pukul delapan pagi, di Jayapura sampai pukul sembilan. Kalau penggunamu tersebar, tentukan dulu hari itu milik siapa: pembeli, kedai, atau kantor pusat. Itu keputusan bisnis, jadi tanyakan kepada pemiliknya.') },
      { id: 'harga', title: 'Yang dibayar kalau mitos ini dibiarkan', body:
        receipt('Struk dari “di tempatku jalan”', 'Tidak ada angka rupiah di sini. Sebagian besar biayanya berupa waktu dan kepercayaan.', 'Lebih mahal daripada lima percobaan',
          ['Pemilik kedai', 'Menghitung ulang kas dengan tangan'],
          ['Rekan pemeriksa', 'Menjelaskan hal yang sama dua kali'],
          ['Kamu', 'Mencari bug yang hilang setiap siang'],
          ['Laporan lama', 'Harus dihitung ulang']) +
        p('Biaya ketiga paling menjengkelkan. Kamu membuka laporannya siang hari, mencoba lagi, dan semuanya beres. Bug yang bergantung pada jam mudah sekali dituduh sebagai kesalahan pengguna. Kalau suatu laporan hanya muncul “kadang-kadang”, mintalah jam kejadiannya sebelum meminta tangkapan layar.') },
      { id: 'benar', title: 'Kapan “sudah kuuji” memang cukup', body:
        p('Untuk banyak hal, pengujian siang hari sudah memadai. Warna tombol tidak berubah pada pukul lima pagi. Waktu yang hanya ditampilkan sebagai jam dan menit di perangkat pengguna juga jarang bermasalah, selama kodenya memang memakai zona waktu perangkat itu.',
          'Jadi, kalau seseorang menulis “tanggalnya kurang tepat”, tahan kalimat “sudah kuuji”. Balas dengan satu pertanyaan: “Kejadiannya jam berapa?” Jawabannya sering kali sudah menunjuk ke barisnya.',
          'Kalau hari ini kamu punya waktu sepuluh menit, cari kata “hari ini” atau “per hari” di fitur yang kamu rawat, lalu periksa dari mana tanggalnya diambil.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w45-29-aturan-setengah-jam',
    title: 'Aturan Setengah Jam untuk Komentar yang Bikin Panas',
    excerpt: 'Lima langkah dari kesal sampai terkirim: tulis di catatan, pasang pengingat, periksa baris, pangkas pembelaan, kirim sisanya. Lengkap dengan contoh.',
    tags: ['Code review', 'Praktik'],
    lead: 'Siapkan catatan dan pengingat di ponsel. Sisanya bisa kamu jalankan sambil masih agak kesal.',
    sections: [
      { id: 'lima', title: 'Lima langkahnya', body:
        ol('Tulis balasanmu di catatan, jauh dari kolom review.', 'Pasang pengingat tiga puluh menit, lalu kerjakan hal lain.', 'Buka lagi komentarnya dan periksa baris yang dimaksud.', 'Baca drafmu dan hapus bagian yang membela diri.', 'Kirim sisanya. Kalau masih bingung, kirim satu pertanyaan.') +
        fig('Dua ujung yang sama-sama terkirim', 'Tidak ada jalur yang berakhir dengan diam.',
          row(node('Tulis', 'Di catatan'), arr(), node('Jeda', '30 menit'), arr(), node('Periksa', 'Baris dan kasusnya', true), arr(), node('Pangkas', 'Buang pembelaan'), arr(), node('Kirim', 'Jawaban atau pertanyaan')),
          loop('Masih bingung setelah satu putaran? Jangan mengulang jedanya. Bertanyalah.')) +
        p('Agar tidak terasa abstrak, mari jalankan pada satu komentar.') },
      { id: 'komentar', title: 'Komentar yang datang', body:
        p('Bayangkan aplikasi pemesanan tiket kapal penyeberangan. Kamu membuat halaman yang menampilkan sisa kursi. Pukul 14.10 muncul komentar: “Kenapa ini dihitung di sini? Aneh.”',
          'Telingamu terasa hangat. Kamu membuka catatan dan menulis tanpa disaring:') +
        quote('“Karena di tempat lain nggak ada datanya. Aku sudah tanya dari minggu lalu soal ini dan nggak ada yang jawab. Halamannya juga jalan, sudah kucoba di tiga HP. Kalau mau dipindah, ya kasih tahu dipindah ke mana.”') +
        p('Bagus. Semuanya sudah keluar. Pasang pengingat pukul 14.40.') },
      { id: 'jeda', title: 'Mengisi tiga puluh menit', body:
        p('Pilih pekerjaan yang butuh sedikit perhatian dan bisa selesai. Memperbaiki teks tombol, membalas email jadwal, atau mencuci gelas. Pekerjaan yang terlalu berat membuatmu tambah lelah. Pekerjaan yang terlalu ringan, seperti menggulir media sosial, memberi ruang bagi komentar tadi untuk kembali berputar.') +
        ul('Hindari menceritakan komentarnya kepada rekan lain selama jeda. Dukungan mereka menyenangkan, dan membuat drafmu semakin sulit dipangkas. Kamu akan merasa harus membela cerita yang sudah kamu sebarkan.',
          'Hindari membuka profil atau riwayat komentar penulisnya. Kamu akan menemukan bukti untuk dugaan apa pun yang sedang kamu cari.') },
      { id: 'pangkas', title: 'Memeriksa dan memangkas', body:
        p('Pukul 14.40 kamu membuka barisnya sebelum membaca drafmu. Ternyata sisa kursi dihitung di dalam komponen tampilan. Halaman lain, yaitu halaman petugas dermaga, menghitungnya lagi dengan cara sedikit berbeda. Kalau aturan kursi cadangan berubah, dua tempat harus diubah. “Aneh” sekarang punya arti yang bisa dibahas.',
          'Baru sesudah itu drafmu dibaca, kalimat demi kalimat.') +
        table(['Kalimat draf', 'Isinya', 'Nasib'],
          ['Di tempat lain nggak ada datanya', 'Fakta, perlu dicek', 'Simpan, jadikan pertanyaan'],
          ['Aku sudah tanya dari minggu lalu', 'Keluhan yang sah', 'Pindahkan ke obrolan terpisah'],
          ['Sudah kucoba di tiga HP', 'Usaha', 'Hapus'],
          ['Kasih tahu dipindah ke mana', 'Permintaan arah', 'Simpan, lunakkan']) +
        p('Baris kedua jangan dibuang begitu saja. Pertanyaan yang tidak dijawab selama seminggu adalah masalah nyata dalam tim. Hanya saja, tempatnya di percakapan tersendiri, ketika kamu tidak sedang membalas komentar tentang kursi kapal.',
          'Baris ketiga paling berat untuk dihapus karena isinya benar. Tanyakan apa gunanya bagi penerima. Ia tidak meragukan bahwa halamannya jalan. Ia bertanya mengapa hitungannya diletakkan di sana, dan tiga HP tidak menjawab pertanyaan itu.') },
      { id: 'kirim', title: 'Yang terkirim pukul 14.45', body:
        chat('Balasan sesudah jeda', 'Panjang drafnya empat kalimat. Yang terkirim dua, dan keduanya bisa dijawab.',
          { who: 'Rekan', text: 'Kenapa ini dihitung di sini? Aneh.' },
          { who: 'Kamu', text: 'Maksudmu karena halaman petugas juga menghitungnya sendiri? Kalau iya, enaknya disatukan di server atau di satu fungsi bersama?', me: true },
          { who: 'Rekan', text: 'Iya itu. Satu fungsi dulu cukup, server nanti.' }) +
        p('Bandingkan dengan yang akan terjadi kalau draf pertama yang terkirim. Rekanmu akan membahas pertanyaan minggu lalu, kamu akan membahas tiga HP, dan sisa kursi baru dibicarakan besok.',
          'Seandainya pada pukul 14.40 kamu tidak menemukan apa-apa, balasan yang jujur tetap ada: “Aku belum lihat anehnya di mana. Yang dimaksud letak kodenya atau hasil hitungannya?”',
          'Setelah kodenya beres, barulah buka obrolan terpisah untuk pertanyaan minggu lalu: “Pertanyaanku soal data kursi hari Senin belum terjawab. Lain kali lebih enak kutanyakan di mana supaya tidak terlewat?”') },
      { id: 'periksa', title: 'Sebelum menekan Kirim', body:
        checks('Balasan sesudah setengah jam',
          'Aku sudah membuka baris yang dikomentari.',
          'Tidak ada kalimat tentang lama atau beratnya usahaku.',
          'Keluhan lain sudah kupindahkan ke obrolan sendiri.',
          'Penerimanya tahu apa yang bisa ia jawab.',
          'Pertanyaannya paling banyak satu.') +
        p('Jangan memperpanjang jeda sampai besok. Rekanmu juga menunggu, dan komentar yang menginap sering tumbuh lebih besar semalaman. Kalau pukul lima sore pengingatmu berbunyi dan kamu harus pulang, kirim satu baris: “Sudah kubaca, besok sebelum jam sepuluh kujawab.”',
          'Komentar yang mengandung hinaan pribadi berada di luar aturan ini. Untuk yang seperti itu, simpan buktinya dan bicarakan dengan atasan atau orang yang kamu percaya.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w45-30-berapa-lama-kamu-menunggu',
    title: 'Satu Menit, Setengah Jam, atau Besok Pagi?',
    excerpt: 'Setiap orang punya kecepatan membalas saat kesal. Kenali kecepatanmu, lihat apa yang ia lindungi, dan geser sedikit ke arah yang lebih menolong.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Buka tiga percakapan terakhir yang sempat membuatmu kesal. Jam pada setiap pesan akan bercerita lebih jujur daripada ingatanmu.',
    sections: [
      { id: 'jam', title: 'Mulai dari jamnya', body:
        p('Untuk setiap percakapan, catat dua waktu: kapan pesan yang mengganggu itu datang dan kapan kamu membalas. Pilih yang beragam, misalnya satu dari pekerjaan, satu dari keluarga, dan satu dari penjual daring yang salah kirim barang.') +
        table(['Pesan tentang', 'Datang', 'Dibalas', 'Sesudahnya'],
          ['Kode laporan (contoh)', '09.12', '09.13', 'Berdebat sampai siang'],
          ['Iuran arisan (contoh)', '19.40', 'Besok malam', 'Dikira menolak'],
          ['...', '...', '...', '...']) +
        p('Kolom terakhir diisi dengan apa yang benar-benar terjadi, jangan dengan apa yang kamu maksudkan. Kalau tidak yakin, baca lagi percakapannya dari atas.',
          'Perhatikan juga jamnya sendiri. Balasan yang kamu tulis pukul sebelas malam mungkin punya nada yang tidak pernah muncul pada pukul sepuluh pagi. Lelah dan lapar ikut mengetik bersamamu.') },
      { id: 'tipe', title: 'Tiga kecepatan, tiga hal yang dilindungi', body:
        ul(b('Dalam satu menit.') + ' Kamu ingin rasa tidak enaknya segera selesai. Kelebihannya, orang tidak pernah menebak pendapatmu. Risikonya, pendapat itu sering lahir sebelum faktanya.',
          b('Sekitar setengah jam.') + ' Kamu memberi ruang untuk memeriksa. Periksa juga apakah ruang itu benar-benar dipakai untuk memeriksa, atau untuk menyusun kalimat yang lebih menusuk.',
          b('Keesokan harinya atau lebih.') + ' Kamu ingin memastikan tidak mengatakan hal yang disesali. Kelebihannya, tulisanmu tenang. Risikonya, orang lain mengisi keheningan itu dengan dugaan.') +
        p('Tidak ada tipe yang paling dewasa. Orang yang membalas besok pagi bisa sama terbawanya dengan orang yang membalas dalam satu menit. Yang satu meledak keluar, yang lain menutup pintu.') },
      { id: 'tanya', title: 'Pertanyaan untuk setiap baris', body:
        ol('Saat pesan itu datang, bagian tubuh mana yang bereaksi lebih dulu?', 'Sebelum membalas, apakah kamu sudah melihat hal yang ia bicarakan?', 'Kalimat mana dalam balasanmu yang ditulis untuk dirimu sendiri?', 'Kalau kamu menunggu, apa yang kamu kerjakan selama menunggu?', 'Adakah orang yang terhambat oleh lamanya kamu diam?') +
        p('Jawab dengan kalimat, walaupun pendek. Pertanyaan kedua dan kelima biasanya paling membuka. Yang kedua menemukan balasan yang terlalu cepat, dan yang kelima menemukan yang terlalu lambat.',
          'Untuk pertanyaan ketiga, coba garis bawahi kalimatnya langsung di percakapan. Tandanya mudah: kalau kalimat itu dihapus, penerimanya tidak kehilangan keterangan apa pun, dan hanya kamu yang merasa ada yang hilang.') },
      { id: 'dua', title: 'Dua cerita yang perlu kamu cari', body:
        p('Sekarang ingat dua kejadian yang berlawanan. Tulis masing-masing beberapa baris.') +
        story('Jeda yang menolong dan jeda yang merugikan', 'Contoh isian. Ganti dengan kejadianmu sendiri.',
          { at: 'Menolong', title: 'Draf yang batal terkirim', text: 'Kamu siap memarahi kurir. Lalu kamu membaca alamat yang kamu tulis sendiri: nomor rumahnya salah.', mood: 'up' },
          { at: 'Merugikan', title: 'Pesan yang didiamkan', text: 'Kamu tersinggung oleh komentar soal desain. Dua hari kemudian timnya sudah membangun versi yang salah karena mengira kamu setuju.', mood: 'down' }) +
        p('Bandingkan apa yang membuat keduanya berbeda. Sering kali bedanya ada pada apakah selama jeda itu ada sesuatu yang kamu periksa, dan apakah orang lain tahu bahwa kamu sedang memeriksa.',
          'Kalau kamu hanya bisa menemukan salah satunya, itu juga keterangan. Orang yang tidak punya cerita kedua mungkin perlu bertanya kepada rekannya, sebab kerugian karena diam biasanya dirasakan oleh orang lain lebih dulu.') },
      { id: 'geser', title: 'Geser sedikit saja', body:
        p('Mengubah kebiasaan dari satu menit menjadi satu hari jarang bertahan. Pilih pergeseran kecil sesuai pola yang kamu temukan.') +
        vs('Satu geseran untuk setiap pola', 'Kalau polamu', 'Coba ini',
          ['Membalas seketika', 'Tulis di catatan dulu, dan buka barisnya sebelum menyalin ke kolom balasan'],
          ['Jeda dipakai untuk menggerutu', 'Tentukan satu hal yang harus diperiksa sebelum waktunya habis'],
          ['Menghilang sampai besok', 'Kirim “sudah kubaca, kujawab besok pagi” dalam satu jam'],
          ['Cepat di kantor, lambat di rumah', 'Pinjam cara yang berhasil dari tempat yang lebih tenang']) +
        p('Baris terakhir sering mengejutkan. Banyak orang sabar dengan rekan kerja dan meledak di grup keluarga, atau sebaliknya. Artinya kemampuannya sudah ada. Ia hanya belum dibawa ke semua ruangan. Coba ingat apa yang membuatmu lebih tenang di sana: orangnya, tempatnya, atau aturan tidak tertulis bahwa semua orang boleh berpikir dulu.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pilih satu orang yang pesannya paling sering memancing reaksimu. Tentukan sekarang, selagi tenang, berapa lama kamu akan menunggu ketika pesannya datang lagi, dan apa yang akan kamu periksa selama itu. Tulis dalam satu kalimat:') +
        quote('“Kalau pesan dari [siapa] membuatku kesal, aku menunggu [berapa lama], memeriksa [apa], lalu membalas.”') +
        p('Kalau kamu berani, beri tahu juga orangnya bahwa kadang kamu butuh waktu sebentar sebelum menjawab. Ia jadi tahu bahwa diammu berarti sedang memeriksa, dan mungkin ia akan mengaku punya kebiasaan serupa.') },
    ],
  },
];
