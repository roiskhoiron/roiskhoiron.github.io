import { p, ul, ol, b, quote, table, vs, checks, story, chat, receipt, dots, cycle, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w08-25-datang-membawa-pilihan',
    title: 'Datang dengan Pilihan Saat Tanggalnya Sudah Lepas',
    excerpt: 'Kabar terlambat menjadi percakapan yang berguna ketika kamu menaruh dua atau tiga jalan di meja, lengkap dengan harga dan siapa yang membayarnya.',
    tags: ['Pengambilan keputusan', 'Komunikasi'],
    lead: 'Setelah kalimat “tidak akan selesai besok” keluar, ada jeda beberapa detik. Apa yang kamu letakkan di meja pada jeda itu menentukan sisa percakapannya.',
    sections: [
      { id: 'jeda', title: 'Apa yang dicari pendengarmu di jeda itu', body:
        p('Bayangkan sebuah toko bunga yang akan membuka pemesanan untuk Hari Ibu. Pelanggan seharusnya bisa memilih tanggal dan jam antar lewat aplikasi mulai Senin. Sekarang Kamis, dan kamu tahu bagian pemilihan jam belum bisa dipakai.',
          'Begitu mendengar kabar itu, pemilik toko tidak sedang memikirkan kodemu. Di kepalanya ada karangan bunga yang harus dipesan ke kebun, kurir musiman, dan iklan yang tayang akhir pekan. Ia mencari satu hal: ' + b('sekarang aku masih bisa apa?') + ' Kalau kamu datang hanya dengan sebab, ia harus menyusun jawabannya sendiri dari nol, dalam keadaan kaget, tanpa tahu apa yang mungkin secara teknis.',
          'Kamu satu-satunya orang yang tahu apa yang sudah jadi. Itu sebabnya daftar pilihan pertama sebaiknya datang darimu.') },
      { id: 'tiga-jalan', title: 'Tiga jenis jalan', body:
        p('Hampir semua pilihan saat terlambat adalah turunan dari tiga gerakan: menggeser waktunya, mengecilkan isinya, atau mengganti sebagian mesin dengan tenaga manusia untuk sementara.') +
        table(['Jalan', 'Untuk toko bunga', 'Harganya'],
          ['Mundur', 'Pemesanan dibuka Kamis depan, lengkap dengan jam antar', 'Kehilangan tiga hari pesanan awal'],
          ['Kecilkan', 'Senin buka dengan pilihan tanggal saja, tanpa jam', 'Pelanggan mungkin bertanya lewat telepon'],
          ['Akali', 'Senin buka, jam antar diisi di kolom catatan lalu disusun tangan', 'Satu pegawai menyalin catatan setiap sore']) +
        p('Lihat kolom ketiga. Pilihan tanpa harga terdengar seperti bujukan. Pilihan dengan harga memberi orang bahan untuk memutuskan, dan menunjukkan bahwa kamu sudah memikirkan akibatnya bagi mereka.') },
      { id: 'pembayar', title: 'Yang menanggung ikut memilih', body:
        p('Jalan ketiga tampak paling ringan dari mejamu, karena yang menyalin catatan adalah orang lain. Di sinilah kabar terlambat sering berubah menjadi pemindahan beban diam-diam.',
          'Aturannya sederhana: siapa pun yang akan menanggung repot harus hadir ketika pilihannya diambil. Panggil pegawai yang akan menyalin itu. Mungkin ia bilang sanggup untuk tiga puluh pesanan sehari, tidak lebih. Angka itu mengubah pilihan: jumlah pesanan harian perlu dibatasi. Tanpa kehadirannya, kamu baru mengetahui batas itu ketika catatan sudah menumpuk.') +
        fig('Urutan percakapannya', 'Sebabnya ada di ujung, dibuka hanya jika ditanya.',
          row(node('Kabar', 'tanggal lama lepas'), arr(), node('Pilihan', 'dua atau tiga, dengan harga', true), arr(), node('Yang menanggung', 'dipanggil ke meja'), arr(), node('Keputusan', 'satu jalan, satu nama'))) },
      { id: 'jujur', title: 'Jangan menyelundupkan favoritmu', body:
        p('Kamu boleh punya pendapat, dan sebaiknya mengatakannya. “Aku condong ke yang kedua karena pesanan sudah bisa masuk” adalah masukan yang terang. Yang merusak adalah menyusun dua pilihan mustahil di kiri kanan supaya pilihan favoritmu tampak wajar. Orang akan menyadarinya, mungkin tidak hari itu, dan pilihanmu berikutnya akan dicurigai.',
          'Jujur juga berlaku untuk masa lalu. Kalau kamu sudah tahu sejak dua hari lalu, sebutkan dalam satu kalimat. Pemilik toko akan menghitungnya sendiri begitu melihat besarnya sisa pekerjaan.') },
      { id: 'harga-tetap', title: 'Pilihan yang baik tetap meninggalkan harga', body:
        p('Jalan tengah yang dipilih bersama tidak menghapus kekesalan. Pegawai tetap harus menyalin catatan. Bagian pemasaran tetap harus mengganti kalimat iklan. Seseorang mungkin berkata, “Kalau kamu bilang hari Selasa, aku tidak perlu melakukan ini.” Kalimat itu tidak enak didengar dan bisa jadi benar. Terima tanpa membantah.',
          'Beberapa minggu sesudahnya, kamu mungkin ditanyai lebih rinci daripada biasanya. Jangan membacanya sebagai hukuman. Kepercayaan sedang dikerjakan ulang, dan caranya lewat kabar kecil yang ditepati satu demi satu.') },
      { id: 'kapan', title: 'Saat pilihan tidak tersedia', body:
        p('Ada keadaan yang memang hanya punya satu jalan. Bila data pelanggan berisiko bocor, sistem harus berhenti dulu, dan menawarkan tiga pilihan hanya membuang waktu. Bila tanggalnya ditentukan aturan hukum, pilihan “mundur” mungkin tidak ada sama sekali.',
          'Dalam keadaan begitu, katakan terus terang: “Hanya ada satu jalan yang aman, dan ini akibatnya untuk kita.” Pendengarmu tetap mendapat hal yang ia butuhkan, yaitu gambaran tentang apa yang terjadi berikutnya.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w08-26-selembar-kertas-sebelum-bicara',
    title: 'Selembar Kertas Sebelum Mengetuk Pintu Manajer',
    excerpt: 'Kamu sudah memutuskan untuk bicara, dan kakimu ingin segera berjalan. Tahan sepuluh menit untuk menulis tiga hal yang akan mengubah percakapannya.',
    tags: ['Komunikasi', 'Persiapan'],
    lead: 'Keputusan untuk jujur sudah diambil. Sekarang kamu berdiri di antara dua godaan: langsung menyerbu agar cepat lega, atau menyiapkan penjelasan sampai sore habis.',
    sections: [
      { id: 'momen', title: 'Momen setelah memutuskan jujur', body:
        p('Katakanlah kamu mengerjakan laporan harian untuk kantor cabang sebuah bank. Besok laporan itu dijanjikan aktif di dua belas cabang. Kamu tahu tidak akan sempat, dan pukul empat sore kamu akhirnya siap mengatakannya.',
          'Di titik ini ada dorongan kuat untuk segera melepas beban. Kamu ingin masuk, mengaku, dan keluar dengan dada ringan. Masalahnya, beban itu tidak hilang. Ia pindah ke orang yang mendengar, dan kalau kamu datang dengan tangan kosong, ia menerima bebannya dalam bentuk paling mentah.') },
      { id: 'dua-versi', title: 'Dua percakapan, orang yang sama', body:
        chat('Datang untuk melepas beban', 'Lima menit berikutnya habis untuk menggali informasi yang sebenarnya sudah kamu punya.',
          { who: 'Kamu', text: 'Maaf banget, laporan cabang kayaknya nggak kekejar besok.', me: true },
          { who: 'Manajer', text: 'Semuanya? Sampai kapan?' },
          { who: 'Kamu', text: 'Belum tahu persis. Datanya ternyata berantakan.', me: true },
          { who: 'Manajer', text: 'Terus cabang harus kukabari apa?' }) +
        p('Pertanyaan terakhir itu adalah inti seluruh percakapan, dan ia menggantung. Bandingkan kalau kamu meletakkan selembar kertas berisi tiga baris. Manajermu membaca, melingkari satu baris, lalu mengangkat telepon. Informasinya sama, tetapi urutannya sudah siap dipakai.') },
      { id: 'tulis', title: 'Yang ditulis dalam sepuluh menit', body:
        p('Kertas, bukan dokumen. Kalau kamu membuka aplikasi presentasi, sepuluh menit akan menjadi satu jam dan kabarnya kembali tertunda.') +
        story('Sepuluh menit sebelum mengetuk', 'Pembagian contoh. Setel alarm supaya persiapan tidak berubah menjadi penundaan baru.',
          { at: 'Menit 0–3', title: 'Yang sudah jadi', text: 'Laporan untuk empat cabang sudah benar dan sudah dicocokkan.', mood: 'up' },
          { at: 'Menit 3–5', title: 'Yang belum', text: 'Delapan cabang memakai kode transaksi lama. Belum ada pemetaannya.', mood: 'down' },
          { at: 'Menit 5–9', title: 'Yang masih mungkin besok', text: 'Empat cabang jalan dulu, atau semua mundur ke Rabu.', tag: 'bagian terpenting' },
          { at: 'Menit 10', title: 'Berdiri', text: 'Tulisan jelek tidak apa-apa. Yang dibaca isinya.' }) +
        p('Mulai dari yang sudah jadi. Selain menenangkanmu, bagian itu bahan baku pilihannya. Orang yang panik cenderung melihat pekerjaannya sebagai gagal seluruhnya, padahal sering ada potongan yang sudah bisa dipakai besok pagi.') },
      { id: 'tanda', title: 'Tanda persiapanmu mulai berlebihan', body:
        ul('Kamu sedang menyusun kronologi lengkap sejak hari pertama. Itu pembelaan, simpan untuk nanti.',
          'Kamu mencari siapa yang mengubah kode transaksi. Mungkin berguna minggu berikutnya, tidak sore ini.',
          'Kamu menunggu satu percobaan lagi agar pilihannya lebih cantik. Tanyakan apakah hasilnya akan mengubah keputusan orang.',
          'Kamu menulis kalimat permintaan maaf untuk ketiga kalinya.') +
        p('Kalau dua dari tanda itu muncul, letakkan pena dan berangkat. Kertasmu sudah cukup.') },
      { id: 'di-depan', title: 'Setelah kamu duduk', body:
        p('Sebut kabarnya dulu, lalu berhenti bicara. Diam beberapa detik terasa menyiksa, dan kamu akan tergoda mengisinya dengan penjelasan. Biarkan. Orang di depanmu sedang menyusun ulang gambar di kepalanya.') +
        quote('“Laporan untuk dua belas cabang tidak akan selesai besok. Empat cabang siap, sisanya perkiraanku Rabu. Aku sudah tahu sejak Selasa dan seharusnya bilang saat itu.”', 'Lalu letakkan kertasnya.') +
        p('Kalau ia ingin mengajak orang lain, misalnya penghubung cabang, sambut baik. Percakapan yang melebar pada tahap ini tanda bahwa kabarmu sedang dipakai. Tugasmu berubah dari pembawa berita menjadi narasumber: jawab apa yang mungkin, apa yang tidak, dan berapa lama.') },
      { id: 'kecuali', title: 'Kalau sepuluh menit pun tidak ada', body:
        p('Manajermu sedang memakai jaket dan berjalan ke pintu. Atau ia akan masuk rapat dengan kepala cabang lima menit lagi. Jangan menulis apa pun. Kejar, dan katakan satu kalimat: “Laporan cabang tidak akan siap besok, pilihannya kukirim setengah jam lagi.”',
          'Kabar tanpa pilihan yang datang sebelum rapat jauh lebih berharga daripada pilihan rapi yang datang setelah janji baru telanjur diucapkan di dalam rapat itu.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w08-27-alasan-untuk-kemarin',
    title: 'Alasan Melihat ke Kemarin, Pilihan Melihat ke Besok',
    excerpt: 'Saat terlambat, kita ingin dimengerti, sedangkan orang yang menunggu ingin bisa bergerak. Pahami dua kebutuhan itu supaya urutannya tidak tertukar.',
    tags: ['Komunikasi', 'Empati'],
    lead: 'Penjelasanmu bisa akurat, lengkap, dan sama sekali tidak menolong. Pendengarnya sedang berdiri di waktu yang berbeda.',
    sections: [
      { id: 'dua-waktu', title: 'Dua orang di dua waktu', body:
        p('Saat mengabarkan keterlambatan, pikiranmu ada di belakang. Kamu mengulang urutan kejadian: kapan masalahnya muncul, kenapa tidak terlihat, betapa sulitnya. Semua itu nyata dan melelahkan, jadi wajar kalau ingin diceritakan.',
          'Orang yang menunggu berdiri di depan. Ia sedang melihat hari Senin, pelanggan yang akan datang, dan kursi kosong yang tadinya akan terisi. Alasan menjawab ' + b('mengapa ini terjadi') + '. Pilihan menjawab ' + b('apa yang bisa kulakukan sekarang') + '. Keduanya sah, tetapi pertanyaan kedua lebih mendesak karena punya batas waktu.') },
      { id: 'dapur', title: 'Tukang yang merenovasi dapur', body:
        p('Pindah ke rumahmu sendiri. Dapur seharusnya selesai Sabtu, dan Minggu ada arisan. Jumat sore tukangnya datang.') +
        vs('Kabar yang sama, dua isi', 'Tukang yang menjelaskan', 'Tukang yang menawarkan',
          ['Pemasok keramik salah kirim ukuran.', 'Lantai baru selesai Selasa.'],
          ['Sudah ditelepon sejak Rabu, tidak diangkat.', 'Kompor dan keran bisa kupasang besok, lantainya dilapisi papan.'],
          ['Biasanya toko itu bagus, ini juga kaget.', 'Atau arisannya pakai teras, kubersihkan sore ini.'],
          ['Kamu mengerti, dan tetap bingung.', 'Kamu bisa langsung memilih.']) +
        p('Tukang pertama mungkin lebih banyak berusaha. Ia bahkan mungkin tidak bersalah. Tetapi setelah ia selesai bicara, kamu masih harus memecahkan urusan hari Minggu sendirian.') },
      { id: 'kenapa', title: 'Kenapa alasan terasa begitu perlu', body:
        p('Alasan melindungi kita. Dengan menyebut sebab, kita berharap pendengar menyimpulkan bahwa ini nasib buruk, dan kemampuan kita baik-baik saja. Semakin takut dinilai, semakin panjang penjelasannya.',
          'Ada efek samping yang jarang disadari. Penjelasan panjang di awal terdengar seperti pembelaan, bahkan ketika isinya jujur. Pendengar mulai mencari celah: kenapa tidak dicek dulu, kenapa hanya satu pemasok. Percakapan bergeser menjadi sidang, dan waktu yang seharusnya dipakai untuk menyelamatkan hari Senin habis untuk membahas hari Rabu.',
          'Pilihan menggeser posisi dudukmu. Kalian berdua sekarang melihat ke arah yang sama, ke lembar yang sama, dan memikirkan hal yang sama.') },
      { id: 'porsi', title: 'Seberapa banyak alasan yang pas', body:
        p('Membuangnya sama sekali juga keliru. Satu kalimat sebab dibutuhkan agar orang bisa menilai apakah perkiraan barumu masuk akal.') +
        dots('Kegunaan isi kabar pada jam pertama', 'Perbandingan dalam titik sebagai gambaran, tanpa pengukuran.',
          ['Tanggal baru', 5, 'Dipakai langsung untuk mengatur ulang.'],
          ['Pilihan dan harganya', 5, 'Bahan keputusan.'],
          ['Sebab dalam satu kalimat', 3, 'Membuat perkiraannya bisa dipercaya.'],
          ['Kronologi lengkap', 1, 'Berguna nanti, saat mencari perbaikan.']) +
        p('Patokan yang mudah: sebab boleh ditulis sepanjang sebuah judul berita. “Kode transaksi delapan cabang ternyata masih format lama.” Kalau orang ingin rinciannya, mereka akan bertanya, dan pertanyaan itu menandakan mereka sudah siap mendengar.') },
      { id: 'tempat', title: 'Tempat yang tepat untuk alasan', body:
        p('Alasan tidak dibuang, hanya dijadwalkan. Setelah keadaannya tenang, duduklah lagi dan bahas sebabnya dengan lengkap. Di pertemuan itu, kronologi yang tadi terasa seperti pembelaan berubah menjadi bahan belajar: tanda apa yang terlewat, pemeriksaan apa yang perlu ditambah, siapa yang seharusnya diberi tahu lebih awal.',
          'Karena itu, simpan catatannya. Tulis urutan kejadian selagi segar, taruh di tempat terpisah, dan sebutkan bahwa kamu punya: “Sebab lengkapnya sudah kucatat, kita bahas setelah Senin beres.” Kalimat itu memenuhi kebutuhanmu untuk didengar tanpa mengambil waktu mereka hari ini.') },
      { id: 'retak', title: 'Ketika sebabnya harus maju ke depan', body:
        ul(b('Sebabnya masih berlangsung.') + ' Kalau server pemasok sedang mati dan bagian lain memakai server yang sama, sebab itu sendiri adalah peringatan.',
          b('Sebabnya menentukan pilihan.') + ' Bila yang salah adalah aturan harga yang diberikan pendengar, ia perlu tahu agar bisa membetulkannya.',
          b('Pendengarnya memang bertugas mencari sebab.') + ' Auditor atau tim keamanan membutuhkan urutan kejadian lebih dulu.') +
        p('Ketiganya punya ciri yang sama: sebab itu mengubah apa yang akan dilakukan seseorang berikutnya. Pakai ciri itu sebagai penyaring. Kalau sebuah kalimat tentang kemarin tidak mengubah tindakan besok, pindahkan ke pertemuan nanti.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w08-28-jangan-datang-tanpa-solusi',
    title: '“Jangan Datang Tanpa Solusi” dan Kabar yang Tertahan',
    excerpt: 'Nasihat ini dimaksudkan agar orang berpikir sebelum mengeluh. Dalam urusan tenggat, ia sering membuat kabar penting tertahan sampai terlambat.',
    tags: ['Budaya tim', 'Komunikasi'],
    lead: 'Kalimat ini sering terpampang di dinding kantor dan diucapkan dengan niat baik. Coba hitung berapa kabar buruk yang pernah kamu simpan karena belum punya jawabannya.',
    sections: [
      { id: 'asal', title: 'Niat baik di baliknya', body:
        p('Nasihat itu lahir dari kejengkelan yang nyata. Ada orang yang datang ke meja atasannya, menumpahkan masalah, lalu pergi seolah tugasnya selesai. Meminta orang berpikir dulu sebelum datang memang sehat, dan banyak masalah kecil selesai sendiri dalam proses itu.',
          'Ia juga terdengar dewasa. Orang yang membawa solusi tampak mandiri dan bisa diandalkan, sedangkan yang membawa masalah tampak merepotkan. Tidak heran kalau banyak yang memegangnya sebagai aturan mutlak.') },
      { id: 'macet', title: 'Bagaimana kabar menjadi macet', body:
        p('Bayangkan pabrik roti yang sedang mengganti pencatatan stok tepungnya. Pemindai kode batang gagal membaca karung dari satu pemasok. Petugas gudang yang memegang proyek ini tahu tanggal mulai akan meleset, tetapi ia belum tahu cara membetulkannya. Maka ia menahan diri.') +
        cycle('Lingkaran yang membuat kabar tertahan', 'Lingkaran ini berhenti hanya kalau seseorang bicara sebelum solusinya ada.', 'Diam',
          ['Masalah muncul', 'dan belum ada jalan keluarnya.'],
          ['Aturan teringat', '“jangan datang tanpa solusi”.'],
          ['Mencari sendiri', 'dengan pengetahuan yang terbatas.'],
          ['Waktu berkurang', 'dan pilihannya ikut berkurang.']) +
        p('Yang ironis, semakin sulit masalahnya, semakin lama ia tertahan. Masalah mudah segera punya solusi sehingga cepat dilaporkan. Masalah berat, yang paling membutuhkan kepala lain, justru paling lambat keluar.') },
      { id: 'meja-lain', title: 'Jalan yang tidak terlihat dari mejamu', body:
        p('Petugas gudang melihat masalah pemindai. Bagian pembelian mungkin tahu bahwa pemasok itu akan diganti bulan depan, sehingga masalahnya hanya berumur tiga minggu. Kepala produksi mungkin tahu bahwa karung dari pemasok itu hanya dipakai untuk satu jenis roti, jadi cukup dihitung tangan.',
          'Tidak satu pun dari pengetahuan itu bisa ditemukan dengan memandangi pemindai lebih lama. Solusinya tersebar di kepala beberapa orang, dan syarat untuk mengumpulkannya adalah kabar yang keluar.') +
        receipt('Biaya menunggu solusi sempurna', 'Semua barisnya contoh. Yang dibeli hanyalah perasaan pantas untuk bicara.', 'satu minggu, untuk jawaban satu menit',
          ['Tiga hari mencoba setelan pemindai', 'tenaga sendiri'],
          ['Jadwal pelatihan petugas', 'telanjur berjalan'],
          ['Karung baru datang', 'dicatat dua kali'],
          ['Jawaban dari bagian pembelian', 'gratis, sejak awal']) },
      { id: 'ganti', title: 'Aturan yang lebih tepat', body:
        p('Ganti nasihatnya menjadi: ' + b('datanglah dengan apa yang kamu tahu, sebelum pilihan orang lain habis.') + ' Bentuk bahannya boleh bertingkat, tergantung apa yang tersedia.') +
        table(['Yang kamu punya', 'Yang kamu katakan'],
          ['Pilihan matang', '“Ada dua jalan, aku condong ke yang pertama.”'],
          ['Pilihan kasar', '“Mundur tiga hari, atau kita mulai tanpa pemasok itu.”'],
          ['Hanya masalahnya', '“Aku belum punya jalan. Ini yang sudah kucoba, siapa yang mungkin tahu?”']) +
        p('Baris ketiga tetap menunjukkan bahwa kamu sudah berpikir. Menyebut apa yang sudah dicoba dan bantuan macam apa yang dicari adalah kerja yang nyata. Itulah yang sebenarnya diinginkan orang yang menciptakan nasihat tadi: tanda bahwa masalahnya tidak sekadar dilempar.',
          'Pilihan kasar pun lebih berguna daripada kelihatannya. “Mundur tiga hari” dan “kurangi satu bagian” sudah cukup untuk memancing orang berkata, “Sebentar, kenapa tidak begini saja?”') },
      { id: 'pemimpin', title: 'Kalau kamu yang sering mengucapkannya', body:
        p('Coba dengarkan kalimat itu dari sisi orang yang sedang panik. Yang ia tangkap adalah: jangan ganggu aku sampai beres. Kalau kamu ingin orang tetap berpikir tanpa menahan kabar, ubah kalimatnya menjadi “kabari segera, lalu ceritakan apa yang sudah kamu coba”.',
          'Perhatikan juga reaksimu terhadap kabar yang datang tanpa jawaban. Satu tarikan napas kesal bisa menghapus sepuluh kali ucapan “pintuku selalu terbuka”.') },
      { id: 'benar', title: 'Saat nasihat aslinya masih berlaku', body:
        p('Untuk hal yang tidak ditunggu siapa pun, silakan matangkan dulu. Usul perubahan alur kerja, keluhan tentang alat yang lambat, atau ide fitur baru akan diterima lebih baik kalau datang bersama contoh dan usulan.',
          'Penentunya adalah waktu. Kalau penundaanmu mengurangi pilihan orang lain, bicaralah sekarang dengan bahan seadanya. Kalau tidak ada yang berkurang selain rasa penasaranmu, ambil waktu dan bawa yang terbaik.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w08-29-mundur-kecilkan-akali',
    title: 'Mundur, Kecilkan, Akali: Tiga Pilihan, Sepuluh Menit',
    excerpt: 'Metode mengisi tiga baris sebelum mengabarkan keterlambatan, dengan contoh lengkap dari pekerjaan sertifikat kursus daring yang tidak akan siap.',
    tags: ['Pengambilan keputusan', 'Templat'],
    lead: 'Pilihan terasa sulit dibuat ketika kamu panik, karena kamu mencari satu jawaban hebat. Tiga kata kerja ini memaksa kepalamu melihat ke tiga arah berbeda.',
    sections: [
      { id: 'siapkan', title: 'Kasusnya: sertifikat kursus', body:
        p('Kamu mengerjakan pembuatan sertifikat otomatis untuk tempat kursus daring. Angkatan pertama lulus hari Sabtu, dan peserta dijanjikan bisa mengunduh sertifikat malam itu juga. Hari ini Rabu. Kamu baru tahu bahwa nama peserta di pendaftaran banyak yang disingkat, sementara sertifikat harus memuat nama lengkap sesuai kartu identitas.',
          'Siapkan kertas, buat tiga baris dan tiga kolom. Kolomnya: apa yang terjadi, tanggal, dan siapa yang repot. Setel waktu sepuluh menit.') },
      { id: 'mundur', title: 'Baris pertama: mundur', body:
        p('Tanyakan: kalau semuanya dikerjakan lengkap, kapan selesainya? Jangan menyebut tanggal yang ingin didengar orang. Hitung sisa pekerjaan, lalu tambah ruang untuk bagian yang belum pernah kamu coba.',
          'Untuk kasus ini, peserta perlu mengisi nama lengkap, datanya perlu diperiksa, lalu sertifikat dibuat. Perkiraannya hari Rabu berikutnya. Yang repot adalah layanan peserta, karena mereka harus menjelaskan kepada orang yang sudah menunggu sertifikatnya untuk melamar kerja.') },
      { id: 'kecilkan', title: 'Baris kedua: kecilkan', body:
        p('Tanyakan: kalau tanggalnya tidak boleh bergerak, bagian mana yang tetap bisa siap? Ada tiga pisau yang biasanya membantu:') +
        ul(b('Kurangi orangnya.') + ' Hanya peserta yang namanya sudah lengkap mendapat sertifikat hari Sabtu.',
          b('Kurangi keadaannya.') + ' Hanya kursus yang nilainya sudah final.',
          b('Kurangi hiasannya.') + ' Sertifikat tanpa kode pemeriksaan keaslian, menyusul kemudian.') +
        p('Pilih satu pisau yang memotong paling dekat dengan masalahnya. Di sini masalahnya nama, jadi pisau pertama paling cocok. Pisau ketiga terlihat menggoda, tetapi tidak menghemat apa pun yang sedang macet.') },
      { id: 'akali', title: 'Baris ketiga: akali', body:
        p('Tanyakan: kalau tidak ada fitur sama sekali, bagaimana manusia bisa menghasilkan hal yang sama untuk sementara? Petugas bisa mengirim formulir nama lewat pesan, lalu membuat sertifikat dari templat dokumen satu per satu.',
          'Untuk jalan ini, wajib ada angka kapasitas. Kalau satu sertifikat butuh empat menit dan pesertanya enam puluh orang, itu empat jam kerja. Masih mungkin. Kalau pesertanya enam ratus, akalnya gugur. Angka contoh sekasar itu sudah bisa menyelamatkan orang dari janji yang mustahil.') +
        table(['Pilihan', 'Yang terjadi', 'Siapa yang repot'],
          ['Mundur', 'Semua sertifikat keluar Rabu depan, nama sudah benar', 'Layanan peserta menjawab keluhan'],
          ['Kecilkan', 'Sabtu untuk nama lengkap, sisanya Rabu', 'Peserta bernama singkat menunggu'],
          ['Akali', 'Sabtu untuk semua, dibuat tangan', 'Dua petugas, sekitar empat jam']) },
      { id: 'bawa', title: 'Membawanya ke orang yang tepat', body:
        p('Lihat kolom ketiga. Tidak ada satu pun barismu yang membebani dirimu sendiri, jadi kamu tidak berhak memutuskan sendirian. Ajak layanan peserta dan petugas yang akan mengetik.') +
        quote('“Sertifikat otomatis tidak akan siap Sabtu. Ada tiga jalan. Yang ketiga membuat semua peserta senang, tetapi butuh kalian berdua sekitar empat jam di hari Jumat. Mana yang paling masuk akal?”') +
        p('Bisa jadi mereka menggabungkan dua baris: sertifikat otomatis untuk nama lengkap, dibuat tangan untuk yang tersisa. Dengan contoh dua puluh nama singkat, empat jam turun menjadi kurang dari satu setengah jam. Gabungan seperti ini sering muncul ketika baris-barisnya sudah terlihat di meja.') },
      { id: 'periksa', title: 'Sebelum kamu berdiri', body:
        checks('Tiga baris yang siap dibawa',
          'Tanggal mundurnya jujur, sudah termasuk bagian yang belum pernah kucoba.',
          'Versi kecilnya tetap berguna bagi seseorang di tanggal lama.',
          'Jalan sementara punya angka kapasitas dan tanggal berakhir.',
          'Setiap baris menyebut siapa yang repot.',
          'Orang yang repot itu ikut diajak bicara.') +
        p('Satu baris boleh kosong. Kalau pekerjaannya memang tidak bisa diakali, tulis “tidak ada” dan lanjutkan. Kalau sesudah sepuluh menit ketiga barisnya kosong, tetaplah berangkat dan katakan begitu. Kertas kosong pun berguna: ia memberi tahu orang bahwa kamu sudah mencari dan butuh kepala lain.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w08-30-akal-sementara-yang-menolong',
    title: 'Akal Sementara yang Pernah Menyelamatkan Harimu',
    excerpt: 'Formulir kertas, lembar kerja bersama, ketik ulang manual: cara darurat sering menolong, lalu diam-diam menetap. Tinjau yang pernah kamu pakai.',
    tags: ['Refleksi', 'Utang teknis'],
    lead: 'Di suatu tempat di kantormu mungkin ada lembar kerja bernama “sementara” yang umurnya sudah lebih tua daripada beberapa pegawai. Dulu ia pahlawan. Sekarang apa?',
    sections: [
      { id: 'kenang', title: 'Panggil kembali satu kejadian', body:
        p('Ingat satu pekerjaan yang terlambat tetapi selamat berkat cara yang sedikit konyol. Mungkin palang parkir gagal membaca kartu, lalu petugas mencatat nomor kendaraan di buku tulis selama akhir pekan. Mungkin formulir pendaftaran belum jadi, dan semua orang mengisi lembar kerja bersama yang kolomnya berantakan setiap sore.',
          'Tulis tiga hal tentang kejadian itu: apa akalnya, siapa yang mengerjakan bagian manualnya, dan berapa lama ia bertahan. Kalau kamu lupa jawaban yang kedua, catat juga. Lupa pada bagian itu sudah merupakan jawaban.') },
      { id: 'nilai', title: 'Apa yang membuatnya berhasil', body:
        p('Cara sementara yang baik jarang bagus secara teknis. Ia berhasil karena cocok dengan keadaan: jumlahnya sedikit, orangnya sedia, dan akhirnya jelas. Uji kejadianmu dengan pertanyaan berikut.') +
        ol(b('Berapa banyak yang ditangani setiap hari?') + ' Buku tulis untuk tiga puluh kendaraan berjalan lancar. Untuk tiga ribu, ia menjadi antrean.',
          b('Apakah pelaksananya ikut memilih?') + ' Kalau ya, ia mungkin menceritakannya sambil tertawa. Kalau tidak, ia mungkin masih mengingatnya dengan kesal.',
          b('Bagaimana catatannya kembali ke sistem?') + ' Bila tidak ada yang memikirkannya, kemungkinan ada data dari hari-hari itu yang hilang sampai sekarang.',
          b('Siapa yang menyatakan ia selesai?') + ' Kalau tidak ada nama, periksa apakah ia benar-benar sudah berhenti.') },
      { id: 'menetap', title: 'Ketika sementara lupa pulang', body:
        story('Umur sebuah akal', 'Contoh perjalanan yang umum. Titik rawannya ada di tengah, saat semua orang sudah merasa lega.',
          { at: 'Hari 1', title: 'Darurat', text: 'Lembar kerja dibuat dalam satu jam. Semua lega.', mood: 'up' },
          { at: 'Minggu 2', title: 'Cukup jalan', text: 'Tidak ada keluhan, jadi perbaikan aslinya digeser.', tag: 'titik rawan' },
          { at: 'Bulan 2', title: 'Tumbuh sendiri', text: 'Kolom baru bertambah. Laporan bulanan mulai mengambil data dari sana.' },
          { at: 'Bulan 8', title: 'Satu orang kunci', text: 'Hanya satu pegawai yang tahu cara membetulkannya saat rusak.', mood: 'down' }) +
        p('Tidak ada satu keputusan yang salah di perjalanan itu. Setiap langkahnya masuk akal pada harinya. Karena itulah cara sementara perlu diberi tanggal berakhir sejak dibuat, ketika semua orang masih ingat bahwa ia darurat.') },
      { id: 'baca', title: 'Membaca keadaanmu sekarang', body:
        table(['Kalau jawabanmu', 'Kemungkinan artinya'],
          ['Akalnya berhenti sesuai rencana', 'Kamu punya kebiasaan menutup. Ceritakan caranya kepada tim.'],
          ['Berhenti karena rusak', 'Kamu beruntung. Cek data yang tertinggal di dalamnya.'],
          ['Masih berjalan, semua nyaman', 'Mungkin ia sudah layak menjadi cara resmi. Beri pemilik dan catatan.'],
          ['Masih berjalan, satu orang menderita', 'Ini perlu dibicarakan sekarang, mulai dari orang itu.']) +
        p('Baris ketiga mungkin mengejutkan. Cara manual yang bertahan lama tanpa keluhan kadang membuktikan bahwa fitur besarnya tidak pernah benar-benar dibutuhkan. Memilih membiarkannya dengan sadar berbeda jauh dari melupakannya.') },
      { id: 'terlambat', title: 'Hubungannya dengan kabar terlambatmu', body:
        p('Kenangan tentang akal yang berhasil punya kegunaan praktis: ia memperbanyak pilihan yang bisa kamu tawarkan saat tanggal berikutnya lepas. Orang yang pernah menyaksikan buku tulis menyelamatkan akhir pekan akan lebih cepat bertanya, “Bisa dilakukan tangan dulu tidak?”',
          'Ia juga mengingatkan bahwa setiap akal dibayar seseorang. Saat menawarkannya lagi, kamu bisa menyebut harganya dari pengalaman: berapa jam sehari, siapa yang mengetik, dan bagian mana yang paling membosankan.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Cari satu cara sementara yang masih hidup di sekitarmu. Datangi orang yang menjalankannya dan tanyakan dua hal: berapa lama pekerjaan ini setiap minggu, dan apa yang terjadi kalau kamu cuti?') +
        p('Tulis jawabannya bersama satu tanggal untuk memutuskan: ditutup, dirapikan, atau diresmikan. Kamu tidak harus membereskannya hari ini. Memberinya tanggal sudah mengembalikan arti kata “sementara”.') },
    ],
  },
];
