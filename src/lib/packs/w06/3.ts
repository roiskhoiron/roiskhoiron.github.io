import { p, ul, ol, b, quote, table, vs, checks, story, chat, dots, receipt, range, anatomy, iceberg, fig, row, node, arr } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w06-13-tugas-satu-jam-selesai-sore',
    title: 'Tugas Satu Jam yang Selesai Menjelang Pukul Lima',
    excerpt: 'Kodenya memang satu jam, persis seperti perkiraan. Sisanya izin, jawaban, dan rapat. Telusuri satu hari untuk melihat kerja di sekitar kode.',
    tags: ['Estimasi', 'Kerja tim'],
    lead: 'Pagi hari kamu berkata “paling sejam”, dan kamu benar. Tetap saja pekerjaannya baru selesai ketika kantor mulai sepi.',
    sections: [
      { id: 'hari', title: 'Satu tugas, satu hari', body:
        p('Hari ini tugasmu cuma satu: membetulkan tarif parkir motor di aplikasi pengelola gedung. Kamu tahu letak kodenya. Satu jam, paling lama.',
          'Untuk menguji perubahannya, kamu butuh tabel tarif yang berlaku. Tabel itu ada di sistem milik bagian keuangan, dan kamu belum punya izin masuk.') +
        story('Perjalanan perbaikan satu jam', 'Jamnya contoh. Perhatikan betapa sedikit bagian yang bisa kamu percepat dengan mengetik.',
          { at: '09.00', title: 'Izin diajukan', text: 'Harus disetujui kepala keuangan, yang sedang rapat.', mood: 'down' },
          { at: '09.30', title: 'Memeriksa kode rekan', text: 'Empat puluh menit. Kamu menemukan parkir menginap yang terhitung gratis.' },
          { at: '11.00', title: 'Rapat', text: 'Sebagian besar membahas jadwal rapat berikutnya.' },
          { at: '14.00', title: 'Izin keluar', text: 'Tabelnya punya dua kolom tarif, tanpa keterangan mana yang dipakai.', mood: 'down' },
          { at: '15.45', title: 'Jawaban datang', text: '“Kolom kedua.” Dua kata.' },
          { at: '16.50', title: 'Tarif sudah benar', text: 'Satu jam menulis dan menguji, sesuai perkiraan.', mood: 'up' }) },
      { id: 'bukan', title: 'Bagian yang tidak punya nama', body:
        p('Kalau ditanya kenapa lama, kamu mungkin menjawab “banyak gangguan”. Kata itu tidak tepat. Gangguan adalah sesuatu yang kalau dihilangkan, pekerjaanmu tetap bisa jadi, bahkan lebih cepat.',
          'Coba hilangkan izinnya: kamu tidak punya data untuk menguji. Hilangkan jawaban tentang kolom kedua: kamu menebak, dan ada peluang besar tarif ribuan pengendara salah. Semua itu ' + b('bagian dari pekerjaan') + '. Ia tidak disebut karena papan tugas hanya punya satu kartu bertuliskan “Perbaiki tarif motor”.',
          'Sebutan yang keliru membawa sikap yang keliru. Gangguan ingin kamu singkirkan. Syarat ingin kamu siapkan.') },
      { id: 'jenis', title: 'Empat hal yang mengelilingi kode', body:
        table(['Jenis', 'Contoh hari ini', 'Sifatnya'],
          ['Akses', 'Izin masuk sistem keuangan', 'Bergantung pada satu orang tertentu'],
          ['Kejelasan', 'Kolom tarif mana yang dipakai', 'Baru muncul setelah datanya dibuka'],
          ['Kerja untuk hasil orang lain', 'Menemukan parkir menginap gratis', 'Tercatat atas nama rekanmu'],
          ['Koordinasi', 'Rapat', 'Bisa berguna, bisa kosong']) +
        p('Dua baris pertama menentukan kapan tugasmu selesai. Baris ketiga menentukan mutu hasil tim. Baris keempat perlu diperiksa satu per satu, karena sebagian memang boleh hilang.',
          'Memisahkan keempatnya menolongmu bertindak. “Hariku habis” tidak punya jalan keluar. “Izinku tertahan lima jam” punya, karena kamu tahu harus bicara dengan siapa.') },
      { id: 'perkiraan', title: 'Dua angka untuk satu tugas', body:
        p('Saat atasan bertanya “berapa lama?”, ada dua pertanyaan yang tersembunyi di sana. Berapa jam tenagamu terpakai, dan kapan hasilnya bisa dipakai. Pada hari yang mulus keduanya berdekatan. Pada hari yang penuh ketergantungan, jaraknya melebar.') +
        range('Satu tugas, dua ukuran', 'Contoh untuk tarif parkir. Angka atas menjawab tenaga, angka bawah menjawab kalender.', 'jam', 16,
          { name: 'Tenaga menulis dan menguji', from: 1, to: 2 },
          { name: 'Sampai bisa dipakai', from: 2, to: 16, note: 'bergantung pada izin' }) +
        p('Kalau kamu hanya menyebut angka atas, orang akan mendengarnya sebagai angka bawah. Lebih aman mengatakan keduanya: “Kerjanya sekitar satu jam, tetapi aku butuh izin keuangan dulu. Kalau izinnya keluar pagi, siang selesai. Kalau sore, besok.”',
          'Kalimat itu juga memberi atasanmu peran. Ia mungkin bisa mengirim satu pesan ke kepala keuangan yang mempercepat semuanya.') },
      { id: 'papan', title: 'Memberi tempat bagi yang tidak tercatat', body:
        p('Kamu tidak perlu mengubah cara kerja seluruh kantor untuk memulai. Cukup tambahkan satu baris pada kartu tugasmu: ' + b('menunggu apa, dari siapa, sejak kapan.') + ' Pada kartu tarif parkir, isinya “izin tabel tarif, kepala keuangan, sejak 09.00”.',
          'Baris itu bekerja selagi kamu mengerjakan hal lain. Siapa pun yang membuka papan bisa melihat bahwa kartunya tertahan, dan mungkin tahu jalan yang lebih cepat. Untuk pemeriksaan kode, tuliskan juga temuannya di kartu rekanmu, sehingga kesalahan yang dicegah tidak menguap.') },
      { id: 'batas', title: 'Jangan memaafkan semuanya', body:
        p('Mengakui kerja di sekitar kode tidak berarti menerimanya sebagai takdir. Rapat yang membahas jadwal rapat boleh kamu pertanyakan. Permintaan izin yang baru dikirim pukul sembilan pagi untuk pekerjaan pukul sembilan pagi adalah hal yang bisa kamu perbaiki sendiri.',
          'Ada pula tugas yang benar-benar berdiri sendiri. Mengganti teks tombol tidak butuh pembagian semacam ini, dan menyebut dua angka untuknya malah terdengar berlebihan.',
          'Untuk tugas berikutnya yang kamu kira satu jam, ajukan satu pertanyaan sebelum menyebut angka: siapa yang harus melakukan sesuatu sebelum aku bisa selesai? Kalau jawabannya “tidak ada”, perkiraanmu aman. Kalau ada satu nama saja, kabari orang itu lebih dulu, baru sebutkan waktunya.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w06-14-izin-belum-keluar',
    title: 'Siap Mengetik, Ternyata Izinnya Belum Ada',
    excerpt: 'Editor terbuka, semangat ada, lalu layar menolakmu masuk. Yang kamu lakukan pada sepuluh menit pertama menentukan sisa hari itu akan ke mana.',
    tags: ['Kerja tim', 'Komunikasi'],
    lead: '“Kamu tidak memiliki akses ke halaman ini.” Pukul sembilan lewat lima, dan tugas yang kamu janjikan siang ini baru saja berpindah ke tangan orang lain.',
    sections: [
      { id: 'layar', title: 'Tertahan di depan pintu', body:
        p('Kamu akan memperbaiki jumlah denda keterlambatan di aplikasi pajak kendaraan daerah. Kodenya sudah kamu pahami. Yang kurang hanya data denda terbaru, dan data itu ada di sistem yang menolak akunmu.',
          'Kamu mengajukan izin. Balasan otomatisnya sopan: menunggu persetujuan kepala bagian. Kamu melihat kalendernya, dan ia rapat sampai siang.',
          'Pada titik ini kebanyakan orang memilih salah satu dari dua hal: menyegarkan halaman setiap beberapa menit, atau membuka pekerjaan lain dan melupakan izinnya sampai sore. Keduanya memakan hari yang sama.') },
      { id: 'terjadi', title: 'Yang baru saja berubah', body:
        p('Selama kamu mengetik, kecepatan tugas ini ada di tanganmu. Sejak layar itu menolakmu, kecepatannya ditentukan oleh orang yang belum tahu bahwa kamu menunggu. Di sisinya, permintaanmu hanyalah satu baris di antara puluhan, tanpa keterangan mana yang mendesak.') +
        chat('Permintaan yang tenggelam', 'Tidak ada yang salah dari sopan santunnya. Yang kurang adalah alasan dan waktunya.',
          { who: 'Kamu', text: 'Pak, mohon izin akses data denda ya. Terima kasih.', me: true },
          { who: 'Kepala bagian', text: 'Siap, nanti saya lihat.' },
          { who: 'Kamu', text: '(tiga jam kemudian) Pak, izin mengingatkan yang tadi.', me: true },
          { who: 'Kepala bagian', text: 'Oh, itu untuk hari ini?' }) +
        p('Pertanyaan di baris terakhir menunjukkan seluruh masalahnya. Ia bersedia membantu, tetapi tidak pernah diberi tahu kapan.') },
      { id: 'tanda', title: 'Tanda yang bisa dilihat kemarin', body:
        ul('Penjelasan tugasnya menyebut sistem yang belum pernah kamu buka.',
          'Ada kata “data terbaru” tanpa keterangan tempatnya.',
          'Kamu berpikir, “nanti tinggal minta akses”, dan kata “tinggal” itu menutupi satu orang lengkap dengan jadwalnya.',
          'Rekan yang dulu mengerjakan bagian ini punya akses yang tidak pernah kamu tanyakan.') +
        p('Kalau tanda itu baru kamu sadari sekarang, tidak apa-apa. Simpan untuk tugas berikutnya, lalu kembali ke pagi ini.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        ol(b('Coba buka semua pintu sekaligus.') + ' Sebelum menunggu satu izin, periksa apakah ada sistem lain yang juga akan menolakmu. Menunggu dua hal bersamaan jauh lebih murah daripada bergantian.',
          b('Perbaiki permintaanmu.') + ' Sebut kebutuhanmu, kapan diperlukan, dan akibatnya kalau terlambat.',
          b('Tanya jalan sah lainnya.') + ' Mungkin ada wakil yang boleh menyetujui, atau seseorang bisa mengirim contoh data yang sudah disamarkan.',
          b('Kabari orang yang menunggu hasilmu.') + ' Sekarang, selagi masih pagi.',
          b('Pilih pekerjaan pengisi.') + ' Ambil yang mudah ditinggalkan, supaya kamu bisa kembali begitu izinnya keluar.') +
        anatomy('Permintaan yang bisa diurutkan penerimanya', 'Empat potong, dan masih muat dalam satu pesan pendek.',
          ['Saya butuh akses baca data denda', 'Apa tepatnya, dan sebatas membaca.'],
          ['untuk menguji perhitungan yang salah pada pelat luar kota.', 'Alasan, supaya ia tahu ini wajar.'],
          ['Dibutuhkan sebelum pukul satu hari ini,', 'Waktu yang bisa ia bandingkan dengan urusan lain.'],
          ['kalau lewat dari itu perbaikannya mundur ke besok.', 'Akibat, tanpa nada memaksa.']) },
      { id: 'jangan', title: 'Pintu belakang yang jangan dipakai', body:
        p('Rekan sebelahmu punya akun dengan akses penuh dan menawarkannya. Rasanya praktis. Jangan. Meminjam akun membuat catatan sistem menunjuk orang yang salah, dan pada data warga urusannya bisa menjadi pelanggaran serius bagi kalian berdua.',
          'Menebak isi data juga berisiko. Kamu boleh menyiapkan kode dengan angka contoh buatan sendiri, asal kamu menandainya sebagai contoh dan tidak menyatakan tugasnya selesai sebelum diuji dengan data yang benar.') },
      { id: 'buka', title: 'Saat pintunya akhirnya terbuka', body:
        p('Begitu izin keluar, luangkan lima menit untuk melihat datanya sebelum kembali mengetik. Di sinilah kejutan kedua biasanya bersembunyi: dua kolom denda dengan nama mirip, atau tanggal yang formatnya berbeda. Kalau ada yang bisa dibaca dua macam, tanyakan saat itu juga, selagi pemiliknya masih di depan layar.',
          'Lalu catat di dokumen tugas: sistem apa, izin apa, disetujui siapa, berapa lama. Tiga baris itu menghemat satu pagi bagi orang berikutnya. Kalau izin semacam ini dibutuhkan oleh setiap anggota baru, usulkan agar diurus sejak hari pertama mereka masuk.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w06-15-menunggu-memakan-hari',
    title: 'Lama Mengerjakan dan Lama Menunggu Itu Berbeda',
    excerpt: 'Satu jam kerja ditambah lima jam menunggu tetap satu hari di kalender. Pahami bedanya, dan kenapa mengetik lebih cepat sering tidak menolong.',
    tags: ['Estimasi', 'Produktivitas'],
    lead: 'Penjahit butuh dua puluh menit untuk memendekkan celanamu. Kamu tetap disuruh kembali hari Kamis, dan tidak ada yang berbohong.',
    sections: [
      { id: 'jahit', title: 'Dua puluh menit sampai hari Kamis', body:
        p('Kamu membawa celana ke penjahit pada hari Senin. Memotong dan menjahit ujungnya memang sebentar. Celanamu baru jadi Kamis karena ia mengantre di belakang belasan pakaian lain, dan benang dengan warna yang cocok baru datang Rabu.',
          'Kalau penjahitnya berlatih sampai bisa menyelesaikannya dalam sepuluh menit, celanamu tetap jadi Kamis. Yang dipercepat adalah bagian yang sejak awal tidak menentukan.',
          'Pekerjaan perangkat lunak penuh dengan celana semacam ini. Sebagian besar umur sebuah tugas sering ia habiskan dengan diam di suatu tempat.') },
      { id: 'dua', title: 'Dua jam yang berjalan sendiri-sendiri', body:
        p('Setiap tugas punya dua jam. ' + b('Jam kerja') + ' berputar hanya saat seseorang mengerjakannya. ' + b('Jam kalender') + ' berputar terus sejak tugas dimulai sampai hasilnya bisa dipakai, termasuk saat tidak ada yang menyentuhnya.') +
        fig('Umur sebuah tugas kecil', 'Contoh. Kotak yang ditandai adalah satu-satunya bagian yang berubah kalau kamu mengetik lebih cepat.',
          row(node('Menunggu izin', '3 jam'), arr(), node('Menunggu jawaban', '2 jam'), arr(), node('Menulis kode', '1 jam', true), arr(), node('Menunggu diperiksa', '2 jam'))) +
        p('Jam kerjanya satu, jam kalendernya delapan. Saat memperkirakan, kita cenderung hanya membayangkan kotak yang ditandai. Itu wajar, sebab di kotak itulah kita hadir. Selama menunggu, kita sedang berada di pekerjaan lain, jadi tidak ada ingatan yang menempel pada tugas ini.') },
      { id: 'akibat', title: 'Akibatnya bagi cara mempercepat', body:
        p('Pada contoh tadi, menjadi dua kali lebih cepat dalam menulis kode menghemat setengah jam dari delapan jam. Mengirim permintaan izin kemarin sore bisa menghapus tiga jam sekaligus, tanpa kamu menjadi lebih pintar sedikit pun.') +
        dots('Usaha yang sama, hasil yang berbeda', 'Perbandingan untuk tugas contoh di atas, pada titik yang ia hemat di kalender.',
          ['Mengirim permintaan lebih awal', 5, 'Menghapus tunggu yang paling panjang.'],
          ['Menyepakati jam pemeriksaan', 4, 'Hasilmu tidak mengendap di antrean.'],
          ['Bertanya sekaligus, tidak satu per satu', 3, 'Satu putaran jawaban untuk beberapa hal.'],
          ['Mengetik lebih cepat', 1, 'Hanya memendekkan kotak yang sudah pendek.']) +
        p('Karena itu orang yang terlihat paling santai di tim kadang paling cepat selesai. Ia menyalakan jam tunggu orang lain sebelum menyalakan jam kerjanya sendiri.') },
      { id: 'istimewa', title: 'Sifat istimewa dari waktu tunggu', body:
        p('Menunggu punya satu sifat yang tidak dimiliki kerja: ia bisa berjalan tanpa kamu. Tiga izin bisa ditunggu bersamaan, dan kamu tetap bisa menulis kode untuk hal lain. Tiga fitur tidak bisa kamu tulis bersamaan.',
          'Dari sini lahir aturan urutan yang sederhana: ' + b('mulailah dari hal yang akan membuatmu menunggu.') + ' Nyalakan mesin cuci dulu, baru menyapu lantai. Kalau dibalik, lantai bersih lalu kamu duduk menonton cucian berputar.',
          'Tetapi ada jebakannya. Karena menunggu terasa gratis, kamu tergoda membuka lima tugas sekaligus. Setiap tugas yang terbuka meminta sedikit ingatan, dan begitu lima jawaban datang bersamaan, kamulah yang menjadi antrean.') },
      { id: 'lain', title: 'Contoh dari meja rumah sakit', body:
        p('Pasien datang untuk pemeriksaan darah. Pengambilannya beberapa menit, analisisnya dikerjakan mesin, dan konsultasinya singkat. Kunjungan itu bisa tetap memakan setengah hari kalau semua orang datang pukul delapan lalu saling menunggu.',
          'Klinik yang memahami kedua jam ini mengambil darah sehari sebelum jadwal konsultasi. Dokternya tidak bekerja lebih cepat. Bagian yang bisa berjalan sendiri dipindahkan ke waktu ketika tidak ada yang duduk menunggunya.') +
        vs('Menanyakan jam yang tepat', 'Pertanyaan umum', 'Pertanyaan yang membantu',
          ['Berapa lama kerjanya?', 'Kapan bisa dipakai, dan apa yang menahannya?'],
          ['Bisa lebih cepat?', 'Tunggu mana yang bisa dimulai sekarang?'],
          ['Kenapa belum selesai?', 'Kartu ini sedang diam di meja siapa?']) },
      { id: 'batas', title: 'Kapan jam kerja memang penentunya', body:
        p('Ada tugas yang hampir seluruhnya berupa kerja: menulis ulang modul besar yang sepenuhnya ada di tanganmu, atau menyiapkan materi pelatihan sendirian. Di sana, keahlian dan ketenangan memang menentukan tanggal selesai, dan mengurus antrean tidak menolong banyak.',
          'Ada juga tunggu yang sebaiknya tidak dipersingkat. Persetujuan untuk membuka data pasien atau mengubah aturan uang dibuat lambat dengan sengaja, agar ada orang kedua yang berpikir. Untuk tunggu semacam itu, mulailah lebih awal dan jangan mencari cara melompatinya.',
          'Jadi sebelum berusaha lebih cepat, gambar dulu umur tugasmu dalam beberapa kotak. Cari kotak yang terpanjang. Kalau namanya “menunggu”, keyboardmu tidak bersalah.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w06-16-mitos-periksa-kode-sambilan',
    title: 'Mitos: Memeriksa Kode Orang Itu Kerja Sambilan',
    excerpt: 'Kalau pemeriksaan kode selalu diselipkan, hasilnya juga berupa selipan: dibaca cepat lalu disetujui. Begini cara memberinya tempat yang layak.',
    tags: ['Code review', 'Kerja tim'],
    lead: '“Tolong di-review ya, sebentar kok.” Kamu menggulir sampai bawah, menekan setuju, dan kembali ke tugasmu. Apa yang barusan kamu periksa?',
    sections: [
      { id: 'cepat', title: 'Setuju dalam tiga menit', body:
        p('Rekanmu mengubah perhitungan tagihan listrik di aplikasi pembayaran. Perubahannya sekitar 150 baris. Kamu sedang mengejar tugas sendiri, jadi kamu melihat penamaannya rapi, tidak ada yang mencolok, lalu menyetujuinya.',
          'Yang tidak kamu lihat: diskon untuk golongan rumah kecil dihitung setelah pajak, padahal aturannya sebelum pajak. Selisihnya beberapa ratus rupiah per rumah. Karena kecil, ia akan lolos berbulan-bulan sebelum ada yang mencocokkannya.',
          'Kode itu sudah berstatus “diperiksa”. Status itulah yang membuat semua orang berhenti mencari.') },
      { id: 'rasa', title: 'Kenapa terasa seperti sambilan', body:
        p('Mitos ini punya beberapa penopang, dan semuanya masuk akal kalau dilihat satu per satu:') +
        ul('Tugasnya ' + b('tidak pernah muncul') + ' di daftar pekerjaanmu. Yang ada di papan hanya nama pembuat fiturnya.',
          'Hasil terbaiknya adalah ' + b('sesuatu yang tidak terjadi') + '. Tidak ada orang yang mengirim ucapan terima kasih untuk tagihan yang benar.',
          'Membaca ' + b('terlihat lebih ringan') + ' daripada menulis. Padahal kamu harus membangun ulang jalan pikiran orang lain dari hasil akhirnya.',
          'Permintaannya datang sebagai ' + b('pesan') + ', dan pesan biasa dijawab di sela-sela.') +
        p('Dengan empat hal itu, siapa pun akan memperlakukannya sebagai selingan. Yang perlu diperbaiki adalah penempatannya, dan menegur orang agar “lebih teliti” tidak mengubah satu pun dari keempatnya.') },
      { id: 'biaya', title: 'Harga persetujuan yang tergesa', body:
        receipt('Menghemat dua puluh lima menit', 'Contoh untuk kesalahan urutan diskon dan pajak.', 'berhari-hari, dibayar banyak orang',
          ['Mencari kenapa totalnya selisih', '1 hari'],
          ['Menghitung ulang tagihan lama', '2 hari'],
          ['Menjawab pelanggan yang bertanya', 'beberapa minggu'],
          ['Kepercayaan pada kata “sudah diperiksa”', 'sulit dihitung']) +
        p('Ada biaya lain yang lebih sunyi. Pembuat kode yang selalu mendapat “oke, aman” kehilangan kesempatan belajar aturan yang belum ia ketahui. Kamu pun kehilangan kesempatan memahami bagian aplikasi yang suatu hari harus kamu perbaiki sendiri, mungkin pada malam hari.') },
      { id: 'pengganti', title: 'Perlakukan sebagai tugas', body:
        p('Kalau tim menganggap pemeriksaan penting, tandanya harus terlihat pada rencana. Cukup tiga hal:') +
        table(['Yang ditetapkan', 'Contoh'],
          ['Nama', 'Satu orang yang bertanggung jawab, jangan “siapa saja yang sempat”'],
          ['Waktu', 'Pukul 13.00 sampai 13.45, sebelum kembali ke tugas sendiri'],
          ['Yang dicari', 'Urutan diskon dan pajak, serta tagihan dengan pemakaian nol']) +
        p('Baris ketiga paling sering dilupakan. Pembuat kode paling tahu bagian mana yang membuatnya ragu, jadi mintalah ia menuliskannya: “Tolong lihat terutama urutan hitungnya. Tampilan sudah kuperiksa sendiri.” Kamu lalu membaca dengan pertanyaan, dan pertanyaan membuat mata berhenti di tempat yang tepat.',
          'Sebagai pemeriksa, mulailah dari aturan dan kasus tepi, baru ke gaya penulisan. Coba jalankan satu contoh dengan angka di kepalamu. Urusan spasi dan format sebaiknya diserahkan ke alat otomatis.') },
      { id: 'kecil', title: 'Bantu dari sisi pembuatnya', body:
        p('Pemeriksaan yang layak juga bergantung pada ukuran. Perubahan 150 baris dengan satu tujuan bisa dibaca sungguh-sungguh. Perubahan 1.500 baris yang mencampur perbaikan tagihan, ganti nama berkas, dan tampilan baru akan memancing persetujuan asal, seberapa pun baiknya niat pemeriksa.',
          'Kalau kamu yang meminta, pecah dulu. Pisahkan pemindahan berkas dari perubahan perilaku. Sertakan satu contoh angka sebelum dan sesudah. Setengah jam persiapanmu menghemat lebih dari itu di sisi pembaca, dan komentar yang kamu terima akan membahas isinya.') },
      { id: 'benar', title: 'Kapan sekilas memang cukup', body:
        p('Sebagian pemeriksaan boleh ringan. Perbaikan salah ketik, pembaruan teks bantuan, atau perubahan yang hasilnya langsung terlihat dan mudah dibatalkan tidak perlu jadwal khusus. Memaksakan ritual yang sama untuk semuanya justru melatih orang untuk menekan setuju tanpa membaca.',
          'Bedakan dari akibatnya. Kalau perubahan menyentuh uang, izin, data pribadi, atau sesuatu yang sulit dikembalikan, beri nama dan waktu. Kalau tidak, silakan diselipkan.',
          'Dan kalau kamu benar-benar hanya sempat sekilas, katakan: “Aku baru melihat strukturnya, hitungannya belum.” Kalimat itu jauh lebih berharga daripada centang hijau yang membuat semua orang mengira sudah aman.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w06-17-kirim-permintaan-lebih-awal',
    title: 'Kirim Permintaanmu Sehari Sebelum Dibutuhkan',
    excerpt: 'Lima belas menit di sore hari untuk mencari data, izin, dan penjelasan yang akan kamu tunggu besok. Lengkap dengan contoh dan pesan siap pakai.',
    tags: ['Kebiasaan kerja', 'Komunikasi'],
    lead: 'Permintaan yang kamu kirim sore ini bisa dikerjakan orang lain sebelum kamu datang besok. Permintaan yang kamu kirim besok akan kamu tunggui.',
    sections: [
      { id: 'waktu', title: 'Kapan melakukannya', body:
        p('Ambil lima belas menit sebelum pulang, setelah pekerjaan hari ini berhenti di titik yang rapi. Buka satu tugas yang akan kamu mulai besok. Satu saja, sebab memeriksa seluruh antrean tugas akan berubah menjadi rapat dengan diri sendiri.',
          'Kamu belum perlu mengerjakan apa pun. Kamu hanya berjalan mengelilingi tugas itu dan mencari tempat kamu akan tersandung.') },
      { id: 'tiga', title: 'Tiga pertanyaan', body:
        ol(b('Data apa yang kubutuhkan, dan siapa pemiliknya?') + ' Termasuk contoh isi yang wajar untuk menguji.',
          b('Izin apa yang belum kupunya?') + ' Jangan menebak. Klik sistemnya sekarang dan lihat apakah kamu bisa masuk.',
          b('Bagian mana dari penjelasannya yang bisa diartikan dua macam?') + ' Cari kata seperti “terbaru”, “aktif”, “total”, dan “semua”.') +
        p('Pertanyaan kedua sengaja menuntut tindakan. Banyak orang yakin punya akses karena pernah diberi, lalu baru tahu akunnya sudah kedaluwarsa ketika tugas dimulai.') },
      { id: 'contoh', title: 'Contoh penuh: daftar penerima beasiswa', body:
        p('Besok kamu akan mengerjakan tiket di sistem kampus: “Tampilkan daftar mahasiswa aktif yang memenuhi syarat beasiswa.” Kelihatannya tinggal satu halaman. Kamu menjalankan ketiga pertanyaan tadi.') +
        table(['Pertanyaan', 'Temuan', 'Dikirim ke'],
          ['Data', 'Nilai semester ini ada di sistem akademik', 'Bagian akademik'],
          ['Izin', 'Akunku ditolak saat membuka data penghasilan orang tua', 'Kepala kemahasiswaan'],
          ['Dua arti', '“Aktif” bisa berarti terdaftar, bisa berarti sudah membayar', 'Pemilik tiket']) +
        p('Tiga temuan dalam sepuluh menit. Kalau baru muncul besok, masing-masing akan datang bergiliran: kamu menunggu nilai, lalu menemukan kata “aktif”, lalu menunggu lagi.',
          'Soal izin, kamu juga menyadari sesuatu. Untuk menampilkan daftar, kamu mungkin tidak perlu melihat penghasilan setiap keluarga. Cukup tanda memenuhi syarat atau tidak. Permintaannya mengecil, datanya lebih aman, dan persetujuannya lebih mudah diberikan.') },
      { id: 'pesan', title: 'Menulis pesannya', body:
        p('Kirim ketiganya malam ini juga, terpisah untuk tiap orang. Setiap pesan memuat kebutuhan, waktu, dan alasan dalam satu kalimat.') +
        quote('“Selamat sore. Besok saya mulai mengerjakan [tugas]. Saya butuh [data/izin/jawaban] sebelum [hari dan jam], supaya [akibatnya]. Kalau orang yang tepat bukan Anda, mohon diarahkan ke siapa. Terima kasih.”') +
        p('Untuk pertanyaan yang punya dua arti, jangan mengirim “maksudnya aktif itu apa?” yang memaksa penerima mengarang jawaban panjang. Beri pilihan:') +
        chat('Pertanyaan yang bisa dijawab dalam lima detik', 'Pilihan bernomor cocok dijawab dari ponsel, di antara dua rapat.',
          { who: 'Kamu', text: '“Mahasiswa aktif” di tiket ini yang mana? 1) terdaftar semester ini, atau 2) terdaftar dan sudah membayar. Kalau tidak ada kabar sampai besok jam 10, kukerjakan dulu dengan nomor 2 dan mudah kuganti.', me: true },
          { who: 'Pemilik tiket', text: 'Nomor 2. Yang cuti jangan ikut ya.' }) +
        p('Lihat tambahan gratis di akhir jawabannya. Pertanyaan yang mudah dijawab sering memancing informasi yang tidak kamu tahu harus ditanyakan. Perhatikan juga rencana cadangannya: ia hanya pantas untuk pilihan yang mudah diganti. Untuk uang dan data pribadi, tunggu jawaban yang jelas.') },
      { id: 'pagi', title: 'Pagi harinya', body:
        p('Buka balasan sebelum membuka editor. Kalau semuanya sudah terjawab, kamu mulai dengan jalan yang bersih. Kalau satu belum, kerjakan bagian yang tidak bergantung padanya dan ingatkan sekali pada jam yang kamu sebut kemarin.',
          'Kalau dua atau tiga belum terjawab, pertimbangkan menukar urutan tugas hari ini. Menukar pukul sembilan pagi jauh lebih murah daripada menyadarinya pukul dua siang.') +
        checks('Sebelum pulang, untuk satu tugas besok',
          'Aku sudah mencoba membuka setiap sistem yang disebut',
          'Pemilik datanya kutahu namanya, tidak hanya bagiannya',
          'Kata yang bisa diartikan dua macam sudah kutanyakan dengan pilihan',
          'Setiap permintaan menyebut waktu dan alasannya',
          'Aku meminta data sesedikit yang kuperlukan',
          'Ada tugas pengganti kalau jawabannya belum datang') },
      { id: 'batas', title: 'Kalau orangnya sering tidak menjawab', body:
        p('Satu hari cukup untuk rekan yang dekat. Untuk bagian lain, vendor, atau urusan yang memerlukan tanda tangan, mungkin butuh tiga hari atau seminggu. Catat berapa lama biasanya mereka menjawab, lalu mundurkan waktu kirimmu sebanyak itu.',
          'Hindari juga kebalikannya, yaitu mengirim permintaan untuk semua kemungkinan. Orang akan berhenti menganggap tenggatmu serius kalau separuhnya ternyata tidak terpakai. Dan untuk tugas kecil yang seluruhnya ada di tanganmu, lewati saja ritual ini dan pulanglah.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w06-18-apa-yang-paling-lama-ditunggu',
    title: 'Apa yang Paling Lama Kamu Tunggu Bulan Ini?',
    excerpt: 'Satu izin atau satu jawaban pendek bisa menahan pekerjaan berhari-hari. Telusuri tungguan terpanjangmu dan temukan bagian yang bisa kamu ubah.',
    tags: ['Refleksi', 'Kerja tim'],
    lead: 'Kadang yang menahan pekerjaanmu selama tiga hari hanyalah dua kata dari seseorang yang bahkan tidak tahu kamu sedang menunggunya.',
    sections: [
      { id: 'ingat', title: 'Cari yang paling menyebalkan', body:
        p('Ingat satu pekerjaan kecil yang mundur berhari-hari karena menunggu sesuatu. Kamu mungkin langsung tahu yang mana, sebab rasa kesalnya masih ada.',
          'Kalau butuh pancingan, bayangkan kamu merawat aplikasi pemesanan kamar sebuah hotel. Harga akhir pekan harus diganti, dan perubahannya lima menit. Kata sandi sistem harganya dipegang seorang rekan yang sedang cuti melahirkan. Penggantinya mengira kamu sudah punya. Empat hari kemudian, seseorang menemukan kata sandi itu di brankas tim, tempat yang tidak pernah kamu periksa.',
          'Tulis versimu dalam dua atau tiga kalimat: apa yang kamu tunggu, dari siapa, dan berapa lama.') },
      { id: 'urai', title: 'Uraikan tungguan itu', body:
        p('Satu tungguan yang panjang biasanya terdiri dari beberapa potong. Coba pisahkan punyamu.') +
        iceberg('“Nunggu kata sandi empat hari”', 'Contoh dari hotel tadi. Hanya sebagian yang benar-benar ada di tangan orang lain.', 'Kata sandinya belum dikirim',
          'Setengah hari sebelum kamu bertanya', 'Sehari bertanya kepada orang yang salah', 'Dua hari kamu mengira penggantinya sudah tahu', 'Tidak ada yang tahu brankas tim itu ada') +
        p('Lakukan dengan jujur. Berapa lama sejak kamu butuh sampai kamu bertanya? Berapa lama permintaanmu ada di orang yang keliru? Berapa lama kamu tidak mengingatkan karena merasa tidak enak?',
          'Potongan yang tersisa setelah itu semua dihitung barulah milik mereka.') },
      { id: 'tanya', title: 'Lima pertanyaan lanjutan', body:
        ol('Apakah orang yang kamu tunggu ' + b('tahu') + ' bahwa kamu menunggu, dan sampai kapan?',
          'Siapa yang akhirnya membuka jalan, dan bagaimana ia bisa tahu caranya?',
          'Apakah yang kamu tunggu ' + b('hanya ada pada satu orang') + '?',
          'Apa yang kamu kerjakan selama menunggu, dan apakah itu berguna?',
          'Pernahkah hal yang sama kamu tunggu sebelumnya?') +
        p('Berhentilah agak lama di nomor dua. Orang yang membuka jalan sering tidak punya jabatan apa pun dalam urusan itu. Ia hanya sudah cukup lama di sana untuk tahu tempatnya. Pengetahuan seperti itu membantu semua orang dan hampir tidak pernah tercatat.') },
      { id: 'arti', title: 'Yang ditunjukkan jawabanmu', body:
        table(['Kalau jawabanmu', 'Mulailah dari'],
          ['Ia tidak tahu aku menunggu', 'Permintaan yang menyebut waktu dan alasan'],
          ['Hanya satu orang yang punya', 'Minta tim menyimpan akses di tempat bersama yang aman'],
          ['Aku bertanya ke orang yang salah', 'Catatan pendek tentang siapa memegang apa'],
          ['Aku terlambat bertanya', 'Memeriksa kebutuhan sehari sebelum mulai'],
          ['Ini sudah kesekian kali', 'Membawanya ke tim sebagai masalah, tidak sebagai keluhan']) +
        p('Mungkin kamu menemukan bahwa sebagian besar tungguannya ada di tanganmu sendiri. Itu kabar yang agak pahit dan sangat berguna, sebab bagian itulah yang bisa berubah besok tanpa persetujuan siapa pun.',
          'Mungkin juga kamu sudah bertanya awal, jelas, dan mengingatkan dua kali, lalu tetap menunggu. Kalau begitu berhentilah memperbaiki dirimu. Masalahnya ada pada susunan kerja, dan perlu dibicarakan oleh orang yang bisa mengubahnya.') },
      { id: 'balik', title: 'Sekarang balikkan kursinya', body:
        p('Siapa yang sedang menunggumu saat ini? Buka pesan yang belum kamu balas dan pemeriksaan kode yang kamu janjikan. Bisa jadi di kantor lain ada seseorang yang menceritakan tungguan terpanjangnya, dan kamulah tokohnya.') +
        chat('Kabar yang belum berisi jawaban', 'Satu kalimat ini tidak menyelesaikan urusannya, tetapi penerimanya bisa menyusun hari.',
          { who: 'Resepsionis', text: 'Kak, harga kamar keluarga untuk libur panjang sudah bisa diganti?' },
          { who: 'Kamu', text: 'Belum, aku masih menunggu angka dari manajer. Kukabari besok sebelum jam 12, ada atau belum ada angkanya.', me: true },
          { who: 'Resepsionis', text: 'Oke, tamu yang tanya kuminta kembali besok sore.' }) +
        p('Kamu belum memberi apa yang ia minta. Ia tetap bisa bergerak, karena sekarang ia tahu seberapa lama harus menunggu. Tungguan yang punya ujung jauh lebih ringan daripada tungguan yang pendek tetapi gelap.') },
      { id: 'langkah', title: 'Satu tindakan sebelum besok', body:
        p('Pilih salah satu, yang paling cocok dengan temuanmu:') +
        ul('Kirim satu permintaan yang selama ini kamu tunda karena sungkan.',
          'Tulis tempat menyimpan sesuatu yang dulu kamu cari berhari-hari, lalu bagikan ke tim. Tulis lokasinya saja, jangan kata sandinya.',
          'Balas satu orang yang sedang menunggumu, walaupun jawabannya “belum, besok kukabari”.') +
        p('Kalau kamu ingat siapa yang dulu membuka jalan, ucapkan terima kasih dan sebutkan akibatnya: berkat dia, harga kamar akhir pekan itu sempat diperbaiki. Ia mungkin tidak pernah tahu bahwa dua menit miliknya menyelamatkan empat harimu.') },
    ],
  },
];
