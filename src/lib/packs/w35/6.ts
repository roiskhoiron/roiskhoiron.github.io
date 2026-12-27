import { p, ul, ol, b, quote, table, vs, checks, story, chat, receipt, stack, quad, iceberg, screens, range, fig, node, arr, row, ask, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w35-31-diam-juga-punya-biaya',
    title: 'Diam Juga Punya Biaya',
    excerpt: 'Aplikasi yang tidak disentuh terasa gratis karena tagihannya belum datang. Pelajari cara melihat biayanya lebih awal dan menentukan mana yang layak dirawat.',
    tags: ['Perawatan', 'Prioritas'],
    lead: 'Tidak ada tiket, tidak ada rapat, tidak ada jam kerja yang tercatat. Di laporan bulanan, aplikasi yang didiamkan tampak seperti aplikasi termurah yang kamu punya.',
    sections: [
      { id: 'gratis', title: 'Kenapa terlihat gratis', body:
        p('Biaya yang mudah dilihat adalah biaya yang dicatat: gaji, server, langganan. Aplikasi yang tidak dikerjakan siapa pun hanya menyisakan tagihan server, sehingga angkanya kecil dan tenang.',
          'Padahal selama ia diam, sesuatu terus bertambah. Jarak antara versi yang ia pakai dan versi yang didukung melebar. Orang yang paham caranya berkurang. Tanggal-tanggal habis mendekat. Tidak satu pun muncul sebagai angka, sampai suatu hari semuanya ditagih bersamaan.') +
        receipt('Tagihan yang belum dikirim', 'Contoh untuk aplikasi pendaftaran lomba yang tiga tahun tidak disentuh.', 'jatuh tempo tanpa pemberitahuan',
          ['Pustaka tertinggal beberapa versi', 'naik tiap bulan'], ['Pembuatnya pindah kerja', 'sekali, permanen'], ['Laptop untuk merilis sudah dijual', 'baru ketahuan nanti'], ['Peserta yang gagal mendaftar', 'tidak tercatat']) +
        p('Yang mendaftar pun tidak pernah diberi tahu.') },
      { id: 'bunga', title: 'Biayanya berbunga', body:
        p('Naik satu versi biasanya mudah, karena panduannya ditulis untuk loncatan itu. Naik lima versi sekaligus berarti lima panduan yang saling bertumpuk, dan sebagian sudah dihapus dari internet. Waktu yang tertunda tidak menunggu dengan sabar. Ia membuat pekerjaannya sendiri lebih sulit.',
          'Yang paling cepat hilang justru pengetahuan. Sebulan setelah rilis, kamu masih ingat kenapa ada baris aneh di berkas pengaturan. Setahun kemudian kamu menatap baris yang sama seperti tulisan orang lain.') +
        range('Memperbaiki masalah yang sama', 'Perkiraan contoh, untuk menggambarkan melebarnya ketidakpastian.', 'hari', 20,
          { name: 'Rutin ditengok', from: 0, to: 1 }, { name: 'Setahun didiamkan', from: 1, to: 6 }, { name: 'Tiga tahun didiamkan', from: 3, to: 20, note: 'mungkin tulis ulang' }) +
        p('Lihat lebarnya. Setelah lama didiamkan, kamu butuh waktu lebih panjang sekaligus kehilangan kemampuan menaksirnya.') +
        p('Itu sebabnya kunjungan pendek yang teratur lebih murah daripada satu perbaikan besar. Naik satu versi setiap beberapa bulan terasa seperti pekerjaan kecil yang membosankan. Rasa bosan itu pertanda baik, karena berarti pekerjaannya masih bisa ditebak dan ditaksir.') },
      { id: 'pilih', title: 'Tidak semuanya harus dirawat', body:
        p('Kesimpulan yang keliru adalah merawat segalanya. Waktu yang dihabiskan untuk alat yang tidak penting juga biaya. Ukuran yang bisa dipakai cukup sederhana: ' + b('seberapa mahal kalau aplikasi ini berbohong selama satu akhir pekan?')) +
        table(['Kalau jawabannya', 'Contoh', 'Perlakuan'],
          ['Orang bisa celaka atau uang hilang', 'Suhu vaksin, transfer dana', 'Pantau dan periksa bulanan'],
          ['Orang repot, bisa diperbaiki Senin', 'Pendaftaran lomba', 'Periksa sebelum musimnya'],
          ['Cuma kamu yang kesal', 'Skrip pengganti nama berkas', 'Biarkan'],
          ['Tidak ada yang sadar', 'Alat yang ditinggalkan pemakainya', 'Tutup dengan baik']) +
        p('Kata “berbohong” dipilih dengan sengaja. Aplikasi yang mati terang-terangan masih memberi kesempatan orang mencari jalan lain. Yang mahal adalah aplikasi yang tetap tersenyum sambil menampilkan hal keliru.') },
      { id: 'tiga', title: 'Tiga pilihan yang jujur', body:
        p('Untuk setiap aplikasi lama, sebenarnya hanya ada tiga keputusan yang sehat. Masalah muncul ketika tidak ada yang memilih, lalu semua orang menganggap pilihan pertama sedang berlangsung.') +
        ol(b('Dirawat.') + ' Ada jadwal, ada nama, ada waktu yang disisihkan.',
          b('Dibiarkan dengan sadar.') + ' Risikonya ditulis, pemakainya tahu, dan ada tanggal untuk meninjau ulang.',
          b('Ditutup.') + ' Pemakainya dipindahkan, datanya diserahkan, langganannya dihentikan.') +
        fig('Keputusan yang sering terlewat', 'Kotak terakhir terlihat seperti kotak pertama dari luar.',
          ask('Siapa yang memutuskan nasib aplikasi ini?'),
          row(node('Dirawat'), node('Dibiarkan sadar'), node('Ditutup'), node('Tidak diputuskan', 'di sinilah kejutan lahir', true))) +
        p('Pilihan kedua sering dianggap malas, padahal bisa sangat masuk akal. Aplikasi yang akan diganti dua bulan lagi cukup dicek sekali, lalu dibiarkan. Yang membedakannya dari pengabaian adalah catatan pendek: kita tahu risikonya, kita memilih menerimanya, dan kita akan melihatnya lagi pada tanggal ini. Tunjukkan catatan itu kepada pemakainya, karena merekalah yang akan menanggung akibatnya kalau pilihan itu keliru.') },
      { id: 'mulai', title: 'Tiga puluh menit pertama', body:
        p('Pilih satu aplikasi yang sudah lama tidak kamu buka. Tulis semua hal di luar kodemu yang membuatnya jalan, lalu cari tanggal habisnya. Untuk setiap baris, jawab satu pertanyaan: kalau ini mati malam ini, siapa yang pertama tahu?',
          'Setiap jawaban “pengguna” adalah pekerjaan yang bisa dimulai besok. Kamu tidak perlu menyelesaikan semuanya. Mengubah satu jawaban dari “pengguna” menjadi “kami” sudah mengurangi biaya yang selama ini tidak kelihatan.') +
        p('Ulangi bulan berikutnya untuk satu baris lain.') },
      { id: 'batas', title: 'Jangan berubah menjadi cemas', body:
        p('Setelah melihat biayanya, ada godaan untuk memandang setiap aplikasi tenang sebagai bom waktu. Sebagian besar tidak begitu. Banyak alat sederhana berjalan bertahun-tahun, dan ketenangannya adalah buah dari rancangan yang baik.',
          'Yang perlu berubah hanya cara membaca ketenangan itu. Diam bisa berarti sehat, bisa berarti belum ada yang memeriksa. Sekali tengok sudah cukup untuk mengetahui yang mana, dan setelah itu kamu boleh membiarkannya diam dengan hati yang lebih ringan.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w35-32-foto-yang-hampir-kamu-hapus',
    title: 'Tangkapan Layar yang Hampir Kamu Hapus',
    excerpt: 'Setelah semuanya normal, bukti kejadian terasa seperti sampah galeri. Simpan dulu. Begini memilih, memberi nama, dan memakainya kembali.',
    tags: ['Dokumentasi', 'Penanganan insiden'],
    lead: 'Jarimu sudah di atas ikon tempat sampah. Gambarnya biasa saja: sebuah layar rapi dengan angka yang tampak wajar. Hanya kamu yang tahu bahwa angka itu bohong.',
    sections: [
      { id: 'momen', title: 'Saat galeri dirapikan', body:
        p('Dua pekan setelah kejadian, memori HP penuh. Kamu menyapu foto makanan, struk, dan tangkapan layar. Lalu muncul satu gambar dari aplikasi absensi pabrik: “Hadir: 212 orang”, hijau, tanggal hari libur. Hari itu pabriknya tutup.',
          'Masalahnya sudah beres. Gambarnya tidak terlihat istimewa, dan kamu ingin melupakan pagi yang kacau itu. Menghapusnya terasa seperti menutup buku.') },
      { id: 'terjadi', title: 'Yang akan ikut terhapus', body:
        p('Ingatan tim tentang sebuah kejadian menyusut dengan cepat dan selalu ke arah yang sama. Jam-jam panik memendek, kebingungan menghilang, dan yang tersisa hanya kalimat “waktu itu sempat error sebentar”.',
          'Gambar menahan penyusutan itu. Ia menunjukkan apa yang sungguh dilihat pemakai, lengkap dengan kesan tenangnya. Laporan tertulis akan menyebut “data tidak sinkron”. Gambar itu berkata: lihat, semuanya tampak baik-baik saja, dan karena itulah tidak ada yang bertindak.') +
        iceberg('Satu tangkapan layar', 'Nilainya terletak pada hal yang tidak tertulis di gambar.', '“Hadir: 212 orang”, layar hijau',
          'Pabrik tutup pada hari itu', 'Tidak ada peringatan sama sekali', 'Baru ketahuan saat menghitung lembur', 'Alasan aturan hari libur kini diperiksa') +
        p('Gambar itu juga melindungi keputusan yang lahir darinya. Setahun kemudian seseorang akan bertanya kenapa aplikasi repot-repot memeriksa hari libur. Kalau jawabannya hanya “dari dulu begitu”, pemeriksaan itu akan dihapus saat merapikan kode, dan pabrik yang tutup kembali punya 212 orang hadir.') },
      { id: 'tanda', title: 'Gambar mana yang layak disimpan', body:
        p('Tentu tidak semua. Simpan jika salah satu dari ini benar:') +
        ul('Layar itu terlihat normal padahal salah.',
          'Ia menunjukkan akibat pada orang: antrean, barang rusak, pesan yang kecewa.',
          'Ia memuat jam, versi, atau angka yang tidak bisa dibuat ulang setelah perbaikan.',
          'Kamu pernah memakainya untuk menjelaskan sesuatu kepada orang lain, dan orang itu langsung paham.') +
        p('Tangkapan layar berisi pesan error panjang biasanya kalah berguna, karena teksnya bisa disalin ke catatan. Pilih gambar yang menceritakan apa yang dirasakan orang.') +
        p('Kalau ragu, bayangkan menunjukkan gambar itu kepada orang yang tidak tahu ceritanya. Apakah ia akan bertanya “lho, ini salahnya di mana?” Pertanyaan itu pertanda kuat bahwa gambarnya layak disimpan. Bukti terbaik dari kerusakan yang senyap memang tampak biasa saja, dan baru berbicara setelah diberi satu kalimat keterangan.') },
      { id: 'sepuluh', title: 'Sepuluh menit merapikannya', body:
        story('Dari galeri ke arsip', 'Lakukan selagi kamu masih ingat ceritanya.',
          { at: 'Menit 0–2', title: 'Pilih satu atau dua', text: 'Ambil yang paling jelas. Dua puluh gambar tidak akan dibuka siapa pun.' },
          { at: 'Menit 2–4', title: 'Tutup data pribadi', text: 'Nama, nomor telepon, dan wajah disamarkan sebelum pindah ke tempat bersama.', tag: 'jangan dilewati' },
          { at: 'Menit 4–5', title: 'Beri nama yang bercerita', text: '“Absensi hijau saat pabrik tutup”, lengkap dengan tanggalnya.' },
          { at: 'Menit 5–9', title: 'Tulis empat baris', text: 'Yang terlihat, yang sebenarnya, sejak kapan, siapa yang pertama sadar.' },
          { at: 'Menit 9–10', title: 'Pindahkan dan hapus', text: 'Masukkan ke folder tim. Yang di HP-mu sekarang boleh pergi.', mood: 'up' }) +
        p('Penamaan menentukan apakah gambar itu akan ditemukan lagi. ' + b('IMG_20481.png') + ' sama saja dengan dihapus. Nama yang memuat kontradiksinya akan membuat orang berhenti dan membuka.') +
        quote('“Terlihat: 212 orang hadir. Sebenarnya: pabrik tutup. Berlangsung: tiga hari libur. Pertama sadar: bagian penggajian.”') },
      { id: 'pakai', title: 'Kapan gambar itu bekerja lagi', body:
        p('Bukti seperti ini punya beberapa kehidupan setelah kejadian. Rekan baru memahaminya lebih cepat daripada membaca dokumen. Saat seseorang bertanya kenapa ada pemeriksaan yang tampak berlebihan, kamu membuka satu gambar. Saat merancang layar lain, kamu bisa bertanya, “apakah layar ini juga bisa terlihat begini?”',
          'Pakai untuk menjelaskan sistem. Begitu gambar itu dipakai untuk mengingatkan siapa yang salah, orang akan mulai menghapus bukti mereka sendiri sebelum sempat dilihat.') +
        p('Untuk rekan baru, dua atau tiga gambar seperti ini bisa menjadi pengantar yang baik pada hari pertama. Mintalah ia menebak apa yang salah sebelum kamu bercerita. Kesulitannya menebak adalah inti pelajarannya: pemakai pun dulu tidak bisa menebaknya, dan mereka tidak punya siapa pun untuk ditanya.') },
      { id: 'batas', title: 'Batas menyimpannya', body:
        p('Ada kejadian yang buktinya tidak boleh kamu simpan sembarangan, misalnya yang memuat data kesehatan, gaji, atau isi percakapan pribadi. Di tempat kerja dengan aturan khusus, ikuti aturan itu dan tanyakan bila ragu. Tulisan empat baris tanpa gambar sudah cukup membawa pelajarannya.',
          'Folder yang tidak pernah dibuka juga akan menjadi gudang. Tengok sekali setahun, dan hapus kejadian yang penyebabnya sudah tidak mungkin terulang karena sistemnya diganti.',
          'Gambar absensi hijau itu layak bertahan lebih lama. Selama orang masih cenderung percaya pada layar yang rapi, ia masih punya pekerjaan.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w35-33-kode-diam-di-tanah-yang-bergerak',
    title: 'Kode Diam di Atas Tanah yang Bergerak',
    excerpt: '“Tidak diubah” bisa dibaca dari riwayat kode, “tidak rusak” hanya terlihat dengan menjalankannya. Pahami jarak di antara dua keadaan itu.',
    tags: ['Perawatan', 'Arsitektur'],
    lead: 'Rumah yang dibangun dengan benar bisa retak tanpa ada yang memindahkan satu bata pun. Tukang tidak salah hitung. Tanahnya yang turun pelan-pelan.',
    sections: [
      { id: 'prinsip', title: 'Dua kalimat yang sering dicampur', body:
        p('“Aplikasi ini tidak berubah” adalah pernyataan tentang masa lalu, dan riwayat kode bisa membuktikannya. “Aplikasi ini bekerja” adalah pernyataan tentang hubungan antara kode itu dan dunia hari ini. Tidak ada catatan yang bisa membuktikannya selain menjalankannya.',
          'Prinsipnya: ' + b('kode yang tidak berubah tetap berdiri di atas hal-hal yang berubah.') + ' Bekerja adalah sebuah kecocokan, dan kecocokan butuh dua pihak. Kamu hanya membekukan satu pihak.') },
      { id: 'lapis', title: 'Lapisan tanahnya', body:
        p('Lihat aplikasi pesan antar untuk sebuah rumah makan. Setiap lapisan bergerak dengan kecepatan berbeda:') +
        stack('Di bawah satu tombol Pesan', 'Makin ke bawah, makin jauh dari kendalimu.',
          { name: 'Kode rumah makan', does: 'Diam sejak dirilis', without: 'tidak ada aplikasi' },
          { name: 'Layanan peta dan bayar', does: 'Berganti versi menurut jadwal penyedia', without: 'pesanan tidak bisa diantar atau dibayar' },
          { name: 'OS dan peramban', does: 'Naik versi beberapa kali setahun', without: 'aplikasi tidak bisa dibuka' },
          { name: 'Aturan dan kebiasaan', does: 'Tarif, pajak, cara orang membayar', without: 'aplikasi benar untuk dunia yang sudah lewat' }) +
        p('Lapisan terbawah jarang disebut. Kalau tarif pajak berubah, aplikasi tetap berjalan mulus dan menghitung angka yang keliru. Tidak ada error. Menurut kode, semuanya benar.') +
        p('Kecepatan yang berbeda itu membuat ingatanmu menipu. Kamu mungkin rajin mengikuti rilis OS karena beritanya ramai, dan tidak sadar bahwa rumah makan itu sudah enam bulan menerima cara bayar yang tidak dikenal aplikasinya. Lapisan yang paling senyap perlu ditanyakan langsung kepada orang yang bekerja di dalamnya.') },
      { id: 'lambat', title: 'Kenapa pergeserannya tidak terasa', body:
        p('Tanah jarang bergeser sekaligus. Penyedia layanan biasanya memelihara versi lama untuk sementara, dan OS menjaga kecocokan dengan aplikasi terdahulu. Kebaikan itu membuatmu tidak merasakan apa-apa selama bertahun-tahun.',
          'Namun, kelonggaran punya batas. Suatu hari masa dukungannya selesai, dan pergeseran bertahun-tahun terasa dalam satu pagi. Dari luar terlihat seperti kejadian mendadak. Sebenarnya itu langkah terakhir dari perjalanan panjang yang sudah diumumkan.') +
        story('Pergeseran yang terasa mendadak', 'Contoh perjalanan satu layanan peta.',
          { at: 'Tahun 1', title: 'Versi baru tersedia', text: 'Versi lama tetap dilayani. Tidak ada yang perlu dilakukan.' },
          { at: 'Tahun 2', title: 'Versi lama dinyatakan usang', text: 'Masih berjalan. Peringatannya hanya muncul di dokumen dan surel.' },
          { at: 'Tahun 3', title: 'Tanggal penghentian diumumkan', text: 'Semua tampak normal di layar.', tag: 'kesempatan terakhir' },
          { at: 'Hari-H', title: 'Peta kosong', text: '“Padahal kemarin masih jalan.”', mood: 'down' }) +
        p('Kebiasaan membaca pengumuman mengubah kejutan menjadi pilihan. Pada tahun kedua kamu masih bisa memilih kapan pindah, siapa yang mengerjakan, dan apakah layanan itu masih dibutuhkan. Pada hari penghentian, semua pilihan itu sudah diambil oleh tanggalnya.') },
      { id: 'lain', title: 'Kamus, resep, dan peta kertas', body:
        p('Peta kota yang dicetak sepuluh tahun lalu masih sama persis sampai ke titik tintanya. Yang berubah adalah kotanya. Jalan menjadi satu arah, jembatan baru dibuka, terminal pindah. Peta itu tidak rusak, dan mengikutinya akan membuatmu tersesat.',
          'Resep nenek juga begitu. Tulisannya tetap, sementara ukuran gelas di dapurmu berbeda dan tepung yang dijual sekarang lebih halus. Orang yang mengikuti resep dengan patuh bisa mendapat kue yang gagal. Orang yang mencicipi adonannya akan berhasil.',
          'Mencicipi adalah padanan dari menjalankan aplikasi. Kamu membandingkan hasil dengan kenyataan hari ini, tidak hanya dengan tulisannya.') +
        p('Kenyataan itulah yang menentukan kuenya jadi atau tidak.') },
      { id: 'pakai', title: 'Cara memakai prinsip ini', body:
        ul(b('Ganti kalimat laporanmu.') + ' “Tidak ada perubahan” menjadi “terakhir dijalankan dan lolos pada tanggal sekian”.',
          b('Catat dua tanggal per aplikasi.') + ' Kapan terakhir diubah, dan kapan terakhir dibuktikan bekerja. Jarak keduanya bercerita banyak.',
          b('Kurangi lapisan saat merancang.') + ' Setiap layanan yang tidak kamu pakai adalah tanah yang tidak bisa bergeser.',
          b('Bungkus yang harus dipakai.') + ' Kalau semua panggilan ke layanan peta melewati satu berkas, pergeseran cukup diperbaiki di satu tempat.') +
        vs('Dua tanggal, dua cerita', 'Terakhir diubah', 'Terakhir dibuktikan',
          ['Dibaca dari riwayat', 'Harus dikerjakan'], ['Tidak pernah kedaluwarsa', 'Makin tua makin lemah'], ['Menjawab “siapa mengubah?”', 'Menjawab “masih bisa dipakai?”']) },
      { id: 'batas', title: 'Tanah yang hampir tidak bergerak', body:
        p('Sebagian program berdiri di atas batu. Rumus matematika, pengolah teks sederhana, atau alat yang dikirim bersama seluruh perangkatnya bisa bertahan sangat lama. Mesin yang tidak pernah tersambung ke jaringan pun lebih tenang, walaupun jamnya tetap berjalan dan komponennya menua.',
          'Kamu juga bisa membekukan sebagian lapisan, misalnya dengan mengunci versi pustaka dan menyimpan lingkungan lengkapnya. Itu menunda pergeseran dan membuatnya bisa dijadwalkan. Lapisan milik orang lain tetap berjalan.',
          'Jadi pertanyaan yang berguna untuk setiap aplikasi tenang adalah: seberapa cepat tanah di bawahnya bergerak? Jawaban itu menentukan seberapa sering kamu perlu datang untuk melihat dindingnya.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w35-34-semua-aplikasi-harus-dipantau-ketat',
    title: 'Mitos: Semua Aplikasi Harus Dipantau Ketat',
    excerpt: 'Setelah satu kejadian buruk, alarm dipasang di mana-mana, lalu tidak ada yang membacanya. Pilih pengawasan menurut akibat, dan matikan sisanya.',
    tags: ['Pemantauan', 'Prioritas'],
    lead: 'Alarm ke-41 hari ini berbunyi. Tidak ada yang mengangkat kepala. Seseorang sudah membisukan grupnya sejak kemarin, dan kamu tidak bisa menyalahkannya.',
    sections: [
      { id: 'benar', title: 'Kenapa terasa bertanggung jawab', body:
        p('Kamu baru saja melewati kejadian yang bisa dicegah kalau ada satu alarm. Wajar bila kesimpulannya: pasang alarm. Lalu mata mulai melihat celah di mana-mana, dan setiap celah mendapat alarmnya sendiri.',
          'Menambah alarm juga terasa aman secara sosial. Tidak ada yang akan disalahkan karena memasang pengawasan. Sebaliknya, orang yang berkata “yang ini tidak usah dipantau” harus siap ditanya kalau terjadi sesuatu. Jadi jumlahnya hanya bergerak ke satu arah.') +
        p('Alatnya pun ikut mendorong. Banyak layanan pemantauan menawarkan puluhan alarm siap pakai yang bisa dinyalakan dengan satu klik. Menyalakan semuanya butuh lima menit. Memikirkan mana yang benar-benar berguna untuk hotelmu butuh satu sore, jadi mudah ditebak mana yang dipilih orang yang baru saja begadang.') },
      { id: 'biaya', title: 'Alarm mengambil perhatian dari alarm lain', body:
        p('Perhatian manusia tidak bertambah ketika alarmnya bertambah. Kalau dari empat puluh pesan sehari hanya satu yang butuh tindakan, orang belajar dengan sangat cepat bahwa pesan boleh diabaikan. Pelajaran itu berlaku untuk semua pesan, termasuk yang satu itu.') +
        chat('Grup alarm sebuah hotel', 'Pesan ketiga adalah yang paling penting, dan terlihat sama dengan yang lain.',
          { who: 'Alarm', text: 'Penggunaan CPU server blog 81%' },
          { who: 'Alarm', text: 'Halaman galeri dimuat 3,2 detik' },
          { who: 'Alarm', text: 'Kunci kamar gagal diperbarui di lantai 4' },
          { who: 'Alarm', text: 'Penggunaan CPU server blog 79%' }) +
        p('Tamu lantai empat berdiri di depan pintu yang tidak mau terbuka. Kabarnya sudah terkirim, tepat waktu, ke grup yang berisi enam orang. Pengawasan yang ketat menghasilkan keadaan yang sama dengan tanpa pengawasan, ditambah rasa aman yang palsu.') +
        p('Ada biaya bagi orangnya juga. Penerima alarm yang terus terbangun untuk hal sepele akan tidur dengan HP di ruangan lain. Itu tindakan sehat dari orang yang lelah. Kalau kamu ingin seseorang bersedia bangun pukul dua pagi, janjikan bahwa bunyi itu hanya datang untuk sesuatu yang pantas.') },
      { id: 'ganti', title: 'Pilih menurut akibat', body:
        p('Tanyakan untuk setiap aplikasi: apa yang terjadi kalau ia salah selama satu akhir pekan, dan apakah seseorang bisa berbuat sesuatu malam itu juga? Dua jawaban itu menentukan bentuk pengawasannya.') +
        quad('Empat bentuk pengawasan', 'Hanya kotak yang disorot pantas membangunkan orang.',
          ['Bisa menunggu Senin', 'Harus ditangani malam ini'], ['Akibatnya berat', 'Akibatnya ringan'],
          [['Tugas otomatis', 'Sertifikat habis 20 hari lagi'], ['Alarm berbunyi', 'Kunci kamar gagal'], ['Tidak dipantau', 'Galeri agak lambat'], ['Catat saja', 'Blog mati sebentar']]) +
        p('Alat kecil untuk mengganti nama berkas di laptopmu masuk kotak kiri bawah. Tidak memantaunya adalah keputusan yang benar, dan kamu tidak perlu merasa bersalah.') +
        p('Tulis pertimbangannya dalam satu baris, misalnya “tidak dipantau, akibatnya hanya aku yang repot”, supaya orang lain tidak memasangkan alarm kembali karena mengira kamu lupa.') },
      { id: 'syarat', title: 'Ujian untuk setiap alarm', body:
        p('Sebelum alarm baru dipasang, minta ia lolos tiga pertanyaan:') +
        ol(b('Apa yang harus dilakukan penerimanya?') + ' Kalau jawabannya “melihat-lihat dulu”, ia lebih cocok menjadi catatan.',
          b('Siapa penerimanya?') + ' Satu nama yang bergiliran. Alarm untuk semua orang adalah alarm untuk tidak seorang pun.',
          b('Kapan terakhir kali ia berguna?') + ' Alarm yang berbunyi berkali-kali tanpa tindakan sebaiknya diubah batasnya atau dihapus.') +
        table(['Alarm', 'Keputusan', 'Alasan'],
          ['CPU server blog di atas 80%', 'Hapus', 'Tidak pernah ada tindakan'],
          ['Galeri lebih dari 3 detik', 'Pindah ke laporan bulanan', 'Berguna sebagai kecenderungan'],
          ['Kunci kamar gagal', 'Pertahankan, kirim ke resepsionis', 'Ada tamu yang menunggu'],
          ['Tidak ada pemesanan selama 6 jam', 'Tambahkan', 'Menangkap kerusakan yang senyap']) +
        p('Menghapus alarm perlu keberanian kecil. Lakukan bersama, dan tulis alasannya, supaya orang yang ragu nanti bisa membaca pertimbangannya.') +
        p('Setelah menghapus, amati selama sebulan. Kalau tidak ada yang mencari alarm itu, keputusanmu tepat. Kalau ternyata ada yang membutuhkannya, pasang kembali dengan penerima dan tindakan yang jelas. Keputusan ini bisa dibalik kapan saja, jadi tidak perlu diperdebatkan terlalu lama.') },
      { id: 'saat-benar', title: 'Kapan pengawasan ketat memang tepat', body:
        p('Sistem yang menjaga nyawa, uang orang banyak, atau proses yang tidak bisa diulang memang pantas diawasi berlapis. Di sana biasanya ada orang yang tugasnya khusus menjaga, giliran yang jelas, dan latihan. Tanpa ketiganya, alarm yang banyak hanya memindahkan beban ke kepala yang sudah penuh.',
          'Masa setelah perubahan besar juga layak diawasi lebih rapat untuk sementara. Pasang alarm tambahan dengan tanggal pencabutan. Tanpa tanggal, “sementara” akan menjadi suara latar.',
          'Pegangan singkatnya: awasi dengan ketat hal yang tidak boleh berbohong, dan biarkan sisanya diam. Tim yang menerima tiga alarm seminggu akan berlari pada setiap bunyi. Itulah pengawasan yang sesungguhnya ketat.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w35-35-tengok-satu-aplikasi-lama',
    title: 'Tengok Satu Aplikasi Lama Hari Ini',
    excerpt: 'Pasang dari nol di HP bersih, jalankan satu alur sampai tuntas, lalu catat tiga penopangnya. Tiga puluh menit untuk satu aplikasi yang terlupakan.',
    tags: ['Pengujian', 'Perawatan'],
    lead: 'Di HP-mu aplikasi itu selalu lancar. Kamu sudah masuk sejak dulu, izinnya sudah diberikan, datanya sudah tersimpan. Pengguna baru tidak memiliki semua itu.',
    sections: [
      { id: 'pilih', title: 'Menit 0–3: pilih satu', body:
        p('Ambil aplikasi yang paling lama tidak kamu buka dan masih dipakai seseorang. Kalau ragu antara dua, pilih yang salahnya lebih merugikan. Contoh kita aplikasi iuran warga untuk satu kompleks: warga melihat tagihan, mengunggah bukti transfer, dan bendahara menyetujuinya.',
          'Tentukan juga alur terpentingnya sebelum membuka apa pun. Di sini alurnya “warga mengunggah bukti sampai statusnya lunas”. Menentukannya belakangan akan membuatmu memilih alur yang kebetulan berhasil.') },
      { id: 'bersih', title: 'Menit 3–12: pasang dari nol', body:
        p('Pakai HP yang belum pernah memasang aplikasi itu. Kalau tidak ada, hapus aplikasinya beserta datanya dari HP cadangan. Lalu cari di toko aplikasi seperti orang biasa, dengan mengetik namanya.') +
        screens('Tiga hal yang bisa muncul di sini', 'Ketiganya tidak akan pernah terlihat di HP-mu yang sudah lama terpasang.',
          { name: 'Tidak ketemu', state: 'empty', text: 'Aplikasi tidak tersedia untuk perangkat ini' },
          { name: 'Pesan masuk mandek', state: 'loading', text: 'Menunggu kode SMS...' },
          { name: 'Normal', state: 'ok', text: 'Tagihan bulan ini tampil' }) +
        p('Toko aplikasi mewajibkan aplikasi mengikuti versi OS yang cukup baru. Aplikasi yang lama tidak diperbarui bisa berhenti ditawarkan kepada pengguna dengan HP baru, sementara pemakai lama tetap bisa memakainya. Dari kursimu semua terlihat baik.',
          'Catat setiap keraguan kecil: izin yang diminta tanpa penjelasan, tautan bantuan yang mati, atau tahun lama di bagian bawah layar.') +
        p('Perhatikan juga berapa lama kamu tertahan di setiap langkah. Kode masuk yang tiba setelah tiga menit mungkin masih lolos dalam catatanmu, sedangkan warga yang berdiri di depan minimarket sudah menyerah. Tulis perkiraan waktunya di samping setiap temuan supaya kunjungan berikutnya punya pembanding.') },
      { id: 'alur', title: 'Menit 12–22: jalankan sampai selesai', body:
        p('Masuk sebagai warga uji dan ikuti alurnya sampai benar-benar tuntas. Artinya melibatkan orang kedua, karena status lunas baru muncul setelah bendahara menyetujui.') +
        fig('Alur iuran dari ujung ke ujung', 'Berhenti di kotak kedua akan terasa sukses dan melewatkan masalahnya.',
          row(node('Lihat tagihan', 'jalan'), arr(), node('Unggah bukti', 'jalan'), arr(), node('Bendahara dikabari', 'tidak ada notifikasi', true), arr(), node('Status lunas', 'tertunda'))) +
        p('Pada contoh ini, bukti terunggah dengan baik. Bendahara tidak menerima kabar apa pun. Setelah ditanya, ia menjawab bahwa memang sudah lama begitu, jadi setiap malam ia membuka aplikasinya untuk mengecek sendiri.',
          'Jawaban seperti itu sangat umum. Pemakai yang baik menutupi kerusakan dengan tenaganya sendiri, lalu menganggapnya bagian dari tugas. Kamu tidak akan menemukannya di catatan error.') +
        p('Jadi, tanyakan satu kalimat kepada orang kedua itu: “Apa yang biasa kamu lakukan supaya ini tetap jalan?” Pertanyaan tersebut lebih banyak menghasilkan daripada “ada masalah apa?”, karena mereka tidak menganggap kebiasaannya sebagai masalah. Catat jawabannya apa adanya. Bendahara yang membuka aplikasi setiap malam sudah menghabiskan jauh lebih banyak waktu daripada yang dibutuhkan untuk memperbaiki notifikasinya.') },
      { id: 'tiga', title: 'Menit 22–27: tiga penopang dan tanggalnya', body:
        p('Kamu belum perlu membuat daftar lengkap. Sebutkan tiga hal di luar kode yang barusan kamu lewati, dan cari tanggalnya:') +
        table(['Penopang', 'Habis atau berubah', 'Sumber tanggalnya'],
          ['Akun toko aplikasi', '9 Mei', 'Halaman akun pengembang'],
          ['Domain server', '28 Februari', 'Pencarian WHOIS atau panel domain'],
          ['Layanan notifikasi', 'Belum diketahui', 'Kemungkinan terkait masalah tadi']) +
        p('Tiga baris cukup untuk kunjungan pertama. Yang ketiga menjadi awal penyelidikan, dan kamu sudah tahu gejalanya.') +
        p('Kunjungan berikutnya boleh menambah tiga baris lagi.') },
      { id: 'pengingat', title: 'Menit 27–30: satu pengingat, satu kabar', body:
        p('Buat pengingat untuk tanggal terdekat, yaitu domain, dengan jeda beberapa pekan. Kemudian kirim satu pesan supaya kunjungan ini meninggalkan jejak:') +
        quote('“Aku baru mengecek aplikasi iuran. Unggah bukti lancar, notifikasi ke bendahara mati. Untuk sementara tetap cek manual, ya. Perbaikannya kujadwalkan Kamis. Domain habis 28 Februari, pengingatnya sudah kupasang.”') +
        checks('Kunjungan ini selesai kalau',
          'Aplikasi terpasang dari nol di HP yang bersih.',
          'Satu alur dijalankan sampai hasil akhirnya terjadi.',
          'Orang kedua dalam alur itu ditanya langsung.',
          'Tiga penopang tercatat, yang tidak diketahui ditulis apa adanya.',
          'Satu pengingat terpasang untuk tanggal terdekat.') },
      { id: 'tahan', title: 'Tahan keinginan memperbaiki', body:
        p('Kamu akan melihat banyak hal: warna yang ketinggalan zaman, kode yang ingin kamu tulis ulang. Catat lalu tinggalkan. Kunjungan yang berubah menjadi proyek akan membuatmu enggan berkunjung lagi.',
          'Kecualikan satu hal, yaitu kerusakan yang sedang merugikan orang hari ini. Itu boleh memotong antrean.',
          'Kalau tidak menemukan masalah apa pun, jangan merasa waktunya terbuang. Tulis “dicek, lolos” beserta tanggalnya. Mulai hari ini, aplikasi itu punya bukti sehat yang umurnya nol hari.') +
        p('Simpan catatanmu bersama tanggalnya di tempat yang akan kamu temukan lagi. Kunjungan kedua akan jauh lebih cepat, karena HP bersih, akun warga uji, dan alurnya sudah siap.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w35-36-siapa-yang-pertama-tahu',
    title: 'Kalau Mati Malam Ini, Siapa yang Pertama Tahu?',
    excerpt: 'Satu pertanyaan untuk mengukur seberapa jauh kamu dari kenyataan aplikasimu. Bayangkan kejadiannya jam demi jam, lalu perpendek satu jedanya.',
    tags: ['Refleksi', 'Pemantauan'],
    lead: 'Bayangkan aplikasi yang kamu rawat berhenti pukul sebelas malam. Tidak ada pesan error, tidak ada layar merah. Kamu sedang menggosok gigi. Lalu apa yang terjadi?',
    sections: [
      { id: 'bayangkan', title: 'Putar filmnya sampai habis', body:
        p('Ambil satu aplikasi dan tulis kejadiannya jam demi jam. Pakai nama jabatan yang sesungguhnya. Contohnya aplikasi pemesanan bahan untuk sebuah toko roti, tempat cabang memesan tepung untuk besok:') +
        story('Malam yang tenang di toko roti', 'Contoh. Tulis versimu dengan jam dan orang yang nyata.',
          { at: '23.00', title: 'Pesanan berhenti masuk', text: 'Layar cabang tetap menampilkan “terkirim”.', mood: 'down' },
          { at: '04.00', title: 'Gudang menyiapkan barang', text: 'Pesanannya lebih sedikit dari biasa. Dikira memang sepi.' },
          { at: '06.30', title: 'Truk tiba di cabang', text: 'Tepungnya tidak ada.', tag: 'orang pertama yang tahu' },
          { at: '07.10', title: 'Kepala cabang menelepon gudang', text: 'Gudang merasa tidak menerima pesanan.' },
          { at: '09.00', title: 'Kabar sampai kepadamu', text: 'Sepuluh jam setelah kejadian.', mood: 'down' }) +
        p('Dalam filmmu, cari dua titik: kapan seseorang ' + b('bisa') + ' menyadari, dan kapan kamu ' + b('akhirnya') + ' tahu. Gudang bisa curiga pukul empat. Ia tidak punya alasan untuk menganggap sepi sebagai pertanda.') +
        p('Kalau kamu sulit mengisi salah satu jam, tanyakan kepada orang yang bekerja pada jam itu. Kamu mungkin baru tahu bahwa gudang mulai menyiapkan barang pukul empat, dan pengetahuan kecil itu mengubah batas waktu yang selama ini kamu bayangkan.') },
      { id: 'tanya', title: 'Empat pertanyaan lanjutan', body:
        ol('Siapa yang pertama tahu, dan apa yang sudah ia rugikan pada saat itu?',
          'Berapa orang yang harus dilewati kabar itu sebelum sampai ke orang yang bisa memperbaiki?',
          'Adakah titik ketika datanya sudah janggal, tetapi tidak ada yang diminta memperhatikan?',
          'Kalau kejadiannya hari libur, berapa jam yang perlu ditambahkan?') +
        p('Jawab dengan jam sungguhan. “Cepat kok” tidak bisa dibandingkan dengan apa pun, sedangkan “sepuluh jam” langsung mengundang pertanyaan berikutnya.') },
      { id: 'arti', title: 'Yang diceritakan jawabanmu', body:
        table(['Yang pertama tahu', 'Artinya', 'Pertanyaan lanjutannya'],
          ['Kamu, dari kabar otomatis', 'Pengawasanmu bekerja, setidaknya di atas kertas', 'Kapan terakhir kali kabar itu diuji?'],
          ['Rekan yang kebetulan melihat', 'Kamu mengandalkan keberuntungan', 'Bagaimana kalau ia sedang libur?'],
          ['Pengguna, lalu melapor', 'Pengguna bekerja sebagai pemantau', 'Semudah apa ia bisa menghubungimu?'],
          ['Pengguna, dan tidak melapor', 'Kamu mungkin sudah mengalaminya tanpa tahu', 'Angka apa yang akan menunjukkannya?'],
          ['Tidak ada', 'Mungkin aplikasi ini sudah tidak diperlukan', 'Masih perlukah ia hidup?']) +
        p('Baris terakhir pantas direnungkan dengan tenang. Aplikasi yang bisa mati tanpa ada yang tahu belum tentu butuh alarm. Ia mungkin butuh perpisahan.') +
        p('Jawabannya juga bisa berbeda untuk setiap bagian. Halaman pesanan mungkin diawasi dengan baik, sedangkan laporan bulanan baru dibuka ketika seseorang memintanya. Kalau aplikasimu cukup besar, ajukan pertanyaan ini per alur, lalu mulai dari alur yang jedanya paling panjang dan akibatnya paling mahal.') },
      { id: 'pernah', title: 'Kalau sudah pernah terjadi', body:
        p('Barangkali kamu tidak perlu membayangkan, karena punya kejadian sungguhan. Bandingkan filmnya dengan keadaan hari ini. Setelah kejadian itu, apa yang berubah pada jalur kabarnya? Banyak tim memperbaiki penyebab dengan rapi dan membiarkan jalur kabarnya persis seperti dulu.',
          'Kamu bisa mengujinya dengan satu pertanyaan: kalau kerusakan ' + b('lain') + ' terjadi malam ini di tempat yang sama, apakah kamu akan tahu lebih cepat? Kalau tidak, yang tertutup hanya satu lubang.') +
        vs('Dua jenis perbaikan', 'Memperbaiki penyebab', 'Memperpendek jeda',
          ['Mencegah kejadian yang sama', 'Menangkap kejadian yang belum terpikir'], ['Butuh tahu apa yang salah', 'Cukup tahu bahwa ada yang salah'], ['Selesai sekali', 'Perlu diuji berkala']) +
        p('Lubang di sebelahnya masih terbuka, dan kabarnya akan tetap datang lewat jalan yang sama.') },
      { id: 'langkah', title: 'Pendekkan satu jeda', body:
        p('Pilih satu titik di filmmu dan majukan. Tidak harus dengan alat pemantau. Beberapa perubahan kecil yang bisa dikerjakan hari ini:') +
        ul('Minta gudang menelepon kalau pesanan pukul empat kurang dari separuh biasanya.',
          'Ganti tulisan “terkirim” menjadi “diterima gudang” yang baru muncul setelah benar-benar diterima.',
          'Cantumkan satu nomor yang bisa dihubungi di layar yang paling sering dibuka.',
          'Kirim pesan otomatis ke dirimu sendiri kalau tidak ada pesanan selama beberapa jam pada waktu yang biasanya ramai.') +
        anatomy('Menulis targetmu', 'Satu kalimat, bisa diuji.',
          ['Kalau pesanan berhenti,', 'Kejadian yang spesifik.'],
          ['aku yang tahu lebih dulu,', 'Perubahan tentang siapa.'],
          ['sebelum truk berangkat pukul lima.', 'Batas waktu yang ditentukan oleh akibatnya.']) +
        p('Batas waktunya datang dari dunia pemakai, dari jam berapa kabar itu masih berguna. Untuk toko roti, tahu pukul lima menyelamatkan pagi itu. Tahu pukul tujuh hanya menghasilkan permintaan maaf.',
          'Kamu mungkin tidak akan pernah mencapai keadaan selalu tahu lebih dulu. Tidak apa-apa. Untuk aplikasi yang berarti bagi orang lain, cukup pastikan jawabannya bergeser sedikit setiap kali pertanyaan ini kamu ajukan lagi.') },
    ],
  },
];
