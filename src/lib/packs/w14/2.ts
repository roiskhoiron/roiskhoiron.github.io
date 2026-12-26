import { p, ul, ol, b, pre, table, vs, checks, story, chat, receipt, stack, screens, dots, fig, node, arr, row, loop } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w14-07-coba-dipasang-ulang',
    title: '“Coba Dipasang Ulang” dan Hal yang Ikut Hilang',
    excerpt: 'Saran paling cepat keluar dari mulut programmer punya harga yang dibayar orang lain. Pahami apa yang dihapus, apa yang tersisa, dan kapan pantas dipakai.',
    tags: ['Debugging', 'Data Lokal'],
    lead: 'Mengetik “coba dipasang ulang dulu” butuh lima detik. Menjalankannya bisa memakan waktu setengah jam, sejumlah kuota, dan kadang pekerjaan yang tidak bisa dikembalikan.',
    sections: [
      { id: 'refleks', title: 'Saran yang keluar sebelum berpikir', body:
        p('Seorang kader posyandu memakai aplikasi pencatat berat badan balita. Pagi itu ia melapor: setiap membuka daftar anak, aplikasinya tertutup sendiri. Kamu belum tahu sebabnya, dan antrean ibu-ibu sudah panjang. Kamu mengetik saran yang paling dekat dengan jari.',
          'Refleks itu ada alasannya. Memasang ulang memang kadang menyembuhkan. Data lokal yang rusak ikut terhapus, setelan aplikasi kembali ke awal, dan versi yang terpasang biasanya menjadi yang terbaru. Tiga kemungkinan penyebab dibereskan dengan satu gerakan.',
          'Masalahnya, gerakan yang sama juga membereskan hal-hal yang tidak ingin kamu bereskan.') },
      { id: 'terhapus', title: 'Apa yang pergi, apa yang tinggal', body:
        p('Ketika aplikasi dihapus dari HP, ruang penyimpanan pribadinya ikut dihapus. Di sanalah basis data lokal, berkas sementara, sesi masuk, dan antrean kiriman tinggal. Data yang sudah sampai di server aman, begitu pula setelan HP-nya.') +
        table(['Bagian', 'Setelah pasang ulang'],
          ['Sesi masuk', 'Umumnya hilang, harus masuk lagi'],
          ['Catatan belum terkirim', b('Hilang')],
          ['Izin aplikasi', 'Diminta lagi'],
          ['Versi aplikasi', 'Bisa berubah jadi terbaru'],
          ['Data di server', 'Tetap'],
          ['Setelan HP', 'Tetap']) +
        p('Ada pengecualian yang perlu kamu ketahui dari aplikasimu sendiri. Android dapat memulihkan sebagian data dari cadangan otomatis, dan di iOS isi Keychain dapat bertahan setelah aplikasinya dihapus. Jadi “bersih total” pun tidak selalu benar. Jangan mengandalkan pengecualian itu untuk menyelamatkan data, dan jangan pula menganggap semuanya pasti lenyap.',
          'Untuk kader tadi, baris kedua adalah yang gawat. Balai desa sering tanpa sinyal, sehingga aplikasinya menyimpan hasil timbang di HP dan mengirimnya belakangan. Kalau pagi itu ada dua puluh catatan yang menunggu, saranmu menghapus semuanya, dan balitanya sudah pulang.') },
      { id: 'keterangan', title: 'Kalau dituruti, apa yang kamu ketahui?', body:
        p('Bayangkan ia menurut. Ada dua kemungkinan hasil, dan keduanya patut kamu baca dengan hati-hati.',
          b('Aplikasinya tetap tertutup sendiri.') + ' Kamu mendapat satu keterangan: penyebabnya mungkin bertahan di luar penyimpanan aplikasi, misalnya di data server, akun, setelan HP, atau kodenya sendiri. Berguna, tetapi mahal.',
          b('Aplikasinya sembuh.') + ' Semua lega. Namun kamu tidak tahu mana dari sekian perubahan yang menyembuhkannya. Data rusak yang terhapus? Versi baru? Keadaan yang memicu masalah sudah tidak ada untuk diperiksa. Kalau bulan depan kader lain mengalaminya, kamu memulai dari nol.') +
        fig('Satu gerakan, tiga perubahan', 'Hasilnya bercampur, jadi sebabnya sulit ditunjuk.',
          row(node('Pasang ulang', 'satu saran', true), arr(), node('Data lokal kosong')),
          row(node('Versi mungkin baru'), arr(), node('Izin diminta lagi')),
          loop('Sembuh, tetapi karena yang mana?')) },
      { id: 'urutan', title: 'Taruh di urutan yang benar', body:
        p('Memasang ulang tetap alat yang sah. Yang perlu diperbaiki adalah posisinya: dari langkah pertama menjadi langkah akhir, sesudah bukti dan data aman.',
          'Untuk kasus posyandu, balasan yang lebih baik berbunyi begini:') +
        pre('Bu, aplikasinya jangan dihapus dulu, ya. Ada kemungkinan\ncatatan timbang tadi masih tersimpan di HP.\n\nUntuk sekarang, tulis di buku dulu supaya antrean jalan.\nNanti kalau sudah ada sinyal, saya telepon dan kita lihat\nbersama apakah catatannya sudah terkirim.') +
        p('Pesan itu menghentikan kerugian dan membiarkan posyandu berjalan. Kamu pun masih memegang keadaan yang rusak untuk diperiksa. Setelah catatan terkirim atau tersalin, barulah langkah yang lebih keras boleh dicoba satu per satu.',
          'Pekerjaan berikutnya ada di pihakmu. Aplikasi yang menyimpan data belum terkirim sebaiknya memperlihatkannya dengan jelas, misalnya “20 catatan menunggu dikirim”. Tanpa keterangan itu, pengguna tidak tahu apa yang ia pertaruhkan ketika menghapus aplikasi, dan kamu pun hanya menebak.') },
      { id: 'kebiasaan', title: 'Mengapa saran ini menular', body:
        p('Saran memasang ulang mudah menyebar karena keberhasilannya terlihat dan kegagalannya tidak. Kader yang aplikasinya sembuh akan bercerita di grup, lalu semua orang mencobanya pada setiap gangguan kecil. Kader yang kehilangan catatan mungkin menganggap dirinya yang salah menekan.',
          'Karena itu, perhatikan juga saran yang beredar di antara pengguna, terutama yang tidak datang darimu. Kalau panduan resmi atau obrolan grup memuat “hapus lalu pasang lagi”, sertakan peringatan tentang data yang belum terkirim. Satu kalimat di tempat yang tepat dapat mencegah kehilangan yang tidak akan pernah dilaporkan kepadamu.') },
      { id: 'pantas', title: 'Kapan saran ini memang tepat', body:
        p('Kamu boleh menyarankannya dengan tenang ketika tiga hal terpenuhi: tidak ada data yang hanya hidup di HP, buktinya sudah kamu simpan, dan kamu punya alasan yang bisa diucapkan. “Pemasangannya rusak karena unduhan terputus” adalah alasan. “Siapa tahu sembuh” masih berupa harapan.',
          'Kalau kemudian masalahnya hilang, jangan langsung tutup laporannya. Catat versi sebelum dan sesudah, serta apa saja yang ikut berubah. Kamu belum menemukan sebabnya. Kamu baru tahu di ruangan mana sebab itu dulu berada.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w14-08-saran-terlanjur-terkirim',
    title: 'Saran Pasang Ulang Terlanjur Terkirim',
    excerpt: 'Pesanmu sudah terbaca dan kamu baru ingat ada data yang belum terkirim di HP itu. Langkah menahan, memeriksa, dan memulihkan sebelum terlambat.',
    tags: ['Data Lokal', 'Komunikasi'],
    lead: 'Dua centang biru. Kamu baru saja menyuruh orang menghapus aplikasi, dan sedetik kemudian terlintas satu pertanyaan yang seharusnya datang lebih dulu: data yang belum terkirim disimpan di mana?',
    sections: [
      { id: 'detik', title: 'Detik ketika kamu sadar', body:
        p('Yang memakai aplikasi itu seorang kurir. Setiap paket yang sampai ia foto sebagai bukti antar. Di gang sempit sinyalnya sering hilang, jadi foto disimpan di HP dan diunggah belakangan. Kamu tahu itu, karena fitur itu pernah kamu banggakan.',
          'Lalu halaman riwayatnya macet, ia melapor, dan kamu menyarankan memasang ulang. Saran itu keluar dari kebiasaan, sedangkan pengetahuan tentang antrean foto tinggal di laci lain kepalamu.',
          'Situasi ini umum sekali. Kita menghafal saran perbaikan sebagai kalimat lepas, terpisah dari cara kerja aplikasi yang sedang dihadapi.') },
      { id: 'tahan', title: 'Lakukan ini sekarang juga', body:
        chat('Dua menit yang menentukan', 'Pesan penahan harus pendek dan muncul lebih dulu daripada penjelasannya.',
          { who: 'Kamu', text: 'Coba dipasang ulang dulu, Mas.', me: true },
          { who: 'Kamu', text: 'TUNGGU, jangan dihapus dulu. Foto antarnya mungkin masih di HP.', me: true },
          { who: 'Kurir', text: 'Belum sempat, baru mau.' },
          { who: 'Kamu', text: 'Syukurlah. Biarkan dulu, saya telepon sekarang.', me: true }) +
        p('Jangan menyusun kalimat yang rapi. Larangan ditaruh di depan, alasannya cukup satu frasa. Kalau dalam satu menit pesannya belum dibaca, telepon. Orang yang sedang bekerja sering membaca saranmu lewat notifikasi, langsung mengerjakannya, dan tidak kembali ke obrolan.',
          'Bila kamu sudah memberi saran yang sama kepada beberapa orang, kirim penahan kepada semuanya. Lakukan juga di grup tempat saran itu mungkin diteruskan.') },
      { id: 'cabang', title: 'Belum dihapus atau sudah?', body:
        p('Jawaban pelapor membawamu ke salah satu dari dua jalan.',
          b('Kalau belum dihapus,') + ' minta ia membiarkan aplikasinya apa adanya. Cari tempat dengan jaringan bagus, lalu buka halaman yang memicu pengunggahan. Pantau dari server apakah fotonya datang satu per satu. Cocokkan jumlahnya dengan jumlah paket hari itu. “Sepertinya sudah masuk” belum cukup untuk melanjutkan.',
          b('Kalau sudah dihapus,') + ' anggap antrean lokalnya hilang, tetapi jangan berhenti. Data yang sama sering punya jejak di tempat lain.') +
        ul('Foto kadang juga tersimpan di galeri, tergantung cara aplikasi mengambil gambar.',
          'Server mungkin sudah menerima sebagian, misalnya nomor paket tanpa fotonya.',
          'Penerima paket atau bagian gudang mungkin punya tanda terima sendiri.',
          'Kurir masih ingat rutenya hari ini. Besok ingatannya sudah bercampur.') +
        p('Butir terakhir membuat kecepatan menjadi penting. Mintalah daftarnya sore itu juga, selagi masih segar.') },
      { id: 'jujur', title: 'Mengakui tanpa berputar-putar', body:
        p('Ada godaan untuk mengaburkan apa yang terjadi: “Sepertinya ada kendala penyimpanan di HP Mas.” Jangan. Kurir itu menuruti saranmu, dan ia berhak tahu bahwa kehilangan ini tidak datang dari kecerobohannya.') +
        pre('Mas, saya keliru. Saya menyarankan hapus aplikasi tanpa\nmemastikan fotonya sudah terkirim. Kemungkinan [jumlah]\nbukti antar hari ini ikut terhapus.\n\nIni kesalahan saya. Saya sudah memberi tahu [atasan]\nsupaya paketnya tetap dihitung. Yang saya perlukan hanya\ndaftar alamat yang Mas ingat, seadanya saja.') +
        p('Kalimat tentang atasan itu penting. Bagi kurir, foto yang hilang bisa berarti paket dianggap tidak sampai. Kamu yang tahu penyebabnya, jadi kamu yang harus menjelaskannya kepada orang yang memutuskan upah atau sanksi.') },
      { id: 'jumlah', title: 'Hitung kerugiannya sebelum menenangkan diri', body:
        p('Setelah pesan jujur itu terkirim, godaan berikutnya adalah menganggap semuanya selesai. Cari dulu angkanya. Berapa paket yang seharusnya diantar hari itu? Berapa bukti yang sudah ada di server? Selisihnya adalah daftar yang harus dipulihkan, dan sekarang bentuknya jelas.',
          'Bagi daftar itu menjadi tiga: yang bisa ditemukan di tempat lain, yang bisa dibuat ulang dengan persetujuan atasan, dan yang memang hilang. Kelompok ketiga perlu catatan tertulis supaya kurir tidak ditanya lagi pada akhir bulan. Simpan catatan itu di tempat yang bisa dibuka bagian upah, jangan hanya di obrolan pribadi kalian berdua.') },
      { id: 'cegah', title: 'Tanda yang bisa menahanmu lain kali', body:
        p('Sebelum saran seperti ini terkirim, biasanya ada tanda yang sempat terlihat. Pelapor bekerja di tempat bersinyal buruk. Aplikasinya bisa dipakai tanpa jaringan. Ada ikon awan atau tulisan “menunggu” di gambarnya. Pelapor menghasilkan data, seperti foto, catatan, dan tanda tangan, tidak sekadar membacanya.') +
        story('Setelah keadaan tenang', 'Mulai pada hari yang sama, selagi masih terasa.',
          { at: 'Sore ini', title: 'Catat kejadiannya', text: 'Berapa data hilang, dan dari saran siapa.' },
          { at: 'Besok', title: 'Beri tanda di layar', text: 'Tampilkan jumlah kiriman yang masih menunggu.', mood: 'up' },
          { at: 'Lusa', title: 'Ubah panduan', text: 'Pindahkan “pasang ulang” ke urutan terakhir.', mood: 'up' }) +
        p('Pertimbangkan pula perbaikan di aplikasinya. Antrean yang hanya hidup di satu HP selalu rapuh, sebab HP bisa hilang, rusak, atau terhapus tanpa saran siapa pun. Mengunggah lebih sering, atau memberi peringatan bila antrean sudah menumpuk, akan melindungi kurir berikutnya.',
          'Untuk aplikasi yang hanya menampilkan data dari server, kepanikan ini tidak diperlukan. Karena itu, pertanyaan yang patut kamu hafal pendek saja: ' + b('adakah sesuatu di HP ini yang belum ada di tempat lain?')) },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w14-09-pasang-ulang-menghapus-jejak',
    title: 'Mengapa Pasang Ulang Juga Menghapus Jejak',
    excerpt: 'Obat yang mengosongkan keadaan ikut membuang bukti. Kenali beda memulihkan dan memahami, lalu putuskan mana yang harus didahulukan saat aplikasi bermasalah.',
    tags: ['Debugging', 'State'],
    lead: 'Lantai dapur basah, dan kamu langsung mengepelnya sampai kering. Lantainya kini bersih. Kamu juga baru saja menghapus satu-satunya petunjuk tentang dari mana airnya datang.',
    sections: [
      { id: 'keadaan', title: 'Aplikasi mengumpulkan masa lalu', body:
        p('Dua pengguna dengan versi aplikasi yang sama bisa menjalankan kode yang identik dengan hasil berlainan, karena masing-masing membawa keadaan yang berbeda. Keadaan, atau ' + b('state') + ', adalah semua yang diingat aplikasi dari kejadian sebelumnya.',
          'Ambil aplikasi catatan keuangan keluarga. Setelah dua tahun dipakai, di dalam HP itu ada ribuan transaksi, kategori yang pernah dihapus lalu dibuat lagi, saldo yang disimpan supaya cepat tampil, dan sisa format dari versi lama. Aplikasi yang baru dipasang di HP-mu tidak punya semua itu.',
          'Banyak bug tinggal di pertemuan antara kode dan masa lalu semacam ini. Kodenya benar untuk data yang rapi, lalu tersandung pada satu baris yang ditulis dua versi lalu.') +
        stack('Keadaan di dalam satu HP', 'Makin ke bawah, makin jarang terpikir saat mencari bug.',
          { name: 'Layar', does: 'Yang sedang dibuka dan diketik', without: 'isian setengah jadi hilang' },
          { name: 'Cache', does: 'Salinan supaya cepat', without: 'dimuat ulang dari sumbernya' },
          { name: 'Data lokal', does: 'Transaksi dan antrean kirim', without: 'yang belum terkirim lenyap' },
          { name: 'Setelan HP', does: 'Bahasa, jam, izin', without: 'aplikasi memakai anggapan lain' }) },
      { id: 'dua-tujuan', title: 'Memulihkan dan memahami itu dua tujuan', body:
        p('Saat aplikasi rusak, kamu sebenarnya punya dua keinginan. Pertama, orang bisa bekerja lagi. Kedua, kamu tahu sebabnya supaya tidak terulang. Keduanya sering dianggap satu paket, padahal bisa saling bertabrakan.',
          'Memasang ulang sangat condong ke tujuan pertama. Ia mengganti keadaan yang rusak dengan keadaan kosong. Karena yang rusak sudah tidak ada, gejalanya pergi. Karena yang rusak sudah tidak ada pula, kamu tidak bisa memeriksanya.',
          'Khasiat dan kerugiannya datang dari sifat yang sama. Kamu tidak bisa mengambil yang satu tanpa membayar yang lain, kecuali kalau jejaknya disalin lebih dulu.') +
        dots('Seberapa banyak jejak yang tersisa', 'Untuk membandingkan saja. Tiap aplikasi bisa berbeda.',
          ['Buka ulang aplikasi', 4, 'Isi memori hilang'],
          ['Hapus cache', 3, 'Salinan sementara hilang'],
          ['Keluar lalu masuk akun', 2, 'Tergantung aplikasinya'],
          ['Pasang ulang', 1, 'Data lokal dikosongkan']) },
      { id: 'bidang-lain', title: 'Bengkel, dokter, dan dapur', body:
        p('Montir yang baik meminta kamu membawa motor saat bunyinya masih ada. Kalau semua baut dikencangkan dulu di rumah, bunyinya mungkin berhenti, dan ia hanya bisa menebak baut mana yang tadi longgar.',
          'Dokter pun sering bertanya obat apa yang sudah kamu minum sebelum datang. Obat bisa menyamarkan gejala, sehingga pemeriksaannya membaca keadaan yang sudah berubah.',
          'Benang merahnya sama. Tindakan yang mengubah keadaan sebaiknya datang setelah pengamatan, kecuali ada yang lebih mendesak daripada pengetahuan. Dapur yang banjir dekat stopkontak tentu harus diamankan dulu, dan sumber airnya dicari kemudian.') },
      { id: 'terapkan', title: 'Membawa prinsip ini ke tiket berikutnya', body:
        p('Kembali ke aplikasi keuangan. Pengguna melapor bahwa saldo bulan ini tampil dua kali lipat. Sebelum menyarankan apa pun yang mengosongkan data, kumpulkan keadaan yang sedang rusak:') +
        ul('Gambar halaman saldo dan daftar transaksi bulan itu.',
          'Nomor versi aplikasi, serta apakah baru saja diperbarui.',
          'Ekspor data, bila aplikasinya punya fitur itu dan pengguna setuju mengirimkannya.',
          'Catatan server untuk akun tersebut pada hari saldo mulai janggal.') +
        p('Dengan bahan itu kamu punya peluang membuat keadaan serupa di HP uji dan mengulang masalahnya sesuka hati. Pengguna boleh memulihkan aplikasinya, sebab jejaknya sudah ada padamu. Dua tujuan tadi tercapai, hanya urutannya yang diatur.',
          'Prinsip yang sama berlaku di server. Menyalakan ulang layanan yang macet sering menolong, tetapi isi memorinya hilang, dan catatan yang tidak disimpan ke luar bisa ikut lenyap. Menyalin catatan terakhir sebelum menyalakan ulang biasanya hanya perlu sebentar.') },
      { id: 'patah', title: 'Kapan jejak boleh dikorbankan', body:
        p('Ada saatnya pemulihan memang harus menang. Kalau kasir tidak bisa melayani pembeli dan setiap menit antrean bertambah, hidupkan dulu usahanya. Simpan jejak yang bisa diambil dalam semenit, lalu relakan sisanya.',
          'Jejak juga tidak berharga kalau kamu sudah tahu sebabnya. Bila versi lama memang punya bug yang dikenal dan sudah diperbaiki, cukup minta pengguna memperbarui aplikasi. Pembaruan biasa mempertahankan data lokal, jadi tidak perlu dihapus dulu.',
          'Terakhir, ada keadaan yang tidak boleh kamu simpan sembarangan. Isi catatan keuangan orang termasuk urusan pribadi. Ambil seperlunya, dengan izin, dan hapus ketika penyelidikan selesai.',
          'Di luar itu, ajukan satu pertanyaan sebelum menekan tombol yang mengosongkan sesuatu: kalau setelah ini semuanya normal, apakah aku masih bisa menjelaskan apa yang tadi rusak? Kalau jawabannya tidak, salin dulu jejaknya.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w14-10-pasang-ulang-kan-gratis',
    title: 'Mitos: Pasang Ulang Itu Gratis',
    excerpt: 'Aplikasinya memang tidak berbayar, tetapi kuota, waktu, verifikasi, dan rasa percaya dibayar oleh pengguna. Hitung tagihannya sebelum memberi saran.',
    tags: ['Empati Pengguna', 'Debugging'],
    lead: 'Gratis menurut siapa? Dari mejamu, memasang ulang aplikasi hanyalah dua ketukan dan bilah unduhan. Dari tangan orang yang menjalankannya, daftar pengeluarannya lebih panjang.',
    sections: [
      { id: 'asal', title: 'Dari mana kesan gratis itu datang', body:
        p('Kamu mungkin memasang ulang aplikasi beberapa kali sehari saat bekerja. Wi-Fi-nya cepat, akun ujinya dihafal, dan datanya memang boleh hilang. Lingkungan kerjamu dirancang supaya memulai dari nol terasa ringan.',
          'Kebiasaan itu lalu terbawa saat membalas pengguna. Kamu menilai biayanya memakai pengalaman sendiri, dan pengalamanmu berkata dua menit.',
          'Ada pula efek jarak. Kamu mengirim saran, lalu mengerjakan hal lain sampai balasannya datang. Setengah jam di seberang sana tidak pernah kamu saksikan, jadi tidak pernah masuk hitungan.') },
      { id: 'struk', title: 'Struk belanja satu saran', body:
        p('Bayangkan penerima saranmu adalah seorang penjual kue yang menerima pembayaran lewat dompet digital. Riwayat transaksinya tidak muncul, dan kamu menyarankan memasang ulang. Inilah yang mungkin ia lalui:') +
        receipt('Dibayar oleh pengguna', 'Isinya contoh. Setiap aplikasi punya baris yang berbeda.', 'jauh dari gratis',
          ['Mengunduh lagi', 'kuota sendiri'],
          ['Mengingat PIN lama', 'tiga kali salah'],
          ['Menunggu kode SMS', 'nomor lama mati'],
          ['Verifikasi wajah ulang', 'antre petugas'],
          ['Tidak bisa terima bayar', 'pembeli pergi']) +
        p('Baris ketiga patut direnungkan. Selama aplikasinya masih terpasang, ia tetap masuk memakai sesi lama. Begitu dihapus, ia harus membuktikan diri lagi lewat nomor yang mungkin sudah tidak aktif. Saran yang dimaksudkan memperbaiki satu halaman malah mengunci seluruh akunnya.',
          'Dari riwayat yang tidak tampil, masalahnya naik kelas menjadi uang yang tidak bisa disentuh.') },
      { id: 'tersembunyi', title: 'Biaya yang tidak pernah dilaporkan', body:
        p('Sebagian pengguna tidak akan memberi tahu bahwa saranmu menyusahkan. Mereka hanya diam. Diam itu mudah disangka sebagai “sudah beres”, lalu tiketnya kamu tutup.',
          'Ada yang menghapus aplikasinya dan tidak pernah memasangnya lagi. Ada yang malu mengaku lupa kata sandi. Ada yang meminta tolong anaknya, dan harus menunggu sampai akhir pekan. Semua itu akibat dari satu kalimat, tetapi jarang kembali kepadamu sebagai data.',
          'Biaya lain jatuh pada dirimu sendiri. Kalau bug-nya ternyata ada di server, pengguna akan mengalami hal yang sama setelah bersusah payah. Saran keduamu, betapapun tepatnya, akan disambut dengan curiga.') },
      { id: 'tanya', title: 'Pertanyaan yang menggantikan refleks', body:
        p('Daripada bertanya “apakah ini mungkin menolong?”, tanyakan ' + b('“apa yang akan kuketahui setelah ini?”') + '. Hampir semua saran mungkin menolong. Hanya sedikit yang memberi pengetahuan baru.') +
        vs('Cara menimbang sebuah saran', 'Refleks', 'Ditimbang',
          ['Siapa tahu sembuh', 'Kalau gagal, aku tahu apa?'],
          ['Cuma dua menit', 'Dua menit bagi siapa?'],
          ['Hapus saja dulu', 'Apa yang ikut terhapus?'],
          ['Kabari kalau masih', 'Aku yang akan mengabari']) +
        p('Untuk kasus dompet digital, ada pengamatan yang jauh lebih murah. Kamu bisa memeriksa server: apakah riwayat akunnya ada? Kalau ada, minta ia membuka halaman itu lewat jaringan lain. Kedua langkah itu tidak menghapus apa pun, dan masing-masing mempersempit dugaan.',
          'Kalau akhirnya memang perlu memasang ulang, sebutkan biayanya dengan terang: “Setelah ini Ibu harus masuk lagi, jadi siapkan PIN dan pastikan nomor yang terdaftar masih aktif. Lebih baik dikerjakan setelah toko tutup.” Pengguna yang tahu harganya bisa memilih waktunya sendiri.') },
      { id: 'tebus', title: 'Kalau orangnya sudah terlanjur membayar', body:
        p('Kadang kamu baru menyadari biayanya setelah saran itu dijalankan. Penjual kue tadi sudah kehilangan sesinya dan sedang menunggu verifikasi. Mengatakan “seharusnya bisa” tidak mengembalikan apa pun.',
          'Yang menolong adalah mengambil alih sisa pekerjaannya. Cari tahu siapa yang bisa mempercepat verifikasi, hubungi mereka sendiri, dan jangan menyuruh ia mengantre di jalur bantuan biasa. Tanyakan pula apakah ia punya cara lain menerima pembayaran sampai besok.',
          'Lalu tulis di panduan bantuan apa yang terjadi. Orang berikutnya yang hendak memberi saran serupa akan melihat harganya sebelum pelanggan yang membayarnya.') },
      { id: 'benar', title: 'Kapan mitos ini nyaris benar', body:
        p('Biayanya memang bisa mendekati nol. Aplikasi baca berita tanpa akun, misalnya. Tidak ada yang perlu diingat dan tidak ada data yang menunggu. Kalau orangnya sedang memakai Wi-Fi dan punya waktu luang, memasang ulang adalah saran yang wajar.',
          'Ada juga keadaan ketika biayanya nyata tetapi layak. Pemasangan yang rusak sampai aplikasi tidak bisa dibuka sama sekali mungkin tidak menyisakan pilihan lain. Begitu pula bila kamu sudah yakin data lokalnya cacat dan salinannya aman di server.',
          'Jadi, buang kata “gratis”, dan simpan alatnya. Sebelum menyarankannya, coba sendiri sekali lagi dengan syarat yang jujur: pakai akun yang kata sandinya tidak kamu hafal, matikan Wi-Fi, dan nyalakan pengatur waktu. Angka yang muncul mungkin berbeda jauh dari dua menit yang selama ini kamu bayangkan.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w14-11-tangga-sebelum-pasang-ulang',
    title: 'Tangga Kecil Sebelum Menyuruh Pasang Ulang',
    excerpt: 'Urutan langkah dari yang paling ringan sampai paling keras, dengan catatan di tiap anak tangga. Lengkap dengan satu kasus toko dan templat pesan siap salin.',
    tags: ['Debugging', 'Dukungan Pengguna'],
    lead: 'Anggap setiap saran perbaikan sebagai anak tangga. Yang bawah murah dan bisa dibatalkan, yang atas mahal dan permanen. Kebanyakan orang melompat langsung ke atas.',
    sections: [
      { id: 'kasus', title: 'Kasus yang akan kita naiki', body:
        p('Toko bahan bangunan memakai aplikasi stok di HP pegawai gudang. Pegawai itu melapor: jumlah semen di layarnya masih 40 sak, padahal menurut kasir tinggal 12. Aplikasinya dipakai di gudang belakang yang sinyalnya timbul tenggelam.',
          'Kamu tidak tahu apakah layar itu terlambat memuat, ada kiriman yang macet, atau servernya yang keliru. Karena belum tahu, mulailah dari hal yang tidak mengubah apa pun.') },
      { id: 'lihat', title: 'Anak tangga pertama: lihat dan simpan', body:
        p('Minta dua hal: gambar halaman yang bermasalah satu layar penuh, dan nomor versi aplikasinya. Tunjukkan letak nomor versi itu, sebab “cek versinya” sering berakhir dengan pegawai membuka setelan yang salah.',
          'Pada saat yang sama, periksa server. Berapa stok semen menurut basis data? Kalau server juga menyebut 40, layar itu hanya meneruskan angka yang diterimanya, dan yang perlu dicari adalah barang keluar yang belum tercatat. Mengutak-atik HP tidak akan mengubahnya.',
          'Dalam kasus ini server menyebut 12. Berarti layar pegawai itu tertinggal.') },
      { id: 'antrean', title: 'Anak tangga kedua: periksa yang belum terkirim', body:
        p('Tanyakan, “Apakah ada barang keluar atau masuk yang tadi dicatat waktu tidak ada sinyal?” Lebih baik lagi kalau aplikasinya punya halaman antrean. Jika ada catatan menunggu, bawa HP ke tempat bersinyal, dan tunggu sampai semuanya tiba di server.',
          'Langkah ini adalah ' + b('gerbang') + '. Jangan naik sebelum lolos. Langkah sesudahnya bisa menghapus catatan yang hanya ada di HP itu, dan catatan barang keluar tidak bisa ditebak dari melihat rak.') },
      { id: 'ringan', title: 'Anak tangga ketiga: gerakan yang ringan', body:
        table(['Langkah', 'Yang dicoba', 'Kalau berhasil'],
          ['Tarik untuk muat ulang', 'Data lama di layar', 'Pemuatan otomatis gagal'],
          ['Pindah jaringan', 'Sinyal gudang', 'Jaringan jadi tersangka'],
          ['Tutup paksa, buka lagi', 'Keadaan di memori', 'Ada proses yang macet'],
          ['Keluar, masuk lagi', 'Sesi akun', 'Sesi basi atau rusak']) +
        p('Kerjakan satu per satu, dan lihat hasilnya sebelum lanjut. Kalau empat-empatnya dilakukan sekaligus lalu stoknya benar, kamu kehilangan kolom ketiga, yaitu bagian yang paling berharga.',
          'Hati-hati dengan baris terakhir. Pada sebagian aplikasi, keluar dari akun ikut mengosongkan data lokal. Cari tahu dulu bagaimana aplikasimu berperilaku. Itulah sebabnya gerbang antrean ditempatkan sebelum tabel ini.',
          'Misalnya muat ulang tidak mengubah apa-apa, pindah jaringan juga tidak, lalu setelah ditutup paksa angkanya menjadi 12. Kamu mendapat petunjuk bagus: kemungkinan ada sesuatu di memori yang macet dan menahan pemuatan berikutnya. Data tersimpan tetap utuh, dan kamu tahu bagian kode mana yang perlu dibuka lebih dulu.') },
      { id: 'atas', title: 'Anak tangga teratas, dengan pagar', body:
        p('Kalau semua gagal, barulah memasang ulang boleh dipertimbangkan. Pastikan pegawai itu tahu kata sandinya, punya waktu, dan mengerti apa yang akan hilang. Pilih saat gudang sepi. Catat versi sebelum dan sesudahnya, karena versi yang berubah bisa jadi penyembuh sebenarnya.') +
        pre('Kita coba satu per satu, ya. Kabari hasil tiap langkah.\n\n1. Kirim gambar halaman stok, satu layar penuh.\n2. Buka Menu > Antrean. Ada berapa catatan menunggu?\n   Kalau ada, JANGAN lanjut dulu, kabari saya.\n3. Tarik layar ke bawah untuk memuat ulang. Berubah?\n4. Tutup aplikasinya sampai benar-benar tertutup, buka lagi.\n   Berubah?\n\nAplikasinya jangan dihapus dulu. Kalau nanti perlu,\nsaya beri tahu dan kita kerjakan bersama.') +
        checks('Boleh naik ke pasang ulang kalau',
          'Gambar dan nomor versi sudah kusimpan',
          'Data di server sudah kuperiksa',
          'Tidak ada catatan yang menunggu dikirim',
          'Langkah ringan sudah dicoba satu per satu',
          'Pengguna siap dengan kata sandinya',
          'Aku tahu apa yang ingin kubuktikan') },
      { id: 'pangkas', title: 'Memendekkan tangganya', body:
        p('Kamu tidak harus selalu memanjat dari bawah. Kalau aplikasi tidak bisa dibuka sama sekali, muat ulang tidak mungkin dilakukan. Kalau gejalanya cocok dengan bug yang sudah diperbaiki, minta saja pengguna memperbarui aplikasinya.',
          'Kamu juga boleh turun tangga. Kalau di tengah jalan muncul keterangan baru, misalnya pegawai lain mengalami hal yang sama, hentikan langkah di HP itu. Dua orang dengan gejala serupa lebih mungkin punya sebab bersama di server atau di versi aplikasinya.',
          'Yang tidak boleh dipangkas hanya gerbangnya. Dalam keadaan apa pun, pertanyaan tentang data yang belum terkirim selalu diajukan sebelum ada yang dihapus.',
          'Simpan tangga ini sebagai balasan siap pakai, dan sesuaikan nama menunya dengan aplikasimu. Setelah beberapa kali terpakai, perhatikan anak tangga mana yang paling sering menyembuhkan. Di situlah kodemu meminta diperbaiki, supaya lain kali tidak ada yang perlu naik tangga.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w14-12-saran-andalan-saat-buntu',
    title: 'Apa Saran Andalanmu Saat Sedang Buntu?',
    excerpt: 'Pasang ulang, hapus cache, ganti jaringan: setiap orang punya kalimat otomatis. Tinjau milikmu, apa yang ditutupinya, dan cara membuatnya lebih jujur.',
    tags: ['Pola Pikir', 'Komunikasi'],
    lead: 'Ada kalimat yang kamu ketik lebih cepat daripada berpikir. Kamu mungkin tidak menyadarinya, tetapi rekan yang duduk di sebelahmu mungkin bisa menebaknya.',
    sections: [
      { id: 'temukan', title: 'Temukan kalimatnya dulu', body:
        p('Buka riwayat obrolan dengan pengguna atau rekan kantor, lalu cari kata “coba”. Baca sekitar sepuluh hasil teratas. Lihat apakah ada satu saran yang muncul berulang untuk keluhan yang saling tidak berhubungan.',
          'Petugas bantuan di sebuah kantor kelurahan, misalnya, bisa punya jawaban “matikan dulu komputernya” untuk printer yang diam, situs yang lambat, dan berkas yang hilang. Kadang berhasil. Karena kadang berhasil, kalimat itu semakin otomatis.',
          'Tulis punyamu apa adanya. Kalau ada dua, pilih yang paling sering keluar ketika kamu ' + b('tidak tahu') + ' penyebabnya.') },
      { id: 'tanya', title: 'Enam pertanyaan tentang satu saran', body:
        ol('Kapan terakhir kali saran ini benar-benar menyembuhkan, dan apakah kamu tahu mengapa?',
          'Kapan terakhir kali saran ini tidak menolong? Apa yang kamu lakukan sesudahnya?',
          'Berapa menit yang dihabiskan orang yang menurutinya? Tebak dulu, lalu tanyakan kepada satu orang.',
          'Adakah yang bisa hilang karena saran itu? Berkas terbuka, sesi, catatan, urutan kejadian?',
          'Apa yang kamu kerjakan selama menunggu jawabannya?',
          'Kalau saran ini dilarang, apa pertanyaan pertama yang akan kamu ajukan?') +
        p('Jawab dengan satu dua kalimat saja. Yang dicari adalah pola, jadi kejujuran lebih berguna daripada kelengkapan.') },
      { id: 'baca', title: 'Membaca jawabanmu', body:
        table(['Kalau jawabanmu…', 'Mungkin artinya…'],
          ['Tahu mengapa ia berhasil', 'Itu pengetahuan, simpan'],
          ['Berhasil, entah kenapa', 'Ada bug yang belum dicari'],
          ['Tidak tahu berapa lama', 'Biayanya belum terlihat'],
          ['Menunggu sambil lega', 'Saran dipakai membeli waktu'],
          ['Pertanyaan pengganti muncul', 'Kamu bisa mulai dari sana']) +
        p('Pertanyaan kelima sering mengejutkan. Saran otomatis mudah dipakai untuk membeli waktu. Selama pengguna sibuk, tekanan berpindah dari layarmu ke tangannya. Itu bisa dimengerti ketika sepuluh pesan datang bersamaan, tetapi kerja yang dibebankan kepada orang lain tetap kerja.',
          'Membeli waktu sebenarnya boleh, asalkan dikatakan terus terang. “Saya belum tahu sebabnya. Beri saya setengah jam untuk memeriksa, ya.” Pengguna tidak perlu mengerjakan apa-apa, dan kamu tetap mendapat setengah jam itu.') },
      { id: 'rumit', title: 'Ketika saran malah menambah masalah', body:
        p('Ingat-ingat satu kejadian ketika keadaan justru memburuk setelah saranmu dituruti. Mungkin orang itu mematikan komputer dengan surat yang belum disimpan. Mungkin ia menghapus data peramban, lalu keluar dari semua situs yang kata sandinya sudah ia lupakan.',
          'Telusuri satu hal: keterangan apa yang, kalau kamu ketahui lebih dulu, akan membuatmu menahan saran itu? Biasanya jawabannya sangat sederhana. “Apakah ada pekerjaan yang masih terbuka?” sudah cukup menyelamatkan surat tadi.') +
        screens('Saran yang sama, tiga keadaan', 'Yang menentukan aman tidaknya adalah keadaan sebelum saran itu dijalankan.',
          { name: 'Aman', state: 'ok', text: 'Semua tersimpan', button: 'Mulai ulang' },
          { name: 'Berisiko', state: 'loading', text: 'Masih mengirim', button: 'Tunggu' },
          { name: 'Merugikan', state: 'error', text: 'Belum disimpan', button: 'Jangan dulu' }) +
        p('Kalau kamu tidak ingat kejadian semacam itu, ada dua kemungkinan. Saranmu memang aman, atau orang yang dirugikan tidak pernah memberi tahu. Tanyakan kepada rekan yang paling sering berhadapan dengan pengguna. Bisa jadi ia punya versi ceritanya sendiri.') },
      { id: 'luar', title: 'Tanyakan pada orang yang menerima saranmu', body:
        p('Sampai di sini semua jawaban datang dari kepalamu. Sekarang minta satu sudut pandang lain. Pilih orang yang pernah menuruti saranmu, lalu tanyakan dengan ringan: “Waktu itu, setelah saya suruh matikan komputer, apa yang kamu kerjakan?”',
          'Biarkan ia bercerita urut. Mungkin ia harus meminta kata sandi kepada rekan, menunggu pembaruan sistem selesai, atau mengetik ulang surat. Mungkin juga ia tidak pernah melakukannya dan hanya menjawab “sudah”, karena tidak sempat.',
          'Kemungkinan terakhir itu penting. Kalau sebagian orang menjawab “sudah” tanpa mengerjakan, kesimpulan yang kamu tarik dari jawaban mereka selama ini berdiri di atas percobaan yang tidak pernah terjadi.') },
      { id: 'ubah', title: 'Beri pasangan pada kalimat lamamu', body:
        p('Membuang kebiasaan dengan tekad jarang bertahan lama. Lebih mudah menempelkan pertanyaan kecil di depannya, sehingga keduanya selalu keluar bersama:') +
        ul('“Matikan dulu komputernya” didahului “Ada berkas yang belum disimpan?”',
          '“Hapus data peramban” didahului “Kamu masih ingat kata sandinya?”',
          '“Ganti jaringan” didahului “Situs lain bisa dibuka?”',
          '“Pasang ulang” didahului “Ada data yang belum terkirim?”') +
        p('Perhatikan bahwa pertanyaan ketiga kadang membuat sarannya tidak diperlukan lagi. Kalau situs lain lancar, mengganti jaringan mungkin hanya membuang waktu.',
          'Untuk satu langkah nyata, buat balasan siap pakai berisi pasangan pertanyaan dan saran andalanmu. Pakai pada lima keluhan berikutnya, dan catat berapa kali pertanyaan itu mengubah apa yang kamu sarankan. Kalau sekali saja berubah, kalimat otomatismu sudah lebih berguna daripada sebelumnya.',
          'Saran andalan boleh tetap ada. Orang yang berpengalaman memang punya jalan pintas. Bedanya, ia tahu jalan itu menuju ke mana, dan siapa yang harus berjalan kaki melewatinya.') },
    ],
  },
];
