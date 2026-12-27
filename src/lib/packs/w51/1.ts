import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, iceberg, quad, dots, fig, row, node, arr } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w51-01-satu-tombol-empat-belas-tempat',
    title: 'Satu Tombol, Empat Belas Tempat: Awal Tahun Pertamamu',
    excerpt: 'Tugasnya mengganti satu tulisan, hasil pencariannya empat belas baris. Ini yang sebenarnya kamu pelajari di hari-hari awal, dan cara melewatinya tanpa panik.',
    tags: ['Karier', 'Tahun pertama'],
    lead: 'Laptopnya masih dipasangi ini dan itu, separuh singkatan di grup belum kamu kenal, dan seseorang baru saja memberimu tugas yang katanya mudah.',
    sections: [
      { id: 'hari', title: 'Sebuah hari yang sangat biasa', body:
        p('Tugas pertamamu mengganti tulisan “Kirim” menjadi “Kirim Pesanan” di aplikasi pesan antar makanan. Kamu membuka proyeknya, mengetik kata itu di kotak pencarian, dan muncul empat belas hasil.',
          'Sejam kemudian belum ada satu huruf pun yang berubah. Kamu juga mulai enggan bertanya, sebab tadi ada yang bilang ini mudah. Di kepalamu terbentuk kesimpulan yang menakutkan: kalau yang mudah saja begini, bagaimana nanti yang sulit?',
          'Tahan dulu kesimpulan itu. Yang membuatmu lambat hari ini jarang berupa kurangnya kemampuan menulis kode. Mengganti satu tulisan sudah bisa kamu lakukan sejak lama. Yang belum kamu punya adalah peta.') },
      { id: 'empatbelas', title: 'Mengapa satu kata tersebar begitu banyak', body:
        p('Empat belas hasil pencarian terdengar seperti kekacauan. Kalau dibuka satu per satu, biasanya masing-masing punya alasan.') +
        table(['Tempatnya', 'Kenapa ada di sana', 'Ikut diganti?'],
          ['Berkas terjemahan', 'Semua teks layar dikumpulkan di satu tempat', 'Ya, kemungkinan besar di sini'],
          ['Halaman lain', 'Ada tombol Kirim untuk ulasan dan keluhan', 'Tidak, tombolnya berbeda'],
          ['Tes otomatis', 'Tes mencari tombol berdasarkan tulisannya', 'Ya, kalau tidak tesnya gagal'],
          ['Templat email', 'Kata yang sama dipakai di surat konfirmasi', 'Tanyakan dulu'],
          ['Halaman lama', 'Sudah digantikan, belum sempat dihapus', 'Biarkan, catat sebagai temuan']) +
        p('Tabel itu hanya contoh, dan proyekmu pasti punya susunannya sendiri. Namun perhatikan apa yang terjadi setelah tabelnya terisi. Kamu tahu di mana teks disimpan, bagaimana tes menemukan tombol, dan halaman mana yang sudah pensiun. Tugas berikutnya di sekitar situ akan terasa jauh lebih pendek.',
          'Orang yang tadi menyebutnya mudah sudah memiliki tabel ini di kepala. Ia mungkin mengisinya bertahun-tahun lalu dan sudah lupa pernah kebingungan di titik yang sama.') },
      { id: 'dua', title: 'Dua pekerjaan dalam satu tugas', body:
        p('Hampir setiap tugas di awal masa kerja berisi dua pekerjaan. Yang satu tertulis di tiket. Yang satu lagi tidak pernah disebut siapa pun.') +
        iceberg('Mengganti satu tulisan', 'Bagian bawah hanya perlu dibayar sekali untuk setiap wilayah kode.', '“Kirim” menjadi “Kirim Pesanan”',
          'Menjalankan aplikasinya di laptop sendiri', 'Mencari di mana teks layar disimpan', 'Mengerti kenapa tesnya jadi merah', 'Tahu cara mengirim perubahan untuk diperiksa', 'Tahu siapa yang bisa menyetujuinya') +
        p('Pekerjaan yang tidak tertulis itulah yang menghabiskan jam-jam pertamamu. Kabar baiknya, sebagian besar tidak perlu diulang. Lingkungan kerja cukup dipasang sekali. Alur pemeriksaan cukup dipahami sekali, lalu tinggal diikuti.',
          'Sayangnya, pekerjaan ini juga tidak terlihat oleh orang lain. Di papan tugas, kartumu masih berada di kolom yang sama sejak pagi. Karena itu ada baiknya kamu ceritakan. “Sudah ketemu empat belas tempat, dua yang perlu diganti, satu masih kutanyakan” terdengar seperti orang yang bekerja, sebab memang begitu kenyataannya.') +
        p('Rekan yang mendengar kalimat seperti itu juga tahu persis di mana ia bisa membantu. Ia tidak perlu menebak apakah kamu sedang lancar, sedang menunggu, atau sudah berputar-putar sejak tadi.') },
      { id: 'langkah', title: 'Cara melewati tugas pertama', body:
        ol(b('Jalankan dulu tanpa mengubah apa-apa.') + ' Pastikan kamu bisa membuka halaman itu di laptopmu. Kalau belum bisa, itulah tugas pertamamu yang sebenarnya.',
          b('Ubah satu tempat, lalu lihat.') + ' Ganti tulisannya menjadi sesuatu yang mencolok, misalnya “Kirim ZZZ”, dan periksa apakah layarnya ikut berubah. Cara ini lebih cepat daripada menebak dari nama berkas.',
          b('Baca apa yang gagal.') + ' Kalau ada tes yang merah, pesannya biasanya menyebut berkas dan teks yang dicari.',
          b('Sebutkan yang tidak kamu sentuh.') + ' Saat mengirim perubahan, tulis tempat mana yang sengaja dibiarkan beserta alasannya.') +
        p('Langkah kedua terdengar remeh, padahal sangat menolong. Mengubah sesuatu dengan sengaja lalu mengamati akibatnya adalah cara paling jujur untuk mengenali kode yang belum pernah kamu lihat. Kembalikan lagi teks aslinya sebelum menyimpan, tentu saja.') },
      { id: 'batas', title: 'Kapan boleh khawatir', body:
        p('Lambat karena belum kenal tempat akan membaik dengan sendirinya asalkan kamu terus lewat di tempat yang sama. Yang perlu diperhatikan adalah lambat yang tidak meninggalkan apa-apa. Kalau hari ini kamu mencari letak teks selama sejam, lalu pekan berikutnya mencari hal yang sama lagi dari nol, berarti petanya tidak pernah digambar. Satu baris catatan sudah cukup untuk mencegahnya.',
          'Ada pula proyek yang memang sulit dikenali, bahkan oleh orang lama. Teksnya tersebar tanpa aturan, panduannya sudah kedaluwarsa, dan setiap orang punya cara sendiri. Di tempat seperti itu, jangan menanggung semuanya sebagai kesalahan pribadi. Kebingunganmu adalah laporan yang jujur tentang keadaan proyeknya.',
          'Jadi untuk hari ini, selesaikan satu tombol itu dengan tenang. Minum dulu kalau perlu. Tidak ada ujian di ujung hari, dan besok kamu akan membuka proyek yang sama dengan sedikit lebih banyak jalan yang sudah kamu kenali.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w51-02-sudah-tanya-orang-di-sebelah',
    title: 'Sejam Lewat, Lalu Orang di Sebelah Bertanya “Sudah?”',
    excerpt: 'Tugasnya disebut gampang, layarmu masih sama seperti sejam lalu, dan sekarang ada yang menoleh. Begini cara menjawab dengan jujur tanpa merasa kecil.',
    tags: ['Komunikasi', 'Tahun pertama'],
    lead: 'Pertanyaannya cuma satu kata dan diucapkan dengan ramah. Entah kenapa telingamu langsung panas.',
    sections: [
      { id: 'detik', title: 'Beberapa detik sebelum menjawab', body:
        p('Pagi tadi kamu menerima tugas mengganti tulisan di satu tombol aplikasi klinik. Orang di sebelahmu menyebutnya mudah, lalu kembali ke layarnya. Kini ia menoleh, dan yang ada di layarmu adalah daftar hasil pencarian yang belum berani kamu sentuh.',
          'Dalam beberapa detik itu ada tiga jawaban yang berebut keluar.') +
        table(['Jawaban', 'Yang ia dengar', 'Akibatnya'],
          ['“Bentar lagi, kok.”', 'Hampir selesai, tidak perlu dibantu', 'Ia pergi, kamu makin terjepit'],
          ['“Maaf, aku memang lambat.”', 'Kamu butuh dihibur', 'Obrolannya pindah dari tugas ke perasaanmu'],
          ['“Ketemu empat belas tempat. Yang dipakai layar pendaftaran yang mana, ya?”', 'Ada satu hal yang bisa ia tunjuk', 'Selesai dalam satu menit']) +
        p('Jawaban ketiga sama jujurnya dengan dua yang lain. Bedanya, ia memberi lawan bicaramu sesuatu untuk dikerjakan.') },
      { id: 'terjadi', title: 'Yang sedang terjadi di dua kepala', body:
        p('Di kepalamu, “sudah?” terdengar seperti penilaian. Di kepalanya, kemungkinan besar itu hanya cara memulai percakapan. Mungkin ia hendak mengajak makan siang. Mungkin pekerjaannya menunggu perubahanmu. Mungkin ia teringat pernah tersesat di tempat yang sama.',
          'Kata “gampang” yang ia ucapkan tadi pagi juga punya dua makna. Ia bermaksud menenangkan: tugas ini aman untuk orang baru, tidak akan merusak apa-apa. Yang sampai kepadamu justru sebuah batas waktu yang tidak pernah ia sebutkan.',
          'Jadi kamu sedang berpacu dengan tenggat yang kamu susun sendiri dari satu kata. Coba periksa tiketnya. Sering kali di sana tidak ada jam sama sekali.') +
        p('Tentu ada kemungkinan ia memang menunggu dengan tidak sabar. Kamu bisa mengetahuinya tanpa menebak. Tanyakan saja, “Ini ditunggu jam berapa?” Kalau jawabannya “santai, pekan depan juga boleh”, seluruh ketegangan pagi itu ternyata hanya terjadi di pihakmu.') },
      { id: 'tanda', title: 'Tanda kamu mulai bersembunyi', body:
        p('Rasa malu jarang mengumumkan dirinya. Ia muncul lewat gerak-gerik kecil:') +
        ul('Kamu berpindah ke jendela lain setiap kali ada yang lewat di belakang kursi.',
          'Kamu membaca hasil pencarian yang sama untuk ketiga kalinya tanpa membuka satu berkas pun.',
          'Kamu menyusun kalimat pertanyaan di kepala, lalu membatalkannya karena terdengar bodoh.',
          'Kamu mulai mempertimbangkan mengganti keempat belasnya sekaligus, supaya cepat beres.') +
        p('Yang terakhir patut diwaspadai. Ganti semua dalam satu perintah memang memuaskan, tetapi bisa ikut mengubah tombol di halaman pembayaran, kunci yang dipakai program, atau tes yang sedang memeriksa hal lain. Keinginan untuk cepat terlihat selesai adalah pendorong yang buruk untuk memilih cara.') },
      { id: 'sepuluh', title: 'Sepuluh menit untuk keluar dari macet', body:
        story('Dari layar diam ke satu pertanyaan', 'Pembagian menitnya contoh. Tujuannya sampai pada satu hal yang bisa ditunjuk orang.',
          { at: 'Menit 0–3', title: 'Kelompokkan hasilnya', text: 'Tandai mana halaman, mana tes, mana berkas teks. Belum perlu membuka semuanya.' },
          { at: 'Menit 3–6', title: 'Uji satu dugaan', text: 'Ubah tulisan di tempat yang paling mungkin, muat ulang layarnya.', tag: 'coba, amati' },
          { at: 'Menit 6–8', title: 'Tulis yang sudah pasti', text: '“Yang ini berpengaruh, yang ini tidak.”', mood: 'up' },
          { at: 'Menit 8–10', title: 'Tanyakan sisanya', text: 'Sebut satu tempat yang masih membingungkan, tunjukkan layarnya.', mood: 'up' }) +
        p('Sesudah sepuluh menit itu, salah satu dari dua hal terjadi. Kamu menemukan jawabannya sendiri, atau kamu punya pertanyaan yang cukup tajam untuk dijawab sambil berdiri. Dua-duanya lebih baik daripada satu jam lagi dengan layar yang tidak bergerak.') },
      { id: 'balas', title: 'Kalimat yang bisa kamu pinjam', body:
        chat('Jawaban yang membuka pintu', 'Tidak ada permintaan maaf, tidak ada kepura-puraan.',
          { who: 'Rekan sebelah', text: 'Sudah?' },
          { who: 'Kamu', text: 'Belum. Tulisannya ada di empat belas tempat. Aku yakin dua, yang di folder ini aku ragu.', me: true },
          { who: 'Rekan sebelah', text: 'Oh, itu halaman lama. Abaikan. Harusnya sudah kuhapus.' }) +
        p('Lihat kalimat terakhirnya. Kebingunganmu ternyata menemukan sisa pekerjaan orang lain. Hal begini cukup sering terjadi, sebab orang baru membaca hal-hal yang sudah lama dilewati mata semua orang.') +
        p('Kalau ia menawarkan untuk duduk sebentar, terimalah. Minta ia menunjukkan bagaimana ia akan mencari teks itu dari awal. Yang kamu butuhkan adalah caranya mencari, karena besok kata yang dicari akan berbeda.') },
      { id: 'lain', title: 'Kalau tanggapannya tidak ramah', body:
        p('Ada kemungkinan ia menjawab, “Masa begitu saja lama?” Sekali-sekali itu bisa keluar dari orang yang sedang lelah. Jawab dengan fakta, “Aku baru kenal bagian ini, tinggal satu tempat yang belum pasti,” lalu lanjutkan.',
          'Kalau tanggapan seperti itu datang setiap kali, carilah orang lain untuk pertanyaan harianmu dan ceritakan polanya kepada atasan atau pembimbingmu. Kamu tetap perlu bertanya untuk bisa bekerja, jadi yang dicari adalah jalur yang aman untuk melakukannya.',
          'Untuk hari ini, ingat satu hal kecil saja. Pertanyaan “sudah?” boleh dijawab dengan “belum”. Kata itu jujur, pendek, dan membuat orang bisa menolongmu.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w51-03-ongkos-mengenali-tempat',
    title: 'Ongkos Mengenali Tempat, Bagian Tugas yang Tak Dihitung',
    excerpt: 'Dua orang mengerjakan tugas yang sama, satu selesai sebelum kopi dingin, satu sampai sore. Selisihnya sering berupa peta, dan peta bisa dibuat.',
    tags: ['Belajar', 'Estimasi'],
    lead: 'Kurir yang sudah hafal sebuah kompleks bisa mengantar paket sambil bersiul. Kurir baru dengan motor yang sama berputar tiga kali di gang yang sama.',
    sections: [
      { id: 'prinsip', title: 'Mudah itu hubungan', body:
        p('Kita terbiasa menyebut sebuah tugas mudah atau sulit, seolah sifat itu menempel pada tugasnya. Padahal kata “mudah” selalu punya pasangan yang jarang diucapkan: mudah ' + b('bagi siapa') + '.',
          'Waktu yang dibutuhkan untuk sebuah tugas kira-kira terdiri dari dua bagian. Ada waktu mengerjakan, dan ada waktu mengenali tempat: berkas mana yang dibuka, mana yang boleh diabaikan, perintah apa yang dijalankan, siapa yang harus diberi tahu.',
          'Bagi orang lama, bagian kedua sudah hampir nol. Ia tidak menipu ketika menyebut tugas itu sebentar. Ia melaporkan waktunya sendiri, dan lupa bahwa kamu harus membayar bagian yang sudah ia lunasi.') },
      { id: 'hitung', title: 'Contoh dengan angka', body:
        p('Misalkan ada tugas menambah satu pilihan pada saringan pencarian buku di aplikasi perpustakaan. Angka di bawah ini karangan, sekadar untuk memperlihatkan bentuknya.') +
        table(['Kegiatan', 'Orang lama', 'Kamu, pertama kali', 'Kamu, ketiga kali'],
          ['Menemukan berkasnya', '1 menit', '70 menit', '5 menit'],
          ['Mengerti cara datanya lewat', '0', '60 menit', '10 menit'],
          ['Mengubah kodenya', '20 menit', '35 menit', '25 menit'],
          ['Menguji dan mengirim', '10 menit', '50 menit', '15 menit']) +
        p('Bandingkan baris ketiga. Dalam urusan menulis kode, jarak kalian tidak seberapa. Yang membuat totalnya berlipat ada di baris-baris lain, dan baris-baris itu menyusut paling cepat setiap kali kamu kembali ke tempat yang sama.') +
        p('Perhatikan juga bahwa kolom terakhir belum menyamai kolom orang lama, dan itu tidak masalah. Yang penting adalah arahnya. Kalau pada kunjungan ketiga waktu mencarimu masih sama dengan kunjungan pertama, ada sesuatu yang menghalangi peta itu terbentuk, misalnya struktur yang terus berubah atau catatan yang tidak pernah ditulis.') },
      { id: 'kenapa', title: 'Kenapa orang lama tidak melihatnya', body:
        p('Pengetahuan yang sudah lama dipakai berhenti terasa sebagai pengetahuan. Coba jelaskan cara mengikat tali sepatu lewat telepon. Kamu bisa melakukannya tanpa berpikir, dan justru karena itu kamu kesulitan menyebutkan langkahnya.',
          'Hal serupa terjadi pada orang yang bertahun-tahun merawat satu proyek. Ia tahu folder bernama “v2” sebenarnya sudah tidak dipakai. Ia tahu harus menjalankan satu perintah tambahan sebelum tes. Kalau kamu bertanya, “Ada yang perlu kuketahui?” ia akan menjawab “tidak ada” dengan tulus, sebab hal-hal itu tidak lagi terlihat olehnya.',
          'Pertanyaan yang lebih menghasilkan adalah pertanyaan yang memintanya berjalan: “Kalau kamu yang mengerjakan, berkas apa yang pertama kamu buka?” Ia tidak perlu mengingat pengetahuannya. Cukup mempraktikkannya di depanmu.') },
      { id: 'domain', title: 'Dapur orang lain', body:
        p('Prinsip ini terasa jelas kalau kamu pernah memasak di dapur yang bukan milikmu. Kamu bisa membuat telur dadar dengan mata setengah terpejam di rumah. Di rumah mertua, kamu membuka enam laci untuk mencari spatula, menyalakan tungku yang salah, dan bertanya letak garam.',
          'Tidak ada yang menyimpulkan bahwa kamu lupa cara memasak telur. Semua orang paham bahwa yang asing adalah dapurnya. Besok pagi kamu sudah tahu laci spatula, dan lusa kamu mungkin yang menunjukkan letaknya kepada orang lain.') +
        vs('Kesimpulan yang sering tertukar', 'Yang kamu simpulkan', 'Yang lebih mungkin',
          ['Aku tidak bisa memasak', 'Aku belum tahu laci spatulanya'],
          ['Aku tidak cocok jadi programmer', 'Aku belum tahu di mana teks disimpan'],
          ['Aku selalu lambat', 'Aku baru pertama kali lewat sini']) },
      { id: 'pakai', title: 'Memakai prinsip ini saat menaksir', body:
        p('Begitu kamu memisahkan dua bagian itu, cara menjawab “kira-kira berapa lama?” ikut berubah. Kamu bisa berkata, “Mengubahnya mungkin setengah hari. Aku belum pernah menyentuh bagian ini, jadi kutambah setengah hari untuk mengenalinya.”',
          'Kalimat seperti itu lebih mudah diterima daripada angka besar tanpa penjelasan. Ia juga membuka tawaran yang berguna. Orang lama bisa menemanimu lima belas menit di awal dan memangkas sebagian besar tambahan waktunya.') +
        p('Sesudah tugasnya selesai, simpan jejak perjalananmu dalam beberapa baris: berkas yang ternyata penting, berkas yang menyesatkan, dan perintah yang dipakai. Catatan itu mengubah ongkos sekali bayar menjadi milik bersama. Orang berikutnya yang masuk ke bagian saringan pencarian tidak perlu berputar tujuh puluh menit seperti kamu.') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti berlaku', body:
        p('Tidak semua kelambatan berasal dari tempat yang asing. Ada tugas yang memang sulit untuk siapa saja, misalnya mencari bug yang hanya muncul ketika dua orang menekan tombol bersamaan. Ada juga dasar yang memang belum kamu kuasai, dan itu perlu dipelajari dengan sengaja.',
          'Cara membedakannya sederhana. Setelah seseorang menunjukkan tempatnya, apakah kamu bisa melanjutkan sendiri? Kalau bisa, yang kurang tadi adalah peta. Kalau kamu masih macet di dalam berkas yang benar, catat konsep apa yang menghalangi. Itu bahan belajar yang jauh lebih jelas daripada kesimpulan “aku kurang pintar”.',
          'Dan kelak, saat kamu yang hampir mengucapkan “gampang kok”, tambahkan satu kalimat: “Tempatnya di sini.”') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w51-04-mitos-pekan-pertama-langsung-berguna',
    title: 'Mitos: Orang Baru Harus Langsung Menghasilkan',
    excerpt: 'Hari kelima dan kodemu belum ada yang dipakai. Sebelum panik, lihat apa yang sebenarnya sudah kamu kerjakan dan apa yang hanya bisa dilihat matamu.',
    tags: ['Karier', 'Onboarding'],
    lead: 'Hari Jumat, kamu menghitung hasil lima hari: tiga formulir akses, satu laptop yang akhirnya bisa menjalankan aplikasi, dan nol baris kode.',
    sections: [
      { id: 'terasa', title: 'Kenapa keyakinan ini terasa masuk akal', body:
        p('Kamu digaji sejak hari pertama. Orang lain di ruangan itu jelas-jelas mengerjakan sesuatu. Wajar kalau muncul dorongan untuk segera membuktikan bahwa mereka tidak salah pilih.',
          'Dorongan itu diperkuat oleh cerita yang sering beredar: ada orang baru yang memperbaiki bug besar di hari kedua. Cerita begitu diingat justru karena jarang. Tidak ada yang bercerita tentang orang yang menghabiskan hari kedua menunggu akses ke server, sebab itulah hari kedua kebanyakan orang.',
          'Ada juga sisa kebiasaan sekolah. Di sana, setiap hari menghasilkan lembar jawaban. Pekan tanpa lembar jawaban terasa seperti pekan yang bolos.') },
      { id: 'sebenarnya', title: 'Apa yang sebetulnya kamu kerjakan', body:
        p('Mari tulis ulang lima hari itu dengan lebih adil. Contoh di bawah ini dari tempat kerja khayalan yang membuat aplikasi tiket bus.') +
        story('Lima hari tanpa kode', 'Tidak satu pun muncul di papan tugas. Semuanya dibutuhkan sebelum tugas pertama bisa selesai.',
          { at: 'Senin', title: 'Akun dan akses', text: 'Kamu tahu siapa yang mengurus izin dan berapa lama biasanya.' },
          { at: 'Selasa', title: 'Aplikasi menyala', text: 'Panduan pemasangan kurang dua langkah. Kamu menemukannya.', tag: 'temuan' },
          { at: 'Rabu', title: 'Duduk di rapat', text: 'Tiga singkatan baru, satu di antaranya nama tim lain.' },
          { at: 'Kamis', title: 'Membeli tiket uji', text: 'Kamu melihat alurnya dari sisi penumpang.', mood: 'up' },
          { at: 'Jumat', title: 'Tugas pertama dibaca', text: 'Kamu sudah tahu halamannya dan orang yang bisa ditanya.', mood: 'up' }) +
        p('Mengenal siapa mengurus apa, memasang alat, dan memahami alur pemakai adalah pekerjaan. Yang tidak ada hanyalah bukti yang mudah difoto.') +
        p('Coba bayangkan kalau lima hari itu dilewati dan kamu langsung menulis kode pada Senin siang. Kamu akan mengubah halaman pembelian tiket tanpa pernah membeli tiket, lalu meminta persetujuan dari orang yang ternyata mengurus bagian lain. Pekerjaannya tetap harus dilakukan, hanya saja dalam urutan yang lebih melelahkan.') },
      { id: 'harga', title: 'Harga dari terburu-buru membuktikan diri', body:
        p('Orang yang mengejar hasil di hari ketiga biasanya mengambil jalan pintas yang sama. Langkah pemasangan yang gagal dilewati dengan cara darurat, lalu menjadi sumber error aneh sebulan kemudian. Tugas diambil sebelum mengerti siapa pemakainya. Kebingungan disembunyikan karena dianggap mengurangi nilai.',
          'Yang paling sayang adalah hilangnya masa ketika bertanya hal dasar masih terasa ringan. “Aku baru di sini, ini artinya apa?” diterima dengan senang hati pada pekan pertama. Bertanya hal yang sama enam bulan kemudian tetap boleh, hanya lidahmu akan terasa lebih berat.') },
      { id: 'mata', title: 'Kekuatan yang punya masa berlaku', body:
        p('Kamu memegang satu hal yang tidak dimiliki siapa pun di ruangan itu: mata yang belum terbiasa. Kamu masih terganggu oleh tombol yang namanya aneh, panduan yang loncat, dan folder yang isinya tidak sesuai judul. Orang lama sudah berhenti melihatnya.',
          'Mata seperti itu akan menyesuaikan diri, kadang dalam beberapa pekan saja. Maka catat selagi masih segar.') +
        quote('“Panduan pemasangan kurang langkah membuat berkas pengaturan. Aku berhenti di sini 40 menit. Kalau ditambah satu baris, orang berikutnya bisa lewat.”') +
        p('Kalau kamu ingin sekali menghasilkan sesuatu, inilah calon yang bagus. Perbaiki panduan di titik kamu tersandung. Kecil risikonya, nyata gunanya, dan kamu satu-satunya orang yang pengetahuannya masih lengkap tentang letak lubangnya.') +
        p('Tidak semua keanehan perlu langsung diusulkan untuk diubah. Sebagian punya alasan yang belum kamu dengar. Tulis sebagai pertanyaan lebih dulu, dan simpan usulannya sampai kamu tahu kisah di belakangnya. Orang lebih mudah menerima masukan dari pendatang yang sudah bertanya.') },
      { id: 'ganti', title: 'Ukuran yang lebih masuk akal', body:
        p('Ganti pertanyaan “sudah menghasilkan apa?” dengan beberapa hal yang bisa kamu periksa sendiri.') +
        checks('Di akhir pekan pertama',
          'Aplikasinya jalan di laptopku, dan aku tahu cara menyalakannya lagi kalau mati.',
          'Aku bisa menyebut dua orang dan hal yang mereka kuasai.',
          'Aku pernah memakai aplikasinya seperti pemakai biasa, dari awal sampai akhir.',
          'Aku punya daftar hal yang membingungkan, dengan setidaknya satu yang sudah terjawab.',
          'Aku tahu tugas pertamaku dan seperti apa selesainya.') +
        p('Kalau separuhnya sudah tercentang, pekanmu berjalan baik. Kalau belum, daftar itu sekaligus memberi tahu apa yang perlu diminta pada hari Senin.') },
      { id: 'benar', title: 'Kapan mitos ini ada benarnya', body:
        p('Ada pekerjaan yang memang mengharapkan hasil cepat. Kalau kamu direkrut sebagai tenaga lepas untuk memperbaiki satu halaman dalam dua pekan, waktumu mengenali tempat harus dipadatkan, dan harapannya sebaiknya dibicarakan sejak awal.',
          'Mengirim perubahan kecil pada hari-hari awal juga bagus, asalkan tujuannya mencoba jalurnya. Membetulkan salah ketik lalu melihatnya sampai ke pemakai mengajarkan seluruh proses dalam sekali jalan. Banyak tim sengaja menyiapkan tugas seperti itu.',
          'Yang keliru adalah menjadikannya ujian harga diri. Kalau atasanmu benar-benar menuntut lebih, tanyakan terus terang: “Untuk bulan pertama ini, apa yang paling membantu kalau sudah selesai?” Jawabannya hampir selalu lebih ringan daripada yang kamu bayangkan sendirian.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w51-05-kamus-tiga-kolom-orang-baru',
    title: 'Kamus Tiga Kolom untuk Lima Hari Pertama Bekerja',
    excerpt: 'Satu catatan, tiga bagian: singkatan, orang, dan perintah. Lengkap dengan contoh terisi dari hari Senin sampai Jumat dan cara menanyakannya sekaligus.',
    tags: ['Catatan', 'Onboarding'],
    lead: 'Kebingungan yang ditulis berubah menjadi daftar pertanyaan. Kebingungan yang disimpan di kepala hanya membuatmu lelah.',
    sections: [
      { id: 'siapkan', title: 'Siapkan wadahnya dalam dua menit', body:
        p('Buka satu catatan kosong. Aplikasi apa pun boleh, termasuk berkas teks biasa. Yang penting ia bisa dibuka dalam sekali klik, karena kamu akan mengisinya di sela rapat dan percakapan.') +
        table(['Bagian', 'Isinya', 'Contoh'],
          ['1. Singkatan', 'Kata yang diucapkan semua orang tanpa penjelasan', 'SKU, UAT, “jalur hijau”'],
          ['2. Orang', 'Siapa yang tahu tentang apa', 'Admin gudang: alur retur barang'],
          ['3. Perintah', 'Yang harus kamu ketik lebih dari sekali', 'Menyalakan aplikasi, menjalankan tes']) +
        p('Tiga bagian ini dipilih karena masing-masing menjawab macet yang berbeda. Singkatan menolongmu mengikuti percakapan. Orang menolongmu tahu ke mana harus bertanya. Perintah menolongmu bekerja lagi setelah laptop dinyalakan ulang.') },
      { id: 'isi', title: 'Isi saat bertemu, tanpa mencari artinya', body:
        p('Ketika sebuah kata asing lewat, tulis saja katanya. Jangan berhenti untuk mencari tahu. Kalau kamu sibuk mencari arti di tengah rapat, tiga kalimat berikutnya akan hilang.',
          'Tambahkan sedikit konteks supaya nanti kamu ingat dari mana asalnya. “UAT” sendirian sulit ditanyakan. “UAT, katanya mulai Rabu, tim kasir ikut” sudah setengah terjawab.',
          'Di aplikasi stok toko bangunan, misalnya, catatanmu pada Senin sore bisa tampak seperti ini:') +
        pre(`SINGKATAN
- SKU : ? (disebut waktu bahas barang dobel)
- UAT : ? (mulai Rabu, tim kasir ikut)
- jalur hijau : ? (retur yang tidak perlu disetujui?)

ORANG
- admin gudang : tahu alur retur, duduk dekat pintu
- penguji : punya daftar toko percobaan

PERINTAH
- menyalakan aplikasi : bun run dev
- mengisi data contoh : ? (tadi dibantu, belum dicatat)`) +
        p('Tanda tanya di belakang titik dua itu sengaja dibiarkan mencolok. Saat sore tiba, kamu tidak perlu membaca ulang seluruh catatan. Cukup cari tanda tanyanya, dan daftar pertanyaanmu sudah jadi.') },
      { id: 'sore', title: 'Setiap sore, tanyakan tiga sekaligus', body:
        p('Pilih tiga baris yang masih bertanda tanya, lalu tanyakan kepada satu orang dalam satu pesan. Tiga cukup sedikit untuk dijawab sambil minum teh, dan cukup banyak agar kamu tidak mengetuk mejanya enam kali sehari.') +
        chat('Pesan sore hari', 'Sertakan dugaanmu. Membetulkan dugaan jauh lebih ringan daripada menjelaskan dari nol.',
          { who: 'Kamu', text: 'Tiga hal dari hari ini: SKU itu kode unik per barang, ya? UAT artinya apa? Dan perintah untuk mengisi data contoh yang tadi apa?', me: true },
          { who: 'Penguji', text: 'SKU betul. UAT itu uji oleh pemakainya langsung sebelum rilis. Perintahnya kukirim sebentar lagi.' }) +
        p('Pilih orangnya dari bagian kedua catatanmu. Pertanyaan soal retur lebih cepat dijawab admin gudang daripada programmer paling senior sekalipun.',
          'Kecualikan hal yang benar-benar menghentikanmu. Kalau tanpa jawabannya kamu tidak bisa bekerja, tanyakan saat itu juga.') +
        p('Begitu jawabannya datang, tulis dengan kalimatmu sendiri. Menyalin balasan mentah-mentah terasa rapi, tetapi sering menyembunyikan bagian yang sebetulnya belum kamu mengerti. Kalau kamu kesulitan menuliskannya ulang, itu pertanda perlu satu pertanyaan lanjutan.') },
      { id: 'lima', title: 'Bagaimana isinya tumbuh', body:
        p('Pada hari ketiga, sesuatu yang menarik biasanya terlihat. Kata yang baru kamu pelajari muncul di dalam penjelasan kata lain. Kamu mulai bisa menebak arti sebelum bertanya, dan tebakanmu lebih sering tepat.',
          'Pada hari kelima, baca semuanya dari atas. Tandai yang sudah kamu hafal, dan perhatikan sisanya. Baris yang belum terjawab setelah ditanyakan kepada dua orang patut dicurigai. Mungkin memang tidak ada yang tahu pasti artinya, dan temuan semacam itu layak disampaikan ke tim.') +
        fig('Perjalanan satu baris', 'Baris yang sampai ke kotak terakhir menolong orang setelahmu.',
          row(node('Dengar', '“Masuk jalur hijau saja”'), arr(), node('Tulis', 'Dengan konteks'), arr(), node('Tanya', 'Bersama dugaan', true), arr(), node('Bagikan', 'Masuk panduan tim'))) +
        p('Kamu juga akan melihat nama yang sama muncul berkali-kali di bagian orang. Hati-hati agar satu orang baik hati itu tidak menanggung semua pertanyaanmu. Mintalah ia menyebut orang lain yang juga paham, lalu sebar pertanyaanmu.') },
      { id: 'rawat', title: 'Batas dan perawatannya', body:
        p('Ada hal yang jangan masuk ke catatan ini: kata sandi, kunci akses, dan data pelanggan. Untuk itu pakai penyimpan kata sandi yang disediakan tempatmu bekerja. Kalau catatannya hendak dibagikan, periksa juga bagian orang. “Tahu alur retur” aman dibaca siapa saja. Komentar tentang sifat seseorang sebaiknya tidak ditulis sejak awal.',
          'Jangan pula menghabiskan waktu merapikannya. Kamus ini alat sementara. Setelah satu atau dua bulan kamu akan jarang membukanya, dan itu tanda ia berhasil.') +
        checks('Sebelum pulang pada hari kelima',
          'Setiap singkatan punya arti atau nama orang yang akan kutanyai.',
          'Bagian orang memuat sedikitnya satu orang yang tidak menulis kode.',
          'Perintah harian bisa kusalin tanpa membuka riwayat obrolan.',
          'Tidak ada kata sandi atau data pelanggan di dalamnya.',
          'Satu baris sudah kukirim untuk memperbaiki panduan orang baru.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w51-06-memilah-kebingungan-hari-awal',
    title: 'Memilah Kebingungan: Kata, Tempat, Orang, atau Aturan?',
    excerpt: 'Semua kebingungan terasa sama beratnya sampai kamu memberinya nama. Tinjau hari-hari awalmu dan lihat pertolongan seperti apa yang cocok untuk tiap jenis.',
    tags: ['Refleksi', 'Belajar'],
    lead: 'Mesin kopi di kantor barumu punya sebelas tombol dan tidak ada yang menjelaskan. Anehnya, itu mungkin kebingungan paling mudah yang kamu temui hari itu.',
    sections: [
      { id: 'kumpulkan', title: 'Tuliskan dulu, tanpa disaring', body:
        p('Ambil kertas dan tulis semua yang membingungkan dari hari-hari awalmu bekerja, atau dari pekerjaanmu sekarang kalau kamu sedang di sana. Jangan pilih yang terdengar penting. Folder bernama “baru-final-2”, istilah di rapat, kebiasaan makan siang yang tidak kamu pahami, semuanya boleh masuk.',
          'Targetkan delapan sampai sepuluh. Kalau berhenti di angka tiga, coba ingat jam-jam ketika kamu mengangguk sambil berharap tidak ditanya. Biasanya ada satu atau dua yang tersimpan di sana.') +
        p('Tulis juga di mana kamu mengalaminya: saat rapat, saat membaca kode, atau saat menunggu persetujuan. Keterangan tempat ini akan membantumu mengingat detailnya ketika daftar itu dibaca lagi, sekaligus memperlihatkan jam-jam mana yang paling sering membuatmu tersesat.') },
      { id: 'jenis', title: 'Beri setiap baris satu dari empat label', body:
        p('Sekarang tandai setiap baris. Labelnya berguna karena tiap jenis kebingungan sembuh dengan cara yang berbeda.') +
        table(['Label', 'Bunyinya', 'Yang menolong'],
          ['Kata', '“Mereka bilang ‘settlement’, maksudnya apa?”', 'Satu pertanyaan pendek'],
          ['Tempat', '“Di mana biaya pengiriman dihitung?”', 'Ditemani melihat kodenya sekali'],
          ['Orang', '“Siapa yang boleh memutuskan ini?”', 'Bertanya pada orang yang lama di sana'],
          ['Aturan', '“Kenapa rilis tidak boleh hari Jumat?”', 'Mendengar cerita di baliknya']) +
        p('Kebingungan tentang aturan sering disimpan paling lama. Bertanya “kenapa” kepada orang yang lebih senior terasa seperti membantah. Kamu bisa menggesernya sedikit: “Aku ingin mengikuti aturannya dengan benar. Dulu apa yang membuat aturan ini ada?”') +
        p('Kalau satu baris terasa cocok dengan dua label, pecah menjadi dua baris. “Aku bingung soal retur” mungkin berisi satu kata yang belum kamu kenal dan satu aturan yang belum pernah dijelaskan. Setelah dipisah, keduanya menjadi pertanyaan yang jauh lebih pendek, dan barangkali ditujukan kepada orang yang berbeda.') },
      { id: 'baca', title: 'Baca polanya', body:
        p('Lihat label mana yang paling banyak, lalu cocokkan dengan uraian ini.') +
        ul(b('Kebanyakan kata.') + ' Kamu masih di lapisan paling luar, dan ini lapisan yang paling cepat selesai. Kumpulkan, tanyakan sekaligus, lanjutkan.',
          b('Kebanyakan tempat.') + ' Kamu butuh pemandu, sebentar saja. Minta seseorang berbagi layar dan menunjukkan perjalanan satu data dari tombol sampai tersimpan.',
          b('Kebanyakan orang.') + ' Mungkin struktur timnya memang tidak pernah dijelaskan. Minta atasanmu menyebut tiga orang yang akan paling sering kamu butuhkan.',
          b('Kebanyakan aturan.') + ' Kamu sudah cukup jauh melangkah sampai menyentuh keputusan. Kumpulkan pertanyaan “kenapa” dan ajukan saat makan siang, ketika orang punya waktu untuk bercerita.') +
        p('Kalau labelnya merata, tidak apa-apa. Itu gambaran yang wajar dari hari-hari pertama di tempat mana pun.') },
      { id: 'dampak', title: 'Mana yang perlu dijawab duluan', body:
        p('Tidak semua kebingungan layak dikejar hari ini. Letakkan tiap baris di peta berikut.') +
        quad('Yang ditanyakan lebih dulu', 'Kotak yang disorot berisi pertanyaan untuk besok pagi.',
          ['Jarang muncul', 'Muncul tiap hari'], ['Menghentikan kerjamu', 'Hanya mengganggu'],
          [['Tanya saat terjadi', 'Misalnya cara meminta akses ke server uji.'], ['Tanya besok pagi', 'Misalnya letak berkas yang selalu kamu cari.'],
           ['Biarkan dulu', 'Misalnya asal-usul nama ruang rapat.'], ['Masukkan daftar sore', 'Misalnya singkatan yang sering lewat.']], 1) +
        p('Banyak orang mendapati bahwa hal yang paling mereka pikirkan berada di kotak kiri bawah, sementara yang menghentikan pekerjaannya setiap hari belum pernah ditanyakan sekali pun. Biasanya karena yang terakhir itu terasa memalukan.') +
        p('Perhatikan pula baris yang berpindah kotak seiring waktu. Letak berkas yang dulu hanya mengganggu bisa menjadi penghenti begitu kamu dipercaya menangani laporan pelanggan. Karena itu peta ini layak digambar ulang setiap dua atau tiga pekan selama kamu masih merasa baru.') },
      { id: 'balik', title: 'Kalau kamu sudah lama di sana', body:
        p('Lakukan latihan yang sama dengan arah terbalik. Apa yang dulu membuatmu bingung dan sekarang tidak pernah kamu pikirkan lagi? Masihkah hal itu menunggu orang baru berikutnya?') +
        ol('Ingat satu kebingungan dari hari-hari pertamamu.',
          'Periksa apakah panduan tim sudah menjelaskannya.',
          'Kalau belum, tambahkan dua kalimat. Tulis dengan kata yang kamu butuhkan waktu itu.') +
        p('Kamu mungkin kesulitan mengingat. Itu normal, dan sekaligus menunjukkan mengapa catatan orang baru begitu berharga. Kalau di timmu ada seseorang yang belum genap sebulan, tanyakan kepadanya: “Apa yang paling aneh di sini?” Lalu dengarkan tanpa membela diri.') },
      { id: 'langkah', title: 'Satu langkah untuk besok', body:
        p('Pilih satu baris saja dari kotak “tanya besok pagi”. Tulis pertanyaannya malam ini supaya besok kamu tinggal mengirimnya. Sebut apa yang kamu lihat, dugaanmu, dan bagian mana yang belum jelas.',
          'Setelah terjawab, coret barisnya dan perhatikan berapa lama percakapannya. Kemungkinan besar lebih singkat daripada waktu yang kamu habiskan untuk menghindarinya. Simpan kesan itu, karena ia akan memudahkan pertanyaan berikutnya.',
          'Dan soal mesin kopi tadi: tekan saja tombol paling besar. Kalau gagal, kamu punya alasan yang bagus untuk berkenalan dengan orang di belakangmu.') },
    ],
  },
];
