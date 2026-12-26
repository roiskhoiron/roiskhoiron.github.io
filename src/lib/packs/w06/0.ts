import { p, ul, ol, b, table, story, vs, checks, chat, iceberg, receipt, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w06-prolog-sepuluh-baris-seharian',
    title: 'Sibuk Seharian, Kodenya Sepuluh Baris',
    excerpt: 'Kamu tidak berhenti bergerak sejak pagi, tetapi layarnya nyaris kosong. Prolog tentang pekerjaan yang tidak meninggalkan jejak, dan cara membuatnya terlihat.',
    tags: ['Kebiasaan kerja', 'Perencanaan'],
    lead: 'Ada kelelahan yang datang bersama bukti: fitur jadi, daftar tercoret, orang bertepuk tangan. Ada juga kelelahan yang datang sendirian. Tulisan ini tentang yang kedua.',
    sections: [
      { id: 'sore', title: 'Pukul enam sore', body:
        p('Kamu bekerja di tim aplikasi pengiriman barang. Pukul enam sore, sebelum menutup editor, kamu melihat hasil hari itu. Sepuluh baris bertambah, tiga hilang. Kamu menggulir ke atas, memastikan tidak ada yang terlewat. Memang cuma itu.',
          'Padahal punggungmu pegal. Teh dari pagi masih setengah dan sudah dingin. Seingatmu, kamu tidak sempat duduk tenang sejak pukul sembilan.',
          'Besok pagi ada rapat singkat. Setiap orang akan menyebut apa yang dikerjakan kemarin. Kamu mencoba menyusun kalimatnya dan berhenti setelah satu: “Kemarin aku memperbaiki ongkos kirim.” Lalu apa lagi? Ada yang datang bertanya. Ada yang kamu tunggu. Ada jendela yang berpindah-pindah. Begitu dicari bentuknya, semua menguap.',
          'Dari sore yang ganjil itu, kita berjalan melewati enam gagasan.') +
        story('Peta perjalanan', 'Mulai dari rasa bersalah, berakhir di rencana yang lebih masuk akal.',
          { at: '1', title: 'Timbangan yang salah', text: 'Sepuluh baris hanya mengukur satu jenis kerja.' },
          { at: '2', title: 'Tuduhan pada diri sendiri', text: '“Aku pasti kurang fokus.” Lalu lembur.', tag: 'salah obat', mood: 'down' },
          { at: '3', title: 'Antrean yang tak tampak', text: 'Rapat, izin, dan jawaban yang ditunggu.', mood: 'down' },
          { at: '4', title: 'Lima hari catatan', text: 'Dugaan diganti dengan angka kasar.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Diberi tempat', text: 'Rencananya mengecil dan mulai bisa dipercaya.', mood: 'up' },
          { at: '6', title: 'Diceritakan', text: 'Satu kalimat yang menyebut akibat.', mood: 'up' }) },
      { id: 'timbangan', title: 'Timbangan yang hanya mengenal satu barang', body:
        p('Jumlah baris mengukur seberapa banyak yang diketik. Ia diam tentang seberapa sulit, seberapa penting, dan berapa masalah yang dicegah. Menemukan satu baris yang salah bisa memakan sehari penuh. Menghapus dua ratus baris yang tidak terpakai bisa membuat aplikasi lebih sehat, sambil membuat angkamu tampak minus.') +
        iceberg('Hari yang sepuluh baris itu', 'Bagian bawahnya bekerja sepanjang hari tanpa pernah punya kolom untuk ditulis.', 'Ongkos kirim diperbaiki, 10 baris',
          'Menyiapkan laptop anak magang', 'Mencari sebab label gudang tidak tercetak', 'Memeriksa kode rekan', 'Mengurus izin data tarif', 'Menunggu jawaban soal kolom berat') +
        p('Lelahmu mungkin benar. Yang meleset adalah alat ukurnya. Sebelum menilai sebuah hari, coba tanyakan: apa yang sekarang lebih baik daripada tadi pagi? Jawabannya sering jauh lebih panjang daripada sepuluh baris.') },
      { id: 'tuduhan', title: '“Aku pasti kurang fokus”', body:
        p('Tanpa penjelasan lain, pikiran akan memilih yang paling dekat: salahmu sendiri. Dugaan ini mudah dipercaya karena tidak meminta bukti, dan obatnya langsung terbayang. Pasang pengatur waktu. Matikan notifikasi. Datang lebih pagi, pulang lebih malam.',
          'Besoknya notifikasi memang sunyi. Orang-orang pun datang langsung ke mejamu, karena hanya kamu yang tahu cara membetulkan printer label. Malamnya kamu membawa pulang laptop supaya punya bahan cerita di rapat. Beberapa malam kemudian, dalam keadaan mengantuk, kamu salah menghapus satu baris konfigurasi. Membereskannya memakan setengah hari berikutnya.',
          'Obat yang salah tidak netral. Ia menambah masalah baru di atas masalah lama. Fokusmu barangkali tidak kurang. Ia sudah habis dipakai, dan kamu belum tahu dipakai untuk apa.') },
      { id: 'antrean', title: 'Satu jam mengetik, satu hari kerja', body:
        p('Ambil satu tugas dari minggu itu: membetulkan tarif paket besar. Kodenya kamu perkirakan satu jam, dan perkiraan itu tepat.') +
        receipt('Tagihan lengkap untuk satu tugas', 'Angka contoh. Sebagian waktu tunggu diisi pekerjaan lain, tetapi tugasnya tetap baru selesai sore.', 'dari jam 9 sampai jam 5',
          ['Menunggu izin data', '5 jam'], ['Bertanya: kolom berat yang mana?', '2 jam'], ['Menulis kode dan menguji', '1 jam']) +
        p('Selama menunggu, kamu memeriksa kode rekan dan menemukan kesalahan yang akan membuat paket antarpulau terhitung gratis. Di papan tugas, fitur itu tercatat atas nama rekanmu. Temuanmu tidak tercatat di mana pun.',
          'Semua itu bagian dari pekerjaan. Tanpa izin, tanpa jawaban, dan tanpa pemeriksaan, kodenya tidak akan benar. Kita hanya terbiasa menaksir bagian mengetiknya, lalu heran ketika seharian terpakai.') },
      { id: 'catatan', title: 'Lima hari dengan kertas', body:
        p('Jadi berhentilah menebak. Taruh kertas di samping keyboard. Setiap pindah kegiatan, tulis jam dan dua kata. Pada hari Jumat, jumlahkan.',
          'Dalam contoh ini hasilnya empat puluh jam: tiga belas menulis kode, delapan rapat, enam memeriksa kode, lima menunggu, lima membantu rekan, tiga menyiapkan alat. Lubang besar bertuliskan “melamun” yang kamu takutkan tidak ada.',
          'Namun catatan itu tidak hanya membela. Dari lima jam menunggu, tiga di antaranya terjadi karena izin baru diminta setelah tugasnya dimulai. Itu bisa kamu ubah besok pagi, tanpa persetujuan siapa pun.',
          'Perhatikan apa yang berubah. “Aku sibuk terus” hanya bisa ditanggapi dengan simpati. “Lima jam habis menunggu izin” bisa dibicarakan, dirundingkan, bahkan dihilangkan. Kertas yang sama tetap milikmu, dan kamu yang memilih bagian mana yang dibagikan.') },
      { id: 'tempat', title: 'Rencana mengecil, janjinya menguat', body:
        p('Tabel itu kemudian kamu bawa ke pemimpin tim, lengkap dengan pembelaan yang sudah disiapkan semalam. Pembelaannya tidak terpakai.') +
        chat('Pertanyaan yang tidak disiapkan jawabannya', 'Masalahnya berpindah dari satu orang ke cara tim menyusun rencana.',
          { who: 'Pemimpin tim', text: 'Kalau begini, kenapa kita selalu merencanakan 40 jam kode per orang?' },
          { who: 'Kamu', text: 'Mungkin karena belum pernah ada yang menghitung.', me: true }) +
        p('Tiga hal berubah setelahnya. Memeriksa kode ditulis sebagai tugas dengan nama pemeriksanya. Tiket yang bergantung pada tim lain mendapat baris “butuh dari siapa”, dan permintaannya dikirim sehari lebih awal. Satu orang bergiliran menerima pertanyaan supaya yang lain tidak terpotong.') +
        vs('Harga dan hasilnya', 'Rencana lama', 'Rencana baru',
          ['12 tiket dijanjikan', '8 tiket dijanjikan'], ['8 selesai', 'Sekitar 8 selesai'], ['4 digeser diam-diam', '4 diumumkan tidak ikut'], ['Semua orang terpotong', 'Satu orang menjaga pintu']) +
        p('Pihak bisnis bisa kecewa melihat angka delapan, dan orang yang mendapat giliran bisa merasa harinya kosong. Dua keberatan itu wajar. Yang tidak perlu dilakukan adalah membuatkan tiket untuk setiap urusan dua menit. Beri tempat pada yang besar dan berulang, lalu sisakan ruang untuk selebihnya.') },
      { id: 'cerita', title: 'Kembali ke rapat pagi', body:
        p('Sekarang giliranmu bicara. Kemarin kamu lagi-lagi tidak banyak menulis kode. Kali ini kalimatnya lain: “Aku memeriksa kode rekan dan menemukan ongkos antarpulau jadi nol, sudah dibetulkan. Izin data tarif keluar, jadi hari ini lanjut ke kodenya.”',
          'Panjangnya hampir sama dengan gumaman yang biasa. Isinya memberi tahu apa yang dicegah dan apa yang sekarang bisa bergerak. Orang tidak bisa menghargai sesuatu yang tidak mereka ketahui, jadi menyebutkannya adalah bentuk kerja sama.',
          'Setelah polanya terlihat, berhentilah mencatat. Lima hari cukup. Catatan yang diteruskan tanpa batas akan menjadi pekerjaan tak terlihat berikutnya, dan catatan yang dipakai membandingkan orang akan berhenti jujur.') },
      { id: 'pintu', title: 'Masuk dari pintu yang mana?', body:
        p('Enam gagasan ini masing-masing punya pembahasan sendiri. Kamu tidak harus membacanya berurutan. Pilih yang paling mirip dengan keadaanmu.') +
        table(['Kalau kamu sering...', 'Mulai dari gagasan'],
          ['Lelah tanpa tahu menghasilkan apa', '1. Timbangan yang salah'],
          ['Lembur karena malu', '2. Tuduhan pada diri sendiri'],
          ['Tertahan izin dan jawaban', '3. Antrean yang tak tampak'],
          ['Tidak tahu ke mana minggumu pergi', '4. Lima hari catatan'],
          ['Melihat rencana selalu meleset', '5. Diberi tempat'],
          ['Bergumam saat giliran bicara', '6. Diceritakan']) +
        p('Kalau rencanamu biasanya selesai dan kamu pulang dengan tenang, kamu boleh membaca sekadar untuk memahami rekan di sebelahmu. Mungkin sore ini ia sedang menatap sepuluh baris di layarnya, dan mengira hanya itulah yang ia kerjakan.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w06-38-satu-halaman-hari-tanpa-jejak',
    title: 'Satu Halaman untuk Hari yang Terasa Tanpa Hasil',
    excerpt: 'Ringkasan enam gagasan tentang pekerjaan yang tidak terlihat, dengan kalimat siap pakai, daftar periksa pribadi dan tim, serta satu langkah untuk mulai.',
    tags: ['Ringkasan', 'Kebiasaan kerja'],
    lead: 'Buka halaman ini ketika kamu menutup laptop dengan badan pegal dan pertanyaan “tadi aku ngapain saja?”. Membacanya lebih cepat daripada menyalahkan diri sendiri.',
    sections: [
      { id: 'inti', title: 'Yang terjadi, dalam satu baris', body:
        fig('Jalan keluar dari hari yang menguap', 'Kotak yang disorot memutus kebiasaan langsung menghukum diri.',
          row(node('Merasa kosong', 'Sepuluh baris seharian'), arr(), node('Periksa dulu', 'Ke mana jamnya pergi?', true), arr(), node('Beri tempat', 'Satu hal masuk rencana'), arr(), node('Ceritakan', 'Sebut akibatnya'))) +
        p('Kebanyakan orang melompat dari kotak pertama ke lembur. Tiga kotak lainnya lebih murah, dan hasilnya bertahan lebih lama.') },
      { id: 'enam', title: 'Enam gagasan dan kalimatnya', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Alat ukur', 'Baris kode mengukur satu jenis kerja saja.', '“Apa yang lebih baik daripada tadi pagi?”'],
          ['Tuduhan', 'Kurang fokus adalah dugaan. Uji dulu.', '“Tadi terpotong oleh siapa, dan untuk apa?”'],
          ['Antrean', 'Menunggu bisa dimulai lebih awal.', '“Aku butuh datanya besok siang, untuk menguji tarif.”'],
          ['Catatan', 'Lima hari, kasar, milikmu sendiri.', '“Sekitar lima jam habis menunggu izin.”'],
          ['Rencana', 'Yang besar dan berulang perlu tempat.', '“Yang selesai biasanya delapan. Kita rencanakan delapan.”'],
          ['Cerita', 'Kegiatan lewat, akibat diingat.', '“Aksesnya keluar, jadi hari ini bisa mulai.”']) },
      { id: 'periksa', title: 'Daftar periksa', body:
        p('Bagian pertama untuk dirimu. Bagian kedua dibaca bersama tim, sebaiknya saat menyusun rencana.') +
        checks('Untuk harimu sendiri',
          'Aku menulis yang selesai, yang bergerak, dan siapa yang kubantu atau kutunggu.',
          'Permintaan izin dan data untuk besok sudah terkirim sore ini.',
          'Aku tahu penyebab terbesar pekerjaanku terpotong.',
          'Aku tidak lembur hanya supaya punya bahan cerita.',
          'Satu hal tak terlihat akan kusebut di rapat berikutnya.') +
        checks('Untuk rencana tim',
          'Pemeriksaan kode punya nama dan waktu.',
          'Tiket yang bergantung pada pihak lain menyebut siapa.',
          'Ada penerima pertanyaan, dan beban kodenya dikurangi.',
          'Jumlah tiket mendekati yang biasanya selesai.',
          'Ada ruang kosong untuk hal yang tidak terduga.',
          'Catatan waktu pribadi tidak dipakai membandingkan orang.') },
      { id: 'ukur', title: 'Kamu sedang di mana?', body:
        ul(`${b('Kamu masih sering merasa bersalah di sore hari.')} Mulai dari tiga kalimat sebelum pulang. Jangan mengubah hal lain dulu. Setelah beberapa hari, rasa itu biasanya sudah punya isi yang bisa dibaca.`,
          `${b('Kamu tahu ke mana waktunya pergi, tetapi tidak ada yang berubah.')} Pilih satu kelompok terbesar yang berulang. Bawa satu angka itu ke pemimpin tim, bersama jumlah tiket yang direncanakan dan yang selesai.`,
          `${b('Rencana sudah lebih masuk akal, tetapi orang luar kecewa.')} Umumkan yang tidak ikut lebih awal, dan tawarkan untuk menukar. Kekecewaan di depan lebih ringan daripada kejutan di belakang.`,
          `${b('Semuanya berjalan cukup baik.')} Alihkan perhatian ke orang lain. Siapa di timmu yang bekerja paling banyak di bawah permukaan?`) },
      { id: 'batas', title: 'Rambu supaya tidak berlebihan', body:
        p('Semua alat di sini punya titik di mana ia berubah menjadi beban. Catatan waktu berhenti setelah polanya jelas. Papan tugas tidak perlu menampung pertanyaan dua menit. Laporan pagi cukup setengah menit. Kalau salah satunya mulai terasa seperti pekerjaan baru, kurangi.',
          'Ingat juga bahwa terkadang diagnosis yang tidak enak itu benar. Ada minggu ketika kamu memang teralihkan oleh hal yang kamu pilih sendiri. Catatan akan menunjukkannya, dan kamu bisa membenahinya tanpa drama. Memeriksa dulu berguna untuk kedua kemungkinan.') },
      { id: 'langkah', title: 'Satu langkah, sore ini', body:
        ol('Tulis tiga hal yang kamu kerjakan hari ini dan tidak meninggalkan jejak di kode.',
          'Lingkari yang paling berarti bagi orang lain.',
          'Sebut besok pagi, dengan kata “jadi” di tengahnya.') +
        p('Hanya itu. Kalau besok terasa pas, ulangi lusa. Kalau tiga hal itu sulit ditemukan karena harimu benar-benar tenang dan terarah, nikmatilah. Hari semacam itu juga layak dicatat, sekali-sekali, supaya kamu ingat apa yang membuatnya mungkin.') },
    ],
  },
];
