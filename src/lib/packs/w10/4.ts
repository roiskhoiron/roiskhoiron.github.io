import { p, ul, ol, b, h3, quote, table, fig, node, arr, row, story, stack, vs, checks, chat, anatomy, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w10-19-baca-email-penolakan-seperti-laporan-saksi',
    title: 'Baca Email Penolakan Seperti Laporan Saksi',
    excerpt: 'Email penolakan mencampur kejadian, permintaan, dan rujukan aturan. Pisahkan ketiganya, ulangi kejadiannya di perangkat bersih, baru putuskan jawabannya.',
    tags: ['Rilis', 'Debugging'],
    lead: 'Di dalam email penolakan ada seseorang yang mencoba aplikasimu dan mencatat apa yang ia lihat. Catatan itu mudah tenggelam di antara kalimat resmi dan perasaan kesalmu sendiri. Tugas pertamamu adalah menemukannya kembali.',
    sections: [
      { id: 'saksi', title: 'Ada saksi di balik bahasa resminya', body:
        p('Ambil contoh aplikasi iuran RT. Halaman tokonya menjanjikan “bayar iuran beberapa rumah dari satu akun”. Lalu datang email: peninjau tidak menemukan fitur untuk rumah lain, dan ia mempertanyakan mengapa aplikasi meminta akses kamera.',
          'Reaksi pertama kebanyakan orang adalah menguji isi email dengan ingatan. “Fiturnya ada, saya sendiri yang buat.” Ingatan itu tidak salah, tetapi ia menjawab pertanyaan lain. Peninjau tidak menyatakan fiturnya tidak pernah dibuat. Ia menyatakan tidak menemukannya.',
          'Perbedaan itu menentukan seluruh langkah berikutnya. Kalimat pertama membuatmu membuktikan bahwa kodenya ada. Kalimat kedua membuatmu bertanya, apa yang tampak di layar orang ini sampai ia tidak menemukannya?') },
      { id: 'tiga-isi', title: 'Tiga jenis kalimat dalam satu email', body:
        p('Hampir semua isi email penolakan bisa dimasukkan ke salah satu dari tiga jenis. Mencampurnya membuat email terasa berat, memisahkannya membuat pekerjaannya kelihatan.') +
        anatomy('Contoh email yang dibedah', 'Contoh rekaan yang disingkat. Kalimat aslinya akan berbeda.',
          ['Kami tidak menemukan fitur bayar beberapa rumah.', 'Kejadian: apa yang dilakukan dan dilihat peninjau.'],
          ['Mohon jelaskan cara menemukannya.', 'Permintaan: apa yang ia butuhkan darimu.'],
          ['Lihat bagian kelengkapan aplikasi.', 'Rujukan aturan: dasar yang ia pakai.']) +
        p(`${b('Kejadian')} adalah bagian paling berharga karena bisa diperiksa. Kamu bisa mengulanginya dan melihat hasilnya sendiri.`,
          `${b('Permintaan')} memberi tahu bentuk jawaban yang diharapkan: penjelasan, rekaman, akun, atau perubahan di aplikasi.`,
          `${b('Rujukan aturan')} memberi konteks. Buka bagian yang disebut dan baca langsung dari halaman resminya, karena isinya bisa berubah.`) },
      { id: 'ulangi', title: 'Ulangi kejadiannya, jangan membantahnya', body:
        p('Sekarang ambil perangkat yang belum pernah memasang aplikasimu. Pasang, daftar dengan akun baru, lalu cari menu Rumah Lain seperti orang yang baru membaca halaman tokomu.',
          'Di contoh iuran ini, menunya memang tidak ada. Dulu kamu menyembunyikannya sampai pengguna mengisi nomor rumah di halaman profil, supaya layar depan tidak ramai. Akunmu sendiri sudah mengisi nomor itu sejak pertama kali menguji, jadi di ponselmu menunya selalu tampak.',
          'Lalu kameranya. Kotak izin muncul begitu aplikasi terbuka, sebelum ada satu tombol pun yang berhubungan dengan foto. Kamera sebenarnya dipakai untuk memotret bukti transfer, tetapi tidak ada yang mengatakan itu.') +
        fig('Dari kalimat ke keputusan', 'Kotak yang disorot paling sering dilewati, padahal ia yang mengubah pendapat menjadi pengetahuan.',
          row(node('Kejadian', 'Menu tidak ditemukan'), arr(), node('Diulang', 'Perangkat dan akun baru', true), arr(), node('Sebab', 'Menunggu nomor rumah'), arr(), node('Putusan', 'Tampilkan sejak awal'))) },
      { id: 'dua-hasil', title: 'Dua hasil, dua jenis jawaban', body:
        p('Setelah diulang, hanya ada dua kemungkinan besar.') +
        table(['Hasil pengulangan', 'Artinya', 'Yang kamu kerjakan'],
          ['Kejadiannya muncul lagi', 'Setiap pengguna baru mengalaminya', 'Perbaiki aplikasinya, lalu jelaskan perubahannya'],
          ['Kejadiannya tidak muncul', 'Ada keadaan yang berbeda, atau jalannya kurang terlihat', 'Tulis langkah, beri rekaman, dan tanyakan keadaannya']) +
        p('Hasil pertama terasa pahit, dan nilainya paling besar. Peninjau adalah satu dari sedikit orang yang memberitahumu. Warga yang tidak menemukan menu itu akan kembali menitipkan uang ke bendahara, dan kamu tidak pernah tahu sebabnya.',
          'Hasil kedua jangan langsung dirayakan. Coba dulu bahasa perangkat lain, ukuran layar lain, dan semua izin ditolak. Baru setelah itu kamu boleh yakin bahwa yang kurang adalah petunjuk.') },
      { id: 'sebab', title: 'Temuan dan sebabnya jangan ditulis serumah', body:
        p('Ada satu jebakan setelah pengulangan berhasil. Kamu melihat menunya tidak ada, langsung ingat kode yang menyembunyikannya, lalu menulis “menu Rumah Lain tersembunyi karena nomor rumah kosong”. Kalimat itu mencampur dua hal: yang dilihat peninjau, dan dugaanmu tentang penyebabnya.',
          'Pisahkan menjadi dua baris. Baris pertama: “Akun baru tidak melihat menu Rumah Lain.” Baris kedua: “Dugaan: syaratnya nomor rumah.” Baris pertama sudah pasti, karena kamu merekamnya. Baris kedua masih harus dibuktikan, misalnya dengan mengisi nomor rumah lalu melihat apakah menunya muncul.',
          'Pemisahan ini terasa berlebihan sampai dugaanmu ternyata salah. Mungkin menunya juga menunggu persetujuan pengurus, atau hanya tampil di layar yang cukup lebar. Kalau temuan dan dugaan sudah melebur menjadi satu kalimat, kamu akan memperbaiki satu syarat, mengirim ulang, dan mendapat email yang sama.',
          'Peninjau sendiri biasanya hanya memberi baris pertama. Ia memang tidak tahu isi kodemu. Mengisi baris kedua adalah bagianmu.') },
      { id: 'batas', title: 'Peninjau juga bisa keliru', body:
        p('Membaca dengan pelan tidak sama dengan selalu mengalah. Kadang peninjau memang melewatkan sesuatu, dan kadang aturan yang dirujuk ditafsirkan berbeda. Toko aplikasi menyediakan cara membalas, dan App Store juga punya jalur banding.',
          'Pengulangan di perangkat bersih justru membuat bantahanmu kuat. Kamu datang dengan langkah dan rekaman, sehingga orang lain bisa melihat hal yang sama tanpa harus memercayaimu.') +
        quote('Tahan kesimpulan sampai kamu melihat layar yang ia lihat.') +
        p('Kalimat pertama yang kamu cari besok-besok, di email penolakan mana pun, cukup satu: apa yang dilakukan orang ini, dan apa yang tampak setelahnya?') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w10-20-menunya-tidak-ada-di-ponsel-pinjaman',
    title: 'Menunya Tidak Ada di Ponsel Pinjaman',
    excerpt: 'Kamu meminjam ponsel orang rumah untuk membuktikan fiturmu ada, lalu tidak bisa menemukannya. Panduan sepuluh menit pertama saat layarnya kosong.',
    tags: ['Pengujian', 'Pengguna baru'],
    lead: '“Cari apa, sih?” tanya pemilik ponsel itu. Kamu sudah menggulir ke bawah, ke atas, lalu membuka pengaturan. Menu yang setiap hari kamu lihat tidak ada di mana-mana.',
    sections: [
      { id: 'momen', title: 'Momen ketika jarimu berhenti', body:
        p('Awalnya kamu meminjam ponsel itu untuk menang. Aplikasi perpustakaanmu ditolak karena fitur perpanjang pinjaman tidak ditemukan, dan kamu ingin merekam bukti bahwa tombolnya ada di layar pertama.',
          'Aplikasi terpasang, akun baru jadi, layar pertama terbuka. Ada kolom pencarian buku dan gambar rak kosong. Tombol Perpanjang tidak ada. Kamu mengecek nomor versinya, karena rasanya lebih mungkin versinya salah daripada ingatanmu.',
          'Versinya benar. Pada detik ini ada rasa hangat di pipi yang sulit dijelaskan kepada orang yang sedang menunggu ponselnya kembali.') },
      { id: 'terjadi', title: 'Yang sebenarnya sedang terjadi', body:
        p('Kamu sedang melihat aplikasimu tanpa sejarahmu untuk pertama kali. Di ponselmu ada empat buku yang sedang dipinjam, dan tombol Perpanjang hanya digambar kalau ada pinjaman. Akun baru tidak punya pinjaman, jadi tidak punya tombol, dan tidak diberi tahu bahwa tombol itu akan muncul nanti.') +
        iceberg('Satu tombol yang “selalu ada”', 'Semua syarat ini sudah terpenuhi di ponselmu sejak lama.', 'Tombol Perpanjang di layar pertama',
          'Akun sudah diverifikasi pustakawan', 'Ada buku yang sedang dipinjam', 'Lokasi cabang sudah dipilih', 'Layar perkenalan sudah lewat') +
        p('Keputusan menyembunyikannya dulu mungkin masuk akal. Layar jadi lebih bersih. Yang terlupa adalah menulis pengganti untuk orang yang belum memenuhi syaratnya.') },
      { id: 'tanda', title: 'Tanda yang muncul sebelum ponsel dipinjam', body:
        p('Kalau diingat lagi, petunjuknya biasanya sudah lewat beberapa kali:') +
        ul('Rekan baru bertanya “menunya di mana?”, dan kamu menjawab dengan menunjukkan ponselmu sendiri.',
          'Saat demo kamu selalu memakai akun yang sama, karena akun itu “datanya sudah enak”.',
          'Tangkapan layar di halaman toko diambil dari akun yang penuh.',
          'Tidak ada yang ingat kapan terakhir kali seseorang mendaftar dari nol.') +
        p('Tidak satu pun dari tanda itu terlihat seperti kesalahan. Masing-masing hanya kebiasaan yang nyaman.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Dorongan terkuatmu adalah masuk dengan akunmu sendiri supaya tombolnya muncul. Tahan. Begitu kamu melakukannya, keadaan bersih yang susah payah kamu dapatkan hilang.') +
        story('Urutan di ponsel pinjaman', 'Waktunya contoh. Yang penting urutannya: rekam dulu, jelaskan belakangan.',
          { at: 'Menit 0', title: 'Rekam layarnya', text: 'Mulai rekaman sebelum menyentuh apa pun lagi.' },
          { at: 'Menit 1', title: 'Telusuri semua halaman', text: 'Buka tiap tab sekali. Sebut keras-keras apa yang tampak.' },
          { at: 'Menit 4', title: 'Tanya pemilik ponsel', text: '“Menurutmu, bagaimana cara memperpanjang buku di sini?”', tag: 'jangan dibantu' },
          { at: 'Menit 6', title: 'Buka kodenya', text: 'Cari syarat yang menentukan tombol itu digambar.', mood: 'up' },
          { at: 'Menit 9', title: 'Tulis satu kalimat', text: '“Tombol hanya muncul kalau ada pinjaman aktif.”', mood: 'up' }) +
        p('Kalimat terakhir itu hasil kerjamu. Ia jauh lebih berguna daripada “ternyata ada bug”, karena siapa pun di tim bisa langsung mengusulkan perbaikan.',
          'Sebelum ponselnya dikembalikan, minta izin menghapus rekaman dari galerinya setelah kamu salin, dan keluarkan akun ujimu. Kamu akan perlu meminjamnya lagi.') },
      { id: 'jangan', title: 'Tiga gerakan yang sebaiknya ditunda', body:
        p('Selain masuk dengan akun sendiri, ada tiga hal yang terasa wajar pada menit-menit itu dan biasanya merugikan.') +
        ul(`${b('Meminjam buku untuk memunculkan tombolnya.')} Tombol akan muncul, rekamanmu terlihat bagus, dan peninjau tetap tidak akan menemukannya. Kamu hanya membuktikan bahwa jalannya ada bagi orang yang sudah tahu.`,
          `${b('Menjelaskan panjang lebar kepada pemilik ponsel.')} Begitu ia paham alasannya, ia bukan lagi orang yang baru pertama kali melihat aplikasimu. Kamu kehilangan satu-satunya penguji polos di ruangan itu.`,
          `${b('Memperbaiki kodenya saat itu juga.')} Kemungkinan besar ada layar lain dengan syarat serupa. Kalau kamu langsung pulang ke laptop setelah temuan pertama, sisanya ditemukan peninjau berikutnya.`) +
        p('Jadi selesaikan dulu penelusurannya. Di aplikasi perpustakaan ini, menu Denda dan Riwayat mungkin juga menunggu pinjaman pertama. Lebih baik pulang membawa tiga temuan daripada satu temuan dan rasa lega.') },
      { id: 'setelah', title: 'Memilih perbaikan tanpa panik', body:
        p('Ada beberapa jalan, dan semuanya sah tergantung fiturnya.') +
        table(['Pilihan', 'Cocok kalau'],
          ['Selalu tampilkan tombol, beri keterangan saat belum bisa dipakai', 'Fiturnya disebut di halaman toko'],
          ['Tampilkan keadaan kosong yang menjelaskan', 'Fiturnya butuh data dulu'],
          ['Tetap sembunyikan', 'Fiturnya khusus petugas, dan tidak dijanjikan ke umum']) +
        p('Untuk perpustakaan tadi, layar kosongnya cukup berkata, “Belum ada pinjaman. Setelah meminjam, kamu bisa memperpanjangnya dari sini.” Satu kalimat, dan orang tahu fiturnya ada.',
          'Lalu kembalikan ponsel itu dengan terima kasih yang tulus. Pemiliknya baru saja menemukan sesuatu yang tidak bisa ditemukan olehmu dalam berbulan-bulan, hanya dengan bertanya kamu sedang mencari apa.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w10-21-aplikasi-di-ponselmu-sudah-berumur',
    title: 'Aplikasi di Ponselmu Sudah Berumur',
    excerpt: 'Izin, data, undangan, dan ingatanmu menumpuk selama pengembangan. Kenali empat lapis keadaan itu supaya kamu tahu seberapa bersih sebuah pengujian.',
    tags: ['Pengujian', 'Kualitas'],
    lead: 'Dua orang membuka versi aplikasi yang sama persis pada menit yang sama, dan melihat dua layar berbeda. Tidak ada yang rusak. Aplikasi menggambar layar dari kode ditambah keadaan, dan keadaan mereka berbeda.',
    sections: [
      { id: 'prinsip', title: 'Kode yang sama, keadaan yang berbeda', body:
        p('Keadaan adalah semua yang diingat sistem tentang seseorang: izin yang pernah ia jawab, data yang ia isi, undangan yang ia terima, tawaran yang ia tutup. Pembuat aplikasi mengumpulkan keadaan ini sedikit demi sedikit, sampai lupa bahwa semuanya pernah kosong.',
          'Bayangkan aplikasi dompet digital buatanmu. Di ponselmu, notifikasi sudah diizinkan, PIN sudah dibuat, rekening sudah tersambung, dan riwayat transaksi panjang. Pengguna baru datang tanpa satu pun dari itu. Baginya, layar pertama adalah serangkaian pintu yang belum dibuka.',
          `Prinsipnya sederhana: ${b('laporan tentang pengguna baru hanya bisa diperiksa dari keadaan pengguna baru.')} Memeriksanya dengan akunmu sama seperti memeriksa rasa lapar seseorang dengan bertanya apakah kamu sendiri sudah makan.`) },
      { id: 'lapis', title: 'Empat lapis yang ikut terbawa', body:
        p('“Pasang ulang saja” sering dianggap cukup. Padahal keadaan tersimpan di beberapa tempat, dan memasang ulang hanya membersihkan sebagian.') +
        stack('Tempat keadaan bersembunyi', 'Makin ke bawah, makin sulit dibersihkan.',
          { name: 'Aplikasi', does: 'Berkas lokal dan layar perkenalan', without: 'kamu melihat pembukaan yang asli' },
          { name: 'Perangkat', does: 'Izin, bahasa, ukuran huruf, sisa simpanan sistem', without: 'kotak izin muncul lagi' },
          { name: 'Akun di server', does: 'Data, undangan, peran, fitur percobaan', without: 'semua daftar kosong' },
          { name: 'Kepalamu', does: 'Kamu tahu menunya di mana', without: 'kamu ikut mencari' }) +
        p('Lapis perangkat punya jebakan. Di iOS, data yang disimpan di Keychain bisa tetap ada setelah aplikasi dihapus. Di Android, cadangan otomatis bisa mengembalikan data lama saat aplikasi dipasang lagi. Jadi aplikasi yang “baru dipasang” kadang masih mengenalmu.',
          'Lapis server lebih licin lagi. Kalau akunmu termasuk kelompok yang mendapat fitur percobaan, memasang ulang seratus kali pun tetap menampilkan fitur itu.') },
      { id: 'alasan', title: 'Mengapa pembuatnya sulit menyadari', body:
        p('Lapis paling bawah tidak punya tombol hapus. Setelah melihat layar yang sama ratusan kali, matamu langsung menuju tempat yang benar, dan kamu tidak merasakan usaha apa pun. Usaha yang tidak terasa mudah dikira tidak ada.',
          'Kejadian serupa ada di gedung tua. Pegawai lama rumah sakit tidak membaca papan petunjuk, karena kakinya sudah hafal jalan ke laboratorium. Ia akan berkata petunjuknya cukup. Untuk tahu apakah papannya bekerja, perhatikan orang yang baru pertama kali datang sambil membawa surat rujukan.',
          'Karena itu perangkat bersih saja belum lengkap. Pasangan terbaiknya adalah orang yang belum tahu jawabannya.') },
      { id: 'resep', title: 'Contoh kecil: satu laporan, empat pemeriksaan', body:
        p('Kembali ke dompet digital tadi. Seorang pengguna baru melapor, “Tombol kirim uang tidak bisa ditekan.” Di ponselmu tombolnya baik-baik saja. Turunkan lapisnya satu per satu sampai hasilnya berubah, lalu lakukan satu pemeriksaan lagi untuk memastikan.') +
        ol('Keluar lalu masuk lagi dengan akunmu. Masih bisa ditekan, berarti sebabnya bukan sisa sesi.',
          'Hapus dan pasang ulang aplikasinya. Masih bisa.',
          'Masuk dengan akun yang baru dibuat. Tombolnya mati.',
          'Masuk dengan akun baru itu di ponsel lain. Tombolnya juga mati.') +
        p('Langkah ketiga sudah memberi tahu lapis mana yang menentukan: data akun di server. Sekarang pencarianmu jauh lebih sempit. Apa yang dimiliki akunmu dan tidak dimiliki akun baru? Barangkali PIN yang belum dibuat, atau identitas yang belum diperiksa.',
          'Langkah keempat berjaga-jaga. Kalau di ponsel lain hasilnya berbeda, berarti lapis perangkat ikut bermain, dan kamu tidak boleh berhenti di dugaan pertama.') },
      { id: 'tingkat', title: 'Tidak setiap uji perlu sebersih itu', body:
        p('Kebersihan punya ongkos. Pilih sesuai pertanyaan yang ingin dijawab.') +
        table(['Pertanyaan', 'Tingkat kebersihan'],
          ['Apakah tombol ini sejajar?', 'Ponselmu sendiri cukup'],
          ['Apakah daftar kosongnya masuk akal?', 'Akun baru di ponselmu'],
          ['Apakah izin dijelaskan dengan baik?', 'Pasang ulang, izin kembali ke awal'],
          ['Apakah orang bisa menemukan fiturnya?', 'Perangkat lain, akun baru, orang lain']) +
        p('Simulator atau emulator yang datanya dikosongkan bisa membantu untuk dua baris tengah. Kecepatan, kamera, dan notifikasi tetap lebih jujur di perangkat sungguhan.') },
      { id: 'batas', title: 'Saat akun lama justru dibutuhkan', body:
        p('Ada masalah yang hanya hidup di ponsel tua. Pengguna lama membawa data dari beberapa versi sebelumnya, format yang sudah ditinggalkan, dan izin yang pernah ditolak. Perangkat bersih tidak akan pernah menunjukkan kerusakan saat pembaruan.',
          'Jadi kebersihan tidak otomatis lebih baik. Yang kamu cari adalah kecocokan. Laporan dari pengguna baru diperiksa dalam keadaan baru, laporan dari pelanggan tiga tahun diperiksa dengan data yang mirip miliknya.',
          'Mulailah dari satu kebiasaan kecil saat menerima laporan apa pun. Sebelum membuka aplikasi, tanyakan, “Keadaan orang ini seperti apa, dan apakah ponsel di tanganku menyerupainya?”') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w10-22-mitos-email-penolakannya-tidak-jelas',
    title: 'Mitos: “Email Penolakannya Tidak Jelas”',
    excerpt: 'Email penolakan memang kaku, tetapi sering terasa kabur karena dibaca sambil mencari celah bantahan. Begini cara membaca dan bertanya yang lebih berguna.',
    tags: ['Komunikasi', 'Rilis'],
    lead: '“Alasannya ngambang banget.” Kalimat ini sering muncul beberapa menit setelah email penolakan dibuka. Coba minta orang yang mengatakannya menyebut ulang apa yang dilakukan peninjau. Biasanya ada jeda yang agak panjang.',
    sections: [
      { id: 'terasa', title: 'Mengapa terasa begitu benar', body:
        p('Ada alasan yang adil. Email penolakan memakai kalimat baku, menyebut nomor pedoman, dan jarang menyapa keadaan aplikasimu secara khusus. Kalau bahasanya Inggris, ada satu lapis usaha lagi.',
          'Ada pula alasan yang kurang enak diakui. Saat kecewa, mata kita meloncat. Kita berhenti di kata yang terasa keliru, menyusun bantahan, lalu melewati kalimat sesudahnya. Kalimat yang dilewati itu sering kali justru berisi langkah dan layar yang dilihat peninjau.',
          'Menyebut emailnya tidak jelas juga menenangkan. Kalau pesannya kabur, tidak ada yang perlu dikerjakan sekarang. Bebannya pindah ke pengirim.') },
      { id: 'ongkos', title: 'Yang hilang karena label itu', body:
        p('Misalkan aplikasi antar makananmu ditolak. Email menyebut peninjau “tidak dapat menyelesaikan pemesanan setelah memilih alamat”. Timmu menyimpulkan alasannya kabur, lalu mengirim ulang dengan catatan “sudah kami periksa, semua normal”.') +
        story('Satu putaran yang terbuang', 'Contoh. Lama tiap putaran bergantung pada toko dan kirimanmu.',
          { at: 'Senin', title: 'Email diberi label', text: '“Tidak jelas.” Tidak ada yang membaca ulang.', mood: 'down' },
          { at: 'Selasa', title: 'Kirim ulang', text: 'Isi aplikasinya sama, catatannya satu kalimat.', mood: 'down' },
          { at: 'Kamis', title: 'Ditolak lagi', text: 'Kalimatnya persis seperti hari Senin.', mood: 'down' },
          { at: 'Jumat', title: 'Dibaca pelan', text: '“Setelah memilih alamat.” Alamat peninjau berada di luar kota layanan.', tag: 'sudah tertulis sejak awal', mood: 'up' }) +
        p('Peninjau memakai lokasi yang jauh dari dapur mana pun yang kamu layani. Tombol Pesan mati tanpa keterangan. Orang yang baru pindah ke pinggiran kota akan menemui layar yang sama.') },
      { id: 'ganti', title: 'Cara membaca yang menggantikannya', body:
        p('Baca sekali lagi dengan satu tujuan sempit: mencari kata kerja. Peninjau membuka, mengetuk, memilih, mencari, menunggu. Setiap kata kerja adalah langkah yang bisa kamu tiru.',
          'Setelah kata kerjanya habis, tulis ulang sebagai kalimat biasa: “Ia mendaftar, memilih alamat, mengetuk Pesan, dan tidak terjadi apa-apa.” Kalau kalimat ini bisa ditulis, emailnya cukup jelas untuk mulai bekerja, walaupun gaya bahasanya kaku.',
          'Periksa juga lampiran. Kadang ada tangkapan layar, jenis perangkat, dan versi sistem yang terlewat karena letaknya di bagian bawah atau hanya tampak di halaman pengelolaan aplikasi.') },
      { id: 'coba', title: 'Latihan dua menit untuk kalimat yang kaku', body:
        p('Ambil kalimat baku yang sering bikin kening berkerut: “Aplikasi tidak menyediakan informasi yang cukup mengenai penggunaan data lokasi.” Tidak ada kata kerja yang jelas milik peninjau di situ. Apakah berarti kosong?',
          'Tanyakan tiga hal kepada kalimat itu. Di layar mana informasi semacam ini seharusnya tampak? Apa yang tertulis di sana sekarang? Kalau kamu orang baru, apakah tulisan itu menjawab “untuk apa”?',
          'Buka kotak izin lokasi di aplikasi antar makananmu. Tulisannya mungkin “Aplikasi ingin memakai lokasi Anda.” Kalimat itu hanya mengulang bahwa lokasi diminta. Tidak ada kabar bahwa lokasi dipakai untuk menampilkan dapur terdekat dan menghitung ongkos kirim.',
          'Dalam dua menit, kalimat kaku tadi berubah menjadi satu tugas yang konkret. Yang kurang sejak awal adalah kesediaan untuk membawa kalimat itu ke layar yang dibicarakannya.') },
      { id: 'bertanya', title: 'Kalau masih ada yang bolong, tanyakan satu hal', body:
        p('Kadang setelah dibaca pelan tetap ada bagian yang tidak kamu mengerti. Bertanyalah. Yang membuat pertanyaan cepat dijawab adalah ukurannya.') +
        chat('Dua cara bertanya', 'Pesan pertama meminta penjelasan ulang. Pesan kedua bisa dijawab dengan satu kata.',
          { who: 'Draf pertama', text: 'Kami tidak mengerti maksud penolakan ini. Mohon dijelaskan lebih rinci.', me: true },
          { who: 'Draf kedua', text: 'Kami mengulang langkah Anda dan tombol Pesan mati untuk alamat di luar kota Malang. Apakah alamat yang Anda pakai berada di luar kota itu?', me: true }) +
        p('Draf kedua menunjukkan bahwa kamu sudah mencoba, menyebut dugaan yang bisa dibenarkan atau disalahkan, dan hanya meminta satu keterangan. Orang yang sibuk tahu persis apa yang harus ditulisnya.') },
      { id: 'benar', title: 'Kapan keluhan itu memang benar', body:
        p('Ada email yang sungguh tidak cukup. Tandanya bisa diperiksa: tidak ada kejadian sama sekali, hanya rujukan aturan yang luas. Atau kejadiannya bertentangan dengan rekaman dari beberapa perangkat bersih. Atau dua balasan berturut-turut mengulang kalimat yang sama tanpa menanggapi pertanyaanmu.',
          'Dalam keadaan seperti itu, berhenti menebak. Kumpulkan rekaman, sebutkan aturan mana yang menurutmu sudah dipenuhi dan bagaimana caranya, lalu pakai jalur banding atau bantuan resmi yang disediakan toko.',
          'Bedanya dengan keluhan di awal ada pada urutan. “Tidak jelas” yang diucapkan setelah semua kata kerja diperiksa adalah temuan. Yang diucapkan di menit kedua baru perasaan, dan perasaan itu akan jauh lebih akurat setelah emailnya dibaca sampai habis.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w10-23-bedah-email-dengan-tanda-k-p-dan-a',
    title: 'Bedah Email Penolakan dengan Tanda K, P, dan A',
    excerpt: 'Latihan langkah demi langkah menandai kejadian, permintaan, dan aturan dalam satu email penolakan, sampai menjadi daftar kerja yang bisa dibagi ke tim.',
    tags: ['Panduan', 'Debugging'],
    lead: 'Siapkan email penolakannya, sebuah pulpen, dan perangkat yang belum pernah memasang aplikasimu. Metode ini memakan waktu sekitar satu jam untuk email pendek, dan hasilnya adalah tabel yang bisa langsung dikerjakan.',
    sections: [
      { id: 'bahan', title: 'Email yang akan kita bedah', body:
        p('Contohnya aplikasi absensi sekolah. Guru menandai kehadiran, orang tua menerima kabar. Email rekaan berikut diterjemahkan dan disingkat:') +
        quote('Kami telah memasang aplikasi dan mendaftar sebagai pengguna baru. Aplikasi meminta akses lokasi saat pertama kali dibuka tanpa menjelaskan kegunaannya. Kami juga tidak dapat menemukan fitur laporan bulanan yang disebut di deskripsi. Mohon perbarui penjelasan izin dan beri petunjuk menemukan laporan. Lihat bagian privasi dan kelengkapan aplikasi pada pedoman.') +
        p('Salin email aslinya apa adanya ke dokumen baru, satu kalimat per baris. Jangan diringkas dulu. Ringkasan yang dibuat saat kesal cenderung membuang bagian yang tidak enak.') },
      { id: 'tandai', title: 'Langkah 1 dan 2: tandai, lalu saring', body:
        p('Beri satu huruf di depan tiap baris. K untuk kejadian, P untuk permintaan, A untuk aturan.') +
        table(['Tanda', 'Baris'],
          ['K', 'Mendaftar sebagai pengguna baru'],
          ['K', 'Izin lokasi diminta saat dibuka, tanpa penjelasan'],
          ['K', 'Laporan bulanan tidak ditemukan'],
          ['P', 'Perbarui penjelasan izin'],
          ['P', 'Beri petunjuk menemukan laporan'],
          ['A', 'Bagian privasi'],
          ['A', 'Bagian kelengkapan aplikasi']) +
        p('Kalau sebuah baris berisi dua hal, pecah menjadi dua. Kalau ada baris yang tidak mendapat huruf, biasanya itu salam atau kalimat baku, dan boleh dicoret.',
          'Perhatikan baris K pertama. Ia tampak seperti basa-basi, padahal memberi tahu keadaan yang dipakai: akun baru, tanpa kelas, tanpa murid. Itu petunjuk penting untuk langkah berikutnya.') },
      { id: 'ulang', title: 'Langkah 3 dan 4: ulangi dan tulis apa adanya', body:
        p('Untuk setiap K, lakukan hal yang sama di perangkat bersih. Tulis yang tampak, tanpa kata “seharusnya”.') +
        vs('Mencatat hasil pengulangan', 'Catatan yang membela', 'Catatan yang berguna',
          ['Izin muncul seperti biasa', 'Kotak izin muncul sebelum layar pertama selesai'],
          ['Laporan ada di tab Kelas', 'Tab Kelas kosong, tidak ada tulisan apa pun'],
          ['Harus buat kelas dulu', 'Tidak ada petunjuk bahwa kelas harus dibuat']) +
        p('Rekam layarnya sekalian. Rekaman ini akan dipakai lagi saat menjawab peninjau, dan menjadi pembanding setelah perbaikannya selesai.') },
      { id: 'putuskan', title: 'Langkah 5: putuskan per baris', body:
        p('Sekarang pasangkan tiap kejadian dengan permintaan dan aturannya, lalu pilih satu dari dua keputusan: perbaiki aplikasinya, atau jelaskan langkahnya.') +
        table(['Kejadian', 'Bisa diulang?', 'Keputusan'],
          ['Izin lokasi tanpa alasan', 'Ya', 'Perbaiki. Minta saat guru mengetuk Absen di Lokasi, dan jelaskan gunanya'],
          ['Laporan tidak ditemukan', 'Ya', 'Perbaiki. Tab Kelas diberi ajakan membuat kelas dan contoh laporan'],
          ['Peninjau memakai akun kosong', 'Ya', 'Jelaskan. Sertakan akun guru yang sudah berisi kelas']) +
        p('Aturan praktisnya: kejadian yang bisa kamu ulangi diperbaiki di aplikasi, walaupun menjelaskan lewat pesan terasa lebih cepat. Penjelasanmu hanya dibaca satu peninjau. Guru yang baru mendaftar tidak pernah menerima pesan itu.',
          'Ada pengecualian. Fitur yang memang hanya terbuka untuk pihak tertentu, misalnya kepala sekolah yang akunnya dibuat oleh dinas, cukup dijelaskan dan diberi akun.') },
      { id: 'tim', title: 'Membagi hasilnya tanpa membagi kepanikan', body:
        p('Kalau kamu bekerja bersama orang lain, jangan teruskan email mentahnya ke grup dengan pesan “kita ditolak”. Setiap orang akan membaca bagian yang berbeda dan mulai memperbaiki hal yang berbeda pula.',
          'Kirim tabel keputusannya, didahului satu kalimat keadaan:') +
        quote('Ada dua temuan dari peninjau, dua-duanya bisa diulang. Izin lokasi dikerjakan [nama], tab Kelas dikerjakan [nama]. Akun guru kusiapkan. Kita coba bersama di ponsel bersih [hari, jam], baru dikirim.') +
        p('Pesan itu memberi tahu jumlah pekerjaan, siapa memegang apa, dan kapan semuanya bertemu lagi. Email aslinya tetap ditautkan supaya siapa pun bisa memeriksa apakah kamu salah menandai.',
          'Minta satu rekan membaca ulang tandamu. Orang yang tidak ikut membuat fiturnya sering menemukan K yang kamu kira salam pembuka.') },
      { id: 'periksa', title: 'Sebelum daftar kerjanya dibagikan', body:
        checks('Bedah emailmu selesai kalau',
          'Setiap kalimat punya tanda K, P, atau A, atau sengaja dicoret.',
          'Semua K sudah diulang di perangkat bersih dengan akun baru.',
          'Catatan hasil tidak memuat kata “seharusnya” atau “jelas”.',
          'Bagian aturan yang dirujuk sudah dibaca dari halaman resminya hari ini.',
          'Setiap K punya satu keputusan dan satu penanggung jawab.',
          'Rekaman sebelum perbaikan tersimpan di tempat yang bisa dibuka tim.') +
        p('Metode ini berlaku juga untuk laporan pelanggan, catatan dari penguji, atau hasil audit. Huruf A mungkin kosong di sana, dan itu tidak apa-apa. K tetap yang pertama dikerjakan.',
          'Untuk email yang hanya berisi satu temuan sederhana, misalnya tautan kebijakan privasi yang mati, lewati tabelnya. Buka tautannya, betulkan, kirim lagi.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w10-24-apa-yang-tampak-di-ponsel-orang-lain',
    title: 'Apa yang Tampak Saat Aplikasimu Dibuka Orang Lain?',
    excerpt: 'Huruf raksasa, layar retak, memori penuh, dan tema gelap. Lima pertanyaan untuk membaca kejutan dari ponsel orang lain dan mengubahnya jadi kebiasaan.',
    tags: ['Refleksi', 'Pengguna baru'],
    lead: 'Mungkin itu ponsel ibumu, ponsel pemilik warung, atau ponsel teman yang layarnya retak di pojok. Kamu membuka aplikasimu sendiri di sana, dan untuk sesaat ia terlihat seperti buatan orang lain.',
    sections: [
      { id: 'ingat', title: 'Panggil lagi kejadiannya', body:
        p('Pilih satu kali ketika kamu kaget. Misalnya aplikasi catatan utang warung yang kamu buat untuk tetangga. Di ponselmu, nama dan jumlah utang tampil rapi dalam satu baris. Di ponselnya, ukuran huruf dibuat paling besar, sehingga jumlahnya terdorong keluar layar. Yang tersisa hanya nama orang, tanpa angka.',
          'Kalau kamu belum pernah mengalaminya, itu juga bahan refleksi yang baik. Bisa jadi aplikasimu memang kuat. Bisa jadi pula kamu belum pernah membukanya di luar ponselmu sendiri.') +
        p('Tulis jawaban untuk lima pertanyaan berikut. Satu atau dua kalimat cukup.') },
      { id: 'tanya', title: 'Lima pertanyaan', body:
        h3('1. Milik siapa ponsel itu, dan apa bedanya dengan milikmu?') +
        p('Sebutkan bedanya secara konkret: ukuran huruf, bahasa, lebar layar, tema gelap, memori yang hampir penuh, sistem yang sudah lama. Kalau kamu hanya bisa menjawab “ponselnya jelek”, kamu belum mengamati. Jawaban itu menyalahkan perangkat, dan perangkat itulah yang dipakai penggunamu.') +
        h3('2. Apa yang pertama kali ia lakukan yang tidak kamu duga?') +
        p('Mungkin ia memegang ponsel dengan satu tangan sambil melayani pembeli, atau menaikkan kecerahan karena warungnya silau. Kejutan jenis ini tidak akan muncul di simulator mana pun. Ia berasal dari tempat dan kegiatan, dan sering menjelaskan mengapa tombol yang rapi tetap salah ditekan.') +
        h3('3. Berapa lama masalah itu sudah ada?') +
        p('Coba cari versi pertama yang memuatnya. Kalau sudah berbulan-bulan, pertanyaan lanjutannya lebih menarik: mengapa tidak ada yang melapor? Biasanya karena orang mengira mereka yang salah, atau karena tidak ada tempat mudah untuk memberi tahu.') +
        h3('4. Apa kalimat pertamamu saat itu?') +
        p('“Oh, itu harus diatur dulu hurufnya” berarti kamu meminta orang menyesuaikan diri dengan aplikasimu. “Boleh saya foto layarnya?” berarti kamu sedang belajar. Kebanyakan orang mengucapkan yang pertama. Menyadarinya sudah separuh jalan.') +
        h3('5. Setelah diperbaiki, apakah ada yang berubah dalam caramu menguji?') +
        p('Kalau hanya satu layar itu yang dibetulkan, kejutan berikutnya tinggal menunggu ponsel berikutnya. Kalau kamu menambahkan huruf besar ke daftar pemeriksaan, satu kejadian telah melindungi banyak layar.') },
      { id: 'baca', title: 'Membaca pola jawabanmu', body:
        table(['Pola', 'Kemungkinan artinya', 'Coba ini'],
          ['Bedanya selalu soal ukuran huruf', 'Tata letak dibuat untuk satu ukuran', 'Uji dengan huruf terbesar tiap kali membuat layar'],
          ['Bedanya soal data kosong', 'Akun ujimu terlalu matang', 'Simpan satu akun yang tidak pernah diisi'],
          ['Bedanya soal suasana', 'Pengujianmu selalu di meja', 'Coba sekali di tempat pemakaian aslinya'],
          ['Tidak pernah melihat ponsel lain', 'Kamu belum punya data', 'Pinjam satu ponsel pekan ini']) +
        p('Jangan jadikan daftar ini alasan untuk mendukung semua perangkat yang pernah dibuat. Memilih batas itu wajar. Yang penting batasnya dipilih dengan sadar dan diketahui penggunanya, misalnya versi sistem paling rendah yang masih dilayani.') },
      { id: 'pemilik', title: 'Dari sudut pemilik ponselnya', body:
        p('Sekarang ulangi kejadiannya dari kursi seberang. Pemilik warung itu melihatmu terkejut. Selama ini ia mengira angka utang memang tidak ditampilkan, lalu mencatatnya lagi di buku tulis sebagai cadangan. Ia tidak marah. Ia hanya menyesuaikan diri.',
          'Tanyakan pada dirimu: penyesuaian apa yang mungkin sedang dilakukan penggunamu tanpa pernah memberi tahu? Memiringkan ponsel supaya tombol terlihat. Mengecilkan huruf setiap kali membuka aplikasimu, lalu membesarkannya lagi. Meminta anaknya yang mengetuk.',
          'Kalau kamu bisa menyebut satu, bagus, berarti kamu pernah memperhatikan. Kalau tidak bisa, jangan simpulkan bahwa tidak ada. Penyesuaian seperti itu memang tidak terlihat dari angka unduhan. Ia hanya terlihat dari kursi di sebelah orangnya.') },
      { id: 'lanjut', title: 'Satu langkah kecil', body:
        p('Pinjam satu ponsel milik orang yang benar-benar akan memakai aplikasimu, atau seseorang yang keadaannya mirip. Minta izin dulu, dan jangan membuka hal lain di dalamnya. Lima menit cukup.') +
        ol('Buka tiga layar yang paling sering dipakai.', 'Foto setiap layar, termasuk yang tampak baik.', 'Taruh fotonya bersebelahan dengan tangkapan dari ponselmu.', 'Lingkari satu beda yang paling mengganggu, lalu perbaiki itu saja.') +
        p('Kalau ada anggota tim, gantungkan sepasang gambar itu di tempat yang sering kalian lihat. Setiap kali seseorang berkata “tampilannya sudah aman”, ada pengingat kecil yang bertanya balik: aman di ponsel siapa?') },
    ],
  },
];
