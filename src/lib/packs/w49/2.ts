import { p, ul, ol, b, quote, table, vs, checks, story, chat, cycle, receipt, fig, row, node, arr } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w49-07-semua-orang-lebih-cepat-dariku',
    title: '“Semua Orang Lebih Cepat Dariku”',
    excerpt: 'Merasa paling lambat mudah mengubah malam, akhir pekan, dan tidur menjadi alat mengejar. Mengapa kejaran itu justru sering membuatmu semakin tertinggal.',
    tags: ['Perbandingan diri', 'Kelelahan'],
    lead: 'Di papan tugas, kartu milik orang lain berpindah ke kolom selesai satu per satu. Kartumu masih di tempat yang sama sejak Selasa. Kepalamu tidak butuh waktu lama untuk menyusun penjelasan.',
    sections: [
      { id: 'penjelasan', title: 'Penjelasan yang datang paling cepat', body:
        p('“Aku tidak cukup pintar.” Kalimat itu pendek, cocok dengan semua bukti, dan tidak perlu diperiksa. Rekan yang masuk setahun setelahmu sudah memimpin satu fitur. Yang lain selalu punya jawaban sebelum pertanyaannya selesai dibacakan. Kamu masih menatap pesan kesalahan yang sama sejak pagi.',
          'Penjelasan itu terasa jujur karena menyakitkan. Kita mudah mengira bahwa pikiran yang tidak enak pasti lebih dekat dengan kenyataan. Padahal rasa sakit tidak menambah bukti. Ia hanya membuat kita berhenti mencari penjelasan lain.',
          'Coba lihat apa saja yang tidak ikut dihitung. Tugasmu mungkin menyentuh bagian lama yang tidak punya catatan. Rekanmu mungkin sudah pernah mengerjakan hal serupa di tempat sebelumnya. Kamu mungkin tidur lima jam selama dua pekan terakhir. Semua itu memengaruhi kecepatan, dan tidak satu pun tertulis di papan tugas.') },
      { id: 'mengejar', title: 'Lalu kamu memutuskan mengejar', body:
        p('Setelah penjelasannya ditemukan, obatnya seperti sudah jelas. Laptop dibuka lagi sehabis makan malam. Dua kursus dibeli sekaligus. Hari Sabtu dipakai membaca kode orang. Selama beberapa hari rasanya menenangkan, sebab kamu sedang melakukan sesuatu.',
          'Kemudian datang kesalahan yang aneh-aneh. Kamu salah membaca nama variabel yang kamu tulis sendiri. Satu perbaikan kecil harus diulang karena berkasnya lupa disimpan. Pertanyaan yang bulan lalu bisa kamu jawab langsung sekarang membuatmu terdiam.') +
        cycle('Lingkaran mengejar', 'Setiap putaran menghasilkan bukti baru untuk keyakinan yang sama.', 'Aku lambat',
          ['Merasa tertinggal.', 'Papan tugas jadi cermin.'],
          ['Menambah jam.', 'Malam dan Sabtu dipakai.'],
          ['Istirahat berkurang.', 'Perhatian mudah lepas.'],
          ['Lebih banyak salah.', 'Pekerjaan harus diulang.'],
          ['Menambah bukti.', '“Tuh kan, memang tidak bakat.”']) +
        p('Bagian paling licik ada di langkah kelima. Kesalahan karena lelah dicatat sebagai kesalahan karena bodoh. Dengan catatan seperti itu, satu-satunya jalan yang terlihat adalah mengejar lebih keras lagi.') },
      { id: 'hitung', title: 'Kenapa jam tambahan tidak selalu menambah', body:
        p('Pekerjaan memprogram sebagian besar terjadi di kepala. Kamu memegang beberapa hal sekaligus: apa yang diminta, apa yang ditulis kode lama, apa yang akan rusak kalau baris ini diubah. Kemampuan memegang banyak hal itu termasuk yang pertama melemah ketika kamu kurang tidur.',
          'Maka satu jam pada pukul sebelas malam tidak setara dengan satu jam pada pukul sembilan pagi. Kadang nilainya malah minus, karena keesokan harinya kamu harus mencari kesalahan yang dibuat semalam.',
          'Sesekali menambah jam memang masuk akal, misalnya saat ada gangguan yang merugikan pengguna. Yang perlu dicurigai adalah jam tambahan yang tidak punya tanggal berakhir, yang tujuannya cuma supaya tidak merasa kalah.') },
      { id: 'aman', title: 'Kata yang menutup pintu', body:
        p('Di tengah semua itu, seseorang bertanya kabarmu, dan kamu menjawab “aman”. Jawabannya begitu lancar sampai kamu sendiri hampir percaya. Akibatnya, orang-orang yang sebenarnya bisa membantu tidak tahu ada yang perlu dibantu.',
          'Ada ironi kecil di sini. Rekan yang kamu anggap lawan lomba mungkin sama sekali tidak merasa berlomba. Ia tidak menghitung kartumu. Kalau tahu kamu terjebak tiga hari di satu bagian, kemungkinan ia akan menarik kursi dan berkata, “Oh, yang itu memang aneh.”',
          'Perlombaan yang hanya terjadi di satu kepala tidak punya garis akhir. Tidak ada yang akan meniup peluit dan berkata kamu sudah boleh berhenti.',
          'Itu sebabnya janji “sebentar lagi juga terkejar” tidak pernah lunas. Setiap kali satu rekan tersusul, kepalamu sudah menunjuk orang berikutnya yang tampak lebih jauh di depan.') },
      { id: 'keluar', title: 'Keluar dari lintasan, pelan-pelan', body:
        p('Kamu tidak harus langsung percaya bahwa dirimu cukup baik. Cukup ganti satu dugaan dengan satu pemeriksaan:') +
        table(['Dugaan', 'Yang bisa diperiksa'],
          ['“Aku paling lambat.”', 'Tugas ini menyentuh bagian apa? Siapa yang terakhir memahaminya?'],
          ['“Aku makin bodoh.”', 'Berapa jam tidurku sepekan terakhir?'],
          ['“Aku harus belajar lebih banyak.”', 'Satu hal apa yang benar-benar menahanku pekan ini?'],
          ['“Mereka pasti menilaiku.”', 'Apa yang sungguh pernah mereka katakan?']) +
        p('Setelah itu, pilih satu jam yang kamu kembalikan kepada dirimu. Misalnya, laptop tidak dibuka lagi sehabis makan malam selama sepekan. Perhatikan apakah pekerjaanmu benar-benar mundur, atau justru lebih sedikit yang harus diulang.',
          'Mungkin setelah semua itu kamu tetap menemukan bahwa ada keterampilan yang perlu dikejar. Itu wajar, dan bisa dibicarakan dengan atasan atau senior pada jam kerja. Belajar karena tahu apa yang kurang terasa sangat berbeda dari belajar karena takut.',
          'Dan kalau rasa tertinggal itu sudah menetap, menggerus tidur, atau membuatmu merasa tidak berharga, tolong jangan disimpan sendiri. Orang yang kamu percaya atau tenaga profesional bisa menemanimu melihat hal yang sulit dilihat dari dalam lintasan.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w49-08-kursus-kecepatan-ganda',
    title: 'Menonton Kursus dengan Kecepatan Ganda di Dalam Bus',
    excerpt: 'Pelajarannya lewat dua kali lebih cepat, dan sepuluh langkah setelah turun kamu tidak ingat isinya. Tanda bahwa belajar sudah berubah menjadi mengejar.',
    tags: ['Belajar', 'Kelelahan'],
    lead: 'Pengajarnya terdengar seperti tupai yang bersemangat. Kamu mengangguk setiap beberapa detik. Bus berhenti, kamu turun, dan entah kenapa seluruh pelajaran tertinggal di kursi.',
    sections: [
      { id: 'adegan', title: 'Sepuluh langkah dari halte', body:
        p('Kamu mencoba mengingat apa yang baru dijelaskan. Ada kotak-kotak, ada panah, ada kata “ingat ya” yang diucapkan tiga kali. Selebihnya kosong. Kursusnya sendiri sudah bertanda centang hijau: selesai.',
          'HP bergetar. Seorang teman bertanya, “Bro, aman?” Kamu mengetik “aman” tanpa memperlambat langkah. Malamnya, kamu berencana menonton dua video lagi sambil makan.',
          'Kalau ditanya, kamu akan bilang sedang rajin belajar. Dari luar memang kelihatan begitu. Baru di dalam terasa bedanya: tidak ada rasa ingin tahu, hanya rasa terburu-buru.',
          'Situasi ini sulit dikenali karena semua orang memujinya. Tidak ada yang menegur orang yang belajar di bus. Justru kamu mungkin dijadikan contoh, dan pujian itu membuatmu makin segan mengaku bahwa tidak ada yang masuk.') },
      { id: 'terjadi', title: 'Belajar yang bekerja sebagai obat cemas', body:
        p('Menekan tombol putar memberi rasa aman. Selama video berjalan, kamu tidak diam, dan orang yang tidak diam rasanya tidak sedang tertinggal. Kecepatan ganda menggandakan rasa aman itu.',
          'Isi pelajarannya adalah urusan lain. Mempercepat video tidak selalu buruk; bagian yang sudah kamu kenal memang boleh dilewati cepat. Namun materi baru butuh jeda. Kamu perlu berhenti, menebak, mencoba, dan salah. Bus yang penuh pada pukul enam sore setelah hari yang panjang hampir tidak menyediakan satu pun dari itu.',
          'Bandingkan dengan belajar memasak. Menonton orang mengulek sambal lima belas kali tidak membuat tanganmu terbiasa. Kamu perlu cobek, cabai, dan sedikit mata pedih. Memprogram juga begitu: paham datang ketika kamu mencoba dan hasilnya tidak sesuai dugaan.') +
        receipt('Struk satu kursus di bus', 'Barisnya contoh. Bayangkan strukmu sendiri.', 'Lebih lelah, centang bertambah',
          ['Tanda centang hijau', 'satu'], ['Hal yang bisa dijelaskan ulang', 'belum ada'], ['Waktu melihat ke luar jendela', 'hilang'], ['Rasa bersalah kalau tidak menonton', 'ikut terbeli']) +
        p('Yang ketiga jarang dihitung. Perjalanan pulang dulu mungkin satu-satunya waktu ketika tidak ada yang meminta apa-apa darimu.') },
      { id: 'tanda', title: 'Cara mengenali pergeserannya', body:
        ul('Kamu membeli kursus berikutnya sebelum yang pertama terpakai.',
          'Kamu lebih hafal jumlah video tersisa daripada topiknya.',
          'Melewatkan satu malam belajar membuatmu cemas, bukan sekadar sayang.',
          'Topiknya dipilih karena orang lain menguasainya, tanpa hubungan dengan yang sedang kamu kerjakan.',
          'Kamu tidak bisa menyebut kapan boleh berhenti.') +
        p('Kalau tiga butir atau lebih terasa akrab, kemungkinan yang sedang kamu rawat adalah kecemasannya. Itu manusiawi. Hanya saja kecemasan jarang kenyang oleh video.',
          'Ada satu uji sederhana. Bayangkan atasanmu berkata, “Tidak ada yang kurang dari pekerjaanmu.” Apakah kamu masih ingin menonton video berikutnya malam ini? Kalau ya, mungkin kamu memang tertarik pada topiknya. Kalau rasanya ingin langsung tidur, kamu tahu apa yang sebenarnya kamu butuhkan.') },
      { id: 'sepuluh', title: 'Yang bisa dilakukan sebelum bus berikutnya', body:
        p('Sepuluh menit setelah kamu sadar, belum perlu ada keputusan besar soal belajar. Cobalah urutan pendek ini, di halte atau di jalan pulang:') +
        ol(b('Hentikan videonya di tengah.') + ' Perhatikan rasa gelisah yang muncul. Biarkan sebentar.',
          b('Sebutkan satu hal dari yang tadi ditonton.') + ' Kalau tidak ada, jangan diulang malam ini. Kepalamu sedang memberi tahu kapasitasnya.',
          b('Tanyakan untuk apa.') + ' Pekerjaan mana yang akan lebih mudah besok kalau aku paham ini? Kalau tidak ketemu, pindahkan ke daftar “nanti”.',
          b('Balas pesan temanmu dengan lebih jujur.') + ' Satu kalimat saja.') +
        chat('Balasan yang sedikit berbeda', 'Tidak dramatis, dan cukup untuk membuka pintu.',
          { who: 'Teman', text: 'Bro, aman?' },
          { who: 'Kamu', text: 'Lagi capek sebenarnya. Ngebut belajar tapi nggak ada yang nempel.', me: true },
          { who: 'Teman', text: 'Belajar apa? Besok makan siang bareng yuk.' }) +
        p('Lihat apa yang terjadi di percakapan itu. Kamu tidak meminta pertolongan, tidak pula mengeluh panjang. Kamu hanya mengganti satu kata, dan temanmu punya sesuatu untuk ditanggapi.') },
      { id: 'lain', title: 'Kalau kamu memang ingin belajar', body:
        p('Keinginan belajar itu baik dan tidak perlu dimusuhi. Coba perkecil ukurannya sampai masuk ke hidupmu yang sekarang. Pilih satu topik yang dekat dengan tugasmu, bicarakan dengan atasan supaya ada waktu untuk itu pada jam kerja, lalu gunakan hasilnya dalam satu perubahan kecil.',
          'Satu pelajaran yang dipakai hari Kamis lebih lama tinggal daripada dua belas video yang ditonton sambil berdiri di bus. Kalau atasanmu keberatan menyediakan waktu, setidaknya kamu sekarang tahu bahwa beban itu bukan kekuranganmu seorang diri.',
          'Lalu perjalanan pulangnya? Coba besok tanpa video. Dengarkan lagu, tidur ayam, atau lihat pedagang membereskan lapaknya. Awalnya mungkin terasa seperti membuang waktu. Beri beberapa hari.',
          'Bila yang muncul ketika suasana hening justru rasa berat yang selama ini tertutup suara video, jangan buru-buru menutupnya lagi. Ceritakan kepada orang yang kamu percaya. Kalau beratnya bertahan, tenaga profesional juga pilihan yang wajar.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w49-09-lomba-tanpa-peserta',
    title: 'Lomba yang Pesertanya Tidak Pernah Diberi Tahu',
    excerpt: 'Rasa tertinggal sering lahir dari lomba yang hanya berlangsung di kepala sendiri. Cara memeriksa siapa yang mengajak, apa garis akhirnya, dan apa taruhannya.',
    tags: ['Perbandingan diri', 'Kesadaran diri'],
    lead: 'Pernah mempercepat langkah di trotoar karena ada orang berjalan di sampingmu? Ia mau ke apotek. Kamu mau ke halte. Selama setengah menit kamu tetap berusaha menang.',
    sections: [
      { id: 'syarat', title: 'Apa yang membuat sesuatu menjadi lomba', body:
        p('Lomba sungguhan punya syarat yang jelas. Pesertanya sama-sama setuju ikut. Jaraknya sama. Ada garis akhir, dan ada saat ketika semua orang boleh duduk minum.',
          'Sekarang periksa perasaan tertinggal di kantor dengan syarat yang sama. Rekanmu tidak pernah setuju bertanding. Tugas kalian berbeda jenisnya. Titik mulainya berbeda, karena pengalaman dan keadaan rumah kalian berbeda. Garis akhirnya tidak pernah disebut.') +
        table(['Syarat lomba', 'Di lapangan lari', 'Di kepalamu'],
          ['Peserta', 'Mendaftar', 'Tidak tahu sedang ikut'],
          ['Lintasan', 'Sama untuk semua', 'Tugas dan bagian kode berbeda'],
          ['Titik mulai', 'Satu garis', 'Pengalaman dan keadaan berbeda'],
          ['Garis akhir', 'Ada', 'Selalu bergeser']) +
        p('Prinsipnya: ' + b('sebelum menambah kecepatan, periksa dulu apakah memang ada lomba, dan siapa yang mengajakmu.')) },
      { id: 'kenapa', title: 'Kenapa kepala tetap menyelenggarakannya', body:
        p('Membandingkan diri adalah cara cepat untuk menjawab pertanyaan “aku sudah cukup baik belum?”. Di banyak kantor, jawaban resminya memang jarang ada. Umpan balik datang setahun dua kali, dan isinya umum. Dalam kekosongan itu, orang di meja sebelah menjadi penggaris yang paling mudah diraih.',
          'Sekolah juga melatih kita bertahun-tahun dengan peringkat. Di sana lombanya nyata: soal sama, waktu sama, nilainya ditempel. Setelah lulus, soalnya berubah total, tetapi kebiasaan mencari namamu di daftar masih tinggal.',
          'Jadi munculnya rasa itu bukan cacat pribadi. Ia sisa kebiasaan yang bertemu dengan kurangnya kabar yang jelas.',
          'Kalau begitu, salah satu obatnya cukup praktis: minta kabar yang jelas. “Dari pekerjaanku dua bulan ini, apa yang sudah baik dan apa yang perlu ditambah?” Jawaban dari atasan atau senior, walau pendek, lebih bisa dipegang daripada seribu lirikan ke meja sebelah.') },
      { id: 'biaya', title: 'Biaya ikut lomba yang tidak ada', body:
        p('Lomba bayangan membuatmu membayar dengan mata uang sungguhan: tidur, akhir pekan, makan malam yang tenang. Dan karena kepala yang kurang istirahat lebih gampang keliru, biayanya kembali lagi sebagai pekerjaan ulang.',
          'Ada biaya yang lebih halus. Orang yang merasa bertanding cenderung menyembunyikan kesulitan. Ia tidak bertanya karena pertanyaan terasa seperti poin untuk lawan. Ia juga sulit ikut senang ketika temannya berhasil. Tim yang seharusnya saling meringankan berubah menjadi sekumpulan orang yang diam-diam menghitung.',
          'Yang paling sayang, kamu kehilangan guru terdekat. Orang yang lebih cepat darimu dalam satu hal adalah orang yang paling tepat untuk ditanyai tentang hal itu, dan lomba bayangan membuatmu menghindarinya.') +
        fig('Dua cara membaca hal yang sama', 'Kejadiannya satu: rekanmu menyelesaikan tugas sulit.',
          row(node('Sebagai lomba', 'Aku makin tertinggal'), arr(), node('Akibatnya', 'Diam, menambah jam')),
          row(node('Sebagai tim', 'Ada yang tahu caranya', true), arr(), node('Akibatnya', 'Bertanya, belajar pada jam kerja'))) },
      { id: 'domain', title: 'Contoh dari dapur dan kebun', body:
        p('Dua orang menanam cabai di pekarangan masing-masing. Milik tetangga berbuah lebih dulu. Kalau pemilik kedua menambah pupuk berkali-kali supaya menyusul, daunnya bisa rusak karena kebanyakan. Tanahnya berbeda, arah sinarnya berbeda, bibitnya mungkin juga berbeda.',
          'Bertanya kepada tetangga itu tentu berguna. “Pakai tanah apa?” menghasilkan pengetahuan. “Kenapa punyaku kalah?” hanya menghasilkan pupuk berlebih. Benda yang dilihat sama persis. Pertanyaannya yang menentukan apakah perbandingan itu memberi makan atau membakar.',
          'Tetangga itu juga mungkin tidak tahu bahwa cabainya sedang dijadikan patokan. Kalau tahu, ia barangkali malah memberi bibit. Banyak perlombaan sepihak berakhir begitu saja ketika salah satu pihak menyapa.') },
      { id: 'batas', title: 'Ketika lombanya memang nyata', body:
        p('Tidak semua persaingan khayalan. Ada kantor yang memeringkat pegawainya, ada kontrak yang diperpanjang untuk sebagian orang, ada satu kursi jabatan untuk tiga peminat. Kalau itu keadaanmu, menyebutnya lomba bayangan tidak akan membantu.',
          'Yang bisa kamu lakukan adalah meminta aturannya dibuat terang. Tanyakan kepada atasan apa yang dinilai, seperti apa hasil yang dianggap baik, dan kapan penilaiannya. Aturan yang jelas setidaknya memberimu batas: kamu tahu bagian mana yang perlu diusahakan dan bagian mana yang boleh dilepaskan.',
          'Kalau aturannya sengaja dibuat kabur supaya semua orang terus berlari, itu keterangan penting tentang tempatnya. Itu patut dipertimbangkan ketika kamu memikirkan masa depan di sana, sebaiknya bersama orang yang bisa kamu ajak bicara.') },
      { id: 'pakai', title: 'Tiga pertanyaan saat rasa itu datang', body:
        ul(b('Siapa yang mengajakku?') + ' Kalau tidak ada nama atau kebijakan yang bisa disebut, kemungkinan aku sendiri.',
          b('Garis akhirnya di mana?') + ' Kalau tidak ada, menang pun tidak akan terasa.',
          b('Apa yang kupertaruhkan?') + ' Tulis dalam jam tidur atau akhir pekan, supaya harganya terlihat.') +
        p('Jawabannya tidak langsung mengusir rasa tertinggal. Perasaan bergerak lebih lambat daripada pikiran. Tetapi kamu jadi punya pilihan yang tadi tidak ada: melambatkan langkah di trotoar itu, membiarkan orang di sebelahmu berbelok ke apotek, lalu berjalan ke halte dengan kecepatanmu sendiri.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w49-10-jumlah-tiket-dan-orang-hebat',
    title: 'Mitos: Jumlah Tiket Menunjukkan Siapa yang Hebat',
    excerpt: 'Satu kartu bisa berisi ganti warna tombol, kartu lain berisi bug yang muncul sebulan sekali. Mengapa menghitungnya untuk menilai diri hampir selalu menyesatkan.',
    tags: ['Produktivitas', 'Perbandingan diri'],
    lead: 'Jumat sore kamu menghitung kartu di kolom selesai. Dia sembilan, kamu dua. Angkanya benar. Hampir semua yang kamu simpulkan dari angka itu tidak.',
    sections: [
      { id: 'terasa', title: 'Kenapa angka itu meyakinkan', body:
        p('Pekerjaan perangkat lunak sulit dilihat. Tidak ada tumpukan bata yang bisa ditunjuk pada sore hari. Papan tugas menawarkan sesuatu yang langka: kartu-kartu dengan ukuran sama, berjajar rapi, bisa dihitung siapa saja.',
          'Angka juga terasa adil. Perasaan bisa salah, pikirmu, tetapi sembilan tetap lebih besar daripada dua. Jadi ketika angka itu menyatakan kamu tertinggal, kamu menerimanya seperti menerima hasil timbangan.',
          'Masalahnya ada pada apa yang ditimbang. Papan itu dibuat supaya tim tahu apa yang sedang berjalan dan siapa yang bisa dibantu. Ia tidak pernah dirancang untuk mengukur kemampuan orang.',
          'Bandingkan dengan nomor antrean di puskesmas. Petugas yang melayani dua puluh orang untuk ambil obat rutin belum tentu bekerja lebih baik daripada petugas yang menangani satu pasien gawat sepanjang pagi. Nomor antrean mengatur giliran. Ia diam soal berat pekerjaannya.') },
      { id: 'isi', title: 'Buka kartunya satu per satu', body:
        p('Misalkan timmu merawat aplikasi perpustakaan kota. Ini isi kolom selesai pada satu Jumat, sebagai contoh:') +
        table(['Kartu', 'Yang terlihat', 'Yang terjadi'],
          ['Ganti warna tombol Pinjam', '1 kartu', 'Dua puluh menit, sekali coba'],
          ['Betulkan ejaan di halaman denda', '1 kartu', 'Sepuluh menit'],
          ['Buku tercatat dipinjam dua orang', '1 kartu', 'Empat hari, muncul hanya saat dua petugas memindai bersamaan'],
          ['Kartu “bantu anggota baru”', 'Tidak ada', 'Setengah hari duduk di sebelahnya']) +
        p('Tiga baris pertama tampak sama besar di papan. Baris keempat bahkan tidak pernah punya kartu. Orang yang menghabiskan pekannya di baris ketiga dan keempat akan terlihat paling sepi, padahal tanpa dia ada pembaca yang datang jauh-jauh untuk buku yang ternyata tidak ada di rak.') },
      { id: 'harga', title: 'Yang terjadi kalau dipercaya', body:
        p('Begitu jumlah kartu dianggap ukuran kehebatan, orang menyesuaikan diri, sering tanpa sadar. Kartu mudah diambil lebih dulu. Kartu sulit dibiarkan sampai basi. Satu pekerjaan dipecah menjadi lima supaya terlihat ramai. Membantu teman terasa merugikan.') +
        vs('Papan yang sama, dua kegunaan', 'Dipakai menilai diri', 'Dipakai menolong kerja',
          ['“Dia sembilan, aku dua.”', '“Kartu ini sudah lima hari, ada yang menahan?”'], ['Memilih yang cepat selesai', 'Memilih yang paling dibutuhkan'], ['Menyembunyikan kesulitan', 'Menulis kesulitannya di kartu']) +
        p('Bagimu sendiri ada kerugian yang lebih dekat. Kamu pulang hari Jumat dengan perasaan gagal, padahal pekan itu mungkin pekan yang paling bernilai. Rasa gagal itu ikut ke akhir pekan, lalu duduk lagi di sebelahmu pada Minggu malam.',
          'Kerugiannya juga berjalan ke arah lain. Rekan yang kartunya banyak bisa merasa harus mempertahankan angka itu, sehingga ia pun ikut lembur. Dua orang saling mengejar, dan tidak ada yang memulainya dengan sengaja.') },
      { id: 'ganti', title: 'Pertanyaan yang lebih berguna', body:
        p('Ganti “berapa kartu?” dengan pertanyaan yang jawabannya bisa kamu pakai:') +
        ul('Apa yang sekarang bisa dilakukan pengguna dan pekan lalu belum bisa?',
          'Ketidakpastian apa yang sudah hilang, meskipun kodenya belum jadi?',
          'Siapa yang pekerjaannya jadi lebih mudah karena aku?',
          'Apa yang menahan kartuku, dan siapa yang perlu tahu?') +
        p('Pertanyaan terakhir mengubah kartu yang macet dari aib menjadi kabar. Tuliskan di kartunya: “Sudah dicek: terjadi hanya bila dua pemindaian bersamaan. Sedang dicoba: mengunci baris pinjaman. Butuh: satu orang untuk menguji.” Catatan seperti itu memperlihatkan pekerjaan yang tadinya tidak kelihatan, dan sekaligus memberi jalan bagi orang lain untuk membantu.') },
      { id: 'benar', title: 'Kapan angkanya layak dilihat', body:
        p('Jumlah kartu tetap menyimpan sedikit informasi. Kalau kamu biasanya menyelesaikan enam kartu dan selama beberapa pekan hanya satu, dengan jenis tugas yang serupa, ada baiknya bertanya kenapa. Mungkin tugasnya kabur, kamu sering disela, atau kamu sedang kelelahan. Angka itu berguna sebagai alasan untuk bertanya, dan berhenti berguna begitu dijadikan putusan.',
          'Tim juga boleh memakainya untuk melihat alurnya sendiri, misalnya apakah pekerjaan menumpuk di tahap pemeriksaan. Perbandingannya di sana adalah tim dengan dirinya sendiri dari waktu ke waktu.',
          'Kalau atasanmu benar-benar menilai orang dari jumlah kartu, kamu tidak bisa mengabaikannya begitu saja. Yang bisa dilakukan adalah membuat isi kartumu terlihat, lalu mengajaknya membicarakan satu contoh kartu yang kecil di papan tetapi besar akibatnya.') },
      { id: 'jumat', title: 'Jumat sore berikutnya', body:
        p('Ketika matamu mulai menghitung lagi, coba lakukan satu hal: buka salah satu kartumu dan tulis satu kalimat tentang apa yang kamu ketahui sekarang dan belum kamu ketahui hari Senin. Lalu tutup papannya.',
          'Kebiasaan membandingkan jarang hilang sekaligus. Kalau pikiran itu terus mengikutimu sampai rumah, sebutkan kepada seseorang, “Aku lagi sering menghitung kartu orang.” Diucapkan keras-keras, kalimat itu biasanya langsung terdengar lebih kecil, dan orang yang mendengarnya mungkin mengaku melakukan hal yang sama.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w49-11-dirimu-enam-bulan-lalu',
    title: 'Bandingkan Dirimu dengan Dirimu Enam Bulan Lalu',
    excerpt: 'Latihan satu kali pada jam kerja: buka pekerjaan lama, cari yang kini kamu pahami, lalu catat jarak yang sudah ditempuh tanpa menambah tugas malam.',
    tags: ['Pertumbuhan', 'Refleksi'],
    lead: 'Anak yang tinggi badannya bertambah tidak merasakannya. Yang memberi tahu adalah garis pensil di kusen pintu. Pekerjaanmu juga punya kusen semacam itu, dan jarang ditengok.',
    sections: [
      { id: 'kenapa', title: 'Kenapa perlu mencari jejak lama', body:
        p('Kemajuan sulit dirasakan dari dalam. Begitu kamu paham sesuatu, ia langsung terasa biasa, seolah kamu selalu tahu. Yang tetap terasa hanyalah hal yang belum bisa. Akibatnya, orang yang berkembang pun bisa merasa jalan di tempat.',
          'Pekerjaan lama memberi bukti yang tidak bergantung pada suasana hati. Ia ditulis oleh dirimu yang dulu dan disimpan apa adanya. Kamu tinggal membacanya dengan mata hari ini.',
          'Pembandingnya juga adil. Kamu dan dirimu enam bulan lalu punya sekolah yang sama, keluarga yang sama, dan kebiasaan yang mirip. Hampir semua hal yang membuat perbandingan dengan rekan kerja timpang tidak ada di sini.',
          'Kerjakan latihan ini pada jam kerja, sekali saja, sekitar setengah jam. Jangan menjadikannya kewajiban malam baru. Kalau kamu sedang sangat lelah, tunda. Kusen pintunya tidak ke mana-mana.') },
      { id: 'langkah', title: 'Empat langkah', body:
        ol(b('Buka satu pekerjaan dari kira-kira enam bulan lalu.') + ' Bisa perubahan kode, catatan rapat, dokumen, atau pertanyaan yang pernah kamu kirim di grup.',
          b('Cari satu bagian yang sekarang akan kamu tulis dengan cara lain.') + ' Tidak perlu diperbaiki. Cukup tahu apa bedanya.',
          b('Cari satu hal yang dulu harus kamu tanyakan dan sekarang bisa kamu jelaskan.'),
          b('Catat keduanya beserta tanggalnya.') + ' Dua atau tiga kalimat cukup.') },
      { id: 'contoh', title: 'Contoh lengkap: formulir pendaftaran klinik', body:
        p('Bayangkan kamu membuka perubahan kode dari bulan Juni. Isinya formulir pendaftaran pasien. Waktu itu kamu bangga karena tampilannya persis dengan rancangan.',
          'Sekarang kamu melihat hal lain. Pesan galatnya hanya berbunyi “terjadi kesalahan”. Pasien lansia yang salah menulis tanggal lahir tidak akan tahu bagian mana yang harus dibetulkan. Hari ini kamu akan menulis “Tanggal lahir belum lengkap” tepat di bawah kolomnya.',
          'Lalu kamu membuka obrolan lama dan menemukan pertanyaanmu sendiri: “Kenapa data pasiennya hilang kalau halaman dimuat ulang?” Pekan lalu kamu menjelaskan hal yang sama kepada anggota baru, lengkap dengan gambar di papan tulis.') +
        vs('Catatan yang dihasilkan', 'Juni', 'Sekarang',
          ['Formulir jadi bila mirip rancangan', 'Formulir jadi bila pasien tahu cara membetulkannya'], ['Bertanya kenapa data hilang', 'Menjelaskannya kepada orang lain'], ['Menguji sekali, isian benar', 'Mencoba isian kosong dan salah juga']) +
        quote('“Desember. Dulu aku mengecek tampilannya, sekarang aku membayangkan orang yang mengisinya. Dulu bertanya soal data yang hilang, sekarang bisa menjelaskan.”') +
        p('Tidak satu pun dari itu muncul di papan tugas. Tidak ada kartu berjudul “mulai membayangkan pasien”. Tetapi perubahan itulah yang membuat pekerjaanmu lebih baik.',
          'Contoh tadi sengaja memakai hal yang sederhana. Kamu tidak perlu menemukan lompatan besar seperti menguasai bahasa baru. Pergeseran cara melihat, cara bertanya, atau keberanian mengaku belum tahu sudah sah untuk dicatat.') },
      { id: 'sulit', title: 'Kalau hasilnya tidak seperti harapan', body:
        table(['Yang kamu temukan', 'Cara membacanya'],
          ['Pekerjaan lama terlihat memalukan', 'Itu tanda matamu sudah berubah. Rasa malu datang dari pengetahuan yang dulu belum ada.'],
          ['Tidak ada yang berbeda', 'Coba contoh lain. Kalau tetap sama, mungkin tugasmu terlalu seragam, dan itu bahan obrolan dengan atasan.'],
          ['Yang lama justru lebih rapi', 'Tanyakan apa yang berbeda dari keadaanmu. Tenggat, beban, dan tidur ikut menulis kode.'],
          ['Kamu baru bekerja sebentar', 'Pakai jarak sebulan. Bulan-bulan pertama sering bergerak paling cepat.']) +
        p('Baris ketiga perlu dibaca dengan lembut. Kualitas yang menurun ketika kamu kelelahan tidak menghapus kemampuanmu. Ia memberi tahu bahwa kemampuan itu butuh keadaan yang layak untuk muncul.') },
      { id: 'batas', title: 'Jaga supaya tidak menjadi lomba baru', body:
        p('Membandingkan diri dengan diri sendiri pun bisa kelewatan. Kalau kamu mulai menuntut setiap bulan lebih baik dari bulan sebelumnya, kamu hanya mengganti lawan. Ada masa hidup ketika bertahan di tempat yang sama sudah merupakan pekerjaan berat: saat merawat orang tua, setelah kehilangan, ketika tubuh sakit.',
          'Karena itu, latihan ini memakai jarak enam bulan dan dilakukan sekali. Gunanya melihat ke belakang sebentar, lalu kembali bekerja.') +
        checks('Selesai kalau',
          'Dikerjakan pada jam kerja, tidak lebih dari setengah jam.',
          'Ada satu contoh yang kini akan kutulis berbeda.',
          'Ada satu hal yang kini bisa kujelaskan.',
          'Catatannya bertanggal dan mudah ditemukan lagi.',
          'Tidak ada tugas baru yang lahir dari latihan ini.') +
        p('Simpan catatannya di tempat yang gampang dibuka, bersama satu dua ucapan terima kasih yang pernah kamu terima. Pada hari ketika kepalamu yakin kamu tidak ke mana-mana, kamu punya garis pensil untuk ditengok. Kalau setelah menengoknya pun rasa tidak mampu itu tetap berat, ceritakan kepada seseorang yang mengenalmu. Mereka sering bisa menunjuk garis yang kamu lewatkan.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w49-12-menjawab-aman-padahal-tidak',
    title: 'Pernah Menjawab “Aman” Padahal Tidak?',
    excerpt: 'Satu kata yang keluar lebih cepat daripada pikiran. Pertanyaan untuk memahami kenapa kamu mengucapkannya, dan bentuk pertanyaan yang membuatmu lebih jujur.',
    tags: ['Kejujuran', 'Komunikasi'],
    lead: 'Coba perhatikan seberapa cepat kata itu keluar. Orang belum selesai menaruh tanda tanya, kamu sudah menjawab. Kalau diuji, mungkin kamu juga menjawab “aman” sambil terpeleset.',
    sections: [
      { id: 'fungsi', title: 'Kata itu punya pekerjaan', body:
        p('Sebelum menilai diri tidak jujur, akui dulu bahwa “aman” memang berguna. Ia menjaga obrolan di lorong tetap singkat. Ia melindungimu dari orang yang bertanya tanpa benar-benar ingin tahu. Tidak setiap “apa kabar?” perlu dijawab dengan isi hati.',
          'Yang layak ditengok adalah saat kata itu keluar di depan orang yang sebenarnya kamu percaya, pada hari ketika kamu sebenarnya ingin ditanya sekali lagi.',
          'Orang yang mendengarnya pun biasanya menerima begitu saja. Mereka tidak sedang tidak peduli. Mereka menghormati jawabanmu, dan tidak punya cara untuk tahu bahwa hari ini kata itu berarti kebalikannya.') },
      { id: 'ingat', title: 'Ingat yang terakhir kali', body:
        p('Cari satu kejadian spesifik. Siapa yang bertanya, di mana, dan apa yang sedang kamu tahan waktu itu? Lalu jawab pelan-pelan:') +
        ol('Apa kalimat yang hampir keluar sebelum kata “aman”?',
          'Apa yang kamu bayangkan terjadi kalau kalimat itu diucapkan?',
          'Pernahkah bayangan itu benar-benar terjadi, dengan orang yang sama?',
          'Apa yang kamu rasakan lima menit kemudian: lega, atau lebih sendirian?') +
        p('Pertanyaan ketiga sering mengejutkan. Banyak ketakutan kita berasal dari satu orang, bertahun-tahun lalu, lalu diberlakukan untuk semua orang sesudahnya.',
          'Kalau kamu tidak bisa mengingat kejadiannya, coba perhatikan beberapa hari ke depan. Setiap kali kata itu keluar, beri tanda dalam hati: yang ini memang aman, atau yang ini menahan sesuatu? Kamu tidak perlu mengubah jawabannya dulu. Menyadari bedanya sudah menjadi pekerjaan tersendiri.') },
      { id: 'arti', title: 'Apa yang mungkin ditunjukkan jawabanmu', body:
        table(['Yang kamu bayangkan', 'Yang mungkin kamu butuhkan'],
          ['Dianggap tidak mampu', 'Pendengar yang tidak ikut menilai kinerjamu'],
          ['Dinasihati panjang', 'Kalimat pembuka yang memberi batas: “dengar dulu saja ya”'],
          ['Merepotkan orang', 'Bertanya dulu kapan ia punya waktu'],
          ['Menangis di depan umum', 'Tempat yang lebih tertutup, atau lewat tulisan'],
          ['Tidak tahu harus mulai dari mana', 'Izin untuk bercerita berantakan']) +
        p('Setiap baris menunjuk kebutuhan yang berbeda. Artinya, “aku orangnya tertutup” sering terlalu kasar sebagai penjelasan. Bisa jadi kamu terbuka, asal tempat dan caranya cocok.',
          'Kalau bayangan di baris pertama cukup beralasan, misalnya karena atasanmu memang pernah memakai cerita pribadi untuk menilai orang, percayai kehati-hatianmu. Pilih pendengar di luar garis penilaian: teman lama, keluarga, atau konselor.') },
      { id: 'tanya', title: 'Pertanyaan seperti apa yang membuatmu jujur?', body:
        p('Sekarang balik arahnya. Bayangkan seseorang bertanya dengan cara yang membuat kata “aman” terasa tidak perlu. Seperti apa kalimatnya?') +
        chat('Beberapa bentuk yang bisa ditiru', 'Kesamaannya: spesifik, tidak terburu-buru, dan memberi ruang untuk menolak.',
          { who: 'Teman', text: 'Pekan ini yang paling menguras apa?' },
          { who: 'Teman', text: 'Kamu kelihatan lebih diam. Mau cerita, atau mau ditemani saja?' },
          { who: 'Teman', text: 'Dari satu sampai sepuluh, hari ini berapa?' }) +
        p('Tulis versimu sendiri. Kalimat itu punya dua kegunaan. Kamu bisa memberikannya kepada orang terdekat, “Kalau aku kelihatan aneh, tanya begini ya.” Kamu juga bisa memakainya untuk bertanya kepada orang lain, sebab yang membuatmu merasa aman bercerita mungkin juga cocok bagi mereka.',
          'Waktu bertanya sama pentingnya dengan kata-katanya. Pertanyaan yang baik di depan sepuluh orang tetap akan dijawab “aman”. Pertanyaan biasa saat berjalan berdua ke parkiran bisa membuka cerita panjang.',
          'Perhatikan juga apa yang terjadi setelah pertanyaan. Orang yang bertanya lalu menunggu, tanpa mengisi jeda dengan lelucon atau nasihat, sedang memberimu waktu untuk mengganti kata otomatis itu dengan yang lebih benar.') },
      { id: 'langkah', title: 'Satu langkah: jawaban di tengah', body:
        p('Kamu tidak perlu melompat dari “aman” langsung ke pengakuan lengkap. Ada wilayah di antaranya:') +
        story('Tangga kejujuran kecil', 'Naik satu anak tangga saja. Berhenti di mana pun boleh.',
          { at: 'Tangga 1', title: '“Lumayan.”', text: 'Memberi isyarat tanpa menjelaskan apa-apa.' },
          { at: 'Tangga 2', title: '“Agak berat, tapi belum bisa cerita.”', text: 'Orang lain tahu, kamu tetap memegang waktunya.' },
          { at: 'Tangga 3', title: '“Berat soal kerjaan. Ada waktu nanti?”', text: 'Mengajak satu orang masuk.', mood: 'up' },
          { at: 'Tangga 4', title: '“Aku butuh bantuan.”', text: 'Boleh diucapkan langsung, tanpa melewati yang lain.', mood: 'up' }) +
        p('Pilih satu orang untuk mendengar jawaban satu tingkat lebih jujur daripada biasanya. Perhatikan reaksinya. Kalau baik, kamu baru saja menemukan tempat bercerita. Kalau kurang pas, itu keterangan tentang kecocokan, dan masih ada orang lain.',
          'Bila yang kamu tahan selama ini terasa besar atau sudah lama, tangga keempat tersedia sejak sekarang. Tenaga profesional seperti psikolog dan konselor terbiasa mendengar kalimat yang belum rapi. Kamu boleh datang dan memulai dengan, “Selama ini aku selalu bilang aman.”') },
    ],
  },
];
