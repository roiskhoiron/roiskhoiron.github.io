import { p, ul, b, quote, table, vs, checks, story, chat, screens, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w16-prolog-dunia-di-luar-meja-kerja',
    title: 'Dunia di Luar Meja Kerja',
    excerpt: 'Di mejamu daftar paket tampil sekejap. Di tanjakan, kurir menyalin alamat ke punggung tangannya. Prolog tentang jarak antara dua tempat itu.',
    tags: ['Mobile', 'Pengujian'],
    lead: 'Aplikasi yang sama bisa hidup di dua dunia sekaligus. Yang satu teduh, bercolokan, dan ber-Wi-Fi. Yang lain berangin, silau, dan baterainya tinggal sedikit.',
    sections: [
      { id: 'tangan', title: 'Alamat di punggung tangan', body:
        p('Bayangkan kamu merawat aplikasi untuk kurir yang mengantar paket ke desa-desa di lereng. Aplikasi itu dibuat supaya mereka tidak perlu lagi membawa catatan kertas. Suatu pagi, sebuah pesan masuk.') +
        chat('Dari tanjakan ke kantor', 'Aplikasi yang sama, pada menit yang sama, di dua tempat yang berbeda.',
          { who: 'Kurir', text: 'Daftar paketnya muter terus. Saya sudah di tanjakan, alamatnya belum keluar.' },
          { who: 'Kamu', text: 'Di sini langsung muncul. Sekarang gimana antarnya?', me: true },
          { who: 'Kurir', text: 'Sudah saya salin di warung bawah tadi. Di tangan.' }) +
        p('Ia mengirim foto punggung tangannya: beberapa alamat, ditulis dengan pulpen. Aplikasimu memang berhasil menghapus kertas. Penggantinya adalah kulit.',
          'Alat pengganti seperti ini layak dibaca sebagai laporan. Pulpen, foto layar, atau buku tulis di saku menandakan ada pekerjaan yang harus tetap selesai ketika aplikasi menyerah. Orangnya mungkin tidak pernah mengeluh. Tangannya sudah bercerita.') +
        p('Foto itu juga memuat kabar yang lebih berat. Alamat yang tidak sempat tersalin berarti paket yang dibawa pulang lagi, dan seseorang di desa yang menunggu tanpa hasil. Dari layar monitormu, hari itu tampak biasa saja.') },
      { id: 'peta', title: 'Enam gagasan di sepanjang jalan', body:
        p('Tulisan ini mengikuti daftar paket itu dari mejamu ke lereng, lalu kembali lagi. Ada enam gagasan di jalurnya, dan masing-masing dibahas lebih dalam di artikel lanjutannya.') +
        story('Dari meja, ke lereng, lalu pulang', 'Baca berurutan, atau langsung ke titik yang paling dekat dengan masalahmu.',
          { at: 'Gagasan 1', title: 'Lambat di tempat sinyal lemah', text: 'Kecepatan di meja hanya menggambarkan keadaan terbaik.' },
          { at: 'Gagasan 2', title: '“Internetnya saja yang jelek”', text: 'Jawaban yang benar bisa menghentikan pencarian terlalu cepat.', mood: 'down' },
          { at: 'Gagasan 3', title: 'Memori, layar, baterai', text: 'Masalah yang sudah diakali orang tidak masuk ke daftar bug.', mood: 'down' },
          { at: 'Gagasan 4', title: 'Sehari dengan HP termurah', text: 'Keadaan khususmu adalah keseharian mereka.' },
          { at: 'Gagasan 5', title: 'Keadaan buruk yang disengaja', text: 'Kegagalan dipanggil ke meja supaya perbaikannya terbukti.', mood: 'up' },
          { at: 'Gagasan 6', title: 'Perangkat yang mewakili', text: 'Beberapa HP yang tepat, dipilih dari jawaban pengguna.', mood: 'up' }) },
      { id: 'kambing', title: 'Jawaban benar yang terlalu cepat', body:
        p('Di rapat pagi, seseorang berkata, “Internetnya saja yang jelek di sana.” Semua mengangguk, karena memang begitu. Kantormu tidak bisa memasang menara, jadi pembicaraan selesai.',
          'Ada satu hal yang mengganjal. Pesan dari tanjakan tadi sampai. Fotonya juga sampai, lewat sinyal yang sama. Berarti sinyal itu masih sanggup membawa sesuatu.',
          'Kamu membuka alat pemantau jaringan dan memuat daftar paket sekali lagi. Untuk menampilkan dua puluhan alamat, aplikasi mengunduh dua puluhan foto barang dalam ukuran asli kamera. Di layar, setiap foto tampil sebesar perangko. Alamatnya hanya beberapa kilobita, dan baru ditampilkan setelah semua foto selesai.') +
        fig('Satu sinyal, dua beban', 'Sinyalnya di luar kendalimu. Urutan dan ukuran muatannya ada di tanganmu.',
          row(node('Sebelum', 'foto asli dulu'), arr(), node('Menunggu', 'layar berputar'), arr(), node('Alamat', 'terlambat')),
          row(node('Sesudah', 'alamat dulu', true), arr(), node('Bisa berangkat', 'sejak awal', true), arr(), node('Foto kecil', 'menyusul'))) +
        p('Pertanyaan yang membuka jalan itu sederhana: dari masalah ini, bagian mana yang masih bisa kuubah? Ia berlaku juga ketika kambing hitamnya HP tua, peramban lama, atau pengguna yang tidak sabar.') +
        p('Foto itu dulu ditambahkan dengan niat baik, supaya kurir mudah mengenali barangnya. Di kantor tidak ada yang menunggu cukup lama untuk mempertanyakan ukurannya. Beban seperti ini jarang masuk karena keputusan buruk. Ia masuk karena tidak pernah terasa oleh orang yang menambahkannya.') },
      { id: 'sunyi', title: 'Keluhan yang tidak pernah dikirim', body:
        p('Lalu kamu menelepon kurir itu dan bertanya lebih banyak. Kamu mengira hanya akan mendengar soal sinyal. Yang keluar adalah hal lain, diucapkan dengan ringan.') +
        screens('Tiga hal yang dianggap wajar', 'Tidak satu pun tercatat sebagai bug, karena setiap masalah sudah punya jalan memutar.',
          { name: 'Memori', state: 'empty', text: 'Foto bukti hilang setelah kamera dibuka', button: 'Foto ulang' },
          { name: 'Layar', state: 'error', text: 'Tombol Selesai tertutup papan ketik', button: 'Tekan kembali' },
          { name: 'Baterai', state: 'loading', text: 'Lokasi diminta terus sepanjang hari', button: 'Matikan' }) +
        p('Orang yang memakai aplikasi setiap hari belajar menghindari lubangnya. Lama-lama lubang itu terasa seperti bagian dari jalan, dan melaporkannya terasa aneh. Daftar bug yang kosong bisa berarti dua hal yang berlawanan: semuanya baik, atau semua orang sudah menyerah berharap.',
          'Untuk membedakannya, kamu harus bertanya atau melihat sendiri.') +
        p('Penyebabnya masing-masing juga berbeda. Foto hilang karena sistem HP menutup aplikasi yang sedang tidak tampak ketika memori menipis. Tombol tertutup karena layarnya jauh lebih pendek daripada monitormu. Baterai habis karena aplikasi meminta lokasi tanpa henti. Tidak satu pun akan sembuh dengan memperbaiki sinyal.') },
      { id: 'lereng', title: 'Sehari di pihak mereka', body:
        p('Jadi kamu meninggalkan HP-mu di laci, meminjam yang paling murah, dan ikut mengantar. Pada jam pertama pemandangannya indah. Pada jam kedua daftar paket hilang karena kamu membuka peta. Tulisan abu-abu muda yang dulu kamu pilih supaya terlihat bersih lenyap di bawah matahari. Di sebuah rumah, foto bukti terima menghilang, dan kamu harus meminta penerimanya berpose sekali lagi.',
          'Menjelang siang, kamu mungkin mendapati dirimu mencari pulpen.',
          'Yang berubah sesudahnya terutama kosakatamu. Selama ini sinyal lemah, memori sempit, dan silau disebut “kasus khusus” di tiket. Di lereng, ketiganya adalah hari kerja biasa.') +
        vs('Siapa yang sebenarnya khusus?', 'Mejamu', 'Tempat aplikasi hidup',
          ['Wi-Fi yang stabil', 'Sinyal datang dan pergi'],
          ['Layar lebar, ruang teduh', 'Layar kecil di bawah matahari'],
          ['Colokan di dekat tangan', 'Baterai untuk seharian'],
          ['Tetikus yang presisi', 'Ibu jari yang berkeringat']) +
        p('Kosakata itu berpengaruh pada pekerjaan. Tiket berlabel “khusus” turun ke bawah daftar, sedangkan “dialami setiap kurir, setiap hari” naik ke atas. Kejadiannya sama persis. Yang berganti hanya tempat berdiri orang yang menuliskannya.') },
      { id: 'pulang', title: 'Membawa lereng ke meja', body:
        p('Kamu tidak bisa naik motor setiap kali mengubah kode. Maka keadaan buruknya yang dibawa pulang: jaringan diperlambat, sambungan diputus di tengah pengiriman, halaman dibuang begitu ditinggalkan. Kegagalan yang tadinya “kadang-kadang” sekarang muncul setiap kali diminta. Baru setelah itu perbaikanmu bisa dibuktikan.',
          'Perbaikannya juga menagih harga. Data yang disimpan di HP bisa basi, sehingga layar perlu menyebut kapan terakhir diperbarui. Lokasi yang hanya diminta saat kurir tiba membuat baterai awet, dan membuat peta di kantor berhenti bergerak. Bagian operasional berhak keberatan, dan percakapan dengan mereka termasuk bagian dari pekerjaan.',
          'Terakhir, pelajaran itu disimpan dalam bentuk yang bisa dipegang: beberapa HP di rak, ditambah kertas berisi keadaan yang harus dicoba. Isinya berasal dari dua pertanyaan kepada pengguna. Pakai HP apa, dan sedang di mana saat membukanya?') +
        p('Jumlah HP-nya tidak perlu banyak. Satu yang paling umum, satu yang paling lemah di antara yang masih dipakai, dan satu yang layarnya paling kecil sudah menceritakan banyak hal. Yang membuatnya berguna adalah alasan di balik setiap pilihan, dan kebiasaan untuk benar-benar mengambilnya sebelum rilis.') },
      { id: 'mulai', title: 'Mulai dari mana', body:
        p('Kamu tidak wajib menempuh seluruh jalan. Cari kalimat yang paling sering terdengar di timmu.') +
        table(['Kalau yang terdengar...', 'Mulai dari gagasan'],
          ['“Di sini cepat kok”', '1. Lambat di sinyal lemah'],
          ['“Itu salah internetnya”', '2. Jawaban yang terlalu cepat'],
          ['“Tidak ada yang melapor”', '3. Memori, layar, baterai'],
          ['“Itu kasus khusus”', '4. Sehari dengan HP termurah'],
          ['“Kadang muncul, kadang tidak”', '5. Keadaan buruk yang disengaja'],
          ['“Mau diuji pakai HP apa?”', '6. Perangkat yang mewakili']) +
        p('Satu batas perlu disebut dari awal. Aplikasi yang hanya dibuka staf kantor lewat laptop seragam tidak membutuhkan semua ini, begitu juga contoh kasar yang umurnya seminggu. Waktumu lebih berguna di tempat lain.',
          'Tetapi kalau ada orang yang memakai buatanmu sambil berdiri di pinggir jalan, ada satu cara untuk memahaminya yang belum tergantikan oleh alat apa pun. Simpan laptopmu sebentar. Pergilah berdiri di sana juga.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w16-38-satu-halaman-sebelum-keluar-kantor',
    title: 'Satu Halaman untuk Dibawa Keluar Kantor',
    excerpt: 'Ringkasan perjalanan dari meja ke lereng: enam gagasan, kalimat siap pakai, dan daftar periksa untuk menguji aplikasi di keadaan yang benar-benar dialami orang.',
    tags: ['Ringkasan', 'Pengujian'],
    lead: 'Halaman ini cukup pendek untuk dibaca di tempat parkir. Bawa bersama satu HP yang lebih lemah daripada milikmu, lalu buka aplikasimu di sana.',
    sections: [
      { id: 'jejak', title: 'Jejak satu daftar paket', body:
        p('Awalnya terdengar seperti urusan sinyal. Kurir di lereng tidak bisa membuka daftar alamat, dan menyalinnya ke tangan. Setelah ditelusuri, alamat yang ringan ternyata menunggu foto yang berat. Setelah ditanya, muncul foto yang hilang, tombol yang tertutup, dan baterai yang habis sebelum sore.') +
        fig('Cara pandangnya bergeser empat kali', 'Kotak yang disorot adalah saat kamu berhenti menebak dari meja.',
          row(node('Dugaan', 'sinyalnya jelek'), arr(), node('Ditimbang', 'fotonya terlalu berat'), arr(), node('Dijalani', 'sehari di lapangan', true), arr(), node('Dipanggil', 'gagal di meja, lalu diperbaiki'))) +
        p('Sinyal di lereng tetap lemah sampai akhir. Yang berubah adalah apa yang diminta aplikasi dari sinyal itu.') +
        p('Perhatikan juga urutannya. Menimbang halaman hanya butuh beberapa menit dan bisa dilakukan dari kursi. Pergi ke lapangan butuh sehari. Mulailah dari yang murah, tetapi jangan berhenti di sana, karena tiga masalah terakhir baru muncul setelah ada yang bertanya dan ikut berjalan.') },
      { id: 'enam', title: 'Enam gagasan dalam enam baris', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Sinyal lemah', 'Ukur sampai informasi pertama yang berguna muncul.', '“Berapa detik sampai alamatnya terbaca?”'],
          ['Kambing hitam', 'Penyebab di luar kendali jarang menjadi satu-satunya.', '“Bagian mana yang masih di tangan kita?”'],
          ['Memori, layar, baterai', 'Orang mengakali masalah tanpa melaporkannya.', '“Ada langkah yang selalu Anda ulang?”'],
          ['HP termurah', 'Label “khusus” perlu alamat.', '“Khusus bagi siapa?”'],
          ['Buruk dengan sengaja', 'Gagal dulu setiap kali, baru perbaiki.', '“Bagaimana cara memunculkannya?”'],
          ['Perangkat wakil', 'Setiap HP membawa satu pertanyaan.', '“HP ini mewakili siapa?”']) +
        p('Kalau hanya sempat mengingat satu baris, ingatlah pertanyaan di kolom terakhir pada gagasan keempat. “Khusus bagi siapa?” bisa diajukan di rapat mana pun, tanpa alat dan tanpa persiapan, dan sering cukup untuk membuka lima gagasan lainnya.') },
      { id: 'periksa', title: 'Daftar periksa', body:
        p('Pakai untuk layar yang dibuka orang di luar ruangan atau lewat HP mereka sendiri. Untuk alat internal di jaringan kantor, bagian pertama saja sudah cukup.') +
        checks('Untuk hampir semua aplikasi',
          'Informasi yang paling dibutuhkan tampil sebelum gambar.',
          'Ukuran gambar mengikuti ukuran tampilnya.',
          'Isian tidak hilang saat pengiriman gagal.',
          'Pesan gagal menyebut apa yang terjadi dan langkah berikutnya.') +
        checks('Untuk yang dipakai di lapangan',
          'Pekerjaan tersimpan sebelum orang berpindah ke kamera atau peta.',
          'Kiriman ulang tidak menjadi data ganda.',
          'Layar menyebut kapan data terakhir diperbarui dan apa yang belum terkirim.',
          'Teks terbaca di bawah matahari, tombol utama terlihat saat papan ketik terbuka.',
          'Pihak yang kehilangan sesuatu karena perbaikan sudah diajak bicara.') },
      { id: 'posisi', title: 'Di mana kamu sekarang?', body:
        p('Jawab satu pertanyaan ini: kapan terakhir kali kamu memakai aplikasimu sendiri dalam keadaan yang tidak nyaman?') +
        ul(`${b('Belum pernah.')} Mulailah dari tempat parkir bawah tanah dan satu halaman yang paling sering dibuka orang.`,
          `${b('Pernah, dan kamu sudah lupa hasilnya.')} Ulangi sambil menulis satu kata setiap kali kesal. Ingatan tentang rasa jengkel cepat sekali memudar.`,
          `${b('Sering, tetapi masalahnya kembali terus.')} Kemungkinan kegagalannya belum bisa kamu munculkan sesuka hati. Kerjakan bagian itu sebelum menulis perbaikan lain.`,
          `${b('Rutin, dengan perangkat yang jelas alasannya.')} Tinjau raknya. Penggunamu mungkin sudah berganti HP.`) },
      { id: 'pesan', title: 'Pesan yang bisa dikirim hari ini', body:
        quote('“Halo [nama], saya sedang memperbaiki aplikasi yang Anda pakai. Boleh tahu HP apa yang dipakai untuk membukanya, dan biasanya sedang di mana? Kalau ada langkah yang selalu harus diulang, ceritakan juga ya.”') +
        p('Kalimat terakhir sengaja ditambahkan. Di sanalah orang biasanya menyebut hal yang tidak pernah mereka anggap sebagai masalah. Balas setiap jawaban, walau hanya untuk mengatakan bahwa kamu sudah mencatatnya.') },
      { id: 'langkah', title: 'Satu langkah, satu tempat', body:
        p('Jangan mencoba memperbaiki semuanya dari daftar di atas. Pilih satu tugas penggunamu, satu HP yang setara dengan milik mereka, dan satu tempat yang tidak nyaman. Kerjakan dari awal sampai selesai. Tulis waktunya dan titik ketika kamu ingin menyerah.',
          'Catatan itu akan memberitahumu apa yang harus dikerjakan besok pagi. Kalau ternyata lancar, simpan juga angkanya. Aplikasi cenderung bertambah berat pelan-pelan, dan angka hari ini akan menjadi pembanding yang adil.',
          'Setelah itu kembalilah ke mejamu yang teduh. Tidak ada yang salah dengan meja itu. Cukup ingat bahwa hampir tidak ada penggunamu yang duduk di sana.') },
    ],
  },
];
