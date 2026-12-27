import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, hub, cycle, receipt, fig, node, arr, row, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w50-07-sebentar-lagi-kita-tidak-dibutuhkan',
    title: '“Sebentar Lagi Kita Tidak Dibutuhkan”, Lalu Kamu Ngebut',
    excerpt: 'Rasa takut digantikan alat sering dijawab dengan menghasilkan lebih banyak. Masalahnya, jumlah adalah hal yang paling mudah dibuat oleh alat itu.',
    tags: ['Asisten AI', 'Karier'],
    lead: 'Seseorang di tim mengucapkannya sambil memutar kursi, setengah bercanda. Tidak ada yang membantah, dan kalimat itu ikut pulang bersamamu.',
    sections: [
      { id: 'kalimat', title: 'Kalimat yang sulit dibantah', body:
        p('“Kalau hari ini lima baris muncul sendiri, besok lima ratus. Sebentar lagi kita tidak dibutuhkan.” Kalimat seperti ini terdengar kuat karena separuhnya memang teramati. Alatnya nyata, dan kemampuannya bertambah.',
          'Separuh sisanya adalah ramalan. Tidak ada yang tahu pasti bentuk pekerjaan ini beberapa tahun lagi, termasuk orang yang mengatakannya dengan yakin ke arah mana pun. Rasa cemasnya sah. Yang perlu dijaga adalah apa yang kamu lakukan karenanya besok pagi.') },
      { id: 'identitas', title: 'Kenapa kalimat itu kena di dada', body:
        p('Kalau bertahun-tahun kamu bangga karena mengetik cepat, hafal pintasan papan ketik, dan bisa menulis fungsi tanpa membuka dokumentasi, maka alat yang mengetik lebih cepat terasa menyerang dirimu. Kehilangannya nyata, walaupun gajimu belum berubah.',
          'Coba perhatikan bahwa kebanggaan itu dibangun di atas bagian pekerjaan yang ' + b('paling terlihat') + '. Orang lain bisa melihatmu mengetik. Mereka tidak bisa melihat keputusan untuk membuang ide yang buruk pada pukul sepuluh pagi, padahal keputusan itulah yang menyelamatkan proyeknya.') +
        hub('Isi pekerjaan di sekitar kode', 'Mengetik ada di dalamnya, dikelilingi bagian yang jarang diakui sebagai kerja.', 'Perubahan yang benar', 'sampai ke orang yang membutuhkannya',
          ['Mencari tahu', 'Apa yang diminta, dan mengapa'], ['Membaca', 'Kode lama, dokumen, pesan galat'], ['Mengetik', 'Menuangkan keputusan'],
          ['Menguji', 'Mencari keadaan yang gagal'], ['Menjelaskan', 'Kepada rekan dan pemakai'], ['Menolak', 'Membuang jalan yang keliru']) },
      { id: 'ngebut', title: 'Reaksi yang paling umum: ngebut', body:
        p('Rasa takut ingin segera diberi bukti. Bukti yang paling cepat dihasilkan adalah jumlah. Usulan diterima satu demi satu, tiket tutup dua kali lipat, papan tugas tampak indah, atasan senang. Untuk beberapa hari, cemasnya reda.',
          'Lihat apa yang sedang kamu latih selama itu. Kamu melatih jempol menekan Tab. Kamu bersaing dengan alat di lintasan yang dibuat untuknya.') +
        cycle('Putaran yang memberi makan dirinya sendiri', 'Setiap putaran terasa produktif. Yang menipis adalah pengertianmu.', 'cemas',
          ['Takut tergantikan', 'dan ingin membuktikan diri.'],
          ['Menerima lebih banyak', 'supaya jumlahnya naik.'],
          ['Membaca lebih sedikit', 'karena waktunya habis.'],
          ['Tidak bisa menjelaskan', 'kode dengan nama sendiri.'],
          ['Merasa makin mudah diganti', 'dan kembali ke awal.']) +
        p('Langkah keempat biasanya yang pertama kali terasa. Seseorang bertanya mengapa sebuah fungsi ditulis begitu, dan kamu membacanya seperti orang luar.') +
        p('Ngebut juga menular. Satu orang menutup tiket dua kali lipat, orang lain merasa harus menyusul, dan tinjauan kode menjadi formalitas karena antreannya terlalu panjang. Dalam suasana seperti itu, orang yang berhenti untuk bertanya terlihat seperti penghambat.') },
      { id: 'keluar', title: 'Menguatkan bagian yang masih menunggu', body:
        p('Putaran itu bisa dipotong pada langkah kedua. Kalau alat memberimu waktu, belanjakan sebagian untuk hal yang tidak ikut selesai ketika kodenya muncul. Tiga contoh yang bisa dimulai tanpa izin siapa pun:') +
        ul(b('Pengertian tentang bidangnya.') + ' Kalau kamu membuat aplikasi klinik, pahami bagaimana antrean pagi berjalan dan siapa yang kewalahan.',
          b('Kemampuan memeriksa.') + ' Latih menemukan kasus yang tidak terpikir oleh kode maupun tesnya.',
          b('Kemampuan menjelaskan.') + ' Tulis alasan sebuah keputusan dalam tiga kalimat yang dimengerti orang di luar tim.') +
        p('Ketiganya berguna dengan alat apa pun, dan tetap berguna seandainya ramalan yang paling muram ternyata meleset. Itu ciri investasi yang masuk akal ketika masa depan belum jelas.') +
        p('Mulai dari yang paling dekat dengan pekerjaanmu sekarang. Kalau besok kamu mengubah halaman pendaftaran, habiskan dua puluh menit melihat orang memakainya sebelum menyentuh kode.') },
      { id: 'jujur', title: 'Yang tidak bisa dijanjikan', body:
        p('Tulisan ini tidak menjanjikan bahwa semua orang akan aman asalkan rajin berpikir. Sebagian tugas memang akan menyusut. Sebagian perusahaan akan menghitung dari jumlah baris, dan orang baik bisa terkena keputusan yang kurang bijak. Mengatakan sebaliknya hanya akan membuatmu merasa bersalah kalau hal buruk terjadi.',
          'Ada juga masa ketika bekerja lebih cepat memang dibutuhkan. Kalau rilis menjelang hari besar tinggal dua hari, percepat, dan pakai semua bantuan yang ada. Bedakan saja ' + b('kecepatan karena tenggat') + ' dan ' + b('kecepatan karena takut') + '. Yang pertama punya tanggal selesai. Yang kedua tidak pernah merasa cukup.') +
        p('Dua kecepatan itu boleh kamu tanyakan langsung kepada dirimu setiap sore.') },
      { id: 'pagi', title: 'Pertanyaan untuk besok pagi', body:
        p('Kecemasan tentang tahun-tahun mendatang terlalu besar untuk dikerjakan. Kecilkan menjadi satu hari: dari semua yang akan kulakukan besok, mana yang membutuhkan aku mengerti sesuatu?',
          'Kerjakan bagian itu lebih dulu, saat tenagamu masih utuh. Sisanya boleh kamu serahkan kepada alat dengan hati lebih ringan. Kalimat rekanmu mungkin masih terngiang, dan tidak apa-apa. Kamu sudah punya hal lain untuk dikerjakan selain mendengarkannya.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w50-08-kode-sendiri-terasa-asing',
    title: 'Namamu di Riwayat, Isinya Terasa Milik Orang Lain',
    excerpt: 'Rekan bertanya kenapa sebuah fungsi ditulis begitu. Namamu tercatat tiga hari lalu, tetapi kamu membacanya seperti orang baru. Lakukan ini dulu.',
    tags: ['Asisten AI', 'Membaca kode'],
    lead: 'Jumat sore, satu pertanyaan pendek, dan seseorang berdiri di samping kursimu. Kamu membaca fungsinya sampai bawah, lalu diam-diam kembali ke atas.',
    sections: [
      { id: 'momen', title: 'Mengenali momennya', body:
        p('Semua orang pernah lupa kodenya sendiri. Kode dari enam bulan lalu wajar terasa asing. Yang ini berbeda: tanggalnya baru tiga hari yang lalu.',
          'Misalnya di aplikasi antrean klinik. Fungsinya mengurutkan pasien, dan ada pengecualian yang menempatkan pasien kontrol di belakang pasien baru. Namamu tertera. Kamu tidak ingat pernah memutuskan hal itu, karena memang tidak pernah.') +
        chat('Di samping kursi', 'Jeda di antara dua kalimat terakhir terasa lebih panjang daripada kenyataannya.',
          { who: 'Rekan', text: 'Ini kenapa pasien kontrol ditaruh di belakang?' },
          { who: 'Kamu', text: 'Sebentar ya, kubaca dulu.', me: true },
          { who: 'Rekan', text: 'Bukannya kamu yang menulis?' }) },
      { id: 'beda', title: 'Lupa berbeda dengan belum pernah tahu', body:
        p('Pada kode lama, pengertiannya pernah ada lalu memudar. Begitu membaca beberapa baris, ingatan ikut kembali: “Oh iya, waktu itu dokternya minta begini.”',
          'Pada kode yang diterima tanpa dibaca, tidak ada yang kembali. Kamu sedang membacanya untuk pertama kali, dengan beban tambahan bahwa semua orang mengira ini yang kedua. Rasa malu itulah yang mendorong orang melakukan hal terburuk pada saat ini: ' + b('mengarang alasan') + '.') +
        vs('Dua jenis asing', 'Lupa', 'Belum pernah tahu',
          ['Terasa kenal setelah beberapa baris', 'Tetap datar sampai baris terakhir'],
          ['Alasannya bisa dilacak ke percakapan', 'Tidak ada percakapan untuk dilacak'],
          ['Cukup menyegarkan ingatan', 'Perlu memeriksa apakah aturannya benar']) +
        p('Ada ujian cepat untuk membedakannya. Tutup layar dan sebutkan dengan siapa kamu membicarakan bagian ini. Kalau ada nama atau percakapan yang muncul, kamu kemungkinan hanya lupa. Kalau yang muncul cuma ingatan tentang menekan Tab, kamu sedang berada di kolom kanan, dan membaca ulang saja tidak akan cukup. Kode bisa menjelaskan apa yang dilakukannya. Ia tidak bisa menjelaskan mengapa klinik menghendakinya.') },
      { id: 'jangan', title: 'Jangan menambal dengan tebakan', body:
        p('“Mungkin supaya pasien baru cepat didata” terdengar masuk akal. Rekanmu akan mengangguk dan membawa kalimat itu pergi. Seminggu kemudian tebakan spontan tadi sudah berubah menjadi kebijakan klinik, tertulis di dokumen, dengan namamu sebagai sumbernya.',
          'Kejujuran di sini jauh lebih murah:') +
        quote('“Bagian ini usulan asisten yang kuterima tanpa menelusuri alasannya. Aku belum tahu apakah urutannya benar. Beri aku lima belas menit, nanti kukabari.”') +
        p('Kalimat itu memang tidak nyaman diucapkan. Isinya memberi rekanmu tiga hal yang ia butuhkan: status sebenarnya, siapa yang mengurus, dan kapan kabarnya datang.') },
      { id: 'menit', title: 'Lima belas menit berikutnya', body:
        story('Mengejar pengertian yang tertinggal', 'Mulai dari akibat ke pasien, baru turun ke kode.',
          { at: 'Menit 0–3', title: 'Lihat akibatnya', text: 'Siapa yang menunggu lebih lama karena pengecualian ini? Sudah tayang atau belum?', tag: 'paling penting' },
          { at: 'Menit 3–7', title: 'Telusuri asalnya', text: 'Baca tiket dan percakapanmu dengan asisten. Adakah permintaan soal pasien kontrol?' },
          { at: 'Menit 7–10', title: 'Tanya orang loket', text: 'Satu kalimat: “Pasien kontrol biasanya dipanggil setelah pasien baru, atau sesuai jam datang?”' },
          { at: 'Menit 10–15', title: 'Putuskan', text: 'Aturannya ada: tulis alasannya. Tidak ada: hapus pengecualiannya, tambah tes.', mood: 'up' }) +
        p('Kalau sudah tayang dan merugikan pasien, langkah menahan kerusakan maju ke depan. Kembalikan dulu ke urutan lama, baru cari penjelasannya.') +
        p('Setelah selesai, hampiri lagi rekanmu dan tutup pertanyaannya. Jawaban yang datang lima belas menit kemudian dengan alasan yang benar akan lebih diingat daripada tebakan yang keluar dalam lima detik.') },
      { id: 'sekitar', title: 'Periksa tetangganya', body:
        p('Satu fungsi yang asing jarang sendirian. Hari ketika kamu menerimanya mungkin hari yang sibuk, dan potongan lain dari hari yang sama lewat dengan cara yang sama. Buka daftar perubahanmu pada hari itu, lalu tandai setiap berkas dengan satu dari tiga tanda: bisa kujelaskan, kira-kira tahu, atau gelap.',
          'Yang gelap tidak perlu dibereskan malam ini. Urutkan dari yang paling dekat dengan orang: jadwal, uang, data kesehatan. Jadwalkan satu berkas untuk Senin pagi. Berkas berikutnya menyusul.') +
        p('Beri tahu tim bahwa kamu sedang menelusuri. Cukup satu kalimat di percakapan bersama: “Aku sedang membaca ulang perubahan antrean hari Selasa, kalau menemukan urutan yang aneh tolong kabari.” Orang lain mungkin sudah melihat kejanggalan dan menyimpannya karena mengira itu disengaja. Kalimat pendek itu memberi mereka izin untuk bertanya sebelum pasien yang bertanya.') },
      { id: 'wajar', title: 'Kapan rasa asing ini boleh dibiarkan', body:
        p('Tidak setiap baris perlu bisa kamu ceritakan. Berkas konfigurasi hasil generator, kode yang dibuat otomatis dari skema, atau gaya tampilan halaman statis boleh tetap asing selama kamu tahu cara membuatnya ulang dan cara mengeceknya.',
          'Yang tidak boleh asing adalah ' + b('keputusan') + '. Kalau sebuah baris menentukan siapa didahulukan, siapa ditolak, atau siapa ditagih, harus ada manusia yang bisa menjawab “kenapa begitu?”. Pada Jumat sore seperti ini, manusia itu kebetulan kamu. Untungnya masih ada lima belas menit sebelum pulang.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w50-09-menguatkan-yang-tidak-ikut-dipercepat',
    title: 'Saat Alat Membuat Satu Bagian Murah, Bagian Lain Jadi Mahal',
    excerpt: 'Ketika mengetik kode menjadi ringan, nilai pekerjaan bergeser ke tempat lain. Memahami ke mana ia bergeser lebih berguna daripada berlomba cepat.',
    tags: ['Asisten AI', 'Karier'],
    lead: 'Setelah hampir semua orang punya kamera di saku, foto menjadi sangat murah. Foto yang tepat pada saat yang tepat tetap sulit didapat.',
    sections: [
      { id: 'prinsip', title: 'Nilai pindah ke bagian yang masih sulit', body:
        p('Sebuah pekerjaan terdiri atas beberapa bagian yang saling menunggu. Kalau salah satunya mendadak murah, orang tidak lagi membayar untuk bagian itu. Mereka mulai merasakan hambatan pada bagian yang tersisa.',
          'Prinsipnya: ' + b('ketika satu langkah dipercepat, hasil akhir ditentukan oleh langkah yang tidak ikut cepat.') + ' Menghasilkan lebih banyak di langkah yang sudah murah hampir tidak mengubah apa-apa. Tumpukannya hanya berpindah tempat.') +
        fig('Sumbatan yang bergeser', 'Kode mengalir lebih deras, lalu menumpuk di depan orang yang harus memastikan.',
          row(node('Memahami masalah', 'secepat biasanya'), arr(), node('Menulis kode', 'jauh lebih cepat'), arr(), node('Memastikan benar', 'antreannya di sini', true), arr(), node('Dipakai orang'))) +
        p('Pemilik warung makan memahami hal ini tanpa istilah apa pun. Membeli kompor kedua tidak menambah pelanggan yang dilayani kalau yang mencuci piring tetap satu orang. Makanan matang lebih cepat, lalu menunggu piring bersih. Orang yang ingin berguna di dapur itu sebaiknya melihat ke tempat cucian.') },
      { id: 'takut', title: 'Mengapa rasa takut menunjuk arah yang salah', body:
        p('Ketika merasa terancam, kita cenderung mempertahankan apa yang sedang diserang. Kalau yang ditiru alat adalah kecepatan mengetik, kita mempercepat ketikan. Reaksi ini wajar, seperti mengeratkan genggaman saat sesuatu mau diambil.',
          'Sayangnya, justru bagian yang diserang itulah yang harganya sedang turun. Dua kali lebih cepat di sana tidak menambah banyak, sebab alatnya bisa sepuluh kali lebih cepat besok. Sementara itu, langkah di sebelah kanan gambar tadi kekurangan orang.',
          'Rasa takut juga menyukai hasil yang bisa dihitung sore ini. Jumlah tiket naik dalam sehari. Pengertian tentang alur pembayaran naik dalam hitungan minggu, tanpa grafik. Jadi walaupun arahnya benar, ia terasa seperti tidak melakukan apa-apa.') +
        p('Karena itu, waspadai minggu ketika kamu merasa sangat produktif sekaligus sangat cemas. Dua perasaan itu jarang datang bersama kalau kerjamu memang menuju tempat yang tepat. Tanyakan apakah tambahan hasilmu benar-benar sampai kepada pemakai, atau hanya memperpanjang antrean orang yang harus memeriksanya. Jawabannya biasanya terlihat dari jumlah perubahan yang masih menunggu ditinjau.') },
      { id: 'lain', title: 'Penerjemah dan tukang foto', body:
        p('Penerjemah sudah lebih dulu berhadapan dengan mesin yang menghasilkan draf dalam sekejap. Untuk petunjuk pemakaian kipas angin, draf itu sering cukup. Untuk perjanjian sewa atau surat keterangan medis, orang masih mencari seseorang yang tahu bahwa satu kata bisa mengubah siapa yang menanggung biaya. Bagian yang diperebutkan bergeser dari menyalin kalimat ke memahami akibatnya.',
          'Fotografer mengalami versi lain. Tidak ada lagi orang yang membayar hanya karena seseorang memiliki kamera. Orang membayar karena ia tahu harus berdiri di mana ketika ijab kabul diucapkan, dan tahu kapan harus menyingkir.',
          'Pergeseran ini tidak selalu lembut. Ada yang kehilangan penghasilan karena bagian yang ia kuasai menyusut sebelum ia sempat berpindah. Prinsip ini menjelaskan arah, dan tidak menghapus kesulitan orang yang menempuhnya.') },
      { id: 'mengerti', title: 'Tiga jenis pengertian yang patut dikuatkan', body:
        table(['Pengertian tentang', 'Pertanyaan ujinya', 'Latihan kecil'],
          ['Apa yang diminta', 'Bisakah kamu menulis tujuannya tanpa menyebut fitur?', 'Tulis ulang satu tiket dalam bahasa pemakainya'],
          ['Mengapa begitu', 'Tahukah kamu cara lain yang pernah ditolak?', 'Tanyakan sejarah satu aturan kepada orang lama'],
          ['Akibat kalau salah', 'Siapa yang pertama kali akan tahu, dan bagaimana?', 'Telusuri satu keluhan sampai ke baris kodenya']) +
        p('Perhatikan kolom kanan. Semuanya bisa dikerjakan pada kode yang sudah ada, tanpa kursus dan tanpa menunggu proyek baru. Asisten AI malah bisa membantu, misalnya dengan menunjukkan tempat sebuah aturan dipakai. Ia mempercepat pencarian, dan kamu tetap yang harus paham pada akhirnya.') +
        p('Mulai dari baris yang pertanyaannya paling lama kamu jawab. Di sana latihan setengah jam biasanya sudah terasa hasilnya.') },
      { id: 'retak', title: 'Di mana prinsip ini berhenti berlaku', body:
        ul(b('Kalau kamu masih belajar mengetik.') + ' Pemula butuh jam terbang menulis kode sendiri. Kecepatan bukan tujuannya, keakraban iya. Melompati tahap itu membuat pengertianmu tidak punya pijakan.',
          b('Kalau organisasimu hanya menghitung jumlah.') + ' Nilainya sudah bergeser, tetapi penggarisnya belum. Kamu perlu membuat hasil pemeriksaanmu terlihat, atau kerjamu akan dianggap melambat.',
          b('Kalau alatnya berubah lagi.') + ' Bagian yang hari ini sulit bisa menjadi murah juga. Tidak ada tempat berdiri yang permanen, jadi tengok ulang sumbatannya sesekali.') },
      { id: 'pakai', title: 'Menemukan sumbatan di tempatmu', body:
        p('Ambil satu fitur terakhir yang kamu rilis. Tulis perkiraan berapa lama masing-masing bagiannya: menunggu jawaban, menulis, menunggu ditinjau, memperbaiki setelah tayang. Bagian terpanjang di luar menulis kode menunjukkan di mana satu jam tambahanmu paling berharga.',
          'Kalau jawabannya “menunggu kepastian aturan”, belajarlah bertanya lebih awal. Kalau “memperbaiki setelah tayang”, belajarlah memeriksa. Rasa takutnya mungkin tidak hilang, tetapi sekarang ia punya alamat.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w50-10-pekerjaan-programmer-adalah-mengetik',
    title: 'Mitos: Pekerjaan Programmer Adalah Mengetik Kode',
    excerpt: 'Kalau pekerjaanmu cuma mengetik, alat yang mengetik memang akan mengambil semuanya. Tengok lagi isi harimu kemarin sebelum percaya hitungan itu.',
    tags: ['Karier', 'Kebiasaan kerja'],
    lead: 'Di film, programmer adalah orang yang jarinya tidak pernah berhenti. Di kantor, programmer adalah orang yang menatap layar dua puluh menit, lalu menghapus satu baris.',
    sections: [
      { id: 'terasa', title: 'Dari mana kepercayaan ini datang', body:
        p('Mitos ini didukung oleh semua yang tampak. Alat kerja kita papan ketik. Hasil kerja kita berkas teks. Ketika keluarga bertanya apa pekerjaanmu, “bikin kode” adalah jawaban yang paling singkat.',
          'Perangkat kerja ikut memperkuatnya. Grafik kegiatan menghitung perubahan kode. Tidak ada kotak hijau untuk pagi yang dipakai memahami kenapa laporan keuangan dan laporan gudang berbeda. Bagian yang tidak tercatat pelan-pelan terasa seperti bukan pekerjaan.') },
      { id: 'jejak', title: 'Bongkar satu baris', body:
        p('Ambil perubahan yang sangat kecil di aplikasi pemesanan lapangan futsal: jam terakhir yang bisa dipesan diganti dari 22 ke 21. Satu angka. Sekarang susuri apa yang terjadi sebelum angka itu diketik.') +
        iceberg('Mengganti 22 menjadi 21', 'Bagian atas bisa ditulis siapa saja, termasuk alat. Bagian bawah yang membuat angkanya tepat.', 'Satu angka, dua ketukan',
          'Membaca keluhan warga soal lampu malam', 'Bertanya: berhenti main, atau berhenti pesan?', 'Menemukan pesanan jam 22 yang sudah dibayar', 'Memutuskan aturan berlaku mulai tanggal berapa', 'Menulis kabar untuk pelanggan tetap') +
        p('Mungkin seluruhnya makan waktu setengah hari, dan dua ketukan itu hanya bagian penutupnya. Kalau seseorang menghitung pekerjaanmu dari jumlah karakter, hari itu kamu hampir tidak bekerja.') +
        p('Tanyakan juga apa yang terjadi kalau bagian bawah itu dilewati. Angkanya tetap berubah menjadi 21, dan pada malam pertama ada satu tim futsal yang sudah membayar lalu diusir penjaga. Kodenya bekerja sempurna. Yang gagal adalah pekerjaan yang tidak pernah ditulis di tiket karena semua orang mengira tugasnya hanya mengganti angka.') },
      { id: 'biaya', title: 'Harga dari salah menakar diri', body:
        receipt('Yang dibayar kalau kamu percaya mitos ini', 'Sebagian besar tagihannya datang diam-diam.', 'pekerjaan yang terasa makin sempit',
          ['Bertanya terasa membuang waktu', 'salah bangun'],
          ['Membaca terasa bukan kerja', 'bug berulang'],
          ['Hari tanpa kode terasa gagal', 'rasa bersalah'],
          ['Belajar hanya soal pintasan', 'mudah tersaingi'],
          ['Alat baru terasa seperti vonis', 'cemas']) +
        p('Baris ketiga pantas dibahas. Banyak orang menutup hari dengan rasa malu karena “cuma rapat dan membaca”, padahal hari itu mereka mencegah tim membuat fitur yang salah. Rasa malu itu mendorong mereka mengetik sesuatu sebelum pulang, dan sesuatu itu sering harus dibuang esoknya.') },
      { id: 'ganti', title: 'Takaran yang lebih pas', body:
        p('Coba rumusan ini: pekerjaanmu adalah ' + b('membuat perubahan yang benar terjadi, dengan akibat yang bisa dipertanggungjawabkan') + '. Kode adalah salah satu caranya. Kadang caranya menghapus kode, mengubah pengaturan, atau membujuk orang agar tidak membangun apa pun.',
          'Dengan takaran itu, alat yang pandai mengetik menempati posisi yang jelas. Ia membantu satu langkah. Kamu boleh senang karenanya tanpa merasa separuh dirimu dicuri.',
          'Takaran itu juga mengubah cara bercerita tentang hari kerja. Alih-alih “aku menulis dua ratus baris”, coba “pelanggan yang sudah bayar jam 22 tidak terusir, dan warga dapat malam yang lebih gelap”. Kalimat kedua lebih sulit ditulis, dan lebih sulit digantikan.') +
        p('Takaran ini berguna juga saat menaksir waktu. Kalau kamu hanya menghitung lamanya mengetik, taksiranmu akan selalu kependekan. Hitung pula waktu untuk menunggu jawaban, mencoba, dan memberi kabar. Dengan begitu, orang lain ikut melihat bahwa bagian tersebut ada, dan tidak heran ketika perubahan satu angka memakan setengah hari.') },
      { id: 'benar', title: 'Kapan mitosnya mendekati benar', body:
        p('Ada tugas yang memang sebagian besar mengetik. Memindahkan ratusan teks ke berkas terjemahan, menulis ulang pola lama ke gaya baru, membuat formulir kedelapan yang mirip dengan tujuh formulir sebelumnya. Kalau seluruh harimu berisi tugas seperti ini, kecemasanmu punya dasar, dan mengabaikannya tidak membantu.',
          'Pada tahap awal belajar, mengetik juga memegang porsi besar. Jari yang belum lancar membuat pikiran tersendat. Latihan menulis kode berulang-ulang masuk akal di sana.',
          'Dalam kedua keadaan, pertanyaannya sama: ke mana kamu bisa melangkah dari sini? Orang yang memindahkan ratusan teks bisa menjadi orang pertama yang menyadari tiga istilah dipakai untuk hal yang sama. Mulailah dari pengamatan seperti itu. Sebutkan kepada tim, dan kamu sudah mengerjakan bagian yang tidak ada di papan ketik.') +
        p('Pengamatan kecil itu sering menjadi awal tanggung jawab yang lebih luas, tanpa menunggu jabatan baru.') },
      { id: 'uji', title: 'Uji pada harimu sendiri', body:
        p('Malam ini, ingat satu keputusan yang kamu buat hari ini dan tidak meninggalkan jejak di kode. Mungkin kamu memilih menunggu jawaban sebelum mulai, atau membatalkan cara yang ternyata merepotkan kasir.',
          'Kalau kamu bisa menyebut satu saja, mitosnya sudah retak. Kalau belum bisa, besok tanyakan “kenapa” sekali sebelum mengerjakan tiket pertama, dan lihat apa yang berubah.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w50-11-catatan-satu-kata-selama-sehari',
    title: 'Sehari dengan Catatan Satu Kata',
    excerpt: 'Tulis satu kata setiap kali kegiatanmu berganti, lalu lingkari dua yang paling memengaruhi hasil. Contoh lengkap satu hari dan cara membacanya.',
    tags: ['Kebiasaan kerja', 'Belajar'],
    lead: 'Tanyakan kepada diri sendiri apa saja yang kamu kerjakan kemarin. Kemungkinan jawabanmu pendek, dan sebagian besar keliru.',
    sections: [
      { id: 'alat', title: 'Yang kamu butuhkan', body:
        p('Selembar kertas dan satu pulpen, diletakkan di tempat yang terlihat. Aplikasi pencatat waktu juga bisa, tetapi kertas lebih jarang membuatmu tersesat ke tab lain.',
          'Aturannya hanya satu: setiap kali kegiatanmu berganti jenis, tulis jam dan satu kata. Pakai daftar pendek supaya hasilnya bisa dibandingkan.') +
        table(['Kata', 'Dipakai ketika'],
          ['Mengetik', 'Menulis kode, konfigurasi, atau perintah untuk asisten AI'],
          ['Membaca', 'Kode lama, dokumen, log, usulan dari alat'],
          ['Bertanya', 'Mencari kepastian kepada orang'],
          ['Menguji', 'Mencoba, memecahkan, membandingkan hasil'],
          ['Menjelaskan', 'Menulis atau berbicara supaya orang lain paham'],
          ['Memutuskan', 'Memilih, membatalkan, menentukan urutan']) +
        p('Jangan mencatat menit yang terlewat atau menghakimi isinya. Kalau satu jam habis untuk melamun, tulis “melamun”. Kertas ini tidak akan dibaca siapa pun.') +
        p('Kalau kamu lupa mencatat selama beberapa jam, jangan mengarang dari ingatan. Beri garis kosong, lalu lanjutkan dari sekarang. Garis kosong lebih jujur, dan biasanya jatuh pada saat kamu paling tenggelam atau paling terganggu. Keduanya layak diketahui.') },
      { id: 'contoh', title: 'Contoh satu hari', body:
        p('Ini catatan contoh seseorang yang mengerjakan fitur tukar jadwal di aplikasi kursus mengemudi. Permintaannya: siswa bisa memindah jadwal latihan sendiri.') +
        story('Kertas pukul lima sore', 'Catatan aslinya hanya jam dan kata. Keterangannya ditambahkan supaya mudah diikuti.',
          { at: '08.40', title: 'Membaca', text: 'Kode jadwal yang lama. Ada batas “H-1” tanpa penjelasan.' },
          { at: '09.30', title: 'Mengetik', text: 'Asisten menulis layar dan fungsinya.' },
          { at: '10.10', title: 'Menguji', text: 'Jadwal bisa dipindah, tetapi mobilnya terpakai dua siswa.', mood: 'down', tag: 'arah berubah' },
          { at: '10.40', title: 'Bertanya', text: 'Instruktur: mobil matik hanya ada dua, dan dibagi manual lewat papan.', tag: 'arah berubah' },
          { at: '11.30', title: 'Memutuskan', text: 'Versi awal hanya untuk mobil manual. Matik tetap lewat admin.', mood: 'up' },
          { at: '13.15', title: 'Mengetik', text: 'Menambahkan pemeriksaan mobil dan pesan di layar.' },
          { at: '15.00', title: 'Menjelaskan', text: 'Menulis catatan untuk admin tentang siapa mengurus apa.' }) +
        p('Mengetik muncul dua kali dan memakan waktu lumayan. Kalau catatan ini tidak ada, orang itu mungkin akan bilang, “Hari ini aku bikin fitur tukar jadwal.” Benar, dan hampir tidak menceritakan apa pun.') },
      { id: 'lingkari', title: 'Melingkari dua kegiatan', body:
        p('Sore hari, ajukan satu pertanyaan pada setiap baris: ' + b('kalau yang ini dilewati, apakah hasil akhirnya berbeda?') + ' Lingkari dua yang jawabannya paling jelas “ya”.',
          'Pada contoh tadi, lingkarannya jatuh pada menguji pukul 10.10 dan bertanya pukul 10.40. Tanpa keduanya, dua siswa akan datang untuk satu mobil. Mengetik juga penting, hanya saja bagian itu bisa dikerjakan dengan beberapa cara dan hasilnya kurang lebih sama.',
          'Kegiatan yang paling lama belum tentu yang dilingkari. Bertanya di contoh itu mungkin hanya makan waktu dua puluh menit. Jangan biarkan durasi menentukan jawabannya.') +
        p('Kalau semua baris terasa penting, bayangkan besok kamu hanya punya setengah hari. Dua kegiatan yang tetap kamu pertahankan itulah lingkaranmu.') },
      { id: 'pilih', title: 'Dari lingkaran ke latihan', body:
        p('Sekarang pilih satu dari dua lingkaran untuk dilatih selama sebulan. Pilih yang penting ' + b('dan') + ' belum lancar. Lalu ubah menjadi tindakan yang ukurannya jelas:') +
        ul(b('Bertanya') + ' menjadi: sebelum mengetik, tanyakan satu kasus canggung kepada orang yang menjalankan aturannya.',
          b('Menguji') + ' menjadi: sebelum menyatakan selesai, coba satu keadaan ketika dua orang melakukan hal yang sama.',
          b('Membaca') + ' menjadi: setiap pagi, jelaskan satu fungsi lama dalam dua kalimat.',
          b('Menjelaskan') + ' menjadi: setiap perubahan disertai satu kalimat alasan yang dipahami admin.') +
        p('Satu latihan saja. Dua latihan sekaligus biasanya berakhir menjadi nol pada hari Kamis.') +
        p('Pada contoh kursus mengemudi, orang itu bisa memilih bertanya. Kalimat latihannya: “Sebelum menulis kode jadwal, aku bertanya kepada instruktur tentang satu hari yang paling kacau.” Setelah sebulan, ia tinggal melihat apakah kejutan seperti dua siswa untuk satu mobil datang lebih awal. Itu ukuran yang cukup. Tidak perlu grafik, dan tidak perlu dilaporkan kepada siapa pun.') },
      { id: 'template', title: 'Lembar yang bisa disalin', body:
        checks('Satu hari mencatat',
          'Kertas dan daftar enam kata sudah ada di meja sebelum mulai kerja.',
          'Setiap pergantian kegiatan kutulis jam dan satu katanya.',
          'Baris yang mengubah arah pekerjaan kuberi tanda.',
          'Sore hari dua kegiatan kulingkari dari akibatnya, tanpa melihat lamanya.',
          'Satu lingkaran sudah menjadi latihan dengan kalimat yang jelas.') +
        p('Satu hari belum mewakili semua harimu. Kalau hari itu penuh rapat atau ada gangguan besar, ulangi di hari lain sebelum menarik kesimpulan. Tiga lembar dari tiga hari berbeda sudah cukup untuk melihat pola.',
          'Hentikan kalau mencatatnya mulai mengganggu. Alat ini dimaksudkan untuk dilihat sesekali, mungkin beberapa bulan sekali atau ketika kecemasan soal masa depan sedang ramai. Pada saat seperti itu, daftar pendek di atas kertas memberi tempat mulai yang lebih kokoh daripada ramalan siapa pun.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w50-12-apa-yang-kamu-cemaskan',
    title: 'Memberi Nama pada Cemas yang Datang Bersama Alat Baru',
    excerpt: 'Takut kehilangan pekerjaan, keterampilan, dan rasa senang adalah tiga hal berbeda. Kenali punyamu, lalu pilih langkah yang cocok dengan jenisnya.',
    tags: ['Refleksi', 'Karier'],
    lead: 'Cemas yang tidak bernama terasa sebesar rumah. Setelah diberi nama, kadang ia ternyata seukuran kursi. Tetap menghalangi, tetapi bisa dipindahkan.',
    sections: [
      { id: 'tiga', title: 'Tiga cemas yang sering tercampur', body:
        p('Kata “takut diganti AI” menampung beberapa ketakutan yang jawabannya berlainan. Karena dicampur, nasihat apa pun terasa meleset. Orang yang takut kehilangan penghasilan tidak terhibur oleh “nikmati saja prosesnya”. Orang yang kehilangan kesenangan tidak terbantu oleh saran menabung.') +
        dots('Seberapa banyak yang bisa kamu lakukan sendiri', 'Titik ini gambaran kasar untuk membandingkan, tanpa pengukuran.',
          ['Kehilangan pekerjaan', 2, 'Sebagian ditentukan pasar dan keputusan orang lain.'],
          ['Kehilangan keterampilan', 5, 'Hampir seluruhnya bergantung pada kebiasaanmu.'],
          ['Kehilangan rasa senang', 4, 'Kamu bisa memilih bagian mana yang tetap dikerjakan sendiri.']) +
        p('Coba urutkan ketiganya dari yang paling sering lewat di kepalamu. Urutannya bisa berubah menurut keadaan. Orang yang baru punya cicilan rumah mungkin menaruh pekerjaan di atas. Orang yang sudah lama mengasah keahlian mungkin lebih terusik oleh dua yang di bawah, walaupun ia jarang mengatakannya karena terdengar kurang penting.') },
      { id: 'jawab', title: 'Lima pertanyaan, dijawab dengan tangan', body:
        p('Tulis jawabannya, jangan hanya dipikirkan. Kalimat yang tertulis lebih sulit berputar-putar.') +
        ol('Kapan terakhir kali cemas itu lewat, dan apa yang baru saja terjadi sebelumnya?',
          'Kalau ketakutanmu menjadi nyata, hal pertama apa yang hilang: uang, kemampuan, atau kebanggaan?',
          'Bagian pekerjaan mana yang sudah lama tidak kamu lakukan tanpa bantuan?',
          'Bagian mana yang membuatmu lupa waktu, dan apakah masih sering kamu kerjakan?',
          'Siapa yang tahu bahwa kamu mencemaskan ini?') +
        p('Pertanyaan pertama biasanya memberi petunjuk terbaik. Cemas jarang datang dari udara kosong. Ia menyusul sesuatu: sebuah berita, demo produk, komentar atasan, atau rekan yang tiba-tiba lebih cepat.') },
      { id: 'baca', title: 'Membaca jawabanmu', body:
        ul(b('Pemicunya selalu berita atau media sosial.') + ' Kamu mungkin bereaksi terhadap ramalan. Bandingkan dengan kejadian di tempat kerjamu sendiri dalam sebulan terakhir. Kalau keduanya jauh berbeda, kurangi asupannya dulu.',
          b('Pemicunya kejadian di kantor.') + ' Tim dikecilkan, proyek dihentikan, atau peranmu makin sempit. Ini informasi nyata dan layak ditanggapi dengan rencana.',
          b('Yang pertama hilang adalah kebanggaan.') + ' Ini sering dialami orang yang sudah mahir. Kamu berduka atas sesuatu yang lama kamu asah, dan duka tidak perlu buru-buru diselesaikan.',
          b('Pertanyaan ketiga membuatmu lama berpikir.') + ' Keterampilanmu mungkin mulai berkarat di sana. Kabar baiknya, karat bisa digosok.',
          b('Tidak ada yang tahu.') + ' Besar kemungkinan orang di sebelahmu juga menyimpan hal serupa dan mengira hanya dirinya.') },
      { id: 'langkah', title: 'Langkah sesuai jenisnya', body:
        table(['Cemasmu', 'Satu langkah dalam tujuh hari'],
          ['Pekerjaan', 'Hitung berapa bulan kamu bisa bertahan tanpa gaji, lalu perbarui daftar hasil kerjamu.'],
          ['Keterampilan', 'Pilih satu tugas kecil dan selesaikan dengan dokumentasi saja.'],
          ['Kesenangan', 'Tandai satu bagian yang tetap kamu kerjakan sendiri, walau lebih lambat.'],
          ['Tercampur semua', 'Ceritakan kepada satu orang, lalu pilih yang paling sering kamu sebut.']) +
        p('Langkah pada baris pertama terdengar dingin, tetapi angka yang jelas biasanya lebih menenangkan daripada bayangan. Kalau hasilnya mengkhawatirkan, setidaknya kamu mengetahuinya sekarang, saat masih punya waktu.') +
        p('Pilih tanggalnya sekarang juga. Langkah tanpa tanggal akan kembali menjadi kecemasan, kali ini ditambah rasa bersalah karena belum dikerjakan. Setelah selesai, tulis satu kalimat tentang apa yang berubah pada perasaanmu. Mungkin tidak banyak. Kalau cemasnya tetap sama besar, itu petunjuk bahwa kamu mengerjakan jenis yang keliru, dan boleh mencoba baris lain di tabel tadi.') },
      { id: 'obrolan', title: 'Kalau ingin membicarakannya', body:
        p('Memulai percakapan ini di kantor bisa terasa canggung. Orang takut terlihat lemah, atau takut disangka menolak perubahan. Kalimat pembuka yang spesifik membantu:') +
        quote('“Sejak memakai asisten itu, aku agak khawatir kemampuanku mencari bug menurun. Kamu merasa begitu juga tidak? Mau coba satu bug bareng tanpa bantuan, hari Kamis?”') +
        p('Ajakan itu punya ukuran dan tanggal. Lawan bicaramu tidak dituntut menjawab nasib industri. Ia hanya diajak mencari satu bug.',
          'Kalau kamu memimpin orang, ingat bahwa diammu juga dibaca. Tim yang tidak pernah mendengar rencana akan mengisi kekosongan dengan dugaan terburuk. “Aku belum tahu, dan begini yang akan kuberitahukan begitu tahu” sudah jauh lebih baik.') +
        p('Kejujuran semacam itu juga membuat orang berani bertanya lagi bulan depan, ketika keadaannya mungkin sudah berubah.') },
      { id: 'sisakan', title: 'Boleh tetap bingung', body:
        p('Mungkin setelah semua ini kamu masih belum punya jawaban. Itu hasil yang sah. Kebingungan yang sudah diberi nama berbeda dengan kebingungan yang dihindari.',
          'Kalau rasa cemas itu sampai mengganggu tidur atau membuatmu tidak bisa bekerja selama berhari-hari, perlakukan sebagai urusan kesehatan dan bicaralah dengan tenaga profesional. Untuk yang lebih ringan, simpan lembar jawabanmu dan buka lagi tiga bulan mendatang. Lihat mana yang mengecil sendiri, dan mana yang masih meminta langkah.') },
    ],
  },
];
