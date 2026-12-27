import { p, ul, ol, b, table, vs, story, checks, chat, quote, cycle, fig, node, arr, row, dots, halve, hub } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w40-19-minta-contoh-dulu',
    title: 'Jangan Bawa Definisi, Bawa Satu Pertanyaan',
    excerpt: 'Menyodorkan definisi membuat orang mengangguk lagi. Meminta setiap orang menceritakan apa yang terlihat membuat perbedaannya tergeletak di atas meja.',
    tags: ['Fasilitasi', 'Kesepakatan'],
    lead: 'Setelah tahu timmu memakai satu kata untuk beberapa keadaan, naluri pertama adalah menulis definisi yang rapi. Tahan dulu. Definisi yang rapi punya peluang besar disambut dengan anggukan yang sama.',
    sections: [
      { id: 'salah', title: 'Pertanyaan yang selalu dijawab ya', body:
        p('Selama ini kesepakatan biasanya ditutup dengan “sudah sepakat, ya?” Pertanyaan itu sopan dan cepat. Sayangnya, setiap orang bisa menjawab “ya” dengan jujur, sebab ia memang setuju dengan gambar di kepalanya.',
          'Definisi mengalami nasib serupa. Katakan kamu menulis di papan: “Selesai artinya pekerjaan telah memenuhi semua kebutuhan.” Tidak ada yang akan membantah. Kalimat itu hanya memindahkan kabutnya dari kata “selesai” ke kata “memenuhi” dan “kebutuhan”.',
          'Yang kamu perlukan adalah pertanyaan yang tidak bisa dijawab tanpa mengeluarkan gambarnya.') +
        p('Begitu juga dengan “ada yang belum jelas?” Orang yang gambarnya keliru tidak merasa ada yang belum jelas. Ia akan diam, dan diamnya kamu baca sebagai tanda beres.') },
      { id: 'tanya', title: 'Satu permintaan yang membuka semuanya', body:
        p('Bayangkan tim kecil yang membuat aplikasi untuk peminjaman alat pertanian di sebuah desa. Kartu yang dibahas: tombol perpanjang sewa traktor. Alih-alih menjelaskan, kamu meminta sesuatu.') +
        quote('“Anggap kartu ini sudah selesai. Coba masing-masing ceritakan satu hal yang bisa kita lihat saat itu juga.”') +
        chat('Tiga jawaban untuk satu kartu', 'Tidak ada yang salah. Ketiganya terjadi pada hari yang berbeda.',
          { who: 'Produk', text: 'Petani di sawah memperpanjang lewat ponsel, pengurus langsung tahu traktornya belum kembali.' },
          { who: 'Penguji', text: 'Daftar ujiku tercentang semua, termasuk perpanjangan saat sinyalnya putus.' },
          { who: 'Kamu', text: 'Kodenya sudah masuk cabang utama dan tidak ada tes yang merah.', me: true }) +
        p('Ruangan biasanya hening sebentar setelah jawaban ketiga. Keheningan itu berisi. Setiap orang sedang membandingkan gambarnya dengan dua gambar lain yang baru saja ia dengar.') },
      { id: 'jalan', title: 'Mengapa permintaan ini bekerja', body:
        p('Kata “lihat” memaksa orang meninggalkan penilaian. Kamu tidak bisa melihat “memenuhi kebutuhan”. Kamu bisa melihat petani, layar ponsel, dan daftar yang tercentang. Begitu orang harus menyebut benda, perbedaan yang tadinya halus menjadi kasar dan mudah ditunjuk.',
          'Kata “saat itu juga” menambahkan waktu. Tanpa itu, orang produk bisa bercerita tentang petani yang senang dan semua orang akan setuju bahwa memang itu tujuannya. Dengan tambahan waktu, muncul pertanyaan yang lebih tajam: apakah petani itu sudah ada di sawah ketika kodemu baru digabungkan?',
          'Kata “satu hal” menjaga jawabannya tetap pendek. Orang tidak merasa sedang diuji, dan putarannya selesai sebelum kopi dingin.') +
        p('Kamu bisa menguji kekuatan ketiganya dengan menghilangkannya satu per satu. Tanpa “lihat”, kamu akan menerima harapan. Tanpa “saat itu juga”, kamu menerima tujuan jangka panjang. Tanpa “satu hal”, kamu menerima ceramah, dan orang ketiga sudah lupa apa kata orang pertama.') },
      { id: 'temuan', title: 'Yang ikut terungkap', body:
        p('Sering kali permintaan contoh membawa bonus. Dalam cerita traktor tadi, penguji mungkin berkata, “Jadi waktu kamu bilang selesai, itu tanda aku boleh mulai? Kukira itu tanda aku sudah terlambat.” Selama ini ia bekerja terburu-buru setiap kali mendengar kata itu, dan kamu tidak pernah tahu.',
          'Temuan seperti ini tidak akan keluar dari definisi, sebab ia menyangkut apa yang dirasakan dan dilakukan orang sesudah mendengar sebuah kata. Beri tempat untuknya. Kalau ada yang berkata “oh, pantas”, berhentilah dan tanyakan lanjutannya.') +
        table(['Yang terdengar', 'Yang layak ditanyakan'],
          ['“Oh, pantas…”', 'Pantas apa? Kejadian mana yang kamu ingat?'],
          ['“Kukira itu tandanya…”', 'Selama ini apa yang kamu lakukan sesudahnya?'],
          ['“Lho, bukannya…”', 'Bagaimana gambarnya menurutmu?']) },
      { id: 'pilih', title: 'Dari tiga gambar ke satu pilihan', body:
        p('Setelah tiga gambar tergeletak, jangan buru-buru memutuskan mana yang benar. Urutkan menurut waktu: kode masuk, daftar tercentang, petani memakainya. Lalu tanyakan untuk kartu ini saja, “Kalau besok ada yang bertanya sudah selesai atau belum, titik mana yang kita pakai?”',
          'Pilihannya boleh berbeda untuk kartu lain. Perubahan yang hanya dilihat pengurus koperasi mungkin cukup sampai daftar uji. Perubahan yang akan diumumkan di balai desa harus menunggu petani bisa memakainya.',
          'Kalau tidak tercapai satu pilihan, sebutkan saja ketiga titiknya dengan nama yang berbeda. Ketidaksepakatan yang terlihat jauh lebih mudah dikelola daripada kesepakatan yang semu.') +
        p('Tulis pilihannya di kartu itu juga, dengan kata-kata orang yang mengucapkannya. “Selesai kalau petani bisa memperpanjang dari ponselnya” lebih mudah diingat daripada nomor tahap. Orang yang tidak hadir pun bisa langsung membayangkannya tanpa bertanya apa yang tadi dibahas.') },
      { id: 'batas', title: 'Jangan dipakai untuk semua hal', body:
        p('Meminta contoh pada setiap kartu akan membuat rapatmu panjang dan orang mulai menjawab asal. Pakai untuk pekerjaan yang melibatkan lebih dari satu peran, menyentuh orang luar, atau pernah menimbulkan “lho, kukira”.',
          'Perhatikan juga nadanya. Pertanyaan ini mudah berubah menjadi kuis kalau kamu sudah menyimpan jawaban yang kamu anggap benar. Ikutlah menjawab, dan akui kalau jawabanmu ternyata yang paling jauh dari pelanggan. Sesudah itu orang lain akan lebih berani menyebut gambar mereka apa adanya.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w40-20-semua-menoleh-ke-arahmu',
    title: 'Semua Orang Menoleh, Menunggu Jawabanmu',
    excerpt: 'Kamu yang mengajukan pertanyaan, dua orang sudah menjawab, dan sekarang giliranmu. Tiba-tiba jawabanmu terdengar jauh lebih awal dari jawaban mereka.',
    tags: ['Rapat', 'Fasilitasi'],
    lead: 'Pertanyaannya darimu sendiri: apa yang terlihat saat fitur ini selesai? Kamu mengira sedang membantu orang lain memperjelas pikirannya. Lalu dua kepala menoleh ke arahmu.',
    sections: [
      { id: 'detik', title: 'Beberapa detik yang panjang', body:
        p('Misalkan kalian sedang membahas fitur tukar jadwal untuk aplikasi perawat. Orang yang mengurus kebutuhan rumah sakit membayangkan dua perawat bertukar jaga lewat ponsel, lalu kepala ruangan melihat namanya sudah berganti. Penguji membayangkan daftar uji yang penuh centang, termasuk kasus dua orang menukar jadwal yang sama.',
          'Giliranmu. Di kepalamu ada kalimat “kodenya sudah digabungkan”, dan baru sekarang kalimat itu terdengar aneh. Tidak ada perawat di dalamnya. Tidak ada jadwal. Hanya ada kamu dan layarmu, beberapa hari sebelum adegan yang mereka ceritakan.') +
        fig('Tiga jawaban di garis waktu', 'Jawabanmu berdiri paling kiri. Selama ini tidak ada yang melihatnya.',
          row(node('Jawabanmu', 'Kode digabungkan', true), arr('beberapa hari'), node('Penguji', 'Daftar tercentang'), arr('beberapa hari'), node('Pendamping', 'Perawat bertukar jaga'))) +
        p('Selama ini kamu mungkin mengucapkan kalimat itu puluhan kali dalam laporan harian. Baru setelah dua cerita lain diletakkan di sebelahnya, kamu bisa mendengar apa yang tidak ada di dalamnya.') },
      { id: 'terjadi', title: 'Apa yang sedang terjadi', body:
        p('Kamu baru melihat jarak antara kalimatmu dan telinga orang lain. Jarak itu sudah ada sejak lama, tetapi baru kali ini ketiga ujungnya diucapkan dalam satu menit.',
          'Rasa malu yang muncul wajar saja. Ia datang karena kamu mengira posisimu adalah penanya, orang yang sudah tahu. Ternyata pertanyaanmu cukup baik untuk mengenai dirimu juga. Itu tanda pertanyaannya bekerja.',
          'Yang paling menentukan adalah beberapa detik berikutnya. Kalau kamu mengubah jawabanmu supaya mirip dengan mereka, gambar yang sebenarnya kembali bersembunyi. Ruangan akan merasa sepaham, dan besok pagi kamu tetap memakai arti yang lama.') },
      { id: 'isyarat', title: 'Isyarat bahwa kamu hendak menyesuaikan', body:
        ul('Kamu ingin memulai dengan “ya sama sih, intinya…”.',
          'Kamu menyebut hal yang seharusnya terjadi, padahal yang ditanya adalah hal yang biasa kamu sebut selesai.',
          'Kamu menambahkan “tentu saja setelah diuji” yang tidak pernah kamu ucapkan pada laporan-laporan sebelumnya.',
          'Kamu tergoda melempar giliran kepada orang lain lagi.') +
        p('Dorongan itu manusiawi. Hampir tidak ada orang yang suka menjadi yang paling berbeda di dalam ruangan, terlebih saat ia yang memulai pembicaraannya.') +
        p('Kalau kamu menangkap salah satunya, tarik napas dan ingat pertanyaan yang kamu ajukan sendiri. Yang diminta adalah hal yang terlihat ketika kamu biasa menyebut pekerjaanmu selesai. Jawabannya tidak perlu bagus. Ia perlu benar, supaya orang lain bisa menempatkan diri terhadapnya.') },
      { id: 'jawab', title: 'Jawab apa adanya', body:
        p('Ucapkan jawaban yang sebenarnya, lalu sebutkan jaraknya. Dua kalimat sudah cukup, dan sedikit tawa boleh ikut.') +
        chat('Jawaban yang membuka jalan', 'Mengakui jarak dulu, membahas solusinya belakangan.',
          { who: 'Kamu', text: 'Kalau aku, kodenya sudah digabungkan. Dan baru kusadari itu beberapa hari sebelum cerita kalian.', me: true },
          { who: 'Penguji', text: 'Berarti waktu kamu bilang selesai, aku sebetulnya baru boleh mulai?' },
          { who: 'Kamu', text: 'Iya. Selama ini kamu menangkapnya bagaimana?', me: true }) +
        p('Pertanyaan balik di ujung itu penting. Ia mengalihkan perhatian dari siapa yang keliru ke apa yang terjadi selama ini. Penguji mungkin bercerita bahwa ia sering merasa dikejar, dan cerita itu lebih berguna bagi tim daripada permintaan maafmu.') },
      { id: 'menit', title: 'Sepuluh menit sesudahnya', body:
        ol(`${b('Diam sebentar.')} Biarkan orang mencerna ketiga jawaban. Lima detik terasa lama bagimu dan biasa saja bagi mereka.`,
          `${b('Tulis ketiganya di tempat yang terlihat.')} Pakai kata-kata mereka, tanpa merapikannya.`,
          `${b('Urutkan menurut waktu.')} Garis sederhana di papan sudah memadai.`,
          `${b('Tanyakan satu akibat.')} “Kapan terakhir kali jarak ini merepotkan kita?”`,
          `${b('Pilih titik untuk fitur ini saja.')} Tukar jadwal menyangkut siapa yang berjaga malam, jadi masuk akal kalau kabar ke rumah sakit menunggu titik paling kanan.`) +
        p('Sesudah itu lanjutkan rapatnya. Kamu tidak perlu menyelesaikan seluruh persoalan bahasa tim hari itu. Satu fitur dengan satu titik yang jelas sudah merupakan kemajuan yang bisa dirasakan semua orang.') },
      { id: 'lain', title: 'Kalau suasananya berbeda', body:
        p('Kadang jawaban pertama datang dari atasan, lalu semua orang mengulang jawaban itu dengan kata yang sedikit lain. Kalau itu terjadi, jangan mengejar di tempat. Besoknya tanyakan satu per satu, atau pada kesempatan berikutnya minta semua orang menulis lebih dulu.',
          'Kadang juga ada yang menanggapi dengan bercanda, “Masa gitu aja dibahas.” Terima candaannya dan tunjuk garis waktu di papan. Jarak beberapa hari antara kotak paling kiri dan paling kanan biasanya menjawab sendiri, tanpa kamu perlu membela pertanyaanmu.') +
        p('Dan kalau ternyata jawabanmu sama persis dengan mereka, nikmati saja. Kalian baru menghabiskan dua menit untuk memastikan sesuatu yang sebelumnya hanya kalian harapkan. Pakai pertanyaan yang sama untuk fitur berikutnya yang melibatkan orang baru, karena kesamaan hari ini belum tentu berlaku bagi orang yang belum pernah ikut menjawab.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w40-21-contoh-lebih-jujur',
    title: 'Contoh Lebih Jujur daripada Definisi',
    excerpt: 'Definisi mudah disetujui karena licin. Contoh berisi orang, benda, dan waktu, sehingga perbedaan pendapat tidak punya tempat untuk bersembunyi.',
    tags: ['Berpikir jernih', 'Kesepakatan'],
    lead: 'Mintalah dua orang mendefinisikan “kopi yang enak”, dan mereka akan saling mengangguk. Mintalah keduanya memesan, lalu lihat apa yang datang ke meja.',
    sections: [
      { id: 'beda', title: 'Dua jenis jawaban', body:
        p('Definisi menjawab “apa artinya”. Contoh menjawab “seperti apa rupanya”. Pertanyaannya mirip, dan jenis bahan yang kamu terima sangat berbeda.') +
        vs('Pertanyaan yang sama, dua macam isi', 'Definisi', 'Contoh',
          ['Kamar yang bersih adalah kamar yang rapi dan nyaman', 'Lantai disapu, seprai diganti, tempat sampah kosong'],
          ['Balasan yang cepat adalah balasan yang tepat waktu', 'Pesan jam 9 dijawab sebelum makan siang'],
          ['Anak yang siap sekolah adalah anak yang mandiri', 'Ia bisa membuka kotak bekalnya sendiri']) +
        p('Kolom kiri terdengar lebih lengkap dan lebih resmi. Kolom kanan terdengar sepele. Namun hanya kolom kanan yang bisa kamu periksa dengan mata, dan hanya kolom kanan yang bisa dibantah dengan tepat: “Seprainya diganti setiap hari? Bukannya setiap ganti tamu?”') },
      { id: 'sebab', title: 'Mengapa contoh sulit menyembunyikan perbedaan', body:
        p('Definisi disusun dari kata umum lain. “Rapi” menjelaskan “bersih”, lalu “rapi” sendiri perlu penjelasan. Kamu bisa berputar lama di lingkaran itu tanpa pernah menyentuh lantainya.',
          `Contoh memutus lingkaran tersebut karena ${b('ia harus terjadi pada seseorang, dengan benda tertentu, pada waktu tertentu.')} Tiga hal itu bisa dibandingkan satu per satu. Kalau orangmu petugas kebersihan dan orangku tamu yang baru masuk, perbedaannya langsung kelihatan.`,
          'Ada alasan kedua yang lebih halus. Saat mendefinisikan, orang cenderung menyebut apa yang ideal. Saat menceritakan, orang cenderung menyebut apa yang pernah ia lihat. Yang kedua lebih dekat dengan apa yang nanti akan ia lakukan.') },
      { id: 'lain', title: 'Bidang lain sudah lama memakainya', body:
        p('Penjahit tidak meminta pelanggan mendefinisikan “longgar”. Ia menyodorkan pita ukur, atau menyuruh pelanggan mencoba baju yang sudah ada lalu bertanya, “Mau selonggar ini?” Tukang cat memberi kartu warna, sebab “krem yang hangat” bisa berarti sepuluh kaleng yang berbeda.',
          'Guru yang memberi tugas karangan sering menemukan hal yang sama. Kriteria “gunakan bahasa yang menarik” dibaca murid sebagai banyak kata sifat. Setelah guru menunjukkan dua paragraf dan bertanya mana yang lebih menarik dan mengapa, pekerjaan mereka berubah.',
          'Dalam pembuatan perangkat lunak, tulisan kebutuhan yang disertai contoh masukan dan hasilnya juga cenderung lebih mudah diuji. “Diskon dihitung dengan benar” sulit diperiksa. “Belanja seratus ribu dengan diskon sepuluh persen menjadi sembilan puluh ribu” bisa diperiksa siapa saja.') +
        p('Yang menarik, contoh hitungan tadi langsung mengundang pertanyaan lanjutan. Bagaimana kalau ongkos kirimnya ikut dihitung? Definisi “dengan benar” tidak pernah memancing pertanyaan itu.') },
      { id: 'baik', title: 'Contoh yang baik punya pinggiran', body:
        p('Satu contoh yang mulus belum cukup. Kalau kamu hanya bertanya tentang keadaan biasa, dua orang bisa menyebut contoh yang sama dan tetap berbeda pendapat di pinggirannya.') +
        hub('Menggali dari satu contoh', 'Ajukan dua atau tiga saja. Pilih yang paling mungkin menimbulkan beda pendapat.', 'Contoh biasa', 'Kamar dibersihkan setelah tamu pulang',
          ['Hampir masuk', 'Tamu pulang jam 1, tamu baru jam 2.'],
          ['Hampir tidak', 'Tamu masih ada, kopernya di dalam.'],
          ['Kebalikannya', 'Kamar seperti apa yang pasti belum bersih?'],
          ['Pelakunya', 'Siapa yang memutuskan sudah bersih?']) +
        p('Pertanyaan “kebalikannya” sering paling manjur. Orang mungkin ragu menyebut batas yang bagus, tetapi hampir selalu bisa menyebut keadaan yang tidak bisa ia terima.') },
      { id: 'batas', title: 'Di mana contoh mulai menipu', body:
        p('Contoh juga punya kelemahan. Orang bisa menganggap contohnya sebagai seluruh aturan. Kalau kamu hanya menyebut lantai, seprai, dan tempat sampah, cermin yang buram mungkin dibiarkan karena “tidak ada di daftar”.',
          'Contoh yang terlalu khusus pun bisa menggiring. Setelah mendengar cerita tentang satu tamu yang rewel, tim menyusun aturan untuk tamu itu, padahal tamu lain tidak pernah mengeluhkan hal yang sama.',
          'Karena itu definisi tetap punya tempat, yaitu setelah beberapa contoh terkumpul. Ia merangkum pola yang sudah kalian lihat bersama. Urutannya yang menentukan. Definisi yang datang lebih dulu mengundang anggukan, sedangkan definisi yang datang belakangan bisa diuji pada contoh yang sudah ada di meja.') },
      { id: 'pakai', title: 'Kalimat yang bisa langsung dipakai', body:
        p('Kamu tidak perlu menyebut kata “contoh” supaya orang memberikannya. Cobalah salah satu dari ini saat mendengar kata yang licin.') +
        ul('“Terakhir kali itu terjadi, bagaimana kejadiannya?”',
          '“Kalau sudah begitu, apa yang bisa kufoto?”',
          '“Yang seperti apa yang menurutmu belum masuk?”') +
        p('Pertanyaan foto paling cocok untuk orang yang suka bicara dalam istilah besar. Pelayanan prima tidak bisa difoto. Seorang ibu yang sudah duduk dan memegang nomor antrean bisa, dan dari foto itulah pembicaraan yang sebenarnya dimulai.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w40-22-sudah-kutanya-katanya-paham',
    title: 'Mitos: Sudah Kutanya, Katanya Paham',
    excerpt: '“Paham, ya?” hampir selalu dijawab “paham”, baik oleh yang mengerti maupun yang sungkan. Pertanyaan yang harus diisi memberi keterangan lebih banyak.',
    tags: ['Bertanya', 'Komunikasi tim'],
    lead: 'Kamu sudah melakukan hal yang benar: bertanya. Orangnya sudah menjawab: paham. Kalau besok hasilnya melenceng, rasanya kamu sudah punya bukti bahwa kesalahannya di pihak sana.',
    sections: [
      { id: 'rasa', title: 'Mengapa jawabannya terasa seperti bukti', body:
        p('Bertanya terasa seperti memeriksa. Setelah melakukannya, kamu merasa sudah memenuhi kewajiban, dan tanggung jawab seolah berpindah ke orang yang menjawab. Di banyak tempat kerja, “kan sudah kutanya” memang diterima sebagai pembelaan yang sah.',
          'Jawaban “paham” juga enak didengar oleh kedua pihak. Yang bertanya boleh lanjut, yang menjawab boleh pergi. Karena enak, jarang ada yang memeriksa seberapa banyak isi di dalamnya.') +
        p('Mitos ini juga dipelihara oleh pengalaman yang tampak mendukungnya. Sebagian besar orang yang berkata paham memang akhirnya mengerjakan dengan benar, karena tugasnya mudah atau mereka bertanya kepada orang lain belakangan. Kamu mencatatnya sebagai bukti bahwa pertanyaanmu bekerja, padahal hasilnya mungkin akan sama tanpa pertanyaan itu.') },
      { id: 'tiga', title: 'Tiga orang di balik satu jawaban', body:
        p('Seorang pengurus koperasi menjelaskan cara mengisi formulir pinjaman kepada tiga anggota baru, lalu bertanya, “Paham, ya?” Ketiganya menjawab “paham”.') +
        table(['Yang terjadi di kepalanya', 'Yang terdengar'],
          ['Benar-benar mengerti langkahnya', '“Paham.”'],
          ['Merasa mengerti, padahal keliru di satu bagian', '“Paham.”'],
          ['Bingung, tetapi sungkan karena yang lain diam', '“Paham.”'],
          ['Ingin cepat pulang', '“Paham.”']) +
        p('Empat keadaan menghasilkan satu bunyi. Kalau kamu hanya memegang bunyinya, kamu tidak punya cara untuk tahu sedang berhadapan dengan yang mana. Baris kedua paling sulit, sebab orangnya sendiri tidak tahu bahwa ada yang keliru. Ia tidak menyembunyikan apa pun darimu.') },
      { id: 'harga', title: 'Akibat memegang jawaban kosong', body:
        p('Formulir yang salah isi baru ketahuan seminggu kemudian. Anggota harus datang lagi, pengurus mengulang penjelasan yang sama, dan pencairan pinjamannya mundur. Yang terasa ganjil, pengurus dan anggota sama-sama merasa sudah melakukan bagiannya.',
          'Ada akibat lain bagi orang yang sungkan tadi. Setelah telanjur berkata paham, ia makin sulit bertanya. Pertanyaan yang wajar pada menit pertama akan terdengar memalukan pada hari ketiga, karena ia harus lebih dulu mengakui bahwa jawabannya kemarin tidak benar.') +
        p('Kamu sendiri juga kehilangan sesuatu, yaitu kabar tentang penjelasanmu. Kalau tiga dari sepuluh anggota salah mengisi bagian yang sama, besar kemungkinan penjelasan atau formulirnya yang membingungkan. Selama jawabannya selalu “paham”, pola itu tidak akan pernah sampai ke mejamu.') },
      { id: 'isi', title: 'Tanyakan sesuatu yang harus diisi', body:
        p('Jalan keluarnya adalah mengganti bentuk pertanyaannya. Pertanyaan ya atau tidak meminta persetujuan. Pertanyaan isian meminta orang menunjukkan gambarnya.') +
        vs('Mengubah bentuk pertanyaan', 'Ya atau tidak', 'Harus diisi',
          ['“Paham, ya?”', '“Nanti di rumah, bagian mana yang diisi dulu?”'],
          ['“Sudah jelas?”', '“Dokumen apa yang akan Bapak bawa besok?”'],
          ['“Bisa, kan?”', '“Kira-kira bagian mana yang paling lama?”'],
          ['“Ada pertanyaan?”', '“Apa yang paling mungkin membuat orang salah isi?”']) +
        p('Pertanyaan terakhir punya kelebihan bagi orang yang sungkan. Ia boleh membicarakan “orang” yang salah isi, tanpa harus mengaku bahwa orang itu dirinya.') +
        p('Pilih satu saja, yang jawabannya paling menentukan hasil. Mengajukan keempatnya sekaligus akan terasa seperti pemeriksaan. Untuk formulir pinjaman, bagian yang paling sering salah diisi adalah tempat terbaik untuk menaruh pertanyaanmu, sebab di sanalah jawaban yang keliru paling merugikan orangnya.') },
      { id: 'kuis', title: 'Supaya tidak terdengar seperti ujian', body:
        p('Pertanyaan isian bisa membuat orang tegang kalau disampaikan dengan nada guru yang sedang mengetes. Taruh bebannya di pihakmu: “Aku mau memastikan penjelasanku tidak ada yang terlewat. Boleh ceritakan nanti mulainya dari mana?” Kalimat ini jujur, sebab yang sedang diperiksa memang penjelasanmu.',
          'Kalau jawabannya keliru, betulkan bagian penjelasannya. “Oh, itu tadi memang belum kusebut” hampir selalu ada benarnya. Sesudah itu minta sekali lagi untuk bagian yang keliru saja, tanpa mengulang semuanya dari awal.',
          'Tenaga kesehatan mengenal cara ini sebagai teknik mengajar balik: pasien diminta menjelaskan kembali petunjuknya dengan kata sendiri, dan yang dinilai adalah kejelasan petunjuknya.') },
      { id: 'benar', title: 'Kapan “paham” sudah cukup', body:
        p('Di antara orang yang terbiasa saling membantah, jawaban “paham” punya nilai lebih tinggi. Kalau rekanmu biasa berkata “belum, ulang bagian kedua”, maka kata “paham” darinya benar-benar memuat pilihan. Ukurannya sederhana: pernahkah orang ini menjawab “belum”? Kalau tidak pernah, jawaban “paham” darinya belum banyak memberi tahu.',
          'Untuk hal yang langsung terlihat hasilnya, kamu juga tidak perlu bertanya lebih jauh. Orang yang diminta mematikan lampu akan segera memperlihatkan apakah ia paham.',
          'Selebihnya, simpan satu pertanyaan isian di kantongmu. Untuk formulir pinjaman, cukup “besok yang dibawa apa saja?” Satu jawaban dari pertanyaan itu lebih banyak bercerita daripada tiga kali “paham”.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w40-23-tiga-menit-menyamakan-gambar',
    title: 'Tiga Menit Menulis Diam-diam untuk Menyamakan Gambar',
    excerpt: 'Setiap orang menulis dulu, baru dibacakan, diurutkan, dan dipilih. Panduan lengkap dengan contoh hasil, kalimat pembuka, dan jebakan yang sering muncul.',
    tags: ['Fasilitasi', 'Rapat'],
    lead: 'Alatnya cuma kertas kecil dan pengatur waktu. Hasilnya, kamu tahu apa yang dibayangkan setiap orang tentang satu pekerjaan sebelum pekerjaan itu telanjur berjalan ke arah yang berbeda.',
    sections: [
      { id: 'mengapa', title: 'Mengapa menulis lebih dulu', body:
        p('Kalau kamu bertanya lisan, orang pertama yang menjawab akan mewarnai semua jawaban sesudahnya. Orang kedua menyesuaikan sedikit, orang ketiga berkata “sama”. Pengaruhnya makin besar kalau orang pertama adalah atasan atau yang paling senior.',
          'Menulis secara bersamaan memutus rantai itu. Setiap jawaban sudah jadi sebelum siapa pun mendengar jawaban orang lain. Orang yang pendiam pun mendapat ruang yang sama besarnya dengan orang yang cepat bicara.') +
        p('Ada manfaat kedua yang baru terasa setelah mencobanya. Menulis memaksa orang memilih kata. Bayangan yang samar terasa utuh selama ia tinggal di kepala, dan mendadak berlubang ketika harus menjadi satu kalimat. Sebagian peserta akan menemukan keraguannya sendiri sebelum mendengar tulisan siapa pun.') },
      { id: 'contoh', title: 'Contoh pekerjaan: papan jadwal imunisasi', body:
        p('Kita pakai satu pekerjaan dari awal sampai akhir. Sebuah puskesmas ingin menampilkan jadwal imunisasi di aplikasinya. Yang hadir empat orang: pengembang, penguji, bidan koordinator, dan pengurus produk. Pekerjaannya tampak sederhana dan semua sudah siap berkata sepakat.') +
        p('Kamu membagikan kertas kecil dan membacakan kalimat pembukanya:') +
        quote('“Anggap jadwal imunisasi ini selesai. Lengkapi kalimat ini, satu menit, tanpa bicara: Saat ini selesai, aku bisa melihat…”') +
        p('Kalau ada yang bertanya “melihat apa maksudnya?”, jawab dengan “apa saja yang bisa ditunjuk atau difoto”. Jangan memberi contoh untuk pekerjaan ini, karena contohmu akan muncul lagi di kertas orang lain.') },
      { id: 'putar', title: 'Langkah demi langkah', body:
        cycle('Satu putaran, sekitar tiga menit', 'Kalau pesertanya lebih dari enam, tambahkan satu atau dua menit.', '3 menit',
          ['Tulis.', 'Satu menit, semua diam, termasuk kamu.'],
          ['Bacakan.', 'Satu per satu, apa adanya, tanpa komentar.'],
          ['Urutkan.', 'Dari yang paling awal terjadi ke yang paling akhir.'],
          ['Sepakati.', 'Pilih jawaban mana yang dipakai untuk pekerjaan ini.']) +
        p('Pada langkah kedua, mulailah dari orang yang paling jarang berbicara dan akhiri dengan yang paling senior. Larangan berkomentar berlaku untuk semua. “Oh, menarik” pun sebaiknya ditahan, karena orang berikutnya akan ingin terdengar sama menariknya.') +
        p('Pada langkah ketiga, letakkan kertasnya di meja atau di papan dan biarkan semua orang menggesernya. Kalau dua kertas terjadi pada saat yang sama, tumpuk saja. Kegiatan menggeser ini membuat perbedaan terasa sebagai urutan, sehingga tidak ada orang yang merasa jawabannya kalah.') },
      { id: 'hasil', title: 'Hasil dan cara membacanya', body:
        p('Inilah yang mungkin tertulis di keempat kertas, setelah diurutkan.') +
        table(['Urutan', 'Tulisan di kertas', 'Dari'],
          ['1', 'Halaman jadwal tampil di ponsel ujiku', 'Pengembang'],
          ['2', 'Jadwal tetap benar saat bulan berganti', 'Penguji'],
          ['3', 'Menu jadwal ada di aplikasi warga', 'Pengurus produk'],
          ['4', 'Ibu datang di hari yang benar tanpa menelepon', 'Bidan']) +
        p('Kertas keempat membuka hal baru. Bidan bertanya, siapa yang mengubah jadwal kalau vaksinnya terlambat datang? Tidak seorang pun memikirkan halaman pengubahnya. Tanpa latihan ini, pertanyaan tersebut mungkin baru muncul setelah ibu-ibu datang pada hari yang salah.',
          'Kelompok itu lalu memilih kertas ketiga sebagai arti selesai untuk pekerjaan ini, dan mencatat kertas keempat sebagai cara menilai hasilnya sebulan kemudian. Pertanyaan bidan menjadi pekerjaan tambahan yang diketahui sejak awal.') },
      { id: 'jebakan', title: 'Kalau jalannya tidak mulus', body:
        ul(`${b('Isinya penilaian semua.')} Muncul tulisan seperti “sudah berjalan baik”. Minta orangnya menambahkan, “dan kelihatannya dari…”.`,
          `${b('Semua kertas sama persis.')} Bagus, kalian memang sepaham. Ucapkan terima kasih dan lanjutkan rapatnya.`,
          `${b('Ada yang tidak mau menulis.')} Biarkan ia menjawab lisan, tetapi pada giliran pertama supaya tidak terbawa jawaban lain.`,
          `${b('Muncul perdebatan saat dibacakan.')} Hentikan dengan ramah: “Kita urutkan dulu, debatnya setelah semua terbaca.”`) +
        p('Untuk rapat jarak jauh, minta semua orang mengetik jawabannya di kolom obrolan tanpa menekan kirim. Setelah satu menit, beri aba-aba supaya semuanya mengirim bersamaan.') +
        p('Jebakan yang paling halus datang dari kamu sendiri, yaitu memilihkan jawaban di langkah terakhir. Kalau kamu sudah tahu titik mana yang ingin dipakai, katakan sebagai usul dan tanyakan siapa yang akan kesulitan dengan titik itu. Orang yang mengangkat tangan di sini sedang menghemat waktu kalian semua.') },
      { id: 'cek', title: 'Lembar siap pakai', body:
        checks('Sebelum dan sesudah tiga menit itu',
          'Aku memilih satu pekerjaan saja.',
          'Kalimat pembukanya kubacakan persis.',
          'Aku ikut menulis dan tidak membocorkan jawabanku.',
          'Yang paling senior membaca paling akhir.',
          'Jawabannya diurutkan sebelum diperdebatkan.',
          'Titik yang dipilih ditulis di kartu pekerjaannya.') +
        p('Lakukan saat pekerjaan akan dimulai, karena di situ perubahan masih murah. Untuk pekerjaan yang hanya dikerjakan dan dinikmati satu orang, latihan ini tidak diperlukan. Begitu ada dua peran yang terlibat, tiga menitnya biasanya sepadan.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w40-24-pertanyaan-yang-membuka',
    title: 'Pertanyaan Sederhana yang Membuat Ruangan Terdiam',
    excerpt: 'Kadang satu pertanyaan polos membuat semua orang sadar bahwa mereka membicarakan hal berbeda. Kenali pertanyaan itu dan alasan kamu sering menahannya.',
    tags: ['Refleksi', 'Bertanya'],
    lead: 'Pembahasan sudah berjalan dua puluh menit. Lalu seseorang bertanya, “Contohnya seperti apa?” Ruangan hening, dan yang barusan terdengar jelas mendadak tidak ada yang bisa menjelaskan.',
    sections: [
      { id: 'ingat', title: 'Cari saat hening itu', body:
        p('Ingatlah satu rapat, obrolan, atau bahkan musyawarah keluarga ketika satu pertanyaan mengubah arah pembicaraan. Catat bunyi pertanyaannya sedekat mungkin dengan aslinya, siapa yang mengajukannya, dan apa yang terjadi dalam satu menit sesudahnya.',
          'Besar kemungkinan pertanyaannya pendek dan terdengar biasa. Mungkin yang mengajukannya anak magang, tamu, atau orang dari bagian lain. Perhatikan hal itu. Orang yang paling jauh dari pembahasan sering paling mudah melihat bagian yang belum terisi, karena ia tidak punya tebakan otomatis untuk menutupinya.') +
        p('Kalau tidak ada yang teringat, pakai kebalikannya. Ingat satu pembahasan panjang yang ternyata berujung pada hasil yang salah, lalu bayangkan pertanyaan apa yang seandainya diajukan akan menghentikannya di menit kelima.') },
      { id: 'macam', title: 'Apa yang sebenarnya dibuka', body:
        p('Tiga pertanyaan di bawah sering muncul dalam cerita semacam ini. Masing-masing membuka bagian yang berbeda. Cocokkan dengan pertanyaan yang kamu ingat.') +
        table(['Pertanyaan', 'Yang dipaksa keluar', 'Cocok saat'],
          ['“Contohnya seperti apa?”', 'Kejadian nyata', 'Semua bicara dengan istilah'],
          ['“Siapa yang memakainya pertama kali?”', 'Orang dan urutan', 'Penggunanya “semua orang”'],
          ['“Kalau gagal, yang terlihat apa?”', 'Batas dan akibat', 'Semua hanya membahas keadaan lancar']) +
        p('Pertanyaan ketiga paling jarang diajukan, sebab terdengar pesimis. Untuk panitia wisata sekolah, misalnya, ia berbunyi: “Kalau busnya terlambat, orang tua tahunya dari mana?” Dalam satu kalimat, seluruh urusan kabar yang belum dipikirkan muncul ke permukaan.') +
        p('Mungkin pertanyaan yang kamu ingat tidak cocok dengan satu baris pun. Tambahkan saja baris baru untuk dirimu sendiri: apa bunyinya, dan apa yang dipaksa keluar olehnya. Lama-lama kamu akan punya kumpulan kecil yang sesuai dengan cara bicara di tempatmu.') },
      { id: 'tahan', title: 'Pertanyaan yang pernah kamu tahan', body:
        p('Sekarang bagian yang lebih jujur. Ingat satu pertanyaan yang tidak jadi kamu ajukan, lalu belakangan ternyata penting. Apa yang menahanmu?') +
        ul(`${b('Takut terdengar bodoh.')} Kamu mengira semua orang sudah tahu. Kemungkinan ada dua atau tiga orang lain yang memikirkan hal yang sama dan menunggu seseorang memulai.`,
          `${b('Takut memperlambat.')} Rapatnya sudah mau selesai. Padahal pertanyaan yang penting jarang datang tepat waktu.`,
          `${b('Takut dianggap menantang.')} Biasanya ini soal siapa yang sedang berbicara. Bentuk pertanyaannya bisa kamu ubah menjadi permintaan tolong.`,
          `${b('Merasa bukan bagianmu.')} Kalau akibatnya nanti sampai ke mejamu, itu sudah menjadi bagianmu.`) },
      { id: 'baca', title: 'Membaca jawabanmu', body:
        dots('Seberapa mudah bertanya di tempatmu', 'Isi sendiri dalam hati. Titik di bawah hanya contoh satu tim.',
          ['Orang baru bertanya', 4, 'Dianggap wajar, malah ditunggu.'],
          ['Orang lama bertanya', 2, 'Mulai canggung, “masa belum tahu”.'],
          ['Menanyai atasan', 2, 'Lebih sering dibahas setelah rapat.'],
          ['Bertanya di menit akhir', 1, 'Ada helaan napas.']) +
        p('Pola seperti contoh itu cukup lazim: tempatnya ramah bagi orang baru, tetapi keramahannya punya masa berlaku. Kalau polamu mirip, orang lama di timmu mungkin sedang menyimpan banyak keraguan. Kamu bisa memulai perubahan dengan menjadi orang lama yang bertanya.',
          'Kalau kamu tidak ingat satu pun pertanyaan yang ditahan, tanyakan kepada rekan yang pendiam. Bisa jadi kebebasan yang kamu rasakan belum merata.') },
      { id: 'jawab', title: 'Apa yang dilakukan ruangan sesudahnya', body:
        p('Pertanyaan yang bagus bisa sia-sia kalau disambut dengan buruk. Ingat lagi kejadian yang kamu tulis di awal. Setelah hening, apakah seseorang mencoba menjawab dengan contoh? Atau ada yang berkata “nanti saja kita bahas”, lalu tidak pernah dibahas?',
          'Tanggapan itulah yang menentukan apakah pertanyaan serupa akan muncul lagi. “Wah, belum terpikir, coba kita lihat” mengajari ruangan bahwa bertanya itu berguna. “Itu detail” mengajari sebaliknya dalam waktu dua detik.') +
        p('Ingat juga siapa yang memberi tanggapan pertama. Biasanya bukan isi jawabannya yang diingat orang, tetapi wajah orang yang paling dihormati di ruangan itu. Kalau orang itu kamu, tanggapan dua detikmu punya pengaruh yang lebih panjang daripada seluruh penjelasan sesudahnya.') },
      { id: 'langkah', title: 'Siapkan satu untuk dibawa', body:
        p('Pilih satu pertanyaan dari tabel di atas dan ubah menjadi kalimat yang terasa wajar di mulutmu. Kalau “siapa yang memakainya pertama kali?” terdengar kaku, coba “orang pertama yang bakal buka ini siapa, ya?”',
          'Bawa ke satu pembicaraan dalam beberapa hari ini dan ajukan sebelum pertengahan waktu, supaya masih ada ruang untuk membahas jawabannya. Setelah itu diam, dan biarkan heningnya bekerja. Orang yang menjawab lebih dulu biasanya butuh beberapa detik untuk menyadari bahwa ia sedang menebak.',
          'Kalau tidak terjadi apa-apa dan semua orang menjawab dengan lancar, kamu juga mendapat sesuatu: untuk urusan itu, gambarnya memang sudah sama.') },
    ],
  },
];
