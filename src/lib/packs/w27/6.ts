import { p, ul, ol, b, pre, table, fig, node, arr, row, ask, loop, story, vs, checks, chat, quad, anatomy, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w27-31-lima-pertanyaan-wajib-serah-terima',
    title: 'Lima Pertanyaan yang Pantas Diajukan di Setiap Serah Terima',
    excerpt: 'Setiap sistem punya hal yang tidak tertulis, dan jenisnya itu-itu saja. Lima pertanyaan ini memancing semuanya, asal diajukan dalam urutan yang tepat.',
    tags: ['Serah terima', 'Kerja tim'],
    lead: 'Sistemnya boleh berbeda-beda, dari jemputan sekolah sampai kasir apotek. Yang tertinggal di kepala pemegang lamanya hampir selalu jatuh ke lima jenis yang sama.',
    sections: [
      { id: 'lembar', title: 'Satu lembar yang bisa dipakai ulang', body:
        p('Kamu akan menerima aplikasi antar jemput sekolah. Orang tua melihat posisi mobil, sopir mencentang anak yang sudah naik, dan sekolah mengirim tagihan bulanan. Kamu belum pernah membuka kodenya, jadi belum punya daftar keanehan. Apa yang bisa ditanyakan?',
          'Lima hal ini tidak menuntut pengetahuan apa pun tentang sistemnya:') +
        ol('Bagian mana yang terlihat aneh, tetapi sengaja dibuat begitu?',
          'Apa yang pernah rusak, dan apa yang dipasang sesudahnya?',
          'Pekerjaan apa yang masih dilakukan dengan tangan?',
          'Akun, kunci, atau tagihan apa yang masih atas nama pribadi?',
          'Apa yang paling kamu khawatirkan setelah pergi?') +
        p('Masing-masing menyasar satu tempat persembunyian. Kalau semuanya terjawab, kamu mungkin belum menguasai kodenya, tetapi kejutan terbesarnya sudah pindah ke tanganmu. Kamu juga tidak perlu berpura-pura paham, karena semua pertanyaannya memang dirancang untuk orang yang baru datang.') },
      { id: 'jawab', title: 'Apa yang keluar dari setiap pertanyaan', body:
        p('Begini kira-kira jawaban untuk aplikasi jemputan tadi, sebagai contoh.') +
        table(['Pertanyaan', 'Jawaban contoh', 'Kalau tidak ditanyakan'],
          ['Aneh tapi sengaja', 'Mobil 4 selalu tampil terlambat 5 menit, atas permintaan sopirnya karena gerbang sekolah sempit', 'Kamu “memperbaiki” selisihnya dan orang tua menumpuk di gerbang'],
          ['Pernah rusak', 'Posisi mobil pernah macet seharian, lalu dipasang pengecekan tiap sepuluh menit', 'Kamu mengira pengecekan itu boros dan mematikannya'],
          ['Dengan tangan', 'Libur nasional dimasukkan sendiri setiap Desember', 'Notifikasi jemputan terkirim di hari libur'],
          ['Atas nama pribadi', 'Akun peta terdaftar di surel pemegang lama', 'Peta mati saat surelnya ditutup'],
          ['Kekhawatiran', 'Tagihan bulan Juli, karena tahun ajaran berganti', 'Kamu tahu pada bulan Juli']) +
        p('Kolom ketiga menunjukkan kenapa bagian ini tidak bisa diserahkan kepada README. Setiap akibatnya terlihat seperti kesalahanmu, padahal yang hilang hanya satu kalimat.',
          'Kelima jawaban itu juga saling menerangkan. Setelah tahu bahwa posisi mobil pernah macet, kamu mengerti kenapa ia khawatir pada tahun ajaran baru: jumlah mobilnya bertambah, dan pengecekan yang dipasang dulu belum pernah diuji dengan jumlah sebanyak itu. Hubungan semacam ini jarang terlihat kalau pertanyaannya diajukan terpisah di hari yang berbeda.') },
      { id: 'urut', title: 'Urutannya punya alasan', body:
        p('Pertanyaan pertama menyenangkan untuk dijawab. Orang suka menceritakan keanehan yang mereka mengerti. Pertanyaan kedua sedikit lebih berat, sebab ada kegagalan di dalamnya. Ketiga dan keempat mulai menyentuh hal yang mungkin membuatnya malu: tugas yang belum sempat diotomatiskan, akun yang seharusnya sudah dipindahkan.',
          'Pertanyaan kelima menuntut kejujuran penuh. Kalau diajukan di menit pertama, jawabannya “aman kok”. Setelah obrolan hangat, jawabannya sering berupa hal yang tidak ada di berkas mana pun. Karena itu ia menunggu di belakang.') +
        fig('Dari yang ringan ke yang berat', 'Setiap jawaban membuat pertanyaan berikutnya lebih mudah diajukan.',
          row(node('Keanehan', 'menyenangkan'), arr(), node('Kerusakan', 'jujur'), arr(), node('Kerja tangan', 'agak malu')),
          row(node('Nama pribadi', 'mendesak'), arr(), node('Kekhawatiran', 'tidak ada di berkas mana pun', true))) },
      { id: 'gali', title: 'Pertanyaan lanjutan yang murah', body:
        p('Jawaban pertama jarang lengkap. Tiga susulan pendek ini cukup untuk hampir semua kasus:') +
        ul('“Masih berlaku sampai sekarang?” memisahkan aturan hidup dari aturan basi.',
          '“Siapa yang akan tahu kalau ini gagal?” menunjukkan apakah kegagalannya berbunyi atau diam.',
          '“Kapan berikutnya itu terjadi?” mengubah cerita menjadi tanggal di kalendermu.') +
        p('Untuk libur nasional tadi, jawaban susulan ketiga adalah “Desember ini”. Sekarang kamu punya tugas dengan tanggal, dan tidak bergantung pada ingatanmu sendiri.',
          'Kalau jawabannya “aku juga tidak tahu”, terima dengan senang. Kamu baru saja menghemat waktu untuk mencari alasan yang memang sudah hilang, dan bisa langsung menguji apakah aturannya masih diperlukan.') },
      { id: 'batas', title: 'Kapan lembar ini terlalu berat', body:
        p('Lembar ini berguna saat orangnya benar-benar pindah dan sistemnya tetap hidup. Kalau salah satu syarat itu tidak ada, kecilkan. Skrip yang akan dimatikan bulan depan cukup diberi satu paragraf. Kalau pemegang lama masih duduk di sebelahmu dan ikut mengerjakan, bertanya sambil jalan sudah memadai.',
          'Lembar ini juga tidak menggantikan membaca. Lima pertanyaan memberi tahu di mana jebakannya. Untuk memahami cara kerja mesinnya, kamu tetap harus membuka kodenya sendiri.') },
      { id: 'balik', title: 'Coba dari sisi sebaliknya', body:
        p('Anggap kamu yang pindah hari Jumat. Pilih satu sistem yang kamu pegang, lalu jawab kelima pertanyaan dalam dua puluh menit. Jangan buka kode. Tulis apa yang muncul.',
          'Sebagian akan mengalir. Sebagian membuatmu berhenti dan menatap langit-langit. ' + b('Jawaban yang membuatmu berhenti lama adalah yang paling perlu ditulis') + ', sebab di sanalah penggantimu akan tersandung. Pekerjaan mudah dipindahkan dengan folder. Alasan hanya pindah kalau ada yang menanyakannya, dan hari ini orang itu bisa kamu sendiri. Simpan hasilnya di dekat kode, dengan tanggal, supaya kelak kamu tahu seberapa tua jawabannya.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w27-32-kalau-jumat-ini-kamu-pindah',
    title: 'Seandainya Jumat Ini Kamu yang Pindah',
    excerpt: 'Kamu menjawab pertanyaan serah terima untuk sistemmu sendiri dan tanganmu berhenti di nomor empat. Kenali artinya, lalu bereskan dalam sepuluh menit pertama.',
    tags: ['Serah terima', 'Akun dan akses'],
    lead: 'Tiga jawaban pertama lancar. Lalu kamu membaca pertanyaan tentang akun atas nama pribadi, dan pulpenmu berhenti di udara.',
    sections: [
      { id: 'situasi', title: 'Situasinya', body:
        p('Kamu baru sebulan memegang situs pendaftaran lomba lari. Iseng-iseng, kamu mengisi lembar serah terima seolah hari Jumat kamu pindah. Keanehan sistemnya kamu hafal. Kerusakan yang pernah terjadi juga. Pekerjaan tangan ada dua, dan keduanya sudah tercatat.',
          'Nomor empat: akun, kunci, atau tagihan apa yang masih atas nama pribadi? Kamu hampir menulis “tidak ada”. Lalu teringat minggu lalu. Layanan pengirim surel minta verifikasi, panitia sedang terburu-buru, dan kamu mendaftar dengan surelmu sendiri supaya cepat. Nanti dipindahkan, pikirmu waktu itu.') +
        chat('Percakapan minggu lalu', 'Tidak ada yang berbuat salah. Semua orang hanya ingin pendaftaran segera dibuka.',
          { who: 'Panitia', text: 'Surel konfirmasinya sudah bisa? Peserta mulai tanya.' },
          { who: 'Kamu', text: 'Bisa, barusan kudaftarkan pakai akunku dulu.', me: true },
          { who: 'Panitia', text: 'Mantap, makasih banyak!' }) },
      { id: 'arti', title: 'Yang sedang terjadi', body:
        p('Kamu baru melihat bagaimana ketergantungan pribadi lahir. Jarang ada orang yang berencana menyimpan sistem kantor di kantongnya. Ia muncul pada sore yang sibuk, menyelesaikan masalah sungguhan, mendapat ucapan terima kasih, lalu menghilang dari perhatian karena semuanya berjalan.',
          'Itu juga menjelaskan kenapa pemegang lama sering lupa bilang. Dari luar kelihatannya ceroboh. Dari dalam rasanya seperti yang baru saja kamu alami: hal itu sudah tidak terasa sebagai masalah. Seminggu saja cukup untuk membuatnya tidak terlihat.',
          'Ada pelajaran yang agak melegakan di sini. Kalau kamu pernah kesal kepada pemegang lama karena akun pribadinya tertinggal di sistem, sekarang kamu tahu persis bagaimana itu terjadi. Yang perlu diperbaiki adalah kebiasaan setelah sore yang sibuk itu, yakni mencatat utangnya sebelum lupa.') },
      { id: 'tanda', title: 'Tanda-tanda yang bisa dicari', body:
        p('Ingatan tidak bisa diandalkan untuk pertanyaan ini. Cari jejaknya:') +
        ul('Kotak surel pribadimu menerima kuitansi, peringatan kuota, atau kode verifikasi milik proyek.',
          'Ada satu layanan yang hanya bisa dibuka dari HP-mu karena kode masuknya dikirim ke sana.',
          'Tugas otomatis berjalan memakai token yang dibuat dari akunmu.',
          'Saat kamu cuti, ada orang yang mengirim pesan, “bisa minta kodenya sebentar?”',
          'Kartu yang dipakai membayar sebuah layanan bukan milik organisasi.') +
        p('Yang ketiga paling licin. Token semacam itu bisa berhenti berlaku ketika akunmu dinonaktifkan, dan yang terlihat hanya tugas malam yang tiba-tiba gagal tanpa ada perubahan kode. Orang yang mencari sebabnya akan membaca riwayat kode berjam-jam, padahal jawabannya ada di daftar pegawai yang keluar bulan itu.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Setelah pulpenmu berhenti', 'Belum perlu memindahkan apa pun. Mulai dengan membuatnya terlihat.',
          { at: 'Menit 0-2', title: 'Tulis satu yang ketemu', text: 'Nama layanan, atas nama siapa, dan dipakai untuk apa.' },
          { at: 'Menit 2-5', title: 'Cari saudaranya', text: 'Ketik “kuitansi”, “invoice”, “receipt”, “verifikasi”, “verify”, dan nama proyek di surel pribadimu.', tag: 'sering ada lagi', mood: 'down' },
          { at: 'Menit 5-7', title: 'Tulis akibatnya', text: 'Kalau akun ini mati besok, apa yang berhenti, dan siapa yang tahu duluan?' },
          { at: 'Menit 7-10', title: 'Kabari pemiliknya', text: 'Minta akun atas nama organisasi, dengan tanggal.', mood: 'up' }) +
        p('Kalau yang ketemu lebih dari satu, urutkan menurut akibatnya. Pengirim surel konfirmasi berada di atas alat menggambar yang hanya kamu pakai sendiri.',
          'Menit kelima sampai ketujuh sering mengejutkan. Untuk lomba lari tadi, kalau akunnya mati, peserta tetap bisa mendaftar dan membayar. Mereka hanya tidak menerima nomor peserta. Tidak ada layar yang merah, dan panitia baru tahu dari keluhan yang menumpuk. Kegagalan yang diam seperti ini pantas dipindahkan lebih dulu daripada kegagalan yang langsung terlihat.') },
      { id: 'pesan', title: 'Pesan yang bisa kamu kirim', body:
        p('Orang yang harus membuat akun baru biasanya bukan orang teknis. Beri ia alasan dan ukuran pekerjaannya:',
          '“Layanan pengirim surel pendaftaran masih terdaftar atas nama saya, karena minggu lalu harus cepat. Kalau suatu hari saya tidak ada, surel konfirmasi peserta bisa berhenti. Bisakah panitia membuat akun dengan surel [alamat panitia] sebelum [tanggal]? Saya dampingi, sekitar setengah jam.”',
          'Kalimat pertama mengaku tanpa berlebihan. Kalimat kedua menyebut akibat yang dimengerti panitia. Sisanya membuat permintaan itu mudah dijawab “ya”. Kalau dalam beberapa hari belum ada balasan, tanyakan lagi dengan menyebut tanggal yang sama.') },
      { id: 'jangan', title: 'Yang sebaiknya tidak dilakukan', body:
        p('Jangan langsung menghapus akun lama begitu yang baru jadi. Pindahkan, coba kirim satu surel uji, tunggu beberapa hari, baru tutup. Dan jangan membagikan kata sandimu sebagai jalan pintas. Pintunya memang jadi bisa dibuka orang lain, tetapi kuncinya tetap milikmu, dan semua yang dilakukan orang lain akan tercatat atas namamu.',
          'Yang terakhir dan paling menggoda, jangan menunda sampai kamu sungguh pindah. Hari ini urusannya satu akun dan setengah jam. Pada minggu terakhirmu, ia akan bersaing dengan puluhan hal lain.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w27-33-serah-terima-dimulai-sebelum-pindah',
    title: 'Serah Terima yang Baik Sudah Berjalan Sebelum Ada yang Pindah',
    excerpt: 'Minggu terakhir adalah waktu terburuk untuk mengingat semuanya. Pahami kenapa pengetahuan perlu dipindahkan sedikit demi sedikit saat kamu masih bekerja.',
    tags: ['Serah terima', 'Kebiasaan kerja'],
    lead: 'Dapur restoran yang rapi tidak menunggu kokinya mengundurkan diri untuk melabeli wadah. Labelnya ditempel setiap malam, untuk sif besok pagi.',
    sections: [
      { id: 'minggu', title: 'Kenapa minggu terakhir begitu buruk', body:
        p('Bayangkan kamu memegang aplikasi jadwal sif sebuah pabrik roti, dan hari Jumat adalah hari terakhirmu. Senin ada pertemuan perpisahan. Selasa kamu mengurus barang kantor. Rabu tim baru sudah mengirim undangan rapat. Di antara semua itu kamu membuka dokumen kosong berjudul “Serah Terima”.',
          'Kepalamu sudah setengah pindah. Yang mudah teringat hanya kejadian paling baru dan bagian yang paling sering kamu sentuh. Aturan aneh yang dibuat setahun lalu, yang kini berjalan tenang, tidak akan muncul. Justru yang tenang itulah yang akan mengejutkan penggantimu.',
          'Masalahnya ada pada waktu, bukan pada niat. Kamu diminta mengingat seluruh perjalanan pada saat ingatanmu paling sibuk, untuk pembaca yang belum kamu kenal, dalam satu dokumen yang tidak akan sempat dicoba siapa pun.') },
      { id: 'prinsip', title: 'Pindahkan saat pengetahuannya masih hangat', body:
        p('Prinsipnya sederhana: pengetahuan paling mudah dicatat pada saat ia dipakai. Hari ketika kamu membuat pengecualian untuk sif malam bulan Ramadan, kamu tahu alasannya, siapa yang meminta, dan kapan berakhir. Mencatatnya butuh satu menit. Enam bulan kemudian, menyusunnya kembali butuh menelusuri percakapan, dan hasilnya tetap berupa dugaan.') +
        vs('Dua cara memindahkan pengetahuan', 'Sekaligus di akhir', 'Sedikit demi sedikit',
          ['Mengandalkan ingatan', 'Mengandalkan kejadian yang baru saja lewat'],
          ['Penerima mendengar semuanya dalam sehari', 'Penerima mencoba, lalu bertanya'],
          ['Lubangnya terlihat setelah kamu pergi', 'Lubangnya terlihat selagi kamu ada'],
          ['Satu dokumen panjang', 'Catatan pendek di dekat tempatnya']) +
        p('Baris ketiga yang paling menentukan. Kesalahan dalam catatan hanya ketahuan ketika orang lain memakainya. Kalau pemakaian pertama terjadi setelah kamu pindah, tidak ada lagi yang bisa membetulkan.') },
      { id: 'cuti', title: 'Cuti sebagai gladi resik', body:
        p('Ada ujian kecil yang tersedia beberapa kali setahun: hari liburmu. Sebelum cuti tiga hari, minta satu rekan memegang sistem itu tanpa pengarahan lisan. Beri ia catatanmu dan akses yang memang seharusnya ia miliki. Setelah kembali, tanyakan satu hal: “Kamu tersangkut di mana?”') +
        story('Tiga hari tanpa kamu', 'Contoh untuk aplikasi jadwal sif tadi. Setiap sandungan menjadi bahan catatan.',
          { at: 'Hari 1', title: 'Tenang', text: 'Jadwal tercetak seperti biasa.', mood: 'up' },
          { at: 'Hari 2', title: 'Sif tertukar', text: 'Ia tidak tahu perubahan setelah pukul tiga harus dicetak ulang dengan tangan.', tag: 'lubang ketemu', mood: 'down' },
          { at: 'Hari 3', title: 'Akses kurang', text: 'Printer pabrik hanya mengenali akunmu.', tag: 'lubang ketemu', mood: 'down' },
          { at: 'Kembali', title: 'Dua baris baru', text: 'Ditulis berdasarkan sandungan yang nyata.', mood: 'up' }) +
        p('Tiga hari itu memberi dua hal yang tidak akan kamu ingat di minggu terakhir. Harganya kecil, karena kamu masih bisa dihubungi kalau benar-benar darurat. Lama-lama imbalannya kamu rasakan sendiri: libur tanpa telepon.') },
      { id: 'takut', title: 'Kekhawatiran yang jarang diucapkan', body:
        p('Sebagian orang menahan pengetahuannya karena takut tidak lagi dibutuhkan. Rasa itu manusiawi, terutama di tempat kerja yang tidak pasti, dan tidak perlu ditertawakan. Kalau kamu memimpin tim, perhatikan apakah orang yang rajin berbagi justru terlihat seperti orang yang pekerjaannya bisa diambil siapa saja.',
          'Coba lihat sisi lainnya. Orang yang menjadi satu-satunya pemegang sebuah sistem juga sulit dipindahkan ke pekerjaan yang lebih menarik, sulit cuti, dan dipanggil setiap kali ada gangguan, termasuk di hari yang sudah lama ia rencanakan untuk keluarga. Kalau kamu ingin mengerjakan hal lain tahun depan, jalannya dimulai dengan membuat sistem ini bisa dipegang orang lain.') },
      { id: 'lain', title: 'Di luar kode pun sama', body:
        p('Perawat menyerahkan pasien di setiap pergantian sif, beberapa kali sehari. Karena sering, serah terimanya terlatih dan pendek. Yang dibicarakan cukup hal yang berubah dan yang perlu diawasi, karena sisanya sudah ada di catatan pasien. Bandingkan dengan bendahara RT yang berganti tiap beberapa tahun: buku kasnya lengkap, dan tetap tidak ada yang tahu kenapa iuran satu rumah berbeda.',
          'Semakin jarang sebuah perpindahan terjadi, semakin buruk orang melakukannya. Itulah alasan untuk membuatnya sering dan kecil. Bergiliran menjawab laporan pengguna, bertukar tugas seminggu, atau meminta orang lain merilis perubahanmu adalah serah terima mini yang tidak pernah disebut serah terima.') },
      { id: 'batas', title: 'Batas dan langkah pertamamu', body:
        p('Mencatat sepanjang jalan tidak menghapus kebutuhan akan pertemuan di akhir. Selalu ada pertanyaan yang hanya lahir ketika penerimanya duduk di depanmu. Catatan membuat pertemuan itu membahas hal yang sulit saja. Sebaliknya, sistem yang umurnya tinggal beberapa minggu tidak perlu gladi resik.',
          'Untuk memulai, lihat kalendermu. Kapan kamu berikutnya tidak masuk? Pilih satu sistem dan satu rekan untuk hari itu, lalu sebelum pulang tulis tiga hal yang kira-kira akan ia tanyakan. Setelah kembali, bandingkan dengan yang sungguh ia tanyakan. Selisih di antara keduanya adalah bahan catatanmu yang pertama.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w27-34-mitos-serah-terima-harus-lengkap',
    title: 'Mitos “Semua Serah Terima Harus Lengkap”',
    excerpt: 'Dokumen dua puluh halaman untuk skrip yang mati bulan depan terlihat bertanggung jawab. Begini cara mengukur serah terima dari sisa umur dan akibatnya.',
    tags: ['Serah terima', 'Prioritas'],
    lead: 'Ada templat serah terima dengan tiga puluh dua isian. Kamu mengisinya untuk skrip empat puluh baris yang akan dimatikan setelah masa pendaftaran selesai.',
    sections: [
      { id: 'asal', title: 'Dari mana tuntutan itu datang', body:
        p('Biasanya dari luka. Suatu kali ada serah terima yang terlalu singkat, seseorang kelabakan, lalu tim sepakat bahwa hal itu tidak boleh terulang. Lahirlah templat panjang yang wajib untuk semua perpindahan. Niatnya melindungi orang berikutnya.',
          'Kelengkapan juga mudah diperiksa. Atasan bisa melihat apakah semua kolom terisi. Jauh lebih sulit menilai apakah isinya berguna, jadi ukuran yang mudah itulah yang dipakai.',
          'Ada pula rasa aman pribadi. Kalau nanti terjadi sesuatu, kamu bisa menunjuk dokumen itu dan berkata, “Sudah kutulis semua.” Dokumen yang lahir untuk melindungi penulisnya biasanya sulit dipakai oleh pembacanya.') },
      { id: 'harga', title: 'Harga kelengkapan yang merata', body:
        p('Kerugian pertama adalah waktu, dan itu yang paling ringan. Kerugian kedua lebih dalam: ketika semua hal ditulis dengan panjang yang sama, pembaca kehilangan petunjuk tentang mana yang penting. Kalimat “token pembayaran habis masa berlakunya tanggal 3” berada di halaman sebelas, di antara daftar warna dan versi pustaka.',
          'Kerugian ketiga menimpa penulisnya. Orang yang menghadapi tiga puluh dua isian akan mengisi yang mudah dulu, dan yang mudah adalah hal-hal yang memang sudah terlihat di kode. Sampai di pertanyaan tentang risiko, tenaganya habis. Kolom itu diisi “tidak ada”, dan semua orang merasa serah terimanya beres.') +
        anatomy('Isian yang lengkap dan tidak menolong', 'Contoh baris dari templat panjang.',
          ['Bahasa: Python.', 'Terlihat begitu berkasnya dibuka.'],
          ['Lokasi: folder skrip.', 'Pembacanya sudah berada di sana.'],
          ['Risiko: tidak ada.', 'Diisi terakhir, saat penulisnya sudah lelah.']) },
      { id: 'ukur', title: 'Ukur dari sisa umur dan akibatnya', body:
        p('Dua pertanyaan cukup untuk menentukan ukurannya. Berapa lama sistem ini masih akan hidup setelah orangnya pergi? Dan kalau ia gagal, seberapa berat akibatnya bagi orang lain?') +
        quad('Seberapa tebal serah terimanya', 'Kotak yang disorot layak mendapat hampir seluruh tenagamu.',
          ['Umur pendek', 'Umur panjang'], ['Akibat berat', 'Akibat ringan'],
          [['Satu halaman dan nomor darurat', 'Contoh: skrip seleksi murid baru'], ['Satu jam penuh dan catatan', 'Contoh: sistem gaji'],
            ['Satu paragraf', 'Contoh: skrip pengganti nama foto'], ['Catatan keputusan saja', 'Contoh: situs profil kantor']], 1) +
        p('Perhatikan pojok kiri atas. Umur yang pendek tidak otomatis berarti remeh. Skrip yang menentukan urutan seleksi murid baru mungkin hanya hidup tiga minggu, tetapi kesalahannya mengubah nasib anak orang. Ia butuh catatan pendek yang sangat jelas, serta nama orang yang bisa dihubungi malam hari.',
          'Hati-hati juga dengan kata “sementara”. Tidak sedikit skrip kecil yang katanya mati bulan depan masih berjalan dua tahun kemudian. Karena itu tulis tanggal matinya. Kalau tanggal itu lewat dan skripnya masih dipakai, ukurannya perlu dihitung ulang.') },
      { id: 'paragraf', title: 'Contoh satu paragraf yang cukup', body:
        p('Untuk skrip pengganti nama foto acara yang akan dimatikan bulan depan, ini sudah memadai:') +
        pre('Skrip ini memberi nama ulang foto acara supaya cocok dengan nomor peserta.\nDijalankan dengan tangan setiap Senin oleh tim dokumentasi.\nBerhenti dipakai setelah acara terakhir, 28 Februari. Hapus sesudah itu.\nKalau gagal: foto aslinya aman di folder "asli", jalankan ulang saja.\nTanya: [nama], bagian dokumentasi.') +
        p('Lima baris itu menjawab gunanya, siapa yang memakai, kapan mati, apa yang terjadi kalau gagal, dan siapa yang ditanya. Tidak ada diagram, tidak ada riwayat perubahan. Orang yang menerimanya selesai membaca dalam setengah menit dan bisa langsung bekerja.') },
      { id: 'benar', title: 'Kapan kelengkapan memang wajib', body:
        p('Ada bidang yang aturannya menuntut catatan rinci, misalnya sistem yang diaudit, data kesehatan, atau kontrak yang mencantumkan daftar dokumen. Di sana isian yang membosankan pun punya pembaca. Ikuti saja, lalu tambahkan satu halaman ringkas di depannya untuk orang yang akan bekerja sehari-hari.',
          'Kelengkapan juga masuk akal untuk hal yang jumlahnya terbatas dan berbahaya kalau terlewat satu. Daftar akun dan kunci sebaiknya memang lengkap. Daftar alasan tidak perlu, asalkan yang paling mahal tertulis lebih dulu.') },
      { id: 'pakai', title: 'Yang bisa kamu lakukan sekarang', body:
        p('Kalau timmu punya templat panjang, kamu tidak perlu menghapusnya. Usulkan satu perubahan: pindahkan pertanyaan tentang kekhawatiran dan akun pribadi ke baris paling atas, dan izinkan isian lain dijawab “lihat kode”. Dengan begitu, tenaga terbaik penulisnya jatuh di tempat yang benar.',
          'Lalu daftar semua yang kamu pegang, termasuk skrip kecil. Tandai umur dan akibat masing-masing. Kemungkinan besar hanya satu atau dua yang masuk ke kotak yang disorot. Mulai dari sana selagi tenagamu penuh, dan beri sisanya satu paragraf tanpa rasa bersalah. Orang yang datang setelahmu akan lebih berterima kasih untuk satu halaman yang tepat daripada untuk satu map yang tebal.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w27-35-isi-lembar-serah-terima-dua-puluh-menit',
    title: 'Mengisi Lembar Serah Terima untuk Sistemmu Sendiri',
    excerpt: 'Dua puluh menit, lima pertanyaan, satu sistem yang kamu pegang. Ikuti contoh aplikasi antar galon sampai menjadi tiga tugas yang jelas untuk besok.',
    tags: ['Serah terima', 'Panduan'],
    lead: 'Tidak ada yang akan pindah minggu depan. Itu membuat hari ini waktu yang enak untuk berlatih, karena tidak ada yang menunggu dan kamu masih ingat semuanya.',
    sections: [
      { id: 'siap', title: 'Yang disiapkan', body:
        p('Satu berkas kosong dan pengingat waktu. Pilih satu sistem yang benar-benar kamu pegang, sebaiknya yang akan membuat orang lain bingung kalau kamu sakit seminggu.',
          'Contoh yang akan kita isi: aplikasi pemesanan galon sebuah depot air minum. Pelanggan memesan lewat HP, depot melihat daftar antar, kurir menandai yang sudah sampai. Aturannya satu: jangan membuka kode selama dua puluh menit ini. Yang dicari adalah isi kepalamu, dan kode akan mengalihkan perhatian. Begitu berkas dibuka, kamu cenderung memperbaiki sesuatu yang kecil dan lupa sedang menulis.') },
      { id: 'isi', title: 'Menit 0 sampai 15: tiga menit per pertanyaan', body:
        p('Tulis cepat, tanpa merapikan. Beri tanda bintang di tempat kamu berhenti lama.') +
        table(['Pertanyaan', 'Jawaban mentah'],
          ['1. Aneh tapi sengaja', 'Pesanan di atas 10 galon tidak masuk daftar otomatis. Mobilnya harus dipesan dulu.'],
          ['2. Pernah rusak', 'Pesanan ganda saat sinyal jelek. Sekarang tombolnya terkunci setelah ditekan.'],
          ['3. Dengan tangan', 'Harga galon diganti langsung di basis data. * Siapa lagi yang bisa? Kayaknya cuma aku.'],
          ['4. Nama pribadi', 'Domain dibayar pakai kartuku. * Jatuh temponya lupa.'],
          ['5. Kekhawatiran', '* Kalau hari raya, pesanan melonjak dan daftar antar pernah lambat. Belum pernah diperiksa lagi.']) +
        p('Jawaban mentah boleh jelek. “Kayaknya” dan “lupa” dibiarkan, sebab kata-kata itu menandai batas pengetahuanmu. Kalau tiga menit habis dan kolomnya kosong, tulis “tidak tahu” lalu lanjut.',
          'Perhatikan jawaban ketiga. Saat menulisnya, kamu mulai sadar bahwa mengganti harga bukan sekadar tugas kecil. Kalau harga naik ketika kamu sedang sakit, depot akan menjual rugi berhari-hari. Kesadaran seperti itu jarang datang saat bekerja biasa, dan sering datang ketika kamu harus menerangkannya dalam satu baris.') },
      { id: 'bintang', title: 'Menit 15 sampai 18: baca bintangnya', body:
        p('Lihat hanya baris berbintang. Untuk contoh ini ada tiga: harga, domain, dan hari raya. Untuk masing-masing, putuskan jenisnya.') +
        fig('Dari bintang menjadi tindakan', 'Setiap bintang berakhir di salah satu dari dua kotak.',
          ask('Apakah aku tahu jawabannya kalau diberi waktu lima menit?'),
          row(node('Ya', 'Tulis sekarang di catatan proyek'), node('Tidak', 'Jadikan tugas dengan tanggal', true)),
          loop('Bintang yang menyangkut uang dan akun didahulukan')) +
        p('Cara mengganti harga kamu tahu. Itu masuk ke kiri: tulis langkahnya, lalu tunjukkan kepada satu orang lain. Jatuh tempo domain dan ketahanan saat hari raya kamu tidak tahu. Keduanya masuk ke kanan, karena menebaknya sekarang hanya akan menghasilkan catatan yang tampak pasti dan ternyata keliru.') },
      { id: 'tugas', title: 'Menit 18 sampai 20: tulis paling banyak tiga tugas', body:
        pre('1. Cek jatuh tempo domain, minta depot membayar dari akunnya sendiri.\n   Batas: Jumat ini\n2. Tulis langkah ganti harga, minta satu orang mencobanya di data uji.\n   Batas: akhir bulan\n3. Coba daftar antar dengan 5x jumlah pesanan biasa.\n   Batas: sebulan sebelum hari raya') +
        p('Batas tiga itu disengaja. Lembar ini mudah berubah menjadi daftar utang yang membuatmu enggan mengisinya lagi. Sisanya tetap tersimpan di jawaban mentah dan bisa diambil bulan depan. Kalau semua bintang terasa mendesak, pilih yang akibatnya paling lambat ketahuan.',
          'Domain ditaruh paling atas karena akibatnya menyeluruh. Kalau ia kedaluwarsa, aplikasi tidak bisa dibuka sama sekali, sementara kodenya baik-baik saja. Orang yang belum tahu ceritanya akan mencari kesalahan di tempat yang salah.') },
      { id: 'uji', title: 'Uji dengan satu pembaca', body:
        p('Berikan lembar itu kepada rekan yang tidak memegang sistemnya. Minta ia menandai kalimat yang tidak ia mengerti, tanpa kamu jelaskan. Biasanya yang tertandai adalah singkatan, nama panggilan pelanggan, dan kata “seperti biasa”.',
          'Betulkan hanya bagian yang ia tandai. Kalau ia bertanya “kenapa 10 galon?”, itu hadiah. Tulis alasannya: motor kurir hanya muat sepuluh. Dengan alasan itu, orang berikutnya tahu angkanya boleh berubah begitu depot membeli mobil bak.') },
      { id: 'templat', title: 'Lembar kosong untuk disalin', body:
        checks('Lembar serah terima dua puluh menit',
          'Aneh tapi sengaja: [apa], karena [alasan].',
          'Pernah rusak: [kejadian], lalu dipasang [pengaman].',
          'Masih dengan tangan: [tugas], setiap [waktu], bisa dilakukan oleh [siapa].',
          'Atas nama pribadi: [akun atau tagihan], dipindahkan sebelum [tanggal].',
          'Yang paling kukhawatirkan: [kejadian], tandanya [gejala].',
          'Bintangnya sudah menjadi paling banyak tiga tugas bertanggal.') +
        p('Jangan menuliskan kata sandi atau kunci di lembar ini. Cukup sebut namanya dan tempat penyimpanannya, sebab lembar seperti ini memang dibuat untuk dibaca banyak orang.',
          'Ulangi kira-kira tiap tiga bulan, atau setelah perubahan besar. Kali kedua biasanya lebih cepat, dan perbandingan dengan lembar lama akan menunjukkan apakah bintangnya berkurang. Kalau bintang yang sama muncul tiga kali berturut-turut, masalahnya sudah berpindah dari catatan ke jadwal: kamu perlu meminta waktu khusus untuk mengerjakannya.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w27-36-satu-pertanyaan-sebelum-ia-pindah',
    title: 'Kalau Hanya Boleh Satu Pertanyaan Sebelum Ia Pindah',
    excerpt: 'Liftnya hampir menutup dan kamu punya waktu untuk satu kalimat. Pertanyaan yang kamu pilih menceritakan pengalaman, ketakutan, dan titik butamu sendiri.',
    tags: ['Refleksi', 'Serah terima'],
    lead: 'Ia sudah membawa kardus barangnya ke lift. Pintunya hampir menutup, dan kamu masih sempat menanyakan satu hal. Apa yang keluar dari mulutmu?',
    sections: [
      { id: 'tulis', title: 'Tulis sebelum membaca lebih jauh', body:
        p('Ambil sepuluh detik dan tuliskan pertanyaannya persis seperti akan kamu ucapkan. Jangan diperbaiki. Untuk latihan ini, pilihan spontan lebih berguna daripada pilihan yang indah.',
          'Kalau kamu butuh gambaran, bayangkan sistem penjadwalan siaran radio kampus. Ia sudah dua tahun memegangnya. Besok kamu yang memegang, dan siaran pagi mulai pukul enam. Penyiar datang pukul setengah enam, menekan satu tombol, lalu berharap musiknya terdengar.',
          'Simpan tulisanmu di dekatmu. Kita akan kembali ke sana beberapa kali, dan di tengah jalan kamu mungkin ingin mengubahnya. Tahan dulu sampai selesai.') },
      { id: 'jenis', title: 'Pertanyaanmu masuk ke mana?', body:
        table(['Bunyinya mirip', 'Yang kamu cari', 'Yang mungkin terlewat'],
          ['“Kalau rusak, kuhubungi siapa?”', 'Pegangan saat darurat', 'Cara mencegah rusaknya'],
          ['“Kata sandinya di mana?”', 'Akses', 'Alasan di balik aturan'],
          ['“Bagian mana yang jangan kusentuh?”', 'Batas aman', 'Kenapa berbahaya, dan sampai kapan'],
          ['“Apa yang kamu kerjakan tiap Senin?”', 'Pekerjaan tersembunyi', 'Kejadian yang jarang tetapi berat'],
          ['“Apa yang bikin kamu susah tidur?”', 'Risiko terbesar', 'Hal kecil yang sering terjadi']) +
        p('Tidak ada baris yang salah. Setiap pertanyaan menyinari satu sisi dan membiarkan sisi lain gelap. Yang menarik adalah kenapa kamu memilih sisi itu.',
          'Kalau pertanyaanmu tidak cocok dengan baris mana pun, tulis sendiri dua kolom sisanya. Apa yang kamu cari, dan apa yang akan tetap gelap walaupun dijawab dengan baik? Kolom ketiga biasanya lebih sulit diisi, dan di situlah kamu menemukan pertanyaan kedua yang layak disiapkan.') },
      { id: 'asal', title: 'Kejadian apa yang mengajarimu?', body:
        p('Pertanyaan favorit seseorang biasanya berasal dari hari yang buruk. Yang bertanya tentang kata sandi mungkin pernah terkunci di luar. Yang bertanya tentang hari Senin mungkin pernah menerima telepon karena laporan mingguan tidak terkirim.',
          'Tulis kejadianmu dalam dua kalimat. Lalu lihat apakah pertanyaanmu akan mencegahnya. Kadang tidak. Kamu mungkin bertanya “kuhubungi siapa”, sementara yang dulu menyakitkan adalah tidak ada seorang pun yang tahu jawabannya, termasuk orang yang dihubungi.',
          'Kalau kamu tidak menemukan kejadian apa pun, mungkin kamu beruntung, atau pertanyaanmu dipinjam dari orang lain. Dua-duanya boleh. Catat saja bahwa pertanyaan itu belum teruji.') },
      { id: 'jawaban', title: 'Bayangkan jawabannya', body:
        p('Sekarang jawab pertanyaanmu sebagai orang di dalam lift. Ia terburu-buru dan ingin membantu. Apa jawaban paling malas yang masih jujur?') +
        chat('Dua pertanyaan di depan lift', 'Yang kedua sulit dijawab dengan satu kata.',
          { who: 'Kamu', text: 'Ada yang perlu kutahu lagi?', me: true },
          { who: 'Yang pindah', text: 'Kayaknya enggak. Aman!' },
          { who: 'Kamu', text: 'Kalau siaran besok pagi bisu, tebakan pertamamu apa?', me: true },
          { who: 'Yang pindah', text: 'Oh, komputer studionya tidur. Harus dibangunkan tiap habis mati listrik.' }) +
        p('Kalau pertanyaanmu bisa dijawab “aman”, ubah bentuknya. Letakkan satu kejadian tertentu di dalamnya: sebuah hari, sebuah kegagalan, atau satu orang yang menelepon. Kejadian memaksa ingatan mencari tempat yang nyata.',
          'Komputer yang tertidur setelah listrik padam tidak akan muncul di dokumentasi mana pun, karena bagi pemegang lama itu sudah menjadi gerakan tangan. Ia membangunkannya sambil menaruh tas. Pertanyaan yang baik mengubah gerakan tangan seperti itu kembali menjadi kalimat.') },
      { id: 'balik', title: 'Kalau kamu yang di dalam lift', body:
        p('Balikkan posisinya. Dari semua yang kamu pegang hari ini, pertanyaan apa yang kamu harap ditanyakan penggantimu? Pertanyaan apa yang kamu harap ' + b('tidak') + ' ditanyakan?') +
        dots('Rasa saat membayangkan ditanya', 'Isi dengan perasaanmu sendiri. Ini hanya contoh.',
          ['Cara menjalankan proyek', 1, 'Santai, semuanya tertulis'],
          ['Aturan yang aneh', 3, 'Harus mengingat-ingat dulu'],
          ['Akun yang masih atas namaku', 5, 'Ingin segera ganti topik']) +
        p('Jawaban untuk pertanyaan kedua itu yang paling berharga. Rasa ingin menghindar menunjuk ke sesuatu yang sudah kamu ketahui dan belum kamu bereskan. Penggantimu tidak akan tahu harus bertanya, karena kamulah satu-satunya yang melihatnya.',
          'Tidak perlu menghakimi diri. Hampir setiap sistem punya sudut seperti ini. Yang membedakan hanyalah apakah sudut itu punya nama dan tanggal, atau dibiarkan menunggu orang lain tersandung.') },
      { id: 'langkah', title: 'Satu langkah untuk hari ini', body:
        ul('Kalau pertanyaanmu sudah berisi kejadian tertentu, simpan di catatan serah terima timmu.',
          'Kalau pertanyaanmu masih umum, tulis ulang satu kali dengan menambahkan hari atau kegagalan yang spesifik.',
          'Kalau yang mengganggu adalah pertanyaan yang tidak ingin kamu dengar, jawab sekarang dalam tiga kalimat dan letakkan di tempat yang bisa dibaca orang lain.') +
        p('Pertanyaan terbaik juga bisa diajukan jauh sebelum ada kardus dan lift. Coba lemparkan kepada rekan di sebelahmu besok, untuk sistem yang ia pegang. Kemungkinan besar kamu akan mendengar satu cerita yang belum pernah ditulis siapa pun. Kalau itu terjadi, tawarkan diri untuk menuliskannya malam itu juga.') },
    ],
  },
];
