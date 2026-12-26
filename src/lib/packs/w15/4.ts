import { p, ul, ol, b, c, quote, pre, table, vs, checks, story, chat, fig, node, arr, row, iceberg, anatomy, dots, screens } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w15-19-tiga-pertanyaan-membuka-cerita',
    title: 'Tiga Pertanyaan yang Mengubah “Error” Menjadi Cerita',
    excerpt: 'Mau apa, menekan apa lalu muncul apa, dan apa yang berbeda dari biasanya. Tiga pertanyaan ini cukup untuk mengubah satu kata menjadi urutan kejadian.',
    tags: ['Debugging', 'Komunikasi'],
    lead: 'Petugas perpustakaan menulis satu kata: “Error.” Di kepalanya ada kejadian lengkap dengan jam, buku, dan orang yang berdiri di depan meja. Kamu tinggal menariknya keluar dengan urutan yang tepat.',
    sections: [
      { id: 'telepon', title: 'Percakapan yang berjalan lima menit', body:
        p('Anggaplah kamu mengurus aplikasi peminjaman buku di beberapa perpustakaan daerah. Setelah menerima laporan satu kata tadi, kamu menelepon. Kamu menahan diri untuk tidak meminta versi aplikasi atau tangkapan layar. Kamu bertanya tentang pekerjaannya.') +
        chat('Dari satu kata ke satu kejadian', 'Contoh percakapan. Pertanyaannya pendek, dan tidak satu pun memakai istilah teknis.',
          { who: 'Kamu', text: 'Tadi sedang mau mengerjakan apa?', me: true },
          { who: 'Petugas', text: 'Ada anggota mengembalikan buku. Bukunya saya cari, statusnya masih Dipinjam.' },
          { who: 'Kamu', text: 'Terakhir menekan apa, lalu muncul apa?', me: true },
          { who: 'Petugas', text: 'Tombol Kembalikan. Muncul tulisan Error. Memang cuma itu.' },
          { who: 'Kamu', text: 'Ada yang berbeda dari biasanya sebelum itu?', me: true },
          { who: 'Petugas', text: 'Hmm. Oh, bukunya tadi pagi sempat masuk kotak pengembalian di depan.' }) +
        p('Kalimat terakhir membuka semuanya. Rekannya sudah memproses isi kotak itu dari komputer lain. Buku tersebut sudah kembali, sementara daftar di layar petugas belum dimuat ulang. Server menolak pengembalian kedua, dan penolakannya benar.',
          'Lihat apa yang tidak terjadi dalam percakapan itu. Tidak ada istilah teknis, tidak ada tuduhan, dan tidak ada permintaan mengulang dari awal. Petugas hanya menceritakan paginya, sementara kamu memungut bagian yang bisa dicocokkan dengan sistem.') },
      { id: 'peran', title: 'Tiap pertanyaan mencari hal yang berbeda', body:
        p('Ketiganya terdengar seperti obrolan biasa. Kalau diperhatikan, masing-masing mengisi satu bagian yang kamu butuhkan untuk mencari penyebab.') +
        table(['Pertanyaan', 'Yang kamu dapat', 'Gunanya'],
          ['Sedang mau mengerjakan apa?', 'Tujuan dan data yang disentuh', 'Tahu halaman dan catatan mana yang dibuka'],
          ['Terakhir menekan apa, lalu muncul apa?', 'Aksi pemicu dan hasilnya', 'Tahu permintaan mana yang gagal'],
          ['Apa yang berbeda dari biasanya?', 'Keadaan yang tidak umum', 'Tahu kenapa kali ini gagal']) +
        p('Pertanyaan pertama mempersempit tempat. Pertanyaan kedua mempersempit saat. Pertanyaan ketiga memberi petunjuk tentang sebab, tanpa meminta pelapor menebak sebabnya.') },
      { id: 'urutan', title: 'Kenapa urutannya begitu', body:
        p('Ingatan orang tersusun mengikuti kejadian. Kalau kamu langsung bertanya “apa yang berbeda?”, orang bingung mulai dari mana dan biasanya menjawab “tidak ada, seperti biasa”. Setelah ia menceritakan tujuan dan langkah terakhirnya, ia sudah berdiri lagi di momen itu. Hal yang janggal jadi lebih mudah terlihat.',
          'Pertanyaan tentang tujuan juga ringan. Semua orang tahu tadi ia mau apa. Jawaban pertama yang mudah membuat orang merasa mampu membantu, dan perasaan itu penting bagi seseorang yang mungkin sedang mengira dirinya salah menekan.',
          'Ada keuntungan lain. Tujuan sering menyingkap bahwa masalahnya terletak di tempat yang tidak kamu duga. Orang yang bilang “cetaknya error” bisa saja sebenarnya ingin memperpanjang pinjaman dan mencetak bukti hanya karena tidak menemukan tombolnya.') },
      { id: 'cocokkan', title: 'Bawa ceritanya ke catatan sistem', body:
        p('Cerita manusia belum menjadi bukti. Ia menjadi alat pencari. Dengan perkiraan jam, nama cabang, dan aksi yang ditekan, kamu bisa membuka catatan server dan mencari satu permintaan yang cocok.') +
        fig('Cerita menuntun, catatan memastikan', 'Kotak yang disorot berasal dari manusia. Sisanya bisa kamu periksa sendiri.',
          row(node('Cerita', 'Kembalikan buku, sekitar pukul 9', true), arr(), node('Catatan server', 'Satu permintaan ditolak'), arr(), node('Alasan', 'Buku sudah kembali'), arr(), node('Kode layar', 'Alasan dibuang, tampil “Error”'))) +
        p('Kalau cerita dan catatan bertentangan, jangan buru-buru memenangkan salah satunya. Pelapor bisa keliru soal jam. Catatanmu juga bisa bolong, misalnya karena permintaannya tidak pernah sampai ke server. Pertentangan itu sendiri adalah petunjuk.',
          'Catat hasil pencocokan itu di samping ceritanya, lengkap dengan jam yang benar menurut server. Kalau besok ada perpustakaan lain yang mengalami hal serupa, kamu tinggal membandingkan dua kejadian. Dua cerita dengan alasan penolakan yang sama jauh lebih meyakinkan daripada satu, dan pola semacam itu sulit terlihat bila keterangannya hanya tinggal di ingatanmu.') },
      { id: 'batas', title: 'Kapan tiga pertanyaan tidak cukup', body:
        p('Masalah yang muncul sesekali kadang butuh beberapa cerita sebelum polanya terlihat. Satu orang ingat jaringannya lambat, orang lain ingat baru berganti giliran jaga. Kumpulkan jawabannya berdampingan, lalu cari yang sama.',
          'Ada pula kerusakan yang memang tidak terlihat dari depan layar, seperti angka laporan yang meleset sejak beberapa hari lalu. Pelapor hanya bisa mengatakan kapan ia menyadarinya. Untuk kasus semacam ini, penelusuran data lebih berguna daripada wawancara panjang.',
          'Jaga juga nadanya. Tiga pertanyaan yang ditembakkan beruntun lewat pesan terasa seperti pemeriksaan. Ajukan satu, tunggu jawabannya, lalu lanjutkan dari kata yang ia pakai. Kalau ia menyebut “tombol hijau”, pakailah “tombol hijau” juga. Setelah ketemu, ' + b('ceritakan hasilnya') + '. Orang yang tahu bahwa keterangannya berguna akan memberi keterangan yang lebih baik lain kali.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w15-20-layarnya-memang-cuma-error',
    title: '“Tulisannya Ya Itu, Error”: Saat Kesalmu Salah Alamat',
    excerpt: 'Kamu mengira laporannya asal-asalan, lalu membuka kode dan menemukan bahwa pelapor menyalin layar dengan tepat. Ini sepuluh menit setelah momen itu.',
    tags: ['Debugging', 'Kebiasaan kerja'],
    lead: '“Tulisannya bagaimana, Pak?” tanyamu kepada penjaga loket bus. “Ya itu, Error.” Kamu menarik napas, membuka kode, dan mendapati bahwa jawabannya akurat sampai ke hurufnya.',
    sections: [
      { id: 'momen', title: 'Diam sebentar di depan kode', body:
        p('Sejak pagi kamu menunggu keterangan yang lebih panjang dari loket di terminal. Kamu sudah sempat mengeluh kepada rekan sebelah. Lalu kamu mencari teks itu di dalam kode aplikasi tiket, dan menemukan bagian yang kira-kira berbunyi begini:') +
        pre('try {\n  await cetakTiket(kursi);\n} catch (e) {\n  tampilkanPesan("Error");\n}') +
        p('Apa pun yang terjadi di dalam sana, layar hanya punya satu kata untuk diucapkan. Kursi sudah terjual, jadwal dibatalkan, jaringan putus, printer tidak terhubung: semuanya keluar sebagai lima huruf yang sama. Penjaga loket meneruskan seluruh informasi yang ia terima.',
          'Ingat lagi pesan-pesanmu sejak pagi. “Error yang bagaimana, Pak?” “Tulisannya apa persisnya?” Ia sudah menjawab dua kali dengan benar. Dari tempat duduknya, kamulah yang tampak tidak menyimak, dan calon penumpang di depannya ikut menunggu.') },
      { id: 'terjadi', title: 'Yang sebenarnya hilang, dan di mana', body:
        p('Keterangan yang kamu cari sebenarnya pernah ada. Server tahu bahwa kursi 7 sudah dijual dari loket sebelah. Ia bahkan mengirimkan alasannya. Alasan itu tiba di aplikasi, masuk ke variabel ' + c('e') + ', lalu tidak pernah dipakai.') +
        story('Perjalanan sebuah alasan', 'Informasinya tidak hilang di tangan pelapor. Ia hilang satu langkah sebelumnya.',
          { at: 'Server', title: '“Kursi 7 sudah terjual”', text: 'Alasannya jelas dan benar.', mood: 'up' },
          { at: 'Aplikasi', title: '“Error”', text: 'Alasannya diterima, lalu dibuang.', tag: 'hilang di sini', mood: 'down' },
          { at: 'Loket', title: '“Error, Pak”', text: 'Orangnya menyalin yang ia lihat.' },
          { at: 'Mejamu', title: '“Laporannya tidak jelas”', text: 'Kamu menyalahkan ujung yang paling jauh.', mood: 'down' }) +
        p('Rasa malu kecil saat menyadarinya itu wajar, apalagi kalau baris itu kamu sendiri yang menulis. Kode seperti ini biasanya lahir di hari yang sibuk, dengan niat “nanti dirapikan”. Yang perlu dijaga sekarang adalah apa yang kamu lakukan setelahnya.') },
      { id: 'tanda', title: 'Tanda bahwa layarmu yang kabur', body:
        p('Kamu bisa menduganya bahkan sebelum membuka kode. Perhatikan beberapa tanda ini:') +
        ul('Beberapa orang berbeda, di tempat berbeda, memakai kata yang persis sama.',
          'Pelapor mengulang jawabannya saat ditanya lagi, seolah heran kamu tidak percaya.',
          'Tangkapan layar yang akhirnya dikirim ternyata tidak menambah informasi apa pun.',
          'Dua masalah yang jelas berbeda dilaporkan dengan kalimat yang sama.') +
        p('Kalau dua dari empat tanda itu muncul, berhentilah meminta keterangan tambahan. Buka sumber pesannya.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        ol(b('Akui kepada pelapor.') + ' Satu kalimat cukup: “Bapak benar, layarnya memang hanya menulis itu. Saya cari dari sini.” Kalimat ini mengembalikan kepercayaan yang mungkin sempat turun.',
          b('Beri jalan sementara.') + ' Minta ia memuat ulang daftar kursi sebelum menjual, supaya antrean tetap bergerak.',
          b('Cari alasan aslinya.') + ' Dengan nomor kursi dan perkiraan jam, temukan jawaban server untuk permintaan itu.',
          b('Catat baris kodenya.') + ' Simpan lokasi pesan umum tadi di tiket, lengkap dengan daftar alasan yang selama ini tertutup olehnya.') +
        p('Tahan keinginan untuk langsung merombak semua pesan sore itu juga. Pekerjaan mendesaknya adalah menolong satu loket. Merapikan seluruh pesan layak direncanakan tersendiri, dan perlu persetujuan soal kata-katanya.') },
      { id: 'tambalan', title: 'Perbaikan kecil yang aman untuk hari itu', body:
        p('Kalau kamu ingin meninggalkan sesuatu yang lebih baik sebelum pulang, mulailah dari yang risikonya rendah. Tangani satu alasan yang sudah kamu pahami, misalnya kursi yang sudah terjual. Untuk alasan lain, tambahkan kode rujukan pendek yang juga tersimpan di catatan server.') +
        quote('“Tiket belum tercetak. Coba lagi, atau sebutkan kode K7-204 kepada tim aplikasi.”') +
        p('Kode rujukan memberi pelapor sesuatu yang konkret untuk disebut. Hindari menampilkan pesan mentah dari server apa adanya. Isinya bisa berupa istilah basis data yang menakutkan, atau rincian sistem yang tidak pantas dilihat orang di depan loket.') },
      { id: 'kecuali', title: 'Kalau ternyata layarnya sudah jelas', body:
        p('Kadang pemeriksaanmu menunjukkan sebaliknya. Pesannya lengkap, dan pelapor memang hanya menulis ringkasannya karena terburu-buru. Tidak masalah. Kamu tetap mendapat hal berharga: kepastian bahwa pesan itu terlalu panjang untuk diingat, atau terlalu cepat hilang untuk dibaca. Dua-duanya bisa kamu perbaiki dari sisi layar, tanpa meminta penjaga loket berubah.',
          'Setelah urusan loketnya selesai, luangkan beberapa menit untuk mencari teks “Error” di seluruh kode. Jumlah tempat yang muncul adalah gambaran kasar dari banyaknya laporan kabur yang masih akan datang. Tandai yang berada di jalur penjualan tiket sebagai yang pertama dirapikan, karena di sanalah orang melapor sambil dikejar antrean.',
          'Kalau rekan yang tadi mendengarmu mengeluh masih duduk di sebelah, ceritakan juga temuannya. Keluhan yang sudah telanjur diucapkan layak dibetulkan dengan suara yang sama jelasnya, supaya penjaga loket itu tidak dikenal sebagai pelapor yang asal.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w15-21-laporan-meniru-layar',
    title: 'Mutu Laporan Bug Mengikuti Mutu Pesan di Layar',
    excerpt: 'Pengguna melaporkan kata yang kamu sediakan. Kalau layarnya kabur, laporannya ikut kabur. Pahami hubungan ini, contohnya di luar aplikasi, dan batasnya.',
    tags: ['UX', 'Error handling'],
    lead: 'Orang jarang menciptakan istilah baru saat melapor. Mereka memungut kata terdekat, dan kata yang paling dekat biasanya baru saja muncul di layar buatanmu.',
    sections: [
      { id: 'prinsip', title: 'Layar menyediakan kosakatanya', body:
        p('Cobalah melihat laporan bug sebagai kutipan. Di mesin parkir, layar menulis “Kartu tidak dikenali”, lalu pengemudi berkata kepada petugas, “Kartunya tidak dikenali.” Ganti tulisan itu menjadi “Gagal”, dan petugas akan mendengar, “Gagal, Mas.” Orangnya sama, kejadiannya sama, kemampuannya bercerita sama. Hanya bahan kutipannya yang berubah.',
          'Jadi, ' + b('kualitas laporan yang kamu terima sebagian besar sudah ditentukan ketika kamu menulis pesan errornya') + '. Mengajari ribuan pengguna cara melapor hampir mustahil. Mengubah satu kalimat di layar bisa dilakukan hari ini.') },
      { id: 'mengapa', title: 'Kenapa orang mengutip', body:
        p('Ada tiga alasan yang masuk akal. Pertama, pengguna tidak punya nama untuk hal yang ia alami. Ia tahu gerbang parkir tidak terbuka, tetapi tidak tahu bahwa itu disebut kegagalan validasi. Kata di layar menjadi satu-satunya istilah resmi yang ia pegang.',
          'Kedua, mengutip terasa aman. Orang takut salah menjelaskan, sedangkan menyalin tulisan sistem tidak mungkin disalahkan. Ketiga, mengutip itu cepat. Dengan mobil lain membunyikan klakson di belakang, tidak ada yang mau menyusun paragraf.') +
        vs('Tulisan di layar dan laporan yang lahir', 'Layar menulis', 'Yang kamu terima',
          ['“Error”', '“Error, Mas.”'],
          ['“Kode 0x04”', '“Muncul angka-angka.”'],
          ['“Saldo kartu kurang Rp2.000”', 'Tidak ada laporan. Ia mengisi saldo.'],
          ['“Kartu ini sudah dipakai keluar pukul 08.10”', '“Katanya sudah keluar, padahal mobil saya masih di dalam.”']) +
        p('Perhatikan baris terakhir. Laporan itu sudah menyebut keadaan data dan pertentangannya dengan kenyataan. Kamu hampir tidak perlu bertanya lagi.') },
      { id: 'dua-hasil', title: 'Pesan yang jelas punya dua hasil baik', body:
        p('Hasil pertama tampak di baris ketiga: laporannya tidak pernah ada, karena orangnya bisa menyelesaikan sendiri. Hasil kedua muncul saat masalahnya memang perlu bantuan. Laporannya datang membawa petunjuk.',
          'Ini juga memberi cara membaca tumpukan laporan yang masuk. Kalau separuhnya berisi kalimat yang sama persis, periksa apakah kalimat itu menutupi beberapa kejadian berbeda. Pesan yang terlalu umum menggabungkan masalah yang seharusnya terpisah, sehingga kamu mengira sedang mengejar satu bug, padahal ada empat.',
          'Coba pula arah sebaliknya. Ketika sebuah pesan baru saja kamu perjelas, bandingkan laporan sebelum dan sesudahnya. Kata-kata pengguna akan bergeser mengikuti kalimat barumu, dan pergeseran itu memberi tahu bagian mana yang benar-benar dibaca orang.') },
      { id: 'domain-lain', title: 'Lampu di dasbor mobil', body:
        p('Hal serupa terjadi di kendaraan. Satu lampu mesin yang menyala kuning membuat pemilik mobil berkata, “Lampunya nyala.” Ia tidak bisa berkata lebih banyak, karena lampu itu mewakili sangat banyak kemungkinan. Bandingkan dengan indikator tekanan ban yang menunjukkan ban kiri belakang. Pemilik mobil yang sama kini datang dan berkata, “Ban kiri belakang kurang angin.”',
          'Pabrik mobil punya jawaban untuk lampu yang umum itu: ada kode yang bisa dibaca dengan alat di bengkel. Aplikasi bisa meniru susunan tersebut. Kalimat sederhana untuk pengguna, kode rujukan untuk dicatat, dan rincian teknis yang tersimpan di server.') +
        screens('Tiga lapis untuk satu kegagalan', 'Orang membaca kalimatnya. Kamu memakai kodenya untuk mencari rincian.',
          { name: 'Kabur', state: 'error', text: 'Error' },
          { name: 'Menakutkan', state: 'error', text: 'NullPointer at Gate.java:88' },
          { name: 'Menolong', state: 'error', text: 'Kartu belum terbaca. Tempel ulang. Kode P-12', button: 'Panggil petugas' }) },
      { id: 'batas', title: 'Di mana prinsip ini berhenti', body:
        p('Pesan yang jelas tidak menolong ketika layarnya tidak tahu ada yang salah. Kalau tarif parkir dihitung keliru dan tampil dengan rapi, tidak ada kalimat error untuk dikutip. Laporannya akan berupa keluhan bebas, dan kamu tetap perlu bertanya.',
          'Ada juga keterangan yang memang tidak boleh terlalu terbuka. Halaman masuk sebaiknya menulis “Email atau kata sandi salah” tanpa menunjuk yang mana, karena jawaban rinci membantu orang yang sedang menebak akun milik orang lain. Kejelasan di sini berarti memberi langkah berikutnya, seperti tautan atur ulang kata sandi.',
          'Terakhir, jangan mengarang kepastian. Kalau aplikasi tidak tahu penyebabnya, tulislah bahwa penyebabnya belum diketahui. Pesan yang terdengar yakin tetapi keliru akan dikutip juga, lalu mengirimmu mencari di tempat yang salah.') },
      { id: 'pakai', title: 'Satu kebiasaan untuk memakainya', body:
        p('Sebelum menyimpan sebuah pesan error, bacalah keras-keras seolah kamu petugas yang mendengarnya lewat radio. Kalau kamu harus bertanya “error yang mana?”, kalimatnya belum selesai. Perbaikan paling murah untuk laporan bulan depan ada di baris yang sedang kamu ketik sekarang.',
          'Ujian radio ini bekerja karena menghapus semua bantuan yang biasanya kamu punya: tangkapan layar, catatan server, dan pengetahuanmu tentang kode. Yang tersisa hanya kalimatnya, persis seperti yang akan dibawa pengemudi kepada petugas parkir.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w15-22-jangan-tanya-kenapa-error',
    title: 'Mitos: “Tanya Saja Pelapornya, Errornya Kenapa”',
    excerpt: 'Bertanya “kenapa bisa error?” terdengar seperti jalan pintas. Kenyataannya, kamu mengundang tebakan yang terdengar yakin dan sulit dilepaskan lagi.',
    tags: ['Debugging', 'Komunikasi'],
    lead: '“Kayaknya servernya penuh deh.” Kalimat itu datang dari penjaga gudang yang belum pernah melihat server. Anehnya, sepuluh menit kemudian kamu benar-benar sedang memeriksa kapasitas server.',
    sections: [
      { id: 'masuk-akal', title: 'Kenapa pertanyaan ini terasa wajar', body:
        p('Kamu butuh penyebab. Orang yang mengalami kejadiannya ada di ujung telepon. Menanyakan penyebab kepada saksi terdekat rasanya efisien, dan dalam percakapan sehari-hari memang begitulah kita bicara. Gelas pecah, kita bertanya “kok bisa?”',
          'Untuk gelas, pertanyaan itu berhasil karena sebabnya terlihat oleh mata. Untuk aplikasi stok toko bangunan, sebabnya berada di balik layar. Penjaga gudang melihat jumlah semen berubah menjadi nol. Ia tidak melihat dua proses yang menulis angka pada saat bersamaan.',
          'Ada juga harapan yang lebih manusiawi. Kalau pelapor menyebut sebabnya, pekerjaanmu terasa sudah setengah jalan. Kamu tidak perlu memulai dari halaman kosong. Karena itulah jawaban yang terdengar yakin begitu menggoda untuk langsung dipercaya, terutama pada hari ketika tiga pekerjaan lain sedang menunggumu.') },
      { id: 'harga', title: 'Harga sebuah tebakan', body:
        p('Orang yang ditanya “kenapa” merasa wajib menjawab, karena diam terasa tidak sopan. Maka ia menyusun sebab dari bahan yang ia punya: sinyal, server, hujan, pembaruan ponsel. Jawabannya tulus. Masalahnya ada pada apa yang terjadi di kepalamu setelah itu.') +
        story('Satu tebakan, setengah hari', 'Contoh alur. Tebakannya masuk akal, dan di situlah bahayanya.',
          { at: '09.10', title: '“Kenapa, Pak?”', text: '“Sinyalnya jelek barangkali.”' },
          { at: '09.30', title: 'Kamu memeriksa jaringan', text: 'Memang ada beberapa koneksi putus. Cocok!', mood: 'down' },
          { at: '11.00', title: 'Penanganan sinyal ditambah', text: 'Stok semen tetap menjadi nol.', mood: 'down' },
          { at: '13.00', title: '“Tadi menekan apa?”', text: '“Ubah satuan, dari sak ke kilo.”', tag: 'petunjuk asli', mood: 'up' }) +
        p('Begitu punya dugaan, kita cenderung mencari hal yang mendukungnya. Koneksi putus selalu bisa ditemukan di catatan mana pun, jadi dugaan soal sinyal hampir selalu tampak terbukti. Petunjuk yang asli baru muncul setelah pertanyaannya diganti.',
          'Ada ongkos lain yang lebih halus. “Kenapa bisa error?” mudah terdengar seperti “Bapak melakukan apa?” Orang yang merasa dituduh akan memilih ceritanya dengan hati-hati, dan bagian yang memalukan akan ia lewati. Sering kali justru bagian itu yang kamu perlukan.') },
      { id: 'ganti', title: 'Tanyakan yang bisa dilihat dan dilakukan', body:
        p('Keyakinan penggantinya sederhana: ' + b('pelapor ahli dalam kejadiannya, kamu ahli dalam penyebabnya') + '. Mintalah bahan dari bidang yang ia kuasai.') +
        table(['Pertanyaan yang mengundang tebakan', 'Pertanyaan yang mengundang fakta'],
          ['Kenapa bisa error?', 'Apa yang muncul setelah tombolnya ditekan?'],
          ['Internetnya jelek ya?', 'Aplikasi lain di HP itu bisa dibuka saat itu?'],
          ['Salah input, mungkin?', 'Angka apa yang tadi diketik?'],
          ['Sejak pembaruan kemarin, bukan?', 'Kapan terakhir kali ini berjalan lancar?']) +
        p('Kolom kiri juga menunjukkan jebakan kedua. Pertanyaan yang sudah membawa jawaban membuat orang mengangguk supaya percakapannya cepat selesai. Kalau kamu bertanya “sejak pembaruan kemarin, kan?”, kamu akan mendengar “iya” dari orang yang tidak ingat.') },
      { id: 'telanjur', title: 'Kalau tebakannya sudah telanjur datang', body:
        p('Pelapor kerap menawarkan sebab tanpa diminta. Jangan memotong atau mengoreksinya. Tebakan itu berisi pengamatan yang terbungkus kesimpulan, jadi bukalah bungkusnya.') +
        chat('Membuka bungkus sebuah tebakan', 'Satu pertanyaan mengubah kesimpulan menjadi pengamatan.',
          { who: 'Gudang', text: 'Kayaknya servernya penuh.' },
          { who: 'Kamu', text: 'Bisa jadi, nanti saya cek. Apa yang Bapak lihat sampai mengira begitu?', me: true },
          { who: 'Gudang', text: 'Setelah ganti satuan, layarnya lama sekali. Terus stoknya nol.' }) +
        p('Sekarang kamu punya aksi, gejala, dan urutannya. Catat tebakannya juga, di tempat terpisah dengan label “dugaan pelapor”. Kadang ia benar, dan kamu tidak ingin membuangnya.',
          'Beri juga batas waktu untuk dugaan mana pun, termasuk dugaanmu sendiri. Misalnya, kamu memeriksa soal kapasitas server selama lima belas menit. Kalau tidak ada bukti yang langsung berhubungan dengan stok semen, kembali ke ceritanya dan ajukan satu pertanyaan lagi. Batas ini mencegah sebuah kalimat sopan di telepon menghabiskan setengah harimu.') },
      { id: 'benar', title: 'Kapan “kenapa” boleh ditanyakan', body:
        p('Ada pelapor yang memang bisa menjawab. Rekan sesama programmer, admin sistem, atau pengguna yang sudah menguji beberapa kemungkinan sering datang dengan dugaan yang beralasan. Kepada mereka, “menurutmu kenapa?” adalah pertanyaan bagus. Lanjutkan dengan “apa yang sudah kamu coba untuk memastikannya?”',
          '“Kenapa” juga berguna untuk memahami keputusan orang. “Kenapa Bapak mengganti satuannya?” bisa menyingkap bahwa pemasok mengirim semen dengan kemasan baru. Itu alasan kerja, dan hanya dia yang tahu. Sampaikan dengan nada ingin mengerti, misalnya “apa yang membuat satuannya perlu diganti?”',
          'Bedanya tipis tetapi nyata. Alasan di balik tindakannya milik pelapor. Alasan di balik rusaknya aplikasi adalah pekerjaanmu, dan kamu akan sampai lebih cepat dengan bahan yang jujur.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w15-23-catatan-tiga-pertanyaan-di-monitor',
    title: 'Memakai Tiga Pertanyaan dari Pesan Masuk sampai Dugaan',
    excerpt: 'Latihan lengkap dengan aplikasi absensi sekolah: cara membuka, bertanya, menunggu, mengulang cerita, dan menulis catatan yang siap dipakai mencari bug.',
    tags: ['Debugging', 'Praktik'],
    lead: '“Absennya ngaco.” Pesan itu dikirim seorang guru lima menit sebelum pelajaran berikutnya. Mari kerjakan sampai menjadi dugaan yang bisa diperiksa, langkah demi langkah.',
    sections: [
      { id: 'siapkan', title: 'Langkah 1: siapkan kertas dan waktu', body:
        p('Tulis kartu kecil berikut dan tempel di pinggir monitor. Kamu akan membutuhkannya justru ketika sedang panik, saat kepala lebih suka melompat ke dugaan.') +
        pre('1. Tadi sedang mau mengerjakan apa?\n2. Yang terakhir ditekan apa,\n   lalu apa yang muncul?\n3. Ada yang berbeda dari biasanya\n   sebelum itu?  (tunggu)') +
        p('Lalu pilih waktunya. Guru itu harus masuk kelas, jadi kirim pesan yang menghormati jamnya: “Sudah saya terima, Bu. Boleh saya telepon sebentar saat istirahat, sekitar lima menit? Untuk sekarang absennya dicatat di kertas dulu, nanti kita masukkan bersama.”',
          'Pesan itu melakukan dua hal sekaligus. Guru tersebut tahu bahwa keluhannya sampai, dan data hari itu tidak hilang selama kamu mencari penyebabnya. Selagi menunggu jam istirahat, buka halaman absensi yang ia pakai supaya kamu bisa membayangkan layarnya saat ia bercerita.') },
      { id: 'tanya', title: 'Langkah 2: ajukan berurutan, catat kata aslinya', body:
        p('Saat menelepon, tulis jawaban dengan kata yang ia pakai. Jangan menerjemahkannya ke istilah teknis selagi mendengarkan. Terjemahan yang terlalu dini membuatmu kehilangan rincian.') +
        table(['Pertanyaan', 'Jawaban guru, apa adanya'],
          ['Mau mengerjakan apa?', '“Mengabsen kelas 8B, jam ketiga.”'],
          ['Terakhir menekan apa, muncul apa?', '“Simpan. Katanya tersimpan. Pas saya buka lagi, yang hadir jadi tidak hadir semua.”'],
          ['Yang berbeda dari biasanya?', '“Tidak ada… sebentar. Tadi saya menggantikan guru yang izin.”']) +
        p('Perhatikan tiga titik di jawaban terakhir. Jawaban pertamanya “tidak ada”. Yang berguna datang setelah jeda.') },
      { id: 'jeda', title: 'Langkah 3: tahan diri selama jeda', body:
        p('Setelah pertanyaan ketiga, hitung perlahan sampai lima di dalam hati. Rasanya canggung, terutama lewat telepon. Orang di seberang sedang memutar ulang paginya, dan ia baru saja memutuskan bahwa sebuah hal “tidak penting”. Beri ia kesempatan berubah pikiran.',
          'Kalau tetap buntu, tawarkan kategori tanpa menawarkan jawaban: perangkatnya, orangnya, waktunya, atau datanya. “Perangkatnya sama seperti kemarin?” lebih baik daripada “pasti karena ganti HP, ya?”') },
      { id: 'ulang', title: 'Langkah 4: ceritakan kembali', body:
        p('Sebelum menutup telepon, ulangi kejadiannya dalam satu tarikan napas. Ini memeriksa pemahamanmu dan memancing koreksi.') +
        chat('Koreksi datang saat cerita diulang', 'Contoh percakapan. Mendengar versimu membuat pelapor ingat bagian yang terlewat.',
          { who: 'Kamu', text: 'Jadi Ibu menggantikan guru lain, membuka 8B, menandai hadir, lalu Simpan. Setelah dibuka lagi, semuanya tidak hadir. Betul?', me: true },
          { who: 'Guru', text: 'Betul. Oh, waktu dibuka lagi itu dari akun guru yang izin, di laptop ruang guru.' },
          { who: 'Kamu', text: 'Wah, itu membantu sekali. Saya cek dari sana, hasilnya saya kabari sebelum pulang sekolah.', me: true }) +
        p('Satu rincian baru: disimpan dari satu akun, dilihat dari akun lain. Tanpa pengulangan, kamu akan mencari kegagalan penyimpanan yang mungkin tidak pernah ada.') },
      { id: 'dugaan', title: 'Langkah 5: ubah menjadi dugaan yang bisa diuji', body:
        p('Barulah sekarang giliran kepalamu bekerja. Tulis satu dugaan beserta cara membantahnya:') +
        quote('Dugaan: absensi disimpan atas nama guru yang mengisi, sedangkan halaman kelas hanya membaca absensi milik guru yang terjadwal.',
          'Cara menguji: simpan absensi 8B dengan akun guru pengganti di server uji, lalu buka dengan akun guru terjadwal. Kalau hadirnya tetap tampil, dugaan ini gugur.') +
        p('Dugaan yang punya cara gugur mencegahmu mempertahankannya terlalu lama. Kalau meleset, kamu masih memegang cerita yang utuh dan bisa menyusun dugaan kedua tanpa menelepon lagi.',
          'Anggaplah dugaan ini lolos dalam pengujian: hadirnya memang hilang saat dibuka dari akun guru terjadwal. Kamu kini tahu bahwa datanya aman dan hanya tidak ditampilkan. Kabar itu layak disampaikan lebih dulu daripada rencana perbaikannya, karena hal yang paling dicemaskan guru adalah harus mengabsen ulang satu kelas.') },
      { id: 'periksa', title: 'Periksa sebelum menutup catatan', body:
        checks('Percakapanku sudah cukup kalau…',
          'Aku bisa menyebut tujuan pelapor tanpa menyebut nama tombol.',
          'Aku tahu aksi terakhir dan tulisan yang muncul, dalam kata aslinya.',
          'Aku memberi jeda setelah pertanyaan ketiga.',
          'Aku sudah mengulang ceritanya dan ia berkata “betul”.',
          'Aku tahu perkiraan jam dan akun yang dipakai.',
          'Ia tahu kapan akan mendengar kabar dariku.') +
        p('Baris yang belum tercentang memberi tahu apa yang perlu ditanyakan. Kalau hanya satu, kirim lewat pesan singkat saja.',
          'Di percobaan pertama, percakapan ini mungkin memakan sepuluh menit dan terasa kaku. Bawa kartunya beberapa kali lagi. Lama-lama ketiga pertanyaan itu keluar dengan bahasamu sendiri, dan kartunya tinggal menjadi pengaman untuk hari yang buruk.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w15-24-pertanyaan-yang-memecahkan-kasus',
    title: 'Pertanyaan Apa yang Pernah Membuka Kasusmu?',
    excerpt: 'Ingat satu bug yang tiba-tiba terang setelah satu pertanyaan sederhana. Bedah pertanyaannya, simpan, dan jadikan bekal untuk laporan berikutnya.',
    tags: ['Refleksi', 'Debugging'],
    lead: '“Siapa lagi yang memegang tablet itu?” Kadang sebuah kasus yang gelap berjam-jam selesai oleh satu kalimat seperti ini. Sayangnya, yang biasanya kita simpan hanya jawabannya.',
    sections: [
      { id: 'ingat', title: 'Pilih satu kasus, lalu mundur', body:
        p('Ambil satu bug yang pernah membuatmu buntu, kemudian terbuka secara tiba-tiba. Jangan pilih yang paling hebat. Pilih yang paling kamu ingat percakapannya.',
          'Tulis tiga hal di kertas: apa yang kamu yakini sebelum pertanyaan itu, bunyi pertanyaannya sedekat mungkin, dan apa yang berubah sesudahnya. Kalau kamu lupa siapa yang bertanya, itu pun menarik. Sering kali orangnya adalah rekan yang tidak tahu apa-apa tentang kasusnya.',
          'Beri jarak sejenak antara menulis dan menilai. Kasus yang sudah selesai terasa sederhana jika dilihat dari ujungnya, dan kamu mudah tergoda berkata “ya jelas saja”. Pada hari itu, tentu tidak jelas. Justru rasa buntu itulah yang membuat pertanyaannya bernilai.') +
        fig('Tiga catatan untuk satu kasus', 'Yang di tengah biasanya hilang dari ingatan. Tulislah lebih dulu.',
          row(node('Keyakinan awal', '“Pasti dari pembaruan”'), arr(), node('Pertanyaannya', '“Kamar mana saja yang kena?”', true), arr(), node('Yang berubah', 'Hanya kamar yang pernah dipindah'))) },
      { id: 'jenis', title: 'Pertanyaanmu termasuk jenis yang mana?', body:
        p('Pertanyaan yang memecahkan kasus umumnya menggeser perhatian ke tempat yang sudah kamu anggap beres. Cocokkan milikmu dengan tabel ini. Contohnya dari aplikasi pemesanan kamar penginapan.') +
        table(['Jenis', 'Contoh', 'Yang diperiksanya'],
          ['Siapa lagi', '“Siapa lagi yang mengubah pesanan ini?”', 'Ada orang kedua'],
          ['Di mana', '“Itu di komputer resepsionis atau di HP?”', 'Perangkat berbeda'],
          ['Sebelumnya', '“Pesanannya pernah dipindah tanggal?”', 'Riwayat data'],
          ['Yang tidak kena', '“Kamar mana yang baik-baik saja?”', 'Pembeda antara dua kelompok'],
          ['Artinya apa', '“Selesai itu maksudnya sudah bayar?”', 'Kata yang ditafsirkan berbeda']) },
      { id: 'cermin', title: 'Apa yang dikatakan jawabanmu', body:
        ul(b('Kamu langsung menemukan satu pertanyaan.') + ' Coba cek berapa kali kamu memakainya lagi sejak itu. Kalau belum pernah, kamu punya alat bagus yang tersimpan di laci.',
          b('Kasusmu terbuka oleh pertanyaan orang lain.') + ' Artinya kamu terbantu oleh mata yang belum terbiasa. Jadwalkan bantuan itu lebih awal, misalnya setelah tiga puluh menit buntu, sebelum kamu lelah.',
          b('Yang kamu ingat hanya penemuan di kode.') + ' Mungkin kamu cenderung mencari sendirian. Lihat lagi kasus itu: adakah hal yang sebetulnya diketahui pelapor sejak awal?',
          b('Semua pertanyaanmu berawalan “kenapa”.') + ' Coba tulis ulang satu di antaranya menjadi pertanyaan tentang siapa, di mana, atau kapan. Bandingkan jenis jawaban yang mungkin datang.',
          b('Kamu tidak ingat satu pun.') + ' Wajar. Percakapan semacam ini jarang ditulis. Mulailah dari kasus berikutnya, selagi masih hangat.') },
      { id: 'terlambat', title: 'Kenapa baru ditanyakan belakangan?', body:
        p('Sekarang bagian yang lebih jujur. Pertanyaan itu sederhana, jadi apa yang menahannya sampai kamu buntu? Beri tanda pada penghalang yang paling mirip.') +
        dots('Yang biasa menahan pertanyaan mudah', 'Gambaran kasar tarikan tiap alasan, tanpa pengukuran. Urutkan ulang menurut pengalamanmu.',
          ['Merasa sudah tahu', 5, 'Dugaan awal menutup pertanyaan lain.'],
          ['Takut terdengar bodoh', 4, 'Pertanyaannya terlalu dasar untuk diucapkan.'],
          ['Tidak enak mengganggu', 3, 'Pelapor tampak sibuk.'],
          ['Tidak terpikir', 2, 'Benar-benar di luar bayangan.']) +
        p('Kalau jawabanmu adalah penghalang pertama, latihannya berupa menuliskan dugaan lalu bertanya “apa yang akan kulihat kalau aku keliru?” Kalau penghalangnya yang kedua, ingat bagaimana perasaanmu ketika orang lain mengajukan pertanyaan dasar yang membuka kasusmu. Kemungkinan besar kamu bersyukur dan tidak menganggapnya bodoh.',
          'Untuk rasa tidak enak mengganggu, bandingkan ongkosnya. Satu pertanyaan memakan satu menit waktu pelapor. Bug yang bertahan sehari lagi memakan jauh lebih banyak.') },
      { id: 'langkah', title: 'Satu langkah: buat laci pertanyaan', body:
        p('Buka catatan baru dan tulis pertanyaan tadi di baris pertama. Tambahkan situasinya dalam satu kalimat, supaya kelak kamu tahu kapan memakainya. Contoh: “Kamar mana yang baik-baik saja? Dipakai saat hanya sebagian data yang rusak.”',
          'Setiap kali sebuah kasus terbuka, tambahkan satu baris. Jangan mengejar jumlah. Lima atau enam pertanyaan yang lahir dari kasus nyata di tempat kerjamu lebih berguna daripada daftar panjang hasil menyalin, karena pertanyaan itu sudah tahu bentuk masalah yang sering kamu temui.',
          'Laci ini paling terasa gunanya ketika kamu membukanya sebelum buntu. Saat laporan baru datang dan kamu merasa sudah tahu jawabannya, ambil satu pertanyaan secara acak dan ajukan. Kalau dugaanmu memang benar, kamu hanya kehilangan semenit. Kalau keliru, kamu baru saja menghemat sore harimu.',
          'Kalau kamu bekerja bersama tim, bacakan satu isi lacimu saat makan siang dan minta satu dari mereka. Orang yang mengurus basis data menyimpan pertanyaan yang berbeda dari orang yang setiap hari berbicara dengan resepsionis, dan keduanya jarang saling mendengar.') },
    ],
  },
];
