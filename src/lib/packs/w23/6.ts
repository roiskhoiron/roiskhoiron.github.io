import { p, ul, ol, b, pre, table, fig, node, arr, row, ask, loop, story, vs, checks, chat, range, stack, dots, hub } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w23-31-selalu-bertanya-di-sebelah-mana',
    title: 'Satu Pertanyaan untuk Hampir Semua Bug: di Sebelah Mana?',
    excerpt: 'Pertanyaan “kenapa” membuka banyak pintu sekaligus. Pelajari satu pertanyaan kecil yang menutup separuhnya setiap kali dijawab, beserta batas pemakaiannya.',
    tags: ['Debugging', 'Pemecahan masalah'],
    lead: 'Penonton bioskop membeli tiga tiket dan seharusnya mendapat 30 poin. Di layarnya tertulis 20. Sebelum bertanya kenapa, tahan sebentar.',
    sections: [
      { id: 'dua', title: 'Dua pertanyaan, dua sore yang berbeda', body:
        p('“Kenapa poinnya kurang sepuluh?” Pertanyaan itu wajar, dan dalam semenit kamu punya banyak jawaban. Mungkin satu tiket dianggap promo. Mungkin poin dihitung sebelum tiket ketiga masuk. Mungkin aplikasinya menampilkan angka lama. Setiap jawaban menarikmu ke berkas yang berbeda.',
          '“Di sebelah mana angkanya berubah dari 30 menjadi 20?” Pertanyaan ini terdengar lebih bodoh, dan justru karena itu lebih mudah dijawab. Kamu tidak perlu punya teori. Kamu hanya perlu memilih satu tempat, melihat angkanya, lalu berkata benar atau salah.',
          'Bug yang sama, orang yang sama, jam yang sama. Yang pertama membuatmu berpikir keras tentang kemungkinan. Yang kedua membuatmu melihat kenyataan dalam potongan kecil, dan setiap potongan meninggalkan fakta yang tidak perlu diperiksa ulang.') },
      { id: 'jalan', title: 'Poin yang ditelusuri sampai ketemu', body:
        p('Gambar dulu jalan yang dilewati poin itu. Untuk aplikasi bioskop contoh ini, jalurnya ada enam tempat: pesanan di HP, kiriman ke server, pesanan tersimpan, perhitungan poin, saldo poin tersimpan, lalu layar.',
          'Titik pertama yang diperiksa adalah pesanan tersimpan. Isinya tiga tiket. Masih benar, jadi HP dan pengiriman boleh ditinggalkan. Titik kedua adalah saldo yang tersimpan. Nilainya bertambah 20. Sudah salah, jadi layar tidak perlu dibuka.') +
        fig('Sisa pencarian setelah dua jawaban', 'Alamatnya sempit, walaupun penyebabnya belum diketahui.',
          row(node('Pesanan tersimpan', '3 tiket, benar'), arr(), node('Perhitungan poin', 'Perubahannya di sini', true), arr(), node('Saldo tersimpan', 'Tambah 20, salah'))) +
        p('Baru sekarang “kenapa” layak diajukan, karena ruangnya tinggal satu bagian. Kamu membaca kode perhitungan poin saja, dengan data pesanan itu di sampingmu. Ternyata kursi yang dibeli dengan harga anak dilewati, padahal aturan bioskop memberi poin untuk semua kursi. Butuh beberapa menit membaca, sebab yang dibaca memang sedikit.',
          'Perhatikan bahwa kursi anak tidak pernah muncul di daftar dugaan awal. Pencarian tempat tetap menemukannya, karena ia tidak bergantung pada seberapa luas imajinasimu pagi itu.') },
      { id: 'empat', title: 'Empat gerakan yang selalu sama', body:
        ol(b('Gambar jalurnya.') + ' Lima atau enam kotak dari sumber data sampai tempat kesalahannya terlihat.',
          b('Tulis nilai yang diharapkan.') + ' Tanpa angka pembanding, kata “benar” tidak punya arti.',
          b('Lihat satu titik di sekitar tengah.') + ' Pilih yang mudah dilihat. Titik yang sedikit meleset dari tengah tetapi bisa dibuka dalam semenit lebih baik daripada titik sempurna yang butuh satu jam.',
          b('Buang sisi yang terbukti baik, lalu ulangi.')) +
        p('Urutan ini berlaku untuk jalur data, riwayat perubahan, dan bahkan isi berkas. Unggahan berisi 400 baris ditolak? Coba 200 baris pertama. Kalau bagian itu diterima, baris yang bermasalah kemungkinan ada di paruh kedua. Bentuk pertanyaannya tidak berubah, hanya “tempat”-nya yang berganti.') },
      { id: 'ragu', title: 'Kalau kamu tidak bisa menjawab benar atau salah', body:
        p('Kadang kamu membuka titik tengah dan bengong. Datanya ada, tetapi kamu tidak tahu apakah itu nilai yang semestinya. Ini temuan berharga: kamu belum punya pembanding.',
          'Buat pembandingnya secara manual. Ambil satu pesanan, hitung poinnya di kertas menurut aturan bisnis, dan tanyakan kepada orang yang mengerti aturannya bila perlu. Satu kasus kecil yang jawabannya pasti lebih berguna daripada seribu kasus yang “kelihatannya normal”.',
          'Perhatikan juga cara kamu melihat. Kalau angka di titik tengah diambil lewat fungsi yang sedang dicurigai, kesalahan yang sama akan ikut mewarnai hasil pengamatanmu. Ambil lewat jalan lain, misalnya kueri baca langsung.',
          'Satu hal lagi: pakai pesanan yang sama di setiap titik. Melihat pesanan milik penonton lain di titik kedua akan memberi jawaban yang tidak menyambung dengan titik pertama.') },
      { id: 'lewati', title: 'Saat upacara ini tidak diperlukan', body:
        p('Pesan error yang menyebut nama berkas dan nomor baris sudah menjawab pertanyaan “di sebelah mana”, setidaknya untuk langkah pertama. Buka baris itu. Menggambar enam kotak hanya akan menunda.',
          'Cara ini juga goyah pada bug yang kadang muncul kadang tidak. Satu jawaban “benar” bisa jadi hanya kebetulan, dan kamu membuang sisi yang keliru. Usahakan dulu bugnya muncul setiap kali.') +
        vs('Mengganti kalimat di kepala', 'Kalimat lama', 'Kalimat baru',
          ['Kenapa poinnya kurang?', 'Di mana 30 berubah menjadi 20?'],
          ['Bagian mana yang mencurigakan?', 'Titik mana yang bisa kulihat sekarang?'],
          ['Kayaknya salah di server', 'Yang tersimpan sudah benar, jadi setelah itu']) },
      { id: 'coba', title: 'Coba tanpa menunggu bug', body:
        p('Ambil satu fitur yang sering kamu sentuh. Gambar jalurnya dalam lima atau enam kotak, tandai yang tengah, lalu cari cara melihat datanya. Catat berapa menit yang kamu butuhkan.',
          'Kalau lebih dari sepuluh menit, kamu baru saja menemukan tempat yang akan menyulitkanmu saat bug datang. Lebih enak mengetahuinya hari ini, ketika tidak ada pelanggan yang sedang menunggu jawaban.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w23-32-foto-papan-sebelum-pulang',
    title: '“Sisanya Hilang ke Mana?” Tanya Rekan yang Melihat Papanmu',
    excerpt: 'Papanmu penuh coretan, satu kotak dilingkari, dan jam pulang tiba. Pakai sepuluh menit terakhir agar hasil hari ini tidak perlu diulang besok pagi.',
    tags: ['Debugging', 'Cara kerja'],
    lead: 'Bugnya belum beres. Anehnya, kamu pulang dengan perasaan lebih ringan daripada kemarin, dan kamu perlu bisa menjelaskan alasannya.',
    sections: [
      { id: 'sore', title: 'Papan pukul lima sore', body:
        p('Pagi tadi papan itu berisi sebelas dugaan tentang pengingat jadwal salon yang tidak sampai ke pelanggan. Sekarang sepuluh sudah dicoret. Di sampingnya ada lima kotak berjajar, dan satu dilingkari merah: tempat server memilih siapa yang akan diingatkan besok.',
          'Kamu memotretnya. Rekan kerjamu melirik foto itu dan bertanya, “Sisanya hilang ke mana? Kamu periksa semuanya hari ini?”') +
        chat('Menjelang pulang', 'Penjelasan yang jujur menyebut apa yang diperiksa dan apa yang ikut gugur.',
          { who: 'Rekan', text: 'Sepuluh dugaan dalam sehari? Rajin amat.' },
          { who: 'Kamu', text: 'Yang kuperiksa cuma dua titik. Sisanya ikut gugur.', me: true },
          { who: 'Rekan', text: 'Terus penyebabnya apa?' },
          { who: 'Kamu', text: 'Belum tahu. Tapi tempatnya sudah tahu.', me: true }) },
      { id: 'terjadi', title: 'Kemajuan yang sulit dipamerkan', body:
        p('Jawaban “belum tahu” terdengar seperti kegagalan, terutama kalau diucapkan di akhir hari. Rekanmu mungkin mengangguk sopan. Padahal isi pengetahuanmu berubah banyak. Pagi tadi bug itu bisa tinggal di mana saja, dari formulir pemesanan sampai penyedia pesan. Sore ini tinggal satu bagian yang perlu dibuka.',
          'Kemajuan semacam ini tidak punya bentuk yang mudah ditunjukkan. Tidak ada commit, tidak ada tombol baru. Kalau kamu hanya melapor “masih dicari”, orang lain akan mengira hari ini kosong, dan lama-lama kamu sendiri ikut percaya. Akibatnya nyata: besok pagi kamu merasa harus cepat memberi hasil, lalu kembali menebak.',
          'Ada juga bahaya dari arah lain. Karena kotaknya tinggal satu, kamu tergoda untuk tinggal lebih lama dan menuntaskannya malam ini. Kadang berhasil. Lebih sering kamu membaca kode dengan mata lelah, mengubah sesuatu yang tampak masuk akal, dan pulang dengan dua pertanyaan baru.') },
      { id: 'tanda', title: 'Tanda bahwa hasil hari ini rawan hilang', body:
        ul('Coretan di papan tidak punya keterangan apa yang membuktikannya.',
          'Kueri yang kamu pakai hanya ada di riwayat terminal.',
          'Kamu ingat angkanya “sekitar 40”, tanpa tahu pasti.',
          'Papannya di ruang rapat, dan besok pagi ada rapat.',
          'Kalau kamu sakit besok, tidak ada yang bisa melanjutkan.') +
        p('Dua tanda saja sudah cukup alasan untuk menahan diri sepuluh menit sebelum menutup laptop. Mencoret lagi hal yang sama besok adalah pekerjaan yang paling menjengkelkan, sebab kamu tahu kemarin sudah pernah selesai.') },
      { id: 'sepuluh', title: 'Sepuluh menit sebelum pulang', body:
        story('Menutup hari tanpa kehilangan jejak', 'Contoh pembagian waktu, sesuaikan dengan keadaanmu.',
          { at: 'Menit 0-2', title: 'Potret papan', text: 'Pastikan kotak yang dilingkari terbaca di foto.' },
          { at: 'Menit 2-5', title: 'Tulis buktinya', text: 'Untuk setiap titik: apa yang dilihat, lewat perintah apa, berapa hasilnya.', tag: 'paling penting', mood: 'up' },
          { at: 'Menit 5-7', title: 'Tulis pertanyaan besok', text: 'Satu kalimat, bisa dijawab dengan melihat satu nilai.' },
          { at: 'Menit 7-10', title: 'Kabari yang menunggu', text: 'Sebut bagian yang sudah aman dan bagian yang tersisa.', mood: 'up' }) +
        p('Bagian kedua paling sering dilewati. Coretan tanpa bukti hanya bisa dipercaya oleh orang yang mencoretnya, dan itu pun hanya selama ia masih ingat. Dengan bukti, siapa pun bisa mengulang pemeriksaanmu dalam satu menit.',
          'Kalau waktumu hanya cukup untuk satu hal, kerjakan bagian itu dan lewati yang lain. Foto papan tanpa angka cuma kenang-kenangan.') },
      { id: 'contoh', title: 'Catatan yang bisa dilanjutkan orang lain', body:
        p('Untuk kasus pengingat salon, catatannya boleh sependek ini:') +
        pre('Gejala   : 6 pelanggan hari Rabu tidak diingatkan (seharusnya 46, terkirim 40)\nTitik 1  : jadwal tersimpan untuk Rabu = 46 baris  -> BENAR\nTitik 2  : daftar yang diserahkan ke penyedia pesan = 40 -> SALAH\nGugur    : formulir, penyimpanan, penyedia pesan\nTersisa  : pemilihan penerima di server\nBesok    : apa kesamaan 6 jadwal yang tidak terpilih?') +
        p('Baris terakhir membuat pagimu mudah. Kamu tidak perlu mengingat suasana hati kemarin atau membaca ulang papan. Buka enam jadwal itu, jajarkan, lalu cari kesamaannya. Mungkin semuanya dipesan pada hari yang sama, atau semuanya memakai cabang yang sama. Dari enam contoh nyata, polanya biasanya lebih cepat terlihat daripada dari kodenya.',
          'Simpan catatan ini di tiket, tempat orang lain memang akan mencarinya. Ganti nama pelanggan dengan nomor jadwal supaya tidak ada data pribadi yang ikut tersebar.') },
      { id: 'kabar', title: 'Pesan untuk yang menunggu', body:
        p('Pemilik salon tidak membutuhkan cerita tentang kotak dan garis. Ia ingin tahu apakah besok aman. Kamu bisa menulis:',
          '“Jadwal pelanggan tersimpan lengkap, tidak ada yang hilang. Yang bermasalah adalah pemilihan siapa yang diingatkan. Penyebabnya belum ketemu, besok pagi saya lanjutkan dari sana. Untuk jadwal [hari], daftar pelanggan yang belum diingatkan saya kirim malam ini supaya bisa dihubungi langsung.”',
          'Pesan itu tidak menjanjikan jam selesai yang belum kamu ketahui, dan tetap memberi pegangan. Setelah terkirim, tutup laptopnya. Bagian yang tersisa cukup kecil untuk menunggu sampai kepalamu segar.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w23-33-ganti-kenapa-dengan-di-sebelah-mana',
    title: 'Kamu Tidak Harus Paham Penyebabnya untuk Mulai Mencari',
    excerpt: 'Banyak orang menunggu punya teori sebelum memeriksa. Pencarian tempat justru bisa berjalan tanpa teori, dan pemahaman menyusul saat ruangnya sudah sempit.',
    tags: ['Debugging', 'Cara berpikir'],
    lead: 'Tukang ledeng yang mencari kebocoran tidak memulai dengan menjelaskan kenapa pipa bocor. Ia menutup satu keran, melihat meteran, lalu pindah ke keran berikutnya.',
    sections: [
      { id: 'teori', title: 'Dua jenis pengetahuan', body:
        p('Ada pengetahuan tentang tempat, ada pengetahuan tentang sebab. Tukang ledeng itu bisa tahu bahwa bocornya di antara dapur dan kamar mandi tanpa tahu apakah pipanya retak, sambungannya longgar, atau pakunya menembus dinding.',
          'Untuk mendapat pengetahuan tempat, kamu hanya butuh dua hal: nilai yang seharusnya, dan cara melihat nilai yang sebenarnya. Untuk mendapat pengetahuan sebab, kamu butuh mengerti cara kerja bagian itu. Syarat pertama jauh lebih ringan, jadi masuk akal untuk mengerjakannya lebih dulu.',
          'Kabar baiknya, pengetahuan tempat membuat pengetahuan sebab menjadi murah. Mempelajari satu fungsi memakan waktu sebentar. Mempelajari seluruh sistem demi satu bug bisa memakan waktu berhari-hari.',
          'Banyak orang menjalankan urutan terbalik. Mereka merasa belum pantas memeriksa sebelum paham, lalu menunda sampai ada rekan senior yang sempat menerangkan. Padahal melihat satu nilai tidak menuntut kelayakan apa pun.') },
      { id: 'arah', title: 'Mengapa “kenapa” membuat daftar tumbuh', body:
        p('Setiap jawaban atas “kenapa” melahirkan “kenapa” berikutnya. Hasil laboratorium tidak sampai ke pasien. Kenapa? Mungkin surelnya ditolak. Kenapa ditolak? Mungkin alamatnya salah, atau kotaknya penuh, atau pengirimnya dianggap spam. Kamu sudah tiga lapis ke dalam sebuah cerita yang lapis pertamanya belum diperiksa.',
          'Jawaban atas “di sebelah mana” bekerja ke arah sebaliknya. Apakah hasil itu pernah keluar dari server menuju penyedia surel? Kalau tidak pernah, seluruh cerita tentang kotak penuh dan spam selesai saat itu juga.') +
        fig('Pertanyaan yang memendekkan', 'Satu jawaban menutup satu cabang penuh, termasuk cerita yang belum sempat dibuat.',
          ask('Apakah surel hasil lab pernah diserahkan ke penyedia?'),
          row(node('Pernah', 'Lihat status di penyedia dan alamat tujuannya'), node('Tidak pernah', 'Cari di pembuatan dan antrean surel', true)),
          loop('Di sisi yang tersisa, ajukan lagi pertanyaan yang sama')) },
      { id: 'contoh', title: 'Hasil lab yang tidak pernah berangkat', body:
        p('Ikuti contohnya sampai akhir. Seorang pasien seharusnya menerima hasil pada hari Kamis. Kamu belum pernah menyentuh bagian surel, jadi tidak punya teori apa pun. Kamu tetap bisa mulai.',
          'Catatan penyedia surel untuk hari itu tidak memuat nomor pemeriksaannya. Berarti surel belum pernah berangkat. Di sisi server, hasil pemeriksaan sudah tersimpan dengan status “selesai”. Berarti petugas lab sudah bekerja dengan benar. Di antara keduanya ada antrean tugas pengiriman, dan nomor itu tidak ada di sana juga.',
          'Jadi tempatnya adalah langkah yang membuat tugas dari status “selesai”. Kodenya dua puluh baris. Setelah dibaca, penyebabnya terlihat: tugas dibuat ketika status berubah lewat halaman petugas, sedangkan hasil ini diselesaikan lewat impor dari mesin. Kamu baru belajar cara kerja surel di klinik itu setelah tahu bagian mana yang perlu dipelajari.') },
      { id: 'tim', title: 'Lebih mudah dikerjakan bersama', body:
        p('Teori sulit dibagi. Dua orang dengan dua teori akan berdebat, dan yang menang sering kali yang lebih senior atau lebih keras suaranya. Tempat mudah dibagi: “Aku cek catatan penyedia, kamu cek status di server.” Lima menit kemudian kalian punya dua fakta yang tidak perlu diperdebatkan.',
          'Orang baru pun bisa ikut. Ia mungkin belum paham aturan bisnisnya, tetapi ia bisa menjawab apakah nomor tertentu ada di sebuah tabel. Sering kali justru di situ ia belajar bentuk sistemnya, satu titik demi satu titik. Bagi yang senior, cara ini juga menahan godaan untuk langsung menyebut jawaban dari pengalaman lama yang mungkin sudah tidak berlaku.') +
        dots('Yang dibutuhkan untuk mulai', 'Perbandingan kasar, makin banyak titik makin berat syaratnya.',
          ['Mencari tempat', 2, 'Nilai pembanding dan akses untuk melihat'],
          ['Menjelaskan sebab', 4, 'Mengerti cara kerja bagian itu'],
          ['Memutuskan perbaikan', 5, 'Mengerti sebab dan akibat perubahannya']) },
      { id: 'batas', title: 'Tempat gejala dan tempat sebab', body:
        p('Prinsip ini punya batas yang perlu diingat. Tempat nilai berubah menjadi salah belum tentu tempat keputusan yang keliru dibuat. Fungsi diskon bisa menghitung dengan patuh dari pengaturan yang salah isi. Nilainya rusak di fungsi itu, sementara sebabnya ada di halaman pengaturan.',
          'Saat menemukan hal seperti itu, perlakukan pengaturan sebagai masukan lain yang juga punya jalur. Gambar jalurnya, lalu cari di sebelah mana isinya berubah. Pertanyaannya sama, hanya dimulai dari tempat baru.',
          'Ada pula masalah yang tidak punya satu tempat, misalnya aplikasi yang lambat karena banyak hal kecil bertumpuk. Untuk itu kamu perlu mengukur seluruh bagian dan membandingkan porsinya.') },
      { id: 'pakai', title: 'Kalimat untuk hari ini', body:
        p('Lain kali seseorang bertanya “menurutmu kenapa?”, coba jawab dengan tenang: “Belum tahu. Aku sedang mencari sampai mana datanya masih benar.” Kalimat itu jujur, menunjukkan arah, dan mengundang bantuan yang tepat.',
          'Lalu pilih satu titik dan lihat isinya. Rasa paham boleh datang belakangan.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w23-34-mitos-membelah-cocok-untuk-semua-bug',
    title: 'Mitos: Semua Bug Bisa Dibelah Dua',
    excerpt: 'Membelah masalah menuntut jawaban yang bisa dipercaya. Pada bug yang muncul sesekali, satu hasil “benar” dapat membuatmu membuang separuh yang keliru.',
    tags: ['Debugging', 'Pengujian'],
    lead: 'Kamu baru menemukan cara yang ampuh dan ingin memakainya di mana-mana. Lalu datang bug voucher yang muncul sekali dari empat percobaan.',
    sections: [
      { id: 'terasa', title: 'Kenapa keyakinan ini mudah tumbuh', body:
        p('Sekali kamu merasakan belasan dugaan gugur karena dua pemeriksaan, cara lain terasa boros. Hitungannya juga meyakinkan: setiap jawaban membuang separuh, jadi ruang sebesar apa pun cepat habis. Tidak heran kalau kemudian semua bug tampak seperti jalur yang menunggu dibelah.',
          'Hitungan itu benar dengan satu syarat yang jarang diucapkan. Setiap jawaban harus bisa dipercaya. Kalau satu jawaban saja keliru, kamu membuang sisi yang berisi bug dan mencari dengan sangat efisien di tempat yang kosong.',
          'Yang membuatnya licin, kamu tidak akan mendapat peringatan. Pencariannya tetap berjalan mulus, kotaknya tetap mengecil, dan di akhir tetap ada satu nama yang tersisa. Hasil yang keliru tampil sama rapinya dengan hasil yang tepat.') },
      { id: 'voucher', title: 'Voucher yang kadang terpakai dua kali', body:
        p('Sebuah toko daring punya voucher sekali pakai. Sesekali voucher itu berhasil dipakai dua kali. Kamu mencoba di laptop: percobaan pertama normal, kedua normal, ketiga normal, keempat bocor.',
          'Kamu lalu memakai pencarian lewat riwayat versi. Di sebuah versi lama kamu mencoba sekali, voucher bekerja dengan baik, dan kamu menjawab “bagus”. Padahal, kalau bugnya memang muncul kira-kira sekali dari empat percobaan, versi yang rusak pun akan terlihat sehat pada tiga dari empat percobaan pertama.') +
        range('Peluang versi rusak lolos sebagai “bagus”', 'Contoh hitungan untuk bug yang muncul 1 dari 4 percobaan, setiap percobaan dianggap saling bebas.', 'persen', 100,
          { name: '1 percobaan', from: 75, to: 75, note: 'hampir tidak berarti' },
          { name: '5 percobaan', from: 24, to: 24, note: 'masih rawan' },
          { name: '10 percobaan', from: 6, to: 6, note: 'mulai layak' },
          { name: '16 percobaan', from: 1, to: 1, note: 'cukup kuat' }) +
        p('Pencarian lewat riwayat biasanya butuh beberapa jawaban berturut-turut. Satu jawaban palsu di awal sudah cukup untuk membuat hasil akhirnya menunjuk perubahan yang tidak bersalah, lengkap dengan nama pembuatnya.',
          'Jawaban “rusak” tidak punya masalah ini. Sekali voucher bocor di sebuah versi, versi itu pasti mengandung bugnya. Jadi keraguanmu cukup diarahkan ke satu sisi: setiap kali hendak menjawab “bagus”, tanyakan sudah berapa kali kamu mencobanya.') },
      { id: 'taat', title: 'Buat bugnya taat lebih dulu', body:
        p('Sebelum membelah, ubah “kadang-kadang” menjadi “setiap kali”. Tanyakan apa yang berbeda antara percobaan yang bocor dan yang tidak. Pada voucher tadi, yang membedakan ternyata waktu: dua permintaan datang hampir bersamaan, keduanya memeriksa bahwa voucher belum terpakai, lalu keduanya memakainya.',
          'Dengan dugaan itu kamu bisa memaksa keadaannya. Kirim dua permintaan sekaligus, dan tambahkan jeda sementara di antara langkah memeriksa dan langkah memakai, tentu hanya di lingkungan uji. Kalau bug sekarang muncul setiap kali, kamu punya pemeriksaan yang layak dipercaya. Kadang, pada saat itu penyebabnya sudah terlihat dan kamu tidak perlu membelah apa pun.',
          'Kalau kamu tetap tidak bisa memaksanya, ulangi setiap pemeriksaan cukup banyak dan perlakukan “tidak muncul” sebagai dugaan. Kemunculan bug adalah bukti kuat. Ketidakhadirannya bukti yang lemah.') },
      { id: 'lain', title: 'Tiga keadaan lain yang membuatnya meleset', body:
        table(['Keadaan', 'Apa yang terjadi', 'Yang lebih cocok'],
          ['Error sudah menunjuk satu baris', 'Membelah hanya menunda', 'Buka baris itu, baca nilai di sekitarnya'],
          ['Ada dua bug yang saling menutupi', 'Nilai di tengah tampak benar padahal dua kesalahan saling menghapus', 'Periksa bagian-bagiannya, jangan hanya jumlahnya'],
          ['Jalurnya bercabang', '“Sebelum” dan “sesudah” tidak jelas', 'Ikuti satu data tertentu lewat cabang yang benar-benar dilaluinya']) +
        p('Baris kedua sering luput. Jumlah total bisa cocok karena satu barang terhitung lebih dan barang lain terhitung kurang. Karena itu, di titik tengah sebaiknya lihat jumlah baris dan jumlah nilainya sekaligus, lalu cocokkan juga satu atau dua contoh secara utuh dari awal sampai akhir.') },
      { id: 'benar', title: 'Kapan mitos ini hampir benar', body:
        p('Untuk bug yang selalu muncul dengan masukan yang sama, membelah memang layak menjadi pilihan pertama. Sebagian besar kesalahan hitung, data yang hilang di perjalanan, dan perubahan perilaku setelah rilis termasuk di sini. Banyak bug yang tampak acak juga ternyata selalu muncul setelah satu syarat tersembunyi ditemukan, misalnya jam tertentu atau jenis akun tertentu. Keyakinanmu tidak salah tempat, hanya terlalu luas.',
          'Jadi, tambahkan satu pemeriksaan kecil sebelum menggambar kotak:') +
        checks('Apakah bug ini siap dibelah?',
          'Dengan langkah yang sama, bugnya muncul setiap kali.',
          'Aku tahu nilai yang benar untuk kasus yang kupakai.',
          'Belum ada pesan error yang menunjuk satu baris.',
          'Aku punya cara melihat isi titik tengah tanpa mengubah hasilnya.') +
        p('Kalau butir pertama belum tercentang, kerjakan itu dulu. Waktu yang kamu pakai untuk membuat bug muncul setiap kali akan terpakai lagi nanti, saat kamu perlu membuktikan bahwa perbaikannya benar.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w23-35-siapkan-titik-tengah-sebelum-ada-bug',
    title: 'Siapkan Titik Tengah Selagi Tidak Ada yang Rusak',
    excerpt: 'Pilih satu fitur penting, gambar jalurnya, dan pastikan isi kotak tengah bisa dilihat dalam hitungan menit. Dikerjakan sekali, berguna tiap ada bug.',
    tags: ['Debugging', 'Persiapan'],
    lead: 'Mencari letak kotak sekring dengan senter HP saat listrik padam itu mungkin. Menempel stikernya siang hari jauh lebih mudah.',
    sections: [
      { id: 'pilih', title: '1. Pilih fitur yang mahal kalau diam', body:
        p('Mulai dengan satu fitur saja. Ukurannya sederhana: kalau fitur ini salah pada hari Sabtu, siapa yang menelepon? Fitur yang membuat orang kehilangan uang, waktu, atau giliran layak didahulukan.',
          'Untuk latihan ini, pakai pemesanan lapangan futsal. Orang memilih jam, membayar uang muka, lalu datang bersama sembilan temannya. Kalau dua regu datang untuk jam yang sama, penjaga lapangan yang menanggung ributnya.',
          'Tulis juga satu contoh kasus yang benar dari hari ini. Misalnya: lapangan 3, pukul 19.00, satu pemesanan lunas. Contoh itu akan menjadi pembandingmu ketika suatu hari kamu ragu apakah isi yang terlihat memang wajar.') },
      { id: 'gambar', title: '2. Gambar jalurnya dalam lima kotak', body:
        fig('Perjalanan satu pemesanan', 'Kotak yang disorot adalah titik yang akan disiapkan.',
          row(node('Pilihan jam', 'di HP pemesan'), arr(), node('Kiriman', 'ke server'), arr(), node('Pemesanan tersimpan', 'jam, lapangan, status', true), arr(), node('Jadwal harian', 'disusun server'), arr(), node('Layar penjaga', 'yang dibaca di lokasi'))) +
        p('Gambar dari ingatan dulu, lalu cocokkan dengan kode. Perbedaannya menarik. Banyak orang baru sadar ada kotak yang terlupa, misalnya jawaban dari layanan pembayaran yang datang belakangan dan mengubah status.',
          'Kalau kotakmu lebih dari enam, kamu mungkin menggambar fungsi, padahal yang dicari adalah tempat data berhenti atau berpindah.',
          'Kenapa penyimpanan yang dipilih? Letaknya dekat tengah, isinya menetap sehingga masih bisa dilihat besok, dan ia memisahkan dua jenis kesalahan: yang terjadi saat orang memesan, dan yang terjadi saat jadwal ditampilkan.') },
      { id: 'jalan', title: '3. Tulis satu cara melihat isinya', body:
        p('Untuk kotak tengah, cara yang paling sering cukup adalah satu kueri baca. Tulis lengkap, dengan bagian yang tinggal diganti:') +
        pre("-- Semua pemesanan satu lapangan pada satu hari\nSELECT id, jam_mulai, status, dibuat_pada, diubah_pada\nFROM pemesanan\nWHERE lapangan_id = 3\n  AND tanggal = '2026-08-15'\nORDER BY jam_mulai, dibuat_pada;") +
        p('Perhatikan kolom yang dipilih. Nomor pemesanan, status, dan waktu sudah cukup untuk menjawab “masih benar atau sudah salah”. Nama dan nomor telepon tidak ikut, karena hasil kueri sering berakhir di tangkapan layar yang dikirim ke grup.',
          'Pakai akun yang hanya bisa membaca. Saat panik, satu perintah ubah yang salah ketik bisa menambah masalah kedua. Kalau timmu tidak mengizinkan akses langsung ke data asli, halaman admin sederhana yang menampilkan hal yang sama juga memenuhi syarat.') },
      { id: 'ukur', title: '4. Coba sekarang dan nyalakan stopwatch', body:
        p('Pura-puralah ada laporan: “Lapangan 3, Sabtu pukul 19.00, dua regu datang.” Mulai dari laptop tertutup, lalu hitung waktu sampai kamu melihat baris pemesanannya. Jangan curang dengan menyiapkan sambungan lebih dulu.') +
        story('Contoh percobaan pertama', 'Waktu contoh. Bagian yang lama jarang ada di kuerinya.',
          { at: 'Menit 0', title: 'Laporan dibaca', text: 'Lapangan, tanggal, dan jam dicatat.' },
          { at: 'Menit 4', title: 'Mencari alamat', text: 'Lupa nama basis data dan cara masuknya.', mood: 'down' },
          { at: 'Menit 13', title: 'Akses ditolak', text: 'Akun bacanya sudah kedaluwarsa. Harus minta ke orang lain.', tag: 'hambatan', mood: 'down' },
          { at: 'Menit 21', title: 'Baris terlihat', text: 'Kuerinya sendiri selesai dalam sekejap.', mood: 'up' }) +
        p('Dua puluh satu menit, dan hampir semuanya habis di pintu masuk. Seandainya ini terjadi sungguhan pada Sabtu malam, orang yang memegang aksesnya mungkin sedang tidak bisa dihubungi.',
          'Catat angkanya apa adanya, termasuk kalau memalukan. Angka itu yang akan meyakinkan timmu bahwa setengah jam untuk merapikan akses memang layak disediakan.') },
      { id: 'pendek', title: '5. Pendekkan jalannya', body:
        p('Kalau hasilmu di bawah sepuluh menit, simpan caranya dan selesai. Kalau lebih, cari potongan terpanjang dan perbaiki itu saja. Pada contoh tadi: perpanjang akun baca, lalu tulis cara masuknya di samping kueri. Yang ditulis adalah langkahnya; kata sandinya tetap di pengelola kata sandi.',
          'Tahan keinginan membangun alat pemantau besar. Tujuan latihan ini hanya satu, yaitu supaya isi kotak tengah bisa dilihat dengan cepat oleh lebih dari satu orang.') +
        checks('Kartu titik tengah, isi untuk satu fitur',
          'Nama fitur dan gambar jalurnya, paling banyak enam kotak.',
          'Kotak tengah punya satu perintah, kueri, atau halaman yang tertulis lengkap.',
          'Caranya hanya membaca dan tidak menampilkan data pribadi.',
          'Aku sudah mencobanya hari ini dan mencatat waktunya.',
          'Satu rekan sudah mencobanya tanpa bantuanku.') },
      { id: 'rawat', title: 'Berapa sering diulang', body:
        p('Simpan kartunya di dekat kode, dan coba lagi setiap kali strukturnya berubah. Kueri yang kolomnya sudah berganti nama akan gagal di saat yang paling tidak enak.',
          'Tidak semua fitur butuh kartu. Halaman “tentang kami” bisa hidup tanpa titik tengah. Dua atau tiga jalur yang paling penting biasanya sudah menutup sebagian besar kecemasanmu, dan membuat kartu berikutnya jauh lebih cepat dari yang pertama, karena akses dan contoh kuerinya sudah tersedia.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w23-36-bagian-paling-gelap-di-aplikasimu',
    title: 'Bagian Mana yang Paling Gelap di Aplikasimu?',
    excerpt: 'Selalu ada bagian yang menelan data dan mengeluarkan hasil tanpa bisa dilihat isinya. Lima pertanyaan untuk menemukannya dan memilih satu lampu kecil.',
    tags: ['Refleksi', 'Pemantauan'],
    lead: 'Data masuk, data keluar, dan di antaranya semua orang mengangkat bahu. Kamu mungkin sudah tahu bagian mana yang dimaksud.',
    sections: [
      { id: 'sebut', title: 'Sebut namanya dulu', body:
        p('Tulis satu bagian yang membuatmu berharap bugnya ada di tempat lain. Bisa tugas malam yang memproses antrean, bisa integrasi dengan sistem mitra, bisa satu fungsi panjang yang tidak pernah kamu buka sampai habis.',
          'Kalau yang muncul lebih dari satu, pilih yang pertama terlintas. Biasanya itu yang paling sering membuatmu cemas. Jawab lima pertanyaan berikut untuk bagian itu saja, dengan tulisan pendek.') },
      { id: 'satu', title: 'Gelapnya karena apa?', body:
        p('Kata “gelap” menampung beberapa keadaan yang obatnya berbeda.') +
        table(['Yang kamu tulis', 'Kemungkinan artinya'],
          ['“Tidak ada catatan apa yang terjadi di dalam”', 'Kurang alat untuk melihat'],
          ['“Catatannya ada, aku tidak punya akses”', 'Kurang izin atau jalan masuk'],
          ['“Bisa dilihat, tetapi aku tidak tahu mana yang normal”', 'Kurang pembanding'],
          ['“Semua bisa dilihat, aku saja yang belum pernah membuka”', 'Kurang waktu atau keberanian'],
          ['“Isinya di sistem milik pihak lain”', 'Memang batas yang harus disiasati']) +
        p('Jawaban keempat lebih umum daripada yang diakui orang. Kalau itu jawabanmu, ini kabar baik, sebab lampunya sudah terpasang dan tinggal dinyalakan.') },
      { id: 'dua', title: 'Apa yang kamu lakukan saat bug mengarah ke sana?', body:
        p('Ingat kejadian terakhir. Apakah kamu memeriksa semua bagian lain dulu, dan baru masuk ke sana setelah kehabisan pilihan? Apakah kamu memasang perbaikan di sekitarnya, misalnya tombol “kirim ulang”, supaya tidak perlu tahu kenapa kirimannya gagal? Apakah kamu menunggu sampai satu orang tertentu masuk kerja?',
          'Kebiasaan memutar itu menunjukkan harga dari kegelapan. Setiap jalan memutar masuk akal pada harinya. Dijumlahkan, jalan-jalan itu bisa lebih mahal daripada satu sore yang disediakan khusus untuk memahami bagiannya.') +
        stack('Yang menumpuk di atas bagian gelap', 'Lapisan atas terlihat sebagai solusi, lapisan bawah tetap tidak tersentuh.',
          { name: 'Tombol “coba lagi”', does: 'Menolong pengguna saat itu juga.', without: 'keluhan datang lebih cepat.' },
          { name: 'Pengecekan manual tiap pagi', does: 'Menangkap yang gagal semalam.', without: 'kegagalan baru ketahuan siang.' },
          { name: 'Bagian yang tidak bisa dilihat', does: 'Memproses semuanya diam-diam.', without: 'dua lapisan di atasnya tidak diperlukan.' }) },
      { id: 'tiga', title: 'Siapa yang masih mengerti?', body:
        p('Tulis nama-namanya. Kalau hanya satu, kegelapan itu punya tanggal kedaluwarsa: hari ketika orang tersebut pindah. Kalau tidak ada, setiap bug di sana akan dimulai dari nol.',
          'Kalau nama itu namamu sendiri, tanyakan apakah orang lain tahu cara melihat isinya. Bagi kamu bagian itu terang. Bagi tim, ia sama gelapnya dengan yang lain, hanya ada kamu yang berdiri di dalamnya memegang senter.') },
      { id: 'empat', title: 'Berapa lama sampai kegagalannya diketahui?', body:
        p('Bayangkan bagian itu berhenti bekerja malam ini tanpa pesan apa pun. Siapa yang akan tahu lebih dulu, dan kapan? Kalau jawabannya “pelanggan, mungkin lusa”, maka persoalannya lebih dari sekadar sulit mencari bug.',
          'Ambil contoh sekolah yang mengirim data kehadiran ke sistem dinas setiap malam. Kalau kirimannya berhenti, tidak ada layar yang berubah. Mungkin baru ketahuan ketika rekap bulanan diminta. Tiga puluh hari data harus disusun ulang untuk sesuatu yang bisa diketahui keesokan paginya lewat satu angka: berapa baris yang terkirim semalam.') },
      { id: 'lima', title: 'Lampu terkecil apa yang cukup?', body:
        p('Kamu tidak perlu menerangi seluruh ruangan. Tuliskan satu hal yang, kalau bisa kamu lihat, akan menjawab “masih benar atau sudah salah”.') +
        hub('Pilihan lampu kecil', 'Pilih satu yang cocok dengan jenis gelapnya.', 'Bagian gelapmu', 'yang tadi kamu sebut',
          ['Jumlah masuk dan keluar', 'Dua angka setiap kali bagian itu berjalan.'],
          ['Waktu terakhir berhasil', 'Satu tanggal yang mudah dibandingkan dengan sekarang.'],
          ['Satu contoh yang diikuti', 'Nomor data yang bisa dilacak dari awal sampai akhir.'],
          ['Contoh hasil yang benar', 'Pembanding untuk yang datanya ada tetapi tidak dimengerti.']) +
        p('Untuk sekolah tadi, lampu pertama sudah cukup. Kalau 640 murid hadir dan 640 baris diterima dinas, malam itu beres. Kalau keluarnya 512, besok pagi ada pertanyaan yang jelas.',
          'Hindari godaan mencatat semua isi datanya. Selain sulit dibaca, catatan penuh bisa ikut menyimpan informasi pribadi yang seharusnya tidak tinggal di sana.') },
      { id: 'langkah', title: 'Satu langkah setelah menulis', body:
        p('Baca lagi kelima jawabanmu dan beri tanda pada kalimat yang paling membuatmu tidak nyaman. Kalau itu tentang orang, ajak satu rekan melihat bagian itu bersama selama setengah jam. Kalau tentang alat, pasang satu lampu dari daftar di atas. Kalau tentang keberanian, buka kodenya hari ini tanpa niat mengubah apa pun.',
          'Beberapa bagian boleh tetap gelap. Fitur yang jarang dipakai dan mudah diulang tidak menuntut perhatianmu sekarang. Tuliskan saja bahwa kamu membiarkannya dengan sadar, supaya lain kali kamu tahu itu keputusan, dan kapan perlu ditinjau lagi.') },
    ],
  },
];
