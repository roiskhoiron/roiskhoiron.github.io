import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, iceberg, anatomy, screens, receipt, fig, row, node, arr } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w03-07-datanya-memang-belum-ada',
    title: '“Datanya Memang Belum Ada”, Tapi Siapa yang Tahu?',
    excerpt: 'Jawabanmu benar menurut kode, dan pengguna tetap bingung. Lihat bagaimana sebuah penjelasan bisa lengkap di kepala tim tetapi hilang dari layar.',
    tags: ['Desain layar', 'Komunikasi'],
    lead: 'Kamu memeriksa laporan itu, menemukan semuanya berjalan wajar, dan menjawab dengan tenang. Satu-satunya orang yang belum mendengar jawaban itu adalah penggunanya.',
    sections: [
      { id: 'laporan', title: 'Laporan yang selesai dalam dua menit', body:
        p('Kamu menangani aplikasi pengelola laundry. Rekan dari dukungan pelanggan meneruskan kabar: seorang pemilik laundry baru bilang halaman Layanan di akunnya kosong. Kamu memeriksa. Permintaan data berhasil, server menjawab dengan daftar tanpa isi, tidak ada kesalahan tercatat.',
          'Kamu membalas, “Oh, itu normal. Datanya memang belum ada. Nanti kalau dia menambah layanan, muncul.” Bagimu kasusnya selesai.',
          'Rekanmu lalu bertanya, “Menambahnya dari mana?” Kamu menjawab: ikon plus di pojok kanan atas. Ia membuka aplikasinya, mencari cukup lama, dan menemukan ikon abu-abu muda yang hampir menyatu dengan latar. Orang yang setiap hari bekerja dengan aplikasi ini pun harus mencarinya.') },
      { id: 'benar', title: 'Benar menurut siapa', body:
        p('Mari akui bagian yang benar. Kodenya meminta daftar, menerima daftar, dan menampilkan persis yang diterima. Nol layanan digambar sebagai nol baris. Kalau ada pemeriksaan otomatis, semuanya lulus.',
          'Namun kata “normal” dalam jawabanmu bersandar pada informasi yang tidak dimiliki pengguna. Kamu tahu akun baru dimulai tanpa layanan. Kamu bisa membuka catatan server. Kamu tahu arti ikon plus itu karena ikut meletakkannya di sana. Pengguna hanya punya layar, dan layar itu tidak menyebut satu pun dari ketiganya.') +
        fig('Tempat penjelasannya berhenti', 'Informasinya ada dan sudah berpindah beberapa kali. Ia berhenti satu langkah sebelum orang yang membutuhkannya.',
          row(node('Server', 'daftar kosong, berhasil'), arr(), node('Kamu', '“belum ada data”'), arr(), node('Rekanmu', '“oh, begitu”'), arr('putus'), node('Pengguna', 'melihat putih', true))) },
      { id: 'tiga', title: 'Tiga hal yang seharusnya sampai', body:
        p('Kalau jawaban lengkapmu dibongkar, isinya ternyata tiga keterangan. Ketiganya bisa ditulis di layar tanpa istilah teknis.') +
        ol(b('Keadaannya.') + ' Aplikasi berjalan dan datanya sudah diperiksa. Memang belum ada isinya.',
          b('Sebabnya.') + ' Akun ini baru, jadi belum ada layanan yang didaftarkan.',
          b('Jalan keluarnya.') + ' Daftarkan layanan pertama, misalnya cuci kering per kilogram, lewat tombol ini.') +
        p('Pemilik laundry tadi tidak membutuhkan penjelasan tentang server. Ia ingin tahu apakah uangnya aman dipakai berlangganan aplikasi ini, dan apa yang harus dilakukan sebelum pelanggan pertama datang membawa cucian.') +
        screens('Jawaban yang sama, dua tempat', 'Di kiri, penjelasannya tersimpan di percakapan tim. Di kanan, ia berada di tempat kebingungan terjadi.',
          { name: 'Sebelum', state: 'empty', text: 'Layanan' },
          { name: 'Sesudah', state: 'empty', text: 'Belum ada layanan. Daftarkan yang pertama, misalnya cuci kering.', button: 'Tambah layanan' }) },
      { id: 'kenapa', title: 'Mengapa kita berhenti di “itu normal”', body:
        p('Ada alasan yang manusiawi. Laporan masuk terasa seperti tuduhan, jadi hal pertama yang kamu cari adalah kesalahan di kodemu. Begitu tidak ditemukan, rasa lega datang, dan lega mudah tertukar dengan selesai.',
          'Alat kerja ikut mendorong ke arah itu. Banyak papan tugas menyediakan label seperti “berjalan sesuai rancangan”, yang membuat laporan bisa ditutup dengan rapi. Label itu menjawab pertanyaan “apakah kodenya salah?” dan membiarkan pertanyaan “apakah rancangannya sudah menolong?” tanpa pemilik.',
          'Akibatnya, penjelasan yang sama harus diucapkan lagi untuk pemilik laundry berikutnya. Setiap kali diucapkan, ia terasa murah. Kalau dijumlahkan dalam setahun, ia jauh lebih mahal daripada satu kalimat di layar.') },
      { id: 'kebiasaan', title: 'Ubah jawaban menjadi pekerjaan kecil', body:
        p('Kamu tidak perlu melarang diri mengatakan “itu normal”. Jadikan kalimat itu pemicu. Setiap kali mengucapkannya, teruskan dengan satu pertanyaan: ' + b('di mana pengguna bisa membaca ini?')) +
        table(['Jawabannya', 'Tindakanmu'],
          ['Sudah ada di layar yang sama', 'Cek apakah cukup terlihat'],
          ['Ada di halaman bantuan', 'Pindahkan intinya ke layar'],
          ['Hanya ada di kepala tim', 'Tulis kalimatnya hari itu juga'],
          ['Tidak ada yang yakin', 'Rancangannya yang perlu dibahas']) +
        p('Baris terakhir sering mengejutkan. Kadang “itu normal” ternyata berarti “sejak dulu begitu”, dan tidak seorang pun ingat alasannya.') },
      { id: 'batas', title: 'Tidak semua hal normal perlu diumumkan', body:
        p('Kalau setiap perilaku diberi keterangan, layar akan penuh tulisan dan orang berhenti membaca. Jelaskan yang menghentikan langkah atau menimbulkan dugaan keliru. Sisanya cukup berperilaku seperti yang diharapkan.',
          'Perlu juga dibedakan antara menjelaskan dan membela diri. Kalau kalimat penjelasannya menjadi sangat panjang, mungkin alurnya yang terlalu rumit. Pada saat itu, tambahan teks hanya menjadi tambalan, dan pekerjaan yang lebih baik adalah menyederhanakan langkahnya.',
          'Untuk halaman Layanan tadi, satu kalimat dan satu tombol sudah cukup. Pemilik laundry berikutnya tidak perlu menghubungi siapa pun, dan kamu tidak perlu menjawab “itu normal” sekali lagi.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w03-08-tombol-seukuran-kuku',
    title: '“Kamu Yakin Dia Tahu Itu Tombol?”',
    excerpt: 'Rekanmu mendekatkan ponsel ke wajahnya untuk mencari tombol yang menurutmu jelas. Beberapa detik itu layak dijadikan alasan untuk membuka ulang desainnya.',
    tags: ['Desain layar', 'Dukungan pelanggan'],
    lead: 'Kamu sudah siap menjawab. Lalu kamu melihat matanya bergerak ke pojok kiri, ke tengah, ke bawah, dan jawabanmu tertahan di ujung lidah.',
    sections: [
      { id: 'adegan', title: 'Beberapa detik yang canggung', body:
        p('Kamu membuat aplikasi untuk bengkel motor. Rekan dari dukungan pelanggan datang membawa pertanyaan pelanggan: bagaimana cara mencatat motor yang baru masuk? Menurutmu gampang sekali.') +
        chat('Percakapan di samping meja', 'Pertanyaan terakhir terdengar ringan, tetapi ia menggugat anggapan yang belum pernah kamu periksa.',
          { who: 'Kamu', text: 'Tinggal tekan plus, pojok kanan atas.', me: true },
          { who: 'Dukungan', text: 'Sebentar... yang abu-abu ini?' },
          { who: 'Kamu', text: 'Iya, itu.', me: true },
          { who: 'Dukungan', text: 'Kamu yakin orang bengkel tahu ini tombol?' }) +
        p('Tombolnya memang ada. Kamu bisa menunjuknya. Hanya saja, orang yang memegang ponsel sambil tangannya berminyak tidak punya kamu di sampingnya untuk menunjuk.') },
      { id: 'terjadi', title: 'Ada di layar belum tentu terlihat', body:
        p('Kamu menemukan tombol itu dalam sekejap karena jarimu hafal letaknya. Mata yang belum hafal bekerja lain. Ia mencari benda yang tampak bisa ditekan, dan tombol ini gagal memberi isyaratnya: warnanya samar, bentuknya kecil, dan ia tidak punya nama.',
          'Ikon tanpa tulisan juga menumpang pada kebiasaan. Tanda plus umum dipakai untuk menambah sesuatu, tetapi sesuatu yang mana? Motor baru, catatan servis, atau anggota bengkel? Di layar kosong, tidak ada petunjuk lain untuk menjawabnya.') +
        anatomy('Membaca ulang petunjukmu', 'Kalimat lisanmu ternyata menyimpan tiga pengetahuan yang tidak dimiliki pengguna.',
          ['Tinggal tekan', 'Anggapan bahwa bendanya terlihat seperti sesuatu yang bisa ditekan.'],
          ['plus,', 'Anggapan bahwa artinya sudah jelas tanpa nama.'],
          ['pojok kanan atas.', 'Lokasi yang harus disebut, karena matanya tidak diarahkan ke sana.']) },
      { id: 'tanda', title: 'Tanda bahwa sebuah tombol tersembunyi', body:
        p('Kamu jarang mendapat laporan berbunyi “tombolnya sulit dilihat”, sebab orang yang tidak melihatnya tidak tahu ada tombol di sana. Yang datang biasanya tanda tidak langsung:') +
        ul('Pertanyaan “dari mana menambahnya?” muncul lebih dari sekali.',
          'Kamu selalu menyebut letaknya saat menjelaskan.',
          'Panduan pengguna memuat gambar dengan lingkaran merah di sekitar tombol itu.',
          'Orang menekan judul atau ruang kosong, seolah berharap ada yang terbuka.',
          'Pengguna baru berhenti di layar yang sama, sedangkan pengguna lama lancar.') +
        p('Lingkaran merah di panduan paling mudah dijadikan pegangan. Kalau sebuah tombol perlu dilingkari supaya terlihat, lingkaran itu sedang melakukan tugas yang seharusnya dilakukan desainnya.') },
      { id: 'sepuluh', title: 'Yang bisa kamu kerjakan sekarang juga', body:
        p('Rekanmu masih berdiri di sana. Manfaatkan, karena ia baru saja memberimu mata yang segar.') +
        story('Sepuluh menit di samping meja', 'Pembagian waktu hanya contoh. Tidak ada kode yang perlu diubah pada tahap ini.',
          { at: 'Menit 0–1', title: 'Berhenti menunjuk', text: 'Jangan beri tahu letak apa pun lagi.' },
          { at: 'Menit 1–3', title: 'Minta ia mencoba', text: '“Coba catat satu motor.” Amati jarinya, jangan komentari.' },
          { at: 'Menit 3–5', title: 'Tanya dugaannya', text: '“Tadi pertama kali mencari di mana?” Catat tempatnya.', tag: 'calon letak' },
          { at: 'Menit 5–8', title: 'Lihat dari jauh', text: 'Pegang ponsel sejauh lengan, kecilkan cahayanya. Masih tampak?' },
          { at: 'Menit 8–10', title: 'Tulis satu usulan', text: 'Tombol bernama “Catat motor masuk” di tengah layar kosong.', mood: 'up' }) +
        p('Tempat pertama yang ia cari adalah informasi terbaik dari seluruh percakapan. Kalau ia melihat ke tengah layar, tengah layar layak menjadi rumah barunya.') },
      { id: 'perbaiki', title: 'Memperbaiki tanpa merombak', body:
        vs('Tombol di layar kosong', 'Sekarang', 'Usulan',
          ['Ikon plus saja', 'Tulisan “Catat motor masuk”'],
          ['Abu-abu muda di latar putih', 'Warna yang jelas terbaca'],
          ['Pojok atas, sulit dijangkau', 'Tengah layar, dekat kalimatnya'],
          ['Area tekan sempit', 'Lega untuk ibu jari']) +
        p('Soal kontras dan ukuran, kamu tidak perlu mengandalkan selera. Panduan aksesibilitas WCAG menetapkan kontras minimal 3 banding 1 untuk komponen antarmuka yang diperlukan agar bisa dikenali, dan 4,5 banding 1 untuk teks ukuran biasa. Untuk area tekan, WCAG 2.2 menetapkan minimal 24 × 24 piksel CSS pada tingkat AA dengan beberapa pengecualian. Banyak panduan platform menyarankan yang lebih besar, sekitar 44 sampai 48.') },
      { id: 'kecuali', title: 'Kapan ikon kecil masih pantas', body:
        p('Setelah daftar motor terisi, layarnya punya urusan lain. Tombol besar di tengah akan mengganggu, jadi memindahkannya ke tempat yang lebih tenang masuk akal. Ikon ringkas juga wajar untuk tindakan yang jarang dipakai atau alat yang digunakan orang yang sama setiap hari.',
          'Yang perlu dijaga adalah saat perkenalannya. Orang perlu bertemu tindakan itu dalam bentuk yang jelas setidaknya sekali, sebelum kamu meringkasnya. Dan kalau rekan di sebelahmu masih harus mendekatkan ponsel ke wajah, saatnya meringkas belum tiba.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w03-09-benar-di-kode-bisu-di-layar',
    title: 'Benar di Kode, Bisu di Layar',
    excerpt: 'Program bisa memenuhi semua perintah dan tetap gagal menyampaikan apa yang terjadi. Pahami jarak antara hasil yang benar dan hasil yang bisa dimengerti.',
    tags: ['Desain layar', 'Cara berpikir'],
    lead: 'Kode berbicara kepada mesin, layar berbicara kepada orang. Menyelesaikan pembicaraan yang pertama tidak otomatis menyelesaikan yang kedua.',
    sections: [
      { id: 'prinsip', title: 'Dua syarat untuk satu hasil', body:
        p('Ketika sebuah fitur disebut berfungsi, sebenarnya ada dua hal yang harus terpenuhi. Pertama, sistem mencapai keadaan yang tepat. Kedua, orang yang memakainya ' + b('tahu bahwa keadaan itu sudah tercapai dan apa artinya.'),
          'Syarat pertama bisa diperiksa mesin. Kamu menulis pengujian, membaca catatan server, memeriksa isi basis data. Syarat kedua tidak muncul di sana. Tidak ada pengujian yang gagal karena seseorang mengernyitkan dahi.',
          'Karena hanya syarat pertama yang memberi tanda merah, syarat kedua mudah terlupa. Fitur dinyatakan benar, dan layarnya tetap bisu.') },
      { id: 'jarak', title: 'Kamu dan pengguna melihat dari sisi berbeda', body:
        p('Ambil contoh aplikasi bank. Nasabah membuka riwayat transaksi dengan rentang tujuh hari terakhir, sementara transaksi terakhirnya terjadi bulan lalu. Hasilnya nol baris, dan itu tepat.') +
        table(['Yang terjadi', 'Yang kamu tahu', 'Yang nasabah lihat'],
          ['Saringan 7 hari aktif', 'Tertulis di permintaan data', 'Label kecil di atas'],
          ['Tidak ada transaksi cocok', 'Server menjawab kosong', 'Ruang putih'],
          ['Transaksi lama tetap aman', 'Ada di basis data', 'Tidak ada petunjuk']) +
        p('Bagi nasabah, daftar kosong di aplikasi bank bisa berarti uangnya bermasalah. Ia tidak punya cara memeriksa dugaan itu dari layar. Kalimat “Tidak ada transaksi dalam 7 hari terakhir” disertai tombol “Lihat 3 bulan” mengubah kecemasan menjadi satu tindakan ringan.') },
      { id: 'kenapa', title: 'Mengapa kode cenderung bisu', body:
        p('Perulangan yang menggambar daftar punya sifat sederhana: untuk setiap barang, gambar satu baris. Kalau barangnya nol, ia menggambar nol baris tanpa protes. Dalam bahasa pemrograman, ini perilaku yang rapi. Tidak ada cabang khusus, tidak ada kesalahan.',
          'Maknanya baru muncul kalau seseorang menuliskannya. Komputer tidak tahu bahwa ' + c('[]') + ' pada akun baru berarti “selamat datang”, pada hasil pencarian berarti “coba kata lain”, dan pada daftar tunggakan berarti “kamu bebas utang”. Datanya sama persis. Artinya datang dari situasi, dan situasi itu hanya diketahui manusia.') +
        vs('Satu daftar kosong, banyak arti', 'Tempatnya', 'Artinya bagi orang',
          ['Kontak di akun baru', 'Silakan tambahkan yang pertama'],
          ['Hasil pencarian', 'Kata kuncinya belum cocok'],
          ['Transaksi yang disaring', 'Rentang waktunya terlalu sempit'],
          ['Tagihan jatuh tempo', 'Tidak ada yang perlu dibayar'],
          ['Folder kiriman rekan', 'Belum ada yang dibagikan, tunggu saja']) },
      { id: 'domain-lain', title: 'Contoh di luar layar: lift dan loket', body:
        p('Kamu menekan tombol lift. Mesinnya menerima panggilan dan kabin mulai bergerak dari lantai dua belas. Kalau lampu tombolnya mati, kamu akan menekan lagi, lalu lagi, dan mulai melirik tangga. Mesinnya benar sejak tekanan pertama. Yang hilang hanya kabar.',
          'Loket kelurahan mengalami hal serupa. Berkasmu mungkin sedang diproses dengan baik di ruang belakang. Selama tidak ada yang mengatakannya, kamu duduk sambil menduga berkasnya terselip. Petugas yang berkata “sedang ditandatangani, kira-kira lima belas menit” tidak mempercepat apa pun, tetapi mengubah seluruh rasa menunggunya.') },
      { id: 'uji', title: 'Menguji syarat yang kedua', body:
        p('Kamu bisa memasukkan syarat kedua ke cara kerja sehari-hari dengan latihan pendek. Tutup editor dan alat pengembang, sisakan layarnya. Lalu jawab tiga pertanyaan hanya dari yang terlihat:') +
        ul('Apa yang baru saja terjadi?', 'Kenapa hasilnya seperti ini?', 'Apa yang bisa dilakukan sekarang?') +
        p('Kalau kamu menjawab dengan bantuan ingatan tentang kodenya, jawaban itu tidak dihitung. Beri tanda pada pertanyaan yang tidak terjawab. Di situlah layar perlu bicara.',
          'Sebagian dari syarat ini tetap bisa dijaga mesin setelah kamu memutuskannya. Pengujian dapat memastikan bahwa ketika daftar kosong, teks penjelas dan tombolnya muncul. Mesin tidak bisa menilai apakah kalimatnya mudah dipahami, tetapi ia bisa mencegah kalimat itu hilang tanpa sengaja.') },
      { id: 'batas', title: 'Di mana diam sudah tepat', body:
        p('Sistem yang mengabarkan segalanya juga melelahkan. Simpan otomatis yang memunculkan pemberitahuan setiap beberapa detik akan dibenci. Untuk hal yang rutin dan sesuai harapan, tanda halus seperti tulisan kecil “Tersimpan” sudah memadai.',
          'Hal yang mengandung risiko keamanan juga butuh kehati-hatian. Halaman masuk sengaja tidak memberi tahu apakah surelnya terdaftar, supaya orang jahat tidak bisa menebak daftar pengguna. Diam di sana adalah keputusan yang punya alasan.',
          'Ukuran praktisnya adalah selisih antara harapan dan hasil. Semakin jauh hasil dari yang diharapkan orang, semakin besar kebutuhan layar untuk bicara. Daftar kosong hampir selalu berada di sisi yang jauh, karena orang membuka daftar untuk melihat sesuatu.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w03-10-log-bersih-pengguna-bingung',
    title: 'Mitos: Log Bersih Berarti Tidak Ada Masalah',
    excerpt: 'Kebingungan tidak melempar exception. Kenali apa yang bisa dan tidak bisa dilihat catatan kesalahan, lalu lengkapi dengan tanda dari orang sungguhan.',
    tags: ['Pemantauan', 'Riset pengguna'],
    lead: 'Dasbor pemantauan berwarna hijau dari ujung ke ujung. Pada saat yang sama, seseorang menatap layar pendaftaranmu selama satu menit, lalu menutupnya.',
    sections: [
      { id: 'terasa-benar', title: 'Hijau memang menenangkan', body:
        p('Kepercayaan pada log punya dasar yang kuat. Banyak masalah serius pertama kali ketahuan dari sana: pembayaran yang gagal, koneksi basis data yang putus, server yang kehabisan memori. Setelah beberapa kali diselamatkan, wajar kalau kamu menganggapnya sebagai mata yang melihat segalanya.',
          'Log juga terasa objektif. Keluhan pengguna samar dan kadang emosional, sedangkan catatan kesalahan punya waktu, kode, dan baris. Ketika keduanya bertentangan, orang teknis cenderung memihak yang punya nomor baris.',
          'Hanya saja, log mencatat apa yang ' + b('kamu suruh') + ' untuk dicatat. Program melapor ketika aturannya sendiri dilanggar. Kalau aturannya tidak pernah menyebut “orang harus mengerti layar ini”, pelanggarannya tidak akan pernah muncul.') },
      { id: 'contoh', title: 'Satu jam yang terlihat sempurna', body:
        p('Bayangkan situs pendaftaran kursus menjahit. Kelas malam sudah penuh, jadi sistem menampilkan daftar jadwal tanpa kelas malam. Tidak ada keterangan apa pun. Inilah dua catatan dari jam yang sama:') +
        story('Jam yang sama, dua pengalaman', 'Contoh kejadian. Dari sisi server, semuanya berhasil.',
          { at: '19.02', title: 'Halaman jadwal dibuka', text: 'Server: berhasil. Orangnya: mencari kelas malam yang dilihat di brosur.' },
          { at: '19.03', title: 'Halaman dimuat ulang', text: 'Server: berhasil lagi. Orangnya: mengira datanya belum lengkap.', tag: 'tanda' },
          { at: '19.05', title: 'Halaman kontak dibuka', text: 'Server: berhasil. Orangnya: mencari nomor telepon.', tag: 'tanda' },
          { at: '19.06', title: 'Situs ditutup', text: 'Server: tidak mencatat apa-apa. Orangnya: mendaftar di tempat lain.', mood: 'down' }) +
        p('Tidak ada satu kesalahan pun untuk diperbaiki. Yang hilang hanya satu baris: “Kelas malam penuh. Masuk daftar tunggu?”') },
      { id: 'harga', title: 'Biaya mempercayai mitos ini', body:
        p('Kerugian langsungnya adalah pengguna yang pergi. Kerugian yang lebih lama terasa adalah hubungan antarbagian. Dukungan pelanggan membawa cerita, kamu menjawab “di log tidak ada apa-apa”, dan setelah beberapa kali mereka berhenti bercerita. Satu-satunya sumber yang bisa melihat kebingungan ikut tertutup.') +
        receipt('Struk: “di log aman kok”', 'Contoh rincian biaya. Tidak satu pun muncul di dasbor pemantauan.', 'dibayar tanpa sadar',
          ['Calon peserta yang pindah', 'tidak tercatat'],
          ['Pertanyaan yang sama berulang', 'waktu rekanmu'],
          ['Laporan yang tidak lagi diteruskan', 'telinga yang hilang'],
          ['Perbaikan di tempat yang salah', 'jam kerjamu']) },
      { id: 'ganti', title: 'Lengkapi mata yang satu dengan yang lain', body:
        p('Log tetap penting. Yang perlu diganti adalah anggapan bahwa ia cukup sendirian. Bagi tugasnya sesuai kemampuan masing-masing sumber.') +
        table(['Sumber', 'Bagus untuk melihat', 'Buta terhadap'],
          ['Log kesalahan', 'Kegagalan program', 'Orang yang bingung'],
          ['Catatan penggunaan', 'Langkah yang terputus', 'Alasan di baliknya'],
          ['Dukungan pelanggan', 'Pertanyaan yang berulang', 'Orang yang diam'],
          ['Mengamati pemakai', 'Keraguan dan salah tafsir', 'Seberapa sering terjadi']) +
        p('Perhatikan bahwa kolom kanan selalu terisi. Tidak ada sumber yang lengkap, jadi dua sumber yang berbeda lebih berguna daripada satu sumber yang diperdalam.',
          'Langkah murah untuk memulai: tanyakan kepada bagian dukungan, “Pertanyaan apa yang minggu ini kamu jawab lebih dari dua kali?” Lalu cari layar yang membuat pertanyaan itu muncul.') },
      { id: 'catat', title: 'Beberapa kebingungan bisa diberi jejak', body:
        p('Kebingungan memang tidak melempar exception, tetapi kadang meninggalkan pola. Kamu bisa mencatat kejadian yang wajar secara teknis dan mencurigakan secara pengalaman, misalnya daftar kosong yang tampil, pencarian tanpa hasil, atau halaman yang dimuat ulang berkali-kali dalam waktu singkat.',
          'Baca pola itu sebagai undangan untuk melihat lebih dekat. Pemuatan ulang bisa berarti bingung, bisa juga berarti orang sedang menunggu kelas dibuka. Catat seperlunya, hindari isi data pribadi, dan ikuti kebijakan privasi yang kamu janjikan.') +
        quote('Pertanyaan yang baik untuk papan pemantauanmu: “Kalau separuh pengguna tidak mengerti halaman ini, angka mana yang akan berubah?”') +
        p('Kalau jawabannya “tidak ada”, kamu baru menemukan titik butanya.') },
      { id: 'benar', title: 'Kapan log bersih memang cukup', body:
        p('Untuk proses yang tidak punya pemakai langsung, log yang baik bisa menjadi bukti utama. Pencadangan malam, pengiriman data antarsistem, dan pembersihan berkas lama tidak punya mata yang bisa bingung. Di sana, pastikan saja kegagalannya benar-benar tercatat dan keberhasilannya juga meninggalkan tanda, sebab log yang kosong dapat berarti prosesnya tidak pernah berjalan.',
          'Begitu ada orang di ujungnya, tambahkan satu sumber lagi. Hijau di dasbor menjawab bahwa mesinnya sehat. Kabar tentang orangnya harus kamu cari sendiri.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w03-11-pindahkan-penjelasan-ke-layar',
    title: 'Pindahkan Penjelasanmu dari Obrolan ke Layar',
    excerpt: 'Kalimat yang kamu ucapkan kepada rekan sering lebih jelas daripada teks di aplikasi. Tangkap, bersihkan dari istilah teknis, lalu pasang di tempatnya.',
    tags: ['Penulisan antarmuka', 'Desain layar'],
    lead: 'Teks terbaik untuk layarmu mungkin sudah pernah kamu tulis. Letaknya di riwayat percakapan, sebagai jawaban untuk rekan yang bertanya kemarin sore.',
    sections: [
      { id: 'bahan', title: 'Mulai dari kalimat yang sudah ada', body:
        p('Menulis teks antarmuka dari halaman kosong sering menghasilkan kalimat kaku. Menjelaskan sesuatu kepada orang yang bertanya menghasilkan kalimat yang jauh lebih hidup, karena kamu tahu persis apa yang membuatnya bingung.',
          'Metode ini memanfaatkan hal itu. Buka percakapan tim, cari pertanyaan tentang perilaku aplikasi, dan ambil jawabanmu apa adanya. Kata kunci seperti “itu karena”, “memang begitu”, atau “harus dulu” biasanya membawamu ke bahan yang bagus.',
          'Sebagai contoh sepanjang artikel ini, kita pakai aplikasi pengajuan cuti di kantor. Seorang karyawan baru bertanya kenapa menu Cuti tidak menampilkan apa pun.') +
        chat('Bahan mentah dari percakapan', 'Jawaban ini akurat dan ramah. Sayangnya hanya satu orang yang membacanya.',
          { who: 'Rekan HR', text: 'Karyawan baru tanya, menu Cuti kok kosong?' },
          { who: 'Kamu', text: 'Kosong karena kuotanya belum di-generate. Itu jalan setelah status dia aktif. Kalau mau izin sebelum itu, lewat form izin khusus.', me: true }) },
      { id: 'bersih', title: 'Langkah 1: buang istilah dalam', body:
        p('Garis bawahi setiap kata yang hanya dipahami orang yang membuat sistemnya. Pada contoh ini: “di-generate”, “status aktif”, dan “form izin khusus”. Untuk masing-masing, tanyakan apa artinya bagi karyawan itu.') +
        table(['Istilah tim', 'Artinya bagi karyawan'],
          ['Kuota belum di-generate', 'Jatah cutimu belum tersedia'],
          ['Setelah status aktif', 'Setelah masa percobaan selesai'],
          ['Form izin khusus', 'Izin sakit atau keperluan mendesak']) +
        p('Kalau kamu kesulitan mencari padanannya, itu petunjuk bahwa kamu sendiri belum yakin aturannya. Pastikan dulu ke bagian yang berwenang. Dalam contoh ini, HR yang tahu kapan jatah cuti sebenarnya diberikan.') },
      { id: 'susun', title: 'Langkah 2: susun dari keadaan ke tindakan', body:
        p('Urutan bicara tidak selalu cocok untuk layar. Dahulukan yang menjawab kecemasan, lalu sebabnya, lalu yang bisa dilakukan.') +
        anatomy('Hasil setelah disusun', 'Isinya sama dengan jawaban di percakapan. Urutannya mengikuti pertanyaan yang muncul di kepala pembaca.',
          ['Jatah cutimu belum tersedia.', 'Menjawab “apakah ini rusak?” dengan menyebut keadaannya.'],
          ['Jatah muncul setelah masa percobaan selesai.', 'Memberi sebab yang bisa dipahami tanpa pengetahuan sistem.'],
          ['Perlu izin sebelum itu? Ajukan izin khusus.', 'Membuka jalan untuk orang yang tidak bisa menunggu.']) +
        p('Bacakan dengan suara keras. Kalau terdengar seperti sesuatu yang akan kamu ucapkan kepada orang di depanmu, kalimatnya sudah dekat. Kalau terdengar seperti pengumuman di papan, longgarkan.') },
      { id: 'pasang', title: 'Langkah 3: letakkan di tempat pertanyaannya', body:
        p('Teks yang bagus di halaman bantuan masih meminta orang untuk mencarinya. Pasang di layar yang memunculkan pertanyaan, yaitu menu Cuti yang kosong, lalu letakkan tombolnya tepat di bawah kalimat yang menyebutkannya.',
          'Jarak antara kalimat dan tombol berpengaruh. Teks di tengah dengan tombol di pojok atas memaksa orang membaca, mengingat, lalu mencari. Kalau “Ajukan izin khusus” langsung menjadi tombol di bawah kalimatnya, orang cukup membaca dan menekan.') +
        screens('Menu Cuti karyawan baru', 'Tidak ada fitur baru. Yang berpindah hanya penjelasannya.',
          { name: 'Sebelum', state: 'empty', text: 'Cuti' },
          { name: 'Sesudah', state: 'empty', text: 'Jatah cutimu belum tersedia. Muncul setelah masa percobaan selesai.', button: 'Ajukan izin khusus' }) },
      { id: 'uji', title: 'Langkah 4: cek dengan orang yang bertanya', body:
        p('Kamu punya penguji yang sempurna, yaitu orang yang tadi bertanya. Tunjukkan layar barunya tanpa penjelasan tambahan dan tanyakan, “Menurutmu, sekarang harus bagaimana?”',
          'Kalau ia masih bertanya hal lain, misalnya kapan tepatnya masa percobaannya selesai, kamu mendapat bahan berikutnya. Mungkin tanggalnya bisa ditampilkan langsung, karena sistem sudah mengetahuinya. Kalimat umum yang diganti dengan keterangan khusus milik orang itu hampir selalu lebih menolong.') +
        checks('Sebelum teksnya dipasang',
          'Berasal dari pertanyaan yang benar-benar diajukan orang',
          'Tidak ada istilah yang hanya dipakai tim',
          'Aturannya sudah dipastikan ke yang berwenang',
          'Kalimat pertama menyebut keadaannya',
          'Tombol berada tepat di bawah kalimat',
          'Orang yang bertanya sudah membacanya') },
      { id: 'batas', title: 'Kalau penjelasannya tidak muat', body:
        p('Kadang jawabanmu terlalu panjang meskipun sudah dibersihkan. Jangan langsung mengecilkan huruf. Periksa dulu apakah aturannya bisa disederhanakan atau langkahnya bisa dihapus. Penjelasan yang panjang sering menjadi keterangan jujur bahwa alurnya berbelit.',
          'Ada juga penjelasan yang memang tidak boleh dipasang, misalnya yang menyangkut data orang lain atau cara sistem mendeteksi kecurangan. Untuk itu, cukup tulis keadaannya dan ke mana orang bisa bertanya.',
          'Selebihnya, jadikan ini kebiasaan kecil. Setiap kali kamu mengetik jawaban yang sama untuk kedua kali, salin kalimatnya ke daftar tugas sebelum menekan kirim.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w03-12-itu-normal-yang-terus-ditanyakan',
    title: '“Itu Normal” yang Terus Ditanyakan Orang',
    excerpt: 'Pilih satu perilaku aplikasi yang tim anggap wajar tetapi terus memancing pertanyaan. Lima pertanyaan ini membantu melihat siapa yang sebenarnya perlu berubah.',
    tags: ['Refleksi', 'Dukungan pelanggan'],
    lead: 'Setiap aplikasi punya satu keanehan yang jawabannya sudah dihafal seluruh tim. Karyawan baru mempelajarinya pada minggu pertama, lalu ikut menyebutnya normal.',
    sections: [
      { id: 'pilih', title: 'Temukan satu contohmu', body:
        p('Bayangkan poin hadiah di aplikasi ojek yang baru muncul sehari setelah perjalanan. Tim tahu perhitungannya berjalan tengah malam. Penumpang tidak tahu, jadi setiap hari ada yang bertanya ke mana poinnya. Jawabannya selalu sama: “Itu normal, tunggu besok.”',
          'Sekarang cari yang serupa di aplikasimu. Petunjuknya ada pada balasan yang sudah kamu simpan sebagai templat, bagian tanya jawab yang paling sering dibuka, atau kalimat “memang begitu” yang terakhir kamu ucapkan.',
          'Tulis dalam dua baris: apa yang dilihat pengguna, dan apa jawaban standar timmu. Kalau kamu menemukan beberapa, ambil yang paling sering muncul.') +
        iceberg('Satu jawaban standar', 'Jawaban di atas selesai dalam beberapa detik. Bagian bawah menjelaskan kenapa ia harus terus diulang.', '“Itu normal, tunggu besok”',
          'Rancangan yang dipilih demi kemudahan teknis', 'Kabar yang tidak ditulis di layar', 'Tim yang sudah terbiasa', 'Pengguna yang menunggu tanpa kepastian') },
      { id: 'normal-siapa', title: 'Normal menurut siapa?', body:
        p('Pertanyaan pertama: dari mana kata normal itu berasal? Ada beberapa kemungkinan, dan masing-masing meminta tindakan berbeda.') +
        ul(b('Keputusan yang disengaja.') + ' Poin memang ditahan sampai perjalanan dipastikan tidak dibatalkan. Alasannya baik, dan pengguna layak mengetahuinya.',
          b('Keterbatasan teknis.') + ' Hitungannya dulu dibuat berjalan sekali sehari karena itu yang paling mudah. Mungkin sekarang bisa diubah.',
          b('Kebiasaan.') + ' Tidak ada yang ingat alasannya. Ini kemungkinan yang paling sering bersembunyi di balik nada yakin.') +
        p('Kalau kamu tidak bisa memilih salah satu dengan pasti, langkah berikutnya sudah ketemu: tanyakan kepada orang yang paling lama berada di tim.') },
      { id: 'nasib', title: 'Bagaimana nasib laporannya?', body:
        p('Ingat laporan terakhir tentang hal itu. Setelah dijawab, apa yang terjadi? Pilih baris yang paling jujur.') +
        table(['Yang terjadi', 'Yang mungkin tersirat'],
          ['Laporan ditutup, selesai', 'Kode dinilai, pengalaman orangnya belum'],
          ['Dibuatkan templat balasan', 'Tim tahu ini berulang dan memilih menjawab lebih cepat'],
          ['Ditulis di halaman bantuan', 'Ada niat menjelaskan, tempatnya masih jauh'],
          ['Layarnya diubah', 'Pertanyaannya dianggap sebagai masukan']) +
        p('Templat balasan layak direnungkan. Ia hemat dan sopan, tetapi sekaligus bukti tertulis bahwa kamu tahu persis apa yang tidak dikatakan layar. Bahan perbaikannya sudah jadi, tinggal dipindahkan.') },
      { id: 'ongkos', title: 'Siapa yang menanggung ongkosnya?', body:
        p('Pertanyaan ketiga menyangkut pembagian beban. Tulis siapa saja yang membayar selama keanehan itu dibiarkan: pengguna yang menunggu, rekan dukungan yang mengetik jawaban, pengemudi yang ikut ditanyai, atau kamu yang sesekali diminta memeriksa.',
          'Lalu bandingkan dengan orang yang bisa mengubahnya. Kalau pembayarnya berbeda dari pengambil keputusan, kamu sudah tahu kenapa ini bertahan lama. Orang yang bisa memperbaiki tidak merasakan sakitnya.',
          'Dalam keadaan seperti itu, laporan panjang jarang berhasil. Lebih ampuh mengajak pengambil keputusan membaca beberapa pertanyaan asli dengan kata-kata penggunanya, tanpa menyebut identitas mereka.') },
      { id: 'pilihan', title: 'Ubah perilakunya atau jelaskan?', body:
        p('Pertanyaan keempat menentukan bentuk perbaikannya. Untuk poin ojek tadi, dua-duanya mungkin:') +
        vs('Dua jalan untuk keanehan yang sama', 'Jelaskan', 'Ubah',
          ['“Poin masuk besok pagi”', 'Poin dihitung begitu perjalanan selesai'],
          ['Murah, bisa hari ini', 'Lebih mahal, menghapus pertanyaannya'],
          ['Cocok kalau alasannya baik', 'Cocok kalau alasannya sudah usang']) +
        p('Sering kali urutan yang masuk akal adalah menjelaskan sekarang dan menjadwalkan perubahan bila memang layak. Waspadai satu jebakan: penjelasan yang terpasang bisa membuat semua orang merasa urusannya selesai. Kalau aturannya memang buruk, tulisan yang jelas tidak membuatnya baik.') },
      { id: 'langkah', title: 'Pertanyaan kelima, dan satu langkah', body:
        p('Yang terakhir: berapa lama keanehan ini sudah dikenal tim? Kalau jawabannya “sejak dulu”, jangan merasa bersalah. Kebiasaan bekerja pada semua orang. Apa yang setiap hari dilihat akan berhenti terlihat aneh.',
          'Karena itu, orang yang baru bergabung sangat berharga. Minta mereka mencatat setiap hal yang harus dijelaskan secara lisan selama minggu pertama. Daftar itu memudar cepat, jadi ambil sebelum mereka ikut terbiasa.',
          'Untuk hari ini, pilih satu keanehan dan tulis satu kalimat yang akan kamu pasang di layarnya. Bawa ke satu orang yang berwenang, lengkap dengan contoh pertanyaan pengguna. Setelah terpasang, perhatikan apakah pertanyaannya berkurang. Kalau tidak, berarti kalimatnya belum menjawab, atau aturannya memang minta diubah.') },
    ],
  },
];
