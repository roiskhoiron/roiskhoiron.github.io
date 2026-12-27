import { p, ul, ol, b, c, quote, table, vs, checks, story, hub, quad, fig, row, node, arr, ask, receipt, screens } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w41-13-wilayah-tanpa-penjaga',
    title: 'Wilayah Tanpa Penjaga di Antara Gambar dan Kode',
    excerpt: 'Sebuah mockup menunjukkan satu keadaan. Keadaan lain tetap terjadi, tanpa gambar dan tanpa pemilik. Begini cara menemukannya dan membaginya.',
    tags: ['Desain', 'Kerja tim'],
    lead: 'Desainer mengira gambarnya sudah lengkap karena disetujui. Kamu mengira gambarnya lengkap karena diterima begitu. Di antara dua perkiraan itu ada layar yang tidak pernah dipikirkan siapa pun.',
    sections: [
      { id: 'pinggir', title: 'Menulis di pinggir kertas', body:
        p('Cetak satu gambar rancangan, misalnya halaman kurir di aplikasi pengiriman paket. Di tengahnya ada foto kurir, nama, nomor telepon, dan perkiraan jam tiba. Semua terisi, semua pendek, semua rapi. Itulah mockup: gambar rancangan yang memperlihatkan tampilan pada satu keadaan.',
          'Ambil pulpen dan tulis keadaan lain di pinggirnya. Nama satu kata. Nama lima kata. Foto belum diunggah. Foto gelap. Nomor telepon kosong. Kurir belum ditentukan. Perkiraan jam tidak diketahui. Huruf HP diperbesar. Data sedang dimuat. Data gagal dimuat.',
          'Sepuluh keadaan dalam beberapa menit, dan tidak satu pun punya gambar. Pinggir kertas itu sekarang lebih penuh daripada tengahnya.') +
        hub('Satu gambar dan keadaan di sekitarnya', 'Yang di tengah digambar dan disetujui. Yang di sekeliling tetap akan dilihat orang.', 'Mockup', 'Semua data ada dan pendek',
          ['Terlalu panjang', 'Nama dan alamat meluap'], ['Terlalu pendek', 'Ruang kosong yang janggal'], ['Kosong', 'Foto atau nomor tidak ada'],
          ['Belum lengkap', 'Kurir belum ditentukan'], ['Sedang dimuat', 'Orang menunggu tanpa kabar'], ['Gagal', 'Sinyal putus di tengah jalan']) },
      { id: 'sudah-ada', title: 'Keputusannya sudah ada', body:
        p('Yang mengejutkan dari latihan ini: untuk hampir semua tulisan di pinggir itu, sebenarnya sudah ada jawabannya di dalam kode. Foto kosong tampil sebagai lingkaran abu-abu. Nama panjang terpotong. Saat data gagal dimuat, layarnya putih.',
          'Tidak ada rapat yang memutuskan itu. Kamu yang memutuskan, sendirian, sambil mengetik, kadang tanpa merasa sedang memutuskan apa pun. Lingkaran abu-abu itu keputusan. Layar putih itu juga keputusan, dan pelanggan yang sedang menunggu paketnya membacanya sebagai “aplikasinya rusak”.') },
      { id: 'dua-sisi', title: 'Dua orang yang sama-sama yakin', body:
        p('Wilayah kosong ini bertahan karena dari kedua sisi ia terlihat terisi.') +
        vs('Keyakinan yang saling menunggu', 'Desainer', 'Programmer',
          ['“Gambarnya sudah disetujui, berarti lengkap.”', '“Kalau perlu tampilan lain, pasti digambar.”'],
          ['“Kalau ada yang kurang, pasti ditanya.”', '“Tidak perlu ditanya, ini detail kecil.”'],
          ['Tidak tahu ada lingkaran abu-abu', 'Tidak merasa sedang mendesain']) +
        p('Setiap orang mengira yang lain sedang berjaga. Karena itu pelajarannya lebih luas daripada soal nama panjang. Selama wilayahnya tidak punya pemilik, memperbaiki nama panjang hari ini tidak mencegah foto kosong bulan depan.') +
        p('Cara mengujinya mudah. Tanyakan kepada keduanya secara terpisah: “Apa yang tampil kalau kurirnya belum ada?” Kalau masing-masing menyebut nama rekannya, kamu sudah menemukan pagar yang tidak dijaga.') },
      { id: 'bagi', title: 'Membagi wilayahnya', body:
        p('Kamu tidak perlu menyerahkan semua keadaan kepada desainer. Itu akan membuatnya menggambar sepuluh layar untuk setiap satu layar, dan banyak di antaranya tidak perlu digambar. Yang dibutuhkan adalah pembagian yang disebut dengan jelas.') +
        ol(b('Daftar bersama.') + ' Siapa pun yang pertama melihat gambar menulis keadaan yang belum terjawab. Biasanya programmer, karena ia dekat dengan data.',
          b('Aturan umum.') + ' Beberapa jawaban berlaku untuk semua layar: foto kosong memakai huruf depan nama, teks gagal selalu punya tombol coba lagi. Cukup diputuskan sekali.',
          b('Khusus layar ini.') + ' Sisanya, yang memengaruhi apa yang dimengerti orang, dibahas dengan desainer.',
          b('Sisanya dipegang programmer.') + ' Keputusan kecil yang mudah diubah boleh kamu ambil, lalu kamu beri tahu.') +
        p('Untuk halaman kurir tadi, dari sepuluh keadaan mungkin hanya dua yang butuh percakapan sungguhan: apa yang tampil ketika kurir belum ditentukan, dan apa yang bisa dilakukan orang ketika jam tiba tidak diketahui.') },
      { id: 'tulis', title: 'Tinggalkan jejak pendek', body:
        p('Hasil pembagian itu perlu tempat yang bisa ditemukan lagi. Satu daftar di tiket atau di samping gambar sudah cukup:') +
        quote('“Kurir belum ada: tampilkan ‘Sedang mencari kurir’, sembunyikan tombol telepon. Foto kosong: huruf depan. Jam tidak diketahui: tulis ‘Tiba hari ini’. Gagal dimuat: teks dan tombol Coba lagi.”') +
        p('Empat kalimat itu menggantikan empat gambar. Penguji bisa memakainya, programmer berikutnya bisa membacanya, dan desainer bisa protes sebelum pelanggan melihatnya.') },
      { id: 'batas', title: 'Jangan kejar sampai habis', body:
        p('Daftar keadaan bisa dibuat sepanjang apa pun, dan pada titik tertentu ia berhenti berguna. Kurir bernama sembilan kata yang fotonya gelap sementara sinyal putus di HP dengan huruf raksasa tidak perlu dibahas sebagai kasus tersendiri. Kalau tiap bagian punya aturan yang masuk akal, gabungannya biasanya ikut masuk akal.',
          'Berhentilah ketika keadaan yang tersisa hanya membuat tampilan kurang enak. Teruskan selama masih ada keadaan yang membuat orang salah paham, tidak bisa membaca, atau tidak tahu harus berbuat apa. Pinggir kertas itu cukup luas untuk keduanya. Yang perlu kamu jaga hanya yang kedua.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w41-14-siapa-memilih-lingkaran-abu',
    title: 'Siapa yang Memutuskan Lingkaran Abu-Abu Itu?',
    excerpt: 'Di tengah mengetik, kamu sampai di keadaan yang tidak ada gambarnya. Kenali momen itu, putuskan dalam sepuluh menit, dan jangan biarkan ia lewat diam-diam.',
    tags: ['Desain', 'Kebiasaan kerja'],
    lead: 'Rancangannya terbuka di layar kiri, kodemu di layar kanan. Kursormu berhenti di baris “kalau foto tidak ada”, dan di layar kiri tidak ada apa-apa untuk ditiru.',
    sections: [
      { id: 'momen', title: 'Bentuk momennya', body:
        p('Kamu sedang membangun daftar pengajar di aplikasi bimbingan belajar. Kodenya meminta jawaban untuk keadaan yang tidak ada di gambar. Biasanya bentuknya berupa cabang kecil: kalau kosong, kalau gagal, kalau lebih dari sekian.',
          'Karena ingin terus bergerak, kamu memasang yang pertama terpikir. Lingkaran abu-abu, tulisan “null” yang kamu ganti jadi tanda strip, atau dibiarkan kosong. Dua puluh detik kemudian kamu sudah di baris berikutnya.',
          'Beberapa pekan setelahnya, seseorang menunjuk layar dan bertanya, “Ini siapa yang bikin begini?” Desainer menggeleng. Kamu butuh waktu untuk menyadari bahwa jawabannya kamu.') },
      { id: 'terjadi', title: 'Yang sebenarnya terjadi dalam dua puluh detik itu', body:
        p('Kamu baru saja mendesain. Tanpa judul, tanpa gambar, tanpa ada yang meninjau. Tidak ada yang keliru dengan itu, sebab seseorang memang harus memutuskan. Masalahnya, keputusan itu tidak meninggalkan tanda. Di mata desainer, wilayahnya masih kosong. Di matamu, sudah beres.',
          'Bagi orang tua murid yang membuka daftar pengajar, lingkaran abu-abu punya arti sendiri. Ia bisa mengira pengajarnya sudah keluar, akunnya bermasalah, atau aplikasinya belum selesai memuat. Pilihan yang bagimu netral ternyata mengatakan sesuatu.') +
        p('Pilihan itu juga cepat menyebar. Rekan yang membangun halaman jadwal akan melihat lingkaran abu-abu di kodemu, mengira itu aturan resmi, dan memakainya lagi. Dalam beberapa bulan, tampilan yang kamu pasang sambil lalu sudah ada di lima layar.') },
      { id: 'sinyal', title: 'Sinyal yang bisa kamu dengar', body:
        ul('Kamu menulis cabang ' + c('else') + ' dan tidak menemukan gambarnya.',
          'Kamu mengetik teks yang akan dibaca orang, padahal tidak ada yang memberimu teks itu.',
          'Kamu memilih warna, ikon, atau jumlah huruf dengan alasan “untuk sementara”.',
          'Kamu menyalin perilaku dari layar lain tanpa tahu apakah keadaannya sama.') +
        p('Kata “sementara” patut dicurigai. Sebagian besar hal sementara tidak punya tanggal, dan hal tanpa tanggal cenderung menetap.') },
      { id: 'sepuluh', title: 'Sepuluh menit untuk memutuskan dengan sadar', body:
        fig('Jalur keputusan untuk keadaan tanpa gambar', 'Dua pertanyaan cukup untuk menentukan apakah kamu lanjut sendiri atau bertanya dulu.',
          row(ask('Apakah orang bisa salah paham?'), arr('ya'), ask('Sudah ada polanya di layar lain?'), arr('belum'), node('Tanya desainer', 'Pasang yang paling aman dulu', true)),
          row(node('Jawabannya tidak', 'Putuskan sendiri, catat satu baris'), node('Polanya sudah ada', 'Pakai pola itu, beri tahu'))) +
        p('Untuk foto pengajar, orang bisa salah paham. Kamu mencari di layar lain dan menemukan bahwa halaman murid memakai huruf depan nama. Polanya ada, jadi pakai itu dan beri tahu desainernya. Selesai dalam empat menit.',
          'Untuk pengajar yang jadwalnya belum diisi, polanya belum ada. Pasang teks yang paling jujur, misalnya “Jadwal belum tersedia”, lalu kirim pertanyaannya. Teks yang jujur lebih aman daripada kolom kosong, walau nanti kalimatnya diperhalus.') +
        p('Batas sepuluh menit sengaja dipasang supaya kamu tidak terjebak menyempurnakan keadaan yang jarang muncul. Kalau waktunya habis dan kamu masih ragu, itu sendiri sudah menjadi jawaban: pertanyaannya terlalu besar untuk diputuskan sendirian, jadi kirimkan.') },
      { id: 'kabar', title: 'Memberi tahu tanpa meminta izin untuk semuanya', body:
        p('Ada jarak yang lebar antara diam dan menunggu persetujuan. Di tengahnya ada kabar pendek:') +
        quote('“Ada tiga keadaan di daftar pengajar yang belum ada gambarnya. Foto kosong kupakai huruf depan seperti halaman murid. Nama lebih dari dua baris kupotong. Yang ketiga aku ragu: jadwal belum diisi sebaiknya tampil sebagai apa?”') +
        p('Dua keputusan dilaporkan, satu ditanyakan. Desainer bisa membaca sekilas dan hanya berhenti di tempat yang perlu. Kalau ia tidak setuju dengan yang pertama, kamu masih di layar yang sama dan perubahannya murah.',
          'Tulis juga satu baris di dekat kodenya atau di tiketnya. Orang yang nanti bertanya “siapa yang bikin begini?” akan menemukan alasan, dan tidak perlu mencari orang.') +
        p('Pilih waktu yang ringan bagi penerimanya. Satu pesan berisi tiga hal di sore hari lebih mudah dibaca daripada tiga pesan yang datang terpisah setiap setengah jam. Sertakan potret layarnya, karena “huruf depan nama” bisa terbayang berbeda di dua kepala: satu huruf atau dua, warnanya tetap atau berganti, besar atau kecil.') },
      { id: 'terlambat', title: 'Kalau lingkarannya sudah lama tayang', body:
        p('Mungkin kamu membaca ini sambil teringat satu tampilan yang kamu pasang tahun lalu. Tidak perlu diumumkan sebagai kesalahan. Potret layarnya, kirim ke desainer, dan katakan apa adanya: “Ini dulu kupasang karena belum ada gambarnya. Masih cocok, atau mau kita rapikan?”',
          'Kadang jawabannya mengejutkan: ia menyukainya dan ingin memakainya di tempat lain. Kadang ia mengernyit. Dalam kedua hasil itu, tampilan tersebut akhirnya punya pemilik, dan pengajar yang belum sempat mengunggah foto tidak lagi terlihat seperti akun yang ditinggalkan.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w41-15-bawaan-sistem-ikut-memilih',
    title: 'Kalau Tidak Ada yang Memilih, Bawaan Sistem yang Memilih',
    excerpt: 'Setiap keadaan yang tidak digambar tetap tampil sebagai sesuatu. Pahami kenapa programmer ikut mendesain setiap hari, dan kapan pilihannya perlu dibagi.',
    tags: ['Desain', 'Cara berpikir'],
    lead: 'Layar tidak mengenal “belum diputuskan”. Begitu seseorang membukanya, sesuatu harus muncul, entah itu pilihan manusia atau kebiasaan peramban.',
    sections: [
      { id: 'selalu', title: 'Tidak ada pilihan yang benar-benar kosong', body:
        p('Pada rancangan, bagian yang belum dipikirkan bisa dibiarkan. Orang yang melihat gambarnya tahu bahwa ada hal yang belum dibahas. Pada aplikasi yang berjalan, bagian itu tidak bisa dibiarkan. Teks yang tidak muat akan melakukan sesuatu. Gambar yang tidak ditemukan akan terlihat sebagai sesuatu.',
          'Itu sebabnya ' + b('diam pun menghasilkan tampilan') + '. Kalau tidak ada orang yang memilih, bawaan sistem yang mengambil alih: peramban, pustaka antarmuka, atau contoh kode yang kamu salin.') +
        table(['Keadaan', 'Yang terjadi tanpa pilihan'],
          ['Gambar tidak ditemukan', 'Ikon gambar rusak atau teks pengganti seadanya'],
          ['Kata panjang tanpa spasi', 'Meluap keluar kotaknya'],
          ['Nilai kosong', 'Label tanpa isi, atau tulisan “null”'],
          ['Permintaan data gagal', 'Layar kosong, atau putaran yang tidak berhenti'],
          ['Angka desimal panjang', 'Seluruh ekornya ikut tampil']) +
        p('Pembuat bawaan itu tidak mengenal pengguna aplikasimu. Mereka memilih yang paling masuk akal untuk semua orang, sehingga jarang tepat untuk seseorang.') },
      { id: 'programmer', title: 'Programmer ikut mendesain', body:
        p('Kalau mendesain berarti menentukan apa yang dilihat dan dimengerti orang, kamu melakukannya setiap hari. Kamu memilih berapa lama pemberitahuan tampil. Kamu memilih apakah tanggal ditulis “3 hari lalu” atau “12 Oktober”. Kamu memilih apa yang terjadi saat tombol ditekan dua kali.',
          'Mengakui ini punya dua akibat. Yang pertama menyenangkan: kamu punya andil nyata pada pengalaman orang. Yang kedua menuntut: pilihanmu layak diberi alasan, sama seperti pilihan desainer.',
          'Sebaliknya, kalau kamu berkata “aku cuma mengikuti gambar”, pilihan-pilihan itu tetap ada. Mereka hanya kehilangan orang yang mau mempertanggungjawabkannya.') +
        p('Ini juga tidak berarti kamu harus menguasai semua yang dikuasai desainer. Kamu cukup mengenali saat sedang memilih, lalu tahu kapan memanggil orang yang lebih terlatih. Tukang kayu yang baik pun tahu kapan perlu bertanya kepada arsitek.') },
      { id: 'rumah', title: 'Tukang listrik dan letak sakelar', body:
        p('Denah rumah biasanya menunjukkan letak lampu. Tinggi sakelar sering tidak disebut. Tukang listrik yang memasangnya akan memilih suatu tinggi, karena sakelar tidak bisa melayang menunggu keputusan.',
          'Tukang yang berpengalaman punya kebiasaan yang cocok untuk sebagian besar rumah. Tetapi kalau penghuninya memakai kursi roda, kebiasaan itu membuat lampu tidak terjangkau. Ia tidak perlu bertanya tentang setiap sekrup. Ia perlu tahu bahwa ketinggian sakelar adalah keputusan tentang hidup orang lain, lalu bertanya satu kali sebelum dinding dilubangi.') },
      { id: 'sadar', title: 'Memilih dengan sadar', body:
        p('Memilih dengan sadar tidak berarti memilih dengan lama. Cukup tiga hal: tahu bahwa kamu sedang memilih, tahu satu alternatifnya, dan bisa menyebut alasannya dalam satu kalimat.') +
        screens('Saldo tabungan gagal dimuat', 'Tiga pilihan untuk kejadian yang sama. Hanya satu yang tidak menakuti orang.',
          { name: 'Bawaan', state: 'empty', text: 'Rp' },
          { name: 'Asal aman', state: 'error', text: 'Rp0' },
          { name: 'Dipilih', state: 'ok', text: 'Saldo belum bisa ditampilkan. Uangmu tidak berubah.', button: 'Coba lagi' }) +
        p('Pilihan tengah sering muncul di kode karena nilai kosong diganti dengan nol. Programnya tidak gagal, pengujiannya lolos, dan seorang nasabah mengira tabungannya habis. Alasan “supaya tidak error” hanya menjawab kebutuhan program.') },
      { id: 'bagi', title: 'Kapan pilihan itu perlu dibagi', body:
        p('Kamu tidak harus membawa semuanya ke desainer. Bagikan pilihan ketika salah satu dari ini berlaku:') +
        ul('Akibatnya terlihat oleh banyak orang, atau muncul di banyak layar.',
          'Orang bisa salah paham tentang uang, kesehatan, janji temu, atau dirinya sendiri.',
          'Teksnya menyapa orang di saat yang tidak enak, misalnya ketika pembayaran ditolak.',
          'Kamu menemukan dua layar yang menjawab keadaan sama dengan cara berbeda.') +
        p('Selebihnya, putuskan, lalu tuliskan. Catatan sepanjang satu baris sudah mengubah kebetulan menjadi keputusan yang bisa ditinjau.') +
        p('Yang terakhir di daftar itu sering muncul tanpa ada yang berniat. Halaman saldo menulis “Belum tersedia”, halaman mutasi menampilkan strip, dan halaman kartu dibiarkan kosong. Masing-masing masuk akal ketika dibuat. Nasabah yang membuka ketiganya mengira ketiganya berarti hal berbeda. Membawa temuan semacam ini kepada desainer biasanya disambut baik, karena ia pun sulit melihatnya dari gambar yang terpisah-pisah.') },
      { id: 'batas', title: 'Saat bawaan justru pilihan terbaik', body:
        p('Bawaan tidak selalu buruk. Pemilih tanggal milik HP sudah dikenal penggunanya, bisa dibaca pembaca layar, dan mengikuti bahasa perangkat. Menggantinya dengan buatan sendiri kerap memperburuk keadaan. Begitu pula garis penanda fokus dari peramban, yang membantu orang bernavigasi dengan papan ketik.',
          'Bedanya, kamu memakai bawaan itu setelah melihatnya dan menganggapnya cocok. Itu juga pilihan sadar.',
          'Coba buka satu layar yang pernah kamu bangun dan cabut jaringannya. Apa pun yang muncul di sana, tanyakan siapa yang memilihnya. Kalau tidak ada yang mengaku, kamu baru menemukan tempat berikutnya untuk mendesain.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w41-16-disetujui-belum-tentu-lengkap',
    title: 'Mitos: Rancangan yang Disetujui Pasti Sudah Lengkap',
    excerpt: 'Rapat hanya bisa menyetujui apa yang tampak di gambar. Keadaan yang tidak digambar tidak ditolak dan tidak diterima, ia hanya tidak terlihat.',
    tags: ['Desain', 'Proses kerja'],
    lead: 'Tujuh orang mengangguk, notulen mencatat “disetujui”, dan semua kembali ke meja dengan perasaan lega. Tidak seorang pun sempat bertanya soal kamar yang habis dipesan.',
    sections: [
      { id: 'anggukan', title: 'Apa yang dianggukkan orang di rapat', body:
        p('Bayangkan rapat persetujuan untuk halaman pencarian kamar hotel. Gambar yang ditampilkan memuat tiga kamar dengan foto cantik, harga, dan tombol Pesan. Peserta mengomentari foto, urutan harga, dan warna tombol. Setelah dua perbaikan kecil, rancangan disetujui.',
          'Tidak ada yang bertanya apa yang tampil kalau semua kamar penuh. Tidak ada yang bertanya bagaimana hotel yang belum mengunggah foto. Orang menilai apa yang ada di depan matanya, dan semua contoh di depan mata mereka tersedia serta berfoto.',
          'Jadi keputusan rapat itu sah, hanya saja lebih sempit daripada yang dikira. ' + b('Persetujuan berlaku sejauh gambarnya.')) },
      { id: 'terasa', title: 'Kenapa mitosnya bertahan', body:
        p('Kata “disetujui” punya bobot. Di dalamnya ada nama atasan, tanggal, dan tenaga yang sudah keluar. Membuka kembali sesuatu yang disetujui terasa seperti tidak menghormati semua itu.',
          'Mitos ini juga nyaman bagi semua pihak. Desainer boleh beralih ke layar berikutnya. Programmer boleh mulai tanpa bertanya. Manajer boleh memberi tanda centang. Kalau nanti ada yang bolong, semua orang bisa menunjuk rapat yang sama.',
          'Kenyamanan itulah yang perlu diwaspadai. Kalau semua orang merasa aman karena satu kata, tidak ada lagi yang memeriksa apa yang tercakup di dalamnya.') +
        p('Ada alasan yang lebih halus lagi. Orang yang bertanya setelah persetujuan bisa dikira tidak menyimak rapatnya. Daripada terlihat tertinggal, banyak yang memilih diam dan mengira jawabannya sudah dibahas saat ia sedang mencatat hal lain.') },
      { id: 'struk', title: 'Biaya bagian yang tidak terlihat', body:
        receipt('Struk: satu keadaan yang terlewat di rapat', 'Contoh rincian untuk halaman kamar penuh yang baru disadari setelah rilis.', 'jauh di atas satu pertanyaan',
          ['Tamu mengira aplikasinya rusak', 'beberapa hari'],
          ['Resepsionis menjawab telepon', 'setiap akhir pekan'],
          ['Desainer kembali ke layar lama', 'setengah hari'],
          ['Kode dibuka dan diuji lagi', 'satu hari'],
          ['Rapat persetujuan kedua', 'tujuh orang'],
          ['Bertanya di awal', 'dua menit']) +
        p('Baris terakhir adalah harga yang tidak jadi dibayar. Ukurannya kecil, tetapi harus ada orang yang merasa boleh mengeluarkannya setelah kata “disetujui” terucap.') },
      { id: 'ganti', title: 'Pengganti: persetujuan punya cakupan', body:
        p('Perlakukan persetujuan seperti kuitansi, yang menyebut barang apa saja yang sudah dibayar. Tuliskan cakupannya dalam bahasa biasa:') +
        table(['Sudah disetujui', 'Belum dibahas'],
          ['Susunan kartu kamar dan harga', 'Semua kamar penuh'],
          ['Letak tombol Pesan', 'Hotel tanpa foto'],
          ['Penyaringan menurut harga', 'Hasil saringan kosong'],
          ['Tampilan di HP', 'Harga berubah saat sedang dilihat']) +
        p('Tabel seperti ini mengubah suasana. Membahas kolom kanan tidak lagi berarti menggugat rapat, karena sejak awal tertulis bahwa bagian itu belum dibahas. Desainer pun terlindungi dari tuduhan melupakan sesuatu.') },
      { id: 'sampaikan', title: 'Cara membukanya tanpa membuka semuanya', body:
        p('Kalau rapatnya sudah lewat, sampaikan keadaan yang hilang sebagai tambahan. Jangan mengesankan bahwa keputusan lama batal.') +
        quote('“Rancangan kamarnya kupakai persis seperti yang disetujui. Ada tiga keadaan yang belum ada gambarnya: kamar penuh, tanpa foto, dan hasil saringan kosong. Yang paling sering kemungkinan kamar penuh. Boleh kita putuskan yang itu dulu hari ini?”') +
        p('Bagian awalnya memberi rasa aman. Bagian akhirnya memilih satu yang terpenting, sehingga orang tidak merasa disodori pekerjaan baru setumpuk.',
          'Untuk rapat berikutnya, satu kebiasaan kecil bisa menghemat banyak percakapan: sebelum menutup, ada yang bertanya, “Keadaan apa yang belum kita lihat di gambar ini?” Cukup lima menit dan satu catatan.') +
        p('Orang yang bertanya tidak harus jabatannya paling tinggi. Justru lebih mudah kalau pertanyaan itu menjadi bagian tetap dari agenda, sehingga siapa pun yang membacakannya tidak sedang mengkritik siapa-siapa. Tulis jawabannya tepat di bawah gambar yang disetujui. Dengan begitu, orang yang membuka berkasnya sebulan kemudian melihat keputusan dan batasnya sekaligus, tanpa perlu mencari notulen.') },
      { id: 'benar', title: 'Kapan “disetujui” boleh kamu percayai', body:
        p('Ada tim yang sudah memasukkan keadaan kosong, gagal, dan sedang dimuat ke dalam rancangan sebelum rapat. Di sana, kata disetujui memang mencakup banyak hal, dan memeriksanya ulang dari nol hanya membuang tenaga. Lihat saja isi berkasnya. Kalau keadaannya sudah tergambar atau tertulis, percayai.',
          'Ada juga perubahan yang memang tidak punya keadaan lain, seperti mengganti gambar latar atau teks sambutan. Persetujuan satu gambar sudah cukup.',
          'Di luar itu, tetap hormati persetujuannya dengan cara yang paling berguna: jalankan bagian yang disetujui sebaik mungkin, dan bawa pulang bagian yang belum sempat dilihat siapa pun. Keduanya bisa dilakukan pada hari yang sama.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w41-17-lima-belas-menit-pulpen',
    title: 'Lima Belas Menit dengan Pulpen Sebelum Baris Kode Pertama',
    excerpt: 'Beri catatan pada satu gambar rancangan dengan lima pertanyaan per bagian. Contoh lengkapnya halaman tagihan listrik, sampai daftar yang dibawa ke desainer.',
    tags: ['Desain', 'Persiapan'],
    lead: 'Alatnya selembar cetakan dan pulpen, atau aplikasi yang bisa mencorat-coret gambar. Hasilnya daftar pendek berisi hal yang belum diputuskan, sebelum kamu telanjur memutuskannya sendiri.',
    sections: [
      { id: 'pilih', title: 'Menit 0 sampai 3: tandai yang datang dari data', body:
        p('Gambar yang kita pakai adalah halaman tagihan listrik: nama pelanggan, alamat, jumlah tagihan, grafik pemakaian enam bulan, dan tombol Bayar.',
          'Kotakkan setiap bagian yang isinya bisa berbeda untuk setiap orang. Judul “Tagihanmu” dan tulisan pada tombol tidak perlu dikotakkan. Di gambar ini ada lima kotak: nama, alamat, jumlah, grafik, dan status pembayaran, yang ternyata bersembunyi di balik warna tombol.',
          'Kotak kelima itu contoh bagus. Data tidak selalu berbentuk teks. Warna, ikon, dan tombol yang muncul atau hilang juga berasal dari data.') },
      { id: 'lima', title: 'Menit 3 sampai 10: lima pertanyaan per kotak', body:
        p('Untuk setiap kotak, tanyakan: paling panjang seperti apa, paling pendek seperti apa, kalau kosong, kalau sedang dimuat, kalau gagal dimuat. Tulis jawabanmu pendek saja, dan pakai tanda tanya untuk yang tidak kamu ketahui.') +
        table(['Bagian', 'Paling panjang', 'Paling pendek', 'Kosong'],
          ['Nama', 'Nama badan usaha dua baris', 'Satu kata', 'Tidak mungkin, wajib ada'],
          ['Alamat', 'Tiga baris dengan patokan', 'Satu baris', '?'],
          ['Jumlah', 'Sembilan angka untuk pabrik', 'Rp0', '?'],
          ['Grafik', 'Enam bulan', 'Satu bulan, pelanggan baru', '?'],
          ['Status', '“Menunggu konfirmasi bank”', '“Lunas”', '?']) +
        p('Dua pertanyaan terakhir, dimuat dan gagal, biasanya berlaku untuk satu halaman sekaligus. Cukup ditulis sekali di bagian bawah kertas: apa yang tampil sebelum tagihannya datang, dan apa yang bisa dilakukan orang kalau tidak datang?') },
      { id: 'lingkari', title: 'Menit 10 sampai 13: lingkari yang belum terjawab', body:
        p('Sekarang kertasmu penuh. Jangan bawa semuanya. Lingkari tanda tanya, lalu coret yang bisa kamu jawab sendiri dengan melihat layar lain atau bertanya kepada data.') +
        ul('Alamat kosong: kamu periksa, ternyata kolomnya wajib. Coret.',
          'Jumlah kosong: berarti tagihan bulan ini belum terbit. Ini berbeda dari Rp0. ' + b('Lingkari.'),
          'Grafik satu bulan: satu batang sendirian terlihat aneh. ' + b('Lingkari.'),
          'Status menunggu bank: tombol Bayar harus mati atau hilang? ' + b('Lingkari, ini paling penting.'),
          'Gagal dimuat: sudah ada pola umum dengan tombol Coba lagi. Coret.') +
        p('Dari belasan catatan tersisa tiga lingkaran. Yang ketiga berhubungan dengan uang. Kalau tombolnya tetap menyala, orang bisa membayar dua kali untuk tagihan yang sama.') +
        p('Kalau kamu ragu apakah sebuah catatan perlu dilingkari, bayangkan dua jawaban yang berbeda. Apakah orang akan melihat atau melakukan hal yang berbeda? Kalau ya, lingkari. Kalau hasilnya hampir sama saja, pilih satu dan lanjutkan.') },
      { id: 'bawa', title: 'Menit 13 sampai 15: siapkan untuk dibawa', body:
        p('Urutkan lingkaran dari yang akibatnya paling berat, lalu tulis usulan singkat di sampingnya. Usulan membuat percakapan lebih cepat, walau akhirnya ditolak.') +
        quote('“Tiga hal di halaman tagihan yang belum ada gambarnya:',
          '1. Pembayaran sedang diperiksa bank. Usulku tombol Bayar diganti teks status, supaya orang tidak membayar dua kali.',
          '2. Tagihan belum terbit. Usulku ‘Tagihan Oktober terbit tanggal 5’, tanpa angka Rp0.',
          '3. Pelanggan baru, grafiknya hanya satu bulan. Aku belum punya usul.”') +
        p('Bawa kertasnya juga. Coretan di atas gambar lebih cepat dipahami daripada daftar yang terpisah, karena desainer langsung melihat letaknya.') +
        p('Untuk nomor tiga, mengaku belum punya usul tidak apa-apa. Itu tanda bahwa di sanalah keahlian desainer paling dibutuhkan. Mungkin ia akan mengganti grafiknya dengan satu kalimat, “Grafik muncul setelah dua bulan pemakaian”, sesuatu yang sulit terpikir ketika kamu sibuk membayangkan cara menggambar satu batang. Tulis jawaban ketiganya di kertas yang sama selagi kalian masih duduk.') },
      { id: 'periksa', title: 'Lembar kerja yang bisa dipakai ulang', body:
        checks('Sebelum menulis baris kode pertama',
          'Semua bagian yang berasal dari data sudah dikotakkan, termasuk warna dan ikon.',
          'Setiap kotak punya jawaban untuk terpanjang, terpendek, dan kosong.',
          'Kosong sudah dibedakan dari nol dan dari belum dimuat.',
          'Halaman ini punya jawaban untuk sedang dimuat dan gagal dimuat.',
          'Yang dibawa ke desainer paling banyak tiga atau empat, terurut.',
          'Jawabannya nanti ditulis di tiket, tidak hanya diingat.') },
      { id: 'luwes', title: 'Menyesuaikan takarannya', body:
        p('Lima belas menit cocok untuk satu layar yang penuh data. Untuk perubahan kecil, dua menit dengan satu kotak sudah cukup. Untuk alur panjang seperti pendaftaran delapan langkah, kerjakan layar yang paling berisiko dulu dan jangan mencoba menghabiskan semuanya dalam sekali duduk.',
          'Kalau hasilnya selalu nol lingkaran, kemungkinannya dua. Rancangannya memang sangat lengkap, atau kamu mengisi tanda tanya dengan tebakan. Ajak satu orang lain mencoret gambar yang sama tanpa melihat hasilmu. Perbedaan catatannya akan memberi tahu yang mana.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w41-18-keputusan-kecil-sendirian',
    title: 'Keputusan Tampilan Apa yang Pernah Kamu Ambil Sendirian?',
    excerpt: 'Warna ikon, teks gagal, batas huruf. Telusuri keputusan kecil yang tidak pernah kamu umumkan, dan lihat mana yang perlu dibicarakan sekarang.',
    tags: ['Desain', 'Refleksi'],
    lead: 'Di suatu tempat dalam aplikasi yang pernah kamu bangun, ada kalimat yang kamu tulis dalam sepuluh detik dan sudah dibaca orang selama bertahun-tahun.',
    sections: [
      { id: 'cari', title: 'Temukan tiga buktinya', body:
        p('Kamu mungkin merasa tidak pernah mendesain apa pun. Buka satu layar buatanmu dan cari tiga hal ini, karena salah satunya hampir pasti hasil pilihanmu sendiri:') +
        ul('Sebuah teks yang tidak pernah diberikan siapa pun kepadamu, seperti “Terjadi kesalahan” atau “Belum ada data”.',
          'Sebuah angka yang kamu pilih: batas huruf, jumlah baris per halaman, lama pemberitahuan tampil.',
          'Sebuah gambar pengganti, warna, atau ikon untuk keadaan yang tidak ada di rancangan.') +
        p('Tulis ketiganya. Di sebelahnya, tulis alasanmu waktu itu sejujur mungkin. “Karena contoh di dokumentasi begitu” adalah alasan yang sah untuk ditulis. “Lupa” juga.') +
        p('Kalau sulit menemukan, pancing dengan mengganggu layarnya. Matikan jaringan, kosongkan datanya, atau masukkan teks yang terlalu panjang. Semua yang muncul saat itu jarang berasal dari gambar rancangan.') },
      { id: 'sadar', title: 'Apakah ada yang menyadarinya?', body:
        p('Untuk setiap temuan, ingat reaksi orang. Jawabanmu biasanya jatuh ke salah satu dari ini:') +
        table(['Yang terjadi', 'Yang bisa kamu baca'],
          ['Langsung diprotes hari pertama', 'Ada yang peduli dan ada jalur untuk bicara'],
          ['Dipakai bertahun-tahun, tidak ada yang bertanya', 'Bisa jadi pas, bisa jadi orang terbiasa'],
          ['Ditiru di layar lain', 'Pilihanmu sudah menjadi aturan tanpa disepakati'],
          ['Kamu sendiri baru sadar sekarang', 'Kemungkinan ada lebih banyak lagi']) +
        p('Baris ketiga perlu perhatian khusus. Batas 20 huruf yang kamu pasang untuk nama barang di gudang bisa tersalin ke nama pelanggan, lalu ke alamat. Tidak ada yang pernah memutuskan bahwa 20 cocok untuk ketiganya.') },
      { id: 'peta', title: 'Seberat apa akibatnya?', body:
        quad('Menimbang keputusan yang kamu ambil sendiri', 'Yang disorot paling layak dibicarakan ulang dengan orang lain.',
          ['Mudah diubah', 'Sulit diubah'], ['Memengaruhi pemahaman', 'Hanya soal rupa'],
          [['Perbaiki segera', '“Terjadi kesalahan” tanpa penjelasan'], ['Bicarakan', 'Batas huruf yang memotong data tersimpan'], ['Biarkan', 'Warna ikon kosong'], ['Catat', 'Bentuk pengganti di puluhan layar']], 1) +
        p('Perhatikan contoh di kotak yang disorot. Memotong teks saat ditampilkan bisa dibatalkan kapan saja. Memotongnya sebelum disimpan membuat bagian yang hilang tidak bisa dikembalikan. Dua keputusan itu tampak serupa di layar dan sangat berbeda akibatnya.') +
        p('Kalau kamu ragu menaruhnya di mana, tanyakan apa yang harus dilakukan orang lain seandainya kamu berubah pikiran. Mengganti satu kalimat hanya merepotkanmu. Mengubah batas yang sudah dipakai laporan bulanan merepotkan banyak meja.') },
      { id: 'ulang', title: 'Kalau diputuskan lagi hari ini', body:
        p('Ambil satu keputusan dari kotak atas. Bayangkan orang yang melihatnya: seorang ibu yang mendaftarkan anaknya imunisasi dan membaca “Terjadi kesalahan”. Apa yang akan ia lakukan setelah itu?',
          'Sekarang tulis versi yang akan kamu pilih hari ini. Mungkin “Pendaftaran belum tersimpan. Periksa sambungan internet, lalu tekan Daftar lagi.” Bandingkan dengan versi lamanya. Selisih di antara keduanya menunjukkan pengetahuan yang kamu kumpulkan sejak itu, dan tidak perlu membuatmu malu pada versi pertama.') +
        story('Riwayat satu kalimat', 'Contoh perjalanan sebuah teks yang awalnya dipasang asal.',
          { at: 'Hari 1', title: '“Error”', text: 'Dipasang supaya programnya tidak diam.' },
          { at: 'Bulan 3', title: '“Terjadi kesalahan”', text: 'Diperhalus karena terdengar kasar.' },
          { at: 'Tahun 1', title: 'Ada yang mendaftar tiga kali', text: 'Orang tidak tahu apakah yang pertama masuk.', mood: 'down' },
          { at: 'Sekarang', title: 'Teks yang memberi tahu keadaannya', text: 'Menyebut apa yang tersimpan dan langkah berikutnya.', mood: 'up' }) +
        p('Kalau versi lama dan versi barumu ternyata sama, itu juga temuan yang baik. Pilihanmu waktu itu bertahan, dan sekarang kamu tahu alasannya. Tuliskan alasan itu supaya orang berikutnya tidak menggantinya hanya karena mengira tidak ada yang memikirkannya.') },
      { id: 'arti', title: 'Membaca pola jawabanmu', body:
        ul('Kalau semua keputusanmu berupa teks, mungkin tim belum punya orang yang biasa menulis kalimat untuk layar. Usulkan satu tempat bersama untuk menyimpannya.',
          'Kalau semuanya tentang keadaan kosong, kemungkinan rancangan yang kamu terima selalu berisi data penuh. Itu bahan percakapan dengan desainer.',
          'Kalau kamu sering memutuskan sendiri karena bertanya terasa lama, masalahnya ada pada jalur bertanya. Cari jalur yang lebih ringan, misalnya satu utas khusus.',
          'Kalau kamu sudah selalu mencatat dan mengabari, tinjau yang tertua. Alasan yang dulu benar bisa saja sudah kedaluwarsa.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Kirim satu temuanmu kepada desainer, satu saja, disertai potret dan kalimat ringan: “Ini kupilih sendiri dulu karena belum ada gambarnya. Kalau kamu yang memilih, jadinya bagaimana?”',
          'Dengarkan jawabannya sampai ke alasan. Dari satu percakapan pendek itu kamu bisa mendapat prinsip yang berlaku untuk banyak keputusan berikutnya. Kamu juga memberi tahu rekanmu bahwa ada wilayah yang selama ini tidak ia lihat, dan bahwa ia boleh ikut masuk ke sana.') },
    ],
  },
];
