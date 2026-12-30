import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, fig, node, arr, row, pair, halve, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w29-19-tes-pertama-untuk-kode-lama',
    title: 'Tes Pertama untuk Kode Lama: Catat Dulu Apa Adanya',
    excerpt: 'Untuk kode yang tidak dipahami siapa pun, tes pertama tidak menyatakan yang benar. Ia mencatat yang terjadi sekarang, termasuk yang tampak ganjil.',
    tags: ['Pengujian', 'Kode lama'],
    lead: 'Kamu tidak tahu apa yang seharusnya dilakukan fungsi itu. Kabar baiknya, kamu tidak perlu tahu untuk menulis tes pertamanya. Fungsinya sendiri yang akan memberi tahu.',
    sections: [
      { id: 'balik', title: 'Membalik cara menulis tes', body:
        p('Biasanya tes ditulis dari sebuah keinginan. Kamu tahu hasil yang benar, menuliskannya, lalu memeriksa apakah kode memenuhinya. Untuk kode lama, cara ini mentok di langkah pertama. Dokumennya tidak ada, penulisnya sudah pergi, dan aturan yang benar mungkin hanya hidup di dalam kodenya sendiri.',
          'Jadi arahnya dibalik. Jalankan kode dengan masukan tertentu, lihat hasilnya, lalu jadikan hasil itu sebagai harapan. Dalam bahasa Inggris jenis ini disebut ' + b('characterization test') + ', tes yang menggambarkan watak kode sebagaimana adanya.') +
        vs('Dua macam tes', 'Tes untuk kode baru', 'Tes untuk kode lama',
          ['Mulai dari aturan', 'Mulai dari hasil yang ada'],
          ['Gagal berarti kode salah', 'Gagal berarti kelakuan bergeser'],
          ['Hasil aneh diperbaiki', 'Hasil aneh dicatat dulu'],
          ['Menjawab “sudah benar?”', 'Menjawab “masih sama?”']) },
      { id: 'contoh', title: 'Contoh: denda perpustakaan', body:
        p('Sebuah perpustakaan punya fungsi ' + c('hitungDenda(hariTelat)') + '. Tidak ada yang tahu persis aturannya. Kamu memanggilnya dengan beberapa angka dan menuliskan jawabannya:') +
        pre('test("denda, kelakuan saat ini", () => {\n  expect(hitungDenda(0)).toBe(0);\n  expect(hitungDenda(1)).toBe(1000);\n  expect(hitungDenda(7)).toBe(7000);\n  expect(hitungDenda(30)).toBe(25000); // ada batas atas?\n  expect(hitungDenda(-1)).toBe(-1000); // aneh, dicatat dulu\n});') +
        p('Lima baris itu sudah mengajarkan dua hal yang tidak tertulis di mana pun. Denda tampaknya berhenti di 25.000. Dan kalau buku dikembalikan sehari lebih awal dengan perhitungan tertentu, perpustakaan berutang seribu kepada anggota.',
          'Yang kedua hampir pasti tidak diniatkan. Mungkin tidak pernah terjadi karena layarnya mencegah angka negatif. Mungkin terjadi dan tidak ada yang sadar. Kamu belum tahu, jadi kamu menulisnya persis begitu dan memberi tanda.') },
      { id: 'aneh', title: 'Mengapa yang aneh tidak langsung dibetulkan', body:
        p('Karena kamu belum tahu siapa yang bergantung padanya. Program laporan mungkin sudah menambal angka negatif itu di ujung lain. Kalau kamu membetulkan satu sisi, sisi satunya menjadi salah, dan kamu telah mengubah dua hal dalam keadaan paling buta.',
          'Ada alasan kedua yang lebih praktis. Pada tahap ini tujuanmu membangun alat ukur. Kalau alatnya kamu setel sambil mengukur, kamu tidak akan bisa membedakan pergeseran yang kamu sengaja dan yang tidak.') +
        fig('Dua pekerjaan, dua waktu', 'Kotak yang disorot adalah batasnya. Jangan diseberangi pada hari yang sama.',
          row(node('Catat', 'Semua hasil apa adanya'), arr(), node('Semua tes lolos', 'Kelakuan sekarang terkunci', true), arr(), node('Tanya', 'Yang aneh ini disengaja?'), arr(), node('Betulkan', 'Tes diubah dengan sadar'))) },
      { id: 'cukup', title: 'Berapa banyak yang cukup', body:
        p('Kamu tidak perlu mencakup semuanya. Pilih masukan yang mewakili cara kode dipakai dan titik-titik tempat kelakuannya mungkin berbelok.') +
        ul('Satu atau dua masukan biasa, yang paling sering terjadi setiap hari.',
          'Setiap cabang ' + c('if') + ' yang kamu lihat, minimal satu masukan yang masuk ke sana.',
          'Tepat di batas: hari ke-25 dan ke-26 kalau dendanya berhenti di 25.000.',
          'Satu masukan yang seharusnya tidak mungkin, untuk melihat bagaimana kode menyambutnya.') +
        p('Kalau ragu apakah tesnya cukup peka, coba rusak kodenya sebentar di komputermu. Ganti angka batasnya dan jalankan. Kalau tidak ada yang memerah, ada kelakuan yang belum tertangkap. Kembalikan lagi setelah itu.') },
      { id: 'rasa', title: 'Yang berubah setelah tesnya ada', body:
        p('Kodenya masih sama jeleknya. Tidak ada satu pun pengguna yang merasakan perbedaan. Tetapi untuk pertama kalinya ada sesuatu selain manusia yang akan memberi tahu ketika kelakuan fungsi itu bergeser, dalam hitungan detik, tanpa menunggu petugas perpustakaan menelepon.',
          'Perubahan berikutnya pun punya bentuk yang jelas. Kamu mengubah satu hal, menjalankan tes, dan melihat apakah yang berubah hanya hal yang memang kamu maksud.') },
      { id: 'batas', title: 'Batas tes semacam ini', body:
        p('Tes yang mencatat keadaan bisa mengunci kesalahan kalau orang lupa sifatnya. Karena itu beri nama yang jujur, misalnya “kelakuan saat ini”, dan tandai hasil yang mencurigakan. Tanpa keterangan, orang berikutnya akan mengira denda minus seribu adalah aturan resmi.',
          'Cara ini juga kurang cocok untuk kode yang hasilnya berubah tiap kali dijalankan, misalnya karena memakai angka acak atau jam sekarang. Sumber perubahannya harus bisa dikendalikan dulu. Dan untuk fungsi yang akan dibuang utuh, mencatat kelakuannya hanya berguna kalau penggantinya wajib berlaku sama.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w29-20-tes-keenam-yang-tidak-masuk-akal',
    title: 'Lima Tes Berjalan Mulus, Tes Keenam Tidak Masuk Akal',
    excerpt: 'Hasil ganjil saat mencatat kelakuan kode lama adalah temuan, sekaligus godaan. Begini mengisi sepuluh menit pertama tanpa merusak buktinya.',
    tags: ['Pengujian', 'Zona waktu'],
    lead: 'Kamu mulai percaya diri. Lima kali menebak, lima kali benar. Lalu hasil keenam muncul, dan kamu membacanya dua kali karena tanggalnya salah satu hari.',
    sections: [
      { id: 'momen', title: 'Saat tebakanmu meleset', body:
        p('Kamu sedang mencatat kelakuan modul absensi sebuah pabrik garmen. Karyawan menempelkan kartu, sistem mencatat harinya. Pukul 08.00, tercatat hari ini. Pukul 13.00 dan pukul 17.00, sama. Semuanya sesuai dugaan, sampai kamu mencoba sif pagi:') +
        pre('hariAbsen("2025-03-10 07:10 WIB")  // 2025-03-10\nhariAbsen("2025-03-10 06:50 WIB")  // 2025-03-09  ???') +
        p('Orang yang datang pukul 06.50 tercatat hadir kemarin. Hanya selisih dua puluh menit, dan harinya mundur satu.',
          'Reaksi pertama biasanya mencurigai tesmu sendiri. Mungkin salah ketik. Kamu menjalankannya lagi. Tetap kemarin. Di sinilah sepuluh menit berikutnya menjadi penting.') },
      { id: 'terjadi', title: 'Yang sedang kamu lihat', body:
        p('Tujuh pagi adalah petunjuknya. Waktu Indonesia Barat tujuh jam lebih awal daripada UTC. Kalau server memakai UTC dan kode mengambil tanggal dari jam server, hari baru dimulai saat di Jakarta sudah pukul tujuh pagi.') +
        fig('Satu saat, dua tanggal', 'Jam 06.50 di pabrik masih malam kemarin menurut server.',
          row(pair(node('Pabrik (WIB)', '10 Maret, 06.50'), node('Server (UTC)', '9 Maret, 23.50', true)), arr('20 menit'), pair(node('Pabrik (WIB)', '10 Maret, 07.10'), node('Server (UTC)', '10 Maret, 00.10')))) +
        p('Mungkin selama ini tidak ada yang tahu karena sif paling pagi mulai pukul delapan. Kode itu salah setiap hari dan tidak pernah merugikan siapa pun, sampai ada sif yang mulai lebih awal. Kesalahan yang tertidur seperti ini hampir mustahil ditemukan dari laporan pengguna.') },
      { id: 'tanda', title: 'Tiga dorongan yang akan datang', body:
        ul(`${b('Membetulkannya sekarang juga.')} Perbaikannya terlihat mudah, dan itu yang berbahaya. Kamu belum tahu apakah laporan gaji sudah menyesuaikan diri dengan pergeseran ini.`,
          `${b('Menghapus tesnya.')} “Kasus ini tidak akan terjadi.” Kalau begitu, mencatatnya juga tidak merugikan.`,
          `${b('Menulis hasil yang seharusnya.')} Kamu mengetik tanggal 10 supaya tesnya masuk akal, lalu tesnya merah terus. Sekarang ada tes gagal yang harus dijelaskan kepada semua orang.`) +
        p('Ketiganya terjadi karena hasil ganjil terasa seperti kesalahan yang harus segera dibersihkan. Untuk sementara, perlakukan ia sebagai fakta.') },
      { id: 'sepuluh', title: 'Isi sepuluh menit pertama', body:
        story('Setelah hasil yang ganjil', 'Menitnya contoh. Kode asli tetap tidak tersentuh sampai akhir.',
          { at: 'Menit 0–2', title: 'Ulangi', text: 'Masukan sama, hasil sama? Kalau berubah-ubah, itu temuan lain.' },
          { at: 'Menit 2–5', title: 'Cari titik beloknya', text: 'Coba 06.55, 06.59, 07.00. Di mana tepatnya berubah?', tag: 'petunjuk terbaik' },
          { at: 'Menit 5–7', title: 'Periksa dugaan', text: 'Bandingkan jam laptop, jam server, dan zona yang dipakai basis data.' },
          { at: 'Menit 7–9', title: 'Catat apa adanya', text: 'Tulis tesnya sesuai kenyataan, beri komentar.' },
          { at: 'Menit 10', title: 'Buat satu tiket', text: 'Satu contoh, satu dugaan, satu pertanyaan.', mood: 'up' }) +
        p('Langkah kedua sering langsung membuka kedoknya. Perubahan yang terjadi tepat pukul 07.00 jauh lebih bercerita daripada “kadang salah hari”. Angka bulat seperti tujuh, delapan, atau sembilan jam di Indonesia hampir selalu menunjuk ke selisih UTC untuk WIB, WITA, dan WIT.') },
      { id: 'tulis', title: 'Bentuk catatannya', body:
        p('Tes yang kamu simpan sebaiknya bercerita kepada orang yang belum pernah mendengar kejadian ini:') +
        pre('// KELAKUAN SAAT INI, sepertinya tidak diniatkan.\n// Hari dihitung menurut UTC, jadi berganti pukul 07.00 WIB.\n// Belum dibetulkan: menunggu jawaban bagian gaji. Tiket #212.\ntest("absen 06.50 WIB masih masuk hari kemarin", () => {\n  expect(hariAbsen("2025-03-09T23:50:00Z")).toBe("2025-03-09");\n});') +
        p('Tiketnya pun pendek:') +
        quote('“Karyawan yang absen sebelum pukul 07.00 tercatat hadir di hari sebelumnya. Contoh: 10 Maret 06.50 tercatat 9 Maret. Apakah ada sif yang mulai sebelum jam tujuh, dan apakah laporan gaji pernah dikoreksi karena ini?”') +
        p('Pertanyaan itu bisa dijawab bagian gaji tanpa tahu apa itu UTC. Jawaban mereka yang akan menentukan kapan dan bagaimana membetulkannya.') },
      { id: 'lanjut', title: 'Kapan harus berhenti mencatat dan bertindak', body:
        p('Kalau jawabannya “ada sif jam enam, dan bulan ini gajinya sudah salah”, keadaannya berganti. Sekarang ada orang yang dirugikan, jadi perbaikan naik ke urutan pertama. Tes yang baru kamu tulis tetap berguna: ia akan memerah tepat di baris yang kamu sengaja ubah, dan baris lain menjaga sisanya.',
          'Kalau jawabannya “tidak ada”, kamu punya waktu. Lanjutkan ke tes ketujuh. Keganjilan itu sudah tidak bisa bersembunyi lagi, dan itu sudah cukup untuk satu hari.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w29-21-potret-dulu-renovasi-kemudian',
    title: 'Potret Dulu, Renovasi Kemudian',
    excerpt: 'Memotret keadaan dan memperbaikinya adalah dua pekerjaan berbeda. Memisahkannya membuat setiap pergeseran kelihatan, yang disengaja maupun tidak.',
    tags: ['Pengujian', 'Refactoring'],
    lead: 'Tukang yang baik memotret dinding sebelum membongkarnya: letak pipa, retak lama, saklar yang miring. Foto itu dibuat supaya nanti bisa dibandingkan, tanpa maksud memuji dindingnya.',
    sections: [
      { id: 'prinsip', title: 'Kamu butuh titik pembanding', body:
        p('Setelah renovasi, pemilik rumah menunjuk satu retakan di sudut dan bertanya, “Ini dari dulu atau baru?” Tanpa foto, tidak ada yang bisa menjawab. Tukangnya yakin itu lama. Pemilik rumah yakin itu baru. Keduanya jujur.',
          `Dengan kode, percakapan yang sama terjadi setelah setiap perubahan besar. ${b('Potret memberi jawaban yang tidak bergantung pada ingatan siapa pun.')} Karena itu tes pertama untuk kode lama cukup merekam: diberi ini, hasilnya itu. Pertanyaan apakah hasil itu ideal disimpan untuk nanti.`) },
      { id: 'dua', title: 'Dua topi yang jangan dipakai bersamaan', body:
        p('Memotret dan memperbaiki membutuhkan sikap yang berlawanan. Saat memotret, kamu menerima semuanya. Saat memperbaiki, kamu menolak sebagian. Kalau dilakukan bersamaan, kamu akan memotret keadaan yang sudah separuh diubah, dan fotonya tidak bisa dipakai sebagai pembanding.') +
        table(['', 'Memotret', 'Memperbaiki'],
          ['Pertanyaan', 'Apa yang terjadi?', 'Apa yang seharusnya terjadi?'],
          ['Hasil aneh', 'Direkam dan ditandai', 'Diputuskan bersama yang berkepentingan'],
          ['Tes merah berarti', 'Aku salah mencatat', 'Ada yang berubah, lihat apakah disengaja'],
          ['Butuh izin?', 'Tidak, kelakuan tetap', 'Ya, hasilnya berubah']) +
        p('Baris terakhir punya keuntungan praktis. Karena memotret tidak mengubah apa pun bagi pengguna, kamu bisa memulainya kapan saja, tanpa menunggu persetujuan atau jendela rilis.') },
      { id: 'contoh', title: 'Contoh: aturan kupon', body:
        p('Sebuah toko buku punya fungsi kupon. Kamu memotret beberapa keadaan: kupon 20 persen untuk belanja 100.000 menghasilkan 80.000. Dua kupon sekaligus menghasilkan 64.000, jadi potongan dihitung bertumpuk. Kupon 100 persen menghasilkan 1.000, dan itu mengejutkanmu.',
          'Lalu kamu merapikan fungsinya, memecah perhitungan menjadi beberapa bagian yang bernama jelas. Tes dijalankan. Semua cocok kecuali satu: kupon 100 persen sekarang menghasilkan nol.') +
        story('Percakapan yang dimungkinkan potret', 'Tanpa potret, pergeseran ini baru diketahui dari transaksi yang gagal.',
          { at: 'Sebelum', title: 'Hasil 1.000', text: 'Tercatat sebagai aneh, belum ada penjelasan.' },
          { at: 'Sesudah', title: 'Hasil 0', text: 'Tes memerah dalam beberapa detik.', mood: 'down' },
          { at: 'Ditanya', title: 'Ternyata sengaja', text: 'Penyedia pembayaran menolak tagihan nol rupiah.', tag: 'aturan lama ketemu' },
          { at: 'Dikembalikan', title: 'Hasil 1.000 lagi', text: 'Kali ini dengan nama dan alasan di kodenya.', mood: 'up' }) +
        p('Keanehan itu ternyata pengetahuan yang menyamar. Seandainya kamu “membetulkan” angka seribu saat pertama melihatnya, kamu telah menghapus satu-satunya tempat aturan tersebut tertulis.') },
      { id: 'mengapa', title: 'Mengapa ini menenangkan', body:
        p('Mengubah kode tanpa potret memaksa kepalamu menyimpan semuanya: apa yang dulu terjadi, apa yang sudah kamu ubah, apa yang mungkin terpengaruh. Beban itulah yang sering terasa sebagai takut. Potret memindahkan sebagian beban ke mesin, dan kepalamu bisa dipakai untuk memikirkan bentuk yang lebih baik.',
          'Ia juga mengubah nada diskusi. Tanpa pembanding, peninjau bertanya “kamu yakin ini tidak mengubah apa-apa?” dan kamu hanya bisa menjawab yakin. Dengan potret, kalian berdua melihat daftar yang sama dan membahas baris yang memang berubah.') },
      { id: 'lain', title: 'Dari luar dunia kode', body:
        p('Dokter mencatat tekanan darah sebelum memberi obat. Montir mencatat angka di odometer dan bunyi mesin sebelum membongkar. Penyewa rumah memotret setiap ruangan di hari pertama, terutama noda yang sudah ada. Tak seorang pun dari mereka berpendapat bahwa keadaan awal itu baik. Mereka hanya tahu bahwa perbandingan butuh dua titik.') },
      { id: 'patah', title: 'Kapan potret menyesatkan', body:
        ul(`${b('Fotonya terlalu lebar.')} Merekam seluruh halaman, sampai tanggal cetak dan urutan yang acak, membuat tes merah setiap hari. Orang lalu terbiasa mengabaikannya. Rekam bagian yang berarti.`,
          `${b('Fotonya dipajang terlalu lama.')} Setelah aturan yang benar diketahui, ganti catatan “kelakuan saat ini” dengan tes yang menyebut aturannya. Potret adalah tahap, dan boleh pensiun.`,
          `${b('Fotonya diperbarui tanpa dilihat.')} Banyak alat menyediakan perintah untuk menerima semua hasil baru sekaligus. Kalau dipakai sebagai refleks, kamu sedang memotret ulang retakan baru dan menyebutnya lama.`) +
        p('Dan kalau ada pengguna yang sedang dirugikan, jangan berlama-lama memotret. Hentikan kerugiannya, rekam sebisanya, lalu kembali dengan lebih tenang. Urutan ini untuk renovasi terencana. Saat atap bocor, orang mencari ember lebih dulu.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w29-22-harus-dirapikan-dulu-supaya-bisa-dites',
    title: 'Mitos: Kode Lama Harus Dirapikan Dulu Supaya Bisa Dites',
    excerpt: 'Urutan itu menyuruhmu membongkar tanpa pengaman. Hampir selalu ada cara mengetes dari luar dulu, sekasar apa pun, sebelum isinya disentuh.',
    tags: ['Pengujian', 'Refactoring'],
    lead: '“Kodenya terlalu kusut untuk dites. Kita rapikan dulu, baru dibuatkan tes.” Kalimat ini terdengar disiplin. Coba baca ulang bagian tengahnya: merapikan kode kusut, tanpa tes.',
    sections: [
      { id: 'terasa', title: 'Mengapa urutannya terasa wajar', body:
        p('Orang yang mengatakan ini biasanya baru saja mencoba. Ia membuka modul tagihan sebuah klinik gigi, berniat menulis tes kecil, dan mendapati satu fungsi yang membaca basis data, melihat jam, menghitung, mencetak, dan mengirim email sekaligus. Tidak ada bagian yang bisa dipanggil sendiri.',
          'Contoh tes yang kita pelajari juga ikut membentuk kesan itu. Contohnya selalu fungsi mungil yang rapi: dua angka masuk, satu keluar. Dibandingkan dengan itu, kode kusut tampak tidak memenuhi syarat untuk diuji. Padahal yang tidak cocok hanya jenis tesnya.') },
      { id: 'lingkaran', title: 'Lingkaran yang tidak punya pintu', body:
        p('Kalau dipegang teguh, mitos ini menciptakan jalan buntu. Kamu tidak bisa mengetes karena belum rapi. Kamu tidak berani merapikan karena belum ada tes. Setiap orang yang datang mengulang penalaran yang sama, lalu pergi.',
          'Yang nekat pun membayar. Merapikan kode kusut berarti memindahkan potongan yang saling bergantung dengan cara yang tidak kelihatan. Tanpa pembanding, kamu mengandalkan mata dan ingatan. Kesalahannya sering tampil bukan sebagai kerusakan besar, melainkan tagihan yang selisih sedikit pada pasien yang punya dua jenis asuransi.') },
      { id: 'luar', title: 'Masuk dari luar', body:
        p(`Pegangan yang lebih berguna: ${b('kalau bagian dalamnya tidak bisa dites, tes bagian luarnya.')} Semua kode punya tepi tempat sesuatu masuk dan sesuatu keluar. Cari tepi terdekat yang bisa kamu jangkau.`) +
        halve('Mengecilkan jarak ke bagian yang ingin diubah', 'Angka hanya contoh jumlah baris yang ikut terjaga. Mulai dari luar, lalu masuk setelah aman.',
          [800, 'Satu halaman tagihan utuh: buka, simpan hasilnya'],
          [300, 'Satu permintaan ke server: kirim data, catat jawabannya'],
          [80, 'Satu fungsi besar, dengan jam sebagai masukan'],
          [15, 'Satu fungsi kecil yang baru dipisahkan']) +
        p('Untuk klinik gigi tadi, tes paling kasar bisa berupa ini: siapkan basis data contoh dengan tiga pasien, buka halaman tagihannya, simpan teksnya ke berkas. Setelah setiap perubahan, buat lagi dan bandingkan. Lambat, jelek, dan langsung berguna.',
          'Tes kasar punya kelemahan. Saat merah, ia hanya memberi tahu bahwa ada yang berubah, tanpa menunjuk tempatnya. Untuk tahap awal itu sudah cukup, karena kamu tahu baris mana yang baru saja kamu ubah.') },
      { id: 'sedikit', title: 'Ketika memang harus mengubah sedikit', body:
        p('Kadang kodenya benar-benar tidak bisa dipanggil tanpa sentuhan. Penyebab yang paling umum adalah jam: fungsinya melihat waktu sekarang, sehingga hasilnya berbeda setiap hari. Di sini perubahan kecil dibolehkan, asal kecilnya sungguh-sungguh.') +
        pre('// sebelum\nfunction jatuhTempo(t) { const kini = new Date(); /* ... */ }\n\n// sesudah: pemanggil lama tidak perlu berubah\nfunction jatuhTempo(t, kini = new Date()) { /* ... */ }') +
        p('Satu masukan ditambahkan dengan nilai bawaan yang sama seperti dulu. Semua pemanggil lama tetap berjalan, dan tesmu kini bisa mengirim tanggal berapa pun. Isi fungsinya tidak disentuh.') +
        table(['Penghalang', 'Sentuhan terkecil'],
          ['Melihat jam sekarang', 'Terima waktu sebagai masukan'],
          ['Mengirim email langsung', 'Terima fungsi pengirim sebagai masukan'],
          ['Membaca basis data', 'Pakai basis data contoh yang selalu sama'],
          ['Memakai angka acak', 'Terima penghasil angkanya sebagai masukan']) +
        p('Aturannya: satu sentuhan, satu alasan, dan peninjau bisa memeriksanya dengan mata dalam satu menit. Kalau sambil lewat kamu ingin mengganti nama variabel, tahan. Itu boleh dilakukan sepuluh menit lagi, setelah tesnya jalan.') },
      { id: 'urutan', title: 'Urutan pengganti', body:
        ol('Cari tepi terluar yang bisa dijalankan dengan masukan tetap.',
          'Rekam hasilnya sebagai pembanding, sekasar apa pun.',
          'Buat sentuhan terkecil agar bagian yang lebih dalam bisa dipanggil.',
          'Tulis tes yang lebih kecil dan lebih cepat di sana.',
          'Baru rapikan, sambil menjalankan keduanya.') +
        p('Merapikan tetap ada di daftar. Hanya tempatnya yang pindah ke belakang, setelah ada yang menjagamu.') },
      { id: 'benar', title: 'Saat mitos ini ada benarnya', body:
        p('Kode yang rapi memang lebih mudah dites, dan sering kali kesulitan mengetes adalah kritik yang tepat terhadap rancangannya. Jadi pengamatan di balik mitos itu benar. Yang keliru hanya kesimpulan soal urutan.',
          'Ada pula alat yang bisa merapikan dengan aman tanpa tes, misalnya fitur ganti nama di editor yang memahami bahasa pemrogramannya. Untuk perubahan mekanis semacam itu, silakan duluan. Tetap jalankan programnya sekali setelahnya, karena editor tidak selalu tahu nama yang dipanggil lewat teks.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w29-23-menulis-tes-potret-langkah-demi-langkah',
    title: 'Menulis Tes Potret, Mulai dari Harapan yang Sengaja Salah',
    excerpt: 'Tulis harapan yang mustahil, biarkan pesan gagalnya memberi tahu hasil sebenarnya, lalu salin. Contoh lengkap dengan tagihan air perumahan.',
    tags: ['Pengujian', 'JavaScript'],
    lead: 'Trik ini terasa curang saat pertama dicoba. Kamu sengaja menulis jawaban salah, lalu membaca kunci jawabannya dari pesan kesalahan. Untuk kode lama, itu cara kerja yang sah.',
    sections: [
      { id: 'bahan', title: 'Bahan latihannya', body:
        p('Pengelola sebuah perumahan menagih air dengan fungsi ini. Sudah lama jalan dan tidak ada yang tahu asal angka-angkanya:') +
        pre('function tagihanAir(meter) {\n  let t = 15000;\n  if (meter > 10) t += (meter - 10) * 3000;\n  if (meter > 30) t += (meter - 30) * 1500;\n  return Math.round(t / 500) * 500;\n}') +
        p('Kamu bisa menghitung hasilnya dengan tangan karena contohnya pendek. Pura-puralah tidak bisa. Pada fungsi dua ratus baris, kamu memang tidak akan bisa.') },
      { id: 'satu', title: 'Langkah 1–4: satu masukan biasa', body:
        p('Pilih pemakaian yang umum, misalnya 18 meter kubik. Tulis harapan yang jelas salah:') +
        pre('test("tagihan air, kelakuan saat ini", () => {\n  expect(tagihanAir(18)).toBe("???");\n});') +
        p('Jalankan. Pesan gagalnya kira-kira begini:') +
        pre('Expected: "???"\nReceived: 39000') +
        p(`Salin angka di ${c('Received')} menjadi harapan, lalu jalankan lagi sampai hijau. Selesai satu.`,
          'Mengapa tidak langsung menebak? Karena tebakanmu membawa pendapat. Kalau kamu menebak 40.000 lalu melihat 39.000, muncul dorongan memeriksa siapa yang benar. Tanda tanya tidak punya pendapat, jadi kamu menyalin tanpa berdebat. Ada bonus lain: kamu melihat tesnya gagal lebih dulu, jadi kamu yakin ia sungguh memanggil fungsinya.') },
      { id: 'lima', title: 'Langkah 5: jelajahi pinggirannya', body:
        p('Sekarang ulangi cara yang sama untuk masukan di tepi. Baca kodenya sebentar untuk mencari angka pembanding, di sini 10 dan 30, lalu uji tepat di angka itu dan sedikit di atasnya.') +
        table(['Masukan', 'Alasan dipilih', 'Hasil'],
          ['0', 'Rumah kosong', '15000'],
          ['10', 'Tepat di batas pertama', '15000'],
          ['11', 'Baru lewat batas', '18000'],
          ['30', 'Tepat di batas kedua', '75000'],
          ['31', 'Baru lewat batas kedua', '79500'],
          ['10.1', 'Meteran digital berkoma', '15500'],
          ['-5', 'Salah catat', '15000'],
          ['kosong (belum ada angka)', 'Belum dicatat petugas', '15000']) +
        p('Baris terakhir pantas mendapat perhatian. Rumah yang meterannya belum dicatat ditagih biaya dasar, persis seperti rumah kosong. Mungkin itu kebijakan, mungkin kebetulan karena perbandingan dengan nilai kosong selalu menghasilkan salah.') },
      { id: 'tandai', title: 'Tandai yang aneh, jangan dibetulkan', body:
        p('Tuliskan semuanya dalam satu tes berbentuk tabel, dan pisahkan yang mencurigakan:') +
        pre('test.each([\n  [0, 15000], [10, 15000], [11, 18000],\n  [18, 39000], [30, 75000], [31, 79500],\n  [10.1, 15500],\n])("%s meter -> %s", (m, rp) => {\n  expect(tagihanAir(m)).toBe(rp);\n});\n\n// ANEH: meteran kosong ditagih seperti rumah kosong.\n// Tanya pengelola sebelum diubah.\ntest("meteran belum dicatat, kelakuan saat ini", () => {\n  expect(tagihanAir(undefined)).toBe(15000);\n});') +
        p('Memisahkan yang aneh memudahkan percakapan nanti. Ketika pengelola menjawab, “Seharusnya jangan ditagih dulu,” kamu tahu persis satu tes mana yang boleh berubah.') +
        anatomy('Nama tes yang bercerita', 'Orang yang melihat tes ini merah harus tahu apa yang terjadi tanpa membuka isinya.',
          ['meteran belum dicatat,', 'Keadaan yang diuji, dengan bahasa pengguna.'],
          ['kelakuan saat ini', 'Pengakuan bahwa ini rekaman, belum tentu aturan.']) },
      { id: 'macet', title: 'Kalau macet di tengah jalan', body:
        ul(`${b('Hasilnya berubah setiap dijalankan.')} Cari jam, angka acak, atau urutan data yang tidak ditentukan. Kendalikan itu dulu.`,
          `${b('Hasilnya objek yang sangat besar.')} Rekam bagian yang berarti saja, atau pakai fitur snapshot dan baca isinya sekali sampai habis sebelum disimpan.`,
          `${b('Fungsinya tidak mengembalikan apa-apa.')} Lihat apa yang ditinggalkannya: baris di basis data, berkas, atau pesan yang dikirim. Itulah hasil yang perlu dicatat.`,
          `${b('Fungsinya mengirim sesuatu ke dunia nyata.')} Berhenti. Pastikan pengirimnya diganti dengan tiruan sebelum tes dijalankan, supaya tidak ada warga yang menerima tagihan percobaan.`) },
      { id: 'cek', title: 'Sebelum disimpan', body:
        checks('Tes potret yang layak ditinggalkan',
          'Setiap harapan disalin dari hasil nyata.',
          'Ada masukan tepat di setiap batas yang terlihat di kode.',
          'Hasil yang mencurigakan dipisah dan diberi komentar.',
          'Aku sudah mencoba merusak satu angka di fungsi, dan tesnya memerah.',
          'Kode aslinya sudah kembali seperti semula.',
          'Tes ini ikut berjalan otomatis pada setiap perubahan.') +
        p('Butir keempat paling sering dilewati. Ganti 3000 menjadi 3001 sebentar. Kalau tesnya tetap hijau, mungkin pembulatan menyembunyikan perbedaannya, dan kamu tahu harus menambah masukan yang lebih besar.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w29-24-pernah-dikerjai-zona-waktu',
    title: 'Pernah Dikerjai Zona Waktu? Kenali Gejalanya',
    excerpt: 'Laporan yang harinya bergeser, pengingat yang datang dini hari, ulang tahun yang maju sehari. Baca ulang satu kejadian dan temukan pelajarannya.',
    tags: ['Zona waktu', 'Debugging'],
    lead: 'Bug zona waktu jarang memperkenalkan diri dengan nama aslinya. Ia datang menyamar sebagai laporan yang “kadang salah”, dan sering kali hanya terjadi pada orang yang bangun terlalu pagi.',
    sections: [
      { id: 'gejala', title: 'Mulai dari gejalanya', body:
        p('Ingat satu kejadian ketika tanggal atau jam di aplikasimu tidak cocok dengan kenyataan. Jangan dulu mengingat penyebabnya. Tulis apa yang dilihat orang pertama yang menyadarinya, dengan kata-katanya sendiri kalau masih ingat.') +
        table(['Yang dilihat orang', 'Yang sering terjadi di belakang'],
          ['Penjualan dini hari masuk laporan kemarin', 'Hari dipotong menurut UTC'],
          ['Pengingat minum obat berbunyi pukul 02.00', 'Jam 19.00 UTC dikirim tanpa diubah'],
          ['Tanggal lahir maju atau mundur sehari', 'Tanggal polos disimpan sebagai saat tertentu'],
          ['Jadwal rapat di Makassar meleset sejam', 'Zona server dianggap zona pengguna'],
          ['Nomor urut tidak kembali ke satu tepat waktu', 'Hari baru mengikuti jam server']) +
        p('Kalau kamu tidak punya kejadian sendiri, pilih satu baris dan bayangkan di aplikasimu. Pertanyaan berikutnya tetap bisa dijawab.') },
      { id: 'tanya', title: 'Lima pertanyaan', body:
        ol('Siapa yang pertama melihatnya, dan sudah berapa lama itu terjadi sebelum dilaporkan?',
          'Berapa lama jarak antara gejala dan dugaan bahwa ini soal zona waktu?',
          'Apa yang kamu curigai lebih dulu? Salah input, cache, atau pengguna yang keliru?',
          'Di berapa tempat perbaikannya harus dibuat?',
          'Adakah sesuatu, tes atau catatan, yang akan menangkapnya kalau terulang?') +
        p('Pertanyaan kedua dan ketiga saling menjelaskan. Kecurigaan pertama memperlihatkan peta di kepalamu, dan lama pencarian memperlihatkan seberapa jauh zona waktu dari peta itu.') },
      { id: 'arti', title: 'Membaca jawabannya', body:
        ul(`${b('Lama terjadi sebelum dilaporkan.')} Kesalahannya hidup di jam sepi, saat hanya sedikit orang memakai aplikasi. Untuk sistemmu, tulis jam-jam sepi itu. Di sanalah tes tengah malam dan subuh paling dibutuhkan.`,
          `${b('Yang pertama dituduh adalah pengguna.')} Ini pola yang umum dan layak diperhatikan. Laporan “kadang harinya salah” terdengar seperti salah ketik, padahal kata “kadang” sering berarti “pada jam tertentu”.`,
          `${b('Perbaikannya tersebar di banyak tempat.')} Berarti pertanyaan “sekarang hari apa” dijawab sendiri-sendiri oleh setiap bagian. Satu fungsi bersama akan jauh lebih mudah dijaga.`,
          `${b('Tidak ada yang akan menangkapnya lagi.')} Itu undangan yang jelas. Kejadian yang sudah menghabiskan waktumu pantas meninggalkan satu tes.`) +
        chat('Satu pertanyaan yang memotong pencarian', 'Jam kejadian mengubah laporan kabur menjadi petunjuk.',
          { who: 'Admin', text: 'Laporan kadang salah hari. Tidak selalu.' },
          { who: 'Kamu', text: 'Yang salah itu transaksi jam berapa saja?', me: true },
          { who: 'Admin', text: 'Hmm. Subuh semua. Yang siang aman.' }) },
      { id: 'dua', title: 'Satu pembedaan yang banyak menolong', body:
        p('Banyak kekacauan reda ketika kamu membedakan dua jenis waktu. Yang pertama adalah ' + b('saat kejadian') + ': transaksi ini terjadi pada satu titik waktu yang sama bagi semua orang di dunia. Yang kedua adalah ' + b('tanggal menurut kalender seseorang') + ': tanggal lahir, hari libur, “hari ini” bagi petugas loket.',
          'Saat kejadian aman disimpan dalam UTC dan baru diubah ke waktu setempat ketika ditampilkan. Tanggal kalender lebih baik disimpan sebagai tanggal saja, tanpa jam, karena begitu diberi jam ia bisa bergeser saat diubah zonanya. Dan untuk menghitung “hari ini”, kode harus tahu hari ini di mana. Indonesia sendiri punya tiga zona waktu.') +
        vs('Mempertajam pertanyaan di kode', 'Kabur', 'Jelas',
          ['Tanggal berapa sekarang?', 'Tanggal berapa sekarang di Jayapura?'],
          ['Simpan waktu lahirnya', 'Simpan tanggal lahirnya, tanpa jam'],
          ['Kirim pukul 07.00', 'Kirim pukul 07.00 waktu penerima']) +
        p('Coba lihat kembali kejadianmu. Kemungkinan besar dua jenis itu pernah tertukar di suatu tempat.') },
      { id: 'jadwal', title: 'Kecurigaan yang sehat', body:
        p('Zona waktu tidak perlu dituduh untuk segala hal. Kalau yang salah menitnya, atau kesalahannya merata sepanjang hari, cari penyebab lain. Curigailah zona waktu ketika selisihnya jam bulat, ketika hanya terjadi di sekitar pergantian hari, atau ketika hasil di laptop berbeda dari hasil di server.',
          'Tanda terakhir itu patut diingat. Laptopmu kemungkinan memakai waktu setempat, servermu mungkin UTC. Tes yang hijau di meja kerja dan merah di mesin lain sedang memberimu petunjuk yang murah.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pilih satu fungsi di proyekmu yang memakai tanggal hari ini. Panggil dengan dua waktu: pukul 06.50 dan pukul 07.10 WIB pada hari yang sama. Kalau aplikasimu dipakai di Indonesia Timur, tambahkan pukul 08.50 WIT. Catat hasilnya.',
          'Kalau semua tanggalnya sama dan benar, simpan tesnya dan lupakan. Kalau ada yang berbeda, kamu menemukannya lebih dulu daripada petugas yang membuka loket subuh. Ceritakan temuannya kepada tim dengan gejalanya di depan, karena gejalalah yang akan mereka kenali saat bertemu lagi.') },
    ],
  },
];
