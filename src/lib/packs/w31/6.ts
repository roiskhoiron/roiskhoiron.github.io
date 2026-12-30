import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, dots, receipt, anatomy, quad, fig, node, arr, row, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w31-31-jalan-pintas-yang-jujur',
    title: 'Jalan Pintas yang Jujur Selalu Meninggalkan Papan Penunjuk',
    excerpt: 'Mengambil jalan pintas boleh saja. Yang membuatnya menyusahkan adalah catatan yang tidak menyebut kapan ia berhenti benar. Empat jawaban ini menolong.',
    tags: ['Utang teknis', 'Dokumentasi'],
    lead: 'Kamu akhirnya berdamai dengan baris yang kamu tulis tiga tahun lalu. Angkanya tidak salah. Malam itu memang hanya ada satu bus antar-jemput, dan besok paginya anak-anak harus berangkat.',
    sections: [
      { id: 'damai', title: 'Yang disesali cuma catatannya', body:
        p('Sekolah itu dulu punya satu bus dan satu rute. Aplikasinya harus dipakai sopir keesokan harinya, jadi kamu menulis ' + c('ruteId = 1') + ' dan menambahkan “TODO: sementara”. Kalau kamu diputar kembali ke malam yang sama dengan pengetahuan yang sama, kamu mungkin akan memilih hal yang sama. Membuat aturan pemilihan rute untuk bus yang belum ada bukan pekerjaan yang masuk akal pada pukul sembilan malam.',
          'Yang menyulitkan baru terasa ketika bus kedua dibeli. Orang yang membuka kode itu tidak diberi tahu bahwa seluruh aplikasi beranggapan rutenya satu. Kata “sementara” memberi kesan ada yang belum rapi, tanpa menyebut kapan ia akan melukai seseorang.',
          'Jadi pelajarannya sempit dan melegakan. Kamu tidak perlu bersumpah untuk berhenti mengambil jalan pintas. Kamu perlu meninggalkan papan penunjuk di mulut jalannya.') },
      { id: 'empat', title: 'Empat jawaban di samping kode', body:
        p('Sebelum menyimpan sesuatu yang kamu tahu belum utuh, jawab empat hal. Tulis di dekat kodenya, tempat orang berikutnya pasti lewat.') +
        table(['Pertanyaan', 'Contoh jawaban untuk rute bus'],
          ['Apa yang dilewati?', 'Rute ditulis langsung, belum diambil dari alamat siswa.'],
          ['Keadaan apa yang membuat ini rusak?', 'Bus atau rute lebih dari satu.'],
          ['Siapa yang memegangnya?', 'Nama satu orang yang masih bekerja di sini.'],
          ['Kapan dilihat lagi?', 'Sebelum tahun ajaran baru, dengan tanggalnya.']) +
        p('Pertanyaan pertama membantu orang memahami kodenya. Yang ketiga dan keempat membuat catatannya bisa ditagih. Semuanya berguna, tetapi kalau kamu hanya sempat menulis satu, tulislah yang kedua.') },
      { id: 'kedua', title: 'Kenapa pertanyaan kedua paling berharga', body:
        p('Pemilik pekerjaan tidak pernah bertanya, “Apakah ruteId masih ditulis langsung?” Mereka berkata, “Bus kedua datang bulan depan, bisa kan?” Kalimat “rusak kalau rute lebih dari satu” memakai bahasa yang sama dengan pertanyaan itu, sehingga keduanya bisa bertemu.',
          'Bayangkan catatan itu ada sejak awal. Orang yang ditanya cukup mencari kata “bus” atau “rute” di seluruh proyek, menemukan barisnya, dan menjawab dengan jujur pada hari yang sama: “Bisa, tetapi stok kursi dan absensinya harus kami ubah dulu.” Tidak ada kata “iya” yang terpaksa ditarik kembali.') +
        fig('Dari kalimat pemilik ke baris yang tepat', 'Syaratnya ditulis dengan kata yang dipakai orang di luar kode.',
          row(node('“Bus kedua datang”', 'kabar dari sekolah'), arr('dicari'), node('“Rusak kalau rute lebih dari satu”', 'catatan di kode', true), arr(), node('Jawaban jujur', 'di hari yang sama'))) },
      { id: 'jujur', title: 'Jujur kepada siapa?', body:
        p('Kepada orang berikutnya, tentu. Juga kepada orang yang meminta. Mengatakan “ini bisa dipakai besok, dengan syarat busnya tetap satu” memberi mereka kesempatan untuk berkata, “Oh, bulan depan sudah dua.” Percakapan sepuluh detik itu bisa mengubah pilihanmu saat itu juga.',
          'Dan jujur kepada dirimu sendiri. Kalau kamu kesulitan menjawab kapan sesuatu akan rusak, artinya kamu mengambil jalan yang ujungnya belum kamu lihat. Kadang itu tetap pilihan yang harus diambil. Setidaknya kamu mengambilnya sambil tahu, dan bisa menulis “belum tahu batasnya” supaya orang lain ikut waspada.',
          'Kejujuran seperti ini tidak membuatmu terlihat kurang mampu. Orang yang mempekerjakanmu jauh lebih terganggu oleh kejutan daripada oleh batasan yang disebut di depan. Batasan yang sudah diketahui bisa dimasukkan ke rencana, sedangkan kejutan hanya bisa diterima.') },
      { id: 'tidak-perlu', title: 'Tempat aturan ini boleh ditinggal', body:
        p('Papan penunjuk hanya berguna di jalan yang akan dilewati lagi. Skrip yang dijalankan sekali untuk memindahkan data lalu dihapus tidak membutuhkannya. Purwarupa untuk satu kali demo juga tidak, asalkan kodenya benar-benar dibuang sesudahnya.',
          'Syarat terakhir itu perlu diperhatikan. Purwarupa punya kebiasaan disukai, lalu dipakai, lalu menjadi aplikasi sungguhan. Begitu ada yang berkata “ini saja dilanjutkan”, saat itulah empat jawaban tadi harus ditulis, sebelum orang lain mulai membangun di atasnya.',
          'Jangan pula mencatat hal remeh. Kalau setiap baris punya empat keterangan, tidak ada yang akan membacanya. Pakai untuk jalan pintas yang bisa merugikan orang ketika keadaannya berubah.') },
      { id: 'tiga', title: 'Tiga yang paling tua', body:
        p('Untuk mulai, cari semua TODO di satu proyek, urutkan menurut umur, dan ambil tiga yang paling tua. Untuk masing-masing pilih satu nasib:') +
        ul(b('Kerjakan') + ', kalau ternyata pendek dan masih diperlukan.',
          b('Hapus') + ', kalau keadaannya sudah tidak berlaku atau tidak ada yang mengerti maksudnya.',
          b('Beri papan penunjuk') + ', kalau masih berlaku dan belum bisa dikerjakan: keadaan yang membuatnya rusak, nama, dan tanggal.') +
        p('Jangan sentuh sisanya hari ini. Tiga yang selesai diputuskan lebih menolong daripada empat puluh yang dibaca sambil menghela napas. Besok, kalau kamu terpaksa memotong jalan lagi, kamu sudah tahu apa yang perlu ditinggalkan di belakangmu.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w31-32-jari-berhenti-di-atas-keyboard',
    title: 'Harga Khusus untuk Satu Pelanggan, Dipakai Besok Pagi',
    excerpt: 'Kamu baru selesai membereskan jalan pintas lama, dan permintaan berikutnya sudah mengajakmu membuat yang baru. Ini isi sepuluh menit sebelum mengetik.',
    tags: ['Utang teknis', 'Prioritas'],
    lead: 'Pesannya masuk pukul empat sore. Satu warung makan, langganan lama agen telur ini, dijanjikan harga khusus mulai besok pagi. “Cuma satu warung, kok.”',
    sections: [
      { id: 'momen', title: 'Kamu tahu persis cara cepatnya', body:
        p('Barisnya bahkan sudah terbentuk di kepalamu:') +
        pre('if (pelangganId === 208) harga = 27000;') +
        p('Dua menit, selesai, semua orang senang. Masalahnya, kamu baru saja menghabiskan beberapa hari membereskan baris yang persis seperti ini. Kamu ingat papan tulis yang penuh kotak. Jarimu sudah di atas keyboard dan tidak turun.',
          'Berhenti sebentar seperti itu wajar, dan berguna. Hanya saja ia mudah berubah menjadi dua reaksi yang sama-sama terburu-buru.') },
      { id: 'dua', title: 'Dua reaksi yang perlu dicurigai', body:
        p('Reaksi pertama: “Ah, cuma satu warung,” lalu mengetik. Kamu mengulangi malam tiga tahun lalu dengan sadar. Reaksi kedua: “Jangan sampai terulang,” lalu mulai merancang modul harga dengan tingkatan pelanggan, masa berlaku, dan halaman pengaturan. Besok pagi modul itu belum jadi, dan warungnya membayar harga biasa.') +
        quad('Di mana permintaan ini berada?', 'Dua pertanyaan yang cukup dijawab dengan kira-kira.',
          ['Mudah dibongkar nanti', 'Sulit dibongkar'], ['Akan bertambah', 'Tetap satu'],
          [['Pintas, dengan catatan', 'Dan jadwalkan yang utuh'], ['Kerjakan yang benar', 'Atau tawar waktunya'], ['Pintas saja', 'Tulis syaratnya'], ['Pikirkan sekali lagi', 'Tanyakan alasannya']], 0) +
        p('Rasa kapok mendorongmu ke kanan atas untuk segala hal. Rasa dikejar mendorongmu ke kiri bawah. Letak yang sebenarnya hanya bisa diketahui dengan bertanya.') },
      { id: 'sepuluh', title: 'Isi sepuluh menit itu', body:
        ol(b('Tanya apakah akan ada yang kedua.') + ' Ini pertanyaan terpenting, dan yang meminta sering sudah tahu jawabannya.',
          b('Tanya sampai kapan harganya berlaku.') + ' Janji tanpa akhir berbeda dengan promo satu bulan.',
          b('Cari tempat lain yang memakai harga.') + ' Nota, laporan laba, aplikasi sopir. Kalau harga dihitung di dua tempat, pintasanmu harus dua juga.',
          b('Pikirkan cara yang sedikit lebih baik.') + ' Mungkin ada langkah tengah yang hanya butuh satu jam.',
          b('Putuskan, lalu tulis syaratnya.') + ' Apa pun yang dipilih.') +
        chat('Dua pertanyaan sebelum mengetik', 'Jawaban kedua mengubah pekerjaannya.',
          { who: 'Kamu', text: 'Bisa besok pagi. Ini cuma untuk warung itu, atau nanti ada yang lain?', me: true },
          { who: 'Pemilik', text: 'Untuk sekarang satu. Habis Lebaran mungkin lima.' },
          { who: 'Kamu', text: 'Oke. Besok jalan untuk satu dulu, yang lima kusiapkan sebelum Lebaran. Setuju?', me: true },
          { who: 'Pemilik', text: 'Setuju.' }) },
      { id: 'tengah', title: 'Mencari langkah tengah', body:
        p('Antara satu baris dan modul lengkap biasanya ada pilihan ketiga. Untuk harga khusus, misalnya, kamu bisa menambah satu kolom ' + c('harga_khusus') + ' pada data pelanggan. Kalau kosong, pakai harga biasa. Kolom itu diisi lewat basis data dulu, tanpa halaman pengaturan.',
          'Pekerjaannya mungkin satu atau dua jam, dan pelanggan kedua sampai kelima tidak membutuhkan perubahan kode sama sekali. Yang tetap dilewati adalah halaman pengaturan, masa berlaku, dan riwayat perubahan harga. Itu yang ditulis di catatan.',
          'Langkah tengah tidak selalu ada. Kalau setelah lima menit tidak ketemu, jangan memaksakan diri. Satu baris dengan catatan yang baik tetap pilihan yang bisa dipertanggungjawabkan untuk besok pagi.') },
      { id: 'tulis', title: 'Sebelum menutup laptop', body:
        p('Apa pun bentuk akhirnya, tinggalkan kalimat yang bisa ditemukan orang yang mencari kata “harga khusus”:') +
        pre('// Harga khusus diisi langsung di data pelanggan, belum ada halamannya\n// dan belum ada masa berlaku. Rusak kalau harga perlu berakhir\n// otomatis. Pemegang: dimas. Dilihat lagi: 2028-02-01.') +
        p('Lalu balas pemiliknya dengan satu kalimat: sudah siap untuk besok, dan yang untuk lima warung dijadwalkan kapan. Dengan begitu janji yang kamu buat kepada kode juga diketahui oleh manusia yang akan menagihnya.') },
      { id: 'telanjur', title: 'Kalau kamu telanjur mengetiknya', body:
        p('Mungkin kamu membaca ini setelah barisnya terpasang. Tidak perlu panik dan tidak perlu mencabutnya malam ini. Harga warung itu benar, janjinya terpenuhi, dan kerusakannya belum ada. Yang kurang hanya keterangannya.',
          'Besok pagi, sebelum membuka tugas baru, lakukan dua hal. Tambahkan catatan dengan syaratnya di atas baris tersebut. Lalu tanyakan kepada pemilik apakah akan ada warung kedua. Selama baru satu baris dan belum ada kode lain yang meniru caranya, menggantinya nanti tetap murah.',
          'Waspadai peniru pertama. Begitu ada orang kedua yang menulis nomor pelanggan langsung di kode karena melihat contohmu, itu tanda bahwa langkah tengahnya sudah waktunya dikerjakan.') },
      { id: 'tidak', title: 'Kalau jawabannya sebaiknya tidak', body:
        p('Ada kalanya jalan pintasnya menyentuh hal yang tidak boleh ditebak: hitungan pajak, hak akses, data orang lain. Di sana, menawar waktu lebih jujur daripada menyelesaikan malam ini. Tawarkan jalan luar: warung itu ditagih dengan harga biasa besok, lalu selisihnya dikembalikan kasir setelah fiturnya siap.',
          'Orang sering menerima tawaran semacam itu. Yang mereka butuhkan adalah janji kepada pelanggannya terpenuhi, dan kode hanyalah salah satu cara untuk memenuhinya. Kalau mereka tetap menolak, setidaknya risikonya dipilih bersama, oleh orang yang sudah mendengarnya.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w31-33-tulis-kapan-ia-berhenti-benar',
    title: 'Tulis Kapan Ia Berhenti Benar',
    excerpt: 'Banyak jalan pintas benar pada hari ditulis. Catatan yang paling menolong menyebut syaratnya, sehingga orang tahu kapan harus mulai khawatir.',
    tags: ['Dokumentasi', 'Utang teknis'],
    lead: 'Di ujung jembatan kecil menuju desa ada papan: “Maksimum 5 ton”. Papan itu tidak meminta maaf karena jembatannya kecil. Ia hanya memberi tahu truk mana yang harus memutar.',
    sections: [
      { id: 'papan', title: 'Papan yang tidak meminta maaf', body:
        p('Bandingkan dengan papan khayalan yang berbunyi “Jembatan sementara, nanti dibangun yang lebih bagus.” Isinya mungkin benar, dan tidak menolong sopir mana pun. Sepeda motor jadi ragu lewat, sedangkan truk pasir tetap melaju karena tidak ada yang menyuruhnya berhenti.',
          'Hampir semua catatan jalan pintas di dalam kode mirip papan kedua. “Nanti dirapikan”, “belum ideal”, “hack”. Semuanya menyampaikan perasaan penulisnya. Yang dibutuhkan pembaca adalah angka lima ton.') },
      { id: 'prinsip', title: 'Benar, dengan syarat', body:
        p('Kode sementara jarang salah sejak lahir. Biasanya ia benar selama suatu keadaan bertahan: cabangnya satu, anggotanya di bawah seratus, semua pembayaran tunai. Keadaan itu dulu begitu jelas sehingga tidak ada yang merasa perlu menuliskannya.',
          'Gagasannya sederhana: ' + b('ganti janji tentang masa depan dengan syarat tentang keadaan.') + ' “Nanti dirapikan” adalah janji, dan janji bergantung pada niat serta waktu luang. “Benar selama semua kursus berbahasa Indonesia” adalah syarat, dan syarat bisa diperiksa siapa saja, kapan saja, tanpa mengenal penulisnya.') +
        vs('Dari janji ke syarat', 'Janji', 'Syarat',
          ['Nanti dibuat lebih cepat', 'Lancar sampai sekitar 2.000 baris'],
          ['Sementara, satu cabang dulu', 'Benar selama cabangnya satu'],
          ['Belum dukung luar negeri', 'Salah untuk nomor telepon tanpa awalan 62'],
          ['Perbaiki kapan-kapan', 'Rusak kalau dua kasir bekerja bersamaan']) },
      { id: 'kenapa', title: 'Kenapa syarat bertahan lebih lama', body:
        p('Syarat tidak ikut basi bersama kalender. Tanggal bisa lewat tanpa terjadi apa-apa, dan setelah beberapa kali orang berhenti memedulikannya. Keadaan yang ditulis dengan jelas tetap berlaku tiga tahun kemudian, dan saat itulah biasanya ia dibutuhkan.',
          'Syarat juga memberi tahu apa yang ' + b('tidak') + ' perlu dilakukan. Orang yang membaca “benar selama cabangnya satu” di perusahaan yang memang hanya ingin satu cabang bisa melanjutkan pekerjaannya dengan tenang. Tidak ada rasa bersalah, dan tidak ada perbaikan yang sebenarnya tidak diperlukan.',
          'Yang ketiga, ia membantu menghitung. Begitu rencana cabang kedua muncul, semua kalimat bersyarat yang menyebut cabang menjadi daftar kerja awal. Belum lengkap, tetapi jauh lebih baik daripada mulai dari nol.') },
      { id: 'cara', title: 'Menemukan syaratnya', body:
        p('Penulisnya sering tidak sadar sedang beranggapan sesuatu. Tiga pertanyaan ini biasanya memancingnya keluar:') +
        fig('Tiga pertanyaan pemancing', 'Jawaban dari salah satunya biasanya sudah cukup untuk satu kalimat catatan.',
          row(ask('Bagaimana kalau ada dua?'), ask('Bagaimana kalau jadi seratus kali lipat?'), ask('Bagaimana kalau kosong atau terlambat?')),
          row(arr('jadikan'), node('“Benar selama ...”', 'satu kalimat di dekat kode', true))) +
        p('Coba pada aplikasi kursus memasak yang mengirim pengingat kepada semua peserta satu per satu. Kalau ada dua kelas pada jam yang sama? Tetap jalan. Kalau pesertanya seratus kali lipat? Pengirimannya makan waktu berjam-jam, dan pengingat datang setelah kelas mulai. Ketemu: “Benar selama peserta per hari di bawah beberapa ratus.”') },
      { id: 'mesin', title: 'Kalau bisa, biarkan mesin ikut membaca', body:
        p('Sebagian syarat bisa diperiksa oleh programnya sendiri. Dengan satu baris, papan penunjuk itu berbunyi ketika keadaannya terlampaui:') +
        pre('// Benar selama peserta per hari di bawah 300: dikirim satu per satu.\nif (peserta.length > 300) catatPeringatan("Pengingat bisa terlambat", peserta.length);') +
        p('Angka tiga ratus di sini contoh, dan sebaiknya datang dari pengukuranmu sendiri. Pilih peringatan yang sampai ke orang, jangan yang tenggelam di antara ribuan catatan lain. Untuk keadaan yang akan menghasilkan data salah, menghentikan proses dengan pesan jelas lebih baik daripada melanjutkan diam-diam.') },
      { id: 'letak', title: 'Letakkan papan di mulut jalan', body:
        p('Syarat yang bagus pun percuma kalau orang baru membacanya setelah melewati jembatan. Letakkan di tempat keputusan diambil. Untuk anggapan yang menyangkut satu fungsi, komentar di atas fungsinya sudah tepat. Untuk anggapan yang menyangkut seluruh aplikasi, seperti jumlah cabang, tulis juga di halaman depan dokumentasi proyek.',
          'Beberapa syarat perlu sampai ke luar tim. Admin yang bisa menambah kelas ke-300 lewat layarnya harus melihat batas itu di layar yang sama. Ia tidak membuka kodemu, dan ia yang pertama kali membawa truknya.') },
      { id: 'batas', title: 'Yang tidak bisa dijaga oleh syarat', body:
        p('Kamu hanya bisa menulis syarat yang terpikir. Anggapan yang paling dalam justru sering tidak terasa sebagai anggapan. Jadi jangan menganggap daftar syarat sebagai gambaran lengkap. Saat keadaan besar berubah, tetap lakukan pemeriksaan menyeluruh.',
          'Syarat juga tidak menggantikan pemilik dan tanggal untuk hal yang sudah pasti akan terjadi. Kalau bulan depan aturan pajaknya berganti, tulis tanggalnya. Kalimat “rusak kalau” paling cocok untuk hal yang mungkin terjadi, entah kapan.',
          'Coba buka satu catatan buatanmu yang berisi kata “nanti”. Tulis ulang dimulai dengan “Benar selama”. Kalau kalimatnya tidak bisa kamu selesaikan, kamu baru saja menemukan jembatan yang belum pernah ditimbang.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w31-34-programmer-baik-tanpa-jalan-pintas',
    title: 'Mitos: Programmer yang Baik Tidak Mengambil Jalan Pintas',
    excerpt: 'Membangun untuk sepuluh cabang saat cabangnya baru satu juga pemborosan. Yang membedakan hasil akhirnya adalah apakah orang lain tahu apa yang dilewati.',
    tags: ['Utang teknis', 'Arsitektur'],
    lead: 'Tempat pangkas rambut itu punya tiga kursi dan satu alamat. Aplikasi pemesanannya mendukung banyak cabang, banyak mata uang, dan peran kustom. Peluncurannya mundur dua bulan.',
    sections: [
      { id: 'enak', title: 'Mitos yang terdengar seperti pujian', body:
        p('Kalimat ini enak diyakini. Ia menggambarkan orang yang teliti, tidak mau berkompromi, dan bangga pada pekerjaannya. Kebanyakan dari kita juga pernah disakiti jalan pintas orang lain, jadi menolaknya terasa seperti sikap yang bertanggung jawab.',
          'Di tempat belajar pun ceritanya searah. Contoh kode yang baik selalu tampil utuh, tanpa tenggat dan tanpa pelanggan yang menunggu. Jarang ada bahan ajar yang memperlihatkan seseorang berkata, “Bagian ini sengaja kulewati, dan ini alasannya.” Padahal percakapan seperti itulah yang terjadi hampir setiap hari di tempat kerja.') },
      { id: 'harga', title: 'Harga dari tidak pernah memotong', body:
        p('Lihat lagi tempat pangkas rambut tadi. Pemiliknya ingin pelanggan berhenti menelepon untuk memesan. Yang ia terima selama dua bulan adalah kabar bahwa fondasinya sedang disiapkan.') +
        receipt('Nota untuk cabang yang belum ada', 'Contoh. Semua barisnya dibayar sebelum satu pelanggan pun memesan.', 'dua bulan tanpa pemesanan',
          ['Tabel dan halaman cabang', 'dua pekan'], ['Pilihan mata uang', 'satu pekan'], ['Peran yang bisa diatur sendiri', 'dua pekan'], ['Pelanggan yang tetap menelepon', 'setiap hari']) +
        p('Ada biaya yang datang belakangan. Kode untuk hal yang belum ada tetap harus dirawat, diuji, dan dipahami. Kalau cabang kedua akhirnya dibuka, bentuknya sering berbeda dari bayanganmu: mungkin berupa waralaba dengan kas terpisah. Modul cabang yang dulu dibangun dengan susah payah terpaksa dibongkar juga.',
          'Jadi menolak jalan pintas pun bisa menghasilkan utang. Bentuknya kerumitan yang belum terpakai, dan utang jenis ini jarang dicurigai karena tampilannya rapi.',
          'Belum lagi pelajaran yang tertunda. Selama dua bulan itu tidak ada satu pun pelanggan yang mencoba memesan, sehingga tidak ada yang memberi tahu bahwa mereka sebenarnya ingin memilih tukang cukurnya, dan sama sekali tidak peduli pada alamat cabang.') },
      { id: 'beda', title: 'Yang sebenarnya membedakan', body:
        p('Ambil dua orang yang sama-sama menulis satu cabang langsung di kode. Yang pertama menyimpannya tanpa sepatah kata. Yang kedua memberi tahu pemiliknya, menulis “benar selama cabangnya satu”, dan mengumpulkan semua yang bergantung pada anggapan itu di satu berkas. Kodenya hampir sama. Akibatnya bagi orang berikutnya sangat berbeda.') +
        dots('Empat cara membangun hal yang sama', 'Makin banyak titik, makin siap ketika keadaannya berubah. Ini penilaian kasar, sekadar untuk membandingkan.',
          ['Dipotong diam-diam', 1, 'Cepat hari ini, mengejutkan nanti'],
          ['Dipotong dengan catatan', 4, 'Cepat, dan orang lain tahu batasnya'],
          ['Dibangun utuh tanpa bertanya', 2, 'Lambat, dan tebakannya bisa keliru'],
          ['Dibangun utuh karena pasti dibutuhkan', 4, 'Lambat dengan alasan yang jelas']) +
        p('Pegangan yang lebih tepat: ' + b('jalan pintas adalah pilihan yang sah selama orang lain tahu ia diambil, dan tahu kapan ia harus diakhiri.')) },
      { id: 'pilih', title: 'Memotong di tempat yang tepat', body:
        p('Keterampilan yang sesungguhnya ada pada memilih bagian yang dipotong. Ada bagian yang mudah ditambahkan nanti, dan ada yang hampir mustahil dibetulkan setelah dipakai.') +
        table(['Relatif aman ditunda', 'Mahal kalau ditunda'],
          ['Halaman pengaturan yang jarang dibuka', 'Data yang tidak pernah dicatat sejak awal'],
          ['Dukungan untuk cabang kedua', 'Cara menyimpan uang dan waktu'],
          ['Tampilan yang bisa disesuaikan', 'Kata sandi dan izin akses'],
          ['Laporan yang bisa dihitung ulang', 'Nomor yang sudah dicetak dan dipegang orang']) +
        p('Pola di kolom kanan: sesuatu yang sudah telanjur keluar dari kendalimu. Waktu kejadian yang tidak dicatat tidak bisa dikarang kembali. Rahasia yang bocor tidak bisa ditarik. Untuk kolom kiri, menunggu sampai benar-benar dibutuhkan justru memberimu informasi yang lebih baik.') },
      { id: 'benar', title: 'Kapan mitosnya mendekati benar', body:
        p('Di beberapa tempat ruang untuk memotong memang sangat sempit. Perangkat medis, sistem pembayaran, dan apa pun yang keselamatannya diatur hukum punya langkah yang tidak boleh dilewati, dengan catatan sebagus apa pun. Di sana “nanti dilengkapi” bisa berarti ada orang yang celaka lebih dulu.',
          'Mitos ini juga ada benarnya untuk orang yang memotong karena kebiasaan. Kalau semua pekerjaan disebut mendesak dan tidak satu pun catatan pernah ditengok lagi, masalahnya sudah bergeser dari pilihan menjadi pola. Catatan yang jujur tidak menolong kalau tidak ada yang kembali membacanya.') },
      { id: 'ganti', title: 'Kalimat pengganti di ruang kerja', body:
        p('Ketika ada yang berkata “kita jangan ambil jalan pintas”, coba tanyakan dengan tulus: bagian mana yang mahal kalau diubah nanti? Bangun bagian itu dengan benar. Untuk sisanya, sepakati apa yang dilewati dan tulis syaratnya.',
          'Dan ketika giliranmu merasa bersalah karena memotong sesuatu, periksa dua hal. Apakah ada yang tahu? Apakah ada syaratnya? Kalau dua-duanya sudah, kamu tidak sedang menyembunyikan apa pun. Tempat pangkas rambut itu bisa mulai menerima pesanan besok, dengan tiga kursi dan satu alamat, persis seperti kenyataannya.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w31-35-empat-baris-di-samping-pintasan',
    title: 'Empat Baris Keterangan di Samping Kode Sementara',
    excerpt: 'Tulis bersama contoh kolam renang: apa yang dilewati, rusak kalau apa, siapa yang memegang, kapan dilihat lagi. Lengkap dengan versi buruknya.',
    tags: ['Praktik', 'Dokumentasi'],
    lead: 'Aplikasi jadwal kursus renang harus tahu tanggal libur. Kalender liburnya belum ada, jadi kamu akan menulis tiga tanggal langsung di kode. Sebelum disimpan, isi empat baris.',
    sections: [
      { id: 'awal', title: 'Kode yang akan diberi keterangan', body:
        pre("const LIBUR = ['2027-06-01', '2027-08-17', '2027-12-25']; // sementara") +
        p('Tanggal di sini contoh saja. Kodenya berjalan, dan kelasnya tidak lagi terjadwal pada hari kolam tutup. Kata “sementara” di ujungnya akan kita ganti dengan sesuatu yang bisa dipakai orang. Buka editormu dan ikuti dengan jalan pintasmu sendiri. Seluruhnya butuh lima sampai sepuluh menit.') },
      { id: 'satu', title: 'Baris 1: apa yang dilewati?', body:
        p('Sebutkan cara utuhnya dalam satu kalimat, supaya pembaca tahu selisih antara yang ada dan yang seharusnya.') +
        vs('Memperjelas yang dilewati', 'Kurang menolong', 'Lebih menolong',
          ['Libur masih hardcode', 'Tanggal libur ditulis di kode, belum diambil dari kalender yang diisi admin'],
          ['Belum lengkap', 'Baru libur umum, libur kolam karena pengurasan belum masuk']) +
        p('Perhatikan baris kedua. Saat menulisnya, kamu mungkin baru ingat bahwa kolam juga tutup untuk dikuras. Menulis keterangan sering memunculkan hal yang terlewat, dan lebih enak menemukannya sekarang daripada saat dua belas anak sudah berdiri memakai kacamata renang.') },
      { id: 'dua', title: 'Baris 2: rusak kalau apa?', body:
        p('Bagian ini paling sulit dan paling berguna. Bayangkan keadaan yang membuat hasilnya salah, lalu tulis dengan kata yang dipakai orang di luar kode. Untuk contoh ini ada tiga kandidat:') +
        ol('Tahun berganti, karena semua tanggalnya tahun 2027.',
          'Pemerintah menggeser hari libur atau menambah cuti bersama.',
          'Cabang kolam lain punya jadwal pengurasan berbeda.') +
        p('Pilih yang paling dekat dan paling pasti. Pergantian tahun pasti terjadi, dan akibatnya sunyi: pada Januari aplikasinya tetap jalan, hanya saja tidak mengenal satu hari libur pun. Itu yang ditulis di depan. Dua lainnya boleh disebut singkat.',
          'Kalau tidak ada satu pun yang terpikir, tahan dulu. Mungkin kamu belum paham risikonya. Tanyakan ke rekan atau ke admin kolam: “Kapan jadwal seperti ini biasanya berubah?” Mereka sering menjawab sebelum pertanyaannya selesai.') },
      { id: 'tiga', title: 'Baris 3 dan 4: siapa dan kapan?', body:
        p('Tulis satu nama. Nama tim terlalu longgar, karena setiap anggotanya akan mengira anggota lain yang mengurus. Kalau orang itu pindah, pindahkan juga namanya. Lalu pilih satu tanggal yang jatuh ' + b('sebelum') + ' keadaan rusaknya, dengan jarak yang cukup untuk bekerja. Untuk pergantian tahun, awal Desember lebih masuk akal daripada 31 Desember.') +
        table(['Tanggal yang ditulis', 'Akibatnya'],
          ['2027-12-31', 'Diingatkan saat semua orang sedang libur'],
          ['2028-01-15', 'Dua pekan jadwal sudah telanjur keliru'],
          ['2027-12-01', 'Ada waktu sebulan untuk mengisi atau membuat kalendernya']) },
      { id: 'jadi', title: 'Hasil akhirnya', body:
        pre("// DILEWATI: tanggal libur ditulis di sini, belum dari kalender admin.\n// RUSAK KALAU: masuk tahun 2028, atau ada perubahan cuti bersama.\n// TODO(rekan-a, 2027-12-01): isi libur 2028 atau buat kalendernya.\nconst LIBUR = ['2027-06-01', '2027-08-17', '2027-12-25'];\n\nif (LIBUR.every((t) => t < hariIni())) {\n  catatPeringatan('Daftar libur habis, periksa LIBUR di jadwal.js');\n}") +
        p('Baris ketiga menggabungkan nama dan tanggal dalam format yang bisa dicari skrip. Empat jawaban muat dalam tiga baris komentar. Pakai bentuk yang sudah disepakati timmu, karena isinya lebih penting daripada labelnya.',
          'Bandingkan dengan kata “sementara” di versi awal. Kodenya tidak bertambah pintar, tanggalnya tetap tiga. Yang bertambah adalah pengetahuan orang berikutnya: ia tahu apa yang kurang, kapan akan terasa, dan kepada siapa harus bertanya.',
          'Potongan terakhir adalah bonus. Karena keadaan rusaknya bisa diperiksa program, kamu menyuruh program memeriksanya. Peringatan muncul begitu semua tanggal di daftar sudah lewat. Tidak semua syarat bisa dijaga begini, tetapi kalau bisa, beberapa baris ini lebih tekun daripada ingatan siapa pun.') },
      { id: 'luar', title: 'Satu kalimat keluar dari kode', body:
        p('Admin kolam tidak akan pernah membaca komentarmu. Padahal ia yang pertama tahu kalau ada cuti bersama tambahan. Kirimkan versi pendeknya:') +
        quote('“Jadwal sudah mengenal tiga hari libur sampai akhir tahun. Kalau ada tanggal tutup lain, kabari aku, ya. Untuk tahun depan daftarnya kita isi lagi awal Desember.”') +
        p('Sekarang ada dua jalan menuju pengingat yang sama: satu lewat kode, satu lewat orang yang merasakan akibatnya. Kalau salah satunya terlewat, yang lain masih punya kesempatan.') },
      { id: 'periksa', title: 'Sebelum menyimpan', body:
        checks('Papan penunjukku sudah lengkap',
          'Orang yang tidak ikut mengerjakan mengerti apa yang dilewati.',
          'Keadaan yang merusaknya ditulis dengan kata sehari-hari.',
          'Ada satu nama, dan orangnya tahu namanya ditulis.',
          'Tanggalnya jatuh sebelum keadaan itu terjadi.',
          'Kalau bisa, program ikut memperingatkan.',
          'Orang di luar tim yang terdampak sudah diberi tahu.') +
        p('Untuk skrip sekali pakai, lewati saja semuanya. Untuk yang lain, kalau mengisi empat baris terasa lebih berat daripada membuat cara yang benar, anggap itu kabar baik dan kerjakan cara yang benar.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w31-36-pintasan-yang-tidak-disesali',
    title: 'Jalan Pintas yang Sampai Hari Ini Tidak Kamu Sesali',
    excerpt: 'Kita rajin mengingat jalan pintas yang berakhir buruk. Sekarang periksa yang berakhir baik, karena di sana ada petunjuk tentang caramu menilai.',
    tags: ['Refleksi', 'Utang teknis'],
    lead: 'Formulir kehadiran pernikahan sepupumu hanya berupa spreadsheet yang dibagikan. Tanpa akun, tanpa basis data. Semua tamu terhitung, acaranya selesai, dan tidak ada yang perlu dirapikan.',
    sections: [
      { id: 'ingat', title: 'Cari satu yang berakhir baik', body:
        p('Jalan pintas yang gagal meninggalkan cerita. Yang berhasil hampir tidak terasa, karena tidak ada kejadian sesudahnya. Akibatnya kita belajar hanya dari separuh pengalaman, dan separuh yang lain hilang diam-diam.',
          'Jadi butuh sedikit usaha untuk mengingatnya. Telusuri proyek dua atau tiga tahun terakhir. Adakah bagian yang dulu kamu buat seadanya dan ternyata cukup? Halaman yang dikerjakan setengah hari lalu dipakai bertahun-tahun? Fitur yang sengaja tidak dibuat, dan tidak pernah ada yang menanyakan?',
          'Tulis satu. Kalau belum ketemu, tanyakan kepada rekan, sebab orang lain sering lebih ingat hal baik yang kita lupakan. Pilih yang keputusannya kamu ambil sendiri, supaya kamu masih bisa mengingat apa yang dipertimbangkan waktu itu.') },
      { id: 'lewat', title: 'Apa yang sebenarnya kamu lewati?', body:
        p('Sebutkan dengan tepat. “Aku bikin cepat-cepat” belum cukup. Barangkali kamu melewati halaman admin, dukungan banyak bahasa, atau pengaman untuk seribu pengguna sekaligus.',
          'Lalu perhatikan apa yang ' + b('tidak') + ' kamu lewati. Pada jalan pintas yang berakhir baik, hampir selalu ada satu hal yang tetap dikerjakan dengan benar. Formulir pernikahan tadi tidak punya akun, tetapi daftar tamunya disalin setiap malam. Bagian itu yang membuat sisanya aman untuk disederhanakan.') +
        anatomy('Kalimat untuk diisi', 'Tulis tentang pilihanmu sendiri. Bagian kedua biasanya paling lama dipikirkan.',
          ['Aku melewati [bagian yang tidak dibuat],', 'Yang dipotong.'],
          ['tetapi tetap mengerjakan [bagian yang dijaga],', 'Yang membuatnya aman.'],
          ['karena waktu itu [keadaannya].', 'Yang membuatnya masuk akal.']) },
      { id: 'sebab', title: 'Kenapa hasilnya baik?', body:
        p('Pertanyaan ini perlu dijawab hati-hati. Hasil baik bisa berasal dari penilaian yang bagus, bisa juga dari keberuntungan. Cocokkan ceritamu dengan salah satu baris.') +
        table(['Yang terjadi', 'Yang diajarkannya'],
          ['Keadaannya memang tidak pernah berubah', 'Kamu menebak dengan tepat, atau beruntung. Apa dasarmu waktu itu?'],
          ['Umurnya pendek, seperti acara satu hari', 'Kamu tahu kapan berakhir, dan itu izin terbaik untuk menyederhanakan'],
          ['Berubah, tetapi mudah diganti', 'Kamu memotong di tempat yang tidak ditumpangi orang lain'],
          ['Berubah, dan ada yang membaca catatanmu', 'Papan penunjuknya bekerja'],
          ['Hampir celaka, lalu kebetulan tertolong', 'Ceritanya baik, cara menilainya belum tentu']) +
        p('Baris terakhir paling sulit diakui. Kalau di sana letak ceritamu, tidak apa-apa. Mengetahui bahwa kamu beruntung mencegahmu memakai resep yang sama dengan rasa percaya diri yang keliru.') },
      { id: 'sekarang', title: 'Apakah kodenya masih di sana?', body:
        p('Buka kalau bisa. Kalau masih berjalan, periksa apakah keadaan yang dulu membuatnya masuk akal masih berlaku. Jalan pintas yang bagus tiga tahun lalu bisa saja mendekati batasnya hari ini, dan kamu sedang berada di waktu terbaik untuk mengetahuinya: sebelum ada yang mengeluh.') +
        story('Umur sebuah pintasan yang baik', 'Contoh. Akhir yang baik sering terjadi karena ada yang menengoknya sekali.',
          { at: 'Hari 1', title: 'Dibuat seadanya', text: 'Daftar pengajar les ditulis langsung di halaman.' },
          { at: 'Tahun 1', title: 'Masih cukup', text: 'Pengajarnya enam, berubah dua kali setahun.', mood: 'up' },
          { at: 'Tahun 2', title: 'Ditengok', text: 'Mulai berganti setiap bulan. Batasnya sudah dekat.', tag: 'waktunya pas' },
          { at: 'Tahun 2', title: 'Diganti tenang', text: 'Pindah ke basis data dalam sehari, tanpa tenggat.', mood: 'up' }) +
        p('Kalau kodenya sudah tidak ada, itu juga kabar baik. Kamu tidak menghabiskan waktu untuk membuat sempurna sesuatu yang akhirnya dibuang.') },
      { id: 'banding', title: 'Sandingkan dengan yang kamu sesali', body:
        p('Sekarang ingat satu yang berakhir buruk dan letakkan di sebelahnya. Apa bedanya? Banyak orang menduga bedanya ada pada kerapian kode. Coba periksa kemungkinan lain: apakah ada yang diberi tahu, apakah batasnya tertulis, dan apakah orang lain sempat membangun di atasnya.',
          'Perbedaan yang kamu temukan adalah aturan pribadimu, dan nilainya lebih tinggi daripada nasihat umum karena berasal dari pekerjaanmu sendiri. Mungkin bunyinya, “Aku baik-baik saja kalau memotong tampilan, dan selalu celaka kalau memotong data.” Tulis dalam satu kalimat.',
          'Kalau kamu belum bisa menemukan bedanya, tambahkan contoh ketiga dan keempat. Pola jarang terlihat dari dua titik, dan lebih mudah muncul kalau kamu membandingkannya bersama rekan yang ikut mengalami.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Ambil jalan pintas yang tadi kamu banggakan. Kalau masih dipakai, tambahkan satu kalimat “benar selama ...” di dekatnya hari ini. Ia sudah bekerja dengan baik tanpa itu, dan justru karena baik, tidak akan ada yang mencurigainya ketika keadaannya berubah.',
          'Lalu ceritakan kepada satu rekan, lengkap dengan alasannya. Tim yang hanya mendengar cerita buruk akan takut menyederhanakan apa pun. Mendengar satu keputusan sederhana yang berakhir baik memberi mereka contoh cara memilih, dan mungkin menghemat satu fitur yang tidak pernah dibutuhkan siapa pun.') },
    ],
  },
];
