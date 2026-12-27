import { p, ul, ol, b, c, pre, table, fig, node, arr, row, story, vs, checks, quote, anatomy, screens, cycle, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w23-07-baca-semua-kodenya-saja',
    title: 'Membaca Semua Kode Terasa Rajin, Bugnya Tetap Diam',
    excerpt: 'Membaca dari berkas pertama sampai terakhir tampak seperti kerja keras. Untuk bug tanpa pesan error, cara itu sering menghabiskan pagi tanpa jawaban.',
    tags: ['Debugging', 'Membaca kode'],
    lead: 'Sebelas berkas sudah lewat. Kamu menemukan banyak hal yang aneh, dan tidak satu pun menjelaskan bug yang sedang dicari.',
    sections: [
      { id: 'saran', title: 'Saran yang sulit ditolak', body:
        p('Pengelola gedung parkir melapor: beberapa mobil yang masuk malam dan keluar pagi ditagih lebih murah dari seharusnya. Tidak ada error. Tarifnya hanya keliru, dan hanya kadang-kadang.',
          '“Baca saja semua kodenya, dari tiket masuk sampai pembayaran. Nanti juga kelihatan yang aneh.” Saran itu masuk akal. Semua jawaban toh ada di dalam kode. Kamu membuat teh, membuka berkas pertama, dan mulai dari atas.',
          'Satu jam kemudian catatanmu berisi nama variabel yang membingungkan, komentar yang sudah tidak cocok, dan satu fungsi yang tidak dipanggil siapa pun. Semuanya memang aneh. Pertanyaan tentang mobil yang menginap belum bergerak sama sekali.') },
      { id: 'aneh', title: 'Aneh belum berarti bersalah', body:
        p('Masalah pertama ada pada kata “aneh”. Kode yang sudah hidup beberapa tahun penuh dengan keanehan: jalan pintas, sisa fitur lama, nama yang diberikan saat terburu-buru. Hampir semuanya bekerja.',
          'Kalau yang kamu cari hanya “yang aneh”, setiap berkas akan memberimu sesuatu. Kamu berhenti, menandai, mungkin tergoda merapikan. Sementara itu baris yang salah menghitung tarif bisa tampil sopan sekali, dengan nama yang jelas dan bentuk yang biasa.') +
        vs('Yang menarik mata dan yang salah hitung', 'Menarik mata', 'Mungkin pelakunya',
          ['Nama variabel “tmp2”', 'Fungsi rapi bernama hitungDurasi'],
          ['Komentar yang sudah usang', 'Pembulatan jam yang tampak wajar'],
          ['Fungsi yang tidak dipakai', 'Batas ganti hari yang terlupa']) +
        p('Merapikan sambil mencari juga menambah kabut. Kalau kamu mengubah nama, memindahkan fungsi, dan membuang kode mati pada saat yang sama, perbedaan versi yang kelak perlu diperiksa menjadi besar. Seandainya tarifnya mendadak benar, kamu tidak tahu perubahan mana yang memperbaikinya. Catat keanehan itu di daftar terpisah dan kembali lagi setelah bugnya selesai.') },
      { id: 'niat', title: 'Kode menceritakan rencana', body:
        p('Masalah kedua lebih dalam. Kode memberi tahu apa yang ' + b('akan') + ' dilakukan program untuk masukan apa pun. Bug di gedung parkir itu terjadi pada satu mobil, masuk pukul 21.40, keluar 06.15, dengan jenis langganan tertentu.',
          'Untuk menemukan salahnya hanya dengan membaca, kamu harus membawa nilai-nilai itu di kepala melewati setiap cabang, setiap pembulatan, dan setiap pengaturan yang dibaca dari tempat lain. Komputer mengerjakannya dalam sekejap tanpa bosan. Kepalamu tidak dirancang untuk itu, apalagi setelah berkas kesebelas.',
          'Ada pula hal yang memang tidak tertulis di sana: isi tabel tarif yang diubah petugas bulan lalu, versi yang sebenarnya terpasang, atau jam server yang memakai zona waktu lain. Kamu bisa membaca seluruh kode dengan sempurna dan tetap tidak melihat satu pun dari ketiganya.') +
        p('Orang yang memberi saran tadi mungkin memang bisa menemukan bug dengan membaca. Biasanya ia hafal sistemnya, sehingga ia langsung membuka dua berkas yang tepat. Yang terlihat olehmu sebagai “membaca semua kode” sebenarnya adalah melompat ke tempat yang sudah ia curigai. Kamu yang belum punya peta itu perlu mendapatkannya dengan cara lain.') },
      { id: 'dahulu', title: 'Lihat satu nilai, lalu baca', body:
        p('Urutannya bisa dibalik. Ambil satu tiket yang salah, lalu lihat nilai nyatanya di beberapa titik sebelum membuka kode panjang-panjang.') +
        table(['Titik', 'Seharusnya', 'Kenyataan (contoh)'],
          ['Jam masuk tersimpan', '21.40', '21.40'],
          ['Jam keluar tersimpan', '06.15 besoknya', '06.15 besoknya'],
          ['Lama parkir', '8 jam 35 menit', '8 jam 35 menit'],
          ['Tarif yang dipilih', 'Tarif menginap', 'Tarif siang']) +
        p('Tiga baris pertama benar, dan baris keempat meleset. Sekarang bacaanmu tinggal satu bagian: bagaimana program memilih jenis tarif. Mungkin hanya dua fungsi. Kamu membacanya dengan pertanyaan yang tajam, yaitu mengapa durasi delapan jam yang melewati tengah malam jatuh ke tarif siang.',
          'Bacaan seperti ini terasa berbeda. Matamu tidak lagi menunggu sesuatu melompat. Kamu tahu masukannya, kamu tahu keluarannya yang salah, dan kamu tinggal mencari tempat keduanya berpisah.') +
        p('Kalau tidak ada akses ke data aslinya, buat ulang satu tiket dengan jam yang sama di lingkungan uji. Hasilnya langsung memberi tahu dua hal: apakah gejalanya bisa dimunculkan, dan nilai mana yang pertama kali menyimpang.') },
      { id: 'kapan', title: 'Kapan membaca luas itu tepat', body:
        p('Membaca kode tetap keterampilan inti, dan ada saatnya membaca banyak memang tujuannya:') +
        ul('Kamu baru bergabung dan ingin mengenal bentuk sistemnya, tanpa bug yang menunggu.',
          'Kamu akan mengubah satu bagian dan perlu tahu siapa saja yang memakainya.',
          'Bugnya tidak bisa dijalankan ulang sama sekali, sehingga kode adalah satu-satunya saksi.',
          'Kodenya memang pendek. Seratus baris boleh dibaca habis.') +
        p('Di luar itu, tetapkan aturan kecil: jangan membuka berkas kedua sebelum kamu bisa menyebut apa yang dicari. Rajin itu baik, dan ia jauh lebih berguna setelah diberi alamat.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w23-08-berkas-kedua-belas',
    title: 'Di Berkas Kedua Belas Kamu Mengangguk Tanpa Membaca',
    excerpt: 'Mata terus turun, kepala sudah berhenti ikut. Kenali saat membaca kode berubah menjadi menggulir layar, dan cara kembali ke jalur dalam sepuluh menit.',
    tags: ['Debugging', 'Fokus'],
    lead: 'Kamu baru saja menyelesaikan satu fungsi panjang. Sekarang coba jelaskan isinya tanpa melihat layar.',
    sections: [
      { id: 'momen', title: 'Momennya', body:
        p('Orang tua murid melapor bahwa anaknya tercatat bolos, padahal anak itu hadir. Kamu membuka kode aplikasi absensi sekolah dan membaca dari awal: halaman guru, pengiriman data, penyimpanan, rekap bulanan.',
          'Berkas pertama kamu baca dengan teliti, bahkan sempat membetulkan spasi. Berkas keempat masih lumayan. Di berkas kedua belas ada fungsi bernama ' + c('hitungKehadiran') + '. Kamu menggulirnya sampai bawah, mengangguk, dan pindah ke berkas berikutnya.',
          'Lalu sesuatu terasa ganjil. Kamu mencoba mengingat apa yang dilakukan fungsi itu saat murid datang terlambat, dan tidak ada jawabannya di kepala. Yang tersisa hanya kesan bahwa isinya “beres”.') +
        p('Ini terasa sepele sampai kamu menyadari akibatnya. Fungsi itu mungkin tempat bugnya berada, dan sekarang di kepalamu ia sudah masuk golongan “sudah dilihat”. Kalau sore nanti kamu kembali ke daftar, berkas itulah yang akan kamu lewati lebih dulu.', 'Kamu tidak perlu membacanya ulang saat ini juga. Cukup hapus tanda “sudah dilihat” itu dari catatanmu.') },
      { id: 'terjadi', title: 'Apa yang terjadi di balik anggukan itu', body:
        p('Nama fungsinya sudah memberi tahu apa yang diharapkan. Karena lelah, kepalamu memakai nama itu sebagai pengganti isinya. Kamu melihat bentuk yang cocok dengan harapan, lalu berhenti memeriksa.',
          'Kemalasan tidak ada urusannya di sini. Membaca kode sambil membawa keadaan program di ingatan adalah kerja berat. Setelah satu jam tanpa jeda, wajar bila perhatian mencari jalan yang lebih murah. Sayangnya, jalan murah itu tidak memberi tanda apa pun. Layar tetap bergerak, dan kamu tetap merasa bekerja.') +
        dots('Seberapa banyak yang masih masuk', 'Gambaran saja, tanpa pengukuran. Turunnya pelan sehingga sulit dirasakan dari dalam.',
          ['Berkas 1–2', 5, 'Kamu bisa menjelaskan setiap cabangnya.'],
          ['Berkas 5–6', 3, 'Kamu ingat garis besarnya.'],
          ['Berkas 9–10', 2, 'Kamu ingat namanya.'],
          ['Berkas 12', 1, 'Kamu ingat pernah membukanya.']) },
      { id: 'tanda', title: 'Tanda yang bisa kamu tangkap lebih awal', body:
        ul('Kamu membaca nama fungsi dan melompati isinya karena “pasti begitu”.',
          'Kamu mulai memperbaiki hal kecil yang tidak ada hubungannya dengan laporan.',
          'Kamu membuka berkas yang tadi sudah dibuka, dan baru sadar di tengah jalan.',
          'Kamu lupa nama murid atau tanggal yang sedang bermasalah.',
          'Kalau ditanya “sedang cari apa”, jawabanmu “yang aneh”.') +
        p('Tanda keempat paling jujur. Begitu kasus nyatanya hilang dari kepala, kamu sedang membaca untuk dirimu sendiri dan laporan orang tua murid itu sudah tertinggal di belakang.') },
      { id: 'sepuluh', title: 'Sepuluh menit untuk kembali', body:
        story('Dari menggulir ke bertanya', 'Pembagian waktunya contoh. Bagian pertama memang harus menjauh dari layar.',
          { at: 'Menit 0–2', title: 'Berdiri', text: 'Ambil air. Jangan membawa laptop.' },
          { at: 'Menit 2–4', title: 'Tulis ulang kasusnya', text: 'Satu murid, satu tanggal, satu nilai yang salah: “alpa”, seharusnya “hadir”.' },
          { at: 'Menit 4–6', title: 'Ubah menjadi satu pertanyaan', text: 'Apa yang tersimpan untuk murid itu pada tanggal itu?', tag: 'satu saja' },
          { at: 'Menit 6–10', title: 'Lihat nilainya', text: 'Buka datanya langsung, tanpa membaca kode apa pun dulu.', mood: 'up' }) +
        p('Kalau tersimpan “hadir”, dua belas berkas tadi hampir seluruhnya boleh ditutup, karena kesalahannya terjadi setelah penyimpanan. Kalau tersimpan “alpa”, atau malah tidak ada catatan sama sekali, kamu tahu harus mundur ke arah halaman guru.',
          'Bagaimana dengan satu jam yang sudah lewat? Tidak sepenuhnya hilang. Kamu sekarang tahu nama berkas dan susunannya, sehingga nanti bisa melompat ke tempat yang tepat. Yang tidak perlu dilakukan adalah menambah satu jam lagi hanya supaya jam pertama terasa berguna.') },
      { id: 'uji', title: 'Uji kecil saat membaca lagi', body:
        p('Setelah tempatnya sempit, kamu akan membaca kode lagi, kali ini satu atau dua fungsi. Supaya anggukan kosong tidak terulang, pakai uji sederhana. Setelah satu fungsi, alihkan pandangan dan selesaikan kalimat ini:') +
        quote('“Kalau masukannya murid yang datang pukul 07.20, fungsi ini mengembalikan ...”') +
        p('Kalau kamu bisa mengisinya, kamu benar-benar membaca. Kalau tidak, jangan diulang dari atas. Jalankan fungsinya dengan nilai itu dan lihat keluarannya. Kadang satu menit menjalankan memberi lebih banyak daripada sepuluh menit membaca ulang.') },
      { id: 'pulang', title: 'Kalau jam kerja sudah habis', body:
        p('Mungkin kamu menyadarinya tepat sebelum pulang. Tidak apa-apa. Tulis kasus nyata, pertanyaan tunggal, dan titik yang akan dilihat besok pagi. Tiga baris itu lebih berharga daripada berkas ketiga belas yang dibaca dengan mata setengah tertutup.',
          'Lalu kabari pelapor dengan jujur: penyebabnya belum ditemukan, besok kamu memeriksa catatan anaknya pada tanggal tersebut. Kabar kecil dengan isi jelas akan diterima lebih baik daripada diam sehari penuh.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w23-09-kode-bercerita-tentang-niat',
    title: 'Kode Bercerita tentang Niat, Data Bercerita tentang Kejadian',
    excerpt: 'Kode menjelaskan rencana untuk semua keadaan. Bug terjadi di satu keadaan. Pahami bedanya supaya kamu tahu kapan membaca dan kapan melihat nilai nyata.',
    tags: ['Debugging', 'Konsep dasar'],
    lead: 'Jadwal kereta bilang pukul 08.05. Papan di peron bilang terlambat dua puluh menit. Kalau kamu ingin naik, mana yang kamu percaya?',
    sections: [
      { id: 'dua', title: 'Dua jenis keterangan', body:
        p('Saat mencari bug, kamu berhadapan dengan dua sumber. Kode adalah jadwalnya: apa yang semestinya terjadi untuk setiap kemungkinan. Nilai yang tersimpan, permintaan yang terkirim, dan keluaran yang tampil adalah papan di peron: apa yang benar-benar terjadi kali ini.',
          'Keduanya diperlukan. Tanpa jadwal kamu tidak tahu apa yang disebut terlambat. Tanpa papan kamu akan berdiri di peron yang benar sambil menunggu kereta yang sudah dipindah.',
          'Prinsipnya: ' + b('lihat kejadian dulu untuk menemukan tempatnya, baca niat kemudian untuk memahami sebabnya.')) },
      { id: 'hilang', title: 'Yang tidak pernah tertulis di kode', body:
        p('Ambil aturan gratis ongkir di toko online. Kodenya berbunyi kira-kira begini:') +
        pre('if (totalBelanja >= pengaturan.batasGratis) {\n  ongkir = 0;\n}') +
        p('Baris itu benar. Sekarang seorang pembeli dengan belanja 160.000 tetap membayar ongkir, padahal batas yang diumumkan 150.000. Membaca ulang tiga baris tadi tidak akan menolong, karena jawabannya bergantung pada hal-hal di luar layar:') +
        table(['Pertanyaan', 'Tempat jawabannya'],
          ['Berapa isi batasGratis saat itu?', 'Tabel pengaturan, mungkin sudah diubah'],
          ['Apakah total dihitung sebelum atau sesudah voucher?', 'Nilai totalBelanja untuk pesanan itu'],
          ['Apakah totalnya angka atau teks?', 'Nilai yang benar-benar tiba'],
          ['Versi mana yang sedang berjalan?', 'Server yang melayani pembeli']) +
        p('Setiap jawaban membutuhkan pengamatan. Kode hanya memberi tahu di mana kamu perlu mengamati.') +
        p('Perhatikan bahwa tidak satu pun jawaban itu membuat kodenya “salah”. Tiga baris tadi bisa tetap utuh sampai bug selesai diperbaiki. Orang yang hanya memegang kode akan terus kembali ke sana, karena itulah satu-satunya bahan yang ia punya, lalu mulai meragukan hal-hal yang sebenarnya baik.') },
      { id: 'kenapa', title: 'Kenapa niat mudah menipu', body:
        p('Kode ditulis oleh orang yang memahami tujuannya, dan sering kali orang itu kamu. Saat membaca, kamu ikut membaca tujuan itu. Nama ' + c('totalBelanja') + ' memanggil seluruh pengertianmu tentang total belanja, lengkap dengan anggapan bahwa voucher sudah dipotong.',
          'Data tidak punya niat baik. Angka 148.000 di catatan pesanan tidak peduli apa yang kamu maksudkan. Ketika angka itu bertemu anggapanmu, salah satunya harus mengalah, dan di situlah kamu belajar sesuatu.') +
        fig('Tempat anggapan bertemu kenyataan', 'Satu nilai nyata cukup untuk menguji sekumpulan anggapan.',
          row(node('Niat', 'Belanja 160.000 pasti gratis'), arr(), node('Kejadian', 'Total yang dipakai 148.000', true), arr(), node('Arah baru', 'Voucher dipotong lebih dulu'))) +
        p('Karena itu, pertanyaan “bagaimana seharusnya” dan “bagaimana kenyataannya” sebaiknya ditulis di dua kolom terpisah. Selama keduanya tercampur dalam satu kalimat, kamu akan mudah berkata “totalnya 160.000” padahal yang kamu maksud adalah “totalnya seharusnya 160.000”. Satu kata yang hilang itu bisa memakan waktu satu sore.') },
      { id: 'pendek', title: 'Akibatnya: bacaan menjadi pendek', body:
        p('Dengan satu nilai itu, kamu tahu batas dan perbandingannya bekerja seperti yang tertulis. Yang perlu dibaca hanya tempat total dihitung, dan pertanyaan berikutnya mungkin ada pada aturan bisnis: apakah batas gratis memang dimaksudkan sebelum voucher?',
          'Lihat pergeserannya. Dari “ada yang salah dengan ongkir” menjadi “dua orang punya pengertian berbeda tentang total belanja”. Pergeseran itu datang dari melihat satu angka pada satu pesanan.') +
        p('Bacaan yang tersisa juga lebih mudah dibagi dengan orang lain. Kamu bisa mendatangi rekan yang mengurus voucher dan bertanya tentang satu angka pada satu pesanan. Ia tidak perlu memahami seluruh modul ongkir untuk membantu.') },
      { id: 'lain', title: 'Resep dan masakan', body:
        p('Dapur mengenal hal yang sama. Resep adalah niat: garam satu sendok teh, api kecil, dua puluh menit. Kalau supnya keasinan, membaca ulang resep hanya memberi tahu bahwa garamnya satu sendok teh.',
          'Juru masak mencicipi kaldunya sebelum garam ditambahkan. Kalau kaldu itu sudah asin, resepnya tidak bersalah, dan perhatian pindah ke kaldu yang dibeli jadi. Satu cicipan di tengah proses mengalahkan sepuluh kali membaca resep dengan teliti.') },
      { id: 'batas', title: 'Saat pembagian ini tidak berlaku lurus', body:
        ul('Kejadiannya sudah lewat dan tidak meninggalkan jejak. Kode menjadi petunjuk terbaik, dan kamu perlu menambah pencatatan untuk kejadian berikutnya.',
          'Bugnya soal kemungkinan yang jarang, misalnya dua permintaan yang bertabrakan. Membaca urutan langkah dengan sabar sering lebih cepat daripada menunggu tabrakannya.',
          'Celah keamanan juga dicari dari kode, karena kamu ingin menemukannya sebelum ada kejadian.',
          'Data yang kamu lihat bisa menipu bila diambil dari lingkungan atau waktu yang berbeda.') +
        p('Untuk bug sehari-hari dengan contoh nyata di tangan, pegang urutannya. Tulis dulu satu angka yang benar-benar terjadi, lengkap dengan kapan dan di mana kamu melihatnya. Setelah itu buka kodenya, dan biarkan angka itu yang memimpin bacaanmu.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w23-10-kalau-teliti-pasti-ketemu',
    title: 'Mitos: Kalau Dibaca Cukup Teliti, Bugnya Pasti Kelihatan',
    excerpt: 'Ada kode yang rapi, lolos tes, dan tetap salah menghitung. Lihat satu contoh kecil yang lolos dari mata teliti, lalu cara membuatnya terlihat jelas.',
    tags: ['Debugging', 'Membaca kode'],
    lead: 'Di bawah ini ada satu kueri pendek. Namanya jelas, bentuknya rapi, dan ia salah setiap pagi sebelum pukul tujuh.',
    sections: [
      { id: 'coba', title: 'Coba cari sendiri dulu', body:
        p('Sebuah kedai kopi buka pukul enam pagi waktu Jakarta. Pemiliknya bilang penjualan harian di laporan selalu sedikit berbeda dari catatan kasir. Kueri laporannya seperti ini:') +
        pre("SELECT SUM(total)\nFROM penjualan\nWHERE dibayar_pada >= '2026-06-06 00:00'\n  AND dibayar_pada <  '2026-06-07 00:00';") +
        p('Batas awalnya benar, batas akhirnya benar, dan tidak ada transaksi yang terhitung dua kali. Kalau kamu mengangguk, kamu tidak sendirian. Sebagai potongan SQL, kueri ini memang baik.',
          'Yang tidak terlihat di layar: kolom ' + c('dibayar_pada') + ' menyimpan waktu dalam UTC, sedangkan tanggal di kueri dimaksudkan sebagai tanggal Jakarta. Jakarta tujuh jam lebih cepat. Kopi yang dibayar tanggal 6 pukul 06.30 tersimpan sebagai tanggal 5 pukul 23.30, sehingga masuk ke laporan kemarin.') },
      { id: 'enak', title: 'Kenapa mitos ini menarik', body:
        p('Ketelitian adalah sifat yang dihargai. Kita semua pernah menemukan salah ketik dengan membaca pelan-pelan, jadi wajar bila cara itu dianggap berlaku untuk segalanya.',
          'Mitos ini juga menyimpan sindiran halus: kalau belum ketemu, berarti kamu kurang teliti. Maka kamu membaca sekali lagi, lebih lambat. Pada kueri tadi, bacaan kesepuluh akan sama bersihnya dengan bacaan pertama, karena keterangan yang hilang memang tidak pernah ada di sana.') +
        p('Ada bukti kecil yang membantah sindiran itu. Beri kueri yang sama kepada rekan yang belum tahu cara waktunya disimpan. Ia akan ikut menyatakan baik, dan ia tidak kurang teliti dibanding kamu. Kalian hanya sama-sama membaca teks yang memang tidak menyebutkan masalahnya.') },
      { id: 'mata', title: 'Mata mencari yang diharapkan', body:
        p('Kode buatan sendiri paling sulit diperiksa. Kamu hafal maksudnya, jadi matamu melengkapi yang kurang. Pembaca lain punya kelemahan lain: ia percaya pada nama yang baik dan pada tes yang hijau.') +
        table(['Yang terlihat baik', 'Yang sebenarnya dijanjikan'],
          ['Nama fungsi yang tepat', 'Niat penulisnya, belum tentu isinya'],
          ['Tes hijau', 'Kasus yang terpikir oleh penulis tes'],
          ['Bentuk yang lazim', 'Mirip kode lain yang benar'],
          ['Sudah lama tidak disentuh', 'Belum ada yang melapor']) +
        p('Tes untuk laporan kopi tadi mungkin memakai transaksi pukul sepuluh pagi. Hijau, dan sama sekali tidak menyentuh masalahnya.') },
      { id: 'harga', title: 'Yang kamu bayar', body:
        p('Biaya paling jelas adalah waktu. Biaya yang lebih licin adalah keyakinan palsu. Setelah membaca tiga kali, kamu mencoret bagian itu dan menulis “sudah dicek”. Coretan tersebut akan melindungi bugnya dari pemeriksaan berikutnya, sebab tidak ada yang mau memeriksa ulang bagian yang sudah dinyatakan bersih.',
          'Kalau catatanmu berkata “bersih”, tambahkan caranya. “Bersih, dibaca” dan “bersih, dijalankan dengan transaksi pukul 06.30” adalah dua pernyataan yang kekuatannya jauh berbeda.') +
        p('Ada juga harga yang dibayar pemilik kedai. Selama kamu membaca ulang kueri yang sama, ia terus mencocokkan laporan dengan catatan kasir setiap malam, dan mulai ragu pada seluruh aplikasi. Selisihnya kecil, tetapi laporan yang tidak bisa dipercaya sepenuhnya akhirnya tidak dipakai sama sekali.') },
      { id: 'ganti', title: 'Membuat yang wajar terlihat salah', body:
        p('Beri kode itu data yang menyakitkan. Ada empat langkah yang bisa dipakai di hampir semua hitungan:') +
        ol('Ambil satu contoh nyata yang hasilnya keliru, atau buat contoh di tepi: jam pertama, tanggal terakhir, nilai nol, barang tanpa harga.',
          'Tulis hasil yang kamu harapkan ' + b('sebelum') + ' menjalankannya.',
          'Jalankan dan bandingkan.',
          'Kalau berbeda, barulah baca bagian itu, sambil membawa kedua angkanya.') +
        screens('Tiga transaksi, satu hari yang sama di Jakarta', 'Contoh untuk laporan tanggal 6. Hanya transaksi paling pagi yang membuka masalahnya.',
          { name: 'Pukul 10.00', state: 'ok', text: 'Masuk laporan tanggal 6' },
          { name: 'Pukul 21.00', state: 'ok', text: 'Masuk laporan tanggal 6' },
          { name: 'Pukul 06.30', state: 'error', text: 'Masuk laporan tanggal 5' }) +
        p('Setelah angkanya terlihat, membaca teliti kembali berguna. Kamu sekarang tahu ada pergeseran tanggal di pagi hari, dan pertanyaan tentang zona waktu muncul hampir dengan sendirinya.') +
        p('Untuk kedai kopi, perbaikannya juga lebih tenang setelah contoh paginya ada. Ubah batas kueri menjadi rentang hari Jakarta yang diterjemahkan ke UTC, yaitu dari pukul 17.00 hari sebelumnya sampai pukul 17.00 hari itu. Jalankan lagi ketiga transaksi tadi. Kalau ketiganya masuk ke tanggal 6, simpan sebagai tes supaya kesalahan yang sama tidak kembali diam-diam.') },
      { id: 'kapan', title: 'Kapan membaca teliti memang cukup', body:
        p('Pemeriksaan kode oleh rekan tetap menangkap banyak hal: syarat yang terbalik, galat yang diabaikan, data yang tidak dijaga. Membaca juga cukup ketika kamu tahu persis bentuk kesalahannya, misalnya mencari semua tempat yang lupa memakai zona waktu setelah kasus pertama ditemukan.',
          'Perbedaannya terletak pada pertanyaan yang kamu bawa. Teliti dengan sasaran adalah alat yang tajam. Teliti tanpa sasaran hanya membuatmu lebih yakin pada kode yang salah.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w23-11-batas-dua-puluh-menit',
    title: 'Dua Puluh Menit Membaca Kode dengan Satu Pertanyaan',
    excerpt: 'Pasang pengingat, tulis satu pertanyaan, lalu berhenti saat waktunya habis. Metode ini dikerjakan utuh pada poin anggota bioskop yang tidak bertambah.',
    tags: ['Debugging', 'Metode kerja'],
    lead: 'Batas waktu terdengar seperti alat orang terburu-buru. Di sini gunanya lain: ia memberi tahu kapan harus berganti cara.',
    sections: [
      { id: 'aturan', title: 'Aturannya di satu tempat', body:
        cycle('Satu putaran dua puluh menit', 'Setiap putaran menghasilkan jawaban atau satu nilai nyata. Keduanya kemajuan.', '20 menit',
          ['Tulis satu pertanyaan.', 'Harus bisa dijawab dengan nama tempat atau nilai.'],
          ['Pasang pengingat.', 'Baca hanya yang mendekatkan ke jawaban.'],
          ['Berhenti saat berbunyi.', 'Terjawab atau tidak.'],
          ['Jalankan dan lihat.', 'Ambil satu nilai nyata, lalu tulis pertanyaan baru.']) +
        p('Mari kita jalankan pada satu kasus. Seorang anggota bioskop membeli dua tiket, pembayarannya sukses, tetapi poinnya tidak bertambah. Anggota lain baik-baik saja. Kamu belum pernah menyentuh kode poin.') +
        p('Kenapa dua puluh menit? Tidak ada angka ajaib di sana. Ia cukup panjang untuk mengikuti satu alur sampai ujung, dan cukup pendek sehingga kamu masih ingat pertanyaannya ketika pengingat berbunyi. Kalau batasnya dua jam, kamu baru sadar tersesat menjelang makan siang.') },
      { id: 'tanya', title: 'Menit 0: tulis pertanyaannya', body:
        p('Pertanyaan pertama yang terlintas biasanya “kenapa poinnya tidak bertambah?” Itu keluhan yang diulang, terlalu lebar untuk memimpin bacaan. Kecilkan sampai jawabannya bisa berupa satu lokasi.') +
        table(['Terlalu lebar', 'Bisa memimpin bacaan'],
          ['Kenapa poin tidak bertambah?', 'Bagian mana yang menambah poin setelah pembayaran?'],
          ['Bagaimana sistem anggota bekerja?', 'Syarat apa yang diperiksa sebelum poin ditulis?'],
          ['Apa yang salah di pembayaran?', 'Siapa yang memanggil tambahPoin?']) +
        p('Pilih yang tengah untuk nanti dan mulai dari yang paling atas di kolom kanan. Satu pertanyaan per putaran. Pertanyaan lain yang muncul di jalan ditulis di pinggir kertas, lalu ditinggal.') },
      { id: 'baca', title: 'Menit 1 sampai 20: baca dengan sikap pelit', body:
        p('Mulai dari ujung yang kamu tahu, misalnya pesan “Pembayaran berhasil”, lalu ikuti pemanggilannya. Gunakan pencarian di editor. Lewati apa pun yang tidak menjawab pertanyaan, termasuk kode yang membuatmu gatal ingin merapikannya.',
          'Dalam contoh ini, menit kesebelas kamu menemukan bahwa pembayaran sukses menitipkan pekerjaan ke antrean, dan sebuah pekerja di belakang layar menambah poin. Pertanyaan pertama terjawab dengan satu nama berkas. Sisa waktu dipakai untuk pertanyaan kedua: syarat apa yang diperiksa pekerja itu?',
          'Kamu melihat empat syarat. Anggota harus aktif, nomor teleponnya terverifikasi, pembeliannya tidak memakai tiket gratis, dan transaksinya belum pernah diproses. Semuanya tampak wajar. Lalu pengingat berbunyi.') +
        p('Catat tiga hal saja selama membaca: nama berkas yang relevan, syarat yang menentukan, dan nilai yang ingin kamu lihat. Catatan ini akan menjadi peta kecil. Kalau besok bug lain muncul di sekitar poin, kamu tidak memulai dari nol lagi.') },
      { id: 'henti', title: 'Saat berbunyi, tangan lepas dari kode', body:
        p('Inilah bagian yang paling sulit. Kamu merasa sudah dekat, dan lima menit lagi terasa masuk akal. Tetapi perhatikan keadaannya: empat syarat, semua wajar, dan kamu tidak punya cara memilih salah satunya dengan membaca. Menambah waktu hanya menambah tebakan.',
          'Tulis hasil putaran ini dalam satu kalimat: “Poin ditulis oleh pekerja antrean, ada empat syarat, belum tahu mana yang gagal.” Kalimat itu sudah menunjuk langkah berikutnya, yaitu melihat nilai keempat syarat untuk anggota yang mengeluh.') },
      { id: 'lihat', title: 'Lihat satu nilai nyata', body:
        p('Buka catatan anggota itu dan transaksinya. Kalau bisa, jalankan pekerjanya di lingkungan uji dengan salinan data tersebut.') +
        pre('aktif                : ya\ntelepon terverifikasi : tidak\npakai tiket gratis    : tidak\nsudah diproses        : tidak') +
        p('Satu nilai langsung menonjol. Nomor teleponnya belum terverifikasi. Mungkin ia baru mengganti nomor. Sekarang pertanyaannya bergeser ke arah yang menarik: apakah syarat itu memang disengaja, dan kalau ya, kenapa aplikasinya diam saja? Bisa jadi perbaikannya berupa pesan di layar, sedangkan aturannya dibiarkan.',
          'Tiga puluh menit berlalu, dan kamu tahu jauh lebih banyak daripada kalau pagi itu dihabiskan membaca seluruh modul keanggotaan.') +
        p('Kalau keempat nilainya ternyata memenuhi syarat, putaran berikutnya punya pertanyaan yang lebih baik daripada sebelumnya: apakah pekerja itu benar-benar pernah menerima transaksi ini? Jawaban “tidak” akan memindahkan bacaan ke bagian yang menitipkan pekerjaan ke antrean.') },
      { id: 'lembar', title: 'Lembar satu putaran', body:
        checks('Salin untuk bug berikutnya',
          'Pertanyaanku bisa dijawab dengan nama tempat atau satu nilai.',
          'Aku punya satu contoh nyata: siapa, kapan, hasilnya apa.',
          'Pengingat sudah terpasang.',
          'Pertanyaan sampingan kutulis di pinggir dan tidak kuikuti.',
          'Saat berbunyi, aku menulis hasil dalam satu kalimat.',
          'Setelah itu aku melihat nilai nyata sebelum membaca lagi.') +
        p('Angka dua puluh boleh digeser. Untuk sistem yang sama sekali asing, tiga puluh menit mungkin lebih pas. Yang dijaga adalah adanya batas dan adanya satu pertanyaan. Kalau dua putaran berturut-turut tidak menghasilkan apa pun, ajak orang yang pernah menulis bagian itu, dan bawa kalimat hasilmu sebagai pembuka.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w23-12-kode-wajar-yang-ternyata-salah',
    title: 'Baris Salah yang Kamu Lewati Berkali-kali',
    excerpt: 'Hampir setiap pemrogram punya satu baris yang dibaca berulang kali sebelum terlihat salahnya. Telusuri kejadiannya dan temukan apa yang membuka matamu.',
    tags: ['Refleksi', 'Membaca kode'],
    lead: 'Ingat satu baris yang akhirnya membuatmu berkata “ya ampun, dari tadi di situ”. Kita akan memeriksanya sekali lagi, dengan pertanyaan yang berbeda.',
    sections: [
      { id: 'ingat', title: 'Tulis barisnya', body:
        p('Mulai dari yang konkret. Tulis baris itu, sepersis yang bisa kamu ingat. Mungkin tanda lebih besar yang semestinya memuat sama dengan. Mungkin dua argumen yang tertukar. Mungkin nama kolom yang benar dari tabel yang salah.',
          'Di sampingnya, tulis perkiraan berapa kali kamu melewatinya. Tidak perlu tepat. Angka itu hanya pengingat bahwa pada setiap lewatan, kamu merasa sudah melihat.') +
        anatomy('Satu baris yang tampak baik', 'Contoh dari aplikasi pemesanan lapangan futsal. Setiap potongan terlihat wajar bila dibaca sendirian.',
          ['jamMulai', 'Benar. Jam yang dipilih pemesan.'],
          ['&lt;=', 'Di sini masalahnya. Pemesanan yang mulai tepat saat pemesanan lain selesai ikut dianggap bentrok.'],
          ['jamSelesaiLain', 'Benar. Akhir pemesanan sebelumnya.']) },
      { id: 'kenapa', title: 'Kenapa ia tampak wajar?', body:
        p('Pilih alasan yang paling dekat dengan kejadianmu. Setiap alasan menunjukkan titik lemah yang berbeda.') +
        ul(b('Aku yang menulisnya.') + ' Kamu membaca ingatanmu tentang baris itu. Minta mata lain, atau baca dari bawah ke atas supaya alurnya terasa asing.',
          b('Namanya sangat meyakinkan.') + ' Kamu berhenti di nama. Biasakan membuka isi fungsi yang hasilnya ikut menentukan angka yang salah.',
          b('Bentuknya sama dengan baris lain yang benar.') + ' Salinan sering membawa satu bagian yang lupa diganti. Letakkan keduanya berdampingan dan bandingkan per kata.',
          b('Tesnya hijau.') + ' Tes menjaga kasus yang pernah terpikir. Tanyakan kasus apa yang belum ada di sana.',
          b('Aku sudah mencoret bagian itu.') + ' Coretan awal membuatmu kebal. Tulis cara pemeriksaannya di setiap coretan.') +
        p('Kalau lebih dari satu alasan terasa cocok, pilih yang bekerja lebih dulu. Biasanya ada satu pemicu yang membuatmu lewat pada kesempatan pertama, dan alasan lain hanya memperkuatnya setelah itu.') },
      { id: 'buka', title: 'Apa yang akhirnya membuatnya terlihat?', body:
        p('Ini pertanyaan paling berharga di halaman ini. Sesuatu berubah di antara lewatan terakhir dan saat kamu sadar. Apa?') +
        table(['Pembukanya', 'Artinya', 'Kebiasaan yang layak ditambah'],
          ['Data nyata', 'Kamu butuh kasus konkret', 'Bawa satu contoh salah sebelum membaca'],
          ['Teman ikut membaca', 'Kamu butuh menjelaskan', 'Jelaskan baris demi baris, walau hanya kepada kertas'],
          ['Tidur semalam', 'Kamu butuh jarak', 'Beri batas waktu, lalu berhenti sebelum lelah'],
          ['Nilai di debugger', 'Kamu butuh melihat', 'Pasang titik henti lebih awal'],
          ['Kebetulan', 'Belum ada cara', 'Pilih salah satu dari empat di atas']) +
        p('Kalau jawabanmu “menjelaskan ke teman”, perhatikan siapa yang menemukan salahnya. Sering kali kamu sendiri, di tengah kalimat, sebelum temanmu sempat bicara. Mengucapkan sebuah baris memaksamu membacanya sebagai apa adanya.') },
      { id: 'pola', title: 'Cari kembarannya', body:
        p('Satu kejadian adalah cerita. Dua kejadian yang mirip sudah menjadi pola. Coba ingat satu baris lain yang juga pernah kamu lewati, lalu bandingkan keduanya.') +
        checks('Apakah keduanya sama-sama tentang...',
          'Batas: kurang dari, sama dengan, indeks pertama, atau hari terakhir?',
          'Waktu: tanggal, zona waktu, tengah malam, atau akhir bulan?',
          'Salinan: potongan yang ditempel lalu lupa diganti satu bagiannya?',
          'Ketiadaan: nilai kosong, daftar tanpa isi, atau nol?',
          'Urutan: sesuatu dikerjakan sebelum yang lain siap?') +
        p('Kalau dua contohmu mencentang kotak yang sama, kamu baru saja mengenal jenis kesalahan yang matamu cenderung maafkan. Tulis di kertas kecil dekat layar. Tidak untuk menghukum diri, cukup sebagai daftar yang dibuka saat kamu buntu.') },
      { id: 'jujur', title: 'Satu pertanyaan yang agak tidak nyaman', body:
        p('Selama kamu melewati baris itu berkali-kali, apa yang kamu katakan kepada orang lain? “Bagian itu sudah kucek” mungkin pernah terucap, dan pada saat itu kamu sungguh percaya.',
          'Jawaban yang lebih tepat berbunyi “bagian itu sudah kubaca, belum kujalankan dengan data yang bermasalah”. Kalimatnya sedikit lebih panjang. Ia menjaga supaya rekanmu tidak ikut mencoret tempat yang sebenarnya masih terbuka.') },
      { id: 'langkah', title: 'Langkah berikutnya', body:
        p('Pilih satu baris dari kejadian lamamu dan buat satu tes kecil dengan data yang dulu membukanya. Untuk contoh lapangan futsal: pemesanan pukul 19.00 sampai 20.00, lalu pemesanan baru mulai 20.00, dan hasilnya harus diterima.',
          'Tes itu mungkin tidak akan pernah gagal lagi. Tujuannya memindahkan pengetahuan dari ingatanmu ke tempat yang tidak bisa lelah. Setelah itu, kalau ada baris wajar lain yang menipumu, kamu sudah tahu pembuka mana yang paling sering bekerja untukmu, dan bisa memakainya pada lewatan kedua.') +
        p('Kalau kode lamanya sudah tidak ada, tulis saja kasusnya dalam dua baris di catatanmu. Pasangan “data yang membukanya” dan “kenapa aku melewatkannya” tetap berguna walaupun aplikasinya sudah berganti.') },
    ],
  },
];
