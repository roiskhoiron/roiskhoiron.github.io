import { p, ul, ol, b, quote, table, vs, checks, story, chat, dots, receipt, anatomy, cycle, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w47-01-empat-puluh-balasan-tanpa-hasil',
    title: 'Empat Puluh Balasan dan Kode yang Tidak Bergerak',
    excerpt: 'Satu komentar review bisa tumbuh menjadi perdebatan tiga hari tanpa satu baris kode pun berubah. Begini utas memanjang, dan di mana ia bisa dihentikan.',
    tags: ['Code review', 'Komunikasi'],
    lead: 'Tidak ada yang berniat menulis empat puluh balasan. Setiap orang hanya menulis satu lagi, dan setiap kali rasanya masuk akal.',
    sections: [
      { id: 'mula', title: 'Bermula dari satu kalimat sopan', body:
        p('Bayangkan kamu membuat fitur memilih jam di aplikasi pemesanan salon. Begitu pelanggan menyentuh pukul dua siang, jam itu ditahan lima menit untuknya. Orang lain melihatnya penuh sampai ia selesai mengisi formulir atau waktunya habis.',
          'Seorang rekan membaca kodemu dan menulis: “Menurutku jamnya tidak perlu ditahan dulu.” Baginya, jam cukup diperiksa saat tombol Pesan ditekan. Siapa yang lebih dulu, dia yang dapat.',
          'Komentar itu wajar dan pantas dibahas. Kamu menjawab dengan empat paragraf supaya jelas. Ia membalas dengan lima, supaya lebih jelas lagi. Tiga hari kemudian utasnya memuat empat puluh balasan, sementara cabang kodenya masih sama persis dengan hari pertama.') +
        p('Kalau ada yang bertanya kabar fiturnya, kamu akan menjawab, “Masih didiskusikan.” Jawaban itu jujur, dan sekaligus menutupi bahwa diskusinya sudah berhenti bergerak sejak kemarin.') },
      { id: 'tumbuh', title: 'Bagaimana utas tumbuh', body:
        p('Utas panjang jarang disebabkan oleh orang yang sulit. Penyebabnya lebih sering bentuk medianya. Setiap balasan membuka dua atau tiga hal baru untuk dibantah, dan tidak ada tombol yang memaksa siapa pun memutuskan.') +
        story('Perjalanan satu utas', 'Jumlah balasan dan harinya contoh. Polanya yang perlu kamu kenali.',
          { at: 'Balasan 1', title: 'Pertanyaan tentang rancangan', text: 'Isinya jelas: jam ditahan atau tidak.' },
          { at: 'Balasan 6', title: 'Potongan kode muncul', text: 'Masing-masing membuktikan caranya bisa jalan.', tag: 'masih berguna', mood: 'up' },
          { at: 'Balasan 15', title: 'Pembaca lain pergi', text: 'Rekan setim berhenti mengikuti.', tag: 'titik belok', mood: 'down' },
          { at: 'Balasan 24', title: '“Seperti yang sudah kujelaskan”', text: 'Alasan lama diulang dengan nada baru.', mood: 'down' },
          { at: 'Balasan 40', title: 'Tidak ada yang tahu ujungnya', text: 'Kode belum berubah satu baris pun.', mood: 'down' }) +
        p('Perhatikan bahwa isi terbaiknya sudah keluar di sekitar balasan keenam. Kedua cara bisa dibuat, dan kedua orang sudah tahu itu. Setelahnya, utas hanya menambah panjang tanpa menambah bahan untuk memutuskan.') },
      { id: 'harga', title: 'Biaya yang tidak tampak di layar', body:
        p('Empat puluh balasan terasa seperti pekerjaan karena jarimu sibuk mengetik. Kalau dihitung, yang dibayar cukup banyak.') +
        receipt('Struk satu utas', 'Isinya gambaran untuk contoh salon tadi.', 'Tiga hari, nol keputusan',
          ['Fitur tertahan', 'tiga hari'],
          ['Pelanggan salon', 'belum mendapat apa pun'],
          ['Rekan lain', 'takut ikut berkomentar'],
          ['Konsentrasi berdua', 'terpotong setiap notifikasi'],
          ['Pembaca di masa depan', 'harus menggali sendiri hasilnya']) +
        p('Baris ketiga sering luput. Orang yang melihat review berubah menjadi adu paragraf akan lebih hati-hati memberi komentar berikutnya. Mereka memilih menulis “oke” agar aman, dan timmu kehilangan mata yang teliti.') },
      { id: 'macet', title: 'Kenapa kalian berhenti maju', body:
        p('Utas macet karena pertanyaannya sudah berganti tanpa ada yang mengumumkan. Awalnya kalian bertanya, “Bisakah jam diperiksa di akhir?” Itu soal teknis, dan jawabannya bisa ditulis.',
          'Belakangan pertanyaannya menjadi, “Mana yang lebih baik untuk salon?” Jawabannya bergantung pada kejadian di lapangan: seberapa sering dua orang berebut jam yang sama, dan seberapa sering orang batal di tengah jalan. Tidak seorang pun di utas itu mengetahuinya.',
          'Dua orang yang sama-sama belum tahu bisa berdebat tanpa batas, karena tidak ada kenyataan yang menghentikan mereka. Maka tanda macet yang paling jujur adalah ini: ' + b('balasan terbarumu tidak memuat fakta yang belum ada di balasan sebelumnya') + '.') +
        p('Ada satu lapis lagi. Semakin banyak yang sudah kalian tulis, semakin sayang rasanya berhenti tanpa hasil. Maka balasan berikutnya ditulis untuk menyelamatkan balasan sebelumnya, dan utasnya menghidupi dirinya sendiri.') },
      { id: 'henti', title: 'Tiga tempat untuk berhenti', body:
        ol(b('Sebelum balasan kedua.') + ' Pastikan kalian membicarakan hal yang sama. Satu pertanyaan “maksudmu diperiksa di server saat Pesan ditekan?” bisa memangkas sepuluh balasan.',
          b('Saat sebuah alasan muncul dua kali.') + ' Pengulangan berarti ada yang merasa belum terbaca. Menulisnya lebih panjang jarang menolong. Gantilah tempatnya: obrolan, panggilan, atau sketsa bersama.',
          b('Saat jawabannya ada di luar utas.') + ' Sebutkan faktanya, tunjuk siapa yang mencari, dan jeda perdebatannya sampai fakta itu datang.') +
        p('Kalimat pembukanya bisa sesederhana ini: “Kurasa kita sudah saling paham caranya. Yang belum kita tahu, seberapa sering jam itu direbut. Aku tanyakan ke pemilik salon siang ini, lalu kita putuskan jam tiga.”',
          'Tidak ada yang kalah dalam kalimat itu. Kamu mengubah perdebatan menjadi satu tugas yang bisa selesai.') },
      { id: 'panjang', title: 'Panjang tidak selalu buruk', body:
        p('Ada utas panjang yang sehat. Tim yang jam kerjanya berjauhan memang bertukar pikiran lewat tulisan, dan rancangan yang menyentuh uang atau data pribadi pantas dibahas teliti. Bedanya terlihat dari isinya: setiap balasan membawa temuan, contoh kasus, atau usul yang sudah diperbaiki.',
          'Jadi jangan menghitung balasan dengan kaku. Pakai jumlahnya sebagai alasan untuk melihat ke atas sebentar dan bertanya apakah kalian masih bergerak. Kalau ya, lanjutkan dan rangkum setiap beberapa balasan. Kalau tidak, kamu boleh menjadi orang pertama yang berhenti mengetik.') +
        p('Menjadi orang pertama yang berhenti memang terasa seperti mundur. Dari kursi rekan yang menunggu fiturnya selesai, kelihatannya lain: akhirnya ada yang menggerakkan pekerjaan ini lagi.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w47-02-saat-ketikan-menggantikan-sapaan',
    title: 'Saat Dua Meja Bersebelahan Hanya Bicara Lewat Keyboard',
    excerpt: 'Kalian duduk berdekatan, tetapi seluruh perselisihan berlangsung di kolom komentar. Kenali momennya dan pakai sepuluh menit pertama untuk keluar darinya.',
    tags: ['Code review', 'Kerja tim'],
    lead: 'Kamu mendengar suara ketikannya, dan kamu tahu ketikan itu untukmu. Beberapa detik kemudian notifikasinya muncul.',
    sections: [
      { id: 'momen', title: 'Bunyi yang kamu kenali', body:
        p('Ada keheningan yang aneh di ruangan. Kalian baru saja makan siang di meja yang sama, membicarakan hujan. Tidak seorang pun menyinggung utas yang sejak kemarin memanas: apakah aplikasi klinik perlu mengirim pengingat jadwal sehari sebelumnya atau tiga jam sebelumnya.',
          'Kembali ke meja, notifikasinya masuk lagi.') +
        chat('Dua orang, jarak tiga langkah', 'Percakapan contoh. Perhatikan apa yang bertambah di setiap balasan.',
          { who: 'Rekan', text: 'Seperti yang sudah kujelaskan, sehari sebelumnya itu terlalu cepat. Orang lupa lagi.' },
          { who: 'Kamu', text: 'Dan seperti yang sudah kutulis di atas, tiga jam itu terlalu mepet untuk ganti jadwal.', me: true },
          { who: 'Rekan', text: 'Itu asumsi.' },
          { who: 'Kamu', text: 'Punyamu juga asumsi.', me: true }) +
        p('Empat balasan, dan tidak ada satu informasi pun yang bertambah. Yang bertambah hanya suhu.') },
      { id: 'sebenarnya', title: 'Yang sebenarnya terjadi', body:
        p('Kolom komentar sekarang menjalankan tugas kedua: menjaga jarak. Mengetik terasa lebih aman daripada menoleh, karena di sana kamu bisa menyusun kalimat, menghapusnya, dan tidak perlu melihat wajah yang kecewa.',
          'Rasa aman itu ada harganya. Di layar, kalimat pendek seperti “itu asumsi” terbaca dengan nada paling dingin yang bisa kamu bayangkan. Rekanmu mungkin mengetiknya sambil buru-buru ke rapat. Kamu membacanya sebagai tantangan, lalu menjawab sesuai bacaanmu.',
          'Pembahasan soal jam pengingat pun berhenti pelan-pelan. Yang berjalan adalah upaya masing-masing untuk tidak terlihat mundur, padahal belum ada yang meminta siapa pun mundur.') +
        p('Ada juga penonton yang tidak kelihatan. Kalian tahu utas itu dibaca orang lain, jadi setiap kalimat ditulis untuk dua pembaca: rekanmu dan ruangan. Menjawab “oh, iya juga” menjadi berat, sebab rasanya diucapkan dari atas panggung.') },
      { id: 'tanda', title: 'Tanda yang muncul lebih awal', body:
        ul('Kamu mengecek utas itu lebih sering daripada pekerjaan yang sedang terbuka.',
          'Kamu menyalin kalimat rekanmu ke dalam tanda kutip, kata demi kata.',
          'Kamu menghindari dapur ketika ia sedang di sana.',
          'Kamu berharap orang ketiga datang dan menyatakan kamu yang benar.',
          'Kamu memulai dengan “dengan segala hormat” atau “sekadar meluruskan”.') +
        p('Tanda ketiga paling mudah dilewatkan dan paling penting. Begitu perselisihan teknis mengubah jalurmu menuju dapur, urusannya sudah melebar ke hubungan kerja. Semakin cepat dihentikan, semakin sedikit yang perlu diperbaiki.') +
        p('Cobalah menghitung berapa tanda yang cocok denganmu hari ini. Satu tanda masih biasa, semua orang pernah kesal pada sebuah komentar. Tiga tanda sekaligus sudah cukup alasan untuk berdiri dari kursi sebelum balasan berikutnya terkirim.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Kamu tidak perlu menyelesaikan soal pengingat dalam sepuluh menit. Cukup keluar dari pola yang sedang berjalan.') +
        table(['Menit', 'Lakukan', 'Alasannya'],
          ['0–2', 'Lepaskan tangan dari keyboard dan simpan balasanmu sebagai draf.', 'Draf boleh galak, asal belum terkirim.'],
          ['2–4', 'Baca ulang dua balasan terakhirnya dengan nada paling ramah.', 'Kamu mencari maksud yang tertutup nada.'],
          ['4–6', 'Tulis di kertas: “Ia khawatir bahwa ...”', 'Kalau tidak bisa diisi, kamu tahu apa yang harus ditanyakan.'],
          ['6–8', 'Berdiri dan datangi mejanya.', 'Tiga langkah itu bagian tersulitnya.'],
          ['8–10', 'Ajak bicara, dan tentukan waktunya.', 'Ia berhak bersiap juga.']) +
        p('Untuk menit kedelapan, siapkan satu kalimat agar tidak grogi:') +
        quote('“Utas kita mulai muter, ya. Aku ingin paham dulu maksudmu soal tiga jam itu. Ada waktu sebentar setelah ini?”') +
        p('Kalimatnya mengakui keadaan tanpa menunjuk pelaku. Kata “kita” penting, karena memang kalian berdua yang membuat utas itu berputar.') },
      { id: 'reaksi', title: 'Kalau sambutannya dingin', body:
        p('Bisa saja ia menjawab, “Tulis saja di sana.” Jangan langsung menganggapnya penolakan. Mungkin ia sedang dikejar pekerjaan, atau lebih nyaman berpikir lewat tulisan. Tawarkan pilihan: “Boleh. Besok pagi sepuluh menit, atau aku tulis ringkasan pemahamanku dan kamu koreksi?”',
          'Pilihan kedua itu tetap keluar dari pola lama, sebab balasanmu berikutnya berisi maksudnya, dengan kata-katamu. Ia tidak perlu membantah apa pun, cukup membetulkan.',
          'Setelahnya, tinggalkan satu baris di utas: “Kami lanjutkan berdua dulu, hasilnya ditulis di sini paling lambat besok siang.” Rekan lain yang diam-diam mengikuti akan ikut lega.') +
        p('Yang perlu dihindari hanya satu: kembali ke meja lalu menulis balasan yang lebih tajam karena ajakanmu ditolak. Biarkan tawarannya terbuka sampai besok.') },
      { id: 'jauh', title: 'Saat mejanya di kota lain', body:
        p('Jarak tiga langkah tidak dimiliki semua tim. Bila kalian bekerja dari kota berbeda, gantinya adalah panggilan suara singkat, dan ajakannya sama persis. Kalau jam kerja kalian nyaris tidak bertemu, rekaman suara dua menit sudah mengembalikan nada yang hilang dari teks.',
          'Dan kalau utasnya baru dua balasan dengan suasana yang tenang, biarkan saja. Tulisan itu tempat yang baik untuk bekerja. Kamu hanya perlu waspada saat ia mulai dipakai untuk menghindari orangnya.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w47-03-panjang-utas-sebagai-alat-ukur',
    title: 'Panjang Utas Adalah Alat Ukur yang Selalu Tersedia',
    excerpt: 'Jumlah balasan, kalimat yang berulang, dan pembaca yang menghilang memberi tahu kapan tulisan berhenti menolong. Pelajari cara membacanya sebelum terlambat.',
    tags: ['Code review', 'Kebiasaan kerja'],
    lead: 'Demam tidak memberi tahu penyakitnya, tetapi ia memberi tahu bahwa tubuhmu perlu diperiksa. Utas review yang memanjang bekerja dengan cara yang mirip.',
    sections: [
      { id: 'prinsip', title: 'Prinsipnya', body:
        p('Sebuah utas ada untuk memindahkan pemahaman dari satu kepala ke kepala lain. Selama perpindahan itu terjadi, setiap balasan membuat jarak antara dua pendapat mengecil, atau setidaknya semakin jelas letaknya.',
          'Karena itu panjang utas bisa dibaca sebagai gejala. Bila balasan bertambah dan jaraknya tetap, saluran yang kalian pakai sudah tidak sanggup membawa isi pembicaraannya. Menambah tulisan sama seperti menambah air ke pipa yang tersumbat.',
          'Prinsip ini berguna karena ia tidak menuntut kamu menilai siapa yang salah. Kamu cukup melihat utasnya, dan utas itu bisa dilihat siapa saja, termasuk orang yang tidak ikut berdebat.') },
      { id: 'tanda', title: 'Gejala yang lebih tajam dari jumlah', body:
        p('Angka saja kasar. Dua puluh balasan yang berisi temuan lebih sehat daripada enam balasan yang saling menyindir. Maka gabungkan dengan tanda lain:') +
        dots('Seberapa kuat tandanya', 'Titik untuk membandingkan, tanpa pengukuran. Semakin penuh, semakin pantas kamu berhenti mengetik.',
          ['Balasan sudah belasan', 2, 'Baru alasan untuk melihat lebih teliti.'],
          ['Paragraf makin panjang', 3, 'Orang memanjangkan tulisan saat merasa tidak dibaca.'],
          ['Pembaca lain menghilang', 3, 'Utasnya sudah sulit diikuti dari luar.'],
          ['Alasan yang sama muncul lagi', 4, 'Tidak ada bahan baru untuk memutuskan.'],
          ['“Seperti yang sudah kujelaskan”', 5, 'Ada yang merasa tidak didengar.']) +
        p('Tanda terakhir paling kuat karena isinya pengakuan. Penulisnya memberi tahu bahwa menurutnya ia sudah selesai menjelaskan, dan penjelasan itu belum sampai. Keduanya mungkin benar sekaligus.') },
      { id: 'kenapa', title: 'Kenapa tulisan punya batas daya', body:
        p('Ambil contoh aplikasi perpustakaan. Kamu dan rekanmu berselisih soal denda: dihitung per hari kalender atau hanya di hari perpustakaan buka? Lima balasan pertama menghasilkan banyak hal. Kalian menemukan kasus libur panjang, menemukan aturan lama di brosur, dan sepakat bahwa jam tidak perlu dihitung.',
          'Lalu ia menulis, “Kalau begitu nanti petugasnya bingung.” Kata “bingung” bisa berarti petugas sulit menjelaskan ke peminjam, sulit memeriksa hitungan, atau sulit mengoreksi denda. Dalam obrolan kamu akan langsung bertanya, dan jawabannya datang dalam lima detik.',
          'Dalam utas, bertanya berarti menunggu setengah jam. Jadi kamu menebak satu arti, lalu membantah arti itu dengan tiga paragraf. Ia membaca bantahan terhadap hal yang tidak ia maksud, dan merasa perlu menulis empat paragraf. Satu kata yang samar baru saja melahirkan tujuh paragraf.',
          'Di situlah letak batasnya. Tulisan kuat untuk hal yang sudah jelas di kepala penulisnya, dan boros untuk hal yang masih harus diraba bersama.') },
      { id: 'lain', title: 'Gejala serupa di luar kode', body:
        p('Kamu mungkin pernah melihatnya di grup warga saat membahas jadwal ronda. Usul pertama jelas, sepuluh pesan berikutnya berguna, lalu orang mulai membalas pesan dari dua jam sebelumnya. Sebagian anggota membisukan grup. Akhirnya ketua berkata, “Kita bahas di pos nanti malam,” dan urusannya beres sebelum kopi habis.',
          'Di layanan pelanggan polanya juga dikenal. Ketika sebuah keluhan sudah bolak-balik beberapa kali lewat surel tanpa kemajuan, menelepon sering lebih cepat daripada mengirim jawaban berikutnya. Panjang percakapan dipakai sebagai pemicu untuk berganti cara.') },
      { id: 'pakai', title: 'Memakainya sebagai pemicu', body:
        table(['Yang kamu lihat', 'Kemungkinan artinya', 'Ganti menjadi'],
          ['Satu istilah diperdebatkan terus', 'Definisinya berbeda', 'Tanya langsung: “Maksudmu yang mana?”'],
          ['Dua contoh kode saling dibalas', 'Keduanya bisa jalan', 'Bandingkan akibatnya bagi pengguna'],
          ['“Pasti jarang terjadi”', 'Tidak ada yang tahu angkanya', 'Cari satu orang atau satu data'],
          ['Nada mulai kaku', 'Ada yang merasa diserang', 'Bicara langsung berdua']) +
        p('Kolom paling kanan berbeda-beda, dan itu disengaja. Panjang utas hanya memberi tahu bahwa ada yang perlu diganti. Obatnya bergantung pada bahan yang kurang.') +
        p('Ambil denda perpustakaan tadi. Istilah “bingung” masuk baris pertama, jadi obatnya satu pertanyaan pendek. Kalau yang diperdebatkan adalah seberapa sering peminjam terlambat saat libur panjang, obatnya petugas yang setiap hari duduk di meja pengembalian. Dua utas dengan panjang sama bisa membutuhkan langkah yang jauh berbeda.') },
      { id: 'patah', title: 'Di mana prinsip ini patah', body:
        p('Alat ukur ini bisa menyesatkan dalam dua arah. Utas pendek belum tentu sehat, sebab rekan yang lelah atau junior yang segan akan menulis “oke” pada balasan kedua. Diam seperti itu lebih berbahaya daripada dua puluh balasan yang jujur.',
          'Sebaliknya, utas panjang bisa jadi memang diperlukan. Tim lintas zona waktu, proyek sumber terbuka, atau pembahasan celah keamanan butuh jejak tertulis yang rinci. Yang kamu cari di sana adalah ringkasan berkala, supaya orang yang datang belakangan tidak harus membaca dari atas.',
          'Pakai panjang utas seperti lampu di dasbor mobil. Lampunya menyala, kamu menepi dan memeriksa. Kadang ternyata tidak ada apa-apa, dan perjalanannya dilanjutkan.') +
        p('Jumlah balasan juga mudah dipermainkan. Kalau timmu dinilai dari utas yang pendek, orang akan memindahkan keberatannya ke obrolan pribadi, dan angkanya tampak bagus tanpa ada yang membaik. Jadikan ia bahan pengamatan bersama, jangan jadikan target.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w47-04-mitos-tim-kompak-tidak-berdebat',
    title: 'Mitos: Tim yang Kompak Tidak Pernah Berdebat',
    excerpt: 'Rapat yang selalu mulus terasa menyenangkan, sampai seseorang berkata “sebenarnya waktu itu aku ragu”. Kenali beda antara tim yang rukun dan tim yang diam.',
    tags: ['Budaya tim', 'Komunikasi'],
    lead: 'Semua mengangguk, rapat selesai lebih cepat, dan tidak ada yang tersinggung. Tiga hari setelah rilis, barulah keraguan itu keluar satu per satu.',
    sections: [
      { id: 'enak', title: 'Kenapa keyakinan ini terasa benar', body:
        p('Kalau kamu pernah berada di tim yang saling menjatuhkan, tim yang tenang terasa seperti hadiah. Orang tersenyum, keputusan cepat, tidak ada pintu yang dibanting. Wajar kalau kamu menyimpulkan bahwa ketiadaan debat adalah tanda kekompakan.',
          'Kebiasaan sehari-hari ikut menguatkannya. Banyak dari kita diajari bahwa membantah itu tidak sopan, apalagi kepada orang yang lebih senior. Diam dibaca sebagai hormat, dan yang mengangkat tangan dianggap merusak suasana.',
          'Ada juga bagian yang memang tepat: tim yang kompak jarang bertengkar. Kekeliruannya muncul ketika bertengkar dan berbeda pendapat dianggap satu hal yang sama.') +
        p('Lalu ada hadiah langsung dari diam. Rapat yang mulus selesai lebih awal, dan semua orang kembali bekerja dengan perasaan ringan. Kerugiannya datang berminggu-minggu kemudian, sehingga jarang ada yang menghubungkan keduanya.') },
      { id: 'harga', title: 'Tagihan yang datang belakangan', body:
        p('Misalkan timmu membuat aplikasi rapor sekolah. Dalam rapat diputuskan bahwa nilai langsung terlihat oleh orang tua begitu guru menyimpannya. Seorang rekan teringat bahwa guru sering menyimpan nilai sementara. Ia melihat semua orang mengangguk, lalu ikut mengangguk.') +
        story('Keraguan yang tidak diucapkan', 'Urutan contoh. Biayanya naik di setiap tahap, isi keraguannya tetap sama.',
          { at: 'Rapat', title: '“Ada yang keberatan?”', text: 'Hening dua detik, lalu lanjut ke topik berikutnya.', tag: 'biaya: satu kalimat' },
          { at: 'Penulisan', title: 'Kode dibuat rapi', text: 'Keraguannya disebut sekilas saat makan siang.', tag: 'biaya: setengah hari' },
          { at: 'Rilis', title: 'Guru menyimpan nilai sementara', text: 'Orang tua melihat angka yang belum jadi.', tag: 'biaya: kepercayaan', mood: 'down' },
          { at: 'Evaluasi', title: '“Sebenarnya waktu itu aku ragu”', text: 'Semua terkejut, termasuk yang bertanya tadi.', mood: 'down' }) +
        p('Kalimat terakhir itu menyakitkan karena jujur. Pengetahuannya sudah ada di ruangan sejak awal. Yang tidak ada adalah suasana yang membuatnya mudah diucapkan.') },
      { id: 'beda', title: 'Rukun, diam, dan ribut', body:
        p('Lebih membantu kalau kamu melihat dua hal terpisah: apakah perbedaan diucapkan, dan apakah ia berakhir dengan keputusan.') +
        quad('Empat keadaan tim', 'Pojok yang disorot adalah tempat yang dicari. Dari luar, kotak kiri atas sering disangka paling kompak.',
          ['Perbedaan disimpan', 'Perbedaan diucapkan'], ['Ada keputusan', 'Tanpa keputusan'],
          [['Tenang semu', 'Cepat setuju, terkejut setelah rilis.'], ['Sehat', 'Dibahas, dipilih, lalu dikerjakan bersama.'], ['Beku', 'Tidak ada yang bicara, tidak ada yang jalan.'], ['Ribut', 'Debat panjang yang tidak pernah ditutup.']], 1) +
        p('Tim yang takut pada kotak “Ribut” sering lari ke “Tenang semu”, padahal jarak ke “Sehat” dekat sekali. Yang kurang hanyalah kebiasaan menutup perdebatan dengan keputusan.') +
        p('Perhatikan juga bahwa kotak “Ribut” dan kotak “Sehat” sama-sama berisi orang yang berani bicara. Tim yang ribut sudah punya bahan yang paling sulit didapat, yaitu kejujuran. Mereka tinggal belajar menutupnya.') },
      { id: 'ganti', title: 'Yang lebih layak dipercaya', body:
        p('Gantilah keyakinan itu dengan yang lebih berguna: ' + b('tim yang kompak bisa berbeda pendapat hari ini dan tetap enak bekerja bersama besok') + '. Ukurannya ada pada hari esok, setelah perbedaan itu diucapkan.',
          'Kekompakan jenis ini bisa dilatih lewat hal kecil:') +
        ul('Ganti “ada yang keberatan?” dengan “apa yang paling mungkin salah dari rencana ini?”. Pertanyaan kedua mengandaikan bahwa pasti ada sesuatu.',
          'Minta satu keberatan dari setiap orang, termasuk dari yang mengusulkan.',
          'Biarkan yang paling baru berbicara lebih dulu, sebelum pendapat senior terdengar.',
          'Ucapkan terima kasih atas keberatan, juga ketika akhirnya tidak diikuti.') +
        p('Poin terakhir menentukan apakah orang akan berbicara lagi. Keberatan yang disambut dengan helaan napas biasanya menjadi keberatan terakhir.') },
      { id: 'sudah', title: 'Kalau keraguan sudah telanjur disimpan', body:
        p('Barangkali kamu sendiri sedang menyimpan satu. Rapatnya kemarin, dan kamu mengangguk. Masih belum terlambat selama kodenya belum rilis. Kirim pesan singkat:') +
        quote('“Kemarin aku setuju, tapi ada yang mengganjal. Guru sering menyimpan nilai sementara. Kalau orang tua langsung melihatnya, apa yang terjadi? Boleh kita bahas lima menit sebelum lanjut?”') +
        p('Pesan ini menyebut kejadian yang konkret, sehingga orang bisa memeriksanya. Kamu tidak perlu meminta maaf panjang karena baru bicara sekarang.') +
        p('Kalau ternyata keraguanmu sudah pernah dipikirkan orang lain, kamu mendapat penjelasan dan bisa bekerja dengan tenang. Kalau belum, kamu baru saja menyelamatkan banyak guru dari telepon orang tua. Dua kemungkinan itu sama-sama lebih baik daripada menunggu rapat evaluasi.') },
      { id: 'benar', title: 'Kapan mitos ini ada benarnya', body:
        p('Ada tim yang memang jarang berdebat karena sudah bekerja lama bersama. Mereka punya kesepakatan tertulis, sehingga banyak hal tidak perlu dibahas ulang. Ketenangan seperti itu hasil dari perbedaan yang pernah diselesaikan.',
          'Ada pula saat ketika debat harus menunggu. Ketika layanan sedang mati, satu orang memimpin dan yang lain membantu. Pendapat tentang rancangan disimpan sampai keadaan pulih.',
          'Cara membedakannya mudah. Tanyakan kepada rekan setimmu kapan terakhir kali seseorang menolak sebuah usul, dan apa yang terjadi sesudahnya. Kalau ada ceritanya, dan ceritanya berakhir baik, tenangnya timmu kemungkinan sungguhan.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w47-05-aturan-lima-balasan',
    title: 'Aturan Lima Balasan: Rem yang Disepakati Sebelum Kesal',
    excerpt: 'Buat batas jumlah balasan bersama timmu, lengkap dengan kalimat ajakan, jadwal hari itu juga, dan ringkasan penutup. Disertai satu contoh dari awal ke akhir.',
    tags: ['Code review', 'Kesepakatan tim'],
    lead: 'Rem paling berguna dipasang saat mobil masih diparkir. Begitu juga aturan untuk perdebatan: buatlah ketika semua orang sedang akur.',
    sections: [
      { id: 'aturan', title: 'Aturannya muat di satu kartu', body:
        ol('Satu utas review paling panjang lima balasan.',
          'Di balasan kelima, siapa pun boleh menulis: “Kita obrolkan saja, ya?”',
          'Waktunya ditentukan saat itu, dan jatuh di hari yang sama.',
          'Hasil obrolan ditulis kembali di utas tersebut.') +
        p('Angka lima tidak sakral. Tim yang komentarnya panjang mungkin nyaman dengan empat, tim yang tersebar di beberapa kota mungkin memilih delapan. Yang memberi aturan ini tenaga adalah waktunya: ia disepakati sebelum ada nama siapa pun di dalam perselisihan.',
          'Tanpa kesepakatan, ajakan “kita obrolkan saja” bisa terdengar seperti “kamu tidak bisa diajak bicara lewat tulisan”. Dengan kesepakatan, ia hanya terdengar seperti seseorang membaca kartu.') +
        p('Kata “siapa pun” di butir kedua juga disengaja. Orang yang ikut berdebat sering menjadi yang terakhir sadar, sedangkan pembaca ketiga sudah melihatnya sejak tadi. Beri ia izin untuk memanggil batas tanpa harus memihak.') },
      { id: 'pasang', title: 'Memasangnya dalam satu rapat pendek', body:
        p('Bawa usul ini ke pertemuan rutin, lalu mintalah tiga hal saja: angkanya, siapa yang boleh memanggil batas, dan di mana hasilnya ditulis. Hindari mengambil contoh dari perdebatan pekan lalu, karena orang-orangnya akan merasa sedang diadili.',
          'Sarankan masa coba dua minggu. Orang lebih mudah menerima percobaan daripada peraturan, dan kamu mendapat bahan nyata untuk menyesuaikan angkanya.') +
        quote('“Aku usul kita coba dua minggu: kalau satu utas sampai lima balasan, siapa pun boleh mengajak ngobrol, dan hasilnya ditulis lagi di utas itu. Setelah dua minggu kita lihat, diteruskan atau diganti.”') },
      { id: 'contoh', title: 'Satu contoh dari awal sampai tutup', body:
        p('Sebuah tim membuat aplikasi tiket bus antarkota. Perselisihannya: ketika penumpang membatalkan, kursinya langsung dijual lagi atau menunggu uangnya selesai dikembalikan?') +
        chat('Lima balasan, lalu berhenti', 'Percakapan contoh. Balasan kelima tidak berisi argumen.',
          { who: 'Peninjau', text: 'Kursi sebaiknya langsung dibuka lagi. Bus penuh, sayang kalau kosong.' },
          { who: 'Kamu', text: 'Kalau pengembalian uangnya gagal, penumpang lama masih punya hak atas kursi itu.', me: true },
          { who: 'Peninjau', text: 'Kegagalan bisa diulang otomatis. Kursinya tidak perlu ikut menunggu.' },
          { who: 'Kamu', text: 'Kalau penumpang berubah pikiran sebelum uangnya kembali?', me: true },
          { who: 'Peninjau', text: 'Sudah lima nih. Kita obrolkan saja, ya? Jam dua di meja depan?' }) +
        p('Perhatikan bahwa tidak ada yang menunggu keadaan memanas. Balasan ketiga dan keempat masih sopan. Batasnya bekerja karena jumlah, sehingga tidak seorang pun harus mengakui bahwa ia mulai kesal.',
          'Pukul dua mereka berbicara. Ternyata keduanya setuju kursi boleh dibuka lagi. Yang belum jelas adalah kapan pembatalan dianggap final. Mereka menambahkan satu layar konfirmasi: “Setelah ini kursimu dilepas dan tidak bisa diambil kembali.” Pengembalian uang yang gagal diulang sendiri oleh sistem tanpa menyentuh kursi.') +
        p('Kalau diteruskan lewat tulisan, kata “final” itu mungkin baru muncul di balasan kedua puluh. Dalam obrolan ia keluar pada menit ketiga, karena salah satu dari mereka langsung bertanya, “Tunggu, batalnya itu kapan dianggap jadi?”') },
      { id: 'tutup', title: 'Menutup utas dengan benar', body:
        p('Langkah keempat paling sering terlewat, karena setelah mengobrol semua orang merasa sudah selesai. Padahal rekan yang tidak ikut hanya melihat utas yang terputus di “jam dua di meja depan”.') +
        anatomy('Ringkasan penutup', 'Empat potongan, masing-masing satu kalimat. Lebih dari itu biasanya tidak dibaca.',
          ['Sudah dibahas langsung.', 'Memberi tahu pembaca bahwa utas ini ada ujungnya.'],
          ['Kursi dilepas begitu pembatalan dikonfirmasi.', 'Hasilnya, dalam kalimat yang bisa diuji.'],
          ['Alasannya, kursi kosong lebih merugikan daripada pengembalian yang diulang.', 'Pertimbangan yang menentukan.'],
          ['Layar konfirmasi masuk ke perubahan ini.', 'Siapa mengerjakan apa setelah ini.']) },
      { id: 'pengecualian', title: 'Yang tidak dihitung', body:
        ul('Balasan “sudah dibetulkan” atau “terima kasih”. Itu penutup, tidak perlu dihitung.',
          'Pertanyaan yang langsung terjawab. Batas ini untuk pendapat yang berlawanan.',
          'Pembahasan keamanan yang jejaknya harus lengkap. Obrolan tetap boleh, ringkasannya dibuat lebih rinci.',
          'Rekan di zona waktu lain. Ganti “hari itu juga” dengan “sebelum hari kerjanya berikutnya selesai”.') +
        p('Ada satu penyalahgunaan yang perlu dijaga: memakai batas untuk memotong orang. Kalau kamu yang memanggil batas, mulailah obrolan dengan mendengarkan lebih dulu. Bila tidak, aturan ini berubah menjadi cara sopan untuk membungkam.') },
      { id: 'periksa', title: 'Periksa sebelum dan sesudah masa coba', body:
        checks('Kartu tim',
          'Angka batasnya disepakati saat tidak ada perselisihan.',
          'Semua orang tahu bahwa siapa pun boleh memanggilnya, termasuk yang paling baru.',
          'Obrolannya terjadi di hari yang sama, atau punya jam yang jelas.',
          'Setiap obrolan meninggalkan ringkasan di utasnya.',
          'Setelah masa coba, kami membaca ulang beberapa utas dan menyesuaikan angkanya.') +
        p('Kalau butir keempat yang sering kosong, jangan menambah aturan baru. Tunjuk saja satu orang di akhir setiap obrolan: “Kamu yang tulis, ya?” Satu nama lebih manjur daripada kesadaran bersama.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w47-06-membedah-utas-terpanjangmu',
    title: 'Membedah Utas Terpanjang yang Pernah Kamu Ikuti',
    excerpt: 'Buka lagi satu perdebatan lama dengan kepala dingin. Lima pertanyaan ini membantu melihat di mana ia berbelok, dan apa yang bisa kamu lakukan lebih awal.',
    tags: ['Refleksi', 'Code review'],
    lead: 'Perdebatan yang sudah dingin adalah bahan belajar yang bagus. Tidak ada lagi yang harus dimenangkan di sana, jadi kamu bisa membacanya sebagai penonton.',
    sections: [
      { id: 'pilih', title: 'Pilih utasnya', body:
        p('Cari satu perdebatan tertulis paling panjang yang pernah kamu ikuti. Tempatnya bebas: kolom review, grup kerja, surel, atau komentar di papan tugas. Usahakan yang sudah lewat beberapa bulan, supaya jantungmu tidak ikut berdebar saat membacanya.',
          'Kalau utasnya sudah terhapus, tulis dari ingatan: topiknya, siapa yang terlibat menurut perannya, dan bagaimana ujungnya. Ingatan yang samar pun berguna, karena bagian yang masih kamu ingat biasanya bagian yang paling membekas.',
          'Sediakan sekitar dua puluh menit dan selembar kertas. Bacalah dari atas tanpa membalas apa pun, termasuk di dalam kepala.') },
      { id: 'jumlah', title: 'Pertama: di balasan keberapa bahan baru habis?', body:
        p('Beri tanda pada setiap balasan yang membawa sesuatu yang belum ada sebelumnya: fakta, contoh kasus, pertanyaan yang tulus, atau usul yang sudah diperbaiki. Lalu lihat tanda terakhirmu berada di mana.') +
        ul(b('Dekat ujung.') + ' Utasnya panjang karena masalahnya memang rumit. Yang mungkin kurang adalah ringkasan di tengah jalan.',
          b('Di sepertiga awal.') + ' Sisanya pengulangan. Tandai balasan tepat setelahnya, karena di situlah kamu bisa mengajak berhenti.',
          b('Hampir tidak ada.') + ' Sejak awal kalian mungkin tidak membicarakan hal yang sama. Coba tulis pertanyaan yang dijawab tiap pihak, lalu bandingkan.') +
        p('Lakukan ini tanpa menilai siapa yang benar. Kamu sedang memetakan aliran informasi, jadi balasan yang menyebalkan pun tetap dapat tanda kalau isinya baru.') },
      { id: 'topik', title: 'Kedua: sebesar apa topiknya?', body:
        p('Tulis topiknya dalam satu kalimat, lalu tulis akibat terburuk kalau pilihan yang diambil ternyata keliru. Kadang hasilnya mengejutkan. Tiga puluh balasan tentang urutan menu di aplikasi kasir, sementara perubahan cara menghitung pajak lolos dengan dua jempol.',
          'Kejadian seperti ini umum. Topik kecil mudah dipahami semua orang, sehingga semua orang punya pendapat. Topik besar butuh tenaga untuk sekadar mengerti, jadi komentarnya sedikit.',
          'Kalau utas terpanjangmu ternyata soal sepele, kamu tidak perlu malu. Tanyakan saja apa yang sebenarnya diperjuangkan di sana. Mungkin rasa dihargai, mungkin kekesalan lama dari kejadian lain yang kebetulan menemukan tempat keluar.') +
        p('Lihat juga siapa yang akan menanggung akibatnya. Kalau yang menanggung adalah orang di luar utas, misalnya kasir yang memakai aplikasinya setiap hari, periksa apakah suaranya pernah dikutip. Perdebatan panjang tentang pengguna, tanpa satu kalimat pun dari pengguna, adalah temuan yang layak dicatat.') },
      { id: 'akhir', title: 'Ketiga: bagaimana ujungnya?', body:
        table(['Ujungnya', 'Yang mungkin terungkap', 'Coba kali berikutnya'],
          ['Ada yang mengalah', 'Karena yakin, atau karena capek?', 'Tanyakan: “Kamu setuju, atau lelah?”'],
          ['Atasan yang memutuskan', 'Kalian tidak punya cara menutup sendiri', 'Sepakati siapa yang memutus sebelum mulai'],
          ['Hilang begitu saja', 'Pilihannya dibuat oleh waktu', 'Pasang tanggal putus di awal'],
          ['Pindah ke obrolan, lalu beres', 'Salurannya yang keliru', 'Pindah lebih cepat'],
          ['Masih terbuka sampai sekarang', 'Mungkin tidak penting, mungkin dihindari', 'Tutup dengan satu keputusan, apa pun itu']) +
        p('Baris kedua dari atas tidak buruk dengan sendirinya. Ada keputusan yang memang tugas seseorang. Ia menjadi masalah ketika setiap selisih kecil harus naik dulu agar bisa selesai.') },
      { id: 'peran', title: 'Keempat: apa peranmu di sana?', body:
        p('Ini bagian yang paling tidak nyaman. Baca hanya balasan milikmu, berurutan, lalu pilih satu yang paling ingin kamu tulis ulang. Perhatikan nadanya, panjangnya, dan jam pengirimannya. Balasan yang dikirim larut malam sering punya rasa yang berbeda.') +
        cycle('Putaran yang mungkin kamu kenali', 'Setiap langkah terasa sebagai jawaban atas langkah sebelumnya. Memutusnya bisa dari titik mana saja.', 'Utas',
          ['Merasa disalahpahami', 'Balasannya tidak menjawab maksudmu.'],
          ['Menjelaskan lebih panjang', 'Kamu menambah dua paragraf.'],
          ['Pihak sana mencari celah', 'Tulisan panjang punya banyak celah.'],
          ['Kamu membela celah itu', 'Topik asli makin jauh.']) +
        p('Kalau kamu hanya menonton, pertanyaannya sedikit bergeser: apakah kamu punya informasi yang bisa mengakhiri perdebatan itu, dan apa yang membuatmu tidak mengatakannya?') +
        p('Jawaban jujurnya mungkin “takut dikira memihak” atau “kupikir mereka sudah tahu”. Keduanya manusiawi, dan keduanya bisa diatasi dengan satu kalimat netral: “Aku punya satu data yang mungkin membantu.”') },
      { id: 'langkah', title: 'Kelima, sekaligus langkah berikutnya', body:
        p('Pertanyaan penutup: kalau utas yang sama dimulai lagi besok, di titik mana kamu akan berhenti mengetik, dan apa yang kamu lakukan sebagai gantinya? Tulis jawabannya dalam satu kalimat dengan pola ini: “Kalau aku melihat [tanda], aku akan [tindakan].”',
          'Contohnya, “Kalau aku mulai menyalin kalimat orang untuk dibantah, aku akan menelepon.” Pasang di tempat yang terlihat saat kamu membuka kolom review.',
          'Satu kalimat sudah cukup. Kamu tidak sedang memperbaiki seluruh cara berkomunikasi. Kamu hanya memasang satu rambu di tikungan yang sudah pernah kamu lewati.') },
    ],
  },
];
