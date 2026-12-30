import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, iceberg, fig, row, node, arr, range, dots, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w30-25-mengganti-satu-bagian',
    title: 'Mengganti Satu Bagian Selagi Layanannya Tetap Berjalan',
    excerpt: 'Aplikasi lama tetap melayani, sementara satu hitungan di dalamnya diganti pelan-pelan. Begini cara kerjanya, berikut sisi tidak enaknya.',
    tags: ['Kode lama', 'Refactoring'],
    lead: 'Pipa bocor di dapur diperbaiki tanpa merobohkan rumah. Penghuninya tetap memasak, hanya satu keran yang ditutup sebentar. Aplikasi yang dipakai setiap hari bisa diperlakukan begitu juga.',
    sections: [
      { id: 'pilih', title: 'Satu hitungan yang paling menyusahkan', body:
        p('Pengelola air bersih di sebuah desa memakai aplikasi yang kamu rawat. Setiap bulan petugas memasukkan angka meter, lalu warga menerima tagihan. Kodenya kusut di mana-mana, tetapi satu hal menyita tenagamu jauh melebihi yang lain: tarif. Hitungannya ada di layar petugas, di cetakan tagihan, di rekap kas, dan di pesan pengingat.',
          'Setiap kali musyawarah desa mengubah tarif, kamu mengejar empat tempat itu. Tahun lalu satu terlewat, dan warga menerima dua angka berbeda untuk bulan yang sama.',
          'Kamu sudah punya daftar aturan dari aplikasi lama. Dari lima puluh baris, kira-kira empat belas menyangkut tarif. Angka ini contoh, tetapi perbandingannya yang penting: kamu hanya perlu memahami empat belas baris sampai tuntas, dan sisanya boleh menunggu.') },
      { id: 'pintu', title: 'Modul baru dengan tugas sempit', body:
        p('Kamu menulis satu modul yang hanya menjawab satu pertanyaan. Diberi golongan pelanggan, jumlah pemakaian, dan bulan, ia mengembalikan nilai tagihan. Ia tidak menyimpan apa pun, tidak mencetak, tidak mengirim pesan.',
          'Tugas sesempit itu disengaja. Modul yang hanya menghitung bisa dicoba ribuan kali dengan data bulan lalu tanpa mengganggu siapa pun. Aplikasi lama tidak dibuang. Ia hanya mulai bertanya ke tempat baru.') +
        fig('Siapa menjawab apa', 'Selama masa perbandingan, warga tetap menerima angka dari hitungan lama.',
          row(node('Angka meter', 'dari petugas'), arr(), node('Hitungan lama', 'dipakai untuk tagihan'), arr('banding'), node('Modul tarif baru', 'hanya dicatat', true))) },
      { id: 'banding', title: 'Dua hitungan berjalan berdampingan', body:
        p('Satu putaran tagihan penuh kamu biarkan keduanya bekerja. Tagihan tetap memakai angka lama. Setiap kali angkanya berbeda, sistem mencatat pelanggan, masukan, dan kedua hasilnya.',
          'Catatan itu kemudian dikelompokkan menurut sebab. Ratusan baris biasanya menyusut menjadi beberapa jenis saja: pembulatan, pelanggan yang pindah golongan di tengah bulan, meter yang diganti. Sebagian besar adalah kekeliruan modulmu, dan kamu membetulkannya. Kadang ada satu dua yang ternyata kekeliruan lama. Untuk yang itu, keputusannya milik pengelola, sebab menyangkut uang warga.',
          'Setelah tidak ada lagi perbedaan yang tidak bisa dijelaskan, barulah angka baru dipakai. Keempat hitungan lama dihapus satu per satu. Penghapusan ini bagian dari pekerjaan. Selama yang lama masih ada, seseorang akan tetap memperbaikinya di tempat yang keliru.') },
      { id: 'temukan', title: 'Satu contoh perbedaan, dibaca sampai habis', body:
        p('Seorang warga tercatat dengan dua angka: hitungan lama Rp48.000, modul baru Rp51.000. Pemakaiannya sama, golongannya sama. Kamu membuka riwayatnya dan menemukan bahwa meternya diganti di tengah bulan. Hitungan lama menjumlahkan pemakaian dari dua meter sebelum menerapkan tarif bertingkat. Modulmu menghitung masing-masing meter sendiri, sehingga jatah tarif murahnya terpakai dengan cara yang keliru.',
          'Aturan itu tidak ada di daftar empat belas baris. Tanpa masa perbandingan, ia akan ditemukan oleh warga yang datang ke kantor desa membawa kertas tagihan. Sekarang ia ditemukan olehmu, di layar catatan, sebelum satu rupiah pun salah ditagih.') },
      { id: 'harga', title: 'Harga yang jarang disebut', body:
        p('Cara ini punya sisi yang menjemukan, dan lebih baik kamu tahu sejak awal.') +
        table(['Yang kamu rasakan', 'Kenapa terjadi', 'Yang menolong'],
          ['Dua gaya kode dalam satu aplikasi', 'Yang baru dan yang lama harus berdampingan', 'Batas yang jelas: modul baru punya foldernya sendiri'],
          ['Modul rapi menerima data berantakan', 'Tabelnya masih yang lama', 'Satu fungsi penerjemah di pintu masuk'],
          ['Tidak ada yang bisa dipamerkan', 'Dari meja petugas semuanya tampak sama', 'Tunjukkan lama pengerjaan perubahan tarif berikutnya'],
          ['Terasa lambat', 'Sebagian besar waktu habis untuk memeriksa', 'Rayakan setiap hitungan lama yang terhapus']) +
        p('Baris ketiga sering mematahkan semangat. Orang yang membiayai pekerjaanmu tidak melihat layar baru. Maka sejak awal sebutkan apa yang akan berubah bagi mereka: “Kalau tarif berubah lagi, saya cukup mengubah satu tempat, dan tidak ada warga yang menerima dua angka.”') },
      { id: 'untung', title: 'Kenapa tetap layak', body:
        p('Keuntungannya datang lebih awal daripada menulis ulang semuanya. Begitu tarif selesai, perubahan tarif berikutnya sudah lebih ringan, walaupun bagian lain masih kusut. Pada proyek yang dimulai dari nol, kamu menunggu sampai hampir semuanya jadi sebelum ada satu orang pun yang terbantu.',
          'Risikonya juga lebih kecil dan lebih mudah dibatalkan. Kalau angka baru ternyata bermasalah, kamu kembali ke hitungan lama untuk satu bagian itu. Layanan air tidak ikut berhenti.') },
      { id: 'batas', title: 'Kapan cara ini sulit dipakai', body:
        p('Penggantian sebagian butuh celah untuk memisahkan. Kalau hitungan tarif bercampur dengan perintah menyimpan dan mencetak dalam satu fungsi panjang, kamu perlu merapikan sedikit dulu supaya hitungannya bisa dipanggil sendiri. Kalau seluruh landasan aplikasinya sudah tidak bisa dijalankan, celah itu mungkin memang tidak ada.',
          'Untuk selebihnya, coba langkah pertamanya hari ini. Tulis satu kalimat dengan pola ini: “Diberi …, bagian ini mengembalikan …”. Kalau kalimatnya selesai tanpa kata “dan juga”, kamu sudah menemukan bagian yang siap diganti.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w30-26-ternyata-hitungan-lama-yang-salah',
    title: 'Tiga Perbedaan Tersisa, dan Ternyata Hitungan Lama yang Salah',
    excerpt: 'Kamu mencari kesalahan di modul barumu dan malah menemukan kesalahan lama yang sudah berjalan bertahun-tahun. Apa yang dilakukan sebelum membetulkannya?',
    tags: ['Kode lama', 'Komunikasi'],
    lead: 'Sebelas perbedaan sudah kamu akui sebagai kesalahanmu. Tiga yang terakhir kamu periksa dua kali, lalu sekali lagi. Angkamu benar. Yang keliru adalah angka yang selama ini dipercaya semua orang.',
    sections: [
      { id: 'momen', title: 'Saat angkanya tidak mau salah', body:
        p('Gedung parkir di dekat pasar memakai dua hitungan sekaligus: yang lama untuk menagih, yang baru hanya untuk dicatat. Kamu menelusuri perbedaannya satu demi satu. Kendaraan menginap, karcis hilang, motor yang masuk dua kali. Semuanya kekeliruan modulmu, dan semuanya sudah kamu betulkan.',
          'Tersisa tiga jenis. Salah satunya begini: kendaraan yang keluar tepat pada pergantian jam ditagih satu jam lebih banyak oleh hitungan lama. Kamu membaca papan tarif di pintu masuk, menghitung dengan tangan, dan hasilnya sama dengan modul baru.',
          'Artinya sebagian pengendara membayar lebih, entah sejak kapan. Kursor kamu sudah berada di baris yang salah itu. Membetulkannya hanya butuh satu karakter.') },
      { id: 'tahan', title: 'Kenapa jangan langsung dibetulkan', body:
        p('Dari kursimu ini cacat kode. Dari kursi pengelola, ini soal uang yang sudah diterima, laporan yang sudah ditandatangani, dan mungkin setoran bagi hasil ke pemilik lahan. Mengubahnya diam-diam membuat pendapatan bergeser tanpa penjelasan, dan orang pertama yang ditanya adalah petugas di loket.',
          'Ada kemungkinan lain juga. Yang tampak keliru bagimu bisa jadi kesepakatan yang tidak pernah ditulis. Papan tarifnya mungkin yang ketinggalan. Kamu belum tahu, dan kode tidak bisa memberitahumu.') +
        vs('Satu temuan, dua arti', 'Bagi kamu', 'Bagi pengelola',
          ['Salah satu tanda pembanding', 'Uang orang yang tertagih lebih'],
          ['Betulkan sekarang', 'Sejak kapan, dan berapa banyak?'],
          ['Modul baru menang', 'Siapa yang perlu diberi tahu?']) },
      { id: 'sepuluh', title: 'Sepuluh menit sebelum berdiri dari kursi', body:
        story('Dari temuan ke meja pengelola', 'Urutan contoh. Tujuannya datang dengan bahan, tanpa membawa vonis.',
          { at: 'Menit 0', title: 'Simpan satu contoh', text: 'Jam masuk, jam keluar, angka lama, angka baru.' },
          { at: 'Menit 2', title: 'Hitung dengan tangan', text: 'Pakai papan tarif, supaya bisa diikuti siapa pun.' },
          { at: 'Menit 5', title: 'Cari seberapa sering', text: 'Berapa kali muncul selama masa perbandingan?', tag: 'pasti ditanya' },
          { at: 'Menit 8', title: 'Samakan dulu', text: 'Buat modul baru meniru perilaku lama untuk kasus ini.' },
          { at: 'Menit 10', title: 'Minta waktu bicara', text: 'Langsung ke pengelola, jangan lewat grup ramai.', mood: 'up' }) +
        p('Langkah keempat terasa janggal: menulis ulang kekeliruan dengan sengaja. Alasannya, kamu sedang memindahkan hitungan, dan satu pemindahan sebaiknya tidak membawa perubahan perilaku sekaligus. Kalau besok angka pendapatan berubah, kamu ingin tahu pasti sebabnya. Beri komentar yang jelas supaya tidak ada yang mengira itu tidak sengaja.') },
      { id: 'bicara', title: 'Kalimat yang membuka pembicaraan', body:
        p('Temuan seperti ini mudah terdengar sebagai tuduhan kepada pembuat aplikasi lama atau kepada petugas. Mulai dari kejadian, lalu serahkan pilihannya.') +
        chat('Di ruang pengelola', 'Tidak ada kata “salah siapa” di percakapan ini.',
          { who: 'Kamu', text: 'Ini soal hitungan yang lama. Mobil yang keluar persis jam tiga tertagih sampai jam empat. Contohnya ini.', me: true },
          { who: 'Pengelola', text: 'Banyak?' },
          { who: 'Kamu', text: 'Selama dua minggu perbandingan, 19 kendaraan. Mau tetap begini, atau mengikuti papan tarif?', me: true },
          { who: 'Pengelola', text: 'Ikuti papan. Tapi mulai tanggal satu, biar laporannya bersih.' }) +
        p('Perhatikan jawaban terakhir. Tanggal satu adalah hal yang tidak akan terpikir dari depan editor. Keputusan soal waktu, pemberitahuan, dan pengembalian uang memang tempatnya di sana.') },
      { id: 'ragu', title: 'Kalau pengelola memilih membiarkannya', body:
        p('Bisa jadi jawabannya mengejutkan: “Biarkan saja dulu.” Jangan buru-buru menyimpulkan ada niat buruk. Mungkin papan tarif memang akan diganti, atau ada perjanjian dengan pemilik lahan yang menyebut pembulatan ke atas. Minta alasannya dalam satu kalimat dan tuliskan di komentar kodenya. Aturan yang tadinya tampak seperti cacat kini punya penjelasan.',
          'Kalau alasannya tidak ada dan pengendara jelas dirugikan, ulangi risikonya dengan tenang. Selisih yang kecil untuk satu mobil menjadi keluhan besar ketika seseorang memotret papan tarif dan karcisnya berdampingan. Sampaikan itu, catat bahwa sudah disampaikan, dan tawarkan tanggal untuk membicarakannya lagi.',
          'Yang sebaiknya tidak terjadi adalah kamu menyimpan temuan itu sendirian. Pengetahuan yang hanya ada di kepalamu akan hilang bersama kesibukan pekan berikutnya, dan orang lain akan menemukannya lagi dari awal, mungkin pada waktu yang jauh lebih buruk.') },
      { id: 'sesudah', title: 'Setelah keputusan diambil', body:
        ol('Tulis keputusannya di tiket: apa yang diubah, siapa yang memutuskan, dan mulai kapan.',
          'Ubah aturan itu sebagai rilis tersendiri, terpisah dari peralihan modul.',
          'Beri tahu petugas loket sebelum tanggalnya, karena merekalah yang akan ditanya pengendara.',
          'Tambahkan tes dengan contoh jam yang tepat, supaya kekeliruan lama tidak lahir kembali.') +
        p('Kalau temuannya menyangkut hal yang lebih berat, misalnya data pribadi yang bocor atau kewajiban pajak, jangan menunggu jadwal rapat. Sampaikan hari itu juga kepada orang yang berwenang, dan biarkan mereka melibatkan pihak yang paham aturannya.',
          'Temuan semacam ini kerap menjadi hasil paling berharga dari seluruh masa perbandingan. Kode barumu belum dipakai siapa pun, dan ia sudah membantu.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w30-27-mulai-dari-yang-paling-sakit',
    title: 'Mulai dari yang Paling Sakit, Jangan dari yang Paling Asyik',
    excerpt: 'Urutan mengganti bagian lama menentukan kapan manfaatnya terasa, dan apa yang tersisa kalau proyeknya terpaksa berhenti di tengah jalan.',
    tags: ['Prioritas', 'Refactoring'],
    lead: 'Selalu ada bagian yang mengundang untuk dikerjakan lebih dulu: kecil, bersih, dan memakai alat baru yang ingin kamu coba. Sayangnya, tidak ada seorang pun yang mengeluhkan bagian itu.',
    sections: [
      { id: 'prinsip', title: 'Pertanyaan “kalau berhenti hari ini”', body:
        p('Pekerjaan merapikan jarang mendapat waktu sebanyak yang dijanjikan. Permintaan mendesak datang, orang pindah, anggaran dialihkan. Karena itu ada satu pertanyaan yang layak diajukan pada setiap rencana: kalau pekerjaan ini dihentikan setelah bagian pertama, siapa yang sudah terbantu?',
          'Pada penulisan ulang total, jawabannya hampir selalu “belum ada”. Pada penggantian sebagian, jawabannya tergantung urutan. Kalau bagian pertama adalah yang paling sering menghambat, tim sudah bekerja lebih ringan sejak saat itu, dan apa pun yang terjadi kemudian tidak menghapusnya.') },
      { id: 'contoh', title: 'Penginapan dengan empat bagian tua', body:
        p('Sebuah penginapan kecil punya aplikasi dengan empat bagian yang ingin kamu ganti. Laporan statistik paling menyenangkan, sebab grafiknya bisa dibuat cantik. Pengaturan pengguna paling mudah. Kalender kamar paling menakutkan. Catatan tamu biasa saja.',
          'Kamu lalu melihat pekerjaan tiga bulan terakhir dan menandai bagian mana yang membuat setiap tiket tertahan.') +
        dots('Seberapa sering bagian ini menghambat', 'Kesan contoh dari riwayat tiket. Lima titik berarti hampir setiap pekerjaan tertahan di sana.',
          ['Kalender kamar', 5, 'Tarif akhir pekan, tamu rombongan, dan kamar rusak semua lewat sini'],
          ['Catatan tamu', 2, 'Sesekali, saat ada pertanyaan soal tamu lama'],
          ['Pengaturan pengguna', 1, 'Dibuka ketika ada pegawai baru'],
          ['Laporan statistik', 1, 'Dibaca sebulan sekali, jarang diubah']) +
        p('Urutannya jadi terang, dan tidak enak. Yang menakutkan ada di paling atas. Rasa takut itu sendiri petunjuk: orang takut pada bagian yang sering melukai mereka.') },
      { id: 'kenapa', title: 'Kenapa rasa sakit penunjuk yang baik', body:
        p('Bagian yang sering menghambat punya dua sifat yang menguntungkanmu. Pertama, ia sering disentuh, jadi perbaikannya langsung dipakai pada tiket berikutnya. Kedua, ia sering dibicarakan, jadi orang yang tahu aturannya masih mudah dicari. Bagian yang sepi biasanya sebaliknya: tidak ada yang ingat kenapa kodenya begitu.',
          'Ada pula alasan yang lebih manusiawi. Setelah kalender beres, pemilik penginapan melihat permintaannya selesai lebih cepat. Kepercayaan itu yang membelikan waktu untuk bagian kedua. Grafik yang cantik tidak membeli apa-apa.') },
      { id: 'kecilkan', title: 'Sakit, tetapi potong sekecil mungkin', body:
        p('“Mulai dari yang paling sakit” mudah disalahartikan sebagai “mulai dari yang paling besar”. Kalender kamar terlalu luas untuk satu langkah. Pecah lagi sampai kamu menemukan potongan yang bisa selesai dalam satu atau dua pekan.') +
        range('Mengecilkan langkah pertama', 'Taksiran contoh. Cari potongan yang tetap mengurangi keluhan.', 'pekan', 16,
          { name: 'Seluruh kalender', from: 10, to: 16, note: 'terlalu lama tanpa hasil' },
          { name: 'Hitungan tarif per malam', from: 3, to: 5, note: 'masih terasa besar' },
          { name: 'Tarif akhir pekan saja', from: 1, to: 2, note: 'mulai di sini' }) +
        p('Tarif akhir pekan mungkin hanya sepotong kecil, tetapi itulah yang paling sering diminta berubah. Potongan yang tepat adalah yang kecil ukurannya dan tetap terasa hilangnya.') },
      { id: 'asyik', title: 'Mengenali pilihan yang datang dari rasa asyik', body:
        p('Tidak ada yang salah dengan menyukai pekerjaan. Hanya saja rasa suka pandai menyamar menjadi alasan teknis. “Laporan paling mandiri, jadi cocok untuk percobaan” terdengar masuk akal, dan kadang memang benar. Uji dengan satu pertanyaan: siapa di penginapan yang akan mengucapkan terima kasih kalau bagian itu selesai?',
          'Kalau kamu bisa menyebut orangnya dan apa yang berubah dalam harinya, lanjutkan. Resepsionis yang tidak perlu lagi menghitung tarif akhir pekan dengan kalkulator adalah jawaban yang kuat. Kalau satu-satunya orang yang terbayang adalah dirimu sendiri, simpan bagian itu untuk hari yang longgar.',
          'Rasa takut juga perlu diperiksa dengan cara serupa. Tim sering berkata, “Kalender nanti saja, terlalu berisiko.” Tanyakan apa yang membuatnya berisiko. Kalau jawabannya aturan yang belum dipahami, menunda tidak akan membuatnya lebih dipahami. Yang bisa dilakukan sekarang adalah memilih satu aturan dan mempelajarinya.') },
      { id: 'lain', title: 'Prinsip yang sama di klinik gigi', body:
        p('Kamu datang dengan satu gigi berlubang yang membuatmu sulit tidur dan beberapa gigi yang warnanya kusam. Dokter yang baik menangani lubang itu dulu. Pemutihan bisa dijadwalkan belakangan, dan kalau kamu tidak kembali, setidaknya kamu sudah bisa tidur.',
          'Perhatikan juga batasnya. Kalau ada infeksi yang harus ditenangkan sebelum tindakan, dokter mendahulukannya walaupun bukan itu yang kamu keluhkan. Di kode pun begitu.') },
      { id: 'batas', title: 'Kapan urutannya boleh dibalik', body:
        ul('Timmu belum pernah mengganti bagian secara bertahap. Satu latihan pada bagian yang jinak, dibatasi beberapa hari, boleh mendahului.',
          'Bagian yang sakit bergantung pada fondasi lain, misalnya data kamar yang ganda. Bereskan fondasi itu secukupnya.',
          'Ada bagian yang jarang disentuh tetapi berbahaya, seperti celah keamanan. Bahaya mengalahkan frekuensi.',
          'Bagian yang paling sakit akan segera dihentikan penggunaannya. Tahan sebentar, jangan mengobati yang akan pergi.') +
        p('Di luar empat keadaan itu, ikuti keluhannya. Hari ini, buka lima tiket terakhir yang terasa berat dan tulis satu kata untuk masing-masing: nama bagian yang menahannya. Kata yang paling sering muncul adalah calon pertamamu.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w30-28-bertahap-tanpa-risiko',
    title: 'Mitos: Mengganti Kode Sedikit demi Sedikit Pasti Aman',
    excerpt: 'Cara bertahap mengecilkan kejutan besar, lalu membawa risiko jenis lain: pekerjaan yang berhenti separuh dan tim yang merawat dua cara sekaligus.',
    tags: ['Mitos', 'Kode lama'],
    lead: 'Menyeberang sungai dari batu ke batu memang lebih aman daripada sekali lompat. Orang lupa bahwa kaki juga bisa kram tepat di batu ketiga, dengan arus di depan dan di belakang.',
    sections: [
      { id: 'benar', title: 'Kenapa mitos ini mudah dipercaya', body:
        p('Kamu baru saja selamat dari rencana menulis ulang semuanya. Dibandingkan dengan itu, mengganti satu bagian terasa seperti pilihan orang dewasa. Setiap langkahnya kecil, bisa dibatalkan, dan layanan tidak berhenti.',
          'Semua itu benar. Yang keliru adalah kesimpulan berikutnya, bahwa karena setiap langkah aman, seluruh perjalanannya aman. Risikonya pindah tempat. Ledakan besar di hari peluncuran digantikan oleh sesuatu yang jauh lebih sunyi.') },
      { id: 'contoh', title: 'Perpustakaan dengan dua cara menghitung denda', body:
        p('Aplikasi perpustakaan daerah menghitung denda keterlambatan di tiga layar. Kamu membuat modul denda baru dan memasangnya di layar pengembalian. Hasilnya bagus. Sebelum dua layar lain dipindahkan, kepala perpustakaan meminta fitur pemesanan ruang baca, dan perhatianmu berpindah.',
          'Setengah tahun kemudian aturan denda berubah: hari libur tidak dihitung. Rekan yang baru bergabung menemukan modul baru, mengubahnya, dan menganggap selesai. Layar perpanjangan masih memakai hitungan lama. Anggota yang sama kini melihat dua angka, tergantung petugas membuka layar yang mana.',
          'Sebelum penggantian dimulai, hitungannya tiga salinan yang seragam. Setelah separuh jalan, ada dua cara yang berbeda, dan orang harus tahu keduanya.') +
        iceberg('Yang ikut lahir bersama modul baru', 'Semua ini hilang ketika yang lama dihapus, dan bertahan selama penghapusannya ditunda.', 'Satu layar memakai hitungan yang rapi',
          'Penerjemah data dari tabel lama', 'Dua tempat yang harus diubah saat aturan berganti', 'Penjelasan tambahan untuk setiap orang baru', 'Keraguan: yang mana yang benar?') },
      { id: 'harga', title: 'Harga berhenti di tengah', body:
        p('Keadaan separuh jalan punya sifat yang menyebalkan: ia stabil. Aplikasinya berfungsi, tidak ada alarm, dan tidak ada orang di luar tim yang tahu. Maka tidak ada tekanan untuk menyelesaikannya.',
          'Kalau ini terjadi pada tiga bagian sekaligus, timmu merawat enam cara kerja. Orang yang datang belakangan tidak bisa menebak mana yang dianut. Ia akan meniru berkas pertama yang ditemukannya, dan kemungkinan besar itu yang lama, sebab yang lama masih lebih banyak.',
          'Pada titik tertentu seseorang akan berkata bahwa kodenya sudah terlalu campur aduk dan sebaiknya dimulai dari nol. Lingkaran itu kembali ke awal.') },
      { id: 'tanda', title: 'Tanda penggantianmu mulai mengering', body:
        ul('Tidak ada perubahan pada sisa pemindahan selama sebulan, dan tidak ada yang menanyakannya.',
          'Orang mulai berkata “untuk sekarang pakai dua-duanya”.',
          'Bagian kedua sudah dimulai padahal bagian pertama masih punya pemakai lama.',
          'Layar baru dibuat dengan cara lama karena “contohnya lebih banyak”.') +
        p('Tanda terakhir paling jelas. Selama jumlah pemakai cara lama masih bertambah, kamu sedang mundur walaupun terasa berjalan. Hitung sesekali: berapa tempat yang masih memanggil kode lama pekan lalu, dan berapa hari ini? Satu angka itu lebih jujur daripada status di papan tugas.') },
      { id: 'ganti', title: 'Kepercayaan yang lebih berguna', body:
        p('Pegang yang ini: penggantian bertahap aman sejauh setiap bagiannya benar-benar ditutup. Bagian pertama belum selesai ketika modul baru dipakai. Ia selesai ketika kode lama terakhir untuk urusan itu sudah hilang dari proyek.') +
        cycle('Satu putaran yang utuh', 'Jangan membuka putaran berikutnya sebelum nomor empat tercapai.', 'Satu bagian',
          ['Buat', 'modul baru untuk satu urusan.'], ['Bandingkan', 'hasilnya dengan yang lama.'], ['Alihkan', 'semua pemakainya, tanpa kecuali.'], ['Hapus', 'yang lama sampai habis.']) +
        p('Aturan ini terdengar kaku, dan justru kekakuannya yang menolong. Dengan satu putaran terbuka, orang selalu bisa menjawab pertanyaan “sekarang kita sedang di mana?”. Kalau ada urusan mendesak, kamu tahu persis apa yang tertinggal.') },
      { id: 'jaga', title: 'Empat pagar yang murah', body:
        ul('Tulis daftar pemakai kode lama sejak awal, lalu coret satu per satu. Daftar yang belum kosong berarti belum selesai.',
          `Tandai yang lama dengan jelas, misalnya komentar ${c('@deprecated')} yang menyebut penggantinya. Banyak editor akan mencoret namanya di layar.`,
          'Buat tiket penghapusan bersamaan dengan tiket pembuatan, dan sebut tanggal wajarnya.',
          'Kalau terpaksa berhenti lama, tinggalkan catatan satu paragraf di dekat kodenya: mana yang dipakai untuk pekerjaan baru, dan apa yang belum dipindah.') +
        p('Pagar keempat paling sering dilupakan, karena orang yang berhenti selalu yakin akan segera kembali.') },
      { id: 'tanya', title: 'Sebelum membuka bagian berikutnya', body:
        p('Ajukan satu pertanyaan kepada rekan yang tidak ikut mengerjakan: “Kalau aturan denda berubah besok, berkas mana yang kamu buka?” Kalau jawabannya satu nama, bagian itu sudah tertutup. Kalau ia menyebut dua, tunda dulu rencana berikutnya.') },
      { id: 'kapan', title: 'Kapan mitos ini nyaris benar', body:
        p('Pada bagian yang pemakainya hanya satu, risiko berhenti di tengah hampir tidak ada. Kamu memindahkan, menghapus, dan selesai dalam hari yang sama. Begitu juga bila bahasamu punya pemeriksa tipe yang ketat dan semua pemanggil ada dalam satu proyek: alat akan menunjukkan siapa yang belum pindah.',
          'Untuk urusan yang lebih menyebar, cari dulu sisa penggantian yang sekarang masih terbuka di proyekmu. Kalau ada, menutupnya lebih bernilai daripada memulai yang baru.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w30-29-lima-langkah-mengganti-bagian',
    title: 'Lima Langkah Mengganti Satu Bagian, dari Pintu sampai Hapus',
    excerpt: 'Panduan bertahap dengan contoh hitungan ongkos kirim: satu pintu masuk, modul baru, masa banding, peralihan, lalu penghapusan yang sungguhan.',
    tags: ['Refactoring', 'Praktik'],
    lead: 'Siapkan satu hitungan yang disalin di beberapa tempat dan membuatmu mengeluh. Kita akan menggantinya sampai yang lama benar-benar hilang, memakai ongkos kirim toko tanaman sebagai contoh.',
    sections: [
      { id: 'siap', title: 'Yang perlu ada sebelum mulai', body:
        p('Kamu butuh tiga hal. Daftar aturan ongkos kirim yang sudah ditanyakan kepada pemilik toko. Tempat mencatat perbedaan yang bisa kamu baca, entah tabel khusus atau berkas log. Dan satu orang yang berwenang memutuskan ketika dua angka sama-sama masuk akal.',
          'Yang ketiga sering terlewat. Tanpa orang itu, pekerjaanmu akan berhenti di langkah empat dengan setumpuk perbedaan yang tidak bisa kamu putuskan sendiri. Sebut namanya sejak awal dan beri tahu bahwa akan ada beberapa pertanyaan pendek dalam dua atau tiga pekan mendatang.') },
      { id: 'pintu', title: 'Langkah 1: kumpulkan pemanggil ke satu pintu', body:
        p('Toko tanaman itu menghitung ongkos kirim di keranjang, di halaman kasir, dan di cetakan faktur. Sebelum menulis yang baru, buat satu fungsi yang memanggil hitungan lama, lalu arahkan ketiga tempat itu ke sana.') +
        pre(`export function ongkir(pesanan) {
  return ongkirLama(pesanan);
}`) +
        p('Tidak ada perilaku yang berubah, jadi langkah ini aman dirilis sendiri. Kalau ketiga salinannya ternyata sudah berbeda, kamu akan mengetahuinya di sini. Catat bedanya dan tanyakan kepada pemilik toko mana yang dianggap benar sebelum menyatukannya.') },
      { id: 'baru', title: 'Langkah 2: tulis modul baru di balik pintu', body:
        p('Modul baru menerima data yang sama dan mengembalikan angka. Hanya itu. Tulis tesnya dari daftar aturan yang sudah kamu kumpulkan: pot besar dihitung dua paket, tanaman hidup tidak dikirim hari Sabtu, pelanggan di kecamatan yang sama gratis.',
          'Pakai bilangan bulat rupiah untuk uang. Selisih kecil akibat pecahan desimal akan membanjiri catatan perbandinganmu nanti.') },
      { id: 'banding', title: 'Langkah 3: jalankan keduanya, pakai yang lama', body:
        pre(`export function ongkir(pesanan) {
  const lama = ongkirLama(pesanan);
  try {
    const baru = ongkirBaru(pesanan);
    if (baru !== lama) {
      catat('beda-ongkir', { id: pesanan.id, lama, baru });
    }
  } catch (galat) {
    catat('galat-ongkir', { id: pesanan.id, pesan: String(galat) });
  }
  return lama;
}`) +
        p('Dua hal menjaga pembeli tetap tidak terganggu. Pertama, galat pada modul baru ditangkap, jadi pesanan tetap jalan. Kedua, yang dikembalikan selalu angka lama.',
          'Pastikan modul baru hanya menghitung. Kalau ia juga menyimpan data, memesan kurir, atau mengirim pesan, pembeli bisa menerima semuanya dua kali. Perhatikan pula isi catatannya: nomor pesanan cukup, alamat dan nomor telepon tidak perlu ikut. Bila hitungannya berat, jalankan perbandingan hanya untuk sebagian pesanan.') },
      { id: 'jelaskan', title: 'Langkah 4: jelaskan setiap perbedaan, lalu beralih', body:
        p('Kelompokkan catatan menurut sebabnya. Setiap jenis harus berakhir dengan salah satu dari tiga keputusan.') +
        table(['Perbedaan contoh', 'Sebab', 'Keputusan'],
          ['Pot besar lebih murah', 'Modul baru lupa aturan dua paket', 'Betulkan modul baru'],
          ['Faktur selisih seribu', 'Pembulatan lama berbeda per layar', 'Pemilik memilih satu cara'],
          ['Pesanan 2 tahun lalu berbeda', 'Tarif lama sudah tidak berlaku', 'Abaikan, tulis alasannya']) +
        p('Berapa lama masa bandingnya? Ukur dengan putaran usahanya. Dua pekan mungkin cukup untuk toko yang ramai, tetapi aturan akhir bulan hanya muncul di akhir bulan. Kalau tidak bisa menunggu, masukkan pesanan lama sebagai bahan uji.',
          'Saat beralih, cukup ubah nilai yang dikembalikan. Biarkan perbandingannya berjalan beberapa hari lagi, dan siapkan cara kembali yang bisa dilakukan dalam hitungan menit.') },
      { id: 'macet', title: 'Kalau perbedaannya terlalu banyak', body:
        p('Hari pertama masa banding bisa mengecilkan hati. Catatanmu mungkin berisi ratusan baris. Jangan membacanya dari atas. Ambil sepuluh baris acak, cari satu sebab yang paling sering muncul, betulkan, lalu kosongkan catatan dan mulai lagi. Satu sebab biasanya menghapus sebagian besar baris sekaligus.',
          'Kalau setelah beberapa putaran jumlahnya tidak juga turun, periksa langkah satu. Sering kali data yang diterima kedua fungsi ternyata tidak sama, misalnya yang lama membaca alamat terbaru sedangkan yang baru membaca alamat saat pesanan dibuat. Membetulkan hitungan tidak akan menolong selama masukannya berbeda.') },
      { id: 'hapus', title: 'Langkah 5: hapus yang lama', body:
        p(`Hapus ${c('ongkirLama')}, hapus pencatat perbandingannya, hapus tes yang hanya menguji keduanya sama. Cari namanya di seluruh proyek, termasuk skrip dan tugas terjadwal yang mudah terlupa.`,
          'Jangan menyimpan kode lama sebagai komentar “untuk jaga-jaga”. Riwayat Git sudah menyimpannya, dan kode yang dikomentari hanya membuat pembaca berikutnya ragu.') },
      { id: 'periksa', title: 'Daftar periksa per langkah', body:
        checks('Satu bagian dianggap selesai kalau',
          'Semua pemanggil lewat satu pintu.',
          'Modul baru tidak menyimpan, mengirim, atau mencetak apa pun.',
          'Setiap jenis perbedaan punya sebab dan keputusan tertulis.',
          'Hasil baru sudah dipakai melewati satu putaran usaha.',
          'Kode lama dan pencatatnya sudah hilang dari proyek.') +
        p('Kelima langkah ini cocok untuk urusan yang bentuknya hitungan atau pencarian. Untuk bagian yang tugasnya menulis data, seperti menyimpan pesanan, membandingkan jauh lebih rumit, karena kamu harus mencegah efek ganda. Mulailah dari hitungan dulu sampai timmu terbiasa.',
          'Langkah pertama biasanya muat dalam satu sore. Kerjakan itu saja hari ini, dan rilis.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w30-30-penggantian-berhenti-di-tengah',
    title: 'Penggantian Mana di Proyekmu yang Berhenti di Tengah Jalan?',
    excerpt: 'Hampir setiap proyek berumur punya cara lama dan cara baru yang hidup serumah. Telusuri kenapa berhenti, dan putuskan mau diapakan.',
    tags: ['Refleksi', 'Kode lama'],
    lead: 'Cari dua folder dengan nama yang mirip. Mungkin yang satu berakhiran “baru”, “v2”, atau “next”. Kapan terakhir kali seseorang memindahkan sesuatu dari yang satu ke yang lain?',
    sections: [
      { id: 'cari', title: 'Temukan dulu pasangannya', body:
        p('Penggantian yang terhenti tidak selalu diberi label. Coba ingat hal yang punya dua cara di proyekmu: dua cara memanggil server, dua komponen tombol, dua tempat menyimpan pengaturan, dua pustaka tanggal.',
          'Pilih satu pasangan untuk direnungkan. Pilih yang pernah kamu ikuti langsung, supaya jawabannya berasal dari ingatanmu sendiri.') +
        table(['Jejak yang mudah dicari', 'Artinya'],
          ['Nama berakhiran “v2”, “new”, “lama”', 'Pernah ada niat mengganti'],
          ['Komentar “sementara, sampai semua pindah”', 'Perpindahannya punya rencana'],
          ['Dua pustaka untuk urusan yang sama', 'Yang kedua datang, yang pertama belum pergi']) },
      { id: 'baru', title: 'Bayangkan kamu orang baru', body:
        p('Sekarang pinjam mata orang yang bergabung besok pagi. Ia diminta menambah satu layar jadwal di aplikasi bioskop kecil dan menemukan dua cara mengambil data film. Bagaimana ia tahu mana yang harus dipakai?') +
        chat('Hari pertama seseorang', 'Kalau jawabannya hanya ada di kepalamu, aturannya belum tertulis.',
          { who: 'Orang baru', text: 'Ada folder data dan data-baru. Aku pakai yang mana?' },
          { who: 'Kamu', text: 'Yang baru. Eh, tapi untuk jadwal masih yang lama. Kecuali jadwal pratayang.', me: true },
          { who: 'Orang baru', text: 'Itu ditulis di mana?' }) +
        ul(`${b('Ia bisa tahu dari nama atau komentar.')} Keadaannya masih terkendali. Kamu tinggal menjadwalkan sisanya.`,
          `${b('Ia harus bertanya kepadamu.')} Kamu adalah dokumentasinya. Satu paragraf di dekat kode bisa menggantikanmu.`,
          `${b('Ia akan meniru berkas terdekat.')} Berarti cara lama masih bertambah setiap bulan, dan jaraknya makin jauh.`) },
      { id: 'sebab', title: 'Apa yang membuatnya berhenti?', body:
        p('Jawab jujur, dan usahakan menyebut kejadian. “Tidak ada waktu” hampir selalu benar dan hampir tidak pernah membantu.') +
        ul(`${b('Ada fitur mendesak, lalu tidak ada yang kembali.')} Berarti sisa pekerjaannya tidak pernah menjadi tiket yang terlihat. Ia hidup sebagai niat.`,
          `${b('Orang yang memulainya pindah.')} Rencananya ikut pergi. Tanyakan apakah masih bisa dihubungi, sebab lima menit darinya mungkin menghemat satu pekan.`,
          `${b('Bagian yang tersisa ternyata paling sulit.')} Ini sebab yang paling jujur. Yang mudah dipindahkan dulu, dan sisanya menyimpan aturan yang belum dipahami.`,
          `${b('Manfaatnya tidak terasa.')} Bisa jadi penggantiannya memang tidak perlu, dan berhenti adalah keputusan yang tepat yang belum diakui.`) },
      { id: 'awal', title: 'Dulu, janji apa yang membuatnya dimulai?', body:
        p('Cari pesan atau tiket pertama yang mengusulkan cara baru itu. Biasanya ada satu kalimat yang penuh harap: lebih cepat, lebih mudah diuji, lebih konsisten. Bandingkan dengan keadaan sekarang di bagian yang sudah pindah.',
          'Kalau janjinya terbukti di sana, kamu punya alasan kuat untuk meneruskan, dan alasan itu bisa disampaikan kepada orang yang mengatur jadwal. Kalau janjinya tidak terbukti, tanyakan apakah karena baru separuh yang pindah atau karena caranya memang tidak cocok. Dua jawaban itu mengarah ke keputusan yang bertolak belakang.',
          'Kalau tidak ada yang ingat janjinya sama sekali, anggap itu jawaban juga. Penggantian tanpa tujuan yang bisa disebut sulit diselesaikan, sebab tidak ada yang tahu kapan ia sudah cukup.') },
      { id: 'ongkos', title: 'Berapa ongkos hidup berdua?', body:
        p('Ingat tiga bulan terakhir. Pernahkah satu perubahan harus dibuat dua kali karena ada dua cara? Pernahkah ada kekeliruan yang muncul karena seseorang membetulkan di sisi yang salah? Berapa kali pertanyaan “pakai yang mana” diajukan?',
          'Kalau ketiganya nol, pasangan itu mungkin cukup rukun. Tulis saja aturannya dan lanjutkan hidup. Kalau salah satunya sering, keadaan separuh jalan ini sedang memungut biaya, dan biayanya tidak akan turun dengan sendirinya.') },
      { id: 'putus', title: 'Tiga jalan keluar yang sama terhormatnya', body:
        vs('Pilih satu, lalu tulis', 'Kalau keadaannya…', 'Maka…',
          ['Sisanya sedikit dan dipahami', 'Selesaikan dan hapus yang lama'],
          ['Cara baru ternyata tidak lebih baik', 'Mundur: hapus yang baru'],
          ['Sisanya besar, belum ada waktu', 'Bekukan: tulis aturan dan tanggal tinjau']) +
        p('Jalan kedua jarang diucapkan karena terasa seperti kalah. Padahal menghapus cara baru yang hanya dipakai dua layar bisa selesai dalam sehari, dan setelah itu semua orang kembali punya satu cara. Kerapian datang dari keseragamannya, dan umur kodenya tidak banyak berpengaruh.',
          'Jalan ketiga juga sah, asalkan benar-benar tertulis. Membekukan tanpa catatan sama saja dengan membiarkan.') },
      { id: 'langkah', title: 'Satu paragraf hari ini', body:
        p('Buka folder dari pasangan yang kamu pilih dan tinggalkan catatan pendek seperti ini:') +
        quote('Ada dua cara mengambil data film. Pekerjaan baru memakai [cara baru]. Yang masih memakai [cara lama]: [daftar layar]. Alasan belum pindah: [satu kalimat]. Ditinjau lagi pada [tanggal] oleh [peran].') +
        p('Menulisnya mungkin sepuluh menit. Kalau kamu tersendat di bagian “alasan belum pindah”, itu temuan yang berharga: tidak ada lagi yang menghalangi, hanya belum ada yang kembali.',
          'Dan bila kamu yang dulu memulainya, tidak perlu merasa bersalah. Kamu orang yang paling siap menutupnya, karena kamu masih ingat ke mana arahnya.') },
    ],
  },
];
