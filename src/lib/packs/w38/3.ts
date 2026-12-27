import { p, ul, ol, b, quote, table, vs, checks, story, iceberg, receipt, stack, hub, range, fig, row, node, arr, ask, pair } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w38-13-ongkos-aplikasi-nyaris-kosong',
    title: 'Ongkos Sebenarnya dari Aplikasi yang Nyaris Kosong',
    excerpt: 'Tagihan server hanya bagian kecil dari biaya. Ada akhir pekan, pembaruan wajib, dan data orang yang sudah pergi. Begini melihat semuanya dalam satu halaman.',
    tags: ['Biaya', 'Privasi'],
    lead: 'Surelnya singkat. Toko aplikasi meminta pembaruan, atau aplikasimu tidak lagi muncul bagi pengguna HP baru. Kamu menyisihkan satu hari Sabtu, dan sampai sore kodenya belum juga bisa dibangun.',
    sections: [
      { id: 'sabtu', title: 'Satu hari untuk kembali ke titik nol', body:
        p('Aplikasi itu mempertemukan guru les dengan orang tua murid. Fiturnya tidak bertambah hari ini, tidak ada galat yang diperbaiki. Seluruh Sabtu habis untuk mencari versi alat bangun yang cocok, mengganti pustaka yang sudah ditinggalkan pembuatnya, dan membuat ulang kunci yang kedaluwarsa. Malamnya aplikasi kembali persis seperti kemarin.',
          'Inilah sifat biaya merawat. Dunia di sekitar aplikasimu terus bergerak: sistem operasi, aturan toko, sertifikat, pustaka. Diam di tempat pun membutuhkan langkah. Semakin lama tidak disentuh, semakin besar loncatan yang harus dikejar sekaligus, dan ingatanmu tentang cara kerjanya makin tipis.') +
        p('Karena itu, tiga pembaruan kecil dalam setahun sering lebih murah daripada satu pembaruan besar setelah tiga tahun. Kalau kamu memilih mendiamkan, kamu sedang menabung pekerjaan yang bunganya terus berjalan.') },
      { id: 'lembar', title: 'Tuliskan semuanya, termasuk yang tak bertagihan', body:
        p('Ambil kertas dan daftar yang keluar selama setahun terakhir. Mulai dari yang mudah.') +
        receipt('Setahun merawat aplikasi les', 'Contoh. Baris terakhir sengaja dibiarkan tanpa harga.', 'Lebih dari yang tertagih',
          ['Server dan cadangan', '12 tagihan kecil'], ['Domain dan akun toko', '2 tagihan tahunan'], ['Pembaruan wajib', '3 hari Sabtu'], ['Menjawab surel nyasar', 'Beberapa malam'], ['Data ribuan keluarga', '?']) +
        p('Sampai baris keempat, jumlahnya masih terasa ringan. Kamu mungkin sudah hampir menutup buku. Baris kelima yang membuat pulpen berhenti, sebab tidak ada tagihan yang pernah menyebutnya.') },
      { id: 'data', title: 'Baris yang membuat pulpen berhenti', body:
        p('Coba lihat isi basis data aplikasi les itu. Nama orang tua, nomor telepon, alamat rumah tempat les berlangsung, nama anak, kelasnya, dan jam berapa ia belajar. Digabungkan, isinya menjadi jadwal keberadaan anak-anak.',
          'Hampir semua pemiliknya sudah lupa pernah mendaftar. Anaknya mungkin sudah kuliah. Kalau suatu malam server yang jarang kamu tengok itu dibobol, kamu harus mengabari ribuan keluarga tentang aplikasi yang tidak mereka ingat. Aturan pelindungan data pribadi juga umumnya mewajibkan pengelola memberi tahu orang yang terdampak dalam waktu singkat.') +
        iceberg('Biaya yang tampak dan yang menunggu', 'Bagian bawah tidak pernah muncul di laporan bulanan, sampai suatu hari muncul sekaligus.', 'Tagihan server bulanan',
          'Pustaka lama dengan celah yang sudah diketahui umum', 'Cadangan di tempat yang terlupakan', 'Alamat dan jadwal anak-anak', 'Kunci akses milik orang yang sudah keluar', 'Kewajiban memberi kabar kalau bocor') },
      { id: 'penanggung', title: 'Siapa yang menanggung', body:
        p('Biaya uang dan waktu jatuh kepadamu. Kamu bisa menerimanya dengan sadar, seperti orang yang merawat mobil tua. Risiko data berbeda. Ia ditanggung oleh orang yang tidak mendapat manfaat apa pun lagi, dan tidak tahu bahwa mereka sedang menanggungnya.',
          'Perbedaan ini mengubah pertanyaannya. “Apakah aku sanggup membayar?” hanya mencakup separuh cerita. Pertanyaan lengkapnya: apakah pantas ribuan keluarga menanggung risiko supaya belasan orang tetap bisa memakai aplikasi ini, dan supaya aku tidak perlu mengambil keputusan?') +
        p('Ujian kecilnya begini: bayangkan salah satu orang tua itu duduk di sebelahmu ketika kamu berkata “biarkan saja menyala”. Apakah kamu masih nyaman mengucapkannya? Kalau ya, lanjutkan dengan tenang. Kalau tidak, kamu sudah tahu bagian mana yang harus dibereskan lebih dulu.') },
      { id: 'kurangi', title: 'Yang bisa dikurangi sebelum memutuskan apa pun', body:
        p('Kabar baiknya, sebagian besar risiko bisa diturunkan tanpa menutup aplikasinya.') +
        ol(b('Hapus kolom yang tidak dipakai.') + ' Kalau tanggal lahir anak tidak lagi dipakai fitur mana pun, ia hanya beban.',
          b('Hapus akun yang lama tidak aktif,') + ' setelah memberi tahu pemiliknya dan memberi waktu untuk masuk kembali.',
          b('Cabut akses lama.') + ' Kunci, akun pengembang, dan kata sandi yang pernah dibagikan.',
          b('Cari salinan.') + ' Berkas ekspor di laptop dan basis data uji sering memuat data yang sama dengan penjagaan yang lebih longgar.') +
        p('Langkah ini tetap berguna apa pun pilihanmu nanti. Kalau aplikasi dirawat, ia lebih aman. Kalau ditutup, pekerjaanmu berkurang.') },
      { id: 'imbang', title: 'Biaya besar belum berarti harus ditutup', body:
        p('Halaman ini menyajikan satu sisi timbangan. Di sisi lain ada orang yang masih memakai, dan kamu belum tahu seberapa penting aplikasi itu bagi mereka. Seorang guru les tunanetra mungkin memilihnya karena satu-satunya yang terbaca baik oleh pembaca layar.',
          'Jadi tahan dulu kesimpulannya. Yang sudah kamu dapatkan adalah harga yang jujur. Dengan harga itu di tangan, kamu bisa bertanya kepada pengguna yang tersisa tanpa berpura-pura bahwa merawatnya gratis. Dan kalau akhirnya dipertahankan, kamu tahu berapa hari Sabtu yang harus dianggarkan.') +
        p('Simpan lembarannya. Tahun depan kamu bisa mengisinya lagi dalam waktu yang jauh lebih singkat, dan perbandingan dua tahun akan menunjukkan apakah bebannya menyusut atau diam-diam bertambah.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w38-14-baris-terakhir-tanpa-angka',
    title: 'Baris Terakhir di Buku Tulis Tidak Punya Angka',
    excerpt: 'Kamu sedang mendaftar biaya aplikasi lama ketika teringat data yang masih tersimpan. Apa arti momen itu, dan apa yang bisa diperiksa dalam sepuluh menit.',
    tags: ['Privasi', 'Biaya'],
    lead: 'Server, domain, akun toko, tiga hari libur. Jumlahnya tidak seberapa, dan tanganmu sudah hendak menutup buku. Lalu kamu teringat titik-titik di peta.',
    sections: [
      { id: 'ingat', title: 'Titik penjemputan jam enam pagi', body:
        p('Aplikasi itu dulu dipakai untuk mengatur antar-jemput sekolah. Orang tua menandai titik penjemputan, sopir melihat urutannya setiap pagi. Sekarang sekolahnya memakai layanan lain, dan yang tersisa hanya segelintir keluarga.',
          'Titik penjemputan itu berada tepat di depan rumah. Di sebelahnya tertulis nama panggilan anak dan jamnya. Kamu menulis “data lokasi murid” di baris terakhir, lalu mencoba mengisi kolom harga. Pulpenmu menggantung. Berapa biaya menyimpan alamat ratusan anak yang sudah tidak memakai aplikasimu?') },
      { id: 'artinya', title: 'Mengapa kolom itu sulit diisi', body:
        p('Semua baris di atasnya mencatat hal yang sudah terjadi. Baris terakhir mencatat hal yang mungkin terjadi, dan pikiran kita punya kebiasaan buruk dengan kemungkinan: karena tidak ada angkanya, kita menuliskannya sebagai nol.',
          'Padahal kolom kosong dan angka nol berbeda jauh. Nol berarti tidak ada biaya. Kosong berarti ada biaya yang belum kamu tahu. Rasa tidak nyaman ketika menatap kolom itu adalah informasi yang benar, dan sebaiknya tidak dihilangkan dengan cepat-cepat menutup buku.') +
        vs('Mengisi baris terakhir', 'Kalau ditulis nol', 'Kalau ditulis apa adanya',
          ['Data tidak ada biayanya', 'Data ratusan anak'],
          ['Tidak perlu diperiksa', 'Isi: nama, titik, jam'],
          ['Buku ditutup', 'Terakhir dijaga: lupa'],
          ['Terlupakan lagi', 'Langkah: periksa malam ini']) },
      { id: 'tanda', title: 'Tanda bahwa ada data yang terlupakan', body:
        ul('Kamu harus berpikir beberapa detik untuk mengingat apa saja yang tersimpan.',
          'Kamu tidak yakin siapa saja yang masih punya kata sandi basis datanya.',
          'Cadangan otomatisnya berjalan, tetapi kamu tidak ingat disimpan di mana.',
          'Dulu pernah ada berkas ekspor yang dikirim lewat surel ke pihak sekolah.',
          'Pembaruan keamanan server terakhir kamu lakukan sebelum ganti pekerjaan.') +
        p('Satu tanda saja sudah cukup untuk meneruskan ke bagian berikut. Ini bukan tuduhan lalai. Data memang tidak pernah mengingatkan bahwa ia masih ada.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Jangan menghapus apa pun malam ini. Menghapus dengan terburu-buru bisa menghilangkan sesuatu yang masih dibutuhkan keluarga yang tersisa. Yang kamu butuhkan adalah gambaran.') +
        story('Urutan sepuluh menit', 'Semua langkahnya hanya membaca dan mencatat, kecuali yang terakhir.',
          { at: 'Menit 1', title: 'Hitung orangnya', text: 'Berapa akun, dan berapa yang masuk dalam setahun terakhir?' },
          { at: 'Menit 3', title: 'Daftar kolomnya', text: 'Tandai yang menunjuk ke orang: nama, telepon, lokasi, foto.' },
          { at: 'Menit 5', title: 'Cari salinannya', text: 'Cadangan, server uji, berkas di laptop.', tag: 'sering terlewat' },
          { at: 'Menit 7', title: 'Lihat siapa yang bisa masuk', text: 'Akun, kunci, dan orang yang sudah tidak terlibat.', mood: 'down' },
          { at: 'Menit 9', title: 'Tutup satu pintu', text: 'Cabut satu akses yang jelas tidak dipakai lagi.', mood: 'up' }) +
        p('Pada akhir menit kesepuluh kamu masih belum punya angka rupiah. Kamu punya kalimat, dan kalimat itu lebih berguna: “Data 640 anak, berisi titik rumah dan jam, dijaga oleh kata sandi yang diketahui tiga orang.”') +
        p('Angka seperti itu contoh, tetapi bentuk kalimatnya bisa langsung kamu pakai. Perhatikan bahwa ia tidak memuat penilaian. Orang yang membacanya akan menilai sendiri, dan biasanya lebih cepat bergerak daripada kalau kamu menulis “datanya kurang aman”.') },
      { id: 'tulis', title: 'Menulis baris itu dengan benar', body:
        p('Gunakan bentuk ini untuk mengisi kolom yang tadi kosong:') +
        quote('“Kami menyimpan [apa] milik [berapa] orang. [Berapa] di antaranya sudah tidak memakai aplikasi ini. Kalau bocor, akibat terburuknya adalah [akibat].”') +
        p('Bagian ketiga memaksa kamu membayangkan orangnya. Untuk daftar belanja, akibat terburuknya mungkin sekadar memalukan. Untuk titik penjemputan anak, akibatnya jauh lebih serius, dan urutan prioritasmu berubah seketika.',
          'Tulis juga siapa yang harus kamu hubungi kalau hal itu benar terjadi, dan lewat apa. Kalau nomor telepon mereka sudah lama berganti, kamu bahkan tidak akan bisa memberi kabar. Kenyataan itu layak masuk ke catatan yang sama.') },
      { id: 'sesudah', title: 'Setelah bukunya boleh ditutup', body:
        p('Kalau aplikasi itu milik sekolah atau tempatmu bekerja, sampaikan temuannya kepada orang yang bertanggung jawab. Pakai kalimat tadi apa adanya, tanpa nada panik. Kamu tidak berhak memutuskan sendiri soal data yang bukan milikmu.',
          'Kalau aplikasi itu milikmu, jadwalkan satu waktu dalam beberapa hari ke depan untuk memilah: mana yang masih dibutuhkan keluarga aktif, mana yang tinggal menunggu dihapus.',
          'Tidak semua baris terakhir seberat ini. Aplikasi yang hanya menyimpan skor permainan tanpa nama mungkin memang boleh diisi “hampir tidak ada”. Bedanya, sekarang kamu menuliskannya setelah memeriksa.') +
        p('Ceritakan pula langkah yang sudah kamu ambil, misalnya akses yang baru dicabut. Laporan yang datang bersama satu perbaikan kecil terasa seperti ajakan bekerja sama, dan orang yang menerimanya lebih mudah menjawab.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w38-15-orangnya-pulang-datanya-menginap',
    title: 'Orangnya Sudah Pulang, Datanya Masih Menginap',
    excerpt: 'Pemakaian turun, tetapi data tidak ikut turun. Pahami mengapa risiko aplikasi sepi tetap sebesar masa ramainya, sementara penjagaannya terus menipis.',
    tags: ['Privasi', 'Data'],
    lead: 'Hotel yang rapi menghapus kartu kunci begitu tamu keluar. Bayangkan hotel yang tidak pernah melakukannya: kamarnya tinggal terisi tiga, tetapi ribuan kunci lama masih bisa membuka pintu.',
    sections: [
      { id: 'arah', title: 'Dua garis yang berpisah', body:
        p('Kita terbiasa menganggap aplikasi mengecil ketika penggunanya berkurang. Lalu lintasnya memang mengecil. Tagihannya mungkin ikut turun. Data bekerja dengan aturan lain: ia bertambah ketika orang datang, dan tidak berkurang ketika mereka pergi.',
          'Ambil aplikasi parkir langganan sebuah pasar. Pada masa ramai ada tiga ribu pelanggan, lengkap dengan pelat nomor, nomor telepon, dan jam keluar masuk. Setelah pasar memakai sistem baru, pemakai aktifnya tinggal dua puluh. Isi basis datanya tetap tiga ribu pelat nomor.') +
        table(['Contoh', 'Masa ramai', 'Sekarang'],
          ['Pengguna aktif', '3.000', '20'],
          ['Data yang tersimpan', '3.000 orang', '3.000 orang'],
          ['Orang yang merawat', '4', '1, sesekali'],
          ['Pembaruan keamanan', 'Tiap bulan', 'Tidak ingat']) },
      { id: 'rumus', title: 'Risiko tidak mengikuti jumlah pengguna', body:
        p('Besarnya akibat sebuah kebocoran ditentukan oleh data yang ada di dalam, bukan oleh berapa orang yang masuk hari itu. Pencuri tidak peduli bahwa pemilik pelat nomor sudah lama tidak parkir di sana. Nomor teleponnya masih aktif dan namanya masih sama.',
          'Kemungkinan terjadinya malah naik. Celah pada pustaka lama diumumkan ke publik seiring waktu, dan alat pemindai otomatis mencarinya di semua server tanpa memandang ukuran. Aplikasi yang tidak diperbarui mengumpulkan celah yang sudah dikenal. Jadi kamu punya akibat yang tetap besar, peluang yang bertambah, dan perhatian yang berkurang, ketiganya bersamaan.') +
        fig('Mengapa sepi menjadi rawan', 'Tidak ada satu pun kotak yang berisi kejadian luar biasa.',
          row(node('Pengguna pergi', 'Keluhan berhenti'), arr(), node('Perhatian pindah', 'Pembaruan tertunda'), arr(), node('Celah menumpuk', 'Data tetap utuh', true))) +
        p('Hal yang sama berlaku untuk orang dalam. Mantan petugas pasar yang masih punya kata sandi tidak menjadi kurang berbahaya karena parkirannya sepi. Malah lebih sedikit orang yang akan memperhatikan kalau ia masuk pada tengah malam.') },
      { id: 'wajar', title: 'Mengapa hampir semua orang mengalaminya', body:
        p('Menyimpan adalah perilaku bawaan perangkat lunak. Perintah untuk membuat catatan ditulis pada hari pertama. Perintah untuk menghapusnya hampir tidak pernah diminta siapa pun, dan tidak ada pengguna yang mengeluh karena datanya disimpan terlalu lama.',
          'Tombol hapus akun pun sering hanya menyembunyikan. Barisnya ditandai tidak aktif, lalu tinggal di tabel yang sama. Cara ini berguna kalau orang berubah pikiran dalam beberapa hari. Tanpa pembersihan berkala, ia menjadi gudang.') },
      { id: 'lain', title: 'Prinsip yang sama di luar layar', body:
        p('Klinik yang tutup tetap memegang lemari berisi rekam pasien. Penyewa ruko berikutnya tidak boleh menemukannya di gudang belakang. Tukang foto yang pensiun masih menyimpan foto keluarga orang di laci. Dalam setiap contoh, tokonya berhenti, sedangkan tanggung jawab atas titipan orang belum berhenti.',
          'Kata titipan membantu melihat hubungan yang benar. Pelanggan parkir menitipkan nomor telepon supaya bisa dihubungi kalau lampu mobilnya menyala. Setelah ia berhenti berlangganan, alasan titipan itu berakhir. Yang tersisa hanya barang orang lain di rumahmu.') },
      { id: 'praktis', title: 'Memasukkan data ke hitungan', body:
        p('Kamu tidak perlu mengubah risiko menjadi rupiah. Tiga kebiasaan ini sudah banyak menolong.') +
        ul(b('Catat umur data.') + ' Untuk tiap jenis data, tulis sampai kapan ia punya alasan untuk disimpan. Pelat nomor: selama berlangganan ditambah tiga bulan, misalnya.',
          b('Jalankan pembersihan.') + ' Pekerjaan terjadwal yang menghapus data lewat umur lebih andal daripada niat baik.',
          b('Laporkan dua angka bersama.') + ' Setiap kali menyebut pengguna aktif, sebut juga jumlah orang yang datanya masih tersimpan. Selisih keduanya adalah titipan yang belum dikembalikan.') +
        p('Dua angka berdampingan itu mengubah percakapan. “Aktif dua puluh” terdengar remeh. “Aktif dua puluh, menyimpan data tiga ribu orang” terdengar seperti pekerjaan yang belum selesai.') +
        p('Mulailah dari jenis data yang paling mudah ditentukan umurnya. Kode verifikasi yang dikirim lewat SMS tidak punya alasan hidup lebih dari sehari. Setelah satu pembersihan berjalan dan tidak ada yang rusak, jenis berikutnya terasa jauh lebih ringan untuk dibicarakan.') },
      { id: 'batas', title: 'Data yang memang harus tinggal', body:
        p('Ada data yang wajib disimpan walaupun orangnya sudah pergi. Catatan transaksi, pajak, dan rekam medis biasanya punya masa simpan yang diatur. Menghapusnya terlalu cepat menimbulkan masalah lain, jadi tanyakan kepada orang yang paham aturannya sebelum membersihkan.',
          'Untuk data semacam itu, pisahkan. Pindahkan ke penyimpanan yang tidak tersambung ke aplikasi, batasi siapa yang bisa membukanya, dan tulis tanggal akhirnya. Kunci lama boleh disimpan di brankas. Yang berbahaya adalah kunci lama yang masih tergantung di pintu depan.',
          'Data yang benar-benar tidak bisa dikaitkan dengan orang, seperti jumlah kendaraan per jam, juga boleh tinggal. Pastikan saja ia memang tidak bisa dirangkai kembali menjadi seseorang.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w38-16-mitos-servernya-murah',
    title: 'Mitos: “Servernya Murah, Jadi Tidak Masalah”',
    excerpt: 'Tagihan adalah satu-satunya biaya yang datang sendiri, jadi ia dianggap satu-satunya. Lihat biaya lain yang diam dan cara memasukkannya ke pertimbangan.',
    tags: ['Biaya', 'Keamanan'],
    lead: 'Setiap awal bulan ada satu angka kecil di surelmu. Karena kecil, kamu lega. Karena lega, kamu berhenti menghitung. Angka itu sebenarnya hanya menjawab pertanyaan “berapa sewa ruangannya?”',
    sections: [
      { id: 'terasa', title: 'Mengapa argumen ini begitu meyakinkan', body:
        p('Tagihan punya semua ciri bukti yang baik. Ia berupa angka, datang teratur, dan bisa ditunjukkan kepada siapa pun. Ketika seseorang mempertanyakan aplikasi pemesanan kue milik toko langgananmu yang sudah hampir tak dipakai, kamu cukup berkata, “Servernya cuma seharga dua loyang bolu.” Percakapan selesai.',
          'Biaya lainnya tidak punya bukti serapi itu. Tidak ada surel yang berbunyi “bulan ini Anda menghabiskan empat jam karena sertifikat gagal diperbarui”. Yang tidak mengirim surat akhirnya dianggap tidak ada.') +
        p('Ada alasan lain yang jarang diakui. Argumen ini menutup kemungkinan percakapan yang tidak enak. Selama masalahnya hanya uang, dan uangnya sedikit, tidak ada yang perlu membahas siapa yang masih mengurus atau kapan terakhir kali seseorang memeriksa. Angka kecil itu melindungi semua orang dari pertanyaan berikutnya.') },
      { id: 'mahal', title: 'Yang mahal tidak pernah menagih', body:
        range('Biaya setahun dalam satuan hari kerja', 'Angka contoh untuk aplikasi kecil yang didiamkan. Batang panjang berarti sulit ditebak.', 'hari', 12,
          { name: 'Membayar tagihan', from: 0, to: 1, note: 'pasti dan kecil' },
          { name: 'Pembaruan wajib', from: 1, to: 4, note: 'tergantung lama didiamkan' },
          { name: 'Menjawab pelanggan nyasar', from: 1, to: 3 },
          { name: 'Memulihkan setelah dibobol', from: 0, to: 12, note: 'mungkin tidak, mungkin semuanya' }) +
        p('Baris pertama paling mudah diketahui dan paling sedikit pengaruhnya. Baris terakhir paling sulit diketahui dan bisa menelan sisanya. Menilai dari tagihan sama dengan mencari kunci di bawah lampu karena di sana terang.') +
        p('Perhatikan juga lebarnya. Tagihan hampir tidak punya rentang, sehingga terasa bisa dipercaya. Pemulihan setelah dibobol punya rentang selebar halaman, dan pikiran kita cenderung memilih ujung yang menyenangkan. Menggambar keduanya pada skala yang sama membuat ujung satunya ikut terlihat.') },
      { id: 'contoh', title: 'Kejadian di toko kue', body:
        p('Pesanan lewat aplikasi tinggal dua atau tiga sebulan. Pemilik toko sudah tidak membukanya, karena semua pelanggan memesan lewat pesan singkat. Lalu seseorang memesan kue ulang tahun lewat aplikasi, membayar, dan datang pada hari Sabtu untuk mengambilnya. Tidak ada kue.',
          'Servernya bekerja sempurna sepanjang kejadian itu. Halamannya cepat, pembayarannya masuk, notifikasinya terkirim ke HP yang sudah tidak dipakai. Server murah tersebut menerima janji atas nama toko, dan tidak ada orang di belakangnya untuk menepati.') +
        fig('Janji tanpa penjaga', 'Tiga kotak pertama otomatis. Kotak terakhir membutuhkan manusia.',
          row(node('Halaman', 'Menyala'), arr(), node('Pembayaran', 'Diterima'), arr(), node('Notifikasi', 'Terkirim'), arr(), node('Kue', 'Tidak ada', true))) +
        p('Kalau pemilik toko ditanya berapa biaya aplikasinya bulan itu, jawabannya tetap dua loyang bolu. Kue ulang tahun yang tidak jadi, uang yang dikembalikan, dan pelanggan yang tidak kembali tidak pernah masuk ke angka tersebut.') },
      { id: 'ukuran', title: 'Ukuran yang meluluskan semuanya', body:
        p('Uji sebuah ukuran dengan bertanya: adakah aplikasi yang akan dinyatakan tidak layak oleh ukuran ini? Dengan harga server sekarang, hampir setiap aplikasi kecil lolos selamanya. Sebuah saringan yang meloloskan semua hal tidak menyaring apa pun.',
          'Itu tanda bahwa argumennya bekerja sebagai izin untuk tidak berpikir. Kamu bisa mengenalinya dari waktunya. Kalimat “servernya murah” hampir selalu muncul sebagai penutup obrolan, jarang sebagai pembuka hitungan.') +
        vs('Mengganti pertanyaan', 'Pertanyaan tagihan', 'Pertanyaan perawatan',
          ['Berapa sebulan?', 'Berapa hari liburku setahun?'],
          ['Sanggup bayar?', 'Siapa yang memperbarui?'],
          ['Ada yang mengeluh?', 'Janji apa yang masih diterima?'],
          ['Bisa lebih murah?', 'Data siapa yang ikut tinggal?']) },
      { id: 'benar', title: 'Kapan “murah” sudah cukup', body:
        p('Kadang kalimat itu tepat. Halaman statis berisi resep kue nenekmu, tanpa formulir, tanpa basis data, tanpa akun, memang nyaris tidak punya biaya lain. Layanan pengelolanya yang mengurus pembaruan, dan tidak ada data orang yang bisa bocor.',
          'Ciri-cirinya bisa diperiksa:') +
        ul('Tidak menerima masukan apa pun dari pengunjung.',
          'Tidak menyimpan data pribadi, termasuk di cadangan.',
          'Tidak menjanjikan pelayanan yang membutuhkan manusia.',
          'Isinya tetap benar walaupun tidak diperbarui, atau tanggalnya tertulis jelas.') +
        p('Kalau keempatnya terpenuhi, biarkan menyala sepuluh tahun lagi dengan hati tenang. Kalau salah satunya tidak, sewa ruangan hanyalah baris pertama dari daftar yang lebih panjang.') },
      { id: 'ganti', title: 'Jawaban yang lebih lengkap', body:
        quote('“Servernya murah. Merawatnya butuh kira-kira empat hari setahun, dan kita masih menyimpan alamat 900 pelanggan. Dengan harga segitu, masih mau dilanjutkan?”') +
        p('Angkanya tentu perlu kamu isi dengan milikmu sendiri. Yang penting, ketiga jenis biaya muncul dalam satu napas, sehingga orang memilih dengan melihat semuanya. Pemilik toko bisa saja menjawab ya, dan menugaskan seseorang untuk memeriksa pesanan setiap pagi. Jawaban seperti itu sehat, karena kali ini ada orang di belakang halamannya.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w38-17-hitung-biaya-setahun',
    title: 'Hitung Biaya Setahun dalam Satu Halaman',
    excerpt: 'Empat bagian yang perlu diisi: uang, waktu, data, dan utang pembaruan. Ikuti contoh aplikasi pesan lapangan futsal, lengkap dengan cara membagi totalnya.',
    tags: ['Biaya', 'Praktik'],
    lead: 'Sediakan setengah jam, riwayat pembayaran, dan riwayat perubahan kode. Kamu akan pulang dengan satu halaman yang bisa ditunjukkan kepada siapa pun yang ikut memutuskan.',
    sections: [
      { id: 'bagian', title: 'Empat bagian halaman itu', body:
        hub('Biaya merawat selama 12 bulan', 'Dua bagian pertama bisa dijumlahkan. Dua lainnya cukup dituliskan dengan jujur.', 'Satu tahun', 'mundur dari hari ini',
          ['Uang', 'Server, domain, akun, layanan'], ['Waktu', 'Jam memperbarui dan menjawab'], ['Data', 'Milik berapa orang, isinya apa'], ['Utang', 'Pembaruan yang tertunda']) +
        p('Pakai dua belas bulan terakhir, sebab itu sudah terjadi dan bisa dicek. Ramalan untuk tahun depan cenderung terlalu ramah. Contoh yang akan kita isi adalah aplikasi pemesanan lapangan futsal di sebuah kelurahan. Semua angkanya hanya contoh.') },
      { id: 'uang', title: 'Langkah 1: uang', body:
        p('Cari di riwayat pembayaran, jangan mengandalkan ingatan. Yang sering terlewat adalah tagihan tahunan dan layanan yang menempel di akun lain: pengirim SMS, peta, penyimpanan foto, alat pemantau.') +
        table(['Pos', 'Setahun (contoh)'],
          ['Server dan cadangan', 'Rp1.200.000'],
          ['Domain', 'Rp200.000'],
          ['SMS konfirmasi', 'Rp350.000'],
          ['Total uang', 'Rp1.750.000']) },
      { id: 'waktu', title: 'Langkah 2: waktu', body:
        p('Kalau kamu tidak pernah mencatat jam, rekonstruksi dari jejak. Lihat tanggal perubahan kode, surel dukungan, dan percakapan dengan pengelola lapangan. Kelompokkan per hari, lalu perkirakan jamnya. Bulatkan ke atas, karena waktu untuk mengingat kembali cara kerjanya hampir selalu lupa dihitung.') +
        ul('Pembaruan yang diminta toko aplikasi: 14 jam.',
          'Memperbaiki pemesanan ganda di bulan puasa: 6 jam.',
          'Menjawab pesan pengelola dan penyewa: 10 jam.',
          'Total: 30 jam, hampir empat hari kerja.') +
        p('Kamu boleh mengalikannya dengan tarif per jam untuk mendapat rupiah. Kalau ini kerja sukarela, biarkan dalam satuan jam dan tuliskan dari mana jam itu diambil. “Empat hari libur” berbicara lebih jelas daripada angka tarif yang dikarang.') +
        p('Jangan lupa jam milik orang lain. Pengelola lapangan yang harus mencocokkan pesanan aplikasi dengan buku tulisnya juga ikut merawat, walaupun tidak pernah membuka kodenya. Tanyakan langsung kepadanya, dan tulis jamnya di baris terpisah.') },
      { id: 'data', title: 'Langkah 3: data', body:
        p('Bagian ini tidak dijumlahkan. Tulis satu kalimat berisi jumlah orang, jenis datanya, dan berapa yang masih aktif:') +
        quote('“Nama dan nomor telepon 1.150 penyewa, beserta jadwal main. Yang memesan dalam 30 hari terakhir: 25 orang.”') +
        p('Tambahkan di mana salinannya berada. Dalam contoh ini ada tiga: basis data utama, cadangan harian, dan berkas spreadsheet yang pernah diekspor untuk pengelola. Tempat ketiga biasanya baru teringat ketika kamu menuliskannya.') +
        p('Kalau jumlah orangnya sulit dihitung karena ada akun ganda, perkiraan sudah cukup. Tulis “sekitar seribu”. Tujuan bagian ini adalah memperlihatkan besarnya titipan, dan ketelitian sampai satuan tidak mengubah keputusan apa pun.') },
      { id: 'utang', title: 'Langkah 4: utang', body:
        p('Daftar pembaruan yang sudah kamu ketahui tetapi belum dikerjakan. Sistem operasi server yang dukungannya hampir habis. Versi bahasa pemrograman yang tertinggal. Pustaka pembayaran yang mengirim surel peringatan sejak lama. Beri perkiraan kasar untuk masing-masing.',
          'Utang ini akan jatuh tempo pada tahun berikutnya kalau aplikasinya dilanjutkan. Karena itu tulis terpisah dari biaya tahun lalu, sebagai uang muka yang harus disiapkan. Untuk lapangan futsal: sekitar 20 jam.') },
      { id: 'bagi', title: 'Langkah 5: bagi dengan pengguna aktif', body:
        fig('Dari total ke per orang', 'Pakai pengguna aktif, setelah akun uji dikeluarkan.',
          row(pair(node('Uang', 'Rp1.750.000'), node('Rp70.000', 'per orang per tahun', true)), pair(node('Waktu', '30 jam'), node('1,2 jam', 'per orang per tahun', true))),
          row(node('Dibagi 25 pengguna aktif', 'angka contoh'))) +
        p('Baca hasilnya sebagai pertanyaan. Apakah wajar mengeluarkan Rp70.000 dan lebih dari satu jam per orang supaya mereka bisa memesan lapangan? Mungkin iya, kalau alternatifnya datang ke kelurahan pagi-pagi. Mungkin tidak, kalau pengelola juga menerima pesanan lewat telepon.',
          'Angka per orang mudah disalahgunakan. Aplikasi untuk lima petugas ambulans akan terlihat mahal sekali, dan tetap layak dibayar. Pembagian ini menerangi biayanya, sedangkan nilainya harus kamu tanyakan kepada pemakainya.') +
        p('Karena itu tulis satu kalimat pendamping tentang nilainya, sekalipun masih dugaan. Misalnya: “Tanpa aplikasi, penyewa harus datang ke kelurahan pada jam kerja.” Dengan begitu pembaca melihat ongkos dan guna dalam satu pandangan.') },
      { id: 'cek', title: 'Sebelum dibagikan', body:
        checks('Halamanmu siap kalau',
          'Setiap angka uang punya bukti pembayaran.',
          'Jam kerja mencakup menjawab orang, tidak hanya mengubah kode.',
          'Jumlah orang yang datanya tersimpan tertulis, begitu pula letak salinannya.',
          'Utang pembaruan ditulis terpisah dari biaya tahun lalu.',
          'Ada tanggal pembuatan, supaya tahun depan bisa dibandingkan.') +
        p('Kirim halamannya tanpa kesimpulan. Biarkan orang membacanya dulu, lalu tanyakan bagian mana yang mengejutkan mereka. Sering kali jawabannya ada pada baris yang belum pernah ditulis siapa pun sebelumnya.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w38-18-data-siapa-yang-masih-kamu-simpan',
    title: 'Data Siapa yang Masih Ada di Laci Digitalmu?',
    excerpt: 'Lima pertanyaan untuk menemukan data orang lain di folder unduhan, server uji, dan aplikasi lama, lalu memutuskan mana yang dikembalikan atau dihapus.',
    tags: ['Privasi', 'Refleksi diri'],
    lead: 'Cari berkas berakhiran .csv atau .xlsx di laptopmu, lalu urutkan dari yang tertua. Jangan dibuka dulu. Baca saja namanya: peserta_final_2, export-user, data_ortu_revisi.',
    sections: [
      { id: 'mana', title: 'Pertanyaan 1: Di mana saja data orang bisa bersembunyi?', body:
        stack('Dari yang paling diingat sampai yang terlupakan', 'Semakin ke bawah, semakin jarang ditengok dan biasanya semakin longgar penjagaannya.',
          { name: 'Basis data utama', does: 'Dipakai aplikasi setiap hari.', without: 'kamu langsung sadar' },
          { name: 'Cadangan', does: 'Salinan penuh, dibuat otomatis.', without: 'baru terasa saat musibah' },
          { name: 'Server uji', does: 'Sering diisi salinan data asli.', without: 'tidak ada yang sadar' },
          { name: 'Laptop, surel, obrolan', does: 'Ekspor untuk satu keperluan sekali pakai.', without: 'tidak ada yang ingat pernah ada' }) +
        p('Tulis satu contoh nyata milikmu untuk setiap lapisan. Kalau sebuah lapisan kosong, tanyakan apakah memang tidak ada, atau kamu belum pernah mencarinya.') +
        p('Server uji pantas mendapat perhatian lebih. Isinya sering disalin dari data asli supaya percobaannya realistis, lalu kata sandinya dibuat mudah karena “cuma uji”. Hasilnya, data yang sama tersimpan di dua tempat, dan salah satunya nyaris tidak dijaga.') },
      { id: 'alasan', title: 'Pertanyaan 2: Untuk apa dulu data itu diberikan?', body:
        p('Pilih satu berkas dan bayangkan orang yang namanya ada di baris pertama. Untuk apa ia memberikan nomornya? Mungkin supaya mendapat kabar tentang lomba tujuh belasan. Lombanya sudah lewat tiga tahun.',
          'Kalau kamu bisa menyebut alasan yang masih berlaku, data itu punya tempat. Kalau alasannya sudah selesai, simpananmu berubah menjadi kebiasaan. Kalau kamu tidak tahu dari mana datanya berasal, perlakukan dengan hati-hati paling tinggi, sebab kamu juga tidak tahu janji apa yang pernah diucapkan kepada pemiliknya.') +
        p('Coba lakukan untuk tiga berkas berbeda. Biasanya polanya segera terlihat: hampir semuanya dibuat untuk satu acara, satu laporan, atau satu permintaan mendadak. Keperluannya selesai pada sore yang sama, dan berkasnya tinggal bertahun-tahun.') },
      { id: 'telepon', title: 'Pertanyaan 3: Beranikah kamu memberi tahu mereka?', body:
        p('Bayangkan mengirim pesan ini kepada orang di baris pertama tadi: “Halo, saya masih menyimpan nomor telepon dan alamat Anda dari acara tiga tahun lalu, di laptop pribadi saya.” Bagaimana rasanya?') +
        table(['Reaksimu', 'Yang ditunjukkannya'],
          ['Biasa saja', 'Alasannya jelas dan orangnya mungkin sudah tahu'],
          ['Agak canggung', 'Datanya sudah lewat umur, waktunya dibereskan'],
          ['Jangan sampai mereka tahu', 'Kamu sudah punya jawaban, tinggal bertindak'],
          ['Tidak tahu cara menghubungi', 'Kalau bocor pun kamu tidak bisa memberi kabar']) +
        p('Kamu tidak perlu benar-benar mengirimnya. Ujian ini bekerja karena menaruh pemilik data kembali di dalam ruangan.') },
      { id: 'cerita', title: 'Pertanyaan 4: Apa yang terjadi waktu kamu menemukannya?', body:
        p('Barangkali kamu pernah menemukan data orang di tempat yang tidak semestinya. Folder bersama, laptop warisan rekan kerja, atau flashdisk di laci kantor. Ingat apa yang kamu lakukan sesudahnya.') +
        ul(b('Kamu menutupnya lagi dan lupa.') + ' Sangat umum. Biasanya karena tidak jelas itu tugas siapa. Kali ini, putuskan bahwa tugasnya milikmu sampai kamu berhasil menyerahkannya.',
          b('Kamu langsung menghapusnya.') + ' Niatnya baik. Periksa juga apakah ada salinan lain, dan apakah orang yang bertanggung jawab perlu tahu.',
          b('Kamu memberi tahu seseorang.') + ' Bagus. Ingat bagaimana reaksinya. Tempat yang memarahi pelapor akan menerima lebih sedikit laporan di kemudian hari.') +
        p('Kalau suatu hari kamu menceritakan pengalaman ini kepada orang lain, ceritakan prosesnya saja. Isi datanya tetap milik mereka.') +
        p('Kalau kamu belum pernah mengalaminya, tanyakan kepada diri sendiri siapa yang akan kamu hubungi seandainya terjadi besok. Punya satu nama di kepala membuatmu jauh lebih mungkin bertindak daripada menutup foldernya lagi.') },
      { id: 'pilih', title: 'Pertanyaan 5: Apa nasib yang pantas untuk tiap berkas?', body:
        fig('Tiga nasib untuk satu berkas', 'Mulai dari alasan. Ukuran berkas dan rasa sayang tidak ikut menentukan.',
          row(ask('Masih ada alasan menyimpan?'), arr('ya'), node('Pindahkan', 'Satu tempat terjaga, ada tanggal akhir')),
          row(ask('Tidak ada?'), arr('maka'), node('Hapus', 'Termasuk salinan dan tempat sampah', true)),
          row(ask('Tidak yakin?'), arr('maka'), node('Tanya pemilik urusan', 'Beri batas waktu untuk jawabannya'))) +
        p('Untuk data uji, ada pilihan keempat yang sering terlupakan: ganti dengan data buatan. Nama acak dan nomor palsu cukup untuk mencoba hampir semua fitur.') },
      { id: 'langkah', title: 'Mulai dari satu folder', body:
        p('Jangan mengaudit seluruh hidup digitalmu malam ini. Pilih folder unduhan, karena di sanalah ekspor sekali pakai biasa mendarat. Pasang pewaktu dua puluh menit. Hapus yang alasannya sudah habis, kosongkan tempat sampahnya, dan pindahkan sisanya ke satu tempat yang terjaga.',
          'Kalau ada berkas milik kantor atau organisasi, jangan memutuskan sendirian. Ada catatan yang wajib disimpan untuk masa tertentu, dan ada orang yang memang bertugas menentukannya.',
          'Setelah selesai, tulis satu aturan kecil untuk dirimu sendiri. Contohnya: setiap ekspor diberi tanggal hapus pada nama berkasnya. Aturan itu akan bekerja jauh lebih lama daripada bersih-bersih malam ini.') },
    ],
  },
];
