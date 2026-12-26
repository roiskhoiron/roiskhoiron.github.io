import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, anatomy, dots, screens, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w18-01-pesan-pertama-dari-orang-terjebak',
    title: 'Pesan Pertama Datang dari Orang yang Terjebak',
    excerpt: 'Laporan gangguan pertama jarang rapi. Isinya keluhan pendek dari orang yang sedang menunggu. Begini cara membacanya sebelum kamu menentukan ukurannya.',
    tags: ['Gangguan', 'Laporan pengguna'],
    lead: 'Gangguan besar tidak punya kebiasaan memperkenalkan diri. Ia masuk sebagai satu pesan pendek, di jam yang buruk, dengan kata-kata yang tidak menyebut sistemmu sama sekali.',
    sections: [
      { id: 'loket', title: 'Jumat sore di depan mesin klinik', body:
        p('Sebuah klinik memakai aplikasi pendaftaran buatan timmu. Pasien memilih dokter dan membayar dari rumah, lalu memindai kode di mesin dekat pintu untuk mengambil nomor antrean. Pada hari biasa, seluruh urusan itu selesai sebelum pasien sempat duduk.',
          'Jumat, menjelang pukul empat, admin klinik meneruskan satu pesan: “Bu, saya sudah daftar dari tadi pagi, kok mesinnya bilang data tidak ada? Anak saya sudah demam dari kemarin.” Ada foto layar HP, sedikit miring, dengan tulisan Terdaftar.',
          'Tidak ada kode galat. Tidak ada nama halaman. Tidak ada langkah untuk mengulang masalahnya. Kalau kamu terbiasa membaca tiket yang rapi, pesan ini terasa seperti bahan mentah yang belum layak dikerjakan.',
          'Padahal informasi terpentingnya sudah ada di sana. Seseorang telah menyelesaikan bagiannya, sistem mengakui itu di satu layar dan menyangkalnya di layar lain, dan sekarang ia berdiri di depan mesin sambil menggendong anak sakit.') },
      { id: 'dua-baca', title: 'Satu pesan, dua cara membaca', body:
        p('Orang yang membuat sistem cenderung membaca laporan sambil mencari komponen: mesin, kode pindai, server, jaringan. Itu berguna, tetapi terlalu dini. Kalau komponen dibaca lebih dulu, bagian tentang anak demam terasa seperti hiasan yang boleh dilewati.',
          'Coba balik urutannya. Baca sebagai keadaan seseorang, baru terjemahkan ke sistem.') +
        vs('Pesan yang sama di dua kepala', 'Dibaca sebagai tiket', 'Dibaca sebagai keadaan',
          ['Kode gagal dipindai', 'Ia tidak bisa menemui dokter'],
          ['Satu pengguna', 'Paling sedikit satu keluarga menunggu'],
          ['Tidak ada kode galat', 'Ada foto, jam, dan nama klinik'],
          ['Prioritas: nanti dicek', 'Prioritas: ia tertahan sekarang']) +
        p('Kolom kanan memberi dua hal yang tidak ada di kolom kiri, yaitu ' + b('akibat') + ' dan ' + b('batas waktu') + '. Dengan keduanya, kamu bisa menentukan seberapa cepat harus bergerak walaupun penyebabnya masih gelap.') },
      { id: 'kecil', title: 'Kenapa pesan pertama selalu tampak kecil', body:
        p('Ada tiga alasan yang membuatnya mudah diremehkan. Yang pertama soal jumlah: satu pesan terlihat seperti satu kejadian. Yang kedua soal bahasa. “Kok data tidak ada” terdengar seperti orang yang salah menekan, sementara “layanan antrean menolak semua permintaan” terdengar gawat. Bisa jadi keduanya kejadian yang sama.',
          'Alasan ketiga ada di pihakmu. Kalau tasmu sudah ditutup, kamu punya kepentingan agar masalahnya kecil. Penjelasan “mungkin pasiennya salah klinik” akan terasa lebih masuk akal pada pukul empat sore daripada pukul sepuluh pagi, padahal buktinya sama.') +
        iceberg('Yang dibawa satu pesan', 'Bagian bawah tidak ditulis pelapor karena ia tidak tahu, atau tidak sempat.', '“Kok mesinnya bilang data tidak ada?”',
          'Pasien lain yang langsung pergi ke meja admin', 'Orang yang mendaftar ulang dan membayar lagi', 'Klinik lain yang memakai mesin serupa', 'Jam sebenarnya kegagalan itu dimulai') },
      { id: 'balas', title: 'Balasan yang berguna sebelum tahu penyebabnya', body:
        p('Pelapor butuh dua kepastian: pesannya sampai, dan ia tahu harus berbuat apa selama menunggu. Kamu bisa memberi yang pertama saat itu juga. Untuk yang kedua, tanyakan ke orang di lokasi apakah ada jalan manual.') +
        quote('“Terima kasih, sudah kami terima. Pendaftaran Ibu sedang kami periksa sekarang. Sementara itu, silakan tunjukkan layar Terdaftar ke meja admin supaya dibantu masuk antrean. Tidak perlu mendaftar atau membayar ulang.”') +
        p('Perhatikan kalimat terakhirnya. Orang yang panik akan mencoba lagi, dan mencoba lagi pada sistem yang menyimpan uang bisa menambah masalah kedua. Mencegahnya hanya butuh satu kalimat. Pastikan dulu kepada admin bahwa meja itu memang siap membantu, sebab mengarahkan orang ke pintu yang tertutup lebih buruk daripada memintanya menunggu.',
          'Hindari juga menebak penyebab di balasan pertama. “Mungkin sinyalnya, Bu” terdengar ramah, tetapi ia memindahkan pekerjaan kepada orang yang paling tidak sanggup mengerjakannya.') },
      { id: 'periksa', title: 'Lalu periksa dari ujung yang ia sebut', body:
        ol('Tentukan ' + b('langkah terakhir yang berhasil') + '. Di sini: pendaftaran tercatat dan pembayaran diterima.',
          'Tentukan ' + b('langkah pertama yang gagal') + '. Di sini: mesin mencari data pendaftaran.',
          'Buka catatan sistem yang sebenarnya di antara dua titik itu, pada jam kejadian. Cari permintaan milik pasien tersebut.',
          'Lihat apakah ada kegagalan serupa milik orang lain di sekitarnya. Jawabannya mengubah semua keputusan setelah ini.') +
        p('Langkah keempat butuh satu menit tambahan. Tanpa itu kamu mungkin memperbaiki data satu pasien dengan tangan, merasa selesai, dan pulang ketika dua puluh pasien lain sedang mengantre di klinik sebelah.') },
      { id: 'batas', title: 'Tidak semua pesan butuh sirene', body:
        p('Membaca dengan serius berbeda dari membunyikan alarm. Pertanyaan tentang jam buka, permintaan mengganti foto dokter, atau ejaan yang salah boleh masuk antrean kerja biasa. Kalau semua pesan diperlakukan sebagai keadaan darurat, tim lelah dan pesan yang benar-benar gawat ikut tenggelam.',
          'Pembedanya sederhana: apakah ada orang yang ' + b('sedang tidak bisa melakukan hal yang ia butuhkan saat ini') + '? Kalau ya, luangkan beberapa menit sebelum kamu memutuskan ukurannya. Sering kali hasilnya memang kecil, dan kamu pulang sedikit terlambat dengan tenang. Di hari lain, beberapa menit itu yang membuat kamu tahu lebih dulu daripada semua orang.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w18-02-tiket-lunas-kapal-berangkat',
    title: 'Tiketnya Lunas, Gerbangnya Menolak, Kapalnya Mau Berangkat',
    excerpt: 'Layar pengguna berkata lunas, tetapi pintu tidak terbuka. Kenali situasi ini dari tanda-tandanya, lalu isi sepuluh menit pertama dengan urutan yang jelas.',
    tags: ['Gangguan', 'Kebiasaan kerja'],
    lead: '“Mas, tiket saya sudah lunas tapi gerbangnya merah terus. Kapalnya berangkat setengah lima.” Kamu membaca itu pada pukul 16.10, dengan satu lengan sudah masuk ke jaket.',
    sections: [
      { id: 'kontras', title: 'Dua layar yang saling membantah', body:
        p('Pelabuhan kecil itu memakai sistem tiket yang kamu rawat. Penumpang membeli lewat HP, menerima kode, lalu menempelkannya di gerbang. Hari ini HP penumpang berkata satu hal dan gerbang berkata hal lain.') +
        screens('Yang dilihat penumpang', 'Kedua layar berasal dari sistem yang sama, dan penumpang tidak tahu mana yang harus ia percaya.',
          { name: 'HP penumpang', state: 'ok', text: 'Lunas. Selamat jalan!' },
          { name: 'Gerbang', state: 'error', text: 'Tiket tidak berlaku', button: 'Coba lagi' }) +
        p('Situasi seperti ini punya bobot khusus. Penumpang sudah menepati bagiannya, uangnya sudah berpindah, dan kerugiannya punya jam. Begitu kapal lepas tali, perbaikan paling elegan pun tidak menolongnya lagi.') },
      { id: 'tarikan', title: 'Yang sedang berlangsung di kepalamu', body:
        p('Dalam beberapa detik kamu menghitung: satu orang, mungkin layar HP-nya redup, mungkin salah gerbang, sepuluh menit juga selesai. Semua itu mungkin benar. Masalahnya, kamu menyusun ukuran dari jumlah pesan dan dari keinginan untuk pulang, sedangkan sistem belum ditanya sama sekali.',
          'Dugaan boleh ada. Yang perlu dijaga adalah tempatnya: dugaan tinggal di kepala atau di catatan, belum masuk ke balasan, dan belum menentukan apakah kamu membuka laptop.') +
        p('Ada cara cepat untuk menguji dirimu. Andaikan pesan yang sama datang dari penumpang yang kamu kenal, misalnya orang tuamu, dan mereka sedang berdiri di gerbang itu. Kalau kamu langsung membuka laptop dalam pengandaian tersebut, berarti pesannya memang layak dibuka. Yang menahanmu tadi hanya jarak.') },
      { id: 'petugas', title: 'Ada orang ketiga di gerbang', body:
        p('Di antara kamu dan penumpang ada petugas gerbang, dan ia sering terlupakan. Ia melihat hal yang tidak muncul di layarmu: berapa orang yang menepi, apakah gerbang sebelah juga merah, dan apakah penumpang yang ditolak tadi akhirnya naik lewat pintu samping.',
          'Petugas juga memegang satu-satunya alat yang bekerja sekarang, yaitu wewenang untuk mempersilakan orang masuk. Supaya ia berani memakainya, ia butuh kepastian darimu. “Tiket atas nama itu memang lunas, silakan dicatat dan dipersilakan” adalah kalimat yang bisa ia pertanggungjawabkan kepada atasannya. “Coba dibantu dulu ya” tidak memberinya pegangan apa pun.',
          'Jadi sebelum menelepon, pastikan dulu status satu tiket itu di sistem. Butuh satu menit, dan jawabanmu berubah dari dugaan menjadi izin.') },
      { id: 'tanda', title: 'Tanda bahwa ini perlu dibuka sekarang', body:
        ul('Pelapor menyebut waktu yang akan habis: jadwal berangkat, giliran dokter, toko yang mau tutup.',
          'Ada orang lain di sekitarnya. Kata “antre”, “di belakang saya”, atau “petugasnya juga bingung” menandakan kejadian ini punya saksi.',
          'Sistem mengakui sesuatu lalu menolaknya. Status lunas, terdaftar, atau terkirim yang tidak dihormati langkah berikutnya jarang disebabkan oleh pengguna.',
          'Kejadiannya di jalur yang dipakai semua orang, seperti pembayaran, masuk akun, atau gerbang.') +
        p('Satu tanda saja cukup untuk membuka laptop lagi. Pesan penumpang tadi punya tiga.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Jam di bawah ini contoh. Yang perlu ditiru adalah urutannya: orang dulu, catatan sistem, kemudian keputusan.') +
        story('Dari pesan masuk sampai keputusan', 'Belum ada kode yang disentuh sampai menit kesepuluh.',
          { at: '16.10', title: 'Balas satu kalimat', text: 'Katakan sudah dibaca dan sedang diperiksa. Minta ia tidak membeli tiket kedua.' },
          { at: '16.11', title: 'Hubungi orang di gerbang', text: 'Tanyakan apakah petugas bisa mencocokkan nama di daftar penumpang.', tag: 'Jalan manual' },
          { at: '16.13', title: 'Cari satu tiket itu', text: 'Buka catatan gerbang yang sebenarnya, bandingkan status tiket dengan alasan penolakannya.' },
          { at: '16.16', title: 'Lihat tetangganya', text: 'Hitung penolakan lain dalam satu jam terakhir dan di gerbang lain.', mood: 'down' },
          { at: '16.20', title: 'Putuskan ukurannya', text: 'Sendirian: bantu orangnya, catat, lanjutkan besok. Lebih dari satu: panggil teman.', mood: 'up' }) +
        p('Menit 16.16 paling mudah terlewat, karena pada saat itu kamu sudah menemukan tiketnya dan tergoda untuk mengubah statusnya langsung. Tahan sebentar. Mengubah satu baris data menolong satu penumpang dan sekaligus menghapus jejak yang kamu perlukan untuk memahami sisanya.') },
      { id: 'pulang', title: 'Kalau kamu memang harus pergi', body:
        p('Ada hari ketika kamu tidak bisa tinggal: anak menunggu dijemput, atau keretamu berangkat sebentar lagi. Pergi boleh. Yang berbahaya adalah pergi sambil membiarkan grup mengira kamu yang menangani.',
          'Serahkan dengan jelas. Sebut nama penerimanya, tunggu ia menjawab, dan tuliskan sejauh mana kamu sudah memeriksa.') +
        quote('“[nama], aku harus pergi 16.20. Satu penumpang ditolak gerbang padahal lunas, kapal 16.30. Petugas sudah kuminta cocokkan manual. Catatan gerbang belum kulihat. Bisa kamu lanjutkan dari situ?”') +
        p('Pesan seperti itu hanya butuh satu menit untuk ditulis, dan penerimanya tidak perlu mengulang dari nol. Sampai ia menjawab “bisa”, laporan itu masih milikmu.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w18-03-menerjemahkan-bahasa-pelapor',
    title: 'Menerjemahkan “Bukunya Hilang” ke Bahasa Sistem',
    excerpt: 'Pengguna bercerita tentang niat dan hambatan, sementara catatan sistem bicara tentang permintaan dan kode. Menghubungkan keduanya adalah tugas pembuat aplikasi.',
    tags: ['Laporan pengguna', 'Komunikasi'],
    lead: 'Seorang mahasiswa menulis, “Buku yang kupinjam hilang.” Di sistem perpustakaan digital, tidak ada satu pun buku yang hilang. Dua-duanya berkata benar.',
    sections: [
      { id: 'dua-bahasa', title: 'Dua bahasa untuk satu kejadian', body:
        p('Mahasiswa itu membuka aplikasi untuk membaca materi yang akan diujikan besok. Rak pinjamannya kosong. Dari kursinya, kata yang tepat memang “hilang”.',
          'Di sisi sistem, yang terjadi mungkin sangat berbeda: daftar pinjaman gagal dimuat, lalu aplikasi menampilkan rak kosong karena tidak membedakan “tidak ada pinjaman” dari “gagal mengambil data”. Bukunya masih tercatat atas namanya.',
          'Pengguna berbicara tentang ' + b('tujuan dan hambatan') + '. Sistem mencatat ' + b('peristiwa') + '. Keduanya menggambarkan kejadian yang sama dari sisi berbeda, dan hanya satu pihak yang bisa melihat dua sisi itu sekaligus, yaitu kamu.') },
      { id: 'tiga', title: 'Tiga hal yang selalu ada di keluhan', body:
        p('Hampir setiap keluhan, sependek apa pun, membawa tiga hal kalau kamu mencarinya sebagai cerita tentang orang.') +
        anatomy('Membongkar satu keluhan', 'Bagian ketiga sering dianggap curahan hati. Isinya justru tenggat.',
          ['Mau baca buat ujian,', 'Tujuan. Ini memberi tahu jalur mana yang ia lalui di aplikasi.'],
          ['tapi buku pinjamanku hilang semua,', 'Titik berhenti. Ia sampai di rak dan tidak bisa lebih jauh.'],
          ['ujiannya besok pagi.', 'Akibat menunggu. Dari sini kamu tahu berapa lama jawaban masih berguna.']) +
        p('Kata “semua” di bagian tengah juga petunjuk. Kalau satu judul saja yang tidak muncul, kamu akan curiga pada masa pinjamnya. Kalau seluruh rak kosong, kecurigaan berpindah ke cara daftar itu diambil.') },
      { id: 'kenapa', title: 'Kenapa terjemahannya jangan dibebankan ke pelapor', body:
        p('Pengguna tidak punya akses ke catatan server, tidak tahu nama bagian-bagian aplikasimu, dan biasanya sedang terganggu. Meminta mereka memakai istilah teknis menghasilkan salah satu dari dua hal: mereka berhenti melapor, atau mereka menebak istilah.',
          'Tebakan lebih merepotkan daripada kepolosan. Orang yang menulis “servernya down” mungkin hanya kehilangan sinyal di tangga. Orang yang menulis “akunku diretas” mungkin baru saja dikeluarkan otomatis karena sesinya habis. Kalau kamu langsung percaya istilahnya, penyelidikan dimulai dari kesimpulan yang salah.',
          'Karena itu kata-kata polos layak disimpan. “Rak kosong, tulisannya belum ada pinjaman” menunjuk ke layar tertentu, dan layar itu bisa kamu cari di kode dalam hitungan detik.') +
        p('Tugas kita adalah menampung kata-kata itu apa adanya, lalu mengerjakan terjemahannya di belakang. Pelapor cukup menjadi saksi. Seorang saksi menceritakan apa yang ia lihat dan dengar, dan ceritanya tetap berharga walaupun ia tidak tahu nama pasal yang dilanggar.') },
      { id: 'kamus', title: 'Kamus kecil dari keluhan ke pemeriksaan', body:
        p('Terjemahan bukan ilmu pasti. Setiap keluhan punya beberapa kemungkinan, jadi perlakukan kolom kanan sebagai tempat mulai mencari.') +
        table(['Kata pengguna', 'Yang ia alami', 'Mulai periksa'],
          ['“Hilang”', 'Data yang pernah ia lihat tidak muncul', 'Apakah data masih tersimpan? Apakah pengambilannya gagal?'],
          ['“Lemot”', 'Menunggu tanpa tahu sampai kapan', 'Waktu tanggap, ukuran halaman, permintaan yang diulang'],
          ['“Tidak bisa dipencet”', 'Menekan tanpa ada perubahan', 'Tombol nonaktif, pesan salah yang tidak tampil'],
          ['“Keluar sendiri”', 'Kembali ke halaman masuk, atau aplikasi tertutup', 'Masa sesi, atau catatan aplikasi berhenti mendadak']) +
        p('Baris terakhir contoh bagus untuk bertanya balik satu kali. “Waktu keluar sendiri, muncul halaman masuk atau aplikasinya tertutup?” Pertanyaan itu bisa dijawab siapa saja, dan jawabannya membelah pencarianmu menjadi dua.') },
      { id: 'bengkel', title: 'Montir sudah lama melakukannya', body:
        p('Pemilik motor datang ke bengkel dan berkata, “Bunyinya krek-krek kalau belok.” Montir yang baik tidak meminta nama komponennya. Ia bertanya belok ke mana, pada kecepatan berapa, dan sejak kapan. Lalu ia mencobanya sendiri.',
          'Kalimat “krek-krek kalau belok” justru lebih berharga daripada “sepertinya bearing rusak”. Yang pertama hasil pengamatan, yang kedua kesimpulan. Pengamatan masih bisa ditafsirkan ulang ketika dugaan awal meleset, sedangkan kesimpulan yang keliru harus dibongkar dulu.') +
        p('Pola serupa dipakai penerima panggilan darurat. Mereka bertanya apakah korban bisa menjawab ketika dipanggil, apakah dadanya bergerak, dan di mana lokasinya. Penelepon tidak diminta menyebut nama penyakit. Pertanyaannya sudah dirancang agar orang awam bisa menjawab, dan penerjemahannya dikerjakan oleh orang yang terlatih.') },
      { id: 'batas', title: 'Kapan cara ini tidak cukup', body:
        p('Ada laporan yang cerita manusianya memang tidak mencukupi. Pengembang lain yang memakai API-mu boleh dimintai isi permintaan dan kode balasannya, karena mereka memilikinya. Rekan setim juga sewajarnya menyertakan langkah mengulang masalah.',
          'Ada pula keluhan yang terjemahannya berujung di luar kode. “Hilang” bisa berarti masa pinjamnya memang habis, dan aplikasimu tidak pernah memberi tahu. Tidak ada yang rusak secara teknis, tetapi orang itu tetap kehilangan buku pada malam sebelum ujian. Pekerjaan rumahnya ada di pesan yang ditampilkan.',
          'Kebiasaan yang bisa langsung dipakai: ketika menulis tiket, simpan kalimat asli pengguna di baris paling atas, dan taruh terjemahanmu di bawahnya sebagai dugaan. Orang berikutnya yang membaca tiket itu bisa menilai sendiri apakah terjemahanmu masuk akal.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w18-04-laporan-kurang-jelas',
    title: 'Mitos: Laporan yang Kurang Jelas Boleh Menunggu',
    excerpt: 'Menolak laporan karena tidak ada kode galat terasa tertib. Padahal foto, jam, dan nama tempat biasanya sudah cukup untuk mulai mencari di catatan sistem.',
    tags: ['Laporan pengguna', 'Prioritas'],
    lead: 'Tiketnya kembali dengan label “informasi kurang”. Di ujung lain, orang tua murid masih menatap halaman rapor yang kosong, dan batas daftar ulang tinggal dua jam.',
    sections: [
      { id: 'terasa', title: 'Kenapa menolak terasa benar', body:
        p('Kamu merawat aplikasi rapor sekolah. Pesan yang masuk berbunyi, “Rapor anak saya kosong, tolong dibantu, mau daftar ulang.” Fotonya buram. Naluri tertibmu berkata: minta kelas, nama lengkap, jenis HP, versi aplikasi, dan langkah-langkahnya. Setelah lengkap baru dikerjakan.',
          'Naluri ini punya alasan yang baik. Laporan kabur pernah menghabiskan waktumu. Formulir membuat pekerjaan bisa diurutkan. Di dalam tim pengembang, meminta langkah pengulangan yang jelas memang kebiasaan sehat.',
          'Kekeliruannya ada pada satu lompatan: dari “laporan ini tidak lengkap” ke “masalah ini belum mendesak”. Kerapian tulisan menggambarkan keadaan penulisnya. Ia tidak mengatakan apa-apa tentang keparahan gangguannya. Malah sering terbalik, sebab orang yang paling terdesak punya waktu paling sedikit untuk menulis.') },
      { id: 'biaya', title: 'Harga dari satu kali bolak-balik', body:
        p('Meminta lima keterangan terlihat gratis karena kamu hanya mengetik satu kalimat. Coba lihat tagihannya dari sisi lain.') +
        receipt('Struk untuk “mohon dilengkapi dulu”', 'Semua barisnya dibayar sebelum satu pun catatan sistem dibuka.', 'Sore yang seharusnya bisa dipakai mencari',
          ['Menunggu balasan', 'Orangnya sedang di jalan'],
          ['Keterangan hafalan', 'Versi aplikasi yang ditebak'],
          ['Pelapor lelah', 'Laporan berikutnya tidak dikirim'],
          ['Pengguna lain', 'Rapor kosong terus bertambah']) +
        p('Baris ketiga paling lama akibatnya. Orang yang diminta mengisi formulir panjang saat sedang kesulitan belajar bahwa melapor itu percuma. Bulan depan ia langsung mengeluh di grup orang tua, dan kamu kehilangan peringatan dini.') },
      { id: 'cukup', title: 'Yang sudah bisa dimulai dengan bahan seadanya', body:
        p('Lihat lagi pesan buram tadi. Pengirimnya punya nomor telepon, dan nomor itu mungkin terdaftar di akun. Pesannya punya jam. Fotonya memperlihatkan judul halaman, meskipun kabur. Dengan tiga bahan itu, kamu bisa membuka catatan sistem dan mencari permintaan halaman rapor yang gagal di sekitar jam tersebut.') +
        table(['Yang ada', 'Yang bisa dicari'],
          ['Jam pesan', 'Lonjakan kegagalan pada menit-menit sebelumnya'],
          ['Nomor atau nama', 'Akun, sekolah, dan aktivitas terakhirnya'],
          ['Foto layar', 'Halaman, tulisan galat, kadang jam di pojok layar'],
          ['Nama tempat', 'Apakah hanya satu sekolah atau semuanya']) +
        p('Bandingkan dengan jawaban formulir. Jenis HP baru berguna kalau catatan menunjukkan masalahnya memang hanya di HP tertentu. Menanyakannya di awal berarti mengumpulkan jawaban untuk pertanyaan yang belum tentu muncul.') },
      { id: 'antrean', title: 'Pisahkan dua antrean yang sering tercampur', body:
        p('Sebagian kekacauan muncul karena satu tiket membawa dua pertanyaan sekaligus. Pertanyaan pertama: apakah ada orang yang harus ditolong sekarang? Pertanyaan kedua: apakah kita sudah tahu cukup banyak untuk memperbaiki kodenya? Label “informasi kurang” menjawab pertanyaan kedua, lalu tanpa sengaja ikut menutup yang pertama.',
          'Pada kasus rapor, orang tua itu bisa ditolong tanpa satu pun perubahan kode. Sekolah masih punya salinan nilainya. Petugas tata usaha bisa mengirim berkasnya, atau menerima daftar ulang lebih dulu dan mencocokkan rapornya belakangan. Bantuan itu hanya memerlukan nama anak dan sekolahnya.',
          'Sesudah orangnya tertolong, laporan yang kabur boleh dibedah dengan tenang. Kamu punya waktu untuk mencari pola, menghubungi pelapor pada jam yang lebih baik, dan meminta keterangan tambahan dari seseorang yang sekarang sudah tidak panik.') },
      { id: 'ganti', title: 'Ganti aturannya: cari dulu, tanya satu', body:
        ol('Beri diri sendiri lima menit untuk mencari dengan bahan yang ada.',
          'Kalau ketemu, balas dengan kabar. Pelapor tidak perlu ditanya apa pun.',
          'Kalau buntu, tanyakan ' + b('satu hal') + ' yang paling banyak mempersempit pencarian, dan sebutkan alasannya.') +
        chat('Satu pertanyaan yang mudah dijawab', 'Pertanyaan pilihan bisa dijawab sambil berdiri, dan tetap membelah kemungkinan.',
          { who: 'Orang tua', text: 'Rapor anak saya kosong, mau daftar ulang.' },
          { who: 'Kamu', text: 'Sudah kami terima dan sedang dicek. Boleh tahu nama sekolahnya? Ada dua server, ini mempercepat pencarian.', me: true },
          { who: 'Orang tua', text: 'SD Melati. Teman sekelasnya juga kosong.' }) +
        p('Perhatikan bonus di balasan terakhir. Orang yang merasa ditolong cenderung menambahkan hal yang tidak kamu tanyakan, dan sering kali tambahan itulah yang membuka persoalan.') },
      { id: 'benar', title: 'Kapan mitos ini ada benarnya', body:
        p('Ada laporan yang memang harus menunggu keterangan. Keluhan “aplikasinya jelek” tanpa jam, tanpa halaman, dan tanpa akibat tidak punya pintu masuk. Permintaan perubahan data pribadi juga wajib ditahan sampai identitas pengirimnya jelas, sekalipun ia mendesak. Kecepatan tidak boleh mengalahkan pemeriksaan siapa yang berhak.',
          'Laporan dari rekan sesama pengembang juga boleh dikembalikan kalau kosong, sebab mereka punya waktu dan alatnya.',
          'Untuk pengguna yang sedang tertahan, pakai ukuran lain. Tanyakan pada dirimu: “Dengan yang sudah ada di tangan, apa satu hal yang bisa kucari sekarang?” Kalau ada jawabannya, laporan itu sudah cukup jelas untuk dimulai.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w18-05-empat-catatan-laporan-pertama',
    title: 'Empat Catatan dari Laporan Gangguan Pertama',
    excerpt: 'Jam kejadian, tempat, kata asli pelapor, dan hal terakhir yang berhasil. Dua menit mencatat empat hal ini menghemat banyak pertanyaan ulang sesudahnya.',
    tags: ['Gangguan', 'Dokumentasi'],
    lead: 'Satu laporan akan diceritakan ulang berkali-kali malam ini, dan setiap penceritaan mengubahnya sedikit. Karena itu, versi pertamanya perlu disimpan sebelum menguap.',
    sections: [
      { id: 'bahan', title: 'Bahan mentahnya', body:
        p('Contoh yang dipakai sampai akhir: loker paket otomatis di stasiun. Kurir menaruh paket, penerima mendapat kode, lalu loker terbuka setelah kode dimasukkan. Pukul 18.42 layanan pelanggan meneruskan pesan ini:') +
        quote('“Halo, saya di loker stasiun yang dekat pintu timur. Kodenya udah saya masukin dari jam setengah tujuh kurang, layarnya bilang berhasil tapi pintunya ga kebuka. Tadi pagi ambil paket lain bisa kok.”') +
        p('Pesannya santai dan panjang. Kalau kamu hanya menulis “loker rusak” di grup, sebagian besar isinya lenyap. Ambil empat hal, dalam urutan ini.') },
      { id: 'jam', title: '1. Jam kejadian, terpisah dari jam pesan', body:
        p('Pesan diterima pukul 18.42. Kejadiannya “setengah tujuh kurang”, jadi sekitar 18.25. Selisih tujuh belas menit itu menentukan apakah kamu menemukan jejaknya. Mencari di catatan sekitar 18.42 mungkin menghasilkan nol temuan dan kesimpulan keliru bahwa tidak ada masalah.',
          'Tulis keduanya, lengkap dengan zona waktu kalau penggunamu tersebar. Pelapor di Makassar menyebut 19.25 untuk saat yang sama dengan 18.25 di Jakarta, sedangkan server sering menyimpan jam dalam UTC, yaitu 11.25. Satu baris yang jelas menghindarkan tim mencari di jam yang salah.') +
        p('Kalau pelapor tidak yakin, minta ia melihat riwayat di HP-nya: jam foto diambil, jam pesan kode diterima, atau jam pembayaran. Semuanya lebih teliti daripada ingatan, dan bisa dilihat sambil berdiri di depan loker.') },
      { id: 'tempat', title: '2. Tempat atau halaman yang dipakai', body:
        p('“Loker stasiun dekat pintu timur” cukup untuk menemukan nomor perangkatnya. Pada aplikasi tanpa lokasi fisik, padanannya adalah nama halaman, tombol yang ditekan, atau cabang yang dipilih.',
          'Tempat berguna dua kali. Sekarang ia mempersempit pencarian, dan nanti ia menjadi pembanding. Begitu laporan kedua datang dari loker lain, kamu tahu bahwa masalahnya tidak tinggal di satu perangkat.') +
        p('Kalau pelapor menyebut tempat dengan istilahnya sendiri, tulis istilah itu juga. “Yang dekat tukang roti” mungkin tidak ada di basis datamu, tetapi petugas stasiun langsung tahu loker mana yang dimaksud.') },
      { id: 'kata', title: '3. Kata-kata asli pelapor', body:
        p('Salin, jangan ringkas. Kalimat “layarnya bilang berhasil tapi pintunya ga kebuka” membedakan dua kemungkinan besar. Kode diterima oleh sistem, lalu perintah membuka pintu tidak sampai atau tidak dijalankan. Ringkasan “kode tidak bisa” menghapus pembedaan itu dan mengirim temanmu memeriksa pembuatan kode.') +
        vs('Satu kalimat, dua arah pencarian', 'Hasil ringkasan', 'Kata asli',
          ['“Kode tidak bisa”', '“Layarnya bilang berhasil”'],
          ['Periksa pembuatan kode', 'Periksa perintah ke pintu'],
          ['Arah keliru sejak awal', 'Satu bagian sudah dicoret']) },
      { id: 'terakhir', title: '4. Hal terakhir yang berhasil', body:
        p('Ada dua jawaban di pesan itu. Dalam percobaan ini, langkah terakhir yang berhasil adalah kode diterima. Dalam rentang hari, loker masih normal pada pagi hari. Yang pertama menunjukkan ' + b('di mana') + ' mencari, yang kedua menunjukkan ' + b('sejak kapan') + '.',
          'Kalau pelapor tidak menyebutnya, pertanyaannya mudah: “Sampai langkah mana yang masih jalan?” Hampir semua orang bisa menjawab ini tanpa pengetahuan teknis.') +
        p('Hati-hati membedakan “berhasil” dari “tampak berhasil”. Layar loker menulis berhasil, dan kamu belum tahu apa yang diperiksa layar itu sebelum menulisnya. Bisa jadi ia hanya memastikan kodenya cocok, tanpa menunggu kabar dari kunci pintu. Catat sebagai “layar menampilkan berhasil”, supaya orang yang menyelidiki tidak menganggap pintunya sudah menerima perintah.') },
      { id: 'hasil', title: 'Hasil jadinya', body:
        table(['Catatan', 'Isi'],
          ['Jam kejadian', 'Sekitar 18.25 WIB (pesan diterima 18.42)'],
          ['Tempat', 'Stasiun, loker pintu timur, nomor perangkat dicari'],
          ['Kata asli', '“Layarnya bilang berhasil tapi pintunya ga kebuka”'],
          ['Terakhir berhasil', 'Kode diterima; loker normal tadi pagi']) +
        p('Taruh di tempat yang bisa dibuka semua orang: utas grup, dokumen bersama, atau tiket. Beri satu baris kosong di bawahnya untuk ' + b('dugaan') + ', dan tulis dugaan hanya di situ. Dengan begitu fakta dari pelapor tidak bercampur dengan tebakan tim, dan orang yang bergabung setengah jam kemudian bisa membedakan keduanya.',
          'Perhatikan juga data pribadi. Nomor telepon, alamat, dan kode pengambilan yang masih berlaku jangan disebar di grup besar. Cukup tulis nomor tiketnya, lalu simpan foto aslinya di tempat yang aksesnya terbatas.') +
        checks('Sebelum catatannya kamu bagikan',
          'Jam kejadian dan jam pesan ditulis terpisah',
          'Tempatnya cukup jelas untuk dicari di sistem',
          'Ada kalimat asli pelapor dalam tanda kutip',
          'Langkah terakhir yang berhasil sudah tertulis',
          'Dugaan diberi label dugaan',
          'Tidak ada data pribadi yang ikut tersebar') +
        p('Kalau satu kolom tidak bisa diisi, tulis “belum tahu” dan lanjutkan. Kolom kosong yang diakui lebih aman daripada kolom yang diisi dengan perkiraan yang terdengar pasti. Untuk keluhan yang tidak menahan siapa pun, dua kolom pertama biasanya sudah cukup.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w18-06-reaksi-saat-tas-ditutup',
    title: 'Apa Reaksi Pertamamu Saat Tas Sudah Ditutup?',
    excerpt: 'Ingat laporan gangguan yang datang tepat ketika kamu mau pulang. Lima pertanyaan ini membantumu melihat apa yang sebenarnya menentukan tindakanmu sore itu.',
    tags: ['Refleksi', 'Kebiasaan kerja'],
    lead: 'Cari satu sore di ingatanmu: laptop hampir tertutup, lalu ada yang menulis bahwa sesuatu tidak jalan. Kamu tidak perlu mengingat bug-nya. Ingat dulu kalimat pertama di kepalamu.',
    sections: [
      { id: 'siapkan', title: 'Pakai satu kejadian nyata', body:
        p('Refleksi yang umum menghasilkan jawaban yang bagus-bagus: “Biasanya aku cek dulu.” Satu kejadian nyata lebih jujur. Buka riwayat grup, cari pesannya, lihat jamnya dan jam balasanmu. Kalau kamu belum pernah menangani sistem yang dipakai orang, pakai peran lain. Pesan dari panitia acara bahwa formulir pendaftarannya macet pun cukup.',
          'Siapkan kertas, atau catatan kosong. Tulis jawaban sebelum membaca penjelasan di bawah tiap pertanyaan.') },
      { id: 'bunyi', title: 'Apa bunyi persis pesan pertamanya?', body:
        p('Salin kalimatnya. Lalu tandai kata mana yang membuatmu menganggapnya kecil atau besar.',
          'Banyak orang menemukan bahwa penentunya adalah nada. Pesan sopan dengan “maaf mengganggu” ditaruh di belakang, sedangkan pesan berhuruf kapital dikerjakan duluan. Kalau itu yang kamu temukan, urutan kerjamu selama ini mungkin dipengaruhi oleh watak pengirim lebih daripada keadaan pengguna.',
          'Kalau penentunya adalah akibat, misalnya “kasir tidak bisa mencetak struk”, kamu sudah membaca di tempat yang tepat.') +
        p('Perhatikan juga siapa yang meneruskan pesannya. Laporan dari atasan dan laporan dari petugas gudang bisa berisi kalimat yang sama persis, sementara kecepatanmu menjawabnya berbeda. Bandingkan jam balasanmu untuk keduanya, kalau contohnya ada.') },
      { id: 'pikir', title: 'Apa yang langsung kamu pikirkan?', body:
        p('Jawab dengan kalimat mentahnya. Tidak ada yang akan membacanya.') +
        table(['Kalimat di kepala', 'Yang mungkin ditunjukkannya'],
          ['“Pasti dia salah pencet.”', 'Kamu mencari penjelasan yang tidak menuntutmu apa-apa'],
          ['“Aduh, yang tadi siang kurilis.”', 'Kamu sudah punya petunjuk; ucapkan ke tim segera'],
          ['“Semoga ada yang lain yang lihat.”', 'Belum jelas siapa yang bertugas sesudah jam kerja'],
          ['“Oke, sejak jam berapa?”', 'Kebiasaan memeriksa sudah terbentuk']) +
        p('Tidak satu pun dari kalimat itu membuatmu orang yang buruk. Tubuh lelah memang mencari jalan pulang. Gunanya mengenali kalimat tersebut adalah supaya lain kali kamu mendengarnya sebagai tanda untuk memeriksa, sebelum ia berubah menjadi jawaban di grup.') +
        p('Kalau kamu menulis lebih dari satu kalimat, beri nomor menurut urutan munculnya. Kalimat pertama biasanya tentang dirimu, dan kalimat kedua atau ketiga baru tentang pengguna. Urutan itu wajar. Yang layak diperhatikan adalah pada kalimat keberapa kamu mulai mengetik balasan.') },
      { id: 'tarikan', title: 'Seberapa kuat tiap tarikan sore itu?', body:
        p('Beri nilai nol sampai lima untuk keempat hal berikut menurut ingatanmu. Gambar ini hanya contoh isian.') +
        dots('Contoh isian seseorang', 'Bandingkan baris terakhir dengan baris lainnya.',
          ['Lelah dan ingin pulang', 5, 'Hari itu sudah panjang.'],
          ['Takut disalahkan', 3, 'Ada perubahan yang baru dirilis.'],
          ['Merasa bukan bagianku', 2, 'Modulnya dipegang orang lain.'],
          ['Bukti dari sistem', 1, 'Catatan belum dibuka saat menjawab.']) +
        p('Kalau baris bukti paling pendek, keputusanmu dibuat sebelum ada bahan. Hasil akhirnya bisa saja baik karena kebetulan masalahnya memang kecil. Nilai ' + b('caranya') + ', sebab cara itulah yang akan terulang.') },
      { id: 'ujung', title: 'Bagaimana malam itu berakhir, dan siapa yang membayarnya?', body:
        p('Ada tiga ujung yang umum. Ternyata sebentar, lalu kamu pulang. Ternyata panjang, dan kamu menyesal tidak memulai lebih awal. Atau kamu pulang seperti biasa, dan baru tahu besok paginya bahwa orang lain yang menanganinya.',
          'Ujung ketiga perlu dilihat pelan-pelan. Mungkin admin toko mencatat pesanan dengan tangan sampai malam. Mungkin seorang teman setim membuka laptop di meja makan. Tuliskan siapa orangnya. Kalau kamu tidak tahu, itu juga jawaban: tidak ada jalur yang memberitahumu.') +
        p('Untuk ujung pertama pun ada pertanyaan lanjutan. Dari mana kamu tahu bahwa masalahnya sudah selesai sebelum pulang? Kalau jawabannya “pelapornya bilang sudah bisa” atau “kulihat transaksinya masuk”, kamu menutupnya dengan bukti. Kalau jawabannya “tidak ada kabar lagi”, mungkin kamu pulang dengan tenang karena beruntung, dan sore yang serupa bisa berakhir lain.') },
      { id: 'langkah', title: 'Satu langkah untuk sore berikutnya', body:
        p('Pilih satu saja sesuai temuanmu, dan kerjakan selagi keadaan tenang.') +
        checks('Pilih yang paling cocok',
          'Kalau nada pesan yang menentukan: tulis satu pertanyaan tetap, “Siapa yang sedang tidak bisa apa?”',
          'Kalau tidak ada yang bertugas: usulkan giliran sederhana, lengkap dengan cara menyerahkannya',
          'Kalau catatan sulit dibuka: simpan tautannya di halaman pertama grup',
          'Kalau takut disalahkan: sepakati kalimat “perubahanku tadi siang mungkin terkait” sebagai hal yang wajar diucapkan') +
        p('Ada satu batas yang perlu dijaga. Refleksi ini tidak menuntutmu siap setiap saat. Kalau laporan sore terus datang dan selalu kamu yang menahannya, persoalannya ada pada pembagian tugas, dan tim perlu membicarakannya terang-terangan. Menyempatkan lima menit untuk satu pesan itu wajar. Mengorbankan setiap Jumat malam tidak.') },
    ],
  },
];
