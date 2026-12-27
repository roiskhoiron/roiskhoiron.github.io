import { p, ul, ol, b, pre, quote, table, vs, checks, story, chat, iceberg, screens, dots, fig, row, node, arr, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w38-01-dua-ribu-pendaftar-sebelas-datang',
    title: 'Dua Ribu Pendaftar, Sebelas yang Masih Datang',
    excerpt: 'Aplikasi bisa kosong selama berbulan-bulan tanpa satu pun alarm berbunyi. Begini cara membaca angka kecil di dasbor dan apa yang patut kamu lakukan dengannya.',
    tags: ['Pengguna aktif', 'Perawatan'],
    lead: 'Servernya sehat. Tidak ada galat, tidak ada keluhan, tagihannya wajar. Hanya ada satu angka yang janggal di dasbor, dan butuh beberapa saat sampai kamu berani membacanya dengan benar.',
    sections: [
      { id: 'tenang', title: 'Sunyi yang disangka sehat', body:
        p('Bayangkan sebuah aplikasi untuk komunitas tanaman hias. Orang bertukar setek, memamerkan daun baru, dan mengatur pertemuan bulanan. Kamu yang membuatnya, beberapa tahun lalu. Sekarang kamu hanya bertemu dengannya lewat tagihan server.',
          'Selama ini tidak ada kabar buruk, jadi kamu menyimpulkan semuanya berjalan. Kesimpulan itu masuk akal, karena hampir semua alat pemantauan memang dirancang untuk berteriak ketika terjadi ' + b('sesuatu') + '. Server penuh, permintaan gagal, pembayaran macet. Tidak ada yang berteriak ketika tidak terjadi apa-apa.',
          'Padahal aplikasi yang ditinggalkan terlihat sangat sehat dari sudut pandang mesin. Prosesornya santai. Responsnya cepat. Galatnya nol, sebab tidak ada orang yang cukup lama di dalam untuk menemukan galat. Lalu suatu pagi kamu membuka halaman pemakaian dan membaca: sebelas pengguna aktif dalam tiga puluh hari.') },
      { id: 'dua-angka', title: 'Dua angka yang menceritakan hal berbeda', body:
        p('Kalau ada yang bertanya seberapa besar aplikasimu, angka yang keluar biasanya jumlah pendaftar. Dua ribu anggota. Kalimat itu benar, dan akan tetap benar walaupun semuanya sudah pergi. Jumlah pendaftar mencatat seluruh orang yang pernah tertarik sepanjang sejarah.',
          'Pengguna aktif menjawab pertanyaan yang lebih sempit: berapa orang yang datang belakangan ini? Angka ini bisa turun, dan karena itu berguna.') +
        dots('Seberapa jujur tiap angka tentang bulan ini', 'Penilaian kasar untuk membandingkan, tanpa hitungan ilmiah di baliknya.',
          ['Jumlah pendaftar', 1, 'Hanya bisa bertambah, kecuali akun dihapus.'],
          ['Jumlah unduhan', 1, 'Mencatat rasa ingin tahu, termasuk yang langsung menghapus.'],
          ['Pengguna aktif 30 hari', 4, 'Turun ketika orang berhenti datang.'],
          ['Orang yang membuat sesuatu', 5, 'Menunjukkan siapa yang masih mendapat manfaat.']) },
      { id: 'proses', title: 'Bagaimana dua ribu menjadi sebelas', body:
        p('Hampir tidak pernah ada satu hari yang bisa disalahkan. Seorang anggota membuat grup pesan untuk mengatur satu pertemuan, karena lebih praktis. Pertemuan berikutnya memakai grup yang sama. Foto tanaman ikut pindah, lalu pertanyaan soal hama, lalu jadwal tukar setek.') +
        story('Kepergian yang tidak diumumkan', 'Contoh perjalanan. Tidak satu pun langkah ini mengirim pemberitahuan kepada pembuatnya.',
          { at: 'Awal', title: 'Semua ada di aplikasi', text: 'Foto, jadwal, dan tanya jawab berkumpul di satu tempat.', mood: 'up' },
          { at: 'Bulan 8', title: 'Grup pesan pertama', text: 'Dibuat untuk satu acara saja, begitu rencananya.' },
          { at: 'Bulan 14', title: 'Jawaban makin lama', text: 'Pertanyaan di aplikasi baru dibalas setelah berhari-hari.', mood: 'down' },
          { at: 'Bulan 20', title: 'Pertanyaan tanpa jawaban', text: '“Pertemuannya jadi?” Tidak ada yang membalas.', tag: 'titik sepi', mood: 'down' }) +
        p('Perhatikan bahwa setiap orang mengambil keputusan yang wajar. Mereka mengikuti tempat teman-temannya berada. Saat separuh percakapan sudah pindah, separuh sisanya makin tidak berguna, dan perpindahannya bertambah cepat dengan sendirinya.') +
        p('Setiap langkah juga punya pasangan di sisi aplikasi yang tidak kamu lihat. Pengunggah foto yang rajin berhenti karena fotonya tidak lagi dikomentari. Pengurus berhenti menulis pengumuman karena harus menulisnya dua kali. Yang tertinggal adalah orang yang datang karena kebiasaan, dan kebiasaan pun perlahan pudar.') },
      { id: 'baca', title: 'Membaca angka kecil tanpa panik', body:
        p('Angka sebelas belum memerintahkan apa pun. Sebelum menyimpulkan, pastikan tiga hal.') +
        ol(b('Hitungannya benar.') + ' Pelacak pemakaian kadang rusak setelah pembaruan, atau tidak menghitung orang yang menolak dilacak. Cocokkan dengan catatan masuk di server.',
          b('Jendelanya cocok.') + ' Aplikasi pendaftaran siswa baru wajar kosong di bulan Oktober. Untuk kegiatan musiman, bandingkan dengan musim yang sama tahun lalu.',
          b('Orangnya sungguhan.') + ' Akunmu, akun rekan setim, dan HP uji sering ikut terhitung. Pada angka ribuan mereka tidak terasa, pada angka sebelas mereka mengubah cerita.') +
        p('Setelah itu, buka aplikasinya sebagai pengunjung biasa. Lihat unggahan paling atas dan tanggalnya. Cari pertanyaan yang belum dijawab. Lima menit di sana biasanya lebih mengena daripada grafik mana pun, karena kamu melihat apa yang dilihat orang terakhir sebelum mereka memutuskan pergi.') +
        p('Hasilnya bisa mengejutkan ke dua arah. Kadang sebelas ternyata empat, setelah akun tim dikeluarkan. Kadang sebelas ternyata seratus, karena pelacaknya berhenti mengirim data sejak pembaruan terakhir. Keduanya mengubah langkahmu berikutnya, jadi pemeriksaan ini tidak boleh dilewati.') },
      { id: 'perasaan', title: 'Sedih dan lega boleh datang bersamaan', body:
        p('Kalau kamu yang membuatnya dari nol, angka itu terasa pribadi. Ada malam-malam yang kamu habiskan, ada acara ramai yang dulu diatur lewat layar buatanmu. Wajar kalau tanganmu ingin menutup halamannya dan kembali sarapan.',
          'Ada juga rasa lega kecil yang mungkin membuatmu bersalah: barangkali kamu boleh berhenti. Dua perasaan itu tidak perlu dibereskan hari ini. Yang penting, jangan biarkan keduanya memutuskan sendiri. Sedih mendorong orang menunda tanpa batas, lega mendorong orang mematikan server malam itu juga. Dua-duanya melewatkan sebelas orang yang masih datang.') },
      { id: 'mulai', title: 'Yang cukup dikerjakan sekarang', body:
        p('Tulis angkanya beserta tanggal hari ini. Tulis juga angka enam bulan lalu kalau masih tersedia. Lalu pasang pengingat bulanan untuk melihatnya lagi, sekalian ketika tagihan datang.',
          'Kebiasaan sekecil itu mengubah posisimu. Kamu tidak lagi menjadi orang terakhir yang tahu, dan percakapan tentang nasib aplikasinya bisa dimulai ketika masih banyak pilihan. Batasnya juga perlu diakui: angka memberi tahu berapa orang yang tersisa, tetapi diam soal siapa mereka dan mengapa mereka bertahan. Untuk itu kamu harus bertanya langsung.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w38-02-pertanyaan-yang-tak-dijawab',
    title: 'Pertanyaan Sembilan Bulan Lalu yang Belum Dijawab',
    excerpt: 'Kamu membuka dasbor karena salah tekan dan menemukan aplikasimu hampir kosong. Sepuluh menit pertama menentukan apakah temuan itu berguna atau dilupakan.',
    tags: ['Pengguna aktif', 'Komunitas'],
    lead: '“Jadwal rondanya masih yang ini?” Seorang warga menulisnya di aplikasi RT buatanmu. Tanggalnya sembilan bulan lalu. Kolom balasannya kosong, dan kamu baru membacanya sekarang.',
    sections: [
      { id: 'momen', title: 'Kamu datang untuk urusan lain', body:
        p('Awalnya kamu hanya ingin membayar tagihan server. Jari menekan menu yang salah, dan muncullah halaman pemakaian yang sudah lama tidak dibuka. Angkanya begitu kecil sampai kamu mengira grafiknya belum selesai dimuat. Kamu memuat ulang. Tetap sama.',
          'Maka kamu membuka aplikasinya. Jadwal ronda paling atas berasal dari musim hujan yang lalu. Di bawahnya ada pertanyaan warga tadi, sendirian.') +
        screens('Yang dilihat warga terakhir', 'Aplikasinya tidak rusak. Itu yang membuatnya sulit disadari dari jauh.',
          { name: 'Jadwal', state: 'ok', text: 'Ronda, sembilan bulan lalu' },
          { name: 'Tanya warga', state: 'empty', text: 'Satu pertanyaan, nol balasan', button: 'Balas' }) },
      { id: 'terjadi', title: 'Apa yang sedang kamu lihat', body:
        p('Halaman itu terasa seperti kegagalan mendadak. Kenyataannya, kamu baru saja melihat ujung dari proses panjang yang selama ini tidak punya alarm. Warga sudah lama mengatur ronda lewat grup pesan. Pos kampling menempel jadwal kertas. Tidak ada yang berniat meninggalkan aplikasimu, dan karena itu tidak ada yang merasa perlu memberi tahu.',
          'Pertanyaan yang tidak dijawab punya arti khusus. Orang itu masih percaya aplikasinya hidup, cukup percaya untuk mengetik di sana. Setelah hening berhari-hari, ia belajar bahwa tempat itu kosong. Kemungkinan besar ia tidak akan mencoba lagi, dan ia bercerita kepada tetangganya dengan satu kalimat pendek: “Itu sudah tidak dipakai.”') +
        p('Bayangkan juga akibat praktisnya. Kalau jadwal di aplikasi menyebut hari Rabu dan jadwal di pos menyebut hari Jumat, ada kemungkinan seseorang berjaga sendirian pada malam yang salah. Informasi basi yang tampil rapi lebih berbahaya daripada halaman kosong, sebab orang mempercayainya. Itulah alasan temuan ini layak ditanggapi malam ini, walaupun aplikasinya sendiri sudah sepi berbulan-bulan.') },
      { id: 'tanda', title: 'Petunjuk yang sebenarnya sudah lama ada', body:
        p('Kalau kamu menengok ke belakang, biasanya ada beberapa isyarat yang lewat begitu saja.') +
        ul('Kamu tidak ingat kapan terakhir menerima keluhan. Aplikasi yang dipakai hampir selalu dikeluhkan.',
          'Pernah ada gangguan beberapa jam, dan tidak seorang pun bertanya.',
          'Kamu sendiri mengecek jadwal ronda dari foto di grup.',
          'Permintaan fitur berhenti datang, dan waktu itu kamu merasa lega.') +
        p('Isyarat ketiga paling telak. Pembuat yang tidak memakai buatannya sendiri biasanya sudah tahu jawabannya, hanya belum mengucapkannya.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Ada dua godaan: menutup halaman itu, atau langsung merancang fitur baru supaya ramai lagi. Tahan keduanya sebentar dan kerjakan yang kecil dulu.') +
        ol(b('Ambil gambar layarnya.') + ' Simpan angka dan tanggalnya. Besok ingatanmu akan membulatkannya ke arah yang lebih nyaman.',
          b('Balas pertanyaan itu.') + ' Terlambat sembilan bulan tetap lebih baik daripada kosong. Katakan jadwal terbaru ada di mana.',
          b('Periksa informasi yang bisa menyesatkan.') + ' Jadwal lama yang masih terpajang bisa membuat orang datang pada malam yang salah. Beri tanda bahwa itu sudah tidak berlaku.',
          b('Buang akunmu sendiri dari hitungan.') + ' Lihat berapa yang tersisa.',
          b('Tulis satu kalimat di catatan.') + ' Misalnya: “Tanggal sekian, aktif sembilan orang, jadwal terakhir dibuat bulan Maret.”') +
        chat('Balasan yang terlambat', 'Pendek, jujur, dan langsung menolong orang yang bertanya.',
          { who: 'Warga', text: 'Jadwal rondanya masih yang ini?' },
          { who: 'Kamu', text: 'Maaf, pertanyaan ini baru saya baca. Jadwal terbaru sekarang ditempel di pos dan dibagikan di grup RT. Yang di sini sudah tidak berlaku.', me: true },
          { who: 'Kamu', text: 'Boleh tahu, Bapak/Ibu masih memakai aplikasi ini untuk apa?', me: true }) +
        p('Pertanyaan di akhir balasan itu penting. Kamu sedang berbicara dengan satu dari sedikit orang yang masih datang, dan ia mungkin satu-satunya yang bisa menjelaskan apa yang masih dicari di sana.') },
      { id: 'jangan', title: 'Yang sebaiknya tidak dilakukan malam ini', body:
        p('Jangan mematikan apa pun. Kamu belum tahu siapa sembilan orang itu. Bisa jadi salah satunya bendahara yang masih menyimpan catatan iuran di sana.',
          'Jangan juga mengirim pemberitahuan massal berisi “Kami kangen kamu!” kepada semua orang yang pernah mendaftar. Sebagian besar sudah punya cara lain yang bekerja dengan baik. Pesan seperti itu membuat mereka menghapus aplikasinya, sekaligus mengingatkan bahwa nomor telepon mereka masih kamu simpan.',
          'Dan jangan mencari siapa yang salah. Pak RT memakai grup karena lebih cepat. Warga mengikuti Pak RT. Kamu sibuk dengan pekerjaan lain. Semua alasan itu wajar.') },
      { id: 'besok', title: 'Besok, dengan kepala lebih dingin', body:
        p('Ajak bicara satu orang yang dulu rajin memakai aplikasinya. Pertanyaannya sederhana: “Sekarang urusan ronda diatur lewat apa, dan apa yang lebih enak di sana?” Kamu akan mendapat cerita tentang kebiasaan yang sudah berubah, dan itu bahan yang jauh lebih baik daripada tebakan.',
          'Dari sana baru terlihat pilihannya. Mungkin ada satu bagian yang masih berguna. Mungkin tidak ada. Yang jelas, temuan ini sudah berhenti menjadi kejutan dan berubah menjadi bahan keputusan. Kalau ternyata angka kecil itu berasal dari pelacak yang rusak, kamu pun hanya kehilangan sepuluh menit.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w38-03-pelanggan-pergi-tanpa-pamit',
    title: 'Orang Pergi Satu per Satu, Tanpa Pamit',
    excerpt: 'Keluhan terdengar, kepergian tidak. Pahami mengapa pembuat aplikasi sering menjadi orang terakhir yang tahu, dan angka mana yang memberi tahu lebih awal.',
    tags: ['Pengguna aktif', 'Metrik'],
    lead: 'Penjual bubur ayam jarang mendengar kalimat “mulai besok saya tidak beli di sini lagi”. Ia hanya merasa pagi ini sedikit lebih longgar daripada dulu.',
    sections: [
      { id: 'bubur', title: 'Gerobak yang pelan-pelan lengang', body:
        p('Pelanggan yang kecewa berat mungkin mengomel. Sisanya sekadar mengubah kebiasaan. Yang satu pindah kantor, yang satu mulai sarapan di rumah, yang satu menemukan penjual lain di dekat halte. Tidak ada yang merasa berutang penjelasan kepada penjual bubur.',
          'Dari balik gerobak, perubahan itu nyaris tidak terbaca. Hari ini berkurang satu mangkuk, dan kemarin toh sempat ramai karena hujan. Penjual baru sadar ketika suatu hari separuh panci harus dibawa pulang. Ia mengira itu terjadi pada hari tersebut.',
          'Aplikasi mengalami hal yang sama, dengan satu perbedaan. Penjual bubur setidaknya melihat bangku kosong. Pembuat aplikasi hanya melihat server yang tetap menyala.') },
      { id: 'prinsip', title: 'Kepergian tidak mengirim sinyal', body:
        p('Sebagian besar informasi yang sampai kepadamu dikirim oleh orang yang masih bertahan. Laporan kerusakan, ulasan, permintaan fitur, semuanya membutuhkan sedikit kepedulian. Orang yang sudah selesai dengan aplikasimu tidak punya alasan untuk mengeluarkan tenaga itu.',
          'Akibatnya, suara yang kamu dengar makin tidak mewakili keadaan. Ketika tinggal sedikit yang tersisa, mereka biasanya yang paling sabar, sehingga kotak masukmu justru terasa makin damai.') +
        iceberg('Suara dan kenyataan', 'Yang diam jauh lebih banyak, dan mereka pergi tanpa menutup pintu dengan keras.', 'Dua keluhan bulan ini',
          'Orang yang membuka, lalu lupa', 'Orang yang pindah bersama temannya', 'Orang yang ganti HP dan tidak memasang lagi', 'Orang yang kebutuhannya sudah selesai') },
      { id: 'pendaftar', title: 'Mengapa jumlah pendaftar menipu', body:
        p('Total pendaftar adalah angka kumulatif. Ia seperti buku tamu: halamannya bertambah, tidak pernah berkurang. Grafiknya selalu naik atau mendatar, dan grafik seperti itu enak dipajang di presentasi.',
          'Pengguna aktif berperilaku seperti jumlah orang di dalam ruangan. Ia bisa turun walaupun buku tamunya terus terisi.') +
        table(['Bulan contoh', 'Total pendaftar', 'Aktif 30 hari'],
          ['Januari', '1.800', '620'],
          ['April', '1.900', '340'],
          ['Juli', '1.960', '120'],
          ['Oktober', '1.990', '35']) +
        p('Baca dua kolom itu terpisah dan kamu mendapat dua cerita bertolak belakang. Kolom tengah bercerita tentang pertumbuhan. Kolom kanan bercerita tentang orang-orang yang keluar lebih cepat daripada yang masuk.') },
      { id: 'definisi', title: '“Aktif” perlu kamu definisikan sendiri', body:
        p('Kata aktif kelihatannya jelas, padahal bisa berarti banyak hal. Apakah orang yang terbuka aplikasinya karena menyentuh notifikasi sudah aktif? Bagaimana dengan orang yang masuk otomatis di latar belakang?',
          'Definisi yang baik mengikuti alasan aplikasinya ada. Untuk aplikasi catatan belanja, aktif berarti menambah atau mencoret barang. Untuk aplikasi baca, aktif berarti membuka satu tulisan. Pilih tindakan yang membuktikan orang mendapat manfaat, lalu jangan mengubah definisinya setiap bulan. Angka yang definisinya berpindah-pindah tidak bisa dibandingkan dengan dirinya sendiri.') +
        fig('Dari pertanyaan ke definisi', 'Kotak yang disorot adalah bagian yang paling sering dilewati.',
          row(node('Untuk apa aplikasinya', 'Mencatat belanja'), arr(), node('Tindakan bermanfaat', 'Mencoret barang', true), arr(), node('Aktif', 'Mencoret minimal sekali dalam 30 hari'))) +
        p('Tuliskan definisinya di sebelah angkanya, satu kalimat saja. Enam bulan lagi, kamu atau penggantimu akan membaca angka itu tanpa mengingat apa yang dihitung. Banyak perdebatan soal ramai atau sepi sebenarnya perdebatan tentang dua definisi yang berbeda, dan keduanya bisa sama-sama benar.') },
      { id: 'irama', title: 'Irama mengecek yang masuk akal', body:
        p('Sebulan sekali cukup untuk kebanyakan aplikasi kecil. Setiap hari terlalu gaduh, karena hujan dan tanggal merah ikut menggerakkan grafik. Setahun sekali terlalu lambat, sebab kebiasaan orang bisa pindah seluruhnya dalam beberapa bulan.',
          'Tempelkan kegiatan ini pada rutinitas yang sudah ada, misalnya hari pembayaran server. Satu baris berisi tanggal dan angka sudah memadai. Yang kamu cari adalah arah selama beberapa bulan berturut-turut, sementara naik turunnya satu bulan boleh diabaikan.') +
        p('Kalau tiga bulan berturut-turut turun, jangan menunggu bulan keempat untuk memastikan. Hubungi dua atau tiga orang yang baru saja berhenti. Ingatan mereka masih segar, dan mereka masih bisa menyebutkan alat apa yang sekarang dipakai. Setahun kemudian, jawabannya tinggal “lupa, sudah lama”.') },
      { id: 'batas', title: 'Tempat prinsip ini berhenti berlaku', body:
        p('Ada aplikasi yang memang jarang dibuka dan tetap penting. Aplikasi klaim asuransi mungkin dipakai sekali dalam beberapa tahun. Panduan pertolongan pertama sebaiknya malah tidak pernah dibutuhkan. Menghitung pemakaian tiga puluh hari untuk alat semacam itu akan memberi kesan sekarat yang keliru.',
          'Untuk kasus seperti itu, ubah pertanyaannya: ketika kebutuhannya muncul, apakah orang datang ke sini dan berhasil menyelesaikannya?',
          'Penurunan juga tidak otomatis memberi tahu sebabnya. Orang bisa pergi karena kecewa, karena pindah, atau karena urusannya sudah beres. Grafik hanya mengatakan kapan kamu harus mulai bertanya. Semakin awal kamu mulai, semakin banyak orang yang masih bisa menjawab.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w38-04-mitos-sepi-berarti-jelek',
    title: 'Mitos: “Sepi Berarti Aplikasinya Jelek”',
    excerpt: 'Aplikasi yang ditinggalkan sering dianggap bukti kegagalan pembuatnya. Padahal ada alat yang sepi karena tugasnya tuntas. Kenali bedanya sebelum menghakimi.',
    tags: ['Pola pikir', 'Perawatan'],
    lead: 'Sehari setelah festival, lapangan kembali menjadi lapangan. Tidak ada yang berdiri di sana sambil menggelengkan kepala dan berkata bahwa panggungnya pasti buruk, buktinya sekarang kosong.',
    sections: [
      { id: 'terasa', title: 'Mengapa kesimpulan itu terasa benar', body:
        p('Di dunia aplikasi, ramai dianggap nilai rapor. Kita memamerkan jumlah unduhan, membandingkan bintang, dan mendengar cerita sukses yang isinya grafik menanjak. Dengan ukuran seperti itu, grafik menurun otomatis terbaca sebagai nilai merah.',
          'Ada juga alasan yang lebih pribadi. Kamu menaruh selera dan akhir pekanmu di dalamnya. Ketika orang berhenti datang, rasanya mereka menolak kamu. Pikiran lalu sibuk mencari cacat: warnanya kuno, menunya membingungkan, harusnya dulu pakai teknologi lain. Selalu ada cacat yang bisa ditemukan, sehingga dugaannya terasa terbukti.') },
      { id: 'sebab', title: 'Sepi punya banyak sebab', body:
        p('Ambil contoh aplikasi panduan festival kuliner kota: peta tenda, jadwal pentas, dan daftar menu. Selama tiga hari dibuka ribuan kali, lalu nyaris nol. Kalau aplikasi ini tetap ramai dua bulan kemudian, justru ada yang aneh.') +
        table(['Yang terjadi', 'Contoh', 'Ada yang perlu diperbaiki?'],
          ['Tugasnya selesai', 'Festival usai, pemilihan ketua kelas rampung', 'Tidak'],
          ['Orangnya berpindah tahap', 'Anak lulus, bayi tidak lagi butuh jadwal menyusu', 'Tidak'],
          ['Kebiasaan bergeser', 'Obrolan pindah ke grup pesan', 'Belum tentu'],
          ['Alatnya mengecewakan', 'Sering gagal menyimpan, lambat dibuka', 'Ya']) +
        p('Hanya baris terakhir yang menilai mutu buatanmu. Tiga lainnya bercerita tentang hidup orang yang bergerak maju, dan aplikasi yang bagus sekalipun tidak bisa mencegahnya.') +
        p('Kebiasaan yang bergeser paling sulit dinilai. Pengunjung festival tahun ini mungkin mencari jadwal di media sosial panitia karena sudah ada di sana untuk melihat foto. Aplikasimu tidak menjadi lebih buruk. Jalan yang lebih pendek muncul di sebelahnya, dan orang mengikuti jalan yang lebih pendek.') },
      { id: 'harga', title: 'Harga dari salah menyimpulkan', body:
        p('Keyakinan ini merugikan ke dua arah. Yang pertama, kamu memperbaiki hal yang tidak rusak. Tampilan festival dirombak, notifikasi ditambah, tenaga habis untuk mengundang orang ke acara yang sudah selesai.',
          'Yang kedua lebih halus. Karena menutup terasa seperti mengaku gagal, kamu menundanya. Aplikasinya dibiarkan terbuka dengan jadwal tahun lalu, dan pengunjung baru mengira acaranya masih berlangsung. Rasa malu itu akhirnya ditanggung orang lain.') +
        vs('Dua cara membaca ruangan kosong', 'Sepi sebagai vonis', 'Sepi sebagai kabar',
          ['Siapa yang salah?', 'Apa yang berubah pada mereka?'],
          ['Tambah fitur supaya ramai', 'Cek apakah tugasnya sudah tuntas'],
          ['Malu, jadi disembunyikan', 'Diceritakan apa adanya'],
          ['Ditunda tanpa batas', 'Dibongkar dengan rapi']) },
      { id: 'periksa', title: 'Cara membedakan tanpa menebak', body:
        p('Kamu tidak perlu memilih versi yang paling menghibur. Ada jejak yang bisa diperiksa.') +
        ul(b('Lihat kapan orang pergi.') + ' Kalau kebanyakan berhenti pada kunjungan pertama atau kedua, mereka tidak menemukan yang dicari. Kalau berhenti setelah berbulan-bulan memakai, ceritanya lain.',
          b('Lihat tindakan terakhirnya.') + ' Berhenti tepat setelah pesan galat berbeda artinya dengan berhenti setelah menyelesaikan sesuatu.',
          b('Tanya ke mana mereka pindah.') + ' “Sekarang pakai apa untuk urusan itu?” Kalau jawabannya aplikasi sejenis yang lebih lancar, dengarkan alasannya. Kalau jawabannya “sudah tidak perlu”, kamu mendapat kabar baik.') +
        p('Tiga atau empat percakapan biasanya sudah memberi arah. Jangan memancing pujian. Tanyakan kejadian terakhir ketika mereka memakainya, lalu diam dan dengarkan.') +
        p('Kalau aplikasinya sudah terlalu sepi untuk dianalisis, kamu masih punya ulasan lama, surel dukungan, dan ingatan orang yang dulu ikut mengurus. Kumpulkan sebentar, lalu cari keluhan yang muncul berulang. Satu keluhan yang disebut lima orang berbeda jauh lebih berarti daripada lima keluhan yang masing-masing disebut sekali.') },
      { id: 'benar', title: 'Kapan mitos ini benar', body:
        p('Kadang aplikasinya memang mengecewakan, dan menghibur diri dengan kalimat “tugasnya sudah selesai” hanya menutupi pelajaran yang berharga. Kebutuhannya masih ada, orangnya masih ada, dan mereka semua memakai alat lain. Itu tanda yang cukup jelas.',
          'Kalau ini yang kamu temukan, catat sebabnya secara konkret. “Butuh sebelas ketukan untuk memesan” bisa dipakai di proyek berikutnya. “Aplikasiku jelek” tidak bisa dipakai untuk apa pun.',
          'Perlu diingat bahwa mengetahui sebabnya tidak mewajibkanmu memperbaiki. Bisa saja alat lain sudah melayani mereka dengan baik, dan akhir pekanmu lebih berguna di tempat lain.') +
        p('Bisa juga keduanya benar sekaligus. Panduan festival itu selesai tugasnya, dan petanya memang membuat orang tersesat. Akui dua-duanya, sebab pelajaran tentang peta akan berguna untuk festival berikutnya.') },
      { id: 'ganti', title: 'Kalimat pengganti', body:
        quote('“Alat ini pernah berguna untuk siapa, dan apakah mereka masih membutuhkannya?”') +
        p('Pertanyaan itu mengeluarkanmu dari ruang sidang. Ia mengakui masa ketika aplikasinya bekerja, lalu mengajak melihat keadaan sekarang. Tenda festival juga dinilai dari tiga hari ia melindungi orang dari hujan. Setelah acaranya usai, pekerjaan yang tersisa adalah membongkarnya tanpa meninggalkan pasak di rumput, supaya tidak ada yang tersandung.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w38-05-empat-angka-cek-denyut',
    title: 'Empat Angka untuk Mengecek Denyut Aplikasi',
    excerpt: 'Cara sederhana mengetahui apakah sebuah aplikasi masih hidup: empat angka, satu kueri, satu catatan bulanan. Lengkap dengan contoh dari perpustakaan sekolah.',
    tags: ['Metrik', 'Praktik'],
    lead: 'Pemeriksaan ini selesai sebelum kopimu habis. Hasilnya empat angka yang bisa kamu bandingkan bulan demi bulan, tanpa alat analitik mahal.',
    sections: [
      { id: 'empat', title: 'Empat angka dan alasan masing-masing', body:
        ol(b('Pengguna aktif tiga puluh hari terakhir.') + ' Menjawab “masih ada orang di dalam?”',
          b('Angka yang sama enam bulan lalu.') + ' Menjawab “arahnya ke mana?” Dua puluh orang yang dulunya lima berbeda jauh dari dua puluh yang dulunya empat ratus.',
          b('Tanggal terakhir seseorang membuat sesuatu.') + ' Membuka aplikasi bisa terjadi karena salah sentuh. Membuat catatan, pesanan, atau unggahan butuh niat.',
          b('Tanggal terakhir ada pertanyaan yang dijawab.') + ' Menjawab “masih ada tuan rumahnya?”') +
        p('Angka ketiga dan keempat sering lebih jujur daripada yang pertama. Sebuah tempat bisa punya pengunjung tanpa punya kehidupan.') },
      { id: 'contoh', title: 'Contoh: aplikasi pinjam buku di sekolah', body:
        p('Misalkan kamu merawat aplikasi peminjaman buku untuk sebuah SMP. Siswa mencari judul, memesan, lalu mengambilnya di perpustakaan. Tentukan dulu tindakan yang dianggap aktif. Di sini paling masuk akal: memesan atau mengembalikan buku. Sekadar membuka halaman depan tidak dihitung.',
          'Kalau aktivitasnya tersimpan di basis data, satu kueri pendek sudah cukup. Contoh dalam gaya PostgreSQL:') +
        pre("SELECT count(DISTINCT user_id)\nFROM peminjaman\nWHERE dibuat_pada >= now() - interval '30 days'\n  AND user_id NOT IN (\n    SELECT id FROM users\n    WHERE peran IN ('tim', 'uji')\n  );") +
        p('Untuk angka enam bulan lalu, geser jendelanya: dari 210 sampai 180 hari yang lalu. Tanggal terakhir cukup dengan mengambil nilai terbesar dari kolom waktu. Jalankan pada salinan data atau akun yang hanya bisa membaca, supaya salah ketik tidak berubah menjadi musibah.') +
        p('Untuk aplikasi yang memakai penyimpanan berkas atau spreadsheet, caranya sama walaupun tanpa kueri. Urutkan kolom tanggal, sorot baris yang jatuh dalam tiga puluh hari terakhir, lalu hitung nama yang berbeda. Untuk seratusan baris, pekerjaan ini selesai dalam beberapa menit dan hasilnya sama sahnya.') },
      { id: 'bersih', title: 'Keluarkan yang bukan pengguna', body:
        p('Pada aplikasi besar, beberapa akun uji tidak terasa. Pada aplikasi yang hampir kosong, mereka bisa menjadi setengah dari hitungan. Periksa daftar ini sebelum mempercayai angkanya.') +
        checks('Sudah dikeluarkan dari hitungan?',
          'Akunmu sendiri dan akun rekan setim.',
          'HP uji, termasuk yang tergeletak di laci dan masih menyala.',
          'Akun demo untuk presentasi atau peninjau toko aplikasi.',
          'Pekerjaan otomatis yang memakai akun pengguna, seperti sinkronisasi malam.',
          'Bot dan alat pemantau yang membuka halaman tiap beberapa menit.') +
        p('Kalau tidak ada penanda peran di tabel pengguna, tulis daftar akunnya di catatan. Untuk belasan orang, memeriksa nama satu per satu malah lebih cepat daripada membuat penyaring yang cerdas.') },
      { id: 'catatan', title: 'Isi catatannya', body:
        p('Hasil pemeriksaan perpustakaan tadi, dengan angka contoh:') +
        table(['Yang dicek', 'Hasil', 'Bacaan'],
          ['Aktif 30 hari', '14 siswa', 'Setelah tiga akun uji dikeluarkan'],
          ['Aktif enam bulan lalu', '96 siswa', 'Turun tajam'],
          ['Pesanan terakhir', '9 hari lalu', 'Masih ada yang memakai'],
          ['Pertanyaan terakhir dijawab', '5 bulan lalu', 'Petugasnya sudah tidak membuka']) +
        p('Baris terakhir paling menarik. Siswa masih memesan, tetapi tidak ada yang menanggapi. Sangat mungkin penurunan jumlah siswa adalah akibat, dan penyebabnya ada di meja petugas. Percakapan berikutnya jelas ditujukan kepada siapa.') +
        p('Biasakan menulis kolom bacaan dengan kalimat pendek, walaupun terasa berlebihan. Angka 14 tanpa keterangan akan membingungkan siapa pun yang membukanya semester depan. Dengan keterangan, orang tahu bahwa akun uji sudah dikeluarkan dan tidak perlu menghitung ulang dari awal.') },
      { id: 'arti', title: 'Dari angka ke langkah', body:
        fig('Membaca hasilnya', 'Hanya untuk menentukan percakapan berikutnya. Keputusan besar menunggu jawaban orang.',
          row(ask('Ada yang membuat sesuatu bulan ini?'), arr('ya'), node('Bandingkan arah', 'Stabil: lanjutkan. Turun: tanya sebabnya.')),
          row(ask('Tidak ada?'), arr('maka'), node('Cari orangnya', 'Siapa yang masih membuka, dan untuk apa?', true))) +
        p('Jangan memasang batas kaku seperti “di bawah lima puluh harus ditutup”. Aplikasi internal untuk enam petugas gudang bisa sangat hidup dengan enam pengguna. Bandingkan dengan jumlah orang yang memang seharusnya memakai.') },
      { id: 'rutin', title: 'Supaya terjadi lagi bulan berikutnya', body:
        p('Simpan kuerinya di tempat yang mudah ditemukan, satu berkas dengan catatan hasilnya. Tambahkan satu baris setiap bulan dan biarkan baris lama. Setelah setengah tahun, kamu punya cerita yang tidak bisa diberikan oleh satu angka pun.',
          'Hindari membangun dasbor indah untuk ini. Membuat dasbor adalah cara yang menyenangkan untuk menunda membaca isinya. Kalau aplikasimu tidak menyimpan catatan aktivitas sama sekali, mulai dari tanggal data terakhir dibuat. Itu hampir selalu tersedia, dan sering kali sudah menjawab sebagian besar pertanyaannya.',
          'Satu catatan soal privasi: kamu butuh jumlah, jadi jangan menyalin nama siswa ke catatan yang dibagikan.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w38-06-kapan-kamu-sadar-sudah-sepi',
    title: 'Sejak Kapan Buatanmu Sepi, dan Siapa yang Tahu Duluan?',
    excerpt: 'Lima pertanyaan untuk menengok buatanmu yang dulu ramai: tanda pertama, orang yang pertama tahu, perasaan yang muncul, dan satu langkah yang bisa diambil.',
    tags: ['Refleksi diri', 'Pengguna aktif'],
    lead: 'Pilih satu buatanmu yang pernah ramai. Boleh situs, bot, spreadsheet bersama, atau buletin kantor. Siapkan kertas, karena jawaban pertama yang muncul di kepala biasanya sudah dirapikan.',
    sections: [
      { id: 'tanda', title: 'Pertanyaan 1: Apa tanda pertamanya?', body:
        p('Jangan jawab dengan tanggal kamu menyadarinya. Mundurlah lebih jauh, ke hal kecil yang waktu itu terasa biasa. Balasan yang makin lambat. Satu orang rajin yang berhenti menyapa. Server yang mati dua hari dan tidak seorang pun bertanya.') +
        table(['Kalau jawabanmu', 'Kemungkinan artinya'],
          ['Tahu dari angka', 'Kamu punya alat ukur. Cek apakah kamu membukanya cukup sering.'],
          ['Tahu dari seseorang', 'Ada hubungan yang masih hidup. Rawat orang itu, ia sumber terbaikmu.'],
          ['Tahu karena rusak dan tidak ada yang protes', 'Selama ini kamu mengandalkan keluhan sebagai tanda kehidupan.'],
          ['Baru tahu sekarang', 'Tidak apa-apa. Hari ini hari pertama kamu punya data.']) +
        p('Tuliskan jarak antara tanda pertama dan hari kamu sadar. Jarak itu yang ingin dipendekkan. Banyak orang kaget menemukan jaraknya hampir setahun.') +
        p('Kalau tidak ingat tanda apa pun, buka percakapan lama tentang buatanmu dan gulir ke belakang. Perhatikan kapan jarak antarpesan mulai melebar. Titik itu biasanya lebih awal daripada yang kamu kira, dan melihatnya dengan mata sendiri lebih meyakinkan daripada mengingat-ingat.') },
      { id: 'duluan', title: 'Pertanyaan 2: Siapa yang tahu lebih dulu?', body:
        p('Hampir selalu ada yang tahu sebelum kamu. Admin grup, petugas di meja depan, teman yang diam-diam sudah pindah. Mereka tidak berniat menyembunyikan. Mereka mungkin mengira kamu sudah tahu, atau tidak tega menyampaikannya.',
          'Kalau kamu bisa menyebut namanya, pikirkan mengapa kabarnya tidak sampai. Pernahkah kamu bertanya? Pernahkah kamu terlihat tersinggung ketika seseorang memberi masukan? Kalau kamu tidak bisa menyebut satu nama pun, itu juga jawaban. Artinya kamu membuat sesuatu untuk orang-orang yang tidak kamu ajak bicara.') +
        p('Pikirkan juga apa yang kamu lakukan setelah mendengar kabar serupa di masa lalu. Orang memperhatikan reaksi itu. Kalau dulu kamu menjawab dengan penjelasan panjang tentang mengapa aplikasinya sebenarnya bagus, wajar kalau berikutnya mereka memilih diam.') },
      { id: 'rasa', title: 'Pertanyaan 3: Apa yang kamu rasakan?', body:
        p('Sebutkan perasaannya dengan kata yang tepat. Tiap perasaan mendorong ke arah tertentu, dan lebih mudah mengambil keputusan jernih setelah dorongannya dikenali.') +
        dots('Dorongan dari tiap perasaan', 'Panjang titik menggambarkan kuatnya godaan untuk bertindak terburu-buru, sebagai gambaran kasar.',
          ['Malu', 4, 'Ingin menyembunyikan, lalu menunda.'],
          ['Kesal', 4, 'Ingin menyalahkan orang yang pindah.'],
          ['Lega', 3, 'Ingin mematikan sekarang juga.'],
          ['Sayang', 3, 'Ingin menambah fitur supaya ramai lagi.'],
          ['Penasaran', 1, 'Ingin bertanya. Simpan yang ini.']) +
        p('Kalau lebih dari satu muncul, tulis semuanya. Lega dan sedih sering datang berpasangan, terutama untuk sesuatu yang kamu buat sendirian.') },
      { id: 'berguna', title: 'Pertanyaan 4: Kapan ia paling berguna?', body:
        p('Ingat satu kejadian ketika buatanmu benar-benar menolong seseorang. Usahakan sespesifik mungkin: siapa, sedang apa, dan apa yang jadi lebih mudah.',
          'Pertanyaan ini punya dua kegunaan. Yang pertama, ia mengembalikan ukuran yang adil. Sesuatu yang pernah membantu dua angkatan mahasiswa menemukan tempat kos sudah mengerjakan tugasnya, berapa pun pengguna aktifnya sekarang.',
          'Yang kedua, ia menunjukkan apakah kebutuhannya masih ada. Kalau orang masih mencari kos dengan cara yang sama merepotkannya, mungkin ada sesuatu yang layak dihidupkan lagi. Kalau kebutuhan itu sudah dilayani alat lain, kamu boleh memandangnya sebagai pekerjaan yang selesai.') +
        p('Tulis kejadian itu dalam dua atau tiga kalimat, dan simpan bersama angka hari ini. Keduanya saling melengkapi. Angka tanpa cerita mudah membuatmu murung, sedangkan cerita tanpa angka mudah membuatmu menunda.') },
      { id: 'hari-ini', title: 'Pertanyaan 5: Siapa yang masih di dalam?', body:
        p('Coba tulis nama, bukan jumlah. Kalau tidak bisa, tulis perkiraan perannya: “seorang petugas arsip yang mengunduh laporan tiap awal bulan”.') +
        ul(b('Kamu bisa menyebut namanya.') + ' Kirim pesan singkat dan tanyakan untuk apa mereka memakainya.',
          b('Kamu hanya tahu jumlahnya.') + ' Cari tahu apa yang mereka lakukan di dalam. Tindakan terakhir mereka biasanya sudah bercerita banyak.',
          b('Kamu yakin tidak ada siapa-siapa.') + ' Buktikan dulu dengan catatan masuk. Keyakinan seperti ini cukup sering meleset oleh satu orang yang diam.') },
      { id: 'langkah', title: 'Satu langkah, lalu cukup', body:
        story('Dari ingatan ke tindakan', 'Pilih baris pertama yang belum kamu kerjakan, lalu berhenti di sana.',
          { at: '5 menit', title: 'Catat', text: 'Nama buatanmu, tanggal hari ini, dan jumlah yang masih aktif.' },
          { at: '10 menit', title: 'Balas', text: 'Satu pertanyaan lama yang belum dijawab.' },
          { at: '15 menit', title: 'Sapa', text: 'Satu orang yang dulu paling rajin memakainya.', mood: 'up' }) +
        p('Refleksi ini tidak meminta keputusan. Kamu belum harus menutup atau menghidupkan apa pun. Yang kamu dapat adalah satu halaman berisi cerita yang jujur, dan itu bahan yang lebih kuat daripada rasa bersalah yang samar.',
          'Simpan kertasnya. Kalau setengah tahun lagi kamu menengoknya dan tidak ada yang berubah, kemungkinan besar kamu sudah tahu apa yang harus dilakukan.') },
    ],
  },
];
