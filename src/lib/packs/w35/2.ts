import { p, h3, ul, ol, b, quote, table, vs, checks, story, chat, hub, halve, iceberg, fig, node, arr, row, ask, dots, receipt, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w35-07-padahal-tidak-ada-yang-menyentuhnya',
    title: '“Padahal Tidak Ada yang Menyentuhnya”',
    excerpt: 'Kalimat itu sering benar, dan tetap bisa menyesatkan pencarianmu berjam-jam. Pelajari cara melacak kerusakan ketika riwayat kode bersih.',
    tags: ['Debugging', 'Penanganan insiden'],
    lead: 'Riwayat kode kosong, tidak ada rilis, tidak ada yang lembur. Lalu kenapa palang parkir di tiga gerbang berhenti membaca kartu pada malam yang sama?',
    sections: [
      { id: 'benar', title: 'Kalimat yang benar dengan kesimpulan yang salah', body:
        p('Misalkan kamu merawat sistem parkir sebuah gedung. Pagi ini gerbang utara menolak semua kartu langganan. Hal pertama yang kamu periksa adalah kode, dan hasilnya melegakan: tidak ada perubahan sejak berbulan-bulan lalu.',
          'Dari situ pikiranmu melompat. Kodenya sama, kemarin jalan, berarti yang rusak alatnya. Teknisi dikirim ke gerbang utara untuk membersihkan pembaca kartu, menyalakan ulang, lalu menggantinya dengan cadangan. Satu jam berlalu dan kartu tetap ditolak.',
          'Fakta awalnya benar. Yang keliru adalah anggapan bahwa hanya ada dua tersangka, kode dan alat. Di antara keduanya terbentang jaringan, server, jam, sertifikat, akun, dan aturan milik pihak lain. Semuanya bisa berubah tanpa meninggalkan jejak di riwayat kodemu.') },
      { id: 'lompat', title: 'Kenapa kita melompat ke alat', body:
        p('Alat itu nyata. Ia punya lampu, kabel, dan tombol yang bisa ditekan. Mengganti baterai terasa seperti kemajuan, dan ada orang di lapangan yang siap disuruh. Masa berlaku sebuah sertifikat tidak bisa disentuh, jadi ia jarang terpikir.',
          'Ada pula rasa lega yang ikut bekerja. Riwayat kode yang bersih membebaskanmu dari rasa bersalah, dan setelah bebas kamu ingin pencariannya berjalan di tempat lain. Tanpa sadar pertanyaannya bergeser dari “apa yang terjadi?” menjadi “ini tanggungan siapa?”.') +
        chat('Tuduhan yang berpindah-pindah', 'Setiap jawaban masuk akal. Tidak ada yang melihat jam kejadiannya.',
          { who: 'Kamu', text: 'Kode tidak berubah. Coba ganti pembaca kartunya.', me: true },
          { who: 'Teknisi', text: 'Sudah diganti. Sama saja. Jaringannya mungkin?' },
          { who: 'Jaringan', text: 'Jaringan normal. Dari sini semua hijau.' },
          { who: 'Satpam', text: 'Oh ya, gerbang selatan dan timur juga begini dari semalam.' }) },
      { id: 'belok', title: 'Petunjuk yang membelokkan', body:
        p('Kalimat satpam itu mengubah segalanya. Tiga pembaca kartu yang dibeli pada waktu berbeda tidak akan rusak serempak. Kalau tiga gerbang berhenti pada malam yang sama, penyebabnya ada di tempat yang dilewati ketiganya.') +
        fig('Tempat yang dilewati bersama', 'Memeriksa tiap gerbang butuh tiga kali kerja. Memeriksa titik temunya cukup sekali.',
          row(node('Gerbang', 'utara, timur, selatan'), arr('kartu'), node('Server parkir', 'dilewati semua', true), arr(), node('Data langganan', 'boleh masuk?'))) +
        p('Di server parkir itu, layanan pemeriksa langganan memakai akun dengan kata sandi yang wajib diganti berkala. Masa berlakunya habis pukul dua belas malam. Kode tidak tersentuh, alat sehat, jaringan hijau. Sebuah aturan yang dibuat dengan niat baik berjalan tepat waktu.') },
      { id: 'daftar', title: 'Apa saja yang bisa berubah tanpa rilis', body:
        table(['Yang berubah', 'Contoh', 'Jejaknya ada di'],
          ['Waktu', 'Sertifikat, token, atau kata sandi habis', 'Tanggal berlakunya'],
          ['Milik orang lain', 'Layanan mengganti alamat atau aturan', 'Surel dan catatan rilis penyedia'],
          ['Perangkat pemakai', 'OS atau peramban naik versi', 'Daftar versi pemakai'],
          ['Isi data', 'Tabel membesar, muncul nama yang sangat panjang', 'Ukuran dan contoh data terbaru'],
          ['Pengaturan', 'Seseorang mengubah konfigurasi di server', 'Catatan perubahan server, bila ada'],
          ['Uang', 'Kartu pembayaran ditolak, kuota habis', 'Halaman tagihan']) +
        p('Baris “isi data” sering terlupakan. Kode yang sama bisa berjalan bertahun-tahun, lalu tersandung ketika nomor pesanan melewati batas yang tidak pernah dibayangkan pembuatnya.') +
        p('Pakai tabel ini sebagai pertanyaan kepada orang lain juga. Bagian keuangan bisa menjawab baris uang, dan admin server menjawab baris pengaturan. Kamu tidak harus tahu semuanya sendiri. Yang kamu perlukan adalah tahu siapa yang bisa menjawab baris mana, sebaiknya sebelum palang parkirnya berhenti.') },
      { id: 'cara', title: 'Urutan pencarian yang lebih hemat', body:
        ol(b('Tentukan jam berhentinya') + ' setepat mungkin, untuk setiap bagian yang terkena.',
          b('Tentukan lebarnya.') + ' Tanyakan langsung ke tempat lain, karena banyak orang tidak melapor sebelum ditanya.',
          b('Cari titik temunya') + ' lalu periksa dari sana, sebelum menyentuh bagian ujung.',
          b('Bandingkan yang sehat dengan yang sakit.') + ' Kalau kartu tamu masih diterima dan kartu langganan ditolak, selisih keduanya menunjuk jalur yang rusak.',
          b('Baru curigai alat') + ' kalau hanya satu ujung yang bermasalah.') +
        p('Empat langkah pertama bisa dikerjakan dari kursimu dan tidak mengubah apa pun. Itu alasan mereka didahulukan. Mengganti alat menghabiskan waktu orang lain sekaligus menambah perubahan baru yang bisa mengaburkan petunjuk.') },
      { id: 'batas', title: 'Kadang memang alatnya', body:
        p('Kalau hanya gerbang utara yang mati sementara dua lainnya lancar, tuduhan ke pembaca kartu cukup beralasan. Prinsip titik temu bekerja dua arah: rusak bersama menunjuk ke tengah, rusak sendirian menunjuk ke ujung.',
          'Riwayat kode yang bersih juga tidak sepenuhnya membebaskan kode. Bisa saja kelemahannya sudah ada sejak awal dan menunggu keadaan yang tepat untuk muncul.',
          'Jadi saat kamu mendengar dirimu berkata “padahal tidak ada yang menyentuhnya”, teruskan kalimat itu sampai selesai: “jadi, apa yang berubah tanpa disentuh siapa pun?” Versi yang lengkap memberimu pekerjaan berikutnya.') +
        p('Titik temu hanya memberi tahu tempat yang diperiksa lebih dulu, dan itu sudah sangat menghemat waktu.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w35-08-tiga-kasir-berhenti-bersamaan',
    title: 'Tiga Kasir Berhenti Bersamaan, dan Kamu Memeriksa Satu Printer',
    excerpt: 'Saat laporan datang satu per satu, kerusakan bersama terlihat seperti tiga masalah kecil. Kenali polanya sebelum kamu sibuk mengganti kabel.',
    tags: ['Debugging', 'Penanganan insiden'],
    lead: 'Laporan pertama: printer kasir satu tidak mencetak. Kamu jongkok di bawah meja, mencabut kabel, meniup debunya. Sementara itu kasir dua mulai melambaikan tangan.',
    sections: [
      { id: 'momen', title: 'Begini rasanya dari dalam', body:
        p('Sebuah minimarket, jam ramai. Struk tidak keluar di satu meja kasir. Gejalanya jelas, bendanya jelas, dan kamu pernah menangani hal serupa: kertas macet, kabel longgar, atau printer yang harus dimatikan lalu dinyalakan.',
          'Kamu mengerjakan semuanya dengan cekatan. Tidak ada hasil. Kamu mengambil printer cadangan dari gudang dan memasangnya. Tetap diam. Pada titik ini kamu sudah menghabiskan dua puluh menit, dan rasanya sayang untuk berhenti karena “pasti sebentar lagi ketemu”.') +
        story('Tiga laporan, satu kejadian', 'Jam laporan berbeda-beda. Jam berhentinya hampir sama.',
          { at: '10.05', title: 'Kasir satu melapor', text: 'Struk tidak keluar. Kamu mulai dari kabel.' },
          { at: '10.20', title: 'Kasir dua melapor', text: 'Terdengar seperti masalah baru.', mood: 'down' },
          { at: '10.25', title: 'Kasir tiga ditanya', text: '“Dari tadi juga begitu, kukira kertasnya habis.”', mood: 'down' },
          { at: '10.27', title: 'Kamu melihat struk terakhir', text: 'Ketiganya mencetak terakhir kali sekitar pukul 09.58.', tag: 'titik balik', mood: 'up' }) },
      { id: 'salah-baca', title: 'Kenapa polanya sulit terlihat', body:
        p('Laporan datang mengikuti kesabaran orang, dan kesabaran setiap kasir berbeda. Kasir satu melapor setelah struk pertama gagal. Kasir tiga menulis struk dengan tangan dan memilih menunggu. Dari sudut pandangmu, masalahnya tampak menular dari meja ke meja.',
          'Yang perlu kamu kumpulkan adalah ' + b('jam berhenti') + '. Jam laporan menceritakan manusianya. Jam berhenti menceritakan mesinnya, dan biasanya tertinggal di suatu tempat: struk terakhir, baris catatan terakhir, foto terakhir yang terkirim.') +
        p('Ada efek lain dari cara laporan datang. Laporan pertama membentuk nama masalahnya. Begitu kamu menyebutnya “printer kasir satu”, semua orang akan mencari di sekitar benda itu, termasuk kamu. Ganti namanya menjadi “struk tidak keluar”, dan ruang pencariannya langsung lebih luas tanpa kamu perlu tahu apa-apa lagi.') },
      { id: 'tanda', title: 'Tanda bahwa kamu berada di situasi ini', body:
        ul('Suku cadang yang pasti sehat tidak mengubah apa pun.',
          'Laporan kedua datang saat kamu belum selesai dengan yang pertama.',
          'Orang di sekitar berkata “di sini juga” begitu ditanya.',
          'Lampu alatnya hijau, dan ia berperilaku seperti sedang menunggu sesuatu.') +
        p('Tanda pertama yang paling kuat. Begitu penggantinya juga gagal, berhentilah menukar benda. Alat itu sudah membuktikan dirinya tidak bersalah, dan mencoba cadangan kedua hanya mengulang pertanyaan yang sudah dijawab.') +
        p('Tidak ada kabel baru yang akan mengubah jawabannya.') },
      { id: 'sepuluh', title: 'Sepuluh menit yang lebih baik', body:
        ol(b('Berdiri dan tanya ke meja sebelah') + ' sebelum menyentuh kabel. “Struk terakhirmu keluar jam berapa?” Dua menit cukup untuk semua meja.',
          b('Jaga toko tetap jalan.') + ' Sepakati nota tulis tangan atau struk lewat pesan supaya antrean bergerak.',
          b('Sebutkan apa yang dipakai bersama.') + ' Di contoh ini: aplikasi kasir, server cetak di ruang belakang, jaringan toko, dan satu stopkontak panjang.',
          b('Uji di titik temu.') + ' Kirim satu cetakan langsung dari server cetak. Kalau gagal juga, kamu sudah melewati tiga printer sekaligus.') +
        halve('Menyempitkan tersangka', 'Contoh dengan dua belas benda yang bisa rusak. Pertanyaan yang tepat membuang banyak sekaligus.',
          [12, 'Semua printer, kabel, meja, dan server'], [5, 'Tiga meja kena: buang bagian yang khusus satu meja'], [2, 'Jaringan toko normal: tersisa server dan antrean cetaknya'], [1, 'Antrean macet oleh satu dokumen rusak']) +
        p('Dokumen rusak itu masuk pukul 09.58 dan menahan semua yang datang sesudahnya. Menghapusnya butuh satu menit. Tiga printer langsung memuntahkan struk yang tertunda.') +
        p('Setelah semuanya mencetak lagi, luangkan satu menit untuk mencatat jam berhenti, jam laporan, dan jam pulih. Tiga angka itu kelak menjawab pertanyaan yang lebih besar: kenapa toko butuh waktu selama itu untuk mengetahui bahwa ketiga mejanya bermasalah?') },
      { id: 'terlanjur', title: 'Kalau sudah telanjur dua puluh menit', body:
        p('Waktu yang habis tidak kembali, jadi jangan dijadikan alasan untuk bertahan. Sebutkan perubahan arah dengan lantang, supaya orang di sekitar berhenti mengerjakan dugaan lama.') +
        quote('“Stop dulu ganti printer. Tiga meja berhenti di jam yang sama, jadi kita cek server cetak. Tolong printer lama dipasang lagi di kasir satu.”') +
        p('Kalimat terakhir penting. Setiap benda yang ditukar saat panik adalah perubahan baru. Kembalikan ke keadaan semula supaya nanti kamu tahu apa yang sebenarnya menyembuhkan.') },
      { id: 'kecuali', title: 'Kapan memeriksa satu meja saja sudah benar', body:
        p('Kalau meja lain sudah ditanya dan semuanya lancar, silakan jongkok di bawah meja kasir satu. Kabel longgar memang sering terjadi, dan perbaikan termurah pantas didahulukan ketika buktinya mengarah ke sana.',
          'Kebetulan juga ada. Dua alat bisa rusak pada hari yang sama tanpa hubungan. Yang membedakan adalah ketepatan jamnya. Selisih beberapa menit patut dicurigai, selisih beberapa jam belum tentu berarti apa-apa.',
          'Kebiasaan yang perlu ditanam hanya satu, yakni bertanya ke samping sebelum membongkar ke bawah. Biayanya dua menit, dan kamu tidak perlu jongkok.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w35-09-rusak-bersama-cari-yang-dipakai-bersama',
    title: 'Rusak Bersama, Cari yang Dipakai Bersama',
    excerpt: 'Kalau beberapa bagian mati hampir serempak, penyebabnya jarang ada di masing-masing bagian. Prinsip, alasan, dan batas mencari titik temu.',
    tags: ['Debugging', 'Arsitektur'],
    lead: 'Lampu dapur mati. Kamu mengganti bohlamnya. Lampu kamar juga mati, jadi kamu mengambil bohlam lagi. Di rumah sendiri, tidak ada orang yang bekerja seperti itu.',
    sections: [
      { id: 'prinsip', title: 'Satu penyebab lebih murah daripada tiga kebetulan', body:
        p('Ketika dua ruangan gelap bersamaan, kamu langsung menuju kotak sekring. Tanpa rumus, kamu sudah menimbang dua penjelasan: dua bohlam putus pada detik yang sama, atau satu hal yang memberi listrik ke keduanya berhenti. Penjelasan kedua jauh lebih mungkin.',
          'Prinsipnya: ' + b('makin banyak bagian yang rusak dan makin rapat jamnya, makin kuat alasan mencari satu hal yang dipakai bersama') + '. Di perangkat lunak prinsip ini sering terlupa, karena kotak sekringnya tidak terlihat. Tidak ada yang tahu persis bagian mana bergantung pada apa.') },
      { id: 'bersama', title: 'Apa saja yang biasanya dipakai bersama', body:
        hub('Kotak sekring sebuah aplikasi', 'Satu gangguan di sini terasa di banyak tempat sekaligus.', 'Yang dipakai bersama', 'sering tidak tercatat',
          ['Server dan basis data', 'Tempat semua permintaan bertemu'],
          ['Jaringan dan nama domain', 'Jalan menuju ke sana'],
          ['Sertifikat dan token', 'Izin untuk lewat'],
          ['Listrik dan ruangan', 'Untuk alat di lapangan'],
          ['Jam dan jadwal', 'Tugas yang berjalan serentak'],
          ['Akun dan tagihan', 'Satu kartu untuk banyak layanan']) +
        p('Dua yang terakhir mudah luput. Beberapa layanan bisa tidak berhubungan sama sekali secara teknis, tetapi dibayar dengan kartu yang sama. Saat kartu itu ditolak, mereka berhenti beriringan, dan di diagram arsitektur tidak ada garis yang menjelaskannya.') +
        p('Kalau diagram sistemmu tidak ada, kamu bisa memulainya dari kejadian terakhir. Tulis dua bagian yang pernah mati bersama, lalu tarik garis ke hal yang ternyata menghubungkannya. Setelah beberapa kejadian, kamu punya peta kecil yang lahir dari kenyataan. Peta seperti itu biasanya lebih berguna daripada gambar rapi yang dibuat saat sistem dirancang.') },
      { id: 'waktu', title: 'Jam lebih jujur daripada pesan error', body:
        p('Pesan error ditulis oleh programmer yang menebak apa yang mungkin salah. “Gagal memuat data” bisa berarti sepuluh hal. Jam kejadian tidak menebak apa-apa. Ia hanya mencatat.',
          'Dari jam saja kamu bisa menarik beberapa dugaan:') +
        table(['Pola jam', 'Arah dugaan'],
          ['Semua berhenti dalam menit yang sama', 'Satu titik temu putus mendadak'],
          ['Berhenti tepat tengah malam', 'Tanggal habis atau pergantian hari'],
          ['Berhenti di awal bulan', 'Tagihan, kuota, atau laporan bulanan'],
          ['Melambat perlahan lalu berhenti', 'Penyimpanan penuh atau antrean menumpuk'],
          ['Merambat dari satu bagian ke bagian lain', 'Yang satu menunggu yang lain sampai ikut macet']) +
        p('Perhatikan bahwa kolom kanan berisi arah, belum kesimpulan. Gunanya untuk menentukan tempat yang diperiksa pertama kali.',
          'Tengah malam juga perlu dibaca dengan hati-hati. Server sering memakai waktu UTC, sehingga pergantian harinya jatuh pukul tujuh pagi di Jakarta. Kerusakan yang selalu muncul sekitar jam tujuh bisa jadi kerusakan tengah malam yang menyamar.') },
      { id: 'lain', title: 'Contoh dari luar komputer', body:
        p('Bayangkan beberapa anak di satu sekolah sakit perut pada siang yang sama. Dokter yang menanganinya tetap mengobati setiap anak. Untuk mencari sumbernya, ia bertanya hal lain: tadi makan apa, di mana, jam berapa?',
          'Kalau jawabannya bertemu di satu kantin, pemeriksaan berpindah ke dapur kantin itu. Petunjuk terkuat sering datang dari anak yang ' + b('tidak') + ' sakit. Ia membawa bekal dari rumah. Bagian yang selamat menunjukkan apa yang tidak ia pakai bersama yang lain.',
          'Terapkan hal yang sama pada aplikasimu. Saat tiga cabang mati dan satu cabang tetap jalan, jangan abaikan cabang yang selamat. Tanyakan apa bedanya. Mungkin ia masih memakai alamat server lama yang kebetulan belum dipindahkan.') },
      { id: 'retak', title: 'Di mana prinsip ini bisa menipu', body:
        ul(b('Rusak bersama karena sama umur.') + ' Sepuluh alat yang dibeli dan dipasang pada hari yang sama bisa kehabisan baterai dalam rentang yang berdekatan. Yang dipakai bersama di sini adalah riwayatnya.',
          b('Ketahuan bersama, rusaknya tidak.') + ' Tiga masalah lama bisa muncul sekaligus karena baru hari ini ada yang memeriksa. Lihat jam berhentinya, abaikan jam ditemukannya.',
          b('Rusak beruntun.') + ' Bagian pertama mati, lalu pemakainya pindah ke bagian kedua sampai kelebihan beban. Titik temunya adalah lalu lintas yang berpindah.') +
        p('Ketiganya mengingatkan bahwa titik temu tidak selalu berupa benda. Ia bisa berupa tanggal pembelian, jadwal pemeriksaan, atau kebiasaan orang.') },
      { id: 'pakai', title: 'Memakainya sebelum ada kejadian', body:
        p('Prinsip ini juga berguna saat semuanya masih sehat. Kalau kamu sengaja memasang dua layanan supaya bisa saling menggantikan, periksa apa yang mereka pakai bersama. Dua penyedia pengiriman pesan yang dibayar dengan satu kartu dan diatur lewat satu akun surel masih menyimpan dua titik temu.',
          'Kamu tidak harus menghilangkan semuanya. Titik temu sering ada karena murah dan praktis. Cukup ketahui letaknya, tulis, dan letakkan catatannya di tempat yang bisa dibuka ketika lampu padam.') +
        p('Menemukannya saat gelap jauh lebih lama.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w35-10-kodenya-sama-jadi-aman',
    title: 'Mitos: Kodenya Sama, Jadi Bukan Urusan Kita',
    excerpt: 'Riwayat kode yang bersih membuktikan satu hal saja: kita tidak mengubah kode. Soal masih cocok atau tidak dengan dunia luar, ia diam.',
    tags: ['Perawatan', 'Tanggung jawab'],
    lead: 'Kunci yang sama tidak akan membuka pintu yang gemboknya sudah diganti. Kuncinya sehat, dan orang di depan pintu tetap kehujanan.',
    sections: [
      { id: 'benar', title: 'Kenapa terasa seperti pembelaan yang kuat', body:
        p('Kita dilatih memercayai bahwa komputer patuh. Masukan yang sama dan kode yang sama menghasilkan keluaran yang sama. Dalam latihan pemrograman hal itu selalu terbukti, jadi wajar kalau kita membawanya ke tempat kerja.',
          'Pengalaman juga mendukung. Sebagian besar kerusakan memang muncul setelah seseorang mengubah sesuatu, sehingga “apa yang terakhir berubah?” menjadi pertanyaan pertama yang bagus. Mitosnya lahir ketika pertanyaan itu dibalik: karena kita tidak mengubah apa-apa, berarti tidak ada yang berubah.') },
      { id: 'celah', title: 'Kata “sama” yang terlalu luas', body:
        p('Ambil aplikasi absen guru di sebuah yayasan. Guru membuka aplikasi di depan sekolah, peta mencocokkan lokasi, lalu tombol Hadir aktif. Aplikasi itu tidak berubah selama dua tahun. Suatu Senin, tombolnya mati untuk semua orang.',
          'Kodenya memang sama. Penyedia petanya sudah mengumumkan bahwa cara lama meminta lokasi akan berhenti dilayani, dan hari Senin itu pengumumannya berlaku.') +
        iceberg('Aplikasi absen guru', 'Riwayat kode hanya merekam bagian di atas air.', 'Kode milik sendiri, dua tahun tidak berubah',
          'Aturan penyedia peta', 'Versi OS di HP para guru', 'Izin lokasi yang bisa dicabut', 'Koordinat sekolah yang pindah gedung', 'Kunci akses dengan masa berlaku') +
        p('Kata “sama” hanya berlaku untuk satu masukan. Program yang berhubungan dengan jaringan menerima jauh lebih banyak masukan daripada yang diketik penggunanya: jawaban layanan lain, aturan OS, tanggal hari ini. Begitu salah satunya berubah, masukannya tidak lagi sama.') +
        p('Kata “berubah” pun sering dipersempit. Yayasan itu mungkin memindahkan satu sekolah ke gedung baru dan tidak merasa sedang mengubah aplikasi. Bagi mereka itu urusan bangunan. Bagi aplikasi, koordinat yang ia percayai mendadak menunjuk ke tanah kosong, dan semua guru di sana tercatat tidak hadir.') },
      { id: 'biaya', title: 'Berapa ongkos pembelaan ini', body:
        p('Kerugian pertama adalah waktu, karena pencarian dimulai dari tempat yang salah. Kerugian kedua lebih panjang umurnya. Kepala sekolah yang mendengar “bukan salah kami” menangkap pesan bahwa ia harus mencari sendiri siapa yang bisa menolong.') +
        vs('Dua jawaban untuk laporan yang sama', 'Membela kode', 'Mengurus akibat',
          ['“Dari sisi kami tidak ada perubahan.”', '“Kode tidak berubah, jadi kami cek layanan yang kami pakai.”'],
          ['“Coba hubungi penyedia petanya.”', '“Kami yang menghubungi. Kabar berikutnya jam sepuluh.”'],
          ['Guru menunggu tanpa pegangan', '“Sementara, absen lewat formulir ini.”']) +
        p('Penyedia peta memang yang berubah. Namun, timmu yang memilih penyedia itu, menerima surel pengumumannya, dan satu-satunya yang bisa menyesuaikan aplikasinya. Penyebab dan tanggung jawab boleh berada di tempat berbeda.') +
        p('Biaya ketiga kena ke timmu sendiri. Setiap kali “kode tidak berubah” diterima sebagai penutup, tidak ada yang ditugaskan memperhatikan pengumuman penyedia. Kejadian berikutnya lalu datang dengan pola yang sama, hanya dari penyedia berbeda, dan pembelaannya pun sudah tersedia.') },
      { id: 'ganti', title: 'Yang sebaiknya kamu yakini', body:
        p('Gantinya kira-kira begini: ' + b('kode yang tidak berubah menghapus satu tersangka, lalu memperpanjang daftar tersangka lainnya.') + ' Riwayat bersih adalah informasi berguna. Perlakukan sebagai pembuka penyelidikan.') +
        dots('Seberapa kuat sebuah bukti', 'Perbandingan kasar untuk pertanyaan “apakah aplikasinya masih bekerja?”',
          ['Riwayat kode tidak berubah', 1, 'Hanya bicara tentang kode.'],
          ['Pengujian otomatis lulus', 2, 'Sering memakai layanan tiruan yang tidak ikut berubah.'],
          ['Belum ada laporan', 2, 'Bisa jadi belum ada yang sadar.'],
          ['Dijalankan hari ini di HP sungguhan', 5, 'Menyentuh semua yang asli.']) +
        p('Baris kedua layak direnungkan. Pengujian otomatis biasanya mengganti layanan luar dengan tiruan supaya cepat dan stabil. Tiruan itu akan terus menjawab dengan cara lama walaupun layanan aslinya sudah berganti aturan. Semua tanda hijau, dan aplikasinya tetap mati.') +
        p('Kamu bisa menutup celah tiruan itu dengan satu pengujian kecil yang sengaja menghubungi layanan asli, dijalankan terpisah setiap malam. Ia boleh lambat dan sesekali gagal karena jaringan. Tugasnya hanya memberi tahu ketika layanan asli mulai menjawab dengan cara yang tidak lagi kamu kenal.') },
      { id: 'saat-benar', title: 'Kapan kalimat ini memang sah', body:
        p('Program yang benar-benar tertutup hampir memenuhi janji itu. Kalkulator sederhana yang berjalan di mesin yang sama, tanpa jaringan dan tanpa membaca tanggal, akan memberi hasil yang sama bertahun-tahun.',
          'Ada juga keadaan ketika kesalahan sungguh berada di luar dan kamu tidak bisa berbuat banyak, misalnya penyedia besar sedang mengalami gangguan. Mengatakannya dengan jujur itu baik, asal disertai apa yang bisa dilakukan pemakai sementara menunggu.',
          'Untuk selebihnya, coba uji kalimatmu sebelum dikirim. Kalau seorang guru yang berdiri di gerbang membacanya, apakah ia tahu harus melakukan apa?') +
        quote('“Kodenya tidak berubah, jadi ada hal di luar yang berubah. Kami sedang mencarinya, dan tetap kami yang mengurus.”') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w35-11-lima-menit-sebelum-menyalahkan-alat',
    title: 'Lima Menit Sebelum Menyalahkan Alat',
    excerpt: 'Empat pertanyaan tentang jam, lebar, titik temu, dan pergantian. Kita kerjakan sampai tuntas pada satu contoh: pesan laundry yang berhenti terkirim.',
    tags: ['Debugging', 'Kebiasaan kerja'],
    lead: 'Ambil kertas sebelum mengambil obeng. Empat jawaban pendek bisa memangkas sebagian besar tersangka, dan tidak satu pun mengharuskanmu mencabut kabel.',
    sections: [
      { id: 'kasus', title: 'Keadaan awal', body:
        p('Sebuah usaha laundry mengirim pesan otomatis “Cucian Anda sudah siap” setiap kali petugas memindai kantong pakaian. Pagi ini pelanggan mulai menelepon karena tidak menerima kabar. Pemiliknya menduga pemindainya rusak, sebab alat itu pernah jatuh beberapa hari sebelumnya.',
          'Dugaan itu punya cerita, dan cerita membuatnya terasa kuat. Sebelum memesan pemindai baru, kita jawab empat pertanyaan. Tulis jawabannya, jangan hanya dipikirkan, supaya kamu bisa melihat mana yang masih kosong.') },
      { id: 'empat', title: 'Empat pertanyaan', body:
        h3('1. Jam berapa persisnya berhenti?') +
        p('Cari pesan terakhir yang berhasil, lalu pesan pertama yang gagal. Di catatan pengiriman, yang terakhir berhasil pukul 20.41 kemarin. Yang pertama gagal pukul 07.12 tadi pagi. Laundry tutup di antara keduanya, jadi rentangnya masih lebar: 20.41 sampai 07.12.') +
        h3('2. Siapa saja yang kena?') +
        p('Semua pelanggan, dari dua cabang. Cabang kedua memakai pemindai lain yang tidak pernah jatuh. Dalam satu jawaban, tersangka utama hampir bebas.') +
        h3('3. Apa yang dipakai bersama?') +
        p('Dua cabang itu berbagi aplikasi, server, dan layanan pengirim pesan. Status cucian di aplikasi tetap berubah menjadi “siap”, artinya pemindai, aplikasi, dan server bekerja. Yang tersisa adalah langkah dari server ke layanan pesan.') +
        h3('4. Apa yang berganti pada rentang itu?') +
        p('Tanggalnya berganti dari akhir bulan ke tanggal satu. Kamu membuka halaman tagihan layanan pesan dan menemukan bahwa saldo prabayarnya habis. Isi ulang otomatis gagal karena kartu yang terdaftar sudah lewat masa berlaku.') },
      { id: 'jalur', title: 'Jalur yang barusan kamu tempuh', body:
        fig('Dari gejala ke titik putus', 'Semua kotak diperiksa tanpa mengganti satu benda pun.',
          row(node('Pindai kantong', 'jalan di dua cabang'), arr(), node('Status berubah', 'jalan'), arr(), node('Layanan pesan', 'ditolak: saldo habis', true), arr(), node('HP pelanggan', 'sepi')),
          ask('Berhenti di mana? Cari kotak pertama yang gagal.')) +
        p('Lima menit itu tidak selalu menemukan penyebab akhir. Targetnya lebih rendah: mengetahui kotak mana yang harus dibuka lebih dulu. Kalau kebetulan langsung ketemu, anggap bonus.') +
        p('Perhatikan juga apa yang tidak kamu lakukan. Kamu tidak menyalakan ulang server, tidak mengganti pengaturan, dan tidak memesan pemindai. Kalau dugaan ini ternyata keliru, keadaannya masih sama seperti saat kamu datang, sehingga orang berikutnya bisa mulai dari petunjuk yang utuh.') },
      { id: 'kosong', title: 'Kalau jawabannya tidak ada', body:
        table(['Pertanyaan', 'Kalau kamu tidak tahu', 'Cara cepat mencarinya'],
          ['Jam berhenti', 'Tidak ada catatan', 'Bukti terakhir di tangan orang: pesan, struk, foto'],
          ['Siapa yang kena', 'Baru satu pelapor', 'Hubungi dua pemakai lain dari tempat berbeda'],
          ['Dipakai bersama', 'Belum pernah digambar', 'Telusuri satu data dari awal sampai akhir'],
          ['Yang berganti', 'Tidak ada yang mengaku', 'Cek tanggal, tagihan, surel penyedia, versi OS']) +
        p('Sel yang kosong juga hasil. Kalau kamu tidak bisa menjawab “jam berapa berhenti”, berarti aplikasimu belum meninggalkan jejak yang cukup. Catat sebagai perbaikan setelah kejadian selesai.') +
        p('Satu baris log dengan jam yang jelas biasanya sudah cukup untuk kejadian berikutnya.') },
      { id: 'laporan', title: 'Kabarkan hasilnya', body:
        p('Empat jawaban tadi sudah hampir berbentuk laporan. Susun menjadi satu pesan supaya orang lain berhenti menebak:') +
        anatomy('Pesan setelah lima menit', 'Fakta lebih dulu, dugaan belakangan, lalu jalan sementara.',
          ['Pesan otomatis berhenti antara 20.41 dan 07.12, di dua cabang.', 'Jam dan lebar. Siapa pun bisa memeriksa ulang.'],
          ['Pemindai dan aplikasi normal, yang gagal pengiriman pesannya.', 'Apa yang sudah dikesampingkan, supaya tidak dikerjakan dua kali.'],
          ['Sementara ini tolong kabari pelanggan lewat telepon toko.', 'Pegangan untuk orang yang sedang menghadapi pelanggan.']) +
        p('Kirim pesan itu walaupun penyebabnya belum pasti. Tanpa kabar, pemilik laundry akan terus menelepon toko alat, dan petugas cabang akan mencoba menyalakan ulang semuanya sendiri. Satu pesan berisi fakta menghentikan pekerjaan yang sia-sia di beberapa tempat sekaligus.') },
      { id: 'lembar', title: 'Lembar kecil untuk ditempel', body:
        checks('Sebelum mengganti apa pun',
          'Aku menulis jam terakhir berhasil dan jam pertama gagal.',
          'Aku sudah bertanya ke minimal dua tempat lain.',
          'Aku tahu bagian yang dipakai bersama oleh semua yang kena.',
          'Aku sudah melihat tanggal hari ini dan apa yang jatuh tempo.',
          'Kalau berhentinya dekat pergantian hari atau bulan, aku mencari masa berlaku lebih dulu.') +
        p('Ada saat lembar ini boleh dilewati. Kalau alatnya berasap, cabut dulu listriknya. Kalau ada yang dalam bahaya, tolong orangnya. Dan kalau hanya satu alat yang gagal sementara semua tetangganya lancar, menukar alat itu memang percobaan yang cepat dan masuk akal.',
          'Di luar itu, biasakan menyelesaikan empat baris sebelum tanganmu bergerak. Pemindai yang pernah jatuh itu akhirnya tetap dipakai.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w35-12-pernah-menuduh-alat-yang-sehat',
    title: 'Pernah Menuduh Alat yang Ternyata Sehat?',
    excerpt: 'Tuduhan yang keliru meninggalkan petunjuk tentang cara berpikirmu saat panik. Pertanyaan pemandu untuk membaca ulang satu pencarian yang salah arah.',
    tags: ['Refleksi', 'Debugging'],
    lead: 'Kabel sudah diganti, HP sudah dinyalakan ulang tiga kali, seseorang sudah disuruh naik ke atap memeriksa antena. Lalu penyebabnya ditemukan di halaman tagihan.',
    sections: [
      { id: 'ingat', title: 'Ambil satu kejadian', body:
        p('Pikirkan satu kerusakan yang pencariannya berbelok jauh. Tidak harus di kantor. Bisa juga printer di rumah orang tua, internet yang kamu kira mati, atau kipas angin yang kamu bongkar padahal stopkontaknya yang longgar.',
          'Tulis tiga baris saja: apa yang pertama kamu tuduh, apa penyebab sebenarnya, dan petunjuk apa yang akhirnya membelokkanmu. Baris ketiga biasanya paling sulit diingat, sekaligus paling berharga.') +
        p('Kalau tidak ingat, tanyakan kepada orang yang waktu itu ikut mencari. Ia mungkin mengingat momen beloknya dengan jauh lebih jernih daripada kamu, karena yang gugur waktu itu dugaanmu.') },
      { id: 'kenapa', title: 'Kenapa benda itu yang kamu tuduh?', body:
        p('Tuduhan pertama jarang acak. Cocokkan dengan salah satu alasan berikut:') +
        table(['Alasan menuduh', 'Yang diungkapkannya tentang kamu'],
          ['“Dulu pernah rusak begitu”', 'Kamu mengandalkan ingatan. Cepat, tetapi buta terhadap penyebab baru.'],
          ['“Itu yang paling gampang dicoba”', 'Kamu memilih menurut kemudahan. Baik untuk satu percobaan, mahal kalau diteruskan.'],
          ['“Itu bukan bagianku”', 'Kamu sedang melindungi diri. Manusiawi, dan membuat pencarian menjauh dari pengetahuanmu sendiri.'],
          ['“Ada yang bilang begitu”', 'Kamu mewarisi dugaan orang. Tanyakan apa yang ia lihat, lalu simpulkan sendiri.'],
          ['“Lampunya berkedip aneh”', 'Kamu mengikuti pengamatan. Pertahankan, hanya saja pastikan kedipannya memang tidak normal.']) +
        p('Kebanyakan orang menemukan dua alasan sekaligus. Yang ketiga sering bersembunyi di balik yang pertama, karena lebih enak diakui.') +
        p('Sekarang tanyakan sebaliknya: benda atau pihak mana yang tidak pernah kamu tuduh? Setiap orang punya titik buta yang sopan. Mungkin kamu selalu melewatkan pengaturan yang kamu pasang sendiri, atau layanan mahal yang kamu anggap mustahil salah. Titik buta itu layak ditulis di samping tuduhan favoritmu, karena keduanya bekerja sebagai pasangan.') },
      { id: 'lama', title: 'Apa yang membuatmu bertahan?', body:
        p('Salah menuduh itu wajar. Yang menghabiskan waktu biasanya adalah lamanya bertahan setelah bukti berkata lain. Jawab dengan jujur:') +
        ol('Setelah percobaan pertama gagal, apa yang kamu kerjakan berikutnya: dugaan lain, atau versi lain dari dugaan yang sama?',
          'Adakah kalimat dari orang lain yang waktu itu kamu lewatkan, dan ternyata penting?',
          'Berapa lama jarak antara petunjuk pertama muncul dan kamu memercayainya?',
          'Siapa yang ikut lelah karena tuduhan itu?') +
        p('Pertanyaan nomor dua sering membuka hal yang tidak nyaman. Petunjuk terbaik kerap datang dari orang yang dianggap tidak paham teknis: satpam, kasir, atau adik yang berkata “tadi listriknya sempat kedip”. Kalau itu terjadi padamu, pelajaran utamanya ada pada cara mendengar.') +
        receipt('Struk satu tuduhan keliru', 'Contoh isi. Coba tulis versimu sendiri.', 'lebih mahal dari alatnya',
          ['Kabel baru', 'dibeli, tidak terpakai'], ['Waktu teknisi', 'satu pagi'], ['Petunjuk yang hilang', 'alat sudah di-reset'], ['Rasa percaya pelapor', 'sedikit berkurang']) +
        p('Kalau kamu bertahan karena ada orang yang menonton, itu juga jawaban yang jujur. Mengubah arah di depan atasan atau pelanggan terasa seperti mengaku tidak tahu. Cobalah kalimat yang meringankan: “Dugaan pertama gugur, sekarang aku cek yang kedua.” Kalimat itu menunjukkan kemajuan, dan memang begitulah kenyataannya, karena satu tersangka sudah bisa dicoret.') },
      { id: 'belok', title: 'Petunjuk yang membelokkan', body:
        p('Kembali ke baris ketiga catatanmu. Umumnya petunjuk pembelok masuk ke salah satu golongan ini:') +
        ul(b('Penggantinya juga gagal.') + ' Lain kali, anggap satu kegagalan pengganti sudah cukup untuk pindah dugaan.',
          b('Tempat lain mengalami hal serupa.') + ' Lain kali, tanyakan lebih awal tanpa menunggu diberi tahu.',
          b('Jamnya janggal.') + ' Lain kali, tulis jamnya sebelum menyentuh apa pun.',
          b('Seseorang bertanya hal yang sangat sederhana.') + ' Lain kali, ceritakan masalahnya kepada satu orang di menit kelima. Menjelaskan sering memunculkan lubangnya sendiri.') +
        p('Golongan yang paling mirip dengan kejadianmu adalah kebiasaan yang paling layak kamu pasang duluan. Kamu punya bukti bahwa ia bekerja untuk cara berpikirmu.') +
        p('Perhatikan pula siapa yang membawa petunjuk itu. Kalau orangnya sama beberapa kali, ajak ia lebih awal pada kejadian berikutnya, sebelum kamu mulai membongkar.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Tulis satu kalimat pengingat dengan bentuk seperti ini, lalu simpan di tempat yang terlihat saat kamu sedang sibuk:') +
        quote('“Sebelum aku menyalahkan [benda favoritku], aku akan mengecek [petunjuk yang dulu terlambat kulihat].”') +
        p('Misalnya: “Sebelum aku menyalahkan router, aku akan mengecek apakah HP lain juga mati.” Satu kalimat dari pengalamanmu sendiri akan lebih sering teringat daripada daftar panjang buatan orang lain.',
          'Kalau tuduhanmu dulu sempat merepotkan seseorang, hari ini juga waktu yang baik untuk memberi kabar kecil: “Ternyata bukan pemindaimu, maaf ya sudah kubongkar.” Orang yang pernah dibebaskan dari tuduhan biasanya lebih rela membantu pada kejadian berikutnya.') },
    ],
  },
];
