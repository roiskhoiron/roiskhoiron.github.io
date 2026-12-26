import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, quad, dots, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w08-01-masih-jalan-di-rapat-pagi',
    title: '“Masih Jalan” dan Tanggal yang Tidak Lagi Kamu Percaya',
    excerpt: 'Jawabanmu di rapat pagi jujur, tetapi seisi ruangan pulang dengan keyakinan yang salah. Pahami kenapa itu terjadi dan cara memperbaikinya hari itu juga.',
    tags: ['Komunikasi', 'Kerja tim'],
    lead: 'Rapat selesai dalam sembilan menit. Semua orang kembali ke meja sambil percaya pada hari Jumat, kecuali kamu, satu-satunya orang yang memegang pekerjaannya.',
    sections: [
      { id: 'rapat', title: 'Satu ruangan, dua versi hari Jumat', body:
        p('Kamu mengerjakan aplikasi katering kantor. Fitur yang dijanjikan selesai Jumat adalah alamat ganda, supaya satu perusahaan bisa memesan makan siang untuk beberapa gedung sekaligus. Kedengarannya seperti menambah satu kolom.',
          'Selasa sore kamu membuka kodenya lebih dalam. Ternyata seluruh aplikasi menganggap satu perusahaan hanya punya satu alamat. Anggapan itu tertanam di layar pesanan, di label kotak makan, sampai di urutan rute kurir. Pekerjaan yang kamu bayangkan dua hari sekarang terlihat seperti lebih dari seminggu.',
          'Rabu pagi, giliranmu bicara. “Alamat ganda gimana?” Kamu melihat wajah-wajah yang memegang kopi dan menunggu giliran lewat. “Masih jalan,” katamu. Ada yang mencatat, lalu rapat berpindah ke orang berikutnya.',
          'Sejak detik itu ada dua versi hari Jumat. Satu di catatan orang, dan satu lagi di kepalamu.') },
      { id: 'jujur', title: 'Kenapa jawaban yang jujur bisa menyesatkan', body:
        p('Kamu tidak berbohong. Pekerjaannya memang masih jalan. Tetapi pendengar jarang menyimpan kalimat persis seperti yang diucapkan. Mereka menyimpan kesimpulannya.',
          'Dalam rapat singkat, orang memakai aturan tak tertulis: hal yang penting pasti disebut. Karena kamu tidak menyebut masalah, mereka menyimpulkan tidak ada masalah. Kesimpulan itu wajar, bahkan sopan, sebab mereka percaya kamu akan bicara kalau ada yang berubah.') +
        iceberg('Dua kata di rapat pagi', 'Pendengar hanya bisa merencanakan harinya dari bagian yang terlihat.', '“Masih jalan”',
          'Anggapan satu alamat ada di seluruh aplikasi', 'Label dan rute ikut berubah', 'Perkiraan barumu lebih dari seminggu', 'Kamu sudah tidak percaya hari Jumat') +
        p('Jadi ukurannya perlu digeser. Selain bertanya “apakah kalimatku benar?”, tanyakan juga ' + b('“apa yang akan mereka percaya setelah mendengarnya?”') + ' Pertanyaan kedua lebih sulit dijawab sambil lalu, dan justru itu gunanya.') },
      { id: 'tertahan', title: 'Yang membuat kalimatnya tertahan', body:
        p('Biasanya kalimat jujurnya sudah siap di ujung lidah. Ia kalah oleh hal-hal yang sangat manusiawi:') +
        ul(b('Irama ruangan.') + ' Semua orang menjawab satu kalimat. Membawa kabar rumit terasa seperti menghentikan antrean.',
          b('Angka yang belum matang.') + ' Kamu tahu Jumat tidak mungkin, tetapi belum tahu tanggal penggantinya.',
          b('Harapan kecil.') + ' Mungkin sore ini ada jalan pintas, lalu kabar buruknya tidak perlu keluar.',
          b('Rasa malu.') + ' Kamulah yang dulu menyebut Jumat.') +
        p('Tidak ada niat jahat dalam daftar itu. Sayangnya, orang yang menyusun jadwal dari jawabanmu tidak akan merasakan niat baiknya. Mereka hanya merasakan akibatnya.') },
      { id: 'pisah', title: 'Kalimat yang muat dalam rapat singkat', body:
        p('Kabar yang jujur tidak harus panjang. Kamu cukup memberi tahu dua hal: tanggalnya goyah, dan kapan pembahasannya dilanjutkan. Rapat tetap selesai cepat, dan ruangan tidak lagi memegang keyakinan yang salah.') +
        vs('Jawaban yang sama pendeknya', 'Terdengar aman', 'Memberi tahu',
          ['“Masih jalan.”', '“Jalan, tapi Jumat sudah tidak masuk akal.”'],
          ['“Tinggal sedikit lagi.”', '“Layar selesai, label dan rute belum disentuh.”'],
          ['“Ada kendala teknis.”', '“Pekerjaannya lebih besar dari dugaan. Habis ini kujelaskan.”'],
          ['“Nanti kukabari.”', '“Perkiraan barunya kukirim sebelum jam dua.”']) +
        p('Perhatikan bahwa kolom kanan tidak memuat penjelasan soal basis data. Rincian semacam itu berguna bagi satu atau dua orang, dan mereka bisa mendengarnya setelah rapat.') },
      { id: 'terlanjur', title: 'Kalau kamu sudah telanjur bilang aman', body:
        p('Pintunya belum tertutup saat rapat bubar. Semakin dekat koreksimu dengan jawaban semula, semakin sedikit rencana yang sempat dibangun di atasnya. Datangi orang yang mencatat tadi, atau kirim pesan sebelum jam makan siang.') +
        quote('“Tadi aku bilang masih jalan, dan itu kurang lengkap. Fitur alamat ganda hampir pasti tidak selesai Jumat. Tanggal barunya sedang kuhitung, sore ini kukirim. Tolong jangan dijanjikan ke pelanggan dulu ya.”') +
        p('Pesan itu mengakui kekurangan jawaban pagi tanpa drama. Kalimat penutupnya juga penting, karena menahan orang lain menyebarkan tanggal yang sudah usang.') },
      { id: 'batas', title: 'Kapan “masih jalan” sudah cukup', body:
        p('Kalimat ini tetap punya tempat. Kalau kamu masih percaya pada tanggalnya dan tidak ada temuan baru, “masih jalan, Jumat aman” adalah kabar yang lengkap. Rapat pagi memang tidak dirancang untuk membahas setiap berkas yang berubah.',
          'Keraguan kecil juga wajar. Hampir semua pekerjaan membawa sedikit ketidakpastian, dan melaporkan setiap rasa waswas hanya membuat orang lelah. Batasnya adalah keyakinanmu sendiri. Bayangkan seseorang memintamu bertaruh uang makan sebulan untuk tanggal itu. Kalau kamu langsung mencari alasan untuk menolak, ruangan itu berhak tahu.',
          'Besok pagi, sebelum giliranmu tiba, ajukan pertanyaan taruhan itu di dalam hati. Jawabannya menentukan apakah dua kata cukup atau kamu berutang satu kalimat lagi.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w08-02-giliranmu-tiba-kabarnya-belum-siap',
    title: 'Giliranmu Bicara Tiba, Kabar Buruknya Belum Siap',
    excerpt: 'Namamu dipanggil di rapat dan kamu tahu pekerjaannya akan terlambat. Kenali tanda-tandanya, lalu pakai sepuluh menit setelahnya untuk meluruskan.',
    tags: ['Komunikasi', 'Rapat'],
    lead: 'Mikrofonmu menyala, sebelas kotak wajah menunggu, dan di tab sebelah ada daftar pekerjaan yang sejak kemarin tidak berkurang satu baris pun.',
    sections: [
      { id: 'momen', title: 'Momennya hanya beberapa detik', body:
        p('Rapat daring untuk aplikasi antrean klinik. Kamu bertugas membuat pasien bisa pindah jadwal sendiri. Kemarin sore kamu menemukan bahwa jadwal dokter disimpan terpisah di tiap cabang, sehingga pindah jadwal antarcabang tidak bisa memakai cara yang kamu rencanakan.',
          'Kamu belum menceritakannya kepada siapa pun. Rencanamu, nanti setelah jelas. Lalu namamu dipanggil.') +
        chat('Percakapan yang terlihat baik-baik saja', 'Tidak ada yang berbohong di sini. Tetap saja ada satu orang yang pulang dengan informasi keliru.',
          { who: 'Manajer produk', text: 'Pindah jadwal gimana progresnya?' },
          { who: 'Kamu', text: 'Masih jalan.', me: true },
          { who: 'Manajer produk', text: 'Sip. Berarti brosur cabang bisa dicetak ya.' },
          { who: 'Kamu', text: '…', me: true }) +
        p('Baris terakhir itulah titik baliknya. Ada jeda pendek ketika kamu masih bisa menyela dengan ringan. Setelah rapat pindah topik, menyela terasa jauh lebih berat.') },
      { id: 'tanda', title: 'Tanda bahwa kamu sedang menghindar', body:
        p('Tubuh dan pilihan katamu biasanya tahu lebih dulu daripada kamu. Coba perhatikan apakah hal-hal ini muncul:') +
        ul('Kamu menyiapkan kalimat sejak dua giliran sebelumnya, dan kalimat itu makin lama makin pendek.',
          'Kamu memilih kata yang tidak bisa disalahkan, seperti “progres”, “lanjut”, atau “lagi dirapikan”.',
          'Kamu menyebut bagian yang sudah selesai dengan rinci, lalu melewati sisanya dengan cepat.',
          'Kamu lega ketika tidak ada pertanyaan susulan.') +
        p('Tanda terakhir paling jujur. Kalau pekerjaanmu benar-benar aman, pertanyaan susulan tidak akan terasa mengancam. Rasa lega berarti ada sesuatu yang baru saja lolos.') },
      { id: 'terjadi', title: 'Apa yang sebenarnya sedang terjadi', body:
        p('Di kepalamu, ada dua pilihan: diam, atau membuka masalah besar di depan sebelas orang. Pilihan kedua tampak berlebihan, jadi diam menang.',
          'Padahal ada pilihan di tengah yang sering tidak terlihat karena waktunya mepet. Kamu boleh membuka pintunya saja, lalu mengajak pembahasannya keluar dari rapat. “Tanggalnya ragu, habis ini aku butuh lima menit denganmu.” Itu dua belas kata lebih sedikit dan tidak menghentikan siapa pun.',
          'Kamu juga mungkin mengira orang akan menuntut penjelasan lengkap saat itu juga. Dalam rapat singkat, sebagian besar peserta malah berterima kasih kalau pembahasannya dipindahkan. Mereka juga ingin selesai.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah rapat bubar', body:
        p('Anggap kamu sudah menjawab “masih jalan”. Inilah waktu termurah untuk meluruskannya, karena brosur tadi belum dikirim ke percetakan.') +
        story('Dari kalimat tertahan ke kabar yang keluar', 'Pembagian menitnya contoh. Pesannya boleh keluar sebelum semua angkamu rapi.',
          { at: 'Menit 0–2', title: 'Tulis satu fakta', text: '“Jadwal tiap cabang terpisah, pindah antarcabang belum bisa.”' },
          { at: 'Menit 2–4', title: 'Tandai yang terkena', text: 'Dari rapat tadi kamu tahu satu hal: brosur akan dicetak.', tag: 'paling mendesak' },
          { at: 'Menit 4–5', title: 'Minta waktu singkat', text: '“Ada yang perlu kuluruskan soal pindah jadwal. Bisa sekarang?”' },
          { at: 'Menit 5–9', title: 'Sampaikan', text: 'Sebut apa yang goyah, lalu minta brosurnya ditahan.', mood: 'up' },
          { at: 'Menit 10', title: 'Tulis di grup', text: 'Satu kalimat ringkas supaya peserta rapat memegang versi yang sama.', mood: 'up' }) +
        p('Langkah terakhir mudah terlupa. Rapatnya didengar sebelas orang, sedangkan koreksimu baru didengar satu orang. Tanpa pesan di grup, sepuluh orang lainnya tetap memegang jawaban pagi.') },
      { id: 'sulit', title: 'Kalau yang dihadapi mudah marah', body:
        p('Ada ruangan yang memang tidak ramah pada kabar buruk. Di tempat seperti itu, bicara empat mata lebih dulu adalah pilihan yang masuk akal. Tunjukkan bahwa kamu datang supaya keputusan masih bisa diambil, misalnya dengan menyebut brosur yang belum dicetak.',
          'Yang sebaiknya dihindari adalah menunggu suasana hati yang tepat. Suasana hati tidak punya jadwal, percetakan punya.',
          'Kalau setiap kabar jujur dibalas dengan hukuman, masalahnya sudah lebih besar daripada satu rapat dan layak dibicarakan sebagai masalah tim. Sementara itu, simpan kabarmu secara tertulis. Catatan bertanggal melindungimu sekaligus membantu orang yang membacanya belakangan.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w08-03-status-pekerjaan-status-tanggal',
    title: 'Status Pekerjaan dan Status Tanggal Itu Dua Kabar',
    excerpt: 'Pekerjaan bisa maju setiap hari sementara tanggalnya makin mustahil. Pelajari cara memisahkan dua kabar ini supaya orang lain bisa mengambil keputusan.',
    tags: ['Komunikasi', 'Estimasi'],
    lead: 'Aplikasi peta di ponselmu tidak pernah menjawab “masih jalan”. Ia menyebut jam tiba, lalu mengubah angka itu begitu jalannya macet.',
    sections: [
      { id: 'dua', title: 'Dua pertanyaan dalam satu kalimat', body:
        p('Ketika seseorang bertanya “gimana progresnya?”, ada dua hal yang bisa kamu jawab. ' + b('Status pekerjaan') + ' menceritakan apa yang sudah dan belum dikerjakan. ' + b('Status tanggal') + ' menceritakan apakah janji waktunya masih bisa dipegang.',
          'Orang yang mengerjakan cenderung menjawab yang pertama, karena itulah yang ia lihat sepanjang hari. Orang yang menunggu lebih sering membutuhkan yang kedua, karena itulah yang ia pakai untuk memesan ruangan, menjadwalkan pelatihan, atau membalas pelanggan.',
          'Keduanya bisa bergerak ke arah berlawanan. Kamu bisa menyelesaikan tiga tugas dalam sehari dan pada hari yang sama menemukan lima tugas baru. Pekerjaannya maju, tanggalnya mundur.') },
      { id: 'peta', title: 'Empat keadaan yang mungkin', body:
        quad('Pekerjaan dan tanggal di satu peta', 'Kotak yang disorot paling mudah luput, sebab kesibukannya tampak meyakinkan.',
          ['Tanggal dipercaya', 'Tanggal diragukan'], ['Pekerjaan bergerak', 'Pekerjaan berhenti'],
          [['Tenang', 'Cukup sebut “sesuai tanggal”'], ['Sibuk tapi mundur', 'Banyak selesai, sisanya membesar'], ['Sengaja ditunda', 'Menunggu giliran, waktunya masih cukup'], ['Macet', 'Terlihat jelas, biasanya cepat dibahas']], 1) +
        p('Kotak kanan bawah jarang menipu siapa pun. Kalau pekerjaan berhenti total, orang akan bertanya. Kotak kanan atas lebih licin. Ada kode baru setiap hari, ada tangkapan layar yang dibagikan, dan semua tanda kesibukan itu membuat orang menganggap tanggalnya ikut sehat.') },
      { id: 'persen', title: 'Kenapa persen tidak menolong', body:
        p('Banyak tim mencoba menggabungkan dua kabar itu menjadi satu angka, misalnya “sudah 80 persen”. Angka itu terdengar tepat, padahal dasarnya sering berupa perasaan.',
          'Persen mengandaikan kamu tahu ukuran keseluruhannya. Pada pekerjaan yang masih menyimpan bagian yang belum pernah dicoba, ukuran keseluruhan justru hal yang paling tidak pasti. Delapan puluh persen dari daftar yang kamu ketahui bisa jadi separuh dari daftar yang sebenarnya.',
          'Lebih aman menyebut sisanya dengan kata benda, lalu menyebut keyakinanmu pada tanggal secara terpisah. Bandingkan:') +
        table(['Kalimat', 'Yang bisa diputuskan pendengar'],
          ['“Sudah 80 persen.”', 'Hampir tidak ada. Ia harus menebak sisanya.'],
          ['“Tinggal cetak rapor dan impor nilai lama.”', 'Tahu apa yang belum, belum tahu waktunya.'],
          ['“Tinggal dua itu. Impor belum pernah dicoba, jadi Senin masih ragu.”', 'Bisa menahan pengumuman atau menyiapkan cadangan.']) },
      { id: 'domain', title: 'Dapur restoran sudah lama paham', body:
        p('Seorang pelayan bertanya ke dapur tentang pesanan meja tujuh. Jawaban “sedang dimasak” adalah status pekerjaan. Jawaban “sepuluh menit lagi” adalah status tanggal. Dengan jawaban kedua, pelayan bisa menawarkan minuman, membawa makanan pembuka, atau meminta maaf lebih dulu.',
          'Dengan jawaban pertama, ia hanya bisa kembali ke meja dan mengulang kalimat yang sama kepada tamu yang semakin lapar. Pelayan itu tidak kekurangan informasi tentang masakannya. Ia kekurangan informasi yang bisa dipakai.',
          'Bandara bekerja dengan cara serupa. Penumpang jarang perlu tahu bagian mana dari pesawat yang diperiksa. Mereka perlu tahu apakah masih sempat makan sebelum naik.') },
      { id: 'retak', title: 'Di mana pemisahan ini kurang berguna', body:
        p('Ada pekerjaan yang belum pantas punya tanggal. Kalau kamu sedang mencari penyebab data ganda yang muncul acak, memaksakan status tanggal hanya menghasilkan tebakan. Untuk pekerjaan semacam itu, janjikan batas pencarian: “Aku cari sampai besok sore, lalu kita putuskan mau lanjut atau ganti cara.”',
          'Sesama pengembang yang akan melanjutkan kodemu juga lebih membutuhkan status pekerjaan. Ia ingin tahu cabang mana yang sudah digabung dan uji mana yang gagal. Memberinya tanggal saja tidak membuatnya bisa mulai bekerja.',
          'Jadi pilihannya bergantung pada pendengar. Kebiasaan yang bisa kamu pegang: sebelum menjawab, tebak dulu keputusan apa yang akan ia ambil dari jawabanmu.') },
      { id: 'pakai', title: 'Memakainya mulai laporan berikutnya', body:
        p('Kalau timmu menulis laporan harian, tambahkan satu kolom terpisah untuk keyakinan pada tanggal. Jangan gabungkan dengan kolom progres. Dua kolom yang terpisah memaksa orang berpikir dua kali.',
          'Dalam obrolan, cukup tambahkan satu anak kalimat: “dan tanggalnya…”. Begitu kamu memulainya, kamu harus menyelesaikannya. Di situlah biasanya keraguan yang tadinya hanya kamu simpan akhirnya mendapat tempat untuk keluar.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w08-04-kalau-penting-pasti-ditanya',
    title: 'Mitos: Kalau Memang Penting, Mereka Pasti Bertanya',
    excerpt: 'Tidak ada yang bertanya, berarti semuanya aman? Orang hanya bisa bertanya tentang hal yang mereka tahu ada. Ini cara berhenti menunggu ditanya.',
    tags: ['Komunikasi', 'Tanggung jawab'],
    lead: 'Tiga hari kamu menunggu seseorang bertanya lebih jauh. Tiga hari pula mereka mengira tidak ada yang perlu ditanyakan. Dua pihak sama-sama sopan, dan tanggalnya tetap runtuh.',
    sections: [
      { id: 'terasa', title: 'Kenapa mitos ini nyaman dipercaya', body:
        p('Bayangkan kamu mengerjakan sistem peminjaman untuk perpustakaan kota. Perhitungan denda ternyata bermasalah karena hari libur tidak ikut dihitung, dan memperbaikinya butuh beberapa hari tambahan. Kamu menulis di laporan harian: “denda, masih dikerjakan”. Tidak ada balasan.',
          'Ketiadaan balasan itu mudah dibaca sebagai izin. Mereka sudah membaca, tidak protes, berarti tidak masalah. Lagi pula mereka orang dewasa dan sibuk. Kalau urusannya penting, tentu mereka akan bertanya.',
          'Ada bagian yang benar di sana. Orang memang bertanya tentang hal yang mereka anggap penting. Celahnya terletak pada syarat yang tidak disebut: mereka harus tahu dulu bahwa ada sesuatu di sana.') },
      { id: 'pandang', title: 'Pandangan dari kursi mereka', body:
        p('Kepala perpustakaan menerima laporan dari banyak orang. Di antara baris-baris itu ada kalimatmu yang bentuknya sama persis dengan kemarin. Tidak ada kata yang memanggil perhatian. Ia melanjutkan membaca.') +
        vs('Satu laporan, dua bacaan', 'Yang kamu maksud', 'Yang mereka baca',
          ['“Masih dikerjakan” sebagai isyarat halus', 'Sesuai rencana'],
          ['Tidak kusebut selesai kapan', 'Tanggalnya tidak berubah'],
          ['Tidak ada yang bertanya, jadi boleh', 'Tidak ada kabar, jadi aman'],
          ['Aku sudah melapor', 'Tidak ada yang perlu kulakukan']) +
        p('Kedua kolom masuk akal bila dibaca sendiri-sendiri. Masalahnya baru terlihat ketika keduanya dijajarkan, dan sayangnya hanya kamu yang memegang kedua kolom itu.') },
      { id: 'biaya', title: 'Siapa yang membayar kesalahpahaman ini', body:
        p('Selama kamu menunggu ditanya, petugas perpustakaan sudah dijadwalkan ikut pelatihan sistem baru. Spanduk pembukaan sudah menyebut tanggal. Buku besar yang lama akan ditutup akhir pekan itu.',
          'Ketika kabarnya akhirnya keluar, reaksi yang muncul biasanya “kenapa tidak bilang?”. Jawaban “tidak ada yang tanya” mungkin benar menurut catatan, tetapi terdengar seperti melempar kesalahan. Percakapan pun berbelok dari denda ke soal kejujuran, dan itu jauh lebih mahal untuk diperbaiki.',
          'Ada biaya lain yang lebih pelan. Orang yang pernah terkejut akan mulai menanyakan semuanya. Kamu yang tadinya ingin menghindari satu percakapan canggung sekarang mendapat pemeriksaan setiap pagi.') },
      { id: 'ganti', title: 'Yang memegang informasi, dialah yang bicara', body:
        p('Keyakinan pengganti yang lebih sehat: kewajiban memulai ada pada orang yang ' + b('melihat perubahannya lebih dulu') + '. Dalam pekerjaan teknis, orang itu hampir selalu kamu. Tidak ada orang lain yang membuka kode denda sore itu.',
          'Supaya pesannya benar-benar terbaca sebagai kabar, buat bentuknya berbeda dari laporan rutin. Ada tiga penanda yang bisa kamu pakai:') +
        anatomy('Pesan yang tidak bisa disangka rutin', 'Setiap potongan menutup satu celah salah baca.',
          ['Perlu perhatian:', 'Membedakan pesan ini dari laporan harian lain yang bentuknya mirip.'],
          ['denda hari libur salah hitung, pembukaan Sabtu berisiko.', 'Menyebut tanggal yang terancam, sehingga pembaca tahu kenapa ia harus peduli.'],
          ['Pelatihan petugas mungkin perlu digeser. Bisa bicara hari ini?', 'Menunjuk keputusan yang ada di tangannya dan meminta jawaban.']) +
        p('Kalau pesan semacam itu tidak dibalas sampai sore, telepon atau datangi orangnya. Untuk kabar yang mengubah rencana, “sudah kukirim” belum berarti “sudah diketahui”.') },
      { id: 'benar', title: 'Saat mitos ini ternyata ada benarnya', body:
        p('Untuk rincian yang tidak mengubah keputusan siapa pun, menunggu ditanya memang pilihan yang baik. Kepala perpustakaan tidak perlu tahu kamu mengganti nama fungsi atau memindahkan perhitungan ke berkas lain. Bila ia penasaran, ia akan bertanya, dan kamu tinggal menjelaskan.',
          'Di tim yang punya kebiasaan memeriksa bersama, pertanyaan juga lebih bisa diandalkan. Misalnya setiap pekerjaan yang lewat tiga hari otomatis dibahas. Di sana ada mekanisme yang bertanya, jadi kamu tidak bergantung pada firasat seseorang.',
          'Di luar dua keadaan itu, coba uji dengan satu kalimat: “Kalau mereka tahu yang kutahu sekarang, apakah mereka akan bertanya?” Jika jawabannya ya, pertanyaannya sudah ada. Yang belum ada hanya informasinya, dan itu bagianmu.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w08-05-aman-ragu-mundur',
    title: 'Aman, Ragu, Mundur: Satu Kata Penutup Laporanmu',
    excerpt: 'Tutup setiap laporan dengan satu dari tiga kata yang menilai tanggalnya. Ikuti contoh lengkap satu minggu, beserta aturan supaya katanya tetap jujur.',
    tags: ['Rapat', 'Kebiasaan kerja'],
    lead: 'Menambah satu kata di ujung laporan hanya butuh satu detik. Memilih kata yang mana memaksamu melakukan hal yang sering terlewat: memeriksa apakah kamu masih percaya.',
    sections: [
      { id: 'tiga', title: 'Arti ketiga katanya', body:
        p('Cara ini bekerja karena pilihannya sedikit dan artinya disepakati. Kamu melaporkan pekerjaan seperti biasa, lalu menutupnya dengan satu kata tentang tanggal.') +
        table(['Kata', 'Artinya', 'Yang kamu tambahkan'],
          ['Aman', 'Aku masih percaya tanggalnya', 'Tidak ada'],
          ['Ragu', 'Ada satu hal yang bisa menggesernya', 'Sebut hal itu dalam satu kalimat'],
          ['Mundur', 'Tanggalnya sudah tidak masuk akal', 'Sebabnya, lalu lanjut bahas setelah rapat']) +
        p('Ketiganya menilai tanggal. Pekerjaan yang sulit boleh tetap “aman” bila waktunya cukup, dan pekerjaan yang gampang bisa “mundur” karena kamu baru bisa menyentuhnya pekan depan.') },
      { id: 'langkah', title: 'Langkah sebelum rapat', body:
        p('Jangan memilih katanya saat namamu sudah dipanggil. Di bawah tatapan orang, “aman” selalu terasa paling dekat. Pilih sebelumnya, selagi sendirian:') +
        ol('Buka daftar sisa pekerjaan, jangan mengandalkan ingatan.',
          'Cari bagian yang belum pernah kamu coba. Tanyakan apa yang terjadi bila bagian itu memakan waktu dua kali lipat.',
          'Kalau tanggalnya tetap terkejar, katanya “aman”. Kalau bergantung pada satu hal, “ragu”. Kalau tidak terkejar bahkan saat semuanya lancar, “mundur”.',
          'Tulis kata itu di catatanmu beserta satu kalimat sebabnya.') +
        p('Dengan kata yang sudah tertulis, rapat tinggal membacakan. Kamu tidak perlu berunding dengan rasa sungkan di depan umum.') },
      { id: 'contoh', title: 'Satu minggu di aplikasi koperasi', body:
        p('Misalkan kamu membuat fitur simulasi pinjaman untuk koperasi karyawan, dengan target Jumat. Anggota memasukkan jumlah pinjaman, lalu melihat angsuran per bulan. Begini laporannya dari hari ke hari.') +
        story('Kata penutup yang ikut bergerak', 'Contoh rekaan. Katanya berubah mengikuti temuan, dan setiap perubahan membawa satu sebab.',
          { at: 'Senin', title: 'Aman', text: '“Layar simulasi mulai dikerjakan.”' },
          { at: 'Selasa', title: 'Ragu', text: '“Aturan pembulatan angsuran belum ada yang tahu pasti. Aku tanya bendahara siang ini.”', tag: 'satu sebab' },
          { at: 'Rabu', title: 'Mundur', text: '“Bunganya dihitung berbeda untuk anggota lama. Jumat tidak terkejar.”', mood: 'down' },
          { at: 'Rabu siang', title: 'Dibahas berdua', text: 'Disepakati tanggal baru, Selasa.' },
          { at: 'Kamis', title: 'Aman', text: '“Dua cara hitung sudah cocok dengan buku bendahara, Selasa aman.”', mood: 'up' }) +
        p('Hari Selasa adalah bagian terpenting. Kata “ragu” muncul sebelum ada kepastian, sehingga kabar hari Rabu tidak mengagetkan siapa pun. Bendahara juga sudah tahu pertanyaannya akan datang.',
          'Setelah tanggalnya diperbarui, kata penutupnya mulai lagi dari nol. “Aman” pada hari Kamis berarti aman terhadap Selasa. Sebut tanggalnya saat baru berubah supaya semua orang memakai patokan yang sama.') },
      { id: 'jaga', title: 'Aturan supaya katanya tidak kehilangan arti', body:
        p('Alat sesederhana ini cepat rusak kalau dipakai sembarangan. Tiga kesepakatan ini menjaganya:') +
        ul(b('“Ragu” wajib punya sebab.') + ' Tanpa sebab, kata itu berubah menjadi pelindung diri yang diucapkan semua orang setiap hari.',
          b('Tiga kali “ragu” dengan sebab yang sama berarti “mundur”.') + ' Keraguan yang tidak bergerak perlu dibicarakan, jangan dibiarkan menginap terus.',
          b('Kata apa pun tidak dihukum di dalam rapat.') + ' Satu dengusan kesal sudah cukup untuk membuat semua laporan besok menjadi “aman”.') +
        p('Aturan ketiga terutama berlaku untuk orang yang memimpin rapat. Balasan terbaik untuk “mundur” cukup pendek: “Oke, habis ini kita bahas.”') },
      { id: 'mulai', title: 'Memulainya sendirian', body:
        p('Kamu tidak harus menunggu timmu setuju. Ucapkan saja kata itu di ujung giliranmu selama beberapa hari. Bentuknya cukup alami sehingga tidak perlu diumumkan sebagai metode baru.') +
        checks('Sebelum giliranmu besok pagi',
          'Aku sudah membuka daftar sisa pekerjaan.',
          'Aku tahu bagian mana yang belum pernah kucoba.',
          'Kata penutupku sudah tertulis: aman, ragu, atau mundur.',
          'Kalau bukan “aman”, sebabnya muat dalam satu kalimat.',
          'Aku tahu siapa yang perlu kuajak bicara setelah rapat.') +
        p('Untuk pekerjaan yang tidak punya tanggal, lewati saja langkah ini. Memaksakan kata “aman” pada pekerjaan tanpa janji waktu hanya menambah bunyi. Sebaliknya, bila kamu memegang tiga pekerjaan sekaligus, beri kata untuk masing-masing. Satu kata untuk semuanya akan menyembunyikan yang paling sakit.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w08-06-kalimat-yang-kamu-tahan',
    title: 'Membaca Ulang Kalimat yang Pernah Kamu Tahan',
    excerpt: 'Ingat saat kamu menjawab “aman” padahal ragu? Lima pertanyaan ini membantu menemukan apa yang menahanmu, karena tiap penyebab butuh obat berbeda.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Ambil satu kejadian nyata, yang agak memalukan pun boleh. Kamu tidak perlu menceritakannya kepada siapa pun. Kamu hanya perlu jujur selama sepuluh menit.',
    sections: [
      { id: 'pilih', title: 'Pilih satu kejadian, jangan kebiasaan', body:
        p('Kalau kamu bertanya pada diri sendiri “apakah aku orang yang terbuka?”, jawabannya hampir selalu ya. Pertanyaan umum mengundang gambaran diri yang ideal. Kejadian tertentu lebih sulit dipoles.',
          'Jadi cari satu saja. Mungkin rapat soal situs pendaftaran seminar kampus, mungkin obrolan singkat di lift tentang laporan yang belum selesai. Ingat siapa yang bertanya, di mana, dan kata apa yang kamu ucapkan. Tulis jawabanmu waktu itu persis seperti aslinya.',
          'Di bawahnya, tulis kalimat yang sebenarnya ingin kamu katakan. Jarak antara dua kalimat itulah bahan untuk pertanyaan berikutnya.') },
      { id: 'menahan', title: 'Apa yang paling kuat menahanmu?', body:
        p('Beri nilai nol sampai lima pada setiap penahan. Contoh di bawah ini hanya cara mengisinya. Milikmu bisa sangat berbeda.') +
        dots('Contoh pengisian untuk satu kejadian', 'Nilai ini perasaanmu sendiri, dipakai untuk membandingkan antarpenyebab.',
          ['Takut dinilai', 4, 'Aku yang dulu mengusulkan tanggalnya.'],
          ['Belum yakin', 3, 'Aku belum punya angka pengganti.'],
          ['Suasana ruangan', 5, 'Semua orang ingin rapatnya cepat selesai.'],
          ['Tidak tahu itu penting', 1, 'Aku tahu ada yang menunggu.'],
          ['Pernah dimarahi', 0, 'Belum pernah di tim ini.']) +
        p('Lihat nilai tertingginya. Banyak orang langsung menyalahkan rasa takut, lalu menemukan bahwa penyebab terbesarnya cuma format rapat yang terburu-buru. Itu kabar baik, karena format jauh lebih mudah diubah daripada keberanian.') },
      { id: 'arti', title: 'Arti jawabanmu dan apa yang bisa dicoba', body:
        table(['Penahan terkuat', 'Yang mungkin ia tunjukkan', 'Percobaan kecil'],
          ['Takut dinilai', 'Kamu menganggap perkiraan sebagai ujian diri', 'Sebut temuan barunya dulu, baru dirimu'],
          ['Belum yakin', 'Kamu mengira hanya kepastian yang boleh dibagikan', 'Ucapkan “ragu” beserta jam kabar berikutnya'],
          ['Suasana ruangan', 'Tempatnya kurang cocok untuk kabar rumit', 'Kirim pesan sepuluh menit sebelum rapat'],
          ['Tidak tahu itu penting', 'Kamu belum kenal siapa yang memakai hasilnya', 'Tanyakan siapa penerima pertamanya'],
          ['Pernah dimarahi', 'Diam adalah pelajaran yang masuk akal', 'Mulai dari satu orang yang aman diajak bicara']) +
        p('Baris terakhir perlu dibaca dengan lembut. Kalau kamu diam karena pernah dihukum saat jujur, itu bentuk perlindungan diri. Kamu tetap bisa mencari jalan yang lebih aman, tetapi jangan menambahinya dengan menyalahkan diri.') },
      { id: 'setelah', title: 'Apa yang terjadi setelahnya?', body:
        p('Lanjutkan kejadian tadi sampai selesai. Tiga pertanyaan ini membantu melihat bagian yang biasanya sudah kabur:') +
        ul(b('Siapa yang bertindak berdasarkan jawabanmu?') + ' Kalau kamu tidak ingat satu nama pun, mungkin selama ini kamu mengira jawabanmu berhenti di ruangan itu.',
          b('Kapan kebenarannya keluar, dan lewat siapa?') + ' Kabar yang keluar dari mulutmu sendiri dan kabar yang ditemukan orang lain meninggalkan kesan yang jauh berbeda.',
          b('Seberapa buruk reaksinya dibandingkan bayanganmu?') + ' Tulis keduanya berdampingan. Selisihnya berguna sebagai bekal untuk kejadian berikutnya.') +
        p('Bisa jadi ceritamu berakhir baik. Pekerjaannya terkejar dan tidak ada yang tahu. Catat juga itu, lalu tanyakan apakah kamu akan menyarankan cara yang sama kepada teman satu timmu. Kalau ragu menyarankannya, kamu sudah tahu bahwa akhir yang baik itu sebagian karena untung.') },
      { id: 'posisi', title: 'Sekarang tukar tempat duduknya', body:
        p('Ingat juga saat kamu menjadi pihak yang menunggu. Tukang yang bilang “besok beres” selama seminggu, atau toko yang menulis “diproses” sampai kamu lupa pernah memesan. Apa yang sebenarnya ingin kamu dengar dari mereka waktu itu?',
          'Hampir pasti kamu tidak mengharapkan kesempurnaan. Kamu ingin tahu apakah harus menunggu di rumah atau boleh pergi. Orang yang bertanya kepadamu di rapat biasanya menginginkan hal yang sama sederhananya.') },
      { id: 'langkah', title: 'Satu langkah untuk dibawa', body:
        p('Pilih satu percobaan dari tabel tadi, yang sesuai dengan penahan terkuatmu. Satu saja sudah cukup. Tulis di kertas kecil dalam bentuk “kalau… maka…”, karena bentuk itu mudah diingat saat jantungmu berdebar.') +
        quote('“Kalau aku mulai mencari kata yang tidak bisa disalahkan, maka aku menyebut tanggalnya.”') +
        p('Simpan catatan itu di tempat yang terlihat saat rapat. Setelah dipakai sekali, kembali ke halaman ini dan isi titik-titiknya lagi untuk kejadian baru. Bandingkan keduanya. Kemajuan di sini jarang terasa heroik. Biasanya bentuknya hanya satu kalimat yang keluar sehari lebih cepat daripada dulu.') },
    ],
  },
];
