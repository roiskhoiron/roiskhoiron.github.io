import { p, ul, ol, b, quote, table, vs, checks, story, chat, hub, fig, node, arr, row, quad, iceberg, dots, anatomy, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w16-31-rak-kecil-yang-mewakili',
    title: 'Rak Kecil yang Mewakili Orang di Luar Sana',
    excerpt: 'Beberapa HP dan selembar kertas berisi keadaan bisa mengubah cara tim menguji. Begini menyusunnya dari jawaban pengguna, merawatnya, dan tahu kapan tidak perlu.',
    tags: ['Pengujian', 'Riset pengguna'],
    lead: 'Laci perangkat di banyak kantor diisi oleh kebetulan: sisa proyek lama, hadiah seminar, HP mantan karyawan. Isinya lengkap, dan tidak seorang pun penggunamu ada di dalamnya.',
    sections: [
      { id: 'dermaga', title: 'Mulai dari dermaga, jangan dari laci', body:
        p('Misalkan aplikasimu dipakai koperasi nelayan untuk mencatat hasil tangkapan. Pukul lima pagi kapal merapat, ikan ditimbang di dermaga, dan pencatat mengetik beratnya. Tangannya basah, HP-nya dibungkus plastik bening, matahari naik dari depan.',
          'Kalau kamu menguji dengan HP yang ada di laci, kamu menguji aplikasi itu untuk orang yang bekerja di laci. Rak yang berguna disusun dari arah sebaliknya: cari tahu siapa yang memakai, dengan apa, dan di mana, lalu carikan perangkat yang mendekati jawaban itu.',
          'Bahan bakunya hanya dua keterangan dari setiap pengguna, yaitu HP yang dipakai dan tempat aplikasi dibuka.') },
      { id: 'dua-daftar', title: 'Rak itu sebenarnya dua daftar', body:
        p('Orang biasanya hanya mengingat perangkatnya. Padahal HP yang tepat di ruangan yang nyaman masih menyembunyikan separuh masalah. Tempelkan selembar kertas di sebelah rak, dan tulis ' + b('keadaan') + ' yang harus dicoba.') +
        table(['Keadaan di dermaga', 'Cara mencobanya', 'Lulus kalau'],
          ['Sinyal lemah', 'Batasi kecepatan jaringan', 'Daftar kapal tampil lebih dulu'],
          ['Sinyal putus', 'Mode pesawat saat menyimpan', 'Berat ikan tetap tercatat'],
          ['Baterai rendah', 'Mode hemat daya', 'Pencatatan masih jalan'],
          ['Matahari di layar', 'Keluar ruangan siang hari', 'Angka terbaca sekali lihat'],
          ['Tangan basah', 'HP dalam plastik bening', 'Tombol kena pada tekanan pertama']) +
        p('Kolom terakhir membuat daftar ini bisa dikerjakan siapa saja. Tanpa ukuran lulus, setiap orang akan mencoba sebentar, merasa cukup baik, dan mencentang.') },
      { id: 'susun', title: 'Dari jawaban menjadi pilihan', body:
        p('Setelah jawaban terkumpul, kamu akan melihat kelompok. Banyak pencatat memakai HP kelas menengah. Seorang memakai HP yang sudah enam tahun. Seorang lagi menyukai HP kecil karena muat di saku kemeja. Tiga orang itu sudah memberi bentuk pada rakmu.') +
        hub('Isi rak untuk satu dermaga', 'Contoh. Rakmu akan berbeda, karena jawabannya berbeda.', 'Rak uji', 'diisi oleh jawaban pengguna',
          ['HP yang umum', 'mewakili kebanyakan pencatat'], ['HP terlemah', 'batas bawah yang masih dipakai'], ['HP terkecil', 'menguji ruang di layar'], ['Kertas keadaan', 'sinyal, baterai, cahaya, tangan']) +
        p('HP bekas sering lebih cocok daripada yang baru. Baterainya sudah menurun, penyimpanannya pernah penuh, dan harganya ringan. Pastikan saja asal-usulnya jelas dan datanya sudah dihapus oleh pemilik sebelumnya.') +
        p('Kalau jawabannya terlalu beragam untuk dikelompokkan, tanyakan akibatnya. Pencatat dengan HP enam tahun yang gagal menyimpan berat ikan akan membuat nelayan dibayar keliru. Alasan itu cukup untuk memberinya tempat di rak, walaupun ia hanya satu orang.') },
      { id: 'pakai', title: 'Rak yang tidak dipakai hanyalah pajangan', body:
        p('Bagian tersulit datang sebulan kemudian. Baterainya habis, kabelnya dipinjam, dan sistemnya minta pembaruan. Orang kembali memakai HP masing-masing karena itulah yang ada di tangan.',
          'Kaitkan rak dengan kejadian yang memang terjadi rutin. Contohnya, setiap perubahan pada layar pencatatan dicoba di HP terlemah sebelum disebut selesai, dan seluruh daftar keadaan dijalankan sebelum rilis besar. Tunjuk satu orang yang mengisi daya dan memasang versi terbaru. Pekerjaannya kecil, tetapi tidak akan terjadi jika menjadi tugas semua orang.') +
        checks('Rak yang siap dipakai',
          'Setiap HP punya alasan yang bisa disebut dalam satu kalimat.',
          'Dayanya terisi, dan aplikasinya bisa dipasang tanpa bertanya ke siapa pun.',
          'Daftar keadaan tertempel dengan ukuran lulus.',
          'Akun ujinya tersedia, tanpa data orang sungguhan.',
          'Ada tanggal untuk meninjau isi rak.') },
      { id: 'tinjau', title: 'Pengguna juga berganti HP', body:
        p('Rak yang tepat tahun ini bisa meleset tahun depan. Orang membeli HP baru, sistem lama berhenti didukung, dan pemakai baru datang dengan kebiasaan lain. Setiap beberapa bulan, ajukan kembali dua pertanyaan yang sama kepada beberapa orang.',
          'Mengeluarkan perangkat sama pentingnya dengan memasukkan. Kalau HP terlemah sudah tidak dipakai siapa pun, berterima kasihlah kepadanya dan keluarkan. Mempertahankannya berarti membayar dukungan untuk orang yang sudah pindah.') +
        p('Kertas keadaannya juga ikut ditinjau. Mungkin dermaga sekarang sudah punya Wi-Fi, dan mungkin timbangannya pindah ke gudang yang gelap. Coret yang sudah tidak terjadi, tambahkan yang baru, lalu tulis tanggalnya di pojok supaya semua orang tahu seberapa tua daftar itu.') },
      { id: 'tidak', title: 'Kapan kamu tidak membutuhkannya', body:
        p('Rak ini tidak wajib untuk semua orang. Aplikasi yang hanya dibuka staf kantor lewat laptop seragam dan jaringan kabel cukup diuji di laptop yang sama. Contoh kasar yang umurnya seminggu juga belum pantas mendapat tiga HP.',
          'Kalau aplikasimu berada di tengah-tengah, mulailah dengan satu perangkat: yang paling lemah dari jawaban orang. Pakai selama satu jam untuk tugas sungguhan, dengan jaringan yang diperlambat, dan catat setiap kali kamu ingin berhenti. Rak yang lengkap bisa tumbuh dari catatan itu. Kalau catatannya kosong, kamu baru saja menghemat uang.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w16-32-kita-kan-punya-emulator',
    title: '“Kita Kan Punya Emulator”: Saat Usulan HP Uji Ditolak',
    excerpt: 'Kamu mengajukan pembelian HP bekas yang lambat, dan atasanmu heran. Cara menjelaskan kebutuhannya dalam sepuluh menit tanpa ceramah teknis.',
    tags: ['Komunikasi', 'Pengujian'],
    lead: 'Daftar pembelian itu hanya tiga baris. Atasanmu berhenti di baris kedua, membaca ulang nama HP-nya, lalu bertanya kenapa kantor harus membayar untuk sesuatu yang lambat.',
    sections: [
      { id: 'meja', title: 'Pertanyaan yang masuk akal', body:
        p('Bayangkan timmu membuat pendaftaran antrean untuk sebuah klinik. Pasien mendaftar dari rumah atau dari bangku tunggu. Kamu mengusulkan tiga HP bekas untuk pengujian.') +
        chat('Obrolan yang bisa berakhir di sini', 'Dari kursi atasanmu, keberatannya wajar. Emulator sudah ada dan gratis.',
          { who: 'Atasan', text: 'Kenapa yang ini? Ini kan lambat sekali.' },
          { who: 'Kamu', text: 'Justru itu alasannya, Pak.', me: true },
          { who: 'Atasan', text: 'Kita kan punya emulator.' },
          { who: 'Kamu', text: 'Iya, tapi beda, Pak. Emulator itu prosesornya…', me: true }) +
        p('Di titik tiga itulah kamu mulai kehilangan pendengar. Penjelasannya benar, tetapi menjawab pertanyaan yang tidak diajukan. Atasanmu ingin tahu apa ruginya klinik kalau HP ini tidak dibeli.') +
        p('Situasinya juga tidak seimbang. Kamu sudah memikirkan usulan ini berminggu-minggu, sedangkan ia baru membacanya selama setengah menit. Wajar kalau pertanyaan pertamanya terdengar seperti penolakan. Sering kali ia baru meminta kamu mundur beberapa langkah dan bercerita dari awal.') },
      { id: 'terjadi', title: 'Apa yang sebenarnya dipertimbangkan', body:
        p('Permintaan barang murah pun meminjam kepercayaan. Kalau disetujui, atasanmu harus bisa menjelaskan pengeluaran itu kepada orang lain. “Tim ingin HP lambat” adalah kalimat yang sulit dibela.',
          'Ada juga dugaan yang tidak diucapkan. Mungkin ia mengira ini mainan, atau mengira perangkat itu akan berdebu setelah sebulan. Dugaan kedua sering benar, dan sebaiknya kamu jawab sebelum ditanyakan.') +
        iceberg('Di balik satu alis yang terangkat', 'Menjawab bagian atas saja membuat bagian bawahnya tetap menunggu.', '“Kita punya emulator”',
          'Apa akibatnya bagi pasien?', 'Berapa kali akan dipakai?', 'Siapa yang merawatnya?', 'Setelah ini minta apa lagi?') },
      { id: 'tanda', title: 'Tanda kamu sedang menuju penolakan', body:
        ul('Alasan di pengajuanmu hanya berbunyi “untuk testing”.',
          'Kamu menyebut merek dan memori, tetapi tidak menyebut satu pun pasien.',
          'Jumlahnya langsung banyak, padahal belum ada satu temuan dari satu HP.',
          'Kamu belum bisa menjawab apa yang akan dilakukan kalau pembeliannya ditolak.') +
        p('Kalau dua atau lebih terasa kena, tunda pengajuannya sehari. Pinjam satu HP yang setara dan bawa hasilnya.') +
        p('HP pinjaman itu juga menguji keyakinanmu sendiri. Siapa tahu pendaftaran kliniknya memang baik-baik saja di sana.') },
      { id: 'sepuluh', title: 'Sepuluh menit yang lebih meyakinkan', body:
        story('Biarkan tugasnya yang bicara', 'Pembagian waktunya contoh. Kamu lebih banyak diam di bagian tengah.',
          { at: 'Menit 0–1', title: 'Sebut orangnya', text: '“Banyak pasien mendaftar dari HP yang kelasnya seperti ini.”' },
          { at: 'Menit 1–5', title: 'Serahkan HP-nya', text: '“Boleh Bapak coba daftar untuk poli gigi?” Lalu tunggu tanpa membantu.', tag: 'jangan dibantu' },
          { at: 'Menit 5–6', title: 'Tanya rasanya', text: '“Di bagian mana Bapak ingin berhenti?”' },
          { at: 'Menit 6–8', title: 'Bandingkan', text: 'Buka tugas yang sama di emulator. Tunjukkan bahwa di sana semuanya tampak lancar.' },
          { at: 'Menit 8–10', title: 'Minta yang kecil', text: 'Satu HP dulu, dengan tanggal untuk menilai gunanya.', mood: 'up' }) +
        p('Jangan memilih tugas yang sengaja dibuat gagal. Pakai pendaftaran biasa dengan versi yang sedang dipakai pasien. Kalau ternyata lancar, kamu mendapat kabar baik, dan alasan pembeliannya memang perlu dipikirkan lagi.') +
        p('Kalau atasanmu tersangkut, tahan keinginan untuk menjelaskan. Biarkan ia mencari sendiri tombol yang tertutup atau menunggu daftar poli yang tidak kunjung muncul. Beberapa detik yang canggung itu menyampaikan pengalaman pasien lebih baik daripada kalimat apa pun yang kamu siapkan.') },
      { id: 'pesan', title: 'Tulis pengajuannya seperti ini', body:
        p('Percakapan mudah menguap, sedangkan pengajuan dibaca ulang oleh bagian lain. Beberapa kalimat sudah cukup, asalkan memuat orang, bukti, permintaan, dan cara menilainya.') +
        quote('“Pasien yang mendaftar dari HP kelas bawah perlu [waktu] untuk menyelesaikan pendaftaran, dan di emulator masalah ini tidak terlihat. Kami minta satu HP bekas setara [tipe], perkiraan harga [angka]. Dipakai sebelum setiap rilis, dirawat oleh [nama]. Tanggal [tanggal] kami laporkan temuan yang didapat. Kalau tidak ada yang berguna, HP-nya dipakai sebagai cadangan loket.”') +
        p('Kalimat terakhir melegakan karena menunjukkan bahwa kamu juga sudah memikirkan kemungkinan salah.') },
      { id: 'ditolak', title: 'Kalau jawabannya tetap tidak', body:
        p('Mungkin anggarannya memang tidak ada. Itu jawaban yang sah, dan pengujianmu tidak harus berhenti. Tanyakan apakah petugas loket punya HP cadangan yang bisa dipinjam seminggu sekali. Rekan di kantor sering menyimpan HP lama di rumah. Ada juga layanan yang menyewakan perangkat sungguhan dari jarak jauh, yang membantu untuk kecepatan walaupun tidak untuk sentuhan dan silau.',
          'Catat temuan dari HP pinjaman itu selama beberapa rilis. Pengajuan berikutnya akan datang bersama daftar masalah yang sudah dicegah, dan alis itu mungkin tidak perlu terangkat lagi.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w16-33-tiga-perangkat-yang-tepat',
    title: 'Tiga Perangkat yang Tepat Mengalahkan Satu Laci Penuh',
    excerpt: 'Kenapa sedikit contoh yang dipilih dengan alasan bisa lebih berguna daripada banyak contoh yang terkumpul kebetulan, dan kapan angka tiga tidak lagi cukup.',
    tags: ['Pengujian', 'Cara berpikir'],
    lead: 'Ada ribuan jenis HP yang beredar, dan kamu tidak akan pernah mencoba semuanya. Karena itu pertanyaannya bergeser: perangkat mana yang paling banyak bercerita?',
    sections: [
      { id: 'penjahit', title: 'Belajar dari penjahit seragam', body:
        p('Seorang penjahit menerima pesanan seragam untuk ratusan karyawan. Ia tidak mengukur sampel dari sepuluh orang yang kebetulan lewat, karena bisa jadi sepuluh-sepuluhnya bertubuh sedang. Ia mencari ukuran yang paling banyak, lalu ukuran paling kecil dan paling besar. Kalau pola jahitannya nyaman di ketiganya, ukuran di antaranya kemungkinan besar ikut aman.',
          'Memilih perangkat uji memakai penalaran yang sama. Kamu mencari satu titik tengah dan titik-titik ujung, tempat desainmu paling mungkin robek.') },
      { id: 'peran', title: 'Tiap perangkat memegang satu pertanyaan', body:
        p('Ambil contoh aplikasi kasir untuk warung. Tiga perangkat berikut tidak saling menggantikan, sebab masing-masing menjawab hal yang berbeda.') +
        table(['Perangkat', 'Pertanyaannya', 'Contoh temuan di warung'],
          ['Paling umum', 'Bagaimana rasanya bagi kebanyakan orang?', 'Pencarian barang butuh terlalu banyak ketukan'],
          ['Paling lemah', 'Di mana batas bawahnya?', 'Daftar barang tersendat setelah beberapa ratus baris'],
          ['Layar terkecil', 'Apa yang tidak muat?', 'Total belanja terdorong ke bawah papan ketik']) +
        p('Perhatikan kata “masih dipakai” yang tersirat di baris kedua. HP terlemah di pasaran tidak relevan kalau tidak ada pemilik warung yang memakainya. Batas bawah ditentukan oleh penggunamu, dan bisa bergeser.') },
      { id: 'kenapa', title: 'Kenapa sedikit bisa cukup', body:
        p('Masalah di HP cenderung berkelompok. Aplikasi yang memakai terlalu banyak memori akan bermasalah di hampir semua HP bermemori kecil, apa pun mereknya. Tombol yang terpotong di layar sempit akan terpotong di semua layar yang sama sempitnya. Satu wakil dari tiap kelompok sudah memunculkan sebagian besar masalah kelompoknya.',
          'Perangkat kesepuluh dari kelompok yang sama hampir selalu mengulang cerita. Sementara itu, setiap tambahan perangkat meminta waktu untuk diisi daya, diperbarui, dan dicoba.') +
        dots('Tambahan pengetahuan dari tiap perangkat', 'Gambaran pola menurun dalam titik, tanpa pengukuran.',
          ['Pertama: paling umum', 5, 'Kamu melihat pengalaman sehari-hari.'],
          ['Kedua: paling lemah', 4, 'Batas kecepatan dan memori terlihat.'],
          ['Ketiga: layar kecil', 3, 'Tata letak yang rapuh terbuka.'],
          ['Keempat: mirip pertama', 1, 'Sebagian besar mengulang.']) +
        p('Dengan tiga perangkat, putaran uji masih muat di sela pekerjaan. Dengan dua belas, orang akan menundanya sampai menjelang rilis, lalu melewatkannya karena waktunya habis. Daftar yang pendek dan sering dijalankan menemukan lebih banyak masalah daripada daftar panjang yang hanya dikagumi.') },
      { id: 'laci', title: 'Kenapa laci penuh menipu', body:
        p('Dua belas HP di laci memberi rasa aman yang besar. Coba periksa isinya. Sering kali semuanya berasal dari kelas yang sama, dibeli pada masa yang sama, oleh orang dengan selera yang sama. Jumlahnya dua belas, ragamnya satu.',
          'Laci penuh juga membuat orang memilih yang nyaman. Tangan akan mengambil HP yang paling cepat menyala, dan itu hampir pasti yang paling jauh dari HP pemilik warung.') +
        vs('Cara memilih', 'Karena ada', 'Karena alasan',
          ['HP lama direktur', 'HP yang disebut empat dari sepuluh pemilik warung'],
          ['Sisa proyek tahun lalu', 'HP terlemah yang masih membuka aplikasi'],
          ['Yang warnanya bagus', 'Layar tersempit di antara pengguna']) +
        p('Lakukan percobaan kecil: tutup matamu, ambil satu HP dari laci, lalu coba jelaskan siapa yang diwakilinya. Kalau kamu harus mengarang alasannya, perangkat itu ada karena kebetulan.') },
      { id: 'patah', title: 'Saat tiga tidak cukup', body:
        p('Angka tiga adalah titik awal. Ada keadaan yang membutuhkan sumbu tambahan:') +
        ul(`${b('Dua sistem operasi.')} Kalau penggunamu memakai Android dan iPhone, keduanya perlu wakil. Perilaku izin dan pekerjaan latar belakangnya berbeda.`,
          `${b('Perangkat keras khusus.')} Printer struk, pemindai, atau pembaca kartu punya sifat masing-masing. HP yang tepat tidak mewakili printernya.`,
          `${b('Akibat yang berat.')} Untuk alat kesehatan atau pembayaran, tiga perangkat hanya menjadi pemeriksaan awal.`,
          `${b('Pemakai yang sangat beragam.')} Aplikasi publik dengan jutaan pengguna memerlukan data pemakaian dan layanan uji di banyak perangkat.`) +
        p('Yang tetap bertahan di semua keadaan itu adalah prinsip di belakangnya: setiap perangkat harus membawa pertanyaan yang belum dijawab perangkat lain.') },
      { id: 'uji', title: 'Uji raknya, bukan cuma aplikasinya', body:
        p('Setelah beberapa bulan, bacalah lagi keluhan yang lolos ke pengguna. Untuk setiap keluhan, tanyakan apakah salah satu dari tiga HP itu bisa memunculkannya. Kalau bisa, perangkatnya sudah benar dan kamu perlu lebih rajin memakainya. Kalau tidak bisa, kamu baru menemukan ciri untuk perangkat keempat.',
          'Dengan cara itu, rakmu bertambah karena bukti. Satu keluhan nyata adalah alasan yang jauh lebih kuat daripada rasa khawatir bahwa tiga terdengar sedikit.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w16-34-harus-kuat-di-segala-keadaan',
    title: 'Mitos: Semua Aplikasi Harus Kuat di Segala Keadaan',
    excerpt: 'Setelah melihat HP murah dan sinyal lemah, mudah tergoda membuat semuanya tahan banting. Kapan ketahanan itu layak dibayar, dan kapan ia hanya menambah beban.',
    tags: ['Prioritas', 'Arsitektur'],
    lead: 'Orang yang baru pulang dari lapangan sering membawa semangat berlebih. Besoknya, formulir cuti untuk dua puluh staf kantor diusulkan agar bisa berjalan tanpa internet.',
    sections: [
      { id: 'mulia', title: 'Mitos yang terdengar mulia', body:
        p('“Aplikasi yang baik harus jalan di mana saja, di HP apa pun, tanpa sinyal sekalipun.” Sulit membantah kalimat seperti itu tanpa terlihat tidak peduli. Ia mengambil pelajaran yang benar, bahwa keadaan pengguna sering lebih berat daripada keadaanmu, lalu merentangkannya ke semua aplikasi.',
          'Keyakinan ini juga menyenangkan secara teknis. Membuat sinkronisasi data adalah tantangan yang menarik, jauh lebih menarik daripada merapikan label di formulir. Kadang semangat itulah yang sebenarnya berbicara.') +
        p('Lagi pula, tidak ada yang mau menjadi orang yang berkata, “Biarkan saja kalau gagal.” Padahal untuk sebagian aplikasi, kalimat itu keputusan yang matang, asalkan akibatnya sudah dihitung dan pesannya jelas.') },
      { id: 'cuti', title: 'Formulir cuti yang siap menghadapi badai', body:
        p('Kembali ke formulir cuti. Stafnya membuka aplikasi dari laptop kantor, sekitar sekali sebulan, dengan jaringan kabel. Kalau internet kantor mati, mereka mengajukan cuti sejam kemudian. Tidak ada yang rugi.',
          'Sekarang tambahkan kemampuan berjalan tanpa sinyal. Sisa jatah cuti harus disalin ke setiap laptop. Pengajuan bisa bertabrakan dengan perubahan dari bagian personalia. Muncul status baru, layar baru, dan pertanyaan baru.') +
        receipt('Struk ketahanan yang tidak diminta', 'Contoh. Harga sebenarnya tersebar selama bertahun-tahun perawatan.', 'Lebih mahal dari formulirnya',
          ['Salinan jatah cuti', 'bisa basi'],
          ['Aturan tabrakan', 'perlu rapat'],
          ['Status “menunggu”', 'perlu dijelaskan'],
          ['Uji setiap perubahan', 'dua kali lipat'],
          ['Orang yang terbantu', 'hampir tidak ada']) +
        p('Yang jarang dihitung adalah pekerjaan yang tidak jadi dilakukan. Selama kamu membangun sinkronisasi, staf masih kebingungan karena formulir tidak menunjukkan siapa yang harus menyetujui.') },
      { id: 'peta', title: 'Dua hal yang menentukan', body:
        p('Kebutuhan ketahanan bisa dibaca dari dua sumbu: seberapa berat keadaan pemakaiannya, dan seberapa besar akibatnya saat gagal.') +
        quad('Seberapa tahan aplikasimu perlu dibuat?', 'Contoh penempatan. Akibatnya dinilai dari sisi orang yang memakai.',
          ['Keadaan nyaman', 'Keadaan berat'], ['Akibat besar', 'Akibat kecil'],
          [['Siapkan cadangan', 'Pembayaran di loket kantor'], ['Bangun tahan banting', 'Catatan pasien ambulans'], ['Sederhana saja', 'Formulir cuti'], ['Ringankan', 'Berita desa di sinyal lemah']], 1) +
        p('Hanya satu kotak yang meminta seluruh perlengkapan. Kotak di bawahnya cukup dengan halaman yang ringan. Kotak kiri atas membutuhkan rencana cadangan, dan bentuknya boleh berupa buku kuitansi di laci.') +
        p('Letak sebuah aplikasi juga bisa berbeda untuk tiap bagiannya. Di aplikasi klinik, jadwal dokter cukup ringan, sementara catatan obat perlu perlindungan lebih. Menilai per bagian membuatmu tidak perlu memperkuat seluruh bangunan hanya karena satu ruangan.') },
      { id: 'ganti', title: 'Pegangan yang lebih berguna', body:
        p('Gantilah “harus kuat di segala keadaan” dengan ' + b('“harus layak di keadaan yang memang ada di sana.”') + ' Kalimat kedua memaksamu mencari tahu dulu. Setelah itu, naiklah satu anak tangga setiap kali ada alasan.') +
        ol(`${b('Gagal dengan jujur.')} Pesannya jelas dan isian tidak hilang. Hampir semua aplikasi patut sampai di sini.`,
          `${b('Ringan.')} Yang penting tampil lebih dulu, dan ukurannya wajar. Cocok untuk siapa saja yang membuka dari HP.`,
          `${b('Bisa dibaca tanpa sinyal.')} Data terakhir disimpan beserta tanggalnya.`,
          `${b('Bisa menulis tanpa sinyal.')} Butuh antrean, nomor unik, dan aturan tabrakan. Naik ke sini hanya bila pekerjaannya memang terjadi tanpa sinyal.`) +
        p('Jarak antara anak tangga ketiga dan keempat jauh lebih lebar daripada yang lain. Banyak tim melompat ke sana karena terdengar lengkap, padahal penggunanya hanya perlu membaca.') +
        p('Sebelum naik satu anak tangga, sebutkan kejadian yang mendorongnya. “Penyuluh kehilangan catatan dua kali bulan lalu” adalah alasan. “Siapa tahu nanti perlu” masih berupa kekhawatiran, dan bisa ditulis dulu di daftar tunda.') },
      { id: 'benar', title: 'Kapan mitos ini benar', body:
        p('Untuk sebagian aplikasi, tuntutan ini memang harus dipenuhi sedekat mungkin. Aplikasi ambulans, peringatan bencana, dan alat bantu di daerah terpencil dipakai justru ketika keadaan sedang buruk. Kegagalan di saat itu tidak bisa ditunda sejam.',
          'Mitos ini juga benar dalam bentuk kecilnya. Setiap aplikasi, termasuk formulir cuti, patut memberi pesan yang jelas saat gagal dan tidak menghapus tulisan orang. Bentuk kecil itu murah, jadi tidak perlu diperdebatkan.') },
      { id: 'jaga', title: 'Jangan memakai alasan ini untuk malas', body:
        p('Kalimat “pengguna kita semuanya di kantor” bisa menjadi mitos baru. Periksa sesekali. Mungkin manajer menyetujui cuti dari HP saat menunggu pesawat. Mungkin kantor cabang memakai jaringan seluler. Kalau keadaannya berubah, anak tangganya boleh ikut naik.',
          'Tulis satu baris di dokumen proyekmu: “Aplikasi ini dipakai di ____, dengan ____, dan kalau gagal akibatnya ____.” Baris itu memberi jawaban ketika seseorang mengusulkan ketahanan tambahan. Ia juga memberi peringatan ketika kenyataan sudah bergeser dari yang tertulis.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w16-35-dua-pertanyaan-lima-pengguna',
    title: 'Dua Pertanyaan untuk Lima Pengguna',
    excerpt: 'Pakai HP apa, dan sedang di mana? Cara mengirim dua pertanyaan pendek, membaca jawabannya, lalu mengubahnya menjadi keadaan uji pertama untuk aplikasimu.',
    tags: ['Riset pengguna', 'Praktik'],
    lead: 'Riset pengguna sering tertunda karena terdengar seperti proyek besar. Yang ini muat dalam satu pesan, dan jawabannya bisa mulai kamu pakai besok.',
    sections: [
      { id: 'lima', title: 'Pilih lima orang yang berbeda', body:
        p('Contoh yang dipakai di sini adalah aplikasi pendakian: pendaki melapor saat naik, melihat peta pos, dan melapor lagi saat turun. Penggunanya petugas basecamp, pemandu, dan pendaki.',
          'Lima orang sudah cukup untuk memulai, asalkan mereka tidak berasal dari satu lingkaran. Kalau kelimanya temanmu, kamu akan mendapat lima jawaban yang mirip. Coba sebarkan begini:') +
        ul('Satu orang yang memakai aplikasi hampir setiap hari.',
          'Satu orang yang pernah mengeluh.',
          'Satu orang yang baru mulai memakai.',
          'Satu orang yang bekerja di tempat paling sulit.',
          'Satu orang yang sudah jarang memakai, kalau masih bisa dihubungi.') +
        p('Orang kelima paling sulit dicari dan sering paling berharga. Ia tahu alasan orang berhenti.') },
      { id: 'pesan', title: 'Kirim pesan yang mudah dibalas', body:
        p('Pesannya harus bisa dijawab sambil berdiri. Sebutkan siapa kamu, tanyakan dua hal, dan katakan jawabannya untuk apa.') +
        anatomy('Pesan dua pertanyaan', 'Pendek, jelas gunanya, dan tidak membebani orang yang tidak tahu nama HP-nya.',
          ['Halo Pak [nama], saya [nama] dari tim aplikasi pendakian.', 'Orang tahu siapa yang bertanya dan soal apa.'],
          ['HP apa yang Bapak pakai untuk membuka aplikasi kami? Kalau tidak ingat, foto halaman “Tentang ponsel” juga boleh.', 'Pertanyaan pertama, dengan jalan mudah bagi yang ragu.'],
          ['Biasanya sedang di mana saat membukanya?', 'Pertanyaan kedua, meminta tempat yang nyata.'],
          ['Jawabannya kami pakai untuk memilih HP uji.', 'Alasan yang jujur, supaya orang mau membalas.']) +
        p('Halaman “Tentang ponsel” kadang memuat nomor seri dan nomor telepon. Minta mereka menutup bagian itu, dan hapus fotonya setelah tipe HP-nya kamu catat.') +
        p('Kirim satu per satu, jangan lewat grup. Di grup, jawaban pertama akan memengaruhi jawaban berikutnya, dan orang yang HP-nya paling tua mungkin memilih diam karena sungkan.') },
      { id: 'tabel', title: 'Masukkan ke satu tabel', body:
        p('Salin jawaban apa adanya. Jangan dulu merapikan “di dekat pos dua, sambil megang tongkat” menjadi “luar ruangan”. Rincian semacam itulah yang akan kamu uji.') +
        table(['Siapa', 'HP', 'Di mana'],
          ['Petugas basecamp', 'Kelas menengah, dua tahun', 'Meja pendaftaran, Wi-Fi'],
          ['Pemandu', 'Kelas bawah, lima tahun', 'Pos dua, sambil memegang tongkat'],
          ['Pendaki baru', 'Baru, layar besar', 'Di bus menuju basecamp'],
          ['Pendaki lama', 'Kelas menengah', 'Puncak, pakai sarung tangan'],
          ['Sudah berhenti', 'Kelas bawah, layar kecil', 'Di rumah, lalu beralih ke buku tamu']) +
        p('Isi tabel ini contoh. Kolom yang kamu butuhkan memang hanya tiga.') },
      { id: 'lingkari', title: 'Lingkari dua hal, lalu gabungkan', body:
        p('Lingkari HP yang paling lemah: milik pemandu. Lingkari tempat yang paling sulit: puncak, dengan sarung tangan. Gabungkan keduanya, walaupun berasal dari dua orang yang berbeda.') +
        fig('Dari jawaban ke keadaan uji', 'Kotak yang disorot adalah keadaan uji pertamamu.',
          row(node('HP terlemah', 'kelas bawah, lima tahun'), arr('+'), node('Tempat tersulit', 'puncak, sarung tangan'), arr(), node('Uji pertama', 'lapor turun di HP lemah, tanpa sinyal, jari tebal', true))) +
        p('Gabungan ini sengaja sedikit lebih berat daripada pengalaman masing-masing orang. Kalau aplikasimu lolos di sana, orang lain kemungkinan besar terbantu juga. Kalau gagal, pisahkan lagi: apakah yang menjatuhkannya HP-nya, atau tempatnya?') },
      { id: 'uji', title: 'Coba satu tugas di keadaan itu', body:
        p('Pinjam HP yang setara, nyalakan mode pesawat, pakai sarung tangan, lalu coba melapor turun gunung. Beri dirimu waktu satu jam. Kamu mungkin menemukan bahwa layarnya tidak merespons sarung tangan sama sekali. Itu batas perangkat, dan tombol yang lebih besar tidak akan menolong. Yang bisa kamu ubah adalah kapan laporan itu diminta: di pos bawah, saat tangan sudah bebas.') +
        checks('Selesai dalam satu putaran',
          'Lima pesan terkirim ke lima orang yang keadaannya berbeda.',
          'Jawaban disalin dengan kata-kata mereka sendiri.',
          'HP terlemah dan tempat tersulit sudah dilingkari.',
          'Satu tugas dicoba pada gabungan keduanya.',
          'Kelima orang mendapat kabar tentang apa yang kamu temukan.') },
      { id: 'batas', title: 'Yang tidak bisa dijawab lima orang', body:
        p('Lima jawaban membuka mata, tetapi tidak bisa dipakai untuk menghitung persentase. Jangan menulis “enam puluh persen pengguna memakai HP lama” dari tiga orang. Untuk keputusan yang mahal, misalnya menghentikan dukungan bagi versi sistem tertentu, lengkapi dengan data pemakaian dan tanya lebih banyak orang.',
          'Kalau hanya dua orang yang membalas, mulai saja dari dua. Keduanya sudah menunjukkan dua tempat yang tidak ada di mejamu. Kirim ulang pertanyaan yang sama beberapa bulan lagi, dan bandingkan apa yang bergeser.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w16-36-buka-laci-hp-ujimu',
    title: 'Buka Laci HP Ujimu, Lalu Tanyakan Ini',
    excerpt: 'Isi laci perangkat uji menyimpan sejarah keputusan timmu. Panduan memeriksanya satu per satu, sampai kamu tahu mana yang dipertahankan dan kenapa.',
    tags: ['Refleksi', 'Pengujian'],
    lead: 'Tarik lacinya sekarang, atau kalau tidak punya, buka daftar emulator di laptopmu. Keluarkan semuanya ke atas meja. Kamu akan membaca keputusan lama yang tidak pernah ditulis.',
    sections: [
      { id: 'jejer', title: 'Jejerkan dan beri nama asal', body:
        p('Pertanyaan pertama untuk setiap perangkat: ' + b('kenapa kamu ada di sini?') + ' Tulis jawabannya di kertas kecil dan tempelkan. Jangan memperindah.') +
        table(['Jawaban di kertas', 'Yang diungkapkannya'],
          ['“Dibeli karena banyak pengguna memakainya”', 'Pilihan yang beralasan. Periksa apakah masih berlaku.'],
          ['“Dulu ada bug di merek ini”', 'Bekas luka. Masih perlu kalau bug-nya bisa kembali.'],
          ['“Sisa proyek lama”', 'Kebetulan. Mungkin tetap berguna, asal diberi tugas.'],
          ['“Tidak tahu”', 'Belum pernah ada yang memilihnya.']) +
        p('Kalau hampir semuanya berakhir di dua baris terbawah, kamu punya koleksi dan belum punya daftar. Itu biasa terjadi, sebab perangkat datang satu per satu tanpa pernah dibicarakan bersama.') +
        p('Lakukan ini bersama satu rekan kalau bisa. Ia mungkin ingat kejadian yang sudah kamu lupakan, dan perbedaan ingatan kalian sering lebih menarik daripada perangkatnya.') },
      { id: 'debu', title: 'Baca debunya', body:
        p('Pertanyaan kedua: ' + b('kapan terakhir kali perangkat ini menyala untuk menguji sesuatu?') + ' Nyalakan dan lihat versi aplikasi yang terpasang. Versi itu adalah tanggal terakhir ia dipakai.') +
        ul(`${b('Versi terbaru.')} Perangkat ini bekerja. Tanyakan siapa yang rajin merawatnya, dan ucapkan terima kasih.`,
          `${b('Tertinggal beberapa bulan.')} Ada hambatan kecil yang menang: kabel, kata sandi, atau cara memasang yang berbelit. Cari yang mana.`,
          `${b('Aplikasinya tidak ada.')} Perangkat ini hanya pernah menjadi niat baik.`,
          `${b('Tidak mau menyala.')} Keluarkan dengan aman. Baterai yang menggembung jangan diisi daya, dan serahkan ke tempat pengumpulan limbah elektronik.`) +
        p('Perhatikan juga perangkat mana yang paling bersih. Kalau hanya satu HP yang rutin dipakai dan itu yang paling cepat, laci berisi enam perangkat sebenarnya bekerja seperti laci berisi satu.') },
      { id: 'satu', title: 'Kalau hanya boleh menyimpan satu', body:
        p('Pertanyaan ketiga memaksa pilihan: ' + b('kalau laci ini hanya muat satu HP, mana yang kamu pertahankan?') + ' Lihat alasan pertama yang muncul di kepalamu.',
          'Sebagai contoh, bayangkan aplikasi untuk pemohon surat di kelurahan. Pilihan yang berbeda memperlihatkan kekhawatiran yang berbeda.') +
        dots('Arti di balik pilihan', 'Titik menunjukkan seberapa banyak masalah baru yang biasanya terlihat dari HP itu. Gambaran kasar, tanpa pengukuran.',
          ['Yang paling lemah', 5, 'Kamu takut ada warga yang tidak bisa masuk.'],
          ['Yang paling umum', 4, 'Kamu ingin pengalaman mayoritas terjaga.'],
          ['Yang paling kecil', 3, 'Kamu pernah terluka oleh tombol terpotong.'],
          ['Yang paling cepat', 1, 'Kamu ingin pekerjaan uji lekas selesai.']) +
        p('Tidak ada satu jawaban yang tepat untuk semua orang. Kalau aplikasimu sudah ringan, HP yang umum mungkin lebih berguna. Hanya pilihan keempat yang patut dicurigai, karena alasannya menyangkut kenyamananmu.') },
      { id: 'kosong', title: 'Siapa yang tidak ada di meja?', body:
        p('Pertanyaan keempat: ' + b('pengguna mana yang tidak punya wakil di sini?') + ' Bayangkan beberapa warga yang datang ke kelurahan minggu lalu, lalu cocokkan dengan deretan HP di depanmu.') +
        ul('Warga lanjut usia yang memperbesar huruf sampai ukuran terbesar. Adakah HP yang disetel begitu?',
          'Warga yang memakai pembaca layar. Pernahkah alurnya didengarkan dari awal sampai akhir?',
          'Warga yang meminjam HP tetangga. Apa yang tertinggal setelah ia selesai?',
          'Warga dengan penyimpanan penuh. Masih bisakah ia mengunggah foto dokumen?') +
        p('Kabar baiknya, tiga dari empat keadaan itu cukup diuji dengan mengubah setelan pada HP yang sudah kamu miliki. Yang kurang sering kali adalah keadaannya, sementara perangkatnya sudah tersedia.') },
      { id: 'putus', title: 'Kembalikan dengan keputusan', body:
        p('Sebelum memasukkan kembali semuanya, bagi menjadi tiga kelompok. Setiap perangkat yang kembali ke laci harus membawa satu kalimat tugas.') +
        vs('Label lama dan label baru', 'Sebelum', 'Sesudah',
          ['“HP Android 1”', '“Terlemah. Coba unggah dokumen sebelum rilis.”'],
          ['“Punya siapa ya?”', '“Umum. Coba setiap perubahan tampilan.”'],
          ['“Jangan dipakai”', '“Huruf besar. Baca semua layar.”'],
          ['“Cadangan”', 'Disumbangkan setelah datanya dihapus']) +
        p('Kelompok ketiga, yaitu yang dikeluarkan, sama pentingnya. Laci yang lega membuat perangkat yang tepat lebih cepat ditemukan.') +
        p('Tulis tugasnya di tempat yang langsung terlihat ketika HP itu diambil, misalnya di bagian belakangnya. Dokumen yang tersimpan rapi di folder bersama tidak akan dibaca oleh orang yang sedang terburu-buru sebelum rilis.') },
      { id: 'langkah', title: 'Satu langkah sebelum menutup laci', body:
        p('Pilih satu HP dari meja itu dan isi dayanya sampai penuh. Pasang versi aplikasi yang sekarang dipakai orang. Letakkan di dekat papan ketikmu, dan biarkan di sana sampai perubahan berikutnya selesai kamu kerjakan.',
          'Kalau ternyata kamu tidak pernah menyentuhnya, jangan buru-buru menyalahkan diri. Cari hambatannya: terlalu jauh, terlalu lama memasang, atau kamu memang tidak percaya ia akan menunjukkan sesuatu. Setiap hambatan punya perbaikan yang berbeda, dan yang terakhir biasanya hilang setelah satu kali percobaan yang mengejutkan.') },
    ],
  },
];
