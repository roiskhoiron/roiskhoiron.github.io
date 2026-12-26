import { p, ul, ol, b, quote, table, fig, node, arr, row, story, vs, checks, chat, range } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w05-prolog-dua-hari-juga-beres',
    title: '“Dua Hari Juga Beres”',
    excerpt: 'Sebuah angka terucap sambil menutup tas, dan malamnya sudah menjadi jadwal orang lain. Prolog tentang memperkirakan waktu dengan lebih jujur.',
    tags: ['Estimasi', 'Komunikasi'],
    lead: 'Butuh sekitar dua detik untuk mengucapkannya dan lebih dari seminggu untuk menanggung akibatnya. Anehnya, hampir tidak ada yang merasa sedang berjanji.',
    sections: [
      { id: 'pintu', title: 'Pertanyaan di dekat pintu', body:
        p('Rapat sudah bubar. Kursi digeser, laptop ditutup, dan kamu sedang memasukkan charger ke tas. Pemilik jaringan bengkel motor yang memesan aplikasi itu berhenti sebentar di dekat pintu.') +
        chat('Percakapan sambil berdiri', 'Tidak ada yang mencatat, dan justru itu yang membuatnya terasa aman.',
          { who: 'Pemilik bengkel', text: 'Kalau pelanggan dikirimi pengingat servis, bisa? Kira-kira berapa lama?' },
          { who: 'Kamu', text: 'Dua hari juga beres, Pak.', me: true },
          { who: 'Pemilik bengkel', text: 'Berarti Rabu, ya.' }) +
        p('Di parkiran, kamu baru menyadari beberapa hal. Kamu belum membuka kodenya. Kamu belum tahu dari mana tanggal servis terakhir diambil. Kamu bahkan belum bertanya pengingatnya dikirim lewat apa.',
          'Malamnya sebuah pesan muncul di grup. Tiga kepala cabang sudah diberi tahu bahwa mulai Kamis, pelanggan akan menerima pengingat otomatis. Tebakanmu kini tertulis di kalender orang yang tidak ikut dalam percakapan itu.',
          'Tulisan ini mengikuti nasib angka dua tersebut selama beberapa hari. Di sepanjang jalannya ada enam gagasan tentang memperkirakan waktu, dan masing-masing punya artikel lanjutan.') },
      { id: 'angka', title: '1. Angka yang keluar sebelum berpikir', body:
        p('Dari mana datangnya angka dua? Kalau kamu jujur, rasanya mirip menjawab “baik” ketika ditanya kabar. Ruangan menunggu, dan diam terasa seperti tanda tidak mampu. Mulutmu mengisi kekosongan itu dengan bunyi yang paling masuk akal.',
          'Masalahnya, dua orang di percakapan itu memegang benda yang berbeda. Kamu memegang tebakan. Ia memegang tanggal. Begitu ia meneruskannya ke cabang, tidak ada lagi catatan kecil yang menjelaskan bahwa angkanya belum diperiksa.',
          'Obat pertamanya sederhana, yaitu satu kalimat penahan yang jujur dan punya jam: “Saya belum lihat kodenya. Sore ini saya kabari.” Kalimat itu tidak membuatmu terlihat lambat. Yang membuatmu terlihat buruk adalah kalau sorenya kamu tidak mengabari.') },
      { id: 'sempurna', title: '2. Rencana untuk hari yang sempurna', body:
        p('Kamu tidak langsung panik. Di rumah, kamu menulis rencananya, dan hasilnya rapi. Hari pertama, cari pelanggan yang sudah waktunya servis. Hari kedua, sambungkan ke layanan pengirim pesan, uji, rilis.',
          'Rencana itu benar untuk hari tanpa rapat, tanpa telepon dari cabang, dengan data yang bersih dan kode yang langsung jalan. Hari seperti itu memang ada. Kamu mengingat satu, bulan lalu. Justru karena langka dan menyenangkan, ia yang muncul ketika kepalamu mencari contoh “satu hari kerja”.') +
        vs('Satu hari di rencana dan di kalender', 'Yang dibayangkan', 'Yang biasanya terjadi',
          ['Pagi utuh untuk menulis kode', 'Rapat, lalu satu jam tersisa'],
          ['Data siap dipakai', 'Data siap dirapikan'],
          ['Akun layanan langsung aktif', 'Menunggu persetujuan']) +
        p('Hari terbaikmu bukan kebohongan. Ia hanya contoh yang buruk untuk mewakili sisanya. Perkiraan yang masuk akal dimulai dari hari Selasa yang biasa-biasa saja.') },
      { id: 'setengah', title: '3. Hari kedua, baru setengah jalan', body:
        p('Senin berjalan lancar sampai daftar pelanggan muncul di layar dan kamu melihat kolom nomor teleponnya. Ada yang diawali 08, ada yang +62, ada yang diberi strip. Beberapa kosong. Satu baris berisi “nomor istri”.',
          'Merapikannya memakan sisa hari. Besoknya kamu menemukan pelanggan dengan tiga motor, yang dengan logika sekarang akan menerima tiga pesan pada pagi yang sama. Lalu satu cabang menelepon karena nota tidak bisa dicetak.') +
        story('Ke mana dua hari itu pergi', 'Tidak ada bencana di daftar ini. Itulah yang membuatnya penting.',
          { at: 'Senin pagi', title: 'Daftar pelanggan jadi', text: 'Sesuai rencana, bahkan sedikit lebih cepat.', mood: 'up' },
          { at: 'Senin siang', title: 'Nomor telepon berantakan', text: 'Sisa hari dipakai untuk merapikan bentuknya.' },
          { at: 'Selasa siang', title: 'Satu orang, tiga motor', text: 'Aturan yang tidak terpikir saat menyebut angka.' },
          { at: 'Selasa sore', title: 'Cabang menelepon', text: 'Satu jam hilang untuk hal yang wajar ditolong.' },
          { at: 'Pukul 18.00', title: 'Hari kedua belum disentuh', text: 'Layanan pengirim pesan belum didaftarkan.', mood: 'down' }) +
        p('Kita sering menunggu server mati sebagai alasan terlambat. Kenyataannya, rencana lebih sering habis oleh hal biasa yang dijumlahkan. Karena itu, urutan kerja ikut menentukan. Bagian yang paling tidak pasti, seperti mendaftar ke layanan luar dan melihat data asli, sebaiknya disentuh pertama.') },
      { id: 'catatan', title: '4. Membuka catatan lama', body:
        p('Malam itu kamu mengirim kabar bahwa pengingatnya belum siap. Setelahnya, kamu membuka riwayat tiketmu sendiri, sekadar ingin tahu apakah ini kebetulan.') +
        table(['Tugas (contoh)', 'Perkiraan', 'Kenyataan'],
          ['Cetak nota', '1 hari', '3 hari'],
          ['Stok suku cadang', '2 hari', '5 hari'],
          ['Riwayat servis', '3 hari', '4 hari'],
          ['Ganti foto motor', '½ hari', '2 hari']) +
        p('Enam setengah hari menjadi empat belas, dan tidak satu pun yang selesai lebih cepat. Kalau melesetnya acak, seharusnya ada yang kepanjangan. Karena semuanya kependekan, ada sesuatu yang terus-menerus lupa kamu hitung.',
          'Melihatnya ternyata melegakan. Keterlambatan yang tadinya terasa seperti kegagalan pribadi berubah menjadi pola, dan pola bisa dipakai. Empat baris memang sedikit. Namun empat baris itu sudah lebih jujur daripada ingatanmu tentang hari yang sempurna.') },
      { id: 'rentang', title: '5. Dua angka dan satu alasan', body:
        p('Pagi berikutnya kamu menelepon. Kali ini kamu membawa rentang, lengkap dengan sebabnya: tiga hari kalau pendaftaran layanan pesan lancar, enam kalau diminta dokumen tambahan. Kamis sore sudah ketahuan yang mana.') +
        range('Tebakan awal dan kabar yang baru', 'Contoh dari cerita ini. Batang yang lebih lebar justru lebih bisa dipegang.', 'hari', 8,
          { name: 'Terucap di dekat pintu', from: 2, to: 2, note: 'tanpa pemeriksaan' },
          { name: 'Setelah diperiksa', from: 3, to: 6, note: 'dihitung dari hari ini' }) +
        p('Di seberang sana hening sebentar. “Jadi yang saya sampaikan ke cabang yang mana?” Pertanyaan itu adil. Rentang memindahkan sebagian ketidakpastian kepada orang yang harus membuat janji, dan ia sudah terlanjur berjanji sekali.',
          '“Sampaikan yang enam, Pak. Kalau lebih cepat, itu kabar baik.” Ia tetap kesal, dan kekesalan itu harga dari angka yang keluar tanpa diperiksa. Kamis sore kamu menepati bagian kecilnya: memberi kabar bahwa dokumen tambahan memang diminta. Pengingat pertama terkirim di hari kelima, dan tidak ada yang terkejut.') },
      { id: 'salah', title: '6. Pertanyaan sebelum angka', body:
        p('Sebulan kemudian, adegannya terulang. Kursi digeser, dan ada ide baru di dekat pintu. Angkanya sudah ada di ujung lidahmu. Kali ini kamu meletakkan charger kembali di meja, meminta waktu sampai sore, lalu menjawab empat pertanyaan untuk dirimu sendiri.') +
        fig('Yang terjadi sebelum angka keluar', 'Kotak yang disorot paling sulit dibujuk untuk ikut optimis.',
          row(node('Apa yang bisa salah?', 'Tulis tiga'), arr(), node('Kode mana yang asing?', 'Buka sebentar'), arr(), node('Siapa yang ditunggu?', 'Hubungi hari ini'), arr(), node('Yang mirip berapa lama?', 'Lihat catatan', true))) +
        p('Cara ini tidak perlu dipakai untuk semuanya. Pekerjaan satu jam lebih baik langsung dikerjakan. Kalau orang hanya ingin tahu besar atau kecil, jawab dengan satu kata. Dan kalau tanggalnya tidak bisa bergeser, pertanyaan yang berguna adalah apa yang boleh dikurangi.') },
      { id: 'mulai', title: 'Mulai dari mana', body:
        p('Keenam gagasan ini saling menyambung, tetapi kamu boleh masuk dari pintu yang paling dekat dengan masalahmu hari ini:') +
        ul('Sering menyesal beberapa menit setelah menjawab? Mulai dari ' + b('gagasan pertama') + '.',
          'Rencanamu selalu rapi dan selalu mundur? Baca ' + b('kedua dan ketiga') + '.',
          'Merasa setiap keterlambatan hanya nasib buruk? Buka ' + b('gagasan keempat') + ' bersama riwayat tiketmu.',
          'Angkamu selalu ditawar atau disalahartikan? Langsung ke ' + b('gagasan kelima') + '.',
          'Sudah tahu semuanya dan tetap keceplosan? ' + b('Gagasan keenam') + ' berisi latihannya.') +
        p('Tidak ada yang akan membuatmu selalu tepat. Memperkirakan berarti berbicara tentang sesuatu yang belum terjadi, dan sebagian akan tetap mengejutkan. Yang bisa kamu perbaiki adalah kejujuran angkanya, alasan di belakangnya, dan seberapa cepat orang lain tahu ketika keadaannya berubah.',
          'Jadi, sebelum tasnya ditutup, ada baiknya kita kembali ke meja sebentar.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w05-38-satu-halaman-sebelum-menyebut-hari',
    title: 'Satu Halaman untuk Dibuka Sebelum Menyebut Hari',
    excerpt: 'Ringkasan enam gagasan tentang memperkirakan waktu: kalimat siap pakai, daftar periksa, dan cara membaca angka yang terlanjur meleset.',
    tags: ['Ringkasan', 'Estimasi'],
    lead: 'Halaman ini dibuat untuk dibaca sambil berdiri, saat seseorang baru saja bertanya “kira-kira berapa lama?” dan kamu sudah meminta waktu sampai sore.',
    sections: [
      { id: 'perjalanan', title: 'Perjalanan sebuah angka', body:
        p('Pengingat servis untuk bengkel itu awalnya “dua hari”. Lalu nomor telepon ternyata berantakan, satu pelanggan ternyata punya tiga motor, dan layanan pengirim pesan ternyata meminta dokumen. Semuanya hal biasa.') +
        fig('Tiga versi dari pekerjaan yang sama', 'Pekerjaannya tidak berubah. Yang bertambah adalah apa yang sudah dilihat.',
          row(node('Di dekat pintu', '“Dua hari”'), arr('dua hari lewat'), node('Setelah diperiksa', '“Tiga sampai enam hari lagi”', true), arr('Kamis sore'), node('Setelah pasti', '“Kita di sisi enam”'))) +
        p('Versi kedua lebih panjang dan kurang enak didengar. Ia juga satu-satunya yang membuat kepala cabang bisa menyusun rencana tanpa dikejutkan.') },
      { id: 'enam', title: 'Enam gagasan, enam kalimat', body:
        table(['Gagasan', 'Ingat ini', 'Kalimat siap pakai'],
          ['Angka spontan', 'Tebakanmu adalah tanggal bagi orang lain.', '“Saya cek dulu, jam empat saya kabari.”'],
          ['Hari sempurna', 'Hitung dengan hari biasa.', '“Jam utuh saya sekitar empat per hari.”'],
          ['Hal biasa', 'Dahulukan yang paling tidak pasti.', '“Boleh lihat contoh data aslinya?”'],
          ['Catatan lama', 'Perhatikan arah melesetnya.', '“Yang mirip dulu makan lima hari.”'],
          ['Rentang', 'Beri sebab dan tanggal kepastian.', '“Untuk janji ke luar, pakai yang panjang.”'],
          ['Yang bisa salah', 'Tanyakan sebelum menyebut angka.', '“Tiga hal ini bisa menggeser tanggalnya.”']) +
        p('Angka di kolom kanan hanya contoh. Ganti dengan milikmu, terutama jam utuh per hari, karena bagian itu sangat berbeda antara satu orang dan lainnya.') },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Sebelum menyebut angka',
          'Aku sudah membuka bagian kode yang akan disentuh.',
          'Aku sudah melihat contoh data asli.',
          'Aku menulis tiga hal yang bisa salah.',
          'Aku tahu siapa di luar tim yang harus ditunggu, dan sudah menghubunginya.',
          'Aku sudah melihat kenyataan dari pekerjaan yang mirip.') +
        checks('Saat dan setelah menyebutnya',
          'Ada dua ujung, dan masing-masing punya sebab.',
          'Ada hari saat aku akan memberi kabar yang lebih pasti.',
          'Aku menyarankan angka mana yang boleh diteruskan.',
          'Perkiraan awalku tertulis di tabel sebelum pekerjaan dimulai.') +
        p('Untuk pekerjaan sejam, tutup halaman ini dan kerjakan saja. Daftar ini untuk angka yang akan dipegang orang lain.') },
      { id: 'meleset', title: 'Kalau tetap meleset', body:
        p('Pada suatu hari angkamu akan salah lagi. Yang membedakan hasilnya adalah apa yang kamu lakukan pada jam pertama setelah menyadarinya.') +
        ol('Kabari sekarang, walau angka barunya belum ada. Sebutkan kapan angka itu akan kamu kirim.',
          'Hitung ulang dari laju yang nyata, tanpa diskon untuk menebus rasa bersalah.',
          'Tawarkan pilihan: sebagian selesai tepat waktu, atau semuanya mundur.',
          'Setelah reda, tulis satu kalimat tentang hal yang tidak kamu lihat di awal.') +
        quote('“Perkiraan saya untuk Rabu keliru, data nomornya perlu dirapikan dulu. Sore ini saya kirim hitungan yang baru. Tolong cabang jangan dijanjikan apa-apa dulu.”') },
      { id: 'jujur', title: 'Tiga pertanyaan untukmu', body:
        ul(b('Di mana angkamu biasanya terucap?') + ' Kalau jawabannya pintu, lift, atau grup malam hari, latih kalimat penahan. Kemampuan menghitungmu mungkin sudah baik-baik saja.',
          b('Siapa yang paling sering menanggung akibatnya?') + ' Kalau orang itu bukan kamu, tanyakan kepadanya kabar seperti apa yang paling membantu.',
          b('Apa penyebab yang sudah muncul dua kali?') + ' Ia sudah berhak mendapat baris tetap dalam perkiraanmu.') +
        p('Kalau kamu belum bisa menjawab pertanyaan ketiga, itu berarti catatannya belum ada. Tidak apa-apa. Sekarang kamu tahu harus mulai dari mana.') },
      { id: 'langkah', title: 'Satu langkah hari ini', body:
        p('Ambil tiga tugas terakhirmu dan tulis dua angka untuk masing-masing: perkiraan dan kenyataan. Jangan cari alasan dulu, dan jangan pilih yang bagus-bagus. Simpan di tempat yang bisa dibuka dari ponsel.',
          'Lalu tunggu. Cepat atau lambat akan ada yang bertanya sambil berjalan ke pintu. Kamu akan merasakan angka itu naik ke ujung lidah, bulat dan meyakinkan. Letakkan apa pun yang sedang kamu pegang, buka catatanmu, dan katakan bahwa kamu akan mengabari sore ini.',
          'Setelah itu, bagian terpentingnya tinggal satu: sorenya, benar-benar kabari.') },
    ],
  },
];
