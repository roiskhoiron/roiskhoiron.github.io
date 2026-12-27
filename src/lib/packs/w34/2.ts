import { p, ul, ol, b, quote, table, vs, checks, story, chat, cycle, iceberg, range, fig, node, arr, row, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w34-07-harga-menunggu-waktu-luang',
    title: 'Harga yang Dibayar Sambil Menunggu Waktu Luang',
    excerpt: 'Menunda perapian sampai keadaan tenang terdengar disiplin. Selama menunggu, setiap tiket tetap menambah tambalan. Lihat bagaimana ongkosnya tumbuh.',
    tags: ['Utang teknis', 'Kebiasaan kerja'],
    lead: '“Nanti saja, kalau sudah agak longgar.” Kalimat itu terdengar bijak di hampir semua rapat. Ia juga membuat keputusan yang tidak disadari orang-orang di ruangan.',
    sections: [
      { id: 'masuk-akal', title: 'Rencana yang terdengar masuk akal', body:
        p('Sebuah aplikasi katering melayani pesanan makan siang kantor. Kode bagian menu sudah sulit diikuti: harga paket dihitung di beberapa tempat, dan aturan jumlah minimal tersebar di layar yang berbeda. Tim sepakat membenahinya pada akhir tahun, ketika kantor-kantor libur dan pesanan turun.',
          'Alasannya rapi. Membongkar menu selagi dapur memakainya setiap pagi memang berisiko. Lebih baik menunggu, menyusun daftar lengkap, lalu menyelesaikan semuanya sekaligus dengan tenang.',
          'Lalu ada kesepakatan kedua yang jarang ditulis: sampai akhir tahun, bagian itu tidak usah disentuh. Kalau ada tiket lewat sana, kerjakan secukupnya.') +
        p('Kelihatannya hanya satu keputusan. Kalau diperhatikan, ada dua hal yang disepakati bersamaan: kapan akan merapikan, dan bagaimana bersikap sampai hari itu tiba. Yang pertama dibahas panjang lebar, yang kedua lewat begitu saja.') },
      { id: 'kedua', title: 'Kesepakatan kedua yang mahal', body:
        p('Kesepakatan pertama belum tentu terjadi. Kesepakatan kedua langsung berlaku mulai sore itu. Orang mulai menambal dengan hati ringan, karena setiap tambalan sudah punya janji akan dibereskan.') +
        cycle('Lingkaran menunggu', 'Setiap putaran membuat rencana akhir tahun makin besar, dan makin sulit dijalankan.', 'Nanti dirapikan',
          ['Tiket datang.', 'Paket vegetarian butuh harga khusus.'], ['Ditambal.', 'Satu pengecualian ditulis di tiga layar.'], ['Daftar bertambah.', 'Tambalan ikut masuk rencana perapian.'], ['Rencana membesar.', 'Waktu tenang yang dibutuhkan makin lama.']) +
        p('Di sinilah letak keanehannya. Rencana untuk membereskan kode justru menjadi alasan untuk menambah kerusakan. Tanpa rencana besar, seseorang mungkin akan merasa tidak enak menulis pengecualian keempat. Dengan rencana besar, rasa tidak enak itu hilang.') },
      { id: 'ongkos', title: 'Ongkos yang tidak masuk hitungan', body:
        p('Saat memutuskan menunggu, orang biasanya membandingkan dua hal: merapikan sekarang atau merapikan nanti, dengan anggapan pekerjaannya sama. Anggapan itu keliru. Pekerjaan yang ditunda tumbuh selama ditunda.') +
        range('Taksiran membereskan harga paket', 'Angka contoh untuk menunjukkan arah, tanpa pengukuran.', 'hari', 15,
          { name: 'Awal tahun', from: 2, to: 3 }, { name: 'Pertengahan', from: 4, to: 7, note: 'aturan bertambah' }, { name: 'Akhir tahun', from: 7, to: 14, note: 'asal aturan mulai lupa' }) +
        p('Rentangnya melebar karena yang bertambah juga ketidaktahuan. Orang yang menulis pengecualian vegetarian masih ingat alasannya pada bulan itu. Sepuluh bulan kemudian, tidak ada yang berani menghapusnya, karena tidak ada yang tahu apakah masih dipakai.') +
        p('Bagian yang mahal di akhir tahun nanti adalah bertanya. Menghapus satu pengecualian bisa selesai dalam semenit, sedangkan memastikan bahwa ia boleh dihapus mungkin butuh dua hari menunggu jawaban dapur.') },
      { id: 'pisahkan', title: 'Pisahkan yang butuh tenang dari yang tidak', body:
        p('Daftar perapian akhir tahun biasanya mencampur dua jenis pekerjaan. Mengubah cara menu disimpan di basis data memang butuh rencana dan jam sepi. Memberi nama pada angka jumlah minimal tidak butuh jam sepi sama sekali.',
          'Karena tercampur dalam satu daftar dengan satu tanggal, yang kecil ikut menunggu yang besar. Itu seperti menunda mengganti lampu dapur sampai seluruh rumah direnovasi. Keluarkan yang kecil dari daftar, dan sebagian beban langsung bisa dikerjakan di sela tiket biasa.') +
        p('Setelah dipisah, periksa lagi daftar besarnya. Sering kali yang tersisa hanya dua atau tiga pekerjaan, dan alasannya jauh lebih mudah dijelaskan. “Kami butuh satu malam untuk memindahkan data menu” terdengar berbeda dari “kami butuh dua minggu untuk beres-beres”. Orang dapur pun bisa membantu memilih malamnya.') },
      { id: 'aturan', title: 'Kalau tetap harus menunggu', body:
        p('Kadang menunggu adalah pilihan yang tepat, misalnya karena seluruh modul akan diganti dan tanggalnya sudah pasti. Kalau begitu, jaga supaya masa menunggu tidak menambah beban:') +
        ol('Tulis alasan menunggu dan tanggal keputusan akan ditinjau lagi.',
          'Setiap tambalan baru wajib meninggalkan catatan pendek: apa yang ditambal, untuk siapa, kapan boleh dihapus.',
          'Tambalan ditaruh di satu tempat yang sama, jangan disebar ke layar lain.',
          'Kalau tanggal peninjauan lewat dan keadaan tetap ramai, rencananya dianggap gugur dan dipotong.') +
        p('Aturan ketiga memberi manfaat paling cepat. Pengecualian vegetarian yang ditulis di satu fungsi bisa dihapus dalam lima menit. Yang tersebar di tiga layar harus diburu.') +
        p('Tulis keempatnya di tempat yang dilihat saat meninjau kode, jangan di dokumen yang harus dicari. Aturan masa menunggu hanya berguna kalau muncul tepat ketika seseorang akan menempelkan pengecualian berikutnya.') },
      { id: 'ukur', title: 'Pertanyaan untuk rapat berikutnya', body:
        p('Saat seseorang berkata “tunggu longgar dulu”, tanyakan dengan ramah: ' + b('selama kita menunggu, apa yang akan terjadi pada bagian ini?'),
          'Kalau jawabannya “tidak disentuh sama sekali”, menunggu memang murah. Kalau jawabannya “ada lima tiket yang akan lewat sana”, berarti waktu luang yang ditunggu akan menerima pekerjaan yang lebih berat daripada hari ini. Kelima tiket itu juga lima kesempatan untuk membayar sedikit demi sedikit, dan tidak satu pun butuh libur akhir tahun.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w34-08-daftar-empat-belas-jadi-tujuh-belas',
    title: 'Daftar Perapianmu Bertambah Padahal Belum Dimulai',
    excerpt: 'Tiga minggu lalu ada empat belas baris, sekarang tujuh belas. Kenali arti tiga baris tambahan itu dan hentikan pertumbuhannya hari ini juga.',
    tags: ['Utang teknis', 'Catatan kerja'],
    lead: 'Kamu membuka dokumen itu hanya untuk mencari nama satu fungsi. Matamu berhenti di nomor terakhir. Bukankah kemarin baru empat belas?',
    sections: [
      { id: 'hitung', title: 'Kamu menghitung ulang dari atas', body:
        p('Dokumennya berjudul “Rapikan Desember”. Tiga minggu lalu kamu menyusunnya untuk aplikasi servis AC: jadwal teknisi, stok freon, kuitansi, dan seterusnya. Empat belas baris, terasa lengkap, bahkan sedikit membanggakan.',
          'Sekarang ada tujuh belas. Tidak ada yang mencurigakan pada tiga baris terbarunya. Semuanya ditulis oleh timmu sendiri, dengan niat baik.') +
        table(['Baris baru', 'Asalnya'],
          ['Gabungkan dua cara menghitung ongkos kunjungan', 'Tiket biaya luar kota, minggu pertama'],
          ['Hapus kolom “catatan2”', 'Tiket keluhan pelanggan, minggu kedua'],
          ['Betulkan status “selesai (sementara)”', 'Tiket garansi, minggu ketiga']) +
        p('Kamu menghitung sekali lagi dari atas, berharap ada baris ganda. Tidak ada. Dalam tiga minggu daftar itu tumbuh satu baris per minggu, dan Desember masih beberapa bulan lagi. Tidak perlu kalkulator untuk membayangkan panjangnya nanti.') },
      { id: 'arti', title: 'Tiga baris itu dibuat, tidak ditemukan', body:
        p('Daftar perapian bisa bertambah karena dua sebab. Pertama, kamu menemukan masalah lama yang belum tercatat. Itu kabar baik, karena pengetahuanmu bertambah. Kedua, kamu membuat masalah baru dan mencatatnya. Itu yang terjadi di sini.',
          'Ketiganya lahir dari tiket yang dikerjakan setelah tim sepakat menunggu Desember. Catatannya bahkan terasa seperti bentuk tanggung jawab: “aku tahu ini jelek, sudah kutulis”. Menulisnya di daftar membuat rasa bersalah pindah ke dokumen, dan tambalannya tetap tinggal di aplikasi.') +
        p(b('Cara membedakannya:') + ' lihat kapan kodenya ditulis. Kalau lebih muda daripada daftarnya, baris itu hasil keputusan tim sendiri.') +
        p('Menemukan ini memang tidak menyenangkan, apalagi kalau salah satu baris ditulis olehmu. Tahan keinginan untuk mencari siapa yang paling banyak menyumbang. Ketiganya mengikuti kesepakatan yang dibuat bersama, sehingga yang perlu diubah adalah kesepakatannya.') },
      { id: 'tanda', title: 'Tanda lain yang menyertainya', body:
        ul('Pesan perubahan kode mulai memuat kata “sementara”, “dulu”, atau “nanti dirapikan”.',
          'Saat meninjau kode, komentar seperti “ini kan mau dibongkar” dipakai untuk meloloskan apa saja.',
          'Nama baru dibuat dengan angka di belakang: catatan2, hitungBaru, statusFix.',
          'Tidak ada yang membaca daftar itu kecuali untuk menambahkan sesuatu.') +
        p('Butir kedua paling berpengaruh. Ketika alasan “mau dibongkar” diterima sekali, ia menjadi tiket masuk gratis untuk semua orang sampai Desember.') +
        p('Coba cari kata “sementara” di seluruh kode. Lihat kapan masing-masing ditulis. Kalau banyak yang sudah berumur bertahun-tahun, kamu punya gambaran tentang nasib tiga baris barumu seandainya Desember lewat tanpa pembongkaran.') },
      { id: 'sepuluh', title: 'Sepuluh menit untuk menghentikannya', body:
        story('Dari kaget ke satu tindakan', 'Waktunya contoh. Tujuannya menghentikan pertambahan, belum menyelesaikan isinya.',
          { at: 'Menit 0–3', title: 'Beri tanda pada baris muda', text: 'Lingkari semua baris yang lahir setelah daftar dibuat.' },
          { at: 'Menit 3–5', title: 'Pilih yang paling baru', text: 'Penulisnya masih ingat alasannya, dan perubahannya masih kecil.' },
          { at: 'Menit 5–8', title: 'Tanya penulisnya', text: '“Kalau dibetulkan hari ini, butuh berapa lama?”', tag: 'sering kali sebentar' },
          { at: 'Menit 8–10', title: 'Kabari tim', text: 'Usulkan satu aturan untuk tiket berikutnya.', mood: 'up' }) +
        p('Aturannya cukup satu kalimat: “Mulai hari ini, tiket boleh lewat kode jelek, tetapi tidak menambah baris di daftar ini.” Aturan itu tidak meminta siapa pun merapikan masalah lama. Ia hanya menutup keran.') +
        p('Mulailah dari status “selesai (sementara)”. Umurnya baru beberapa hari, dan penulisnya masih ingat bahwa status itu dibuat untuk teknisi yang harus kembali membawa suku cadang. Nama “menunggu suku cadang” menjelaskan semuanya, dan mengubahnya sekarang hanya menyentuh sedikit tempat. Enam bulan lagi, status itu mungkin sudah muncul di laporan bulanan dan di aplikasi teknisi.') },
      { id: 'kalau-ditolak', title: 'Saat rekanmu keberatan', body:
        chat('Percakapan yang mungkin terjadi', 'Keberatannya wajar. Jawabannya tidak perlu panjang.',
          { who: 'Rekan', text: 'Buat apa dirapikan sekarang? Desember juga dibongkar.' },
          { who: 'Kamu', text: 'Kalau Desember jadi, bongkarnya lebih ringan. Kalau tidak jadi, kita tetap aman.', me: true },
          { who: 'Rekan', text: 'Tenggatku mepet.' },
          { who: 'Kamu', text: 'Oke, lewati dulu. Tapi taruh tambalannya di satu tempat dan tulis kapan boleh dihapus.', me: true }) +
        p('Kamu tidak perlu memenangkan perdebatan tentang Desember. Cukup tunjukkan bahwa tidak menambah kerusakan menguntungkan di kedua kemungkinan.') },
      { id: 'sesudah', title: 'Setelah daftarnya berhenti tumbuh', body:
        p('Tulis angka tujuh belas di atas dokumen beserta tanggalnya. Dua minggu lagi, bandingkan. Kalau angkanya tetap, aturanmu bekerja dan kamu bisa mulai memikirkan cara menguranginya. Kalau naik lagi, periksa asalnya. Baris yang naik karena penemuan masalah lama boleh dirayakan sedikit. Baris yang naik karena tambalan baru perlu dibicarakan pada hari yang sama, selagi masih kecil.',
          'Satu pengecualian: ketika pelanggan tidak bisa memanggil teknisi sama sekali, tambal dulu, catat, dan bereskan setelah layanan pulih.') +
        p('Lama-lama angka di atas dokumen itu menjadi percakapan yang sehat. Orang mulai bertanya “ini menambah baris atau tidak?” sebelum mengirim perubahan. Pertanyaan pendek itu sudah melakukan sebagian besar pekerjaan yang dulu diserahkan kepada Desember.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w34-09-rencana-besar-jadi-izin-menambal',
    title: 'Saat Rencana Besar Menjadi Izin untuk Menambal',
    excerpt: 'Janji membongkar semuanya nanti bisa menurunkan standar hari ini. Pahami mekanismenya dan pasang aturan sederhana: jangan tinggalkan lebih buruk.',
    tags: ['Utang teknis', 'Prinsip kerja'],
    lead: 'Orang yang berencana diet mulai Senin sering makan paling banyak di hari Minggu. Tim yang berencana membongkar kode punya hari Minggunya sendiri, dan kadang berlangsung berbulan-bulan.',
    sections: [
      { id: 'mekanisme', title: 'Yang pasti dan yang belum tentu', body:
        p('Kalimat “nanti dibongkar semua, jadi sekarang tambal saja” berisi dua kejadian. Kejadian pertama ada di masa depan dan bergantung pada banyak hal: jadwal, persetujuan, orang yang masih ada di tim. Kejadian kedua terjadi sore ini juga.',
          'Prinsipnya begini: ' + b('jangan membayar kerusakan yang pasti dengan perbaikan yang belum tentu.') + ' Kalau pembongkaran benar terjadi, tambalanmu hanya terbuang. Kalau tidak terjadi, tambalanmu menjadi bagian tetap dari aplikasi.') +
        table(['', 'Ditambal asal', 'Ditinggal sama baiknya'],
          ['Pembongkaran terjadi', 'Pekerjaan pembongkaran lebih berat', 'Pembongkaran lebih ringan'],
          ['Pembongkaran batal', 'Kode makin buruk tiap bulan', 'Keadaan tetap terkendali']) +
        p('Kolom kanan lebih baik di kedua baris. Kamu tidak perlu menebak apakah rencana besar akan jadi untuk memilihnya.') },
      { id: 'kenapa', title: 'Kenapa janji bisa menurunkan standar', body:
        p('Standar kerja sehari-hari dijaga oleh rasa akan bertemu lagi. Kamu menulis nama fungsi yang jelas karena tahu bulan depan kamu akan membacanya. Begitu ada kabar bahwa seluruh berkas akan dihapus, alasan itu lenyap.',
          'Akibatnya menular lewat peninjauan. Orang yang biasanya teliti ikut meloloskan, karena protes terasa berlebihan untuk kode yang “sebentar lagi mati”. Standar turun di seluruh tim tanpa pernah ada rapat yang menurunkannya.') +
        iceberg('Rencana pembongkaran', 'Rencananya terlihat baik. Pengaruhnya pada pekerjaan harian jarang dibicarakan.', 'Aplikasi laundry akan ditulis ulang',
          'Tambalan baru dianggap sementara', 'Tes tidak lagi ditambah', 'Pertanyaan saat peninjauan berkurang', 'Orang baru belajar dari kode yang tidak dijaga') +
        p('Ada unsur lain yang memperkuatnya. Menambal di atas kode yang akan mati terasa seperti penghematan: buat apa menghabiskan tenaga untuk sesuatu yang dibuang? Hitungannya benar kalau tanggal matinya benar. Begitu tanggal itu mundur, penghematan tadi berubah menjadi tagihan yang dibayar oleh orang yang belum tentu ikut membuat keputusan.') },
      { id: 'garis', title: 'Garis bawah: tidak lebih buruk', body:
        p('Menyuruh semua orang merapikan selama masa menunggu mungkin terlalu berat. Ada aturan yang lebih rendah dan jauh lebih mudah ditaati: tinggalkan bagian yang kamu lewati dalam keadaan ' + b('tidak lebih buruk') + ' daripada saat kamu datang.',
          'Contohnya, tiket di aplikasi laundry meminta ongkos antar untuk kawasan baru. Kodenya punya deretan pengecualian per kawasan. Menambah satu baris di deretan itu, di tempat yang sama dengan pola yang sama, masih memenuhi aturan. Menyalin seluruh deretan ke halaman kasir karena lebih cepat, melanggar.') +
        vs('Ukuran sederhananya', 'Lebih buruk', 'Tidak lebih buruk',
          ['Aturan disalin ke layar kedua', 'Aturan ditambah di tempatnya'],
          ['Nama baru dengan akhiran 2', 'Nama lama dipakai atau dibetulkan'],
          ['Cabang kondisi tanpa penjelasan', 'Satu baris alasan di sampingnya']) +
        p('Aturan ini sengaja dibuat rendah supaya bisa dijalankan pada hari yang buruk. Ketika tenggat mepet, orang jarang sanggup memperbaiki keadaan. Menjaga agar tidak bertambah parah masih bisa dilakukan, bahkan dalam lima menit terakhir sebelum mengirim perubahan.') },
      { id: 'lain', title: 'Contoh dari atap rumah', body:
        p('Atap yang akan diganti total tahun depan mulai bocor. Pemilik rumah menaruh ember, lalu terpal, lalu paku tambahan di genteng yang sudah retak. Setiap tindakan masuk akal, karena atapnya toh akan dibongkar.',
          'Kalau penggantian tertunda setahun lagi, air sudah masuk ke rangka kayu dan plafon. Biaya yang semula hanya atap menjadi atap, rangka, dan langit-langit. Satu genteng yang diganti dengan benar pada kebocoran pertama mungkin akan ikut terbuang saat renovasi. Harganya tetap jauh lebih kecil daripada rangka yang lapuk.') +
        p('Perhatikan juga siapa yang menanggungnya. Keputusan memasang terpal dibuat saat hujan, oleh orang yang sedang panik. Tagihan rangka kayu datang setahun kemudian, saat keadaan sudah tenang dan alasan memasang terpal sudah dilupakan. Kode bekerja dengan jarak waktu yang mirip, sehingga hubungan sebab dan akibatnya mudah luput.') },
      { id: 'patah', title: 'Kapan menambal memang tepat', body:
        ul('Tanggal penggantiannya sudah pasti, dekat, dan penggantinya sudah berjalan untuk sebagian pemakai.',
          'Yang ditambal hanya hidup beberapa hari, misalnya halaman promo akhir pekan.',
          'Layanan sedang terganggu dan setiap menit merugikan orang.') +
        p('Syarat pertama menuntut bukti, dan bukti itu berupa pekerjaan yang sudah berjalan. Rencana di dokumen belum cukup. Kalau penggantinya belum punya satu baris kode pun, perlakukan aplikasi yang sekarang seolah-olah ia akan hidup lama. Pengalaman umum di dunia perangkat lunak menunjukkan bahwa hal yang disebut sementara sering bertahan jauh melewati dugaan pembuatnya.') +
        p('Untuk ketiga keadaan itu, beri tambalan tanggal kedaluwarsa. Tulis di sampingnya kapan harus dilihat lagi dan siapa yang akan melihatnya. Tambalan yang punya tanggal masih bisa ditagih. Yang tidak punya tanggal pelan-pelan menjadi cara kerja resmi aplikasi laundry itu.') },
      { id: 'pakai', title: 'Kalimat untuk dipakai saat meninjau', body:
        p('Ketika seseorang berkata “ini nanti dibongkar kok”, kamu tidak perlu membantah rencananya. Tanyakan saja: “Kalau ternyata tidak jadi dibongkar, apakah kita nyaman memeliharanya setahun?” Pertanyaan itu netral, mudah dijawab, dan menggeser penilaian dari harapan ke keadaan yang mungkin terjadi. Jawaban “tidak” berarti perubahan itu masih perlu satu perbaikan kecil sebelum diterima.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w34-10-mitos-merapikan-harus-tanpa-gangguan',
    title: 'Mitos: Merapikan Kode Harus Tanpa Gangguan',
    excerpt: 'Pekerjaan besar memang butuh ketenangan. Sayangnya alasan itu sering dipinjam untuk menunda pekerjaan kecil yang selesai sebelum kopimu habis.',
    tags: ['Kebiasaan kerja', 'Utang teknis'],
    lead: 'Mengganti fondasi rumah tidak bisa dilakukan sambil menerima tamu. Mengganti engsel pintu bisa. Di daftar perapian kode, keduanya sering ditulis dengan kata yang sama.',
    sections: [
      { id: 'asal', title: 'Dari mana keyakinan ini datang', body:
        p('Hampir semua programmer punya kenangan buruk tentang perapian yang terpotong. Kamu membongkar satu fungsi, menemukan tiga ketergantungan, lalu dipanggil rapat. Sepulangnya, kode tidak bisa dijalankan dan kamu lupa sudah sampai mana.',
          'Pengalaman itu nyata, dan pelajarannya terasa jelas: jangan mulai kalau tidak ada waktu panjang. Pelajaran itu tepat untuk pekerjaan yang tadi. Lalu tanpa sadar ia diterapkan ke semua pekerjaan yang berlabel “merapikan”.') +
        p('Lingkungan kerja ikut menguatkannya. Banyak nasihat tentang fokus menyarankan blok waktu panjang tanpa notifikasi, dan nasihat itu memang membantu untuk pekerjaan berat. Dari sana mudah sekali menyimpulkan bahwa sela lima belas menit tidak ada gunanya untuk kode.') },
      { id: 'campur', title: 'Satu kata untuk pekerjaan yang jauh berbeda', body:
        p('Coba lihat catatan sebuah aplikasi toko buku. Semua baris di bawah ini ditulis tim sebagai “perapian”, dan semuanya menunggu waktu tenang.') +
        range('Lima “perapian” di toko buku', 'Lama pengerjaan adalah contoh. Yang perlu dilihat adalah jarak antarbarisnya.', 'jam', 40,
          { name: 'Ganti nama variabel d menjadi diskon', from: 0.25, to: 0.5 },
          { name: 'Hapus halaman promo lama', from: 0.5, to: 1 },
          { name: 'Pecah fungsi checkout', from: 1, to: 3, note: 'bisa dipotong' },
          { name: 'Satukan aturan ongkos kirim', from: 4, to: 8, note: 'bisa dipotong' },
          { name: 'Pindah ke basis data baru', from: 24, to: 40, note: 'butuh rencana' }) +
        p('Hanya baris terbawah yang sungguh membutuhkan ketenangan, jadwal, dan persetujuan. Empat baris lainnya meminjam alasannya.') +
        p('Lihat pula apa yang tersembunyi di balik kata itu ketika disampaikan kepada orang lain. Pemilik toko mendengar “perapian” dan membayangkan baris terakhir: toko tutup sementara, risiko data, tagihan besar. Wajar kalau ia menunda semuanya, termasuk penggantian nama yang selesai sebelum pesan balasannya terkirim.') },
      { id: 'harga', title: 'Yang hilang karena menunggu', body:
        p('Akibat pertama jelas: yang mudah tidak dikerjakan. Akibat kedua lebih halus. Karena perapian selalu dianggap besar, orang tidak pernah berlatih melakukan yang kecil. Ketika akhirnya ada waktu, mereka langsung membongkar banyak hal sekaligus dan mendapat satu kenangan buruk lagi. Mitosnya pun terbukti dengan sendirinya.',
          'Ada juga akibat bagi pembaca kode. Variabel ' + b('d') + ' yang seharusnya bernama ' + b('diskon') + ' dibaca oleh setiap orang yang lewat, berkali-kali, sepanjang masa menunggu.') +
        p('Kesempatan juga ikut terbuang. Hari kerja biasa penuh dengan sela pendek: menunggu tes berjalan, menunggu balasan, sisa waktu sebelum rapat. Sela itu terlalu sempit untuk fitur baru dan cukup untuk menghapus halaman promo yang sudah lama mati.') },
      { id: 'terganggu', title: 'Syarat supaya aman terpotong', body:
        p('Pertanyaan yang lebih berguna daripada “apakah aku punya waktu tenang?” adalah “kalau aku dipanggil lima menit lagi, apa yang tertinggal?”. Pekerjaan yang aman terpotong punya ciri yang bisa diperiksa:') +
        ul('Setiap langkahnya meninggalkan aplikasi dalam keadaan bisa dijalankan.',
          'Langkahnya bisa disimpan sebagai satu perubahan dengan judul yang jelas.',
          'Membatalkannya hanya butuh satu perintah.',
          'Kamu tidak perlu mengingat apa pun untuk melanjutkannya besok.') +
        p('Mengganti nama memenuhi keempatnya, terutama kalau editormu bisa mengganti semua pemakaian sekaligus. Memecah fungsi checkout juga bisa, asal dipindahkan satu bagian lalu disimpan, kemudian bagian berikutnya. Yang gagal adalah cara kerja “bongkar dulu semua, nanti disusun lagi”.') +
        checks('Cek sebelum mulai di sela pekerjaan',
          'Aku tahu langkah pertama dan langkah itu berdiri sendiri.',
          'Ada tes atau cara mencoba yang bisa diulang.',
          'Pekerjaan ini tidak mengubah data yang tersimpan.',
          'Kalau terpotong, aku tinggal menyimpan atau membatalkan.') +
        p('Kalau baru pertama kali mencoba, mulailah dengan alarm sepuluh menit. Saat alarm berbunyi, lihat keadaan kodemu. Bisa dijalankan? Bisa disimpan? Kalau dua kali jawabannya tidak, langkahmu masih terlalu besar. Latihan ini lebih berguna daripada menunggu sore yang tenang, karena ukuran langkah adalah keterampilan yang ikut terbawa ke pekerjaan besar.') },
      { id: 'benar', title: 'Kapan ketenangan memang wajib', body:
        p('Percayai mitos ini untuk pekerjaan yang mengubah data tersimpan, menyentuh cara orang masuk ke aplikasi, atau mengharuskan dua bagian berubah pada saat bersamaan. Pada pekerjaan semacam itu, terpotong di tengah berarti pembaca buku bisa melihat pesanan yang hilang atau tidak bisa masuk.',
          'Ketenangan juga berguna ketika kamu belum memahami kodenya. Membaca bagian asing membutuhkan perhatian utuh, walaupun perubahan akhirnya hanya satu baris. Pisahkan saja kedua kegiatan itu. Baca pada jam yang tenang, catat satu perubahan kecil, lalu kerjakan kapan pun ada celah.') +
        p('Setelah memisahkan membaca dan mengubah, kebutuhanmu akan ketenangan biasanya menyusut. Satu jam sepi untuk memahami aturan ongkos kirim bisa menghasilkan lima catatan, dan kelimanya dapat dikerjakan pada hari-hari yang ramai.') },
      { id: 'ganti', title: 'Keyakinan pengganti', body:
        p('Ganti kalimatnya menjadi: pekerjaan yang ' + b('tidak bisa dihentikan di tengah') + ' butuh waktu tanpa gangguan. Sisanya butuh langkah yang cukup kecil.',
          'Lalu uji sekali saja. Pilih satu nama yang selama ini membuatmu berhenti membaca, dan betulkan sebelum rapat berikutnya. Kalau dalam lima belas menit perubahan itu sudah tersimpan dan aplikasinya tetap berjalan, kamu punya satu bukti yang lebih kuat daripada tulisan ini.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w34-11-belah-daftar-perapian-k-p-b',
    title: 'Belah Daftar Perapianmu dengan Tiga Huruf',
    excerpt: 'Beri K untuk yang selesai sejam, P untuk yang bisa dipotong, B untuk yang butuh waktu khusus. Contoh lengkap dari daftar aplikasi parkir.',
    tags: ['Prioritas', 'Utang teknis'],
    lead: 'Daftar perapian yang panjang membuat orang menutup dokumennya. Tiga huruf cukup untuk mengubahnya dari sumber rasa bersalah menjadi daftar kerja.',
    sections: [
      { id: 'huruf', title: 'Arti ketiga huruf', body:
        ul(b('K, kecil.') + ' Bisa selesai dan dikirim dalam satu jam, termasuk memeriksanya.',
          b('P, potong.') + ' Lebih dari satu jam, tetapi bisa dibagi menjadi beberapa bagian yang masing-masing berguna.',
          b('B, besar.') + ' Butuh waktu khusus karena berhenti di tengah akan membahayakan.') +
        p('Huruf diberikan berdasarkan bentuk pekerjaan, terlepas dari penting atau tidaknya. Memilih mana yang layak dikerjakan adalah tahap lain. Sekarang kamu hanya mencari tahu apa saja yang ada di tanganmu.') +
        fig('Cara memberi huruf', 'Dua pertanyaan, dijawab dari kiri ke kanan. Ragu antara K dan P, pilih P.',
          row(ask('Selesai dalam sejam?'), arr('ya'), node('K', 'tempel ke tiket')),
          row(ask('Bisa dibagi dengan aman?'), arr('ya'), node('P', 'potong satu bagian', true), arr('tidak'), node('B', 'siapkan proposal'))) +
        p('Kalau ragu antara P dan B, tanyakan apakah aplikasinya tetap aman dipakai seandainya pekerjaan berhenti setelah bagian pertama. Jawaban ya berarti P.') },
      { id: 'contoh', title: 'Daftar aplikasi parkir', body:
        p('Berikut daftar sebuah aplikasi parkir gedung setelah diberi huruf. Pemberian huruf untuk delapan baris ini sebaiknya tidak lebih dari lima belas menit. Kalau satu baris diperdebatkan lebih dari dua menit, beri tanda tanya dan lanjut.') +
        table(['Yang ingin dirapikan', 'Huruf', 'Alasan'],
          ['Nama fungsi “hitung2”', 'K', 'Hanya dipakai di satu berkas'],
          ['Angka 3000 tanpa nama', 'K', 'Tarif per jam, cukup diberi nama'],
          ['Layar petugas lama', 'K', 'Sudah tidak dibuka, tinggal dihapus'],
          ['Hitungan tarif di empat tempat', 'P', 'Bisa disatukan satu tempat dulu'],
          ['Fungsi keluar gerbang 300 baris', 'P', 'Bisa dipisah per bagian'],
          ['Tes untuk tarif malam', 'P', 'Bisa ditambah per aturan'],
          ['Pindah penyimpanan foto pelat', 'B', 'Dua tempat simpan harus dijaga'],
          ['Ganti cara masuk petugas', 'B', 'Gerbang tidak boleh berhenti']) +
        p('Hasil contoh ini tiga K, tiga P, dua B. Sebelum diberi huruf, seluruh daftar terasa seperti pekerjaan berminggu-minggu.') +
        p('Baris foto pelat dan cara masuk petugas sengaja ditaruh di bawah. Keduanya sering menjadi alasan seluruh daftar terasa menakutkan. Begitu dipisahkan, enam baris lain kelihatan seperti pekerjaan biasa.') },
      { id: 'k', title: 'Untuk K: titipkan', body:
        p('Buka papan tugas dan cari tiket yang akan lewat di tempat yang sama. Tarif parkir hari libur akan menyentuh angka 3000, maka titipkan baris itu di sana. Tulis di tiketnya: “Sebelum mulai, beri nama tarif per jam. Kirim terpisah.”',
          'K yang tidak punya tiket penumpang biarkan menunggu. Kalau layar petugas lama tidak pernah dilewati siapa pun, ia belum merugikan. Menghapusnya boleh kapan saja, asalkan kamu sudah memastikan tidak ada yang memakainya.') +
        p('Batasi juga jumlahnya. Satu tiket cukup membawa satu K. Kalau dua K kebetulan berada di jalur yang sama, titipkan yang paling membantu tiket itu dan biarkan yang lain menunggu tumpangan berikutnya.') },
      { id: 'p', title: 'Untuk P: potong satu hari ini', body:
        p('Jangan memotong semua P sekaligus, karena kamu akan menghabiskan sore untuk merencanakan. Ambil satu dan potong sampai bagian pertamanya jelas. Contohnya hitungan tarif di empat tempat:') +
        ol('Tulis satu fungsi tarif dan tes untuk tiga keadaan: satu jam, lewat tengah malam, dan kehilangan karcis.',
          'Pakai fungsi itu di layar kasir. Bandingkan hasilnya dengan hitungan lama.',
          'Pakai di laporan harian.',
          'Pakai di dua tempat sisanya, lalu hapus salinan lama.') +
        p('Setelah langkah kedua pun keadaannya sudah lebih baik: ada satu tempat yang benar dan bisa ditiru. Kalau pekerjaan terhenti di sana, tidak ada yang rusak.') },
      { id: 'b', title: 'Untuk B: bicarakan terbuka', body:
        p('B tidak boleh dititipkan diam-diam ke tiket. Tulis setengah halaman untuk orang yang memutuskan. Isinya alasan, akibat kalau ditunda, dan pilihan.') +
        quote('“Foto pelat sekarang disimpan di server yang kapasitasnya hampir habis. Kalau penuh, [akibat yang terjadi]. Pilihannya: pindah penyimpanan, butuh [perkiraan] hari dan satu malam pemeliharaan; atau hapus foto yang lebih tua dari [batas] sambil menunggu. Kami menyarankan [pilihan] karena [alasan]. Mohon keputusan sebelum [tanggal].”') +
        p('Dengan dua B saja, percakapan ini menjadi ringan. Bandingkan dengan datang membawa delapan baris sekaligus dan meminta dua minggu.') },
      { id: 'periksa', title: 'Periksa hasil belahanmu', body:
        checks('Daftar yang siap dipakai',
          'Setiap baris punya satu huruf atau tanda tanya.',
          'Semua K yang punya tiket penumpang sudah ditulis di tiketnya.',
          'Satu P sudah dipotong, dan potongan pertamanya berguna sendiri.',
          'Setiap B punya alasan, pilihan, dan orang yang akan memutuskan.',
          'Tidak ada B yang menyamar sebagai K.') +
        p('Butir terakhir layak dibaca dua kali. Perkiraan satu jam sering meleset ketika kode belum pernah dibuka. Kalau K ternyata melebar, hentikan, ganti hurufnya menjadi P, dan jangan merasa gagal. Daftarmu baru saja menjadi lebih akurat.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w34-12-andai-ada-dua-minggu-kosong',
    title: 'Andai Besok Kamu Punya Dua Minggu Kosong',
    excerpt: 'Bayangkan tidak ada permintaan selama dua minggu. Pilihan pertamamu mengungkap prioritas, dan sebagian isinya mungkin bisa dimulai hari ini.',
    tags: ['Refleksi', 'Prioritas'],
    lead: 'Tidak ada pesan masuk, tidak ada tenggat, tidak ada rapat. Selama dua minggu, proyek itu milikmu sepenuhnya. Apa yang kamu buka pertama kali?',
    sections: [
      { id: 'jawab', title: 'Jawab dulu, jangan dipikir lama', body:
        p('Ambil jawaban yang muncul paling cepat. Bukan yang terdengar paling benar di depan rekan kerja. Tulis satu baris, misalnya “modul jadwal”, “cara kita menyimpan alamat”, atau “aku mau menghapus halaman lama itu”.',
          'Jawaban cepat biasanya menunjuk bagian yang paling sering mengganggumu, dan gangguan yang sering adalah petunjuk yang bagus. Jawaban yang dipikirkan lama cenderung berubah menjadi daftar yang mengesankan.') +
        p('Kalau kamu bekerja dalam tim, minta satu rekan menjawab pertanyaan yang sama tanpa melihat jawabanmu. Dua jawaban yang sama berarti gangguannya dirasakan bersama. Dua jawaban yang berbeda berarti masing-masing membayar ongkos di tempat yang tidak terlihat oleh yang lain.') },
      { id: 'jenis', title: 'Jawabanmu termasuk yang mana?', body:
        table(['Yang kamu pilih', 'Yang mungkin diungkapkannya'],
          ['Bagian yang setiap hari kamu buka', 'Kamu membayar ongkosnya terus-menerus'],
          ['Bagian yang kamu takuti', 'Ada risiko yang belum pernah dibicarakan'],
          ['Bagian yang membuatmu malu', 'Ukurannya rasa, belum tentu dampak'],
          ['Menulis ulang semuanya', 'Kamu lelah, atau belum tahu mana yang sakit'],
          ['Mencoba teknologi baru', 'Kamu ingin belajar, dan itu kebutuhan lain']) +
        p('Tidak ada baris yang salah. Hanya saja masing-masing menuntut tindakan berbeda. Rasa takut perlu diubah menjadi catatan risiko. Keinginan belajar lebih sehat diberi proyek latihan sendiri daripada menumpang di aplikasi yang dipakai orang.',
          'Kalau jawabanmu “menulis ulang semuanya”, persempit sekali lagi: seandainya hanya boleh satu layar, layar mana? Jawaban kedua ini hampir selalu lebih jujur.') },
      { id: 'hari-ketiga', title: 'Bayangkan hari ketiga', body:
        p('Sekarang lanjutkan khayalannya. Dua hari sudah berlalu. Apa yang sudah bisa kamu tunjukkan? Siapa yang akan merasakan bedanya?') +
        story('Dua versi dari minggu yang sama', 'Keduanya contoh. Coba lihat mana yang lebih mirip denganmu.',
          { at: 'Hari 1', title: 'Versi A: membaca dan mencatat', text: 'Kamu menemukan tiga hal yang bisa dibetulkan langsung.' },
          { at: 'Hari 3', title: 'Versi A: dua perbaikan terkirim', text: 'Rekanmu sudah memakai salah satunya.', mood: 'up' },
          { at: 'Hari 1', title: 'Versi B: membuat struktur baru', text: 'Semua terlihat bersih karena belum ada isinya.' },
          { at: 'Hari 3', title: 'Versi B: dua struktur berjalan', text: 'Yang lama belum bisa dihapus, yang baru belum bisa dipakai.', mood: 'down' }) +
        p('Kalau bayanganmu mengarah ke versi B, dua minggu kosong pun mungkin akan berakhir dengan pekerjaan setengah jadi. Masalahnya ada pada cara memotong pekerjaan, dan tambahan waktu tidak menyelesaikannya.') +
        p('Versi A terlihat kurang mengesankan di hari pertama. Tidak ada diagram baru, hanya catatan. Namun ia punya satu kelebihan yang menentukan: kalau hari keempat tiba-tiba ada permintaan mendesak, pekerjaan tiga hari itu tidak hilang. Coba tanyakan apakah rencanamu sendiri lulus ujian yang sama.') },
      { id: 'satu-jam', title: 'Pertanyaan yang lebih sulit', body:
        p(b('Bagian mana dari pekerjaan itu yang bisa kamu mulai dalam satu jam?') + ' Sebagian orang langsung menjawab “tidak ada”. Sebelum menerima jawaban itu, coba beberapa pintu masuk:') +
        ul('Membaca kodenya dan menulis lima baris tentang apa yang sebenarnya dilakukan.',
          'Menambah satu tes yang mengunci perilaku sekarang, termasuk perilaku yang aneh.',
          'Memberi nama pada satu nilai yang artinya harus ditebak.',
          'Menghapus satu bagian yang sudah pasti tidak dipakai.',
          'Bertanya kepada orang yang paling lama memegangnya, lalu mencatat jawabannya.') +
        p('Misalnya pilihanmu adalah modul jadwal di aplikasi futsal. Sejam cukup untuk menulis tes bagi pemesanan yang melewati tengah malam. Tes itu akan tetap berguna walaupun pembongkaran besarnya tidak pernah terjadi.') +
        p('Pilih pintu yang paling membuatmu penasaran. Membaca lalu mencatat sering diremehkan karena tidak menghasilkan kode, padahal orang yang takut pada satu modul biasanya takut karena belum pernah membacanya sampai habis. Setelah lima baris catatan, ketakutan itu berubah menjadi dua atau tiga pertanyaan yang jelas.') },
      { id: 'tetap', title: 'Kalau memang tidak ada yang muat', body:
        p('Mungkin saja jawabanmu benar-benar pekerjaan besar yang tidak bisa dicuil. Itu temuan yang berharga. Berarti yang kamu perlukan adalah percakapan dengan orang yang memegang jadwal, berbekal alasan dan pilihan. Menunggu dua minggu kosong secara diam-diam sama saja dengan tidak memintanya.',
          'Kalau kamu ternyata tidak punya jawaban apa pun sejak awal, periksa apakah kodenya memang baik-baik saja. Tidak setiap proyek memendam sesuatu. Boleh juga kamu masih baru, dan bagian yang mengganggu belum terasa.') +
        p('Kemungkinan terakhir: kamu punya jawaban, tetapi tidak yakin ada orang lain yang setuju. Itu alasan yang baik untuk bertanya sebelum mulai. Kadang rekan yang lebih lama di proyek tahu kenapa bagian itu dibuat demikian, dan penjelasan lima menit darinya menghemat dua minggu khayalan.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Tulis jawaban khayalanmu di bagian atas kertas. Di bawahnya, tulis satu potongan satu jam. Lingkari yang bawah, dan kerjakan sebelum tiketmu yang berikutnya lewat di sana.',
          'Simpan kertasnya. Kalau suatu hari dua minggu kosong itu benar-benar datang, kamu sudah punya catatan tentang apa yang tersisa. Kalau tidak datang, kamu sudah mulai.') },
    ],
  },
];
