import { p, ul, ol, b, quote, table, story, chat, vs, iceberg, checks, hub } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w18-prolog-pesan-pertama-masuk',
    title: 'Pesan Pertama yang Masuk',
    excerpt: 'Satu orang sudah membayar parkir, tetapi palangnya tidak terbuka. Prolog tentang menit-menit awal gangguan, saat semuanya masih terlihat seperti kasus kecil.',
    tags: ['Insiden', 'Kerja Tim'],
    lead: 'Gangguan besar jarang memperkenalkan diri. Ia datang sebagai satu pesan pendek dari seseorang yang ingin pulang, tepat ketika kamu juga ingin pulang.',
    sections: [
      { id: 'palang', title: 'Sudah lunas, belum bisa keluar', body:
        p('Jumat sore, pukul 16.10. Tasmu sudah di atas meja dan laptop tinggal ditutup. Aplikasi parkir buatan timmu dipakai di lima gedung. Orang membayar lewat HP, menempelkan kode QR di gerbang keluar, dan palang terangkat. Biasanya tidak ada yang memikirkan siapa pembuatnya.',
          'Lalu layanan pelanggan meneruskan satu pesan, lengkap dengan foto layar bertuliskan Lunas.') +
        chat('Pukul 16.10', 'Tidak ada kode error. Hanya ada orang yang tidak bisa pulang.',
          { who: 'Pengunjung', text: 'Saya sudah bayar parkir, tapi palangnya tidak mau buka. Di belakang saya sudah ada tiga mobil.' },
          { who: 'Layanan', text: 'Ada yang bisa cek?' }) +
        p('Kamu menarik kursi lagi. Tasnya kamu biarkan di meja, karena ini pasti sebentar.',
          'Perasaan “pasti sebentar” itulah yang akan kita ikuti. Dari sana sampai antrean mobil mencapai jalan raya, ada enam gagasan yang bisa mengubah jalannya sore. Prolog ini melewati semuanya sekilas, dan masing-masing punya tulisan sendiri.') +
        story('Peta sore itu', 'Enam gagasan di sepanjang satu gangguan.',
          { at: '1', title: 'Pesan pertama', text: 'Datang dalam bahasa orang yang terjebak.' },
          { at: '2', title: '“Mungkin cuma satu”', text: 'Dugaan wajar yang menutup mata.', tag: 'keliru', mood: 'down' },
          { at: '3', title: 'Pesan yang berjajar', text: 'Polanya baru tampak kalau dijumlahkan.', mood: 'down' },
          { at: '4', title: 'Satu pemegang kendali', text: 'Seseorang berhenti membongkar.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Ukur dampaknya', text: 'Yang masih sehat menjadi jalan keluar.', mood: 'up' },
          { at: '6', title: 'Lima menit pertama', text: 'Daftar pendek untuk kejadian berikutnya.' }) },
      { id: 'bahasa', title: 'Laporan yang tidak memakai bahasamu', body:
        p('Pengunjung itu tidak menulis “validasi tiket gagal”. Ia menulis bahwa palangnya tidak mau buka. Kalau kamu menunggu laporan yang rapi, kamu akan menunggu lama, sebab orang yang diklakson dari belakang mengetik dengan satu jempol.',
          'Padahal bahannya sudah cukup banyak. Ada foto, ada jam pembayaran, ada nama gedung, dan ada hal terakhir yang berhasil: pembayaran. Tugas menerjemahkan semua itu ke istilah teknis ada di pihakmu. Catat dulu kata-kata aslinya, karena sejam lagi kamu akan membutuhkannya untuk membandingkan dengan laporan lain.') },
      { id: 'satu', title: 'Satu laporan, berapa korban?', body:
        p('Kamu mencoba sendiri. Aplikasi uji, pembayaran pura-pura, gerbang simulasi. Palangnya terangkat. Kamu mengulang, terangkat lagi. “Di sini normal,” tulismu. “Mungkin cuma satu orang. Minta buka ulang aplikasinya.”',
          'Pelapornya tidak membalas, dan grup menganggapnya kabar baik.',
          'Ada dua lubang di sana. Kamu menguji di server uji, sedangkan pengunjung itu berdiri di depan server yang sebenarnya. Kamu juga menganggap jumlah laporan sama dengan jumlah korban. Kebanyakan orang yang tertahan di depan palang tidak menulis kepada siapa pun. Mereka memanggil petugas, membayar ulang, atau menekan klakson.') +
        iceberg('Satu pesan pada pukul 16.10', 'Pesan itu hanya membuktikan bahwa paling sedikit ada satu orang.', 'Satu pengunjung, satu palang',
          'Mobil lain yang ditolak dan tidak melapor', 'Gedung lain dengan masalah yang sama', 'Petugas yang membuka palang diam-diam', 'Baris kegagalan yang belum dibaca siapa pun') },
      { id: 'jajar', title: 'Ketika alasan-alasan kecil runtuh', body:
        p('Pesan kedua datang dari gedung lain. Kamu punya penjelasan: HP lama. Pesan ketiga, mungkin salah pintu. Pesan keempat, sinyal di lantai bawah memang jelek. Setiap laporan mendapat alasannya sendiri, dan setiap alasan terdengar cukup.',
          'Pukul 16.31, layanan pelanggan berhenti meneruskan isi pesan dan hanya menulis, “Sepuluh. Dari empat gedung.” Kalimat itu merobohkan semua penjelasanmu sekaligus. Sepuluh orang di empat gedung tidak mungkin serentak memegang HP yang rusak. Satu-satunya yang sama di antara mereka adalah aplikasimu.',
          'Dua menit kemudian telepon berdering. Pengelola gedung bertanya apakah kalian tahu bahwa mobil sudah antre sampai jalan raya. Kamu tahu. Kamu sudah tahu selama dua puluh tiga menit, dalam bentuk satu pesan yang kamu anggap sendirian.',
          'Tidak ada yang malas dalam cerita ini. Tandanya datang bertahap, dan tidak ada yang bertugas menjumlahkannya.') },
      { id: 'kendali', title: 'Satu orang berhenti membongkar', body:
        p('Setelah telepon ditutup, semua orang bergerak sekaligus. Dua orang membuka catatan server yang sama. Layanan pelanggan menerima dua jawaban berbeda. Ada yang mengusulkan server dinyalakan ulang, dan tidak seorang pun tahu apakah itu jadi dilakukan.',
          'Maka kamu mengetik satu pesan ke grup:') +
        quote('“Mulai sekarang saya yang pegang kendali sampai ini selesai. Saya tidak akan membuka kode. Semua temuan ke saya, semua keputusan dari saya.”') +
        p('Lalu kamu membagi tugas dengan nama. Satu orang menghitung kendaraan yang kena. Satu orang mengumpulkan pesan, jam, dan gedungnya. Satu orang mendaftar apa saja yang berubah hari itu. Server jangan disentuh dulu.',
          'Ruangan lebih tenang, padahal belum ada yang diperbaiki. Kamu tidak dipilih karena paling pintar. Kamu hanya orang pertama yang bicara, dan rekanmu yang paling paham server justru lebih berguna di depan catatannya.') },
      { id: 'luar', title: 'Sementara itu, di depan palang', body:
        p('Mudah sekali lupa bahwa selama kamu mengatur tim, orang-orang di gerbang tidak tahu apa-apa. Bagi mereka tidak ada pemegang kendali, tidak ada pembagian tugas. Hanya ada palang yang diam dan petugas yang ikut bingung.',
          'Karena itu salah satu tugas pertama pengatur adalah memberi petugas satu kalimat yang bisa diucapkan. “Pembayaran Bapak dan Ibu sudah tercatat, jangan bayar lagi, kami sedang siapkan jalan keluarnya.” Kalimat itu hanya boleh dikirim setelah seseorang memastikan pembayarannya benar tercatat. Di sinilah pekerjaan mengatur bertemu dengan gagasan kelima: untuk bisa berkata jujur kepada orang yang menunggu, kamu harus tahu apa yang masih bekerja.') },
      { id: 'ukur', title: '“Berapa yang kena?”', body:
        p('“Aku rasa aku tahu penyebabnya,” kata seorang rekan. Godaan untuk menjawab “coba perbaiki” besar sekali. Kamu memilih bertanya, “Tahan dulu. Berapa yang kena?”',
          'Enam menit kemudian ada empat jawaban di layar.') +
        table(['Pertanyaan', 'Jawaban sore itu', 'Artinya'],
          ['Berapa?', '27 kendaraan yang sudah lunas', 'Jauh lebih banyak dari laporan'],
          ['Di mana?', 'Kelima gedung', 'Semua pengelola harus dikabari'],
          ['Sejak kapan?', 'Setelah 15.40', 'Pencarian bisa disempitkan'],
          ['Apa yang masih jalan?', 'Pembayaran dan status Lunas', 'Layar HP bisa dipercaya']) +
        p('Baris terakhir membuka jalan keluar. Kalau status Lunas benar, petugas tidak perlu menunggu gerbang sembuh. Kamu menelepon pengelola: buka palang secara manual untuk siapa pun yang layarnya bertuliskan Lunas.',
          'Antrean bergerak pelan, karena petugas harus melihat layar satu per satu. Penyebabnya masih gelap. Orang-orang sudah bisa pulang.') },
      { id: 'ulang', title: 'Sore yang sama, diulang dengan lebih baik', body:
        p('Sekarang bayangkan sore itu diputar ulang, dan kali ini kamu punya daftar pendek di kanal tim.') +
        vs('Dua versi dari pukul 16.10', 'Yang terjadi', 'Dengan daftar lima menit',
          ['Mencoba di server uji', 'Meminta petugas mencoba di gerbang asli'],
          ['“Mungkin cuma satu”', 'Membuka catatan penolakan'],
          ['Menunggu pesan berikutnya', 'Melihat korban yang belum melapor'],
          ['Empat orang tanpa arah', 'Satu nama yang mengatur'],
          ['Palang dibuka manual 16.43', 'Bisa jauh lebih awal']) +
        p('Daftarnya hanya berisi lima langkah: catat, coba di tempat yang sama, cari laporan kedua, sebut satu nama, ukur dampaknya. Penyebab sengaja tidak tercantum. Ia mendapat gilirannya setelah orang-orang yang terjebak tertolong.',
          'Daftar itu juga tidak untuk semua laporan. Salah ketik di halaman bantuan tetap masuk antrean biasa. Pakai ketika seseorang tidak bisa menyelesaikan hal yang ia butuhkan saat itu juga.') },
      { id: 'mulai', title: 'Mulai dari yang paling dekat', body:
        p('Kamu tidak harus membaca semuanya berurutan. Pilih menurut bagian sore yang paling mirip dengan pengalamanmu:') +
        ul('Laporan sering terasa kurang jelas untuk dikerjakan? Mulai dari cara membaca pesan pertama.',
          'Sering menjawab “di sini normal”? Lanjut ke gagasan tentang satu laporan dan jumlah korban.',
          'Timmu baru sadar setelah ditelepon? Baca tentang menjumlahkan laporan.',
          'Semua orang sibuk tetapi arahnya kabur? Pergi ke pemegang kendali.',
          'Terbiasa langsung membuka kode? Baca tentang mengukur dampak.',
          'Ingin sesuatu yang bisa ditempel hari ini? Langsung ke kartu lima menit.') +
        p('Pesan pertama hampir selalu terlihat kecil. Beri ia lima menit sebelum kamu memutuskan ukurannya, dan biarkan tasmu di atas meja selama itu.') }
    ]
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w18-penutup-lima-menit-berikutnya',
    title: 'Satu Halaman untuk Laporan Gangguan Berikutnya',
    excerpt: 'Rangkuman tentang menit awal gangguan: membaca laporan, menghitung korban, memegang kendali, dan mengukur dampak, lengkap dengan daftar yang bisa dicentang.',
    tags: ['Refleksi', 'Insiden'],
    lead: 'Laporan berikutnya akan datang, mungkin saat kamu sedang makan siang. Halaman ini mengumpulkan hal-hal yang ingin kamu ingat sebelum membalasnya.',
    sections: [
      { id: 'inti', title: 'Tiga hal yang layak dibawa', body:
        ol(b('Satu laporan berarti paling sedikit satu korban.') + ' Jumlah sebenarnya tersimpan di catatan sistem, dan kamu bisa melihatnya sebelum pesan kedua datang.',
          b('Seseorang harus mengatur dan tidak menyentuh kode.') + ' Siapa pun orangnya, asal diumumkan. Kendali bisa dipindahkan kapan saja.',
          b('Dampak diukur sebelum penyebab dicari.') + ' Bagian yang masih sehat sering menjadi jalan darurat yang menolong orang lebih cepat daripada perbaikan.') +
        p('Ketiganya saling menopang. Tanpa hitungan, pengatur tidak tahu harus memanggil berapa orang. Tanpa pengatur, hitungan yang bagus tidak sampai ke siapa pun. Tanpa keduanya, perbaikan yang benar pun datang terlambat bagi orang yang menunggu di depan palang.') },
      { id: 'peta', title: 'Enam gagasan dalam satu gambar', body:
        hub('Lima menit pertama', 'Orang yang terjebak ada di tengah. Semua kebiasaan di sekelilingnya bekerja untuknya.', 'Orang yang terjebak', 'ingin urusannya selesai',
          ['Baca laporannya', 'dengan bahasa pelapor'],
          ['Uji di tempat sama', 'server dan versi yang sama'],
          ['Jajarkan laporan', 'cari polanya'],
          ['Sebut satu nama', 'umumkan ke semua'],
          ['Ukur dampaknya', 'termasuk yang masih sehat'],
          ['Pakai daftar', 'supaya tidak bergantung ingatan']) },
      { id: 'tanya', title: 'Tiga pertanyaan untuk dirimu', body:
        p('Jawab dengan mengingat satu gangguan yang sungguh kamu alami, sebagai pembuat aplikasi atau sebagai pemakainya.') +
        ul(b('Berapa lama jarak antara laporan pertama dan saat kamu sadar masalahnya luas?') + ' Kalau kamu tidak bisa menjawab, kemungkinan jamnya tidak pernah dicatat. Mulailah dari situ.',
          b('Kalimat apa yang membuatmu tenang terlalu cepat?') + ' “Di sini normal”, “pelapornya sudah diam”, dan “kalau parah pasti ada yang menelepon” adalah tiga yang paling umum. Kenali milikmu, supaya lain kali kalimat itu terdengar seperti alarm kecil.',
          b('Siapa yang menemukan jalan keluarnya?') + ' Kalau jawabannya petugas di lapangan, masukkan mereka ke percakapan lebih awal pada kejadian berikutnya.') },
      { id: 'salah', title: 'Yang mudah disalahpahami', body:
        table(['Mungkin kamu menangkap', 'Yang dimaksud'],
          ['Jangan pernah langsung memperbaiki', 'Kalau baru rilis dan cara mundurnya teruji, mundur saja'],
          ['Semua laporan butuh daftar ini', 'Hanya saat ada orang yang tidak bisa melanjutkan'],
          ['Penyebab tidak penting', 'Penting, dengan giliran dan pemilik yang jelas'],
          ['Harus ada tim besar', 'Sendirian pun bisa, langkah menunjuk nama dilewati']) +
        p('Daftar dan peran hanya alat. Kalau suatu hari kamu melihat cara yang lebih cepat dan aman untuk menolong orang di depan palang, pakailah, lalu perbarui daftarnya sesudah itu.') },
      { id: 'cepat', title: 'Kalau kamu hanya ingat satu kebiasaan', body:
        p('Pilih yang ini: sebelum membalas laporan, buka catatan kegagalan dan lihat apa yang ada di sekitar jamnya. Gerakan sekecil itu menjawab dua pertanyaan sekaligus, yaitu apakah pelapornya sendirian dan sejak kapan masalahnya muncul.',
          'Kalau yang tampak hanya satu baris, kamu bisa membantu orangnya dengan tenang. Kalau yang tampak sebaris penuh kegagalan, kamu sudah tahu bahwa sore ini memerlukan lebih dari satu orang. Dalam dua keadaan itu, balasanmu berdiri di atas sesuatu yang kamu lihat sendiri.',
          'Kebiasaan lain menyusul dengan mudah. Begitu kegagalannya terlihat banyak, pertanyaan tentang siapa yang mengatur dan apa yang masih jalan akan muncul tanpa perlu diingatkan.') },
      { id: 'periksa', title: 'Periksa kesiapanmu', body:
        p('Centang yang sudah ada hari ini. Yang kosong adalah daftar kerjamu, dan urutannya sudah disusun dari yang paling banyak menolong.') +
        checks('Siap untuk pesan pertama',
          'Aku tahu di mana melihat catatan kegagalan, dan tautannya mudah dibuka dari HP.',
          'Ada satu tempat untuk mencatat jam dan kata-kata asli pelapor.',
          'Aku bisa mencoba di lingkungan yang sama dengan pengguna.',
          'Ada kesepakatan kapan laporan kedua membuat tim berkumpul.',
          'Nama pengatur dan cadangannya tertulis.',
          'Pesan untuk mengambil kendali tinggal disalin.',
          'Paling sedikit satu jalan darurat pernah dicoba bersama petugasnya.') +
        p('Jangan kecewa kalau baru dua yang tercentang. Dua itu pun sudah membuat menit pertamamu berbeda.') },
      { id: 'lanjut', title: 'Satu langkah, sebelum halaman ini ditutup', body:
        p('Buka kanal tempat laporan biasanya masuk. Sematkan satu pesan berisi tautan ke catatan kegagalan dan nama orang yang mengatur kalau kamu sedang tidak ada. Pekerjaan itu selesai dalam beberapa menit, dan manfaatnya langsung berlaku malam ini.',
          'Setelah orang bisa pulang, masih ada pekerjaan yang menunggu: mengembalikan sistem ke keadaan sehat, lalu mencari tahu apa yang sebenarnya terjadi. Keduanya punya cara sendiri, dan jauh lebih mudah dijalani ketika tidak ada lagi yang membunyikan klakson.') }
    ]
  }
];
