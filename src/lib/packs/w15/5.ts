import { p, ul, ol, b, quote, pre, table, vs, checks, story, chat, fig, node, arr, row, pair, anatomy, receipt, screens, quad, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w15-25-formulir-laporan-yang-ramah',
    title: 'Formulir Laporan yang Tetap Diisi Saat Orang Sibuk',
    excerpt: 'Perbaiki pesan di layar dulu, lalu buat formulir tiga pertanyaan yang boleh dikirim setengah kosong. Termasuk ongkos yang sering lupa dihitung.',
    tags: ['UX', 'Laporan bug'],
    lead: 'Seorang kurir berdiri di depan pagar, paket di tangan kiri, ponsel di tangan kanan, dan aplikasinya menolak foto bukti kirim. Kalau formulir laporanmu tidak bisa diisi dengan satu jempol di sana, formulir itu belum jadi.',
    sections: [
      { id: 'layar', title: 'Mulai dari layar yang gagal', body:
        p('Godaan pertama adalah langsung membuat formulir. Tahan sebentar. Sebagian laporan ada karena layar tidak menjelaskan apa-apa, dan formulir hanya akan mengumpulkan akibatnya.',
          'Lihat kasus kurir tadi. Fotonya ditolak karena ukurannya melewati batas, sedangkan layar menulis “Upload gagal”. Kalau kalimatnya diganti menjadi “Foto terlalu besar. Kami kecilkan otomatis, coba kirim lagi”, dan aplikasinya memang melakukan itu, laporan semacam ini berhenti datang.',
          'Jadi, urutannya: kurangi dulu alasan orang melapor, kemudian mudahkan laporan yang tersisa. Ambil beberapa laporan terakhir dan tandai mana yang sebenarnya bisa dijawab oleh satu kalimat di layar.',
          'Biasanya ada beberapa yang langsung gugur. Setiap laporan yang gugur berarti satu kurir tidak perlu berhenti di pinggir jalan untuk mengetik, dan satu pesan berkurang dari daftar yang harus kamu balas.') },
      { id: 'tiga', title: 'Tiga pertanyaan, selebihnya otomatis', body:
        p('Untuk laporan yang tersisa, formulirnya cukup memuat hal yang hanya diketahui manusia. Semua yang bisa dibaca mesin diisi oleh mesin.') +
        fig('Isi formulir di aplikasi kurir', 'Kotak yang disorot diisi orang. Kotak di bawahnya terisi sendiri.',
          row(pair(node('Sedang mau apa?', 'Kirim foto bukti', true), node('Jam dan halaman', 'terisi sendiri')),
            pair(node('Apa yang muncul?', '“Upload gagal”', true), node('Versi aplikasi', 'terisi sendiri')),
            pair(node('Apa yang berbeda?', 'HP baru', true), node('Akun dan wilayah', 'terisi sendiri')))) +
        p('Letakkan tombol Laporkan tepat di sebelah pesan gagalnya. Orang yang harus mencari menu Bantuan, lalu Hubungi Kami, lalu memilih kategori, sudah kehilangan konteks dan kesabarannya di tengah jalan. Dari tombol itu, aplikasi juga bisa membawa kode rujukan kegagalan yang baru saja terjadi.') },
      { id: 'kirim', title: 'Boleh dikirim walau belum lengkap', body:
        p('Buat tombol Kirim aktif begitu ada satu jawaban. Keputusan ini sering diperdebatkan, sebab data yang bolong terasa seperti kegagalan rancangan. Lihat dari sisi kurir: ia bisa memberimu satu jawaban sekarang, atau tidak memberi apa-apa.') +
        vs('Dua cara memandang formulir', 'Formulir pendataan', 'Pembuka percakapan',
          ['Harus lengkap sebelum masuk', 'Masuk dulu, dilengkapi kemudian'],
          ['Kategori dipilih pelapor', 'Kategori ditentukan tim'],
          ['Selesai saat tombol Kirim ditekan', 'Dimulai saat tombol Kirim ditekan'],
          ['Balasannya nomor tiket', 'Balasannya nomor tiket dan perkiraan kabar']) +
        p('Sinyal juga perlu dipikirkan. Kurir sering berada di tempat yang koneksinya buruk, dan laporan tentang kegagalan jaringan akan ikut gagal terkirim. Simpan laporan di ponsel lebih dulu, beri tanda “menunggu dikirim”, lalu kirim saat koneksi kembali.') },
      { id: 'privasi', title: 'Isi otomatis pun ada batasnya', body:
        p('Kemampuan mengambil data tidak sama dengan izin untuk mengambilnya. Versi aplikasi, jam, dan halaman terakhir biasanya wajar. Lokasi persis, isi percakapan, atau tangkapan layar yang memuat alamat pelanggan memerlukan pertimbangan lain.',
          'Tampilkan apa saja yang ikut terkirim dalam satu baris yang bisa dibuka, misalnya “Ikut dikirim: jam, versi aplikasi, nama halaman”. Tangkapan layar sebaiknya diperlihatkan dulu dan boleh dihapus. Orang lebih berani melapor ketika tahu apa yang keluar dari ponselnya.') },
      { id: 'ongkos', title: 'Ongkos yang tidak tampak di kode', body:
        p('Formulirnya mungkin selesai dalam beberapa hari. Yang berjalan terus adalah pekerjaan sesudahnya.') +
        receipt('Harga sebuah formulir ramah', 'Tidak ada angka di sini, karena besarnya tergantung jumlah pemakaimu.', 'komitmen harian',
          ['Menulis ulang pesan-pesan gagal', 'beberapa hari kerja'],
          ['Laporan yang masuk bertambah', 'waktu membaca setiap hari'],
          ['Setiap pelapor berharap dibalas', 'satu orang bertugas'],
          ['Menutup laporan dengan kabar', 'satu kalimat per laporan']) +
        p('Jumlah laporan kemungkinan naik setelah formulir terpasang. Sebelum ada yang menyimpulkan bahwa aplikasinya memburuk, jelaskan kepada tim dan atasan bahwa masalah lama kini terdengar. Tentukan juga siapa yang membaca setiap pagi. Tanpa jawaban, formulir seramah apa pun akan ditinggalkan, dan kurir kembali mengeluh di grup mereka sendiri.') },
      { id: 'kapan', title: 'Kapan formulir belum diperlukan', body:
        p('Kalau pemakainya sepuluh orang dan semuanya bisa mengetuk pintumu, grup percakapan sudah memadai. Formulir mulai berguna ketika laporan tercecer, saat pertanyaan yang sama terus kamu ulang, atau ketika orang yang melapor tidak kamu kenal.',
          'Sisakan pula jalur cepat untuk keadaan darurat. Kurir yang tidak bisa masuk ke aplikasi sama sekali tidak akan bisa membuka formulir di dalamnya. Satu nomor yang bisa dihubungi, ditulis di tempat yang mudah ditemukan, menyelamatkan pagi yang seperti itu.',
          'Sesudah formulirnya hidup, uji dengan pertanyaan pembuka tulisan ini: ' + b('bisakah dikirim dengan satu jempol, di depan pagar, sambil memegang paket?')) },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w15-26-helaan-napas-di-isian-ketiga',
    title: 'Helaan Napas di Isian Ketiga',
    excerpt: 'Kamu bangga dengan formulir sembilan isian. Orang pertama yang mencobanya menggulir ke bawah, lalu menghela napas. Baca tandanya sebelum formulir dirilis.',
    tags: ['UX', 'Uji coba'],
    lead: 'Formulirnya rapi: sembilan isian, tiga pilihan, satu kotak unggah. Kamu menyodorkan tablet kepada kader posyandu yang sedang beristirahat, lalu melihat jarinya berhenti di tengah layar.',
    sections: [
      { id: 'momen', title: 'Lima detik yang paling jujur', body:
        p('Ia mengisi yang pertama. Mengisi yang kedua. Lalu ia menggulir ke bawah, sekadar ingin tahu masih seberapa panjang. Ada helaan napas pendek, senyum sopan, dan pertanyaan yang sudah kamu duga: “Kalau lewat grup saja, boleh?”',
          'Momen itu mudah sekali ditepis. Kamu bisa menjelaskan kenapa setiap isian penting. Kamu bisa bilang nanti juga terbiasa. Padahal orang di depanmu baru saja memberi hasil uji paling murah yang bisa kamu dapat, sebelum satu baris pun dirilis.',
          'Helaan napas itu juga lebih berharga daripada pendapatnya. Kalau kamu bertanya “formulirnya bagaimana?”, ia hampir pasti menjawab “bagus kok”. Tubuhnya sudah lebih dulu menjawab ketika jarinya berhenti.') },
      { id: 'terjadi', title: 'Yang sedang ia hitung', body:
        p('Saat menggulir ke bawah, orang menimbang tenaga yang dibutuhkan dengan manfaat yang ia harapkan. Di sisi tenaga ada isian yang tidak ia mengerti. Di sisi manfaat ada pengalaman lama: laporan yang pernah ia kirim dan tidak pernah dijawab.') +
        chat('Isi pikiran di balik senyum sopan', 'Percakapan batin yang jarang diucapkan kepada pembuat formulir.',
          { who: 'Isian 3', text: 'Versi aplikasi *' },
          { who: 'Kader', text: 'Versi? Itu lihatnya di mana?', me: true },
          { who: 'Isian 5', text: 'Tingkat keparahan: rendah, sedang, tinggi, kritis *' },
          { who: 'Kader', text: 'Kalau kupilih kritis, nanti dikira berlebihan.', me: true },
          { who: 'Isian 8', text: 'Langkah untuk mengulang masalah *' },
          { who: 'Kader', text: 'Timbangan bayinya sudah ditunggu. Nanti saja.', me: true }) +
        p('“Nanti saja” biasanya berarti tidak pernah. Kejadiannya akan dicatat di buku, atau dilupakan.') },
      { id: 'tanda', title: 'Tanda sebelum helaan napas', body:
        p('Kamu bisa menangkapnya lebih awal kalau tahu apa yang diperhatikan. Duduklah di samping, bukan di depan, dan lihat tangannya:') +
        table(['Yang kamu lihat', 'Kemungkinan artinya'],
          ['Menggulir sampai bawah sebelum mengisi', 'Sedang mengukur panjangnya'],
          ['Jari berhenti di atas satu isian', 'Tidak paham pertanyaannya'],
          ['Menoleh kepadamu', 'Takut salah menjawab'],
          ['Mengetik satu huruf atau tanda titik', 'Hanya ingin lolos'],
          ['Membaca isian keras-keras', 'Kata yang dipakai asing baginya']) +
        p('Catat isian tempat jarinya berhenti. Biasanya cuma dua atau tiga isian yang menyumbang hampir seluruh rasa beratnya.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah ia menyerahkan tablet', body:
        ol(b('Ucapkan terima kasih, jangan membela.') + ' Penjelasan apa pun akan membuatnya menahan kritik berikutnya. Cukup bertanya, “Bagian mana yang paling bikin malas?”',
          b('Minta ia bercerita tanpa formulir.') + ' “Kalau tadi aplikasinya bermasalah, Ibu akan bilang apa ke saya?” Tulis kalimatnya. Itulah isi formulir yang sebenarnya.',
          b('Coret di depannya.') + ' Untuk tiap isian, tanyakan pada dirimu apakah aplikasi bisa mengetahuinya sendiri, dan keputusan apa yang berubah karena jawabannya.',
          b('Uji lagi versi yang tersisa.') + ' Selembar kertas sudah cukup. Tidak perlu membuka kode.') +
        story('Dari sembilan ke tiga', 'Contoh pencoretan. Tiap isian harus punya alasan untuk tinggal.',
          { at: 'Isian 1–3', title: 'Nama, jam, versi', text: 'Aplikasi sudah tahu. Dicoret dan diisi otomatis.', mood: 'up' },
          { at: 'Isian 4–5', title: 'Kategori dan keparahan', text: 'Itu penilaian tim. Dipindahkan ke layar petugas.', mood: 'up' },
          { at: 'Isian 6', title: 'Judul laporan', text: 'Bisa diambil dari jawaban pertama. Dicoret.', mood: 'up' },
          { at: 'Isian 7–9', title: 'Cerita kejadiannya', text: 'Hanya kader yang tahu. Tinggal, dengan bahasa sehari-hari.', tag: 'inti' }) },
      { id: 'sayang', title: 'Rasa sayang pada isian yang dicoret', body:
        p('Mencoret isian yang sudah kamu rancang terasa seperti kemunduran. Biasanya ada suara yang berkata, “Tapi kalau nanti butuh?” Jawab dengan ujian sederhana: sebutkan satu keputusan yang akan berbeda karena data itu. Kalau tidak ketemu dalam semenit, simpan di daftar tunggu.',
          'Isian yang benar-benar dibutuhkan akan menampakkan dirinya. Kamu akan mendapati dirimu menanyakan hal yang sama kepada tiga pelapor berturut-turut. Saat itulah ia layak masuk, dan kamu tahu persis bagaimana menanyakannya dengan bahasa mereka.') },
      { id: 'kecuali', title: 'Kalau orangnya diam saja', body:
        p('Tidak semua orang menghela napas di depanmu. Ada yang mengisi semuanya sampai selesai karena sungkan, apalagi kalau kamu dianggap tamu atau atasan. Hati-hati dengan hasil yang terlalu mulus.',
          'Tanyakan apakah ia akan mengisinya saat posyandu sedang ramai. Lalu perhatikan jeda sebelum jawabannya. Jeda itu bicara lebih jujur daripada kata “bisa kok”.',
          'Cara lain adalah menitipkan formulirnya selama satu hari kegiatan, lalu datang lagi tanpa bertanya. Lihat berapa laporan yang masuk, dan bandingkan dengan apa yang ia ceritakan sambil mengobrol. Selisih antara keduanya adalah masalah yang ia alami tetapi tidak sanggup ia tuliskan. Dari sana kamu tahu apakah versi tiga isianmu sudah cukup ringan, atau masih ada satu pertanyaan yang diam-diam membuat orang menunda.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w15-27-bagi-tugas-orang-dan-aplikasi',
    title: 'Siapa yang Mengisi Apa: Bagi Tugas Orang dan Aplikasi',
    excerpt: 'Aplikasi mengisi yang ia tahu, orang mengisi yang hanya ia tahu. Garis sederhana ini merapikan laporan bug dan hampir semua formulir lain di aplikasimu.',
    tags: ['UX', 'Desain formulir'],
    lead: 'Setiap isian adalah sebuah tugas. Kalau orang diminta mengetik nomor versi aplikasi, ada tugas milik mesin yang salah kirim ke meja manusia.',
    sections: [
      { id: 'garis', title: 'Garis pembaginya', body:
        p('Bayangkan formulir laporan sebagai kerja sama dua pihak yang sama-sama melihat kejadian, dari sisi berbeda. Aplikasi melihat jam, versi, halaman, akun, dan permintaan yang gagal. Orang melihat antrean di depannya, niatnya sendiri, dan hal ganjil yang terjadi sebelum layar dibuka.',
          'Prinsipnya: ' + b('minta kepada tiap pihak hanya hal yang ia ketahui lebih baik daripada pihak lain') + '. Kalau dua-duanya tahu, serahkan kepada mesin, karena ia tidak lelah dan tidak salah ketik.') },
      { id: 'mengapa', title: 'Kenapa pembagian ini bekerja', body:
        p('Alasan pertama adalah ketelitian. Orang yang diminta menulis jam kejadian akan membulatkannya, atau menuliskan jam saat ia melapor. Mesin mencatatnya sampai detik. Untuk mencari satu baris di catatan server, selisih seperempat jam sangat terasa.',
          'Alasan kedua adalah tenaga. Perhatian seseorang yang sedang kesal itu terbatas. Kalau habis untuk mencari nomor versi di menu Tentang, tidak ada sisa untuk mengingat bahwa tadi ada orang lain yang memakai perangkatnya. Kamu menukar keterangan langka dengan keterangan yang sebenarnya gratis.',
          'Alasan ketiga adalah rasa hormat. Formulir yang menanyakan hal yang sudah jelas ia ketahui memberi pesan bahwa waktunya tidak dihitung.',
          'Ketiganya saling menguatkan. Isian yang diisi mesin menjadi lebih akurat, dan orang yang tidak dibebani menjawab sisanya dengan lebih sungguh-sungguh.') },
      { id: 'peta', title: 'Empat jenis keterangan', body:
        p('Tidak semua isian jatuh rapi ke dua kubu. Peta berikut membantu saat kamu ragu, dengan contoh aplikasi sewa sepeda.') +
        quad('Siapa yang tahu?', 'Kotak yang disorot layak ditanyakan kepada orang. Tiga lainnya punya jalan yang lebih baik.',
          ['Aplikasi tidak tahu', 'Aplikasi tahu'], ['Orang tahu', 'Orang tidak tahu'],
          [['Tanyakan', 'Mau kembalikan sepeda, rantainya lepas'], ['Isikan, minta konfirmasi', 'Stasiun terakhir'], ['Cari sendiri', 'Penyebab kuncinya macet'], ['Isi diam-diam, tampilkan', 'Versi, jam, kode gagal']], 0) +
        p('Kotak kanan atas menarik. Aplikasi mengira sepeda dikembalikan di stasiun utara, sedangkan orangnya mungkin berdiri di stasiun lain. Isi lebih dulu, lalu biarkan ia membetulkan. Mengoreksi jauh lebih ringan daripada mengetik.',
          'Kotak kiri bawah sering disalahgunakan. Penyebab kerusakan tidak diketahui siapa pun saat laporan dibuat. Menaruhnya sebagai isian hanya menghasilkan karangan.') },
      { id: 'domain-lain', title: 'Prinsip yang sama di telepon darurat', body:
        p('Pikirkan operator yang menerima panggilan kebakaran. Ia bertanya apa yang terjadi, di mana, dan apakah ada orang di dalam. Ia tidak meminta penelepon mengeja nomor telepon yang sudah tampil di layarnya, apalagi menaksir jumlah mobil pemadam yang dibutuhkan. Penilaian semacam itu pekerjaan petugas.',
          'Dalam laporan bug, padanannya adalah isian “tingkat keparahan”. Pelapor tahu dampaknya: dua puluh sepeda tidak bisa dikembalikan. Menerjemahkan dampak menjadi prioritas adalah tugas tim, sebab hanya tim yang melihat laporan lain. Tanyakan dampaknya, tentukan sendiri prioritasnya.') +
        vs('Memindahkan tugas ke alamat yang benar', 'Isian lama', 'Isian baru',
          ['Versi aplikasi', 'Diambil otomatis'],
          ['Tingkat keparahan', '“Apa yang jadi terhambat?”'],
          ['Modul yang bermasalah', '“Sedang mau mengerjakan apa?”'],
          ['Penyebab', 'Dihapus. Itu hasil penyelidikan.']) },
      { id: 'batas', title: 'Di mana garisnya kabur', body:
        p('Pengisian otomatis bisa keliru dengan percaya diri. Jam ponsel dapat meleset, dan perangkat bersama sering masih memakai akun orang yang bertugas sebelumnya. Karena itu, catat waktu dari server juga, dan tampilkan nama akun supaya pelapor bisa berkata “itu bukan saya”.',
          'Ada keterangan yang aplikasi tahu tetapi sebaiknya tidak diam-diam diambil, seperti lokasi atau isi layar yang memuat data orang lain. Mengetahui tidak otomatis berarti berhak mengirim. Minta izin, dan jelaskan gunanya.',
          'Kadang kamu juga sengaja meminta orang mengetik ulang sesuatu yang sudah diketahui sistem, misalnya nama proyek sebelum menghapusnya. Di sana, rasa repot itu disengaja sebagai rem. Laporan bug tidak membutuhkan rem seperti itu.') },
      { id: 'pakai', title: 'Pertanyaan untuk setiap isian', body:
        p('Prinsip ini berguna di luar laporan bug. Coba baca formulir pendaftaran atau pengajuan cuti di aplikasimu, dan untuk tiap isian tanyakan dua hal: apakah sistem sudah tahu jawabannya, dan apakah orang ini memang yang paling tahu?',
          'Isian yang gagal di pertanyaan pertama bisa diisi otomatis. Isian yang gagal di pertanyaan kedua perlu dikirim ke orang lain. Yang tersisa biasanya jauh lebih pendek, dan justru di situlah jawaban yang layak dibaca pelan-pelan.',
          'Garis ini juga akan bergeser. Hari ini aplikasi sewa sepeda belum tahu bahwa rantai lepas. Kalau suatu saat ada pemeriksaan berkala yang dicatat petugas bengkel, sebagian jawabannya sudah tersedia sebelum pelapor membuka formulir. Tinjau ulang pembagiannya setiap kali sistemmu belajar mengetahui hal baru.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w15-28-semua-isian-wajib',
    title: 'Mitos: Tanda Bintang di Semua Isian Membuat Data Lengkap',
    excerpt: 'Mewajibkan semua isian menghasilkan kotak yang terisi, belum tentu keterangan yang benar. Lihat apa yang diketik orang saat terpaksa, dan gantinya.',
    tags: ['Desain formulir', 'Laporan bug'],
    lead: 'Buka tabel laporan di gudang mana pun yang formulirnya serba wajib, lalu urutkan kolom “Keterangan”. Kemungkinan besar baris teratasnya berisi titik, tanda hubung, dan kata “tes”.',
    sections: [
      { id: 'masuk-akal', title: 'Kenapa bintang merah terasa aman', body:
        p('Kamu pernah menerima laporan bolong dan harus mengejar orangnya. Rasanya wajar kalau kemudian semua isian diberi bintang merah. Secara teknis, hasilnya pun langsung tampak: kolom kosong di basis data menghilang.',
          'Yang membuat keyakinan ini bertahan adalah laporannya memang terlihat lengkap. Persentase isian penuh naik sampai seratus. Angka itu mengukur apakah kotaknya berisi, dan diam soal apakah isinya benar.',
          'Ada pula rasa adil yang ikut bermain. Kamu akan bekerja keras memperbaiki masalahnya, jadi sudah sepantasnya pelapor meluangkan dua menit untuk mengisi semuanya. Perasaan itu bisa dimengerti. Sayangnya, formulir tidak bisa menagih kesungguhan. Ia hanya bisa menagih karakter di dalam kotak.') },
      { id: 'lolos', title: 'Orang selalu menemukan jalan lewat', body:
        p('Coba berdiri di posisi petugas gudang yang pemindai barangnya macet. Truk menunggu di pintu muat. Formulir menolak dikirim sebelum isian “langkah untuk mengulang” diisi. Ia punya beberapa pilihan, dan jujur adalah yang paling mahal.') +
        table(['Yang ia lakukan', 'Yang kamu terima'],
          ['Mengetik titik atau tanda hubung', 'Kotak penuh, tanpa arti'],
          ['Memilih opsi pertama di daftar', 'Kategori yang menyesatkan'],
          ['Menyalin isi laporan kemarin', 'Dua kejadian tampak seperti satu'],
          ['Menutup formulirnya', 'Tidak ada apa-apa']) +
        p('Baris kedua dan ketiga lebih merusak daripada kotak kosong. Kotak kosong jujur berkata “tidak tahu”. Pilihan asal akan ikut dihitung dalam rekap bulanan, lalu dipakai untuk memutuskan bagian mana yang harus diperbaiki.') +
        receipt('Harga satu bintang merah', 'Tagihannya datang kepada orang yang membaca laporan, jauh setelah formulir dibuat.', 'lebih mahal daripada bertanya',
          ['Laporan yang batal dikirim', 'tidak pernah kamu ketahui'],
          ['Isian asal lewat', 'waktu untuk memilahnya'],
          ['Rekap yang tampak rapi', 'keputusan yang keliru'],
          ['Petugas yang jengkel', 'enggan melapor lagi']) },
      { id: 'ganti', title: 'Yang lebih layak dipercaya', body:
        p('Gantilah dengan keyakinan ini: ' + b('satu jawaban jujur bisa dikembangkan, sembilan jawaban paksaan harus dibongkar dulu') + '. Laporan berisi “pemindai mati waktu truk datang” sudah cukup untuk memulai. Kamu tahu alatnya, saatnya, dan siapa yang bisa dihubungi.',
          'Dalam praktik, itu berarti beberapa keputusan kecil:') +
        ul('Tombol Kirim aktif setelah satu isian mana pun terisi.',
          'Pertanyaan yang sulit menyediakan pilihan “belum tahu”, supaya orang tidak perlu berbohong.',
          'Daftar pilihan tidak punya jawaban yang sudah terpilih sejak awal.',
          'Isian tambahan ditawarkan setelah laporan terkirim: “Sudah masuk. Kalau sempat, ceritakan apa yang berbeda dari biasanya.”') +
        p('Butir terakhir cukup ampuh. Orang yang sudah aman karena laporannya diterima lebih rela menambahkan rincian daripada orang yang masih ditahan di pintu.') },
      { id: 'benar', title: 'Saat wajib memang wajib', body:
        p('Ada formulir yang tidak bisa bekerja tanpa isian tertentu. Alamat untuk pengiriman barang, jumlah untuk transfer, persetujuan yang diminta aturan. Di sana, menerima isian kosong hanya memindahkan masalah ke orang berikutnya.',
          'Perbedaannya terletak pada akibat dari jawaban yang hilang. Pakai urutan pertanyaan ini sebelum memasang bintang:') +
        fig('Layakkah isian ini diwajibkan?', 'Berhenti di kotak pertama yang jawabannya “tidak”.',
          row(node('Tanpa ini, prosesnya mustahil jalan?', 'Kalau tidak: opsional'), arr('ya'), node('Orang ini pasti tahu jawabannya?', 'Kalau tidak: sediakan “belum tahu”'), arr('ya'), node('Aplikasi belum tahu?', 'Kalau sudah: isi otomatis'), arr('ya'), node('Wajibkan', 'dan jelaskan alasannya', true))) +
        p('Untuk laporan masalah, hampir semua isian gugur di kotak pertama. Prosesnya tetap bisa jalan karena kamu masih bisa bertanya balik. Syaratnya, kamu tahu siapa pelapornya. Kalau laporan boleh dikirim tanpa nama, satu cara untuk dihubungi menjadi lebih berharga, meski tetap sebaiknya ditawarkan sebagai pilihan.') },
      { id: 'uji', title: 'Periksa formulirmu dari datanya', body:
        p('Kamu tidak perlu berdebat soal selera. Ambil beberapa puluh laporan terakhir dan baca kolom yang wajib. Hitung berapa yang berisi tanda baca saja, kata yang terlalu pendek, atau pilihan pertama dari daftar.',
          'Kalau sebuah kolom wajib banyak berisi titik, kolom itu sudah menjadi opsional sejak lama. Orang-orang memutuskannya tanpa memberitahumu. Mengubahnya di formulir hanya mengakui kenyataan, dan sebagai gantinya kamu mendapat ruang kosong yang jujur.',
          'Beri waktu beberapa minggu, lalu baca lagi. Cari dua hal: apakah laporan yang masuk bertambah, dan apakah kalimat-kalimatnya mulai terdengar seperti orang bercerita.',
          'Kalau atasanmu khawatir datanya menjadi bolong, tunjukkan beberapa isian lama yang berisi titik di samping satu laporan pendek yang jujur. Tanyakan mana yang lebih membantu kalau truk berikutnya datang sore ini. Perbandingan nyata seperti itu lebih cepat meyakinkan daripada perdebatan tentang prinsip.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w15-29-tulis-ulang-terjadi-kesalahan',
    title: 'Menulis Ulang “Terjadi Kesalahan” dalam Tiga Bagian',
    excerpt: 'Apa yang terjadi, bagaimana keadaan datanya, dan apa langkah berikutnya. Dikerjakan pada layar transfer uang, termasuk saat penyebabnya belum diketahui.',
    tags: ['UX writing', 'Error handling'],
    lead: 'Di layar transfer uang, dua kata “Terjadi kesalahan” menimbulkan satu pertanyaan yang jauh lebih besar: uang saya masih ada atau sudah terkirim? Kita akan menulis ulang pesan itu sampai pertanyaannya terjawab.',
    sections: [
      { id: 'kumpulkan', title: 'Langkah 1: pecah dulu penyebabnya', body:
        p('Cari teks “Terjadi kesalahan” di kodemu, lalu pilih satu yang paling sering tampil. Sebelum menulis kalimat, daftar dulu semua kejadian yang berujung di sana. Tanyakan kepada rekan yang mengurus server, atau baca jenis penolakan yang ia kirim.') +
        table(['Kejadian', 'Uangnya', 'Bisa dilakukan pengguna'],
          ['Saldo kurang', 'Tetap di rekening', 'Ubah jumlah atau isi saldo'],
          ['Nomor tujuan tidak ditemukan', 'Tetap di rekening', 'Periksa nomornya'],
          ['Bank tujuan sedang pemeliharaan', 'Tetap di rekening', 'Coba lagi nanti'],
          ['Jawaban server tidak kunjung datang', 'Belum diketahui', 'Tunggu, periksa riwayat']) +
        p('Baris keempat berbeda dari yang lain. Untuk tiga yang pertama, server menolak dengan jelas. Untuk yang terakhir, kamu sendiri tidak tahu hasilnya. Satu pesan tidak mungkin jujur untuk keempatnya.',
          'Kalau server belum membedakan alasannya, selesaikan itu lebih dulu. Mintalah kode penolakan yang tetap untuk tiap kejadian, dan biarkan aplikasi yang memilih kalimatnya.') },
      { id: 'tiga', title: 'Langkah 2: tulis tiga bagian', body:
        p('Mulai dari kejadian yang jelas, misalnya nomor tujuan tidak ditemukan. Jawab tiga hal secara berurutan.') +
        anatomy('Pesan untuk nomor yang tidak ditemukan', 'Bagian kedua paling sering dilupakan, padahal itulah yang membuat orang tenang.',
          ['Nomor rekening ini tidak ditemukan di bank tujuan.', 'Apa yang terjadi. Sebut kejadiannya dengan bahasa pengguna.'],
          ['Uangmu belum berpindah.', 'Keadaan datanya. Apa yang berubah dan apa yang tetap.'],
          ['Periksa lagi nomornya, lalu coba kirim ulang.', 'Langkah berikutnya. Sesuatu yang bisa ia lakukan sekarang.']) +
        p('Beri tombol yang sesuai dengan langkahnya. Kalau kalimatnya menyuruh memeriksa nomor, tombolnya bertuliskan “Ubah nomor” dan membawa orang ke isian itu dengan angka lama masih terisi. Tombol “OK” hanya menutup pesan dan membiarkan orang mencari jalannya sendiri.') },
      { id: 'tidak-tahu', title: 'Langkah 3: tulis pesan untuk yang belum pasti', body:
        p('Sekarang bagian yang sulit. Permintaan sudah dikirim, lalu waktu tunggunya habis. Transfernya mungkin berhasil, mungkin tidak. Jangan menulis “Transfer gagal”, karena orang akan mengirim ulang dan bisa kehilangan uang dua kali.') +
        screens('Tiga versi untuk satu ketidakpastian', 'Versi terakhir mengaku belum tahu, dan justru paling menenangkan.',
          { name: 'Kosong arti', state: 'error', text: 'Terjadi kesalahan', button: 'OK' },
          { name: 'Berbahaya', state: 'error', text: 'Transfer gagal', button: 'Coba lagi' },
          { name: 'Jujur', state: 'loading', text: 'Hasilnya belum kami terima. Jangan kirim ulang dulu.', button: 'Lihat riwayat' }) +
        p('Kalimat lengkapnya bisa begini:') +
        quote('Kami belum menerima kepastian dari bank tujuan. Uangmu mungkin sudah terkirim, jadi jangan mengirim ulang dulu. Periksa Riwayat dalam beberapa menit. Kalau statusnya belum berubah, laporkan dengan kode TR-8841.') +
        p('Pastikan janji di kalimat itu didukung sistem. Riwayat harus benar-benar diperbarui, dan kode rujukannya harus bisa dicari di catatan server.') },
      { id: 'uji', title: 'Langkah 4: bacakan kepada orang lain', body:
        p('Tunjukkan pesannya selama beberapa detik kepada seseorang di luar tim, lalu tutup. Ajukan dua pertanyaan: “Uangnya ada di mana?” dan “Kamu akan menekan apa?” Kalau ia ragu di pertanyaan pertama, perjelas bagian kedua. Kalau ia ragu di pertanyaan kedua, tombolnya belum cocok dengan kalimatnya.',
          'Sekalian periksa nadanya. Kata seperti “tidak valid”, “ilegal”, atau “Anda salah memasukkan” terdengar menuduh. Permintaan maaf boleh ada, asal tidak menggantikan keterangan. “Ups, ada yang salah!” yang ceria juga kurang pantas ketika urusannya uang.') },
      { id: 'templat', title: 'Templat dan daftar periksa', body:
        pre('Terjadi : [kejadian, bahasa sehari-hari]\nDatamu  : [yang berubah / tidak berubah / belum pasti]\nLangkah : [satu tindakan] -> tombol: [kata kerja]\nRujukan : [kode, kalau penyebab belum diketahui]') +
        checks('Pesan ini siap dipasang kalau…',
          'Ia hanya mewakili satu jenis kejadian.',
          'Pembaca tahu apakah uang, pesanan, atau datanya berubah.',
          'Langkah berikutnya bisa dilakukan dari layar itu juga.',
          'Isian yang sudah diketik tidak hilang.',
          'Keadaan yang belum pasti ditulis sebagai belum pasti.',
          'Tidak ada istilah server atau nama tabel di dalamnya.') },
      { id: 'cakupan', title: 'Kerjakan satu per satu', body:
        p('Jangan mencoba menulis ulang semua pesan sekaligus. Mulailah dari yang menyangkut uang dan data yang hilang, sebab di sanalah orang paling cemas. Pesan untuk gagal memuat gambar profil bisa menunggu, atau cukup diwakili ikon kecil.',
          'Untuk kejadian yang belum kamu kenali, sediakan satu pesan cadangan yang jujur: penyebabnya belum diketahui, apa yang pasti aman, dan tombol untuk melapor. Lalu perhatikan seberapa sering pesan cadangan itu muncul. Setiap kali sering, ada satu kejadian lagi yang layak mendapat kalimatnya sendiri.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w15-30-pesan-error-terbaik-terburuk',
    title: 'Pesan Error Mana yang Paling Menolongmu, dan Mana yang Menyiksa?',
    excerpt: 'Pakai pengalamanmu sebagai pengguna untuk menilai pesan yang kamu tulis sendiri. Empat pertanyaan terpandu, cara membaca jawabannya, dan satu langkah.',
    tags: ['Refleksi', 'UX writing'],
    lead: 'Sebagai pengguna, kamu sudah membaca ribuan pesan error. Hampir semuanya terlupakan. Yang masih menempel di ingatan, baik karena menolong maupun karena menjengkelkan, layak kamu pelajari.',
    sections: [
      { id: 'dua', title: 'Tulis dua kalimat dari ingatan', body:
        p('Ambil kertas dan bagi dua. Di kiri, tulis pesan gagal yang pernah benar-benar membantumu. Di kanan, tulis yang membuatmu ingin menutup laptop. Tidak perlu persis. Yang kamu ingat pun sudah menjadi data, karena bagian itulah yang bertahan.',
          'Kalau kolom kiri sulit diisi, jangan heran. Pesan yang baik cepat selesai urusannya, sehingga jarang membekas. Coba ingat kejadian ketika kamu salah langkah lalu langsung bisa meneruskan. Mungkin saat memesan tiket kereta, layar memberi tahu bahwa kursi pilihanmu baru saja diambil orang dan menawarkan kursi di sebelahnya.') },
      { id: 'sesudah', title: 'Apa yang kamu lakukan sesudah membacanya?', body:
        p('Tambahkan satu baris di bawah tiap pesan: tindakanmu berikutnya. Inilah ukuran yang lebih jujur daripada enak atau tidaknya kalimat itu dibaca.') +
        table(['Setelah membaca, kamu…', 'Kemungkinan artinya'],
          ['Langsung memperbaiki dan lanjut', 'Kejadian dan langkahnya jelas'],
          ['Menekan tombol yang sama berkali-kali', 'Pesannya tidak menyebut apa yang harus diubah'],
          ['Menyalin pesannya ke mesin pencari', 'Bahasanya ditujukan kepada orang lain'],
          ['Memeriksa apakah uang atau datamu aman', 'Keadaan datanya tidak disebut'],
          ['Menyalahkan diri sendiri', 'Nadanya menuduh, atau terlalu kabur'],
          ['Pindah ke aplikasi lain', 'Tidak ada jalan keluar yang terlihat']) +
        p('Beri tanda pada baris yang paling sering kamu alami. Itu kekesalan yang kamu kenal dari dalam, jadi kamu akan peka terhadapnya saat menulis.',
          'Perhatikan pula seberapa cepat kamu bertindak. Pesan yang buruk biasanya menyisakan jeda: kamu membaca ulang, menggulir ke atas, atau bertanya kepada orang di sebelah. Pesan yang baik nyaris tidak memberi jeda, sehingga kamu lupa pernah membacanya.') },
      { id: 'cermin', title: 'Sekarang baca tulisanmu sendiri', body:
        p('Bagian ini agak tidak nyaman. Buka aplikasi yang kamu kerjakan dan kumpulkan lima pesan gagal yang pernah kamu tulis atau setujui. Bacalah seolah kamu sedang berdiri di peron dan keretanya berangkat sebentar lagi.') +
        ul(b('Apakah pesannya mirip dengan kolom kananmu?') + ' Kalau ya, kamu tidak sendirian. Kita menulis pesan error saat sudah lelah, sebagai baris terakhir sebelum fiturnya jadi. Penyebabnya lebih sering soal waktu daripada kemampuan.',
          b('Apakah ada pesan yang hanya kamu pahami?') + ' Tanda-tandanya berupa nama tabel, singkatan tim, atau kode tanpa penjelasan. Pesan itu ditulis untuk dirimu saat mencari bug, lalu lupa diterjemahkan.',
          b('Apakah kelimanya baik-baik saja?') + ' Bagus. Pastikan kamu tidak hanya memilih yang mudah dimunculkan. Matikan koneksi, pakai data yang kedaluwarsa, lalu lihat lagi.',
          b('Apakah kamu tidak tahu di mana mencarinya?') + ' Itu temuan juga. Pesan yang tersebar di banyak tempat tidak pernah dibaca sebagai satu suara.') },
      { id: 'rasa', title: 'Rasa apa yang ingin kamu tinggalkan?', body:
        p('Di balik pesan yang menolong biasanya ada sikap tertentu. Bandingkan dua jawaban untuk kejadian yang sama, lalu tanyakan mana yang terdengar seperti orang yang kamu sukai di loket stasiun.') +
        vs('Kejadian sama, sikap berbeda', 'Terasa seperti pintu', 'Terasa seperti petugas',
          ['“Sesi tidak valid”', '“Kamu sudah lama tidak aktif. Masuk lagi, pilihan kursimu masih disimpan.”'],
          ['“Input salah”', '“Tanggal pulang lebih awal daripada tanggal berangkat.”'],
          ['“Gagal memuat”', '“Jadwal belum bisa dimuat. Yang tampil ini data pukul 07.40.”']) +
        p('Kolom kanan lebih panjang dan butuh kerja lebih. Pilihan kursi harus benar-benar disimpan, dan jam datanya harus dicatat. Kalimat yang ramah sering menuntut perilaku yang ramah di belakangnya. Kalau perilakunya belum ada, tulislah yang sebenarnya dan jangan berjanji.') },
      { id: 'langkah', title: 'Satu langkah untuk dimulai', body:
        p('Pilih satu pesan dari lima tadi. Ambil yang paling mirip dengan pesan yang pernah menyiksamu. Tulis versi barunya, lalu letakkan di samping versi lama dan mintalah satu rekan menebak kejadian yang memunculkannya. Tebakan yang tepat berarti kalimatmu bekerja tanpa bantuan penjelasan.') +
        cycle('Kebiasaan kecil yang bisa diulang', 'Setiap putaran memperbaiki satu pesan. Tidak perlu proyek besar.', 'Satu pesan',
          ['Alami', 'Munculkan gagalnya dengan sengaja'], ['Rasakan', 'Baca sebagai orang yang terburu-buru'], ['Tulis ulang', 'Satu kejadian, satu kalimat'], ['Uji tebak', 'Biarkan rekan menebak kejadiannya']) +
        p('Simpan juga kertas dua kolom tadi. Setiap kali kamu bertemu pesan yang menolong di aplikasi orang lain, tangkap layarnya dan tambahkan ke kolom kiri. Dalam beberapa bulan kamu punya koleksi contoh yang kamu mengerti alasannya, dan itu lebih mudah dipakai daripada panduan gaya yang tebal.') },
    ],
  },
];
