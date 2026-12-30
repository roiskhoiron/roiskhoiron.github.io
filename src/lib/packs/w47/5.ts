import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, iceberg, anatomy, receipt, quad, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w47-25-lima-baris-di-bawah-empat-puluh-balasan',
    title: 'Lima Baris yang Menutup Empat Puluh Balasan',
    excerpt: 'Kesepakatan yang hanya diingat dua orang akan diperdebatkan lagi. Cara menulis catatan keputusan pendek yang memuat alasan, pengorbanan, dan syarat tinjau.',
    tags: ['Catatan keputusan', 'Kerja tim'],
    lead: 'Kalian sudah sepakat, tanganmu sudah gatal ingin membuka editor. Di utas itu masih ada empat puluh balasan yang tidak punya kalimat penutup.',
    sections: [
      { id: 'sepakat', title: 'Sepakat itu baru separuh jalan', body:
        p('Kembali ke aplikasi salon. Setelah mendengar bahwa pembatalan jauh lebih sering daripada rebutan, kalian memilih: jam tidak ditahan. Server memeriksa saat tombol Pesan ditekan, dan basis data menolak dua pesanan untuk kursi serta jam yang sama.',
          'Kamu mengajukan dua syarat. Kalau jamnya ternyata sudah terisi, isian pelanggan tidak boleh hilang, dan aplikasi langsung menawarkan tiga jam terdekat. Rekanmu setuju sebelum kalimatmu selesai.',
          'Di titik ini hanya dua orang di dunia yang tahu keputusannya. Rekan yang berhenti membaca di balasan kelima belas masih mengira kalian bertengkar. Orang yang bergabung tahun depan akan membaca utasnya dari atas dan menebak-nebak siapa yang menang.') +
        p('Ada godaan untuk menganggap kode sebagai catatannya. Kode memang menunjukkan bahwa jam diperiksa di akhir. Ia tidak bisa menunjukkan bahwa menahan jam pernah dipertimbangkan sungguh-sungguh, lalu dilepas karena satu telepon ke pemilik salon.') },
      { id: 'catatan', title: 'Catatannya', body:
        p('Kalian menulis satu catatan pendek, tepat di bawah balasan terakhir.') +
        anatomy('Satu catatan, empat pekerjaan', 'Contoh dari kasus salon. Angka sepuluh adalah pilihan tim, silakan disesuaikan.',
          ['Keputusan: jam diperiksa saat memesan, tidak ditahan.', 'Apa yang dikerjakan, tanpa perlu membaca utasnya.'],
          ['Alasan: pembatalan lebih sering daripada rebutan.', 'Fakta yang paling menentukan. Cukup satu.'],
          ['Yang kita korbankan: sebagian pelanggan hari Sabtu bisa kehilangan jam di langkah terakhir.', 'Kekurangan yang diterima dengan sadar.'],
          ['Ditinjau lagi kalau itu terjadi lebih dari sepuluh kali seminggu.', 'Kapan pembahasan boleh dibuka kembali.']) +
        p('Menulisnya butuh beberapa menit. Panjangnya kalah dari hampir semua balasan di atasnya, dan hanya bagian inilah yang akan dibaca orang.') +
        p('Mintalah rekan yang tadi berhenti membaca untuk mencobanya. Kalau dari lima baris itu ia bisa menceritakan ulang keputusannya, catatannya sudah selesai.') },
      { id: 'kerja', title: 'Kenapa keempat bagian itu perlu', body:
        p('Keputusan tanpa alasan terdengar seperti perintah. Orang akan mengikutinya sampai merasa punya ide yang lebih baik, lalu mengubahnya tanpa tahu apa yang dulu dicegah.',
          'Alasan tanpa pengorbanan terdengar seperti iklan. Begitu kekurangannya muncul, pembacanya mengira kalian tidak memikirkannya. Pengorbanan yang ditulis mengubah “kalian lupa” menjadi “kalian tahu”.',
          'Syarat tinjau menutup dua lubang sekaligus. Pihak yang mengalah tahu keputusannya tidak abadi, dan pihak yang usulnya dipakai tahu ia tidak akan digugat setiap pekan. ' + b('Keduanya bisa bekerja dengan tenang sampai kejadiannya benar-benar datang.')) +
        p('Supaya syarat itu berarti, kejadiannya harus bisa dihitung. Kalau aplikasi tidak pernah mencatat berapa kali jam ditolak di langkah terakhir, angka sepuluh hanya hiasan. Jadi tambahkan pencatatannya ke daftar pekerjaan hari itu juga.') },
      { id: 'harga', title: 'Harganya tetap ada', body:
        p('Catatan yang rapi tidak menghapus biaya. Lebih baik kalian menyebutkannya dengan jujur.') +
        receipt('Yang tetap harus dibayar', 'Dari contoh salon tadi.', 'Dibayar dengan sadar',
          ['Fitur', 'terlambat tiga hari'],
          ['Kode penahan jam', 'dihapus beserta tesnya'],
          ['Suatu Sabtu nanti', 'seseorang kesal di depan layar'],
          ['Pekerjaan tambahan', 'menghitung penolakan']) +
        p('Baris kedua terasa paling menyengat kalau kodenya buatanmu sendiri. Kamu sudah membuatnya jalan, lengkap dengan pengujian, dan sekarang menghapusnya. Tidak apa-apa merasa sayang. Kode itu sudah membantu kalian mengerti masalahnya, dan riwayat Git masih menyimpannya kalau suatu hari dibutuhkan.') },
      { id: 'taruh', title: 'Menaruhnya di tempat orang akan mencari', body:
        table(['Tempat', 'Siapa yang menemukannya'],
          ['Balasan terakhir di utas', 'Orang yang ikut membaca perdebatannya'],
          ['Deskripsi pull request, paling atas', 'Peninjau dan pembaca riwayat kode'],
          ['Komentar pendek di dekat kodenya, dengan tautan', 'Orang yang hendak mengubahnya'],
          ['Folder keputusan di repositori', 'Rekan baru yang ingin mengenal aplikasinya']) +
        p('Tidak perlu semuanya. Dua tempat sudah cukup: di mana perdebatannya terjadi, dan di mana kodenya hidup. Yang pertama menjawab “bagaimana ujungnya”, yang kedua menjawab “kenapa begini”.') +
        p('Sebutkan juga nama rekan yang sempat ikut berkomentar di awal. Mereka pernah meluangkan waktu untuk utas itu, dan satu pemberitahuan singkat lebih sopan daripada membiarkan mereka menemukan hasilnya sendiri.') },
      { id: 'ukuran', title: 'Seberapa banyak yang dicatat', body:
        p('Kalau setiap pilihan dicatat, tidak ada yang akan dibaca. Tulis kalau pilihannya sempat diperdebatkan, kalau ada kekurangan yang disengaja, atau kalau orang yang tidak hadir mungkin akan “memperbaikinya” dengan niat baik.',
          'Nama variabel tidak perlu catatan. Pilihan yang sudah menjadi kebiasaan umum juga tidak. Dan kalau keputusannya menyangkut kontrak atau aturan hukum, catatan lima baris hanya pelengkap bagi dokumen resminya.',
          'Untuk hari ini, cari satu kesepakatan yang baru terjadi di timmu dalam sepekan terakhir. Tanyakan pada dirimu apakah alasannya sudah tertulis di suatu tempat. Kalau belum, kamu masih ingat isinya, dan ingatan sesegar itu tidak akan bertahan lama.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w47-26-sudah-sepakat-editor-sudah-terbuka',
    title: 'Sudah Sepakat, Editor Terbuka, dan Utasnya Masih Menggantung',
    excerpt: 'Lega karena perdebatan selesai membuat semua orang ingin langsung menulis kode. Tahan sepuluh menit, karena alasan yang masih segar akan segera menguap.',
    tags: ['Catatan keputusan', 'Kebiasaan kerja'],
    lead: '“Ya sudah, gas.” Kursi berderit, dua laptop dibuka, dan semua orang merasa ringan. Persis pada menit yang menyenangkan ini, sesuatu biasanya tertinggal.',
    sections: [
      { id: 'lega', title: 'Lega yang membuat lupa', body:
        p('Kalian baru menyelesaikan perselisihan soal aplikasi nilai sekolah: apakah wali murid langsung melihat nilai begitu guru mengetiknya, atau setelah guru menekan tombol “terbitkan”. Setelah lama berputar, kalian memilih tombol terbitkan. Ada alasan yang bagus, dan ada kekurangan yang kalian terima.',
          'Rekanmu sudah membuat cabang baru. Kamu melirik utasnya. Balasan terakhir di sana masih berbunyi, “Aku tetap tidak setuju.”') +
        p('Tidak ada yang malas di sini. Kalian baru saja menghabiskan banyak tenaga untuk hal yang tidak menghasilkan kode, dan menulis satu catatan lagi terasa seperti memperpanjangnya. Otakmu sudah menandai urusan ini sebagai selesai, sehingga pengingat dari utas yang menggantung terasa mengganggu.') },
      { id: 'pembaca', title: 'Siapa yang akan membaca utas itu', body:
        p('Bayangkan seseorang membukanya setengah tahun lagi. Ada guru yang bertanya kenapa nilainya tidak muncul di HP wali murid, dan orang itu ditugaskan mencari tahu. Ia menemukan perdebatan kalian, membaca semuanya, dan sampai pada balasan terakhir.') +
        iceberg('Yang ia temukan, dan yang tidak', 'Contoh. Semua yang di bawah air hanya ada di kepala kalian sore ini.', 'Balasan terakhir: “Aku tetap tidak setuju.”',
          'Kalian akhirnya memilih tombol terbitkan',
          'Guru sering salah ketik lalu membetulkan',
          'Wali murid pernah panik melihat angka sementara',
          'Kalian tahu sebagian guru akan lupa menekan tombol',
          'Pengingat untuk guru sengaja ditunda') +
        p('Ia akan menebak. Bisa saja ia menyimpulkan tombol itu kesalahan yang belum sempat dibereskan, menghapusnya, dan dipuji karena menyederhanakan alur. Pekan berikutnya wali murid menelepon sekolah karena nilai anaknya berubah tiga kali dalam sejam.') },
      { id: 'tanda', title: 'Tanda kalian sedang melewatkannya', body:
        ul('Ada yang berkata “nanti aku tulis” tanpa menyebut kapan.',
          'Penutup di utas hanya “sudah dibahas langsung, aman”.',
          'Rekan yang tidak ikut bertanya, “Jadi gimana?”, dan mendapat jawaban lisan.',
          'Kamu sendiri mulai ragu apakah pengingat itu ditunda atau dibatalkan.') +
        p('Tanda terakhir bisa muncul di hari yang sama. Ingatan tentang keputusan cepat menyusut menjadi hasilnya saja. Alasannya memudar lebih dulu, dan pengecualiannya paling cepat hilang.') +
        p('Coba ujian kecil: minta rekanmu menyebutkan keputusannya dalam satu kalimat, sementara kamu menuliskan versimu. Kalau kedua kalimat itu berbeda, kalian baru saja menghemat satu perselisihan yang akan muncul saat kodenya ditinjau.') },
      { id: 'sepuluh', title: 'Sepuluh menit sebelum menulis kode', body:
        story('Tahan editornya sebentar', 'Contoh urutan. Kalian berdua masih duduk di tempat yang sama.',
          { at: 'Menit 0', title: '“Tunggu, kita tutup dulu.”', text: 'Satu orang mengucapkannya. Kamu juga boleh.' },
          { at: 'Menit 1', title: 'Seorang mengetik, seorang mendikte', text: 'Yang mengalah sebaiknya mengetik. Ia peka terhadap kata yang tidak adil.' },
          { at: 'Menit 4', title: 'Sebutkan yang dilepaskan', text: '“Guru bisa lupa menerbitkan. Kita terima dulu.”', tag: 'sering terlewat' },
          { at: 'Menit 7', title: 'Bacakan keras-keras', text: 'Kalau ada yang mengernyit, kalian belum sepakat.' },
          { at: 'Menit 9', title: 'Kirim di utas', text: 'Sebut rekan yang tadi menunggu kabar.', mood: 'up' }) +
        p('Perhatikan menit ketujuh. Mengubah kesepakatan lisan menjadi tulisan sering menemukan lubang kecil: “Tombolnya per kelas atau per mata pelajaran?” Lebih baik lubang itu muncul sekarang, saat orangnya masih di sebelahmu.',
          'Bagian yang mendikte dan mengetik itu punya gunanya sendiri. Kalau orang yang usulnya dipakai menulis sendirian, catatannya cenderung terdengar seperti laporan kemenangan. Dua kepala menghasilkan kalimat yang bisa diterima keduanya, dan itulah kalimat yang tidak akan digugat besok.') +
        quote('“Nilai baru terlihat setelah guru menekan Terbitkan, karena guru sering membetulkan salah ketik. Risikonya, ada yang lupa menekan. Kita lihat lagi setelah rapor tengah semester.”') +
        p('Contoh di atas hanya tiga kalimat. Orang yang ditugaskan setengah tahun lagi akan berhenti membaca di sana, mengirim pengingat ke gurunya, dan kembali mengerjakan hal lain sebelum makan siang.') },
      { id: 'telat', title: 'Kalau kodenya telanjur berjalan', body:
        p('Mungkin kamu baru ingat besok pagi. Tulis saja saat itu juga, dan tandai yang tidak pasti: “Seingatku kita juga sepakat soal pengingat, tolong dikoreksi.” Catatan yang mengaku ragu masih berguna. Catatan yang terdengar yakin padahal keliru akan menyesatkan orang lebih jauh.',
          'Kalau sudah lewat berbulan-bulan, jangan merekonstruksi alasan dengan mengarang. Tulis apa yang diketahui, misalnya “dipilih sekitar Maret, alasan yang tercatat tidak ada, dugaan kami karena salah ketik”. Pembacanya akan tahu bagian mana yang boleh ia pertanyakan.') },
      { id: 'kecil', title: 'Tidak semua obrolan perlu ditulis', body:
        p('Kalau yang disepakati bisa dilihat langsung dari kodenya, cukup balas “sudah kuganti, terima kasih” dan tutup. Yang perlu berhenti sejenak hanyalah keputusan yang alasannya tidak terlihat dari hasil akhirnya.',
          'Cara mudah menebaknya: bayangkan orang baru melihat tombol Terbitkan itu tanpa penjelasan. Apakah ia akan bertanya “kenapa harus ditekan dulu”? Kalau ya, tulis jawabannya sekarang, selagi rekanmu belum memasang penyuara telinga.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w47-27-tulis-apa-yang-sengaja-dilepaskan',
    title: 'Bagian Catatan yang Paling Berguna: Apa yang Dilepaskan',
    excerpt: 'Catatan keputusan biasanya memuat pilihan dan alasannya, lalu berhenti. Padahal satu kalimat tentang pengorbanan mencegah debat yang sama terulang dari awal.',
    tags: ['Catatan keputusan', 'Rancangan'],
    lead: 'Orang yang pindah ke rumah kecil di dekat kantor tahu apa yang ia dapat dan apa yang ia tinggalkan. Tamu yang bertanya “kok sempit?” dijawab sambil tersenyum, karena sempit memang bagian dari kesepakatannya.',
    sections: [
      { id: 'prinsip', title: 'Setiap pilihan membawa kekurangan', body:
        p('Kalau dua rancangan benar-benar bersaing, yang kalah pasti punya sesuatu yang tidak dimiliki pemenangnya. Kalau tidak begitu, kalian tidak akan berdebat selama itu. Kekurangan pilihanmu sudah diketahui sejak hari pertama, hanya saja jarang ditulis.',
          'Prinsipnya sederhana: catat kekurangan yang kalian terima, dengan kata yang jelas, di sebelah keputusannya. Satu kalimat berbentuk “kami tahu [ini] bisa terjadi, dan menerimanya karena [itu]”.',
          'Kalimat itu bekerja karena kekurangan selalu ditemukan orang. Pertanyaannya hanya apakah saat menemukannya mereka membaca bahwa kalian sudah tahu, atau menganggap diri mereka orang pertama yang melihatnya.') },
      { id: 'contoh', title: 'Contoh: tiket travel antarkota', body:
        p('Timmu membuat aplikasi pemesanan travel. Kalian memutuskan pelanggan tidak bisa memilih kursi. Sopir yang mengatur duduknya. Alasannya, armada sering bertukar mobil pada menit terakhir, dan susunan kursinya berbeda-beda.',
          'Delapan bulan kemudian, rekan baru membaca keluhan pelanggan yang mabuk di kursi belakang. Lihat bagaimana ia bertindak dalam dua keadaan.') +
        vs('Rekan baru membuka catatannya', 'Tanpa pengorbanan', 'Dengan pengorbanan',
          ['“Pelanggan tidak memilih kursi.”', '“Pelanggan yang mabuk perjalanan bisa dapat kursi belakang. Kami menerimanya dulu.”'],
          ['Mengira kasus ini terlewat', 'Tahu kasus ini sudah dibahas'],
          ['Membuat pemilih kursi selama dua pekan', 'Menambah satu kolom catatan untuk sopir'],
          ['Baru tahu soal mobil yang bertukar saat rilis', 'Membaca alasannya di baris yang sama']) +
        p('Pengetahuan yang membedakan keduanya hanya satu kalimat. Di kolom kanan, rekan baru itu juga boleh tidak setuju. Ia bisa berkata, “Sekarang armadanya sudah seragam, alasan ini masih berlaku?” Pertanyaan itu berangkat dari tempat perdebatan kalian berhenti, tanpa mengulang dari nol.') },
      { id: 'enggan', title: 'Kenapa bagian ini sering hilang', body:
        ul(b('Terasa seperti mengaku salah.') + ' Baru saja kalian meyakinkan semua orang, lalu menulis kelemahannya sendiri.',
          b('Terasa sudah jelas.') + ' Hari ini memang jelas, karena kalian baru membicarakannya selama tiga hari.',
          b('Takut dipakai menyerang.') + ' Pihak yang tidak setuju bisa menunjuk kalimat itu dan berkata “tuh, kan”.') +
        p('Ketakutan ketiga layak dijawab. Kelemahan yang ditulis oleh pemiliknya jauh lebih sulit dijadikan senjata. “Tuh, kan” kehilangan tenaganya ketika jawabannya, “Iya, ada di baris ketiga.”') +
        p('Keengganan pertama bisa dibalik juga. Catatan yang hanya berisi kelebihan membuat pembaca berpengalaman curiga, karena mereka tahu tidak ada rancangan seperti itu. Mengakui satu kekurangan membuat sisanya lebih dipercaya.') +
        p('Yang kedua paling mudah diatasi. Bayangkan dirimu sendiri setelah cuti panjang. Hal yang hari ini terasa terlalu jelas untuk ditulis adalah hal pertama yang akan kamu tanyakan kepada rekan saat kembali.') },
      { id: 'tulis', title: 'Menuliskannya dengan tepat', body:
        table(['Terlalu samar', 'Bisa dipakai'],
          ['“Ada kekurangan di pengalaman pengguna.”', '“Penumpang tidak tahu kursinya sampai naik.”'],
          ['“Performa mungkin terpengaruh.”', '“Daftar jadwal melambat kalau rutenya ratusan.”'],
          ['“Belum ideal.”', '“Sopir harus mengatur kursi secara manual setiap berangkat.”'],
          ['“Akan diperbaiki nanti.”', '“Tidak akan dikerjakan selama armadanya campuran.”']) +
        p('Resepnya: sebut orangnya, sebut kejadiannya. Kalau pembaca bisa membayangkan siapa yang sedang kesal dan di mana ia berdiri, kalimatmu sudah cukup tepat.',
          'Baris terakhir menunjukkan hal lain. “Nanti” menyamarkan pengorbanan menjadi janji. Kalau kalian memang tidak berniat mengerjakannya, tulislah begitu.') +
        p('Kalau sulit memulai, pinjam mulut orang yang usulnya tidak terpilih. Minta ia menyelesaikan kalimat “yang akan kita rindukan dari caraku adalah ...”. Ia sudah memikirkan jawabannya selama berhari-hari, dan mencatat kalimatnya membuat ia tetap punya tempat di dalam keputusan itu.') },
      { id: 'lain', title: 'Berlaku di luar kode', body:
        p('Panitia acara yang memilih gedung murah menulis di undangan: “Parkir terbatas, disarankan naik angkutan umum.” Tamu yang datang tidak merasa dijebak. Dokter menyebut efek samping obat sebelum meresepkannya, sehingga pasien yang mengantuk tidak panik.',
          'Polanya sama: menyebut harga di muka mengubah kejutan menjadi sesuatu yang sudah diperhitungkan.') +
        p('Bengkel yang jujur juga melakukannya: “Kami pasang yang ini, lebih murah, tapi umurnya setengah dari yang asli.” Ketika suku cadang itu aus lebih cepat, kamu kembali ke bengkel yang sama tanpa rasa tertipu.') },
      { id: 'batas', title: 'Batasnya', body:
        p('Menulis sebuah pengorbanan tidak membuatnya boleh. “Kami tahu data penumpang bisa dibaca orang lain, dan menerimanya” tetap salah, serapi apa pun catatannya. Ada harga yang tidak berhak kalian bayarkan atas nama pengguna.',
          'Satu catatan juga cukup memuat satu atau dua pengorbanan terbesar. Daftar berisi lima belas kemungkinan buruk akan dibaca seperti syarat dan ketentuan: digulir sampai bawah, lalu dilupakan.',
          'Coba buka catatan keputusan terakhir di timmu, dan cari kalimat tentang apa yang dilepaskan. Kalau tidak ada, tanyakan kepada orang yang dulu tidak setuju. Ia hampir pasti masih ingat, dan bisa menyebutkannya dalam satu napas.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w47-28-mitos-keputusan-jangan-dibuka-lagi',
    title: 'Mitos: Kalau Sudah Diputuskan, Jangan Dibuka Lagi',
    excerpt: 'Keputusan yang digugat setiap pekan melelahkan, keputusan yang tidak boleh ditinjau membahayakan. Ada cara menentukan sejak awal kapan pintunya boleh dibuka.',
    tags: ['Pengambilan keputusan', 'Kerja tim'],
    lead: '“Itu kan sudah diputuskan.” Kadang kalimat ini menyelamatkan rapat. Kadang ia menutup telinga tepat ketika keadaan sudah berubah.',
    sections: [
      { id: 'lelah', title: 'Lahir dari kelelahan yang nyata', body:
        p('Siapa pun yang pernah berada di tim yang tidak bisa menutup pembahasan akan mengerti daya tarik mitos ini. Senin kalian memilih, Rabu ada yang berkata “aku kepikiran lagi”, Jumat semuanya kembali ke papan tulis. Kode ditulis dua kali, dibuang dua kali.',
          'Lalu seseorang membuat aturan: yang sudah diputuskan tidak dibuka lagi. Rasanya seperti jendela yang ditutup saat hujan. Tim kembali bekerja, dan aturan itu dikenang sebagai penyelamat.') +
        p('Jadi mitos ini menyembuhkan penyakit sungguhan. Masalahnya, obat yang sama terus diminum setelah penyakitnya pergi.') },
      { id: 'beku', title: 'Ketika keputusan ikut membeku', body:
        p('Sekarang ambil contoh aplikasi koperasi simpan pinjam. Dua tahun lalu kalian memutuskan bahwa pengurus menyetujui setiap pinjaman satu per satu. Anggotanya masih enam puluh orang, pengurusnya mengenal semuanya, dan keputusan itu tepat.',
          'Anggotanya kini ratusan. Pengajuan menumpuk, pengurus menyetujui sambil menonton televisi, dan pemeriksaan yang dulu teliti berubah menjadi ketukan jempol. Seorang rekan baru bertanya apakah caranya perlu dipikir ulang. Jawaban yang ia terima: “Itu sudah diputuskan.”',
          'Kalimat itu menghormati keputusan dan mengabaikan alasannya. Dulu persetujuan satu per satu dipilih karena pengurus sempat memeriksa. Alasan itu sudah tidak ada, sementara aturannya masih berdiri.') +
        p('Kerugiannya merembet. Setelah satu kali ditolak seperti itu, rekan baru tersebut tidak akan mengangkat hal berikutnya. Tim menjadi tenang karena orang berhenti melaporkan apa yang mereka lihat.') },
      { id: 'beda', title: 'Dua cara membuka yang terlihat mirip', body:
        p('Yang melelahkan sebenarnya pembukaan ulang tanpa bahan baru. Yang berguna adalah pembukaan ulang karena keadaannya berganti. Dari luar keduanya sama-sama berbunyi “bisakah kita bahas lagi?”') +
        quad('Haruskah dibuka lagi?', 'Letakkan permintaan yang kamu terima di salah satu kotak.',
          ['Tidak ada hal baru', 'Ada hal baru'], ['Dampaknya besar', 'Dampaknya kecil'],
          [['Dengarkan, jangan ubah dulu', 'Tanyakan apa yang masih mengganjal.'],
            ['Buka sekarang', 'Alasan lama mungkin sudah gugur.'],
            ['Biarkan tertutup', 'Jalankan sampai waktu tinjau.'],
            ['Catat untuk nanti', 'Bahas pada jadwal tinjauan.']], 1) +
        p('Kotak kiri atas sering disalahpahami. Orang yang kembali tanpa fakta baru mungkin sedang memberi tahu bahwa keberatannya tidak pernah tercatat. Menambahkan satu kalimat tentang kekhawatirannya ke dalam catatan sering lebih manjur daripada membuka ulang pilihannya.') },
      { id: 'pintu', title: 'Pasang pintu sejak awal', body:
        p('Kalian tidak harus memilih antara jendela yang selalu terbuka dan tembok. Tulis syarat peninjauannya pada hari keputusan dibuat, saat semua orang masih tenang.') +
        table(['Jenis syarat', 'Contoh untuk koperasi'],
          ['Jumlah', 'Pengajuan lebih dari dua puluh sehari'],
          ['Kejadian', 'Satu pinjaman macet yang seharusnya tertangkap'],
          ['Waktu', 'Setelah rapat anggota tahunan'],
          ['Perubahan luar', 'Aturan baru dari dinas terkait']) +
        p('Pilih satu atau dua, dan pastikan ada yang akan menyadarinya. Syarat “kalau pengurus kewalahan” terdengar masuk akal, tetapi tidak ada yang bisa menunjuk hari ketika itu terjadi. Dua puluh pengajuan sehari bisa dilihat di layar.',
          'Sebelum syaratnya terpenuhi, jalankan dengan sungguh-sungguh, termasuk oleh orang yang dulu memilih cara lain. Keputusan yang dijalankan setengah hati tidak akan menghasilkan bukti apa pun, baik untuk membela maupun menggantinya.') +
        p('Untuk koperasi tadi, satu baris yang ditulis dua tahun lalu sudah cukup mengubah ceritanya. Rekan baru tidak perlu memberanikan diri menggugat keputusan orang lama. Ia tinggal menunjuk angka di layar, lalu menunjuk catatannya.') },
      { id: 'jawab', title: 'Pengganti kalimat penutup telinga', body:
        chat('Rekan ingin membahas lagi', 'Contoh jawaban yang menjaga keputusan sekaligus menjaga orangnya.',
          { who: 'Rekan', text: 'Soal persetujuan pinjaman, bisa dibahas lagi nggak?' },
          { who: 'Kamu', text: 'Bisa. Apa yang berubah sejak terakhir kita putuskan?', me: true },
          { who: 'Rekan', text: 'Kemarin masuk tiga puluh pengajuan. Pengurus menyetujui semuanya dalam sepuluh menit.' },
          { who: 'Kamu', text: 'Itu lewat dari batas yang kita tulis. Besok kita buka.', me: true }) +
        p('Pertanyaan “apa yang berubah?” tidak menolak dan tidak langsung menyetujui. Kalau jawabannya “nggak ada, cuma kepikiran”, kalian berdua bisa tersenyum dan melanjutkan pekerjaan.',
          'Nadanya perlu dijaga. Diucapkan dengan alis terangkat, pertanyaan itu berubah menjadi ujian. Ucapkan seperti kamu memang ingin tahu, karena bisa jadi ia melihat sesuatu yang belum sampai ke mejamu.') },
      { id: 'benar', title: 'Kapan mitos ini layak diikuti', body:
        p('Ada keputusan yang memang mahal kalau digoyang. Dua hari sebelum rilis, membuka lagi pilihan rancangan biasanya hanya menambah risiko. Keputusan tentang urutan kerja yang sudah dijanjikan ke pihak lain juga butuh alasan yang jauh lebih berat untuk diubah.',
          'Pengecualian ke arah sebaliknya juga ada. Kalau ditemukan bahaya bagi data atau uang anggota, jangan menunggu syarat tinjau. Angkat hari itu juga.',
          'Di antara keduanya, pegang ini: ' + b('keputusan dihormati dengan menjalankannya, dan alasannya dihormati dengan memeriksanya') + '. Buka satu keputusan lama di timmu, lalu tambahkan satu baris: ditinjau kalau apa.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w47-29-catatan-keputusan-empat-baris',
    title: 'Mengisi Catatan Keputusan Empat Baris Sebelum Bubar',
    excerpt: 'Template siap salin, contoh aplikasi sewa lapangan futsal dari draf buruk sampai layak dipakai, dan cara menautkannya dari kode supaya orang menemukannya.',
    tags: ['Catatan keputusan', 'Dokumentasi'],
    lead: 'Empat baris, tiga menit, dan semua orang masih berdiri di ruangan. Kalau ditunda sampai besok, waktu yang sama hanya menghasilkan dua baris.',
    sections: [
      { id: 'bentuk', title: 'Bentuknya', body:
        pre('Keputusan: [apa yang dipilih, satu kalimat]\nAlasan: [fakta yang paling menentukan]\nYang dikorbankan: [siapa yang akan kesal, dan kapan]\nDitinjau kalau: [kejadian atau angka yang jelas]') +
        p('Tambahkan tanggal dan nama orang yang hadir kalau tempat menyimpannya belum mencatat itu secara otomatis. Jangan menambah kolom lain dulu. Template yang panjang akan diisi dua kali, lalu ditinggalkan.') },
      { id: 'draf', title: 'Draf pertama biasanya begini', body:
        p('Kalian membuat aplikasi sewa lapangan futsal. Perselisihannya soal pembatalan: uang muka dikembalikan penuh, atau hangus? Setelah berdiskusi dengan pengelola lapangan, kalian sepakat. Seseorang mengetik:') +
        quote('Keputusan: pakai aturan H-1. Alasan: lebih adil. Yang dikorbankan: fleksibilitas. Ditinjau kalau: perlu.') +
        p('Keempat baris terisi dan hampir tidak ada yang bisa dipakai. Orang yang membacanya bulan depan akan bertanya hal yang sama seperti sebelum membaca. Mari dibetulkan satu per satu.') +
        p('Draf seperti ini lahir karena penulisnya masih menyimpan seluruh konteks di kepala. Baginya “aturan H-1” sudah terang benderang. Karena itu mintalah orang lain membacanya, lebih baik lagi kalau ia tidak ikut berdiskusi. Setiap pertanyaan yang ia ajukan menunjukkan baris yang harus dibetulkan.') },
      { id: 'betul', title: 'Membetulkannya baris demi baris', body:
        table(['Baris', 'Pertanyaan penguji', 'Hasil perbaikan'],
          ['Keputusan', 'Bisakah orang menulis kodenya dari kalimat ini?', 'Uang muka kembali penuh kalau batal paling lambat 24 jam sebelum jam main. Setelah itu hangus.'],
          ['Alasan', 'Fakta apa yang membuat kita berhenti berdebat?', 'Pengelola biasanya masih bisa mencari penyewa pengganti dalam sehari, hampir tidak pernah dalam tiga jam.'],
          ['Yang dikorbankan', 'Siapa yang akan marah, di mana ia saat itu?', 'Penyewa yang batal karena hujan deras sore itu tetap kehilangan uangnya.'],
          ['Ditinjau kalau', 'Bagaimana kita tahu harinya sudah tiba?', 'Ada lebih dari lima keluhan soal hujan dalam sebulan.']) +
        p('Baris kedua sekarang memuat fakta yang didapat dari pengelola, sehingga siapa pun bisa memeriksanya lagi. Kata “adil” tidak bisa diperiksa. Baris ketiga membuatmu sedikit tidak nyaman, dan itu tanda ia jujur.',
          'Perbaikan baris pertama juga membuka pertanyaan yang terlewat: 24 jam dihitung dari waktu server atau waktu lapangan? Untuk satu kota tidak jadi soal. Untuk pengelola dengan cabang di zona waktu berbeda, kalian perlu menambahkan “waktu setempat di lapangan”.') },
      { id: 'tautkan', title: 'Menautkannya dari kode', body:
        p('Taruh catatannya di utas perdebatan, lalu beri penunjuk di kode. Cukup satu baris komentar di dekat aturannya:') +
        pre('// Batas 24 jam, disepakati dengan pengelola lapangan.\n// Alasan dan syarat tinjau: docs/keputusan/pembatalan.md\nconst BATAS_BATAL_JAM = 24;') +
        p('Berkas di dalam repositori lebih tahan lama daripada tautan ke aplikasi obrolan, karena ia ikut berpindah bersama kodenya. Kalau timmu sudah punya tempat lain yang rajin dibuka, pakai tempat itu. Yang penting orang yang hendak mengganti angka ' + c('24') + ' menabrak penunjuknya lebih dulu.') },
      { id: 'kebiasaan', title: 'Supaya benar-benar terisi', body:
        cycle('Dari obrolan sampai tinjauan', 'Lingkaran ini berhenti kalau langkah ketiga tidak punya pemilik.', 'Catatan',
          ['Sepakat', 'ucapkan hasilnya dalam satu kalimat.'],
          ['Tulis', 'satu orang mengetik, semua membaca.'],
          ['Tunjuk pengawas', 'siapa yang akan melihat syarat tinjaunya.'],
          ['Jalankan', 'tanpa menggugat di tengah jalan.'],
          ['Tinjau', 'perbarui catatan yang sama, jangan buat perdebatan baru.']) +
        p('Untuk contoh futsal, pengawasnya bisa orang yang memegang kotak keluhan pelanggan. Ia tidak perlu mengerti kodenya. Ia hanya perlu tahu bahwa keluhan soal hujan sedang dihitung.') +
        p('Ketika saat meninjau tiba, buka catatan lamanya dan tambahkan hasilnya di bawah: tetap, atau diganti dengan apa dan karena apa. Jangan menghapus versi pertama. Rangkaian empat baris dari tahun ke tahun menceritakan bagaimana aplikasinya belajar, dan pembaca berikutnya bisa melihat alasan mana yang sudah gugur.',
          'Kalau tidak seorang pun mau menjadi pengawas, syarat tinjaunya mungkin terlalu rumit. Ganti dengan tanggal, lalu pasang pengingat di kalender bersama. Kurang tepat, tetapi pasti datang.') },
      { id: 'cek', title: 'Periksa sebelum mengirim', body:
        checks('Catatan ini siap kalau',
          'Orang yang tidak hadir bisa menjalankannya tanpa bertanya.',
          'Alasannya fakta, dan tertulis dari siapa datangnya.',
          'Yang dikorbankan menyebut orang dan kejadian.',
          'Syarat tinjaunya bisa dilihat atau dihitung.',
          'Orang yang usulnya tidak dipilih sudah membacanya dan merasa itu adil.',
          'Ada penunjuk dari kode ke catatan ini.') +
        p('Butir kelima jangan dilewati. Kalau ia merasa pendapatnya dipelintir, betulkan kalimatnya saat itu juga.',
          'Empat baris ini cukup untuk keputusan harian. Rancangan besar yang membandingkan banyak pilihan pantas mendapat dokumen lebih panjang, dan empat baris tadi tetap berguna sebagai pembukanya. Untuk hari ini, salin templatenya ke tempat timmu biasa berdiskusi, lalu isi satu dari keputusan pekan ini.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w47-30-bagian-aplikasi-yang-memang-begitu',
    title: 'Menggali Bagian Aplikasi yang “Memang Begitu dari Dulu”',
    excerpt: 'Setiap aplikasi punya sudut yang dihindari semua orang dan alasannya sudah terlupakan. Lima pertanyaan untuk menggali keputusan yang tidak ada catatannya.',
    tags: ['Refleksi', 'Kode lama'],
    lead: 'Pesanan baru tidak bisa masuk antara pukul 23.55 dan 00.05. Tidak ada yang tahu kenapa. Semua orang tahu jangan disentuh.',
    sections: [
      { id: 'pilih', title: 'Tunjuk satu sudutnya', body:
        p('Kamu mungkin langsung teringat satu bagian di aplikasimu. Bisa jeda yang aneh, kolom yang wajib diisi tanpa guna yang jelas, atau pengecualian untuk satu pelanggan lama. Kalau ditanya, orang menjawab “memang begitu dari dulu”.',
          'Tulis satu saja. Gambarkan apa yang terlihat, tanpa menilai. “Laporan harian menolak cabang nomor tujuh” sudah cukup. Belum perlu menyebutnya kode jelek, karena kamu belum tahu ceritanya.') +
        p('Pilih yang ukurannya sedang. Kalau terlalu besar, seperti “seluruh modul pembayaran”, kamu akan tersesat di jawabannya. Kalau terlalu kecil, tidak ada yang peduli untuk mengingatnya. Jeda sepuluh menit di tengah malam adalah ukuran yang pas: terlihat, aneh, dan pernah membuat seseorang mengernyit.') },
      { id: 'jawaban', title: 'Pertanyaan pertama: jawaban apa yang beredar?', body:
        p('Tanyakan ke dua atau tiga orang, dan bandingkan jawabannya. Yang kamu cari adalah jenisnya.') +
        chat('Satu pertanyaan, empat jawaban', 'Contoh untuk jeda tengah malam di atas.',
          { who: 'Kamu', text: 'Kenapa pesanan ditutup sepuluh menit tiap tengah malam?', me: true },
          { who: 'Rekan lama', text: 'Kayaknya buat tutup buku. Tanya bagian keuangan.' },
          { who: 'Rekan baru', text: 'Kukira itu bug.' },
          { who: 'Operasional', text: 'Dulu pernah ada nota dobel. Setelah itu aman.' },
          { who: 'Pimpinan', text: 'Jangan diutak-atik, ya.' }) +
        p('Jawaban ketiga paling berharga karena menyebut kejadian. Jawaban keempat paling perlu diperhatikan. Ketika alasan sudah hilang, yang tersisa adalah rasa takut, dan rasa takut diwariskan jauh lebih awet daripada penjelasan.') },
      { id: 'pernah', title: 'Pertanyaan kedua: pernahkah ada yang mencoba?', body:
        ul(b('Pernah, lalu sesuatu rusak.') + ' Catat apa yang rusak. Itu petunjuk terbaik tentang alasan aslinya.',
          b('Pernah, dan tidak terjadi apa-apa.') + ' Kenapa dikembalikan? Mungkin alasannya memang sudah gugur dan tidak ada yang berani menyatakannya.',
          b('Tidak pernah.') + ' Kalian sedang membayar sesuatu tanpa tahu apakah masih perlu.',
          b('Tidak ada yang tahu.') + ' Coba lihat riwayat perubahannya. Pesan commit yang pendek pun kadang memuat nomor tiket atau nama pelanggan.') +
        p('Jawaban kedua sering membawa kejutan. Orang yang pernah mencobanya mungkin sudah tahu bahwa bagian itu aman dihapus, lalu mundur karena tidak ada yang mau ikut bertanggung jawab. Kamu bisa menjadi orang kedua itu, dengan mencobanya bersama di lingkungan uji dan menuliskan hasilnya.') },
      { id: 'harga', title: 'Pertanyaan ketiga: berapa harganya sekarang?', body:
        p('Sudut yang tidak bisa dijelaskan tetap menagih. Bentuk tagihannya jarang disebut biaya, sehingga tidak masuk hitungan siapa pun.') +
        table(['Yang terjadi', 'Siapa yang membayar'],
          ['Setiap rekan baru menanyakannya', 'Orang yang harus menjawab “nggak tahu”'],
          ['Fitur baru dibuat memutar menghindarinya', 'Perawat kode di tahun-tahun berikutnya'],
          ['Pelanggan tengah malam ditolak', 'Pelanggan, dan pemasukan yang tidak tercatat'],
          ['Tidak ada yang berani memperbarui bagian itu', 'Seluruh tim, saat pembaruan akhirnya wajib']) +
        p('Tandai baris yang cocok dengan sudut pilihanmu. Kalau tidak ada satu pun, mungkin keanehan itu murah dan boleh dibiarkan. Keanehan tidak selalu harus diselesaikan.') },
      { id: 'simpan', title: 'Pertanyaan keempat: di mana timmu menyimpan alasan?', body:
        p('Jawab dengan jujur untuk keputusan yang dibuat bulan lalu, sebab kebiasaan sekaranglah yang akan melahirkan sudut misterius berikutnya.') +
        vs('Tempat menyimpan dan umurnya', 'Disimpan di', 'Yang biasanya terjadi',
          ['Kepala satu orang', 'Hilang saat ia pindah kerja'],
          ['Grup obrolan', 'Tenggelam, dan sulit dicari tanpa kata yang tepat'],
          ['Tiket yang ditutup', 'Bertahan selama alat tiketnya tidak diganti'],
          ['Di samping kodenya', 'Ikut dibaca oleh orang yang hendak mengubahnya']) +
        p('Kalau jawabanmu baris pertama, tanyakan siapa orangnya dan kapan terakhir kali seseorang mengajaknya bercerita. Satu jam bersamanya bisa menyelamatkan banyak keputusan yang belum tertulis.') +
        p('Jangan memakai jawabannya untuk menyalahkan siapa pun. Orang yang dulu membuat keputusan itu mungkin bekerja sendirian, dikejar tanggal, dan mengira aplikasinya hanya akan dipakai setahun. Kamu mencari tempat penyimpanan yang lebih baik, dan itu bisa dimulai tanpa mengadili masa lalu.') },
      { id: 'kelima', title: 'Pertanyaan kelima: keputusanmu yang mana?', body:
        p('Sekarang arahkan ke dirimu. Pilihan apa yang kamu buat tahun ini dan akan disebut “memang begitu” oleh orang lain? Batas waktu yang kamu tentukan sambil lalu, cabang khusus untuk satu klien, urutan yang harus persis begitu.',
          'Kamu bisa menjelaskannya hari ini tanpa berpikir. Itu ukuran yang bagus: semakin mudah kamu menjawab sekarang, semakin murah menuliskannya, dan semakin mudah pula kamu menganggapnya tidak perlu ditulis.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pilih salah satu. Tambahkan komentar satu kalimat pada keputusanmu sendiri yang paling mungkin membingungkan orang. Atau tulis apa yang kamu ketahui tentang sudut misterius tadi, lengkap dengan tanda tanyanya:') +
        quote('“Pesanan ditutup 23.55 sampai 00.05. Menurut operasional, dulu ada nota ganda saat tutup buku. Belum dipastikan apakah masih perlu. Tanya [nama] sebelum mengubah.”') +
        p('Catatan itu belum menyelesaikan misterinya. Tetapi orang berikutnya akan mulai dari dugaan yang bisa diperiksa, dan ia tidak perlu lagi mewarisi rasa takut tanpa cerita.') },
    ],
  },
];
