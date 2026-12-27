import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, fig, node, arr, row, ask, anatomy, dots, hub, receipt, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w43-31-satu-gambar-satu-akibat-satu-pilihan',
    title: 'Satu Gambar, Satu Akibat, Satu Pilihan',
    excerpt: 'Tiga hal yang cukup untuk membawa keputusan teknis ke ruangan mana pun. Lengkap dengan batasnya: apa yang tidak boleh ikut dibuang demi kesederhanaan.',
    tags: ['Rapat', 'Keputusan'],
    lead: 'Tas kerjamu jadi jauh lebih ringan. Tidak ada tiga halaman, tidak ada enam kotak. Yang kamu bawa ke ruangan hanya tiga hal, dan masing-masing punya tugas.',
    sections: [
      { id: 'tiga', title: 'Tiga hal yang kamu bawa', body:
        hub('Isi tas untuk satu keputusan', 'Kalau salah satunya hilang, dua yang lain ikut melemah.', 'Satu keputusan', 'yang harus diambil hari ini',
          ['Satu gambar', 'Supaya semua orang melihat hal yang sama'],
          ['Satu akibat', 'Supaya semua orang tahu kenapa peduli'],
          ['Satu pilihan', 'Supaya ada yang bisa dijawab']) +
        p('Gambar tanpa akibat hanya menjadi hiasan. Akibat tanpa pilihan membuat orang cemas dan tidak tahu harus berbuat apa. Pilihan tanpa keduanya akan dijawab “terserah”.') +
        p('Isi tasnya disusun dari belakang: tentukan pilihannya dulu, lalu cari akibat dan gambar yang mendukungnya.') },
      { id: 'gambar', title: 'Satu gambar', body:
        p('Gambarnya boleh dua piring di meja, coretan di kertas, foto rak, atau tangkapan satu layar. Syaratnya, orang bisa menebak maksudnya sebelum kamu selesai bicara.',
          'Uji dengan menutup keterangannya. Kalau tanpa keterangan gambarnya tidak berarti apa-apa, yang bekerja selama ini adalah keterangannya. Cari gambar lain.',
          'Benda nyata sering mengalahkan slide. Benda bisa dipegang dan digeser oleh siapa pun, sehingga orang lain juga bisa ikut menjelaskan. Slide hanya bisa digeser olehmu.') +
        p('Foto dari tempat kerja mereka sendiri punya tenaga tambahan. Orang langsung mengenali rak, meja, dan sudutnya, lalu mulai membetulkan: “Itu foto pagi, kalau siang penuh.” Minta izin sebelum memotret, dan pastikan tidak ada wajah atau data pelanggan yang ikut terlihat.') },
      { id: 'akibat', title: 'Satu akibat', body:
        p('Sebutkan siapa yang mengalaminya, kapan, dan apa yang ia rasakan. “Pembeli kedua sudah bayar, lalu ayamnya habis.” Satu kalimat, satu orang.',
          'Kamu mungkin punya lima akibat. Pilih yang paling dekat dengan orang di ruangan. Untuk pemilik usaha, barangkali uang yang harus dikembalikan. Untuk kasir, wajah pembeli yang marah. Sisanya disimpan, dan dikeluarkan kalau ditanya.') +
        p('Uji pilihanmu dengan bertanya siapa yang akan bereaksi paling cepat. Kalau semua akibat hanya menyebut “sistem” atau “laporan”, cari lagi sampai ada orangnya. Akibat yang terlalu besar juga kurang membantu. “Usaha bisa rugi” terdengar serius, tetapi tidak menunjuk kejadian mana pun yang bisa diingat.') },
      { id: 'pilihan', title: 'Satu pilihan, lengkap dengan harganya', body:
        p('“Satu pilihan” berarti satu hal yang harus diputuskan, dengan beberapa jawaban yang mungkin. Setiap jawaban punya harga, dan harga itu diucapkan sebelum orang memilih.') +
        table(['Jawaban', 'Yang didapat', 'Yang dibayar'],
          ['Kabar stok tiap menit', 'Jual ganda jauh lebih jarang', 'Data naik, dan masih mungkin terjadi'],
          ['Sisa tiga, tanya dapur', 'Porsi terakhir dipastikan', 'Antrean sedikit lebih lambat'],
          ['Biarkan seperti sekarang', 'Tidak ada pekerjaan baru', 'Kasir terus menanggung keluhan']) +
        p('Selalu sertakan pilihan untuk tidak melakukan apa-apa. Itu jawaban yang sah, dan menyebutkannya menunjukkan bahwa kamu tidak sedang menjual sesuatu.',
          'Kalau kamu punya saran, sampaikan juga beserta alasannya. Orang datang kepadamu karena pengetahuanmu, jadi menyembunyikan pendapat tidak menolong. Pisahkan saja dengan jelas mana fakta dan mana saranmu.') +
        p('Urutannya boleh kamu atur, tetapi panjang uraiannya sebaiknya seimbang. Pilihan yang kamu sukai cenderung mendapat tiga kalimat hangat, dan yang lain satu kalimat dingin. Pendengar menangkap condongnya tanpa bisa menyebutnya.') },
      { id: 'tutup', title: 'Ganti kalimat penutupnya', body:
        fig('Pertanyaan yang membuka mulut', 'Orang lebih mudah bercerita daripada mengaku bingung.',
          row(node('“Ada pertanyaan?”', 'Harus mengaku belum paham'), arr('ganti'), node('“Pernah terjadi di sini?”', 'Tinggal mengingat', true)),
          row(ask('Mereka bercerita?'), arr('ya'), node('Dengarkan, lalu pilih bersama'))) +
        p('Kalau jawabannya cerita, kamu tahu mereka menangkap maksudmu. Kalau jawabannya “belum pernah”, kamu mendapat informasi yang sama pentingnya: mungkin masalah ini belum layak dibayar mahal.') +
        p('Setelah pilihannya diambil, minta satu orang mengucapkannya kembali dan sepakati kapan dilihat lagi. “Kita coba dua akhir pekan, lalu kita hitung lagi kejadiannya.” Keputusan yang punya tanggal tinjau terasa lebih ringan diambil, karena semua orang tahu masih ada kesempatan membetulkannya. Tulis tanggal itu di pesan penutup rapat.') },
      { id: 'batas', title: 'Yang tidak boleh ikut dibuang', body:
        p('Kesederhanaan punya dua pagar. Yang pertama: ' + b('jangan membuang bagian yang mengubah keputusan.') + ' Kemungkinan jual ganda yang masih tersisa harus tetap disebut, walaupun merusak kalimat yang sudah rapi.',
          'Yang kedua menyangkut nada. Jangan memakai suara seperti sedang bicara kepada anak kecil. Orang di hadapanmu ahli di bidangnya, dan belum mendengar istilahmu. Itu saja bedanya.',
          'Cara ini juga tidak perlu dipakai di semua ruangan. Ketika semua yang hadir memakai istilah yang sama, satu istilah lebih cepat dan lebih tepat daripada cerita ayam bakar.',
          'Untuk mencobanya, ambil satu istilah yang sering kamu ucapkan kepada orang di luar tim. Tulis satu kalimat tentang apa yang dialami orang ketika hal itu terjadi, tanpa menyebut istilahnya. Kalau kalimat itu sudah ada, sepertiga isi tasmu sudah siap.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w43-32-menggambar-di-tisu-saat-rapat',
    title: 'Saat Selembar Tisu Lebih Berguna daripada Proyektor',
    excerpt: 'Proyektor macet, atau rapatnya terjadi di warung kopi. Kamu punya pena dan tisu. Begini cara menggambar hal yang membuat empat orang bicara bersamaan.',
    tags: ['Rapat', 'Visual'],
    lead: 'Kabel layarnya tidak cocok. Lima orang menunggu di sekitar meja dengan kopi yang mulai dingin. Tanganmu meraih satu-satunya bidang kosong yang tersedia: tisu.',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Kamu bertemu pengelola katering di warung kopi untuk membahas pesanan dari luar kota yang sering terlambat dimasak. Presentasimu ada di laptop, tetapi layarnya kecil dan silau. Dua orang memicingkan mata, satu orang membuka ponsel.',
          'Naluri pertamamu adalah meminta maaf dan memutar laptop bergantian. Ada pilihan lain yang lebih baik. Kamu menggambar satu piring dan satu jam dinding, lalu berkata, “Pesanan masuk pukul tiga, dapur baru melihatnya pukul empat. Pernah terjadi di sini?”') +
        chat('Setelah gambar piring dan jam', 'Coretannya jelek, dan tidak ada yang memedulikannya.',
          { who: 'Pengelola', text: 'Sering! Kemarin nasi kotak untuk pengajian.' },
          { who: 'Juru masak', text: 'Karena HP-nya dibawa ke pasar.' },
          { who: 'Admin', text: 'Lho, bukannya sudah ada HP dapur?' },
          { who: 'Juru masak', text: 'Yang itu baterainya bocor.' }) },
      { id: 'kenapa', title: 'Kenapa coretan jelek bekerja', body:
        p('Gambar di tisu lahir di depan mata mereka. Setiap garis muncul bersamaan dengan kata yang menjelaskannya, sehingga tidak ada yang harus mengejar. Diagram yang sudah jadi datang sekaligus, dan orang tidak tahu harus mulai melihat dari mana.',
          'Bentuknya yang kasar juga memberi izin. Orang segan mengubah slide yang rapi, tetapi tidak segan merebut pena dan menambahkan satu garis pada tisu. Ketika itu terjadi, gambarnya sudah menjadi milik bersama.',
          'Terakhir, tisu itu kecil. Kamu terpaksa memilih satu hal untuk digambar, dan pilihan itulah yang selama ini kurang di slidemu.') +
        p('Ada hal kecil lain yang bekerja: mata semua orang turun ke meja yang sama. Pada slide, semua wajah menghadap layar dan kamu berdiri sendirian di sampingnya. Pada tisu, kalian membungkuk bersama, dan jarak antara penjelas dan pendengar ikut mengecil.') },
      { id: 'tanda', title: 'Tanda bahwa kamu perlu pena', body:
        ul('Kamu sudah dua kali berkata “bayangkan saja”.',
          'Dua orang setuju, tetapi ternyata membayangkan hal yang berbeda.',
          'Ada yang bertanya “yang mana?” sambil menunjuk udara.',
          'Pembahasannya menyangkut urutan, jarak, atau waktu tunggu.') +
        p('Tanda kedua sering baru terlihat belakangan. Pengelola dan admin sama-sama berkata “nanti dapur dikabari”, yang satu membayangkan telepon, yang lain membayangkan pesan grup. Begitu kamu menggambar panah dari pesanan ke dapur dan bertanya lewat apa, perbedaannya muncul di atas kertas.') },
      { id: 'sepuluh', title: 'Sepuluh menit dengan selembar tisu', body:
        story('Menggambar tanpa bakat menggambar', 'Lingkaran, garis, dan angka jam sudah cukup.',
          { at: 'Menit 0', title: 'Pilih satu kejadian', text: 'Pesanan masuk, dapur terlambat tahu. Jangan menggambar seluruh sistem.' },
          { at: 'Menit 1', title: 'Gambar dua benda', text: 'Satu piring untuk pesanan, satu jam untuk waktunya. Ucapkan sambil menggambar.' },
          { at: 'Menit 2', title: 'Beri satu angka', text: 'Tulis “3” dan “4”. Jaraknya langsung terlihat.', tag: 'inti gambar' },
          { at: 'Menit 3', title: 'Bertanya, lalu letakkan pena', text: '“Pernah terjadi di sini?” Pena ditaruh di tengah meja.', mood: 'up' },
          { at: 'Menit 4–8', title: 'Biarkan mereka mengubahnya', text: 'Tambahkan HP, pasar, dan baterai kalau mereka menyebutnya.', mood: 'up' },
          { at: 'Menit 9', title: 'Potret hasilnya', text: 'Kirim ke grup dengan satu kalimat keputusan.' }) +
        p('Menaruh pena di tengah meja adalah undangan tanpa kata. Kalau pena tetap di tanganmu, gambarnya tetap punyamu.') +
        p('Kalau tanganmu gugup, latih tiga bentuk saja: lingkaran untuk benda, kotak untuk tempat, garis untuk perpindahan. Beri nama dengan huruf besar supaya terbaca dari seberang meja. Selebihnya biarkan ucapanmu yang bekerja. Orang akan mengingat angka tiga dan empat, dan tidak ada yang mengingat apakah piringmu bulat.') },
      { id: 'simpan', title: 'Tisu mudah hilang', body:
        p('Coretan yang hidup di rapat bisa menjadi teka-teki besok pagi. Orang yang tidak hadir hanya melihat lingkaran dan angka. Jadi kirim fotonya beserta isi pembicaraannya:') +
        quote('“Hasil obrolan tadi: pesanan luar kota masuk pukul tiga, dapur baru melihat pukul empat karena HP dibawa ke pasar. Diputuskan: HP dapur diganti baterainya besok, dan setiap pesanan baru berbunyi di sana. Yang belum terjawab: siapa yang memegang waktu juru masak libur?”') +
        p('Fotonya membantu yang hadir untuk mengingat. Kalimatnya membantu yang tidak hadir untuk mengerti. Kamu membutuhkan keduanya.') +
        p('Kirim pada hari yang sama, selagi semua orang masih ingat siapa mengatakan apa. Kalau ada yang membetulkan, perbarui kalimatnya di grup itu juga.') },
      { id: 'kapan', title: 'Kapan proyektor tetap menang', body:
        p('Coretan tidak cocok kalau ketelitiannya penting: angka laporan, tampilan yang akan dibuat persis, atau data yang harus dibandingkan. Ruangan berisi tiga puluh orang juga tidak bisa melihat tisumu.',
          'Untuk pertemuan daring, padanannya adalah kertas kosong di depan kamera, atau papan gambar bersama yang masih kosong saat rapat dimulai. Kuncinya sama: gambarnya tumbuh bersama ucapanmu.',
          'Kalau kamu tetap membawa slide, sisipkan satu halaman putih. Pada saat pembicaraan mulai berputar, berhentilah di sana dan menggambar. Satu halaman kosong kadang menjadi halaman yang paling diingat.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w43-33-hormat-terlihat-dari-yang-tidak-disembunyikan',
    title: 'Hormat Terlihat dari Hal yang Tidak Kamu Sembunyikan',
    excerpt: 'Menyederhanakan penjelasan berbeda dari menyederhanakan kenyataan. Mengganti istilah itu menolong, menghapus risikonya diam-diam itu meremehkan.',
    tags: ['Kejujuran', 'Komunikasi'],
    lead: '“Tenang saja, aman kok.” Kalimat itu bebas istilah, ramah, dan mudah dimengerti. Kadang itulah kalimat paling merendahkan yang bisa kamu ucapkan kepada orang yang sedang mengambil keputusan.',
    sections: [
      { id: 'prinsip', title: 'Dua jenis penyederhanaan', body:
        p('Ada penyederhanaan yang mengurangi beban membaca, dan ada yang mengurangi kenyataan. Keduanya menghasilkan kalimat pendek yang enak didengar, sehingga mudah tertukar.',
          'Yang pertama mengganti kata sulit dengan kata yang dikenal. Yang kedua membuang bagian yang tidak menyenangkan, lalu diam tentang pembuangannya. ' + b('Orang berhak mendengar bagian yang tidak enak, dengan kata yang bisa mereka pahami.')) +
        vs('Lihat apa yang hilang', 'Kenyataan dikurangi', 'Kata diganti',
          ['“Sudah beres.”', '“Sudah jauh berkurang, tetapi masih bisa terjadi di jeda satu menit.”'],
          ['“Datanya aman.”', '“Datanya disalin tiap malam. Yang masuk hari ini belum tersalin.”'],
          ['“Pilihan ini lebih bagus.”', '“Pilihan ini lebih cepat, dan biaya bulanannya naik.”']) },
      { id: 'kenapa', title: 'Kenapa menyembunyikan terasa baik', body:
        p('Kita jarang menghapus risiko karena licik. Alasannya sering terdengar mulia: tidak mau membuat orang khawatir, tidak mau memperpanjang rapat, atau merasa orangnya tidak akan mengerti.',
          'Alasan ketiga perlu diwaspadai. Di dalamnya ada keputusan yang kamu ambil atas nama orang lain: “Ia tidak sanggup menghadapi ini.” Kamu sudah merendahkannya, walaupun nadamu hangat.') +
        iceberg('Di balik “tenang saja”', 'Pendengar hanya menerima bagian atas, dan mengira itu seluruhnya.', '“Tenang saja, aman”',
          'Ada keadaan yang belum diuji', 'Biaya yang akan muncul tiga bulan lagi', 'Pilihan lain yang tidak disebut', 'Dugaan bahwa mereka tidak akan paham') +
        p('Ada juga dorongan yang lebih sederhana: kamu ingin disukai. Kabar baik membuat pertemuan hangat, dan kamu pulang dengan perasaan enak. Biayanya ditagih kemudian, kepada orang yang tidak pernah tahu bahwa ia sedang berutang.') },
      { id: 'domain', title: 'Contoh dari tukang bangunan', body:
        p('Kamu merenovasi kamar mandi. Tukangnya berkata, “Kalau pipa lama tidak diganti sekarang, bisa saja masih kuat lima tahun. Bisa juga bocor tahun depan, dan keramiknya harus dibongkar lagi. Ganti sekarang nambah sekian. Aku sendiri akan menggantinya.”',
          'Tidak ada istilah di sana. Risikonya disebut, ketidakpastiannya disebut, harganya disebut, dan sarannya terpisah dari faktanya. Kamu mungkin memilih tidak mengganti, dan kalau tahun depan bocor kamu tidak akan merasa ditipu.',
          'Bandingkan dengan tukang yang hanya berkata “pipanya masih oke”. Kalimatnya lebih menenangkan pada hari itu, dan jauh lebih mahal pada hari bocornya.') +
        p('Perhatikan bahwa tukang itu tidak menakut-nakuti. Ia menyebut dua kemungkinan dengan bobot yang sama, masih kuat atau bocor. Pilihannya tetap di tanganmu. Rasa hormatnya terletak di sana: ia percaya kamu sanggup menimbang sendiri setelah tahu apa yang ia tahu.') },
      { id: 'apa', title: 'Bagian yang wajib ikut', body:
        p('Tidak semua rincian perlu disampaikan. Kamu masih harus memilih. Patokannya: kalau orang itu mengetahuinya, mungkinkah ia memilih berbeda?') +
        table(['Rincian', 'Bisa mengubah pilihan?', 'Sampaikan?'],
          ['Masalahnya masih bisa terjadi', 'Ya', 'Ya, dengan perkiraan kekerapannya'],
          ['Biaya naik tiap bulan', 'Ya', 'Ya, di awal'],
          ['Sulit dibatalkan kalau sudah jalan', 'Ya', 'Ya, dengan jelas'],
          ['Kamu belum yakin soal satu hal', 'Ya', 'Ya, beserta kapan kamu akan tahu'],
          ['Pustaka yang dipakai', 'Hampir tidak pernah', 'Hanya kalau ditanya']) +
        p('Kalau kamu ragu, sampaikan saja dalam satu kalimat. Menambahkan satu risiko yang ternyata tidak dipedulikan hanya memakan beberapa detik. Menghilangkan satu risiko yang ternyata penting bisa memakan hubungan kerja. Tulis juga di ringkasan rapat, supaya orang bisa membacanya lagi saat pikirannya lebih tenang.') },
      { id: 'cara', title: 'Menyampaikan kabar tidak enak dengan bahasa mudah', body:
        ol('Sebutkan kejadiannya dulu, tanpa pengantar yang panjang.',
          'Beri ukuran: seberapa sering, seberapa lama, berapa banyak.',
          'Sebutkan apa yang bisa dilakukan kalau itu terjadi.',
          'Beri waktu. Jangan langsung menghibur dengan “tapi jarang kok”.') +
        p('Langkah keempat terasa kikuk. Orang butuh beberapa detik untuk menimbang, dan hiburan yang terlalu cepat membuat mereka merasa tidak boleh khawatir. Kekhawatiran yang tepat ukuran adalah bagian dari memutuskan dengan baik.') +
        p('Setelah itu, tanyakan apa yang paling mengganggu mereka dari kabar tersebut. Jawabannya menunjukkan bagian mana yang perlu diberi jalan keluar lebih dulu, dan kadang berbeda dari dugaanmu.') },
      { id: 'batas', title: 'Kapan boleh menahan informasi', body:
        p('Jujur tidak sama dengan menumpahkan segalanya. Menyebut dua puluh kemungkinan buruk tanpa ukuran juga bentuk penyembunyian, karena yang penting tenggelam di antaranya. Pilih yang berpengaruh, dan sebutkan bahwa daftar lengkapnya ada.',
          'Ada pula informasi yang memang tidak boleh dibagikan, misalnya data pelanggan lain atau rincian celah keamanan yang belum ditutup. Katakan bahwa ada hal yang belum bisa kamu ceritakan, beserta alasannya. Orang menghargai batas yang diumumkan.',
          'Sebelum mengirim penjelasan berikutnya, cari satu kalimat yang sempat kamu hapus karena merusak suasana. Baca lagi. Kalau kalimat itu bisa mengubah pilihan seseorang, kembalikan ke tempatnya.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w43-34-mitos-istilah-harus-selalu-dihindari',
    title: 'Mitos: Istilah Teknis Harus Selalu Dihindari',
    excerpt: 'Istilah lahir karena berguna. Satu kata bisa menggantikan satu paragraf, asalkan semua orang di ruangan mengenalnya. Periksa ruangannya dulu.',
    tags: ['Komunikasi', 'Tim'],
    lead: 'Bayangkan pemain orkestra yang dilarang berkata “crescendo”. Setiap latihan dirigennya harus menjelaskan “mainkan makin lama makin keras” kepada empat puluh orang yang sudah tahu.',
    sections: [
      { id: 'terasa', title: 'Kenapa mitos ini muncul', body:
        p('Setelah beberapa kali melihat wajah bingung, kamu mungkin bertobat terlalu jauh. Semua istilah dianggap dosa. Ulasan kode ditulis seperti surat untuk nenek, dan setiap singkatan disertai permintaan maaf.',
          'Dorongannya baik. Nasihat “pakai bahasa sederhana” memang sering diulang, dan orang yang gemar istilah kerap menyebalkan. Hanya saja, nasihat itu kehilangan separuh kalimatnya: sederhana ' + b('bagi siapa?')) },
      { id: 'guna', title: 'Yang dikerjakan sebuah istilah', body:
        receipt('Kalau “race condition” dilarang', 'Biaya ini ditanggung tim yang sebenarnya sudah saling mengerti.', 'satu sore yang lambat',
          ['Menjelaskan urutan dua proses', 'satu paragraf'],
          ['Memastikan maksudnya sama', 'dua pesan balasan'],
          ['Mencari bahan bacaan', 'kata kunci yang salah'],
          ['Menulis nama tesnya', 'kalimat dua baris']) +
        p('Istilah yang baik membawa makna yang sudah disepakati, lengkap dengan cara mencarinya, contoh kasusnya, dan daftar penyembuhannya. Di antara orang yang mengenalnya, menggantinya dengan cerita justru menghilangkan ketelitian. “Dua proses saling mendahului” bisa berarti beberapa masalah yang berbeda.') +
        p('Istilah juga memberi pegangan bersama untuk belajar. Ketika kamu menulis “race condition” di catatan perbaikan, rekan yang membacanya setahun kemudian bisa mencari buku, tulisan, dan contoh kode dengan dua kata itu. Cerita tentang ayam terakhir membuatnya mengerti kejadiannya, tetapi tidak menuntunnya ke pengetahuan yang lebih luas.') },
      { id: 'harga', title: 'Harga menghindarinya sama sekali', body:
        ul(b('Rekanmu harus menebak.') + ' Mereka menerjemahkan balik cerita halusmu ke istilah yang seharusnya, dan terjemahannya bisa berbeda-beda.',
          b('Orang baru tidak belajar.') + ' Anggota baru yang tidak pernah mendengar istilahnya akan kesulitan membaca dokumentasi dan mencari jawaban sendiri.',
          b('Terdengar merendahkan.') + ' Bercerita tentang piring dan ayam kepada sesama teknisi membuat mereka bertanya-tanya kamu menganggap mereka apa.') +
        p('Yang ketiga ironis. Cara bicara yang menghormati di satu ruangan bisa menyinggung di ruangan lain, tanpa satu kata pun berubah.') +
        p('Di dalam tim, cara terbaik sering kali memakai keduanya. Judul catatan memakai istilahnya supaya bisa dicari, dan kalimat pertamanya memakai kejadian supaya terasa. Rekan lama membaca judulnya saja. Rekan baru membaca keduanya dan mempelajari satu kata.') },
      { id: 'periksa', title: 'Pertanyaan yang menggantikan larangan', body:
        p('Buang aturan “hindari istilah”. Pakai satu pertanyaan: ' + b('apakah semua orang yang harus mengerti di sini mengenal kata ini?')) +
        quad('Pakai atau terjemahkan?', 'Kotak yang disorot adalah tempat salah paham paling mahal.',
          ['Semua mengenal', 'Ada yang belum'], ['Tidak memutuskan', 'Harus memutuskan'],
          [['Pakai saja', 'Obrolan tim sehari-hari.'], ['Artikan singkat', 'Rekan baru yang ikut menyimak.'], ['Pakai dengan tepat', 'Ulasan rancangan.'], ['Terjemahkan dulu', 'Pemilik usaha, bagian lain.']], 3) +
        p('Ruangan campuran paling sering terjadi, misalnya tiga teknisi dan satu orang keuangan yang memegang anggaran. Ikuti kebutuhan orang yang memutuskan. Teknisi tidak dirugikan oleh satu kalimat tambahan, sementara orang keuangan dirugikan oleh satu kata yang terlewat.') +
        p('Kalau kamu tidak yakin, tanyakan dengan ringan di awal: “Aku akan sering memakai kata ‘staging’. Perlu kuterangkan dulu?” Ajukan kepada ruangan, jangan kepada satu orang. Lebih aman lagi, langsung sertakan artinya tanpa bertanya, karena tidak semua orang mau mengaku. Tambahan lima detik itu hampir tidak pernah dikeluhkan.') },
      { id: 'cara', title: 'Memperkenalkan istilah dengan sopan', body:
        p('Kadang kata itu akan dipakai berkali-kali, dan orang di luar tim perlu mengenalnya. Beri kejadiannya dulu, baru namanya:') +
        anatomy('Memperkenalkan satu istilah', 'Setelah ini, kata “rollback” boleh dipakai bebas sepanjang rapat.',
          ['Kalau versi baru bermasalah,', 'Keadaan yang memicunya.'],
          ['kita kembalikan ke versi kemarin.', 'Yang terjadi, dengan kata biasa.'],
          ['Butuh sekitar sepuluh menit.', 'Ukuran yang berguna untuk memutuskan.'],
          ['Kami menyebutnya rollback.', 'Namanya, supaya nanti dikenali di pesan.']) +
        p('Orang dewasa senang mendapat kata baru yang berguna. Pada rapat berikutnya, jangan kaget kalau bagian keuangan yang lebih dulu bertanya, “Kalau gagal, kita rollback, kan?”') +
        p('Tulis juga kata itu di papan atau di undangan rapat, supaya orang bisa melihat ejaannya dan mencarinya sendiri nanti.') },
      { id: 'benar', title: 'Kapan menghindari memang lebih baik', body:
        p('Ada tempat yang pembacanya tidak bisa kamu periksa: pesan galat untuk umum, halaman bantuan, pengumuman gangguan, dan formulir. Di sana anggap saja selalu ada yang belum mengenal istilahmu, lalu tulis dengan kata biasa.',
          'Istilah yang hanya dipakai timmu sendiri juga patut dicurigai. Nama proyek internal atau singkatan buatan sendiri tidak dikenal siapa pun di luar, bahkan oleh teknisi berpengalaman yang baru bergabung.',
          'Selebihnya, pakailah istilahmu dengan tenang di rumahnya sendiri. Tugasmu hanya melihat siapa yang sedang duduk di ruang tamu sebelum mulai bicara.') +
        p('Kontrak dan surat resmi berada di tengah. Di sana istilah sering wajib ada, jadi tambahkan keterangan singkat pada pemakaian pertama.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w43-35-kartu-persiapan-rapat',
    title: 'Kartu Persiapan Rapat yang Muat di Saku',
    excerpt: 'Empat kotak pada satu kartu kecil: gambar, akibat, pilihan, penutup. Diisi bersama dari contoh perumahan yang gerbangnya mau memakai kartu akses.',
    tags: ['Template', 'Rapat'],
    lead: 'Ambil kertas seukuran kartu nama, atau lipat selembar kertas menjadi delapan. Ukuran kecil itu disengaja: ia akan menolak semua yang tidak perlu kamu bawa.',
    sections: [
      { id: 'kartu', title: 'Empat kotaknya', body:
        table(['Kotak', 'Isinya', 'Batasnya'],
          ['Gambar', 'Benda atau coretan yang dimengerti tanpa keterangan', 'Satu'],
          ['Akibat', 'Siapa, kapan, apa yang ia alami', 'Dua kalimat'],
          ['Pilihan', 'Dua jawaban yang mungkin, dengan harga masing-masing', 'Dua baris'],
          ['Penutup', '“Pernah terjadi di sini?”', 'Satu pertanyaan']) +
        p('Kartu ini alat untukmu, tidak untuk dibagikan. Kamu mengisinya sebelum berangkat, melirik sekali di depan pintu, lalu berbicara sambil menatap orang.') },
      { id: 'kasus', title: 'Kasusnya', body:
        p('Pengurus sebuah perumahan ingin gerbang yang dibuka dengan kartu. Kamu diminta memasangnya. Setelah memeriksa, kamu menemukan satu persoalan: pembaca kartunya membutuhkan internet untuk memastikan kartu masih berlaku, sedangkan internet di pos satpam sering putus saat hujan.',
          'Di catatanmu tertulis “perlu keputusan fail-open atau fail-closed saat otorisasi offline”. Kalimat itu tepat, dan tidak akan menolong siapa pun di balai warga nanti malam.') +
        p('Sebelum mengisi kartu, pastikan dulu keputusannya memang milik warga. Merek pembaca kartu dan cara menyimpan datanya bisa kamu putuskan bersama pengurus. Perilaku gerbang saat internet putus menyentuh keamanan dan kenyamanan semua penghuni, jadi pantas dibawa ke balai warga.') },
      { id: 'isi', title: 'Mengisi kartunya', body:
        p(b('Gambar.') + ' Bawa satu kartu kosong dan sebuah payung. Dua benda itu sudah menceritakan hujan dan gerbang.',
          b('Akibat.') + ' “Pukul enam sore hujan deras, internet pos putus. Warga pulang kerja, menempelkan kartu, dan gerbangnya tidak tahu harus membuka atau tidak.”',
          b('Pilihan.') + ' Kalau internet putus, gerbang tetap terbuka atau tetap tertutup? Tulis harganya di samping masing-masing.') +
        fig('Pilihan di tengah hujan', 'Tidak ada jawaban yang gratis. Itu sebabnya warga yang memutuskan.',
          row(ask('Internet putus. Gerbang bagaimana?')),
          row(node('Tetap terbuka', 'Warga lancar, tetapi orang asing bisa ikut masuk'), node('Tetap tertutup', 'Lebih aman, tetapi warga kehujanan menunggu satpam'))) +
        p(b('Penutup.') + ' “Terakhir hujan besar, di pos kejadiannya bagaimana?” Pertanyaan itu bisa dijawab satpam, ibu yang membawa anak, maupun ketua RT.') +
        p('Kalau kamu punya saran, tulis di balik kartu, jangan di depannya. Sampaikan setelah warga bercerita. Misalnya: “Setelah mendengar tadi, menurutku tertutup lebih cocok, asalkan satpam selalu ada.” Saran yang datang sesudah mendengarkan terdengar seperti kesimpulan. Saran yang datang di menit pertama terdengar seperti keputusan yang sudah jadi.') },
      { id: 'jadi', title: 'Kartu yang sudah jadi', body:
        quote(b('Gambar:') + ' kartu dan payung.', b('Akibat:') + ' pukul 6 sore, hujan, internet putus, warga di depan gerbang yang bingung.', b('Pilihan:') + ' terbuka (orang asing bisa masuk) atau tertutup (warga menunggu satpam).', b('Penutup:') + ' terakhir hujan besar, kejadiannya bagaimana?') +
        p('Di balai warga, pembicaraan bisa melahirkan jawaban ketiga: gerbang tertutup, tetapi satpam memegang tombol manual dan ada atap kecil di depan pembaca kartu. Kartumu tidak perlu meramalkannya. Ia hanya perlu membuat orang mulai bicara tentang hal yang benar.',
          'Catat hal penting yang harus tetap kamu sampaikan walaupun tidak ditanya. Dalam kasus ini: tombol keluar darurat harus selalu berfungsi, apa pun pilihannya. Itu soal keselamatan dan tidak ikut diperdebatkan.') +
        p('Bawa pulang kartunya setelah rapat dan tulis keputusannya di balik kertas. Tumpukan kartu lama menjadi catatan kecil tentang apa yang pernah dipilih, kapan, dan dengan alasan apa.') },
      { id: 'penuh', title: 'Kalau tidak muat', body:
        p('Tulisan yang mengecil sampai ke pinggir kartu adalah sinyal. Mungkin kamu sedang membawa dua rapat sekaligus.') +
        dots('Penyebab kartu kepenuhan', 'Titik menunjukkan seberapa sering layak dicurigai. Gambaran, tanpa hitungan.',
          ['Dua keputusan dalam satu rapat', 5, 'Pisahkan, ambil yang lebih mendesak.'],
          ['Akibat bercampur dengan cara kerja', 4, 'Pindahkan cara kerja ke catatan tim.'],
          ['Pilihannya lebih dari tiga', 3, 'Buang yang tidak akan kamu sarankan.'],
          ['Masalahnya memang besar', 2, 'Butuh beberapa pertemuan, bukan huruf kecil.']) +
        p('Pada contoh gerbang, pembahasan soal siapa yang boleh memegang kartu tamu juga penting. Itu keputusan lain, dengan akibat lain. Buatkan kartu kedua dan sebutkan bahwa akan dibahas terpisah.') +
        p('Kartu yang terlalu kosong juga perlu dicurigai. Kalau kotak akibat hanya berisi “warga tidak nyaman”, kembalilah ke pos satpam dan tanyakan apa yang terjadi pada hujan terakhir. Lima belas menit di sana biasanya cukup untuk mengisi kotaknya dengan jam, orang, dan kejadian yang benar.') },
      { id: 'periksa', title: 'Periksa di depan pintu', body:
        checks('Kartuku siap kalau',
          'Gambarnya dimengerti sebelum kujelaskan.',
          'Akibatnya menyebut orang dan waktu.',
          'Setiap pilihan punya harga yang jujur.',
          'Risiko yang tersisa tidak dihapus.',
          'Penutupnya mengajak orang bercerita.',
          'Hal keselamatan dan hukum kucatat terpisah, dan pasti kusampaikan.') +
        p('Untuk rapat kecil sesama tim, kartu ini berlebihan. Pakailah ketika ada orang di luar bidangmu yang harus memilih. Setelah beberapa kali, kamu mungkin tidak membutuhkan kertasnya lagi, karena keempat kotak itu sudah menjadi urutan berpikirmu.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w43-36-terjemahkan-istilah-yang-sering-diucapkan',
    title: 'Istilah Apa yang Paling Sering Lolos dari Mulutmu?',
    excerpt: 'Cache, bug, update, sinkron. Temukan kata yang kamu ucapkan tanpa sadar kepada orang di luar tim, lalu coba terjemahkan satu untuk nenekmu.',
    tags: ['Refleksi', 'Menulis'],
    lead: '“Coba clear cache dulu.” Kamu sudah mengucapkannya puluhan kali kepada orang yang mengangguk, menutup telepon, dan tidak pernah tahu apa yang harus dibersihkan.',
    sections: [
      { id: 'kumpul', title: 'Tangkap basah kata-katamu', body:
        p('Buka percakapanmu dengan orang di luar tim: pelanggan, atasan dari bagian lain, atau keluarga. Baca sepuluh pesan terakhir dan salin setiap kata yang mungkin tidak mereka pakai sendiri.',
          'Kamu mungkin menemukan kata besar seperti “deploy”. Yang lebih menarik adalah kata kecil yang terasa biasa: update, bug, akun, server, error, sinkron. Semakin biasa sebuah kata bagimu, semakin kecil peluangmu memeriksanya.') +
        p('Kalau pesan tertulismu bersih, ingat percakapan teleponmu. Saat bicara, kita jarang menyunting. Minta rekan yang duduk di dekatmu mencatat setiap istilah yang ia dengar sepanjang satu panggilan. Hasilnya sering mengejutkan, dan lebih jujur daripada ingatanmu sendiri.') },
      { id: 'jawab', title: 'Pilih satu, lalu jawab', body:
        p('Ambil kata yang paling sering muncul. Jawab tiga pertanyaan ini sebelum menerjemahkannya:') +
        ol('Orang yang terakhir mendengarnya dariku, apa yang ia lakukan sesudahnya?',
          'Apa yang ingin kubuat terjadi ketika mengucapkannya?',
          'Kalau ia salah paham, apa akibat terburuknya?') +
        table(['Kalau jawabannya...', 'Artinya'],
          ['Ia melakukan hal yang benar', 'Kata itu mungkin sudah menjadi milik bersama. Biarkan'],
          ['Ia bertanya kepada orang lain', 'Kata itu menambah pekerjaannya'],
          ['Aku tidak tahu', 'Kamu selama ini berbicara tanpa melihat akibatnya'],
          ['Ia bisa kehilangan data', 'Terjemahkan hari ini juga']) +
        p('Pada “clear cache”, misalnya, orang bisa saja menghapus seluruh riwayat dan sandi yang tersimpan di perambannya. Dua kata pendek, dan sore harinya ia terkunci dari emailnya.') +
        p('Kalau pertanyaan pertama tidak bisa kamu jawab, hubungi orangnya dan tanyakan dengan santai apa yang ia lakukan waktu itu. Jawabannya mungkin lucu, mungkin membuatmu meringis. Keduanya akan membantu kamu memilih kata mana yang harus diterjemahkan lebih dulu.') },
      { id: 'tulis', title: 'Terjemahkan untuk satu orang tertentu', body:
        p('Jangan menulis untuk “orang awam”. Pilih satu wajah: kasir langgananmu, petani di desa asalmu, atau nenekmu. Tulis satu kalimat yang menyebut apa yang ia alami.') +
        vs('Beberapa percobaan', 'Istilah', 'Yang dialami orang',
          ['Cache', 'HP-mu masih menampilkan harga kemarin karena menyimpan halaman lama supaya cepat dibuka.'],
          ['Server down', 'Semua kasir di semua cabang tidak bisa menyimpan nota sampai kami betulkan.'],
          ['Bug', 'Tombolnya ditekan sekali, tetapi pesanannya tercatat dua. Itu salah di aplikasinya, bukan di jarimu.'],
          ['Sinkronisasi', 'Catatan di HP ini belum sampai ke HP yang lain, tunggu sampai tandanya hijau.']) +
        p('Perhatikan contoh bug. Orang di luar bidang kita sering menyangka merekalah yang salah. Terjemahan yang baik sekaligus mengangkat beban itu.') +
        p('Uji kalimatmu dengan membayangkan balasannya. Kalau nenekmu mungkin menjawab “terus aku harus bagaimana?”, tambahkan tindakannya. Kalau ia mungkin bertanya “itu bahaya tidak?”, tambahkan kabar bahwa datanya aman, selama itu benar. Dua pertanyaan tersebut hampir selalu ada di kepala orang, dan jarang diucapkan.') },
      { id: 'nilai', title: 'Nilai terjemahanmu', body:
        dots('Contoh penilaian satu kalimat', 'Buat versimu sendiri. Baris terendah menunjukkan apa yang diperbaiki.',
          ['Ada orangnya', 4, 'Jelas siapa yang mengalami.'],
          ['Bisa dilihat', 5, 'Menyebut layar atau benda.'],
          ['Masih benar', 3, 'Belum menyebut kapan kembali normal.'],
          ['Tahu harus apa', 2, 'Tindakannya belum ada.']) +
        p('Kalau baris “masih benar” rendah, minta satu rekan setim membacanya. Kalau baris lain yang rendah, minta orang di luar tim. Dua pembaca itu menangkap kesalahan yang berbeda.') },
      { id: 'pinjam', title: 'Pinjam dari orang lain', body:
        p('Tunjukkan istilah yang sama kepada dua atau tiga rekan dan minta mereka menerjemahkannya tanpa melihat punyamu. Lalu bandingkan. Mana yang langsung kamu mengerti seandainya kamu tidak tahu apa-apa?',
          'Perbedaannya sering mengungkap hal lain. Kalau tiga orang menerjemahkan “selesai” menjadi tiga kejadian yang berbeda, masalahnya bukan pada orang luar. Timmu sendiri belum sepakat, dan itu layak dibicarakan.',
          'Kumpulkan yang terbaik dalam satu catatan bersama. Orang yang menjawab pelanggan akan berterima kasih, begitu juga anggota baru.') +
        p('Simpan juga terjemahan yang gagal beserta alasannya. “Cache itu ingatan HP” terdengar bagus, sampai seseorang mengira foto-fotonya akan terhapus. Catatan kegagalan mencegah rekan lain mengulanginya, dan mengingatkan bahwa kalimat pendek pun perlu diuji pada orang sungguhan.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pakai terjemahanmu pada kesempatan pertama, dan lihat apa yang dilakukan orangnya. Contoh untuk kalimat pembuka tadi:') +
        quote('“HP-nya masih menyimpan halaman lama. Coba tutup aplikasinya, tarik layar ke bawah sekali, lalu lihat apakah harganya sudah berubah. Tidak ada data yang terhapus.”') +
        p('Kalimatnya lebih panjang daripada “clear cache dulu”, dan percakapannya kemungkinan lebih pendek. Setelah kata pertama selesai, kembali ke daftarmu dan ambil yang kedua. Tidak perlu terburu-buru. Kata-kata itu butuh waktu bertahun-tahun untuk menjadi kebiasaan, jadi wajar kalau perginya satu per satu.') },
    ],
  },
];
