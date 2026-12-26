import { p, ul, ol, b, c, pre, h3, quote, table, vs, checks, story, chat, screens, dots, halve, fig, row, node, arr, loop } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w02-13-perjalanan-satu-sentuhan',
    title: 'Perjalanan Satu Sentuhan sampai ke Basis Data',
    excerpt: 'Dari jempol ke basis data, lalu pulang lagi ke layar. Ikuti setiap tahapnya dan lihat kenapa dua kegagalan yang berbeda tampak sama persis di HP.',
    tags: ['Dasar sistem', 'Jaringan'],
    lead: 'Antara jempol yang turun dan tulisan “Kursi 4B milikmu”, ada perjalanan pergi dan perjalanan pulang. Kebanyakan orang, termasuk pembuat aplikasinya, hanya membayangkan yang pertama.',
    sections: [
      { id: 'berangkat', title: 'Ikuti sentuhannya', body:
        p('Kamu memesan kursi travel antarkota. Kursi 4B dipilih, tombol Pesan ditekan. Dalam waktu yang sering lebih singkat dari satu kedipan panjang, serangkaian serah terima terjadi.') +
        story('Dari jempol sampai layar berubah', 'Setiap titik adalah serah terima, dan setiap serah terima bisa gagal.',
          { at: 'HP', title: 'Sentuhan diterima', text: 'Sistem HP memberi tahu aplikasi bahwa tombol Pesan ditekan.' },
          { at: 'HP', title: 'Isian diperiksa', text: 'Nama penumpang ada? Tanggalnya belum lewat? Kalau kurang, berhenti di sini.' },
          { at: 'Jaringan', title: 'Permintaan berangkat', text: 'Lewat Wi-Fi atau menara seluler, melintasi beberapa jaringan.' },
          { at: 'Server', title: 'Diterima dan dinilai', text: 'Siapa kamu, boleh memesan atau tidak, kursinya masih ada atau tidak.' },
          { at: 'Basis data', title: 'Kursi dicatat', text: 'Mulai titik ini, dunia sudah berubah bagi penumpang lain.', tag: 'titik balik' },
          { at: 'Jaringan', title: 'Jawaban pulang', text: 'Melewati perjalanan yang sama rapuhnya dengan saat berangkat.' },
          { at: 'HP', title: 'Layar berubah', text: 'Barulah kamu tahu hasilnya.', mood: 'up' }) },
      { id: 'balik', title: 'Titik balik yang tidak terlihat', body:
        p('Titik kelima layak mendapat perhatian khusus. Sebelum kursi dicatat, setiap kegagalan bisa dianggap tidak pernah terjadi. Kursi 4B masih kosong dan kamu bebas mengulang.',
          'Sesudahnya, keadaan berbeda. Kursi 4B sudah milikmu, entah kamu mengetahuinya atau tidak. Kalau sesuatu putus setelah titik ini, ' + b('hasilnya sudah ada tetapi kabarnya belum') + '.',
          'Banyak kekacauan berawal dari memperlakukan kedua wilayah itu dengan cara yang sama. Aplikasi menampilkan “gagal”, padahal yang gagal hanya pengiriman kabarnya.') },
      { id: 'kembar', title: 'Dua kegagalan yang tampak kembar', body:
        p('Bayangkan kamu menekan Pesan di dalam bus yang baru masuk terowongan. Ada dua kemungkinan yang dari kursimu terlihat identik.') +
        fig('Putus di jalan pergi', 'Server tidak pernah mendengar. Kursi masih kosong.',
          row(node('HP', 'menunggu'), arr('putus'), node('Server', 'tidak tahu apa-apa'), arr(), node('Basis data', 'tidak berubah')))
        + fig('Putus di jalan pulang', 'Semua tugas sudah selesai, kecuali memberi tahu kamu.',
          row(node('HP', 'menunggu'), arr(), node('Server', 'sudah menjawab'), arr(), node('Basis data', 'kursi 4B terisi', true)), loop('jawaban hilang di jalan pulang')) +
        p('Di kotak HP, tulisannya sama: menunggu. Tidak ada kode secerdas apa pun di dalam HP yang bisa membedakan keduanya hanya dengan memandangi kesunyian itu. Satu-satunya cara adalah bertanya lagi kepada pihak yang menyimpan catatan.') },
      { id: 'rancang', title: 'Apa artinya bagi rancanganmu', body:
        p('Begitu jalan pulang masuk ke dalam gambaranmu, beberapa keputusan menjadi lebih jelas:') +
        ul(b('Sediakan tempat untuk memeriksa.') + ' Halaman Pesanan Saya mengambil keadaan terbaru dari server, jadi ia bisa menjawab hal yang tidak bisa dijawab layar pemesanan.',
          b('Tulis pesan sesuai yang kamu tahu.') + ' Tidak ada jawaban berarti belum pasti. Kata “gagal” disimpan untuk penolakan yang benar-benar datang dari server.',
          b('Catat di kedua ujung.') + ' Waktu permintaan berangkat di HP dan waktu diterimanya di server, kalau disandingkan, memperlihatkan perjalanan mana yang bermasalah.',
          b('Periksa ulang saat aplikasi dibuka lagi.') + ' Orang yang menutup aplikasi di terowongan akan membukanya kembali di ujung jalan.') },
      { id: 'sederhana', title: 'Yang disederhanakan dari peta ini', body:
        p('Peta tujuh titik ini sengaja dibuat ringkas. Sistem sungguhan bisa punya penyimpanan sementara, antrean pekerjaan, penyedia pembayaran, dan beberapa server di antaranya. Sebagian aplikasi menyimpan perubahan di HP dulu, lalu mengirimkannya belakangan, sehingga layar berubah sebelum server tahu apa-apa.',
          'Bentuk dasarnya tetap sama walaupun kotaknya bertambah. Setiap kali satu bagian meminta sesuatu kepada bagian lain lewat jaringan, ada pergi dan ada pulang. Server travel yang memanggil penyedia pembayaran mengalami kebingungan yang sama denganmu di dalam terowongan.',
          'Tidak semua tombol membutuhkan pemikiran sejauh ini. Tombol yang hanya menampilkan jadwal keberangkatan tidak punya titik balik, jadi kehilangan jawabannya cukup diatasi dengan memuat ulang.') },
      { id: 'coba', title: 'Lihat sendiri dalam lima menit', body:
        p('Buka situs apa saja di peramban komputer, nyalakan alat pengembang, lalu pilih panel jaringan. Tekan satu tombol dan perhatikan barisnya. Di sana ada waktu berangkat, lama menunggu, status, dan isi jawaban. Perjalanan yang selama ini kamu bayangkan ternyata meninggalkan jejak.',
          'Setelah itu, ubah pengaturan kecepatan menjadi lambat dan ulangi. Jarak antara sentuhan dan perubahan layar yang tadinya tak terasa kini cukup panjang untuk diisi rasa ragu. Di jarak itulah pengguna travelmu duduk, memegang HP, bertanya-tanya apakah kursi 4B miliknya.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w02-14-panah-yang-lupa-digambar',
    title: 'Empat Kotak, Tiga Panah, dan Satu yang Lupa Digambar',
    excerpt: 'Diagrammu rapi, semua panahnya mengarah ke kanan, dan rekan-rekan mengangguk. Kenali momen ketika gambar yang meyakinkan justru menyembunyikan lubang.',
    tags: ['Diagram', 'Rancangan'],
    lead: 'Spidol sudah ditutup dan semua orang mengangguk. Gambar di papan tulis terlihat selesai. Hanya ada satu orang yang masih menatapnya sambil memiringkan kepala.',
    sections: [
      { id: 'papan', title: 'Di depan papan tulis', body:
        p('Kamu sedang menjelaskan fitur donasi untuk sebuah yayasan. Empat kotak berjajar: layar, jaringan, server, basis data. Tiga panah menghubungkannya dari kiri ke kanan. Donatur mengisi jumlah, menekan Kirim, lalu donasinya tersimpan. Bersih sekali.') +
        fig('Gambar yang membuat semua orang mengangguk', 'Semua yang digambar benar. Yang belum digambar tidak menarik perhatian siapa pun.',
          row(node('Layar'), arr(), node('Jaringan'), arr(), node('Server'), arr(), node('Basis data'))) +
        p('Lalu seseorang bertanya dengan nada ringan, “Donaturnya tahu berhasil dari mana?” Kamu menunjuk kotak paling kiri. “Ya, muncul di sini.” Tanganmu mencari panah yang menuju ke sana, dan tidak menemukannya.',
          'Ruangan masih santai. Beberapa orang sudah menutup laptop. Kamu punya pilihan: menjawab “nanti kuurus”, atau membuka lagi tutup spidolnya.') },
      { id: 'terjadi', title: 'Kenapa panah itu bisa hilang', body:
        p('Kamu tidak lupa bahwa server menjawab. Kalau ditanya langsung, kamu pasti tahu. Yang terjadi, gambar mengikuti cara kita bercerita. Cerita tentang fitur berhenti ketika tujuannya tercapai, dan tujuan donasi terasa tercapai saat datanya tersimpan.',
          'Arah kiri ke kanan ikut membantu kelalaian itu. Mata membaca sampai ujung kanan, menemukan akhir, lalu merasa puas. Tidak ada ruang kosong yang mengganggu.',
          'Karena panah pulang tidak digambar, tidak ada yang bertanya apa jadinya kalau panah itu putus. Kelalaian kecil di papan berubah menjadi keadaan yang tidak punya layar, tidak punya teks, dan tidak punya penanggung jawab.',
          'Orang lain di ruangan ikut mengisi kekosongan itu dalam hati. Desainer mengira kamu sudah memikirkannya, kamu mengira desainer yang akan menggambarnya, dan bendahara mengira semua orang tahu bahwa donasi ganda itu merepotkan. Anggukan tadi ternyata persetujuan untuk tiga gambar yang berbeda.') },
      { id: 'tanda', title: 'Tanda bahwa diagrammu berhenti terlalu cepat', body:
        ul('Semua panah menuju arah yang sama.',
          'Kotak terakhir adalah basis data, dan tidak ada orang di dalam gambar.',
          'Tidak ada satu pun panah yang diberi keterangan isinya.',
          'Kamu menjelaskan bagian akhir dengan kata “nah, terus muncul deh”.',
          'Diskusi selesai tanpa ada yang menyebut kata “kalau”.') +
        p('Butir keempat mudah kamu tangkap dari mulutmu sendiri. Kata-kata seperti “terus muncul” dan “otomatis” sering menutupi langkah yang belum punya pemilik.') },
      { id: 'sepuluh', title: 'Sepuluh menit sebelum papan dihapus', body:
        p('Kamu belum perlu merancang ulang apa pun. Pakai sisa waktu selagi semua orang masih di ruangan.') +
        story('Menyelamatkan diagram yang terlalu rapi', 'Menitnya contoh. Pertanyaan di menit keempat adalah intinya.',
          { at: 'Menit 0–2', title: 'Tambahkan orangnya', text: 'Gambar donatur di sebelah kiri layar. Alur dimulai dan berakhir padanya.' },
          { at: 'Menit 2–4', title: 'Tarik panah pulang', text: 'Dari basis data ke server, ke jaringan, ke layar, ke donatur. Pakai warna lain.' },
          { at: 'Menit 4–7', title: 'Silang satu panah pulang', text: 'Tanyakan: donatur melihat apa sekarang? Uangnya sudah berpindah belum?', tag: 'biarkan hening' },
          { at: 'Menit 7–9', title: 'Tulis pertanyaan terbuka', text: 'Tiga paling banyak, masing-masing dengan satu nama.' },
          { at: 'Menit 10', title: 'Foto papannya', text: 'Simpan bersama tiketnya, termasuk coretannya.', mood: 'up' }) +
        p('Menit keempat sering menghasilkan keheningan yang canggung. Tahan keinginan untuk mengisinya. Keheningan itu berarti pertanyaannya mengenai tempat yang memang belum dipikirkan.') },
      { id: 'temuan', title: 'Yang biasanya muncul', body:
        chat('Setelah satu panah disilang', 'Tiga peran, tiga lubang yang berbeda dari satu garis yang putus.',
          { who: 'Bendahara', text: 'Kalau donatur mengira gagal lalu kirim lagi, laporanku jadi dobel.' },
          { who: 'Desainer', text: 'Aku belum bikin layar untuk keadaan itu.' },
          { who: 'Kamu', text: 'Dan aku belum tahu cara mengecek apakah donasinya sudah masuk. Kucatat dulu.', me: true }) +
        p('Tidak ada yang perlu diputuskan saat itu juga. Yang berharga, ketiga lubang itu ketahuan ketika biayanya masih seharga tinta spidol. Keputusan rincinya bisa menyusul setelah tiap orang memikirkan bagiannya.') },
      { id: 'batas', title: 'Kapan gambar satu arah sudah cukup', body:
        p('Kalau tujuannya memperkenalkan sistem kepada orang baru, diagram satu arah tidak masalah. Panah pulang di setiap sambungan malah membuatnya kusut. Hal yang sama berlaku untuk alur yang memang tidak menunggu jawaban, misalnya pencatatan kunjungan halaman.',
          'Beri saja judul yang jujur, contohnya “Gambaran umum, belum termasuk kegagalan”. Dengan begitu pembacanya tahu bahwa gambar itu belum bisa dijadikan dasar menulis kode.',
          'Untuk donasi tadi, uang orang sedang bergerak. Panah pulangnya pantas mendapat tinta. Donatur yang baik hati juga berhak tahu bahwa kebaikannya sudah sampai.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w02-15-setiap-permintaan-punya-pulang',
    title: 'Setiap Permintaan Punya Jalan Pulang',
    excerpt: 'Balasan yang tidak datang tidak memberi tahu apa yang hilang: suratnya atau jawabannya. Pahami ketidakpastian ini dan cara hidup bersamanya di aplikasi.',
    tags: ['Jaringan', 'Dasar sistem'],
    lead: 'Kamu mengirim surat untuk memesan dua karung beras kepada paman di kampung. Tiga minggu tidak ada balasan. Berasnya sedang di jalan, atau suratmu tidak pernah sampai?',
    sections: [
      { id: 'surat', title: 'Teka-teki surat yang tidak dibalas', body:
        p('Pikirkan apa yang benar-benar kamu ketahui. Kamu tahu suratnya sudah diposkan. Kamu tahu balasannya belum datang. Di antara dua fakta itu terbentang beberapa cerita yang semuanya masuk akal.') +
        table(['Yang terjadi', 'Keadaan berasnya', 'Yang kamu lihat'],
          ['Suratmu hilang', 'Belum disiapkan', 'Tidak ada balasan'],
          ['Surat sampai, paman sedang sibuk', 'Sedang disiapkan', 'Tidak ada balasan'],
          ['Beras dikirim, surat balasannya hilang', 'Dalam perjalanan', 'Tidak ada balasan']) +
        p('Kolom paling kanan isinya sama. Di situlah inti persoalannya: ' + b('pengirim tidak bisa membedakan permintaan yang hilang dari jawaban yang hilang, hanya dengan menunggu') + '. Menunggu lebih lama menambah curiga, tetapi tidak menambah bukti.') },
      { id: 'aplikasi', title: 'Kenapa aplikasi mewarisi teka-teki ini', body:
        p('Permintaan lewat jaringan bekerja seperti surat. HP menitipkan pesan, lalu menunggu pesan lain datang dari arah berlawanan. Kedua perjalanan memakai jalur yang sama-sama bisa terganggu.',
          'Kamu mungkin mendengar bahwa protokol jaringan sudah mengurus pengiriman ulang. Itu benar untuk potongan data selama sambungannya masih hidup. TCP, misalnya, mengirim ulang potongan yang hilang. Namun ketika sambungannya sendiri putus, protokol itu hanya bisa mengatakan bahwa hubungan terhenti. Ia tidak tahu apakah server sempat menyimpan pesananmu.',
          'Ilmu komputer punya cerita klasik tentang ini, yaitu ' + b('masalah dua jenderal') + '. Dua pasukan harus sepakat soal waktu menyerang lewat kurir yang bisa tertangkap di jalan. Setiap konfirmasi butuh konfirmasi lagi, dan tidak ada jumlah kurir yang membuat keduanya benar-benar yakin. Kabar baiknya, aplikasi sehari-hari jarang butuh keyakinan sempurna. Ia butuh cara aman untuk bertindak saat ragu.') },
      { id: 'hidup', title: 'Tiga cara hidup dengan keraguan', body:
        p('Kembali ke beras. Apa pilihanmu ketika balasan tidak datang?') +
        h3('Bertanya tentang keadaan') + p('Tulis surat baru: “Apakah pesanan berasku sudah dikirim?” Pertanyaan ini aman diulang berapa kali pun, karena hanya meminta kabar. Di aplikasi, inilah halaman riwayat atau pemeriksaan status.') +
        h3('Mengulang dengan tanda pengenal') + p('Tulis lagi pesanannya dengan catatan bahwa ini pesanan yang sama dengan surat tanggal 3. Paman yang teliti tidak akan mengirim empat karung. Syaratnya, penerima mau mencatat tanda itu.') +
        h3('Berhenti dan menerima risikonya') + p('Untuk sesuatu yang kecil, seperti menandai artikel sebagai favorit, kamu boleh membiarkannya. Kalau hilang, orang bisa menekan lagi dan tidak ada yang rugi.') +
        dots('Kapan cara itu terasa pas', 'Gambaran untuk membandingkan, tanpa pengukuran.',
          ['Bertanya: pesanan, saldo', 5, 'Hampir selalu aman menjadi langkah pertama.'],
          ['Mengulang bertanda: pembayaran', 4, 'Kuat, asal kedua pihak sepakat soal tandanya.'],
          ['Membiarkan: tanda suka', 3, 'Cukup kalau akibatnya kecil.']) },
      { id: 'gudang', title: 'Contoh lain: gudang dan sopir', body:
        p('Kepala gudang menelepon sopir untuk mengambil barang di cabang utara, lalu sambungan terputus di tengah kalimat. Kalau ia langsung menugaskan sopir kedua, mungkin dua truk tiba di cabang yang sama. Kalau ia diam saja, mungkin tidak ada yang berangkat.',
          'Gudang yang rapi punya kebiasaan: tugas ditulis di papan bersama dengan nomor, dan sopir menandainya ketika berangkat. Saat telepon terputus, kepala gudang melihat papan. Papan itu berperan sebagai ' + b('sumber kebenaran') + ', tempat keadaan bisa diperiksa tanpa bergantung pada satu sambungan yang rapuh.') },
      { id: 'batas', title: 'Di mana perumpamaan ini berhenti', body:
        p('Surat membantu membayangkan ketidakpastian, tetapi ada bagian yang tidak cocok. Surat biasanya tidak tiba dua kali, sedangkan permintaan di jaringan bisa terkirim ulang oleh pustaka atau perantara tanpa kamu minta. Balasan surat butuh berhari-hari, sedangkan kabar dari server umumnya datang dalam hitungan detik sehingga orang lebih cepat curiga.',
          'Ada juga aliran yang memang tidak meminta balasan, seperti pengiriman statistik pemakaian. Memaksakan jalan pulang untuk semuanya menambah beban tanpa manfaat.') },
      { id: 'bawa', title: 'Pertanyaan yang bisa kamu bawa', body:
        p('Setiap kali menulis kode yang mengirim sesuatu ke tempat lain, tanyakan: “Kalau balasannya tidak datang, siapa yang bisa kutanya?”') +
        quote('Kalau jawabannya “tidak ada”, kamu belum punya papan di gudangmu. Buat itu dulu sebelum memperindah layarnya.') +
        p('Pertanyaan itu murah dan bisa diajukan jauh sebelum sinyal siapa pun melemah. Paman di kampung mungkin sudah mengirim berasnya. Yang kamu butuhkan hanyalah cara menanyakan kabar tanpa tidak sengaja memesan dua karung lagi.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w02-16-timeout-bukan-gagal',
    title: 'Mitos: Timeout Artinya Permintaan Gagal',
    excerpt: 'Timeout hanya mencatat bahwa aplikasi berhenti menunggu. Apa yang terjadi di server tetap belum diketahui, dan teks di layarmu harus mengakuinya.',
    tags: ['Jaringan', 'Penanganan error'],
    lead: 'Pukul 23.50 seseorang membeli token listrik karena meterannya sudah berbunyi. Tiga puluh detik kemudian layar menulis “Pembelian gagal”. Dari mana layar itu tahu?',
    sections: [
      { id: 'asal', title: 'Kata yang salah paham sejak lahir', body:
        p('Ia tidak tahu. Yang terjadi, aplikasi menyetel penghitung waktu tiga puluh detik, penghitungnya habis, lalu kode melempar kesalahan bernama timeout. Seseorang kemudian memetakan semua kesalahan menjadi satu kalimat: pembelian gagal.',
          'Mitosnya mudah dipercaya karena bentuknya di dalam kode memang sama. Timeout masuk ke blok penangkap error, berdampingan dengan penolakan dan alamat yang salah. Kalau wadahnya sama, wajar kamu mengira artinya sama.',
          'Terjemahan yang lebih setia untuk timeout adalah: ' + b('“aku berhenti menunggu.”') + ' Itu pernyataan tentang kesabaran aplikasimu. Tentang nasib token listriknya, ia belum mengatakan apa pun.') },
      { id: 'tiga', title: 'Tiga keadaan di balik satu timeout', body:
        p('Pada detik ketiga puluh, server bisa berada di salah satu dari keadaan ini:') +
        table(['Keadaan server', 'Token listrik', 'Kalau pembeli mengulang'],
          ['Belum pernah menerima', 'Belum dibuat', 'Aman'],
          ['Masih mengerjakan', 'Sebentar lagi jadi', 'Bisa menjadi dua'],
          ['Sudah selesai, jawabannya terlambat', 'Sudah jadi, uang terpakai', 'Hampir pasti dua']) +
        p('Baris kedua sering mengejutkan. Berhentinya aplikasi menunggu umumnya tidak menghentikan pekerjaan di server. Memutus sambungan mirip menutup telepon: juru masak di seberang tetap menggoreng pesananmu, kecuali ada mekanisme khusus yang memintanya berhenti.') },
      { id: 'biaya', title: 'Siapa yang menanggung tebakan itu', body:
        p('Pembeli membaca “gagal”, lalu membeli lagi. Beberapa menit kemudian dua token masuk. Ia menghubungi layanan pelanggan untuk membatalkan satu, sementara token yang sudah terbit sering tidak mudah ditarik.',
          'Yang tidak membeli lagi pun dirugikan. Ia percaya transaksinya batal, tidur dalam gelap, dan baru tahu besok bahwa tokennya sudah ada di riwayat sejak semalam. Dua orang dengan pilihan berlawanan, dan keduanya dirugikan oleh satu kata yang ditulis terlalu yakin.',
          'Timmu ikut membayar. Laporan “gagal tapi saldo terpotong” sulit ditelusuri karena layar dan data bercerita dengan akhir yang berbeda, dan petugas layanan harus menebak mana yang benar.') },
      { id: 'tulis', title: 'Menulis yang kamu tahu saja', body:
        screens('Layar yang jujur soal ketidakpastian', 'Teksnya contoh. Tombol utamanya selalu menuju kepastian.',
          { name: 'Menunggu', state: 'loading', text: 'Memproses pembelian…' },
          { name: 'Lewat batas', state: 'error', text: 'Belum ada kepastian', button: 'Cek status' },
          { name: 'Setelah dicek', state: 'ok', text: 'Token sudah terbit', button: 'Lihat token' }) +
        p('Agar kalimatnya bisa berbeda, kodenya harus membedakan lebih dulu. Bentuk sederhananya kira-kira begini:') +
        pre('catch (e) {\n  if (e instanceof DitolakServer) {\n    tampilkan("Gagal: " + e.alasan)\n  } else {\n    // timeout atau putus: belum pasti\n    tampilkan("Belum ada kepastian")\n    cekStatus(nomorPembelian)\n  }\n}') +
        p('Nama fungsinya hanya contoh. Pembagiannya yang penting: ada kesalahan yang membawa keputusan server, dan ada kesalahan yang hanya mengabarkan bahwa kabar tidak datang. Cabang kedua butuh nomor yang sudah dimiliki aplikasi sebelum permintaan berangkat, supaya ada yang bisa ditanyakan.') },
      { id: 'angka', title: 'Memperpanjang batas tunggu bukan obatnya', body:
        p('Reaksi yang umum adalah menaikkan batas dari tiga puluh detik menjadi dua menit. Timeout memang berkurang, tetapi maknanya tidak berubah. Kamu hanya memindahkan keraguan ke detik yang lebih jauh, sambil membiarkan orang memandangi lingkaran berputar.',
          'Batas yang terlalu pendek juga buruk, karena permintaan yang sebenarnya sehat ikut dipotong. Pilih angka dengan melihat berapa lama permintaan itu biasanya selesai, beri kelonggaran, lalu siapkan jawaban yang baik untuk saat batasnya terlewati.') +
        vs('Memperlakukan batas tunggu', 'Kebiasaan lama', 'Lebih aman',
          ['Satu angka untuk semua', 'Disesuaikan dengan pekerjaannya'],
          ['Lewat batas berarti gagal', 'Lewat batas berarti periksa'],
          ['Pengulangan otomatis untuk apa saja', 'Pengulangan untuk yang aman diulang']) },
      { id: 'benar', title: 'Kapan timeout boleh dianggap gagal', body:
        p('Untuk permintaan yang hanya membaca, bedanya tidak penting. Daftar harga token yang tidak kunjung datang boleh ditulis “Gagal memuat”, karena tidak ada yang berubah dan memuat ulang selalu aman.',
          'Ada juga jenis timeout yang lebih mudah ditafsirkan. Kalau batasnya terlewati ketika ' + b('membangun sambungan') + ', permintaan biasanya belum sempat dikirim. Banyak pustaka memisahkan ' + c('connect timeout') + ' dari ' + c('read timeout') + '. Yang kedua inilah yang penuh teka-teki.',
          'Sistem yang punya kesepakatan tegas juga boleh lebih yakin. Bila server berjanji membatalkan apa pun yang melewati tenggat tertentu, dan janji itu sudah diuji, layar boleh menulis gagal setelah tenggatnya lewat. Tanpa kesepakatan seperti itu, tulislah yang jujur: kami belum menerima kepastian. Orang yang duduk dalam gelap lebih terbantu oleh kejujuran itu daripada oleh kepastian yang dikarang.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w02-17-tujuh-perhentian',
    title: 'Melacak Tombol Macet lewat Tujuh Perhentian',
    excerpt: 'Cari perhentian terakhir yang terbukti berhasil, dan masalahnya ada tepat sesudahnya. Metode urut ini dilengkapi contoh ojek online dan daftar periksa.',
    tags: ['Debugging', 'Dasar sistem'],
    lead: 'Penumpang yang hilang di jalur kereta dicari dari stasiun terakhir tempat ia terlihat. Tombol yang tidak jalan bisa dicari dengan cara yang persis sama.',
    sections: [
      { id: 'daftar', title: 'Kenali perhentiannya dulu', body:
        p('Satu sentuhan melewati tujuh perhentian. Di tiap perhentian ada bukti yang bisa kamu lihat, asalkan tahu tempatnya.') +
        table(['Perhentian', 'Bukti bahwa ia terlewati'],
          ['1. Sentuhan diterima', 'Tombol berubah warna, atau log di awal penangan tombol'],
          ['2. Isian lolos', 'Tidak ada pesan isian, kode melewati pemeriksaan'],
          ['3. Permintaan berangkat', 'Baris baru di panel jaringan'],
          ['4. Server menerima', 'Catatan akses pada jam itu'],
          ['5. Data tersimpan', 'Baris baru atau berubah di basis data'],
          ['6. Jawaban sampai', 'Status dan isi terlihat di panel jaringan'],
          ['7. Layar berubah', 'Yang dilihat pengguna']) +
        p('Aturannya satu: ' + b('cari perhentian terakhir yang punya bukti') + '. Masalahnya berada di antara perhentian itu dan perhentian berikutnya. Semua yang ada sebelum titik itu boleh kamu tinggalkan.') },
      { id: 'aturan', title: 'Bukti, dan yang hanya terasa seperti bukti', body:
        p('“Seharusnya sampai” tidak dihitung. “Kodenya sudah benar” juga tidak. Bukti adalah sesuatu yang bisa kamu tunjukkan kepada orang lain: baris log, baris data, atau status jawaban dari kejadian yang sedang kamu lacak.',
          'Pastikan juga buktinya berasal dari kejadian yang sama. Permintaan milikmu sendiri lima menit kemudian tidak membuktikan apa pun tentang permintaan pelapor. Cocokkan akun dan jamnya.') },
      { id: 'contoh', title: 'Contoh lengkap: tombol Terima Order', body:
        p('Seorang pengemudi ojek online melapor: tombol Terima Order ditekan, layarnya tetap di tampilan order masuk. Pelanggan menunggu di pinggir jalan. Kamu punya akses ke HP uji, panel jaringan, dan catatan server.',
          'Kamu bisa memeriksa dari nomor satu, tetapi lebih cepat kalau mulai dari tengah. Setiap jawaban membuang sekitar separuh perhentian.') +
        halve('Perhentian yang masih dicurigai', 'Contoh satu pelacakan. Angkanya jumlah perhentian yang tersisa.',
          [7, 'Belum ada bukti apa pun'], [3, 'Server menerima? Ada catatan pukul 17.08'], [2, 'Data tersimpan? Status order “diterima”'], [1, 'Jawaban sampai? Ya, status 200 di HP uji']) +
        p('Tinggal perhentian ketujuh. Server sudah menjawab, HP sudah menerima, layar tidak bergerak. Kamu membuka isi jawabannya:') +
        pre('{ "status": "ACCEPTED_PRIORITY", "order": 5521 }') +
        p('Kode layar hanya mengenal ' + c('ACCEPTED') + '. Nilai baru untuk order prioritas jatuh ke cabang yang tidak melakukan apa-apa. Pengemudi itu sudah resmi menerima order, dan hanya layarnya yang belum tahu.',
          'Tanpa pelacakan, laporan ini mudah berubah menjadi “sinyal pengemudi jelek” atau “servernya lambat”. Kedua dugaan gugur pada pemeriksaan kedua.',
          'Perhatikan juga bahwa kamu tidak pernah membuka kode pemeriksaan isian atau pengaturan jaringan. Keduanya sudah terbukti terlewati, jadi membacanya hanya akan menghabiskan waktu pelanggan yang masih berdiri di pinggir jalan.') },
      { id: 'beres', title: 'Memperbaiki dan menutup lubangnya', body:
        ol('Tangani dulu order yang sedang berjalan: beri tahu pengemudi bahwa ordernya sudah diterima.',
          'Tambahkan nilai baru itu ke kode layar.',
          'Buat cabang untuk nilai yang belum dikenal: tampilkan pesan dan ambil ulang keadaan order dari server.',
          'Catat setiap kali cabang itu terpakai, supaya nilai asing berikutnya ketahuan sebelum ada laporan.') +
        p('Langkah ketiga mencegah kejadian serupa. Perhentian ketujuh sering dilupakan karena letaknya di kode kita sendiri, setelah semua bagian yang terasa sulit berhasil dilewati.') },
      { id: 'buntu', title: 'Kalau ada perhentian yang gelap', body:
        ul(b('Tidak punya akses ke server.') + ' Kerjakan perhentian satu sampai tiga dan enam sampai tujuh dari sisi HP, lalu kirim jam dan akunnya kepada orang yang punya akses.',
          b('Tidak ada log di sana.') + ' Tambahkan sementara, rilis ke lingkungan uji, dan ulangi. Perhentian yang gelap adalah temuan tersendiri.',
          b('Tidak bisa diulang.') + ' Kumpulkan dua atau tiga kejadian, lalu cari perhentian terakhir yang sama di semuanya.',
          b('Datanya disimpan lewat antrean.') + ' Tambahkan satu perhentian antara empat dan lima. Server bisa menjawab sukses sebelum data benar-benar tertulis.') +
        p('Jangan memperlakukan angka tujuh sebagai angka keramat. Sistemmu mungkin punya sembilan. Tulis versimu sendiri dan tempel di dekat meja.') },
      { id: 'cek', title: 'Lembar pelacakan', body:
        checks('Isi untuk satu kejadian, dengan jam dan akunnya',
          'Sentuhan diterima, buktinya sudah kulihat.',
          'Isian lolos pemeriksaan.',
          'Permintaan berangkat, jamnya kucatat.',
          'Server menerima permintaan yang sama.',
          'Data berubah sesuai harapan.',
          'Jawaban sampai ke HP, isinya sudah kubaca.',
          'Layar berubah sesuai isi jawaban.') +
        p('Centang terakhirmu menunjukkan stasiun tempat penumpang itu masih terlihat. Mulailah mencari dari peron itu.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w02-18-jelaskan-ke-orang-rumah',
    title: 'Bisakah Kamu Menjelaskannya kepada Orang Rumah?',
    excerpt: 'Menjelaskan nasib sebuah sentuhan tanpa istilah teknis adalah ujian pemahaman yang jujur. Pilih perumpamaanmu, uji batasnya, lalu pakai di layar.',
    tags: ['Komunikasi', 'Refleksi'],
    lead: '“Kenapa sih, sudah dipencet kok lama?” Pertanyaan dari meja makan itu lebih sulit daripada kebanyakan pertanyaan wawancara, sebab kamu tidak boleh bersembunyi di balik istilah.',
    sections: [
      { id: 'coba', title: 'Coba dulu, baru baca lanjutannya', body:
        p('Ambil HP dan rekam suaramu selama satu menit. Bayangkan ibu, adik, atau tetangga bertanya apa yang terjadi setelah tombol pesan makanan ditekan. Jawab tanpa memakai kata server, API, basis data, permintaan, atau respons.',
          'Dengarkan rekamannya. Catat di mana kamu berhenti lama, di mana kamu berkata “pokoknya”, dan di mana kamu tergoda memakai kata terlarang. Tempat-tempat itu biasanya menandai bagian yang kamu hafal namanya tetapi belum kamu pahami jalannya.',
          'Jangan mengulang rekamannya sampai mulus. Versi pertama yang tersendat justru memberi petunjuk paling banyak, dan tidak ada orang lain yang perlu mendengarnya.') },
      { id: 'pilih', title: 'Perumpamaan mana yang kamu pakai?', body:
        p('Kebanyakan orang mengambil contoh dari pengalaman yang akrab. Setiap pilihan menerangi satu sisi dan menggelapkan sisi lain.') +
        table(['Perumpamaan', 'Terang di bagian', 'Gelap di bagian'],
          ['Surat dan balasannya', 'Ada pergi dan pulang, keduanya bisa hilang', 'Kecepatannya'],
          ['Pelayan dan dapur', 'Ada yang membawa pesan, ada yang bekerja', 'Pelayan yang hilang di tengah jalan'],
          ['Menelepon warung', 'Sambungan putus setelah pesanan disebut', 'Banyak orang menelepon bersamaan'],
          ['Loket dan buku besar', 'Catatan resmi ada di belakang loket', 'Jarak yang jauh'],
          ['Sakelar lampu', 'Hampir tidak ada', 'Seluruh perjalanannya']) +
        p('Kalau kamu memilih sakelar lampu, kemungkinan kamu masih membayangkan tombol sebagai sesuatu yang bekerja seketika di tempat. Gambaran itu akan membuatmu lupa menyiapkan layar untuk saat menunggu.',
          'Kalau kamu memilih pelayan dan dapur, periksa apakah ceritamu berhenti ketika pesanan sampai ke dapur. Banyak penjelasan berhenti di sana dan lupa bahwa makanannya masih harus diantar.') },
      { id: 'uji', title: 'Empat pertanyaan untuk menguji perumpamaanmu', body:
        ol(b('Bagaimana kalau pesannya tidak sampai?') + ' Dalam ceritamu, apa yang terjadi pada pemesannya?',
          b('Bagaimana kalau pesannya sampai, tetapi kabarnya tidak kembali?') + ' Kalau perumpamaanmu tidak bisa menampung keadaan ini, bagian terpentingnya belum ada.',
          b('Siapa yang menyimpan catatan yang dipercaya?') + ' Buku pesanan warung, papan dapur, atau ingatan orang?',
          b('Apa yang harus dilakukan orang yang ragu?') + ' Jawaban yang baik terdengar wajar: “Telepon lagi, tanya pesanan tadi sudah dicatat belum.”') +
        p('Pertanyaan kedua adalah saringan paling ketat. Coba dengan telepon ke warung: kamu berkata “dua nasi goreng, antar ke nomor 14”, lalu sambungan putus. Apakah pesananmu dicatat? Pendengarmu langsung merasakan kebingungannya, tanpa satu pun istilah teknis.') },
      { id: 'mereka', title: 'Biarkan mereka menjelaskan balik', body:
        p('Pemahamanmu diuji saat berbicara. Penjelasanmu diuji saat orang lain mengulanginya. Setelah bercerita, ajukan satu pertanyaan: “Kalau tadi teleponnya putus, menurut Ibu sebaiknya bagaimana?”') +
        chat('Ujian di meja makan', 'Contoh percakapan. Jawabannya menunjukkan bahwa gambaran intinya sudah pindah.',
          { who: 'Kamu', text: 'Jadi kalau putus setelah pesan disebut, kita belum tahu dicatat atau tidak.', me: true },
          { who: 'Ibu', text: 'Ya ditelepon lagi, ditanya sudah dicatat belum. Jangan langsung pesan lagi, nanti datangnya empat.' },
          { who: 'Kamu', text: 'Nah. Aplikasinya harus begitu juga.', me: true }) +
        p('Kalau jawabannya melenceng, jangan buru-buru menyimpulkan bahwa topiknya terlalu sulit. Lihat lagi bagian mana yang kamu lompati. Orang rumah adalah pembaca pertama yang jujur, karena mereka tidak akan pura-pura paham demi menjaga suasana rapat.') },
      { id: 'layar', title: 'Dari meja makan ke layar', body:
        p('Latihan ini punya hasil samping yang berguna. Kalimat yang dimengerti ibumu biasanya juga dimengerti penggunamu. Bandingkan:') +
        vs('Bahasa mesin dan bahasa orang', 'Tertulis di layar', 'Seperti kamu ceritakan',
          ['Request timed out', 'Kami belum mendapat kabar dari restoran'],
          ['Gagal sinkronisasi', 'Perubahanmu belum terkirim'],
          ['Sesi tidak valid', 'Silakan masuk lagi untuk melanjutkan']) +
        p('Perumpamaan tetap punya batas. Ia membantu orang memahami, tetapi jangan dipakai sebagai dasar keputusan teknis. Warung tidak menerima ribuan telepon dalam satu detik, dan pemiliknya bisa mengenali suaramu. Saat merancang, kembalilah ke kejadian yang sebenarnya.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Pilih satu orang yang tidak bekerja di bidang ini dan jelaskan satu tombol yang benar-benar kamu buat. Cukup tiga menit.') +
        checks('Setelah bercerita',
          'Aku menceritakan perjalanan pulangnya juga.',
          'Pendengarku bisa menjawab apa yang harus dilakukan saat ragu.',
          'Aku menemukan satu bagian yang belum bisa kujelaskan.',
          'Aku mencatat satu kalimatnya yang layak masuk ke layar.') +
        p('Butir ketiga jangan dianggap kekurangan. Bagian yang belum bisa kamu jelaskan adalah daftar belajarmu yang paling jujur, dan kamu mendapatkannya sambil makan malam.') },
    ],
  },
];
