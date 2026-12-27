import { p, ul, ol, b, pre, quote, table, vs, checks, story, chat, quad, hub, stack, dots, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w50-31-tanggung-jawab-tidak-ikut-otomatis',
    title: 'Kodenya Otomatis, Tanggung Jawabnya Tidak',
    excerpt: 'Alat bisa menulis hampir semua barisnya, tetapi tidak akan mengangkat telepon. Kapan harus memeriksa ketat, kapan boleh longgar, dan apa yang ditanyakan.',
    tags: ['Asisten AI', 'Tanggung jawab'],
    lead: 'Buka riwayat perubahan proyekmu dan lihat kolom namanya. Berapa pun baris yang ditulis alat, yang tertera di sana tetap manusia.',
    sections: [
      { id: 'nama', title: 'Kolom nama yang tidak bisa dikosongkan', body:
        p('Seseorang di luar sana ditolak, salah ditagih, atau kehilangan antrean karena sebaris kode. Ia menelepon. Telepon itu akan sampai kepada orang, dan orang itu perlu menjawab tiga hal: apa yang terjadi, siapa lagi yang terkena, dan kapan beres.',
          'Asisten AI bisa membantu menyiapkan jawabannya. Ia tidak bisa ' + b('menjadi') + ' jawabannya. Ia tidak ingat bahwa ia yang menulis baris itu, tidak menanggung akibatnya, dan tidak akan merasa perlu berhati-hati esok hari karena kejadian ini. Semua itu tinggal pada kamu dan timmu.') },
      { id: 'tiga', title: 'Tiga pertanyaan di ambang pintu', body:
        p('Tanggung jawab terdengar berat kalau dibiarkan sebagai kata besar. Ia menjadi ringan kalau dipecah menjadi pertanyaan yang bisa dijawab sebelum kode masuk.') +
        stack('Yang harus kokoh sebelum menerima kode', 'Kalau satu lapisan kosong, kodenya belum selesai walaupun sudah jalan.',
          { name: 'Bisakah aku menjelaskan setiap barisnya?', does: 'Memastikan ada manusia yang mengerti.', without: 'perbaikan berikutnya dimulai dari menebak.' },
          { name: 'Apa yang terjadi tepat di batasnya?', does: 'Mencari nol, kosong, dan hari terakhir.', without: 'orang di ujung aturan yang menemukannya.' },
          { name: 'Dari mana aku tahu aturannya benar?', does: 'Menunjuk sumber dan orang yang memastikan.', without: 'kode yang rapi menjalankan tebakan.' }) +
        p('Perhatikan bahwa tidak satu pun menanyakan siapa yang mengetik. Pertanyaan ini berlaku sama untuk kode dari rekan, dari contoh di internet, dan dari dirimu sendiri tahun lalu.') +
        p('Kalau salah satunya belum bisa dijawab, kamu tidak harus membuang kodenya. Tulis apa yang kurang, tahan bagian itu, dan lanjutkan yang lain. Kode yang tertahan dengan alasan jelas jauh lebih aman daripada kode yang masuk dengan harapan akan diperiksa nanti.') },
      { id: 'takar', title: 'Tidak semua kode perlu dijaga seketat itu', body:
        p('Kalau semua kode diperiksa habis-habisan, kamu akan lelah pada hari Selasa dan melonggar justru pada kode yang penting. Tenaga memeriksa itu terbatas. Belanjakan menurut akibat.') +
        table(['Contoh', 'Kalau salah', 'Cara memeriksa'],
          ['Skrip mengganti nama foto liburan', 'Nama berkas berantakan', 'Coba pada salinannya'],
          ['Purwarupa yang dibuang besok', 'Demo tersendat', 'Jalankan sekali'],
          ['Halaman profil komunitas', 'Tampilan janggal', 'Lihat di ponsel dan laptop'],
          ['Perhitungan komisi penjual', 'Uang orang kurang', 'Tiga pertanyaan, plus orang kedua'],
          ['Penghapusan akun', 'Tidak bisa dikembalikan', 'Tiga pertanyaan, salinan cadangan, uji bertahap']) +
        p('Empat hal selalu menggeser kode ke bagian bawah tabel: ' + b('uang, hak orang, data pribadi, dan sesuatu yang sulit dibatalkan') + '. Satu saja sudah cukup.',
          'Waspadai perpindahan diam-diam. Skrip foto liburan yang kemudian dipakai untuk merapikan berkas pelanggan sudah berganti baris. Purwarupa yang “sementara dipakai dulu” juga.') +
        p('Tanyakan sesekali siapa yang sekarang memakainya.') },
      { id: 'data', title: 'Yang keluar dari layarmu', body:
        p('Tanggung jawab berlaku ke dua arah. Selama ini kita membahas kode yang masuk. Ada pula yang keluar: potongan yang kamu tempelkan ke percakapan supaya alat bisa membantu.',
          'Sebelum menempelkan data nasabah, isi berkas rahasia, atau log yang memuat alamat orang, pastikan aturan kantormu membolehkan alat itu menerima data tersebut. Kalau tidak tahu, anggap belum boleh. Hampir selalu ada jalan lain: buat data contoh dengan bentuk yang sama, atau jelaskan strukturnya saja.') +
        vs('Meminta bantuan tanpa membuka data orang', 'Ditempel mentah', 'Disamarkan dulu',
          ['Nama dan nomor polis asli', 'Nasabah A, polis 0001'],
          ['Seluruh isi log', 'Tiga baris yang relevan, alamat dihapus'],
          ['Kunci akses di dalam konfigurasi', 'Diganti tulisan RAHASIA']) },
      { id: 'tim', title: 'Dipikul bersama, tetap punya pemilik', body:
        p('Memegang tanggung jawab tidak berarti menanggungnya sendirian. Tim yang sehat punya peninjau, tes, dan cara membatalkan rilis. Kalau sebuah kesalahan lolos, perbaiki juga pagar yang membiarkannya, dan jangan berhenti di nama satu orang.',
          'Meskipun begitu, setiap perubahan perlu seseorang yang berkata “ini aku yang pegang”. Tanpa itu, setiap orang merasa sudah ada yang mengurus.') +
        p('Pemilik itu juga perlu diganti dengan sadar. Ketika kamu pindah proyek atau cuti panjang, serahkan pengertiannya, bersama catatan dan contoh yang kamu pakai. Nama di riwayat tidak ikut berubah, jadi tuliskan siapa yang sekarang bisa ditanya. Setengah jam serah terima sebelum pergi menghemat banyak telepon kepada orang yang sudah tidak lagi ingat.') },
      { id: 'tetap', title: 'Yang tetap berlaku saat alatnya berganti', body:
        p('Mungkin tahun depan caranya sudah lain. Kamu tidak lagi menekan Tab, cukup menjelaskan tujuan dan melihat hasilnya tumbuh. Tiga pertanyaan tadi akan menyesuaikan diri: baris mungkin berubah menjadi keputusan, dan batas mungkin berubah menjadi keadaan yang tidak pernah dicoba.',
          'Pertanyaan “benarkah ini?” akan tetap menunggu seseorang yang mau menjawabnya. Kalau kamu terbiasa menjadi orang itu sekarang, pada hal-hal kecil, kamu tidak perlu menebak apa peranmu nanti.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w50-32-telepon-yang-mencari-satu-nama',
    title: 'Telepon Berbunyi, dan yang Dicari Adalah Namamu',
    excerpt: '“Di riwayatnya tertulis namamu, bisa dijelaskan?” Jawaban pertama yang terlintas sering kali “itu dari AI”. Ini yang lebih membantu semua orang.',
    tags: ['Tanggung jawab', 'Komunikasi'],
    lead: 'Suara di seberang tidak marah. Ia hanya ingin tahu mengapa tagihan air seratus rumah berubah sejak Selasa, dan namamulah yang muncul di baris terakhir.',
    sections: [
      { id: 'momen', title: 'Detik sebelum kamu menjawab', body:
        p('Kamu mengubah cara menghitung pemakaian air di aplikasi pengelola perumahan. Sebagian besar kodenya ditulis asisten. Sekarang bagian keuangan menelepon, dan ada jeda sepersekian detik ketika beberapa kalimat berebut keluar dari mulutmu.') +
        chat('Jawaban yang berebut keluar', 'Dua jawaban pertama melindungi diri. Yang ketiga membantu penelepon.',
          { who: 'Keuangan', text: 'Perubahan hitungan air hari Selasa itu kamu, ya? Bisa dijelaskan?' },
          { who: 'Pikiran 1', text: 'Itu sebenarnya AI yang menulis.', me: true },
          { who: 'Pikiran 2', text: 'Kan sudah disetujui waktu tinjauan.', me: true },
          { who: 'Pikiran 3', text: 'Betul, aku yang pegang. Ceritakan apa yang terlihat.', me: true }) +
        p('Dua kalimat pertama mungkin akurat. Bagi penelepon, keduanya berarti ia harus mencari orang lain. Padahal yang ia butuhkan adalah seseorang yang berhenti mencari alasan dan mulai mencari penyebab.') },
      { id: 'dorongan', title: 'Kenapa kita ingin menunjuk alatnya', body:
        p('Dorongan itu manusiawi. Kamu merasa dituduh atas sesuatu yang tidak kamu ketik. Ada juga ketakutan bahwa mengaku “aku yang pegang” sama dengan mengaku “aku yang salah”.',
          'Dua hal itu terpisah. Memegang sebuah perubahan berarti kamu menjadi titik mulai penyelidikan. Penyebabnya bisa saja data meteran yang terlambat masuk, atau aturan yang memang baru. Kamu belum tahu, dan kamu boleh mengatakannya.',
          'Asal kode dari alat tetap informasi yang berguna, pada waktu dan pendengar yang tepat. Sampaikan di catatan tim, ketika membahas mengapa ia lolos.') +
        p('Ingat pula bahwa penelepon mungkin sudah menempuh jalan panjang sebelum sampai kepadamu. Ia menerima keluhan warga, mencari siapa yang mengubah sistem, lalu memberanikan diri menelepon. Kalimat pertama yang ia dengar menentukan apakah lain kali ia akan menelepon lebih cepat, atau menyimpan kejanggalannya sampai terlalu besar.') },
      { id: 'sepuluh', title: 'Sepuluh menit di telepon dan sesudahnya', body:
        story('Dari telepon ke kabar pertama', 'Kecepatan kabar pertama lebih penting daripada kelengkapannya.',
          { at: 'Menit 0–3', title: 'Dengarkan', text: 'Rumah mana, bulan mana, angka lama dan baru. Minta satu contoh lengkap.' },
          { at: 'Menit 3–4', title: 'Ulangi', text: '“Jadi rumah B12 naik dari 14 ke 41 meter kubik. Betul?”', tag: 'cegah salah paham' },
          { at: 'Menit 4–5', title: 'Janjikan waktu', text: 'Sebut jam untuk kabar berikutnya. Jangan menebak penyebab.' },
          { at: 'Menit 5–8', title: 'Periksa contohnya', text: 'Hitung B12 dengan tangan dari angka meteran, lalu bandingkan.' },
          { at: 'Menit 8–10', title: 'Tahan kerusakan', text: 'Kalau memang salah, minta tagihan yang belum terkirim ditahan dulu.', mood: 'up' }) +
        p('Pada contoh di atas, 14 dan 41 patut dicurigai sebagai angka terbalik saat pencatatan. Kalau kamu telanjur bilang “maaf, kode dari AI memang begitu”, orang akan mengutak-atik kode yang tidak bersalah.') +
        p('Satu contoh yang lengkap juga lebih berguna daripada daftar seratus rumah. Dengan satu rumah, kamu bisa menelusuri angka dari meteran sampai tagihan tanpa tersesat. Setelah tahu di mana ia berbelok, barulah kamu mencari rumah lain dengan pola yang sama dan menghitung berapa banyak yang terkena.') },
      { id: 'kalimat', title: 'Kalimat yang layak disiapkan', body:
        p('Ada tiga keadaan, dan masing-masing butuh kalimat berbeda:') +
        quote(b('Belum tahu:') + ' “Aku yang pegang perubahan itu. Penyebabnya belum kutahu. Sebelum jam dua kukabari apa yang kutemukan.”',
          b('Ternyata salah kami:') + ' “Itu salah kami, dan sedang kami betulkan. Ada [jumlah] rumah yang terkena. Tagihan yang benar keluar besok pagi.”',
          b('Ternyata sesuai aturan:') + ' “Hitungannya sesuai tarif baru yang berlaku tanggal [tanggal]. Boleh kubantu buatkan penjelasan untuk warga?”') +
        p('Kalimat ketiga diakhiri tawaran. Walaupun kodenya benar, orang keuangan masih harus menghadapi seratus rumah yang bertanya.') +
        p('Isi tanda kurungnya hanya dengan angka yang sudah kamu periksa. Angka tergesa akan dikutip sepanjang hari.') },
      { id: 'siap', title: 'Supaya telepon berikutnya lebih ringan', body:
        p('Percakapan ini mudah atau sulit sudah ditentukan beberapa hari sebelumnya. Kalau saat menerima kode kamu menulis catatan pendek, kamu punya bahan.') +
        table(['Tulis saat mengubah', 'Menolong saat ditanya'],
          ['Aturan apa yang berubah, dan dari mana', 'Kamu bisa menunjuk sumbernya'],
          ['Satu contoh hitungan sebelum dan sesudah', 'Penelepon bisa mencocokkan sendiri'],
          ['Cara mengembalikan ke versi lama', 'Kerusakan cepat berhenti'],
          ['Hal yang belum dicoba', 'Kamu tahu di mana mencari lebih dulu']) +
        p('Catatan itu tidak perlu panjang. Empat kalimat di deskripsi perubahan sudah cukup, dan paling mudah ditulis pada hari yang sama. Seminggu kemudian kamu akan membutuhkan waktu berlipat untuk menyusun ulang hal yang tadinya masih segar di kepala.') },
      { id: 'kecuali', title: 'Kalau memang bukan kamu yang tahu', body:
        p('Kadang namamu muncul hanya karena kamu merapikan spasi atau memindahkan berkas. Tidak apa-apa mengatakannya, asalkan penelepon diantar sampai ke orang yang tepat: “Hitungannya dikerjakan rekanku. Kusambungkan sekarang, dan kupastikan kamu dapat jawaban hari ini.”',
          'Kalau kantormu punya jalur keluhan resmi, arahkan ke sana sesudah kamu menampung isinya. Yang membuat orang lelah adalah ditransfer berkali-kali sambil mengulang cerita dari awal. Jadilah tempat ceritanya berhenti berputar.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w50-33-mengetik-boleh-diserahkan',
    title: 'Mengetik Boleh Diserahkan, Mengerti Tidak',
    excerpt: 'Menyerahkan pekerjaan berbeda dengan menyerahkan pengertian. Kenali garisnya lewat arsitek, pilot, dan sebaris kode yang akan ditanyakan bulan depan.',
    tags: ['Tanggung jawab', 'Belajar'],
    lead: 'Arsitek tidak mengaduk semen. Kalau atapnya melengkung, ia tetap harus bisa menunjuk gambar dan berkata di mana bebannya jatuh.',
    sections: [
      { id: 'prinsip', title: 'Dua hal yang berjalan bersama selama ini', body:
        p('Dulu mengetik dan mengerti sulit dipisahkan. Untuk menulis sebuah fungsi, kamu terpaksa memahaminya, setidaknya selama menulis. Pengertian datang sebagai hasil samping, tanpa perlu diminta.',
          'Dengan asisten AI, keduanya bisa berpisah. Kodenya ada, pengertiannya belum tentu. Prinsipnya: ' + b('serahkan pengerjaannya, dan pastikan pengertiannya tetap hadir pada seseorang yang bisa ditanya.') + ' Sekarang pengertian harus dijadwalkan karena ia tidak lagi ikut dengan sendirinya.') +
        p('Kata “hadir” di sana penting. Dokumen yang menjelaskan segalanya tidak cukup kalau tidak seorang pun pernah membacanya. Begitu juga percakapan panjang dengan asisten yang tersimpan rapi di riwayat. Pengertian baru hadir ketika ada orang yang bisa menjawab pertanyaan yang belum tertulis di mana pun.') },
      { id: 'kenapa', title: 'Mengapa pengertian harus ada pada orang', body:
        p('Orang yang tagihannya salah atau pengajuannya ditolak tidak peduli siapa yang mengetik. Ia membutuhkan tiga kemampuan dari pihakmu, dan semuanya bersandar pada pengertian.') +
        hub('Yang dibutuhkan orang yang dirugikan', 'Ketiganya tidak bisa dipinjam mendadak saat keluhan datang.', 'Seseorang yang mengerti', 'dan bersedia ditanya',
          ['Menjelaskan', 'Kenapa hasilnya begitu, dengan bahasa biasa'],
          ['Memperbaiki', 'Tanpa merusak bagian lain'],
          ['Menimbang', 'Apakah aturannya sendiri yang keliru']) +
        p('Bagian ketiga paling mudah terlupa. Kode bisa bekerja persis seperti yang diminta dan tetap memperlakukan orang dengan tidak adil. Hanya orang yang mengerti maksud aturannya yang bisa berkata, “Ini berjalan sesuai rancangan, dan rancangannya perlu diubah.”') },
      { id: 'lain', title: 'Belajar dari kokpit dan ruang masak', body:
        p('Pesawat modern terbang dengan bantuan pilot otomatis di sebagian besar perjalanan. Pilotnya tetap dilatih menerbangkan secara manual dan memantau apa yang dilakukan sistem. Ketika alat itu menyerahkan kendali, biasanya keadaannya sedang sulit, dan tidak ada waktu untuk membuka buku dari halaman pertama.',
          'Kepala dapur sebuah katering tidak memotong semua bawang. Kalau seorang tamu bertanya apakah sambalnya mengandung kacang, ia harus tahu jawabannya saat itu. “Nanti kutanyakan kepada yang memasak” tidak cukup untuk orang yang alergi.',
          'Kesamaannya: pengerjaan boleh berpindah tangan sejauh orang yang bertanggung jawab masih memegang gambaran utuhnya.') +
        p('Ada perbedaan yang perlu diakui. Pilot dan juru masak bekerja di bidang yang punya latihan dan pemeriksaan resmi. Di banyak tim perangkat lunak, tidak ada yang menguji apakah kamu masih memegang gambaran utuh. Kamu harus menanyakannya sendiri, sebelum keadaan yang menanyakannya.') },
      { id: 'kadar', title: 'Seberapa dalam harus mengerti', body:
        p('Mengerti tidak berarti hafal setiap huruf. Ukur dari pertanyaan yang mungkin datang.') +
        table(['Tingkat', 'Kamu bisa menjawab', 'Cukup untuk'],
          ['Tahu fungsinya', '“Ini menghitung ongkos servis”', 'Pustaka matang yang banyak dipakai orang'],
          ['Tahu aturannya', '“Pekan pertama gratis karena garansi”', 'Sebagian besar kode timmu'],
          ['Tahu tepinya', '“Kalau notanya hilang, ia menolak”', 'Uang, hak, data pribadi'],
          ['Tahu alasannya', '“Cara lain pernah dicoba dan gagal”', 'Bagian yang akan sering diubah']) +
        p('Untuk pustaka yang dipakai luas, tingkat pertama biasanya memadai. Kamu memercayai pemeliharanya, catatan perbaikannya, dan banyaknya pemakai lain. Kode yang baru lahir dari percakapanmu tadi pagi tidak punya semua itu. Pemakai pertamanya adalah kamu.') +
        p('Tingkat itu boleh naik turun menurut waktu. Bagian yang bulan ini jarang disentuh cukup dipahami aturannya. Ketika ada rencana mengubahnya, naikkan ke tingkat alasan sebelum mulai. Lebih baik meluangkan sejam untuk membaca keputusan lama daripada menghapus sesuatu yang ternyata melindungi orang.') },
      { id: 'jadwalkan', title: 'Menjadwalkan pengertian', body:
        ul('Setelah menerima potongan yang cukup besar, tutup layarnya dan tulis tiga kalimat tentang apa yang dilakukannya. Buka lagi dan cocokkan.',
          'Tulis alasannya di pesan perubahan, selagi masih segar.',
          'Sesekali minta rekan bertanya “bagaimana kalau…” tentang kode itu selama lima menit.',
          'Kalau tidak sanggup menjelaskan, perkecil potongannya. Meminta sepuluh baris yang kamu pahami lebih cepat daripada menelusuri tiga ratus baris yang asing.') +
        p('Butir terakhir adalah pengungkit terbesar. Ukuran permintaanmu menentukan ukuran pengertian yang harus kamu kejar.') +
        p('Pilih satu kebiasaan dulu, lalu pertahankan selama beberapa perubahan sebelum menambah yang lain.') },
      { id: 'retak', title: 'Di mana kalimat ini tidak mutlak', body:
        p('Tidak ada satu orang pun yang mengerti seluruh sistem besar, bahkan sebelum ada asisten AI. Pengertian dibagi: kamu memegang tagihan, rekanmu memegang jadwal. Itu wajar selama tidak ada ruangan yang kosong, dan orang tahu siapa memegang apa.',
          'Untuk skrip yang hidup satu sore, mengerti hasilnya sudah cukup. Kamu melihat nama berkasnya berubah dengan benar, lalu menghapus skripnya.',
          'Batas lainnya soal kejujuran. Kadang kamu merasa mengerti, dan perasaan itu keliru. Karena itu, uji pengertianmu dengan menebak hasil sebelum menjalankan. Kalau tebakanmu meleset, kamu baru saja menemukan ruangan yang tadinya kamu kira sudah terang.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w50-34-semua-kode-diperiksa-sama-ketat',
    title: 'Mitos: Semua Kode AI Harus Diperiksa Sama Ketatnya',
    excerpt: 'Terdengar bertanggung jawab, tetapi membuatmu kehabisan tenaga sebelum sampai ke bagian yang berbahaya. Sesuaikan ketatnya dengan akibatnya.',
    tags: ['Asisten AI', 'Prioritas'],
    lead: 'Petugas bandara yang membongkar setiap tas sampai ke lipatan kaus kaki akan sangat teliti pada sepuluh penumpang pertama. Yang kesebelas lewat sambil dilambai.',
    sections: [
      { id: 'terasa', title: 'Kenapa kedengarannya bijak', body:
        p('Mitos ini biasanya lahir setelah kejadian buruk. Satu kesalahan lolos, orang berkumpul, lalu seseorang menulis aturan: mulai sekarang semua kode buatan AI wajib diperiksa baris demi baris oleh dua orang. Aturannya seragam, mudah diumumkan, dan terasa adil.',
          'Ada pula rasa tidak enak kalau bersikap longgar. Berkata “yang ini tidak usah dibaca” terdengar seperti malas. Padahal memutuskan di mana harus longgar membutuhkan pertimbangan lebih banyak daripada memperlakukan semuanya sama.') },
      { id: 'biaya', title: 'Ke mana tenaganya pergi', body:
        receipt('Sehari memeriksa semuanya sama ketat', 'Contoh satu hari di tim yang membuat situs pemesanan tiket bioskop.', 'habis sebelum bagian pembayaran',
          ['Skrip mengecilkan poster film', '40 menit'],
          ['Warna tombol di halaman promo', '25 menit'],
          ['Data contoh untuk demo', '45 menit'],
          ['Teks bantuan', '20 menit'],
          ['Pengembalian uang tiket batal', '“kelihatannya oke”']) +
        p('Perhatian manusia menipis sepanjang hari. Kalau dibagi rata, bagian yang berbahaya menerima jatah yang sama dengan warna tombol, dan sering kali sisa sore.',
          'Setelah beberapa minggu muncul akibat kedua. Orang mulai mengeklik setuju tanpa membaca, karena aturan yang tidak bisa dipenuhi akan dipenuhi secara pura-pura. Tanda setuju tetap terkumpul dua, dan artinya sudah hilang.') +
        p('Yang paling dirugikan adalah orang yang sungguh-sungguh. Ia mencoba memenuhi aturan itu apa adanya, pekerjaannya tertinggal, dan ia merasa kurang cakap. Padahal aturannya yang meminta sesuatu di luar jangkauan perhatian manusia.') },
      { id: 'ganti', title: 'Timbang akibat dan kemudahan membatalkan', body:
        p('Gantinya, ajukan dua pertanyaan sebelum mulai memeriksa. Kalau ini salah, seberapa parah akibatnya bagi orang? Dan kalau sudah telanjur, seberapa mudah dibatalkan?') +
        quad('Seketat apa harus diperiksa', 'Kotak yang disorot layak mendapat jam terbaikmu, bukan sisa sore.',
          ['Mudah dibatalkan', 'Sulit dibatalkan'], ['Akibat besar', 'Akibat kecil'],
          [['Teliti', 'Harga tiket di layar: baca, uji batasnya'], ['Baris demi baris', 'Uang kembali, hapus akun'], ['Jalankan saja', 'Skrip poster pada salinan'], ['Buat cadangan', 'Ganti nama ribuan berkas']], 1) +
        p('Kotak kanan bawah sering disalahpahami. Mengganti nama berkas terdengar sepele, tetapi tidak ada tombol kembali. Di sana yang kamu butuhkan adalah salinan cadangan, dan setelah itu pemeriksaannya boleh ringan. Dengan kata lain, membuat sesuatu mudah dibatalkan bisa menggantikan sebagian pemeriksaan.') },
      { id: 'tingkat', title: 'Tiga tingkat yang mudah diingat', body:
        table(['Tingkat', 'Yang dilakukan', 'Contoh'],
          ['Ringan', 'Jalankan pada salinan, lihat hasilnya', 'Skrip sekali pakai, purwarupa'],
          ['Sedang', 'Baca alurnya, coba dua kasus canggung', 'Halaman biasa, laporan internal'],
          ['Penuh', 'Jelaskan tiap baris, uji batas, pastikan aturannya, mata kedua', 'Uang, hak orang, data pribadi, penghapusan']) +
        p('Sepakati tingkat itu di awal, ketika tiketnya dibuat. Kalau diputuskan setelah kodenya jadi, semua orang sudah lelah dan segala hal akan tampak ringan.',
          'Kalau ragu di antara dua tingkat, ambil yang lebih ketat untuk kali pertama. Turunkan setelah beberapa kali tidak menemukan apa-apa.') +
        p('Tuliskan tingkatnya di tiket bersama satu kata alasan, misalnya “penuh, uang” atau “ringan, sekali pakai”. Dengan alasan itu, rekan bisa membantah lebih awal. Mungkin ia tahu bahwa laporan yang kamu sebut internal ternyata dikirim ke pemilik gedung setiap Senin, dan tingkatnya harus naik.') },
      { id: 'jebakan', title: 'Ketika yang ringan diam-diam menjadi berat', body:
        p('Tingkat melekat pada pemakaian, dan pemakaian bisa berubah. Tiga perpindahan yang sering terjadi:') +
        ul('Purwarupa dipakai sungguhan karena acaranya dimajukan.',
          'Skrip pribadi dijalankan pada data pelanggan, sebab “kan sudah terbukti jalan”.',
          'Laporan internal mulai dikirim ke mitra dan dipakai untuk menagih.') +
        p('Pada setiap perpindahan itu, periksa ulang dengan tingkat yang baru. Kodenya sama. Orang yang terkena akibatnya sudah berbeda.',
          'Ada satu hal yang tidak punya tingkat ringan: menjalankan perintah yang tidak kamu pahami pada komputer kerja. Skrip untuk foto pun bisa menghapus folder yang salah. Setidaknya ketahui folder mana yang disentuhnya dan apakah ada perintah hapus di dalamnya.') +
        p('Untuk skrip poster, lima menit membaca bagian yang membuka dan menulis berkas sudah memadai. Itu pun hanya perlu dilakukan sekali, selama skripnya tidak berubah.') },
      { id: 'benar', title: 'Kapan pemeriksaan seragam masuk akal', body:
        p('Di beberapa bidang, hampir semua kodenya memang berada di tingkat penuh: alat kesehatan, sistem kendali, inti perbankan. Di sana aturan seragam mencerminkan kenyataan, dan sering kali diwajibkan. Ikuti.',
          'Untuk tim yang baru mulai memakai asisten AI, masa pemeriksaan ketat selama beberapa pekan juga berguna. Kalian belajar di mana alat itu biasanya meleset pada proyek kalian. Setelah polanya kelihatan, longgarkan dengan sengaja.',
          'Selebihnya, jaga tenagamu seperti petugas bandara yang berpengalaman. Ia melihat semua tas lewat mesin, lalu membuka satu tas yang bentuknya tidak biasa, dengan tangan yang belum lelah.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w50-35-tiga-pertanyaan-sebelum-menerima',
    title: 'Tiga Pertanyaan yang Ditempel di Samping Layar',
    excerpt: 'Baris, batas, dan sumber aturan. Lihat ketiganya dipakai utuh pada satu fungsi pengembalian uang, dari usulan alat sampai layak digabungkan.',
    tags: ['Asisten AI', 'Pengujian'],
    lead: 'Selembar kertas kecil, tiga kalimat, dan selotip. Tidak ada perkakas lain yang perlu dipasang untuk latihan berikut.',
    sections: [
      { id: 'kertas', title: 'Tulisan di kertasnya', body:
        ol(b('Bisakah aku menjelaskan setiap barisnya kepada rekan?'),
          b('Apa yang terjadi tepat di batasnya: nol, kosong, hari terakhir?'),
          b('Dari mana aku tahu aturannya benar, dan siapa yang bisa memastikan?')) +
        p('Urutannya sengaja dari yang bisa kamu jawab sendirian sampai yang membutuhkan orang lain. Kalau baris pertama saja belum terjawab, dua berikutnya hanya akan membingungkan.',
          'Di bawahnya tambahkan satu larangan: jangan menempelkan data pelanggan ke alat apa pun sebelum tahu kantormu membolehkannya.') },
      { id: 'kode', title: 'Kode yang akan diperiksa', body:
        p('Sebuah aplikasi tiket bus. Aturan di situsnya: batal lebih dari 24 jam sebelum berangkat, uang kembali 90 persen. Dalam 24 jam terakhir, 50 persen. Setelah bus berangkat, tidak ada pengembalian. Usulan asisten:') +
        pre('function uangKembali(harga, jamSebelumBerangkat) {\n  if (jamSebelumBerangkat > 24) {\n    return harga * 0.9;\n  }\n  return harga * 0.5;\n}') +
        p('Bersih dan mudah dibaca. Tempel jarimu di bawah pertanyaan nomor satu.') },
      { id: 'satu', title: 'Pertanyaan pertama: baris', body:
        p('Kamu mulai menjelaskan. “Fungsinya menerima harga dan berapa jam lagi busnya berangkat. Kalau masih lebih dari sehari, kembali 90 persen. Sisanya 50 persen.”',
          'Berhenti di kata “sisanya”. Sisanya itu apa saja? Dua puluh jam sebelum berangkat, tentu. Tiga jam setelah berangkat juga termasuk sisa, karena angkanya minus tiga dan tidak lebih dari 24. Penumpang yang ketinggalan bus kemarin akan menerima setengah uangnya.',
          'Satu cabang hilang, dan ia ketahuan hanya karena kamu menyelesaikan kalimat. Catat, lalu lanjut.') +
        p('Penjelasan yang selesai adalah alatnya di sini.') },
      { id: 'dua', title: 'Pertanyaan kedua: batas', body:
        p('Ada dua garis: 24 jam dan saat berangkat. Ditambah satu garis yang datang dari uang, yaitu pembulatan.') +
        table(['Dicoba', 'Menurut aturan', 'Menurut kode'],
          ['25 jam, Rp100.000', 'Rp90.000', 'Rp90.000'],
          ['Tepat 24 jam', '“Lebih dari 24” berarti 50%', 'Rp50.000'],
          ['Tepat saat berangkat', b('Belum jelas'), 'Rp50.000'],
          ['1 jam setelah berangkat', 'Rp0', b('Rp50.000')],
          ['25 jam, Rp85.555', b('Pembulatan belum diatur'), 'Rp76.999,5'],
          ['Harga Rp0 (tiket promo)', 'Rp0', 'Rp0']) +
        p('Dari enam percobaan, satu salah dan dua ternyata belum punya aturan. Setengah rupiah pada baris kelima tampak lucu di layar, dan akan membuat bagian keuangan mengernyit ketika laporannya tidak cocok.') +
        p('Kolom “menurut aturan” diisi lebih dulu, sebelum kode dijalankan. Kalau urutannya dibalik, Rp50.000 pada baris keempat akan terlihat wajar karena sudah telanjur muncul di layar.') },
      { id: 'tiga', title: 'Pertanyaan ketiga: sumber', body:
        p('Aturannya dibaca dari situs. Itu sumber yang lumayan, tetapi siapa yang memutuskan dua hal yang belum jelas? Kirim pesan kepada penanggung jawab layanan tiket:') +
        quote('“Halo, sedang merapikan pengembalian uang. Dua hal belum tertulis. 1) Batal tepat pada jam berangkat, masih 50% atau sudah hangus? 2) Pecahan rupiah dibulatkan ke bawah, atau ke atas untuk penumpang? Kalau ada orang lain yang berhak memutuskan, tolong arahkan ya.”') +
        p('Misalkan jawabannya: hangus sejak jam berangkat, dan dibulatkan ke bawah. Simpan jawaban itu di tiket bersama tanggal dan jabatan yang menjawab. Sekarang kodenya bisa diselesaikan, entah olehmu atau oleh asisten:') +
        pre('// Aturan: halaman Pembatalan + jawaban layanan tiket, 14 Des\nfunction uangKembali(harga, jamSebelumBerangkat) {\n  if (jamSebelumBerangkat <= 0) return 0;\n  const persen = jamSebelumBerangkat > 24 ? 90 : 50;\n  return Math.floor((harga * persen) / 100);\n}') +
        p('Persentasenya ditulis sebagai bilangan bulat supaya hitungannya tidak membawa pecahan aneh sebelum dibulatkan. Komentar di atasnya menunjuk sumber, sehingga orang berikutnya tidak perlu mengulang percakapan yang sama.') +
        p('Lihat seberapa sedikit yang berubah. Kode akhirnya hanya bertambah beberapa bagian kecil, sedangkan pengetahuan di belakangnya bertambah banyak: kapan hak penumpang berakhir, siapa yang menanggung pecahan, dan siapa yang boleh mengubah keduanya. Semua itu tidak bisa ditemukan dengan menatap usulan pertama lebih lama. Setelah selesai, jadikan enam percobaan di tabel tadi sebagai tes supaya jawabannya tidak hilang.') },
      { id: 'putus', title: 'Terima, ubah, atau tahan', body:
        checks('Sebelum digabungkan',
          'Kalimat penjelasanku tidak berhenti di kata “sisanya” atau “dan seterusnya”.',
          'Setiap garis batas sudah dicoba di sebelum, tepat, dan sesudahnya.',
          'Nol, kosong, dan nilai terbalik sudah punya jawaban.',
          'Sumber aturannya kutulis di tiket atau komentar.',
          'Keputusan yang tidak berhak kuambil sudah dijawab orang yang berhak.') +
        p('Kalau jawaban pertanyaan ketiga belum datang, tahan bagian itu saja. Kode untuk kasus yang sudah jelas bisa jalan, dan kasus yang belum jelas diarahkan ke petugas.',
          'Jangan keluarkan kertas ini untuk skrip sekali pakai atau halaman coba-coba. Ia dibuat untuk kode yang memutuskan sesuatu tentang orang. Kalau dipakai di mana-mana, matamu akan berhenti melihatnya dalam seminggu, dan selotipnya tinggal hiasan.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w50-36-bagian-yang-tetap-ingin-dikerjakan',
    title: 'Kalau Boleh Menyimpan Satu Bagian, Kamu Pilih yang Mana?',
    excerpt: 'Bayangkan alatmu bisa mengerjakan hampir semuanya. Pilihanmu atas satu bagian yang tersisa bercerita tentang apa yang membuatmu betah di sini.',
    tags: ['Refleksi', 'Karier'],
    lead: 'Orang masih memanggang roti di rumah walaupun toko roti buka setiap pagi. Tidak ada yang menanyakan efisiensinya, karena baunya sudah menjawab.',
    sections: [
      { id: 'andai', title: 'Permainan andai-andai', body:
        p('Bayangkan alatmu bisa mengerjakan hampir seluruh pekerjaanmu dengan baik. Kamu diberi hak menyimpan satu bagian untuk dikerjakan sendiri, tanpa harus membenarkannya dengan hitungan waktu. Pilih sebelum membaca lebih jauh, dan tulis dalam satu baris.',
          'Pilihannya boleh kecil. Mencari bug yang membandel. Mengobrol dengan pemakai. Memberi nama. Merapikan kode lama sambil minum kopi. Menggambar layar di kertas. Pilihan pertama yang muncul biasanya paling jujur.') },
      { id: 'arti', title: 'Yang tersirat dari pilihanmu', body:
        table(['Yang kamu simpan', 'Mungkin yang kamu cintai'],
          ['Mencari bug', 'Teka-teki, dan detik ketika semuanya cocok'],
          ['Mengobrol dengan pemakai', 'Melihat akibat kerjamu pada orang'],
          ['Memberi nama dan merapikan', 'Kejelasan, dan rasa tertata'],
          ['Merancang dari kertas kosong', 'Kemungkinan yang belum ditutup'],
          ['Mengajari rekan', 'Melihat orang lain mengerti'],
          ['Menulis kode itu sendiri', 'Irama tangan dan pikiran yang sejalan']) +
        p('Kolom kanan lebih awet daripada kolom kiri. Alat bisa saja menemukan bug lebih cepat darimu, tetapi kesukaanmu pada teka-teki bisa pindah ke tempat lain: menyelidiki mengapa pelanggan berhenti kembali, misalnya. Mengenali yang kamu cintai memberi ruang untuk bergerak ketika bentuk pekerjaannya berubah.') +
        p('Kalau pilihanmu tidak ada di tabel, tulis barisnya sendiri. Lengkapi kalimat, “Aku menyukai bagian ini karena setelahnya aku merasa ___.” Kata yang mengisi titik-titik itu biasanya lebih jujur daripada penjelasan panjang.') },
      { id: 'tanya', title: 'Empat pertanyaan lanjutan', body:
        ol('Kapan terakhir kali kamu mengerjakan bagian itu?',
          'Apa yang biasanya menggesernya dari jadwalmu?',
          'Apakah kamu menyimpannya karena suka, atau karena takut kehilangan kendali?',
          'Kalau bagian itu benar-benar diambil alih, apa yang akan kamu rindukan darinya?') +
        ul(b('Lebih dari sebulan yang lalu.') + ' Kamu menyimpan sesuatu di kepala yang sudah lama tidak ada di harimu. Jadwalkan sekali sebelum menilai apakah kamu masih menyukainya.',
          b('Digeser oleh hal mendesak.') + ' Biasa terjadi. Bagian yang disukai jarang punya tenggat, jadi ia selalu kalah kalau tidak diberi tempat tetap.',
          b('Karena takut kehilangan kendali.') + ' Jawaban ini berharga. Mungkin yang perlu dibangun adalah cara memeriksa, supaya kamu bisa melepas pengerjaannya dengan tenang.',
          b('Tidak ada yang kurindukan.') + ' Boleh jadi kamu memilih sesuatu yang terdengar terhormat. Coba pilih ulang tanpa memikirkan pendapat orang.') +
        p('Jawaban nomor dua paling mudah diubah mulai besok. Lihat kalendermu dan cari satu jam yang selama ini hilang tanpa pernah benar-benar kamu putuskan.') },
      { id: 'jujur', title: 'Suka dan perlu bisa berbeda', body:
        p('Ada bagian yang kamu sukai, dan ada bagian yang memang sebaiknya tetap dipegang manusia. Kadang keduanya bertemu, kadang tidak.') +
        dots('Contoh menimbang satu orang', 'Titik mewakili rasa suka. Keterangannya menunjukkan apakah bagian itu perlu dijaga. Buat versimu sendiri.',
          ['Memberi nama fungsi', 5, 'Suka sekali, dan boleh dibantu alat.'],
          ['Memastikan aturan ke pemakai', 2, 'Kurang suka, tetapi harus tetap dipegang.'],
          ['Mencari bug', 4, 'Suka, dan sekaligus menjaga kemampuan memeriksa.'],
          ['Menulis berkas konfigurasi', 1, 'Lepaskan dengan senang hati.']) +
        p('Baris kedua perlu dilihat baik-baik. Menyimpan yang kamu sukai tidak memberimu izin melepas yang wajib. Orang yang hanya mengambil bagian menyenangkan akan meninggalkan bagian sulit kepada rekan, atau kepada alat yang tidak bisa memegangnya.') +
        p('Bagi yang bekerja dalam tim, tukar daftar kalian. Hampir selalu ada yang dengan senang hati mengambil bagian yang membuatmu mengantuk. Bagian yang tidak disukai siapa pun perlu dibagi terbuka atau digilir, supaya tidak diam-diam jatuh kepada orang yang paling sulit menolak.') },
      { id: 'ruang', title: 'Memberinya tempat', body:
        p('Kesenangan yang tidak dijadwalkan akan habis oleh pekerjaan. Buat perjanjian kecil dengan dirimu, dan kalau perlu dengan tim:') +
        quote('“Setiap [hari] pagi, [lama waktu], aku mengerjakan [bagian] tanpa bantuan. Kalau ada yang genting, kupindahkan ke hari lain dan tidak kuhapus.”') +
        p('Kalau tempat kerjamu tidak memberi ruang, bawalah ke luar jam kerja dalam takaran kecil: proyek mainan, atau membantu kegiatan warga. Jaga supaya tetap ringan. Begitu ia terasa sebagai kewajiban kedua, kesenangannya ikut pergi.') +
        p('Beri tahu orang lain mengapa kamu melakukannya. Rekan yang tahu bahwa Kamis pagi adalah waktumu merapikan kode lama akan lebih segan mengisinya dengan rapat, dan mungkin ikut memilih pagi untuk dirinya sendiri.') },
      { id: 'tutup', title: 'Satu pertanyaan untuk dibawa pergi', body:
        p('Tanyakan pertanyaan yang sama kepada satu rekan saat makan siang: “Kalau boleh menyimpan satu bagian, kamu pilih apa?” Dengarkan alasannya. Mungkin ia menyukai bagian yang kamu benci, dan kalian bisa bertukar sejak besok.',
          'Pilihanmu juga boleh berubah. Simpan tulisan satu baris tadi, beri tanggal, dan buka lagi setahun mendatang. Alatnya pasti sudah berbeda waktu itu. Menarik untuk melihat apakah yang kamu cintai masih sama.') },
    ],
  },
];
