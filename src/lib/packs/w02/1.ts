import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, iceberg, screens, dots, fig, row, node, arr } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w02-01-tombol-ditekan-layar-diam',
    title: 'Tombolnya Sudah Ditekan, tetapi Layarnya Diam',
    excerpt: 'Di HP-mu tombol itu bekerja, di HP pasien ia diam. Pelajari kenapa dua kenyataan itu bisa sama-sama benar dan dari mana kamu mulai mencarinya.',
    tags: ['Debugging', 'Pengalaman pengguna'],
    lead: 'Seorang pasien menekan tombol Pesan Jadwal tiga kali dan tidak melihat apa pun. Kamu menekannya sekali dan langsung berhasil. Tidak ada yang berbohong di antara kalian.',
    sections: [
      { id: 'dua', title: 'Satu tombol, dua kenyataan', body:
        p('Kamu memegang aplikasi pendaftaran sebuah klinik. Siang itu masuk laporan dari pasien di ruang tunggu: tombol Pesan Jadwal tidak bisa ditekan. Kamu membuka aplikasi yang sama, menekan tombol yang sama, dan centang hijau muncul seketika.',
          'Godaan pertama adalah membalas, “Di HP saya bisa, kok.” Kalimat itu jujur, tetapi tidak menjawab apa-apa. Ia hanya membuktikan bahwa tombolnya bekerja untuk satu orang, di satu HP, dengan satu koneksi, pada satu waktu.',
          'Laporan pasien itu juga jujur. Dari tempat duduknya, ia menekan dan dunia tidak berubah. Tugasmu adalah menemukan ' + b('perbedaan antara dua keadaan') + ' yang membuat tombol yang sama menghasilkan dua pengalaman.') },
      { id: 'beda', title: 'Apa saja yang berbeda dari mejamu', body:
        p('Meja kerja adalah tempat yang sangat ramah untuk sebuah aplikasi. Wi-Fi stabil, HP masih baru, akun ujinya bersih. Orang di ruang tunggu klinik tidak punya kemewahan itu.') +
        vs('Keadaan yang jarang disebut dalam laporan', 'Di mejamu', 'Di ruang tunggu',
          ['Wi-Fi kantor', 'Data seluler, sinyal satu garis'],
          ['Versi terbaru', 'Versi yang dipasang tahun lalu'],
          ['Akun uji yang kosong', 'Akun lama dengan banyak riwayat'],
          ['Memori lega', 'Belasan aplikasi masih terbuka'],
          ['Tahu harus menunggu', 'Tidak tahu apa yang ditunggu']) +
        p('Baris terakhir paling sering terlewat. Kamu tahu jawaban dari server kadang butuh beberapa detik, jadi jeda pendek terasa wajar. Pasien tidak punya pengetahuan itu. Jeda dua detik tanpa tanda apa pun sudah cukup untuk menyimpulkan bahwa tombolnya rusak.') },
      { id: 'sunyi', title: 'Yang mengganggu adalah sunyinya', body:
        p('Bandingkan dengan laporan lain: “Muncul tulisan jadwal pukul 09.00 sudah penuh.” Laporan itu mengecewakan pasien, tetapi memudahkanmu. Kamu tahu permintaannya sampai, diperiksa, lalu ditolak dengan alasan yang jelas.',
          'Tombol yang diam tidak memberi satu pun dari informasi itu. Setidaknya ada empat kejadian berbeda yang menghasilkan pemandangan yang sama persis:') +
        iceberg('Satu layar diam, banyak sebab', 'Dari depan layar semuanya tampak serupa. Pemeriksaan harus dilakukan dari sisi lain.', 'Tombol ditekan, tidak ada yang berubah',
          'Sentuhannya tidak pernah diterima tombol', 'Isian ditolak, tetapi pesannya tidak ditampilkan', 'Permintaan masih berjalan tanpa penanda', 'Permintaan gagal dan kegagalannya ditelan kode') +
        p('Masing-masing butuh perbaikan yang berbeda. Kalau kamu langsung memperbesar tombolnya, kamu hanya menyelesaikan kemungkinan pertama. Tiga sisanya tetap berada di sana, menunggu pasien berikutnya.') },
      { id: 'persempit', title: 'Mempersempit tanpa menebak', body:
        p('Kamu tidak perlu langsung tahu jawabannya. Cukup ajukan pertanyaan yang bisa mencoret beberapa kemungkinan sekaligus:') +
        ol(b('Apakah tombolnya bereaksi saat disentuh?') + ' Perubahan warna sesaat menandakan sentuhan diterima. Kalau tidak ada, periksa lapisan lain yang mungkin menutupi tombol, atau tombol yang sebenarnya sedang dinonaktifkan.',
          b('Apakah semua isian sudah benar?') + ' Tanggal lahir yang kosong di bagian atas halaman bisa menghentikan proses, sementara pesan salahnya berada di luar layar.',
          b('Apakah ada catatan di server?') + ' Cari berdasarkan akun dan jamnya. Ada atau tidak adanya catatan membelah masalah menjadi dua.',
          b('Bisakah kamu meniru keadaannya?') + ' Perlambat koneksi, pakai versi aplikasi yang sama, lalu tekan lagi.') +
        p('Pertanyaan keempat sering memberi kejutan. Begitu koneksimu dibuat selambat koneksi ruang tunggu, tombol yang tadi terasa sempurna ikut diam. Saat itulah kamu akhirnya melihat apa yang dilihat pasien.') },
      { id: 'suara', title: 'Beri tombol itu suara', body:
        p('Apa pun penyebab akhirnya, ada satu perbaikan yang hampir selalu layak dikerjakan: tombol harus menunjukkan keadaannya. Ditekan, sedang berjalan, berhasil, dan gagal adalah empat keadaan yang perlu tampak berbeda.') +
        screens('Tiga jawaban untuk satu sentuhan', 'Teksnya contoh. Yang penting, tidak ada keadaan yang tampil sebagai kekosongan.',
          { name: 'Berjalan', state: 'loading', text: 'Memesan jadwal…' },
          { name: 'Berhasil', state: 'ok', text: 'Terdaftar, Selasa 09.00', button: 'Lihat jadwal' },
          { name: 'Belum pasti', state: 'error', text: 'Belum ada kepastian', button: 'Cek jadwal' }) +
        p('Penanda ini tidak mempercepat apa pun. Jaringan tetap lambat dan server tetap butuh waktu. Bedanya, pasien sekarang tahu bahwa permintaannya sedang dikerjakan, dan kamu akan menerima laporan yang lebih bisa ditelusuri daripada “tidak bisa ditekan”.') },
      { id: 'batas', title: 'Tidak semua tombol butuh perlakuan ini', body:
        p('Tombol yang membuka menu atau mengganti tab selesai dalam sekejap. Memberinya lingkaran berputar justru membuat aplikasi terasa berat. Simpan perhatianmu untuk tombol yang menunggu sesuatu di luar HP, terutama yang menyimpan data, mengirim uang, atau memakai kuota milik orang lain.',
          'Untuk tombol seperti itu, uji sekali dalam keadaan yang tidak ramah sebelum merilisnya. Duduklah di tempat pasien: sinyal buruk, terburu-buru, dan tidak tahu apa yang sedang terjadi di balik layar. Kalau di sana tombolmu masih bisa menjelaskan dirinya, pekerjaanmu sudah jauh lebih aman.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w02-02-video-sebelas-detik',
    title: 'Video Sebelas Detik dan Godaan Membalas “Di Sini Bisa”',
    excerpt: 'Seseorang mengirim rekaman tombol yang tidak merespons, sementara di HP-mu lancar. Ini cara mengisi sepuluh menit pertama tanpa membantah siapa pun.',
    tags: ['Debugging', 'Komunikasi'],
    lead: 'Kamu sudah menonton videonya dua kali. Jempolnya jelas mengenai tombol. Sekarang kamu mencoba sendiri, berhasil, dan jarimu mulai mengetik kalimat yang akan kamu sesali.',
    sections: [
      { id: 'momen', title: 'Saat rekaman dan HP-mu berselisih', body:
        p('Rekaman itu datang dari orang tua murid sebuah kursus renang. Ia mencoba memindahkan kelas anaknya ke hari Sabtu. Jempol turun, tidak ada reaksi. Turun lagi, lebih lama. Turun ketiga kali dengan tenaga yang sebetulnya tidak pernah dibutuhkan layar sentuh. Video berhenti di detik kesebelas.',
          'Kamu membuka halaman yang sama, menekan Pindah Kelas, dan namamu langsung muncul di daftar Sabtu. Lega sebentar. Lalu bingung.',
          'Dua bukti itu tampak bertentangan, dan yang satu terasa lebih meyakinkan karena kamu merasakannya dengan jarimu sendiri. Tahan dulu. Rekaman itu diambil di tempat masalahnya terjadi, sedangkan percobaanmu dilakukan di tempat yang selama ini memang baik-baik saja.') +
        chat('Dua cara membalas laporan yang sama', 'Balasan pertama menutup percakapan. Balasan kedua membuka penyelidikan.',
          { who: 'Orang tua murid', text: 'Ini videonya, Kak. Dipencet nggak bisa.' },
          { who: 'Kamu, versi buru-buru', text: 'Di saya bisa, Kak. Coba lagi ya.', me: true },
          { who: 'Kamu, versi lebih baik', text: 'Terima kasih, videonya jelas. Jangan ditekan dulu ya, saya cek apakah permintaannya sudah masuk.', me: true }) },
      { id: 'terjadi', title: 'Apa yang sedang dipertaruhkan', body:
        p('“Coba lagi ya” terdengar seperti saran yang ramah. Masalahnya, kamu belum tahu apa hasil dari tiga sentuhan tadi. Mungkin tidak ada yang terkirim. Mungkin ketiganya sudah diproses dan tempat di kelas Sabtu ikut terpakai. Menyuruh orang mengulang sebelum tahu keadaannya sama dengan menambah satu hal lagi yang harus dirapikan.',
          'Ada pula yang dipertaruhkan di luar data. Orang yang repot-repot merekam layar sudah menduga ucapannya tidak akan dipercaya. Kalimat “di saya bisa” membenarkan dugaan itu. Setelahnya ia akan berhenti melapor, dan kamu kehilangan satu-satunya mata yang melihat masalah ini.') },
      { id: 'tanda', title: 'Tanda bahwa kamu sedang tergelincir', body:
        ul('Kamu merasa lega ketika tombolnya berhasil di HP-mu, seolah laporannya otomatis gugur.',
          'Kamu mulai mencari kesalahan di cara orang itu menekan.',
          'Kamu meminta aplikasi dipasang ulang tanpa bisa menjelaskan apa yang diharapkan berubah.',
          'Kamu belum menonton ulang videonya setelah mencoba sendiri.') +
        p('Butir ketiga patut dicurigai secara khusus. Memasang ulang kadang memang menghilangkan gejalanya, tetapi ikut menghapus data lokal yang bisa menjelaskan penyebabnya. Lakukan itu setelah kamu mengumpulkan petunjuk.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Dari video ke dugaan yang masuk akal', 'Menitnya contoh. Urutannya menjaga supaya keadaan tidak makin kusut.',
          { at: 'Menit 0–1', title: 'Tahan sentuhan berikutnya', text: 'Minta pelapor berhenti menekan sampai kamu memberi kabar.' },
          { at: 'Menit 1–4', title: 'Tonton dengan pertanyaan', text: 'Berapa kali ditekan? Berapa jedanya? Tombolnya sempat berubah warna? Sinyalnya berapa garis?' },
          { at: 'Menit 4–7', title: 'Cari jejaknya', text: 'Cocokkan akun dan jam di video dengan catatan permintaan atau isi data.', tag: 'penentu arah' },
          { at: 'Menit 7–9', title: 'Tiru satu perbedaan', text: 'Pilih yang paling mencolok dari video, misalnya sinyal, lalu coba lagi di HP-mu.' },
          { at: 'Menit 10', title: 'Beri kabar', text: 'Sebut apa yang sudah pasti dan kapan kabar berikutnya datang.', mood: 'up' }) +
        p('Menit keempat sampai ketujuh biasanya paling menentukan. Kalau jejaknya ada, tombol itu sebenarnya bekerja dan layarnya yang gagal bercerita. Kalau tidak ada, cari penyebabnya di HP atau di jalan menuju server.') },
      { id: 'nol', title: 'Kalau videonya tidak menunjukkan apa-apa', body:
        p('Terkadang rekaman hanya memperlihatkan tombol, tanpa jam, tanpa bilah sinyal, tanpa halaman sebelumnya. Jangan langsung minta rekaman baru. Tanyakan tiga hal yang bisa dijawab dari ingatan: pukul berapa kira-kira, sedang di mana, dan apakah sebelumnya fitur itu pernah berhasil.',
          'Pertanyaan ketiga menarik karena jawabannya memisahkan dua dunia. “Kemarin masih bisa” mengarahkanmu pada sesuatu yang baru berubah. “Belum pernah bisa” mengarahkanmu pada sesuatu yang khas dari akun atau HP orang itu.',
          'Kalau ada anggota lain yang kebetulan bisa dihubungi, tanyakan apakah mereka mengalami hal serupa. Satu orang lagi dengan gejala yang sama sudah cukup untuk mengubah prioritas pekerjaanmu hari itu.') },
      { id: 'tutup', title: 'Kabar yang menutup sore dengan tenang', body:
        p('Kamu mungkin belum menemukan penyebabnya dalam sepuluh menit, dan itu wajar. Pelapor hanya perlu tahu keadaannya sekarang.') +
        quote('“Sudah saya cek. Permintaan pindah kelasnya masuk dan anaknya sudah terdaftar di hari Sabtu, jadi tidak perlu ditekan lagi. Layarnya memang tidak memberi tahu, itu yang sedang saya perbaiki. Besok siang saya kabari hasilnya.”') +
        p('Kalau ternyata data belum berubah, katakan juga dengan terus terang dan bantu ia mendaftar lewat jalan lain. Orang tua murid itu tidak membutuhkan penjelasan tentang server. Ia ingin tahu apakah hari Sabtu anaknya jadi berenang.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w02-03-sunyi-lebih-buruk-dari-error',
    title: 'Kenapa Sunyi Lebih Buruk daripada Pesan Error',
    excerpt: 'Pesan error memang menyebalkan, tetapi ia memberi bahan untuk memutuskan. Pahami kenapa diam jauh lebih mahal, dan kapan diam justru pilihan tepat.',
    tags: ['Pengalaman pengguna', 'Penanganan error'],
    lead: 'Lift yang menolak membawamu karena kelebihan beban akan berbunyi. Bayangkan lift yang sama hanya diam dengan pintu terbuka. Berapa lama kamu berdiri di sana?',
    sections: [
      { id: 'inti', title: 'Keputusan butuh bahan', body:
        p('Setiap kali kamu menekan tombol, kamu menunggu bahan untuk memutuskan langkah berikutnya. Berhasil berarti lanjut. Gagal berarti perbaiki atau cari jalan lain. Masih berjalan berarti tunggu.',
          'Layar yang diam menahan bahan itu. Kamu tetap harus memutuskan, karena hidup terus berjalan, hanya saja sekarang kamu memutuskan dengan menebak. Prinsipnya: ' + b('kegagalan yang bersuara membatasi kerugian, kegagalan yang diam menyerahkan kerugian pada tebakan') + '.') +
        table(['Yang tampil di layar', 'Yang bisa diputuskan pengguna'],
          ['“Saldo parkir kurang Rp4.000”', 'Isi saldo, lalu coba lagi'],
          ['“Palang belum terhubung, panggil petugas”', 'Menekan tombol bantuan'],
          ['“Memeriksa saldo…”', 'Menunggu sebentar'],
          ['Tidak ada apa-apa', 'Mundur, maju, menempelkan kartu lagi, membunyikan klakson']) +
        p('Mesin parkir di tabel itu sama-sama tidak membuka palang. Perbedaan pengalaman pengemudinya datang sepenuhnya dari informasi.') },
      { id: 'mahal', title: 'Di mana biaya sunyi muncul', body:
        p('Biaya pertama ditanggung pengguna: waktu, rasa bersalah, dan tindakan berulang yang tidak perlu. Banyak orang mengira dirinya yang salah pakai, lalu pergi tanpa melapor.',
          'Biaya kedua ditanggung timmu. Kegagalan yang punya pesan menghasilkan laporan yang bisa dicari di kode. Kegagalan yang diam menghasilkan laporan “tidak bisa”, dan kamu mulai dari nol. Lebih buruk lagi, sering kali tidak ada laporan sama sekali, hanya angka pendaftaran yang pelan-pelan turun.') +
        dots('Seberapa mudah kegagalan ditindaklanjuti', 'Gambaran untuk membandingkan, tanpa pengukuran.',
          ['Pesan jelas dan ada jalan keluar', 5, 'Pengguna bisa membereskannya sendiri.'],
          ['Pesan jelas tanpa jalan keluar', 3, 'Pengguna tahu masalahnya, lalu bertanya.'],
          ['“Terjadi kesalahan”', 2, 'Setidaknya ia tahu harus berhenti menunggu.'],
          ['Diam', 0, 'Semua pihak menebak.']) +
        p('Perhatikan baris ketiga. Pesan umum yang membosankan pun masih lebih berguna daripada kekosongan, karena ia mengakhiri penantian.') },
      { id: 'domain', title: 'Prinsip yang sama di dapur dan bengkel', body:
        p('Alarm oven, lampu indikator oli, dan bunyi mesin cuci yang macet dibuat dengan alasan ini. Perancangnya menerima bahwa alat bisa gagal, lalu memastikan kegagalan itu terdengar sebelum menjadi mahal. Lampu oli yang menyala memang merusak suasana perjalanan. Mesin yang rusak karena lampunya tidak menyala merusak jauh lebih banyak.',
          'Dalam pemrograman ada istilah yang searah, yaitu ' + b('fail fast') + ': begitu keadaan tidak beres, hentikan dan laporkan segera, sebelum data yang salah berjalan lebih jauh. Pesan untuk pengguna dan catatan untuk pengembang adalah dua corong dari kegagalan yang sama.') },
      { id: 'isi', title: 'Apa isi suara yang berguna', body:
        p('Bersuara tidak berarti menumpahkan isi mesin ke layar. Bagi pengemudi di depan palang parkir, tulisan ' + c('NullPointerException') + ' sama tidak bergunanya dengan layar kosong. Suara yang berguna menjawab tiga hal:') +
        ul(b('Apa yang terjadi') + ' dalam bahasa orang yang membacanya.',
          b('Bagaimana keadaan miliknya sekarang') + ', misalnya “saldomu belum berkurang”, asalkan kamu benar-benar tahu.',
          b('Apa yang bisa ia lakukan') + ', walaupun jawabannya hanya menunggu atau memanggil petugas.') +
        p('Rincian teknisnya tetap dicatat, di tempat yang dibaca tim. Kode singkat di pojok pesan bisa menghubungkan keduanya ketika pengguna menghubungi layanan bantuan.') },
      { id: 'retak', title: 'Kapan diam justru benar', body:
        p('Prinsip ini punya batas yang nyata. Kalau aplikasi gagal memuat gambar profil lalu berhasil pada percobaan kedua setengah detik kemudian, tidak ada keputusan yang perlu diambil siapa pun. Menampilkannya hanya menambah kebisingan. Sinkronisasi di latar belakang yang akan dicoba lagi sendiri juga cukup dicatat.',
          'Halaman masuk punya pertimbangan lain. Pesan “kata sandi salah untuk akun ini” membantu pemilik akun sekaligus memberi tahu orang iseng bahwa akunnya ada. Karena itu banyak layanan sengaja menulis pesan yang lebih umum. Itu tetap bersuara, hanya dibatasi demi keamanan.',
          'Peringatan yang terlalu sering muncul juga kehilangan daya. Orang belajar menutupnya tanpa membaca, dan kamu kembali ke titik awal. Ukurannya sederhana: ' + b('kalau pengguna harus memutuskan sesuatu, bersuaralah') + '. Kalau tidak, catat saja di belakang.') },
      { id: 'mulai', title: 'Mulai dari satu tempat', body:
        p('Buka satu alur penting di aplikasimu dan matikan internetnya di tengah jalan. Tulis apa yang tampil. Kalau jawabannya “tidak ada”, kamu sudah menemukan pekerjaan yang nilainya besar dan ukurannya sering kecil: satu kalimat jujur di tempat yang sebelumnya kosong.',
          'Ulangi beberapa hari kemudian pada alur yang lain. Semakin sering kamu melakukannya, semakin cepat kamu mengenali tempat kosong itu saat membaca kode, bahkan sebelum menjalankannya.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w02-04-tidak-ada-error-berarti-aman',
    title: 'Mitos: Tidak Ada Pesan Error, Berarti Semua Lancar',
    excerpt: 'Error hanya terlihat kalau ada yang menulis kode untuk menampilkannya. Kenali kegagalan yang lewat tanpa suara dan cara membuatnya ketahuan lebih awal.',
    tags: ['Penanganan error', 'Pemantauan'],
    lead: 'Guru piket menekan Simpan Absensi, layar kembali ke beranda, dan hari berjalan seperti biasa. Akhir bulan, rekap satu kelas kosong. Selama itu tidak ada satu pun peringatan.',
    sections: [
      { id: 'terasa', title: 'Kenapa kita mudah percaya', body:
        p('Kebanyakan alat yang kamu pakai sehari-hari sudah matang. Kalau printer kehabisan kertas, ia protes. Kalau baterai lemah, HP memberi tahu. Pengalaman itu mengajarkan bahwa masalah selalu datang dengan pemberitahuan, jadi ketiadaan pemberitahuan terasa seperti bukti bahwa semuanya baik.',
          'Yang terlupa, setiap peringatan itu adalah hasil kerja seseorang. Ada orang yang membayangkan kertas habis, lalu menulis cara mendeteksinya. Kegagalan yang tidak pernah dibayangkan siapa pun tidak punya layar sendiri. Ia lewat begitu saja.') },
      { id: 'cara', title: 'Bagaimana kode bisa menelan kegagalan', body:
        p('Sering kali penyebabnya hanya beberapa baris yang ditulis dengan niat baik. Lihat contoh ini:') +
        pre('try {\n  await simpanAbsensi(kelas, daftar)\n} catch (e) {\n  // nanti dirapikan\n}\nkembaliKeBeranda()') +
        p('Penulisnya ingin aplikasi tidak macet ketika penyimpanan gagal. Tujuan itu tercapai. Sayangnya guru juga dibawa kembali ke beranda dengan cara yang sama persis, baik absensinya tersimpan maupun tidak.',
          'Ada versi yang lebih halus. Sebagian alat pengirim permintaan, contohnya ' + c('fetch') + ' di peramban, tidak menganggap jawaban berstatus 500 sebagai kegagalan. Selama ada jawaban yang datang, janjinya dianggap terpenuhi. Kalau kamu tidak memeriksa ' + c('response.ok') + ', penolakan server akan berjalan di jalur sukses.') +
        ul('Blok penangkap error yang kosong, atau hanya mencetak ke konsol HP pengguna.',
          'Pekerjaan latar yang berhenti dan tidak pernah dijadwalkan lagi.',
          'Data kosong yang ditampilkan sama seperti data yang gagal dimuat.',
          'Isian yang dipotong diam-diam karena melebihi panjang kolom.') },
      { id: 'biaya', title: 'Yang harus dibayar kemudian', body:
        story('Umur sebuah kegagalan yang diam', 'Contoh rangkaian. Makin lama ketahuan, makin sedikit pilihan untuk memperbaikinya.',
          { at: 'Hari 1', title: 'Gagal menyimpan', text: 'Token masuk kedaluwarsa. Layar tetap kembali ke beranda.', mood: 'down' },
          { at: 'Hari 3', title: 'Masih terasa normal', text: 'Guru tidak punya alasan untuk memeriksa ulang.' },
          { at: 'Minggu 2', title: 'Kejanggalan pertama', text: 'Wali murid menerima kabar yang tidak cocok. Dianggap salah orang.' },
          { at: 'Akhir bulan', title: 'Rekap kosong', text: 'Catatan kertas sudah dibuang, ingatan sudah kabur.', tag: 'sulit dipulihkan', mood: 'down' }) +
        p('Andai hari pertama muncul tulisan “Belum tersimpan, silakan masuk lagi”, perbaikannya selesai dalam satu menit. Kegagalannya sama. Yang membuatnya mahal adalah jarak antara kejadian dan saat orang mengetahuinya.') },
      { id: 'ganti', title: 'Keyakinan yang lebih aman', body:
        p('Ganti “tidak ada error” dengan pertanyaan ini: ' + b('apa bukti bahwa ini berhasil?') + ' Pertanyaan itu memaksamu mencari tanda positif. Untuk absensi, buktinya bisa berupa jawaban server yang menyebutkan jumlah murid tersimpan, lalu ditampilkan kembali: “Tersimpan, 32 murid.”') +
        vs('Mengubah ketiadaan menjadi bukti', 'Yang dianggap cukup', 'Yang lebih kuat',
          ['Tidak ada pesan merah', 'Ada tulisan “32 murid tersimpan”'],
          ['Tidak ada yang mengeluh', 'Jumlah simpan hari ini wajar'],
          ['Log bersih', 'Log mencatat keberhasilan juga'],
          ['Tugas malam tidak menjerit', 'Tugas malam melapor selesai']) +
        p('Baris ketiga dan keempat berlaku untuk timmu. Log yang bersih bisa berarti sistem sehat, bisa juga berarti sistem berhenti menulis. Dengan mencatat keberhasilan, kamu bisa membedakan keduanya: kalau biasanya ada puluhan penyimpanan setiap pagi dan hari ini nol, ada yang perlu dilihat.') },
      { id: 'benar', title: 'Kapan mitos ini boleh dipegang', body:
        p('Ada keadaan ketika ketenangan memang bisa dipercaya. Syaratnya, jalur gagalnya sudah pernah kamu lihat bekerja. Kalau kamu pernah sengaja mematikan jaringan, memakai akun tanpa izin, dan mengisi data yang salah, lalu semuanya memunculkan pesan yang benar, layar yang tenang mulai punya arti.',
          'Untuk hal yang mudah diperiksa mata, kamu juga tidak butuh bukti tambahan. Mode gelap yang menyala sudah membuktikan dirinya sendiri. Simpan kewaspadaan untuk hasil yang ' + b('tidak langsung terlihat') + ' oleh orang yang menekan tombolnya.') },
      { id: 'cek', title: 'Pemeriksaan sebelum berkata “aman”', body:
        checks('Untuk satu fitur yang menyimpan data',
          'Aku sudah melihat pesan gagalnya muncul sungguhan, bukan hanya membaca kodenya.',
          'Tidak ada blok penangkap error yang kosong di jalur ini.',
          'Status jawaban server diperiksa sebelum layar berpindah.',
          'Pengguna melihat bukti berhasil yang spesifik.',
          'Tim bisa tahu kalau jumlah keberhasilan tiba-tiba turun.') +
        p('Kalau hanya sanggup mengerjakan satu, pilih yang pertama. Butuh beberapa menit, dan hasilnya sering mengejutkan.',
          'Absensi tadi pun bisa diselamatkan dengan cara yang sama. Seseorang cukup mencoba menyimpan dengan sesi yang sudah kedaluwarsa, sekali saja, lalu melihat layar kembali ke beranda dengan tenang. Ketenangan itu akan langsung terasa salah.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w02-05-minta-rekaman-layar',
    title: 'Minta Rekaman Layar, Jangan Cuma Tangkapan',
    excerpt: 'Tangkapan layar menyimpan satu saat, rekaman menyimpan urutan. Ini cara memintanya dengan sopan, membacanya detik demi detik, dan menjaga data pribadi.',
    tags: ['Debugging', 'Laporan bug'],
    lead: 'Gambar tombol yang tidak bisa ditekan terlihat persis seperti gambar tombol biasa. Kalau masalahnya ada pada waktu, kamu butuh bukti yang punya waktu.',
    sections: [
      { id: 'kenapa', title: 'Apa yang hilang dari satu gambar', body:
        p('Seorang calon penumpang melapor tombol Pilih Kursi tidak bekerja di aplikasi tiket kereta. Ia mengirim tangkapan layar. Kamu melihat denah gerbong, tombol, dan jam 14.20. Rapi, lengkap, dan nyaris tidak berguna.',
          'Laporan “tidak bisa ditekan” adalah cerita tentang urutan: apa yang disentuh, berapa lama jedanya, lalu apa yang tidak terjadi. Gambar tunggal membuang urutan itu. Rekaman sepuluh sampai dua puluh detik menyimpannya.') +
        table(['Jenis masalah', 'Bukti yang pas'],
          ['Teks terpotong, warna salah, angka keliru', 'Tangkapan layar'],
          ['Pesan error yang muncul dan menetap', 'Tangkapan layar'],
          ['Tombol diam, layar berkedip, halaman melompat', 'Rekaman layar'],
          ['Hanya terjadi setelah langkah tertentu', 'Rekaman dari langkah awal']) },
      { id: 'minta', title: 'Kalimat permintaan yang mudah diikuti', body:
        p('Pelapor sedang kesal dan mungkin belum pernah merekam layar. Buat permintaanmu pendek, beri alasan, dan sebutkan apa yang perlu ditutup lebih dulu.') +
        quote('“Terima kasih laporannya. Boleh minta rekaman layar pendek, sekitar 15 detik? Mulai dari halaman pilih kereta sampai tombolnya ditekan satu kali, lalu tunggu sekitar 10 detik. Sebelum merekam, tolong nyalakan mode jangan ganggu supaya pesan pribadi tidak ikut terekam, dan jangan buka halaman yang memuat nomor identitas atau kartu.”') +
        p('Setiap bagiannya punya tugas. “Dari halaman pilih kereta” memberi titik awal, jadi kamu melihat keadaan sebelum masalah muncul. “Satu kali” mencegah tindakan berulang. “Tunggu sekitar 10 detik” memberi kesempatan jawaban yang lambat untuk datang, sehingga kamu bisa membedakan lambat dari mati.',
          'Perekam layar bawaan tersedia di HP Android dan iPhone yang cukup baru, biasanya lewat panel pengaturan cepat. Sebagian HP juga bisa menampilkan titik sentuhan saat merekam. Kalau pilihan itu ada, minta dinyalakan, karena tanpa itu kamu tidak tahu tepatnya kapan jempol turun.') },
      { id: 'baca', title: 'Membaca rekaman detik demi detik', body:
        p('Tonton pertama kali tanpa berhenti untuk menangkap alurnya. Pada putaran kedua, tulis kejadiannya dengan waktu. Berikut contoh catatan dari laporan kursi tadi:') +
        story('Catatan dari rekaman 18 detik', 'Contoh. Tulis hanya yang terlihat, simpan dugaan untuk belakangan.',
          { at: 'Detik 0', title: 'Halaman denah terbuka', text: 'Data seluler, satu garis. Jam 14.32.' },
          { at: 'Detik 3', title: 'Kursi 7A disentuh', text: 'Kursi berubah warna, berarti sentuhan diterima.' },
          { at: 'Detik 5', title: 'Pilih Kursi ditekan', text: 'Tombol berkedip sebentar, lalu kembali seperti semula.', tag: 'titik penting' },
          { at: 'Detik 5–15', title: 'Tidak ada perubahan', text: 'Tidak ada penanda berjalan dan tidak ada pesan.', mood: 'down' },
          { at: 'Detik 16', title: 'Kursi 7A menjadi abu-abu', text: 'Denah baru diperbarui. Kursi dianggap terisi.' }) +
        p('Catatan itu sudah mencoret banyak kemungkinan. Sentuhan diterima, jadi tombolnya tidak tertutup lapisan lain. Kursi berubah menjadi abu-abu sebelas detik kemudian, jadi ada sesuatu yang terjadi di server. Dugaan terkuat: kursi berhasil dipesan, layar terlambat tahu, dan selama menunggu ia tidak berkata apa-apa.') },
      { id: 'cocokkan', title: 'Ubah dugaan menjadi satu pemeriksaan', body:
        ol('Tulis dugaanmu dalam satu kalimat yang bisa salah: “Kursi 7A dipesan oleh akun pelapor sekitar 14.32.”',
          'Cari buktinya di data atau catatan server pada rentang beberapa menit di sekitar jam itu.',
          'Kalau cocok, tiru dengan koneksi lambat di HP uji supaya kamu bisa melihatnya sendiri.',
          'Kalau tidak cocok, coret dugaannya dan kembali ke catatan waktu. Jangan memaksa rekaman mengikuti dugaanmu.') +
        p('Jam di HP pengguna bisa meleset dari jam server, dan zona waktunya bisa berbeda. Karena itu cari dalam rentang, jangan hanya satu menit yang persis.') },
      { id: 'privasi', title: 'Rekaman adalah data pribadi', body:
        p('Video layar bisa memuat nama, nomor telepon, saldo, atau notifikasi dari orang yang tidak tahu apa-apa. Simpan di tempat yang aksesnya terbatas, potong bagian yang tidak perlu, dan hapus setelah masalahnya selesai. Jangan meneruskannya ke grup besar dengan alasan supaya cepat.',
          'Ada juga layar yang memang tidak boleh direkam. Sebagian aplikasi keuangan memblokir perekaman sehingga hasilnya hitam. Untuk keadaan seperti itu, minta pelapor menuliskan urutannya, atau dampingi lewat telepon.') +
        checks('Sebelum membalas laporan “tidak bisa ditekan”',
          'Permintaan rekamanku menyebut titik mulai, jumlah tekanan, dan lama menunggu.',
          'Aku mengingatkan soal notifikasi dan data pribadi.',
          'Aku menulis catatan waktu sebelum menulis dugaan.',
          'Aku tahu di mana video ini disimpan dan kapan dihapus.') },
      { id: 'cukup', title: 'Kapan tidak perlu merepotkan orang', body:
        p('Kalau kamu sudah bisa memunculkan masalahnya sendiri, rekam layarmu saja. Kalau catatan server sudah menjelaskan semuanya, ucapkan terima kasih dan mulai memperbaiki. Meminta bukti tambahan yang tidak akan dipakai hanya membuat orang malas melapor lain kali.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w02-06-tombol-yang-membuat-ragu',
    title: 'Tombol Mana yang Membuatmu Bertanya, “Ini Kepencet?”',
    excerpt: 'Kamu juga pengguna, dan keraguanmu di aplikasi orang lain adalah bahan belajar. Telusuri lima pertanyaan, lalu bawa hasilnya ke tombol buatanmu.',
    tags: ['Pengalaman pengguna', 'Refleksi'],
    lead: 'Ingat terakhir kali jempolmu berhenti di udara karena kamu tidak yakin sentuhannya diterima. Detik ragu itu menyimpan lebih banyak pelajaran daripada satu artikel tentang tampilan.',
    sections: [
      { id: 'mulai', title: 'Pilih satu kejadian sungguhan', body:
        p('Sebelum menjawab apa pun, ambil satu kejadian yang bisa kamu ingat dengan rinci. Mungkin saat membeli token listrik malam-malam, saat mengunggah berkas lamaran, atau saat menekan Kirim pada formulir yang panjangnya tiga halaman.',
          'Pilih yang membuatmu merasa sesuatu. Kesal, cemas, atau malu karena menekan berkali-kali. Perasaan itu penanda bahwa ada informasi yang kamu butuhkan dan tidak kamu dapatkan.',
          'Kalau yang teringat hanya kejadian besar, coba ingat kegiatan pagi ini. Mengisi saldo, memesan sarapan, memindai absen kantor. Keraguan kecil lebih sering terjadi dan lebih mudah diceritakan dengan jujur.') },
      { id: 'tanya', title: 'Lima pertanyaan untuk kejadian itu', body:
        p('Jawab singkat, satu atau dua kalimat. Tulis di mana saja asal bisa kamu baca lagi.') +
        ol(b('Apa taruhannya bagimu saat itu?') + ' Uang, tenggat, atau hanya rasa penasaran?',
          b('Berapa lama kamu bertahan sebelum bertindak?') + ' Perkiraan saja sudah cukup.',
          b('Apa yang kamu lakukan?') + ' Menunggu, menekan lagi, atau menutup aplikasinya?',
          b('Bagaimana akhirnya kamu tahu hasilnya?') + ' Dari layar itu, atau dari tempat lain?',
          b('Satu kalimat apa yang seandainya tampil akan membuatmu tenang?')) },
      { id: 'baca', title: 'Apa yang dikatakan jawabanmu', body:
        p('Pertanyaan ketiga biasanya membuka paling banyak. Pilihanmu saat ragu memperlihatkan apa yang kamu percayai tentang aplikasi itu.') +
        table(['Yang kamu lakukan', 'Yang mungkin sedang kamu percayai', 'Yang kurang dari layarnya'],
          ['Menunggu lama', 'Aplikasinya bekerja, hanya lambat', 'Penanda bahwa proses berjalan'],
          ['Menekan lagi', 'Sentuhan pertama tidak diterima', 'Tanggapan seketika pada tombol'],
          ['Menutup aplikasi', 'Semuanya macet', 'Kepastian keadaan setelah kembali'],
          ['Membuka email atau mutasi', 'Layar tidak bisa dipercaya', 'Halaman riwayat yang mudah dicari'],
          ['Menghubungi orang', 'Kerugiannya terlalu besar untuk ditebak', 'Pesan yang menyebut nasib uang atau data']) +
        p('Pertanyaan keempat juga patut direnungkan. Kalau kamu tahu hasilnya dari pesan singkat bank atau kotak masuk email, aplikasinya sudah menyerahkan tugas terpenting kepada pihak lain.',
          'Lalu lihat taruhannya. Kamu mungkin sabar sepuluh detik saat memuat resep masakan, dan panik pada detik ketiga saat membayar tagihan. Artinya, lama tunggu yang bisa diterima bergantung pada apa yang sedang dipertaruhkan, dan tidak ada satu angka yang cocok untuk semua tombol.') },
      { id: 'balik', title: 'Sekarang balik arahnya', body:
        p('Pindahkan pertanyaan yang sama ke aplikasi yang kamu kerjakan. Kalau kamu belum punya, pakai proyek latihan atau aplikasi yang paling sering kamu gunakan.') +
        fig('Dari keraguanmu ke tombolmu', 'Kalimat dari pertanyaan kelima adalah bahan mentah untuk teks di layarmu.',
          row(node('Ragu sebagai pengguna', 'kejadian nyata'), arr(), node('Kalimat yang dibutuhkan', 'pertanyaan kelima', true), arr(), node('Tombol buatanmu', 'pasang dan uji'))) +
        ul('Tombol mana yang taruhannya paling besar bagi pengguna?',
          'Apa yang mereka lihat pada setengah detik pertama setelah menekannya?',
          'Kalau hasilnya baru datang pada detik kedelapan, apa yang tampil sampai saat itu?',
          'Ke mana mereka bisa pergi untuk memastikan hasilnya?') +
        p('Kalau kamu menjawab “tidak tahu” untuk salah satunya, itu temuan yang bagus. Kamu baru saja menemukan tempat yang belum pernah kamu lihat dari sisi pengguna.') },
      { id: 'jujur', title: 'Kalau kamu merasa tidak pernah ragu', body:
        p('Bisa jadi kamu memang beruntung. Bisa juga kamu sudah terlalu terbiasa. Orang yang sehari-hari membuat aplikasi mengembangkan toleransi: kita menunggu lebih lama, membuka panel jaringan, dan memaafkan lingkaran yang tidak berputar.',
          'Coba tonton orang lain. Minta seseorang di rumah membayar tagihan atau memesan sesuatu di aplikasi yang jarang ia pakai, dengan nominal yang memang akan ia bayar. Jangan membantu dan jangan menjelaskan. Perhatikan kapan tangannya berhenti dan kapan ia menoleh kepadamu. Tolehan itu berarti layarnya gagal menjawab.') },
      { id: 'langkah', title: 'Satu langkah untuk hari ini', body:
        p('Jangan mengubah semua tombol. Ambil satu, yang taruhannya paling besar, lalu kerjakan daftar ini.') +
        checks('Satu tombol, satu jam',
          'Tulis kalimat yang akan menenangkanmu kalau kamu penggunanya.',
          'Pasang kalimat itu selama proses berjalan.',
          'Perlambat koneksi dan tekan tombolnya sendiri.',
          'Tanya satu orang: “Menurutmu ini sudah terkirim atau belum?”') +
        p('Kalau orang itu menjawab dengan benar tanpa penjelasan darimu, tombolmu sudah bisa berbicara sendiri. Kalau ia ragu, kamu mendapat satu keraguan baru untuk dipelajari, kali ini di aplikasi yang bisa langsung kamu perbaiki.') },
    ],
  },
];
