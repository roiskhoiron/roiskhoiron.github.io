import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, screens, quad, dots, fig, row, node, arr, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w03-13-empat-keadaan-satu-layar',
    title: 'Satu Gambar Desain, Empat Keadaan Layar',
    excerpt: 'Desain biasanya menggambar layar yang sudah terisi. Tiga keadaan lain tetap akan muncul di tangan pengguna, dan sering kali ketiganya memakai wajah yang sama.',
    tags: ['Desain layar', 'Keadaan layar'],
    lead: 'Ambil satu halaman dari aplikasimu dan coba sebutkan semua wajah yang bisa ia tampilkan. Kalau jawabanmu cuma satu, tiga sisanya sedang ditentukan oleh kebetulan.',
    sections: [
      { id: 'kertas', title: 'Kertas yang dilipat dua kali', body:
        p('Kamu mengerjakan aplikasi jadwal dokter untuk puskesmas. Halaman utamanya daftar dokter hari ini: nama, poli, jam praktik, sisa kuota. Desainnya satu gambar, dengan delapan dokter yang fotonya ramah semua.',
          'Ambil selembar kertas, lipat dua kali, dan tulis satu keadaan di tiap kotak. ' + b('Memuat:') + ' permintaan sudah dikirim, jawabannya belum datang. ' + b('Kosong:') + ' jawaban datang dan isinya memang nol, misalnya hari libur. ' + b('Gagal:') + ' jaringan putus atau server bermasalah. ' + b('Terisi:') + ' inilah gambar dari desainer.',
          'Lalu buka kodenya dan cari apa yang tampil pada masing-masing. Banyak orang menemukan hal yang sama saat melakukan ini pertama kali: kotak terisi penuh coretan, tiga kotak lainnya putih.') },
      { id: 'wajah', title: 'Tiga arti dengan satu wajah', body:
        p('Putih yang sama membawa pesan yang bertolak belakang. Pasien yang melihatnya di pagi hari harus memilih: menunggu, datang besok, atau mencoba lagi. Pilihannya bergantung pada keadaan yang tidak ia ketahui.') +
        table(['Keadaan', 'Artinya', 'Yang sebaiknya dilakukan pasien'],
          ['Memuat', 'Jawaban sedang di jalan', 'Tunggu sebentar'],
          ['Kosong', 'Tidak ada praktik hari ini', 'Lihat jadwal besok'],
          ['Gagal', 'Jadwal belum bisa diambil', 'Coba lagi atau telepon'],
          ['Terisi', 'Ada dokter yang praktik', 'Pilih dan ambil nomor']) +
        p('Tertukarnya dua keadaan bisa berakibat nyata. Kalau kegagalan jaringan terlihat seperti hari libur, orang yang butuh berobat memutuskan tidak berangkat. Padahal dokternya ada.') },
      { id: 'asal', title: 'Dari mana lubangnya berasal', body:
        p('Mudah sekali menunjuk satu pihak, dan biasanya keliru. Desainer menggambar keadaan yang paling menjelaskan isi halaman, jadi ia memilih yang ramai. Kamu membangun yang digambar. Penguji memeriksa apakah hasilnya sama dengan gambar. Semua bekerja dengan baik, dan pertanyaan tentang tiga kotak lainnya jatuh di sela-sela meja.',
          'Kode ikut menyembunyikannya. Saat kesalahan terjadi, kebiasaan yang umum adalah mencatatnya di log lalu melanjutkan. Datanya tetap berupa daftar kosong seperti nilai awalnya. Layar kemudian menggambar daftar kosong itu dengan patuh, tanpa tahu bahwa kosongnya berasal dari kegagalan.') +
        fig('Tiga jalan menuju putih', 'Setelah melewati variabel yang sama, layar tidak bisa lagi membedakan asal kekosongannya.',
          row(node('Belum dijawab', 'nilai awal: daftar kosong'), node('Memang nol', 'jawaban: daftar kosong'), node('Gagal', 'dicatat di log saja')),
          row(arr(), node('Daftar kosong', 'tiga arti melebur', true), arr(), node('Layar putih', 'pasien menebak'))) },
      { id: 'pisah', title: 'Pisahkan keadaannya dulu, percantik nanti', body:
        p('Langkah pertama tidak membutuhkan desain. Kamu hanya perlu membuat aplikasi tahu sedang berada di keadaan mana, lalu menampilkan sesuatu yang berbeda untuk masing-masing.') +
        screens('Halaman jadwal dokter, empat wajah', 'Teks polos sudah cukup untuk membedakan. Ilustrasi boleh menyusul.',
          { name: 'Memuat', state: 'loading', text: 'Mengambil jadwal…' },
          { name: 'Kosong', state: 'empty', text: 'Tidak ada praktik hari ini.', button: 'Jadwal besok' },
          { name: 'Gagal', state: 'error', text: 'Jadwal belum bisa dimuat.', button: 'Coba lagi' },
          { name: 'Terisi', state: 'ok', text: '8 dokter praktik' }) +
        p('Bahkan versi paling sederhana ini sudah menghilangkan tebakan. Pasien tahu kapan harus menunggu, kapan harus menekan, dan kapan bisa menutup aplikasi dengan tenang.') },
      { id: 'dalam', title: 'Kotak terisi pun punya lapisan', body:
        p('Setelah empat kotaknya jelas, kamu akan melihat variasi di dalamnya. Terisi satu dokter tampak berbeda dari terisi empat puluh. Nama yang sangat panjang bisa merusak barisnya. Data lama yang masih tersimpan saat jaringan putus adalah campuran antara terisi dan gagal: jadwalnya ada, tetapi mungkin sudah berubah.',
          'Kosong juga bisa berasal dari beberapa sebab. Hari libur, pencarian yang tidak cocok, dan akses yang dibatasi membutuhkan kalimat berbeda.',
          'Kamu tidak perlu menggambar semuanya sekaligus. Empat kotak adalah titik awal untuk menemukan percabangan yang penting, dan untuk jadwal dokter, data lama yang tidak ditandai jelas termasuk yang penting.') },
      { id: 'batas', title: 'Di mana pembagian ini bisa disederhanakan', body:
        p('Halaman yang isinya sudah ikut terkirim bersama halamannya, seperti profil puskesmas, tidak memuat apa pun setelah terbuka. Empat kotak tidak berlaku di sana. Permintaan yang selalu selesai sangat cepat juga tidak wajib menampilkan tanda memuat, karena kedipan sesaat malah mengganggu.',
          'Yang perlu dihindari adalah kotak yang kosong karena tidak pernah ditanyakan. Kalau kamu menulis “tidak perlu” di salah satu kotak beserta alasannya, itu sudah keputusan. Kertas yang dilipat dua kali tadi hanya memintamu untuk membuatnya sebelum pasien pertama membuka aplikasi.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w03-14-saat-kotak-gagal-ternyata-putih',
    title: 'Saat Kotak “Gagal” Ternyata Juga Putih',
    excerpt: 'Kamu menelusuri kode untuk melihat apa yang tampil saat internet putus, dan jawabannya hanya sebaris catatan di log. Ini yang bisa dikerjakan sepuluh menit berikutnya.',
    tags: ['Penanganan galat', 'Keadaan layar'],
    lead: 'Kesalahannya tercatat rapi, lengkap dengan waktu dan pesannya. Satu-satunya yang tidak diberi tahu adalah orang yang sedang memegang ponsel.',
    sections: [
      { id: 'temuan', title: 'Baris kode yang membuatmu berhenti', body:
        p('Kamu sedang memeriksa halaman Pesanan Masuk di aplikasi rumah makan. Keadaan terisi aman. Keadaan kosong ternyata putih, dan kamu mencatatnya. Lalu kamu mencari apa yang terjadi ketika permintaan datanya gagal. Bentuknya kira-kira seperti ini:') +
        pre('let pesanan = [];\ntry {\n  pesanan = await ambilPesanan();\n} catch (e) {\n  console.error(e);\n}') +
        p('Secara teknis kodenya sopan. Aplikasi tidak macet dan kesalahannya tidak hilang. Namun setelah blok ' + c('catch') + ' selesai, ' + c('pesanan') + ' masih berupa daftar kosong, lalu layar menggambarnya. Dapur yang internetnya putus melihat hal yang sama dengan dapur yang sedang sepi pembeli.') },
      { id: 'arti', title: 'Kenapa ini lebih gawat daripada tampilan jelek', body:
        p('Layar putih pada akun baru membuat orang bingung. Putih karena gagal membuat orang ' + b('yakin pada hal yang salah') + '. Juru masak melihat tidak ada pesanan, menyimpulkan sedang sepi, lalu beristirahat. Di sisi lain, lima pembeli sudah membayar dan menunggu.') +
        story('Dua puluh menit di dapur', 'Contoh kejadian. Tidak ada orang yang ceroboh di dalamnya.',
          { at: '12.05', title: 'Jaringan putus', text: 'Halaman dimuat ulang dan permintaannya gagal.', mood: 'down' },
          { at: '12.06', title: 'Layar tampak tenang', text: 'Tidak ada pesanan yang terlihat. Dapur mengira sepi.', tag: 'salah baca' },
          { at: '12.15', title: 'Pembeli bertanya', text: 'Kasir menelepon dapur: “Pesanan meja luar sudah?”', mood: 'down' },
          { at: '12.25', title: 'Jaringan pulih', text: 'Lima pesanan muncul bersamaan, semuanya terlambat.', mood: 'down' }) +
        p('Kalau layar menulis “Pesanan belum bisa dimuat”, juru masak akan berjalan ke kasir pada pukul 12.06. Aplikasinya tetap gagal, tetapi pekerjaannya selamat.') },
      { id: 'tanda', title: 'Pola yang menandakan hal serupa', body:
        p('Satu temuan biasanya punya saudara, karena pola kode cenderung disalin. Cari tanda-tanda ini di bagian lain:') +
        ul('Blok ' + c('catch') + ' yang isinya hanya pencatatan.',
          'Nilai awal berupa daftar kosong atau angka nol tanpa penanda bahwa datanya belum tiba.',
          'Cadangan seperti ' + c('data ?? []') + ' yang diam-diam mengubah kegagalan menjadi kekosongan.',
          'Panggilan ' + c('fetch') + ' tanpa pemeriksaan ' + c('response.ok') + '. Jawaban berstatus 500 tidak otomatis dianggap galat oleh ' + c('fetch') + '.',
          'Teks “Tidak ada data” yang muncul ketika kamu mematikan internet.') +
        p('Tanda terakhir paling menipu. Ada tulisan, jadi terlihat sudah ditangani, padahal isinya keterangan yang keliru.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah menemukannya', body:
        p('Godaan terbesarnya adalah langsung merapikan semua halaman. Tahan sebentar dan kerjakan berurutan.') +
        ol(b('Buktikan dulu.') + ' Nyalakan mode pesawat, buka halamannya, ambil gambar. Dugaan dari membaca kode perlu dicocokkan dengan layar.',
          b('Tanyakan akibatnya.') + ' Siapa yang membuka halaman ini, dan keputusan apa yang ia ambil dari kekosongannya?',
          b('Beri nama keadaannya.') + ' Simpan status terpisah, misalnya memuat, siap, atau gagal, di samping datanya.',
          b('Tampilkan satu kalimat dan satu tombol.') + ' “Pesanan belum bisa dimuat. Coba lagi.” sudah memadai untuk hari ini.',
          b('Hitung saudaranya.') + ' Cari pola yang sama, tulis jumlahnya di tiket, dan urutkan berdasarkan akibat.') +
        p('Pencatatan di log tetap dipertahankan. Kamu membutuhkannya untuk mencari penyebab. Layar membutuhkan kabar untuk alasan yang lain.') },
      { id: 'bentuk', title: 'Bentuk kode yang membedakan', body:
        p('Perubahannya kecil. Yang penting, layar menerima status sehingga tidak perlu menebak dari panjang daftar.') +
        pre('let status = "memuat";\nlet pesanan = [];\ntry {\n  pesanan = await ambilPesanan();\n  status = "siap";\n} catch (e) {\n  console.error(e);\n  status = "gagal";\n}') +
        p('Sekarang kosong hanya berarti kosong ketika statusnya siap dan jumlahnya nol. Kalau pustaka pengambil data yang kamu pakai sudah menyediakan status semacam ini, pakai saja. Sering kali informasinya sudah ada dan belum pernah ditampilkan.') +
        quote('Saat jaringan putus tetapi data lama masih ada, tampilkan data itu dengan keterangan “Terakhir diperbarui 12.05”. Bagi dapur, daftar lama yang diberi tanda lebih berguna daripada layar galat penuh.') },
      { id: 'kecuali', title: 'Kapan kegagalan boleh diam', body:
        p('Tidak setiap galat perlu mengganggu pengguna. Kalau gambar hiasan gagal dimuat atau pengiriman statistik penggunaan gagal, cukup catat di log. Orang tidak kehilangan apa pun dan tidak bisa berbuat apa-apa.',
          'Ujinya satu: apakah pengguna akan memutuskan sesuatu berdasarkan yang ia lihat? Untuk daftar pesanan, saldo, jadwal, dan stok, jawabannya ya. Di tempat seperti itu, putih yang berasal dari kegagalan layak kamu kerjakan sebelum menutup laptop hari ini.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w03-15-empat-permintaan-dari-layar',
    title: 'Tunggu, Isi, Coba Lagi, atau Pakai: Empat Pesan Layar',
    excerpt: 'Setiap keadaan layar sedang meminta sesuatu dari penggunanya. Kalau permintaannya jelas, orang bergerak dengan yakin. Kalau samar, mereka menebak.',
    tags: ['Keadaan layar', 'Cara berpikir'],
    lead: 'Layar yang mengambil data selalu mengajukan permintaan kepada orang di depannya. Pertanyaannya, apakah orang itu tahu permintaan yang mana.',
    sections: [
      { id: 'prinsip', title: 'Keadaan adalah permintaan', body:
        p('Orang teknis membedakan keadaan layar dari sisi data: belum datang, datang tanpa isi, tidak jadi datang, datang dengan isi. Pembagian itu berguna untuk menulis kode. Untuk merancang layarnya, ada sudut pandang yang lebih menolong: ' + b('setiap keadaan meminta tindakan yang berbeda.')) +
        dots('Seberapa banyak pengguna harus bertindak', 'Titik menggambarkan bobot tindakannya, sebagai perbandingan kasar.',
          ['Memuat: tunggu', 1, 'Cukup sabar sebentar.'],
          ['Gagal: coba lagi', 3, 'Satu tindakan, mungkin memeriksa jaringan.'],
          ['Kosong: isi dulu', 4, 'Harus memulai sesuatu dari nol.'],
          ['Terisi: silakan pakai', 5, 'Seluruh pekerjaan sebenarnya ada di sini.']) +
        p('Begitu dilihat sebagai permintaan, tugas desainnya jadi jelas. Layar harus menyampaikan permintaan itu cukup terang supaya orang tidak melakukan tindakan milik keadaan lain.') },
      { id: 'salah', title: 'Apa yang terjadi kalau tertukar', body:
        p('Contohnya halaman pilih kursi kereta. Orang yang salah membaca keadaan akan mengerjakan hal yang masuk akal untuk keadaan yang salah.') +
        table(['Sebenarnya', 'Dikira', 'Akibatnya'],
          ['Memuat', 'Gagal', 'Menekan berkali-kali, permintaan menumpuk'],
          ['Gagal', 'Memuat', 'Menunggu lama untuk sesuatu yang tidak akan datang'],
          ['Gagal', 'Kosong', 'Mengira kursi habis, lalu membeli tiket lain'],
          ['Kosong', 'Memuat', 'Menunggu kursi yang memang tidak ada']) +
        p('Baris ketiga paling merugikan. Penumpang mengambil keputusan yang sulit dibatalkan karena jaringan sempat terputus beberapa detik. Dari sudut pandangnya, keputusan itu wajar. Layarnya yang mengirim pesan keliru.') },
      { id: 'urutan', title: 'Keadaan itu berpindah, bukan menetap', body:
        p('Empat keadaan mudah dibayangkan sebagai empat gambar terpisah. Di tangan pengguna, mereka adalah perjalanan. Perpindahannya ikut menentukan apakah layar terasa bisa dipercaya.') +
        fig('Perjalanan satu halaman', 'Setiap cabang butuh wajah sendiri. Dari gagal, orang harus bisa kembali ke memuat.',
          row(node('Memuat', 'tunggu'), arr(), ask('Ada jawaban?'), arr('ya'), ask('Ada isinya?'), arr('ya'), node('Terisi', 'silakan pakai', true)),
          row(node('Tidak ada jawaban', 'Gagal: coba lagi'), node('Tidak ada isinya', 'Kosong: isi dulu'))) +
        p('Perhatikan arah baliknya. Tombol “Coba lagi” harus mengembalikan layar ke keadaan memuat, supaya orang tahu tekanannya diterima. Kalau pesan gagal hanya diam di tempat sampai jawaban datang, ia akan menekan lagi.',
          'Ada juga pertanyaan soal lamanya. Memuat yang tidak pernah berakhir sebenarnya kegagalan yang belum diakui. Tetapkan batas waktu, lalu pindahkan ke keadaan gagal dengan jujur.') },
      { id: 'domain-lain', title: 'Pintu toko sudah lama mempraktikkannya', body:
        p('Bayangkan sebuah toko roti dengan pintu tertutup dan kaca gelap. Kamu berdiri di depannya tanpa tahu apakah tokonya belum buka, rotinya habis, atau pemiliknya sakit.',
          'Toko yang baik menggantung tulisan. “Sebentar, sedang memanggang, buka pukul tujuh” memintamu menunggu. “Habis hari ini, bisa pesan untuk besok” memintamu melakukan hal lain. “Tutup karena listrik padam” memberitahumu bahwa masalahnya di sana dan besok layak dicoba lagi.',
          'Rotinya sama-sama tidak ada pada ketiga keadaan itu. Yang membuatmu bisa mengatur pagi adalah tulisannya.') },
      { id: 'batas', title: 'Empat adalah jumlah paling sedikit', body:
        p('Pembagian empat ini alat bantu, dan kenyataannya sering lebih ramai. Beberapa keadaan yang layak diberi tempat ketika muncul di produkmu:') +
        ul(b('Terisi sebagian.') + ' Daftar pertama sudah tampil dan halaman berikutnya masih diambil.',
          b('Isi lama.') + ' Data tersimpan dari kunjungan sebelumnya, sementara jaringan sedang putus.',
          b('Tidak berhak.') + ' Datanya ada, tetapi orang ini tidak boleh melihatnya. Mencoba lagi tidak akan membantu.',
          b('Sedang disimpan.') + ' Permintaannya berasal dari pengguna, jadi ia ingin tahu apakah pekerjaannya aman.') +
        p('Pegangannya tetap sama. Kalau sebuah keadaan meminta tindakan yang berbeda, ia butuh wajah sendiri. Kalau tindakannya sama, dua keadaan boleh berbagi tampilan. Putusnya jaringan dan server yang sibuk, misalnya, sering cukup dilayani satu pesan dengan tombol yang sama.') },
      { id: 'pakai', title: 'Pertanyaan yang bisa dibawa ke meja', body:
        p('Lain kali kamu melihat rancangan sebuah layar, tunjuk satu keadaan dan tanyakan: “Di sini, orangnya diminta melakukan apa?” Jawaban yang baik hanya butuh satu kata kerja.',
          'Kalau orang di sekitarmu menjawab dengan kata kerja berbeda, pesannya belum tegas. Kalau jawabannya “tidak tahu”, kamu baru saja menemukan pengguna yang akan menebak. Memperbaikinya di tahap gambar jauh lebih ringan daripada setelah kursi keretanya terlanjur dibeli dua kali.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w03-16-tidak-ada-di-desain',
    title: 'Mitos: Tidak Digambar di Desain Berarti Tidak Perlu',
    excerpt: 'Berkas desain yang rapi bisa menyembunyikan tiga keadaan layar. Kenapa diamnya gambar sering disalahartikan, dan bagaimana menanyakannya tanpa menuduh.',
    tags: ['Kerja tim', 'Desain layar'],
    lead: 'Dua belas anggota koperasi dengan foto cerah, saldo yang bulat, dan nama yang semuanya muat satu baris. Desainnya indah, dan hampir tidak ada akun sungguhan yang tampak begitu.',
    sections: [
      { id: 'wajar', title: 'Kenapa orang mempercayainya', body:
        p('Berkas desain terasa seperti kontrak. Orang yang lebih ahli soal tampilan sudah memikirkannya, sudah disetujui, dan sudah diberi ukuran sampai ke pikselnya. Kalau keadaan kosong memang penting, tentu sudah digambar.',
          'Ada pula alasan yang baik di baliknya. Kamu pernah diminta tidak menambah hal di luar rancangan, dan menghormati batas itu tanda profesional. Jadi ketika gambarnya tidak ada, kamu memilih diam.',
          'Persoalannya, gambar desain punya tugas khusus. Ia dipakai untuk menunjukkan ide, meminta persetujuan, dan menjelaskan susunan. Untuk tugas itu, layar yang ramai memang paling berguna. ' + b('Yang tidak tergambar sering kali hanya berarti belum dibicarakan.')) },
      { id: 'tetap', title: 'Layar tetap akan menampilkan sesuatu', body:
        p('Kode tidak bisa memilih untuk tidak tampil. Saat anggota koperasi baru membuka halaman Simpanan, aplikasinya pasti menggambar sesuatu. Kalau tidak ada orang yang memutuskan bentuknya, bentuk itu datang dari sisa-sisa: nilai awal sebuah variabel, kebiasaan pustaka, atau pesan bawaan berbahasa Inggris.') +
        vs('Yang digambar dan yang ditemui', 'Di berkas desain', 'Di ponsel anggota',
          ['12 anggota dengan foto', 'Belum ada simpanan sama sekali'],
          ['Data muncul seketika', 'Jaringan lambat di balai desa'],
          ['Nama pendek, satu baris', 'Nama panjang yang terpotong'],
          ['Semua berhasil', 'Server sedang diperbarui']) +
        p('Kolom kanan itu keadaan yang wajar terjadi. Dengan tidak menggambarnya, tim tidak menghapus keadaannya. Tim hanya menyerahkan keputusannya kepada kebetulan.') },
      { id: 'harga', title: 'Siapa yang akhirnya memutuskan', body:
        p('Dalam praktiknya, keputusan itu jatuh kepadamu pada jam yang paling buruk. Fiturnya hampir dirilis, penguji menemukan layar putih, lalu kamu mengetik “Data tidak ditemukan” dalam sepuluh detik supaya tiketnya bisa ditutup.',
          'Kalimat itu kemudian hidup bertahun-tahun. Ia menyapa setiap anggota baru koperasi, dibaca lebih banyak orang daripada halaman lain yang digambar dengan teliti. Desainernya mungkin baru melihatnya ketika ada yang mengirim tangkapan layar.',
          'Pembahasan ulang setelah rilis juga lebih mahal. Tata letak sudah jadi, jadwal sudah pindah ke fitur berikutnya, dan perubahan kecil harus bersaing dengan pekerjaan baru.') },
      { id: 'tanya', title: 'Satu pertanyaan saat menerima desain', body:
        p('Pengganti mitos ini adalah kebiasaan bertanya pada hari kamu menerima berkasnya. Pertanyaannya cukup satu: “Kalau datanya belum ada, layarnya seperti apa?”') +
        chat('Hari pertama menerima desain', 'Usulan sederhana membuat pertanyaannya terasa seperti bantuan.',
          { who: 'Kamu', text: 'Halaman Simpanan ini enak dibaca. Kalau anggotanya baru dan belum menyetor, tampilannya gimana ya?', me: true },
          { who: 'Desainer', text: 'Oh iya, belum kepikiran.' },
          { who: 'Kamu', text: 'Aku usul satu kalimat dan tombol “Cara menyetor”. Untuk memuat dan gagal, pakai pola yang sama di semua halaman?', me: true },
          { who: 'Desainer', text: 'Setuju. Polanya kubuat sore ini, kalimatnya kita susun bareng.' }) +
        p('Ada tiga hal yang membuat percakapan ini berjalan. Kamu memulainya dari orang yang memakai, kamu membawa usulan, dan kamu mengajukan pola bersama sehingga desainer tidak perlu menggambar tiga gambar tambahan untuk setiap halaman.',
          'Hindari kalimat “desainnya kurang lengkap”. Isinya mungkin tepat, tetapi orang akan sibuk membela berkasnya.') },
      { id: 'pola', title: 'Buat pola supaya tidak bertanya terus', body:
        p('Kalau pertanyaan yang sama muncul di setiap desain, timmu butuh kesepakatan. Contohnya:') +
        ul('Keadaan memuat memakai kerangka yang bentuknya mirip isi halaman.',
          'Keadaan gagal memakai satu komponen dengan pesan dan tombol “Coba lagi”.',
          'Keadaan kosong wajib ditulis khusus untuk tiap halaman, karena langkah berikutnya berbeda-beda.',
          'Setiap berkas desain punya catatan pendek untuk kalimat kosongnya, meski tanpa gambar.') +
        p('Dengan pola seperti itu, dua dari tiga keadaan hampir selesai dengan sendirinya. Tenaga tim bisa dipakai untuk keadaan kosong, yang memang paling butuh pemikiran.') },
      { id: 'benar', title: 'Saat “tidak perlu” memang tepat', body:
        p('Mitos ini kadang benar. Desainer bisa saja sengaja tidak menggambar keadaan kosong karena halamannya baru bisa dibuka setelah ada isinya. Tim yang sudah punya komponen baku juga tidak perlu menggambar ulang keadaan gagal di setiap berkas.',
          'Bedanya terletak pada bisa tidaknya seseorang menyebut alasannya. “Tidak digambar karena menunya baru muncul setelah setoran pertama” adalah keputusan. “Tidak digambar, jadi kukira tidak perlu” adalah tebakan.',
          'Kamu bisa membedakannya dengan bertanya sekali. Ongkosnya satu pesan pada hari pertama, ketika semua orang masih punya waktu untuk menjawab dengan baik.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w03-17-audit-satu-layar',
    title: 'Audit Satu Layar dengan Selembar Kertas',
    excerpt: 'Perlambat jaringan, pakai akun baru, nyalakan mode pesawat, lalu gambar yang kamu lihat. Dua kotak yang gambarnya sama menunjukkan pekerjaan berikutnya.',
    tags: ['Pengujian', 'Keadaan layar'],
    lead: 'Pilih satu halaman, siapkan kertas dan pensil. Dalam waktu singkat kamu akan tahu apa yang ditampilkan aplikasimu saat keadaannya tidak seindah gambar desain.',
    sections: [
      { id: 'pilih', title: 'Memilih layar yang tepat', body:
        p('Audit ini bekerja pada layar yang mengambil data dari tempat lain: daftar, laporan, hasil pencarian, atau detail pesanan. Pilih satu saja. Godaan untuk memeriksa seluruh aplikasi biasanya berakhir dengan daftar panjang yang tidak dikerjakan siapa pun.',
          'Untuk contoh, kita ambil halaman Riwayat Parkir di aplikasi langganan parkir gedung. Penyewa membukanya untuk melihat kapan kendaraannya masuk dan berapa biayanya. Halaman ini sering dibuka, dan angkanya dipakai untuk mengklaim penggantian ke kantor.',
          'Lipat kertas menjadi empat, beri nama kotaknya memuat, kosong, gagal, dan terisi. Tulis nama layarnya di atas.') },
      { id: 'pancing', title: 'Cara memancing tiap keadaan', body:
        p('Keadaan yang jarang muncul perlu dipaksa keluar. Untungnya, alatnya sudah tersedia di peramban dan ponselmu.') +
        table(['Keadaan', 'Cara memunculkan', 'Yang diperhatikan'],
          ['Memuat', 'Perlambat jaringan lewat panel Network di alat pengembang', 'Apa yang terlihat sebelum data tiba'],
          ['Kosong', 'Masuk dengan akun yang belum punya data', 'Adakah kalimat dan langkah berikutnya'],
          ['Gagal', 'Aktifkan mode pesawat, lalu buka layarnya', 'Apakah kegagalannya diakui'],
          ['Terisi', 'Akun biasa, lalu akun dengan banyak data', 'Isi satu, isi banyak, nama panjang']) +
        p('Pada aplikasi web, membuka ulang halaman dalam keadaan luring akan memunculkan halaman galat milik peramban. Supaya yang teruji adalah layarmu, buka aplikasinya dulu, matikan jaringan, baru pindah ke menu yang diaudit. Kamu juga bisa memblokir satu alamat permintaan saja dari alat pengembang.',
          'Uji satu kegagalan lagi bila sempat: server menjawab dengan status 500. Jaringan putus dan server bermasalah sering melewati jalur kode yang berbeda.') },
      { id: 'gambar', title: 'Gambar, jangan hanya mengingat', body:
        p('Setiap kali satu keadaan muncul, gambar sketsanya di kotak yang sesuai. Persegi untuk tombol, garis untuk teks, dan salin kalimatnya kata per kata. Tidak perlu bagus.',
          'Menggambar memaksamu melihat yang benar-benar ada. Kalau cuma mengingat, kamu akan berkata “ada pesannya kok”, padahal pesan itu hilang setelah tiga detik. Untuk yang bergerak cepat, rekam layar lalu putar perlahan.') +
        screens('Hasil sketsa Riwayat Parkir', 'Dua layar di tengah tidak bisa dibedakan. Itulah temuan utamanya.',
          { name: 'Memuat', state: 'loading', text: 'Lingkaran berputar' },
          { name: 'Kosong', state: 'empty', text: 'Tidak ada riwayat' },
          { name: 'Gagal', state: 'empty', text: 'Tidak ada riwayat' },
          { name: 'Terisi', state: 'ok', text: 'Basement 2, Rp15.000' }) },
      { id: 'baca', title: 'Membaca hasilnya', body:
        p('Letakkan kertasnya dan cari ' + b('kotak yang gambarnya sama') + '. Dua kotak yang identik berarti pengguna menerima satu pesan untuk dua keadaan. Pada contoh ini, penyewa yang jaringannya putus diberi tahu bahwa ia tidak punya riwayat. Ia bisa mengira catatannya dihapus dan batal mengajukan klaim.',
          'Setelah itu, periksa kotak yang gambarnya berbeda tetapi membuatmu ragu. Lingkaran berputar pada keadaan memuat sudah membedakan, namun apakah ia berhenti? Biarkan jaringannya terputus di tengah jalan dan hitung. Lingkaran yang berputar tanpa akhir termasuk kegagalan yang disamarkan.') +
        quad('Mengurutkan temuan', 'Kerjakan kotak yang disorot lebih dulu. Letak setiap temuan ditentukan oleh akibatnya bagi penyewa.',
          ['Jarang muncul', 'Sering muncul'], ['Berakibat besar', 'Berakibat kecil'],
          [['Jadwalkan', 'Memuat tanpa batas waktu'], ['Kerjakan dulu', 'Gagal terbaca kosong'], ['Boleh ditunda', 'Nama gedung panjang'], ['Rapikan sekalian', 'Teks kosong kurang ramah']], 1) },
      { id: 'tiket', title: 'Dari kertas ke tiket', body:
        p('Foto kertasmu dan lampirkan. Satu gambar dengan empat kotak lebih mudah dipahami tim daripada tiga paragraf. Tulis tiketnya dalam bentuk yang bisa dikerjakan:') +
        quote('Layar: Riwayat Parkir.', 'Temuan: saat jaringan putus, tertulis “Tidak ada riwayat”, sama dengan akun baru.', 'Akibat: penyewa mengira catatannya hilang.', 'Usulan: pisahkan keadaan gagal, tampilkan “Riwayat belum bisa dimuat” dan tombol “Coba lagi”.') +
        p('Tuliskan juga cara memunculkannya. Orang yang mengerjakan nanti belum tentu ikut auditnya, dan keadaan gagal sulit diperbaiki kalau tidak bisa dilihat.') },
      { id: 'daftar', title: 'Daftar bawaan dan batasnya', body:
        checks('Audit satu layar',
          'Satu layar yang mengambil data sudah dipilih',
          'Memuat dilihat dengan jaringan yang diperlambat',
          'Kosong dilihat dengan akun tanpa data',
          'Gagal dilihat saat luring dan saat server bermasalah',
          'Terisi dilihat dengan sedikit dan banyak data',
          'Kotak yang gambarnya sama sudah ditandai',
          'Jaringan sudah dikembalikan seperti semula') +
        p('Baris terakhir terdengar sepele sampai kamu menghabiskan setengah jam mencari penyebab aplikasi yang lambat.',
          'Audit ini menunjukkan apakah setiap keadaan punya wajah sendiri. Ia belum membuktikan bahwa kalimatnya dipahami orang, dan belum memeriksa pembaca layar atau gerak yang dikurangi. Setelah satu layar beres, pindah ke layar berikutnya dengan kertas baru. Biasanya audit kedua jauh lebih cepat, karena pola kesalahannya sudah kamu kenal.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w03-18-keadaan-yang-timmu-lupakan',
    title: 'Keadaan Layar Mana yang Selalu Lupa Dibicarakan Timmu?',
    excerpt: 'Setiap tim punya titik butanya sendiri. Telusuri satu layar yang pernah bolong, lihat siapa yang menemukannya, lalu pindahkan pertanyaannya lebih awal.',
    tags: ['Refleksi', 'Kerja tim'],
    lead: 'Memuat, kosong, gagal, terisi. Satu di antaranya mungkin tidak pernah kamu dengar di rapat, dan baru dibahas setelah ada yang mengirim tangkapan layar.',
    sections: [
      { id: 'layar', title: 'Mulai dari satu layar yang pernah bolong', body:
        p('Pilih satu layar yang dulu terasa lengkap di kepalamu, lalu ternyata berlubang saat dipakai orang. Mungkin halaman lelang yang terus berputar saat penawarannya habis waktu. Mungkin daftar tugas kuliah yang kosong tanpa kabar, sehingga mahasiswa mengira dosennya belum mengunggah apa pun.',
          'Tulis nama layarnya, keadaan yang terlewat, dan bagaimana kamu mengetahuinya. Kalau kamu kesulitan mengingat, buka daftar tiket dan cari kata “kosong”, “loading”, “muter terus”, atau “tidak muncul”. Bahasa orang yang melapor biasanya lebih jujur daripada judul resminya.') },
      { id: 'siapa', title: 'Siapa yang pertama menyadarinya?', body:
        p('Pertanyaan ini menunjukkan seberapa jauh sebuah lubang berjalan sebelum ditangkap. Semakin jauh, semakin banyak yang sudah bergantung padanya.') +
        story('Seberapa jauh ia sempat berjalan', 'Cari titik tempat temuanmu berhenti. Setiap langkah ke bawah menambah ongkos perbaikannya.',
          { at: 'Rancangan', title: 'Desainer atau kamu bertanya', text: 'Cukup mengubah gambar atau menambah satu kalimat.', mood: 'up' },
          { at: 'Pembuatan', title: 'Kamu menemukannya di kode', text: 'Masih bisa dibahas sambil dikerjakan.', mood: 'up' },
          { at: 'Pengujian', title: 'Penguji melaporkan', text: 'Ada waktu, tetapi jawabannya sering terburu-buru.' },
          { at: 'Rilis', title: 'Pengguna mengeluh', text: 'Sudah ada orang yang salah mengerti.', mood: 'down' },
          { at: 'Tak dikenal', title: 'Tidak ada yang tahu', text: 'Kamu menemukannya kebetulan, berbulan-bulan kemudian.', mood: 'down' }) +
        p('Jangan pakai jawabannya untuk menilai orang. Penguji yang menemukan banyak lubang sedang bekerja dengan baik. Yang perlu ditanyakan adalah kenapa lubang itu bisa melewati tahap sebelumnya tanpa ada yang bertanya.') },
      { id: 'mana', title: 'Keadaan yang mana, dan kenapa itu?', body:
        p('Sekarang ingat dua atau tiga kasus lain. Apakah keadaan yang terlewat selalu sama? Kalau ya, polanya memberi petunjuk tentang lingkungan kerja timmu.') +
        table(['Yang sering terlupa', 'Kemungkinan sebabnya'],
          ['Memuat', 'Jaringan kantor cepat, tidak ada yang pernah menunggu'],
          ['Kosong', 'Semua akun uji sudah penuh'],
          ['Gagal', 'Server pengembangan jarang dimatikan'],
          ['Terisi sangat banyak', 'Data contoh hanya sepuluh baris']) +
        p('Perhatikan bahwa sebabnya terletak pada tempat dan alat, jauh dari soal kepedulian. Tim yang bekerja dengan jaringan cepat sulit merasakan keadaan memuat. Menyuruh mereka lebih teliti tidak akan banyak membantu. Meminjamkan ponsel dengan paket data biasa mungkin lebih ampuh.') },
      { id: 'bicara', title: 'Apa yang membuatnya tidak dibicarakan?', body:
        p('Mungkin sebenarnya ada yang sadar, tetapi tidak bersuara. Coba kenali alasan yang paling dekat dengan timmu:') +
        ul(b('“Kukira itu bagian desainer.”') + ' Batas tugasnya kabur. Sepakati siapa yang bertanya, tanpa harus menentukan siapa yang bersalah.',
          b('“Nanti dibilang memperlambat.”') + ' Pertanyaan dianggap hambatan. Tunjukkan satu tiket lama yang dibuka ulang karena pertanyaan itu tidak diajukan.',
          b('“Kasusnya jarang.”') + ' Bisa benar. Minta satu contoh kapan ia muncul dan siapa yang terkena, baru putuskan.',
          b('“Tidak ada yang tanya.”') + ' Ini yang paling umum, dan paling mudah diobati.') +
        p('Kalau kamu sendiri pernah menyadarinya lalu diam, tulis apa yang menahanmu. Jawabannya mungkin juga berlaku untuk rekan di sebelahmu.') },
      { id: 'geser', title: 'Memindahkan pertanyaannya lebih awal', body:
        p('Setelah tahu keadaan yang sering terlupa dan tempat ia biasanya ditemukan, targetmu sederhana: buat ia ditemukan ' + b('satu tahap lebih awal') + '. Langsung melompat dari keluhan pengguna ke rancangan yang sempurna terlalu berat.') +
        vs('Bergeser satu tahap', 'Sekarang ditemukan', 'Geser menjadi',
          ['Pengguna mengeluh', 'Penguji punya skenario khusus'],
          ['Penguji melapor', 'Kamu memeriksanya sebelum menyerahkan'],
          ['Kamu temukan di kode', 'Kamu tanyakan saat menerima desain']) +
        p('Pilih satu baris saja. Perubahan kecil yang bertahan sebulan lebih berharga daripada aturan lengkap yang dilupakan setelah tiga hari.') },
      { id: 'langkah', title: 'Bawa satu cerita ke tim', body:
        p('Pada pertemuan tim berikutnya, tunjukkan satu tangkapan layar dari kasus yang kamu tulis tadi. Lalu ajukan dua pertanyaan: “Menurut kalian, apa yang dipikirkan orang saat melihat ini?” dan “Kapan paling awal kita bisa mengetahuinya?”',
          'Biarkan orang lain menjawab lebih dulu. Kemungkinan besar seseorang akan menyebut layar lain yang bernasib sama, dan dari situ polanya terlihat tanpa perlu kamu paparkan.',
          'Tutup dengan satu kesepakatan yang bisa diperiksa, misalnya “setiap desain baru ditanyai soal keadaan kosongnya”. Setelah beberapa minggu, tengok kembali jawabanmu tentang siapa yang pertama menyadari. Kalau penemunya mulai bergeser dari pengguna ke anggota tim, kebiasaan itu sudah bekerja.') },
    ],
  },
];
