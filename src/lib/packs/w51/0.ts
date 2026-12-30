import { p, ul, ol, b, quote, table, vs, checks, story, stack, cycle, iceberg, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w51-prolog-surat-untuk-tahun-pertama',
    title: 'Surat untuk Kamu yang Baru Mulai Menjadi Programmer',
    excerpt: 'Surat terbuka untuk tahun pertama: tugas yang katanya gampang, sibuk terlihat pintar, soal yang tidak lengkap, penolong, kebiasaan kecil, lalu tahun kedua.',
    tags: ['Karier', 'Tahun pertama'],
    lead: 'Halo, kamu. Mungkin surat ini terbuka di hari pertama kerja, ketika laptopnya masih dipasangi ini dan itu. Mungkin juga di pekan ketiga, ketika kamu mulai lelah mengangguk.',
    sections: [
      { id: 'buka', title: 'Sebelum mulai, duduk dulu', body:
        p('Surat ini tidak punya nama pengirim, dan tidak akan bercerita tentang betapa hebatnya seseorang dulu. Ia hanya mengumpulkan hal-hal yang rasanya perlu didengar pada tahun pertama, dari orang yang tidak sedang menilaimu.',
          'Tidak ada ujian di akhirnya. Kamu boleh membacanya sepotong di bus dan sepotong lagi pekan depan. Di dalamnya ada enam gagasan, dan masing-masing punya artikel lanjutan yang bisa kamu buka ketika kejadiannya sedang menimpamu.') +
        story('Peta suratnya', 'Urutannya mengikuti tahun pertama yang umum. Tahunmu boleh berbeda.',
          { at: '1', title: 'Yang katanya gampang', text: 'Sejam berlalu dan belum ada yang berubah.', mood: 'down' },
          { at: '2', title: 'Sibuk terlihat baik', text: 'Pintar, serba tahu, dan cepat.', mood: 'down' },
          { at: '3', title: 'Soal yang bergerak', text: 'Pertanyaannya sendiri belum lengkap.' },
          { at: '4', title: 'Kursi yang ditarik', text: 'Seseorang berkata ia pernah kena juga.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Kebiasaan kecil', text: 'Cukup murah untuk hari yang melelahkan.', mood: 'up' },
          { at: '6', title: 'Tahun kedua', text: 'Bingungnya berganti, dan ada orang baru di sebelahmu.' }) },
      { id: 'gampang', title: 'Gampang, kata orang yang sudah tahu tempatnya', body:
        p('Bayangkan satu hari biasa di aplikasi pendaftaran puskesmas. Kamu diminta mengganti tulisan di sebuah tombol. Orang di sebelahmu bilang itu gampang. Kamu mencari tulisannya di dalam proyek dan menemukannya di empat belas tempat.',
          'Sejam kemudian kamu belum mengganti apa-apa. Lebih buruk lagi, kamu takut bertanya, karena bertanya soal hal gampang terdengar seperti pengakuan.',
          'Simpan kalimat ini di dekatmu: ' + b('gampang bagi orang yang sudah tahu tempatnya') + '. Ia tahu mana dari empat belas itu yang dipakai halaman pendaftaran dan mana yang sisa percobaan lama. Kamu belum tahu. Selisih kalian ada pada peta, dan peta bisa digambar sedikit demi sedikit.',
          'Jadi jangan ukur hari pertamamu dari jumlah baris yang berubah. Mengenali ruangan adalah pekerjaan, walaupun tidak pernah muncul di papan tugas.') },
      { id: 'terlihat', title: 'Tiga hal yang mudah dikira penting', body:
        p('Setelah beberapa hari seperti itu, wajar kalau kamu mulai menjaga penampilan. Kamu menahan pertanyaan supaya terlihat pintar. Kamu membuka tujuh tutorial supaya terasa tahu semua alat. Kamu menjanjikan tugas dua hari selesai sore ini supaya dianggap cepat, lalu mengerjakannya diam-diam sampai malam.',
          'Ketiganya masuk akal. Tidak ada yang ingin tampak sebagai orang yang salah direkrut. Sayangnya, ketiganya menghasilkan pemandangan yang sama dari luar.') +
        iceberg('Kamu, dilihat dari meja seberang', 'Senior yang ingin menolong hanya melihat bagian atasnya.', 'Anak baru yang lancar-lancar saja',
          'Dua hari mentok di masalah yang sama', 'Catatan berisi singkatan yang belum terjawab', 'Tugas yang dikerjakan sampai tengah malam', 'Enam tutorial yang berhenti di bagian pertama') +
        p('Orang di sekitarmu punya niat baik dan waktu yang terbatas. Mereka mendatangi meja yang tampak membutuhkan. Kalau mejamu selalu tampak tenang, mereka berjalan terus sambil berpikir, syukurlah, yang ini aman.',
          'Kalau kamu sedang di situ sekarang, tenang. Banyak yang memulai dari sana. Hanya jangan menetap terlalu lama.') },
      { id: 'kelas', title: 'Soalnya datang belum jadi', body:
        p('Ada kejutan lain yang jarang diperingatkan. Di kelas, soal datang lengkap dengan masukan, keluaran, dan satu jawaban. Di tempat kerja, soalnya berbunyi, “Halamannya aneh, tolong dilihat ya.”') +
        vs('Yang berpindah menjadi bagianmu', 'Di kelas', 'Di tempat kerja',
          ['Soal sudah dirapikan pengajar', 'Kamu mencari dulu apa soalnya'],
          ['Mulai dari berkas kosong', 'Mulai dari kode orang yang sudah pindah'],
          ['Salah mengurangi nilai', 'Salah menahan urusan seseorang, lalu diperbaiki bersama'],
          ['Jawaban benar pasti dihargai', 'Hasil yang benar bisa batal karena rencana berubah']) +
        p('Pada hari yang buruk, daftar itu membuat sekolahmu terasa sia-sia. Padahal cara berpikirnya tetap terpakai: memecah masalah, menguji dugaan, memeriksa hasil. Bedanya, bagian tersulit sekarang sering berupa manusia yang belum selesai bercerita. Pagi yang habis untuk bertanya “halaman yang mana, dan seharusnya bagaimana?” adalah pagi yang dipakai bekerja.') },
      { id: 'kursi', title: 'Lalu seseorang menarik kursi', body:
        p('Suatu hari kamu akan mentok cukup lama sampai tidak ada pilihan lain. Kamu mengetik pesan dengan tangan dingin, menghapusnya, mengetik lagi, lalu mengirimnya sebelum berubah pikiran.',
          'Orang yang kamu takuti itu datang, menarik kursi, dan berkata, “Oh, ini. Aku juga pernah kena.” Sepuluh menit kemudian selesai. Ada rasa lega, dan ada rasa sebal kecil karena pertanyaan itu sebenarnya sudah bisa diajukan dua hari sebelumnya.') +
        quote('Di titik inilah tahun pertama biasanya berbelok. Kodenya masih sama sulit. Kamu saja yang berhenti mengerjakannya seperti ujian.') +
        p('Perhatikan pula penolong yang tidak menulis kode. Penguji yang memberitahumu lebih dulu. Petugas layanan yang tahu layar mana yang membuat orang marah. Teman seangkatan yang mengirim, “Kamu juga bingung?” Ketika berterima kasih, sebutkan apa yang mereka lakukan. Ucapan seperti itu diingat lama.') },
      { id: 'kecewa', title: 'Hari ketika semuanya benar dan tetap terasa kalah', body:
        p('Ada satu jenis hari yang jarang masuk nasihat. Kamu memahami soalnya, bertanya pada waktunya, mengerjakan dengan rapi, lalu rencananya berubah dan hasilnya tidak jadi dipakai. Tidak ada yang marah. Orang bahkan berterima kasih. Rasanya tetap kosong.',
          'Boleh kecewa sebentar. Kamu sudah menaruh perhatian di sana. Setelah itu, ambil yang masih bisa dibawa: cara yang baru kamu pelajari, orang yang baru kamu kenal, bagian proyek yang tidak lagi asing. Simpan kodenya kalau ada kemungkinan dipakai, dan tulis alasannya berhenti supaya tidak ada yang mengira kamu lupa menyelesaikannya.',
          'Hari seperti ini akan datang lagi di tahun kesepuluh. Yang berubah hanya seberapa cepat kamu mengenalinya, dan siapa yang kamu ajak minum teh sesudahnya.') },
      { id: 'kecil', title: 'Kebiasaan yang selamat dari pekan rilis', body:
        p('Semangat awal tahun suka melahirkan rencana besar, dan rencana besar suka tumbang di pekan ketiga. Yang bertahan biasanya muat dalam beberapa menit.') +
        cycle('Satu putaran sehari', 'Setiap titik menempel pada hal yang memang sudah kamu kerjakan.', 'Hari kerja',
          ['Baca', 'pesan error sampai baris terakhir.'],
          ['Batasi', 'waktu mencoba sendiri, lalu bertanya sambil menunjukkan hasilnya.'],
          ['Simpan', 'perubahan dalam potongan kecil beserta alasannya.'],
          ['Tulis', 'satu kalimat tentang yang kamu pahami hari ini.']) +
        p('Murah tetap punya harga. Kamu pulang beberapa menit lebih lambat, dan orang lain jadi tahu apa yang belum kamu tahu. Hasilnya pun baru terasa berbulan-bulan kemudian, ketika kamu mencari cara menyelesaikan masalah lama dan menemukan bahwa penulis jawabannya kamu sendiri, lengkap dengan salah ketiknya.',
          'Kalau suatu hari terlewat, lanjutkan besok. Tidak ada utang yang perlu dilunasi.') },
      { id: 'kedua', title: 'Yang menunggu di tahun kedua', body:
        p('Tahun kedua tidak membuatmu tahu segalanya. Dulu kamu bingung di mana berkasnya. Nanti kamu bingung apakah berkas itu seharusnya ada. Pertanyaannya tumbuh bersamamu.',
          'Tidak semua isi surat ini cocok untukmu. Kalau kamu sudah nyaman bertanya, lewati bagian itu. Kalau kamu datang dari pekerjaan lain, mungkin banyak yang sudah kamu kenal. Dan kalau tempat kerjamu mengejek atau menghukum orang yang bertanya, jangan menyimpulkan bahwa kamu yang kurang. Kebiasaan kecil tidak memperbaiki tempat seperti itu, dan kamu boleh mencari yang lebih baik.') +
        table(['Yang sedang kamu rasakan', 'Buka bagian'],
          ['Semua orang bilang tugasku mudah', '1. Yang katanya gampang'],
          ['Aku capek berpura-pura paham', '2. Sibuk terlihat baik'],
          ['Tugasnya cuma satu kalimat kabur', '3. Soal yang bergerak'],
          ['Aku ingin bertanya dan tidak berani', '4. Kursi yang ditarik'],
          ['Rencana belajarku selalu berhenti', '5. Kebiasaan kecil'],
          ['Aku ragu apakah aku cocok di sini', '6. Tahun kedua']) +
        p('Suatu pagi akan ada orang baru di sebelahmu. Ia mengangguk pada singkatan yang tidak ia kenal, sedikit terlambat. Kamu akan tahu persis apa yang harus dilakukan, karena seseorang pernah melakukannya untukmu, atau karena kamu pernah berharap ada yang melakukannya.',
          'Untuk sekarang, minumlah dulu. Lalu ambil satu pertanyaan yang sudah kamu simpan lebih dari sehari, dan kirimkan.',
          'Salam hangat, dari sebuah surat.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w51-38-surat-tahun-pertama-dalam-selembar',
    title: 'Tahun Pertama dalam Selembar Kertas yang Bisa Dilipat',
    excerpt: 'Ringkasan surat tahun pertama: enam gagasan, kalimat yang bisa dipinjam, daftar periksa mingguan, dan satu langkah sesuai keadaanmu hari ini.',
    tags: ['Ringkasan', 'Tahun pertama'],
    lead: 'Surat panjang jarang dibaca dua kali. Selembar ini dibuat untuk diselipkan di laci dan dibuka pada hari yang jelek.',
    sections: [
      { id: 'inti', title: 'Tiga kalimat, kalau waktumu sedikit', body:
        ol('“Gampang” berarti gampang bagi orang yang sudah tahu tempatnya.',
          'Terlihat lancar terus-menerus menjauhkan orang yang ingin menolong.',
          'Kebiasaan yang bertahan biasanya cukup kecil untuk hari yang melelahkan.') +
        p('Kalau hari ini sedang berat, berhenti di sini pun boleh. Sisanya menunggu sampai kamu punya tenaga.') },
      { id: 'enam', title: 'Enam gagasan dan kalimat pinjamannya', body:
        table(['Gagasan', 'Yang diingat', 'Kalimat yang bisa dipakai'],
          ['Tugas yang katanya gampang', 'Mengenali tempat adalah bagian dari kerja', '“Ada empat belas tempat. Yang dipakai halaman ini yang mana?”'],
          ['Terlihat baik-baik saja', 'Bantuan datang ke tempat yang kelihatan butuh', '“Bagian ini jalan, bagian itu aku masih mentok.”'],
          ['Soal yang bergerak', 'Melengkapi soal dulu, baru mengerjakan', '“Seharusnya tampil apa, dan sekarang tampil apa?”'],
          ['Orang yang menolong', 'Jawaban sering ada di luar tim programmer', '“Penjelasanmu soal tadi bikin aku paham.”'],
          ['Kebiasaan kecil', 'Ukur dari hari terberat', '“Hari ini aku paham bahwa …”'],
          ['Tahun kedua', 'Bingungnya berganti jenis', '“Dulu aku juga pusing di situ.”']) },
      { id: 'lapis', title: 'Apa bertumpu pada apa', body:
        p('Keenamnya saling menopang. Kalau kamu bingung mulai dari mana, mulailah dari lapis paling bawah yang masih goyah.') +
        stack('Dari dasar ke atas', 'Lapis atas sulit berdiri kalau yang di bawahnya hilang.',
          { name: 'Menolong orang berikutnya', does: 'Pengalamanmu dipakai orang lain.', without: 'setiap orang baru mengulang dari nol' },
          { name: 'Mencatat dan menyimpan', does: 'Yang dipahami hari ini bisa dicari lagi.', without: 'masalah lama terasa baru' },
          { name: 'Bertanya dengan bukti', does: 'Kebingungan menjadi pekerjaan bersama.', without: 'dua hari habis untuk sepuluh menit' },
          { name: 'Tempat yang cukup aman', does: 'Bertanya dan salah tidak dihukum.', without: 'semua lapis di atasnya melelahkan' }) +
        p('Lapis terbawah sebagian besar berada di luar kendalimu. Kalau ia tidak ada, kekuranganmu bukan penjelasan yang tepat. Bicarakan dengan orang yang kamu percaya, dan pertimbangkan tempat lain ketika keadaanmu memungkinkan.') },
      { id: 'jumat', title: 'Periksa setiap Jumat sore', body:
        p('Cukup tiga menit. Centang yang memang terjadi, dan biarkan sisanya kosong tanpa rasa bersalah.') +
        checks('Pekan ini',
          'Aku menanyakan setidaknya satu hal sebelum ia basi.',
          'Aku menyebut keadaan pekerjaanku dengan jujur kepada seseorang.',
          'Aku melengkapi tugas yang kabur sebelum mulai mengerjakannya.',
          'Aku berterima kasih kepada seseorang dengan menyebut kejadiannya.',
          'Ada sedikitnya satu kalimat baru di catatanku.',
          'Aku pulang pada jam yang wajar di sebagian besar hari.') +
        p('Kalau butir pertama kosong beberapa pekan berturut-turut, cari tahu sebabnya. Mungkin pekerjaanmu sedang lancar. Mungkin kamu kembali menahan pertanyaan.') },
      { id: 'keadaan', title: 'Pilih langkah sesuai keadaanmu', body:
        ul(b('Hari-hari pertama.') + ' Buat kamus singkatan dan catat siapa yang bisa ditanya tentang apa.',
          b('Sedang mentok lebih dari sehari.') + ' Tulis tiga kalimat: tujuan, percobaan dan hasilnya, titik berhenti. Kirim sebelum makan siang.',
          b('Merasa tertinggal.') + ' Ambil pertanyaanmu dari bulan lalu, dan hitung yang sekarang bisa kamu jawab.',
          b('Sudah hampir setahun.') + ' Tulis surat pendek untuk dirimu tahun depan dan pasang pengingatnya.',
          b('Berat setiap hari, sampai terbawa ke rumah.') + ' Ceritakan kepada satu orang yang kamu percaya. Kalau tidak kunjung reda, tenaga profesional seperti psikolog juga bisa menemanimu.') +
        p('Satu langkah cukup untuk hari ini. Kalau kamu mengambil semuanya sekaligus, kertas ini akan bernasib sama dengan jadwal belajar dua jam itu.') },
      { id: 'salahpaham', title: 'Yang boleh kamu lepaskan', body:
        p('Beberapa keyakinan ikut masuk ke tas tanpa diundang. Kalau kamu menemukannya, keluarkan pelan-pelan.') +
        vs('Ganti isinya', 'Kalimat lama', 'Kalimat yang lebih adil',
          ['“Pekan pertama harus langsung berguna.”', '“Pekan pertama untuk mengenali tempatnya.”'],
          ['“Semua alat harus kukuasai dulu.”', '“Aku belajar alat yang diminta tugas ini.”'],
          ['“Ilmuku dulu tidak terpakai.”', '“Cara berpikirnya terpakai, soalnya yang berganti.”'],
          ['“Aku harus bisa sendiri dulu.”', '“Aku coba sampai batas waktu, lalu bertanya.”'],
          ['“Sekali bolong, gagal.”', '“Kemarin kosong, hari ini isi.”'],
          ['“Tidak betah pasti salahku.”', '“Sebagian aku pelajari, sebagian urusan tempatnya.”']) +
        p('Kalimat lama itu punya alasan untuk datang, jadi tidak perlu dimusuhi. Cukup kenali suaranya, lalu ucapkan pasangannya.') },
      { id: 'yakin', title: 'Ukuran yang sebaiknya kamu lihat', body:
        dots('Apa yang bercerita tentang kemajuanmu', 'Penilaian kasar, untuk mengimbangi rasa cemas.',
          ['Pertanyaan lama yang kini bisa kamu jawab', 5, 'Bukti paling jelas, dan paling jarang dihitung.'],
          ['Jenis pertanyaanmu berubah', 4, 'Dari letak berkas ke alasan di baliknya.'],
          ['Jumlah tugas selesai', 2, 'Bergantung pada besar kecilnya tugas.'],
          ['Tidak pernah bertanya', 0, 'Lebih sering berarti ada yang disembunyikan.']) +
        p('Lipat kertasnya. Simpan di tempat yang akan kamu temukan tanpa sengaja. Dan kalau suatu hari kamu menemukannya dalam keadaan sudah tidak membutuhkannya, berikan kepada orang di kursi sebelah.') },
    ],
  },
];
