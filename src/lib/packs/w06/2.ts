import { p, ul, ol, b, quote, table, vs, checks, story, chat, cycle, dots, receipt, fig, row, node, arr, ask, loop, pre } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w06-07-kurang-fokus-baru-dugaan',
    title: '“Aku Pasti Kurang Fokus” Itu Baru Dugaan',
    excerpt: 'Kalimat itu terasa seperti kejujuran, padahal belum pernah diperiksa. Lihat bagaimana dugaan yang salah berubah menjadi lembur, lalu cara memutusnya.',
    tags: ['Fokus', 'Kebiasaan kerja'],
    lead: 'Menyalahkan diri sendiri terasa bertanggung jawab. Karena terdengar dewasa, jarang ada yang meminta buktinya, termasuk kamu.',
    sections: [
      { id: 'kertas', title: 'Besok fokus, katamu', body:
        p('Hasil hari ini mengecewakan, dan di perjalanan pulang kamu menemukan penjelasannya: aku kurang fokus. Buktinya terasa cukup. Kamu memang sering pindah jendela dan membalas pesan terlalu cepat.',
          'Malam itu kamu memasang aplikasi pengatur waktu dan mematikan notifikasi. Besoknya kamu datang setengah jam lebih awal ke kantor koperasi simpan pinjam tempatmu merawat aplikasinya. Pukul sepuluh, rekan baru bertanya kenapa laptopnya gagal menjalankan aplikasi. Pukul sebelas, petugas kasir menelepon karena struk angsuran tidak tercetak. Pukul dua, bendahara datang membawa selisih laporan.',
          'Sorenya kodemu bertambah dua belas baris. Kemarin sepuluh. Semua tekad itu membeli dua baris.') },
      { id: 'dugaan', title: 'Penjelasan yang terlalu cepat ketemu', body:
        p('Perhatikan urutannya. Kamu melihat hasil yang sedikit, lalu langsung melompat ke sebab di dalam dirimu. Di antara keduanya ada satu langkah yang hilang: memeriksa apa yang sebenarnya terjadi pada jam-jam itu.',
          'Kalau aplikasi lambat, kamu tidak akan berkata “servernya pasti malas”. Kamu melihat catatan, mengukur, baru menyimpulkan. Terhadap dirimu sendiri, kamu melewati semua itu.') +
        fig('Jalan pintas yang sering diambil', 'Langkah di tengah murah, tetapi hampir selalu dilompati.',
          row(node('Hasil sedikit', 'yang terlihat'), arr(), ask('Ke mana jamnya pergi?'), arr(), node('Sebab', 'baru layak disebut', true)),
          loop('Tanpa pertanyaan di tengah, sebabnya selalu “aku”.')) },
      { id: 'putaran', title: 'Hukuman yang memperburuk hasil', body:
        p('Kalau sebabnya dikira kurang tekad, obatnya sudah pasti: tambah tekad. Datang lebih pagi, pulang lebih malam, bawa laptop ke rumah. Selama beberapa hari cara ini bahkan terlihat berhasil, karena malam hari memang tidak ada kasir yang menelepon.') +
        cycle('Putaran yang memakan tenagamu', 'Setiap putaran membuat dugaan awal terasa makin benar.', 'Malu',
          ['Hasil siang sedikit.', 'Jamnya habis untuk urusan yang tidak kamu hitung.'],
          ['Kamu lembur.', 'Supaya punya sesuatu untuk disebut besok pagi.'],
          ['Kamu mengantuk.', 'Ketelitian turun pada pekerjaan yang paling rawan.'],
          ['Kesalahan muncul.', 'Satu pengaturan terhapus, setengah hari untuk membereskannya.']) +
        p('Setengah hari yang hilang itu lalu masuk ke hasil siang berikutnya. Kamu kembali ke awal dengan bukti baru bahwa dirimu bermasalah, padahal bukti itu diproduksi oleh obatnya.') },
      { id: 'habis', title: 'Fokusnya ada, sudah terpakai', body:
        p('Buka lagi hari yang tadi. Rekan baru berhasil menjalankan aplikasi. Struk angsuran tercetak. Selisih laporan bendahara ketemu. Semua itu butuh perhatian penuh, sebab membaca pesan error di laptop orang lain juga memerlukan pikiran yang tajam.',
          'Kamu ternyata mampu fokus. Perhatianmu dibelanjakan untuk hal yang tidak kamu rencanakan, dan sore harinya dompetnya kosong. Orang yang uangnya habis untuk biaya rumah sakit tidak sedang boros. Ia perlu tahu ke mana uangnya keluar, dan itu berbeda dari nasihat supaya lebih hemat.',
          'Pembedaan ini penting karena mengarah ke tindakan yang lain. Tekad mengatur keinginanmu. Ia tidak mengatur telepon kasir.') +
        table(['Kalau jamnya habis karena', 'Yang layak diubah'],
          ['Kamu membuka hal lain sendiri', 'Lingkungan dan kebiasaanmu'],
          ['Orang datang bertanya', 'Tempat jawaban disimpan, dan siapa yang menerimanya'],
          ['Menunggu pihak lain', 'Waktu kamu mengirim permintaan'],
          ['Tugasnya kabur', 'Rumusan tugas sebelum mulai']) },
      { id: 'periksa', title: 'Memeriksa sebelum memvonis', body:
        p('Pemeriksaannya tidak perlu lama. Untuk satu hari saja, setiap kali kamu berhenti dari tugas utama, catat siapa yang memulai perhentian itu: kamu, orang lain, atau keadaan. Sorenya kamu punya jawaban yang lebih kuat daripada perasaan di perjalanan pulang.',
          'Selama belum memeriksa, tahan satu keputusan: ' + b('jangan menambah jam kerja sebagai hukuman.') + ' Lembur karena tenggat yang disepakati adalah soal lain. Yang perlu ditahan adalah lembur yang tujuannya menebus rasa malu.',
          'Kalau kamu harus melaporkan hari yang sepi, laporkan apa adanya: “Kemarin tiga urusan masuk, struk angsuran sudah jalan lagi, tugasku sendiri mundur setengah hari.” Kalimat itu memberi timmu sesuatu untuk dibantu.') },
      { id: 'benar', title: 'Kalau dugaannya ternyata benar', body:
        p('Mungkin hasilnya memang menunjuk kepadamu. Sebagian besar perhentian berasal dari jempolmu yang membuka media sosial. Tidak perlu drama. Dugaan yang sudah diperiksa justru enak dikerjakan: jauhkan ponsel, tutup tab yang memanggil, kerjakan bagian tersulit pada jam terbaikmu.',
          'Kadang masalahnya juga lebih dalam. Kurang tidur berhari-hari, cemas, atau sulit berkonsentrasi di hampir semua situasi patut dibicarakan dengan orang yang kompeten, dan catatan kerja tidak bisa menggantikannya.',
          'Apa pun hasilnya, kamu sudah berpindah dari menghukum ke memeriksa. Dari sana, langkah berikutnya punya alasan.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w06-08-orang-tetap-datang-ke-meja',
    title: 'Notifikasi Sudah Mati, Orang Tetap Datang ke Mejamu',
    excerpt: 'Kamu menyiapkan hari tanpa gangguan, lalu gangguannya datang berjalan kaki. Kenali apa yang terjadi dan apa yang dilakukan sepuluh menit pertama.',
    tags: ['Fokus', 'Kerja tim'],
    lead: 'Layar ponselmu gelap, pengatur waktu berjalan, kopi masih panas. Lalu seseorang berdiri di samping kursimu dan berkata, “Maaf, sebentar aja.”',
    sections: [
      { id: 'momen', title: 'Pukul sepuluh lewat sedikit', body:
        p('Kamu mengurus sistem kasir sebuah apotek. Hari ini kamu berniat menyelesaikan perhitungan stok kedaluwarsa, dan semua notifikasi sudah kamu matikan. Dua puluh menit pertama berjalan bagus.',
          'Kemudian rekan magang datang karena aplikasinya tidak mau menyala. Belum selesai, telepon meja berbunyi: label obat tidak tercetak di loket depan, dan pasien menunggu.') +
        chat('Dari sisi mereka, kamulah yang menghilang', 'Pesan yang tidak dibalas berubah menjadi kunjungan.',
          { who: 'Loket', text: 'Label nggak keluar, bisa bantu?' },
          { who: 'Loket', text: 'Halo? Pasien sudah antre.' },
          { who: 'Loket', text: 'Oke, aku ke mejamu ya.' },
          { who: 'Kamu', text: 'Waduh, maaf, notifikasiku mati.', me: true }) +
        p('Rasanya seperti seluruh kantor bersekongkol melawan niat baikmu. Padahal mereka tidak tahu kamu punya rencana hari ini.') },
      { id: 'terjadi', title: 'Apa yang sedang terjadi', body:
        p('Kamu menutup satu pintu, sementara alasan orang mengetuk masih ada. Printer label tetap macet, dan tetap hanya kamu yang tahu cara menyalakannya. Kebutuhan itu mencari pintu lain: telepon, kursi, atau rekan sebelahmu yang diminta memanggil.',
          'Ada kerugian tambahan. Pertanyaan tertulis bisa kamu jawab dua menit kemudian, setelah menyelesaikan satu baris. Orang yang berdiri di sampingmu menuntut perhatian penuh saat itu juga. Jadi gangguannya bukan berkurang, malah naik kelas.',
          'Kalau ini terjadi, perlakukan kejadiannya sebagai kabar tentang susunan kerja timmu. Ia memberi tahu pengetahuan apa yang terkunci di kepalamu.') },
      { id: 'tanda', title: 'Tanda bahwa hari itu akan begini', body:
        ul('Kemarin ada masalah yang kamu tambal sementara, dan kamu satu-satunya yang tahu tambalannya.',
          'Ada orang baru di tim, dan panduan memasang aplikasinya terakhir diperbarui entah kapan.',
          'Hari ini jadwal yang ramai bagi pengguna, misalnya awal bulan atau hari pasar.',
          'Tidak ada yang tahu kamu sedang ingin tidak diganggu, sebab kamu hanya memberi tahu ponselmu.') +
        p('Tanda terakhir paling mudah diperbaiki. Satu pesan pagi sudah membantu: “Sampai jam sebelas aku mengerjakan stok kedaluwarsa. Kalau pelayanan berhenti, telepon saja. Selain itu kubalas jam sebelas.” Orang jadi tahu kapan boleh mengetuk dan kapan sebaiknya menunggu.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah orang datang', body:
        p('Tujuannya dua: melayani yang mendesak, dan tidak kehilangan tempatmu berhenti.') +
        story('Saat meja kamu didatangi', 'Menitnya contoh. Catatan di awal menyelamatkan lebih banyak waktu daripada kelihatannya.',
          { at: '30 detik', title: 'Tulis posisimu', text: '“Sedang mengecek obat yang tanggalnya kosong.” Baru angkat kepala.' },
          { at: 'Menit 1', title: 'Tanya akibatnya', text: 'Adakah orang yang tidak bisa dilayani sekarang?', tag: 'penentu' },
          { at: 'Menit 2–8', title: 'Kerjakan yang menahan orang', text: 'Label obat lebih dulu. Laptop rekan magang bisa menunggu pukul sebelas.' },
          { at: 'Menit 9', title: 'Simpan caranya', text: 'Tulis dua atau tiga langkah yang barusan kamu lakukan, walau berantakan.', mood: 'up' },
          { at: 'Menit 10', title: 'Kembali lewat catatanmu', text: 'Baca kalimat posisi tadi, lanjutkan dari sana.', mood: 'up' }) +
        p('Untuk yang ditunda, sebutkan jamnya. “Nanti ya” membuat orang kembali dua puluh menit kemudian untuk bertanya apakah sekarang sudah nanti.') },
      { id: 'sikap', title: 'Jangan membayar kesal kepada orangnya', body:
        p('Rekan magang yang disambut dengan helaan napas akan belajar satu hal: jangan bertanya. Lain kali ia diam selama tiga jam di depan masalah yang bisa selesai dalam lima menit, dan tidak ada yang tahu.',
          'Kesalmu mungkin sah, tetapi sasarannya adalah keadaan. Katakan yang bisa dipakai: “Boleh, jam sebelas kita lihat bareng. Sementara itu coba baca pesan error paling atas dan catat bunyinya.” Ia mendapat waktu dan pekerjaan kecil, kamu mendapat empat puluh menit.') },
      { id: 'sore', title: 'Sebelum hari itu ditutup', body:
        p('Tinjau siapa saja yang datang dan pilih satu alasan yang paling mungkin terulang. Untuk apotek tadi, printer label hampir pasti macet lagi. Tempelkan langkah menyalakannya di dekat printer, lalu minta petugas loket mencobanya sekali selagi kamu berdiri di sana.',
          'Tidak semua kedatangan perlu dicegah. Ada pertanyaan yang memang lebih baik dijawab langsung, dan tim kecil sering hidup dari obrolan semacam itu. Yang perlu dikurangi adalah kunjungan kelima untuk hal yang sama.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w06-09-diagnosis-sebelum-obat',
    title: 'Diagnosis Dulu, Baru Menambah Jam Kerja',
    excerpt: 'Dugaan yang datang bersama obatnya mudah dipercaya. Pelajari kenapa sebab yang belum diperiksa sering membuat masalah kerjamu bertambah besar.',
    tags: ['Pemecahan masalah', 'Fokus'],
    lead: 'Motor yang mogok bisa kehabisan bensin atau rusak businya. Mendorongnya lebih kuat menyelesaikan keduanya dengan sama buruknya.',
    sections: [
      { id: 'bengkel', title: 'Montir yang bertanya dulu', body:
        p('Kamu membawa motor ke bengkel dan bilang, “Tarikannya berat, kayaknya mesinnya sudah tua.” Montir yang baik tidak langsung membongkar mesin. Ia memutar roda belakang dengan tangan, dan ternyata remnya menempel terus. Lima menit, selesai.',
          'Penjelasanmu tadi tidak bodoh. Motornya memang tua, dan motor tua memang bisa berat. Hanya saja penjelasan yang masuk akal belum tentu penjelasan yang bekerja pada kasus ini.',
          'Terhadap cara kerjamu sendiri, kamu sering menjadi pelanggan sekaligus montir. Tidak ada orang kedua yang memutar rodanya.') },
      { id: 'prinsip', title: 'Prinsipnya', body:
        quote(b('Obat hanya sebaik dugaan yang mendasarinya. Kalau dugaannya salah, dosis yang lebih besar memperbesar kerugian.')) +
        p('Bagian kedua kalimat itu yang sering terlewat. Orang mengira obat yang salah paling buruk hanya tidak manjur. Menambah jam kerja untuk masalah yang sebenarnya adalah antrean izin punya efek sendiri: tidurmu berkurang, ketelitianmu turun, dan antrean izinnya tetap di tempat semula.',
          'Jadi pilihan yang aman saat belum tahu sebabnya adalah tindakan yang murah dan bisa dibatalkan. Mengamati selama satu hari termasuk di dalamnya. Lembur dua minggu tidak.') },
      { id: 'percaya', title: 'Kenapa “kurang fokus” begitu mudah dipercaya', body:
        p('Dugaan yang lemah bisa terasa kuat kalau punya sifat-sifat tertentu.') +
        dots('Yang membuat sebuah dugaan terasa benar', 'Gambaran kekuatan tarikannya, tanpa pengukuran. Hanya baris terakhir yang menyangkut kebenaran.',
          ['Selalu cocok', 5, 'Siapa pun pasti pernah melamun hari ini.'],
          ['Obatnya langsung terbayang', 5, 'Datang pagi, pulang malam.'],
          ['Terdengar bertanggung jawab', 4, 'Tidak ada yang menuduhmu mencari alasan.'],
          ['Tidak perlu bicara dengan siapa pun', 4, 'Semua bisa dikerjakan sendirian.'],
          ['Sudah diperiksa', 0, 'Belum ada yang melihat ke mana jamnya pergi.']) +
        p('Sifat pertama paling licik. Karena setiap orang kadang tidak fokus, kamu akan selalu menemukan contohnya. Dugaan yang bisa menjelaskan hari baik maupun hari buruk sebenarnya tidak menjelaskan apa-apa.') },
      { id: 'uji', title: 'Dugaan yang baik bisa kalah', body:
        p('Cara mengujinya: sebelum mencari bukti, tulis apa yang seharusnya terlihat kalau dugaanmu salah. Tanpa itu, kamu hanya mengumpulkan pembenaran.') +
        table(['Dugaan', 'Kalau benar, terlihat', 'Kalau salah, terlihat'],
          ['Aku kurang fokus', 'Kebanyakan jeda kumulai sendiri', 'Kebanyakan jeda dimulai orang atau antrean'],
          ['Tugasnya terlalu kabur', 'Aku berkali-kali membaca ulang permintaannya', 'Aku tahu langkah berikutnya tetapi tertahan'],
          ['Aku belum menguasai alatnya', 'Waktuku habis membaca dokumentasi', 'Waktuku habis di luar editor']) +
        p('Perhatikan bahwa satu hari pengamatan bisa membedakan ketiga baris itu. Kamu tidak perlu teori yang lengkap tentang dirimu. Kamu hanya perlu tahu dugaan mana yang gugur.') },
      { id: 'dapur', title: 'Hal yang sama di dapur katering', body:
        p('Sebuah dapur katering sering terlambat mengirim. Pemiliknya menduga jurumasaknya lambat, lalu menambah satu jurumasak. Kiriman tetap terlambat, dan sekarang dapur lebih sesak.',
          'Kalau seseorang berdiri di dekat pintu selama satu pagi, ia mungkin melihat makanan sudah matang pukul sembilan dan menunggu kotak kemasan sampai pukul sepuluh. Jurumasak tambahan membuat lebih banyak makanan menunggu kotak yang sama.',
          'Bentuknya persis seperti lemburmu. Bagian yang ditambah adalah bagian yang terlihat sibuk, sementara hambatannya ada satu langkah di sebelahnya.') },
      { id: 'batas', title: 'Di mana prinsip ini longgar', body:
        p('Kalau ada yang sedang terbakar, padamkan dulu. Gangguan yang merugikan pengguna sekarang boleh ditangani dengan tindakan sementara sebelum sebabnya dipahami, asal pencarian sebabnya tetap menyusul.',
          'Diagnosis juga bisa menjadi tempat sembunyi. Orang yang sudah mengamati selama sebulan dan belum mengubah apa pun sedang menunda dengan rapi. Beri batas: satu hari untuk mengamati, satu perubahan kecil, lalu lihat lagi.',
          'Dan kadang jawabannya memang “aku”. Prinsip ini tidak menjanjikan kamu bebas dari tanggung jawab. Ia hanya meminta agar vonis datang setelah pemeriksaan, sebagaimana kamu memperlakukan bug mana pun.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w06-10-mitos-matikan-notifikasi',
    title: 'Mitos: Matikan Notifikasi, Gangguan Selesai',
    excerpt: 'Mode senyap menahan bunyinya, sementara alasan orang mencarimu masih ada. Lihat apa yang benar-benar mengurangi gangguan di pekerjaanmu.',
    tags: ['Fokus', 'Dokumentasi'],
    lead: 'Mematikan bel rumah tidak mengurangi tamu. Mereka hanya mulai mengetuk jendela.',
    sections: [
      { id: 'nasihat', title: 'Nasihat yang setengah jalan', body:
        p('Hampir semua tulisan tentang fokus menyebutnya di urutan awal: matikan notifikasi. Nasihat itu murah, cepat, dan memberi rasa lega seketika. Layar jadi tenang, dan ketenangan itu kamu kira hasilnya.',
          'Untuk sebagian gangguan, memang selesai di situ. Promo aplikasi belanja, obrolan grup alumni, dan pemberitahuan pembaruan tidak akan mencarimu lewat jalan lain. Mereka tidak membutuhkanmu.',
          'Kesalahannya muncul ketika obat yang sama dipakai untuk orang yang membutuhkan sesuatu darimu.') },
      { id: 'dua', title: 'Dua jenis bunyi', body:
        p('Bayangkan kamu mengelola aplikasi penyewaan mobil. Di ponselmu, dua pemberitahuan tampak serupa: satu titik merah. Isinya jauh berbeda.') +
        table(['', 'Bunyi yang tidak butuh kamu', 'Bunyi yang butuh kamu'],
          ['Contoh', 'Promo, grup besar, berita', 'Pelanggan di garasi, kode kunci mobil ditolak'],
          ['Kalau dibisukan', 'Hilang', 'Pindah ke telepon, rekan, atau mejamu'],
          ['Yang menyelesaikan', 'Mode senyap', 'Jawaban yang bisa ditemukan tanpa kamu']) +
        p('Pertanyaan pembedanya satu: kalau aku diam selama tiga jam, apakah orang ini akan mencari jalan lain? Kalau ya, tombol senyap hanya menggeser waktunya.') },
      { id: 'sumber', title: 'Sumbernya sering berupa pengetahuan', body:
        p('Ambil kasus kode kunci yang ditolak. Petugas garasi menghubungimu karena hanya kamu yang tahu bahwa kode harus dibuat ulang setelah jadwal sewa digeser. Pengetahuan itu bernilai lima menit, dan ia tinggal di satu kepala.',
          'Selama begitu keadaannya, setiap pergeseran jadwal akan berujung kepadamu, entah lewat pesan, telepon, atau kunjungan. Kamu bisa mengubah bunyinya, tetapi jumlah kejadiannya tetap.') +
        receipt('Biaya satu pengetahuan di satu kepala', 'Contoh untuk satu pertanyaan yang sama selama sebulan.', 'jauh lebih mahal daripada satu halaman catatan',
          ['Menjawab dua belas kali', '1 jam'],
          ['Kembali ke tugas setelah terpotong', 'lebih lama daripada menjawabnya'],
          ['Pelanggan menunggu di garasi', 'setiap kali terjadi'],
          ['Hari cutimu', 'tetap berbunyi']) },
      { id: 'pengganti', title: 'Yang mengurangi kejadiannya', body:
        p('Pindahkan jawabannya ke tempat yang bisa dijangkau tanpa kamu. Caranya berurutan dari yang termurah:') +
        ol(b('Tulis sekali.') + ' Judulnya memakai kata-kata si penanya: “Kode mobil ditolak”, tidak memakai istilah sistem seperti “regenerasi token akses”.',
          b('Taruh di jalur mereka.') + ' Tautan di menu garasi lebih berguna daripada folder yang hanya kamu kenal.',
          b('Kirim halamannya saat ditanya lagi.') + ' Bantu dengan ramah, sertakan tautan, dan perbaiki kalimat yang masih membingungkan.',
          b('Beri kuncinya.') + ' Kalau langkahnya aman, biarkan petugas menekan tombolnya sendiri.',
          b('Hilangkan sebabnya.') + ' Buat aplikasi membuat ulang kode begitu jadwal digeser.') +
        vs('Bunyi yang sama, dua penanganan', 'Dibisukan', 'Dipindahkan',
          ['Petugas menunggu balasan', 'Petugas membuka halaman panduan'],
          ['Kamu dicari saat makan siang', 'Kamu tahu dari catatan sore'],
          ['Terulang bulan depan', 'Berkurang, lalu hilang setelah diperbaiki']) },
      { id: 'benar', title: 'Kapan mematikan notifikasi memang cukup', body:
        p('Jangan membuang alatnya. Kalau catatanmu menunjukkan sebagian besar jeda berasal dari ponsel yang kamu raih sendiri, mode senyap adalah obat yang tepat. Begitu juga untuk grup yang isinya jarang menyangkut pekerjaanmu.',
          'Ia juga cocok dipasangkan dengan pemberitahuan. “Aku senyap sampai pukul sebelas, yang mendesak lewat telepon” memberi orang jalan yang jelas untuk hal yang sungguh penting. Tanpa kalimat itu, diam-mu akan ditafsirkan sebagai tidak peduli.',
          'Kalau kamu sedang bertugas menjaga layanan, jangan membisukan jalur daruratnya. Atur supaya hanya hal darurat yang lewat situ, dan sepakati dengan tim apa saja yang termasuk.') },
      { id: 'coba', title: 'Coba dengan satu pertanyaan', body:
        p('Cari pertanyaan yang sudah kamu jawab minimal dua kali bulan ini. Tulis jawabannya dalam sepuluh menit, dengan judul yang meniru cara orang bertanya. Lain kali pertanyaan itu datang, kirim halamannya dan lihat apakah si penanya bisa menyelesaikannya sendiri.',
          'Kalau bisa, kamu baru saja mengurangi satu gangguan tanpa membuat siapa pun merasa ditolak. Kalau tidak, kamu tahu kalimat mana yang harus dibetulkan.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w06-11-uji-d-o-t',
    title: 'Uji D, O, T: Siapa yang Menghentikanmu Hari Ini?',
    excerpt: 'Selembar kertas dan tiga huruf cukup untuk menguji dugaan kurang fokus dalam sehari. Ada contoh hasil, cara membaca, dan tindakan sesudahnya.',
    tags: ['Fokus', 'Catatan kerja'],
    lead: 'Kamu tidak perlu aplikasi untuk mengetahui kenapa tugas utamamu tidak selesai. Kamu perlu tahu siapa yang memulai setiap jeda.',
    sections: [
      { id: 'siapkan', title: 'Persiapan dua menit', body:
        p('Pilih satu hari biasa, jangan hari libur bersama atau hari peluncuran. Tentukan satu tugas utama, tulis di bagian atas kertas, lalu buat tiga kolom:') +
        ul(b('D, diri sendiri.') + ' Kamu berhenti atas kemauanmu: membuka media sosial, membaca berita, membereskan meja.',
          b('O, orang lain.') + ' Pertanyaan, telepon, rapat dadakan, tepukan di bahu.',
          b('T, tunggu.') + ' Izin, data, jawaban, atau proses yang belum selesai.') +
        p('Sebelum mulai, tulis tebakanmu: huruf mana yang akan menang? Tebakan ini membuatmu tidak bisa berkata “sudah kuduga” kalau ternyata meleset.') },
      { id: 'aturan', title: 'Aturan mainnya', body:
        ol('Setiap kali kamu ' + b('meninggalkan tugas utama') + ', beri satu tanda di kolom yang sesuai.',
          'Tambahkan satu atau dua kata kalau sempat: “telepon agen”, “buka video”.',
          'Tandai yang ' + b('memulai') + ' jeda. Kalau orang bertanya lalu kamu lanjut menonton video, itu satu O dan satu D.',
          'Istirahat yang memang kamu rencanakan, seperti makan dan ibadah, tidak dihitung.',
          'Kalau lupa mencatat, lanjutkan saja dari sekarang.') +
        p('Tidak perlu mencatat lamanya. Dengan menghitung menit, kamu akan sibuk mengurus kertas. Untuk uji ini, sumber jeda lebih penting daripada durasinya.') },
      { id: 'contoh', title: 'Satu hari di agen perjalanan', body:
        p('Misalkan kamu merawat aplikasi pemesanan sebuah agen travel. Tugas utama hari itu: memperbaiki urutan jadwal keberangkatan. Kamu menebak D akan menang. Pukul lima sore kertasnya berisi ini:') +
        pre('Tugas: urutan jadwal    Tebakan: D\n\nD  III    video, belanja, berita\nO  IIIII  agen x3, magang, bendahara\nT  III    data rute x2, izin server') +
        p('Totalnya sebelas jeda. Tiga berasal dari dirimu, delapan dari luar. Tebakanmu meleset, dan sekarang kamu punya sesuatu yang lebih berguna daripada rasa bersalah.',
          'Lihat juga kata-kata kecilnya. Tiga dari lima O datang dari agen, dan ternyata ketiganya menanyakan cara mengubah nama penumpang. Dua dari tiga T menunggu data rute yang sama. Sebelas jeda itu menyusut menjadi dua masalah yang jelas.') },
      { id: 'baca', title: 'Membaca huruf yang menang', body:
        table(['Terbanyak', 'Artinya', 'Coba besok'],
          ['D', 'Lingkunganmu terlalu menggoda, atau tugasnya terasa berat', 'Jauhkan ponsel, pecah langkah pertama jadi sepuluh menit'],
          ['O', 'Kamu jalur utama bagi pertanyaan', 'Tulis satu jawaban yang paling sering diminta'],
          ['T', 'Permintaan ke pihak lain terlambat dikirim', 'Kirim satu permintaan sore ini untuk besok'],
          ['Merata', 'Belum ada pola', 'Ulangi sehari lagi sebelum mengubah apa pun']) +
        p('Untuk D, periksa jam munculnya. Kalau tandanya menumpuk tepat setelah kamu menemui bagian yang membingungkan, masalahnya mungkin kebuntuan. Kamu lari ke video karena tidak tahu langkah berikutnya. Mematikan video tidak akan menunjukkan langkah itu, sedangkan bertanya kepada seseorang mungkin bisa.') },
      { id: 'tindak', title: 'Ubah satu hal, lalu ulangi', body:
        p('Pada contoh travel tadi, kamu bisa menulis panduan pendek “mengubah nama penumpang” dan mengirimkannya ke grup agen. Itu saja. Minggu berikutnya, ulangi uji yang sama pada hari yang serupa dan lihat apakah kolom O memendek.',
          'Kalau kamu mengubah lima hal sekaligus, kamu tidak akan tahu mana yang menolong, dan kemungkinan besar tidak satu pun bertahan.') +
        checks('Sebelum kamu menyimpulkan',
          'Harinya cukup biasa untuk mewakili hari lain',
          'Tebakan ditulis sebelum mulai',
          'Yang ditandai adalah pemicu jeda, tidak hanya kegiatannya',
          'Aku mencari kejadian yang berulang di dalam huruf terbanyak',
          'Aku memilih satu perubahan saja',
          'Tanggal untuk mengulang sudah ada di kalender') },
      { id: 'batas', title: 'Keterbatasan alat sederhana ini', body:
        p('Satu hari hanya potret. Ia cukup untuk menggugurkan dugaan yang jelas salah, dan belum cukup untuk menilai kebiasaanmu selama setahun. Uji ini juga tidak menghitung biaya kembali fokus setelah terpotong, jadi satu O di tengah pekerjaan rumit bisa lebih mahal daripada tiga T yang pendek.',
          'Jangan memakainya untuk orang lain. Menghitung jeda rekanmu akan terasa seperti pengawasan, dan mereka berhak merasa begitu. Kalau tim ingin mencoba, biarkan masing-masing menyimpan kertasnya dan hanya membagikan hal yang ingin mereka ubah bersama.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w06-12-lembur-karena-malu',
    title: 'Lembur Karena Tenggat, atau Karena Malu?',
    excerpt: 'Dua jenis lembur terlihat sama dari luar, padahal alasannya berbeda. Pakai pertanyaan ini untuk mengenali yang mana lemburmu belakangan ini.',
    tags: ['Refleksi', 'Kebiasaan kerja'],
    lead: 'Lampu kamarmu masih menyala pukul sebelas malam. Tidak ada yang meminta, tidak ada yang rusak, dan tidak ada yang tahu. Lalu untuk siapa?',
    sections: [
      { id: 'dua', title: 'Dari luar, keduanya sama', body:
        p('Orang yang lembur karena sistem ujian daring harus siap besok pagi dan orang yang lembur karena takut dianggap menganggur sama-sama duduk di depan layar yang menyala. Rasa lelahnya pun mirip.',
          'Bedanya muncul saat kamu bertanya kapan ia boleh berhenti. Lembur karena tenggat punya ujung: begitu ujiannya siap, laptop ditutup. Lembur karena malu tidak punya ujung yang jelas, sebab tidak ada jumlah kode yang bisa membuktikan bahwa kamu orang yang rajin.') +
        vs('Dua malam yang tampak serupa', 'Karena tenggat', 'Karena malu',
          ['Ada orang yang membutuhkan hasilnya besok', 'Ada kalimat laporan yang ingin diisi'],
          ['Selesai ketika pekerjaannya siap', 'Selesai ketika badan menyerah'],
          ['Orang lain tahu dan ikut memutuskan', 'Kamu berharap tidak ada yang bertanya'],
          ['Tidak perlu diulang setelah tenggat lewat', 'Terulang setiap kali siangnya berantakan']) },
      { id: 'ingat', title: 'Panggil kembali satu malam', body:
        p('Ingat lembur terakhirmu. Tulis tiga hal tentangnya: jam selesai, apa yang kamu kerjakan, dan siapa yang akan kerepotan kalau itu baru jadi besok siang.',
          'Kalau butir ketiga langsung terisi dengan orang yang jelas, misalnya guru yang memakai aplikasi ujian pukul tujuh, malam itu kemungkinan lembur jenis pertama. Kalau kamu berpikir lama dan akhirnya menulis “aku sendiri”, lanjutkan ke pertanyaan berikutnya dengan lebih pelan.',
          'Jangan menilai dulu. Banyak orang yang bertanggung jawab jatuh ke jenis kedua, justru karena mereka peduli pada kesan yang mereka tinggalkan.') },
      { id: 'tanya', title: 'Lima pertanyaan yang agak mengganggu', body:
        ol('Kalau tidak ada rapat besok pagi, apakah kamu tetap akan membuka laptop malam itu?',
          'Apa yang sebenarnya menghabiskan siangmu? Sebutkan kejadian, jangan sifat.',
          'Apakah kamu memberi tahu tim bahwa kamu lembur? Kalau tidak, kenapa?',
          'Berapa banyak hasil malam itu yang harus kamu perbaiki lagi?',
          'Kalimat apa yang paling kamu takutkan diucapkan orang kalau kamu datang tanpa hasil?') +
        p('Pertanyaan terakhir sering membuka semuanya. Tulis kalimatnya persis, lalu periksa: pernahkah seseorang di timmu benar-benar mengatakannya? Kalau pernah, itu masalah nyata yang perlu dibicarakan. Kalau belum, selama ini kamu lembur untuk menjawab suara yang kamu tulis sendiri.') },
      { id: 'baca', title: 'Arti jawabanmu', body:
        table(['Jawabanmu', 'Yang mungkin ditunjukkan'],
          ['Tanpa rapat, kamu tidak akan lembur', 'Lemburnya mengejar cerita'],
          ['Siang habis untuk menolong orang', 'Ada kerja yang belum pernah kamu sebut'],
          ['Kamu lembur diam-diam', 'Tim menyusun janji dari kecepatan yang palsu'],
          ['Banyak yang harus diulang', 'Malam meminjam waktu dari pagi'],
          ['Kalimat itu pernah diucapkan', 'Harapan tim perlu dibahas, tidak bisa ditebus sendirian']) +
        p('Baris ketiga layak dipikirkan lebih lama. Lembur diam-diam terasa seperti pengorbanan kecil, tetapi ia menyembunyikan informasi. Rencana berikutnya akan disusun seolah semua itu selesai pada jam kerja, dan kamu harus lembur lagi untuk mempertahankan ilusi yang kamu bangun.') },
      { id: 'kalimat', title: 'Datang dengan tangan kosong, tetapi jujur', body:
        p('Coba bayangkan pilihan yang tidak kamu ambil malam itu: tidur, lalu datang besok dan mengatakan yang sebenarnya. Misalnya di sekolah tadi:') +
        quote('“Kemarin siangku habis untuk dua kelas yang tidak bisa masuk ujian percobaan. Keduanya sudah beres. Acak soal belum kusentuh, jadi mundur ke hari ini. Kalau itu mengganggu jadwal, mari kita atur ulang urutannya.”') +
        p('Baca lagi dan perhatikan bahwa tidak ada pembelaan di dalamnya. Ada kejadian, akibat, dan keputusan yang bisa diambil bersama. Kebanyakan rekan kerja lebih terbantu oleh kalimat ini daripada oleh fitur setengah matang yang lahir pukul sebelas malam.',
          'Ada tim yang menghukum kejujuran semacam itu. Kalau kamu bekerja di sana, mulailah dari satu orang yang kamu percaya, dan simpan catatan apa yang terjadi. Menyebut keadaan lebih awal tetap lebih aman daripada terlambat tanpa kabar.') },
      { id: 'langkah', title: 'Satu perjanjian kecil', body:
        p('Lain kali tanganmu bergerak ke laptop setelah makan malam, berhenti sebentar dan selesaikan kalimat ini: ' + b('“Malam ini aku lembur supaya [siapa] bisa [apa] besok jam [berapa].”'),
          'Kalau ketiga kosongnya terisi dengan jujur, silakan bekerja, tentukan jam berhentinya, dan kabari tim besok. Kalau tidak terisi, tutup laptopnya. Pakai dua menit untuk menulis apa yang tadi siang menyita waktumu, lalu tidurlah. Catatan dua menit itu lebih berguna di rapat pagi daripada dua puluh baris yang ditulis sambil mengantuk.') },
    ],
  },
];
