import { p, ul, ol, b, quote, table, vs, checks, story, chat, quad, dots, anatomy, cycle, fig, node, arr, row, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w37-25-yang-paling-berisiko-dikerjakan-dulu',
    title: 'Mulai dari yang Paling Berisiko, Walau Tanganmu Menolak',
    excerpt: 'Naluri menyuruh kita mencoret yang mudah dulu. Saat tenggatnya tidak bisa ditawar, dua pertanyaan ini menghasilkan urutan yang jauh lebih aman.',
    tags: ['Prioritas', 'Risiko'],
    lead: 'Daftar kerja dengan tiga dari empat kotak tercoret terlihat hampir selesai. Semuanya tergantung kotak mana yang belum.',
    sections: [
      { id: 'naluri', title: 'Tarikan ke arah yang mudah', body:
        p('Sebuah perusahaan pengelola parkir harus menyesuaikan empat aplikasinya dengan aturan baru soal lokasi. Ada aplikasi untuk pengunjung mal, untuk petugas gerbang, untuk petugas derek, dan untuk mesin karcis lama di dua gedung.',
          'Hampir semua orang akan membuka aplikasi pengunjung lebih dulu. Kodenya paling terawat, pemakainya paling banyak, dan bisa selesai besok. Laporan ke atasan pun enak dibaca: satu dari empat beres.',
          'Tarikan ini tidak memalukan. Menyelesaikan sesuatu memberi tenaga, dan pada pekerjaan tanpa tenggat keras, mulai dari yang mudah sering menjadi cara yang bagus untuk bergerak. Keadaannya berubah ketika tanggalnya ditentukan orang lain dan waktu yang tersisa hampir pas.') },
      { id: 'dua', title: 'Dua pertanyaan yang membalik urutan', body:
        p('Sebelum memilih, ajukan dua pertanyaan untuk setiap pekerjaan. Yang pertama: ' + b('kalau ini tertahan, siapa yang berhenti bekerja?') + ' Yang kedua: ' + b('seberapa banyak yang belum kita ketahui?')) +
        table(['Aplikasi', 'Kalau tertahan', 'Yang belum diketahui'],
          ['Derek', 'Mobil mogok menghalangi jalan, petugas tidak tahu ke mana', 'Lokasi harus aktif saat layar mati, belum pernah diuji di sistem baru'],
          ['Mesin karcis lama', 'Dua gedung kembali ke karcis kertas', 'Tidak ada yang tahu cara membangunnya'],
          ['Gerbang', 'Petugas masih bisa mencatat manual', 'Hampir semuanya diketahui'],
          ['Pengunjung', 'Versi lama tetap jalan', 'Tidak ada']) +
        p('Dibaca dengan dua pertanyaan itu, urutannya terbalik. Derek naik ke atas, disusul mesin karcis. Aplikasi pengunjung yang tadi ingin kamu buka pertama kali justru paling aman ditaruh di belakang, karena kamu tahu ukurannya dan akibatnya ringan.') },
      { id: 'kenapa', title: 'Yang kamu beli dengan urutan ini', body:
        p('Jumlah pekerjaannya tidak berkurang sedikit pun. Yang berubah adalah kapan masalah muncul. Bandingkan dua kemungkinan jalan untuk kejadian yang sama, yaitu penjelasan aplikasi derek ditolak oleh toko.') +
        vs('Penolakan yang sama, akibat yang berbeda', 'Derek terakhir', 'Derek pertama',
          ['Ditolak tiga hari sebelum tenggat', 'Ditolak pada pekan kedua'], ['Tulis ulang sambil panik', 'Tulis ulang, uji lagi'], ['Tidak ada yang bisa dipangkas', 'Mesin karcis masih bisa dipangkas'], ['Petugas derek terhenti', 'Hanya jadwal yang bergeser']) +
        p('Ruang gerak di kolom kanan ada karena pekerjaan lain belum disentuh. Kamu masih bisa memindahkan orang, membuang fitur, atau meminta bantuan. Di kolom kiri, semua pekerjaan mudah sudah selesai dengan rapi dan tidak bisa ditukar dengan apa pun.') },
      { id: 'harga', title: 'Harganya, dan bagaimana membayarnya', body:
        p('Urutan ini terasa tidak enak. Selama dua pekan laporanmu mungkin berbunyi “nol dari empat selesai”, dan orang mulai bertanya apakah kamu bekerja. Siapkan penjelasannya di hari pertama, sebelum pertanyaan itu datang.') +
        quote('“Kita mulai dari aplikasi derek karena paling banyak yang belum kita tahu. Dua pekan ke depan angkanya akan tetap nol. Yang kulaporkan adalah berapa pertanyaan yang sudah terjawab. Aplikasi pengunjung sengaja terakhir, ukurannya sehari.”') +
        p('Laporkan dengan ukuran yang cocok. Untuk pekerjaan yang masih gelap, kabar baiknya berupa “sekarang kita tahu lokasi bisa berjalan saat layar mati”, walaupun belum ada satu kotak pun tercoret.',
          'Untuk menjaga semangat, selipkan pekerjaan kecil sebagai jeda, misalnya setengah hari Jumat. Asalkan kamu sadar sedang beristirahat, dan pekerjaan utamanya tidak berpindah.') },
      { id: 'cabut', title: 'Yang gelap kadang bisa dihilangkan', body:
        p('Mengerjakan yang gelap lebih dulu memberi satu keuntungan tambahan: kamu cepat tahu mana yang tidak perlu dikerjakan. Saat menyelidiki mesin karcis, kamu bertanya kepada petugas gedung apa gunanya lokasi di sana. Kalau jawabannya “tidak pernah dipakai”, pekerjaan yang ditakuti menyusut menjadi mencabut satu kemampuan.',
          'Pertanyaan itu baru muncul ketika seseorang benar-benar membuka aplikasinya. Seandainya mesin karcis ditaruh terakhir, jawaban yang melegakan itu datang ketika tidak ada lagi waktu untuk menikmatinya.') },
      { id: 'batas', title: 'Kapan yang mudah boleh duluan', body:
        ul('Pekerjaan mudahnya membuka jalan bagi yang sulit, misalnya memperbarui pustaka yang dipakai keempatnya.',
          'Yang gelap sedang menunggu orang lain, dan kamu punya waktu kosong di antaranya.',
          'Semua akibatnya ringan dan waktunya longgar, sehingga urutan apa pun aman.',
          'Kamu baru bergabung dan perlu satu putaran kecil untuk mengenal cara kerja tim.') +
        p('Di luar keadaan itu, pegang satu kebiasaan sederhana. Setiap kali hendak membuka pekerjaan pertama, tanyakan apa yang paling kamu harap tidak bermasalah. Harapan itu biasanya menunjuk tepat ke tempat kamu perlu mulai.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w37-26-empat-kertas-di-dinding',
    title: 'Empat Kertas di Dinding dan Tangan yang Terlalu Cepat',
    excerpt: 'Kamu menyusun urutan kerja, dan tanpa berpikir yang termudah sudah ada di atas. Tahan sebentar. Begini memakai sepuluh menit sebelum urutannya mengeras.',
    tags: ['Prioritas', 'Kerja Tim'],
    lead: 'Empat kertas tempel, satu dinding kosong. Dalam lima detik kamu sudah punya urutan, dan kamu tidak ingat pernah memikirkannya.',
    sections: [
      { id: 'dinding', title: 'Urutan yang muncul sendiri', body:
        p('Kamu bekerja untuk penyelenggara konser. Dalam lima pekan, empat hal harus beres sebelum aturan pajak karcis yang baru berlaku: halaman beli, laporan keuangan, pemindai karcis di gerbang, dan karcis undangan. Kamu menulis masing-masing di selembar kertas dan menempelkannya.',
          'Halaman beli langsung naik ke atas. Kamu kenal kodenya, hasilnya terlihat, dan rasanya memang paling penting. Lalu rekanmu yang sejak tadi diam bertanya.') +
        chat('Di depan dinding', 'Satu pertanyaan yang membuat dua kertas berpindah.',
          { who: 'Rekan', text: 'Kalau pemindai gerbangnya yang gagal, siapa yang berhenti?' },
          { who: 'Kamu', text: 'Petugas pintu. Ya semua penonton, sih.', me: true },
          { who: 'Rekan', text: 'Kok dia di paling bawah?' },
          { who: 'Kamu', text: 'Soalnya aku belum tahu cara kerjanya.', me: true }) +
        p('Baris terakhir adalah jawaban paling jujur di ruangan itu. Kertas tersebut ada di bawah karena membuatmu tidak nyaman, dan tidak ada hubungannya dengan seberapa penting isinya.') },
      { id: 'terjadi', title: 'Yang sedang diurutkan tanganmu', body:
        p('Tanpa pertanyaan yang jelas, tangan mengurutkan berdasarkan rasa akrab. Yang dikenal naik, yang asing turun. Hasilnya tampak seperti prioritas, dan karena ditempel di dinding, sebentar lagi ia diperlakukan sebagai prioritas.',
          'Pengerasan itu cepat terjadi. Seseorang memotret dindingnya, urutannya disalin ke papan tugas, orang mulai mengambil pekerjaan dari atas. Mengubahnya besok pagi menuntut penjelasan. Mengubahnya sekarang hanya butuh mencabut dua kertas.') },
      { id: 'tanda', title: 'Tanda urutanmu disusun oleh rasa nyaman', body:
        ul('Tidak ada yang berdebat. Empat pekerjaan yang berbeda jarang diurutkan sama oleh semua orang.',
          'Alasanmu untuk kertas teratas berbunyi “biar cepat selesai satu”.',
          'Kertas paling bawah tidak punya nama orang, atau punya nama orang yang tidak hadir.',
          'Ketika ditanya soal kertas terbawah, kalimatmu diawali “itu nanti kita lihat”.') +
        p('Tanda ketiga kerap paling berharga. Orang yang tidak hadir tidak bisa membela pekerjaannya, dan mungkin juga satu-satunya yang tahu seberapa sulit isinya. Kirim pesan kepadanya sebelum dindingnya difoto.') },
      { id: 'sepuluh', title: 'Sepuluh menit sebelum urutannya mengeras', body:
        story('Menyusun ulang dengan sengaja', 'Contoh pembagian waktu untuk empat sampai enam kertas.',
          { at: 'Menit 0–1', title: 'Turunkan semuanya', text: 'Tumpuk di meja. Urutan lama jangan jadi patokan.' },
          { at: 'Menit 1–4', title: 'Tulis akibatnya', text: 'Di setiap kertas: siapa yang berhenti kalau ini gagal?' },
          { at: 'Menit 4–7', title: 'Tulis yang gelap', text: 'Satu hal yang belum diketahui. Kosong berarti sudah jelas.', tag: 'paling jujur' },
          { at: 'Menit 7–9', title: 'Tempel lagi', text: 'Akibat besar dan gelap naik ke atas.', mood: 'up' },
          { at: 'Menit 10', title: 'Tulis alasannya', text: 'Satu kalimat di samping kertas teratas.', mood: 'up' }) +
        p('Menurunkan semua kertas terasa berlebihan, tetapi langkah itu yang paling sering menentukan. Selama urutan lama masih tertempel, orang akan berdebat tentang satu dua perpindahan dan membiarkan sisanya.') },
      { id: 'ragu', title: 'Kalau tim tidak sepakat', body:
        p('Perbedaan pendapat biasanya berasal dari pengetahuan yang berbeda. Petugas gerbang menilai pemindai paling kritis karena ia pernah menghadapi antrean. Bagian keuangan menilai laporan paling kritis karena ada tanggal setor. Keduanya bisa benar pada saat yang sama.',
          'Jangan mengambil suara terbanyak. Minta setiap orang menyebut kejadian buruk yang ia bayangkan, dan kapan kejadian itu akan terjadi. Pemindai gagal pada malam konser, dengan ribuan orang di luar pintu. Laporan terlambat berakibat denda dan surat menyurat. Begitu diceritakan, urutannya sering terbentuk tanpa perlu dimenangkan siapa pun.') +
        quote('“Boleh ceritakan apa yang terjadi di hari itu kalau bagianmu gagal? Siapa yang pertama kali merasakan?”') },
      { id: 'cukup', title: 'Saat lima detik pertamamu benar', body:
        p('Kalau semua kertas sama jelasnya dan tidak ada yang akibatnya berat, urutan naluriah sudah cukup baik. Pekerjaan yang saling tidak bergantung dan bisa selesai semua dalam sepekan tidak butuh upacara.',
          'Cara cepat memastikannya: tutup mata, bayangkan hanya kertas terbawah yang gagal. Kalau reaksimu “ya sudah, kita urus belakangan”, biarkan urutannya. Kalau perutmu terasa turun sedikit, cabut kertas itu dan tempelkan di atas.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w37-27-kejutan-lebih-murah-di-awal',
    title: 'Kejutan Akan Datang, Usahakan Datangnya di Awal',
    excerpt: 'Masalah tak terduga tidak bisa dihapus dari rencana. Yang bisa diatur adalah kapan kamu bertemu dengannya, dan waktu itu menentukan harganya.',
    tags: ['Risiko', 'Perencanaan'],
    lead: 'Ada pipa bocor di balik dinding rumah yang sedang kamu renovasi. Kamu bisa menemukannya sebelum dinding dicat, atau sesudahnya. Bocornya sama saja.',
    sections: [
      { id: 'prinsip', title: 'Harga masalah bergantung pada waktunya', body:
        p('Pekerjaan yang belum dipahami menyimpan sejumlah kejutan. Kamu tidak tahu isinya, tetapi cukup yakin ada sesuatu. Mengerjakannya lebih awal tidak mengurangi jumlah kejutan itu. Yang turun adalah harganya.',
          'Sebabnya ada tiga. Di awal, waktu untuk memperbaiki masih panjang. Di awal, sedikit hal lain yang sudah dibangun di atasnya, sehingga sedikit yang harus dibongkar. Dan di awal, orang lain belum menyusun rencana berdasarkan janjimu.') +
        fig('Tempat yang sama, harga yang berbeda', 'Satu kejutan yang ditemukan pada tiga waktu.',
          row(node('Pekan pertama', 'ganti cara, tidak ada yang tahu', true), arr(), node('Pekan ketiga', 'bongkar sebagian, kabari tim'), arr(), node('Pekan terakhir', 'minta maaf ke luar'))) },
      { id: 'semu', title: 'Kemajuan yang tampak dan kemajuan yang nyata', body:
        p('Papan tugas menghitung kotak yang tercoret. Delapan dari sepuluh terdengar seperti delapan puluh persen. Kalau dua yang tersisa adalah satu-satunya yang belum dipahami siapa pun, angka itu hampir tidak berarti apa-apa.',
          'Ukuran yang lebih jujur adalah ketidakpastian yang tersisa. Tanyakan: apa hal terburuk yang masih mungkin kita temukan, dan di pekerjaan mana ia bersembunyi? Kemajuan nyata terjadi ketika jawaban pertanyaan itu makin membosankan dari pekan ke pekan.') +
        vs('Dua laporan untuk pekan yang sama', 'Menghitung kotak', 'Menghitung yang gelap',
          ['8 dari 10 selesai', '2 hal belum diketahui'], ['Terlihat hampir beres', 'Terlihat risikonya di mana'], ['Tenang sampai pekan terakhir', 'Waspada sejak pekan pertama']) },
      { id: 'dapur', title: 'Koki yang mencicipi lebih dulu', body:
        p('Seorang koki menerima pesanan menu yang belum pernah ia masak untuk pesta kebun. Nasi, sayur, dan minuman sudah ratusan kali ia buat. Hidangan penutupnya memakai adonan yang harus mengembang di cuaca panas.',
          'Kalau ia mulai dari nasi, hari itu terasa lancar sampai pukul empat sore, saat adonannya kempis dan tamu sudah datang. Koki yang berpengalaman mencoba adonan itu tiga hari sebelumnya, dalam jumlah kecil, di dapur yang sama panasnya. Ia tidak sedang memasak untuk pesta. Ia sedang membeli informasi dengan harga satu mangkuk tepung.') },
      { id: 'kecil', title: 'Percobaan kecil yang membeli jawaban', body:
        p('Mengerjakan yang gelap lebih dulu bukan perintah untuk menyelesaikannya sampai tuntas. Kamu cukup mengerjakan bagian yang menjawab pertanyaan terbesar. Dalam pengembangan perangkat lunak ini sering disebut ' + b('spike') + ': percobaan berbatas waktu, hasilnya berupa jawaban, dan kodenya boleh dibuang.') +
        cycle('Satu putaran percobaan', 'Berhenti ketika pertanyaannya terjawab, walaupun kodenya jelek.', 'tahu',
          ['Tulis pertanyaannya.', 'Contoh: apakah pesan tetap masuk saat HP mode hemat daya?'],
          ['Batasi waktunya.', 'Setengah hari atau sehari.'],
          ['Buat yang paling kasar.', 'Tanpa desain, tanpa kerapian.'],
          ['Catat jawabannya.', 'Lalu perbaiki taksiran dan urutan.']) +
        p('Jawaban “tidak bisa” dihitung sebagai keberhasilan. Percobaan setengah hari yang membuktikan sebuah cara tidak akan jalan sudah menyelamatkanmu dari dua pekan pengerjaan di arah yang salah.') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti berlaku', body:
        p('Kalau semua pekerjaan sudah pernah kamu lakukan, tidak ada kejutan yang perlu dipancing keluar. Urutkan menurut akibat atau kenyamanan, keduanya baik.',
          'Hati-hati juga dengan hal gelap yang mungkin tidak jadi dibutuhkan. Menyelidiki kemampuan yang baru akan dipakai tahun depan adalah rasa ingin tahu, dan rasa ingin tahu itu mahal ketika tenggat sedang berjalan.',
          'Terakhir, ada orang yang menjadikan penyelidikan sebagai tempat bersembunyi. Pertanyaannya terus bertambah, dan pengerjaannya tidak pernah dimulai. Batas waktu pada setiap percobaan mencegah hal ini. Ketika waktunya habis, kamu harus memilih dengan informasi yang ada.') },
      { id: 'pakai', title: 'Mulai dari satu kalimat', body:
        p('Ambil pekerjaanmu saat ini dan lengkapi: “Aku akan sangat repot kalau ternyata ___.” Isi titik-titiknya dengan hal pertama yang muncul. Lalu cari cara termurah untuk mengetahui kebenarannya dalam sehari.',
          'Kalau ternyata kekhawatiranmu tidak terbukti, kamu tidak membuang waktu. Sisa pekerjaan itu sekarang bisa ditaksir dengan yakin, dan tidurmu lebih nyenyak selama berpekan-pekan berikutnya. Kalau ternyata terbukti, kamu baru saja menemukan pipa bocor sebelum dindingnya dicat.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w37-28-pengguna-terbanyak-selalu-duluan',
    title: 'Mitos: Yang Penggunanya Paling Banyak Harus Duluan',
    excerpt: 'Jumlah pengguna mudah dihitung, jadi sering dijadikan satu-satunya ukuran. Padahal aplikasi dengan sedikit pemakai kadang menahan seluruh operasional.',
    tags: ['Prioritas', 'Produk'],
    lead: 'Satu aplikasi dipakai puluhan ribu orang, satu lagi dipakai belasan. Mana yang harus diselamatkan lebih dulu? Jawabannya bergantung pada pertanyaan yang belum diajukan.',
    sections: [
      { id: 'angka', title: 'Angka yang terlalu meyakinkan', body:
        p('Memilih menurut jumlah pengguna terasa adil dan mudah dipertahankan di rapat. Angkanya ada di dasbor, semua orang bisa melihatnya, dan tidak ada yang bisa menuduhmu pilih kasih. Untuk banyak keputusan, seperti fitur mana yang dibuat berikutnya, ukuran ini memang berguna.',
          'Kelemahannya, jumlah pengguna hanya menjawab berapa orang yang menyentuh aplikasi. Ia tidak menjawab apa yang terjadi pada mereka ketika aplikasi itu tertahan, dan tidak menghitung orang yang bergantung padanya tanpa pernah memasangnya.') },
      { id: 'laundry', title: 'Dua aplikasi milik satu usaha laundry', body:
        p('Ambil contoh jaringan laundry antar jemput. Aplikasi pelanggan dipakai sekitar dua puluh ribu orang untuk memesan. Aplikasi penyortir dipakai empat belas petugas untuk mencocokkan kantong cucian dengan pemiliknya. Keduanya terkena aturan yang sama, dan hanya satu yang bisa dikerjakan pekan ini.') +
        table(['Kalau tertahan', 'Aplikasi pelanggan', 'Aplikasi penyortir'],
          ['Yang langsung terasa', 'Versi lama tetap bisa memesan', 'HP baru petugas tidak bisa memasang'],
          ['Cara lain', 'Pesan lewat telepon', 'Tidak ada, kantong tertukar'],
          ['Yang ikut terdampak', 'Pengguna baru', 'Semua pelanggan yang cuciannya sedang diproses'],
          ['Terasa setelah', 'Beberapa pekan', 'Hari itu juga']) +
        p('Empat belas orang itu berdiri di leher botol. Semua cucian melewati tangan mereka, termasuk milik dua puluh ribu pelanggan tadi. Angka kecil di dasbor menyembunyikan jumlah orang yang sebenarnya bergantung.') },
      { id: 'harga', title: 'Biaya mengikuti angkanya mentah-mentah', body:
        p('Kalau aplikasi pelanggan didahulukan, tidak ada yang akan menyalahkanmu pada pekan pertama. Baru ketika satu petugas mengganti HP dan tidak bisa memasang aplikasinya, orang menyadari urutannya keliru. Saat itu yang harus kamu hadapi adalah tumpukan kantong tanpa nama.',
          'Kerugian yang lebih pelan terjadi pada kepercayaan. Petugas penyortir belajar bahwa keluhan mereka selalu kalah oleh angka. Mereka berhenti melapor dan membuat cara sendiri, misalnya menulis nama di selotip. Kamu kehilangan orang yang paling tahu keadaan lapangan.') },
      { id: 'ganti', title: 'Dua pertanyaan yang lebih baik', body:
        p('Pakai jumlah pengguna sebagai bahan, lalu tambahkan dua pertanyaan: ' + b('seberapa parah akibatnya bagi yang terkena') + ', dan ' + b('seberapa banyak yang belum kita pahami') + '. Peta berikut membantu membacanya.') +
        quad('Banyak pemakai, berat akibat', 'Kotak yang disorot paling sering terlewat.', ['Akibat ringan', 'Akibat berat'], ['Banyak pemakai', 'Sedikit pemakai'],
          [['Dahulukan kalau mudah', 'Gangguan kecil bagi banyak orang.'], ['Sudah pasti di atas', 'Tidak ada yang akan berdebat.'], ['Bisa menunggu', 'Atau mungkin tidak perlu.'], ['Periksa dua kali', 'Orang sedikit, menopang yang banyak.']], 3) +
        p('Untuk menemukan penghuni kotak kanan bawah, jangan melihat dasbor. Berjalanlah menyusuri satu pesanan dari awal sampai akhir dan catat setiap alat yang disentuhnya. Alat yang tidak punya jalan pengganti layak mendapat tanda khusus.') +
        quote('“Penggunanya memang cuma empat belas, tapi semua cucian lewat mereka. Kalau berhenti, seluruh pesanan hari itu ikut berhenti. Aplikasi pelanggan masih aman sampai pekan depan.”') },
      { id: 'benar', title: 'Kapan mitos ini benar', body:
        ul('Akibat dan kegelapannya kurang lebih sama. Maka jumlah pengguna adalah pemutus yang wajar.',
          'Kerusakannya mengenai setiap pengguna secara langsung, misalnya data pribadi yang bocor. Makin banyak orang, makin besar kerugiannya.',
          'Kamu sedang memilih perbaikan, dan semua pilihannya aman untuk ditunda.') +
        p('Jangan pula membalik mitos ini menjadi mitos baru. Alat internal tidak otomatis kritis. Ada alat yang dipakai belasan orang dan kalau hilang mereka hanya kembali ke lembar kerja tanpa kerugian berarti. Tetap ajukan pertanyaannya, lalu terima jawabannya.') },
      { id: 'coba', title: 'Lihat daftarmu dengan mata lain', body:
        p('Tulis semua aplikasi atau sistem yang kamu rawat, urutkan menurut jumlah pengguna. Di sebelahnya, tulis berapa jam sampai seseorang menelepon kalau sistem itu mati di hari kerja. Bandingkan kedua urutannya.',
          'Baris yang posisinya paling jauh berbeda adalah tempat yang paling layak kamu bicarakan dengan tim. Kemungkinan besar di sana ada sekelompok kecil orang yang pekerjaannya menahan banyak hal, dan selama ini tidak ada yang menyebutnya.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w37-29-urutkan-dengan-akibat-dan-gelap',
    title: 'Urutkan Pekerjaan dengan Dua Angka Saja',
    excerpt: 'Beri nilai 1 sampai 3 untuk akibat dan kegelapan, kalikan, lalu urutkan. Contoh lengkap dengan enam pekerjaan dan cara menghindari angka palsu.',
    tags: ['Prioritas', 'Metode'],
    lead: 'Sistem penilaian yang rumit jarang bertahan sampai rapat kedua. Dua angka kecil di pojok kertas cukup untuk mengubah perdebatan menjadi percakapan.',
    sections: [
      { id: 'skala', title: 'Langkah 1: sepakati arti angkanya', body:
        p('Contoh yang dipakai adalah aplikasi reservasi sebuah jaringan hotel kecil. Enam pekerjaan harus beres sebelum penyedia pembayaran mengganti layanannya. Sebelum memberi nilai, tulis arti setiap angka supaya angka 3 milikmu sama dengan angka 3 milik rekanmu.') +
        table(['Nilai', 'Akibat kalau tidak selesai', 'Gelap'],
          ['1', 'Mengganggu, ada cara lain', 'Pernah dikerjakan, langkahnya jelas'],
          ['2', 'Sebagian orang terhambat', 'Tahu arahnya, ada satu dua hal belum pasti'],
          ['3', 'Orang berhenti bekerja atau uang tertahan', 'Belum ada yang tahu caranya']) +
        p('“Gelap” menilai seberapa banyak yang belum diketahui, dan itu berbeda dari sulit. Memindahkan ratusan foto kamar bisa melelahkan tetapi nilainya 1, karena tidak ada satu pun yang belum jelas.') },
      { id: 'nilai', title: 'Langkah 2: nilai sendiri dulu, lalu bandingkan', body:
        p('Minta setiap orang menulis angkanya tanpa bicara selama tiga menit. Setelah itu buka bersamaan. Kalau orang yang paling senior menyebut angka lebih dulu, angka lainnya akan mengikuti, dan kamu kehilangan informasi yang paling berharga.',
          'Selisih dua angka, misalnya satu orang menulis 1 dan yang lain 3, adalah bagian terbaik dari latihan ini. Salah satu dari mereka mengetahui sesuatu. Dengarkan ceritanya sebelum menyepakati nilainya. Jangan mengambil rata-rata, sebab angka 2 yang lahir dari kompromi tidak menggambarkan pengetahuan siapa pun.') },
      { id: 'kali', title: 'Langkah 3: kalikan dan urutkan', body:
        table(['Pekerjaan', 'Akibat', 'Gelap', 'Hasil'],
          ['Pengembalian uang deposit', '3', '3', '9'],
          ['Bayar kamar dengan cara baru', '3', '2', '6'],
          ['Laporan harian ke akuntan', '2', '2', '4'],
          ['Voucher kerja sama', '1', '3', '3'],
          ['Kuitansi lewat surel', '2', '1', '2'],
          ['Ganti logo di halaman bayar', '1', '1', '1']) +
        p('Urutannya mengejutkan sebagian orang. Bayar kamar terasa paling penting dan memang bernilai tinggi, tetapi pengembalian deposit naik ke atas karena akibatnya sama berat dan tidak ada yang tahu bagaimana layanan baru menanganinya. Tamu yang depositnya tertahan akan menelepon meja depan setiap hari.') +
        anatomy('Membaca hasilnya', 'Angka yang sama besar bisa meminta tindakan berbeda.',
          ['9 dan 6', 'Mulai dari sini, selagi waktunya masih ada.'],
          ['4 dan 3', 'Selidiki sebentar. Sering kali gelapnya hilang dalam setengah hari.'],
          ['2 dan 1', 'Jadwalkan di sela, atau tanyakan apakah boleh dicabut.']) },
      { id: 'cabut', title: 'Langkah 4: tanyakan apakah boleh dicabut', body:
        p('Sebelum menjadwalkan yang nilainya kecil, ajukan satu pertanyaan: apa yang terjadi kalau ini tidak ada sama sekali? Voucher kerja sama bernilai akibat 1 dan gelap 3. Artinya mahal untuk dicari tahu dan ringan kalau hilang. Itu calon terkuat untuk dimatikan sementara, dengan pemberitahuan ke mitra.',
          'Mencabut membutuhkan persetujuan orang yang memakainya. Tanyakan kepada mereka, dan sebutkan apa yang didapat sebagai gantinya: dua hari kerja yang berpindah ke deposit tamu.') +
        quote('“Kalau voucher mitra dimatikan sampai bulan depan, siapa yang terganggu, dan ada cara lain untuk mereka tidak? Kalau aman, waktunya kami pakai untuk pengembalian deposit.”') },
      { id: 'ulang', title: 'Langkah 5: nilai ulang setelah ada kabar', body:
        p('Angka gelap dirancang untuk turun. Setelah sehari menyelidiki deposit, kamu menemukan panduan lengkapnya. Gelapnya menjadi 1, hasilnya 3, dan pekerjaan itu turun ke tengah. Bayar kamar sekarang memimpin.',
          'Karena itu, tulis angkanya dengan pensil atau di kolom yang mudah diubah, dan lihat lagi setiap beberapa hari. Urutan yang tidak pernah berubah biasanya berarti tidak ada yang memperbarui, bukan bahwa tebakan pertamanya sempurna.') },
      { id: 'jaga', title: 'Menjaga angkanya tetap jujur', body:
        checks('Sebelum urutannya dipakai',
          'Arti nilai 1, 2, dan 3 tertulis dan terlihat semua orang.',
          'Setiap orang menilai sendiri sebelum berdiskusi.',
          'Selisih besar sudah diceritakan alasannya.',
          'Yang bernilai kecil sudah ditanya: boleh dicabut?',
          'Ada tanggal untuk menilai ulang.') +
        p('Jaga supaya skalanya tetap tiga. Skala sepuluh mengundang perdebatan antara 6 dan 7 yang tidak mengubah keputusan. Kalau dua pekerjaan mendapat hasil sama, dahulukan yang lebih gelap.',
          'Metode ini juga punya titik buta: ia tidak tahu soal ketergantungan. Kalau logo harus diganti sebelum halaman bayar bisa diperiksa toko, kerjakan logonya dulu meskipun nilainya 1. Untuk dua atau tiga pekerjaan yang sudah jelas urutannya, lupakan angkanya dan langsung mulai.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w37-30-mudah-dulu-atau-gelap-dulu',
    title: 'Kamu Pencoret yang Mudah atau Penjelajah yang Gelap?',
    excerpt: 'Ada orang yang butuh satu kemenangan kecil dulu, ada yang langsung masuk ke bagian menakutkan. Kenali kecenderunganmu dan cara menyeimbangkannya.',
    tags: ['Refleksi', 'Kebiasaan Kerja'],
    lead: 'Buka daftar kerjamu besok pagi dan perhatikan ke mana matamu pergi pada tiga detik pertama. Itu jawaban yang lebih jujur daripada apa pun yang kamu tulis di sini.',
    sections: [
      { id: 'bayang', title: 'Bayangkan daftar ini', body:
        p('Kamu menyiapkan pameran seni sekolah dalam sepuluh hari. Ada lima hal: mencetak undangan, menata kursi, memastikan listrik aula kuat untuk lampu sorot, menulis kata sambutan, dan meminjam panel dari sekolah lain yang belum membalas pesan.',
          'Mana yang kamu kerjakan pertama? Tulis jawabannya sebelum lanjut membaca, dan tulis juga alasan yang muncul spontan. Alasan spontan sering dimulai dengan “biar”, dan kata setelahnya menunjukkan apa yang kamu cari.') +
        ul('“Biar ada yang beres.” Kamu mencari rasa bergerak.', '“Biar tenang.” Kamu mencari kepastian.', '“Biar nggak ditanya lagi.” Kamu mencari jeda dari orang lain.') },
      { id: 'dua', title: 'Dua kecenderungan', body:
        p('Hampir semua orang condong ke salah satu. Keduanya punya kekuatan, dan keduanya punya cara khas untuk merusak tenggat.') +
        dots('Pencoret yang mudah', 'Gambaran umum untuk bercermin, tanpa pengukuran.',
          ['Memulai hari dengan tenaga', 5, 'Selalu ada yang bergerak.'],
          ['Terlihat maju oleh orang lain', 5, 'Laporannya enak dibaca.'],
          ['Terlindung dari kejutan', 1, 'Yang gelap menunggu di ujung.']) +
        dots('Penjelajah yang gelap', 'Orang yang langsung masuk ke bagian paling menakutkan.',
          ['Terlindung dari kejutan', 5, 'Masalah ditemukan saat waktu masih ada.'],
          ['Terlihat maju oleh orang lain', 1, 'Lama tidak ada yang tercoret.'],
          ['Menyelesaikan sisa yang mudah', 2, 'Sering bosan setelah teka-tekinya terpecahkan.']) +
        p('Undangan dan kursi memanggil si pencoret. Listrik dan panel memanggil si penjelajah. Untuk pameran ini, dua hal yang disebut terakhir memang bisa membatalkan acara, jadi sang penjelajah lebih aman. Tetapi kalau ia lupa mencetak undangan karena asyik mengukur daya listrik, aulanya terang dan kosong.') },
      { id: 'jejak', title: 'Periksa dengan satu proyek nyata', body:
        ol('Tulis lima sampai delapan pekerjaan dari proyek yang sudah selesai, menurut urutan pengerjaannya.',
          'Lingkari yang ternyata paling merepotkan. Ada di urutan berapa?',
          'Tandai yang sebenarnya tidak jadi dipakai. Kapan kamu mengetahuinya?',
          'Ingat pekan terakhirnya. Kamu sedang merapikan, atau sedang menemukan masalah baru?') +
        p('Pertanyaan keempat paling banyak bercerita. Pekan terakhir yang diisi merapikan menandakan urutanmu bekerja. Pekan terakhir yang penuh penemuan berarti ada hal gelap yang tersimpan terlalu lama.',
          'Kalau lingkaranmu ada di urutan atas tetapi proyeknya tetap terlambat, sebabnya mungkin di tempat lain: taksiran, jumlah pekerjaan, atau orang yang harus ditunggu. Jangan memaksa semua cerita masuk ke satu penjelasan.') },
      { id: 'imbang', title: 'Penyeimbang untuk masing-masing', body:
        table(['Kalau kamu…', 'Coba tambahkan'],
          ['Pencoret yang mudah', 'Satu hal gelap sebelum makan siang, sebelum mencoret apa pun'],
          ['Pencoret yang sedang panik', 'Tepat satu hal mudah, lalu langsung pindah'],
          ['Penjelajah yang gelap', 'Batas waktu penyelidikan, dan satu sore khusus menyelesaikan sisa'],
          ['Penjelajah yang sendirian', 'Kabar harian berisi apa yang sekarang sudah diketahui']) +
        p('Baris kedua sengaja ada. Orang yang sedang kewalahan kadang benar-benar membutuhkan satu kemenangan kecil supaya bisa berpikir lagi. Masalah baru muncul ketika satu berubah menjadi tujuh, dan hari sudah sore.') },
      { id: 'pasangan', title: 'Lihat siapa yang duduk di sebelahmu', body:
        p('Kecenderungan ini lebih mudah diseimbangkan berdua. Tim yang isinya pencoret semua akan terlihat hebat sampai pekan terakhir. Tim yang isinya penjelajah semua akan menemukan segalanya dan lupa merilis. Kalau kamu tahu kecenderungan rekanmu, kamu bisa membagi pekerjaan dengan sengaja.',
          'Bicarakan tanpa memberi cap. “Aku biasanya lari ke yang gampang dulu, tolong tarik aku ke bagian pembayaran, ya” adalah permintaan yang mudah dipenuhi. Kalimat yang sama terdengar lain sekali kalau kamu yang menuduhkannya kepada orang lain.') },
      { id: 'langkah', title: 'Besok pagi', body:
        p('Sebelum menutup hari ini, tulis satu pekerjaan yang paling ingin kamu hindari. Taruh di baris pertama daftar besok, beserta satu tindakan kecil yang bisa selesai dalam tiga puluh menit: menelepon, membuka kodenya, mengirim satu pertanyaan.',
          'Tiga puluh menit jarang menyelesaikannya, dan itu tidak apa-apa. Sesudahnya kamu boleh mencoret hal-hal mudah dengan hati ringan. Perhatikan satu hal saja menjelang sore: apakah pekerjaan yang kamu hindari itu masih semenakutkan tadi malam?') },
    ],
  },
];
