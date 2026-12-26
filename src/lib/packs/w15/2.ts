import { p, ul, ol, b, quote, table, checks, story, chat, cycle, dots, receipt, screens, vs, fig, row, node, arr, loop } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w15-07-aturan-lapor-yang-membungkam',
    title: 'Ketika Aturan Melapor Malah Membuat Orang Berhenti Melapor',
    excerpt: 'Syarat lapor yang panjang terasa seperti perbaikan. Akibatnya bisa sebaliknya: masalah pindah ke buku tulis dan kamu kehilangan jalan untuk tahu.',
    tags: ['Laporan bug', 'Komunikasi'],
    lead: 'Pengumumannya sopan, alasannya masuk akal, dan semua orang memberi jempol. Seminggu kemudian tidak ada satu pun laporan yang masuk, dan kamu sempat mengira itu kabar baik.',
    sections: [
      { id: 'kesal', title: 'Berawal dari kesal yang wajar', body:
        p('Sebuah sekolah memakai aplikasi absensi yang kamu rawat. Setiap pagi ada saja guru yang menulis “absennya error”, “gak masuk”, atau “kok merah”. Kamu harus menebak kelas mana, siswa mana, dan jam berapa. Setelah berulang kali, keluar kalimat yang sering terdengar di ruang mana pun: laporannya tidak berguna.',
          'Dari rasa kesal itu lahir sebuah pengumuman. Mulai sekarang laporan wajib berisi langkah lengkap, versi aplikasi, jenis ponsel, jam kejadian, dan tangkapan layar. Kamu membacanya ulang, memastikan nadanya ramah, lalu mengirimnya ke grup guru.',
          'Semua isi pengumuman itu memang berguna bagimu. Masalahnya ada pada siapa yang disuruh mengerjakannya, dan kapan.') },
      { id: 'harga', title: 'Berapa harga satu laporan sekarang', body:
        p('Lihat dari sisi guru yang berdiri di depan tiga puluh siswa. Sebelum ada aturan, melapor berarti mengetik dua kata. Sesudahnya, melapor menjadi pekerjaan kecil yang punya beberapa tahap.') +
        receipt('Struk: satu laporan yang memenuhi syarat', 'Contoh rincian. Semuanya dibayar oleh orang yang sedang terganggu pekerjaannya.', 'lebih mahal daripada diam',
          ['Mencari nomor versi aplikasi', 'menu yang belum pernah dibuka'],
          ['Mengulang kejadian demi gambar', 'pelajaran tertunda'],
          ['Mengingat urutan langkah', 'ragu-ragu'],
          ['Takut ada yang kurang', 'malu di depan grup'],
          ['Menunggu balasan', 'belum tentu datang']) +
        p('Baris keempat paling berat. Grup itu berisi rekan kerja dan kepala sekolah. Melapor dengan format yang salah terasa seperti salah mengerjakan tugas di papan tulis. Menulis kehadiran di kertas tidak punya risiko seperti itu.') },
      { id: 'pindah', title: 'Masalahnya pindah tempat', body:
        p('Setelah pengumuman, guru yang aplikasinya bermasalah tetap harus mencatat kehadiran. Mereka mencari jalan termurah, dan jalannya hampir selalu sama: buku tulis, pesan pribadi ke tata usaha, atau menitip pada guru lain.') +
        fig('Jalur yang terbentuk sendiri', 'Tidak ada orang yang berniat menyembunyikan apa pun. Setiap langkah masuk akal bagi pelakunya.',
          row(node('Absen gagal', 'masalah pertama'), arr(), node('Syarat lapor panjang', 'ditunda dulu', true), arr(), node('Catat di buku', 'pekerjaan jalan'), arr(), node('Disalin petugas', 'sore hari')),
          loop('Besok gagal lagi, dan bukunya sudah tersedia di meja')) +
        p('Perhatikan bahwa jalan memutar itu berhasil. Karena berhasil, ia menjadi kebiasaan. Tiga bulan kemudian, orang akan berkata bahwa absensi memang selalu disalin sore hari, seolah aplikasinya dirancang begitu.',
          'Sementara itu, kamu kehilangan bahan. Bug-nya masih ada, korbannya masih ada, dan satu-satunya petunjuk yang dulu kamu keluhkan sudah tidak datang lagi.') },
      { id: 'balik', title: 'Kesalahannya ada pada urutan', body:
        p('Kebutuhanmu akan rincian tetap sah. Yang keliru adalah menjadikannya ' + b('syarat masuk') + '. Rincian adalah hasil percakapan, dan percakapan baru bisa terjadi setelah pintunya terbuka.',
          'Bandingkan dengan nomor darurat. Petugas tidak menolak telepon karena alamatnya belum lengkap. Ia menerima panggilan, lalu memandu orang yang panik untuk menyebutkan patokan terdekat. Kelengkapan menjadi tugas penerima, karena dialah yang tahu apa yang dibutuhkan.') +
        ol('Terima laporan dalam bentuk apa pun, di tempat yang sudah biasa dipakai orang.',
          'Ambil sendiri keterangan yang bisa kamu lihat dari sistem.',
          'Tanyakan satu hal yang benar-benar tidak bisa kamu cari.',
          'Kabari hasilnya, supaya usaha melapor terasa ada gunanya.') },
      { id: 'cabut', title: 'Kalau aturannya sudah telanjur dikirim', body:
        p('Mencabut aturan tidak perlu disertai penjelasan panjang. Akui saja bahwa caranya terlalu berat, lalu turunkan harganya sampai hampir nol.') +
        quote('“Bapak dan Ibu, aturan lapor yang kemarin ternyata merepotkan. Kita pakai cara lama saja: tulis satu kata pun boleh, nanti saya yang bertanya. Kalau ada yang sempat dicatat di buku, boleh difoto dan dikirim ke saya.”') +
        p('Kalimat terakhir membuka kembali laporan yang tertahan. Foto halaman buku itu bisa menunjukkan kelas mana yang bermasalah dan sejak tanggal berapa, lebih lengkap daripada formulir mana pun.') },
      { id: 'batas', title: 'Kapan syarat memang pantas', body:
        p('Syarat bukan musuh dalam segala keadaan. Penguji perangkat lunak yang dibayar untuk mencari bug pantas diminta menulis langkah lengkap. Sesama programmer juga. Mereka punya waktu, alat, dan pengetahuan untuk itu.',
          'Laporan yang menyangkut uang atau keamanan akun juga perlu beberapa keterangan pasti, misalnya nomor transaksi. Bahkan di sana, terima dulu laporannya, lalu bantu orangnya menemukan nomor itu.',
          'Untuk selebihnya, ukur keberhasilan aturanmu dengan cara sederhana. Setelah aturan dipasang, apakah masalah yang ' + b('kamu ketahui') + ' bertambah jelas, atau hanya bertambah sedikit? Kalau hanya bertambah sedikit, kemungkinan besar yang berkurang adalah pengetahuanmu.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w15-08-empat-jempol-lalu-sunyi',
    title: 'Empat Jempol, Lalu Grup Laporan Mendadak Sunyi',
    excerpt: 'Keluhan berhenti tepat setelah kamu mengirim aturan baru. Kenali sunyi yang mencurigakan dan pakai sepuluh menit untuk memastikan artinya.',
    tags: ['Komunikasi', 'Kebiasaan kerja'],
    lead: 'Biasanya grup itu berbunyi sebelum kopimu dingin. Hari ini sampai makan siang tidak ada apa-apa, dan rasanya seperti akhirnya punya hari yang normal.',
    sections: [
      { id: 'momen', title: 'Tenangnya datang terlalu cepat', body:
        p('Kamu mengurus aplikasi pengantaran untuk sebuah armada kurir. Kemarin sore kamu menulis aturan baru di grup: laporan harus menyertakan nomor resi, foto layar, dan kronologi. Balasannya hanya beberapa jempol.') +
        chat('Percakapan yang tampak berhasil', 'Tidak ada yang membantah. Tidak ada pula yang mengatakan bahwa ia sanggup.',
          { who: 'Kamu', text: 'Mulai besok, lapor wajib pakai resi, foto, dan kronologi ya.', me: true },
          { who: 'Kurir', text: '👍' },
          { who: 'Kurir lain', text: '👍' },
          { who: 'Kamu', text: 'Terima kasih, teman-teman!', me: true }) +
        p('Jempol berarti pesanmu dilihat. Ia tidak memberi tahu apakah orangnya setuju, paham, atau sekadar ingin notifikasinya berhenti.') },
      { id: 'terjadi', title: 'Yang mungkin sedang berlangsung di jalan', body:
        p('Seorang kurir berdiri di depan rumah penerima. Tombol “Selesai” tidak merespons. Dulu ia akan menulis “tombolnya macet” sambil berjalan kembali ke motor. Sekarang ia teringat syaratnya: resi, foto, kronologi. Masih ada delapan belas paket di keranjangnya.',
          'Ia mengambil keputusan yang sangat masuk akal. Foto rumahnya disimpan, nama penerima ditulis di telapak tangan atau di balik kardus, dan statusnya akan dibereskan nanti malam. Atau besok.',
          'Di layarmu tidak ada yang berubah selain satu hal: tidak ada pesan baru.') },
      { id: 'tanda', title: 'Membedakan sunyi yang sehat', body:
        p('Sunyi sehat dan sunyi terpaksa terlihat sama di grup. Bedanya muncul di tempat lain.') +
        vs('Dua macam sunyi', 'Sunyi yang sehat', 'Sunyi yang terpaksa',
          ['Datang setelah perbaikan dirilis', 'Datang setelah aturan diumumkan'],
          ['Keluhan surut sedikit demi sedikit', 'Berhenti dalam sehari'],
          ['Obrolan lain tetap ramai', 'Grup ikut kaku'],
          ['Data masuk sepanjang hari', 'Data menumpuk pada malam hari']) +
        p('Baris terakhir bisa dicek tanpa bertanya kepada siapa pun. Kalau status “Selesai” yang biasanya tersebar dari pagi sampai sore tiba-tiba menumpuk pukul delapan malam, orang sedang menyalin catatan. Aplikasinya sudah berubah peran dari alat kerja menjadi tempat setoran.') },
      { id: 'sepuluh', title: 'Sepuluh menit untuk memastikan', body:
        story('Memeriksa sunyi', 'Waktunya contoh. Kamu mencari satu bukti bahwa masalahnya hilang, atau satu bukti bahwa ia bersembunyi.',
          { at: 'Menit 0–2', title: 'Bandingkan tanggalnya', text: 'Kapan laporan terakhir? Sebelum atau sesudah aturan dikirim?' },
          { at: 'Menit 2–5', title: 'Lihat jam data masuk', text: 'Cari penumpukan di luar jam kerja, isian kosong, atau koreksi berulang.' },
          { at: 'Menit 5–8', title: 'Telepon satu orang', text: 'Pilih yang dulu paling sering melapor. Mulai dari harinya, jangan dari aplikasinya.', tag: 'satu saja' },
          { at: 'Menit 8–10', title: 'Longgarkan pintunya', text: 'Kabari bahwa laporan singkat tetap diterima mulai saat ini.', mood: 'up' }) +
        p('Saat menelepon, hindari “kok tidak lapor?” Pertanyaan itu meminta pembelaan. Coba “hari ini lancar? Ada yang harus dicatat di luar aplikasi?” Orang akan bercerita tentang kardusnya tanpa merasa sedang diperiksa.') },
      { id: 'dengar', title: 'Kalau jawabannya “saya takut salah”', body:
        p('Kalimat semacam ini sering keluar sambil tertawa. Tangkap dengan serius. Orang itu memberitahumu bahwa pintu yang kamu bangun terlalu berat untuk didorong.',
          'Jangan menjelaskan maksud baik aturanmu. Cukup jawab: “Wah, itu salah saya, syaratnya kebanyakan. Yang tadi macet, ceritakan sekarang saja, saya yang tulis.” Dalam satu menit kamu mendapat laporan sekaligus memperbaiki hubungan.',
          'Setelah itu, umumkan kelonggarannya di grup yang sama. Kalau hanya kamu sampaikan lewat telepon, kurir lain tetap memegang aturan lama.') },
      { id: 'susulan', title: 'Menjemput yang sempat tertahan', body:
        p('Selama grup sunyi, ada masalah yang telanjur dicatat di kardus dan telapak tangan. Catatan seperti itu cepat hilang, jadi jemput hari itu juga. Minta orangnya memotret catatan yang masih ada, atau membacakannya lewat telepon.',
          'Cocokkan dengan data. Paket mana yang statusnya baru berubah pada malam hari? Alamat mana yang selesainya bersamaan padahal letaknya berjauhan? Dari sana kamu bisa menduga jam dan tempat tombolnya macet.',
          'Terakhir, simpan tanggal kejadiannya. Lain kali kamu ingin mengubah cara melapor, bandingkan jumlah kurir yang bersuara seminggu sebelum dan sesudahnya. Perubahan yang baik seharusnya membuat lebih banyak orang berani berbicara.') },
      { id: 'jangan', title: 'Jangan pula panik pada setiap sunyi', body:
        p('Ada hari ketika tidak ada laporan karena memang tidak ada masalah, atau karena jumlah paket sedang sedikit. Kamu tidak perlu menelepon semua orang setiap kali grup diam selama tiga jam.',
          'Patokannya adalah perubahan mendadak yang berdekatan dengan sesuatu yang kamu lakukan. Kalau tidak ada yang kamu ubah dan data tetap mengalir pada jam yang biasa, nikmati saja kopinya. Kali ini barangkali memang masih hangat.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w15-09-laporan-jelek-tetap-sinyal',
    title: 'Laporan yang Buruk Masih Sinyal, Diam Tidak Memberi Apa Pun',
    excerpt: 'Satu kata sudah memberitahumu bahwa ada masalah, siapa yang kena, dan kira-kira kapan. Pahami nilai sinyal kasar dan harga dari setiap syarat baru.',
    tags: ['Umpan balik', 'Laporan bug'],
    lead: 'Kalau harus memilih antara alarm asap yang kadang berbunyi karena gorengan dan alarm yang tidak pernah berbunyi, kamu tahu mana yang ingin kamu pasang di dapur.',
    sections: [
      { id: 'isi', title: 'Isi tersembunyi dari “gak bisa”', body:
        p('Petugas gerbang parkir sebuah gedung mengirim pesan “gak bisa” pada pukul 17.05. Kelihatannya tidak berisi. Coba bongkar: ada masalah, dan kamu tahu itu. Yang mengalaminya petugas gerbang timur, karena namanya tertera di pesan. Waktunya jam pulang kantor.',
          'Tiga keterangan itu gratis. Dari sana kamu sudah bisa memeriksa gerbang yang tepat, pada jam yang tepat, dan menduga bahwa beban sedang tinggi. Bandingkan dengan keadaan tanpa pesan sama sekali. Kamu bahkan tidak tahu ada yang perlu dicari.',
          'Inilah prinsipnya: ' + b('jarak dari nol ke satu keterangan jauh lebih besar daripada jarak dari satu ke lima.') + ' Keterangan pertama membuatmu bergerak. Keterangan berikutnya hanya membuat gerakanmu lebih tepat.') },
      { id: 'nilai', title: 'Membandingkan mutu sinyal', body:
        dots('Seberapa berguna untuk mulai mencari', 'Gambaran dalam titik untuk membandingkan, tanpa pengukuran.',
          ['Laporan dengan langkah lengkap', 5, 'Bisa langsung diulang.'],
          ['Satu kata dan pengirim yang bisa dihubungi', 3, 'Tinggal satu pertanyaan lagi.'],
          ['Satu kata tanpa nama', 1, 'Ada masalah, entah di mana.'],
          ['Diam', 0, 'Tidak ada alasan untuk mencari.']) +
        p('Lompatan dari baris keempat ke baris ketiga atau kedua ditentukan oleh orang yang mau menekan tombol kirim. Lompatan ke baris pertama bisa kamu kerjakan sendiri setelahnya, dengan bertanya dan mencoba.',
          'Itu sebabnya energi terbaikmu sebaiknya dipakai untuk menjaga orang tetap mau mengirim. Mutu laporan bisa ditambah belakangan, keberadaannya tidak.') },
      { id: 'syarat', title: 'Setiap syarat menyaring orang, bukan masalah', body:
        p('Syarat tambahan terasa seperti saringan mutu. Kenyataannya, yang tersaring adalah pelapornya. Orang yang tersisa adalah mereka yang punya waktu, percaya diri, dan terbiasa dengan istilah teknis.',
          'Akibatnya gambaranmu miring. Kamu akan menerima banyak laporan rapi dari staf kantor pusat yang memakai layar lebar, dan hampir tidak ada dari petugas gerbang yang bekerja dengan ponsel di bawah hujan. Lalu kamu menyimpulkan bahwa sebagian besar masalah ada di tampilan laporan bulanan.') +
        table(['Syarat', 'Siapa yang mundur'],
          ['Harus lewat situs khusus', 'Yang tidak hafal alamat dan sandinya'],
          ['Harus ada tangkapan layar', 'Yang pesannya sudah hilang'],
          ['Harus menyebut versi', 'Yang tidak tahu letaknya'],
          ['Harus ditulis di grup besar', 'Yang takut terlihat bodoh']) },
      { id: 'jalan', title: 'Contoh lain: lubang di jalan', body:
        p('Warga yang mengirim pesan “jalannya bolong depan masjid” belum menyebut kedalaman, lebar, atau nama ruas jalan. Petugas tetap bisa datang dan mengukur sendiri. Kalau warga diwajibkan mengukur dulu, laporan akan berhenti, dan lubang itu baru diketahui setelah ada yang jatuh.',
          'Pembagian kerjanya wajar. Warga unggul dalam hal menemukan, karena mereka lewat setiap hari. Petugas unggul dalam hal mengukur, karena mereka punya alat dan pengetahuannya. Pengguna dan programmer berada dalam hubungan yang sama.') },
      { id: 'naik', title: 'Menaikkan mutu tanpa menutup pintu', body:
        p('Menerima laporan kasar tidak berarti berhenti berharap. Mutunya bisa naik lewat contoh, setelah laporannya diterima. Balas petugas gerbang dengan “sudah beres, ternyata palangnya terkunci oleh kartu yang kedaluwarsa”. Lain kali ia mungkin menulis “gak bisa, kartunya lama”.',
          'Orang belajar dari akibat yang terlihat. Setiap kabar penutup menunjukkan keterangan mana yang ternyata berguna, tanpa satu pun aturan tertulis.') },
      { id: 'batas', title: 'Di mana prinsip ini mulai retak', body:
        p('Sinyal kasar punya biaya. Kalau setiap hari datang ratusan pesan pendek, kamu bisa tenggelam, dan laporan penting ikut terlewat. Pada titik itu yang kamu perlukan adalah pengelompokan: gabungkan laporan yang mirip, tandai yang berdampak, dan perbaiki sumber kebisingan terbesar lebih dulu.',
          'Ada pula laporan yang tidak bisa ditindaklanjuti sama sekali, misalnya pesan tanpa nama dari alamat yang tidak bisa dibalas. Simpan, catat jamnya, dan lihat apakah polanya berulang. Jangan habiskan sehari untuk mengejarnya.',
          'Lalu ada batas yang berkaitan dengan rasa hormat. Menerima laporan kasar berarti menerima kalimat yang pendek. Makian kepada petugas tetap boleh ditolak.') },
      { id: 'pakai', title: 'Memakainya saat merancang jalur lapor', body:
        p('Sebelum menambah satu kolom atau satu aturan, ajukan pertanyaan berikut dan jawab dengan jujur:') +
        ul('Siapa yang akan batal melapor karena ini?',
          'Bisakah keterangannya kucari sendiri dari sistem?',
          'Bisakah kutanyakan setelah laporannya masuk?') +
        p('Kalau pertanyaan kedua atau ketiga dijawab “bisa”, tunda syaratnya. Lalu ukur dari sisi yang benar: hitung berapa tempat berbeda yang melapor dalam sebulan, jangan hanya berapa laporan yang lengkap. Gerbang timur yang mulai bersuara lagi adalah kemajuan, sekalipun yang ia tulis masih “gak bisa”.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w15-10-sepi-laporan-bukan-tanda-sehat',
    title: 'Mitos: Tidak Ada Laporan Berarti Tidak Ada Masalah',
    excerpt: 'Kotak masuk kosong bisa berarti aplikasinya sehat, atau orang sudah menyerah. Kenali empat sebab sepi dan cara memeriksanya tanpa menunggu keluhan.',
    tags: ['Umpan balik', 'Pemantauan'],
    lead: '“Sebulan ini nol keluhan,” begitu bunyi laporan bulanannya. Angka nol terlihat meyakinkan di tabel. Sayangnya, nol juga angka yang muncul ketika tidak ada yang mendengarkan.',
    sections: [
      { id: 'terasa', title: 'Kenapa kesimpulannya terasa aman', body:
        p('Dalam banyak urusan, tidak ada kabar memang kabar baik. Kamu tidak menelepon tukang ledeng untuk mengabarkan bahwa kerannya baik-baik saja. Jadi kotak masuk kosong mudah dibaca sebagai pengguna yang puas.',
          'Kesimpulan itu juga enak dipercaya. Ia membuatmu bisa pindah ke pekerjaan berikutnya tanpa membuka persoalan lama. Tidak ada orang yang ingin menyelidiki angka nol.',
          'Celahnya ada di satu anggapan yang tidak pernah diucapkan: bahwa setiap orang yang mendapat masalah ' + b('pasti akan memberi tahu') + '. Ingat kembali aplikasi yang kamu pakai kemarin, dan kamu tahu anggapan itu rapuh.') },
      { id: 'sebab', title: 'Empat alasan orang diam', body:
        p('Ambil contoh koperasi yang anggotanya mengajukan pinjaman lewat ponsel. Tidak ada keluhan selama sebulan. Berikut kemungkinan yang tersembunyi di balik angka itu.') +
        table(['Sebab diam', 'Wujudnya di koperasi'],
          ['Tidak tahu harus ke mana', 'Tidak ada tombol bantuan di halaman gagal'],
          ['Pernah ditegur', '“Makanya dibaca dulu, Pak”'],
          ['Punya jalan memutar', 'Datang ke kantor dan mengisi kertas'],
          ['Sudah pergi', 'Meminjam di tempat lain']) +
        p('Hanya sebab yang tidak tercantum di tabel, yaitu “memang tidak ada masalah”, yang sesuai dengan mitosnya. Satu dari lima. Tanpa pemeriksaan, kamu tidak tahu sedang berada di mana.') },
      { id: 'harga', title: 'Ongkos dari mempercayainya', body:
        p('Biaya pertama adalah waktu. Masalah yang tidak dilaporkan tetap berjalan, dan data yang salah terus bertambah. Biaya kedua adalah kepercayaan diri yang keliru: kamu menambah fitur di atas bagian yang diam-diam tidak dipakai.',
          'Biaya ketiga paling mahal karena datang sekaligus. Ketika akhirnya ada yang berbicara, yang keluar adalah kekecewaan tiga bulan dalam satu rapat. Dari sisimu itu terasa mendadak. Dari sisi mereka, itu sudah lama sekali.') +
        screens('Tiga layar yang sama-sama tidak dilaporkan', 'Dari kotak masuk keluhan, ketiganya terlihat sebagai angka nol.',
          { name: 'Berhasil', state: 'ok', text: 'Pengajuan terkirim' },
          { name: 'Menyerah', state: 'loading', text: 'Memuat lama, lalu ditutup' },
          { name: 'Bingung', state: 'error', text: 'Terjadi kesalahan', button: 'Kembali' }) },
      { id: 'ganti', title: 'Ganti dengan bukti bahwa sesuatu berhasil', body:
        p('Daripada menunggu tanda sakit, cari tanda sehat. Untuk setiap pekerjaan penting, tentukan angka yang seharusnya bergerak kalau semuanya lancar.') +
        ul(b('Yang dimulai dan yang selesai.') + ' Kalau seratus orang membuka formulir dan hanya dua puluh yang mengirim, ada delapan puluh cerita yang belum kamu dengar. Angka ini contoh.',
          b('Percobaan berulang.') + ' Orang yang menekan tombol sama lima kali sedang melapor dengan jarinya.',
          b('Jam pemakaian.') + ' Data yang masuk borongan pada malam hari menandakan catatan di luar aplikasi.',
          b('Kegagalan yang tercatat.') + ' Server mungkin sudah menolak ratusan permintaan tanpa ada yang mengeluh.') +
        p('Angka-angka itu menunjukkan tempat yang perlu ditanyakan. Alasannya tetap harus kamu dengar dari orangnya. Sebagian dari delapan puluh orang tadi mungkin hanya ingin melihat syarat pinjaman, dan itu wajar.') },
      { id: 'tepat', title: 'Kapan sepi memang berarti sehat', body:
        p('Mitos ini benar bila tiga hal terpenuhi. Orang tahu cara melapor dan pernah melakukannya. Laporan mereka dulu ditanggapi. Lalu ukuran pemakaian menunjukkan pekerjaan tetap selesai seperti biasa.',
          'Dalam keadaan itu, turunnya laporan setelah sebuah perbaikan adalah kabar baik yang layak dirayakan. Kamu tidak perlu mencurigainya hanya karena hatimu terbiasa cemas.',
          'Sebaliknya, sepi yang datang tepat setelah kamu mengubah cara melapor, mengganti nomor bantuan, atau menegur seseorang patut diperiksa. Curigai perubahan itu lebih dulu sebelum memuji aplikasinya.') },
      { id: 'bicara', title: 'Saat atasan menyukai angka nolnya', body:
        p('Mitos ini sering bertahan karena angka nol enak ditampilkan. Kamu tidak perlu membantahnya di depan orang banyak. Tambahkan saja satu kolom di sebelahnya: berapa pengajuan yang dimulai, dan berapa yang selesai.',
          'Begitu dua angka itu berdampingan, pertanyaannya berubah sendiri. Orang berhenti bertanya “ada keluhan?” dan mulai bertanya “sisanya ke mana?” Pertanyaan kedua jauh lebih mudah ditindaklanjuti, karena ia menunjuk halaman tertentu.',
          'Jangan jadikan jumlah keluhan sebagai target yang harus turun. Kalau orang dinilai dari sedikitnya laporan, cara termudah mencapainya adalah membuat orang enggan melapor.') },
      { id: 'uji', title: 'Uji jalurnya, sekali saja', body:
        p('Cara tercepat memeriksa sepi adalah menjadi pelapor. Minta seorang teman yang belum mengenal koperasi itu untuk melaporkan masalah kecil lewat aplikasi, tanpa petunjuk darimu. Perhatikan apakah ia menemukan tempatnya, dan catat berapa lama sampai ada balasan.',
          'Kalau ia menyerah sebelum pesannya terkirim, kamu sudah tahu dari mana angka nol itu berasal. Lain kali laporan bulananmu bisa berbunyi lebih jujur: “Nol keluhan, dan jalur lapornya baru saja kami uji.”') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w15-11-menelepon-mencari-masalah',
    title: 'Dua Telepon untuk Menemukan Masalah yang Tidak Dilaporkan',
    excerpt: 'Tanpa bertanya “ada bug?”, kamu bisa menemukan masalah lama dalam lima belas menit. Ini cara memilih orang, menyusun pertanyaan, dan mencatatnya.',
    tags: ['Riset pengguna', 'Komunikasi'],
    lead: 'Tanyakan “ada bug?” dan jawabannya hampir selalu “aman”. Tanyakan “apa yang masih Ibu catat di buku?” dan kamu mungkin perlu kertas tambahan.',
    sections: [
      { id: 'kenapa', title: 'Kenapa pertanyaannya harus memutar', body:
        p('Kata “bug” meminta orang menilai apakah aplikasimu salah. Banyak pengguna tidak merasa berhak menilai. Mereka mengira kelambatan itu karena ponselnya tua, atau langkah yang berulang itu memang aturannya.',
          'Jadi tanyakan tentang ' + b('hari kerjanya') + '. Orang adalah ahli dalam harinya sendiri. Masalah aplikasimu akan muncul di sela-sela cerita itu, sering kali tanpa disebut sebagai masalah.') },
      { id: 'pilih', title: 'Langkah 1: pilih dua orang yang tepat', body:
        p('Contoh berikut memakai aplikasi pencatatan obat di sebuah apotek kecil dengan beberapa cabang. Kamu hanya perlu dua orang, asal keadaannya berbeda:') +
        ol('Satu orang yang memakai aplikasi setiap hari dan sudah lama. Ia menyimpan jalan memutar yang sudah menjadi kebiasaan.',
          'Satu orang yang baru, atau yang bekerja di tempat paling sibuk. Ia masih merasakan hal yang janggal dan belum terbiasa.') +
        p('Hindari memilih penanggung jawab cabang saja. Ia tahu ringkasannya, sedangkan kamu mencari detail di ujung jari. Kirim pesan singkat untuk meminta lima belas menit pada jam yang sepi, dan sebutkan bahwa kamu tidak sedang menilai pekerjaannya.') },
      { id: 'tanya', title: 'Langkah 2: tiga pertanyaan utama', body:
        table(['Pertanyaan', 'Yang biasanya terungkap'],
          ['Bagian mana yang sering Ibu ulang?', 'Penyimpanan yang gagal diam-diam, isian yang hilang'],
          ['Apa yang masih Ibu catat di luar aplikasi?', 'Fitur yang kurang atau tidak dipercaya'],
          ['Kapan terakhir kali aplikasinya membuat Ibu menunggu?', 'Halaman lambat, beserta jam dan pekerjaannya']) +
        p('Pertanyaan ketiga memakai “kapan terakhir kali” dengan sengaja. Kalau kamu bertanya “sering lambat?”, jawabannya kesan umum. Kejadian terakhir membawa jam, obat, dan pembeli yang nyata.',
          'Untuk setiap jawaban, siapkan satu sambungan saja: “Boleh ceritakan yang terakhir itu?” Lalu diam. Jangan menawarkan solusi, dan jangan membela aplikasinya.') },
      { id: 'contoh', title: 'Langkah 3: dengarkan sampai jalan memutarnya', body:
        chat('Potongan telepon ke apotek', 'Contoh percakapan. Masalahnya muncul pada kalimat yang diucapkan sambil lalu.',
          { who: 'Kamu', text: 'Apa yang masih Ibu catat di luar aplikasi?', me: true },
          { who: 'Apoteker', text: 'Paling tanggal kedaluwarsa. Ada bukunya.' },
          { who: 'Kamu', text: 'Boleh ceritakan yang terakhir dicatat?', me: true },
          { who: 'Apoteker', text: 'Sirup batuk. Di aplikasi satu obat cuma bisa satu tanggal, padahal di rak ada dua kiriman.' }) +
        p('Tidak ada kata “error” dalam percakapan itu, dan tidak akan pernah ada laporannya. Dari sisi aplikasi semuanya berjalan. Dari sisi apotek, tanggal kedaluwarsa yang tampil di layar tidak bisa dipercaya, dan keamanan obat bergantung pada satu buku tulis.') },
      { id: 'catat', title: 'Langkah 4: tulis apa adanya, lalu periksa', body:
        p('Segera setelah telepon ditutup, salin kalimatnya dengan kata-kata aslinya. Kalimat “di rak ada dua kiriman” lebih berharga daripada tafsiranmu “butuh fitur multi-batch”. Tafsiran bisa menyusul.',
          'Pisahkan catatanmu menjadi tiga kolom.') +
        table(['Kata mereka', 'Jalan memutar', 'Yang perlu kuperiksa'],
          ['“Cuma bisa satu tanggal”', 'Buku kedaluwarsa', 'Bentuk data stok per kiriman'],
          ['“Kadang kusimpan dua kali”', 'Menekan ulang', 'Apakah tercatat ganda'],
          ['“Pagi agak lama”', 'Membuka aplikasi sebelum toko buka', 'Waktu muat pukul tujuh']) +
        p('Kolom ketiga menjadi daftar pekerjaanmu. Jangan menjanjikan semuanya. Pilih satu yang paling berisiko, dan dalam contoh ini jelas baris pertama.') },
      { id: 'sulit', title: 'Kalau jawabannya tetap “aman-aman saja”', body:
        p('Sebagian orang akan tetap sopan. Jangan memaksa. Ganti cara masuknya dengan meminta urutan: “Pagi tadi, begitu toko buka, apa yang Ibu lakukan pertama kali?” Lalu ikuti sampai pembeli pertama pulang.',
          'Dengarkan kata-kata seperti “biasanya”, “memang harus”, dan “nanti disalin”. Ketiganya sering menandai pekerjaan tambahan yang sudah tidak terasa sebagai gangguan. Kalau sepuluh menit berlalu tanpa temuan, ucapkan terima kasih dan tutup. Orang itu sekarang tahu siapa yang bisa dihubungi, dan itu sudah hasil yang baik.') },
      { id: 'daftar', title: 'Lembar panduan menelepon', body:
        checks('Sebelum, selama, dan sesudah',
          'Aku sudah minta waktu di jam sepi',
          'Aku tidak memakai kata “bug” atau “error”',
          'Aku meminta kejadian terakhir, bukan kesan umum',
          'Aku menanyakan catatan di luar aplikasi',
          'Aku menulis kata-kata aslinya',
          'Aku mengabari apa yang akan dikerjakan, dan apa yang tidak') +
        quote('“Terima kasih, Bu. Soal dua tanggal kedaluwarsa itu saya periksa lebih dulu, hari Jumat saya kabari. Sementara ini bukunya tetap dipakai ya.”') +
        p('Dua telepon tentu tidak mewakili semua pengguna. Gunanya untuk menemukan pertanyaan yang belum pernah terpikir. Setelah itu periksa di data apakah cabang lain mengalami hal yang sama, dan ulangi dengan dua orang berbeda beberapa minggu lagi. Buku tulis baru selalu punya cara untuk muncul.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w15-12-alasanmu-tidak-melapor',
    title: 'Kapan Terakhir Kali Kamu Malas Melaporkan Masalah?',
    excerpt: 'Kamu juga pengguna, dan kamu juga pernah diam. Alasanmu tidak melapor adalah petunjuk terdekat untuk memahami diamnya pengguna aplikasimu sendiri.',
    tags: ['Refleksi', 'Umpan balik'],
    lead: 'Mungkin dompet digital yang menampilkan saldo lama, mungkin aplikasi film yang lupa sampai mana kamu menonton. Kamu melihatnya, mengangkat bahu, lalu melanjutkan hidup.',
    sections: [
      { id: 'ingat', title: 'Ambil satu kejadian dari ponselmu', body:
        p('Buka daftar aplikasi yang kamu pakai dalam tujuh hari terakhir. Cari satu yang pernah mengganggumu: tombol yang harus ditekan dua kali, notifikasi yang salah alamat, halaman yang selalu kembali ke atas. Pastikan ini masalah yang ' + b('tidak pernah kamu laporkan') + '.',
          'Pilih yang kecil. Gangguan besar biasanya punya cerita yang sudah sering kamu ulang, sedangkan gangguan kecil menunjukkan kebiasaanmu yang sebenarnya ketika tidak ada yang memaksa.',
          'Tuliskan dalam satu kalimat apa yang terjadi, dan satu kalimat lagi tentang apa yang kamu lakukan sesudahnya. Kalimat kedua biasanya menarik. Kamu menutup aplikasi, mencoba lagi, bertanya pada teman, atau pindah ke aplikasi lain. Di antara semua itu, melapor hampir tidak terlintas.') },
      { id: 'kenapa', title: 'Pertanyaan pertama: apa yang menghentikanmu?', body:
        p('Pilih alasan yang paling jujur, lalu lihat pasangannya di kolom kanan. Pasangan itu adalah hal yang bisa kamu periksa di aplikasi buatanmu.') +
        table(['Alasanmu', 'Yang bisa diperiksa di tempatmu'],
          ['Tidak tahu di mana melapor', 'Apakah ada jalan dari halaman yang bermasalah?'],
          ['Formulirnya panjang', 'Isian mana yang sebenarnya bisa diisi sistem?'],
          ['Yakin tidak akan dibaca', 'Kapan terakhir kali pelapor dikabari?'],
          ['Merasa itu salahku sendiri', 'Apakah pesannya menyalahkan pemakai?'],
          ['Sudah ketemu cara mengakalinya', 'Jalan memutar apa yang dianggap biasa?']) +
        p('Kalau kamu memilih lebih dari satu, urutkan. Alasan pertama yang menghentikanmu adalah pintu pertama yang tertutup. Memperbaiki pintu ketiga tidak akan terasa selama yang pertama masih terkunci.') },
      { id: 'salah', title: 'Pertanyaan kedua: siapa yang kamu salahkan?', body:
        p('Ingat pikiran pertamamu saat masalah itu muncul. “Aplikasinya aneh” atau “aku salah pencet apa ya?”',
          'Kalau kamu yang bekerja di dunia teknologi saja kadang menyalahkan diri sendiri, bayangkan orang yang jarang memakai aplikasi. Ia hampir pasti mengira kesalahannya ada pada jarinya. Orang yang merasa bersalah tidak melapor, ia meminta maaf atau diam.',
          'Kalau kamu langsung menyalahkan aplikasinya, tanyakan apa yang memberimu keyakinan itu. Mungkin pengalamanmu, mungkin pesan di layar yang mengaku gagal. Pesan yang mengaku seperti itulah yang bisa kamu pinjamkan kepada penggunamu.') },
      { id: 'pernah', title: 'Pertanyaan ketiga: kapan kamu mau melapor?', body:
        p('Sekarang cari kejadian sebaliknya. Pernahkah kamu melapor, menulis ulasan, atau menghubungi layanan bantuan? Apa yang berbeda saat itu?') +
        ul('Kalau uangmu tersangkut, berarti kamu hanya melapor ketika rugi. Pengguna lain mungkin sama, dan gangguan kecil mereka tidak akan pernah terdengar.',
          'Kalau tombolnya persis ada di depanmu, berarti jarak lebih menentukan daripada niat.',
          'Kalau kamu mengenal orang yang mengurusnya, berarti kepercayaan bekerja lebih kuat daripada formulir.',
          'Kalau kamu sedang sangat marah, perhatikan berapa lama kamu menahannya sebelum itu.') +
        p('Jawaban mana pun memberi tahu keadaan yang membuat melapor terasa sepadan. Tugasmu berikutnya adalah menciptakan keadaan itu untuk orang lain, sebelum mereka rugi atau marah.') },
      { id: 'putaran', title: 'Lihat putarannya', body:
        p('Alasan-alasan tadi jarang berdiri sendiri. Diam hari ini membuat diam berikutnya lebih mudah.') +
        cycle('Bagaimana diam menjadi kebiasaan', 'Putaran ini bisa diputus di langkah mana saja. Yang paling murah biasanya langkah keempat.', 'Diam',
          ['Ada gangguan', 'kecil, tetapi mengganggu.'],
          ['Melapor terasa berat', 'atau terasa percuma.'],
          ['Cari jalan memutar', 'dan ternyata bisa.'],
          ['Tidak ada kabar', 'karena tidak ada yang tahu.'],
          ['Gangguan menetap', 'lalu dianggap biasa.']) +
        p('Kabar dari pihak pembuat, seperti “kami melihat halaman ini lambat dan sedang diperbaiki”, memutus putaran tanpa menunggu siapa pun melapor. Orang jadi tahu bahwa ada yang memperhatikan.') },
      { id: 'langkah', title: 'Satu langkah: laporkan yang tadi', body:
        p('Kembali ke gangguan yang kamu pilih di awal, lalu laporkan sekarang juga lewat jalur resmi aplikasinya. Sambil melakukannya, catat setiap kali kamu ingin berhenti. Berapa ketukan sampai menemukan tempatnya? Isian mana yang membuatmu menghela napas? Apakah ada tanda bahwa laporanmu diterima?') +
        checks('Bawa pulang ke aplikasimu',
          'Aku mencatat tempat aku hampir menyerah',
          'Aku mencoba jalur lapor di aplikasiku dengan cara yang sama',
          'Aku menghitung ketukannya dari halaman yang bermasalah',
          'Aku memilih satu hambatan untuk dihapus') +
        p('Hambatan yang membuatmu berhenti, sebagai orang yang paham teknologi dan sedang berniat melapor, sudah lebih dari cukup untuk menghentikan orang lain. Mulailah dari sana. Kalau laporanmu tadi dibalas, perhatikan juga kalimat yang membuatmu merasa dihargai, lalu pinjam untuk balasanmu sendiri.') },
    ],
  },
];
