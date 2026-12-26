import { p, ul, ol, b, c, quote, table, checks, story, chat, hub, pair, node, fig, row, quad, range, screens, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w15-13-pelapor-tidak-tahu-yang-dicari',
    title: 'Pelapor Menyimpan Ceritanya, tetapi Tidak Tahu Bagian Mana',
    excerpt: 'Orang yang melapor ingat banyak hal tentang kejadiannya. Yang tidak ia punya adalah peta: keterangan mana yang kamu butuhkan. Peta itu tugasmu.',
    tags: ['Laporan bug', 'Komunikasi'],
    lead: '“Sebenarnya saya harus bilang apa?” Pertanyaan itu terdengar seperti keluhan. Coba dengarkan sekali lagi: itu permintaan petunjuk yang belum pernah kamu berikan.',
    sections: [
      { id: 'telepon', title: 'Pertanyaan yang sulit dijawab', body:
        p('Pemilik salon meneleponmu setelah pelanggan terakhir pulang. Tadi siang ia menulis “jadwalnya error” dan tidak membalas pesanmu. Ia meminta maaf, lalu menjelaskan bahwa tangannya penuh cat rambut. Kamu bertanya apa yang tertulis di layar. Ia tidak ingat, tulisannya cepat hilang.',
          'Kemudian ia bertanya balik: kalau besok terjadi lagi, apa yang harus ia catat? Kamu hampir menjawab “semuanya”, dan langsung sadar bahwa itu bukan jawaban. Mencatat semuanya berarti menulis warna baju pelanggan, lagu yang diputar, dan cuaca di luar.',
          'Orang di luar pekerjaanmu tidak punya alasan untuk tahu mana yang penting. Kalau kamu sendiri tidak bisa menyebutkannya dalam satu kalimat, bagaimana ia bisa menebaknya di tengah kesibukan?') },
      { id: 'dua', title: 'Dua jenis pengetahuan', body:
        p('Sebuah kejadian baru bisa dipahami jika dua hal bertemu. Pemilik salon punya ' + b('kejadiannya') + '. Kamu punya ' + b('peta sistemnya') + '. Laporan yang kabur biasanya lahir karena masing-masing mengira yang lain sudah punya keduanya.') +
        fig('Siapa memegang apa', 'Baris atas milik pelapor, baris bawah milikmu. Pertanyaan menghubungkan keduanya.',
          row(pair(node('Jam berapa', 'habis makan siang'), node('Catatan server', 'mana yang dibaca')),
            pair(node('Yang disentuh', 'menggeser jadwal'), node('Kode yang jalan', 'pindah jadwal'), ),
            pair(node('Yang berbeda', 'pakai ponsel anak', true), node('Kemungkinan sebab', 'zona waktu ponsel', true)))) +
        p('Lihat pasangan terakhir. Pemilik salon mungkin sempat berkata, “Tadi pakai ponsel anak saya, tapi kayaknya tidak ngaruh.” Bagi dia itu remeh. Bagimu, ponsel dengan pengaturan zona waktu berbeda bisa menjelaskan jadwal yang bergeser satu jam.',
          'Orang menyaring ceritanya sebelum menyampaikannya. Saringannya dibuat dari pengetahuannya sendiri, jadi hal yang justru kamu cari sering tertahan di sana.') },
      { id: 'saring', title: 'Apa saja yang biasanya tersaring', body:
        ul('Hal yang memalukan: “Sebenarnya saya sempat pencet beberapa kali.”',
          'Hal yang dianggap biasa: “Memang tiap pagi harus dibuka dua kali.”',
          'Hal yang dianggap tidak berhubungan: ganti ponsel, listrik padam, pegawai baru.',
          'Hal yang tidak ia tahu namanya: “Itu, yang muter-muter di tengah.”') +
        p('Kelompok terakhir layak diperhatikan. Orang sering menahan keterangan hanya karena tidak punya kata untuk menyebutnya. Ia khawatir terdengar bodoh, lalu memilih kata umum yang aman seperti “error”. Terima istilahnya apa adanya. “Yang muter-muter” sudah cukup jelas untuk memberi tahu bahwa permintaannya tidak kunjung selesai.') },
      { id: 'peta', title: 'Memberi peta, sedikit demi sedikit', body:
        p('Memberi peta tidak sama dengan memberi pelatihan. Kamu cukup memindahkan pekerjaan memilih dari pelapor kepadamu.') +
        table(['Beban di pelapor', 'Beban pindah kepadamu'],
          ['“Jelaskan masalahnya”', '“Tadi menambah jadwal atau menggesernya?”'],
          ['“Kapan tepatnya?”', '“Sebelum atau sesudah pelanggan jam satu?”'],
          ['“Ada pesan error?”', '“Kotaknya merah, atau tidak muncul apa-apa?”'],
          ['“Pakai perangkat apa?”', '“Pakai ponsel yang biasanya?”']) +
        p('Kolom kanan memakai benda yang ada di dunia salon: pelanggan jam satu, kotak merah, ponsel yang biasa. Orang tidak perlu menerjemahkan apa pun. Ia tinggal mengingat, dan mengingat adalah bagian yang memang ia kuasai.') },
      { id: 'urut', title: 'Mulai dari yang paling diingat', body:
        p('Urutan bertanya ikut menentukan hasil. Mulailah dari benda atau orang yang paling membekas, misalnya pelanggan yang jadwalnya bergeser. Setelah gambarnya muncul, tanyakan apa yang dilakukan tepat sebelum dan sesudahnya. Keterangan tentang layar dan perangkat biasanya ikut terbawa.',
          'Kalau kamu mulai dari sisi teknis, orang akan sibuk memikirkan istilah dan kehilangan alur ceritanya. Biarkan ia bercerita dengan urutannya sendiri, lalu kamu yang menyusunnya kembali menurut urutan sistem.') },
      { id: 'tinggal', title: 'Tinggalkan peta kecil untuk lain kali', body:
        p('Setelah masalahnya jelas, jawab pertanyaan yang tadi menggantung. Pilih dua hal saja yang paling sering kamu perlukan dari tempat itu.') +
        quote('“Kalau terjadi lagi, dua hal saja, Bu: tadi sedang apa, dan foto layarnya kalau tangan sedang bersih. Selebihnya biar saya yang tanya.”') +
        p('Dua hal bisa diingat. Daftar delapan poin tidak akan dibuka saat cat rambut sedang menunggu dibilas. Kalimat terakhir juga penting, karena ia mengizinkan laporan yang belum lengkap.') },
      { id: 'batas', title: 'Batas dari pendekatan ini', body:
        p('Pertanyaan yang terlalu mengarah bisa menanam ingatan. Kalau kamu bertanya “kotaknya merah, kan?”, orang yang ragu akan berkata iya untuk menyenangkanmu. Sediakan pilihan yang setara, dan terima jawaban “tidak ingat” sebagai jawaban yang jujur.',
          'Ada pula hal yang memang tidak akan pernah diketahui pelapor, misalnya versi pustaka atau isi permintaan ke server. Jangan menagihnya. Kalau kamu berulang kali membutuhkan keterangan semacam itu, sistemlah yang harus mencatatnya.',
          'Untuk sisanya, pegang satu anggapan awal: ceritanya ada, dan orangnya mau membantu. Yang belum ada hanyalah pertanyaan yang pas.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w15-14-telepon-balik-dari-pelapor',
    title: '“Maaf, Tadi Cuma Sempat Ketik Itu”: Telepon yang Ditunggu',
    excerpt: 'Pelapor akhirnya menelepon, tetapi ia lupa isi pesannya dan bertanya harus bilang apa. Manfaatkan sepuluh menit pertama sebelum ingatannya memudar.',
    tags: ['Komunikasi', 'Laporan bug'],
    lead: 'Resepsionis hotel itu menelepon tiga jam setelah pesannya. Suaranya sungkan. Kamu punya banyak pertanyaan, dan ia punya waktu sampai rombongan berikutnya tiba.',
    sections: [
      { id: 'buka', title: 'Kalimat pertama menentukan sisanya', body:
        p('Orang yang menelepon balik biasanya membuka dengan permintaan maaf. Ia merasa laporannya kurang, dan mungkin sudah menyiapkan diri untuk ditegur. Apa yang kamu ucapkan dalam lima detik berikutnya menentukan apakah ia akan bercerita atau menjawab seperlunya.') +
        chat('Pembukaan yang melonggarkan', 'Contoh percakapan. Beban minta maaf diangkat lebih dulu, baru ceritanya diminta.',
          { who: 'Resepsionis', text: 'Maaf ya, tadi tamunya empat, cuma sempat ketik itu.' },
          { who: 'Kamu', text: 'Tidak apa-apa, malah terbantu, jadi saya tahu ada masalah.', me: true },
          { who: 'Resepsionis', text: 'Pesannya apa ya tadi, cepat sekali hilangnya.' },
          { who: 'Kamu', text: 'Santai, kita mulai dari tamunya saja. Tamu yang mana?', me: true }) +
        p('Kalimat terakhir mengubah titik masuk. Ia tidak ingat tulisan di layar, tetapi ingat betul tamu yang membawa dua koper dan bertanya soal sarapan. Dari tamu itu, langkah-langkahnya akan ikut terbawa.') },
      { id: 'terjadi', title: 'Yang sedang terjadi di kepalanya', body:
        p('Ingatan tentang kejadian tersusun menurut makna bagi pemiliknya. Bagi resepsionis, tokoh utamanya adalah tamu. Aplikasi hanya perabot di latar belakang, seperti gagang telepon atau laci kunci.',
          'Karena itu “apa isi pesan errornya?” terasa seperti ditanya warna taplak meja di restoran kemarin. Ia melihatnya, tetapi tidak menyimpannya. Semakin kamu mendesak, semakin besar kemungkinan ia mengarang jawaban yang terdengar pantas.',
          'Ingatan juga cepat bercampur. Tiga jam ini ia sudah melayani belasan tamu lain, dan sebagian detail mulai tertukar. Itu alasan untuk mendahulukan cerita sekarang dan menunda penjelasanmu.',
          'Satu hal lagi: ia sedang menilai apakah menelepon tadi keputusan yang tepat. Kalau percakapan ini terasa seperti ujian, kejadian berikutnya akan ia selesaikan sendiri dengan buku tamu dan pulpen.') },
      { id: 'tanda', title: 'Tanda percakapannya mulai melenceng', body:
        table(['Yang kamu dengar', 'Artinya', 'Yang bisa dilakukan'],
          ['“Kayaknya sih iya”', 'Ia menebak untukmu', 'Tawarkan “tidak ingat juga boleh”'],
          ['“Pokoknya error”', 'Pertanyaannya terlalu teknis', 'Kembali ke tamunya'],
          ['“Mungkin saya yang salah”', 'Ia merasa diperiksa', 'Tegaskan sistemlah yang diperiksa'],
          ['Jawaban makin pendek', 'Ada tamu datang', 'Tutup, janjikan jam lain']) +
        p('Baris ketiga punya jebakan. Jangan menyangkal terlalu cepat dengan “tidak, tidak, Ibu benar”, karena kamu belum tahu. Cukup katakan bahwa kalau orang bisa salah pencet di sana, berarti layarnya yang perlu diperjelas.') },
      { id: 'sepuluh', title: 'Sepuluh menit yang tertata', body:
        story('Telepon balik dari awal sampai tutup', 'Waktunya contoh. Cerita bebas didahulukan, pertanyaan rinci belakangan.',
          { at: 'Menit 0–1', title: 'Hapus rasa sungkannya', text: 'Terima kasih, tanpa menyinggung laporannya yang singkat.' },
          { at: 'Menit 1–4', title: 'Biarkan bercerita', text: '“Tamunya datang, lalu?” Catat tanpa memotong.', tag: 'jangan menyela' },
          { at: 'Menit 4–6', title: 'Ulangi ceritanya', text: 'Bacakan kembali urutannya. Orang cepat mengoreksi versi yang keliru.' },
          { at: 'Menit 6–8', title: 'Isi satu lubang', text: 'Tanyakan bagian yang masih kosong di urutan itu.' },
          { at: 'Menit 8–10', title: 'Tutup dengan janji', text: 'Sebut yang akan kamu periksa dan kapan kabarnya datang.', mood: 'up' }) +
        p('Mengulang cerita adalah langkah yang paling sering menghasilkan temuan. Saat kamu berkata “jadi tamunya dicari, ketemu, lalu ditekan Masuk Kamar”, ia akan memotong: “Eh, sebelum itu saya ganti kamarnya dulu, minta yang lantai bawah.” Satu langkah yang tadinya tersimpan akhirnya keluar.') },
      { id: 'tanya', title: 'Saat ia bertanya harus bilang apa', body:
        p('Pertanyaan ini bisa membuatmu terdiam, dan itu tidak apa-apa. Jangan menjawabnya dengan daftar syarat. Jawaban yang jujur dan ringan lebih berguna:') +
        quote('“Cukup bilang tamunya siapa dan tadi mau diapakan. Dari situ saya bisa cari sendiri.”') +
        p('Untuk hotel, nama tamu adalah kunci yang sangat baik, karena hampir setiap tindakan di aplikasi menempel pada satu pemesanan. Di tempat lain kuncinya mungkin nomor meja, nomor polisi, atau nama murid. Temukan satu benda yang selalu diingat orang di sana dan juga dikenal oleh sistemmu. Tentu saja, sebutkan nama itu lewat jalur pribadi, jangan di grup yang berisi banyak orang.') },
      { id: 'sesudah', title: 'Setelah telepon ditutup', body:
        p('Tulis ulang ceritanya dalam lima menit berikutnya, selagi masih hangat di kepalamu juga. Tandai mana yang ia lihat sendiri dan mana yang ia duga. Lalu coba ikuti langkahnya di lingkungan uji.',
          'Kalau berhasil terulang, kabari hari itu juga. Kalau tidak, jangan menelepon berkali-kali dengan pertanyaan baru. Kumpulkan semuanya, lalu hubungi sekali lagi. Resepsionis yang teleponnya selalu singkat dan berujung kabar akan menelepon lagi lain waktu, mungkin tanpa menunggu tiga jam.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w15-15-bertanya-seperti-montir',
    title: 'Bertanya Seperti Montir: Ahli yang Memilihkan Pertanyaan',
    excerpt: '“Bunyinya aneh” cukup bagi montir yang baik, karena ia tahu apa yang harus ditanyakan. Pakai cara memilah yang sama untuk laporan aplikasi yang kabur.',
    tags: ['Debugging', 'Komunikasi'],
    lead: 'Tidak ada bengkel yang memajang tulisan “motor hanya diterima dengan keterangan kerusakan lengkap”. Kalau ada, sebagian besar motor akan mogok di jalan.',
    sections: [
      { id: 'montir', title: 'Apa yang terjadi di bengkel', body:
        p('Kamu datang dan berkata, “Bunyinya aneh.” Montir tidak meminta rekaman suara atau nomor komponen. Ia bertanya: munculnya saat digas atau direm? Waktu mesin dingin atau sudah panas? Kamu menjawab semuanya dengan mudah, padahal semenit sebelumnya kamu merasa tidak tahu apa-apa.',
          'Pengetahuanmu tidak bertambah dalam semenit itu. Yang berubah adalah ada orang yang ' + b('memilihkan pertanyaan') + '. Montir tahu bahwa bunyi saat direm mengarah ke satu kelompok penyebab, dan bunyi saat digas ke kelompok lain. Setiap jawabanmu menutup sebagian jalan.',
          'Prinsipnya: tanggung jawab memilih keterangan ada pada orang yang paham sistemnya. Pemilik motor hanya perlu jujur tentang apa yang ia dengar.') },
      { id: 'ciri', title: 'Ciri pertanyaan montir', body:
        p('Pertanyaan yang baik bukan sembarang pertanyaan. Ia punya tiga sifat yang bisa ditiru.') +
        ol(b('Memisahkan.') + ' Jawaban yang berbeda membawa ke pemeriksaan yang berbeda. Kalau tidak, pertanyaannya hanya basa-basi.',
          b('Bisa dijawab dari pengalaman.') + ' “Saat direm?” bisa dirasakan. “Kampas remnya sudah tipis?” tidak.',
          b('Netral.') + ' Tidak ada jawaban yang membuat orang terlihat lalai.') +
        p('Bandingkan dengan pertanyaan yang sering kita kirim: “Sudah coba hapus cache?” Ia tidak memisahkan apa pun kalau dijawab “belum”, memakai istilah yang asing, dan menyiratkan bahwa orangnya belum berusaha.') },
      { id: 'terjemah', title: 'Versi untuk aplikasi', body:
        p('Contohnya aplikasi pembayaran sewa kamar kos. Penyewa menulis, “Bayarnya aneh.” Berikut sumbu yang biasa dipakai untuk memilah, beserta bentuk pertanyaannya.') +
        hub('Lima sumbu untuk memilah', 'Cukup pakai satu atau dua. Pilih yang paling memisahkan kemungkinan di kepalamu.', '“Aneh”', 'laporan awal',
          ['Selalu atau kadang', '“Dicoba lagi hasilnya sama?”'],
          ['Satu atau semua', '“Penghuni lain bisa bayar?”'],
          ['Sejak kapan', '“Bulan lalu lancar?”'],
          ['Di tahap mana', '“Sebelum atau sesudah pilih bank?”'],
          ['Terasa atau tercatat', '“Saldonya terpotong tidak?”']) +
        p('Sumbu terakhir mengubah urutan kerja. Kalau saldo sudah terpotong sedangkan tagihan masih tampil, kamu berhadapan dengan uang orang. Sampaikan dulu bahwa ia jangan membayar ulang, baru lanjutkan mencari.') },
      { id: 'kenapa', title: 'Kenapa memilah lebih cepat daripada mengumpulkan', body:
        p('Meminta laporan lengkap berarti mengumpulkan semua keterangan sebelum tahu mana yang berguna. Sebagian besar akan terbuang. Memilah bekerja sebaliknya: satu jawaban menentukan pertanyaan berikutnya.',
          'Kalau penyewa menjawab bahwa penghuni lain lancar, kamu tidak perlu lagi memeriksa layanan bank secara umum. Perhatianmu pindah ke akun, tagihan, atau ponselnya. Satu kalimat dari orang yang tidak paham teknologi baru saja menghemat pemeriksaan yang panjang.',
          'Memilah juga lebih ringan bagi yang ditanya. Ia melihat pertanyaanmu semakin dekat dengan kejadiannya, dan itu memberi rasa bahwa masalahnya sedang ditangani.') },
      { id: 'lain', title: 'Pola yang sama di meja kerja lain', body:
        table(['Tempat', 'Keluhan awal', 'Pertanyaan pemilah'],
          ['Tukang servis kulkas', '“Kurang dingin”', 'Bagian atas juga, atau bawah saja?'],
          ['Guru les', '“Tidak paham”', 'Soalnya, atau cara menghitungnya?'],
          ['Tukang ledeng', '“Airnya kecil”', 'Semua keran atau satu?']) +
        p('Pertanyaan tukang ledeng persis sama dengan sumbu “satu atau semua” tadi. Orang yang bekerja dengan sistem apa pun akhirnya menemukan sumbu yang serupa, karena sebab yang bersama meninggalkan gejala bersama.') },
      { id: 'latih', title: 'Menyusun kartu pertanyaanmu sendiri', body:
        p('Montir tidak lahir dengan pertanyaannya. Ia mengumpulkannya dari kasus yang sudah lewat, dan kamu bisa melakukan hal yang sama. Ambil lima laporan yang sudah selesai dari aplikasi kos tadi. Untuk masing-masing, tulis penyebab akhirnya di sebelah kiri dan satu pertanyaan yang seharusnya langsung mengarah ke sana di sebelah kanan.',
          'Kamu akan melihat beberapa pertanyaan muncul berulang. Itulah kartumu. Taruh yang paling sering di urutan pertama, dan bagikan kepada rekan yang ikut menerima laporan supaya penyewa tidak ditanyai dengan cara berbeda setiap kali.') },
      { id: 'batas', title: 'Kapan cara montir tidak cukup', body:
        p('Montir punya keuntungan: motornya ada di depan mata. Kamu sering hanya punya suara di telepon. Kalau dua atau tiga pertanyaan belum memisahkan apa pun, berhenti bertanya dan minta melihat, lewat berbagi layar atau dengan datang langsung.',
          'Pengalaman juga bisa membuatmu terlalu yakin. Montir yang bulan ini menangani lima rem aus akan mendengar rem aus di setiap bunyi. Jaga satu pertanyaan yang bisa ' + b('membuktikan dugaanmu salah') + '. Kalau kamu curiga masalahnya di ponsel penyewa, tanyakan apakah lewat komputer berhasil.',
          'Terakhir, pertanyaan yang sama terus-menerus menandakan pekerjaan lain. Kalau setiap minggu kamu menanyakan “saldonya terpotong tidak?”, layar pembayaranlah yang seharusnya menjawab itu sejak awal. Bengkel yang bagus memperbaiki motor. Pabrik yang bagus membuat bunyinya tidak muncul.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w15-16-pengguna-malas-menjelaskan',
    title: 'Mitos: Laporan Kabur Datang dari Pengguna yang Malas',
    excerpt: 'Dua detik pesan error, tangan memegang nampan, tamu menunggu. Dalam keadaan itu satu kata pun sudah usaha. Yang kurang biasanya waktu dan petunjuk.',
    tags: ['Empati', 'Laporan bug'],
    lead: 'Sebelum menyebut seseorang malas, coba laporkan sebuah bug sambil membawa nampan berisi empat mangkuk soto. Pakai ponsel, satu tangan, dan kuahnya jangan tumpah.',
    sections: [
      { id: 'asal', title: 'Dari mana tuduhan itu datang', body:
        p('Kamu menerima “nggak bisa pesan” dari pelayan rumah makan, lalu menghabiskan setengah jam untuk mencari tahu maksudnya. Setengah jam itu terasa nyata. Usaha si pelayan tidak terlihat olehmu, jadi perbandingannya tampak timpang: aku bekerja keras karena ia tidak mau menulis satu kalimat lagi.',
          'Ada kecenderungan umum di sini. Saat kita sendiri menulis pendek, kita tahu alasannya: sedang buru-buru. Saat orang lain menulis pendek, yang terpikir adalah sifatnya: ia memang malas. Keadaan orang lain tidak terkirim bersama pesannya, sehingga kita mengisinya dengan watak.') },
      { id: 'layar', title: 'Lihat dari balik nampan', body:
        p('Susun ulang kejadiannya dari sisi pelayan. Rumah makan sedang penuh. Ia mengetik pesanan meja tujuh, menekan kirim, dan sebuah kotak muncul di bawah layar. Sebelum sempat dibaca, kotaknya hilang. Tamu meja tiga mengangkat tangan.') +
        screens('Dua detik di tangan pelayan', 'Contoh urutan layar. Bagian terpenting hanya tampil di tengah, dan hanya sebentar.',
          { name: 'Kirim', state: 'loading', text: 'Mengirim pesanan…' },
          { name: 'Dua detik', state: 'error', text: 'Gagal: menu habis' },
          { name: 'Kembali', state: 'ok', text: 'Meja 7, 4 menu', button: 'Kirim' }) +
        p('Layar ketiga menampilkan daftar pesanan seperti semula, tanpa bekas kegagalan. Ia tidak tahu apakah pesanan sudah masuk dapur. Pesan “nggak bisa pesan” yang ia kirim di sela berjalan adalah ringkasan yang jujur dari semua yang ia ketahui.') },
      { id: 'dua', title: 'Yang lebih sering kurang: waktu dan petunjuk', body:
        p('Kemauan jarang menjadi penyebab utama, karena orang yang benar-benar tidak mau repot tidak akan melapor. Kirimannya sudah membuktikan ada kemauan. Coba petakan laporan kabur ke dua hal lain.') +
        quad('Kenapa laporannya kabur', 'Kotak yang disorot adalah keadaan paling umum di tempat yang sibuk, dan paling bisa kamu bantu.',
          ['Ada waktu', 'Tidak ada waktu'], ['Tidak ada petunjuk', 'Ada petunjuk'],
          [['Bingung', 'Beri contoh satu baris'], ['Terdesak', 'Terima dulu, tanya nanti'], ['Mampu', 'Laporannya biasanya baik'], ['Tertunda', 'Ingatkan setelah sepi']], 1) +
        p('Setiap kotak punya jalan keluar yang berada di tanganmu. Inilah kerugian terbesar dari kata “malas”: ia tidak menawarkan tindakan. Kamu tidak bisa memperbaiki watak orang, tetapi bisa memperpanjang pesan error, menyediakan pilihan, dan menunggu sampai jam makan siang lewat.') },
      { id: 'ongkos', title: 'Ongkos menyimpan anggapan ini', body:
        p('Anggapan itu bocor ke nada bicaramu. “Tolong dijelaskan yang benar” akan dibaca oleh seluruh pelayan di grup. Besok, orang yang mengalami masalah serupa akan berpikir dua kali.',
          'Ia juga menghentikan penyelidikan terlalu dini. Begitu kesalahan diletakkan pada pelapor, kamu tidak lagi bertanya kenapa kotak pesannya cepat hilang. Padahal selama kotak itu tetap dua detik, setiap pelayan baru akan mengirim laporan yang sama kaburnya.',
          'Uji sederhana: kalau tiga orang berbeda dari tiga tempat mengirim laporan yang sama-sama kabur, masuk akalkah ketiganya malas? Lebih mungkin mereka melihat layar yang sama.',
          'Ada pula ongkos untukmu sendiri. Menganggap orang malas membuat setiap laporan pendek terasa seperti hinaan kecil, dan pekerjaan yang sudah berat menjadi lebih melelahkan daripada semestinya.') },
      { id: 'benar', title: 'Kapan orangnya memang tidak mau repot', body:
        p('Kadang tuduhan itu ada benarnya. Ada rekan yang duduk tenang di depan komputer, paham istilahnya, sudah berkali-kali diberi contoh, dan tetap menulis “rusak nih”. Di sini kamu berhak meminta lebih, karena waktu dan petunjuk sudah tersedia.',
          'Sampaikan secara pribadi, dengan akibat yang nyata: “Kalau kamu sertakan nomor pesanannya, aku bisa mulai tanpa bertanya. Kemarin kita kehilangan setengah hari karena itu.” Kamu membahas akibat dan permintaan, tanpa menyimpulkan sifatnya.',
          'Bedakan juga lelah dari malas. Orang yang laporannya dulu rinci lalu memendek mungkin sudah berhenti percaya bahwa tulisannya dibaca.') },
      { id: 'ganti', title: 'Kalimat pengganti di kepalamu', body:
        p('Lain kali kata “malas” muncul, tukar dengan sebuah pertanyaan: ' + b('apa yang sedang ia pegang saat mengetik ini?') + ' Jawabannya mungkin nampan, setir, bayi, atau gagang telepon. Pertanyaan itu langsung menggeser pikiranmu ke hal yang bisa dibantu.') +
        ul('Tangannya penuh: siapkan balasan yang bisa dijawab satu kata.',
          'Pesannya hilang: buat pesannya bertahan di layar.',
          'Tidak tahu istilahnya: pakai nama benda di tempat kerjanya.',
          'Tamunya menunggu: beri cara sementara, tanyakan setelah sepi.') +
        p('Datanglah sekali ke rumah makan itu pada jam ramai, berdiri di dekat kasir, dan perhatikan berapa lama seseorang bisa menatap layar. Setelah itu, laporan tiga kata akan terlihat cukup dermawan.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w15-17-menguji-lama-pesan-error',
    title: 'Pesan Error Jangan Buru-Buru Pergi: Uji Sambil Mengobrol',
    excerpt: 'Cari pesan gagal yang hilang sendiri, hitung berapa lama terlihat, lalu uji dengan rekan yang sedang diajak bicara. Lengkap dengan aturan memilih tempatnya.',
    tags: ['UX', 'Pesan error'],
    lead: 'Di mejamu, tiga detik terasa cukup untuk membaca “Gagal menyimpan: stok berubah”. Di toko bangunan, tiga detik habis untuk menoleh dari timbangan paku.',
    sections: [
      { id: 'masalah', title: 'Kenapa pesan yang lewat perlu diuji', body:
        p('Banyak aplikasi memakai kotak kecil di tepi layar yang muncul lalu hilang sendiri, sering disebut toast. Bentuk ini nyaman untuk kabar baik. “Tersimpan” boleh lewat begitu saja, karena kalau terlewat pun tidak ada yang rugi.',
          'Kabar buruk berbeda. Orang perlu melihat, membaca, memahami, lalu memutuskan. Pembuatnya selalu merasa durasinya cukup, sebab ia sudah tahu isi pesannya sebelum muncul. Ia tidak membaca, hanya mengenali.',
          'Pengujian berikut tidak butuh alat khusus. Kamu perlu satu rekan, satu ponsel, dan sekitar setengah jam. Contohnya aplikasi kasir sebuah toko bahan bangunan.') },
      { id: 'cari', title: 'Langkah 1: kumpulkan pesan yang hilang sendiri', body:
        p('Mulai dari kode. Cari nama fungsi atau komponen yang menampilkan toast, misalnya ' + c('showToast') + ' atau ' + c('Snackbar') + ', lalu daftar semua pemakaiannya. Tandai mana yang membawa kabar gagal.') +
        table(['Pesan', 'Jenis', 'Tindakan yang diharapkan'],
          ['“Tersimpan”', 'Sukses', 'Tidak ada'],
          ['“Stok berubah, periksa jumlah”', 'Gagal', 'Ubah jumlah'],
          ['“Koneksi terputus”', 'Gagal', 'Tunggu atau ulangi'],
          ['“Harga diperbarui”', 'Kabar', 'Kasir perlu tahu']) +
        p('Kolom ketiga menentukan segalanya. Pesan yang mengharapkan tindakan tidak pantas menghilang sebelum tindakannya dilakukan.') },
      { id: 'hitung', title: 'Langkah 2: munculkan dan hitung', body:
        p('Buat kegagalannya benar-benar terjadi. Matikan jaringan untuk memunculkan “Koneksi terputus”. Untuk stok, buka barang yang sama di dua perangkat, jual habis di salah satunya, lalu simpan di yang lain.',
          'Rekam layar ponsel dan hitung dari pesan muncul sampai lenyap. Jangan hanya percaya angka di kode, karena animasi masuk dan keluar ikut memotong waktu yang bisa dibaca. Periksa juga apa yang tersisa di layar setelah pesannya hilang.') },
      { id: 'obrol', title: 'Langkah 3: uji sambil mengobrol', body:
        p('Berikan ponsel kepada rekan yang belum melihat pesannya. Minta ia mencatat penjualan paku dan semen sambil menjawab pertanyaan ringan darimu, misalnya soal makan siang. Di tengah obrolan, munculkan kegagalannya.',
          'Setelah layar kembali biasa, ajukan dua pertanyaan: “Tadi muncul apa?” dan “Sekarang kamu harus apa?” Jangan memberi tahu sejak awal bahwa kamu menguji pesan error, sebab ia akan menunggunya.') +
        range('Dari muncul sampai paham', 'Angka contoh dari satu kali uji, bukan patokan umum. Ukur di aplikasimu sendiri.', 'detik', 12,
          { name: 'Pesan tampil', from: 0, to: 3, note: 'lalu lenyap' },
          { name: 'Rekan masih menoleh', from: 0, to: 2 },
          { name: 'Membaca', from: 2, to: 6, note: 'terpotong' },
          { name: 'Memutuskan', from: 6, to: 10 }) +
        p('Pada contoh ini pesannya pergi ketika orangnya baru mulai membaca. Menambah satu detik tidak menolong. Pesan itu memang tidak boleh punya batas waktu.') },
      { id: 'putus', title: 'Langkah 4: pilih tempat yang tepat', body:
        ul(b('Kesalahan pada satu isian') + ' ditaruh di dekat isiannya, dan tinggal di sana sampai diperbaiki.',
          b('Kesalahan pada seluruh tindakan') + ' tampil sebagai kotak di halaman, dengan tombol untuk mencoba lagi atau menutup.',
          b('Keadaan yang berlangsung,') + ' seperti koneksi putus, menjadi pita yang hilang sendiri hanya ketika keadaannya pulih.',
          b('Kabar sukses') + ' boleh lewat sebentar, asalkan hasilnya juga tampak di layar.') +
        p('Pikirkan pula orang yang memakai pembaca layar atau butuh waktu lebih untuk membaca. Pesan gagal yang muncul tiba-tiba perlu diumumkan oleh pembaca layar, di web misalnya dengan ' + c('role="alert"') + '. Pesan yang punya tombol tidak boleh lenyap sebelum tombolnya sempat dijangkau.',
          'Jangan berlebihan ke arah sebaliknya. Kotak yang menutup seluruh layar untuk setiap gangguan kecil akan membuat orang menekan “Tutup” tanpa membaca. Biarkan pesannya menetap tanpa menghalangi pekerjaan yang masih bisa dilanjutkan.') },
      { id: 'ubah', title: 'Langkah 5: terapkan pada satu contoh', body:
        p('Kembali ke pesan stok. Versi lama muncul di bawah layar selama tiga detik, dan jumlah barang di keranjang tetap seperti semula. Versi baru menempel di baris semen: “Stok tinggal 6, kamu memasukkan 10.” Pesannya bertahan sampai jumlahnya diubah, dan tombol simpan tetap di tempat yang sama.',
          'Kasir boleh menoleh, mengangkat telepon, lalu kembali. Tulisannya masih menunggu.') },
      { id: 'daftar', title: 'Daftar periksa untuk setiap pesan gagal', body:
        checks('Lolos kalau semuanya tercentang',
          'Tetap terlihat sampai ditutup atau masalahnya selesai',
          'Rekan yang sedang diajak bicara bisa menyebutkan isinya',
          'Ia tahu langkah berikutnya tanpa bertanya',
          'Isian yang sudah diketik tidak hilang',
          'Dibacakan oleh pembaca layar',
          'Tidak menutupi tombol yang dibutuhkan') +
        p('Kalau pesannya banyak, mulai dari yang menyangkut uang dan stok. Setelah diganti, ulangi langkah ketiga dengan rekan lain. Ada bonusnya: pelapor kini bisa memotret layar atau membacakan tulisannya lewat telepon, karena tulisannya masih ada di sana ketika kamu bertanya.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w15-18-saat-kamu-sulit-menjelaskan',
    title: 'Saat Kamu yang Kesulitan Menjelaskan, Siapa yang Menolong?',
    excerpt: 'Di ruang dokter atau penjahit, kamu pernah menjadi pelapor yang kabur. Gali pertanyaan yang waktu itu menolongmu, lalu pinjam untuk pekerjaanmu.',
    tags: ['Refleksi', 'Empati'],
    lead: '“Sakitnya gimana, ya… kayak ditarik, tapi bukan.” Tanganmu ikut bergerak karena katanya tidak ketemu. Di kursi itu, kamulah pengguna yang laporannya tidak jelas.',
    sections: [
      { id: 'kursi', title: 'Kembali ke kursi pelapor', body:
        p('Pilih satu pengalaman ketika kamu harus menjelaskan sesuatu kepada orang yang lebih paham. Dokter, penjahit, penata rambut, petugas bank, tukang kunci. Cari yang membuatmu merasa kehabisan kata.',
          'Tulis dua hal: kalimat pertama yang kamu ucapkan, dan kalimat yang akhirnya membuat mereka mengangguk. Jarak antara keduanya adalah bahan kita. Contohnya, kepada penjahit kamu mungkin mulai dengan “kurang enak dipakai”, dan berakhir pada “kencang di sini kalau aku mengangkat tangan”.') +
        iceberg('Di balik “kurang enak dipakai”', 'Contoh dari ruang jahit. Semuanya kamu ketahui, tetapi belum terpikir untuk disebut.', '“Kurang enak dipakai”',
          'Hanya terasa saat mengangkat tangan', 'Bahu kanan lebih kencang', 'Baru begini setelah dicuci', 'Dipakai untuk naik motor') },
      { id: 'rasa', title: 'Pertanyaan pertama: apa yang kamu rasakan?', body:
        p('Ingat perasaanmu ketika kata-katanya tidak keluar. Malu, tergesa, atau kesal karena merasa tidak dipahami?') +
        ul('Kalau malu, ingat apa yang membuatnya berkurang. Mungkin nada bicara, mungkin kalimat “biasanya orang juga bingung”.',
          'Kalau tergesa, perhatikan apa yang kamu lewatkan. Orang yang merasa waktunya sempit memotong ceritanya sendiri.',
          'Kalau kesal, cek kapan rasa itu muncul. Sering kali tepat setelah kamu ditanya hal yang tidak mungkin kamu tahu.') +
        p('Penggunamu membawa salah satu perasaan itu ke setiap laporan. Mereka hanya tidak menuliskannya.',
          'Perhatikan juga siapa yang mengurangi rasa itu. Kalau orangnya bertanya dengan tenang dan menunggu jawabanmu selesai, kamu mungkin mengingatnya sampai sekarang, bahkan setelah lupa apa kerusakannya.') },
      { id: 'tolong', title: 'Pertanyaan kedua: pertanyaan apa yang menolong?', body:
        p('Sekarang cari kalimat dari pihak mereka yang membuka ceritamu. Cocokkan dengan bentuk-bentuk di bawah, lalu lihat padanannya untuk laporan aplikasi.') +
        table(['Yang menolongmu', 'Cara kerjanya', 'Versi untuk aplikasi'],
          ['“Tunjuk saja di mana”', 'Mengganti kata dengan gerakan', '“Boleh foto layarnya, tunjuk bagiannya?”'],
          ['“Lebih seperti ditusuk atau ditekan?”', 'Meminjamkan kata', '“Diam saja, atau muncul tulisan?”'],
          ['“Kapan mulai terasa?”', 'Menata cerita menurut waktu', '“Kemarin masih bisa?”'],
          ['“Coba peragakan”', 'Melihat sendiri', '“Ulangi pelan-pelan, saya ikut lihat”']) +
        p('Bentuk mana yang paling sering muncul dalam pengalamanmu? Itu mungkin bentuk yang paling alami untuk kamu pakai juga. Kalau yang menolongmu adalah menunjuk, barangkali kamu terlalu sering meminta orang menulis.') },
      { id: 'halang', title: 'Pertanyaan ketiga: apa yang menutup ceritamu?', body:
        p('Sisi sebaliknya sama berharganya. Pernahkah seorang ahli membuatmu berhenti bercerita? Mungkin ia memotong di kalimat kedua, memakai istilah tanpa menjelaskan, atau terus menatap layar komputernya.',
          'Tuliskan satu perilaku itu, lalu tanyakan dengan jujur: ' + b('pernahkah aku melakukan hal yang sama kepada pelapor?') + ' Istilah “cache”, “endpoint”, dan “deploy” di telingamu mungkin sama asingnya dengan istilah medis di telinga mereka.',
          'Kalau jawabannya pernah, kamu berada di antara banyak orang. Keahlian memang membuat kita lupa rasanya belum tahu. Pengalaman di kursi pelapor adalah cara termurah untuk mengingatnya.') },
      { id: 'tahu', title: 'Pertanyaan keempat: apa yang kamu simpan sendiri?', body:
        p('Adakah hal yang tidak jadi kamu sebutkan? Mungkin kamu berpikir itu tidak penting, atau takut dianggap ceroboh. Kepada dokter, orang sering menunda cerita tentang obat yang tidak dihabiskan. Kepada penjahit, soal baju yang disetrika terlalu panas.',
          'Kalau kamu menyimpannya karena mengira tidak berhubungan, berarti yang kamu butuhkan adalah pertanyaan terbuka di akhir. Kalau karena takut dinilai, kamu butuh jaminan bahwa jawabannya tidak akan dipakai untuk menyalahkan.',
          'Keduanya bisa kamu sediakan dalam satu kalimat: “Ada hal lain sebelum itu? Hal kecil pun tidak apa-apa, saya cuma mau menirukan kejadiannya.”') },
      { id: 'langkah', title: 'Satu langkah: pinjam satu kalimat', body:
        p('Pilih satu kalimat yang dulu menolongmu dan tulis ulang untuk aplikasi yang kamu rawat. Pakai benda dan kata dari tempat kerja penggunamu, lalu simpan di tempat yang terlihat saat kamu membalas pesan.') +
        quote('“Kalau susah dijelaskan, [fotokan / tunjukkan / ulangi] saja pelan-pelan. Saya mulai dari yang [kamu/Ibu/Bapak] lihat.”') +
        checks('Sebelum laporan berikutnya datang',
          'Aku punya satu kalimat pinjaman yang siap dipakai',
          'Aku tahu satu kebiasaanku yang menutup cerita orang',
          'Aku menyediakan cara melapor selain menulis',
          'Aku akan menutup dengan pertanyaan terbuka') +
        p('Lain kali kamu duduk di kursi pelapor, perhatikan cara orang itu bertanya. Setiap kunjungan ke tukang servis bisa menjadi pelajaran gratis tentang laporan bug, dan motormu tetap beres.') },
    ],
  },
];
