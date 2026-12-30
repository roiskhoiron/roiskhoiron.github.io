import { p, ul, ol, b, table, vs, story, checks, chat, fig, node, arr, row, pair, quad, range, receipt, iceberg, quote, halve } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w40-25-kamus-tiga-baris',
    title: 'Kamus Kecil di Sebelah Papan Tugas',
    excerpt: 'Tiga baris di selembar kertas bisa mengakhiri tebak-tebakan soal status. Kuncinya ada di bagian kedua setiap baris: siapa yang boleh bergerak sesudahnya.',
    tags: ['Istilah tim', 'Alur kerja'],
    lead: 'Setelah semua orang mengeluarkan gambarnya, kamu butuh tempat untuk menyimpan hasilnya. Tempat itu tidak perlu berupa dokumen. Selembar kertas yang dilewati setiap hari sudah cukup.',
    sections: [
      { id: 'isi', title: 'Isi kertasnya', body:
        p('Ambil tim yang membuat aplikasi pesan katering untuk kantor. Mereka memecah kata “selesai” menjadi tiga nama, lalu menuliskan masing-masing dalam satu baris.') +
        table(['Nama', 'Keadaan yang bisa dilihat', 'Yang boleh bergerak'],
          ['Selesai ditulis', 'Kode digabungkan, tes otomatis lolos', 'Penguji mulai menguji'],
          ['Selesai diuji', 'Daftar uji tercentang', 'Produk menyiapkan pengumuman'],
          ['Bisa dipakai', 'Tersedia bagi pelanggan dengan versi terbaru', 'Produk mengabari kantor pelanggan']) +
        p('Perhatikan nama di baris terakhir. Ia sengaja tidak memakai kata “selesai”, karena itulah titik yang paling sering disangka sudah tercapai. Nama yang bunyinya lain lebih sulit tertukar ketika diucapkan cepat-cepat di lorong.') },
      { id: 'kolom', title: 'Kolom kanan yang mengubah kegunaannya', body:
        p('Kamus istilah biasanya berhenti di arti. Kamus ini menambahkan satu hal: siapa yang mendapat izin. Tambahan itu menjawab pertanyaan yang sebenarnya dipikirkan orang ketika mereka bertanya tentang status.',
          'Tanpa kolom kanan, orang produk harus menerjemahkan sendiri. Daftar uji tercentang, jadi apa? Boleh menelepon? Boleh memasang iklan? Dengan kolom kanan, ia tahu boleh menyiapkan pengumuman dan belum boleh mengirimnya.') +
        fig('Setiap keadaan membuka satu pintu', 'Baris atas adalah status, baris bawah orang yang menunggu.',
          row(pair(node('Ditulis'), node('Penguji', 'mulai')), arr(), pair(node('Diuji'), node('Produk', 'menyiapkan')), arr(), pair(node('Bisa dipakai', '', true), node('Produk', 'mengabari')))) +
        p('Kolom itu juga melindungi orang yang mengerjakan. Ketika pelanggan sudah dikabari terlalu cepat, tidak perlu ada perdebatan tentang siapa yang salah tangkap. Kalian cukup melihat statusnya saat itu dan siapa yang sudah boleh bergerak. Pembicaraannya menjadi pendek karena aturannya sudah disepakati ketika semua orang masih tenang.') },
      { id: 'susun', title: 'Menyusunnya bersama', body:
        p('Kertas ini sebaiknya lahir dari pembicaraan, sebab setiap baris menyentuh pekerjaan seseorang. Satu orang bisa menulis rancangannya, lalu setiap peran memeriksa barisnya sendiri: “Kalau keadaannya begini, benarkah kamu bisa mulai?”',
          'Penguji mungkin menjawab, “Belum, aku juga butuh data contoh.” Berarti keadaan di baris pertama kurang satu hal. Pembetulan semacam ini hanya datang dari orang yang nanti akan menerima statusnya.',
          'Pakai kata yang sudah hidup di mulut tim. Kalau semua orang bilang “naik” untuk versi yang tersedia, tulislah “sudah naik”. Istilah impor yang terdengar bagus akan hilang dari percakapan dalam beberapa hari.') +
        p('Batasi jumlah barisnya dengan bertanya siapa yang menunggu. Kalau tidak ada orang yang mulai bekerja karena sebuah keadaan, keadaan itu tidak perlu punya nama di kertas ini. Tahap “kode sedang ditinjau” mungkin penting bagi para pengembang, tetapi orang produk tidak melakukan apa pun karenanya.') },
      { id: 'harga', title: 'Harganya di awal', body:
        p('Perubahan ini tidak gratis, dan lebih baik kamu mengatakannya sejak awal.') +
        receipt('Biaya memecah satu kata', 'Sebagian besar dibayar di awal. Rasa canggungnya paling lama hilang.', 'Sepadan kalau kabarmu sering keluar tim',
          ['Memilah kartu lama', 'satu sore'], ['Laporan tampak menurun', 'satu penjelasan ke atasan'], ['“Selesai yang mana?”', 'canggung beberapa pekan'], ['Kolom papan bertambah', 'layar lebih sempit']) +
        p('Rasa canggung itu biasanya datang dari kebiasaan. Kamu sendiri mungkin masih berkata “selesai” saja, lalu ditanya balik. Terima dengan ringan. Pertanyaan balik itu menunjukkan bahwa kamusnya mulai bekerja di telinga orang lain.') +
        p('Satu biaya lagi yang sering luput: rasa bangga. Kolom “selesai” yang penuh terasa menyenangkan di akhir pekan. Setelah dipecah, sebagian kartu yang tadinya memberi rasa lega berubah menjadi pengingat bahwa masih ada langkah berikutnya. Beberapa orang butuh waktu untuk menikmati ukuran yang baru.') },
      { id: 'awet', title: 'Supaya tetap hidup', body:
        p('Kamus mati dengan cara yang tenang. Tidak ada yang mencabutnya, orang hanya berhenti melihatnya. Tiga hal menolong membuatnya bertahan: letaknya di jalur yang dilewati, istilahnya dipakai sebagai nama kolom di papan, dan isinya dibetulkan ketika tidak lagi cocok.',
          'Yang kedua paling kuat. Kalau kolom papannya bernama “selesai ditulis”, orang memakai istilah itu setiap kali memindahkan kartu. Mereka tidak perlu mengingat kamusnya, karena papan sudah mengingatkannya.',
          'Untuk tim yang bekerja terpisah, sematkan ketiga barisnya di atas ruang percakapan yang dipakai melapor.') },
      { id: 'ukur', title: 'Tahu bahwa ini berhasil', body:
        p('Ukurannya ada di percakapan. Setelah beberapa pekan, periksa apakah pertanyaan “sudah boleh dikabarkan belum?” berkurang. Periksa juga apakah pelanggan masih menerima kabar yang harus ditarik kembali.',
          'Kalau pertanyaannya tetap banyak, tanyakan baris mana yang membingungkan. Mungkin ada keadaan yang belum punya nama, misalnya “sudah dikirim ke toko aplikasi dan menunggu persetujuan”. Keadaan itu layak diberi baris kalau ada yang bergerak karenanya, misalnya produk mulai menjadwalkan tanggal pengumuman.',
          'Tim yang pekerjaannya langsung tayang dalam hitungan menit mungkin hanya butuh dua baris, atau tidak butuh sama sekali. Kamus kecil ini alat untuk jarak. Kalau jaraknya tidak ada, papan tugasmu sudah cukup berbicara.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w40-26-tujuh-kartu-tinggal-dua',
    title: 'Tujuh Pekerjaan Selesai Mendadak Tinggal Dua',
    excerpt: 'Istilahnya dirapikan, laporannya jadi lebih jujur, lalu atasan bertanya mengapa timmu melambat. Cara menjelaskan angka yang turun tanpa terdengar mengelak.',
    tags: ['Laporan kerja', 'Atasan'],
    lead: 'Kamu cukup bangga dengan papan yang baru. Kolomnya jelas, kartunya sudah dipilah. Kemudian atasanmu membaca laporan pekanan dan mengirim satu pertanyaan: “Kok timmu jadi lambat?”',
    sections: [
      { id: 'angka', title: 'Angka yang membuatnya bertanya', body:
        p('Kalian mengurus sistem inventaris untuk sebuah rumah sakit. Pekan lalu laporan memuat tujuh pekerjaan selesai. Pekan ini kolom itu dipecah menjadi tiga, dan yang benar-benar bisa dipakai petugas gudang hanya dua. Atasanmu membandingkan tujuh dengan dua, seperti yang akan dilakukan siapa pun.') +
        table(['Kolom', 'Pekan lalu', 'Pekan ini'],
          ['Selesai', '7', 'tidak dipakai lagi'],
          ['Selesai ditulis', 'tidak terlihat', '3'],
          ['Selesai diuji', 'tidak terlihat', '2'],
          ['Bisa dipakai', 'tidak terlihat', '2']) +
        p('Jumlahnya tetap tujuh. Tidak ada pekerjaan yang hilang, tidak ada yang mundur. Yang berubah adalah ukurannya, dan orang yang hanya melihat baris paling bawah tidak bisa mengetahui hal itu.') +
        p('Bayangkan kamu berada di posisinya, membuka laporan di ponsel di sela dua rapat. Kamu juga akan berhenti di angka dua.') },
      { id: 'terjadi', title: 'Yang sebenarnya ia tanyakan', body:
        p('Pertanyaan “kok lambat” terdengar seperti tuduhan, dan jantungmu mungkin ikut mempercepat ketukannya. Dari sisinya, bisa jadi ada kekhawatiran lain. Ia mungkin sudah menyampaikan angka tujuh ke atasannya sendiri, atau baru saja menjanjikan sesuatu kepada kepala gudang.',
          'Kalau begitu, ada dua hal yang perlu ia dengar. Pertama, keadaan kerjanya tidak memburuk. Kedua, angka pekan lalu mungkin sudah menimbulkan harapan yang terlalu tinggi, dan kalian perlu tahu siapa saja yang memegangnya.') +
        p('Jadi sebelum menjelaskan apa pun, tentukan dulu mana yang lebih mendesak baginya. Kalau ada rapat satu jam lagi, ia butuh satu kalimat yang bisa diulang di depan orang lain. Kalau tidak ada yang mengejar, kamu bisa mengajaknya melihat papan bersama-sama selama lima menit.') },
      { id: 'tanda', title: 'Tanda yang bisa kamu tangkap sebelumnya', body:
        ul('Laporanmu memakai grafik yang sama dengan sebelum istilahnya diganti.',
          'Atasan belum pernah melihat papan yang baru.',
          'Angka “selesai” dipakai untuk membandingkan timmu dengan tim lain.',
          'Ada rapat pimpinan dalam satu atau dua hari ke depan.') +
        p('Kalau kamu membaca ini sebelum laporannya dikirim, kamu beruntung. Satu kalimat pemberitahuan lebih awal bisa menggantikan seluruh percakapan ini. Penjelasan yang datang setelah angka turun selalu terdengar sedikit seperti alasan, walaupun isinya sama persis.') +
        p('Tanda ketiga patut mendapat perhatian lebih. Kalau angka tim-tim lain masih dihitung dengan cara lama, dua milikmu akan bersanding dengan sembilan milik orang lain. Perbandingan itu tidak adil bagi siapa pun, dan sebaiknya kamu sebutkan sebelum ada yang menarik kesimpulan darinya.') },
      { id: 'menit', title: 'Sepuluh menit pertama', body:
        story('Dari pertanyaan ke penjelasan', 'Bawa laporan pekan lalu. Penjelasanmu berdiri di atasnya.',
          { at: 'Menit 0–2', title: 'Jangan balas dengan istilah', text: 'Ia belum tahu arti kolom barunya.' },
          { at: 'Menit 2–5', title: 'Pilah angka lama', text: 'Dari tujuh pekan lalu, berapa yang sudah bisa dipakai saat itu?', tag: 'kuncinya di sini' },
          { at: 'Menit 5–8', title: 'Taruh berdampingan', text: 'Dua pekan, dengan ukuran yang sama.', mood: 'up' },
          { at: 'Menit 8–10', title: 'Tanya siapa yang sudah dengar', text: 'Siapa yang memegang angka tujuh?', mood: 'up' }) +
        p('Langkah kedua mengubah segalanya. Kalau dipilah dengan ukuran baru, mungkin pekan lalu hanya satu pekerjaan yang bisa dipakai. Berarti dua adalah kenaikan. Kalau hasilnya ternyata tiga, kalian memang sedikit melambat, dan lebih baik kamu yang mengatakannya.') +
        p('Kalau kamu tidak punya data untuk memilah pekan lalu, katakan terus terang dan perkirakan bersama rekanmu, lalu beri tanda bahwa itu perkiraan. Jangan mengarang angka yang rapi. Percakapan ini sedang membahas laporan yang terlalu manis, jadi angka karangan akan merusak seluruh penjelasanmu.') },
      { id: 'kalimat', title: 'Kalimat yang bisa dipakai', body:
        chat('Menjawab dengan ukuran yang sama', 'Angka dulu, alasan perubahan belakangan.',
          { who: 'Atasan', text: 'Minggu lalu tujuh, sekarang dua. Kok timmu jadi lambat?' },
          { who: 'Kamu', text: 'Kecepatannya sama. Yang berubah cara menghitungnya. Dulu “selesai” termasuk yang belum diuji.', me: true },
          { who: 'Kamu', text: 'Dengan hitungan baru, pekan lalu yang bisa dipakai gudang cuma satu. Sekarang dua.', me: true },
          { who: 'Atasan', text: 'Jadi yang kusampaikan ke kepala gudang kemarin…' },
          { who: 'Kamu', text: 'Itu yang ingin kubereskan. Pekerjaan mana yang sudah Bapak sebut?', me: true }) +
        p('Hindari kalimat “ini sebenarnya lebih jujur”. Maksudnya baik, tetapi ia terdengar seolah laporan lama sengaja menipu, dan atasanmu termasuk yang membagikannya.') },
      { id: 'pasca', title: 'Setelah percakapan itu', body:
        p('Kirim laporan berikutnya dengan ketiga kolom sekaligus dan satu baris keterangan di bawahnya. Pertahankan keterangan itu selama beberapa pekan sampai orang terbiasa. Kalau ada grafik lama, beri tanda pada tanggal pergantian ukurannya supaya penurunan tersebut tidak dibaca keliru enam bulan lagi.',
          'Mungkin atasanmu tetap lebih suka satu angka besar. Itu kebutuhan yang sah, karena ia harus meringkas banyak tim. Tawarkan “bisa dipakai” sebagai angka tersebut. Jumlahnya memang lebih kecil, tetapi setiap satuannya berupa sesuatu yang bisa ia tunjukkan kepada kepala gudang tanpa harus menariknya kembali.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w40-27-bolehkah-aku-mulai',
    title: '“Sudah Selesai?” Sering Berarti “Bolehkah Aku Mulai?”',
    excerpt: 'Orang yang menanyakan status jarang hanya ingin tahu. Ia menunggu izin bergerak. Status yang berguna menyebut keadaan sekaligus orang berikutnya.',
    tags: ['Alur kerja', 'Komunikasi tim'],
    lead: 'Dengarkan nadanya saat seseorang bertanya “sudah selesai?” untuk ketiga kalinya. Hampir selalu ada pekerjaan lain yang sedang ditahan di belakang pertanyaan itu.',
    sections: [
      { id: 'balik', title: 'Pertanyaan di balik pertanyaan', body:
        p('Di dapur rumah makan, pelayan melongok dan bertanya, “Sotonya sudah?” Ia tidak sedang meneliti perkembangan soto. Ia ingin tahu apakah boleh mengambil mangkuknya, atau sebaiknya mengantar minuman ke meja lain dulu.',
          'Kalau juru masak menjawab “sebentar lagi”, pelayan itu tetap tidak tahu harus berbuat apa. Kalau jawabannya “tiga menit, antar minum meja empat dulu”, ia langsung bergerak. Keterangan tentang sotonya hampir sama. Yang bertambah adalah izin dan arah.') +
        table(['Yang bertanya', 'Bunyinya', 'Yang ingin ia ketahui'],
          ['Penguji', '“Fiturnya sudah selesai?”', 'Boleh mulai menguji?'],
          ['Orang produk', '“Fiturnya sudah selesai?”', 'Boleh mengabari pelanggan?'],
          ['Atasan', '“Fiturnya sudah selesai?”', 'Boleh kujanjikan di rapat nanti?'],
          ['Rekan pengembang', '“Fiturnya sudah selesai?”', 'Boleh kuubah berkas yang sama?']) },
      { id: 'prinsip', title: 'Status sebagai lampu lalu lintas', body:
        p('Lampu lalu lintas tidak menjelaskan keadaan jalan. Ia hanya memberi tahu siapa yang boleh lewat. Karena itu ia bisa dibaca dalam sepersekian detik oleh orang yang tidak saling kenal.',
          `Status pekerjaan bisa diperlakukan serupa. ${b('Status yang berguna memuat dua hal: keadaan pekerjaan sekarang, dan siapa yang boleh bergerak berikutnya.')} Bagian pertama membuatnya bisa dipercaya, bagian kedua membuatnya bisa dipakai.`,
          'Banyak papan tugas hanya memuat bagian pertama. “Sedang ditinjau” menggambarkan keadaan dengan baik, tetapi menyisakan pertanyaan: ditinjau oleh siapa, dan siapa yang menunggu hasilnya? Kartu bisa duduk di sana berhari-hari karena setiap orang mengira gilirannya orang lain.') +
        p('Coba terapkan pada kartu yang sedang duduk paling lama di papanmu. Bacalah statusnya, lalu tanyakan: siapa yang seharusnya bangun dari kursinya karena status ini? Kalau tidak ada nama yang muncul, kamu mungkin baru menemukan sebab mengapa kartunya tidak bergerak.') },
      { id: 'sebab', title: 'Mengapa bagian kedua sering hilang', body:
        p('Orang yang melapor melihat pekerjaan dari dalam. Bagimu, yang penting adalah apa yang baru saja kamu capai, sehingga kabarmu bercerita tentang masa lalu: sudah kutulis, sudah kuperbaiki. Orang yang menerima melihat dari luar dan memikirkan masa depannya: lalu aku harus apa?',
          'Kedua sudut itu sama-sama wajar. Pelapor hanya perlu menambah satu langkah kecil, yaitu membayangkan orang yang sedang menunggu. Kalau kamu tidak bisa menyebut siapa pun, ada dua kemungkinan: kamu belum tahu siapa yang menunggu, atau memang tidak ada yang menunggu. Dua-duanya layak diketahui.') +
        p('Alat yang dipakai ikut memengaruhi. Banyak papan tugas menyediakan tempat untuk nama orang yang mengerjakan, dan jarang menyediakan tempat untuk orang yang menunggu. Akibatnya yang tercatat selalu masa lalu dan masa kini. Kamu bisa menutup kekurangan itu dengan satu kalimat di keterangan kartunya.') },
      { id: 'lain', title: 'Terjadi juga di luar pekerjaan komputer', body:
        p('Dalam perlombaan lari estafet, pelari tidak meneriakkan “aku sudah hampir selesai”. Ada isyarat yang dikenal pasangannya sebagai tanda untuk mulai berlari. Tongkat berpindah ketika kedua orang sedang bergerak.',
          'Di loket pembuatan KTP, papan bertuliskan “berkas diproses” membuat warga menunggu tanpa tahu berapa lama. Papan bertuliskan “berkas lengkap, foto di ruang 2” membuat mereka berdiri. Keadaannya mungkin sama persis. Hanya papan kedua yang menyebut langkah berikutnya.') +
        fig('Dari keadaan ke gerakan', 'Kotak tengah sering kosong di laporan harian.',
          row(node('Keadaan', 'Berkas lengkap'), arr(), node('Giliran', 'Warga, ke ruang 2', true), arr(), node('Gerakan', 'Difoto'))) +
        p('Rumah sakit juga mengenalnya dalam pergantian jaga. Perawat yang pulang tidak hanya menyebut keadaan pasien. Ia menyebut apa yang harus diperiksa berikutnya dan kapan. Tanpa bagian itu, perawat yang datang menerima cerita dan masih harus mencari tahu sendiri apa tugasnya malam itu.') },
      { id: 'pakai', title: 'Memakainya dari dua sisi', body:
        p('Saat melapor, akhiri dengan nama atau peran. “Laporan stok sudah kukirim, tinggal ditandatangani bendahara.” Kalimat pendek itu mencegah tiga pesan susulan.',
          'Saat ditanya “sudah selesai?”, jawab pertanyaan yang di belakangnya. Kalau yang bertanya penguji: “Boleh mulai, kecuali bagian cetak.” Kalau kamu tidak tahu apa yang ia tunggu, tanyakan saja: “Kamu butuh sampai mana?”',
          'Saat kamu yang bertanya, sebutkan keperluanmu. “Aku mau menelepon pelanggan jam dua, sudah boleh?” akan memberi jawaban yang jauh lebih tepat daripada “gimana, sudah?”') },
      { id: 'batas', title: 'Batas dan efek sampingnya', body:
        p('Status yang menyebut giliran bisa terasa seperti perintah kalau penerimanya tidak pernah ikut menyepakatinya. “Bendahara tinggal tanda tangan” terdengar ringan bagi pengirim, dan bisa mengejutkan bendahara yang baru mendengarnya di grup. Pastikan gilirannya sudah dibicarakan sekali, sesudah itu barulah statusnya bisa sependek mungkin.',
          'Ada juga pekerjaan yang tidak punya giliran berikutnya. Catatan pribadi, percobaan, atau tulisan yang belum tentu dipakai cukup diberi keadaan saja. Memaksakan nama di belakangnya hanya akan membuat seseorang merasa ditagih untuk hal yang tidak ia tunggu.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w40-28-kamus-harus-lengkap',
    title: 'Mitos: Kamus Istilah Tim Harus Lengkap',
    excerpt: 'Setelah tiga istilah terasa menolong, lima puluh istilah terdengar lebih hebat. Biasanya dokumen itu dibaca sekali. Mulailah dari kata yang pernah menyakiti.',
    tags: ['Istilah tim', 'Dokumentasi'],
    lead: 'Ada semangat khas yang muncul setelah sebuah alat kecil berhasil: “Sekalian saja kita rapikan semuanya.” Semangatnya bagus. Kamusnya yang kemungkinan besar tidak akan selamat.',
    sections: [
      { id: 'godaan', title: 'Mengapa lengkap terasa lebih baik', body:
        p('Kamus yang kita kenal sejak sekolah memang tebal. Kelengkapan adalah gunanya: kamu datang dengan kata apa pun dan menemukan artinya. Wajar kalau bayangan itu terbawa ketika timmu mulai menulis istilah.',
          'Menyusun daftar panjang juga menyenangkan. Kamu merasa produktif, halamannya bertambah, dan tidak ada yang menolak. Dibandingkan membiasakan satu kata di percakapan harian, menulis lima puluh kata di dokumen jauh lebih mudah.') +
        p('Ada pula rasa aman di dalamnya. Dokumen yang tebal bisa ditunjukkan kepada atasan sebagai bukti bahwa masalah komunikasi sudah ditangani. Tiga baris di kertas tempel sulit dipamerkan, walaupun mungkin itulah yang benar-benar mengubah percakapan besok pagi.') },
      { id: 'terjadi', title: 'Nasib dokumen lima puluh istilah', body:
        halve('Yang tersisa setelah dokumennya dibagikan', 'Angka contoh, untuk menggambarkan penyusutannya.',
          [50, 'istilah ditulis di dokumen'], [20, 'dibaca sampai habis di hari pertama'], [6, 'masih diingat sepekan kemudian'], [3, 'benar-benar dipakai saat berbicara']) +
        p('Tidak ada yang salah dengan ingatan timmu. Orang mengingat kata yang mereka butuhkan hari itu. Istilah “pengguna aktif” yang rapi di halaman empat tidak menolong siapa pun yang sedang bingung soal “pesanan gantung” di depan pelanggan toko bangunan.',
          'Lalu ada persoalan perawatan. Setiap istilah yang ditulis menuntut pembaruan ketika artinya bergeser. Dengan lima puluh istilah, beberapa akan basi dalam hitungan bulan. Orang yang menemukan satu baris yang salah akan meragukan semua baris lainnya.') },
      { id: 'ganti', title: 'Patokan yang lebih berguna', body:
        p(`Masukkan sebuah kata hanya kalau ${b('kata itu pernah menimbulkan kejadian')}. Barang yang salah kirim, pelanggan yang diberi kabar keliru, atau pekerjaan yang diulang. Kejadian itu bukti bahwa artinya memang bercabang dan akibatnya terasa.`,
          'Patokan ini punya keuntungan lain. Setiap baris lahir bersama ceritanya, dan cerita membuatnya mudah diingat. “Pesanan gantung artinya sudah dibayar tetapi barangnya belum ada, ingat kejadian semen kemarin?” Tidak ada yang perlu menghafal baris itu.') +
        quad('Kata mana yang layak masuk kamus', 'Hanya kotak yang disorot yang perlu ditulis sekarang.',
          ['Jarang dipakai', 'Sering dipakai'], ['Pernah menyakiti', 'Belum pernah'],
          [['Jelaskan saat muncul', 'Satu kalimat di percakapan.'], ['Tulis di kertas', 'Artinya bercabang dan sering lewat.'],
            ['Lupakan', 'Tidak ada yang menunggu.'], ['Amati', 'Mungkin memang sudah sepaham.']], 1) +
        p('Kalau ada rekan yang mengusulkan kata baru, tanyakan kejadiannya dengan nada ingin tahu. Mungkin ia punya cerita yang belum kamu dengar, dan kata itu memang layak ditulis. Mungkin juga ia hanya merasa daftarnya kurang rapi. Dalam keadaan kedua, simpan usulnya di catatan lain sampai ada kejadian yang memanggilnya.') },
      { id: 'tambah', title: 'Cara menambah tanpa membengkak', body:
        ol('Tunggu kejadian. Jangan menambah baris karena seseorang merasa perlu.',
          'Tulis artinya dalam satu kalimat, dengan keadaan yang bisa dilihat.',
          'Kalau barisnya sudah lebih dari tujuh atau delapan, tanyakan mana yang sudah menjadi kebiasaan dan boleh diturunkan.',
          'Kalau sebuah istilah terlalu sulit dijelaskan dalam satu kalimat, pertimbangkan untuk mengganti namanya.') +
        p('Langkah keempat sering terlupa. Istilah yang selalu butuh penjelasan kadang memang nama yang buruk. Mengganti “pesanan gantung” menjadi “menunggu stok” bisa menghapus barisnya dari kamus sekaligus, sebab namanya sudah menjelaskan diri sendiri.') +
        p('Dengan cara ini, kamusmu tumbuh seperti kotak P3K. Isinya bertambah karena pernah ada yang terluka, dan benda yang tidak pernah dipakai pelan-pelan dikeluarkan supaya yang penting mudah ditemukan.') },
      { id: 'letak', title: 'Letak mengalahkan ketebalan', body:
        p('Tiga baris yang tertempel di dekat meja kasir dibaca puluhan kali tanpa sengaja. Sepuluh halaman di folder bersama dibaca kalau ada yang ingat foldernya. Kalau kamu harus memilih antara memperbagus isi dan memperbagus letak, pilih letaknya.',
          'Letak yang bagus untuk tim jarak jauh adalah tempat kata itu diketik: nama kolom, pilihan pada formulir, atau pesan yang tersemat. Dengan begitu istilahnya hadir tepat ketika orang membutuhkannya.') +
        p('Orang baru juga lebih terbantu oleh letak. Pada hari pertama ia menerima banyak tautan dan hampir tidak membaca satu pun. Kertas di sebelah papan akan ia lihat setiap kali berdiri di sana, tanpa pernah diminta.') },
      { id: 'benar', title: 'Kapan kamus tebal memang diperlukan', body:
        p('Beberapa bidang tidak bisa memakai tiga baris. Dalam kontrak, layanan kesehatan, atau perhitungan pajak, arti istilah menentukan hak dan kewajiban orang. Di sana daftar yang lengkap dan resmi memang harus ada, lengkap dengan orang yang bertugas merawatnya.',
          'Perusahaan dengan banyak tim yang bertukar data pun membutuhkan daftar yang lebih panjang, terutama untuk angka yang dilaporkan bersama. Kalau “pelanggan aktif” dihitung berbeda oleh dua bagian, laporan mereka tidak akan pernah cocok.',
          'Bahkan di tempat seperti itu, setiap tim tetap terbantu oleh kertas kecilnya sendiri. Dokumen tebal menjawab pertanyaan orang yang mencari. Kertas kecil menolong orang yang tidak tahu bahwa ia perlu mencari.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w40-29-menyusun-status-tiga-baris',
    title: 'Menyusun Status Tiga Baris, dari Kertas Kosong ke Papan',
    excerpt: 'Langkah lengkap memecah kolom “selesai”: memilih titik, menulis keadaan, menentukan siapa yang bergerak, memilah kartu lama, dan memberi tahu atasan.',
    tags: ['Alur kerja', 'Istilah tim'],
    lead: 'Sediakan satu sore, satu lembar kertas, dan orang-orang yang menerima hasil kerjamu. Di akhir sore itu kolom paling kanan di papanmu tidak akan lagi menyimpan rahasia.',
    sections: [
      { id: 'contoh', title: 'Tim yang kita jadikan contoh', body:
        p('Sebuah tim kecil merawat aplikasi untuk toko pakan ternak. Ada dua pengembang, satu penguji paruh waktu, dan satu orang yang setiap hari berhubungan dengan pemilik toko. Kolom paling kanan di papan mereka bernama “Selesai” dan berisi sembilan kartu.',
          'Pekan lalu pemilik toko sudah diberi tahu bahwa potongan harga grosir siap dipakai, padahal kartunya baru selesai ditulis. Kejadian itulah alasan sore ini diadakan. Sebutkan kejadianmu sendiri di awal, supaya semua orang tahu apa yang sedang diperbaiki.') +
        p('Undang orang yang tepat. Kehadiran penghubung toko lebih penting daripada kehadiran semua pengembang, sebab dialah yang akan memakai status ini untuk memutuskan kapan menelepon. Tanpa dia, kalian hanya akan menulis ulang urutan kerja yang sudah kalian ketahui.') },
      { id: 'titik', title: 'Langkah 1 dan 2: cari titik, tulis keadaan', body:
        ol(`${b('Tanyakan siapa yang menunggu.')} Cari orang yang pekerjaannya tertahan. Di sini penunggunya dua: penguji dan penghubung toko. Setiap penunggu butuh satu titik.`,
          `${b('Tulis keadaan yang bisa ditunjuk.')} Untuk penguji: kode digabungkan dan tes otomatis lolos. Untuk penghubung toko ada dua: daftar uji tercentang, dan versi terbarunya sudah tersedia bagi toko.`) +
        p('Uji setiap keadaan dengan satu pertanyaan: “Kalau dua orang memeriksanya terpisah, apakah jawabannya sama?” Tes lolos atau tidak, jawabannya sama. “Sudah cukup rapi” akan menghasilkan dua jawaban, jadi coret dan ganti.') +
        p('Hati-hati dengan keadaan yang bergantung pada orang tertentu, seperti “sudah dilihat pengembang senior”. Kalau ia cuti, statusnya berhenti. Tulis apa yang diperiksa, lalu biarkan siapa pun yang mampu melakukannya. Statusmu akan lebih awet daripada susunan timnya.') },
      { id: 'salin', title: 'Langkah 3: isi barisnya', body:
        p('Gabungkan nama, keadaan, dan orang yang boleh bergerak. Hasilnya bisa kamu salin dan sesuaikan.') +
        table(['Status', 'Keadaannya', 'Boleh bergerak', 'Belum boleh'],
          ['Selesai ditulis', 'Kode digabungkan, tes otomatis lolos', 'Penguji', 'Mengabari toko'],
          ['Selesai diuji', 'Daftar uji tercentang', 'Penghubung menyiapkan kabar', 'Mengirim kabarnya'],
          ['Bisa dipakai', 'Tersedia di versi terbaru', 'Siapa pun yang menghubungi toko', 'Menganggap semua toko sudah memperbarui']) +
        p('Kolom terakhir boleh dihapus setelah semua orang terbiasa. Pada pekan-pekan pertama ia sangat menolong, karena kebanyakan salah langkah terjadi pada hal yang dikira sudah boleh.') +
        p('Bacakan setiap baris dengan suara keras sebagai laporan: “Potongan harga grosir selesai ditulis.” Kalau terdengar aneh di mulut, ganti namanya sekarang. Nama yang canggung tidak akan bertahan di rapat pagi, dan orang akan kembali ke kata lama tanpa ada yang menyadarinya.') },
      { id: 'pilah', title: 'Langkah 4: pilah kartu lama', body:
        p('Buka sembilan kartu di kolom “Selesai” dan pindahkan satu per satu. Untuk setiap kartu cukup satu pertanyaan: keadaan paling jauh mana yang bisa kamu buktikan sekarang? Jangan memakai ingatan. Lihat daftar ujinya, lihat versinya.') +
        table(['Kolom', 'Sebelum dipilah', 'Sesudah dipilah'],
          ['Selesai', '9', 'dihapus'],
          ['Selesai ditulis', 'belum ada', '4'],
          ['Selesai diuji', 'belum ada', '2'],
          ['Bisa dipakai', 'belum ada', '3']) +
        p('Biasanya ada satu dua kartu yang membuat ruangan terdiam, misalnya pekerjaan yang dikira sudah dipakai toko sejak bulan lalu dan ternyata belum pernah diuji. Jangan mencari siapa yang memindahkannya dulu. Taruh di kolom yang benar dan lanjutkan.') },
      { id: 'atasan', title: 'Langkah 5: kabari orang yang membaca angkanya', body:
        p('Lakukan sebelum laporan berikutnya terkirim. Pesannya pendek dan memuat tiga hal: apa yang berubah, apa yang akan terlihat, dan sebabnya.') +
        quote('“Mulai pekan ini kolom Selesai kami pecah tiga. Di laporan, angka selesai akan tampak turun dari 9 menjadi 3, karena yang dihitung hanya yang sudah bisa dipakai toko. Pekerjaannya sendiri tidak berkurang. Kami mengubahnya supaya toko tidak menerima kabar terlalu cepat lagi.”') +
        p('Ganti angkanya dengan milikmu. Kalau laporan itu diteruskan ke orang lain, minta satu baris keterangan ikut dibawa. Kabari juga penguji dan penghubung secara langsung, karena merekalah yang mulai besok akan bergerak berdasarkan status ini.') },
      { id: 'cek', title: 'Langkah 6: tempel dan periksa', body:
        checks('Sebelum sore itu berakhir',
          'Setiap status punya keadaan yang bisa ditunjuk.',
          'Setiap status menyebut siapa yang boleh bergerak.',
          'Nama kolom di papan sama dengan nama di kertas.',
          'Semua kartu lama sudah berpindah berdasarkan bukti.',
          'Pembaca laporan sudah diberi tahu lebih dulu.',
          'Ada tanggal untuk meninjau, misalnya dua pekan lagi.') +
        p('Pada tinjauan pertama, tanyakan baris mana yang paling sering menimbulkan “selesai yang mana?”. Perbaiki baris itu saja. Kalau ternyata satu status selalu dilewati dalam hitungan menit, gabungkan dengan tetangganya. Dua baris yang dipakai lebih berguna daripada tiga baris yang dihafal.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w40-30-istilah-yang-hanya-timmu-mengerti',
    title: 'Istilah yang Hanya Dimengerti Orang di Mejamu',
    excerpt: 'Setiap tim punya bahasa rahasia: nama julukan, tingkatan “mendesak”, singkatan ajaib. Lihat asalnya, gunanya, dan apa yang dialami orang baru saat mendengarnya.',
    tags: ['Refleksi', 'Istilah tim'],
    lead: '“Tolong cek si tua, tadi malam ngambek lagi.” Bagi kalian kalimat itu sangat jelas. Bagi orang yang baru duduk di sana dua hari, ia terdengar seperti urusan keluarga.',
    sections: [
      { id: 'kumpul', title: 'Kumpulkan dulu istilahnya', body:
        p('Tulis sebanyak mungkin istilah yang tidak akan dimengerti orang dari luar. Sepuluh menit mendengarkan percakapan siang biasanya cukup. Pancingannya: julukan untuk alat atau sistem lama, singkatan, nama kejadian yang dijadikan kata kerja, dan tingkatan kata “mendesak”.',
          'Di sebuah percetakan misalnya, “di-Bandung-kan” bisa berarti dikerjakan ulang dari awal, karena dulu ada satu pesanan ke Bandung yang seluruhnya salah cetak. Semua orang lama tertawa mendengarnya. Orang baru menunggu alamat pengirimannya.') +
        p('Tulis apa adanya, termasuk yang agak memalukan. Daftar yang sudah disensor tidak akan mengajarimu banyak, dan kamu tidak wajib menunjukkannya kepada siapa pun.') },
      { id: 'guna', title: 'Istilah itu punya jasa', body:
        p('Jangan buru-buru menganggapnya masalah. Bahasa sendiri memadatkan pengalaman panjang menjadi satu kata, membuat orang merasa menjadi bagian dari sesuatu, dan sering kali lucu. Tim yang tidak punya satu pun istilah khas mungkin memang belum lama bersama.',
          'Yang perlu dilihat adalah kapan istilah itu bekerja sebagai jembatan dan kapan ia menjadi pagar.') +
        table(['Istilah', 'Di dalam tim', 'Ketika keluar'],
          ['Julukan untuk sistem lama', 'Akrab, cepat', 'Tidak tahu apa yang rusak'],
          ['“Mendesak level tiga”', 'Semua tahu urutannya', 'Terdengar seperti gawat sekali'],
          ['Singkatan dua huruf', 'Hemat waktu', 'Bisa punya arti lain'],
          ['Nama orang sebagai kata kerja', 'Penuh kenangan', 'Orangnya mungkin tidak suka']) +
        p('Baris terakhir layak diperiksa dengan jujur. Kalau sebuah istilah lahir dari kesalahan seseorang, tanyakan apakah orang itu ikut tertawa ketika mendengarnya.') },
      { id: 'baru', title: 'Telusuri lewat telinga orang baru', body:
        p('Ingat orang terakhir yang bergabung. Apa yang ia lakukan ketika mendengar istilah itu pertama kali?') +
        ul(`${b('Langsung bertanya.')} Tempatmu mungkin cukup ramah untuk pertanyaan kecil. Perhatikan apakah ia masih bertanya pada bulan kedua.`,
          `${b('Mengangguk, lalu mencari tahu diam-diam.')} Ia menebak dari konteks atau bertanya kepada satu orang yang dipercaya. Jawabannya bisa benar, bisa juga setengah benar.`,
          `${b('Mengangguk dan tidak pernah mencari tahu.')} Kamu baru akan mengetahuinya saat ia memakai istilah itu dengan arti lain.`,
          `${b('Kamu tidak tahu.')} Jawaban ini paling umum, dan paling mudah diperbaiki dengan satu pertanyaan.`) +
        p('Perhatikan bahwa dua jawaban di tengah tampak sama dari luar. Keduanya berupa anggukan. Satu-satunya cara membedakannya adalah melihat bagaimana orang itu memakai istilahnya beberapa hari kemudian, atau menanyakannya langsung dengan santai.') },
      { id: 'asal', title: 'Menelusuri asalnya', body:
        iceberg('Satu istilah lama', 'Kalau bagian bawahnya hilang, orang hanya mewarisi bunyinya.', '“Di-Bandung-kan saja”',
          'Kejadian yang melahirkannya', 'Orang yang mengalaminya', 'Pelajaran yang ingin diingat', 'Batas pemakaiannya') +
        p('Pilih satu istilah dan coba isi keempat bagian bawah itu. Kalau kamu bisa mengisi semuanya, istilahnya masih membawa pengetahuan. Kalau hanya bunyinya yang tersisa, mungkin tidak ada lagi yang tahu mengapa kata itu dipakai, dan dua orang lama pun bisa mengartikannya berbeda.',
          'Coba tanyakan artinya kepada dua orang lama secara terpisah. Hasilnya sering mengejutkan. Istilah yang dianggap paling jelas justru jarang diperiksa.') },
      { id: 'baca', title: 'Membaca hasilnya', body:
        p('Istilah yang asalnya jelas dan hanya beredar di dalam boleh dibiarkan hidup. Ceritakan saja asalnya kepada orang baru, karena cerita itu cara yang hangat untuk menyambut mereka.',
          'Istilah yang sering bocor ke pesan pelanggan perlu padanan yang umum. Kalian tetap boleh berkata “si tua” di meja sendiri, tetapi di pesan ke luar tulislah “sistem pencatatan lama”.',
          'Istilah yang artinya sudah bercabang di antara orang lama perlu keputusan: sepakati lagi artinya atau berhenti memakainya. Tingkatan “mendesak” sering masuk ke sini, karena setiap orang cenderung menaikkan tingkatnya supaya didahulukan.') +
        p('Ada satu golongan lagi yang sering terlewat, yaitu istilah yang dipakai untuk menghindari kata yang tidak enak. “Kurang optimal” bisa berarti rusak, dan “perlu diskusi” bisa berarti ditolak. Istilah macam ini lucu di antara teman, dan mahal ketika orang baru mengartikannya secara harfiah lalu tetap melanjutkan pekerjaannya.') },
      { id: 'langkah', title: 'Satu langkah untuk orang berikutnya', body:
        p('Minta orang yang paling baru menuliskan lima istilah yang pernah membuatnya bingung, lalu tulis artinya bersama-sama. Biarkan ia yang memegang penanya. Ia tahu penjelasan seperti apa yang ia butuhkan waktu itu, sementara kamu cenderung menjelaskan terlalu singkat.',
          'Hasilnya cukup setengah halaman, dan akan dipakai oleh orang yang datang sesudahnya. Kalau tidak ada orang baru, minta tolong teman dari bagian lain untuk membaca satu hari percakapan grup kalian dan menandai kata yang tidak ia mengerti. Siapkan diri untuk jumlah tanda yang lebih banyak dari dugaanmu.') },
    ],
  },
];
