import { p, ul, ol, b, quote, table, checks, stack, hub, receipt, range, dots, cycle, chat, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w10-13-aturan-yang-belum-dibuka',
    title: 'Aturan Toko Aplikasi yang Belum Pernah Kamu Buka',
    excerpt: 'Banyak orang mengenal aturan toko aplikasi lewat obrolan dan video lama. Lihat apa yang terlewat, bagian mana yang perlu dibaca, dan kapan membacanya.',
    tags: ['App Store', 'Perencanaan'],
    lead: 'Kamu hafal ukuran ikon yang diminta toko, sebab salah ukuran langsung ditolak sistem. Aturan tentang cara menjual paket belajar? Itu kamu dengar dari seseorang, entah kapan.',
    sections: [
      { id: 'sumber', title: 'Dari mana kamu tahu itu?', body:
        p('Ada aplikasi les daring yang hampir siap terbit. Murid membuat akun, membeli paket video, dan bertanya di forum. Pembuatnya bisa menjelaskan setiap keputusan teknis di dalamnya. Sekarang ajukan pertanyaan lain: bolehkah paket video itu dibayar dengan transfer bank di aplikasi yang terbit di App Store?',
          'Jawaban yang umum terdengar yakin, lalu goyah saat ditanya sumbernya. “Setahuku boleh.” “Aplikasi sebelah juga begitu.” “Pernah nonton videonya.” Tidak ada yang berbohong. Hanya saja, tidak ada yang pernah membuka halamannya.') +
        dots('Seberapa kuat sumbermu', 'Perbandingan kasar untuk memutuskan rancangan, tanpa pengukuran.',
          ['Halaman resmi, dibaca bulan ini', 5, 'Dasar keputusan.'],
          ['Email dari peninjau', 4, 'Resmi, khusus kasusmu.'],
          ['Pengalaman teman', 2, 'Petunjuk arah.'],
          ['Video tanpa tanggal', 1, 'Bahan pertanyaan.']) },
      { id: 'kenapa', title: 'Kenapa halamannya tidak pernah dibuka', body:
        p('Alasan pertama adalah bayangan tentang isinya. Kata “pedoman” mengingatkan kita pada syarat layanan yang panjang dan ditulis untuk pengacara. Begitu dibuka, bahasanya ternyata cukup biasa, dengan contoh hal yang boleh dan tidak.',
          'Alasan kedua lebih mendasar: tidak ada saat dalam pekerjaanmu yang memintanya. Kode salah langsung berwarna merah. Desain melenceng dikomentari rekan. Pelanggaran aturan toko diam saja selama berbulan-bulan, lalu bersuara tepat ketika kamu ingin terbit.',
          'Alasan ketiga, membaca aturan tidak terasa seperti kemajuan. Memilih warna tombol menghasilkan sesuatu yang bisa dipamerkan sore itu juga. Satu jam membaca hanya menghasilkan beberapa catatan, walaupun salah satu catatan itu bisa menyelamatkan sebulan kerja.') },
      { id: 'empat', title: 'Empat bagian yang paling sering menyangkutmu', body:
        p('Kamu tidak perlu membaca semuanya. Mulailah dari kegiatan aplikasimu. Untuk les daring tadi, empat bagian ini langsung terkena:') +
        hub('Kegiatan yang memanggil aturan', 'Pertanyaannya untuk dibawa ke halaman resmi. Jawabannya bisa berubah.', 'Les daring', 'apa saja yang dilakukannya?',
          ['Akun', 'Bisakah murid menghapus akunnya sendiri?'],
          ['Pembayaran', 'Barang digital atau jasa nyata?'],
          ['Izin', 'Mikrofon untuk apa, diminta kapan?'],
          ['Isi dari pengguna', 'Ada tombol lapor dan blokir?']) +
        p('Pembayaran adalah contoh yang sering mengejutkan. Pedoman Apple membedakan barang digital yang dipakai di dalam aplikasi dari barang atau jasa yang dinikmati di luar aplikasi. Untuk yang digital, aturan umumnya mengarah ke sistem pembelian milik toko, dengan pengecualian yang bisa berbeda menurut negara dan jenis aplikasi. Paket video termasuk wilayah itu. Memesan guru datang ke rumah lain lagi ceritanya.',
          'Forum tanya jawab juga membawa kewajiban. Begitu orang bisa menulis untuk dilihat orang lain, toko mengharapkan cara menyaring, melaporkan, dan memblokir. Fitur yang kamu kira selesai ternyata masih kurang separuh.') },
      { id: 'cara', title: 'Cukup baca di sekitar titiknya', body:
        p('Cara membaca yang hemat mirip mencari alamat. Kamu tidak menghafal seluruh peta kota. Kamu menuju satu jalan, lalu melihat gang di kiri dan kanannya. Cari kata kunci untuk satu kegiatan, baca bagiannya, dan lanjutkan ke paragraf tetangganya, sebab pengecualian sering diletakkan di sana.',
          'Catat tiga hal: tautannya, kalimat yang menyangkut fiturmu dengan kata-katamu sendiri, dan tanggal kamu membacanya. Tanggal itu penting. Pedoman toko diperbarui dari waktu ke waktu, sehingga catatan tanpa tanggal pelan-pelan berubah menjadi kabar burung buatanmu sendiri.') +
        p('Mulailah dari sumber aslinya, lalu pakai terjemahan atau ringkasan sebagai pembantu. Ringkasan sering membuang kata “kecuali” dan “jika”, dua kata yang paling menentukan nasib fiturmu.') },
      { id: 'sekarang', title: 'Kalau aplikasinya sudah telanjur jadi', body:
        p('Membaca belakangan tetap lebih baik daripada menunggu ditolak. Hanya saja, tujuannya berganti. Kamu tidak lagi memilih rancangan. Kamu sedang mengukur jarak antara yang sudah dibuat dan yang diminta.') +
        table(['Jaraknya', 'Contoh', 'Langkah'],
          ['Dekat', 'Alasan izin belum ditulis', 'Perbaiki sebelum mengirim'],
          ['Sedang', 'Belum ada tombol lapor', 'Masukkan ke rencana minggu ini'],
          ['Jauh', 'Cara bayar harus diganti', 'Bicarakan tanggal rilis sekarang']) +
        p('Baris ketiga memang pahit. Lebih baik kamu yang menyampaikannya dua minggu sebelum peluncuran daripada email orang lain yang menyampaikannya di hari itu.') },
      { id: 'batas', title: 'Membaca aturan juga ada batasnya', body:
        p('Pedoman ditulis untuk jutaan aplikasi, jadi sebagian kalimatnya sengaja umum. Kamu bisa membacanya dengan teliti dan tetap berbeda pendapat dengan peninjau. Untuk keputusan yang menyangkut uang besar atau hukum, bertanyalah kepada pihak yang berwenang menjawab.',
          'Aplikasi yang tidak terbit di toko mana pun tidak perlu mengurus ini. Mungkin ada aturan lain yang berlaku untuknya. Apa pun jenisnya, pertanyaannya sama: siapa yang bisa menolak hasil kerjaku, dan sudahkah aku membaca apa yang ia tulis?') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w10-14-tautan-yang-belum-berubah-warna',
    title: 'Tautan Pedoman Itu Belum Pernah Kamu Klik Sebelumnya',
    excerpt: 'Kamu mengklik tautan aturan di email penolakan dan sadar ini kunjungan pertama. Ubah rasa malu itu menjadi sepuluh menit yang benar-benar berguna.',
    tags: ['App Store', 'Kebiasaan kerja'],
    lead: 'Tautan yang pernah dibuka biasanya berubah warna. Yang ini masih biru segar. Kamu sudah berbulan-bulan menulis aplikasi untuk toko itu, dan ruang aturannya belum pernah kamu masuki.',
    sections: [
      { id: 'pipi', title: 'Panas di pipi, padahal sendirian', body:
        p('Kamu membuat aplikasi jual beli tanaman hias. Orang mengunggah foto monstera, menawar, dan saling berkirim pesan. Email penolakan menyebut bahwa pengguna tidak punya cara melaporkan isi yang tidak pantas, lalu menautkan pasalnya.',
          'Halaman terbuka. Kamu mencari kata “report” dan langsung menemukannya: satu daftar pendek tentang apa yang harus ada kalau aplikasi memuat kiriman pengguna. Tertulis rapi, mudah dimengerti, dan sudah ada di sana sejak sebelum kamu memulai.',
          'Rasa malunya datang dari situ. Kamu tidak kalah oleh aturan yang rumit. Kamu hanya belum pernah membukanya.') },
      { id: 'terjadi', title: 'Yang sebenarnya sedang kamu lihat', body:
        p('Pada saat ini mudah sekali menghukum diri. Lebih berguna melihat ke mana waktumu mengalir selama ini, dan kenapa halaman itu tidak kebagian.') +
        receipt('Struk empat bulan', 'Contoh rekaan. Perhatikan baris yang tidak punya harga.', 'nol menit untuk pintu masuknya',
          ['Memilih warna ikon', '2 hari'],
          ['Animasi hati saat menyukai', '1 hari'],
          ['Mengganti pustaka gambar', '4 hari'],
          ['Membaca pedoman toko', 'tidak ada']) +
        p('Struk seperti ini jarang menandakan kemalasan. Tiga baris teratas punya hasil yang tampak dan orang yang menunggu. Baris terakhir tidak punya keduanya. Tidak ada tiket bernama “baca aturan”, jadi tidak ada yang mengingatkanmu, termasuk dirimu sendiri.') +
        p('Ada hal lain yang layak dilihat. Tombol lapor sebenarnya pernah terlintas di pikiran seseorang, mungkin saat pertama kali fitur pesan dibuat. Ide itu lewat begitu saja karena tidak ada yang bisa menjawab “memangnya wajib?”. Kalau halamannya sudah terbuka waktu itu, pertanyaannya selesai dalam dua menit dan tombolnya ikut dibuat bersama fiturnya.') },
      { id: 'tanda', title: 'Tanda yang bisa terlihat lebih awal', body:
        ul('Kamu bisa menyebut warna merek toko itu, tetapi tidak bisa menyebut satu pun pasal yang menyangkut fiturmu.',
          'Diskusi tentang aturan berakhir dengan “kayaknya aman”, lalu semua kembali bekerja.',
          'Kolom catatan untuk peninjau kamu isi terburu-buru pada malam pengiriman.',
          'Fitur pesan antarpengguna sudah jadi, dan belum ada yang bertanya apa yang terjadi bila seseorang mengirim gambar tidak pantas.') +
        p('Tanda terakhir sekaligus menunjukkan bahwa aturan toko sering menyimpan pertanyaan yang memang layak diajukan. Penjual tanaman yang diganggu lewat pesan pribadi butuh tombol blokir, ada toko yang mewajibkannya atau tidak.') },
      { id: 'sepuluh', title: 'Isi sepuluh menitnya', body:
        table(['Menit', 'Tindakan', 'Hasil di catatan'],
          ['0–2', 'Baca pasal yang ditautkan, utuh', 'Satu kalimat dengan kata-katamu'],
          ['2–4', 'Baca satu bagian di atas dan di bawahnya', 'Pengecualian, kalau ada'],
          ['4–7', 'Bandingkan tiap syarat dengan aplikasimu', 'Ada, belum, atau ragu'],
          ['7–9', 'Cek apakah ada syarat lain di daftar yang sama', 'Temuan yang belum disebut peninjau'],
          ['9–10', 'Simpan tautan dan tanggal baca', 'Tiket baru']) +
        p('Menit ketujuh sampai kesembilan paling sering dilewatkan. Peninjau melaporkan apa yang ia temui, dan belum tentu menyebut semua yang kurang. Kalau emailnya hanya menyinggung tombol lapor sementara daftarnya juga meminta cara memblokir pengguna, perbaiki keduanya sekarang. Ditolak lagi minggu depan karena baris di bawahnya akan terasa jauh lebih memalukan.') +
        p('Tulis hasilnya di tempat kerja bersama, jangan di kepala. Satu baris per syarat sudah cukup: “tombol lapor di halaman tanaman, belum ada”. Daftar pendek ini nanti memudahkanmu menjawab peninjau, karena kamu bisa menyebut letak setiap hal yang mereka minta.') },
      { id: 'kabar', title: 'Yang perlu kamu katakan kepada tim', body:
        p('Ada dorongan untuk menyamarkan penemuan ini. “Ternyata ada aturan baru” terdengar lebih enak daripada “aku belum pernah membacanya”. Kalau aturannya memang sudah lama ada, jangan memakai kalimat pertama. Seseorang di tim akan mengingatnya sebagai kenyataan dan belajar hal yang salah: bahwa aturan suka berubah mendadak, jadi percuma dibaca.') +
        quote('“Syarat ini sudah ada di pedoman dan terlewat olehku. Ada dua hal yang kurang, tombol lapor dan blokir. Kucatat tautannya di tiket. Untuk fitur berikutnya, kita cek pedomannya sebelum mulai.”') +
        p('Satu kalimat pengakuan, sisanya pekerjaan. Orang yang mendengarnya jadi tahu bahwa mereka juga boleh mengaku belum membaca.') },
      { id: 'kecuali', title: 'Berhenti pada waktunya', body:
        p('Setelah malu, sebagian orang berayun ke ujung lain dan ingin membaca seluruh pedoman hari itu juga. Tahan dulu. Lima puluh halaman yang dibaca sambil panik tidak akan menempel. Selesaikan temuan yang ada, lalu jadwalkan satu jam terpisah untuk kegiatan lain di aplikasimu.',
          'Kalau setelah sepuluh menit kamu yakin aplikasimu sudah memenuhi pasal tersebut, itu juga hasil yang baik. Sekarang kamu bisa menunjuk kalimatnya dan menunjukkan letak fiturnya, sesuatu yang mustahil dilakukan sebelum tautan itu berubah warna.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w10-15-aturan-sebagai-bahan-rancangan',
    title: 'Aturan Lebih Murah Dibaca Saat Fiturnya Masih Coretan',
    excerpt: 'Aturan yang sama berharga satu coretan di awal dan berminggu-minggu di akhir. Pahami kenapa biayanya melonjak dan bagian mana yang perlu dibaca duluan.',
    tags: ['Perencanaan', 'Rancangan produk'],
    lead: 'Memindahkan dapur di gambar rumah butuh penghapus. Memindahkannya setelah pipa tertanam butuh tukang, debu, dan percakapan yang tidak enak dengan pemilik rumah.',
    sections: [
      { id: 'prinsip', title: 'Harga perubahan naik diam-diam', body:
        p('Sebuah aturan tidak berubah hanya karena kamu membacanya bulan ini atau tiga bulan lagi. Yang berubah adalah berapa banyak hal yang sudah berdiri di atas anggapanmu. Di awal, anggapan itu hanya satu garis di papan tulis. Di akhir, ia sudah menjadi tabel, layar, teks bantuan, materi promosi, dan kebiasaan pengguna uji coba.',
          'Maka prinsipnya: ' + b('baca aturan ketika mengubah rancangan masih semurah menghapus.') + ' Aturan yang datang pada tahap itu berperan sebagai bahan. Ia ikut membentuk fitur, sama seperti anggaran dan ukuran layar. Kalau datang belakangan, perannya berganti menjadi pembongkar.') +
        range('Memenuhi satu aturan yang sama', 'Contoh: aplikasi donasi yang perlu menyediakan penghapusan akun. Angkanya rekaan.', 'hari', 12,
          { name: 'Saat coretan', from: 0, to: 1, note: 'tambah satu kotak' },
          { name: 'Saat dibangun', from: 1, to: 4, note: 'ubah tabel dan layar' },
          { name: 'Setelah ditolak', from: 6, to: 12, note: 'plus jadwal yang bergeser' }) },
      { id: 'kenapa', title: 'Menghapus akun di aplikasi donasi', body:
        p('Mari lihat kenapa lonjakannya nyata. Toko aplikasi besar umumnya meminta aplikasi yang menyediakan pembuatan akun agar juga menyediakan cara menghapusnya. Di atas kertas, itu satu tombol.',
          'Di aplikasi donasi yang sudah jadi, data penyumbang menempel di mana-mana. Namanya ada di kuitansi, di laporan bulanan yayasan, dan di papan terima kasih. Kalau akunnya dihapus, bagaimana nasib laporan yang harus tetap seimbang? Pertanyaan ini mudah dijawab saat tabelnya belum dibuat: simpan catatan uang terpisah dari identitas. Setelah berjalan enam bulan, kamu harus memindahkan data sungguhan sambil berharap tidak ada yang hilang.',
          'Pengetahuannya sama persis. Hanya waktu datangnya yang berbeda.') },
      { id: 'mana', title: 'Tidak semua aturan perlu dibaca di awal', body:
        p('Pedoman toko berisi ratusan hal, dari cara kerja langganan sampai ukuran tangkapan layar. Untungnya, dalamnya tidak sama. Urutkan dari seberapa jauh aturan itu masuk ke fondasi:') +
        stack('Dalamnya sebuah aturan', 'Baca dari bawah. Lapisan terbawah paling mahal kalau terlambat.',
          { name: 'Teks dan gambar toko', does: 'Bisa diganti dalam hitungan jam', without: 'terbit tertunda sebentar' },
          { name: 'Izin dan penjelasannya', does: 'Mengubah waktu dan kalimat permintaan', without: 'beberapa layar disusun ulang' },
          { name: 'Kiriman pengguna', does: 'Menuntut lapor, blokir, dan orang yang memeriksa', without: 'ada fitur dan pekerjaan baru' },
          { name: 'Akun, uang, dan data', does: 'Menentukan model bisnis dan bentuk data', without: 'fondasinya dibongkar' }) +
        p('Dengan urutan itu, minggu pertama cukup dipakai untuk dua lapisan terbawah. Lapisan izin dibaca sebelum layarnya dibuat. Lapisan teratas bisa menunggu hingga menjelang pengiriman.') +
        p('Kalau ragu sebuah aturan masuk lapisan mana, bayangkan kamu baru mengetahuinya seminggu sebelum terbit. Apa yang harus dibongkar? Kalau jawabannya satu berkas teks, tenang saja. Kalau jawabannya melibatkan data orang yang sudah tersimpan, pindahkan bacaan itu ke hari pertama.') },
      { id: 'domain', title: 'Dapur katering dan panggung konser', body:
        p('Orang yang hendak membuka katering rumahan bisa membeli kompor dulu, atau menanyakan syarat kelayakan dapur dulu. Kalau syaratnya meminta tempat cuci terpisah, jawaban itu menentukan letak kompor. Membelinya lebih awal hanya menghasilkan kompor yang salah tempat.',
          'Penyelenggara konser melakukan hal serupa. Lebar jalur keluar darurat ditanyakan sebelum denah kursi dijual. Bayangkan mengetahuinya setelah tiga baris kursi terbeli. Aturannya masih sama masuk akalnya, dan sekarang ada orang yang harus ditelepon satu per satu.') +
        p('Dua contoh itu berbagi satu ciri: orang yang mengetahui aturannya sebenarnya mudah dihubungi. Petugas perizinan bisa ditelepon, halaman toko aplikasi bisa dibuka siapa saja. Yang kurang hanya dorongan untuk bertanya pada saat jawabannya belum terasa mendesak. Itulah kenapa pertanyaan ini perlu punya tempat tetap di rancangan.') },
      { id: 'retak', title: 'Di mana prinsip ini retak', body:
        ul(b('Saat kamu masih mencari ide.') + ' Prototipe yang akan dibuang minggu depan tidak butuh telaah aturan. Tunggu sampai idenya terbukti layak dibangun.',
          b('Saat aturannya berubah di tengah jalan.') + ' Membaca di awal tidak menjamin apa pun setahun kemudian. Untuk proyek panjang, baca ulang sebelum rilis besar.',
          b('Saat aturan dipakai untuk membunuh ide terlalu cepat.') + ' “Nanti ditolak” sering diucapkan tanpa menunjuk kalimatnya. Minta tautannya. Banyak hal sebenarnya boleh dengan syarat.') +
        p('Retakan ketiga layak diwaspadai karena menyamar sebagai kehati-hatian. Aturan yang benar-benar dibaca justru sering melegakan, sebab batasnya ternyata lebih longgar daripada yang dibayangkan.') },
      { id: 'pakai', title: 'Tambahkan satu baris di rancanganmu', body:
        p('Kamu tidak perlu membuat proses baru. Di setiap dokumen rancangan atau tiket besar, tambahkan satu baris: “Aturan yang mengikat fitur ini: ___, dibaca tanggal ___.”',
          'Kalau isinya “tidak ada”, tulis begitu, supaya orang tahu kamu sudah mencarinya. Kalau baris itu kosong, siapa pun yang membacanya punya alasan untuk bertanya selagi dapurnya masih berupa gambar.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w10-16-kata-teman-aman-kok',
    title: 'Mitos: Aman Kok, Aplikasi Temanku Juga Begitu',
    excerpt: 'Pengalaman teman terasa lebih nyata daripada halaman aturan. Cari tahu kenapa ia rapuh sebagai dasar keputusan dan bagaimana tetap memanfaatkannya.',
    tags: ['Pengambilan keputusan', 'App Store'],
    lead: '“Lokasi di latar belakang? Aman, aplikasiku begitu dan lolos.” Kalimat itu datang dari orang yang kamu percaya. Karena itulah kamu tidak menanyakan kapan kejadiannya.',
    sections: [
      { id: 'terasa', title: 'Kenapa kita lebih percaya teman', body:
        p('Teman punya kelebihan yang tidak dimiliki dokumen: ia sudah mengalaminya. Ceritanya punya awal, kesulitan, dan akhir yang bahagia. Halaman pedoman hanya punya pasal. Wajar kalau cerita terasa lebih meyakinkan.',
          'Bertanya kepada teman juga cepat dan hangat. Satu pesan dibalas dalam semenit, dengan bahasa yang kamu pahami, dan tidak ada yang membuatmu merasa bodoh.',
          'Persoalannya terletak pada apa yang dibawa cerita itu. Ia membawa hasil, dan meninggalkan hampir semua keadaan yang membuat hasil itu terjadi.') +
        chat('Yang tertinggal dari sebuah cerita', 'Contoh rekaan. Tiga pertanyaan tambahan mengubah isi jawabannya.',
          { who: 'Teman', text: 'Aman, aplikasiku minta lokasi terus dan lolos.' },
          { who: 'Kamu', text: 'Itu kapan? Aplikasinya untuk apa?', me: true },
          { who: 'Teman', text: 'Tiga tahun lalu kayaknya. Navigasi buat pendaki.' },
          { who: 'Kamu', text: 'Waktu itu ditanya alasannya?', me: true },
          { who: 'Teman', text: 'Oh iya, sempat disuruh kirim video.' }) },
      { id: 'beda', title: 'Tiga hal yang diam-diam berbeda', body:
        p('Misalkan kamu membuat aplikasi untuk kurir katering. Kamu ingin melacak posisi kurir sepanjang hari supaya pelanggan bisa melihatnya.') +
        table(['Yang dibandingkan', 'Aplikasi teman', 'Aplikasimu'],
          ['Kegunaan', 'Menunjukkan jalur di gunung', 'Memantau pekerja'],
          ['Waktu', 'Tiga tahun lalu', 'Sekarang'],
          ['Penjelasan', 'Video, layar persetujuan', 'Belum ada']) +
        p('Bagi peninjau, tiga baris itu adalah seluruh ceritanya. Pelacakan yang jelas gunanya bagi pemilik HP dinilai lain dari pelacakan yang terutama berguna bagi orang lain. Izin lokasi latar belakang sendiri termasuk hal yang diperiksa ketat, dan toko bisa meminta penjelasan tersendiri untuknya.',
          'Temanmu tidak salah tentang aplikasinya. Kalimat “aman” hanya berhenti berlaku begitu pindah ke aplikasimu.') },
      { id: 'biaya', title: 'Biaya sebuah “katanya”', body:
        p('Kabar dari teman jarang tinggal di kepalamu saja. Kamu mengatakannya di rapat, rekanmu menuliskannya di tiket, dan sebulan kemudian ia sudah menjadi “keputusan tim”. Tidak ada lagi yang ingat bahwa asalnya obrolan sambil makan siang.',
          'Ketika versinya dikembalikan, kerugiannya berlapis. Pelacakan harus dirancang ulang. Pemilik katering yang sudah dijanjikan peta langsung perlu dikabari. Hubungan dengan teman ikut kena sedikit, sebab ada bagian hatimu yang menyalahkannya, padahal ia hanya menjawab pertanyaan yang kamu ajukan.') +
        p('Biaya berikutnya baru terasa pada proyek selanjutnya. Karena keputusan itu tidak punya sumber, tidak ada yang bisa memeriksanya lagi. Orang baru di tim akan menyalinnya dengan yakin, lengkap dengan kesalahannya. Satu tautan di tiket sudah cukup untuk memutus warisan seperti ini.') },
      { id: 'ganti', title: 'Pakai cerita sebagai peta, bukti dari sumbernya', body:
        p('Kamu tidak perlu berhenti bertanya kepada teman. Ubah saja pertanyaannya. “Boleh atau tidak?” meminta keputusan. Pertanyaan berikut meminta petunjuk:') +
        ol('Bagian aturan mana yang dulu kamu baca?',
          'Apa yang ditanyakan peninjau, dan apa yang kamu kirim sebagai jawaban?',
          'Kapan itu terjadi, dan di toko yang mana?',
          'Kalau mengulang dari awal, apa yang akan kamu ubah?') +
        p('Jawabannya menghemat waktumu saat membuka halaman resmi, karena kamu sudah tahu pintu mana yang harus diketuk. Setelah itu, cocokkan sendiri. Cari kalimat yang berlaku, lihat apakah halamannya mencantumkan kapan terakhir diperbarui, lalu simpan tautannya.',
          'Sikap yang sama berlaku untuk artikel di internet, jawaban asisten AI, dan tulisan ini. Semuanya bisa benar pada saat dibuat dan sudah usang ketika kamu membacanya.') +
        p('Kalau halaman resmi dan cerita teman bertentangan, percayai yang tertulis untuk merancang, lalu catat ceritanya sebagai kemungkinan. Bisa jadi aturannya memang berubah setelah kejadian itu. Bisa juga aplikasinya lolos karena bagian tersebut kebetulan tidak diperiksa, dan kelak ia sendiri yang akan ditegur saat memperbarui.') },
      { id: 'benar', title: 'Kapan pengalaman teman boleh dipercaya', body:
        p('Ada wilayah tempat cerita orang lebih berharga daripada dokumen. Pedoman tidak akan memberi tahu bagian mana yang paling sering disalahpahami, seperti apa bunyi pertanyaan peninjau, atau berapa kali seseorang bolak-balik sebelum diterima. Untuk mempersiapkan diri, pengalaman adalah guru terbaik.',
          'Cerita teman juga cukup kalau taruhannya kecil dan mudah dibatalkan. “Tangkapan layarku pakai latar polos dan tidak masalah” boleh langsung ditiru. Kalau ternyata keliru, kamu mengganti gambar dalam satu jam.',
          'Batasnya ada pada harga kekeliruan. Semakin sulit sebuah keputusan ditarik kembali, semakin kamu perlu membaca kalimat aslinya sendiri.') },
      { id: 'jawab', title: 'Kalau kamu yang ditanya', body:
        p('Suatu hari kamu akan menjadi teman yang dimintai pendapat. Kamu bisa memutus rantainya dengan satu kebiasaan ringan.') +
        quote('“Punyaku lolos, tapi itu dua tahun lalu dan aplikasinya untuk pendaki. Cek dulu bagian lokasi di pedomannya, nanti kukirim tautannya. Dulu aku diminta video, jadi siapkan itu.”') +
        p('Jawaban itu tetap hangat, tetap cepat, dan membawa serta keadaan yang biasanya tertinggal. Orang yang menerimanya tahu persis seberapa jauh ia boleh bersandar pada ceritamu.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w10-17-satu-jam-membaca-pedoman',
    title: 'Satu Jam Membaca Pedoman Toko, dari Daftar ke Tiket',
    excerpt: 'Lima langkah membaca pedoman resmi tanpa tersesat: daftar kegiatan, cari bagiannya, salin tautan, tandai yang kurang, catat tanggalnya. Ada contoh penuh.',
    tags: ['App Store', 'Perencanaan'],
    lead: 'Pedoman toko terasa panjang kalau dibaca seperti buku. Bawa lima pertanyaan dari aplikasimu sendiri, dan satu jam sudah cukup untuk pulang dengan daftar pekerjaan.',
    sections: [
      { id: 'siap', title: 'Yang kamu siapkan', body:
        p('Satu jam tanpa gangguan, satu dokumen kosong, dan halaman pedoman resmi toko tujuanmu. Kalau terbit di dua toko, sediakan satu jam untuk masing-masing, karena aturannya tidak kembar.',
          'Sebagai contoh, kita pakai aplikasi penitipan hewan. Pemilik kucing memesan pengasuh, membayar, melihat posisi pengasuh saat menjemput, dan menerima foto harian. Setelah selesai, ia menulis ulasan.') },
      { id: 'daftar', title: 'Langkah 1: lima hal yang dilakukan aplikasimu (10 menit)', body:
        p('Tulis dengan kata kerja, dari sudut pandang orang yang memegang HP. Hindari nama teknologi. “Memakai Firebase” tidak akan ketemu di pedoman mana pun. “Menyimpan nomor telepon” akan ketemu.') +
        ol('Membuat akun dengan nomor telepon.',
          'Membayar jasa penitipan.',
          'Meminta lokasi pengasuh.',
          'Mengunggah foto hewan.',
          'Menulis ulasan yang dibaca orang lain.') +
        p('Kalau daftarmu lebih dari lima, dahulukan yang menyentuh uang, data pribadi, dan tulisan pengguna. Sisanya untuk sesi berikutnya.') +
        p('Minta satu rekan yang tidak menulis kodenya untuk membaca daftar itu. Ia sering menambahkan kegiatan yang kamu lupa karena terlalu biasa, misalnya mengirim notifikasi promosi atau menampilkan nomor telepon pengasuh kepada pemilik hewan.') },
      { id: 'cari', title: 'Langkah 2: cari bagiannya (25 menit)', body:
        p('Berikan lima menit untuk tiap kegiatan. Pedoman utamanya umumnya berbahasa Inggris, jadi siapkan padanan kata sebelum memakai pencarian di halaman.') +
        table(['Kegiatan', 'Kata kunci', 'Yang kamu cari tahu'],
          ['Membuat akun', 'account, deletion', 'Haruskah akun bisa dihapus dari aplikasi?'],
          ['Membayar jasa', 'payments, physical', 'Jasa nyata ikut aturan yang mana?'],
          ['Lokasi', 'location, background', 'Kapan dan bagaimana alasannya dijelaskan?'],
          ['Foto', 'photos, permission', 'Perlukah akses ke seluruh galeri?'],
          ['Ulasan', 'user-generated', 'Cara melapor dan memblokir']) +
        p('Baca paragraf yang ketemu, lalu satu paragraf sebelum dan sesudahnya. Kalau lima menit habis dan kamu masih bingung, tulis “belum paham” dan pindah. Tujuan jam ini adalah peta, belum jawaban lengkap.') +
        p('Jangan mencatat semua yang menarik. Pedoman penuh dengan hal yang bagus untuk diketahui dan tidak menyangkut aplikasimu hari ini. Kalau sebuah paragraf tidak bisa kamu hubungkan dengan salah satu dari lima kegiatan, lewati saja. Kamu selalu bisa kembali ketika aplikasinya bertambah besar.') },
      { id: 'salin', title: 'Langkah 3 dan 4: tempel ke tiket, beri tanda (20 menit)', body:
        p('Catatan yang tinggal di dokumen pribadi akan hilang. Tempelkan tautan dan satu kalimat ringkasan ke tiket fitur yang bersangkutan, sehingga orang yang mengerjakannya bertemu aturan itu tanpa mencarinya. Lalu beri salah satu tanda:') +
        table(['Kegiatan', 'Tanda', 'Isi tiket'],
          ['Akun', 'Belum', 'Tambah menu Hapus akun di Pengaturan'],
          ['Membayar', 'Sudah', 'Jasa di dunia nyata, simpan tautan pasalnya'],
          ['Lokasi', 'Belum', 'Minta saat penjemputan dimulai saja'],
          ['Foto', 'Sudah', 'Memakai pemilih foto bawaan sistem'],
          ['Ulasan', 'Belum paham', 'Seberapa cepat laporan harus ditangani?']) +
        p('Tabel ini contoh hasil, dan kamu tetap perlu memeriksa sumbernya untuk aplikasimu. Tanda “belum paham” sama sahnya dengan dua yang lain. Beri pemilik dan tenggat, sebab ketidaktahuan tanpa pemilik akan muncul kembali di email penolakan.') +
        p('Kalau tidak memakai tiket, satu tabel bersama sudah memadai. Yang penting, orang yang nanti menyentuh fitur lokasi akan menemukan catatannya tanpa harus bertanya kepadamu. Tulis ringkasannya dengan kata-kata sendiri, sebab menyalin kalimat aslinya mentah-mentah sering menandakan bahwa kamu belum benar-benar memahaminya.') },
      { id: 'tanggal', title: 'Langkah 5: catat kapan kamu membaca (5 menit)', body:
        p('Tutup dengan menulis tanggal dan toko yang kamu baca di bagian atas dokumen. Lalu pasang pengingat untuk membaca ulang sebelum rilis besar, atau saat aplikasimu mulai melakukan kegiatan baru, misalnya menambah obrolan antara pemilik dan pengasuh.',
          'Pembacaan kedua jauh lebih cepat. Kamu tinggal membuka tautan yang tersimpan dan melihat apakah kalimatnya masih sama. Toko juga biasanya mengumumkan perubahan kepada pengembang lewat situs atau email, jadi jangan masukkan email itu ke folder yang tidak pernah kamu buka.') +
        checks('Sebelum menutup dokumen',
          'Lima kegiatan tertulis dengan kata kerja',
          'Tiap kegiatan punya tautan ke bagian resminya',
          'Tautannya sudah berada di tiket, bersama satu kalimat ringkasan',
          'Setiap baris bertanda sudah, belum, atau belum paham',
          'Yang belum paham punya pemilik dan tenggat',
          'Tanggal baca dan nama toko tercatat') },
      { id: 'batas', title: 'Kalau satu jam terasa berlebihan', body:
        p('Untuk aplikasi kalkulator tanpa akun, tanpa izin, dan tanpa pembayaran, lima belas menit sudah cukup. Lihat bagian tentang kelengkapan aplikasi dan keterangan privasi, lalu selesai.',
          'Sebaliknya, aplikasi untuk anak, kesehatan, atau keuangan membutuhkan lebih dari satu jam dan mungkin nasihat ahli. Satu jam pertama tetap berguna untuk mereka, karena di ujungnya kamu tahu pertanyaan apa yang harus dibawa.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w10-18-ternyata-tertulis-dari-dulu',
    title: '“Oh, Ternyata Tertulis dari Dulu”: Dokumen yang Terlewat',
    excerpt: 'Perjanjian sewa, syarat layanan, panduan merek: setiap orang punya dokumen yang baru dibaca setelah bermasalah. Telusuri polanya lewat lima pertanyaan.',
    tags: ['Refleksi', 'Kebiasaan kerja'],
    lead: 'Uang jaminan kosmu tidak kembali penuh, dan alasannya tercetak di halaman kedua perjanjian yang kamu tanda tangani sendiri. Kamu membacanya untuk pertama kali sambil memegang kardus pindahan.',
    sections: [
      { id: 'ingat', title: 'Satu dokumen, satu kejadian', body:
        p('Ingat satu saat ketika kamu berkata, “Oh, ternyata tertulis dari dulu.” Pilih dokumen yang nyata. Mungkin batas pemakaian sebuah API yang memutus layananmu di hari ramai, panduan merek klien yang melarang logonya diberi bayangan, atau aturan parkir kantor yang kamu kenal lewat gembok di roda.',
          'Tulis dua hal: kalimat yang terlewat, dan kapan sebenarnya kamu pertama kali punya kesempatan membacanya. Jarak antara keduanya adalah bahan refleksi kita.') },
      { id: 'kenapa', title: 'Pertanyaan 1: apa alasanmu tidak membacanya?', body:
        p('Jawab dengan alasan yang kamu rasakan waktu itu, lalu cocokkan.') +
        table(['Alasanmu', 'Yang mungkin sedang terjadi'],
          ['“Aku tidak tahu ada”', 'Tidak ada yang menunjukkannya saat kamu mulai'],
          ['“Terlalu panjang”', 'Kamu mengira harus membaca semuanya'],
          ['“Kata orang aman”', 'Kamu meminjam bacaan orang lain'],
          ['“Nanti saja”', 'Kamu tahu penting, tanpa pernah memberi waktu'],
          ['“Pasti isinya standar”', 'Kamu menebak isi dari sampulnya']) +
        p('Setiap baris butuh obat yang berbeda. Orang yang tidak tahu dokumennya ada tidak akan tertolong oleh nasihat supaya lebih disiplin. Orang yang berkata “nanti saja” tidak kekurangan informasi, ia kekurangan jadwal.') },
      { id: 'biaya', title: 'Pertanyaan 2: siapa yang ikut membayar?', body:
        p('Kerugian dari dokumen yang terlewat jarang berhenti padamu. Lihat lagi kejadianmu dan cari yang tersembunyi.') +
        iceberg('Logo klien yang melanggar panduan', 'Contoh rekaan. Ganti isinya dengan kejadianmu sendiri.', '200 kemasan dicetak ulang',
          'Percetakan lembur dua malam', 'Klien mulai memeriksa semuanya', 'Rekan yang menerima teleponnya', 'Kamu ragu pada pekerjaan sendiri') +
        p('Kalau bagian bawahnya lebih banyak daripada dugaanmu, dokumen sejenis layak mendapat waktu di awal pekerjaan. Kalau ternyata hampir kosong, akui juga itu. Ada dokumen yang memang boleh dibaca belakangan, dan tidak perlu ada rasa bersalah karenanya.') },
      { id: 'pola', title: 'Pertanyaan 3 dan 4: apakah ini berulang?', body:
        p(b('Pernahkah kamu terkena dua kali oleh jenis dokumen yang sama?') + ' Dua kali oleh syarat layanan berarti ada celah dalam cara kerjamu. Dua kali oleh dokumen yang sama persis berarti pelajaran pertamanya tidak pernah ditulis di tempat yang bisa kamu temukan.') +
        cycle('Putaran yang mungkin kamu kenal', 'Putaran ini berhenti kalau langkah keempat menghasilkan sesuatu yang tersimpan.', 'Berulang',
          ['Mulai', 'dengan semangat, tanpa membaca'],
          ['Terkena', 'ada yang salah, dokumennya dibuka'],
          ['Berjanji', '“lain kali kubaca dulu”'],
          ['Lupa', 'proyek baru, dokumen baru']) +
        p(b('Siapa di sekitarmu yang selalu sudah membaca?') + ' Hampir setiap tempat kerja punya satu orang seperti itu. Kalau jawabanmu langsung muncul, tanyakan kepadanya bagaimana ia tahu dokumen mana yang penting. Caranya biasanya sederhana, misalnya selalu mencari kata “tidak boleh” dan “batas”. Kalau tidak ada nama yang muncul, mungkin timmu sedang bergiliran terkena.') +
        p('Bandingkan juga dengan satu dokumen yang pernah kamu baca tepat waktu. Apa bedanya? Mungkin waktu itu ada orang yang memintanya, ada uang besar yang dipertaruhkan, atau dokumennya hanya satu halaman. Keadaan itu bisa kamu tiru. Meminta rekan menanyakan “sudah dibaca?” pada hari pertama, misalnya, sudah menghadirkan salah satunya.') },
      { id: 'sekarang', title: 'Pertanyaan 5: dokumen apa yang belum kamu baca hari ini?', body:
        p('Pertanyaan ini menghadap ke depan. Lihat pekerjaan yang sedang berjalan dan sebutkan satu dokumen yang mengikatnya, yang kamu tahu ada, dan belum kamu buka.',
          'Perhatikan reaksimu saat namanya muncul. Kalau kamu segera mencari alasan kenapa ia tidak penting, coba uji alasannya: apa hal terburuk yang bisa tertulis di sana? Kalau hal terburuknya hanya merepotkan, biarkan. Kalau ia bisa menghentikan rilis, menarik uang, atau merugikan orang, kamu baru saja menemukan pekerjaan untuk sore ini.') +
        p('Kalau tidak ada satu pun yang terpikir, cari di tiga tempat: perjanjian dengan orang yang membayarmu, syarat layanan pihak luar yang kamu pakai, dan aturan dari pihak yang berhak menolak hasil akhirmu. Hampir setiap pekerjaan punya setidaknya satu dari ketiganya.') },
      { id: 'langkah', title: 'Satu langkah lima belas menit', body:
        p('Buka dokumen tadi sekarang dan baca dengan cara yang sempit:') +
        ul('Cari kata yang menandai batas: “tidak boleh”, “wajib”, “maksimal”, “paling lambat”, “kecuali”.',
          'Salin paling banyak tiga kalimat yang mengenai pekerjaanmu.',
          'Letakkan ketiganya di tempat kerjamu, misalnya di tiket atau di halaman depan folder, bersama tanggal hari ini.',
          'Beri tahu satu orang yang juga terikat oleh dokumen itu.') +
        p('Setelah lima belas menit, kamu mungkin tidak menemukan apa-apa. Itu hasil yang menyenangkan. Mungkin juga kamu menemukan satu kalimat yang membuat dudukmu lebih tegak. Bedanya, kali ini kamu mengatakan “oh, ternyata tertulis” ketika masih ada waktu untuk berbuat sesuatu.') },
    ],
  },
];
