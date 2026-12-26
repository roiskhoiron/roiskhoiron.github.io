import { p, ul, ol, b, quote, table, vs, checks, story, iceberg, fig, row, node, arr, anatomy, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w17-13-bug-yang-bergantung-pada-urutan',
    title: 'Bug yang Hanya Muncul dalam Urutan Tertentu',
    excerpt: 'Setiap langkah benar kalau diuji sendirian, tetapi hasil akhirnya salah. Kenali bug yang bersembunyi di antara langkah dan cara memancingnya keluar.',
    tags: ['Debugging', 'Pengujian'],
    lead: 'Tombolnya berfungsi. Kolomnya berfungsi. Vouchernya berfungsi. Lalu seorang pembeli memakai ketiganya dengan urutan yang tidak pernah kamu bayangkan, dan totalnya kacau.',
    sections: [
      { id: 'kue', title: 'Total kue yang tidak masuk akal', body:
        p('Sebuah toko kue menerima pesanan lewat aplikasi. Pembeli memilih ukuran, menulis ucapan, memasang voucher 20%, lalu membayar. Suatu hari ada kue besar seharga Rp300.000 yang terjual Rp280.000, padahal dengan voucher harganya harus Rp240.000. Pembelinya protes, dan ia benar.',
          'Kamu mengikuti langkah yang ia ceritakan. Pilih kue besar, tulis ucapan, pasang voucher, bayar. Totalnya Rp240.000, tepat. Kamu ganti ucapannya, ganti alamatnya, ganti cara bayarnya. Tetap tepat.',
          'Setiap bagian yang kamu periksa sehat. Kalau semua bagian sehat dan hasilnya sakit, perhatikan sambungannya: apa yang terjadi lebih dulu, dan apa yang menyusul.') },
      { id: 'ingatan', title: 'Layar punya ingatan', body:
        p('Aplikasi jarang memulai dari nol di setiap ketukan. Ia menyimpan hal-hal yang sudah kamu lakukan: ukuran yang dipilih, potongan yang sudah dihitung, alamat yang baru diketik. Ketukan berikutnya bekerja di atas simpanan itu.') +
        fig('Dua urutan, dua total', 'Angka contoh. Potongannya dihitung sekali saat voucher dipasang.',
          row(node('Pilih besar', 'Rp300.000'), arr(), node('Pasang voucher', 'potongan Rp60.000'), arr(), node('Total', 'Rp240.000')),
          row(node('Pilih kecil', 'Rp100.000'), arr(), node('Pasang voucher', 'potongan Rp20.000'), arr(), node('Ganti ke besar', 'Rp280.000', true))) +
        p('Pada baris kedua, aplikasi mengingat potongan Rp20.000 dari kue kecil. Ketika ukurannya diganti, harga dasar ikut berubah, sedangkan potongannya tidak dihitung ulang. Setiap langkah melakukan tugasnya. Yang keliru adalah ingatan lama yang masih dipercaya setelah dunianya berubah.',
          'Pembeli tadi mungkin sempat melihat harga kue kecil dulu. Saat bercerita, ia hanya menyebut kue yang akhirnya ia beli.') },
      { id: 'hitung', title: 'Kenapa kamu tidak bisa mencoba semuanya', body:
        p('Jumlah urutan tumbuh jauh lebih cepat daripada jumlah langkah. Kalau setiap tindakan dilakukan tepat sekali, inilah banyaknya susunan yang mungkin:') +
        table(['Jumlah tindakan', 'Banyak urutan', 'Kalau satu percobaan 1 menit'],
          ['3', '6', '6 menit'],
          ['4', '24', '24 menit'],
          ['5', '120', '2 jam'],
          ['6', '720', '12 jam'],
          ['7', '5.040', '84 jam']) +
        p('Itu pun belum menghitung tindakan yang diulang, dan orang suka sekali berubah pikiran. Sebagian urutan memang mustahil, sebab kamu tidak bisa membayar sebelum memilih kue. Jumlah yang tersisa tetap terlalu banyak untuk dicoba dengan tangan.',
          'Tabel itu juga menjelaskan kenapa satu tindakan yang terlupa sangat mahal. Menambah kartu kelima mengubah 24 kemungkinan menjadi 120, dan bugmu mungkin berada di 96 susunan yang tidak pernah kamu tahu keberadaannya.') },
      { id: 'pilih', title: 'Pilih urutan yang patut dicurigai', body:
        p('Karena tidak bisa mencoba semuanya, kamu perlu selera. Cari pasangan langkah yang saling menyentuh: yang satu menghitung sesuatu, yang lain mengubah bahan hitungannya. Untuk toko kue, voucher dan ukuran adalah pasangan seperti itu. Ucapan dan warna lilin hampir pasti tidak.') +
        ol(b('Tulis apa yang disimpan.') + ' Ukuran, potongan, total, tanggal kirim.',
          b('Tandai siapa yang menghitungnya.') + ' Potongan dihitung saat voucher dipasang.',
          b('Tandai siapa yang bisa mengubah bahannya.') + ' Ukuran, jumlah, dan tambahan topping.',
          b('Balik urutannya.') + ' Hitung dulu, lalu ubah bahannya.') +
        p('Dengan cara ini 120 urutan menyusut menjadi tiga atau empat percobaan yang masing-masing punya alasan. Kalau dugaan pertama meleset, kamu tetap mendapat pengetahuan tentang bagian mana yang menghitung ulang dengan benar.') },
      { id: 'mundur', title: 'Beri tempat untuk langkah mundur', body:
        p('Daftar langkah yang kamu tulis biasanya hanya bergerak maju, dari membuka sampai membayar. Pemakai bergerak seperti orang belanja di pasar: melihat, menawar, pergi, kembali. Mereka mengganti ukuran setelah memasang voucher, menghapus voucher lalu memasangnya lagi, dan menekan kembali dari halaman pembayaran.',
          'Langkah mundur layak mendapat perhatian lebih karena penulis kode juga cenderung memikirkannya belakangan. Kalau kamu menemukan bug urutan, peluang besar ada satu pembatalan atau perubahan pikiran di tengahnya.',
          'Cara termudah mendapatkannya adalah menonton orang yang benar-benar ingin membeli kue. Jangan beri tahu urutannya. Dalam beberapa menit kamu akan melihat jalan memutar yang tidak pernah terlintas saat kamu menulis langkah uji.') },
      { id: 'batas', title: 'Kapan urutan bisa diabaikan', body:
        p('Tidak semua layar menyimpan ingatan. Halaman yang hanya menampilkan jam buka toko tidak peduli kamu datang dari mana. Untuk halaman seperti itu, menyusun urutan hanya membuang sore.',
          'Rancangan yang baik juga bisa membuat urutan tidak lagi penting. Kalau total selalu dihitung ulang dari ukuran dan voucher terakhir, tidak ada potongan lama yang bisa tertinggal, dan 120 susunan memberi jawaban yang sama. Jadi setelah bug seperti ini ketemu, tanyakan dua hal: urutan mana yang salah, dan apakah angka itu memang perlu diingat sejak awal.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w17-14-semua-urutan-sudah-dicoba',
    title: 'Semua Urutan Sudah Dicoba, Bugnya Tetap Diam',
    excerpt: 'Kamu sudah menyusun langkahnya dengan segala cara dan hasilnya benar terus. Mungkin ada satu tindakan yang belum masuk daftar. Cari dalam sepuluh menit.',
    tags: ['Debugging', 'Kebiasaan kerja'],
    lead: 'Empat potongan kertas di meja, dua puluh empat susunan, dan semuanya memberi hasil yang benar. Padahal sejam lalu kamu melihat bugnya dengan mata sendiri.',
    sections: [
      { id: 'buntu', title: 'Buntu yang terasa tidak adil', body:
        p('Kamu sedang menyelidiki aplikasi sewa lapangan futsal. Seorang pengurus klub memesan lapangan untuk Sabtu, dan pemesanannya masuk ke Minggu. Kamu menulis langkahnya di kertas: pilih lapangan, pilih tanggal, pilih jam, konfirmasi. Beberapa susunan mustahil dilakukan, sisanya sudah kamu coba semua.',
          'Pada titik ini ada dua pikiran yang muncul bergantian. Pertama, mungkin penyewanya salah pilih. Kedua, mungkin kamu kurang teliti dan harus mengulang dari awal. Keduanya terasa masuk akal, dan keduanya melewatkan kemungkinan yang lebih sederhana: ' + b('daftar langkahmu kurang satu') + '.',
          'Mengulang dari awal pun tidak membantu. Kamu akan menyusun empat kartu yang sama dengan lebih rapi, lalu tiba di meja yang sama satu jam kemudian.') },
      { id: 'terjadi', title: 'Kenapa daftarnya kelihatan lengkap', body:
        p('Kamu menulis langkah dengan memikirkan tujuan. Tujuannya memesan lapangan, maka yang tertulis adalah tindakan yang memajukan pemesanan. Tindakan lain, seperti mengunci layar karena ada yang mengajak bicara, tidak terasa sebagai bagian dari cerita.',
          'Aplikasi tidak tahu mana yang kamu anggap penting. Bagi aplikasi, layar yang terkunci lima menit adalah peristiwa sungguhan. Sesi bisa kedaluwarsa, data bisa dimuat ulang, dan pilihan yang tadi tersimpan bisa ditafsirkan dengan cara lain.') +
        iceberg('Empat kartu dan sisanya', 'Bagian bawah jarang ditulis karena terasa sebagai jeda.', 'Lapangan, tanggal, jam, konfirmasi',
          'Pindah ke aplikasi lain lalu kembali', 'Layar terkunci beberapa menit', 'Bulan digeser maju, lalu mundur', 'Tombol kembali ditekan sekali', 'Layar berputar saat HP dimiringkan') },
      { id: 'tanda', title: 'Tanda bahwa ada kartu yang hilang', body:
        ul('Bug pernah terlihat oleh lebih dari satu orang, tetapi langkah tertulis selalu berhasil.',
          'Kamu bisa menyelesaikan alurnya jauh lebih cepat daripada pelapor. Selisih waktunya diisi oleh sesuatu.',
          'Pelapor berkata “aku sempat” atau “tadinya aku mau”. Dua ungkapan itu hampir selalu diikuti langkah yang tidak resmi.',
          'Saat kamu bertanya “terus?”, ia menjawab “ya sudah, biasa saja”. Kata “biasa” sering membungkus beberapa ketukan sekaligus.') +
        p('Kalau dua tanda saja cocok, berhentilah mengacak kartu yang ada. Menambah jumlah percobaan dengan kartu yang sama tidak akan memunculkan kartu yang belum ditulis.',
          'Tanda ketiga dan keempat hanya terlihat kalau kamu mendengar pelapor bercerita langsung. Laporan tertulis sudah dirapikan, dan bagian yang dirapikan itulah yang kamu cari.') },
      { id: 'sepuluh', title: 'Sepuluh menit mencari kartu kelima', body:
        story('Mencari langkah yang belum tertulis', 'Pembagian waktunya contoh. Mulai dari yang tidak menyentuh aplikasi.',
          { at: 'Menit 0–2', title: 'Bandingkan durasi', text: 'Lihat jam buka halaman dan jam konfirmasi milik pelapor. Berapa lama jaraknya?' },
          { at: 'Menit 2–4', title: 'Telusuri layarnya', text: 'Tunjuk setiap benda yang bisa disentuh. Yang belum punya kartu, tulis.', tag: 'kartu baru' },
          { at: 'Menit 4–6', title: 'Tulis jeda', text: 'Tambahkan kartu “tunggu”, “kunci layar”, dan “buka aplikasi lain”.' },
          { at: 'Menit 6–9', title: 'Sisipkan satu', text: 'Pakai urutan paling wajar, lalu selipkan satu kartu baru di tengahnya.' },
          { at: 'Menit 10', title: 'Catat dan putuskan', text: 'Kalau belum muncul, pilih kartu mana yang dicoba berikutnya.', mood: 'up' }) +
        p('Pada contoh futsal, jarak antara membuka halaman dan konfirmasi ternyata empat puluh menit. Penyewa membuka kalender pukul 23.40, bertanya dulu di grup klub, lalu kembali setelah tengah malam. Kalender itu menyimpan pilihannya sebagai “besok”, dan “besok” sudah berganti arti. Tidak ada susunan empat kartu yang bisa memunculkannya, sebab kartu “tunggu” tidak pernah ada.') },
      { id: 'tanya', title: 'Bertanya tanpa menuduh', body:
        p('Kalau pelapornya bisa dihubungi, satu pertanyaan yang tepat mengalahkan satu jam mengacak kertas. Hindari “Yakin tidak menekan yang lain?”, karena orang akan membela diri. Tanyakan suasananya:') +
        quote('“Waktu memesan, apakah sempat berhenti sebentar, misalnya membalas pesan atau melihat jadwal lain dulu? Itu wajar, dan justru bisa membantu kami menemukan penyebabnya.”') +
        p('Kalimat kedua penting. Ia memberi tahu bahwa jawaban yang berantakan pun diterima. Orang lalu mulai bercerita tentang anak yang menangis dan telepon yang masuk, dan di antara cerita itulah kartumu berada.') },
      { id: 'kecuali', title: 'Kalau setelah itu tetap diam', body:
        p('Kartu yang hilang adalah dugaan yang bagus, dan tetap dugaan. Bisa jadi yang berbeda adalah datanya atau perangkatnya. Batasi pencarian ini, misalnya tiga kartu baru dengan masing-masing dua posisi. Setelah itu pindah ke kemungkinan lain, dan simpan kartunya bersama catatanmu.',
          'Kalau log sudah menunjukkan urutan permintaan dari HP pelapor, lewati semua permainan kertas ini. Urutan aslinya sudah tertulis di sana, lengkap dengan jamnya.',
          'Apa pun hasilnya, tambahkan kartu yang baru kamu temukan ke catatan uji layar itu. Kartu “tunggu” akan berguna lagi pada layar lain yang menyimpan tanggal, keranjang, atau sesi masuk.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w17-15-urutan-juga-bagian-dari-masukan',
    title: 'Urutan Juga Bagian dari Masukan',
    excerpt: 'Kita rajin menguji isi kolom dan lupa menguji urutan mengisinya. Pahami kapan dua langkah boleh ditukar dan kapan pertukaran itu mengubah hasil.',
    tags: ['Pengujian', 'Cara berpikir'],
    lead: 'Pakai kaus kaki lalu sepatu. Pakai sepatu lalu kaus kaki. Bendanya sama, orangnya sama, dan tidak ada yang akan menyebut hasilnya serupa.',
    sections: [
      { id: 'prinsip', title: 'Masukan lebih luas daripada isi kolom', body:
        p('Saat diminta menguji sebuah formulir, kamu mungkin langsung menulis angka kosong, teks yang sangat panjang, dan tanggal yang mustahil. Semua itu menguji isi. Padahal aplikasi menerima satu hal lagi yang tidak punya kolom sendiri, yaitu urutan tindakanmu.',
          'Rumusnya bisa dibayangkan begini: hasil sebuah langkah ditentukan oleh ' + b('langkah itu ditambah keadaan yang ditinggalkan langkah sebelumnya') + '. Dua orang yang menekan tombol yang sama bisa mendapat hasil berbeda karena mereka datang dengan keadaan yang berbeda.',
          'Karena itu, langkah uji yang hanya menulis “tekan Simpan” belum lengkap. Ia perlu menyebut dari keadaan apa tombol itu ditekan. Baru saja membuka halaman? Setelah mengubah lalu membatalkan? Setelah gagal sekali? Ketiganya adalah masukan yang berbeda untuk tombol yang sama.') },
      { id: 'tukar', title: 'Dua langkah yang tidak boleh ditukar', body:
        p('Contoh paling kecil ada di kasir. Sebuah barang seharga Rp100.000 mendapat diskon 10% dan potongan Rp5.000. Tidak ada angka yang aneh, hanya urutannya yang ditukar.') +
        vs('Potongan yang sama, total berbeda', 'Diskon dulu', 'Potongan dulu',
          ['Mulai Rp100.000', 'Mulai Rp100.000'],
          ['Dikurangi 10%: Rp90.000', 'Dikurangi Rp5.000: Rp95.000'],
          ['Dikurangi Rp5.000: Rp85.000', 'Dikurangi 10%: Rp85.500']) +
        p('Selisih Rp500 ini bahkan belum tentu bug. Yang menjadi masalah adalah kalau tidak ada yang pernah memutuskan urutan mana yang berlaku. Kasir di satu cabang mendapat angka pertama, cabang lain mendapat angka kedua, dan keduanya merasa benar.',
          'Jadi menemukan pasangan yang peka urutan sering berujung pada pertanyaan untuk pemilik usaha: mana yang seharusnya didahulukan? Jawabannya ditulis sebagai aturan, lalu kode tinggal mengikutinya.') },
      { id: 'bebas', title: 'Dua langkah yang bebas ditukar', body:
        p('Sebaliknya, banyak pasangan langkah tidak peduli siapa yang duluan. Mengisi nama lalu alamat menghasilkan formulir yang sama dengan alamat lalu nama. Memberi bintang pada dua foto berbeda juga begitu.',
          'Kunci pembedanya adalah apakah keduanya menyentuh hal yang sama. Kalau langkah pertama tidak membaca atau mengubah apa pun yang dipakai langkah kedua, pertukarannya aman. Begitu ada yang dipakai bersama, urutan mulai punya arti.') +
        table(['Pasangan langkah di galeri foto', 'Dipakai bersama', 'Urutan penting?'],
          ['Beri judul, beri lokasi', 'Tidak ada', 'Tidak'],
          ['Saring “2024”, pilih semua', 'Daftar yang tampil', 'Ya'],
          ['Putar foto, potong foto', 'Ukuran dan arah foto', 'Ya'],
          ['Bagikan, lalu hapus', 'Berkas foto', 'Ya']) +
        p('Baris kedua mengandung bahaya nyata. Menyaring lalu memilih semua berarti memilih foto tahun 2024 saja. Memilih semua lalu menyaring bisa berarti seluruh foto tetap terpilih, sementara layar hanya memperlihatkan sebagian. Kalau tindakan berikutnya adalah hapus, pemakai kehilangan foto yang bahkan tidak ia lihat.') },
      { id: 'domain-lain', title: 'Prinsip yang sama di bengkel cat', body:
        p('Tukang cat mengenal prinsip ini di luar kepala. Tembok diamplas, diberi cat dasar, baru dicat warna. Kalau urutannya dibalik, bahan yang sama persis menghasilkan tembok yang mengelupas.',
          'Mereka juga mengenal bagian yang lebih halus: jeda termasuk bagian dari urutan. Cat kedua yang dioles sebelum lapisan pertama kering memberi hasil lain dibandingkan yang dioles keesokan harinya. Di aplikasi, jeda itu berupa permintaan yang belum selesai. Menekan Bayar sebelum ongkos kirim selesai dimuat adalah urutan yang berbeda dari menekannya sesudah angkanya muncul.') },
      { id: 'retak', title: 'Kapan prinsip ini bisa dilonggarkan', body:
        p('Kalau semua urutan harus dicurigai, pengujian tidak akan pernah selesai. Ada beberapa tempat yang boleh kamu lepaskan:') +
        ul(b('Langkah yang dipaksa berurutan.') + ' Kalau tombol kedua baru muncul setelah yang pertama selesai, susunan sebaliknya tidak bisa terjadi lewat layar. Lewat permintaan langsung ke server masih mungkin, jadi server tetap perlu memeriksa.',
          b('Hasil yang dihitung dari awal.') + ' Nilai yang selalu diturunkan dari data terbaru tidak menyimpan sejarah, sehingga jalannya tidak berpengaruh.',
          b('Halaman tanpa simpanan.') + ' Halaman bacaan biasa memberi isi yang sama dari mana pun kamu datang.') +
        p('Tiga hal ini sekaligus menjadi petunjuk rancangan. Semakin sedikit yang diingat layar, semakin sedikit urutan yang harus kamu pikirkan.') },
      { id: 'pakai', title: 'Menambah satu kolom di catatan uji', body:
        p('Kamu tidak perlu mengganti cara menguji. Tambahkan satu pertanyaan setelah menguji isi: ' + b('langkah mana yang memakai hasil langkah lain, dan apa jadinya kalau keduanya ditukar?') + ' Satu atau dua pasangan biasanya langsung terlihat.',
          'Saat meninjau kode, pertanyaannya sedikit berbeda. Setiap kali melihat nilai yang disimpan untuk dipakai nanti, cari semua tindakan yang bisa membuatnya basi. Kalau ada satu saja yang tidak memperbaruinya, kamu baru menemukan bug yang kelak akan dilaporkan dengan kata “kadang-kadang”.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w17-16-mitos-bugnya-acak',
    title: 'Mitos: “Bugnya Acak, Tidak Ada Polanya”',
    excerpt: 'Kata “acak” terdengar seperti penjelasan, padahal sering hanya nama lain dari belum tahu. Satu pergantian kalimat membuat pencarianmu tetap berjalan.',
    tags: ['Cara berpikir', 'Debugging'],
    lead: 'Sebelum orang paham soal cuaca, hujan juga tampak datang sesukanya. Bug yang muncul kadang-kadang sering mendapat perlakuan yang sama.',
    sections: [
      { id: 'terasa', title: 'Kenapa “acak” terasa seperti jawaban', body:
        p('Kurir sebuah jasa pengiriman mengeluh bahwa status paket kadang mundur. Yang sudah “terkirim” berubah lagi menjadi “di perjalanan”. Terjadi di kota mana saja, jam berapa saja, pada kurir mana saja. Setelah dua hari mencari, seseorang di tim berkata, “Ini sih acak.”',
          'Semua orang mengangguk, dan ada alasan untuk itu. Kata tersebut mengubah kegagalan menemukan pola menjadi sifat dari bugnya. Kalau bugnya memang acak, tidak ada yang bisa disalahkan karena belum menemukannya.') +
        anatomy('Satu kalimat yang menghentikan pencarian', 'Bagian pertama adalah data. Sisanya sudah berupa tafsir.',
          ['Kadang statusnya mundur,', 'Pengamatan. Berguna, dan masih bisa dibuat lebih rinci.'],
          ['tidak ada polanya,', 'Yang benar: polanya belum terlihat dari catatan yang ada.'],
          ['jadi bugnya acak.', 'Kesimpulan tentang sistem, diambil dari batas pengetahuan kita.']) },
      { id: 'syarat', title: 'Yang tersembunyi biasanya sebuah syarat', body:
        p('Pada kasus paket, coba lihat dari sisi server. Kurir menekan “di perjalanan” di daerah tanpa sinyal, lalu “terkirim” ketika sinyal muncul. Dua kabar dikirim hampir bersamaan. Biasanya kabar pertama sampai lebih dulu. Sesekali kabar kedua yang menang, dan kabar lama datang belakangan lalu menimpanya.',
          'Dari kursi kurir, kejadian itu tampak seperti undian. Padahal syaratnya jelas: dua kabar berdekatan, tiba terbalik, dan server mempercayai yang terakhir datang. Bug ini tidak terikat pada kota atau jam, sehingga pencarian berdasarkan kota dan jam memang tidak akan menemukan apa-apa.') +
        table(['Terlihat acak karena…', 'Syarat yang mungkin ada'],
          ['Semua orang bisa kena', 'Terikat pada langkah, bukan pada orangnya'],
          ['Jamnya menyebar', 'Dua proses yang kebetulan bertemu'],
          ['Hilang saat diulang', 'Ada sisa keadaan yang sudah bersih'],
          ['Hanya sebagian data', 'Ukuran, huruf khusus, atau nilai kosong']) },
      { id: 'biaya', title: 'Yang hilang bersama kata itu', body:
        p('Begitu sebuah bug diberi cap acak, orang berhenti mengumpulkan ciri. Laporan baru tidak lagi ditanya jam dan langkahnya, karena untuk apa. Padahal bug berpola langka justru membutuhkan banyak laporan yang rinci supaya kesamaannya terlihat.',
          'Perbaikannya pun berubah jenis. Tim mulai menambah percobaan ulang, jeda dua detik, atau tombol “segarkan”. Kadang gejalanya memang berkurang, dan sekarang bugnya lebih jarang serta lebih sulit ditemukan. Jeda dua detik di kode, tanpa penjelasan, biasanya adalah batu nisan dari sebuah pencarian yang dihentikan.') },
      { id: 'benar', title: 'Kapan acak memang acak', body:
        p('Ada kasus ketika kata itu tepat. Kode bisa memakai angka acak dengan sengaja: mengocok soal ujian, memilih pemenang undian, membagi pemakai ke dalam dua versi tampilan. Bug pada kocokan tertentu memang datang secara acak, dan bisa ditangkap dengan mencatat angka awal yang dipakai pengocoknya.',
          'Perangkat keras juga punya gangguan yang sulit diramalkan, seperti kabel longgar atau memori yang rusak. Lalu ada bug waktu yang syaratnya diketahui, tetapi pertemuannya tidak bisa kamu atur. Untuk itu, berbicara tentang peluang masuk akal: “sekitar sekali dalam dua ratus kiriman, saat dua kabar berselisih kurang dari satu detik”.',
          'Perhatikan bedanya. Kalimat terakhir menyebut peluang ' + b('dan') + ' syarat. Kata “acak” yang perlu dicurigai adalah yang berdiri tanpa syarat apa pun.') },
      { id: 'ganti', title: 'Ganti kalimatnya, ubah kerjanya', body:
        p('Coba biasakan satu pengganti: ' + b('“Syaratnya belum ketemu.”') + ' Artinya hampir sama dengan “aku tidak tahu”, tetapi ia menyisakan tugas. Kalau ada syarat, ada yang bisa dicari. Setelah itu, lanjutkan dengan salah satu gerakan ini:') +
        ol('Kumpulkan lima kejadian dan tulis semua cirinya berjajar, termasuk yang tampak tidak relevan.',
          'Cari juga lima kejadian serupa yang baik-baik saja. Ciri yang ada di kedua daftar bisa dicoret.',
          'Tanyakan apa yang sedang berlangsung bersamaan, seperti kiriman lain, tugas terjadwal, atau orang kedua.',
          'Paksa syarat yang kamu duga. Untuk paket, tahan kabar pertama beberapa detik di server latihan dan lepaskan setelah kabar kedua.') +
        p('Gerakan kedua sering dilupakan. Kalau semua kejadian yang gagal berasal dari HP Android, itu terdengar seperti pola sampai kamu melihat bahwa semua kurir memang memakai Android.') },
      { id: 'berhenti', title: 'Boleh berhenti, asal jujur', body:
        p('Mengganti kata tidak berarti kamu wajib mencari selamanya. Kalau akibatnya kecil dan syaratnya tidak kunjung terlihat, tinggalkan saja. Tulis bahwa syaratnya belum ketemu, sertakan lima ciri yang sudah kamu kumpulkan, dan lanjutkan pekerjaan lain.',
          'Orang yang membaca “acak” akan menutup halamannya. Orang yang membaca “syaratnya belum ketemu, ini lima cirinya” mungkin melihat ciri keenam yang baru saja muncul di tiketnya sendiri.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w17-17-menguji-urutan-dengan-kartu-kertas',
    title: 'Menguji Urutan dengan Kartu Kertas, Sepuluh Putaran',
    excerpt: 'Potong kertas, tulis setiap tindakan, tambahkan kartu mundur, lalu acak. Cara murah untuk keluar dari urutan yang selalu kamu ulang tanpa sadar.',
    tags: ['Pengujian', 'Metode kerja'],
    lead: 'Tanganmu punya jalur favorit dan akan mengikutinya sepanjang hari. Setumpuk kartu yang dikocok tidak punya kebiasaan, dan itulah kelebihannya.',
    sections: [
      { id: 'kasus', title: 'Kasus: jumlah barang yang kembali ke angka lama', body:
        p('Petugas gudang memakai aplikasi untuk membetulkan jumlah barang. Kadang angka yang sudah diganti kembali ke angka semula setelah disimpan. Tidak ada pesan error. Kamu akan memakai kartu untuk mencari urutan yang memunculkannya.',
          'Alatnya kertas bekas, pulpen, dan sekitar empat puluh menit. Kertas dipilih karena bisa digeser dan dikocok. Daftar di layar cenderung kamu baca dari atas ke bawah, dan itu justru kebiasaan yang ingin ditinggalkan.',
          'Kalau bisa, ajak satu orang lagi. Yang satu membuka kartu dan membacakan, yang satu memegang HP. Pembagian ini membuat pemegang HP mengikuti kartu, tanpa sempat kembali ke jalur favoritnya.') },
      { id: 'kartu', title: 'Langkah 1: buat dua jenis kartu', body:
        p('Satu kartu memuat satu tindakan. Mulai dari yang memajukan pekerjaan, lalu tambahkan yang membatalkan atau mengganggunya. Tandai jenis kedua dengan garis di sudutnya.') +
        table(['Kartu maju', 'Kartu mundur dan gangguan'],
          ['Cari barang', 'Hapus pencarian'],
          ['Buka rincian barang', 'Tekan kembali'],
          ['Ubah jumlah', 'Putar layar'],
          ['Simpan', 'Pindah aplikasi, lalu kembali']) +
        p('Delapan kartu sudah cukup untuk satu layar. Kalau tumpukanmu lebih dari sepuluh, mungkin kamu sedang menguji dua layar sekaligus. Pisahkan dulu.') },
      { id: 'aturan', title: 'Langkah 2: tetapkan aturan mengocok', body:
        p('Kocokan murni akan menghasilkan banyak urutan yang mustahil, seperti menyimpan sebelum membuka apa pun. Aturan kecil ini menjaga permainan tetap berjalan:') +
        ul('Kocok semua kartu, lalu ambil satu per satu dari atas.',
          'Kalau tindakannya tidak bisa dilakukan, selipkan kartu itu ke bawah tumpukan.',
          'Berhenti setelah kartu Simpan berhasil dilakukan sesudah Ubah jumlah.',
          'Sebelum mulai, tulis hasil yang seharusnya. Untuk contoh ini: jumlah tersimpan sama dengan angka terakhir yang diketik.') +
        p('Aturan terakhir mudah dilewatkan. Setelah urutan yang berbelit-belit, kamu bisa ragu apa yang sebenarnya benar, lalu menerima apa pun yang tampil. Kembalikan juga data ke keadaan awal sebelum setiap putaran, supaya sisa putaran sebelumnya tidak ikut bermain.') },
      { id: 'putaran', title: 'Langkah 3: jalankan dan catat', body:
        p('Singkat setiap kartu menjadi satu kata supaya mencatatnya cepat. Begini contoh beberapa putaran dari sepuluh yang dijalankan. Jumlah awal 12, diganti menjadi 20.') +
        table(['Putaran', 'Urutan', 'Tersimpan'],
          ['1', 'cari, buka, ubah, simpan', '20'],
          ['2', 'buka, putar, ubah, simpan', '20'],
          ['3', 'cari, hapus, buka, ubah, simpan', '20'],
          ['4', 'buka, ubah, pindah, simpan', '20'],
          ['5', 'buka, ubah, putar, simpan', '12']) +
        p('Putaran 5 memberi hasil yang salah, dan putaran 2 menjadi pembandingnya. Keduanya memakai kartu yang sama persis. Bedanya hanya layar diputar sebelum atau sesudah jumlah diganti. Dugaan yang wajar: saat berputar, layar dibangun ulang dan memuat angka lama dari data, sedangkan ketikan yang belum disimpan hilang.') +
        dots('Kartu yang paling sering berbuah', 'Gambaran untuk memilih prioritas, tanpa pengukuran.',
          ['Putar atau pindah aplikasi', 5, 'Membangun ulang atau membekukan layar.'],
          ['Tekan kembali', 4, 'Meninggalkan pilihan yang belum selesai.'],
          ['Hapus pencarian', 4, 'Mengubah isi daftar di bawah jarimu.'],
          ['Buka rincian', 1, 'Jalur biasa, sudah sering dilewati.']) },
      { id: 'sesudah', title: 'Langkah 4: pastikan dan serahkan', body:
        p('Ulangi putaran yang gagal tanpa mengocok. Kalau hasilnya konsisten, coba di perangkat kedua. Setelah itu tulis urutannya di tiket dengan bahasa yang bisa diikuti orang lain: “Buka barang, ganti 12 menjadi 20, miringkan HP, tekan Simpan. Yang tersimpan 12.”',
          'Kalau sepuluh putaran tidak menghasilkan apa-apa, lihat kartu mana yang jarang mendapat giliran di tengah. Jalankan tiga putaran tambahan dengan kartu itu sengaja diletakkan tepat sebelum Simpan. Posisi menjelang tindakan akhir sering paling rawan, karena di sanalah semua simpanan sementara dipakai.') +
        checks('Untuk sesi kartu pertamamu',
          'Satu kartu hanya berisi satu tindakan.',
          'Ada minimal tiga kartu mundur atau gangguan.',
          'Hasil yang benar ditulis sebelum mulai.',
          'Data dikembalikan ke awal di setiap putaran.',
          'Urutan yang dijalankan dicatat, termasuk yang hasilnya benar.',
          'Putaran yang gagal sudah diulang tanpa mengocok.') },
      { id: 'batas', title: 'Kapan kartu tidak cukup', body:
        p('Sepuluh putaran adalah sampel kecil. Ia bagus untuk menemukan urutan yang tidak terpikir dan tidak bisa membuktikan bahwa layarnya bebas bug. Untuk bagian yang menyangkut uang atau stok bernilai besar, minta skrip menjalankan ribuan urutan acak dan simpan setiap urutan yang gagal.',
          'Kartu juga lemah untuk bug yang bergantung pada sepersekian detik, sebab tanganmu terlalu lambat. Di luar itu, simpan tumpukannya di laci. Layar lain dengan daftar dan tombol simpan akan memakai hampir semua kartu yang sama.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w17-18-syarat-bug-paling-aneh',
    title: 'Syarat Bug Paling Aneh yang Pernah Kamu Temukan',
    excerpt: 'Hanya kalau layar diputar. Hanya di hari Senin. Syarat yang aneh menyimpan petunjuk tentang anggapanmu. Gali dengan lima pertanyaan berikut.',
    tags: ['Refleksi', 'Debugging'],
    lead: 'Syarat sebuah bug terdengar konyol sampai kamu tahu penyebabnya. Sesudah itu ia terdengar begitu wajar, sehingga kamu heran kenapa dulu tidak terpikir.',
    sections: [
      { id: 'kumpulkan', title: 'Mulai dari kalimat “hanya kalau”', body:
        p('Ingat bug yang syaratnya membuatmu mengernyit, lalu tulis dalam satu kalimat yang memuat kata “hanya kalau”. Misalnya: “Pesanan katering gagal hanya kalau catatannya memuat emoji.” Atau: “Laporan kosong hanya kalau dibuka hari Senin pagi.”',
          'Kalau belum punya pengalaman sendiri, pinjam keanehan yang pernah kamu alami sebagai pemakai. Printer kantor yang hanya macet pada berkas tertentu sudah cukup. Yang dibutuhkan adalah satu hubungan yang awalnya terasa mustahil.',
          'Tulis juga berapa lama kalimat itu butuh waktu untuk terbentuk. Jarak antara “kadang gagal” dan “gagal hanya kalau ada emoji” adalah bagian pencarian yang sebenarnya. Sesudah kalimat kedua tersedia, perbaikannya sering tinggal soal mengetik.') },
      { id: 'aneh', title: 'Aneh menurut siapa?', body:
        p(b('Tanyakan: apa yang membuat syarat itu terasa aneh?') + ' Biasanya karena dua hal yang kamu simpan di laci berbeda ternyata terhubung. Emoji dan pembayaran, misalnya. Bagi sistem, keduanya bertemu di satu tempat: catatan disimpan bersama pesanan, dan tempat penyimpanannya tidak menerima jenis huruf itu. Penyimpanan gagal, pesanannya ikut gagal.') +
        table(['Syarat yang terdengar aneh', 'Hubungan yang mungkin'],
          ['Hanya kalau ada emoji', 'Penyimpanan teks memakai pengodean lama'],
          ['Hanya Senin pagi', 'Rekap mingguan belum selesai dibuat'],
          ['Hanya di HP bosku', 'Ukuran huruf perangkat disetel besar'],
          ['Hanya kalau namanya pendek', 'Pencarian menuntut minimal tiga huruf']) +
        p('Lihat kalimatmu sendiri. Kalau hubungannya sekarang terasa jelas, tulis anggapan lama yang patah: “Kukira catatan tidak ada urusannya dengan pembayaran.” Anggapan itulah hasil paling berharga dari halaman ini.') },
      { id: 'sadar', title: 'Bagaimana kamu akhirnya sadar?', body:
        p('Cari momen ketika dua hal itu tersambung. Cara kamu menyadarinya memberi tahu kekuatan dan kebiasaanmu sebagai penyelidik.') +
        ul(b('“Kebetulan melihatnya.”') + ' Keberuntungan berperan. Tanyakan apa yang membuatmu sempat melihat, mungkin kamu sedang tidak terburu-buru.',
          b('“Pelapor menyebutkannya sambil lalu.”') + ' Kamu mendengarkan bagian yang tampak tidak penting. Pertahankan.',
          b('“Membandingkan yang gagal dan yang berhasil.”') + ' Ini cara yang bisa diajarkan. Tulis langkahnya supaya rekanmu dapat memakainya.',
          b('“Membaca kode.”') + ' Kamu mengenal bagian itu dengan baik. Bagaimana dengan bagian yang belum kamu kenal?',
          b('“Orang lain yang sadar.”') + ' Ingat pertanyaan pertama yang ia ajukan. Biasanya sangat sederhana.') },
      { id: 'tolak', title: 'Petunjuk apa yang sempat kamu tolak?', body:
        p('Hampir setiap syarat yang aneh pernah disebut seseorang lebih awal, lalu ditertawakan. “Kayaknya cuma kalau hari Senin deh.” Coba ingat apakah itu terjadi, dan siapa yang mengatakannya.',
          'Kalau kamu menolaknya karena terdengar mustahil, ada pelajaran praktis di sana. Memeriksa dugaan aneh sering kali murah. Mengetik satu emoji butuh lima detik. Berdebat tentang mustahil atau tidaknya bisa memakan satu rapat.') +
        fig('Saringan untuk dugaan aneh', 'Yang ditimbang adalah harga memeriksanya. Rasa masuk akal boleh menunggu.',
          row(node('Dugaan terdengar aneh'), arr(), node('Berapa lama memeriksanya?', '', true), arr(), node('Di bawah 5 menit', 'coba sekarang')),
          row(node('Lebih lama'), arr(), node('Tulis di tiket', 'coba setelah dugaan yang lebih kuat'))) +
        p('Ada batasnya, tentu. Manusia pandai melihat pola di tempat yang kosong. Kalau hubungan “hari Senin” hanya didukung dua kejadian, anggap itu sebagai dugaan sampai kejadian ketiga dan keempat ikut mendukung.') },
      { id: 'bagi', title: 'Siapa lagi yang tahu syarat itu?', body:
        p(b('Kalau kamu pindah pekerjaan besok, apakah pengetahuan tentang syarat itu ikut pergi?') + ' Banyak tim punya satu orang yang tahu bahwa laporan tidak boleh dibuka hari Senin sebelum pukul delapan. Pengetahuan itu dibagikan lewat obrolan, dan suatu hari berhenti dibagikan.',
          'Kalau bugnya sudah diperbaiki, periksa apakah ada pengujian atau komentar yang menjelaskan alasannya. Kalau belum diperbaiki dan orang hanya belajar menghindarinya, sebut keadaannya apa adanya: kalian sedang membayar bug itu sedikit demi sedikit setiap minggu.',
          'Coba sebutkan satu orang baru di tim, lalu bayangkan ia bertemu bug itu sendirian. Ke mana ia akan mencari? Kalau jawabannya “bertanya kepadaku”, kamu sudah tahu apa yang perlu ditulis.') },
      { id: 'langkah', title: 'Satu kebiasaan untuk dibawa', body:
        p('Mulai simpan daftar pendek berisi syarat aneh yang pernah kamu temui. Satu baris per bug, cukup syarat dan hubungannya. Jangan membuat sistem yang rumit; catatan di HP pun jadi.') +
        quote('“Hanya kalau [syarat], karena [hubungan]. Dulu kukira [anggapan].”') +
        p('Saat menghadapi bug yang terasa tanpa pola, baca daftar itu dari atas. Jawabannya jarang ada di sana secara harfiah, tetapi daftar itu melonggarkan bayanganmu tentang apa yang mungkin. Setelah lima atau enam baris, kamu akan mulai mencoba emoji, layar miring, dan akhir bulan tanpa perlu menunggu ada yang mengusulkannya.',
          'Isi baris pertamanya sekarang, dengan bug yang baru saja kamu ingat.') },
    ],
  },
];
