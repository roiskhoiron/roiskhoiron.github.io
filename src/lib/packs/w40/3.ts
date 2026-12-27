import { p, ul, ol, b, table, vs, story, checks, stack, range, node, arr, row, fig, screens, chat, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w40-13-ditulis-diuji-dirilis',
    title: 'Ditulis, Diuji, Dirilis: Tiga Titik Bernama Sama',
    excerpt: 'Kata “selesai” bisa menunjuk tiga keadaan yang berjarak berhari-hari. Bahkan rilis pun punya lapisan yang membuat sebagian orang belum melihat apa-apa.',
    tags: ['Rilis', 'Kesepakatan'],
    lead: 'Setelah satu salah paham yang memalukan, wajar kalau kamu bertanya: ini nasib buruk atau sudah lama begini? Jawabannya biasanya tersimpan rapi di riwayat percakapan timmu.',
    sections: [
      { id: 'urut', title: 'Tiga arti yang berbaris', body:
        p('Ambil aplikasi ojek kampung yang sedang menambah fitur titip belanja. Telusuri percakapan timnya, dan kata “selesai” akan muncul di tiga tempat yang berbeda. Pengembang menulisnya ketika kode sudah digabungkan. Penguji menulisnya ketika semua skenario lolos. Orang produk menulisnya ketika penumpang sudah bisa menitip belanja.') +
        fig('Satu kata di tiga titik', 'Jarak antarkotak bisa beberapa jam, bisa juga berminggu-minggu.',
          row(node('Ditulis', 'Kode digabungkan'), arr('diuji'), node('Diuji', 'Skenario lolos'), arr('dipasang'), node('Dirilis', 'Penumpang bisa memakai', true))) +
        p('Ketiganya berurutan dan semuanya benar. Itu yang membuat perbedaannya licin. Kalau salah satu arti memang keliru, orang akan cepat membetulkannya. Di sini setiap orang bisa menunjuk ke suatu keadaan nyata dan berkata, “Itu yang kumaksud.”') },
      { id: 'jarak', title: 'Yang berbahaya adalah jaraknya', body:
        p('Kalau kode ditulis pagi, diuji siang, dan dipasang sore, siapa pun yang menebak akan benar dalam hitungan jam. Kalau di antaranya ada akhir pekan, antrean pengujian, atau peninjauan toko aplikasi, tebakan yang sama menjadi janji yang meleset.') +
        range('Contoh jarak dari “ditulis” ke “dirilis”', 'Angka contoh untuk satu tim. Kata yang diucapkan tetap sama di setiap baris.', 'hari', 14,
          { name: 'Ubah teks di web', from: 0, to: 1 },
          { name: 'Fitur kecil di aplikasi', from: 2, to: 6 },
          { name: 'Fitur yang menyentuh uang', from: 7, to: 14, note: 'uji lebih panjang' }) +
        p('Karena jaraknya berubah-ubah, kamu tidak bisa mengandalkan pengalaman pekan lalu. Orang yang terbiasa melihat perubahan teks langsung tayang akan memakai dugaan yang sama untuk fitur pembayaran.') +
        p('Akibatnya, tebakan yang salah pun kadang diberi hadiah. Orang mengabari pelanggan terlalu cepat, fiturnya kebetulan terbit satu jam kemudian, dan semua senang. Dari sudut pandangnya, cara itu berhasil. Ia akan mengulanginya dengan yakin sampai bertemu pekerjaan yang jaraknya dua pekan.') },
      { id: 'lapis', title: '“Dirilis” masih bisa dibelah lagi', body:
        p('Sampai di sini mungkin kamu berpikir, baiklah, pakai saja “sudah dirilis” sebagai arti resmi. Sayangnya kata itu juga berlapis, terutama untuk aplikasi ponsel.') +
        stack('Lapisan di balik “sudah rilis”', 'Dibaca dari bawah. Setiap lapisan bertumpu pada yang di bawahnya.',
          { name: 'Dipakai', does: 'Penumpang menemukan dan mencoba fiturnya.', without: 'fitur ada, tidak ada yang tahu.' },
          { name: 'Terpasang', does: 'Ponselnya sudah memakai versi baru.', without: 'layarnya masih yang lama.' },
          { name: 'Tersedia', does: 'Versi baru boleh diunduh kelompok penggunanya.', without: 'tombol perbarui tidak muncul.' },
          { name: 'Disetujui toko', does: 'Peninjauan aplikasi selesai.', without: 'versinya masih menunggu.' }) +
        p('Pengembang biasanya berhenti di “tersedia” dan pulang dengan lega. Penumpang yang belum memperbarui aplikasinya masih melihat halaman lama. Kedua orang itu bisa berdebat dengan jujur tentang apakah titip belanja sudah ada.') },
      { id: 'tegur', title: 'Mengapa menegur satu orang tidak cukup', body:
        p('Setelah melihat riwayatnya, godaan untuk menyalahkan satu orang biasanya reda. Semua orang memakai kata itu, dan semua memakainya menurut titik kerjanya. Menegur orang produk hanya mengubah satu mulut dari banyak mulut.',
          'Melarang kata “selesai” juga terdengar menggoda, tetapi hampir pasti gagal. Kata itu pendek, menyenangkan, dan memberi rasa lega setelah bekerja keras. Orang akan memakainya lagi besok pagi tanpa sadar.',
          'Yang lebih mungkin berhasil adalah membuat titiknya terlihat. Kata “selesai” boleh tetap ada, asalkan pendengarnya bisa langsung tahu ia berdiri di kotak yang mana.') +
        p('Cara membuatnya terlihat pun tidak perlu rumit. Satu keterangan setelah katanya sudah cukup, misalnya “selesai ditulis” atau “selesai diuji”. Tambahan satu kata itu mengubah kabar yang harus ditebak menjadi kabar yang bisa ditindaklanjuti, dan orang yang mengucapkannya tetap boleh merasa lega.') },
      { id: 'sembunyi', title: 'Berminggu-minggu tanpa ketahuan', body:
        p('Bagian yang mungkin paling mengganggu dari penelusuran ini adalah lamanya. Perbedaan itu ada sejak dulu, muncul berkali-kali, dan tidak seorang pun mengangkatnya. Penyebabnya sederhana: selama jaraknya pendek, tidak ada yang terluka.',
          'Salah pahamnya baru tampak ketika ada orang luar yang bertindak. Dalam contoh ini, mungkin seorang pemilik warung sudah menulis “terima titipan lewat aplikasi” di depan tokonya. Orang luar tidak bisa menebak titik mana yang kamu maksud, dan memang tidak wajib menebaknya.') },
      { id: 'pakai', title: 'Memakai temuan ini besok', body:
        p('Mulailah dari pertanyaan yang tepat. Kalau mendengar “selesai”, tanyakan titiknya: ditulis, diuji, atau sudah bisa dipakai? Kalau yang dibicarakan aplikasi ponsel, tambahkan satu lagi: versi berapa yang dibutuhkan pengguna?',
          'Kalau kamu yang mengabarkan ke luar tim, tunggu sampai titik yang bisa disentuh orang luar. Bagi pemilik warung, dua titik pertama tidak berarti apa-apa.',
          'Untuk pekerjaan internal yang langsung tayang begitu digabungkan, tiga titik itu praktis menyatu dan kamu boleh berbicara santai. Pastikan saja semua orang tahu bahwa pekerjaan itu termasuk yang menyatu.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w40-14-mengetik-selesai-di-pencarian',
    title: 'Kamu Mengetik Satu Kata di Kolom Pencarian Tim',
    excerpt: 'Niatnya memastikan kejadian kemarin cuma sial. Ternyata riwayat percakapan memperlihatkan pola lama. Cara membacanya tanpa berubah menjadi penyidik.',
    tags: ['Pengamatan', 'Komunikasi tim'],
    lead: 'Pagi masih sepi. Kejadian semalam belum sepenuhnya hilang dari kepalamu. Kamu membuka percakapan tim, menekan ikon pencarian, dan mengetik satu kata: selesai.',
    sections: [
      { id: 'temuan', title: 'Hasil yang tidak kamu harapkan', body:
        p('Katakan kamu bekerja untuk aplikasi pendaftaran posyandu. Kamu berharap menemukan bahwa kata itu selalu dipakai dengan arti yang sama, sehingga kejadian semalam bisa dicatat sebagai kecelakaan.',
          'Pesan pertama yang muncul milikmu sendiri. Setelahnya, kodenya baru digabungkan. Pesan berikutnya milik penguji. Setelahnya, daftar ujinya baru dicentang. Lalu ada pesan rekan yang mengurus kader posyandu. Setelahnya, kader sudah mendaftarkan balita lewat ponsel.') +
        chat('Tiga pesan dari tiga pekan berbeda', 'Katanya sama. Keadaan di baliknya tidak.',
          { who: 'Kamu', text: 'Form berat badan selesai.', me: true },
          { who: 'Penguji', text: 'Form berat badan selesai ya, aman.' },
          { who: 'Pendamping kader', text: 'Form berat badan selesai, tadi sudah dipakai di dua posyandu.' }) +
        p('Kamu menggulir lebih jauh ke atas dan berharap menemukan pekan yang seragam. Makin jauh kamu menggulir, makin jelas bahwa pekan seperti itu tidak ada.') },
      { id: 'rasa', title: 'Yang biasanya kamu rasakan', body:
        p('Ada dua perasaan yang datang hampir bersamaan. Yang pertama lega, sebab kejadian semalam ternyata tidak sepenuhnya salahmu. Yang kedua gelisah, sebab hal ini sudah lama terjadi dan kamu ikut di dalamnya tanpa sadar.',
          'Kedua perasaan itu bisa mendorongmu ke arah yang kurang berguna. Rasa lega mengajakmu menutup pencarian dan melupakannya. Rasa gelisah mengajakmu mengumpulkan bukti sebanyak mungkin, seolah akan ada persidangan. Tahan keduanya sebentar. Yang kamu pegang sekarang adalah bahan pengamatan.') +
        p('Pengamatan punya nada yang berbeda dari pembuktian. Orang yang membuktikan sudah tahu ke mana ia pergi, sehingga pesan yang tidak cocok ia lewati. Orang yang mengamati justru berhenti di pesan yang tidak cocok, karena di sanalah biasanya ada hal yang belum ia ketahui.') },
      { id: 'cara', title: 'Sepuluh menit yang cukup', body:
        story('Dari kolom pencarian ke satu catatan', 'Batasi waktunya. Penelusuran seperti ini mudah melebar.',
          { at: 'Menit 0–2', title: 'Ambil sepuluh pesan', text: 'Yang terbaru saja, tanpa memilih yang menarik.' },
          { at: 'Menit 2–6', title: 'Lihat pesan sesudahnya', text: 'Apa yang terjadi setelah kata itu ditulis?' },
          { at: 'Menit 6–8', title: 'Tandai titiknya', text: 'Ditulis, diuji, atau dipakai orang.', tag: 'pola mulai tampak', mood: 'up' },
          { at: 'Menit 8–10', title: 'Tulis satu kalimat', text: '“Dari sepuluh pesan, artinya tiga macam.”', mood: 'up' }) +
        p('Langkah kedua paling penting. Arti sebuah kata tidak terlihat dari pesannya. Ia terlihat dari kejadian setelahnya, misalnya penguji yang baru mulai bertanya atau kader yang mengirim foto.') +
        p('Kalau sebuah pesan tidak punya kelanjutan sama sekali, beri tanda tanya dan lanjutkan. Jangan menelusurinya sampai ke riwayat kode. Kamu sedang mencari pola kasar, dan pola itu tetap terlihat walaupun satu dua barisnya kosong.') },
      { id: 'jebakan', title: 'Godaan yang muncul saat menggulir', body:
        ul('Mencatat nama. Begitu ada kolom nama, catatanmu berubah menjadi daftar tersangka dan tidak bisa lagi dibagikan.',
          'Memilih contoh yang paling parah. Sepuluh pesan berurutan lebih jujur daripada tiga pesan yang dramatis.',
          'Membaca percakapan lain yang kebetulan lewat. Kamu mencari satu kata, jadi berhentilah di situ.',
          'Langsung menulis usulan aturan. Kamu belum tahu arti mana yang dianggap wajar oleh orang lain.') +
        p('Pastikan juga kamu hanya membuka ruang percakapan yang memang kamu ikuti. Pengamatan ini tentang bahasa bersama, jadi percakapan pribadi tidak punya tempat di dalamnya.') },
      { id: 'bagikan', title: 'Membawanya ke orang lain', body:
        p('Setelah punya satu kalimat, kamu bisa menyimpannya atau menyampaikannya. Kalau memilih menyampaikan, awali dengan pesanmu sendiri. “Aku menulis selesai tiga kali bulan ini, dan ketiganya baru kode yang digabungkan. Kalian membacanya sebagai apa?”',
          'Dengan memakai contoh milikmu, kamu menanggung sedikit rasa malunya lebih dulu. Orang lain biasanya menyusul dengan contoh mereka sendiri, dan suasananya lebih mirip penemuan bersama.',
          'Pilih saat yang tenang. Membawa temuan ini tepat setelah insiden akan terdengar seperti mencari kambing hitam. Sehari kemudian, orang sudah bisa tertawa sedikit.') +
        p('Siapkan juga diri untuk tanggapan yang datar. Mungkin ada yang berkata, “Ya memang begitu dari dulu.” Tidak apa-apa. Kamu tidak perlu memenangkan persetujuan hari itu. Simpan kalimatmu, dan ketika kata itu menimbulkan kebingungan lagi, orang akan ingat bahwa kamu pernah menunjukkannya dengan cara yang tidak menyudutkan siapa pun.') },
      { id: 'kosong', title: 'Kalau ternyata artinya memang seragam', body:
        p('Bisa jadi sepuluh pesan itu menunjukkan satu arti yang sama, dan kejadian semalam memang pengecualian. Itu juga hasil yang berguna. Kamu tinggal bertanya apa yang berbeda kemarin: orang baru, pekerjaan yang lebih panjang dari biasanya, atau kabar yang diteruskan keluar.',
          'Apa pun hasilnya, tutup jendela pencarian setelah sepuluh menit. Kamu masuk dengan rasa penasaran dan keluar dengan satu kalimat. Untuk pagi yang dimulai dengan sisa kesal semalam, itu perolehan yang bagus.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w40-15-salah-paham-yang-beruntung',
    title: 'Salah Paham yang Selama Ini Ditolong Keberuntungan',
    excerpt: 'Tim bisa berbeda arti berbulan-bulan tanpa satu pun masalah, selama keadaannya ramah. Mengapa “belum pernah bermasalah” adalah bukti yang lemah.',
    tags: ['Risiko', 'Kesepakatan'],
    lead: '“Dari dulu begini dan tidak pernah ada masalah.” Kalimat itu bisa berarti caranya memang baik. Bisa juga berarti keadaannya belum pernah cukup sulit untuk memperlihatkan retaknya.',
    sections: [
      { id: 'prinsip', title: 'Perbedaan yang tidak menimbulkan bunyi', body:
        p('Dua orang janjian “habis asar” di masjid yang sama. Yang satu selalu datang langsung setelah salat, yang lain sekitar setengah lima. Selama bertahun-tahun mereka tetap bertemu, sebab yang datang lebih awal suka mengobrol dengan pengurus. Keduanya yakin mereka sepaham soal waktu.',
          'Suatu hari ada kereta yang harus dikejar. Tiba-tiba selisih setengah jam itu punya akibat, dan kedua orang sama-sama heran mengapa yang lain “berubah”. Tidak ada yang berubah. Kereta itu hanya membuat perbedaan lama terdengar.',
          `Prinsipnya: ${b('sebuah perbedaan arti baru terlihat ketika keadaan menuntut ketepatan yang melebihi selisihnya.')} Sebelum itu ia ada, bekerja, dan diam.`) },
      { id: 'jarak', title: 'Kelonggaran menyembunyikan selisih', body:
        p('Di pekerjaan membuat aplikasi, kelonggaran biasanya berupa jarak waktu yang pendek. Kalau kode yang ditulis pagi sudah bisa dipakai pelanggan sore harinya, orang yang salah mengartikan “selesai” hanya meleset beberapa jam. Kabarnya terlalu cepat sedikit, lalu kenyataan menyusul.',
          'Begitu jaraknya memanjang, misalnya karena antrean pengujian atau peninjauan toko aplikasi, kesalahan yang sama menghasilkan janji palsu selama seminggu.') +
        dots('Kelonggaran yang menutupi beda arti', 'Makin banyak titik, makin lama perbedaan bisa bersembunyi.',
          ['Jarak antartahap pendek', 5, 'Tebakan salah cepat menjadi benar.'],
          ['Satu orang merangkap', 5, 'Tidak ada yang perlu disampaikan.'],
          ['Duduk bersebelahan', 4, 'Selisihnya dibetulkan sambil lalu.'],
          ['Kabar tidak keluar tim', 3, 'Akibatnya hanya dirasakan sendiri.'],
          ['Pelanggan sudah dijanjikan', 0, 'Tidak ada tempat bersembunyi.']) },
      { id: 'bukti', title: 'Mengapa “belum pernah” adalah bukti lemah', body:
        p('Kalau sebuah jembatan hanya pernah dilewati sepeda, kamu belum tahu apakah ia kuat untuk truk. Seribu sepeda yang lewat dengan selamat tidak menjawab pertanyaan itu. Mereka hanya mengulang ujian yang sama.',
          'Begitu pula dengan kesepakatan tim. Pertanyaan yang tepat tentang kebiasaan lama adalah: pernahkah ia diuji oleh keadaan yang akan memperlihatkan perbedaannya? Pernahkah ada jarak panjang, orang baru, atau kabar yang keluar? Kalau belum, catatan bersih kalian lebih banyak bercerita tentang keadaan daripada tentang kesepahaman.',
          'Ini tidak membuat pengalaman menjadi tak berguna. Tim yang sudah melewati rilis yang tertunda, pergantian anggota, dan pelanggan yang marah punya bukti yang jauh lebih kuat. Ujiannya beragam, dan mereka tetap saling mengerti.') +
        p('Jadi ketika seseorang mengusulkan untuk memperjelas sebuah istilah dan dijawab “kita tidak pernah bermasalah”, tanyakan dengan ramah: keadaan sulit apa yang sudah pernah dilewati istilah itu? Kalau ada jawabannya, bagus, kalian punya alasan untuk tenang. Kalau semua orang terdiam, usulan tadi layak didengar.') },
      { id: 'pemicu', title: 'Perubahan yang mematikan keberuntungan', body:
        p('Karena yang berubah adalah keadaan, kamu bisa menebak kapan perbedaan lama akan muncul. Waspadalah ketika salah satu dari ini terjadi.') +
        table(['Yang berubah', 'Kelonggaran yang hilang'],
          ['Ada anggota baru', 'Kebiasaan yang dipelajari diam-diam'],
          ['Sebagian bekerja dari rumah', 'Koreksi sambil lalu di meja sebelah'],
          ['Pelanggan besar pertama', 'Akibat yang tadinya bisa ditelan sendiri'],
          ['Tahap baru, misalnya persetujuan', 'Jarak pendek antara ditulis dan dipakai']) +
        p('Menariknya, tim sering menyalahkan perubahannya. “Sejak ada orang baru, kita jadi sering salah paham.” Kemungkinan besar salah pahamnya sudah ada. Orang baru itu datang tanpa membawa tebakan yang selama ini menutupinya.') },
      { id: 'cari', title: 'Mencari retak sebelum truk lewat', body:
        p('Kamu bisa membuat ujian kecil tanpa menunggu kejadian sungguhan. Ambil satu kata yang sering dipakai dan bayangkan keadaannya memburuk.') +
        ol('Bagaimana kalau jarak antartahapnya dua pekan? Apakah kabarmu masih benar selama itu?',
          'Bagaimana kalau yang membaca adalah orang yang baru masuk kemarin?',
          'Bagaimana kalau kabar ini disalin langsung ke pelanggan, tanpa penjelasanmu?') +
        p('Kalau jawabannya mulai goyah di salah satu pertanyaan, kamu sudah menemukan titik lemahnya di kertas, tempat yang paling murah untuk menemukannya.') +
        p('Untuk janji habis asar tadi, ujiannya cukup satu: “Bagaimana kalau kita harus naik kereta jam lima?” Seketika keduanya akan menyebut angka, dan selisih setengah jam yang bertahun-tahun bersembunyi muncul tanpa ada yang tertinggal di peron.') },
      { id: 'batas', title: 'Tidak semua retak perlu ditambal', body:
        p('Kehati-hatian ini juga punya batas. Setiap tim menyimpan puluhan perbedaan kecil yang tidak akan pernah bertemu keadaan yang mengujinya. Orang yang menyebut “pagi” untuk pukul sepuluh dan orang yang menyebutnya untuk pukul tujuh bisa hidup damai kalau tidak pernah janjian pagi.',
          'Membongkar semuanya akan menghabiskan tenaga dan membuat orang malas berbicara. Pilih perbedaan yang berada di jalur perubahan yang sudah kelihatan. Kalau bulan depan ada orang baru atau pelanggan baru, periksalah kata-kata yang akan mereka dengar pada pekan pertama. Sisanya boleh tetap ditolong keberuntungan.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w40-16-sudah-rilis-belum-tentu-terpasang',
    title: 'Mitos: Sudah Rilis Berarti Semua Orang Sudah Punya',
    excerpt: 'Versi baru yang tersedia di toko aplikasi belum tentu ada di ponsel pengguna. Mengapa versi lama dan baru hidup bersama, dan apa yang perlu disiapkan.',
    tags: ['Rilis', 'Aplikasi mobile'],
    lead: 'Di ponselmu fiturnya sudah ada. Di ponsel rekan satu meja juga ada. Wajar kalau kamu menyimpulkan bahwa semua orang sudah memilikinya, padahal kalian berdua mungkin pengguna yang paling rajin memperbarui.',
    sections: [
      { id: 'asal', title: 'Dari mana keyakinan ini datang', body:
        p('Sebagian datang dari pengalaman dengan web. Di situs web, perubahan yang dipasang di server umumnya langsung diterima pengunjung saat halamannya dimuat ulang. Tidak ada langkah memasang di sisi mereka. Orang yang lama bekerja dengan web membawa kebiasaan itu ke aplikasi ponsel.',
          'Sebagian lagi datang dari kata “rilis” sendiri. Ia terdengar seperti pintu yang dibuka serentak untuk semua orang. Kenyataannya lebih mirip buku pelajaran edisi baru: sudah ada di toko, sementara di tas murid masih edisi lama.') },
      { id: 'jalan', title: 'Perjalanan versi baru sampai ke ponsel', body:
        p('Setelah versi baru disetujui toko aplikasi, masih ada beberapa hal yang menentukan kapan ia tiba.') +
        ul(`${b('Peluncuran bertahap.')} Google Play dan App Store menyediakan cara merilis pembaruan ke sebagian pengguna dulu, lalu diperluas. Selama tahap itu, dua orang dengan ponsel yang sama bisa mendapat versi berbeda.`,
          `${b('Pembaruan otomatis yang dimatikan atau ditunda.')} Ada yang menunggu Wi-Fi, ada yang baterainya sedang rendah, ada yang memang memilih memperbarui sendiri.`,
          `${b('Memori penuh.')} Ponsel yang sesak sering gagal memasang pembaruan, dan pemiliknya menunda sampai sempat menghapus foto.`,
          `${b('Sistem operasi lama.')} Kalau versi barumu menaikkan syarat minimum, sebagian ponsel tidak akan pernah menerimanya.`) +
        p('Jadi selalu ada masa ketika beberapa versi dipakai bersamaan. Lamanya bergantung pada penggunamu, dan bagi sebagian kecil orang masa itu bisa berbulan-bulan.') +
        p('Tidak ada yang aneh atau salah dengan orang-orang ini. Memperbarui aplikasi memakan kuota, waktu, dan memori, sementara aplikasi lamanya masih berjalan. Dari sisi mereka, menunda adalah keputusan yang masuk akal.') },
      { id: 'layar', title: 'Tiga orang, satu pengumuman', body:
        p('Misalkan aplikasi arisan warga mengumumkan fitur bukti setoran. Pengumumannya sampai ke semua orang pada jam yang sama. Yang terlihat di layar tidak sama.') +
        screens('Setelah membaca “bukti setoran sudah ada!”', 'Ketiganya membuka aplikasi pada menit yang sama.',
          { name: 'Sudah versi baru', state: 'ok', text: 'Bukti setoran tampil', button: 'Unduh' },
          { name: 'Belum memperbarui', state: 'empty', text: 'Tidak ada menu baru' },
          { name: 'Memori penuh', state: 'error', text: 'Pembaruan gagal dipasang', button: 'Coba lagi' }) +
        p('Orang kedua akan mengira ia salah mencari. Orang ketiga mengira aplikasinya rusak. Bendahara arisan menerima pertanyaan dari keduanya, padahal bendahara hanya meneruskan kabarmu.') },
      { id: 'biaya', title: 'Kerusakan yang lebih serius', body:
        p('Pertanyaan yang membingungkan masih ringan. Yang lebih berat terjadi ketika server ikut berubah dengan anggapan semua orang sudah pindah. Misalnya kolom “nama” dipecah menjadi dua di jawaban server, lalu kolom lamanya dihapus hari itu juga. Aplikasi versi lama masih mencari kolom “nama”, tidak menemukannya, dan layarnya kosong atau aplikasinya tertutup.',
          'Pengguna yang belum memperbarui tidak melakukan kesalahan apa pun. Aplikasi yang kemarin berjalan baik di tangannya hari ini berhenti karena perubahan di tempat yang tidak ia lihat.') +
        p('Aturan aman yang umum dipakai: tambahkan yang baru dulu, biarkan yang lama tetap hidup, dan cabut yang lama setelah data pemakaian menunjukkan versi lama sudah jarang.') +
        p('Karena itu periksa juga apa yang dilihat pengguna lama ketika sesuatu berubah. Aplikasi yang menerima jawaban tak terduga sebaiknya menampilkan pesan yang bisa dimengerti dan tidak langsung tertutup. Persiapan seperti ini harus ditulis jauh sebelum dibutuhkan, sebab versi yang sudah terpasang di ponsel orang tidak bisa kamu ubah dari meja kerjamu.') },
      { id: 'ganti', title: 'Kebiasaan yang menggantikan mitos', body:
        ol(`${b('Sebutkan syaratnya di pengumuman.')} “Bukti setoran tersedia mulai versi 3.2. Kalau menunya belum tampak, perbarui aplikasinya dulu.”`,
          `${b('Jaga versi lama.')} Uji aplikasi versi sebelumnya dengan server yang baru sebelum server itu dipasang.`,
          `${b('Lihat sebaran versi.')} Laporan toko aplikasi atau alat analitik biasanya bisa menunjukkan versi yang masih dipakai.`,
          `${b('Siapkan jalan lain.')} Selama masa peralihan, bendahara masih bisa mengirim bukti lewat pesan.`) +
        p('Kalau versi lama memang harus dihentikan, misalnya karena celah keamanan, sediakan layar yang menjelaskan bahwa pembaruan wajib dan mengapa. Layar itu harus sudah ada di versi lama sebelum dibutuhkan, jadi rencanakan sejak awal.') },
      { id: 'benar', title: 'Kapan “sudah rilis” memang berarti semua', body:
        p('Ada keadaan yang membuat mitos ini mendekati kebenaran. Perubahan yang seluruhnya terjadi di server, seperti perhitungan biaya atau urutan daftar, bisa langsung dirasakan semua versi. Fitur yang kodenya sudah terpasang lebih dulu dan tinggal dinyalakan dari server juga bisa muncul hampir serentak, asalkan versinya sudah memuat kode itu.',
          'Aplikasi internal yang dipasang di sepuluh tablet milik kantor pun termasuk. Kamu bisa memeriksa satu per satu sebelum makan siang.',
          'Di luar itu, anggap rilis sebagai awal perpindahan. Tanyakan versi berapa yang sedang dipegang orang di seberang telepon sebelum menyuruhnya mencari menu yang mungkin belum ada di layarnya.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w40-17-memeriksa-sepuluh-pesan',
    title: 'Memeriksa Sepuluh Pesan untuk Menemukan Arti yang Bercabang',
    excerpt: 'Latihan sepuluh menit: ambil sepuluh pesan berisi kata “selesai”, tandai keadaan sebenarnya, hitung artinya, lalu bawa polanya ke rapat tanpa nama.',
    tags: ['Latihan tim', 'Komunikasi tim'],
    lead: 'Berdebat tentang arti sebuah kata bisa memakan satu sore. Menghitung pemakaiannya hanya butuh sepuluh menit, dan hasilnya jauh lebih sulit dibantah.',
    sections: [
      { id: 'siap', title: 'Persiapan: pilih kata dan ruangnya', body:
        p('Contoh kita memakai tim yang mengurus aplikasi kasir untuk toko kelontong. Kata yang diperiksa “selesai”, beserta saudaranya: “done”, “beres”, dan “kelar”. Ruangnya satu grup kerja yang diikuti seluruh tim.',
          'Beri tahu tim bahwa kamu akan melakukannya. “Aku mau lihat kita memakai kata selesai untuk apa saja, sepuluh pesan terakhir.” Pemberitahuan singkat ini menghindarkanmu dari kesan sedang mengawasi, dan sering kali membuat orang lain penasaran dengan hasilnya.') +
        p('Tentukan juga batasnya sejak awal: sepuluh pesan, sepuluh menit. Batas itu menjaga latihan ini tetap ringan. Begitu kamu tergoda menelusuri tiga bulan ke belakang, pekerjaannya berubah menjadi penelitian dan kemungkinan besar tidak pernah sampai ke rapat.') },
      { id: 'ambil', title: 'Langkah 1 dan 2: cari, lalu ambil berurutan', body:
        p('Ketik katanya di pencarian dan ambil sepuluh pesan terakhir yang melaporkan pekerjaan. Lewati yang tidak melaporkan apa-apa, seperti “selesai makan aku telepon”. Selain itu jangan memilih. Kalau kamu melompati pesan yang membosankan, hasilnya akan condong ke arah yang kamu inginkan.',
          'Salin ke tabel dengan tiga kolom kosong. Tidak perlu mencantumkan siapa yang menulis. Kalau kamu butuh menemukan pesannya lagi, cukup catat tanggalnya.') },
      { id: 'tandai', title: 'Langkah 3: tulis keadaan sebenarnya', body:
        p('Untuk setiap pesan, lihat apa yang terjadi beberapa jam atau hari sesudahnya. Dari sana kamu tahu titik mana yang sudah dicapai saat kata itu ditulis. Hasilnya bisa seperti ini.') +
        table(['Pesan', 'Petunjuk sesudahnya', 'Keadaan'],
          ['“Struk diskon selesai”', 'Penguji bertanya cara mencobanya', 'Ditulis'],
          ['“Stok minus beres”', 'Versi baru keluar tiga hari kemudian', 'Diuji'],
          ['“Cetak ulang done”', 'Toko mengirim foto struk', 'Dipakai'],
          ['“Laporan harian kelar”', 'Kodenya masih direvisi esoknya', 'Belum ditulis tuntas'],
          ['“Tombol retur selesai”', 'Tidak ada kabar lanjutan', 'Tidak diketahui']) +
        p('Dua baris terakhir layak disimpan. “Belum ditulis tuntas” berarti ada arti keempat yang tidak kamu duga. “Tidak diketahui” memperlihatkan pekerjaan yang laporannya berhenti di tengah jalan. Jangan memaksakannya masuk ke salah satu titik.') +
        p('Kalau kamu ragu antara dua keadaan, pilih yang lebih awal. Pesan “stok minus beres” misalnya, mungkin sudah dipasang di satu toko percobaan. Selama toko lain belum bisa memakainya, tandai sebagai “diuji”. Patokan yang sama untuk semua baris lebih penting daripada ketepatan pada satu baris.') },
      { id: 'hitung', title: 'Langkah 4: hitung dan baca hasilnya', body:
        p('Setelah sepuluh baris terisi, jumlahkan. Dalam contoh ini hasilnya: empat ditulis, dua diuji, dua dipakai, satu belum tuntas, satu tidak diketahui. Angka-angka itu milik contoh, jadi jangan dijadikan patokan. Yang kamu cari adalah berapa macam arti yang muncul.') +
        vs('Membaca hasil hitungan', 'Kalau hasilnya', 'Kemungkinan artinya',
          ['Satu arti', 'Kata itu aman dipakai di dalam tim'],
          ['Dua arti bersebelahan', 'Serah terimanya perlu diperjelas'],
          ['Tiga atau lebih', 'Jangan pakai kata itu untuk kabar ke luar'],
          ['Banyak “tidak diketahui”', 'Pekerjaan jarang dilaporkan sampai akhir']) +
        p('Sepuluh pesan adalah contoh kecil. Jumlah itu cukup untuk membuktikan bahwa artinya bercabang. Untuk menyimpulkan arti mana yang paling sering dipakai, kamu butuh lebih banyak, dan biasanya tidak perlu sejauh itu.') },
      { id: 'bawa', title: 'Langkah 5: bawa polanya ke rapat', body:
        p('Tunjukkan tabelnya tanpa kolom nama. Buka dengan temuan, lalu ajukan pertanyaan yang bisa dijawab bersama.') +
        p('“Dari sepuluh pesan terakhir, kata selesai kita pakai untuk empat keadaan. Yang mana yang kalian bayangkan kalau aku menulisnya besok?”') +
        p('Kalau ada yang mengenali pesannya sendiri dan mulai menjelaskan, sambut dengan ringan dan kembalikan ke pola. Tujuan rapat ini adalah satu keputusan kecil, misalnya: mulai sekarang kabar ke toko menunggu keadaan “dipakai”. Penyusunan istilah yang lebih lengkap bisa menyusul di waktu lain.') +
        p('Siapkan satu contoh akibat supaya orang melihat gunanya. “Kalau pemilik toko membaca pesan struk diskon ini, ia akan menjanjikan diskon hari itu juga.” Kalimat semacam ini membuat tabel yang tadinya terasa seperti soal bahasa berubah menjadi soal pelanggan, dan pembahasannya biasanya langsung mengerucut.') },
      { id: 'cek', title: 'Daftar periksa dan pengulangannya', body:
        checks('Sebelum hasilnya dibagikan',
          'Pesannya berurutan dan tidak kupilih-pilih.',
          'Tidak ada nama di tabel.',
          'Keadaan ditentukan dari kejadian sesudahnya.',
          'Baris yang tidak diketahui kubiarkan apa adanya.',
          'Aku membawa satu pertanyaan dan belum membawa aturan.') +
        p('Ulangi latihan ini kira-kira sebulan kemudian dengan kata yang sama. Kalau artinya berkurang, kebiasaan baru kalian bekerja. Kalau tidak, mungkin keputusannya terlalu rumit untuk diingat saat orang sedang sibuk.',
          'Tim berisi dua orang yang duduk bersebelahan bisa melewati tabelnya. Tanyakan langsung saja. Latihan ini paling berguna saat orang bekerja terpisah dan percakapan tertulis menjadi satu-satunya jejak bersama.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w40-18-di-titik-mana-kamu-bilang-selesai',
    title: 'Di Titik Mana Kamu Mulai Berkata “Selesai”?',
    excerpt: 'Empat titik, satu kata. Cara menemukan kebiasaanmu sendiri, menebak jawaban rekan dan atasan, lalu memahami apa yang membentuk perbedaannya.',
    tags: ['Refleksi', 'Kesepakatan'],
    lead: 'Jawab cepat sebelum membaca lebih jauh. Tugas terakhir yang kamu laporkan selesai: saat kata itu keluar dari mulutmu, sudah sampai di mana pekerjaannya?',
    sections: [
      { id: 'titik', title: 'Letakkan dirimu di garis', body:
        p('Bayangkan sebuah garis dengan empat titik. Ingat dua atau tiga pekerjaan terakhir, lalu tandai titik tempat kamu biasanya mengucapkannya.') +
        table(['Titik', 'Yang biasa kamu rasakan di sini'],
          ['Sudah ditulis', 'Bagian sulitnya lewat, tinggal urusan orang lain'],
          ['Sudah diuji', 'Aku berani mempertanggungjawabkannya'],
          ['Sudah dirilis', 'Sudah lepas dari tanganku'],
          ['Sudah dipakai', 'Ada orang yang hidupnya berubah sedikit']) +
        p('Pekerjaanmu mungkin tidak berupa kode, dan garisnya tetap ada. Untuk laporan keuangan: dihitung, diperiksa, dikirim, dipakai mengambil keputusan. Untuk undangan acara: dirancang, disetujui, dicetak, diterima tamu.') +
        p('Kalau tandamu berpindah-pindah dari satu pekerjaan ke pekerjaan lain, catat juga itu. Mungkin kamu memakai titik awal untuk tugas yang membosankan dan titik akhir untuk tugas yang kamu banggakan. Orang yang menerima kabarmu tidak bisa melihat perbedaannya, karena yang sampai ke mereka hanya kata yang sama.') },
      { id: 'sebab', title: 'Apa yang menaruhmu di titik itu?', body:
        p('Titik pilihan orang jarang acak. Tiga pertanyaan ini biasanya memperlihatkan asalnya.') +
        ul(`${b('Kapan kamu mulai merasa lega?')} Banyak orang mengucapkan “selesai” pada saat lega, dan rasa lega datang ketika bagian tersulit lewat. Kalau bagian tersulitmu menulis, kamu akan mengucapkannya lebih awal daripada orang yang bagian tersulitnya menghadapi pelanggan.`,
          `${b('Apa yang dihitung atasanmu?')} Kalau laporan pekanan menghitung kartu yang dipindah, kamu akan memindahkannya secepat mungkin. Ukuran seperti itu membentuk bahasa tanpa pernah diumumkan.`,
          `${b('Siapa yang mendatangimu kalau ada masalah?')} Orang yang ditelepon pelanggan malam-malam cenderung menunda kata itu sampai benar-benar aman.`) +
        p('Tidak ada jawaban yang perlu dipermalukan di sini. Kalau ukurannya memang jumlah kartu, wajar orang menyesuaikan diri. Mengetahui sebabnya hanya menolongmu memilih: mengubah kebiasaan sendiri, atau mengusulkan ukuran yang lebih cocok kepada orang yang menetapkannya.') },
      { id: 'tebak', title: 'Tebak dulu, baru tanyakan', body:
        p('Sekarang pilih dua orang: rekan yang duduk paling dekat dan atasan atau pemberi tugasmu. Tulis tebakanmu tentang titik mereka. Sesudah itu tanyakan langsung, dengan kalimat yang ringan.') +
        chat('Pertanyaan yang ringan', 'Minta contoh terakhir, supaya jawabannya tidak berupa teori.',
          { who: 'Kamu', text: 'Aku penasaran. Kalau aku bilang tugasku selesai, kamu membayangkan sudah sampai mana?', me: true },
          { who: 'Atasan', text: 'Ya sudah bisa dibuka orang tua murid lah.' },
          { who: 'Kamu', text: 'Nah. Selama ini maksudku baru selesai kutulis.', me: true }) +
        p('Lihat selisih antara tebakan dan jawabannya. Selisih itu lebih berharga daripada jawabannya sendiri, karena ia menunjukkan seberapa baik kamu mengenal gambar di kepala orang yang setiap hari menerima kabarmu.') },
      { id: 'baca', title: 'Membaca selisihnya', body:
        vs('Apa yang mungkin sedang terjadi', 'Selisihnya', 'Yang perlu dilihat',
          ['Tebakanmu tepat', 'Kalian sering membicarakan akhir pekerjaan'],
          ['Ia lebih jauh satu titik', 'Tambahkan satu keterangan saat melapor'],
          ['Ia lebih jauh dua titik atau lebih', 'Ia mungkin sudah pernah berjanji terlalu cepat'],
          ['Ia lebih awal darimu', 'Kamu mungkin melapor terlambat baginya']) +
        p('Baris terakhir sering mengejutkan orang yang merasa paling hati-hati. Menunda kata “selesai” sampai semuanya sempurna terdengar bertanggung jawab. Bagi penguji yang menunggu giliran, penundaan itu berarti dua hari menganggur tanpa tahu bahwa ia sebenarnya sudah boleh mulai.') +
        p('Kalau rekan dan atasanmu ternyata menyebut titik yang berbeda satu sama lain, kamu berada di posisi penerjemah. Satu laporan yang sama akan dibaca dua cara. Untuk sementara, sebutkan kedua titiknya sekaligus: “Sudah kutulis, dan orang tua murid baru bisa membukanya hari Senin.”') },
      { id: 'adil', title: 'Tidak ada titik yang paling benar', body:
        p('Mudah sekali menyimpulkan bahwa titik terakhir adalah yang paling dewasa, sebab di sanalah pekerjaan akhirnya berguna. Untuk menilai hasil, memang begitu. Untuk mengatur kerja sehari-hari, titik-titik sebelumnya sama pentingnya karena setiap titik adalah tanda mulai bagi seseorang.',
          'Orang yang menulis “selesai” di titik pertama tidak perlu merasa ceroboh. Ia hanya perlu menyebut titiknya. Kabar “sudah kutulis, silakan diuji” sangat berguna. Kabar “selesai” dari titik yang sama membuat orang menebak.') },
      { id: 'langkah', title: 'Satu percobaan kecil', body:
        p('Untuk tiga laporan berikutnya, sebutkan titikmu tanpa diminta. Jangan mengumumkan bahwa kamu sedang berubah, langsung lakukan saja. Perhatikan apakah pertanyaan lanjutan yang biasanya datang, seperti “berarti sudah bisa dipakai?”, menjadi berkurang.',
          'Setelah tiga laporan, tanyakan kepada satu orang apakah kabarmu terasa lebih jelas. Kalau ia berkata tidak merasakan bedanya, mungkin titik kalian memang sudah sama sejak awal, dan kamu bisa memindahkan perhatian ke kata lain. Kalau ia berkata “iya, aku jadi tidak perlu bertanya”, kamu sudah menemukan kebiasaan yang layak dipertahankan.') },
    ],
  },
];
