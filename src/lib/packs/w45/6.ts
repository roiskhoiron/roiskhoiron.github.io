import { p, ul, ol, b, quote, table, vs, checks, story, chat, quad, dots, anatomy, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w45-31-dari-kodeku-ke-kode-ini',
    title: 'Dari “Kodeku” ke “Kode Ini”',
    excerpt: 'Mengganti satu kata di kolom review menggeser arah pandang: dua orang berhenti saling berhadapan dan mulai melihat benda yang sama. Ada batasnya juga.',
    tags: ['Code review', 'Bahasa'],
    lead: 'Kata ganti orang adalah bagian terkecil dari sebuah komentar. Ia juga yang paling cepat menentukan siapa yang merasa sedang dibicarakan.',
    sections: [
      { id: 'telinga', title: 'Baca dua kalimat ini keras-keras', body:
        quote('“Kodemu salah menghitung ongkos kirim.”', '“Kode ini salah menghitung ongkos kirim.”') +
        p('Kesalahannya sama. Beratnya sama. Pekerjaan untuk memperbaikinya juga sama. Meski begitu, kebanyakan orang mendengar perbedaan. Kalimat pertama punya telunjuk yang mengarah ke seseorang. Kalimat kedua mengarah ke layar.',
          'Sekarang ubah sudutnya. Kamu yang menulis kodenya, dan kamu membalas, “Iya, kodeku salah.” Bandingkan dengan “Iya, kode ini salah.” Kalimat pertama membawa sedikit rasa malu. Kalimat kedua terdengar seperti orang yang sedang melihat papan jadwal dan berkata bahwa jamnya keliru.',
          'Tidak ada kalimat yang lebih jujur di antara keduanya. Yang satu hanya mengajak pendengarnya memikirkan orang, dan yang lain mengajaknya memikirkan ongkos kirim.') },
      { id: 'arah', title: 'Yang berubah adalah arah berdirinya', body:
        p('Kata “kodemu” menciptakan dua kubu dalam satu suku kata. Ada pemilik dan ada penuduh. Setelah itu, wajar kalau pemiliknya bertahan. Kata “kode ini” tidak menyebut pemilik, sehingga kalian berdua bisa berdiri di sisi yang sama dan memandangi masalahnya.') +
        fig('Dua susunan percakapan', 'Benda di tengah tidak berubah. Yang berubah adalah siapa berdiri di mana.',
          row(node('Kamu'), arr('kodemu'), node('Rekan', 'Bersiap membela')),
          row(node('Kamu dan rekan', 'Di sisi yang sama'), arr('kode ini'), node('Ongkos kirim', 'Salah untuk luar kota', true))) +
        p('Ada alasan praktis juga. Setelah digabungkan, kode itu akan dijalankan, diperbaiki, dan mungkin ditulis ulang oleh siapa saja di tim. Menyebutnya milik satu orang sebenarnya kurang tepat sejak awal. “Kode ini” lebih dekat dengan kenyataannya.',
          'Coba ingat bagian kode tertua yang masih kamu rawat. Berapa orang yang pernah menyentuhnya? Kalau ada yang menunjuknya dan berkata “kodemu”, kamu mungkin ingin menjawab bahwa kamu baru datang tahun lalu. Dalam skala lebih kecil, setiap fungsi akan sampai ke keadaan itu.') },
      { id: 'isi', title: 'Satu kata membuka tempat untuk isi', body:
        p('Efek sampingnya sering lebih berguna daripada kehalusannya. “Kodemu gagal” terasa sudah selesai sebagai kalimat. “Kode ini gagal” terasa menggantung, dan kamu terdorong meneruskan: gagal kapan?') +
        vs('Kalimat yang ikut menjadi lebih jelas', 'Menyebut orangnya', 'Menyebut bendanya',
          ['“Kodemu gagal di sini.”', '“Kode ini gagal kalau keranjangnya kosong.”'],
          ['“Kamu lupa cek stok.”', '“Fungsi ini belum mengecek stok sebelum bayar.”'],
          ['“Penamaanmu bikin bingung.”', '“Nama total2 ini maksudnya setelah diskon?”']) +
        p('Pada baris kedua dan ketiga, “kode ini” diganti dengan nama yang lebih khusus: fungsinya, atau variabelnya. Itu lebih baik lagi. Semakin tepat bendanya disebut, semakin kecil wilayah yang terasa dikritik.',
          'Perhatikan pula panjangnya. Kolom kanan menambah beberapa kata saja, dan tambahan itu adalah keterangan yang memang dibutuhkan untuk memperbaikinya.') },
      { id: 'aku', title: 'Tempat di mana “aku” dan “kamu” harus tetap ada', body:
        p('Cara ini mudah disalahgunakan. Kalau kamu lupa menjalankan migrasi, yaitu perubahan susunan basis data, lalu toko daringnya mati selama jam belanja, jangan menulis “migrasi ini tidak dijalankan”. Kalimat tanpa pelaku seperti itu membuat semua orang bertanya-tanya siapa yang dimaksud. Tulis “aku lupa menjalankan migrasinya”.',
          'Pujian berlaku sebaliknya. “Kode ini rapi” terdengar datar. “Caramu memecah fungsi ini rapi sekali, aku langsung mengerti” sampai kepada orangnya, dan memang seharusnya sampai.') +
        table(['Kalimatnya tentang', 'Sebut', 'Contoh'],
          ['Kekurangan', 'Bendanya', '“Kode ini belum menangani retur.”'],
          ['Tanggung jawab', '“Aku”', '“Aku lupa. Kubereskan sekarang.”'],
          ['Pujian', 'Orangnya', '“Caramu menamai ini enak dibaca.”'],
          ['Pekerjaan berikutnya', 'Pelakunya', '“Kamu atau aku yang ubah?”']) },
      { id: 'jangan', title: 'Bungkusnya tidak menggantikan isinya', body:
        p('“Kode ini berantakan dan memalukan” tetap kalimat yang buruk, walaupun tidak menyebut siapa pun. Penulisnya tahu persis siapa yang dimaksud. Mengganti kata ganti hanya membantu kalau sisanya juga membicarakan sesuatu yang bisa dilihat dan diperbaiki.',
          'Jangan pula menjadi polisi kata. Rekan yang menulis “kodemu” belum tentu menuduh. Di banyak tim yang akrab, kata itu tidak membawa beban apa-apa. Ubah tulisanmu sendiri, dan biarkan orang lain menirunya kalau mereka merasakan bedanya.') },
      { id: 'mulai', title: 'Mulai dari yang sudah terkirim', body:
        p('Buka tiga komentar terakhir yang kamu tulis untuk orang lain. Cari “kodemu”, “kamu”, dan “kodeku”. Pilih satu yang menyebut kekurangan, lalu tulis ulang dengan “kode ini” atau nama fungsinya. Baca kedua versi dengan suara pelan.',
          'Kalau tidak terdengar bedanya, tidak apa-apa. Mungkin kalimatmu memang sudah jelas. Kalau terdengar, simpan versi barunya untuk dipakai pada komentar berikutnya.',
          'Lama-lama kebiasaan ini bekerja ke dalam juga. Kamu menyebut hasil kerjamu sendiri sebagai “kode ini”, dan suatu hari seseorang menemukan kesalahan di sana. Kamu mendekat untuk melihatnya, seperti orang yang diberi tahu bahwa ada baut longgar.',
          'Kebiasaan sekecil ini tidak akan mengubah tim yang memang sedang bermusuhan. Ia hanya menyingkirkan satu kerikil dari sepatu orang yang sudah mau berjalan bersama.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w45-32-jari-berhenti-di-kata-kodemu',
    title: 'Jarimu Berhenti di Kata “Kodemu”',
    excerpt: 'Kamu sedang memeriksa kode orang yang dulu mengomentarimu pendek sekali. Temuannya nyata, kalimatnya sudah jadi, dan ada satu kata yang mengganjal.',
    tags: ['Code review', 'Empati'],
    lead: 'Giliranmu memegang kolom komentar. Orang di seberangnya adalah orang yang bulan lalu membuatmu tidak enak makan.',
    sections: [
      { id: 'giliran', title: 'Kursi yang bertukar', body:
        p('Aplikasi pendaftaran posyandu, layar daftar balita. Kamu membuka daftar untuk posyandu yang baru berdiri dan belum punya satu nama pun. Layarnya berhenti dengan pesan error berbahasa Inggris. Temuan yang bagus: jelas, nyata, dan akan dialami kader pada hari pertama.',
          'Kamu mengetik, “Kodemu gagal di sini.” Jarimu bergerak ke tombol Kirim, lalu berhenti.',
          'Penulis kodenya adalah rekan yang dulu mengirimimu tiga kata tanpa penjelasan. Kamu masih ingat bagaimana kalimat itu ikut pulang bersamamu. Sekarang kamu memegang kalimat yang panjangnya hampir sama.') },
      { id: 'dorongan', title: 'Dua dorongan yang datang bersamaan', body:
        p('Ada dorongan untuk mengirim apa adanya. Temuannya benar, dan ia sendiri dulu menulis lebih pendek. Ada juga dorongan yang lebih halus: sedikit rasa puas. Biar ia tahu rasanya.',
          'Dorongan kedua jarang diakui, dan itu yang membuatnya bekerja diam-diam. Ia tidak menyuruhmu berbohong atau menghina. Ia hanya membuatmu berkata, “Ah, sudah cukup jelas,” tiga detik lebih cepat daripada biasanya.') +
        quad('Dari mana kalimat pendek ini datang?', 'Kotak kanan atas paling patut diperiksa: temuannya sah, jadi kamu merasa berhak.',
          ['Temuan lemah', 'Temuan kuat'], ['Masih kesal', 'Sudah tenang'],
          [['Mencari-cari', 'Tutup dulu halamannya'], ['Balas dendam rapi', 'Tulis ulang sebelum kirim'], ['Selera', 'Hapus atau jadikan saran'], ['Menolong', 'Lengkapi, lalu kirim']]) +
        p('Memori tentang rasa tidak enak itu bisa dipakai ke dua arah. Ia bisa menjadi alasan untuk membalas, dan bisa menjadi keterangan yang sangat rinci tentang apa yang harus dihindari. Tidak banyak orang punya catatan sejelas itu.',
          'Yang membedakan kedua arah itu adalah pertanyaan yang kamu ajukan. “Apakah ia pantas menerima ini?” mengarah ke masa lalu. “Apa yang dibutuhkan supaya layar ini beres?” mengarah ke kader posyandu yang besok pagi akan membuka daftarnya.') },
      { id: 'tanda', title: 'Tanda kalimatmu membawa muatan lama', body:
        ul('Kamu tahu lebih banyak daripada yang kamu tulis, dan memilih tidak menuliskannya.',
          'Kamu membayangkan ia membaca komentarnya pada pagi hari, dan bayangan itu terasa adil.',
          'Untuk rekan lain, komentar yang sama akan kamu tulis dua kali lebih panjang.',
          'Kata pertama yang keluar menunjuk orangnya.') +
        p('Tanda ketiga adalah pemeriksaan tercepat. Ganti nama penulisnya dengan rekan yang paling kamu sukai. Kalau kalimatnya berubah, bagian yang berubah itulah muatan lamanya.',
          'Menemukan tanda-tanda ini tidak berarti kamu orang yang pendendam. Hampir setiap orang yang pernah tersinggung menyimpan sedikit sisa. Yang penting adalah tahu bahwa sisa itu ada, supaya ia tidak ikut mengetik.') },
      { id: 'sepuluh', title: 'Sepuluh menit sebelum mengirim', body:
        ol('Ganti kata pertamanya. “Kodemu” menjadi “kode ini” atau “layar daftar balita”.',
          'Tambahkan keadaannya: kapan kegagalan itu terjadi.',
          'Tulis apa yang kamu lihat, termasuk bunyi pesan errornya.',
          'Hapus kata yang hanya menambah beban, seperti “jelas”, “masa”, atau “lagi-lagi”.',
          'Baca seolah kamu yang menerimanya pada pagi yang buruk.') +
        p('Langkah kedua dan ketiga sekaligus menjawab apa yang dulu tidak kamu dapatkan. Tiga kata yang membuatmu menebak-nebak setengah hari itu akan selesai dalam satu menit kalau disertai kasusnya.',
          'Kalau pada langkah kelima kamu masih merasa ada yang menusuk, coba kirimkan dulu kepada dirimu sendiri lewat catatan. Membacanya di layar lain sering cukup untuk mendengar nadanya.') +
        chat('Komentar yang akhirnya terkirim', 'Panjangnya dua kalimat. Tidak ada yang perlu ditebak.',
          { who: 'Kamu', text: 'Layar daftar balita gagal kalau posyandunya belum punya data. Aku coba dengan posyandu baru, muncul error “Cannot read properties of null”.', me: true },
          { who: 'Rekan', text: 'Oh iya, belum kupikirkan yang kosong. Makasih, langsung ketahuan tempatnya.' }) },
      { id: 'mengaku', title: 'Perlukah menyinggung kejadian dulu?', body:
        p('Tidak di kolom ini. “Beda ya dengan caramu dulu” akan merusak komentar yang sudah baik, dan orang lain yang membaca utasnya tidak tahu apa yang sedang kalian bicarakan.',
          'Kalau komentar pendeknya dulu masih mengganggu, sampaikan terpisah, saat kalian berdua santai: “Komentarmu yang tiga kata itu sempat bikin aku bingung seharian. Lain kali tolong tulis kasusnya.” Kemungkinan besar ia sudah lupa pernah menulisnya, dan itu justru bagian yang perlu ia ketahui.') },
      { id: 'putus', title: 'Yang sebenarnya kamu putuskan', body:
        p('Kebiasaan menulis komentar menurun di dalam tim seperti cara memotong bawang menurun di dapur. Orang menulis seperti yang pernah ia terima. Kalau kalimat tiga kata itu kamu teruskan, rekan yang lebih baru akan menerimanya darimu bulan depan, lalu meneruskannya lagi.',
          'Jarimu yang berhenti sebentar tadi adalah tempat rantai itu bisa putus. Tidak ada yang akan melihatnya, dan tidak akan ada yang memujimu karena satu kata yang dihapus. Rekanmu hanya akan membuka laptopnya, membaca dua kalimat yang jelas, dan melanjutkan membuat tehnya.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w45-33-berdiri-di-sisi-yang-sama',
    title: 'Dua Orang, Satu Layar, Sisi yang Sama',
    excerpt: 'Kritik lebih mudah dikerjakan bila masalahnya diletakkan di depan kedua pihak. Mengapa susunan ini berhasil, caranya, dan kapan ia tidak cukup.',
    tags: ['Kerja tim', 'Komunikasi'],
    lead: 'Perhatikan cara dua orang memindahkan lemari. Mereka jarang berdebat tentang siapa yang benar, karena keduanya sedang memandangi tangga.',
    sections: [
      { id: 'lemari', title: 'Masalah punya tempat duduk', body:
        p('Dalam setiap percakapan tentang kekurangan ada tiga peserta: kamu, orang lain, dan masalahnya. Pertanyaannya, masalah itu duduk di mana.',
          'Pada kalimat “kamu salah menghitung jatah minum obat”, masalahnya duduk di dalam diri orang itu. Untuk menyingkirkannya, ia harus mengaku ada yang kurang pada dirinya. Pada kalimat “jadwal ini memberi obat dua kali di hari Jumat”, masalahnya duduk di meja. Siapa pun boleh mengambilnya.',
          'Prinsipnya bisa diringkas begini: ' + b('letakkan masalah di tempat yang bisa dilihat berdua') + '. Bobotnya tidak berkurang. Jadwal obat yang keliru tetap berbahaya dan tetap harus dibetulkan hari itu juga.') },
      { id: 'mengapa', title: 'Mengapa susunannya berpengaruh', body:
        p('Orang yang merasa diserang membagi pikirannya. Sebagian memahami masalah, sebagian lagi menjaga harga diri, menyiapkan jawaban, dan mengingat siapa saja yang ikut membaca. Pada kode yang rumit, bagian yang pertama itu kamu butuhkan seutuhnya.') +
        dots('Ke mana perhatian penerima pergi', 'Perkiraan untuk menggambarkan pergeserannya, tanpa pengukuran.',
          ['Membela diri, saat berhadapan', 4, 'Sebagian besar tenaga habis di sini.'], ['Melihat masalah, saat berhadapan', 1, 'Sisa perhatian.'],
          ['Membela diri, saat bersebelahan', 1, 'Tetap ada sedikit.'], ['Melihat masalah, saat bersebelahan', 4, 'Yang kamu butuhkan.']) +
        p('Ada keuntungan kedua yang jarang disebut: kamu sendiri bisa keliru. Kalau kamu membuka dengan “kamu salah” dan ternyata jadwalnya memang sengaja dibuat begitu atas permintaan dokter, kamu harus menarik tuduhan. Kalau kamu membuka dengan “jadwal ini memberi obat dua kali di hari Jumat, memang begitu?”, kamu hanya menerima jawaban.') },
      { id: 'cara', title: 'Empat cara memindahkan masalahnya ke meja', body:
        ul(b('Sebut bendanya.') + ' Nama fungsi, layar, atau baris. Makin khusus, makin kecil wilayah yang terasa disentuh.',
          b('Sebut keadaannya.') + ' “Kalau pasiennya punya dua resep” memberi sesuatu yang bisa dicoba bersama.',
          b('Tunjukkan bukti yang sama.') + ' Tangkapan layar atau data contoh membuat kalian melihat hal yang sama pada saat yang sama.',
          b('Tawarkan langkah bersama.') + ' “Mau kita lihat berdua?” berguna ketika tulisan sudah bolak-balik tiga kali.') +
        p('Mengganti “kodemu” dengan “kode ini” adalah versi paling hemat dari cara pertama. Ia pintu masuk yang baik karena tidak butuh waktu tambahan. Tetapi yang membuat orang benar-benar pindah ke sisimu biasanya cara kedua dan ketiga: ada sesuatu di meja untuk dilihat.') },
      { id: 'lain', title: 'Montir, guru, dan juri masak', body:
        p('Montir yang baik jarang berkata, “Kamu tidak merawat motor ini.” Ia mengeluarkan kampas rem yang tipis, menaruhnya di telapak tanganmu, dan membiarkanmu melihat. Percakapan berlangsung tentang kampas. Kesimpulan tentang perawatan kamu ambil sendiri, dan kesimpulan yang diambil sendiri lebih tahan lama.',
          'Guru matematika yang mendekat ke samping meja dan berkata, “Di baris ketiga ini tandanya berubah, coba lihat,” sedang melakukan hal serupa. Ia bahkan berpindah tempat berdiri secara harfiah: dari depan kelas ke samping bahu muridnya.',
          'Dalam pekerjaan jarak jauh, kamu tidak bisa berpindah ke samping bahu siapa pun. Kalimatmu yang harus melakukannya. Berbagi layar selama lima menit juga menghasilkan susunan yang mirip.',
          'Juri lomba masak yang disukai peserta punya kebiasaan sejenis: ia menunjuk nasi yang masih keras di piring, lalu bertanya kapan apinya dikecilkan. Peserta pulang membawa pelajaran tentang api.') },
      { id: 'batas', title: 'Kapan sisi yang sama tidak cukup', body:
        p('Ada masalah yang memang tentang tindakan seseorang. Rekan yang berkali-kali menggabungkan kode tanpa menunggu pemeriksaan perlu mendengar kalimat yang menyebut dirinya: “Kamu sudah tiga kali menggabungkan tanpa menunggu. Aku butuh kamu berhenti melakukannya.” Memutar kalimat itu menjadi “ada kode yang digabung tanpa ditunggu” hanya membuat semua orang canggung.') +
        table(['Yang terjadi', 'Letakkan masalahnya di'],
          ['Satu kesalahan di satu baris', 'Baris itu'],
          ['Kesalahan sama di banyak tempat', 'Cara kerja atau alatnya'],
          ['Kebiasaan yang merugikan tim', 'Tindakan orangnya, bicarakan berdua'],
          ['Perkataan yang merendahkan', 'Perkataannya, dengan tegas']) +
        p('Perhatikan bahwa bahkan pada baris ketiga dan keempat, yang disebut adalah tindakan atau perkataan. Watak orangnya tetap tidak perlu diadili. “Kamu menggabungkan tanpa menunggu” bisa diubah besok pagi. “Kamu orangnya sembrono” tidak memberi siapa pun pekerjaan yang jelas.') },
      { id: 'coba', title: 'Uji dengan satu pertanyaan', body:
        p('Sebelum mengirim kritik berikutnya, tanyakan: setelah membaca ini, matanya akan menuju ke mana? Kalau jawabannya “ke layar”, kirim. Kalau jawabannya “ke dirinya sendiri”, periksa lagi apakah memang itu yang kamu maksud.',
          'Lakukan juga saat kamu menerima kritik yang masih menunjuk dirimu. Kamu boleh memindahkannya sendiri: “Yang gagal bagian jadwal Jumat, ya? Ayo kita lihat.” Orang yang tadi berdiri di depanmu sering kali ikut berputar tanpa sadar.',
          'Kalau ia tetap menunjuk dirimu setelah dua kali kamu ajak ke layar, berarti ada hal lain yang ingin ia bicarakan. Tanyakan langsung, berdua.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w45-34-bukan-diriku-bukan-urusanku',
    title: '“Kode Bukan Diriku, Jadi Bukan Urusanku”',
    excerpt: 'Memisahkan diri dari kode membuat kritik lebih ringan. Kewajiban memperbaikinya tetap tinggal, dan satu kalimat bisa memuat keduanya sekaligus.',
    tags: ['Tanggung jawab', 'Kerja tim'],
    lead: 'Setiap nasihat yang menenangkan punya versi malasnya. Versi malas dari nasihat ini terdengar sangat bijak dalam rapat.',
    sections: [
      { id: 'rapat', title: 'Kalimat yang licin', body:
        p('Aplikasi parkir di sebuah pasar salah menghitung tarif lewat tengah malam. Beberapa pedagang ditagih dua kali lipat. Dalam rapat singkat, orang yang menulis bagian itu berkata dengan tenang, “Iya, kode ini memang salah menghitung pergantian hari.”',
          'Semua mengangguk. Kalimatnya dewasa, tidak menyalahkan siapa pun, dan tidak membela diri. Rapat selesai. Besoknya tarifnya masih salah, karena tidak ada yang mendengar siapa yang akan memperbaiki.') },
      { id: 'asal', title: 'Dari mana keyakinan ini tumbuh', body:
        p('Orang yang pernah hancur oleh satu komentar akan menyambut jarak dengan lega. “Kode ini” terasa seperti pelampung. Dari sana mudah sekali terpeleset satu langkah lebih jauh: kalau kode itu bukan diriku, maka kesalahannya juga tidak ada hubungannya denganku.',
          'Langkah itu tampak logis karena dua hal yang berbeda memakai kata yang sama. “Bukan aku” bisa berarti ' + b('nilaiku sebagai orang tidak ditentukan oleh bug ini') + '. Bisa juga berarti ' + b('aku tidak punya tugas terhadap bug ini') + '. Yang pertama menyehatkan. Yang kedua meninggalkan pedagang pasar dengan tagihan yang keliru.') +
        vs('Satu frasa, dua arti', 'Melepas beban', 'Melepas tugas',
          ['“Aku tetap cakap walau ini salah”', '“Ini salah, tapi bukan masalahku”'],
          ['Lebih berani melihat kodenya', 'Lebih cepat memalingkan muka'],
          ['Bertanya “apa yang perlu diubah?”', 'Bertanya “siapa yang piket?”']) },
      { id: 'lengkap', title: 'Kalimat yang lengkap punya dua bagian', body:
        anatomy('Benda dulu, lalu pelaku', 'Tanpa bagian kedua dan ketiga, pendengarnya tidak bisa merencanakan apa pun.',
          ['Kode ini salah menghitung tarif lewat tengah malam.', 'Membicarakan bendanya. Tidak ada yang diadili.'],
          ['Aku perbaiki siang ini.', 'Membicarakan siapa yang bertindak dan kapan.'],
          ['Tagihan yang telanjur salah kudaftar sore ini.', 'Mengurus akibatnya kepada orang lain.']) +
        p('Bagian pertama membuatmu bisa melihat masalah dengan kepala dingin. Bagian kedua membuat orang lain bisa berhenti khawatir. Bagian ketiga sering terlupa: kode yang diperbaiki hari ini tidak mengembalikan uang yang ditarik kemarin.',
          'Kalau memang tidak bisa kamu yang mengerjakan, bagian kedua tetap ada, hanya pelakunya berganti. “Aku pindah tugas besok, jadi kuserahkan ke rekan sebelah. Ia sudah setuju, catatannya kutulis sore ini.”') },
      { id: 'biaya', title: 'Akibat kalau bagian kedua hilang', body:
        p('Pada awalnya hampir tidak ada yang menyadari. Tim yang sopan jarang bertanya, “Jadi siapa?” Lalu perlahan muncul pola.') +
        story('Bagaimana kalimat tanpa pelaku menua', 'Contoh urutan. Waktunya bisa lebih cepat atau lebih lambat.',
          { at: 'Hari 1', title: 'Semua tahu', text: 'Masalahnya disebut di rapat, tidak ada nama yang tercatat.' },
          { at: 'Hari 4', title: 'Semua mengira', text: 'Setiap orang yakin orang lain sedang mengerjakannya.', mood: 'down' },
          { at: 'Minggu 2', title: 'Pedagang datang lagi', text: 'Tagihannya masih salah. Kali ini ia membawa tetangganya.', mood: 'down' },
          { at: 'Bulan 2', title: 'Kalimat bijak dicurigai', text: 'Setiap kali ada yang berkata “kode ini”, orang mendengarnya sebagai cara mengelak.', tag: 'harga termahal' }) +
        p('Akibat terakhir menyedihkan karena merusak alat yang bagus. Rekan yang memakai “kode ini” dengan jujur ikut dicurigai, dan orang kembali ke kebiasaan mencari siapa yang bersalah.') },
      { id: 'ganti', title: 'Keyakinan yang bisa dipegang', body:
        p('Coba pakai rumusan ini: ' + b('nilaiku tidak ikut dipertaruhkan, jadi aku bisa mengurusnya dengan sungguh-sungguh') + '. Jarak itu dipakai supaya kamu berani mendekat ke masalahnya.',
          'Dokter hewan yang baik tidak hancur setiap kali seekor kucing sakit, dan justru karena itu ia bisa menanganinya dengan tangan yang tenang. Tidak ada yang akan mengartikan ketenangannya sebagai izin untuk pulang.',
          'Untuk kesalahan yang berasal dari tindakanmu, pakai kata “aku” sejak kalimat pertama. “Aku lupa menyalakan jadwal pencadangan” lebih baik daripada “jadwal pencadangannya mati”. Permintaan maaf secukupnya, lalu langsung ke perbaikan.',
          'Kalau setelah itu ada rekan yang masih mencari siapa yang harus dimarahi, kamu sudah membuat pencarian itu tidak perlu. Orangnya sudah angkat tangan, dan pekerjaannya sudah berjalan.') },
      { id: 'benar', title: 'Bagian yang memang benar', body:
        p('Ada keadaan ketika kesalahan di kodemu sungguh tidak harus kamu tanggung sendirian. Kode yang sudah diperiksa dan digabungkan menjadi milik tim. Aturan yang berubah setelah rilis tidak bisa kamu ramalkan. Kamu juga tidak wajib siaga tengah malam untuk setiap baris yang pernah kamu tulis bertahun-tahun lalu.',
          'Bedakan dengan satu pertanyaan: apakah sekarang sudah jelas siapa yang akan mengurusnya? Kalau sudah, dan orang itu tahu, kamu boleh melepasnya. Kalau belum, ucapkan satu kalimat lagi sebelum rapatnya bubar. Biasanya cukup diawali dengan “aku” atau “siapa yang bisa”.',
          'Coba pada rapat berikutnya: tunggu sampai semua orang selesai mengangguk, lalu tanyakan siapa yang akan mengerjakannya dan kapan. Rapatnya memang bertambah satu menit. Pedagang di pasar itu akan menganggapnya murah.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w45-35-sunting-tiga-komentar-terakhir',
    title: 'Sunting Tiga Komentar Terakhirmu',
    excerpt: 'Garis bawahi kata ganti orang, lalu putuskan satu per satu: ganti, biarkan, atau tambah. Latihan lima belas menit dengan contoh yang dikerjakan penuh.',
    tags: ['Code review', 'Praktik'],
    lead: 'Bahan latihannya sudah kamu tulis sendiri. Kamu tinggal membukanya dan membawa pena.',
    sections: [
      { id: 'bahan', title: 'Kumpulkan bahannya', body:
        p('Buka halaman review di repositorimu dan cari komentar yang kamu tulis untuk orang lain. Ambil tiga yang paling baru. Jangan memilih yang terbaik atau yang terburuk, karena yang kamu cari adalah kebiasaan sehari-hari.',
          'Kalau kamu belum pernah mereview kode, pakai tiga pesan yang berisi koreksi: di dokumen bersama, di grup kerja, atau di lembar tugas kelompok. Salin semuanya ke catatan. Pesan aslinya dibiarkan saja.',
          'Catat juga untuk siapa setiap komentar ditulis. Nadamu kepada rekan dekat dan kepada orang yang belum kamu kenal mungkin berbeda, dan perbedaan itu akan berguna di akhir latihan.') },
      { id: 'aturan', title: 'Aturannya', body:
        ol('Garis bawahi setiap “kamu”, “kodemu”, “kodeku”, dan akhiran “-mu” yang menunjuk hasil kerja.',
          'Kalimatnya menyebut kekurangan? Ganti dengan “kode ini”, atau lebih baik nama fungsi dan layarnya.',
          'Kalimatnya pujian? Biarkan orangnya disebut.',
          'Kalimatnya pengakuan kesalahan? Biarkan “aku”.',
          'Baca hasilnya dengan suara pelan. Kalau terdengar kaku, sebut keadaannya dan biarkan kalimatnya mengalir lagi.') +
        p('Langkah kelima mencegah hasil yang terdengar seperti surat edaran. Kalimat yang baik tetap harus terdengar seperti kamu.',
          'Kerjakan satu komentar sampai selesai sebelum pindah ke yang berikutnya. Kalau ketiganya digarisbawahi sekaligus, kamu cenderung mengganti kata secara otomatis tanpa menimbang jenis kalimatnya.') },
      { id: 'contoh', title: 'Dikerjakan pada tiga komentar', body:
        p('Misalkan ini tiga komentarmu untuk kode aplikasi penyewaan alat kemah.') +
        table(['Asli', 'Jenis', 'Sesudah'],
          ['“Kamu nggak ngecek kalau tendanya sudah disewa.”', 'Kekurangan', '“Fungsi pesanTenda belum mengecek tenda yang sudah disewa di tanggal itu.”'],
          ['“Pemisahan harganya rapi, mantap.”', 'Pujian tanpa orang', '“Caramu memisahkan harga harian dan denda enak dibaca.”'],
          ['“Kemarin test-nya merah karena data contohnya terhapus.”', 'Pengakuan yang disamarkan', '“Kemarin test-nya merah karena aku menghapus data contohnya. Sudah kukembalikan.”']) +
        p('Komentar pertama paling mudah. Kata “kamu” diganti nama fungsi, dan begitu nama fungsinya muncul, keadaannya ikut terpanggil: pada tanggal itu. Kalimat barunya sedikit lebih panjang, dan penerimanya bisa langsung mencoba.',
          'Komentar kedua berjalan ke arah sebaliknya. Tidak ada kata ganti yang perlu dihapus. Justru orangnya yang perlu ditambahkan, beserta apa yang rapi. “Mantap” menyenangkan selama dua detik. Pujian yang menyebut caranya akan diulang.',
          'Komentar ketiga paling menarik karena sekilas tampak sopan. Tidak ada yang disalahkan. Kalau dibaca oleh orang yang kemarin menghabiskan sejam mencari sebabnya, kalimat itu terasa licin. Di sini “aku” harus muncul.',
          'Kalau ketiga komentarmu ternyata berjenis sama, misalnya semuanya kekurangan, itu juga temuan. Mungkin selama ini kamu hanya menulis saat ada yang salah.') },
      { id: 'ragu', title: 'Kalimat yang membuat ragu', body:
        ul(b('Pertanyaan.') + ' “Kamu sengaja memakai urutan ini?” tidak menyebut kekurangan, jadi “kamu” boleh tinggal. Periksa saja apakah pertanyaannya sungguhan. Kalau kamu sudah tahu jawabannya, itu kekurangan yang sedang menyamar.',
          b('Permintaan.') + ' “Tolong kamu tambahkan test” wajar, karena kamu memang meminta orangnya bertindak.',
          b('Campuran.') + ' “Kodemu bagus, tapi kamu lupa menutup koneksi” sebaiknya dipecah. Pujiannya untuk orang, kekurangannya untuk fungsinya, dan kata “tapi” tidak dibutuhkan lagi.') +
        chat('Kalimat campuran setelah dipecah', 'Dua pesan pendek lebih enak dicerna daripada satu pesan yang berbelok di tengah.',
          { who: 'Kamu', text: 'Caramu memberi nama di berkas ini membantu sekali. Aku tidak perlu bertanya apa-apa.', me: true },
          { who: 'Kamu', text: 'Fungsi simpanSewa belum menutup koneksi kalau penyimpanannya gagal.', me: true },
          { who: 'Rekan', text: 'Siap, kututup di blok finally.' }) },
      { id: 'pakai', title: 'Memakai hasilnya', body:
        p('Komentar yang sudah terkirim tidak perlu diubah. Orangnya sudah membaca, dan suntingan diam-diam hanya membingungkan utasnya. Tujuan latihan ini ada di komentar berikutnya.',
          'Supaya terbawa, tempel satu baris di dekat layar atau di atas catatan reviewmu: “Kurang, sebut bendanya. Bagus, sebut orangnya. Salahku, sebut aku.”') +
        checks('Sebelum mengirim komentar berikutnya',
          'Kekurangan menyebut fungsi, layar, atau baris.',
          'Keadaan yang memicunya ikut tertulis.',
          'Pujian menyebut orang dan apa yang ia lakukan dengan baik.',
          'Kesalahanku sendiri memakai kata “aku”.',
          'Kalimatnya masih terdengar seperti aku yang bicara.') },
      { id: 'batas', title: 'Yang tidak bisa diperbaiki oleh latihan ini', body:
        p('Kata ganti yang tepat tidak menolong komentar yang isinya keliru. Kalau temuanmu cuma selera, “kode ini jelek” sama tidak bergunanya dengan “kodemu jelek”. Kalau kamu belum mencoba kasusnya, rapikan dulu pengetahuanmu sebelum merapikan kalimatnya.',
          'Ulangi latihan ini sebulan lagi dengan tiga komentar baru. Letakkan di samping yang sekarang. Perubahan pada kata ganti biasanya terlihat lebih dulu, dan sesudah itu, pelan-pelan, komentarmu akan mulai menyebut kasusnya tanpa diingatkan.',
          'Kalau yang berubah hanya katanya dan kasusnya masih kosong, ulangi langkah kelima dengan lebih sabar.',
          'Ajak satu rekan melakukannya bersamamu kalau suasananya memungkinkan. Bertukar tiga komentar lebih jujur daripada menilai milik sendiri.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w45-36-kata-ganti-di-timmu',
    title: 'Kodemu, Kode Kita, atau Kode Ini?',
    excerpt: 'Setiap tim punya kata ganti favorit di kolom review. Telusuri kebiasaan timmu, tebak apa akibatnya, dan pilih satu kalimat yang pantas ditiru.',
    tags: ['Refleksi', 'Budaya tim'],
    lead: 'Tidak ada yang pernah memutuskan kata mana yang dipakai timmu. Kata itu datang sendiri, lalu semua orang mengikutinya.',
    sections: [
      { id: 'hitung', title: 'Pengamatan lima belas menit', body:
        p('Buka lima percakapan review terakhir di timmu, ditulis oleh siapa saja. Kalau kamu bekerja sendiri, pakai diskusi di proyek sumber terbuka yang kamu ikuti. Hitung kata yang dipakai saat seseorang menyebut kekurangan.') +
        table(['Kata', 'Berapa kali', 'Siapa kepada siapa'],
          ['“kodemu”, “kamu”', '...', '...'],
          ['“kode kita”, “kita”', '...', '...'],
          ['“kode ini”, nama fungsi', '...', '...'],
          ['Tanpa penunjuk: “salah nih”', '...', '...']) +
        p('Kolom ketiga lebih berharga daripada angkanya. Mungkin “kodemu” hanya muncul dari yang lama kepada yang baru, dan tidak pernah ke arah sebaliknya. Mungkin ada satu orang yang selalu menerima kalimat tanpa penunjuk.',
          'Lakukan sendiri dulu, dan jangan mengumumkannya. Orang yang tahu kata-katanya sedang dihitung akan menulis dengan cara yang lain, dan kamu kehilangan gambaran yang asli.') },
      { id: 'baca', title: 'Apa yang mungkin tersirat', body:
        ul(b('Banyak “kodemu”.') + ' Bisa berarti akrab, bisa berarti setiap bagian dianggap milik pribadi. Periksa: apakah orang berani mengubah bagian yang ditulis rekannya?',
          b('Banyak “kode kita”.') + ' Hangat, dan kadang kabur. Periksa: kalau kode kita rusak, apakah ada yang merasa itu tugasnya?',
          b('Banyak “kode ini”.') + ' Tenang, dan kadang dingin. Periksa: apakah pujian juga ikut kehilangan nama orangnya?',
          b('Banyak yang tanpa penunjuk.') + ' Cepat, dan sering membuat penerimanya menebak. Periksa: berapa kali percakapannya berlanjut dengan “yang mana?”') +
        p('Ini pintu untuk bertanya, jadi jangan dipakai sebagai vonis. Kata yang sama bisa membawa rasa berbeda di dua tim. Orang yang makan siang bersama setiap hari punya ruang gurau yang tidak dimiliki tim yang hanya bertemu lewat layar.',
          'Kalau satu dugaan terasa kuat, cari satu utas yang membantahnya. Tim yang banyak menulis “kodemu” mungkin ternyata paling sering saling membetulkan. Kamu akan lega menemukannya sebelum telanjur menyimpulkan.') },
      { id: 'pengaruh', title: 'Benarkah ada pengaruhnya?', body:
        p('Kamu boleh ragu. Mungkin yang membuat orang nyaman adalah sikap sehari-hari, dan kata ganti hanya ikut terbawa. Keraguan itu masuk akal, dan kamu bisa memeriksanya tanpa teori apa pun.') +
        ol('Cari satu komentar yang pernah membuatmu kesal. Ganti kata gantinya saja. Apakah rasanya berubah?', 'Lakukan yang sama pada komentar dari orang yang sangat kamu percaya. Apakah kata gantinya masih penting?', 'Bandingkan kedua jawaban itu.') +
        p('Banyak orang menemukan bahwa kata ganti hampir tidak terasa di antara orang yang saling percaya, dan terasa sekali di antara orang yang belum. Kalau hasilmu juga begitu, kamu tahu di mana harus lebih hati-hati: pada rekan baru, pada tim lain, dan pada orang yang belum pernah kamu temui.') },
      { id: 'kalimat', title: 'Berburu kalimat yang baik', body:
        p('Sekarang bagian yang menyenangkan. Dari percakapan yang sama, cari satu komentar yang menurutmu disampaikan dengan sangat baik. Salin, lalu tandai apa yang membuatnya bekerja.') +
        anatomy('Contoh temuan dari aplikasi jadwal bus', 'Contoh buatan. Kalimat dari timmu sendiri akan lebih berguna.',
          ['Halaman ini menampilkan bus terakhir pukul 24.10,', 'Menyebut benda dan apa yang terlihat.'],
          ['kalau dibuka lewat tengah malam jadwalnya sudah hilang.', 'Menyebut keadaan yang memicunya.'],
          ['Aku juga baru sadar waktu pulang lembur kemarin.', 'Menempatkan penulisnya di sisi yang sama.']) +
        p('Bagian ketiga tidak wajib, dan jangan dikarang. Ia bekerja karena sungguh terjadi. Kalimat semacam itu mengatakan bahwa kesalahan ini mudah terlewat oleh siapa saja, termasuk oleh orang yang menunjukkannya.') },
      { id: 'timmu', title: 'Tiga pertanyaan tentang dirimu', body:
        ul('Kata apa yang paling sering kamu pakai, dan apakah berubah tergantung siapa penerimanya?',
          'Dari siapa kamu mempelajari gaya itu?',
          'Kalau rekan yang paling baru meniru tulisanmu besok, apakah kamu senang?') +
        p('Pertanyaan terakhir punya jawaban yang bisa dilihat. Orang baru memang meniru. Mereka membaca beberapa utas lama untuk belajar bagaimana orang di sini berbicara, dan salah satu utas itu mungkin milikmu.',
          'Kalau jawabanmu ragu, cari komentar mana yang membuatmu ragu. Biasanya hanya satu atau dua yang mengganjal, dan kamu sudah tahu yang mana.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Kirim komentar baik yang kamu temukan tadi kepada penulisnya, dengan pesan singkat seperti ini:') +
        quote('“Komentarmu soal [bagian] ini enak dibaca. Aku langsung tahu apa yang harus dicoba. Mau kutiru caranya.”') +
        p('Kamu tidak perlu mengusulkan aturan kata ganti dalam rapat. Aturan semacam itu cepat berubah menjadi bahan saling menegur. Memuji satu contoh yang berhasil lebih ringan, dan perhatikan sendiri apakah kalimat berikutnya dari orang itu, dan darimu, mulai saling mirip.',
          'Kalau tidak ada satu pun kalimat yang layak disalin, kamu bebas menulis yang pertama. Mulai dari komentar yang kamu kirim besok.',
          'Orang lain akan membacanya.') },
    ],
  },
];
