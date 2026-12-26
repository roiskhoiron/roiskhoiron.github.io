import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, anatomy, quad, dots, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w01-01-permintaan-kecil-jam-pulang',
    title: 'Permintaan Kecil yang Datang Menjelang Pulang',
    excerpt: 'Satu kata “cuma” bisa menentukan ukuran pekerjaan sebelum ada yang memeriksanya. Begini cara membaca permintaan kecil tanpa jadi orang yang sulit.',
    tags: ['Requirement', 'Komunikasi'],
    lead: 'Permintaan yang paling sering meleset jarang terlihat menakutkan. Ia sopan, pendek, dan sudah diberi ukuran oleh orang yang tidak akan mengerjakannya.',
    sections: [
      { id: 'pesan', title: 'Pesannya terlihat sudah lengkap', body:
        p('Bayangkan kamu bekerja di sebuah toko online. Tasmu sudah ditutup, lalu masuk pesan dari bagian operasional: “Tolong tambah tombol Batal di halaman pesanan ya. Cuma tombol kok. Besok bisa?”',
          'Kamu membuka halamannya. Di samping tombol Lacak masih ada ruang kosong, dan ukurannya pas. Letaknya jelas, tulisannya jelas, tenggatnya jelas. Rasanya tidak ada lagi yang perlu ditanyakan.',
          'Justru rasa lengkap itulah yang perlu kamu curigai. Pesan tadi menjelaskan ' + b('benda') + ' yang diminta dengan sangat baik. Soal kejadian yang memicunya, orang yang akan memakainya, dan akibatnya setelah ditekan, pesan itu diam. Karena bendanya mudah dibayangkan, otakmu mengisi sisanya sendiri tanpa memberi tahu bahwa itu tebakan.') },
      { id: 'cuma', title: 'Apa yang dikerjakan kata “cuma”', body:
        p('Kata “cuma” jarang diucapkan untuk menipu. Pengirimnya melihat aplikasi dari depan layar, dan dari sana satu tombol memang tampak kecil. Ia menyebut ukuran yang bisa ia lihat.',
          'Masalahnya muncul ketika ukuran itu ikut berpindah kepadamu. Sebelum kamu membuka kode, sudah ada angka tak tertulis di udara: kecil, cepat, besok selesai. Kalau nanti kamu bilang butuh seminggu, kamu terdengar seperti orang yang membesar-besarkan.') +
        anatomy('Satu pesan, tiga pekerjaan', 'Setiap potongan membawa informasi yang berbeda, dan hanya potongan pertama yang benar-benar menjelaskan pekerjaan.',
          ['Tolong tambah tombol Batal.', 'Benda yang diminta. Jelas, tetapi baru berupa usulan solusi.'],
          ['Cuma tombol kok.', 'Perkiraan ukuran dari orang yang melihat layar, belum melihat aturan di belakangnya.'],
          ['Besok bisa?', 'Tenggat yang lahir dari perkiraan tadi. Kalau perkiraannya meleset, tenggatnya ikut meleset.']) +
        p('Saat kamu menjawab “siap”, kamu menyetujui ketiganya sekaligus. Padahal mungkin kamu hanya berniat menyetujui yang pertama.') },
      { id: 'waktu', title: 'Kenapa jam pulang memperparah', body:
        p('Permintaan yang sama akan kamu tanggapi berbeda pada pukul sepuluh pagi. Pagi hari kamu masih punya tenaga untuk membuka kode dan bertanya balik. Sore hari, jawaban tercepat adalah jawaban yang membuatmu bisa segera berdiri dari kursi.',
          'Ada juga dorongan untuk terlihat membantu. Menjawab “siap” terasa ramah, sedangkan bertanya terasa seperti menahan orang. Jadi kamu memilih yang ramah, dan biayanya baru datang besok.') +
        dots('Yang mendorongmu menjawab terlalu cepat', 'Gambaran dalam titik, untuk membandingkan tarikan, tanpa pengukuran.',
          ['Ingin segera pulang', 5, 'Jawaban pendek terasa paling murah.'],
          ['Ingin terlihat membantu', 4, '“Siap” terdengar lebih hangat daripada pertanyaan.'],
          ['Ukurannya sudah disebut', 4, 'Membantah “cuma” terasa canggung.'],
          ['Benar-benar sudah paham', 1, 'Alasan yang seharusnya paling kuat.']) },
      { id: 'pisahkan', title: 'Pisahkan menerima dari menyanggupi', body:
        p('Kabar baiknya, kamu tidak harus memilih antara menjadi ramah dan menjadi teliti. Ada tiga jawaban berbeda yang sering tercampur dalam satu kata “siap”:') +
        ol(b('Aku sudah membaca.') + ' Ini bisa diberikan saat itu juga, untuk permintaan apa pun.',
          b('Aku akan memeriksa.') + ' Ini juga murah, asal kamu menyebut kapan hasil pemeriksaannya keluar.',
          b('Aku menyanggupi hasil dan tanggalnya.') + ' Ini baru layak diberikan setelah kamu melihat apa yang ikut berubah.') +
        p('Pengirim pesan umumnya butuh yang pertama dan kedua pada sore itu. Ia ingin tahu bahwa permintaannya tidak hilang. Yang ketiga bisa menunggu sampai besok pagi, dan sebagian besar orang akan menerimanya dengan baik jika waktunya disebut dengan jelas.',
          'Contohnya: “Sudah kubaca. Besok pagi kucek dulu dampaknya ke pesanan yang sudah dibayar, sebelum jam sepuluh kukabari perkiraannya.” Tidak ada penolakan di sana, dan tidak ada janji kosong.') },
      { id: 'periksa', title: 'Pemeriksaan singkat keesokan paginya', body:
        p('Pemeriksaan ini tidak perlu menjadi rapat. Kamu cukup mencari tanda bahwa permintaan itu menyentuh sesuatu yang lebih dalam daripada tampilan.') +
        table(['Yang disentuh', 'Contoh', 'Langkahmu'],
          ['Tampilan saja', 'Salah ketik, warna, urutan teks', 'Kerjakan langsung'],
          ['Data', 'Status berubah, kolom baru disimpan', 'Cari siapa lagi yang membaca data itu'],
          ['Uang atau stok', 'Batal, diskon, ongkos kirim', 'Tanyakan aturannya sebelum memberi tanggal'],
          ['Pekerjaan orang lain', 'Gudang, layanan pelanggan, keuangan', 'Ajak bicara satu orang dari bagian itu']) +
        p('Tombol Batal tadi menyentuh tiga baris terbawah sekaligus. Teksnya pendek, pekerjaannya tidak.') },
      { id: 'batas', title: 'Jangan curiga pada semuanya', body:
        p('Ada risiko di arah sebaliknya. Kalau setiap permintaan kamu balas dengan “kucek dulu ya”, orang akan berhenti bertanya kepadamu untuk hal kecil, dan kepercayaan ikut habis. Memperbaiki salah ketik pada label tidak butuh penyelidikan. Kerjakan, kabari, selesai.',
          'Gangguan sungguhan juga punya aturan sendiri. Bila pembeli tidak bisa membayar sejak sore, tindakan pertama adalah menahan kerusakan. Pertanyaan tentang latar belakang menyusul setelahnya.',
          'Untuk sisanya, satu kebiasaan sudah cukup membantu: setiap kali membaca kata “cuma”, tanyakan pada dirimu ' + b('dari sisi mana pengirimnya melihat pekerjaan ini') + '. Kamu melihat dari sisi yang lain, dan perbedaan sudut itulah yang perlu kamu sampaikan sebelum ada tanggal.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w01-02-pukul-16-47',
    title: 'Pukul 16.47: Sepuluh Menit Sebelum Kamu Menjawab “Siap”',
    excerpt: 'Tas sudah ditutup, lalu satu permintaan masuk. Kenali momen ketika kamu hampir menjanjikan hal yang belum dipahami, dan isi sepuluh menit pertamanya.',
    tags: ['Komunikasi', 'Kebiasaan kerja'],
    lead: 'Charger sudah di dalam tas, jarimu sudah di atas keyboard. Dua kata lagi dan kamu terikat pada pekerjaan yang belum pernah kamu lihat isinya.',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Situasi ini punya ciri yang mudah dikenali. Pesannya datang di tepi waktu: menjelang pulang, sebelum rapat, atau saat kamu sudah berdiri untuk makan siang. Isinya satu benda yang mudah dibayangkan. Di ujungnya ada pertanyaan yang hanya menyediakan dua jawaban, bisa atau tidak.') +
        chat('Percakapan yang selesai terlalu cepat', 'Seluruh percakapan butuh kurang dari satu menit. Akibatnya bisa terasa berhari-hari.',
          { who: 'Operasional', text: 'Tolong tambah tombol Batal ya. Cuma tombol kok. Besok bisa?' },
          { who: 'Kamu', text: 'Siap, bisa.', me: true },
          { who: 'Operasional', text: 'Mantap. Kukabari tim layanan pelanggan sekarang.' }) +
        p('Lihat baris terakhir. Jawabanmu tidak berhenti di layar percakapan. Ia langsung dipakai orang lain untuk menyusun rencananya sendiri.') },
      { id: 'terjadi', title: 'Yang sebenarnya sedang terjadi', body:
        p('Kamu merasa sedang menjawab pertanyaan teknis: apakah tombol itu bisa dibuat? Tentu bisa. Hampir semua tombol bisa dibuat.',
          'Pengirimnya mendengar jawaban untuk pertanyaan lain: apakah besok pembeli sudah bisa membatalkan pesanan dengan aman? Dua pertanyaan itu dijawab oleh satu kata yang sama, dan tidak ada yang sadar bahwa maknanya berbeda.',
          'Itulah sebabnya kamu bisa menjawab dengan jujur dan tetap mengecewakan. Kejujuranmu berlaku untuk pertanyaan yang kamu dengar, sementara orang lain menagih pertanyaan yang ia ajukan.') },
      { id: 'tanda', title: 'Tanda awal di kepalamu sendiri', body:
        p('Sinyal paling dini biasanya muncul di pikiranmu sendiri. Perhatikan pikiran semacam ini:') +
        ul('“Tinggal salin yang sebelahnya.” Kamu sedang mengukur tampilan, belum perilakunya.',
          '“Pasti maksudnya begini.” Kata “pasti” muncul justru ketika kamu belum bertanya.',
          '“Nanti detailnya sambil jalan.” Kamu sudah tahu ada detail, dan memilih menundanya.',
          '“Daripada ribet, iyakan dulu.” Kamu sedang membeli ketenangan sore ini dengan waktu besok.') +
        p('Satu pikiran saja sudah cukup sebagai alasan untuk berhenti sebentar. Kamu tidak perlu tahu apa yang salah. Cukup tahu bahwa kamu belum melihatnya.') },
      { id: 'sepuluh', title: 'Isi sepuluh menit pertama', body:
        p('Sepuluh menit terdengar banyak saat kamu ingin pulang, tetapi pembagiannya ringan. Solusi belum perlu ditemukan. Kamu hanya mencari cukup informasi agar balasanmu tidak menjanjikan hal yang salah.') +
        story('Sepuluh menit yang cukup', 'Pembagian waktunya contoh. Urutannya yang penting: lihat dulu, balas kemudian.',
          { at: 'Menit 0–2', title: 'Baca ulang pelan-pelan', text: 'Tandai kata kerjanya. “Batal” adalah tindakan, dan tindakan punya akibat.' },
          { at: 'Menit 2–5', title: 'Buka tempatnya', text: 'Lihat halamannya sebagai pemakai. Status apa saja yang bisa muncul di sana?' },
          { at: 'Menit 5–7', title: 'Tulis satu hal yang belum jelas', text: 'Pilih yang jawabannya paling mungkin mengubah ukuran pekerjaan.', tag: 'satu saja' },
          { at: 'Menit 7–9', title: 'Kirim balasan', text: 'Sebutkan bahwa pesan diterima dan kapan kamu memberi kabar lagi.', mood: 'up' },
          { at: 'Menit 10', title: 'Pasang pengingat, lalu pulang', text: 'Pengingatnya menjaga janji kecil yang baru kamu buat.', mood: 'up' }) +
        p('Untuk tombol Batal, menit ketiga biasanya sudah menghasilkan temuan: di halaman yang sama ada pesanan yang belum dibayar dan pesanan yang sedang dikirim. Tombol yang sama akan berarti dua hal yang sangat berbeda.') },
      { id: 'terlanjur', title: 'Kalau “siap” sudah terkirim', body:
        p('Tenang, ini terjadi pada hampir semua orang. Yang menentukan adalah jarak antara kamu menyadarinya dan kamu mengabarkannya. Koreksi yang datang malam itu masih terasa seperti ketelitian. Koreksi yang datang saat fitur seharusnya sudah tayang terasa seperti ingkar janji.') +
        quote('“Tadi aku menjawab terlalu cepat. Setelah kulihat, halaman ini juga memuat pesanan yang sudah dibayar. Besok sebelum jam sepuluh kukabari perkiraan yang benar. Tolong jangan diumumkan dulu ya.”') +
        p('Kalimat terakhir sering terlupa. Tanpa itu, janji lama tetap berjalan sendiri di grup lain walaupun kamu sudah mencabutnya di sini.') },
      { id: 'kecuali', title: 'Saat sepuluh menit terasa berlebihan', body:
        p('Kalau permintaannya memperbaiki salah ketik di satu label, langsung saja kerjakan. Kalau ada gangguan yang sedang merugikan orang, bertindaklah dulu dan bertanya sambil jalan.',
          'Di antara keduanya ada wilayah luas berisi hal-hal yang tampak kecil dan belum tentu kecil. Untuk wilayah itu, sepuluh menit adalah harga yang murah. Kamu tetap pulang hari ini, hanya sedikit lebih lambat, dan besok pagi tidak dimulai dengan permintaan maaf.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w01-03-yang-hilang-dari-permintaan-singkat',
    title: 'Yang Hilang dari Permintaan Singkat Biasanya Alasannya',
    excerpt: 'Permintaan pendek sering sudah lengkap bendanya, tetapi kosong alasannya. Padahal alasan menentukan apakah benda itu jawaban yang tepat untuk dibuat.',
    tags: ['Requirement', 'Pemecahan masalah'],
    lead: 'Kamu bisa membuat persis seperti yang diminta, tepat waktu, tanpa bug, dan tetap tidak menolong siapa pun. Bagian yang hilang ada di belakang kata “tolong”.',
    sections: [
      { id: 'prinsip', title: 'Benda dan alasan adalah dua informasi', body:
        p('Setiap permintaan kerja punya dua isi. Yang pertama adalah benda: tombol, kolom, laporan, notifikasi. Yang kedua adalah alasan: keadaan yang ingin diubah oleh benda itu.',
          'Permintaan singkat hampir selalu membawa yang pertama saja. “Tambah tombol Batal” memberi tahu apa yang harus muncul di layar. Ia tidak memberi tahu siapa yang sedang kesulitan, seberapa sering, dan seperti apa keadaan yang dianggap beres.',
          'Prinsipnya bisa dirumuskan pendek: ' + b('benda menentukan apa yang kamu ketik, alasan menentukan apakah ketikan itu berguna.')) },
      { id: 'kenapa-hilang', title: 'Kenapa alasannya tidak ikut ditulis', body:
        p('Pengirim jarang sengaja menyembunyikannya. Biasanya alasan itu terlalu dekat dengan kesehariannya sehingga ia merasa semua orang sudah tahu. Kalau setiap pagi kamu menerima keluhan yang sama, kamu lupa bahwa orang di ruangan sebelah belum pernah mendengarnya.',
          'Ada juga alasan yang sopan. Ia menduga kamu sibuk, jadi pesannya dipadatkan. Yang dipotong lebih dulu adalah bagian yang terdengar seperti curhat, padahal di situlah masalahnya tersimpan.') +
        iceberg('Permintaan tombol Batal', 'Bagian atas muat dalam satu pesan. Bagian bawah harus kamu tanyakan.', '“Tolong tambah tombol Batal”',
          'Kejadian yang membuat orang memintanya', 'Orang yang sekarang kerepotan', 'Cara mereka mengakalinya selama ini', 'Ukuran bahwa masalahnya sudah hilang') },
      { id: 'cabang', title: 'Satu benda, beberapa alasan', body:
        p('Kekuatan prinsip ini paling mudah terlihat saat bendanya dipertahankan dan alasannya diganti. Permintaannya tetap sama: pembeli ingin bisa batal.') +
        table(['Kalau alasannya…', 'Jawaban yang mungkin lebih pas'],
          ['Alamat pengiriman salah tulis', 'Ubah alamat selama barang belum dikemas'],
          ['Tidak sengaja memesan dua kali', 'Peringatan saat pesanan yang sama dibuat lagi'],
          ['Barang terlalu lama dikirim', 'Kabar status yang jujur, atau perbaikan di gudang'],
          ['Berubah pikiran', 'Tombol Batal, lengkap dengan aturan pengembalian dana']) +
        p('Hanya baris terakhir yang benar-benar meminta tombol Batal. Pada tiga baris lainnya, tombol itu bekerja sebagai jalan memutar. Pembeli membatalkan, memesan ulang, dan stok serta pembayaran ikut berputar bersamanya.',
          'Tanpa alasan, kamu tidak tahu sedang berada di baris mana. Kamu hanya bisa menebak dengan rapi.') },
      { id: 'domain-lain', title: 'Prinsip yang sama di apotek', body:
        p('Seseorang datang ke apotek dan berkata, “Minta obat sakit kepala.” Petugas yang baik bertanya sebentar: sejak kapan, sedang minum obat lain atau tidak, punya riwayat lambung atau tidak. Permintaan itu sudah lengkap bendanya. Pertanyaannya mencari keadaan yang menentukan apakah benda itu aman.',
          'Tukang bangunan mengalami hal serupa ketika diminta membuat jendela. Kalau alasannya ruangan gelap, jendela masuk akal. Kalau alasannya ruangan pengap, letak jendela dan arah angin menjadi lebih penting daripada ukurannya. Orang yang meminta tidak salah. Ia hanya menyebut benda pertama yang terpikir.') },
      { id: 'retak', title: 'Di mana prinsip ini tidak berlaku', body:
        p('Ada tiga keadaan ketika mengejar alasan justru membuang waktu:') +
        ul(b('Alasannya sudah terlihat dari bendanya.') + ' Kata “pesaan” harus menjadi “pesanan”. Tidak ada misteri di sana.',
          b('Alasannya adalah kewajiban.') + ' Kalau aturan hukum mengharuskan sebuah pemberitahuan ditampilkan, yang perlu kamu gali adalah batas dan tenggatnya.',
          b('Pengirim sudah melakukan penggalian itu.') + ' Permintaan yang datang dengan data, contoh kejadian, dan pilihan yang pernah dicoba layak dipercaya. Cukup pastikan kamu memahaminya.') +
        p('Alasan yang kamu dapat juga bisa keliru. Orang dapat salah menduga penyebab masalahnya sendiri. Karena itu, anggap alasan sebagai petunjuk yang perlu dicocokkan dengan kejadian nyata.') },
      { id: 'pakai', title: 'Cara memakainya tanpa jadi interogasi', body:
        p('Coba lengkapi kalimat ini sebelum mulai mengerjakan: “Kita membuat ___ supaya ___ tidak lagi harus ___.” Untuk tombol Batal, isinya bisa menjadi: “Kita membuat tombol Batal supaya pembeli yang salah alamat tidak lagi harus menghubungi layanan pelanggan.”',
          'Begitu ditulis lengkap, kejanggalannya langsung tampak. Kalau masalahnya salah alamat, kenapa jawabannya membatalkan? Kalimat itu melakukan pekerjaan yang tidak bisa dilakukan oleh permintaan aslinya.',
          'Kalau kamu belum bisa mengisi titik-titiknya, kirim kalimat itu kepada peminta dan biarkan ia yang mengisi. Mengoreksi kalimat orang lain jauh lebih mudah daripada menulis latar belakang dari nol.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w01-04-pendek-bukan-berarti-kecil',
    title: 'Mitos: Permintaan Satu Kalimat Pasti Pekerjaan Kecil',
    excerpt: '“Tolong bisa bayar pakai cicilan” hanya lima kata, tetapi bisa makan waktu berbulan-bulan. Berhenti mengukur pekerjaan dari panjang pesannya.',
    tags: ['Estimasi', 'Requirement'],
    lead: '“Tolong bisa bayar pakai cicilan.” Lima kata, satu tarikan napas, dan di belakangnya ada perjanjian, perhitungan bunga, penagihan, serta orang yang telat membayar.',
    sections: [
      { id: 'terasa-benar', title: 'Kenapa mitos ini terasa benar', body:
        p('Dalam kehidupan sehari-hari, panjang penjelasan memang sering sejalan dengan kerumitan. “Beli garam” pendek dan mudah. Petunjuk merakit lemari panjang dan melelahkan. Otakmu belajar dari ribuan contoh seperti itu, lalu memakai aturan yang sama saat membaca permintaan fitur.',
          'Bedanya, “beli garam” pendek karena kedua pihak sudah paham semua sisanya. Permintaan fitur sering pendek karena sisanya ' + b('belum dipikirkan siapa pun') + '. Dari luar keduanya tampak sama.',
          'Panjang pesan mengukur seberapa banyak yang sudah ditulis pengirim. Hanya itu. Kadang spesifikasi sepuluh halaman menyimpan pekerjaan dua hari, karena semua keputusannya sudah dibuat.') },
      { id: 'biaya', title: 'Tagihan dari lima kata', body:
        p('Mari ambil contoh cicilan tadi. Di layar, hasilnya hanya satu pilihan tambahan pada halaman pembayaran. Berikut yang ikut masuk ke keranjang:') +
        receipt('Struk: “bisa bayar pakai cicilan”', 'Contoh rincian. Tidak satu pun tertulis di pesan aslinya.', 'jauh lebih dari satu tombol',
          ['Kerja sama dengan penyedia cicilan', 'berminggu-minggu'],
          ['Aturan siapa yang boleh mencicil', 'beberapa keputusan'],
          ['Jadwal tagihan dan pengingat', 'fitur baru'],
          ['Barang dikembalikan saat cicilan berjalan', 'kasus sulit'],
          ['Laporan keuangan yang berubah', 'tim lain ikut'],
          ['Pilihan baru di layar', 'satu sore']) +
        p('Baris yang paling murah adalah satu-satunya baris yang terlihat oleh peminta. Itulah biaya mitos ini: jadwal disusun dari baris termurah, lalu sisanya datang sebagai kejutan.',
          'Kejutan itu dibayar dengan lembur, fitur yang dirilis setengah aman, atau kepercayaan yang berkurang. Orang akan mengingat bahwa kamu bilang besok, dan lupa bahwa ukurannya tidak pernah dihitung.') },
      { id: 'ganti', title: 'Ukur dari yang berubah di belakangnya', body:
        p('Pengganti mitos ini cukup sederhana. Hitung apa saja yang keadaannya berbeda setelah fitur itu tayang. Dua sumbu sudah cukup untuk perkiraan awal: panjang pesannya dan banyaknya hal yang ikut berubah.') +
        quad('Panjang pesan dan ukuran pekerjaan', 'Kotak yang disorot paling sering membuat jadwal meleset, karena pesannya menenangkan.',
          ['Pesan pendek', 'Pesan panjang'], ['Banyak yang berubah', 'Sedikit yang berubah'],
          [['Jebakan', '“Bisa bayar pakai cicilan”'], ['Proyek', 'Dokumen ganti sistem gudang'], ['Benar-benar kecil', '“Pesaan” jadi “pesanan”'], ['Kecil yang jelas', 'Penjelasan rinci satu perbaikan']], 0) +
        p('Untuk menemukan posisinya, ajukan empat pertanyaan pada dirimu:') +
        ul('Apakah ada data yang disimpan, dihapus, atau diubah artinya?',
          'Apakah uang, stok, atau kuota ikut bergerak?',
          'Apakah ada bagian lain yang harus bekerja dengan cara berbeda?',
          'Kalau salah, apakah bisa dikembalikan seperti semula?') +
        p('Tiga pertanyaan pertama menjawab “ya” berarti pekerjaannya melebar. Pertanyaan keempat menjawab “tidak” berarti kamu butuh waktu lebih untuk menguji, sependek apa pun kodenya.') },
      { id: 'benar', title: 'Kapan mitos ini ternyata benar', body:
        p('Permintaan pendek memang kecil jika konteksnya sudah dimiliki bersama. Dalam tim yang lama bekerja pada satu produk, “samakan dengan halaman retur” bisa menjadi instruksi yang sangat lengkap: polanya ada, aturannya sudah disepakati, dan akibatnya sudah dikenal.',
          'Perubahan yang berhenti di layar juga cenderung sesuai ukurannya. Mengganti teks, menukar urutan, atau merapikan jarak jarang punya ruang tersembunyi. Tetap ada pengecualian. Mengganti kata “Bayar” menjadi “Pesan” bisa mengubah pemahaman orang tentang kapan uangnya ditarik, jadi baca ulang artinya sebelum merilis.',
          'Kuncinya ada pada pertanyaan ini: apakah pesannya pendek karena sudah disepakati, atau karena belum dibicarakan?',
          'Cara mengeceknya mudah. Minta dua orang menceritakan hasil akhirnya secara terpisah. Kalau ceritanya sama, pesan pendek itu memang sudah cukup.') },
      { id: 'jawab', title: 'Cara menyampaikannya tanpa menggurui', body:
        p('Kamu tidak perlu menjelaskan mitos ini kepada peminta. Cukup pindahkan perhatian dari kalimat ke akibatnya, dengan satu contoh yang ia kenal.') +
        quote('“Di layarnya memang cuma satu pilihan. Yang perlu kita putuskan adalah kejadian setelahnya, misalnya pembeli mengembalikan barang saat cicilannya baru jalan dua bulan. Boleh kita bahas itu dulu sebelum kusebut waktunya?”') +
        p('Balasan seperti itu mengakui bahwa penglihatannya benar, lalu memperlihatkan bagian yang belum terlihat. Orang jarang marah karena sebuah pekerjaan ternyata besar. Mereka kecewa karena mengetahuinya terlambat.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w01-05-balasan-aman-jam-pulang',
    title: 'Menulis Balasan Aman untuk Permintaan di Jam Pulang',
    excerpt: 'Dua kalimat cukup untuk membuat pengirim tenang tanpa menjanjikan hasil. Pelajari susunannya, sesuaikan untuk empat keadaan, lalu simpan templatnya.',
    tags: ['Komunikasi', 'Kebiasaan kerja'],
    lead: 'Lima menit sebelum pulang, kamu tidak perlu solusi. Kamu perlu dua kalimat yang jujur, tertutup rapi, dan membuatmu bisa bekerja dengan tenang besok pagi.',
    sections: [
      { id: 'bentuk', title: 'Bentuk dasarnya', body:
        p('Mulai dari balasan yang sudah jadi, lalu kita bongkar kenapa susunannya begitu.') +
        anatomy('Balasan yang menutup hari dengan rapi', 'Tiga bagian, masing-masing menjawab satu kekhawatiran pengirim.',
          ['Sudah kuterima.', 'Pengirim tahu pesannya dibaca dan tidak perlu mengirim ulang atau menelepon.'],
          ['Besok pagi kulihat dulu dampaknya,', 'Kamu menjanjikan pemeriksaan. Hasil dan tanggal selesai belum disebut.'],
          ['lalu kukabari perkiraannya sebelum jam 10.', 'Ada waktu pasti untuk kabar berikutnya, jadi ia bisa merencanakan harinya.']) +
        p('Bagian ketiga paling sering hilang. “Nanti kukabari” terdengar sama sopannya, tetapi pengirim tidak tahu kapan boleh menagih. Akibatnya ia menagih terlalu cepat, atau diam sambil menganggap semuanya sudah beres.') },
      { id: 'langkah', title: 'Empat langkah menyusunnya', body:
        ol(b('Sebut ulang bendanya.') + ' Tulis “soal tombol Batal di halaman pesanan”, supaya salah paham ketahuan saat itu juga. Ini penting ketika kamu menerima beberapa permintaan dalam satu hari.',
          b('Janjikan tindakan yang ada dalam kendalimu.') + ' Memeriksa, membaca kode, dan bertanya ke gudang bisa kamu janjikan. “Selesai besok” bergantung pada hal yang belum kamu lihat.',
          b('Pasang waktu yang pasti dan longgar.') + ' Kalau kamu biasa mulai jam sembilan dan pemeriksaannya butuh setengah jam, sebut jam sepuluh atau sebelas. Sisakan ruang untuk gangguan pagi.',
          b('Tutup dengan satu pertanyaan, bila perlu.') + ' Pilih yang bisa dijawab singkat malam itu: “Sementara itu, ini untuk pesanan yang sudah dibayar juga?”') },
      { id: 'contoh', title: 'Satu contoh dari awal sampai pagi', body:
        p('Permintaannya: “Tolong tambah tombol Batal di halaman pesanan ya, cuma tombol kok. Besok bisa?” Kamu punya lima menit.') +
        chat('Dari sore sampai kabar pagi', 'Janji kecil di sore hari ditepati lebih awal. Dari situ, permintaan waktu tambahan jadi mudah diterima.',
          { who: 'Kamu, sore', text: 'Sudah kuterima, soal tombol Batal di halaman pesanan. Besok pagi kucek dampaknya, sebelum jam 10 kukabari perkiraannya. Ini termasuk pesanan yang sudah dibayar?', me: true },
          { who: 'Operasional', text: 'Iya, semuanya. Oke kutunggu.' },
          { who: 'Kamu, 09.40', text: 'Sudah kucek. Untuk yang belum dibayar aman dan bisa cepat. Yang sudah dibayar perlu aturan pengembalian dana. Bisa ngobrol 15 menit siang ini?', me: true },
          { who: 'Operasional', text: 'Bisa, jam 1 ya.' }) +
        p('Perhatikan kabar pagi itu. Isinya belum berupa tanggal selesai, tetapi jauh lebih berguna daripada “masih dicek”. Ada bagian yang sudah jelas, bagian yang belum, dan langkah berikutnya.') },
      { id: 'variasi', title: 'Sesuaikan dengan keadaannya', body:
        table(['Keadaan', 'Kalimat yang bisa dipakai'],
          ['Benar-benar kecil', '“Kuperbaiki sekarang, lima menit lagi kukabari.”'],
          ['Ada gangguan yang merugikan', '“Kubuka sekarang. Kabar pertama 15 menit lagi.”'],
          ['Besok kamu libur', '“Aku masuk lagi Senin. Kalau mendesak, tolong ke rekan yang berjaga.”'],
          ['Pengirim mendesak minta tanggal', '“Tanggal yang bisa dipegang baru ada setelah kucek. Besok jam 10 kamu dapat itu.”']) +
        p('Baris kedua mengingatkan bahwa templat ini punya batas. Saat pembeli gagal membayar, menunggu pagi adalah pilihan yang buruk. Nilai dulu akibat menunda semalam, baru pilih kalimatnya.') },
      { id: 'jebakan', title: 'Yang membuat balasan ini gagal', body:
        p('Balasan aman hanya aman kalau kabar berikutnya benar-benar datang. Sekali kamu melewatkan jam sepuluh tanpa suara, kalimat yang sama besok akan dibaca sebagai cara halus untuk menghindar. Kalau pemeriksaannya belum selesai, tetap kirim kabar pada jam yang dijanjikan dan sebutkan apa yang masih kamu cari.',
          'Hindari juga menyelipkan harapan seperti “harusnya sih gampang”. Pengirim akan mengingat tiga kata itu dan melupakan sisanya.') +
        checks('Periksa sebelum menekan kirim',
          'Benda yang diminta sudah kusebut ulang',
          'Tidak ada tanggal selesai yang belum kuperiksa',
          'Ada jam yang jelas untuk kabar berikutnya',
          'Tidak ada kata “gampang”, “bentar”, atau “harusnya”',
          'Pengingat untuk besok pagi sudah kupasang') +
        p('Simpan versimu sendiri di catatan atau fitur balasan cepat. Tulis saat kepalamu segar, supaya di jam pulang kamu tinggal mengganti nama bendanya. Setelah beberapa kali dipakai, baca ulang percakapannya. Kalau pengirim masih sering bertanya “jadi kapan?”, waktu kabarmu belum cukup jelas.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w01-06-cuma-versi-kantormu',
    title: 'Membedah “Cuma” Versi Kantormu Sendiri',
    excerpt: 'Pilih satu permintaan “cuma” yang paling kamu ingat, lalu telusuri dengan lima pertanyaan. Jawabannya menunjukkan pola yang bisa kamu perbaiki pada permintaan berikutnya.',
    tags: ['Refleksi', 'Estimasi'],
    lead: '“Cuma ganti warna.” “Cuma tambah satu kolom.” “Cuma dipindah ke atas.” Satu di antaranya mungkin langsung mengingatkanmu pada sebuah pekan yang panjang.',
    sections: [
      { id: 'pilih', title: 'Pilih satu yang masih terasa', body:
        p('Ambil kertas atau buka catatan kosong. Tulis satu permintaan “cuma” yang benar-benar pernah kamu kerjakan, sebisa mungkin dengan kata-kata aslinya. Pilih yang ceritanya masih kamu ingat, termasuk bagian yang membuatmu kesal.',
          'Di bawahnya, tulis dua hal: berapa lama yang kamu bayangkan waktu itu, dan berapa lama kenyataannya. Kira-kira saja sudah cukup. Kalau tidak ada angkanya, tulis “jauh lebih lama” atau “kurang lebih sama”.',
          'Latihan ini tidak mencari siapa yang salah. Kamu sedang mencari titik ketika informasi yang dibutuhkan sebenarnya sudah bisa didapat.') },
      { id: 'jejak', title: 'Pertanyaan pertama: di mana ia melebar?', body:
        p('Hampir setiap “cuma” yang membengkak punya satu momen ketika ukurannya berubah. Coba cari momen itu di ceritamu. Beberapa contoh untuk memancing ingatan:') +
        vs('“Cuma” dan ruang di belakangnya', 'Yang diucapkan', 'Tempat ia melebar',
          ['Cuma ganti warna', 'Warna itu dipakai juga untuk tanda peringatan'],
          ['Cuma tambah satu kolom', 'Data lama tidak punya isi untuk kolom itu'],
          ['Cuma dipindah ke atas', 'Di ponsel, tombol lain jadi terdorong keluar layar'],
          ['Cuma ekspor ke Excel', 'Ada data pribadi yang tidak boleh ikut keluar']) +
        p('Kalau ia melebar saat kamu ' + b('mengerjakan') + ', kemungkinan ada bagian sistem yang belum kamu kenal. Kalau ia melebar saat ' + b('ditunjukkan ke peminta') + ', berarti gambaran kalian sejak awal berbeda. Kalau ia melebar ' + b('setelah dirilis') + ', ada pemakai atau keadaan yang tidak ikut dibicarakan.') },
      { id: 'tahu', title: 'Pertanyaan kedua: siapa yang sudah tahu?', body:
        p('Informasi yang mengejutkanmu waktu itu sering sudah dimiliki seseorang. Mungkin orang gudang, staf keuangan, atau rekan yang menulis kodenya dua tahun lalu. Tulis siapa orangnya.',
          'Jika kamu menemukan satu nama, perbaikannya cukup murah: orang itu perlu disapa lebih awal pada permintaan serupa. Jika kamu tidak menemukan siapa pun, kejutannya memang baru bagi semua orang. Untuk kasus seperti itu, yang membantu adalah percobaan kecil sebelum memberi tanggal.',
          'Ada kemungkinan ketiga yang agak tidak nyaman: orang yang sudah tahu adalah kamu sendiri. Kamu sempat ragu, lalu tidak mengatakannya. Tulis juga apa yang menahanmu.') },
      { id: 'jawabanmu', title: 'Pertanyaan ketiga: apa jawaban pertamamu?', body:
        p('Ingat kembali kata yang kamu pakai saat permintaan itu datang. Jawaban pertama biasanya lebih jujur tentang kebiasaanmu daripada tentang pekerjaannya.') +
        table(['Kalau jawabanmu…', 'Mungkin artinya'],
          ['“Siap, bisa”', 'Kamu cepat menolong dan jarang menyisakan ruang untuk memeriksa'],
          ['“Harusnya gampang”', 'Kamu mengukur dari pengalaman mirip, belum dari kasusnya'],
          ['Diam, langsung dikerjakan', 'Kejutan hanya kamu yang tahu, sampai terlambat'],
          ['“Kucek dulu”, lalu lupa', 'Niatnya tepat, penutupnya yang hilang']) +
        p('Tidak ada baris yang buruk sepenuhnya. Masing-masing punya kekuatan yang bisa dipertahankan sambil menambal bagian yang bocor.') },
      { id: 'balik', title: 'Pertanyaan keempat: kapan kamu yang berkata “cuma”?', body:
        p('Sekarang balik posisinya. Kapan terakhir kali kamu meminta sesuatu kepada orang lain dengan kata itu? “Cuma review sebentar.” “Cuma minta akses.” “Cuma geser jadwal satu jam.”',
          'Kebanyakan dari kita mengucapkannya untuk bersikap sopan, supaya permintaan tidak terasa membebani. Mengingat hal itu membuatmu lebih mudah berprasangka baik saat menerima “cuma” berikutnya. Orang di seberang sana mungkin sedang berusaha sopan juga.',
          'Kalau kamu tidak ingat pernah mengatakannya, tanyakan pada rekan terdekat. Jawabannya bisa mengejutkan.') },
      { id: 'langkah', title: 'Tutup dengan satu perubahan', body:
        p('Baca lagi catatanmu, lalu pilih satu perubahan saja. Terlalu banyak tekad akan hilang dalam beberapa hari. Contohnya:') +
        ul('Kalau ia melebar di sistem: buka kodenya lima belas menit sebelum menyebut waktu.',
          'Kalau ia melebar di gambaran: kirim sketsa kasar dan minta peminta mengoreksinya.',
          'Kalau ia melebar setelah rilis: ajak bicara satu orang yang pekerjaannya ikut berubah.',
          'Kalau kamu menahan keraguan: ucapkan sebagai pertanyaan, misalnya “apa ini juga berlaku untuk pesanan lama?”') +
        p('Tulis perubahan itu di tempat yang kamu lihat saat membalas pesan. Permintaan “cuma” berikutnya akan datang, dan catatan kecil itu memberimu jeda yang dulu tidak ada.') },
    ],
  },
];
