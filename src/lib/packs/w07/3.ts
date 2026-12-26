import { p, ul, ol, b, quote, table, vs, checks, story, dots, screens, pre, c, fig, row, node, arr, halve, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w07-13-hampir-jadi-belum-selesai',
    title: 'Semuanya Hampir Jadi, Belum Ada yang Selesai',
    excerpt: 'Sebelas bagian bisa maju bersamaan tanpa menghasilkan satu pun yang bisa dipakai. Pelajari cara membaca keadaan itu dan mengapa dugaan awal jadi begitu mahal.',
    tags: ['Manajemen Tugas', 'Risiko'],
    lead: 'Suatu malam kamu menulis daftar jujur tentang pekerjaanmu. Hampir setiap baris berisi kabar baik, dan jumlah keseluruhannya nol.',
    sections: [
      { id: 'daftar', title: 'Daftar yang bagus dengan jawaban yang buruk', body:
        p('Misalkan kamu membuat sistem untuk penyewaan alat kemah. Penyewa memilih tenda dan kompor, menentukan tanggal, membayar jaminan, mengambil barang, lalu mengembalikannya. Kamu mencatat keadaannya sejujur mungkin.') +
        table(['Lapisan', 'Keadaan', 'Bisa dipakai penyewa?'],
          ['Tabel data', '7 dari 7', 'Belum'],
          ['Fungsi di server', '9 dari 11', 'Belum'],
          ['Layar', '4 dari 6, dua masih data contoh', 'Belum']) +
        p('Baca kolom tengah dan kamu merasa hampir sampai. Baca kolom kanan dan kamu belum berangkat. Keduanya benar, karena kolom tengah menghitung ' + b('bahan') + ' sedangkan kolom kanan menghitung ' + b('jalan') + '. Penyewa tidak bisa memakai sembilan fungsi. Ia hanya bisa memakai satu urutan yang tersambung dari memilih tenda sampai pesanannya tersimpan.') },
      { id: 'mengapa', title: 'Mengapa sambungan selalu tertinggal', body:
        p('Saat bekerja per lapisan, setiap bagian diuji dengan pasangan khayalan. Fungsi penghitung harga diuji dengan data yang kamu ketik sendiri. Layar kalender diuji dengan tanggal yang kamu karang. Masing-masing lolos, sebab kamu yang menulis kedua sisi percakapannya.',
          'Masalah justru tinggal di pertemuan. Layar mengirim tanggal dalam zona waktu ponsel, server membacanya dalam zona waktu lain, dan penyewaan tanggal lima tercatat tanggal empat. Kesalahan semacam ini tidak tampak di lapisan mana pun kalau dilihat sendiri-sendiri.',
          'Itu sebabnya “tinggal disambungkan” sering memakan waktu jauh lebih lama daripada dugaan. Menyambungkan adalah pengujian sungguhan yang pertama.') },
      { id: 'dugaan', title: 'Dugaan minggu pertama yang ikut dibangun', body:
        p('Ada yang lebih mahal daripada sambungan. Di awal, kamu merancang tabel sewa dengan satu tanggal kembali untuk setiap penyewaan. Masuk akal, dan tidak ada yang mempertanyakannya.',
          'Tiga minggu kemudian kamu membaca ulang catatan percakapan dengan pemilik. Ada satu kalimat yang dulu terlewat: rombongan sering mengembalikan sebagian barang lebih dulu, misalnya tenda hari Minggu dan kompor hari Selasa.') +
        story('Umur satu dugaan', 'Contoh. Kesalahannya sama dari awal sampai akhir. Yang bertambah adalah jumlah hal yang mempercayainya.',
          { at: 'Minggu 1', title: 'Satu tanggal kembali', text: 'Tertulis di tabel sewa. Baru satu tempat yang percaya.' },
          { at: 'Minggu 2', title: 'Fungsi ikut percaya', text: 'Denda, stok, dan pengembalian jaminan memakai tanggal itu.' },
          { at: 'Minggu 3', title: 'Layar ikut percaya', text: 'Hanya ada satu tombol “Sudah kembali” untuk semua barang.' },
          { at: 'Malam ini', title: 'Kalimat ditemukan', text: 'Enam fungsi dan dua layar harus ditinjau lagi.', tag: 'Terlambat', mood: 'down' }) +
        p('Seandainya pemilik mencoba mencatat satu pengembalian pada minggu pertama, ia akan langsung bertanya bagaimana kalau kompornya belum. Waktu itu perbaikannya menyentuh satu tabel dan satu layar polos.') },
      { id: 'maju', title: 'Dari sini, jangan kerjakan semuanya lagi', body:
        p('Reaksi spontan setelah menemukan ini biasanya lembur untuk membereskan seluruh daftar. Tahan dulu. Yang kamu butuhkan adalah satu jalan yang utuh, dan bahan-bahannya sebagian besar sudah ada.') +
        ol(b('Pilih satu perjalanan pengguna.') + ' Penyewa menyewa satu tenda untuk satu akhir pekan.',
          b('Kumpulkan hanya bahan yang dilewati perjalanan itu.') + ' Mungkin dua tabel, tiga fungsi, dan dua layar.',
          b('Perbaiki dugaan yang menghalanginya.') + ' Tanggal kembali dipindah ke setiap barang, karena akan dipakai segera.',
          b('Sambungkan sampai data sungguhan tersimpan.') + ' Tampilannya boleh polos.',
          b('Serahkan kepada pemilik.') + ' Minta ia mencatat penyewaan yang benar-benar terjadi kemarin.') +
        p('Bahan lain tetap tersimpan di riwayat kode. Sebagian akan kamu pakai, sebagian mungkin kamu buang, dan itu lebih murah daripada mempertahankannya hanya karena sudah terlanjur ditulis.') },
      { id: 'beban', title: 'Beban diam dari pekerjaan setengah jadi', body:
        p('Kode yang belum tersambung terlihat tidak mengganggu. Kenyataannya ia terus menagih. Setiap kali tabel berubah, ia harus ikut diubah. Setiap orang baru yang membaca proyek harus bertanya apakah bagian itu dipakai. Kamu sendiri akan ragu menghapusnya.',
          'Karena itu, menghitung jumlah bagian yang sudah dimulai tidak memberi gambaran kemajuan. Bagian yang sudah dimulai tetapi belum bisa dipakai lebih tepat dianggap utang kecil. Semakin sedikit, semakin ringan kamu bergerak.') },
      { id: 'batas', title: 'Kapan bahan boleh menumpuk', body:
        p('Kadang bahan memang harus disiapkan lebih dulu. Membuka akun di penyedia pembayaran bisa memakan waktu berhari-hari karena menunggu verifikasi, jadi memulainya lebih awal adalah keputusan yang baik. Begitu juga dengan pekerjaan orang lain yang jalannya sejajar denganmu.',
          'Yang perlu dijaga adalah pengakuan jujurnya. Catat hal-hal itu sebagai bahan, dan jangan ikut dihitung sebagai hasil. Lalu setiap beberapa hari, ulangi pertanyaan dari kolom kanan tadi: apa yang sudah bisa dilakukan seseorang hari ini, dari awal sampai akhir? Satu jawaban pendek lebih berharga daripada daftar panjang yang hampir semuanya bagus.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w07-14-kalimat-terlewat-di-catatan',
    title: 'Menemukan Kalimat yang Terlewat di Catatan Rapat',
    excerpt: 'Satu baris lama di catatan rapat ternyata membantah tabel yang sudah kamu rapikan. Inilah urutan tenang untuk menghadapinya sebelum panik mengambil alih.',
    tags: ['Requirement', 'Pemecahan Masalah'],
    lead: 'Perutmu terasa turun sebelum pikiranmu selesai membaca. Kalimat itu sudah ada di sana sejak bulan lalu, ditulis oleh tanganmu sendiri.',
    sections: [
      { id: 'temuan', title: 'Baris kecil di halaman kedua', body:
        p('Kamu mengerjakan jadwal dokter untuk sebuah klinik dengan dua cabang. Pekerjaannya terlihat baik. Untuk memastikan tidak ada yang tertinggal, kamu membuka catatan rapat pertama dan menggulir pelan.',
          'Di sana tertulis: “dr. gigi pagi di cabang A, sore di cabang B.” Kamu ingat hari itu. Kamu mengetiknya sambil mendengarkan hal lain, lalu lupa.',
          'Sekarang kamu membuka tabel jadwal. Aturannya: satu dokter, satu tanggal, satu cabang. Kamu sendiri yang memasang aturan itu, dan bangga karena ia mencegah jadwal ganda. Dokter gigi tadi tidak mungkin tercatat.') },
      { id: 'artinya', title: 'Mengapa kalimat itu dulu lolos', body:
        p('Mudah menyalahkan diri karena kurang teliti. Biasanya penyebabnya lebih biasa. Saat rapat pertama, kamu belum punya tabel, jadi kalimat itu tidak bertabrakan dengan apa pun. Ia terdengar seperti keterangan tambahan tentang seorang dokter.',
          'Arti sebuah kalimat sering baru muncul setelah ada rancangan yang bisa dibantahnya. Dibaca ulang tiga minggu kemudian, dengan bentuk tabel di kepala, kalimat yang sama berubah menjadi alarm. Ini alasan kuat untuk membuka catatan lama secara berkala, bahkan ketika kamu merasa sudah hafal isinya.') },
      { id: 'tanda', title: 'Tanda yang bisa kamu tangkap lebih awal', body:
        ul('Catatanmu memuat contoh khusus yang tidak pernah kamu coba di aplikasinya.',
          'Ada aturan “satu” di datamu yang asalnya tidak bisa kamu sebutkan. Satu alamat, satu wali, satu cabang.',
          'Kata “biasanya”, “kadang”, atau “kecuali” muncul di catatan tanpa tindak lanjut.',
          'Data contohmu semuanya rapi. Tidak ada dokter yang pindah cabang, tidak ada nama kembar, tidak ada hari libur.') +
        p('Kata “kadang” pantas mendapat perhatian khusus. Bagi orang yang bercerita, “kadang” berarti jarang. Bagi basis data, sesuatu yang terjadi sekali setahun tetap harus punya tempat.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Dorongan pertama adalah langsung mengubah tabel. Tunggu. Kamu belum tahu seberapa besar masalahnya, dan perubahan yang dibuat sambil panik gampang menambah masalah baru.') +
        ol(b('Salin kalimatnya apa adanya') + ' ke tempat kerja hari ini, beserta tanggal rapatnya.',
          b('Tulis satu contoh nyata yang gagal.') + ' “Senin, dokter gigi, 08.00 di A dan 15.00 di B. Yang kedua ditolak.”',
          b('Coba contoh itu di aplikasi.') + ' Lima menit mencoba lebih baik daripada setengah jam menduga. Kadang sistemnya ternyata sudah mendukung.',
          b('Cari siapa yang mempercayai aturan lama.') + ' Telusuri kode yang mengambil jadwal dengan anggapan hasilnya cuma satu.',
          b('Baru perkirakan ukurannya.') + ' Sebutkan jumlah tempat yang tersentuh, belum perlu jumlah jam.') +
        fig('Dari kaget menuju ukuran', 'Setiap kotak mempersempit ketidaktahuan. Mengubah tabel datang setelah semuanya.',
          row(node('Kalimat', 'dari catatan rapat'), arr(), node('Contoh gagal', 'satu dokter, satu hari'), arr(), node('Tempat tersentuh', 'tabel, 3 fungsi, 1 layar', true))) },
      { id: 'kabar', title: 'Memastikan, lalu mengabarkan', body:
        p('Sebelum membongkar, pastikan kenyataannya masih seperti di catatan. Sebulan cukup untuk mengubah kebiasaan sebuah klinik. Satu pertanyaan bisa menghemat dua hari kerja:') +
        quote('“Saya membaca lagi catatan rapat [tanggal]. Di situ dokter gigi praktik di dua cabang pada hari yang sama. Apakah masih begitu? Ada dokter lain yang seperti itu?”') +
        p('Pertanyaan kedua di pesan itu sama pentingnya. Kalau hanya satu dokter dan ia akan pensiun bulan depan, keputusannya bisa berbeda dari kalau separuh dokter bekerja begitu.',
          'Setelah yakin, kabari orang yang menunggu tanpa drama: apa yang ditemukan, bagian mana yang tersentuh, apa yang tetap berjalan, kapan perkiraannya diperbarui. Kabar pada hari ditemukan jauh lebih mudah diterima daripada kabar yang sama seminggu kemudian.') },
      { id: 'jaga', title: 'Mengubah penyesalan menjadi kebiasaan', body:
        p('Kalau kamu sudah memperbaikinya, luangkan sebentar untuk mencegah saudaranya. Baca seluruh catatan rapat sekali lagi dan ubah setiap contoh khusus menjadi data uji. Dokter dua cabang, pasien tanpa nomor telepon, dan hari libur mendadak masuk ke data contoh yang kamu pakai sehari-hari.',
          'Tidak semua kalimat lama perlu dituruti. Ada catatan yang hanya lamunan, ada yang sudah dibatalkan lewat percakapan lain. Untuk yang meragukan, tulis di sebelahnya: berlaku, batal, atau perlu ditanyakan. Dengan tiga kata itu, catatan rapatmu berhenti menjadi arsip dan mulai bekerja sebagai pemeriksa.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w07-15-satu-utuh-lebih-berharga',
    title: 'Satu Bagian Utuh Mengalahkan Enam Bagian Separuh',
    excerpt: 'Manfaat pekerjaan baru muncul saat sebuah bagian bisa dipakai dari awal sampai akhir. Lihat mengapa urutan menyelesaikan mengubah hasil dengan tenaga yang sama.',
    tags: ['Prioritas', 'Manajemen Tugas'],
    lead: 'Enam jembatan yang dibangun sampai delapan puluh persen panjangnya punya satu kesamaan: tidak ada seorang pun yang bisa menyeberang.',
    sections: [
      { id: 'loncat', title: 'Manfaat datang dengan meloncat', body:
        p('Tenaga yang kamu keluarkan bertambah sedikit demi sedikit. Manfaat bagi pengguna tidak. Ia diam di nol, lalu meloncat ketika bagian terakhir tersambung. Pada titik delapan puluh persen, orang yang menunggu menerima hal yang sama dengan pada titik sepuluh persen.',
          'Dari sini muncul prinsip sederhana: kalau punya beberapa pekerjaan, urutan menyelesaikannya mengubah kapan manfaat mulai dirasakan, walau jumlah tenaganya tidak berubah.',
          'Ada syarat kecil yang sering terlupa. “Utuh” diukur dari sisi orang yang memakai. Fungsi yang lulus semua pengujian tetap setengah jadi kalau belum ada layar, tombol, atau perintah yang bisa memanggilnya.') },
      { id: 'hitung', title: 'Tenaga sama, hasil berbeda', body:
        p('Kamu menyiapkan sistem penerimaan siswa baru di sebuah sekolah. Ada tiga bagian: mengisi formulir, mengunggah berkas, dan melihat pengumuman. Anggap setiap bagian butuh empat hari kerja.') +
        table(['Akhir hari ke-', 'Digilir merata', 'Diselesaikan satu per satu'],
          ['4', 'Belum ada yang bisa dipakai', 'Formulir bisa diisi'],
          ['8', 'Belum ada yang bisa dipakai', 'Berkas bisa diunggah'],
          ['11', 'Formulir selesai hampir di ujung', 'Pengumuman hampir jadi'],
          ['12', 'Semuanya selesai', 'Semuanya selesai']) +
        p('Pada hari kedua belas keduanya sampai di tempat yang sama. Perbedaannya terletak pada hari keempat sampai kesebelas. Dengan cara kedua, orang tua sudah bisa mengisi formulir lebih dari seminggu lebih awal, dan panitia sudah menemukan bahwa kolom nama wali perlu dua baris.',
          'Dan itu pun dengan anggapan yang murah hati, yaitu tidak ada gangguan. Kalau di hari kesembilan kamu ditarik ke pekerjaan mendesak, cara pertama meninggalkan tiga bagian yang tidak bisa dipakai. Cara kedua meninggalkan dua bagian yang sudah bekerja.') },
      { id: 'domain', title: 'Prinsipnya di luar layar', body:
        p('Lihat penjahit yang menerima enam baju seragam. Ia bisa memotong keenamnya, menjahit semua lengan, lalu semua kerah. Cara ini cepat untuk tangan yang sudah hafal polanya. Tetapi kalau ukurannya belum pernah dicoba, ia akan menjahit satu baju sampai selesai dan meminta pemesan memakainya.',
          'Satu baju jadi memberi dua hal yang tidak bisa diberikan enam potong lengan: seseorang bisa memakainya, dan penjahit tahu apakah ukurannya benar. Setelah itu, lima baju sisanya boleh dikerjakan berbarengan dengan tenang.') },
      { id: 'nilai', title: 'Apa saja yang terbuka setelah satu utuh', body:
        dots('Seberapa besar sebuah bagian membantumu', 'Perbandingan kasar untuk membantu berpikir, bukan hasil pengukuran.',
          ['Rancangan di kertas', 1, 'Bisa dibahas, sulit dibantah'],
          ['Enam bagian separuh', 1, 'Kamu lelah, orang lain belum melihat apa pun'],
          ['Satu bagian dengan data contoh', 3, 'Bisa dikomentari, belum bisa diandalkan'],
          ['Satu bagian utuh', 5, 'Bisa dipakai, dinilai, dan dirilis']) +
        p('Bagian utuh juga membuka pilihan untuk berhenti. Kalau setelah formulir daring jadi sekolah merasa unggah berkas bisa tetap lewat loket tahun ini, kamu boleh berhenti tanpa meninggalkan bangkai. Pilihan berhenti seperti itu tidak pernah tersedia ketika semuanya separuh jadi.') },
      { id: 'cara', title: 'Menjaga jumlah yang terbuka', body:
        p('Prinsip ini mudah disetujui dan mudah dilanggar, karena memulai hal baru terasa lebih segar daripada menuntaskan yang lama. Beberapa pagar kecil membantu:') +
        ul('Tentukan batas jumlah bagian yang boleh terbuka bersamaan. Untuk satu orang, satu atau dua sudah cukup.',
          'Sebelum memulai yang baru, lihat dulu apakah ada yang bisa kamu bantu selesaikan, termasuk milik rekan.',
          'Tulis arti selesai dalam satu kalimat sebelum mulai, supaya kamu tahu kapan boleh berhenti.',
          'Kalau terhambat, usahakan membuka hambatannya dulu. Pindah ke pekerjaan lain adalah pilihan kedua.') },
      { id: 'batas', title: 'Kapan prinsip ini melonggar', body:
        p('Ada bagian yang tidak berguna sendirian walaupun sudah utuh. Pada penerimaan siswa, pengumuman tanpa formulir tidak memberi manfaat apa pun, jadi urutannya tetap harus masuk akal. Menuntaskan sesuatu yang belum bisa dipakai siapa pun hanya memindahkan tumpukan.',
          'Ada pula rilis yang memang harus bersamaan. Kalau sekolah wajib membuka seluruh pendaftaran pada satu tanggal, orang tua tidak bisa diberi separuh. Menyelesaikan satu per satu tetap berguna di sini, karena panitia bisa mencoba setiap bagian lebih awal, meskipun pintunya baru dibuka bersama-sama.',
          'Ujilah pada pekerjaanmu sekarang. Kalau besok kamu harus berhenti mendadak, apa yang tertinggal di tangan orang lain? Bila jawabannya tidak ada, pilih satu bagian yang paling dekat ke utuh dan antar ia sampai seberang.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w07-16-fondasi-harus-sempurna',
    title: 'Haruskah Fondasinya Sempurna Dulu?',
    excerpt: 'Merapikan semua tabel sebelum membuat layar terasa bertanggung jawab. Kenali saat perumpamaan rumah menyesatkan, dan fondasi mana yang memang harus kuat.',
    tags: ['Basis Data', 'Desain Sistem'],
    lead: 'Hampir semua orang setuju bahwa rumah harus dimulai dari fondasi. Perumpamaan itu begitu kokoh sampai kita lupa memeriksa apakah perangkat lunak memang sebuah rumah.',
    sections: [
      { id: 'terasa', title: 'Kenapa ini terdengar bijak', body:
        p('Kamu diminta membuat aplikasi reservasi restoran. Sebelum menulis satu layar pun, kamu merancang data dengan teliti: tamu, meja, area, jam, uang muka, menu khusus, poin langganan. Setiap hubungan digambar, setiap nama dirapikan.',
          'Dorongan ini lahir dari pengalaman yang sah. Banyak orang pernah mewarisi sistem dengan data berantakan dan menghabiskan berbulan-bulan membersihkannya. Janji pada diri sendiri untuk tidak mengulanginya adalah janji yang baik.',
          'Merancang data juga memberi kepuasan yang bersih. Tidak ada tamu yang marah, tidak ada layar yang jelek. Kamu bisa merasa sangat produktif tanpa sekali pun bertemu orang yang akan memakainya.') },
      { id: 'rumah', title: 'Di mana perumpamaan rumahnya retak', body:
        p('Fondasi rumah nyaris mustahil diubah setelah dindingnya berdiri. Karena itu, wajar kalau tukang ingin semuanya pasti dulu. Tabel yang baru dipakai satu layar tidak seperti itu. Menambah kolom atau memindahkan data ke tabel lain adalah pekerjaan biasa, terutama ketika datanya masih sedikit.',
          'Retakan kedua lebih penting. Tukang tahu beban yang akan ditanggung: jumlah lantai, jenis tanah, berat atap. Kamu sering belum tahu. Fondasi sempurna yang kamu susun berdiri di atas dugaan tentang cara restoran bekerja.') +
        vs('Rumah dan perangkat lunak', 'Fondasi rumah', 'Data aplikasi',
          ['Beban dihitung di awal', 'Beban baru terlihat saat dipakai'],
          ['Hampir tidak bisa diubah', 'Berubah wajar, makin lama makin mahal'],
          ['Kesalahan berarti retak', 'Kesalahan awal berarti menulis perubahan']) },
      { id: 'ongkos', title: 'Harga kesempurnaan yang terlalu cepat', body:
        p('Misalkan kamu menganggap satu reservasi menempati satu meja. Seluruh rancangan yang rapi mengikutinya. Lalu pelayan mencoba layar pertama dan bertanya bagaimana dengan rombongan dua belas orang, yang selalu mendapat tiga meja digabung.',
          'Semakin sempurna rancanganmu, semakin banyak yang harus dibongkar. Ada pula ongkos yang tidak tampak sebagai pembongkaran: tabel poin langganan yang tidak pernah dipakai, kolom “area” yang selalu kosong, dan aturan yang harus dijelaskan kepada setiap orang baru.',
          'Yang paling berat mungkin soal perasaan. Setelah dua minggu merapikan, kamu cenderung membela rancanganmu saat pengguna membantah. Kalimat “nanti rombongan dipecah saja jadi tiga reservasi” keluar karena tabelnya sudah terlanjur indah.') },
      { id: 'cukup', title: 'Fondasi secukupnya itu seperti apa', body:
        p('Secukupnya tidak sama dengan asal jadi. Artinya, data yang ada benar dan rapi untuk hal yang akan dicoba sekarang, tanpa menebak rincian yang belum ada pemakainya. Untuk reservasi pertama, mungkin cukup ini:') +
        pre('reservasi\n  id\n  nama_tamu\n  telepon\n  waktu_datang\n  jumlah_orang\n  catatan') +
        p('Meja belum disebut sama sekali. Pelayan menulis pembagiannya di kolom ' + c('catatan') + ' selama percobaan. Dari catatan itulah kamu akan melihat bagaimana meja sebenarnya dibagi, lalu merancang tabelnya dari kejadian nyata.',
          'Supaya perubahan nanti tidak menakutkan, tiga kebiasaan ini harus ada sejak hari pertama: ubah bentuk data lewat berkas migrasi yang tersimpan bersama kode, cadangkan data sebelum mengubahnya, dan jaga agar aturan penting punya pengujian. Inilah fondasi yang lebih berguna daripada tabel yang lengkap, karena ia membuatmu ' + b('mampu berubah') + '.') },
      { id: 'benar', title: 'Bagian yang memang harus kokoh sejak awal', body:
        p('Mitos ini separuh benar, dan separuh itu penting. Beberapa keputusan mahal sekali dibatalkan setelah data sungguhan masuk. Untuk yang seperti ini, luangkan waktu di depan.') +
        table(['Keputusan', 'Mengapa perlu dipikirkan awal'],
          ['Penanda unik setiap data', 'Terlanjur tersebar ke tautan, struk, dan sistem lain'],
          ['Cara menyimpan uang', 'Pembulatan yang keliru merusak angka lama'],
          ['Waktu dan zona waktu', 'Data lama tidak bisa ditebak ulang dengan pasti'],
          ['Data pribadi dan hak akses', 'Kebocoran tidak bisa ditarik kembali'],
          ['Riwayat yang wajib disimpan', 'Yang tidak dicatat hari ini hilang selamanya']) +
        p('Bandingkan dengan nama kolom, jumlah tabel, atau pengelompokan menu. Semuanya bisa diubah dalam hitungan jam selama pemakainya masih sedikit.') },
      { id: 'uji', title: 'Satu pertanyaan penyaring', body:
        p('Setiap kali kamu ingin merapikan sesuatu sebelum ada yang bisa dicoba, tanyakan: kalau ternyata keliru, seberapa sulit membetulkannya sebulan lagi?',
          'Jawaban “sangat sulit” berarti pikirkan sekarang, bahkan bila perlu minta pendapat orang lain. Jawaban “tinggal diubah” berarti cukup buat versi sederhananya dan lanjut. Jawaban “tidak tahu” paling menarik, sebab ia menandakan bahwa yang kamu butuhkan adalah percobaan kecil. Buat satu reservasi, minta seorang pelayan memakainya pada jam ramai, lalu biarkan kenyataan yang menguji fondasimu.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w07-17-tiga-daftar-pengganti-persen',
    title: 'Tiga Daftar untuk Menggantikan Laporan Persen',
    excerpt: 'Bagi pekerjaanmu ke tiga daftar: bisa dicoba, belum tersambung, belum dimulai. Dari panjang tiap daftar, kamu langsung tahu apa yang sebaiknya dikerjakan besok.',
    tags: ['Komunikasi', 'Latihan'],
    lead: 'Laporan kemajuan yang baik seharusnya mengubah apa yang kamu kerjakan besok. Metode ini cukup selembar catatan dan bisa selesai sebelum kopimu dingin.',
    sections: [
      { id: 'tiga', title: 'Mengenal tiga daftarnya', body:
        p('Setiap bagian pekerjaanmu masuk ke tepat satu dari tiga tempat berikut. Tidak ada tempat keempat bernama “hampir”.') +
        ul(b('Bisa dicoba sekarang.') + ' Seseorang selain kamu dapat memakainya dari layar sampai data tersimpan, tanpa kamu mengubah kode dulu.',
          b('Ada kodenya, belum tersambung.') + ' Bekerja sendirian atau dengan data contoh, tetapi belum bisa dipakai utuh.',
          b('Belum dimulai.') + ' Termasuk yang baru ada di kepala atau di kertas.') +
        screens('Tiga keadaan, dilihat dari ponsel pengguna', 'Bagi pengguna, dua daftar terakhir terasa sama: belum ada yang bisa dipakai.',
          { name: 'Bisa dicoba', state: 'ok', text: 'Donasi tersimpan', button: 'Lihat bukti' },
          { name: 'Belum nyambung', state: 'loading', text: 'Tombol tidak bereaksi' },
          { name: 'Belum dimulai', state: 'empty', text: 'Halaman kosong' }) },
      { id: 'isi', title: 'Mengisi untuk satu contoh penuh', body:
        p('Kita pakai aplikasi donasi sebuah panti asuhan. Donatur memilih program, mengirim donasi, menerima bukti, dan melihat kabar penyaluran. Pengurus mencatat donasi tunai dan mencetak laporan.',
          'Mulailah dari kode dan aplikasi yang berjalan, jangan dari ingatan. Buka aplikasinya, coba setiap bagian, lalu tempatkan sesuai yang terjadi. Bagian yang kamu yakini “sudah jadi” sering berpindah daftar pada tahap ini.') +
        table(['Bagian', 'Hasil dicoba', 'Masuk daftar'],
          ['Memilih program', 'Daftarnya masih ditulis langsung di kode', 'Belum tersambung'],
          ['Mengirim donasi', 'Tersimpan, tetapi hanya lewat alat uji', 'Belum tersambung'],
          ['Menerima bukti', 'Bukti muncul dengan nama contoh', 'Belum tersambung'],
          ['Mencatat donasi tunai', 'Belum ada', 'Belum dimulai'],
          ['Kabar penyaluran', 'Belum ada', 'Belum dimulai'],
          ['Laporan pengurus', 'Kueri ada, layar belum', 'Belum tersambung']) +
        p('Seandainya ditanya persentase, kamu mungkin menjawab enam puluh. Tiga daftar ini memberi kabar yang lebih berguna: nol bisa dicoba, empat belum tersambung, dua belum dimulai.') },
      { id: 'baca', title: 'Membaca bentuk daftarnya', body:
        p('Panjang setiap daftar memberi tahu langkah berikutnya. Kamu tidak perlu berdebat dengan diri sendiri soal prioritas.') +
        table(['Bentuk', 'Artinya', 'Besok'],
          ['Pertama kosong, kedua panjang', 'Terlalu banyak yang dibuka', 'Berhenti menambah, sambungkan satu'],
          ['Pertama terisi, kedua pendek', 'Alurnya sehat', 'Ambil satu dari daftar ketiga'],
          ['Ketiga terus memanjang', 'Lingkupnya tumbuh', 'Tanyakan mana yang bisa dibuang'],
          ['Tidak berubah tiga hari', 'Ada yang menghambat', 'Sebut hambatannya, minta bantuan']) +
        p('Contoh donasi kita jatuh di baris pertama. Pencatatan donasi tunai terdengar menggoda karena segar, tetapi tabel ini menyuruhmu menahannya.') },
      { id: 'sambung', title: 'Memilih yang disambungkan lebih dulu', body:
        ol('Lihat daftar kedua dan cari rangkaian yang membentuk satu perjalanan. Di sini: memilih program, mengirim donasi, menerima bukti.',
          'Pangkas perjalanan itu sampai yang paling pendek. Satu program saja, satu nominal bebas, bukti berupa teks polos.',
          'Tulis hal yang kurang supaya tersambung, misalnya “program dibaca dari basis data” dan “tombol kirim memanggil server”.',
          'Kerjakan hanya kekurangan itu. Setiap keinginan mempercantik masuk ke daftar ketiga.',
          'Minta seorang pengurus mencobanya di lingkungan uji dengan transaksi tiruan, dan perhatikan tanpa memberi petunjuk.') +
        p('Untuk hal yang menyangkut uang, lingkungan uji itu wajib. Jangan mencoba sambungan pertama memakai pembayaran sungguhan milik donatur. Setelah langkah kelima berhasil, pindahkan ketiganya ke daftar pertama. Dalam satu gerakan, laporanmu berubah dari nol menjadi satu perjalanan utuh.') },
      { id: 'kirim', title: 'Format yang siap dikirim', body:
        p('Kirim daftar ini di tempat orang biasa mencari kabar. Pendek saja, dan selalu dimulai dari yang bisa dicoba.') +
        quote(b('Aplikasi [nama], [tanggal]'), 'Bisa dicoba: [bagian], di [tautan atau tempat].', 'Belum tersambung: [bagian], kurang [hal].', 'Belum dimulai: [bagian].', 'Berikutnya: menyambungkan [bagian], perkiraan [hari]. Yang kubutuhkan: [keputusan atau bantuan].') +
        p('Kalau daftar pertama kosong, tulis “belum ada” apa adanya. Kalimat itu tidak enak diketik, dan justru karena itu ia mendorongmu menyambungkan sesuatu sebelum laporan berikutnya.') },
      { id: 'cek', title: 'Pemeriksaan sebelum mengirim', body:
        checks('Tiga daftarku jujur?',
          'Setiap bagian sudah kucoba hari ini, tidak hanya kuingat',
          'Daftar pertama bisa dipakai tanpa bantuanku',
          'Tidak ada data contoh di daftar pertama',
          'Setiap isi daftar kedua punya satu kekurangan yang disebut',
          'Hal yang baru ditemukan sudah masuk daftar ketiga',
          'Langkah besok berasal dari bentuk daftarnya') +
        p('Pekerjaan yang selesai dalam sehari tidak butuh cara ini, cukup kabari saat jadi. Metode ini paling terasa pada pekerjaan yang berjalan lebih dari seminggu atau dipegang beberapa orang, ketika ingatan setiap orang tentang kata “jadi” mulai berbeda-beda.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w07-18-kesalahan-yang-terlambat-ketahuan',
    title: 'Kesalahan Apa yang Terlambat Kamu Ketahui?',
    excerpt: 'Ada dugaan yang keliru sejak hari pertama dan baru terbongkar jauh sesudahnya. Telusuri kembali perjalanannya untuk menemukan kesempatan yang terlewat.',
    tags: ['Refleksi', 'Pembelajaran'],
    lead: 'Kesalahan yang paling mengajar biasanya kecil saat lahir. Ia menjadi besar karena tidak ada yang bertemu dengannya cukup cepat.',
    sections: [
      { id: 'pilih', title: 'Pilih satu kejadian dan tulis dugaannya', body:
        p('Pikirkan pekerjaan yang pernah harus kamu bongkar setelah berjalan cukup jauh. Kalau belum pernah menulis aplikasi, pakai pengalaman lain: acara yang salah menghitung tamu, tugas kelompok yang ternyata menjawab soal berbeda, atau rak yang tidak muat di pintu.',
          'Tulis dugaan yang ternyata keliru dalam satu kalimat, seolah-olah kamu masih mempercayainya. Misalnya untuk aplikasi absensi: “Setiap karyawan masuk dan pulang pada tanggal yang sama.” Kalimat itu terdengar wajar sampai kamu ingat penjaga malam, yang masuk pukul sepuluh malam dan pulang pukul enam pagi.',
          'Jangan menulis “aku ceroboh”. Itu penilaian tentang dirimu dan tidak bisa diperiksa. Dugaan yang tertulis bisa.') },
      { id: 'telusur', title: 'Telusuri mundur', body:
        p('Sekarang jawab empat pertanyaan ini dengan kejadian, tanggal kira-kira, dan tempat. Semakin konkret, semakin berguna.') +
        ol(b('Kapan dugaan itu masuk ke pekerjaan?') + ' Cari titik paling awal, mungkin sebuah kolom, sebuah kalimat di dokumen, atau sebuah pembelian.',
          b('Siapa yang sebenarnya sudah tahu bahwa itu keliru?') + ' Hampir selalu ada. Penjaga malam tahu jam kerjanya sendiri.',
          b('Kapan orang itu pertama kali melihat hasil kerjamu?') + ' Jarak antara jawaban nomor satu dan nomor tiga adalah umur kesalahan itu.',
          b('Apa yang membuatnya akhirnya ketahuan?') + ' Percobaan, keluhan, kebetulan membaca catatan, atau angka laporan yang aneh?') +
        halve('Mempersempit tempat asalnya', 'Contoh menelusuri absensi yang salah hitung. Angka adalah jumlah karyawan yang mungkin terdampak, sebagai contoh.',
          [80, 'Semua karyawan dicurigai'], [40, 'Yang kantor pusat benar semua'], [12, 'Hanya bagian keamanan yang aneh'], [6, 'Hanya yang bertugas malam']) },
      { id: 'arti', title: 'Yang diungkapkan jawabanmu', body:
        table(['Kalau kamu menjawab…', 'Mungkin ini yang perlu diperhatikan'],
          ['Orang yang tahu tidak pernah diajak bicara', 'Daftar orang yang kamu tanyai terlalu sempit'],
          ['Ia sudah bilang, tetapi aku tidak menangkap', 'Contoh khusus perlu diubah menjadi data uji'],
          ['Ia baru melihat di akhir', 'Tidak ada yang bisa dicoba di tengah jalan'],
          ['Ia melihat, tetapi sungkan berkomentar', 'Hasilnya tampak terlalu jadi atau suasananya kurang aman'],
          ['Tidak ada yang bisa tahu lebih awal', 'Mungkin memang nasib, siapkan cara berubah yang murah']) +
        p('Baris keempat sering luput. Orang bisa duduk di depan layarmu, melihat kesalahannya, dan tetap diam karena mengira perubahan sudah terlambat. Kalau itu yang terjadi, memperlihatkan lebih awal saja belum cukup. Kamu juga perlu mengatakan bahwa bagian itu masih mudah diubah, lalu membuktikannya dengan mengubah satu hal di depan mereka.',
          'Baris terakhir juga perlu diterima. Aturan pemerintah yang berubah di tengah jalan bukan kesalahan yang terlambat ketahuan. Jangan memaksakan pelajaran dari sesuatu yang tidak bisa dilihat siapa pun.') },
      { id: 'ulang', title: 'Kalau bisa mengulang satu hal', body:
        p('Bayangkan kamu kembali ke hari dugaan itu lahir, dan hanya boleh menambahkan satu tindakan yang butuh kurang dari satu jam. Apa yang akan kamu lakukan?',
          'Batas satu jam membuang jawaban seperti “merencanakan lebih matang”. Yang tersisa biasanya sederhana. Untuk absensi: membuat satu layar polos, lalu meminta satu orang dari setiap jenis jam kerja mencatat masuk dan pulang. Untuk acara: menelepon tiga keluarga dan menanyakan berapa orang yang datang.') +
        cycle('Kebiasaan kecil dari satu penyesalan', 'Berlaku untuk dugaan apa pun yang menentukan bentuk pekerjaanmu.', 'Dugaan',
          ['Tulis.', 'Satu kalimat yang bisa dibantah'],
          ['Cari orangnya.', 'Siapa yang paling mungkin membantah?'],
          ['Tunjukkan.', 'Sesuatu yang bisa ia coba'],
          ['Perbarui.', 'Ganti dugaannya, lanjut ke yang berikut']) },
      { id: 'langkah', title: 'Bawa ke pekerjaan hari ini', body:
        p('Buka pekerjaan yang sedang kamu pegang. Tulis tiga dugaan yang paling banyak ditumpangi hal lain. Untuk masing-masing, tulis nama peran yang bisa membantahnya, lalu tanggal terakhir orang itu melihat sesuatu darimu.',
          'Dugaan dengan tanggal paling lama, atau tanpa tanggal sama sekali, adalah tempatmu mulai. Kirim satu pertanyaan hari ini. Contohnya: “Apakah ada yang jam kerjanya melewati tengah malam?” Pertanyaan pendek dengan satu contoh khusus lebih mudah dijawab daripada undangan meninjau seluruh sistem.',
          'Simpan catatan kejadian lamamu di dekat meja atau di berkas proyek. Kamu tetap akan menebak, karena semua pekerjaan dimulai dari tebakan. Yang bisa kamu perpendek adalah jarak antara menebak dan bertemu orang yang tahu jawabannya.') },
    ],
  },
];
