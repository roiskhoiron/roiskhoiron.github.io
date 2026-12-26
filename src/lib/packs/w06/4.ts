import { p, ul, ol, b, table, fig, node, arr, row, story, vs, checks, chat, range, dots, pre } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w06-19-lima-hari-catatan-kerja',
    title: 'Lima Hari Catatan untuk Melihat Minggumu yang Asli',
    excerpt: 'Selembar kertas, jam, dan dua kata setiap pindah kegiatan. Dari situ kamu tahu ke mana empat puluh jam kerjamu pergi, termasuk bagian yang bisa kamu perbaiki sendiri.',
    tags: ['Manajemen waktu', 'Kebiasaan kerja'],
    lead: 'Coba ingat Selasa lalu, jam per jam. Kebanyakan orang bisa menyebut dua atau tiga kejadian, lalu sisanya kabur. Padahal dari ingatan sekabur itulah kamu menilai apakah minggumu berhasil.',
    sections: [
      { id: 'ingatan', title: 'Ingatan memilih yang punya bentuk', body:
        p('Ingatan menyimpan hal yang punya hasil jelas. Fitur yang dirilis teringat. Bug yang akhirnya ketemu teringat. Dua puluh menit menjelaskan cara menyambung ke basis data kepada rekan baru hilang sebelum makan siang.',
          'Akibatnya, saat kamu menengok ke belakang pada hari Jumat, yang tampak hanya beberapa pulau kecil. Laut di antaranya kamu isi sendiri dengan dugaan. Kalau suasana hatimu baik, dugaannya “banyak yang kuurus”. Kalau sedang lelah, dugaannya “aku tidak becus mengatur waktu”. Dua-duanya sama lemahnya karena tidak bersandar pada apa pun.',
          'Catatan sederhana mengisi celah itu. Kamu tidak sedang menjadi orang yang lebih disiplin. Kamu hanya berhenti menebak.') },
      { id: 'cara', title: 'Aturannya cukup satu', body:
        p('Taruh kertas di samping keyboard. Setiap pindah kegiatan, tulis jam dan satu atau dua kata: “10.15 bantu magang”, “11.00 label gudang”, “11.40 kode tarif”. Hanya itu.',
          'Aturan ini sengaja dibuat miskin. Begitu ada kolom proyek, prioritas, dan tingkat energi, mencatat berubah menjadi kegiatan yang harus dicatat juga. Dua kata sudah cukup untuk dikelompokkan nanti.',
          'Hari pertama biasanya bolong di banyak tempat. Kamu baru ingat kertasnya pukul dua siang. Tidak apa-apa. Lanjutkan dari pukul dua, dan biarkan paginya kosong. Lubang yang jujur lebih berguna daripada pagi yang dikarang.') },
      { id: 'angka', title: 'Saat semuanya dijumlahkan', body:
        p('Jumat sore, kelompokkan catatannya. Berikut contoh hasil seorang pengembang di tim aplikasi pengiriman barang.') +
        table(['Kegiatan', 'Jam', 'Tampak di papan tugas?'],
          ['Menulis kode', '13', 'Ya'],
          ['Rapat', '8', 'Tidak'],
          ['Memeriksa kode orang lain', '6', 'Atas nama orang lain'],
          ['Menunggu dan mengurus izin', '5', 'Tidak'],
          ['Membantu rekan', '5', 'Tidak'],
          ['Menyiapkan alat kerja', '3', 'Tidak']) +
        p('Jumlahnya empat puluh. Tidak ada baris “melamun” yang diam-diam menelan sepuluh jam. Yang ada justru dua puluh tujuh jam pekerjaan sungguhan yang tidak pernah punya tempat untuk ditulis.',
          'Perhatikan apa artinya bagi penilaian diri. Kalau setiap minggu kamu menilai dirimu dari baris pertama saja, kamu sedang memberi nilai pada sepertiga minggu dan menyebutnya nilai keseluruhan.') },
      { id: 'pahit', title: 'Bagian yang tidak enak dibaca', body:
        p('Catatan yang jujur tidak selalu membelamu. Lihat lagi lima jam menunggu itu. Setelah barisnya ditelusuri, misalnya tiga jam terjadi karena izin baru diminta setelah tugasnya dimulai. Tidak ada yang bisa disalahkan selain urutan kerjamu sendiri.') +
        vs('Lima jam menunggu, dibaca ulang', 'Yang tertulis', 'Yang bisa diubah',
          ['3 jam: izin diminta terlambat', 'Minta sehari sebelumnya'],
          ['1 jam: pemberi izin sedang cuti', 'Tanya siapa penggantinya'],
          ['1 jam: sistem lain sedang mati', 'Terima saja']) +
        p('Rasanya tidak nyaman, tetapi bagian ini yang paling cepat memberi hasil. Mengurangi rapat satu tim butuh persetujuan banyak orang. Mengirim permintaan izin pada sore sebelumnya hanya butuh kamu.',
          'Karena itu, saat membaca catatanmu, pisahkan tiga hal: yang memang bagian dari pekerjaan, yang perlu dibicarakan dengan tim, dan yang bisa kamu benahi mulai Senin.') },
      { id: 'batas', title: 'Kapan berhenti, dan kapan tidak perlu mulai', body:
        p('Lima hari sudah cukup untuk melihat bentuknya. Kamu mencari jawaban kasar: rapat memakan dua jam atau delapan jam? Ketepatan sampai menit tidak mengubah jawaban itu.',
          'Pilih minggu yang wajar. Minggu rilis besar, minggu dengan dua hari libur, atau minggu pertama di tempat baru akan memberi gambar yang benar untuk minggu itu dan menyesatkan untuk minggu lainnya. Kalau pekerjaanmu punya irama bulanan, misalnya tutup buku di aplikasi keuangan, ambil dua minggu yang berbeda.',
          'Kamu juga boleh melewatkan semua ini. Kalau rencanamu biasanya selesai dan kamu pulang dengan perasaan yang pas, tidak ada yang perlu diselidiki. Catatan berguna ketika rasa dan hasil saling bertentangan: badan bilang sudah bekerja keras, layar bilang tidak ada apa-apa. Pada saat seperti itu, biarkan kertas yang menengahi.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w06-20-jumat-sore-sebelum-dijumlah',
    title: 'Jumat Sore, Sebelum Kamu Menekan Sama Dengan',
    excerpt: 'Catatan lima hari sudah di meja dan kamu takut melihat jumlahnya. Kenali apa yang sedang terjadi, dan cara membaca angkanya tanpa langsung menghukum diri.',
    tags: ['Manajemen waktu', 'Refleksi diri'],
    lead: 'Kertasnya kusut, ada bekas gelas di sudutnya, dan tulisan hari Rabu hampir tidak terbaca. Tinggal dijumlahkan. Entah kenapa kamu malah membuka surel dulu.',
    sections: [
      { id: 'momen', title: 'Kenapa kalkulatornya terasa berat', body:
        p('Selama seminggu kamu mencatat setiap pindah kegiatan di tim aplikasi klinik. “09.30 cek antrean pasien.” “10.20 ditanya bagian loket.” Mencatatnya ringan. Menjumlahkannya terasa seperti menunggu hasil ujian.',
          'Penyebabnya sederhana. Kamu sudah punya vonis sebelum melihat bukti. Diam-diam kamu menduga akan ada lubang besar, mungkin sepuluh jam yang menguap karena kamu lambat atau gampang teralihkan. Selama belum dijumlah, dugaan itu masih bisa dibantah.',
          'Kalau kamu merasakan penundaan kecil semacam ini, bagus. Artinya angkanya memang penting bagimu, dan artinya juga kamu perlu sedikit hati-hati saat membacanya.') },
      { id: 'tanda', title: 'Tiga gelagat yang merusak catatan', body:
        p('Rasa takut pada hasil sering berubah menjadi tindakan kecil yang tampak masuk akal. Perhatikan kalau kamu mulai melakukan ini:') +
        ul(`${b('Merapikan sejarah.')} Celah pukul dua sampai tiga di hari Kamis kamu isi “riset”, padahal kamu tidak ingat apa yang terjadi.`,
          `${b('Memilih nama yang gagah.')} “Ngobrol dengan loket” berubah menjadi “koordinasi lintas bagian”. Setelah itu kamu sendiri tidak tahu lagi isinya apa.`,
          `${b('Membatalkan minggunya.')} “Minggu ini tidak normal, ulang saja minggu depan.” Kadang benar. Kalau sudah dua kali diucapkan, itu penghindaran.`) +
        p('Semuanya menghasilkan catatan yang nyaman dan tidak bisa dipakai. Kalau ada celah, tulis “tidak ingat” sebagai kelompok tersendiri. Dua jam “tidak ingat” adalah informasi yang sah.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Kamu tidak perlu menyelesaikan analisis malam itu. Cukup lewati sepuluh menit ini, lalu pulang.') +
        story('Dari kertas kusut ke satu kalimat', 'Pembagian menitnya contoh. Yang penting, tebakan ditulis sebelum angka dilihat.',
          { at: 'Menit 0–1', title: 'Tulis tebakan', text: 'Berapa jam menulis kode? Kegiatan apa yang terbesar?' },
          { at: 'Menit 1–5', title: 'Beri tanda per kelompok', text: 'Satu huruf untuk tiap baris: K kode, R rapat, B bantu, T tunggu.' },
          { at: 'Menit 5–8', title: 'Jumlahkan', text: 'Bulatkan ke setengah jam. Jangan berdebat soal lima menit.' },
          { at: 'Menit 8–9', title: 'Diam sebentar', text: 'Lihat selisihnya dengan tebakan. Belum perlu ada penjelasan.', tag: 'jangan lompat', mood: 'up' },
          { at: 'Menit 9–10', title: 'Tulis satu kalimat', text: '“Yang paling mengejutkanku adalah...”' }) +
        p('Menit kedelapan paling mudah dilewatkan. Begitu melihat angka kecil di baris kode, pikiran langsung mencari alasan atau hukuman. Tahan keduanya. Angkanya belum meminta apa-apa darimu.') },
      { id: 'reaksi', title: 'Empat reaksi, dan arti masing-masing', body:
        p('Reaksi pertamamu juga patut dibaca, karena ia menunjukkan apa yang selama ini kamu percaya.') +
        table(['Reaksimu', 'Kemungkinan artinya', 'Sesudah itu'],
          ['“Cuma segitu?”', 'Kamu menilai minggu dari satu baris saja', 'Baca baris lain dengan suara pelan'],
          ['Lega', 'Ada lelah yang akhirnya punya alasan', 'Simpan tabelnya, jangan buru-buru dibagikan'],
          ['Kesal pada orang lain', 'Banyak waktumu ditentukan dari luar', 'Cari yang berulang, tunda menyalahkan'],
          ['Malu pada satu baris', 'Ada kebiasaanmu yang bisa diubah', 'Mulai dari sana, paling cepat terasa']) +
        p('Rasa kesal perlu perlakuan khusus. Bagian loket yang bertanya sembilan kali mungkin memang tidak punya tempat lain untuk mencari jawaban. Kalau kamu membawa tabelnya saat masih kesal, isinya terdengar seperti dakwaan, dan orang akan membela diri alih-alih membantu.') },
      { id: 'tutup', title: 'Lipat kertasnya, lalu pulang', body:
        p('Menarik bahwa lubang besar yang kamu takutkan sering tidak ada. Bisa juga ada, tetapi bentuknya lain dari dugaanmu: tiga jam menunggu data uji, misalnya, dan bukan tiga jam bermalas-malasan.',
          'Kalau ternyata memang ada waktu yang kamu habiskan untuk hal yang tidak ingin kamu lakukan, catat itu dengan nada yang sama datarnya. “Empat jam membaca linimasa” adalah kalimat yang bisa ditindaklanjuti. “Aku payah” tidak bisa.',
          'Untuk Jumat ini cukup satu kalimat kejutan. Senin pagi, ketika kepala sudah segar, baca lagi kalimat itu dan putuskan satu perubahan. Keputusan yang dibuat pukul lima sore di akhir minggu cenderung terlalu keras, dan biasanya tidak bertahan sampai Rabu.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w06-21-dari-rasa-menjadi-angka',
    title: '“Aku Sibuk Terus” Sulit Dibantu, “Lima Jam” Bisa',
    excerpt: 'Keluhan tanpa ukuran hanya bisa ditanggapi dengan simpati. Begitu punya jumlah dan sebab, ia berubah menjadi hal yang bisa dirundingkan dan diperbaiki.',
    tags: ['Pengukuran', 'Komunikasi'],
    lead: 'Ada dua kalimat yang menggambarkan minggu yang sama. Kalimat pertama membuat orang berkata “semangat ya”. Kalimat kedua membuat orang membuka kalender dan mencari jalan keluar.',
    sections: [
      { id: 'dua', title: 'Dua kalimat, dua tanggapan', body:
        chat('Keluhan yang sama, dicoba dua kali', 'Yang berubah hanya ukurannya. Tanggapan yang mungkin muncul ikut berubah.',
          { who: 'Kamu, Senin', text: 'Aku sibuk terus, tugasnya jadi mundur.', me: true },
          { who: 'Pemimpin tim', text: 'Iya, semua lagi padat. Semangat ya.' },
          { who: 'Kamu, Kamis', text: 'Minggu lalu lima jamku habis menunggu izin data. Empat kali, orangnya sama.', me: true },
          { who: 'Pemimpin tim', text: 'Lima jam? Coba kita minta akses tetap saja.' }) +
        p('Pemimpin tim di hari Senin tidak sedang cuek. Ia memang tidak punya apa pun untuk dipegang. “Sibuk” tidak menunjuk ke tempat tertentu, sehingga satu-satunya yang bisa diberikan adalah dukungan.',
          'Pada hari Kamis ada jumlah, ada sebab, dan ada pola yang berulang. Tiga pegangan itu langsung mengarah ke satu tindakan.') },
      { id: 'mengapa', title: 'Mengapa angka mengubah percakapan', body:
        p('Rasa punya kelemahan yang wajar: ia menjumlahkan segalanya menjadi satu warna. Sembilan gangguan kecil dan satu rapat panjang bisa menghasilkan kelelahan yang sama, padahal obatnya berbeda.',
          'Catatan memecah warna itu menjadi bagian-bagian. Setelah terpecah, tiga hal menjadi mungkin. Kamu bisa membandingkan, misalnya menunggu lebih besar daripada rapat. Kamu bisa memilih, karena tidak semua bagian perlu diurus. Dan kamu bisa memeriksa lagi nanti, apakah lima jam itu turun menjadi dua.',
          'Hal terakhir sering terlupa. Tanpa ukuran awal, setiap perbaikan dinilai dari suasana hati. Akses tetap sudah diberikan, tetapi minggunya kebetulan ramai, lalu orang menyimpulkan “tidak ada bedanya”.') },
      { id: 'dapur', title: 'Hal yang sama terjadi di dompet', body:
        p('Kamu mungkin mengenal polanya dari uang belanja. “Kok gaji cepat habis ya” adalah kalimat yang bisa diulang setiap bulan selama bertahun-tahun tanpa ada yang berubah.',
          'Lalu suatu bulan pengeluarannya dicatat. Ternyata beras dan listrik wajar. Yang besar adalah ongkos kirim makanan, karena pesannya sering dan jumlahnya kecil-kecil. Tidak ada satu pun transaksi yang terasa boros, sehingga tidak ada yang teringat.') +
        dots('Yang teringat dan yang menghabiskan', 'Contoh gambaran kasar. Barang besar mudah diingat, barang kecil yang berulang mudah lolos.',
          ['Beli sepatu', 5, 'Sekali, besar, teringat berbulan-bulan'],
          ['Belanja mingguan', 3, 'Rutin dan direncanakan'],
          ['Ongkos kirim makanan', 1, 'Kecil, sering, hampir tak teringat']) +
        p('Pertanyaan dua menit dari rekan persis seperti ongkos kirim itu. Satu tidak terasa. Dua puluh dalam seminggu, ditambah waktu untuk kembali ke pikiran semula, sudah menjadi bagian yang nyata dari harimu.') },
      { id: 'patah', title: 'Tempat prinsip ini patah', body:
        p('Angka juga punya cara sendiri untuk menipu. Ada tiga keadaan yang perlu kamu waspadai.') +
        ul(`${b('Angka tanpa sebab.')} “Rapat delapan jam” belum mengatakan apa-apa. Bisa jadi enam jam di antaranya menghemat banyak salah paham. Sertakan isinya, baru bahas.`,
          `${b('Angka yang terlalu teliti.')} Menulis “4 jam 47 menit” memberi kesan pasti pada catatan yang setengahnya dari ingatan. “Sekitar lima jam” lebih jujur dan lebih sulit diperdebatkan.`,
          `${b('Hal penting yang tidak punya jam.')} Rasa enggan bertanya kepada rekan senior atau suasana rapat yang tegang tidak muncul di tabel. Kalau kamu hanya mengurus yang terhitung, persoalan itu akan terus berjalan.`) +
        p('Jadi perlakukan angka sebagai pembuka obrolan. Ia menunjukkan ke mana harus melihat, dan keputusan tetap diambil setelah tempat itu benar-benar dilihat.') },
      { id: 'pakai', title: 'Rumus kecil untuk keluhan berikutnya', body:
        p('Lain kali kamu ingin berkata “sibuk”, coba isi pola ini:') +
        fig('Dari keluhan ke permintaan', 'Kotak terakhir boleh kosong. Kamu tidak wajib datang membawa solusi.',
          row(node('Jumlah', 'Sekitar lima jam'), arr(), node('Sebab', 'Menunggu izin data'), arr(), node('Pola', 'Empat kali, pintu sama', true), arr(), node('Usul', 'Akses tetap'))) +
        p('Kalau jumlahnya belum ada, kamu cukup menghitung satu jenis kejadian selama beberapa hari. Satu garis di kertas setiap kali terjadi. Tidak perlu tabel lengkap.',
          'Kalau setelah dihitung ternyata kecil, itu juga hasil yang bagus. Kamu baru saja menemukan bahwa hal yang paling menjengkelkan belum tentu yang paling memakan waktu, dan tenagamu bisa dipakai untuk yang lain.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w06-22-catatan-waktu-dan-pengawasan',
    title: 'Mitos: Mencatat Waktu Berarti Sedang Diawasi',
    excerpt: 'Kecurigaan pada catatan waktu punya alasan yang kuat. Yang menentukan adalah siapa pembacanya dan untuk apa. Cara membedakan, dan cara menjaga catatanmu.',
    tags: ['Budaya tim', 'Kepercayaan'],
    lead: 'Begitu seseorang mengusulkan “bagaimana kalau kita catat waktu kerja”, suasana ruangan berubah. Ada yang bercanda soal mesin absen. Yang lain mendadak sibuk dengan ponselnya.',
    sections: [
      { id: 'wajar', title: 'Kecurigaan yang masuk akal', body:
        p('Bayangkan tim aplikasi koperasi simpan pinjam. Suatu pagi ada formulir baru: isi kegiatanmu setiap tiga puluh menit, kumpulkan hari Jumat. Tidak ada penjelasan untuk apa.',
          'Orang yang curiga di sini tidak berlebihan. Formulir tanpa alasan biasanya punya alasan yang tidak ingin disebutkan. Mungkin akan ada peringkat. Mungkin akan ada pengurangan orang. Ketika nasib bisa bergantung pada isinya, setiap orang yang waras akan mengisi dengan hati-hati.',
          'Jadi mitos ini lahir dari pengalaman nyata. Yang keliru adalah melebarkannya: karena catatan untuk atasan pernah terasa mengancam, semua catatan waktu dianggap sama, termasuk yang ditulis di kertasmu sendiri.') },
      { id: 'aman', title: 'Apa yang terjadi pada data yang ditakuti', body:
        p('Catatan yang dipakai untuk menilai orang pelan-pelan berhenti menggambarkan kenyataan. Tidak perlu ada yang berbohong terang-terangan. Cukup pembulatan kecil ke arah yang aman.') +
        vs('Baris yang sama, dua pembaca', 'Dibaca sendiri', 'Dibaca penilai',
          ['Bingung 2 jam di modul bunga', 'Analisis modul bunga'],
          ['Menunggu jawaban, baca berita', 'Koordinasi'],
          ['Bantu teller pasang printer', 'Tidak ditulis, takut ditanya'],
          ['Salah hapus data uji', 'Pemeliharaan data']) +
        p('Kolom kanan terlihat rapi dan tidak berguna. Kebingungan di modul bunga adalah tanda bahwa kodenya perlu dijelaskan. Printer teller adalah tanda bahwa ada pekerjaan tanpa pemilik. Dua petunjuk terbaik di minggu itu hilang karena penulisnya melindungi diri.') },
      { id: 'harga', title: 'Harga kalau kamu menolak semua catatan', body:
        p('Menolak mencatat untuk atasan bisa jadi pilihan sehat. Menolak mencatat untuk diri sendiri ada ongkosnya: kamu kehilangan satu-satunya saksi yang berpihak pada kenyataan.',
          'Saat rencana meleset, orang lain akan menebak sebabnya, dan tebakan termudah adalah kamu lambat. Tanpa catatan, kamu hanya bisa menjawab dengan perasaan. Dengan catatan, kamu bisa berkata bahwa dua hari minggu itu terpakai untuk gangguan cetak buku tabungan, lengkap dengan harinya.',
          'Ada juga ongkos yang lebih sunyi. Tanpa bukti, kamu cenderung mempercayai tuduhanmu sendiri.') },
      { id: 'ganti', title: 'Tanyakan tiga hal, jangan satu', body:
        p('Pertanyaan “ini mengawasi atau tidak” terlalu besar untuk dijawab. Pecah menjadi tiga yang lebih kecil:') +
        table(['Pertanyaan', 'Cenderung aman', 'Perlu dibicarakan dulu'],
          ['Siapa yang membaca?', 'Kamu sendiri', 'Orang yang menentukan gajimu'],
          ['Dalam bentuk apa?', 'Jumlah satu tim', 'Rincian per nama'],
          ['Untuk keputusan apa?', 'Memperbaiki rencana', 'Tidak dijelaskan']) +
        p('Untuk catatan pribadimu, jawabannya sudah jelas dari awal. Kertasnya milikmu. Kalau suatu hari ada bagian yang berguna bagi tim, kamu yang memilih mana yang keluar. Sering kali cukup satu angka: “Minggu lalu sekitar enam jam habis untuk pertanyaan soal cetak buku tabungan.” Sisanya tetap di laci.',
          'Simpan juga di tempat yang sesuai. Kalau kamu menulisnya di dokumen kantor yang bisa dibuka siapa saja, kamu tanpa sadar sudah memilih pembacanya.') },
      { id: 'benar', title: 'Saat mitosnya ternyata benar', body:
        p('Kadang catatan waktu memang alat pengawasan, dan menyebutnya “cuma untuk evaluasi” tidak mengubah isinya. Tandanya: hasilnya ditampilkan sebagai peringkat, celah setengah jam ditanyakan, atau orang yang menolak dianggap menyembunyikan sesuatu.',
          'Ada juga catatan resmi yang sah dan perlu, misalnya jam kerja yang ditagihkan kepada klien atau catatan lembur untuk pembayaran. Aturannya terbuka dan kamu tahu akibatnya. Isi dengan benar, dan jangan mencampurnya dengan catatan pribadimu yang penuh kebingungan dan salah langkah.',
          'Bila kamu yang memimpin tim dan ingin memahami beban kerja, mulai dari arah sebaliknya. Catat minggumu sendiri dulu, tunjukkan hasilnya termasuk bagian yang memalukan, lalu tawarkan orang lain mencoba untuk diri mereka. Minta hanya satu hal: kejutan terbesar yang mereka bersedia ceritakan. Kamu akan mendapat lebih sedikit angka, dan jauh lebih banyak kebenaran.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w06-23-lembar-lima-hari',
    title: 'Membuat Lembar Lima Hari dengan Kertas dan Pulpen',
    excerpt: 'Panduan mencatat waktu tanpa aplikasi, dari menyiapkan kertas sampai memilih satu perubahan, dikerjakan pada contoh minggu di tim aplikasi sekolah.',
    tags: ['Manajemen waktu', 'Template'],
    lead: 'Aplikasi pencatat waktu meminta akun, proyek, dan label sebelum kamu menulis satu kata pun. Kertas hanya meminta pulpen. Untuk percobaan lima hari, itu keunggulan yang sulit dikalahkan.',
    sections: [
      { id: 'siap', title: 'Persiapan lima menit', body:
        p('Lipat selembar kertas menjadi lima bagian, satu untuk tiap hari. Taruh di tempat yang tersentuh tangan, misalnya di antara keyboard dan mouse. Kertas di dalam laci akan tetap di dalam laci.',
          'Di baliknya, tulis dua tebakan sebelum mulai: berapa jam kamu akan menulis kode minggu ini, dan kegiatan lain apa yang akan paling besar. Lalu balik kertasnya dan jangan dilihat lagi sampai Jumat. Menebak setelah melihat hasil tidak ada gunanya, karena kamu akan merasa sudah tahu sejak awal.') },
      { id: 'catat', title: 'Mencatat sepanjang hari', body:
        p('Contoh berikut dari tim yang merawat aplikasi rapor dan absensi sekolah. Begini satu hari yang wajar:') +
        pre('SELASA\n08.10  kode rapor\n08.50  bu guru: lupa sandi\n09.00  rapat pagi\n09.25  kode rapor\n10.05  guru lain: lupa sandi\n10.20  periksa kode absen\n11.30  (lupa)\n13.00  kode rapor\n14.40  tunggu data nilai\n15.30  bantu rekan, laptop\n16.10  kode rapor') +
        p('Tidak ada jam selesai, karena jam mulai baris berikutnya sudah menunjukkannya. Yang terlupa ditulis apa adanya. Setiap baris butuh beberapa detik saja.',
          'Patokan kapan harus menulis: ketika yang ada di layar atau di kepalamu berganti urusan. Membuka tab dokumentasi untuk kode yang sama tidak dihitung pindah. Membalas pertanyaan guru soal kata sandi dihitung, walaupun hanya tiga menit.') },
      { id: 'jumlah', title: 'Mengelompokkan di hari Jumat', body:
        p('Pakai enam kelompok saja: kode, rapat, periksa kode, menunggu, membantu, lain-lain. Lebih dari itu, kamu akan menghabiskan waktu memutuskan masuk ke mana. Ini hasil contohnya, disandingkan dengan tebakan hari Senin.') +
        table(['Kelompok', 'Tebakan', 'Catatan'],
          ['Kode', '25 jam', '15 jam'],
          ['Rapat', '6 jam', '6 jam'],
          ['Periksa kode', '3 jam', '5 jam'],
          ['Menunggu', '1 jam', '3 jam'],
          ['Membantu', '3 jam', '9 jam'],
          ['Lain-lain', '2 jam', '2 jam']) +
        p('Kode memang jauh di bawah dugaan, tetapi itu akibat. Lingkari angka yang menjelaskan: membantu, tiga kali lipat dari tebakan. Lalu baca ulang baris-baris di kelompok itu. Dalam contoh ini, separuh lebih berisi hal yang sama, yaitu guru yang lupa kata sandi.') },
      { id: 'ubah', title: 'Dari satu lingkaran ke satu perubahan', body:
        p('Sekarang tanyakan empat hal berurutan pada angka yang dilingkari. Berhenti pada jawaban “bisa” yang pertama.') +
        ol(`${b('Bisa dihilangkan?')} Kalau guru bisa mengatur ulang sandinya sendiri lewat surel, sebagian besar pertanyaan tidak akan lahir.`,
          `${b('Bisa dipermudah?')} Kalau fitur itu belum ada, satu halaman petunjuk untuk petugas tata usaha sudah mengurangi banyak.`,
          `${b('Bisa dikumpulkan?')} Jawab semua urusan sandi pukul 11 dan 15, kecuali yang menghalangi guru mengajar.`,
          `${b('Kalau tidak, bisa diberi tempat?')} Sisihkan sembilan jam itu di rencana, supaya janjimu berhenti meleset.`) +
        p('Pilih satu saja. Mengubah tiga hal sekaligus membuatmu tidak tahu mana yang bekerja, dan biasanya berakhir dengan tidak satu pun bertahan.') },
      { id: 'macet', title: 'Kalau prosesnya tersendat', body:
        ul('Lupa mencatat setengah hari: lanjutkan dari sekarang. Tiga hari yang jujur sudah memberi gambaran.',
          'Barisnya terlalu banyak: gabungkan gangguan di bawah lima menit menjadi garis tegak di pinggir kertas, lalu hitung garisnya.',
          'Merasa berubah karena mencatat: wajar. Orang memang sedikit lebih tertib saat ada kertas di samping tangannya. Anggap hasilnya versi rapi dari minggumu.',
          'Minggunya luar biasa kacau: selesaikan saja, lalu tulis “minggu rilis” di pojok supaya nanti kamu tidak menganggapnya kebiasaan.') +
        checks('Lembar lima hari',
          'Dua tebakan sudah ditulis di balik kertas sebelum mulai.',
          'Kertasnya ada di samping keyboard, tidak di laci.',
          'Setiap baris hanya berisi jam dan dua atau tiga kata.',
          'Celah ditulis “lupa”, tidak dikarang.',
          'Jumat: enam kelompok, dibulatkan ke setengah jam.',
          'Satu angka dilingkari dan barisnya dibaca ulang.',
          'Satu perubahan dipilih untuk minggu berikutnya.') +
        p('Setelah perubahan berjalan dua atau tiga minggu, kamu cukup menghitung kelompok yang tadi dilingkari. Tidak perlu mengulang seluruh lembarnya.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w06-24-tebak-jam-menulis-kode',
    title: 'Berapa Jam Kamu Benar-Benar Menulis Kode?',
    excerpt: 'Latihan menebak sebelum membuka kalender. Selisih antara tebakan dan kenyataan menunjukkan pekerjaan mana yang selama ini tidak kamu anggap bekerja.',
    tags: ['Refleksi diri', 'Estimasi'],
    lead: 'Jangan buka kalender dulu. Ambil sesuatu untuk menulis, lalu jawab dengan angka pertama yang muncul: dari seluruh jam kerjamu tujuh hari terakhir, berapa yang dipakai menulis kode?',
    sections: [
      { id: 'tebak', title: 'Dua tebakan', body:
        p('Tulis angka itu. Kalau pekerjaan utamamu lain, ganti “menulis kode” dengan inti pekerjaanmu: merancang layar, menguji, atau menulis dokumen.',
          'Sekarang tebakan kedua. Kegiatan apa yang mengambil bagian terbesar dari sisanya? Satu saja, dan jangan dijawab “macam-macam”. Kalau kamu kesulitan memilih, tulis itu juga. Kesulitan menjawab sudah merupakan jawaban.',
          'Terakhir, beri keterangan seberapa yakin kamu: yakin, setengah yakin, atau asal tebak. Simpan ketiganya. Setelah itu baru kita bongkar.') },
      { id: 'tiga', title: 'Uji cepat dengan jejak yang sudah ada', body:
        p('Kamu tidak perlu mencatat seminggu penuh untuk memeriksa tebakan ini secara kasar. Jejaknya sudah tersebar di alat yang kamu pakai setiap hari.') +
        table(['Buka ini', 'Lihat ini', 'Biasanya terlupa'],
          ['Kalender', 'Jumlah jam rapat', 'Sela pendek antara dua rapat'],
          ['Riwayat commit', 'Hari yang sunyi', 'Apa yang terjadi hari itu'],
          ['Percakapan kerja', 'Pertanyaan yang kamu jawab', 'Waktu kembali ke tugas semula'],
          ['Permintaan tinjauan', 'Kode yang kamu periksa', 'Yang dibaca dua kali']) +
        p('Ambil contoh orang yang merawat aplikasi perpustakaan kota. Tebakannya dua puluh lima jam. Kalendernya menunjukkan sembilan jam rapat. Percakapannya penuh pertanyaan petugas tentang denda. Ada dua pagi tanpa commit, dan setelah diingat-ingat, ternyata dipakai menelusuri buku yang tercatat dipinjam dua orang sekaligus. Perkiraan yang lebih jujur jatuh di antara dua belas dan enam belas.') +
        range('Tebakan dan perkiraan ulang', 'Contoh satu minggu. Perkiraan kedua ditulis sebagai rentang karena jejaknya memang tidak lengkap.', 'jam', 40,
          { name: 'Tebakan pertama', from: 25, to: 25 },
          { name: 'Setelah melihat jejak', from: 12, to: 16 },
          { name: 'Rapat di kalender', from: 9, to: 9 }) },
      { id: 'baca', title: 'Apa kata selisihnya', body:
        ul(`${b('Tebakanmu jauh lebih tinggi.')} Kemungkinan kamu menghitung jam yang kamu niatkan untuk kode. Rencana di kepalamu masih memakai angka itu, jadi janji berikutnya berisiko meleset dengan cara yang sama.`,
          `${b('Tebakanmu lebih rendah.')} Mungkin gangguan terasa lebih besar daripada durasinya karena datang di saat yang salah. Yang perlu dibenahi bisa jadi letaknya, misalnya dua rapat yang membelah pagi.`,
          `${b('Tebakanmu hampir tepat.')} Kamu mengenali minggumu dengan baik. Pakai keahlian itu untuk rencana tim, karena rekanmu mungkin masih merencanakan dari harapan.`,
          `${b('Kamu tidak bisa menebak sama sekali.')} Minggumu mungkin terlalu terpotong untuk diingat sebagai cerita. Ini saat yang tepat mencoba mencatat beberapa hari.`) },
      { id: 'nilai', title: 'Pertanyaan yang lebih dalam', body:
        p('Selisih angka hanya pintu masuk. Coba jawab empat pertanyaan ini dengan satu kalimat masing-masing.') +
        ol('Dari semua kegiatan selain kode, mana yang tetap kamu anggap “kerja sungguhan”? Mana yang tidak? Atas dasar apa kamu memisahkannya?',
          'Kalau kegiatan terbesar kedua itu berhenti sebulan, siapa yang pertama kali mengeluh?',
          'Apakah kamu ingin jam menulis kode bertambah, atau kamu hanya merasa seharusnya begitu?',
          'Kapan terakhir kali kamu punya dua jam tanpa terpotong? Apa yang membuatnya mungkin?') +
        p('Pertanyaan ketiga patut dipikirkan pelan-pelan. Semakin lama kamu berada di sebuah tim, wajar bila lebih banyak waktumu dipakai untuk memeriksa, menjelaskan, dan memutuskan. Jam kode yang turun bisa berarti kamu terjebak urusan yang tidak perlu. Bisa juga berarti orang lain sekarang bekerja lebih cepat karena kamu ada. Hanya jawaban nomor dua yang bisa membedakannya.') },
      { id: 'angka', title: 'Jangan mencari angka ideal', body:
        p('Setelah latihan ini biasanya muncul keinginan untuk tahu berapa jam yang “normal”. Lebih baik jangan dikejar. Angka orang yang sendirian membangun aplikasi baru tidak bisa disandingkan dengan angka orang yang menjaga sistem lama bersama lima bagian lain.',
          'Bandingkan dengan kebutuhanmu sendiri. Apakah jam yang ada cukup untuk hal yang kamu janjikan? Kalau cukup, tidak ada yang rusak, berapa pun jumlahnya. Kalau tidak cukup, hanya ada dua arah: kurangi yang lain, atau kurangi janjinya.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pakai angka hasil perkiraan ulang saat kamu menaksir tugas berikutnya. Misalnya tugas itu butuh sepuluh jam menulis kode, dan kamu punya sekitar empat belas jam kode dalam seminggu. Maka jawaban yang masuk akal adalah “sekitar empat hari kerja”, bukan “besok lusa”.',
          'Tulis tebakanmu yang baru di tempat yang akan kamu temukan lagi bulan depan. Ulangi permainan yang sama saat itu. Kamu akan tahu apakah yang berubah minggumu, atau hanya caramu melihatnya.') },
    ],
  },
];
