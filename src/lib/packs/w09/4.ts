import { p, ul, ol, b, c, pre, h3, table, fig, node, ask, arr, row, story, vs, checks, chat, anatomy, dots, quote } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w09-19-besok-jam-tujuh-kita-putuskan',
    title: 'Besok Jam Tujuh Kita Putuskan',
    excerpt: 'Semua sudah siap dan tombolnya tinggal ditekan. Kenapa menutup laptop malam ini sering menjadi langkah rilis yang paling masuk akal, dan kapan tidak.',
    tags: ['Rilis', 'Pengambilan keputusan'],
    lead: 'Ada satu perbaikan kecil yang belum terkirim, satu pertanyaan yang belum terjawab, dan jam yang hampir menunjuk tengah malam. Dari luar, menekan tombol terlihat seperti menyelesaikan pekerjaan. Coba lihat apa yang sebenarnya kamu tukar.',
    sections: [
      { id: 'tarikan', title: 'Tombol yang seolah memanggil', body:
        p('Kamu sudah bekerja sejak pagi. Versi baru aplikasi tiket bus sudah terpasang di server uji, pengumumannya sudah dibuat, dan perbaikan terakhirmu hanya satu syarat pada hitungan kursi. Jarakmu dengan kata “selesai” tinggal satu klik.',
          'Pada titik ini menunda terasa seperti kemunduran. Semua usaha hari ini seakan menggantung semalaman. Padahal usaha itu tidak hilang. Kodenya tetap di tempatnya besok pagi, tidak berkurang satu huruf pun.',
          'Yang membuatmu ingin menekan tombol biasanya campuran dari beberapa hal: ingin pulang dengan perasaan tuntas, tidak enak pada rekan yang ikut menunggu, dan takut besok ada hambatan baru. Semuanya wajar. Tidak satu pun menjawab pertanyaan apakah perubahan ini benar.') },
      { id: 'pagi', title: 'Apa yang muncul pada pukul tujuh', body:
        p('Sekarang bayangkan kamu memilih tidur. Paginya kamu membuka baris yang sama:') +
        pre('kursi dianggap kosong jika tiketnya\n  berstatus "batal"\n  atau berstatus "menunggu pembatalan"') +
        p('Semalam kalimat itu terbaca sebagai “kursi yang dibatalkan jadi kosong”. Pagi ini matamu berhenti di bagian kedua. Menunggu pembatalan berarti belum batal. Petugas masih bisa menolaknya, misalnya karena bus hampir berangkat, dan tiket itu berlaku lagi.',
          'Artinya ada jeda ketika satu kursi terlihat bebas padahal pemiliknya masih sah. Orang lain bisa membelinya. Dua penumpang datang ke terminal membawa nomor kursi yang sama.') +
        story('Satu kursi, dua pemilik', 'Tiap langkah tampak wajar. Kesalahannya hanya terlihat kalau langkahnya dibaca berurutan.',
          { at: '09.00', title: 'Penumpang A minta batal', text: 'Status tiketnya menjadi menunggu pembatalan.' },
          { at: '09.02', title: 'Kursi tampak kosong', text: 'Syarat yang baru menganggapnya bebas.', mood: 'down' },
          { at: '09.05', title: 'Penumpang B membeli', text: 'Pembayaran berhasil, tiket terbit.' },
          { at: '09.20', title: 'Petugas menolak pembatalan', text: 'Tiket A berlaku lagi. Kini kursinya milik dua orang.', mood: 'down' }) +
        p('Tidak ada alat canggih yang menemukan masalah ini. Layarnya sama, kodenya sama, orangnya juga sama. Kamu hanya membacanya dengan kepala yang tidak lagi terburu-buru.') },
      { id: 'tukar', title: 'Hitung pertukarannya', body:
        p('Keputusan menunda jadi jauh lebih mudah kalau kamu membandingkan dua kerugian secara terang-terangan. Tulis masing-masing dalam satu kalimat.') +
        table(['Pertanyaan', 'Kirim malam ini', 'Putuskan pagi'],
          ['Kalau benar', 'Fitur hidup beberapa jam lebih awal', 'Fitur hidup setelah diperiksa ulang'],
          ['Kalau salah', 'Ketahuan saat orang mulai membeli', 'Ketahuan sebelum menyentuh siapa pun'],
          ['Siapa yang menolong', 'Kamu, dalam keadaan lelah', 'Tim yang sudah bangun'],
          ['Yang dirasakan pengguna malam ini', 'Hampir tidak ada, mereka tidur', 'Hampir tidak ada juga']) +
        p('Baris terakhir sering mengejutkan. Kelebihan yang kamu kejar malam itu, beberapa jam lebih awal, jatuh di waktu ketika hampir tidak ada yang memakainya.') },
      { id: 'jam', title: 'Menunda perlu jam dan orang', body:
        p('Menunda tanpa ujung hanya memindahkan kegelisahan. Karena itu bagian terpenting dari kalimat “kita tidur dulu” adalah sambungannya: “besok jam tujuh kita putuskan”. Ada waktu, ada orang yang memutuskan, dan ada pertanyaan yang harus dijawab sebelum itu.',
          'Pilih jam yang masih menyisakan ruang. Kalau penjualan dibuka pukul sepuluh, keputusan pukul setengah sepuluh hanya memindahkan panik dari malam ke pagi. Keputusan pukul tujuh memberi waktu untuk memperbaiki, menguji, atau dengan tenang membuka penjualan memakai versi lama.',
          'Siapkan juga jawaban untuk hasil yang paling tidak kamu sukai. Kalau pagi nanti keputusannya “tidak jadi”, apa yang dikatakan kepada orang yang sudah menunggu fiturnya? Kalimat itu lebih mudah ditulis sebelum kamu membutuhkannya.') },
      { id: 'batas', title: 'Saat menunggu pagi justru salah', body:
        p('Tidak semua hal boleh dibawa tidur. Kalau pembayaran sedang gagal, data pelanggan sedang bocor, atau pesanan terus tercatat ganda, setiap jam menambah korban. Di situ tindakan malam itu juga lebih aman, dengan perbaikan sekecil mungkin dan satu orang lain ikut membaca. Sering kali tindakan terkecilnya adalah mematikan fitur yang rusak.',
          'Bedakan dua hal ini dengan satu pertanyaan: ' + b('apakah keadaan memburuk selama aku tidur?') + ' Kalau ya, kerjakan. Kalau keadaannya diam saja sampai pagi, kamu sedang berhadapan dengan rasa ingin selesai.',
          'Ada satu jebakan lagi. Tidur tidak memperbaiki apa pun kalau paginya kamu langsung menekan tombol tanpa membaca. Malam memberi jarak, dan jarak itu baru berguna ketika kamu membuka perubahan tadi lalu membacanya pelan-pelan dari atas.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w09-20-kopi-pagi-dan-kata-atau',
    title: 'Kopi Pagi dan Satu Kata “atau” yang Mencurigakan',
    excerpt: 'Semalam kodenya terasa beres. Pagi ini ada bagian yang membuatmu berhenti membaca. Kenali momen itu dan pakai sepuluh menit pertamanya dengan benar.',
    tags: ['Review kode', 'Kebiasaan kerja'],
    lead: 'Laptop baru dibuka, kopi masih terlalu panas, dan kamu hanya berniat melirik perubahan semalam sebelum mengirimnya. Lalu matamu tersangkut di satu kata.',
    sections: [
      { id: 'tersangkut', title: 'Berhenti di tengah kalimat', body:
        p('Aplikasi klinik tempatmu bekerja mengirim pengingat kontrol. Kemarin malam kamu memperbaiki keluhan bahwa beberapa pasien tidak menerima pesan. Syarat barunya pendek: kirim pengingat ke pasien yang jadwalnya besok, atau yang jadwalnya belum dikonfirmasi.',
          'Semalam itu terdengar tepat. Pagi ini kamu membacanya lagi dan berhenti di “atau”. Belum dikonfirmasi untuk kapan? Jadwal bulan depan juga belum dikonfirmasi. Permintaan yang masuk lima menit lalu juga belum.',
          'Kalau dikirim, ratusan orang bisa menerima pesan “besok Anda dijadwalkan kontrol” padahal jadwalnya masih lama. Rasanya seperti menginjak anak tangga yang ternyata tidak ada.') },
      { id: 'tanda', title: 'Tanda kecil yang jangan dilewatkan', body:
        p('Momen ini jarang datang sebagai peringatan keras. Bentuknya lebih mirip rasa mengganjal, dan mudah ditepis karena kamu sudah telanjur menganggap pekerjaan ini selesai. Perhatikan kalau salah satu dari ini terjadi:') +
        ul('Kamu membaca satu baris dua kali tanpa sengaja.',
          'Kamu harus mengingat-ingat kenapa sebuah syarat ada di sana.',
          'Dalam hati kamu berkata “harusnya sih aman”.',
          'Kamu ingin cepat menggulir ke bagian berikutnya.',
          'Penjelasanmu butuh kata “kecuali” lebih dari satu kali.') +
        p('Rasa mengganjal itu informasi. Kamu belum tahu apakah ada yang salah, tetapi kamu sudah tahu tempat memeriksanya, dan itu menghemat banyak waktu.') },
      { id: 'sebenarnya', title: 'Dari mana kesalahannya datang', body:
        p('Semalam kamu mengejar satu keluhan: ada pasien yang tidak menerima pesan. Semua pikiranmu mengarah ke orang yang terlewat. Maka kamu melonggarkan syarat sampai mereka ikut masuk, dan uji cobamu pun memakai pasien yang tadinya terlewat.',
          'Yang tidak ikut terbayang adalah orang yang seharusnya tetap di luar. Kesalahan jenis ini sering muncul pada perbaikan malam hari, sebab perbaikannya memang menjawab keluhan. Keluhan lama hilang, keluhan baru lahir di sisi sebaliknya.') +
        vs('Dua arah pemeriksaan', 'Yang kamu cek semalam', 'Yang perlu dicek pagi ini',
          ['Pasien terlewat sekarang masuk', 'Siapa lagi yang ikut masuk?'],
          ['Satu data uji berhasil', 'Berapa total penerima pesannya?'],
          ['Keluhannya terjawab', 'Keluhan baru apa yang mungkin muncul?']) },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Godaan pertama adalah langsung menambah satu syarat lagi supaya cepat beres. Tahan sebentar. Itu cara yang sama yang membawamu ke sini.') +
        ol(`${b('Menit 1.')} Pastikan perubahan itu belum terkirim ke mana pun. Kalau ada pengiriman terjadwal, matikan dulu.`,
          `${b('Menit 2 sampai 4.')} Tulis aturannya dalam bahasa sehari-hari: siapa yang harus menerima, siapa yang tidak boleh.`,
          `${b('Menit 5 sampai 7.')} Hitung tanpa mengirim. Jalankan pencariannya di data uji dan lihat jumlahnya. Kalau biasanya puluhan lalu sekarang ratusan, kamu sudah mendapat jawabannya.`,
          `${b('Menit 8 sampai 9.')} Ambil tiga nama dari hasil itu secara acak. Untuk tiap nama, jelaskan kenapa ia pantas menerima pesan.`,
          `${b('Menit 10.')} Kabari rekanmu apa yang ditemukan dan kapan perbaikannya bisa dibaca bersama.`) +
        p('Cek jumlah itu murah dan sering paling jujur. Kodenya bisa terlihat benar, sementara angkanya sudah lebih dulu berteriak.') },
      { id: 'cerita', title: 'Cara menyampaikannya', body:
        p('Mungkin kamu malu karena semalam sudah bilang aman. Sebenarnya kabar ini kabar baik: kesalahannya ketemu di mejamu. Tulis singkat, sebut akibat yang terhindar, dan beri waktu yang jelas.') +
        chat('Pesan pagi yang cukup', 'Tiga hal: apa yang ketemu, akibatnya, dan langkah berikutnya.',
          { who: 'Kamu', text: 'Syarat semalam ternyata terlalu longgar. Pasien yang jadwalnya masih bulan depan ikut kena pengingat.', me: true },
          { who: 'Kamu', text: 'Belum terkirim. Versi yang benar siap dibaca jam 10, boleh minta matamu?', me: true },
          { who: 'Rekan', text: 'Boleh. Kirim juga jumlah penerimanya ya.' }) +
        p('Perhatikan permintaan rekan itu. Mulai sekarang jumlah penerima bisa menjadi bagian dari setiap perubahan pengingat. Satu pagi yang agak memalukan berubah menjadi kebiasaan yang melindungi pagi-pagi berikutnya.',
          'Bagaimana kalau setelah diperiksa ternyata syaratnya benar? Tidak masalah. Sepuluh menitmu tidak sia-sia, karena kini kamu bisa mengirimnya dengan alasan, dan kopinya sudah cukup dingin untuk diminum.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w09-21-membaca-kode-sendiri-seperti-orang-asing',
    title: 'Membaca Kode Sendiri Seperti Orang Asing',
    excerpt: 'Kenapa tulisan semalam terasa benar lalu pagi harinya tampak janggal? Tentang jarak, maksud yang memudar, dan cara meminjam mata orang lain dari dirimu.',
    tags: ['Review kode', 'Cara berpikir'],
    lead: 'Kamu bisa menemukan salah ketik di tulisan orang dalam sekejap, lalu melewatkan salah ketik di tulisanmu sendiri tiga kali berturut-turut. Kode bekerja dengan cara yang sama.',
    sections: [
      { id: 'maksud', title: 'Kepala yang masih penuh maksud', body:
        p('Sesaat setelah menulis, kamu tidak benar-benar membaca. Kamu mencocokkan. Di kepalamu sudah ada niatnya, dan mata cukup mencari tanda bahwa niat itu tertulis di sana. Begitu ada kemiripan, otak berkata cocok dan berpindah ke baris berikutnya.',
          'Ambil contoh perhitungan denda perpustakaan:') +
        pre('hariTelat = hariIni - tanggalKembali\ndenda = hariTelat * 1000') +
        p('Penulisnya melihat “telat tiga hari, denda tiga ribu”. Itu memang yang ia maksud. Pembaca lain mungkin bertanya: kalau bukunya dikembalikan dua hari lebih awal, apakah dendanya minus dua ribu? Pertanyaan itu sederhana, tetapi hampir tidak bisa muncul di kepala yang masih sibuk dengan buku terlambat.',
          'Setelah satu malam, niat yang tadinya terang mulai memudar. Kamu masih ingat garis besarnya, tetapi detailnya harus dibaca ulang dari tulisan. Pada saat itulah kamu mulai melihat apa yang benar-benar tertulis.') },
      { id: 'kenapa', title: 'Apa yang diubah oleh jarak', body:
        p('Jarak waktu melakukan beberapa hal sekaligus. Tenagamu pulih, jadi kamu sanggup memikirkan kasus aneh. Tekanan untuk selesai berkurang, jadi menemukan masalah tidak lagi terasa seperti hukuman. Konteksnya juga hilang sebagian, jadi kamu dipaksa bertanya “ini maksudnya apa?”.') +
        dots('Kira-kira seberapa jauh jaraknya', 'Titik untuk membandingkan, tanpa pengukuran. Semakin jauh, semakin kamu membaca seperti orang luar.',
          ['Baca ulang langsung', 1, 'Maksudnya masih memenuhi kepala.'],
          ['Setelah makan siang', 2, 'Cukup untuk salah ketik dan nama yang aneh.'],
          ['Setelah tidur', 4, 'Asumsi mulai terlihat sebagai asumsi.'],
          ['Dibaca orang lain', 5, 'Tidak pernah tahu maksudmu sejak awal.']) +
        p('Baris terakhir penting. Tidur meniru sebagian keuntungan pembaca lain, tetapi tidak menggantikannya. Pagi hari kamu tetap orang yang sama dengan pengetahuan yang sama. Kalau kamu salah paham soal aturan denda, kamu akan bangun dengan salah paham itu juga.') },
      { id: 'lain', title: 'Prinsip yang sama di dapur dan surat', body:
        p('Orang yang sejak tadi memasak sulit menilai apakah kuahnya keasinan. Lidahnya sudah terbiasa. Ia minum air, menunggu sebentar, atau memanggil orang yang baru datang untuk mencicipi.',
          'Surat protes yang ditulis saat marah juga begitu. Malam hari setiap kalimatnya terasa adil. Besoknya ada satu paragraf yang membuatmu bersyukur belum menekan kirim. Isi suratnya tidak berubah semalaman. Yang berubah adalah keadaan orang yang membacanya.',
          'Dalam semua contoh itu ada pembuat yang terlalu dekat, dan ada jeda yang mengembalikannya menjadi penilai.') },
      { id: 'tiru', title: 'Kalau tidak ada waktu semalam', body:
        p('Kadang kamu memang tidak punya tujuh jam. Jarak masih bisa dibuat dengan mengubah cara membacanya:') +
        ul(`${b('Ganti tempat.')} Baca di halaman perbandingan perubahan, jangan di editor yang kamu pakai menulis. Susunan baru mematahkan hafalan mata.`,
          `${b('Baca dari akhir.')} Mulai dari hasil, lalu tanya dari mana tiap nilai datang. Ceritanya tidak lagi bisa kamu lompati.`,
          `${b('Ucapkan apa adanya.')} Sebutkan yang tertulis, jangan yang kamu niatkan. “Hari ini dikurangi tanggal kembali, dikali seribu, untuk siapa saja.”`,
          `${b('Beri nilai yang tidak sopan.')} Nol, minus, kosong, sangat besar. Denda untuk buku yang dikembalikan lebih awal langsung ketahuan.`) +
        p('Cara keempat paling murah dan bisa langsung ditulis sebagai pengujian otomatis, sehingga pertanyaannya tetap diajukan walaupun suatu hari kamu lupa.') },
      { id: 'batas', title: 'Kapan jarak tidak menolong', body:
        p('Jarak membantu menemukan ketidakcocokan antara tulisan dan akal sehat. Ia lemah untuk hal yang butuh pengetahuan baru: aturan bisnis yang belum kamu dengar, perilaku server saat ramai, atau dua permintaan yang datang bersamaan. Untuk itu kamu perlu bertanya, mengukur, dan menguji.',
          'Jarak yang terlalu panjang juga merugikan. Setelah tiga minggu, kamu menghabiskan satu jam hanya untuk memahami ulang perubahanmu, dan kode di sekitarnya mungkin sudah bergeser. Satu malam sering terasa pas: cukup lupa untuk membaca dengan jujur, cukup ingat untuk memperbaiki dengan cepat.',
          'Jadi saat berikutnya kamu yakin sebuah baris sudah benar, periksa dulu asal keyakinan itu. Bisa jadi datang dari tulisannya. Bisa jadi datang dari niatmu yang masih hangat.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w09-22-tim-hebat-tidak-pernah-menunda',
    title: 'Mitos: Tim yang Hebat Tidak Pernah Menunda Rilis',
    excerpt: 'Menggeser tanggal sering dibaca sebagai tanda kacau. Bedakan penundaan yang sehat dari yang membusuk, dan kenali kapan kritik soal menunda memang benar.',
    tags: ['Rilis', 'Kerja tim'],
    lead: '“Kok diundur lagi? Belum siap ya?” Pertanyaan itu cukup untuk membuat satu tim memilih merilis sesuatu yang mereka sendiri ragukan. Mari periksa keyakinan di baliknya.',
    sections: [
      { id: 'masuk-akal', title: 'Kenapa mitos ini terasa benar', body:
        p('Dari luar, tanggal adalah satu-satunya hal yang bisa dilihat semua orang. Kepala sekolah yang menunggu fitur pembayaran SPP tidak melihat kode, daftar pengujian, atau obrolan teknismu. Ia melihat tanggal yang dijanjikan lewat begitu saja.',
          'Pengalaman juga ikut membenarkan. Banyak dari kita pernah melihat proyek yang diundur sebulan, lalu sebulan lagi, sampai tidak ada yang berani bertanya. Setelah itu kata “tunda” membawa bau kegagalan, walaupun yang digeser kali ini cuma sehari dengan alasan yang terang.',
          'Lalu ada rasa bangga. Tim yang selalu tepat tanggal terdengar disiplin. Masalahnya, tepat tanggal hanya menyatakan kapan sesuatu keluar. Ia tidak bilang apa-apa tentang keadaan barang yang keluar itu.') },
      { id: 'biaya', title: 'Harga dari gengsi tepat tanggal', body:
        p('Bayangkan malam sebelum fitur SPP dirilis. Ada satu hal yang belum jelas: kalau orang tua membayar dua kali karena jaringan lambat, uang keduanya ke mana? Tidak ada yang tahu. Tetapi tanggal sudah diumumkan, jadi fiturnya dirilis dengan harapan kasus itu jarang.',
          'Sejak saat itu ongkosnya mulai berjalan. Staf tata usaha mencocokkan pembayaran satu per satu. Orang tua menelepon menanyakan uangnya. Dan ada harga yang lebih halus: anggota tim belajar bahwa keraguan tidak mengubah keputusan. Lain kali mereka diam.') +
        quote('Tim yang tidak pernah menunda bisa berarti sangat siap. Bisa juga berarti tidak ada lagi yang berani bilang “aku belum yakin”.') },
      { id: 'dua', title: 'Dua penundaan yang namanya sama', body:
        p('Penundaan yang sehat punya bentuk yang bisa dikenali. Kamu tahu apa yang belum diketahui, siapa yang mencarinya, dan kapan keputusan berikutnya diambil. Penundaan yang membusuk hanya punya perasaan.') +
        table(['Tanda', 'Sehat', 'Membusuk'],
          ['Alasan', 'Satu pertanyaan yang spesifik', '“Belum enak aja”'],
          ['Waktu', 'Besok pukul tujuh', 'Nanti dikabari'],
          ['Pemilik', 'Satu orang mencari jawabannya', 'Semua orang, jadi tidak ada'],
          ['Yang terjadi selama jeda', 'Pertanyaan dikerjakan', 'Fitur tambahan ikut disisipkan'],
          ['Setelahnya', 'Ada keputusan, ya atau tidak', 'Tanggal baru yang juga lewat']) +
        p('Perhatikan baris keempat. Begitu tanggal bergeser, selalu ada yang ingin menitipkan pekerjaan. Versi yang ditunda agar lebih aman malah keluar dengan isi lebih banyak dan risiko lebih besar. Kunci isinya sejak keputusan menunda dibuat.') },
      { id: 'ganti', title: 'Keyakinan yang lebih berguna', body:
        p('Ukur kesiapan tim dari kemampuannya menyebut hal yang belum diketahui. Kalimat “kami menunda sampai besok karena belum tahu nasib pembayaran ganda” menunjukkan penguasaan yang jauh lebih baik daripada “aman kok, insyaallah”.',
          'Cara menyampaikannya juga menentukan. Pihak yang menunggu biasanya lebih terganggu oleh ketidakjelasan daripada oleh pergeseran satu hari. Beri mereka sesuatu yang bisa dipakai:') +
        anatomy('Kabar tunda yang tetap menenangkan', 'Tiga potongan pendek. Yang membaca langsung tahu harus berbuat apa.',
          ['Fitur SPP belum dibuka hari ini.', 'Keputusannya di depan, tanpa berputar.'],
          ['Kami masih memastikan pembayaran ganda kembali otomatis.', 'Alasan yang dipahami orang di luar tim.'],
          ['Kabar berikutnya besok pukul 9. Sampai itu, pembayaran lewat loket seperti biasa.', 'Waktu dan jalan sementara.']) },
      { id: 'benar', title: 'Kapan kritiknya memang tepat', body:
        p('Ada keadaan ketika menunda benar-benar menunjukkan ada yang tidak beres. Kalau setiap rilis diundur dengan alasan yang mirip, penyebabnya berada lebih awal: pekerjaan terlalu besar, pertanyaan penting baru diajukan di hari terakhir, atau tanggal dibuat tanpa bertanya kepada yang mengerjakan.',
          'Ada pula tanggal yang tidak bisa digeser, seperti aturan yang mulai berlaku atau acara yang berlangsung sehari. Di sana pilihannya bergeser ke isi: apa yang bisa dikeluarkan dulu dalam keadaan utuh? Untuk SPP, mungkin tampilan tagihan dibuka lebih dulu, sementara pembayaran tetap di loket.',
          'Coba tengok dua penundaan terakhir di timmu. Kalau alasannya berbeda dan masing-masing berakhir dengan keputusan, kamu baik-baik saja. Kalau alasannya sama persis, berhentilah mencari tanggal baru dan bereskan alasannya.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w09-23-satu-pesan-untuk-menunda-dengan-rapi',
    title: 'Menunda dengan Rapi: Satu Pesan, Lalu Tutup Laptop',
    excerpt: 'Template pesan tiga baris untuk menunda rilis di malam hari, contoh lengkap dari fitur tarif ojek, dan urutan membaca ulang keesokan paginya.',
    tags: ['Komunikasi', 'Rilis'],
    lead: 'Kamu ragu, tetapi tidak bisa menjelaskan kenapa. Mengirim terasa ceroboh, menunda terasa tidak profesional. Yang kamu perlukan hanya satu pesan yang ditulis dengan benar.',
    sections: [
      { id: 'kasus', title: 'Kasusnya: tarif saat hujan', body:
        p('Pukul 22.40. Aplikasi ojek yang kamu kerjakan akan mendapat tarif tambahan saat hujan. Kodenya selesai dan uji cobanya lolos. Waktu menulis pengumuman, muncul satu pikiran: bagaimana dengan perjalanan yang dimulai saat kering lalu hujan di tengah jalan?',
          'Kamu tidak tahu jawabannya. Rekan yang mengerti aturan tarif sudah tidur. Grup rilis masih menunggu kabar. Daripada berdebat dengan diri sendiri sampai tengah malam, tulis pesan yang memindahkan keputusan ke pagi hari tanpa membuat orang cemas.') },
      { id: 'pesan', title: 'Isi pesannya tiga hal', body:
        ol(`${b('Apa yang belum terjawab.')} Satu pertanyaan, ditulis sampai orang yang tidak ikut mengerjakan pun paham.`,
          `${b('Jam berapa diputuskan, dan oleh siapa.')} Satu jam, satu nama. Kalau pemutusnya dua orang, tulis siapa yang bicara terakhir.`,
          `${b('Apa yang terjadi kalau rilisnya batal sama sekali.')} Baris ini paling sering lupa, padahal paling menenangkan.`) +
        pre('Rilis [nama fitur] saya tahan malam ini.\n\nBelum terjawab: [satu pertanyaan].\nDiputuskan: besok pukul [jam], oleh [nama].\nKalau batal: [apa yang tetap berjalan, siapa yang\nperlu dikabari].\n\nTidak ada yang perlu dikerjakan malam ini.') +
        p('Kalimat penutupnya sengaja ada. Tanpa itu, selalu ada orang baik yang bangun dari kasur dan mulai membantu.') },
      { id: 'contoh', title: 'Setelah diisi', body:
        chat('Grup rilis, pukul 22.48', 'Delapan menit dari ragu sampai selesai. Tidak ada yang harus menebak.',
          { who: 'Kamu', text: 'Rilis tarif hujan saya tahan malam ini. Belum terjawab: tarif mana yang dipakai kalau hujan turun di tengah perjalanan.', me: true },
          { who: 'Kamu', text: 'Diputuskan besok pukul 08.00 oleh penanggung jawab tarif. Kalau batal, tarif biasa tetap berlaku dan pengumuman ke mitra belum dikirim.', me: true },
          { who: 'Operasional', text: 'Oke. Pengumuman saya tahan juga.' }) +
        p('Lihat balasan terakhir. Karena baris ketiga menyebut pengumuman, orang yang memegangnya langsung tahu harus menahan. Kalau pesanmu hanya “kayaknya besok aja deh”, pengumuman itu bisa tetap terkirim pukul enam pagi.',
          'Kalau kamu kesulitan mengisi baris pertama, jangan pakai kalimat kabur seperti “masih ada yang kurang pas”. Tulis saja yang kamu tahu: “Saya belum bisa menjelaskan apa yang terjadi kalau cuaca berubah.” Itu sudah cukup spesifik untuk dicari jawabannya.') },
      { id: 'malam', title: 'Yang dilakukan sebelum tidur', body:
        p('Setelah pesan terkirim, ada tiga hal kecil yang layak dibereskan. Simpan pekerjaanmu di cabang terpisah supaya tidak ikut terkirim oleh orang lain. Matikan rilis terjadwal kalau ada. Lalu tulis satu baris untuk dirimu sendiri tentang apa yang mengganjal, sebab besok pagi rasa itu sudah memudar.',
          'Sesudah itu berhenti. Memperbaiki “sedikit saja” pada pukul 23.30 membatalkan seluruh gunanya menunda, karena paginya kamu berhadapan dengan perubahan baru yang juga belum pernah dibaca dengan kepala segar.') },
      { id: 'pagi', title: 'Urutan paginya', body:
        p('Urutan ini dibuat supaya kamu membaca kode sebelum membaca pendapat orang tentang kode itu.') +
        fig('Dari bangun sampai keputusan', 'Kotak yang disorot dikerjakan sebelum membuka percakapan apa pun.',
          row(node('Baca semua', 'Dari baris pertama', true), arr(), node('Jawab pertanyaan', 'Tanya pemilik aturannya'), arr(), ask('Sudah terjawab?')),
          row(node('Ya', 'Uji sekali, lalu rilis'), node('Belum', 'Jalankan baris ketiga'))) +
        p('Pada contoh ojek, jawabannya ternyata sederhana: tarif dikunci saat pesanan diterima. Tetapi membaca ulang memperlihatkan bahwa kode menghitung tarif saat perjalanan selesai. Penumpang yang berangkat saat kering akan ditagih harga hujan. Perbaikannya tidak besar, dan jauh lebih murah daripada mengembalikan selisih uang ke banyak orang.') +
        checks('Sebelum menutup laptop',
          'Pertanyaan yang belum terjawab tertulis dalam satu kalimat.',
          'Ada satu jam keputusan dan satu nama.',
          'Akibat kalau batal sudah disebut, termasuk siapa yang perlu tahu.',
          'Rilis otomatis dan pengumuman terjadwal sudah ditahan.',
          'Catatan tentang apa yang mengganjal sudah disimpan.') },
      { id: 'jangan', title: 'Jangan dipakai untuk semua ragu', body:
        p('Kalau pertanyaannya bisa dijawab dalam lima menit oleh orang yang masih bangun, tanyakan saja. Kalau ada sesuatu yang sedang rusak dan memakan uang pengguna, pesan ini keliru alamat. Dan bila kamu mengirim pesan semacam ini di setiap rilis, periksa kapan pertanyaannya mulai diajukan. Mungkin sudah waktunya bertanya dua hari lebih awal.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w09-24-ketemu-di-kamar-mandi',
    title: 'Dicari Semalaman, Ketemu di Kamar Mandi',
    excerpt: 'Kesalahan yang kamu buru berjam-jam lalu muncul begitu saja esok paginya menyimpan petunjuk tentang caramu bekerja. Lima pertanyaan untuk membacanya.',
    tags: ['Debugging', 'Refleksi'],
    lead: 'Ingat satu malam ketika kamu mencari sebuah kesalahan sampai menyerah, lalu jawabannya datang saat sikat gigi. Biasanya kita cuma tertawa dan melanjutkan hari. Kali ini berhenti sebentar di situ.',
    sections: [
      { id: 'ingat', title: 'Putar ulang malamnya', body:
        p('Pilih satu kejadian nyata, sekecil apa pun. Mungkin total di aplikasi kas warung yang selalu selisih, dan kamu memeriksa rumus penjumlahannya belasan kali. Paginya baru terpikir bahwa rumusnya baik-baik saja. Ada satu catatan pengeluaran yang tersimpan dengan tanggal tahun lalu.',
          'Tulis tiga hal di kertas: jam mulai mencari, jam menyerah, dan tempat jawabannya muncul. Kemudian gambarkan jalannya.') +
        story('Contoh malam yang panjang', 'Contoh. Ganti isinya dengan kejadianmu sendiri.',
          { at: '20.30', title: 'Total selisih', text: 'Kamu langsung mencurigai rumus.' },
          { at: '21.15', title: 'Rumus ditulis ulang', text: 'Selisihnya sama persis. Sebenarnya ini petunjuk.', mood: 'down' },
          { at: '23.50', title: 'Rumus ditulis ulang lagi', text: 'Sudah tidak ada gagasan baru, hanya pengulangan.', mood: 'down' },
          { at: '06.20', title: 'Di kamar mandi', text: '“Kalau rumusnya tidak pernah salah, bagaimana dengan datanya?”', mood: 'up' }) },
      { id: 'tanya', title: 'Lima pertanyaan', body:
        h3('1. Kapan terakhir kali kamu mencoba hal yang benar-benar baru?') +
        p('Kalau percobaan baru terakhir terjadi satu jam pertama, sisanya adalah pengulangan. Kamu tidak kekurangan kemampuan malam itu. Kamu kehabisan sudut pandang, dan bertahan lebih lama tidak menambahnya.') +
        h3('2. Dugaan apa yang tidak pernah kamu periksa?') +
        p('Di contoh tadi dugaannya adalah “datanya pasti benar”. Dugaan seperti ini sulit dilihat karena tidak terasa sebagai dugaan. Kalau kamu bisa menyebutnya sekarang, tulis. Ada kemungkinan dugaan yang sama menipumu di kejadian lain.') +
        h3('3. Apa yang menahanmu untuk berhenti?') +
        p('Kalau jawabannya “ada pengguna yang sedang rugi”, bertahan itu masuk akal. Kalau jawabannya “tanggung” atau “gemas”, yang kamu kejar adalah rasa menang. Kalau jawabannya “tidak enak bilang belum ketemu”, masalahnya ada pada percakapan, dan percakapan bisa diperbaiki.') +
        h3('4. Di mana jawabannya muncul?') +
        p('Di depan laptop berarti membaca ulang cukup untukmu. Di jalan atau di kamar mandi berarti kamu perlu menjauh dari layar supaya pikiran bisa berputar arah. Dua-duanya berguna diketahui, karena bisa kamu lakukan dengan sengaja pukul sembilan malam, tanpa menunggu pagi.') +
        h3('5. Apakah ada yang ikut terkirim malam itu?') +
        p('Pertanyaan ini paling tidak nyaman. Selama mencari, kamu mungkin mengubah beberapa hal “sekadar mencoba”. Kalau ada yang terbawa sampai ke pengguna, catat. Perubahan sisa seperti itu sering menjadi kesalahan berikutnya.') },
      { id: 'baca', title: 'Membaca jawabanmu', body:
        table(['Kalau polanya', 'Kemungkinan artinya', 'Coba ini'],
          ['Mengulang hal sama lebih dari satu jam', 'Sudutnya habis', 'Pasang batas waktu, lalu ceritakan ke orang lain'],
          ['Dugaan yang sama muncul lagi', 'Ada titik buta', 'Jadikan pemeriksaan pertama'],
          ['Berhenti terasa memalukan', 'Kabar “belum ketemu” dianggap gagal', 'Kirim kabar berupa apa yang sudah dicoret'],
          ['Jawaban muncul saat menjauh', 'Jeda bekerja untukmu', 'Jadwalkan jeda sebelum buntu']) +
        p('Jangan memaksakan satu kesimpulan dari satu malam. Bisa saja kamu kebetulan beruntung pagi itu. Kalau kamu bisa mengumpulkan tiga kejadian dan polanya sama, barulah layak dipercaya.') },
      { id: 'adil', title: 'Bersikap adil pada malam itu', body:
        p('Mudah menyimpulkan bahwa berjam-jam malamnya sia-sia. Belum tentu. Bisa jadi pagi hari jawabannya cepat ketemu justru karena malamnya kamu sudah mencoret banyak kemungkinan. Yang boros adalah bagian setelah kamu berhenti mencoret dan mulai mengulang.',
          'Jadi pertanyaan yang lebih tajam adalah “pada jam berapa malam itu berhenti berguna?”. Lihat lagi ceritamu dan tandai titiknya. Banyak orang terkejut karena titik itu datang jauh lebih awal daripada jam mereka menyerah.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Buat satu perjanjian dengan dirimu untuk pencarian berikutnya: setelah dua percobaan berturut-turut tanpa pengetahuan baru, berhenti dan tulis tiga baris. Apa yang sudah terbukti baik-baik saja. Apa yang masih dugaan. Apa yang akan diperiksa pertama kali besok.',
          'Baris kedua adalah hadiah untuk dirimu di pagi hari. Sering kali jawabannya sudah berdiri di sana, menunggu dibaca oleh orang yang cukup tidur. Dan kalau jawabannya tetap datang di kamar mandi, setidaknya kali ini kamu tahu cara mengundangnya.') },
    ],
  },
];
