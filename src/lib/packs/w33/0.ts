import { p, ul, ol, b, table, vs, checks, story, chat, fig, node, arr, row, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w33-prolog-menjelaskan-utang-teknis',
    title: 'Menjelaskan Utang Teknis kepada Orang yang Memegang Jadwal',
    excerpt: 'Dua pekan merapikan kode, dua belas halaman presentasi, lalu satu lembar kertas yang akhirnya disetujui. Prolog tentang meminta waktu dengan alasan yang terdengar.',
    tags: ['Utang teknis', 'Komunikasi'],
    lead: 'Kamu tahu bagian mana dari aplikasi yang paling rapuh. Orang yang menentukan jadwal tahu keluhan mana yang paling sering datang. Sayangnya kalian belum pernah membandingkan catatan.',
    sections: [
      { id: 'mana', title: 'Pertanyaan di depan proyektor', body:
        p('Bayangkan kamu merawat aplikasi sebuah distributor obat. Apotek memesan lewat aplikasi, gudang menyiapkan, kurir mengantar. Di rapat dua mingguan, layar menampilkan daftar kerjamu, dan sebagian besar barisnya mirip: “refactor modul stok”, “refactor modul stok lanjutan”, “rapikan stok”.') +
        chat('Rapat dua mingguan', 'Semua jawabanmu jujur, dan semuanya merugikanmu.',
          { who: 'Operasional', text: 'Fitur barunya mana?' },
          { who: 'Kamu', text: 'Belum ada. Kami sedang merapikan yang lama.', me: true },
          { who: 'Operasional', text: 'Yang lama rusak?' },
          { who: 'Kamu', text: 'Tidak. Tapi kodenya berantakan.', me: true },
          { who: 'Operasional', text: 'Bulan depan apotek minta pesan ulang otomatis. Yang stok tolong dihentikan dulu.' }) +
        p('Sepertiga pekerjaanmu menggantung di sebuah branch. Kamu pulang dengan keyakinan bahwa atasanmu tidak mengerti teknologi. Tulisan ini berjalan dari keyakinan itu sampai ke selembar kertas yang disetujui dalam sepuluh menit. Di sepanjang jalan ada enam gagasan, dan masing-masing punya artikel lanjutan.') +
        story('Peta perjalanan', 'Enam gagasan dari satu permintaan yang ditolak.',
          { at: '1', title: '“Fitur barunya mana?”', text: 'Pekerjaan yang tidak terlihat perlu diceritakan.', mood: 'down' },
          { at: '2', title: 'Dua belas halaman', text: 'Lengkap, benar, dan tidak menjawab.', tag: 'gagal lagi', mood: 'down' },
          { at: '3', title: 'Telepon di ruang sebelah', text: 'Mereka mengeluhkan hal yang sama dengan nama lain.', tag: 'titik balik' },
          { at: '4', title: 'Dari istilah ke risiko', text: 'Kejadian yang bisa dihitung menggantikan kata sifat.', mood: 'up' },
          { at: '5', title: 'Tiga pilihan', text: 'Setiap jalan punya harga, termasuk membiarkan.', mood: 'up' },
          { at: '6', title: 'Satu lembar', text: 'Lima baris yang bisa dipakai lagi.', mood: 'up' }) },
      { id: 'tersembunyi', title: 'Pekerjaan yang makin baik makin tak kelihatan', body:
        p('Fitur baru bisa ditunjuk dengan jari. Risiko yang berkurang tidak menampakkan diri, kecuali ada yang menunjukkannya. Maka “fitur barunya mana?” sering kali hanya pertanyaan wajar dari orang yang harus menjelaskan pemakaian waktu tim kepada atasannya lagi.',
          'Baris “refactor modul stok” jelas bagi penulisnya. Bagi pembacanya, baris itu berbunyi: dua pekan lewat, tidak ada yang bisa dilihat. Laporan yang menolong menyebut apa yang berhenti salah, apa yang menjadi mungkin, atau apa yang tidak perlu dikhawatirkan lagi.') +
        p('Ada percakapan yang seharusnya terjadi lebih awal pula. Pekerjaan sebesar itu dimulai tanpa memberi tahu alasan, lamanya, dan apa yang ikut mundur. Orang yang baru mengetahuinya setelah dua pekan wajar merasa waktunya dipakai diam-diam, sebagus apa pun niat di baliknya.') },
      { id: 'halaman', title: 'Penjelasan yang lebih lengkap, hasil yang sama', body:
        p('Kamu menyimpulkan bahwa mereka belum paham, lalu menyiapkan dua belas halaman. Diagram panah, istilah coupling dan race condition, kode merah di samping kode hijau. Kepala operasional mendengarkan sampai habis, bahkan mencatat. Lalu ia bertanya, “Kalau ini ditunda sampai tahun depan, apa yang terjadi?”',
          'Tidak satu halaman pun menjawabnya. Kamu berkata, “Makin susah dirawat.” Susah untuk siapa? “Untuk kami.” Pada saat itu permintaanmu terdengar seperti meminta tiga pekan demi kenyamanan sendiri.',
          'Pelajarannya pahit dan berguna. Orang di seberang meja sudah percaya bahwa urusannya rumit. Yang ia tunggu adalah akibatnya, dan pada siapa akibat itu jatuh.') },
      { id: 'telepon', title: 'Yang terdengar dari ruang sebelah', body:
        p('Suatu pagi kamu duduk menunggu di ruang operasional dan mendengar sebuah telepon. Sebuah apotek marah karena obat yang tercatat ada ternyata sudah terpakai pesanan lain. Ini yang ketiga bulan itu. Orang gudang sudah berkali-kali ditegur, dan mereka bersumpah sudah mencatat dengan benar.',
          'Mereka memang benar. Ketika dua apotek memesan barang yang sama hampir bersamaan, kedua pesanan membaca sisa stok yang sama, dan keduanya dijanjikan kotak yang sama. Penjelasannya ada di halaman tujuh presentasimu, di bawah judul yang tidak dikenali siapa pun.') +
        iceberg('Satu telepon marah', 'Yang di atas air dilihat bagian operasional setiap pekan. Yang di bawahnya hanya kamu yang bisa melihat.', '“Obatnya tercatat ada, raknya kosong”',
          'Dua pesanan membaca sisa stok yang sama', 'Aplikasi menjanjikan satu kotak dua kali', 'Catatan stok tampak wajar', 'Orang gudang menanggung tegurannya') +
        p('Di titik ini arah ceritanya berbalik. Kamu selama ini berusaha membuat mereka peduli pada masalahmu. Ternyata mereka sudah lama menanggungnya, dengan bahasa yang berbeda.') +
        p('Karena itu, sebelum menjelaskan utang teknis, duduklah sebentar di ruangan orang yang menanggung akibatnya. Dengarkan keluhan dan perhatikan siasat yang mereka pakai. Sesudahnya, cocokkan jam kejadiannya dengan catatan aplikasi. Dugaan yang belum diperiksa tetap dugaan, walaupun datang dari orang yang mengerti kodenya.') },
      { id: 'risiko', title: 'Kalimat yang bisa diperiksa', body:
        p('Kamu menghapus dua belas halaman itu dan membuka catatan keluhan. Setelah dicocokkan dengan catatan pesanan, muncul gambaran: tujuh kali dalam tiga bulan stok dijanjikan dua kali, lima di antaranya Senin pagi. Angka ini contoh, dan milikmu harus berasal dari catatanmu sendiri.') +
        vs('Terjemahan untuk ruang rapat', 'Bahasa kode', 'Bahasa kejadian',
          ['Refactor modul stok', 'Menghentikan stok dijanjikan ke dua apotek'],
          ['Race condition', 'Dua pesanan yang masuk bersamaan'],
          ['Kode rapuh', 'Perubahan bisa salah hitung, dan kita tahu dari telepon']) +
        p('Kamu juga menulis satu kalimat yang melemahkan posisimu: sebagian besar pesanan tetap berjalan benar. Gambaran yang utuh lebih dipercaya daripada peringatan yang dibesarkan.',
          'Lalu kamu membaca rencana pesan ulang otomatis, dan berhenti. Fitur itu mengirim banyak pesanan pada jam yang sama setiap pagi, persis keadaan yang membuat stok salah janji. Fitur yang paling ditunggu akan memperparah masalah yang paling dikeluhkan.') },
      { id: 'pilihan', title: 'Selembar kertas, tiga jalan', body:
        table(['Pilihan', 'Biaya', 'Akibatnya'],
          ['A. Biarkan', 'Tidak ada sekarang', 'Salah janji kemungkinan bertambah'],
          ['B. Kunci di titik pemesanan', '4 hari', 'Salah janji berhenti, kode lain tetap kusut'],
          ['C. Benahi seluruh modul', '3 pekan', 'Semua tertata, pesan ulang mundur sebulan']) +
        p('“Kamu sarankan yang mana?” Hatimu ada di C, karena dua pekan pekerjaanmu hanya terpakai di sana. Kamu menjawab B. Pertanyaan berikutnya cuma soal tanggal ketujuh kejadian itu, dan kamu membawanya. Keputusan keluar dalam sepuluh menit.',
          'Ada harga yang ditelan. Sebagian besar isi branch itu tidak terpakai, kode yang kusut tinggal lebih lama, dan pemesanan pada jam sibuk menjadi sedikit lebih lambat karena pesanan dilayani bergiliran. Semua itu kamu laporkan apa adanya. Sebagai gantinya, telepon marah berhenti, dan orang gudang mendapat permintaan maaf yang sudah lama menjadi hak mereka.') +
        p('Bentuk pertanyaannya ikut menolong. “Boleh minta tiga pekan?” hanya menyediakan “ya” atau “tidak”, dan “tidak” selalu lebih mudah. Dengan tiga jalan di atas kertas, orang mulai membandingkan. Pilihan membiarkan, yang tadinya diambil tanpa disadari, sekarang terlihat harganya.') },
      { id: 'lembar', title: 'Supaya terjadi lagi tanpa kebetulan', body:
        p('Yang berhasil sekali perlu dijadikan kebiasaan. Bentuknya lima baris yang diisi sebelum meminta rapat:') +
        ol('Apa yang dialami pengguna atau rekan kerja hari ini?', 'Seberapa sering, dan dari mana kita tahu?', b('Kalau ditunda, apa yang terjadi?'), 'Pilihannya apa saja, termasuk membiarkan, dan berapa biayanya?', 'Mana yang disarankan?') +
        p('Baris yang kosong juga berbicara. Kalau kamu tidak bisa menyebut siapa yang mengalami sesuatu, mungkin pembenahan itu memang untuk kenyamananmu. Itu alasan yang boleh, asal disebut dengan jujur. Perapian kecil di tengah tiket tidak memerlukan lembar apa pun. Kerjakan saja, dan jaga ukurannya.') },
      { id: 'mulai', title: 'Mulai dari mana', body:
        table(['Kalau kamu sering...', 'Mulai dari gagasan'],
          ['Tidak punya apa-apa untuk ditunjukkan di rapat', '1. “Fitur barunya mana?”'],
          ['Menjelaskan panjang dan tetap ditolak', '2. Dua belas halaman'],
          ['Merasa hanya tim teknis yang peduli', '3. Telepon di ruang sebelah'],
          ['Disangka membesar-besarkan', '4. Dari istilah ke risiko'],
          ['Hanya mendapat jawaban “nanti dulu”', '5. Tiga pilihan'],
          ['Datang ke rapat tanpa persiapan', '6. Satu lembar']) +
        p('Kamu tidak perlu pandai bicara untuk semua ini. Yang diperlukan adalah kesediaan duduk sebentar di ruangan orang lain, mendengar apa yang mereka alami, lalu pulang dan mencari sebabnya. Sesudah itu, penjelasanmu akan mulai dari tempat yang sudah mereka kenal.') +
        p('Baca berurutan kalau waktumu longgar. Kalau rapatnya besok, langsung saja ke gagasan kelima dan keenam, lalu kembali ke yang lain sesudahnya.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w33-38-ringkasan-utang-teknis',
    title: 'Selembar Bekal Sebelum Membicarakan Utang Teknis',
    excerpt: 'Ringkasan enam gagasan, kalimat siap pakai, dan daftar periksa untuk meminta waktu membenahi kode, dari laporan kerja sampai kabar sesudah selesai.',
    tags: ['Ringkasan', 'Utang teknis'],
    lead: 'Buka halaman ini pada malam sebelum rapat, ketika kamu tergoda menambah satu diagram lagi.',
    sections: [
      { id: 'jejak', title: 'Apa yang sebenarnya berubah', body:
        p('Modul stok yang rapuh itu sama persis pada hari permintaannya ditolak dan pada hari permintaannya disetujui. Kodenya tidak menjadi lebih buruk, dan atasannya tidak mendadak belajar pemrograman. Yang berubah hanya bahan yang diletakkan di meja.') +
        fig('Dari keluhan teknis ke keputusan', 'Kotak yang disorot adalah langkah yang paling sering dilewati.',
          row(node('Kode rapuh', 'Yang kamu lihat'), arr(), node('Dengarkan', 'Siapa yang menanggungnya?', true), arr(), node('Hitung', 'Berapa kali, dari mana'), arr(), node('Pilihan', 'Dengan harga masing-masing'))) +
        p('Bahan itu tidak datang dari editor kode. Ia datang dari satu telepon yang kebetulan terdengar, catatan keluhan yang dibuka kembali, dan rencana fitur yang dibaca sampai habis. Kalau permintaanmu berikutnya terasa macet, tanyakan dulu tempat mana dari ketiganya yang belum kamu datangi.') },
      { id: 'enam', title: 'Enam gagasan dan kalimatnya', body:
        table(['Gagasan', 'Yang diingat', 'Kalimat siap pakai'],
          ['Pekerjaan tersembunyi', 'Sebut apa yang berhenti salah', '“Supaya [siapa] tidak lagi [kejadian].”'],
          ['Penjelasan panjang', 'Akibat di depan, diagram di lampiran', '“Kalau ditunda setahun, yang terjadi adalah [...]”'],
          ['Masalah mereka', 'Dengar keluhan sebelum menjelaskan', '“Kapan terakhir kali ini bikin repot?”'],
          ['Risiko', 'Kejadian, jumlah, sumber, ukuran wajar', '“[Berapa] kali dalam [rentang], dari catatan [sumber].”'],
          ['Pilihan', 'Membiarkan juga punya harga', '“Bisa dibiarkan, ditambal, atau dibenahi. Saranku [...]”'],
          ['Satu lembar', 'Baris kosong adalah informasi', '“Ini belum mendesak, saya simpan dulu.”']) +
        p('Kalimat terakhir mungkin yang paling jarang diucapkan, dan ia yang membuat lima kalimat lainnya dipercaya.') +
        p('Kamu tidak harus memakai keenamnya sekaligus. Untuk laporan rutin, baris pertama sudah memadai. Untuk obrolan di lorong, baris keempat sering cukup. Seluruh tabel baru diperlukan ketika kamu meminta sesuatu yang menggeser jadwal orang lain, karena mereka berhak melihat gambaran yang lengkap sebelum menjawab.') },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Sebelum rapat',
          'Aku bisa menyebut orang yang mengalami masalahnya.',
          'Aku punya jumlah, rentang waktu, dan sumbernya.',
          'Aku tahu apa yang terjadi kalau ini ditunda, atau mengaku belum tahu.',
          'Aku sudah membaca rencana fitur yang menyentuh bagian ini.',
          'Aku membawa pilihan membiarkan dan satu saran.',
          'Satu orang di luar tim sudah bisa menceritakannya ulang.') +
        checks('Sesudah keputusan',
          'Pilihan, tanggal, dan alasannya tertulis.',
          'Yang sengaja ditinggalkan juga tertulis.',
          'Orang yang pernah disalahkan karena bug ini sudah dikabari.',
          'Ada tanggal untuk menghitung ulang kejadiannya.') +
        p('Kalau ada kotak yang tidak bisa dicentang, bawa saja kekosongannya secara terbuka: “Saya belum tahu seberapa sering ini terjadi, dan hasil hitungannya siap hari Kamis.” Kekosongan yang diakui jarang menggagalkan pembicaraan. Kekosongan yang ditemukan orang lain sering melakukannya.') },
      { id: 'jangan', title: 'Pagar yang menjaga kepercayaan', body:
        ul('Jangan membesarkan risiko supaya disetujui. Cara itu hanya bekerja sekali.',
          'Jangan membuat pilihan umpan. Setiap pilihan harus bisa dipilih orang waras.',
          'Jangan mengajukan perapian lima menit. Kerjakan sambil menyelesaikan tiketnya.',
          'Jangan menawarkan hal yang tidak boleh ditawar, seperti keamanan data.') +
        p('Dan satu lagi yang sulit: terima ketika jawabannya masih “tidak” setelah semua ini dilakukan. Penolakan atas alasan yang jelas adalah keputusan. Catat, sepakati kapan ditinjau, lalu kembali bekerja dengan tenang.') +
        p('Setelah pekerjaannya disetujui dan selesai, datanglah sekali lagi. Hitung kejadiannya dengan cara yang sama seperti waktu mengajukan, lalu sampaikan hasilnya, termasuk kalau hanya berkurang separuh. Kabar penutup ini yang membuat permintaan berikutnya tidak perlu dimulai dari nol.') },
      { id: 'mulai', title: 'Latihan untuk menutup', body:
        p('Pilih satu bagian kode yang ingin kamu benahi. Tulis satu kalimat tentang apa yang terjadi kalau pekerjaan itu ditunda, tanpa satu pun istilah teknis. Lalu bacakan kepada seseorang di luar tim, dan minta ia mengulanginya dengan kata-katanya sendiri.') +
        table(['Yang ia ucapkan', 'Artinya', 'Langkahmu'],
          ['Menyebut kejadian dan orangnya', 'Kalimatmu sampai', 'Lengkapi empat baris lainnya'],
          ['“Sistemnya perlu diperbaiki, ya”', 'Masih terlalu umum', 'Cari satu kejadian nyata'],
          ['Balik bertanya “memangnya kenapa?”', 'Akibatnya belum ada', 'Duduk sejam di tempat pemakainya'],
          ['“Itu saya alami juga”', 'Kamu menemukan sekutu', 'Ajak ia saat pembahasan']) +
        p('Kemungkinan terakhir lebih sering terjadi daripada yang kamu kira. Di suatu ruangan, ada orang yang setiap pekan meminta maaf atas sesuatu yang penyebabnya hanya kamu yang tahu. Begitu kalian duduk di meja yang sama, kamu tidak lagi membawa permintaan seorang diri.') +
        p('Mulailah dari ruangan itu. Bawa buku catatan, kosongkan satu jam, dan tinggalkan diagrammu di meja. Diagram itu akan tetap ada ketika seseorang akhirnya bertanya “kok bisa begitu?”, dan pada saat itu mereka benar-benar ingin mendengar jawabannya.') },
    ],
  },
];
