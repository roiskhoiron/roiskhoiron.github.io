import { p, ul, ol, b, c, pre, table, fig, node, arr, row, story, vs, checks, quote, chat, halve, iceberg, anatomy, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w23-25-mencari-commit-pertama-yang-rusak',
    title: 'Dulu Benar, Sekarang Salah: Belah Riwayatnya',
    excerpt: 'Kalau versi lama menghitung dengan benar dan versi sekarang tidak, ada satu commit saat semuanya berubah. Begini git bisect menemukannya, repotnya juga.',
    tags: ['Git', 'Debugging'],
    lead: 'Membelah jalur data memberi tahu bagian mana yang salah. Membelah waktu memberi tahu sejak kapan, dan sering kali itu petunjuk yang sama kuatnya.',
    sections: [
      { id: 'waktu', title: 'Pertanyaan yang sama untuk sumbu waktu', body:
        p('Kasir sebuah rumah makan melapor bahwa pajak di struk kurang beberapa rupiah. Kamu memasang versi dua minggu lalu, memasukkan pesanan yang sama, dan pajaknya tepat. Versi sekarang salah. Di antara keduanya ada 64 commit.',
          'Bentuk masalahnya sudah kamu kenal. Ada ujung yang benar, ada ujung yang salah, dan ada satu tempat perubahan di antaranya. Kotak-kotaknya sekarang berupa commit, dan urutannya sudah disusun oleh Git.',
          'Membaca 64 commit satu per satu bisa menghabiskan sehari, dan kamu tetap harus menebak mana yang mencurigakan dari pesannya. Membelahnya hanya butuh sekitar enam jawaban.') },
      { id: 'kerja', title: 'Apa yang dilakukan git bisect', body:
        p('Kamu menyebut satu commit yang salah dan satu yang benar. Git memindahkan kodemu ke commit di tengah. Kamu menjalankan pemeriksaan, lalu menjawab ' + c('good') + ' atau ' + c('bad') + '. Git membuang separuh sisanya dan memilih tengah yang baru.') +
        halve('Dari 64 tersangka menjadi satu', 'Angka di batang adalah commit yang masih mungkin. Dalam praktik jumlahnya bisa selisih sedikit.',
          [64, 'Belum ada jawaban'], [32, 'Jawaban pertama'], [16, 'Jawaban kedua'], [8, 'Jawaban ketiga'], [4, 'Jawaban keempat'], [2, 'Jawaban kelima'], [1, 'Jawaban keenam']) +
        p('Git tidak membaca kodemu dan tidak tahu apa itu pajak. Ia hanya mengurus pembagiannya. Mutu hasilnya sepenuhnya bergantung pada kejujuran jawabanmu di setiap langkah.') },
      { id: 'nyata', title: 'Enam langkah di kertas, satu sore di dunia nyata', body:
        p('Setiap commit adalah aplikasi yang utuh pada masanya. Pindah ke sana bisa berarti memasang ulang paket, menyusun ulang basis data, dan menunggu proses build. Kalau satu putaran butuh 25 menit, enam putaran memakan dua setengah jam, dan selama itu direktori kerjamu tidak bisa dipakai untuk hal lain.') +
        table(['Gangguan', 'Yang bisa dilakukan'],
          ['Commit tidak bisa dijalankan', 'Jawab git bisect skip, Git mencari tetangganya'],
          ['Struktur basis data berbeda', 'Siapkan data uji yang bisa dibuat ulang dengan satu perintah'],
          ['Build terlalu lama', 'Uji satu fungsi saja kalau bugnya bisa dipicu dari sana'],
          ['Butuh komputer untuk kerja lain', 'Pakai git worktree di direktori terpisah'],
          ['Salah menjawab', 'Simpan git bisect log, perbaiki, putar ulang']) +
        p('Terlalu banyak ' + c('skip') + ' di sekitar tempat kejadian membuat hasilnya kabur. Git akan menyebut beberapa calon karena memang tidak punya cukup jawaban untuk memilih satu.') },
      { id: 'hasil', title: 'Saat satu nama commit muncul', body:
        p('Menjelang sore, layar menampilkan satu commit: “Pindahkan hitungan pajak dari kasir ke server.” Isinya sembilan berkas. Kamu belum tahu baris mana yang salah, tetapi pencarianmu menyusut dari seluruh aplikasi menjadi satu perubahan dengan satu tujuan.',
          'Petunjuk lain datang gratis bersamanya. Pesan commit menceritakan niatnya. Tanggalnya bisa dicocokkan dengan laporan pertama. Diskusi di permintaan penggabungannya mungkin memuat asumsi yang waktu itu dianggap aman, misalnya urutan pembulatan.',
          'Bandingkan tanggal commit dengan tanggal rilis. Kode bisa masuk dua minggu lalu dan baru dipakai kasir kemarin. Kalau laporan pertama datang ' + b('sebelum') + ' perubahan itu dirilis, ada sesuatu yang belum cocok dan perlu diperiksa ulang.') },
      { id: 'gabung', title: 'Kapan memilih waktu, kapan memilih jalur', body:
        ul('Pilih waktu kalau kamu yakin pernah ada versi yang benar dan pemeriksaannya mudah diulang.',
          'Pilih jalur kalau fiturnya memang belum pernah benar, atau versi lama tidak bisa dijalankan lagi.',
          'Pakai keduanya kalau perlu. Jalur menunjukkan bagian hitungannya, dan riwayat bagian itu mungkin hanya berisi lima commit.') +
        p('Gabungan terakhir sering paling hemat. ' + c('git bisect') + ' menerima batasan direktori, sehingga hanya commit yang menyentuh bagian itu yang ikut dibelah. Hati-hati memakainya kalau penyebabnya mungkin datang dari tempat lain, misalnya pembaruan pustaka.') },
      { id: 'luar', title: 'Yang tidak tersimpan di riwayat', body:
        p('Sebelum memulai, pastikan versi lama benar-benar benar dengan data yang sama hari ini. Kalau versi lama ikut salah, penyebabnya tidak ada di kode. Mungkin tarif pajak di pengaturan diubah, layanan luar berganti perilaku, atau datanya yang berbeda. Lima menit untuk memastikan ujung kiri bisa menyelamatkan sore yang panjang.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w23-26-enam-puluh-empat-tersangka',
    title: 'Enam Puluh Empat Tersangka, Satu di Antaranya Kamu',
    excerpt: 'Git menyebut satu commit sebagai awal kerusakan, dan nama pembuatnya adalah namamu. Ini yang layak dikerjakan dalam sepuluh menit pertama setelahnya.',
    tags: ['Git', 'Kebiasaan kerja'],
    lead: 'Benar. Salah. Salah. Benar. Kamu menjawab dengan yakin sampai baris terakhir muncul, lalu bersandar di kursi.',
    sections: [
      { id: 'momen', title: 'Baris yang membuat ruangan hening', body:
        p('Aplikasi cuti kantor menghitung sisa cuti karyawan kurang satu hari. Versi bulan lalu benar. Setelah hampir dua jam menjawab pertanyaan Git, layarmu menampilkan hasil:') +
        pre('a41f9c2 is the first bad commit\nAuthor: Kamu\nDate:   Selasa sore\n\n    Rapikan hitungan hari libur') +
        p('Kamu ingat commit itu. Kamu bahkan ingat merasa puas setelah menulisnya. Kodenya menjadi lebih pendek dan lebih enak dibaca. Dan sejak hari itu, setiap orang yang cutinya melewati tanggal merah kehilangan satu hari.') },
      { id: 'terjadi', title: 'Tiga perasaan yang datang bersamaan', body:
        p('Ada lega, karena pencariannya selesai. Ada malu, karena nama yang tertulis di sana. Ada juga dorongan untuk cepat-cepat membereskannya sebelum ada yang melihat.',
          'Dorongan ketiga perlu dijaga. Perbaikan yang dikerjakan untuk menutupi rasa malu cenderung melewatkan pemeriksaan. Kamu mengembalikan kode lama, mengirimnya diam-diam, dan lupa bahwa sebagian karyawan sudah telanjur mendapat sisa cuti yang salah.') +
        dots('Yang menarikmu saat itu', 'Gambaran untuk membandingkan, tanpa pengukuran.',
          ['Segera memperbaiki', 5, 'Terasa seperti menebus.'],
          ['Menjelaskan diri', 4, '“Waktu itu kan kondisinya...”'],
          ['Mencari siapa yang menyetujui', 2, 'Berbagi beban, tidak membantu.'],
          ['Memahami kenapa salah', 1, 'Paling berguna, paling pelan suaranya.']) },
      { id: 'arti', title: 'Apa yang dikatakan nama itu', body:
        p('Nama di commit menjawab siapa yang mengetik perubahan. Ia tidak menjawab apakah aturan cuti pernah dijelaskan dengan lengkap, apakah tesnya mencakup tanggal merah, atau apakah pemeriksa kodenya diberi tahu apa yang perlu diperhatikan.',
          'Keuntungannya, kamu adalah saksi terbaik. Kamu tahu apa yang ada di pikiranmu hari itu, dan orang lain hanya bisa menebaknya dari kode. Pengetahuan itu sekarang jauh lebih berharga daripada permintaan maaf yang panjang.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Setelah satu commit tersisa', 'Urutannya dijaga supaya bukti tidak hilang sebelum dipahami.',
          { at: 'Menit 0–1', title: 'Salin hasilnya', text: 'Simpan kode commit dan keluaran git bisect log.' },
          { at: 'Menit 1–2', title: 'Kembalikan direktori', text: 'Jalankan git bisect reset supaya kamu kembali ke cabang semula.', tag: 'mudah terlupa' },
          { at: 'Menit 2–5', title: 'Pastikan sekali lagi', text: 'Commit ini salah, commit tepat sebelumnya benar, dengan karyawan yang sama.' },
          { at: 'Menit 5–8', title: 'Baca perubahannya', text: 'Lihat hanya bagian yang menyentuh hari libur.' },
          { at: 'Menit 8–10', title: 'Kabari', text: 'Sebutkan letaknya, siapa yang terdampak, dan kapan kabar berikutnya.', mood: 'up' }) +
        p('Langkah ketiga jarang dikerjakan karena terasa mengulang. Padahal satu jawaban yang keliru di tengah pencarian bisa menunjuk commit yang tidak bersalah. Dua pemeriksaan ini adalah cara termurah untuk memastikannya.') },
      { id: 'kabar', title: 'Kalimat untuk tim', body:
        quote('“Selisih cuti berasal dari perubahanku hari Selasa di hitungan hari libur. Yang terkena: cuti yang melewati tanggal merah sejak rilis terakhir. Aku sedang memeriksa berapa orang yang terdampak, dan kukabari lagi pukul empat.”') +
        p('Pesan itu mengakui tanpa mendramatisasi. Bagian terpentingnya adalah siapa yang terkena, karena itulah yang perlu ditindaklanjuti oleh bagian personalia. Kata “perubahanku” cukup disebut sekali.') },
      { id: 'orang', title: 'Kalau namanya milik orang lain', body:
        p('Bayangkan kamu yang menerima pesan. “Commit kamu bikin rusak” dan “aku menemukan awal selisihnya di perubahan hari libur, boleh bantu lihat asumsinya?” membawa fakta yang sama. Hanya yang kedua membuat orang mau membuka ingatannya.',
          'Dan kalau orangnya sudah tidak di tim, jangan berhenti pada nama. Baca pesan commit, permintaan penggabungan, dan catatan rapat hari itu. Niatnya sering masih tersimpan di sana, dan kamu membutuhkannya supaya perbaikanmu tidak merusak hal lain yang dulu sengaja ia jaga.',
          'Terakhir, ucapkan terima kasih kepada siapa pun yang menulis pesan commit dengan jelas. Kalimat “Rapikan hitungan hari libur” mempersingkat pencarianmu. Pesan “update” akan membuatmu membuka semua berkasnya.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w23-27-riwayat-kode-juga-bisa-dibelah',
    title: 'Riwayat Kode Bisa Dibelah Kalau Setiap Langkahnya Kecil',
    excerpt: 'Pencarian lewat riwayat bergantung pada satu hal yang disiapkan jauh sebelum ada bug: commit kecil yang bisa dijalankan dan dipahami sendiri-sendiri.',
    tags: ['Git', 'Kebiasaan kerja'],
    lead: 'Kamu menemukan commit pertama yang rusak dalam enam jawaban. Isinya 140 berkas. Rasanya seperti menemukan alamat sebuah kota.',
    sections: [
      { id: 'prinsip', title: 'Titik perubahan dan ukurannya', body:
        p('Kalau dulu benar dan sekarang salah, ada satu perubahan yang membawa keadaan dari yang pertama ke yang kedua. Pencarian lewat riwayat menemukan perubahan itu, dan berhenti di sana. Seteliti apa pun kamu menjawab, hasil akhirnya tidak bisa lebih kecil daripada satu commit.',
          'Maka ada dua ukuran yang bekerja bersama. Jumlah commit menentukan berapa pertanyaan yang dibutuhkan, dan jumlah itu tumbuh sangat pelan. Isi setiap commit menentukan berapa banyak yang harus dibaca setelahnya, dan bagian ini sepenuhnya dibayar olehmu.') +
        table(['Riwayat', 'Pertanyaan', 'Yang dibaca di akhir'],
          ['4 commit besar', '2', 'Seperempat pekerjaan sebulan'],
          ['64 commit kecil', '6', 'Satu perubahan, mungkin 40 baris']) +
        p('Menambah empat pertanyaan untuk menghemat ribuan baris bacaan adalah pertukaran yang bagus.') },
      { id: 'layak', title: 'Commit seperti apa yang bisa ditanyai', body:
        ul(b('Bisa dijalankan.') + ' Kalau commit setengah jadi tidak bisa dibangun, Git harus melewatinya, dan jawabannya menjadi kabur di sekitarnya.',
          b('Satu maksud.') + ' Merapikan nama dan mengubah aturan dalam satu commit membuatmu tidak tahu yang mana pelakunya.',
          b('Menyebut alasannya.') + ' Pesan yang baik menghemat pembacaan, karena kamu tahu apa yang ingin dicapai.',
          b('Memuat pasangannya.') + ' Perubahan struktur data berada di commit yang sama dengan kode yang membutuhkannya.') +
        p('Tidak perlu sempurna. Riwayat dengan satu dua commit yang tidak bisa dijalankan masih bisa dibelah. Yang menyulitkan adalah barisan panjang commit rusak, diikuti satu commit bernama “akhirnya jalan”.') },
      { id: 'anatomi', title: 'Satu pesan yang menolong orang di masa depan', body:
        anatomy('Pesan commit di aplikasi perpustakaan', 'Contoh. Tiga potongannya menjawab pertanyaan yang berbeda.',
          ['Hitung denda per hari buka,', 'Apa yang berubah, dalam bahasa aturan.'],
          ['tidak lagi per hari kalender,', 'Keadaan sebelumnya, sehingga perbedaannya terlihat.'],
          ['karena perpustakaan tutup hari Minggu.', 'Alasannya. Inilah yang tidak bisa dibaca dari kode.']) +
        p('Bayangkan membacanya enam bulan kemudian saat denda seorang anggota keliru. Kamu langsung tahu harus memeriksa hari libur nasional, karena pesan itu hanya menyebut hari Minggu.') },
      { id: 'lain', title: 'Berlaku juga untuk hal yang tidak ditulis dengan kode', body:
        p('Pikirkan dokumen anggaran yang diedit banyak orang. Bulan lalu totalnya seimbang, sekarang tidak. Kalau penyimpanannya menyimpan versi, kamu bisa membuka versi pertengahan bulan dan melihat apakah totalnya masih seimbang. Tiga atau empat kali membuka versi sudah cukup untuk menemukan hari perubahannya.',
          'Juru roti yang mengubah satu bahan setiap kali memanggang bisa melacak kapan rotinya mulai keras. Juru roti yang mengganti tepung, oven, dan waktu pada hari yang sama hanya tahu bahwa “sejak hari itu” hasilnya berbeda. Prinsipnya sama: ukuran langkah menentukan ketajaman jawaban.') },
      { id: 'retak', title: 'Di mana prinsip ini retak', body:
        vs('Riwayat yang menjawab dan yang tidak', 'Jawabannya jelas', 'Jawabannya menyesatkan',
          ['Sekali rusak, tetap rusak', 'Rusak, sembuh, lalu rusak lagi'],
          ['Penyebabnya di kode', 'Penyebabnya di data atau layanan luar'],
          ['Gejalanya pasti muncul', 'Gejalanya kadang muncul'],
          ['Paket dikunci per commit', 'Paket selalu memakai versi terbaru']) +
        p('Baris pertama perlu perhatian khusus. Kalau bugnya pernah muncul bulan Maret, diperbaiki, lalu kembali di bulan Mei, pencarian bisa mendarat di Maret atau Mei bergantung pada ujung yang kamu pilih. Ambil ujung benar yang paling dekat dengan masa sekarang supaya rentangnya hanya memuat satu perubahan keadaan.',
          'Ada juga perubahan yang memang harus besar, misalnya mengganti kerangka aplikasi. Kamu masih bisa memecahnya menjadi langkah-langkah yang masing-masing jalan. Kalau tidak bisa, tulis di pesannya apa saja yang berubah perilakunya, supaya pembaca nanti tidak mulai dari halaman kosong.') },
      { id: 'mulai', title: 'Mulai dari commit berikutnya', body:
        p('Riwayat lama tidak perlu ditulis ulang. Mengubah riwayat bersama justru merepotkan orang lain. Cukup jaga yang berikutnya dengan satu pertanyaan sebelum menyimpan: kalau commit ini ditunjuk sebagai awal kerusakan, apakah aku bisa menemukan penyebabnya dalam lima belas menit?',
          'Kalau jawabannya belum, pisahkan. Biasanya potongannya sudah terlihat: satu untuk merapikan, satu untuk mengubah aturan. Kebiasaan ini terasa seperti kerja tambahan pada hari biasa, dan terasa seperti hadiah pada hari ketika sesuatu rusak.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w23-28-commit-ketemu-bug-selesai',
    title: 'Mitos: Commit-nya Ketemu, Berarti Bugnya Selesai',
    excerpt: 'Commit pertama yang rusak memberi tahu kapan dan di mana. Kenapa masih terbuka, dan membatalkannya begitu saja bisa membuang banyak hal baik di dalamnya.',
    tags: ['Git', 'Debugging'],
    lead: 'Satu perintah untuk membatalkan commit, satu kali rilis, selesai sebelum magrib. Rencananya indah. Coba tahan lima menit.',
    sections: [
      { id: 'enak', title: 'Kenapa terasa sudah selesai', body:
        p('Setelah berjam-jam mencari, satu baris jawaban terasa seperti garis akhir. Ada kode commit, ada nama, ada tanggal. Bentuknya persis seperti jawaban.',
          'Git juga menyediakan tombol yang pas: batalkan commit itu, dan keadaan kembali seperti sebelum rusak. Kadang memang begitu akhirnya. Yang keliru adalah menganggapnya selalu begitu.') },
      { id: 'jawab', title: 'Yang sudah dan belum terjawab', body:
        p('Contohnya dompet digital. Sejak satu commit, sebagian pengguna tidak menerima uang kembali dari promo. Commit itu berjudul “Percepat perhitungan promo” dan mengubah urutan dua langkah.') +
        table(['Pertanyaan', 'Sudah terjawab?'],
          ['Sejak kapan perilakunya berubah?', 'Ya'],
          ['Perubahan mana yang memunculkannya?', 'Ya'],
          ['Kenapa hanya sebagian pengguna?', 'Belum'],
          ['Apakah urutan lama memang benar, atau kebetulan aman?', 'Belum'],
          ['Siapa saja yang sudah terdampak?', 'Belum']) +
        p('Tiga baris terakhir menentukan apakah bugnya akan kembali. Kalau kamu berhenti di baris kedua, orang berikutnya yang ingin mempercepat perhitungan akan melakukan perubahan yang sama, dengan hasil yang sama.') },
      { id: 'pemicu', title: 'Pemicu dan penyebab bisa tinggal di tempat berbeda', body:
        iceberg('Commit yang disalahkan', 'Commit itu nyata. Yang di bawahnya sudah ada lebih lama.', 'Dua langkah promo ditukar urutannya',
          'Langkah kedua diam-diam bergantung pada langkah pertama', 'Ketergantungan itu tidak pernah ditulis', 'Tidak ada tes yang memeriksa urutannya', 'Saldo kosong dianggap sama dengan saldo nol') +
        p('Commit yang ditunjuk sering hanya membuka anggapan lama yang selama ini tidak diuji. Pembuatnya memindahkan sebuah lemari, lalu terlihat ada lubang di dinding. Memindahkan lemari kembali memang menutupi lubangnya.',
          'Karena itu, nama di layar tidak layak dibaca sebagai vonis. Orang yang memindahkan lemari mungkin bekerja dengan rapi. Pertanyaan yang lebih berguna adalah siapa yang tahu tentang lubang itu, dan kenapa tidak ada tandanya.') },
      { id: 'harga', title: 'Harga membatalkan tanpa memahami', body:
        ul('Perbaikan lain di dalam commit itu ikut hilang, termasuk yang mungkin sudah dipakai fitur baru.',
          'Commit sesudahnya mungkin bergantung padanya. Pembatalannya menghasilkan konflik, atau lebih buruk, berjalan tetapi salah.',
          'Data yang telanjur ditulis dengan perilaku baru tidak ikut kembali.',
          'Anggapan yang rapuh tetap ada, tanpa catatan.') +
        p('Bagi pengguna dompet digital tadi, pembatalan menghentikan kejadian baru. Uang promo yang sudah tidak mereka terima tetap harus dicari dan dikirimkan.') },
      { id: 'kapan', title: 'Kapan membatalkan memang langkah pertama', body:
        p('Kalau kerugian sedang berjalan, batalkan dulu dan pahami belakangan. Itu keputusan yang baik, asalkan disebut dengan jujur:') +
        quote('“Kami mengembalikan perhitungan promo ke versi lama supaya tidak ada pengguna baru yang terkena. Penyebabnya masih kami periksa, dan daftar pengguna terdampak menyusul besok.”') +
        p('Pembatalan juga cukup sebagai jawaban akhir kalau commitnya kecil, isinya hanya satu perubahan, dan kamu sudah mengerti kenapa ia salah. Kata “mengerti” di sana yang membuatnya sah. Mitosnya benar tepat ketika pemahamannya sudah ada.') },
      { id: 'lanjut', title: 'Dari commit ke penjelasan', body:
        ol('Baca perbedaannya, dan tandai baris yang bisa memengaruhi nilai yang salah.',
          'Coba balikkan satu bagian saja di komputermu, sampai gejalanya hilang. Commit besar pun menyusut menjadi beberapa baris.',
          'Tulis satu kalimat dengan kata “karena”: uang promo hilang karena saldo pengguna baru masih kosong saat langkah kedua berjalan.',
          'Uji kalimat itu. Buat satu pengguna yang memenuhi syaratnya dan satu yang tidak, lalu lihat apakah keduanya berperilaku sesuai penjelasan.',
          'Perbaiki, tambahkan tesnya, lalu urus yang sudah terdampak.') +
        p('Kalau kalimat di langkah ketiga tidak bisa kamu selesaikan, bugnya belum selesai, meskipun gejalanya sudah hilang. Beri tanda pada pekerjaannya dan jadwalkan kelanjutannya. Lebih baik satu pertanyaan yang terbuka secara terang-terangan daripada satu yang tertutup rapi dengan jawaban yang belum ada.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w23-29-git-bisect-dalam-lima-baris',
    title: 'Memakai git bisect dari Awal sampai Bersih Kembali',
    excerpt: 'Lima perintah, satu contoh tarif parkir, dan satu skrip kecil yang membuat Git bekerja sendiri. Lengkap dengan kesalahan yang sering terjadi di jalan.',
    tags: ['Git', 'Metode kerja'],
    lead: 'Perintahnya hanya lima. Yang menentukan berhasil atau tidaknya adalah persiapan sebelum perintah pertama diketik.',
    sections: [
      { id: 'siap', title: 'Persiapan: dua ujung dan satu pemeriksaan', body:
        p('Kasusnya: tarif parkir 3 jam seharusnya 9.000, sekarang keluar 6.000. Kamu ingat rilis bertanda ' + c('v1.8') + ' masih benar. Sebelum menyentuh ' + c('bisect') + ', bereskan tiga hal.') +
        checks('Sebelum mulai',
          'Perubahan yang belum disimpan sudah di-commit atau disimpan dengan git stash.',
          'Versi sekarang terbukti salah dengan pemeriksaan yang akan kupakai.',
          'Versi lama terbukti benar dengan pemeriksaan yang sama persis.',
          'Pemeriksaannya selesai dalam hitungan menit dan jawabannya tegas.') +
        p('Butir ketiga paling sering dilewati karena “seingatku dulu benar”. Pindah ke versi lama dan jalankan. Kalau ternyata salah juga, cari versi yang lebih lama lagi.') },
      { id: 'lima', title: 'Lima perintahnya', body:
        pre('git bisect start\ngit bisect bad                 # versi sekarang salah\ngit bisect good v1.8           # versi lama benar\n\n# Git pindah ke commit tengah. Jalankan pemeriksaan, lalu:\ngit bisect good                # atau: git bisect bad\n                               # tidak bisa dijalankan: git bisect skip\n\n# Setelah satu commit disebut:\ngit bisect reset') +
        p('Setelah baris ketiga, Git memberi tahu kira-kira berapa langkah yang tersisa. Ulangi menjawab sampai muncul kalimat “is the first bad commit”. Salin hasilnya, baru jalankan ' + c('reset') + ' untuk kembali ke cabang semula.',
          'Ingat arah katanya: ' + c('bad') + ' berarti gejala yang kamu cari ada. Kalau commit tertentu rusak karena alasan lain, misalnya tidak bisa dibangun, jawabannya ' + c('skip') + '. Menjawab ' + c('bad') + ' untuk kerusakan yang berbeda akan membelokkan pencarian.') },
      { id: 'satu', title: 'Satu putaran, dilihat dari dekat', body:
        fig('Yang terjadi di setiap putaran', 'Pemeriksaannya selalu sama. Hanya commit di bawahnya yang berganti.',
          row(node('Git memilih', 'Commit di tengah'), arr(), node('Siapkan', 'Pasang paket, bangun'), arr(), node('Periksa', 'Tarif 3 jam berapa?', true), arr(), node('Jawab', 'good, bad, atau skip'))) +
        p('Pasang ulang paket di setiap putaran kalau berkas kuncinya berubah. Banyak jawaban keliru lahir karena commit lama dijalankan dengan paket baru. Kalau kamu ragu pada satu jawaban, jalankan pemeriksaannya sekali lagi sebelum mengetik. Beberapa menit di sini lebih murah daripada mengulang seluruh pencarian.') },
      { id: 'otomatis', title: 'Biarkan skrip yang menjawab', body:
        p('Kalau pemeriksaannya bisa ditulis sebagai skrip, Git bisa menjalankan semuanya tanpa menunggumu. Aturannya sederhana: kode keluar 0 berarti ' + c('good') + ', 125 berarti ' + c('skip') + ', dan kode 1 sampai 127 selain 125 berarti ' + c('bad') + '. Kode di luar itu menghentikan pencarian.') +
        pre('#!/bin/sh\n# simpan di luar repo, misalnya ~/cek-parkir.sh\nnpm ci --silent || exit 125\nnpm run build --silent || exit 125\n\nhasil=$(node ~/hitung-parkir.mjs 3)\n[ "$hasil" = "9000" ]') +
        pre('git bisect start HEAD v1.8\ngit bisect run sh ~/cek-parkir.sh') +
        p('Skripnya disimpan di luar repo supaya tidak ikut berubah saat Git berpindah commit. Dua baris pertama mengubah kegagalan persiapan menjadi ' + c('skip') + ', sehingga commit yang tidak bisa dibangun tidak dituduh salah hitung. Cobalah skrip itu di kedua ujung terlebih dulu, dan pastikan jawabannya berlawanan.') },
      { id: 'salah', title: 'Kalau ada yang meleset', body:
        table(['Yang terjadi', 'Yang dilakukan'],
          ['Salah mengetik good atau bad', 'Simpan git bisect log > log.txt, betulkan berkasnya, git bisect reset, lalu git bisect replay log.txt'],
          ['Hasilnya commit yang mustahil', 'Uji commit itu dan commit sebelumnya secara langsung'],
          ['Banyak commit terlewati', 'Persempit rentang, atau uji fungsi yang lebih kecil'],
          ['Bingung sedang di commit mana', 'git bisect reset, kamu kembali ke awal']) +
        p('Hasil yang tampak mustahil, misalnya commit yang hanya mengubah dokumentasi, biasanya menunjukkan pemeriksaan yang tidak stabil. Bisa juga memang ada berkas dokumentasi yang ikut dibaca program. Uji dulu sebelum tertawa.') },
      { id: 'akhir', title: 'Setelah satu commit di tangan', body:
        p('Tulis kode commit itu di catatan bug, baca perubahannya, dan lanjutkan mencari alasannya. Simpan skrip pemeriksaan tadi, karena isinya hampir berupa tes. Pindahkan ke kumpulan tes proyek, dan tarif 3 jam tidak akan diam-diam menjadi 6.000 lagi.',
          'Metode ini tidak cocok untuk gejala yang kadang muncul, dan tidak perlu kalau rentangnya hanya tiga commit. Untuk tiga commit, baca saja perubahannya.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w23-30-pelakunya-ternyata-aku',
    title: 'Bertanya “Siapa yang Menulis Ini?” Lalu Menemukan Namamu',
    excerpt: 'Menemukan nama sendiri di riwayat kode adalah kesempatan langka melihat keyakinan lamamu. Gunakan enam pertanyaan ini sebelum menutup layarnya.',
    tags: ['Refleksi', 'Git'],
    lead: 'Kamu membuka riwayat dengan kesal. Tiga detik kemudian kesalnya tidak tahu harus pergi ke mana.',
    sections: [
      { id: 'buka', title: 'Cari satu contoh', body:
        p('Kalau kejadiannya masih segar, pakai itu. Kalau tidak, buka satu berkas lama yang pernah kamu keluhkan dan jalankan ' + c('git blame') + '. Cari satu commit milikmu yang ternyata menyimpan masalah, sekecil apa pun.',
          'Tulis tanggal dan pesannya di kertas. Kita akan memperlakukannya sebagai surat dari seseorang yang mirip denganmu, tetapi belum tahu apa yang kamu tahu sekarang.') },
      { id: 'yakin', title: 'Apa yang waktu itu terasa pasti?', body:
        p('Hampir setiap commit bermasalah memuat satu kalimat yang tidak ditulis karena terasa terlalu jelas. Coba lengkapi: “Waktu itu aku yakin bahwa ....”') +
        table(['Keyakinan yang umum', 'Yang ternyata terjadi'],
          ['“Setiap pasien punya satu nomor telepon.”', 'Ada anak yang memakai nomor ibunya'],
          ['“Fungsi ini hanya dipanggil dari sini.”', 'Laporan bulanan juga memakainya'],
          ['“Daftarnya tidak mungkin kosong.”', 'Klinik baru dibuka, belum ada pasien'],
          ['“Nanti kurapikan.”', 'Nanti belum pernah datang']) +
        p('Keyakinanmu termasuk jenis apa? Tentang data, tentang pemakai, tentang kode lain, atau tentang dirimu di masa depan? Jenis yang sama biasanya muncul lagi, dan ada baiknya kamu mengenal wajahnya.') },
      { id: 'hari', title: 'Seperti apa hari itu?', body:
        p('Lihat jamnya, lalu lihat commit sebelum dan sesudahnya. Riwayat sering mengembalikan ingatan yang kamu kira sudah hilang.') +
        ul(b('Larut malam atau menjelang rilis.') + ' Penyebabnya mungkin tekanan waktu. Pertanyaan yang tepat adalah apa yang membuat pekerjaan itu menumpuk di ujung.',
          b('Hari yang biasa saja.') + ' Ini lebih menarik. Kamu tenang, dan tetap yakin pada hal yang keliru. Berarti pengetahuannya yang kurang, dan mungkin tidak ada yang memberi tahu.',
          b('Di tengah banyak perubahan lain.') + ' Perhatianmu terbagi. Lihat apakah commit itu memuat dua maksud.',
          b('Tidak ingat apa-apa.') + ' Pesan commitnya tidak cukup bercerita. Itu temuan yang bisa langsung kamu perbaiki.') },
      { id: 'bicara', title: 'Bagaimana kamu berbicara tentangnya?', body:
        chat('Dua cara mengaku', 'Percakapan contoh dengan rekan satu tim.',
          { who: 'Rekan', text: 'Ketemu penyebabnya?' },
          { who: 'Versi menghukum', text: 'Ketemu. Aku memang ceroboh, maaf banget.', me: true },
          { who: 'Versi berguna', text: 'Ketemu, di perubahanku bulan lalu. Aku mengira satu pasien pasti satu nomor. Aku tambah tesnya hari ini.', me: true }) +
        p('Versi pertama menutup pembicaraan, sebab rekanmu sekarang sibuk menenangkanmu. Versi kedua membawa pengetahuan yang bisa ia pakai besok. Kamu biasanya memakai yang mana? Dan ketika pelakunya orang lain, versi mana yang kamu harapkan darinya?') },
      { id: 'jaga', title: 'Apa yang seharusnya menangkapmu?', body:
        p('Orang yang yakin tidak akan memeriksa hal yang ia yakini. Karena itu, mengandalkan “lain kali lebih hati-hati” jarang berhasil. Cari penjaga yang ada di luar kepalamu, lalu tandai mana yang paling mungkin menangkap kejadian ini:') +
        checks('Penjaga yang mungkin menolong',
          'Satu tes dengan data di tepi: kosong, ganda, atau sangat besar.',
          'Satu kalimat di permintaan penggabungan: “aku mengandaikan bahwa ...”.',
          'Aturan di basis data yang menolak keadaan yang mustahil.',
          'Bertanya kepada orang yang setiap hari memakai datanya.',
          'Commit yang lebih kecil, sehingga pemeriksanya sempat berpikir.') +
        p('Pilih satu. Kalau kamu memilih kelimanya, kemungkinan besar tidak satu pun terpasang sampai akhir bulan.') },
      { id: 'surat', title: 'Balas suratnya', body:
        p('Tutup dengan menulis satu atau dua kalimat di dekat kode itu, atau di pesan commit perbaikannya. Sebutkan anggapan lama dan kenyataan barunya. “Satu nomor telepon bisa dipakai beberapa pasien, misalnya anak dan ibunya” sudah cukup.',
          'Kalimat itu ditujukan kepada orang berikutnya yang membuka riwayat dengan kesal. Bisa jadi rekanmu. Bisa jadi kamu lagi, setahun kemudian, yang akan lega karena kali ini orang yang menulis kodenya sempat menjelaskan.',
          'Perhatikan juga hal yang baik di commit lama itu. Barangkali ada fungsi yang masih dipakai setiap hari tanpa keluhan. Kamu yang dulu tidak hanya meninggalkan masalah, dan sudut pandang yang adil membuatmu lebih berani membuka riwayat berikutnya.') },
    ],
  },
];
