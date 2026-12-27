import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, receipt, dots, stack, cycle, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w22-19-kembali-ke-angka-salah',
    title: 'Mundur ke Angka Salah yang Kamu Kenal',
    excerpt: 'Enam jam percobaan disimpan ke samping, lalu bug aslinya muncul lagi. Kenapa langkah mundur itu justru memberi petunjuk pertama sepanjang hari.',
    tags: ['Debugging', 'Git'],
    lead: 'Setelah berjam-jam mengubah kode, petunjuk pertama kadang datang ketika kamu mengembalikan semuanya dan hanya mengamati bug itu bekerja.',
    sections: [
      { id: 'tombol', title: 'Satu perintah yang terasa berat', body:
        p('Di komputermu ada tujuh perubahan yang tidak lagi bisa kamu jelaskan. Laporan toko yang tadinya kurang seribu kini kurang 850, dan kamu tidak tahu sebabnya. Akhirnya kamu mengetik perintah untuk menyimpan semua itu ke samping dan mengembalikan kode ke keadaan pagi.',
          'Jarimu berhenti di atas tombol Enter. Enam jam kerja ada di sana. Lalu kamu menekannya, menjalankan laporan, dan muncul angka lama: 2.346.000. Kurang seribu, tepat seperti pukul sembilan pagi.',
          'Anehnya, kamu lega. Angkanya masih salah, tetapi ini kesalahan yang kamu kenal.') },
      { id: 'ulang', title: 'Jalankan lagi, padahal sudah tahu hasilnya', body:
        p('Langkah berikutnya terlihat tidak berguna. Jalankan laporan yang sama dua kali lagi tanpa mengubah apa pun. Tutup aplikasinya, nyalakan, buka laporannya sekali lagi.') +
        story('Empat kali dibuka, tanpa satu ubahan', 'Angka contoh. Kolom hasilnya membosankan, dan itulah kabarnya.',
          { at: 'Kali 1', title: 'Kurang 1.000', text: 'Setelah kode dikembalikan.' },
          { at: 'Kali 2', title: 'Kurang 1.000', text: 'Dijalankan ulang begitu saja.' },
          { at: 'Kali 3', title: 'Kurang 1.000', text: 'Sekali lagi, untuk memastikan.' },
          { at: 'Kali 4', title: 'Kurang 1.000', text: 'Setelah aplikasi dimatikan dan dinyalakan.', tag: 'stabil', mood: 'up' }) +
        p('Sekarang kamu bisa mengucapkan satu kalimat yang pasti tentang bug ini: selisihnya tidak bergerak. Selama enam jam sebelumnya, tidak ada kalimat pasti seperti itu.') },
      { id: 'petunjuk', title: 'Apa yang bisa dibaca dari “tidak bergerak”', body:
        p('Kestabilan mengurangi daftar tersangka tanpa satu baris kode pun dibuka. Penyebab yang bergantung pada waktu biasanya menghasilkan angka yang ikut goyang.') +
        table(['Perilaku angka', 'Lebih mungkin', 'Kurang mungkin'],
          ['Selalu sama', 'Aturan hitung, atau data tertentu yang diperlakukan beda', 'Balapan antarproses, jaringan lambat'],
          ['Kadang benar, kadang salah', 'Urutan kejadian, cache, sinkronisasi', 'Rumus yang salah'],
          ['Benar setelah dinyalakan ulang', 'Keadaan yang tersimpan di memori', 'Data yang salah di penyimpanan']) +
        p('Tabel ini memberi kemungkinan, bukan putusan. Data yang rusak karena masalah sinkronisasi hari Sabtu juga akan tampil stabil hari ini, sebab kerusakannya sudah terjadi dan tersimpan. Jadi yang bisa kamu katakan adalah: apa pun penyebabnya, jejaknya sekarang diam. Kamu tidak perlu menunggu momen yang pas untuk mengujinya.') },
      { id: 'gerak', title: 'Bergerak dan maju ternyata berbeda', body:
        p('Selama enam jam tadi kamu tidak pernah diam. Berkas dibuka, baris diubah, laporan dijalankan. Tubuh mencatat semua itu sebagai kerja, dan memang benar kerja.',
          'Hanya saja, setiap perubahan yang tidak dibatalkan menggeser titik awalmu. Setelah perubahan ketiga, kamu tidak lagi membandingkan hasil dengan bug asli. Kamu membandingkannya dengan bug asli ditambah dua hal lain. Makin rajin kamu bergerak, makin jauh pembandingnya.',
          'Langkah mundur memulihkan pembanding itu. Dari luar tampak seperti kehilangan enam jam. Yang sebenarnya terjadi, enam jam itu sudah lama habis, dan kamu baru saja berhenti menambah jam ketujuh.') },
      { id: 'tulis', title: 'Tulis titik awalnya', body:
        p('Ambil kertas dan tulis di baris paling atas, pendek saja:') +
        quote('Awal: laporan Sabtu kurang 1.000. Dibuka 4 kali, selalu sama. Kode: versi pagi, tanpa perubahan.') +
        p('Tiga keterangan itu punya tugas masing-masing. Angkanya menjadi pembanding setiap percobaan. Jumlah pengulangannya memberi tahu seberapa boleh kamu percaya pada satu hasil. Versi kodenya memastikan kamu bisa kembali ke sini kapan pun.',
          'Mulai sekarang, setiap percobaan berangkat dari baris itu dan pulang ke baris itu. Kalau suatu saat kamu tidak yakin sedang berada di mana, jalankan laporannya. Kalau yang muncul bukan kurang seribu, ada sesuatu yang belum dikembalikan.') },
      { id: 'batas', title: 'Kalau titik awalnya tidak mau diam', body:
        p('Tidak semua bug sebaik ini. Ada yang muncul sekali dari sepuluh percobaan. Untuk bug seperti itu, titik awalmu berupa kekerapan, misalnya “muncul 3 dari 20 kali”. Percobaan berikutnya pun harus dijalankan sebanyak itu, karena satu kali tidak muncul belum berarti apa-apa.',
          'Ada juga saat mundur tidak diperlukan. Kalau baru ada satu perubahan dan kamu tahu persis pengaruhnya, membatalkannya cukup beberapa detik. Langkah besar ini untuk keadaan ketika kamu tidak lagi bisa menjawab pertanyaan sederhana: apa saja yang berbeda antara sekarang dan tadi pagi?',
          'Dan jangan lupa bahwa mundur tidak menyelesaikan bugnya. Uang seribu itu masih hilang. Yang kamu peroleh adalah tempat berdiri, dan mulai dari sini setiap langkah bisa dihitung.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w22-20-jari-di-atas-enter',
    title: 'Jarimu Berhenti di Atas Tombol Enter',
    excerpt: 'Perintahnya sudah diketik, tinggal ditekan, dan berjam-jam kerja akan hilang dari layar. Kenali rasa ragu itu dan apa yang layak dilakukan sebelum menekannya.',
    tags: ['Debugging', 'Kebiasaan kerja'],
    lead: 'Kursor berkedip di ujung perintah. Tidak ada yang rumit di sana, hanya satu tombol. Tetapi tanganmu tidak mau turun.',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Kamu sedang mengejar bug di aplikasi antrean puskesmas. Nomor antrean kadang melompat, dan sejak pukul delapan kamu sudah mengubah banyak hal. Tidak ada yang jelas hasilnya. Seseorang menyarankan kembali ke awal, atau kamu sendiri yang akhirnya terpikir.',
          'Perintahnya kamu ketik dengan mudah. Lalu muncul suara di kepala: “Tapi yang di berkas ketiga itu kan sudah lumayan.” Kamu membuka lagi berkasnya, membaca, mengangguk, dan lima belas menit kemudian perintah itu masih menunggu di terminal.') +
        chat('Percakapan dengan diri sendiri', 'Dua suara, dan keduanya punya alasan.',
          { who: 'Yang ragu', text: 'Enam jam, lho. Masa dibuang?' },
          { who: 'Yang capek', text: 'Yang mana dari enam jam itu yang bisa kamu jelaskan?', me: true },
          { who: 'Yang ragu', text: '… sebentar, kubuka dulu.' }) },
      { id: 'terjadi', title: 'Apa yang sedang ditahan', body:
        p('Yang kamu genggam mungkin tidak lagi berupa kode. Kamu memegang bukti bahwa hari ini kamu bekerja. Tujuh berkas berwarna di editor terlihat seperti hasil, sedangkan layar yang bersih terlihat seperti tidak masuk kantor.',
          'Ada pula harapan kecil bahwa jawabannya sudah ada di dalam tumpukan itu, tinggal ditemukan. Harapan ini mungkin saja benar. Masalahnya, selama bercampur dengan enam perubahan lain, jawaban yang benar pun tidak bisa kamu kenali.') },
      { id: 'tanda', title: 'Tanda bahwa sekarang waktunya', body:
        dots('Kapan kembali ke awal lebih berharga', 'Perbandingan untuk membantu memutuskan, tanpa pengukuran.',
          ['Tidak ingat alasan satu perubahan', 5, 'Tumpukannya sudah tidak terbaca.'],
          ['Hasilnya berbeda tiap dijalankan', 4, 'Kamu perlu tahu apakah bug aslinya juga begitu.'],
          ['Muncul gejala yang tadi pagi tidak ada', 4, 'Kemungkinan besar buatan sendiri.'],
          ['Baru satu perubahan, alasannya jelas', 1, 'Batalkan yang satu itu saja.']) +
        p('Gejala ketiga paling mudah terlewat. Kalau nomor antrean yang tadinya melompat sekarang malah kembar, jangan langsung menganggapnya bagian dari bug yang sama. Periksa di kode awal dulu.') },
      { id: 'sepuluh', title: 'Sepuluh menit yang membuat tombolnya ringan', body:
        table(['Menit', 'Lakukan', 'Kenapa'],
          ['0–2', 'Ganti perintah hapus menjadi perintah simpan', 'Tidak ada yang hilang, jadi tidak perlu berani'],
          ['2–5', 'Tulis satu baris untuk tiap perubahan yang masih kamu ingat', 'Pengetahuannya ikut selamat'],
          ['5–6', 'Tandai satu yang paling menjanjikan', 'Itu percobaan pertamamu nanti'],
          ['6–7', 'Tekan Enter', 'Layarnya kembali bersih'],
          ['7–10', 'Munculkan bugnya tiga kali', 'Pastikan kamu benar-benar pulang ke titik awal']) +
        p('Baris pertama yang paling mengubah suasana. Dengan ' + c('git stash push -u') + ', perubahanmu dipindahkan ke tempat lain dan bisa diambil lagi. Rasa takut kehilangan berkurang begitu tidak ada yang hilang.') },
      { id: 'sesudah', title: 'Satu menit setelah Enter', body:
        p('Layar bersih bisa terasa kosong. Orang sering langsung mengisi kekosongan itu dengan mengetik ulang perubahan “yang tadi hampir berhasil”. Tahan sebentar. Kalau itu yang kamu lakukan, dalam satu jam tumpukannya akan kembali.',
          'Jalankan dulu langkah yang memunculkan bug. Ambil nomor antrean lima kali, catat urutannya, lalu ulangi. Kamu mungkin menemukan hal yang tidak terlihat sejak pagi, misalnya lompatan selalu terjadi setelah pasien dibatalkan. Pengamatan semacam itu tidak mungkin muncul selama kodenya terus kamu ubah.') +
        quote('Sesudah kembali: nomor melompat 2 dari 5 kali. Dua-duanya setelah ada pasien yang batal.') },
      { id: 'tim', title: 'Kalau orang lain yang jarinya berhenti', body:
        p('Mungkin rekanmu yang duduk di sana. Menyuruhnya “buang saja” terdengar enteng bagi yang tidak mengetik enam jam. Coba tawarkan bantuan yang menurunkan taruhannya: “Kita simpan dulu di samping, ya. Terus kita lihat bugnya bareng dari awal.”',
          'Kata “simpan” dan “bareng” mengerjakan sebagian besar tugasnya. Ia tidak diminta mengaku salah, dan ia tidak ditinggal sendirian dengan layar kosong.',
          'Hindari juga bertanya mengapa ia tidak melakukannya sejak siang. Ia sudah menanyakan itu kepada dirinya sendiri, dan jawabannya tidak akan membantu menemukan nomor yang melompat. Kalau perlu dibahas, bahas besok, saat bugnya sudah selesai dan suasananya lebih ringan.') },
      { id: 'kecuali', title: 'Kapan jangan ditekan dulu', body:
        p('Ada beberapa keadaan yang memang pantas membuatmu ragu. Kamu tidak yakin perintahnya menyimpan atau menghapus. Ada berkas baru yang belum pernah dikenal Git. Atau kamu sedang berada di komputer bersama, dan sebagian perubahan milik orang lain.',
          'Untuk keadaan itu, berhenti dan salin dulu seluruh folder ke tempat lain. Caranya kasar, memakan sedikit ruang, dan sangat menenangkan. Ragu karena tidak paham perintahnya adalah keraguan yang berguna. Ragu karena sayang kepada jam yang sudah lewat boleh kamu dengarkan sebentar, lalu tekan tombolnya.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w22-21-keadaan-rusak-yang-selalu-sama',
    title: 'Keadaan Rusak yang Selalu Sama Itu Berharga',
    excerpt: 'Setiap percobaan butuh pembanding yang diam. Pahami kenapa bug yang stabil lebih berguna daripada kode yang setengah benar, dan cara merawat titik awalmu.',
    tags: ['Debugging', 'Cara berpikir'],
    lead: 'Sebelum menimbang tepung, orang meletakkan mangkuk kosong dan menekan tombol nol. Tidak ada tepung yang ditimbang pada langkah itu, tetapi semua timbangan sesudahnya bergantung kepadanya.',
    sections: [
      { id: 'prinsip', title: 'Titik nol dalam pencarian bug', body:
        p('Dalam pencarian bug, titik nolmu adalah keadaan rusak yang bisa kamu datangi kapan saja dan selalu berperilaku sama. Orang biasa menyebutnya ' + b('baseline') + ', atau garis awal.',
          'Fungsinya satu: memberi arti pada hasil. “Setelah diubah, halaman terbuka 3 detik” tidak mengatakan apa-apa. “Setelah diubah, dari 5 detik menjadi 3 detik” baru bisa dibicarakan. Kalimat kedua hanya mungkin ada kalau angka 5 tadi diukur dengan benar, dan masih berlaku ketika angka 3 diperoleh.') },
      { id: 'kenapa-rusak', title: 'Kenapa keadaan rusak bisa disebut berharga', body:
        p('Naluri kita menganggap kode yang salah sebagai sesuatu yang harus segera ditinggalkan. Setiap menit yang dihabiskan untuk memandanginya terasa sia-sia.',
          'Namun hanya ada dua keadaan yang benar-benar kamu pahami perilakunya: keadaan yang sudah betul, dan keadaan rusak yang aslinya. Keadaan betul belum kamu miliki. Semua yang ada di antaranya, yaitu kode yang setengah diubah, punya perilaku yang belum pernah diperiksa siapa pun. Jadi dari tempat yang tersedia, yang paling kokoh memang yang rusak itu.') +
        stack('Apa yang ditopang oleh titik awal', 'Baca dari bawah. Kalau dasarnya bergeser, lapisan di atasnya tidak berarti.',
          { name: 'Kesimpulan', does: 'Perubahan ini menolong, atau tidak.', without: 'kamu hanya punya firasat.' },
          { name: 'Perbandingan', does: 'Hasil sekarang diletakkan di sebelah hasil awal.', without: 'angka berdiri sendirian.' },
          { name: 'Titik awal yang stabil', does: 'Bug yang sama, muncul dengan cara yang sama.', without: 'kamu tidak tahu apa yang berubah.' }) },
      { id: 'syarat', title: 'Tiga syarat titik awal yang baik', body:
        ol(b('Bisa didatangi lagi.') + ' Kamu tahu versi kode, data, dan pengaturannya, serta cara kembali ke sana dalam hitungan menit.',
          b('Berulang.') + ' Kamu sudah menjalankannya beberapa kali dan tahu hasilnya selalu sama, atau tahu seberapa sering bugnya muncul.',
          b('Tercatat.') + ' Orang lain bisa memakai titik itu tanpa bertanya kepadamu.') +
        p('Syarat kedua sering dilewati karena terasa berlebihan. Bayangkan kamu mengukur waktu buka halaman sekali saja dan mendapat 5 detik, padahal biasanya bergoyang antara 3 dan 6. Perubahan yang tidak berguna bisa tampak menolong hanya karena giliran ukurnya sedang bagus.') },
      { id: 'geser', title: 'Bagaimana titik awal bergeser diam-diam', body:
        p('Titik awal jarang hilang karena satu kesalahan besar. Ia bergeser sedikit demi sedikit:') +
        vs('Yang kamu kira dan yang terjadi', 'Terasa sama', 'Sebenarnya berubah',
          ['Kode sudah dikembalikan', 'Database masih memuat data percobaan'], ['Laporan yang sama', 'Ada transaksi baru masuk siang tadi'], ['Ponsel yang sama', 'Aplikasinya memperbarui diri semalam'], ['Langkah yang sama', 'Cache sudah terisi dari percobaan pertama']) +
        p('Karena itu, sesekali jalankan ulang bug aslinya di tengah pencarian. Kalau hasilnya tidak lagi sama dengan catatanmu, hentikan percobaan dan cari tahu apa yang ikut berubah. Penemuan itu menyebalkan, tetapi jauh lebih murah sekarang daripada setelah lima kesimpulan dibangun di atasnya.') },
      { id: 'lain', title: 'Prinsip yang sama di klinik dan kebun', body:
        p('Petugas kesehatan mencatat tekanan darah sebelum mengubah dosis obat, dan memintamu duduk tenang dulu sebelum diukur. Tanpa angka awal yang diambil dalam keadaan serupa, angka bulan depan tidak bisa menjawab apakah obatnya bekerja.',
          'Petani yang mencoba pupuk baru sering menyisakan satu petak yang dirawat seperti biasa. Petak itu tidak akan panen lebih banyak. Tugasnya memberi tahu apakah tanaman di sebelahnya subur karena pupuk atau karena hujan sedang bagus.',
          'Kode punya kemewahan yang tidak dimiliki keduanya. Kamu bisa kembali ke petak awal kapan saja, berkali-kali, tanpa menunggu musim.') },
      { id: 'batas', title: 'Batas prinsip ini', body:
        p('Titik awal tidak harus sempurna untuk mulai bekerja. Kalau bugnya jarang muncul, menunggu kestabilan penuh bisa menghabiskan seminggu. Catat kekerapannya, buat percobaan yang diulang banyak kali, dan terima bahwa kesimpulanmu lebih lemah.',
          'Ada pula bug yang memang tidak layak diberi perlakuan ini. Teks yang salah eja tidak butuh garis awal. Cukup lihat, betulkan, lihat lagi.',
          'Terakhir, bedakan merawat titik awal dari berlindung di dalamnya. Menjalankan bug yang sama untuk kelima belas kali tanpa mencoba apa pun juga sebuah cara menunda. Begitu perilakunya jelas dan tercatat, tempat berpijak itu sudah selesai dibuat. Saatnya melangkah satu langkah, lalu kembali lagi.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w22-22-mitos-sayang-kalau-dibuang',
    title: 'Mitos: “Sayang Kalau Dibuang, Sudah Berjam-jam”',
    excerpt: 'Waktu yang sudah terpakai tidak kembali walaupun kodenya kamu pertahankan. Lihat cara menilai percobaan lama dari gunanya untuk jam berikutnya.',
    tags: ['Kebiasaan kerja', 'Cara berpikir'],
    lead: 'Kita tetap menghabiskan nasi goreng yang keasinan karena sudah telanjur bayar. Perut penuh, lidah menyesal, dan uangnya tetap tidak kembali.',
    sections: [
      { id: 'terasa', title: 'Kenapa terasa benar', body:
        p('Membuang hasil kerja terasa boros, dan orang yang terbiasa hemat memang tidak suka boros. Kita juga diajari untuk menyelesaikan apa yang dimulai. Dua nilai itu baik, dan keduanya ikut berbicara ketika kamu memandangi percobaan yang tidak jelas hasilnya.',
          'Ada satu perasaan lagi yang jarang diakui. Kode yang tersisa di layar adalah saksi bahwa hari ini kamu berusaha. Kalau ia hilang, apa yang akan kamu ceritakan saat ditanya besok pagi?') },
      { id: 'keliru', title: 'Di mana letak kelirunya', body:
        p('Lima jam yang lalu sudah terpakai. Pertahankan kodenya, jam itu tetap terpakai. Buang kodenya, jam itu juga tetap terpakai. Karena sama di kedua pilihan, ia tidak bisa menjadi alasan untuk memilih salah satunya.',
          'Dalam ilmu ekonomi, pengeluaran seperti ini disebut ' + b('biaya hangus') + '. Keputusan yang baik hanya melihat apa yang masih bisa berubah, yaitu jam-jam berikutnya.') +
        vs('Dua pertanyaan yang sangat berbeda', 'Melihat ke belakang', 'Melihat ke depan',
          ['Berapa lama ini kubuat?', 'Apakah ini menolong percobaan berikutnya?'], ['Sayang tidak kalau dibuang?', 'Kalau belum ada, akankah kutulis sekarang?'], ['Siapa tahu nanti berguna', 'Berguna untuk apa, tepatnya?']) +
        p('Baris kedua di kolom kanan adalah pertanyaan paling ampuh. Bayangkan layarmu bersih, dan kamu tahu semua yang kamu tahu sekarang. Akankah kamu mengetik perubahan itu? Kalau tidak, yang menahannya di sana hanyalah umurnya.') },
      { id: 'harga', title: 'Harga dari tidak membuang', body:
        p('Menyimpan kode yang meragukan di tempat kerja aktif juga punya biaya. Hanya saja biayanya dicicil.') +
        receipt('Struk mempertahankan percobaan lama', 'Contoh untuk aplikasi pemesanan lapangan futsal yang jadwalnya bertumpuk.', 'jam ketujuh, kedelapan, dan seterusnya',
          ['Membaca ulang ubahan yang terlupa', 'setiap kali kembali dari istirahat'],
          ['Hasil percobaan baru tercampur', 'tidak ada kesimpulan'],
          ['Gejala tambahan buatan sendiri', 'dikejar seolah bug asli'],
          ['Ubahan ganjil lolos ke rilis', 'dijelaskan ke orang lain bulan depan']) +
        p('Baris terakhir sungguh terjadi di banyak proyek. Enam bulan kemudian seseorang menemukan jeda setengah detik di tengah kode, tanpa keterangan, dan tidak ada yang berani menghapusnya.') },
      { id: 'pengetahuan', title: 'Yang layak diselamatkan', body:
        p('Mitos ini memuat satu kebenaran. Memang ada yang sayang kalau hilang, yaitu apa yang kamu pelajari. Kabar baiknya, pelajaran itu jauh lebih kecil daripada kodenya:') +
        ul('“Mengubah durasi sewa tidak memengaruhi jadwal yang bertumpuk.”',
          '“Tumpukan hanya muncul pada pemesanan yang melewati tengah malam.”',
          '“Pemeriksaan ketersediaan dipanggil dua kali, belum tahu kenapa.”') +
        p('Tiga kalimat seperti itu bisa mewakili lima jam. Kodenya boleh pergi setelah kalimatnya tertulis. Kalau kamu tidak bisa menulis satu kalimat pun dari sebuah perubahan, tidak ada yang hilang ketika ia pergi.') },
      { id: 'ganti', title: 'Jalan tengah untuk hati yang berat', body:
        p('Kamu tidak perlu berubah menjadi orang yang tega. Pindahkan saja perubahannya ke tempat terpisah, misalnya simpanan sementara atau cabang tersendiri dengan nama yang jelas. Beri tanggal.',
          'Lalu pasang batas: kalau dalam seminggu tidak pernah dicari, hapus. Kebanyakan orang mendapati bahwa mereka bahkan tidak ingat simpanan itu ada, dan kenyataan tersebut lebih meyakinkan daripada nasihat apa pun. Kalau ternyata dicari, ia masih di sana, dan kamu mengambilnya dengan alasan yang jelas.') },
      { id: 'tim', title: 'Ketika mitos ini dipegang bersama', body:
        p('Satu tim bisa mengalami hal yang sama dengan skala lebih besar: fitur yang sudah dikerjakan dua bulan, terbukti tidak dibutuhkan, tetapi tetap dirilis karena “sudah jauh”. Kalimatnya serupa, taruhannya berbeda.',
          'Kamu bisa membantu dengan mengubah pertanyaannya di rapat. “Kalau hari ini kita mulai dari nol, apakah kita akan memilih ini?” Pertanyaan itu tidak menyalahkan siapa pun yang mengerjakan dua bulan tersebut. Ia hanya memindahkan pandangan semua orang ke bulan ketiga.') },
      { id: 'benar', title: 'Kapan mempertahankan memang benar', body:
        p('Ada kalanya pekerjaan lama pantas dipertahankan karena nilainya ke depan memang tinggi. Tes yang kamu tulis untuk memunculkan bug, skrip yang menyalin data, atau perbaikan lain yang sudah terbukti berguna sendiri. Pisahkan menjadi commit tersendiri, dan ia tidak akan mengganggu pencarian.',
          'Ada juga keadaan ketika kamu tinggal satu pemeriksaan dari jawaban yang tegas. Selesaikan pemeriksaan itu dulu, asalkan kamu bisa menyebut hasil yang kamu tunggu. Pembedanya tetap sama: alasan bertahan harus berupa sesuatu yang akan terjadi. Lamanya waktu yang sudah lewat tidak termasuk di dalamnya.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w22-23-kembali-ke-awal-dengan-git-stash',
    title: 'Kembali ke Awal Tanpa Kehilangan Apa-apa dengan Git Stash',
    excerpt: 'Empat langkah untuk menyimpan percobaan, membersihkan kode, dan memastikan bug aslinya masih sama. Lengkap dengan hal yang tidak ikut disimpan oleh Git.',
    tags: ['Git', 'Praktik kerja'],
    lead: 'Kamu ingin layar yang bersih, tetapi tidak ingin menyesal. Empat langkah ini memberi keduanya, dan bisa diselesaikan sambil menunggu air mendidih.',
    sections: [
      { id: 'contoh', title: 'Keadaan yang dibereskan', body:
        p('Sebuah aplikasi parkir menagih kendaraan yang masuk sebelum tengah malam satu jam terlalu banyak. Kamu sudah mengubah lima berkas, membuat satu berkas baru untuk percobaan, dan tidak lagi yakin apa pengaruh masing-masing. Semua itu akan disimpan ke samping.',
          'Metode ini memakai ' + c('git stash') + ', tempat penyimpanan sementara yang ada di repositori lokalmu.') },
      { id: 'simpan', title: 'Langkah 1: simpan dengan nama', body:
        pre('git stash push -u -m "percobaan parkir lewat tengah malam"') +
        ul(c('push') + ' memindahkan perubahanmu ke simpanan dan mengembalikan berkas ke commit terakhir.',
          c('-u') + ' ikut menyimpan berkas baru yang belum dikenal Git. Tanpa ini, berkas baru tertinggal di folder dan bisa tetap ikut berjalan.',
          c('-m') + ' memberi nama. Seminggu lagi, “WIP on main” tidak akan memberi tahu apa-apa.') +
        p('Kalau perubahanmu berharga atau akan dilihat orang lain, pakai cabang biasa dan buat commit di sana. Simpanan stash hanya ada di komputermu. Ia tidak ikut terkirim saat ' + c('git push') + '.') },
      { id: 'pastikan', title: 'Langkah 2: pastikan benar-benar bersih', body:
        pre('git status\ngit log -1 --oneline') +
        p('Perintah pertama harus menyatakan bahwa tidak ada yang perlu di-commit. Perintah kedua menunjukkan versi tempat kamu berdiri. Salin kode commit itu ke catatanmu, karena “versi tadi pagi” bisa berarti lain besok.',
          'Setelah itu bangun ulang dan nyalakan ulang aplikasinya. Server pengembangan kadang masih memegang hasil lama, dan kamu akan menguji kode yang sebenarnya sudah tidak ada.') },
      { id: 'luar', title: 'Yang tidak ikut kembali', body:
        p('Inilah bagian yang paling sering membuat orang tersandung. Git hanya mengurus berkas yang ia lihat.') +
        table(['Yang tertinggal', 'Cara membereskan'],
          ['Data percobaan di database', 'Muat ulang salinan data awal'],
          ['Berkas yang diabaikan, misalnya ' + c('.env'), 'Bandingkan dengan salinan atau contohnya'],
          ['Pustaka yang sempat diganti versinya', 'Pasang ulang dari berkas kunci versi'],
          ['Cache aplikasi dan browser', 'Kosongkan, atau pakai jendela baru'],
          ['Pengaturan di dasbor layanan', 'Kembalikan manual, lalu catat']) +
        p('Pada contoh parkir, kamu pernah mengubah jam masuk satu kendaraan supaya mudah diuji. Kendaraan itu masih ada di database. Tanpa memuat ulang data, titik awalmu akan sedikit berbeda dari kejadian yang dilaporkan.') },
      { id: 'tiga', title: 'Langkah 3 dan 4: munculkan, lalu tulis', body:
        p('Jalankan langkah yang memunculkan bug tiga kali. Jangan mengubah apa pun di antaranya.') +
        fig('Tiga kali, lalu ditulis', 'Contoh hasil pada satu kendaraan yang masuk 22.10 dan keluar 00.40.',
          row(node('Kali 1', 'ditagih 4 jam'), arr(), node('Kali 2', 'ditagih 4 jam'), arr(), node('Kali 3', 'ditagih 4 jam'), arr(), node('Titik awal', 'seharusnya 3 jam', true))) +
        quote('Awal: masuk 22.10, keluar 00.40, ditagih 4 jam, seharusnya 3 (dibulatkan ke atas). 3 dari 3 kali. Commit a1b2c3d, data salinan tanggal 12.') +
        p('Kalau hasilnya berbeda-beda, jangan dipaksakan menjadi satu angka. Tulis apa adanya, misalnya “4, 3, 4”, dan tambah jumlah pengulangannya. Ketidakstabilan itu sendiri merupakan petunjuk.') },
      { id: 'ambil', title: 'Mengambil kembali sebagian', body:
        p('Percobaan lama bisa dilihat dan dipakai lagi tanpa memulihkan semuanya:') +
        pre('git stash list\ngit stash show -p stash@{0}\ngit restore --source=stash@{0} tarif/hitung.ts\ngit stash apply stash@{0}') +
        p('Dua perintah pertama hanya melihat. Yang ketiga mengambil satu berkas dari simpanan, menimpa isi berkas itu di foldermu. Yang keempat mengembalikan semuanya sambil tetap mempertahankan simpanannya, berbeda dari ' + c('pop') + ' yang menghapusnya setelah berhasil diterapkan.',
          'Untuk pencarian bug, perintah ketiga biasanya paling berguna. Kamu bisa menguji satu berkas sendirian, persis seperti yang seharusnya dilakukan sejak awal. Berkas baru yang ikut tersimpan lewat ' + c('-u') + ' tidak bisa diambil dengan cara ketiga ini, jadi pakai ' + c('apply') + ' kalau kamu membutuhkannya.') },
      { id: 'daftar', title: 'Daftar periksa', body:
        checks('Aku sudah kembali ke awal kalau',
          'Simpanannya punya nama yang bisa dipahami minggu depannya lagi.',
          'git status bersih, dan kode commit-nya tercatat.',
          'Aplikasi sudah dibangun dan dinyalakan ulang.',
          'Database, cache, dan pengaturan ikut dikembalikan.',
          'Bugnya muncul tiga kali dan hasilnya tertulis.') +
        p('Bersihkan simpanan lama sesekali dengan ' + c('git stash drop stash@{0}') + ' setelah melihat isinya. Nomornya bergeser setiap kali ada yang ditambah atau dihapus, jadi jalankan ' + c('git stash list') + ' tepat sebelum menghapus.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w22-24-kapan-mulai-dari-nol',
    title: 'Kapan Terakhir Kali Kamu Rela Mulai dari Nol?',
    excerpt: 'Ingat satu pekerjaan berjam-jam yang akhirnya kamu lepas. Dari jawabanmu terlihat apa yang membuatmu menahan, dan kapan sebaiknya kamu berhenti lebih awal.',
    tags: ['Refleksi', 'Kebiasaan kerja'],
    lead: 'Rajutan yang salah hitung di baris ketiga akan tetap miring di baris keenam puluh. Setiap perajut pernah menarik benangnya, dan setiap perajut ingat rasanya.',
    sections: [
      { id: 'cerita', title: 'Pilih satu pekerjaan yang kamu lepas', body:
        p('Tidak harus kode. Boleh presentasi yang disusun ulang semalam sebelum tampil, denah kamar yang digambar tiga kali, atau esai yang dihapus sampai tersisa judulnya. Yang penting, kamu sudah mengerjakannya berjam-jam lalu memilih mulai lagi.',
          'Kalau tidak ada yang terlintas, itu juga bahan yang menarik. Mungkin kamu memang selalu memulai dengan baik. Mungkin juga kamu belum pernah mengizinkan dirimu berhenti.') },
      { id: 'rela', title: 'Apa yang akhirnya membuatmu rela?', body:
        table(['Pemicunya', 'Yang mungkin ditunjukkannya'],
          ['Kelelahan', 'Kamu melepas karena habis tenaga. Keputusannya benar, waktunya terlambat'],
          ['Tenggat', 'Batas dari luar bekerja lebih baik daripada batas buatanmu'],
          ['Saran orang lain', 'Mata luar melihat lebih cepat. Undang lebih awal'],
          ['Tidak bisa menjelaskan isinya', 'Penanda yang bagus. Pakai lagi dengan sengaja'],
          ['Terhapus tanpa sengaja', 'Ingat apakah versi keduanya lebih baik']) +
        p('Baris terakhir sering mengundang senyum. Banyak orang pernah kehilangan tulisan karena listrik padam, menulis ulang sambil menggerutu, lalu mendapati versi barunya lebih pendek dan lebih jelas. Yang hilang hanya hurufnya. Pemahamannya tetap tinggal.') },
      { id: 'lama', title: 'Berapa jam antara tahu dan melakukannya?', body:
        p('Biasanya ada jeda antara saat kamu tahu harus mengulang dan saat kamu benar-benar mengulang. Perkirakan jeda itu.') +
        story('Jeda yang bisa diukur', 'Isi dengan jammu sendiri. Bagian tengahnya adalah yang bisa dihemat.',
          { at: 'Tahu', title: '“Ini sudah kacau.”', text: 'Biasanya terlintas sebentar, lalu ditutup dengan satu percobaan lagi.' },
          { at: 'Jeda', title: 'Menambal, merapikan, berharap', text: 'Tidak ada pengetahuan baru yang masuk di sini.', mood: 'down' },
          { at: 'Lepas', title: 'Mulai dari awal', text: 'Sering kali disertai rasa lega yang mengejutkan.', mood: 'up' }) +
        ul(b('Jeda beberapa menit:') + ' kamu cukup luwes. Pastikan kamu juga mencatat sebelum melepas.',
          b('Jeda beberapa jam:') + ' ini umum. Kamu butuh pemicu yang lebih awal daripada kelelahan.',
          b('Jeda berhari-hari:') + ' mungkin ada orang lain yang kamu khawatirkan pendapatnya. Pikirkan siapa.') },
      { id: 'sesudah', title: 'Apa yang terjadi setelah mengulang?', body:
        p('Ingat berapa lama versi kedua selesai. Banyak orang mendapati putaran kedua lebih cepat, karena jalan yang buntu sudah dikenali. Kalau pengalamanmu juga begitu, kamu punya bukti pribadi untuk dipakai saat ragu nanti.',
          'Kalau ternyata versi kedua sama lamanya, atau berakhir di kekacauan yang serupa, jangan buru-buru menyimpulkan bahwa mengulang itu percuma. Tanyakan apa yang kamu bawa dari putaran pertama. Mengulang tanpa membawa catatan hanya memutar hari yang sama dua kali.') },
      { id: 'benar', title: 'Kapan keputusan itu terasa benar?', body:
        p('Saat itu juga, atau baru belakangan? Untuk sebagian orang, tombolnya ditekan dengan berat hati dan rasa benarnya baru datang keesokan hari. Kalau kamu termasuk golongan ini, jangan menunggu merasa yakin. Perasaan yakin memang datang terlambat untukmu.') +
        cycle('Putaran melepas yang sehat', 'Langkah kedua membedakan mengulang dengan bekal dari sekadar mengulang.', 'Mulai lagi',
          ['Berhenti', 'saat tidak bisa lagi menjelaskan isinya.'], ['Tulis', 'apa yang sudah kamu ketahui, tiga kalimat.'], ['Simpan', 'yang lama di tempat terpisah.'], ['Ulangi', 'dari keadaan yang kamu kenal.']) },
      { id: 'pemicu', title: 'Tentukan pemicumu sebelum butuh', body:
        p('Keputusan berhenti paling sulit dibuat ketika kamu sedang tenggelam. Buatlah sekarang, saat kepalamu dingin. Pilih satu kalimat yang terasa cocok:') +
        ol('“Kalau ada satu perubahan yang tidak ingat alasannya, aku kembali ke awal.”',
          '“Kalau sudah dua jam tanpa satu fakta baru, aku kembali ke awal.”',
          '“Kalau muncul gejala yang tadi pagi tidak ada, aku kembali ke awal.”') +
        p('Tulis pilihanmu di tempat yang terlihat dari kursi kerja. Angka dua jam itu hanya contoh, sesuaikan dengan jenis pekerjaanmu. Yang membuatnya berguna adalah sifatnya yang bisa diperiksa: kamu tinggal menjawab ya atau tidak, tanpa menimbang perasaan.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Lihat pekerjaan yang sedang terbuka di layarmu sekarang. Adakah satu bagian yang kamu pertahankan hanya karena sudah lama dikerjakan? Tulis tiga kalimat tentang apa yang kamu pelajari darinya, pindahkan ke samping, lalu lanjutkan tanpanya selama satu hari.',
          'Besok, tanyakan apakah kamu mencarinya. Kalau ya, ambil kembali dengan tenang. Kalau tidak, kamu baru saja berlatih melepas dengan harga yang sangat murah, dan pada bug besar berikutnya jarimu akan sedikit lebih ringan.') },
    ],
  },
];
