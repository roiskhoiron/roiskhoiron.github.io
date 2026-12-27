import { p, ul, ol, b, quote, table, vs, checks, story, chat, anatomy, dots, quad, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w33-19-ganti-refactor-dengan-risiko',
    title: 'Ganti Kata “Refactor” dengan Risiko yang Bisa Dihitung',
    excerpt: 'Permintaan yang sama berubah nasibnya ketika kamu menyebut kejadian, jumlah, dan sumbernya. Cara menerjemahkan utang teknis tanpa melebih-lebihkan.',
    tags: ['Utang teknis', 'Risiko'],
    lead: 'Editor kodemu tahu apa yang salah. Untuk mengetahui seberapa penting, kamu perlu membuka catatan yang lain.',
    sections: [
      { id: 'tutup', title: 'Tutup editornya dulu', body:
        p('Kamu merawat aplikasi tiket kapal penyeberangan, dan modul kuotanya mengkhawatirkan. Naluri pertama saat menyusun alasan adalah membuka kode dan mengumpulkan hal yang jelek. Bahannya melimpah, dan hampir semuanya tidak berguna untuk percakapan ini.',
          'Buka tiga tempat lain: catatan keluhan, riwayat pengembalian uang, dan log pemesanan. Cocokkan ketiganya. Dari sana muncul kalimat seperti: “Dalam tiga bulan, tujuh kali penumpang yang memegang tiket ditolak naik karena kuota sudah penuh. Lima di antaranya Jumat sore.”',
          'Kalimat itu tidak menyebut satu pun istilah pemrograman, dan ia lebih kuat daripada seluruh isi editor. Angkanya contoh, tetapi bentuknya yang patut ditiru: ada kejadian, jumlah, rentang waktu, dan pola.') },
      { id: 'terjemah', title: 'Menerjemahkan satu per satu', body:
        vs('Dari tindakan ke risiko', 'Yang biasa ditulis', 'Yang dialami orang',
          ['Refactor modul kuota', 'Menghentikan tiket terjual melebihi kursi'],
          ['Race condition', 'Dua pembelian bersamaan mendapat kursi terakhir yang sama'],
          ['Kode rapuh', 'Mengubah kuota bisa salah hitung, dan kita baru tahu di dermaga'],
          ['Tidak ada tes', 'Kesalahan ditemukan penumpang lebih dulu']) +
        p('Risiko, dalam bahasa sehari-hari, terdiri dari dua hal: seberapa mungkin sesuatu terjadi, dan seberapa buruk kalau terjadi. “Refactor” tidak memuat keduanya. Itu sebabnya orang yang mendengarnya tidak tahu harus menaruhnya di urutan ke berapa.',
          'Kolom kanan juga lebih mudah dibantah, dan itu kelebihannya. Kalau kepala dermaga berkata “rasanya tidak pernah sampai tujuh kali”, kalian bisa membuka catatan bersama. Tidak ada yang bisa membuka catatan untuk memeriksa kata “rapuh”.') +
        p('Lakukan penerjemahan sebelum memilih mana yang akan diajukan, karena urutannya sering berubah. Hal yang paling mengganggumu di editor bisa menghasilkan kolom kanan yang pucat, sementara catatan kecil di pojok daftar ternyata berarti seorang ibu dan dua anaknya tertahan di dermaga sampai malam. Biarkan kolom kanan yang menentukan mana yang maju lebih dulu.') },
      { id: 'utuh', title: 'Sertakan kalimat yang melemahkanmu', body:
        p('Tambahkan satu kalimat lagi: “Sebagian besar perjalanan tetap berjalan benar.” Rasanya seperti menembak kaki sendiri. Kenapa menyebut hal yang mengurangi urgensi?',
          'Karena pendengarmu akan menemukannya juga. Ia tahu bahwa kapal berangkat setiap hari tanpa keributan. Kalau gambaranmu terlalu gelap, ia akan menyimpulkan bahwa kamu membesar-besarkan, dan tujuh kejadian yang nyata ikut diragukan. Dengan menyebutnya lebih dulu, kamu menunjukkan bahwa kamu melihat keseluruhan, lalu tetap menganggap tujuh kejadian itu patut dihentikan.') +
        anatomy('Satu paragraf yang bisa diperiksa', 'Empat potongan, masing-masing dengan tugasnya.',
          ['Tujuh kali dalam tiga bulan, penumpang bertiket ditolak naik.', 'Kejadian dan jumlahnya.'],
          ['Sumbernya catatan pengembalian uang, dicocokkan dengan log.', 'Asal angka, supaya bisa dicek orang lain.'],
          ['Sebagian besar perjalanan tidak bermasalah.', 'Ukuran yang wajar.'],
          ['Penjualan daring untuk libur sekolah akan memadatkan jam yang sama.', 'Alasan kenapa sekarang.']) },
      { id: 'sekarang', title: 'Menemukan alasan “kenapa sekarang”', body:
        p('Potongan keempat sering menjadi penentu. Masalah yang sudah berlangsung setahun mudah dijawab dengan “ya sudah, setahun lagi juga bisa”. Yang mengubah jawaban itu adalah perubahan keadaan.',
          'Baca rencana fitur beberapa bulan ke depan sambil memegang daftar risikomu. Adakah yang menaruh beban tambahan tepat di bagian yang lemah? Bila penjualan daring dibuka serentak pada pukul delapan pagi, pembelian yang tadinya tersebar akan menumpuk di menit yang sama. Fitur yang paling ditunggu ternyata memperbesar masalah yang paling dikeluhkan.',
          'Temuan seperti ini mengubah posisimu. Kamu tidak lagi bersaing dengan fitur itu. Kamu sedang memastikan fitur itu tidak berakhir di dermaga dengan antrean orang marah.') },
      { id: 'angka', title: 'Kalau angkanya tidak ada', body:
        p('Banyak tempat tidak mencatat keluhan dengan rapi. Ada beberapa jalan yang tetap jujur:') +
        ul('Tanyakan kepada petugas, lalu tulis sebagai ingatan: “menurut dua petugas dermaga, sekitar sekali sepekan”.',
          'Hitung jejaknya di data, misalnya jumlah perjalanan yang tiketnya melebihi kapasitas.',
          'Mulai mencatat dari hari ini, dan sepakati kapan hasilnya dilihat.') +
        p('Sebutkan selalu tingkat keyakinannya. “Kami belum tahu” yang diikuti rencana mengukur lebih dipercaya daripada angka bulat yang tidak jelas asalnya.') +
        p('Data yang dicatat sejak hari ini pun punya nilai ganda. Selain menjadi bahan permintaan, ia nanti menjadi pembanding untuk mengetahui apakah perbaikannya berhasil.') },
      { id: 'batas', title: 'Yang tidak bisa diterjemahkan', body:
        p('Setelah berusaha, sebagian pekerjaan tetap tidak punya terjemahan. Mungkin memang belum ada risikonya. Mungkin manfaatnya hanya bagi tim, dan itu bisa dikatakan apa adanya dengan ukuran waktu: “perubahan kuota yang sekarang lima hari akan menjadi dua hari.”',
          'Yang perlu dihindari adalah menempelkan kata “risiko” pada segala hal. Kalau setiap perapian kecil disebut risiko, kata itu akan segera sama kosongnya dengan “refactor”, dan kamu kehilangan alat terbaikmu saat benar-benar membutuhkannya.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w33-20-fitur-baru-memperparah-masalah',
    title: 'Saat Kamu Sadar Fitur Berikutnya Akan Memperparah Masalah',
    excerpt: 'Pola keluhan sudah terlihat, lalu kamu membaca rencana fitur baru dan pulpenmu berhenti. Yang perlu dilakukan sebelum membunyikan alarm.',
    tags: ['Risiko', 'Perencanaan'],
    lead: 'Dua lembar kertas di mejamu tidak pernah dibaca oleh orang yang sama. Kamu yang pertama kali meletakkannya berdampingan.',
    sections: [
      { id: 'dua', title: 'Dua dokumen yang belum pernah bertemu', body:
        p('Lembar pertama berisi hitunganmu sendiri: tujuh kali jadwal lapangan futsal terpesan ganda dalam tiga bulan, dan lima di antaranya Senin pagi, ketika jadwal sepekan dibuka.',
          'Lembar kedua adalah rencana fitur: pesan ulang otomatis untuk pelanggan tetap. Semua pelanggan, setiap Senin, pada jam yang sama.',
          'Kamu membaca baris itu sekali lagi. Fitur yang paling dinanti pengelola akan mengirim puluhan pesanan tepat ke celah yang menyebabkan jadwal ganda. Tidak ada yang keliru dalam rencananya. Orang yang menulisnya hanya tidak punya lembar pertama.') },
      { id: 'kenapa', title: 'Kenapa hal ini sering lolos', body:
        p('Keluhan dan rencana biasanya hidup di tempat berbeda. Keluhan ada pada orang yang menjawab telepon, rencana ada pada orang yang bicara dengan pemilik. Masing-masing punya rapat sendiri. Kamu yang menyentuh kode mungkin satu-satunya titik temu, dan tidak ada yang secara resmi memintamu membandingkan keduanya.',
          'Karena itu, kesadaran semacam ini sering diikuti keraguan. Pasti sudah ada yang memikirkannya, kan? Anggap saja belum. Bertanya hanya memakan satu menit.') +
        fig('Titik temunya di kode', 'Dua jalur yang wajar, bertemu di bagian yang paling lemah.',
          row(node('Keluhan', 'Jadwal ganda Senin pagi'), arr(), node('Bagian yang sama', 'Cara jadwal dikunci', true), arr(), node('Rencana', 'Pesan ulang otomatis Senin pagi'))) +
        p('Rencana fitur juga biasanya ditulis dari sudut satu pelanggan: seorang pelanggan tetap, satu lapangan, satu jadwal yang terisi otomatis. Dilihat satu per satu, semuanya mulus. Masalahnya baru muncul ketika semua pelanggan melakukannya pada menit yang sama, dan gambaran beramai-ramai itu jarang tertulis di dokumen mana pun.') },
      { id: 'jangan', title: 'Dua langkah yang tergoda kamu ambil', body:
        p('Langkah pertama adalah mengirim pesan ke grup besar: “Fitur ini berbahaya, jangan dirilis.” Pemilik ide akan merasa diserang di depan umum, dan perdebatannya bergeser ke soal nada.',
          'Langkah kedua adalah diam dan berharap. Mungkin tidak separah itu. Mungkin kamu bisa menyelipkan perbaikannya. Kalau dugaanmu benar, diammu akan ditanyakan nanti, dan jawabannya tidak akan enak didengar.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Memastikan sebelum menyampaikan', 'Tujuannya mengubah firasat menjadi satu pertanyaan yang jelas.',
          { at: 'Menit 0–3', title: 'Tulis dugaannya satu kalimat', text: '“Kalau banyak pesanan masuk pada menit yang sama, jadwal ganda bertambah.”' },
          { at: 'Menit 3–6', title: 'Baca ulang kodenya', text: 'Pastikan pesanan otomatis memang lewat jalan yang sama dengan pesanan biasa.', tag: 'bisa gugur di sini' },
          { at: 'Menit 6–8', title: 'Lihat ukurannya', text: 'Berapa pelanggan tetap? Sepuluh dan tiga ratus adalah dua cerita berbeda.' },
          { at: 'Menit 8–10', title: 'Hubungi satu orang', text: 'Pemilik rencananya, secara pribadi, dengan nada bertanya.', mood: 'up' }) +
        p('Langkah kedua kadang mengakhiri segalanya dengan baik. Barangkali pesan ulang diproses bergiliran satu per satu, sehingga celahnya tidak tersentuh. Lebih enak mengetahuinya sekarang daripada setelah membuat orang panik.') +
        p('Kalau di menit keenam kamu masih ragu apakah jalurnya sama, tulis keraguan itu dan tetap hubungi orangnya. “Aku belum yakin, tapi ada satu hal yang ingin kucek bersama” adalah pembuka yang baik. Menunggu sampai benar-benar pasti bisa memakan beberapa hari, sementara rencananya terus berjalan dan janji kepada pelanggan mulai diucapkan.') },
      { id: 'sampaikan', title: 'Cara menyampaikannya', body:
        chat('Membuka percakapan', 'Mulai dari tujuan yang sama, lalu tunjukkan pertemuannya.',
          { who: 'Kamu', text: 'Aku lagi baca rencana pesan ulang otomatis. Ada satu hal yang ingin kucocokkan supaya rilisnya mulus.', me: true },
          { who: 'Produk', text: 'Boleh, soal apa?' },
          { who: 'Kamu', text: 'Senin pagi kita sudah beberapa kali dapat jadwal ganda. Fitur ini mengirim semua pesanan di jam itu. Menurut dugaanku jumlahnya akan naik.', me: true },
          { who: 'Produk', text: 'Wah. Berarti harus ditunda?' },
          { who: 'Kamu', text: 'Belum tentu. Bisa kita kunci dulu jadwalnya, atau pesanannya disebar. Besok kubawa perkiraan keduanya.', me: true }) +
        p('Pertanyaan “harus ditunda?” hampir pasti muncul, dan jawabanmu menentukan suasananya. Bila kamu langsung menjawab ya, kamu menjadi penghalang. Dengan membawa kemungkinan jalan, kamu tetap berada di pihak yang ingin fiturnya berhasil.') +
        p('Siapkan jawaban singkat untuk pertanyaan ukuran. “Sekarang sekitar dua kali sebulan. Dengan tiga ratus pesanan pada menit yang sama, aku belum tahu, tapi bisa kucoba di server uji.” Percobaan kecil seperti itu sering lebih cepat daripada perdebatan, dan hasilnya bisa dilihat bersama.') },
      { id: 'catat', title: 'Setelah percakapan itu', body:
        p('Tulis ringkasannya di tempat rencana itu disimpan: dugaanmu, dasarnya, pilihan yang dibahas, dan siapa yang akan memutuskan. Dua atau tiga kalimat sudah memadai. Kalau akhirnya diputuskan untuk tetap rilis dengan risiko itu, sepakati tandanya, misalnya “kalau pada Senin pertama ada lebih dari dua jadwal ganda, pengiriman otomatis dimatikan dulu”.',
          'Dugaanmu bisa saja tidak terjadi. Tidak apa-apa. Peringatan yang disampaikan dengan ukuran dan dasar yang jelas tetap terhitung baik walaupun Senin itu ternyata tenang.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w33-21-pendapat-bisa-ditolak-kejadian-ditanya',
    title: 'Pendapat Bisa Ditolak, Kejadian Mengundang Pertanyaan',
    excerpt: '“Kode ini rapuh” dan “tujuh kali dalam tiga bulan” membicarakan hal yang sama dengan nasib berbeda. Kenapa kejadian lebih mudah ditindaklanjuti.',
    tags: ['Komunikasi', 'Data'],
    lead: 'Perdebatan paling melelahkan di kantor biasanya berlangsung antara dua kata sifat. Tidak ada yang bisa menang, karena tidak ada yang bisa diperiksa.',
    sections: [
      { id: 'sifat', title: 'Dua kata sifat bertengkar', body:
        p('Dalam rapat tentang aplikasi tagihan air, kamu berkata sistemnya rapuh. Rekan dari bagian pelanggan berkata sistemnya baik-baik saja. Kalian bisa bertahan di posisi masing-masing sampai jam makan siang.',
          'Sekarang ganti kalimatmu: “Selama tiga bulan, empat belas rumah menerima tagihan dengan angka meteran bulan sebelumnya.” Rekanmu tidak punya kalimat lawan yang setara. Yang keluar dari mulutnya justru pertanyaan: rumah yang mana? Kok bisa?',
          'Angkanya contoh. Yang patut diperhatikan adalah perubahan arah percakapannya. Kalimat pertama mengajak orang memilih kubu, kalimat kedua mengajak orang mencari tahu.') },
      { id: 'prinsip', title: 'Prinsipnya', body:
        p(b('Pendapat memuat kesimpulanmu, kejadian memuat bahannya.') + ' Kalau kamu menyerahkan kesimpulan, orang hanya bisa menerima atau menolak. Kalau kamu menyerahkan bahan, mereka bisa menyimpulkan sendiri, dan orang jauh lebih setia pada kesimpulan yang mereka susun sendiri.') +
        table(['Pendapat', 'Kejadian di baliknya', 'Pertanyaan yang muncul'],
          ['Tagihannya kacau', '14 rumah menerima angka bulan lalu', 'Rumah mana saja?'],
          ['Aplikasinya lambat', 'Cetak rekening massal selesai lewat tengah malam', 'Kapan mulai begitu?'],
          ['Kodenya susah', 'Ubah satu tarif butuh enam hari', 'Enam harinya untuk apa?'],
          ['Datanya berantakan', 'Satu pelanggan terdaftar dengan tiga nomor', 'Yang dipakai yang mana?']) },
      { id: 'bentuk', title: 'Empat unsur sebuah kejadian', body:
        ol(b('Apa yang terjadi,') + ' dilihat dari luar: rumah menerima angka lama.',
          b('Berapa kali dan dalam rentang berapa lama.') + ' “Empat belas” tanpa “tiga bulan” belum berarti.',
          b('Dari berapa banyak.') + ' Empat belas dari dua puluh ribu rumah berbeda dengan empat belas dari dua ratus.',
          b('Dari mana kamu tahu.') + ' Catatan keluhan, data, atau ingatan petugas.') +
        p('Unsur ketiga paling sering hilang, kadang karena penuturnya tahu bahwa angka itu akan mengecilkan kesan. Cantumkan saja. Orang yang menemukannya sendiri di kemudian hari akan bertanya-tanya apa lagi yang tidak kamu sebutkan.') +
        p('Kalau keempat unsur itu disusun, hasilnya kira-kira begini: “Empat belas rumah dari dua puluh ribu menerima angka meteran lama selama tiga bulan terakhir, menurut catatan keluhan.” Kalimatnya sedikit lebih panjang daripada “tagihannya kacau”, dan tidak ada satu bagian pun yang perlu dibela dengan suara keras. Kalau ada yang meragukan, bukalah catatannya bersama-sama.') },
      { id: 'domain', title: 'Resep yang sama di ruang lain', body:
        p('Di sekolah, “anak ini nakal” membuat orang tua membela diri. “Tiga kali sepekan ini ia keluar kelas saat pelajaran membaca” membuat orang tua berpikir, lalu mungkin bertanya apakah anaknya kesulitan membaca.',
          'Wasit bekerja dengan cara serupa. “Kamu main kasar” akan diprotes. “Tadi kakimu mengenai lututnya” masih bisa diprotes, tetapi pembicaraannya sekarang tentang satu gerakan yang bisa dilihat lagi di rekaman. Semakin dekat sebuah kalimat dengan kejadian, semakin sempit ruang untuk salah paham.') +
        dots('Seberapa mudah kalimat ini diperiksa', 'Gambaran, tanpa pengukuran.',
          ['“Rapuh”', 1, 'Tergantung siapa yang menilai.'],
          ['“Sering salah”', 2, 'Sering itu berapa?'],
          ['“Beberapa kali bulan ini”', 3, 'Bisa ditelusuri, perlu usaha.'],
          ['“14 rumah, ini daftarnya”', 5, 'Tinggal dibuka bersama.']) },
      { id: 'hati', title: 'Kejadian pun bisa menyesatkan', body:
        p('Kejadian yang benar masih bisa dipilih dengan tidak adil. Kalau kamu mengambil bulan terburuk dan menyajikannya seolah biasa, semua angkanya nyata dan gambarannya palsu. Pakai rentang yang wajar, dan sebutkan kalau ada bulan yang bersih.',
          'Kejadian juga belum menjelaskan sebab. Empat belas tagihan keliru bisa berasal dari kode, dari petugas yang tidak bisa masuk ke halaman rumah, atau dari meteran yang macet. Sampaikan kejadiannya sebagai fakta dan sebabnya sebagai dugaan sampai kamu memeriksanya. Mencampur keduanya dalam satu kalimat adalah cara tercepat kehilangan kepercayaan.') +
        p('Hati-hati pula dengan satu kejadian yang dramatis. Rumah yang ditagih sepuluh kali lipat mudah diingat dan enak diceritakan, sehingga orang mengira itu biasa terjadi. Ceritakan kalau memang menolong, lalu segera sebutkan bahwa itu satu kasus. Kasus tunggal menunjukkan apa yang bisa terjadi. Hitungan menunjukkan seberapa sering, dan keputusan memerlukan keduanya dengan label yang benar.') },
      { id: 'pendapat', title: 'Pendapat tetap punya tempat', body:
        p('Kamu tidak dilarang menilai. Setelah kejadiannya disampaikan, orang sering justru meminta penilaianmu: “Menurutmu separah apa?” Pada saat itu, pengalamanmu berharga, dan pendapatmu punya pijakan yang bisa dilihat semua orang.',
          'Ada pula risiko yang belum pernah terjadi sehingga tidak bisa dihitung. Untuk yang seperti itu, pendapat ahli memang bahan utamanya. Sebutkan terus terang bahwa ini penilaian, jelaskan dasarnya, dan sebutkan apa yang akan membuatmu berubah pikiran. Pendapat yang tahu batasnya lebih dekat kepada kejadian daripada kepada kata sifat.') +
        p('Sampaikan juga siapa yang bisa membantahnya. Rekan yang berbeda pandangan akan memperjelas letak ketidakpastiannya, dan pendengar bisa menimbang dua penilaian yang sama-sama terbuka.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w33-22-takuti-saja-biar-disetujui',
    title: 'Kalau Atasan Ditakut-takuti, Apa Pasti Disetujui?',
    excerpt: 'Peringatan yang berlebihan mungkin berhasil sekali, lalu menggerus setiap peringatan sesudahnya. Cara menyampaikan risiko dengan ukuran yang bisa dipakai lagi.',
    tags: ['Risiko', 'Kepercayaan'],
    lead: '“Aplikasinya bisa mati kapan saja.” Kalimat ini membuat ruangan sunyi, dan permintaanmu disetujui dalam lima menit. Lalu setahun berlalu, dan tidak ada yang mati.',
    sections: [
      { id: 'menggoda', title: 'Kenapa cara ini menggoda', body:
        p('Kamu sudah mencoba cara baik-baik. Kamu menjelaskan bahwa penyimpanan data di aplikasi bank sampah kelurahan perlu dibenahi, dan jawabannya selalu nanti. Suatu hari kamu kehabisan sabar dan berkata semua data warga bisa hilang besok. Tiba-tiba semua orang mendengarkan.',
          'Pengalaman itu mengajarkan pelajaran yang keliru: ukuran yang wajar diabaikan, ukuran yang dibesarkan ditanggapi. Kamu juga merasa tidak berbohong. Secara teknis memang bisa terjadi. Banyak hal bisa terjadi besok.') +
        p('Orang di sekitarmu mungkin ikut mendorong. “Bilang saja gawat, biar cepat.” Nasihat itu datang dari niat baik, dan dari kelelahan yang sama. Sayangnya, yang menanggung akibatnya nanti hanya orang yang mengucapkannya di depan rapat.') },
      { id: 'tagihan', title: 'Tagihannya datang belakangan', body:
        p('Peringatan bekerja karena kepercayaan, dan kepercayaan punya saldo. Setiap peringatan besar yang tidak diikuti kejadian apa pun mengambil sebagian saldo itu.') +
        story('Umur sebuah peringatan besar', 'Alurnya contoh, dan polanya mudah dikenali.',
          { at: 'Bulan 1', title: '“Bisa hilang besok”', text: 'Semua rencana digeser. Kamu mendapat waktu yang kamu minta.', mood: 'up' },
          { at: 'Bulan 4', title: 'Tidak terjadi apa-apa', text: 'Sebagian karena perbaikanmu, sebagian karena peluangnya memang kecil. Tidak ada yang bisa membedakan.' },
          { at: 'Bulan 7', title: 'Peringatan kedua', text: '“Dulu juga katanya gawat.” Orang mulai menawar.', mood: 'down' },
          { at: 'Bulan 10', title: 'Yang sungguhan datang', text: 'Kali ini peluangnya besar, dan kata yang tersisa untuk menyampaikannya sudah pernah dipakai.', tag: 'saldo habis', mood: 'down' }) +
        p('Ada akibat lain yang lebih halus. Orang yang mengambil keputusan sambil takut cenderung memilih jalan paling cepat terlihat, misalnya membeli layanan mahal yang tidak menyentuh penyebabnya. Ketakutan memberi tenaga dan mengaburkan arah.') +
        p('Kamu sendiri juga ikut terpengaruh. Setelah sekali berhasil dengan peringatan besar, cara menjelaskan yang sabar terasa buang waktu. Perlahan kamu berhenti mencari angka, sebab nada suara sudah cukup. Beberapa bulan kemudian kamu benar-benar tidak tahu lagi mana risiko yang besar dan mana yang hanya terdengar besar.') },
      { id: 'beda', title: 'Bedanya menyampaikan risiko', body:
        table(['Unsur', 'Menakut-nakuti', 'Menyampaikan risiko'],
          ['Waktu', '“Kapan saja”', '“Sudah dua kali sejak Maret”'],
          ['Peluang', 'Dibuat seolah pasti', 'Disebut wajar, termasuk yang belum diketahui'],
          ['Akibat', 'Yang terburuk saja', 'Yang paling mungkin dan yang terburuk'],
          ['Jalan keluar', 'Hanya permintaanmu', 'Beberapa pilihan dengan harganya']) +
        p('Pegang tiga hal: apa yang sudah pernah terjadi, seberapa sering, dan apa yang belum kamu ketahui. Yang ketiga terasa seperti kelemahan, padahal ia memberi tahu pendengar bahwa dua hal sebelumnya bisa dipegang.') },
      { id: 'contoh', title: 'Kalimat yang sama, dengan ukuran', body:
        quote('“Dua kali tahun ini data setoran satu hari hilang dan harus diisi ulang dari buku. Kemungkinan terulang ada, tetapi saya tidak bisa menyebut kapan. Yang paling buruk, kita kehilangan seluruh catatan karena belum ada cadangan. Itu belum pernah terjadi. Memasang cadangan harian perlu satu hari kerja.”') +
        p('Bandingkan rasanya. Kalimat ini masih serius, malah lebih serius, karena setiap bagiannya bisa ditanya balik dan tetap berdiri. Pendengar juga mendapat sesuatu yang bisa disetujui: satu hari kerja.') +
        p('Perhatikan juga urutannya. Yang sudah terjadi disebut lebih dulu, yang terburuk disebut kemudian dengan keterangan bahwa itu belum pernah terjadi. Kalau urutannya dibalik, pendengar akan berhenti di kalimat pertama dan mengingat hanya kehilangan total. Ukuran yang wajar bisa rusak hanya karena susunan kalimat.') },
      { id: 'abaikan', title: 'Kalau ukuran wajar tetap diabaikan', body:
        p('Ini kekhawatiran yang sah, dan jalan keluarnya tidak dengan menaikkan volume. Coba periksa bentuk permintaannya:') +
        ul('Mungkin langkahnya terlalu besar. Minta satu hari untuk cadangan, sebelum meminta sebulan untuk semuanya.',
          'Mungkin orangnya salah. Pengurus yang mengisi ulang buku setoran akan lebih cepat bergerak daripada ketuanya.',
          'Mungkin waktunya salah. Tawarkan tanggal untuk meninjau lagi, dan sebutkan tanda yang akan memajukannya.',
          'Mungkin keputusannya memang menerima risiko itu. Minta agar ditulis, dengan nada biasa.') +
        p('Keputusan tertulis untuk menerima risiko sering kali membuat orang berpikir ulang, tanpa kamu perlu menakuti siapa pun.') +
        p('Beri jarak beberapa pekan sebelum mengulang, dan datanglah dengan sesuatu yang baru, sekecil apa pun.') },
      { id: 'keras', title: 'Saat alarm memang harus keras', body:
        p('Ada keadaan yang menuntut nada mendesak: data warga sedang bocor, uang sedang salah kirim, celah sedang dipakai orang. Di sana, berhati-hati memilih kata justru berbahaya. Katakan singkat, sekarang, dan sebutkan tindakan pertama yang perlu diambil.',
          'Justru demi hari itulah saldo kepercayaan dijaga. Kalau selama setahun kamu selalu berbicara dengan ukuran, orang akan berdiri dari kursinya pada kali pertama kamu berkata “ini tidak bisa menunggu sore”.') +
        p('Setelah keadaan terkendali, kembalilah ke nada biasa dan ceritakan apa yang sebenarnya terjadi, termasuk kalau ternyata lebih kecil daripada dugaan awal.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w33-23-kamus-dua-kolom',
    title: 'Membuat Kamus Dua Kolom untuk Rapat Berikutnya',
    excerpt: 'Kolom kiri istilahmu, kolom kanan yang dialami orang. Langkah menyusunnya dari kejadian nyata, contoh terisi untuk jasa kurir, dan cara merawatnya.',
    tags: ['Komunikasi', 'Latihan'],
    lead: 'Di kepalamu, terjemahannya selalu ada. Masalahnya, ia jarang keluar tepat waktu. Kamus ini menyiapkannya sebelum kamu gugup.',
    sections: [
      { id: 'bentuk', title: 'Bentuknya selembar kertas', body:
        p('Lipat kertas menjadi dua kolom. Kolom kiri untuk istilah yang sering kamu ucapkan. Kolom kanan untuk apa yang dialami orang ketika hal itu bermasalah di tempatmu. Sepuluh baris sudah banyak, lima baris sudah berguna.',
          'Kamus ini berbeda dari daftar istilah umum. Definisi “dependensi” yang kamu temukan di internet menjelaskan bendanya. Yang kamu perlukan adalah akibatnya di jasa kurir tempatmu bekerja, dan itu hanya bisa kamu tulis sendiri.') },
      { id: 'kiri', title: 'Langkah 1: panen kolom kiri', body:
        p('Jangan mengarang daftarnya. Ambil dari tiga sumber: laporan kerja terakhir, undangan rapat bulan ini, dan pesan yang pernah dibalas orang dengan “maksudnya?”. Istilah yang muncul berulang di sana adalah yang paling butuh terjemahan.',
          'Untuk contoh kita, hasil panennya: refactor, race condition, tidak ada tes, cache, dan pustaka usang.') +
        p('Mintalah juga satu orang di luar tim menambahkan istilah yang pernah membuatnya bingung. Daftarnya biasanya berbeda dari tebakanmu. Kata seperti “environment” atau “hotfix” sudah terlalu akrab di telingamu, sehingga kamu tidak menyadari bahwa admin gudang selama ini hanya mengangguk supaya rapatnya cepat selesai.') },
      { id: 'kanan', title: 'Langkah 2: isi kolom kanan dari kejadian', body:
        p('Untuk setiap istilah, tanyakan: “Kapan terakhir kali ini membuat seseorang repot?” Lalu tulis yang ia alami, sebaiknya dalam kalimat yang bisa ia ucapkan sendiri.') +
        table(['Istilahku', 'Yang dialami orang'],
          ['Refactor hitungan ongkir', 'Supaya mengubah tarif satu kota tidak ikut mengubah kota lain'],
          ['Race condition', 'Dua kurir mendapat paket yang sama'],
          ['Tidak ada tes', 'Kita tahu ongkirnya salah dari telepon pelanggan'],
          ['Cache belum diperbarui', 'Status masih “di gudang” padahal paket sudah diterima'],
          ['Pustaka usang', 'Perbaikan keamanan berhenti datang; belum pernah ada kejadian']) +
        p('Baris terakhir mengakui bahwa belum ada kejadian. Biarkan begitu. Kolom kanan yang dikarang akan runtuh pada pertanyaan pertama.') +
        p('Satu istilah bisa punya beberapa isi kanan. “Tidak ada tes” berarti telepon pelanggan bagi layanan pelanggan, dan berarti rilis yang selalu ditunda ke malam hari bagi kepala cabang. Tulis keduanya, lalu pilih sesuai siapa yang duduk di depanmu.') },
      { id: 'saring', title: 'Langkah 3: saring dengan tiga pertanyaan', body:
        fig('Saringan untuk setiap baris', 'Baris yang tersangkut diperbaiki, lalu dicoba lagi dari awal.',
          row(node('Ada orangnya?', 'Kurir, pelanggan, petugas'), arr(), node('Bisa dilihat?', 'Tanpa membuka kode'), arr(), node('Benar terjadi?', 'Atau ditandai belum pernah', true), arr(), node('Masuk kamus'))) +
        p('Contoh yang tersangkut: “cache” yang diterjemahkan menjadi “penyimpanan sementara”. Itu bukan pengalaman siapa pun, hanya istilah lain yang lebih panjang. Setelah diperbaiki, barisnya berbicara tentang status paket yang ketinggalan zaman, dan setiap petugas mengangguk.') +
        p('Baris lain yang sering tersangkut berbunyi “supaya lebih stabil”. Stabil bagi siapa, dilihat dari mana? Ubah menjadi “aplikasi kurir tidak lagi tertutup sendiri saat memotret bukti kirim”.') },
      { id: 'pakai', title: 'Langkah 4: baca kolom kanan saja', body:
        p('Sebelum rapat, tutup kolom kiri dengan tangan dan bacakan kolom kanan. Kalau rangkaiannya tetap masuk akal, kamu siap. Dalam rapat, ucapkan yang kanan lebih dulu. Istilahnya boleh menyusul dalam tanda kurung kalau ada rekan teknis di ruangan.') +
        chat('Kamus dalam pemakaian', 'Istilahnya muncul terakhir, setelah semua orang tahu akibatnya.',
          { who: 'Kepala cabang', text: 'Pekan ini mengerjakan apa?' },
          { who: 'Kamu', text: 'Memastikan dua kurir tidak lagi mendapat paket yang sama. Bulan lalu itu terjadi empat kali.', me: true },
          { who: 'Kepala cabang', text: 'Oh yang itu. Kok bisa sih?' },
          { who: 'Kamu', text: 'Dua permintaan masuk bersamaan dan aplikasi mengiyakan keduanya. Kami menyebutnya race condition.', me: true }) +
        p('Lihat siapa yang bertanya “kok bisa”. Penjelasan teknismu sekarang diminta, dan penjelasan yang diminta selalu lebih didengar.') +
        p('Latih dengan suara keras, setidaknya sekali. Kalimat yang rapi di kertas kadang terasa janggal di mulut, dan di tengah rapat kamu akan kembali ke istilah lama karena lebih lancar. Kalau satu baris selalu membuatmu tersandung, pendekkan sampai terdengar seperti kalimat yang memang biasa kamu ucapkan saat makan siang.') },
      { id: 'rawat', title: 'Merawat dan membagi kamusnya', body:
        p('Setiap kali seseorang mengernyit, tambahkan satu baris malam itu juga. Setiap kali kejadian di kolom kanan sudah tidak pernah terjadi, coret dengan senang hati. Kamus yang makin pendek adalah kabar baik.',
          'Taruh di tempat bersama supaya satu tim memakai terjemahan yang sama. Kalau tiga orang menerjemahkan satu masalah dengan tiga cara, pendengar mengira ada tiga masalah. Jangan pula memakai kamus ini di antara sesama programmer untuk menggantikan istilah aslinya. Di sana “race condition” lebih tepat dan lebih cepat.') +
        checks('Kamusmu siap kalau',
          'Setiap baris kanan menyebut orang atau benda yang bisa dilihat.',
          'Tidak ada istilah teknis yang menyelinap ke kolom kanan.',
          'Baris tanpa kejadian ditandai “belum pernah”.',
          'Satu orang di luar tim sudah membacanya dan bisa memberi contoh sendiri.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w33-24-istilah-yang-sulit-diterjemahkan',
    title: 'Istilah Teknis Mana yang Paling Sulit Kamu Terjemahkan?',
    excerpt: 'Kata yang tidak bisa kamu jelaskan kepada orang awam menyimpan petunjuk, kadang tentang pendengarmu, kadang tentang pemahamanmu sendiri.',
    tags: ['Refleksi', 'Belajar'],
    lead: 'Ada satu kata yang selalu membuat orang di luar tim mengernyit. Kamu sudah mencoba tiga perumpamaan, dan tetap kembali mengucapkan kata itu apa adanya.',
    sections: [
      { id: 'pilih', title: 'Pilih satu kata', body:
        p('Mungkin cache, migrasi, dependensi, API, atau lingkungan uji. Tulis kata itu, lalu ingat dua percakapan terakhir ketika kamu mengucapkannya kepada orang yang tidak memprogram. Apa yang terjadi di wajah mereka? Apa yang kamu katakan sesudahnya?',
          'Kebanyakan orang punya jurus tetap: mengulang lebih pelan, memakai istilah lain yang sama asingnya, atau berkata “pokoknya penting”. Kenali jurusmu, sebab di situlah kamu berhenti mencari.') +
        p('Kalau ada beberapa calon, pilih yang paling sering muncul dalam pekerjaanmu saat ini. Memperjelas satu kata yang kamu ucapkan setiap pekan akan terasa manfaatnya segera. Kata yang jarang terpakai boleh menunggu, walaupun lebih menantang untuk dijelaskan.') },
      { id: 'coba', title: 'Jelaskan sekarang, tanpa persiapan', body:
        p('Ambil kertas dan tulis penjelasannya dalam dua kalimat, untuk orang yang bekerja di kantin. Jangan mencari di internet. Sesudah selesai, lihat di mana kamu tersendat.') +
        table(['Tersendat di mana', 'Yang mungkin ditunjukkannya'],
          ['Tidak tahu harus mulai dari mana', 'Kamu mengenal kegunaannya tanpa pernah merumuskannya'],
          ['Butuh tiga istilah lain', 'Pengetahuanmu berupa jaringan; pilih satu simpul saja'],
          ['Penjelasannya benar tetapi hambar', 'Belum ada kejadian di dalamnya'],
          ['Ragu apakah penjelasanmu tepat', 'Ada bagian yang memang perlu kamu pelajari lagi']) +
        p('Baris terakhir tidak perlu membuatmu malu. Banyak orang memakai sebuah istilah selama bertahun-tahun karena semua rekan mengangguk ketika mendengarnya. Orang awam adalah penguji yang baik justru karena ia tidak ikut mengangguk.') +
        p('Perhatikan juga perasaanmu saat menulis. Kalau muncul rasa tidak sabar, seperti “masa begini saja harus dijelaskan”, tanyakan sejak kapan kata itu terasa mudah bagimu. Kamu pun pernah mendengarnya untuk pertama kali. Coba ingat apa yang akhirnya membuatmu mengerti: penjelasan seseorang, gambar di papan tulis, atau malam panjang ketika sesuatu rusak. Jalan masukmu dulu sering menjadi jalan masuk terbaik bagi orang lain.') },
      { id: 'benda', title: 'Benda sehari-hari yang mirip', body:
        p('Perumpamaan bekerja kalau meniru cara kerjanya, terutama cara rusaknya. Beberapa contoh untuk dipinjam atau dibantah:') +
        ul(b('Cache:') + ' menu yang ditempel di dinding kantin. Lebih cepat dibaca daripada bertanya ke dapur, dan menyesatkan kalau lauknya sudah habis tetapi kertasnya belum diganti.',
          b('Migrasi data:') + ' pindahan rumah. Barangnya sama, letaknya baru, dan selalu ada kardus yang salah kamar kalau labelnya asal.',
          b('Dependensi:') + ' warung yang bumbunya dibeli dari satu pemasok. Kalau pemasok mengganti resep atau tutup, rasa masakanmu ikut berubah.',
          b('Lingkungan uji:') + ' dapur percobaan. Boleh gosong, asal tidak disajikan.') +
        p('Setiap perumpamaan punya batas. Menu dinding tidak bisa menjelaskan kenapa cache bisa memakan ruang. Kalau pendengar mulai menarik kesimpulan dari bagian yang tidak cocok, tinggalkan perumpamaannya dan kembali ke kejadian yang sebenarnya.') },
      { id: 'siapa', title: 'Apakah ia memang perlu tahu kata itu?', body:
        p('Ini pertanyaan yang sering terlewat. Kadang istilah sulit diterjemahkan karena kamu memaksakannya ke percakapan yang tidak membutuhkannya. Pemilik kantin ingin tahu kenapa harga di aplikasi berbeda dari kasir. “Harga baru muncul paling lambat sepuluh menit setelah diubah” menjawabnya dengan tuntas, dan kata cache tidak perlu hadir.') +
        quad('Perlukah istilahnya diucapkan?', 'Lihat dua hal: apakah ia akan sering mendengarnya, dan apakah ia harus memutuskan sesuatu tentangnya.',
          ['Jarang bertemu', 'Sering bertemu'], ['Harus memutuskan', 'Hanya terdampak'],
          [['Akibatnya saja', 'Sebutkan pilihan dan harganya'], ['Ajarkan istilahnya', 'Dengan satu kejadian sebagai pegangan'],
            ['Lewati', 'Cukup yang ia lihat'], ['Beri nama sederhana', 'Misalnya “jeda sepuluh menit”']], 1) +
        p('Letakkan kata pilihanmu di salah satu kotak, dengan membayangkan satu orang tertentu. Orang yang berbeda bisa menempatkannya di kotak yang berbeda. Pemilik kantin mungkin hanya perlu akibatnya, sedangkan manajer yang menyetujui biaya server sebaiknya mengenal istilahnya, sebab kata itu akan muncul lagi di tagihan bulan depannya.') },
      { id: 'pinjam', title: 'Pernahkah ada yang berhasil?', body:
        p('Ingat satu kali ketika penjelasanmu langsung ditangkap. Apa yang berbeda? Barangkali kamu memakai benda di atas meja. Barangkali kamu menunggu sampai ia mengalami sendiri masalahnya. Barangkali ia yang menemukan perumpamaannya, dan kamu hanya berkata “persis”.',
          'Kemungkinan terakhir paling patut dicari. Perumpamaan milik pendengar selalu lebih lengket daripada milikmu, karena ia dibangun dari bahan yang sudah ia kenal. Kamu bisa mengundangnya dengan bertanya, “Kalau di dapur, yang seperti ini miripnya apa?”') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Bawa penjelasan dua kalimatmu kepada satu orang di luar tim. Minta ia menceritakan ulang dengan kata-katanya sendiri, lalu tulis versinya. Bila ceritanya meleset, jangan membetulkan orangnya. Tandai kata yang membuatnya berbelok, ganti, dan coba pada orang lain. Dua atau tiga putaran biasanya menghasilkan kalimat yang bisa kamu pakai bertahun-tahun, dan bisa kamu pinjamkan kepada rekan yang menghadapi wajah bingung yang sama.') },
    ],
  },
];
