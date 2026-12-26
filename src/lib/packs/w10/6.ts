import { p, ul, ol, b, h3, quote, table, fig, node, arr, row, loop, story, vs, checks, chat, range, hub, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w10-31-beri-tempat-untuk-kolom-ditinjau',
    title: 'Beri Tempat untuk Kolom “Ditinjau”',
    excerpt: 'Papan kerja yang melompat dari Selesai ke Rilis menyembunyikan waktu milik orang lain. Tambahkan satu kolom, ubah urutan pengumuman, dan jaga janjimu.',
    tags: ['Perencanaan', 'Rilis'],
    lead: 'Lihat papan kerja timmu. Kemungkinan besar ada kolom Dikerjakan, Diuji, Selesai, lalu Rilis. Kalau aplikasimu terbit lewat toko, ada satu tahap yang nyata terjadi tetapi tidak punya tempat di sana.',
    sections: [
      { id: 'bolong', title: 'Tahap yang hanya hidup di kepala', body:
        p('Misalkan kamu membuat aplikasi pendaftaran lari santai kampung. Panitia ingin pendaftaran dibuka tanggal 1. Kamu menghitung pekerjaannya, selesai tanggal 30, dan semua orang mengangguk. Di papan, kartunya bergeser dari Selesai ke Rilis dalam satu tarikan.',
          'Di dunia nyata, antara dua kolom itu ada kiriman ke toko, antrean, seseorang yang memeriksa, dan kemungkinan pertanyaan balik. Semua orang di tim sebenarnya tahu. Karena tidak tertulis, tahap itu dihitung nol hari setiap kali jadwal disusun.',
          'Kolom baru membuat waktu itu terlihat. Ia tidak mempercepat apa pun. Gunanya mencegah orang menjanjikan sesuatu di atas lubang.') +
        fig('Papan dengan satu kolom tambahan', 'Tiga kotak pertama ada di tanganmu. Kotak yang disorot ada di tangan orang lain.',
          row(node('Dikerjakan', 'Kamu'), arr(), node('Selesai', 'Kamu'), arr(), node('Ditinjau', 'Toko aplikasi', true), arr(), node('Rilis', 'Kamu, setelah diterima')),
          loop('Ada temuan: kembali ke Dikerjakan')) },
      { id: 'beda', title: 'Kolom ini berperilaku lain', body:
        p('Kolom Dikerjakan bisa dipercepat dengan menambah orang atau mengurangi cakupan. Kolom Ditinjau tidak. Karena itu cara merawatnya juga berbeda:') +
        ul('Tulis tanggal kirimnya, jangan tulis tanggal keluarnya.',
          'Tentukan siapa yang memantau dan siapa yang membalas kalau ada pertanyaan.',
          'Catat apa yang masih boleh diubah selama kartu berada di sana. Biasanya hanya hal di luar aplikasi, misalnya teks poster.',
          'Setelah keluar, catat berapa lama. Catatanmu sendiri lebih berguna daripada kabar di forum, walaupun tetap bukan jaminan.') },
      { id: 'urutan', title: 'Balik urutan pengumumannya', body:
        p('Perubahan terbesarnya ada di luar papan. Selama ini urutannya: umumkan, kirim, berharap. Ubah menjadi: kirim, tunggu diterima, umumkan.') +
        vs('Dua urutan untuk acara lari', 'Mengumumkan dulu', 'Diterima dulu',
          ['Spanduk dicetak tanggal 20', 'Aplikasi dikirim tanggal 10'],
          ['Aplikasi dikirim tanggal 30', 'Diterima, disimpan dulu'],
          ['Ditolak, spanduk salah', 'Spanduk dicetak'],
          ['Panitia menjawab keluhan', 'Pendaftaran dibuka tanggal 1']) +
        p('Urutan kedua dimungkinkan karena “diterima” dan “tampil di toko” bisa dipisah. App Store punya pilihan rilis manual setelah versi disetujui, dan Google Play punya pengaturan penerbitan terkelola. Kamu bisa memegang aplikasi yang sudah lolos, lalu membukanya pada hari yang kamu pilih. Beri jeda juga, karena versi yang baru dibuka bisa perlu waktu sebelum terlihat oleh semua orang.',
          `Kalimat yang mudah diingat panitia: ${b('spanduk dicetak setelah diterima.')}`) },
      { id: 'sebelum', title: 'Persiapan sebelum masuk kolom', body:
        p('Supaya kartu tidak bolak-balik, beri syarat masuk. Aplikasi dicoba di perangkat yang belum pernah mengenalnya, setiap fitur di halaman toko ditemukan tanpa bantuan, dan akun uji siap untuk fitur yang butuh lebih dari satu orang.',
          'Bagian aturan yang menyangkut fitur itu juga dibaca ulang dari sumber resminya. Pedoman toko berubah, dan pengetahuan dari rilis lalu bisa sudah kedaluwarsa.') },
      { id: 'pantau', title: 'Apa yang dilakukan selama kartu berada di sana', body:
        p('Kolom Ditinjau mudah berubah menjadi laci: kartu masuk, lalu dilupakan sampai ada yang bertanya. Beri ia pekerjaan kecil.',
          'Tunjuk satu orang yang menerima email dari toko dan membukanya setiap pagi. Pastikan alamat email itu bukan milik rekan yang sedang cuti. Pertanyaan peninjau yang mengendap dua hari di kotak masuk yang salah adalah penundaan yang sepenuhnya buatan sendiri.',
          'Sementara itu, siapkan hal yang akan dibutuhkan setelah diterima: teks pengumuman, jawaban untuk pertanyaan peserta, dan pemeriksaan bahwa server sanggup melayani pendaftaran. Untuk acara lari, siapkan pula formulir cadangan yang bisa dibuka panitia kalau tanggal 1 datang lebih dulu daripada kabar baik.',
          'Dengan begitu, ketika kartunya akhirnya bergeser, yang tersisa hanya menekan satu tombol dan mengirim satu pesan.') },
      { id: 'tak-perlu', title: 'Kalau tidak ada yang menunggu', body:
        p('Aplikasi web yang kamu pasang sendiri tidak punya kolom ini. Begitu juga alat internal yang dibagikan langsung ke rekan kantor, selama tidak lewat pihak ketiga. Menambahkannya hanya akan membuat papan penuh hiasan.',
          'Kalau aplikasimu lewat toko tetapi tanggalnya bebas, kolomnya tetap boleh ada, hanya suasananya berbeda. Penolakan berarti memperbaiki dan mengirim lagi. Tidak ada spanduk yang harus ditutup kertas.',
          'Yang perlu serius adalah saat ada orang lain yang mengeluarkan uang, waktu, atau nama baik berdasarkan tanggalmu. Untuk rilis berikutnya, coba tarik satu garis baru di papan sebelum siapa pun menyebut tanggal. Lihat pertanyaan apa yang muncul. Biasanya itulah pertanyaan yang selama ini datang terlambat.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w10-32-berapa-hari-peninjauannya-tanya-mereka',
    title: 'Spidol di Tangan, Mereka Bertanya “Berapa Hari?”',
    excerpt: 'Semua orang menunggu satu angka yang tidak kamu punya. Cara menjawab pertanyaan lama peninjauan tanpa mengarang tanggal dan tanpa terdengar mengelak.',
    tags: ['Estimasi', 'Komunikasi'],
    lead: 'Kolomnya baru saja kamu gambar di papan. Ruangan setuju. Lalu seseorang membuka buku catatannya, siap menulis, dan bertanya, “Jadi berapa hari?”',
    sections: [
      { id: 'detik', title: 'Beberapa detik sebelum angka itu keluar', body:
        p('Yang bertanya adalah pengurus koperasi sekolah. Ia harus memberi tahu wali murid kapan pesan antar kantin lewat aplikasi bisa dipakai. Pertanyaannya wajar, wajahnya ramah, dan ruangan mendadak hening.',
          'Di dalam kepalamu sudah ada sebuah angka. Mungkin dari kiriman terakhir, mungkin dari obrolan dengan teman. Angka itu ingin keluar karena keheningan terasa seperti ketidakmampuan. Menjawab “dua hari” akan membuat semua orang lega saat ini juga.',
          'Tahan sebentar. Begitu tertulis di buku catatan orang lain, angka itu berubah nama menjadi janji.') },
      { id: 'terjadi', title: 'Mengapa pertanyaannya sulit', body:
        p('Kamu biasa ditanya tentang pekerjaanmu sendiri. Untuk itu, menebak masih masuk akal: kamu tahu isinya, dan kamu bisa lembur atau memotong cakupan kalau meleset. Pertanyaan kali ini berbeda. Kamu diminta menaksir keputusan orang yang tidak kamu kenal, dan tidak ada yang bisa kamu lakukan kalau taksirannya salah.') +
        range('Yang bisa dan tidak bisa kamu taksir', 'Angka contoh, dalam hari. Perhatikan lebar baris ketiga, itulah yang harus terlihat oleh penanya.', 'hari', 14,
          { name: 'Menyelesaikan fitur', from: 3, to: 5, note: 'di tanganmu' },
          { name: 'Menyiapkan kiriman', from: 1, to: 1, note: 'di tanganmu' },
          { name: 'Sampai diterima', from: 1, to: 12, note: 'termasuk satu putaran perbaikan' }) },
      { id: 'tanda', title: 'Tanda kamu akan mengarang', body:
        ul('Kalimatmu dimulai dengan “paling”, seperti “paling juga dua hari”.',
          'Kamu menyebut angka sambil melihat wajah penanya, mencari yang paling menyenangkan.',
          'Kamu menambahkan “aman kok” tanpa bisa menyebut apa yang membuatnya aman.',
          'Kamu berharap tidak ada yang menulisnya.') },
      { id: 'sepuluh', title: 'Apa yang diucapkan sebagai gantinya', body:
        p('Jawaban “tidak tahu” saja akan meninggalkan penanya tanpa pegangan. Sertakan apa yang kamu tahu, dan cari keputusan yang sedang ia hadapi.') +
        chat('Di depan papan', 'Tidak ada angka karangan, dan penanya tetap pulang membawa sesuatu.',
          { who: 'Pengurus', text: 'Jadi berapa hari?' },
          { who: 'Kamu', text: 'Lamanya diputuskan toko aplikasi, jadi aku tidak bisa menjanjikan. Yang bisa kupastikan, kami kirim hari Rabu.', me: true },
          { who: 'Pengurus', text: 'Terus surat ke wali murid gimana?' },
          { who: 'Kamu', text: 'Kapan surat itu paling lambat dicetak? Kalau tanggal 20 belum diterima, suratnya pakai cara pesan yang lama dulu.', me: true }) +
        p('Pertanyaan balik itu membalik keadaan. Sekarang kalian membahas tanggal 20, yaitu batas yang nyata, dan apa yang terjadi kalau batas itu lewat. Penanya mendapat sesuatu yang bisa ditulis: “Tanggal 20, putuskan pakai surat versi mana.”') +
        ol('Sebut tanggal yang kamu pegang: kapan mengirim.', 'Sebut yang tidak kamu pegang, dengan nama pemegangnya.', 'Tanyakan keputusan apa yang bergantung pada tanggal itu.', 'Sepakati satu tanggal putusan beserta rencana cadangannya.', 'Tulis keempatnya di papan, tepat di bawah kolom baru.') },
      { id: 'catat', title: 'Lima menit setelah pertemuan bubar', body:
        p('Percakapan yang baik di depan papan bisa luntur dalam perjalanan pulang. Pengurus koperasi mengingat “Rabu”, dan lupa bahwa itu hari pengiriman. Besoknya wali murid sudah mendengar bahwa aplikasi terbit hari Rabu.',
          'Kirim satu pesan pendek selagi semuanya masih segar:') +
        quote('Ringkasan tadi: hari Rabu kami mengirim aplikasinya untuk diperiksa toko. Belum terbit. Tanggal 20 kita putuskan surat memakai cara pesan yang baru atau yang lama. Aku yang menghubungi lebih dulu.') +
        p('Dua kata di tengah, “belum terbit”, terasa mengulang. Biarkan. Justru bagian itulah yang paling sering salah didengar.',
          'Kalimat terakhir juga punya tugas. Ia memindahkan kewajiban bertanya dari pengurus kepadamu. Orang yang tahu akan dikabari tidak perlu mengejar, dan kamu tidak perlu menjawab pertanyaan yang sama empat kali.') },
      { id: 'desak', title: 'Kalau mereka tetap meminta angka', body:
        p('Kadang penanya memang wajib mengisi kolom tanggal. Berikan rentang dengan syaratnya: “Kalau lancar, bisa pekan ini. Kalau ada satu kali perbaikan, pekan depan. Tolong tulis yang kedua.” Kalimat terakhir penting, karena orang cenderung mengingat ujung yang lebih enak.',
          'Halaman resmi toko kadang memberi gambaran lama peninjauan yang umum. Kamu boleh mengutipnya sebagai gambaran, lengkap dengan tanggal kamu membacanya, dan tetap memisahkannya dari janji.',
          'Ada saat ketika menyebut satu tanggal memang tidak berbahaya, misalnya untuk pembaruan kecil yang tidak ditunggu siapa pun. Bedanya mudah dikenali. Tidak ada yang sedang memegang pulpen.',
          'Jadi lain kali spidol itu berhenti di udara, biarkan berhenti. Tulis “Ditinjau: dikirim Rabu, diputuskan ulang tanggal 20.” Papan itu sekarang berisi hal yang benar-benar kalian ketahui.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w10-33-selesai-dan-tersedia-dua-peristiwa',
    title: 'Selesai dan Tersedia adalah Dua Peristiwa',
    excerpt: 'Pekerjaanmu bisa rampung tanpa seorang pun bisa memakainya. Memisahkan dua peristiwa itu mengubah cara menyusun jadwal dan memilih kapan bicara.',
    tags: ['Perencanaan', 'Rilis'],
    lead: 'Sebuah rumah bisa rampung dicat hari ini dan baru boleh dihuni bulan depan. Tidak ada yang bingung soal itu. Anehnya, untuk aplikasi kita sering memakai satu kata, “selesai”, untuk kedua-duanya.',
    sections: [
      { id: 'dua', title: 'Dua peristiwa, dua pemilik', body:
        p(`Peristiwa pertama: ${b('aplikasinya selesai.')} Kodenya jadi, sudah diuji, dan kamu yang menentukan waktunya. Peristiwa kedua: ${b('orang bisa memakainya.')} Untuk aplikasi toko, itu terjadi setelah orang lain memberi izin.`,
          'Selama tidak ada gerbang di tengah, keduanya hampir bersamaan. Kamu memasang versi baru di server sendiri, dan semenit kemudian orang memakainya. Kebiasaan dari dunia itu terbawa ke tempat yang aturannya berbeda.',
          'Akibatnya terasa pada kalimat. “Aplikasi kurban masjid selesai hari Jumat” didengar jamaah sebagai “hari Jumat saya bisa mendaftar”. Kamu berbicara tentang peristiwa pertama, mereka mencatat peristiwa kedua.') },
      { id: 'mengapa', title: 'Mengapa pemisahan ini menolong', body:
        p('Waktu yang kamu pegang bisa diubah dengan usaha. Waktu yang tidak kamu pegang hanya bisa diberi ruang. Kalau keduanya digabung menjadi satu tanggal, setiap keterlambatan tampak seperti kemalasan, dan semua orang mencari jalan keluar yang keliru: menyuruhmu bekerja lebih cepat.') +
        table(['', 'Selesai', 'Tersedia'],
          ['Pemegang keputusan', 'Kamu dan tim', 'Peninjau, lalu kamu'],
          ['Kalau terlambat', 'Potong cakupan, minta bantuan', 'Tunggu, jawab pertanyaan, pakai cadangan'],
          ['Pantas diumumkan ke', 'Rekan kerja', 'Semua orang'],
          ['Cara menyebutnya', '“Kami kirim hari Jumat”', '“Sudah bisa diunduh”']) },
      { id: 'mundur', title: 'Kalau hari besarnya tidak bisa geser', body:
        p('Mengumumkan setelah diterima itu ideal. Hari raya tidak menunggu kita. Dalam keadaan ini, susun jadwal dari belakang.') +
        story('Menghitung mundur dari hari penutupan', 'Jarak harinya contoh. Sesuaikan dengan aplikasimu dan sisakan ruang untuk satu penolakan.',
          { at: 'H-0', title: 'Pendaftaran ditutup', text: 'Tidak bisa digeser siapa pun.' },
          { at: 'H-14', title: 'Harus sudah tersedia', text: 'Jamaah butuh waktu untuk mendaftar.' },
          { at: 'H-17', title: 'Titik pindah', text: 'Belum diterima? Panitia membuka daftar kertas.', tag: 'diputuskan dari awal' },
          { at: 'H-28', title: 'Kirim ke toko', text: 'Ada ruang untuk satu putaran perbaikan.', mood: 'up' },
          { at: 'H-31', title: 'Selesai', text: 'Tanggal inilah yang kamu kejar.', mood: 'up' }) +
        p('Hasilnya sering mengejutkan. Tanggal “selesai” ternyata sebulan sebelum hari besar, jauh lebih awal daripada bayangan semua orang. Lebih baik terkejut di atas kertas.',
          'Kamu juga bisa mengirim versi yang lebih kecil lebih dulu. Aplikasi yang sudah lolos dengan fitur dasar memberi pegangan, sementara fitur tambahannya menyusul lewat pembaruan. Pembaruan tetap ditinjau, tetapi orang setidaknya sudah punya sesuatu yang bisa dipakai. Pastikan versi kecil itu benar-benar berguna, karena toko bisa menolak aplikasi yang belum lengkap.') },
      { id: 'papan', title: 'Mengubah satu kata di papan pengumuman', body:
        p('Pemisahan ini paling cepat terasa pada kalimat yang dibaca orang luar. Ambil pengumuman masjid tadi dan lihat apa yang terjadi kalau peristiwanya disebut.') +
        vs('Pengumuman kurban', 'Peristiwanya kabur', 'Peristiwanya jelas',
          ['Aplikasi kurban selesai Jumat', 'Pendaftaran lewat aplikasi belum dibuka'],
          ['Segera hadir', 'Daftar dulu di meja panitia'],
          ['Tunggu tanggal mainnya', 'Kami umumkan di sini begitu bisa diunduh']) +
        p('Versi kanan terdengar kurang meriah. Ia memberi jamaah sesuatu yang bisa dilakukan hari ini, dan tidak meninggalkan tanggal yang harus ditarik kembali.',
          'Di dalam tim, kamu masih boleh merayakan selesainya pekerjaan. Itu pencapaian nyata dan pantas dihargai. Cukup jaga supaya perayaannya tidak bocor keluar sebagai janji.') },
      { id: 'lain', title: 'Gerbang serupa di bidang lain', body:
        p('Penerbit buku mengenalnya sebagai jarak antara naskah rampung dan buku di rak. Pemilik katering mengenalnya saat dapur siap tetapi izin belum keluar. Orang yang mengurus paspor tidak memesan tiket pada hari berkasnya diserahkan, setidaknya yang pernah kapok.',
          'Polanya selalu sama. Ada karya yang jadi, ada pihak lain yang berwenang, dan ada orang ketiga yang rencananya bergantung pada keduanya. Orang ketiga itulah yang paling perlu tahu peristiwa mana yang sedang kamu bicarakan.') },
      { id: 'batas', title: 'Di mana gagasan ini berhenti berguna', body:
        p('Untuk layanan yang bisa kamu pasang sendiri kapan saja, memisahkan keduanya secara resmi hanya menambah rapat. Walau begitu, ada bentuk ringannya. Fitur bisa dipasang dalam keadaan tersembunyi, lalu dibuka pada hari yang dipilih. Di situ kamu memegang kedua peristiwa.',
          'Pemisahan ini juga tidak boleh menjadi tempat bersembunyi. “Sudah selesai, tinggal tunggu toko” kurang jujur kalau kirimanmu belum pernah dicoba di perangkat bersih. Peristiwa pertama baru sah kalau aplikasinya memang siap diperiksa orang asing.') +
        quote('Sebelum menyebut tanggal, sebutkan dulu peristiwanya.') +
        p('Coba dengarkan percakapan hari ini. Setiap kali kata “selesai” muncul, tanyakan pelan: selesai dibuat, atau sudah bisa dipakai?') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w10-34-mitos-dulu-sehari-lolos-sekarang-juga',
    title: 'Mitos: Dulu Sehari Lolos, Sekarang Pasti Sama',
    excerpt: 'Satu pengalaman cepat terasa seperti pola. Pahami mengapa lama peninjauan berubah-ubah, dan hitung jadwal dengan ruang untuk satu penolakan.',
    tags: ['Estimasi', 'Risiko'],
    lead: '“Santai, kemarin aku kirim malam, paginya sudah lolos.” Kalimat itu jujur. Ia menceritakan satu malam yang menyenangkan, lalu diam-diam dipakai untuk meramal malam yang lain.',
    sections: [
      { id: 'enak', title: 'Patokan yang terlalu nyaman', body:
        p('Pengalaman sendiri lebih meyakinkan daripada halaman bantuan mana pun. Kamu mengalaminya langsung, ingatannya masih segar, dan hasilnya enak. Tidak ada alasan untuk meragukannya.',
          'Ada saringan yang bekerja di sini. Kiriman yang lolos cepat menjadi cerita di grup. Kiriman yang tersangkut lebih jarang dibanggakan. Kalau kamu hanya mendengar cerita yang selamat, rata-rata di kepalamu akan terlalu optimistis.',
          'Dan satu kejadian tidak menunjukkan sebaran. Satu perjalanan ke bandara yang lancar pukul lima pagi tidak memberi tahu apa pun tentang Jumat sore.') },
      { id: 'beda', title: 'Yang mungkin berbeda kali ini', body:
        p('Kamu tidak tahu persis bagaimana antreannya diatur, dan memang tidak perlu. Cukup sadari berapa banyak hal yang bisa berubah antara dua kiriman:') +
        ul('Kiriman lalu hanya membetulkan teks, yang sekarang menambah pembayaran atau meminta lokasi.',
          'Orang yang memeriksa bisa berbeda, dan ia mungkin mencoba bagian yang dulu tidak disentuh.',
          'Pedomannya mungkin sudah diperbarui sejak kiriman terakhir.',
          'Musimnya berbeda. Menjelang liburan panjang, banyak pengembang mengejar tanggal yang sama.',
          'Ini aplikasi baru atau akun pengembang baru, bukan pembaruan dari aplikasi lama.') +
        p('Tidak satu pun dari itu pasti memperlambat. Bersama-sama, mereka cukup untuk membuat angka kemarin kehilangan kuasanya atas hari ini.') },
      { id: 'harga', title: 'Satu pertanyaan, satu putaran', body:
        p('Bayangkan aplikasi pesan travel untuk mudik. Tim mengirimnya lima hari sebelum penjualan tiket dibuka, karena “biasanya sehari”. Peninjau tidak menolak keras. Ia hanya bertanya bagaimana cara mencoba pembayaran.') +
        receipt('Harga satu pertanyaan kecil', 'Contoh. Lamanya berbeda di tiap kiriman, tetapi barisnya hampir selalu sama.', 'Jadwal lima hari habis',
          ['Pertanyaan terbaca', 'setengah hari'],
          ['Menyiapkan cara coba bayar', 'satu hari'],
          ['Merekam dan membalas', 'setengah hari'],
          ['Menunggu diperiksa lagi', 'tidak diketahui']) +
        p('Baris terakhir yang menentukan. Kamu bisa mengerjakan tiga baris pertama dengan cepat, lalu tetap berdiri di depan pintu yang sama. Sementara itu loket travel sudah menempelkan pengumuman, dan calon penumpang yang tidak menemukan aplikasinya pindah ke loket sebelah.') },
      { id: 'ganti', title: 'Patokan yang lebih tahan', body:
        p('Ganti pertanyaan “biasanya berapa lama?” dengan “kalau ditolak sekali, apakah jadwalnya masih selamat?”. Pertanyaan kedua tidak meminta ramalan. Ia menguji rencanamu.') +
        vs('Mengubah cara menghitung', 'Memakai ingatan', 'Memakai ruang',
          ['Dulu sehari', 'Boleh gagal satu kali'],
          ['Kirim H-5', 'Kirim sejauh mungkin, lalu tahan rilisnya'],
          ['Semoga lancar', 'Ada cara jualan cadangan'],
          ['Fitur baru semuanya', 'Fitur berisiko dikirim lebih awal']) +
        p('Kalau aplikasinya sudah terbit, kirim bagian yang paling mungkin dipertanyakan lebih awal, misalnya pembayaran atau izin baru. Jangan menumpuk semuanya di kiriman terakhir sebelum hari ramai.',
          'Buat pula catatan kecil: tanggal kirim, tanggal keputusan, isi perubahan, dan pertanyaan yang muncul. Setelah beberapa kiriman, kamu punya rentang milikmu sendiri. Pakai ujung terburuknya untuk janji, dan nikmati ujung terbaiknya sebagai kejutan.') },
      { id: 'jawab', title: 'Menjawab rekan yang masih yakin', body:
        p('Mitos ini jarang datang dari dirimu sendiri. Biasanya ada rekan yang mengucapkannya dengan santai di rapat, tepat ketika loket travel meminta tanggal. Membantahnya dengan “belum tentu” hanya akan menghasilkan adu perasaan.',
          'Lebih baik ajak ia menghitung bersama. “Oke, anggap sehari. Kalau mereka bertanya satu hal saja, kita masih sempat tidak?” Pertanyaan ini tidak menyalahkan pengalamannya. Ia hanya menaruh pengalaman itu di samping kemungkinan lain, lalu membiarkan jadwalnya yang berbicara.',
          'Kalau jawabannya “masih sempat”, bagus, kalian bisa berhenti membahasnya. Kalau jawabannya “nggak”, kalian baru saja menemukan risikonya lima hari lebih awal, saat loket belum menempelkan apa pun. Dua hasil itu sama-sama lebih berguna daripada mengetahui siapa yang ingatannya lebih baik.') },
      { id: 'benar', title: 'Kapan pengalaman lalu boleh dipercaya', body:
        p('Kalau tidak ada yang rugi saat meleset, silakan berpatokan pada pengalaman terakhir. Perbaikan salah ketik di aplikasi resep keluarga tidak butuh rencana cadangan.',
          'Pengalaman juga berguna untuk hal selain lama waktu. Ia mengajarimu pertanyaan apa yang sering muncul, bagian mana dari aplikasimu yang membingungkan orang baru, dan akun uji mana yang sering rusak. Pelajaran itu berpindah dengan baik dari satu kiriman ke kiriman berikutnya.',
          'Jadi simpan cerita “paginya sudah lolos” sebagai kabar gembira. Saat ada orang lain yang menggantungkan tanggalnya kepadamu, bawa cerita yang satu lagi: bagaimana kalau kali ini ada satu pertanyaan?') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w10-35-ritual-ponsel-asing-sebelum-kirim',
    title: 'Ritual Ponsel Asing Sebelum Kirim ke Toko',
    excerpt: 'Pinjam ponsel yang belum mengenal aplikasimu, tolak semua izin, lalu cari setiap fitur yang dijanjikan halaman toko. Contoh lengkap dengan lembar catatan.',
    tags: ['Panduan', 'Pengujian'],
    lead: 'Ritual ini butuh tiga benda: ponsel yang belum pernah memasang aplikasimu, teks halaman tokomu, dan pengukur waktu. Sediakan satu jam, dan lakukan sebelum aplikasinya dikirim, saat memperbaiki masih murah.',
    sections: [
      { id: 'siap', title: 'Langkah 1: siapkan ponsel dan teksnya', body:
        p('Contoh yang kita pakai adalah aplikasi catatan servis motor untuk bengkel kecil dan pelanggannya. Deskripsi tokonya berbunyi: “Catat riwayat servis, ingatkan ganti oli, bagikan nota ke pelanggan, dan pesan jadwal lewat bengkel langganan.”',
          'Pecah kalimat itu menjadi daftar janji. Ada empat: riwayat, pengingat oli, bagikan nota, pesan jadwal. Tambahkan yang tampak di gambar toko. Kalau ada gambar grafik biaya, itu janji kelima.',
          'Ponselnya boleh milik siapa saja asal belum pernah memasang aplikasimu. Tidak ada yang bisa dipinjam? Pakai perangkat uji yang disetel ulang, atau emulator yang datanya dikosongkan. Pasang versi yang sama dengan yang akan dikirim, misalnya lewat jalur uji coba yang disediakan toko, supaya kamu tidak menguji versi pengembangan.') },
      { id: 'tolak', title: 'Langkah 2: daftar, lalu tolak semuanya', body:
        p('Buat akun baru dengan alamat email yang belum pernah dipakai. Setiap kali kotak izin muncul, pilih tolak. Catat dua hal: di layar mana kotak itu muncul, dan apakah kamu tahu alasannya sebelum menjawab.',
          'Menolak terasa seperti merusak ujian. Justru di sini banyak kejutan bersembunyi, karena selama pengembangan kamu selalu memilih izinkan. Di iOS, setelah ditolak, kotak yang sama umumnya tidak muncul lagi dan orang harus mengubahnya lewat Pengaturan. Aplikasimu perlu memberi tahu jalan itu, dan sebisa mungkin tetap berguna tanpanya.') },
      { id: 'cari', title: 'Langkah 3 dan 4: cari setiap janji, satu menit', body:
        p('Sekarang ambil daftar janji. Nyalakan pengukur waktu untuk tiap butir. Kalau dalam satu menit tidak ketemu, tulis “tidak ketemu” dan lanjut, walaupun kamu tahu tempatnya. Lebih baik lagi kalau pemilik ponsel yang mencari dan kamu yang mencatat.') +
        table(['Janji di toko', 'Hasil', 'Yang tampak'],
          ['Riwayat servis', 'Ketemu', 'Tab pertama, ada ajakan menambah motor'],
          ['Pengingat oli', 'Tidak ketemu', 'Notifikasi ditolak, menunya ikut hilang'],
          ['Bagikan nota', 'Tidak ketemu', 'Baru ada setelah servis dicatat bengkel'],
          ['Pesan jadwal', 'Ketemu, buntu', 'Daftar bengkel kosong'],
          ['Grafik biaya', 'Tidak ketemu', 'Sudah dihapus di versi lalu']) +
        p('Empat dari lima janji bermasalah, dan tidak satu pun akan terlihat di ponsel pembuatnya. Baris terakhir paling mudah diperbaiki sekaligus paling memalukan: halaman tokonya menjual fitur yang sudah tidak ada.') },
      { id: 'putuskan', title: 'Langkah 5: ubah catatan menjadi tindakan', body:
        ol(`${b('Pengingat oli.')} Menunya tetap tampil. Kalau notifikasi mati, beri keterangan dan tombol menuju Pengaturan.`,
          `${b('Bagikan nota.')} Butuh dua pihak. Siapkan akun bengkel dan akun pelanggan yang sudah terhubung, lalu tulis langkahnya.`,
          `${b('Pesan jadwal.')} Layar kosong menjelaskan cara menambah bengkel langganan. Akun uji diberi satu bengkel contoh.`,
          `${b('Grafik biaya.')} Hapus gambarnya dari halaman toko.`) +
        p('Setelah diperbaiki, ulangi hanya baris yang gagal, dengan akun baru lagi. Akun yang tadi sudah tidak polos.') +
        fig('Tiga tempat perbaikan', 'Tiap temuan masuk ke salah satu kotak. Banyak yang tidak butuh kode sama sekali.',
          row(node('Aplikasi', 'Menu dan layar kosong'), node('Akun uji', 'Fitur dua pihak'), node('Halaman toko', 'Janji yang usang'))) },
      { id: 'pemilik', title: 'Kalau pemilik ponselnya mau ikut', body:
        p('Hasil terbaik datang ketika kamu melepaskan ponselnya. Duduk di samping pemilik ponsel, bacakan janji dari halaman toko, dan minta ia mencarinya. “Katanya di sini bisa membagikan nota. Coba cari.”',
          'Beri tahu dulu bahwa yang sedang diuji adalah aplikasinya. Orang mudah merasa bodoh di depan pembuat aplikasi, dan orang yang merasa bodoh akan berhenti mencoba atau meminta maaf. Kalau ia bertanya “ini di mana, ya?”, jawab dengan “menurutmu di mana?”, lalu catat tempat pertama yang ia ketuk.',
          'Tempat pertama itu sangat berharga. Kalau dua orang berbeda sama-sama mencari nota di halaman riwayat servis, barangkali di sanalah nota seharusnya berada. Kamu tidak perlu menambah petunjuk apa pun, cukup memindahkan tombolnya ke tempat yang sudah ditebak orang.') },
      { id: 'lembar', title: 'Lembar ritual', body:
        checks('Sebelum tombol kirim',
          'Versi yang diuji sama dengan versi yang dikirim.',
          'Akun baru dibuat dari ponsel yang belum mengenal aplikasi.',
          'Semua izin ditolak sekali, dan aplikasi tetap bisa dipakai.',
          'Setiap janji di teks dan gambar toko ketemu dalam satu menit.',
          'Fitur dua orang punya akun uji yang terhubung dan langkah tertulis.',
          'Akun uji dicabut dari ponsel pinjaman setelah selesai.') +
        p('Untuk pembaruan kecil, kamu tidak perlu mengulang semuanya. Cukup uji janji yang tersentuh perubahan, ditambah pendaftaran dari nol. Lakukan versi penuhnya pada rilis pertama, saat ada izin baru, dan setiap kali teks toko diubah.',
          'Ritual ini tidak menjamin aplikasimu diterima. Ia hanya memastikan kamu sudah lebih dulu melihat apa yang akan dilihat orang pertama yang memeriksanya.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w10-36-menunggu-siapa-tanpa-tercatat',
    title: 'Pekerjaanmu Sedang Menunggu Siapa, dan Tercatat di Mana?',
    excerpt: 'Persetujuan atasan, akses dari tim lain, tanda tangan pelanggan. Lima pertanyaan untuk menemukan waktu tunggu yang tidak pernah muncul di jadwalmu.',
    tags: ['Refleksi', 'Perencanaan'],
    lead: 'Buka kalender dua pekan terakhir. Rapat ada, pekerjaan ada, tenggat ada. Sekarang cari kotak bertuliskan “menunggu jawaban”. Kemungkinan besar tidak ketemu, padahal waktunya sungguh terpakai.',
    sections: [
      { id: 'hantu', title: 'Waktu yang tidak meninggalkan jejak', body:
        p('Menunggu jarang terasa seperti pekerjaan. Kamu mengirim rancangan spanduk digital ke pelanggan, lalu mengerjakan hal lain. Empat hari kemudian pelanggan menjawab, dan proyeknya mundur empat hari. Di laporan, sebabnya tertulis “pengerjaan lebih lama dari perkiraan”.',
          'Kalimat itu tidak benar, dan ia menyembunyikan satu-satunya hal yang bisa diperbaiki. Peninjauan toko aplikasi hanyalah contoh yang paling kentara, karena ada email resminya. Kebanyakan penantian lain tidak mengirim email apa pun.') +
        hub('Gerbang yang sering tidak tercatat', 'Pilih yang ada di pekerjaanmu. Nomornya hanya untuk memudahkan membahas.', 'Pekerjaanmu', 'tampak “dikerjakan”',
          ['Atasan', 'Persetujuan anggaran'], ['Pelanggan', 'Tanda tangan, teks, foto'], ['Tim lain', 'Akses, data, perbaikan'], ['Pihak luar', 'Toko, bank, vendor']) },
      { id: 'tanya', title: 'Lima pertanyaan', body:
        h3('1. Pekerjaan apa yang hari ini sebenarnya sedang diam?') +
        p('Tulis semuanya, termasuk yang kecil. Kalau kamu ragu apakah sesuatu sedang dikerjakan atau sedang menunggu, tanyakan kapan terakhir kamu menyentuhnya. Jawaban “pekan lalu” sudah cukup jelas.') +
        h3('2. Apakah orang yang kamu tunggu tahu bahwa ia ditunggu?') +
        p('Pertanyaan ini sering menghasilkan diam. Pesanmu mungkin berbunyi “kalau sempat, tolong dilihat”, dan ia belum sempat. Kalau ia tidak tahu, masalahnya ada di permintaanmu, dan itu kabar baik karena bisa diperbaiki dalam lima menit.') +
        h3('3. Kapan kamu mulai menunggu, dan kapan sebenarnya bisa mulai?') +
        p('Kalau jaraknya jauh, kamu meminta terlalu lambat. Teks dari pelanggan bisa diminta sebelum rancangannya jadi. Akses ke sistem pembayaran bisa diurus sebelum baris kode pertama ditulis.') +
        h3('4. Apa siasatmu selama ini?') +
        p('Sebagian orang diam-diam menggelembungkan taksiran. Itu melindungimu, tetapi tidak ada yang belajar dari angkanya. Sebagian lain lembur setelah jawabannya datang. Itu membuat keterlambatan orang lain dibayar oleh akhir pekanmu. Kedua siasat itu bekerja, dan karena bekerja, sebabnya tidak pernah dibicarakan.') +
        h3('5. Siapa yang sedang menunggumu?') +
        p('Tukar kursinya. Mungkin ada rekan yang tiga hari menanti komentarmu untuk pekerjaannya, dan ia terlalu sopan untuk mengingatkan. Di jadwalnya, kamulah gerbang yang tidak tercatat.') },
      { id: 'baca', title: 'Dari jawaban ke tindakan', body:
        table(['Yang kamu temukan', 'Yang bisa dicoba'],
          ['Satu nama muncul berkali-kali', 'Ajak bicara. Mungkin ia kewalahan atau tidak perlu dilibatkan setiap kali'],
          ['Permintaannya kabur', 'Tulis apa yang diputuskan dan paling lambat kapan'],
          ['Selalu diminta di akhir', 'Pindahkan permintaannya ke hari pertama'],
          ['Penantiannya wajar dan rutin', 'Beri kolom di papan, berhenti menganggapnya kejutan']) +
        p('Jangan pakai tabel ini untuk menunjuk siapa yang lambat. Orang yang kamu tunggu punya antreannya sendiri, dan sering kali permintaanmu hanya kurang terlihat.') },
      { id: 'contoh', title: 'Contoh jawaban yang jujur', body:
        p('Supaya terbayang, begini kira-kira hasil untuk proyek spanduk digital tadi.') +
        story('Dua pekan, dilihat ulang', 'Contoh. Perhatikan berapa banyak hari yang benar-benar dipakai bekerja.',
          { at: 'Hari 1-2', title: 'Membuat rancangan', text: 'Dikerjakan.' },
          { at: 'Hari 3-6', title: 'Menunggu foto', text: 'Pelanggan tidak tahu fotonya ditunggu.', mood: 'down' },
          { at: 'Hari 7', title: 'Memasang foto', text: 'Dikerjakan.' },
          { at: 'Hari 8-11', title: 'Menunggu persetujuan', text: 'Pesannya berbunyi “kalau sempat”.', mood: 'down' },
          { at: 'Hari 12', title: 'Terbit', text: 'Dikerjakan malam hari, terburu-buru.' }) +
        p('Empat hari bekerja, delapan hari menunggu. Kalau taksiran berikutnya hanya memperbaiki empat hari yang pertama, misalnya dengan bekerja lebih cepat, hasilnya hampir tidak berubah. Dua pesan yang lebih jelas bisa menghemat jauh lebih banyak daripada satu malam lembur.') },
      { id: 'langkah', title: 'Satu langkah: beri nama pada penantian', body:
        p('Pilih satu pekerjaan yang sedang diam. Tambahkan satu baris di kartunya: menunggu siapa, untuk keputusan apa, sejak kapan, dan apa yang terjadi kalau belum ada jawaban sampai tanggal tertentu.') +
        quote('Menunggu [nama] memilih foto depan. Sejak Selasa. Kalau Jumat belum ada, kami pakai foto lama dan bisa diganti setelah terbit.') +
        p('Lalu kirim baris itu kepada orangnya. Nadanya tidak menagih. Ia melihat keputusan yang dibutuhkan, batas waktunya, dan jalan keluar kalau ia sedang sibuk. Untuk keputusan yang menyangkut uang, hukum, atau izin, jangan memakai jalan keluar otomatis seperti ini. Di sana diam tidak boleh dianggap setuju.',
          'Lakukan ini selama beberapa pekan, dan lihat kembali kartumu. Barangkali kamu akan menemukan bahwa pekerjaanmu tidak selambat yang kamu kira. Sebagian besar waktunya ternyata sedang duduk di ruang tunggu, dan sekarang ruang itu punya papan nama.') },
    ],
  },
];
