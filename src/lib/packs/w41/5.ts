import { p, ul, ol, b, c, pre, quote, table, vs, checks, chat, story, receipt, fig, row, node, arr, iceberg, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w41-25-berkas-data-berantakan',
    title: 'Satu Berkas Bernama “Data Berantakan”',
    excerpt: 'Dua belas orang rekaan yang sengaja merepotkan bisa menunjukkan kerusakan sebelum pengguna menemukannya. Lihat manfaat, harga, dan batas kesepakatannya.',
    tags: ['Data uji', 'Kerja tim'],
    lead: 'Desainer menggambar dengan satu contoh, programmer mencoba dengan contoh lain, dan pengguna datang membawa contoh ketiga. Satu berkas kecil bisa mempertemukan ketiganya lebih awal.',
    sections: [
      { id: 'isi', title: 'Dua belas orang yang tidak pernah ada', body:
        p('Berkasnya sederhana. Dua belas baris berisi anggota rekaan sebuah pusat kebugaran. Ada yang tanpa foto. Ada yang namanya hanya “Sri”. Ada yang paketnya bernama “Keluarga Hemat Akhir Pekan dengan Kelas Renang Anak”. Ada yang nomor teleponnya kosong, dan ada yang baru mendaftar pagi ini sehingga hampir semua kolomnya belum terisi.',
          'Tidak satu pun dari mereka nyata. Yang ditiru hanya bentuknya: panjangnya, kosongnya, tanda bacanya. Setiap baris ada di sana karena satu alasan, dan alasannya ditulis di kolom terakhir supaya tidak ada yang merapikannya kelak.',
          'Nama berkasnya “data berantakan”. Pilihan nama itu membantu. Orang yang membukanya langsung tahu bahwa kejanggalannya disengaja.') },
      { id: 'dua-meja', title: 'Dipakai di dua meja', body:
        p('Nilai berkas ini muncul ketika dipakai oleh lebih dari satu peran. Desainer menyalin barisnya ke gambar. Kamu memuatnya saat menjalankan aplikasi. Ketika nama paket sepanjang delapan kata merusak kartu anggota, kalian berdua melihatnya di hari yang sama, dengan contoh yang sama.',
          'Percakapannya jadi pendek. “Baris tujuh rusak di layarku.” “Di gambarku juga, sebentar.” Tidak perlu ada perdebatan tentang apakah data seperti itu mungkin terjadi, karena kalian sudah menyepakatinya saat menyusun berkas.') },
      { id: 'keputusan', title: 'Keputusan yang lahir darinya', body:
        p('Misalkan halaman profil anggota dicoba dengan dua belas baris itu. Beberapa aturan akan muncul dengan sendirinya:') +
        table(['Yang ditemukan', 'Yang disepakati'],
          ['Nama lebih dari satu baris', 'Boleh turun, isi di bawahnya ikut terdorong'],
          ['Tidak ada foto', 'Lingkaran berisi huruf depan nama'],
          ['Kolom pelengkap kosong', 'Disembunyikan beserta labelnya'],
          ['Nomor telepon kosong', 'Tampil sebagai “Belum diisi”'],
          ['Nama lebih dari empat baris', 'Dibiarkan, sampai benar-benar ada orangnya']) +
        p('Baris ketiga dan keempat memperlakukan kekosongan dengan cara berbeda, dan itu disengaja. Tanpa nama panggilan, tidak ada yang terganggu. Tanpa nomor telepon, petugas tidak bisa menghubungi anggota saat kelas dibatalkan, jadi kekosongannya perlu terlihat agar ada yang melengkapi.') },
      { id: 'harga', title: 'Harganya terasa', body:
        p('Akan lebih enak kalau cara ini gratis. Kenyataannya, kerja di depan bertambah.') +
        receipt('Struk: mencoba dengan data berantakan', 'Contoh untuk satu halaman yang tadinya dianggap selesai dalam dua hari.', 'lebih lama di awal, lebih tenang sesudahnya',
          ['Menyusun berkas pertama kali', 'satu jam'],
          ['Menggambar keadaan tambahan', 'empat gambar, dulu satu'],
          ['Mengerjakan ulang halamannya', 'tiga hari'],
          ['Menjelaskan contoh aneh di rapat', 'beberapa menit'],
          ['Halaman berikutnya', 'berkasnya sudah ada']) +
        p('Gambar yang dibawa ke rapat juga tidak secantik dulu. Itu pengorbanan yang nyata bagi desainer, karena gambarnya sering menjadi satu-satunya hasil kerja yang dilihat orang lain. Kamu bisa membantu dengan ikut menjelaskan alasannya.',
          'Yang kamu dapat sebagai gantinya adalah pilihan tentang kapan pekerjaan itu dilakukan. Tiga hari pada pekan ini, atau jumlah yang mungkin sama ditambah keluhan pelanggan pada bulan depan.') },
      { id: 'lepas', title: 'Melepas sesuatu dengan sadar', body:
        p('Lihat lagi baris terakhir pada tabel keputusan. Nama lebih dari empat baris tetap terlihat janggal, dan kalian memilih membiarkannya. Ini berbeda dari lupa. Kalian sudah melihatnya, menimbang harganya, lalu memutuskan bahwa saat ini belum layak dikerjakan.',
          'Tulis keputusan itu di berkas yang sama. ' + b('Hal yang dilepas dengan catatan bisa diambil lagi.') + ' Kalau suatu hari ada anggota dengan nama sepanjang itu, orang yang menerima laporannya tahu bahwa kasusnya pernah dipikirkan, dan tahu dari mana mulai.') },
      { id: 'hidup', title: 'Menjaganya tetap kecil dan hidup', body:
        p('Godaan berikutnya adalah menambah baris sampai ratusan. Tahan. Dua belas baris masih bisa dilihat dalam satu layar dan diingat orang. Kalau ada bentuk baru yang ditemukan di lapangan, tambahkan satu, lalu periksa apakah ada baris lama yang sudah terwakili.',
          'Berkas ini juga tidak menguji semuanya. Untuk mencari tahu apakah daftar masih lancar dengan seratus ribu anggota, kamu butuh data yang banyak dan boleh membosankan. Data berantakan menjawab pertanyaan yang lain: apakah layar ini tetap ramah kepada orang yang datanya tidak rapi.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w41-26-contohnya-kok-nama-aneh',
    title: '“Kenapa Contohnya Pakai Nama yang Aneh?”',
    excerpt: 'Rancangan jujur sering kalah cantik di rapat. Kenali momen ketika semua orang ingin contoh rapi kembali, dan siapkan jawaban yang tenang untuk itu.',
    tags: ['Rapat', 'Desain'],
    lead: 'Layar proyektor menampilkan kartu tanpa foto dengan nama empat kata dan jabatan dua baris. Ruangan hening sebentar, lalu seseorang bilang versi yang dulu lebih bagus.',
    sections: [
      { id: 'hening', title: 'Isi dari hening itu', body:
        p('Peserta rapat datang untuk melihat kemajuan. Pekan lalu mereka melihat kartu pegawai yang indah dengan wajah tersenyum. Sekarang kartunya penuh teks dan lingkaran berhuruf. Dari kursi mereka, rancangannya mundur.',
          'Pertanyaan “kenapa namanya aneh?” biasanya tulus. Orang itu mengira contohnya salah pilih, seperti salah memasang foto di undangan. Ia belum tahu bahwa contoh itu dipilih karena sulit.',
          'Bagi desainer, ini saat yang genting. Mengganti contohnya kembali hanya butuh satu menit dan semua orang akan senang. Godaannya besar, terutama kalau ia merasa sendirian di depan ruangan.') },
      { id: 'taruhan', title: 'Yang dipertaruhkan dalam satu menit', body:
        p('Kalau contoh rapi kembali dipasang, rapat akan menyetujui gambar rapi. Nama panjang akan kembali menjadi urusan belakangan, dan urusan belakangan itu mendarat di mejamu ketika kodenya sudah berjalan.',
          'Ada juga akibat yang lebih halus. Desainer belajar bahwa memperlihatkan kenyataan membuat rapatnya berat. Lain kali ia akan memilih contoh cantik sejak awal, dan tidak seorang pun di ruangan itu akan tahu apa yang tidak mereka lihat.') },
      { id: 'jawab', title: 'Jawaban yang cukup satu tarikan napas', body:
        chat('Di ruang rapat', 'Jawaban pendek, lalu bukti, lalu kembali ke keputusan yang dibutuhkan.',
          { who: 'Peserta', text: 'Kenapa contohnya pakai nama yang aneh? Yang dulu lebih bagus.' },
          { who: 'Desainer', text: 'Karena nama seperti itu ada. Kalau layarnya sanggup menampung yang ini, yang pendek pasti aman.' },
          { who: 'Programmer', text: 'Aku tambah sedikit: versi lama rusak di uji coba kemarin. Ini potretnya.', me: true },
          { who: 'Peserta', text: 'Oh, sampai menabrak begitu. Yang pendek jadinya seperti apa?' }) +
        p('Pertanyaan terakhir layak diantisipasi. Siapkan kedua versi berdampingan: satu orang dengan data rapi, satu orang dengan data sulit. Ruangan melihat bahwa layarnya tetap cantik untuk yang pertama dan tetap terbaca untuk yang kedua. Kegelisahan mereka biasanya reda di sana.') },
      { id: 'peran', title: 'Sepuluh menit pertama, dari kursimu', body:
        story('Yang bisa kamu lakukan sebagai programmer', 'Kamu tidak perlu memimpin. Cukup pastikan desainernya tidak menjelaskan sendirian.',
          { at: 'Sebelum', title: 'Simpan satu potret kerusakan', text: 'Dari uji coba, dengan nama rekaan.' },
          { at: 'Menit 0–2', title: 'Biarkan desainer menjawab dulu', text: 'Ini rancangannya. Menyela membuatnya tampak perlu dibela.' },
          { at: 'Menit 2–4', title: 'Tambahkan bukti', text: 'Satu kalimat dan satu gambar dari sisi data.', mood: 'up' },
          { at: 'Menit 4–7', title: 'Kembalikan ke keputusan', text: '“Yang perlu kita pilih hari ini: nama turun baris atau tidak.”', tag: 'arah rapat' },
          { at: 'Menit 7–10', title: 'Catat dua-duanya', text: 'Yang disetujui, beserta contoh sulit yang dipakai.', mood: 'up' }) +
        p('Langkah pertama terjadi sebelum rapat, dan paling menentukan. Tanpa potret, kalian hanya punya pendapat tentang nama panjang melawan pendapat tentang keindahan.') },
      { id: 'hormat', title: 'Jangan menjadikan contohnya lelucon', body:
        p('Kata “aneh” perlu ditangani dengan lembut. Nama panjang, nama satu kata, atau nama dari daerah lain adalah nama biasa bagi pemiliknya. Bisa jadi ada orang di ruangan itu yang namanya serupa dan sudah lelah mendengarnya ditertawakan.',
          'Kamu tidak perlu menegur siapa pun. Cukup pakai kata lain dalam kalimatmu sendiri: “nama yang panjang”, “data yang belum lengkap”. Orang cenderung mengikuti kata yang dipakai pembicara berikutnya. Dan hindari membuat contoh yang sengaja konyol, karena contoh konyol mengundang orang menganggap masalahnya juga tidak serius.') },
      { id: 'kecuali', title: 'Kapan contoh rapi memang tepat', body:
        p('Untuk halaman yang memperkenalkan produk kepada calon pembeli, atau poster di pintu masuk, contoh yang rapi sah saja. Orang melihatnya untuk menangkap kesan, dan tidak ada yang akan mengisi datanya di sana.',
          'Rapat yang membahas arah besar juga boleh memakai gambar bersih agar perhatian tidak pecah. Sebutkan saja bahwa keadaan sulit akan menyusul, dan benar-benar perlihatkan pada pertemuan berikutnya.') +
        quote('“Hari ini kita pilih arahnya dulu, jadi contohnya sengaja sederhana. Pekan depan kami bawa versi dengan data yang sulit.”') +
        p('Selain dua keadaan itu, biarkan contohnya jujur. Ruangan yang hening sebentar hari ini lebih murah daripada pegawai yang diam-diam menerima kartu dengan nama terpotong.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w41-27-satu-berkas-dua-meja',
    title: 'Satu Contoh yang Sama di Meja Desainer dan Programmer',
    excerpt: 'Kalau tiap meja memakai contoh berbeda, tiap meja melihat masalah berbeda. Pahami kenapa acuan bersama memendekkan percakapan, dan di mana batasnya.',
    tags: ['Data uji', 'Cara berpikir'],
    lead: '“Di tempatku baik-baik saja.” Kalimat itu sering benar. Hanya saja, tempatmu dan tempat rekanmu berisi data yang berbeda, jadi kalian sedang membicarakan dua layar.',
    sections: [
      { id: 'dua', title: 'Dua contoh, dua kenyataan', body:
        p('Bayangkan layar pesanan restoran untuk dapur. Desainer memakai “Ayam Bakar, 2 porsi”. Kamu memakai data percobaanmu sendiri, “tes 1” sampai “tes 5”. Di gambar, semuanya anggun. Di layarmu, semuanya pendek dan rapi juga, meski dengan alasan lain.',
          'Lalu juru masak menerima “Ayam Bakar Madu Tanpa Kulit Tidak Pedas Saus Dipisah, 12 porsi” dan angka porsinya hilang. Desainer membuka gambarnya: tidak ada masalah. Kamu membuka aplikasimu: tidak ada masalah. Dua pemeriksaan dilakukan dengan jujur, dan keduanya tidak menyentuh kejadiannya.') },
      { id: 'prinsip', title: 'Acuan bersama menghapus satu lapis perdebatan', body:
        p('Prinsipnya: ' + b('orang baru bisa membahas masalah yang sama setelah melihat contoh yang sama.') + ' Sebelum itu, sebagian besar percakapan habis untuk membuktikan bahwa masalahnya ada.') +
        fig('Satu berkas di antara dua meja', 'Setiap perubahan pada berkas langsung terasa di kedua sisi.',
          row(node('Meja desainer', 'Baris disalin ke gambar'), arr(), node('Berkas bersama', 'Selusin baris yang merepotkan', true), arr(), node('Meja programmer', 'Baris dimuat ke aplikasi'))) +
        p('Ada tiga hal yang berubah begitu berkasnya dipakai berdua. Kerusakan muncul di gambar sebelum muncul di kode. Rujukannya jadi pendek, cukup “baris lima”. Dan ketika keduanya sudah baik untuk semua baris, kalian punya arti “selesai” yang bisa diperiksa bersama.') },
      { id: 'sedikit', title: 'Mengapa sedikit lebih baik daripada banyak', body:
        p('Seribu baris data acak terdengar lebih meyakinkan. Masalahnya, kebanyakan alat pembuat data menghasilkan nama yang mirip: dua kata, panjang sedang, semua kolom terisi. Seribu baris seperti itu menguji satu keadaan sebanyak seribu kali.') +
        vs('Dua macam data contoh', 'Seribu baris acak', 'Selusin baris sengaja',
          ['Bentuknya hampir seragam', 'Setiap baris punya bentuk berbeda'],
          ['Tidak ada yang membacanya', 'Bisa dihafal satu tim'],
          ['Berguna mengukur kecepatan', 'Berguna menguji tampilan'],
          ['Rusaknya sulit dirujuk', '“Baris lima rusak”']) +
        p('Selusin baris juga bisa disalin tangan ke dalam gambar. Ini syarat praktis yang sering terlupa. Kalau berkasnya terlalu besar untuk dipakai desainer, ia kembali menjadi milik satu meja.') },
      { id: 'percetakan', title: 'Lembar uji di percetakan', body:
        p('Percetakan biasa memakai lembar uji berisi deretan warna, garis tipis, huruf kecil, dan foto kulit. Lembar itu tidak indah dan tidak dijual. Gunanya membuat kesulitan muncul sebelum ribuan lembar dicetak.',
          'Perancang dan operator mesin merujuk lembar yang sama. Kalau hurufnya pecah di lembar uji, tidak ada yang bertanya apakah pesanan pelanggan memang butuh huruf sekecil itu. Mereka langsung membahas tinta dan kertasnya.',
          'Tukang kue melakukan hal serupa dengan satu loyang percobaan di oven yang baru dibeli. Satu loyang itu mewakili puluhan loyang berikutnya, asal adonannya tidak dipilih yang paling mudah matang.') },
      { id: 'jaga', title: 'Menjaga berkasnya tetap satu', body:
        p('Berkas bersama mudah pecah menjadi dua. Desainer menyalin isinya pada bulan pertama, kamu memperbaruinya pada bulan ketiga, dan sejak itu kalian kembali memakai contoh berbeda tanpa menyadarinya. Beberapa kebiasaan kecil mencegahnya:') +
        ul('Simpan di satu tempat yang bisa dibuka keduanya, lalu tautkan. Hindari mengirim salinan.',
          'Beri nomor tetap pada setiap baris. Baris baru ditambahkan di bawah, nomor lama tidak digeser.',
          'Tulis alasan setiap baris, supaya tidak ada yang “membetulkan” nama satu kata menjadi dua.',
          'Sebutkan di percakapan ketika ada baris baru, disertai potret layar yang memicunya.') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti', body:
        p('Berkas yang sama juga membuat kalian buta pada hal yang sama. Kalau tidak ada baris dengan tulisan Arab atau emoji, keduanya akan yakin bahwa layarnya aman sampai seorang pelanggan mengetiknya. Karena itu berkas ini perlu masukan dari luar: petugas lapangan, penguji, dan laporan pengguna.',
          'Ia juga tidak berlaku untuk pertanyaan yang memang berbeda. Desainer yang sedang memilih gaya ilustrasi tidak terbantu oleh nama dua puluh huruf, dan kamu yang sedang mengukur kecepatan pencarian butuh data berlimpah.',
          'Pakailah saat kalian berdua ingin tahu hal yang sama: apakah layar ini kuat menampung orang-orangnya. Untuk pertanyaan itu, satu contoh yang disepakati lebih berharga daripada dua contoh yang masing-masing meyakinkan.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w41-28-pakai-saja-data-asli',
    title: 'Mitos: Pakai Saja Data Asli untuk Mencoba Tampilan',
    excerpt: 'Data asli memang paling jujur berantakannya, tetapi isinya orang sungguhan. Tiru bentuknya, tinggalkan orangnya, dan kerusakan tampilannya tetap ketahuan.',
    tags: ['Privasi', 'Data uji'],
    lead: 'Satu perintah salin, dan dalam semenit kamu punya ribuan contoh nyata. Dalam semenit yang sama, nama, nomor telepon, dan foto ribuan orang pindah ke tempat yang tidak pernah mereka setujui.',
    sections: [
      { id: 'menarik', title: 'Kenapa terasa seperti jalan terbaik', body:
        p('Usul ini datang dari niat yang benar. Kamu sudah tahu bahwa contoh rapi menipu, dan data asli berisi semua kejanggalan yang tidak akan terpikir olehmu: nama dengan tanda kurung, alamat berisi petunjuk arah, nomor telepon diawali keterangan “WA”.',
          'Selain itu datanya sudah ada. Tidak perlu mengarang, tidak perlu berdiskusi. Kalau tujuannya hanya melihat tampilan sebentar lalu menutupnya, apa bahayanya?') },
      { id: 'jejak', title: 'Data yang disalin tidak ikut ditutup', body:
        p('Ambil contoh aplikasi pencatatan pasien. Kamu mengambil lima puluh baris untuk mencoba tampilan kartu. Coba telusuri ke mana saja baris itu pergi setelahnya.') +
        iceberg('“Cuma sebentar untuk coba tampilan”', 'Setiap tempat di bawah garis air punya aturan akses yang lebih longgar daripada sistem aslinya.', 'Kartu pasien di layar laptopmu',
          'Berkas salinan di folder unduhan', 'Tangkapan layar di grup kerja', 'Gambar rancangan yang dibagikan lewat tautan', 'Cadangan otomatis laptop', 'Presentasi untuk pihak luar') +
        p('Sistem aslinya dijaga: ada kata sandi, ada catatan siapa yang membuka. Salinannya tidak. Laptop bisa hilang, tautan bisa diteruskan, dan tangkapan layar tetap ada di HP orang yang sudah keluar dari perusahaan.',
          'Pemilik datanya tidak tahu semua itu terjadi. Ia memberikan nomor telepon supaya dihubungi klinik, dan tidak pernah membayangkan namanya terpampang di gambar rancangan. Di Indonesia, data semacam ini juga dilindungi Undang-Undang Pelindungan Data Pribadi, dan catatan kesehatan termasuk jenis yang perlakuannya lebih ketat.') },
      { id: 'tiru', title: 'Yang kamu butuhkan hanya bentuknya', body:
        p('Tampilan tidak peduli siapa orangnya. Kotak nama rusak karena panjang dan letak spasinya. Jadi ' + b('tiru bentuknya, tinggalkan orangnya') + '.') +
        table(['Yang ditiru', 'Contoh isi karangan'],
          ['Panjang dan jumlah kata', 'Nama lima kata dengan panjang serupa'],
          ['Tanda baca', 'Gelar dengan titik dan koma, nama dengan petik'],
          ['Kekosongan', 'Tanpa foto, nomor telepon tidak diisi'],
          ['Kebiasaan pengetikan', 'Huruf besar semua, spasi ganda'],
          ['Isian yang salah tempat', 'Keterangan “rumah belakang” di kolom nomor']) +
        p('Untuk mengetahui bentuk apa saja yang ada, mintalah ringkasannya: panjang terbesar, jumlah yang kosong, tanda baca yang muncul. Permintaan itu bisa dijalankan oleh orang yang memang berwenang membuka datanya, dan yang keluar hanya angka.') },
      { id: 'samar', title: 'Menyamarkan tidak semudah menutup nama', body:
        p('Jalan tengah yang sering diusulkan adalah memakai data asli dengan namanya diganti. Hati-hati, orang bisa dikenali dari gabungan hal lain. Tanggal lahir, kecamatan, dan jenis penyakit langka bersama-sama dapat menunjuk satu orang, walau namanya sudah menjadi “Pasien 17”.',
          'Mengaburkan tangkapan layar juga sering luput. Nama di judul dikaburkan, sementara alamat surel di pojok masih terbaca. Untuk urusan tampilan, mengarang dari nol lebih cepat dan lebih aman daripada menyamarkan dengan benar.') +
        ul('Jangan mengacak nama dari daftar pegawai atau pelanggan. Potongan nama asli tetap bisa dikenali.',
          'Pakai domain contoh seperti example.com untuk alamat surel, supaya tidak ada surel yang terkirim ke orang sungguhan.',
          'Pakai gambar pengganti untuk foto, jangan wajah rekan kerja tanpa izinnya.') },
      { id: 'terlanjur', title: 'Kalau sudah telanjur tersalin', body:
        p('Mungkin kamu teringat satu gambar atau berkas. Bertindaklah hari ini, tanpa menunggu ada yang bertanya. Hapus salinannya, tarik tautannya, ganti isi gambarnya dengan data karangan, lalu beri tahu orang yang bertanggung jawab atas keamanan data.') +
        quote('“Aku menemukan data pasien asli di gambar rancangan lama, 12 baris, bisa dibuka lewat tautan. Tautannya sudah kututup dan isinya kuganti. Boleh dicek apakah ada langkah lain yang perlu?”') +
        p('Laporan seperti ini terasa berat untuk dikirim. Menghapus diam-diam terasa lebih mudah, tetapi orang yang berwenang jadi tidak bisa menilai apakah datanya sempat terlihat pihak lain.') },
      { id: 'benar', title: 'Saat data asli memang diperlukan', body:
        p('Ada pekerjaan yang tidak bisa mengandalkan karangan. Memindahkan data lama ke sistem baru, menelusuri satu catatan yang rusak, atau mencocokkan laporan keuangan membutuhkan data sebenarnya. Pekerjaan itu dilakukan di lingkungan yang dijaga, oleh orang yang diberi akses, dengan catatan, dan datanya dihapus sesudahnya.',
          'Perbedaannya ada pada kebutuhan. Memindahkan data membutuhkan isinya. Mencoba tampilan hanya membutuhkan bentuknya. Kalau pekerjaanmu termasuk yang kedua, ribuan orang itu tidak perlu ikut, dan layarmu akan rusak dengan cara yang sama persis.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w41-29-resep-data-berantakan',
    title: 'Resep Data Berantakan: Enam Baris untuk Memulai',
    excerpt: 'Susun berkas orang rekaan bersama desainermu, lengkap dengan alasan tiap baris. Contohnya direktori guru sekolah, siap disalin lalu disesuaikan.',
    tags: ['Data uji', 'Pengujian'],
    lead: 'Bahan utamanya enam bentuk, takarannya satu baris masing-masing, dan waktu pembuatannya kurang dari satu jam. Yang membuat resep ini berhasil adalah kesediaan memakainya setiap kali ada layar baru.',
    sections: [
      { id: 'bahan', title: 'Enam bahan dasar', body:
        p('Kita buat berkas untuk direktori guru di situs sekolah. Kolomnya nama, mata pelajaran, foto, surel, dan jam konsultasi. Setiap baris dipilih karena menekan satu titik lemah.') +
        table(['No', 'Bentuk', 'Yang ditekan'],
          ['1', 'Nama satu kata', 'Kode yang mengharapkan nama belakang'],
          ['2', 'Nama lima kata', 'Lebar dan tinggi kotak'],
          ['3', 'Gelar, titik, koma, tanda petik', 'Pemotongan teks dan pengurutan'],
          ['4', 'Tanpa foto', 'Gambar pengganti'],
          ['5', 'Mata pelajaran sepanjang satu kalimat', 'Bagian di samping dan di bawahnya'],
          ['6', 'Hanya nama yang terisi', 'Label tanpa isi']) +
        p('Jangan menggabungkan semuanya dalam satu baris. Kalau guru bernama lima kata itu juga tanpa foto dan tanpa surel, kamu tidak tahu mana penyebab kerusakannya. Satu baris, satu kesulitan.') },
      { id: 'tulis', title: 'Menuliskannya', body:
        p('Pakai bentuk yang bisa dibuka kedua pihak. Lembar kerja biasa sudah cukup, dan dari sana kamu bisa mengubahnya menjadi JSON untuk aplikasi:') +
        pre('[\n  { "no": 1, "nama": "Sri",\n    "mapel": "IPA", "alasan": "satu kata" },\n  { "no": 2,\n    "nama": "Maria Magdalena Kusumaningtyas Wijayanti Putri",\n    "mapel": "Seni", "alasan": "lima kata" },\n  { "no": 3,\n    "nama": "Dr. Hj. Nur\'aini, S.Pd., M.Si.",\n    "mapel": "Biologi", "alasan": "gelar dan petik" },\n  { "no": 6, "nama": "Yusuf",\n    "mapel": null, "alasan": "hanya nama" }\n]') +
        p('Kolom ' + c('alasan') + ' tidak ditampilkan di layar. Ia melindungi berkas ini dari orang baik hati yang ingin merapikannya. Pastikan juga semua nama karangan, dan alamat surelnya memakai domain contoh.') },
      { id: 'masak', title: 'Memakainya pada satu layar', body:
        ol('Desainer menempelkan baris 2 dan baris 6 ke gambarnya. Dua ini mewakili ujung penuh dan ujung kosong.',
          'Kamu memuat keenamnya di aplikasi, lalu membuka halaman direktori di layar HP kecil.',
          'Potret, lalu tandai nomor baris yang rusak.',
          'Kalian memutuskan aturan untuk setiap kerusakan, bukan untuk setiap orang.',
          'Perbaiki, muat ulang, dan periksa keenamnya sekali lagi.') +
        p('Pada direktori guru, misalkan baris 3 membuat urutan abjadnya kacau. Semua guru bergelar terkumpul di huruf D karena “Dr.” ikut diurutkan. Tidak ada teks yang terpotong, layarnya tampak rapi, tetapi orang tua tidak menemukan nama yang ia cari. Kejutan semacam ini sulit terlihat dengan contoh yang bersih.') },
      { id: 'jawab', title: 'Contoh hasil akhirnya', body:
        vs('Direktori guru setelah satu putaran', 'Yang ditemukan', 'Aturan yang dipilih',
          ['Baris 1: sapaan “Halo, ” tanpa nama', 'Sapaan memakai nama lengkap'],
          ['Baris 2: surel tertimpa nama', 'Nama turun baris, surel ikut turun'],
          ['Baris 3: terkumpul di huruf D', 'Urutkan memakai nama tanpa gelar'],
          ['Baris 4: ikon gambar rusak', 'Huruf depan nama'],
          ['Baris 6: “Jam konsultasi:” kosong', 'Tulis “Hubungi tata usaha”']) +
        p('Perhatikan aturan terakhir. Karena desainernya melihat baris 6 sejak awal, kekosongannya berubah menjadi petunjuk yang berguna bagi orang tua murid.') },
      { id: 'tambah', title: 'Menambah baris dari kejadian nyata', body:
        p('Setiap kali ada laporan layar rusak, tanyakan apakah enam baris itu sudah mewakilinya. Kalau belum, tambahkan satu dengan isi karangan. Beberapa bentuk yang sering menyusul: kata panjang tanpa spasi, emoji di dalam nama, tulisan dari kanan ke kiri, angka sangat besar, dan tanggal yang belum ditentukan.') +
        checks('Sebelum meminta siapa pun mencoba layar baru',
          'Semua baris sudah dimuat dan dilihat di HP kecil.',
          'Desainer memakai baris dari berkas yang sama, bukan salinan lama.',
          'Setiap baris punya nomor dan alasan.',
          'Tidak ada nama, nomor, surel, atau foto orang sungguhan.',
          'Kerusakan yang sengaja dibiarkan sudah dicatat.') },
      { id: 'takar', title: 'Menakar supaya tetap dipakai', body:
        p('Resep ini gagal dengan satu cara yang umum: berkasnya dibuat dengan semangat, lalu tidak pernah dimuat lagi. Kurangi hambatannya. Jadikan ia data bawaan saat aplikasi dijalankan di laptop, sehingga kamu harus berusaha kalau ingin melihat contoh yang rapi.',
          'Untuk layar tanpa data orang, ganti bahannya. Halaman stok gudang butuh nama barang panjang, jumlah nol, dan satuan yang aneh. Bentuk kesulitannya sama: terlalu banyak, terlalu sedikit, tidak ada, dan tidak terduga.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w41-30-data-paling-merepotkan',
    title: 'Data Seperti Apa yang Paling Merepotkan Tampilanmu?',
    excerpt: 'Nama berisi tanda titik, alamat sehalaman, lahir di masa depan. Pilih satu bentuk data yang pernah menyulitkanmu dan nilai lagi caramu menanggapinya.',
    tags: ['Data', 'Refleksi'],
    lead: 'Setiap aplikasi yang cukup lama dipakai punya satu data legendaris, yang diceritakan ulang kepada anggota tim baru. Milikmu seperti apa? Ingat bentuknya saja, orangnya biarkan tetap rahasia.',
    sections: [
      { id: 'bentuk', title: 'Mulai dari bentuknya', body:
        p('Tuliskan satu bentuk data yang pernah merusak layarmu. Deskripsikan tanpa menyebut isi aslinya, misalnya “alamat 400 huruf tanpa koma”. Lalu tanyakan: apa yang sedang diusahakan orang yang mengetiknya?') +
        table(['Bentuknya', 'Kemungkinan maksud orangnya'],
          ['Nama hanya tanda titik', 'Tidak ingin memberi nama, atau kolomnya terpaksa diisi'],
          ['Alamat sepanjang satu halaman', 'Kurir pernah tersesat, jadi ia menjelaskan jalannya'],
          ['Lahir di masa depan', 'Pemilih tanggalnya mulai dari tahun ini'],
          ['Tiga nomor telepon di satu kolom', 'Nomor pertama sering mati'],
          ['Catatan “JANGAN DIBEL, ADA BAYI”', 'Tidak ada tempat lain untuk menuliskannya']) +
        p('Kolom kanan hanya dugaan, dan sering kali cukup untuk mengubah perasaanmu. Data yang tampak ngawur ternyata berisi orang yang sedang berusaha dimengerti oleh sebuah kotak.') },
      { id: 'tanggap', title: 'Bagaimana kalian menanggapinya waktu itu?', body:
        p('Biasanya ada tiga jalan. Tandai yang dulu kalian pilih:') +
        ul(b('Tampilannya menyesuaikan.') + ' Teks panjang diberi tempat, yang kosong diberi penjelasan. Harganya dibayar oleh tim sekali saja.',
          b('Isiannya dibatasi.') + ' Kolom diberi batas huruf atau aturan format. Harganya dibayar oleh setiap orang yang datanya tidak cocok.',
          b('Dibiarkan.') + ' Hanya terjadi sekali, jadi tidak disentuh. Harganya dibayar oleh satu orang itu, dan mungkin tidak ada yang berikutnya.') +
        p('Ketiganya bisa tepat. Yang ingin kamu ketahui adalah apakah dulu kalian memilih, atau sekadar mengambil yang tercepat.') },
      { id: 'peta', title: 'Apakah pilihannya masih cocok?', body:
        quad('Mencocokkan tanggapan dengan datanya', 'Kotak yang disorot sering salah ditangani: datanya wajar, tetapi orangnya yang dibatasi.',
          ['Jarang terjadi', 'Sering terjadi'], ['Datanya masuk akal', 'Datanya mustahil'],
          [['Beri jalan', 'Cukup terbaca, boleh kurang cantik'], ['Tampilan mengalah', 'Alamat panjang, nama satu kata'], ['Betulkan satu', 'Lahir tahun 2090'], ['Cegah saat diisi', 'Tanggal masa depan berulang kali']], 1) +
        p('Letakkan contohmu. Kalau datanya masuk akal dan sering terjadi, tetapi waktu itu kalian memasang batas huruf, ada orang yang selama ini memotong alamatnya sendiri. Kalau datanya mustahil dan terus berulang, periksa isiannya, karena mungkin formulirnya yang mendorong orang salah.') },
      { id: 'telusur', title: 'Pertanyaan yang lebih dalam', body:
        ol('Siapa yang pertama kali menemukannya: kamu, penguji, atau penggunanya sendiri?',
          'Berapa lama data itu sudah ada sebelum ditemukan?',
          'Apakah kerusakannya hanya di satu layar? Bagaimana dengan struk, surel, dan laporan yang memuat data yang sama?',
          'Kalau aplikasinya ditulis ulang besok, apakah ada catatan yang mencegah kejadian ini terulang?') +
        p('Jawaban nomor tiga sering membuka pekerjaan yang tertinggal. Layarnya sudah dibetulkan, sementara label pengiriman masih memotong alamat di huruf ke-60 dan kurirnya menelepon setiap kali.',
          'Jawaban nomor empat biasanya “tidak ada”. Pengetahuan itu tinggal di kepala dua atau tiga orang, dan ikut pergi bersama mereka.') },
      { id: 'pola', title: 'Yang diceritakan pilihanmu', body:
        story('Tiga kecenderungan dan penyeimbangnya', 'Kenali yang paling mirip dengan timmu, lalu coba satu penyeimbang.',
          { at: 'Pembatas', title: 'Kolom selalu diberi aturan baru', text: 'Coba longgarkan satu, lalu lihat apakah tampilannya sanggup.' },
          { at: 'Penampung', title: 'Semua bentuk selalu diterima', text: 'Coba cegah satu yang jelas mustahil, dengan pesan yang ramah.' },
          { at: 'Penunda', title: '“Hanya sekali kok”', text: 'Coba hitung. Mungkin sudah bukan sekali lagi.' }) +
        p('Tidak ada kecenderungan yang selalu benar. Toko bunga boleh menerima catatan pengiriman sebebas mungkin. Sistem dosis obat perlu menolak angka yang tidak masuk akal, walau orang yang mengetiknya sedang terburu-buru.') },
      { id: 'langkah', title: 'Ubah legenda menjadi contoh uji', body:
        p('Ambil bentuk data yang kamu tulis di awal, isi dengan karangan, dan simpan di tempat timmu menaruh data percobaan. Beri satu kalimat alasan: “pernah menutup tombol Kirim di halaman alamat”.',
          'Lalu buka tiga tempat yang menampilkan data itu selain layar pertamanya. Cukup lihat, belum perlu membetulkan. Kalau semuanya baik, ceritanya boleh tetap menjadi hiburan untuk anggota baru. Kalau ada yang rusak, kamu baru saja menemukannya sebelum orang berikutnya mengetik alamat sepanjang satu halaman dengan harapan kurirnya tidak tersesat lagi.') },
    ],
  },
];
