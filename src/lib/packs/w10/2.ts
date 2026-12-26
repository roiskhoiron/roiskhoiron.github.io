import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, anatomy, quad, dots, screens, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w10-07-peninjau-dan-layar-kosong',
    title: 'Sebelum Menyebut Peninjau Salah Paham, Lihat Layarnya',
    excerpt: 'Fiturnya ada dan kamu memakainya tiap hari, tetapi peninjau bilang tidak ketemu. Sebelum membela diri, periksa apakah kalian memang melihat layar yang sama.',
    tags: ['App Store', 'Umpan balik'],
    lead: '“Kami tidak menemukan fitur pinjam bersama.” Kamu tertawa pendek, karena fitur itu terpampang di HP-mu saat ini juga. Dua pihak sama-sama jujur, dan keduanya tidak cocok.',
    sections: [
      { id: 'dua-benar', title: 'Dua orang jujur, dua layar', body:
        p('Kamu membangun aplikasi perpustakaan sekolah. Murid bisa memindai sampul buku, meminjam, dan membentuk kelompok baca yang berbagi daftar pinjaman. Peninjau toko menulis dua temuan: kelompok baca tidak ditemukan, dan alasan aplikasi meminta kamera tidak dimengerti.',
          'Reaksi pertamamu sangat masuk akal. Fiturnya ada, kamu memakainya kemarin. Kameranya untuk memindai sampul, apa lagi. Kesimpulan yang paling cepat tersedia adalah peninjaunya terburu-buru.',
          'Coba lihat kemungkinan lain sebelum kesimpulan itu mengeras. Bagaimana kalau orang itu teliti, dan layarnya memang berbeda dari layarmu?') +
        screens('Aplikasi yang sama, dua keadaan', 'Peninjau melihat layar kedua, dan laporannya cocok dengan layar itu.',
          { name: 'Di HP-mu', state: 'ok', text: '3 kelompok baca, 12 buku', button: 'Buka kelompok' },
          { name: 'Akun baru', state: 'empty', text: 'Belum ada buku. Tidak ada menu kelompok.' }) +
        p('Dalam contoh ini, menu kelompok baru muncul setelah seseorang bergabung lewat undangan guru. Akunmu sudah bergabung sejak awal. Akun peninjau belum pernah diundang siapa pun.') },
      { id: 'kenapa', title: 'Kenapa kita memilih “salah paham”', body:
        p('Menyebut orang lain salah paham adalah penjelasan yang murah. Ia menutup perkara tanpa menuntut pekerjaan tambahan, sekaligus menjaga bulan-bulan kerja yang sudah kamu lewati. Tidak heran pikiranmu menyodorkannya lebih dulu.',
          'Ada sebab yang lebih teknis juga. Kamu tidak pernah melihat keadaan awal aplikasimu lagi. Setiap kali membukanya, kamu masuk sebagai orang yang sudah punya kelompok, sudah memberi izin kamera, dan sudah tahu harus mengetuk apa. Keadaan yang dilihat peninjau sudah lama hilang dari keseharianmu.',
          'Jadi keyakinanmu memang punya bukti. Buktinya hanya berasal dari satu akun yang paling tidak mewakili pengguna baru.') },
      { id: 'posisi', title: 'Apa yang ia punya saat memutuskan', body:
        p('Peninjau bekerja dengan bahan yang sangat sedikit. Ia tidak ikut rapatmu, tidak mengenal guru yang meminta fitur itu, dan tidak pernah melihat brosurnya.') +
        table(['Yang kamu tahu', 'Yang ia punya'],
          ['Menu muncul setelah diundang', 'Akun yang tidak diundang siapa pun'],
          ['Kamera untuk memindai sampul', 'Kotak izin saat aplikasi baru dibuka'],
          ['Guru akan menjelaskan di kelas', 'Teks di halaman toko'],
          ['Fiturnya dipakai tiap hari', 'Beberapa layar dan catatan darimu']) +
        p('Kolom kanan persis sama dengan bekal murid yang memasang aplikasinya sendirian di rumah. Itulah sebabnya laporan peninjau bernilai lebih dari sekadar syarat terbit. Ia mewakili orang yang tidak bisa bertanya kepadamu.') },
      { id: 'uji', title: 'Ganti pembelaan dengan satu percobaan', body:
        p('Kalimat “ia salah paham” sebetulnya adalah dugaan, dan dugaan bisa diuji. Tulis ulang menjadi pertanyaan yang jawabannya bisa dilihat: apakah akun yang baru dibuat menampilkan menu kelompok baca?',
          'Buat akun baru, pakai perangkat yang bersih kalau ada, dan cari menunya tanpa memakai pengetahuanmu. Ada tiga hasil yang mungkin:') +
        ul(b('Menunya memang tidak ada.') + ' Peninjau benar. Kamu punya perbaikan yang juga menolong semua pengguna baru.',
          b('Menunya ada, tetapi butuh beberapa ketukan yang tidak tertebak.') + ' Peninjau benar tentang pengalamannya. Pertimbangkan memindahkannya, dan sertakan langkahnya saat menjawab.',
          b('Menunya langsung terlihat.') + ' Sekarang kamu punya alasan untuk mengatakan ada kekeliruan, berikut tangkapan layar sebagai buktinya.') +
        p('Percobaan ini memakan waktu lebih singkat daripada menulis dua paragraf pembelaan. Apa pun hasilnya, balasanmu akan lebih kuat.') +
        p('Kalau memungkinkan, minta satu orang yang belum pernah melihat aplikasinya untuk mencoba, lalu diamlah. Mulutmu akan gatal ingin berkata “coba geser sedikit”. Setiap petunjuk yang hampir kamu ucapkan adalah petunjuk yang tidak dimiliki peninjau, jadi catat saja.') },
      { id: 'kalimat', title: 'Kalau memang mereka yang keliru', body:
        p('Peninjau juga manusia, dan kekeliruan bisa terjadi. Kamu berhak meminta mereka melihat lagi. Toko aplikasi menyediakan jalur untuk membalas, dan umumnya juga jalur banding kalau kamu yakin aturannya diterapkan secara tidak tepat.',
          'Yang membuat permintaan itu berhasil adalah bahan yang mudah diperiksa.') +
        quote('“Kelompok baca ada di tab kedua, bernama Kelompok. Kami lampirkan rekaman dari akun yang baru dibuat. Kalau tampilan di perangkat Anda berbeda, mohon kirim tangkapan layarnya supaya kami bisa memeriksa.”') +
        p('Balasan ini tidak menuduh, dan tetap menyatakan dengan tegas bahwa fiturnya ada. Kalimat terakhir juga membuka peluang bahwa ada bug yang hanya muncul di perangkat mereka.') },
      { id: 'batas', title: 'Jangan sampai selalu mengalah', body:
        p('Pelajaran di sini mudah disalahgunakan menjadi “peninjau selalu benar”. Mengubah aplikasi hanya supaya cepat lolos bisa merugikan pemakai sungguhan. Kalau kelompok baca memang harus lewat undangan demi keamanan murid, pertahankan. Perbaiki penjelasannya di layar, lalu beri peninjau akun yang sudah diundang.',
          'Patokannya: percayai laporan tentang apa yang ia lihat, lalu putuskan sendiri apa yang perlu diubah. Orang yang berkata “tidak ketemu” hampir selalu benar mengenai ketidaktemuannya. Obatnya tetap tugasmu.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w10-08-balasan-dua-paragraf-yang-puas',
    title: 'Saat Balasanmu Terasa Adil dan Jempolmu di Tombol Kirim',
    excerpt: 'Balasan pedas yang rapi terasa paling meyakinkan tepat sebelum dikirim. Kenali tanda-tandanya dan pakai sepuluh menit berikutnya untuk memeriksa satu hal.',
    tags: ['Komunikasi', 'Umpan balik'],
    lead: 'Dua paragraf, tanpa salah ketik, nadanya terkendali. Kamu membacanya ulang dan mengangguk. Justru anggukan itu yang patut dicurigai.',
    sections: [
      { id: 'puas', title: 'Rasa puas yang datang terlalu cepat', body:
        p('Aplikasi pengelola rumah kos buatanmu dikembalikan toko. Peninjau tidak menemukan cara mencatat pembayaran penghuni, dan bertanya untuk apa aplikasi membaca kontak. Kamu menulis balasan, membacanya sekali lagi, dan merasa setiap kalimatnya pantas.',
          'Mari kita bongkar draf itu.') +
        anatomy('Draf pukul tujuh pagi', 'Contoh rekaan. Dari tiga kalimat, hanya satu yang membawa keterangan.',
          ['Fitur pembayaran sangat mudah ditemukan di aplikasi kami.', 'Penilaian. Peninjau baru saja melaporkan kebalikannya.'],
          ['Apakah aplikasinya benar-benar sudah dicoba?', 'Tuduhan berbentuk pertanyaan. Tidak ada jawaban yang menolongmu.'],
          ['Kontak dipakai untuk mengundang penghuni.', 'Fakta. Satu-satunya bagian yang bisa dipakai.']) +
        p('Draf ini terasa adil karena kamu menilainya dari posisi penulis. Orang yang membacanya akan mencari jalan menuju fitur pembayaran dan tidak menemukannya di sini.') },
      { id: 'terjadi', title: 'Apa yang sedang kamu cari', body:
        p('Pada menit-menit ini ada dua kebutuhan yang bertumpuk. Kamu butuh aplikasinya diterima. Kamu juga butuh seseorang mengakui bahwa kerjamu tidak sembarangan. Draf tadi melayani kebutuhan kedua sambil mengaku melayani yang pertama.',
          'Kebutuhan kedua itu sah. Hanya saja alamatnya keliru. Peninjau tidak punya wewenang untuk memulihkan rasa bangga, dan tidak ada tombol untuk itu di layarnya. Rekan yang tahu perjuanganmu jauh lebih cocok menerimanya.') +
        p('Lihat juga harga dari satu putaran percakapan. Balasan yang berisi penilaian akan dijawab dengan pengulangan temuan, sebab memang tidak ada keterangan baru di dalamnya. Kamu lalu menunggu, membaca hal yang sama, dan makin kesal. Balasan yang berisi langkah menuju halaman kamar bisa menyelesaikan urusan dalam putaran yang sama.') },
      { id: 'tanda', title: 'Tanda balasanmu belum siap', body:
        dots('Seberapa kuat tandanya', 'Titik untuk membandingkan secara kasar, tanpa pengukuran.',
          ['Ada pertanyaan sindiran', 5, '“Apakah sudah dibaca?”'],
          ['Kamu ingin melihat reaksinya', 5, 'Kamu membayangkan ia malu.'],
          ['Tidak ada langkah bernomor', 3, 'Penerima tidak tahu harus mengetuk apa.'],
          ['Isinya lebih panjang dari temuan', 2, 'Bisa wajar, sering kali pembelaan.']) +
        p('Ada satu tanda lagi yang datang dari luar: seseorang berkata, “Kirim saja, siapa tahu langsung diterima.” Dorongan itu biasanya tulus. Ia ingin masalahnya cepat lewat. Ia juga belum membaca drafnya.') +
        p('Kalau kamu ragu apakah sebuah kalimat termasuk sindiran, baca keras-keras dengan suara datar. Kalimat yang tetap terdengar wajar boleh tinggal. Kalimat yang hanya enak didengar dengan nada tertentu sebaiknya pergi, karena nada tidak ikut terkirim lewat tulisan.') },
      { id: 'sepuluh', title: 'Sepuluh menit yang menyelamatkan', body:
        story('Dari draf ke pemeriksaan', 'Pembagian menitnya contoh. Yang penting, kiriman tidak terjadi di dalamnya.',
          { at: 'Menit 0–1', title: 'Pindahkan drafnya', text: 'Potong dari kotak balasan, tempel di catatan pribadi. Kotak balasan harus kosong.' },
          { at: 'Menit 1–3', title: 'Bayangkan pembacanya', text: 'Ia baru pertama kali membuka aplikasimu dan tidak mengenal satu pun penghuni kosmu.' },
          { at: 'Menit 3–8', title: 'Cari fiturnya sebagai orang baru', text: 'Akun kosong, tanpa kamar, tanpa penghuni. Apakah tombol catat bayar ada?', tag: 'titik balik' },
          { at: 'Menit 8–10', title: 'Tulis satu kalimat temuan', text: 'Apa yang tampak di layar, tanpa pendapat.', mood: 'up' }) +
        p('Pada contoh rumah kos, menit kelima bisa membuka semuanya. Tombol “catat bayar” ada di dalam halaman kamar. Akun baru belum punya kamar, jadi halamannya kosong, dan tidak ada yang memberi tahu bahwa kamar harus dibuat dulu.',
          'Draf dua paragraf tadi langsung kehilangan pijakan. Untung ia masih di catatan pribadi.') },
      { id: 'telanjur', title: 'Kalau sudah telanjur terkirim', body:
        p('Tidak semua orang berhenti tepat waktu. Kalau balasan pedasnya sudah masuk, jangan menumpuk penjelasan di atasnya. Periksa dulu seperti di atas, lalu kirim satu susulan yang pendek.') +
        quote('“Mohon maaf atas nada pesan kami sebelumnya. Setelah kami coba dengan akun baru, tombolnya memang tidak terlihat sebelum ada kamar. Kami perbaiki dan kirim versi baru.”') +
        p('Peninjau menangani banyak kiriman dan kecil kemungkinannya menyimpan dendam. Yang lebih sering terganggu adalah alur kerjanya: satu putaran balasan terpakai tanpa informasi baru, dan kamu menunggu lebih lama untuk sampai ke titik yang sama.') +
        p('Kabari juga rekan yang tadi menyuruhmu mengirim. Ceritakan apa yang terlihat di akun baru. Lain kali, dorongan “kirim saja” bisa berubah menjadi “sudah dicoba pakai akun kosong?”, dan kamu mendapat rem tambahan tanpa perlu membuat aturan apa pun.') },
      { id: 'kecuali', title: 'Tegas tetap boleh', body:
        p('Menahan diri tidak berarti menulis lembek. Kalau setelah diperiksa fiturnya memang tampak di layar pertama, katakan begitu. Sebut letaknya, lampirkan gambarnya, minta ditinjau ulang. Balasan yang tegas dan balasan yang pedas bisa memuat kesimpulan yang sama. Bedanya, yang tegas tetap masuk akal ketika dibaca oleh orang yang tidak ikut kesal.',
          'Coba ujian terakhir ini: bayangkan balasanmu dibacakan di depan tim bulan depan, setelah semua tenang. Kalau ada kalimat yang ingin kamu loncati, coret sekarang.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w10-09-jelas-bagi-siapa',
    title: 'Kata “Jelas” Selalu Menyimpan Pertanyaan: Bagi Siapa?',
    excerpt: 'Semakin sering kamu melihat sebuah layar, semakin sulit menilai apakah layar itu mudah dipahami. Pelajari kenapa, lalu jadikan kata “jelas” sebagai alarm.',
    tags: ['Pengalaman pengguna', 'Komunikasi'],
    lead: 'Resep warisan keluarga berkata “santan secukupnya, masak sampai pas”. Bagi yang menulis, itu sudah jelas. Bagi yang pertama kali memasak, itu teka-teki.',
    sections: [
      { id: 'prinsip', title: 'Jelas itu hubungan, belum tentu sifat', body:
        p('Kita sering memakai kata “jelas” seolah ia menempel pada benda. Tombolnya jelas. Petunjuknya jelas. Sebenarnya kata itu menggambarkan hubungan antara benda dan orang yang melihatnya. Papan “Peron 3” jelas bagi penumpang harian, dan membingungkan bagi orang yang belum tahu kereta mana yang harus ia naiki.',
          'Maka setiap klaim “sudah jelas” sesungguhnya belum selesai. Lanjutannya: ' + b('jelas bagi siapa, dan dengan bekal apa?') + ' Kalau jawabannya “bagi aku, dengan bekal empat bulan”, klaim itu tidak banyak berguna untuk orang yang bekalnya nol.') },
      { id: 'kenapa', title: 'Pengetahuan yang tidak bisa dilepas', body:
        p('Para ahli psikologi menyebut gejala ini kutukan pengetahuan: setelah mengetahui sesuatu, kita sulit membayangkan keadaan tidak mengetahuinya. Kamu bisa melihatnya di permainan sederhana. Ketuk irama sebuah lagu di meja dan minta teman menebak judulnya. Di kepalamu, melodinya terdengar lengkap. Temanmu hanya mendengar bunyi tuk, tuk, tuk.',
          'Pembuat aplikasi terus-menerus mengetuk meja seperti itu. Ikon kotak dengan panah berbunyi “kirim laporan” di kepalamu, sebab kamu yang memilihnya. Di layar, ia hanya kotak dengan panah.') +
        iceberg('“Kan sudah jelas ada tombolnya”', 'Pengguna baru berangkat dari bagian atas saja.', 'Ikon kotak dengan panah',
          'Rapat yang memutuskan ikon itu', 'Nama fiturnya di dalam kode', 'Ratusan kali kamu mengetuknya', 'Tahu bahwa ada halaman kedua') },
      { id: 'alarm', title: 'Dengarkan kapan kata itu muncul', body:
        p('Hal yang menarik, kita jarang berkata “jelas” ketika sesuatu memang jelas. Tidak ada yang menulis “jelas matahari terbit di timur” dalam laporan kerja. Kata itu muncul ketika ada orang yang baru saja tidak melihatnya. Ia adalah jawaban atas keraguan.',
          'Karena itu kamu bisa memakainya sebagai alarm. Saudara-saudaranya juga: “tinggal”, “masa sih”, “kan sudah ada di situ”, “semua orang juga tahu”. Setiap kali salah satunya keluar dari mulut atau jarimu, seseorang sedang memberimu keterangan tentang layar, dan kamu hampir menolaknya.') +
        vs('Terjemahkan sebelum dikirim', 'Yang ingin ditulis', 'Yang bisa diperiksa',
          ['Jelas ada tombolnya', 'Tombolnya di kanan atas, berikon panah'],
          ['Sudah jelas untuk apa', 'Izin ini dipakai saat memindai struk'],
          ['Tinggal geser saja', 'Geser baris ke kiri, muncul Hapus'],
          ['Semua orang tahu', 'Dua dari tiga orang kemarin menemukannya']) +
        p('Kolom kanan lebih panjang karena ia memuat keterangan yang selama ini tersimpan di kepalamu. Kadang, saat menulis versi kanan, kamu sadar bahwa langkahnya memang aneh. Itu hasil yang bagus.') +
        p('Alarm ini juga berbunyi di dalam rapat. Kalau seseorang berkata “ini sudah jelas, lanjut ya” dan tidak ada yang bertanya, minta satu orang mengulang keputusannya dengan kalimat sendiri. Sering muncul dua versi yang berbeda dalam waktu kurang dari satu menit.') },
      { id: 'domain', title: 'Bengkel, rumah sakit, dan jalan pulang', body:
        p('Montir berkata, “Jelas kampas remnya habis, bunyinya begitu.” Pelanggan mendengar bunyi, tidak mendengar kampas. Montir yang baik menunjukkan kampas lama di samping yang baru, dan pelanggan langsung mengerti kenapa ia harus membayar.',
          'Rumah sakit besar menghadapi hal serupa dengan petunjuk arah. Petugas yang bekerja di sana bertahun-tahun menganggap jalur ke laboratorium mudah. Pengunjung yang cemas dan membawa berkas tersesat di persimpangan yang sama setiap hari. Garis warna di lantai lahir karena seseorang berhenti berkata “kan sudah ada papannya” dan mulai memperhatikan di mana orang berhenti melangkah.') },
      { id: 'retak', title: 'Tidak semua harus dijelaskan ke semua orang', body:
        p('Ada batas yang perlu dijaga. Aplikasi kasir untuk pegawai terlatih boleh memakai singkatan yang tidak dipahami orang luar, karena pemakainya memang dilatih. Memaksa semuanya dijelaskan justru memperlambat mereka.',
          'Satu orang yang bingung juga belum tentu mewakili banyak orang. Ia mungkin sedang terburu-buru, atau memang tidak termasuk calon pengguna. Anggap kebingungannya sebagai alasan untuk memeriksa, lalu lihat apakah orang lain tersandung di tempat yang sama.',
          'Terakhir, hati-hati menjawab kebingungan dengan menambah teks. Layar yang penuh keterangan bisa menjadi sama membingungkannya. Memindahkan tombol atau mengganti namanya sering lebih manjur daripada menulis paragraf di bawahnya.') },
      { id: 'pakai', title: 'Latihan lima menit', body:
        p('Buka balasan, komentar, atau dokumen terakhir yang kamu tulis untuk membela sebuah hasil kerja. Cari kata “jelas” dan saudara-saudaranya. Untuk tiap temuan, tulis kalimat pengganti yang bisa diperiksa oleh orang yang belum pernah melihat layarnya.',
          'Kalau kamu tidak bisa menulis penggantinya, kemungkinan besar bagian itu memang belum jelas bagi siapa pun, termasuk kamu.') +
        p('Lakukan juga saat bertukar peran. Ketika kamu yang menerima kalimat “kan sudah jelas”, tahan rasa bodohnya dan jawab dengan keterangan: “Aku mencarinya di menu Pengaturan dan tidak menemukannya.” Kamu sedang memberi pembuatnya sesuatu yang tidak bisa ia peroleh sendiri, yaitu mata yang belum terlatih.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w10-10-kirim-ulang-tanpa-perubahan',
    title: 'Mitos: Kirim Ulang Saja, Nanti Ketemu Peninjau Lain',
    excerpt: 'Mengirim versi yang sama sambil berharap nasib berubah terdengar cerdik. Hitung apa yang kamu pertaruhkan, dan kapan mengirim ulang memang masuk akal.',
    tags: ['App Store', 'Rilis aplikasi'],
    lead: 'Di forum selalu ada yang bersumpah berhasil: ditolak pagi, kirim lagi tanpa mengubah apa pun, sorenya diterima. Kamu melirik tombol kirim dan mulai berhitung.',
    sections: [
      { id: 'terasa', title: 'Kenapa terdengar masuk akal', body:
        p('Mitos ini berdiri di atas pengamatan yang benar. Peninjauan melibatkan manusia, dan manusia bisa melihat hal yang berbeda. Kiriman yang sama kadang memang mendapat hasil yang berbeda. Dari situ orang menyimpulkan bahwa penolakan adalah soal undian.',
          'Kita juga hanya mendengar cerita yang berhasil. Orang yang mengirim ulang tiga kali dan ditolak tiga kali jarang membuat unggahan tentang itu. Akibatnya, jalan pintas ini tampak jauh lebih sering berhasil daripada kenyataannya.',
          'Ditambah lagi, mengirim ulang terasa seperti bertindak. Kamu menekan sesuatu, statusnya berubah, dan rasa gelisah mereda untuk sementara.') },
      { id: 'biaya', title: 'Putaran yang tidak ke mana-mana', body:
        p('Ambil contoh aplikasi laundry kiloan. Peninjau melaporkan bahwa halaman lacak cucian kosong. Kamu tahu halaman itu baru terisi setelah ada pesanan, dan kamu mengirim ulang tanpa perubahan.') +
        cycle('Mengirim versi yang sama', 'Setiap putaran memakan waktu tunggu dan mengembalikanmu ke titik awal.', 'Tidak berubah',
          ['Kirim', 'versi yang sama, tanpa catatan'],
          ['Tunggu', 'pekerjaan lain ikut tertahan'],
          ['Ditinjau', 'orang lain membuka halaman yang sama kosongnya'],
          ['Ditolak', 'temuannya mirip, sabarmu berkurang']) +
        p('Biaya pertama adalah waktu. Biaya kedua lebih halus: kamu berhenti mencari sebab. Setelah dua putaran, yang kamu pikirkan tinggal kapan nasib membaik. Halaman kosongnya sendiri tidak lagi dibicarakan.',
          'Mengirim ulang secara berulang tanpa menanggapi temuan juga tidak menolong nama baikmu. Riwayat pesan antara kamu dan toko tersimpan, dan orang berikutnya bisa membacanya.') +
        p('Hitung juga orang yang ikut menunggu. Pemilik laundry sudah menyiapkan kartu kecil berisi kode unduhan. Setiap putaran kosong membuatnya bertanya lagi, dan kamu menjawab “masih ditinjau” untuk ketiga kalinya. Jawaban itu benar, tetapi menyembunyikan bagian terpenting: tidak ada yang sedang diperbaiki.') },
      { id: 'lolos', title: 'Bagaimana kalau ternyata lolos', body:
        p('Inilah bagian yang jarang dihitung. Misalkan undiannya berpihak kepadamu dan versi itu diterima. Aplikasinya terbit, dan pelanggan laundry pertama membukanya. Ia mengetuk Lacak Cucian, melihat halaman putih, dan mengira aplikasinya rusak.',
          'Peninjau yang bingung menulis email dan memberitahumu tempat ia tersandung. Pelanggan yang bingung menghapus aplikasi dan kembali menelepon. Kamu kehilangan orangnya tanpa pernah tahu sebabnya.',
          'Dilihat dari sini, penolakan itu keterangan gratis dari orang asing yang mau repot menuliskannya. Lolos tanpa memperbaiki berarti membuang keterangan itu, lalu membayarnya lagi lewat ulasan bintang satu.') },
      { id: 'ganti', title: 'Jangan kirim tanpa sesuatu yang baru', body:
        p('Pegang satu aturan: setiap kiriman membawa ' + b('sesuatu yang berbeda') + ' dari kiriman sebelumnya. Yang baru tidak harus kode.') +
        table(['Keadaan setelah diperiksa', 'Yang baru di kiriman berikutnya'],
          ['Temuannya bisa diulangi', 'Perbaikan di aplikasi'],
          ['Fiturnya ada, jalannya berliku', 'Langkah tertulis dan akun berisi data'],
          ['Keterangan toko berlebihan', 'Teks halaman yang disesuaikan'],
          ['Temuannya tidak kamu mengerti', 'Satu pertanyaan spesifik sebelum mengirim'],
          ['Kamu yakin mereka keliru', 'Bukti, lalu balasan atau banding']) +
        p('Untuk laundry tadi, perbaikannya mungkin setengah hari: halaman kosong diberi kalimat “Belum ada cucian. Pesanan pertamamu akan tampil di sini” dan satu contoh status. Peninjau terbantu, pelanggan baru juga.') +
        p('Kebiasaan ini juga membuat catatanmu rapi. Setelah tiga kiriman, kamu bisa membaca deretan perubahan dan melihat temuan mana yang hilang dan mana yang bertahan. Tanpa itu, yang tersisa hanya deretan tanggal dan rasa kesal, dan tidak ada yang bisa kamu pelajari untuk aplikasi berikutnya.') },
      { id: 'benar', title: 'Kapan mengirim ulang memang tepat', body:
        p('Ada beberapa keadaan ketika versi yang sama layak dikirim atau ditinjau lagi:') +
        ul('Server-mu sedang mati saat mereka mencoba, dan sekarang sudah pulih. Jelaskan itu di balasan.',
          'Akun contoh yang kamu berikan salah kata sandi. Aplikasinya tidak berubah, catatannya yang diperbaiki.',
          'Ada izin atau dokumen yang kurang, dan kini sudah kamu lampirkan.',
          'Kamu sudah memeriksa dengan akun baru dan yakin ada kekeliruan. Balas pesannya dengan bukti.') +
        p('Perhatikan kesamaannya. Pada keempat contoh itu ada keterangan baru yang ikut terkirim, sehingga peninjau berikutnya memulai dari tempat yang berbeda. Keberuntungan tidak masuk dalam rencana.') },
      { id: 'tanya', title: 'Satu kalimat sebelum menekan kirim', body:
        p('Lengkapi kalimat ini di catatanmu: “Orang yang membuka kiriman ini akan melihat ___ yang sebelumnya tidak ada.” Kalau titik-titiknya tetap kosong setelah semenit, kamu sedang membeli tiket undian.',
          'Tutup dulu halamannya dan kembali ke temuan. Kemungkinan besar pekerjaan yang kamu hindari lebih kecil daripada satu putaran menunggu lagi.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w10-11-tulis-coret-periksa',
    title: 'Tulis Marahnya, Coret Orangnya, Periksa Faktanya',
    excerpt: 'Latihan empat langkah untuk kritik yang terasa tidak adil: keluarkan kekesalan di tempat aman, saring sampai tinggal fakta, lalu uji sebelum membalas.',
    tags: ['Komunikasi', 'Kebiasaan kerja'],
    lead: 'Menyuruh diri sendiri untuk tenang jarang berhasil. Memberi kekesalan tempat yang aman untuk ditulis jauh lebih mungkin, dan hasil akhirnya bisa dipakai bekerja.',
    sections: [
      { id: 'bahan', title: 'Bahan latihannya', body:
        p('Kita pakai aplikasi bank sampah. Warga menyetor botol dan kardus, petugas menimbang, saldo bertambah. Peninjau toko mengembalikan versinya dengan dua temuan: saldo tidak bisa dicairkan saat dicoba, dan aplikasi meminta lokasi tanpa alasan yang terlihat.',
          'Kamu merasa ini tidak masuk akal. Pencairan memang harus lewat petugas, dan lokasi dipakai untuk mencari pos terdekat. Baik. Buka catatan pribadi. Matikan sambungan ke kotak balasan, tutup tabnya sekalian.') },
      { id: 'tulis', title: 'Langkah 1: tulis versi paling kesal', body:
        p('Tulis tanpa menyunting, lima menit. Jangan memperhalus. Hasilnya mungkin seperti ini:') +
        quote('“Kalian jelas tidak membaca deskripsinya. Pencairan itu lewat petugas, semua warga juga paham. Lokasi ya untuk cari pos, masa begitu saja tidak mengerti? Kami sudah kerja tiga bulan dan ditolak orang yang mencoba dua menit.”') +
        p('Langkah ini punya fungsi praktis. Selama kekesalan masih di kepala, ia menyusup ke setiap kalimat sopan yang kamu tulis. Setelah tumpah di kertas, ia terlihat dan bisa dipisahkan. Pastikan tempatnya benar-benar pribadi. Draf di kotak balasan dan pesan di grup kerja tidak termasuk.') },
      { id: 'coret', title: 'Langkah 2: coret semua yang tentang orangnya', body:
        p('Baca kalimat demi kalimat dan tanyakan: ini tentang aplikasinya, atau tentang seseorang? Coret yang kedua, termasuk kalimat tentang dirimu sendiri.') +
        vs('Draf kesal, setelah dicoret', 'Asal', 'Sisa',
          ['Kalian jelas tidak membaca', '(dicoret)'],
          ['Pencairan itu lewat petugas', 'Pencairan lewat petugas'],
          ['Semua warga juga paham', '(dicoret, dugaan)'],
          ['Lokasi ya untuk cari pos', 'Lokasi untuk mencari pos'],
          ['Kami sudah kerja tiga bulan', '(dicoret)']) +
        p('“Semua warga juga paham” ikut hilang karena kamu belum pernah memeriksanya. Kalimat tentang tiga bulan kerja memang benar, tetapi tidak mengubah apa yang tampak di layar.') },
      { id: 'sisa', title: 'Langkah 3: lihat berapa yang tersisa', body:
        p('Dari lima kalimat, tersisa dua fakta: pencairan lewat petugas, dan lokasi untuk mencari pos. Biasanya memang segini. Satu halaman kemarahan menyusut menjadi satu atau dua butir, dan butir itulah inti masalahnya.',
          'Ubah keduanya menjadi pertanyaan yang bisa dijawab layar:') +
        ol('Apakah warga yang baru mendaftar bisa tahu bahwa pencairan dilakukan lewat petugas?',
          'Apakah saat kotak izin lokasi muncul, warga bisa tahu lokasi itu untuk apa?') +
        p('Bandingkan dengan pertanyaan yang tadi menguasai kepalamu, yaitu “kenapa mereka begitu ceroboh?” Pertanyaan itu tidak punya jawaban yang bisa kamu kerjakan.') +
        p('Kalau yang tersisa lebih dari tiga, periksa lagi. Mungkin ada pendapat yang menyamar sebagai fakta, seperti “alurnya sudah standar”. Ujiannya mudah: bisakah orang asing membuktikannya dengan membuka aplikasi? “Alurnya standar” tidak bisa dibuktikan begitu. “Tombol Cairkan ada di halaman Saldo” bisa.') },
      { id: 'periksa', title: 'Langkah 4: periksa dengan akun baru', body:
        p('Daftar dengan nomor yang belum pernah dipakai, lalu jawab kedua pertanyaan hanya dari yang terlihat. Untuk bank sampah, misalnya, hasilnya begini:') +
        table(['Pertanyaan', 'Yang tampak', 'Keputusan'],
          ['Pencairan', 'Tombol Cairkan abu-abu, tanpa keterangan', 'Tambah teks: “Tunjukkan ke petugas pos”'],
          ['Lokasi', 'Izin muncul di layar pertama, sebelum ada peta', 'Minta saat tombol “Cari pos” ditekan']) +
        p('Dua-duanya ternyata punya dasar. Kalau salah satunya terbukti baik-baik saja, kamu juga untung, sebab sekarang kamu bisa menunjukkannya dengan gambar.',
          'Setelah ini, balasan yang kamu butuhkan hampir menulis dirinya sendiri: apa yang ditemukan, apa yang diubah, di mana melihatnya.') +
        p('Simpan tangkapan layarnya sebelum kamu memperbaiki apa pun. Begitu kodenya berubah, keadaan lama sulit dimunculkan lagi, dan kamu kehilangan pembanding. Gambar itu nanti berguna dua kali, untuk menjelaskan perubahan kepada peninjau dan untuk menunjukkan kepada tim kenapa perbaikannya diperlukan.') },
      { id: 'pakai', title: 'Dipakai di luar toko aplikasi', body:
        p('Urutan yang sama bekerja untuk komentar tajam saat peninjauan kode, ulasan pelanggan, atau catatan dari guru anakmu. Waktunya bisa menyesuaikan. Untuk kritik ringan, langkah satu cukup semenit. Untuk yang benar-benar menyakitkan, simpan semalam di antara langkah dua dan tiga.',
          'Ada satu keadaan ketika cara ini jangan dipakai: kritik yang isinya hinaan pribadi atau ancaman. Setelah dicoret, tidak ada fakta yang tersisa. Itu jawabannya. Kamu tidak berutang balasan, dan kamu boleh meminta bantuan orang yang berwenang.') +
        checks('Sebelum membuka kotak balasan',
          'Versi kesal ditulis di tempat yang tidak bisa terkirim',
          'Kalimat tentang orang sudah dicoret semua',
          'Sisanya sudah menjadi pertanyaan yang bisa diuji',
          'Aku memeriksanya dengan akun baru',
          'Aku tahu mana yang kuperbaiki dan mana yang kujelaskan') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w10-12-balasan-yang-tidak-jadi-dikirim',
    title: 'Balasan yang Untung Tidak Jadi Kamu Kirim',
    excerpt: 'Draf pedas yang batal terkirim adalah bahan belajar yang bagus. Buka lagi, cari apa yang menghentikanmu, dan temukan bagian kritik yang ternyata benar.',
    tags: ['Refleksi', 'Umpan balik'],
    lead: 'Di folder draf, di catatan HP, atau hanya di ingatan, hampir setiap orang menyimpan satu balasan tajam yang batal dikirim. Sekarang waktu yang baik untuk membacanya lagi.',
    sections: [
      { id: 'cari', title: 'Temukan drafnya', body:
        p('Pilih yang sudah cukup lama sehingga dadamu tidak lagi panas. Mungkin balasan untuk rekan yang mencoret separuh desainmu, untuk pembeli yang memberi bintang dua, atau untuk pengurus lingkungan yang mempertanyakan laporan kas.',
          'Kalau teksnya masih ada, baca sekali tanpa menyunting. Kalau sudah hilang, tulis ulang satu kalimat yang paling kamu ingat. Kalimat yang paling diingat biasanya yang paling ingin kamu kirim, dan itu sudah cukup sebagai bahan.') +
        chat('Contoh dari meja kasir', 'Contoh rekaan. Lihat betapa sedikit yang sebenarnya dikatakan pembeli.',
          { who: 'Pembeli', text: 'Struknya tidak terbaca, tulisannya pudar.' },
          { who: 'Kamu (draf)', text: 'Baru kali ini ada yang komplain. Mungkin disimpannya kena panas ya, Kak.', me: true }) },
      { id: 'henti', title: 'Apa yang menghentikanmu?', body:
        p('Ini pertanyaan terpenting, karena jawabannya bisa kamu pasang dengan sengaja lain kali.') +
        ul(b('Terpotong keadaan.') + ' Baterai habis, anak memanggil, rapat dimulai. Berarti jeda beberapa menit saja sudah cukup mengubah pikiranmu. Kamu bisa membuat jeda itu tanpa menunggu kebetulan.',
          b('Terbayang pembacanya.') + ' Kamu tiba-tiba melihat orang sungguhan di ujung sana. Rem terkuatmu adalah wajah, jadi membayangkan penerima layak dijadikan kebiasaan.',
          b('Seseorang membaca lebih dulu.') + ' Kamu punya teman yang jujur. Tanyakan apakah ia bersedia menjadi pembaca pertama lagi.',
          b('Takut akibatnya.') + ' Kamu menahan diri karena posisi, belum karena isi. Periksa apakah kepada orang yang lebih lemah kedudukannya kamu juga menahan diri.') +
        p('Jawaban terakhir kadang tidak nyaman. Banyak orang sangat sabar kepada klien dan jauh lebih ketus kepada pegawai magang, padahal kesalahannya setara.') +
        p('Kalau kamu tidak ingat apa yang menghentikanmu, itu juga petunjuk. Artinya kamu selamat karena kebetulan, dan kebetulan tidak bisa dijadwalkan. Beri perhatian lebih pada langkah terakhir nanti.') },
      { id: 'benar', title: 'Apa yang ternyata benar?', body:
        p('Sekarang lihat kritiknya, terpisah dari caranya disampaikan. Letakkan di peta ini.') +
        quad('Isi dan cara penyampaian', 'Kotak yang disorot paling sering kamu tolak mentah-mentah, padahal ada yang bisa dipakai.',
          ['Isinya keliru', 'Isinya benar'], ['Caranya kasar', 'Caranya baik'],
          [['Lepaskan', 'Tidak ada yang perlu dikerjakan'], ['Ambil isinya', 'Abaikan nadanya'], ['Jelaskan', 'Ia mau mendengar'], ['Berterima kasih', 'Lalu perbaiki']], 1) +
        p('Pada contoh struk, isinya benar. Tulisan memang pudar, entah karena panas atau tinta. Pembeli tetap butuh bukti beli yang terbaca. Draf tadi menjawab pertanyaan “salah siapa”, sementara ia hanya memerlukan struk baru.',
          'Kalau kritikmu jatuh di kotak “keliru”, jangan buru-buru puas. Tanyakan satu hal lagi: apa yang membuatnya sampai mengira begitu? Kekeliruan yang rapi sering berawal dari keterangan yang memang kurang.') +
        p('Kadang isinya hanya benar sebagian, dan itu yang paling sulit diakui. Rekan yang berkata “desainmu membingungkan” mungkin keliru soal warnanya dan tepat soal urutannya. Pisahkan menjadi dua kalimat, lalu tandai masing-masing. Kamu boleh menolak separuh kritik tanpa harus membuang semuanya.') },
      { id: 'andai', title: 'Bayangkan draf itu terkirim', body:
        p('Teruskan ceritanya tiga langkah ke depan. Apa balasan yang mungkin datang? Apa yang kemudian harus kamu tulis? Di mana percakapan itu berakhir?') +
        table(['Kalau bayanganmu…', 'Kemungkinan artinya'],
          ['Berakhir dengan permintaan maafmu', 'Isinya memang tidak bisa dipertahankan'],
          ['Berakhir dengan diam-diaman', 'Hubungannya lebih berharga dari pokok soalnya'],
          ['Orangnya mengerti dan setuju', 'Mungkin ada pesan penting yang belum pernah kamu sampaikan']) +
        p('Baris ketiga layak diperhatikan. Tidak semua balasan yang ditahan adalah kemenangan. Ada yang ditahan karena takut, dan masalahnya terus berulang sampai hari ini. Kalau drafmu termasuk jenis itu, yang perlu dibuang hanya sengatannya. Isinya masih menunggu untuk disampaikan dengan cara yang lebih baik.') +
        p('Bandingkan pula dengan satu balasan pedas yang pernah benar-benar terkirim. Di mana hubungan itu sekarang? Banyak yang pulih, sebagian tidak. Biasanya yang tertinggal di ingatan orang adalah satu kata yang paling tajam, sementara pokok persoalannya sudah lama dilupakan kedua pihak.') },
      { id: 'langkah', title: 'Satu langkah untuk kritik berikutnya', body:
        p('Pilih satu pengaman yang cocok dengan jawabanmu tadi, dan pasang sekarang:') +
        ul('Rem terbaikmu adalah jeda: aktifkan fitur batal kirim di emailmu dengan waktu tunggu terpanjang.',
          'Rem terbaikmu adalah wajah: tulis nama penerima dan satu kesulitannya di baris paling atas sebelum menulis balasan.',
          'Rem terbaikmu adalah teman: minta izin hari ini kepada satu orang untuk mengirimkan draf saat kamu kesal.',
          'Kamu menahan sesuatu yang penting: tulis ulang draf lama itu menjadi tiga kalimat berisi kejadian, akibat, dan permintaan.') +
        p('Setelah itu, hapus draf lamanya kalau kamu mau. Tugasnya sudah selesai. Ia pernah menampung kekesalanmu, dan sekarang ia sudah memberi tahu cara kerjamu saat merasa diserang.') },
    ],
  },
];
