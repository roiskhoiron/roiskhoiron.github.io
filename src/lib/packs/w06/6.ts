import { p, ul, ol, b, table, fig, node, arr, row, story, vs, checks, chat, anatomy, cycle, dots, stack, quote } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w06-31-membuat-kerja-jadi-terlihat',
    title: 'Membuat Pekerjaan Terlihat Tanpa Terdengar Pamer',
    excerpt: 'Pekerjaan yang tidak diceritakan akan dianggap tidak ada. Tiga langkah untuk memunculkannya, cara menyebutnya di rapat, dan batas supaya tidak berlebihan.',
    tags: ['Komunikasi', 'Kebiasaan kerja'],
    lead: '“Kemarin lanjutin yang kemarinnya lagi.” Beberapa orang mengangguk, giliran pindah ke orang berikutnya. Dalam lima detik, seluruh harimu yang melelahkan itu baru saja dihapus oleh kalimatmu sendiri.',
    sections: [
      { id: 'hapus', title: 'Orang tidak bisa melihat yang tidak kamu sebut', body:
        p('Mudah merasa kesal ketika kerja kerasmu tidak diperhatikan. Namun coba tukar posisi. Apa yang kamu tahu tentang hari kemarin rekan di sebelahmu? Mungkin hanya kalimat yang ia ucapkan pagi ini, ditambah kartu yang berpindah di papan.',
          'Mereka juga begitu terhadapmu. Tidak ada yang sengaja mengabaikan. Informasinya memang tidak pernah sampai.',
          'Ini kabar yang lumayan bagus. Kamu tidak perlu mengubah pendapat orang tentang nilai pekerjaanmu. Cukup beri mereka sesuatu untuk dilihat.') },
      { id: 'kalimat', title: 'Kalimat yang sama panjang, isi yang berbeda', body:
        p('Misalnya kamu di tim aplikasi tagihan air. Kemarin kamu tidak menulis kode sama sekali. Bandingkan dua cara menceritakannya:') +
        vs('Hari yang sama, dua laporan', 'Menyebut kegiatan', 'Menyebut yang bergerak',
          ['Kemarin periksa kode', 'Ketemu tagihan pelanggan baru yang jadi nol'],
          ['Urus akses', 'Akses data meter sudah keluar'],
          ['Hari ini lanjut', 'Hari ini perhitungannya bisa mulai']) +
        p('Kolom kanan tidak lebih panjang, dan tidak membanggakan diri. Isinya hanya kabar. Pendengar jadi tahu bahwa ada kesalahan yang dicegah, ada pintu yang terbuka, dan ada pekerjaan yang bisa dimulai.',
          'Perbedaannya terletak pada apa yang kamu pilih untuk disebut. Kegiatan menjawab “kamu ngapain?”. Perubahan menjawab “sekarang keadaannya bagaimana?”. Pertanyaan kedua yang sebenarnya ingin diketahui semua orang di ruangan itu.') },
      { id: 'tiga', title: 'Tiga langkah, dari catatan ke rencana', body:
        p('Bercerita saja memperbaiki satu pagi. Supaya bertahan, pekerjaannya perlu punya tempat. Jalurnya pendek.') +
        fig('Dari tak terlihat ke tertulis', 'Kotak yang disorot meminta satu pilihan saja. Di situ orang biasanya terlalu bersemangat.',
          row(node('Catat', 'Lima hari, jam dan dua kata'), arr(), node('Pilih', 'Satu yang paling mengejutkan', true), arr(), node('Beri tempat', 'Tiket, rencana, atau dikurangi'))) +
        ol(`${b('Catat lima hari kerja.')} Tujuannya melihat bentuk minggumu, jadi kasar pun cukup.`,
          `${b('Jumlahkan per jenis, lalu cari satu kejutan.')} Misalnya tujuh jam seminggu habis untuk menjelaskan tagihan ke bagian loket. Kamu tidak akan menduganya kalau hanya mengandalkan ingatan.`,
          `${b('Beri tempat untuk yang satu itu.')} Kalau memang perlu, masukkan ke rencana dengan nama dan waktu. Kalau bisa dihilangkan, hilangkan, contohnya dengan menambah penjelasan di halaman tagihan. Kalau hanya sesekali, jadikan tiket biasa.`) +
        p('Pilihan ketiga selalu ada tiga, dan “kurangi” sama sahnya dengan dua yang lain. Tidak semua pekerjaan yang ditemukan pantas dipertahankan.') },
      { id: 'berlebihan', title: 'Ketika terlalu terlihat', body:
        p('Gerakan ini bisa kebablasan ke tiga arah.') +
        ul(`${b('Laporan berubah menjadi pertunjukan.')} Sembilan hal disebut setiap pagi, lengkap dengan jam. Orang berhenti mendengar pada hal ketiga. Pilih satu atau dua yang mengubah keadaan orang lain.`,
          `${b('Catatan berubah menjadi kewajiban.')} Kalau pencatatan diteruskan tanpa batas, kamu baru saja menambah pekerjaan tak terlihat yang baru.`,
          `${b('Tabel berubah menjadi perlombaan.')} Begitu jamnya dibandingkan antarorang, isinya akan disesuaikan supaya aman. Kamu kehilangan data sekaligus kepercayaan.`) +
        p('Ada juga orang yang tidak membutuhkan semua ini. Kalau rencanamu biasanya selesai, rekanmu tahu apa yang kamu kerjakan, dan kamu pulang tanpa beban, tidak ada yang rusak. Simpan tulisan ini untuk lain waktu.') },
      { id: 'tim', title: 'Yang berubah pada orang lain', body:
        p('Menyebut pekerjaanmu juga memberi izin kepada orang lain. Begitu satu orang berkata, “Kemarin seharian aku bantu loket, sekarang antreannya normal,” rekan yang biasanya bergumam akan merasa boleh melakukan hal serupa.',
          'Dari situ tim mulai melihat dirinya sendiri dengan lebih utuh: siapa yang kelebihan beban, urusan apa yang terus berulang, bagian mana yang hanya dikuasai satu orang. Semua itu bahan rencana yang jauh lebih baik daripada menghitung kartu selesai.') },
      { id: 'kecil', title: 'Mulai sore ini, dalam dua menit', body:
        p('Kalau mencatat lima hari terasa besar, ambil versi mungilnya. Sebelum menutup laptop, tulis tiga hal yang kamu kerjakan hari ini dan tidak meninggalkan jejak di kode. Mungkin menenangkan rekan yang panik, mungkin membaca dokumen penyedia pembayaran, mungkin menolak permintaan yang akan merepotkan semua orang.',
          'Besok pagi, sebut salah satunya. Pilih yang akibatnya paling jelas bagi orang lain. Ucapkan biasa saja, lalu persilakan orang berikutnya. Kamu akan heran betapa sederhananya membuat sehari kerja kembali terlihat.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w06-32-giliran-bicara-tanpa-kode',
    title: 'Giliranmu Bicara, dan Kemarin Kamu Tidak Menulis Kode',
    excerpt: 'Rekan sebelumnya menyebut dua halaman jadi. Sekarang semua mata ke kamu. Cara mengenali dorongan untuk bergumam, dan menyiapkan satu baris yang jujur.',
    tags: ['Rapat harian', 'Komunikasi'],
    lead: 'Dua halaman jadi, satu filter jadi. Rekan di sebelahmu selesai bicara dan tersenyum. Lingkaran itu bergeser satu orang, dan kamu mendadak sangat tertarik pada tutup botol minummu.',
    sections: [
      { id: 'momen', title: 'Lima detik yang terasa panjang', body:
        p('Tim ini membuat aplikasi stok toko buku. Kemarin kamu memeriksa kode orang lain sampai siang, mengurus akses data penerbit, lalu membantu anak magang yang laptopnya tidak mau menjalankan proyek. Tidak ada satu baris kode pun dengan namamu.',
          'Di kepalamu muncul dua pilihan buruk. Pertama, bergumam “lanjut yang kemarin” dan berharap giliran cepat pindah. Kedua, membesar-besarkan sesuatu supaya terdengar setara dengan dua halaman itu.',
          'Kedua pilihan lahir dari anggapan yang sama: bahwa rapat ini adalah lomba, dan kamu datang tanpa bekal.') },
      { id: 'terjadi', title: 'Yang sebenarnya ditunggu orang', body:
        p('Coba ingat apa yang kamu lakukan saat orang lain bicara. Kamu tidak sedang memberi nilai. Kamu menyaring: apakah ini ada hubungannya denganku? Apakah aku harus menunggu sesuatu, membantu sesuatu, atau berhati-hati pada sesuatu?',
          'Orang lain mendengarkanmu dengan cara yang sama. Jadi “dua halaman jadi” berguna karena ada yang bisa mulai menguji. “Akses data penerbit sudah keluar” berguna dengan alasan serupa, sebab ada yang bisa mulai memasukkan judul baru. Tidak ada yang lebih tinggi.',
          'Sebaliknya, gumaman merugikan mereka. Kalau aksesnya sudah keluar dan kamu tidak bilang, seseorang akan menunggu sehari lagi untuk pintu yang sebenarnya terbuka.') },
      { id: 'tanda', title: 'Kenali gerakan mundurnya', body:
        table(['Yang keluar dari mulutmu', 'Yang sedang kamu lakukan'],
          ['“Masih sama kayak kemarin.”', 'Menutup pembicaraan sebelum ada pertanyaan'],
          ['“Cuma bantu-bantu.”', 'Mengecilkan sebelum orang lain sempat'],
          ['“Kemarin agak chaos.”', 'Menyebut suasana, menyembunyikan isinya'],
          ['“Hari ini pasti kelar.”', 'Membayar rasa malu dengan janji']) +
        p('Baris terakhir paling mahal. Janji yang lahir dari rasa malu jarang memperhitungkan apa pun, dan besok pagi kamu akan berdiri di lingkaran yang sama dengan rasa malu yang lebih besar.') },
      { id: 'sepuluh', title: 'Sepuluh menit sebelum rapat', body:
        p('Kalimat yang baik jarang muncul saat semua orang menatapmu. Siapkan sebelum berdiri.') +
        story('Dari ingatan kabur ke satu baris', 'Kalau hanya punya satu menit, kerjakan langkah kedua dan ketiga saja.',
          { at: '08.50', title: 'Buka jejak kemarin', text: 'Percakapan, permintaan tinjauan, kalender.' },
          { at: '08.53', title: 'Tulis tiga kejadian', text: 'Periksa kode. Akses penerbit. Laptop magang.' },
          { at: '08.55', title: 'Tambahkan “jadi”', text: '“Aksesnya keluar, jadi judul baru bisa masuk hari ini.”', tag: 'kuncinya di sini', mood: 'up' },
          { at: '08.58', title: 'Pilih satu atau dua', text: 'Yang paling memengaruhi pekerjaan orang lain.' },
          { at: '09.00', title: 'Baca saja', text: 'Melihat catatan itu wajar. Tidak ada yang menilai hafalanmu.', mood: 'up' }) },
      { id: 'terlanjur', title: 'Kalau kamu terlanjur bergumam', body:
        p('Rapatnya selesai, dan kamu baru sadar ada kabar penting yang tidak kamu sebut. Tidak perlu menunggu besok. Kirim satu pesan ke grup:') +
        chat('Menyusul setelah rapat', 'Tidak perlu meminta maaf panjang. Kabarnya yang penting.',
          { who: 'Kamu', text: 'Ketinggalan tadi: akses data penerbit sudah keluar kemarin sore. Yang mau memasukkan judul baru sudah bisa.', me: true },
          { who: 'Rekan', text: 'Wah pas, aku nungguin itu. Kukerjakan siang ini.' }) +
        p('Balasan seperti itu mengajarkan lebih banyak daripada nasihat mana pun. Kamu melihat sendiri bahwa hal yang kamu anggap remeh sedang ditunggu orang.') },
      { id: 'batas', title: 'Hari yang memang sepi', body:
        p('Kadang kemarin benar-benar tidak menghasilkan apa-apa. Kamu mengejar satu dugaan sampai sore dan ternyata salah. Sebutkan juga: “Stok ganda itu ternyata bukan dari pemindai. Hari ini kucek proses returnya.” Satu dugaan yang gugur menghemat waktu orang berikutnya.',
          'Dan kalau kamu kurang tidur lalu tidak bisa bekerja dengan baik, kamu tidak berutang pengakuan kepada seluruh lingkaran. “Kemarin lambat, hari ini lanjut di retur” sudah cukup dan tetap jujur.',
          'Kalau rapat harianmu memang terasa seperti lomba, dengan pujian untuk daftar terpanjang dan alis terangkat untuk sisanya, persoalannya lebih besar daripada kalimatmu. Bicarakan dengan pemimpin tim secara pribadi. Sementara itu, tetaplah menyebut apa yang bergerak. Suasana ruangan sering berubah pelan-pelan, mulai dari satu orang yang tidak ikut berlomba.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w06-33-sebutkan-akibatnya',
    title: 'Sebutkan Akibatnya, Kegiatannya Belakangan',
    excerpt: 'Mengapa “aku memeriksa kode” lewat begitu saja, sementara “ongkosnya sempat jadi nol” membuat orang menoleh. Tiga jenis akibat dan cara menemukannya.',
    tags: ['Komunikasi', 'Dampak kerja'],
    lead: 'Teknisi lift yang datang sebulan sekali bisa berkata, “Tadi aku memeriksa kabel.” Bisa juga, “Satu kabelnya mulai aus, sudah kuganti.” Pekerjaannya sama persis. Hanya kalimat kedua yang membuatmu bersyukur ia datang.',
    sections: [
      { id: 'dua', title: 'Kegiatan meminta pendengar menebak', body:
        p('Ketika kamu berkata “kemarin aku memeriksa kode”, pendengar menerima separuh informasi. Ia harus melengkapi sendiri: lalu kenapa? Apakah ada temuan? Apakah semuanya baik? Karena rapat berjalan cepat, ia tidak akan menebak. Kalimatmu lewat.',
          'Akibat menutup celah itu. “Aku memeriksa kode dan menemukan ongkos ojek malam hari jadi nol” sudah memuat alasan mengapa pekerjaan itu perlu ada. Pendengar tidak perlu memahami kodenya untuk mengerti apa yang nyaris terjadi.') +
        anatomy('Satu kalimat yang lengkap', 'Kegiatannya tetap disebut. Ia hanya tidak dibiarkan sendirian.',
          ['Kemarin aku memeriksa kode tarif', 'Kegiatannya. Cukup beberapa kata, supaya jelas konteksnya.'],
          ['dan menemukan ongkos malam jadi nol.', 'Temuannya. Hal konkret yang bisa dibayangkan orang di luar tim.'],
          ['Sudah dibetulkan sebelum rilis sore.', 'Keadaan sekarang. Pendengar tahu apakah ia perlu khawatir.']) },
      { id: 'tiga', title: 'Tiga jenis akibat', body:
        p('Kalau kamu merasa pekerjaanmu “tidak ada akibatnya”, biasanya kamu hanya mencari satu jenis. Ada tiga yang bisa dicari.') +
        table(['Jenis', 'Pertanyaannya', 'Contoh di aplikasi ojek'],
          ['Yang dicegah', 'Apa yang hampir terjadi?', 'Penumpang malam hampir tidak ditagih'],
          ['Yang terbuka', 'Siapa yang sekarang bisa lanjut?', 'Tim peta sudah bisa memakai data jalan baru'],
          ['Yang jadi jelas', 'Apa yang kemarin masih teka-teki?', 'Pesanan ganda ternyata dari sinyal yang putus']) +
        p('Jenis pertama paling sering luput karena tidak ada kejadiannya. Tidak ada penumpang yang mengeluh, tidak ada laporan, tidak ada apa-apa. Pencegahan yang berhasil terlihat persis seperti hari biasa, jadi kalau kamu tidak menyebutnya, tidak akan ada orang yang tahu.') },
      { id: 'mengapa', title: 'Mengapa ini tidak sama dengan menyombong', body:
        p('Banyak orang menahan diri karena takut terdengar pamer. Ada cara sederhana untuk membedakannya: perhatikan siapa yang menjadi pusat kalimat.',
          '“Untung ada aku, kalau tidak kacau semua” berpusat pada dirimu dan menyiratkan orang lain ceroboh. “Ongkos malam sempat jadi nol, sekarang sudah benar” berpusat pada keadaan. Pendengar mendapat kabar, dan rekan yang menulis kodenya tidak dipermalukan.',
          'Karena itu, saat menyebut kesalahan yang kamu temukan di pekerjaan orang, sebut kesalahannya dan lewati namanya. Kalau ada yang patut disebut namanya, sebut orang yang membantu: “Cepat ketemu karena catatannya rapi.”') },
      { id: 'klinik', title: 'Prinsip yang sama di ruang perawatan', body:
        p('Pikirkan pergantian jaga perawat. Kalimat “semua pasien sudah diperiksa” terdengar rapi, tetapi perawat berikutnya tidak tahu harus melakukan apa. Kalimat “pasien di kamar empat demamnya turun, tetapi belum mau makan” langsung mengarahkan perhatian.',
          'Yang membuat kalimat kedua lebih baik adalah kegunaannya bagi pendengar. Ia bisa bertindak dari sana. Itulah ujian yang juga bisa kamu pakai: setelah mendengar kalimatku, adakah orang yang akan berbuat sesuatu dengan cara berbeda?') +
        dots('Seberapa berguna bagi pendengar', 'Perkiraan kasar, untuk membandingkan. Semakin bisa ditindaklanjuti, semakin berisi.',
          ['“Kemarin rapat.”', 1, 'Tidak ada yang bisa dilakukan dengannya'],
          ['“Rapat soal tarif.”', 2, 'Tahu temanya saja'],
          ['“Tarif bandara diputuskan tetap.”', 4, 'Orang berhenti menunggu keputusan'],
          ['“Tarif bandara tetap, jadi layarnya boleh dirilis.”', 5, 'Ada yang langsung bergerak']) },
      { id: 'patah', title: 'Di mana prinsip ini patah', body:
        ul(`${b('Akibatnya belum ada.')} Membaca dokumentasi seharian mungkin baru terasa bulan depan. Katakan apa adanya: “Baru sampai paham alurnya, belum ada keputusan.” Jangan mengarang dampak.`,
          `${b('Akibatnya hanya dugaan.')} “Ini menyelamatkan jutaan rupiah” tanpa dasar akan merusak kepercayaan pada kalimatmu yang lain. Sebut yang kamu tahu: “Semua perjalanan setelah pukul sepuluh malam akan gratis.”`,
          `${b('Semua hal dipaksa punya akibat besar.')} Merapikan nama variabel cukup disebut merapikan. Kalau setiap pagi terdengar seperti penyelamatan, orang akan berhenti percaya.`,
          `${b('Akibatnya sensitif.')} Celah keamanan yang belum ditutup lebih baik disampaikan ke orang yang tepat dulu, sebelum menjadi cerita di ruangan penuh.`) },
      { id: 'latih', title: 'Latihan satu kata', body:
        p('Ambil kalimat laporanmu yang paling datar, lalu sambung dengan kata “jadi”. “Kemarin aku memperbarui pustaka peta, jadi...” Kalau sambungannya mudah, kamu sudah menemukan akibatnya. Kalau macet, coba kata “soalnya”: “soalnya versi lama berhenti didukung bulan depan.”',
          'Kalau dua-duanya macet, berhenti sejenak. Mungkin pekerjaannya memang belum perlu dilakukan, dan itu temuan yang juga pantas dibawa ke rapat.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w06-34-catat-terus-selamanya',
    title: 'Mitos: Kalau Catatannya Berguna, Teruskan Selamanya',
    excerpt: 'Seminggu mencatat memberi gambaran, setahun mencatat memberi beban. Kapan berhenti, kapan mengulang, dan kapan pencatatan terus-menerus memang perlu.',
    tags: ['Kebiasaan kerja', 'Pengukuran'],
    lead: 'Minggu pertama kamu menemukan tujuh jam yang tidak pernah kamu sadari. Rasanya seperti menyalakan lampu. Maka kamu memutuskan untuk mencatat setiap hari, mulai sekarang, seterusnya. Pada minggu kelima kamu mencatat waktu yang habis untuk mencatat.',
    sections: [
      { id: 'pikat', title: 'Kenapa sulit berhenti', body:
        p('Keyakinan ini punya logika yang rapi. Kalau lima hari saja sudah membuka mata, bayangkan setahun. Ditambah lagi, mencatat memberi rasa terkendali: hari yang kacau pun terlihat tertib ketika sudah menjadi baris-baris.',
          'Masalahnya, manfaat catatan tidak bertambah secepat jumlah harinya. Minggu pertama memberi tahu bahwa rapatmu delapan jam. Minggu kedua memberi tahu tujuh setengah. Minggu ketiga delapan lagi. Kamu sudah tahu jawabannya sejak lama, dan sejak itu kamu hanya mengulang pertanyaan.') },
      { id: 'dokter', title: 'Dokter memasang alat, lalu melepasnya', body:
        p('Untuk memeriksa irama jantung, dokter kadang meminta pasien memakai alat perekam kecil selama sehari atau beberapa hari. Alatnya mencatat terus sementara pasien beraktivitas seperti biasa. Setelah itu alatnya dilepas, rekamannya dibaca, dan perhatian pindah ke pengobatan.',
          'Kebanyakan pasien tidak pulang dengan alat itu untuk dipakai selamanya. Rekaman dibuat untuk menjawab satu pertanyaan. Setelah terjawab, yang menyembuhkan adalah tindakan sesudahnya.',
          'Catatan waktumu bekerja dengan cara yang sama. Kalau rekamannya terus berjalan tetapi tidak ada yang diubah, kamu hanya punya rekaman yang sangat lengkap tentang masalah yang masih ada.') +
        cycle('Pakai catatan sebagai putaran pendek', 'Sebagian besar waktu dihabiskan di langkah ketiga, tanpa mencatat apa pun.', 'Satu pola',
          ['Catat', 'lima hari, seadanya'], ['Baca', 'pilih satu kejutan'], ['Ubah', 'satu hal, beberapa minggu'], ['Cek', 'hitung kelompok itu saja']) },
      { id: 'harga', title: 'Harga yang pelan-pelan muncul', body:
        ul(`${b('Perhatian terpotong.')} Setiap pindah kegiatan kini punya langkah tambahan. Kecil, tetapi terjadi puluhan kali sehari.`,
          `${b('Isinya memburuk.')} Setelah beberapa minggu orang mulai mengisi dari ingatan di sore hari. Barisnya lengkap dan makin jauh dari kejadian.`,
          `${b('Hari mulai dibentuk oleh tabel.')} Kamu enggan membantu rekan karena akan merusak angka kode hari itu. Alat ukurnya sudah berubah menjadi pengemudi.`,
          `${b('Ada yang tergoda membandingkan.')} Tumpukan catatan setahun mengundang pertanyaan “kenapa angkamu lebih kecil dari dia?”.`) +
        p('Harga terakhir perlu ditekankan. Ambil dua orang di tim aplikasi toko tani. Yang satu membangun halaman katalog dan menulis kode dua puluh jam. Yang lain menjaga pembayaran dan menghabiskan dua belas jam menelusuri transaksi yang gagal. Membandingkan jam kode mereka sama seperti membandingkan jam memasak koki dengan jam memasak kasir. Begitu perbandingan itu diumumkan, minggu berikutnya angka keduanya akan mirip, dan keduanya tidak benar.') },
      { id: 'henti', title: 'Tentukan akhir sejak awal', body:
        p('Sebelum menulis baris pertama, tulis tanggal berhentinya. Lalu pakai pegangan sederhana ini untuk memutuskan apa yang terjadi setelahnya:') +
        table(['Keadaan', 'Yang dilakukan'],
          ['Polanya sudah jelas', 'Berhenti, ubah satu hal'],
          ['Dua minggu berturut-turut mirip', 'Berhenti, tidak ada yang baru'],
          ['Minggunya sangat tidak biasa', 'Tambah satu minggu, lalu berhenti'],
          ['Perubahan sudah jalan sebulan', 'Hitung satu kelompok saja'],
          ['Peran atau tim berganti', 'Catat lima hari lagi']) +
        p('Ulangi hanya kalau ada yang terasa janggal lagi, misalnya rencana mulai meleset atau badan lelah tanpa alasan. Rasa janggal adalah pemicu yang lebih baik daripada jadwal.') },
      { id: 'benar', title: 'Kapan catatan memang perlu berjalan terus', body:
        p('Beberapa jenis pencatatan pantas berlangsung tanpa henti, dan ciri mereka mirip: dikerjakan mesin atau diwajibkan oleh aturan yang jelas.') +
        ul('Pemantauan sistem, seperti jumlah pembayaran gagal per jam. Mesin yang mencatat, dan orang hanya melihat ketika batasnya terlewati.',
          'Jam kerja yang ditagihkan ke klien, karena ada uang yang bergantung padanya.',
          'Catatan harian singkat yang kamu nikmati, misalnya tiga kalimat sebelum pulang. Isinya cerita, dan bebannya hampir tidak ada.',
          'Catatan yang diminta tenaga kesehatan untuk memantau energi atau tidurmu.') +
        p('Bedanya dengan catatan jam kerja manual: yang ini punya pembaca tetap dan keputusan tetap. Selalu ada seseorang atau sesuatu yang bertindak ketika angkanya berubah.',
          'Jadi sebelum meneruskan ke minggu berikutnya, ajukan satu pertanyaan: keputusan apa yang akan kuambil dari catatan minggu depan yang tidak bisa kuambil hari ini? Kalau tidak ada jawabannya, lipat kertasnya. Kamu sudah selesai mencatat, dan bagian yang berguna baru dimulai.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w06-35-tiga-kalimat-rapat-pagi',
    title: 'Pola Tiga Kalimat untuk Laporan Rapat Pagi',
    excerpt: 'Yang bergerak, akibatnya, yang tertahan. Cara menyusun laporan setengah menit yang membuat orang bisa bertindak, lengkap dengan contoh dan template.',
    tags: ['Rapat harian', 'Template'],
    lead: 'Laporan pagi yang baik selesai sebelum orang sempat melirik ponselnya, dan tetap meninggalkan sesuatu yang bisa dikerjakan. Setengah menit cukup, asalkan setiap kalimat punya tugas.',
    sections: [
      { id: 'pola', title: 'Tugas tiap kalimat', body:
        stack('Tiga kalimat, dari yang paling mudah', 'Kalimat terbawah paling sering dilewatkan, padahal dari sanalah bantuan datang.',
          { name: 'Yang bergerak', does: 'Satu hal yang keadaannya berubah sejak kemarin.', without: 'orang mengira tidak ada kemajuan.' },
          { name: 'Akibatnya', does: 'Apa yang sekarang bisa dilakukan, dan oleh siapa.', without: 'kabarnya terdengar seperti urusan pribadi.' },
          { name: 'Yang tertahan', does: 'Apa yang kamu tunggu, dan dari siapa.', without: 'tidak ada yang tahu bahwa kamu butuh bantuan.' }) +
        p('Perhatikan bahwa tidak satu pun meminta daftar kegiatan. Daftar lengkap bisa ditulis di tempat lain bagi yang mau membacanya. Ruangan pagi itu hanya perlu tahu apa yang berubah.') },
      { id: 'susun', title: 'Menyusunnya dari hari yang berantakan', body:
        p('Contohnya tim aplikasi donasi. Catatan mentahmu kemarin kira-kira begini: balas surel bank, rapat laporan bulanan, periksa kode halaman kuitansi, cari tahu kenapa donasi lewat dompet digital kadang tercatat dua kali, dan bantu panitia mengunduh data.') +
        ol(`${b('Coret yang keadaannya tidak berubah.')} Rapat laporan bulanan tidak menghasilkan keputusan baru. Coret. Mengunduh data untuk panitia sudah selesai dan tidak memengaruhi siapa pun di ruangan ini. Coret juga.`,
          `${b('Dari sisanya, pilih yang paling memengaruhi orang lain.')} Donasi ganda menang, karena bagian keuangan sedang menahan laporannya.`,
          `${b('Tulis kalimat pertama sebagai keadaan.')} “Donasi ganda sudah ketemu sebabnya: bank mengirim pemberitahuan dua kali.”`,
          `${b('Sambung dengan “jadi”.')} “Jadi perbaikannya bisa kukerjakan hari ini, dan keuangan boleh mulai memisahkan data yang ganda.”`,
          `${b('Tutup dengan yang kamu tunggu.')} “Yang masih tertahan, aku butuh contoh pemberitahuan asli dari bank. Ada yang punya kontak selain surel umum?”`) +
        p('Bacakan sambil melihat jam. Kalau lebih dari setengah menit, biasanya kalimat pertama memuat dua kabar sekaligus. Simpan salah satunya untuk percakapan setelah rapat.') },
      { id: 'dengar', title: 'Kenapa kalimat ketiga pantas dilatih', body:
        chat('Setengah menit yang membuka jalan', 'Orang yang punya jawabannya sering duduk satu ruangan denganmu, dan tidak tahu kamu mencarinya.',
          { who: 'Kamu', text: 'Aku masih butuh contoh pemberitahuan dari bank. Surel umum belum dibalas dua hari.', me: true },
          { who: 'Rekan', text: 'Lho, aku punya nomor bagian teknisnya. Nanti kukirim.' },
          { who: 'Kamu', text: 'Wah, makasih. Berarti siang ini bisa jalan.', me: true }) +
        p('Banyak orang menyembunyikan hambatan karena terdengar seperti pengakuan tidak mampu. Supaya lebih ringan, sebutkan tiga hal dengan datar: apa yang ditunggu, sudah berapa lama, dan bantuan seperti apa yang berguna. Hindari kalimat “bank lambat banget”, karena tidak ada yang bisa menolong keluhan.',
          'Kalau tidak ada yang tertahan, katakan “tidak ada yang kutunggu”. Itu juga kabar.') },
      { id: 'ragam', title: 'Variasi untuk hari yang berbeda', body:
        table(['Harimu', 'Contoh kalimat pertama'],
          ['Seharian memeriksa kode', '“Halaman kuitansi aman dirilis, satu salah hitung sudah dibetulkan.”'],
          ['Menyelidiki, belum ketemu', '“Penyebabnya bukan di aplikasi, tinggal dua kemungkinan.”'],
          ['Membantu orang baru', '“Anggota baru sudah bisa menjalankan proyek sendiri.”'],
          ['Tidak banyak bergerak', '“Masih di tempat yang sama, dan ini yang menahanku.”']) +
        p('Baris keempat sering memicu bantuan paling cepat, asal langsung disusul kalimat ketiga.') },
      { id: 'template', title: 'Template dan batasnya', body:
        p('Simpan di catatanmu, isi lima menit sebelum rapat:') +
        quote('Yang bergerak: [hal] sekarang [keadaan baru].', 'Akibatnya: jadi [siapa] bisa [tindakan].', 'Yang tertahan: menunggu [apa] dari [siapa], sejak [kapan]. Butuh [bantuan].') +
        checks('Sebelum kamu bicara',
          'Kalimat pertamaku menyebut keadaan yang berubah, tidak hanya kegiatan.',
          'Orang di luar tugasku bisa memahaminya.',
          'Ada satu orang yang bisa bertindak setelah mendengarnya.',
          'Yang kutunggu punya nama dan lama waktunya.',
          'Seluruhnya selesai dalam setengah menit.',
          'Pembahasan panjang sudah kusimpan untuk setelah rapat.') +
        p('Pola ini membantu ketika laporanmu biasanya kabur atau kepanjangan. Kalau timmu sudah nyaman dengan cara sendiri, ambil kalimat ketiganya saja. Dan kalau suatu pagi polanya terdengar kaku, langgar dengan senang hati. Yang dicari adalah orang lain tahu harus berbuat apa, dan itu bisa dicapai dengan banyak cara.',
          'Tim yang rapatnya lewat tulisan bisa memakai urutan yang sama. Keuntungannya, kalimat ketiga tetap terbaca oleh orang yang baru membuka pesan siang hari.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w06-36-orang-yang-dicari-saat-macet',
    title: 'Siapa yang Selalu Dicari Saat Semuanya Macet?',
    excerpt: 'Namanya jarang muncul di papan tugas, tetapi semua orang mencarinya. Refleksi untuk mengenali orang itu, meringankan bebannya, dan berterima kasih dengan tepat.',
    tags: ['Refleksi tim', 'Apresiasi'],
    lead: 'Pikirkan tiga kejadian terakhir ketika timmu buntu. Siapa yang kamu hubungi? Kalau nama yang sama muncul dua kali, kamu sudah menemukan orang yang ingin dibicarakan tulisan ini.',
    sections: [
      { id: 'orang', title: 'Orang dengan daftar yang pendek', body:
        p('Di tim aplikasi kos-kosan, mungkin ada seseorang yang menutup dua tiket dalam dua minggu. Rekan lain menutup enam. Kalau hanya melihat papan, kamu tahu siapa yang tampak kurang produktif.',
          'Lalu perhatikan percakapannya. Pemilik kos yang tagihannya kacau dibantu olehnya. Dua pengembang baru bertanya kepadanya sebelum bertanya ke mana pun. Ketika unggahan foto kamar tiba-tiba gagal pada Jumat malam, dialah yang ingat bahwa kejadian serupa pernah terjadi, dan di mana catatannya.',
          'Sebagian dari enam tiket orang lain bisa selesai karena dua jam yang ia berikan. Papan mencatat siapa yang menyelesaikan. Ia tidak mencatat siapa yang membuatnya mungkin.') },
      { id: 'cari', title: 'Empat pertanyaan untuk menemukannya', body:
        ol('Siapa yang kamu cari ketika dokumentasi tidak membantu?',
          'Siapa yang biasanya menyambut orang baru, walaupun tidak pernah ditugaskan?',
          'Siapa yang sering berkata “sudah kubereskan tadi” tentang hal yang tidak kamu tahu rusak?',
          'Siapa yang meredakan ketegangan ketika dua bagian mulai saling menyalahkan?') +
        p('Tulis nama untuk masing-masing. Bisa jadi orangnya berbeda-beda. Pekerjaan tak terlihat punya beberapa rupa, dan pertanyaan terakhir menunjuk jenis yang paling jarang disebut: menjaga supaya orang tetap bisa bekerja sama.') },
      { id: 'arti', title: 'Yang tersingkap dari jawabanmu', body:
        ul(`${b('Satu nama menjawab keempatnya.')} Timmu beruntung sekaligus rapuh. Orang ini mungkin lelah dan tidak punya bukti untuk menjelaskannya.`,
          `${b('Namanya kamu sendiri.')} Mungkin ada rasa lega membacanya. Tanyakan juga: apakah ada yang tahu? Kalau tidak, orang lain mustahil membantumu.`,
          `${b('Kamu tidak bisa menyebut nama.')} Bisa jadi tugas itu benar-benar terbagi rata. Bisa jadi kamu belum pernah memperhatikan. Tanyakan pada anggota terbaru, karena ia masih ingat siapa yang menolongnya.`,
          `${b('Namanya muncul, disusul rasa kesal.')} “Dia selalu ikut campur.” Periksa lagi. Kadang orang memang perlu diberi ruang. Kadang ia menambal sesuatu yang tidak kalian sadari berlubang.`) },
      { id: 'terima', title: 'Terima kasih yang menyebut kejadiannya', body:
        p('“Makasih ya, kamu selalu bisa diandalkan” terdengar hangat, tetapi mudah lewat. Lebih dari itu, kalimat ini diam-diam meminta orangnya terus begitu. Sebutkan satu kejadian dan akibatnya.') +
        chat('Pesan yang diingat orang', 'Tidak perlu panjang, dan tidak perlu menunggu perpisahan.',
          { who: 'Kamu', text: 'Kemarin kamu duduk sejam sama anggota baru soal tagihan. Pagi ini dia sudah membetulkan satu bug sendiri. Makasih, itu ngefek banget.', me: true },
          { who: 'Rekan', text: 'Lho, kirain nggak ada yang lihat.' }) +
        p('Kirim langsung ke orangnya lebih dulu. Tidak semua orang nyaman dipuji di depan umum. Kalau kamu ingin menyebutnya di rapat, tanyakan apakah ia keberatan.') },
      { id: 'lanjut', title: 'Pujian saja bisa menjadi jebakan', body:
        p('Hati-hati berhenti di ucapan terima kasih. Kalau seseorang memikul terlalu banyak dan hanya dibalas pujian, bebannya tidak berkurang sedikit pun. Ia malah makin sulit berkata tidak. Sandingkan dua hal ini:') +
        table(['Hanya memuji', 'Meringankan'],
          ['“Kalau soal tagihan memang jagonya.”', '“Boleh aku ikut waktu kamu menangani tagihan berikutnya?”'],
          ['“Untung ada kamu Jumat malam.”', '“Jumat malam berikutnya giliranku. Ajari aku caranya.”'],
          ['“Orang baru pasti ke kamu.”', '“Penyambutan orang baru kita masukkan rencana, bergantian.”']) +
        p('Kalau kamu pemimpin tim, tambahkan satu hal: pastikan pekerjaan itu ikut dibicarakan saat menilai kinerja. Sulit meminta orang terus membantu bila setiap penilaian hanya menghitung tiketnya sendiri.',
          'Tanyakan juga apa yang ia inginkan. Ada orang yang memang senang membantu dan ingin itu diakui sebagai perannya. Ada yang sebenarnya rindu mengerjakan satu hal sampai tuntas. Kamu tidak akan tahu dari luar.') },
      { id: 'langkah', title: 'Satu langkah sebelum hari berakhir', body:
        p('Pilih satu nama dari daftarmu. Ingat satu kejadian yang spesifik dalam beberapa minggu terakhir, lalu kirim pesan dua kalimat: apa yang ia lakukan, dan apa akibatnya bagimu.',
          'Kemudian, untuk dirimu sendiri, tulis satu hal dari pekerjaannya yang akan kamu pelajari bulan ini. Dengan begitu, saat timmu macet lagi, akan ada dua orang yang bisa dicari.') },
    ],
  },
];
