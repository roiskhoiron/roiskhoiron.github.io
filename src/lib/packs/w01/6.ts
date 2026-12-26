import { p, ul, ol, b, pre, quote, table, fig, node, ask, arr, row, loop, story, vs, checks, chat, quad, cycle, anatomy, hub, range } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w01-31-tiga-pertanyaan-sebelum-bisa',
    title: 'Tiga Pertanyaan Sebelum Berkata “Bisa”',
    excerpt: 'Kejadian terakhirnya apa, siapa yang memakai, dan apa akibatnya kalau tidak dibuat. Tiga pertanyaan pendek yang mengubah cara kamu menerima permintaan.',
    tags: ['Requirement', 'Komunikasi'],
    lead: 'Kata “bisa” hanya butuh satu detik untuk diucapkan dan kadang berminggu-minggu untuk ditepati. Tiga pertanyaan ini memberimu jeda di antara keduanya.',
    sections: [
      { id: 'jeda', title: 'Jeda yang kamu butuhkan', body:
        p('Saat permintaan datang, kepalamu langsung bergerak ke cara membuatnya. Tabel mana yang diubah, komponen mana yang disalin. Itu refleks yang bagus untuk menulis kode dan buruk untuk memahami kebutuhan, karena kamu sudah menerima bentuk solusinya sebelum tahu masalahnya.',
          'Nasihat “pahami dulu kebutuhannya” benar, tetapi terlalu luas untuk dipakai ketika seseorang berdiri di samping mejamu. Kamu butuh sesuatu yang bisa diucapkan dalam satu tarikan napas. Tiga pertanyaan cukup sedikit untuk dihafal, dan masing-masing membuka hal yang berbeda.') +
        hub('Satu permintaan, tiga pembuka', 'Setiap pertanyaan menjawab bagian yang tidak tertulis di pesannya.', 'Permintaan', '“Cuma tambah...”',
          ['Kejadian terakhir', 'membuka masalahnya'], ['Siapa dan keadaannya', 'membuka aturannya'], ['Kalau tidak dibuat', 'membuka nilainya']) },
      { id: 'satu', title: 'Kejadian apa yang terakhir memicu ini?', body:
        p('Pertanyaan ini meminta cerita, dan cerita membawa rincian yang tidak terpikir untuk dituliskan. Misalnya admin sekolah meminta “tambah tombol cetak ulang kuitansi”. Ketika ditanya kejadian terakhirnya, ia bercerita tentang orang tua yang datang pagi tadi karena nama anaknya salah di kuitansi.',
          'Mencetak ulang kuitansi yang sama tidak menolong orang tua itu. Yang diperlukan adalah cara membetulkan nama, dan mungkin catatan bahwa kuitansi lama sudah diganti.',
          'Perhatikan kata “terakhir”. Pertanyaan “biasanya kenapa?” mengundang jawaban umum yang sudah dirapikan. Satu kejadian nyata punya jam, orang, dan akibat. Kalau tidak ada kejadian yang bisa diceritakan, permintaannya mungkin masih berupa jaga-jaga. Itu boleh saja, asal kalian berdua tahu.') },
      { id: 'dua', title: 'Siapa yang memakainya, dan dalam keadaan apa?', body:
        p('Pertanyaan kedua membuka aturan yang belum tertulis. Siapa yang boleh membetulkan nama di kuitansi? Apakah masih boleh setelah laporan bulanan dikunci? Apakah petugas memakainya di komputer kantor atau di ponsel, sambil dilihat lima orang yang antre?',
          'Bagian “siapa” menuntunmu ke hak akses. Bagian “keadaan” menuntunmu ke status data, perangkat, dan tekanan waktu. Dari dua kata itu biasanya muncul sebagian besar syarat yang nanti menentukan taksiranmu.',
          'Hati-hati dengan jawaban “semua orang”. Jarang ada fitur yang dipakai semua orang dengan cara yang sama. Minta satu contoh orang, lalu tanyakan siapa yang tidak boleh melakukannya.') },
      { id: 'tiga', title: 'Apa yang terjadi kalau ini tidak dibuat?', body:
        p('Pertanyaan ketiga mengukur nilai. Jawabannya bisa mengejutkan ke dua arah.') +
        table(['Jawaban', 'Langkah yang masuk akal'],
          ['“Tidak apa-apa, cuma enak kalau ada.”', 'Catat, kerjakan kalau ada celah.'],
          ['“Staf mengetik ulang tiap sore.”', 'Hitung waktunya, bandingkan dengan biaya membuatnya.'],
          ['“Kita kena denda tanggal 10.”', 'Naikkan prioritas, dan potong hal lain.'],
          ['“Belum tahu.”', 'Tunda taksiran sampai ada yang mencari tahu.']) +
        p('Nada bicara menentukan di sini. Diucapkan dengan dingin, pertanyaan ini terdengar seperti “penting amat?”. Tambahkan alasannya: “Supaya saya tahu mana yang harus digeser, apa akibatnya kalau ini belum ada sampai bulan depan?”') },
      { id: 'takaran', title: 'Takaran: kapan ditanya, kapan langsung dikerjakan', body:
        p('Memperbaiki salah ketik tidak perlu wawancara. Tiga pertanyaan ini berguna ketika permintaan mengubah data, uang, hak akses, atau pekerjaan orang lain. Di luar itu, bertanya panjang hanya memindahkan beban ke orang yang meminta.') +
        fig('Alur singkatnya', 'Sebagian besar permintaan kecil berhenti di kotak kedua.',
          row(node('Permintaan masuk'), arr(), ask('Menyentuh data, uang, akses, atau kerja orang?'), arr('ya'), node('Tiga pertanyaan', '5 sampai 10 menit', true), arr(), node('Jawaban lengkap', 'kapan, batasnya, harganya')),
          loop('Kalau tidak: kerjakan, lalu kabari.')) +
        p('Pertanyaan ini juga punya batas. Orang yang kamu tanya mungkin hanya penyampai pesan, dan kejadian aslinya dialami orang lain. Dalam keadaan darurat, pulihkan dulu layanannya dan bertanyalah sesudah asapnya hilang. Dan jawaban yang bagus pun masih berupa dugaan sampai kamu melihat sendiri datanya.') },
      { id: 'mulai', title: 'Mulai dari satu permintaan', body:
        p('Pilih satu permintaan berikutnya yang diawali kata “cuma”. Sebelum menjawab, tanyakan kejadian terakhirnya. Hanya itu dulu. Dua pertanyaan lainnya sering menyusul dengan sendirinya setelah ceritanya mengalir.',
          'Bisa jadi permintaannya tetap sama persis, dan kamu mengerjakannya dengan lebih yakin. Bisa jadi yang dibuat berubah total. Kedua hasil itu sama berharganya.',
          'Orang yang berkata “cuma” tidak sedang menipumu. Mereka belum melihat apa yang ada di belakang tombolnya. Kamu yang memegang kuncinya, jadi wajar kalau kamu yang mengajak mereka melongok ke dalam.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w01-32-cuma-satu-kolom-di-laporan',
    title: '“Cuma Mau Tambah Satu Kolom di Laporan”',
    excerpt: 'Senin pagi, pesan pendek, jari sudah siap mengetik “bisa”. Kenali refleks itu, dan lihat apa yang bisa tersembunyi di balik satu kolom.',
    tags: ['Laporan', 'Kebiasaan'],
    lead: 'Kamu baru berjanji pada diri sendiri untuk bertanya dulu. Lalu Senin pagi pesan ini masuk, dan dua huruf pertama dari kata “bisa” sudah terketik sebelum kopinya diminum.',
    sections: [
      { id: 'refleks', title: 'Tahu saja tidak cukup', body:
        p('Mengerti pentingnya bertanya dan benar-benar bertanya adalah dua keterampilan. Yang pertama didapat dari membaca. Yang kedua harus bertahan di tengah notifikasi, rasa sungkan, dan keinginan terlihat cekatan.',
          'Menjawab “bisa” memberi hadiah seketika. Orang senang, percakapan selesai, kamu terasa berguna. Harganya baru datang belakangan, dan sering jatuh pada dirimu di hari Kamis. Pola hadiah cepat dan tagihan lambat seperti ini membuat kebiasaan lama sulit kalah oleh niat baik.') },
      { id: 'kolom', title: 'Apa yang bisa ada di dalam satu kolom', body:
        p('Kolom terlihat seperti hal terkecil yang bisa diminta. Anggap permintaannya “kolom diskon di laporan penjualan”. Coba pecah:') +
        ul('Diskon dalam rupiah atau persen?',
          'Voucher toko, voucher dari mitra, dan potongan ongkir digabung atau dipisah?',
          'Pesanan lama yang belum mencatat diskon ditampilkan nol atau kosong?',
          'Apakah totalnya ikut berubah, padahal laporan bulan lalu sudah dikirim ke keuangan?',
          'Adakah berkas atau program lain yang membaca laporan ini berdasarkan urutan kolomnya?') +
        p('Pertanyaan ketiga menyimpan jebakan kecil. Nol berarti tidak ada diskon. Kosong berarti kita tidak tahu. Kalau keduanya disamakan, seseorang akan mengambil kesimpulan dari data yang sebenarnya tidak pernah ada.',
          'Pertanyaan terakhir juga layak dicek. Menyisipkan kolom di tengah bisa mengacaukan rumus spreadsheet yang menunjuk kolom tertentu. Menaruhnya di ujung kanan sering kali jauh lebih aman.',
          'Kamu tidak harus menanyakan kelimanya. Beberapa bisa kamu jawab sendiri dengan membuka database atau bertanya ke rekan yang merawat laporan itu. Daftar ini hanya pengingat bahwa kata “satu” menghitung kolomnya, sementara pekerjaannya ada pada arti isinya.') },
      { id: 'tanda', title: 'Tanda kamu sedang di mode refleks', body:
        story('Sembilan puluh detik yang menentukan', 'Contoh urutan yang umum. Jeda paling mudah disisipkan di detik ke-20.',
          { at: '0 dtk', title: 'Pesan masuk', text: 'Kamu membaca bendanya: satu kolom.' },
          { at: '5 dtk', title: 'Solusi muncul', text: 'Nama tabel dan query-nya sudah terbayang.', tag: 'refleks', mood: 'down' },
          { at: '20 dtk', title: 'Mata melirik catatan', text: 'Tiga pertanyaan tertempel di samping layar.', tag: 'jeda', mood: 'up' },
          { at: '60 dtk', title: 'Satu pertanyaan terkirim', text: '“Kejadian terakhirnya bagaimana?”', mood: 'up' },
          { at: '90 dtk', title: 'Kembali bekerja', text: 'Tidak ada yang tertunda, tidak ada yang dijanjikan.' }) +
        p('Tanda lainnya: kamu sudah membuka editor sebelum membalas, kamu menulis “gampang itu”, atau kamu menyebut jam selesai padahal belum membuka laporannya. Kalau menangkap dirimu melakukan salah satunya, belum terlambat. Tarik napas, baca ulang pesannya. Pesan yang belum terkirim masih bisa dihapus.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        chat('Dari satu kolom ke satu keputusan', 'Dua pertanyaan pendek sudah mengubah arah pekerjaannya.',
          { who: 'Keuangan', text: 'Cuma mau tambah satu kolom di laporan, diskon.' },
          { who: 'Kamu', text: 'Siap, saya lihat. Kejadian terakhir yang bikin butuh kolom itu apa?', me: true },
          { who: 'Keuangan', text: 'Tadi pagi angka laporan beda dengan uang masuk. Saya cek satu-satu, ternyata kena voucher.' },
          { who: 'Kamu', text: 'Jadi yang dicari kenapa selisihnya, ya? Seberapa sering dicocokkan?', me: true },
          { who: 'Keuangan', text: 'Tiap Senin. Bisa setengah hari.' }) +
        p('Sekarang permintaannya punya bobot. Setengah hari setiap Senin adalah alasan kuat. Kamu juga tahu bahwa kolom diskon saja mungkin tidak cukup, karena selisih bisa datang dari biaya layanan pembayaran atau pengembalian dana. Ambil satu minggu data, cocokkan bersama, lalu lihat kolom apa yang menjelaskan selisihnya.',
          'Setelah itu balas dengan langkah berikutnya: “Saya coba dengan data minggu lalu dulu. Rabu siang saya kabari kolom apa saja yang perlu.”') },
      { id: 'pengingat', title: 'Buat jedanya lebih mudah daripada refleksnya', body:
        p('Niat butuh bantuan benda. Tempelkan catatan di tempat matamu jatuh ketika membalas pesan. Simpan kalimat “kejadian terakhirnya bagaimana?” sebagai balasan cepat di aplikasi chat. Kalau permintaan masuk lewat formulir, tambahkan satu kolom isian dengan pertanyaan itu, sehingga kamu tidak perlu mengingatnya sama sekali.',
          'Kamu akan lupa beberapa kali, dan itu wajar. Kalau “bisa” sudah telanjur terkirim, susulkan saja: “Sebelum saya mulai, boleh cerita kejadian terakhirnya?” Pertanyaan yang terlambat lima menit masih jauh lebih murah daripada kolom yang salah.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w01-33-bisa-jawaban-terakhir',
    title: '“Bisa” Adalah Jawaban yang Paling Sedikit Isinya',
    excerpt: 'Hampir semua hal bisa dibuat, jadi kata “bisa” nyaris tidak memberi kabar. Yang ditunggu orang adalah waktu, batas, dan apa yang harus digeser.',
    tags: ['Estimasi', 'Komunikasi'],
    lead: 'Tukang bangunan yang ditanya “bisa bikin lantai dua?” hampir selalu menjawab bisa. Kamu belum tahu apa-apa dari jawaban itu, kecuali bahwa dia mau dibayar.',
    sections: [
      { id: 'kosong', title: 'Kata yang selalu benar', body:
        p('Sebuah jawaban berguna kalau ia menyingkirkan kemungkinan lain. “Hari ini hujan” memberi kabar karena bisa saja cerah. Di dunia software, “bisa” hampir tidak menyingkirkan apa pun. Dengan waktu dan uang yang cukup, sebagian besar permintaan memang bisa dibuat.',
          'Masalahnya, orang yang mendengar mengisi sendiri sisa kalimatnya. Kamu bermaksud “secara teknis memungkinkan”. Mereka mendengar “akan ada, segera, persis seperti yang saya bayangkan”. Selisih itu tidak terlihat sampai hari rilis.') +
        vs('Satu kata, dua kalimat', 'Yang kamu maksud', 'Yang mereka dengar',
          ['Secara teknis mungkin', 'Akan dikerjakan'],
          ['Kalau tidak ada halangan', 'Tanggalnya aman'],
          ['Versi paling sederhana', 'Versi yang mereka bayangkan'],
          ['Pekerjaan lain digeser', 'Semuanya tetap jalan']) },
      { id: 'lengkap', title: 'Kalimat “bisa” yang lengkap', body:
        p('Orang yang meminta sebenarnya menunggu tiga keterangan: kapan, sampai batas mana, dan apa yang harus dikorbankan. Dengan ketiganya mereka bisa mengambil keputusan. Tanpa itu mereka hanya bisa berharap.') +
        anatomy('Membongkar satu jawaban', 'Contoh untuk permintaan ekspor laporan ke Excel.',
          ['“Bisa, perkiraan saya Kamis sampai Jumat,', 'Waktu, ditulis sebagai rentang karena masih taksiran.'],
          ['untuk laporan bulanan saja,', 'Batas: laporan harian dan tahunan belum termasuk.'],
          ['tapi perbaikan halaman stok mundur ke minggu berikutnya.', 'Harga: sesuatu yang harus digeser.'],
          ['Setuju?”', 'Keputusan dikembalikan kepada orang yang berhak.']) +
        p('Bagian ketiga paling sering dilewati karena tidak enak diucapkan. Padahal justru di sana pilihannya berada. Orang yang tahu halaman stok akan mundur mungkin berkata, “Oh, kalau begitu stok dulu.”') },
      { id: 'urutan', title: 'Kenapa sebaiknya di akhir', body:
        p('Begitu “bisa” terucap, posisi tawarmu berubah. Pertanyaan yang kamu ajukan sesudahnya terdengar seperti mencari alasan. “Tapi kalau sudah dibayar bagaimana ya?” terasa wajar sebelum janji, dan terasa seperti mundur setelahnya.',
          'Ada alasan lain. Kita cenderung membela apa yang sudah kita ucapkan. Setelah berjanji satu jam, kamu akan cenderung mengabaikan tanda bahwa pekerjaannya besar, atau memotong pengujian supaya janjinya tampak ditepati.',
          'Menunda “bisa” tidak sama dengan menggantung orang. Balas segera, hanya isinya berbeda: “Sudah saya baca. Saya cek dulu bagian pembayarannya, nanti jam tiga saya kabari taksirannya.” Mereka mendapat kepastian tentang kabar berikutnya, dan itu sering cukup menenangkan. Tentu saja kabarnya harus benar-benar datang jam tiga.') },
      { id: 'dapur', title: 'Contoh dari dapur katering', body:
        p('Seorang calon pelanggan bertanya ke usaha katering, “Bisa untuk dua ratus orang Sabtu ini?” Pengelola yang menjawab “bisa” lalu menutup telepon baru saja mengambil risiko besar.',
          'Pengelola yang berpengalaman menjawab lain. “Bisa, kalau menunya tiga macam dan kepastiannya paling lambat Rabu. Untuk lima menu, saya perlu tambahan orang dan harganya naik.” Pelanggan langsung tahu apa yang bisa ia pilih. Tidak ada yang merasa ditolak, dan dapurnya tidak ambruk di hari Sabtu.',
          'Kamu bisa meniru susunannya: syarat, tenggat, dan pilihan yang lebih mahal kalau syaratnya mau dilonggarkan.',
          'Perhatikan juga bahwa ia tidak menjelaskan jumlah kompor atau jadwal belanjanya. Pelanggan hanya mendengar hal yang memengaruhi pilihannya. Begitu pula denganmu: rincian teknis boleh disimpan, kecuali kalau memang mengubah waktu, batas, atau harganya.') },
      { id: 'batas', title: 'Kapan “bisa” saja sudah cukup', body:
        p('Kalau pekerjaannya selesai dalam beberapa menit dan akibatnya mudah dibalikkan, jawab “bisa” dan kerjakan. Teman satu tim yang sudah lama bekerja bersamamu juga sering membaca sisa kalimatnya dengan benar, sebab kalian berbagi konteks yang sama.',
          'Sebaliknya, ada saatnya jawaban jujurnya adalah “belum tahu”. Itu sah, asalkan diikuti cara mencari tahunya. “Belum tahu. Beri saya dua jam untuk mencoba koneksinya, setelah itu saya bisa memberi rentang.” Bandingkan dengan “kayaknya bisa”, yang terdengar lebih ramah tetapi menyembunyikan keraguan yang sama.',
          'Mulai besok, perlakukan “bisa” seperti tanda tangan. Boleh dibubuhkan kapan pun kamu mau, setelah isi suratnya selesai kamu baca. Kalau kamu belum sanggup melanjutkan kalimatnya dengan waktu, batas, dan harga, simpan dulu penanya.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w01-34-tidak-semua-perlu-ditanyai',
    title: 'Mitos: Semua Permintaan Harus Ditanyai Sampai Tuntas',
    excerpt: 'Setelah belajar bertanya, muncul godaan baru: menginterogasi semuanya. Rasa ingin tahu juga perlu takaran, dan takarannya bisa dipelajari.',
    tags: ['Prioritas', 'Kerja tim'],
    lead: 'Rekanmu melapor ada huruf yang hilang di halaman depan. Kamu membalas dengan lima pertanyaan. Besoknya ia menemukan salah ketik lain, dan memilih diam.',
    sections: [
      { id: 'kenapa', title: 'Godaan setelah punya palu baru', body:
        p('Anggapan ini lahir dari pengalaman yang baik. Kamu pernah bertanya satu hal, lalu dua minggu pekerjaan berubah menjadi tiga hari. Setelah itu wajar kalau setiap permintaan tampak menyimpan rahasia.',
          'Bertanya juga terasa aman. Selama kamu masih menggali, kamu belum bisa salah. Dari luar ia tampak seperti ketelitian, dan kadang memang begitu. Kadang ia hanya cara yang sopan untuk menunda.',
          'Cara membedakannya sederhana. Tanyakan pada dirimu apa yang akan kamu lakukan setelah jawabannya datang. Kalau kamu bisa menyebutkannya, pertanyaan itu bekerja. Kalau tidak, kamu mungkin hanya sedang mengulur waktu.') },
      { id: 'biaya', title: 'Pertanyaan juga punya harga', body:
        p('Setiap pertanyaan meminta orang lain berhenti, mengingat, lalu menulis. Untuk permintaan besar, harga itu murah sekali. Untuk salah ketik, menjawab pertanyaanmu bisa lebih lama daripada memperbaikinya.',
          'Harga yang lebih mahal datang pelan-pelan. Orang belajar bahwa menghubungimu itu merepotkan. Mereka mulai mengakali sendiri, menitip lewat atasan, atau berhenti melapor. Kamu kehilangan kabar kecil yang biasanya datang sebelum masalah besar.') +
        cycle('Lingkaran yang ingin dihindari', 'Dimulai dari niat teliti, berakhir dengan kabar yang tidak sampai.', 'Sepi',
          ['Laporan kecil', 'seseorang menemukan hal sepele.'], ['Lima pertanyaan', 'jawabannya lebih lama dari perbaikannya.'],
          ['Enggan', 'lain kali ia mengakali sendiri.'], ['Kabar hilang', 'masalah berikutnya ketahuan terlambat.']) },
      { id: 'takaran', title: 'Yang lebih tepat: ukur akibatnya', body:
        p('Pakai dua ukuran untuk memilih. Pertama, seberapa luas akibatnya kalau kamu salah paham. Kedua, seberapa mudah membalikkannya. Salah ketik yang keliru diperbaiki bisa diganti lagi dalam semenit. Email yang keliru terkirim ke semua pelanggan tidak bisa ditarik.') +
        quad('Seberapa banyak perlu bertanya', 'Sudut kanan atas paling pantas mendapat waktumu.',
          ['Mudah dibalik', 'Sulit dibalik'], ['Akibat luas', 'Akibat sempit'],
          [['Tanya satu hal', 'Ganti teks tombol bayar'], ['Tanya sampai jelas', 'Hapus data, ubah harga, kirim massal'], ['Langsung kerjakan', 'Salah ketik, jarak, ikon'], ['Cek sebentar', 'Hapus akun uji milik rekan']], 1) +
        p('Ukuran perubahan di kode sengaja tidak masuk peta ini. Mengganti satu angka bisa mengubah harga seluruh toko, sementara merapikan dua ratus baris CSS mungkin tidak disadari siapa pun.') },
      { id: 'cara', title: 'Bertanya hemat', body:
        p('Ada cara menjaga kehati-hatian tanpa membebani orang:') +
        ul(`${b('Cari sendiri dulu.')} Riwayat tiket, catatan rilis, dan data sering sudah menjawab. Jangan minta orang mengetik hal yang bisa kamu lihat.`,
          `${b('Tawarkan dugaan.')} “Saya anggap ini hanya untuk pembeli, betul?” lebih mudah dijawab daripada “Ini untuk siapa?”`,
          `${b('Pilih pertanyaan yang mengubah pekerjaan.')} Kalau apa pun jawabannya kamu akan mengerjakan hal yang sama, lewati saja.`,
          `${b('Kerjakan yang jelas, tanyakan sisanya.')} Perbaikan teks bisa jalan sambil menunggu kabar tentang aturannya.`,
          `${b('Tutup lingkarannya.')} Balas “sudah dibetulkan, terima kasih laporannya”. Kalimat itu mengundang laporan berikutnya.`) +
        p('Kebiasaan menawarkan dugaan paling cepat terasa hasilnya. Orang jauh lebih mudah mengoreksi kalimat yang salah daripada mengisi kertas kosong. Sebutkan juga apa yang akan terjadi kalau mereka diam: “Kalau tidak ada koreksi sampai besok siang, saya pakai aturan ini.” Pakai hanya untuk hal yang mudah dibalikkan.') },
      { id: 'benar', title: 'Kapan menanyai semuanya memang benar', body:
        p('Ada pekerjaan yang menuntut pertanyaan lengkap walau terlihat sepele. Alat kesehatan, sistem penggajian, akses ke data pribadi, atau perangkat yang mengendalikan mesin. Di sana, prosedur pertanyaan yang sama untuk setiap perubahan menyelamatkan orang di hari ketika semua sedang lelah.',
          'Kamu juga boleh lebih banyak bertanya ketika baru bergabung. Kamu belum punya peta tentang apa yang terhubung dengan apa. Katakan terus terang: “Saya masih baru, jadi mungkin banyak bertanya dulu.” Kebanyakan orang akan maklum, dan jumlah pertanyaanmu akan turun sendiri.',
          'Waspadai pula kebalikannya. “Ini cuma ganti teks” kadang menyentuh syarat pengembalian dana atau harga yang sudah dicetak di brosur. Teksnya kecil, janjinya besar. Karena itu sepuluh detik untuk memeriksa akibat tetap dipakai pada semua permintaan. Setelah sepuluh detik itu, sebagian besar boleh langsung dikerjakan.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w01-35-contoh-pakai-tiga-pertanyaan',
    title: 'Memakai Tiga Pertanyaan dari Pesan Masuk sampai Taksiran',
    excerpt: 'Satu contoh utuh: permintaan notifikasi di aplikasi laundry, ditanyai tiga kali, lalu berubah menjadi versi kecil dengan taksiran yang masuk akal.',
    tags: ['Requirement', 'Estimasi'],
    lead: 'Pesan masuk dari pengelola laundry yang memakai aplikasimu: “Tolong tambah notifikasi WhatsApp ya, cuma kirim pesan kok.” Mari kita kerjakan dari pesan itu sampai menjadi rencana.',
    sections: [
      { id: 'persiapan', title: 'Langkah 0: tulis ulang permintaannya', body:
        p('Sebelum bertanya, pisahkan apa yang kamu tahu dari apa yang kamu bayangkan. Buat catatan kecil dengan dua kolom.') +
        table(['Yang tertulis', 'Yang kamu bayangkan'],
          ['Ada notifikasi', 'Dikirim ke pelanggan'],
          ['Lewat WhatsApp', 'Otomatis, setiap status berubah'],
          ['“Cuma kirim pesan”', 'Isi pesannya tetap']) +
        p('Seluruh kolom kanan masih dugaan. Pesannya bahkan tidak menyebut siapa penerimanya. Dua menit menulis tabel ini membuatmu tahu pertanyaan mana yang paling perlu.') },
      { id: 'tanya', title: 'Langkah 1 sampai 3: ajukan satu per satu', body:
        p('Kirim pertanyaan pertama dulu, tunggu ceritanya, baru lanjutkan. Tiga pertanyaan sekaligus akan dijawab setengah-setengah.') +
        ol(`${b('Kejadian terakhirnya bagaimana?')} “Kemarin rak penuh. Cucian sudah selesai dari hari Jumat, orangnya tidak datang-datang. Pas ditelepon, dia kira belum selesai.”`,
          `${b('Siapa yang memakainya, dan dalam keadaan apa?')} “Pelanggan yang cuciannya sudah selesai. Kasir yang menandai selesai, biasanya sore, sambil melayani orang. Ada juga yang tidak mau kasih nomor.”`,
          `${b('Kalau tidak dibuat, apa yang terjadi?')} “Rak penuh terus. Sekarang kasir menelepon satu-satu tiap malam, bisa satu jam.”`) +
        p('Catat jawabannya dengan kata-kata mereka. Kalimat “dia kira belum selesai” lebih berharga daripada ringkasan “butuh notifikasi status”, karena menunjuk tepat ke hal yang harus sampai kepada pelanggan.') },
      { id: 'olah', title: 'Langkah 4: ubah jawaban menjadi batas', body:
        p('Sekarang masalahnya bisa ditulis tanpa nama fitur: pelanggan tidak tahu cuciannya sudah selesai, sehingga rak penuh. Dari situ beberapa batas muncul dengan sendirinya.') +
        ul('Cukup satu kejadian yang dikabarkan, yaitu cucian selesai. Status “sedang dicuci” tidak mengosongkan rak.',
          'Hanya pelanggan yang memberikan nomor dan bersedia dihubungi. Sisanya tetap menunggu di kasir.',
          'Kasir menekan satu tombol, karena ia bekerja sambil melayani orang.') +
        p('Ada juga dua jalan teknis. Pengiriman otomatis lewat WhatsApp Business Platform memerlukan akun bisnis, templat pesan yang disetujui, dan biaya sesuai ketentuan yang berlaku. Jalan kedua lebih sederhana: tombol yang membuka WhatsApp dengan nomor dan isi pesan sudah terisi, lalu kasir menekan kirim.') +
        vs('Dua ukuran jawaban', 'Otomatis penuh', 'Tombol “Kabari”',
          ['Mendaftar dan menunggu persetujuan', 'Memakai WhatsApp yang sudah ada'],
          ['Ada biaya pengiriman', 'Tidak ada biaya layanan baru'],
          ['Kasir tidak melakukan apa-apa', 'Kasir menekan dua kali'],
          ['Perlu menangani pesan gagal', 'Kasir melihat sendiri hasilnya']) },
      { id: 'jawab', title: 'Langkah 5: jawab dengan lengkap', body:
        p('Baru sekarang kata “bisa” muncul, dan ia datang bersama teman-temannya.') +
        quote('“Bisa. Saya usul tombol Kabari di cucian yang sudah selesai. Ditekan, WhatsApp terbuka dengan pesan siap kirim. Perkiraan satu sampai dua hari. Belum otomatis, jadi kasir masih menekan kirim. Kita coba dua minggu. Kalau masih merepotkan, baru kita hitung biaya versi otomatisnya. Cocok?”') +
        range('Contoh taksiran', 'Angka ilustrasi. Persetujuan pihak luar tidak bisa kamu percepat, jadi rentangnya lebar.', 'hari', 15,
          { name: 'Tombol Kabari', from: 1, to: 2 }, { name: 'Otomatis penuh', from: 5, to: 15, note: 'termasuk menunggu' }) +
        p('Pengelola laundry mungkin memilih yang otomatis, dan itu keputusan yang sah kalau satu jam setiap malam memang mahal baginya. Bedanya, ia memilih setelah melihat harga keduanya.',
          'Perhatikan batas metodenya. Semua jawaban datang dari satu orang di satu cabang. Kalau ada cabang lain, tanyakan satu kejadian dari sana juga sebelum aturan itu ditanam di sistem.') },
      { id: 'templat', title: 'Templat untuk ditempel', body:
        pre('Permintaan  : ...\nKejadian    : (kapan, siapa, apa akibatnya)\nPemakai     : (siapa, sedang apa, siapa yang tidak boleh)\nKalau tidak : (biaya sekarang, seberapa sering)\nMasalah     : satu kalimat tanpa nama fitur\nJawaban     : bisa [kapan], sampai [batas], dengan [harga]') +
        checks('Siap menyebut angka?',
          'Ada satu kejadian nyata, lengkap dengan akibatnya.',
          'Kamu tahu siapa yang memakai dan sedang apa.',
          'Masalahnya bisa ditulis tanpa kata tombol, kolom, atau halaman.',
          'Ada minimal dua pilihan ukuran.',
          'Yang tidak tertangani sudah disebut.') +
        p('Pakai sekali saja dulu, pada permintaan berikutnya yang diawali kata “cuma”. Setelah selesai, bandingkan taksiranmu dengan kenyataannya dan tulis selisihnya di bawah templat. Beberapa kali mengisi, kamu akan tahu baris mana yang paling sering kamu tebak.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w01-36-pertanyaan-keempatmu',
    title: 'Apa Pertanyaan Keempatmu?',
    excerpt: 'Tiga pertanyaan cocok untuk banyak keadaan, tetapi kesalahanmu punya pola sendiri. Telusuri pola itu dan temukan satu pertanyaan milikmu.',
    tags: ['Refleksi', 'Kebiasaan'],
    lead: 'Kejadian terakhirnya apa, siapa yang memakai, apa akibatnya kalau tidak dibuat. Ketiganya berlaku untuk hampir semua orang. Pertanyaan keempat sebaiknya datang dari luka yang memang milikmu.',
    sections: [
      { id: 'pola', title: 'Kejutanmu punya pola', body:
        p('Coba ingat beberapa pekerjaan terakhir yang meleset. Mungkin yang satu telat karena menunggu akses, yang lain telat karena ternyata ada tim lain yang memakai data yang sama. Kalau disusun berdampingan, sering terlihat bahwa kejutannya itu-itu juga.',
          'Pola itu bergantung pada tempatmu bekerja dan caramu berpikir. Programmer di perusahaan besar sering tersandung izin dan ketergantungan. Pekerja lepas sering tersandung pertanyaan siapa yang berhak menyetujui. Daftar pertanyaan orang lain tidak akan menangkap semuanya.') },
      { id: 'telusur', title: 'Tiga pekerjaan, satu catatan', body:
        p('Ambil tiga pekerjaan yang hasilnya jauh dari perkiraanmu. Untuk masing-masing, jawab dengan satu kalimat:') +
        ol('Apa yang baru kamu ketahui setelah terlambat?',
          'Siapa yang sebenarnya sudah tahu sejak awal?',
          'Kalimat apa yang seandainya kamu tanyakan di hari pertama akan membukanya?') +
        p('Pertanyaan kedua sering paling menampar. Keterangan yang kamu butuhkan biasanya sudah ada di kepala seseorang. Ia tidak menyebutkannya karena mengira kamu sudah tahu, atau karena tidak ada yang bertanya.') +
        p('Ini contoh isian untuk satu pekerjaan, sebagai ilustrasi:') +
        fig('Dari kejutan ke pertanyaan', 'Baca dari kiri ke kanan, lalu isi dengan kejadianmu sendiri.',
          row(node('Kejutan', 'Laporan lain ikut rusak'), arr(), node('Yang sudah tahu', 'Tim keuangan'), arr(), node('Pertanyaannya', '“Siapa lagi yang memakai data ini?”', true))) },
      { id: 'baca', title: 'Membaca jawabanmu', body:
        p('Lihat kalimat ketiga dari setiap pekerjaan. Kira-kira ia jatuh ke salah satu golongan ini:') +
        table(['Kejutanmu soal', 'Calon pertanyaan keempat'],
          ['Orang lain yang terdampak', '“Siapa lagi yang memakai data atau halaman ini?”'],
          ['Tenggat yang tersembunyi', '“Ada tanggal yang tidak boleh lewat?”'],
          ['Persetujuan yang berubah', '“Siapa yang memutuskan ini sudah selesai?”'],
          ['Hasil yang tidak sesuai bayangan', '“Kalau sudah jadi, apa yang pertama kamu lakukan dengannya?”'],
          ['Usaha lama yang gagal', '“Pernah dicoba sebelumnya? Kenapa berhenti?”'],
          ['Kerusakan setelah rilis', '“Kalau ini salah, bagaimana kita tahu dan membatalkannya?”']) +
        p('Kalau ketiganya jatuh di golongan yang sama, pertanyaanmu sudah ketemu. Kalau tersebar, pilih yang akibatnya paling mahal. Kalau semuanya jatuh di “hasil tidak sesuai bayangan”, mungkin yang kurang adalah contoh: gambar kasar yang ditunjukkan di hari pertama bisa menolong lebih banyak daripada pertanyaan tambahan.',
          'Kalau kamu tidak menemukan apa pun, curigai catatannya. Kejutan mudah dilupakan begitu pekerjaan selesai. Minta satu rekan mengingatkanmu pada pekerjaan yang paling seru terakhir kali.') },
      { id: 'uji', title: 'Uji sebelum dipasang', body:
        p('Pertanyaan yang bagus pendek, bisa dijawab orang yang meminta, dan jawabannya mengubah apa yang kamu kerjakan. “Apakah ini scalable?” memang pendek, tetapi orang yang meminta jarang bisa menjawabnya. “Kira-kira berapa orang yang memakainya di jam paling ramai?” menggali hal yang sama dan bisa dijawab siapa pun.') +
        checks('Layak jadi pertanyaan keempat?',
          'Bisa diucapkan dalam satu napas.',
          'Tidak memakai istilah teknis.',
          'Orang yang meminta mungkin tahu jawabannya.',
          'Jawaban yang berbeda membuatmu bekerja dengan cara berbeda.',
          'Setidaknya sekali ia akan menyelamatkanmu di masa lalu.') +
        p('Berhentilah di empat. Setiap tambahan membuat daftar lebih lengkap dan lebih jarang dipakai. Kalau kelak ada pertanyaan kelima yang terasa penting, lihat apakah salah satu yang lama sudah menjadi refleks dan boleh turun dari kertas.') },
      { id: 'langkah', title: 'Satu langkah untuk minggu kerja berikutnya', body:
        p('Tulis pertanyaanmu di bawah tiga yang sudah ada, dengan kata-kata yang biasa kamu pakai saat bicara. Pakai pada satu permintaan. Setelah pekerjaannya selesai, tulis satu hal: apakah jawabannya mengubah sesuatu?',
          'Kalau tiga kali berturut-turut tidak ada yang berubah, ganti. Pertanyaan itu mungkin cocok untuk pekerjaanmu yang dulu, sementara kejutanmu sekarang sudah pindah tempat.',
          'Jangan buru-buru menilai dari satu percobaan. Pertanyaan tentang tenggat, misalnya, akan terasa sia-sia pada pekerjaan yang memang santai, lalu sangat berharga pada laporan yang harus dikirim akhir bulan.',
          'Tanyakan juga pertanyaan keempat milik rekanmu. Orang gudang, penguji, dan layanan pelanggan punya luka yang berbeda darimu. Satu pertanyaan dari masing-masing bisa menjadi daftar periksa tim yang jauh lebih jujur daripada templat mana pun.') },
    ],
  },
];
