import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, iceberg, anatomy, dots, range, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w44-01-ketika-lonceng-review-tidak-berhenti',
    title: 'Ketika Lonceng Review Tidak Berhenti Berbunyi',
    excerpt: 'Kode pertamamu dikirim, lalu notifikasi berdatangan satu demi satu. Kenapa jumlahnya terasa seperti vonis, dan apa yang sebenarnya sedang terjadi di baliknya.',
    tags: ['Code review', 'Karier awal'],
    lead: 'Satu komentar terasa seperti perhatian. Lima terasa seperti koreksi. Di angka belasan, banyak orang berhenti membaca dan mulai menilai dirinya sendiri.',
    sections: [
      { id: 'siang', title: 'Siang yang berubah pelan-pelan', body:
        p('Pagi itu kamu mengirim perubahan pertamamu di tim baru: halaman pengisian nominal untuk aplikasi donasi. Satu kolom angka, beberapa pilihan cepat, satu tombol Lanjut. Kamu sudah mencobanya berkali-kali dan semuanya jalan.',
          'Komentar pertama datang menjelang siang. Nama sebuah variabel diminta lebih jelas. Gampang. Lalu HP-mu bergetar lagi, dan lagi, sampai kamu berhenti mengeluarkannya dari saku dan mulai menghitung getarnya saja.') +
        story('Dari satu sampai dua puluh', 'Isi komentarnya belum berubah sedikit pun. Yang berubah adalah cara kamu menerimanya.',
          { at: 'Getar 1', title: 'Senang', text: 'Ada yang membaca kodeku.', mood: 'up' },
          { at: 'Getar 5', title: 'Waspada', text: 'Lumayan banyak juga.' },
          { at: 'Getar 11', title: 'Cemas', text: 'Apa yang salah dengan kode ini?', mood: 'down' },
          { at: 'Getar 20', title: 'Menyimpulkan', text: 'Yang salah pasti aku.', tag: 'belum dibaca', mood: 'down' }) +
        p('Perhatikan baris terakhir. Kesimpulannya sudah selesai sebelum satu pun komentar setelah yang kedua dibuka.') },
      { id: 'aliran', title: 'Satu percakapan yang dipecah menjadi dua puluh getar', body:
        p('Bagi orang yang memeriksa, kejadiannya sangat berbeda. Ia duduk dengan secangkir teh, membuka kodemu dari baris pertama, dan mencatat setiap kali ada yang ingin ia tanyakan atau usulkan. Baginya itu satu kegiatan: membaca satu perubahan.',
          'Alat review memecah kegiatan itu. Kalau komentarnya dikirim satu per satu, setiap catatan berangkat sebagai notifikasi sendiri. Kamu menerima dua puluh kejadian untuk sesuatu yang dialami rekanmu sebagai satu duduk.',
          'Itu sebabnya wajahnya biasa saja ketika kamu melirik ke mejanya. Ia tidak sedang menyembunyikan kekecewaan. Dari kursinya, memang tidak ada peristiwa besar yang terjadi.') },
      { id: 'angka', title: 'Angka yang terlihat pasti, padahal kosong', body:
        p('Otak menyukai angka karena angka terasa tegas. Dua puluh lebih buruk daripada dua, begitu kira-kira hitungannya. Sayangnya lonceng notifikasi menghitung kotak teks. Ia tidak menghitung kesalahan, apalagi menakar kemampuan.',
          'Seratus empat puluh baris dengan dua puluh komentar berarti rata-rata satu komentar setiap tujuh baris. Terdengar parah, sampai kamu ingat bahwa satu nama yang kurang jelas bisa dipakai di enam tempat dan ditandai enam kali.') +
        table(['Yang membuat angka naik', 'Artinya bagi kodemu'],
          ['Satu hal ditandai di setiap tempat munculnya', 'Satu perbaikan, beberapa lokasi'],
          ['Pemeriksa menulis komentar pendek-pendek', 'Gaya menulis orangnya'],
          ['Kamu belum tahu kebiasaan tim', 'Hal wajar di bulan pertama'],
          ['Ada bagian yang memang berisiko', 'Perlu dikerjakan sungguh-sungguh']) +
        p('Hanya baris terakhir yang layak membuatmu bekerja keras, dan angka di lonceng tidak bisa memberi tahu apakah baris itu ada.') },
      { id: 'pertama', title: 'Kenapa kiriman pertama terasa paling berat', body:
        p('Komentar yang sama akan terasa jauh lebih ringan setahun lagi. Di kiriman pertama, kamu belum punya pembanding. Kamu tidak tahu berapa komentar yang biasa di tim itu, siapa yang memang cerewet soal nama, dan seberapa sering anggota lama juga dikoreksi.',
          'Tanpa pembanding, kamu memakai ukuran yang tersedia: nilai ulangan. Di sekolah, coretan merah yang banyak berarti nilai rendah. Review bekerja dengan tujuan lain. Coretannya dibuat sebelum hasilnya dipakai orang, supaya yang sampai ke pengguna sudah lebih baik. Kodemu juga belum selesai dinilai, karena memang masih dalam proses dibentuk bersama.') },
      { id: 'pemeriksa', title: 'Kalau kamu yang mengirim komentarnya', body:
        p('Suatu saat kamu akan duduk di kursi seberang, dan banyak dari kepanikan ini bisa kamu cegah dengan dua kebiasaan. Pertama, kumpulkan komentar lalu kirim sekaligus. Kebanyakan alat review menyediakan mode draf untuk ini, sehingga penerimanya mendapat satu pemberitahuan.',
          'Kedua, tulis ringkasan di atasnya: “Alurnya sudah enak. Yang wajib cuma soal penyimpanan nominal, sisanya kerapian.” Dua kalimat itu memberi pegangan sebelum angka sempat bicara.',
          'Kamu juga boleh memintanya sebagai penerima. “Kalau tidak merepotkan, boleh tandai mana yang wajib?” adalah permintaan yang wajar, bahkan dari orang yang baru bergabung kemarin.') },
      { id: 'lakukan', title: 'Yang bisa kamu lakukan sebelum membaca', body:
        p('Kamu tidak perlu menekan rasa cemasnya. Cukup jangan memberinya pekerjaan mengambil keputusan. Tiga hal ini membantu:') +
        ol(b('Tunggu alirannya selesai.') + ' Selama komentar masih berdatangan, gambaranmu pasti belum utuh. Lihat apakah pemeriksanya sudah menandai reviewnya selesai.',
          b('Sebut perasaannya apa adanya.') + ' “Aku kaget karena jumlahnya” adalah kalimat yang benar. “Kodeku jelek” belum tentu.',
          b('Pilih waktu membaca.') + ' Setelah makan lebih baik daripada sambil antre dengan perut kosong.') +
        p('Kalau setelah itu masih terasa berat, bilang saja kepada rekanmu, “Terima kasih sudah dibaca teliti. Kubalas sore ini ya.” Kalimat sederhana itu membuka jalur bicara, dan sering kali kamu langsung mendengar nada aslinya.') },
      { id: 'batas', title: 'Kapan angkanya memang perlu diperhatikan', body:
        p('Jumlah komentar tidak selalu tanpa makna. Kalau setiap kirimanmu selama berbulan-bulan ramai oleh hal yang sama, polanya layak dipelajari. Kalau komentar menumpuk karena perubahanmu selalu sangat besar, potonglah lebih kecil.',
          'Tetapi semua itu baru bisa dilihat dari isi beberapa review sekaligus. Dari satu siang yang ramai, yang bisa kamu ketahui baru satu hal: ada orang yang meluangkan waktu membaca kodemu sampai baris terakhir. Sisanya menunggu dibuka.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w44-02-antre-makan-siang-saku-bergetar',
    title: 'Antre Makan Siang, Saku Bergetar, Kepala Mulai Berhitung',
    excerpt: 'Komentar review berdatangan saat kamu jauh dari laptop. Kenali tanda kamu mulai menghitung tanpa membaca, dan pakai sepuluh menit pertama dengan lebih tenang.',
    tags: ['Code review', 'Kebiasaan kerja'],
    lead: 'Empat orang di depanmu, satu nasi bungkus yang belum dipesan, dan sebuah HP yang tidak mau diam. Di situ biasanya panik mulai tumbuh.',
    sections: [
      { id: 'kenali', title: 'Momen yang mudah lolos', body:
        p('Situasinya jarang dramatis. Kamu sedang jauh dari meja: di warung, di musala, di tangga menuju parkiran. Kode sudah dikirim sebelum istirahat, dan sekarang seseorang mulai memeriksanya. Setiap getar berarti satu catatan baru.',
          'Di layar kunci hanya muncul potongan kalimat. “Kenapa di sini…” terpotong. “Ini sebaiknya…” terpotong. Kamu tidak bisa membuka kodenya dengan nyaman, jadi yang bisa kamu lakukan hanya dua: menebak lanjutannya dan menghitung.') +
        anatomy('Yang sampai di layar kunci', 'Setiap potongan meninggalkan lubang, dan pikiran yang cemas mengisi lubang itu sendiri.',
          ['Kenapa di sini tidak…', 'Bisa pertanyaan sungguhan. Tanpa lanjutannya terdengar seperti teguran.'],
          ['Ini sebaiknya…', 'Bisa usul kecil soal nama, bisa juga hal besar. Belum ketahuan.'],
          ['+9 lainnya', 'Satu-satunya informasi yang utuh, dan kebetulan paling tidak berguna.']) },
      { id: 'terjadi', title: 'Apa yang sebenarnya sedang berlangsung', body:
        p('Kamu sedang menerima informasi dalam bentuk paling buruk: terpotong, tanpa konteks, dan datang berulang. Tidak ada yang bisa kamu kerjakan dengannya, tetapi tubuhmu tetap bersiap seolah ada yang harus segera ditangani.',
          'Sementara itu, tidak ada yang sedang menunggumu. Rekanmu masih membaca. Ia bahkan mungkin menulis komentar kesebelas yang membatalkan komentar kedelapan, karena baru menemukan penjelasannya di bawah. Membalas sekarang berarti menyela orang yang belum selesai bicara.') },
      { id: 'tanda', title: 'Tanda kamu sudah masuk mode berhitung', body:
        p('Biasanya ada beberapa tanda kecil sebelum paniknya terasa:') +
        ul('Kamu tahu sudah ada berapa komentar, tetapi tidak bisa menyebut isi satu pun dengan lengkap.',
          'Kamu mulai menyusun pembelaan di kepala untuk komentar yang baru terbaca separuh.',
          'Kamu membandingkan angkanya dengan milik rekan lain.',
          'Kamu kehilangan minat pada hal yang tadi kamu inginkan, termasuk makan siang.') +
        p('Tanda terakhir patut diperhatikan. Tubuh sering tahu lebih dulu bahwa kamu sedang tertekan. Kalau tanganmu dingin saat memegang HP, itu informasi tentang keadaanmu siang ini. Kualitas kodemu belum ikut terbukti apa-apa.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Kamu tidak perlu menyelesaikan reviewnya di antrean. Yang perlu kamu jaga hanyalah agar tidak mengambil keputusan dengan bahan yang belum lengkap.') +
        story('Dari antrean sampai kembali ke meja', 'Menitnya hanya contoh. Bagian terpenting ada di dua langkah pertama.',
          { at: 'Menit 0', title: 'Bisukan percakapannya', text: 'Hanya notifikasi review. Telepon dan pesan langsung tetap hidup.' },
          { at: 'Menit 1', title: 'Taruh HP di saku lain', text: 'Gerakan kecil ini memutus kebiasaan mengecek tiap getar.' },
          { at: 'Menit 2–8', title: 'Pesan dan makan', text: 'Perut kosong membuat kalimat netral terdengar galak.', mood: 'up' },
          { at: 'Menit 9', title: 'Tulis satu kalimat', text: '“Ada review masuk, kubaca pukul satu.” Cukup di catatan.', tag: 'janji pada diri', mood: 'up' },
          { at: 'Menit 10', title: 'Kembali seperti biasa', text: 'Tidak ada balasan yang perlu dikirim sekarang.' }) +
        p('Mungkin terasa aneh membisukan orang yang sedang membantumu. Tetapi yang kamu bisukan adalah loncengnya. Tulisannya tetap tersimpan rapi, dan semuanya masih di sana setelah kamu mencuci tangan.') },
      { id: 'sudah-dibuka', title: 'Kalau terlanjur dibuka semua', body:
        p('Kadang kamu sudah menggulir seluruh daftar di layar HP sambil berdiri, dan sekarang kepalamu penuh. Jangan memaksa diri menyelesaikannya di sana. Layar kecil membuat kode sulit dibaca, dan komentar tanpa kodenya mudah disalahpahami.',
          'Pilih satu komentar yang paling mengganggu, salin ke catatan, lalu tulis di bawahnya: “Kubaca lagi bersama kodenya.” Memindahkan satu kekhawatiran ke tulisan sering cukup untuk melonggarkan sisanya.') +
        quote('“Reviewnya sudah masuk, terima kasih. Aku lagi di luar, kubaca lengkap jam satu ya.”') +
        p('Pesan seperti itu boleh dikirim kalau kamu khawatir dianggap menghilang. Kirim sekali, jangan sambil menjawab isinya.') },
      { id: 'kembali', title: 'Begitu kamu duduk lagi', body:
        p('Buka halaman reviewnya di layar besar, dan mulai dari ringkasan pemeriksa kalau ada. Kalimat pembuka itu sering terlewat karena notifikasi hanya menampilkan komentar per baris, padahal di sanalah orang biasanya menulis pendapatnya tentang keseluruhan.',
          'Lalu gulir sampai bawah tanpa menyentuh apa pun. Rasakan bedanya dengan potongan di layar kunci tadi. “Kenapa di sini…” mungkin berlanjut menjadi “…dipisah? Aku suka, cuma ingin tahu alasannya.” Kamu akan menemukan beberapa tebakanmu di antrean keliru. Ingat kekeliruan itu, karena ia berguna untuk antrean berikutnya: tebakan dari kalimat terpotong tidak layak dipercaya.') },
      { id: 'kecuali', title: 'Saat getar itu memang mendesak', body:
        p('Ada keadaan yang berbeda. Kalau perubahanmu adalah perbaikan untuk gangguan yang sedang merugikan pengguna, tetaplah dekat dengan laptop dan jawab secepat kamu bisa. Tim sedang menunggu, dan jeda satu jam punya harga.',
          'Cara mengenalinya mudah: orang yang benar-benar butuh jawaban segera biasanya akan memanggilmu langsung, lewat telepon atau dengan mendatangi mejamu. Kalau yang datang hanya getar beruntun dari alat review, habiskan dulu makananmu.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w44-03-jumlah-tiba-sebelum-isi',
    title: 'Jumlah Selalu Tiba Lebih Dulu daripada Isi',
    excerpt: 'Angka bisa ditangkap dalam sekejap, sedangkan isi harus dibaca. Selisih waktu itu membuat kita bereaksi pada review yang sebenarnya belum kita ketahui.',
    tags: ['Code review', 'Cara berpikir'],
    lead: 'Kamu butuh sekejap untuk melihat angka 20 dan belasan menit untuk memahami apa saja yang dihitungnya. Di sela itulah perasaan mengambil alih.',
    sections: [
      { id: 'prinsip', title: 'Dua kecepatan yang berbeda', body:
        p('Setiap kumpulan informasi punya dua lapisan. Lapisan pertama adalah ukurannya: berapa banyak, berapa panjang, berapa tebal. Lapisan kedua adalah isinya. Ukuran bisa ditangkap dengan melirik, sementara isi menuntut waktu dan tenaga.',
          'Karena ukuran datang duluan, reaksi kita juga terbentuk duluan. Prinsipnya: ' + b('perasaan pertamamu tentang sebuah review hampir selalu perasaan tentang jumlahnya.') + ' Selama kamu belum membaca, tidak ada bahan lain yang bisa kamu rasakan.') +
        iceberg('Lonceng dengan angka 20', 'Bagian atas terlihat dari jauh. Bagian bawah hanya terlihat oleh orang yang membuka dan membaca.', '20 komentar baru',
          'Beberapa yang membahas hal sama', 'Pertanyaan yang tulus', 'Kerapian yang selesai dalam menit', 'Satu atau dua hal yang benar-benar penting', 'Mungkin satu pujian') },
      { id: 'kenapa', title: 'Kenapa angkanya begitu meyakinkan', body:
        p('Angka tampak objektif. Tidak ada nada, tidak ada pendapat. Kalau ada yang menulis “kodemu kurang rapi”, kamu masih bisa membantah. Angka 20 tidak menyediakan apa pun untuk dibantah, jadi ia diterima begitu saja.',
          'Lalu ada pengalaman lama. Sejak kecil kita bertemu angka sebagai nilai: berapa yang salah, peringkat berapa, kurang berapa poin. Kita terlatih membaca jumlah koreksi sebagai jarak dari sempurna. Kebiasaan itu ikut terbawa ke tempat yang aturannya berbeda.',
          'Terakhir, angka mudah diulang di kepala. Kamu tidak bisa mengulang dua puluh kalimat sambil naik motor pulang. Satu bilangan bisa, berkali-kali, dan setiap ulangan membuatnya terasa lebih benar.') },
      { id: 'pecah', title: 'Apa yang hilang ketika hanya jumlah yang dibawa', body:
        p('Bayangkan dua orang masing-masing menerima dua belas komentar untuk fitur jadwal bus antarkota. Yang pertama mendapat dua belas catatan soal nama dan spasi. Yang kedua mendapat sebelas catatan ringan dan satu catatan bahwa penumpang yang naik lewat tengah malam tercatat di tanggal yang salah.',
          'Loncengnya menunjukkan angka yang persis sama. Pekerjaan yang menunggu mereka jauh berbeda, begitu juga akibatnya kalau diabaikan. Kalau keduanya hanya membawa angka dua belas, orang pertama akan terlalu takut dan orang kedua mungkin kurang waspada.') +
        dots('Seberapa banyak yang diceritakan', 'Perbandingan dalam titik, untuk memberi gambaran saja.',
          ['Jumlah komentar', 1, 'Hanya memberi tahu butuh waktu membaca kira-kira berapa.'],
          ['Panjang komentar', 1, 'Lebih banyak menunjukkan gaya menulis pemeriksanya.'],
          ['Topik komentar', 4, 'Menunjukkan bagian mana dari kode yang perlu perhatian.'],
          ['Akibat kalau dibiarkan', 5, 'Menentukan apa yang dikerjakan lebih dulu.']) },
      { id: 'lain', title: 'Pola yang sama di luar kode', body:
        p('Kamu bisa menemukan hal serupa di hasil cek kesehatan. Seseorang menerima lembar dengan tujuh tanda bintang di samping angka-angkanya. Belum sempat duduk, ia sudah membayangkan yang terburuk. Setelah dijelaskan petugas, beberapa bintang ternyata hanya bergeser sedikit dari rentang acuan dan saling berkaitan, sedangkan satu perlu diperiksa ulang.',
          'Contoh lain ada di grup orang tua murid. Delapan puluh pesan belum terbaca terlihat seperti masalah besar di sekolah. Isinya bisa saja satu pengumuman seragam yang diikuti puluhan ucapan terima kasih.',
          'Dalam ketiga keadaan itu, jumlah menunjukkan bahwa ada kegiatan. Ia tidak menunjukkan jenis kegiatannya.') },
      { id: 'dua-arah', title: 'Angka kecil juga bisa menipu', body:
        p('Prinsip ini bekerja ke dua arah, dan arah sebaliknya lebih jarang disadari. Satu komentar saja terasa melegakan. Kamu membukanya sambil lalu, membalas “siap”, dan bersiap menggabungkan kode.',
          'Padahal komentar tunggal itu bisa berbunyi, “Data penumpang ini terlihat oleh semua agen, memang sengaja?” Satu kalimat, dan mungkin seluruh rancangannya perlu dipikir ulang. Rasa lega tadi dibentuk oleh jumlah, sama seperti rasa panik pada angka dua puluh. Dua-duanya datang sebelum isinya dibaca, jadi dua-duanya perlu ditahan sebentar.') },
      { id: 'pakai', title: 'Cara memakai prinsip ini', body:
        p('Kamu tidak bisa melarang angka untuk datang lebih dulu. Yang bisa kamu atur adalah wewenangnya. Beri jumlah satu tugas saja, yaitu memperkirakan waktu membaca. Dua puluh komentar berarti sediakan setengah jam yang tenang. Tiga komentar berarti bisa dibaca sekarang.',
          'Semua keputusan lain menunggu isi: apakah kodenya perlu dirombak, apakah tanggalnya mundur, apakah kamu perlu bertanya. Kalau di kepalamu muncul kalimat yang mengandung angka, misalnya “masa sampai dua puluh”, tahan dan ganti dengan pertanyaan “apa saja topiknya?”') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti berlaku', body:
        p('Jumlah memang bisa menjadi sinyal ketika kamu membandingkan hal yang setara dalam waktu lama. Jika kirimanmu yang ukurannya mirip selalu ramai, sementara topiknya berulang, ada kebiasaan yang perlu diubah. Tetapi perhatikan bahwa di kalimat itu pun kamu tetap harus melihat topiknya.',
          'Jumlah juga berguna bagi tim. Perubahan yang menghasilkan puluhan komentar mungkin terlalu besar untuk diperiksa sekaligus. Itu percakapan tentang ukuran kiriman, dan jawabannya memotong pekerjaan. Harga diri siapa pun tidak perlu dibawa ke dalamnya.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w44-04-kode-jalan-komentar-sedikit',
    title: '“Kalau Kodenya Jalan, Komentarnya Pasti Sedikit”',
    excerpt: 'Kode yang berjalan baru menjawab satu pertanyaan. Pemeriksa membawa pertanyaan lain: bisa dibaca atau tidak, dan apa yang terjadi saat keadaannya tidak ideal.',
    tags: ['Code review', 'Kualitas kode'],
    lead: 'Kamu mencobanya puluhan kali dan tidak pernah gagal. Lalu datang belasan komentar, dan rasanya seperti ada yang tidak percaya kepadamu.',
    sections: [
      { id: 'masuk-akal', title: 'Kenapa keyakinan ini terasa benar', body:
        p('Saat belajar sendiri, “jalan” adalah garis akhir. Tugas kuliah dinilai dari keluarannya. Latihan daring memberi centang hijau begitu semua kasus lolos. Bertahun-tahun, tidak ada orang yang membuka berkasmu dan bertanya mengapa fungsinya dinamai begitu.',
          'Maka wajar kalau kamu menganggap komentar sebagai daftar hal yang rusak. Kalau tidak ada yang rusak, seharusnya tidak ada komentar. Logikanya rapi, hanya saja titik awalnya keliru.') },
      { id: 'pertanyaan', title: 'Pertanyaan yang dibawa pemeriksa', body:
        p('Mencoba kode menjawab satu pertanyaan: apakah hasilnya benar ketika dicoba oleh pembuatnya, di perangkatnya, dengan data yang ia pilih? Itu pertanyaan penting. Pemeriksa datang dengan pertanyaan yang berbeda, dan sebagian besar tidak bisa dijawab dengan menekan tombol.') +
        vs('Dua orang melihat kode yang sama', 'Yang kamu buktikan', 'Yang ditanyakan pemeriksa',
          ['Hasilnya benar', 'Apakah orang lain paham caranya?'],
          ['Jalan di jaringanku', 'Apa yang terjadi saat sinyal putus?'],
          ['Jalan untuk dataku', 'Bagaimana kalau datanya kosong?'],
          ['Selesai hari ini', 'Mudahkah diubah tahun depan?']) +
        p('Tidak satu pun pertanyaan di kolom kanan menuduhmu lupa mencoba. Mereka bertanya tentang keadaan yang memang tidak terlihat dari percobaanmu.') },
      { id: 'contoh', title: 'Contoh: pinjam buku di perpustakaan', body:
        p('Ambil fitur perpanjangan pinjaman. Anggota menekan tombol, tanggal kembali bertambah tujuh hari. Kamu mencobanya, tanggalnya berubah, selesai. Kodenya jalan.') +
        table(['Komentar yang masuk', 'Apakah kodenya rusak?', 'Kenapa tetap berguna'],
          ['Kenapa angka 7 ditulis langsung di sini?', 'Tidak', 'Aturan masa pinjam bisa berubah dan perlu mudah ditemukan'],
          ['Kalau bukunya sudah dipesan orang lain?', 'Tergantung aturannya', 'Membuka keadaan yang belum dibicarakan'],
          ['Tim biasa menaruh hitungan tanggal di satu berkas', 'Tidak', 'Orang berikutnya akan mencari di sana'],
          ['Kalau tombolnya ditekan dua kali?', 'Bisa jadi', 'Tanggalnya mungkin bertambah empat belas hari']) +
        p('Empat komentar, dan percobaanmu tadi tetap sah. Bahkan dua di antaranya sama sekali tidak meminta perubahan perilaku. Yang mereka jaga adalah orang yang akan membuka berkas ini setelah kamu lupa isinya.') },
      { id: 'harga', title: 'Harga dari keyakinan ini', body:
        p('Kalau kamu percaya kode yang jalan pantas bebas komentar, setiap catatan akan terasa seperti tuduhan. Kamu membalas dengan “tapi ini sudah kucoba”, sementara yang ditanyakan adalah hal lain. Percakapannya berputar tanpa bertemu.',
          'Kerugian yang lebih sunyi terjadi sebelum mengirim. Kamu memeriksa hasil berkali-kali dan tidak pernah membaca ulang kodenya sebagai orang asing. Padahal beberapa menit membaca ulang bisa menangkap banyak hal yang nantinya muncul sebagai komentar.',
          'Keyakinan ini juga membuatmu keliru menilai rekan. Ketika seseorang memberi banyak catatan pada kode yang berjalan, kamu menyebutnya mencari-cari. Bisa jadi ia hanya menjawab pertanyaan yang belum sempat kamu ajukan.') },
      { id: 'baca-ulang', title: 'Baca ulang sebagai orang asing', body:
        p('Cara termurah untuk merasakan sudut pandang pemeriksa adalah meminjam kursinya. Sebelum mengirim, buka tampilan perubahannya di alat review, tempat yang sama dengan yang akan dilihat rekanmu. Jangan baca di editor, karena di sana matamu sudah hafal.') +
        ul('Berhenti di setiap nama yang harus kamu ingat-ingat artinya.',
          'Tunjuk setiap pemanggilan jaringan atau penyimpanan, lalu tanyakan apa yang terlihat kalau itu gagal.',
          'Cari angka dan teks yang muncul tanpa penjelasan.',
          'Hapus sisa percobaan, seperti log dan baris yang dimatikan.') +
        p('Untuk fitur perpanjangan tadi, pembacaan seperti ini kemungkinan besar sudah menemukan angka 7 dan tombol yang bisa ditekan dua kali. Kamu masih akan menerima komentar tentang hal yang memang tidak bisa kamu ketahui sendiri, dan itu bagian yang paling berharga.') },
      { id: 'ganti', title: 'Keyakinan yang lebih berguna', body:
        p('Coba ganti dengan ini: ' + b('kode yang jalan adalah syarat untuk mulai direview.') + ' Mencoba kode adalah bagianmu, supaya pemeriksa tidak menghabiskan waktu pada hal yang langsung gagal. Setelah itu barulah percakapan yang lebih menarik dimulai.',
          'Kamu bisa membantu percakapan itu dengan menuliskan apa yang sudah dan belum dicoba saat mengirim:') +
        quote('“Sudah kucoba: perpanjang sekali, dan perpanjang buku yang terlambat. Belum kucoba: buku yang sedang dipesan orang lain, karena aku belum tahu aturannya.”') +
        p('Kalimat terakhirnya sering mengubah satu komentar menjadi satu jawaban langsung.') },
      { id: 'benar', title: 'Kapan keyakinan itu ada benarnya', body:
        p('Untuk naskah sekali pakai, misalnya memindahkan daftar nama dari satu lembar ke lembar lain lalu dihapus, “jalan” memang hampir seluruh ceritanya. Tidak ada orang lain yang akan merawatnya.',
          'Benar juga bahwa kode yang belum dicoba biasanya mengundang lebih banyak komentar. Jadi teruslah mencoba sebelum mengirim. Hanya saja, jangan menjadikan sepinya komentar sebagai hadiah yang dijanjikan. Kiriman tanpa komentar kadang berarti kodenya sangat jelas, dan kadang berarti belum ada yang benar-benar membacanya.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w44-05-satu-jam-khusus-membaca-review',
    title: 'Satu Jam Khusus untuk Membaca Review',
    excerpt: 'Matikan lonceng, tentukan jam, baca semuanya sekali tanpa membalas. Langkah lengkap agar review yang ramai tidak memotong seluruh harimu.',
    tags: ['Code review', 'Fokus kerja'],
    lead: 'Dua puluh komentar yang dibaca dalam satu duduk adalah pekerjaan setengah jam. Dua puluh komentar yang datang satu per satu bisa menghabiskan seharian.',
    sections: [
      { id: 'gagasan', title: 'Gagasannya: balikkan kendalinya', body:
        p('Selama lonceng menyala, jadwalmu ditentukan oleh kecepatan mengetik orang lain. Setiap getar menarikmu keluar dari pekerjaan, memberimu sepotong informasi, lalu meninggalkanmu dengan rasa ada yang belum beres.',
          'Praktik ini memindahkan kendalinya kepadamu. Komentar boleh datang kapan saja. Kamu yang menentukan kapan membacanya, dan kamu membacanya sebagai satu kesatuan.') +
        range('Satu siang, dua cara membaca', 'Angka hanya contoh untuk membandingkan, dalam menit.', 'menit', 180,
          { name: 'Membuka tiap getar', from: 60, to: 180, note: 'terpotong-potong' },
          { name: 'Satu waktu khusus', from: 25, to: 45, note: 'sekali duduk' }) },
      { id: 'langkah', title: 'Lima langkahnya', body:
        ol(b('Bisukan notifikasi review di HP.') + ' Biarkan panggilan dan pesan langsung tetap menyala. Kebanyakan alat review punya pengaturan terpisah untuk ini, atau kamu bisa membisukan aplikasinya selama beberapa jam.',
          b('Tentukan jamnya sejak awal.') + ' Pilih waktu yang jelas, misalnya pukul dua siang. “Nanti kalau sempat” akan membuatmu terus memikirkannya.',
          b('Beri tahu pemeriksa.') + ' Satu kalimat cukup: kapan kamu membaca dan ke mana ia bisa menghubungi kalau ada yang mendesak.',
          b('Kerjakan tugas lain yang kecil dan tertutup.') + ' Hindari memulai pekerjaan berat yang menuntut ingatan tentang kode yang sedang direview.',
          b('Saat jamnya tiba, baca dari awal sampai akhir.') + ' Jangan membalas dan jangan memperbaiki. Pegang satu tujuan: tahu apa saja yang dibicarakan.') +
        p('Langkah kelima paling sulit ditaati. Tanganmu akan gatal membetulkan salah ketik di komentar kedua. Tahan. Komentar kelima belas mungkin menyarankan bagian itu dihapus.') },
      { id: 'contoh', title: 'Contoh lengkap: jadwal posyandu', body:
        p('Misalkan perubahanmu menambahkan pengingat jadwal timbang balita, dan kamu mengirimkannya pukul 10.40. Begini satu harinya berjalan.') +
        table(['Jam', 'Yang kamu lakukan', 'Yang tidak kamu lakukan'],
          ['10.40', 'Kirim kode, tulis apa yang sudah dicoba', 'Menunggu di halaman review'],
          ['10.45', 'Bisukan lonceng, kabari pemeriksa', 'Mematikan semua saluran'],
          ['11.00', 'Memperbarui teks bantuan di halaman lain', 'Mengintip “sebentar saja”'],
          ['14.00', 'Membaca sembilan komentar berurutan', 'Mengetik balasan'],
          ['14.20', 'Menulis ringkasan tiga baris', 'Memperbaiki kode'],
          ['14.30', 'Baru mulai memilah dan bekerja', 'Mengejar semuanya sekaligus']) +
        p('Ringkasan pukul 14.20 bisa sependek ini: “Ada soal zona waktu pengingat, ada pertanyaan tentang balita yang pindah wilayah, sisanya nama dan teks.” Tiga baris itu mengubah sembilan kotak menjadi sesuatu yang bisa kamu ceritakan ke orang lain.') },
      { id: 'pesan', title: 'Kalimat untuk pemeriksa', body:
        p('Kekhawatiran paling umum adalah dikira tidak peduli. Kekhawatiran itu selesai dengan pemberitahuan yang jelas:') +
        quote('“Kodenya sudah siap dilihat. Reviewnya akan kubaca sekaligus jam dua siang supaya utuh. Kalau ada yang perlu dijawab lebih cepat, panggil aku langsung ya.”') +
        p('Pesan ini juga membantu rekanmu. Ia tahu kamu tidak menunggu di seberang layar, jadi ia boleh membaca pelan-pelan dan mengubah pikirannya tanpa membuatmu ikut naik turun.') },
      { id: 'periksa', title: 'Daftar periksa sebelum membalas apa pun', body:
        checks('Aku siap mulai membalas kalau',
          'Pemeriksa sudah menandai reviewnya selesai, atau sudah berhenti menambah komentar.',
          'Semua komentar sudah kubaca sekali, termasuk yang paling bawah.',
          'Aku bisa menyebut topiknya tanpa melihat layar.',
          'Aku tahu komentar mana yang belum kupahami.',
          'Aku tidak sedang lapar, terburu-buru, atau berdiri di antrean.') +
        p('Butir kelima terdengar remeh, tetapi keadaan badanmu ikut membentuk nada balasanmu.') },
      { id: 'gagal', title: 'Tempat praktik ini biasanya gagal', body:
        p('Kegagalan pertama adalah mengintip. Kamu sudah membisukan lonceng, tetapi tab reviewnya tetap terbuka di sebelah pekerjaan lain. Tutup tabnya. Tautannya tidak akan hilang.',
          'Kegagalan kedua adalah jam yang bergeser. Pukul dua datang bersamaan dengan rapat, lalu kamu menundanya tanpa memberi kabar. Pindahkan ke jam yang jelas dan sampaikan perubahannya, supaya rekanmu tidak menebak-nebak.',
          'Kegagalan ketiga lebih halus: membaca sekaligus, lalu langsung mengerjakan semuanya sekaligus juga. Jam khusus ini hanya untuk memahami. Kalau pekerjaannya ternyata besar, masukkan ke rencana besok dan sampaikan perkiraannya sore ini.') },
      { id: 'sesuaikan', title: 'Menyesuaikannya dengan timmu', body:
        p('Di tim yang tersebar di beberapa zona waktu, satu jam baca per hari mungkin terlalu lambat. Coba dua waktu tetap, misalnya setelah makan siang dan sebelum pulang. Prinsipnya sama: kamu yang memanggil komentar, bukan sebaliknya.',
          'Di tim yang duduk berdekatan, alat review kadang bisa diganti sebagian dengan duduk berdua selama lima belas menit. Tetap minta hal pentingnya ditulis, supaya ada jejaknya.',
          'Dan untuk perbaikan gangguan yang sedang berjalan, lupakan seluruh praktik ini. Nyalakan lonceng dan jawab segera. Jam khusus adalah alat untuk hari biasa, yang untungnya jauh lebih sering datang.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w44-06-mengingat-review-pertamamu',
    title: 'Mengingat Lagi Review Pertamamu',
    excerpt: 'Berapa komentar yang datang, apa yang kamu lakukan sesudahnya, dan kalimat mana yang masih tertinggal? Jawabannya menunjukkan kebiasaanmu menerima masukan.',
    tags: ['Refleksi', 'Code review'],
    lead: 'Hampir semua orang yang menulis kode dalam tim punya ingatan tentang kiriman pertamanya. Yang menarik adalah bagian mana yang diingat.',
    sections: [
      { id: 'ambil', title: 'Ambil satu ingatan dulu', body:
        p('Cari satu kejadian yang jelas: pertama kali kode buatanmu dibaca dan dikomentari orang lain. Bisa di kantor, di tugas kelompok, di proyek sumber terbuka, atau ketika seorang teman membuka laptopmu dan bertanya, “Ini maksudnya apa?”',
          'Kalau kamu belum pernah mengalaminya, pakai kejadian lain yang serupa. Tulisan yang dicoret guru, desain poster yang dikembalikan panitia, atau masakan yang dikomentari orang rumah. Polanya cukup mirip untuk dipelajari.',
          'Tulis tiga baris: apa yang kamu kirim, berapa banyak masukannya, dan apa yang kamu lakukan dalam satu jam sesudahnya. Jangan memperindah baris ketiga.') },
      { id: 'jam-pertama', title: 'Apa yang kamu lakukan di jam pertama?', body:
        p('Reaksi pertama jarang dipilih dengan sadar, justru karena itu ia berguna untuk dilihat.') +
        table(['Yang kamu lakukan', 'Yang mungkin sedang kamu jaga', 'Yang bisa dicoba lain kali'],
          ['Langsung membalas semuanya', 'Kesan bahwa kamu tanggap', 'Baca sampai habis sebelum mengetik'],
          ['Menutup laptop', 'Dirimu dari rasa malu', 'Tetap tutup, tetapi tulis jam kembalinya'],
          ['Langsung memperbaiki dari atas', 'Rasa punya kendali', 'Cari dulu yang paling berat'],
          ['Mencari kopi atau teman bicara', 'Jarak supaya kepala dingin', 'Ceritakan isinya, jangan cuma jumlahnya'],
          ['Membantah dalam hati', 'Keyakinan pada keputusanmu', 'Ubah satu bantahan menjadi pertanyaan']) +
        p('Tidak ada baris yang memalukan. Menutup laptop bisa jadi keputusan paling sehat sore itu, asalkan kamu membukanya lagi.') },
      { id: 'tersisa', title: 'Komentar mana yang masih kamu ingat?', body:
        p('Sekarang coba ingat satu komentar secara utuh. Lalu lihat jenisnya, karena yang bertahan di ingatan menceritakan sesuatu.') +
        ul(b('Yang kamu ingat isinya.') + ' Misalnya, “jangan simpan nomor telepon sebagai angka karena nol di depan hilang.” Komentar itu sudah menjadi pengetahuan. Kamu mungkin memakainya sampai sekarang.',
          b('Yang kamu ingat nadanya.') + ' Kamu lupa kodenya, tetapi ingat rasa panas di wajah. Pertanyaan berikutnya: apakah nadanya memang begitu, atau kamu membacanya saat sedang takut?',
          b('Yang kamu ingat cuma jumlahnya.') + ' Ini paling umum. Pelajarannya ada di sana, tetapi belum pernah benar-benar sampai kepadamu.') +
        p('Kalau tempat penyimpanannya masih bisa dibuka, lihat kembali halaman review itu. Banyak orang terkejut menemukan kalimat yang jauh lebih biasa daripada ingatannya.') },
      { id: 'sisi-lain', title: 'Kalau sekarang kamu yang memberi komentar', body:
        p('Ingatan ini punya kegunaan kedua. Suatu hari kamu akan memeriksa kode pertama milik orang lain, dan orang itu akan duduk di antrean makan siang dengan saku yang bergetar.') +
        cycle('Ingatan yang diteruskan', 'Cara kamu menerima review pertama ikut membentuk cara kamu memberi yang berikutnya.', 'Review',
          ['Ingat', 'Bagian mana dulu yang membuatmu ciut?'],
          ['Pahami', 'Apakah karena isi, jumlah, atau tidak adanya konteks?'],
          ['Ubah', 'Kirim komentar sekaligus, dengan satu ringkasan di atas.'],
          ['Teruskan', 'Orang baru belajar bahwa ramai itu biasa.']) +
        p('Satu kalimat pembuka sudah berpengaruh besar. “Jangan kaget sama jumlahnya, kebanyakan soal nama. Yang penting cuma nomor empat” menghemat satu siang yang buruk bagi seseorang.') },
      { id: 'sekarang', title: 'Bandingkan dengan review terakhirmu', body:
        p('Sekarang letakkan dua kejadian berdampingan: review pertama dan review yang paling baru. Apa yang berubah pada satu jam sesudahnya?',
          'Kalau kamu sekarang membaca lebih tenang, cari tahu penyebabnya. Mungkin kamu sudah mengenal pemeriksanya, mungkin kamu sudah tahu kebiasaan tim. Itu berarti ketenanganmu bergantung pada tempat, dan bisa hilang ketika kamu pindah. Ada baiknya kebiasaannya ditulis supaya ikut terbawa.',
          'Kalau rasanya masih sama beratnya, perhatikan apakah ada topik yang selalu kembali. Rasa takut yang bertahan lama kadang menunjuk pada satu celah pengetahuan yang bisa dipelajari dalam beberapa sore. Bisa juga ia menunjuk pada cara tim memberi masukan yang memang kasar, dan itu layak dibicarakan dengan ketua tim.',
          'Kalau tidak ada yang berubah karena kamu jarang direview, itu juga jawaban. Mintalah seseorang membaca satu perubahan kecilmu. Tanpa pembaca, kamu hanya punya pendapatmu sendiri tentang kode itu.') },
      { id: 'langkah', title: 'Satu langkah dari sini', body:
        p('Pilih satu saja, sesuai jawabanmu tadi:') +
        ul('Kalau kamu cenderung bereaksi terlalu cepat, tulis di kertas tempel: “baca sampai habis dulu.” Tempel di dekat layar.',
          'Kalau kamu cenderung menghindar, buat perjanjian kecil bahwa setiap review dibuka lagi paling lambat besok pagi, walaupun hanya untuk membaca.',
          'Kalau kamu hanya ingat jumlah, ambil review terakhirmu dan tulis isinya dalam tiga topik.',
          'Kalau ingatanmu baik-baik saja, kirim pesan pendek kepada orang yang dulu memeriksa kodemu. Kebanyakan pemeriksa tidak pernah tahu komentarnya mana yang berguna.') +
        p('Review pertama hanya terjadi sekali. Cara menerimanya bisa kamu latih di setiap review sesudahnya, dan yang berikutnya mungkin sedang ditulis rekanmu sekarang.') },
    ],
  },
];
