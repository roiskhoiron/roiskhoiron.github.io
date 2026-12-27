import { p, ul, b, quote, table, vs, checks, story, chat, range, quad, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w33-25-tiga-pilihan-dengan-harganya',
    title: 'Datang Membawa Tiga Pilihan, Lengkap dengan Harganya',
    excerpt: 'Selembar kertas berisi biarkan, tambal, dan benahi bisa mengubah penolakan menjadi keputusan. Cara menyusunnya dengan jujur, termasuk harga yang kamu tanggung.',
    tags: ['Utang teknis', 'Pengambilan keputusan'],
    lead: 'Satu permintaan besar mengundang jawaban “nanti”. Tiga pilihan yang bisa dibandingkan mengundang pertanyaan “kamu sarankan yang mana?”.',
    sections: [
      { id: 'kertas', title: 'Isi kertasnya', body:
        p('Sebuah penginapan kecil memakai aplikasi yang kamu rawat. Sesekali satu kamar terpesan oleh dua tamu, dan sebentar lagi penginapan itu ingin menerima pesanan dari situs perjalanan. Kamu datang membawa satu lembar.') +
        table(['Pilihan', 'Waktu', 'Yang berhenti', 'Yang tetap atau mundur'],
          ['A. Biarkan', '0 hari', 'Tidak ada', 'Kamar ganda kemungkinan bertambah saat situs perjalanan tersambung'],
          ['B. Kunci saat memesan', '4 hari', 'Kamar ganda dari dua pesanan bersamaan', 'Kode pemesanan tetap kusut'],
          ['C. Benahi seluruh pemesanan', '3 pekan', 'Kamar ganda, dan perubahan berikutnya lebih cepat', 'Sambungan situs perjalanan mundur sebulan']) +
        p('Taksirannya contoh. Perhatikan bahwa setiap baris punya kolom yang sama, termasuk pilihan yang tidak melakukan apa-apa. Pembaca bisa menggeser matanya dari atas ke bawah dan membandingkan hal yang sejenis.') },
      { id: 'kenapa', title: 'Kenapa bentuk ini menolong', body:
        p('Pemilik penginapan setiap hari memilih di antara hal yang terbatas: mengecat kamar atau mengganti kasur, menambah pegawai atau menaikkan tarif. Lembar tadi berbicara dengan cara yang ia kenal.',
          'Bentuk ini juga memindahkan pengetahuan. Hanya kamu yang tahu bahwa ada jalan empat hari di antara “biarkan” dan “tiga pekan”. Kalau jalan tengah itu tidak ditulis, ia akan memilih di antara dua ujung, dan “biarkan” biasanya menang karena tampak gratis.') +
        range('Waktu kerja tiap pilihan', 'Contoh taksiran dalam hari kerja, ditulis sebagai rentang supaya ketidakpastiannya terlihat.', 'hari', 20,
          { name: 'A. Biarkan', from: 0, to: 0, note: 'biayanya di meja resepsionis' }, { name: 'B. Kunci', from: 3, to: 5 }, { name: 'C. Benahi', from: 13, to: 20, note: 'paling tidak pasti' }) +
        p('Rentang pada gambar itu sengaja tidak disembunyikan. Pilihan C punya ujung yang jauh karena banyak bagian yang belum kamu lihat. Pemilik penginapan terbiasa dengan hal semacam ini dari urusan renovasi, dan ia akan bertanya apa yang bisa membuatnya molor. Kalau kamu hanya menulis “15 hari”, pertanyaan itu tidak muncul sampai hari keenam belas.') },
      { id: 'saran', title: 'Tetap beri satu saran', body:
        p('Menyodorkan pilihan tanpa pendapat terasa sopan, padahal itu memindahkan beban ke orang yang paling sedikit tahu isinya. Ketika ia bertanya mana yang kamu sarankan, jawab dengan satu huruf dan satu alasan.') +
        quote('“B dulu, lalu sambungan situs perjalanan. Sisanya dicicil sesudah itu. B menghentikan masalah yang paling sering dikeluhkan, dan tidak menahan rencana Ibu.”') +
        p('Bisa jadi hatimu ada di C. Akui di dalam kepala, lalu tanyakan: kalau ini penginapanku sendiri dan uangnya uangku, aku pilih yang mana? Sering kali jawabannya bergeser ke B, dan pergeseran itu tidak ada hubungannya dengan mutu teknis.') +
        p('Kalau ia tetap memilih yang lain, terima dan kerjakan dengan sungguh-sungguh. Ia mungkin tahu bahwa kontrak dengan situs perjalanan bisa digeser, sehingga C menjadi masuk akal. Saranmu dibangun dari apa yang kamu ketahui, dan keputusan yang berbeda belum tentu berarti saranmu buruk.') },
      { id: 'harga', title: 'Harga yang ikut kamu telan', body:
        p('Memilih B punya ongkos yang nyata, dan sebagian jatuh kepadamu:') +
        ul('Kalau kamu sudah terlanjur mengerjakan sebagian C, sebagian besar pekerjaan itu tidak terpakai.',
          'Kode yang kusut tinggal lebih lama, dan fitur baru harus dibangun di atasnya.',
          'Penguncian membuat pesanan pada kamar yang sama dilayani bergiliran, sehingga pada jam sibuk prosesnya bisa sedikit lebih lambat.') +
        p('Yang ketiga harus kamu laporkan, sebaiknya sebelum orang lain merasakannya. Pilihan yang disajikan tanpa kekurangan akan terlihat seperti jebakan ketika kekurangannya muncul sendiri.') },
      { id: 'putusan', title: 'Siapkan pertanyaan lanjutannya', body:
        p('Lembar yang baik biasanya memancing satu dua pertanyaan tajam. “Kejadian yang tujuh ini, tanggalnya ada?” “Kalau empat hari ternyata molor?” “Siapa yang menangani tamu kalau terjadi lagi sebelum selesai?” Bawa daftar kejadiannya, tentukan titik periksa di hari kedua, dan usulkan penanganan sementara.',
          'Setelah keputusan keluar, tulis hasilnya di lembar yang sama: pilihan mana, oleh siapa, tanggal berapa, dan apa yang sengaja ditinggalkan. Enam bulan kemudian, ketika seseorang bertanya kenapa kodenya masih kusut, jawabannya sudah ada.') },
      { id: 'pakai', title: 'Kapan tiga pilihan berlebihan', body:
        p('Pekerjaan yang selesai sebelum makan siang tidak membutuhkan lembar ini. Begitu pula keadaan yang hanya punya satu jalan masuk akal, misalnya menutup celah keamanan yang sedang dipakai orang. Mengarang dua pilihan bodoh supaya jumlahnya tiga akan ketahuan, dan akan merusak lembar-lembarmu berikutnya.',
          'Jumlahnya pun tidak sakral. Dua pilihan cukup bila memang hanya ada dua, empat boleh bila keempatnya sungguhan. Yang wajib hadir hanya satu: pilihan membiarkan, beserta apa yang akan terus terjadi karenanya.') +
        p('Untuk pekerjaan yang ada di antara keduanya, sekitar satu atau dua hari, cukup sampaikan ketiganya secara lisan. Yang penting pola pikirnya tetap sama: keadaan sekarang ikut dihitung, dan setiap jalan disebut harganya.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w33-26-ditanya-saran-hatimu-di-pilihan-c',
    title: '“Kamu Sarankan yang Mana?” dan Hatimu Ada di Pilihan C',
    excerpt: 'Dua pekan kerjamu hanya terpakai kalau pilihan C diambil. Sekarang kamu diminta memberi saran jujur. Yang bisa dilakukan dalam beberapa detik itu.',
    tags: ['Pengambilan keputusan', 'Kejujuran'],
    lead: 'Kertasnya sudah di meja, pilihannya sudah terbaca. Lalu datang satu pertanyaan yang jawabannya bisa membuang dua pekan pekerjaanmu.',
    sections: [
      { id: 'detik', title: 'Beberapa detik yang panjang', body:
        p('Aplikasi pesan kue milik sebuah toko roti sering salah menghitung kapasitas oven. Kamu datang membawa tiga pilihan: A dibiarkan, B menambal pembatasnya dalam empat hari, C membenahi seluruh perhitungan dalam tiga pekan.',
          'Yang tidak tertulis di kertas: kamu sudah diam-diam mengerjakan sepertiga dari C. Pekerjaan itu tersimpan di sebuah branch, rapi, dan kamu bangga padanya. Kalau B yang dipilih, hampir semuanya akan ditinggalkan.',
          'Pemilik toko menatapmu. “Kamu sarankan yang mana?”') },
      { id: 'tarik', title: 'Yang sedang menarikmu', body:
        dots('Suara di kepala menjelang menjawab', 'Gambaran kekuatan tarikannya, tanpa pengukuran.',
          ['Sayang yang sudah dikerjakan', 5, 'Paling keras, dan paling tidak ada hubungannya dengan besok.'],
          ['C lebih indah secara teknis', 4, 'Benar, dan belum tentu relevan bagi toko.'],
          ['Takut terlihat membuang waktu', 3, 'Karena dua pekan itu belum pernah diceritakan.'],
          ['Yang paling menolong toko', 2, 'Suara yang seharusnya memimpin, dan sering paling pelan.']) +
        p('Tarikan pertama punya nama: biaya hangus. Dua pekan itu sudah terpakai, apa pun yang dipilih sekarang. Pertanyaan yang masih terbuka hanya soal ke depan: dari titik ini, jalan mana yang memberi hasil terbaik untuk waktu yang tersisa?') +
        p('Mengenali tarikan itu tidak membuatnya hilang, dan memang tidak perlu. Rasa sayang pada pekerjaan sendiri adalah tanda bahwa kamu mengerjakannya dengan hati. Yang perlu dijaga hanya urutannya: ia boleh hadir di ruangan, asal tidak duduk di kursi pengambil keputusan.') },
      { id: 'tanda', title: 'Tanda kertasmu sudah berat sebelah', body:
        p('Keinginanmu mungkin sudah menyelinap sebelum rapat dimulai. Coba lihat lagi kertasnya:') +
        ul('Kekurangan B ditulis tiga baris, kekurangan C satu baris.',
          'Taksiran C dibulatkan ke bawah, taksiran B ke atas.',
          'Pilihan C memakai kata “solusi”, pilihan B memakai kata “sementara”.',
          'Kamu merasa kecewa ketika ia mulai membaca B lebih lama.') +
        p('Kalau ada yang cocok, katakan sekarang juga. “Sebentar, taksiran C itu saya tulis terlalu ringan. Lebih aman empat pekan.” Koreksi di tempat jauh lebih murah daripada koreksi di pekan ketiga.') },
      { id: 'jawab', title: 'Menjawab dengan jujur', body:
        p('Ambil jeda. Menarik napas dua detik terlihat seperti berpikir, dan memang begitu. Lalu tanyakan kepada dirimu: seandainya aku baru datang hari ini dan branch itu tidak ada, aku pilih apa?') +
        chat('Saran beserta kepentingannya', 'Menyebut kepentingan pribadi secara terang membuat sarannya lebih mudah dipercaya.',
          { who: 'Pemilik', text: 'Kamu sarankan yang mana?' },
          { who: 'Kamu', text: 'B. Salah hitung oven berhenti sebelum musim hantaran.', me: true },
          { who: 'Kamu', text: 'Perlu saya sampaikan juga, sebagian C sudah saya kerjakan dua pekan ini. Kalau B, sebagian besar tidak terpakai sekarang. Itu seharusnya saya bicarakan lebih awal.', me: true },
          { who: 'Pemilik', text: 'Oh. Terus sayang tidak?' },
          { who: 'Kamu', text: 'Sayang, tapi itu tidak mengubah mana yang lebih baik buat toko.', me: true }) +
        p('Pengakuan semacam itu mungkin mengundang teguran kecil karena pekerjaannya dimulai tanpa bicara. Terima saja. Pemilik toko lebih mudah memaafkan hal yang kamu sampaikan sendiri daripada yang ia temukan dua bulan kemudian dari orang lain. Lagi pula, dengan mengetahui keadaan sebenarnya, ia bisa menghitung ulang. Barangkali sisa C ternyata tinggal delapan hari, dan pilihannya menjadi lebih menarik daripada yang tertulis di kertas.') },
      { id: 'branch', title: 'Mengurus yang ditinggalkan', body:
        p('Sesudah keputusan keluar, jangan biarkan branch itu menggantung sebagai benda suci. Beri waktu satu jam untuk memanen: adakah tes yang bisa dipindahkan, penjelasan aturan oven yang bisa disimpan, atau potongan kecil yang berguna untuk B? Tulis catatan singkat tentang rancangannya dan alasan ia dihentikan.',
          'Setelah itu relakan. Branch yang ditinggal berbulan-bulan makin jauh dari kode utama, dan melanjutkannya nanti sering lebih mahal daripada memulai ulang dengan catatan yang baik. Pemahamanmu tentang perhitungan oven tetap ikut denganmu, dan pemahaman itulah yang membuat B selesai dalam empat hari.') +
        p('Beri tahu juga rekan satu tim bahwa branch itu dihentikan. Tanpa kabar, seseorang mungkin menunggunya selesai atau membangun sesuatu di atasnya. Satu pesan pendek berisi letak catatan dan alasannya sudah cukup untuk menutupnya dengan rapi.') },
      { id: 'kalau-c', title: 'Kalau jawabanmu memang C', body:
        p('Kadang setelah disaring dengan jujur, C tetap menang. Mungkin tambalannya hanya bertahan sebulan, atau rencana berikutnya mustahil dibangun tanpa pembenahan. Kalau begitu, sarankan C tanpa ragu, dan tunjukkan alasannya dalam hal yang dirasakan toko. Sebutkan pula bahwa kamu sudah memulai, sehingga ia bisa menimbang apakah penilaianmu condong.',
          'Yang membuat sebuah saran bisa dipercaya adalah kemungkinan bahwa jawabannya bisa berbeda. Kalau orang pernah melihatmu menyarankan B sambil merelakan pekerjaan sendiri, mereka tidak akan curiga pada hari ketika kamu berkata C.') +
        p('Kepercayaan itu dibangun jauh sebelum kertasnya ada di meja.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w33-27-beri-pilihan-jangan-minta-izin',
    title: 'Beri Pilihan, Jangan Hanya Meminta Izin',
    excerpt: '“Boleh minta tiga pekan?” hanya punya dua jawaban, dan “tidak” lebih mudah. Lihat bagaimana bentuk pertanyaan mengubah percakapan soal utang teknis.',
    tags: ['Komunikasi', 'Pengambilan keputusan'],
    lead: 'Bentuk pertanyaanmu sudah menentukan separuh jawabannya. Izin meminta orang membuka atau menutup pintu. Pilihan meminta orang ikut melihat denah.',
    sections: [
      { id: 'pintu', title: 'Kenapa “tidak” lebih mudah', body:
        p('Kamu bertanya kepada pemilik toko buku daring, “Boleh minta waktu tiga pekan untuk membenahi bagian pembayaran?” Dari sudut pandangnya, “ya” berarti tiga pekan tanpa hasil, menjelaskan keterlambatan kepada orang lain, dan menanggung kalau ternyata meleset. “Tidak” berarti hari ini berjalan seperti kemarin.',
          'Pertanyaan itu menyembunyikan satu hal penting: “tidak” juga punya harga. Ia hanya tidak disebut, jadi tampak gratis. Orang yang menolak merasa tidak memilih apa-apa, padahal ia baru saja memilih untuk terus menanggung pembayaran yang macet.') },
      { id: 'prinsip', title: 'Prinsipnya', body:
        p(b('Tuliskan keadaan sekarang sebagai salah satu pilihan, dengan harganya sendiri.') + ' Begitu “biarkan” berdiri sejajar dengan yang lain, percakapannya bergeser dari “perlu atau tidak” menjadi “yang mana”.') +
        vs('Bentuk pertanyaan, bentuk jawaban', 'Meminta izin', 'Memberi pilihan',
          ['“Boleh tiga pekan?”', '“Nol hari, empat hari, atau tiga pekan?”'],
          ['Jawabannya ya atau tidak', 'Jawabannya yang mana, dan kenapa'],
          ['Harga menolak tersembunyi', 'Harga menolak ikut tertulis'],
          ['Kamu pemohon', 'Kalian menimbang bersama']) +
        p('Pergeseran di baris terakhir terasa di ruangan. Permohonan menempatkan orang sebagai penjaga gerbang. Denah pilihan mengajaknya berdiri di sampingmu.') +
        p('Penolakan pun menjadi lebih bermutu. Orang yang menjawab “biarkan dulu” setelah membaca harganya sudah tahu apa yang ia terima. Ketika pembayaran macet lagi bulan berikutnya, tidak ada yang merasa dikejutkan, dan pembicaraan ulang bisa langsung mulai dari lembar yang sama. Bandingkan dengan izin yang ditolak: setiap kejadian baru memulai perdebatan dari awal.') },
      { id: 'renovasi', title: 'Tukang yang membawa tiga harga', body:
        p('Atap rumahmu bocor. Tukang pertama berkata, “Atapnya harus diganti semua, Pak, dua belas juta. Bagaimana?” Kamu akan berkata, “Nanti dulu.”',
          'Tukang kedua berkata, “Kalau dibiarkan, kayu di atas kamar anak akan lapuk, mungkin dua musim hujan lagi. Kalau ditambal di dua titik, sejuta, tahan setahunan. Kalau diganti semua, dua belas juta, dan tidak perlu dipikirkan lagi. Kalau saya, tambal dulu, ganti setelah lebaran.” Harganya sekadar contoh.',
          'Tukang kedua tidak lebih pandai merayu. Ia memindahkan pengetahuannya ke kepalamu, sehingga kamu bisa memutuskan sesuai isi dompet dan rencana hidupmu, dua hal yang tidak ia ketahui.') +
        p('Perhatikan pula bahwa tukang kedua menyebut sarannya paling akhir. Kalau ia membukanya dengan “tambal saja, Pak”, kamu akan bertanya-tanya apakah ada yang ia sembunyikan. Karena ketiga jalan sudah terbentang, sarannya terdengar seperti pendapat orang yang ingin menolong.') },
      { id: 'kenapa', title: 'Kenapa cara ini lebih jujur', body:
        p('Kamu memegang pengetahuan tentang kode. Orang lain memegang pengetahuan tentang uang, janji kepada pelanggan, dan musim ramai. Permintaan izin menyembunyikan pengetahuanmu di balik satu angka. Pilihan membukanya, lalu mengundang pengetahuan mereka masuk.',
          'Hasilnya kadang pilihan keempat yang tidak terpikir olehmu. “Kalau pembayaran lewat transfer saja yang dibenahi dulu, bisa? Itu yang paling banyak dipakai.” Usul seperti itu hanya bisa datang dari orang yang tahu perilaku pembelinya, dan hanya muncul kalau ia diberi ruang untuk memilih.') +
        p('Ada keuntungan yang baru terasa kemudian. Ketika keputusan diambil bersama, akibatnya juga ditanggung bersama. Kalau pilihan sedang ternyata meninggalkan sisa masalah, tidak ada yang berkata “kan kamu yang minta”. Sisa itu sudah tertulis di kertas yang kalian baca berdua.') },
      { id: 'retak', title: 'Di mana cara ini menjadi buruk', body:
        ul(b('Pilihan umpan.') + ' Dua pilihan sengaja dibuat konyol supaya yang ketiga menang. Sekali ketahuan, semua lembarmu dicurigai.',
          b('Terlalu banyak.') + ' Tujuh pilihan memindahkan pekerjaan menyaring kepada orang yang paling tidak siap melakukannya.',
          b('Menyerahkan hal yang tidak boleh ditawar.') + ' Menyimpan kata sandi dengan aman tidak perlu dijadikan pilihan A, B, C. Itu bagian dari mengerjakan dengan benar.',
          b('Tanpa saran.') + ' Orang akan bertanya-tanya apakah kamu tidak punya pendapat, atau tidak berani menyebutnya.') +
        p('Batas ketiga yang paling penting dijaga. Kalau kamu menawarkan pilihan yang tidak aman, suatu hari pilihan itu akan diambil, dan kamu yang menuliskannya di kertas.') },
      { id: 'latih', title: 'Latihan dengan permintaan terakhirmu', body:
        p('Ambil permintaan terakhir yang ditolak. Tulis ulang diawali “Kalau kita biarkan, ...”. Lanjutkan dengan versi terkecil yang masih menghentikan sesuatu, lalu versi lengkapnya. Kalau kalimat pertama sulit diisi, mungkin penolakannya memang beralasan. Kalau kalimat kedua sulit diisi, kamu belum mencari jalan tengahnya, dan jalan tengah itu sering menjadi yang akhirnya dipilih.') +
        quote('“Kalau dibiarkan, sekitar satu dari seratus pembayaran perlu dicek manual. Kalau dikerjakan dua hari, pengecekannya otomatis walaupun penyebabnya tetap ada. Kalau tiga pekan, penyebabnya hilang.”') +
        p('Angka di atas contoh, dan kerangkanya bisa kamu pakai hari ini. Tiga kalimat, tiga harga, dan tidak ada kata “boleh”.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w33-28-kalau-tidak-total-percuma',
    title: '“Kalau Tidak Dibenahi Total, Percuma”',
    excerpt: 'Keyakinan ini terdengar seperti standar tinggi. Sering kali ia membuat masalah yang bisa dihentikan dalam empat hari terus berlangsung setahun penuh.',
    tags: ['Utang teknis', 'Prioritas'],
    lead: 'Tambalan terasa seperti menyerah. Maka kita menolak tambalan, menunggu izin untuk pembenahan besar, dan sementara menunggu, tidak ada apa pun yang membaik.',
    sections: [
      { id: 'daya', title: 'Daya tarik kata “total”', body:
        p('Aplikasi penggajian sebuah pabrik garmen sering salah menghitung lembur pada tanggal merah. Kamu sudah melihat isinya, dan memang seluruh perhitungannya perlu ditata ulang. Menambal bagian tanggal merah saja terasa seperti mengecat dinding yang retak.',
          'Perasaan itu lahir dari pengalaman yang sah. Kamu pernah melihat tambalan di atas tambalan, sampai tidak ada yang berani menyentuhnya. Kamu juga tahu bahwa “nanti dibereskan” sering berarti tidak pernah.',
          'Maka muncullah rumus: kerjakan sekaligus, atau tidak usah. Rumus itu melindungi harga diri teknismu. Yang tidak dilindungi adalah penjahit yang bulan ini kekurangan upah lembur.') },
      { id: 'hitung', title: 'Bandingkan dengan yang benar-benar terjadi', body:
        p('Pembenahan total hampir selalu dibandingkan dengan tambalan. Perbandingan itu keliru, karena pembenahan total sering tidak disetujui. Pilihan nyatanya lebih seperti ini:') +
        story('Dua jalan selama setahun', 'Contoh alur. Jalan kedua terlihat kurang indah, dan lebih banyak yang membaik.',
          { at: 'Jalan 1', title: 'Menunggu izin tiga pekan', text: 'Ditolak di kuartal pertama, dijanjikan di kuartal ketiga, tergeser lagi. Salah hitung berlangsung dua belas bulan.', mood: 'down' },
          { at: 'Jalan 2', title: 'Tambal tanggal merah', text: 'Empat hari kerja. Salah hitung berhenti sejak bulan kedua.', mood: 'up' },
          { at: 'Bulan 4', title: 'Permintaan kedua', text: '“Yang kemarin beres, ya.” Waktu untuk membenahi hitungan potongan disetujui.', tag: 'kepercayaan', mood: 'up' },
          { at: 'Bulan 9', title: 'Permintaan ketiga', text: 'Dua bagian paling menyakitkan sudah tertata. Sisanya tidak lagi mendesak.', mood: 'up' }) +
        p('Jalan pertama jarang terasa sebagai kegagalan saat dijalani. Setiap penundaan punya alasan yang masuk akal, dan rancangan besarmu malah makin matang di atas kertas. Baru ketika kamu menghitung slip gaji yang harus dikoreksi selama setahun, terlihat berapa yang sebenarnya dibayar untuk menunggu jawaban yang sempurna. Yang membayarnya pun orang lain: penjahit yang menunggu kekurangan upahnya, dan petugas gaji yang menghitung ulang dengan tangan setiap akhir bulan.') },
      { id: 'modal', title: 'Tambalan membangun modal', body:
        p('Orang yang belum pernah melihat hasil pembenahan diminta percaya pada janjimu. Orang yang sudah melihat satu masalah nyata berhenti punya alasan sendiri untuk percaya. Karena itu, langkah kecil pertama sebaiknya dipilih dari hal yang paling dirasakan orang, walaupun secara teknis bagian lain lebih mengganggumu.',
          'Tambalan juga mengajarkan sesuatu. Setelah empat hari berada di dalam perhitungan lembur, kamu tahu persis bagian mana yang benar-benar menyulitkan. Rancangan besar yang dibuat sebelum itu biasanya memuat beberapa perbaikan yang ternyata tidak diperlukan.') },
      { id: 'syarat', title: 'Tambalan yang baik punya syarat', body:
        p('Tidak semua tambalan pantas dibela. Yang baik memenuhi empat hal:') +
        table(['Syarat', 'Contoh pada penggajian'],
          ['Menghentikan satu masalah sampai tuntas', 'Semua lembur tanggal merah benar, termasuk giliran malam'],
          ['Tidak mempersulit pembenahan nanti', 'Aturan tanggal merah dikumpulkan di satu tempat'],
          ['Bisa diperiksa', 'Dicocokkan dengan hitungan manual tiga bulan'],
          ['Sisanya ditulis', '“Lembur akhir pekan masih memakai cara lama”']) +
        p('Syarat terakhir menjagamu dari bahaya yang paling umum: semua orang mengira urusannya sudah selesai. Tulis apa yang belum beres di tempat yang dibaca pengambil keputusan, tidak hanya di komentar kode.') +
        p('Berikan juga tanggal untuk menengok sisanya. “Dilihat lagi setelah dua kali penggajian” sudah cukup. Pada tanggal itu, tanyakan apakah bagian yang tetap jelek memang masih mengganggu. Kadang jawabannya tidak, dan pembenahan besar yang dulu terasa wajib ternyata boleh dilupakan. Kadang jawabannya ya, dan sekarang kamu punya dua bulan catatan sebagai bahan.') },
      { id: 'benar', title: 'Kapan sekaligus memang lebih baik', body:
        p('Ada pekerjaan yang tidak bisa dicicil tanpa menjadi lebih buruk. Mengganti cara menyimpan mata uang, misalnya, berbahaya kalau separuh data memakai cara lama dan separuh cara baru tanpa penanda yang jelas. Ada pula bagian yang begitu kecil sehingga menulis ulang seluruhnya lebih cepat daripada mencari letak tambalannya.',
          'Dan ada titik ketika tambalan kelima di tempat yang sama menjadi bukti. Bila dalam setengah tahun kamu kembali berkali-kali ke bagian yang sama, hitung total harinya. Angka itu adalah alasan terbaik untuk mengusulkan pembenahan menyeluruh, jauh lebih kuat daripada keluhan bahwa kodenya jelek.') },
      { id: 'ganti', title: 'Ganti kalimatnya', body:
        p('Setiap kali kalimat “percuma kalau tidak total” terlintas, coba lanjutkan dengan satu pertanyaan: ' + b('percuma bagi siapa?') + ' Bagi kodenya mungkin iya, karena tetap kusut. Bagi orang yang menerima slip gaji besok, empat hari kerjamu sama sekali tidak percuma.',
          'Lalu tulis dua daftar di kertas yang sama: yang berhenti sesudah tambalan, dan yang tetap jelek. Kalau daftar pertama berisi hal yang dikeluhkan orang dan daftar kedua hanya berisi hal yang mengganggumu, kamu sudah tahu harus mulai dari mana.') +
        p('Kirim daftar pertama lebih dulu kepada orang yang menunggu perbaikannya, dan simpan daftar kedua untuk tiketmu sendiri.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w33-29-susun-biarkan-tambal-benahi',
    title: 'Menyusun Lembar “Biarkan, Tambal, Benahi” dalam 45 Menit',
    excerpt: 'Panduan mengisi tiga pilihan untuk satu masalah teknis, dengan contoh depot air galon, uji pilihan umpan, dan templat yang tinggal disalin.',
    tags: ['Pengambilan keputusan', 'Latihan'],
    lead: 'Siapkan satu masalah teknis yang sudah lama ingin kamu ajukan. Pada akhir latihan, kamu punya selembar kertas yang bisa dibahas besok pagi.',
    sections: [
      { id: 'masalah', title: 'Menit 0–10: rumuskan masalahnya', body:
        p('Tulis satu kalimat tentang yang dialami orang. Contoh kita datang dari aplikasi langganan depot air galon: “Pelanggan yang mengubah jadwal kadang tetap dikirimi galon pada hari lama.”',
          'Tambahkan ukurannya kalau ada. Misalnya sembilan kali bulan lalu, menurut catatan retur pengantar. Kalau kalimatmu masih menyebut nama tabel atau kelas, kamu baru menulis penyebabnya. Naikkan satu tingkat sampai ada orang di dalamnya.') +
        p('Periksa juga apakah kamu sedang memegang satu masalah atau beberapa. “Jadwal kacau, tagihan salah, dan pengantar bingung” adalah tiga lembar yang dipaksakan menjadi satu. Pilih yang paling sering dikeluhkan. Dua yang lain boleh menunggu gilirannya, dan bisa jadi ikut hilang setelah yang pertama ditangani.') },
      { id: 'biarkan', title: 'Menit 10–18: isi “Biarkan”', body:
        p('Banyak orang mengisi pilihan ini asal-asalan karena tidak berniat memilihnya. Kerjakan dengan sungguh-sungguh. Tanyakan: apa yang akan terus terjadi, siapa yang menanganinya, dan apakah ada rencana yang memperbesarnya?') +
        quote('“Sekitar sembilan pengiriman salah sebulan. Pengantar membawa pulang galonnya dan admin meminta maaf lewat pesan. Jumlahnya akan mengikuti jumlah pelanggan. Tidak ada rencana lain yang memperparah.”') +
        p('Kalimat terakhir mengecilkan urgensi, dan tetap ditulis. Kalau setelah diisi pilihan ini tampak cukup baik, dengarkan. Mungkin memang ini jawabannya.') },
      { id: 'tambal', title: 'Menit 18–30: cari “Tambal”', body:
        p('Ini bagian yang paling membutuhkan pikiran. Tutup rancangan besarmu dan tanyakan: seandainya hanya ada tiga hari, apa yang akan kulakukan supaya galon tidak salah kirim?') +
        ul('Bisakah masalahnya dicegah di satu titik? Misalnya, daftar kirim dibuat ulang setiap subuh dari jadwal terbaru.',
          'Bisakah masalahnya dideteksi? Misalnya, daftar pelanggan yang mengubah jadwal ditandai untuk diperiksa admin.',
          'Bisakah pemicunya dibatasi? Misalnya, perubahan hanya berlaku mulai lusa.') +
        p('Tulis yang terbaik dengan tiga keterangan: berapa hari, masalah mana yang berhenti, dan apa yang tetap jelek. Untuk contoh kita: tiga hari; salah kirim akibat ubah jadwal berhenti; perubahan setelah subuh masih harus ditelepon, dan jadwal tetap tersimpan di dua tempat.') +
        p('Kalau tidak satu pun dari ketiga pertanyaan itu menghasilkan jalan, tanyakan kepada orang yang menanganinya setiap hari. Admin depot mungkin sudah punya cara sendiri, misalnya menulis nama pelanggan yang berubah jadwal di papan. Tambalan yang baik sering berupa siasat manusia yang dipindahkan ke dalam aplikasi, lengkap dengan urutan kerjanya.') },
      { id: 'benahi', title: 'Menit 30–37: taksir “Benahi”', body:
        p('Sekarang barulah versi lengkapnya: jadwal disimpan di satu tempat dan dibaca oleh semua bagian. Tulis sebagai rentang, dua sampai tiga pekan, karena pekerjaan sebesar ini hampir selalu menyimpan kejutan.',
          'Lalu jawab pertanyaan yang sering dihindari: apa yang harus mundur karenanya? Sebutkan namanya. “Fitur bayar langganan tahunan mundur dari Maret ke April.” Tanpa baris ini, pembaca akan mengira tiga pekan itu datang dari langit.') +
        table(['', 'Biarkan', 'Tambal', 'Benahi'],
          ['Waktu', '0', '3 hari', '2–3 pekan'],
          ['Yang berhenti', 'Tidak ada', 'Salah kirim karena ubah jadwal', 'Semua selisih jadwal'],
          ['Yang tetap', '9 salah kirim sebulan', 'Perubahan mendadak, data ganda', 'Hampir tidak ada'],
          ['Yang mundur', 'Tidak ada', 'Tidak ada', 'Langganan tahunan']) },
      { id: 'saran', title: 'Menit 37–45: saran dan uji umpan', body:
        p('Tulis satu kalimat: “Saranku [pilihan], karena [alasan yang dirasakan orang].” Untuk depot: “Saranku Tambal, karena salah kirim berhenti pekan ini tanpa menahan langganan tahunan.”',
          'Kemudian uji kejujurannya. Tutup kalimat saranmu dan minta seorang rekan membaca ketiga pilihan. Tanyakan mana yang ia kira kamu inginkan. Kalau ia menebak dengan cepat karena dua pilihan lain tampak konyol, perbaiki. Setiap pilihan harus bisa dipilih oleh orang yang waras dalam keadaan tertentu.') +
        checks('Periksa sebelum dibawa',
          '“Biarkan” ditulis dengan sungguh-sungguh dan punya akibat yang jelas.',
          '“Tambal” menghentikan satu masalah sampai tuntas.',
          'Taksiran “Benahi” berupa rentang.',
          'Yang mundur disebut namanya.',
          'Kekurangan pilihan favoritku ditulis sepanjang yang lain.') +
        p('Kalau rekanmu tidak bisa menebak, jangan khawatir bahwa lembarnya terlalu datar. Itu tanda yang baik. Sekarang buka kalimat saranmu dan lihat apakah alasannya meyakinkan dia. Reaksinya memberimu gambaran tentang pertanyaan yang akan muncul besok pagi, selagi masih ada waktu untuk menyiapkan jawabannya.') },
      { id: 'templat', title: 'Templat untuk disalin', body:
        quote(b('Masalah:') + ' [yang dialami orang, seberapa sering, sumbernya]', b('Biarkan:') + ' yang terus terjadi [ ... ]', b('Tambal:') + ' [ ] hari, yang berhenti [ ... ], yang tetap jelek [ ... ]', b('Benahi:') + ' [ ] pekan, yang berhenti [ ... ], yang mundur [ ... ]', b('Saranku:') + ' [ ... ] karena [ ... ]') +
        p('Bawa dalam bentuk satu halaman, dan simpan rinciannya terpisah. Kalau pembahasannya selesai dengan pilihan yang tidak kamu sarankan, lembar ini tetap berhasil. Tugasnya membuat orang memilih dengan mata terbuka.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w33-30-menyarankan-yang-bukan-favorit',
    title: 'Pernah Menyarankan Solusi yang Bukan Favoritmu?',
    excerpt: 'Melepaskan pilihan yang kamu sukai demi keadaan adalah keterampilan tersendiri. Pertanyaan untuk meninjau keputusan itu, juga saat kamu gagal melepaskannya.',
    tags: ['Refleksi', 'Pengambilan keputusan'],
    lead: 'Arsitek yang baik kadang menyarankan atap seng, walaupun yang ia impikan genting tanah liat. Ada pemilik rumah yang harus pindah sebelum musim hujan.',
    sections: [
      { id: 'cari', title: 'Temukan satu keputusan', body:
        p('Ingat satu kali kamu menyarankan jalan yang secara teknis tidak kamu sukai. Mungkin memakai layanan jadi padahal ingin membuat sendiri, menambal padahal ingin menulis ulang, atau memilih alat membosankan yang sudah dikenal tim.',
          'Kalau tidak ada yang teringat, itu juga jawaban. Bisa jadi keadaan selalu kebetulan cocok dengan seleramu. Bisa juga seleramu yang selama ini diberi jubah alasan. Coba cari dari sisi lain: kapan terakhir kali kamu mendebat keras untuk pilihan tertentu, dan apa yang akan hilang darimu seandainya kalah?') },
      { id: 'lepas', title: 'Apa tepatnya yang kamu lepaskan?', body:
        p('Sebutkan dengan rinci. “Solusi yang lebih bagus” terlalu kabur untuk dipelajari.') +
        table(['Yang dilepas', 'Yang bisa kamu tanyakan'],
          ['Kerapian kode', 'Seberapa sering kerapian itu akan dipakai orang lain?'],
          ['Kesempatan belajar alat baru', 'Bisakah dipelajari di tempat yang risikonya kecil?'],
          ['Pekerjaan yang sudah dimulai', 'Kalau dimulai hari ini, apakah aku tetap memilihnya?'],
          ['Pengakuan sebagai pemilik ide', 'Kalau orang lain yang mengusulkan, apakah aku masih membelanya?']) +
        p('Dua baris terbawah lebih sulit diakui. Tidak ada salahnya ingin dikenal atau ingin menyelesaikan apa yang dimulai. Keinginan itu hanya perlu tampil dengan namanya sendiri, supaya tidak menyamar sebagai alasan teknis.') +
        p('Tanyakan juga apa yang kamu dapatkan sebagai gantinya. Waktu tidur yang lebih panjang, rekan yang tidak perlu belajar alat baru menjelang rilis, atau kepercayaan dari orang yang tahu kamu mengalah pada keadaan. Daftar yang hanya memuat kehilangan akan membuat keputusan itu selalu terasa pahit, padahal ceritanya baru separuh.') },
      { id: 'alasan', title: 'Alasanmu waktu itu apa?', body:
        ul(b('Keadaannya memang lebih cocok.') + ' Waktu sempit, tim kecil, atau masalahnya kecil. Ini pilihan yang matang, dan patut dicatat supaya bisa diulang.',
          b('Kamu lelah berdebat.') + ' Hasilnya mungkin sama, asalnya berbeda. Pertimbanganmu tidak pernah benar-benar sampai ke meja.',
          b('Kamu menebak keinginan atasan.') + ' Orang lain jadi mengira itu penilaianmu yang jujur, dan mereka memutuskan berdasarkan kesan yang keliru.') +
        p('Dari luar, ketiganya terlihat identik: kamu berkata “pakai yang B saja”. Hanya kamu yang tahu mana yang terjadi. Kalau jawabannya yang kedua atau ketiga, sarannya boleh jadi tetap benar, tetapi kamu berutang penjelasan yang lebih lengkap.') +
        p('Penjelasan itu masih bisa diberikan sekarang, terutama kalau pilihannya masih dipakai setiap hari oleh orang yang mengira kamu benar-benar menyukainya.') },
      { id: 'hasil', title: 'Bagaimana hasilnya?', body:
        p('Nilai dua hal secara terpisah: mutu keputusan dan mutu hasil. Keputusan yang baik bisa berakhir buruk karena keadaan berubah, dan keputusan yang ceroboh bisa selamat karena beruntung.') +
        quad('Dua ukuran yang sering tercampur', 'Tentukan dulu letak keputusanmu, baru ambil pelajarannya.',
          ['Hasil buruk', 'Hasil baik'], ['Dipikirkan matang', 'Asal pilih'],
          [['Terima, catat', 'Keadaan berubah; caranya tetap layak diulang'], ['Ulangi caranya', 'Simpan alasannya untuk lain kali'],
            ['Perbaiki caranya', 'Pelajaran paling jelas'], ['Hati-hati', 'Jangan disangka kepandaian']], 1) +
        p('Letak keputusanmu mungkin bergeser setelah dilihat begini. Tambalan yang kamu sesali karena enam bulan kemudian harus diganti bisa jadi keputusan yang tepat, sebab enam bulan itu dipakai untuk hal yang lebih penting.') },
      { id: 'sekarang', title: 'Apakah kamu masih kesal?', body:
        p('Rasa mengganjal yang bertahan lama biasanya menunjuk sesuatu. Mungkin janji “nanti dibenahi” tidak pernah ditepati, dan kamu yang setiap hari berurusan dengan sisanya. Itu alasan yang baik untuk membuka percakapan lagi, dengan membawa apa yang terjadi sejak saat itu.',
          'Mungkin juga ganjalannya hanya tentang selera. Kodenya bekerja, orangnya senang, dan kamu tetap mengernyit setiap kali membukanya. Kamu boleh tidak menyukainya. Kamu juga boleh berhenti menganggapnya masalah yang harus diselesaikan orang lain.') +
        checks('Tanda kamu sudah berdamai dengannya',
          'Aku bisa menjelaskan alasannya tanpa nada menyindir.',
          'Aku akan menyarankan hal yang sama dalam keadaan yang sama.',
          'Aku tahu tanda apa yang akan membuatku mengusulkan perubahan.',
          'Aku merawat pilihan itu sebaik pilihan favoritku.') +
        p('Cobalah membuka kembali kodenya atau dokumennya dengan mata orang baru. Apakah ia benar-benar seburuk yang kamu ingat, atau kekecewaan waktu itu ikut mewarnainya? Kadang pilihan yang dulu kamu anggap kompromi ternyata menua dengan baik.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Untuk saran berikutnya, tulis dua kalimat sebelum bicara: “Yang aku suka: ...” dan “Yang cocok untuk keadaan ini: ...”. Kalau isinya sama, periksa sekali lagi apakah kalimat kedua benar-benar kamu pikirkan. Kalau berbeda, kamu sudah melakukan bagian tersulitnya, dan tinggal menyampaikan yang kedua dengan tenang.',
          'Simpan pasangan kalimat itu beserta tanggalnya. Setelah lima atau enam kali, kamu akan melihat ke arah mana seleramu biasanya condong, dan pengetahuan itu membuat saranmu berikutnya lebih jernih.') },
    ],
  },
];
