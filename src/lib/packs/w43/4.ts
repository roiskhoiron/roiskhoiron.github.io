import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, fig, node, arr, row, pair, anatomy, cycle, dots, screens } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w43-19-ceritakan-pembelinya-bukan-panahnya',
    title: 'Ceritakan Pembelinya, Simpan Dulu Panahnya',
    excerpt: 'Sistem dan masalahnya sama persis. Begitu yang diceritakan adalah orang yang mengalaminya, ruangan yang tadinya hening mulai membantu mencari jalan.',
    tags: ['Komunikasi', 'Pengguna'],
    lead: 'Pertemuan kedua hanya sepuluh menit, tanpa laptop, sebelum rumah makan buka. Di meja kasir ada dua piring kosong. Kali ini kamu hampir tidak sempat bicara, karena semua orang ingin bercerita.',
    sections: [
      { id: 'piring', title: 'Pukul dua belas, ayam tinggal satu', body:
        p('Kamu menggeser satu piring ke kiri dan satu ke kanan. “Pukul dua belas, ayam bakar tinggal satu. Kasir depan menjualnya. Kasir samping belum tahu, karena kabarnya bisa terlambat sampai lima belas menit. Datang pembeli lain. Ayam yang sama dijual lagi. Pembeli kedua sudah bayar, lalu dapur bilang habis.”',
          'Kepala dapur yang dulu melirik jam langsung menyahut bahwa itu kejadian hari Sabtu. Kasir samping mengangguk keras, sebab ia yang dimarahi.') +
        story('Satu porsi, dua pembayaran', 'Semua fakta teknisnya ada di sini, hanya disusun menurut jam di rumah makan.',
          { at: '12.00', title: 'Sisa satu porsi', text: 'Layar kedua kasir sama-sama menulis angka 1.' },
          { at: '12.02', title: 'Kasir depan menjual', text: 'Layar depan berubah menjadi 0. Layar samping masih 1.' },
          { at: '12.05', title: 'Kasir samping menjual', text: 'Pembeli kedua membayar ayam yang sudah tidak ada.', mood: 'down' },
          { at: '12.09', title: 'Dapur bilang habis', text: 'Pembeli marah, kasir bingung harus berbuat apa.', tag: 'akibat', mood: 'down' },
          { at: '12.15', title: 'Kabarnya baru sampai', text: 'Layar samping akhirnya menulis 0.' }) },
      { id: 'sama', title: 'Apa yang sebenarnya berubah?', body:
        p('Sistemnya tidak berubah satu baris pun sejak rapat pertama. Jeda lima belas menitnya sama, risikonya sama. Bahkan informasinya kurang lebih sama banyak.',
          'Yang berubah adalah tokoh utamanya. Pada rapat pertama tokohnya data: ia berpindah dari cache ke antrean ke server. Pada pertemuan kedua tokohnya pembeli yang lapar. Orang di ruangan itu tidak pernah bertemu data, tetapi setiap hari bertemu pembeli.') +
        p('Itulah pekerjaan utamamu di sini: mencari tokoh yang mereka kenal.') },
      { id: 'bantu', title: 'Yang keluar setelah mereka mengerti', body:
        p('Dalam lima menit berikutnya kamu mendapat informasi yang tidak tersimpan di sistem mana pun:') +
        ul('Kejadian ini hanya muncul pada jam makan siang.',
          'Yang terkena hanya ayam bakar dan ikan. Sayur tidak pernah habis mendadak.',
          'Kasir depan sebenarnya sudah biasa berteriak ke samping, tetapi suaranya kalah oleh kipas angin.') +
        p('Lalu pemiliknya bertanya, “Kalau kabarnya dibuat lebih cepat, apa ruginya?” Itu pertanyaan tentang untung rugi sebuah rancangan, diajukan oleh orang yang pekan lalu berkata terserah.',
          'Informasi tadi juga mengubah pekerjaanmu. Kamu tidak perlu mempercepat semua menu sepanjang hari. Cukup dua jenis menu pada dua jam tertentu. Masalahnya baru saja mengecil karena orang yang tepat ikut bicara.') },
      { id: 'susun', title: 'Menyusun cerita akibat', body:
        p('Kamu bisa membangun cerita seperti itu dari masalah teknis apa pun dengan memindahkan setiap potongannya:') +
        fig('Dari komponen ke kejadian', 'Baris atas untuk catatan teknis, baris bawah untuk ruangan.',
          row(pair(node('Dua cache lokal'), node('Dua layar kasir')), arr(), pair(node('Jeda sinkronisasi'), node('Kabar telat, paling lama 15 menit', '', true)), arr(), pair(node('Stok negatif'), node('Pembeli kedua sudah bayar')))) +
        ol('Pilih ' + b('satu orang') + ' dengan satu peran, jangan “pengguna” secara umum.',
          'Tentukan ' + b('jamnya') + '. Waktu membuat orang mencari di ingatannya.',
          'Ceritakan ' + b('urutannya') + ' sampai ada yang rugi: waktu, uang, atau muka.',
          'Pertahankan ' + b('batas angkanya') + '. “Paling lama lima belas menit” harus ikut, karena itulah yang akan diputuskan.',
          'Akhiri dengan bertanya apakah hal itu pernah terjadi.') +
        p('Kelima langkah itu berlaku juga untuk masalah tanpa layar. Cadangan data yang tidak pernah diuji, misalnya, bisa diceritakan sebagai hari Senin ketika komputer kasir rusak dan catatan utang pelanggan tidak bisa dibuka lagi. Orangnya jelas, waktunya jelas, dan kerugiannya bisa dibayangkan.') },
      { id: 'hati', title: 'Jangan menakut-nakuti', body:
        p('Cerita akibat punya tenaga, jadi bisa disalahgunakan. Kamu bisa memilih kejadian terburuk, menyebutnya dengan dramatis, dan membuat orang membayar perbaikan yang tidak sebanding. Itu manipulasi, walaupun setiap katanya benar.',
          'Pagar yang mudah dipakai: setiap cerita ditemani perkiraan kekerapannya. “Ini terjadi kira-kira sekali setiap akhir pekan ramai” memberi ukuran. Kalau kamu belum tahu, katakan belum tahu, lalu tanyakan kepada mereka.') +
        p('Uji lain yang berguna: apakah kamu masih akan menceritakannya kalau perbaikannya dikerjakan orang lain dan kamu tidak mendapat apa-apa? Kalau ya, ceritanya kemungkinan jujur. Sampaikan pula kabar baiknya. Pada contoh rumah makan, sayur tidak pernah terkena, dan di luar jam makan siang semuanya berjalan lancar. Gambaran yang utuh membuat orang memilih dengan tenang.') },
      { id: 'batas', title: 'Kalau akibatnya tidak langsung terasa', body:
        p('Tidak semua pekerjaan teknis punya pembeli yang marah. Merapikan kode, memperbarui pustaka lama, atau menambah pengujian akibatnya tersebar dan lambat. Jangan memaksakan drama. Sebutkan saja akibat yang nyata: “Sekarang mengubah harga menu butuh dua hari. Setelah dirapikan, setengah hari.”',
          'Kalau kamu sudah mencari dan tidak menemukan siapa pun yang merasakan apa pun, pertimbangkan bahwa hal itu mungkin tidak perlu dirapatkan dengan mereka.',
          'Untuk selebihnya, dua piring kosong sudah cukup. Taruh di meja, sebut jamnya, dan biarkan orang yang tahu lebih banyak melanjutkan.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w43-20-sebentar-itu-pernah-terjadi',
    title: '“Sebentar, Itu yang Hari Sabtu!”',
    excerpt: 'Di tengah penjelasanmu, seseorang maju selangkah dan memotong dengan ceritanya sendiri. Itu saat terbaik untuk berhenti bicara. Begini cara menjaganya.',
    tags: ['Mendengarkan', 'Rapat'],
    lead: 'Kamu baru sampai kalimat ketiga dari delapan yang sudah kamu siapkan. Lalu sopir travel yang dari tadi bersandar di tembok mengangkat tangan. “Lho, itu yang kejadian di pool minggu lalu.”',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Kamu sedang membahas kursi yang terpesan ganda pada aplikasi travel antarkota. Kamu membawa mainan mobil kecil dan dua lembar tiket kertas. “Kursi nomor empat dipesan lewat telepon. Petugas belum sempat mencatat. Di aplikasi, kursi empat masih kosong. Lalu ada yang membelinya...”',
          'Di titik itu seseorang menyela. Badannya maju, nada suaranya naik, dan ia menyebut hari atau tempat tertentu. Yang lain ikut menoleh kepadanya, tidak lagi kepadamu.') +
        chat('Kalimat ketiga', 'Selaan ini lebih berharga daripada lima kalimat yang belum sempat kamu ucapkan.',
          { who: 'Kamu', text: 'Lalu ada yang membeli kursi empat di aplikasi...', me: true },
          { who: 'Sopir', text: 'Lho, itu yang di pool minggu lalu! Dua orang pegang tiket sama.' },
          { who: 'Petugas loket', text: 'Iya, yang satu akhirnya duduk di depan.' },
          { who: 'Kamu', text: 'Terus uangnya diurus bagaimana?', me: true }) },
      { id: 'arti', title: 'Yang sedang terjadi', body:
        p('Penjelasanmu baru saja bertemu dengan ingatan mereka. Sejak detik itu masalahnya tidak lagi milikmu. Mereka mengenalinya, punya wajah dan tempat untuknya, dan ingin menceritakan bagian yang tidak kamu lihat.',
          'Kalau kamu terbiasa presentasi, selaan ini terasa seperti gangguan. Kamu punya urutan, ada benda yang belum dipakai, dan bagian terbaiknya ada di belakang. Padahal tujuan dari urutan itu baru saja tercapai lebih cepat.') +
        p('Orang yang menyela juga sedang mengambil risiko kecil. Ia bicara tanpa diminta di depan rekan-rekannya. Cara kamu menerima selaan pertama menentukan apakah akan ada yang kedua, terutama dari orang yang jabatannya paling rendah di ruangan itu.') },
      { id: 'salah', title: 'Cara mudah untuk mematikannya', body:
        dots('Tanggapan yang memadamkan cerita', 'Titik menunjukkan seberapa cepat ruangan kembali hening. Gambaran saja.',
          ['“Nanti dulu, belum selesai”', 5, 'Mereka kembali menjadi penonton.'],
          ['“Itu kasus lain”', 4, 'Mungkin benar, tetapi pintunya ikut tertutup.'],
          ['“Harusnya petugas mencatat”', 5, 'Seseorang merasa disalahkan di depan umum.'],
          ['Langsung menawarkan solusi', 3, 'Ceritanya berhenti di tengah.']) +
        p('Yang ketiga paling berbahaya. Begitu ada yang merasa disalahkan, cerita berikutnya akan disunting lebih dulu, dan kamu kehilangan fakta yang paling kamu butuhkan.') },
      { id: 'sepuluh', title: 'Sepuluh menit sesudah selaan', body:
        ol(b('Berhenti di tengah kalimat.') + ' Sungguh-sungguh berhenti. Letakkan benda yang kamu pegang di tempat yang bisa mereka raih.',
          b('Minta lanjutannya.') + ' “Waktu itu bagaimana?” Dua atau tiga kata cukup.',
          b('Tanya kepada orang yang diam.') + ' “Dari loket kelihatannya bagaimana?” Kejadian yang sama sering tampak berbeda dari dua tempat.',
          b('Kumpulkan rinciannya.') + ' Hari, jam, siapa yang tahu lebih dulu, apa yang dilakukan, siapa yang menanggung uangnya.',
          b('Ucapkan ulang satu kalimat.') + ' “Jadi biasanya terjadi Jumat sore, waktu telepon dan aplikasi sama-sama ramai. Benar?”') +
        p('Catat di kertas yang terlihat oleh mereka. Ketika orang melihat ucapannya ditulis, mereka cenderung membetulkan sendiri kalau ada yang kurang tepat.') +
        p('Kalau ceritanya mulai menyebut nama orang yang salah, arahkan ke keadaannya. “Waktu itu yang kelihatan di layar apa?” lebih aman daripada “siapa yang lupa mencatat?” Kamu tetap mendapat faktanya, dan orang yang disebut tidak perlu membela diri.',
          'Simpan dorongan untuk menjelaskan sebab teknisnya. Kamu mungkin sudah tahu persis kenapa dua tiket itu keluar. Menyampaikannya sekarang akan mengubah percakapan kembali menjadi kuliah, padahal bagian tentang uang dan penumpang yang dipindah belum selesai diceritakan.') },
      { id: 'kembali', title: 'Kapan kamu bicara lagi', body:
        p('Kamu akan tahu waktunya: ceritanya mulai berulang, atau seseorang menoleh dan bertanya, “Jadi harus bagaimana?” Pertanyaan itu undangan untuk membicarakan pilihan.',
          'Sebelum menjawab, periksa apakah cerita mereka mengubah pilihan yang kamu bawa. Tadinya kamu mungkin mau mengusulkan pencatatan telepon yang lebih cepat. Setelah tahu bahwa hampir semua kejadian terjadi Jumat sore, menahan dua kursi khusus untuk pesanan telepon pada hari itu barangkali lebih murah.') +
        quote('“Aku tadinya mau mengusulkan cara lain. Setelah mendengar ini, bagaimana kalau Jumat sore dua kursi disisihkan untuk telepon? Ruginya, kalau tidak ada yang menelepon, dua kursi itu baru dibuka satu jam sebelum berangkat.”') +
        p('Bedanya terasa: usulmu sekarang memakai hari dan benda yang mereka sebut sendiri.') },
      { id: 'jaga', title: 'Kalau selaannya melenceng', body:
        p('Tidak setiap potongan cerita berhubungan. Kadang satu keluhan membuka keluhan lain, dan sepuluh menit kemudian kalian membahas ban serep. Tulis topik itu di pojok kertas, ucapkan bahwa kamu tidak akan melupakannya, lalu kembali ke mobil mainan di meja.',
          'Ada juga ruangan tempat satu orang memonopoli cerita. Ucapkan terima kasih, lalu tanyakan nama orang lain secara langsung.',
          'Dan kalau tidak ada yang menyela sampai kalimat kedelapan? Mungkin kejadiannya memang belum pernah mereka alami. Tanyakan saja. “Belum pernah” adalah jawaban yang berguna, karena bisa jadi masalah itu belum sepenting yang kamu kira.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w43-21-akibat-mengajak-orang-berpikir',
    title: 'Sebut Akibatnya, dan Orang Ikut Berpikir',
    excerpt: 'Istilah hanya bisa ditanggapi oleh sesama teknisi. Akibat bisa ditanggapi siapa pun yang pernah mengalaminya, dan dari sana datang fakta yang tidak ada di kode.',
    tags: ['Komunikasi', 'Kolaborasi'],
    lead: '“Kapasitas drainase tidak memadai pada debit puncak.” “Kalau hujan lebih dari satu jam, air masuk ke dapur rumah nomor tujuh.” Hanya satu dari dua kalimat itu yang akan ditimpali warga saat kerja bakti.',
    sections: [
      { id: 'prinsip', title: 'Kalimat menentukan siapa yang boleh ikut', body:
        p('Setiap kalimat membawa daftar tamu yang tidak tertulis. Kalimat tentang debit puncak mengundang insinyur. Kalimat tentang dapur rumah nomor tujuh mengundang semua orang yang tinggal di gang itu.',
          'Prinsipnya: ' + b('menjelaskan akibat membuat orang mengerti, sekaligus memberi mereka bahan untuk membantu.') + ' Bagian kedua sering terlupa. Kita mengira menerjemahkan dilakukan demi mereka, padahal kita sendiri yang paling banyak menerima.') +
        p('Coba perhatikan rapat berikutnya. Hitung siapa saja yang bicara setelah kalimat berisi istilah, lalu siapa yang bicara setelah kalimat berisi kejadian. Daftar tamunya akan terlihat jelas, dan sering kali orang yang paling kamu butuhkan hanya muncul di daftar kedua.') },
      { id: 'kenapa', title: 'Kenapa akibat lebih mudah ditimpali', body:
        p('Akibat tersimpan sebagai pengalaman. Ketika mendengar air masuk ke dapur, orang tidak perlu menerjemahkan apa pun. Ingatannya langsung menyodorkan hari, jam, dan tetangga yang mengungsikan kulkas.',
          'Istilah tersimpan sebagai pengetahuan. Untuk menimpalinya, kamu harus pernah mempelajarinya. Orang yang tidak pernah belajar bukannya tidak punya informasi. Ia hanya tidak tahu bahwa informasinya cocok.') +
        cycle('Yang terjadi setelah akibat disebut', 'Putaran ini membuat rancanganmu bertambah tepat tanpa menambah istilah.', 'Akibat',
          ['Kamu menyebut kejadian.', 'Siapa, kapan, apa yang dirasakan.'],
          ['Mereka mengenali.', '“Itu yang malam Selasa.”'],
          ['Mereka menambahkan.', 'Sebab, kebiasaan, pengecualian.'],
          ['Kamu memperbaiki dugaan.', 'Lalu menyebut kejadian yang lebih tepat.']) +
        p('Ada alasan ketiga yang berkaitan dengan keberanian. Menimpali istilah berisiko terdengar bodoh, sedangkan menceritakan kejadian yang dialami sendiri hampir tidak bisa salah. Tidak ada yang akan membantah bahwa dapurnya kebanjiran. Rasa aman itu membuat orang yang biasanya diam ikut menyumbang.') },
      { id: 'contoh', title: 'Contoh: aplikasi presensi sekolah', body:
        p('Kamu membuat aplikasi presensi, dan ada masalah pada pembacaan sidik jari. Di timmu masalahnya bernama “false rejection rate tinggi”. Bandingkan apa yang terjadi di ruang guru:') +
        vs('Satu masalah, dua undangan', 'Istilah', 'Akibat',
          ['“FRR sensornya tinggi.”', '“Anak yang sudah hadir bisa tercatat bolos.”'],
          ['Guru mengangguk', '“Iya, terutama habis pelajaran renang!”'],
          ['Tidak ada data baru', 'Jari basah dan keriput sulit terbaca'],
          ['Tim menyetel sensor', 'Presensi dipindah sebelum renang']) +
        p('Pelajaran renang tidak akan pernah muncul di catatan sistem. Kamu hanya akan melihat kegagalan yang menumpuk pada hari Rabu dan mungkin menghabiskan seminggu mencurigai pembaruan perangkat.',
          'Perhatikan juga solusinya. Memindahkan jam presensi tidak membutuhkan kode. Orang yang bisa memutuskannya duduk di ruang guru.') +
        p('Guru yang menyebut renang tidak merasa sedang membantu teknisi. Ia hanya menyambung cerita. Karena itu kamu perlu mendengarkan sambungan-sambungan kecil semacam ini dan mengejarnya: “Selain habis renang, kapan lagi?” Mungkin muncul jawaban berikutnya, seperti sesudah kelas melukis atau saat musim hujan.') },
      { id: 'jenis', title: 'Empat jenis fakta yang hanya mereka punya', body:
        table(['Jenis', 'Contoh dari sekolah'],
          ['Waktu dan pola', 'Selalu Rabu, setelah jam kedua'],
          ['Pengecualian', 'Ada murid yang jarinya selalu gagal terbaca'],
          ['Akal-akalan', 'Guru mencatat di kertas, lalu mengetik ulang sore hari'],
          ['Ukuran penting', 'Orang tua menelepon kalau anaknya tertulis bolos']) +
        p('Baris terakhir sering mengubah urutan pekerjaan. Kesalahan yang jumlahnya kecil bisa berakibat besar bagi sekolah kalau ujungnya telepon dari orang tua yang panik.') +
        p('Catat keempat jenis itu di kolom terpisah selama percakapan berlangsung. Kolom yang masih kosong di akhir menunjukkan apa yang belum kamu tanyakan. Biasanya kolom akal-akalan paling sepi, karena orang tidak menyangka kebiasaannya layak diceritakan. Pertanyaan “sambil menunggu dibetulkan, biasanya bagaimana?” sering berhasil membukanya.',
          'Sesudah itu bacakan kembali ringkasannya supaya mereka bisa membetulkan yang keliru.') },
      { id: 'patah', title: 'Di mana prinsip ini berhenti', body:
        p('Tidak semua masalah punya saksi. Celah keamanan yang belum dimanfaatkan siapa pun belum pernah dirasakan pengguna. Menunggu mereka berkata “itu pernah terjadi” akan membuatmu meremehkannya. Untuk hal seperti ini, kamu perlu menceritakan akibat yang mungkin sambil jujur bahwa itu belum terjadi.',
          'Cerita juga condong kepada yang berkesan. Satu kejadian memalukan akan disebut lebih sering daripada sepuluh kejadian biasa. Perlakukan cerita sebagai petunjuk ke mana harus melihat, lalu periksa jumlahnya di data.',
          'Terakhir, orang bisa tepat tentang apa yang ia alami dan keliru tentang sebabnya. Terima kejadiannya dengan serius, dan uji penjelasannya.') },
      { id: 'pakai', title: 'Memakainya besok', body:
        p('Ambil satu tiket di papan kerjamu yang judulnya hanya dimengerti tim. Tambahkan satu baris di bawahnya: siapa yang mengalami apa, dan kapan. Lalu tunjukkan baris itu kepada satu orang di luar tim, misalnya layanan pelanggan.',
          'Kalau ia menjawab dengan “oh, pantas”, siapkan pena. Kalimat sesudahnya biasanya layak ditulis.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w43-22-mitos-bahasa-mudah-pasti-kurang-tepat',
    title: 'Mitos: Bahasa yang Mudah Pasti Kurang Tepat',
    excerpt: 'Kalimat sehari-hari bisa lebih rinci daripada kalimat teknis. Yang membuat penjelasan meleset adalah angka dan syarat yang hilang, apa pun kosakatanya.',
    tags: ['Menulis', 'Ketelitian'],
    lead: 'Bandingkan dua pengumuman di stasiun: “Terjadi gangguan operasional pada lintas selatan” dan “Kereta 17.40 ke Bogor berangkat 25 menit terlambat dari jalur 3”. Mana yang lebih teliti?',
    sections: [
      { id: 'takut', title: 'Ketakutan yang masuk akal', body:
        p('Kamu menghabiskan bertahun-tahun belajar membedakan kata yang mirip. Autentikasi berbeda dari otorisasi, cadangan berbeda dari replikasi. Lalu seseorang memintamu “pakai bahasa yang gampang saja”, dan rasanya seperti diminta menghapus semua perbedaan itu.',
          'Kamu mungkin juga pernah membaca penyederhanaan yang buruk: benar di permukaan, salah kalau diikuti. Wajar kalau kamu tidak ingin menambah satu lagi.',
          'Jadi kekhawatirannya sah. Yang keliru adalah menganggap ketelitian tinggal di dalam kosakata.') +
        p('Rasa takut itu juga menyangkut harga diri. Rekan setim mungkin membaca versi mudahmu dan mengira kamu tidak tahu istilah yang benar. Kalau itu mengganggumu, sertakan tautan ke catatan teknis di bagian bawah. Pembaca yang membutuhkan akan membukanya, dan kamu tidak perlu membuktikan apa pun di paragraf pertama.') },
      { id: 'banding', title: 'Ketelitian tinggal di angka dan syarat', body:
        anatomy('Kalimat mudah yang teliti', 'Semua katanya dikenal anak sekolah. Tidak ada satu pun bagian yang kabur.',
          ['Kasir samping', 'Siapa yang terkena.'],
          ['bisa menjual ayam yang sudah habis,', 'Apa yang terjadi, dan bahwa itu kemungkinan, belum pasti.'],
          ['paling lama lima belas menit', 'Batas atasnya.'],
          ['setelah kasir depan menjualnya.', 'Titik mulai menghitung.']) +
        p('Sekarang bandingkan dengan “sinkronisasinya asinkron dengan jeda”. Kata-katanya resmi, tetapi berapa jedanya? Dihitung dari mana? Apa akibatnya? Kalimat itu bisa berlaku untuk jeda satu detik maupun satu hari.',
          'Rekan setimmu pun akan bertanya balik. Artinya kalimat teknis itu selama ini terasa teliti hanya karena pendengarnya mengisi sendiri bagian yang kosong.') +
        p('Pengumuman kereta di awal bekerja dengan cara yang sama. Calon penumpang mendapat jam, tujuan, lama terlambat, dan jalurnya. Ia bisa memutuskan apakah sempat membeli makan. “Gangguan operasional” tidak memberinya apa pun untuk dihitung, walaupun terdengar resmi.') },
      { id: 'harga', title: 'Harga dari mitos ini', body:
        ul('Kamu berhenti mencoba. “Nanti jadi tidak akurat” menjadi alasan untuk membacakan versi lama.',
          'Kalau dipaksa, kamu menyederhanakan dengan membuang angka, karena mengira itulah artinya menyederhanakan.',
          'Orang di luar tim belajar bahwa meminta penjelasan berarti menerima versi yang kurang benar.') +
        p('Akibat kedua yang paling sering terlihat pada pesan di aplikasi:') +
        screens('Pesan gagal kirim uang', 'Layar pertama kabur, kedua sulit dibaca, ketiga mudah sekaligus teliti.',
          { name: 'Dibuang', state: 'error', text: 'Ada masalah. Coba lagi nanti.' },
          { name: 'Dipadatkan', state: 'error', text: 'Transaksi pending, menunggu settlement.' },
          { name: 'Diterjemahkan', state: 'ok', text: 'Uang belum sampai. Kalau sampai besok pukul 10 belum masuk, saldo kembali.', button: 'Lihat status' }) +
        p('Layar ketiga butuh satu pertanyaan tambahan kepada tim: benarkah saldo kembali pada jam itu? Menulis dengan mudah memaksa kamu memastikan faktanya. Kalau jawabannya belum pasti, tulis yang pasti saja dan jangan mengarang jamnya.') },
      { id: 'ganti', title: 'Yang boleh diganti dan yang harus tinggal', body:
        p('Keyakinan yang lebih berguna: ' + b('ganti katanya sebebas mungkin, pertahankan angkanya, syaratnya, dan ketidakpastiannya.')) +
        table(['Boleh diganti atau dibuang', 'Harus tetap ada'],
          ['Nama komponen', 'Siapa yang terkena'],
          ['Cara kerja di dalam', 'Batas waktu dan jumlah'],
          ['Singkatan', 'Syarat: “kalau”, “kecuali”, “hanya”'],
          ['Riwayat keputusan', 'Kata “bisa”, “biasanya”, “pasti” yang tepat']) +
        p('Baris terakhir pantas dijaga. “Datanya bisa hilang” dan “datanya hilang” berbeda satu kata, dan orang mengambil keputusan yang berbeda karenanya.',
          'Setelah menulis versi mudahnya, letakkan di sebelah versi teknis. Tanyakan: adakah keputusan yang akan berubah kalau orang hanya membaca versi mudah? Kalau ada, sesuatu yang penting ikut terbuang.') +
        p('Lakukan pemeriksaan itu bersama rekan yang paling teliti di timmu. Minta ia mencari kalimat yang salah, dan jangan minta ia menilai gayanya. Kalau ia berkata “ini benar, hanya bahasanya santai”, tujuanmu tercapai. Kalau ia menemukan syarat yang hilang, kembalikan syarat itu dengan kata biasa, misalnya “kecuali hari libur”.') },
      { id: 'benar', title: 'Kapan mitos ini ada benarnya', body:
        p('Ada tempat ketika kata tertentu tidak boleh diganti. Kontrak, resep obat, dan standar keselamatan memakai istilah baku supaya semua pihak membaca hal yang sama. Mengganti satu kata di sana bisa mengubah arti hukum atau dosis.',
          'Untuk dokumen semacam itu, sandingkan keduanya: teks resmi apa adanya, lalu penjelasan dengan bahasa biasa, disertai keterangan mana yang berlaku kalau berbeda.',
          'Ada pula gagasan yang memang kehilangan bentuk kalau dipendekkan terlalu jauh, seperti peluang atau risiko jangka panjang. Beri ruang beberapa kalimat. Mudah tidak harus pendek.') },
      { id: 'coba', title: 'Uji pada satu kalimatmu', body:
        p('Ambil satu kalimat teknis dari dokumenmu, lalu hitung isinya: ada berapa angka, syarat, dan nama orang atau peran? Sesudah itu tulis versi mudahnya dan hitung lagi.',
          'Kamu mungkin mendapati versi mudahnya justru lebih padat fakta. Pertanyaan “siapa” dan “berapa lama” ternyata belum pernah dijawab di versi yang terdengar pintar.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w43-23-rumus-satu-kejadian',
    title: 'Rumus Satu Kejadian untuk Masalah Teknis Apa Pun',
    excerpt: 'Satu kalimat dengan beberapa titik-titik kosong. Isi sampai habis, bacakan, lalu tanyakan apakah itu pernah terjadi. Contohnya dari aplikasi parkir.',
    tags: ['Template', 'Komunikasi'],
    lead: 'Kalau kamu sering macet di kalimat pertama saat bicara dengan orang di luar tim, pakailah kalimat yang sudah setengah jadi. Tugasmu tinggal mengisi titik-titiknya.',
    sections: [
      { id: 'rumus', title: 'Rumusnya', body:
        quote('“Pukul [waktu], [siapa] sedang [kegiatan]. Lalu [hal yang terjadi]. Karena sistemnya belum tahu bahwa [fakta yang terlewat], orang itu akan [akibat].”') +
        p('Setiap titik-titik memaksa satu keputusan. Kamu tidak bisa mengisi “siapa” dengan “user”, dan tidak bisa mengisi “akibat” dengan “terjadi inkonsistensi”. Rumus ini kaku dengan sengaja. Setelah terbiasa, kamu boleh melonggarkannya.') +
        p('Kurung sikunya boleh kamu isi dengan tangan di kertas, tanpa urutan. Banyak orang lebih mudah memulai dari akibat, lalu mundur ke jamnya.') },
      { id: 'isi', title: 'Mengisinya dari sebuah laporan', body:
        p('Kamu merawat aplikasi parkir sebuah pasar. Di papan kerja ada tiket berbunyi: “Status slot tidak ter-update saat gate keluar dibuka manual.” Kamu perlu membahasnya dengan kepala pengelola parkir.') +
        story('Dari tiket menjadi kejadian', 'Isi satu per satu, dan jangan melompat ke akibat.',
          { at: 'Waktu', title: 'Pukul sembilan pagi', text: 'Saat pasar paling ramai dan palang sering dibuka dengan tangan.' },
          { at: 'Siapa', title: 'Seorang pembeli bermobil', text: 'Orang yang mengalaminya, bukan petugas yang melapor.' },
          { at: 'Kegiatan', title: 'Mengikuti arahan layar', text: 'Layar di pintu masuk menyuruhnya kembali karena penuh.' },
          { at: 'Terlewat', title: 'Dua belas mobil sudah keluar', text: 'Palang dibuka manual, jadi tidak ada yang tercatat.', tag: 'inti masalah' },
          { at: 'Akibat', title: 'Ia pergi', text: 'Padahal di dalam masih ada tempat kosong.', mood: 'down' }) +
        p('Perhatikan bagian “terlewat”. Di sanalah masalah teknisnya tinggal: ada fakta di dunia yang belum sampai ke sistem. Banyak masalah perangkat lunak punya bentuk ini, sehingga rumusnya bisa dipakai berulang.') +
        p('Kalau kamu tidak tahu siapa yang mengalaminya, kunjungi tempatnya atau tanyakan kepada pelapor. Tiket biasanya ditulis dari sisi petugas, padahal kerugiannya sering jatuh kepada orang yang tidak pernah melapor. Pembeli yang putar balik di pintu pasar tidak akan mengirim keluhan. Ia hanya tidak datang lagi.') },
      { id: 'kalimat', title: 'Kalimat jadinya', body:
        quote('“Pukul sembilan pagi, seorang pembeli sedang mengantre di pintu masuk. Lalu layar menulis penuh, jadi ia putar balik. Karena sistemnya belum tahu bahwa dua belas mobil sudah keluar lewat palang yang dibuka manual, orang itu akan pergi, padahal di dalam masih ada tempat.”') +
        p('Bacakan sekali, pelan. Lalu ajukan satu pertanyaan: “Pernah terjadi?” Berhentilah bicara setelah tanda tanya.',
          'Angka dua belas harus berasal dari catatanmu, atau disebut sebagai contoh. Satu angka karangan yang ketahuan bisa menggugurkan seluruh ceritanya.') +
        p('Kepala pengelola mungkin langsung membetulkan, “Jam sembilan sudah longgar, yang parah jam tujuh.” Ganti jamnya saat itu juga di depannya. Kalimat yang dibetulkan bersama akan ia pakai sendiri ketika menerangkan masalah ini kepada atasannya.') },
      { id: 'salah', title: 'Tiga isian yang sering keliru', body:
        table(['Isian lemah', 'Kenapa lemah', 'Isian yang lebih baik'],
          ['Siapa: pengguna', 'Tidak ada wajahnya', 'Pembeli yang baru pertama datang'],
          ['Akibat: data tidak akurat', 'Tidak ada yang rugi di situ', 'Pergi ke pasar lain'],
          ['Waktu: kapan saja', 'Ingatan tidak punya pegangan', 'Pukul sembilan, saat paling ramai'],
          ['Terlewat: API gagal', 'Itu sebab di dalam sistem', 'Mobil yang keluar tidak tercatat']) +
        p('Kalau kamu buntu pada satu titik, biarkan kosong dan bawa kosongnya ke pertemuan. “Aku belum tahu ini paling sering jam berapa” adalah pembuka percakapan yang baik.') +
        p('Kesalahan lain adalah memasukkan dua kejadian ke dalam satu kalimat. Pembeli yang putar balik dan laporan pendapatan yang tidak cocok sama-sama berasal dari palang manual, tetapi pendengarnya berbeda. Buat dua kalimat, lalu bawa yang sesuai dengan orang di hadapanmu. Kepala parkir peduli pada antrean, bendahara peduli pada selisihnya.') },
      { id: 'lanjut', title: 'Setelah mereka menjawab', body:
        p('Ada tiga jawaban yang mungkin, dan masing-masing meminta langkah berbeda:') +
        ul(b('“Pernah.”') + ' Minta rinciannya: hari apa, apa yang dilakukan petugas, bagaimana akhirnya. Perbaiki kalimatmu dengan jawaban itu.',
          b('“Belum pernah.”') + ' Jangan membujuk. Tanyakan kejadian terdekat yang pernah mereka lihat. Bisa jadi masalahnya kecil dan boleh menunggu.',
          b('“Tidak persis begitu.”') + ' Ini jawaban terbaik. Mereka akan membetulkan ceritamu, dan kamu mendapat versi yang benar tanpa mengejarnya.') +
        p('Baru setelah itu kamu bicara tentang perbaikan. Misalnya petugas menekan satu tombol setiap kali membuka palang, dengan harga beberapa detik tambahan saat antrean panjang.') },
      { id: 'periksa', title: 'Periksa kalimatmu', body:
        checks('Sebelum dibacakan',
          'Orang di dalamnya punya peran yang jelas.',
          'Waktunya membuat orang bisa mencari di ingatan.',
          'Bagian “belum tahu bahwa” berisi fakta dunia nyata, tanpa nama komponen.',
          'Akibatnya dirasakan seseorang.',
          'Angkanya punya sumber, atau disebut sebagai contoh.',
          'Kalimat berikutnya adalah pertanyaan.') +
        p('Rumus ini kurang cocok untuk pekerjaan yang belum menyebabkan kejadian apa pun, misalnya menyiapkan server untuk tahun depan. Di sana, ganti kata “pukul” dengan syarat: “Kalau pengunjungnya dua kali lipat, pembeli akan....” Katakan terus terang bahwa itu perkiraan.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w43-24-akal-akalan-pengguna-yang-belum-kamu-tahu',
    title: 'Akal-akalan Pengguna Mana yang Sudah Kamu Temukan?',
    excerpt: 'Kertas tempel, grup obrolan tersendiri, teriakan ke meja sebelah. Pengguna menambal aplikasimu diam-diam, dan tambalan itu menyimpan petunjuk.',
    tags: ['Refleksi', 'Pengguna'],
    lead: 'Di samping layar kasir ada kertas kecil bertuliskan “JANGAN TEKAN F5”. Kertas itu sudah menguning. Tidak ada satu pun laporan masalah yang pernah menyebutkannya.',
    sections: [
      { id: 'daftar', title: 'Tulis yang sudah kamu tahu', body:
        p('Mulai dengan daftar. Akal-akalan apa saja yang pernah kamu lihat dilakukan orang untuk menutupi kekurangan aplikasimu? Beberapa bentuk yang umum:') +
        ul('Kertas tempel berisi urutan tombol atau larangan.',
          'Grup obrolan yang fungsinya mengabari hal yang seharusnya tampil di aplikasi.',
          'Lembar hitung tersendiri yang “lebih dipercaya”.',
          'Satu orang yang selalu ditanya, karena hanya ia yang tahu caranya.',
          'Isian asal seperti titik atau angka nol supaya formulir mau tersimpan.') +
        p('Kalau daftarmu kosong, jangan buru-buru senang. Lebih sering itu berarti belum ada yang bercerita kepadamu.') +
        p('Tulis juga perasaanmu saat menemukannya. Kesal, geli, atau kagum? Rasa kagum biasanya tanda bahwa tambalannya lebih pintar daripada rancanganmu.') },
      { id: 'cara', title: 'Bagaimana kamu mengetahuinya?', body:
        table(['Kamu tahu dari...', 'Yang ditunjukkannya'],
          ['Melihat sendiri di tempat kerja', 'Kunjungan langsung bekerja. Kapan yang berikutnya?'],
          ['Diceritakan pengguna', 'Ada kepercayaan. Jaga orang itu'],
          ['Kebetulan dari obrolan lain', 'Banyak yang belum terdengar'],
          ['Data yang aneh', 'Bagus. Tanyakan cerita di baliknya'],
          ['Keluhan saat akal-akalannya gagal', 'Kamu tahu paling akhir']) +
        p('Pengguna jarang menyembunyikannya dengan sengaja. Bagi mereka, itu sekadar cara kerja. Mereka tidak menganggapnya masalah, jadi tidak ada yang perlu dilaporkan. Sebagian malah khawatir dimarahi karena memakai aplikasi dengan cara yang salah.') +
        p('Perhatikan berapa lama akal-akalan itu sudah berjalan sebelum kamu tahu. Jarak itu mengukur seberapa jauh mejamu dari pekerjaan mereka. Kalau jaraknya berbulan-bulan, tambahkan satu kunjungan rutin sebelum menambah satu fitur lagi.') },
      { id: 'baca', title: 'Baca apa yang dikatakan tambalannya', body:
        p('Setiap akal-akalan adalah rancangan kecil yang dibuat orang yang paling butuh. Tanyakan kepadanya: apa yang dihasilkan tambalan ini, yang tidak dihasilkan aplikasiku?') +
        iceberg('Lembar hitung milik admin gudang', 'Ia tidak sedang melawan aplikasimu. Ia sedang menyelesaikan pekerjaannya.', 'Satu berkas bernama “stok asli”',
          'Aplikasi tidak bisa mencatat barang rusak', 'Ia perlu angka itu setiap Jumat', 'Pernah salah kirim karena percaya layar', 'Tidak tahu harus melapor ke siapa') +
        p('Kalau tambalannya tentang kecepatan, berarti jalan resminya terlalu panjang. Kalau tentang kepercayaan, seseorang pernah dikecewakan angkanya. Kalau tentang ingatan, layarnya tidak menampilkan hal yang diperlukan pada waktunya.') +
        p('Tambalan juga memberi tahu bentuk solusi yang nyaman bagi mereka. Admin gudang memilih lembar hitung karena bisa menambah kolom kapan saja. Kalau kamu menggantinya dengan formulir kaku berisi sepuluh isian wajib, lembar hitungnya akan hidup lagi dalam sebulan. Lihat apa yang ia sukai dari caranya sekarang, lalu pertahankan bagian itu.') },
      { id: 'tindak', title: 'Lalu, apa yang kamu lakukan dengannya?', body:
        p('Jawab untuk satu akal-akalan yang paling kamu ingat:') +
        ol('Apakah akhirnya masuk ke dalam aplikasi? Kalau ya, apakah orang yang menemukannya diberi tahu?',
          'Kalau tidak masuk, apakah itu keputusan atau kelupaan?',
          'Apa yang akan terjadi kalau orang yang memegang akal-akalan itu cuti dua minggu?') +
        p('Pertanyaan ketiga sering menentukan urutan. Tambalan yang dipegang satu orang adalah risiko, meskipun hari ini semuanya berjalan lancar.',
          'Tidak semua akal-akalan harus dijadikan fitur. Kertas tempel yang berisi nomor telepon tukang galon memang lebih baik tetap menjadi kertas. Ada juga tambalan yang berbahaya, seperti sandi yang ditempel di layar. Yang seperti itu perlu ditangani cepat, dengan memberi jalan pengganti yang sama mudahnya. Melarang saja hanya membuat kertasnya pindah ke laci.') },
      { id: 'pancing', title: 'Memancing cerita yang belum keluar', body:
        p('Pertanyaan “ada masalah dengan aplikasinya?” biasanya dijawab “aman”. Coba yang ini, sambil duduk di sebelah orangnya:') +
        ul('“Boleh lihat apa saja yang kamu buka dari pagi sampai siang?”',
          '“Kalau ada pegawai baru, apa yang kamu ajarkan dan tidak ada di aplikasinya?”',
          '“Ada catatan di kertas atau berkas lain yang kamu pakai bersama ini?”') +
        p('Tunjukkan bahwa kamu tertarik, dan jangan mengoreksi. Sekali saja kamu berkata “harusnya tidak begitu”, lembar hitungnya akan ditutup saat kamu datang lagi.') +
        p('Tanyakan juga tentang hari yang tidak biasa: akhir bulan, saat rekan sakit, atau ketika internet mati. Akal-akalan sering disimpan untuk hari-hari seperti itu dan tidak terlihat pada kunjungan biasa. Kalau diizinkan, datanglah sekali pada salah satunya. Duduklah di pinggir, jangan menambah pekerjaan mereka, dan simpan pertanyaanmu sampai keadaan tenang.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Kunjungi satu pengguna, atau minta panggilan video lima belas menit sambil ia bekerja seperti biasa. Bawa satu tujuan: menemukan satu benda di sekitar layarnya yang ada karena aplikasimu kurang.',
          'Setelah menemukannya, katakan terima kasih dan tanyakan sejak kapan benda itu di sana. Kertas yang menguning tadi mungkin sudah dua tahun menunggu ada orang yang bertanya.') },
    ],
  },
];
