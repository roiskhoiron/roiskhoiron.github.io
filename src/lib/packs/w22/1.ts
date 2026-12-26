import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, receipt, quad, dots, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w22-01-seribu-rupiah-yang-diragukan',
    title: 'Seribu Rupiah yang Membuat Seluruh Laporan Diragukan',
    excerpt: 'Laporan harian kurang seribu dari buku tulis pemilik toko. Uangnya kecil, tetapi akibatnya menjalar ke semua angka lain. Begini cara menanggapinya sejak awal.',
    tags: ['Debugging', 'Kepercayaan pengguna'],
    lead: 'Harga satu bungkus kerupuk bisa membuat orang berhenti percaya pada aplikasi yang sudah ia pakai setiap hari. Yang hilang dari laporan cuma seribu, yang ikut goyah jauh lebih banyak.',
    sections: [
      { id: 'dua-angka', title: 'Buku tulis melawan layar', body:
        p('Bayangkan kamu merawat aplikasi pembukuan untuk toko kelontong. Senin pagi, seorang pemilik toko mengirim dua foto. Yang pertama halaman buku tulis hari Sabtu, dijumlah dengan pulpen: 2.347.000. Yang kedua laporan harian di aplikasimu: 2.346.000.',
          'Ia menambahkan bahwa ia sudah menghitung tiga kali. Kamu menghitungnya sekali lagi, baris demi baris, dan sampai pada angka yang sama. Buku tulisnya benar. Aplikasimu yang salah.',
          'Reaksi pertama yang wajar adalah lega. Untung cuma seribu. Kalau selisihnya sejuta, seluruh ruangan sudah berdiri di belakang kursimu. Rekan yang lewat pun hanya melirik lalu berkata, “Nanti juga ketemu.”') },
      { id: 'kalimat', title: 'Kalimat yang mengubah ukuran masalahnya', body:
        p('Lalu masuk satu pesan lagi.') +
        chat('Pesan susulan', 'Nominalnya disebut sekali. Yang sebenarnya dilaporkan ada di kalimat terakhir.',
          { who: 'Pemilik toko', text: 'Kurang seribu. Saya sudah hitung tiga kali.' },
          { who: 'Kamu', text: 'Betul, buku Ibu yang benar. Saya periksa ya.', me: true },
          { who: 'Pemilik toko', text: 'Kalau yang seribu saja bisa hilang, saya jadi ragu sama yang lain.' }) +
        p('Orang memasang aplikasi pembukuan supaya tidak perlu menghitung sendiri. Itulah seluruh nilainya. Laporan yang harus diperiksa ulang dengan pulpen memberi pekerjaan tambahan: ia tetap mencatat di aplikasi, lalu tetap menjumlah di buku.',
          'Jadi kerusakannya punya dua ukuran. Di laporan, seribu rupiah. Di kebiasaan pemakainya, semua angka yang pernah dan akan ditampilkan. Ukuran kedua inilah yang menentukan seberapa cepat kamu perlu bergerak.') },
      { id: 'arti', title: 'Apa yang bisa dibaca dari selisih sekecil itu', body:
        p('Selisih kecil juga membawa kabar teknis. Laporan itu bukan rusak total. Sebagian besar transaksi terhitung, tanggalnya benar, dan tokonya benar. Ada satu bagian kecil dari jalur hitungan yang berperilaku lain dari dugaanmu.',
          'Kamu belum tahu bagian yang mana. Mungkin satu transaksi terlewat, mungkin satu potongan terhitung dua kali, mungkin hal lain sama sekali. Pada menit ini, semua kemungkinan itu setara, dan menebak salah satunya belum menambah pengetahuan.',
          'Yang sudah kamu punya sebenarnya cukup berharga: angka yang salah, angka yang benar, tanggal yang pasti, dan pelapor yang bisa menunjukkan cara menghitungnya. Banyak laporan bug datang tanpa satu pun dari empat hal itu.') },
      { id: 'munculkan', title: 'Munculkan dulu di komputermu', body:
        p('Langkah pertama yang berguna adalah menyalin data toko itu ke lingkungan pengembangan, lalu membuka laporan hari Sabtu. Pakai salinan, jangan bekerja langsung di data asli, dan samarkan nama pelanggan kalau ada.') +
        fig('Tiga hasil yang mungkin', 'Setiap hasil mengarahkan pencarian ke tempat yang berbeda.',
          row(node('Salin data', 'Toko dan tanggal yang sama'), arr(), node('Buka laporan', 'Dengan kode yang sama', true), arr(), node('Bandingkan', '2.346.000 atau angka lain?'))) +
        ul(b('Muncul 2.346.000.') + ' Bugnya bisa dimunculkan kapan saja. Kamu punya tempat bekerja.',
          b('Muncul 2.347.000.') + ' Kode dan datanya baik-baik saja di komputermu. Cari perbedaan versi, pengaturan, atau waktu penyalinan.',
          b('Muncul angka ketiga.') + ' Salinanmu belum sama dengan milik toko. Bereskan itu sebelum menyelidiki hal lain.') +
        p('Dalam kejadian ini angkanya sama persis dengan yang ada di foto. Itu kabar baik, karena bug yang bisa dipanggil ulang biasanya bisa dicari.') },
      { id: 'balas', title: 'Kabari tanpa mengecilkan', body:
        p('Sambil laporan itu terbuka di layarmu, pelapornya menunggu. Ada dua balasan yang sama-sama merusak. “Cuma seribu kok, Bu” memberi tahu bahwa ketelitiannya tidak penting. “Sebelum siang beres” menjanjikan waktu yang belum kamu ketahui.',
          'Balasan yang lebih baik menyebut fakta saja:') +
        quote('“Saya sudah hitung ulang, buku Ibu benar dan laporan kami kurang seribu. Selisihnya sudah muncul juga di komputer saya, jadi bisa saya telusuri. Sore ini saya kabari sampai di mana. Sementara itu, untuk hari Sabtu tolong pakai angka di buku dulu.”') +
        p('Pesan itu mengakui siapa yang benar, menyebut kemajuan yang nyata, memberi waktu kabar berikutnya, dan memberi tahu apa yang harus dipegang sementara. Tidak ada kata maaf yang panjang, dan tidak ada tanggal selesai yang dikarang.') },
      { id: 'batas', title: 'Tidak semua selisih layak menghentikan pekerjaan', body:
        p('Prinsip ini punya batas. Kalau ada gangguan yang membuat kasir tidak bisa menerima pembayaran, urus itu dulu. Selisih laporan bisa menunggu beberapa jam asalkan pelapornya diberi tahu.',
          'Ada juga selisih yang memang disengaja dan perlu dijelaskan, misalnya uang tunai yang dibulatkan karena tidak ada pecahan kecil. Dalam kasus seperti itu yang diperbaiki adalah tampilannya: beri baris “pembulatan tunai” supaya pemakai bisa mencocokkan sendiri.',
          'Di luar pengecualian itu, perlakukan seribu yang tidak bisa dijelaskan sebagai pertanyaan terbuka. Perhatikan juga keyakinanmu sendiri pada jam pertama. Bug yang sudah muncul di komputer mudah membuat orang berpikir semuanya beres sebelum makan siang, dan rasa yakin itulah yang sering membuat langkah berikutnya tergesa.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w22-02-dua-foto-senin-pagi',
    title: 'Dua Foto di Senin Pagi, dan Angkanya Tidak Sama',
    excerpt: 'Pelapor mengirim hitungan tangan yang berbeda dari aplikasimu. Kenali dorongan yang muncul saat itu, lalu isi sepuluh menit pertama dengan hal yang benar.',
    tags: ['Debugging', 'Komunikasi'],
    lead: 'Kopimu masih panas ketika foto itu masuk. Ada tulisan tangan, ada tangkapan layar, dan ada kalimat yang membuatmu ingin langsung membuka kode.',
    sections: [
      { id: 'momen', title: 'Dorongan yang datang berbarengan', body:
        p('Laporan semacam ini memancing beberapa reaksi sekaligus. Kamu ingin membela aplikasimu: mungkin ada nota yang ditulis dua kali di buku. Kamu ingin menenangkan pelapor dengan janji cepat. Kamu juga ingin langsung memperbaiki, karena tanganmu sudah hafal letak berkasnya.',
          'Ketiganya manusiawi, dan ketiganya melompati satu hal yang sama. Belum ada yang memastikan angka mana yang benar.') +
        dots('Yang menarikmu di menit pertama', 'Gambaran dalam titik untuk membandingkan tarikan, tanpa pengukuran.',
          ['Membuka kode', 5, 'Terasa paling produktif.'],
          ['Mencurigai hitungan pelapor', 4, 'Paling nyaman untuk harga diri.'],
          ['Menjanjikan jam selesai', 3, 'Paling cepat meredakan suasana.'],
          ['Menghitung ulang sendiri', 1, 'Paling jarang, padahal paling berguna.']) },
      { id: 'terjadi', title: 'Apa yang sedang disampaikan pelapor', body:
        p('Seseorang yang mengirim foto buku tulis sudah melakukan pekerjaan yang tidak sedikit. Ia menjumlah sendiri, melihat bedanya, menjumlah lagi karena tidak yakin, lalu memutuskan untuk memberitahumu. Banyak orang berhenti di langkah kedua dan diam-diam menyimpan keraguannya.',
          'Karena itu, foto tersebut lebih dari sekadar keluhan. Ia adalah pembanding yang dibuat tanpa memakai aplikasimu. Dalam pencarian bug angka, pembanding independen seperti ini sulit dicari penggantinya, sebab laporan lain di aplikasi yang sama bisa saja membaca sumber yang sama rusaknya.') },
      { id: 'tanda', title: 'Tanda kamu mulai salah arah', body:
        ul('Kamu membalas “coba di-refresh dulu, Bu” sebelum melihat fotonya sampai selesai.',
          'Kamu mengetik nama berkas di editor, sementara jumlah di foto belum kamu hitung.',
          'Kamu bertanya “yakin sudah benar?” padahal ia baru saja bilang sudah menghitung tiga kali.',
          'Kamu sudah punya nama penyebabnya di kepala dan mulai membaca foto itu untuk mencari pembenarannya.') +
        p('Tanda terakhir paling halus. Begitu penyebabnya terasa jelas, bagian lain dari foto berhenti terlihat, termasuk coretan kecil di pinggir halaman yang mungkin justru penting.') },
      { id: 'sepuluh', title: 'Isi sepuluh menit pertama', body:
        story('Sepuluh menit sebelum membuka kode', 'Menitnya contoh. Urutannya menjaga supaya kamu memegang fakta dulu.',
          { at: 'Menit 0–1', title: 'Balas bahwa fotonya diterima', text: 'Cukup satu kalimat, tanpa penjelasan dan tanpa janji selesai.' },
          { at: 'Menit 1–4', title: 'Hitung ulang dari foto', text: 'Jumlahkan baris demi baris. Tulis hasilnya sebelum melihat lagi angka di layar.' },
          { at: 'Menit 4–6', title: 'Cocokkan jumlah barisnya', text: 'Berapa transaksi di buku, berapa di aplikasi? Selisih jumlah baris sudah merupakan petunjuk.', tag: 'sering terlewat' },
          { at: 'Menit 6–8', title: 'Tanyakan satu hal', text: 'Misalnya: jam berapa toko tutup, atau adakah nota yang diubah setelah dicetak.' },
          { at: 'Menit 8–10', title: 'Kirim kabar kedua', text: 'Sebut siapa yang benar dan kapan kamu memberi kabar lagi.', mood: 'up' }) +
        p('Menghitung ulang terasa seperti membuang waktu, apalagi kalau pelapornya sudah yakin. Lakukan tetap, dengan niat memahami cara ia menghitung. Bisa jadi ia memasukkan utang pelanggan ke total, sedangkan aplikasimu hanya menghitung yang sudah dibayar. Kalau begitu, dua angka itu sama-sama benar dan yang keliru adalah label di layar.') },
      { id: 'cabang', title: 'Setelah menit kesepuluh', body:
        p('Hasil hitung ulang akan membawamu ke salah satu dari tiga jalan:') +
        table(['Temuanmu', 'Artinya', 'Lanjutkan dengan'],
          ['Buku benar', 'Ada bug di hitungan', 'Salin data, lalu munculkan angkanya di komputermu'],
          ['Buku keliru', 'Laporanmu benar', 'Tunjukkan baris yang berbeda dengan ramah, jangan hanya bilang “sudah benar”'],
          ['Definisinya beda', 'Keduanya menghitung hal lain', 'Perjelas label dan keterangannya']) +
        p('Pada jalan kedua, jaga nadanya. Orang yang malu setelah melapor akan berpikir dua kali sebelum melapor lagi, dan laporan berikutnya mungkin tentang bug yang sungguhan.') },
      { id: 'pinggir', title: 'Baca juga yang ada di pinggir halaman', body:
        p('Sebelum menutup foto itu, lihat bagian yang tidak ikut dijumlah. Buku tulis merekam hal yang tidak punya kolom di aplikasi: nota yang dicoret lalu ditulis ulang, tanda panah ke halaman sebelah, atau tulisan “retur” dengan huruf kecil.',
          'Kamu tidak perlu menafsirkannya sekarang. Catat saja apa adanya, misalnya “ada dua nota dicoret, satu setelah pukul tujuh malam”. Nanti, ketika kamu mencari transaksi yang diperlakukan berbeda oleh aplikasi, coretan itu memberi daftar pendek untuk diperiksa.',
          'Simpan foto aslinya di tiket. Rangkuman buatanmu sudah melewati saringan dugaanmu sendiri, sedangkan foto itu belum. Orang lain yang membukanya besok bisa melihat hal yang kamu lewatkan pagi ini.') },
      { id: 'kecuali', title: 'Kapan urutannya dibalik', body:
        p('Kalau banyak toko melapor bersamaan, atau transaksi baru terus tercatat salah, jangan menunggu sepuluh menit. Hentikan sumber kerusakannya dulu, misalnya dengan membatalkan rilis terakhir, lalu kumpulkan contohnya.',
          'Untuk satu toko dan satu tanggal yang sudah lewat, tidak ada yang bertambah parah selama kamu menghitung. Jadi habiskan kopimu, ambil kalkulator, dan mulai dari fotonya. Kode akan tetap ada di tempatnya setelah kamu tahu angka mana yang harus dituju.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w22-03-kepercayaan-tidak-dihitung-rupiah',
    title: 'Kepercayaan pada Angka Tidak Dihitung dalam Rupiah',
    excerpt: 'Satu angka yang meleset membuat orang memeriksa ulang semua angka lain. Inilah alasan bug keuangan perlu diukur dari kepastian yang hilang.',
    tags: ['Kepercayaan pengguna', 'Produk keuangan'],
    lead: 'Pembeli di pasar tidak marah karena kehilangan setengah ons cabai. Ia marah karena sejak hari itu ia harus menimbang ulang semua belanjaannya di rumah.',
    sections: [
      { id: 'prinsip', title: 'Alat ukur hanya berguna selama tidak diperiksa', body:
        p('Timbangan, argo taksi, meteran bensin, dan laporan penjualan punya kesamaan. Orang memakainya supaya bisa berhenti menghitung. Kamu melihat jarumnya, percaya, lalu melanjutkan hidup.',
          'Nilai alat seperti itu datang dari ' + b('pemeriksaan yang tidak perlu dilakukan') + '. Begitu pemakainya merasa harus mengecek hasilnya dengan cara lain, sebagian besar manfaatnya hilang, walaupun angka yang tampil masih benar hampir sepanjang waktu.') },
      { id: 'kenapa', title: 'Kenapa satu kesalahan menjalar', body:
        p('Pemakai tidak bisa melihat isi hitunganmu. Ia hanya melihat hasil akhirnya. Jadi ketika satu hasil terbukti salah, ia tidak punya cara membedakan bagian yang rusak dari bagian yang sehat.',
          'Kamu mungkin tahu bahwa laporan harian dan laporan utang memakai jalur berbeda. Dari luar, keduanya keluar dari aplikasi yang sama dan memakai huruf yang sama. Menganggap semuanya mencurigakan adalah kesimpulan yang masuk akal untuk orang yang hanya punya informasi sebanyak itu.') +
        iceberg('Selisih kecil di layar', 'Bagian bawahnya tidak pernah tertulis di tiket.', 'Laporan kurang seribu',
          'Laporan bulan lalu dibuka dan diperiksa ulang', 'Buku tulis dipakai lagi di samping aplikasi', 'Karyawan kasir ikut dicurigai', 'Fitur baru ditunda dicoba karena takut salah juga') +
        p('Poin ketiga patut diperhatikan. Di toko yang uangnya dipegang karyawan, angka yang salah bisa berubah menjadi tuduhan kepada orang yang tidak bersalah. Bug hitungan punya korban yang tidak pernah menyentuh kodenya.') },
      { id: 'biaya', title: 'Biaya yang dibayar diam-diam', body:
        receipt('Struk untuk selisih seribu', 'Isinya contoh. Rupiah yang hilang hanya menempati satu baris.', 'Aplikasi yang terasa seperti pekerjaan tambahan',
          ['Uang yang tidak tercatat', 'seribu rupiah'],
          ['Menjumlah ulang tiga kali', 'sebagian malam Minggu'],
          ['Menghitung manual setiap tutup toko', 'terus, sampai yakin lagi'],
          ['Bertanya kepada kasir soal laci', 'suasana yang canggung']) +
        p('Baris ketiga paling mahal, dan kamu tidak akan melihatnya di dasbor. Pemakaian aplikasinya malah bisa tampak normal, karena orangnya masih mencatat seperti biasa sambil menjalankan buku cadangan.') },
      { id: 'lain', title: 'Pola yang sama di luar uang', body:
        p('Lihat papan jadwal kereta. Kalau satu jam keberangkatan pernah keliru, penumpang mulai bertanya kepada petugas untuk setiap kereta, dan papan itu kehilangan gunanya. Pada aplikasi klinik, satu jadwal dokter yang salah membuat pasien menelepon dulu setiap kali hendak datang. Pada alarm, satu kali tidak berbunyi membuat orang memasang dua alarm untuk seterusnya.',
          'Pada semua contoh itu, kerugian langsungnya sekali. Kerugian lanjutannya berulang setiap hari dalam bentuk kebiasaan mengecek.') },
      { id: 'pulih', title: 'Apa yang memulihkannya', body:
        p('Kepercayaan yang goyah jarang pulih hanya dengan kalimat “sudah diperbaiki”. Pemakai sudah tahu bahwa aplikasi bisa salah tanpa memberi tahu. Ia butuh bahan untuk percaya lagi:') +
        ul(b('Rincian yang bisa dicocokkan.') + ' Total yang bisa dibuka menjadi daftar transaksi memungkinkan orang memeriksa sendiri dalam sebentar.',
          b('Penjelasan yang spesifik.') + ' Sebutkan jenis transaksi apa yang terkena dan sejak kapan, dengan bahasa sehari-hari.',
          b('Daftar yang terdampak.') + ' Kalau tanggal lain ikut salah, kamu yang memberi tahu lebih dulu.',
          b('Kejujuran saat belum tahu.') + ' “Kami belum tahu penyebabnya, yang pasti buku Ibu benar” lebih menenangkan daripada alasan yang dikarang.') },
      { id: 'terapkan', title: 'Memakai prinsip ini saat menilai bug', body:
        p('Prinsipnya berguna ketika kamu harus menentukan mana yang dikerjakan lebih dulu. Selain bertanya berapa uangnya, ajukan tiga pertanyaan ini:') +
        ol('Pekerjaan apa yang sekarang dilakukan orang dengan tangan karena angka kita meragukan?',
          'Siapa yang bisa disalahkan orang lain kalau angka ini keliru?',
          'Bisakah pemakai mengetahui sendiri mana angka yang masih aman dipercaya?') +
        p('Misalkan ada dua laporan di antrean. Tombol cetak yang warnanya salah mengganggu semua toko, tetapi tidak ada yang bekerja dua kali karenanya. Laporan kas yang kurang seribu hanya terlihat di satu toko, dan pemiliknya sekarang menjumlah manual setiap malam. Kalau hanya melihat jumlah toko, kamu akan memilih yang pertama. Tiga pertanyaan tadi memindahkan pilihanmu ke yang kedua.') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti berlaku', body:
        p('Tidak semua angka menuntut ketepatan mutlak. Jumlah penonton video, perkiraan waktu tiba ojek, dan jarak tempuh lari memang taksiran, dan orang menerimanya selama tampil sebagai taksiran. Kata “sekitar” di depan angka sudah mengatur harapannya.',
          'Masalah muncul ketika angka taksiran ditampilkan seperti angka pasti. Jadi sebelum menilai sebuah selisih, tanyakan janji apa yang dibuat layar itu. Laporan kas menjanjikan setiap rupiah. Kalau janjinya memang seketat itu, selisih seribu dan selisih sejuta melanggar hal yang sama, dan keduanya pantas dicari sampai ada penjelasannya.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w22-04-mitos-selisih-kecil-bug-kecil',
    title: 'Mitos: Selisih Kecil Berarti Bug Kecil',
    excerpt: 'Yang terlihat kecil baru gejalanya di satu tempat. Sebelum penyebabnya diketahui, ukuran bug belum bisa disebut. Ini cara memperkirakannya dengan jujur.',
    tags: ['Debugging', 'Prioritas'],
    lead: '“Cuma beda sedikit, taruh di antrean belakang.” Kalimat itu menilai ukuran sesuatu yang belum pernah dilihat siapa pun.',
    sections: [
      { id: 'terasa', title: 'Kenapa terasa benar', body:
        p('Di banyak hal, akibat kecil memang datang dari sebab kecil. Lantai basah sedikit karena gelas tersenggol, dan banjir karena pipa pecah. Kita terbiasa menebak besar sebab dari besar akibat.',
          'Di tempat kerja, kebiasaan itu diperkuat antrean tugas. Tiket harus diberi prioritas, dan nominal adalah angka yang paling mudah dibandingkan. Selisih seratus rupiah di bawah selisih seratus ribu. Rapi, cepat, dan terlihat adil.',
          'Sayangnya kode tidak bekerja seperti pipa. Satu kondisi yang salah tulis bisa menghasilkan selisih berapa saja, tergantung data yang kebetulan melewatinya.') },
      { id: 'contoh', title: 'Contoh dari koperasi simpan pinjam', body:
        p('Misalkan ada aplikasi koperasi. Seorang anggota melapor bahwa saldonya kurang lima ratus rupiah. Setelah dicari, ternyata setiap setoran yang masuk tepat saat pergantian hari hilang dari hitungan bunga. Anggota ini kebetulan hanya sekali menyetor pada jam itu, dengan jumlah kecil.',
          'Anggota lain yang rutin menyetor larut malam mungkin kehilangan jauh lebih banyak dan belum menyadarinya. Penyebabnya satu, tetapi kerugiannya mengikuti kebiasaan masing-masing orang. Angka dalam contoh ini karangan, polanya sangat umum.') +
        vs('Gejala dan penyebab', 'Yang kamu lihat', 'Yang belum kamu tahu',
          ['Satu akun', 'Berapa akun yang melewati jalur sama'], ['Satu tanggal', 'Sejak kapan terjadi'], ['Kurang lima ratus', 'Berapa kerugian terbesarnya'], ['Satu orang melapor', 'Berapa orang yang diam saja']) },
      { id: 'harga', title: 'Harga dari keyakinan ini', body:
        p('Menunda karena nominal punya akibat yang berlapis. Data yang salah terus bertambah setiap hari, jadi koreksinya nanti makin panjang. Jejaknya juga memudar: log lama terhapus, dan orang yang ingat kejadiannya lupa rinciannya.',
          'Ada pula akibat yang datang belakangan. Laporan salah bisa sudah dipakai untuk membayar pajak, membagi keuntungan, atau menegur karyawan. Membetulkan kode mudah, menarik kembali keputusan yang telanjur diambil jauh lebih sulit.') },
      { id: 'ganti', title: 'Keyakinan penggantinya', body:
        p('Pakai kalimat ini: ' + b('gejalanya kecil, ukuran penyebabnya belum diketahui') + '. Bedanya tampak sepele, tetapi kalimat ini menyisakan pertanyaan yang harus dijawab sebelum tiketnya digeser ke belakang.',
          'Kamu juga tidak perlu menemukan penyebabnya untuk memperoleh gambaran. Sering kali satu pemeriksaan data sudah cukup, misalnya mencocokkan total laporan dengan jumlah transaksi untuk semua akun selama sebulan terakhir. Hasilnya bisa menunjukkan apakah kejadian ini tunggal atau tersebar.') +
        quad('Menentukan urutan tanpa menebak', 'Yang menentukan letaknya adalah sebaran dan kemampuan menjelaskan. Nominal tidak ikut menjadi sumbu.',
          ['Satu tempat', 'Banyak tempat'], ['Belum bisa dijelaskan', 'Sudah bisa dijelaskan'],
          [['Selidiki', 'Beri waktu tetap hari ini untuk mencari sebarannya.'], ['Dahulukan', 'Tahan kerusakan dan kabari yang terdampak.'], ['Jadwalkan', 'Aman menunggu, asal ditulis penyebabnya.'], ['Perbaiki berurutan', 'Siapkan koreksi data bersama perbaikan kode.']], 1) },
      { id: 'periksa', title: 'Tiga pemeriksaan untuk menaksir ukuran', body:
        p('Kembali ke koperasi tadi. Tanpa mengetahui penyebabnya, kamu sudah bisa melakukan ini pada salinan data:') +
        ol(b('Melebar ke samping.') + ' Hitung ulang saldo untuk akun lain di hari yang sama. Apakah hanya satu yang meleset?',
          b('Mundur ke belakang.') + ' Hitung ulang akun yang sama untuk beberapa bulan. Sejak tanggal berapa selisihnya muncul?',
          b('Cari yang paling parah.') + ' Urutkan selisihnya dari yang terbesar. Baris teratas adalah ukuran bug yang sebenarnya, setidaknya sejauh yang terlihat hari ini.') +
        p('Pemeriksaan ketiga sering mengubah suasana. Tiket yang tadinya berbunyi “kurang lima ratus” bisa berubah menjadi “paling besar kurang dua ratus ribu, di sembilan akun”. Bugnya masih yang itu juga. Yang bertambah hanya pengetahuanmu, dan prioritasnya ikut bergeser dengan sendirinya.') },
      { id: 'benar', title: 'Kapan mitosnya ternyata benar', body:
        p('Ada selisih kecil yang memang kecil. Ciri utamanya: kamu bisa menjelaskan asalnya dan batas terbesarnya. Contohnya tagihan yang dibagi tiga orang. Sepuluh ribu dibagi tiga menghasilkan 3.333 per orang, dan satu rupiah tersisa. Untuk satu tagihan yang dibagi tiga, sisanya tidak pernah lebih dari dua rupiah. Batasnya jelas, jadi keputusan menundanya punya dasar.',
          'Perhatikan bahwa keputusan itu datang setelah penyebabnya diketahui. Urutannya penting. “Kecil karena sudah kuperiksa” dan “kecil karena angkanya kecil” terdengar mirip dalam rapat, padahal hanya yang pertama yang bisa dipertanggungjawabkan.') },
      { id: 'pakai', title: 'Yang bisa kamu ucapkan di rapat', body:
        p('Saat seseorang bilang “cuma beda sedikit”, kamu tidak perlu berdebat soal prioritas. Tawarkan pemeriksaan yang pendek:') +
        ul('“Boleh kupakai setengah jam untuk melihat berapa akun yang kena? Setelah itu kita putuskan urutannya.”',
          '“Kita bisa tunda, tetapi tolong tulis di tiketnya bahwa penyebabnya belum diketahui.”',
          '“Kalau kerugian terbesarnya bisa kita sebut, aku setuju menunggu.”') +
        p('Ketiganya membiarkan tim tetap bebas memilih. Bedanya, pilihan itu dibuat dengan mata terbuka, dan orang yang membaca tiketnya nanti tahu apa yang belum sempat diperiksa.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w22-05-empat-bekal-sebelum-membuka-kode',
    title: 'Empat Bekal yang Dikumpulkan Sebelum Membuka Kode',
    excerpt: 'Dua angka, identitas kejadian, cara hitung pelapor, dan salinan data. Ikuti satu contoh kasir klinik dari pesan pendek sampai bug yang bisa dimunculkan lagi.',
    tags: ['Debugging', 'Praktik kerja'],
    lead: '“Total kasir klinik salah.” Empat kata itu belum bisa dikerjakan. Setelah empat bekal di bawah ini terkumpul, siapa pun di timmu bisa mulai mencari.',
    sections: [
      { id: 'bahan', title: 'Bekal apa saja', body:
        p('Metode ini untuk laporan tentang angka yang salah: total, saldo, stok, jumlah hari, poin. Sebelum menyentuh kode, kumpulkan empat hal.') +
        ol(b('Dua angka.') + ' Yang muncul dan yang seharusnya.',
          b('Identitas kejadian.') + ' Tanggal, cabang, akun, atau nomor transaksi yang mengalaminya.',
          b('Cara pelapor menghitung.') + ' Dari mana ia mendapat angka yang benar.',
          b('Salinan data.') + ' Yang memunculkan angka salah itu di komputermu.') +
        p('Urutannya disusun dari yang termurah. Dua bekal pertama bisa didapat lewat satu pesan, sedangkan yang keempat mungkin butuh izin dan waktu.') },
      { id: 'dua-angka', title: 'Bekal 1 dan 2: angka dan alamatnya', body:
        p('Contohnya begini. Petugas kasir sebuah klinik menulis bahwa total hari itu salah. Kamu membalas dengan permintaan yang bisa dijawab sambil berdiri:') +
        quote('“Terima kasih laporannya. Boleh minta tiga hal? Angka yang tampil di layar, angka yang menurut Kakak benar, dan tanggal serta cabangnya. Foto layar juga boleh.”') +
        p('Jawabannya: tampil 1.185.000, seharusnya 1.260.000, cabang utara, tanggal 12. Sekarang keluhan umum tadi menjadi satu kejadian yang bisa dikunjungi. Selisihnya 75.000, dan angka itu langsung kamu tulis di tiket.',
          'Jangan minta semuanya sekaligus dalam formulir panjang. Petugas kasir sedang melayani antrean. Tiga hal yang mudah dijawab lebih cepat kembali daripada sepuluh pertanyaan yang ditunda sampai tutup.') },
      { id: 'cara', title: 'Bekal 3: cara menghitungnya', body:
        p('Angka yang benar menurut pelapor juga perlu diperiksa. Tanyakan dengan rasa ingin tahu: “Angka 1.260.000 itu Kakak jumlahkan dari mana?”') +
        table(['Jawaban yang mungkin', 'Yang kamu pelajari'],
          ['“Dari uang di laci”', 'Uang tunai saja, pembayaran kartu belum masuk'],
          ['“Dari kuitansi satu per satu”', 'Pembanding kuat, bisa dicocokkan per baris'],
          ['“Dari laporan bulanan”', 'Berasal dari aplikasi yang sama, jadi bisa ikut salah'],
          ['“Biasanya segitu”', 'Belum ada angka benar, hitung dulu bersama']) +
        p('Petugas ini menjumlah kuitansi. Kamu meminta foto daftar nominalnya, menjumlahkannya sendiri, dan memperoleh 1.260.000. Pembandingmu kuat.') },
      { id: 'salinan', title: 'Bekal 4: salinan yang memunculkan bug', body:
        p('Ambil data cabang utara tanggal 12 melalui jalur yang diizinkan di tempat kerjamu. Data klinik termasuk data pribadi yang sensitif, jadi hapus atau samarkan nama pasien dan keluhannya. Hitungan total hanya butuh nominal, waktu, dan status pembayaran.',
          'Lalu buka laporan yang sama dan bandingkan. Tuliskan langkahnya sependek mungkin supaya bisa diulang orang lain:') +
        story('Dari salinan ke bug yang bisa dipanggil', 'Contoh hasil pada kasir klinik.',
          { at: 'Coba 1', title: 'Muncul 1.260.000', text: 'Totalnya benar di komputermu. Ternyata zona waktumu berbeda dari server.', mood: 'down' },
          { at: 'Samakan', title: 'Atur zona waktu seperti server', text: 'Satu perbedaan lingkungan dihilangkan, lalu laporan dibuka lagi.' },
          { at: 'Coba 2', title: 'Muncul 1.185.000', text: 'Sama persis dengan foto petugas kasir.', tag: 'bisa dicari', mood: 'up' },
          { at: 'Coba 3', title: 'Tutup, buka, ulangi', text: 'Angkanya tetap. Langkahnya ditulis di tiket.', mood: 'up' }) +
        p('Perhatikan coba pertama. Bug yang tidak muncul pun memberi bahan: perbedaan zona waktu itu menjadi catatan penting untuk pencarian berikutnya, walau belum tentu ia satu-satunya penyebab.') },
      { id: 'alasan', title: 'Kenapa kode menunggu giliran', body:
        p('Membuka kode lebih dulu terasa lebih cepat, dan kadang memang begitu. Kerugiannya muncul ketika kamu selesai mengubah sesuatu. Tanpa dua angka, kamu tidak tahu hasil yang harus dituju. Tanpa salinan yang memunculkan bug, kamu tidak tahu apakah perubahanmu berpengaruh atau bugnya hanya sedang tidak muncul.',
          'Empat bekal ini juga membuat pekerjaannya bisa diserahkan. Kalau besok kamu sakit, rekanmu cukup membaca tiketnya dan melanjutkan dari titik yang sama. Laporan yang isinya hanya ada di kepalamu akan memaksa petugas kasir menjawab pertanyaan yang sama untuk kedua kalinya.') },
      { id: 'tiket', title: 'Rangkum menjadi satu tiket', body:
        p('Hasil akhirnya muat dalam beberapa baris yang bisa kamu salin dan isi:') +
        quote(b('Tampil:') + ' [angka di layar]. ' + b('Seharusnya:') + ' [angka benar]. ' + b('Selisih:') + ' [angka].',
          b('Di mana:') + ' [cabang atau akun], [tanggal].',
          b('Pembanding:') + ' [cara menghitung], sudah kuhitung ulang.',
          b('Cara memunculkan:') + ' [langkah], hasilnya sama [jumlah] kali.') +
        checks('Siap membuka kode kalau',
          'Aku tahu kedua angkanya dan selisihnya.',
          'Aku tahu satu tanggal dan satu tempat kejadian.',
          'Angka benar sudah kuhitung sendiri dari pembanding yang terpisah.',
          'Angka salahnya muncul di komputerku, lebih dari sekali.',
          'Data pribadi di salinan sudah disamarkan.') },
      { id: 'kurang', title: 'Kalau bekalnya tidak lengkap', body:
        p('Kadang bekal keempat mustahil didapat, misalnya karena data tidak boleh keluar dari server. Kamu masih bisa membuat data tiruan dengan pola yang sama: jumlah transaksi serupa, jam serupa, jenis pembayaran serupa. Tulis di tiket bahwa itu tiruan.',
          'Kalau bugnya tetap tidak muncul, tambahkan catatan yang lebih rinci pada bagian yang dicurigai, tanpa merekam data pribadi, lalu tunggu kejadian berikutnya. Itu lebih lambat, tetapi tetap lebih baik daripada mengubah kode tanpa cara mengetahui apakah perubahannya menolong.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w22-06-siapa-pertama-melihat-angkamu-salah',
    title: 'Siapa yang Pertama Kali Melihat Angkamu Salah?',
    excerpt: 'Kamu, tesmu, atau orang yang menghitung dengan tangan? Tinjau satu selisih kecil yang pernah kamu kejar dan lihat apa yang diceritakannya tentang cara kerjamu.',
    tags: ['Refleksi', 'Debugging'],
    lead: 'Hampir semua programmer punya satu angka yang masih diingat: kurang satu baris, lebih satu detik, atau stok yang selalu minus satu setiap Jumat.',
    sections: [
      { id: 'ingat', title: 'Pilih satu angka', body:
        p('Ambil satu selisih kecil yang pernah menyita waktumu. Tidak harus uang. Jumlah peserta yang kurang satu, absensi yang bergeser satu hari, atau poin pelanggan yang berhenti di 99 semuanya boleh.',
          'Tuliskan dalam satu baris: angkanya, berapa lama kamu mencarinya, dan apa penyebab akhirnya. Kalau penyebabnya tidak pernah ketemu, tulis itu juga. Refleksi ini tetap berguna.') },
      { id: 'siapa', title: 'Siapa yang menyadarinya lebih dulu?', body:
        p('Jawabannya menunjukkan di mana jaring pengamanmu berada.') +
        table(['Yang pertama tahu', 'Yang diungkapkannya'],
          ['Tes otomatis', 'Ada yang pernah memikirkan kasus itu. Cek apakah tesnya juga memakai data yang berantakan.'],
          ['Kamu, saat mencoba', 'Matamu terlatih, tetapi jaringnya ikut libur ketika kamu libur.'],
          ['Rekan yang membaca data', 'Pengetahuan ada di satu kepala. Pindahkan menjadi pemeriksaan rutin.'],
          ['Pemakai yang menghitung', 'Ia melakukan pekerjaan yang seharusnya dilakukan aplikasimu.']) +
        p('Baris terakhir sangat umum dan tidak perlu membuatmu malu. Ambil saja pesannya: ada satu pencocokan sederhana yang bisa dilakukan mesin setiap malam, dan sekarang masih dilakukan manusia dengan pulpen.') },
      { id: 'reaksi', title: 'Apa kalimat pertamamu waktu itu?', body:
        p('Coba ingat kata-katanya, bukan versi yang sudah dirapikan. Pilih yang paling dekat:') +
        chat('Tiga balasan yang lazim', 'Tidak ada yang jahat di sini. Setiap kalimat membuka atau menutup percakapan dengan cara berbeda.',
          { who: 'Pelapor', text: 'Jumlah hadir di aplikasi kurang satu dari daftar kertas.' },
          { who: 'Versi A', text: 'Mungkin salah tulis di kertasnya?', me: true },
          { who: 'Versi B', text: 'Oh, cuma satu ya. Nanti kucek.', me: true },
          { who: 'Versi C', text: 'Boleh lihat daftarnya? Mau kucocokkan namanya.', me: true }) +
        ul(b('Kalau versi A,') + ' kamu cenderung melindungi hasil kerjamu. Latih dirimu menghitung sebelum menjawab.',
          b('Kalau versi B,') + ' kamu menilai dari nominal. Tanyakan apa yang dilakukan pelapor sejak angkanya salah.',
          b('Kalau versi C,') + ' kamu sudah mencari pembanding. Pastikan kamu juga memberi kabar setelahnya, karena pelapor sering tidak pernah tahu akhirnya.') },
      { id: 'lama', title: 'Kenapa pencariannya lama?', body:
        p('Selisih kecil sering memakan waktu yang terasa tidak sebanding. Lihat kembali ke mana jam-jammu pergi. Apakah habis untuk memunculkan bugnya? Untuk mencoba-coba perubahan? Untuk menunggu orang lain memberi akses data?',
          'Jika sebagian besar habis sebelum bugnya bisa dimunculkan, yang perlu diperbaiki adalah cara menyalin dan menyiapkan data. Jika habis setelah bugnya muncul, yang perlu dilihat adalah caramu menguji dugaan. Dua keadaan itu terasa sama melelahkannya, padahal obatnya berlainan.',
          'Kalau kamu tidak bisa menjawab karena tidak ingat, itu juga jawaban. Berarti tidak ada catatan yang tersisa dari pencarian yang mungkin memakan seharian.') },
      { id: 'jaring', title: 'Pencocokan apa yang bisa mendahuluinya?', body:
        p('Pikirkan satu kalimat yang selalu benar kalau aplikasimu sehat. Untuk toko: total laporan sama dengan jumlah semua transaksi yang sah. Untuk absensi: hadir ditambah izin ditambah alpa sama dengan jumlah siswa. Untuk stok: stok kemarin ditambah masuk dikurangi keluar sama dengan stok hari ini.',
          'Kalimat seperti itu bisa dijadikan pemeriksaan terjadwal. Ia tidak akan memberi tahu penyebabnya, tetapi ia memberi tahu bahwa ada yang meleset sebelum seseorang membuka buku tulis. Seandainya pemeriksaan ini sudah ada, apakah selisih yang kamu ingat tadi akan tertangkap? Kalau tidak, kalimat apa yang kurang?') },
      { id: 'penutup-pelapor', title: 'Apakah pelapornya tahu akhir ceritanya?', body:
        p('Pertanyaan ini jarang diajukan, padahal jawabannya menentukan apakah kamu akan menerima laporan berikutnya. Ingat lagi orang yang dulu menyadari selisih itu. Setelah masalahnya selesai, apakah ada yang memberitahunya?') +
        ul('Kalau ya, dan kamu menyebut penyebabnya dengan bahasa sehari-hari, orang itu sekarang tahu bahwa ketelitiannya berguna.',
          'Kalau ya, tetapi hanya “sudah dibetulkan”, ia mungkin masih menghitung manual karena tidak tahu apa yang berubah.',
          'Kalau tidak, ia mungkin menganggap laporannya menghilang. Kabar yang terlambat berbulan-bulan pun masih pantas dikirim.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Pilih satu angka di aplikasimu yang dipakai orang untuk mengambil keputusan. Hitung ulang secara manual untuk satu hari dan satu akun, memakai sumber yang berbeda dari laporan itu.') +
        checks('Selesai kalau',
          'Aku punya dua angka dari dua jalan yang berbeda.',
          'Aku bisa menjelaskan setiap selisihnya, atau menulis bahwa belum bisa.',
          'Aku menulis satu kalimat yang selalu benar tentang angka itu.') +
        p('Kalau dua angkanya sama, kamu baru saja mendapat alasan yang nyata untuk percaya pada laporanmu. Kalau berbeda, kamu orang pertama yang tahu, dan itu posisi yang jauh lebih enak daripada menerima foto buku tulis pada Senin pagi.') },
    ],
  },
];
