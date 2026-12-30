import { p, ul, ol, b, quote, table, vs, checks, story, screens, iceberg, dots, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w17-01-saat-bug-langka-akhirnya-muncul',
    title: 'Saat Bug Langka Akhirnya Muncul di Depan Matamu',
    excerpt: 'Puluhan percobaan berjalan normal, lalu satu kali hasilnya salah dan kamu tidak tahu kenapa. Begini cara berburu supaya momen itu tidak terbuang.',
    tags: ['Debugging', 'Pengujian'],
    lead: 'Menunggu bug yang jarang muncul itu melelahkan. Yang lebih menyakitkan adalah ketika ia datang, lewat begitu saja, dan kamu tidak punya bekal apa pun untuk memanggilnya kembali.',
    sections: [
      { id: 'laporan', title: 'Laporan yang tidak mau dibuktikan', body:
        p('Seorang penumpang menelepon loket. Ia membeli tiket bus lewat aplikasi, memilih kursi 7 di dekat jendela, dan tiketnya tertulis kursi 11. Ia yakin betul sudah memilih kursi 7. Laporan itu sampai kepadamu, lengkap dengan nada kesalnya.',
          'Kamu membuka aplikasi dan membeli tiket percobaan. Kursi 7, bayar, tiketnya kursi 7. Kamu coba kursi 3, lalu kursi 20. Semuanya benar. Setelah setengah hari, ada tiga puluh enam percobaan yang patuh dan satu dugaan yang makin menggoda: mungkin penumpangnya salah tekan.',
          'Lalu di percobaan ketiga puluh tujuh, saat pikiranmu sudah melayang ke makan siang, layar menampilkan kursi 11. Kamu tadi memilih kursi 7. Bugnya nyata, dan ia lewat persis ketika kamu berhenti memperhatikan.') },
      { id: 'dua-kabar', title: 'Satu kemunculan membawa dua kabar', body:
        p('Kabar pertama melegakan. Penumpang itu benar, dan kamu bisa berhenti meragukannya. Keberadaan bug cukup dibuktikan dengan satu kejadian. Tiga puluh enam hasil normal sebelumnya tidak membatalkan apa pun.',
          'Kabar kedua kurang enak: kamu belum bisa mengulangnya. Kamu tahu hasilnya salah, sedangkan jalan menuju hasil itu sudah menguap. Coba tanya dirimu apa yang berbeda pada percobaan tadi. Jawaban jujurnya hampir selalu “tidak ada”, karena rasanya memang tidak ada.',
          'Padahal komputer tidak punya suasana hati. Kalau hasilnya berbeda, ' + b('sesuatu di percobaan itu berbeda') + ', dan kamu tidak menyadarinya. Seluruh pekerjaan berburu bug langka berputar di sekitar satu tujuan: membuat perbedaan yang tidak disadari itu meninggalkan jejak.') },
      { id: 'putaran', title: 'Berburu sebagai putaran', body:
        p('Banyak orang berburu dengan cara menekan tombol berulang kali sambil berharap. Cara itu kadang berhasil, tetapi setiap percobaan yang gagal memunculkan bug tidak mengajarkan apa-apa. Putaran berikut membuat percobaan yang “normal” pun tetap berguna.') +
        cycle('Putaran berburu bug langka', 'Percobaan yang hasilnya normal tetap mengisi catatan: ia mencoret satu kemungkinan.', 'Buru',
          ['Rekam', 'Nyalakan perekam sebelum menyentuh apa pun.'],
          ['Tiru', 'Pakai data dan perangkat semirip mungkin dengan pelapor.'],
          ['Ubah satu', 'Ganti satu hal saja dari percobaan sebelumnya.'],
          ['Catat', 'Tulis apa yang diubah dan apa hasilnya.'],
          ['Baca', 'Lihat catatan, lalu pilih perubahan berikutnya.']) +
        p('Bagian “tiru” paling sering dilewati. Bus percobaanmu mungkin punya sepuluh kursi dan tidak ada pembeli lain. Bus si penumpang berisi empat puluh kursi, dibeli dua hari sebelum libur panjang, ketika banyak orang memilih kursi pada menit yang sama. Kalau duniamu terlalu rapi, bugnya tidak punya alasan untuk muncul.') },
      { id: 'tiga-puluh-enam', title: 'Apa arti tiga puluh enam hasil normal', body:
        p('Jawabannya bergantung pada catatanmu. Kalau yang tersimpan hanya hitungan, kamu tahu bahwa aplikasi berjalan pada jalan yang kamu lewati, entah jalan yang mana. Kalau setiap percobaan punya keterangan, kamu memegang daftar hal yang sudah tidak perlu dicurigai.') +
        table(['Yang diubah', 'Hasil', 'Pelajaran'],
          ['Nomor kursi', 'Normal', 'Tidak terikat pada kursi tertentu'],
          ['Cara bayar', 'Normal', 'Pembayaran bisa dicurigai belakangan'],
          ['Ganti bus setelah memilih kursi', 'Kursi 11', 'Ada pilihan lama yang terbawa']) +
        p('Pada contoh ini, tabelnya langsung menunjuk ke sebuah gerakan. Sebelum membayar, kamu sempat pindah ke jadwal bus lain lalu kembali. Gerakan itu terasa seperti melihat-lihat, jadi kamu tidak menganggapnya sebagai langkah. Penumpang itu mungkin melakukan hal yang sama ketika membandingkan jam berangkat, dan ia pun tidak akan menyebutkannya di telepon.') },
      { id: 'jangan-perbaiki', title: 'Tahan tangan dari kode', body:
        p('Begitu bug terlihat, ada dorongan untuk segera membuka kode dan membetulkan baris yang tampak mencurigakan. Tahan sebentar. Kalau kamu mengubah kode sebelum bisa mengulang bugnya, kamu kehilangan cara membuktikan perbaikan. Bug yang muncul sekali dari tiga puluh tujuh percobaan akan terlihat “sembuh” oleh perubahan apa saja, termasuk perubahan yang tidak ada hubungannya.',
          'Membaca kode tentu boleh. Bacaan sering memberi dugaan bagus tentang apa yang perlu diubah pada percobaan berikutnya. Yang ditunda hanyalah penulisan perbaikannya.') },
      { id: 'batas', title: 'Kapan kamu tidak perlu berburu', body:
        p('Ada jalan yang lebih pendek kalau sistem sudah mencatat kesalahannya. Catatan error yang menunjuk baris tertentu bernilai lebih tinggi daripada lima puluh percobaan tangan, jadi periksa itu lebih dulu.',
          'Kalau bugnya sedang merugikan banyak orang, hentikan kerugiannya terlebih dahulu. Pada contoh tiket bus, loket bisa mengonfirmasi nomor kursi secara manual sampai penyebabnya jelas.',
          'Di luar dua keadaan itu, berburu layak dilakukan dengan tenang. Mulailah hari dengan perekam menyala dan catatan yang siap diisi. Bug langka tidak bisa kamu jadwalkan, tetapi kamu bisa memastikan bahwa kedatangannya yang berikut tidak sia-sia.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w17-02-bugnya-muncul-jangan-sentuh-apa-pun',
    title: 'Bugnya Muncul! Jangan Sentuh Apa Pun Dulu',
    excerpt: 'Layar akhirnya menampilkan hasil yang salah. Refleks pertamamu mungkin menghapus buktinya. Ini yang perlu dilakukan dalam sepuluh menit setelahnya.',
    tags: ['Debugging', 'Kebiasaan kerja'],
    lead: 'Kamu sudah mencoba sejak pagi, dan sekarang nama yang salah itu ada di layar. Jempolmu mulai bergerak ke tombol muat ulang. Berhenti di situ.',
    sections: [
      { id: 'detik', title: 'Detik ketika semuanya berubah', body:
        p('Sore di ruang guru. Kamu sedang mencoba aplikasi absensi karena ada laporan bahwa siswa kelas 8A tercatat hadir di kelas 8B. Tiga puluhan percobaan berjalan mulus, sampai tubuhmu bekerja otomatis: buka kelas, tandai hadir, simpan, tutup. Kemudian layar menulis “Kehadiran 8B tersimpan”, padahal kamu yakin membuka 8A.',
          'Reaksi yang wajar adalah tidak percaya. Kamu ingin memastikan dengan menutup halaman, membukanya lagi, atau menekan simpan sekali lagi. Ketiganya terasa seperti memeriksa. Ketiganya juga berpeluang menghapus keadaan yang baru saja kamu tunggu berjam-jam.') },
      { id: 'terjadi', title: 'Apa yang tersimpan di layar itu', body:
        p('Halaman yang salah masih menyimpan banyak hal: kelas yang menurut aplikasi sedang dibuka, pilihan yang belum dibersihkan, permintaan terakhir yang dikirim ke server, juga urutan halaman yang kamu lewati. Semuanya tinggal di memori. Sekali halaman dimuat ulang, sebagian besar kembali ke kondisi awal.') +
        iceberg('Layar yang salah kelas', 'Selama halaman tidak ditutup, bagian bawah masih bisa diperiksa.', '“Kehadiran 8B tersimpan”',
          'Kelas yang dianggap aktif oleh aplikasi', 'Permintaan terakhir ke server', 'Riwayat halaman yang baru dilewati', 'Jam persis kejadiannya') +
        p('Jadi anggap layar itu seperti dapur setelah masakan gosong. Kalau langsung dicuci, kamu tidak akan tahu apinya terlalu besar atau pancinya terlalu tipis.') },
      { id: 'tanda', title: 'Tanda kamu hampir merusak buktinya', body:
        p('Beberapa pikiran biasanya lewat dalam lima detik pertama. Kenali mereka sebagai tanda untuk mengangkat tangan dari layar:') +
        ul('“Coba sekali lagi, benar tidak?” Percobaan kedua menimpa keadaan percobaan pertama.',
          '“Mungkin aku salah pencet.” Bisa jadi. Itu pun perlu bukti, dan buktinya ada di layar yang sama.',
          '“Muat ulang dulu, siapa tahu cuma tampilan.” Justru perbedaan antara tampilan dan data itulah yang ingin kamu ketahui.',
          '“Aku ingat kok langkahnya.” Ingatanmu masih segar, dan tetap berlubang di bagian yang terasa sepele.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Mengamankan satu kejadian', 'Waktunya perkiraan. Yang penting: amankan dulu, menafsirkan belakangan.',
          { at: 'Menit 0–1', title: 'Angkat tangan', text: 'Jangan muat ulang, jangan kembali, jangan kunci layar terlalu lama.' },
          { at: 'Menit 1–3', title: 'Ambil gambar utuh', text: 'Tangkap seluruh layar beserta jam. Hentikan dan simpan rekaman kalau ada.' },
          { at: 'Menit 3–5', title: 'Tulis mundur', text: 'Mulai dari sentuhan terakhir, lalu yang sebelumnya, sejauh yang kamu ingat.', tag: 'mundur' },
          { at: 'Menit 5–8', title: 'Lihat dari sisi lain', text: 'Buka data yang tersimpan lewat perangkat berbeda. Catat log pada jam itu.' },
          { at: 'Menit 8–10', title: 'Baru mencoba lagi', text: 'Ulangi persis seperti catatanmu, dengan perekam menyala.', mood: 'up' }) +
        p('Menulis mundur terdengar ganjil, tetapi ada gunanya. Saat bercerita dari awal, kamu cenderung menuturkan alur resmi: buka, tandai, simpan. Saat mundur, kamu terpaksa bertanya “sebelum ini aku menyentuh apa?”, dan jawaban yang tidak resmi lebih mudah keluar. Tulis juga yang kamu ragukan, dengan tanda tanya di belakangnya. “Sempat buka notifikasi?” lebih berguna daripada baris yang kosong.',
          'Melihat dari perangkat lain juga membedakan dua masalah. Kalau di perangkat lain data benar-benar masuk ke 8B, yang rusak adalah penyimpanannya. Kalau datanya masuk ke 8A dan hanya tulisannya keliru, kamu berhadapan dengan masalah tampilan yang jauh lebih ringan.') },
      { id: 'tanpa-rekaman', title: 'Kalau ternyata tidak ada rekaman', body:
        p('Ini sering terjadi, dan masih bisa ditolong. Catatan server biasanya menyimpan permintaan beserta jamnya. Riwayat peramban menyimpan halaman yang kamu buka. Kalau alat pengembang sedang terbuka di peramban, daftar permintaan jaringan mungkin masih ada di sana.',
          'Minta juga orang yang duduk di dekatmu untuk menceritakan apa yang ia lihat, sebelum kamu menceritakan versimu. Ia mungkin memperhatikan bahwa kamu sempat menerima telepon atau berpindah aplikasi, dua hal yang bagimu terasa seperti jeda dan bagi aplikasi adalah peristiwa.',
          'Kirim juga satu pesan pendek ke rekanmu, selagi masih segar:') +
        quote('“Kejadian salah kelas baru muncul, 15.42, data latihan. Aku memilih 8A, tersimpan 8B. Layarnya masih kubiarkan terbuka. Tangkapan layar dan jam kejadian sudah ada di tiket.”') +
        p('Pesan itu membuat kejadiannya menjadi fakta bersama. Besok, ketika percobaan kembali normal, tidak ada yang bisa berkata bahwa kamu salah lihat, termasuk dirimu sendiri.') },
      { id: 'kecuali', title: 'Saat bukti harus mengalah', body:
        p('Kalau kejadiannya ada di data sungguhan, keselamatan data didahulukan. Bayangkan seratus siswa yang tercatat bolos dan orang tuanya sebentar lagi menerima pesan otomatis. Itu alasan yang cukup untuk segera menghentikan pengiriman. Ambil satu tangkapan layar, lalu bertindak.',
          'Di lingkungan percobaan, tidak ada yang terburu-buru. Sepuluh menit diam di depan layar yang salah bisa menghemat satu hari penuh untuk memanggilnya kembali.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w17-03-rekam-dulu-baru-mencoba',
    title: 'Rekam Dulu, Baru Mencoba',
    excerpt: 'Bukti dari kejadian langka hanya ada kalau alat perekamnya sudah menyala sebelum kejadian. Kenapa urutan ini penting, dan kapan ia justru mengganggu.',
    tags: ['Debugging', 'Observability'],
    lead: 'Kamera di dasbor mobil merekam berjam-jam jalanan yang membosankan. Tidak ada yang menontonnya, sampai suatu hari ada satu menit yang sangat penting.',
    sections: [
      { id: 'prinsip', title: 'Perekam tidak bisa dinyalakan mundur', body:
        p('Kejadian yang sering bisa kamu amati kapan saja. Kalau sebuah tombol selalu salah, tekan lagi dan lihat. Kejadian yang langka tidak memberi kemewahan itu. Saat kamu sadar ia sedang terjadi, bagian terpentingnya, yaitu langkah menuju ke sana, sudah lewat.',
          'Dari situ lahir prinsip yang sederhana: ' + b('semakin jarang sebuah kejadian, semakin awal perekamnya harus menyala.') + ' Menyalakannya setelah kejadian pertama berarti kamu menunggu kejadian kedua dari nol.',
          'Ada satu akibat yang sering terlewat. Keputusan merekam harus dibuat saat kamu belum punya alasan yang jelas untuk melakukannya. Itulah kenapa ia lebih cocok dijadikan kebiasaan daripada dipikirkan ulang setiap kali.') },
      { id: 'hitungan', title: 'Kenapa perbandingannya selalu menguntungkan', body:
        p('Biaya merekam bersifat kecil dan pasti: sedikit ruang simpan, satu ketukan tambahan, beberapa rekaman yang harus dihapus. Biaya tidak merekam jarang muncul, tetapi besar. Misalnya sebuah bug muncul rata-rata sekali dalam empat puluh percobaan dan satu percobaan memakan dua menit. Kehilangan satu kemunculan berarti membayar lagi rata-rata delapan puluh menit, dan bisa jauh lebih lama kalau sedang sial.') +
        dots('Harga dari dua pilihan', 'Titik hanya membandingkan berat ringan, tanpa pengukuran.',
          ['Merekam semua percobaan', 1, 'Sedikit ruang simpan dan satu ketukan.'],
          ['Menghapus rekaman biasa', 1, 'Beberapa detik di akhir sesi.'],
          ['Mengandalkan ingatan', 3, 'Murah di awal, mahal saat ada langkah yang lupa.'],
          ['Menunggu kemunculan ulang', 5, 'Tidak ada yang tahu berapa lama.']) +
        p('Karena biayanya timpang, kamu tidak perlu yakin bahwa bugnya akan muncul hari ini. Kemungkinan kecil pun sudah membuat perekaman layak dilakukan.') },
      { id: 'jenis', title: 'Rekaman tidak selalu berupa video', body:
        p('Ambil contoh aplikasi kasir di warung. Sesekali satu barang terhitung dua kali, padahal pembeli hanya mengambil satu. Ada beberapa lapisan yang bisa direkam, dan masing-masing menjawab pertanyaan berbeda.') +
        table(['Lapisan', 'Menjawab', 'Contoh di kasir'],
          ['Video layar', 'Apa yang disentuh?', 'Tombol tambah hanya ditekan sekali'],
          ['Permintaan jaringan', 'Apa yang dikirim?', 'Satu ketukan, dua permintaan'],
          ['Log aplikasi', 'Apa yang diputuskan kode?', 'Barang yang sama dihitung sebagai baris baru'],
          ['Isi data', 'Apa yang akhirnya tersimpan?', 'Dua baris dengan jam identik']) +
        p('Video paling mudah dimulai dan paling dekat dengan pengalaman pemakai. Log lebih berguna untuk kejadian yang tidak terlihat di layar. Kalau kejadiannya hanya muncul di tangan pelanggan, log hampir selalu menjadi satu-satunya perekam yang realistis, dan ia harus dipasang jauh sebelum kamu membutuhkannya.') },
      { id: 'domain-lain', title: 'Prinsip yang sama di rumah sakit', body:
        p('Seseorang merasa jantungnya kadang berdebar tidak teratur. Ia datang ke dokter, diperiksa beberapa menit, dan hasilnya normal. Dokter bisa saja meminta pasien memakai alat perekam irama jantung selama sehari atau lebih, sambil menulis jam ketika gejala terasa. Alat itu merekam banyak jam yang biasa demi menangkap menit yang tidak biasa.',
          'Perhatikan bagian catatannya. Rekaman panjang tanpa penanda sulit dibaca. Jam yang ditulis pasien membuat dokter tahu harus melihat ke mana. Hal yang sama berlaku untuk rekaman layar dua jam: tulis menit kejadiannya begitu bug muncul, atau ucapkan saja keras-keras kalau mikrofonmu menyala.') },
      { id: 'retak', title: 'Kapan merekam justru menyulitkan', body:
        p('Prinsip ini punya beberapa tepi yang perlu diketahui sebelum kamu merekam segalanya.') +
        ul(b('Perekam mengubah yang direkam.') + ' Log tambahan dan perekam layar memakan tenaga perangkat. Untuk bug yang bergantung pada selisih waktu sangat tipis, tambahan jeda kecil bisa membuatnya berhenti muncul. Kalau itu terjadi, kamu justru mendapat petunjuk bahwa waktulah yang perlu dicurigai.',
          b('Rekaman berisi data orang.') + ' Nama, nomor telepon, dan saldo ikut terekam. Pakai data latihan, dan jangan pernah menulis kata sandi atau kode OTP ke dalam log.',
          b('Terlalu banyak sama dengan tidak ada.') + ' Log yang mencatat segala hal tanpa jam dan tanda pengenal hanya memindahkan pekerjaan mencari ke tempat lain.',
          b('Ruang simpan terbatas.') + ' Atur supaya rekaman lama terhapus sendiri, seperti kamera dasbor yang menimpa hari-hari biasa.') +
        p('Kalau kamu curiga perekamnya memengaruhi bug, kurangi satu lapisan. Matikan video dan sisakan log singkat, lalu bandingkan. Kalau bugnya hanya hidup tanpa perekam, kumpulkan catatan di memori dan tulis semuanya sekaligus di akhir, supaya jedanya tidak ikut mengganggu. Ingat risikonya: kalau aplikasinya mati mendadak, catatan di memori ikut hilang.') },
      { id: 'pakai', title: 'Memulainya tanpa menambah beban', body:
        p('Jadikan perekaman bagian dari membuka sesi, seperti menyalakan lampu sebelum mulai bekerja. Nyalakan perekam, sebutkan data yang dipakai, baru sentuh aplikasinya. Di akhir sesi, hapus rekaman yang tidak menunjukkan apa pun.',
          'Untuk fitur yang sudah dipakai orang, pikirkan pertanyaan yang akan kamu ajukan kalau besok ada laporan aneh. “Siapa menekan apa, kapan, dan sistem memutuskan apa?” Kalau hari ini tidak ada catatan yang bisa menjawabnya, di sanalah perekam berikutnya perlu dipasang. Pertanyaan ini paling enak dijawab saat fiturnya masih ditulis, ketika kamu masih hafal keputusan apa saja yang diambil kode di setiap cabang.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w17-04-mitos-sudah-dicoba-puluhan-kali',
    title: 'Mitos: “Sudah Dicoba Puluhan Kali, Berarti Aman”',
    excerpt: 'Empat puluh percobaan sukses terdengar meyakinkan. Kalau semuanya melewati jalan yang sama, yang terbukti hanya satu jalan itu. Ini cara menghitungnya.',
    tags: ['Pengujian', 'Cara berpikir'],
    lead: 'Angka besar punya daya tenang yang aneh. “Sudah kucoba empat puluh kali” membuat ruangan diam, walaupun belum ada yang bertanya empat puluh kali apa.',
    sections: [
      { id: 'terasa', title: 'Kenapa terasa masuk akal', body:
        p('Dalam hidup sehari-hari, pengulangan memang membangun kepercayaan. Motor yang menyala setiap pagi selama setahun pantas dianggap sehat. Warung yang tidak pernah salah kembalian layak dipercaya. Wajar kalau kamu membawa perasaan yang sama ke aplikasi.',
          'Ada satu beda penting. Motor itu dipakai pada pagi yang dingin, siang yang terik, jalan menanjak, dan bensin yang hampir habis. Pengalamannya beragam tanpa kamu rencanakan. Empat puluh percobaan di meja kerja biasanya dilakukan oleh orang yang sama, di perangkat yang sama, dengan data yang sama, dalam satu jam.',
          'Angka percobaannya sama besar, ragamnya jauh berbeda. Rasa aman yang kamu rasakan berasal dari jumlah, padahal yang seharusnya memberi rasa aman adalah banyaknya keadaan yang sudah dilewati.') },
      { id: 'hitungan', title: 'Hitungan untuk bug yang jarang', body:
        p('Anggap setiap percobaan punya peluang yang sama dan terpisah untuk memunculkan bug. Kalau bugnya rata-rata muncul sekali dalam empat puluh kali, peluang kamu tidak melihatnya sama sekali dalam empat puluh percobaan adalah 39/40 dikalikan dengan dirinya sendiri empat puluh kali. Hasilnya sekitar 36%.',
          'Jadi lebih dari sepertiga orang yang rajin mencoba empat puluh kali akan pulang dengan kesimpulan “aman”, padahal bugnya ada. Untuk bug yang muncul sekali dalam seratus kali, angkanya sekitar 67%.') +
        table(['Bug muncul rata-rata', 'Peluang lolos dari 40 percobaan'],
          ['1 dari 10 kali', 'Sekitar 1,5%'],
          ['1 dari 40 kali', 'Sekitar 36%'],
          ['1 dari 100 kali', 'Sekitar 67%']) +
        p('Itu pun hitungan yang murah hati. Ia menganggap pemicu bug punya kesempatan muncul di setiap percobaan. Kalau pemicunya tidak pernah ada di mejamu, peluang menemukannya nol, entah kamu mencoba empat puluh atau empat ribu kali. Peluang per percobaan bisa kamu naikkan dengan mendekati keadaan pelapor, dan itu jauh lebih murah daripada menambah jumlah percobaan.') },
      { id: 'contoh', title: 'Empat puluh peminjaman yang sama', body:
        p('Lihat contoh aplikasi perpustakaan. Ada laporan bahwa tanggal pengembalian kadang mundur ke bulan lalu. Kamu meminjam satu buku, memeriksa tanggalnya, mengembalikan, lalu mengulang. Empat puluh kali benar.',
          'Semua percobaan itu dilakukan hari Selasa, oleh anggota biasa, untuk satu buku, dengan masa pinjam tujuh hari. Pelapornya meminjam pada tanggal 28, sebagai guru dengan masa pinjam tiga puluh hari. Jalan yang ia lewati belum pernah kamu injak satu kali pun.') +
        vs('Dua cara menghabiskan sepuluh percobaan', 'Diulang', 'Divariasikan',
          ['Satu anggota', 'Anggota biasa, guru, anggota yang kena denda'],
          ['Tanggal hari ini', 'Awal bulan, akhir bulan, akhir tahun'],
          ['Satu buku', 'Satu, tiga, dan jumlah paling banyak'],
          ['HP sendiri', 'HP lama dan jam yang disetel berbeda']) +
        p('Sepuluh percobaan di kolom kanan memberi lebih banyak kabar daripada seratus di kolom kiri, karena setiap percobaan menanyakan hal baru.') },
      { id: 'biaya', title: 'Harga yang dibayar', body:
        p('Kerugian pertama menimpa pelapor. Angka empat puluh dipakai untuk menyimpulkan bahwa ia keliru, dan lain kali ia tidak melapor.',
          'Kerugian kedua menimpa kamu. Percobaan yang diulang terasa seperti kerja keras, sehingga kamu lelah sebelum menyentuh kemungkinan yang sebenarnya. Setelah empat puluh kali, mengusulkan percobaan yang keempat puluh satu butuh keberanian, sekalipun yang satu itu berbeda.',
          'Kerugian ketiga muncul di tiket. Kalimat “sudah dicoba berkali-kali, normal” menutup pintu bagi orang berikutnya tanpa memberi tahu pintu mana yang sebetulnya sudah dibuka. Orang itu akan mengulang empat puluh percobaan yang sama, lalu menulis kalimat yang sama.') },
      { id: 'benar', title: 'Kapan pengulangan memang berguna', body:
        p('Mitos ini punya sisi yang benar. Mengulang langkah yang sama berguna ketika yang kamu curigai adalah waktu atau tabrakan: dua permintaan yang datang hampir bersamaan, jaringan yang kadang lambat, memori yang bocor perlahan. Pada kasus seperti itu isi langkahnya sama, tetapi kondisi di sekitarnya berubah sendiri.',
          'Pengulangan juga masuk akal setelah kamu tahu cara memunculkan bug dan ingin memastikan perbaikannya. Kalau sebelumnya lima dari lima percobaan gagal, lalu sesudah perbaikan dua puluh kali lolos, angka itu bermakna. Kamu punya pembanding.',
          'Kalau memang perlu ratusan pengulangan, serahkan ke skrip. Tangan manusia lebih berharga untuk memikirkan variasi.') },
      { id: 'ganti', title: 'Kalimat pengganti', body:
        p('Setiap kali hendak menyebut jumlah percobaan, sebutkan juga keragamannya. ' + b('“Sepuluh percobaan, tiga jenis anggota, dua tanggal, satu perangkat”') + ' jauh lebih jujur daripada “sudah puluhan kali”.',
          'Kalimat semacam itu langsung memperlihatkan lubangnya. Siapa pun yang membacanya akan berkata, “Perangkatnya baru satu, ya?” Dari situ percobaan berikutnya sudah punya arah.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w17-05-tabel-percobaan-bug-kadang-muncul',
    title: 'Membuat Tabel Percobaan untuk Bug yang Kadang Muncul',
    excerpt: 'Garis hitungan hanya memberi tahu berapa kali kamu mencoba. Tabel empat kolom memberi tahu ke mana harus mencari. Ini contoh lengkap dan templatnya.',
    tags: ['Debugging', 'Dokumentasi'],
    lead: 'Setelah percobaan kelima belas, semua terasa sama dan kepalamu mulai mengarang. Selembar tabel sederhana akan mengingat bagian yang sudah tidak sanggup kamu ingat.',
    sections: [
      { id: 'kasus', title: 'Kasus: ongkos ojek yang mendadak nol', body:
        p('Kita pakai satu contoh sampai selesai. Beberapa penumpang aplikasi ojek melihat ongkos Rp0 sebelum memesan. Sebagian besar perjalanan normal. Pengemudi yang menerima pesanan itu bingung, dan layanan pelanggan harus menghitung ulang secara manual.',
          'Kamu punya waktu satu jam untuk mempersempit penyebabnya. Perbaikannya boleh menunggu. Hasil yang dicari adalah langkah yang memunculkan ongkos nol setiap kali diikuti, supaya siapa pun di tim bisa melihatnya sendiri.',
          'Sebelum menyentuh aplikasi, baca dulu laporannya sekali lagi dan garis bawahi keterangan yang bisa dijadikan variasi: jam, jarak, cara bayar, jenis HP, voucher. Lima kata itu adalah bahan baris-baris pertamamu. Tanpa bahan, kamu akan mengubah hal yang mudah diubah, padahal belum tentu berhubungan.') },
      { id: 'kolom', title: 'Langkah 1: siapkan empat kolom dan satu baris awal', body:
        p('Buat tabel di kertas atau lembar kerja dengan kolom nomor beserta jam, data, langkah, dan hasil. Jam perlu ditulis karena nanti kamu akan mencocokkannya dengan log server.',
          'Baris pertama adalah ' + b('baris dasar') + ': perjalanan paling biasa yang kamu yakin berjalan benar. Semua baris berikutnya dibandingkan dengan baris ini. Untuk ojek, baris dasarnya adalah dari rumah ke stasiun, bayar tunai, tanpa voucher, sinyal bagus.',
          'Jalankan baris dasar sekali lagi di tengah sesi. Kalau hasilnya tiba-tiba berubah, ada sesuatu di sekitarmu yang ikut bergeser, misalnya tarif jam sibuk atau versi baru yang baru saja dipasang orang lain. Perbandinganmu perlu diperbarui sebelum dilanjutkan.') },
      { id: 'satu', title: 'Langkah 2: ubah satu hal di setiap baris', body:
        p('Sebelum mencoba, tulis dulu apa yang kamu ubah. Kalau dua hal diubah sekaligus dan bugnya muncul, kamu tidak tahu mana yang berperan. Beginilah tabelnya setelah beberapa baris.') +
        table(['No, jam', 'Yang diubah', 'Hasil'],
          ['1, 13.05', 'Baris dasar', 'Rp14.000'],
          ['2, 13.08', 'Bayar pakai saldo', 'Rp14.000'],
          ['3, 13.12', 'Tujuan lebih jauh', 'Rp31.000'],
          ['4, 13.15', 'Sinyal diperlambat', 'Rp14.000, muncul agak lama'],
          ['5, 13.21', 'Pakai voucher Rp5.000', 'Rp9.000'],
          ['6, 13.25', 'Voucher, lalu tujuan diganti', 'Rp0']) +
        p('Angka-angka itu contoh. Perhatikan baris 6: ia turunan dari baris 5, jadi yang berubah tetap satu hal. Kamu tidak harus selalu kembali ke baris dasar, asalkan jelas baris mana yang menjadi pembandingnya.') },
      { id: 'pastikan', title: 'Langkah 3: pastikan, lalu coba membantahnya', body:
        p('Satu kemunculan belum cukup. Ulangi baris 6 tiga kali. Kalau hasilnya nol terus, kamu sudah memegang langkah yang bisa diandalkan. Setelah itu, coba bantah dugaanmu sendiri dengan baris yang seharusnya normal.') +
        ol('Ganti tujuan tanpa voucher. Kalau ongkosnya benar, pergantian tujuan saja tidak cukup untuk memicu bug.',
          'Ganti tujuan dulu, baru pasang voucher. Kalau benar, urutannya ikut menentukan.',
          'Pasang voucher, ganti tujuan, tunggu sepuluh detik. Kalau kembali benar, bugnya terjadi saat ongkos baru belum selesai dihitung.') +
        p('Tiga baris ini sering lebih berharga daripada baris yang memunculkan bug, sebab di sinilah batasnya terlihat. Bayangkan pada contoh ini baris ketiga ternyata benar. Dugaanmu menjadi tajam: voucher dipotong dari ongkos yang sementara kosong, lalu hasil yang negatif ditampilkan sebagai nol. Dugaan setajam itu bisa langsung diperiksa di kode.') },
      { id: 'cocokkan', title: 'Langkah 4: cocokkan dengan laporan asli', body:
        p('Jangan berhenti di mejamu. Ambil dua atau tiga laporan penumpang dan periksa di log: apakah mereka memasang voucher, dan apakah tujuan berubah sebelum pesanan dikirim? Kalau cocok, kamu menemukan bug yang sama. Kalau ada satu laporan tanpa voucher, kemungkinan ada jalan kedua menuju hasil yang serupa, dan tabelnya perlu diteruskan.',
          'Pencocokan ini juga mencegah kekeliruan yang umum: menemukan bug lain di tengah perburuan, lalu mengira itulah yang dilaporkan. Bug sampingan tetap layak dicatat di tiket tersendiri. Laporan aslinya baru boleh dianggap terjawab kalau langkahnya masuk akal bagi orang yang melapor.') },
      { id: 'templat', title: 'Templat dan daftar periksa', body:
        quote('No / jam: [nomor, pukul]<br>Dibandingkan dengan baris: [nomor]<br>Yang diubah: [satu hal]<br>Data dan perangkat: [akun, ukuran data, HP]<br>Langkah: [sentuhan demi sentuhan]<br>Hasil: [apa yang terlihat, salin apa adanya]') +
        checks('Sebelum menutup tabelnya',
          'Ada baris dasar yang hasilnya benar.',
          'Setiap baris hanya mengubah satu hal dari pembandingnya.',
          'Hasil ditulis apa adanya, tanpa kata “aneh” atau “normal” saja.',
          'Baris yang memunculkan bug sudah diulang minimal tiga kali.',
          'Ada percobaan yang sengaja mencoba membantah dugaan.',
          'Tabelnya ditempel di tiket, termasuk baris yang membosankan.') +
        p('Untuk bug yang muncul pada percobaan kedua, tabel selengkap ini berlebihan. Tulis langkahnya dan lanjutkan. Tabel mulai membayar dirinya ketika kamu sudah mencoba lebih dari lima kali dan mulai ragu apakah sesuatu pernah kamu coba atau baru kamu niatkan.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w17-06-bug-yang-lama-kamu-tunggu',
    title: 'Mengingat Bug yang Paling Lama Kamu Tunggu',
    excerpt: 'Bug yang lama ditunggu menyimpan pelajaran tentang caramu mencari. Lima pertanyaan ini membantumu membaca ulang perburuan itu dengan jujur.',
    tags: ['Refleksi', 'Debugging'],
    lead: 'Setiap orang yang pernah merawat aplikasi punya satu bug yang datangnya semaunya. Kamu mungkin sudah lupa barisnya, tetapi masih ingat rasa kesalnya.',
    sections: [
      { id: 'pilih', title: 'Pilih satu perburuan', body:
        p('Ambil kertas dan ingat satu bug yang butuh waktu lama untuk muncul di hadapanmu. Kalau belum pernah bekerja di tim, pakai pengalaman sebagai pemakai: transfer bank yang sesekali berputar tanpa henti, atau lagu yang berhenti di tengah jalan hanya pada hari tertentu.',
          'Tulis tiga hal saja: apa yang dilaporkan, berapa lama sampai kamu melihatnya sendiri, dan apa yang akhirnya memicunya. Kalau kolom ketiga kosong, biarkan kosong. Itu pun jawaban yang berguna.',
          'Jangan memilih kasus yang paling membanggakan. Kasus yang membuatmu sedikit malu biasanya lebih jujur, karena di sana ada keputusan yang ingin kamu ambil dengan cara lain. Jawab pertanyaan berikut dalam kalimat lengkap; coretan satu kata terlalu mudah dipakai untuk menghindar.') },
      { id: 'menit', title: 'Pertanyaan 1 dan 2: saat ia datang', body:
        p(b('Apa yang kamu lakukan pada menit pertama?') + ' Kalau kamu langsung menutup halaman atau menekan ulang, kamu bereaksi seperti kebanyakan orang. Artinya kamu butuh kebiasaan yang bekerja sebelum refleks, misalnya perekam yang sudah menyala. Kalau kamu berhenti dan mengambil gambar, tanyakan dari mana kebiasaan itu datang dan apakah rekanmu juga memilikinya.',
          b('Berapa banyak yang bisa kamu ceritakan sesudahnya?') + ' Coba sebutkan langkahnya sekarang. Jawaban “aku cuma pilih penerima lalu tekan kirim” menunjukkan bahwa yang tersisa hanyalah alur resmi. Jawaban yang memuat jam, saldo, dan halaman sebelumnya menunjukkan ada catatan, atau kejadiannya masih sangat membekas.') },
      { id: 'cara', title: 'Pertanyaan 3: caramu menunggu', body:
        p('Pikirkan percobaan-percobaan sebelum bug itu muncul. ' + b('Apakah setiap percobaan berbeda, atau kamu mengulang hal yang sama sambil berharap?')) +
        table(['Kalau kamu ingat…', 'Mungkin artinya'],
          ['Jumlahnya, tanpa rinciannya', 'Kamu mengulang. Tenaga keluar, petunjuk tidak bertambah.'],
          ['Hal yang diubah tiap kali', 'Kamu menyelidiki. Hasil normal pun berguna.'],
          ['Bug muncul saat kamu santai', 'Tanganmu baru melakukan sesuatu yang alami.'],
          ['Orang lain yang menemukannya', 'Cara pakainya berbeda dari caramu.']) +
        p('Baris ketiga patut dipikirkan lama-lama. Ketika serius menguji, kamu bergerak rapi. Ketika lelah, kamu menggulir, mundur, dan berubah pikiran, persis seperti pemakai yang sedang menunggu angkot. Bug yang muncul “di saat yang salah” sering kali muncul karena kamu akhirnya memakai aplikasi secara wajar.') },
      { id: 'keyakinan', title: 'Pertanyaan 4: apa yang sempat kamu percaya', body:
        p(b('Pada titik mana kamu mulai yakin bug itu tidak ada?') + ' Mungkin setelah sepuluh kali, mungkin setelah rekanmu berkata “di tempatku normal”. Tandai titik itu. Di sanalah batas kesabaranmu berada, dan bug yang lebih jarang akan lolos melewatinya.',
          'Tanyakan juga siapa yang kamu salahkan pada saat itu. Kalau jawabannya pengguna, server, atau jaringan, periksa apakah ada bukti yang mendukungnya. Tuduhan tanpa bukti cepat sekali berubah menjadi alasan untuk berhenti.',
          'Kemudian ingat apa yang membuatmu lanjut mencari. Laporan kedua dari orang lain? Atasan yang bertanya? Rasa penasaran? Kalau dorongannya selalu datang dari luar, bug yang pelapornya pendiam kemungkinan besar akan tinggal lama di aplikasimu.') +
        screens('Empat layar yang mungkin kamu temui', 'Layar mana yang kamu lihat menentukan petunjuk apa yang tersedia.',
          { name: 'Normal', state: 'ok', text: 'Transfer berhasil' },
          { name: 'Menggantung', state: 'loading', text: 'Memproses…' },
          { name: 'Gagal', state: 'error', text: 'Terjadi kesalahan', button: 'Coba lagi' },
          { name: 'Kosong', state: 'empty', text: 'Belum ada riwayat' }) +
        p('Bug yang menghasilkan layar ketiga masih meninggalkan tanda. Yang paling sulit ditunggu adalah bug dengan layar pertama: semua tampak berhasil, sementara isinya salah. Kalau perburuanmu termasuk jenis ini, wajar kalau lama.') },
      { id: 'andai', title: 'Pertanyaan 5: satu hal yang memendekkan', body:
        p(b('Kalau bisa mengirim satu benda ke dirimu di hari pertama, apa yang paling menghemat waktu?') + ' Batasi hanya satu, karena batas itu memaksa kamu memilih penyebab yang paling besar.') +
        ul('Kalau jawabanmu “data yang mirip milik pelapor”, lingkungan ujimu terlalu rapi.',
          'Kalau jawabanmu “jam kejadian yang tepat”, formulir laporanmu kurang bertanya.',
          'Kalau jawabanmu “catatan di server”, ada bagian sistem yang masih bekerja dalam diam.',
          'Kalau jawabanmu “keberanian untuk terus mencari”, kamu mungkin butuh rekan yang ikut melihat, supaya keputusan berhenti tidak dipikul sendirian.') },
      { id: 'langkah', title: 'Satu langkah dari jawaban itu', body:
        p('Benda yang kamu pilih pada pertanyaan terakhir adalah pekerjaan berikutnya. Kecilkan sampai muat dalam satu jam. “Data yang mirip” bisa berarti menyalin struktur satu akun besar dengan nama yang disamarkan. “Jam kejadian” bisa berarti menambah satu kolom di formulir laporan.',
          'Simpan kertasnya. Saat bug pemalu berikutnya datang, baca lagi sebelum percobaan pertama. Kamu tidak bisa memilih kapan ia muncul. Kamu bisa memilih seberapa siap dirimu ketika itu terjadi, dan persiapan itu ternyata sebagian besar bisa dikerjakan pada hari yang tenang.') },
    ],
  },
];
