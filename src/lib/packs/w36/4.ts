import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, dots, fig, node, ask, arr, row, quad, hub, halve, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w36-19-membaca-kesehatan-pustaka',
    title: 'Membaca Kesehatan Pustaka Lewat Satu Pertanyaan',
    excerpt: 'Tanggal rilis mudah dilihat dan sering menyesatkan. Pertanyaan yang lebih tajam: kalau besok ada masalah serius, siapa yang memperbaikinya, dan apa buktinya?',
    tags: ['Dependensi', 'Penilaian risiko'],
    lead: 'Kamu baru saja mengetahui bahwa satu pustakamu tidak lagi dirawat. Pertanyaan berikutnya datang sendiri, biasanya di kamar mandi: yang lain bagaimana?',
    sections: [
      { id: 'mulai', title: 'Kolom yang paling mudah', body:
        p('Ambil contoh aplikasi rapor sekolah dengan empat belas pustaka yang dipilih langsung oleh tim. Kamu membuat tabel dan mengisi kolom pertama yang terpikir: tanggal rilis terakhir. Dalam sepuluh menit kolomnya penuh, dan tiga baris tampak tua. Rasanya pekerjaan ini hampir selesai.',
          'Lalu kamu membuka ketiganya. Yang pertama hanya mengubah angka nilai menjadi tulisan, seperti “delapan puluh lima”. Tugasnya memang sudah rampung sejak lama, dan minggu lalu masih ada yang menjawab pertanyaan di halamannya. Tua, tetapi baik-baik saja.',
          'Kemudian iseng kamu membuka satu yang tampak muda. Rilisnya enam bulan lalu. Isinya perbaikan ejaan di dokumentasi. Di bawahnya puluhan laporan bug menunggu, dan hanya satu orang yang berhak menerbitkan versi. Muda, tetapi mengkhawatirkan.') },
      { id: 'kenapa', title: 'Kenapa tanggal tidak cukup', body:
        p('Tanggal rilis mencatat kegiatan pada masa lalu. Yang ingin kamu ketahui adalah kemampuan pada masa depan. Keduanya sering sejalan, sehingga kita terbiasa memakai yang satu untuk menebak yang lain. Dua contoh tadi menunjukkan tempat tebakannya meleset.') +
        quad('Umur dan perawatan adalah dua sumbu', 'Kotak yang disorot paling mudah terlewat, karena tanggalnya terlihat bagus.', ['Ada yang menjawab', 'Tidak ada yang menjawab'], ['Rilis baru', 'Rilis lama'],
          [['Aktif', 'Ikuti pembaruannya'], ['Tampak hidup', 'Baca isi rilisnya'], ['Sudah selesai', 'Pakai dengan tenang'], ['Ditinggalkan', 'Siapkan jalan keluar']]) +
        p('Kalau kamu hanya memakai kolom tanggal, dua kotak akan salah tempat. Kamu menghabiskan tenaga mengganti pustaka yang sehat, dan melewati pustaka yang rapuh.') },
      { id: 'pertanyaan', title: 'Ganti pertanyaannya', body:
        p(`Berhentilah bertanya kapan terakhir diperbarui. Tanyakan ini: ${b('kalau besok ada masalah serius, siapa yang akan memperbaikinya, dan apa buktinya?')}`,
          'Pertanyaan itu punya dua bagian yang saling menjaga. Bagian pertama memaksamu menyebut pihak yang nyata: sebuah tim, sebuah yayasan, satu orang dengan nama akun tertentu. Bagian kedua mencegahmu menjawab dari kesan. “Komunitasnya besar” belum menjawab siapa.') +
        table(['Jawaban', 'Bukti yang cukup', 'Bukti yang lemah'],
          ['Tim perawat', 'Beberapa orang meninjau perubahan bulan ini', 'Daftar nama di dokumentasi lama'],
          ['Yayasan atau perusahaan', 'Kebijakan dukungan versi yang tertulis', 'Logonya ada di halaman depan'],
          ['Satu orang', 'Ia menjawab laporan pekan lalu', 'Ia pernah sangat aktif'],
          ['Kita sendiri', 'Ada nama di tim yang memahami kodenya', '“Nanti kita urus”']) +
        p('Untuk menemukan bukti, kamu tidak perlu menyelidiki lama. Buka dua tempat: laporan terbaru dan daftar perubahan terakhir. Kalau dalam beberapa menit kamu tidak menemukan satu nama yang pernah bertindak tahun ini, perlakukan ketiadaan itu sebagai jawaban sementara. Lebih baik keliru menulis “kita” lalu memperbaikinya, daripada menulis nama yang ternyata sudah pergi.') },
      { id: 'kita', title: 'Ketika jawaban jujurnya “kita”', body:
        p('Dari empat belas pustaka rapor, sebelas punya jawaban yang jelas. Untuk tiga sisanya kamu mungkin mengetik “komunitas”, menghapusnya, lalu akhirnya menulis “kita”. Tidak ada orang lain di sana.',
          'Kata itu tidak menyenangkan, dan sangat berguna. Ia mengubah firasat “sepertinya ada pustaka yang bermasalah” menjadi daftar pendek berisi tiga nama. Daftar pendek bisa dibagi, dijadwalkan, dan diselesaikan. Firasat hanya bisa dibawa tidur.',
          'Menjawab “kita” juga tidak berarti harus menggantinya. Bisa saja kodenya kecil dan kamu memang sanggup merawatnya. Bisa juga data yang disentuhnya sepele. Yang berubah adalah kamu tidak lagi berharap pada orang yang tidak ada.') },
      { id: 'urut', title: 'Dari daftar ke urutan', body:
        p('Tiga nama tadi tidak setara. Urutkan dengan melihat apa yang mereka sentuh:') +
        ol('Pustaka yang menerima berkas atau teks dari pengguna, apalagi di server.',
          'Pustaka yang dilewati fitur utama, sehingga aplikasi berhenti kalau ia rusak.',
          'Pustaka yang hanya memengaruhi tampilan atau alat kerja tim.') +
        p('Pada aplikasi rapor, pembaca foto siswa menempati urutan pertama karena menerima unggahan dari orang tua. Pembuat grafik nilai menempati urutan terakhir. Kalau grafiknya bermasalah, gurunya kesal, dan rapornya tetap terbit.',
          'Seluruh pekerjaan ini, dari tabel kosong sampai urutan, muat dalam satu atau dua jam. Hasilnya bertahan berbulan-bulan.') },
      { id: 'batas', title: 'Batas penilaian ini', body:
        p('Jawaban hari ini adalah foto, dan orang di balik pustaka bisa berubah bulan depan. Tulis tanggal pemeriksaan di tabelnya, lalu ulangi untuk baris-baris yang penting.',
          'Pustaka yang kamu pilih langsung juga membawa pustaka lain di belakangnya, kadang ratusan. Memeriksa semuanya dengan tangan tidak masuk akal. Serahkan yang itu kepada pemindai otomatis, dan simpan perhatian manusiamu untuk yang menyentuh data orang.',
          'Terakhir, jangan gunakan tabel ini untuk menilai pembuatnya. Satu orang yang merawat dengan setia tidak lebih buruk daripada sebuah tim. Ia hanya satu orang, dan sekarang kamu tahu seberapa banyak yang kamu sandarkan padanya.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w36-20-kolom-yang-diketik-lalu-dihapus',
    title: 'Kolom yang Kamu Ketik, Hapus, lalu Ketik Lagi',
    excerpt: 'Tabelnya hampir penuh, hanya satu sel yang macet: siapa yang memperbaiki kalau besok rusak? Keraguan di sel itu sedang memberi tahu sesuatu yang penting.',
    tags: ['Penilaian risiko', 'Kerja tim'],
    lead: 'Tiga belas sel terisi tanpa banyak berpikir. Di sel keempat belas, kursormu berkedip cukup lama sampai layar hampir meredup sendiri.',
    sections: [
      { id: 'macet', title: 'Bentuk kemacetannya', body:
        p('Anggap kamu sedang mendata pustaka di aplikasi bank sampah milik kelurahan. Baris kerangka tampilan: nama timnya mudah disebut. Baris basis data: ada yayasan di belakangnya. Baris pembaca timbangan digital: kamu mengetik “komunitas”, membaca ulang, lalu menghapusnya.') +
        story('Isi satu sel dalam empat menit', 'Setiap versi lebih jujur daripada yang sebelumnya.',
          { at: 'Coba 1', title: '“Komunitas”', text: 'Terdengar baik. Tidak bisa menyebut satu nama pun.' },
          { at: 'Coba 2', title: '“Pembuatnya”', text: 'Balasan terakhirnya satu setengah tahun lalu.', mood: 'down' },
          { at: 'Coba 3', title: '(kosong)', text: 'Dibiarkan dulu, nanti dicari. Kamu tahu tidak akan dicari.' },
          { at: 'Coba 4', title: '“Kita”', text: 'Tidak enak dibaca, dan benar.', tag: 'jawabannya', mood: 'up' }) +
        p('Kalau kamu mengenali urutan ini, kamu sudah melewati bagian tersulitnya. Banyak tabel serupa berhenti di percobaan pertama dan tampak lengkap selamanya.') },
      { id: 'arti', title: 'Apa yang membuatmu ragu', body:
        p('Kamu jarang ragu karena kekurangan data. Halamannya sudah kamu buka, tanggalnya sudah kamu lihat. Yang membuat jarimu berhenti adalah akibat dari menuliskannya.',
          'Selama selnya kosong, masalahnya milik semua orang secara samar. Begitu tertulis “kita”, ada orang yang akan bertanya apa rencananya. Kemungkinan besar orang itu akan bertanya kepadamu, karena kamulah yang membuat tabelnya.',
          'Rasa enggan itu wajar. Kenali saja supaya ia tidak ikut mengisi tabel. Kolom ini mencatat keadaan pustaka, dan keadaannya sama saja entah kamu tulis atau tidak.') +
        p('Ada pula rasa tidak adil. Kamu datang untuk mendata, lalu pulang membawa tanggung jawab. Karena itu bagikan sejak awal: tabel ini milik tim, dan orang yang mengisinya tidak otomatis menjadi pemegang semua baris yang bermasalah. Kalimat pendek seperti itu di bagian atas tabel membuat orang lebih berani mengisi dengan jujur.') },
      { id: 'tanda', title: 'Jawaban yang terdengar benar', body:
        p('Waspadai isian yang lancar diketik dan sulit ditagih:') +
        table(['Yang tertulis', 'Uji dengan bertanya', 'Kalau tidak bisa dijawab'],
          ['Komunitas', 'Siapa yang merilis versi terakhir?', 'Tulis “kita”'],
          ['Pembuatnya', 'Kapan ia terakhir membalas?', 'Tulis tanggalnya'],
          ['Perusahaan X', 'Di mana janji dukungannya tertulis?', 'Tulis “belum pasti”'],
          ['Vendor', 'Apakah kontraknya mencakup ini?', 'Tanyakan ke pemegang kontrak']) +
        p('“Belum pasti” adalah isian yang sah untuk sementara. Ia berbeda dari sel kosong karena mengakui bahwa seseorang sudah melihat dan belum menemukan jawabannya.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah mengetik “kita”', body:
        ol(`${b('Jangan mencari pengganti dulu.')} Dorongan membuka daftar pustaka alternatif akan memakan sisa soremu.`,
          `${b('Catat apa yang disentuhnya.')} Pembaca timbangan menerima angka berat dari alat, lalu mengubahnya menjadi saldo warga. Artinya ia menyentuh uang.`,
          `${b('Catat apa yang terjadi kalau ia berhenti.')} Petugas mengetik berat secara manual. Merepotkan, dan layanan tetap berjalan.`,
          `${b('Tulis satu nama untuk langkah berikutnya.')} Langkahnya cukup kecil: membaca kodenya selama satu jam dan melaporkan apakah tim sanggup memahaminya.`) +
        p('Dengan empat catatan itu, “kita” berubah dari pengakuan yang menekan menjadi awal pekerjaan yang ukurannya diketahui. Pustaka pembaca timbangan mungkin ternyata hanya dua ratus baris dan sangat bisa dirawat.') +
        p('Bandingkan dengan yang terjadi kalau kamu langsung mencari pengganti. Setengah jam kemudian ada delapan tab terbuka, dua pustaka yang tampak menarik, dan belum ada satu pun yang tahu apakah pembaca timbangan itu mendesak. Catatan tentang data dan akibatnya harus datang lebih dulu, karena dari sanalah kamu tahu pengganti seperti apa yang dibutuhkan.') },
      { id: 'cerita', title: 'Menyampaikannya ke orang lain', body:
        chat('Saat tabelnya dibagikan', 'Sampaikan jumlah yang baik juga. Kabar tiga belas pustaka sehat adalah bagian dari hasilnya.',
          { who: 'Kamu', text: 'Dari 14 pustaka, 13 jelas perawatnya. Satu tidak punya: pembaca timbangan. Artinya kalau rusak, kita yang memperbaiki.', me: true },
          { who: 'Koordinator', text: 'Gawat tidak?' },
          { who: 'Kamu', text: 'Belum. Kalau berhenti, petugas bisa mengetik manual. Aku minta satu jam hari Rabu untuk membaca kodenya, lalu kuberi pilihan.', me: true }) +
        p('Pertanyaan “gawat tidak?” hampir pasti muncul. Siapkan jawabannya dari catatan ketiga. Orang yang tidak membaca kode tetap bisa menilai risiko kalau akibatnya disebut dalam bahasa pekerjaan mereka.') +
        p('Kalau tidak ada yang menanyakan apa pun setelah tabelnya dibagikan, jangan anggap semua setuju. Sebut satu baris itu secara langsung dalam percakapan berikutnya. Tabel mudah diberi jempol tanpa dibuka, sedangkan pertanyaan “boleh aku pakai satu jam untuk ini?” membutuhkan jawaban.') },
      { id: 'banyak', title: 'Kalau terlalu banyak sel yang macet', body:
        p('Pada proyek lama, separuh kolomnya bisa berakhir dengan kata yang sama. Jangan mencoba menyelesaikan semuanya. Tandai baris yang menyentuh uang, data pribadi, atau berkas dari luar, lalu tutup dulu tabelnya untuk hari ini.',
          'Kalau yang terjadi sebaliknya dan tidak ada satu sel pun yang membuatmu berhenti, periksa beberapa isian secara acak. Mungkin pustakamu memang terpilih dengan baik. Mungkin juga kata “komunitas” muncul lebih sering daripada seharusnya.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w36-21-selesai-atau-ditinggalkan',
    title: 'Pustaka yang Selesai dan Pustaka yang Ditinggalkan',
    excerpt: 'Dua pustaka bisa punya tanggal rilis yang sama tuanya dengan arti yang berlawanan. Pembedanya tampak pada apa yang terjadi ketika seseorang bertanya.',
    tags: ['Dependensi', 'Pengambilan keputusan'],
    lead: 'Palu di kotak perkakas kakekmu tidak pernah mendapat versi baru, dan tidak ada yang menyebutnya terbengkalai. Perangkat lunak juga bisa sampai di titik itu, walaupun kita jarang memercayainya.',
    sections: [
      { id: 'prinsip', title: 'Diam bisa berarti dua hal', body:
        p('Pustaka yang lama tidak dirilis ulang sedang diam. Diam karena tidak ada lagi yang perlu dikerjakan, atau diam karena tidak ada lagi yang mengerjakan. Dari luar keduanya menunjukkan tanggal yang sama.',
          `Prinsipnya: ${b('untuk menilai diamnya sebuah pustaka, lihat apa yang terjadi ketika ada yang bertanya.')} Pustaka yang selesai tetap menjawab. Pustaka yang ditinggalkan membiarkan pertanyaannya menggantung.`) +
        vs('Tanggal sama, arti berbeda', 'Selesai', 'Ditinggalkan',
          ['Tugasnya sempit dan tuntas', 'Tugasnya masih punya lubang'],
          ['Laporan sedikit, hampir semua ditutup', 'Laporan menumpuk'],
          ['Pertanyaan dijawab, walau pelan', 'Pertanyaan dijawab sesama pemakai'],
          ['README menyebut sudah stabil', 'README menyebut rencana yang tidak datang']) +
        p('Perbedaan itu penting karena tindakannya berlawanan. Mengganti pustaka yang sudah selesai membuang waktu dan mungkin menambah bug baru. Membiarkan pustaka yang ditinggalkan membuatmu menunggu orang yang tidak akan datang. Menebak dari tanggal saja berarti melempar koin di antara dua kesalahan itu.') },
      { id: 'bisa', title: 'Kapan pustaka bisa benar-benar selesai', body:
        p('Tidak semua pustaka punya kesempatan itu. Ada tiga syarat yang biasanya hadir bersama:') +
        ul(`${b('Tugasnya bisa ditulis dalam satu kalimat.')} Mengubah nama warna menjadi kode, menghitung angka pemeriksa pada nomor kartu, mengurutkan teks dengan aturan tertentu.`,
          `${b('Aturannya tidak berubah.')} Cara menghitung angka pemeriksa sama saja sejak dulu. Tampilan peramban, sistem ponsel, dan tarif pajak sebaliknya terus bergerak.`,
          `${b('Ia hampir tidak bergantung pada yang lain.')} Pustaka yang membawa dua puluh pustaka lain tidak bisa diam, karena isinya ikut menua.`) +
        p('Bandingkan dengan pustaka peta untuk aplikasi pelacak bus sekolah. Penyedia petanya mengubah aturan, perambannya berganti versi, dan perangkatnya makin beragam. Pustaka seperti itu tidak akan pernah selesai. Kalau ia diam dua tahun, kemungkinan besar sudah ditinggalkan.') +
        p('Kalau hanya dua syarat yang terpenuhi, anggap pustakanya belum selesai.') },
      { id: 'lain', title: 'Resep lama dan papan jadwal', body:
        p('Resep rendang di buku tulis nenek tidak diperbarui selama tiga puluh tahun. Tidak ada yang kurang. Bahannya sama, apinya sama, dan kalau kamu bingung dengan takarannya, masih ada bibi yang bisa ditelepon.',
          'Papan jadwal kereta yang tidak diperbarui selama tiga puluh hari sudah berbahaya. Dunia yang digambarkannya bergerak setiap pekan. Umurnya jauh lebih muda daripada resep tadi, dan kamu justru tidak boleh memercayainya.',
          'Jadi umur baru bermakna setelah dibandingkan dengan kecepatan perubahan hal yang diurusnya. Pertanyaan yang tepat untuk pustaka adalah: seberapa cepat dunia di sekitarnya bergerak?') +
        p('Dari sini kamu juga bisa membaca pustaka gabungan, yang sebagian isinya resep dan sebagian jadwal. Pustaka mata uang, misalnya, punya cara membulatkan yang hampir tidak berubah dan daftar kode negara yang sesekali diperbarui. Kalau aplikasimu hanya memakai bagian pembulatannya, umur tuanya tidak terlalu mengganggu. Kalau kamu memakai daftarnya, tanggal terakhir diperbarui menjadi penting.') },
      { id: 'uji', title: 'Uji kecil untuk membedakannya', body:
        p('Kamu bisa memutuskan dengan cukup yakin dalam beberapa menit:') +
        fig('Dua pertanyaan berurutan', 'Pertanyaan pertama tentang dunianya, yang kedua tentang orangnya.',
          row(ask('Dunia yang diurusnya sering berubah?'), arr('tidak'), ask('Pertanyaan masih dijawab?'), arr('ya'), node('Selesai', 'pakai, tengok setahun sekali', true)),
          row(node('Kalau dunianya bergerak', 'diam dua tahun patut dicurigai'), node('Kalau tidak ada yang menjawab', 'perlakukan sebagai milikmu'))) +
        p('Ada satu trik tambahan. Cari laporan yang ditutup, jangan hanya yang terbuka. Perawat pustaka yang selesai biasanya pernah menolak permintaan fitur dengan sopan: “Terima kasih, tetapi ini di luar tujuan pustaka ini.” Penolakan seperti itu tanda kesehatan yang bagus. Ada orang yang tahu kapan harus berhenti.') },
      { id: 'retak', title: 'Di mana pembedaan ini kabur', body:
        table(['Keadaan', 'Yang membingungkan', 'Sikap yang aman'],
          ['Tidak ada pertanyaan sama sekali', 'Tidak ada yang bisa dilihat jawabannya', 'Baca kodenya; kalau kecil, kamu sanggup menilainya'],
          ['Selesai, lalu bahasanya berubah', 'Pustakanya benar, lingkungannya bergeser', 'Jalankan tesnya di versi baru'],
          ['Selesai, tetapi mengurai berkas dari luar', 'Celah bisa ditemukan kapan saja', 'Tetap butuh perawat yang menjawab']) +
        p('Baris terakhir perlu dicatat. Pustaka yang mengolah masukan dari orang asing sebaiknya tidak pernah kamu anggap benar-benar selesai. Orang terus menemukan cara baru untuk mengejutkannya.') },
      { id: 'pakai', title: 'Akibatnya bagi daftarmu', body:
        p('Pembedaan ini menghemat tenaga dua arah. Kamu berhenti mengganti pustaka tua yang tidak bermasalah, dan berhenti membela pustaka mati dengan alasan “itu sudah stabil”.') +
        quote('“Pustaka angka terbilang: rilis terakhir empat tahun lalu, tugasnya tuntas, perawat menjawab bulan ini. Status: selesai. Cek lagi tahun depan.”') +
        p('Satu catatan seperti itu juga menolong rekan yang kelak melihat tanggalnya, terkejut, dan hendak menggantinya di hari Jumat sore. Ia akan membaca bahwa kamu sudah menengok, sudah menilai, dan tahu alasan pustaka itu dibiarkan diam.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w36-22-baru-dirilis-belum-tentu-aman',
    title: '“Baru Dirilis Bulan Lalu, Berarti Aman”',
    excerpt: 'Nomor versi yang segar bisa berisi perbaikan besar atau satu huruf di dokumentasi. Buka catatan rilisnya, lalu hitung berapa orang yang memegang kuncinya.',
    tags: ['Dependensi', 'Rilis'],
    lead: 'Cat baru di pagar rumah memberi kesan ada penghuninya. Bisa juga pagar itu dicat karena rumahnya mau dijual. Kamu harus melihat lebih dekat daripada warna catnya.',
    sections: [
      { id: 'terasa', title: 'Kenapa kesegaran terasa meyakinkan', body:
        p('Tanggal adalah satu-satunya tanda yang bisa dibandingkan dalam sekejap. Dua pustaka tampak setara, yang satu dirilis bulan lalu dan yang lain tahun lalu, maka yang pertama terasa lebih aman. Halaman hasil pencarian paket mendukung kebiasaan ini dengan menaruh tanggalnya di tempat mencolok.',
          'Kesimpulan itu juga tidak sepenuhnya bodoh. Rilis membutuhkan manusia yang masuk, mengubah sesuatu, dan menerbitkannya. Jadi memang ada orang yang hadir pada hari itu. Yang belum kamu ketahui adalah untuk apa ia hadir, dan apakah ia akan hadir lagi ketika kamu membutuhkannya.') },
      { id: 'isi', title: 'Isi yang bisa tersembunyi di balik versi baru', body:
        table(['Catatan rilisnya menyebut', 'Yang bisa kamu simpulkan'],
          ['Memperbaiki salah ketik di dokumentasi', 'Ada yang mampir. Belum tentu ada yang merawat.'],
          ['Menaikkan versi alat bantu', 'Mungkin dikerjakan robot, digabungkan sekali klik.'],
          ['Memperbaiki tiga laporan bug pemakai', 'Ada yang mendengarkan.'],
          ['Menutup celah, dengan versi yang terkena', 'Ada proses keamanan yang berjalan.'],
          ['Tidak ada catatan', 'Bandingkan kodenya, atau tanyakan.']) +
        p('Satu jenis lagi perlu disebut dengan hati-hati. Pustaka lama yang tiba-tiba terbit lagi setelah bertahun-tahun, oleh akun yang belum pernah merilis, patut diperiksa sebelum dipasang. Kebanyakan karena perawat baru yang baik hati mengambil alih. Sesekali karena akunnya diambil orang. Baca perubahannya, dan jangan terburu-buru menjadi pemakai pertama.') +
        p('Kalau catatan rilisnya kosong, halaman repositori biasanya menyediakan perbandingan antara dua versi. Kamu tidak perlu memahami setiap baris. Lihat berkas mana yang berubah. Bila semuanya dokumentasi, pertanyaanmu sudah terjawab. Bila ada berkas tes yang ikut berubah bersama kodenya, itu petunjuk bahwa seseorang memperbaiki perilaku dan memastikan perbaikannya bertahan.') },
      { id: 'kunci', title: 'Berapa orang yang memegang kunci', body:
        p('Setelah isi rilisnya, lihat siapa yang berhak menerbitkan. Halaman paket di registri biasanya mencantumkan akun-akunnya. Kalau hanya satu, umur pustaka itu sama dengan kesediaan satu orang.',
          'Itu tidak selalu buruk. Satu orang yang konsisten bisa lebih baik daripada delapan nama yang semuanya sudah pergi. Namun risikonya berbeda bentuk. Kalau ia sakit atau kehilangan akses ke akunnya, tidak ada yang bisa menerbitkan perbaikan walaupun perbaikannya sudah tertulis.') +
        dots('Kekuatan tanda, dari lemah ke kuat', 'Titik menggambarkan seberapa jauh tanda itu bisa dipercaya, tanpa pengukuran.',
          ['Tanggal rilis baru', 2, 'Seseorang hadir pada satu hari.'],
          ['Isi rilis menjawab laporan', 4, 'Seseorang mendengarkan.'],
          ['Lebih dari satu perilis aktif', 4, 'Ada cadangan kalau satu orang pergi.'],
          ['Riwayat menutup celah', 5, 'Kemampuannya sudah pernah terbukti.']) },
      { id: 'harga', title: 'Harga dari penilaian sekilas', body:
        p('Tim aplikasi pemesanan katering memilih pustaka pengatur ulang jadwal karena “baru dirilis tiga minggu lalu”, mengalahkan pesaingnya yang terakhir terbit delapan bulan sebelumnya. Rilis tiga minggu itu ternyata mengganti gambar di dokumentasi.',
          'Beberapa bulan kemudian mereka menemukan pesanan harian terlewat ketika tanggalnya jatuh di akhir bulan. Laporannya sudah ada sejak dua tahun lalu, lengkap dengan perbaikan yang diusulkan. Pustaka pesaing yang mereka tolak telah menangani hal yang sama, dan sengaja jarang dirilis karena perubahannya dikumpulkan dan diuji dulu.',
          'Kekeliruannya hanya butuh dua menit untuk dicegah. Catatan rilisnya terbuka sejak awal, hanya tidak dibaca.') +
        p('Perhatikan bahwa tim katering tidak malas. Mereka membandingkan dua pilihan dan memakai angka yang terlihat objektif. Hanya saja angkanya menjawab pertanyaan “kapan terakhir ada kegiatan”, sedangkan yang mereka perlukan adalah “siapa yang akan membetulkan jadwal akhir bulan”.') },
      { id: 'ganti', title: 'Cara melihat yang lebih baik', body:
        p(`Kalimat penggantinya: ${b('rilis memberi tahu bahwa ada yang datang, isinya memberi tahu apa yang ia kerjakan.')} Untuk memeriksanya, baca tiga rilis terakhir, jangan hanya satu.`) +
        ol('Buka catatan perubahan dan baca tiga entri teratas.',
          'Tandai apakah masing-masing menjawab kebutuhan pemakai atau hanya merapikan.',
          'Lihat akun yang menerbitkannya. Sama atau berbeda?',
          'Cari satu laporan serius setahun terakhir dan lihat berapa lama sampai masuk ke rilis.') +
        p('Langkah keempat paling bercerita. Ia menunjukkan bagaimana pustaka itu bersikap pada hari yang buruk, dan hari seperti itulah yang sedang kamu persiapkan.') },
      { id: 'benar', title: 'Saat rilis baru memang kabar baik', body:
        p('Rilis segar yang memuat perbaikan nyata, diterbitkan secara teratur oleh lebih dari satu orang, memang alasan kuat untuk percaya. Pada pustaka yang mengikuti dunia yang cepat berubah, seperti pembayaran, sistem ponsel, atau peramban, kesegaran bahkan syarat minimal.',
          'Memakai versi terbaru dari pustaka yang dirawat juga kebiasaan sehat, karena di sanalah perbaikan celah biasanya mendarat lebih dulu. Banyak tim memberi jeda beberapa hari untuk versi yang benar-benar baru, kecuali perbaikan keamanan yang mendesak. Jeda itu memberi waktu bagi masalah awal untuk ketahuan.',
          'Jadi tanggalnya tetap layak dilihat. Biarkan ia membuka percakapan, lalu serahkan keputusan kepada isi rilis dan orang-orang yang menerbitkannya.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w36-23-tabel-kesehatan-lima-kolom',
    title: 'Tabel Lima Kolom untuk Menilai Semua Pustakamu',
    excerpt: 'Satu baris per pustaka, lima kolom, satu jam kerja. Panduan mengisi tabel kesehatan dari nol sampai menghasilkan urutan pekerjaan yang bisa dijadwalkan.',
    tags: ['Dependensi', 'Template'],
    lead: 'Spreadsheet jarang disebut sebagai alat keamanan. Untuk pekerjaan ini ia yang terbaik: semua orang bisa membukanya, dan sel yang kosong langsung terlihat.',
    sections: [
      { id: 'kolom', title: 'Lima kolomnya', body:
        table(['Kolom', 'Isi dengan', 'Lama per baris'],
          ['1. Dipakai untuk apa?', 'Satu kalimat dalam bahasa pengguna', 'Beberapa detik'],
          ['2. Menyentuh data pengguna?', 'Ya atau tidak, dan data apa', 'Beberapa detik'],
          ['3. Laporan terakhir dijawab perawat', 'Bulan dan tahun', 'Satu sampai dua menit'],
          ['4. Berapa orang bisa merilis?', 'Angka', 'Setengah menit'],
          ['5. Kalau rusak besok, siapa?', 'Nama tim, orang, atau “kita”', 'Setelah kolom 3 dan 4']) +
        p('Urutannya disengaja. Dua kolom pertama tentang aplikasimu dan bisa dijawab tanpa membuka peramban. Dua berikutnya tentang pustakanya. Kolom kelima adalah kesimpulan, jadi jangan diisi lebih dulu.',
          'Tahan keinginan menambah kolom ukuran berkas, jumlah bintang, atau nomor versi. Setiap kolom tambahan memperbesar kemungkinan tabelnya berhenti di baris keenam.') },
      { id: 'isi', title: 'Mengisi contoh: aplikasi sewa mobil', body:
        p('Kita pakai aplikasi penyewaan mobil dengan dua belas pustaka yang dipilih langsung. Ambil nama-namanya dari berkas daftar pustaka, dan lewati yang ikut terbawa. Yang terbawa jumlahnya terlalu banyak untuk diperiksa dengan tangan dan lebih cocok dijaga pemindai otomatis.',
          'Isi kolom satu dan dua untuk semua baris dulu, kira-kira sepuluh menit. Inilah tahap yang sering menemukan sesuatu lebih awal: ada pustaka yang tidak seorang pun tahu gunanya. Tandai, dan periksa apakah ia masih dipanggil.') +
        table(['Pustaka untuk', 'Data', 'Dijawab', 'Perilis', 'Kalau rusak'],
          ['Tampilan layar', 'Tidak', 'Bulan ini', '9', 'Tim pembuatnya'],
          ['Baca foto SIM', 'Ya, identitas', '16 bulan lalu', '1', 'Kita'],
          ['Peta penjemputan', 'Ya, lokasi', 'Bulan lalu', '4', 'Perusahaan peta'],
          ['Pilihan tanggal', 'Tidak', '2 tahun lalu', '1', 'Kita'],
          ['Tanda tangan digital', 'Ya, identitas', 'Minggu lalu', '2', 'Dua perawatnya']) +
        p('Lima dari dua belas baris ditampilkan di sini, dengan isian contoh. Dua di antaranya berakhir dengan “kita”.') },
      { id: 'saring', title: 'Menyaring sampai tersisa pekerjaan', body:
        p('Tabel penuh belum memberi tahu apa yang harus dikerjakan. Saring dengan dua syarat: kolom kelima berisi “kita”, dan kolom kedua berisi “ya”.') +
        halve('Dari dua belas menjadi satu', 'Angka contoh. Saringan ini yang mengubah kekhawatiran menjadi tiket.',
          [12, 'Semua pustaka yang dipilih langsung'], [5, 'Perawatnya satu orang atau tidak jelas'], [2, 'Jawabannya “kita”'], [1, 'Menyentuh data pengguna: pembaca foto SIM']) +
        p('Pembaca foto SIM menerima gambar dari orang luar, mengolah data identitas, dan tidak punya perawat. Itu pekerjaan pertama. Pilihan tanggal juga tidak dirawat, tetapi akibatnya hanya tampilan. Ia masuk daftar tunggu dengan tenang.') +
        p('Kalau saringannya menyisakan lebih dari tiga baris, tambahkan satu pertanyaan: apakah masukannya datang dari orang luar atau dari staf sendiri? Yang dari luar didahulukan. Kalau saringannya menyisakan nol, jangan mencari-cari masalah. Tulis tanggal pemeriksaannya, simpan tabelnya, dan kembali bekerja dengan perasaan yang lebih ringan.') },
      { id: 'tiket', title: 'Mengubah baris menjadi tiket', body:
        anatomy('Tiket dari satu baris tabel', 'Semua bahannya sudah ada di tabel. Kamu hanya menambahkan nama dan batas waktu.',
          ['Pembaca foto SIM tidak punya perawat sejak 16 bulan.', 'Keadaan dan bukti, dari kolom 3 dan 5.'],
          ['Ia memproses foto identitas penyewa.', 'Alasan kenapa ini didahulukan, dari kolom 2.'],
          ['Nilai tiga pilihan sebelum tanggal 15:', 'Batas waktu untuk menilai, belum untuk mengganti.'],
          ['buang, ganti, atau rawat sendiri.', 'Bentuk hasil yang diharapkan.']) +
        p('Mintalah penilaian lebih dulu. Tiket “ganti pustaka pembaca SIM” akan ditaksir dengan angka besar dan ditunda. Tiket “nilai pilihannya, satu hari” hampir selalu bisa masuk jadwal.') },
      { id: 'jaga', title: 'Supaya tabelnya tidak ikut ditinggalkan', body:
        p('Tabel ini punya nasib yang sama dengan pustaka: ia bisa kehilangan perawat. Tulis nama satu pemegang dan tanggal pemeriksaan berikutnya di baris paling atas. Sambungkan pengisiannya ke kegiatan yang sudah ada, misalnya setiap awal semester atau sesudah rilis besar.',
          `Jadikan juga penambahan pustaka baru sebagai pemicu. Siapa pun yang menambah satu baris di daftar pustaka ikut menambah satu baris di tabel. Kalau tabelnya disimpan bersama kode, misalnya sebagai ${c('docs/pustaka.md')}, keduanya bisa ditinjau dalam satu perubahan.`) +
        checks('Tabelmu siap dipakai kalau',
          'Setiap pustaka pilihan langsung punya satu baris.',
          'Kolom ketiga berisi tanggal balasan manusia.',
          'Tidak ada sel kelima yang berisi “komunitas”.',
          'Baris “kita” yang menyentuh data sudah ditandai.',
          'Baris teratas punya tiket dengan nama dan tanggal.',
          'Ada tanggal pemeriksaan berikutnya.') },
      { id: 'batas', title: 'Kalau waktumu hanya lima belas menit', body:
        p('Isi kolom satu dan dua saja, lalu periksa kolom tiga untuk tiga baris yang menyentuh data pengguna. Tabelmu tidak lengkap, dan bagian yang paling berisiko sudah terlihat. Sisanya bisa diisi orang lain besok.',
          'Untuk proyek pribadi dengan empat pustaka, tabel bahkan tidak diperlukan. Buka empat halaman, lihat balasan terakhirnya, selesai.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w36-24-tanda-pertama-yang-kamu-lihat',
    title: 'Tanda Apa yang Pertama Kali Kamu Percaya?',
    excerpt: 'Bintang, dokumentasi rapi, atau nada balasan pembuatnya. Kenali kebiasaanmu menilai pustaka, titik butanya, dan satu tanda kedua untuk melengkapinya.',
    tags: ['Refleksi', 'Pengambilan keputusan'],
    lead: 'Bayangkan kamu membuka halaman pustaka yang belum pernah kamu lihat. Ke mana matamu bergerak dalam tiga detik pertama? Jawabannya membentuk lebih banyak keputusanmu daripada yang kamu kira.',
    sections: [
      { id: 'amati', title: 'Amati dirimu sebentar', body:
        p('Lakukan ini sungguhan. Cari pustaka untuk kebutuhan kecil, misalnya pembuat kode batang untuk kartu anggota pusat kebugaran. Buka tiga halaman hasilnya bergantian dan perhatikan apa yang membuatmu condong ke salah satunya.',
          'Tulis alasan pertama yang muncul, sebelum kamu sempat merapikannya. “Halamannya kelihatan niat” adalah jawaban yang bagus karena jujur. Alasan yang lebih terhormat biasanya disusun belakangan untuk membenarkan pilihan yang sudah terjadi.') },
      { id: 'jenis', title: 'Kebiasaan yang umum dan titik butanya', body:
        table(['Yang pertama dilihat', 'Yang kamu tangkap', 'Yang mungkin terlewat'],
          ['Jumlah bintang', 'Pernah menarik banyak orang', 'Apakah masih dirawat sekarang'],
          ['Dokumentasi', 'Pembuatnya peduli pada pemakai', 'Kode dan laporannya mungkin tertinggal'],
          ['Laporan bug', 'Cara mereka memperlakukan orang', 'Pustaka baru yang laporannya belum ada'],
          ['Tanggal rilis', 'Ada kegiatan', 'Isi kegiatannya'],
          ['Contoh kode', 'Mudah dipakai hari ini', 'Sulit atau mudahnya dicabut nanti'],
          ['Rekomendasi teman', 'Terbukti di satu tempat', 'Kebutuhan temanmu berbeda']) +
        p('Tidak ada baris yang salah. Setiap tanda menjawab satu pertanyaan dengan baik dan membisu soal pertanyaan lain. Masalah muncul ketika tanda favoritmu selalu sama, sehingga titik butanya juga selalu sama.') +
        p('Coba hitung juga berapa tanda yang kamu lihat dalam kejadian terakhir. Kalau hanya satu, keputusanmu bergantung sepenuhnya pada kekuatan tanda itu. Dua tanda yang menjawab hal berbeda, misalnya dokumentasi dan balasan terbaru, sudah jauh lebih kokoh. Lima tanda yang semuanya mengukur ketenaran tetap saja satu tanda yang diulang.') },
      { id: 'tanya', title: 'Tiga pertanyaan tentang masa lalu', body:
        ol(`${b('Pustaka mana yang pernah menipumu?')} Yang tampak sehat, lalu ternyata tidak. Tanda apa yang waktu itu meyakinkanmu?`,
          `${b('Pustaka mana yang hampir kamu lewatkan, padahal bagus?')} Mungkin halamannya jelek atau bintangnya sedikit. Apa yang akhirnya membuatmu mencobanya?`,
          `${b('Siapa yang pilihannya kamu percaya, dan apa yang ia lihat?')} Kalau kamu belum tahu, tanyakan. Orang senang menjelaskan caranya memilih.`) +
        p('Pertanyaan pertama biasanya menghasilkan cerita yang paling jelas. Perhatikan polanya. Kalau dua kali kamu terkecoh oleh dokumentasi yang indah, kamu baru saja menemukan titik butamu.') },
      { id: 'baca', title: 'Membaca jawabanmu', body:
        ul(`${b('Kamu tertarik pada tampilan.')} Kamu menghargai kerapian, dan itu petunjuk yang lumayan. Tambahkan pemeriksaan laporan terbaru sebelum memutuskan.`,
          `${b('Kamu tertarik pada angka.')} Kamu ingin keputusan yang bisa dijelaskan. Tambahkan satu angka lagi: berapa orang yang merilis versi tahun ini.`,
          `${b('Kamu langsung ke laporan bug.')} Kebiasaan yang kuat. Berhati-hatilah agar tidak menolak pustaka hanya karena laporannya banyak. Pustaka besar memang menerima banyak laporan. Lihat yang dijawab.`,
          `${b('Kamu mengikuti orang lain.')} Hemat waktu, asal kamu bertanya kapan mereka memilihnya. Rekomendasi juga bisa kedaluwarsa.`) +
        hub('Tanda utama dan pelengkapnya', 'Letakkan tanda favoritmu di tengah, lalu pilih satu pelengkap yang menjawab hal berbeda.', 'Tandamu', 'yang pertama kamu lihat',
          ['Orang', 'siapa menjawab dan kapan'], ['Kunci', 'berapa yang bisa merilis'], ['Isi rilis', 'apa yang diperbaiki'], ['Jalan keluar', 'mudahkah dicabut']) +
        p('Tanyakan hal yang sama kepada satu rekan, tanpa memberi tahu jawabanmu lebih dulu. Kalau tanda kalian berbeda, itu keuntungan. Kalian bisa saling memeriksa pilihan dan menangkap hal yang lolos dari salah satunya. Kalau tandanya sama persis, seluruh tim mungkin memiliki titik buta yang sama.') },
      { id: 'nada', title: 'Satu tanda yang sering diremehkan', body:
        p('Cobalah membaca tiga balasan perawat terakhir hanya untuk nadanya. Apakah ia bertanya balik untuk memahami? Apakah ia bisa berkata “ini di luar rencana kami” tanpa merendahkan? Apakah ia mengakui kesalahan?',
          'Nada tidak menjamin apa pun, dan orang ramah juga bisa pergi. Tetapi dari sana kamu mendapat gambaran seperti apa rasanya berada di sisi lain ketika kamu yang melapor. Balasan pendek juga tidak perlu dibaca sebagai kasar. Banyak perawat menulis dalam bahasa kedua, sesudah pekerjaan utamanya selesai.') +
        chat('Balasan yang memberi rasa tenang', 'Ia belum menjanjikan apa-apa, tetapi pemakainya tahu harus menunggu apa.',
          { who: 'Pemakai', text: 'Kode batangnya tidak terbaca di alat kasir lama.' },
          { who: 'Perawat', text: 'Bisa kirim contoh gambarnya? Kalau lebarnya kurang, ada pengaturannya. Kalau bukan itu, saya cek akhir pekan ini.' }) },
      { id: 'langkah', title: 'Satu langkah: tentukan tanda kedua', body:
        p('Kamu tidak perlu membuang kebiasaan lamamu. Biarkan mata bergerak ke tanda favorit, lalu tambahkan satu tanda kedua yang wajib kamu lihat sebelum memasang. Pilih yang menutup titik buta dari jawabanmu tadi.',
          'Tulis dalam satu kalimat dan tempel di tempat yang terlihat, misalnya: “Setelah melihat dokumentasi, aku membuka laporan terbaru dan mencari balasan perawat.”',
          'Uji kalimat itu pada tiga pustaka berikutnya. Kalau tanda keduamu sekali saja mengubah pilihan, ia sudah membayar dirinya. Kalau tidak pernah mengubah apa pun, mungkin tanda favoritmu memang sudah menangkap hal yang sama, dan kamu boleh mencari pelengkap lain.') },
    ],
  },
];
