import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, fig, node, arr, row, quad, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w43-01-rapat-yang-selesai-tanpa-dipahami',
    title: 'Rapat Selesai, Keputusan Ada, Tidak Ada yang Paham',
    excerpt: 'Kamu pulang membawa jawaban, tetapi jawabannya diberikan oleh orang yang tidak tahu apa yang ia pilih. Begini cara membaca dan memperbaiki rapat seperti itu.',
    tags: ['Komunikasi', 'Rapat'],
    lead: 'Dua puluh menit, satu gambar, satu persetujuan. Di atas kertas rapatnya sukses. Yang mengganjal hanya satu: wajah-wajah yang tersenyum itu tidak pernah benar-benar ikut memutuskan.',
    sections: [
      { id: 'ruang', title: 'Ruang belakang sebuah rumah makan', body:
        p('Kamu duduk di antara karung beras dan lemari pendingin. Di depanmu ada pemilik rumah makan, kepala dapur yang masih memakai celemek, dan dua kasir. Kamu membuat sistem stok untuk mereka, dan siang itu kamu membutuhkan satu keputusan.',
          '“Stoknya disinkronkan secara asinkron,” katamu. “Tiap kasir punya cache lokal, lalu masuk antrean ke server tiap lima belas menit. Karena itu bisa ada race condition waktu stoknya rendah.” Kamu menunjukkan gambar berisi enam kotak dan sebelas panah.',
          'Pemiliknya mengangguk pelan. Kepala dapur melirik jam. Kamu bertanya apakah ada pertanyaan, dan tidak ada. Lalu kamu bertanya mau memakai jeda yang sekarang atau diperbarui seketika.') +
        chat('Akhir rapat', 'Semua kalimatnya sopan. Tidak satu pun menunjukkan bahwa masalahnya dimengerti.',
          { who: 'Kamu', text: 'Jadi pakai jeda yang sekarang, atau mau real-time?', me: true },
          { who: 'Pemilik', text: 'Yang menurutmu bagus saja.' },
          { who: 'Kamu', text: 'Oke, berarti yang sekarang dulu ya.', me: true }) +
        p('Kamu menutup laptop dengan jawaban di tangan. Rasanya aneh, dan rasa aneh itu layak didengarkan.') },
      { id: 'terjadi', title: 'Yang barusan diputuskan sebenarnya apa?', body:
        p('Coba tulis ulang keputusan tadi dari sudut pandang rumah makan. Mereka baru saja setuju bahwa selama paling lama lima belas menit, kasir samping bisa menjual ayam terakhir yang sudah dijual kasir depan. Pembeli kedua sudah membayar, lalu dapur bilang habis.',
          'Tidak ada yang menyembunyikan risiko itu. Kamu mengucapkannya dengan jelas, memakai nama yang benar. Hanya saja nama itu tidak menunjuk apa pun di kepala mereka.',
          'Akibatnya kamu memegang sesuatu yang bentuknya seperti persetujuan, tetapi isinya kosong. Kalau pembeli marah pada hari Sabtu, pemiliknya akan berkata tidak pernah tahu, dan itu benar.') },
      { id: 'kenapa', title: 'Kenapa ruangan tidak memberi tahu', body:
        p('Orang jarang berkata “aku tidak mengerti” di depan bawahannya, atasannya, atau orang yang ia bayar. Ada beberapa hal yang menahan mereka pada saat yang sama:') +
        ul(b('Gengsi.') + ' Pemilik usaha tidak nyaman terlihat bingung di depan pegawainya sendiri.',
          b('Sopan santun.') + ' Kamu tampak sudah menyiapkan banyak hal, sehingga memotong terasa tidak menghargai.',
          b('Tidak ada pegangan.') + ' Mereka bahkan tidak tahu kata mana yang harus ditanyakan.',
          b('Waktu.') + ' Dapur sebentar lagi ramai. Mengangguk adalah jalan tercepat untuk kembali bekerja.') +
        p('Semua penahan itu ada di sisi mereka, tetapi hanya kamu yang bisa mengurangi bebannya. Kamu yang memilih kata, gambar, dan pertanyaan penutupnya.') },
      { id: 'bahan', title: 'Bahan rapatmu dibuat untuk siapa?', body:
        p('Gambar enam kotak itu kemungkinan besar bagus. Ia membantu kamu berpikir saat merancang, dan akan membantu rekanmu saat memperbaiki. Masalah muncul ketika gambar untuk membangun dipakai sebagai gambar untuk memutuskan.') +
        table(['Pertanyaan', 'Untuk yang membangun', 'Untuk yang memutuskan'],
          ['Isinya', 'Komponen dan aliran data', 'Kejadian di tempat kerja mereka'],
          ['Ukurannya', 'Lengkap, boleh ramai', 'Dimengerti sekali lihat'],
          ['Pertanyaannya', 'Bagaimana cara kerjanya?', 'Mana yang kita terima, dan berapa harganya?'],
          ['Gagalnya', 'Kode salah', 'Persetujuan kosong']) +
        p('Kamu tidak perlu membuang bahan yang lama. Kamu hanya perlu berhenti membawanya ke ruangan yang salah.') +
        p('Ada cara cepat mengetahuinya. Bayangkan pemilik rumah makan memotret satu halaman bahanmu dan mengirimnya kepada saudaranya. Kalau saudaranya bisa menebak masalahnya, halaman itu cocok untuk memutuskan. Kalau ia bertanya “ini gambar apa?”, halaman itu cocok untuk timmu.') },
      { id: 'ulang', title: 'Mengulang rapat tanpa mempermalukan siapa pun', body:
        p('Kalau kamu baru saja pulang dari rapat seperti ini, keputusan tadi masih bisa diselamatkan. Mintalah waktu pendek dan letakkan kekurangannya di pihakmu, karena memang di situlah letaknya.') +
        quote('“Kemarin penjelasanku terlalu teknis. Boleh minta sepuluh menit lagi? Ada satu kejadian di jam makan siang yang perlu diputuskan bersama, dan aku ingin memastikan pilihannya jelas.”') +
        p('Pada pertemuan kedua, bawa satu kejadian: pukul dua belas, ayam tinggal satu, dua kasir. Tanyakan apakah itu pernah terjadi. Setelah mereka bercerita, barulah sebutkan dua pilihan beserta harganya masing-masing.',
          'Tanda keberhasilannya mudah dilihat. Orang mulai menyebut jam, nama menu, dan kejadian tertentu. Mereka juga mulai tidak setuju satu sama lain, dan itu kabar baik karena berarti mereka membicarakan hal yang sama.') +
        p('Tutup dengan mengulang keputusannya memakai kata mereka, lalu kirim kalimat yang sama lewat pesan. Catatan rapat yang bisa dibaca semua peserta adalah bagian dari keputusan itu.') },
      { id: 'batas', title: 'Kapan “terserah” boleh diterima', body:
        p('Tidak semua pilihan perlu dibawa ke ruangan. Jenis basis data, nama variabel, atau pustaka yang dipakai memang tanggung jawabmu. Menanyakannya kepada pemilik rumah makan hanya memindahkan beban.',
          'Patokannya adalah akibat. Kalau sebuah pilihan mengubah apa yang dialami pembeli, cara kerja kasir, atau uang yang keluar, orang yang menanggungnya perlu mengerti sebelum setuju. Untuk sisanya, putuskan sendiri dan catat alasannya.',
          'Jadi sebelum rapat berikutnya, tanyakan satu hal pada dirimu: kalau mereka menjawab “yang menurutmu bagus saja”, apakah aku boleh pulang dengan tenang?') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w43-02-saat-diagrammu-disambut-senyum-sopan',
    title: 'Saat Diagram Kebanggaanmu Disambut Senyum Sopan',
    excerpt: 'Kamu sedang menunjuk panah ketujuh dan ruangan mulai menghilang. Kenali tandanya, lalu gunakan sepuluh menit yang tersisa untuk membawa mereka kembali.',
    tags: ['Rapat', 'Komunikasi'],
    lead: 'Petugas pendaftaran melirik ponsel. Dokter jaga menatap layar tanpa menggerakkan mata. Kamu masih punya tiga slide lagi, dan semuanya berisi panah.',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Kamu sedang menjelaskan sistem antrean sebuah klinik. Di layar ada diagram: pendaftaran, server, layar tunggu, ruang periksa, apotek, dan garis-garis di antaranya. Kamu menguasai setiap garis itu, dan suaramu lancar.',
          'Kelancaran itulah yang membuat momennya sulit ditangkap. Dari dalam, penjelasan yang mengalir terasa berhasil. Dari kursi seberang, ia terdengar seperti siaran radio dalam bahasa asing yang sopan untuk didengarkan sampai habis.') +
        dots('Tanda bahwa ruangan sudah pergi', 'Titik menunjukkan seberapa kuat tandanya, sebagai perbandingan saja.',
          ['Anggukan yang iramanya tetap', 3, 'Mengangguk pada kalimat penting maupun kalimat biasa.'],
          ['Tidak ada yang menyela', 3, 'Bahkan untuk hal yang jelas menyangkut pekerjaan mereka.'],
          ['Mata melirik jam atau pintu', 4, 'Mereka sedang menghitung kapan boleh kembali bekerja.'],
          ['Keputusan dilempar kembali', 5, '“Ikut yang terbaik menurut kamu saja.”']) },
      { id: 'sedang', title: 'Yang sedang terjadi di kepala mereka', body:
        p('Diagram meminta orang melakukan beberapa hal sekaligus: mengenali arti tiap kotak, mengikuti arah panah, mengingat kotak sebelumnya, lalu menghubungkannya dengan pekerjaan mereka. Kamu sudah berminggu-minggu tinggal di dalam gambar itu. Mereka baru melihatnya selama dua menit.',
          'Ketika satu kotak tidak dikenali, semua panah yang lewat di sana ikut kehilangan arti. Biasanya itu terjadi sejak awal, jadi sisa penjelasanmu bertumpu pada sesuatu yang sudah roboh tanpa suara.',
          'Mereka tidak malas dan tidak meremehkanmu. Senyum itu sering kali tanda bahwa mereka ingin membantu, tetapi tidak menemukan celah untuk masuk.') },
      { id: 'jangan', title: 'Tiga refleks yang memperburuk', body:
        p('Begitu sadar bahwa ruangan menghilang, tubuhmu akan menawarkan jalan keluar yang keliru:') +
        ul('Berbicara lebih cepat supaya semua slide sempat ditampilkan.',
          'Mengulang kalimat yang sama dengan suara lebih keras atau lebih pelan.',
          'Bertanya “sampai sini jelas, ya?” sambil sudah menekan tombol slide berikutnya.') +
        p('Ketiganya menyelamatkan jadwal presentasi, bukan pemahamannya. Pertanyaan terakhir malah menutup pintu, karena jawabannya sudah kamu sediakan.') +
        p('Kalau kamu menangkap dirimu melakukan salah satunya, tidak perlu panik. Ruangan biasanya memaafkan pembicara yang berhenti dan mengubah arah. Yang sulit dimaafkan adalah setengah jam yang diteruskan meskipun semua orang tahu tidak ada yang mengikuti.') },
      { id: 'sepuluh', title: 'Sepuluh menit untuk membawa mereka kembali', body:
        p('Kamu boleh berhenti di tengah diagram. Tidak ada aturan bahwa slide yang sudah dibuat harus ditampilkan.') +
        story('Memutar arah di tengah rapat', 'Waktunya contoh. Yang penting adalah berhenti sebelum menambah.',
          { at: 'Menit 0', title: 'Tutup gambarnya', text: 'Matikan layar atau balik laptopmu. Perhatian akan kembali ke orang.' },
          { at: 'Menit 1', title: 'Akui dengan ringan', text: '“Gambar ini lebih cocok untuk timku. Kucoba dengan satu contoh, ya.”' },
          { at: 'Menit 2', title: 'Ceritakan satu pasien', text: 'Pasien nomor 14 dipanggil di layar, tetapi berkasnya belum sampai ke ruang periksa.', mood: 'up' },
          { at: 'Menit 4', title: 'Tanyakan kejadiannya', text: '“Pernah terjadi di sini? Biasanya jam berapa?”', tag: 'lalu diam' },
          { at: 'Menit 5–9', title: 'Dengarkan dan catat', text: 'Tulis kata yang mereka pakai. Itu kosakata untuk sisa pembicaraan.' },
          { at: 'Menit 10', title: 'Baru sebut pilihannya', text: 'Dua saja, dengan akibat masing-masing bagi pasien dan petugas.', mood: 'up' }) +
        p('Bagian tersulit adalah diam setelah bertanya. Beberapa detik hening terasa panjang, dan kamu akan tergoda mengisinya. Tahan. Orang sedang mencari kejadian di ingatannya, dan itu butuh waktu sebentar.') +
        p('Kalau ada yang bertanya tentang slide yang belum tampil, jawab saja lewat contoh pasien nomor 14. Satu contoh yang dipakai terus sampai akhir lebih mudah diikuti daripada contoh baru di setiap bagian.') },
      { id: 'sesudah', title: 'Kalau kamu baru sadar setelah rapat', body:
        p('Lebih sering lagi, kesadaran itu datang di parkiran. Rapat sudah bubar dan keputusan sudah tercatat. Kirim pesan pendek pada hari yang sama, tujukan kepada orang yang paling terdampak:') +
        quote('“Aku mau memastikan tadi tidak terlalu teknis. Intinya: kalau internet putus, layar tunggu bisa menampilkan nomor yang sudah lewat. Menurutmu petugas depan akan kerepotan di jam berapa?”') +
        p('Satu pertanyaan yang bisa dijawab dari pengalaman lebih berguna daripada mengirim ulang diagramnya sebagai lampiran.') +
        p('Perhatikan juga siapa yang kamu pilih. Kepala klinik mungkin yang menandatangani, tetapi petugas depan yang akan menghadapi pasien dengan nomor keliru. Jawaban petugas itu biasanya lebih rinci, dan sering mengubah pilihan yang sudah dianggap selesai.',
          'Kalau balasannya hanya “aman”, telepon sebentar. Orang yang sibuk sulit mengetik cerita, tetapi bisa menceritakannya dalam dua menit sambil berjalan.') },
      { id: 'tetap', title: 'Diagram tetap punya tempat', body:
        p('Ada ruangan yang memang menunggu gambarmu. Rekan yang akan merawat sistem itu, vendor yang harus menyambungkan alat, atau tim keamanan yang memeriksa jalur data akan kesulitan tanpa kotak dan panah.',
          'Ada juga orang nonteknis yang suka diagram. Kalau dokter tadi menunjuk satu panah dan bertanya apa yang terjadi di sana, teruskan. Patokannya selalu sama: lihat apa yang dilakukan wajah dan tangan mereka, lalu ikuti arahnya.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w43-03-terserah-kamu-saja-adalah-tanda',
    title: '“Terserah Kamu Saja” Perlu Dibaca Dua Kali',
    excerpt: 'Kalimat itu bisa berarti percaya, bisa juga berarti tidak mengerti apa yang sedang dipilih. Keduanya terdengar sama, dan akibatnya sangat berbeda.',
    tags: ['Keputusan', 'Komunikasi'],
    lead: 'Pasien yang menandatangani lembar persetujuan tanpa membaca tetap menandatangani. Tetapi tidak ada dokter yang baik merasa tugasnya selesai hanya karena ada tanda tangan.',
    sections: [
      { id: 'dua', title: 'Satu kalimat, dua arti', body:
        p('Saat orang yang berwenang berkata “yang menurutmu bagus saja”, ada dua kemungkinan. Pertama, ia mengerti pilihannya, menilai perbedaannya kecil, lalu menitipkan keputusan kepadamu. Itu delegasi, dan delegasi itu sehat.',
          'Kedua, ia tidak menangkap apa yang sedang dipilih. Mengatakannya terus terang terasa memalukan, jadi ia memakai kalimat yang sopan. Itu penyerahan karena gelap.',
          'Prinsipnya: ' + b('persetujuan hanya bernilai sebesar pemahaman orang yang memberikannya.') + ' Kata yang keluar sama, bobotnya tidak.') +
        p('Menebak mana yang sedang terjadi tidak bisa dari kalimatnya. Kamu perlu melihat apa yang bisa ia ceritakan tentang akibatnya, dan itu baru muncul kalau kamu bertanya.') },
      { id: 'kenapa', title: 'Kenapa persetujuan kosong itu rapuh', body:
        p('Keputusan berguna justru ketika keadaan memburuk. Saat ada keluhan, orang kembali ke keputusan lama dan berkata, “Kita memang memilih ini, dan kita tahu risikonya.” Kalimat itu membuat semua orang bisa langsung mencari jalan keluar.',
          'Persetujuan kosong tidak bisa dipakai seperti itu. Ketika akibatnya muncul, pemberi izin merasa baru pertama kali mendengarnya. Kamu menunjukkan notulen, ia menunjukkan wajah kaget, dan dua-duanya jujur.') +
        vs('Saat masalahnya benar-benar datang', 'Izin tanpa paham', 'Izin dengan paham',
          ['“Kok bisa begini?”', '“Oh, ini yang kita bahas dulu.”'],
          ['Mencari siapa yang salah', 'Mencari langkah berikutnya'],
          ['Kepercayaan turun', 'Kepercayaan bertahan'],
          ['Keputusan diulang dari nol', 'Keputusan ditinjau dengan data baru']) },
      { id: 'contoh', title: 'Contoh dari ruang tata usaha', body:
        p('Sebuah sekolah meminta aplikasi pembayaran iuran. Kamu bertanya kepada kepala tata usaha: mau pembayaran dicocokkan otomatis lewat kode unik, atau dicocokkan manual tiap sore? Ia menjawab, “Terserah, yang gampang saja.”',
          'Kamu memilih kode unik. Artinya orang tua harus mentransfer dengan nominal yang ekornya berbeda, misalnya Rp150.217. Sebagian orang tua membulatkannya menjadi Rp150.000, dan pembayaran mereka tidak dikenali. Di hari kelima, antrean di loket tata usaha mengular.',
          'Pilihan itu sendiri masuk akal. Yang hilang adalah satu kalimat sebelum memilih: “Kalau orang tua membulatkan nominalnya, uangnya masuk tetapi namanya tidak tercatat, dan petugas harus mencarinya satu per satu.” Kepala tata usaha tahu persis kebiasaan orang tua di sekolahnya. Ia hanya tidak tahu bahwa kebiasaan itu penting untuk pertanyaanmu.') +
        p('Dengan satu kalimat tadi, pilihannya mungkin tetap kode unik, tetapi disertai pengumuman di grup orang tua dan kolom pencarian nominal untuk petugas. Mungkin juga ia memilih pencocokan manual karena tahu jumlah muridnya sedikit. Kedua hasil itu baik. Yang membuatnya baik adalah pilihannya dibuat oleh orang yang mengenal kebiasaan di loketnya.') },
      { id: 'bedakan', title: 'Cara membedakannya', body:
        p('Kamu tidak perlu menguji orang seperti guru memeriksa murid. Cukup minta mereka menyebut akibatnya dari sisi mereka, dengan nada bekerja sama:') +
        table(['Yang kamu ucapkan', 'Kalau ia mengerti', 'Kalau ia belum mengerti'],
          ['“Siap. Yang paling kamu khawatirkan dari pilihan ini apa?”', 'Menyebut satu kejadian', 'Menjawab umum: “semoga lancar”'],
          ['“Kalau ada orang tua yang membulatkan, siapa yang mengurus?”', 'Menyebut nama petugas', 'Bertanya: “lho, bisa begitu?”'],
          ['“Kapan kita lihat lagi keputusan ini?”', 'Menyebut waktu yang masuk akal', '“Kapan saja boleh”']) +
        p('Pertanyaan “lho, bisa begitu?” adalah hadiah. Kamu mendapatkannya sebelum antrean terbentuk.') +
        p('Perhatikan pula waktunya. Orang yang menitipkan keputusan biasanya menjawab setelah berpikir sebentar atau bertanya satu hal. Orang yang tersesat menjawab terlalu cepat, karena ia ingin segera keluar dari pembicaraan itu.',
          'Kalau ia belum mengerti, jangan mengulang seluruh penjelasan. Sebutkan satu akibat yang paling mungkin menimpa petugasnya, lalu ajukan lagi pilihannya. Biasanya jawabannya berubah dari “terserah” menjadi “kalau begitu, yang kedua saja, tapi jangan pas awal bulan”.') },
      { id: 'patah', title: 'Di mana prinsip ini berhenti berlaku', body:
        p('Kalau semua keputusan harus dipahami semua orang, tidak ada yang sempat bekerja. Pasien tidak perlu memilih merek benang jahit. Pemilik gedung tidak perlu menyetujui ukuran sekrup. Kepercayaan memang ada supaya orang bisa menitipkan hal yang bukan urusannya.',
          'Prinsip ini berlaku untuk pilihan yang akibatnya ditanggung oleh si pemberi izin atau orang-orangnya. Semakin sulit dibatalkan akibatnya, semakin tinggi pemahaman yang kamu butuhkan sebelum jalan.',
          'Ada juga kasus ketika ia sudah mengerti dan tetap berkata terserah. Terima dengan baik. Catat saja: “Dititipkan kepadaku, dengan catatan risikonya sudah dibahas.” Itu melindungi kalian berdua.') },
      { id: 'bawa', title: 'Yang bisa kamu bawa', body:
        p('Lain kali mendengar kata “terserah”, jangan langsung mencatatnya sebagai jawaban. Perlakukan ia sebagai pertanyaan yang belum selesai: apakah orang ini sedang menitipkan, atau sedang tersesat?',
          'Satu kalimat tentang akibat biasanya cukup untuk mengetahuinya. Dan kalau ternyata ia memang percaya kepadamu, kalimat itu tidak merugikan siapa pun.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w43-04-mitos-tidak-ada-pertanyaan-berarti-jelas',
    title: 'Mitos: Tidak Ada yang Bertanya, Berarti Semua Jelas',
    excerpt: 'Hening terasa seperti nilai sempurna untuk penjelasanmu. Padahal orang butuh mengerti sebagian dulu sebelum bisa bertanya, dan di situlah jebakannya.',
    tags: ['Rapat', 'Komunikasi'],
    lead: '“Ada pertanyaan?” Tiga detik hening. “Oke, berarti jelas semua, ya.” Tiga detik itu mungkin bagian paling mahal dari seluruh pertemuan.',
    sections: [
      { id: 'terasa', title: 'Kenapa mitos ini terasa benar', body:
        p('Di antara sesama rekan setim, hening sering memang berarti jelas. Mereka punya bekal yang sama, terbiasa menyela, dan akan protes kalau ada yang janggal. Kamu belajar dari ruangan itu bahwa tidak ada pertanyaan sama dengan tidak ada masalah.',
          'Ada pula alasan yang lebih manusiawi. Kamu baru selesai menjelaskan hal sulit di depan orang. Hening memberi izin untuk duduk, dan otakmu senang menerima tafsir yang paling melegakan.') },
      { id: 'bekal', title: 'Bertanya itu butuh bekal', body:
        p('Coba ingat kuliah atau ceramah yang sama sekali tidak kamu tangkap. Saat pembicaranya membuka sesi tanya jawab, apa yang bisa kamu tanyakan? Kamu butuh menunjuk satu bagian yang belum jelas, padahal semuanya belum jelas.',
          'Jadi jumlah pertanyaan tidak naik lurus bersama kebingungan. Orang yang sangat paham sedikit bertanya. Orang yang paham separuh banyak bertanya. Orang yang tidak paham sama sekali kembali diam.') +
        quad('Hening punya dua alamat', 'Dari depan ruangan, dua kotak hening terlihat persis sama.',
          ['Belum paham', 'Paham'], ['Diam', 'Bertanya'],
          [['Gelap total', 'Tidak ada pegangan untuk mulai.'], ['Benar-benar jelas', 'Siap bekerja besok pagi.'], ['Mulai menangkap', 'Bertanya hal dasar. Jawab dengan sabar.'], ['Menguji batas', 'Bertanya soal keadaan khusus.']], 0) +
        p('Karena itu, ruangan yang ribut dengan pertanyaan dasar sebenarnya lebih maju daripada ruangan yang tenang dan tersesat.') +
        p('Ini juga menjelaskan kenapa pertanyaan sering baru muncul seminggu kemudian. Setelah mencoba sendiri, orang akhirnya punya pegangan. Mereka tahu tombol mana yang membingungkan dan angka mana yang janggal, dan barulah kalimat tanyanya terbentuk.') },
      { id: 'harga', title: 'Harga dari salah baca', body:
        p('Bayangkan kamu mengenalkan aplikasi simpan pinjam kepada pengurus koperasi. Di menit ke-15 kamu menyebut bahwa pinjaman yang belum “diposting” tidak masuk laporan bulanan. Tidak ada yang bertanya, jadi kamu lanjut.',
          'Akhir bulan, laporan mereka kurang belasan pinjaman. Bendahara lembur mencocokkan buku tulis dengan layar. Ia mengira aplikasinya rusak, dan mulai mencatat dobel di kertas “untuk jaga-jaga”. Sejak saat itu, setiap angka dari aplikasimu diperiksa ulang dengan tangan.') +
        ul(b('Kesalahan pindah tempat.') + ' Dari ruang rapat yang murah ke pekerjaan sungguhan yang mahal.',
          b('Kesalahan ganti nama.') + ' Yang tadinya “belum mengerti” dilaporkan sebagai “aplikasinya error”.',
          b('Kepercayaan ikut turun.') + ' Orang membuat jalan pintas sendiri, dan kamu tidak diberi tahu.') +
        p('Semua itu bermula dari satu kata yang lewat tanpa ditanyakan. Seandainya bendahara diminta mencoba mencatat satu pinjaman saat itu juga, bedanya akan terlihat dalam dua menit. Koreksinya murah, dan tidak ada buku tulis kedua.') },
      { id: 'ganti', title: 'Yang lebih layak dipercaya', body:
        p('Gantilah keyakinan lamanya dengan ini: ' + b('pemahaman terlihat dari apa yang bisa diceritakan orang, bukan dari apa yang tidak ia tanyakan.') + ' Artinya kamu perlu meminta sesuatu keluar dari mulut mereka.',
          'Pertanyaan penutupnya harus bisa dijawab dari pekerjaan sehari-hari, tanpa membuat siapa pun mengaku bingung:') +
        table(['Jangan', 'Coba'],
          ['Ada pertanyaan?', 'Besok pagi, langkah pertamamu apa yang berubah?'],
          ['Sudah jelas, ya?', 'Kalau ada anggota meminjam sore ini, urutannya bagaimana?'],
          ['Paham semua?', 'Bagian mana yang paling mungkin bikin repot di loket?']) +
        p('Mintalah satu orang bercerita, sebaiknya yang akan memakai aplikasinya, dan sampaikan bahwa kamu sedang menguji penjelasanmu sendiri. Kalau ceritanya melenceng, ucapkan terima kasih. Kamu baru saja menghemat satu akhir bulan.') +
        p('Pilih juga waktunya. Jangan menumpuk semua ujian di akhir, saat orang sudah memegang kunci motor. Selipkan satu setelah setiap bagian penting. Kalau bagian pertama belum tertangkap, bagian kedua tidak ada gunanya diteruskan.',
          'Untuk koperasi tadi, satu pertanyaan sudah cukup: “Pinjaman yang dicatat hari ini, kapan muncul di laporan?” Bendahara akan menjawab “langsung”, dan kamu mendapat kesempatan menerangkan tombol posting sebelum akhir bulan.') },
      { id: 'benar', title: 'Kapan hening memang berarti jelas', body:
        p('Mitos ini tidak selalu keliru. Hening bisa dipercaya ketika beberapa syarat terpenuhi: pendengarnya berbagi istilah yang sama denganmu, mereka biasa membantahmu, dan yang kamu sampaikan hanya perubahan kecil dari hal yang sudah mereka jalani.',
          'Pengumuman seperti “kantor tutup hari Jumat” juga tidak perlu diuji. Menyuruh orang mengulang kalimat itu malah terasa menyindir.',
          'Gunakan ujian cerita ketika kesalahannya mahal: menyangkut uang, data orang, jadwal, atau langkah yang sulit dibatalkan. Untuk hal lain, biarkan rapat selesai lebih cepat.') },
      { id: 'coba', title: 'Percobaan untuk pertemuan berikutnya', body:
        p('Hapus slide terakhirmu yang bertuliskan “Pertanyaan?”. Gantilah dengan satu keadaan nyata dan minta seseorang menjalankannya dengan kata-katanya sendiri. Lalu hitung berapa hal yang ternyata berbeda dari yang kamu maksud.',
          'Kalau hasilnya nol, kamu boleh pulang dengan tenang. Kali ini tenangnya punya alasan.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w43-05-bersihkan-bahan-rapat-sebelum-dibawa',
    title: 'Bersihkan Bahan Rapatmu dari Kata Dalam Tim',
    excerpt: 'Empat langkah menyunting bahan sebelum bertemu orang di luar tim, dikerjakan utuh pada satu contoh dari perpustakaan sampai siap dibacakan.',
    tags: ['Rapat', 'Menulis'],
    lead: 'Siapkan bahan rapatmu yang terakhir dan satu pena merah. Dalam setengah jam, kamu akan tahu berapa banyak isinya yang hanya bisa dibaca oleh orang yang duduk di sebelahmu.',
    sections: [
      { id: 'contoh', title: 'Bahan mentahnya', body:
        p('Kita pakai satu contoh sampai selesai. Sebuah perpustakaan kota akan memakai sistem peminjaman baru, dan kamu harus bertemu kepala layanan serta dua pustakawan. Ini paragraf pembuka yang kamu tulis semalam:') +
        quote('“Migrasi data dari legacy system akan dilakukan secara batch dengan downtime sekitar empat jam. Selama cutover, transaksi masuk mode read-only. Setelah go-live, ada potensi data mismatch pada record peminjaman yang in-flight.”') +
        p('Paragraf itu benar dan rapi. Untuk tim teknis, ia bahkan hemat. Sekarang bacalah sebagai pustakawan yang besok berdiri di meja depan.') },
      { id: 'lingkari', title: 'Langkah 1: lingkari kata dalam tim', body:
        p('Lingkari setiap kata yang hanya dipakai di timmu. Jangan menilai dulu, lingkari saja. Pada paragraf tadi: migrasi, legacy system, batch, downtime, cutover, read-only, go-live, mismatch, record, in-flight. Sepuluh lingkaran dalam tiga kalimat.',
          'Waspadai juga kata Indonesia yang artinya khusus di timmu. “Transaksi” bagi kamu adalah satu peminjaman. Bagi pustakawan, transaksi mungkin berarti pembayaran denda.') +
        p('Kalau kamu ragu apakah sebuah kata perlu dilingkari, bayangkan kata itu diucapkan pustakawan kepada pengunjung. Kalau terdengar aneh dari mulutnya, lingkari. Cara ini lebih andal daripada bertanya kepada dirimu apakah kata itu “sudah umum”, sebab bagimu semuanya sudah umum.') },
      { id: 'kejadian', title: 'Langkah 2: ganti dengan kejadian yang terlihat', body:
        p('Untuk setiap lingkaran, tanyakan: kalau ini terjadi, apa yang dilihat orang di meja depan?') +
        table(['Istilah', 'Yang terlihat oleh mereka'],
          ['Downtime empat jam', 'Hari Senin pukul 8 sampai 12, komputer tidak bisa dipakai mencatat pinjaman'],
          ['Read-only', 'Judul buku masih bisa dicari, tetapi peminjaman belum bisa disimpan'],
          ['Data in-flight, mismatch', 'Buku yang dikembalikan Senin pagi bisa masih tertulis “dipinjam”'],
          ['Go-live', 'Mulai pukul 12, semua pencatatan memakai layar yang baru']) +
        p('Beberapa kata hilang tanpa pengganti. “Batch” dan “legacy system” tidak mengubah apa pun bagi pustakawan, jadi cukup dicoret. Itu temuan yang menyenangkan: sebagian istilah ternyata tidak perlu diterjemahkan sama sekali.') +
        p('Isi kolom kanan bersama orang yang pernah berdiri di meja depan kalau bisa. Tebakanmu tentang apa yang mereka lihat sering meleset sedikit, misalnya soal jam ramai pengembalian.') },
      { id: 'keputusan', title: 'Langkah 3: tulis keputusannya di halaman pertama', body:
        p('Bahan rapat sering menyimpan keputusan di halaman terakhir, setelah semua orang lelah. Pindahkan ke atas, dan tulis sebagai pertanyaan yang bisa dijawab hari itu.') +
        quote('Yang perlu diputuskan hari ini: selama Senin pagi, apakah layanan pinjam ditutup, atau tetap buka dengan catatan kertas yang diketik ulang siangnya?') +
        p('Kalau kamu tidak bisa menulis kalimat itu, mungkin yang kamu butuhkan hanya pengumuman lewat pesan. Batalkan rapatnya dan hemat waktu semua orang.') +
        p('Tulis juga siapa yang berhak menjawabnya dan apa yang terjadi kalau hari itu belum ada jawaban. Misalnya: “Kalau belum diputuskan, perpindahannya mundur ke Senin berikutnya.” Orang bisa menunda dengan sadar, dan kamu tidak perlu mengejar jawaban tergesa di ujung rapat.') },
      { id: 'gambar', title: 'Langkah 4: hitung kotak dan panah', body:
        p('Ambil gambar yang akan kamu tampilkan, lalu hitung. Lebih dari tiga kotak biasanya berarti gambar itu dibuat untuk membangun. Gambarlah yang baru dari sudut pandang meja depan:') +
        fig('Senin di meja depan', 'Tiga kotak. Yang disorot adalah waktu yang perlu diputuskan.',
          row(node('Sebelum 08.00', 'Layar lama, seperti biasa'), arr(), node('08.00–12.00', 'Pencatatan berhenti', true), arr(), node('Setelah 12.00', 'Layar baru'))) +
        p('Batas tiga ini hanya patokan kasar. Gunanya memaksa kamu memilih. Gambar lamanya simpan di folder tim, karena rekanmu akan membutuhkannya pada Senin pagi itu.') +
        p('Tes terakhir untuk gambarmu sederhana. Perlihatkan selama lima detik kepada rekan yang tidak ikut proyek ini, lalu tutup. Kalau ia bisa berkata “jadi Senin pagi komputernya berhenti”, gambarnya bekerja.') },
      { id: 'hasil', title: 'Hasil akhir dan daftar periksa', body:
        quote('“Hari Senin pukul 8 sampai 12 kita pindah ke layar baru. Selama itu buku bisa dicari, tetapi peminjaman belum bisa dicatat di komputer. Buku yang dikembalikan pagi itu mungkin masih tertulis dipinjam, jadi perlu dicek siangnya. Mau tutup setengah hari, atau tetap buka dengan catatan kertas?”') +
        checks('Sebelum kamu berangkat',
          'Semua kata dalam tim sudah diganti atau dicoret.',
          'Halaman pertama berisi satu pertanyaan yang harus dijawab hari ini.',
          'Setiap akibat menyebut siapa dan jam berapa.',
          'Gambarnya dimengerti tanpa kamu berdiri di sampingnya.',
          'Risiko yang tersisa masih tertulis, hanya bahasanya yang berubah.',
          'Rincian teknis tersimpan di tempat yang bisa dibuka rekanmu.') +
        p('Baris kelima yang paling mudah terlewat. Saat menyunting, risiko sering ikut tercoret bersama istilahnya. Periksa bahwa kalimat tentang buku yang masih tertulis dipinjam tetap ada, karena itulah yang akan ditanyakan pengunjung kepada mereka.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w43-06-terakhir-kali-kamu-pura-pura-paham',
    title: 'Kapan Terakhir Kali Kamu Pura-pura Paham?',
    excerpt: 'Ingat satu saat kamu mengangguk di bengkel, bank, atau rumah sakit. Dari pengalaman itu, kamu bisa menebak apa yang dirasakan pendengarmu sendiri.',
    tags: ['Refleksi', 'Empati'],
    lead: 'Montir menyebut nama komponen yang belum pernah kamu dengar, lalu menyebut harganya. Kamu mengangguk, membayar, dan sepanjang jalan pulang bertanya-tanya apa yang baru saja diganti.',
    sections: [
      { id: 'ingat', title: 'Mulai dari anggukanmu sendiri', body:
        p('Pilih satu kejadian. Bisa di bengkel, di loket bank saat petugas menjelaskan bunga, di ruang praktik dokter, atau di rapat dengan tim keuangan. Yang penting kamu ingat rasanya: kalimat terus mengalir, dan kamu mengangguk sampai selesai.',
          'Ambil kertas dan tulis kejadian itu dalam dua atau tiga kalimat. Jangan dianalisis dulu. Pertanyaan-pertanyaan di bawah akan lebih tajam kalau ada satu kejadian nyata di depanmu.') },
      { id: 'tahan', title: 'Apa yang menahanmu bertanya?', body:
        p('Jawab dengan jujur, karena alasan yang menahanmu kemungkinan besar juga menahan orang lain di hadapanmu.') +
        table(['Kalau jawabanmu...', 'Artinya', 'Yang bisa membantu waktu itu'],
          ['Malu terlihat tidak tahu', 'Bertanya terasa menurunkan harga diri', 'Penjelas yang lebih dulu berkata “ini memang membingungkan”'],
          ['Terburu-buru', 'Waktu terasa bukan milikmu', 'Dua kalimat inti di awal'],
          ['Tidak tahu harus bertanya apa', 'Tidak ada satu pun bagian yang bisa dipegang', 'Satu contoh yang mirip hidupmu'],
          ['Percaya saja', 'Kamu menitipkan keputusan', 'Diberi tahu risiko terbesarnya']) +
        p('Baris ketiga paling sering luput. Kita mengira orang diam karena segan, padahal kadang mereka sama sekali tidak punya bahan untuk ditanyakan.') +
        p('Kalau jawabanmu lebih dari satu, itu biasa. Malu dan terburu-buru sering datang bersama.') },
      { id: 'sesudah', title: 'Apa yang terjadi setelah kamu pulang?', body:
        p('Lanjutkan ceritanya. Apakah kamu mencari penjelasannya di internet malam itu? Bertanya kepada teman? Atau melupakannya sampai ada masalah?') +
        ul('Kalau kamu ' + b('mencari sendiri') + ', artinya kamu ingin mengerti. Pintu bertanyanya saja yang terasa tertutup.',
          'Kalau kamu ' + b('bertanya kepada orang lain') + ', perhatikan siapa yang kamu pilih. Biasanya orang yang tidak membuatmu merasa kecil.',
          'Kalau kamu ' + b('melupakannya') + ', mungkin akibatnya memang tidak penting, atau kamu tidak tahu bahwa itu penting. Dari luar keduanya terlihat sama.') +
        p('Pendengarmu melakukan hal yang serupa. Mereka bertanya kepada rekan, menebak, atau menunggu sampai terjadi sesuatu. Kamu hampir tidak pernah mendengar kabarnya.') },
      { id: 'balik', title: 'Sekarang tukar tempat duduknya', body:
        p('Bayangkan penjelasan teknis terakhir yang kamu berikan kepada orang di luar bidangmu. Mungkin kepada pemilik toko, admin gudang, atau atasan dari bagian lain. Lihat ruangannya sekali lagi dari kursi mereka.') +
        iceberg('Satu anggukan', 'Dari depan ruangan, kamu hanya bisa melihat bagian atasnya.', 'Kepala yang mengangguk',
          'Kata ketiga sudah tidak dikenali', 'Takut memotong orang yang tampak siap', 'Khawatir pertanyaannya terdengar bodoh', 'Berharap ada orang lain yang bertanya duluan') +
        p('Lalu jawab tiga pertanyaan ini di kertas yang sama:') +
        ol('Kata mana yang paling mungkin membuat mereka tersesat, dan di menit keberapa aku mengucapkannya?',
          'Adakah saat aku benar-benar memberi ruang, atau aku hanya bertanya sambil membereskan laptop?',
          'Kalau orang itu harus menceritakan isi penjelasanku kepada keluarganya malam itu, apa yang akan ia katakan?') +
        p('Coba tambahkan satu hal lagi: siapa di ruangan itu yang paling dirugikan kalau salah paham? Orang itu sering duduk paling belakang dan paling sedikit bicara. Kasir baru, admin pengganti, atau penjaga malam akan menjalankan hasil rapat, padahal mereka jarang ditanya apakah sudah mengerti.') },
      { id: 'baca', title: 'Membaca jawabanmu', body:
        p('Kalau nomor tiga mudah kamu jawab, penjelasanmu mungkin lebih baik daripada yang kamu kira. Kalau kamu hanya bisa menebak “katanya sistemnya mau diganti”, ada pekerjaan yang belum selesai.',
          'Kalau kamu merasa tidak enak setelah menjawab, jangan berlama-lama di sana. Orang yang menjelaskan hal sulit kepada kita di bengkel dan rumah sakit juga jarang berniat membuat kita merasa kecil. Mereka hanya sudah lama tinggal di dalam istilahnya. Kamu juga begitu.',
          'Ada kemungkinan lain yang patut dicatat: kamu tidak ingat sama sekali bagaimana reaksi mereka. Itu petunjuk bahwa selama menjelaskan, perhatianmu tertuju pada bahan, dan wajah pendengar tidak kebagian.') +
        p('Bandingkan juga dengan kejadianmu sendiri di awal. Kalau alasanmu dulu adalah malu, periksa apakah caramu menjelaskan memberi orang jalan untuk bertanya tanpa malu. Kalau alasanmu terburu-buru, periksa berapa menit yang tersisa ketika kamu membuka sesi tanya jawab.') },
      { id: 'langkah', title: 'Satu langkah untuk dicoba', body:
        p('Hubungi satu orang dari ruangan itu. Jangan mengulang penjelasannya. Kirim satu pesan yang membuat bertanya terasa murah:') +
        quote('“Waktu itu aku menjelaskannya cepat sekali. Bagian mana yang waktu itu paling bikin bingung? Aku mau memperbaiki cara menjelaskannya.”') +
        p('Kamu meminta bantuan untuk penjelasanmu, sehingga ia tidak perlu mengaku kurang paham. Kalau jawabannya “semuanya”, tertawalah, lalu mulai dari satu kejadian saja.',
          'Dan lain kali kamu sendiri yang duduk di bengkel, cobalah bertanya satu hal: “Kalau tidak diganti, yang akan kurasakan apa?” Kamu mendapat jawabannya, sekaligus merasakan betapa leganya dijelaskan lewat akibat.') },
    ],
  },
];
