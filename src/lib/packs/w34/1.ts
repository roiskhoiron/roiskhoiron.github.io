import { p, ul, ol, b, quote, table, vs, checks, story, chat, dots, quad, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w34-01-sprint-perapian-yang-selalu-kalah',
    title: 'Sprint Bersih-Bersih yang Kalah Sebelum Dimulai',
    excerpt: 'Dua minggu khusus merapikan kode sudah masuk kalender, lalu dicoret lagi. Pelajari kenapa bentuk rencananya membuat ia hampir selalu kalah.',
    tags: ['Utang teknis', 'Perencanaan'],
    lead: 'Ada satu jenis rencana yang disetujui semua orang dan hampir tidak pernah terjadi. Namanya berganti-ganti: sprint perapian, minggu tanpa fitur, bulan kualitas. Nasibnya mirip.',
    sections: [
      { id: 'tulisan', title: 'Tulisan hijau di kalender', body:
        p('Rapat perencanaan di awal tahun berjalan mulus. Tim aplikasi sekolahmu mengusulkan dua minggu tanpa fitur baru, khusus untuk membenahi kode yang sudah menyulitkan semua orang. Kepala tata usaha mengangguk. Tanggalnya ditulis besar-besar dengan spidol hijau.',
          'Lalu sekolah meminta format rapor baru, dan jadwal itu bergeser. Pendaftaran siswa dibuka lebih awal, bergeser lagi. Ujian akhir, bergeser lagi. Setiap kali alasannya masuk akal, dan setiap kali kamu ikut setuju.') +
        story('Riwayat satu rencana', 'Contoh urutan. Perhatikan bahwa tidak ada satu pun alasan yang mengada-ada.',
          { at: 'Februari', title: 'Rapor berganti format', text: 'Perapian pindah ke April.', mood: 'down' },
          { at: 'April', title: 'Pendaftaran dimajukan', text: 'Perapian pindah ke Juni.', mood: 'down' },
          { at: 'Juni', title: 'Ujian akhir', text: 'Perapian pindah ke Agustus.', mood: 'down' },
          { at: 'Agustus', title: 'Orang tua ingin melihat absensi', text: 'Dan fiturnya dibangun di atas kode yang paling ingin dirapikan.', tag: 'lingkarannya tertutup', mood: 'down' }) },
      { id: 'janji', title: 'Yang disetujui baru niatnya', body:
        p('Anggukan di rapat awal tahun itu tulus. Hampir tidak ada orang yang menolak kalimat “kode kita perlu dirapikan”. Persetujuannya mudah karena pada saat itu belum ada yang harus dikorbankan.',
          'Harganya baru terasa ketika tanggalnya tiba. Pada hari itu, menjalankan rencana berarti mengatakan kepada wali kelas bahwa rapor terlambat. Pertanyaannya sudah berubah. Dulu orang ditanya “apakah ini baik?”, sekarang mereka ditanya “apakah ini lebih baik daripada rapor yang tepat waktu?”.',
          'Rencana yang hanya pernah menjawab pertanyaan pertama akan rapuh di hadapan pertanyaan kedua. Itu berlaku untuk perapian kode, pelatihan internal, dan dokumentasi yang selalu dijadwalkan akhir bulan.') },
      { id: 'bentuk', title: 'Tiga sifat yang membuatnya rapuh', body:
        p('Lihat bentuk rencananya, lepas dari isinya. Dua minggu perapian punya tiga sifat yang bekerja melawan dirinya sendiri.') +
        ul(b('Ia menghentikan yang lain.') + ' Selama berjalan, tidak ada fitur yang maju. Siapa pun yang sedang menunggu sesuatu otomatis punya alasan untuk menggesernya.',
          b('Hasilnya baru ada di ujung.') + ' Kalau dihentikan di hari keempat, yang tersisa adalah kode setengah terbongkar. Memotongnya di tengah berisiko, jadi orang memilih membatalkannya sejak awal.',
          b('Manfaatnya sulit ditunjuk.') + ' Rapor bisa dibuka dan dilihat. Kode yang lebih rapi hanya terasa oleh orang yang membukanya.') +
        p('Ketiganya tidak berubah ketika bulannya diganti. Agustus tidak membuat perapian lebih terlihat daripada Februari.') },
      { id: 'biaya', title: 'Harga dari pembatalan berulang', body:
        p('Pembatalan pertama hampir gratis. Yang keempat sudah meninggalkan bekas, dan bekasnya tidak hanya di kode.') +
        receipt('Struk empat kali batal', 'Tidak ada angka di sini, karena besarnya berbeda di setiap tim.', 'Rencana yang tidak lagi dipercaya',
          ['Kode yang mau dirapikan', 'makin banyak dilewati fitur baru'], ['Pengetahuan', 'orang yang hafal bagian itu bisa pindah'], ['Semangat', 'usulan berikutnya disambut senyum pahit'], ['Hubungan', 'tim teknis merasa selalu dikalahkan']) +
        p('Baris terakhir paling mudah diabaikan. Setelah beberapa kali batal, tim mulai bercerita bahwa “orang bisnis tidak mau tahu”. Orang di sisi lain bercerita bahwa tim teknis selalu meminta waktu tanpa menjelaskan hasilnya. Kedua cerita itu tumbuh dari kalender yang sama.') },
      { id: 'arah', title: 'Ganti pertanyaannya', body:
        p('Saat rencana digeser untuk kesekian kali, pertanyaan yang biasa muncul adalah “pindah ke bulan apa?”. Coba tahan sebentar dan ajukan yang lain: ' + b('bagian mana dari rencana ini yang bisa berjalan tanpa menghentikan apa pun?'),
          'Untuk modul absensi tadi, dua minggu itu mungkin berisi belasan pekerjaan yang berbeda ukuran. Memberi nama pada kode status bisa selesai sebelum makan siang. Memisahkan hitungan rekap mungkin butuh beberapa jam. Kedua pekerjaan itu bisa ikut di dalam fitur orang tua yang memang harus dibuat, karena jalurnya sama.',
          'Dengan begitu perapian berhenti bersaing dengan fitur. Ia menumpang.') +
        p('Perubahan itu juga memperbaiki percakapan dengan tata usaha. Kamu datang membawa kabar bahwa fitur absensi berjalan sesuai tenggat, dan di dalamnya ada satu jam untuk menyiapkan tempatnya. Tidak ada yang perlu dicoret, sehingga tidak ada yang perlu meminta maaf.',
          'Coba lakukan sekali dengan rencana yang paling sering bergeser di timmu. Tulis isinya sebagai daftar, satu pekerjaan per baris, lalu tandai yang akan dilewati oleh tiket berikutnya. Sering kali kamu akan menemukan bahwa sebagian besar baris tidak pernah membutuhkan kalender sejak awal.') },
      { id: 'kapan', title: 'Kapan balok besar tetap pantas', body:
        p('Ada pekerjaan yang memang meminta waktu khusus, misalnya mengganti basis data atau memutus versi lama yang sudah tidak didukung. Untuk itu, waktu khusus boleh diminta, asalkan bentuknya proyek: ada alasan yang dipahami orang luar tim, ada risiko kalau ditunda, ada titik berhenti yang aman, dan ada orang yang menyetujui harganya.',
          'Yang perlu ditinggalkan adalah wadah serbaguna bernama “bersih-bersih”, tempat semua keluhan tentang kode dimasukkan tanpa dipilah. Wadah seperti itu terlihat besar dan penting, sekaligus tidak punya satu orang pun yang rugi kalau ia hilang dari kalender besok pagi.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w34-02-jadwal-perapian-dicoret-lagi',
    title: 'Jadwal Perapianmu Baru Saja Dicoret Lagi',
    excerpt: 'Permintaan mendesak datang dan dua minggu perapian hilang dari kalender. Ini yang bisa kamu lakukan dalam sepuluh menit pertama setelahnya.',
    tags: ['Utang teknis', 'Komunikasi'],
    lead: 'Kabar itu disampaikan dengan sopan, bahkan dengan permintaan maaf. Justru karena sopan, kamu tidak tahu harus marah kepada siapa.',
    sections: [
      { id: 'saatnya', title: 'Percakapan setengah menit', body:
        p('Aplikasi klinik tempatmu bekerja dijadwalkan masuk masa perapian hari Senin. Hari Kamis sore, manajer operasional berhenti di mejamu.') +
        chat('Kamis, menjelang sore', 'Kalimat terakhir terdengar seperti pertanyaan jadwal. Sebenarnya ada pilihan lain.',
          { who: 'Operasional', text: 'Maaf, perapiannya mundur dulu ya. Pasien harus bisa ambil nomor antrean dari rumah sebelum akhir bulan.' },
          { who: 'Kamu', text: 'Oh. Oke, tidak apa-apa.', me: true },
          { who: 'Operasional', text: 'Makasih. Mau dipindah ke bulan apa?' }) +
        p('“Tidak apa-apa” keluar begitu saja. Padahal fitur antrean itu akan menempel persis di modul pendaftaran, bagian yang paling berantakan dan paling lama ingin kamu benahi.') },
      { id: 'terjadi', title: 'Dua reaksi yang datang duluan', body:
        p('Reaksi pertama adalah kesal. Kamu ingin menjelaskan bahwa ini sudah keempat kalinya, bahwa kodenya sudah parah, bahwa nanti kalau rusak jangan menyalahkan siapa-siapa. Semuanya mungkin benar, dan tidak satu pun membantu pasien mengambil nomor antrean.',
          'Reaksi kedua adalah pasrah. Kamu menyebut bulan sekenanya, lalu kembali bekerja. Ini terasa lebih dewasa. Akibatnya, kamu baru saja menandatangani pembatalan berikutnya, karena rencana dengan bentuk yang sama akan bertemu alasan dengan bentuk yang sama.',
          'Di antara keduanya ada celah kecil. Percakapan masih terbuka, permintaan barunya masih segar, dan belum ada yang memutuskan bagaimana fitur itu akan dikerjakan.') +
        p('Celah itu biasanya tertutup dalam satu atau dua hari. Begitu fitur antrean dirinci dan tanggalnya diumumkan ke dokter jaga, menyelipkan perapian akan terlihat seperti menambah pekerjaan. Sekarang, selagi semuanya masih berupa kalimat lisan, perapian masih bisa menjadi bagian dari cara mengerjakannya.') },
      { id: 'tanda', title: 'Tanda bahwa polanya sudah terbentuk', body:
        ul('Kamu bisa menebak kalimat pembatalannya sebelum diucapkan.',
          'Rekan setimmu bercanda soal “sprint tahun depan” dan semua orang tertawa.',
          'Rencananya tidak pernah punya rincian. Judulnya selalu sama, isinya selalu “nanti disusun”.',
          'Orang yang menggeser tidak pernah bertanya apa akibatnya, dan kamu tidak pernah menyebutkannya.') +
        p('Tanda terakhir paling berguna, sebab ia berada di tanganmu. Manajer operasional tidak bisa menimbang akibat yang tidak pernah ia dengar.') +
        p('Kalau dua tanda atau lebih terasa akrab, perlakukan pembatalan hari ini sebagai pola. Kamu tidak perlu membahas pola itu dengan manajer operasional sore ini juga. Cukup berhenti mengulangi bagianmu, yaitu menyebut bulan baru lalu melupakannya.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        ol(b('Jangan sebut bulan.') + ' Jawab, “Jangan dipindah dulu, aku cek sebentar apa yang bisa ikut di fitur antrean.” Kamu menahan tanggal tanpa menolak permintaan.',
          b('Buka daftar perapianmu.') + ' Kalau belum ada, tulis lima hal pertama yang kamu ingat tentang modul pendaftaran.',
          b('Tandai yang dilewati fitur baru.') + ' Untuk nomor antrean, mungkin kamu akan menyentuh pencarian pasien, jadwal dokter, dan pengiriman pesan.',
          b('Pilih satu yang selesai dalam sejam.') + ' Satu saja. Misalnya memberi nama yang jelas pada kode poli yang sekarang berupa angka.',
          b('Balas dengan rencana kecil.') + ' Fitur tetap jalan, satu perapian ikut di depan, sisanya menunggu tiket yang lewat sana.') +
        quote('“Antrean dari rumah kita kerjakan sesuai tenggat. Sebelum mulai, aku pakai kira-kira satu jam untuk merapikan bagian kode poli, supaya pekerjaannya tidak menempel di tempat yang rawan. Jadwal dua minggunya tidak usah dipindah, nanti kubawa bagian besarnya satu per satu.”') +
        p('Pesan itu pendek, tidak menuduh, dan menghapus kebutuhan akan spidol hijau.') +
        p('Perhatikan bahwa satu jam itu disebut terang-terangan. Menyembunyikannya memang lebih mudah, namun kalau suatu saat pekerjaannya melebar, kamu harus menjelaskan dua hal sekaligus: keterlambatannya dan alasan kamu tidak pernah menyebutkannya. Orang umumnya keberatan pada kejutan, jauh lebih jarang pada satu jam yang alasannya masuk akal.') },
      { id: 'sesudah', title: 'Yang perlu dicatat setelah tenang', body:
        p('Sebelum pulang, tulis dua baris: apa yang digeser, dan apa yang menggesernya. Catatan ini akan membantumu melihat apakah pembatalan tadi kejadian langka atau kebiasaan.',
          'Tulis juga bagian besar yang benar-benar tidak bisa dicicil, kalau ada. Mungkin satu dari sekian banyak keinginanmu memang perlu waktu khusus. Yang satu itu layak diperjuangkan dengan alasannya sendiri, terpisah dari keinginan lain yang lebih kecil.') +
        p('Terakhir, periksa perasaanmu besok pagi. Kalau kekesalannya masih tersisa, ceritakan pada rekan setim, lalu ubah menjadi satu kalimat yang bisa ditindaklanjuti. “Kita selalu kalah” sulit dikerjakan. “Kode poli membuat setiap perubahan pendaftaran lebih lama” bisa langsung ditempel ke tiket.') },
      { id: 'kecuali', title: 'Kalau kamu memang harus keberatan', body:
        p('Ada saatnya “oke” adalah jawaban yang salah. Kalau perapian yang dicoret itu menutup celah yang bisa membocorkan data pasien, atau mengganti komponen yang akan mati bulan berikutnya, katakan dengan jelas. Sebut akibatnya, sebut waktunya, dan minta keputusan tertulis.',
          'Bedanya mudah dikenali. Keberatan yang kuat bisa diselesaikan dengan kalimat “kalau ditunda, pada tanggal sekian akan terjadi ini”. Kalau kalimatmu hanya bisa berakhir di “kodenya jelek”, berarti ia lebih cocok dicicil.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w34-03-pekerjaan-besar-mudah-digeser',
    title: 'Kenapa Pekerjaan Besar Paling Gampang Digeser',
    excerpt: 'Ukuran dan bentuk sebuah rencana ikut menentukan nasibnya di kalender. Pahami prinsipnya, lalu potong perapian sampai ia sulit untuk dibatalkan.',
    tags: ['Perencanaan', 'Prioritas'],
    lead: 'Bayangkan memasukkan lemari ke mobil yang sudah penuh barang. Lemarinya pasti ditinggal, betapapun bagusnya. Sepuluh kantong kecil, sebaliknya, selalu menemukan celah.',
    sections: [
      { id: 'prinsip', title: 'Prinsipnya', body:
        p('Kalender kerja jarang kosong. Ketika sesuatu yang mendesak masuk, harus ada yang keluar, dan orang akan mencari pengorbanan yang paling murah. Dari sana muncul satu aturan sederhana: ' + b('pekerjaan yang besar, bisa ditunda, dan tidak ditunggu siapa pun akan keluar lebih dulu.'),
          'Perhatikan bahwa mutu pekerjaannya tidak disebut. Dua minggu perapian bisa jadi keputusan terbaik sepanjang tahun, dan tetap kalah, sebab keputusan menggeser diambil dalam hitungan menit berdasarkan apa yang mudah terlihat.') +
        p('Prinsip ini juga menjelaskan kenapa pekerjaan yang sama bisa selamat di satu tim dan lenyap di tim lain. Isinya mirip, bentuknya berbeda. Tim pertama menyebarkannya ke dalam pekerjaan harian. Tim kedua menumpuknya di satu tempat yang mudah ditunjuk.') },
      { id: 'sebab', title: 'Tiga gaya yang bekerja bersama', body:
        dots('Apa yang membuat rencana mudah digeser', 'Titik menggambarkan kuatnya pengaruh sebagai perkiraan kasar, tanpa pengukuran.',
          ['Ukurannya besar', 5, 'Menggesernya langsung membebaskan banyak waktu.'],
          ['Tidak ada yang menunggu', 5, 'Tidak ada telepon marah kalau ia hilang.'],
          ['Hasilnya di ujung', 4, 'Setengah jalan belum memberi manfaat.'],
          ['Alasannya umum', 3, 'Sulit membantah penggeser yang punya tanggal.']) +
        p('Ambil contoh sistem pemesanan penginapan. Menjelang libur panjang, pemilik meminta harga khusus akhir pekan. Di kalender ada dua minggu perapian modul kamar. Menggesernya menghasilkan dua minggu kosong seketika, tanpa satu tamu pun yang kecewa. Tidak ada kandidat lain semurah itu.',
          'Sekarang bayangkan perapian yang sama tersebar menjadi potongan satu jam di dalam tiket. Tidak ada balok yang bisa ditunjuk. Untuk membatalkannya, seseorang harus mendatangi setiap tiket dan meminta satu jam kembali. Hampir tidak ada yang mau repot begitu.') +
        p('Efek sampingnya menguntungkan. Karena setiap potongan berada di dalam tiket yang ditunggu orang, perapian ikut memiliki penunggu. Pemilik penginapan mungkin tidak pernah bertanya soal modul kamar, namun ia bertanya setiap hari soal harga akhir pekan. Pertanyaannya sekarang melindungi keduanya.') },
      { id: 'potong', title: 'Memotong tanpa menghilangkan arti', body:
        p('Memotong punya syarat. Potongan yang baik tetap berguna meskipun potongan berikutnya tidak pernah datang. “Hari pertama dari sepuluh hari pembongkaran” gagal memenuhi syarat itu, karena berhenti di sana justru meninggalkan kerusakan.') +
        vs('Potongan yang rapuh dan yang berdiri sendiri', 'Bagian dari balok', 'Potongan mandiri',
          ['Mulai memindahkan modul kamar', 'Satu fungsi harga punya nama jelas'],
          ['Membongkar semua status', 'Status di halaman ini dirapikan'],
          ['Menyiapkan struktur folder baru', 'Satu salinan aturan diskon dihapus'],
          ['Menulis ulang laporan', 'Hitungan malam menginap punya tes']) +
        p('Cara mengujinya cukup satu pertanyaan: kalau besok semua orang dipindahkan ke proyek lain, apakah kode hari ini lebih baik daripada kemarin? Kalau jawabannya ya, potongannya sudah benar.') +
        p('Pertanyaan itu sekaligus menolong saat kamu ragu soal ukuran. Memberi nama pada satu fungsi harga lulus dengan mudah. Membuat folder baru yang masih kosong tidak lulus, sebab pembaca kode berikutnya hanya mendapat satu tempat lagi untuk dicari. Kalau potonganmu baru berguna setelah digabung dengan tiga potongan lain, kembali dan cari garis potong yang berbeda.') },
      { id: 'lain', title: 'Prinsip yang sama di luar kode', body:
        p('Orang yang ingin rajin berolahraga sering merencanakan dua jam di pusat kebugaran setiap Sabtu. Undangan keluarga datang, dan dua jam itu hilang. Jalan kaki lima belas menit setelah makan siang lebih sulit dibatalkan, karena ia menempel pada sesuatu yang pasti terjadi.',
          'Begitu juga membereskan rumah. “Satu hari penuh beres-beres” menunggu libur yang selalu terisi acara lain. Mencuci piring selagi menunggu air mendidih tidak pernah masuk kalender, dan selalu terjadi. Ukurannya kecil, tempat menempelnya jelas.') },
      { id: 'patah', title: 'Di mana prinsip ini patah', body:
        p('Pekerjaan besar bisa bertahan di kalender kalau ada yang menunggunya. Pindah ke server baru sebelum kontrak lama habis berukuran besar, namun punya tanggal dan akibat. Orang akan melindunginya. Jadi ukuran saja bukan penentu; ia berbahaya ketika bertemu dengan ketiadaan penunggu.',
          'Pemotongan juga punya batas bawah. Kalau kamu memecah pekerjaan menjadi kepingan sepuluh menit yang masing-masing butuh ditinjau, disetujui, dan dirilis, ongkos mengirimnya bisa lebih besar daripada isinya. Potong sampai muat di dalam satu tiket, lalu berhenti memotong.') +
        p('Ada satu keadaan lagi. Kadang yang mendesak memang begitu besar sampai menelan semuanya, termasuk tiket biasa. Pada masa seperti itu potongan kecil pun ikut berhenti, dan itu wajar. Bedanya, setelah keadaan mereda kamu bisa melanjutkan dari potongan terakhir yang utuh, tanpa harus mengingat susunan pekerjaan yang ditinggalkan setengah terbongkar.') },
      { id: 'pakai', title: 'Dipakai besok pagi', body:
        p('Lihat satu rencana di kalendermu yang sudah pernah digeser. Tanyakan tiga hal: siapa yang menunggunya, apa yang sudah berguna kalau ia berhenti di tengah, dan pada pekerjaan apa ia bisa menempel. Kalau ketiga jawabannya kosong, kamu sudah tahu nasib rencana itu tanpa perlu menunggu tanggalnya. Mulailah dari pertanyaan ketiga, karena biasanya itulah yang paling cepat menemukan jawaban.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w34-04-mitos-mereka-tidak-peduli-kualitas',
    title: 'Mitos: Perapian Dicoret karena Mereka Tidak Peduli',
    excerpt: 'Orang yang mencoret jadwal perapian sering dituduh mengabaikan kualitas. Coba duduk di kursinya, lalu perbaiki tawaran yang kamu bawa ke sana.',
    tags: ['Komunikasi', 'Utang teknis'],
    lead: 'Tuduhan ini enak diucapkan saat makan siang bersama sesama programmer. Semua mengangguk, semua merasa benar, dan setelah piring dibereskan tidak ada yang berubah.',
    sections: [
      { id: 'enak', title: 'Kenapa tuduhannya terasa pas', body:
        p('Kamu melihat kode yang rapuh setiap hari. Kamu sudah menjelaskan bahayanya, mungkin lebih dari sekali. Lalu orang yang sama mencoret jadwalnya lagi. Kesimpulan termudah: ia tidak peduli.',
          'Kesimpulan itu juga nyaman. Kalau masalahnya ada pada sikap orang lain, kamu tidak perlu mengubah apa pun dari cara meminta, ukuran rencana, atau penjelasanmu. Kamu cukup menunggu orang yang lebih mengerti.') +
        p('Ada pula rasa kebersamaan di dalamnya. Mengeluhkan pihak yang sama membuat tim terasa kompak. Sayangnya kekompakan itu dibangun di atas cerita tentang orang yang tidak hadir di meja makan, dan ia tidak pernah mendapat kesempatan menjelaskan apa yang ia lihat.') },
      { id: 'kursi', title: 'Duduk di kursi yang mencoret', body:
        p('Pindah sebentar ke meja ketua koperasi simpan pinjam. Di depannya ada dua permintaan untuk bulan yang sama. Pertama, laporan bagi hasil yang ditunggu ratusan anggota sebelum rapat tahunan. Kedua, “perapian modul pinjaman, dua minggu”.') +
        table(['Yang ia lihat', 'Laporan bagi hasil', 'Perapian modul'],
          ['Siapa yang menunggu', 'Seluruh anggota', 'Tidak disebut'],
          ['Kapan dibutuhkan', 'Sebelum rapat tahunan', 'Kapan saja'],
          ['Kalau ditunda', 'Rapat ricuh', '“Kodenya makin susah”'],
          ['Bukti selesai', 'Laporannya bisa dibuka', 'Percaya saja']) +
        p('Memilih kolom tengah adalah keputusan yang wajar bagi orang yang sangat peduli sekalipun. Ia peduli pada anggota koperasi, dan dengan informasi di tabel itu, pilihannya sudah tepat. Yang kurang ada di kolom ketiga, dan kamulah orang yang bisa mengisinya.') +
        p('Coba perhatikan pula kapan kolom ketiga itu dibaca. Ketua koperasi mungkin punya beberapa menit di antara dua rapat. Kalau dalam waktu sesingkat itu akibat penundaan tidak terlihat, ia akan memakai apa yang tersedia, yaitu jumlah orang yang menunggu. Hampir semua orang memilih dengan cara serupa saat membayar tagihan: yang jatuh tempo besok didahulukan.') },
      { id: 'harga', title: 'Harga dari mempercayai mitos ini', body:
        ul('Kamu berhenti menjelaskan, karena “percuma”. Risikonya lalu hanya diketahui tim teknis.',
          'Kamu mulai merapikan diam-diam. Ketika ada yang rusak, kepercayaan ikut rusak.',
          'Percakapan berubah menjadi dua kubu. Permintaan yang wajar pun dibaca sebagai serangan.',
          'Kamu kehilangan sekutu. Orang yang mencoret jadwalmu sering kali justru orang yang paling terganggu ketika rilis terlambat.') +
        p('Butir terakhir pantas direnungkan. Ketua koperasi tadi juga kesal ketika perubahan bunga butuh tiga minggu. Ia hanya belum tahu bahwa keluhannya dan keluhanmu berasal dari kode yang sama.') },
      { id: 'ganti', title: 'Ubah tawarannya', body:
        p('Ganti kalimat tentang keadaan kode dengan kalimat tentang pekerjaan yang ia tunggu. Isinya tetap jujur, sudut pandangnya yang berpindah.') +
        vs('Kalimat yang sama-sama benar', 'Versi teknis', 'Versi yang bisa ditimbang',
          ['Modul pinjaman berantakan', 'Setiap perubahan bunga harus dibetulkan di lima tempat'],
          ['Butuh dua minggu perapian', 'Butuh satu jam tambahan di tiket bunga berikutnya'],
          ['Nanti jadi susah dirawat', 'Bulan lalu satu tempat terlewat dan tagihan anggota salah'],
          ['Ini penting untuk kualitas', 'Setelah ini perubahan bunga cukup di satu tempat']) +
        p('Versi kanan punya sesuatu yang bisa dibandingkan dengan laporan bagi hasil. Ada kejadian, ada ongkos, ada hasil. Lebih penting lagi, permintaannya mengecil sampai tidak perlu mengusir apa pun dari kalender. Angka dan kejadian yang kamu pakai harus benar-benar terjadi di timmu; melebih-lebihkan sekali saja akan membuat kalimat berikutnya diragukan.') +
        p('Jangan pula memindahkan seluruh beban ke dalam satu pertemuan. Tawaran yang baik kadang tetap ditolak pada kesempatan pertama, karena bulan itu memang penuh. Simpan kalimatnya, tunggu kejadian berikutnya yang membuktikan, lalu ajukan lagi dengan bukti yang bertambah. Nada yang tetap ramah pada penolakan pertama membuat pintu itu terbuka untuk percakapan kedua.') },
      { id: 'benar', title: 'Saat mitos ini ternyata benar', body:
        p('Ada juga tempat yang memang mengabaikan mutu. Tandanya berbeda. Kamu sudah membawa kejadian nyata, ongkos yang jelas, dan permintaan sekecil satu jam, lalu tetap ditolak tanpa alasan. Atau risikonya diakui, tetapi kamu diminta tidak menuliskannya.',
          'Kalau begitu keadaannya, simpan catatan tertulis tentang risiko yang sudah kamu sampaikan, jaga bagian yang menjadi tanggung jawabmu, dan pikirkan apakah tempat itu cocok untuk jangka panjang. Hanya saja, sampai pada kesimpulan ini sebelum mencoba tawaran yang lebih baik berarti menghukum orang atas informasi yang belum pernah ia terima.') },
      { id: 'coba', title: 'Satu percobaan kecil', body:
        p('Ambil satu rencana perapian yang pernah ditolak. Tulis ulang dalam tiga kalimat tanpa kata “kode”, “refactor”, atau “kualitas”. Kalimat pertama berisi kejadian, kedua berisi ongkosnya, ketiga berisi permintaan yang muat dalam satu tiket. Bacakan kepada orang yang tidak menulis program. Kalau ia bisa menjelaskan kembali kenapa itu perlu, tawaranmu sudah siap dibawa ke meja yang sama.') +
        p('Kalau ia bingung, dengarkan di kalimat mana ia berhenti. Biasanya di kalimat kedua, ketika ongkosnya masih berbentuk perasaan. “Merepotkan” belum bisa ditimbang. “Petugas menunggu dua hari sebelum bunga baru muncul di layar” bisa.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w34-05-telusuri-rencana-yang-batal',
    title: 'Telusuri Rencana Perapian yang Batal Setahun Terakhir',
    excerpt: 'Latihan empat langkah untuk membaca riwayat rencana yang batal, lengkap dengan contoh aplikasi bengkel dan cara menarik kesimpulan dari tabelnya.',
    tags: ['Evaluasi', 'Perencanaan'],
    lead: 'Sebelum menulis tanggal baru untuk perapian, periksa dulu apa yang terjadi pada tanggal-tanggal lama. Kamu hanya perlu setengah jam dan kejujuran.',
    sections: [
      { id: 'siap', title: 'Yang perlu disiapkan', body:
        p('Buka tiga sumber: kalender tim, papan tugas, dan catatan rapat perencanaan. Ingatan boleh dipakai untuk melengkapi, asalkan kamu menandai mana yang berasal dari ingatan. Ingatan cenderung menyimpan pembatalan yang menyakitkan dan melupakan yang berjalan lancar.',
          'Untuk contoh, kita pakai aplikasi bengkel motor. Tim kecilnya mengurus catatan servis, stok suku cadang, dan pengingat ganti oli. Semua angka dan kejadian di bawah ini rekaan untuk latihan.') +
        p('Kerjakan latihan ini sendirian dulu. Menelusuri riwayat bersama seluruh tim mudah berubah menjadi sidang tentang siapa yang mencoret apa. Setelah tabelnya terisi, barulah minta satu rekan memeriksanya dan menambahkan yang terlewat.') },
      { id: 'tulis', title: 'Langkah 1 dan 2: rencana dan penggesernya', body:
        p('Tulis setiap waktu khusus perapian yang pernah disepakati. Masukkan juga yang kecil, seperti “Jumat sore untuk beres-beres”. Di sebelahnya, tulis apa yang benar-benar mengisi waktu itu. Hindari jawaban umum seperti “sibuk”. Cari nama pekerjaannya.') +
        table(['Rencana', 'Yang menggeser', 'Mendesak?', 'Terjadi?'],
          ['Dua minggu, Februari', 'Stok salah hitung sebelum lebaran', 'Ya', 'Tidak'],
          ['Jumat sore, Maret', 'Dua Jumat pertama jalan, lalu dipakai rapat', 'Tidak', 'Sebagian'],
          ['Satu minggu, Mei', 'Cabang baru dibuka', 'Ya', 'Tidak'],
          ['Dua minggu, Agustus', 'Pembayaran digital diminta pemilik', 'Ya', 'Tidak'],
          ['Tiga hari, Oktober', 'Tidak ada', '–', 'Ya']) +
        p('Perhatikan baris Jumat sore. Ia sempat berjalan dua kali sebelum hilang, dan setengah keberhasilan seperti itu layak dicatat. Isi kolom terakhir dengan jujur: “sebagian” jauh lebih informatif daripada memaksakan ya atau tidak. Kalau kamu ingat apa yang dirapikan pada dua Jumat itu, tulis juga, karena di sana ada petunjuk tentang ukuran pekerjaan yang cocok.') },
      { id: 'tandai', title: 'Langkah 3: bedakan jenis penggeser', body:
        p('Kolom “mendesak?” adalah inti latihan ini. Isi dengan membayangkan kamu yang memegang keputusan. Stok salah hitung menjelang lebaran berarti pelanggan datang untuk suku cadang yang ternyata habis. Itu mendesak. Rapat yang mengambil Jumat sore bisa saja dipindahkan. Itu kebiasaan yang tidak dijaga.',
          'Pembedaan ini penting karena obatnya berlainan. Penggeser yang tidak mendesak bisa dilawan dengan kesepakatan: Jumat sore dikunci, rapat mencari jam lain. Penggeser yang mendesak tidak bisa dilawan dengan kesepakatan apa pun, dan memang tidak seharusnya. Untuk yang kedua, kamu harus mengubah bentuk rencananya.') +
        p('Kadang satu baris punya dua penggeser. Dua minggu di bulan Agustus, misalnya, tergeser oleh pembayaran digital sekaligus oleh satu orang yang sakit. Pilih yang akan tetap menggesernya seandainya yang lain tidak ada. Kalau keduanya sama kuat, tulis keduanya dan jangan habiskan waktu untuk memperdebatkannya.') },
      { id: 'hitung', title: 'Langkah 4: hitung dan baca hasilnya', body:
        p('Dari lima rencana pada contoh, satu terjadi penuh, satu sebagian, dan tiga batal. Ketiganya batal karena alasan yang sah. Bandingkan pula ukurannya: yang terjadi adalah yang paling pendek.') +
        table(['Kalau polanya...', 'Artinya', 'Langkah berikut'],
          ['Banyak batal, penggesernya mendesak', 'Ukurannya terlalu besar', 'Potong sampai muat di dalam tiket'],
          ['Banyak batal, penggesernya sepele', 'Waktunya tidak dijaga', 'Tunjuk penjaga jadwal'],
          ['Yang kecil jalan, yang besar batal', 'Ukuran menentukan nasib', 'Perbanyak yang kecil'],
          ['Hampir semua jalan', 'Caramu cocok', 'Lanjutkan, jangan diganti']) +
        p('Baris terakhir sengaja dimasukkan. Kalau waktu khusus berjalan baik di timmu, tidak ada alasan menggantinya hanya karena tim lain gagal.') +
        p('Tim bengkel ini cocok dengan baris pertama sekaligus baris ketiga. Tiga hari di bulan Oktober berhasil karena tidak ada yang menggesernya, dan juga karena ukurannya masih bisa diselipkan. Jadi langkah berikutnya sudah terlihat: ambil isi rencana dua minggu, lalu cari bagian yang bisa selesai dalam satu tiket stok.') },
      { id: 'bawa', title: 'Bawa hasilnya ke tim', body:
        p('Tunjukkan tabelnya apa adanya, tanpa nama orang yang mencoret. Mulai dari temuan, lalu ajukan satu percobaan. Contohnya: “Tahun ini tiga dari lima jadwal perapian kita batal, semuanya karena hal yang memang harus didahulukan. Bulan ini kita coba tanpa jadwal khusus, satu jam di setiap tiket yang lewat modul stok. Akhir bulan kita lihat hasilnya.”',
          'Tabel ini bekerja karena memindahkan pembicaraan dari perasaan ke pola. Orang yang mencoret melihat bahwa keputusannya dianggap wajar, dan orang yang mengusulkan melihat bahwa menunggu tanggal lain tidak akan mengubah hasil.') +
        checks('Sebelum menarik kesimpulan',
          'Semua rencana setahun terakhir masuk, termasuk yang kecil dan yang berhasil.',
          'Setiap penggeser punya nama pekerjaan yang jelas.',
          'Kolom “mendesak?” diisi dari sudut pandang orang yang memutuskan.',
          'Baris yang berasal dari ingatan sudah ditandai.',
          'Ada satu percobaan dengan tanggal evaluasi.') },
      { id: 'batas', title: 'Batas latihan ini', body:
        p('Lima atau enam baris tidak membuktikan apa-apa secara statistik. Gunanya untuk melihat kecenderungan di timmu sendiri. Kalau baru ada satu rencana yang batal, riwayatnya terlalu pendek untuk dibaca; jalankan saja rencana berikutnya dan catat apa yang terjadi. Latihan ini juga cukup dilakukan setahun sekali. Lebih sering dari itu, kamu hanya menambah satu kegiatan lagi yang menunda perapian.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w34-06-berapa-kali-rencana-itu-batal',
    title: 'Sudah Berapa Kali Rencana Perapian Itu Batal?',
    excerpt: 'Beberapa pertanyaan untuk melihat hubungan timmu dengan jadwal perapian, apa arti tiap jawaban, dan satu langkah kecil yang bisa diambil sesudahnya.',
    tags: ['Refleksi', 'Utang teknis'],
    lead: 'Sprint bersih-bersih, hari tanpa fitur, Jumat perbaikan. Hampir setiap tim pernah punya salah satunya. Ingat-ingat nasib milik timmu sebelum membaca lebih jauh.',
    sections: [
      { id: 'pertama', title: 'Bagaimana ia berakhir?', body:
        p('Rencana jarang mati dengan pengumuman. Lebih sering ia memudar. Coba cocokkan ingatanmu dengan salah satu dari akhir berikut.') +
        table(['Akhirnya', 'Yang mungkin sedang terjadi'],
          ['Berjalan sampai selesai', 'Ada yang menjaganya, atau ukurannya memang pas'],
          ['Batal sebelum mulai', 'Tidak ada yang rugi kalau ia hilang'],
          ['Berhenti di tengah', 'Potongannya terlalu besar untuk diselamatkan'],
          ['Masih di kalender sampai sekarang', 'Ia sudah menjadi hiasan']) +
        p('Kalau jawabanmu baris pertama, jangan buru-buru lewat. Tanyakan apa yang membuatnya berhasil. Mungkin ada satu orang yang konsisten menolak rapat di jam itu. Pengetahuan seperti ini mudah hilang ketika orangnya pindah.') +
        p('Akhir ketiga, yang berhenti di tengah, perlu dilihat lebih dekat. Cari jejaknya di dalam kode: folder dengan nama “baru”, fungsi yang ada dua versinya, atau catatan yang berhenti di langkah empat. Jejak semacam itu masih dibaca orang setiap hari, lama setelah rencananya dilupakan.') },
      { id: 'kedua', title: 'Apa kalimat yang membatalkannya?', body:
        p('Ingat kata-katanya sedekat mungkin. “Kita dahulukan pembayaran, ya” berbeda dengan “memangnya perlu?”. Kalimat pertama mengakui rencanamu dan memilih yang lain. Yang kedua menunjukkan bahwa manfaatnya belum pernah sampai.',
          'Kalau kamu tidak ingat ada kalimat apa pun, kemungkinan rencana itu tidak dibatalkan siapa-siapa. Ia ditinggalkan bersama-sama, termasuk olehmu. Tidak perlu merasa bersalah. Informasi ini justru melegakan, karena berarti tidak ada lawan yang perlu dikalahkan.') +
        p('Coba juga ingat apa yang kamu jawab waktu itu. Kalau kamu hanya mengangguk, orang yang membatalkan mungkin mengira tidak ada yang hilang. Ia mengambil keputusan dengan setengah gambar, dan setengahnya lagi masih ada di kepalamu.') },
      { id: 'ketiga', title: 'Apa yang kamu rasakan saat itu?', body:
        p('Pertanyaan ini sering dilewati karena terasa kurang teknis. Padahal jawabannya memengaruhi langkahmu berikutnya.') +
        ul(b('Kesal.') + ' Kamu masih berharap. Tenaga itu bisa dipakai untuk memperbaiki tawaran.',
          b('Lega.') + ' Mungkin rencananya memang menakutkan. Kamu sendiri tidak yakin dua minggu cukup, atau tidak yakin hasilnya aman.',
          b('Biasa saja.') + ' Pembatalan sudah menjadi hal yang kamu duga. Biasanya usulan baru pun akan disampaikan setengah hati.') +
        p('Rasa lega paling menarik. Kalau kamu diam-diam senang rencananya batal, itu petunjuk bahwa isinya terlalu besar atau terlalu kabur, bahkan bagi pengusulnya.') +
        p('Tanyakan perasaan yang sama kepada rekanmu. Jawaban yang berbeda di dalam satu tim cukup sering terjadi. Orang yang paling sering lewat di bagian itu kesal, orang yang jarang lewat biasa saja. Perbedaan itu membantu menentukan siapa yang sebaiknya menulis rincian rencananya.') },
      { id: 'keempat', title: 'Siapa yang ikut rugi karena batal?', body:
        p('Tulis nama perannya, dan jangan berhenti di “tim developer”. Petugas loket yang menunggu tiga minggu untuk perubahan kecil. Rekan baru yang bertanya hal yang sama berulang kali. Orang yang menerima telepon saat laporan salah.') +
        quad('Letakkan perapianmu di peta', 'Kotak yang ditandai adalah kandidat terbaik untuk mulai lagi.',
          ['Tidak ada yang rugi', 'Ada yang jelas rugi'], ['Muat dalam satu jam', 'Butuh berhari-hari'],
          [['Boleh kapan saja', 'Kerjakan kalau kebetulan lewat'], ['Mulai di sini', 'Kecil dan ada yang terbantu'], ['Coret saja', 'Besar tanpa penunggu'], ['Potong dulu', 'Atau ajukan sebagai proyek']]) +
        p('Kalau daftar orang yang rugi kosong, mungkin pembatalannya memang tepat. Tidak semua kode yang tidak enak dipandang perlu dibenahi. Kalau daftarnya panjang, kamu menemukan alasan yang selama ini tidak pernah ikut disampaikan.') },
      { id: 'kelima', title: 'Kalau ditawarkan lagi, apa yang akan berbeda?', body:
        p('Bayangkan besok seseorang berkata, “Silakan, kali ini benar-benar dua minggu.” Apakah kamu tahu apa yang dikerjakan di hari pertama? Apakah kamu bisa menunjukkan hasilnya di hari ketiga? Kalau ya, rencanamu matang dan mungkin layak diperjuangkan kembali.',
          'Kalau tidak, berarti yang selama ini dibatalkan sebenarnya sebuah harapan yang belum berbentuk rencana. Mengubahnya menjadi rencana tidak perlu menunggu siapa pun menyetujui dua minggu.',
          'Sebagai contoh, tim aplikasi donor darah mungkin menemukan bahwa selama ini mereka hanya menulis “rapikan modul jadwal”. Setelah dirinci, isinya tujuh hal, dan empat di antaranya selesai dalam hitungan jam.') +
        p('Tiga hal sisanya boleh menunggu. Mungkin salah satunya memang membutuhkan waktu khusus, dan sekarang alasannya bisa ditulis dengan jelas karena tidak lagi tertutup oleh empat hal yang lain. Rencana yang tadinya kabur berubah menjadi beberapa pekerjaan kecil dan satu permintaan yang spesifik.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pilih satu rencana yang pernah batal dan hapus tanggalnya. Benar-benar hapus dari kalender. Sebagai gantinya, tulis tiga hal pertama yang akan kamu kerjakan seandainya rencana itu berjalan, lalu tempelkan yang paling kecil ke tiket yang memang akan kamu ambil.',
          'Kalender yang jujur sedikit lebih kosong, dan itu tidak apa-apa. Setidaknya sekarang tidak ada lagi tulisan yang setiap hari mengingatkan semua orang pada sesuatu yang tidak akan terjadi.') },
    ],
  },
];
