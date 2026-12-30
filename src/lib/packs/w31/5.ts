import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, anatomy, cycle, fig, node, arr, row, loop, range, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w31-25-memberi-tanggal-dan-pemilik',
    title: 'Memberi Tanggal dan Pemilik pada Setiap Jalan Pintas',
    excerpt: 'Catatan yang bisa ditagih punya nama, tanggal, dan akibat. Begini cara menerapkannya di satu tim, termasuk rasa menyebalkan di hari-hari pertamanya.',
    tags: ['Utang teknis', 'Kerja tim'],
    lead: 'Kamu akhirnya menelepon bagian operasional dan berkata apa adanya. Hasilnya tidak menyenangkan, tetapi untuk pertama kalinya semua orang melihat jadwal yang sama.',
    sections: [
      { id: 'telepon', title: 'Dimulai dari percakapan yang jujur', body:
        p('Contohnya sebuah layanan katering. Mereka ingin menerima pesanan dari dapur kedua, dan aplikasimu ternyata menganggap dapurnya satu. Kamu sudah mendata yang terkena, dan sekarang kamu punya sesuatu untuk disampaikan:') +
        quote('“Dapur kedua bisa mulai tepat waktu. Sebelum itu, stok bahan dan nomor pesanan harus kami bereskan, kira-kira sebelas hari kerja. Artinya, langganan makan siang mundur ke bulan berikutnya.”') +
        p('Lawan bicaramu tidak senang. Namun ia bisa mengatur ulang promosi, memberi tahu pelanggan, dan menggeser pegawai. Kabar buruk yang datang lebih awal masih menyisakan pilihan.',
          'Percakapan itu juga meninggalkan pertanyaan untuk timmu: bagaimana caranya supaya jalan pintas berikutnya tidak perlu ditemukan dengan cara yang sama?') },
      { id: 'bentuk', title: 'Tiga keterangan yang membuatnya bisa ditagih', body:
        p('Kalian membongkar catatan lama. Yang sudah tidak berlaku dihapus. Yang tersisa ditulis ulang dalam satu bentuk:') +
        anatomy('Satu catatan yang bisa ditagih', 'Contoh. Setiap potongan menjawab satu pertanyaan yang dulu harus diselidiki.',
          ['TODO(rekan-a, 2027-09-30):', 'Siapa yang ditanya, dan kapan ia wajib dilihat lagi.'],
          ['ongkir masih dihitung garis lurus,', 'Apa yang dilewati, cukup jelas bagi orang yang baru datang.'],
          ['ganti sebelum dapur ketiga', 'Kejadian yang membuatnya salah.']) +
        p('Nama memberi alamat. Tanggal memberi giliran. Akibat memberi alasan untuk peduli. Kalau salah satunya hilang, dua yang lain ikut melemah: nama tanpa tanggal hanya bisa ditanya kalau ada yang ingat, dan tanggal tanpa akibat mudah sekali digeser.') },
      { id: 'mesin', title: 'Mesin yang mengingatkan', body:
        p('Kesepakatan tertulis cepat pudar, jadi kalian menambahkan pemeriksaan kecil di proses build. Kalau ada tanggal yang lewat, muncul peringatan berisi nama pemiliknya. Kalau ada catatan baru tanpa tanggal, pemeriksaan itu menolaknya.',
          'Peran mesin di sini sempit. Ia tidak tahu apakah ongkirnya penting. Ia hanya memastikan bahwa pada 30 September seseorang mendapat pertanyaan, walaupun semua orang sedang sibuk. Menilai penting atau tidaknya tetap pekerjaan manusia.') },
      { id: 'sebal', title: 'Pekan pertama yang menyebalkan', body:
        story('Dari dongkol sampai terbiasa', 'Contoh perjalanan sebuah tim. Keluhan di awal hampir tidak terhindarkan.',
          { at: 'Hari 1', title: 'Aturan dipasang', text: 'Semua catatan baru wajib punya nama dan tanggal.' },
          { at: 'Hari 2', title: 'Dua orang mengeluh', text: 'Pekerjaan mereka tertahan oleh satu komentar.', mood: 'down' },
          { at: 'Hari 3', title: 'Tahun 2099 muncul', text: 'Lolos pemeriksaan, tetapi tidak menjanjikan apa pun.', tag: 'diakali', mood: 'down' },
          { at: 'Hari 5', title: 'Aturannya dibetulkan', text: 'Paling jauh tiga bulan. Boleh diperpanjang, alasannya ditulis.', tag: 'disepakati', mood: 'up' }) +
        p('Tanggal yang mustahil itu sebenarnya masukan. Orang menulisnya karena tidak tahu harus mengisi apa dan sedang terburu-buru. Batas terjauh dan izin memperpanjang menjawab dua kebutuhan sekaligus: tanggalnya tetap berarti, dan tidak ada yang merasa dihukum kalau belum sempat.') },
      { id: 'harga', title: 'Harga yang benar-benar dibayar', body:
        p('Setiap jalan pintas sekarang butuh beberapa menit untuk dipikirkan. Itu gesekan yang nyata, dan kamu perlu mengakuinya di depan tim. Sebagai gantinya, terjadi sesuatu yang menarik: beberapa orang memilih langsung mengerjakan cara yang benar, sebab menulis alasannya ternyata lebih repot.') +
        table(['Yang bertambah', 'Yang berkurang'],
          ['Beberapa menit untuk setiap catatan', 'Setengah hari menyelidiki catatan lama'],
          ['Peringatan yang harus ditanggapi', 'Kejutan menjelang pembukaan'],
          ['Obrolan soal perpanjangan', 'Rapat mencari siapa yang tahu']) },
      { id: 'mulai', title: 'Mulai dari yang baru', body:
        p('Kalau timmu punya seratus catatan lama, jangan memaksa semuanya mengikuti bentuk baru dalam sehari. Kamu akan mendapat seratus tanggal yang dikarang. Terapkan pada yang baru, lalu ubah yang lama ketika berkasnya kebetulan disentuh atau ketika ia menyangkut uang dan data orang.',
          'Aturan ini juga tidak cocok untuk semua tempat. Kamu yang bekerja sendirian pada proyek akhir pekan mungkin cukup dengan akibatnya saja. Pakai sebanyak yang membantu orang berikutnya, dan berhenti sebelum catatannya lebih panjang daripada kodenya.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w31-26-tenggat-tahun-2099',
    title: 'Saat Sebuah Tenggat Bertuliskan 31 Desember 2099',
    excerpt: 'Aturan baru diakali hanya dalam tiga hari. Sebelum menegur pemiliknya, cari tahu apa yang ingin dikatakan oleh tanggal yang mustahil itu.',
    tags: ['Budaya tim', 'Komunikasi'],
    lead: 'Namanya ada, tanggalnya ada, formatnya sempurna. Pemeriksaan otomatis berwarna hijau. Hanya saja, pada tanggal itu kemungkinan besar kalian semua sudah pensiun.',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Kamu bekerja di tim yang membuat aplikasi pemesanan kamar penginapan. Tiga hari lalu kalian sepakat bahwa setiap TODO harus punya nama dan tanggal. Pagi ini kamu meninjau kode seorang rekan dan menemukan:') +
        pre('// TODO(rekan, 2099-12-31): harga akhir pekan belum ikut kalender libur') +
        p('Kamu menoleh. Pemiliknya sedang mengetik dengan sangat serius, tanpa berani melihat ke arahmu. Kalian berdua tahu apa yang terjadi.',
          'Bentuk lain dari momen ini banyak: tes yang isinya kosong supaya selalu lulus, deskripsi perubahan yang hanya berisi satu titik, formulir dengan nomor telepon 08000000000.') },
      { id: 'arti', title: 'Yang sedang dikatakan tanggal itu', body:
        p('Kesan pertamanya seperti sindiran. Kadang memang begitu. Lebih sering, tanggal itu jawaban jujur dari orang yang sedang terdesak: “Aku tidak tahu kapan, dan aku harus menggabungkan ini sebelum siang.”',
          'Aturan kalian menanyakan sesuatu yang tidak bisa ia jawab, lalu menutup jalannya sampai ia menjawab. Dalam keadaan itu, orang akan mengisi apa pun yang diterima. Formulir yang menolak kosong selalu menghasilkan isian palsu dari orang yang belum tahu isinya.') +
        table(['Isiannya', 'Yang mungkin terjadi'],
          ['2099-12-31', 'Tidak tahu kapan, atau tidak percaya aturannya dipakai'],
          ['Besok, di setiap catatan', 'Berniat baik, tetapi akan terlewat semua'],
          ['Tanggal yang sama di dua puluh baris', 'Diisi serentak tanpa dipikirkan'],
          ['Nama orang yang sedang cuti', 'Belum ada yang mau memegang']) },
      { id: 'jangan', title: 'Reaksi yang membuatnya makin sulit', body:
        p('Mengumumkannya di grup sebagai lelucon terasa ringan, dan orang akan tertawa. Setelah itu, isian palsu berikutnya akan dibuat lebih halus. Orang memilih tanggal tiga bulan lagi tanpa niat apa pun, dan kamu kehilangan tanda yang tadinya mudah dilihat.',
          'Langsung memperketat pemeriksaan juga menggoda. Kamu bisa menolak semua tanggal di atas tahun depan dalam lima menit. Kalau sebabnya adalah orang tidak tahu harus mengisi apa, kamu hanya memindahkan kebingungannya ke tanggal yang lebih dekat.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        ol(b('Baca isi catatannya.') + ' Harga akhir pekan yang belum mengenal libur terdengar penting. Bahas itu, tanggalnya menyusul.',
          b('Hampiri orangnya.') + ' Berdua, tanpa penonton, dengan nada ingin tahu.',
          b('Tanyakan bagian sulitnya.') + ' “Yang bikin susah nentuin tanggalnya apa?”',
          b('Cari tanggal atau kejadian bersama-sama.') + ' Kapan ini benar-benar akan merugikan?',
          b('Catat celah aturannya.') + ' Kalau satu orang bingung, yang lain mungkin juga.') +
        chat('Dari tanggal palsu ke tanggal sungguhan', 'Aturannya ikut membaik karena ada yang mau bercerita.',
          { who: 'Kamu', text: 'Soal harga akhir pekan ini, yang bikin susah nentuin tanggalnya apa?', me: true },
          { who: 'Rekan', text: 'Belum tahu kapan sempat. Kalau kutulis bulan depan terus lewat, malah kelihatan jelek.' },
          { who: 'Kamu', text: 'Kapan mulai merugikan kalau dibiarkan?', me: true },
          { who: 'Rekan', text: 'Libur panjang Mei. Berarti sebelum pertengahan April.' }) +
        p('Jawaban kedua memuat hal penting. Ia takut tanggal yang lewat akan dinilai sebagai kegagalan. Selama rasa itu ada, tidak ada format yang akan menghasilkan tanggal jujur.') },
      { id: 'aturan', title: 'Bawa pulang ke aturan', body:
        p('Usulkan perubahan kecil di pertemuan berikutnya, tanpa menyebut siapa pemicunya. Misalnya: paling jauh tiga bulan, boleh diperpanjang dengan satu kalimat alasan, dan tanggal berarti “dilihat lagi”, belum tentu “selesai”.',
          'Kalimat terakhir sering paling melegakan. Banyak orang sanggup berjanji untuk melihat lagi. Tidak banyak yang sanggup berjanji selesai untuk sesuatu yang belum mereka pahami ukurannya.') },
      { id: 'sengaja', title: 'Kalau memang sengaja menolak', body:
        p('Ada kemungkinan rekanmu benar-benar tidak setuju dan 2099 adalah caranya mengatakan itu. Beri ia tempat untuk mengatakannya langsung: “Menurutmu aturan ini membuang waktu di bagian mana?” Keberatannya bisa jadi benar, misalnya aturan itu juga mengenai kode percobaan yang akan dibuang.',
          'Kalau setelah didengar dan diperbaiki pun ia tetap mengakalinya, itu urusan kesepakatan kerja yang perlu dibicarakan sebagai tim. Namun pada hari ketiga, kemungkinannya jauh lebih besar bahwa aturannya yang masih mentah. Anggap tahun 2099 sebagai laporan bug pertama untuk aturan kalian.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w31-27-repot-sedikit-di-depan',
    title: 'Repot Sedikit di Depan Membuat Kita Berpikir Dua Kali',
    excerpt: 'Gesekan kecil sebelum mengambil jalan pintas memberi waktu untuk bertanya apakah ini perlu ditunda. Asal takarannya pas dan letaknya tepat.',
    tags: ['Kebiasaan kerja', 'Desain proses'],
    lead: 'Di sebuah kantor, uang kas kecil dulu tinggal diambil dari kaleng. Sejak ada buku yang harus diisi nama dan keperluan, beberapa keperluan ternyata bisa menunggu.',
    sections: [
      { id: 'kaleng', title: 'Buku di samping kaleng', body:
        p('Buku itu tidak melarang siapa pun. Uangnya masih di sana, dan kalengnya tidak dikunci. Yang berubah hanya satu: sebelum mengambil, orang harus menulis untuk apa. Pada saat menulis itulah sebagian orang berhenti dan berpikir, “Sebenarnya bisa kubeli sekalian besok.”',
          'Menulis kata “TODO” butuh dua detik. Menulis nama, tanggal, dan akibatnya butuh beberapa menit. Selisih itu memberi ruang untuk satu pertanyaan yang biasanya terlewat: ' + b('benarkah ini perlu ditunda?')) },
      { id: 'kenapa', title: 'Kenapa beberapa menit bisa mengubah pilihan', body:
        p('Setiap jalan pintas adalah perbandingan dua harga. Cara benar terlihat mahal karena bayarnya sekarang. Jalan pintas terlihat gratis karena bayarnya nanti, oleh orang yang belum jelas siapa. Dengan perbandingan seperti itu, jalan pintas menang hampir setiap kali.') +
        range('Harga yang terasa saat memilih', 'Contoh angka untuk satu pilihan kecil, dalam menit yang harus dibayar hari ini.', 'menit', 60,
          { name: 'Jalan pintas, cukup tulis TODO', from: 1, to: 2 },
          { name: 'Jalan pintas, dengan alasan lengkap', from: 8, to: 15, note: 'mulai terasa' },
          { name: 'Cara yang benar', from: 25, to: 40, note: 'ternyata tidak sejauh itu' }) +
        p('Gesekan kecil menarik sebagian harga nanti ke hari ini. Cara benar tidak menjadi lebih murah. Hanya saja jaraknya kini terlihat apa adanya, dan kadang ternyata cukup dekat untuk ditempuh.',
          'Menuliskan akibatnya punya efek tambahan. Begitu kamu mengetik “murid pindahan akan tertagih dua kali”, sulit untuk tetap menganggapnya sepele.') },
      { id: 'takaran', title: 'Takaran yang pas', body:
        p('Gesekan bekerja seperti garam. Kurang, tidak terasa. Berlebihan, orang meninggalkan piringnya.') +
        table(['Takaran', 'Bentuknya', 'Yang biasanya terjadi'],
          ['Terlalu ringan', 'Kata TODO saja', 'Diambil tanpa berpikir'],
          ['Pas', 'Satu baris: nama, tanggal, akibat', 'Sebagian batal menunda, sisanya tercatat baik'],
          ['Terlalu berat', 'Formulir, persetujuan dua orang', 'Jalan pintasnya tetap diambil, diam-diam']) +
        p('Baris terakhir patut diwaspadai. Aturan yang berat tidak mengurangi jalan pintas. Ia mengurangi ' + b('pengakuan') + ' tentang jalan pintas, dan itu lebih buruk daripada keadaan semula.',
          'Ukuran praktisnya: kalau mengakuinya lebih melelahkan daripada menyembunyikannya, takaranmu sudah lewat.') },
      { id: 'letak', title: 'Letakkan di titik keputusan', body:
        p('Gesekan yang sama bisa berguna atau sia-sia tergantung waktunya. Buku kas menolong karena diisi sebelum uangnya keluar. Kalau diisi akhir bulan, ia hanya menjadi pekerjaan rumah.') +
        fig('Kapan pertanyaannya diajukan', 'Makin ke kanan, makin mahal mengubah pilihan.',
          row(node('Sebelum menulis', 'Pilihan masih terbuka', true), arr(), node('Saat ditinjau', 'Masih bisa, agak canggung'), arr(), node('Setelah rilis', 'Sudah ada yang bersandar'))) +
        p('Untuk kode, titik terbaik adalah saat kamu mengetik komentarnya, ketika konteksnya lengkap dan belum ada yang bersandar. Peninjauan oleh rekan menjadi jaring kedua. Laporan bulanan sudah terlambat untuk mengubah pilihan.') },
      { id: 'batas', title: 'Di mana gesekan justru salah tempat', body:
        p('Jangan memasangnya pada perbuatan yang ingin kamu perbanyak. Melapor bug, bertanya, dan mengaku salah harus semudah mungkin. Kalau melaporkan kejanggalan butuh mengisi delapan kolom, orang akan memilih diam.',
          'Jangan pula memasangnya pada keadaan darurat. Saat pembayaran macet, orang harus bisa memasang tambalan dulu. Alasan dan tanggalnya ditulis setelah keadaan tenang, paling lambat hari berikutnya.',
          'Gesekan juga tidak menggantikan waktu. Kalau tim selalu diberi tenggat yang mustahil, menulis alasan hanya akan menambah lima belas menit pada hari yang sudah kurang lima jam.') },
      { id: 'pakai', title: 'Mencoba pada satu kebiasaan', body:
        p('Pilih satu jalan pintas yang paling sering kamu ambil. Tambahkan satu kalimat wajib sebelum mengambilnya, misalnya “kalau ini dibiarkan, yang akan kesulitan adalah…”. Lakukan selama dua pekan dan hitung berapa kali kamu berubah pikiran setelah menulisnya.',
          'Kalau tidak pernah sekali pun, mungkin pilihanmu memang sudah baik, atau kalimatnya sudah kamu isi tanpa berpikir. Kalau beberapa kali, kamu tahu bahwa yang selama ini kurang hanyalah jeda. Kaleng itu tidak perlu dikunci. Ia hanya perlu ditemani sebuah buku.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w31-28-sudah-ada-tanggal-berarti-aman',
    title: 'Mitos: Sudah Ada Tanggalnya, Berarti Aman',
    excerpt: 'Tenggat di dalam komentar tidak berbunyi sendiri. Tanpa sesuatu yang terjadi saat tanggalnya lewat, ia sama sunyinya dengan catatan tanpa tanggal.',
    tags: ['Utang teknis', 'Kebiasaan kerja'],
    lead: 'Di dalam kulkas ada saus dengan tanggal kedaluwarsa yang tercetak jelas. Lewat empat bulan. Tanggalnya sudah melakukan tugasnya, tidak ada yang membacanya.',
    sections: [
      { id: 'terasa', title: 'Kenapa tanggal menenangkan', body:
        p('Menulis tanggal terasa seperti menyelesaikan setengah pekerjaan. Kamu memindahkan masalah dari “entah kapan” ke satu kotak di kalender, dan kotak itu masih jauh. Rekan yang meninjau pun mengangguk, karena catatannya kini terlihat dewasa.',
          'Perasaan itu ada dasarnya. Tanggal memang lebih baik daripada “nanti”. Kekeliruannya hanya di satu tempat: mengira tanggal itu akan ' + b('melakukan sesuatu') + '. Padahal komentar adalah teks. Ketika harinya tiba, ia tetap diam di baris 88, menunggu ada yang lewat.') },
      { id: 'sunyi', title: 'Hari ketika tenggatnya lewat', body:
        p('Ambil sistem beasiswa sebuah yayasan. Di dalamnya ada catatan: “sampai 30 Juni, kuota diisi manual”. Tanggal 1 Juli tidak ada bunyi apa pun. Pendaftaran tetap berjalan dengan kuota lama.') +
        cycle('Lingkaran tenggat yang tidak didengar', 'Setiap putaran membuat tanggal berikutnya makin tidak dipercaya.', 'Tanggal',
          ['Ditulis.', 'Semua orang merasa aman.'],
          ['Terlewat.', 'Tidak ada yang tahu, karena tidak ada yang memberi tahu.'],
          ['Ditemukan.', 'Seseorang melihatnya dua bulan kemudian dan tidak terjadi apa-apa.'],
          ['Diabaikan.', 'Kesimpulannya: tanggal di sini cuma hiasan.']) +
        p('Langkah keempat yang paling merugikan. Sekali orang belajar bahwa tenggat tidak berarti apa-apa, tanggal yang sungguhan pun akan dilewati dengan sikap yang sama.') },
      { id: 'biaya', title: 'Rasa aman yang lebih mahal daripada was-was', body:
        p('Catatan tanpa tanggal setidaknya membuat pembacanya sedikit gelisah. Catatan bertanggal yang tidak diawasi menghilangkan kegelisahan itu tanpa menghilangkan masalahnya. Kepada pengurus yayasan, kamu mungkin sudah berkata, “Tenang, ada tenggatnya.” Mereka lalu menyusun jadwal dengan anggapan kuota akan beres sebelum Juli.',
          'Kalau kemudian ada calon penerima yang ditolak karena kuota lama, percakapannya akan sulit. Kamu tahu, kamu mencatat, dan kamu tetap tidak bergerak.') },
      { id: 'ganti', title: 'Yang membuat tanggal bekerja', body:
        p('Sebuah tenggat baru berguna kalau empat pertanyaan ini terjawab. Tidak satu pun jawabannya ada di tanggal itu sendiri.') +
        table(['Pertanyaan', 'Contoh jawaban'],
          ['Apa yang terjadi saat lewat?', 'Peringatan muncul di build, atau pengingat di kalender bersama'],
          ['Siapa yang melihatnya?', 'Nama di catatan, dan satu orang cadangan'],
          ['Siapa yang boleh memperpanjang?', 'Pemiliknya sendiri, sekali. Berikutnya dibicarakan di tim'],
          ['Apa yang ditulis kalau diperpanjang?', 'Satu kalimat alasan dan tanggal baru']) +
        p('Cadangan di baris kedua sering dilupakan. Orang sakit, cuti, atau pindah. Peringatan yang hanya sampai ke satu orang akan berhenti di kotak masuk yang tidak dibuka.') },
      { id: 'panjang', title: 'Memperpanjang itu sah', body:
        p('Ada yang mengira aturan tenggat harus keras supaya dihormati. Kenyataannya, keadaan memang berubah. Kuota otomatis mungkin tertunda karena pengurus belum memutuskan aturannya, dan itu alasan yang baik.') +
        vs('Dua cara memperpanjang', 'Diam-diam', 'Terbuka',
          ['Tanggal diganti, tanpa keterangan', '“Diperpanjang ke 15 Agustus, menunggu keputusan pengurus”'],
          ['Tidak ada yang tahu sudah berapa kali', 'Jumlahnya terlihat di riwayat'],
          ['Pengurus mengira sudah beres', 'Pengurus tahu keputusannya ditunggu']) +
        p('Yang kedua sering mempercepat penyelesaian tanpa ada yang ditekan. Dengan menulis apa yang ditunggu, kamu menunjukkan siapa yang bisa membuka jalannya.',
          'Kalau satu catatan sudah tiga kali diperpanjang dengan alasan yang sama, berhenti memindahkan tanggalnya. Mungkin jalan pintas itu sebetulnya sudah menjadi cara kerja yang resmi, dan lebih jujur untuk menulisnya begitu.') },
      { id: 'benar', title: 'Kapan tanggal saja cukup', body:
        p('Kalau catatannya milikmu sendiri, umurnya hanya beberapa hari, dan berkasnya kamu buka setiap pagi, tanggal saja sudah cukup. Matamu yang menjadi alarmnya. Begitu pula kalau tenggatnya menempel pada acara yang tidak mungkin terlewat oleh siapa pun, misalnya hari pembukaan.',
          'Di luar itu, coba lakukan satu percobaan. Tulis catatan dengan tanggal kemarin, lalu lihat apakah ada yang memberi tahu siapa pun dalam sehari. Kalau tidak ada, kamu tahu persis apa yang kurang, dan itu bukan tanggal yang lebih tegas. Setelah itu, periksa juga rak saus di pintu kulkas.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w31-29-format-todo-yang-bisa-ditagih',
    title: 'Format TODO yang Bisa Ditagih, dan Skrip Penagihnya',
    excerpt: 'Satu bentuk penulisan untuk seluruh tim, batas tenggat yang masuk akal, dan skrip pendek yang menyebutkan catatan mana yang sudah lewat tanggalnya.',
    tags: ['Praktik', 'Otomasi'],
    lead: 'Kamu butuh kesepakatan satu baris dan sekitar sepuluh baris skrip. Bagian yang lebih lama adalah menahan diri untuk tidak memasangnya terlalu keras di hari pertama.',
    sections: [
      { id: 'format', title: 'Langkah 1: sepakati satu bentuk', body:
        pre('TODO(nama, 2027-09-30): apa yang kurang, rusak kalau apa') +
        p('Tanggal ditulis tahun-bulan-hari supaya bisa dibandingkan sebagai teks. Nama memakai sebutan yang sama dengan yang dipakai di repositori, agar mudah dicari. Lihat bedanya pada aplikasi donor darah:') +
        vs('Mengubah tiga catatan', 'Sebelum', 'Sesudah',
          ['TODO: jarak donor', 'TODO(rekan-a, 2027-08-31): jeda donor masih 60 hari untuk semua, salah kalau aturan PMI per jenis donor dipakai'],
          ['TODO: lebih cepat', 'TODO(rekan-b, 2027-09-15): daftar dimuat sekaligus, lambat kalau lebih dari 5.000 pendonor'],
          ['FIXME!!', 'Dihapus. Tidak ada yang tahu maksudnya']) +
        p('Bagian “rusak kalau apa” yang paling sulit ditulis. Kalau penulisnya tidak bisa mengisinya, ajak rekan berpikir sebentar. Sering kali di situlah kalian menemukan bahwa pekerjaannya sebaiknya tidak ditunda.') },
      { id: 'batas', title: 'Langkah 2: tentukan batas terjauh', body:
        p('Pilih angka yang masuk akal untuk irama kerja kalian. Tiga bulan adalah titik mulai yang baik: cukup panjang untuk tidak mengganggu, cukup dekat sehingga penulisnya masih ingat. Tulis juga bahwa tanggal berarti “dilihat lagi”, dan setelah dilihat boleh diperpanjang.') },
      { id: 'skrip', title: 'Langkah 3: buat skrip penagih', body:
        p('Simpan sebagai ' + c('scripts/tagih-todo.sh') + '. Ganti ' + c("'*.js'") + ' dengan jenis berkas yang kalian pakai.') +
        pre(`#!/usr/bin/env bash
pola='TODO\\([^,)]+, [0-9]{4}-[0-9]{2}-[0-9]{2}\\)'
hari=$(date +%F)
batas=$(date -d '+3 months' +%F)

git grep -noE "$pola" -- '*.js' |
  awk -F', ' -v h="$hari" -v b="$batas" '
    { t = substr($NF, 1, 10) }
    t < h { print "LEWAT:", $0 }
    t > b { print "TERLALU JAUH:", $0 }'

git grep -n 'TODO' -- '*.js' | grep -vE "$pola" |
  sed 's/^/TANPA TANGGAL: /'
exit 0`) +
        p('Bagian pertama mengambil semua catatan yang bentuknya benar, lalu membandingkan tanggalnya dengan hari ini dan dengan batas terjauh. Bagian kedua mencari yang tidak mengikuti bentuk. Keluarannya seperti ini:') +
        pre('LEWAT: src/jadwal.js:41:TODO(rekan-a, 2027-08-31)\nTERLALU JAUH: src/peta.js:9:TODO(rekan-b, 2099-12-31)\nTANPA TANGGAL: src/kartu.js:77:// TODO: rapikan') +
        p('Perintah ' + c("date -d '+3 months'") + ' berlaku di Linux, yang biasanya dipakai mesin build. Di macOS tulis ' + c('date -v+3m +%F') + '.') },
      { id: 'pasang', title: 'Langkah 4: pasang sebagai peringatan dulu', body:
        p('Jalankan skrip di build, dan biarkan ' + c('exit 0') + ' di baris terakhir supaya build tetap lulus. Selama dua atau tiga pekan, tim hanya membaca keluarannya. Kalian akan menemukan pengecualian yang tidak terpikir, misalnya teks “TODO” di halaman bantuan.') +
        fig('Mengeraskan sedikit demi sedikit', 'Naik satu tingkat hanya kalau tingkat sebelumnya sudah tidak mengejutkan siapa pun.',
          row(node('Peringatan', 'Semua dilaporkan, build lulus', true), arr(), node('Tolak yang baru', 'Catatan baru tanpa tanggal gagal'), arr(), node('Tetap lunak', 'Yang lewat tanggal cukup diperingatkan')),
          loop('Kalau orang mulai mengakali, turun setingkat dan bicarakan.')) +
        p('Pertimbangkan untuk tidak pernah menggagalkan build karena tanggal yang lewat. Kalau itu dilakukan, perbaikan darurat pada Sabtu malam bisa tertahan oleh catatan orang lain yang kebetulan jatuh tempo hari itu.') },
      { id: 'panjang', title: 'Langkah 5: sepakati cara memperpanjang', body:
        p('Ganti tanggalnya, dan tulis alasannya di pesan commit. Misalnya: “Perpanjang jeda donor ke 30 November, menunggu surat resmi dari PMI cabang.” Dengan begitu, riwayat perpanjangan bisa dibaca kembali tanpa membuat komentarnya menjadi panjang.') },
      { id: 'cek', title: 'Sebelum mengumumkan ke tim', body:
        checks('Siap dipakai',
          'Formatnya tertulis di panduan proyek, dengan dua contoh nyata.',
          'Batas terjauh dan arti tanggalnya sudah disepakati.',
          'Skrip sudah dicoba dengan satu tanggal lewat, satu terlalu jauh, dan satu tanpa tanggal.',
          'Build belum digagalkan oleh aturan ini.',
          'Ada satu orang yang membaca keluarannya setiap pekan.',
          'Catatan lama dicicil, dan tidak ada yang diminta mengarang tanggal.') +
        p('Mulailah dari catatan baru. Yang lama diubah saat berkasnya disentuh. Dalam beberapa bulan, sebagian besar bagian yang sering dikerjakan akan ikut rapi dengan sendirinya, dan sisanya memang bagian yang jarang dibuka orang.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w31-30-aturan-yang-langsung-diakali',
    title: 'Aturan Timmu yang Langsung Ada Akalnya',
    excerpt: 'Tes kosong yang selalu lulus, deskripsi berisi satu titik, laporan yang disalin dari kemarin. Baca akal-akalan itu sebagai masukan untuk aturannya.',
    tags: ['Refleksi', 'Budaya tim'],
    lead: 'Sekolah mewajibkan jurnal membaca setiap hari. Pada hari ketiga, separuh kelas menulis “bukunya bagus” dengan pulpen yang sama, di dalam mobil, lima menit sebelum bel.',
    sections: [
      { id: 'ingat', title: 'Ingat satu aturan', body:
        p('Pilih satu aturan di tempat kerjamu, kampusmu, atau rumahmu yang sejak awal punya jalan samping. Tulis tiga hal: bunyi aturannya, cara orang mengakalinya, dan berapa lama sampai akal itu muncul.',
          'Kalau kamu pernah menjadi pelakunya, pilih yang itu. Kamu punya akses ke hal yang paling sulit didapat dari orang lain, yaitu alasan yang sebenarnya.') },
      { id: 'tujuan', title: 'Aturan itu sebenarnya mengejar apa?', body:
        p('Setiap aturan punya dua lapis: yang diminta dan yang diharapkan. Akal-akalan muncul di celah di antara keduanya.') +
        table(['Yang diminta', 'Yang diharapkan', 'Jalan sampingnya'],
          ['Jurnal membaca harian', 'Anak menikmati membaca', '“Bukunya bagus”'],
          ['Setiap fungsi punya tes', 'Kerusakan cepat ketahuan', 'Tes tanpa pemeriksaan apa pun'],
          ['Deskripsi wajib diisi', 'Peninjau paham perubahannya', 'Satu titik'],
          ['Laporan harian pukul lima', 'Hambatan terlihat lebih awal', 'Menyalin laporan kemarin']) +
        p('Isi baris untuk aturanmu sendiri. Kalau kolom tengahnya sulit diisi, mungkin orang yang menjalankannya juga tidak tahu. Aturan yang tujuannya tidak dipahami akan dipenuhi bunyinya saja.') },
      { id: 'alasan', title: 'Kenapa orang memilih jalan samping?', body:
        p('Coba tempatkan aturanmu pada salah satu dari ini. Tindakan yang tepat berbeda untuk masing-masing.') +
        ul(b('Tidak bisa.') + ' Informasinya belum ada, atau waktunya memang tidak cukup. Beri pilihan jujur, misalnya “belum tahu”.',
          b('Tidak paham.') + ' Contoh yang baik belum pernah ditunjukkan. Tunjukkan satu yang bagus dan satu yang kurang.',
          b('Tidak percaya.') + ' Isiannya tidak pernah dibaca siapa pun. Mulailah menanggapi, atau hapus aturannya.',
          b('Takut.') + ' Jawaban jujur pernah dibalas dengan teguran. Perbaiki tanggapannya sebelum aturannya.',
          b('Tidak setuju.') + ' Beri tempat untuk berkeberatan, karena bisa jadi ia benar.') +
        p('Sebab ketiga paling umum dan paling jarang diakui. Orang cepat tahu ketika laporan mereka masuk ke ruang kosong. Setelah itu, menyalin laporan kemarin adalah tindakan yang hemat dan masuk akal.') },
      { id: 'ubah', title: 'Apa yang akhirnya kalian lakukan?', body:
        p('Ada tiga arah yang biasa ditempuh setelah akal-akalan ketahuan. Mana yang dipilih timmu?') +
        receipt('Struk memperketat aturan', 'Yang terjadi kalau setiap celah dibalas dengan satu larangan baru.', 'aturan panjang yang dipatuhi bunyinya',
          ['Deskripsi minimal 50 huruf', '“mengubah beberapa hal yang perlu diubah”'],
          ['Wajib tiga paragraf', 'tiga paragraf tanpa isi'],
          ['Harus disetujui atasan', 'atasan menekan setuju tanpa membaca']) +
        p('Arah pertama seperti di atas, menutup celah satu per satu. Arah kedua, membiarkannya, sampai semua orang tahu bahwa aturan itu hanya pajangan. Arah ketiga, kembali ke tujuan dan bertanya, “Apa bentuk paling ringan yang masih memberi kita hal itu?”',
          'Untuk jurnal membaca, bentuk ringannya mungkin satu pertanyaan sepekan yang benar-benar dibahas di kelas. Untuk deskripsi perubahan, mungkin satu kalimat: “Yang perlu kamu perhatikan waktu meninjau adalah…”') },
      { id: 'peranmu', title: 'Kalau aturan itu buatanmu', body:
        p('Rasanya tidak enak melihat sesuatu yang kamu rancang diakali dalam beberapa hari. Ingat bahwa pada titik itu kamu mendapat informasi yang tidak mungkin kamu peroleh saat merancangnya. Tanyakan kepada satu orang yang mengakalinya, tanpa ancaman, bagian mana yang paling menyusahkan.',
          'Lalu periksa dirimu juga. Apakah kamu sendiri mengikuti aturan itu pada hari yang sibuk? Kalau kamu pun pernah menulis satu titik, kamu sudah tahu jawabannya.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Ambil aturan yang kamu pilih di awal dan lengkapi kalimat ini: “Kita melakukan ini supaya….” Tunjukkan kepada dua rekan dan lihat apakah mereka akan melengkapinya dengan hal yang sama.',
          'Kalau sama, bicarakan bentuk yang lebih ringan. Kalau berbeda, kamu menemukan sebab yang sebenarnya, dan memperbaiki kalimat itu lebih mendesak daripada menutup celahnya. Beri waktu sebulan untuk bentuk yang baru, lalu tanyakan lagi dari awal.') },
    ],
  },
];
