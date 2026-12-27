import { p, ul, ol, b, quote, table, vs, checks, story, chat, fig, node, arr, row, ask, loop, cycle, quad, dots, receipt, hub } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w43-25-gladi-bersih-di-dapur-rumah',
    title: 'Gladi Bersih Penjelasan di Dapur Rumah',
    excerpt: 'Sebelum membawa pilihan ke ruang rapat, coba dulu pada orang rumah. Mereka menemukan lubang penjelasanmu, kadang sekaligus menyumbang jalan keluar.',
    tags: ['Persiapan', 'Komunikasi'],
    lead: 'Penguji terbaik untuk penjelasanmu mungkin sedang mengiris bawang di dapur. Ia tidak tahu apa itu server, tidak segan memotong, dan tidak dibayar untuk mengangguk.',
    sections: [
      { id: 'malam', title: 'Malam sebelum pertemuan', body:
        p('Besok pagi pemilik rumah makan akan memilih cara menangani ayam terakhir yang bisa terjual dua kali. Kamu sudah menyusun pilihannya. Malam itu kamu mencobanya kepada ibumu di dapur.',
          '“Stoknya seperti surat, baru sampai setelah diantar,” katamu, lalu kamu meminta beliau menceritakan ulang. “Jadi aplikasinya lambat karena pakai pos?”',
          'Perumpamaannya kamu buang. Kamu ulangi dengan piring, jam dua belas, dan dua kasir. Kali ini ceritanya kembali dengan utuh, disusul satu pertanyaan: “Kenapa tidak disisakan saja beberapa potong?”') },
      { id: 'kenapa', title: 'Kenapa orang rumah penguji yang baik', body:
        hub('Yang mereka bawa ke dapur', 'Rekan kerjamu sulit memberikan keempatnya sekaligus.', 'Orang rumah', 'di luar bidangmu',
          ['Tanpa bekal istilah', 'Lubangnya langsung terlihat'],
          ['Tidak segan', 'Akan berkata “tidak ngerti”'],
          ['Tidak punya kepentingan', 'Tidak menjaga perasaan atasan'],
          ['Tidak tahu batas', 'Berani mengusulkan hal yang kamu coret']) +
        p('Bagian terakhir membuat latihan ini lebih dari sekadar menguji kalimat. Kamu sudah lama bekerja di dalam batas sistemmu, sehingga beberapa jalan tidak lagi terlihat. Usul menyisakan beberapa potong lahir dari orang yang seumur hidup mengatur lauk di meja makan.') +
        p('Ada juga keuntungan bagi mereka. Orang rumah jarang diajak memikirkan pekerjaanmu, dan banyak yang senang ketika pendapatnya dipakai. Kalau usul mereka akhirnya dipilih, ceritakan kembali. Percobaan berikutnya akan disambut lebih bersemangat.') },
      { id: 'pilihan', title: 'Dari cerita ke pilihan', body:
        p('Usul dari dapur itu masuk ke daftar. Setelah dirapikan, ada tiga hal yang bisa kamu tawarkan besok:') +
        table(['Pilihan', 'Yang membaik', 'Harganya'],
          ['Tetap 15 menit', 'Tidak ada yang berubah', 'Ayam terakhir masih bisa terjual ganda setiap jam ramai'],
          ['Kabar tiap 1 menit', 'Kejadiannya jauh lebih jarang', 'Lalu lintas data naik, sinyal buruk tetap membuat kabar telat'],
          ['Sisa 3, tanya dapur dulu', 'Porsi terakhir selalu dipastikan', 'Kasir sedikit lebih lambat saat ramai']) +
        p('Pemiliknya boleh memilih lebih dari satu. Dua pilihan terakhir saling menutupi: yang satu mempersempit jeda, yang satu menjaga porsi-porsi kritis dengan bantuan manusia.',
          'Ucapkan juga sisa risikonya. Dengan kabar tiap menit, jual ganda masih mungkin terjadi di dalam jeda satu menit itu. Kalimat ini sering ingin kamu telan karena merusak akhir yang bagus. Justru karena itulah ia harus diucapkan sebelum keputusan diambil.') +
        p('Usul yang datang dari luar tetap perlu diperiksa. Menyisakan beberapa potong berarti ada ayam yang mungkin tidak terjual malam itu, dan pemilik rumah makan yang tahu apakah kerugian itu bisa diterima. Dari pemeriksaan semacam itulah bentuknya berubah menjadi “sisa tiga, tanya dapur dulu”, yang menjaga porsi terakhir tanpa membuangnya. Gagasan mentah dari dapur rumah dan pengetahuan dari dapur rumah makan saling melengkapi.') },
      { id: 'biaya', title: 'Harga yang kamu tanggung sendiri', body:
        receipt('Struk penjelasan sepuluh menit', 'Angkanya contoh. Menyederhanakan memindahkan beban dari pendengar ke penjelas.', 'sekitar dua jam',
          ['Memilih satu kejadian', '20 menit'],
          ['Menghitung kekerapannya', '40 menit'],
          ['Mencoba di dapur, dua putaran', '20 menit'],
          ['Menyusun harga tiap pilihan', '30 menit'],
          ['Memindahkan rincian ke catatan', '10 menit']) +
        p('Rasanya tidak seimbang: dua jam untuk sepuluh menit. Hitung lagi dari sisi ruangan. Empat orang datang, dan mereka akan hidup dengan keputusannya berbulan-bulan.',
          'Ada juga rincian yang harus kamu lepaskan, dan itu menyebalkan bagi orang yang sudah bersusah payah memahaminya. Jangan dibuang. Tulis lengkap di catatan untuk rekan yang akan merawat sistemnya. Rincian itu berharga, hanya alamatnya berbeda.') },
      { id: 'cara', title: 'Menjalankan gladi bersihmu', body:
        ol('Pilih waktu ketika orangnya santai. Mengiris bawang boleh, mengejar tenggat jangan.',
          'Samarkan nama usaha, nama orang, dan angka yang bersifat rahasia.',
          'Jelaskan paling lama dua menit, lalu minta diceritakan ulang.',
          'Perbaiki satu hal yang paling melenceng, lalu coba sekali lagi.',
          'Tanyakan apa yang akan ia pilih, dan kenapa.') +
        p('Kalau kamu tinggal sendiri, telepon teman lama yang bekerja di bidang lain. Yang kamu butuhkan adalah telinga yang belum terbiasa dengan kata-katamu.') +
        p('Catat pertanyaan yang muncul, karena pertanyaan serupa mungkin datang lagi besok pagi.',
          'Siapkan jawabannya sebelum tidur, walaupun hanya satu baris.') },
      { id: 'batas', title: 'Batasnya', body:
        p('Orang rumah menguji kejelasan. Mereka tidak bisa menguji kebenaran teknisnya, dan mereka tidak mengenal rumah makan itu. Kebenaran tetap diperiksa oleh rekanmu, sedangkan kecocokan diperiksa oleh kasir dan juru masak.',
          'Tidak setiap penjelasan perlu gladi. Simpan untuk pertemuan yang keputusannya mahal atau sulit dibatalkan.',
          'Dan bersiaplah menerima bahwa pertanyaan terbaik malam itu mungkin mengubah rencanamu. Itu lebih enak terjadi di dapur sendiri, dengan aroma bawang, daripada besok pagi di depan semua orang.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w43-26-perumpamaan-yang-gagal-malam-sebelum-rapat',
    title: 'Perumpamaanmu Gagal, dan Rapatnya Besok Pagi',
    excerpt: 'Kamu bangga dengan satu perumpamaan, lalu orang pertama yang mendengarnya menangkap hal yang sama sekali lain. Masih ada malam ini untuk membetulkannya.',
    tags: ['Persiapan', 'Komunikasi'],
    lead: '“Server itu seperti pelayan restoran,” katamu dengan yakin. Adikmu berpikir sebentar. “Berarti kalau lambat, pelayannya kurang?” Kamu membuka mulut, lalu menutupnya lagi.',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Kamu menemukan perumpamaan itu di perjalanan pulang, dan rasanya cemerlang. Besok kamu harus menjelaskan kepada pengurus klinik kenapa hasil laboratorium baru muncul beberapa menit setelah selesai diperiksa. Kamu mencobanya dulu di rumah.') +
        chat('Percobaan pertama', 'Ia menyimak dengan baik. Yang melenceng adalah bahan yang kamu berikan.',
          { who: 'Kamu', text: 'Datanya seperti paket. Dikumpulkan dulu, baru dikirim sekalian.', me: true },
          { who: 'Adik', text: 'Oh, ada ongkos kirimnya?' },
          { who: 'Kamu', text: 'Tidak, ini cuma perumpamaan.', me: true },
          { who: 'Adik', text: 'Terus kalau paketnya hilang di jalan?' }) +
        p('Rasa bangga tadi berubah menjadi panas di telinga. Jam menunjukkan setengah sembilan malam.') +
        p('Kamu masih punya waktu, walaupun rasanya tidak begitu.',
          'Satu percobaan lagi hanya butuh beberapa menit.',
          'Tarik napas dulu, lalu ambil kertas.') },
      { id: 'arti', title: 'Yang sedang terjadi', body:
        p('Kamu melihat satu kemiripan antara paket dan data: keduanya dikumpulkan sebelum dikirim. Adikmu menerima seluruh paketnya, lengkap dengan ongkos, kurir, dan kemungkinan hilang. Ia tidak tahu bagian mana yang kamu maksud, karena kamu tidak bisa mengirim perumpamaan setengah.',
          'Ini kabar baik yang datang dalam bentuk tidak menyenangkan. Kalau tidak dicoba malam ini, pertanyaan soal paket hilang akan muncul besok di depan dokter dan kepala klinik, dan pembicaraan tentang hasil laboratorium berubah menjadi pembicaraan tentang jasa kirim.') +
        p('Perlu dicatat juga bahwa adikmu tidak salah menangkap. Ongkos dan paket hilang adalah sifat paket yang paling dikenal orang. Kemiripan yang kamu maksud, yaitu dikumpulkan dulu, justru sifat yang jarang diperhatikan pelanggan jasa kirim. Perumpamaan sering gagal di titik ini: penjelas memakai sisi belakang benda, pendengar melihat sisi depannya.') },
      { id: 'tanda', title: 'Tanda perumpamaanmu bermasalah', body:
        dots('Seberapa mendesak untuk diganti', 'Titik membandingkan tingkat gangguannya, tanpa pengukuran.',
          ['Pertanyaannya tentang perumpamaan', 5, 'Topik aslinya sudah hilang.'],
          ['Kamu berkata “cuma perumpamaan”', 4, 'Kamu mulai membela diri.'],
          ['Kesimpulannya terbalik', 5, 'Ia menangkap hal yang salah dan yakin.'],
          ['Ia tertawa, lalu mengulang dengan benar', 1, 'Aman, teruskan saja.']) +
        p('Dua baris bertitik lima layak ditangani malam ini juga. Kesimpulan yang terbalik paling berbahaya, karena orangnya tidak akan bertanya. Ia pulang dengan yakin, lalu menyampaikannya kepada orang lain dengan keyakinan yang sama.') },
      { id: 'sepuluh', title: 'Sepuluh menit berikutnya', body:
        story('Menyelamatkan penjelasan', 'Dimulai dari berterima kasih dan diakhiri dengan tidur yang cukup.',
          { at: 'Menit 0', title: 'Tertawa dan berhenti', text: 'Jangan membela perumpamaannya. Ia sudah menjawab ujiannya.' },
          { at: 'Menit 1', title: 'Tanya yang tertangkap', text: '“Tadi yang kamu bayangkan apa?” Tulis jawabannya.' },
          { at: 'Menit 3', title: 'Ceritakan kejadian aslinya', text: '“Hasil darah selesai jam sepuluh. Dokter baru melihatnya jam sepuluh lewat lima.”', mood: 'up' },
          { at: 'Menit 4', title: 'Minta cerita ulang', text: 'Kalau sudah lurus, perumpamaannya tidak dibutuhkan lagi.', tag: 'ujian kedua' },
          { at: 'Menit 6', title: 'Dengarkan pertanyaannya', text: '“Kalau pasiennya gawat, lima menit itu lama, dong?”' },
          { at: 'Menit 8', title: 'Siapkan jawabannya', text: 'Pertanyaan itu hampir pasti muncul lagi besok.', mood: 'up' }) +
        p('Menit keenam adalah hadiah yang tersembunyi. Selama membicarakan paket, tidak ada yang bertanya tentang pasien gawat. Begitu kejadian aslinya diceritakan, pertanyaan yang benar-benar penting langsung muncul.') +
        p('Kalau percobaan kedua masih melenceng, jangan mencari perumpamaan baru. Periksa urutannya. Biasanya ada satu fakta yang datang terlambat, misalnya bahwa hasil itu sudah selesai tetapi belum tampil. Letakkan fakta itu di kalimat pertama, lalu coba lagi.') },
      { id: 'pagi', title: 'Yang kamu bawa besok pagi', body:
        p('Kalimat pembukamu sekarang berubah. Ia lebih polos, dan tidak ada lagi yang perlu dibela:') +
        quote('“Hasil laboratorium selesai pukul sepuluh, tetapi baru terlihat di layar dokter paling lama lima menit kemudian, karena dikirim berkala. Untuk pemeriksaan biasa mungkin tidak terasa. Untuk pasien gawat, apakah lima menit masih bisa diterima? Selama ini hasil yang mendesak dikabarkan lewat apa?”') +
        p('Kamu mungkin merasa kehilangan sesuatu yang lucu dan pintar. Simpan saja untuk obrolan dengan teman setim. Di klinik, yang dibutuhkan adalah kepastian apakah hasil gawat perlu jalur tersendiri.') +
        p('Siapkan pula apa yang bisa kamu tawarkan kalau jawabannya “lima menit terlalu lama”. Hasil yang ditandai gawat bisa dikirim langsung tanpa menunggu giliran, atau petugas laboratorium tetap menelepon seperti biasa. Dengan dua pilihan di tangan, pertanyaan sulit dari dokter menjadi awal keputusan, dan kamu tidak perlu menebak sambil berdiri.') },
      { id: 'pakai', title: 'Kalau kamu tetap ingin memakainya', body:
        p('Kadang perumpamaannya layak dipertahankan karena hal aslinya benar-benar tidak terlihat. Kalau begitu, pagari sejak awal: “Mirip paket dalam satu hal saja, yaitu dikumpulkan dulu baru dikirim.” Lalu segera kembali ke kejadian sesungguhnya.',
          'Dan kalau sudah pukul sebelas malam dan belum ada versi yang bagus, tidurlah. Datang dengan satu kejadian sederhana dan kepala segar lebih berguna daripada datang dengan perumpamaan keempat dan mata merah.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w43-27-penjelasan-diuji-dari-cerita-ulang',
    title: 'Penjelasan Baru Terbukti Saat Diceritakan Ulang',
    excerpt: 'Di kepalamu semuanya sudah jelas sejak awal, jadi kamu bukan penguji yang adil. Mintalah orang menceritakannya kembali dan lihat apa yang berubah.',
    tags: ['Umpan balik', 'Komunikasi'],
    lead: 'Pilot mengulang perintah dari menara sebelum menjalankannya. Tidak ada yang tersinggung. Di udara, “sudah dengar” dan “dengar dengan benar” diperlakukan sebagai dua hal yang berbeda.',
    sections: [
      { id: 'prinsip', title: 'Kamu tidak bisa memeriksa dirimu sendiri', body:
        p('Ketika menilai penjelasanmu, kamu membacanya dengan seluruh pengetahuan yang sudah ada di kepalamu. Setiap lubang langsung tertutup oleh ingatan, dan kamu tidak merasakan ada lubang.',
          'Ini sulit dihindari meskipun kamu tahu bahwa itu terjadi. Orang yang sudah hafal sebuah lagu tidak bisa lagi mendengar ketukan jarinya sebagai ketukan biasa. Lagunya ikut terdengar.',
          'Karena itu ujiannya harus terjadi di kepala orang lain. ' + b('Penjelasanmu adalah apa yang tertinggal pada pendengar, dan cara melihatnya adalah meminta mereka menceritakannya kembali.')) +
        p('Orang yang sama yang menulis penjelasan karena itu selalu menjadi hakim yang terlalu murah hati. Membaca ulang keesokan harinya sedikit membantu, sebab sebagian ingatan sudah pudar. Tetapi satu pendengar sungguhan selama dua menit memberi lebih banyak daripada lima kali membaca sendiri.') },
      { id: 'kode', title: 'Mirip menguji kode', body:
        p('Kamu tidak menyatakan sebuah fungsi benar karena yakin saat menulisnya. Kamu memberinya masukan, melihat keluarannya, lalu membandingkan dengan harapan. Penjelasan bisa diperlakukan sama.') +
        fig('Satu putaran ujian', 'Yang diperbaiki adalah penjelasannya. Pendengarnya sudah mengerjakan bagiannya.',
          row(node('Kamu menjelaskan', 'Satu menit'), arr(), node('Mereka bercerita ulang', 'Dengan kata sendiri', true), arr(), ask('Sama dengan maksudmu?')),
          loop('Berbeda: ubah bagian itu saja, lalu coba lagi.')) +
        p('Kesamaannya berhenti di satu titik. Kode yang gagal tidak merasa malu, sedangkan manusia bisa. Maka cara memintanya perlu dijaga.') +
        p('Tentukan juga harapannya sebelum memulai, seperti pada pengujian. Tulis dua atau tiga hal yang wajib muncul dalam cerita ulang, misalnya jam berlakunya dan siapa yang harus bertindak. Tanpa daftar itu kamu mudah puas dengan cerita yang terdengar kira-kira benar.') },
      { id: 'minta', title: 'Cara meminta tanpa menguji orangnya', body:
        p('“Coba ulangi yang tadi kubilang” terdengar seperti guru yang menangkap murid melamun. Letakkan ujiannya pada dirimu:') +
        vs('Memindahkan beban ujian', 'Menguji orang', 'Menguji penjelasan',
          ['“Coba ulangi.”', '“Aku mau cek apakah penjelasanku sudah lurus. Yang kamu tangkap apa?”'],
          ['“Sudah paham, kan?”', '“Kalau nanti ditanya rekanmu, kamu akan bilang apa?”'],
          ['“Bukan begitu.”', '“Berarti kalimatku yang ini membingungkan. Kucoba lagi.”']) +
        p('Pertanyaan tengah paling sering berhasil, karena menyebut keadaan yang sungguh akan terjadi. Orang memang akan ditanya rekannya.') +
        p('Nada pada menit sebelumnya juga berpengaruh. Kalau sepanjang penjelasan kamu menerima selaan dengan ramah, permintaan bercerita ulang akan terasa wajar. Kalau kamu bicara dua puluh menit tanpa jeda, permintaan yang sama terdengar seperti ulangan mendadak.') },
      { id: 'baca', title: 'Membaca cerita yang kembali', body:
        table(['Yang berubah', 'Kemungkinan sebabnya', 'Perbaikannya'],
          ['Ada bagian yang hilang', 'Terlalu banyak hal sekaligus', 'Kurangi, atau pindahkan ke awal'],
          ['Ada tambahan yang tidak kamu ucapkan', 'Perumpamaan atau kata bermakna ganda', 'Ganti kata itu'],
          ['Sebab dan akibat terbalik', 'Urutanmu melompat', 'Ceritakan menurut waktu'],
          ['Diulang persis kata per kata', 'Dihafal, belum dimengerti', 'Tanya satu keadaan baru'],
          ['Lebih bagus daripada versimu', 'Mereka menguasainya', 'Pakai kalimat mereka']) +
        p('Baris keempat mudah menipu. Kata yang sama persis bisa berarti ia hanya merekam. Beri satu keadaan yang belum kamu bahas, misalnya “kalau terjadinya hari Minggu?”, dan dengarkan apakah ia bisa meneruskannya.') +
        p('Jangan membetulkan di tengah cerita. Catat dulu, biarkan ia sampai selesai, lalu perbaiki satu hal. Kalau kamu memotong pada kesalahan pertama, kamu tidak akan pernah mendengar kesalahan kedua, dan orangnya berhenti berani menebak.') },
      { id: 'lain', title: 'Dipakai di tempat yang taruhannya tinggi', body:
        p('Kebiasaan ini punya sejarah di luar pekerjaan kita. Selain di kokpit, petugas kesehatan juga dianjurkan meminta pasien menceritakan kembali cara minum obatnya sebelum pulang. “Diminum tiga kali sehari” bisa dipahami sebagai tiga butir sekaligus, dan lebih baik ketahuan di ruang periksa.',
          'Polanya sama: ketika salah paham itu mahal, orang berhenti mengandalkan anggukan.') +
        p('Dapur restoran punya versinya sendiri. Pesanan dibacakan, lalu juru masak menyahut dengan isi pesanan yang sama. Sahutan itu memakan dua detik dan mencegah satu piring terbuang. Kamu bisa meniru sahutan sependek itu ketika menyerahkan pekerjaan kepada rekan: “Jadi aku yang mematikan jadwal lama, kamu yang menyalakan yang baru.”') },
      { id: 'batas', title: 'Kapan tidak perlu', body:
        p('Kalau dilakukan pada setiap kalimat, cerita ulang akan melelahkan dan terasa merendahkan. Pakai untuk inti keputusan, langkah berisiko, dan serah terima pekerjaan. Biarkan obrolan biasa mengalir.',
          'Cerita ulang yang benar juga belum menjamin orangnya setuju. Ia bisa memahami rencanamu dengan sempurna dan tetap menganggapnya buruk. Itu hasil yang bagus, sebab ketidaksetujuannya sekarang mengenai hal yang nyata.',
          'Setelah penjelasan penting berikutnya, tahan diri untuk tidak bertanya apakah sudah jelas. Tanyakan apa yang akan ia ceritakan. Lalu dengarkan sebaik kamu membaca hasil pengujian yang merah.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w43-28-mitos-perumpamaan-selalu-memudahkan',
    title: 'Mitos: Pakai Perumpamaan, Pasti Lebih Mudah',
    excerpt: 'Perumpamaan bisa menerangi, bisa juga menambah satu hal lagi untuk dipikirkan. Kenali kapan kejadian aslinya sudah cukup tanpa bantuan surat dan tol.',
    tags: ['Komunikasi', 'Menulis'],
    lead: '“Internet itu seperti jalan tol.” “Jadi ada gerbang bayarnya?” Dua orang yang tadinya membahas video tersendat sekarang membahas tarif tol.',
    sections: [
      { id: 'terasa', title: 'Kenapa kita menyukainya', body:
        p('Perumpamaan yang pas rasanya seperti sihir. Kamu pasti pernah mendengar satu yang langsung membuka pemahamanmu, dan sejak itu kamu ingin memberi orang lain pengalaman yang sama. Nasihat menulis pun sering menyuruh kita memakainya.',
          'Ada bias yang ikut bermain. Kita mengingat perumpamaan yang berhasil dan melupakan yang lewat begitu saja. Lagi pula, orang yang menciptakan perumpamaan sudah memahami hal aslinya. Baginya, kemiripannya terang benderang.') +
        p('Perumpamaan juga menyenangkan untuk dibuat. Kamu merasa kreatif, dan pendengar tersenyum. Senyum itu mudah disangka tanda mengerti, padahal bisa saja ia hanya menikmati gambarnya.') },
      { id: 'beban', title: 'Dua hal untuk dipikirkan sekaligus', body:
        p('Bagi pendengar, perumpamaan bekerja dalam beberapa langkah: memahami benda pembandingnya, menebak bagian mana yang mirip, membuang bagian yang tidak mirip, lalu memindahkan sisanya ke masalah semula. Kalau satu langkah meleset, ia membawa pulang gagasan yang salah dengan penuh keyakinan.',
          'Benda pembanding juga membawa barang bawaannya sendiri. Tol membawa tarif, macet, dan kartu. Surat membawa perangko dan alamat. Kamu hanya butuh satu sifat, tetapi semuanya ikut masuk ke ruangan.') +
        p('Bebannya bertambah kalau pendengar tidak akrab dengan benda pembandingnya. Menjelaskan antrean data dengan bandara kepada orang yang belum pernah naik pesawat berarti memberinya dua hal asing. Kamu harus menerangkan ruang tunggu dulu, baru kembali ke datanya.') },
      { id: 'harga', title: 'Salah paham yang tertinggal', body:
        p('Misalkan kamu berkata kepada pengurus masjid yang ingin menyimpan data jamaah, “Cloud itu seperti lemari di tempat lain.” Beliau mengangguk. Beberapa bulan kemudian beliau menolak mengganti sandi yang sudah dipakai banyak orang. “Kan lemarinya jauh, siapa yang mau ke sana?”',
          'Perumpamaannya bekerja terlalu baik. Kesan jauh dan aman ikut terbawa, padahal lemari yang ini bisa dibuka dari mana saja oleh siapa pun yang memegang sandinya.') +
        table(['Perumpamaan', 'Yang kamu maksud', 'Yang ikut terbawa'],
          ['Cloud seperti lemari jauh', 'Disimpan di tempat lain', 'Sulit dijangkau orang'],
          ['Virus komputer seperti flu', 'Bisa menular', 'Sembuh sendiri kalau didiamkan'],
          ['Backup seperti fotokopi', 'Ada salinannya', 'Sekali dibuat, berlaku selamanya']) +
        p('Kesalahan seperti ini sulit dilacak. Pengurus itu tidak akan berkata bahwa ia salah paham karena perumpamaan lemari. Ia hanya mengambil keputusan yang masuk akal menurut gambaran yang kamu berikan. Kalimat “siapa pun yang tahu sandinya bisa membuka data ini dari HP mana pun” lebih datar, tetapi langsung mengarah ke tindakan yang benar.') },
      { id: 'ganti', title: 'Urutan yang lebih aman', body:
        p('Keyakinan penggantinya: ' + b('mulai dari kejadian asli, dan pakai perumpamaan hanya kalau kejadian itu tidak punya wujud di dunia pendengar.')) +
        quad('Perlu perumpamaan atau tidak?', 'Hanya satu kotak yang benar-benar meminta perumpamaan.',
          ['Belum pernah dialami', 'Pernah dialami'], ['Tidak terlihat', 'Terlihat'],
          [['Coba perumpamaan', 'Enkripsi, cara kerja sandi.'], ['Ceritakan akibatnya', 'Video tersendat tiap malam.'], ['Tunjukkan bendanya', 'Alat baru, layar baru.'], ['Sebut kejadiannya', 'Porsi terakhir terjual dua kali.']], 0) +
        p('Untuk video yang tersendat, cukup katakan, “Pukul delapan malam satu rumah menonton bersamaan, jadi gambarnya berhenti-berhenti.” Orang sudah pernah mengalaminya. Jalan tol tidak menambah apa pun.') +
        p('Untuk kotak yang disorot, siapkan tetap satu contoh nyata sebagai pendamping. Setelah perumpamaan enkripsi, tunjukkan sebuah pesan sebelum dan sesudah diacak. Perumpamaannya membuka pintu, dan contohnya yang membuat orang percaya. Dengan begitu mereka tidak perlu mengingat bendanya lagi.') },
      { id: 'benar', title: 'Kapan mitos ini benar', body:
        p('Perumpamaan yang baik tetap salah satu alat terkuat. Menjelaskan kunci publik sebagai kotak surat (siapa pun bisa memasukkan, hanya pemilik kunci yang bisa membuka) menolong banyak orang, karena tidak ada kejadian sehari-hari yang bisa langsung ditunjuk.',
          'Beberapa hal membuatnya bekerja:') +
        ul('Bendanya dikenal baik oleh pendengar, dan tidak hanya olehmu.',
          'Kemiripannya ada pada inti yang ingin dijelaskan.',
          'Kamu menyebut batasnya: “Miripnya hanya di bagian ini.”',
          'Ia segera ditinggalkan. Setelah gagasannya masuk, kembalilah membicarakan hal sebenarnya.') +
        p('Kalau kamu mendapati dirimu memperpanjang perumpamaan sampai ada tukang pos, kantor pos, dan hari libur pos, saatnya turun dari sana.') +
        p('Contoh kotak surat itu pun perlu pagar. Katakan bahwa kuncinya tidak bisa ditiru dengan mudah seperti kunci besi, supaya orang tidak membayangkan tukang duplikat kunci di pasar. Satu kalimat batas seperti ini membuat perumpamaan yang bagus menjadi aman dipakai.') },
      { id: 'coba', title: 'Buang satu', body:
        p('Cari satu perumpamaan yang sering kamu pakai. Tulis tiga hal yang mungkin ikut terbawa bersamanya. Kalau salah satunya bisa membuat orang mengambil keputusan yang salah, ganti dengan kejadian.',
          'Kalau tidak ada satu pun yang berbahaya, simpan perumpamaan itu baik-baik. Yang seperti itu jarang ditemukan.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w43-29-uji-penjelasan-lima-menit',
    title: 'Uji Penjelasanmu dalam Lima Menit',
    excerpt: 'Satu orang di luar bidangmu, satu menit bicara, lalu diam dan mencatat. Ikuti dua putaran lengkapnya lewat contoh layanan antar galon.',
    tags: ['Umpan balik', 'Template'],
    lead: 'Kamu butuh satu orang, satu lembar kertas, dan kesediaan untuk tidak memotong selama satu menit penuh. Yang terakhir paling sulit didapat.',
    sections: [
      { id: 'siap', title: 'Menit pertama: siapkan orang dan bahannya', body:
        p('Pilih orang yang tidak bekerja di bidangmu. Pasangan, kakak, tetangga, atau penjaga kos sama baiknya. Katakan dari awal bahwa yang diuji adalah kalimatmu, dan ini hanya sebentar.',
          'Samarkan nama pelanggan dan angka yang bersifat rahasia. “Sebuah usaha galon” sudah cukup. Kalau penjelasanmu tidak bisa disamarkan tanpa kehilangan arti, jangan diuji di luar kantor.',
          'Bagi kertas menjadi dua kolom: “kuucapkan” dan “kembali”.') +
        p('Tulis juga satu hal yang paling ingin kamu dengar kembali. Untuk contoh ini: pesanan yang masuk setelah pukul delapan diantar siang. Kalau hanya itu yang selamat, penjelasanmu sudah berguna. Tanpa sasaran, kamu akan sibuk menilai semuanya sekaligus.') },
      { id: 'putaran1', title: 'Putaran pertama', body:
        p('Bahan kita: usaha pesan antar galon. Aplikasinya mengurutkan rute kurir setiap pukul delapan, sehingga pesanan yang masuk sesudahnya baru ikut rute siang. Kamu menjelaskannya dalam satu menit:') +
        quote('“Jadi aplikasinya mengoptimasi rute sekali di pagi hari. Pesanan yang masuk setelah cut-off akan masuk batch berikutnya. Makanya ada pelanggan yang merasa pesanannya lama, padahal sistemnya normal.”') +
        p('Lalu kamu meminta diceritakan ulang, dan diam.') +
        chat('Yang kembali', 'Jangan membetulkan. Tulis saja apa adanya.',
          { who: 'Kakak', text: 'Aplikasinya cuma jalan pagi. Kalau pesan siang ya tidak dilayani.' },
          { who: 'Kamu', text: 'Ada lagi yang kamu tangkap?', me: true },
          { who: 'Kakak', text: 'Pelanggannya kurang sabar, mungkin.' }) },
      { id: 'catat', title: 'Catat yang berubah dan yang hilang', body:
        table(['Kuucapkan', 'Kembali', 'Dugaan sebab'],
          ['Pesanan lewat pukul 8 ikut rute siang', 'Pesan siang tidak dilayani', '“Batch berikutnya” tidak menunjuk jam'],
          ['Pelanggan menunggu lama', 'Pelanggan kurang sabar', '“Padahal sistemnya normal” terdengar menyalahkan'],
          ['Rute diurutkan sekali', 'Aplikasi hanya jalan pagi', '“Sekali di pagi hari” terlalu luas']) +
        p('Tiga dari tiga melenceng. Hasilnya terlihat buruk, dan sangat berguna. Baris kedua bahkan mengungkap nada yang tidak kamu sadari.') +
        p('Lihat pula apa yang sama sekali tidak disebut. Kakakmu tidak menyinggung kurir, padahal kamu mungkin merasa sudah menerangkannya. Bagian yang hilang tanpa bekas biasanya tidak penting bagi pendengar, atau kamu mengucapkannya terlalu cepat. Putuskan mana yang benar sebelum memasukkannya lagi.') },
      { id: 'putaran2', title: 'Perbaiki bagian itu saja, lalu ulangi', body:
        p('Jangan menulis ulang semuanya. Ganti tiga titik yang melenceng dan biarkan sisanya. Dengan begitu kamu tahu perubahan mana yang bekerja.') +
        vs('Tiga perbaikan', 'Putaran pertama', 'Putaran kedua',
          ['Batch berikutnya', 'Diantar siang, berangkat pukul satu'],
          ['Padahal sistemnya normal', 'Pelanggan tidak diberi tahu soal ini'],
          ['Mengoptimasi rute sekali', 'Urutan antar disusun pukul delapan']) +
        quote('“Urutan antar galon disusun pukul delapan pagi. Kalau orang memesan pukul sembilan, galonnya baru berangkat pukul satu siang. Pelanggan tidak diberi tahu soal ini, jadi mereka menelepon karena mengira pesanannya hilang.”') +
        p('Kali ini kakakmu mengulangnya dengan benar, lalu bertanya, “Kenapa tidak ditulis saja di aplikasinya, diantar siang?”') +
        p('Perhatikan bahwa ia tidak lagi menyalahkan pelanggan. Nadanya ikut berubah bersama kalimatnya.') },
      { id: 'usul', title: 'Dengarkan pertanyaannya juga', body:
        p('Usul seperti itu mudah ditepis, karena kamu sedang memikirkan penyusunan rute yang lebih canggih. Tahan sebentar. Menampilkan perkiraan jam antar mungkin bisa selesai jauh lebih cepat dan sudah mengurangi sebagian besar telepon.',
          'Orang yang tidak tahu batasan sistemmu kadang mengusulkan hal yang memang mustahil. Kadang ia mengusulkan hal yang sudah lama kamu coret karena alasan yang tidak berlaku lagi. Catat keduanya, dan putuskan besok dengan kepala dingin.') +
        cycle('Lima menitmu', 'Dua putaran biasanya cukup. Yang ketiga jarang menambah banyak.', '5 menit',
          ['Pilih dan samarkan.', 'Setengah menit.'], ['Jelaskan.', 'Satu menit.'], ['Diam dan catat.', 'Satu menit.'], ['Perbaiki.', 'Setengah menit.'], ['Ulangi.', 'Dua menit, termasuk pertanyaannya.']) +
        p('Bawa usul itu ke rekan setim beserta cerita asalnya. Tanyakan berapa lama mengerjakannya dan berapa banyak telepon yang mungkin berkurang. Kalau jawabannya sehari kerja, lima menit di ruang keluarga tadi menghasilkan lebih dari sekadar kalimat yang rapi.',
          'Kalau usulnya tidak bisa dipakai, beri tahu juga alasannya kepada pengusul dengan bahasa biasa. Itu ujian ketiga yang datang gratis.') },
      { id: 'periksa', title: 'Lembar periksa', body:
        checks('Ujianmu berjalan baik kalau',
          'Orangnya tahu bahwa kalimatmu yang diuji.',
          'Tidak ada nama atau angka rahasia yang keluar.',
          'Kamu tidak memotong saat ia bercerita ulang.',
          'Kata-katanya dicatat apa adanya.',
          'Hanya bagian yang melenceng yang diubah.',
          'Pertanyaan dan usulnya ikut dicatat.') +
        p('Kalau putaran kedua masih melenceng di tempat yang sama, kemungkinan masalahnya ada pada pemahamanmu tentang bagian itu. Kembalilah ke kode atau ke orang yang tahu, lalu coba lagi di lain hari dengan penguji yang berbeda. Penguji yang sama sudah tidak polos lagi.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w43-30-menurut-orang-rumah-pekerjaanmu-apa',
    title: 'Menurut Orang Rumah, Sebenarnya Kamu Kerja Apa?',
    excerpt: '“Itu, main komputer.” Tanyakan malam ini, catat jawabannya apa adanya, lalu lihat apa yang diungkapkannya tentang caramu bercerita selama ini.',
    tags: ['Refleksi', 'Keluarga'],
    lead: 'Setiap hari raya, ada paman yang bertanya apakah kamu bisa membetulkan printer. Bertahun-tahun kamu menganggapnya lucu. Mungkin ia hanya sedang memakai satu-satunya informasi yang pernah kamu berikan.',
    sections: [
      { id: 'tanya', title: 'Tanyakan dulu, baru lanjut membaca', body:
        p('Cari satu orang yang tinggal bersamamu atau sering bicara denganmu. Tanyakan dengan santai: “Menurutmu, aku kerjanya ngapain?” Jangan membantu, jangan mengoreksi, dan tahan senyummu.',
          'Tulis jawabannya persis seperti yang diucapkan. Kalau ada beberapa orang, tanyakan terpisah. Jawaban orang pertama akan memengaruhi yang kedua.') },
      { id: 'baca', title: 'Apa yang terdengar dari jawabannya', body:
        table(['Jawaban mereka', 'Yang mungkin selama ini terjadi'],
          ['“Main komputer.”', 'Mereka hanya melihat alatnya. Kamu belum pernah menceritakan hasilnya'],
          ['“Kerja di perusahaan anu.”', 'Mereka tahu tempatnya, belum tahu peranmu'],
          ['“Pokoknya bikin aplikasi.”', 'Garis besarnya benar. Orang yang memakainya belum terlihat'],
          ['“Bikin kasir di apotek tidak salah harga.”', 'Kamu pernah bercerita lewat akibat, dan itu menempel'],
          ['“Tidak tahu, tapi capek terus.”', 'Yang mereka lihat adalah dirimu. Ini layak dibicarakan tersendiri']) +
        p('Tidak ada jawaban yang perlu diralat dengan nada kecewa. Mereka menyusun gambaran dari potongan yang kamu tinggalkan: suara rapat dari balik pintu, keluhan saat makan malam, dan jam pulang.') +
        p('Perhatikan juga bagian yang mereka ucapkan dengan bangga atau dengan ragu. Kadang ada anggota keluarga yang diam-diam sudah menyusun jawabannya sendiri untuk ditunjukkan kepada tetangga. Dengarkan versi itu dengan sabar. Di dalamnya sering ada satu hal yang benar dan layak kamu teruskan.') },
      { id: 'cerita', title: 'Apa yang selama ini kamu ceritakan?', body:
        p('Ingat tiga cerita terakhir tentang pekerjaan yang kamu bawa pulang. Masukkan ke salah satu kelompok ini:') +
        ul(b('Tentang alat.') + ' “Server-nya rewel lagi.”',
          b('Tentang orang kantor.') + ' “Atasanku minta mendadak.”',
          b('Tentang akibat.') + ' “Sekarang orang bisa daftar puskesmas dari rumah.”',
          b('Tidak pernah bercerita.') + ' “Susah dijelaskan, nanti saja.”') +
        p('Kebanyakan dari kita berat di dua kelompok pertama. Wajar, karena itulah yang memenuhi kepala saat pulang. Akibatnya, orang rumah tahu pekerjaanmu melelahkan, tetapi tidak tahu siapa yang tertolong olehnya.',
          'Kelompok keempat perlu ditengok sebentar. Apakah memang sulit, atau kamu sudah menyimpulkan bahwa mereka tidak akan mengerti sebelum mencobanya?') +
        p('Coba ingat pula siapa yang biasanya bertanya lebih dulu. Kalau mereka sudah lama berhenti bertanya, mungkin dulu mereka pernah mendapat jawaban yang terlalu panjang atau terlalu pendek. Itu bisa diperbaiki dengan satu cerita kecil, tanpa perlu membahas masa lalu.') },
      { id: 'satu', title: 'Satu kalimat, lalu tanyakan lagi', body:
        p('Sekarang ceritakan satu hal yang sedang kamu kerjakan, dalam satu kalimat, dengan menyebut orang yang memakainya. Contoh:') +
        vs('Pekerjaan yang sama', 'Versi kantor', 'Versi meja makan',
          ['Mengerjakan modul rekonsiliasi', 'Supaya kalau uangmu kepotong dua kali, ketahuan hari itu juga'],
          ['Refaktor layanan notifikasi', 'Supaya orang tidak dibangunkan pesan promo jam dua pagi'],
          ['Menangani insiden', 'Tadi pagi orang tidak bisa beli tiket, dan aku ikut membetulkan']) +
        p('Beberapa menit kemudian, atau besok, ajukan pertanyaan awal sekali lagi. Apakah jawabannya bergeser? Kalau mereka menyebut orang yang tertolong, kalimatmu bekerja. Kalau mereka kembali ke “main komputer”, coba kejadian lain, karena yang tadi mungkin tidak dekat dengan hidup mereka.') +
        p('Pilih orang yang mirip dengan pendengarmu. Untuk ibu yang rajin ke puskesmas, cerita pendaftaran dari rumah lebih dekat daripada cerita laporan keuangan. Untuk adik yang gemar menonton konser, pakai antrean tiket. Pekerjaanmu tidak berubah, hanya pintu masuknya yang disesuaikan. Jaga juga rahasia kantor: sebut “sebuah toko” kalau namanya tidak boleh keluar.') },
      { id: 'ganda', title: 'Dua hal yang kamu dapat', body:
        p('Yang pertama adalah latihan. Meja makan adalah tempat berlatih dengan pendengar yang jujur dan taruhan yang kecil. Kalimat yang berhasil di sana biasanya juga berhasil di depan pelanggan.',
          'Yang kedua lebih pribadi. Mencari satu kalimat tentang siapa yang tertolong memaksamu menjawabnya untuk dirimu sendiri. Ada hari-hari ketika jawabannya mudah. Ada juga masa ketika kamu tidak menemukan siapa pun, dan perasaan itu patut disimak dengan tenang. Mungkin pekerjaannya memang jauh dari pemakai akhir, atau mungkin sudah lama tidak ada yang menceritakan akibatnya kepadamu.',
          'Kalau yang kedua, tanyakan kepada rekan yang bertemu pengguna. Mereka sering menyimpan cerita yang tidak pernah sampai ke mejamu.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pilih satu waktu tetap yang ringan, misalnya makan malam hari Jumat, dan bawa satu cerita berisi satu orang yang terbantu atau satu orang yang sempat repot. Satu saja, tanpa kuliah.',
          'Lalu balikkan pertanyaannya. Minta mereka menceritakan satu hal dari hari mereka yang menurut mereka sulit dijelaskan. Kamu akan berlatih mendengar istilah asing dari sisi yang satunya.',
          'Soal printer paman, jawab saja. Kadang kamu memang bisa membetulkannya, dan itu juga penjelasan yang bagus.') +
        p('Kalau hari itu tidak ada cerita, tidak apa-apa. Lewati saja.') },
    ],
  },
];
