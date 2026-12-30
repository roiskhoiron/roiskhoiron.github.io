import { p, ul, ol, b, quote, table, vs, checks, story, iceberg, dots, receipt, range, hub, fig, row, node, arr, pre } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w05-07-membayangkan-hari-sempurna',
    title: 'Rencanamu Memakai Hari yang Hampir Tidak Pernah Ada',
    excerpt: 'Rencana yang meleset sering tidak salah hitung langkahnya. Ia salah memilih jenis hari. Lihat bagaimana hari terbaik diam-diam menjadi satuan ukurmu.',
    tags: ['Estimasi', 'Perencanaan'],
    lead: 'Kamu menulis “2 hari” di rencana. Hari yang mana? Kalau diperiksa, biasanya itu hari yang tenang, tanpa rapat, dengan kode yang langsung benar.',
    sections: [
      { id: 'rencana', title: 'Rencana yang tampak masuk akal', body:
        p('Sebuah klinik ingin pasien bisa mengganti jadwal periksa sendiri lewat aplikasi. Kamu duduk dan memecah pekerjaannya dengan tertib. Hari pertama untuk layar pilih jadwal baru dan pemeriksaan slot kosong. Hari kedua untuk memberi tahu bagian pendaftaran, menguji, lalu merilis.',
          'Langkah-langkahnya benar. Urutannya benar. Kalau ada yang memeriksa rencanamu, ia mungkin mengangguk. Masalahnya terletak pada kata yang paling biasa di sana: “hari”.',
          'Hari dalam rencana itu berisi delapan jam penuh. Slot dokter tersimpan rapi. Orang pendaftaran membalas pesan dalam lima menit. Tidak ada yang sakit, tidak ada yang memanggilmu. Kamu sudah merencanakan pekerjaan nyata di atas kalender khayalan.') },
      { id: 'ingatan', title: 'Kenapa hari terbaik yang terpanggil', body:
        p('Saat kamu bertanya “apa yang bisa kukerjakan dalam sehari?”, ingatan mencari contoh. Hari yang menyala paling terang adalah hari yang memuaskan: kantor sepi, semuanya mengalir, dan sorenya kamu pulang dengan bangga.',
          'Hari biasa sulit dipanggil karena tidak punya cerita. Sejam membantu rekan, empat puluh menit menunggu akses, satu rapat yang molor. Semuanya nyata, dan tidak satu pun terasa layak diingat.',
          'Ada nama untuk kecenderungan yang lebih luas ini: planning fallacy, istilah dari psikolog Daniel Kahneman dan Amos Tversky. Orang cenderung meremehkan waktu untuk tugasnya sendiri, walaupun tahu bahwa tugas serupa dulu memakan waktu lebih lama. Kita terpaku pada rencana di depan mata dan lupa bertanya bagaimana biasanya rencana semacam itu berakhir.') },
      { id: 'dua-kesalahan', title: 'Dua kesempurnaan yang bertumpuk', body:
        p('Hari sempurna sebenarnya mengandung dua asumsi yang berbeda, dan keduanya perlu dipisahkan karena obatnya berbeda.') +
        table(['Asumsi', 'Bunyinya di kepalamu', 'Yang biasanya terjadi'],
          ['Waktunya utuh', '“Besok aku kerjakan seharian”', 'Hari terpotong rapat, pesan, dan bantuan mendadak'],
          ['Jalannya mulus', '“Tinggal cek slot kosong”', 'Ada dokter pengganti, ada slot ganda, ada hari libur']) +
        p('Asumsi pertama menyangkut kalendermu. Kamu dapat memeriksanya tanpa membuka kode. Asumsi kedua menyangkut pekerjaannya, dan hanya terungkap kalau kamu menengok data serta alurnya.',
          'Ketika keduanya meleset bersamaan, akibatnya saling menguatkan. Pekerjaan yang membesar harus dimasukkan ke hari yang mengecil. Contoh hitungannya: tugas yang kamu kira 16 jam ternyata 20 jam. Kalau waktu utuhmu 4 jam sehari, itu lima hari kerja, sementara rencananya dua.') +
        fig('Dari dua hari menjadi lima', 'Angka contoh. Tidak ada bencana di sini, hanya dua asumsi yang dibuat wajar.',
          row(node('16 jam', 'perkiraan awal'), arr('slot ganda'), node('20 jam', 'pekerjaan sebenarnya'), arr('4 jam utuh/hari'), node('5 hari', 'di kalender', true))) },
      { id: 'biasa', title: 'Ganti pertanyaannya', body:
        p('Pertanyaan “berapa lama ini kalau dikerjakan?” hampir pasti memanggil hari terbaik. Pakai pertanyaan yang memaksa kepalamu memilih hari lain:') +
        ul(b('Kalau mulai Senin lalu, sudah sampai mana sekarang?') + ' Minggu lalu punya rapat dan gangguan yang nyata, sehingga kamu tidak bisa menghapusnya.',
          b('Di hari yang mana di kalenderku ini akan dikerjakan?') + ' Tunjuk kotaknya. Sering kali Selasa yang kamu bayangkan sudah separuh terisi.',
          b('Kalau rekanku yang mengerjakan, berapa perkiraanku?') + ' Kita lazimnya lebih realistis tentang orang lain karena tidak ikut merasakan niat baiknya.') +
        p('Pertanyaan pertama layak dijadikan kebiasaan. Ia menukar masa depan yang kosong dengan masa lalu yang penuh, dan jawabannya bisa kamu dapatkan dalam semenit.') },
      { id: 'tulis', title: 'Tulis asumsinya di samping angka', body:
        p('Kalau kamu masih ingin memakai angka dua hari, tuliskan apa saja yang harus benar supaya angka itu berlaku. Untuk klinik tadi: dua hari tanpa rapat, jadwal dokter tersimpan dalam satu tempat, dan bagian pendaftaran bisa menguji pada hari kedua.',
          'Baca daftar itu pelan-pelan. Kalau kamu ragu pada satu baris saja, dua hari adalah batas bawah. Katakan demikian kepada orang yang menunggu, supaya mereka tidak membacanya sebagai janji.',
          'Daftar ini juga berguna di tengah jalan. Saat jadwal dokter ternyata tersebar di dua tabel, kamu tahu persis asumsi mana yang gugur dan bisa menjelaskannya tanpa mencari-cari alasan.') },
      { id: 'batas', title: 'Hari sempurna tetap ada gunanya', body:
        p('Membayangkan jalan mulus tidak perlu dibuang. Ia berguna untuk menguji apakah sebuah ide layak: kalau dalam keadaan terbaik pun butuh tiga bulan, kamu bisa memutuskan sekarang. Ia juga membantu menyusun urutan langkah.',
          'Ada pula pekerjaan yang memang dilakukan dalam kondisi hampir ideal, misalnya ketika kamu sengaja memblokir dua hari dan tim sepakat tidak mengganggu. Kalau hari itu sudah benar-benar dijaga, pakai saja sebagai dasar.',
          'Bahayanya muncul ketika kasus terbaik berganti nama menjadi perkiraan. Beri nama yang jujur, “paling cepat dua hari”, dan sebagian besar masalahnya sudah berkurang. Hari baik boleh datang sebagai hadiah. Rencanamu jangan bergantung kepadanya.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w05-08-rencana-terlalu-rapi',
    title: 'Rencana Dua Harimu Rapi, Lalu HP Bergetar',
    excerpt: 'Rencana tersusun bersih, lalu ada yang minta bantuan sebentar. Pelajari cara membaca momen ini dan menata ulang harimu sebelum rencananya diam-diam runtuh.',
    tags: ['Perencanaan', 'Fokus'],
    lead: 'Kamu baru menutup buku catatan dengan perasaan puas. Dua hari, enam langkah, semuanya kebagian tempat. Lalu layar HP-mu menyala: “Ada waktu sebentar?”',
    sections: [
      { id: 'getar', title: 'Pesan yang tidak punya baris', body:
        p('Kamu sedang membangun fitur pesan-dulu untuk toko roti: pembeli memilih roti malam ini, mengambilnya besok pagi. Rencanamu tersusun rapi per setengah hari. Lalu kasir toko mengirim pesan bahwa struk tidak mau tercetak, dan antreannya sudah sampai pintu.',
          'Tentu kamu bantu. Tidak ada pilihan yang masuk akal selain itu. Setelah selesai, kamu kembali ke meja dan membuka rencana, mencari tempat untuk menaruh satu jam yang baru saja hilang. Tempatnya tidak ada.') +
        story('Senin menurut rencana dan kenyataan', 'Contoh satu hari. Tidak ada kejadian yang pantas disebut musibah.',
          { at: '09.00', title: 'Mulai sesuai rencana', text: 'Layar pilih roti dikerjakan.', mood: 'up' },
          { at: '09.50', title: 'Struk macet', text: 'Membantu kasir lewat telepon, lalu menunggu ia mencoba.', tag: '55 menit' },
          { at: '10.45', title: 'Kembali ke kode', text: 'Butuh waktu untuk ingat tadi sampai di mana.', tag: '15 menit' },
          { at: '14.00', title: 'Obrolan mendadak', text: 'Pemilik toko ingin membahas foto produk.', tag: '40 menit' },
          { at: '17.00', title: 'Hari selesai', text: 'Langkah pagi rampung, langkah siang baru dibuka.', mood: 'down' }) },
      { id: 'sebenarnya', title: 'Yang sedang terjadi', body:
        p('Godaan pertama adalah menyalahkan gangguannya. Kalau saja struk itu tidak macet, rencanamu berjalan. Coba lihat dua minggu ke belakang: adakah minggu tanpa kejadian semacam itu? Kalau hampir tidak ada, yang keliru adalah rencananya. Ia memperlakukan hal rutin sebagai kejutan.',
          'Ada pula biaya kedua yang tidak terlihat di riwayat telepon. Setelah berpindah tugas, kamu perlu membangun kembali isi kepalamu: berkas mana, kasus apa, kenapa tadi menulis baris itu. Gangguan lima belas menit dapat menghabiskan hampir dua kali lipatnya.',
          'Kerapian rencana justru menyembunyikan ini. Halaman yang penuh terlihat matang. Padahal rencana yang matang biasanya punya ruang kosong.') },
      { id: 'tanda', title: 'Tanda bahwa rencanamu terlalu rapi', body:
        p('Kamu bisa mengenalinya sebelum HP bergetar:') +
        ul('Jumlah jam pada rencana sama persis dengan jam kerjamu.',
          'Setiap langkah harus selesai tepat waktu agar langkah berikutnya bisa dimulai.',
          'Langkah terakhir memuat tiga kata sekaligus, seperti “uji, perbaiki, rilis”.',
          'Tidak ada satu pun baris yang melibatkan nama orang lain, padahal kamu butuh jawabannya.') +
        p('Tanda ketiga sering menipu. Ketika ruang di halaman habis, pengujian dan perbaikan dijejalkan ke satu baris pendek. Itulah baris yang biasanya memakan sehari penuh.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah gangguan pertama', body:
        p('Jangan langsung menggenjot tenaga untuk mengejar. Gunakan sepuluh menit untuk membuat rencananya jujur kembali.') +
        ol(b('Catat gangguannya (1 menit).') + ' Tulis “struk, 55 menit” di rencana yang sama. Jangan mengandalkan ingatan.',
          b('Tandai posisi kodemu (2 menit).') + ' Tinggalkan catatan pendek tentang langkah berikutnya, agar mudah melanjutkan jika terpotong lagi.',
          b('Hitung ulang sisa hari (3 menit).') + ' Berapa jam yang tersisa, dan langkah mana yang tidak lagi muat?',
          b('Pilih yang digeser (2 menit).') + ' Pindahkan satu langkah ke besok secara sadar.',
          b('Kabari kalau tanggal luar terpengaruh (2 menit).') + ' Satu kalimat sudah cukup.') +
        p('Langkah keempat terasa seperti menyerah. Nyatanya langkah itu memang sudah tidak muat sejak HP bergetar. Kamu hanya memindahkan kabarnya dari jam lima sore ke jam sebelas pagi.') },
      { id: 'balas', title: 'Membalas “ada waktu sebentar?”', body:
        p('Tidak semua permintaan harus dilayani saat itu juga. Yang menghentikan penjualan, seperti struk macet, ditangani sekarang. Untuk sisanya, tawarkan waktu yang jelas.') +
        quote('“Bisa, jam dua ya. Kalau ternyata menahan pembeli, langsung telepon saja.”') +
        p('Kalimat ini memberi dua hal: kepastian waktu dan jalan darurat. Orang jarang keberatan menunggu ketika tahu kapan giliran mereka dan apa yang harus dilakukan jika keadaannya memburuk.',
          'Mengumpulkan permintaan kecil ke satu jam juga membuat pagi harimu lebih utuh. Tiga gangguan masing-masing sepuluh menit yang tersebar jauh lebih mahal daripada setengah jam yang berurutan.') },
      { id: 'besok', title: 'Rencana besok dibuat berbeda', body:
        p('Sore ini, sebelum menulis rencana untuk besok, sisakan satu baris kosong di pagi hari dan satu di siang hari. Beri nama “terpakai untuk apa?” dan isi saat harinya berjalan. Kalau ternyata tidak terpakai, kamu bisa menarik pekerjaan berikutnya.',
          'Baris kosong ini tidak perlu ada di semua keadaan. Untuk tugas satu jam, rencana tertulis saja sudah berlebihan. Dan kalau kamu punya rekan yang khusus menjaga dukungan pelanggan, ruang kosongmu boleh lebih kecil.',
          'Selebihnya, ingat bahwa rencana dibuat untuk membantumu mengambil keputusan saat keadaan berubah. Rencana yang hanya cocok untuk hari tanpa getaran HP akan meninggalkanmu tepat ketika kamu memerlukannya.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w05-09-hari-terbaik-tidak-mewakili',
    title: 'Hari Terbaikmu Tidak Mewakili Minggumu',
    excerpt: 'Pengemudi tidak menghitung waktu tiba dari kecepatan tertinggi. Pekerjaanmu juga begitu: pakai laju biasa, karena janji ditagih dalam hari kalender.',
    tags: ['Estimasi', 'Produktivitas'],
    lead: 'Motor bisa melaju 80 km/jam. Tidak ada pengemudi ojek yang memakai angka itu untuk memperkirakan perjalanan 10 kilometer melewati pasar.',
    sections: [
      { id: 'laju', title: 'Kecepatan puncak dan laju perjalanan', body:
        p('Pengemudi berpengalaman tahu bedanya. Kecepatan puncak adalah yang sanggup dicapai ketika jalan kosong. Laju perjalanan adalah jarak dibagi seluruh waktu, termasuk lampu merah, putar balik, dan mencari nomor rumah. Penumpang hanya merasakan yang kedua.',
          'Pekerjaanmu juga punya dua angka seperti itu. Ada kecepatanmu ketika benar-benar mengetik, dan ada laju pekerjaan sampai tuntas dalam satu minggu nyata. Prinsipnya: ' + b('perkirakan dengan laju mingguan, sebab orang lain menunggu dalam hari kalender') + '.',
          'Kesalahan umum terjadi ketika kamu mengukur usaha dengan kecepatan puncak, lalu menyebut hasilnya sebagai tanggal.') },
      { id: 'jenis', title: 'Tiga ukuran waktu yang sering tertukar', body:
        table(['Ukuran', 'Artinya', 'Contoh pada satu tugas'],
          ['Waktu kerja', 'Jam yang benar-benar dipakai mengerjakan', '8 jam'],
          ['Waktu hari kerja', 'Hari yang dibutuhkan untuk mengumpulkan jam itu', '2–3 hari'],
          ['Waktu kalender', 'Dari mulai sampai bisa dipakai, termasuk menunggu', '1 minggu']) +
        p('Ketiganya benar untuk tugas yang sama. Ketika kamu menjawab “delapan jam”, pendengar yang tidak tahu bedanya akan mendengar “besok”. Ketika tugasnya membutuhkan persetujuan orang yang baru masuk hari Senin, besok tidak pernah mungkin sejak awal.',
          'Karena itu, sebut ukurannya. “Kerjanya sekitar delapan jam, dan baru bisa dipakai Rabu depan” menjawab dua pertanyaan sekaligus dan menghapus satu salah paham.') },
      { id: 'kenapa', title: 'Kenapa satu hari bagus menyesatkan', body:
        p('Hari terbaikmu adalah satu titik di ujung sebaran. Memakainya untuk meramal minggu depan sama seperti mengira penjualan setiap hari akan setinggi hari menjelang lebaran.') +
        range('Jam utuh untuk mengerjakan satu tugas', 'Angka contoh untuk satu minggu. Rencana biasanya mengambil baris pertama.', 'jam', 8,
          { name: 'Hari terbaik', from: 6, to: 7, note: 'terjadi sekali' },
          { name: 'Hari biasa', from: 2, to: 4, note: 'terjadi tiga kali' },
          { name: 'Hari penuh rapat', from: 0, to: 1, note: 'terjadi sekali' }) +
        p('Dalam contoh itu, seminggu berisi kira-kira 12 sampai 20 jam. Lima kali hari terbaik akan memberi 30 jam atau lebih. Selisihnya tidak berasal dari kemalasan. Selisih itu adalah pekerjaan lain yang juga sah: membantu, meninjau, berdiskusi, dan memperbaiki yang rusak.',
          'Ada hal lain yang membuat hari biasa lebih lambat daripada jumlah jamnya. Empat jam berturut-turut cukup untuk masuk ke masalah sulit. Empat potongan satu jam sering habis untuk mengingat kembali konteksnya.') },
      { id: 'lain', title: 'Contoh dari studio jahit', body:
        p('Seorang penjahit bisa menyelesaikan satu kemeja dalam lima jam jika tidak diganggu. Pelanggan yang datang hari ini tetap diberi waktu seminggu. Apakah ia melebih-lebihkan? Tidak. Ada antrean kemeja lain, ada pelanggan yang datang mengepas, ada kancing yang harus dibeli.',
          'Pelanggan juga tidak perlu tahu angka lima jam. Yang ia perlukan adalah hari pengambilan. Penjahit yang menyebut “lima jam juga jadi” akan didatangi sore harinya, dan ia tidak bisa menyalahkan siapa pun.',
          'Perhatikan bahwa penjahit itu menjawab dari laju bengkelnya secara keseluruhan. Ia tahu kira-kira berapa kemeja yang keluar tiap minggu. Pengetahuan sederhana itu lebih berguna daripada kemampuannya menghitung jahitan per menit.') },
      { id: 'retak', title: 'Di mana prinsip ini melemah', body:
        ul(b('Tugas sangat pendek.') + ' Untuk pekerjaan dua puluh menit, laju mingguan tidak relevan. Kerjakan sekarang atau sebut kapan akan mulai.',
          b('Waktu yang dijaga.') + ' Kalau tim sepakat membebaskanmu dari rapat selama tiga hari, laju minggu lalu terlalu rendah sebagai patokan.',
          b('Situasi yang berubah.') + ' Minggu pertama di tim baru, atau minggu setelah peluncuran, tidak cocok dijadikan contoh. Pilih minggu yang mirip dengan minggu yang akan kamu jalani.') +
        p('Laju biasa juga tidak memberi izin untuk pasrah. Kalau rata-ratanya hanya dua jam sehari, itu kabar penting tentang cara tim bekerja, dan layak dibicarakan terpisah dari estimasi satu fitur.') },
      { id: 'pakai', title: 'Cara memakainya dalam satu kalimat', body:
        p('Sebelum menyebut hari, ucapkan urutan ini di kepala: berapa jam kerjanya, berapa jam utuh yang biasanya kupunya, dan siapa yang harus kutunggu. Jawabannya bisa kasar. Tiga jawaban kasar dari minggu yang nyata mengalahkan satu angka mantap dari hari yang diimpikan.',
          'Contoh hasilnya: “Kerjanya sekitar sepuluh jam. Minggu ini aku punya sekitar tiga jam utuh sehari, jadi empat hari kerja. Peninjauannya menunggu tim keamanan, jadi aman kalau kita hitung sampai Selasa.” Pendengar bisa mengikuti alurnya, dan kalau ia ingin lebih cepat, ia tahu bagian mana yang bisa dibantu: kurangi rapatnya atau dahulukan peninjauannya.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w05-10-kalau-fokus-pasti-bisa',
    title: 'Mitos: “Kalau Fokus, Pasti Bisa Selesai”',
    excerpt: 'Fokus mempercepat pekerjaan yang sudah jelas, tetapi tidak bisa mempercepat izin, data, atau keputusan orang lain. Kenali batas kata ajaib ini.',
    tags: ['Produktivitas', 'Estimasi'],
    lead: '“Besok aku fokus, pasti kelar.” Kalimat ini terdengar seperti rencana. Coba cari tindakan di dalamnya, dan kamu akan menemukan sebuah harapan.',
    sections: [
      { id: 'terasa', title: 'Kenapa mitos ini begitu meyakinkan', body:
        p('Kamu punya bukti sendiri. Suatu hari kamu menutup semua percakapan, memakai penyuara telinga, dan menyelesaikan dalam tiga jam sesuatu yang tertunda seminggu. Pengalaman itu nyata, dan rasanya menyenangkan untuk dijadikan aturan.',
          'Mitos ini juga menarik karena memberimu kendali. Kalau penyebab keterlambatan adalah kurang fokus, obatnya ada di tanganmu. Kemungkinan lainnya lebih menggelisahkan: sebagian waktu ditentukan oleh hal yang tidak bisa kamu perintah.',
          'Ada unsur moralnya pula. Fokus terdengar seperti disiplin, sedangkan mempertanyakan rencana terdengar seperti alasan. Jadi orang memilih berjanji lebih keras daripada menghitung lebih teliti.') },
      { id: 'jangkauan', title: 'Sejauh mana fokus menjangkau', body:
        p('Ambil contoh bank kecil yang ingin nasabahnya mengganti nomor HP lewat aplikasi. Kamu berencana fokus penuh dua hari. Mari lihat bagian mana yang benar-benar terpengaruh.') +
        dots('Seberapa besar fokusmu menolong?', 'Gambaran untuk contoh ganti nomor HP, tanpa pengukuran.',
          ['Menulis formulir', 5, 'Sudah jelas, tinggal dikerjakan.'],
          ['Mencari sumber bug', 4, 'Butuh konsentrasi panjang.'],
          ['Menemukan kasus nomor lama hilang', 2, 'Perlu bertanya, tidak cukup berpikir.'],
          ['Persetujuan bagian kepatuhan', 0, 'Mereka punya antrean sendiri.'],
          ['Pendaftaran pengirim SMS', 0, 'Ditentukan pihak luar.']) +
        p('Dua baris terbawah tidak bergerak sedikit pun ketika kamu mematikan notifikasi. Kalau keduanya memakan empat hari, dua hari fokus menghasilkan fitur yang rapi dan belum bisa dirilis.') },
      { id: 'biaya', title: 'Yang dibayar ketika rencana bersyarat “asal fokus”', body:
        p('Rencana ini gagal dengan cara yang tidak enak. Karena syaratnya ada pada dirimu, kegagalannya juga terasa sebagai kesalahan pribadi. Kamu lembur, menghindari pesan, dan melewatkan makan siang, padahal penghambatnya ada di meja orang lain.',
          'Menghindari pesan malah memperburuk keadaan. Bagian kepatuhan mungkin sudah bertanya pada Selasa pagi dan baru kamu baca pada Rabu sore. Fokus yang terlalu rapat memutus jalur yang sedang kamu tunggu.',
          'Pelajaran yang didapat pun keliru. Setelah terlambat, kamu bertekad “lain kali lebih fokus”. Tidak ada yang berubah pada cara merencanakan, sehingga keterlambatan berikutnya tinggal menunggu giliran.') },
      { id: 'pisah', title: 'Pisahkan jenis pekerjaannya', body:
        p('Pengganti mitos ini adalah membagi pekerjaan menurut apa yang membuatnya selesai. Setiap jenis membutuhkan perlakuan yang berbeda.') +
        table(['Jenis', 'Selesai karena', 'Yang kamu lakukan'],
          ['Sudah jelas', 'Waktu tenang', 'Blokir dua atau tiga jam'],
          ['Belum jelas', 'Jawaban', 'Tanyakan hari pertama, coba dengan data asli'],
          ['Menunggu', 'Orang lain bergerak', 'Kirim lebih awal, sepakati kapan ditanya lagi'],
          ['Tidak terduga', 'Ruang kosong', 'Sediakan waktu tanpa nama']) +
        p('Lalu susun harinya: kirim permintaan yang menunggu di pagi hari, ajukan pertanyaan, baru setelah itu tutup pintu dan fokus. Dengan urutan ini, konsentrasimu berjalan bersamaan dengan pekerjaan orang lain.') },
      { id: 'baris', title: 'Tambahkan satu baris bernama', body:
        p('Buka rencanamu dan tulis satu baris: “hal yang belum kuketahui”. Beri waktu, walau kasar. Menamainya penting. Kelonggaran tanpa nama akan segera dihapus ketika ada yang bertanya kenapa jadwalnya panjang, atau ketika kamu sendiri sedang bersemangat.') +
        quote('“Formulirnya dua hari. Satu hari untuk hal yang baru ketahuan saat memakai data asli. Di luar itu, kita menunggu persetujuan kepatuhan yang sudah kukirim pagi ini.”') +
        p('Kalau seseorang ingin memangkas baris itu, percakapannya menjadi jujur: risiko mana yang kita terima? Bandingkan dengan “usahakan lebih fokus”, yang mengakhiri percakapan tanpa mengubah apa pun.') },
      { id: 'benar', title: 'Kapan fokus memang jawabannya', body:
        p('Ada kalanya mitos ini benar. Kalau pekerjaannya sudah jelas, kamu tidak menunggu siapa pun, dan satu-satunya penghalang adalah hari yang terpotong-potong, waktu tenang bisa mengubah semuanya. Menulis dokumentasi, menata ulang kode yang kamu kenal, atau menyelesaikan rancangan yang sudah disepakati termasuk golongan ini.',
          'Dalam keadaan itu pun, fokus perlu bentuk. “Besok aku fokus” masih kabur. “Rabu pukul 09.00 sampai 11.30, pesan kubalas setelahnya, dan rapat sudah dipindah” adalah rencana yang bisa diperiksa orang lain.',
          'Jadi ketika kata fokus muncul di kepalamu saat memperkirakan waktu, berhenti sebentar dan tanyakan: kalau aku bekerja sempurna, apa yang masih membuat ini belum selesai? Kalau ada jawabannya, tulis di rencana. Kalau tidak ada, silakan tutup pintu dan selesaikan.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w05-11-hitung-jam-utuh',
    title: 'Hitung Jam Utuhmu dari Kalender Minggu Lalu',
    excerpt: 'Lima belas menit bersama kalender lama memberi angka yang selama ini kamu tebak: berapa jam utuh yang kamu punya sehari. Ikuti contohnya sampai jadi.',
    tags: ['Estimasi', 'Manajemen waktu'],
    lead: 'Kamu tahu gajimu, sisa kuotamu, dan jam tutup warung langganan. Berapa jam sehari yang benar-benar kamu punya untuk mengerjakan tugas utamamu?',
    sections: [
      { id: 'jam-utuh', title: 'Apa yang dihitung sebagai jam utuh', body:
        p('Jam utuh adalah potongan waktu minimal satu jam tanpa rapat, panggilan, atau bantuan mendadak, yang bisa kamu pakai untuk pekerjaan berpikir. Batas satu jam memang kesepakatan. Alasannya sederhana: dalam celah dua puluh menit, sebagian besar waktu habis untuk mengingat kembali posisi terakhir.',
          'Celah pendek tetap berguna untuk membalas pesan atau meninjau perubahan kecil. Ia hanya tidak layak dihitung sebagai waktu mengerjakan fitur.',
          'Siapkan kalender minggu lalu, riwayat percakapan, dan kertas. Waktu yang dibutuhkan sekitar lima belas menit.') },
      { id: 'langkah', title: 'Langkahnya', body:
        ol(b('Pilih minggu yang wajar.') + ' Hindari minggu dengan cuti atau peluncuran besar.',
          b('Coret yang tercatat.') + ' Rapat, makan siang, dan acara kantor.',
          b('Coret yang tidak tercatat.') + ' Buka riwayat pesan untuk menemukan telepon, bantuan, dan obrolan panjang yang tidak pernah masuk kalender.',
          b('Lingkari sisa yang minimal satu jam.') + ' Potongan yang lebih pendek dibiarkan.',
          b('Jumlahkan, lalu bagi lima.') + ' Hasilnya rata-rata jam utuh per hari.') +
        p('Langkah ketiga menentukan mutu hasilnya. Kalender hanya mencatat gangguan yang sopan, yaitu yang meminta izin lebih dulu.') },
      { id: 'contoh', title: 'Contoh lengkap satu minggu', body:
        p('Misalkan kamu mengurus aplikasi pemesanan lapangan futsal, dengan jam kerja 09.00 sampai 17.00 dan istirahat satu jam. Di atas kertas ada tujuh jam per hari. Setelah dicoret, hasilnya seperti ini:') +
        table(['Hari', 'Yang memotong', 'Potongan ≥ 1 jam', 'Jumlah'],
          ['Senin', 'Rapat mingguan, dua telepon lapangan', '1,5 + 1', '2,5 jam'],
          ['Selasa', 'Peninjauan kode rekan', '2 + 2', '4 jam'],
          ['Rabu', 'Tiga rapat', '1', '1 jam'],
          ['Kamis', 'Jadwal bentrok, bantu pelanggan', '1 + 1,5', '2,5 jam'],
          ['Jumat', 'Hampir kosong', '2,5 + 2,5', '5 jam']) +
        p('Totalnya 15 jam. Dibagi lima, rata-ratanya 3 jam per hari, dari tujuh jam yang tersedia di atas kertas. Angka milikmu bisa jauh berbeda, dan memang itulah gunanya menghitung sendiri.',
          'Perhatikan juga Jumat. Kalau kamu hanya mengingat hari itu, kamu akan mengira punya lima jam setiap hari.') },
      { id: 'pakai', title: 'Pakai angkanya untuk satu tugas', body:
        p('Tugas berikutnya: pelanggan bisa membayar uang muka saat memesan lapangan. Kamu memperkirakan sepuluh jam kerja. Hitungannya:') +
        pre('10 jam kerja ÷ 3 jam utuh per hari = 3,3 hari\ndibulatkan ke atas            = 4 hari kerja\nmulai Rabu                   → selesai Senin') +
        p('Tanpa pembagian tadi, sepuluh jam terdengar seperti “dua hari kurang”. Empat hari kerja terlihat besar, dan kamu bisa menjelaskan asalnya baris demi baris.',
          'Kalau tugasnya jatuh pada hari tertentu, gunakan hari itu. Tugas yang harus selesai Rabu tidak bisa meminjam jam dari Jumat. Dalam contoh ini, Rabu hanya punya satu jam.') +
        quote('“Kerjanya sekitar sepuluh jam. Dengan jadwalku sekarang, itu empat hari kerja. Kalau dua rapat Rabu bisa kulewati, mungkin tiga.”') +
        p('Kalimat terakhir membuka pilihan. Orang yang membutuhkan hasil lebih cepat sekarang tahu apa yang dapat ia tukar.') },
      { id: 'salah', title: 'Kesalahan yang sering terjadi', body:
        ul(b('Memakai angka ini untuk membandingkan orang.') + ' Rekan yang jam utuhnya sedikit mungkin sedang menjaga seluruh tim tetap berjalan. Simpan hitungan ini untuk perencanaan.',
          b('Menghitung sekali lalu dipakai selamanya.') + ' Ulangi ketika peranmu berubah, misalnya saat mulai membimbing orang baru.',
          b('Mengira semua jam utuh sama.') + ' Satu jam pukul sembilan pagi dan satu jam setelah tiga rapat bisa berbeda jauh. Taruh bagian tersulit di potongan terbaik.') +
        p('Satu minggu juga contoh yang kecil. Kalau sempat, hitung dua atau tiga minggu dan lihat kisarannya. Jangan sampai mencari ketelitian menjadi pekerjaan tersendiri. Bedanya 3 dan 3,4 jam tidak mengubah keputusan apa pun.') },
      { id: 'daftar', title: 'Daftar kerja lima belas menit', body:
        checks('Kerjakan sekali jalan',
          'Minggu yang kupilih cukup mewakili.',
          'Rapat dan istirahat sudah dicoret.',
          'Riwayat pesan sudah kubuka untuk mencari bantuan mendadak.',
          'Hanya potongan minimal satu jam yang kulingkari.',
          'Rata-ratanya kutulis di tempat yang terlihat saat memperkirakan.') +
        p('Tempelkan hasilnya di atas daftar tugasmu: “jam utuh: 3”. Saat ada yang bertanya berapa lama, angka kecil itu akan mengingatkanmu untuk membagi sebelum menjawab.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w05-12-hari-kerja-sempurna',
    title: 'Kapan Terakhir Kali Hari Kerjamu Sempurna?',
    excerpt: 'Hari yang mulus menyimpan petunjuk tentang syarat kerjamu, dan gangguan rutin menyimpan petunjuk tentang rencanamu. Periksa keduanya dengan jujur.',
    tags: ['Refleksi', 'Produktivitas'],
    lead: 'Tidak ada pesan masuk, kodenya jalan, dan matahari masih terang saat kamu selesai. Coba sebutkan tanggalnya. Kalau sulit, ada yang bisa dipelajari dari situ.',
    sections: [
      { id: 'panggil', title: 'Panggil satu hari yang nyata', body:
        p('Ingat satu hari kerja yang berjalan sangat baik. Pastikan harinya sungguhan, dengan pekerjaan yang bisa kamu sebutkan. Buka riwayat kode atau pesanmu kalau perlu, sebab ingatan suka menggabungkan beberapa hari bagus menjadi satu.',
          'Tulis tanggalnya, lalu jawab: berapa minggu yang lalu itu? Kalau baru kemarin dan minggu lalu juga ada, kondisi kerjamu memang mendukung. Kalau kamu harus mundur berbulan-bulan, hari itu adalah pengecualian. Rencana yang disusun dengan patokan hari tersebut hampir pasti kependekan.') },
      { id: 'syarat', title: 'Apa yang membuatnya mungkin?', body:
        p('Hari baik jarang terjadi karena kamu mendadak menjadi orang lain. Cari syarat di sekelilingnya. Empat hal ini paling sering berperan:') +
        hub('Penyangga hari yang mulus', 'Tandai mana yang hadir pada harimu, dan mana yang kebetulan saja.', 'Hari mulus', 'hasilnya terlihat',
          ['Pekerjaannya jelas', 'Kamu tahu bentuk selesainya.'],
          ['Waktunya utuh', 'Tidak ada yang memotong pagi.'],
          ['Bahannya siap', 'Akses, data, dan jawaban sudah ada.'],
          ['Badannya segar', 'Tidurmu cukup.']) +
        p(b('Kalau syaratnya kejelasan,') + ' kamu mungkin selama ini terlalu cepat mulai menulis kode. Setengah jam memperjelas tugas pada sore sebelumnya bisa memberi lebih banyak daripada penyuara telinga mahal.',
          b('Kalau syaratnya kantor yang sepi,') + ' masalahmu adalah akses orang lain kepadamu. Itu bisa dirundingkan, misalnya dengan jam tanya yang tetap.',
          b('Kalau syaratnya bahan yang siap,') + ' ingat siapa yang menyiapkannya. Mungkin ada rekan yang membereskan data sehari sebelumnya, dan pekerjaannya tidak pernah kamu hitung.') },
      { id: 'gangguan', title: 'Gangguan apa yang selalu lupa kamu hitung?', body:
        p('Sekarang lihat arah sebaliknya. Tulis tiga hal yang memotong harimu minggu lalu. Lalu beri tanda pada yang juga terjadi minggu sebelumnya.') +
        iceberg('“Seharian mengerjakan laporan”', 'Contoh isi satu hari pegawai toko buku yang juga mengurus situsnya.', 'Laporan penjualan, setengah jadi',
          'Dua pembeli menanyakan pesanan', 'Kata sandi rekan harus dipulihkan', 'Rapat singkat yang menjadi empat puluh menit', 'Menunggu berkas dari bagian gudang') +
        p('Yang kamu beri tanda sudah tidak pantas disebut gangguan. Itu bagian dari pekerjaanmu yang belum punya nama di rencana. Kalau setiap Senin ada berkas gudang yang terlambat, menulis “Senin pagi: laporan” berarti merencanakan sesuatu yang sudah kamu tahu tidak akan terjadi.',
          'Kalau tidak ada satu pun yang berulang, kabarnya berbeda. Harimu dipotong oleh hal yang benar-benar acak, dan jawabannya adalah ruang kosong, sebab tidak ada pola untuk diperbaiki.') },
      { id: 'milikmu', title: 'Berapa bagian yang datang darimu?', body:
        p('Pertanyaan ini kurang nyaman, jadi jawab untuk dirimu sendiri. Dari semua potongan minggu lalu, berapa yang kamu mulai? Mengecek pesan ketika kode terasa sulit, membuka berita sebentar, atau menawarkan bantuan padahal tidak diminta.') +
        vs('Membaca jawabanmu', 'Kalau sebagian besar…', 'Mungkin artinya',
          ['Datang dari orang lain', 'Perlu kesepakatan jam dan giliran jaga'],
          ['Datang darimu saat macet', 'Tugasnya belum dipecah cukup kecil'],
          ['Datang darimu saat bosan', 'Butuh jeda sungguhan, bukan jeda curian'],
          ['Kamu tidak tahu', 'Catat satu hari saja, tanpa mengubah apa pun']) +
        p('Tidak ada jawaban yang memalukan di sini. Orang yang sering menawarkan bantuan mungkin sedang mencari rasa berguna yang tidak ia dapatkan dari tugas utamanya. Itu layak diketahui sebelum kamu memarahi diri sendiri soal disiplin.') },
      { id: 'perlu', title: 'Apakah kamu memang ingin lebih banyak hari seperti itu?', body:
        p('Hari tanpa pesan terdengar ideal sampai kamu melihatnya dari meja rekan. Mungkin seseorang menunggu jawabanmu sepanjang hari itu. Mungkin kasir menyelesaikan masalah sendirian dengan cara yang merepotkan.',
          'Bagi sebagian peran, seperti menjaga layanan pelanggan atau memimpin tim, hari yang terpotong adalah bentuk pekerjaannya. Mengejar hari sempurna akan membuatmu terus merasa gagal. Yang kamu perlukan adalah rencana dengan porsi pekerjaan pribadi yang lebih kecil, dan pengakuan bahwa sisanya juga bekerja.') },
      { id: 'langkah', title: 'Satu langkah minggu berikutnya', body:
        p('Pilih satu syarat dari hari baikmu yang bisa kamu ulang dengan sengaja, dan satu gangguan rutin yang bisa kamu beri tempat. Tulis keduanya dalam bentuk ini:') +
        quote('“Selasa pagi kujaga dua jam untuk tugas yang sudah jelas. Senin pukul sembilan kusisihkan untuk berkas gudang.”') +
        p('Dua baris itu tidak akan menghasilkan hari yang sempurna. Hasilnya lebih rendah hati: rencana yang mengenali harimu. Setelah seminggu, lihat apakah keduanya terjadi. Kalau yang pertama gagal, tanyakan siapa yang perlu tahu bahwa jam itu dijaga. Sering kali jawabannya adalah semua orang, dan kamu belum pernah memberi tahu mereka.') },
    ],
  },
];
