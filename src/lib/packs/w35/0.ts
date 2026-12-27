import { p, ul, b, quote, table, vs, checks, story, screens, iceberg, cycle, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w35-prolog-tidak-diubah-tetapi-rusak',
    title: 'Tidak Diubah, tetapi Rusak',
    excerpt: 'Kodenya sama sejak sebelas bulan lalu, layarnya hijau, dan lantai gudangnya basah. Prolog tentang merawat aplikasi yang sudah dianggap beres.',
    tags: ['Perawatan', 'Keandalan'],
    lead: 'Ada aplikasi yang tidak pernah dibicarakan lagi karena sudah beres. Ia bekerja, orang memakainya, dan tim sudah pindah ke hal lain. Tulisan ini tentang apa yang terjadi padanya selagi tidak ada yang melihat.',
    sections: [
      { id: 'senin', title: 'Minus delapan belas, kata layarnya', body:
        p('Kamu merawat aplikasi pemantau suhu untuk gudang ikan beku. Senin pagi, sebuah foto masuk ke HP-mu. Di foto itu aplikasi menunjukkan minus delapan belas derajat, angka yang sempurna. Di belakang HP tersebut terlihat lantai yang basah.',
          'Pintu ruang dingin semalaman tidak rapat. Termometer tangan menunjukkan minus enam. Kamu membuka aplikasi sendiri dan melihat minus delapan belas juga. Setelah mencari cukup lama, kamu menemukan tulisan kecil di pojok: pembaruan terakhir Sabtu, 23.58.') +
        screens('Senin pagi, tiga sumber kabar', 'Hanya satu yang membuat orang bergerak.',
          { name: 'Aplikasi', state: 'ok', text: '−18 °C, semua normal' },
          { name: 'Alarm', state: 'empty', text: 'Tidak ada pemberitahuan' },
          { name: 'Lantai gudang', state: 'error', text: 'Basah. Suhu asli −6 °C' }) +
        p('Riwayat kodenya bersih. Perubahan terakhir hanya mengganti warna ikon, sebelas bulan yang lalu. Tidak ada rilis, tidak ada yang bekerja akhir pekan itu. Kamu punya aplikasi yang tidak diubah siapa pun dan tetap rusak.',
          'Dari foto itu kita akan berjalan melewati enam gagasan. Masing-masing punya artikel lanjutan, jadi baca saja dulu perjalanannya, lalu kembali ke bagian yang paling mirip dengan pekerjaanmu.') +
        story('Peta perjalanan', 'Dari satu foto sampai satu kebiasaan.',
          { at: '1', title: 'Laporan yang mengejutkan', text: 'Aplikasi yang didiamkan memajang data lama dengan tenang.', mood: 'down' },
          { at: '2', title: 'Tuduhan pertama', text: 'Kodenya sama, jadi alatnya yang disalahkan.', mood: 'down' },
          { at: '3', title: 'Dunia yang bergeser', text: 'Sertifikat, layanan, dan OS berjalan dengan jadwal sendiri.', tag: 'penyebab' },
          { at: '4', title: 'Selembar daftar', text: 'Semua yang harus tetap hidup, dan tandanya kalau mati.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Satu jam sebulan', text: 'Daftar berubah menjadi kebiasaan.', mood: 'up' },
          { at: '6', title: 'Biaya dari diam', text: 'Memilih mana yang dirawat, dibiarkan, atau ditutup.' }) },
      { id: 'tenang', title: 'Data lama yang tampak segar', body:
        p('Kerusakan di gudang itu sebenarnya ada dua. Data berhenti mengalir, dan aplikasinya tidak mengaku. Yang pertama adalah gangguan. Yang kedua adalah pilihan rancangan yang dulu terlihat masuk akal: tampilkan angka terakhir supaya layar tidak kosong saat sinyal buruk.',
          'Layar kosong akan membuat petugas curiga dan berjalan mengecek ruangan. Angka yang rapi membuatnya kembali bekerja. Itulah sebabnya data yang sudah tua perlu terlihat tua, dengan umur yang tertulis besar di dekat angkanya.',
          'Ada pelajaran lain yang lebih luas. Selama akhir pekan itu tidak ada keluhan sama sekali. Sepi laporan ternyata cocok dengan dua keadaan yang berlawanan, yaitu semuanya sehat atau semuanya sudah berhenti.') },
      { id: 'tuduh', title: '“Padahal tidak ada yang menyentuhnya”', body:
        p('Kalimat itu benar, dan ia mendorongmu ke arah yang salah. Karena kodenya sama, kamu menyuruh petugas memeriksa sensor. Baterai diganti, kotak dinyalakan ulang, kabel dirapikan. Satu jam habis, sementara petugas lain memindahkan ikan sambil membawa termometer.',
          'Yang membelokkan pencarian adalah jam. Tiga ruang dengan tiga sensor berhenti mengirim data pada malam yang sama, dalam selisih beberapa menit. Tiga baterai tidak mungkin sepakat habis bersama. Penyebabnya pasti berada di tempat yang dilewati ketiganya.') +
        fig('Rusak bersama, cari titik temunya', 'Memeriksa kotak di tengah menghemat tiga kali perjalanan ke ujung.',
          row(node('Tiga sensor', 'semuanya sehat'), arr('data'), node('Server penerima', 'dilewati semua', true), arr(), node('Aplikasi', 'menyimpan angka lama'))) +
        p('Orang yang memeriksa sensor itu tidak salah bekerja. Mereka mengikuti dugaan yang diberikan kepadanya. Karena itu, sebelum menyuruh siapa pun membongkar alat, tanyakan dulu jam berhenti dan siapa lagi yang terkena. Dua jawaban itu bisa menghemat satu jam tenaga orang lain pada pagi ketika tenaga mereka paling dibutuhkan.') },
      { id: 'geser', title: 'Tiga hal yang bergeser sendiri', body:
        p('Di server penerima itu jawabannya menunggu. Sertifikatnya, semacam kartu identitas yang bertanggal, habis masa berlakunya tepat pada pergantian hari. Sensor menolak tersambung, dan penolakan itu memang tugasnya.',
          'Setengah jam kemudian sertifikat baru terpasang dan data mengalir. Kamu hampir menutup laptop, lalu iseng menghangatkan sensor uji dengan telapak tangan. Angkanya naik melewati batas. Alarm di HP tetap diam.',
          'Ternyata HP kantor naik versi OS beberapa waktu lalu, dan sejak itu izin notifikasinya mati. Tidak ada yang tahu, karena suhu memang belum pernah naik. Saat memeriksa surel, kamu menemukan satu lagi: penyedia SMS cadangan akan menghentikan alamat lamanya bulan berikutnya.') +
        iceberg('Aplikasi yang “tidak berubah”', 'Riwayat kode hanya bercerita tentang bagian di atas air.', 'Kode, sama sejak sebelas bulan lalu',
          'Sertifikat yang habis tengah malam', 'Izin notifikasi setelah OS naik versi', 'Layanan SMS yang akan pindah alamat', 'Akun, domain, dan kartu yang membayar semuanya') +
        p('Tiga pergeseran, tiga jadwal, tidak satu pun melewati kodemu. Kerusakan yang pertama kali ketahuan hanyalah yang paling berisik.') },
      { id: 'daftar', title: 'Selembar kertas dengan sebelas baris', body:
        p('Keesokan harinya kamu tidak membuka editor kode. Kamu mengambil kertas dan menulis satu pertanyaan: apa saja yang harus tetap hidup supaya aplikasi ini hidup, padahal bukan kita yang mengaturnya?',
          'Kamu menebak empat. Kertasnya penuh di nomor sebelas, termasuk hal seperti kartu data di setiap sensor dan kartu kredit kantor. Di samping setiap baris kamu menambah tiga kolom: pemegangnya, tanggal habisnya, dan tandanya kalau mati.',
          'Kolom terakhir membuatmu berhenti lama. Tujuh dari sebelas baris kosong. Artinya, untuk tujuh hal itu, kabar pertama akan datang dari petugas dengan sepatu basah. Kekosongan tersebut adalah daftar pekerjaanmu yang paling jujur.') },
      { id: 'bulanan', title: 'Satu jam, dua nama', body:
        p('Kertas di dinding tidak menjaga apa-apa. Jadi kamu memindahkannya ke lembar kerja bersama dan membuat janji di kalender, Senin pertama setiap bulan, dengan dua nama yang bergantian.') +
        cycle('Isi satu jam itu', 'Pendek, berulang, dan bisa dikerjakan orang lain.', 'Tiap bulan',
          ['Lihat', 'tanggal habis dalam 60 hari'], ['Baca', 'surel dari penyedia layanan'], ['Pancing', 'bunyikan satu alarm sungguhan'], ['Catat', 'tanggal, nama, dan temuan']) +
        p('Pembaruan sertifikat dibuat otomatis, dengan pengawas terpisah yang memastikan tanggalnya benar-benar maju. Aplikasinya juga belajar mengaku. Begitu data lebih tua dari sepuluh menit, angkanya memudar dan muncul tulisan besar: “Data terhenti. Periksa ruangan langsung.”',
          'Semua itu ada harganya. Beberapa hari kerja di awal, satu jam setiap bulan, dan dua permintaan dari gudang lain yang harus mundur. Ketika atasan bertanya untuk apa, kamu tidak menyiapkan slide. Kamu menunjukkan foto lantai basah itu.') },
      { id: 'diam', title: 'Yang dibawa pulang', body:
        p('Kode yang tidak berubah tetap berdiri di atas hal-hal yang berubah. Karena itu “tidak diubah” dan “tidak rusak” adalah dua keadaan berbeda. Yang pertama bisa dibaca dari riwayat. Yang kedua hanya diketahui dengan menjalankan aplikasinya dan melihat hasilnya sendiri.') +
        vs('Cara lama dan cara baru membaca ketenangan', 'Dulu', 'Sekarang',
          ['Tidak ada keluhan, aman', 'Belum ada kabar, kapan terakhir diuji?'], ['Kode sama, cari di alat', 'Kode sama, apa yang bergeser?'], ['Merawat berarti mengubah kode', 'Merawat berarti menjaga kecocokan'], ['Diam itu gratis', 'Diam itu tagihan yang belum datang']) +
        p('Tidak semua aplikasi perlu diperlakukan seperti gudang ikan. Alat kecil di laptopmu boleh dibiarkan. Ukurannya cukup satu pertanyaan: seberapa mahal kalau ia berbohong selama satu akhir pekan?',
          'Kalau kamu ingin langsung menuju bagian yang paling dekat, pakai tabel ini:') +
        table(['Kalau kamu sering...', 'Mulai dari gagasan'],
          ['Mendengar kerusakan dari pengguna', '1. Laporan yang mengejutkan'],
          ['Mengganti alat yang ternyata sehat', '2. Tuduhan pertama'],
          ['Kaget oleh sesuatu yang habis tengah malam', '3. Dunia yang bergeser'],
          ['Bingung siapa memegang akun apa', '4. Selembar daftar'],
          ['Berniat memeriksa lalu lupa', '5. Satu jam sebulan'],
          ['Ragu aplikasi mana yang layak dirawat', '6. Biaya dari diam']) +
        p('Tangkapan layar minus delapan belas itu layak kamu simpan. Angkanya bagus sekali, dan justru itu yang membuatnya berbahaya. Di suatu tempat, mungkin ada aplikasimu yang sedang memajang angka sebagus itu. Mari kita tengok.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w35-38-satu-halaman-merawat-aplikasi-diam',
    title: 'Satu Halaman untuk Merawat Aplikasi yang Diam',
    excerpt: 'Ringkasan enam gagasan tentang aplikasi yang rusak tanpa disentuh, lengkap dengan kalimat siap pakai dan daftar periksa untuk satu aplikasi lamamu.',
    tags: ['Ringkasan', 'Perawatan'],
    lead: 'Buka halaman ini ketika ada laporan aneh dari aplikasi yang sudah lama tidak kamu pikirkan. Atau lebih baik lagi, bukalah saat belum ada laporan apa-apa.',
    sections: [
      { id: 'inti', title: 'Kejadiannya dalam lima kalimat', body:
        p('Aplikasi suhu gudang menampilkan angka bagus sementara ruangannya menghangat. Kodenya tidak berubah hampir setahun, jadi sensor yang dituduh. Penyebab sebenarnya sertifikat yang habis, dan di baliknya ada izin notifikasi yang mati. Daftar ketergantungan mengungkap hal-hal lain yang bisa berhenti tanpa tanda. Pemeriksaan satu jam setiap bulan menjaga daftar itu tetap hidup.') +
        fig('Dari kejutan ke kebiasaan', 'Kotak yang disorot mengubah kejadian tunggal menjadi pengetahuan.',
          row(node('Kejutan', 'pengguna tahu duluan'), arr(), node('Daftar', 'penopang, tanggal, tanda', true), arr(), node('Pemeriksaan', 'terjadwal, bergantian'), arr(), node('Kabar', 'kamu tahu duluan'))) +
        p('Kalau kamu hanya sempat membawa satu hal, bawalah pertanyaan tentang siapa yang pertama tahu. Hampir semua gagasan di sini adalah cara untuk memperbaiki jawabannya: layar yang jujur membuat pemakai cepat sadar, daftar menunjukkan bagian yang senyap, dan pemeriksaan rutin membuktikan bahwa kabarnya masih sampai.') },
      { id: 'enam', title: 'Enam gagasan', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Aplikasi yang didiamkan', 'Data basi harus terlihat basi.', '“Untuk sekarang jangan pakai angka di aplikasi. Ukur langsung.”'],
          ['Tidak ada yang menyentuh', 'Rusak bersama, cari yang dipakai bersama.', '“Jam berapa persisnya berhenti, dan siapa lagi yang kena?”'],
          ['Dunia yang bergeser', 'Uji sampai hasil akhirnya terjadi.', '“Data sudah kembali. Alarmnya sedang kami uji.”'],
          ['Daftar penopang', 'Kolom tanda yang kosong adalah pekerjaan pertama.', '“Kalau ini mati malam ini, apa tandanya?”'],
          ['Pemeriksaan bulanan', 'Yang otomatis pun butuh saksi.', '“Giliran bulan ini siapa, cadangannya siapa?”'],
          ['Biaya dari diam', 'Pilih menurut akibat, lalu putuskan.', '“Ini kita rawat, kita biarkan, atau kita tutup?”']) },
      { id: 'periksa', title: 'Daftar periksa satu aplikasi', body:
        p('Pilih satu aplikasi lama. Centang yang bisa kamu buktikan hari ini, dan lewati yang baru berupa keyakinan.') +
        checks('Kejujuran layar',
          'Umur data terlihat di dekat angkanya.',
          'Gagal memuat ulang menghasilkan pesan yang jelas.',
          'Data yang terlalu tua tidak tampil seperti data normal.') +
        checks('Penopang',
          'Semua hal di luar kode sudah tertulis, dengan pemegang dan tanggal habisnya.',
          'Setiap baris punya tanda kalau mati, atau sengaja dibiarkan dengan alasan.',
          'Akun penting bisa dibuka oleh lebih dari satu orang.',
          'Surel penyedia sampai ke alamat yang dibaca.') +
        checks('Kebiasaan',
          'Ada tanggal pemeriksaan berikutnya di kalender bersama.',
          'Alur terpenting pernah dijalankan utuh dalam tiga bulan terakhir.',
          'Satu alarm pernah dipancing dan penerimanya mengonfirmasi.',
          'Pembaruan otomatis diperiksa dari tempat lain.') },
      { id: 'arti', title: 'Membaca hasil centangmu', body:
        ul(b('Bagian pertama banyak kosong.') + ' Mulai dari layar. Perbaikannya kecil dan langsung melindungi orang yang sedang memakai.',
          b('Bagian kedua banyak kosong.') + ' Luangkan tiga puluh menit dengan selembar kertas. Jangan memperbaiki apa pun sebelum daftarnya selesai.',
          b('Bagian ketiga banyak kosong.') + ' Kamu sudah tahu apa yang perlu dijaga. Yang kurang adalah tanggal dan nama kedua.',
          b('Hampir semua tercentang.') + ' Periksa sekali lagi mana yang sungguh kamu uji. Lalu tanyakan apakah aplikasi ini memang perlu perawatan serapat itu.',
          b('Kamu tidak bisa menjawab sebagian besar.') + ' Itu jawaban yang wajar untuk aplikasi warisan. Cari satu pemakainya dan mulai dari ceritanya.') },
      { id: 'langkah', title: 'Satu langkah saja', body:
        p('Untuk aplikasi yang kamu pilih, jawab satu pertanyaan secara tertulis: kalau ia berhenti malam ini, siapa yang pertama tahu, dan pukul berapa? Kemudian lakukan satu hal yang membuat jawabannya lebih baik. Bisa berupa umur data di layar, nomor telepon di halaman bantuan, atau satu pengingat tanggal habis.') +
        quote('“Mulai hari ini, kalau [aplikasi] berhenti, [siapa] akan tahu dalam [berapa lama] lewat [tanda apa].”') +
        p('Tempelkan kalimat itu di atas daftar penopangnya. Bulan berikutnya, uji apakah masih benar.',
          'Sebagian besar kunjunganmu akan berakhir tanpa temuan, dan itu hasil yang baik. Aplikasi yang tenang memang menyenangkan. Bedanya, kini ketenangannya punya tanggal pemeriksaan terakhir, dan kamu tahu persis kapan harus menengoknya lagi.') +
        p('Kalau kamu bekerja dalam tim, bacakan kalimat itu dalam rapat berikutnya dan lihat apakah semua orang sepakat. Perbedaan jawaban tentang siapa yang akan tahu adalah temuan yang berharga, dan jauh lebih murah ditemukan di ruang rapat daripada pada Senin pagi. Setelah sepakat, tentukan siapa yang akan menengok lagi dan kapan.',
          'Kemudian ulangi untuk aplikasi kedua, tanpa terburu-buru. Satu aplikasi yang sungguh diperiksa lebih berguna daripada sepuluh yang hanya masuk rencana.') },
    ],
  },
];
