import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, fig, node, arr, row, pair, iceberg, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w33-13-satu-masalah-dua-bahasa',
    title: 'Kode Jelek Bukan Masalah Mereka, Telepon Marah Iya',
    excerpt: 'Yang kamu sebut kode rapuh mungkin sudah lama dikeluhkan bagian lain dengan nama berbeda. Temukan titik temunya sebelum meminta waktu untuk membenahi.',
    tags: ['Utang teknis', 'Empati'],
    lead: 'Kamu mengeluh soal kode. Di ruangan sebelah, seseorang mengeluh soal telepon. Bisa jadi kalian berdua sedang membicarakan benda yang sama.',
    sections: [
      { id: 'menunggu', title: 'Terdengar sambil menunggu', body:
        p('Bayangkan kamu bekerja untuk distributor obat. Kamu duduk di ruang operasional menunggu giliran bicara, dan kepala operasional sedang menelepon. “Mohon maaf sekali, Pak. Obatnya tercatat ada, ternyata sudah terpakai pesanan lain. Kami kirim besok pagi.”',
          'Ia menutup telepon dan mengusap dahi. Ini ketiga kalinya bulan itu. Aplikasi bilang stoknya ada, raknya kosong. Orang gudang sudah berkali-kali ditegur, dan mereka bersumpah sudah mencatat dengan benar.',
          'Kamu tahu penyebabnya. Kamu bahkan pernah menjelaskannya di sebuah presentasi, di bawah judul “race condition”. Waktu itu tidak ada yang bereaksi, karena tidak seorang pun tahu bahwa judul itu berbicara tentang telepon barusan.') },
      { id: 'sama', title: 'Satu kejadian dari dua jendela', body:
        p('Yang terjadi di dalam aplikasi sederhana. Dua apotek memesan obat yang sama hampir bersamaan. Kedua pesanan membaca sisa stok yang sama, keduanya melihat angka satu, dan keduanya dijanjikan kotak yang sama.') +
        fig('Dilihat dari ruang teknis dan ruang operasional', 'Baris atas adalah bahasa operasional. Baris bawah adalah bahasa kode.',
          row(pair(node('Dua apotek memesan'), node('Dua proses membaca sisa: 1')), arr(),
            pair(node('Keduanya dijanjikan', '', true), node('Keduanya mengurangi stok', '', true)), arr(),
            pair(node('Satu apotek kecewa'), node('Catatan stok tidak cocok dengan rak')))) +
        p('Kepala operasional tidak pernah berkata stoknya baik-baik saja. Ia menghadapinya setiap pekan lewat telepon yang marah, kurir yang berangkat dua kali, dan staf gudang yang menanggung teguran atas sesuatu yang tidak mereka lakukan.') },
      { id: 'kenapa', title: 'Kenapa kalian tidak saling menemukan', body:
        p('Masing-masing memakai nama yang wajar untuk bagian yang ia lihat. Kamu melihat dua proses berebut data. Ia melihat selisih antara layar dan rak. Tidak ada kata yang sama di antara keduanya, jadi tidak ada yang curiga bahwa urusannya satu.',
          'Ditambah lagi, setiap pihak sudah punya penjelasan sendiri. Bagian operasional menganggap gudang ceroboh. Tim teknis menganggap operasional tidak peduli. Penjelasan yang sudah ada membuat orang berhenti mencari.') +
        vs('Kamus antarruangan', 'Yang diucapkan mereka', 'Yang mungkin kamu kenal',
          ['“Stoknya selisih lagi”', 'Dua pesanan saling menimpa'],
          ['“Laporannya harus ditarik dua kali”', 'Data baru masuk belum tentu terbaca'],
          ['“Kalau Senin pagi jangan disentuh”', 'Halaman berat saat pemakaian padat'],
          ['“Harus keluar dulu baru masuk lagi”', 'Data lama masih tersimpan di layar']) +
        p('Kolom kanan hanya dugaan awal. Setiap pasangan tetap perlu diperiksa, karena gejala yang sama bisa punya beberapa sebab.') +
        p('Perantara di antara kalian juga ikut mengaburkan. Keluhan apotek melewati admin, lalu kepala operasional, lalu tiket. Di setiap perhentian ada rincian yang gugur, terutama jam kejadiannya. Padahal jam itulah petunjuk terpenting bagimu. Saat tiketnya sampai, yang tersisa hanya dua kata: “stok selisih”.') },
      { id: 'jembatan', title: 'Membangun jembatannya', body:
        ol(b('Kumpulkan keluhan apa adanya.') + ' Tulis kata-kata mereka, jangan langsung menerjemahkan.',
          b('Cocokkan dengan daftar utang teknismu.') + ' Tandai yang tampak bertemu, dan beri tanda tanya kalau belum yakin.',
          b('Buktikan satu pasangan.') + ' Ambil satu keluhan dengan tanggal, lalu telusuri di catatan aplikasi sampai kelihatan apa yang terjadi.',
          b('Bicarakan dengan nama mereka.') + ' Pekerjaannya sekarang bernama “menghentikan stok dijanjikan dua kali”.') +
        p('Langkah ketiga yang paling sering dilompati. Tanpa bukti, kamu hanya mengganti satu dugaan dengan dugaan lain, dan kali ini tim teknis yang menuduh sembarangan.') +
        p('Sediakan waktu yang terbatas untuk langkah ini, misalnya setengah hari. Satu pasangan yang terbukti sudah cukup untuk memulai percakapan, dan pasangan berikutnya biasanya datang sendiri setelah orang tahu bahwa kamu mau mendengar.') },
      { id: 'gudang', title: 'Orang yang ikut dibebaskan', body:
        p('Temuan ini punya akibat di luar anggaran. Ada staf gudang yang selama berbulan-bulan dituduh lalai. Kalau kodenya yang menjanjikan satu kotak kepada dua orang, katakan itu dengan terang kepada orang yang menegur mereka, tanpa menunggu perbaikannya selesai.',
          'Mengatakannya memang mengarahkan sorotan ke tim teknis. Tidak nyaman, dan tetap lebih baik daripada membiarkan orang lain menanggungnya. Dalam jangka panjang, tim yang berani berkata “ini dari kami” juga lebih didengar ketika berkata “yang ini bukan dari kami”.') },
      { id: 'tidak-semua', title: 'Tidak semua utang punya telepon', body:
        p('Sesudah mencocokkan, akan ada utang teknis yang tidak bertemu keluhan siapa pun. Jangan dipaksakan. Sebagian memang tidak merugikan siapa-siapa dan boleh menunggu. Sebagian lain belum menimbulkan keluhan karena kejadiannya jarang dan besar, misalnya data yang tidak pernah dicadangkan. Yang kedua ini tetap perlu dibicarakan, dengan mengakui terus terang bahwa ia belum pernah terjadi.',
          'Yang bertemu keluhan adalah tempat terbaik untuk memulai. Kamu tidak perlu meyakinkan siapa pun bahwa masalahnya ada. Mereka sudah tahu lebih lama daripada kamu, dan selama ini hanya menunggu seseorang yang tahu sebabnya.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w33-14-keluhan-yang-kamu-tahu-sebabnya',
    title: 'Mendengar Keluhan yang Sebabnya Hanya Kamu yang Tahu',
    excerpt: 'Seseorang mengeluhkan rekannya, dan kamu mendadak sadar penyebabnya ada di kode. Ini cara menyikapinya tanpa terburu-buru dan tanpa bungkam.',
    tags: ['Empati', 'Komunikasi'],
    lead: '“Ketiga kalinya bulan ini,” katanya, lalu ia menyebut nama rekan yang akan ditegur. Ada sesuatu yang bergerak di ingatanmu.',
    sections: [
      { id: 'momen', title: 'Dua potongan yang tiba-tiba cocok', body:
        p('Kamu mampir ke kantor depan sebuah toko bahan bangunan untuk urusan lain. Kepala toko sedang kesal. Keramik yang di layar tertulis sisa dua puluh dus ternyata sudah habis, dan pembelinya terlanjur membawa truk. “Bagian gudang ini, disuruh mencatat saja tidak becus.”',
          'Sementara ia bicara, kamu teringat catatan lama di daftar tugasmu: “pengurangan stok tidak aman kalau dua kasir menyimpan bersamaan”. Kamu menulisnya setengah tahun lalu, memberinya label rendah, lalu melupakannya.',
          'Dalam beberapa detik, catatan yang tadinya urusan kerapian berubah menjadi urusan seseorang yang sebentar lagi dimarahi.') },
      { id: 'tarikan', title: 'Tiga tarikan yang muncul bersamaan', body:
        ul(b('Ingin langsung mengaku.') + ' Terasa mulia, tetapi kamu belum memeriksa kejadian yang ini. Bisa jadi gudang memang salah catat.',
          b('Ingin diam dulu.') + ' Terasa aman, sampai seseorang ditegur sementara kamu tahu ada kemungkinan lain.',
          b('Ingin menjelaskan mekanismenya.') + ' Terasa membantu, padahal orang yang sedang kesal tidak sedang mencari kuliah.') +
        p('Ketiganya bisa dimengerti, dan ketiganya melompati pertanyaan yang sama: apakah kejadian ini benar-benar berasal dari sana? Kamu punya dugaan yang kuat. Itu cukup untuk menahan sebuah tuduhan, dan belum cukup untuk menggantinya dengan kepastian baru.') +
        p('Ada juga rasa sungkan yang jarang diakui. Kamu datang untuk urusan lain, dan kepala toko tidak meminta pendapatmu. Ikut bicara terasa mencampuri. Ingatlah bahwa kamu memegang satu informasi yang tidak dimiliki siapa pun di ruangan itu, dan informasi itu menyangkut nama baik seseorang. Itu alasan yang cukup untuk menyela dengan sopan.') },
      { id: 'tanda', title: 'Cara mengenali momen ini lebih sering', body:
        p('Kebetulan seperti ini lebih banyak terjadi daripada yang kita sadari. Pasang telinga pada kalimat dengan pola berikut:') +
        table(['Pola kalimat', 'Kenapa patut dicurigai'],
          ['“Padahal sudah dicatat”', 'Orang dan aplikasi memberi kesaksian berbeda'],
          ['“Selalu pas lagi ramai”', 'Kesalahan yang muncul bersama kepadatan sering berasal dari proses yang bertabrakan'],
          ['“Kadang muncul, kadang tidak”', 'Bergantung pada urutan atau waktu kejadian'],
          ['“Sudah biasa, akali saja”', 'Masalah lama yang berhenti dilaporkan']) },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Menahan tuduhan, mencari kepastian', 'Yang perlu selesai hari itu hanya langkah kedua. Sisanya bisa menyusul.',
          { at: 'Menit 0–2', title: 'Dengarkan sampai habis', text: 'Tanyakan barangnya apa, kapan, dan siapa yang melayani. Catat.' },
          { at: 'Menit 2–4', title: 'Minta teguran ditunda', text: '“Boleh tahan dulu sampai saya periksa? Ada kemungkinan ini dari aplikasinya.”', tag: 'paling mendesak', mood: 'up' },
          { at: 'Menit 4–8', title: 'Ambil satu kejadian', text: 'Minta nomor nota kedua pembeli kalau ada. Tanpa nomor, minta jamnya.' },
          { at: 'Menit 8–10', title: 'Beri jam kabar', text: '“Nanti sore jam empat saya kabari, ketemu atau tidak.”', mood: 'up' }) +
        p('Kata “kemungkinan” membawa beban penting di sana. Ia cukup kuat untuk melindungi rekan di gudang, dan cukup jujur kalau nanti dugaanmu meleset.') +
        p('Kalau kepala toko sudah telanjur menegur, lakukan langkah yang sama. Teguran yang ditarik kembali sore itu masih jauh lebih ringan daripada teguran yang dibiarkan menjadi cap. Jangan pula menjanjikan bahwa aplikasinya pasti penyebabnya hanya karena kamu merasa kasihan.') },
      { id: 'sore', title: 'Kabar jam empat, dalam dua versi', body:
        p('Buka catatan transaksi dan lihat dua penjualan keramik itu. Kalau keduanya tersimpan hampir bersamaan dan keduanya membaca sisa yang sama, dugaanmu terbukti untuk kejadian ini.') +
        chat('Kalau dugaannya benar', 'Sebab, siapa yang tidak bersalah, dan langkah sementara.',
          { who: 'Kamu', text: 'Sudah ketemu. Dua kasir menyimpan di detik yang sama, dan aplikasi mengizinkan keduanya. Gudang mencatat dengan benar.', me: true },
          { who: 'Kepala toko', text: 'Jadi selama ini aplikasinya?' },
          { who: 'Kamu', text: 'Untuk yang ini iya. Dua kejadian sebelumnya sedang saya cek. Sementara itu, stok di bawah lima dus tolong ditelepon dulu ke gudang.', me: true }) +
        p('Kalau dugaannya salah, kabarnya tetap harus datang jam empat: “Saya periksa, dua penjualan itu berjarak dua jam dan hitungannya benar. Kemungkinan selisihnya di tempat lain. Coba cocokkan dengan barang rusak.” Kamu tidak rugi. Orang kini tahu bahwa kamu memeriksa sebelum menyimpulkan, ke arah mana pun hasilnya.') +
        p('Usahakan petugas gudang mendengar kabar itu langsung, bisa dengan mengajaknya ikut melihat catatan. Ia mungkin punya kejadian lain yang selama ini tidak pernah ia ceritakan karena merasa tidak akan dipercaya.') },
      { id: 'pulang', title: 'Yang kamu bawa kembali ke meja', body:
        p('Buka lagi daftar tugas itu dan ubah barisnya. Label rendah tadi diberikan ketika kamu mengira akibatnya hanya kode yang kurang rapi. Tambahkan tanggal, barang, dan siapa yang terkena. Kalau perbaikannya kecil, usulkan untuk segera dikerjakan. Kalau besar, kamu sekarang punya bahan yang jauh lebih kuat daripada kata “tidak aman”.',
          'Lalu lihat baris lain yang berlabel rendah. Mungkin ada satu dua yang juga punya pemilik keluhan, dan pemiliknya belum pernah kamu temui.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w33-15-dengarkan-keluhan-lebih-dulu',
    title: 'Dengarkan Keluhan Mereka Sebelum Menyampaikan Keluhanmu',
    excerpt: 'Orang yang menanggung akibat menyimpan alasan yang tidak ada di diagram mana pun. Kenapa mendengar lebih dulu memperkuat permintaanmu, dan kapan tidak cukup.',
    tags: ['Empati', 'Kerja tim'],
    lead: 'Kamu bisa menghabiskan sepekan menyusun argumen, atau satu jam duduk di dekat orang yang teleponnya terus berdering. Sering kali yang kedua lebih meyakinkan.',
    sections: [
      { id: 'prinsip', title: 'Dua ujung dari tali yang sama', body:
        p('Utang teknis punya dua ujung. Satu ujung kamu pegang: fungsi yang panjang, data ganda, bagian yang tidak berani disentuh. Ujung lainnya dipegang orang yang memakai aplikasinya: penumpang yang salah jemput, pengemudi yang menunggu, petugas pusat yang meminta maaf.',
          'Prinsipnya: ' + b('alasan terkuat untuk membenahi kode biasanya ada di ujung yang tidak kamu pegang.') + ' Kamu tahu apa yang salah dan kenapa. Mereka tahu seberapa sakit dan seberapa sering. Keputusan membutuhkan keduanya.') },
      { id: 'ojek', title: 'Contoh dari pusat layanan ojek', body:
        p('Sebuah layanan ojek kampung punya aplikasi pemesanan. Di daftar utangmu tertulis: “format alamat tidak seragam di tiga tabel”. Terdengar seperti urusan kerapian.',
          'Kamu duduk di samping petugas pusat pada jam pulang sekolah. Dalam waktu singkat kamu melihatnya menyalin alamat dari layar ke buku tulis, lalu membacakannya lewat telepon kepada pengemudi. Ditanya kenapa, ia menjawab ringan, “Kalau dari aplikasi suka terpotong. Gangnya hilang.”') +
        cycle('Siasat yang menyembunyikan masalah', 'Setiap putaran membuat gejalanya makin sulit dilihat dari luar.', 'Siasat',
          ['Alamat terpotong', 'Pengemudi salah gang.'],
          ['Petugas mengakali', 'Alamat dibacakan lewat telepon.'],
          ['Keluhan berhenti', 'Perjalanan tetap sampai tujuan.'],
          ['Tim mengira beres', 'Perbaikan turun ke urutan bawah.']) +
        p('Buku tulis itu bernilai lebih daripada semua diagrammu. Ia menunjukkan biaya yang dibayar setiap hari, dan menjelaskan kenapa tidak pernah ada laporan masuk.') +
        p('Tanyakan sedikit lebih jauh dan biayanya mulai terlihat. Setiap pesanan memakan satu telepon tambahan. Pada jam pulang sekolah, telepon itu mengantre, dan penumpang berikutnya menunggu lebih lama. Petugasnya tidak pernah melapor karena ia bangga pekerjaannya tetap lancar. Dari luar, kelancaran itu terbaca sebagai aplikasi yang baik.') },
      { id: 'kenapa', title: 'Kenapa urutannya penting', body:
        p('Kalau kamu menjelaskan lebih dulu, orang akan menjawab dalam kerangka yang kamu berikan. Kamu bertanya, “Format alamatnya mengganggu tidak?”, dan ia menjawab, “Biasa saja,” karena baginya masalahnya bernama telepon.',
          'Kalau kamu mendengar lebih dulu, kamu mendapat kerangkanya. Sesudah itu kamu bisa menyambungkan: “Soal alamat yang harus dibacakan itu, sebabnya sudah ketemu.” Percakapan dimulai dari hal yang sudah ia pedulikan.',
          'Ada alasan yang lebih manusiawi. Orang yang merasa didengar cenderung ikut mendukung. Ketika permintaanmu dibahas di rapat, petugas pusat yang berkata “iya, itu yang bikin saya repot” lebih berpengaruh daripada halaman presentasi mana pun.') },
      { id: 'cara', title: 'Mendengar yang menghasilkan bahan', body:
        p('Mendengar di sini berarti mengamati pekerjaan yang sedang berlangsung, lebih dari sekadar bertanya pendapat. Beberapa pertanyaan yang membuka pintu:') +
        ul('“Tadi kenapa dicatat di buku dulu?”', '“Kapan terakhir kali ini bikin repot?”', '“Kalau saya tidak ada di sini, biasanya diapakan?”', '“Apa yang Ibu ajarkan ke orang baru, yang tidak ada di petunjuknya?”') +
        p('Pertanyaan terakhir sangat subur. Pesan turun-temurun kepada pegawai baru sering berupa daftar lubang yang harus dilompati. Hindari “fiturnya sudah oke belum?”, karena orang akan menjawab sopan dan kamu pulang dengan tangan kosong.') +
        p('Catat dengan kata-kata mereka, dan tahan keinginan untuk memperbaiki istilahnya. Kalau petugas menyebutnya “gangnya hilang”, pakai sebutan itu ketika kamu kembali membawa kabar. Ia akan langsung tahu apa yang kamu maksud, dan ia juga tahu bahwa kamu benar-benar menyimak.') },
      { id: 'lain', title: 'Dokter sudah lama tahu ini', body:
        p('Di ruang periksa, dokter yang baik bertanya “apa yang dirasakan?” sebelum membuka hasil laboratorium. Hasil laboratorium lebih teliti, tetapi keluhan pasien menentukan angka mana yang perlu diperhatikan. Kolesterol yang sedikit naik dan nyeri dada yang datang saat naik tangga adalah dua urusan dengan kecepatan yang berbeda.',
          'Daftar utang teknismu mirip hasil laboratorium. Isinya bisa benar semua. Keluhan memberi tahu baris mana yang sedang menyakiti seseorang.') +
        p('Tanpa keluhan, semua baris tampak sama pentingnya, dan kamu akan memilih berdasarkan selera sendiri.') },
      { id: 'batas', title: 'Kapan mendengar saja tidak cukup', body:
        p('Ada risiko yang tidak pernah dikeluhkan karena korbannya belum ada. Kata sandi yang disimpan tanpa perlindungan tidak akan muncul dalam obrolan sejam dengan siapa pun, dan tetap wajib dibereskan. Untuk urusan semacam ini, pengetahuan teknismulah satu-satunya alarm.',
          'Keluhan juga condong kepada orang yang vokal. Bagian yang diam mungkin paling terbebani, atau paling pasrah. Jadi pilih tempat dudukmu dengan sengaja: sesekali datangi tim yang tidak pernah mengirim laporan apa pun, dan perhatikan apakah di meja mereka ada buku tulis.') +
        p('Terakhir, mendengar menimbulkan harapan. Orang yang sudah bercerita akan menunggu sesuatu terjadi. Kalau ternyata perbaikannya belum bisa dikerjakan, kembalilah dan katakan alasannya. Kunjungan yang tidak pernah diikuti kabar membuat orang malas bercerita pada kunjungan berikutnya.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w33-16-stok-selisih-salah-gudang',
    title: '“Stoknya Selisih, Pasti Orang Gudang”',
    excerpt: 'Tuduhan yang paling mudah belum tentu paling mungkin. Lihat bagaimana aplikasi bisa menjanjikan satu barang kepada dua pembeli, dan cara membuktikannya.',
    tags: ['Race condition', 'Pemecahan masalah'],
    lead: 'Kalau layar berkata dua dan rak berkata satu, orang yang memegang rak langsung jadi tersangka. Layar jarang dimintai keterangan.',
    sections: [
      { id: 'terasa', title: 'Kenapa manusia selalu dituduh lebih dulu', body:
        p('Di toko sepatu, stok berkurang lewat banyak tangan: diambil, dicoba, dikembalikan ke rak yang salah, kadang hilang. Salah catat memang sering terjadi, jadi tuduhan itu punya dasar.',
          'Aplikasi punya wibawa lain. Ia menampilkan angka tegas tanpa ragu, dan tidak pernah lelah. Orang lupa bahwa angka itu hasil dari serangkaian langkah yang ditulis manusia juga, dengan anggapan yang bisa meleset saat toko sedang ramai.',
          'Tambahkan satu hal: petugas gudang bisa ditegur, sedangkan aplikasi tidak. Tuduhan cenderung mengalir ke tempat yang bisa menerimanya.') +
        p('Karena itu, arah tuduhan jarang menunjukkan letak kesalahannya.') },
      { id: 'mekanisme', title: 'Bagaimana satu pasang terjual dua kali', body:
        p('Sepatu ukuran 40 tersisa satu pasang. Dua pembeli menekan tombol beli dari ponsel masing-masing.') +
        story('Kurang dari satu detik', 'Waktunya contoh. Kedua pesanan mengikuti langkah yang benar, hanya urutannya yang bertabrakan.',
          { at: '0,00 detik', title: 'Pesanan A membaca stok', text: 'Hasilnya: sisa 1. Boleh lanjut.' },
          { at: '0,05 detik', title: 'Pesanan B membaca stok', text: 'Hasilnya masih 1, karena A belum menyimpan apa pun.', mood: 'down' },
          { at: '0,10 detik', title: 'A menyimpan sisa 0', text: 'Pembeli pertama mendapat konfirmasi.' },
          { at: '0,15 detik', title: 'B juga menyimpan sisa 0', text: 'Pembeli kedua mendapat konfirmasi yang sama sahnya.', tag: 'satu pasang, dua janji', mood: 'down' }) +
        p('Keadaan ini dikenal sebagai race condition: hasil akhirnya bergantung pada siapa yang lebih dulu sampai. Perhatikan angka terakhirnya. Stok di layar tertulis nol, tampak wajar, dan tidak ada tanda minus yang mencurigakan. Petugas gudang membuka rak untuk pesanan kedua, dan raknya kosong.') },
      { id: 'bukti', title: 'Periksa jamnya sebelum menegur orang', body:
        p('Kabar baiknya, dugaan ini bisa diuji. Ambil dua pesanan yang berebut barang, lalu lihat kapan masing-masing tersimpan.') +
        table(['Temuan', 'Dugaan yang menguat', 'Langkah berikutnya'],
          ['Berjarak sepersekian detik', 'Dua proses bertabrakan', 'Periksa cara kode mengurangi stok'],
          ['Berjarak beberapa jam', 'Stok sudah salah sejak awal', 'Telusuri penerimaan dan pengembalian barang'],
          ['Hanya ada satu pesanan', 'Barang hilang, rusak, atau salah rak', 'Hitung fisik bersama gudang'],
          ['Selisih muncul usai impor data', 'Data masuk dua kali', 'Periksa berkas impornya']) +
        p('Jarak yang rapat adalah petunjuk, belum vonis. Buka kodenya dan pastikan apakah pembacaan dan pengurangan stok memang dilakukan dalam dua langkah terpisah tanpa penjagaan.') +
        p('Tanyakan juga satu hal kepada bagian penjualan: apakah selisih itu lebih sering muncul pada hari diskon atau jam ramai? Tabrakan membutuhkan dua pesanan yang datang berdekatan, jadi peluangnya naik ketika pembeli menumpuk. Kesalahan pencatatan biasanya lebih merata, atau mengikuti jadwal petugas tertentu.') },
      { id: 'harga', title: 'Biaya dari tuduhan yang salah alamat', body:
        p('Kerugian pertama menimpa orangnya. Petugas yang ditegur atas kesalahan yang tidak ia buat akan mulai mencatat dua kali, memotret rak, atau berhenti melapor sama sekali.',
          'Kerugian kedua menimpa toko. Selama semua orang mengawasi gudang, penyebab aslinya tetap bekerja. Prosedur baru ditambahkan, formulir diperbanyak, dan pada hari diskon berikutnya kejadiannya terulang karena tidak satu pun dari itu menyentuh tabrakan tadi.') },
      { id: 'perbaikan', title: 'Menutup celahnya', body:
        p('Untuk stok, penjagaan yang paling sederhana adalah menyatukan pemeriksaan dan pengurangan dalam satu perintah basis data:') +
        pre('UPDATE stok\nSET sisa = sisa - 1\nWHERE produk_id = 40 AND sisa >= 1;') +
        p('Basis data melayani perubahan pada baris yang sama secara bergiliran. Pesanan kedua akan mendapati syaratnya tidak lagi terpenuhi, sehingga tidak ada baris yang berubah. Aplikasi wajib membaca hasil itu: kalau jumlah baris yang berubah nol, beri tahu pembeli bahwa barangnya habis. Cara lain adalah mengunci baris stok lebih dulu dengan ' + c('SELECT ... FOR UPDATE') + ' di dalam transaksi, berguna ketika ada beberapa pemeriksaan yang harus terjadi sebelum pengurangan.',
          'Uji dengan dua pesanan yang sengaja dikirim bersamaan. Mencoba satu per satu dengan tangan tidak akan pernah memperlihatkan masalahnya.') +
        p('Sesudah celahnya tertutup, hitung ulang stok fisiknya sekali. Perbaikan kode mencegah selisih baru, sedangkan angka yang sudah telanjur keliru tetap keliru sampai ada yang membetulkannya. Kalau langkah ini dilewati, pekan depannya gudang akan kembali dituduh karena selisih peninggalan lama.') },
      { id: 'benar', title: 'Dan ketika memang salah catat', body:
        p('Kadang gudang memang keliru, dan memeriksa aplikasi lebih dulu tidak menghapus kemungkinan itu. Bila jam pesanan berjauhan, kodenya terjaga, dan selisihnya berulang di satu rak atau satu giliran kerja, arahkan perhatian ke proses pencatatannya. Itu pun jangan berhenti di nama orang. Tanyakan apakah layarnya terlalu kecil, jumlah barang yang datang terlalu banyak untuk satu petugas, atau kodenya mirip.',
          'Aturan yang adil untuk kedua arah: sebelum menyebut nama, sebutkan dulu jam dan urutan kejadiannya. Kalau urutannya belum diketahui, berarti belum ada yang boleh disalahkan.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w33-17-satu-jam-di-ruangan-sebelah',
    title: 'Satu Jam Duduk di Ruangan Sebelah, Langkah demi Langkah',
    excerpt: 'Panduan mengamati tim yang memakai aplikasimu setiap hari: cara meminta izin, apa yang dicatat, dan cara mencocokkannya dengan daftar utang teknis.',
    tags: ['Observasi', 'Latihan'],
    lead: 'Kunjungan ini tidak butuh formulir survei. Yang berat hanya satu: kamu tidak boleh menjelaskan apa pun selama enam puluh menit.',
    sections: [
      { id: 'pilih', title: 'Pilih tempat dan minta izin', body:
        p('Pilih satu tim yang membuka aplikasimu hampir sepanjang hari. Kita ikuti contoh loket pendaftaran puskesmas, yang memakainya sejak pintu dibuka. Mintalah jam yang ramai, sebab siasat orang keluar saat antrean panjang. Kalau kehadiranmu dikhawatirkan mengganggu, tawarkan duduk di belakang.') +
        quote('“Saya ingin melihat cara aplikasinya dipakai sehari-hari, sekitar satu jam. Saya tidak menilai siapa pun dan tidak akan mengganggu antrean. Yang saya cari kekurangan aplikasinya. Boleh Selasa pagi?”') +
        p('Kalimat “tidak menilai siapa pun” perlu diucapkan. Tanpanya, orang akan bekerja sesuai petunjuk resmi selama kamu di sana, dan kamu tidak melihat apa-apa. Untuk tempat yang menangani data pribadi, tanyakan juga apa yang tidak boleh kamu lihat atau catat, dan jangan pernah menulis nama pasien.') },
      { id: 'catat', title: 'Yang dicatat selama satu jam', body:
        p('Bawa buku, tinggalkan laptop. Bagi halaman menjadi tiga kolom dan isi apa adanya:') +
        table(['Jam', 'Yang terjadi', 'Kata-kata mereka'],
          ['08.10', 'Mengetik nomor pasien dua kali', '“Yang pertama suka tidak masuk”'],
          ['08.25', 'Menempel kertas kecil di monitor', '“Kode poli yang benar, di layar terbalik”'],
          ['08.40', 'Menunggu, sambil mengobrol dengan pasien', '“Senin memang begini”'],
          ['08.55', 'Membuka dua jendela berdampingan', '“Biar bisa lihat riwayatnya”']) +
        p('Isi tabel ini contoh. Perhatikan bahwa tidak satu pun berupa laporan kerusakan. Orang jarang menyebutnya masalah lagi setelah terbiasa. Petunjuk terbaik adalah benda dan gerakan: kertas tempel, buku tulis, kalkulator, tombol yang ditekan dua kali.') },
      { id: 'diam', title: 'Tiga godaan yang harus ditahan', body:
        ol(b('Mengajari.') + ' “Sebenarnya ada pintasannya, Bu.” Simpan sampai akhir. Kalau pintasan itu tidak ditemukan, itu juga temuan.',
          b('Membela.') + ' “Itu karena servernya lama.” Ia tidak bertanya, dan kalimatmu menutup keluhan berikutnya.',
          b('Menjanjikan.') + ' “Nanti saya perbaiki.” Kamu belum tahu ukurannya, dan ia akan mengingat janji itu.') +
        p('Kalau perlu bersuara, pakai pertanyaan pendek: “Tadi itu kenapa?” Tanyakan ketika antrean kosong. Lima menit terakhir, ucapkan terima kasih, bacakan dua atau tiga catatanmu, dan tanyakan apakah kamu salah menangkap.') +
        p('Kalau ada kejadian yang benar-benar berbahaya, misalnya data pasien terbuka untuk orang lain, aturan diam tidak berlaku. Sampaikan saat itu juga dengan tenang. Untuk selebihnya, anggap dirimu tamu di dapur orang: kamu boleh melihat cara mereka memasak, dan belum waktunya mengatur letak pancinya.') },
      { id: 'cocokkan', title: 'Kembali ke meja: cari kode di baliknya', body:
        p('Kerjakan di hari yang sama. Untuk setiap catatan, telusuri bagian aplikasi yang berkaitan, lalu cocokkan dengan daftar utang teknismu.') +
        vs('Dari catatan ke kode', 'Catatan di loket', 'Temuan di kode',
          ['Nomor diketik dua kali', 'Kolom belum siap saat halaman tampil'],
          ['Kertas kode poli', 'Urutan pilihan memakai data lama'],
          ['Senin menunggu', 'Pencarian membaca seluruh riwayat; ada di daftar utang'],
          ['Dua jendela', 'Belum ada tampilan gabungan; ini kebutuhan baru']) +
        p('Hasilnya biasanya terbagi tiga. Ada perbaikan kecil yang bisa selesai hari itu, seperti urutan kode poli. Ada kebutuhan yang belum pernah diminta. Dan ada yang cocok dengan daftar utangmu. Yang terakhir itulah bahan percakapan dengan atasan, karena sekarang ia punya tempat, jam, dan orang.') +
        p('Sebagian catatan tidak akan ketemu pasangannya. Jangan dibuang. Tulis dugaanmu di sampingnya dan tanyakan kepada rekan yang lebih lama merawat aplikasi. Bisa jadi penyebabnya ada di luar kode, seperti jaringan yang lemah di pojok loket atau papan ketik yang sudah aus. Temuan seperti itu pun layak diteruskan ke orang yang bisa menanganinya, dan biasanya lebih cepat beres.') },
      { id: 'balik', title: 'Kembali membawa sesuatu', body:
        p('Jangan biarkan kunjungan itu menguap. Dalam beberapa hari, perbaiki satu hal kecil dan kabari loketnya secara langsung. Kertas tempel di monitor yang akhirnya bisa dilepas akan membuat kunjungan berikutnya disambut dengan daftar yang sudah disiapkan.',
          'Untuk hal besar, sampaikan statusnya dengan jujur: “Soal Senin pagi, penyebabnya sudah ketemu. Perbaikannya perlu waktu dan sedang saya ajukan.” Orang bisa menerima penantian yang ada penjelasannya.') +
        checks('Sebelum dan sesudah kunjungan',
          'Izin diminta ke orang yang bekerja di sana, tidak hanya ke atasannya.',
          'Aku tahu data apa yang tidak boleh kucatat.',
          'Semua kutipan ditulis dengan kata mereka.',
          'Catatan dicocokkan ke kode di hari yang sama.',
          'Satu perbaikan kecil dikirim dan dikabarkan.') +
        p('Satu kabar pendek per pekan sudah cukup untuk menjaganya.') },
      { id: 'batas', title: 'Batas dari satu jam', body:
        p('Satu jam hanya memperlihatkan satu pagi di satu loket. Jangan menyimpulkan bahwa semua puskesmas mengalami hal yang sama. Pakai hasilnya sebagai petunjuk, lalu ukur dari catatan aplikasi seberapa luas kejadiannya. Pengamatan memberi tahu apa yang perlu dihitung, dan hitungannya memberi tahu seberapa besar.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w33-18-siapa-disalahkan-karena-bugmu',
    title: 'Siapa yang Disalahkan karena Bug yang Kamu Buat?',
    excerpt: 'Kesalahan aplikasi sering mendarat di kasir, petugas loket, atau staf gudang. Renungan terpandu untuk menemukan mereka dan memperbaiki yang masih bisa.',
    tags: ['Refleksi', 'Tanggung jawab'],
    lead: 'Bug punya alamat pengiriman, dan alamatnya jarang meja programmer. Biasanya sampai lebih dulu ke orang yang berdiri paling dekat dengan pelanggan.',
    sections: [
      { id: 'telusuri', title: 'Telusuri satu kesalahan sampai ke ujung', body:
        p('Ambil satu bug yang pernah kamu perbaiki. Kamu mungkin ingat penyebab dan cara membetulkannya. Sekarang coba ingat jalan ceritanya sebelum sampai kepadamu. Siapa yang pertama kali terkena? Siapa yang menyampaikan? Berapa hari jaraknya?',
          'Di minimarket, harga diskon yang tidak terbaca akan membuat pembeli memprotes kasir. Kasir memanggil kepala toko. Kepala toko mungkin menyuruhnya mengganti selisih. Barulah berhari-hari kemudian ada tiket berjudul “promo tidak muncul”.') +
        iceberg('Satu tiket “promo tidak muncul”', 'Tiketnya satu baris. Isinya beberapa hari milik orang lain.', 'Tiket: promo tidak muncul',
          'Pembeli yang merasa ditipu di depan antrean', 'Kasir yang dianggap lupa memasukkan promo', 'Uang selisih yang mungkin diganti sendiri', 'Kepala toko yang menambah aturan baru') +
        p('Kalau kamu tidak ingat jalan ceritanya, tanyakan kepada orang yang membuka tiketnya. Pertanyaannya cukup sederhana: “Waktu itu kamu tahunya dari siapa?” Ulangi sampai kamu bertemu orang pertama. Biasanya hanya perlu dua atau tiga kali bertanya, dan jaraknya hampir selalu lebih panjang daripada dugaanmu.') },
      { id: 'tahu', title: 'Bagaimana akhirnya ketahuan?', body:
        p('Jawaban atas pertanyaan ini banyak bercerita tentang tempat kerjamu.') +
        table(['Ketahuan karena', 'Yang mungkin perlu diperhatikan'],
          ['Orang yang dituduh bersikeras', 'Kebenaran bergantung pada keberanian satu orang. Berapa yang memilih diam?'],
          ['Tim teknis kebetulan melihat', 'Kali ini beruntung. Belum ada jalan yang pasti.'],
          ['Terjadi pada orang berpangkat', 'Keluhan dari bawah tidak sampai, atau tidak dipercaya.'],
          ['Sistem memberi peringatan sendiri', 'Jalannya sudah bagus. Rawat.'],
          ['Belum pernah ketahuan', 'Mungkin masih ada yang menanggungnya sekarang.']) +
        p('Kalau kamu berhenti cukup lama di baris terakhir, itu wajar. Kita hanya mengetahui kasus yang terungkap.') },
      { id: 'reaksi', title: 'Apa reaksimu waktu itu?', body:
        p('Jujurlah, tidak ada yang membaca. Barangkali kamu lega karena bug-nya mudah diperbaiki, lalu menutup tiketnya. Barangkali kamu sempat berkata, “Pasti salah pakai.” Barangkali kamu memang tidak pernah diberi tahu bahwa ada orang yang ditegur.') +
        ul('Kalau reaksi pertamamu mencurigai pemakai, tanyakan seberapa sering kecurigaan itu terbukti. Hitungan kecil dari tiket lama bisa menjawabnya.',
          'Kalau kamu memperbaiki tetapi tidak mengabari siapa pun, ada kemungkinan orangnya masih dianggap bersalah sampai sekarang.',
          'Kalau kamu tidak tahu ada yang terkena, pertanyaannya bergeser: siapa yang bisa memberitahumu lain kali?') +
        p('Renungkan juga reaksi orang di sekitarmu. Adakah yang berkata “kasirnya memang begitu” dan tidak ada yang membantah? Kebiasaan kecil di percakapan tim membentuk ke mana kecurigaan mengarah lebih dulu, dan kamu punya andil di dalamnya, setidaknya dengan bertanya “sudah dicek dari sisi kita?”.') },
      { id: 'pulihkan', title: 'Bagian yang tidak ikut diperbaiki oleh kode', body:
        p('Menutup bug menghentikan kejadian berikutnya. Nama baik orang yang telanjur disalahkan, uang yang telanjur diganti, dan teguran di catatan pegawai tidak ikut pulih dengan sendirinya. Itu memerlukan sebuah pesan.') +
        quote('“Selisih promo tanggal [tanggal] ternyata berasal dari aplikasi. [Nama] sudah memasukkan promonya dengan benar. Kalau ada potongan atau teguran karena kejadian itu, mohon dibatalkan. Penyebabnya sudah kami perbaiki hari ini.”') +
        p('Kirim ke orang yang memberi teguran, dan pastikan orang yang ditegur juga menerima salinannya. Cukup sekali, tanpa penjelasan mekanisme yang panjang. Bagi penerimanya, pesan ini sering lebih berarti daripada perbaikannya.') +
        p('Mungkin kamu khawatir pesan seperti ini membuat tim teknis terlihat buruk. Bisa jadi ada yang mengomel sehari dua hari. Sesudah itu orang belajar bahwa laporan mereka akan diperiksa dengan adil, dan kesalahan berikutnya dilaporkan lebih cepat.') },
      { id: 'rancang', title: 'Bisakah aplikasinya ikut bersaksi?', body:
        p('Ada pertanyaan lanjutan yang lebih berguna daripada rasa bersalah: seandainya terjadi lagi, apa yang akan membuat penyebabnya terlihat dalam sehari?',
          'Mungkin catatan perubahan yang bisa dibaca kepala toko. Mungkin layar kasir yang menampilkan “promo ini belum aktif” alih-alih diam saja. Mungkin nomor kejadian di pesan kesalahan, sehingga kasir punya bukti untuk ditunjukkan. Aplikasi yang diam membuat manusia di depannya menjadi satu-satunya penjelasan yang tersedia.') +
        p('Beri ia sedikit suara, dan bebannya terbagi.') },
      { id: 'langkah', title: 'Satu langkah untuk hari ini', body:
        p('Buka daftar bug yang ditutup dalam tiga bulan terakhir, lalu pilih satu yang bersentuhan dengan orang di garis depan. Tanyakan kepada mereka: “Waktu itu ada yang sempat disalahkan?” Kalau tidak ada, pertanyaanmu tetap memberi tahu bahwa kamu peduli. Kalau ada, kirim pesan pemulihannya hari itu juga.',
          'Sesudahnya, tambahkan satu kebiasaan kecil. Setiap menutup bug, sebelum menulis “selesai”, tanyakan siapa yang terakhir kali terkena dan apakah ia sudah tahu. Butuh satu menit, dan bagi seseorang di balik meja kasir, satu menit itu bisa mengakhiri rasa bersalah yang tidak pernah menjadi miliknya.') },
    ],
  },
];
