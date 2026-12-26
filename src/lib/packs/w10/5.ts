import { p, ul, ol, b, h3, pre, quote, table, fig, node, arr, row, loop, story, vs, checks, chat, screens, receipt, quad, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w10-25-jawab-peninjau-dengan-jalan-menuju-bukti',
    title: 'Jawab Peninjau dengan Jalan Menuju Bukti',
    excerpt: 'Setelah perbaikan selesai, jawaban untuk peninjau sebaiknya pendek: apa yang berubah, langkahnya, akun berisi data, dan rekaman. Plus ongkos merawatnya.',
    tags: ['Rilis', 'Komunikasi'],
    lead: 'Perbaikannya sudah jadi sore ini. Tinggal satu kotak kosong bertuliskan balasan, dan godaan untuk menceritakan semuanya dari awal. Orang di seberang sana hanya perlu satu hal: melihat sendiri bahwa aplikasimu bekerja.',
    sections: [
      { id: 'pembaca', title: 'Siapa yang akan membaca jawabanmu', body:
        p('Peninjau kemungkinan membuka aplikasimu di antara banyak aplikasi lain. Ia tidak ikut rapatmu, tidak tahu fitur mana yang paling sulit dibuat, dan tidak bisa memutuskan berdasarkan niat baik. Ia memutuskan berdasarkan yang tampak.',
          'Contohnya aplikasi arisan. Anggota membentuk kelompok, menyetor, lalu nama pemenang diundi. Peninjau menolak karena tidak bisa mencoba undian. Tentu saja tidak bisa, undian baru terbuka setelah semua anggota setor, dan ia sendirian di dalam kelompok itu.',
          'Jawaban yang membela akan menjelaskan betapa pentingnya setoran sebelum undian. Jawaban yang menolong memberinya kelompok berisi anggota yang sudah setor semua, dengan tombol Undi yang siap ditekan.') },
      { id: 'susunan', title: 'Empat bahan yang saling melengkapi', body:
        p('Jawaban yang baik muat di satu layar. Isinya:') +
        ul(`${b('Perubahan.')} Satu baris untuk tiap temuan, memakai kata yang sama dengan yang dipakai peninjau.`,
          `${b('Langkah.')} Bernomor, dimulai dari layar pertama setelah aplikasi dibuka.`,
          `${b('Akun uji.')} Sudah berisi data dan sudah berada dalam keadaan yang dibutuhkan fiturnya.`,
          `${b('Rekaman.')} Pendek, dari perangkat bersih, memperlihatkan langkah yang sama.`) +
        vs('Satu temuan, dua jawaban', 'Pembelaan', 'Jalan ke bukti',
          ['Fitur undian sudah ada sejak versi pertama', 'Undian kini tampil dengan keterangan syaratnya'],
          ['Anda harus menunggu semua anggota setor', 'Masuk ke akun uji, buka kelompok Melati, ketuk Undi'],
          ['Aplikasi sudah kami coba dan lancar', 'Rekaman 40 detik terlampir']) +
        p('Bahan-bahan itu berjaga satu sama lain. Kalau akunnya bermasalah, rekaman masih bisa dilihat. Kalau rekamannya tidak terbuka, langkahnya masih bisa diikuti.') },
      { id: 'tempat', title: 'Taruh di tempat yang akan dibuka', body:
        p('Sebagian jawaban gagal karena salah tempat. Toko aplikasi menyediakan kolom khusus untuk keterangan peninjauan dan data masuk akun uji, terpisah dari teks yang dibaca umum. Isi kolom itu juga, jangan hanya membalas pesan, karena kiriman berikutnya bisa diperiksa orang yang berbeda.',
          'Jangan pernah menaruh kata sandi akun uji di deskripsi toko. Pakai juga akun yang hanya punya hak secukupnya dan tidak menyentuh data orang sungguhan. Kalau fiturnya melibatkan uang, siapkan cara mencobanya tanpa transaksi nyata, dan tulis caranya.') },
      { id: 'coba', title: 'Jalani jawabanmu sendiri', body:
        p('Sebelum dikirim, pindah kursi. Keluar dari semua akun, buka draf jawabanmu, dan lakukan persis yang tertulis. Jangan mengisi celah dengan pengetahuanmu.',
          'Pada aplikasi arisan, celah yang sering muncul kira-kira begini. Langkah pertama berbunyi “buka kelompok Melati”, padahal setelah masuk ada layar perkenalan tiga halaman yang harus dilewati. Langkah ketiga berbunyi “ketuk Undi”, padahal undiannya sudah kamu tekan saat mencoba tadi pagi, sehingga yang tampak sekarang adalah nama pemenang.',
          'Celah kedua mengajarkan sesuatu tentang akun uji. Fitur yang hanya bisa dipakai sekali perlu lebih dari satu contoh. Siapkan tiga kelompok yang siap diundi, supaya peninjau boleh salah tekan, mencoba lagi, atau datang kembali besok.',
          'Percobaan ini memakan waktu sepuluh menit. Kalau kamu melewatinya, orang pertama yang menemukan celahnya adalah orang yang paling ingin kamu yakinkan.') },
      { id: 'tunggu', title: 'Setelah tombol kirim', body:
        p('Lalu kamu menunggu, dan tidak ada yang bisa dipercepat dengan membuka email setiap sepuluh menit. Gunakan waktunya untuk hal yang masih di tanganmu: kabari orang yang bergantung pada tanggal rilis, periksa bahwa akun uji masih bisa masuk, dan jangan mengubah data di dalamnya.') +
        fig('Putaran jawaban', 'Kalau ditolak lagi, kamu kembali dengan temuan baru dan bahan yang sudah siap.',
          row(node('Perbaiki', 'Per temuan'), arr(), node('Coba sendiri', 'Ikuti langkahmu', true), arr(), node('Kirim', 'Empat bahan'), arr(), node('Tunggu', 'Akun tetap hidup')),
          loop('Ada temuan baru: ulangi dari Perbaiki')) },
      { id: 'ongkos', title: 'Ongkos yang datang belakangan', body:
        p('Akun uji adalah bagian kecil dari produkmu yang harus dirawat. Ia bisa rusak diam-diam, dan biasanya baru ketahuan saat peninjau gagal masuk.') +
        receipt('Merawat akun uji', 'Ongkosnya kecil kalau dijadwalkan, dan mahal kalau ditemukan peninjau.', 'Satu tugas rutin tiap rilis',
          ['Cara masuk berubah', 'perbarui petunjuk'],
          ['Kata sandi kedaluwarsa', 'ganti di dua tempat'],
          ['Undian sudah terpakai', 'kembalikan datanya'],
          ['Pembersihan akun lama', 'beri pengecualian']) +
        p('Untuk aplikasi tanpa akun, misalnya kalkulator atau kamus, sebagian besar bahan ini tidak kamu perlukan. Dua baris perubahan dan satu rekaman sudah cukup.',
          'Sebelum mengirim, baca jawabanmu sekali lagi dan hapus setiap kalimat yang hanya berguna untuk membuatmu merasa benar. Yang tersisa biasanya lebih pendek, dan lebih cepat dibuktikan.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w10-26-segera-itu-kapan-tanya-panitia',
    title: '“Segera Itu Kapan?” Tanya Panitia',
    excerpt: 'Jawaban sudah dikirim ke peninjau, poster telanjur beredar, dan orang lain ikut menanggung penundaanmu. Apa yang bisa dilakukan selama menunggu.',
    tags: ['Komunikasi', 'Rilis'],
    lead: 'Di aula sekolah, seseorang menempelkan kertas kecil di atas tanggal pada setumpuk poster. Tulisannya satu kata: Segera. Ia melakukannya satu per satu, untuk kesalahan yang tidak ia buat.',
    sections: [
      { id: 'dilihat', title: 'Penundaan yang akhirnya punya wajah', body:
        p('Aplikasi tiket pentas seni itu buatanmu. Poster menyebut tiket bisa dibeli lewat aplikasi mulai Senin. Senin sudah lewat, dan versi perbaikanmu masih menunggu dilihat peninjau.',
          'Dari mejamu, keadaannya terasa hampir selesai. Bug sudah dibetulkan, akun uji terkirim, rekaman terlampir. Dari aula, keadaannya masih persis sama dengan kemarin: tidak ada aplikasi yang bisa diunduh, dan orang tua murid terus bertanya.',
          'Dua kenyataan itu benar bersamaan. Yang membuat suasana tegang adalah kalau kamu hanya mengabarkan yang pertama.') },
      { id: 'sebenarnya', title: 'Apa yang sebenarnya ditanyakan', body:
        p('Ketika panitia bertanya “Segera itu kapan?”, mudah untuk menjawab dengan harapan. “Besok kayaknya.” Jawaban itu terdengar ramah, dan besok sore kamu harus menarik kembali janji kedua.',
          'Yang mereka butuhkan sebenarnya jarang berupa jam. Mereka perlu memutuskan sesuatu: apakah posternya dicetak ulang, apakah tiket dijual manual dulu, apakah ada orang yang harus duduk di meja depan. Bantu keputusan itu, dan ketidakpastian tanggal jadi lebih mudah ditanggung.') +
        chat('Dari harapan ke pegangan', 'Balasan kedua tidak menyebut tanggal terbit, tetapi panitia bisa bekerja dengannya.',
          { who: 'Panitia', text: 'Segera itu kapan? Orang tua murid nanya terus.' },
          { who: 'Draf pertama', text: 'Harusnya besok ya, tinggal nunggu kok.', me: true },
          { who: 'Balasan', text: 'Aku belum tahu tanggalnya, keputusannya di toko aplikasi. Supaya aman, jual tiket manual sampai Jumat. Aku kabari tiap jam 4 sore, ada atau tidak ada perkembangan.', me: true }) },
      { id: 'tanda', title: 'Tanda penantianmu mulai tidak sehat', body:
        ul('Kamu membuka halaman status berkali-kali, dan tidak pernah mengabari siapa pun setelahnya.',
          'Orang lain tahu perkembangan hanya kalau mereka bertanya.',
          'Kamu tergoda mengirim versi baru dengan tambahan kecil “sekalian”.',
          'Kamu memakai kata “tinggal” untuk sesuatu yang tidak kamu kendalikan.') +
        p('Tanda ketiga paling mahal. Mengganti kiriman yang sedang menunggu dengan versi lain dapat membuatnya diperiksa dari awal. Simpan tambahan kecil itu untuk pembaruan berikutnya, kecuali kamu menemukan kerusakan yang serius.') },
      { id: 'susah', title: 'Kenapa jujur terasa lebih berat daripada menebak', body:
        p('Mengatakan “aku belum tahu” di depan orang yang sedang memegang lem terasa seperti menambah bebannya. Maka kita menawarkan tebakan sebagai hiburan. Niatnya baik.',
          'Masalahnya, panitia akan bertindak berdasarkan tebakan itu. Ia menyampaikan “besok” ke wali kelas, wali kelas meneruskannya ke grup orang tua, dan besok sore ada tiga lapis orang yang harus meminta maaf. Setiap tanggal karangan menggandakan jumlah orang yang ikut menanggung.',
          'Ada cara melihat yang lebih ringan. Kamu tidak sedang mengaku gagal. Kamu sedang memberi tahu batas pengetahuanmu, sama seperti petugas stasiun yang berkata, “Keretanya tertahan, kami belum dapat kabar. Pengumuman berikutnya pukul lima.” Penumpang mungkin mengeluh, tetapi mereka tahu apakah sempat makan dulu.',
          'Jujur seperti ini juga menjaga kabar baikmu nanti. Saat kamu akhirnya menulis “sudah bisa diunduh”, panitia langsung percaya tanpa bertanya “beneran?”.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama setelah pertanyaan itu', body:
        story('Sebelum kembali ke layar', 'Contoh urutan. Lakukan ini dulu, baru periksa email.',
          { at: '2 menit', title: 'Akui bebannya', text: '“Maaf, kamu jadi menempel ulang semua poster.” Tanpa penjelasan teknis.' },
          { at: '3 menit', title: 'Cari jalan tanpa aplikasi', text: 'Tiket kertas, formulir, atau daftar nama di meja depan.', tag: 'kabar baik hari ini', mood: 'up' },
          { at: '2 menit', title: 'Tetapkan jam kabar', text: 'Jam yang sama setiap hari sampai selesai.' },
          { at: '3 menit', title: 'Bantu tangannya', text: 'Ambil separuh tumpukan poster.', mood: 'up' }) +
        p('Langkah terakhir terdengar sepele. Menempel dua puluh kertas bersama orang yang menanggung penundaanmu mengajarkan lebih banyak tentang tanggal rilis daripada artikel mana pun, termasuk yang ini.') },
      { id: 'batas', title: 'Kalau tenggatnya benar-benar tidak bisa geser', body:
        p('Pentas tetap berlangsung Sabtu, diterima atau tidak. Maka tentukan titik pindah: misalnya, kalau sampai Kamis siang belum ada keputusan, penjualan lewat aplikasi dibatalkan untuk acara ini dan semua memakai cara manual. Titik itu harus dipilih sekarang, saat kepala masih dingin.',
          'App Store juga menyediakan permintaan peninjauan yang dipercepat untuk keadaan tertentu. Bacalah syaratnya di halaman resmi, pakai hanya kalau memang memenuhi, dan jangan jadikan itu rencana utama. Permintaannya bisa ditolak.',
          'Ketika akhirnya diterima, orang pertama yang kamu kabari sebaiknya dia yang menempel kertas-kertas itu. Ia yang paling lama menunggu tanpa pernah bisa melihat statusnya.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w10-27-pindahkan-beban-dari-orang-yang-memeriksa',
    title: 'Pindahkan Beban dari Orang yang Memeriksa',
    excerpt: 'Setiap pemeriksaan butuh tenaga: menyiapkan, mencari, menebak. Kalau kamu yang menanggungnya di depan, keputusan jadi lebih cepat dan lebih tepat.',
    tags: ['Komunikasi', 'Kerja tim'],
    lead: '“Tolong dicek ya.” Pesan tiga kata ini hampir tidak butuh tenaga untuk ditulis. Tenaganya tidak hilang, ia hanya pindah ke orang yang menerimanya.',
    sections: [
      { id: 'prinsip', title: 'Tenaga yang berpindah tangan', body:
        p('Memeriksa sesuatu terdiri dari dua bagian. Pertama, menyiapkan: mencari tempatnya, menyamakan keadaan, menebak apa yang dimaksud. Kedua, menilai: apakah ini benar atau tidak. Hanya bagian kedua yang benar-benar membutuhkan si pemeriksa.',
          'Bagian pertama jauh lebih murah kalau kamu yang mengerjakan. Kamu tahu berkasnya di mana, akun mana yang datanya lengkap, dan layar mana yang harus dibuka. Bagimu dua menit. Bagi orang lain bisa setengah jam, ditambah kemungkinan salah tempat.',
          `Itulah prinsipnya: ${b('kerjakan persiapannya di pihakmu, sisakan penilaiannya untuk mereka.')}`) +
        dots('Tenaga pemeriksa untuk hal yang sama', 'Perbandingan kasar, bukan hasil pengukuran.',
          ['“Tolong dicek ya”', 5, 'Mencari sendiri, menebak sendiri'],
          ['Tautan ke halamannya', 4, 'Tahu tempat, belum tahu apa yang dilihat'],
          ['Tautan dan langkah', 2, 'Tinggal mengikuti'],
          ['Langkah, data siap, rekaman', 1, 'Tinggal menilai']) },
      { id: 'mengapa', title: 'Mengapa hasilnya lebih tepat, tidak hanya lebih cepat', body:
        p('Orang yang harus menebak akan mengisi bagian kosong dengan dugaannya. Peninjau yang tidak menemukan fitur menyimpulkan fiturnya tidak ada. Penguji yang tidak tahu keadaan awal menguji keadaan yang salah, lalu menyatakan aman.',
          'Ada pula soal tenaga yang terbatas. Kalau separuh perhatian habis untuk mencari, tinggal separuh untuk berpikir. Kesalahan yang seharusnya tertangkap lolos karena pemeriksanya sudah lelah sebelum mulai menilai.') },
      { id: 'tempat-lain', title: 'Bentuknya di pekerjaan sehari-hari', body:
        table(['Yang memeriksa', 'Permintaan yang membebani', 'Permintaan yang meringankan'],
          ['Rekan yang meninjau kode', '“PR siap direview”', '“Mulai dari berkas ongkir. Sisanya hanya ganti nama”'],
          ['Penguji di tim', '“Sudah bisa dites”', '“Pakai akun B, keranjangnya sudah berisi 3 barang”'],
          ['Tim backend', '“API-nya error”', '“Permintaan ini, jam 10.12, balasannya 500”'],
          ['Pelanggan yang melapor', '“Coba lagi ya”', '“Buka Pengaturan, ketuk Versi, kirim angkanya”']) +
        p('Di luar perangkat lunak pun sama. Bayangkan mengajukan penggantian uang perjalanan dinas. Tumpukan struk acak akan mengendap di meja bagian keuangan. Struk yang diurutkan per tanggal, dengan totalnya di halaman depan, biasanya lebih cepat selesai. Uang yang diminta sama, yang berbeda adalah siapa yang mengurutkan.') },
      { id: 'contoh', title: 'Satu permintaan yang diperbaiki', body:
        p('Lihat bagaimana sebuah pesan berubah ketika persiapannya dipindah. Awalnya kamu menulis kepada penguji: “Halaman mutasi rekening sudah bisa dites ya.” Ia akan bertanya akun mana, di lingkungan mana, dan apa yang berubah. Tiga pertanyaan, mungkin setengah hari kalau kalian tidak sedang duduk bersama.',
          'Versi kedua:') +
        quote('Mutasi rekening siap dites di server uji. Pakai akun B, isinya 40 transaksi dari tiga bulan. Yang berubah hanya saringan tanggal. Coba pilih rentang yang melewati pergantian bulan, di situ aku paling ragu.') +
        p('Panjangnya bertambah tiga kalimat. Setiap kalimat menghapus satu pertanyaan: di mana, pakai apa, bagian mana. Kalimat terakhir mengerjakan sesuatu yang lebih halus. Ia mengarahkan pikiran segar milik penguji ke tempat yang paling membutuhkan.',
          'Perhatikan bahwa pesan itu tidak berkata “harusnya aman”. Kata semacam itu tidak menghemat tenaga siapa pun, dan bisa membuat pemeriksa menurunkan kewaspadaannya.') },
      { id: 'jujur', title: 'Meringankan tidak sama dengan menggiring', body:
        p('Ada garis yang perlu dijaga. Kalau kamu menunjukkan jalan yang mulus dan diam soal bagian yang rapuh, kamu tidak sedang membantu pemeriksa. Kamu sedang mengarahkan pandangannya.',
          'Jadi sertakan juga titik lemahnya. “Langkah 1 sampai 4 sudah kucoba di dua ponsel. Yang belum kucoba: koneksi lambat.” Kalimat seperti ini membuat bantuannya tertuju ke tempat yang paling berguna.') +
        quote('Tunjukkan jalannya, lalu tunjukkan juga lubangnya.') +
        p('Dan biarkan pemeriksa menyimpang. Langkahmu adalah pintu masuk. Peninjau yang teliti akan mencoba tombol di luar daftar, dan di sanalah temuan terbaik sering muncul.') },
      { id: 'batas', title: 'Kapan persiapannya berlebihan', body:
        p('Prinsip ini bisa kebablasan. Menulis panduan dua halaman untuk perubahan satu huruf malah menambah bacaan. Ukurannya sederhana: persiapan yang baik membuat total tenaga semua orang berkurang, termasuk tenagamu.',
          'Ada juga pemeriksaan yang sengaja dibuat tanpa petunjuk. Kalau kamu ingin tahu apakah orang baru bisa menemukan sebuah menu, memberi langkah justru merusak ujiannya. Di situ beban mencari adalah hal yang sedang kamu ukur.',
          'Untuk permintaan berikutnya yang akan kamu kirim hari ini, coba satu tambahan kecil. Sebelum “tolong dicek”, tulis di mana mulainya dan apa yang sebaiknya tampak. Dua kalimat itu sering menghapus satu putaran tanya jawab.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w10-28-mitos-akun-uji-saja-sudah-cukup',
    title: 'Mitos: Kasih Akun Uji, Urusan Selesai',
    excerpt: 'Akun uji yang kosong hanya memindahkan kebingungan ke dalam aplikasi. Kenali empat cara akun uji gagal dan siapkan akun yang benar-benar bercerita.',
    tags: ['Pengujian', 'Rilis'],
    lead: 'Nama pengguna, kata sandi, kirim. Peninjau berhasil masuk, dan di hadapannya terbentang layar putih dengan tulisan “Belum ada data”. Sekarang ia harus melakukan apa?',
    sections: [
      { id: 'percaya', title: 'Mengapa kita mengira itu cukup', body:
        p('Toko aplikasi memang meminta data masuk kalau aplikasimu memakai akun. Kolomnya hanya dua, nama pengguna dan kata sandi, jadi rasanya tugas selesai begitu keduanya terisi.',
          'Kita juga membayangkan peninjau seperti rekan satu tim: begitu masuk, ia akan tahu harus ke mana. Padahal kunci hanya membuka pintu. Orang yang masuk ke rumah kosong tanpa lampu tetap tidak tahu mana dapurnya.') +
        p('Contohnya aplikasi jemput anak sekolah. Orang tua menulis siapa yang akan menjemput, guru di gerbang memeriksa fotonya lalu mengetuk Serahkan. Satu akun orang tua yang kosong tidak bisa memperlihatkan apa pun: tidak ada anak, tidak ada kelas, tidak ada guru.') },
      { id: 'gagal', title: 'Empat cara akun uji gagal', body:
        screens('Setelah peninjau mengetuk Masuk', 'Tiga layar pertama sama-sama berarti fiturnya tidak bisa diperiksa.',
          { name: 'Kosong', state: 'empty', text: 'Belum ada anak terdaftar' },
          { name: 'Terkunci', state: 'loading', text: 'Kode dikirim ke 08xx-7731' },
          { name: 'Kedaluwarsa', state: 'error', text: 'Akun tidak aktif' },
          { name: 'Siap', state: 'ok', text: '2 anak, 1 jemputan hari ini', button: 'Lihat jemputan' }) +
        ul(`${b('Kosong.')} Tidak ada data, jadi tidak ada yang bisa dilihat.`,
          `${b('Terkunci.')} Kode masuk dikirim ke nomor yang hanya kamu pegang, saat kamu mungkin sedang tidur.`,
          `${b('Kedaluwarsa.')} Akun dibekukan otomatis karena lama tidak dipakai, atau kata sandinya sudah diganti.`,
          `${b('Sendirian.')} Fiturnya butuh dua orang, tetapi hanya satu yang disediakan. Kegagalan ini paling licin karena layarnya tampak normal.`) },
      { id: 'harga', title: 'Harga dari satu akun yang bisu', body:
        p('Peninjau yang buntu akan menolak atau bertanya, dan masing-masing berarti satu putaran lagi. Itu ongkos yang kelihatan.',
          'Ongkos yang tidak kelihatan lebih menarik. Akun kosong yang membingungkan peninjau adalah tiruan persis dari hari pertama penggunamu. Orang tua yang baru mendaftar juga tiba di layar “Belum ada anak terdaftar”. Kalau peninjau tidak tahu langkah berikutnya, orang tua itu juga tidak.') },
      { id: 'ganti', title: 'Akun yang bercerita', body:
        p('Gantilah pertanyaan “bisa masuk?” dengan “apa yang tampak dalam satu menit setelah masuk?”. Untuk aplikasi jemputan, siapkan sepasang akun yang sudah saling terhubung:') +
        table(['Akun', 'Isi yang disiapkan', 'Yang bisa dicoba'],
          ['Orang tua', 'Dua anak, satu penjemput tersimpan', 'Mengganti penjemput hari ini'],
          ['Guru gerbang', 'Kelas yang sama, daftar jemputan terisi', 'Mengetuk Serahkan']) +
        p('Tulis urutannya: ubah penjemput di akun pertama, lalu buka akun kedua dan lihat perubahannya. Pakai nama dan foto rekaan, jangan data murid sungguhan.',
          'Untuk kode sekali pakai, sediakan jalan khusus yang aman, misalnya kode tetap yang hanya berlaku untuk akun uji itu. Batasi haknya, catat keberadaannya, dan pastikan jalan itu tidak bisa dipakai akun lain. Kelonggaran untuk penguji tidak boleh menjadi pintu belakang bagi semua orang.',
          'Terakhir, perhatikan waktu. Daftar “jemputan hari ini” yang kamu isi hari Senin akan kosong pada hari Kamis. Data yang bergantung pada tanggal perlu dibuat ulang otomatis, atau diberi contoh yang tidak punya tanggal.') },
      { id: 'jadwal', title: 'Akun yang siap hari ini belum tentu siap besok', body:
        p('Kamu tidak tahu kapan akunnya akan dibuka. Mungkin beberapa jam lagi, mungkin beberapa hari, mungkin pada jam ketika kamu tidur. Karena itu akun uji perlu tahan ditinggal.',
          'Bayangkan perjalanan akun guru gerbang tadi. Hari pertama daftar jemputannya terisi. Hari kedua, rekanmu memakai akun yang sama untuk mencoba hal lain dan mengetuk Serahkan pada semua anak. Hari ketiga, peninjau masuk dan melihat daftar yang sudah habis. Tidak ada yang salah dengan aplikasinya, dan ia tetap tidak bisa memeriksa apa pun.',
          'Dua kebiasaan mencegahnya. Pertama, pisahkan akun untuk peninjau dari akun yang dipakai tim sehari-hari, lalu beri nama yang membuat orang segan menyentuhnya. Kedua, buat cara cepat untuk mengembalikan isinya ke keadaan awal, entah lewat skrip kecil atau catatan lima langkah. Selama kiriman masih menunggu, masuklah sekali sehari dan pastikan layarnya masih bercerita.') },
      { id: 'benar', title: 'Kapan akun saja memang cukup', body:
        p('Kalau aplikasimu langsung berguna sejak akun pertama dibuka, misalnya buku catatan pribadi atau pemutar radio, sepasang nama pengguna dan kata sandi sudah memadai. Pengguna baru dan peninjau sama-sama bisa mulai dari kosong tanpa bantuan.',
          'Cara mengetahuinya mudah. Keluar dari akunmu, ambil perangkat bersih, lalu masuk dengan data yang akan kamu kirim. Letakkan tanganmu di pangkuan dan lihat layarnya. Kalau dalam satu menit kamu tidak tergoda menjelaskan apa pun, akunnya siap. Kalau kamu sudah membuka mulut untuk berkata “jadi begini”, kalimat itulah yang belum ada di sana.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w10-29-template-lima-bagian-untuk-peninjau',
    title: 'Template Lima Bagian untuk Membalas Peninjau',
    excerpt: 'Kerangka balasan siap salin: temuan, perubahan, langkah, akun, dan rekaman. Lengkap dengan contoh terisi dan uji baca sebelum tombol kirim ditekan.',
    tags: ['Panduan', 'Komunikasi'],
    lead: 'Menulis balasan dari kertas kosong saat sedang kesal jarang berakhir baik. Kerangka ini mengurus susunannya, sehingga kamu tinggal mengisi fakta.',
    sections: [
      { id: 'kerangka', title: 'Kerangkanya', body:
        p('Salin, lalu ganti bagian dalam kurung. Satu blok untuk satu temuan.') +
        pre('TEMUAN\n[kutip kalimat peninjau]\n\nPERUBAHAN\n[apa yang berubah / di mana letaknya]\n\nLANGKAH (dari layar pertama)\n1. [buka ...]\n2. [ketuk ...]\n3. Yang tampak: [...]\n\nAKUN UJI\n[nama pengguna] / [kata sandi]\nSudah berisi: [data contoh]\n\nREKAMAN\n[tautan atau lampiran, durasi]\nPerangkat: [jenis, versi sistem]') +
        p('Urutannya mengikuti pertanyaan di kepala pembaca: ini tentang apa, apa yang baru, bagaimana aku melihatnya, pakai apa, dan kalau gagal ada cadangan atau tidak.') },
      { id: 'kasus', title: 'Kasus: aplikasi sewa lapangan futsal', body:
        p('Fitur andalannya adalah patungan. Satu orang memesan, lalu teman-temannya membayar bagian masing-masing. Peninjau menulis, “Kami tidak dapat menemukan fitur pembagian biaya.”',
          'Setelah diperiksa, tombol Bagi Biaya ternyata baru muncul setelah pesanan dikonfirmasi pengelola lapangan. Perbaikannya: tombol tampil sejak pesanan dibuat, dengan keterangan kapan bisa dipakai. Sekarang kita isi kerangkanya.') },
      { id: 'isi', title: 'Mengisi satu per satu', body:
        ol(`${b('Temuan.')} Kutip persis: “Kami tidak dapat menemukan fitur pembagian biaya.” Jangan diterjemahkan ke istilah dalam timmu, walaupun kalian menyebutnya patungan.`,
          `${b('Perubahan.')} “Tombol Bagi Biaya sekarang tampil di setiap pesanan. Sebelumnya hanya setelah pesanan dikonfirmasi.” Dua kalimat. Sebab teknisnya tidak perlu.`,
          `${b('Langkah.')} “1. Masuk. 2. Ketuk tab Pesanan. 3. Buka Lapangan A, Sabtu 19.00. 4. Ketuk Bagi Biaya. Yang tampak: daftar 5 pemain dengan bagian masing-masing.”`,
          `${b('Akun uji.')} Satu akun pemesan yang sudah punya pesanan itu, dan satu akun teman yang sudah menerima tagihan.`,
          `${b('Rekaman.')} Langkah 1 sampai 4 dari ponsel yang baru dipasangi aplikasi, tanpa dipercepat.`) +
        vs('Kalimat yang diganti', 'Draf', 'Kirim',
          ['Seperti yang jelas terlihat', '(dihapus)'],
          ['Masuk ke menu pesanan', 'Ketuk tab Pesanan di bawah layar'],
          ['Fitur berjalan normal', 'Yang tampak: daftar 5 pemain'],
          ['Data ada di akun saya', 'Akun uji sudah berisi pesanan']) +
        p('Baris “Yang tampak” sering terlupa. Tanpanya, pembaca yang sampai di langkah terakhir tidak tahu apakah ia sudah melihat hal yang benar.',
          'Tulis dalam bahasa yang kemungkinan besar dipahami peninjau. Kalau aplikasinya berbahasa Indonesia dan balasannya berbahasa Inggris, sertakan nama tombol persis seperti di layar, lalu artinya dalam kurung.') },
      { id: 'uji', title: 'Uji baca oleh satu orang', body:
        p('Kirim draf itu ke rekan yang tidak ikut mengerjakan fiturnya, beserta ponsel bersih. Minta ia mengikuti langkahnya sementara kamu diam. Setiap kali ia berhenti lebih dari beberapa detik, beri tanda di langkah itu.',
          'Misalkan ia berhenti di langkah ketiga karena ada dua pesanan bernama Lapangan A. Perbaikannya bisa di teks, dengan menulis jamnya, atau di akun, dengan menghapus pesanan yang tidak perlu. Pilih yang kedua kalau bisa. Akun yang bersih mengurangi kalimat yang harus dibaca.') },
      { id: 'kaya', title: 'Kalau temuannya lebih dari satu', body:
        p('Misalkan peninjau aplikasi futsal juga menulis bahwa tautan kebijakan privasinya tidak terbuka. Jangan menggabungkannya ke blok patungan. Buat blok kedua yang jauh lebih pendek:') +
        pre('TEMUAN\n"Tautan kebijakan privasi tidak terbuka."\n\nPERUBAHAN\nTautan diperbaiki di aplikasi dan di\nhalaman toko.\n\nLANGKAH\n1. Ketuk tab Akun\n2. Ketuk Kebijakan Privasi\n3. Yang tampak: halaman kebijakan') +
        p('Blok ini tidak butuh akun khusus atau rekaman, jadi keduanya dihapus. Kerangkanya adalah alat bantu mengingat, dan bagian yang tidak menambah apa pun boleh pergi.',
          'Urutkan blok sesuai urutan di email mereka, supaya pembaca bisa mencocokkan satu per satu. Kalau ada temuan yang belum kamu perbaiki, tulis juga dengan jujur beserta alasannya. Temuan yang diam-diam dilewati akan kembali sebagai penolakan berikutnya, dan kali itu kepercayaannya sudah berkurang.') },
      { id: 'periksa', title: 'Sebelum menekan kirim', body:
        checks('Balasan siap kalau',
          'Setiap temuan dalam email punya satu blok jawaban.',
          'Langkah dimulai dari layar pertama, tanpa “lalu seperti biasa”.',
          'Akun uji dicoba hari ini dari perangkat bersih.',
          'Tidak ada kode masuk yang terkirim ke nomor pribadi.',
          'Rekaman tidak memuat notifikasi atau data orang sungguhan.',
          'Data masuk juga ditulis di kolom keterangan peninjauan.',
          'Tidak ada kalimat tentang kemampuan atau ketelitian peninjau.') +
        p('Butir kelima mudah terlewat. Pesan dari keluargamu bisa muncul di atas layar tepat saat merekam. Nyalakan mode senyap dan pakai akun rekaan.',
          'Kerangka ini sengaja sempit. Untuk sengketa tentang tafsir aturan, misalnya apakah sebuah layanan termasuk barang digital, lima bagian ini tidak akan cukup. Kamu perlu menjelaskan cara kerja usahamu dan merujuk pasal yang relevan lewat jalur banding. Untuk temuan “tidak ditemukan” dan “tidak bisa dicoba”, kerangkanya hampir selalu pas.',
          'Setelah aplikasinya diterima, simpan balasan yang sudah terisi di samping kode proyek. Saat rilis berikutnya, separuh pekerjaannya sudah selesai.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w10-30-perdebatan-yang-selesai-oleh-satu-rekaman',
    title: 'Perdebatan Panjang yang Selesai oleh Satu Rekaman',
    excerpt: 'Ada perdebatan yang berhenti begitu seseorang mengirim video pendek. Tinjau ulang satu kejadian dan temukan kapan kamu sebaiknya berhenti berargumen.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Tiga puluh pesan di grup, dua orang yang sama-sama yakin, lalu sebuah video sebelas detik. Setelah itu sepi. Seseorang mengetik “oh”, dan percakapan pindah ke cara memperbaikinya.',
    sections: [
      { id: 'pilih', title: 'Pilih satu perdebatan', body:
        p('Ambil yang benar-benar kamu ingat. Misalnya soal aplikasi laundry kiloan. Kasir bersikeras struk tercetak dua kali. Kamu bersikeras tombolnya sudah dikunci setelah ditekan. Kalian berdebat sepanjang sore, sampai seseorang merekam layar kasir.',
          'Di rekaman itu tampak hal yang tidak terpikir oleh siapa pun. Kasir menekan Cetak, printer diam beberapa detik, lalu ia kembali ke halaman sebelumnya dan masuk lagi. Tombolnya memang terkunci, dan struknya memang tercetak dua kali. Kalian berdua benar tentang bagian yang masing-masing lihat.') },
      { id: 'tanya', title: 'Lima pertanyaan untuk diri sendiri', body:
        h3('1. Pada pesan keberapa bukti sebenarnya sudah bisa diminta?') +
        p('Gulir lagi percakapannya. Sering kali jawabannya pesan kedua atau ketiga. Sisanya adalah pengulangan dengan kata yang lebih tegas. Jarak antara titik itu dan rekaman yang akhirnya dikirim adalah waktu yang bisa kamu hemat lain kali.') +
        h3('2. Siapa yang akhirnya merekam?') +
        p('Kalau selalu orang lain, mungkin kamu lebih suka menjelaskan daripada memperlihatkan. Kalau selalu kamu, tanyakan apakah orang lain punya cara yang mudah untuk merekam. Kasir yang sedang melayani antrean butuh bantuan untuk itu.') +
        h3('3. Apa yang kamu rasakan saat menontonnya?') +
        p('Lega berarti kamu mengejar jawabannya. Malu berarti kamu sempat mengejar kemenangan. Kesal kepada rekamannya, misalnya mencari alasan bahwa ponselnya aneh, berarti pendapatmu sudah telanjur menjadi bagian dari harga dirimu. Semua jawaban itu manusiawi, dan hanya berguna kalau jujur.') +
        h3('4. Adakah yang benar di kedua pihak?') +
        p('Pada contoh laundry, ada. Kalau di kejadianmu juga begitu, perdebatannya kemungkinan berisi dua potongan cerita yang dikira saling meniadakan.') +
        h3('5. Apa yang terjadi pada hubungan kalian setelahnya?') +
        p('Orang yang terbukti benar lalu berkata “kan sudah kubilang” sering kehilangan sesuatu yang lebih mahal daripada perdebatan itu. Laporan berikutnya mungkin tidak akan datang.') },
      { id: 'peta', title: 'Perdebatan mana yang bisa diselesaikan rekaman', body:
        p('Tidak semua beda pendapat butuh video. Letakkan perdebatanmu di peta ini.') +
        quad('Butuh bukti atau butuh obrolan?', 'Kotak yang disorot adalah tempat rekaman paling berguna.',
          ['Murah dibuktikan', 'Mahal dibuktikan'], ['Soal fakta', 'Soal selera'],
          [['Rekam sekarang', 'Tombolnya mati atau tidak?'], ['Uji kecil dulu', 'Apakah lambat saat ramai?'], ['Tunjukkan contoh', 'Dua warna berdampingan'], ['Bicarakan tujuan', 'Aplikasi ini untuk siapa?']], 0) +
        p('Kalau perdebatanmu ada di kotak kanan bawah, bukti apa pun tidak akan menutupnya. Kalian belum sepakat tentang tujuan. Menambah tangkapan layar hanya memperpanjang utasnya.') },
      { id: 'hati', title: 'Rekaman pun bisa menipu', body:
        p('Sebuah video memperlihatkan satu kejadian, di satu perangkat, pada satu waktu. Ia membuktikan bahwa sesuatu bisa terjadi. Ia tidak membuktikan seberapa sering, dan tidak menunjukkan apa yang terjadi sebelum tombol rekam ditekan.',
          'Jadi pakai rekaman untuk menyepakati kejadiannya, lalu teruskan ke pertanyaan sebabnya. Kalau rekaman itu memuat data pelanggan, potong atau samarkan sebelum disebarkan ke grup.') },
      { id: 'ulang', title: 'Menulis ulang adegannya', body:
        p('Sekarang bayangkan perdebatan laundry itu berjalan sekali lagi, dengan dirimu yang hari ini. Kasir menulis, “Struknya dobel lagi.” Kamu masih yakin tombolnya terkunci. Apa pesan pertamamu?',
          'Bandingkan dua pilihan. “Nggak mungkin, sudah dikunci” menutup pintu dan menantang kasir untuk membuktikan dirinya. “Dobelnya setelah menekan apa? Kalau sempat, rekam layarnya sekali” membuka pintu yang sama tanpa mengorbankan pendapatmu. Kamu tetap boleh yakin. Kamu hanya tidak memintanya menerima keyakinan itu.',
          'Kalau kalimat kedua terasa berat diketik, cari tahu bagian mana yang berat. Bagi sebagian orang itu takut terlihat tidak menguasai pekerjaannya sendiri. Padahal orang yang meminta bukti lebih dulu biasanya justru terlihat paling tenang di ruangan.') },
      { id: 'langkah', title: 'Satu perjanjian untuk percakapan berikutnya', body:
        p('Tetapkan batas kecil bersama rekan yang paling sering kamu ajak berdebat: setelah dua kali saling membantah soal fakta, orang ketiga pesannya harus berupa rekaman, tangkapan layar, atau langkah yang bisa dicoba.') +
        story('Bentuknya dalam obrolan', 'Contoh. Tidak perlu ada yang mengalah untuk sampai ke bukti.',
          { at: 'Pesan 1', title: '“Struknya dobel.”', text: 'Sebuah pernyataan.' },
          { at: 'Pesan 2', title: '“Tombolnya sudah dikunci.”', text: 'Pernyataan lain.' },
          { at: 'Pesan 3', title: '“Boleh kurekam layarnya?”', text: 'Mulai dari sini, kalian melihat hal yang sama.', mood: 'up' }) +
        p('Untuk hari ini, cukup satu hal. Cari satu perdebatan yang masih terbuka di grup kerjamu, dan kirim pertanyaan ini: “Apa yang bisa kita lihat bersama supaya ini selesai?” Kadang jawabannya sudah ada di galeri ponsel seseorang.') },
    ],
  },
];
