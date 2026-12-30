import { p, ul, ol, b, quote, table, vs, checks, story, chat, stack, receipt, range, anatomy, cycle, fig, row, node, arr, loop } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w48-25-memberi-tempat-tetap-untuk-bermain',
    title: 'Memberi Waktu Bermain Sebuah Alamat Tetap',
    excerpt: 'Kesenangan yang hanya datang “kalau sempat” jarang datang. Cara menyisihkan satu jam sepekan untuk kode tanpa tagihan, beserta harga yang harus dibayar.',
    tags: ['Proyek iseng', 'Kebiasaan'],
    lead: 'Dokter gigi punya jadwal, cucian punya jadwal, rapat yang bisa jadi pesan singkat pun punya jadwal. Hanya bermain yang selalu disuruh menunggu waktu luang.',
    sections: [
      { id: 'alamat', title: 'Kamis malam, satu jam', body:
        p('Suatu malam kamu membuat hal konyol, tertawa sendirian, dan berjanji akan mengulanginya. Dua bulan lewat. Tidak ada yang melarang, tidak ada kejadian khusus. Setiap malam selalu ada sesuatu yang sedikit lebih mendesak.',
          'Jadi kali ini kamu memberinya alamat: Kamis malam, satu jam. Kamu menulis aturannya di kertas tempel dan menaruhnya di samping layar.') +
        quote('Tidak untuk dijual.', 'Tidak perlu rapi.', 'Boleh ditinggalkan kapan saja.') +
        p('Kelihatannya berlebihan untuk urusan bermain. Tetapi jadwal di sini bekerja sebaliknya dari jadwal kerja. Ia tidak menuntut hasil. Tugasnya menahan hal lain supaya tidak masuk selama enam puluh menit.') +
        p('Alamat tetap juga mengurangi satu pekerjaan kecil yang melelahkan: memutuskan. Pada malam yang capek, pertanyaan “mau ngapain, ya?” hampir selalu dimenangkan oleh layar HP. Kalau jawabannya sudah tertempel di dekat layar, kamu tinggal duduk.') },
      { id: 'aturan', title: 'Apa yang dijaga setiap aturan', body:
        table(['Aturan', 'Yang akan terjadi tanpanya'],
          ['Tidak untuk dijual', 'Setiap ide disaring dengan pertanyaan “ada yang mau beli?”'],
          ['Tidak perlu rapi', 'Satu jam habis untuk menata folder'],
          ['Boleh ditinggalkan', 'Mainan pekan lalu menjadi kewajiban pekan ini']) +
        p('Aturan ketiga biasanya paling sulit untuk orang yang terbiasa dengan daftar tugas. Bayangkan kamu bosan dengan pencatat kucing pada pekan keempat, dan tiba-tiba ingin membuat jam dinding yang berjalan mundur. Ada suara yang berkata: selesaikan dulu yang kemarin.',
          'Suara itu berguna di kantor, karena pekerjaan setengah jadi merepotkan orang lain. Pencatat kucing yang setengah jadi tidak merepotkan siapa pun, termasuk kucingnya. Meninggalkannya adalah latihan untuk ingat bahwa kamu sedang berada di tempat yang berbeda.') },
      { id: 'harga', title: 'Satu jam itu diambil dari sesuatu', body:
        p('Waktu bermain tidak muncul dari udara. Kalau Kamis malam biasanya kamu menonton bersama adik, ada orang yang kehilangan temannya. Bicarakan sebelum ia merasakannya sendiri, dan cari gantinya bersama, misalnya memindahkan acara menonton ke Jumat.') +
        receipt('Harga satu jam bermain', 'Contoh. Lebih baik diketahui di depan.', 'Terjangkau, asal disepakati',
          ['Acara menonton', 'pindah ke Jumat'],
          ['Protes adik', 'satu kali, dibayar camilan'],
          ['Kamis yang bentrok rilis', 'dilewatkan, tanpa diganti'],
          ['Rasa bersalah', 'mengecil setelah beberapa pekan']) +
        p('Baris ketiga patut dipegang erat. Ketika satu Kamis hilang karena pekerjaan, muncul keinginan menebusnya dengan begadang pada malam berikutnya. Jangan. Bermain yang dibayar dengan tidur akan membuat hari sesudahnya lebih berat, padahal kamu memulainya supaya hari terasa lebih ringan.') +
        p('Kalau kamu tinggal sendirian, tagihannya tetap ada, hanya lebih sunyi. Mungkin jam itu dulu dipakai menelepon ibu, atau memasak alih-alih memesan. Periksa sebentar apa yang bergeser, supaya kamu tidak kehilangan sesuatu yang sebenarnya lebih kamu sukai.') },
      { id: 'poles', title: 'Ketika ada yang menyarankan memolesnya', body:
        p('Cepat atau lambat seorang teman melihat mainanmu dan berkata, “Ini lucu. Poles sedikit, masukkan portofolio.” Pujian yang tulus, dan pintu yang licin.',
          'Kamu mulai membuat daftar: rapikan warna, tambah tes, buat versi HP. Di baris kesembilan bentuknya mulai mirip papan tugas di kantor. Coba tanyakan pada dirimu, apakah kamu ingin mengerjakan daftar ini pada hari Kamis, atau kamu hanya senang membayangkan hasilnya dilihat orang?',
          'Kalau yang kedua, hapus daftarnya. Kalau kamu memang butuh portofolio, buat proyek lain di jam lain, dan akui sebagai pekerjaan.') +
        p('Ada jalan yang lebih ringan untuk menghargai pujian temanmu: ajak ia bermain juga. Dua orang yang sama-sama tidak berniat meluncurkan apa pun bisa saling memamerkan hal konyol setiap beberapa pekan, dan tidak ada yang perlu dipoles.') },
      { id: 'hasil', title: 'Apa yang boleh diharapkan', body:
        vs('Setelah beberapa bulan', 'Yang tetap sama', 'Yang mungkin bergeser',
          ['Rapat tetap rapat', 'Ada satu hari yang terasa lebih ringan'],
          ['Bug tetap bug', 'Kamu ingat rasanya penasaran'],
          ['Tenggat tetap datang', 'Kode tidak hanya berarti tagihan']) +
        p('Itu saja, dan itu sudah lumayan. Orang yang berharap satu jam bermain akan menyembuhkan seluruh kejenuhan biasanya kecewa di pekan kedua, lalu menyimpulkan caranya gagal. Perlakukan ia seperti jalan sore: menyenangkan, menyehatkan sedikit, dan tidak perlu mengubah hidupmu.') },
      { id: 'cocok', title: 'Kalau satu jam pun tidak ada', body:
        p('Orang yang merawat bayi, memegang dua pekerjaan, atau pulang larut setiap hari mungkin tidak punya satu jam yang utuh. Jangan memaksakan jadwal yang hanya menambah satu kegagalan lagi. Lima belas menit di hari libur tetap terhitung, dan tidak bermain sama sekali dalam satu musim kehidupan juga tidak membuatmu kurang.',
          'Kalau yang memakan malammu adalah lembur yang tidak pernah selesai, bicarakan lemburnya lebih dulu. ' + b('Jam bermain cocok untuk pekan yang datar, dan tidak dirancang untuk menambal pekan yang terlalu penuh.'),
          'Selain itu, pilih satu hari sekarang, tulis di kertas, dan beri tahu orang serumah. Tidak perlu tahu akan membuat apa. Kamis bisa mengurus dirinya sendiri.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w48-26-daftar-perbaikan-untuk-mainanmu',
    title: 'Tiba-Tiba Mainanmu Punya Sembilan Baris Pekerjaan',
    excerpt: 'Seorang teman memuji program isengmu, lalu malamnya kamu menyusun daftar perbaikan. Kenali saat mainan mulai berubah jadi pekerjaan dan putuskan dengan sadar.',
    tags: ['Proyek iseng', 'Kebiasaan'],
    lead: '“Lucu! Poles sedikit, bisa masuk portofolio.” Kamu tersenyum sampai rumah. Malamnya, tanpa sadar, kamu mengetik angka satu diikuti titik.',
    sections: [
      { id: 'daftar', title: 'Daftar yang tumbuh sendiri', body:
        p('Mainannya sederhana. Kamu membuat halaman yang mengubah nama orang menjadi nama jurus silat, karena di rumah sedang ramai menonton film lama. Teman-temanmu tertawa, seorang di antaranya menyarankan dipoles.',
          'Sekarang di catatanmu ada: 1. rapikan warna. 2. tambah tes. 3. buat versi HP. 4. halaman tentang. 5. ganti nama yang lebih profesional. Jarimu lancar. Baris keenam, ketujuh, kedelapan. Di baris kesembilan kamu menulis “siapkan domain”, lalu berhenti dan membaca dari atas.',
          'Bentuknya kenal sekali. Kamu menatap daftar yang persis sama sejak pukul sembilan pagi sampai lima sore tadi.') +
        p('Anehnya, kamu tidak ingat pernah memutuskan apa pun. Tidak ada momen ketika kamu berkata “baiklah, ini sekarang proyek serius”. Ada satu pujian, satu catatan kosong, dan tangan yang sudah terlatih mengubah segala hal menjadi daftar.') },
      { id: 'apa', title: 'Yang sedang terjadi', body:
        p('Pujian menambahkan penonton ke dalam ruangan yang tadinya kosong. Sebelum pujian itu, pertanyaanmu hanya “lucu nggak?” dan kamu sendiri yang menjawab. Setelahnya, muncul pertanyaan “apa kata orang?”, dan jawabannya tidak ada di tanganmu.') +
        chat('Suara-suara di kepala', 'Contoh. Perhatikan siapa yang mulai bicara setelah pujian datang.',
          { who: 'Yang bermain', text: 'Namanya bisa jadi “Naga Kurang Tidur”!', me: true },
          { who: 'Yang bekerja', text: 'Belum ada validasi input.' },
          { who: 'Yang bermain', text: 'Kalau namanya kosong, jadi “Pendekar Tanpa Nama”.', me: true },
          { who: 'Yang bekerja', text: 'Kontras warnanya kurang. Nanti dilihat perekrut.' }) +
        p('Suara kedua tidak jahat. Dialah yang membuatmu bisa diandalkan di siang hari. Ia hanya datang ke pesta yang tidak mengundangnya, membawa papan catatan.',
          'Lihat juga jawaban suara pertama untuk nama yang kosong. Masalahnya sama persis, dan ia menyelesaikannya dengan lelucon. Itulah cara mainan menangani kesalahan.') },
      { id: 'tanda', title: 'Tanda mainanmu sedang pindah kelas', body:
        ul('Kamu memikirkannya di kamar mandi, dan yang dipikirkan urutan pengerjaan.',
          'Kamu merasa perlu minta maaf saat menunjukkannya: “Ini belum jadi, ya.”',
          'Kamu membandingkannya dengan buatan orang lain.',
          'Hari bermainmu datang, dan kamu mencari alasan untuk melewatkannya.') +
        p('Tanda keempat adalah yang paling terang. Tidak ada orang yang menghindari mainan. Kalau kamu menghindarinya, namanya sudah berganti meskipun berkasnya masih sama.') +
        p('Tanda kedua juga menarik untuk dicermati. Permintaan maaf muncul karena kamu mengira ada standar yang belum terpenuhi. Coba cari siapa yang menetapkannya. Sering kali jawabannya tidak ada, dan kamu bisa menunjukkan mainanmu dengan kalimat yang lebih pas: “Coba ketik namamu.”') },
      { id: 'sepuluh', title: 'Sepuluh menit dengan daftar itu', body:
        p('Jangan langsung menghapus, dan jangan langsung mengerjakan. Ambil pulpen, atau pakai tanda di samping setiap baris.') +
        table(['Baris', 'Bikin aku tertawa?', 'Untuk siapa?', 'Nasib'],
          ['Rapikan warna', 'Tidak', 'Perekrut', 'Coret'],
          ['Tambah tes', 'Tidak', 'Kebiasaan', 'Coret'],
          ['Jurus khusus untuk nama kosong', 'Ya', 'Aku', 'Simpan'],
          ['Versi HP', 'Sedikit, supaya adik bisa mencoba', 'Adik', 'Simpan, asal lima menit'],
          ['Siapkan domain', 'Tidak', 'Orang yang belum ada', 'Coret']) +
        p('Biasanya tersisa satu atau dua baris. Baris yang tersisa itulah mainannya. Sembilan baris tadi berisi dua proyek berbeda yang kebetulan ditulis di halaman yang sama, dan sekarang kamu bisa melihat batasnya.') +
        p('Lihat baris keempat. Versi HP bertahan karena ada adik yang ingin mencoba malam ini, dan tawanya bisa kamu dengar langsung. Baris yang sama dengan alasan “supaya kelihatan profesional” akan bernasib lain. Isi pekerjaannya identik, yang membedakan hanya untuk siapa ia dikerjakan.') },
      { id: 'balas', title: 'Menjawab temanmu', body:
        p('Temanmu akan bertanya lagi, karena ia sungguh menyukainya. Kamu bisa menjawab dengan hangat tanpa menyanggupi apa pun:') +
        quote('“Makasih! Kayaknya kubiarkan jelek saja, itu yang bikin aku betah. Tapi aku punya jurus baru. Coba ketik nama bosmu.”') +
        p('Kalimat seperti ini menerima pujiannya dan mengembalikan pembicaraan ke bagian yang lucu. Kebanyakan orang tidak keberatan sama sekali. Yang mengharapkan versi profesionalnya ternyata sering hanya kamu sendiri.') +
        p('Kalau ia tetap bersemangat dan menawarkan bantuan, kamu boleh memberinya salinan kodenya. Barangkali ia yang sebenarnya ingin membuat versi serius, dan kamu baru saja menemukan calon pemilik yang lebih cocok.') },
      { id: 'kalau', title: 'Kalau kamu memang ingin memolesnya', body:
        p('Boleh jadi setelah mencoret-coret, kamu masih ingin mengerjakan semuanya. Kamu sedang mencari pekerjaan, atau penasaran apakah orang asing juga akan tertawa. Itu alasan yang bagus.',
          'Lakukan dengan membuat salinannya. Yang satu tetap tinggal di Kamis malam, jelek dan bebas. Yang satunya mendapat nama baru, jadwal sendiri, dan daftar sembilan baris tadi. Dengan begitu kamu tahu setiap kali membuka laptop, sedang berada di yang mana.',
          'Yang perlu dihindari hanya keadaan di antaranya: mainan yang diam-diam dinilai, dan proyek yang diam-diam tidak dikerjakan. Dua-duanya membuatmu merasa kurang, tanpa pernah kamu memilihnya.',
          'Kalau malam ini belum bisa memutuskan, tutup catatannya. Tanyakan lagi pekan depan, setelah gema pujiannya reda. Jawaban yang masih sama setelah tujuh hari lebih layak dipercaya.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w48-27-dua-pagar-mulai-dan-berhenti',
    title: 'Dua Pagar untuk Waktu Bermain: Mulai dan Berhenti',
    excerpt: 'Pagar pertama melindungi permainan dari pekerjaan. Pagar kedua melindungi tidur dari permainan. Kenapa kebebasan justru butuh batas supaya tetap ada.',
    tags: ['Kebiasaan', 'Proyek iseng'],
    lead: 'Taman bermain di dekat jalan raya diberi pagar. Anak-anak di dalamnya berlari lebih bebas, karena tidak ada yang harus terus-menerus melihat ke arah mobil.',
    sections: [
      { id: 'prinsip', title: 'Batas yang memberi ruang', body:
        p('Bermain dan batas terdengar bertentangan. Kalau harus dijadwalkan, di mana senangnya? Coba perhatikan apa yang terjadi tanpa batas. Waktu bermain yang tidak punya jam mulai akan kalah oleh pekerjaan. Waktu bermain yang tidak punya jam berhenti akan memakan tidur.',
          'Jadi ada dua pagar dengan tugas yang berlawanan. Pagar mulai berkata kepada pekerjaan: jam ini sudah ada yang punya. Pagar berhenti berkata kepada dirimu: cukup, besok ada hari.',
          'Di antara keduanya kamu tidak perlu mengawasi apa pun. Tidak perlu bertanya apakah boleh, atau apakah sudah kelamaan. Kedua pertanyaan itu sudah dijawab sebelumnya, oleh dirimu yang sedang tenang.') },
      { id: 'mulai', title: 'Kenapa pagar pertama perlu dipasang', body:
        p('Pekerjaan punya pembela: atasan, pelanggan, notifikasi. Bermain tidak punya siapa-siapa. Dalam setiap tawar-menawar soal waktu, pihak yang tidak hadir akan kalah, dan kalahnya sopan sekali. “Nanti saja kalau sudah longgar.”',
          'Sayangnya longgar jarang datang dengan sendirinya. Waktu kosong cenderung terisi oleh hal yang paling dekat, dan yang paling dekat biasanya layar HP. Jam tetap mengubah pertanyaannya. Kamu tidak lagi memutuskan “apakah aku mau bermain malam ini?” saat lelah, kamu tinggal datang.') +
        fig('Dua pagar, satu halaman', 'Kotak yang disorot aman karena dijaga dari dua sisi.',
          row(node('Pekerjaan', 'selalu punya pembela'), arr('ditahan pagar 1'), node('Bermain', 'satu jam, tanpa tagihan', true), arr('ditahan pagar 2'), node('Tidur', 'tidak bisa membela diri')),
          loop('Kalau terlewat, tunggu putaran berikutnya. Tidak ada utang.')) },
      { id: 'berhenti', title: 'Kenapa pagar kedua lebih sulit', body:
        p('Pagar mulai menghadapi musuh dari luar. Pagar berhenti menghadapi kamu sendiri yang sedang senang. “Sedikit lagi” terdengar masuk akal setiap kali diucapkan, dan jam sudah menunjukkan pukul satu.',
          'Berhenti saat masih ingin meneruskan punya keuntungan. Kamu meninggalkan satu ide yang belum disentuh, dan ide itu akan menarikmu kembali pekan depan. Kalau kamu berhenti setelah kehabisan bahan, permulaan berikutnya terasa seperti berkas kosong lagi.') +
        table(['Pagar berhenti yang lemah', 'Yang lebih kokoh'],
          ['“Sampai selesai”', 'Alarm di ruangan lain, jadi kamu harus berdiri'],
          ['“Sampai ngantuk”', 'Baterai laptop tanpa pengisi daya'],
          ['“Sebentar saja”', 'Janji menonton bersama jam sepuluh'],
          ['Melihat jam sesekali', 'Lampu meja yang padam otomatis']) +
        p('Kolom kanan memindahkan keputusannya ke luar kepala. Orang yang sedang asyik adalah hakim yang buruk untuk urusan berhenti.') +
        p('Tulis ide yang tertinggal itu dalam satu baris sebelum menutup laptop. Kamu bisa tidur tanpa takut lupa, dan pekan depan kamu tidak perlu memulai dari nol.') },
      { id: 'contoh', title: 'Contoh dari meja menjahit', body:
        p('Seseorang yang suka menjahit di rumah punya mesin yang terpasang permanen di sudut kamar, dan aturan bahwa mesin berhenti pukul sembilan karena tetangga sudah tidur. Dua pagar itu lahir dari keadaan rumah. Ia tidak merasa dikekang. Karena mesinnya sudah siap, ia bisa mulai dalam semenit. Karena ada tetangga, ia tidak pernah menjahit sampai matanya perih.',
          'Kamu bisa meminjam keduanya. Siapkan folder iseng yang terbuka dalam satu klik, dan cari alasan berhenti yang berada di luar dirimu.') },
      { id: 'lewat', title: 'Kalau satu pekan terlewat', body:
        p('Di sinilah banyak kebiasaan baik runtuh. Satu Kamis hilang karena rilis malam, lalu kamu berniat menggandakan Kamis berikutnya. Dua jam. Kemudian tiga. Sebentar lagi bermain punya tunggakan seperti cicilan motor.') +
        range('Pekan-pekan yang wajar', 'Contoh empat pekan. Pekan kosong tidak dipindahkan ke mana pun.', 'menit', 60,
          { name: 'Pekan 1', from: 0, to: 60 },
          { name: 'Pekan 2', from: 0, to: 0, note: 'rilis malam, dilewati' },
          { name: 'Pekan 3', from: 0, to: 45, note: 'berhenti karena bosan' },
          { name: 'Pekan 4', from: 0, to: 60 }) +
        p(b('Yang terlewat dianggap hangus, dan itu kabar baik.') + ' Aturan hangus menjaga supaya waktu bermain tidak pernah berubah menjadi utang. Pekan ketiga juga sah. Bosan setelah 45 menit adalah alasan yang cukup untuk menutup laptop.') +
        p('Kalau dua pekan berturut-turut kosong, periksa jamnya sebelum memeriksa niatmu. Biasanya pagarnya dipasang di tempat yang ramai.') },
      { id: 'patah', title: 'Di mana pagar ini tidak cocok', body:
        p('Sebagian orang alergi pada jadwal. Begitu bermain ditulis di kalender, ia terasa seperti rapat. Kalau itu kamu, ganti jam dengan pemicu: setelah hujan turun, setelah cucian dijemur, setiap kali listrik menyala lagi. Pagar berhentinya tetap perlu.',
          'Orang yang jadwal kerjanya bergilir juga akan kesulitan dengan hari tetap. Pakai urutan sebagai gantinya, misalnya malam pertama setelah giliran libur.',
          'Satu jam sepekan hanyalah contoh ukuran. Mulailah dari yang pasti sanggup kamu lepas tanpa mengganggu siapa pun. Pilih pagar mulainya sekarang, lalu pagar berhentinya, dan tulis keduanya di tempat yang sama. Memasang satu saja akan membuat salah satu sisi halaman terbuka ke jalan raya.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w48-28-mitos-programmer-sejati-koding-tiap-malam',
    title: 'Mitos: Programmer Sejati Menulis Kode Setiap Malam',
    excerpt: 'Kotak hijau yang penuh, proyek pribadi yang tidak pernah berhenti. Kenapa jam malam seseorang tidak menunjukkan mutu kerjanya, dan apa yang lebih berarti.',
    tags: ['Karier', 'Keseimbangan'],
    lead: 'Pukul delapan malam kamu sedang menggoreng tempe. Di HP, seorang kenalan memamerkan hari ke-200 menulis kode tanpa jeda. Tempemu tiba-tiba terasa seperti pengakuan bersalah.',
    sections: [
      { id: 'asal', title: 'Dari mana ukuran ini berasal', body:
        p('Pekerjaan ini kebetulan bisa dilakukan di rumah, sendirian, dengan alat yang sama. Tukang las jarang ditanya apakah ia mengelas di ruang tamu setelah makan malam. Karena programmer bisa melakukannya, lama-lama yang melakukannya dianggap lebih sungguh-sungguh.',
          'Kegiatan malam juga mudah dipamerkan. Grafik kontribusi, unggahan proyek, hitungan hari berturut-turut. Orang yang malam ini menemani anaknya belajar tidak mendapat kotak hijau untuk itu.',
          'Ada juga bagian yang masuk akal: orang yang sering berlatih memang bertambah terampil. Mitosnya muncul saat kita melompat dari “latihan menolong” ke “siapa yang tidak berlatih tiap malam pasti kurang serius”.') },
      { id: 'lihat', title: 'Apa yang sebenarnya terlihat dari sebuah grafik', body:
        vs('Membaca kotak hijau', 'Yang ditunjukkan', 'Yang tidak ditunjukkan',
          ['Ada perubahan yang tersimpan hari itu', 'Apakah perubahannya berguna'],
          ['Orangnya punya waktu luang malam itu', 'Siapa yang ia rawat, apa yang ia lepaskan'],
          ['Kebiasaannya teratur', 'Apakah ia cukup tidur'],
          ['Pekerjaannya di tempat terbuka', 'Pekerjaan bertahun-tahun di repositori tertutup']) +
        p('Kolom kiri tidak bohong. Ia hanya jauh lebih sempit daripada kesimpulan yang sering kita tarik darinya. Rekan yang paling kamu andalkan mungkin punya grafik yang hampir kosong, karena seluruh keterampilannya habis dipakai dari pukul sembilan sampai lima, tempat kamu merasakannya.') },
      { id: 'harga', title: 'Tagihan yang dikirim oleh mitos ini', body:
        p('Mula-mula kamu memaksakan diri setelah hari yang panjang. Kodenya buruk, besoknya kamu mengantuk, dan kesalahan kecil lolos di pekerjaan yang dibayar. Kamu menyimpulkan bahwa kamu perlu berlatih lebih banyak.') +
        cycle('Putaran yang melelahkan', 'Pintu keluarnya ada di setiap langkah, paling mudah di langkah kedua.', 'Absen malam',
          ['Merasa tertinggal', 'setelah melihat pencapaian orang.'],
          ['Memaksa malam ini', 'padahal tenaga sudah habis.'],
          ['Tidur berkurang', 'dan paginya berat.'],
          ['Siang jadi lambat', 'kesalahan kecil bertambah.']) +
        p('Biaya kedua mengenai kesenangannya. Bermain dengan kode terasa enak karena kamu boleh tidak melakukannya. Begitu ada hitungan hari yang harus dijaga, kamu membuka laptop pukul sebelas malam hanya untuk mengubah satu kata, supaya kotaknya hijau. Itu absen. Kalau kantormu yang meminta, kamu akan menyebutnya lembur.') +
        p('Biaya ketiga jatuh kepada orang lain. Kalau ukuran ini dipakai saat merekrut, orang yang merawat orang tua atau membesarkan anak akan tersisih, tanpa ada hubungannya dengan kemampuan mereka.') },
      { id: 'ganti', title: 'Ukuran yang lebih berarti', body:
        table(['Tanyakan ini', 'Sebagai ganti'],
          ['Apakah hasil kerjaku bisa diandalkan orang lain?', 'Berapa malam aku menulis kode?'],
          ['Apakah aku belajar sesuatu dalam sebulan terakhir, jam berapa pun?', 'Apakah hitungan harinya putus?'],
          ['Apakah besok pagi aku punya tenaga untuk berpikir?', 'Apakah orang lain masih bangun?'],
          ['Kalau aku menulis kode malam ini, apakah aku menginginkannya?', 'Apakah programmer sejati akan melakukannya?']) +
        p('Baris kedua menyelesaikan kekhawatiran yang paling umum. Belajar memang perlu dalam pekerjaan ini. Ia boleh terjadi pada jam kerja: bertanya saat review, mengambil tugas yang sedikit di luar kebiasaan, membaca dokumentasi resmi sebelum memakai pustaka baru. Kalau kantormu tidak memberi ruang untuk itu, masalahnya pantas dibawa ke kantor.') },
      { id: 'dua', title: 'Dua orang di tim yang sama', body:
        p('Bayangkan dua rekan. Yang pertama pulang, makan, lalu membuat gim kecil sampai pukul sepuluh karena ia menyukainya. Yang kedua pulang, memancing, dan tidak menyentuh laptop sampai pagi. Keduanya datang besok dengan kepala segar.',
          'Tidak ada yang perlu diperbaiki dari mereka. Yang perlu diperhatikan adalah orang ketiga, yang ingin memancing dan memaksa diri membuat gim. Kalau kamu orang ketiga itu, ' + b('pancingmu menunggu')+'.') +
        quote('“Aku nggak ngoding di rumah. Malamku buat mancing.”') +
        p('Kalimat itu boleh diucapkan saat wawancara, saat makan siang, dan di depan cermin. Tidak perlu diikuti kata “maaf”.') +
        p('Kalau kamu memimpin tim, perhatikan pujianmu. “Hebat, semalam masih ngerjain ini jam sebelas” terdengar ramah, dan semua orang yang mendengarnya langsung tahu apa yang dihargai di sini.') },
      { id: 'benar', title: 'Kapan latihan malam memang dibutuhkan', body:
        p('Ada masanya. Orang yang sedang berpindah karier sambil bekerja di bidang lain mungkin hanya punya malam hari. Mahasiswa yang mendekati ujian juga. Untuk keadaan begitu, anggap sebagai musim: ada tanggal mulai, ada tanggal selesai, dan ada malam yang sengaja dikosongkan tiap pekan.',
          'Dan kalau kamu memang senang menulis kode setiap malam, lanjutkan tanpa rasa bersalah. Mitos ini tidak perlu dibalas dengan mitos baru bahwa kode di malam hari itu buruk.',
          'Malam ini, sebelum membuka laptop, tanyakan satu hal: kalau tidak akan ada seorang pun yang tahu, apakah aku tetap mau melakukannya? Ya berarti selamat bermain. Tidak berarti tempenya sudah hampir matang.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w48-29-kertas-tempel-selama-empat-pekan',
    title: 'Percobaan Empat Pekan dengan Selembar Kertas Tempel',
    excerpt: 'Tulis empat baris, tempel di dekat layar, beri tahu orang serumah, lalu jalankan selama empat pekan. Lengkap dengan contoh isian dan cara memutuskan lanjut.',
    tags: ['Kebiasaan', 'Proyek iseng'],
    lead: 'Modalnya selembar kertas tempel dan keberanian mengucapkan “Kamis malam aku mau main” kepada orang yang tinggal bersamamu.',
    sections: [
      { id: 'kertas', title: 'Isi kertasnya', body:
        anatomy('Empat baris di kertas tempel', 'Contoh isian. Ganti hari, jam, dan nadanya.',
          ['Kamis, 20.00 sampai 21.00.', 'Waktu mulai dan berhenti. Paling lama satu jam.'],
          ['Tidak untuk dijual.', 'Menyingkirkan pertanyaan soal pembeli.'],
          ['Tidak perlu rapi.', 'Menahan tangan yang ingin menata folder.'],
          ['Boleh ditinggalkan kapan saja.', 'Mainan pekan lalu tidak menagih.']) +
        p('Tulis dengan tangan dan tempel di tempat yang terlihat saat kamu bermain. Kertas ini lebih berguna di menit kedua puluh, ketika kamu mulai tergoda merapikan sesuatu, daripada di menit pertama.') +
        p('Kenapa di kertas, padahal ada aplikasi pengingat? Aplikasi berada di tempat yang sama dengan pekerjaanmu, dan notifikasinya mudah digeser. Selembar kertas kuning yang agak miring sulit diabaikan, dan tidak bisa meminta pembaruan.') },
      { id: 'jam', title: 'Memilih jamnya', body:
        p('Jangan memilih jam yang indah di kepala. Lihat pekan lalu yang sungguh terjadi, lalu cari celahnya.') +
        table(['Pertanyaan', 'Contoh jawaban'],
          ['Malam apa yang paling sering kosong?', 'Senin dan Kamis'],
          ['Malam apa yang tenaganya masih ada?', 'Kamis, karena Senin penuh rapat'],
          ['Siapa yang biasanya bersamaku di jam itu?', 'Pasangan, menonton serial'],
          ['Apa yang wajib selesai sebelum jam itu?', 'Cuci piring'],
          ['Apa yang memaksaku berhenti?', 'Serialnya dimulai pukul sembilan']) +
        p('Untuk contoh ini jawabannya hampir tertulis sendiri: Kamis pukul delapan, selesai saat serialnya mulai. Pasanganmu tidak kehilangan apa pun, dan kamu punya alasan berhenti yang menyenangkan.') +
        p('Kalau tidak ada malam yang cocok, coba pagi hari libur sebelum orang lain bangun. Jangan memakai jam makan siang di kantor kecuali kamu benar-benar bisa menjauh dari meja kerja, karena satu pertanyaan dari rekan sudah cukup untuk mengubah suasananya.') },
      { id: 'bicara', title: 'Memberi tahu orang serumah', body:
        p('Langkah ini sering dilewati karena terasa sepele. Akibatnya jam bermain mengambil waktu orang lain diam-diam, dan protesnya datang ketika kamu sedang asyik.') +
        chat('Percakapan dua menit', 'Contoh. Tawarkan sesuatu, jangan hanya mengumumkan.',
          { who: 'Kamu', text: 'Mulai Kamis ini aku mau satu jam main laptop, jam delapan. Bukan kerjaan.', me: true },
          { who: 'Pasangan', text: 'Terus anak-anak siapa yang temani?' },
          { who: 'Kamu', text: 'Aku yang temani sampai delapan. Dan Selasa malam giliranmu keluar, gimana?', me: true },
          { who: 'Pasangan', text: 'Boleh. Aku mau badminton.' }) +
        p('Perhatikan hasil sampingannya. Ternyata ada orang lain di rumah yang juga butuh satu jam. Pembicaraan ini lebih adil kalau berujung pada dua kertas tempel.') },
      { id: 'pekan', title: 'Empat pekan', body:
        story('Yang mungkin terjadi', 'Contoh catatan. Punyamu akan berbeda.',
          { at: 'Pekan 1', title: 'Bingung mau apa', text: 'Dua puluh menit menatap layar, lalu membuat tombol yang mengeong.' },
          { at: 'Pekan 2', title: 'Mulai enak', text: 'Tombolnya sekarang mengeong dengan nada berbeda.', mood: 'up' },
          { at: 'Pekan 3', title: 'Terlewat', text: 'Ada rilis malam. Tidak diganti hari lain.', tag: 'hangus, tidak apa-apa' },
          { at: 'Pekan 4', title: 'Bosan, pindah', text: 'Kucing ditinggalkan. Membuat jam yang berjalan mundur.', mood: 'up' }) +
        p('Setiap selesai, tulis satu kata di pinggir kertas: “lucu”, “hambar”, “lupa waktu”. Jangan lebih panjang dari itu. Kamu sedang mengumpulkan petunjuk, dan laporan mingguan akan mengubah suasananya.',
          'Pekan pertama yang canggung hampir pasti terjadi. Sudah lama tidak ada yang bertanya kepadamu “kamu mau bikin apa?” tanpa disertai spesifikasi. Siapkan dua ide remeh di balik kertas untuk berjaga-jaga.') },
      { id: 'putus', title: 'Memutuskan setelah pekan keempat', body:
        table(['Kata yang terkumpul', 'Yang bisa dilakukan'],
          ['Banyak “lucu” dan “lupa waktu”', 'Lanjut empat pekan lagi, tanpa diubah'],
          ['Awalnya senang, lalu “beban”', 'Periksa apakah ada tujuan yang menyelinap masuk'],
          ['Hampir selalu terlewat', 'Jamnya salah. Pindahkan, atau kecilkan jadi 20 menit'],
          ['“Hambar” dari awal sampai akhir', 'Berhenti dengan tenang, coba satu jam untuk hal lain']) +
        p('Keempat hasil itu sama baiknya, sebab semuanya memberi tahu sesuatu. Berhenti setelah mencoba dengan jujur jauh lebih melegakan daripada bertahun-tahun merasa seharusnya punya proyek iseng.') +
        p('Kalau memutuskan lanjut, ganti kertasnya dengan yang baru dan tulis ulang keempat barisnya. Menulis ulang memberimu kesempatan memeriksa apakah jam dan aturannya masih pas. Kertas lama, dengan kata-kata di pinggirnya, boleh diselipkan di buku sebagai kenangan.') },
      { id: 'cek', title: 'Siap mulai?', body:
        checks('Sebelum Kamis pertama',
          'Kertasnya sudah ditempel dan terbaca dari kursi.',
          'Ada jam berhenti yang dijaga sesuatu di luar diriku.',
          'Orang serumah sudah tahu dan sudah mendapat gantinya.',
          'Notifikasi pekerjaan mati selama satu jam itu.',
          'Aku memakai laptop pribadi.',
          'Ada dua ide remeh sebagai cadangan.') +
        p('Tunda percobaan ini kalau pekan-pekan ke depan kamu tahu akan lembur, atau kalau tidurmu sudah berantakan. Empat pekan yang tenang bulan depan lebih berguna daripada empat pekan yang dipaksakan sekarang.',
          'Kalau tidak ada halangan, ambil kertasnya. Tulis baris pertama, dengan hari yang nyata, sebelum kamu pindah ke halaman lain. Tiga baris berikutnya tinggal disalin.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w48-30-jam-bermain-diambil-dari-mana',
    title: 'Dari Mana Kamu Mengambil Jam Bermainmu?',
    excerpt: 'Sehari tetap 24 jam, jadi setiap kesenangan menggeser sesuatu. Refleksi untuk melihat apa yang tergeser, siapa yang membayar, dan apakah harganya masih pantas.',
    tags: ['Refleksi', 'Keseimbangan'],
    lead: '“Aku ada waktu kok, malam-malam.” Kalimat itu benar, dan menyembunyikan satu keterangan: sebelum kamu pakai, malam itu milik apa atau milik siapa?',
    sections: [
      { id: 'lacak', title: 'Lacak satu jam terakhir', body:
        p('Pilih satu waktu terakhir ketika kamu mengerjakan sesuatu yang iseng, entah kode, gim, atau merakit rak. Tulis kapan mulai dan kapan selesai. Lalu jawab: kalau malam itu kamu tidak bermain, apa yang akan terjadi pada jam tersebut?',
          'Jangan menjawab “nggak ada”. Selalu ada sesuatu, walaupun cuma menggulir layar sambil rebahan. Yang kita cari adalah barang yang ditukar, supaya kamu bisa menilai pertukarannya.') +
        p('Kalau kamu tidak punya hal iseng sama sekali, balik pertanyaannya. Jam mana dalam sepekan yang paling tidak kamu ingat isinya? Di sanalah ruangnya mungkin berada.') +
        p('Tulis angkanya apa adanya, termasuk kalau “sebentar” itu ternyata tiga jam. Tidak ada yang akan memeriksa. Kamu sedang membuat peta, dan peta yang sopan tidak menolong orang yang tersesat.') },
      { id: 'asal', title: 'Empat sumber yang biasa', body:
        table(['Diambil dari', 'Tanda setelahnya', 'Pertanyaan untukmu'],
          ['Hiburan pasif', 'Biasanya terasa segar', 'Apakah ada yang kamu rindukan darinya?'],
          ['Tidur', 'Besoknya berat, kopi bertambah', 'Sudah berapa malam berturut-turut?'],
          ['Waktu bersama orang rumah', 'Ada yang mulai diam, atau menyindir', 'Apakah mereka sudah ditanya?'],
          ['Jam kerja', 'Cemas kalau ada yang lewat di belakangmu', 'Apa yang membuat siang harimu perlu pelarian?']) +
        p('Kebanyakan orang mengambil dari lebih dari satu sumber. Tandai yang paling besar. Kalau jawabanmu tidur, perlakukan sebagai kabar yang serius. Kekurangan tidur akan membuat semua kegiatan terasa lebih hambar, termasuk yang kamu lakukan untuk bersenang-senang.') +
        p('Baris pertama pun bisa menipu. Hiburan pasif kadang merupakan istirahat yang memang kamu butuhkan, terutama setelah hari yang penuh orang. Kalau kamu menggantinya dengan kode lalu merasa makin lelah, kembalikan saja serialnya.') },
      { id: 'bayar', title: 'Siapa yang membayar?', body:
        p('Kadang tagihannya tidak datang kepadamu. Coba bayangkan orang yang tinggal bersamamu ditanya, “Apa yang berubah sejak ia punya hobi itu?” Tulis jawaban yang menurutmu akan keluar, lalu, kalau berani, tanyakan sungguhan.') +
        chat('Pertanyaan yang jujur', 'Contoh percakapan dengan adik.',
          { who: 'Kamu', text: 'Kamis malam aku di depan laptop terus. Kamu keberatan nggak?', me: true },
          { who: 'Adik', text: 'Nggak. Cuma dulu kan kita nonton bareng.' },
          { who: 'Kamu', text: 'Kalau dipindah Jumat?', me: true },
          { who: 'Adik', text: 'Boleh. Tapi jangan bawa laptop.' }) +
        p('Jawaban “nggak, cuma...” adalah jenis yang perlu ditunggu sampai selesai. Bagian setelah kata “cuma” biasanya sudah disimpan beberapa pekan.') },
      { id: 'mainan', title: 'Masihkah itu bermain?', body:
        p('Mainan bisa berganti isi tanpa mengganti nama. Baca pernyataan di bawah dan perhatikan mana yang membuatmu berhenti sejenak.') +
        stack('Dari bermain ke bekerja, selapis demi selapis', 'Dibaca dari bawah ke atas. Semakin tinggi, semakin mirip pekerjaan.',
          { name: 'Ada yang menunggu', does: 'Kamu merasa harus memberi kabar.', without: 'kamu boleh menghilang sebulan' },
          { name: 'Ada angka', does: 'Kamu memeriksa jumlah pengunjung.', without: 'kamu tidak tahu dan tidak peduli' },
          { name: 'Ada urutan', does: 'Kamu mengerjakan yang penting dulu.', without: 'kamu mengerjakan yang lucu dulu' },
          { name: 'Ada rasa ingin', does: 'Kamu membukanya karena mau.', without: 'berhenti saja, sungguh' }) +
        p('Berada di lapisan atas belum tentu buruk. Mungkin kamu memang sedang membangun usaha, dan senang menjalaninya. Yang perlu diperiksa hanya apakah lapisan terbawahnya masih ada. Tanpa itu, kamu memegang pekerjaan kedua yang tidak pernah kamu lamar.') +
        p('Kalau ingin turun satu lapis, caranya konkret: matikan penghitung pengunjungnya, atau hapus daftar urutannya selama sebulan. Kemudian lihat apakah kamu masih membukanya.') },
      { id: 'pantas', title: 'Apakah harganya masih pantas?', body:
        ul(b('Kalau dibayar dengan menggulir layar dan kamu tertawa:') + ' pertahankan. Kamu mendapat pertukaran yang bagus.',
          b('Kalau dibayar dengan tidur:') + ' majukan jam mulainya, atau kecilkan durasinya. Dua puluh menit yang segar mengalahkan dua jam yang mengantuk.',
          b('Kalau dibayar orang lain:') + ' bicarakan, lalu tawarkan jam yang setara untuk mereka.',
          b('Kalau dibayar jam kerja:') + ' jangan buru-buru menghakimi diri. Cari tahu apakah kamu bosan, buntu, atau lelah, karena masing-masing punya obat yang berbeda.') +
        p('Harga juga berubah menurut musim. Jam yang murah saat kamu tinggal sendirian bisa menjadi mahal setelah ada bayi di rumah, dan murah lagi beberapa tahun kemudian. Jadi pertanyaan ini layak diulang sesekali. Jawaban lama tidak perlu dibela.') +
        p('Coba bayangkan juga arah sebaliknya: kalau jam bermain itu kamu kembalikan mulai besok, siapa yang paling senang, dan apa yang akan paling kamu rindukan? Dua jawaban itu diletakkan berdampingan sering lebih jelas daripada hitungan jam mana pun.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Lengkapi kalimat ini, lalu bacakan kepada orang yang terkena akibatnya:') +
        quote('“Jam bermainku [hari dan jam], kuambil dari [sumbernya]. Sebagai gantinya, [yang kamu tawarkan].”') +
        p('Kalau bagian terakhir sulit diisi, mungkin selama ini kamu belum tahu ada yang membayar. Sekarang sudah. Kalimatnya boleh berantakan. Orang yang mendengarnya akan lebih menghargai kamu yang bertanya daripada jadwal yang sempurna.',
          'Dan kalau setelah dihitung ternyata harganya murah dan tidak merugikan siapa pun, berhentilah menghitung. Tutup halaman ini, lalu gunakan jamnya. Kamu sudah membayarnya dengan jujur.') },
    ],
  },
];
