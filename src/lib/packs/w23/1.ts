import { p, ul, ol, b, table, fig, node, arr, row, story, vs, checks, chat, quote, quad, dots, receipt, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w23-01-papan-tulis-penuh-kemungkinan',
    title: 'Empat Belas Dugaan di Papan dan Tidak Satu Pun Rencana',
    excerpt: 'Papan tulis yang penuh dugaan terasa seperti kemajuan. Lihat kenapa daftar panjang bisa menahanmu di tempat, dan apa yang perlu dikerjakan setelahnya.',
    tags: ['Debugging', 'Pemecahan masalah'],
    lead: 'Semua baris di papan itu masuk akal. Justru karena semuanya masuk akal, kamu tidak tahu harus mulai dari mana.',
    sections: [
      { id: 'papan', title: 'Setengah jam menulis, nol yang tercoret', body:
        p('Sebuah toko kelontong mencatat penjualan hari Sabtu di buku tulis: 2.347.000 rupiah. Laporan di aplikasi pembukuan yang kamu rawat menunjukkan 2.346.000. Selisihnya seribu. Dugaan pertamamu soal pembulatan diskon sudah kamu periksa kemarin, dan ternyata keliru.',
          'Hari ini kamu berdiri di depan papan tulis dan menuliskan semua yang masih mungkin. Struk tidak terkirim dari HP. Struk terkirim tetapi gagal disimpan. Barang dihapus setelah terjual. Retur dihitung dua kali. Rumus total salah. Angkanya benar, tampilannya yang keliru. Laporan lama masih tersimpan di HP.',
          'Setengah jam kemudian ada empat belas baris. Kamu mundur selangkah, membaca dari atas ke bawah, dan merasa sudah bekerja keras. Lalu muncul pertanyaan yang agak mengganggu: dari empat belas itu, mana yang sekarang kamu tahu ' + b('tidak mungkin') + '? Jawabannya belum ada.') },
      { id: 'guna', title: 'Yang sudah diberikan daftar itu', body:
        p('Menulis daftar tetap langkah yang baik. Selama dugaan hanya berputar di kepala, kamu akan kembali ke dua atau tiga favorit yang sama dan lupa sisanya. Setelah ditulis, kepalamu longgar dan orang lain bisa ikut melihat.',
          'Daftar juga menunjukkan seberapa luas wilayah yang belum kamu ketahui. Kalau dugaanmu tersebar dari HP sampai server, itu kabar jujur: kamu memang belum tahu bug ini tinggal di mana.',
          'Hanya saja, daftar menjawab pertanyaan “apa saja yang mungkin”. Pekerjaanmu butuh jawaban untuk pertanyaan lain, yaitu “apa yang kuperiksa sekarang, dan apa yang gugur setelahnya”.') },
      { id: 'hitung', title: 'Harga memeriksanya satu per satu', body:
        p('Coba taksir secara kasar. Angka di bawah hanya contoh, tetapi bentuk masalahnya nyata.') +
        receipt('Kalau semua baris diperiksa', 'Contoh hitungan untuk daftar empat belas dugaan.', 'hampir dua hari kerja',
          ['Memeriksa satu dugaan', 'sekitar satu jam'], ['Jumlah dugaan', 'empat belas'], ['Jeda pindah konteks', 'tidak dihitung'], ['Penyebab yang belum terpikir', 'tidak ada di papan']) +
        p('Baris terakhir itu yang paling mahal. Pemeriksaan satu per satu mengandaikan penyebabnya sudah tertulis. Bug yang sudah menipumu sekali punya peluang besar berasal dari sesuatu yang belum terlintas. Kamu bisa sampai di baris keempat belas dan tetap tidak punya apa-apa selain papan yang penuh coretan.') },
      { id: 'urut', title: 'Mengurutkan ternyata menebak lagi', body:
        p('Reaksi yang wajar adalah memberi nomor: yang paling mungkin di atas. Kamu mulai menimbang. Rumus total rasanya lebih mencurigakan daripada tampilan. Retur tampaknya lebih mungkin daripada laporan lama.',
          'Perhatikan kata “rasanya” dan “tampaknya”. Urutan itu lahir dari perasaan yang kemarin menunjuk pembulatan diskon. Tulisannya sekarang lebih rapi, tetapi dasarnya belum bertambah. Belum ada satu pun fakta baru di papan.') +
        p('Urutan berdasarkan perasaan juga punya efek samping. Begitu satu baris diberi nomor satu, kamu mulai mencari bukti yang mendukungnya. Baris yang diberi nomor sebelas hampir tidak akan pernah dibuka, padahal posisinya di bawah hanya karena terasa membosankan.') },
      { id: 'balik', title: 'Balik arah: cari pemeriksaan, bukan penyebab', body:
        p('Jalan keluarnya datang ketika kamu berhenti menatap baris dan mulai melihat letaknya. Sebagian dugaan bercerita tentang apa yang terjadi sebelum struk tersimpan di server. Sebagian lagi tentang apa yang terjadi sesudahnya. Di antara keduanya ada satu tempat yang bisa dilihat isinya: data yang tersimpan.') +
        fig('Satu titik memisahkan dua kelompok', 'Satu nilai di tengah menggugurkan seluruh sisi kiri atau seluruh sisi kanan.',
          row(node('Sebelum tersimpan', 'Struk tak terkirim, gagal simpan, barang terhapus'), arr(), node('Data di server', 'Jumlahnya berapa?', true), arr(), node('Sesudah tersimpan', 'Rumus, laporan lama, tampilan'))) +
        p('Jumlahkan struk Sabtu langsung dari data itu. Kalau hasilnya 2.347.000, semua dugaan di sisi kiri gugur bersama-sama, termasuk dugaan yang belum sempat kamu tulis. Kalau hasilnya 2.346.000, sisi kanan yang boleh menunggu.',
          'Kata “termasuk yang belum sempat kamu tulis” itu penting. Pemeriksaan per baris hanya menyentuh apa yang kamu bayangkan. Pemeriksaan letak menyentuh satu wilayah penuh, dengan atau tanpa imajinasimu.') },
      { id: 'pakai', title: 'Kapan papan tulis cukup diabaikan', body:
        p('Tidak semua bug butuh papan. Pesan error yang menyebut nama berkas dan nomor baris sudah memberimu alamat. Kalau hanya ada dua dugaan dan keduanya bisa diperiksa dalam beberapa menit, kerjakan saja.',
          'Papan berguna ketika dugaannya banyak, tersebar, dan mahal diperiksa. Dalam keadaan itu, pakai aturan sederhana sebelum menyentuh kode:') +
        ol('Tulis dugaannya sampai mulai terasa dipaksakan, lalu berhenti.', 'Tanyakan di bagian mana setiap dugaan terjadi.', 'Pilih satu pemeriksaan yang akan mencoret paling banyak baris, apa pun jawabannya.') +
        p('Papan yang baik di akhir pagi ditandai oleh banyaknya baris yang tercoret. Panjang daftarnya tidak lagi menarik untuk dihitung.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w23-02-kamu-mau-periksa-semuanya',
    title: '“Kamu Mau Periksa Semuanya?”',
    excerpt: 'Daftar penyebab makin panjang dan jam kerja makin pendek. Kenali saat mencatat berubah menjadi menunda, lalu pakai sepuluh menit pertama untuk memangkas.',
    tags: ['Debugging', 'Kebiasaan kerja'],
    lead: 'Pertanyaan itu datang dari rekan yang kebetulan lewat. Kamu membuka mulut untuk menjawab “iya”, lalu melihat jam.',
    sections: [
      { id: 'adegan', title: 'Di depan catatan yang terus memanjang', body:
        p('Sebuah klinik mengeluh: dua pasien memegang nomor antrean yang sama, A-17. Tidak ada pesan error. Petugas pendaftaran bilang kejadiannya kemarin sekitar pukul sembilan.',
          'Kamu membuka catatan kosong dan mulai menulis. Printer mencetak ulang. Tombol tertekan dua kali. Dua loket mendaftar bersamaan. Nomor direset di tengah hari. Koneksi putus lalu dikirim ulang. Data pasien lama terpakai. Setiap baris memancing baris berikutnya.') +
        chat('Percakapan di dekat mejamu', 'Pertanyaan pendek dari orang yang belum ikut tenggelam sering paling berguna.',
          { who: 'Rekan', text: 'Wah, banyak. Kamu mau periksa semuanya?' },
          { who: 'Kamu', text: 'Iya, satu-satu. Mulai dari printer mungkin.', me: true },
          { who: 'Rekan', text: 'Kenapa printer?' },
          { who: 'Kamu', text: '...karena paling atas.', me: true }) +
        p('Jawaban terakhir itu jujur, dan di situlah masalahnya terlihat. Urutan kerjamu ditentukan oleh urutan munculnya ide.') },
      { id: 'terjadi', title: 'Apa yang sedang terjadi di kepalamu', body:
        p('Menulis dugaan memberi rasa maju yang cepat. Setiap baris baru adalah bukti bahwa kamu berpikir. Memeriksa terasa lebih berat, karena hasilnya bisa “ternyata salah lagi”.',
          'Maka tanpa sadar kamu memperpanjang bagian yang nyaman. Daftar bertambah dari enam menjadi sebelas, sementara pengetahuanmu tentang A-17 tidak bergerak. Mencatat pelan-pelan berubah menjadi cara yang rapi untuk menunda pemeriksaan pertama.') +
        p('Ada satu tekanan lagi yang jarang diakui. Orang lain sedang melihat. Catatan yang penuh tampak seperti kerja serius, sedangkan satu pertanyaan sederhana ke basis data tampak terlalu mudah. Padahal petugas klinik tidak akan menilai panjang catatanmu. Mereka menunggu kabar tentang nomor A-17.') },
      { id: 'tanda', title: 'Tanda bahwa kamu sudah cukup menulis', body:
        ul('Baris baru mulai mirip dengan baris lama, hanya kalimatnya berbeda.',
          'Kamu menulis kemungkinan yang kamu sendiri tidak percaya, supaya daftarnya terasa lengkap.',
          'Kamu merapikan tulisan, memberi warna, atau memindahkan urutan.',
          'Kamu tidak bisa menjawab “pemeriksaan pertamaku apa” dalam satu kalimat.',
          'Kamu menghitung sisa jam kerja, padahal belum memeriksa apa pun.') +
        p('Dua tanda saja sudah cukup untuk meletakkan pena. Kalau nanti muncul ide baru yang bagus, daftarnya tidak ke mana-mana.') +
        p('Perhatikan juga reaksimu saat ditanya tadi. Kalau pertanyaan “kenapa mulai dari situ” membuatmu kesal, kemungkinan besar kamu sendiri belum punya alasannya. Rasa kesal itu petunjuk yang bagus, asalkan kamu memakainya untuk berhenti sebentar dan memilih ulang.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Dari daftar ke pemeriksaan pertama', 'Pembagian menitnya contoh. Yang dijaga adalah urutannya.',
          { at: 'Menit 0–3', title: 'Tulis faktanya di atas daftar', text: 'Dua kertas bertuliskan A-17, tercetak kemarin sekitar pukul sembilan. Hanya itu yang benar-benar kamu tahu.' },
          { at: 'Menit 3–5', title: 'Tandai letaknya', text: 'Beri huruf di tiap baris: L untuk loket, S untuk server, C untuk cetak.' },
          { at: 'Menit 5–7', title: 'Cari titik pemisah', text: 'Data pendaftaran di server ada di antara loket dan printer.', tag: 'titik tengah' },
          { at: 'Menit 7–10', title: 'Lihat nilainya', text: 'Berapa pendaftaran bernomor A-17 yang tersimpan kemarin pagi, dan apakah kedua pasien itu tercatat?', mood: 'up' }) +
        p('Jawaban menit kesepuluh langsung bermakna. Kalau tersimpan satu pendaftaran, lihat nama pasiennya. Kalau pasien kedua tercatat dengan nomor lain, curigai sisi cetak. Kalau ia tidak tercatat sama sekali, pendaftarannya gagal tersimpan atau tertimpa, dan itu lebih mendesak daripada urusan kertas. Kalau tersimpan dua, printer boleh dilupakan, dan perhatianmu pindah ke cara nomor dibagikan saat dua loket menekan tombol berdekatan.',
          'Kamu belum tahu penyebabnya pada menit kesepuluh. Kamu tahu sesuatu yang lebih berguna untuk saat ini: sisi mana yang bisa ditunda.') +
        p('Kalau ternyata data pendaftaran tidak bisa kamu buka dalam sepuluh menit, catat itu sebagai temuan. Cari orang yang punya akses, dan sebutkan persis apa yang kamu perlukan: semua pendaftaran bernomor A-17 pada tanggal kemarin, lengkap dengan jam dan loketnya, serta pendaftaran atas nama kedua pasien itu. Permintaan sespesifik ini jauh lebih cepat dijawab daripada “boleh minta akses basis data?”') },
      { id: 'jawab', title: 'Jawaban baru untuk rekanmu', body:
        p('Sekarang pertanyaan tadi bisa dijawab dengan tenang.') +
        quote('“Tidak semuanya. Aku mau lihat dulu di data tersimpan ada satu A-17 atau dua. Dari situ separuh daftar ini bisa ditunda.”') +
        p('Kalimat ini juga cocok untuk dikirim ke klinik dengan bahasa yang lebih ramah: kamu sedang memastikan apakah nomornya ganda di sistem atau hanya ganda di kertas. Orang yang menunggu biasanya lebih tenang mendengar satu pemeriksaan yang jelas daripada janji “sedang dicek semuanya”.') },
      { id: 'kecuali', title: 'Kalau pasien sedang menunggu', body:
        p('Ada keadaan yang mengubah urutan. Bila nomor ganda masih terus keluar pagi ini, tolong dulu orangnya: minta petugas menambahkan huruf loket di kertas dengan pulpen, misalnya. Antrean berjalan, dan kamu punya ruang untuk mencari.',
          'Setelah itu kembali ke daftar, dan tetapkan satu pemeriksaan sebelum menambah baris apa pun. Kalau seseorang lewat lagi dan bertanya, kamu sudah punya jawaban yang lebih baik daripada “karena paling atas”.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w23-03-nilai-sebuah-pemeriksaan',
    title: 'Ukur Pemeriksaan dari Berapa Dugaan yang Ia Gugurkan',
    excerpt: 'Dua pemeriksaan bisa sama-sama lima menit, tetapi yang satu mencoret satu baris dan yang lain mencoret tujuh. Begini cara membedakannya sebelum mulai.',
    tags: ['Debugging', 'Cara berpikir'],
    lead: 'Pemeriksaan yang bagus tetap berguna saat dugaanmu salah. Itu ukuran yang jarang dipakai, padahal mudah.',
    sections: [
      { id: 'prinsip', title: 'Dua pertanyaan sebelum memeriksa', body:
        p('Daftar dugaan adalah tumpukan pekerjaan, dan setiap pemeriksaan adalah upaya mengecilkannya. Maka sebelum menjalankan sesuatu, ajukan dua pertanyaan: apa yang gugur kalau jawabannya “ya”, dan apa yang gugur kalau jawabannya “tidak”?',
          'Pemeriksaan yang lemah hanya bicara di salah satu jawaban. Pemeriksaan yang kuat mencoret banyak baris ' + b('apa pun hasilnya') + '. Kamu tidak perlu beruntung untuk mendapat kemajuan.') },
      { id: 'contoh', title: 'Paket yang statusnya tidak bergerak', body:
        p('Ambil contoh aplikasi ekspedisi. Seorang pengirim melihat paketnya tertulis “di gudang asal” sejak tiga hari lalu, padahal penerimanya sudah memegang barang itu. Ada delapan dugaan di catatanmu: kurir lupa memindai, alat pindai rusak, pindaian tertahan karena tidak ada sinyal, pindaian ditolak server, urutan status tertukar, simpanan lama di aplikasi pengirim, zona waktu, atau halaman memuat nomor resi lain.') +
        table(['Pemeriksaan', 'Kalau “ya”', 'Kalau “tidak”'],
          ['Apakah alat pindai kurir rusak?', 'Hampir selesai', 'Satu baris gugur, tujuh tersisa'],
          ['Apakah zona waktunya keliru?', 'Hampir selesai', 'Satu baris gugur, tujuh tersisa'],
          ['Apakah pindaian terakhir ada di server?', 'Empat dugaan sebelum server gugur', 'Empat dugaan sesudah server menunggu']) +
        p('Dua baris pertama adalah taruhan. Kamu menang besar kalau tebakannya tepat, dan hampir tidak mendapat apa-apa kalau meleset. Baris ketiga memberi kemajuan yang sama di kedua sisi.') +
        p('Dari baris ketiga, langkah selanjutnya mengalir sendiri. Misalkan pindaian “diterima” memang ada di server. Berarti datanya sampai, dan pertanyaan berikutnya cukup melihat apa yang dikirim server ke aplikasi pengirim. Empat sisa dugaan terbelah lagi. Dalam dua pemeriksaan kamu sudah memegang satu atau dua baris, tanpa pernah menebak soal kurir.') },
      { id: 'kenapa', title: 'Kenapa pertanyaan seimbang lebih hemat', body:
        p('Permainan tebak benda menunjukkan alasannya. Temanmu memikirkan satu benda di rumah. “Apakah itu gunting?” mungkin saja benar, tetapi biasanya hanya membuang gunting. “Apakah benda itu ada di dapur?” membuang seluruh dapur atau seluruh sisa rumah.',
          'Selama kamu belum punya petunjuk, pertanyaan yang membagi kemungkinan kira-kira sama besar memberi informasi paling banyak per pertanyaan. Begitu pilihan tinggal sedikit, barulah pertanyaan tentang gunting masuk akal.',
          'Ada keuntungan tambahan. Dugaan yang tidak kamu tulis ikut terbuang bersama wilayahnya. Kalau pindaian terbukti tiba di server dengan benar, semua kerusakan pada kurir, alat, dan sinyal gugur untuk kasus ini, juga yang belum pernah kamu bayangkan.') +
        p('Bayangkan dua orang mengerjakan kasus yang sama. Yang pertama menebak tepat pada percobaan ketiga. Yang kedua butuh tiga pemeriksaan tempat, lalu menemukan penyebabnya. Waktunya mirip, tetapi orang kedua bisa mengulang hasil itu pada bug berikutnya. Orang pertama harus berharap naluri baiknya datang lagi.') },
      { id: 'biaya', title: 'Masukkan ongkosnya', body:
        p('Daya coret hanya separuh hitungan. Separuh lainnya adalah biaya: waktu, akses, dan risiko mengganggu orang lain.') +
        quad('Memilih pemeriksaan berikutnya', 'Mulai dari kotak yang disorot. Kotak di bawahnya dipakai kalau memang semurah itu.',
          ['Mahal', 'Murah'], ['Banyak gugur', 'Sedikit gugur'],
          [['Tunda sebentar', 'Cari versi murahnya: contoh kecil atau salinan data.'], ['Kerjakan sekarang', 'Satu kueri di titik tengah.'], ['Tinggalkan', 'Membongkar alat pindai kurir.'], ['Boleh diselipkan', 'Memuat ulang halaman, semenit selesai.']]) +
        p('Pemeriksaan satu menit yang hanya mencoret satu baris tetap layak dikerjakan. Yang perlu dihindari adalah menghabiskan setengah hari untuk satu baris, hanya karena baris itu yang paling menarik.') },
      { id: 'lain', title: 'Montir melakukan hal yang sama', body:
        p('Bawa motor yang tidak mau hidup ke bengkel. Montir yang berpengalaman jarang langsung membongkar mesin. Ia memeriksa apakah ada percikan di busi dan apakah bensin sampai ke ruang bakar. Dua pemeriksaan pendek itu memisahkan jalur listrik dari jalur bahan bakar. Setelah jelas jalurnya, barulah ia mencari komponen yang rusak.',
          'Ia mungkin punya dugaan kuat sejak awal. Ia tetap memeriksa jalurnya, karena pemeriksaan itu murah dan melindunginya dari dugaannya sendiri.') },
      { id: 'batas', title: 'Di mana prinsip ini retak', body:
        ul('Kalau penyebabnya ada dua dan saling menutupi, satu sisi bisa kamu nyatakan bersih terlalu cepat. Setelah menemukan satu, selalu periksa lagi hasil akhirnya.',
          'Kalau hasil pemeriksaannya tidak pasti, misalnya data uji berbeda dari data yang bermasalah, coretanmu ikut tidak pasti.',
          'Kalau ada petunjuk yang benar-benar kuat, ikuti saja. Pesan “kolom resi tidak ditemukan” lebih berharga daripada pembagian yang rapi.') +
        p('Di luar itu, kebiasaannya sederhana. Sebelum menjalankan pemeriksaan berikutnya, tulis di sampingnya berapa baris yang gugur di tiap jawaban. Kalau angkanya satu dan nol, cari pertanyaan yang lebih baik.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w23-04-mulai-dari-yang-paling-mungkin',
    title: 'Mitos: Selalu Mulai dari Penyebab yang Paling Mungkin',
    excerpt: 'Nasihat ini benar dalam buku, lalu meleset di meja kerja. Yang kamu sebut paling mungkin sering hanya yang paling cepat terlintas di kepala saat itu.',
    tags: ['Debugging', 'Bias berpikir'],
    lead: '“Periksa yang paling mungkin dulu” terdengar seperti akal sehat. Coba tanyakan satu hal: dari mana angka kemungkinan itu berasal?',
    sections: [
      { id: 'benar', title: 'Kenapa nasihatnya terasa benar', body:
        p('Logikanya rapi. Kalau penyebab A lebih sering terjadi daripada penyebab B, periksa A lebih dulu dan rata-rata kamu selesai lebih cepat. Bengkel, dokter, dan teknisi memakainya setiap hari.',
          'Kamu juga ingat saat cara ini berhasil. Dugaan pertama tepat, bug beres dalam lima belas menit, dan kamu merasa tajam. Hari-hari ketika dugaan pertama meleset lalu membawamu berputar sampai sore cenderung lebih kabur di ingatan, karena akhirnya tidak semenyenangkan itu.') },
      { id: 'asal', title: 'Dari mana datangnya “paling mungkin”', body:
        p('Bayangkan aplikasi bank. Seorang nasabah menerima notifikasi transfer dua kali untuk satu transaksi. Dugaan pertamamu: antrean pesan mengirim ulang. Kenapa itu? Coba bongkar dengan jujur.') +
        dots('Asal sebuah dugaan utama', 'Gambaran untuk membandingkan tarikan, tanpa pengukuran.',
          ['Baru saja kamu alami', 5, 'Bulan lalu masalahnya memang antrean.'],
          ['Mudah dibayangkan', 4, 'Pesan ganda, antrean ganda. Cocok sekali bentuknya.'],
          ['Bagian yang kamu kuasai', 4, 'Kamu tahu cara memeriksanya, jadi terasa menarik.'],
          ['Catatan kejadian sebelumnya', 1, 'Sumber yang paling layak, dan paling jarang dibuka.']) +
        p('Tiga baris teratas bercerita tentang dirimu. Hanya baris terakhir yang bercerita tentang bug. Kalau kamu tidak punya catatan, “paling mungkin” biasanya berarti ' + b('paling cepat terlintas') + '.') },
      { id: 'harga', title: 'Harga yang jarang dihitung', body:
        p('Biaya tebakan yang meleset bukan hanya waktunya. Kamu juga mulai menyayangi tebakan itu. Setelah satu jam di kode antrean, muncul keinginan agar jawabannya memang di sana. Kamu menemukan percobaan ulang yang ditulis kurang rapi, lalu memperbaikinya, dan notifikasi tetap datang dua kali.',
          'Biaya kedua adalah apa yang tersisa setelah tebakan gugur. Dugaan nomor satu salah, jadi kamu pindah ke nomor dua, dengan pengetahuan tentang letak masalah yang nyaris sama seperti tadi pagi. Lima tebakan bagus bisa habis dan peta masalahmu masih kosong.') +
        vs('Setelah pemeriksaan pertama meleset', 'Memeriksa tebakan', 'Memeriksa titik tengah',
          ['Satu dugaan gugur', 'Satu kelompok dugaan gugur'],
          ['Letak bug belum diketahui', 'Letak bug tinggal separuh'],
          ['Tergoda membela tebakan', 'Tidak ada yang perlu dibela'],
          ['Tebakan berikutnya mulai dari nol', 'Pertanyaan berikutnya lebih sempit']) +
        p('Biaya ketiga ditanggung orang di sekitarmu. Setiap kali tebakan baru muncul, kabar yang kamu berikan ikut berganti: tadi antrean, sekarang jaringan, sebentar lagi penyedia pesan. Bagi yang mendengar, penyelidikan itu tampak berjalan tanpa arah, walaupun kamu bekerja tanpa henti.') },
      { id: 'ganti', title: 'Urutan yang lebih tahan salah', body:
        p('Ganti dasar pengurutannya. Mulailah dari pemeriksaan yang membuang paling banyak kemungkinan dengan ongkos wajar, walaupun dugaan di baliknya membosankan.',
          'Untuk notifikasi ganda tadi, pertanyaannya bisa begini: berapa banyak permintaan kirim yang tercatat untuk transaksi itu di layanan notifikasi? Kalau satu, penggandaan terjadi sesudahnya, entah di penyedia pesan atau di HP. Kalau dua, penggandaan terjadi sebelumnya, dan seluruh sisi pengiriman boleh ditinggalkan.',
          'Pertanyaan itu tidak menebak siapa pelakunya, sehingga jawabannya selalu berguna. Antrean pesanmu mungkin memang bersalah. Kalau begitu, ia akan tetap ketahuan beberapa menit kemudian, kali ini dengan bukti.') },
      { id: 'kapan', title: 'Kapan mitos ini benar', body:
        p('Ada keadaan ketika menebak lebih dulu adalah pilihan yang tepat:') +
        ul('Kamu punya catatan. Dari sepuluh kejadian serupa yang tertulis, sebagian besar memang berasal dari tempat yang sama.',
          'Pemeriksaannya sangat murah. Kalau cukup membuka satu halaman pengaturan, buka saja.',
          'Baru saja ada perubahan yang menyentuh bagian itu, dan gejalanya mulai muncul tepat sesudahnya.',
          'Pesan error menunjuk langsung ke satu tempat.') +
        p('Semua keadaan itu punya bukti di belakangnya. Pengalaman yang panjang juga termasuk, asalkan kamu bisa menyebut kejadiannya dan tidak hanya merasakannya.') +
        p('Dokter dan montir termasuk kelompok ini. Mereka melihat kasus serupa berulang kali dan segera tahu apakah dugaannya tepat. Bug di aplikasimu biasanya lebih beragam, dan setelah satu penyebab diperbaiki, ia jarang datang lagi dalam bentuk yang sama. Pengalaman tetap berguna di sana, tetapi angkanya tidak setegas yang dirasakan.') },
      { id: 'batas', title: 'Beri tebakan jatah waktu', body:
        p('Kamu tidak harus membuang naluri. Beri ia ruang yang jelas: satu tebakan, sepuluh menit. Tulis dugaannya, jalankan pemeriksaannya, catat hasilnya. Kalau tepat, selamat. Kalau tidak, tutup dan pindah ke titik tengah.',
          'Jatah itu menghormati pengalamanmu tanpa menyerahkan seluruh hari kepadanya. Yang berbahaya dari tebakan adalah tebakan kedua, ketiga, dan keempat, yang masuk satu per satu dengan alasan “sebentar lagi pasti ketemu”.') +
        p('Satu kebiasaan kecil membantu nalurimu tumbuh lebih baik. Setiap kali sebuah bug selesai, tulis dugaan pertamamu di samping penyebab sebenarnya. Setelah terkumpul belasan pasang, kamu akan tahu di wilayah mana tebakanmu layak dipercaya, dan di wilayah mana kamu sebaiknya langsung mencari titik tengah. Sejak saat itu “paling mungkin” punya catatan yang mendukungnya.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w23-05-kelompokkan-dugaan-menurut-tempat',
    title: 'Kelompokkan Dugaan Menurut Tempatnya, Baru Pilih Satu Kueri',
    excerpt: 'Empat langkah mengubah daftar dugaan bug menjadi satu pemeriksaan, dikerjakan utuh pada buku perpustakaan yang sudah kembali tetapi masih tercatat dipinjam.',
    tags: ['Debugging', 'Metode kerja'],
    lead: 'Kamu butuh pena, satu kertas, dan sekitar dua puluh menit. Yang dihasilkan adalah satu pertanyaan pendek untuk program.',
    sections: [
      { id: 'kasus', title: 'Kasusnya', body:
        p('Seorang anggota perpustakaan mengembalikan buku hari Selasa. Petugas menerima, memindai, dan menaruhnya di rak. Hari Jumat anggota itu mendapat peringatan denda. Di aplikasinya, buku masih tertulis “dipinjam”.',
          'Tidak ada error yang tercatat. Semua orang mengaku melakukan bagiannya. Inilah jenis bug yang mengundang daftar panjang.') },
      { id: 'tulis', title: 'Langkah 1: tulis semuanya dalam sepuluh menit', body:
        p('Pasang pengingat sepuluh menit. Tulis pendek saja, tanpa menilai. Batas waktu menjaga supaya daftar tidak menjadi tempat bersembunyi. Untuk kasus ini misalnya keluar sembilan baris:') +
        ol('Pindaian meleset ke buku lain.', 'Alat pindai tidak tersambung.', 'Permintaan gagal di jaringan perpustakaan.', 'Permintaan terkirim dua kali dan yang kedua membatalkan.', 'Server menyimpan pengembalian pada salinan buku yang lain.', 'Status buku berubah tetapi status pinjaman tidak.', 'Tugas malam yang menghitung denda membaca data lama.', 'Aplikasi anggota menampilkan simpanan lama.', 'Anggota melihat riwayat, bukan pinjaman aktif.') },
      { id: 'tandai', title: 'Langkah 2: beri tempat pada setiap baris', body:
        p('Sekarang baca ulang dan tandai di mana setiap dugaan terjadi. Pakai nama tempat yang nyata dalam sistemmu. Empat atau lima tempat biasanya cukup.') +
        table(['Tempat', 'Nomor dugaan', 'Jumlah'],
          ['Meja petugas', '1, 2', '2'], ['Jaringan', '3, 4', '2'], ['Server', '5, 6, 7', '3'], ['Aplikasi anggota', '8, 9', '2']) +
        p('Kalau satu baris bisa terjadi di dua tempat, pecah menjadi dua baris. Kalau kamu tidak tahu tempatnya, tulis tanda tanya. Baris bertanda tanya sering menunjukkan bagian sistem yang belum kamu pahami, dan itu informasi tersendiri.') +
        p('Lihat bagaimana daftar yang tadinya datar sekarang punya bentuk. Kamu bisa menunjuk server sebagai tempat paling ramai, dan melihat bahwa separuh dugaan berada di sebelum server mengambil keputusan. Tidak ada fakta baru yang ditemukan pada langkah ini. Kamu hanya mengubah susunannya, dan pertanyaan yang tepat mulai terlihat.') },
      { id: 'titik', title: 'Langkah 3: cari titik di antara dua kelompok besar', body:
        p('Susun tempat-tempat itu menurut perjalanan datanya: meja petugas, jaringan, server, aplikasi. Lalu cari tempat yang isinya bisa dilihat dan membagi daftar kira-kira di tengah.',
          'Di sini calonnya adalah catatan pinjaman di basis data. Dugaan 1 sampai 5 akan membuat catatan itu tidak berubah, karena pengembaliannya tidak pernah tiba atau tiba di salinan yang salah. Dugaan 6 meninggalkan jejak khas: bukunya tersedia, pinjamannya aktif. Dugaan 7 sampai 9 hanya mungkin kalau catatannya sudah benar.') +
        fig('Satu catatan, tiga kemungkinan bacaan', 'Setiap jawaban menunjuk kelompok yang berbeda.',
          row(node('Masih aktif, tanpa jejak kembali', 'Dugaan 1 sampai 5'), node('Buku tersedia, pinjaman aktif', 'Dugaan 6', true), node('Sudah ditutup hari Selasa', 'Dugaan 7 sampai 9'))) +
        p('Tulis artinya ' + b('sebelum') + ' melihat hasil. Kalau tidak, kamu akan tergoda menafsirkan jawabannya supaya cocok dengan dugaan favorit.') +
        p('Bagaimana kalau titik tengahnya tidak bisa dilihat? Geser satu langkah ke tetangganya. Kalau catatan pinjaman tertutup bagimu, daftar permintaan yang diterima server mungkin masih terbuka. Pembagiannya sedikit kurang seimbang, tetapi pemeriksaan yang bisa dilakukan sekarang mengalahkan pemeriksaan sempurna yang menunggu izin sampai besok.') },
      { id: 'periksa', title: 'Langkah 4: periksa nilainya', body:
        p('Buka satu pinjaman itu lewat nomornya. Jangan mencari di seluruh tabel. Bandingkan dengan salinan buku yang dipegang petugas.',
          'Misalkan hasilnya: pinjaman masih aktif, tidak ada tanggal kembali, tetapi salinan lain dari judul yang sama tercatat kembali pada Selasa pukul 10.12. Satu tatapan, dan daftar sembilan baris tinggal dua: pindaian meleset ke buku lain, atau server memilih salinan yang salah. Langkah berikutnya jelas, yaitu mencocokkan kode batang di buku fisik dengan kode yang diterima server.',
          'Tugas malam, simpanan lama, dan tampilan aplikasi tidak kamu sentuh sama sekali. Mereka hanya menampilkan data yang memang sudah keliru sebelumnya.') +
        p('Seandainya jawabannya lain, kamu tetap maju. Pinjaman yang sudah ditutup hari Selasa akan memindahkan perhatianmu ke tugas denda dan aplikasi anggota. Buku tersedia dengan pinjaman aktif akan menunjuk satu bagian kode, yaitu tempat dua catatan itu seharusnya berubah bersama. Catat hasilnya di kertas yang sama, lengkap dengan nomor pinjaman dan jamnya, supaya kamu tidak perlu mengulang pemeriksaan itu sore nanti.') },
      { id: 'pakai', title: 'Lembar untuk bugmu berikutnya', body:
        checks('Sebelum menjalankan pemeriksaan pertama',
          'Daftarnya selesai dalam sepuluh menit dan sudah kutinggalkan.',
          'Setiap baris punya tempat, atau tanda tanya.',
          'Aku tahu urutan tempat yang dilewati data.',
          'Titik yang kupilih bisa dilihat isinya sekarang.',
          'Arti setiap jawaban sudah kutulis sebelum melihat hasilnya.',
          'Apa pun jawabannya, lebih dari satu baris akan tercoret.') +
        p('Kalau butir terakhir tidak bisa dicentang, mundur ke langkah tiga dan geser titiknya. Dan kalau daftarmu hanya berisi dua atau tiga baris, lewati lembar ini. Memeriksanya langsung lebih cepat daripada mengelompokkannya.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w23-06-seperti-apa-papan-tulismu',
    title: 'Ke Mana Kamu Menumpahkan Isi Kepala Saat Bug Rumit?',
    excerpt: 'Papan tulis, kertas bekas, atau dokumen kosong: tempatmu menulis dugaan menyimpan petunjuk tentang caramu mencari bug. Periksa tiga catatan terakhirmu.',
    tags: ['Refleksi', 'Debugging'],
    lead: 'Cari catatan dari bug sulit terakhirmu. Kalau tidak ada satu pun, itu sudah menjadi jawaban pertama.',
    sections: [
      { id: 'alat', title: 'Pertanyaan pertama: tulisannya ada di mana?', body:
        p('Ingat bug terakhir yang memakan waktu lebih dari setengah hari. Di mana kamu menaruh dugaan-dugaannya? Setiap tempat punya kelebihan dan titik butanya.') +
        table(['Tempat', 'Kuat di', 'Perlu dijaga'],
          ['Papan tulis', 'Mudah digambar, orang lain ikut melihat', 'Hilang begitu dihapus'],
          ['Kertas bekas', 'Paling cepat dimulai', 'Tercecer, sulit dibagikan'],
          ['Dokumen kosong', 'Bisa ditempeli hasil dan dicari lagi', 'Mengundang tulisan panjang'],
          ['Obrolan tim', 'Langsung dapat tanggapan', 'Urutannya berantakan'],
          ['Kepala saja', 'Tanpa persiapan', 'Berputar di dugaan yang sama']) +
        p('Tidak ada juara. Pilih yang membuatmu paling cepat berpindah dari menulis ke memeriksa. Kalau dokumenmu selalu tumbuh menjadi tiga halaman sebelum satu pun pemeriksaan jalan, coba kertas kecil. Ruang sempit memaksa berhenti.') },
      { id: 'ada', title: 'Pertanyaan kedua: apakah pelakunya ada di daftar?', body:
        p('Ambil dua atau tiga bug yang sudah selesai. Untuk masing-masing, tanyakan: penyebab aslinya sempat kamu tulis di awal, atau baru muncul belakangan?') +
        ul(b('Hampir selalu ada.') + ' Pengetahuanmu tentang sistem ini bagus. Yang mungkin lambat adalah memilih urutannya. Latih pemeriksaan yang mencoret banyak baris.',
          b('Ada, tetapi kamu abaikan.') + ' Lihat alasan kamu melewatkannya. Biasanya ada kalimat seperti “itu tidak mungkin, kan sudah lama jalan”. Kalimat semacam itu layak dicurigai.',
          b('Sering tidak ada.') + ' Daftarmu dibatasi oleh imajinasi, dan itu normal. Andalkan pemeriksaan tempat, karena ia tetap bekerja walaupun penyebabnya belum terpikir.',
          b('Tidak ingat.') + ' Mulai simpan. Satu foto papan sudah cukup sebagai arsip.') +
        p('Kerjakan ini tanpa menghakimi diri sendiri. Tujuannya melihat pola. Tiga bug memang terlalu sedikit untuk menyimpulkan banyak hal, tetapi cukup untuk memunculkan satu kecurigaan yang bisa kamu amati berikutnya. Misalnya, kamu mungkin mendapati bahwa urusan waktu dan tanggal tidak pernah masuk daftarmu, atau bahwa data yang salah input selalu kamu anggap mustahil.') },
      { id: 'bentuk', title: 'Pertanyaan ketiga: bentuk catatanmu seperti apa?', body:
        p('Lihat bentuknya dari jauh, tanpa membaca isinya. Daftar lurus ke bawah menunjukkan kamu berpikir dalam “apa saja”. Kotak dan panah menunjukkan kamu berpikir dalam “di mana”. Keduanya berguna, dan yang sering hilang adalah yang kedua.') +
        iceberg('Selembar catatan bug', 'Bagian bawah jarang tertulis, padahal paling dibutuhkan saat kamu kembali besok pagi.', 'Daftar dugaan',
          'Fakta yang sudah pasti', 'Nilai yang benar dan nilai yang salah', 'Jalur yang dilewati data', 'Pemeriksaan yang sudah dijalankan dan hasilnya') +
        p('Coba hitung berapa dari empat bagian bawah itu yang ada di catatan terakhirmu. Kalau nol, kemungkinan kamu pernah memeriksa hal yang sama dua kali tanpa sadar.') },
      { id: 'coret', title: 'Pertanyaan keempat: apa yang membuat sebuah baris tercoret?', body:
        p('Lihat satu coretan di catatan lama. Bisakah kamu menyebut buktinya? Ada coretan karena nilai sudah dilihat, dan ada coretan karena bosan. Di kertas, keduanya tampak sama.',
          'Kalau banyak coretanmu tidak punya alasan, tambahkan dua atau tiga kata di sebelahnya. “Gugur: data server cocok” sudah cukup. Saat semua dugaan habis dan bug masih hidup, kata-kata pendek itulah yang memberi tahu coretan mana yang boleh dibuka lagi.',
          'Perhatikan juga coretan yang kamu buat atas nama orang lain, misalnya “kata tim sebelah sudah benar”. Itu keterangan, belum hasil pengamatan. Boleh dipakai sementara, asal diberi tanda.') },
      { id: 'orang', title: 'Pertanyaan kelima: siapa yang bisa membacanya?', body:
        p('Bayangkan kamu sakit besok dan seorang rekan melanjutkan. Dari catatan yang ada, tahukah ia apa yang sudah dibuktikan? Kalau jawabannya belum, catatanmu baru melayani dirimu yang hari ini.',
          'Menulis untuk orang lain juga menguji pikiranmu sendiri. Banyak dugaan yang terasa kuat di kepala langsung goyah begitu harus dijelaskan dalam satu kalimat utuh.') +
        p('Kalau kamu bekerja sendirian, orang lain itu adalah dirimu tiga minggu lagi. Ia sudah lupa kenapa baris keempat dicoret, dan ia akan berterima kasih untuk dua kata yang kamu tulis di sampingnya.') },
      { id: 'langkah', title: 'Satu langkah untuk bug berikutnya', body:
        p('Jangan mengganti semua kebiasaan. Pilih yang paling dekat dengan jawabanmu tadi:') +
        checks('Pilih satu saja',
          'Menulis fakta dan angka yang benar di baris paling atas.',
          'Menggambar jalur data di samping daftar dugaan.',
          'Menulis alasan di setiap coretan.',
          'Membatasi penulisan dugaan sampai sepuluh menit.',
          'Memotret catatan sebelum pulang.') +
        p('Pakai di bug berikutnya yang membuatmu ingin menulis daftar. Setelah selesai, tambahkan satu baris di bagian bawah: penyebab aslinya apa, dan apakah ia ada di daftar. Setelah beberapa bug, kamu punya gambaran tentang titik butamu sendiri, dan gambaran itu tidak bisa diberikan oleh artikel mana pun.') },
    ],
  },
];
