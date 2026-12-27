import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, cycle, receipt, anatomy, range, fig, node, arr, row, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w35-25-pemeriksaan-rutin-setiap-bulan',
    title: 'Pemeriksaan Rutin: Satu Jam Setiap Bulan',
    excerpt: 'Daftar yang ditempel di dinding tidak menjaga apa pun. Beri ia tanggal, dua nama, dan satu alarm yang sengaja dibunyikan, lalu hitung harganya.',
    tags: ['Perawatan', 'Kebiasaan kerja'],
    lead: 'Mencatat bahwa sertifikat habis bulan Juni tidak memperpanjang sertifikat itu. Di antara catatan dan tindakan harus ada orang yang membuka kalendernya pada hari yang tepat.',
    sections: [
      { id: 'jarak', title: 'Dari tahu ke melakukan', body:
        p('Sebuah bengkel punya aplikasi untuk memesan jadwal servis. Tim kecil di baliknya sudah mendata semua yang menopang aplikasi itu, lengkap dengan tanggal habisnya. Tiga bulan kemudian layanan pengirim pesannya berhenti, dan tanggalnya tercantum jelas di daftar tersebut.',
          'Daftar itu tidak salah. Hanya saja tidak pernah ada momen ketika seseorang wajib membukanya. Pemeriksaan rutin adalah momen itu, dan bentuknya boleh sangat biasa: Senin pertama setiap bulan, satu jam, dua nama yang bergantian.') +
        p('Yang diperlukan hanya jadwal yang dipatuhi.') },
      { id: 'isi', title: 'Isi satu jam itu', body:
        p('Jaga supaya isinya pendek. Tiga pekerjaan sudah menutup sebagian besar risiko:') +
        cycle('Putaran bulanan', 'Setiap putaran berakhir dengan catatan, supaya putaran berikutnya tahu mulai dari mana.', '1 jam',
          ['Lihat ke depan', 'tanggal yang jatuh dalam 60 hari'], ['Dengar kabar', 'surel dari para penyedia'], ['Pancing', 'jalankan alur utama, bunyikan satu alarm'], ['Catat', 'tanggal, nama, dan temuan']) +
        p('Enam puluh hari dipilih supaya setiap tanggal tertangkap oleh minimal satu pemeriksaan sebelum lewat, bahkan jika satu bulan terlewat karena libur. Kalau kamu hanya melihat tiga puluh hari ke depan, satu bulan yang bolong sudah cukup untuk kecolongan.',
          'Bagian “pancing” sering dipangkas karena paling merepotkan. Pertahankan. Dua pekerjaan lain hanya membaca, sedangkan yang ini membuktikan. Untuk bengkel tadi, pancingannya adalah memesan servis sungguhan dan memastikan montir menerima pesannya.') +
        p('Kalau dalam satu jam itu kamu menemukan kerusakan, catat dan jadwalkan perbaikannya terpisah. Pemeriksaan yang selalu berubah menjadi kerja lembur akan mulai dihindari. Kecualikan hal yang sedang merugikan pelanggan hari itu.') },
      { id: 'dua', title: 'Kenapa dua nama', body:
        p('Satu nama akan cuti. Tiga nama akan saling mengira yang lain sudah mengerjakan. Dua nama yang bergantian membuat keduanya tetap ingat caranya, dan membuat petunjuknya teruji setiap bulan oleh orang yang sudah agak lupa.',
          'Kalau kamu bekerja sendirian, nama keduanya boleh orang yang tidak teknis. Pemilik bengkel bisa memegang bagian “apakah pesannya masuk ke HP montir?” dengan sangat baik, dan ia akan lebih cepat merasakan kalau ada yang ganjil.') +
        p('Pergantian giliran juga memberi waktu serah terima yang alami. Cukup dua menit: apa yang ditemukan bulan lalu, apa yang belum selesai, dan apa yang perlu dilihat lebih teliti. Tanpa serah terima, setiap pemeriksa memulai dari nol dan perubahan yang berjalan pelan, seperti pesan yang makin lama makin terlambat, tidak akan pernah terlihat oleh siapa pun.') },
      { id: 'otomatis', title: 'Pindahkan yang bisa dipindahkan', body:
        p('Setelah beberapa putaran, kamu akan tahu bagian yang membosankan dan selalu sama. Serahkan kepada mesin: pembaruan sertifikat, pengecekan apakah halaman bisa dibuka, peringatan tanggal habis. Lalu biarkan satu jammu dipakai untuk hal yang butuh penilaian manusia.') +
        vs('Pembagian kerja yang masuk akal', 'Diserahkan ke mesin', 'Tetap dipegang manusia',
          ['Memperbarui sertifikat', 'Memastikan pembaruannya sungguh terjadi'], ['Membuka halaman tiap beberapa menit', 'Menjalankan alur dari sudut pelanggan'], ['Menghitung sisa hari', 'Memutuskan mau diperpanjang atau ditinggalkan'], ['Mengumpulkan surel penyedia', 'Memahami dampaknya']) +
        p('Mesin pun bisa berhenti tanpa pamit. Karena itu satu baris pemeriksaanmu selalu berbunyi: apakah pemeriksa otomatisnya masih hidup?') },
      { id: 'harga', title: 'Harga yang perlu diakui', body:
        p('Pemeriksaan rutin tidak gratis, dan menyembunyikan harganya akan membuatnya mudah dicoret.') +
        receipt('Struk perawatan satu aplikasi', 'Contoh untuk tim kecil. Angkamu akan berbeda.', 'sekitar 4 hari kerja di tahun pertama',
          ['Menyiapkan daftar dan otomatisasi', '2–3 hari, sekali'], ['Pemeriksaan bulanan', '12 jam setahun'], ['Permintaan fitur yang mundur', 'beberapa hari'], ['Fitur baru yang dihasilkan', 'nol']) +
        p('Baris terakhir itulah yang akan ditanyakan orang. Jawab dengan terus terang: benar, tidak ada fitur baru. Yang dibeli adalah hari-hari ketika pelanggan bengkel tidak menyadari apa-apa. Kalau ada permintaan yang mundur karenanya, kabarkan sendiri kepada orangnya sebelum ia bertanya.') },
      { id: 'ukuran', title: 'Menyesuaikan ukurannya', body:
        table(['Aplikasi', 'Irama yang masuk akal'],
          ['Menjaga kesehatan, keselamatan, atau uang', 'Bulanan, ditambah pemantauan otomatis'],
          ['Dipakai harian, akibat mati sedang', 'Setiap dua atau tiga bulan'],
          ['Dipakai musiman', 'Sebulan sebelum musimnya'],
          ['Alat pribadi', 'Saat terasa aneh atau ganti perangkat']) +
        p('Irama yang terlalu rapat akan dilewati, lalu ditinggalkan. Lebih baik pemeriksaan tiga bulanan yang sungguh terjadi daripada pemeriksaan mingguan yang hanya hidup di dokumen.',
          'Tanda bahwa iramanya pas adalah sesekali kamu menemukan sesuatu yang kecil. Kalau setahun penuh tidak ada temuan, longgarkan. Kalau setiap kali ada kejutan besar, rapatkan. Untuk yang pertama, pilih saja satu Senin dan kirim undangannya sekarang, lengkap dengan nama kedua.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w35-26-satu-jam-itu-untuk-apa',
    title: '“Aplikasinya Sudah Jalan, Satu Jam Itu untuk Apa?”',
    excerpt: 'Pertanyaan itu wajar dan sering datang mendadak. Kenali apa yang sebenarnya ditanyakan, lalu jawab dengan satu kejadian yang bisa dilihat.',
    tags: ['Komunikasi', 'Perawatan'],
    lead: 'Kamu baru saja meminta waktu rutin untuk aplikasi yang tidak akan mendapat fitur baru. Ruangan hening dua detik, lalu pertanyaan itu datang.',
    sections: [
      { id: 'momen', title: 'Bentuk percakapannya', body:
        chat('Rapat singkat soal aplikasi sewa lapangan', 'Nada atasan ini ingin tahu. Mudah sekali terdengar seperti penolakan.',
          { who: 'Kamu', text: 'Aku butuh satu jam tiap bulan untuk memeriksa aplikasi sewa lapangan.', me: true },
          { who: 'Atasan', text: 'Bukannya sudah jalan lagi sejak diperbaiki?' },
          { who: 'Atasan', text: 'Terus satu jam itu untuk apa?' },
          { who: 'Kamu', text: 'Ya... untuk maintenance.', me: true }) +
        p('Jawaban terakhir itu benar dan tidak menolong. Kata “maintenance” menamai kegiatannya tanpa menjelaskan apa yang dicegah. Bagi pendengarnya, kamu baru saja mengulang permintaanmu dengan bahasa Inggris.') },
      { id: 'dengar', title: 'Yang sebenarnya ditanyakan', body:
        p('Atasanmu memegang beberapa permintaan sekaligus, dan semuanya bisa menunjukkan hasil. Pengelola lapangan ingin pembayaran digital, bagian keuangan ingin laporan baru. Permintaanmu satu-satunya yang keberhasilannya berupa “tidak terjadi apa-apa”.',
          'Jadi pertanyaannya mengandung tiga pertanyaan kecil: apa yang bisa salah, seberapa mungkin, dan kenapa harus sekarang. Kalau kamu menjawab dengan istilah teknis, ketiganya tetap menggantung dan ia akan memilih permintaan yang lebih mudah dipahami.') +
        p('Ada kemungkinan lain yang lebih sederhana: ia sungguh tidak tahu. Bagi orang yang tidak membuat aplikasi, perangkat lunak yang sudah diperbaiki tampak seperti pintu yang engselnya sudah diganti. Tidak ada alasan untuk kembali setiap bulan. Tugasmu adalah memperlihatkan bahwa pintu ini berdiri di atas lantai milik orang lain.') },
      { id: 'tanda', title: 'Tanda jawabanmu akan meleset', body:
        ul('Kamu mulai menjelaskan apa itu sertifikat.',
          'Kamu memakai kata “kalau-kalau” tanpa contoh.',
          'Kamu merasa diserang dan ingin membela mutu kode.',
          'Kamu meminta “waktu untuk perawatan” tanpa batas dan tanpa daftar isi.') +
        p('Tanda ketiga paling mudah merusak suasana. Tidak ada yang meragukan kodemu. Orang hanya belum melihat apa yang kamu lihat, dan kamu punya beberapa menit untuk memperlihatkannya.') +
        p('Mulailah dari apa yang dialami orang di lapangan.') },
      { id: 'sepuluh', title: 'Tunjukkan satu kejadian', body:
        p('Alat terbaikmu adalah bukti dari kejadian terakhir: tangkapan layar, foto, atau pesan pelanggan. Untuk sewa lapangan, mungkin foto dua regu yang datang pada jam yang sama karena konfirmasi pemesanan berhenti terkirim. Letakkan di meja, lalu sambungkan ke permintaanmu.') +
        anatomy('Jawaban di bawah satu menit', 'Mulai dari yang bisa dilihat, akhiri dengan batas yang jelas.',
          ['Ini Sabtu lalu, dua regu datang di jam yang sama.', 'Kejadian nyata. Tidak perlu penjelasan teknis.'],
          ['Konfirmasinya berhenti tiga hari dan tidak ada yang tahu.', 'Masalah utamanya adalah lamanya tidak ketahuan.'],
          ['Satu jam sebulan untuk mencoba alur itu dan mengecek tanggal habis.', 'Isi pekerjaan, cukup konkret untuk dibayangkan.'],
          ['Kita coba tiga bulan, lalu lihat hasil temuannya.', 'Batas waktu. Lebih mudah disetujui daripada selamanya.']) +
        p('Kalau kejadian seperti itu belum pernah ada, jangan mengarangnya. Tunjukkan hal yang sudah pasti: “domain ini habis 20 Juni dan surel pengingatnya masuk ke akun yang tidak dibuka siapa pun.” Tanggal sungguhan lebih meyakinkan daripada skenario menyeramkan.') +
        p('Setelah menunjukkan buktinya, berhentilah berbicara. Beri waktu bagi orang untuk melihat fotonya dan bertanya. Godaan terbesar di titik ini adalah menambahkan lima alasan lagi, dan alasan keenam yang lemah biasanya menjadi satu-satunya yang ditanggapi.') },
      { id: 'tolak', title: 'Kalau jawabannya tetap tidak', body:
        p('Terima, lalu perkecil. Tawarkan dua puluh menit untuk satu alur yang paling merugikan bila mati. Atau minta persetujuan atas risikonya secara terbuka:') +
        quote('“Baik, kita tidak menjadwalkannya sekarang. Supaya sama-sama tahu: kalau konfirmasi berhenti lagi, kemungkinan kita mengetahuinya dari pelanggan. Aku catat di sini, dan kita bahas ulang akhir kuartal, ya.”') +
        p('Sampaikan dengan tenang, sebagai keterangan. Kadang mendengar risikonya dalam satu kalimat membuat orang berubah pikiran saat itu juga. Kadang tidak, dan atasanmu mungkin memang memegang urusan yang lebih mendesak. Menghormati itu akan membuat permintaanmu berikutnya lebih didengar.') +
        p('Lalu tepati bagianmu. Catat risikonya di tempat yang bisa dibuka bersama, dan benar-benar bahas ulang pada waktu yang disebut. Kalau kejadian serupa datang lebih awal, jangan membukanya dengan “kan sudah kubilang”. Buka catatannya, tunjukkan pilihannya, dan tanyakan apakah keputusannya masih sama. Orang lebih mudah berubah pikiran ketika tidak sedang dipermalukan.') },
      { id: 'setelah', title: 'Setelah disetujui', body:
        p('Jangan biarkan satu jam itu menjadi kotak hitam. Kirim dua baris setiap selesai: apa yang diperiksa, apa yang ditemukan. “Menemukan nomor admin lama masih menerima alarm, sudah diganti” adalah laporan yang sangat baik.',
          'Setelah tiga bulan, lihat bersama catatannya. Kalau temuannya ada, waktumu terbela dengan sendirinya. Kalau kosong, kamu bisa mengusulkan irama yang lebih longgar. Usul seperti itu menunjukkan bahwa kamu ikut menjaga waktu semua orang, dan ia akan diingat ketika kamu meminta lagi.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w35-27-pembaruan-otomatis-tetap-butuh-saksi',
    title: 'Pembaruan Otomatis Tetap Butuh Saksi',
    excerpt: 'Otomatisasi menghapus pekerjaan sekaligus orang yang melihatnya. Pahami kenapa yang mengerjakan dan yang memeriksa sebaiknya terpisah.',
    tags: ['Otomatisasi', 'Keandalan'],
    lead: 'Dulu seseorang mencadangkan data setiap Jumat dan mengeluh kalau gagal. Sekarang mesin yang mengerjakannya. Ia lebih rajin, dan tidak pernah mengeluh.',
    sections: [
      { id: 'prinsip', title: 'Dua hal yang hilang bersamaan', body:
        p('Pekerjaan manual menghasilkan dua hal: hasilnya, dan seseorang yang tahu bahwa hasil itu ada. Petugas perpustakaan yang menyalin data peminjaman ke hard disk setiap Jumat akan langsung sadar kalau hard disk-nya penuh.',
          'Ketika pekerjaan itu diotomatiskan, hasilnya tetap terjadi, sedangkan kesadarannya hilang. Prinsipnya: ' + b('setiap pekerjaan yang diserahkan ke mesin perlu saksi pengganti') + ', yang memeriksa hasil dari tempat lain.') +
        vs('Sebelum dan sesudah otomatis', 'Dikerjakan orang', 'Dikerjakan mesin',
          ['Kadang lupa', 'Tidak pernah lupa jadwal'], ['Gagal langsung terasa', 'Gagal bisa tidak terdengar'], ['Lambat dan membosankan', 'Cepat dan tak terlihat'], ['Orangnya ingat caranya', 'Caranya pelan-pelan terlupakan']) },
      { id: 'kenapa', title: 'Kenapa pelaku tidak bisa jadi saksinya sendiri', body:
        p('Pikiran pertama biasanya: suruh saja mesin itu mengirim pesan kalau gagal. Ini menolong untuk sebagian kasus dan gagal di kasus terburuk. Mesin yang mati tidak bisa melaporkan kematiannya. Tugas yang terhapus dari jadwal tidak akan pernah berjalan, jadi tidak akan pernah gagal.',
          'Ada juga kegagalan yang tampak seperti keberhasilan. Pencadangan selesai tanpa error dan menghasilkan berkas berukuran nol. Sertifikat baru berhasil diunduh, tetapi server masih memakai yang lama karena belum dimuat ulang. Pelakunya melaporkan “berhasil” dengan jujur, menurut apa yang bisa ia lihat.') +
        fig('Saksi berdiri di ujung lain', 'Saksi tidak bertanya kepada pelaku. Ia melihat hasilnya langsung.',
          row(node('Tugas otomatis', 'memperbarui sertifikat'), arr(), node('Server', 'dipakai pemakai'), arr('dibaca'), node('Saksi', 'dari tempat lain: tanggalnya maju?', true))) +
        p('Perhatikan juga arah informasinya. Pesan gagal hanya datang dari program yang masih cukup sehat untuk mengirimnya. Makin parah kerusakannya, makin kecil peluang kamu diberi tahu. Itu kebalikan dari yang kamu butuhkan, dan alasan kuat untuk menaruh pengamat di luar.') },
      { id: 'tanya', title: 'Pertanyaan yang tepat untuk saksi', body:
        p('Saksi yang baik menanyakan hasil di dunia nyata. Perhatikan bedanya:') +
        table(['Pekerjaan', 'Pertanyaan lemah', 'Pertanyaan saksi'],
          ['Pembaruan sertifikat', 'Tugasnya berjalan?', 'Sisa berlaku sertifikat yang terpasang lebih dari dua pekan?'],
          ['Pencadangan', 'Berkasnya ada?', 'Berkas terbaru berumur kurang dari sehari dan bisa dipulihkan?'],
          ['Pengiriman tagihan', 'Tidak ada error?', 'Jumlah tagihan terkirim sama dengan jumlah pelanggan aktif?'],
          ['Penghapusan data lama', 'Perintahnya sukses?', 'Data tertua sekarang berumur berapa?']) +
        p('Pertanyaan di kolom kanan punya kelebihan: ia tetap benar walaupun cara kerjanya diganti. Kamu bisa menukar alat pencadangan kapan saja, dan saksinya tidak perlu diubah.') },
      { id: 'lain', title: 'Buku jaga dan orang kedua', body:
        p('Banyak gedung meminta satpam menempelkan kartu di beberapa titik saat berkeliling malam. Titik-titik itu mencatat jam kedatangannya. Pengelola tidak perlu bertanya “sudah keliling?”, karena jejaknya tersimpan di tempat yang harus didatangi.',
          'Bank memakai gagasan serupa. Orang yang menghitung uang di laci berbeda dengan orang yang mencocokkannya dengan catatan. Pemisahan itu tidak berangkat dari kecurigaan. Siapa pun sulit melihat kekeliruannya sendiri, sejujur apa pun ia, dan hal itu berlaku juga untuk program.') +
        p('Kekeliruan yang tidak disengaja pun butuh mata kedua, dan mata itu sebaiknya melihat dari sudut yang berbeda.') },
      { id: 'pasang', title: 'Memasang saksi yang murah', body:
        p('Kamu tidak perlu alat besar. Tiga bentuk ini menutup sebagian besar kebutuhan:') +
        ol(b('Pemeriksa dari luar.') + ' Tugas kecil di layanan lain yang setiap hari membaca hasilnya dan mengirim pesan bila tidak wajar.',
          b('Alarm karena sunyi.') + ' Tugas otomatis wajib memberi kabar setiap berhasil. Kalau kabarnya tidak datang pada waktunya, layanan penerimanya yang berbunyi.',
          b('Mata manusia terjadwal.') + ' Satu baris di pemeriksaan bulanan untuk melihat hasilnya langsung.') +
        p('Letakkan saksi di tempat yang tidak ikut mati. Pemeriksa yang berjalan di server yang sama akan diam bersama servernya. Pesan peringatan yang dikirim lewat sistem yang sedang rusak juga tidak akan sampai.') +
        p('Mulailah dari satu tugas otomatis yang paling lama tidak dilihat hasilnya. Tulis pertanyaan saksinya dalam satu kalimat, jawab sendiri hari ini dengan tangan, lalu baru otomatisasikan pertanyaan itu. Menjawabnya sekali secara manual sering sudah cukup untuk menemukan kejutan pertama, dan kamu jadi tahu seperti apa hasil yang normal.') },
      { id: 'batas', title: 'Sampai kapan saksi disaksikan', body:
        p('Pertanyaan yang wajar: siapa yang mengawasi saksinya? Kalau diteruskan, rantainya tidak akan habis. Hentikan pada manusia. Sekali sebulan, seseorang memancing satu kegagalan dan melihat apakah saksi bereaksi. Itu sudah memadai untuk kebanyakan aplikasi.',
          'Untuk pekerjaan yang hasilnya dilihat orang setiap hari, saksi tambahan tidak diperlukan. Kalau koran digital gagal terbit, ribuan pembaca langsung menjadi saksinya.',
          'Simpan tenagamu untuk tugas yang hasilnya baru dilihat saat darurat. Cadangan data adalah contoh yang paling klasik. Tugas itu bisa gagal bertahun-tahun, dan kamu baru memerlukannya sekali.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w35-28-nanti-aku-ingat-sendiri',
    title: 'Mitos: “Nanti Aku Ingat Sendiri”',
    excerpt: 'Pemeriksaan yang hanya tersimpan di kepala satu orang ikut cuti bersama orangnya. Kenapa ingatan terasa cukup, dan apa penggantinya.',
    tags: ['Kebiasaan kerja', 'Dokumentasi'],
    lead: 'Kamu memang ingat. Kamu ingat bulan ini, dan bulan depannya. Yang tidak kamu ingat adalah hari ketika kamu mulai lupa, karena lupa tidak mengirim pemberitahuan.',
    sections: [
      { id: 'benar', title: 'Kenapa rasanya cukup', body:
        p('Segera setelah kejadian buruk, ingatanmu sangat tajam. Kamu baru saja menghabiskan malam memperbaiki aplikasi antrean kelurahan. Mustahil rasanya melupakan bahwa kuota pesannya perlu diisi setiap awal bulan.',
          'Mencatat juga terasa seperti birokrasi. Pekerjaannya cuma lima menit, kamu tahu caranya, dan menuliskannya mungkin lebih lama daripada mengerjakannya. Jadi kamu memilih mengingat, dan bulan pertama membuktikan pilihanmu benar.') },
      { id: 'pudar', title: 'Yang terjadi pada bulan-bulan berikutnya', body:
        story('Umur sebuah niat', 'Contoh perjalanan yang umum. Tidak ada yang malas di dalamnya.',
          { at: 'Bulan 1', title: 'Dikerjakan tepat waktu', text: 'Rasa kapoknya masih segar.', mood: 'up' },
          { at: 'Bulan 2', title: 'Terlambat dua hari', text: 'Tidak ada akibatnya, jadi terasa boleh.' },
          { at: 'Bulan 4', title: 'Dilewati', text: 'Ada proyek besar. Kuotanya kebetulan masih cukup.', tag: 'awal yang sunyi' },
          { at: 'Bulan 5', title: 'Kamu cuti', text: 'Tidak terpikir untuk menitipkannya. Kamu sendiri sudah tidak menyebutnya tugas.' },
          { at: 'Bulan 6', title: 'Kuota habis', text: 'Warga datang tanpa nomor antrean. Rekanmu tidak tahu harus melihat ke mana.', mood: 'down' }) +
        p('Perhatikan bulan keempat. Melewatkan pemeriksaan tidak menimbulkan akibat apa-apa hari itu, dan justru kebebasan dari akibat itulah yang mengajarimu bahwa melewatkannya aman.') +
        p('Yang memudar pun tidak sekaligus. Mula-mula hilang ketepatan harinya, lalu hilang alasannya, terakhir hilang kesadaran bahwa pekerjaan itu pernah ada. Pada tahap terakhir kamu tidak lagi merasa lupa. Kalau ditanya, kamu akan menjawab dengan yakin bahwa tidak ada tugas rutin di aplikasi antrean itu.') },
      { id: 'biaya', title: 'Biaya yang ditanggung orang lain', body:
        p('Kerugian terbesarnya jatuh pada orang yang menggantikanmu. Ia tidak lupa, sebab ia tidak pernah tahu. Dari sudut pandangnya, sebuah layanan mati tanpa alasan, dan satu-satunya orang yang bisa menjelaskan sedang di pantai.',
          'Kamu pun ikut membayar. Menyimpan sepuluh pengingat kecil di kepala menghabiskan perhatian setiap hari, dan membuat liburmu tidak pernah penuh. Orang yang menjadi satu-satunya ingatan tim juga sulit pindah tugas, walaupun ia menginginkannya.') +
        p('Bagi tim, akibatnya terlihat saat pembagian kerja. Pekerjaan yang tidak tertulis tidak pernah dihitung, jadi orang yang mengerjakannya tampak punya waktu luang. Ia menerima tugas baru, dan yang pertama dikorbankan adalah pemeriksaan sunyi yang hanya ia sendiri tahu.') },
      { id: 'ganti', title: 'Penggantinya memang membosankan', body:
        p('Tiga benda biasa cukup untuk mengalahkan ingatan terbaik:') +
        ul(b('Tanggal di kalender bersama.') + ' Berulang otomatis, terlihat oleh lebih dari satu orang.',
          b('Nama yang bergantian.') + ' Tertulis di undangannya, sehingga tidak ada yang mengira orang lain sudah mengerjakan.',
          b('Daftar pendek yang bisa dikerjakan orang baru.') + ' Lengkap dengan tautan dan ciri hasil yang normal.') +
        p('Butir ketiga punya ujian yang jelas. Serahkan daftarnya kepada rekan yang belum pernah melakukannya, lalu diam. Setiap kali ia bertanya, ada satu kalimat yang hilang dari daftar itu. Tambahkan kalimatnya, jangan hanya menjawab lisan.') +
        vs('Memperbaiki satu baris', 'Yang ditulis untuk diri sendiri', 'Yang bisa dikerjakan orang lain',
          ['“Cek kuota”', '“Buka halaman saldo di tautan ini”'], ['“Isi kalau kurang”', '“Kalau di bawah 5.000 pesan, isi 20.000”'], ['“Biasanya aman”', '“Normalnya berkurang sekitar 400 sehari”']) +
        p('Jangan membuat daftarnya terlalu lengkap. Daftar tiga puluh butir akan dibaca sekali, lalu dilompati. Untuk pemeriksaan kuota tadi, empat baris sudah memadai: tautan, angka normal, batas, dan langkahnya. Kalau suatu saat ada kejadian yang tidak tertangkap, tambahkan satu baris, sambil melihat apakah ada baris lama yang bisa dihapus.') },
      { id: 'saat-benar', title: 'Kapan ingatan memang cukup', body:
        p('Pekerjaan yang dipicu oleh kejadian tidak membutuhkan kalender. Kamu tidak perlu pengingat untuk mengisi kertas printer, sebab printernya akan berhenti dan memberi tahu. Yang berbahaya adalah pekerjaan yang ketinggalannya tidak terasa.',
          'Kebiasaan yang menempel pada rutinitas lain juga bisa bertahan lama. Orang yang selalu mengecek kunci pintu sebelum tidur jarang lupa, karena tidurnya yang mengingatkan. Kalau kamu bisa mengaitkan pemeriksaan pada sesuatu yang pasti terjadi, misalnya rapat awal bulan, peluangnya jauh lebih baik.',
          'Untuk proyek pribadi yang tidak ditunggu siapa pun, mengandalkan ingatan pun tidak apa-apa. Risikonya hanya milikmu.') +
        p('Begitu ada satu orang lain yang ikut memakainya, pindahkan pengingatnya ke tempat yang bisa ia lihat juga.') },
      { id: 'mulai', title: 'Uji dirimu malam ini', body:
        p('Tanyakan: kalau besok aku tidak bisa dihubungi selama dua pekan, pemeriksaan apa yang ikut berhenti? Jawaban yang muncul pertama kali adalah yang harus pindah dari kepalamu ke kalender. Satu saja dulu.') +
        quote('“Setiap tanggal [N], buka [tautan]. Normalnya [angka]. Kalau di bawah [batas], lakukan [langkah]. Giliran bulan ini: [nama]. Cadangan: [nama].”') +
        p('Butuh sekitar sepuluh menit untuk mengisinya. Setelah itu kamu boleh lupa dengan tenang, dan mungkin itulah hadiah terbaik dari sebuah catatan.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w35-29-isi-pemeriksaan-satu-jam',
    title: 'Isi Pemeriksaan Satu Jam, Menit demi Menit',
    excerpt: 'Enam langkah untuk aplikasi yang jarang disentuh, dikerjakan pada contoh toko tiket wisata. Lengkap dengan pembagian waktu dan catatan akhirnya.',
    tags: ['Perawatan', 'Kebiasaan kerja'],
    lead: 'Satu jam terasa panjang sampai kamu membuka laptop tanpa rencana. Dengan urutan yang tetap, kamu bisa berhenti tepat waktu dan tetap yakin bagian terpenting sudah tersentuh.',
    sections: [
      { id: 'contoh', title: 'Aplikasi yang kita periksa', body:
        p('Tempat wisata air terjun menjual tiket lewat aplikasi kecil. Pengunjung membayar, menerima kode QR, lalu petugas memindainya di gerbang. Tidak ada fitur baru sejak tahun lalu. Pemeriksanya hari ini kamu, bulan sebelumnya rekanmu.',
          'Siapkan tiga hal sebelum mulai: daftar tanggal habis, satu HP sungguhan, dan catatan pemeriksaan terakhir. Pasang pengatur waktu.') +
        range('Pembagian enam puluh menit', 'Contoh. Alur utama sengaja mendapat porsi terbesar.', 'menit', 60,
          { name: 'Tanggal habis', from: 0, to: 8 }, { name: 'Surel penyedia', from: 8, to: 18 }, { name: 'Alur utama di HP', from: 18, to: 35 },
          { name: 'Pancing alarm', from: 35, to: 42 }, { name: 'Pulihkan cadangan', from: 42, to: 54 }, { name: 'Catat', from: 54, to: 60 }) },
      { id: 'baca', title: 'Langkah 1 dan 2: membaca', body:
        p(b('Lihat tanggal habis dalam enam puluh hari.') + ' Urutkan daftarnya menurut tanggal. Hari ini muncul satu, yaitu domain yang habis 47 hari lagi dan pembaruannya manual. Buat tugasnya sekarang, dengan nama orang.',
          b('Buka surel dari penyedia layanan.') + ' Jangan membaca semuanya. Saring menurut nama penyedia, lalu cari kata yang berarti perubahan: berakhir, wajib, versi baru, tarif. Kamu menemukan pemberitahuan bahwa penyedia pembayaran akan mewajibkan versi baru enam bulan lagi. Tidak mendesak, dan cukup besar untuk dijadwalkan.') },
      { id: 'coba', title: 'Langkah 3 dan 4: mencoba', body:
        p(b('Jalankan alur terpenting di HP sungguhan.') + ' Beli satu tiket dengan harga sesungguhnya, terima kodenya, lalu minta petugas gerbang memindainya. Simulasi di komputer akan melewatkan kamera, izin, sinyal di lokasi, dan cahaya matahari yang memantul di layar.',
          'Di sini kamu menemukan hal kecil. Kode QR muncul, tetapi pesannya baru tiba empat menit kemudian. Bulan lalu catatannya menyebut beberapa detik. Belum rusak, sudah berubah. Tulis.',
          b('Pancing satu alarm.') + ' Aplikasi ini memberi tahu admin kalau pembayaran gagal berturut-turut. Beri tahu admin dulu, lalu buat tiga pembayaran gagal di mode uji. Tanyakan kepadanya: “Bunyi? Tulisannya apa?” Jawaban harus datang dari penerimanya, karena alarm yang terkirim belum tentu alarm yang diterima.') +
        fig('Alarm dianggap lolos kalau sampai di sini', 'Tiga kotak pertama bisa hijau sementara yang terakhir masih tidur.',
          row(node('Dipicu'), arr(), node('Terkirim'), arr(), node('Masuk HP'), arr(), node('Orangnya bereaksi', 'inilah ujiannya', true))) +
        p('Kalau alur utamanya gagal, hentikan pengatur waktu. Pengunjung mungkin sedang mengalami hal yang sama di gerbang, jadi kabari petugas dan buka penjualan manual dulu. Empat langkah lain bisa dilanjutkan sore atau besok. Pemeriksaan bertugas menemukan hal seperti ini, dan jadwal boleh mengalah ketika ia berhasil.') },
      { id: 'pulih', title: 'Langkah 5: memulihkan satu berkas', body:
        p('Ambil cadangan terbaru, pulihkan ke tempat terpisah, dan jangan sekali-kali ke sistem yang sedang dipakai. Untuk toko tiket, cukup kembalikan data penjualan satu hari, lalu cocokkan jumlahnya dengan laporan hari itu.',
          'Dua belas menit mungkin terlalu sempit untuk percobaan pertama. Tidak apa-apa. Kalau pemulihannya ternyata makan waktu setengah hari, kamu baru saja mengetahui sesuatu yang sangat penting pada hari yang tenang.',
          'Setelah pemulihan pernah berhasil, versi bulanannya bisa dipersingkat. Coba satu berkas yang berbeda setiap kali.') },
      { id: 'catat', title: 'Langkah 6: mencatat', body:
        p('Catatan ini dibaca oleh pemeriksa bulan berikutnya, yang mungkin sudah lupa semuanya. Singkat, dan selalu dalam bentuk yang sama:') +
        table(['Bagian', 'Hasil', 'Tindak lanjut'],
          ['Tanggal habis', 'Domain, 47 hari', 'Perpanjang, dipegang admin, paling lambat Jumat'],
          ['Surel penyedia', 'Versi baru pembayaran, 6 bulan', 'Masuk rencana kuartal'],
          ['Alur utama', 'Lolos, pesan tiba 4 menit', 'Pantau. Kalau makin lama, telusuri'],
          ['Alarm', 'Diterima admin', 'Tidak ada'],
          ['Cadangan', 'Pulih, jumlah cocok', 'Bulan berikutnya coba berkas foto']) +
        p('Tambahkan tanggal dan nama pemeriksa. Kolom hasil diisi dengan angka bila bisa. “Empat menit” dapat dibandingkan, sedangkan “agak lambat” akan diperdebatkan.') +
        p('Sebelum menutup catatan, bandingkan dengan bulan sebelumnya. Pesan yang dulu tiba dalam beberapa detik dan kini empat menit adalah perubahan yang tidak terlihat dari satu pemeriksaan saja. Kecenderungan seperti itu merupakan hadiah dari catatan yang bentuknya selalu sama.') },
      { id: 'salin', title: 'Salin dan sesuaikan', body:
        checks('Pemeriksaan bulanan',
          'Tanggal habis dalam 60 hari sudah punya tugas dan nama.',
          'Surel penyedia sudah disaring untuk kata perubahan.',
          'Satu alur terpenting berhasil dari awal sampai akhir di HP sungguhan.',
          'Satu alarm dipancing dan penerimanya mengonfirmasi.',
          'Satu berkas cadangan berhasil dipulihkan ke tempat terpisah.',
          'Tanggal, nama pemeriksa, dan temuan sudah dicatat.') +
        p('Aturan mainnya hanya satu: di dalam jam ini kamu memeriksa, dan perbaikannya dijadwalkan terpisah, kecuali ada yang sedang merugikan orang. Tanpa aturan itu, temuan pertama akan memakan seluruh waktu dan lima langkah lain tidak tersentuh.',
          'Kalau aplikasimu tidak punya alarm atau cadangan, jangan coret barisnya. Biarkan tertulis ' + c('belum ada') + ' setiap bulan sampai seseorang merasa cukup terganggu untuk membuatnya.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w35-30-bagaimana-timmu-meminta-waktu',
    title: 'Bagaimana Timmu Meminta Waktu untuk Merawat?',
    excerpt: 'Fitur baru mudah diperlihatkan, mencegah kerusakan sulit dijelaskan. Telaah cara timmu meminta waktu selama ini dan apa yang membuatnya berhasil.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Coba hitung kapan terakhir kali seseorang di timmu berkata “aku butuh waktu supaya ini tidak rusak” dan mendapat jawaban ya. Kalau kamu harus berpikir lama, teruslah membaca.',
    sections: [
      { id: 'jalan', title: 'Lewat jalan mana biasanya?', body:
        p('Setiap tim sebenarnya merawat, hanya jalannya berbeda-beda. Pilih yang paling jujur menggambarkan timmu:') +
        table(['Jalannya', 'Kelihatannya', 'Yang diungkapkannya'],
          ['Diam-diam', 'Perawatan diselipkan ke taksiran fitur', 'Ada kebutuhan yang belum berani disebut'],
          ['Setelah bencana', 'Waktu diberikan begitu ada kejadian', 'Tim belajar bahwa hanya kerusakan yang didengar'],
          ['Malam dan akhir pekan', 'Seseorang mengerjakannya sendiri', 'Harganya ditanggung satu orang yang akan lelah'],
          ['Terbuka dan terjadwal', 'Ada jatah tetap yang diketahui semua', 'Perawatan sudah dianggap bagian dari pekerjaan'],
          ['Tidak pernah', '“Nanti kalau sempat”', 'Tagihannya sedang berjalan']) +
        p('Tidak perlu malu dengan jawabannya. Jalan diam-diam sering dipilih orang yang peduli dan sudah beberapa kali ditolak. Ia hanya punya satu kelemahan besar: atasan melihat taksiran yang terus membengkak dan tidak pernah tahu alasannya.') },
      { id: 'terakhir', title: 'Ingat permintaan yang terakhir', body:
        p('Pikirkan satu permintaan waktu yang pernah kamu ajukan, berhasil ataupun gagal. Jawab pertanyaan ini:') +
        ol('Kalimat pertamamu menyebut apa: teknologi, risiko, atau orang yang terkena?',
          'Adakah sesuatu yang bisa dilihat, seperti foto, angka, atau tanggal?',
          'Apakah jumlah waktunya jelas, atau berbunyi “beberapa hari”?',
          'Siapa yang harus berkorban supaya kamu mendapat waktu itu, dan apakah ia diajak bicara?',
          'Sesudahnya, apakah ada yang diberi tahu hasilnya?') +
        p('Pertanyaan keempat sering tidak terpikir. Waktu untuk merawat selalu diambil dari sesuatu. Kalau kamu tidak menyebutkannya, orang yang fiturnya mundur akan mengetahuinya sendiri, dan ia akan menjadi penolak pada permintaan berikutnya.') +
        p('Bandingkan permintaan yang berhasil dengan yang gagal, kalau kamu punya keduanya. Sering kali isi pekerjaannya mirip, sedangkan waktunya berbeda. Permintaan yang diajukan sehari sebelum rilis besar hampir pasti kalah. Permintaan yang sama, dua hari setelah rilis selesai, terdengar seperti langkah berikutnya yang wajar.') },
      { id: 'yakin', title: 'Apa yang biasanya meyakinkan?', body:
        dots('Kekuatan beberapa alasan', 'Pengamatan umum, tanpa pengukuran. Atasanmu mungkin berbeda.',
          ['“Kodenya sudah berantakan”', 1, 'Benar, tetapi sulit dibayangkan orang luar.'],
          ['“Praktik terbaiknya begitu”', 1, 'Terdengar seperti selera.'],
          ['Angka jam yang hilang', 3, 'Kuat kalau dihitung dari catatan sungguhan.'],
          ['Tanggal habis yang sudah dekat', 4, 'Tidak bisa ditawar.'],
          ['Foto atau pesan dari orang yang kena', 5, 'Tidak butuh terjemahan.']) +
        p('Cocokkan dengan ingatanmu. Apa yang dulu benar-benar mengubah keputusan? Kalau jawabannya “satu kejadian buruk”, kamu bisa memakainya dengan lebih baik: simpan buktinya, dan jangan menunggu kejadian berikutnya untuk menunjukkannya.') +
        p('Ada juga atasan yang diyakinkan oleh pengalaman, tanpa alasan apa pun. Ajak ia mencoba sendiri alur yang rawan, di HP-nya, selama tiga menit. Melihat layar yang berputar tanpa hasil sering lebih kuat daripada penjelasan sepanjang satu halaman.') },
      { id: 'balik', title: 'Balik posisinya', body:
        p('Sekarang bayangkan kamu yang memegang jadwal. Di mejamu ada tiga permintaan: guru ingin rapor daring selesai sebelum pembagian rapor, bendahara ingin laporan baru, dan seorang programmer ingin “merapikan server”. Mana yang kamu tunda?',
          'Sebagian besar dari kita akan menunda yang ketiga, dan keputusan itu masuk akal dengan informasi yang ada. Tulis ulang permintaan itu supaya kamu sendiri mau menyetujuinya:') +
        quote('“Aku butuh [lama waktu] untuk [pekerjaan konkret]. Tanpanya, [siapa] berisiko [akibat] sekitar [kapan]. Yang mundur karenanya: [fitur], dan [orangnya] sudah kuberi tahu.”') +
        p('Kalau ada titik-titik yang tidak bisa kamu isi, mungkin memang belum waktunya meminta. Cari isinya dulu. Kadang di tengah pencarian kamu menyadari bahwa pekerjaannya memang bisa menunggu.') +
        receipt('Isi permintaan yang lengkap', 'Empat baris, masing-masing menjawab satu keberatan.', 'keputusan yang adil',
          ['Lama waktu', '“berapa?”'], ['Pekerjaan', '“untuk apa?”'], ['Akibat dan waktunya', '“kenapa sekarang?”'], ['Yang mundur', '“siapa yang bayar?”']) },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pilih sesuai jawabanmu di awal:') +
        ul(b('Kalau selama ini diam-diam,') + ' sebutkan satu perawatan secara terbuka pada taksiran berikutnya, sebagai baris tersendiri.',
          b('Kalau menunggu bencana,') + ' buka folder untuk menyimpan bukti kejadian. Satu gambar per kejadian sudah cukup.',
          b('Kalau dikerjakan malam hari,') + ' hitung jamnya selama sebulan, lalu perlihatkan angkanya tanpa mengeluh.',
          b('Kalau sudah terjadwal,') + ' kirim ringkasan temuan supaya jatahnya tetap dipahami setelah orangnya berganti.',
          b('Kalau tidak pernah,') + ' mulai dari satu tanggal habis yang nyata, dan minta tiga puluh menit.') +
        p('Kerjakan satu, lalu amati reaksinya. Kamu mungkin mendapati bahwa atasanmu sebenarnya setuju sejak awal, dan selama ini hanya menunggu seseorang menjelaskan harganya.') +
        p('Tulis juga tanggal untuk menilai hasilnya, misalnya sebulan dari sekarang. Yang dinilai cukup dua hal: apakah waktunya benar-benar diberikan, dan apakah kamu benar-benar memakainya untuk merawat. Jawaban kedua kadang lebih mengejutkan. Waktu yang sudah disetujui pun bisa habis untuk fitur, kalau kamu sendiri yang diam-diam menukarnya.') },
    ],
  },
];
