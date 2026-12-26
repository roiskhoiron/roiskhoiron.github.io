import { p, ul, ol, b, quote, table, vs, checks, story, chat, anatomy, quad, dots, cycle, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w05-01-angka-sebelum-berpikir',
    title: 'Angka yang Keluar Sebelum Kamu Sempat Berpikir',
    excerpt: 'Saat ditanya “berapa lama?”, mulut sering lebih cepat daripada pemeriksaan. Kenali asal angka spontan itu dan cara menahannya tanpa terlihat ragu.',
    tags: ['Estimasi', 'Komunikasi'],
    lead: 'Ada angka yang lahir dari pemeriksaan, ada yang lahir dari rasa tidak enak karena ruangan mendadak hening. Bagi pendengarnya, keduanya terdengar sama persis.',
    sections: [
      { id: 'dua-detik', title: 'Dua detik yang menentukan dua minggu', body:
        p('Kamu baru selesai mendemokan aplikasi koperasi simpan pinjam. Semua orang puas. Pengurusnya mengantar sampai pintu, lalu bertanya, “Kalau laporan bulanannya bisa diunduh jadi Excel, berapa lama, ya?”',
          '“Dua hari juga beres.” Kalimat itu keluar dengan lancar. Nadanya ringan, wajah penanyanya lega, dan kalian bersalaman.',
          'Baru di jalan pulang pikiranmu mulai bekerja. Laporan yang mana? Angkanya dihitung ulang saat diunduh, atau disimpan saat bulan ditutup? Siapa yang boleh mengunduh data simpanan semua anggota? Kamu belum memeriksa satu pun, tetapi angkanya sudah ada di kepala orang lain.') },
      { id: 'asal', title: 'Dari mana angka dua itu datang', body:
        p('Coba telusuri dengan jujur. Kamu tidak membuka kode dan tidak membandingkan dengan pekerjaan serupa. Yang terjadi lebih mirip refleks: ada pertanyaan, ada jeda, dan jeda itu harus diisi.',
          'Beberapa dorongan bekerja bersamaan di detik itu:') +
        dots('Yang mendorong angka keluar', 'Gambaran untuk membandingkan tarikan, tanpa pengukuran.',
          ['Takut terlihat lambat', 5, 'Diam terasa seperti pengakuan tidak mampu.'],
          ['Suasana sedang hangat', 4, 'Jawaban ragu terasa merusak momen.'],
          ['Fiturnya mudah dibayangkan', 4, 'Tombol unduh terlihat jelas di kepala.'],
          ['Sudah melihat kodenya', 0, 'Satu-satunya alasan yang membuat angka itu berisi.']) +
        p('Perhatikan bahwa hampir semua dorongan itu bersifat sosial. Pertanyaannya terdengar teknis, sedangkan jawabanmu lahir dari keinginan menjaga suasana. Itu manusiawi. Yang berbahaya adalah ketika kamu sendiri mengira sudah memberi jawaban teknis.') },
      { id: 'kenapa-kecil', title: 'Kenapa angkanya cenderung kecil', body:
        p('Angka spontan jarang muncul sebagai “tiga minggu”. Ada dua sebabnya. Pertama, dalam dua detik kamu hanya sempat membayangkan bagian yang terlihat: tombol, berkas, selesai. Izin akses, format angka, dan pengujian belum sempat lewat di kepala.',
          'Kedua, angka kecil adalah hadiah. Ia membuat penanya senang saat itu juga, sedangkan biayanya baru ditagih nanti, sering kali kepada dirimu yang sedang mengerjakan hal lain.',
          'Setelah terucap, angka itu punya daya tarik sendiri. Ketika akhirnya memeriksa kode, kamu cenderung mencari cara agar pekerjaannya muat dalam dua hari. Pemeriksaan yang seharusnya menghasilkan angka berubah menjadi usaha membela angka.') },
      { id: 'pisahkan', title: 'Dengarkan pertanyaan di balik “berapa lama”', body:
        p('Penanya jarang membutuhkan angka itu sendiri. Ia sedang mencoba memutuskan sesuatu, dan jenis keputusannya menentukan jawaban seperti apa yang layak kamu beri saat itu.') +
        table(['Yang sebenarnya ingin ia putuskan', 'Jawaban yang aman diberikan sekarang'],
          ['Layak dibahas atau tidak?', '“Mungkin dibuat, dan ukurannya kelihatannya sedang.”'],
          ['Didahulukan atau ditunda?', '“Lebih besar daripada perbaikan cetak kartu kemarin.”'],
          ['Bisa kujanjikan di rapat anggota?', '“Jangan dulu. Besok siang kuberi angka yang sudah kuperiksa.”'],
          ['Masuk anggaran berapa?', '“Butuh rincian. Kita jadwalkan setengah jam.”']) +
        p('Pertanyaan pembukanya cukup pendek: “Angkanya mau dipakai untuk apa?” Dalam banyak percakapan, jawabannya langsung menunjukkan bahwa ukuran kasar sudah cukup, atau bahwa tebakan akan sangat berbahaya.') },
      { id: 'tahan', title: 'Cara menahan angka tanpa membuat suasana dingin', body:
        p('Menahan angka tidak sama dengan menahan bantuan. Kamu tetap bisa memberi sesuatu yang nyata di tempat itu: minat, satu pertanyaan, dan waktu kabar berikutnya.') +
        ol(b('Terima idenya.') + ' “Masuk akal, bendahara pasti terbantu.”',
          b('Tunjukkan satu hal yang perlu dicek.') + ' “Aku belum tahu angkanya dihitung ulang atau sudah tersimpan.”',
          b('Sebut jam kabarnya.') + ' “Besok sebelum makan siang kukirim perkiraannya.”') +
        p('Langkah kedua paling sering dilewati, padahal ia yang membuat permintaan waktumu terasa wajar. Orang bisa menerima penundaan yang ada alasannya. Penundaan tanpa alasan terdengar seperti menghindar.',
          'Kalau kamu didesak, sebutkan status angkamu dengan terang: “Kalau harus menebak sekarang, bisa seminggu, dan itu belum kuperiksa. Tolong jangan dipakai untuk janji dulu.” Peringatan ini tidak sempurna, tetapi pendengar setidaknya tahu apa yang ia pegang.') },
      { id: 'terucap', title: 'Kalau angkanya sudah telanjur keluar', body:
        p('Hubungi orangnya hari itu juga. Semakin sedikit rencana yang sempat dibangun di atas angkamu, semakin murah koreksinya. Kamu tidak perlu datang dengan angka baru. Cukup cabut status angka yang lama.') +
        quote('“Soal unduhan Excel tadi, aku menyebut dua hari sebelum melihat kodenya. Tolong anggap belum ada angka dulu. Besok siang kukabari yang sudah kuperiksa.”') +
        p('Pesan itu terasa canggung selama satu menit. Bandingkan dengan menjelaskan keterlambatan di depan pengurus yang sudah mengumumkannya kepada anggota.') },
      { id: 'batas', title: 'Kapan jawaban cepat memang layak', body:
        p('Kalau kamu sudah mengerjakan hal yang sama berkali-kali di sistem yang kamu kenal, jawaban spontanmu membawa pengalaman. Mengganti logo di kop laporan boleh langsung dijawab “sore ini”. Menahan semua angka justru membuatmu melelahkan untuk diajak bicara.',
          'Pembedanya dapat diuji dengan satu pertanyaan pada diri sendiri: ' + b('kalau ditanya alasannya, apa yang bisa kutunjukkan?') + ' Bila kamu bisa menunjuk pekerjaan serupa yang pernah selesai, silakan sebut angkanya. Bila yang ada hanya bayangan sebuah tombol, tahan dulu. Yang keluar tadi adalah sopan santun yang kebetulan berbentuk angka.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w05-02-ditanya-di-depan-pintu',
    title: 'Ditanya “Berapa Lama?” Saat Kamu Sudah Berdiri',
    excerpt: 'Pertanyaan estimasi paling mahal sering datang setelah rapat selesai. Kenali tandanya, dan pakai sepuluh menit pertama untuk mencegah janji liar.',
    tags: ['Estimasi', 'Rapat'],
    lead: 'Agenda sudah habis, notulen sudah ditutup, kursi mulai bergeser. Justru di menit tanpa catatan itulah pertanyaan paling mahal hari ini diajukan.',
    sections: [
      { id: 'pintu', title: 'Percakapan di ambang pintu', body:
        p('Kamu datang ke sebuah sekolah untuk membahas aplikasi absensi. Rapatnya tertib: ada daftar masalah, ada pembagian tugas. Setelah semua berdiri, kepala sekolah menoleh.') +
        chat('Setelah rapat bubar', 'Perhatikan baris ketiga. Satu tebakan langsung mendapat hari dan penonton.',
          { who: 'Kepala sekolah', text: 'Oh iya, rapor bisa dilihat orang tua dari HP? Kira-kira berapa lama?' },
          { who: 'Kamu', text: 'Seminggu bisa lah, Bu.', me: true },
          { who: 'Kepala sekolah', text: 'Pas. Sabtu depan ada pertemuan wali murid.' }) +
        p('Kamu bermaksud mengobrol. Ia sedang menyusun acara. Dalam satu tarikan napas, perkiraan kasarmu masuk ke susunan acara yang akan dihadiri ratusan orang tua.') },
      { id: 'terjadi', title: 'Kenapa pertanyaan ini muncul di akhir', body:
        p('Penanya biasanya tidak sedang menjebak. Selama rapat ia mengikuti agenda orang lain. Begitu tekanan agenda hilang, hal yang sebenarnya ia pikirkan muncul ke permukaan. Pertanyaan sambil berdiri sering kali lebih penting bagi penanya daripada separuh isi rapat.',
          'Sementara itu, keadaanmu terbalik. Perhatianmu sudah pindah ke perjalanan pulang. Laptop tertutup, sehingga tidak ada kode yang bisa dilihat. Tidak ada juga yang mencatat, jadi syarat apa pun yang kamu sebut akan menguap, sedangkan angkanya akan diingat.',
          'Itulah ketimpangannya: orang yang bertanya sedang paling serius, orang yang menjawab sedang paling lengah.') },
      { id: 'tanda', title: 'Tanda bahwa jawabanmu akan dipakai', body:
        p('Kamu tidak selalu tahu niat penanya, tetapi ada petunjuk yang bisa didengar:') +
        ul('Pertanyaannya didahului “oh iya” atau “sekalian”. Ia sudah menyimpannya cukup lama.',
          'Ia menyebut acara, orang, atau hari dalam kalimat yang sama.',
          'Ia mengulang angkamu dengan mengubahnya menjadi tanggal: “berarti Sabtu, ya”.',
          'Ia langsung memegang HP setelah kamu menjawab.') +
        p('Tanda ketiga adalah kesempatan terakhir yang murah. Saat angka berubah menjadi tanggal di hadapanmu, kamu masih bisa menghentikannya dengan satu kalimat.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Misalkan kamu sudah menjawab “seminggu”. Perjalanan ke parkiran cukup untuk membereskan sebagian besar akibatnya.') +
        story('Dari pintu ke parkiran', 'Pembagian menitnya contoh. Yang penting, koreksi berangkat sebelum kamu berangkat.',
          { at: 'Menit 0', title: 'Tanya acaranya', text: '“Sabtu depan itu mau ditampilkan apa, Bu?”' },
          { at: 'Menit 1', title: 'Tarik tanggalnya', text: '“Seminggu tadi tebakan saya. Jangan masuk undangan dulu.”', tag: 'sebut terang' },
          { at: 'Menit 3', title: 'Catat di HP', text: 'Tulis permintaannya, acaranya, dan angka yang telanjur kamu sebut.' },
          { at: 'Menit 5', title: 'Tulis dua hal yang belum diketahui', text: 'Contoh: cara orang tua masuk, dan siapa yang mengesahkan nilai.' },
          { at: 'Menit 10', title: 'Kirim pesan tertulis', text: 'Ringkas dan sertakan kapan kamu memberi angka yang sudah diperiksa.', mood: 'up' }) +
        p('Pesan tertulis itu mengganti notulen yang tidak pernah ada. Contohnya: “Bu, soal rapor untuk orang tua: angka seminggu tadi belum saya periksa. Senin jam sepuluh saya kabari perkiraannya. Untuk Sabtu, kita bisa tampilkan rancangan layarnya dulu kalau membantu.”') },
      { id: 'tawar', title: 'Tawarkan sesuatu untuk acaranya', body:
        p('Kalimat terakhir pesan tadi sengaja dibuat. Kepala sekolah punya kebutuhan nyata: ia ingin membawa kabar baik ke pertemuan wali murid. Menarik angka tanpa memberi pengganti membuatnya berdiri di depan orang tua dengan tangan kosong.',
          'Rancangan layar, daftar hal yang akan tersedia, atau undangan untuk mencoba lebih awal sering sudah cukup. Kamu membantu acaranya tanpa mempertaruhkan pekerjaan yang belum dilihat.',
          'Dari obrolan singkat itu kamu juga mendapat bahan estimasi yang lebih baik. Mungkin yang dibutuhkan pada Sabtu hanya cara melihat kehadiran anak, yang jauh lebih kecil daripada rapor lengkap.') },
      { id: 'cegah', title: 'Mencegahnya di rapat berikutnya', body:
        p('Kalau pola ini berulang dengan orang yang sama, sediakan tempat untuk pertanyaannya. Lima menit sebelum rapat ditutup, tanyakan, “Ada hal lain yang sedang dipikirkan, walau belum pasti?” Pertanyaan yang tadinya muncul di pintu kini muncul saat semua masih duduk dan laptop masih terbuka.',
          'Tentu tidak semua pertanyaan di pintu perlu disambut seketat ini. “Bisa kecilkan ukuran logonya?” boleh dijawab sambil memakai sepatu. Yang perlu kamu waspadai adalah pertanyaan yang membawa tanggal, penonton, atau uang. Untuk tiga hal itu, taruh kembali tasmu sebentar.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w05-03-tebakan-jadi-jadwal-orang',
    title: 'Bagaimana Tebakanmu Menjadi Jadwal Orang Lain',
    excerpt: 'Setiap kali angka diteruskan, syarat dan keraguannya tertinggal di belakang. Pahami cara tebakan berubah menjadi janji, lalu beri label yang bertahan.',
    tags: ['Estimasi', 'Komunikasi'],
    lead: 'Kamu berkata “mungkin sekitar dua hari, kalau lancar”. Tiga orang kemudian, kalimat itu tinggal berbunyi “Kamis sudah bisa dipakai”.',
    sections: [
      { id: 'prinsip', title: 'Angka bergerak lebih jauh daripada syaratnya', body:
        p('Estimasi adalah pernyataan tentang ketidakpastian. Isinya angka, ditambah seberapa yakin kamu dan apa saja yang harus berjalan baik. Begitu diucapkan, ketiga bagian itu tidak menempuh perjalanan yang sama.',
          'Angka mudah diingat dan mudah diulang. Syarat panjang dan membosankan. Tingkat keyakinan bahkan sering hanya terdengar dari nada suaramu, dan nada tidak ikut tersalin ke pesan grup. Prinsipnya: ' + b('setiap kali estimasi diteruskan, angkanya bertahan dan keraguannya luntur') + '.') +
        story('Perjalanan satu kalimat', 'Contoh perpindahan. Tidak ada yang berbohong di sepanjang jalan ini.',
          { at: 'Kamu', title: '“Mungkin dua hari, kalau lancar”', text: 'Sebuah tebakan dengan syarat.' },
          { at: 'Manajer', title: '“Katanya dua hari”', text: 'Syaratnya hilang, sumbernya masih ada.' },
          { at: 'Pemasaran', title: '“Kamis siap”', text: 'Lama pengerjaan berubah menjadi tanggal.', mood: 'down' },
          { at: 'Pembeli', title: '“Mulai Kamis kursi bisa dipilih!”', text: 'Tanggal berubah menjadi pengumuman.', tag: 'sudah jadi janji', mood: 'down' }) },
      { id: 'kenapa', title: 'Kenapa pendengar mengubahnya', body:
        p('Mudah untuk menyalahkan orang yang memangkas kalimatmu. Coba duduk di kursinya. Ia mengurus penjualan tiket pertunjukan, dan harus memesan iklan, melatih petugas pintu, serta memberi kabar kepada penyelenggara. Semua pekerjaan itu membutuhkan hari.',
          '“Mungkin dua hari kalau lancar” tidak bisa dimasukkan ke kalender. Jadi ia menerjemahkannya menjadi sesuatu yang bisa dipakai. Terjemahannya masuk akal dari posisinya, karena ia mengira kamu sudah memeriksa sebelum menyebut angka.',
          'Ada satu perubahan lain yang luput dari perhatian. “Dua hari” adalah ukuran usaha. “Kamis” adalah letak di kalender. Dua hari kerja baru berakhir pada Kamis jika kamu memulainya Selasa pagi dan tidak mengerjakan apa pun selain itu. Kamu mungkin berniat memulainya minggu depan.') },
      { id: 'domain', title: 'Hal yang sama terjadi di dapur katering', body:
        p('Seorang calon pengantin bertanya kepada juru masak katering, “Bisa tambah menu sup?” Juru masak menjawab, “Bisa, gampang.” Ia sedang membicarakan memasak sup. Calon pengantin pulang dan mengabari keluarga bahwa sup sudah pasti ada. Keluarga lalu mencetak kartu menu.',
          'Padahal penambahan itu berarti mangkuk tambahan, pemanas tambahan, dan dua orang lagi untuk menyajikan. Jawaban “gampang” benar untuk bagian memasak dan belum menyentuh sisanya. Pada saat juru masak menghitung ongkos, kartu menunya sudah jadi.',
          'Polanya identik: jawaban sempit, dipakai untuk keputusan luas, lalu diperkuat oleh langkah orang lain yang sulit dibatalkan.') },
      { id: 'label', title: 'Beri label yang ikut terbawa', body:
        p('Karena syarat mudah tertinggal, cara mengatasinya adalah menempelkan status tepat di dalam angkanya. Pakai tiga kata yang berbeda untuk tiga hal yang berbeda, dan pakai secara konsisten.') +
        table(['Kata', 'Artinya', 'Boleh dipakai untuk'],
          ['Tebakan', 'Belum membuka apa pun', 'Membandingkan ide'],
          ['Perkiraan', 'Sudah diperiksa, masih bisa bergeser', 'Menyusun urutan kerja'],
          ['Komitmen', 'Kamu siap menjaganya dan memberi kabar lebih awal jika terancam', 'Mengumumkan ke luar']) +
        p('“Tebakanku dua hari, belum layak diumumkan” punya peluang lebih besar untuk sampai dengan utuh, sebab orang yang meneruskan harus dengan sengaja membuang kata pertamanya.',
          'Tulisan membantu lebih jauh lagi. Kalau kamu mengirim satu pesan pendek, orang cenderung meneruskan pesannya. Kalau kamu berbicara, mereka meneruskan ingatannya.') },
      { id: 'retak', title: 'Batas prinsip ini', body:
        p('Label tidak menjamin apa pun. Ada penerima yang tetap mendengar “komitmen” dari kata apa saja. Dengan orang seperti ini, satu-satunya perlindungan adalah menunda angka sampai kamu memeriksanya.',
          'Sebaliknya, tidak semua angka akan merambat. Dalam tim kecil yang duduk bersama setiap hari, “dua harian lah” dipahami dengan benar karena semua orang tahu cara bicaramu dan bisa langsung bertanya. Menempelkan label resmi di setiap obrolan justru terasa kaku.',
          'Ukurannya adalah jarak. Semakin jauh angkamu akan pergi dari ruangan tempat ia diucapkan, semakin tebal label yang ia perlukan.') },
      { id: 'pakai', title: 'Satu pertanyaan sebelum berpisah', body:
        p('Sebelum percakapan selesai, tanyakan: “Setelah ini, siapa lagi yang akan mendengar angka ini?” Jawabannya memberitahumu seberapa hati-hati kamu harus berbicara, dan sering membuat penanya ikut berhati-hati.',
          'Kalau jawabannya “penyelenggara, sore ini”, kamu punya alasan kuat untuk berkata, “Tunggu sampai besok, supaya kamu tidak perlu meralat.” Kalimat itu melindungi kalian berdua, sebab orang yang menyampaikan ralat nanti adalah dia.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w05-04-jago-langsung-tahu',
    title: 'Mitos: Programmer Jago Langsung Tahu Berapa Lama',
    excerpt: 'Jawaban cepat terdengar ahli, padahal keahlian sering terlihat dari apa yang diperiksa dulu. Bedakan pengalaman sungguhan dari keberanian menebak.',
    tags: ['Estimasi', 'Karier'],
    lead: 'Dua orang ditanya hal yang sama. Satu menjawab dalam sedetik, satu lagi meminta waktu sampai sore. Siapa yang menurutmu lebih ahli?',
    sections: [
      { id: 'terasa', title: 'Kenapa kita percaya jawaban cepat', body:
        p('Dalam banyak urusan, kecepatan memang menandakan penguasaan. Pedagang pasar menghitung kembalian tanpa kalkulator. Orang yang hafal jalan langsung tahu belokannya. Wajar kalau kita membawa kebiasaan menilai ini ke pekerjaan membuat perangkat lunak.',
          'Film dan obrolan kantor ikut memperkuatnya. Sosok jagoan digambarkan tahu segalanya tanpa membuka catatan. Akibatnya, meminta waktu untuk memeriksa terasa seperti mengaku belum pantas, terutama kalau kamu orang baru di ruangan itu.',
          'Bedanya, pedagang tadi menghitung hal yang seluruh angkanya sudah terlihat. Ketika kamu ditanya lama pengerjaan, sebagian besar angkanya masih tersembunyi di dalam kode, data, dan keputusan yang belum dibuat.') },
      { id: 'ahli', title: 'Apa yang sebenarnya dilakukan ahli', body:
        p('Montir berpengalaman mendengar suara mesin sebelum menyebut ongkos. Dokter bertanya dan memeriksa sebelum menyebut lama pemulihan. Tidak ada yang menganggap mereka kurang pintar karena itu. Kita malah curiga kepada orang yang menyebut harga dari seberang jalan.',
          'Pengalaman mereka terlihat di tempat lain: mereka tahu ' + b('apa yang harus diperiksa pertama') + '. Pemula mungkin butuh sehari untuk menemukan bagian yang berisiko. Orang berpengalaman menemukannya dalam lima belas menit, karena ia pernah tersandung di sana.') +
        vs('Mendengar pertanyaan yang sama', 'Penebak cepat', 'Orang berpengalaman',
          ['“Tiga hari.”', '“Tergantung satu hal. Kucek dulu.”'],
          ['Membayangkan layar jadinya', 'Mencari bagian yang belum pernah disentuh'],
          ['Yakin karena berani', 'Yakin karena bisa menunjukkan alasan'],
          ['Diam saat meleset', 'Mengabari ketika alasannya berubah']) },
      { id: 'contoh', title: 'Contoh: mencari buku lewat foto', body:
        p('Sebuah perpustakaan kota ingin pengunjung bisa memotret sampul buku lalu langsung melihat apakah buku itu tersedia. Orang yang ingin terlihat jago akan menjawab, “Sekarang gampang, ada layanan pengenal gambar. Tiga hari.”',
          'Pustakawan mungkin terkesan. Namun lima belas menit pemeriksaan akan memunculkan pertanyaan yang lebih menentukan: apakah katalog perpustakaan menyimpan gambar sampul? Kalau tidak ada, foto itu mau dicocokkan dengan apa? Membaca judul dari foto mungkin bisa, dan sampul dengan huruf hias akan sering salah terbaca.',
          'Bisa jadi jawaban terbaiknya malah memindai kode batang ISBN di sampul belakang. Itu lebih sederhana dan lebih tepat, asalkan ISBN tercatat di katalog. Orang yang buru-buru menyebut tiga hari tidak pernah sampai pada pilihan ini. Ia sibuk mempertahankan angka untuk solusi pertama.') },
      { id: 'biaya', title: 'Ongkos mitos ini bagi tim', body:
        p('Kerugian pertama mudah ditebak: jadwal meleset. Kerugian lain berlangsung diam-diam.') +
        ul(b('Orang baru belajar menebak.') + ' Mereka meniru perilaku yang dipuji, dan yang dipuji adalah kecepatan menjawab.',
          b('Risiko berhenti disebut.') + ' Orang yang bertanya “datanya bagaimana?” terlihat pesimis di samping orang yang bilang “gampang”.',
          b('Reputasi dibangun terbalik.') + ' Penjawab cepat dipuji hari ini, lalu keterlambatannya dianggap nasib buruk.') +
        p('Kalau kamu memimpin tim, perhatikan reaksimu sendiri. Ketika seseorang berkata “aku belum tahu, sore ini kukabari”, apakah wajahmu berubah? Tim membaca itu lebih jelas daripada nasihat apa pun tentang estimasi.') },
      { id: 'benar', title: 'Kapan mitos ini ada benarnya', body:
        p('Ada orang yang memang bisa menjawab cepat dan cukup tepat. Ciri-cirinya bisa dikenali: pekerjaannya berulang, sistemnya ia kenal, dan ia pernah melihat hasil dari perkiraan sebelumnya. Seseorang yang sudah dua puluh kali memasang halaman pendaftaran acara di sistem yang sama punya dasar untuk berkata “besok sore”.',
          'Keahlian itu tidak otomatis ikut pindah. Begitu orang yang sama ditanya soal sistem pembayaran yang belum pernah ia buka, ia kembali menjadi penebak, hanya saja dengan suara yang lebih meyakinkan. Senioritas malah dapat memperbesar masalah karena tidak ada yang berani mempertanyakan angkanya.') },
      { id: 'ganti', title: 'Keyakinan pengganti yang lebih berguna', body:
        p('Coba ukur keahlian dengan kualitas pertanyaan pertama. Saat ada yang bertanya berapa lama, sebutkan satu hal yang paling menentukan jawabannya, lalu katakan kapan kamu akan mengetahuinya.') +
        quote('“Penentunya ada di katalog: ISBN-nya terisi atau tidak. Sebelum jam empat kulihat, lalu kukabari perkiraannya.”') +
        p('Kalimat ini terdengar kompeten tanpa memuat satu angka pun tentang lama pengerjaan. Syaratnya cuma satu: jam empat benar-benar ada kabar. Meminta waktu lalu menghilang akan merusak kepercayaan sama cepatnya dengan tebakan yang meleset.',
          'Lain kali kamu mendengar seseorang menjawab dalam sedetik, ajukan pertanyaan ramah ini: “Itu berdasarkan pekerjaan yang mana?” Ahli akan senang menjelaskannya.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w05-05-kalimat-penahan',
    title: 'Siapkan Kalimat Penahan Sebelum Kamu Ditanya',
    excerpt: 'Kalimat “aku cek dulu” hanya bekerja kalau punya alasan, tindakan, dan jam. Susun versimu, latih, lalu tepati lewat pemeriksaan tiga puluh menit.',
    tags: ['Komunikasi', 'Kebiasaan kerja'],
    lead: 'Di bawah tekanan, kamu akan mengucapkan kalimat yang paling siap. Kalau yang paling siap adalah “dua hari”, itulah yang keluar.',
    sections: [
      { id: 'bagian', title: 'Tiga bagian yang wajib ada', body:
        p('Kalimat penahan adalah jawaban singkat yang kamu siapkan untuk pertanyaan mendadak soal waktu. Tujuannya memberi jeda tanpa menggantung penanya. Agar terasa sebagai jawaban, ia butuh tiga bagian.') +
        anatomy('Satu kalimat, tiga tugas', 'Hilangkan salah satu dan kalimatnya mulai terdengar seperti menghindar.',
          ['Aku belum lihat alur penjemputannya.', 'Alasan jujur: menjelaskan kenapa angkanya belum ada.'],
          ['Kucek dulu,', 'Tindakan: kamu mengambil tanggung jawab atas langkah berikutnya.'],
          ['jam empat kukabari.', 'Jam pasti: penanya tahu kapan harus menunggu dan kapan boleh menagih.']) +
        p('Bandingkan dengan “nanti aku lihat, ya”. Alasannya tidak ada, waktunya tidak ada, dan penanya terpaksa mengejarmu. Setelah dua kali mengejar, ia akan meminta angka di tempat, karena baginya hanya itu yang pasti.') },
      { id: 'susun', title: 'Langkah 1: susun versi milikmu', body:
        p('Kalimat pinjaman mudah macet di mulut. Tulis versi yang sesuai dengan cara bicaramu, dan buat beberapa untuk pendengar yang berbeda.') +
        table(['Penanya', 'Contoh kalimat'],
          ['Rekan satu tim', '“Belum kubuka kodenya. Habis makan siang kukabari.”'],
          ['Atasan', '“Saya perlu cek satu hal di data pelanggan. Jam empat saya beri perkiraan.”'],
          ['Klien', '“Supaya angkanya bisa Bapak pakai, saya periksa dulu. Besok jam sepuluh saya kirim.”'],
          ['Grup malam hari', '“Tercatat. Besok pagi kucek, sebelum jam sebelas kubalas di sini.”']) +
        p('Pilih jam yang longgar untukmu. Menjanjikan “satu jam lagi” ketika ada dua rapat menunggu berarti mengganti satu janji buruk dengan janji buruk lain.') },
      { id: 'latih', title: 'Langkah 2: ucapkan keras-keras', body:
        p('Terdengar konyol, tetapi membaca dalam hati tidak cukup. Tekanan yang ingin kamu hadapi terjadi di mulut, jadi latihannya juga di mulut. Ucapkan tiga kali. Kalau ada kata yang terasa bukan milikmu, ganti.',
          'Lalu ikat kalimat itu pada pemicu. Pemicunya adalah kata “berapa lama” atau “kapan bisa”. Rencananya: begitu mendengar kata itu, kamu menarik napas dan mengucapkan kalimat penahan. Keputusan yang dibuat sebelum momen datang lebih mudah dijalankan daripada keputusan di tengah ruangan yang menunggu.') },
      { id: 'contoh', title: 'Langkah 3: pakai pada satu kasus penuh', body:
        p('Pemilik usaha laundry menelepon pukul satu siang: “Kalau pelanggan bisa pilih jam jemput di aplikasi, berapa lama?” Kamu menjawab, “Saya belum lihat alur penjemputannya, Bu. Saya cek dulu, jam empat saya kabari.” Setelah menutup telepon, kerjakan urutan ini:') +
        ol(b('Pasang pengingat pukul 15.40.') + ' Sisakan dua puluh menit untuk menulis kabar.',
          b('Sisihkan tiga puluh menit untuk memeriksa.') + ' Buka kode pesanan. Ternyata jam jemput selama ini ditulis kurir sebagai catatan bebas.',
          b('Tulis yang sudah dan belum diketahui.') + ' Sudah: layar pesanan bisa ditambah pilihan. Belum: berapa penjemputan yang sanggup dilayani satu kurir per jam.',
          b('Kirim kabar pada jam yang dijanjikan,') + ' walaupun belum semuanya terjawab.') +
        quote('“Bu, sudah saya lihat. Memilih jamnya sendiri kecil. Yang menentukan adalah batas penjemputan per jam, karena sekarang belum ada. Boleh saya telepon sepuluh menit besok pagi? Setelah itu saya bisa memberi perkiraan.”') +
        p('Kabar itu tidak memuat angka dan tetap menepati janji, sebab yang kamu janjikan adalah kabar. Penanya mendapat kemajuan nyata: ia sekarang tahu keputusan apa yang ditunggu.') },
      { id: 'gagal', title: 'Tiga cara kalimat ini rusak', body:
        ul(b('Dipakai untuk segalanya.') + ' Kalau pertanyaan tentang mengganti nomor telepon di halaman kontak pun dijawab dengan “kucek dulu”, orang membaca kalimatmu sebagai penolakan halus.',
          b('Jamnya lewat tanpa kabar.') + ' Sekali terjadi, kalimat berikutnya langsung kehilangan bobot. Kalau pemeriksaanmu tersita gangguan, kirim satu baris sebelum jamnya: “Tertunda, kabarnya jadi besok jam sembilan.”',
          b('Angkanya menyelinap di ujung.') + ' “Kucek dulu ya, paling dua hari sih.” Pendengar hanya akan menyimpan tiga kata terakhir.') +
        p('Kesalahan ketiga paling sering menjebak karena terasa ramah. Berhentilah setelah menyebut jam. Biarkan ada hening sebentar.') },
      { id: 'kartu', title: 'Kartu persiapan', body:
        checks('Centang sebelum rapat berikutnya',
          'Aku punya satu kalimat penahan dengan alasan, tindakan, dan jam.',
          'Kalimat itu sudah kuucapkan keras-keras minimal tiga kali.',
          'Aku tahu blok waktu hari ini yang bisa kupakai untuk memeriksa.',
          'Pengingat kupasang sebelum aku meninggalkan percakapan.',
          'Kabar kukirim pada jamnya walau isinya baru sebagian.') +
        p('Mulailah dari baris pertama hari ini. Satu kalimat di catatan HP sudah cukup untuk pertanyaan berikutnya, dan pertanyaan itu jarang memberi tahu kapan ia akan datang.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w05-06-angka-yang-disesali',
    title: 'Angka Apa yang Paling Ingin Kamu Tarik Kembali?',
    excerpt: 'Pilih satu angka yang pernah kamu sebut dan langsung kamu sesali. Lima pertanyaan ini membantu menemukan pemicunya, supaya tidak terulang begitu saja.',
    tags: ['Refleksi', 'Estimasi'],
    lead: '“Sejam juga jadi.” Mungkin kamu masih ingat ruangannya, siapa yang mendengar, dan rasa dingin di perut beberapa detik setelahnya.',
    sections: [
      { id: 'pilih', title: 'Ambil satu kejadian saja', body:
        p('Siapkan kertas atau catatan di HP. Pilih satu angka yang pernah keluar terlalu cepat. Tidak harus yang paling parah. Yang masih kamu ingat detailnya akan lebih berguna.',
          'Tulis tiga baris: kalimat persis yang kamu ucapkan, siapa yang mendengar, dan berapa lama kenyataannya. Kalau kenyataannya tidak kamu ingat, tulis “lupa”. Itu juga temuan: angka yang tidak pernah dibandingkan dengan hasilnya tidak bisa mengajarimu apa pun.',
          'Tahan keinginan untuk membela diri. Kamu sedang mengamati kejadian, seperti menonton rekaman pertandingan lama.') },
      { id: 'tempat', title: 'Pertanyaan 1 dan 2: di mana, dan oleh siapa?', body:
        p(b('Di mana kamu waktu itu?') + ' Rapat resmi, lorong, panggilan video, atau grup pukul sembilan malam? Kalau kejadiannya di luar tempat kerja biasa, masalahnya mungkin akses: kamu tidak bisa memeriksa apa pun saat ditanya. Kalau kejadiannya di depan banyak orang, tekanannya datang dari penonton.',
          b('Siapa yang bertanya?') + ' Bayangkan pertanyaan yang sama diajukan oleh teman sebangkumu. Apakah angkamu akan sama? Kalau berbeda, bagian yang berbeda itu berasal dari hubungan kalian, dan sama sekali tidak menggambarkan pekerjaannya.') +
        quad('Letakkan kejadianmu di peta ini', 'Kotak kanan atas perlu persiapan paling banyak: ada kuasa, ada penonton.',
          ['Berdua saja', 'Ada penonton'], ['Atasan atau klien', 'Rekan setara'],
          [['Ingin menyenangkan', 'Tanya dulu angkanya dipakai untuk apa'], ['Ingin tampak mampu', 'Siapkan jawaban sebelum masuk ruangan'], ['Terlalu santai', 'Sebut terang bahwa ini tebakan'], ['Ikut suasana', 'Usulkan bahas setelah rapat']]) },
      { id: 'takut', title: 'Pertanyaan 3: apa yang kamu takutkan?', body:
        p('Lengkapi kalimat ini tanpa berpikir lama: “Kalau aku bilang belum tahu, mereka akan…”',
          'Kalau jawabanmu “mengira aku tidak kompeten”, kamu sedang menjaga citra. Coba ingat, pernahkah orang itu benar-benar meremehkanmu karena meminta waktu? Banyak ketakutan di sini belum pernah diuji.',
          'Kalau jawabanmu “mencari orang lain”, mungkin ada persaingan nyata, misalnya saat kamu pekerja lepas yang sedang menawar proyek. Ketakutannya beralasan, jadi solusinya perlu lebih konkret: tawarkan pemeriksaan singkat dengan jam yang jelas.',
          'Kalau jawabanmu “marah”, masalahnya mungkin lebih besar daripada kebiasaanmu. Di lingkungan yang menghukum kata “belum tahu”, tebakan adalah cara bertahan. Memperbaiki kalimatmu akan membantu sedikit. Membicarakan aturan mainnya dengan orang yang kamu percaya akan membantu lebih banyak.') },
      { id: 'sadar', title: 'Pertanyaan 4: kapan kamu sadar, dan lalu apa?', body:
        p('Ada jarak antara saat angka terucap, saat kamu menyadarinya, dan saat kamu mengabari orang. Tulis ketiganya, lalu lihat jarak mana yang paling panjang.') +
        cycle('Lingkaran angka yang disesali', 'Lingkaran ini paling mudah diputus di antara langkah 3 dan 4.', 'Sesal',
          ['Terucap', 'dalam satu atau dua detik.'],
          ['Disadari', 'di jalan pulang, atau saat membuka kode.'],
          ['Disimpan', 'karena berharap masih bisa dikejar.'],
          ['Meleset', 'dan baru dikabarkan di hari terakhir.'],
          ['Menebus', 'dengan angka baru yang juga terburu-buru.']) +
        p('Kalau jarak terpanjangmu ada di langkah ketiga, kamu sebenarnya sudah punya kepekaan yang dibutuhkan. Yang belum ada adalah kebiasaan bicara sesaat setelah merasakannya.',
          'Kalau kamu baru sadar ketika semuanya terlambat, bagian yang perlu dilatih berbeda: memeriksa pekerjaan pada hari pertama, sesingkat apa pun.') },
      { id: 'akibat', title: 'Pertanyaan 5: siapa yang ikut membayar?', body:
        p('Biasanya kita ingat harga yang kita bayar sendiri, seperti lembur atau malu. Sekarang tuliskan orang lain. Mungkin petugas loket harus menjelaskan kepada antrean kenapa fiturnya belum ada. Mungkin manajermu meralat janji di depan atasannya.',
          'Tujuannya tidak untuk menambah rasa bersalah. Daftar itu menunjukkan kenapa kabar awal berharga. Orang yang memakai angkamu punya pilihan pada hari pertama, dan kehilangan hampir semuanya pada hari terakhir.') },
      { id: 'langkah', title: 'Satu langkah dari jawabanmu', body:
        p('Lihat kembali catatanmu dan pilih satu saja sesuai temuan yang paling kuat:') +
        table(['Kalau polanya…', 'Coba ini lebih dulu'],
          ['Selalu di depan banyak orang', 'Sebelum rapat, tebak satu pertanyaan waktu yang mungkin muncul'],
          ['Selalu dengan orang yang sama', 'Tanyakan kepadanya: angka seperti apa yang ia perlukan?'],
          ['Selalu lewat chat malam', 'Balas “besok pagi kucek” dan berhenti di situ'],
          ['Sadar cepat, bicara lambat', 'Kirim ralat pada hari yang sama, satu kalimat']) +
        p('Terakhir, tulis ulang kejadian tadi dengan satu perubahan: ganti angkanya dengan kalimat yang kamu harap dulu kamu ucapkan. Baca sekali dengan suara biasa. Kejadian lamanya tidak berubah, dan kamu sekarang punya jawaban yang siap untuk kejadian berikutnya.') },
    ],
  },
];
