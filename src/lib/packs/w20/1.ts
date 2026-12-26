import { p, ul, ol, b, table, fig, node, arr, row, vs, checks, chat, iceberg, story, dots, anatomy, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w20-01-sudah-bisa-belum',
    title: '“Sudah Bisa Belum?” dan Orang yang Harus Menjawabnya',
    excerpt: 'Saat aplikasi macet, layanan pelanggan menerima semua pertanyaan tetapi paling sedikit diberi bahan. Begini cara membuka aliran kabar yang tersumbat itu.',
    tags: ['Komunikasi', 'Insiden'],
    lead: 'Di setiap gangguan ada satu kursi yang paling tidak nyaman. Kursinya jauh dari kode, dekat dengan orang yang marah, dan penghuninya sering harus diam padahal tahu sesuatu.',
    sections: [
      { id: 'kursi', title: 'Kursi di antara dua ruangan', body:
        p('Bayangkan kamu bertugas di layanan pelanggan sebuah aplikasi parkir. Sejak sore, palang keluar di beberapa gedung menolak orang yang sudah membayar. Percakapan baru masuk lebih cepat daripada yang bisa kamu baca, dan isinya hampir sama semua.') +
        chat('Pukul 16.46', 'Tiga orang yang berbeda, satu kebutuhan yang sama: tahu harus berbuat apa.',
          { who: 'Pengemudi 1', text: 'Sudah bisa belum?' },
          { who: 'Pengemudi 2', text: 'Saya harus bayar lagi?' },
          { who: 'Pengemudi 3', text: 'Ada orangnya tidak ini?' }) +
        p('Kamu bertanya ke tim teknis. Jawabannya, “Jangan bilang apa-apa dulu, tunggu sampai kita yakin.” Kamu kembali ke layar. Aplikasi percakapan dengan setia menampilkan tanda bahwa pesan mereka sudah dibaca. Mereka melihat tanda itu, dan sejak saat itu diammu terbaca sebagai pilihan.') },
      { id: 'tahu', title: 'Kamu tahu lebih banyak daripada yang kamu ucapkan', body:
        p('Hal yang paling aneh dari keadaan ini adalah kamu tidak kosong. Kamu tahu gangguannya nyata. Kamu tahu gedung mana saja yang kena. Kamu bahkan tahu petugas parkir sudah diminta membuka palang untuk siapa pun yang layarnya bertuliskan Lunas.',
          'Kalau satu saja dari informasi itu sampai ke pengemudi kedua, ia tidak akan membayar dua kali. Kalau pengemudi ketiga mendengarnya, ia tinggal menurunkan kaca dan memanggil petugas. Bahan yang mereka butuhkan sudah ada di gedungmu. Ia berhenti karena tidak ada yang mengatakan bahwa bahan itu boleh keluar.') +
        iceberg('Yang macet di balik percakapan', 'Pengguna hanya melihat pesannya dibaca. Selebihnya tertahan di dalam.',
          'Pesan dibaca, tidak dibalas',
          'Gangguan sudah dipastikan nyata',
          'Gedung yang kena sudah diketahui',
          'Petugas sudah boleh membuka palang',
          'Tidak ada yang tahu siapa pemberi izin bicara') },
      { id: 'sumbat', title: 'Tempat sumbatannya', body:
        p('Mudah sekali menyalahkan tim teknis yang pelit bicara. Coba lihat dari meja mereka. Mereka sedang mengejar penyebab, dan penyebabnya memang belum ada. Ketika kamu bertanya “aku jawab apa?”, mereka mendengar “apa penyebabnya dan kapan selesai?”. Dua hal itu belum bisa dijawab, jadi mereka berkata jangan dulu.',
          'Kamu sendiri mungkin mendengar larangan itu sebagai larangan bicara sama sekali. Padahal yang mereka takutkan hanya dua hal: tebakan tentang penyebab dan janji jam selesai. Tidak ada yang keberatan kalau pengemudi diberi tahu soal petugas di sebelah palang. Hal itu hanya tidak terpikir, karena tidak ada yang bertanya dengan cukup spesifik.') +
        vs('Mengubah cara bertanya', 'Pertanyaan yang buntu', 'Pertanyaan yang membuka',
          ['Ada kabar?', 'Apa yang sudah pasti sampai sekarang?'],
          ['Aku jawab apa?', 'Boleh kubilang petugas siap membuka palang?'],
          ['Kapan beres?', 'Jam berapa aku boleh bertanya lagi?']) +
        p('Pertanyaan di sebelah kanan bisa dijawab dalam beberapa detik, bahkan oleh orang yang matanya tidak lepas dari kode. Cukup “boleh” atau “jangan yang itu”.') },
      { id: 'dua-arah', title: 'Alirannya dua arah', body:
        p('Kabar dari dalam ke luar hanya separuh cerita. Kursi layanan pelanggan juga tempat pertama datangnya petunjuk. Pengemudi yang menulis “saya bayar lewat dompet digital, ditolak terus” sedang memberi informasi yang mungkin belum terlihat di layar pemantauan.',
          'Karena itu, sebelum gangguan berikutnya datang, sepakati dua jalur pendek:') +
        ol(b('Dari teknis ke layanan:') + ' apa yang sudah pasti, apa yang boleh dikatakan, dan apa yang bisa dilakukan pengguna sekarang.',
          b('Dari layanan ke teknis:') + ' pola yang berulang, misalnya “semua laporan sejam terakhir berasal dari satu cara bayar”. Kirim polanya, jangan meneruskan setiap pesan mentah.') +
        p('Kalau kamu programmer, langkah pertamanya ada padamu. Begitu gangguan dipastikan, kirim dua kalimat ke tim layanan sebelum mereka sempat berdiri menghampiri mejamu.') },
      { id: 'siapa', title: 'Beri kursi itu wewenang, sedikit saja', body:
        p('Bahan yang cukup belum menolong kalau setiap kalimat harus menunggu persetujuan. Bayangkan tim layanan sudah tahu petugas parkir siap membantu, lalu harus mencari seseorang yang sedang rapat untuk mengizinkan kalimat itu keluar. Pengemudi tetap duduk di mobilnya.',
          'Kesepakatan kecil bisa dibuat pada hari biasa. Misalnya, siapa pun yang bertugas di layanan pelanggan boleh menyampaikan tiga hal tanpa bertanya lagi: bahwa gangguannya sudah diketahui, jalan sementara yang sudah berjalan di lapangan, dan jam kabar berikutnya. Penyebab, ganti rugi, dan perkiraan selesai tetap menunggu orang yang berwenang.',
          'Dengan pagar seperti itu, orang di kursi tengah tidak perlu menebak batasnya sendiri. Ia bisa menolong lebih cepat, dan tim teknis tidak perlu cemas akan muncul janji yang tidak pernah mereka buat.') },
      { id: 'batas', title: 'Batas yang tetap perlu dijaga', body:
        p('Membuka aliran kabar tidak berarti semua percakapan internal boleh diteruskan. Catatan seperti “sepertinya gara-gara rilis tadi” masih berupa dugaan. Nama rekan, data pengguna lain, dan celah keamanan juga tidak pantas keluar dari ruangan.',
          'Ada pula laporan yang tidak cocok dijawab dengan kabar massal. Orang yang uangnya terpotong dua kali butuh dibalas satu per satu, dengan catatan yang bisa ditelusuri.',
          'Untuk sisanya, ukurannya sederhana. Setiap kali kamu melihat pertanyaan yang sama muncul untuk ketiga kalinya, artinya ada satu kabar yang seharusnya sudah dikirim. Cari siapa yang memegang bahannya, dan minta izin untuk satu kalimat yang spesifik.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w20-02-belasan-percakapan-tanpa-balasan',
    title: 'Belasan Percakapan Terbuka dan Kamu Belum Boleh Menjawab',
    excerpt: 'Antrean pesan bertambah, tim teknis berkata “tunggu dulu”. Kenali momen terjepit ini dan pakai sepuluh menit pertamanya untuk mendapat satu kalimat yang boleh dikirim.',
    tags: ['Layanan pelanggan', 'Insiden'],
    lead: 'Angka di pojok layar naik setiap kali kamu berkedip. Kamu hafal pertanyaannya, kamu tahu sebagian jawabannya, dan jarimu berhenti di atas tombol kirim.',
    sections: [
      { id: 'momen', title: 'Pagi yang macet di klinik', body:
        p('Ambil contoh aplikasi pendaftaran klinik. Pukul tujuh pagi, nomor antrean yang sudah dipesan dari rumah tidak muncul di layar loket. Pasien datang dengan tangkapan layar di tangan, loket bilang namanya tidak ada, dan keluarga pasien mulai menulis kepadamu.',
          'Belum lewat lima belas menit, belasan percakapan sudah terbuka. Ada yang bertanya apakah harus mendaftar ulang. Ada yang mengirim tanda tanya saja. Kamu menghubungi programmer yang bertugas dan mendapat balasan tiga kata: “Bentar, lagi dicek.”',
          'Sejak detik itu kamu berada di antara dua tekanan. Kalau menjawab, kamu takut salah. Kalau diam, setiap orang di sana menanggung kebingungannya sendiri di ruang tunggu.') },
      { id: 'terjadi', title: 'Yang sebenarnya sedang terjadi', body:
        p('Rasanya seperti kekurangan informasi. Kalau diperhatikan, yang kurang adalah ' + b('izin') + '. Kamu sudah tahu pendaftaran dari aplikasi tidak terbaca di loket. Itu bisa kamu buktikan sendiri dari belasan laporan yang isinya seragam.',
          'Programmer pun tidak sedang melarangmu. Balasan “lagi dicek” adalah jawaban untuk pertanyaan tentang perbaikan. Ia belum sempat memikirkan orang di ruang tunggu, karena yang ia lihat adalah catatan galat.',
          'Jadi ada dua orang yang sama-sama bekerja, masing-masing mengira yang lain sudah mengurus bagian tengahnya. Bagian tengah itu kosong, dan pasien berdiri tepat di sana.') },
      { id: 'tanda', title: 'Tanda bahwa kamu sudah terjepit', body:
        ul('Kamu membuka percakapan yang sama berkali-kali tanpa mengetik apa pun.',
          'Kamu menyalin “mohon ditunggu ya” ke semua orang dan mulai merasa malu membacanya.',
          'Kamu tahu jalan keluar sementara, tetapi menyimpannya karena “belum ada arahan”.',
          'Orang di luar mulai saling memberi saran sendiri, misalnya mendaftar ulang dengan nomor lain.') +
        p('Tanda keempat paling mendesak. Saran buatan sendiri bisa menambah kerusakan. Pasien yang mendaftar dua kali akan membuat dua nomor antrean, dan loket harus membereskan keduanya setelah sistem pulih.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Dari terjepit ke satu kalimat yang boleh dikirim', 'Waktunya contoh. Urutannya yang penting: kumpulkan, usulkan, kirim, catat.',
          { at: 'Menit 0–2', title: 'Hitung dan kelompokkan', text: 'Berapa orang, sejak jam berapa, dan gejala apa yang sama. Tulis dalam satu baris.' },
          { at: 'Menit 2–4', title: 'Tanya loket', text: 'Apa yang bisa mereka terima sekarang? Mungkin tangkapan layar sudah cukup.' },
          { at: 'Menit 4–6', title: 'Usulkan kalimat jadi', text: 'Kirim draf ke programmer. Minta satu jawaban: ada yang salah atau tidak?' },
          { at: 'Menit 6–8', title: 'Balas semua', text: 'Teks yang sama untuk semua percakapan yang terbuka.', mood: 'up' },
          { at: 'Menit 8–10', title: 'Tandai kasus khusus', text: 'Pasien yang gawat atau sudah telanjur mendaftar dua kali dibalas sendiri.' }) +
        p('Langkah ketiga adalah kuncinya. Meminta orang yang sibuk untuk menyusun kalimat itu berat. Meminta mereka memeriksa kalimat yang sudah jadi jauh lebih ringan. Contoh drafnya: “Aku mau kirim ini: pendaftaran dari aplikasi belum terbaca di loket sejak sekitar pukul tujuh. Tunjukkan bukti pesanan ke petugas, tidak perlu daftar ulang. Ada yang salah?”') },
      { id: 'jangan', title: 'Tiga hal yang sebaiknya kamu tahan', body:
        p('Dalam keadaan terjepit, ada dorongan untuk mengucapkan apa saja supaya orang tenang. Beberapa ucapan justru memperpanjang masalah.') +
        ul(b('“Sebentar lagi ya.”') + ' Kamu tidak tahu itu, dan sebentar menurut pasien yang demam hanya beberapa menit.',
          b('“Coba daftar ulang saja.”') + ' Saran teknis yang belum diperiksa bisa menggandakan data. Tanyakan dulu, sependek apa pun pertanyaannya.',
          b('“Itu bagian teknis, kami tidak tahu.”') + ' Mungkin benar, tetapi pasien mendengarnya sebagai pintu yang ditutup. Ia berbicara dengan satu klinik, tidak dengan bagian-bagiannya.') +
        p('Kalau salah satunya sudah telanjur terkirim, ralat segera dengan kalimat pendek. Meralat pada menit kelima jauh lebih mudah daripada menjelaskan pada jam kedua.') },
      { id: 'kalau', title: 'Kalau izinnya tetap tidak datang', body:
        p('Kadang drafmu juga tidak dibaca. Kamu masih punya ruang gerak. Balas setiap orang dengan hal yang kamu saksikan sendiri: laporannya sudah masuk, ada orang lain yang mengalami hal serupa, dan kamu akan menulis lagi pada jam tertentu. Tidak ada satu pun yang membutuhkan persetujuan teknis.',
          'Setelah itu naikkan masalahnya ke orang yang berwenang di shift itu, dengan pertanyaan tertutup. “Belasan pasien menunggu. Kukirim kabar ini lima menit lagi kecuali ada yang keberatan” lebih mungkin mendapat jawaban daripada “ini gimana ya?”. Pakai cara ini hanya kalau aturan tempatmu memang memberimu ruang tersebut.',
          'Satu pengecualian penting: urusan medis. Kalau ada pasien yang keadaannya mendesak, jangan tunggu sistem dan jangan tunggu kabar. Arahkan langsung ke petugas klinik.',
          'Setelah pagi itu lewat, sampaikan satu permintaan ke tim: siapa yang boleh menyetujui kalimat pada pukul tujuh pagi? Jawabannya akan memendekkan sepuluh menit tadi menjadi dua.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w20-03-penjawab-butuh-bahan',
    title: 'Orang yang Ramah Pun Butuh Bahan untuk Menjawab',
    excerpt: 'Layanan pelanggan yang ramah tetap tidak bisa menolong kalau bahannya kosong. Prinsip mengalirkan fakta ke orang yang berhadapan langsung dengan pengguna.',
    tags: ['Kerja tim', 'Komunikasi'],
    lead: 'Keramahan tidak bisa menggantikan fakta. Orang paling sabar di tim pun hanya bisa mengulang “mohon ditunggu” kalau tidak ada yang mengisi tangannya.',
    sections: [
      { id: 'prinsip', title: 'Prinsipnya', body:
        p('Saat gangguan, tim terbelah menurut apa yang mereka hadapi. Programmer menghadap sistem. Layanan pelanggan, kasir, dan petugas lapangan menghadap orang. Fakta lahir di sisi pertama, sedangkan kebutuhan akan fakta menumpuk di sisi kedua.',
          'Prinsipnya: ' + b('fakta yang sudah pasti harus bergerak ke orang yang menjawab sebelum mereka terpaksa memintanya') + '. Kata “sebelum” penting. Kalau mereka harus datang meminta, berarti sudah ada orang di luar yang menunggu lebih lama daripada seharusnya.') +
        fig('Jalan sebuah fakta', 'Banyak gangguan terasa lebih parah karena faktanya berhenti di kotak kedua.',
          row(node('Fakta ditemukan', 'Pembayaran lewat satu bank gagal'), arr(), node('Tim teknis tahu', 'Sibuk memperbaiki'), arr('di sini macet'), node('Penjawab tahu', 'Bisa memberi jalan lain', true), arr(), node('Pengguna tahu', 'Pindah cara bayar'))) },
      { id: 'kenapa', title: 'Kenapa fakta suka berhenti', body:
        p('Jarang ada yang sengaja menahannya. Ada beberapa sebab yang jauh lebih biasa.') +
        ul(b('Terasa sudah jelas.') + ' Kamu sudah satu jam hidup dengan informasi itu, sampai lupa bahwa orang di luar ruanganmu belum mendengarnya.',
          b('Terasa belum lengkap.') + ' Kamu ingin menyerahkan cerita utuh, padahal penjawab hanya butuh potongan yang bisa dipakai.',
          b('Bahasanya berbeda.') + ' “Antrean pekerjaan menumpuk di server kedua” benar, tetapi tidak menolong kasir yang sedang ditanya pembeli.',
          b('Tidak ada yang ditunjuk.') + ' Semua orang mengira orang lain sudah menyampaikan.') +
        p('Sebab ketiga paling sering luput. Mengirim fakta teknis mentah ke tim layanan terasa seperti sudah berbagi, sementara penerimanya masih harus menerjemahkan. Tugas menerjemahkan lebih baik dikerjakan oleh orang yang paham isinya.') },
      { id: 'terjemah', title: 'Dari fakta teknis ke bahan menjawab', body:
        p('Bahan yang baik bisa diucapkan ulang tanpa diubah. Bandingkan dua kolom berikut, dengan contoh toko daring:') +
        table(['Kata tim teknis', 'Bahan untuk penjawab'],
          ['Panggilan ke layanan ongkir gagal', 'Ongkos kirim belum muncul. Pesanan yang sudah dibayar tetap aman.'],
          ['Antrean surel menumpuk', 'Bukti pembayaran telat masuk surel. Lihat statusnya di menu Pesanan.'],
          ['Basis data cadangan dipakai', 'Pesanan baru bisa dibuat. Riwayat sebelum hari ini belum tampil.']) +
        p('Setiap baris di kanan menjawab dua pertanyaan pembeli: “apakah punyaku aman?” dan “aku harus ngapain?”. Penyebabnya tidak disebut, dan tidak ada yang merasa kehilangan.') },
      { id: 'lain', title: 'Contoh dari ruang tunggu stasiun', body:
        p('Perhatikan apa yang terjadi ketika kereta tertahan. Masinis dan pengatur perjalanan tahu keadaan rel. Penumpang tidak bisa bertanya kepada mereka, jadi penumpang bertanya kepada petugas peron.',
          'Kalau petugas peron sudah menerima bahan, ia bisa berkata, “Kereta masih di stasiun sebelumnya. Kalau buru-buru, bus di pintu timur menerima tiket yang sama.” Penumpang mungkin kesal, tetapi mereka bisa memilih. Kalau ia tidak menerima apa-apa, ia hanya bisa mengangkat bahu, dan orang akan mengira ia tidak mau membantu.',
          'Petugasnya sama ramahnya di kedua keadaan. Yang membedakan hanyalah isi kepalanya, dan isi itu ditentukan oleh orang lain yang tidak terlihat di peron.') },
      { id: 'bagaimana', title: 'Membuat aliran itu jadi kebiasaan', body:
        p('Prinsip ini mudah disetujui dan mudah dilupakan, terutama saat semua orang tegang. Supaya tidak bergantung pada ingatan, ikat ia pada kejadian yang pasti berlangsung.',
          'Contohnya, jadikan “tim layanan sudah tahu” sebagai bagian dari langkah memastikan gangguan. Begitu ada yang berkata “iya, ini memang rusak”, orang yang sama atau rekan di sebelahnya langsung mengirim satu baris ke tim layanan. Belum perlu lengkap. Baris itu hanya mengatakan apa yang gagal, siapa yang kena, dan jam berapa akan ditambah.',
          'Libatkan juga penjawab setelah semuanya selesai. Mereka tahu pertanyaan mana yang paling sering muncul dan mana yang tidak bisa mereka jawab. Dua daftar itu menunjukkan bahan apa yang kurang, dengan jauh lebih jelas daripada perkiraan siapa pun di tim teknis.') },
      { id: 'batas', title: 'Kapan prinsip ini bisa keliru', body:
        p('Ada titik di mana terlalu banyak bahan justru menyulitkan. Kalau setiap perubahan kecil langsung disiarkan, penjawab harus memilah sendiri mana yang masih berlaku. Dua penjawab bisa memberi dua versi berbeda pada menit yang sama. Lebih baik satu sumber yang diperbarui daripada belasan pesan yang saling menimpa.',
          'Informasi sensitif juga perlu saringan. Dugaan kebocoran data, misalnya, harus melewati orang yang berwenang dahulu. Dalam keadaan itu penjawab tetap diberi bahan, isinya berupa batas: “Untuk pertanyaan soal data, catat dan teruskan ke alamat ini. Jangan menjelaskan apa pun.” Mengetahui apa yang tidak boleh dijawab juga termasuk bahan.',
          'Untuk menguji apakah prinsip ini hidup di timmu, tanyakan kepada satu orang di layanan pelanggan: “Waktu gangguan terakhir, dari siapa kamu pertama kali tahu?” Kalau jawabannya “dari pengguna”, kamu sudah tahu bagian mana yang perlu dibetulkan. Mulailah dari satu pesan pendek pada gangguan berikutnya, lalu lihat berapa banyak pertanyaan yang hilang.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w20-04-pertanyaan-mengganggu-perbaikan',
    title: 'Mitos: Pertanyaan Pengguna Mengganggu Perbaikan',
    excerpt: 'Membisukan notifikasi terasa seperti cara melindungi fokus. Masalahnya, pertanyaan yang tidak dijawab akan mencari pintu lain, dan pintu itu sering mejamu juga.',
    tags: ['Fokus', 'Komunikasi'],
    lead: 'Notifikasi dibisukan, pintu ditutup, semua orang akhirnya bisa berpikir. Lima belas menit kemudian telepon atasan berdering, membawa pertanyaan yang sama dengan nada yang lebih berat.',
    sections: [
      { id: 'masuk-akal', title: 'Kenapa mitos ini terasa benar', body:
        p('Mencari penyebab gangguan memang butuh kepala yang utuh. Kamu sedang memegang banyak kemungkinan sekaligus, lalu seseorang menulis “sudah bisa belum?”, dan setengahnya buyar. Setelah itu terjadi lima kali, wajar kalau kamu menyimpulkan bahwa penanya adalah sumber masalahnya.',
          'Pengamatannya tepat: ' + b('gangguan itu nyata') + '. Kesimpulannya yang meleset. Pertanyaan yang datang berulang biasanya punya satu sebab, yaitu belum pernah dijawab. Kamu merasakan gejalanya, lalu menutup pintu tempat gejala itu masuk.') },
      { id: 'pintu', title: 'Pertanyaan yang ditolak mencari pintu lain', body:
        p('Ambil contoh aplikasi pemesanan makanan di kantin kampus. Pada jam makan siang, pesanan masuk tetapi tidak tercetak di dapur. Tim teknis membisukan grup. Lihat ke mana pertanyaannya pergi:') +
        story('Satu pertanyaan, empat pintu', 'Contoh urutan. Setiap pintu berikutnya membawa penanya yang lebih sulit diabaikan.',
          { at: '12.05', title: 'Kotak bantuan', text: 'Mahasiswa bertanya apakah pesanannya diterima. Tidak ada balasan.' },
          { at: '12.12', title: 'Kasir kantin', text: 'Mereka mendatangi kasir. Kasir tidak tahu apa-apa dan menulis ke grup yang dibisukan.', mood: 'down' },
          { at: '12.20', title: 'Pengelola kantin', text: 'Kasir menelepon pengelola. Pengelola mencari nomor pribadi siapa saja di tim.', mood: 'down' },
          { at: '12.25', title: 'Mejamu', text: 'Atasanmu berdiri di belakang kursi dan bertanya, “Sudah bisa belum?”', mood: 'down' }) +
        p('Membisukan grup hanya menunda gangguannya, lalu mengembalikannya dalam bentuk yang tidak bisa dibisukan.') },
      { id: 'biaya', title: 'Apa yang hilang ketika pintunya ditutup', body:
        p('Kerugian pertama sudah jelas, yaitu orang di luar tidak tertolong. Ada kerugian kedua yang mengenai tim teknis sendiri: petunjuk ikut terbisukan.',
          'Di antara puluhan “sudah bisa belum?”, mungkin ada satu pesan seperti “anehnya, pesanan minuman tercetak, yang makanan tidak”. Itu petunjuk yang bisa memotong pencarian. Ia tenggelam bersama yang lain, karena semua pesan sudah diberi label pengganggu.') +
        dots('Seberapa keras tiap hal memecah fokus', 'Gambaran dalam titik untuk membandingkan, tanpa pengukuran.',
          ['Puluhan pertanyaan serupa', 5, 'Datang acak dan terus bertambah.'],
          ['Telepon dari atasan', 4, 'Tidak bisa ditunda, sering berulang.'],
          ['Memeriksa satu draf kabar', 2, 'Sebentar, dan kamu tahu kapan datangnya.'],
          ['Kabar terjadwal oleh orang lain', 1, 'Hampir tidak menyentuhmu.']) },
      { id: 'ganti', title: 'Yang lebih tepat dipercaya', body:
        p('Pertanyaan berulang adalah ukuran seberapa kosong kabarnya. Cara termurah untuk menghentikannya ialah menjawab sekali, di tempat yang bisa dilihat semua orang, lengkap dengan jam kabar berikutnya.',
          'Untuk kantin tadi, dua kalimat sudah cukup. “Pesanan makanan dari aplikasi belum tercetak di dapur sejak sekitar pukul dua belas. Tunjukkan layar pesananmu ke kasir, dapur akan mengerjakannya, kabar berikutnya pukul 12.30.” Kasir membacakannya, mahasiswa berhenti menebak, dan pengelola tidak perlu berburu nomor telepon.',
          'Pembagian perannya juga penting. Satu orang menjadi pintu masuk untuk semua pertanyaan, sementara yang memperbaiki tetap memperbaiki. Pintu itu menyaring: pertanyaan umum ia jawab dari kabar terakhir, petunjuk baru ia teruskan dalam satu baris. Dengan begitu kamu mendapat ketenangan yang tadinya dicari lewat tombol bisu, tanpa menjadi buta.') },
      { id: 'coba', title: 'Cara membuktikannya di timmu', body:
        p('Kamu tidak perlu percaya begitu saja. Pada gangguan berikutnya, lakukan percobaan kecil. Catat berapa pertanyaan serupa yang masuk dalam seperempat jam sebelum kabar dikirim, lalu hitung lagi pada seperempat jam sesudahnya.',
          'Perhatikan juga jenisnya. Setelah kabar yang jelas, pertanyaan yang tersisa biasanya lebih spesifik: “kalau pesanan saya diambil teman bagaimana?” atau “yang sudah bayar tunai ikut antre lagi?”. Pertanyaan semacam ini berguna, karena menunjukkan keadaan yang belum tercakup oleh kabarmu.',
          'Kalau jumlahnya tidak turun, jangan buru-buru menyimpulkan bahwa orang malas membaca. Periksa dulu tempatnya. Kabar yang dipasang di media sosial tidak menolong orang yang sedang menatap layar pesanan. Periksa pula isinya, siapa tahu jalan sementaranya tidak disebut.') },
      { id: 'benar', title: 'Saat mitosnya ada benarnya', body:
        p('Fokus tetap layak dilindungi. Kalau orang yang memegang perbaikan harus membalas sendiri setiap pesan, perbaikannya memang akan melambat. Mematikan notifikasi pada komputernya sah saja, asalkan sebelumnya sudah ada orang lain yang memegang pintu dan kabar pertama sudah terkirim.',
          'Kalau kamu bekerja sendirian, urutannya bergeser sedikit. Ambil dua menit untuk memasang kabar di tempat yang paling terlihat, lalu bisukan semuanya sampai jam yang kamu janjikan. Kabar itu bekerja menggantikanmu selama kamu tidak menoleh.',
          'Ada juga gangguan yang bisa dihentikan dalam semenit, misalnya dengan menekan satu tombol yang sudah kamu kenal. Tekan dulu, baru menulis. Selain keadaan itu, curigai rasa lega setelah membisukan grup. Biasanya artinya kamu sudah tidak mendengar, sedangkan orang di luar masih berteriak.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w20-05-satu-catatan-tiga-kolom',
    title: 'Satu Catatan, Tiga Kolom, untuk Tim yang Menjawab',
    excerpt: 'Buat satu catatan bersama berisi yang pasti, yang masih dugaan, dan yang bisa dilakukan pengguna. Lengkap dengan contoh dari aplikasi tiket bioskop.',
    tags: ['Template', 'Insiden'],
    lead: 'Alatnya hanya dokumen biasa yang bisa dibuka bersama. Kekuatannya ada pada pemisahan tiga kolom, terutama kolom yang isinya dilarang keluar.',
    sections: [
      { id: 'bentuk', title: 'Bentuk catatannya', body:
        p('Buka satu dokumen bersama begitu gangguan dipastikan nyata. Beri judul berisi tanggal dan gejala, lalu buat tiga kolom ini:') +
        table(['Kolom', 'Isinya', 'Siapa yang memakai'],
          ['1. Sudah pasti', 'Fakta yang boleh dikatakan apa adanya', 'Tim layanan'],
          ['2. Masih dugaan', 'Kemungkinan yang sedang diperiksa', 'Tim teknis saja'],
          ['3. Bisa dilakukan sekarang', 'Langkah untuk pengguna', 'Tim layanan']) +
        p('Kolom kedua sengaja diperlihatkan kepada tim layanan. Mereka jadi tahu kemungkinan apa yang sedang diperiksa, sekaligus tahu bahwa isinya belum boleh diucapkan. Kalau disembunyikan, mereka akan mendengarnya setengah-setengah di lorong, tanpa label “dugaan”.') },
      { id: 'contoh', title: 'Contoh: kursi bioskop yang terjual dua kali', body:
        p('Pada Sabtu malam, beberapa penonton datang ke studio dan mendapati kursinya sudah ditempati orang lain dengan tiket yang sama-sama sah. Ikuti bagaimana catatannya tumbuh.',
          b('Pukul 19.05, versi pertama.') + ' Kolom satu: “Sebagian kursi untuk pertunjukan malam ini terjual ke dua orang.” Kolom dua: “Mungkin dari pembelian yang waktunya hampir bersamaan.” Kolom tiga: “Datang ke meja tiket. Petugas akan mencarikan kursi atau mengembalikan uang.”',
          b('Pukul 19.20, setelah diperiksa.') + ' Tim menemukan masalahnya hanya terjadi di satu bioskop. Kolom satu bertambah: “Hanya di cabang ini. Tiket untuk besok tidak terpengaruh.” Dugaan di kolom dua belum terbukti, jadi tetap di sana.',
          b('Pukul 19.40, setelah ditahan.') + ' Penjualan daring untuk cabang itu dihentikan sementara. Kolom satu: “Penjualan daring cabang ini dihentikan sampai besok pagi.” Kolom tiga: “Pembelian malam ini lewat loket.”') +
        p('Petugas layanan tidak pernah bertanya “ada kabar?” selama itu. Ia membuka catatan, menyalin kolom satu dan tiga, lalu menjawab.') },
      { id: 'langkah', title: 'Langkah memakainya', body:
        ol(b('Buat sebelum lengkap.') + ' Satu baris di kolom satu sudah cukup untuk mulai. Catatan kosong lebih berguna daripada catatan yang baru dibuat setelah gangguan selesai.',
          b('Beri jam pada setiap baris.') + ' “Per 19.20” membuat pembaca tahu apakah isinya masih segar.',
          b('Pindahkan, jangan menyalin.') + ' Ketika dugaan terbukti, pindahkan barisnya ke kolom satu. Kalau terbantah, coret supaya semua tahu itu sudah gugur.',
          b('Tulis dengan bahasa penonton.') + ' Kolom satu dan tiga harus bisa dibacakan di telepon tanpa diterjemahkan.',
          b('Tunjuk satu penjaga.') + ' Semua boleh mengusulkan isi, satu orang yang memastikan barisnya ada di kolom yang benar.') +
        cycle('Putaran kecil selama gangguan', 'Berhenti berputar setelah keadaan pulih dan kabar penutup terkirim.', 'Catatan',
          ['Temuan masuk', 'Ditulis dengan jamnya.'],
          ['Dipilah', 'Pasti atau dugaan?'],
          ['Dipakai', 'Tim layanan menjawab dari kolom satu dan tiga.'],
          ['Umpan balik', 'Pola baru dari pengguna masuk sebagai temuan.']) },
      { id: 'dugaan', title: 'Kalimat aman saat ditanya isi kolom dua', body:
        p('Cepat atau lambat penonton akan bertanya, “Kenapa bisa begini?” Petugas layanan tahu ada dugaan di kolom dua, dan godaan untuk membocorkannya besar sekali, karena menjawab terasa lebih sopan daripada mengelak.',
          'Siapkan satu kalimat yang jujur untuk keadaan itu dan taruh di bagian atas catatan: “Penyebabnya masih diperiksa. Yang sudah pasti, kursi Anda akan kami carikan gantinya di meja tiket.” Kalimat pertama mengakui batasnya, kalimat kedua mengembalikan percakapan ke hal yang bisa menolong.',
          'Dengan begitu petugas tidak perlu berbohong dengan berkata tidak tahu apa-apa. Ia juga tidak menyebarkan tebakan yang mungkin gugur lima belas menit lagi.') },
      { id: 'jebakan', title: 'Jebakan yang sering muncul', body:
        p('Jebakan pertama adalah kolom satu yang diam-diam berisi dugaan. Cirinya mudah dikenali: ada kata “sepertinya”, “harusnya”, atau “sebentar lagi”. Baris seperti itu pindah ke kolom dua, siapa pun yang menulisnya.',
          'Jebakan kedua adalah kolom tiga yang kosong dan tidak dijelaskan. Kalau belum ada jalan lain, tulis begitu: “Belum ada jalan sementara.” Petugas layanan perlu tahu bahwa kolomnya kosong karena memang kosong, dan tidak karena lupa.',
          'Jebakan ketiga muncul kalau catatannya dibuka untuk umum. Dokumen ini alat dalam tim. Isi yang keluar cukup kalimat dari dua kolom yang aman.') },
      { id: 'periksa', title: 'Siapkan sekarang, pakai nanti', body:
        checks('Sebelum gangguan berikutnya',
          'Dokumen kosong dengan tiga kolom sudah ada dan mudah ditemukan.',
          'Tim layanan punya akses untuk membuka, dan sudah pernah mencobanya.',
          'Semua orang tahu bahwa kolom dua tidak boleh keluar.',
          'Ada nama penjaga catatan untuk setiap giliran tugas.',
          'Contoh terisi disimpan di bawahnya sebagai acuan.') +
        p('Untuk gangguan yang hanya menyangkut satu orang, catatan ini berlebihan. Balas saja orangnya. Untuk urusan data pribadi atau keamanan, siapa yang boleh membuka kolom dua pun perlu dibatasi sejak awal.',
          'Latih sekali dengan kejadian lama. Ambil gangguan bulan lalu, isi tiga kolomnya dari ingatan, lalu minta seseorang di tim layanan menjawab dua pertanyaan pengguna hanya dengan catatan itu. Bagian yang membuatnya terdiam adalah bagian yang perlu kamu perbaiki.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w20-06-pernah-di-tengah-tengah',
    title: 'Pernah Berdiri di Antara Penanya dan Tim yang Diam?',
    excerpt: 'Empat pertanyaan untuk mengingat saat kamu terjepit di tengah: apa yang kamu katakan, apa yang sebenarnya kamu butuhkan, dan apa yang bisa kamu minta lain kali.',
    tags: ['Refleksi', 'Kerja tim'],
    lead: 'Posisi di tengah tidak selalu berlabel layanan pelanggan. Kamu bisa menjadi ketua kelas, panitia acara, atau anak yang ditanya seluruh keluarga soal jadwal operasi.',
    sections: [
      { id: 'ingat', title: 'Mulai dari satu kejadian', body:
        p('Pilih satu saat ketika orang bertanya kepadamu, sementara orang yang tahu jawabannya berkata “tunggu dulu”. Ambil yang masih bisa kamu ingat suasananya. Kejadian kecil lebih berguna daripada kejadian besar yang sudah kabur.',
          'Mungkin kamu wali kelas yang ditanya orang tua kapan pengumuman nilai muncul, padahal sekolah masih memperbaiki sistemnya. Mungkin kamu panitia yang memegang daftar tamu, sementara penanggung jawab acara tidak mengangkat telepon.',
          'Tulis tiga baris saja: siapa yang bertanya, siapa yang diam, dan kalimat yang akhirnya kamu ucapkan. Setelah itu jawab empat pertanyaan di bawah.') },
      { id: 'tanya', title: 'Empat pertanyaan', body:
        ol(b('Apa yang sudah kamu tahu saat itu?') + ' Tuliskan semuanya, termasuk hal yang kamu anggap sepele. Bandingkan dengan yang kamu sampaikan. Selisihnya adalah kabar yang tertahan.',
          b('Kenapa kamu menahannya?') + ' Takut salah, takut melangkahi, atau tidak terpikir? Tiga alasan ini punya obat yang berbeda.',
          b('Kabar apa yang sebenarnya kamu butuhkan?') + ' Sering kali yang kamu perlukan hanya “boleh bilang ini” atau “jam sekian kuhubungi lagi”.',
          b('Bagaimana kamu memintanya?') + ' Ingat kalimat persisnya. “Gimana ini?” dan “boleh kubilang nilainya keluar paling cepat besok?” mengundang jawaban yang sangat berbeda.') },
      { id: 'arti', title: 'Membaca jawabanmu', body:
        table(['Yang kamu temukan', 'Yang mungkin sedang terjadi', 'Coba ini'],
          ['Aku takut salah', 'Fakta dan tebakan tercampur di kepalamu', 'Pisahkan, lalu sampaikan faktanya saja'],
          ['Aku takut melangkahi', 'Tidak ada aturan siapa yang boleh bicara', 'Sepakati izinnya di hari yang tenang'],
          ['Aku tidak terpikir', 'Kamu mengira semua orang sudah tahu', 'Tanyakan apa yang mereka tahu lebih dulu'],
          ['Aku sudah meminta, tidak dijawab', 'Pertanyaannya terlalu terbuka', 'Kirim kalimat jadi untuk disetujui']) +
        p('Tidak ada baris yang berarti kamu orang yang buruk dalam berkomunikasi. Tiga dari empat baris itu menunjuk ke kesepakatan yang belum pernah dibuat. Orang yang berada di tengah sering menyalahkan dirinya untuk kekosongan yang sebenarnya milik bersama.') },
      { id: 'balik', title: 'Sekarang tukar kursinya', body:
        p('Pertanyaan yang lebih sulit: pernahkah kamu menjadi pihak yang berkata “tunggu dulu”? Hampir semua orang pernah. Kamu sedang sibuk, seseorang datang dengan wajah cemas, dan kamu membalas tanpa benar-benar menoleh.',
          'Ingat apa yang kamu tahu saat itu. Besar kemungkinan ada satu kalimat yang bisa kamu berikan dalam sepuluh detik, dan kamu tidak memberikannya karena mengira yang diminta adalah penjelasan lengkap.') +
        anatomy('“Tunggu dulu” yang lebih menolong', 'Panjangnya hanya bertambah sedikit. Orang di tengah kini punya sesuatu untuk dibawa kembali.',
          ['Aku belum tahu penyebabnya.', 'Jujur soal batas pengetahuanmu.'],
          ['Yang pasti, nilai yang sudah masuk tidak hilang.', 'Satu fakta yang boleh diteruskan.'],
          ['Jam dua kukabari lagi.', 'Ia tahu kapan bisa berhenti menebak.']) },
      { id: 'contoh', title: 'Contoh pengisian', body:
        p('Kalau masih bingung harus menulis sedalam apa, lihat contoh rekaan dari wali kelas tadi.') +
        ul(b('Yang bertanya:') + ' belasan orang tua di grup kelas. ' + b('Yang diam:') + ' petugas sistem sekolah.',
          b('Yang kuucapkan:') + ' “Mohon sabar, masih diproses.”',
          b('Yang sebenarnya kutahu:') + ' semua nilai sudah diserahkan guru, dan rapor cetak tetap dibagikan hari Jumat.',
          b('Yang kubutuhkan:') + ' kepastian bahwa aku boleh menyebut rapor cetak itu.') +
        p('Baris ketiga langsung memperlihatkan jalan keluarnya. Orang tua yang cemas soal nilai anaknya akan jauh lebih tenang mendengar “nilainya lengkap, rapor cetak tetap Jumat” daripada diminta bersabar. Kabar itu sudah ada sejak awal, hanya kalah oleh rasa ragu untuk mengucapkannya.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Pilih satu orang yang sering berada di tengah antara kamu dan pengguna, pelanggan, atau keluarga. Tanyakan kepadanya: “Kalau ada masalah, bahan apa yang paling sering kamu tunggu dariku?”',
          'Dengarkan jawabannya tanpa membela diri. Kalau ia menyebut jam, mulai sebutkan jam. Kalau ia menyebut izin, tuliskan apa saja yang boleh ia katakan tanpa bertanya lagi. Satu kesepakatan sudah cukup untuk sekarang.',
          'Kalau kamu sendiri yang selalu berada di tengah, balikkan pertanyaannya. Sampaikan kepada tim: “Aku tidak butuh penjelasan lengkap. Aku butuh satu kalimat yang boleh kuteruskan dan jam untuk kabar berikutnya.” Banyak orang diam karena mengira kamu meminta sesuatu yang jauh lebih besar.',
          'Simpan tiga baris yang kamu tulis di awal. Saat kejadian serupa datang lagi, bandingkan kalimat yang kamu ucapkan. Perubahannya mungkin hanya beberapa kata, tetapi orang di ujung sana akan merasakannya sebagai perbedaan antara ditinggal dan ditemani.') },
    ],
  },
];
