import { p, ul, ol, b, quote, table, vs, checks, story, chat, quad, halve, receipt, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w34-25-memilih-utang-yang-layak-dibayar',
    title: 'Memilih Utang Teknis yang Memang Layak Dibayar',
    excerpt: 'Merapikan sambil lewat bisa kebablasan, dan daftar utang selalu lebih panjang dari waktunya. Begini cara memasang batas lalu memilih yang penting.',
    tags: ['Utang teknis', 'Prioritas'],
    lead: 'Begitu kebiasaan merapikan mulai menyenangkan, masalah barunya datang: kamu ingin merapikan semuanya. Di titik ini yang dibutuhkan adalah rem dan peta.',
    sections: [
      { id: 'kebablasan', title: 'Saat niat baik melebar', body:
        p('Tim yang merawat aplikasi tagihan air desa baru saja menemukan ritme. Beberapa tiket berturut-turut membawa perapian kecil, dan semuanya lancar. Lalu datang tiket yang mengubah biaya beban. Kamu membuka berkasnya, membetulkan satu nama, melihat berkas sebelahnya, dan terus berjalan.',
          'Sore harinya perubahanmu berisi satu fitur dan perapian di sebelas berkas. Peninjau membutuhkan setengah hari untuk membacanya. Satu kesalahan pembulatan lolos, dan tagihan satu dusun keliru sampai siang. Yang paling lama justru mencari letaknya, karena setiap baris dari sebelas berkas itu adalah tersangka.',
          'Tidak satu pun dari perapian itu keliru niatnya. Yang hilang adalah batas.') },
      { id: 'rem', title: 'Tiga batas yang mudah diingat', body:
        ul(b('Terpisah.') + ' Perapian dan fitur dikirim sebagai dua perubahan. Kalau ada yang salah, kamu tahu harus melihat ke mana.',
          b('Terukur waktunya.') + ' Paling lama satu jam di dalam satu tiket. Angka itu kesepakatan, boleh kamu sesuaikan, asalkan sama untuk semua orang.',
          b('Dicatat kalau lebih.') + ' Perapian yang ternyata butuh tiga jam ditulis sebagai tiket sendiri, lalu bersaing secara terbuka dengan pekerjaan lain.') +
        p('Batas ketiga menahan dorongan untuk “sekalian saja”. Menulis tiket membuatmu tenang karena temuannya tidak hilang, dan membuat tim bisa menimbang apakah ia memang pantas dikerjakan.') },
      { id: 'pilih', title: 'Lalu pilih mana yang dibayar', body:
        p('Rem menjaga ukuran. Ia belum memberi arah. Untuk arah, buka seluruh daftar keinginanmu dan ajukan dua pertanyaan pada setiap baris: seberapa sering kita lewat sini, dan seberapa parah kalau salah?') +
        table(['Bagian', 'Sering dilewati?', 'Parah kalau salah?', 'Keputusan'],
          ['Hitungan tagihan', 'Sangat', 'Sangat', 'Dibayar'],
          ['Catat meteran', 'Sering', 'Cukup', 'Dibayar'],
          ['Pembayaran', 'Kadang', 'Sangat', 'Dibayar'],
          ['Buku tamu kantor', 'Setahun sekali', 'Hampir tidak', 'Dicoret'],
          ['Cetak spanduk', 'Jarang', 'Tidak', 'Dicoret']) +
        p('Buku tamu mungkin berisi kode paling memalukan di seluruh proyek. Tetap dicoret. Rasa malu tidak menagih apa pun dari warga yang membayar air, dan membenahinya berarti mengambil waktu dari hitungan tagihan.') },
      { id: 'merelakan', title: 'Merelakan yang tidak dipilih', body:
        p('Mencoret lebih sulit daripada memilih. Ada perasaan bahwa membiarkan kode jelek berarti menurunkan standar. Cobalah melihatnya dari sisi lain: setiap utang yang dibayar menghabiskan waktu yang sama, entah ia mengganggu setiap hari atau tidak pernah.',
          'Coretan juga tidak harus permanen. Pindahkan ke halaman lain dengan satu baris alasan dan syarat untuk dilihat lagi, misalnya “kalau buku tamu mulai dipakai untuk laporan”. Dengan begitu daftar utama tetap pendek dan keputusanmu bisa ditelusuri.',
          'Yang tersisa di daftar utama sebaiknya sedikit. Tiga bagian sudah cukup untuk memberi arah pada puluhan tiket berikutnya.') },
      { id: 'harga', title: 'Harga yang disebutkan di depan', body:
        p('Memilih tidak menghapus ongkos. Tiket di tiga bagian itu akan memakan waktu lebih lama, karena masing-masing membawa sedikit perapian. Sampaikan kepada orang yang menunggu, sebelum mereka merasakannya sendiri.') +
        quote('“Untuk beberapa waktu, pekerjaan di hitungan tagihan, meteran, dan pembayaran akan bertambah paling lama satu jam per tiket. Tujuannya supaya kesalahan seperti yang di dusun kemarin lebih cepat ditemukan. Bagian lain tidak terpengaruh.”') +
        p('Kemajuannya juga pelan. Ada hari ketika rasanya tidak ada yang berubah. Itu bagian dari kesepakatan: kamu menukar perubahan besar yang dramatis dengan perubahan kecil yang tidak pernah membatalkan fitur.') },
      { id: 'tinjau', title: 'Kapan pilihannya ditinjau lagi', body:
        p('Peta ini mengikuti pekerjaan, dan pekerjaan berpindah. Kalau desa mulai mengelola iuran sampah di aplikasi yang sama, bagian yang tadinya sepi bisa mendadak ramai. Lihat kembali setiap beberapa bulan atau ketika arah produk berubah.',
          'Saat meninjau, mulailah dari pertanyaan sederhana: apakah tiga bagian yang kita pilih memang yang paling sering dilewati sejak terakhir kali? Riwayat perubahan kode bisa menjawabnya dengan cepat. Kalau jawabannya tidak, ganti pilihannya tanpa merasa bersalah pada rencana lama.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w34-26-rekap-salah-dan-sebelas-tersangka',
    title: 'Rekapnya Salah dan Kamu Punya Sebelas Tersangka',
    excerpt: 'Telepon pagi masuk, dan perubahan kemarin berisi satu fitur plus perapian di sebelas berkas. Urutan tindakan sepuluh menit pertamanya ada di sini.',
    tags: ['Insiden', 'Refactoring'],
    lead: 'Belum sempat duduk, teleponmu sudah berbunyi. Angka setoran di layar tidak cocok dengan uang di laci, dan satu-satunya yang berubah sejak kemarin adalah kiriman dari laptopmu.',
    sections: [
      { id: 'pagi', title: 'Pukul tujuh di toko grosir', body:
        chat('Sebelum toko buka', 'Pertanyaan terakhir terdengar sederhana. Jawabannya bergantung pada bentuk perubahan yang kamu kirim.',
          { who: 'Kepala kasir', text: 'Rekap setoran semalam salah. Selisihnya besar. Sepuluh menit lagi kami buka.' },
          { who: 'Kamu', text: 'Sebentar, aku cek perubahan kemarin.', me: true },
          { who: 'Rekan', text: 'Yang mana penyebabnya?' }) +
        p('Kamu membuka perubahan kemarin. Fitur potongan harga untuk pembelian lusinan, ditambah perapian nama, pemindahan fungsi, dan pembersihan salinan. Sebelas berkas. Kamu menggulir ke bawah, lalu ke bawah lagi, berharap barisnya memperkenalkan diri.') },
      { id: 'jebakan', title: 'Jebakan yang terbuka pada menit pertama', body:
        p('Dorongan paling kuat adalah mencari baris yang salah. Kamu pembuatnya, ingatanmu masih segar, dan rasanya tinggal sedikit lagi ketemu. Perasaan itu bisa bertahan satu jam.',
          'Jebakan keduanya adalah menambal hasilnya. Kalau rekap kurang sekian, tambahkan sekian. Angka di layar menjadi benar untuk pagi ini, dan sumber kesalahannya tetap menunggu transaksi berikutnya.',
          'Yang sedang dibutuhkan kasir adalah angka yang bisa dipercaya sebelum pintu dibuka. Mencari penyebab adalah kebutuhanmu, dan ia boleh datang belakangan.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        ol(b('Pastikan dampaknya.') + ' Hanya rekap, atau struk pembeli juga salah? Kalau pembeli ditagih keliru, beri tahu kasir agar menghitung manual dahulu.',
          b('Kembalikan versi sebelumnya.') + ' Batalkan seluruh perubahan kemarin, termasuk fiturnya. Potongan lusinan bisa menunggu sampai siang.',
          b('Periksa apakah data ikut berubah.') + ' Kalau kiriman kemarin mengubah cara data disimpan, mengembalikan kode saja bisa memperparah. Lihat dulu sebelum menekan tombol.',
          b('Uji dengan satu transaksi nyata.') + ' Minta kasir membandingkan satu rekap dengan catatan di laci.',
          b('Kabari.') + ' “Rekap sudah kembali memakai hitungan lama. Potongan lusinan sementara tidak aktif. Kabar berikutnya jam sepuluh.”') +
        p('Langkah kedua terasa mahal karena fitur yang benar ikut hilang. Itulah ongkos dari mencampur. Seandainya fitur dan perapian terpisah, kamu bisa membatalkan salah satunya dan membiarkan yang lain tetap bekerja.') },
      { id: 'cari', title: 'Setelah toko buka: persempit', body:
        p('Sekarang waktunya mencari, dengan tenang dan di laptopmu sendiri. Ambil transaksi semalam yang hasilnya salah sebagai ujian. Lalu terapkan perubahan sebagian demi sebagian.') +
        halve('Sebelas berkas menjadi satu', 'Contoh pencarian. Setiap langkah menjalankan ujian yang sama.',
          [11, 'Semua perubahan: rekap salah'], [6, 'Setengahnya diterapkan: masih salah'], [3, 'Setengah lagi: masih salah'], [1, 'Pembulatan pindah ke dalam perulangan']) +
        p('Penyebabnya pada contoh ini adalah fungsi pembulatan yang dipindahkan “supaya rapi”. Dulu total dijumlahkan lalu dibulatkan sekali. Setelah dipindah, setiap barang dibulatkan sebelum dijumlahkan. Kodenya memang lebih bersih, dan hasilnya berbeda.') },
      { id: 'kirim-ulang', title: 'Kirim ulang dalam potongan', body:
        p('Jangan mengirim kembali sebelas berkas dengan satu perbaikan. Pecah. Fitur potongan lusinan berangkat lebih dahulu karena ditunggu orang. Perapian menyusul satu per satu, dan masing-masing membawa bukti bahwa hasilnya sama untuk transaksi semalam.',
          'Sebagian perapian mungkin tidak jadi dikirim. Setelah dilihat satu per satu, beberapa hanya mengganti selera. Kejadian pagi ini memberimu alasan yang baik untuk merelakannya.',
          'Simpan transaksi semalam sebagai tes. Ia sudah terbukti mampu menangkap kesalahan yang lolos dari dua pasang mata.') },
      { id: 'rasa', title: 'Yang sebaiknya tidak kamu simpulkan', body:
        p('Setelah pagi seperti ini, kesimpulan yang paling menggoda adalah berhenti merapikan. Rekan yang menerima telepon mungkin ikut mengatakannya. Dengarkan kekesalannya, minta maaf untuk selisihnya, lalu tunjukkan perbedaan yang akan mereka lihat pada kiriman berikutnya: ukurannya lebih kecil, terpisah, dan mudah dibatalkan.',
          'Kesalahannya sendiri akan terjadi lagi suatu hari, sebab setiap perubahan membawa kemungkinan salah. Yang bisa kamu atur adalah berapa lama orang harus menunggu sampai penyebabnya ditemukan. Dengan satu berkas, mungkin beberapa menit. Dengan sebelas berkas, kamu sudah tahu rasanya.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w34-27-seberapa-sering-seberapa-parah',
    title: 'Seberapa Sering Dilewati, Seberapa Parah Kalau Salah',
    excerpt: 'Dua pertanyaan ini cukup untuk memilah daftar utang teknis. Kenali cara menjawabnya dengan bukti, dan keadaan ketika keduanya belum memadai.',
    tags: ['Prioritas', 'Utang teknis'],
    lead: 'Kode paling jelek di proyekmu belum tentu yang paling merugikan. Bisa jadi ia seperti gudang di belakang rumah: berantakan, terkunci, dan tidak pernah membuat siapa pun terlambat.',
    sections: [
      { id: 'prinsip', title: 'Utang baru menagih saat disentuh', body:
        p('Istilah utang teknis mengajak kita membayangkan bunga yang berjalan setiap hari. Gambarannya membantu, dengan satu koreksi: bunganya muncul terutama ketika seseorang harus membaca, mengubah, atau mengandalkan kode tersebut. Kode kusut yang tidak pernah dibuka dan bekerja dengan benar hampir tidak menagih.',
          'Dari sana lahir dua pertanyaan. ' + b('Seberapa sering kita lewat sini?') + ' Jawabannya mengukur seberapa sering bunga ditagih. ' + b('Seberapa parah kalau salah?') + ' Jawabannya mengukur besarnya kerugian ketika kekusutan itu akhirnya menjebak seseorang.') },
      { id: 'peta', title: 'Digambar sebagai peta', body:
        quad('Daftar utang aplikasi klinik hewan', 'Contoh penempatan. Kotak yang ditandai mendapat waktu lebih dulu.',
          ['Jarang dilewati', 'Sering dilewati'], ['Parah kalau salah', 'Ringan kalau salah'],
          [['Jaga dengan tes', 'Hitungan dosis tahunan'], ['Bayar dulu', 'Jadwal vaksin dan resep'], ['Coret', 'Album foto pasien'], ['Rapikan kalau lewat', 'Pencarian nama pemilik']]) +
        p('Keempat kotak meminta perlakuan berbeda. Kotak kanan atas mendapat cicilan di setiap tiket. Kotak kanan bawah cukup dirapikan kalau kebetulan nyaman, karena gangguannya kecil walaupun sering.',
          'Kotak kiri atas sering diperlakukan keliru. Karena parah, orang ingin membongkarnya. Karena jarang dilewati, tidak ada yang benar-benar memahaminya, sehingga membongkarnya justru berisiko. Untuk kotak ini, menambah tes dan pemeriksaan sering lebih berguna daripada mengubah bentuk kodenya.') },
      { id: 'bukti', title: 'Jawab dengan jejak, jangan ingatan', body:
        p('Ingatan membesar-besarkan bagian yang menyakitkan. Untuk frekuensi, kamu punya sumber yang lebih adil: riwayat perubahan kode. Hitung berapa kali suatu berkas berubah dalam enam bulan terakhir. Kebanyakan orang terkejut melihat berkas mana yang berada di puncak.',
          'Untuk keparahan, ajukan pertanyaan yang konkret. Siapa yang dirugikan? Apakah bisa diperbaiki, atau sudah terlanjur terjadi? Berapa lama sampai ada yang sadar? Jadwal vaksin yang salah mungkin baru ketahuan sebulan kemudian, ketika pemilik anjing datang marah atau, lebih buruk, tidak datang. Kesalahan yang lama tersembunyi layak dinilai lebih berat daripada yang langsung terlihat.') },
      { id: 'lain', title: 'Cara yang sama untuk merawat motor', body:
        p('Pemilik motor yang uangnya terbatas tidak mengganti semua yang usang. Rem dipakai setiap hari dan akibatnya berat, jadi didahulukan. Ban begitu juga. Cat yang tergores terlihat setiap pagi dan tidak membahayakan siapa pun. Lampu hazard jarang dipakai, tetapi sekali dibutuhkan ia harus menyala, maka cukup diperiksa berkala.',
          'Goresan cat sering menang dalam percakapan, karena ia yang paling terlihat. Dalam proyek perangkat lunak, perannya dimainkan oleh kode dengan gaya lama atau nama yang lucu. Ia menarik perhatian saat ditinjau, dan tidak ada pengguna yang pernah dirugikan olehnya.') },
      { id: 'patah', title: 'Kapan dua pertanyaan belum cukup', body:
        ul(b('Rencana ke depan.') + ' Bagian yang sepi selama ini bisa menjadi ramai karena fitur besar akan dibangun di sana. Riwayat tidak mengetahuinya.',
          b('Keamanan.') + ' Celah tidak menunggu kode dilewati tim. Orang luar bisa melewatinya sendiri.',
          b('Komponen yang akan mati.') + ' Pustaka yang berhenti mendapat pembaruan punya tenggatnya sendiri, terlepas dari seberapa sering disentuh.',
          b('Ongkos membayarnya.') + ' Dua baris dengan nilai sama bisa berbeda biaya sepuluh kali lipat. Yang murah boleh didahulukan.') +
        p('Untuk keamanan dan komponen yang akan mati, jangan paksakan masuk ke peta ini. Buat daftar tersendiri dengan tanggal, dan bicarakan secara terbuka.') },
      { id: 'pakai', title: 'Mulai dari tiga baris', body:
        p('Kamu tidak perlu memetakan seluruh proyek. Ambil tiga keluhan yang paling sering terdengar di tim dan letakkan masing-masing di peta. Kemungkinan salah satunya mendarat di kotak kiri bawah.',
          'Sampaikan temuan itu dengan lembut kepada yang mengeluhkannya. Kodenya memang jelek, dan ia tidak keliru soal itu. Kalian hanya sepakat bahwa jam yang terbatas lebih berguna di jadwal vaksin.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w34-28-mitos-sekalian-dirapikan-semua',
    title: 'Mitos: Mumpung Berkasnya Terbuka, Sekalian Semua',
    excerpt: 'Kata “sekalian” terdengar hemat, padahal ongkosnya dibayar peninjau dan orang yang mencari kesalahan. Lihat kapan ia tepat dan apa gantinya.',
    tags: ['Code review', 'Refactoring'],
    lead: 'Mampir ke warung sekalian membeli sabun memang menghemat perjalanan. Dari pengalaman itulah kata “sekalian” mendapat nama baiknya, lalu dibawa ke tempat yang aturannya berbeda.',
    sections: [
      { id: 'hemat', title: 'Hitungan yang terasa hemat', body:
        p('Ketika berkas sudah terbuka, kamu sudah mengerti isinya. Menutupnya lalu kembali di lain hari berarti mengulang usaha memahami. Jadi wajar kalau muncul pikiran “mumpung di sini”.',
          'Hitungan itu benar untuk satu orang, yaitu kamu, pada satu tahap, yaitu mengetik. Perubahan kode masih melewati beberapa tahap setelahnya, dan di sana tagihannya berpindah tangan.') },
      { id: 'tagihan', title: 'Siapa yang membayar “sekalian”', body:
        p('Bayangkan aplikasi tiket pertunjukan. Tiketnya: tampilkan sisa kursi. Yang dikirim: sisa kursi, pergantian nama di modul pembayaran, pemindahan folder, dan perapian surel konfirmasi.') +
        receipt('Struk satu kata “sekalian”', 'Kamu menghemat sekali buka berkas. Yang lain membayar sisanya.', 'Lebih mahal daripada dua kiriman',
          ['Peninjau', 'membaca belasan berkas dengan dua maksud'], ['Penguji', 'memeriksa surel yang tidak ada di tiket'], ['Rekan lain', 'pekerjaannya bentrok karena folder pindah'], ['Kamu besok pagi', 'tidak tahu bagian mana yang salah']) +
        p('Baris pertama punya akibat yang jarang dihitung. Peninjau yang kelelahan berhenti teliti. Perhatiannya habis di pergantian nama, dan perubahan penting di hitungan kursi hanya dilirik. Jadi kiriman yang gemuk tidak sekadar lambat ditinjau. Ia ditinjau lebih buruk.') },
      { id: 'asal', title: 'Keinginan yang bersembunyi di dalamnya', body:
        p('Kadang “sekalian” lahir dari ketakutan bahwa kesempatan tidak datang lagi. Kalau tidak dirapikan sekarang, kapan? Ketakutan ini masuk akal di tim yang tidak pernah memberi tempat untuk perapian.',
          'Karena itu, melarang “sekalian” tanpa menyediakan jalan lain hanya membuat orang menyembunyikannya. Sediakan jalan yang mudah: kiriman perapian kecil yang boleh diajukan kapan saja dan ditinjau dengan cepat. Begitu orang percaya akan ada kesempatan berikutnya, dorongan memborong akan berkurang dengan sendirinya.') },
      { id: 'pisah', title: 'Cara memisahkan yang terlanjur tercampur', body:
        vs('Dari satu kiriman gemuk', 'Tercampur', 'Dipecah',
          ['Judul: sisa kursi dan perapian', 'Judul: tampilkan sisa kursi'],
          ['Empat belas berkas', 'Tiga berkas'],
          ['Folder ikut pindah', 'Pemindahan dikirim sendiri tanpa ubah isi'],
          ['Batal satu berarti batal semua', 'Bisa dibatalkan salah satu']) +
        p('Praktisnya, simpan perubahan sebagian. Hampir semua alat pengelola versi mengizinkanmu memilih baris mana yang ikut disimpan. Kirim perapian yang dibutuhkan fitur terlebih dahulu, lalu fiturnya. Perapian yang tidak ada hubungannya diajukan setelah itu, atau ditulis di daftar.',
          'Kalau kamu menyadarinya sejak awal, lebih mudah lagi. Saat menemukan sesuatu yang mengganggu di luar jalur, tulis satu baris di kertas dan kembali ke tiket. Temuannya aman, berkasnya tidak bertambah.') +
        checks('Tanda kirimanmu perlu dipecah',
          'Judulnya memerlukan kata “dan”.',
          'Ada berkas yang tidak bisa kamu hubungkan dengan tiketnya.',
          'Kamu merasa perlu menulis “abaikan bagian ini” untuk peninjau.',
          'Membatalkannya akan membuang dua hal yang berbeda.') },
      { id: 'benar', title: 'Kapan “sekalian” boleh', body:
        p('Memperbaiki salah ketik pada komentar di baris yang sama tidak perlu dikirim terpisah. Memecah sampai sehalus itu hanya memindahkan beban ke tempat lain, karena setiap kiriman juga punya ongkos: menulis judul, menunggu pemeriksaan otomatis, meminta persetujuan.',
          'Perubahan yang seragam dan dikerjakan alat juga boleh lebar. Mengganti satu nama fungsi di tiga puluh berkas lewat editor lebih aman dilakukan sekali jalan, dan peninjau hanya perlu memahami satu maksud. Yang menentukan adalah jumlah maksudnya. Jumlah berkas hanya petunjuk kasar.') },
      { id: 'ganti', title: 'Kata pengganti', body:
        p('Ganti “sekalian” dengan “sesudahnya”. Sisa kursi dahulu, sesudahnya nama di pembayaran. Pekerjaannya sama banyak, urutannya jelas, dan setiap orang yang menerima kirimanmu hanya perlu memegang satu hal di kepalanya.',
          'Kalau “sesudahnya” ternyata tidak pernah terjadi, itu pun informasi. Mungkin perapian tersebut memang tidak cukup penting. Kamu mengetahuinya tanpa membebani peninjau, dan tanpa telepon di pagi hari.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w34-29-saring-utang-dengan-angka-kasar',
    title: 'Saring Daftar Utang Teknis dengan Angka Satu sampai Tiga',
    excerpt: 'Beri dua angka pada tiap baris, kalikan, ambil tiga teratas. Contoh lengkap dari aplikasi pusat kebugaran beserta cara membahas angka yang ribut.',
    tags: ['Prioritas', 'Utang teknis'],
    lead: 'Rapat memilih utang teknis bisa berlangsung sejam dan berakhir dengan “semuanya penting”. Dengan dua angka kasar, rapat yang sama biasanya selesai dalam dua puluh menit.',
    sections: [
      { id: 'kumpul', title: 'Langkah 1: tulis semuanya', body:
        p('Kumpulkan keinginan merapikan dari seluruh tim, satu baris per hal. Pada tahap ini jangan menilai. Satu-satunya syarat adalah barisnya menunjuk tempat yang jelas. “Kode berantakan” ditolak, “hitungan masa berlaku anggota” diterima.',
          'Kalau dua orang menulis hal yang mirip, gabungkan sambil bertanya apa bedanya. Kadang mereka memang mengeluhkan hal yang sama. Kadang ternyata satu orang berbicara tentang tampilan, dan yang lain tentang hitungannya.') },
      { id: 'skala', title: 'Langkah 2 dan 3: beri dua angka', body:
        p('Sepakati arti setiap angka sebelum mulai, supaya tiga milikmu sama dengan tiga milik rekanmu.') +
        table(['Angka', 'Seberapa sering dilewati', 'Seberapa parah kalau salah'],
          ['1', 'Beberapa kali setahun', 'Mengganggu, bisa ditunda'],
          ['2', 'Kira-kira tiap bulan', 'Orang harus bekerja ulang'],
          ['3', 'Hampir tiap minggu', 'Uang, data pribadi, atau keselamatan']) +
        p('Minta setiap orang menulis angkanya sendiri dulu, lalu buka bersamaan. Kalau dibacakan satu per satu, orang kedua cenderung mengikuti orang pertama, dan kamu kehilangan perbedaan pendapat yang justru dicari.',
          'Skala tiga sengaja dibuat sempit. Skala sepuluh mengundang perdebatan tentang selisih enam dan tujuh yang tidak mengubah keputusan apa pun.') },
      { id: 'kali', title: 'Langkah 4: kalikan dan urutkan', body:
        p('Ini hasil contoh dari aplikasi pusat kebugaran:') +
        table(['Bagian', 'Sering', 'Parah', 'Nilai'],
          ['Masa berlaku anggota', '3', '3', '9'],
          ['Tagihan bulanan', '2', '3', '6'],
          ['Jadwal kelas', '3', '2', '6'],
          ['Data kesehatan peserta', '1', '3', '3'],
          ['Halaman promo', '3', '1', '3'],
          ['Pinjam handuk', '1', '1', '1'],
          ['Musik ruangan', '1', '1', '1']) +
        p('Perkalian dipakai karena kedua hal itu saling menguatkan. Bagian yang sering dilewati dan parah mendapat nilai yang jauh di atas, sedangkan bagian yang hanya unggul di satu sisi berkumpul di tengah. Jangan membaca sembilan sebagai “sembilan kali lebih penting daripada satu”. Angka ini hanya untuk mengurutkan.') },
      { id: 'debat', title: 'Dengarkan baris yang diperdebatkan', body:
        p('Bagian paling bernilai dari latihan ini muncul ketika angkanya berbeda. Misalnya kamu memberi jadwal kelas angka parah satu, dan rekan dari meja depan memberi tiga.') +
        dots('Penilaian “parah” untuk jadwal kelas', 'Contoh perbedaan sebelum dan sesudah dibicarakan, dalam skala tiga.',
          ['Developer', 1, '“Paling cuma jam yang salah tampil.”'],
          ['Meja depan', 3, '“Minggu lalu dua kelas bentrok di satu ruangan.”'],
          ['Setelah dibahas', 2, 'Orang harus bekerja ulang, tidak ada yang celaka.']) +
        p('Tanyakan satu hal kepada orang dengan angka tertinggi: kejadian apa yang ada di kepalamu? Ceritanya lebih berharga daripada angkanya. Kalau setelah itu masih berbeda, ambil yang lebih tinggi dan lanjutkan. Dua menit per baris sudah cukup.') },
      { id: 'tiga', title: 'Langkah 5: ambil tiga, pindahkan sisanya', body:
        p('Tiga teratas menjadi arah cicilan untuk beberapa waktu. Setiap tiket yang melewati ketiganya boleh membawa satu perapian kecil. Sisanya dipindahkan ke halaman lain, supaya daftar utama bisa dibaca dalam sekali pandang.',
          'Data kesehatan peserta di baris keempat pantas dilihat khusus. Nilainya rendah karena jarang disentuh, padahal akibatnya berat. Baris seperti ini jangan sekadar diurutkan. Tandai, periksa siapa yang bisa mengaksesnya, dan tambahkan pemeriksaan bila perlu.') +
        checks('Hasil saringan yang siap dipakai',
          'Setiap baris menunjuk tempat yang jelas di aplikasi.',
          'Arti angka 1, 2, dan 3 disepakati sebelum menilai.',
          'Baris dengan angka parah 3 sudah dilihat satu per satu.',
          'Hanya tiga yang masuk daftar utama.',
          'Ada tanggal untuk menyaring ulang.') },
      { id: 'batas', title: 'Jangan percaya angkanya terlalu jauh', body:
        p('Angka memberi kesan pasti pada sesuatu yang sebenarnya perkiraan. Kalau hasil urutannya terasa janggal bagi semua orang, percayai kejanggalan itu dan cari penyebabnya. Biasanya ada satu hal yang tidak tertangkap oleh dua kolom, misalnya fitur besar yang akan segera dibangun.',
          'Angka juga bisa dimainkan. Orang yang sangat ingin membenahi halaman promo akan menemukan alasan untuk angka tiga. Obatnya kembali ke pertanyaan yang sama: tunjukkan kejadiannya. Latihan ini berhasil kalau menghasilkan percakapan yang baik dan tiga pilihan yang disepakati. Tabelnya sendiri boleh dibuang sesudahnya.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w34-30-perapian-yang-merusak-sesuatu',
    title: 'Pernahkah Perapianmu Justru Merusak Sesuatu?',
    excerpt: 'Ingat satu perapian yang diniatkan baik dan berakhir dengan kerusakan. Pertanyaan di sini membantu menemukan pelajarannya tanpa berhenti merapikan.',
    tags: ['Refleksi', 'Refactoring'],
    lead: 'Kamu hanya ingin membuat kodenya lebih enak dibaca. Beberapa jam kemudian ada yang bertanya kenapa laporan kosong. Kalau kamu tersenyum kecut membaca ini, silakan lanjut.',
    sections: [
      { id: 'kejadian', title: 'Apa yang kamu ubah, apa yang ikut jatuh?', body:
        p('Tulis dua hal itu dalam satu kalimat, tanpa penjelasan dan tanpa pembelaan. Contohnya: “Fungsi format nomor telepon dirapikan, pesan pengingat untuk pasien berhenti terkirim.”',
          'Sekarang lihat jarak antara keduanya. Kalau berdekatan, misalnya nama fungsi yang salah ketik di berkas yang sama, kesalahannya mungkin tertangkap oleh pemeriksaan sederhana. Kalau berjauhan seperti contoh tadi, ada hubungan tersembunyi yang belum diketahui siapa pun. Perapianmu yang memunculkannya ke permukaan, dan ia sudah ada jauh sebelum kamu datang.') },
      { id: 'ditemukan', title: 'Siapa yang menemukannya lebih dulu?', body:
        table(['Yang menemukan', 'Yang bisa diperkuat'],
          ['Tes otomatis', 'Tidak ada, sistemnya bekerja'],
          ['Peninjau', 'Ucapkan terima kasih, lalu tanya apa yang membuatnya curiga'],
          ['Kamu, sesaat setelah rilis', 'Kebiasaan mengecekmu baik, geser sedikit lebih awal'],
          ['Pengguna', 'Pemeriksaan sebelum dan sesudah'],
          ['Tidak ada, selama berminggu-minggu', 'Pemantauan bagian itu']) +
        p('Baris terakhir paling tidak nyaman. Kerusakan yang lama tidak disadari berarti bagian tersebut berjalan tanpa penjaga. Kejadian berikutnya bisa datang dari sebab lain, dan hasilnya akan sama: tidak ada yang tahu.') },
      { id: 'lama', title: 'Berapa lama sampai penyebabnya ketemu?', body:
        p('Pisahkan dua waktu yang sering tercampur: waktu sampai ada yang sadar, dan waktu sampai penyebabnya diketahui. Yang pertama bergantung pada pengawasan. Yang kedua sangat bergantung pada ukuran kirimanmu.') +
        story('Dua versi kejadian yang sama', 'Contoh waktu. Kesalahannya identik, bentuk kirimannya berbeda.',
          { at: 'Kiriman kecil', title: 'Hanya format telepon', text: 'Riwayat hari itu berisi satu perubahan. Dugaan pertama langsung tepat.', tag: 'hitungan menit', mood: 'up' },
          { at: 'Kiriman besar', title: 'Format, folder, dan fitur baru', text: 'Tiga orang membaca bagian yang berbeda dan saling meminta kepastian.', tag: 'setengah hari', mood: 'down' }) +
        p('Ingat kembali kejadianmu. Seandainya perubahan yang sama dikirim sendirian, apakah pencariannya akan lebih singkat? Kalau ya, itu perbaikan yang bisa langsung kamu terapkan tanpa meminta izin siapa pun.') },
      { id: 'setelah', title: 'Apa yang berubah pada caramu merapikan?', body:
        p('Biasanya ada tiga jawaban, dan masing-masing menyimpan sesuatu.') +
        ul(b('“Aku berhenti merapikan.”') + ' Rasa aman itu sementara. Kode yang tidak pernah disentuh makin sulit dipahami, sehingga perubahan berikutnya lebih berisiko lagi.',
          b('“Aku lebih hati-hati.”') + ' Niatnya baik, wujudnya kabur. Coba sebutkan satu tindakan yang sekarang kamu lakukan dan dulu tidak.',
          b('“Aku sekarang selalu ___.”') + ' Kalau titik-titiknya terisi, kejadian itu sudah terbayar. Mungkin mengirim terpisah, mungkin membandingkan hasil dulu, mungkin tidak merilis di hari Jumat.') +
        p('Tidak apa-apa kalau jawabanmu yang pertama. Coba periksa siapa yang mengajarkan kesimpulan itu: kejadiannya sendiri, atau cara orang bereaksi waktu itu.') },
      { id: 'reaksi', title: 'Bagaimana timmu bereaksi?', body:
        p('Kalau yang tersisa di ingatanmu adalah rasa malu, kemungkinan pembicaraannya berputar pada siapa. Tim yang seperti itu perlahan kehilangan orang yang berani merapikan, dan tidak pernah tahu alasannya.',
          'Kalau yang tersisa adalah satu tes baru atau satu kebiasaan baru, pembicaraannya berputar pada bagaimana. Kamu bisa ikut membentuk reaksi semacam itu saat orang lain yang mengalaminya. Kalimat pembukanya sederhana: “Perubahan apa yang membuat ini lolos?” Bandingkan dengan “Siapa yang menyuruh dirapikan?”') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Kembali ke kalimat yang kamu tulis di awal. Tambahkan satu anak kalimat: “… dan itu akan tertangkap kalau ada ___.” Isi dengan sesuatu yang bisa dibuat dalam satu jam, misalnya satu tes untuk nomor telepon dengan kode negara.',
          'Buat pemeriksaan itu, walaupun kejadiannya sudah lama. Kesalahan yang pernah terjadi sekali punya jalan yang sudah terbuka untuk kembali. Dan kalau kamu belum pernah mengalaminya sama sekali, tanyakan pada rekan yang lebih lama bekerja. Hampir semuanya punya satu cerita, dan mendengarnya jauh lebih murah daripada membuat ceritamu sendiri.') },
    ],
  },
];
