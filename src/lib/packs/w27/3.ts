import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, iceberg, anatomy, fig, node, arr, row, ask, dots, quad, hub } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w27-13-menjawab-apa-lupa-mengapa',
    title: 'Dokumentasi yang Menjawab Apa dan Lupa Mengapa',
    excerpt: 'Setiap kalimatnya benar, tetapi tidak satu pun memberi tahu apakah kamu boleh mengubahnya. Cara menemukan alasan yang tidak ikut tertulis.',
    tags: ['Dokumentasi', 'Keputusan teknis'],
    lead: 'Baca ulang dokumentasi proyekmu dengan satu kata di kepala: kenapa. Halaman yang tadi terasa lengkap mendadak penuh ruang kosong.',
    sections: [
      { id: 'ulang', title: 'Halaman yang sama, mata yang berbeda', body:
        p('Kembali ke aplikasi rumah kos yang kamu warisi. Dokumentasinya memuat tiga kalimat ini, dan semuanya cocok dengan kode: tagihan dibuat pukul 04.00, denda dihitung mulai hari keenam, pengingat dikirim lewat layanan pesan.',
          'Pada bacaan pertama kamu mengangguk. Pada bacaan kedua, dengan pertanyaan “kenapa”, ketiganya berubah menjadi teka-teki.') +
        table(['Yang tertulis', 'Yang tidak tertulis'],
          ['Tagihan dibuat pukul 04.00', 'Kenapa tidak tengah malam?'],
          ['Denda mulai hari keenam', 'Siapa yang memutuskan enam?'],
          ['Pengingat lewat layanan pesan', 'Akunnya atas nama siapa?']) +
        p('Kalimat kiri cukup kalau kamu hanya ingin menjalankan sistemnya. Begitu ada yang meminta perubahan, kolom kanan yang kamu butuhkan.') },
      { id: 'beda', title: 'Kenapa alasan mengubah segalanya', body:
        p('Pengelola kos meminta tagihan dikirim pukul 00.05 supaya penghuni melihatnya saat bangun. Perubahannya satu angka. Bolehkah?',
          'Kalau pukul empat dipilih asal saja, boleh sekarang juga. Kalau dipilih karena pencadangan data berjalan tengah malam dan keduanya pernah bertabrakan, perubahan satu angka itu bisa mengulang kerusakan lama. Kodenya sama. Dokumennya sama. ' + b('Hanya alasannya yang memberi tahu apa yang akan terjadi.')) +
        p('Karena itu dokumen yang hanya menjawab apa membuat pembacanya terjebak di antara dua sikap buruk. Ia mengubah tanpa tahu risikonya, atau membiarkan semuanya karena takut.') +
        p('Sikap yang ketiga baru mungkin setelah alasannya diketahui. Kamu bisa membalas pengelola: “Bisa lebih pagi, asalkan pencadangan datanya kita geser dulu. Kupastikan besok.” Permintaannya tidak ditolak, risikonya tidak diabaikan, dan pengelola mendengar syarat yang masuk akal. Perbedaan antara “tidak bisa” dan “bisa kalau” sering kali hanya satu kalimat alasan yang pernah ditulis seseorang.') },
      { id: 'lahir', title: 'Bagaimana alasan bisa hilang', body:
        p('Mudah menyalahkan penulisnya. Coba lihat dari kursinya. Ia mengalami sendiri malam ketika pencadangan dan tagihan bertabrakan. Baginya pukul empat bukan angka acak, dan tidak terbayang ada orang yang akan mempertanyakannya.',
          'Orang yang lama hidup bersama sebuah sistem menulis hal yang bisa ia lihat di layar. Alasannya tidak ada di layar. Ia ada di ingatan, dan ingatan tidak terasa perlu dicatat selama pemiliknya masih di sini.') +
        iceberg('Satu kalimat di dokumentasi', 'Kalimatnya butuh lima detik untuk ditulis. Isi bawahnya butuh satu malam untuk dipelajari.', '“Tagihan dibuat pukul 04.00”',
          'Pencadangan data berjalan tengah malam', 'Keduanya pernah berebut dan tagihan gagal', 'Pukul dua dicoba, kadang pencadangan belum selesai', 'Pukul empat dipilih karena ada jarak aman') },
      { id: 'cari', title: 'Tempat alasan biasanya bersembunyi', body:
        p('Sebelum mengetuk pintu orang, kamu bisa mencari di beberapa tempat. Urutannya dari yang paling murah:') +
        ol(b('Riwayat perubahan.') + ' Tanggalnya saja sudah berguna. Baris yang lahir tengah malam biasanya lahir dari gangguan.',
          b('Perubahan lain pada hari yang sama.') + ' Jadwal yang digeser bersamaan dengan pengaturan pencadangan sudah setengah bercerita.',
          b('Percakapan lama.') + ' Cari angkanya di grup tim, sekitar tanggal itu.',
          b('Pemakainya.') + ' Pengelola atau penghuni lama mungkin ingat “dulu dendanya hari ketiga”.') +
        p('Yang tersisa setelah empat tempat itu adalah pertanyaan yang memang hanya bisa dijawab orang. Di titik ini kamu tidak lagi datang dengan tangan kosong. Kamu membawa daftar pendek yang sudah disaring.') +
        p('Beri tanda pada jawaban yang kamu temukan sendiri: kepastian atau dugaan. Tanggal yang berdekatan membuat cerita terasa meyakinkan, padahal dua hal yang terjadi pada hari yang sama belum tentu berhubungan. Dugaan yang bagus tetap pantas dikonfirmasi dengan satu pesan singkat.') },
      { id: 'tulis', title: 'Sambung kalimatnya, tidak perlu halaman baru', body:
        p('Begitu jawabannya ketemu, tidak perlu menulis halaman baru. Sambungkan saja alasannya ke kalimat yang sudah ada:') +
        vs('Satu anak kalimat tambahan', 'Hanya apa', 'Dengan mengapa',
          ['Tagihan dibuat pukul 04.00', '...karena pencadangan berjalan tengah malam dan pernah bertabrakan'],
          ['Denda mulai hari keenam', '...sesuai kesepakatan pemilik dengan penghuni'],
          ['Pengingat lewat layanan pesan', '...akunnya masih pribadi, harus dipindahkan']) +
        p('Dokumennya nyaris tidak bertambah panjang. Orang berikutnya sekarang bisa menilai sendiri apakah alasan itu masih berlaku.') },
      { id: 'cukup', title: 'Tidak setiap apa butuh mengapa', body:
        p('Kalau setiap kalimat diberi alasan, dokumenmu akan melelahkan. Cara memasang proyek tidak perlu dibela. Nama folder juga tidak.',
          'Tulis alasannya ketika pembaca yang cerdas mungkin akan memilih hal lain. Angka yang tidak bulat, jadwal yang ganjil, langkah yang terlihat bisa dilewati, dan aturan yang memperlakukan seseorang secara khusus. Di tempat-tempat itulah orang akan berhenti, mengernyit, lalu tergoda untuk “memperbaiki”.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w27-14-dua-kata-di-riwayat-perubahan',
    title: 'Riwayatnya Cuma Bilang “Update Tagihan”',
    excerpt: 'Kamu berharap riwayat perubahan bercerita, lalu menemukan dua kata. Masih ada banyak petunjuk di sekelilingnya kalau tahu cara melihatnya.',
    tags: ['Git', 'Kode lama'],
    lead: 'Kamu menelusuri asal satu baris misterius dengan penuh harap. Di ujung pencarian, pesan perubahannya berbunyi: “fix lagi”.',
    sections: [
      { id: 'situasi', title: 'Situasinya', body:
        p('Kamu memegang aplikasi perpustakaan digital. Ada syarat yang membuat buku tertentu tidak bisa dipinjam pada bulan Juni. Tidak ada komentar, tidak ada penjelasan di panduan. Kamu membuka riwayatnya dan mendapat tanggal, nama, dan dua kata yang tidak menolong.',
          'Rasa kesalmu wajar. Rasanya seperti mengikuti jejak kaki sampai ke tembok. Namun jejak itu tidak benar-benar habis. Pesannya memang kosong, sementara lingkungannya masih penuh petunjuk.') },
      { id: 'terjadi', title: 'Apa yang sedang kamu lihat', body:
        p('Pesan dua kata biasanya ditulis oleh orang yang sedang terburu-buru dan merasa semua orang tahu konteksnya. Pada hari itu mungkin memang begitu. Satu tim sedang membicarakan hal yang sama, dan “fix lagi” sudah cukup jelas bagi mereka.',
          'Jadi yang kamu hadapi adalah percakapan yang kehilangan ruangannya. ' + b('Tugasmu menyusun ulang ruangan itu') + ': siapa yang ada, apa yang terjadi, dan apa yang ikut diubah pada hari yang sama.') +
        p('Cara pandang ini juga meredakan kesal. Alih-alih bertanya “kenapa ia malas menulis?”, kamu bertanya “apa yang sedang ia hadapi malam itu?”. Pertanyaan kedua membawamu ke tempat yang benar, karena jawabannya memang ada di kejadian malam itu, dan kejadian meninggalkan jejak di lebih dari satu tempat.') },
      { id: 'petunjuk', title: 'Petunjuk di sekitar pesan kosong', body:
        anatomy('Membaca satu entri riwayat', 'Pesannya dua kata. Tiga bagian lain masih berbicara.',
          ['Selasa, 23.48', 'Hampir tengah malam. Kemungkinan ada gangguan, atau tenggat besok pagi.'],
          ['1 berkas, 1 baris', 'Perubahan tunggal. Condong ke permintaan khusus atau tambalan.'],
          ['“fix lagi”', 'Kata “lagi” berarti ada perbaikan sebelumnya. Lihat entri di bawahnya.']) +
        p('Git punya beberapa perintah yang membantu untuk hal ini:') +
        pre('git blame src/pinjam.js            # siapa dan kapan, per baris\ngit show <kode-commit>             # seluruh isi perubahan itu\ngit log -L 40,52:src/pinjam.js     # riwayat satu potongan baris\ngit log -S"bulan === 6"            # kapan teks ini muncul/hilang') +
        p('Hati-hati dengan hasil ' + c('git blame') + '. Ia menunjukkan orang terakhir yang menyentuh baris itu, dan sentuhan terakhir bisa saja hanya merapikan spasi. Tambahkan ' + c('-w') + ' untuk mengabaikan perubahan spasi, lalu mundur satu langkah lagi kalau perlu.') +
        p('Jangan lupa memeriksa berkas lain yang ikut berubah dalam entri yang sama. Kalau aturan bulan Juni masuk bersama perubahan pada halaman pengumuman, isi pengumumannya bisa langsung menjawab. Kalau satu-satunya perubahan adalah baris itu, kemungkinan besar permintaannya datang lewat percakapan, dan di sanalah pencarian berikutnya.',
          'Nama cabang dan nomor tugas juga sering terlewat. Cabang bernama “inventaris-juni” sudah menjawab hampir semuanya, walaupun pesan perubahannya tidak menyebut apa-apa. Kalau proyekmu memakai permintaan tinjauan, buka percakapan di sana. Alasan sering diketik panjang di kolom diskusi, lalu dilupakan saat perubahan digabungkan.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Menyusun ulang ruangannya', 'Menitnya contoh. Berhenti kapan pun jawabannya sudah cukup.',
          { at: 'Menit 0–3', title: 'Lihat tetangganya', text: 'Tiga perubahan sebelum dan sesudahnya. Adakah yang menyebut ujian atau inventaris?' },
          { at: 'Menit 3–5', title: 'Cari tanggalnya di tempat lain', text: 'Grup tim, papan tugas, kotak keluhan, pada hari itu dan sehari sebelumnya.', tag: 'sering berhasil' },
          { at: 'Menit 5–7', title: 'Tanya orang nonteknis', text: 'Pustakawan mungkin langsung berkata, “Oh, Juni itu buku paket ditarik untuk didata.”', mood: 'up' },
          { at: 'Menit 7–10', title: 'Tulis yang tersisa', text: 'Kalau belum ketemu, susun satu pertanyaan untuk penulisnya.' }) +
        p('Jangan memperpanjangnya menjadi dua jam. Riwayat perubahan bisa membuatmu tenggelam, karena selalu ada satu entri lagi yang tampak menarik. Sepuluh menit cukup untuk tahu apakah jawabannya tersimpan di sana.') },
      { id: 'tanya', title: 'Menanyai penulisnya tanpa menuduh', body:
        p('Kalau penulisnya masih bisa dihubungi, ingat bahwa kamu sedang menunjukkan pesan lama yang mungkin membuatnya malu. Jaga nadanya.') +
        quote('“Aku sedang memahami aturan pinjam bulan Juni. Barisnya masuk pada [tanggal], sepertinya malam-malam. Kamu ingat waktu itu ada kejadian apa? Aku cuma perlu tahu apakah aturannya masih dibutuhkan.”') +
        p('Kalimat terakhir penting. Ia memberi tahu bahwa kamu mencari alasan, dan tidak sedang mengumpulkan kesalahan. Menyebut tanggal dan jamnya membantu ingatan. Orang lebih mudah ingat “malam sebelum ujian sekolah” daripada sebaris kode.') },
      { id: 'giliran', title: 'Giliranmu menulis pesan', body:
        p('Setelah mendapat jawaban, simpan di tempat yang akan dilihat orang berikutnya, yaitu di komentar baris itu. Riwayat lama biarkan apa adanya. Mengubah riwayat yang sudah dipakai bersama justru menyusahkan semua orang.',
          'Lalu lihat pesan perubahanmu sendiri belakangan ini. Tambahkan satu kalimat “karena” sebelum mengirim: “Tutup pinjam buku paket di bulan Juni karena inventaris tahunan.” Butuh beberapa detik, dan suatu hari ada orang yang membacanya sambil mengembuskan napas lega.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w27-15-kode-menyimpan-apa',
    title: 'Kode Menyimpan Apa, Orang Menyimpan Mengapa',
    excerpt: 'Angka yang sama bisa berupa kesepakatan, kebiasaan, atau tebakan. Dari kode ketiganya tampak serupa, padahal cara mengubahnya sangat berbeda.',
    tags: ['Keputusan teknis', 'Kode lama'],
    lead: 'Di aplikasi sewa mobil tertulis batas 200 kilometer per hari. Kamu bisa membaca angkanya. Kamu tidak bisa membaca apakah angka itu tertulis di kontrak atau dikarang pada sore yang sibuk.',
    sections: [
      { id: 'prinsip', title: 'Satu angka, tiga asal-usul', body:
        p('Kode sangat jujur soal perilaku. Kalau tertulis 200, maka 200 yang berlaku. Tetapi ia tidak menyimpan bobot di balik angka itu. Bagi komputer, angka hasil perundingan dan angka hasil tebakan diperlakukan sama persis.',
          'Bagimu perbedaannya besar, sebab asal-usul menentukan ' + b('siapa yang harus diajak bicara sebelum angkanya diganti') + '.') +
        table(['Asal', 'Contoh di sewa mobil', 'Sebelum mengubah'],
          ['Kesepakatan', '200 km tertulis di perjanjian sewa', 'Bicara dengan pihak yang bersepakat'],
          ['Kebiasaan', '“Dari dulu segitu”', 'Cari siapa yang terbiasa, beri tahu lebih dulu'],
          ['Tebakan', 'Diisi asal supaya fiturnya jalan', 'Ganti sore ini, catat alasannya'],
          ['Batas alat', 'Pelacak hanya menyimpan tiga digit', 'Periksa apakah alatnya masih dipakai']) +
        p('Baris terakhir di tabel itu sering terlewat. Batas yang berasal dari alat terlihat seperti kebijakan, padahal ia hanya bayangan dari keterbatasan teknis. Ketika alatnya diganti, batasnya kehilangan dasar, tetapi tidak ada yang datang untuk mencabutnya.') },
      { id: 'kenapa', title: 'Kenapa kode tidak sanggup menyimpannya', body:
        p('Bahasa pemrograman dibuat untuk memberi perintah. Tidak ada tempat resmi untuk menulis “ini hasil rapat dengan pemilik”. Komentar menyediakan ruang, tetapi tidak ada yang memaksa ruang itu diisi.',
          'Ada sebab yang lebih dalam. Alasan menyangkut dunia di luar program: pelanggan yang marah, harga bensin, sopir yang kelelahan. Program hanya mengenal akibatnya dalam bentuk angka. Meminta kode menjelaskan sebabnya seperti meminta pagar menceritakan siapa yang pernah melompatinya.') },
      { id: 'salah', title: 'Dua cara keliru memperlakukan angka', body:
        p('Tanpa tahu asalnya, orang biasanya jatuh ke salah satu sisi.') +
        vs('Keliru ke dua arah', 'Yang dilakukan', 'Akibatnya',
          ['Kesepakatan diperlakukan sebagai tebakan', 'Penyewa ditagih dengan aturan yang tidak pernah ia tanda tangani'],
          ['Tebakan diperlakukan sebagai kesepakatan', 'Angka asal bertahan bertahun-tahun karena dianggap keramat']) +
        p('Kesalahan pertama terdengar lebih berbahaya karena langsung menimbulkan keributan. Kesalahan kedua lebih sering terjadi. Banyak sistem terasa kaku hanya karena tebakan lamanya tidak pernah diberi label tebakan.') +
        p('Ada kerugian ketiga yang lebih sunyi: orang berhenti bertanya. Setelah beberapa kali mendengar “memang dari dulu begitu”, anggota tim menerima setiap angka sebagai bagian dari alam. Usul yang baik tidak lagi muncul, dan tidak ada yang bisa menunjukkan kapan semangat itu hilang.',
          'Padahal pertanyaannya bisa diajukan dengan ringan: “Kalau 200 ini kita ubah jadi 250, siapa yang perlu setuju?” Orang yang ditanya akan menyebut nama, mengangkat bahu, atau berkata kontraknya harus diganti. Ketiga jawaban itu langsung menunjukkan kamu sedang berhadapan dengan jenis angka yang mana.') },
      { id: 'periksa', title: 'Menebak asalnya sebelum bertanya', body:
        p('Kamu bisa menduga asal sebuah angka dari jejaknya, lalu memastikannya kepada orang.') +
        fig('Dari mana angka ini?', 'Tiga pertanyaan singkat, dari yang paling mudah diperiksa.',
          ask('Apakah angka yang sama muncul di luar kode, misalnya di kontrak, brosur, atau poster?'),
          row(node('Ya', 'Kemungkinan kesepakatan', true), node('Tidak', 'Lanjut')),
          ask('Apakah ada yang protes kalau berubah?'),
          row(node('Ya', 'Kebiasaan'), node('Tidak ada', 'Mungkin tebakan'))) +
        p('Untuk batas 200 kilometer, buka lembar perjanjian sewa. Kalau angkanya ada di sana, percakapanmu berikutnya dengan pemilik usaha dan mungkin menyangkut penyewa yang kontraknya masih berjalan. Kalau tidak ada di mana pun, tanyakan kepada petugas garasi. Ia yang pertama tahu jika angkanya berubah.') +
        p('Dugaan dari gambar ini hanya menentukan pintu mana yang diketuk lebih dulu. Angka yang tidak muncul di kontrak pun bisa saja disepakati lewat telepon.') },
      { id: 'lain', title: 'Contoh dari dapur dan sekolah', body:
        p('Prinsip ini berlaku di banyak tempat. Di dapur katering, “nasi dimasak pukul tiga pagi” bisa berarti janji antar pukul lima, bisa juga berarti kompor satunya dulu rusak. Yang pertama harus dijaga. Yang kedua boleh dilonggarkan sejak kompornya diperbaiki.',
          'Di sekolah, “tas digantung di belakang kelas” mungkin aturan keselamatan karena lorong sempit, mungkin selera wali kelas terdahulu. Guru baru yang bertanya “ini aturan atau kebiasaan?” mendapat jawaban yang jauh lebih berguna daripada yang bertanya “kenapa begini?”.') },
      { id: 'label', title: 'Beri label pada angkamu sendiri', body:
        p('Kamu tidak perlu dokumen panjang untuk menyimpan perbedaannya. Satu kata di depan sudah banyak membantu:') +
        pre('// KESEPAKATAN: tertulis di perjanjian sewa pasal jarak\nconst MAX_KM = 200;\n\n// TEBAKAN: belum ada data, boleh diganti kapan saja\nconst REMINDER_HOURS = 3;') +
        p('Label “tebakan” terasa canggung ditulis karena mengakui ketidaktahuan. Justru itulah hadiah terbesar untuk pembaca berikutnya: izin untuk mengubah tanpa rasa bersalah.',
          'Ada batasnya. Label bisa menjadi usang, dan sebuah tebakan bisa berubah menjadi janji begitu dicetak di brosur. Jadi anggap label sebagai petunjuk awal. Untuk hal yang menyangkut uang orang, tetap pastikan sekali lagi sebelum menggantinya.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w27-16-kode-bagus-jelaskan-diri',
    title: 'Mitos “Kode yang Bagus Menjelaskan Dirinya Sendiri”',
    excerpt: 'Kode rapi menerangkan cara kerjanya dengan baik. Tetapi nama variabel terbaik pun tidak bisa bercerita kenapa jadwalnya digeser dua jam.',
    tags: ['Komentar kode', 'Mitos kerja'],
    lead: 'Setiap kali ada yang mengusulkan komentar, seseorang akan menjawab bahwa kode yang bersih tidak membutuhkannya. Setengah dari jawaban itu benar, dan setengahnya menghabiskan satu hari kerjamu.',
    sections: [
      { id: 'asal', title: 'Nasihat baik yang melar', body:
        p('Mitos ini berawal dari pengalaman nyata. Banyak kode dipenuhi komentar yang mengulang isi barisnya: “tambah satu ke jumlah” di atas ' + c('jumlah + 1') + '. Komentar seperti itu cepat basi dan tidak menambah apa pun. Maka lahirlah nasihat yang masuk akal: perbaiki namanya, pecah fungsinya, dan komentar semacam itu tidak lagi diperlukan.',
          'Lalu nasihat itu melar. Dari “jangan menulis komentar yang mengulang kode” menjadi “komentar adalah tanda kode jelek”. Orang mulai menghapus semua penjelasan demi kerapian, termasuk yang tidak bisa diungkapkan dengan cara lain.') +
        p('Kerapian memang terasa menyenangkan. Berkas tanpa komentar tampak percaya diri, seolah penulisnya tahu persis apa yang ia lakukan. Mungkin ia memang tahu. Persoalannya, pengetahuan itu berhenti padanya.') },
      { id: 'uji', title: 'Uji dengan kode yang sangat rapi', body:
        p('Lihat potongan dari aplikasi tarif parkir ini. Penamaannya baik, fungsinya pendek:') +
        pre('const FREE_MINUTES = 12;\n\nfunction isFree(entry, exit) {\n  return minutesBetween(entry, exit) <= FREE_MINUTES;\n}') +
        p('Siapa pun paham bahwa parkir sampai dua belas menit tidak dibayar. Sekarang coba jawab: kenapa dua belas? Kenapa tidak sepuluh seperti tertulis di papan depan?',
          'Mau dinamai seindah apa pun, konstanta itu tidak bisa menjawab. Bisa jadi dua menit tambahan diberikan karena antrean di gerbang keluar sering panjang, dan pengemudi protes ketika ditagih padahal sudah menuju pintu. Tanpa cerita itu, orang teliti akan “membetulkan” angkanya menjadi sepuluh.') +
        dots('Seberapa baik kode rapi menjawab', 'Gambaran untuk membandingkan, tanpa pengukuran.',
          ['Apa yang dilakukan', 5, 'Nama dan struktur yang baik sudah cukup.'],
          ['Bagaimana caranya', 4, 'Terbaca dari alurnya.'],
          ['Kapan berlaku', 3, 'Sebagian terlihat dari syaratnya.'],
          ['Kenapa dipilih', 0, 'Berasal dari luar program.']) },
      { id: 'harga', title: 'Harga dari penjelasan yang dihapus', body:
        p('Kalau alasannya hilang, orang berikutnya harus menebak. Ia membuka riwayat, bertanya ke sana kemari, lalu mungkin menyerah dan membiarkannya. Atau ia mengubahnya, dan antrean di gerbang keluar kembali ribut beberapa hari kemudian.',
          'Bandingkan dengan ongkos menulisnya:') +
        pre('// Papan bilang 10 menit. Kode memberi 12 karena antrean\n// di gerbang keluar bisa memakan 2 menit.\nconst FREE_MINUTES = 12;') +
        p('Dua baris itu ditulis dalam satu menit oleh orang yang sudah tahu. Menemukannya kembali bisa memakan satu hari bagi orang yang belum. ' + b('Komentar murah bagi penulisnya dan mahal bagi yang kehilangan.')) },
      { id: 'pegangan', title: 'Pegangan yang lebih tepat', body:
        p('Bagi tugasnya dengan jelas. Biarkan kode menjelaskan apa dan bagaimana. Pakai komentar hanya untuk hal yang tidak bisa dikatakan kode.') +
        table(['Dorongan menulis komentar', 'Yang sebaiknya dilakukan'],
          ['“Fungsi ini menghitung tarif malam”', 'Beri nama fungsinya dengan baik'],
          ['“Bagian ini agak rumit”', 'Pecah atau sederhanakan dulu'],
          ['“Dipilih begini karena...”', 'Tulis komentarnya'],
          ['“Jangan dihapus, karena...”', 'Tulis, dan tambahkan pengujian kalau bisa'],
          ['“Sementara, sampai...”', 'Tulis, lengkap dengan syarat selesainya']) +
        p('Cara cepat mengingatnya: kalau komentarmu bisa diganti dengan nama yang lebih baik, ganti namanya. Kalau komentarmu mengandung kata “karena”, pertahankan.') +
        p('Berlakukan juga di ruang tinjauan. Saat kamu harus bertanya kepada penulisnya untuk memahami sebuah pilihan, jawabannya hampir selalu layak disalin menjadi komentar. Pembaca berikutnya akan mengajukan pertanyaan yang sama, hanya saja penulisnya mungkin sudah tidak ada di sana.') },
      { id: 'benar', title: 'Kapan mitosnya layak dipercaya', body:
        p('Pada sebagian besar baris, kode memang cukup menjelaskan dirinya. Fungsi yang mengurutkan daftar nama tidak perlu dibela. Kalau setiap baris diberi alasan, alasan yang penting tenggelam bersama yang sepele.',
          'Komentar juga bisa berbohong. Ia tidak diperiksa saat program dibangun, sehingga kode berubah dan komentarnya tertinggal. Risiko itu nyata, dan penawarnya sederhana: tulis sedikit, letakkan tepat di samping baris yang bersangkutan, dan perbarui keduanya dalam satu perubahan. Kalau alasannya bisa dijaga dengan pengujian otomatis, misalnya uji bernama “parkir 12 menit tetap gratis”, lakukan juga itu.') },
      { id: 'tutup', title: 'Kalimat pengganti di ruang tinjauan', body:
        p('Saat ada yang berkata kode bagus tidak butuh komentar, kamu tidak perlu berdebat. Setujui bagian yang benar, lalu ajukan satu pertanyaan:') +
        quote('“Setuju, cara kerjanya sudah jelas dari kodenya. Tetapi kalau aku baru bergabung bulan depan, dari mana aku tahu kenapa angkanya dua belas?”') +
        p('Kalau ternyata jawabannya bisa dilihat dari kode, kamu yang belajar sesuatu. Kalau semua orang saling pandang, kalian baru saja menemukan tempat yang pantas mendapat satu baris komentar.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w27-17-stabilo-kenapa-di-dokumen',
    title: 'Membaca Dokumen Proyek dengan Stabilo “Kenapa”',
    excerpt: 'Satu halaman, satu warna stabilo, dan setiap angka ditanya asalnya. Hasilnya adalah daftar pertanyaan siap pakai untuk obrolan serah terima.',
    tags: ['Dokumentasi', 'Serah terima'],
    lead: 'Membaca dokumen dari awal sampai akhir sering terasa produktif dan tidak meninggalkan apa-apa. Coba baca satu halaman saja, dengan stabilo dan satu kata di tangan.',
    sections: [
      { id: 'bahan', title: 'Yang kamu butuhkan', body:
        p('Satu halaman dokumentasi, dicetak atau disalin ke berkas yang bisa diberi warna. Pilih halaman yang memuat aturan atau jadwal. Halaman pemasangan kurang cocok, karena isinya kebanyakan perintah.',
          'Sediakan dua puluh menit. Batasan satu halaman itu sengaja. Kalau kamu mencoba seluruh dokumen sekaligus, kamu akan mendapat seratus tanda dan tidak menanyakan satu pun.') },
      { id: 'tandai', title: 'Langkah 1: tandai angka, jam, dan batas', body:
        p('Misalkan kamu menerima sistem pemesanan lapangan futsal, dan halaman aturannya berbunyi:') +
        quote('Pemesanan dibuka 14 hari sebelumnya. Uang muka 50% dibayar dalam 45 menit. Jadwal diperbarui pukul 05.30. Pembatalan paling lambat 24 jam sebelum main. Lapangan 2 tidak tersedia hari Rabu malam.') +
        p('Beri warna pada: 14 hari, 50%, 45 menit, 05.30, 24 jam, Lapangan 2 Rabu malam. Enam tanda dari lima kalimat. Tandai tanpa menilai dulu. Angka yang tampak wajar tetap ditandai, sebab “wajar” adalah kesan, dan kamu sedang mencari sebab.') },
      { id: 'tanya', title: 'Langkah 2 dan 3: tanya, lalu jawab yang bisa', body:
        p('Di samping setiap tanda, tulis “kenapa segini?”. Kemudian jawab dengan ' + b('satu kalimat saja') + '. Kalau kamu butuh lebih dari satu kalimat, kemungkinan kamu sedang mengarang. Tandai keyakinanmu juga: tahu, menduga, atau kosong.') +
        table(['Tanda', 'Jawabanku', 'Keyakinan'],
          ['14 hari', 'Supaya orang tidak memborong jadwal sebulan', 'Menduga'],
          ['50%', 'Tertulis di poster kasir', 'Tahu'],
          ['45 menit', '', 'Kosong'],
          ['05.30', 'Sebelum lapangan buka pukul enam', 'Menduga'],
          ['24 jam', 'Tertulis di poster kasir', 'Tahu'],
          ['Lapangan 2, Rabu', '', 'Kosong']) +
        p('Kolom keyakinan membuat latihan ini jujur. Tanpa kolom itu, dugaan dan pengetahuan bercampur, lalu dugaanmu ikut diwariskan sebagai fakta.') +
        p('Perhatikan baris 24 jam dan 50%. Sumbernya poster, dan poster adalah janji kepada pelanggan. Kamu memang belum tahu kenapa angkanya dipilih, tetapi kamu sudah tahu hal yang lebih mendesak: angka itu tidak bisa diubah diam-diam di kode. Mencatat di mana sebuah angka dijanjikan sering sama bergunanya dengan mencatat sebabnya.') },
      { id: 'nama', title: 'Langkah 4: beri nama orang', body:
        p('Untuk setiap yang kosong atau diduga, tulis siapa yang mungkin tahu. Usahakan nama atau peran, jangan “tim”. Pertanyaan yang ditujukan kepada semua orang biasanya tidak dijawab siapa pun.') +
        fig('Nasib setiap tanda', 'Kotak yang disorot adalah hasil akhir latihan ini.',
          row(node('Tahu', 'Tulis alasannya di dokumen'), node('Menduga', 'Minta konfirmasi singkat'), node('Kosong', 'Masuk daftar tanya, dengan nama', true))) +
        p('Untuk futsal, “45 menit” kamu arahkan ke pembuat sistemnya. “Lapangan 2, Rabu malam” lebih cocok untuk penjaga lapangan, karena soalnya mungkin tentang jadwal latihan klub yang tidak pernah masuk ke sistem.') +
        p('Kalau kamu belum mengenal orang-orangnya, tulis perannya dulu, lalu tanyakan kepada atasanmu siapa pemegang peran itu. Pertanyaan “siapa yang mengurus jadwal klub?” lebih mudah dijawab daripada “siapa yang bisa membantuku?”. Kadang kamu akan menemukan bahwa orangnya sudah pindah, dan itu sendiri kabar yang perlu segera ditindaklanjuti.') },
      { id: 'hasil', title: 'Hasil jadinya', body:
        p('Sesudah dua puluh menit, kamu memegang daftar seperti ini:') +
        ul('Untuk ' + b('pembuat sistem') + ': batas bayar 45 menit berasal dari mana? Aturan penyedia pembayaran, atau pilihan kita?',
          'Untuk ' + b('penjaga lapangan') + ': Lapangan 2 tiap Rabu malam dipakai siapa, dan sampai kapan?',
          'Untuk ' + b('pemilik') + ', cukup konfirmasi: 14 hari itu untuk mencegah borongan jadwal, betul?') +
        p('Bandingkan dengan datang membawa “ada yang perlu kutahu?”. Daftar ini membuat orang yang ditanya bisa langsung menjawab, bahkan lewat pesan suara satu menit. Kamu juga tahu mana yang boleh menunggu dan mana yang perlu dijawab sebelum menyentuh kode pembayaran.') +
        checks('Sebelum daftarnya dibawa',
          'Setiap angka di halaman itu sudah ditandai',
          'Tidak ada dugaan yang ditulis sebagai fakta',
          'Setiap pertanyaan punya satu nama atau peran',
          'Pertanyaan tentang uang diletakkan paling atas',
          'Alasan yang sudah diketahui langsung ditambahkan ke dokumen') },
      { id: 'jebakan', title: 'Jebakan yang sering muncul', body:
        ul('Menjawab semuanya sendiri karena malu kosong. Kolom kosong adalah hasil latihan, dan semakin jujur semakin berguna.',
          'Berhenti di tanda. Halaman penuh warna tanpa daftar tanya hanyalah halaman yang lebih ramai.',
          'Mengejar alasan sampai habis. “Kenapa 50%?” dijawab “supaya serius”, lalu “kenapa supaya serius?”. Cukup satu lapis, kecuali kamu memang hendak mengubahnya.') +
        p('Kalau dokumen proyekmu tidak punya angka sama sekali, balik arahnya. Buka kodenya, kumpulkan angka yang ditulis langsung di sana, dan jalankan langkah yang sama. Latihan ini juga cocok dilakukan pada dokumen buatanmu sendiri. Kamu akan terkejut berapa banyak angka yang kamu tulis tanpa sempat menyebut asalnya.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w27-18-angka-tanpa-asal-usul',
    title: 'Angka di Kodemu yang Tak Seorang Pun Tahu Asalnya',
    excerpt: 'Tiga puluh detik, lima percobaan, diskon yang berhenti di jumlah tertentu. Tinjau angka-angka itu dan temukan mana yang pantas dipertanyakan.',
    tags: ['Refleksi', 'Kode lama'],
    lead: 'Hampir setiap proyek punya angka yang dihormati tanpa dikenal. Orang melewatinya dengan sopan, seperti melewati foto tua di ruang tamu yang tidak seorang pun tahu siapa orangnya.',
    sections: [
      { id: 'temukan', title: 'Temukan dulu angkanya', body:
        p('Buka proyekmu dan cari angka yang ditulis langsung: batas waktu, jumlah percobaan ulang, ukuran halaman, ambang diskon, lama sesi. Kumpulkan lima. Kamu mungkin selesai dalam sepuluh menit.',
          'Untuk setiap angka, tulis dugaan yang beredar di tim. “Katanya server lama memang lambat.” “Kayaknya menyalin dari proyek sebelumnya.” Dugaan yang diawali “katanya” dan “kayaknya” adalah bahan utama tinjauan ini.') +
        p('Kalau kesulitan mencari, mulai dari berkas pengaturan dan dari bagian yang menghubungi layanan lain. Batas waktu dan jumlah percobaan ulang senang berkumpul di sana. Angka 0 dan 1 boleh dilewati, begitu pula angka yang jelas dari dunianya, seperti 24 jam dalam sehari.') },
      { id: 'siapa', title: 'Siapa yang bisa memastikan dugaan itu?', body:
        p('Coba sebutkan satu nama untuk setiap angka. Tiga jenis jawaban biasanya muncul.',
          'Kalau ' + b('kamu bisa menyebut nama') + ' dan orangnya masih bisa dihubungi, angka itu belum yatim. Ia hanya belum ditanyakan, dan kesempatannya tidak selamanya ada.',
          'Kalau ' + b('namanya ada, orangnya sudah jauh') + ', lihat seberapa penting angkanya. Pesan singkat kepada mantan rekan sering dibalas dengan ramah.',
          'Kalau ' + b('tidak ada nama sama sekali') + ', angka itu sudah menjadi legenda. Kamu tidak akan menemukan ceritanya, jadi kamu perlu menyusun alasan baru dari pengamatan.') +
        p('Jangan heran kalau dua orang menyebut cerita yang berbeda untuk angka yang sama. Itu sering terjadi, dan keduanya bisa sama-sama yakin. Tulis kedua versi, lalu cari satu bukti yang membedakannya, misalnya tanggal baris itu lahir. Cerita tentang server lama gugur kalau angkanya baru muncul setelah servernya diganti.') },
      { id: 'akibat', title: 'Apa yang terjadi kalau angkanya diganti dua kali lipat?', body:
        p('Pertanyaan ini lebih berguna daripada “kenapa”, karena bisa dijawab walaupun sejarahnya hilang. Bayangkan batas waktu tiga puluh detik menjadi enam puluh. Siapa yang merasakannya lebih dulu?') +
        quad('Menempatkan angkamu', 'Letakkan lima angka tadi di peta ini. Kotak yang disorot dikerjakan lebih dulu.', ['Asal diketahui', 'Asal tidak diketahui'], ['Akibatnya besar', 'Akibatnya kecil'],
          [['Jaga', 'Pastikan alasannya tertulis di dekatnya'], ['Selidiki', 'Uji dan cari orangnya'], ['Biarkan', 'Sudah aman'], ['Beri label', '“Asal tidak diketahui, boleh diganti”']], 1) +
        p('Kalau kamu tidak bisa membayangkan akibatnya sama sekali, itu pun jawaban. Artinya bagian tersebut belum kamu pahami, dan angkanya hanya kebetulan menjadi pintu masuknya.') +
        p('Coba juga arah sebaliknya, yaitu separuhnya. Batas waktu yang dipotong menjadi lima belas detik mungkin tidak terasa di kantor, tetapi pengguna dengan sinyal lemah akan gagal setiap sore. Dua bayangan ini memberi gambaran seberapa longgar sebuah angka, dan ke arah mana ia berbahaya.',
          'Tulis hasil bayanganmu di samping angkanya, cukup beberapa kata: “naik: antrean lebih panjang, turun: pengguna jauh gagal”. Catatan sependek itu sudah membuat orang berikutnya lebih siap daripada kamu pagi ini.') },
      { id: 'contoh', title: 'Contoh membaca satu angka', body:
        p('Misalkan toko daringmu berhenti memberi diskon pada pembelian ke-10. Dugaan di tim: “mungkin supaya grosir tidak ikut”. Kamu mengganti angkanya menjadi 20 di salinan data dan melihat pesanan lama mana yang hasilnya berubah.') +
        story('Dari legenda menjadi keputusan', 'Alur contoh. Angkanya mungkin tetap sama, yang berubah adalah kepastiannya.',
          { at: 'Dugaan', title: '“Kayaknya soal grosir”', text: 'Tidak ada yang pernah memeriksa.' },
          { at: 'Uji', title: 'Pesanan yang berubah', text: 'Hampir semuanya dari dua warung langganan.' },
          { at: 'Tanya', title: 'Bagian penjualan', text: '“Oh, warung punya harga sendiri. Dobel diskon bikin rugi.”', tag: 'ketemu', mood: 'up' },
          { at: 'Catat', title: 'Satu baris komentar', text: 'Batas 10 mencegah harga grosir mendapat diskon eceran.', mood: 'up' }) +
        p('Kadang hasilnya berlawanan: tidak ada yang tahu, tidak ada yang berubah, tidak ada yang keberatan. Itu juga kabar baik. Kamu boleh memilih angka baru dan menulis alasanmu sendiri.') },
      { id: 'cermin', title: 'Angka mana yang asalnya kamu?', body:
        p('Sekarang bagian yang agak menyindir. Dari lima angka itu, adakah yang kamu tulis sendiri? Coba jelaskan alasannya sekarang, tanpa membuka riwayat.',
          'Kalau kamu ingat dengan jelas, tulis sekarang juga selagi ingat. Kalau kamu hanya ingat samar, kamu sedang menyaksikan bagaimana sebuah legenda lahir. Dan kalau jawabannya “asal isi supaya jalan”, tulislah persis seperti itu. Tidak ada yang akan menertawakan kejujuran yang menghemat waktu mereka.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        ol('Pilih satu angka dari kotak “Selidiki”.',
          'Beri waktu tiga puluh menit: riwayat, satu pertanyaan ke orang, satu percobaan.',
          'Apa pun hasilnya, tulis satu komentar di samping angkanya. Isinya boleh “alasannya karena ini” atau “sudah dicari pada [tanggal], tidak ada yang tahu”.') +
        p('Kalimat kedua itu sering diremehkan. Padahal bagi pembaca berikutnya, mengetahui bahwa pencarian sudah dilakukan sama berharganya dengan jawabannya. Ia tidak perlu mengulang tiga puluh menitmu, dan ia tahu ruang keputusan itu terbuka untuknya.') },
    ],
  },
];
