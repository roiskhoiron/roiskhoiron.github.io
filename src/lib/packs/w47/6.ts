import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, quad, dots, receipt, fig, row, ask, node, arr, range } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w47-31-kapan-bertahan-kapan-mengalah',
    title: 'Kapan Bertahan, Kapan Cukup Membalas “Oke”',
    excerpt: 'Dua pertanyaan pendek membedakan perselisihan yang layak diperjuangkan dari yang boleh dilepas: siapa yang rugi kalau keliru, dan seberapa sulit membaliknya.',
    tags: ['Pengambilan keputusan', 'Kerja tim'],
    lead: 'Orang yang selalu mengalah membiarkan bahaya lewat. Orang yang selalu bertahan akhirnya tidak didengar. Kamu butuh cara memilih yang lebih baik daripada suasana hati.',
    sections: [
      { id: 'dua', title: 'Dua pertanyaan', body:
        p('Seorang rekan mengusulkan sesuatu, dan kamu tidak setuju. Sebelum mengetik apa pun, tanyakan ini pada dirimu:') +
        ol(b('Kalau pilihan ini keliru, siapa yang rugi?') + ' Kamu dan rekanmu, atau orang yang memakai aplikasinya?',
          b('Seberapa sulit mengubahnya nanti?') + ' Bisa diganti sebelum makan siang, atau sudah telanjur menyebar ke mana-mana?') +
        p('Kalau pengguna yang rugi, atau akibatnya tidak bisa dikembalikan, bertahanlah dan bawa bukti. Kalau hanya kalian yang sedikit terganggu dan pilihannya bisa diganti besok pagi, lepaskan. Dua pertanyaan ini sengaja tidak menanyakan siapa yang lebih benar, karena jawaban untuk itu selalu “aku”.') },
      { id: 'peta', title: 'Meletakkan perselisihan di peta', body:
        quad('Di kotak mana perselisihanmu?', 'Contohnya dari aplikasi klinik gigi. Kotak kanan atas adalah tempat memakai tenagamu.',
          ['Mudah dibalik', 'Sulit dibalik'], ['Pengguna yang rugi', 'Kalian yang rugi'],
          [['Bertahan sampai diuji', 'Teks pengingat jadwal yang membingungkan pasien.'],
            ['Bertahan penuh', 'Nomor telepon pasien ikut tertulis di log.'],
            ['Lepaskan', 'Nama fungsi, urutan berkas.'],
            ['Bicarakan sekali, serius', 'Memilih pustaka yang dipakai di semua layar.']], 1) +
        p('Kotak kanan bawah sering luput. Memilih pustaka tidak merugikan pasien, tetapi kalian akan tinggal bersamanya bertahun-tahun. Sampaikan keberatanmu dengan lengkap satu kali, pastikan tercatat, lalu terima hasilnya.') +
        p('Peta ini bekerja paling baik kalau diisi berdua. Sering terjadi, kamu menaruh sebuah masalah di kanan atas sementara rekanmu menaruhnya di kiri bawah. Selisih letak itu lebih berguna untuk dibahas daripada usulnya sendiri, sebab dari situ kelihatan siapa yang punya keterangan lebih banyak.') },
      { id: 'log', title: 'Contoh yang layak dipertahankan', body:
        p('Di aplikasi klinik tadi, rekanmu ingin nomor telepon pasien dicatat di log supaya mudah mencari masalah. Alasannya tulus: kemarin ia butuh dua jam menemukan satu pesan pengingat yang gagal terkirim.',
          'Kamu bertahan. Log biasanya disalin ke layanan lain, dibaca lebih banyak orang daripada basis data, dan disimpan lebih lama daripada yang diingat siapa pun. Begitu nomor itu tersebar di sana, kamu tidak bisa memastikan semua salinannya terhapus. Yang menanggung akibatnya pasien, yang tidak pernah ditanya.',
          'Bertahan yang baik juga menyelesaikan masalah rekanmu. Kamu mengusulkan mencatat nomor janji temu, yang bisa dicocokkan di dalam sistem oleh orang yang berwenang:') +
        pre('// sebelum\nlog("gagal kirim ke 0812xxxxxxx")\n// sesudah\nlog("gagal kirim", { janjiId: 5521 })') +
        p('Pencariannya tetap cepat, nomornya tidak ke mana-mana. Kalau kamu hanya berkata “tidak boleh”, ia akan mencari jalan lain pada malam berikutnya ketika ia sedang panik.') },
      { id: 'oke', title: 'Contoh yang cukup dijawab “oke”', body:
        p('Besoknya orang yang sama ingin mengganti nama fungsi buatanmu, dari ' + c('ambilJadwal') + ' menjadi ' + c('muatJadwal') + '. Menurutmu nama lama lebih jelas. Kamu bertanya pada dirimu: siapa yang rugi? Hampir tidak ada. Sulit dibalik? Editor bisa menggantinya dalam beberapa detik.',
          '“Oke.” Satu kata, tanpa emoji menghela napas.',
          'Yang kamu simpan dengan jawaban itu jauh lebih berharga daripada sebuah nama. Rekanmu melihat bahwa penolakanmu kemarin tentang nomor telepon memang soal pasien. Kalau kamu juga ngotot tentang nama fungsi, ia akan menyimpulkan bahwa kamu memang suka ngotot.') },
      { id: 'cara', title: 'Bertahan tanpa menghabiskan orang', body:
        table(['Lakukan', 'Contohnya'],
          ['Sebut akibatnya bagi orang tertentu', '“Pasien yang nomornya bocor tidak bisa kita tolong lagi.”'],
          ['Bawa bukti yang bisa dilihat', 'Tunjukkan daftar orang yang bisa membuka log'],
          ['Tawarkan jalan untuk kebutuhannya', 'Catat nomor janji temu sebagai gantinya'],
          ['Katakan apa yang akan mengubah pikiranmu', '“Kalau log-nya tidak pernah keluar dari server ini, aku mau dengar.”'],
          ['Bawa ke penanggung jawab bila buntu', 'Berdua, dengan kedua alasan tertulis']) +
        p('Keras pada masalahnya, longgar pada caranya. Selama nomor pasien aman, kamu tidak perlu peduli apakah solusinya persis seperti yang kamu bayangkan.') +
        p('Kalau setelah semua itu keputusan akhirnya tetap berbeda dari keinginanmu, mintalah alasannya ditulis bersama namamu sebagai pihak yang keberatan. Setelah itu bantu menjalankannya sebaik mungkin, kecuali kamu diminta melakukan sesuatu yang melanggar aturan atau merugikan orang.') },
      { id: 'batas', title: 'Kedua pertanyaan pun bisa keliru', body:
        p('Kadang kamu salah menebak. Hal yang tampak mudah dibalik ternyata sudah dipakai aplikasi lain, atau keluhan yang tampak kecil menyentuh pengguna yang tidak pernah kamu temui. Kalau ragu, usulkan percobaan kecil dan tentukan hari untuk melihat hasilnya.',
          'Ada pula kerugian yang datang sedikit demi sedikit. Satu nama yang kurang jelas bukan masalah. Lima puluh nama yang masing-masing mengikuti selera penulisnya membuat kode sulit dibaca. Bawa hal itu sebagai kesepakatan tim, satu kali, daripada mempersoalkannya di setiap review.',
          'Hari ini, ambil satu perselisihan yang sedang berjalan dan letakkan di peta tadi. Kalau jatuhnya di kiri bawah, kamu sudah tahu kata apa yang harus dikirim.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w47-32-kemarin-keras-hari-ini-gampang',
    title: '“Kemarin Kamu Keras Sekali, Hari Ini Kok Gampang?”',
    excerpt: 'Rekanmu bingung karena kamu menolak mati-matian kemarin lalu langsung setuju hari ini. Momen itu kesempatan bagus untuk memperlihatkan caramu memilih.',
    tags: ['Kerja tim', 'Komunikasi'],
    lead: 'Ia sudah menyiapkan tiga alasan untuk usul kecilnya. Kamu menjawab “oke” sebelum alasan pertama selesai. Sekarang ia menatapmu dengan curiga.',
    sections: [
      { id: 'heran', title: 'Dua hari yang kelihatan tidak cocok', body:
        p('Kamis lalu ia mengusulkan agar aplikasi toko kue menyimpan foto KTP pemesan untuk pesanan besar. Kamu menolak, dan tidak bergeser sampai sore. Akhirnya kalian memakai uang muka sebagai jaminan.',
          'Jumat ini ia ingin tombol “Pesan” diganti menjadi “Pesan Sekarang”. Kamu pribadi lebih suka yang pendek. Kamu menjawab “oke” dan kembali bekerja.',
          '“Kemarin kamu keras sekali,” katanya. “Hari ini kok gampang?”') +
        p('Nadanya bercanda. Matanya sedikit tidak. Bisa jadi ia masih lelah dari kemarin, dan sekarang bertanya-tanya apakah semua itu sebenarnya tidak perlu.') },
      { id: 'artinya', title: 'Yang sebenarnya ia tanyakan', body:
        p('Di balik candanya ada kebutuhan yang wajar: ia ingin bisa menebakmu. Kalau penolakanmu tampak acak, ia tidak tahu kapan harus menyiapkan bukti dan kapan cukup bertanya. Sebagian orang lalu menyimpulkan bahwa semuanya bergantung pada suasana hatimu, dan mulai memilih waktu saat kamu kelihatan senang.') +
        vs('Dua tebakan tentang dirimu', 'Kalau alasannya tidak terlihat', 'Kalau alasannya terlihat',
          ['“Lagi baik mood-nya hari ini.”', '“Yang ini bisa diganti kapan saja.”'],
          ['“Dia memang susah.”', '“Dia keras kalau menyangkut data orang.”'],
          ['“Mending nggak usah bilang.”', '“Kalau soal data, aku bawa bukti dulu.”']) +
        p('Kolom kanan tidak muncul dengan sendirinya. Kamu perlu mengucapkan caramu memilih, setidaknya sekali.') +
        p('Menjelaskannya juga melindungimu. Orang yang tahu ukuranmu bisa menegurmu saat kamu melanggarnya sendiri: “Ini kan cuma nama tombol, kok kamu ngotot?” Teguran seperti itu tidak enak didengar dan sangat berharga.') },
      { id: 'tanda', title: 'Tanda orang belum bisa menebakmu', body:
        ul('Usul kecil datang dengan pembelaan yang sangat panjang.',
          'Orang bertanya kepada rekan lain dulu, “Kira-kira dia setuju nggak?”',
          'Perubahan yang berisiko muncul diam-diam di tengah pull request besar.',
          'Kamu sering mendengar, “Kukira kamu bakal nolak.”') +
        p('Tanda ketiga paling berbahaya. Orang menyembunyikan sesuatu dari peninjau yang mereka anggap menolak segalanya, dan yang tersembunyi biasanya justru yang paling perlu dilihat.') +
        p('Kalau kamu mengenali dua tanda atau lebih, jangan menunggu ditanya. Ceritakan dua pertanyaanmu di awal review berikutnya, sebelum ada yang perlu dipertahankan. Penjelasan yang datang saat suasana tenang tidak terdengar seperti pembelaan.') },
      { id: 'sepuluh', title: 'Menjawabnya dalam beberapa menit', body:
        p('Jangan membalas dengan “ya beda lah”. Angkat dua jari dan jelaskan.') +
        chat('Membuka cara berpikirmu', 'Percakapan contoh.',
          { who: 'Rekan', text: 'Kemarin keras, sekarang gampang. Kenapa?' },
          { who: 'Kamu', text: 'Aku cuma tanya dua hal. Siapa yang rugi kalau salah, dan susah nggak dibalikin.', me: true },
          { who: 'Rekan', text: 'Tombol nggak ada yang rugi.' },
          { who: 'Kamu', text: 'Dan bisa diganti sore ini. Foto KTP yang bocor nggak bisa ditarik lagi.', me: true },
          { who: 'Rekan', text: 'Berarti kalau aku mau simpan alamat pengantaran?' },
          { who: 'Kamu', text: 'Nah, itu di tengah. Kita butuh alamatnya. Yuk tentukan kapan dihapus.', me: true }) +
        p('Lihat baris kelimanya. Ia sudah memakai saringanmu untuk usulnya sendiri. Dalam satu percakapan, perselisihan yang akan datang menjadi lebih pendek, dan sebagian tidak akan terjadi karena ia sudah memperbaiki usulnya sebelum sampai ke mejamu.') },
      { id: 'periksa', title: 'Gunakan momen ini untuk memeriksa dirimu', body:
        p('Pertanyaan rekanmu juga cermin. Bisa jadi kemarin kamu memang keras karena alasan yang benar, dan bisa jadi kamu keras karena sedang lapar.') +
        story('Memutar ulang dua hari itu', 'Jawab dengan jujur untuk dirimu sendiri.',
          { at: 'Kamis', title: 'Apa yang kupertahankan?', text: 'Data pribadi pelanggan, atau egoku yang sudah telanjur berkata tidak?' },
          { at: 'Kamis sore', title: 'Apakah aku memberi jalan lain?', text: 'Uang muka diusulkan olehku, atau ia harus mencarinya sendiri?', tag: 'periksa di sini' },
          { at: 'Jumat', title: 'Apakah “oke”-ku tulus?', text: 'Atau aku menyimpannya untuk ditagih lain waktu?' }) +
        p('Kalau jawaban di titik tengah membuatmu tidak enak, kamu bisa membetulkannya sekarang: “Kemarin aku benar soal KTP, tapi caraku menolak bikin kamu capek. Maaf, ya.” Penolakannya tetap berdiri. Yang kamu rapikan adalah caranya.') },
      { id: 'jaga', title: 'Supaya “oke” tetap berarti', body:
        p('“Oke” yang tulus tidak punya ekor. Jangan menambahkan “terserah kamu saja”, dan jangan mengungkitnya saat kamu ingin menang di perselisihan berikutnya. Mengalah yang ditagih kembali berubah menjadi utang, dan rekanmu tidak pernah merasa meminjam.',
          'Kadang kamu punya sedikit saran walau siap mengalah. Sebutkan sekali, dengan penanda yang jelas: “Aku lebih suka yang pendek karena layar kecil, tapi keputusannya di kamu.” Setelah itu benar-benar lepaskan.',
          'Satu pengecualian: kalau kamu menjawab “oke” karena lelah atau takut, sementara dua pertanyaan tadi berkata seharusnya bertahan, jawaban itu perlu ditarik. Kembalilah hari ini juga. “Aku berubah pikiran soal yang tadi, boleh lima menit?” masih murah diucapkan sekarang, dan mahal setelah rilis.') +
        p('Menarik kembali persetujuan memang canggung. Rekanmu akan lebih memaklumi satu koreksi yang datang cepat daripada satu penyesalan yang datang bersama laporan pelanggan.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w47-33-tenaga-untuk-yang-sulit-dibalik',
    title: 'Simpan Tenagamu untuk Hal yang Sulit Dibalik',
    excerpt: 'Tidak semua keputusan berhak atas energi yang sama. Pahami bedanya pintu yang bisa dibuka lagi dengan pintu yang terkunci, lengkap dengan contoh teknisnya.',
    tags: ['Pengambilan keputusan', 'Rancangan'],
    lead: 'Mengecat tembok dengan warna yang salah menghabiskan satu akhir pekan. Merobohkan tembok penyangga menghabiskan rumahnya. Anehnya, orang lebih sering berdebat soal cat.',
    sections: [
      { id: 'prinsip', title: 'Harga salah berbeda-beda', body:
        p('Setiap keputusan punya dua sifat yang jarang dibicarakan: berapa besar kerugiannya kalau keliru, dan berapa ongkos untuk kembali. Sifat kedua menentukan berapa banyak kehati-hatian yang pantas kamu keluarkan di awal.',
          'Kalau kembali itu murah, cara terbaik untuk mengetahui jawabannya adalah mencoba. Diskusi panjang kalah oleh satu hari percobaan. Kalau kembali itu mahal atau mustahil, mencoba berarti sudah memilih, sehingga pertanyaan sulitnya harus diajukan sebelum melangkah.',
          'Prinsipnya: ' + b('banyaknya tenaga yang kamu pakai untuk berbeda pendapat sebaiknya mengikuti ongkos kembali') + ', sementara kebiasaan kita mengikuti seberapa mudah sesuatu dikomentari. Semua orang punya pendapat tentang warna. Hanya sedikit yang bertanya tentang format data.') },
      { id: 'dari', title: 'Dari mana ongkos kembali berasal', body:
        p('Keputusan menjadi sulit dibalik karena ada yang sudah bergantung padanya, atau karena sesuatu keluar dari jangkauanmu.') +
        dots('Seberapa sulit dibalik', 'Perkiraan umum untuk membandingkan. Keadaan di aplikasimu bisa berbeda.',
          ['Nama fungsi di dalam satu berkas', 1, 'Ganti lewat editor.'],
          ['Teks dan tata letak layar', 1, 'Rilis berikutnya sudah berubah.'],
          ['Bentuk tabel yang sudah terisi', 3, 'Data lama harus dipindahkan dengan hati-hati.'],
          ['API yang dipakai pihak lain', 4, 'Mereka harus ikut berubah, dengan jadwal mereka sendiri.'],
          ['Data pengguna yang bocor', 5, 'Tidak ada tombol tarik kembali.']) +
        p('Perhatikan bahwa sulitnya kode tidak masuk hitungan. Menulis ulang algoritma yang rumit bisa saja mudah dibalik selama hasilnya sama. Sebaliknya, satu baris yang mengirim surel ke semua pelanggan tidak bisa dibatalkan setelah terkirim.') },
      { id: 'contoh', title: 'Contoh: aplikasi pendaftaran rumah sakit', body:
        p('Kalian merancang nomor pasien. Tiga hal diperdebatkan dalam rapat yang sama: warna kartu di layar, apakah nomor pasien memuat tanggal lahir, dan urutan kolom pada formulir. Warna menyita dua puluh menit karena semua orang bisa ikut bicara.',
          'Lihat apa yang terjadi kalau masing-masing keliru. Warna diganti dalam satu rilis. Urutan kolom juga. Nomor pasien akan tercetak di kartu, map, dan hasil laboratorium. Kalau ia memuat tanggal lahir, setiap kertas yang tercecer membocorkannya, dan mengganti nomor berarti menarik semua kertas itu.') +
        receipt('Tenaga yang salah alamat', 'Contoh satu rapat empat puluh menit.', 'Terbalik',
          ['Warna kartu', 'dua puluh menit'],
          ['Urutan kolom', 'lima belas menit'],
          ['Isi nomor pasien', '“samain aja sama yang lama”']) +
        p('Orang yang memahami prinsip ini akan berkata lebih awal: “Warna terserah kamu. Boleh kita pakai sisa waktunya untuk nomor pasien?” Kalimat itu sekaligus mengalah dan bertahan, masing-masing di tempat yang tepat.') +
        p('Kenapa rapat cenderung terbalik begini? Warna bisa dilihat, dan semua orang punya mata. Akibat dari nomor pasien baru terlihat kalau seseorang membayangkan map yang tertinggal di angkot. Tugasmu adalah membuat akibat itu kelihatan, dengan satu cerita pendek.') },
      { id: 'telinga', title: 'Kepercayaan yang bisa habis', body:
        p('Ada alasan lain untuk berhemat. Setiap kali kamu mempertahankan sesuatu, orang mengeluarkan perhatian untukmu. Kalau yang kamu pertahankan ternyata sepele, mereka memberi sedikit lebih sedikit pada kesempatan berikutnya. Tidak ada yang mengumumkannya, dan kamu baru sadar ketika peringatan pentingmu disambut dengan “iya, iya”.',
          'Alarm mobil yang berbunyi setiap kali kucing lewat akan diabaikan pada malam mobilnya benar-benar dicuri.') +
        p('Bagi yang baru bergabung, hal ini terasa lebih tajam. Rekan-rekanmu belum punya banyak pengalaman bersamamu, jadi beberapa perselisihan pertama ikut membentuk cara mereka mendengarmu. Memilih satu keberatan yang benar-benar penting, lalu menyampaikannya dengan bukti, memberi kesan yang jauh lebih berguna daripada delapan komentar tentang gaya penulisan.') },
      { id: 'geser', title: 'Kadang pintunya bisa digeser', body:
        p('Pilihan ketiga selain bertahan dan mengalah adalah menurunkan ongkos kembali. Dengan begitu perselisihannya mengecil.') +
        table(['Yang membuat sulit dibalik', 'Cara melonggarkannya'],
          ['Langsung berlaku untuk semua orang', 'Rilis ke sebagian kecil pengguna dulu'],
          ['Menghapus kolom lama', 'Berhenti memakainya, hapus setelah terbukti aman'],
          ['API langsung terbuka', 'Umumkan sebagai percobaan dengan pemakai terbatas'],
          ['Tidak ada jalan mundur', 'Tulis dan coba langkah membatalkannya sebelum rilis']) +
        p('Kalau kamu dan rekanmu buntu, ajukan pertanyaan ini: “Bagaimana caranya supaya kita bisa berubah pikiran dengan murah?” Sering kali kalian langsung setuju pada jawabannya, walaupun masih berselisih tentang pilihan utamanya.') },
      { id: 'patah', title: 'Kapan prinsip ini menipu', body:
        p('“Bisa dibalik” sering diucapkan tanpa pernah diuji. Bisa diganti dan akan diganti adalah dua hal berbeda. Kode sementara yang mudah dihapus bisa bertahan bertahun-tahun karena tidak ada yang sempat.',
          'Kerugian juga bisa terjadi sebelum kamu sempat berbalik. Harga yang salah selama satu jam di aplikasi tiket bisa diperbaiki kodenya, sementara pembelinya sudah telanjur menerima konfirmasi.',
          'Jadi pakai ongkos kembali bersama pertanyaan tentang siapa yang rugi. Dalam rapatmu berikutnya, tandai setiap topik dengan huruf M untuk mudah atau S untuk sulit dibalik, lalu mulai dari yang S. Topik M biasanya selesai sendiri ketika semua orang sudah ingin pulang.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w47-34-mitos-selalu-cari-jalan-tengah',
    title: 'Mitos: Selalu Ada Jalan Tengah yang Adil',
    excerpt: 'Membagi dua terdengar dewasa, tetapi dalam rancangan aplikasi hasilnya bisa lebih buruk daripada kedua pilihan aslinya. Kenali kapan memilih satu cara utuh.',
    tags: ['Rancangan', 'Pengambilan keputusan'],
    lead: 'Satu orang ingin ke pantai, satu lagi ingin ke gunung. Jalan tengahnya berhenti di kota yang tidak punya keduanya, dan mereka berdua sama-sama kecewa dengan sopan.',
    sections: [
      { id: 'enak', title: 'Kenapa jalan tengah terasa benar', body:
        p('Sejak kecil kita diajari berbagi. Kue dipotong dua, giliran main dibagi rata. Orang yang mengusulkan jalan tengah terlihat bijak, dan perselisihannya selesai tanpa ada yang pulang sebagai pihak yang kalah.',
          'Untuk hal yang bisa dibelah, cara ini memang bagus. Waktu rapat, pembagian tugas, dan anggaran bisa diambil titik tengahnya. Rancangan aplikasi lebih sering mirip jembatan: setengah jembatan tidak mengantar siapa pun ke seberang.') +
        p('Ada pula alasan yang lebih sunyi. Mengusulkan jalan tengah membebaskan semua orang dari keharusan memilih, dan memilih berarti bisa keliru. Kalau hasilnya buruk, tidak ada satu nama pun yang menempel padanya.') },
      { id: 'dua', title: 'Contoh: aplikasi kos dengan dua cara', body:
        p('Kalian membuat aplikasi pengelola kos. Kamu ingin data disimpan otomatis setiap kali kolom berubah. Rekanmu ingin ada tombol Simpan. Keduanya punya alasan bagus, jadi kalian membagi: halaman penyewa menyimpan otomatis, halaman tagihan memakai tombol.') +
        story('Satu bulan bersama jalan tengah', 'Contoh. Tidak ada yang berniat buruk di sepanjang ceritanya.',
          { at: 'Hari 1', title: 'Semua senang', text: 'Kedua usul dipakai, rapat selesai cepat.', mood: 'up' },
          { at: 'Pekan 1', title: 'Pengelola bingung', text: 'Ia mengubah tagihan, menutup halaman, dan perubahannya hilang.', mood: 'down' },
          { at: 'Pekan 2', title: 'Kebiasaan yang bentrok', text: 'Di halaman penyewa ia mencari tombol Simpan yang tidak ada.', mood: 'down' },
          { at: 'Pekan 3', title: 'Rekan baru bertanya', text: '“Halaman pengaturan ikut yang mana?” Tidak ada yang bisa menjawab.', tag: 'biaya berulang' },
          { at: 'Pekan 4', title: 'Memilih juga', text: 'Kalian akhirnya memakai tombol di semua tempat.' }) +
        p('Kedua cara itu akan baik-baik saja kalau dipakai utuh. Pengelola bisa belajar bahwa semuanya tersimpan sendiri, atau bahwa semuanya perlu ditekan. Yang tidak bisa ia pelajari adalah aturan yang berubah di setiap halaman karena dua orang di kantor kalian pernah berselisih.') },
      { id: 'jenis', title: 'Tiga jalan tengah yang sering merugikan', body:
        table(['Bentuknya', 'Akibatnya'],
          ['Separuh layar cara A, separuh cara B', 'Pengguna dan perawat kode harus mengingat dua aturan'],
          ['Pengaturan untuk memilih A atau B', 'Perselisihan kalian dipindahkan ke pengguna, dan kalian merawat keduanya'],
          ['Pengamanan separuh', 'Data terlindungi di satu pintu dan terbuka di pintu lain']) +
        p('Baris kedua paling menggoda. “Kasih opsi saja” menutup rapat dengan cepat. Kadang memang tepat, kalau pengguna sungguh berbeda kebutuhannya. Kalau alasannya hanya karena kalian tidak bisa sepakat, pengguna akan membuka halaman pengaturan dan bertanya-tanya apa maksudnya.') +
        p('Baris ketiga tidak punya sisi baik. Misalnya, satu orang ingin foto KTP penyewa hanya bisa dibuka pengelola, yang lain ingin semua staf bisa membukanya. “Tampilkan saja separuh waktu” tidak membuat fotonya separuh aman.') },
      { id: 'pilih', title: 'Yang lebih layak: pilih utuh, catat yang dilepas', body:
        p('Alih-alih mencari titik di antara dua usul, tanyakan apa yang ingin dilindungi masing-masing. Setelah itu pilih satu cara, dan rawat kekhawatiran pihak lain di dalamnya.') +
        vs('Membelah atau memilih', 'Membelah usul', 'Memilih utuh, merawat kekhawatiran',
          ['Otomatis di sini, tombol di sana', 'Tombol di semua halaman'],
          ['Kekhawatiran “lupa simpan” tetap ada', 'Peringatan muncul kalau halaman ditutup sebelum disimpan'],
          ['Tidak ada yang benar-benar menang', 'Satu usul dipakai, kedua kekhawatiran dijawab'],
          ['Aturannya sulit dijelaskan', 'Aturannya satu kalimat']) +
        p('Kelihatannya mirip kompromi, karena keinginan kedua pihak ikut hadir. Bedanya terletak pada apa yang disatukan. ' + b('Gabungkan kekhawatirannya, jangan potongan caranya.')) +
        p('Di contoh kos, kamu kehilangan simpan otomatis. Tetapi alasan yang membuatmu mengusulkannya, yaitu pengelola yang lupa menyimpan, sekarang dijaga oleh sebuah peringatan. Kalau rekanmu yang mengalah, jalannya serupa: semua halaman menyimpan otomatis, dengan tombol Urungkan untuk orang yang takut salah ketik langsung tersimpan.') },
      { id: 'ucap', title: 'Mengatakannya di rapat', body:
        quote('“Kalau kita bagi dua, pengelola harus ingat dua aturan. Aku lebih rela caramu dipakai di semua halaman, asal ada peringatan saat orang lupa menyimpan.”') +
        p('Kalimat ini mahal karena kamu melepaskan usulmu sendiri. Efeknya juga besar. Orang yang rela usulnya tidak dipakai demi rancangan yang utuh akan dipercaya saat ia berkata, di lain hari, bahwa sebuah usul berbahaya.',
          'Setelah memilih, tulis apa yang dilepas dan kapan ditinjau. Pihak yang usulnya tidak terpilih akan lebih mudah menerima ketika ia tahu bahwa kekhawatirannya tercatat.') },
      { id: 'benar', title: 'Kapan jalan tengah memang tepat', body:
        ul('Yang dibagi berupa jumlah: lama masa coba, ukuran unggahan, batas waktu.',
          'Kedua cara melayani kelompok pengguna yang benar-benar berbeda, dan kalian sanggup merawat keduanya.',
          'Kalian sedang berpindah dari cara lama ke cara baru, dengan tanggal selesai yang jelas.',
          'Tujuannya hubungan baik, misalnya bergiliran memimpin rapat.') +
        p('Untuk memeriksanya, bayangkan orang baru yang tidak tahu perselisihan kalian. Mintalah ia menjelaskan hasil kompromi itu dalam satu kalimat. Kalau kalimatnya butuh “kecuali” lebih dari sekali, kalian mungkin sedang membangun kota di antara pantai dan gunung.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w47-35-cek-satu-menit-bertahan-atau-mengalah',
    title: 'Cek Satu Menit: Bertahan, Mengalah, atau Mencoba Dulu',
    excerpt: 'Lima pertanyaan berurutan yang memberi satu dari tiga jawaban sebelum kamu membalas. Dicoba pada tiga perselisihan contoh di aplikasi tagihan listrik.',
    tags: ['Pengambilan keputusan', 'Code review'],
    lead: 'Hitung enam puluh detik sebelum menekan Kirim. Waktu sependek itu cukup untuk melewati lima pertanyaan, dan keluar dengan satu kata kerja.',
    sections: [
      { id: 'alur', title: 'Alurnya', body:
        ol('Pengguna atau datanya bisa dirugikan? ' + b('Bertahan') + ', bawa contoh.',
          'Sulit dibalik setelah rilis? ' + b('Bertahan') + ', minta waktu untuk mencoba.',
          'Bisa diganti kapan saja? ' + b('Mengalah') + '.',
          'Orang lain yang akan merawatnya? Beri saran sekali, lalu ' + b('mengalah') + '.',
          'Masih tidak yakin? Usulkan ' + b('percobaan kecil') + ' dan sepakati kapan hasilnya dilihat.') +
        fig('Berhenti di “ya” pertama', 'Urutannya penting. Kerugian orang lain diperiksa lebih dulu daripada kenyamanan kalian.',
          row(ask('Ada yang dirugikan, atau sulit dibalik?'), arr('ya'), node('Bertahan', 'dengan bukti', true)),
          row(ask('Mudah diganti, atau dirawat orang lain?'), arr('ya'), node('Mengalah', 'sepenuhnya')),
          row(ask('Tidak tahu?'), arr(), node('Coba kecil', 'dengan tanggal'))) +
        p('Pertanyaan ketiga dan keempat sengaja datang belakangan. Kalau kamu mulai dari sana, hampir semua hal terlihat mudah diganti, dan kerugian orang lain tidak pernah sempat diperiksa.') },
      { id: 'contoh', title: 'Tiga perselisihan, tiga jawaban', body:
        p('Kamu dan tim membuat aplikasi pembayaran tagihan listrik. Dalam satu hari kamu tidak setuju pada tiga hal.') +
        table(['Usul rekanmu', 'Cek satu menit', 'Jawaban'],
          ['Tombol Bayar langsung aktif lagi kalau jaringan lambat, supaya pelanggan bisa mengulang', 'Pelanggan bisa membayar dua kali', 'Bertahan'],
          ['Nama berkas memakai bahasa Inggris', 'Diganti lewat editor', 'Mengalah'],
          ['Riwayat tagihan ditampilkan sebagai grafik', 'Tidak tahu mana yang lebih dimengerti pelanggan', 'Coba dulu']) +
        p('Ketiganya datang dari orang yang sama, dan ketiganya membuatmu mengernyit. Tanpa cek ini kamu mungkin memakai nada yang sama untuk semuanya, dan urusan pembayaran ganda tenggelam bersama urusan nama berkas.') +
        p('Coba tukar jawabannya untuk melihat bedanya. Mengalah pada urusan pertama berarti pelanggan menelepon karena saldonya terpotong dua kali. Bertahan pada urusan kedua berarti setengah hari hilang untuk nama yang akan diketik ulang oleh editor. Usul yang salah diperlakukan membuat kerugian yang tidak ada pada usulnya sendiri.') },
      { id: 'bertahan', title: 'Menulis jawaban “bertahan”', body:
        quote('“Aku keberatan di sini. Kalau permintaan pertama sebenarnya sudah sampai dan pelanggan menekan lagi, tagihannya bisa terbayar dua kali. Bisa kita beri nomor unik per percobaan bayar, supaya server mengenali yang berulang? Aku bisa bantu menulis tesnya sore ini.”') +
        p('Isinya empat: posisimu, kejadian buruk yang konkret, jalan keluar, dan tawaran bantuan. Tidak ada kata “selalu” atau “jelas”. Kalau rekanmu punya bukti bahwa server sudah mengenali permintaan berulang, keberatanmu gugur, dan itu kabar baik.') +
        p('Perhatikan juga bahwa kalimatnya memuat keinginan rekanmu. Ia ingin pelanggan bisa mengulang saat jaringan buruk, dan jalan keluar yang kamu usulkan tetap mengizinkan itu. Penolakan yang menjaga tujuan orangnya lebih mudah disambut daripada penolakan yang hanya menjaga tujuanmu.') },
      { id: 'mengalah', title: 'Menulis jawaban “mengalah”', body:
        quote('“Oke, ikut caramu.”') +
        p('Selesai di situ. Tambahan seperti “walaupun menurutku kurang pas, tapi ya sudah” membuatnya kembali menjadi perselisihan. Mengalah sepenuhnya berarti kamu ikut merawat pilihan itu, memakai aturan yang sama di berkas berikutnya, dan tidak mengungkitnya bulan depan ketika ada masalah kecil.',
          'Untuk bagian yang dirawat orang lain, satu saran dengan alasannya sudah cukup. Ia yang akan terbangun saat bagian itu rusak, jadi wajar kalau suaranya lebih berat.') +
        p('Kalau lidahmu masih gatal, tunggu semenit lagi lalu baca ulang usulnya. Biasanya yang tersisa hanya selera, dan selera boleh berbeda tanpa perlu ada yang menang.') },
      { id: 'coba', title: 'Merancang “coba dulu”', body:
        p('Percobaan tanpa ukuran dan tanggal hanya menunda perselisihan. Isi empat hal ini sebelum mulai:') +
        table(['Yang ditentukan', 'Contoh untuk riwayat tagihan'],
          ['Pertanyaan', 'Bisakah pelanggan menemukan bulan dengan tagihan tertinggi?'],
          ['Cara', 'Tunjukkan kedua gambar layar kepada lima orang di luar tim'],
          ['Waktu', 'Selesai Kamis, dilihat bersama jam dua'],
          ['Kesepakatan', 'Kalau selisihnya tipis, pakai yang lebih murah dibuat']) +
        p('Baris terakhir sering terlupa. Lima orang tidak akan memberi bukti yang kokoh, cukup untuk menunjukkan kebingungan yang mencolok. Menyepakati lebih dulu apa yang dilakukan saat hasilnya abu-abu akan mencegah kalian berdebat tentang cara membaca hasil percobaan.') },
      { id: 'kartu', title: 'Kartu tempel', body:
        checks('Sebelum menekan Kirim',
          'Aku tahu siapa yang rugi kalau pilihan ini keliru.',
          'Aku tahu berapa ongkos membaliknya, atau sudah menanyakannya.',
          'Kata kerjaku sudah jelas: bertahan, mengalah, atau mencoba.',
          'Kalau bertahan, aku menyertakan contoh dan jalan lain.',
          'Kalau mengalah, kalimatku tidak punya ekor.',
          'Kalau mencoba, ada tanggal dan cara menilainya.') +
        p('Cek ini membantu untuk perselisihan sehari-hari. Untuk hal yang menyangkut hukum, keselamatan, atau etika, jangan memutuskannya sendirian dalam satu menit. Bawa ke orang yang berwenang, meskipun semua rekanmu sudah setuju.',
          'Coba hari ini pada komentar review berikutnya yang membuatmu ingin langsung membalas. Kalau ternyata jawabannya “mengalah” tiga kali berturut-turut, jangan merasa lemah. Tenagamu masih utuh untuk yang keempat.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w47-36-pernah-menyesal-karena-mengalah',
    title: 'Menyesal Mengalah, Menyesal Bertahan',
    excerpt: 'Dua penyesalan yang arahnya berlawanan bisa mengajarkan satu hal yang sama tentang caramu memilih. Telusuri keduanya untuk menemukan tanda yang terlewat.',
    tags: ['Refleksi', 'Pengambilan keputusan'],
    lead: '“Harusnya waktu itu aku ngomong.” “Harusnya waktu itu aku diam.” Hampir semua orang yang pernah bekerja dalam tim menyimpan satu dari masing-masing kalimat ini.',
    sections: [
      { id: 'dua', title: 'Tulis satu dari setiap jenis', body:
        p('Ambil kertas, bagi dua. Di kiri, satu kejadian ketika kamu mengalah dan kemudian menyesal. Di kanan, satu kejadian ketika kamu bertahan mati-matian untuk hal yang ternyata tidak penting. Cukup dua atau tiga kalimat untuk masing-masing.',
          'Kebanyakan orang mengisi salah satu sisi dengan cepat dan lama terdiam di sisi lainnya. Catat sisi mana yang sulit. Bisa jadi kamu memang jarang melakukannya, atau kamu jarang mengakuinya.') +
        vs('Contoh dua sisi', 'Menyesal mengalah', 'Menyesal bertahan',
          ['Setuju cadangan data dicoba “nanti saja”', 'Berdebat dua hari soal spasi dan tab'],
          ['Tahu risikonya, tidak menyebutkannya', 'Tahu tidak penting, tetap melanjutkan'],
          ['Akibatnya terasa saat data dibutuhkan', 'Akibatnya terasa di hubungan kalian']) +
        p('Hindari memilih kejadian yang masih panas. Yang sudah lewat beberapa bulan lebih mudah dilihat dari jauh, dan kamu tidak sedang mencari bahan untuk melanjutkannya. Kalau yang teringat hanya yang baru kemarin, tulis dulu, simpan, dan kerjakan sisanya pekan depan.') },
      { id: 'tubuh', title: 'Apa yang kamu rasakan saat itu?', body:
        p('Putar kembali detik ketika kamu memutuskan. Tubuh sering memberi keterangan yang tidak masuk ke dalam argumen.') +
        table(['Yang terasa', 'Kemungkinan artinya'],
          ['Lelah, ingin rapatnya selesai', 'Kamu mengalah pada jam, dan isi usulnya tidak sempat dinilai'],
          ['Wajah panas, kalimat makin cepat', 'Yang dipertahankan sudah bercampur dengan harga diri'],
          ['Takut dianggap mempersulit', 'Kamu melihat risiko dan menelannya'],
          ['Mengganjal sampai malam', 'Ada yang belum kamu katakan'],
          ['Lega yang ringan', 'Mungkin kamu memang benar melepaskannya']) +
        p('Baris keempat layak diingat sebagai alarm pribadi. Keputusan yang tepat untuk mengalah jarang mengikutimu pulang. Kalau ia ikut naik ke tempat tidur, masih ada waktu untuk mengangkatnya besok pagi.') },
      { id: 'tanda', title: 'Tanda apa yang sebenarnya sudah ada?', body:
        p('Sekarang cari tanda yang waktu itu tersedia, tanpa memakai pengetahuan yang baru datang belakangan. Ini bagian tersulit, sebab setelah tahu akhirnya, semuanya tampak jelas.',
          'Untuk contoh cadangan data, tandanya bisa berupa pertanyaan yang tidak bisa dijawab: “Kapan terakhir kali kita mencoba memulihkannya?” Ruangan hening, lalu topiknya berganti. Untuk contoh spasi, tandanya sederhana: tidak ada seorang pun di luar kalian berdua yang peduli.') +
        ul('Apakah aku tahu siapa yang akan rugi? Apakah aku menyebutkannya dengan jelas?',
          'Apakah ada orang di ruangan itu yang tampak setuju denganku, tetapi diam?',
          'Apakah aku mengulang alasan yang sama lebih dari dua kali?',
          'Kalau tidak ada yang melihat, apakah aku tetap akan mempertahankannya?') +
        p('Kalau jujur tidak ada tandanya, berhentilah menyalahkan diri. Sebagian keputusan buruk memang dibuat dengan alasan yang baik.') },
      { id: 'pola', title: 'Ke mana kamu condong?', body:
        p('Bandingkan kedua sisi kertasmu, lalu pikirkan setahun terakhir. Kira-kira di mana kamu berdiri?') +
        range('Dari sepuluh perselisihan, berapa yang kamu lepaskan?', 'Tiga contoh orang. Angkanya hanya untuk membayangkan, tidak ada nilai idealnya.', 'dari 10', 10,
          { name: 'Hampir selalu melepaskan', from: 9, to: 10, note: 'cek risiko yang ditelan' },
          { name: 'Hampir tidak pernah', from: 0, to: 1, note: 'cek siapa yang masih mau bicara' },
          { name: 'Memilih-milih', from: 5, to: 8, note: 'cek apa dasar memilihnya' }) +
        p('Orang yang condong mengalah biasanya butuh kalimat pembuka yang ringan: “Sebelum lanjut, ada satu risiko yang mau kusebut.” Orang yang condong bertahan biasanya butuh jeda: “Kupikirkan dulu, sejam lagi kujawab.”',
          'Kecondongan ini juga bergantung pada tempat. Kamu bisa saja berani di depan rekan sebaya dan selalu mengangguk di depan atasan. Kalau begitu, yang perlu kamu siapkan adalah cara bicara di ruangan yang sulit itu.') },
      { id: 'lanjut', title: 'Kejadian yang masih bisa disentuh', body:
        p('Penyesalan karena mengalah kadang belum terlambat. Kalau cadangan datanya sampai sekarang belum pernah dicoba, kamu bisa mengangkatnya lagi tanpa drama: “Dulu aku setuju menunda, dan aku keliru tidak menyebut risikonya. Bisa kita coba pulihkan satu tabel pekan ini?”',
          'Penyesalan karena bertahan juga bisa dirapikan. Pesan pendek kepada orangnya sudah cukup: “Soal spasi dulu itu, aku berlebihan. Makasih sudah sabar.” Ia mungkin sudah lupa. Kamu tetap akan lebih ringan saat berselisih dengannya lagi.') },
      { id: 'langkah', title: 'Satu langkah: tanda pribadimu', body:
        p('Dari dua kejadian tadi, tulis dua kalimat dan simpan di tempat yang mudah terlihat:') +
        ol('“Aku perlu bicara kalau ...” Misalnya: kalau ada pertanyaan soal data yang dijawab dengan hening.',
          '“Aku perlu berhenti kalau ...” Misalnya: kalau yang masih peduli tinggal kami berdua.') +
        p('Buat sesederhana mungkin, supaya masih teringat saat jantungmu sedang berdebar. Periksa lagi dalam sebulan: apakah salah satunya sempat menolongmu? Kalau tidak, gantilah tandanya. Kalimat yang tidak pernah terpakai biasanya terlalu umum, atau milik orang lain.') +
        p('Lakukan sendiri dulu, tanpa diumumkan. Kalau sudah terbukti menolong, ceritakan kepada satu rekan.') },
    ],
  },
];
