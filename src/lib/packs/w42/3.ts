import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, iceberg, dots, fig, node, arr, row, loop, cycle, stack, screens } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w42-13-menguji-yang-kita-harapkan',
    title: 'Kita Menguji Apa yang Kita Harapkan Terjadi',
    excerpt: 'Satu jam mencoba fitur sendiri dan semuanya lolos. Masalahnya, semua percobaan itu mengikuti cerita yang sama dengan cerita di kepalamu saat menulis kode.',
    tags: ['Pengujian', 'QA'],
    lead: 'Daftar ujimu penuh centang hijau, dan kamu mengerjakannya dengan sungguh-sungguh. Beberapa menit setelah berpindah tangan, fitur itu tetap menemukan cara untuk rusak.',
    sections: [
      { id: 'satu-jam', title: 'Satu jam yang rajin', body:
        p('Kamu mengerjakan pemilihan kursi di aplikasi bioskop. Setelah beberapa kali dikembalikan, kamu bertekad menguji sampai tuntas. Pilih kursi, bayar, berhasil. Pilih kursi lain, bayar, berhasil. Kursi yang sudah terisi, ditolak. Ulangi untuk studio lain. Satu jam penuh, semuanya hijau.',
          'QA menerimanya, lalu bertanya, “Kalau dua orang memilih kursi F7 pada detik yang sama?” Kalian mencoba dengan dua HP. Dua-duanya berhasil membayar. Satu kursi, dua tiket, dan sebentar lagi dua orang yang saling memandang di lorong gelap.',
          'Reaksi pertamanya adalah merasa kurang teliti. Coba lihat lagi daftarnya. Ketelitianmu baik-baik saja. Yang kurang adalah ' + b('ragamnya') + '.') },
      { id: 'cerita', title: 'Semua percobaanmu menceritakan hal yang sama', body:
        p('Perhatikan tokoh dalam daftar uji itu. Ia sendirian. Ia berniat baik. Ia maju dari layar pertama sampai terakhir tanpa ragu, dan jaringannya tidak pernah putus. Mengganti kursinya dari F7 menjadi G2 tidak mengubah tokohnya.') +
        vs('Tokoh di kepalamu dan tokoh di luar sana', 'Yang kamu uji', 'Yang datang',
          ['Sendirian', 'Berebut dengan orang lain'],
          ['Maju terus', 'Mundur, ganti pikiran, mundur lagi'],
          ['Menekan sekali', 'Menekan sampai ada reaksi'],
          ['Fokus', 'Terpotong telepon dan pesan'],
          ['Jaringan stabil', 'Masuk lift tepat setelah menekan Bayar']) +
        p('Tokoh kolom kiri lahir ketika kamu menulis kode. Kamu membayangkan seseorang memakai fiturnya, lalu menulis kode yang melayani orang itu. Saat menguji, tokoh yang sama kamu panggil kembali. Tentu saja ia puas. Kodenya memang dibuat untuknya.') },
      { id: 'lebih-lama', title: 'Menambah waktu tidak menambah cerita', body:
        p('Kalau satu jam belum cukup, naluri berikutnya adalah dua jam. Hasilnya cenderung sama, karena kamu berjalan bolak-balik di jalan yang itu juga. Yang menambah temuan adalah berbelok.',
          'Ada pertanyaan yang memaksa belokan. Ganti ' + b('siapa') + ': bagaimana kalau dua orang? Ganti ' + b('urutan') + ': bagaimana kalau bayar dulu baru kursinya diubah? Ganti ' + b('waktu') + ': bagaimana kalau ia kembali setengah jam kemudian? Ganti ' + b('keadaan') + ': bagaimana kalau jaringannya mati di tengah?',
          'Empat pertanyaan itu bisa dijawab dalam belasan menit, dan jangkauannya lebih luas daripada satu jam pertama.') +
        p('Coba terapkan pada fitur yang sedang kamu buka sekarang. Pilih satu pertanyaan yang paling jarang kamu ajukan, sebab di situlah kemungkinan besar daftarmu kosong. Banyak orang rajin mengganti data masukan, dan hampir tidak pernah mengganti waktunya.') },
      { id: 'urutan', title: 'Lalu kenapa memakan waktu berhari-hari?', body:
        p('Ada masalah kedua yang lebih besar daripada daftar uji. QA baru melihat fiturnya setelah semuanya jadi. Setiap pertanyaan bagus yang ia punya datang ketika jawabannya sudah berupa bongkar pasang.') +
        fig('Satu putaran, kurang lebih satu hari', 'Contoh. Lima pertanyaan yang datang satu per satu berarti lima putaran.',
          row(node('Kode jadi'), arr(), node('Antre diuji'), arr(), node('Pertanyaan muncul', 'baru di sini', true), arr(), node('Bongkar lagi')),
          loop('Kembali ke antrean, tunggu giliran')) +
        p('Mudah sekali menyebut QA sebagai penyebab lamanya. Kalau diamati, ia hanya butuh beberapa menit untuk bertanya. Yang memakan hari adalah antrean dan pembongkaran, dan keduanya muncul karena pertanyaannya ditaruh di ujung.') },
      { id: 'dua-perbaikan', title: 'Dua perbaikan yang saling menguatkan', body:
        ol(b('Sebelum menyerahkan, belokkan ceritamu sendiri.') + ' Pilih dua dari empat pertanyaan tadi dan coba. Ini menangkap hal yang masih bisa kamu lihat sendiri.',
          b('Sebelum menulis kode, pinjam cerita orang lain.') + ' Ceritakan rencananya kepada QA dan catat pertanyaannya. Ini menangkap hal yang mustahil kamu lihat sendiri.') +
        p('Untuk kursi bioskop, pertanyaan “dua orang memilih kursi yang sama” akan mengubah rancangan sejak awal. Kursi perlu ditahan sebentar atas nama satu orang saat dipilih, dan penahanan itu dijaga oleh basis data. Memasang aturan ini di awal adalah satu keputusan. Memasangnya di akhir berarti menyentuh layar, server, dan penjelasan kepada penonton.') +
        p('Yang pertama bisa kamu mulai sendiri hari ini, tanpa meminta izin siapa pun. Yang kedua butuh waktu orang lain, jadi pakai untuk fitur yang benar-benar layak. Kalau keduanya berjalan, QA menerima fitur yang jalan lurusnya sudah bersih dan pertanyaan besarnya sudah terjawab.') },
      { id: 'batas', title: 'Jangan buang jalan lurusnya', body:
        p('Menguji yang kamu harapkan tetap perlu. Kalau pembelian biasa saja gagal, tidak ada gunanya memikirkan dua orang yang berebut. Jalan lurus dulu, baru belokan.',
          'Juga tidak setiap belokan layak dikejar. Untuk halaman yang hanya menampilkan jadwal film, satu orang atau seribu orang tidak banyak bedanya. Simpan tenagamu untuk bagian yang mengubah uang, stok, atau data milik orang lain.',
          'Setelah daftarnya hijau semua, ajukan satu pertanyaan penutup: “Siapa yang tidak ada di daftar ini?” Jawabannya adalah percobaan berikutnya.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w42-14-satu-jam-lawan-empat-menit',
    title: 'Satu Jam Kamu Menguji, Empat Menit Kemudian Rusak',
    excerpt: 'Kamu baru pergi mengambil kopi, dan dua HP sudah berdampingan di meja. Apa artinya kalah cepat seperti ini, dan bagaimana memanfaatkan menit-menit berikutnya.',
    tags: ['Pengujian', 'Kerja tim'],
    lead: 'Kopimu belum sempat dingin. QA memanggilmu, menunjuk dua layar yang menampilkan nomor antrean yang sama, dan kamu sadar tidak tahu jawabannya.',
    sections: [
      { id: 'meja', title: 'Dua HP, satu nomor', body:
        p('Fiturnya pengambilan nomor antrean puskesmas. Kamu sudah mencobanya seharian: ambil nomor, muncul 14. Ambil lagi dengan akun lain, muncul 15. Rapi. Sekarang di meja QA ada dua HP yang ditekan bersamaan, dan keduanya menampilkan 16.') +
        screens('Yang terlihat di meja QA', 'Dua pasien, dua layar yang sama-sama meyakinkan.',
          { name: 'HP pertama', state: 'ok', text: 'Nomor antrean Anda 16', button: 'Lihat jadwal' },
          { name: 'HP kedua', state: 'ok', text: 'Nomor antrean Anda 16', button: 'Lihat jadwal' }) +
        p('Bagian yang tidak nyaman: tidak ada pesan galat. Masing-masing layar tampak benar. Kesalahannya hanya terlihat kalau keduanya dijejerkan, dan selama ini kamu selalu memegang satu HP.') },
      { id: 'kalah', title: 'Apakah ini berarti kamu menguji dengan buruk?', body:
        p('Rasanya begitu, apalagi kalau ada rekan yang melihat. Bandingkan dulu apa yang dibawa masing-masing ke meja. Kamu membawa pengetahuan tentang cara kodenya bekerja, sehingga percobaanmu mengikuti alurnya. QA membawa daftar kejadian yang pernah merusak aplikasi lain. Ia langsung melompat ke sana.',
          'Jadi empat menit itu tidak dimulai dari nol. Di belakangnya ada bertahun-tahun ingatan tentang tempat aplikasi biasanya bocor. Kamu bisa meminjam ingatan itu, dan kebetulan pemiliknya sedang berdiri di sebelahmu.') +
        p('Lagi pula, menemukan masalah memang lebih cepat daripada membuktikan ketiadaannya. Kamu butuh satu jam untuk berjalan di seluruh rumah dan berkata semuanya baik. Orang lain butuh empat menit untuk menunjuk satu jendela yang tidak terkunci. Dua angka itu mengukur pekerjaan yang berbeda, jadi jangan dipakai untuk membandingkan kemampuan.') },
      { id: 'tanda', title: 'Tanda awal yang tadi terlewat', body:
        p('Kalau diingat lagi, ada petunjuk sebelum kamu menyerahkan fiturnya.') +
        ul('Kamu memakai satu perangkat sepanjang waktu.',
          'Daftar percobaanmu bertambah panjang, tetapi langkahnya tetap sama.',
          'Kamu tidak menemukan satu masalah pun. Untuk fitur baru yang mengubah data bersama, hasil sebersih itu patut dicurigai.',
          'Ada satu pertanyaan kecil yang sempat lewat, seperti “kalau barengan gimana ya”, lalu kamu tepis karena ingin cepat selesai.') +
        p('Yang terakhir paling layak diperhatikan. Pertanyaan yang kamu tepis sering muncul kembali lewat mulut orang lain.') },
      { id: 'menit', title: 'Pakai sepuluh menit berikutnya', body:
        story('Dari kaget ke mengerti', 'Pembagian menitnya contoh.',
          { at: 'Menit 1', title: 'Akui belum tahu', text: '“Aku belum pernah coba itu.” Kalimat ini membuka pintu.' },
          { at: 'Menit 2–4', title: 'Minta diulang', text: 'Lihat dengan mata sendiri. Seberapa bersamaan harus ditekan?' },
          { at: 'Menit 5–7', title: 'Periksa datanya', text: 'Berapa baris yang tersimpan? Dua pasien bernomor 16, atau satu tertimpa?', tag: 'paling penting' },
          { at: 'Menit 8–9', title: 'Tanya asal idenya', text: '“Apa yang membuatmu mencoba dua HP?”', mood: 'up' },
          { at: 'Menit 10', title: 'Minta satu lagi', text: '“Selain ini, apa yang biasanya kamu coba untuk fitur antrean?”', mood: 'up' }) +
        p('Pertanyaan di menit kelima memisahkan masalah tampilan dari masalah data. Kalau dua pasien benar-benar tersimpan dengan nomor yang sama, petugas loket yang akan menanggungnya pagi-pagi.') +
        p('Pertanyaan di menit terakhir sering memberi hasil paling banyak. Mungkin jawabannya: pasien yang membatalkan nomor, antrean yang berganti hari pada tengah malam, atau petugas yang memanggil nomor saat pasiennya baru mengambil. Catat semuanya. Sebagian bisa kamu coba sendiri sebelum menyerahkan perbaikannya, sehingga putaran berikutnya tidak dimulai dengan kejutan yang sama.') },
      { id: 'sebab', title: 'Apa yang sedang terjadi di balik layar', body:
        p('Aplikasi bertanya nomor terakhir berapa, mendapat 15, lalu menyimpan 16. Kalau dua permintaan bertanya sebelum salah satunya sempat menyimpan, keduanya mendapat jawaban 15. Di laptopmu jaraknya terlalu pendek untuk terlihat. Pada jam delapan pagi, saat puluhan orang membuka aplikasi sekaligus, jarak pendek itu sering terisi.',
          'Perbaikannya ada di tempat penyimpanan data: biarkan basis data yang membagikan nomor dalam satu langkah, dan pasang aturan unik supaya nomor yang sama untuk hari dan poli yang sama ditolak. Memperlambat tombol di layar tidak menolong, karena dua HP tidak saling tahu.') },
      { id: 'jangan', title: 'Dua reaksi yang perlu dihindari', body:
        p('Reaksi pertama adalah menjelaskan betapa kecil kemungkinannya. Mungkin memang kecil, tetapi di puskesmas yang ramai, kejadian kecil punya banyak kesempatan.',
          'Reaksi kedua adalah menyerah: “Ya sudah, lain kali langsung kamu saja yang uji.” Terdengar rendah hati, tetapi QA akan kehabisan waktu untuk hal dasar dan tidak sempat lagi memikirkan dua HP.',
          'Yang lebih baik ada di tengah. Tulis “dua perangkat, tekan bersamaan” di daftar ujimu sendiri. Pada fitur antrean berikutnya, kamu yang akan menemukannya, dan QA bisa memakai empat menitnya untuk sesuatu yang lebih licik.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w42-15-titik-buta-pembuat-kode',
    title: 'Titik Buta yang Sama Saat Menulis dan Saat Menguji',
    excerpt: 'Kemungkinan yang tidak terpikir waktu menulis kode juga tidak terpikir waktu mengujinya. Karena itu mata kedua lebih berguna daripada jam kedua.',
    tags: ['Pengujian', 'Cara berpikir'],
    lead: 'Coba cari kacamata yang sedang kamu pakai. Titik buta bekerja mirip: ia ikut ke mana pun kamu menoleh, termasuk ketika kamu menoleh untuk memeriksa pekerjaan sendiri.',
    sections: [
      { id: 'prinsip', title: 'Satu kepala, dua tugas', body:
        p('Kode lahir dari sebuah bayangan. Kamu membayangkan orang tua membuka aplikasi sekolah, memilih anaknya, membaca nilai, lalu menutupnya. Setiap cabang dalam kode menjawab kemungkinan yang ada di bayangan itu.',
          'Ketika berpindah ke pengujian, kamu berganti tugas dan tetap memakai kepala yang sama. Orang tua dengan dua anak di sekolah yang sama tidak muncul saat menulis, jadi ia juga tidak muncul di daftar uji. ' + b('Kode dan pengujiannya berbagi lubang yang sama') + ', sehingga keduanya terlihat cocok satu sama lain.') +
        iceberg('Pengujian oleh pembuatnya sendiri', 'Bagian bawah tidak terasa hilang, karena memang tidak pernah terpikir.', 'Kasus yang terpikir saat menulis kode',
          'Orang tua dengan dua anak', 'Anak yang pindah kelas di tengah semester', 'Wali yang bukan orang tua', 'Guru yang mengubah nilai saat halamannya terbuka') },
      { id: 'kenapa', title: 'Mengapa tidak terasa', body:
        p('Titik buta tidak mengirim tanda. Kalau kamu lupa sesuatu yang pernah kamu tahu, ada rasa mengganjal. Kalau sesuatu tidak pernah terpikir, yang terasa justru lengkap. Karena itu keyakinan “semua sudah kuuji” hampir tidak memberi informasi tentang apa yang belum diuji.',
          'Pengetahuanmu ikut memperparahnya. Kamu tahu tombol itu lambat, jadi kamu menunggu. Kamu tahu urutan yang benar, jadi kamu tidak pernah menekan yang salah. Tanpa sadar tanganmu menghindari bagian yang rapuh, seperti orang yang selalu melompati anak tangga reyot di rumahnya sendiri.') },
      { id: 'tes-otomatis', title: 'Tes otomatis tidak lolos dari masalah ini', body:
        p('Menulis tes memang membantu, terutama untuk menjaga agar hal yang sudah benar tidak rusak. Hanya saja, tes yang kamu tulis berasal dari kepala yang sama juga. Kalau fungsimu menganggap satu wali punya satu anak, tesnya kemungkinan besar memakai data seperti itu:') +
        pre('const wali = { nama: "Ibu A", anak: ["Rani"] };\nharapkan(nilaiUntuk(wali)).sama(88);') +
        p('Tes itu hijau, dan benar. Ia hanya tidak pernah bertanya apa yang terjadi kalau isi ' + c('anak') + ' ada dua. Seratus tes yang memakai data serupa memberi seratus centang untuk satu pertanyaan.') },
      { id: 'lain', title: 'Dapur dan percetakan sudah tahu', body:
        p('Penulis resep yang mencicipi masakannya sendiri jarang menemukan masalah di resepnya. Tangannya mengoreksi tanpa disuruh: api dikecilkan sebelum gosong, garam ditambah karena terasa kurang. Koreksi itu tidak pernah tertulis. Baru ketika tetangga mencoba dengan patuh, ketahuan bahwa “masak sampai matang” tidak menjelaskan apa-apa.',
          'Percetakan memisahkan penulis dari pembaca naskah akhir karena alasan yang sama. Penulis membaca apa yang ia maksud, sedangkan pembaca lain membaca apa yang tercetak. Pada kata yang hilang, perbedaannya langsung kelihatan.') +
        p('Keduanya tidak menganggap hal ini sebagai kelemahan pribadi. Mereka menganggapnya sifat pekerjaan, lalu menyediakan tempat untuk orang kedua dalam alurnya. Tidak ada yang bertanya mengapa penulisnya tidak menemukan sendiri.') },
      { id: 'mendapat', title: 'Cara mendapatkan cerita yang berbeda', body:
        p('Kalau masalahnya ada pada kepala yang sama, jalan keluarnya adalah mendatangkan sesuatu dari luar kepala itu. Dari yang paling kuat:') +
        dots('Seberapa jauh dari kepalamu sendiri', 'Perbandingan kasar untuk memilih, tanpa pengukuran.',
          ['Orang yang tidak ikut membuat', 5, 'QA, rekan tim lain, calon pengguna.'],
          ['Catatan bug lama', 4, 'Kejadian yang sungguh pernah lolos.'],
          ['Daftar periksa bersama', 3, 'Pengalaman orang lain yang dibekukan.'],
          ['Dirimu besok pagi', 2, 'Sedikit lebih asing daripada dirimu sore ini.'],
          ['Dirimu sejam lagi', 1, 'Hampir orang yang sama.']) +
        p('Bertanya kepada orang lain juga paling cepat. Ceritakan fiturnya dalam satu menit, lalu tanya, “Apa yang langsung terpikir bakal rusak?” Jawaban spontan lebih berguna daripada jawaban yang dipikirkan lama, karena kamu sedang mencari sudut yang belum tersaring.') },
      { id: 'retak', title: 'Batas prinsip ini', body:
        p('Titik buta bukan alasan untuk berhenti menguji sendiri. Kamu tetap paling cepat menemukan kesalahan yang jelas, dan kamu satu-satunya yang tahu bagian kode mana yang ditulis dengan ragu. Tunjukkan bagian ragu itu kepada penguji. Itu petunjuk yang tidak ia miliki.',
          'Orang lain juga membawa titik butanya sendiri. QA yang sudah tiga tahun menguji aplikasi yang sama perlahan menjadi seakrab kamu. Itu sebabnya sesekali orang yang benar-benar baru, misalnya pegawai tata usaha yang belum pernah melihat aplikasinya, bisa menemukan hal yang dilewatkan kalian berdua.',
          'Jadi saat berikutnya kamu merasa pengujiannya sudah lengkap, jangan percaya dan jangan panik. Cukup cari satu kepala lain, dan beri ia satu menit.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w42-16-kan-sudah-ada-qa',
    title: 'Mitos: “Kan Ada QA, Aku Tidak Perlu Menguji”',
    excerpt: 'Menyerahkan fitur yang belum dibuka sekali pun membuat QA sibuk dengan hal yang terlihat dalam satu menit. Yang sulit jadi tidak sempat dicari siapa pun.',
    tags: ['Pengujian', 'Tanggung jawab'],
    lead: 'QA menekan tombol Simpan. Tidak terjadi apa-apa. Ia menekan lagi, menulis catatan, mengembalikan tiket, lalu mengambil pekerjaan lain. Setengah hari hilang untuk sesuatu yang bisa kamu lihat dalam satu ketukan.',
    sections: [
      { id: 'logika', title: 'Logika yang kedengarannya rapi', body:
        p('Pembagian kerja memang masuk akal: kamu menulis, orang lain menguji. Di banyak kantor, ada tim dan kolom tersendiri di papan untuk itu. Kalau penguji lebih jeli daripada kamu, bukankah lebih efisien kalau semua pengujian diserahkan kepadanya?',
          'Tambahkan tenggat yang mepet, dan godaannya makin kuat. Kode selesai jam empat, tiket dipindah jam empat lewat satu menit. Rasanya kamu sudah menyelesaikan bagianmu.',
          'Yang tidak ikut dihitung adalah ' + b('apa yang dikerjakan QA dengan waktunya') + '. Perhatiannya terbatas. Setiap menit yang habis untuk tombol yang mati adalah menit yang tidak dipakai mencari masalah yang benar-benar sulit.') },
      { id: 'biaya', title: 'Satu hari kerja, dua cara memakainya', body:
        p('Ambil contoh aplikasi pencatatan panen untuk kelompok tani. Fitur barunya: mencatat berat gabah per petani. Perkiraan jamnya hanya untuk membandingkan.') +
        table(['Kegiatan QA', 'Kamu tidak mencoba dulu', 'Kamu mencoba lima menit'],
          ['Menunggu tiket yang kembali', '3 jam', 'hampir tidak ada'],
          ['Menguji jalan lurus', '2 jam', '30 menit'],
          ['Berat nol, koma, dan satuan kuintal', '1 jam', '2 jam'],
          ['Dua pencatat di lumbung yang sama', 'tidak sempat', '2 jam'],
          ['Sinyal hilang di sawah', 'tidak sempat', '2 jam']) +
        p('Dua baris terakhir adalah tempat data panen bisa hilang. Pada kolom tengah, tidak ada yang memeriksanya, dan tidak ada juga yang tahu bahwa itu tidak diperiksa. Laporannya tetap berbunyi “sudah diuji”.') +
        p('Lihat juga siapa yang menanggungnya. Pencatat di lumbung bekerja di depan petani yang menunggu hasil timbangan. Kalau angkanya hilang karena sinyal, ia harus menimbang ulang atau menebak, dan kepercayaan petani kepada catatan itu ikut berkurang.') },
      { id: 'lapis', title: 'Saringan kasar dan saringan halus', body:
        stack('Pasir disaring dua kali', 'Kalau saringan pertama dilewati, saringan halus tersumbat batu.',
          { name: 'Pengujian oleh QA', does: 'Mencari kejadian yang tidak terpikir, pada data dan urutan yang rumit.', without: 'kejutan ditemukan pengguna' },
          { name: 'Tes otomatis', does: 'Menjaga agar yang sudah benar tidak rusak diam-diam.', without: 'hal lama harus dicoba ulang dengan tangan' },
          { name: 'Percobaanmu sendiri', does: 'Memastikan fiturnya hidup dan jalan lurusnya bekerja.', without: 'semua lapisan di atasnya sibuk dengan hal dasar' }) +
        p('Ada alasan lain mengapa lapisan paling bawah harus dikerjakan olehmu. Kamu masih mengingat kodenya. Menemukan tombol mati lima menit setelah menulisnya berarti perbaikan lima menit. Menemukannya besok berarti membaca ulang semuanya dari awal.') },
      { id: 'cukup', title: 'Berapa banyak yang cukup?', body:
        p('Kamu tidak diminta menjadi penguji kedua. Batas minimumnya ringan:') +
        ol(b('Buka fiturnya di aplikasi yang sesungguhnya.') + ' Lolos di editor atau lolos kompilasi belum menunjukkan apa pun tentang layar.',
          b('Jalani satu jalan lurus sampai selesai,') + ' termasuk memeriksa apakah datanya benar-benar tersimpan.',
          b('Coba satu jalan bengkok.') + ' Kosongkan kolomnya, atau mundur di tengah.',
          b('Tulis apa yang belum kamu coba.') + ' Ini bagian yang paling dihargai.') +
        quote('“Sudah kucoba: catat berat, ubah, hapus. Kolom kosong ditolak. Belum kucoba: koneksi putus dan dua pencatat bersamaan. Aku agak ragu di pembulatan kuintal, tolong dilihat.”') +
        p('Dengan catatan seperti itu, QA bisa mulai dari tempat yang tidak terjangkau olehmu. Bahkan keraguanmu menjadi petunjuk arah.') +
        p('Kalimat “aku agak ragu” sering terasa seperti pengakuan lemah, padahal nilainya tinggi. Tidak ada orang lain yang tahu bagian mana yang kamu tulis sambil mengernyit. Menyembunyikannya hanya menunda penemuan yang sama ke hari yang lebih sibuk.') },
      { id: 'benar', title: 'Kapan sebaiknya memang diserahkan', body:
        p('Ada pengujian yang wajar kamu lepaskan. Mencoba di puluhan jenis HP, menguji dengan pembaca layar oleh orang yang terlatih, atau memeriksa ketahanan saat ribuan orang masuk bersamaan butuh alat dan keahlian khusus. Mengerjakannya setengah-setengah hanya memberi rasa aman palsu.',
          'Kadang kamu juga sengaja menyerahkan pekerjaan yang belum jadi, misalnya untuk meminta pendapat tentang arahnya. Itu sah, asalkan disebut dengan jelas: “Ini belum siap diuji, aku cuma mau tahu alurnya masuk akal atau tidak.” Yang merepotkan adalah pekerjaan setengah jadi yang diberi label selesai.',
          'Dan kalau timmu tidak punya QA sama sekali, mitos ini langsung runtuh. Pengujinya tinggal kamu dan pengguna, dan pengguna tidak pernah melamar pekerjaan itu.') },
      { id: 'mulai', title: 'Mulai dari satu ketukan', body:
        p('Sebelum memindahkan kartu berikutnya, buka fiturnya di HP dan pakai seperti orang yang baru memasangnya. Lima menit saja. Kalau semuanya baik, kamu kehilangan lima menit. Kalau tombolnya mati, kamu baru saja menghemat setengah hari milik orang lain, dan sedikit rasa malu milikmu sendiri.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w42-17-empat-jalan-bengkok',
    title: 'Empat Jalan Bengkok yang Bisa Dicoba dalam Lima Belas Menit',
    excerpt: 'Mundur, tekan dua kali, pakai dua perangkat, putus jaringan. Praktik lengkap pada fitur isi pulsa, dengan cara mencocokkan layar dan data yang tersimpan.',
    tags: ['Pengujian', 'Praktik'],
    lead: 'Fiturmu bekerja kalau dipakai dengan tertib. Sekarang giliran memakainya seperti orang yang terburu-buru, ragu, dan sedang berada di dalam angkot.',
    sections: [
      { id: 'siapkan', title: 'Dua hal yang diamati', body:
        p('Kita pakai fitur isi pulsa di aplikasi dompet: pilih nominal 25.000, tekan Bayar, saldo berkurang, pulsa masuk. Saldo awalnya 100.000. Semua angka di sini contoh.',
          'Untuk setiap percobaan, catat dua hal: ' + b('apa yang terlihat di layar') + ' dan ' + b('apa yang tersimpan di data') + '. Kalau hanya melihat layar, kamu akan melewatkan bug yang paling mahal, yaitu ketika layarnya tenang dan datanya kacau.',
          'Siapkan dua perangkat, atau satu HP dan satu emulator, dengan akun yang sama. Buka juga tempat untuk melihat datanya, entah tabel transaksi atau halaman admin.') },
      { id: 'mundur', title: 'Jalan 1: mundur, lalu masuk kembali', body:
        p('Pilih nominal, masuk ke halaman bayar, tekan kembali, ganti nominal menjadi 50.000, lalu maju lagi. Cobalah juga menekan kembali ' + b('setelah') + ' pembayaran berhasil.') +
        ul('Nominal yang tampil harus 50.000, dan yang ditagihkan juga 50.000.',
          'Setelah berhasil, tombol kembali tidak boleh membawa orang ke halaman bayar yang masih aktif.',
          'Tidak boleh ada transaksi gantung untuk 25.000 yang ditinggalkan.') +
        p('Masalah yang sering muncul: halaman bayar menyimpan pilihan lama. Layarnya sudah menulis 50.000, tetapi permintaan yang dikirim masih 25.000.') +
        p('Untuk memeriksanya, jangan berhenti di tulisan di layar. Selesaikan pembayarannya, lalu buka riwayat transaksi dan lihat angka yang benar-benar tercatat.') },
      { id: 'dobel', title: 'Jalan 2: tekan tombol utama dua kali', body:
        p('Ketuk Bayar secepat mungkin dua kali. Lalu periksa datanya: satu transaksi atau dua? Saldo tersisa 75.000 atau 50.000?',
          'Mematikan tombol setelah ketukan pertama membantu, tetapi belum cukup. Permintaan bisa terkirim ulang oleh jaringan atau oleh orang yang membuka ulang aplikasinya. Pengaman yang kuat ada di server. Setiap niat membayar diberi satu tanda pengenal, dan tanda yang sama hanya boleh diproses sekali:') +
        pre('// dibuat sekali saat halaman bayar dibuka\nconst kunci = buatKunciUnik();\n\n// setiap percobaan memakai kunci yang sama\nbayar({ nominal: 25000, kunci });') +
        p('Kalau server menerima kunci yang sudah pernah selesai, ia mengembalikan hasil yang lama tanpa memotong saldo lagi.') +
        p('Kunci itu harus dibuat baru ketika orang memulai pembelian yang memang berbeda. Kalau tidak, orang yang sengaja membeli pulsa 25.000 untuk dua nomor akan ditolak pada pembelian kedua, dan kamu menukar satu bug dengan bug lain.') },
      { id: 'dua', title: 'Jalan 3: dua perangkat, satu akun', body:
        p('Buat saldonya hanya cukup untuk satu pembelian, misalnya 30.000. Buka halaman bayar di kedua perangkat, lalu tekan Bayar bersamaan. Satu harus berhasil dan satu harus ditolak dengan penjelasan. Saldo akhirnya 5.000, dan tidak pernah minus.',
          'Coba juga versi yang lebih santai: beli di HP pertama, lalu lihat HP kedua yang masih terbuka. Kalau ia terus menampilkan saldo lama tidak apa-apa, asalkan server menolak ketika saldonya ternyata tidak cukup.') },
      { id: 'putus', title: 'Jalan 4: matikan jaringan setelah menekan', body:
        p('Tekan Bayar, lalu segera nyalakan mode pesawat. Ini percobaan yang paling banyak mengungkap. Aplikasi tidak tahu apakah permintaannya sampai, jadi ia tidak boleh mengaku tahu.') +
        screens('Tiga jawaban saat jaringan putus', 'Hanya yang terakhir jujur dan memberi jalan.',
          { name: 'Berputar terus', state: 'loading', text: 'Memproses…' },
          { name: 'Salah kabar', state: 'error', text: 'Pembayaran gagal', button: 'Bayar lagi' },
          { name: 'Jujur', state: 'empty', text: 'Belum ada kabar. Kami cek statusnya.', button: 'Cek status' }) +
        p('Layar tengah berbahaya. Kalau saldonya sebenarnya sudah terpotong, tombol “Bayar lagi” mengajak orang membayar dua kali. Nyalakan lagi jaringannya, lalu pastikan aplikasi menemukan hasil yang sebenarnya.') +
        p('Ulangi sekali lagi dengan jeda yang berbeda. Mematikan jaringan sebelum permintaan terkirim dan sesudahnya menghasilkan dua keadaan yang tampak sama di layar, padahal di server yang satu tidak pernah terjadi. Aplikasi yang baik sampai pada jawaban yang benar untuk keduanya setelah jaringannya pulih.',
          'Coba juga menutup aplikasinya saat status masih belum jelas. Ketika dibuka lagi, orang harus bisa menemukan transaksi itu di riwayat, lengkap dengan tulisan bahwa hasilnya sedang diperiksa.') },
      { id: 'catat', title: 'Catat, lalu cocokkan', body:
        table(['Jalan', 'Di layar', 'Di data', 'Cocok?'],
          ['Mundur', 'Nominal 50.000', 'Tagihan 50.000', 'Ya'],
          ['Tekan dua kali', 'Berhasil', 'Dua transaksi', 'Tidak'],
          ['Dua perangkat', 'Satu ditolak', 'Saldo 5.000', 'Ya'],
          ['Jaringan putus', '“Gagal”', 'Saldo terpotong', 'Tidak']) +
        p('Baris yang tidak cocok adalah bug yang kamu temukan sebelum siapa pun. Dua dari empat pada percobaan pertama itu hal biasa, jadi jangan berkecil hati.') +
        checks('Sebelum menyerahkan ke QA',
          'Mundur dan maju lagi memakai pilihan terbaru.',
          'Ketukan ganda menghasilkan satu transaksi.',
          'Dua perangkat tidak bisa menghabiskan saldo yang sama.',
          'Jaringan putus tidak membuat layar berbohong.',
          'Hasil keempatnya kutulis di tiket.') +
        p('Keempat jalan ini cocok untuk fitur yang mengirim atau mengubah data. Untuk halaman yang hanya dibaca, jalan pertama dan keempat saja sudah cukup. Kalau percobaan yang sama terus kamu ulang, ubah menjadi tes otomatis supaya lima belas menit itu bisa dipakai mencari jalan kelima.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w42-18-yang-selalu-lupa-kamu-uji',
    title: 'Apa yang Selalu Lupa Kamu Uji?',
    excerpt: 'Setiap orang punya satu jenis percobaan yang terus terlewat. Telusuri lewat riwayat temuanmu, lalu ubah menjadi satu kebiasaan yang tidak bergantung pada ingatan.',
    tags: ['Refleksi', 'Pengujian'],
    lead: 'Ada yang selalu lupa akun kosong. Ada yang lupa layar kecil, ada yang lupa orang kedua. Punyamu apa? Kalau langsung bisa menjawab, kamu sudah setengah jalan.',
    sections: [
      { id: 'cari', title: 'Titik buta tidak bisa dicari dengan merenung', body:
        p('Duduk diam sambil bertanya “apa yang kulupakan?” jarang berhasil, karena yang terlupa memang tidak hadir di kepala. Kamu butuh jejak yang ditinggalkannya. Untungnya jejak itu tercatat rapi: di temuan orang lain atas pekerjaanmu.',
          'Kumpulkan sepuluh sampai lima belas temuan terakhir, dari QA, dari rekan yang meninjau kode, atau dari pengguna. Di samping masing-masing, tulis dua atau tiga kata tentang ' + b('keadaan') + ' yang memicunya: “data kosong”, “nama panjang”, “dua orang”, “kembali setelah lama”.',
          'Lalu hitung kata yang paling sering muncul.') +
        p('Jangan menilai temuannya dulu, dan jangan memisahkan yang besar dari yang kecil. Temuan kecil pun lahir dari keadaan tertentu, dan justru yang kecil sering dianggap terlalu sepele untuk dihitung sampai kamu melihatnya muncul enam kali.') },
      { id: 'jenis', title: 'Kenali jenisnya', body:
        table(['Yang berulang', 'Mungkin karena', 'Percobaan penawarnya'],
          ['Data kosong', 'Akun ujimu sudah lama dan penuh isi', 'Mulai dari akun yang baru dibuat'],
          ['Data yang ekstrem', 'Kamu selalu mengetik “tes”', 'Pakai nama dan alamat sungguhan yang panjang'],
          ['Orang kedua', 'Kamu selalu bekerja sendirian', 'Pinjam HP rekan sepuluh menit'],
          ['Waktu', 'Kamu menguji semuanya dalam satu duduk', 'Tinggalkan aplikasi terbuka, kembali setelah makan'],
          ['Layar lain', 'HP-mu bagus dan besar', 'Coba di HP termurah yang ada di kantor'],
          ['Hak akses', 'Akunmu selalu admin', 'Masuk sebagai peran yang paling terbatas']) +
        p('Kolom tengah menarik untuk diperhatikan. Sebagian besar titik buta lahir dari peralatan dan kebiasaan kerja, dan hanya sedikit yang berasal dari sifat. Orang yang selalu memakai akun admin tidak ceroboh. Ia hanya tidak pernah diberi kesempatan melihat halaman yang ditolak.') },
      { id: 'siapa', title: 'Siapa yang selama ini menunjukkannya?', body:
        p('Jawab dengan nama. Kalau selalu orang yang sama, ada dua hal yang bisa kamu lihat.',
          'Yang baik: orang itu mengenal pola kerjamu, dan ia sudah lama menjagamu. Mungkin ia belum pernah mendengar bahwa kamu menyadarinya.',
          'Yang rapuh: penjagaannya bergantung pada satu orang. Kalau ia cuti atau pindah, titik butamu kembali terbuka tanpa ada yang memberi tahu.') +
        cycle('Dari titik buta ke kebiasaan', 'Tujuannya memindahkan penjagaan dari ingatan seseorang ke tempat yang tidak bisa lupa.', 'Lupa',
          ['Ditemukan orang lain.', 'Temuannya kamu perbaiki.'],
          ['Kamu mencatat jenisnya.', 'Dua atau tiga kata cukup.'],
          ['Jenisnya berulang.', 'Sekarang ia punya nama.'],
          ['Dipasang di alat.', 'Akun uji, daftar periksa, atau tes otomatis.']) +
        p('Pikirkan juga apakah kamu melakukan hal serupa untuk orang lain. Besar kemungkinan ada titik buta rekanmu yang selalu kamu tangkap tanpa pernah memberitahunya. Menyebutnya dengan ramah, lengkap dengan dua contoh, adalah hadiah yang murah.') },
      { id: 'tingkat', title: 'Seberapa kuat penjagaanmu sekarang?', body:
        p('Untuk satu titik buta yang sudah kamu temukan, pilih kalimat yang paling cocok:') +
        ul(b('“Aku akan lebih hati-hati.”') + ' Ini niat. Ia bertahan sampai hari yang sibuk, dan justru di hari sibuk titik buta bekerja.',
          b('“Aku punya catatan di meja.”') + ' Lebih baik. Periksa apakah catatannya masih kamu lihat, atau sudah menjadi bagian dari dinding.',
          b('“Daftarnya menempel di tiket.”') + ' Bagus. Ia muncul pada saat yang tepat tanpa harus diingat.',
          b('“Alatnya yang mengingatkan.”') + ' Paling kuat. Misalnya data uji yang otomatis berisi satu akun kosong, atau tes yang selalu memakai nama 60 huruf.') +
        p('Naik satu tingkat saja sudah cukup untuk sekarang. Melompat langsung ke yang terakhir sering berakhir sebagai proyek yang tidak pernah selesai.') },
      { id: 'jujur', title: 'Kalau kamu tidak menemukan apa-apa', body:
        p('Ada dua kemungkinan. Temuannya memang tersebar tanpa pola, dan itu kabar baik. Atau jumlahnya terlalu sedikit untuk dibaca, karena belum banyak orang yang memeriksa pekerjaanmu.',
          'Untuk membedakannya, minta satu orang menguji fitur terakhirmu selama sepuluh menit tanpa penjelasan apa pun. Duduk di sebelahnya, jangan memegang HP-nya, dan catat setiap kali kamu ingin berkata “eh, jangan yang itu dulu”. Kalimat yang kamu tahan itu menunjuk tepat ke titik butamu.') },
      { id: 'langkah', title: 'Satu langkah untuk fitur berikutnya', body:
        p('Tulis kalimat ini dan isi titik-titiknya: “Aku sering lupa menguji [keadaan], jadi sebelum menyerahkan aku akan [tindakan yang bisa dilihat orang lain].”',
          'Contohnya: “Aku sering lupa menguji hak akses terbatas, jadi sebelum menyerahkan aku akan menempel satu tangkapan layar dari akun kasir.” Tangkapan layarnya bisa dilihat, sehingga orang lain tahu kalau kamu melewatkannya.',
          'Terakhir, beri tahu orang yang biasanya menemukan titik butamu. “Mulai sekarang yang ini kucek duluan. Kalau masih lolos, tolong tegur.” Ia akan senang mendengarnya, dan punya waktu untuk menemukan titik buta yang berikutnya.') },
    ],
  },
];
